import { Notice, Plugin, WorkspaceLeaf, requestUrl } from 'obsidian';
import { ObsidianPressSettings, normalizeSettings } from './settings';
import { ObsidianPressView, VIEW_TYPE } from './views/ObsidianPressView';
import { getCurrentDocument } from './services/documentSource';
import { renderMarkdownToHtml } from './services/markdownRenderer';
import { applyTemplate, getBaseCSS, getTemplateById, getTemplateCss, wrapArticle } from './services/templateManager';
import { copyForWeChat, prepareWeChatHtml } from './services/wechatExporter';
import { WeChatPublisher, type HttpClient } from './services/wechatPublisher';
import { exportPdf } from './services/pdfExporter';

export type ExportAction = 'pdf' | 'wechat' | 'wechat-draft' | 'wechat-browser';

const WECHAT_BACKEND_URL = 'https://mp.weixin.qq.com/';

/** requestUrl runs in Electron's main process, so the WeChat API is reachable without CORS. */
const obsidianHttp: HttpClient = async ({ url, method, body, contentType }) => {
  const response = await requestUrl({ url, method, body, contentType, throw: false });
  return { status: response.status, arrayBuffer: response.arrayBuffer, headers: response.headers };
};

function openExternal(url: string) {
  // Opens the system browser on Windows and macOS; window.open would stay inside Obsidian.
  const { shell } = require('electron') as { shell: { openExternal(url: string): Promise<void> } };
  void shell.openExternal(url);
}

export default class ObsidianPressPlugin extends Plugin {
  settings: ObsidianPressSettings;
  isExporting = false;

  async onload() {
    await this.loadSettings();

    this.registerView(
      VIEW_TYPE,
      (leaf: WorkspaceLeaf) => new ObsidianPressView(leaf, this)
    );

    this.addRibbonIcon('file-check-2', 'ObsidianPress 导出', () => {
      this.activateView();
    });

    this.addCommand({
      id: 'open-obsidian-press',
      name: '打开导出面板',
      callback: () => {
        this.activateView();
      }
    });

    this.addCommand({
      id: 'copy-wechat',
      name: '根据当前模版复制到公众号',
      callback: () => this.copyToWeChat()
    });

    this.addCommand({
      id: 'publish-wechat-draft',
      name: '发布到公众号草稿箱',
      callback: () => this.exportDocument('wechat-draft')
    });

    this.addCommand({
      id: 'open-wechat-editor',
      name: '复制排版并打开公众号后台',
      callback: () => this.exportDocument('wechat-browser')
    });

    this.addCommand({
      id: 'export-pdf',
      name: '根据当前模版导出为 PDF',
      callback: () => this.exportToPdf()
    });
  }

  async copyToWeChat() {
    await this.exportDocument('wechat');
  }

  async exportToPdf() {
    await this.exportDocument('pdf');
  }

  async exportDocument(target: ExportAction) {
    if (this.isExporting) return;
    const source = getCurrentDocument(this.app);
    if (!source) {
      new Notice('请先打开一个 Markdown 文档');
      return;
    }
    if (!source.markdown.trim()) {
      new Notice('当前文档为空，请添加内容后再导出');
      return;
    }

    // Snapshot both source and settings before asynchronous work so switching notes cannot change the export.
    const settings = normalizeSettings(this.settings);
    const { path: sourcePath, basename: title } = source.file;
    this.isExporting = true;
    this.updateExportState();
    try {
      const missingAssets = new Set<string>();
      const html = await renderMarkdownToHtml(source.markdown, {
        app: this.app,
        sourcePath,
        onAssetWarning: (warning) => { missingAssets.add(warning.source); },
      });
      if (missingAssets.size) {
        new Notice(`有 ${missingAssets.size} 张本地图片未能读取，请检查附件是否存在。其余内容将继续导出。`, 8000);
      }
      if (target === 'pdf') {
        await exportPdf(this.app, applyTemplate(html, settings.selectedTemplateId), settings.pdfSettings, title);
      } else {
        const template = getTemplateById(settings.selectedTemplateId);
        const css = template ? getTemplateCss(template) : getBaseCSS();
        if (target === 'wechat-draft') {
          new Notice('正在上传图片并创建公众号草稿…');
          const publisher = new WeChatPublisher(obsidianHttp, settings.wechatApi);
          const result = await publisher.publishDraft({
            title,
            author: settings.wechatApi.author,
            html: prepareWeChatHtml(wrapArticle(html), css),
          });
          new Notice(`已发布到公众号草稿箱（上传 ${result.uploadedImages} 张图片），请到公众号后台「草稿箱」查看并群发`, 8000);
        } else {
          const success = await copyForWeChat(wrapArticle(html), css);
          if (!success) new Notice('复制失败，请重试');
          else if (target === 'wechat-browser') {
            openExternal(WECHAT_BACKEND_URL);
            new Notice('已复制排版内容，请在公众号后台新建图文后粘贴（或使用 mp-editor 插件导入）', 8000);
          } else new Notice('已复制排版内容，请到微信公众号编辑器粘贴');
        }
      }
    } catch (error) {
      console.error('[ObsidianPress] Export failed:', error);
      new Notice(`导出失败：${error instanceof Error ? error.message : String(error)}`);
    } finally {
      this.isExporting = false;
      this.updateExportState();
    }
  }

  updateExportState() {
    this.app.workspace.getLeavesOfType(VIEW_TYPE).forEach((leaf) => {
      if (leaf.view instanceof ObsidianPressView) {
        leaf.view.exportPanel.updateExportState();
        leaf.view.previewView.updateExportState();
      }
    });
  }

  async loadSettings() {
    this.settings = normalizeSettings(await this.loadData());
  }

  async saveSettings() {
    await this.saveData(this.settings);
  }

  async activateView() {
    const { workspace } = this.app;
    
    let leaf: WorkspaceLeaf | null = null;
    const leaves = workspace.getLeavesOfType(VIEW_TYPE);
    
    if (leaves.length > 0) {
      // A leaf with our view already exists, use that
      leaf = leaves[0];
    } else {
      // Our view could not be found in the workspace, create a new leaf
      // in the right sidebar
      const rightLeaf = workspace.getRightLeaf(false);
      if (rightLeaf) {
          leaf = rightLeaf;
          await leaf.setViewState({ type: VIEW_TYPE, active: true });
      }
    }
    
    // "Reveal" the leaf in case it is in a collapsed sidebar
    if (leaf) {
        void workspace.revealLeaf(leaf);
    }
  }
}
