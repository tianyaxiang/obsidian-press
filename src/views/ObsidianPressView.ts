import { ItemView, WorkspaceLeaf } from 'obsidian';
import type ObsidianPressPlugin from '../main';
import { TemplateGridView } from './TemplateGridView';
import { ExportPanelView } from './ExportPanelView';
import { PreviewView } from './PreviewView';
import { getCurrentDocument } from '../services/documentSource';

export const VIEW_TYPE = 'obsidian-press-view';

type Tab = 'preview' | 'templates' | 'export';

export class ObsidianPressView extends ItemView {
  plugin: ObsidianPressPlugin;
  activeTab: Tab = 'preview';
  
  // Child views
  templateGrid: TemplateGridView;
  exportPanel: ExportPanelView;
  previewView: PreviewView;
  
  // Container elements
  contentContainer: HTMLDivElement;
  tabsContainer: HTMLDivElement;

  constructor(leaf: WorkspaceLeaf, plugin: ObsidianPressPlugin) {
    super(leaf);
    this.plugin = plugin;
    this.templateGrid = new TemplateGridView(this);
    this.exportPanel = new ExportPanelView(this);
    this.previewView = new PreviewView(this);
  }

  getViewType() {
    return VIEW_TYPE;
  }

  getDisplayText() {
    return 'ObsidianPress 导出';
  }

  getIcon() {
    return 'file-check-2';
  }

  async onOpen() {
    const container = this.contentEl;
    container.empty();
    container.addClass('obsidian-press-container');

    // Top tab bar
    this.tabsContainer = container.createDiv('op-tabs-bar');
    this.renderTabs();

    // Content area
    this.contentContainer = container.createDiv('op-content-area');

    // Render initial content
    this.renderContent();
    
    // Setup listeners for active file changes to update preview
    this.registerEvent(
      this.app.workspace.on('active-leaf-change', () => {
        if (this.activeTab === 'preview') {
          this.previewView.refresh();
        }
      })
    );

    // Opening another note in the same tab does not change the active leaf.
    this.registerEvent(
      this.app.workspace.on('file-open', () => {
        if (this.activeTab === 'preview') this.previewView.refresh();
      })
    );

    this.registerEvent(
      this.app.workspace.on('editor-change', () => {
        if (this.activeTab === 'preview') {
          this.previewView.scheduleRefresh();
        }
      })
    );

    this.registerEvent(
      this.app.vault.on('modify', (file) => {
        if (this.activeTab === 'preview') this.previewView.handleVaultChange(file);
      })
    );

    this.registerEvent(
      this.app.vault.on('rename', (file, oldPath) => {
        if (this.activeTab === 'preview') this.previewView.handleVaultChange(file, oldPath);
      })
    );
  }

  async onClose() {
    this.previewView.dispose();
  }

  renderTabs() {
    this.tabsContainer.empty();
    
    const tabs: {id: Tab, label: string, icon: string}[] = [
      { id: 'preview', label: '预览', icon: 'scan-search' },
      { id: 'templates', label: '模版', icon: 'palette' },
      { id: 'export', label: '导出', icon: 'upload' }
    ];

    tabs.forEach(tab => {
      const btn = this.tabsContainer.createEl('button', { 
        cls: `op-tab-btn ${this.activeTab === tab.id ? 'is-active' : ''}`
      });
      
      btn.createSpan({ text: tab.label });

      btn.addEventListener('click', () => {
        this.activeTab = tab.id;
        this.renderTabs();
        this.renderContent();
      });
    });
  }

  renderContent() {
    this.previewView.dispose();
    this.contentContainer.empty();
    
    if (this.activeTab === 'preview') {
      this.previewView.render(this.contentContainer);
    } else if (this.activeTab === 'templates') {
      this.templateGrid.render(this.contentContainer);
    } else if (this.activeTab === 'export') {
      this.exportPanel.render(this.contentContainer);
    }
  }

  getCurrentDocument() {
    return getCurrentDocument(this.app);
  }
}
