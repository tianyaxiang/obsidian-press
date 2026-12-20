/**
 * Template Manager
 *
 * Provides access to all bundled WeChat templates and applies
 * template CSS + inline styles to HTML content.
 */

import type { Template } from '../types';
import { getAllWeChatTemplates, WECHAT_BASE_CSS } from '../templates';

let templatesCache: Template[] | null = null;

// KaTeX's HTML branch needs katex.css and its fonts; preview and print show the bundled MathML natively.
const MATH_CSS = `
.katex-html { display: none; }
.katex-display, .katex-display > .katex { display: block; }
`;

/**
 * Get all available templates
 */
export function getTemplates(): Template[] {
  if (!templatesCache) {
    templatesCache = getAllWeChatTemplates();
  }
  return templatesCache;
}

/**
 * Get a single template by its ID
 */
export function getTemplateById(id: string): Template | undefined {
  return getTemplates().find(template => template.id === id);
}

/**
 * Get the base CSS that all templates share
 */
export function getBaseCSS(): string {
  return WECHAT_BASE_CSS;
}

/**
 * Template CSS with the shared base styles included exactly once.
 * Built-in templates already start with the base CSS.
 */
export function getTemplateCss(template: Template): string {
  return template.css.includes(WECHAT_BASE_CSS) ? template.css : `${WECHAT_BASE_CSS}\n${template.css}`;
}

/**
 * Wrap rendered Markdown in the article container that template selectors target.
 */
export function wrapArticle(html: string): string {
  return `<section class="wechat-article" style="margin: 0 auto; max-width: 677px; padding: 16px;">${html}</section>`;
}

/**
 * Apply a template to raw HTML content.
 * Returns a standalone HTML string with embedded styles.
 */
export function applyTemplate(html: string, templateId: string): string {
  const template = getTemplateById(templateId);
  if (!template) return html;

  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <style>
    /* Template: ${template.name} */
    ${getTemplateCss(template)}
    ${MATH_CSS}
  </style>
</head>
<body>
  <div id="notion-press-preview">
    ${wrapArticle(html)}
  </div>
</body>
</html>`;
}

/**
 * Group templates by category for UI display
 */
export function getTemplatesByCategory(): Record<string, Template[]> {
  const all = getTemplates();
  const grouped: Record<string, Template[]> = {};

  for (const t of all) {
    const cat = t.category || 'other';
    if (!grouped[cat]) grouped[cat] = [];
    grouped[cat].push(t);
  }

  return grouped;
}

/**
 * Category display names
 */
export const CATEGORY_LABELS: Record<string, string> = {
  wechat: '基础',
  basic: '基础',
  tech: '技术',
  business: '商务',
  literary: '文艺',
  press: '报刊',
  lifestyle: '生活',
  education: '教育',
  finance: '财经',
  dark: '暗色',
  retro: '复古',
  blue: '蓝色系',
  'blue-series': '蓝色系',
  macaron: '马卡龙',
  orange: '橙色系',
  heading: '标题样式',
  other: '其他',
};
