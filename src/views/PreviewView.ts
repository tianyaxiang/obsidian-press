import { Notice, Platform, setIcon, TFile } from 'obsidian';
import type { TAbstractFile } from 'obsidian';
import type { ObsidianPressView } from './ObsidianPressView';
import { renderMarkdownToHtml } from '../services/markdownRenderer';
import { isImageFile } from '../services/markdownAssets';
import { applyTemplate, CATEGORY_LABELS, getTemplatesByCategory } from '../services/templateManager';
import { escapeHtml } from '../services/htmlUtils';

const ARTICLE_SELECTOR = '#notion-press-preview > .wechat-article';

// Windows and Linux draw classic scrollbars, which take a large share of the narrow sidebar.
const SLIM_SCROLLBAR_CSS = `
::-webkit-scrollbar { width: 8px; height: 8px; }
::-webkit-scrollbar-thumb { background: rgba(0, 0, 0, 0.2); border-radius: 4px; }
::-webkit-scrollbar-track, ::-webkit-scrollbar-corner { background: transparent; }
`;

export class PreviewView {
  parent: ObsidianPressView;
  iframeEl: HTMLIFrameElement | null = null;
  loadingEl: HTMLElement | null = null;
  sourceTitleEl: HTMLElement | null = null;
  sourceMetaEl: HTMLElement | null = null;
  statusEl: HTMLElement | null = null;
  exportButtons: HTMLButtonElement[] = [];
  private renderVersion = 0;
  private refreshTimer: number | null = null;
  private forceNextRefresh = false;
  private sourcePath: string | null = null;
  // Template, note and text currently shown, and the ones being rendered; used to skip identical work.
  private renderedKey: string | null = null;
  private pendingKey: string | null = null;
  private renderedTemplateId: string | null = null;

  constructor(parent: ObsidianPressView) {
    this.parent = parent;
  }

  render(container: HTMLElement) {
    const wrapper = container.createDiv('op-preview-wrapper');
    const tools = wrapper.createDiv('op-preview-tools');
    const titleGroup = tools.createDiv('op-preview-title-group');
    titleGroup.createSpan({ text: '内容预览', cls: 'op-preview-title' });

    const templateSelect = titleGroup.createEl('select', {
      cls: 'op-quick-template-select dropdown',
      attr: { 'aria-label': '预览模版' },
    });
    const grouped = getTemplatesByCategory();
    const groups = new Map<string, HTMLOptGroupElement>();
    Object.keys(grouped).forEach((category) => {
      const label = CATEGORY_LABELS[category] || category;
      const group = groups.get(label) ?? templateSelect.createEl('optgroup', { attr: { label } });
      groups.set(label, group);
      grouped[category].forEach((template) => {
        const option = group.createEl('option', { value: template.id, text: template.name });
        option.selected = template.id === this.parent.plugin.settings.selectedTemplateId;
      });
    });
    templateSelect.addEventListener('change', async () => {
      const previous = this.parent.plugin.settings.selectedTemplateId;
      this.parent.plugin.settings.selectedTemplateId = templateSelect.value;
      templateSelect.disabled = true;
      try {
        await this.parent.plugin.saveSettings();
        await this.refresh();
      } catch (error) {
        this.parent.plugin.settings.selectedTemplateId = previous;
        templateSelect.value = previous;
        new Notice('保存模版失败，请重试');
      } finally {
        templateSelect.disabled = false;
      }
    });

    const actions = tools.createDiv('op-preview-actions');
    const copyBtn = actions.createEl('button', { cls: 'op-icon-btn', title: '复制到公众号', attr: { 'aria-label': '复制到公众号' } });
    setIcon(copyBtn, 'clipboard-copy');
    copyBtn.addEventListener('click', () => this.parent.exportPanel.handleExportWechat());
    const pdfBtn = actions.createEl('button', { cls: 'op-icon-btn', title: '导出 PDF', attr: { 'aria-label': '导出 PDF' } });
    setIcon(pdfBtn, 'file-down');
    pdfBtn.addEventListener('click', () => this.parent.exportPanel.handleExportPdf());
    this.exportButtons = [copyBtn, pdfBtn];
    this.updateExportState();
    const refreshBtn = actions.createEl('button', { cls: 'op-icon-btn', title: '刷新预览', attr: { 'aria-label': '刷新预览' } });
    setIcon(refreshBtn, 'refresh-cw');
    refreshBtn.addEventListener('click', () => this.refresh(true));

    const sourceInfo = wrapper.createDiv('op-source-info');
    this.sourceTitleEl = sourceInfo.createSpan({ cls: 'op-source-title' });
    this.sourceMetaEl = sourceInfo.createSpan({ cls: 'op-source-meta' });
    this.statusEl = sourceInfo.createSpan({ cls: 'op-preview-status', attr: { role: 'status', 'aria-live': 'polite' } });

    const contentArea = wrapper.createDiv('op-preview-content-area');
    this.loadingEl = contentArea.createDiv('op-loading-spinner');
    this.loadingEl.setText('正在生成预览…');
    this.loadingEl.toggleClass('is-visible', false);
    this.iframeEl = contentArea.createEl('iframe', {
      cls: 'op-preview-iframe',
      attr: { sandbox: 'allow-same-origin', title: '文档排版预览' },
    });
    void this.refresh();
  }

  updateExportState() {
    this.exportButtons.forEach((button) => { button.disabled = this.parent.plugin.isExporting; });
  }

  scheduleRefresh(force = false) {
    // Invalidate in-flight work immediately, before the next debounced refresh begins.
    this.renderVersion++;
    this.pendingKey = null;
    this.forceNextRefresh = this.forceNextRefresh || force;
    if (this.refreshTimer !== null) window.clearTimeout(this.refreshTimer);
    this.refreshTimer = window.setTimeout(() => {
      this.refreshTimer = null;
      void this.refresh();
    }, 250);
  }

  /** Re-render for the previewed note, or with fresh bytes when an embedded image may have changed. */
  handleVaultChange(file: TAbstractFile, oldPath?: string) {
    if (!(file instanceof TFile)) return;
    if (file.path === this.sourcePath || oldPath === this.sourcePath) this.scheduleRefresh();
    else if (isImageFile(file)) this.scheduleRefresh(true);
  }

  async refresh(force = false) {
    if (this.refreshTimer !== null) {
      window.clearTimeout(this.refreshTimer);
      this.refreshTimer = null;
    }
    force = force || this.forceNextRefresh;
    this.forceNextRefresh = false;
    const iframe = this.iframeEl;
    if (!iframe) return;

    const source = this.parent.getCurrentDocument();
    const templateId = this.parent.plugin.settings.selectedTemplateId;
    const key = source ? `${templateId}\n${source.file.path}\n${source.markdown}` : '';
    // Focus changes, saves and repeated events usually leave the visible preview unchanged.
    if (!force && key === (this.pendingKey ?? this.renderedKey)) return;

    const version = ++this.renderVersion;
    this.pendingKey = key;
    if (this.loadingEl && this.renderedKey === null) this.loadingEl.toggleClass('is-visible', true);
    this.setStatus('更新中…');

    try {
      if (!source) {
        this.sourceTitleEl?.setText('未选择文档');
        this.sourceMetaEl?.setText('');
        this.sourcePath = null;
        this.writeToIframe('<p style="font-family:sans-serif;color:#777;text-align:center;padding:40px;">请先打开一个 Markdown 文档</p>');
        this.setStatus('等待文档');
        this.renderedKey = key;
        return;
      }
      this.sourceTitleEl?.setText(source.file.basename);
      this.sourceTitleEl?.setAttr('title', source.file.path);
      this.sourceMetaEl?.setText(`${Array.from(source.markdown.replace(/\s/g, '')).length.toLocaleString()} 字符`);
      const missingAssets = new Set<string>();
      const html = await renderMarkdownToHtml(source.markdown, {
        app: this.parent.app,
        sourcePath: source.file.path,
        onAssetWarning: (warning) => { missingAssets.add(warning.source); },
      });
      if (version !== this.renderVersion || iframe !== this.iframeEl) return;

      this.showArticle(html, templateId, source.file.path === this.sourcePath);
      this.sourcePath = source.file.path;
      this.renderedKey = key;
      this.setStatus(missingAssets.size ? `已更新 · ${missingAssets.size} 张图片未读取`
        : source.markdown.trim() ? '已更新' : '文档为空', missingAssets.size > 0);
      this.statusEl?.setAttr('title', Array.from(missingAssets).join('\n'));
    } catch (error) {
      if (version !== this.renderVersion || iframe !== this.iframeEl) return;
      console.error('[ObsidianPress] Preview failed:', error);
      const message = error instanceof Error ? error.message : String(error);
      this.writeToIframe(`<p style="font-family:sans-serif;color:#c33;padding:20px;">预览失败：${escapeHtml(message)}</p>`);
      this.renderedKey = null;
      this.setStatus('更新失败，请重试', true);
    } finally {
      if (version === this.renderVersion && iframe === this.iframeEl) {
        this.pendingKey = null;
        if (this.loadingEl) this.loadingEl.toggleClass('is-visible', false);
      }
    }
  }

  private setStatus(text: string, error = false) {
    this.statusEl?.setText(text);
    this.statusEl?.toggleClass('is-error', error);
  }

  private showArticle(html: string, templateId: string, sameSource: boolean) {
    const doc = this.iframeEl?.contentDocument;
    const article = this.renderedTemplateId === templateId ? doc?.querySelector(ARTICLE_SELECTOR) : null;
    if (doc && article) {
      // Replacing only the article keeps the scroll position and avoids a full page reload while typing.
      const parsed = new DOMParser().parseFromString(html, 'text/html');
      const nodes = Array.from(parsed.body.childNodes).map((node) => doc.importNode(node, true));
      article.replaceChildren(...nodes);
      if (!sameSource && doc.scrollingElement) doc.scrollingElement.scrollTop = 0;
      return;
    }
    this.writeToIframe(applyTemplate(html, templateId), sameSource);
    this.renderedTemplateId = templateId;
  }

  writeToIframe(html: string, preserveScroll = false) {
    this.renderedTemplateId = null;
    const iframe = this.iframeEl;
    const doc = iframe?.contentDocument;
    if (!iframe || !doc) return;
    const scrollTop = preserveScroll ? (doc.scrollingElement?.scrollTop || 0) : 0;
    iframe.addEventListener('load', () => {
      if (iframe === this.iframeEl && doc.scrollingElement) doc.scrollingElement.scrollTop = scrollTop;
    }, { once: true });
    doc.open();
    doc.write(html);
    doc.close();
    // document.open() removes earlier listeners, so attach them to every new document.
    doc.addEventListener('click', (event) => this.handlePreviewClick(event));
    if (!Platform.isMacOS && doc.head) {
      // The iframe has its own realm without Obsidian's DOM helpers such as createEl.
      const style = doc.createElement('style');
      style.textContent = SLIM_SCROLLBAR_CSS;
      doc.head.appendChild(style);
    }
  }

  /** Keep the preview in place: a followed link would replace it with a page that can no longer be updated. */
  private handlePreviewClick(event: MouseEvent) {
    const target = event.target as Element | null;
    const link = target?.closest?.('a[href]');
    if (!link) return;
    event.preventDefault();
    const href = link.getAttribute('href') || '';
    if (href.startsWith('#')) {
      let id = href.slice(1);
      try {
        id = decodeURIComponent(id);
      } catch {
        // Use the fragment as written.
      }
      link.ownerDocument.getElementById(id)?.scrollIntoView();
    } else if (/^(?:https?|mailto):/i.test(href)) {
      window.open(href);
    }
  }

  dispose() {
    this.renderVersion++;
    if (this.refreshTimer !== null) window.clearTimeout(this.refreshTimer);
    this.refreshTimer = null;
    this.forceNextRefresh = false;
    this.iframeEl = null;
    this.loadingEl = null;
    this.statusEl = null;
    this.sourceTitleEl = null;
    this.sourceMetaEl = null;
    this.sourcePath = null;
    this.renderedKey = null;
    this.pendingKey = null;
    this.renderedTemplateId = null;
    this.exportButtons = [];
  }
}
