import { Notice } from 'obsidian';
import { ObsidianPressView } from './ObsidianPressView';
import { getTemplatesByCategory, CATEGORY_LABELS } from '../services/templateManager';

export class TemplateGridView {
  parent: ObsidianPressView;
  activeCategory: string = 'all';
  searchQuery: string = '';
  private isSelecting: boolean = false;

  constructor(parent: ObsidianPressView) {
    this.parent = parent;
  }

  render(container: HTMLElement) {
    const wrapper = container.createDiv('op-template-grid-wrapper');
    
    wrapper.createEl('h3', { text: '选择模版', cls: 'op-section-title' });

    const allTemplates = Object.values(getTemplatesByCategory()).flat();
    const categoryId = (category?: string) => category === 'wechat' ? 'basic' : (category || 'other');
    const categories = ['all', ...new Set(allTemplates.map(template => categoryId(template.category)))];

    const searchInput = wrapper.createEl('input', {
      type: 'search',
      value: this.searchQuery,
      cls: 'op-template-search',
      attr: {
        placeholder: '搜索模版名称或描述',
        'aria-label': '搜索模版名称或描述',
      },
    });

    const pillsContainer = wrapper.createDiv('op-category-pills');
    pillsContainer.setAttr('role', 'group');
    pillsContainer.setAttr('aria-label', '模版分类');
    const pills: { id: string; button: HTMLButtonElement; count: HTMLElement }[] = [];

    categories.forEach(catId => {
      const isAll = catId === 'all';
      const label = isAll ? '全部' : (CATEGORY_LABELS[catId] || catId);
      const btn = pillsContainer.createEl('button', {
        cls: 'op-pill',
        attr: { type: 'button' },
      });

      btn.createSpan({ text: label });
      const count = btn.createSpan({ cls: 'op-pill-count' });
      pills.push({ id: catId, button: btn, count });

      btn.addEventListener('click', () => {
        this.activeCategory = catId;
        renderResults();
      });
    });

    const summary = wrapper.createDiv('op-template-result-count');
    summary.setAttr('role', 'status');
    summary.setAttr('aria-live', 'polite');
    summary.setAttr('aria-atomic', 'true');
    const gridContainer = wrapper.createDiv('op-grid-container');

    // Keep the search field and filter buttons mounted while updating results.
    const renderResults = () => {
      const keywords = this.searchQuery.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
      const matchingTemplates = allTemplates.filter(template => {
        const text = `${template.name} ${template.description}`.toLocaleLowerCase();
        return keywords.every(keyword => text.includes(keyword));
      });
      const displayTemplates = matchingTemplates.filter(template => (
        this.activeCategory === 'all' || categoryId(template.category) === this.activeCategory
      ));

      pills.forEach(({ id, button, count }) => {
        const isActive = this.activeCategory === id;
        button.toggleClass('is-active', isActive);
        button.setAttr('aria-pressed', String(isActive));
        count.setText(String(id === 'all'
          ? matchingTemplates.length
          : matchingTemplates.filter(template => categoryId(template.category) === id).length));
      });

      summary.setText(`显示 ${displayTemplates.length} / ${allTemplates.length} 款模版`);
      gridContainer.empty();

      if (displayTemplates.length === 0) {
        const empty = gridContainer.createDiv('op-empty-state');
        empty.createDiv({ text: '未找到匹配的模版', cls: 'op-empty-state-title' });
        empty.createDiv({ text: '试试其他关键词，或切换到其他分类。' });
        const reset = empty.createEl('button', { text: '清除筛选', attr: { type: 'button' } });
        reset.addEventListener('click', () => {
          this.searchQuery = '';
          this.activeCategory = 'all';
          searchInput.value = '';
          renderResults();
          searchInput.focus();
        });
        return;
      }

      displayTemplates.forEach(template => {
        const isSelected = template.id === this.parent.plugin.settings.selectedTemplateId;
        const card = gridContainer.createEl('button', {
          cls: `op-template-card ${isSelected ? 'is-selected' : ''}`,
          attr: {
            type: 'button',
            'aria-pressed': String(isSelected),
            'aria-label': `${template.name}。${template.description}${isSelected ? '，已选择' : ''}`,
            title: `${template.name}\n${template.description}`,
          },
        });
        card.disabled = this.isSelecting;

        const indicator = card.createSpan({ cls: 'op-card-indicator', attr: { 'aria-hidden': 'true' } });
        if (isSelected) indicator.addClass('is-active');

        card.createSpan({ text: template.name, cls: 'op-card-title' });
        card.createSpan({ text: template.description, cls: 'op-card-desc' });

        if (isSelected) {
          card.createSpan({ text: '✓', cls: 'op-card-check', attr: { 'aria-hidden': 'true' } });
        }

        card.addEventListener('click', async () => {
          if (this.isSelecting) return;
          const previousTemplateId = this.parent.plugin.settings.selectedTemplateId;
          this.isSelecting = true;
          card.disabled = true;

          try {
            this.parent.plugin.settings.selectedTemplateId = template.id;
            await this.parent.plugin.saveSettings();

            if (this.parent.activeTab === 'templates') {
              this.parent.activeTab = 'preview';
              this.parent.renderTabs();
              this.parent.renderContent();
            }
          } catch (error) {
            this.parent.plugin.settings.selectedTemplateId = previousTemplateId;
            console.error('Failed to save ObsidianPress template selection:', error);
            new Notice('模版选择保存失败，请重试');
          } finally {
            this.isSelecting = false;
            if (wrapper.isConnected && this.parent.activeTab === 'templates') renderResults();
          }
        });
      });
    };

    searchInput.addEventListener('input', () => {
      this.searchQuery = searchInput.value;
      renderResults();
    });

    renderResults();
  }
}
