import { WECHAT_BASE_CSS } from './base';
import type { WeChatTemplateDefinition } from './types';

export const techModernWhiteTemplate: WeChatTemplateDefinition = {
  id: 'wechat-tech-modern-white',
  name: 'Modern Professional',
  description: '现代极简风格，类似 Vercel/Stripe 开发文档，高可读性、优雅留白',
  category: 'tech',
  css: WECHAT_BASE_CSS + `
/* Modern Professional 模板 */
.wechat-article {
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, "Microsoft YaHei", sans-serif;
  font-size: 16px;
  line-height: 1.75;
  color: #1a1a1a;
  background-color: #ffffff;
  padding: 20px 15px;
}

/* 标题样式 */
.wechat-article h1 {
  margin: 40px 0 24px;
  font-size: 28px;
  font-weight: 800;
  color: #000;
  letter-spacing: -0.02em;
  line-height: 1.2;
}

.wechat-article h2 {
  margin: 36px 0 16px;
  font-size: 22px;
  font-weight: 700;
  color: #111;
  letter-spacing: -0.01em;
  padding-bottom: 8px;
  border-bottom: 1px solid #eaeaea;
}

.wechat-article h3 {
  margin: 28px 0 12px;
  font-size: 18px;
  font-weight: 600;
  color: #333;
}

/* 段落样式 */
.wechat-article p {
  margin: 16px 0;
  color: #444;
}

.wechat-article strong {
  color: #000;
  font-weight: 600;
}

/* 链接样式 */
.wechat-article a {
  color: #0070f3;
  text-decoration: none;
  font-weight: 500;
}

.wechat-article a:hover {
  text-decoration: underline;
}

/* 引用块样式 */
.wechat-article blockquote {
  margin: 24px 0;
  padding: 16px 24px;
  background: #f9f9f9;
  border: 1px solid #eaeaea;
  border-left: 4px solid #000;
  color: #666;
  font-style: italic;
  font-size: 0.95em;
}

/* 列表样式 */
.wechat-article ul, .wechat-article ol {
  margin: 20px 0;
  padding-left: 28px;
}

.wechat-article ul {
  list-style-type: disc;
}

.wechat-article ol {
  list-style-type: decimal;
}

.wechat-article li {
  margin: 8px 0;
  line-height: 1.8;
  text-align: justify;
}

/* 嵌套列表样式 */
.wechat-article ul ul,
.wechat-article ol ul,
.wechat-article ul ol,
.wechat-article ol ol {
  margin: 5px 0;
  padding-left: 20px;
}

.wechat-article ul li::marker {
  color: #000;
}

.wechat-article ol li::marker {
  color: #000;
  font-weight: bold;
}
.wechat-article li span {
  display: inline; 
}

/* 代码块样式 */
.wechat-article pre {
  background: #fafafa;
  color: #111;
  border: 1px solid #eaeaea;
  border-radius: 8px;
  padding: 16px;
  margin: 24px 0;
  font-size: 14px;
}

.wechat-article code {
  color: #eb5757;
  background: #f7f2f2;
  padding: 3px 6px;
  border-radius: 5px;
  font-family: inherit;
  font-size: 0.85em;
  font-weight: 500;
}

.wechat-article pre code {
  color: inherit;
  background: transparent;
  padding: 0;
  font-size: inherit;
  font-family: "SF Mono", Menlo, Consolas, monospace;
}

/* 分割线 */
.wechat-article hr {
  border: 0;
  height: 1px;
  background: #eaeaea;
  margin: 48px 0;
}

/* 强调框 - 自定义扩展 */
.wechat-article-callout {
    margin: 24px 0;
    padding: 16px;
    border-radius: 8px;
    background: #ebf5ff;
    border: 1px solid #cce4ff;
    color: #0056b3;
}
`,
  variables: [
    {
      name: 'primaryColor',
      type: 'color',
      defaultValue: '#0070f3',
      description: '主色调（链接色）'
    },
    {
      name: 'headingColor',
      type: 'color',
      defaultValue: '#000000',
      description: '标题颜色'
    },
    {
      name: 'backgroundColor',
      type: 'color',
      defaultValue: '#ffffff',
      description: '页面背景'
    }
  ]
};
