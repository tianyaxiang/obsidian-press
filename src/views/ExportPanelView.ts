import type { ObsidianPressView } from './ObsidianPressView';
import type { PdfSettings } from '../types';

export class ExportPanelView {
  parent: ObsidianPressView;
  actionBtn: HTMLButtonElement | null = null;
  wechatButtons: HTMLButtonElement[] = [];

  constructor(parent: ObsidianPressView) {
    this.parent = parent;
  }

  render(container: HTMLElement) {
    const wrapper = container.createDiv('op-export-panel');
    const settings = this.parent.plugin.settings;
    
    // Target Switch
    wrapper.createEl('div', { text: '导出目标', cls: 'op-setting-label' });
    const targetGroup = wrapper.createDiv('op-target-group');
    
    const wechatBtn = targetGroup.createEl('button', { 
      text: '公众平台', 
      cls: `op-target-btn ${settings.exportTarget === 'wechat' ? 'is-active' : ''}` 
    });
    const pdfBtn = targetGroup.createEl('button', { 
      text: 'PDF 文档', 
      cls: `op-target-btn ${settings.exportTarget === 'pdf' ? 'is-active' : ''}` 
    });

    wechatBtn.addEventListener('click', async () => {
      settings.exportTarget = 'wechat';
      await this.parent.plugin.saveSettings();
      this.parent.renderContent();
    });

    pdfBtn.addEventListener('click', async () => {
      settings.exportTarget = 'pdf';
      await this.parent.plugin.saveSettings();
      this.parent.renderContent();
    });

    // PDF Settings (if active)
    if (settings.exportTarget === 'pdf') {
      const pdfSection = wrapper.createDiv('op-pdf-settings');
      
      this.createSelect(pdfSection, '页面尺寸', settings.pdfSettings.pageSize, ['A4', 'A3', 'B5', 'Letter', 'Legal', 'custom'], async (val) => {
        settings.pdfSettings.pageSize = val as PdfSettings['pageSize'];
        await this.parent.plugin.saveSettings();
        this.parent.renderContent(); // Rerender to show/hide custom size
      });

      if (settings.pdfSettings.pageSize === 'custom') {
        const sizeWrap = pdfSection.createDiv('op-setting-row');
        this.createNumberInput(sizeWrap, '宽度 (mm)', settings.pdfSettings.customWidth, 50, 1000, async (val) => {
          settings.pdfSettings.customWidth = val;
          await this.parent.plugin.saveSettings();
        });
        this.createNumberInput(sizeWrap, '高度 (mm)', settings.pdfSettings.customHeight, 50, 1500, async (val) => {
          settings.pdfSettings.customHeight = val;
          await this.parent.plugin.saveSettings();
        });
      }

      // Margins
      pdfSection.createDiv({ text: '页边距 (mm)', cls: 'op-setting-item-name', attr: { style: 'margin: 8px 0 4px 0;' } });
      const marginGrid = pdfSection.createDiv('op-margin-grid');
      
      const sides: (keyof typeof settings.pdfSettings.margins)[] = ['top', 'right', 'bottom', 'left'];
      const sideLabels = { top: '上', right: '右', bottom: '下', left: '左' };
      
      sides.forEach(side => {
        this.createNumberInput(marginGrid, sideLabels[side], settings.pdfSettings.margins[side], 0, 100, async (val) => {
          settings.pdfSettings.margins[side] = val;
          await this.parent.plugin.saveSettings();
        }, true);
      });

      this.createInput(pdfSection, '页眉文本', settings.pdfSettings.header, async (val) => {
        settings.pdfSettings.header = val;
        await this.parent.plugin.saveSettings();
      });

      this.createInput(pdfSection, '页脚文本', settings.pdfSettings.footer, async (val) => {
        settings.pdfSettings.footer = val;
        await this.parent.plugin.saveSettings();
      });

      this.createColorInput(pdfSection, '装饰线颜色', settings.pdfSettings.lineColor, async (val) => {
        settings.pdfSettings.lineColor = val;
        await this.parent.plugin.saveSettings();
      });
    }

    if (settings.exportTarget === 'wechat') {
      const apiSection = wrapper.createDiv('op-pdf-settings');
      apiSection.createDiv({ text: '公众号 API（发布到草稿箱）', cls: 'op-setting-item-name', attr: { style: 'margin: 0 0 4px 0; font-weight: 600;' } });
      this.createInput(apiSection, 'AppID', settings.wechatApi.appId, async (val) => {
        settings.wechatApi.appId = val.trim();
        await this.parent.plugin.saveSettings();
      });
      this.createInput(apiSection, 'AppSecret', settings.wechatApi.appSecret, async (val) => {
        settings.wechatApi.appSecret = val.trim();
        await this.parent.plugin.saveSettings();
      }, 'password');
      this.createInput(apiSection, '作者', settings.wechatApi.author, async (val) => {
        settings.wechatApi.author = val.trim();
        await this.parent.plugin.saveSettings();
      });
      apiSection.createDiv({
        text: '需在公众号后台「设置与开发 → 基本配置」获取 AppSecret 并把本机公网 IP 加入白名单。文中第一张图片会作为封面。AppSecret 以明文保存在本库插件数据中。',
        cls: 'op-setting-item-name',
        attr: { style: 'font-size: var(--font-ui-smaller); color: var(--text-muted); margin-top: 4px;' },
      });
    }

    // Export Button
    const actionBtn = wrapper.createEl('button', { 
      text: settings.exportTarget === 'wechat' ? '复制到剪贴板' : '生成 PDF (浏览器中打印)',
      cls: 'op-primary-btn mod-cta'
    });

    this.actionBtn = actionBtn;
    this.updateExportState();
    actionBtn.addEventListener('click', () => this.parent.plugin.exportDocument(settings.exportTarget));

    this.wechatButtons = [];
    if (settings.exportTarget === 'wechat') {
      const draftBtn = wrapper.createEl('button', { text: '发布到公众号草稿箱', cls: 'op-primary-btn' });
      draftBtn.addEventListener('click', () => this.parent.plugin.exportDocument('wechat-draft'));
      const browserBtn = wrapper.createEl('button', { text: '复制并打开公众号后台', cls: 'op-primary-btn' });
      browserBtn.addEventListener('click', () => this.parent.plugin.exportDocument('wechat-browser'));
      this.wechatButtons = [draftBtn, browserBtn];
      this.updateExportState();
    }
  }

  updateExportState() {
    if (!this.actionBtn) return;
    this.wechatButtons.forEach((button) => { button.disabled = this.parent.plugin.isExporting; });
    this.actionBtn.disabled = this.parent.plugin.isExporting;
    this.actionBtn.setText(this.parent.plugin.isExporting ? '处理中…'
      : this.parent.plugin.settings.exportTarget === 'wechat' ? '复制到剪贴板' : '生成 PDF (浏览器中打印)');
  }

  createSelect(container: HTMLElement, label: string, value: string, options: string[], onChange: (v: string) => void) {
    const wrap = container.createDiv('op-setting-item');
    wrap.createDiv({ text: label, cls: 'op-setting-item-name' });
    const select = wrap.createEl('select', { cls: 'dropdown' });
    
    options.forEach(opt => {
      const optionEl = select.createEl('option', { value: opt, text: opt });
      if (opt === value) optionEl.selected = true;
    });

    select.addEventListener('change', () => onChange(select.value));
  }

  createInput(container: HTMLElement, label: string, value: string, onChange: (v: string) => void, type: 'text' | 'password' = 'text') {
    const wrap = container.createDiv('op-setting-item');
    wrap.createDiv({ text: label, cls: 'op-setting-item-name' });
    const input = wrap.createEl('input', { type, value: value, cls: 'op-input' });
    input.addEventListener('change', () => onChange(input.value));
  }

  createNumberInput(container: HTMLElement, label: string, value: number, min: number, max: number, onChange: (v: number) => void, compact: boolean = false) {
    const wrap = container.createDiv(compact ? 'op-setting-item-compact' : 'op-setting-item');
    wrap.createDiv({ text: label, cls: 'op-setting-item-name' });
    const input = wrap.createEl('input', { type: 'number', value: value.toString(), cls: 'op-input-number' });
    input.setAttr('min', min);
    input.setAttr('max', max);
    input.setAttr('step', '0.5');
    input.setAttr('aria-label', label);
    input.addEventListener('change', () => {
      const parsed = input.valueAsNumber;
      const next = Number.isFinite(parsed) ? Math.min(max, Math.max(min, parsed)) : value;
      input.value = String(next);
      value = next;
      onChange(next);
    });
  }

  createColorInput(container: HTMLElement, label: string, value: string, onChange: (v: string) => void) {
    const wrap = container.createDiv('op-setting-item');
    wrap.createDiv({ text: label, cls: 'op-setting-item-name' });
    const colorGroup = wrap.createDiv('op-color-group');
    
    const colorPicker = colorGroup.createEl('input', { type: 'color', value: value, cls: 'op-color-picker' });
    const colorText = colorGroup.createEl('input', { type: 'text', value: value, cls: 'op-input-color-text' });

    colorPicker.addEventListener('input', () => {
      colorText.value = colorPicker.value;
      onChange(colorPicker.value);
    });

    colorText.addEventListener('change', () => {
      const candidate = colorText.value.trim();
      if (!/^#(?:[\da-f]{3}|[\da-f]{6})$/i.test(candidate)) {
        colorText.value = colorPicker.value;
        return;
      }
      const color = candidate.length === 4
        ? '#' + candidate.slice(1).split('').map((part) => part + part).join('') : candidate;
      colorPicker.value = color.toLowerCase();
      colorText.value = colorPicker.value;
      onChange(colorPicker.value);
    });
  }

  async handleExportWechat() {
    await this.parent.plugin.copyToWeChat();
  }

  async handleExportPdf() {
    await this.parent.plugin.exportToPdf();
  }
}
