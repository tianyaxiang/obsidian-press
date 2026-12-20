import { WECHAT_BASE_CSS } from './base';
import type { WeChatTemplateDefinition } from './types';

export const businessMinimalTemplate: WeChatTemplateDefinition = {
  id: 'wechat-business-minimal',
  name: '极简商务',
  description: '克制而精致的商务风格，大量留白搭配细线条分隔，适合品牌通讯、产品公告与商业简报',
  category: 'business',
  css: WECHAT_BASE_CSS + `
/* 极简商务模板 - Business Minimal Template */
.wechat-article {
  font-family: -apple-system, BlinkMacSystemFont, "Helvetica Neue", "PingFang SC", "Microsoft YaHei", sans-serif;
  background: #ffffff;
  padding: 48px 40px;
  max-width: 677px;
  margin: 0 auto;
  color: #222222;
}

/* 段落 */
.wechat-article p {
  font-size: 15px;
  line-height: 1.9;
  margin: 18px 0;
  color: #444444;
  text-align: justify;
  letter-spacing: 0.2px;
}

/* 一级标题 */
.wechat-article h1 {
  font-size: 28px;
  font-weight: 300;
  color: #111111;
  margin: 0 0 32px;
  padding: 0 0 20px;
  line-height: 1.35;
  letter-spacing: 2px;
  border-bottom: 1px solid #e5e5e5;
  text-align: center;
}

/* 二级标题 */
.wechat-article h2 {
  font-size: 18px;
  font-weight: 600;
  color: #111111;
  margin: 44px 0 16px;
  padding: 0;
  letter-spacing: 1px;
  text-transform: uppercase;
  position: relative;
}

.wechat-article h2::after {
  content: '';
  display: block;
  width: 32px;
  height: 2px;
  background: #111111;
  margin-top: 10px;
}

/* 三级标题 */
.wechat-article h3 {
  font-size: 16px;
  font-weight: 600;
  color: #222222;
  margin: 32px 0 12px;
  letter-spacing: 0.5px;
}

/* 四级标题 */
.wechat-article h4 {
  font-size: 14px;
  font-weight: 600;
  color: #555555;
  margin: 24px 0 10px;
  text-transform: uppercase;
  letter-spacing: 1.5px;
}

/* 强调 */
.wechat-article strong {
  font-weight: 600;
  color: #111111;
}

.wechat-article em {
  font-style: italic;
  color: #555555;
}

/* 引用 */
.wechat-article blockquote {
  border: none;
  border-top: 1px solid #e5e5e5;
  border-bottom: 1px solid #e5e5e5;
  padding: 24px 0;
  margin: 32px 0;
  background: transparent;
}

.wechat-article blockquote p {
  font-size: 16px;
  line-height: 1.8;
  color: #222222;
  text-align: center;
  font-weight: 300;
  letter-spacing: 0.5px;
  margin: 0;
}

/* 列表 */
.wechat-article ul,
.wechat-article ol {
  list-style: none;
  margin: 20px 0;
  padding: 0;
  background: transparent;
  border: none;
  font-size: 15px;
  line-height: 1.8;
  color: #444444;
}

.wechat-article ul li {
  padding: 6px 0 6px 22px;
  position: relative;
  border-bottom: 1px solid #f5f5f5;
}

.wechat-article ul li:last-child {
  border-bottom: none;
}

.wechat-article ul li::before {
  content: '';
  display: inline-block;
  width: 20px;
  margin-left: -20px;
  width: 6px;
  height: 1px;
  background: #111111;
  vertical-align: middle;
  margin-top: -2px;
  margin-right: 8px; 
}

.wechat-article ol {
  counter-reset: minimal-counter;
}

.wechat-article ol li {
  padding: 6px 0 6px 32px;
  position: relative;
  border-bottom: 1px solid #f5f5f5;
}

.wechat-article ol li:last-child {
  border-bottom: none;
}

.wechat-article ol li::before {
  counter-increment: minimal-counter;
  content: counter(minimal-counter);
  display: inline-block;
  width: 24px;
  margin-left: -32px;
  vertical-align: top;
  margin-top: 2px;
  margin-right: 8px;
  font-size: 13px;
  font-weight: 300;
  color: #999999;
  text-align: right;
}



.wechat-article li span,
.wechat-article li code,
.wechat-article li pre {
  display: inline;
}

/* 链接 */
.wechat-article a {
  color: #111111;
  text-decoration: none;
  border-bottom: 1px solid #cccccc;
}

/* 行内代码 */
.wechat-article code {
  background: #f8f8f8;
  color: #333333;
  padding: 2px 8px;
  border-radius: 0;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 0.85em;
  border: 1px solid #eeeeee;
}

/* 代码块 */
.wechat-article pre {
  background: #fafafa;
  color: #333333;
  padding: 24px;
  margin: 28px 0;
  overflow-x: auto;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 13px;
  line-height: 1.7;
  border: 1px solid #eeeeee;
}

.wechat-article pre code {
  background: none;
  color: inherit;
  padding: 0;
  border: none;
}

/* 表格 */
.wechat-article table {
  width: 100%;
  border-collapse: collapse;
  margin: 28px 0;
  font-size: 14px;
}

.wechat-article th {
  background: transparent;
  color: #999999;
  font-weight: 400;
  padding: 10px 14px;
  text-align: left;
  font-size: 11px;
  letter-spacing: 2px;
  text-transform: uppercase;
  border-bottom: 2px solid #111111;
}

.wechat-article td {
  padding: 12px 14px;
  border-bottom: 1px solid #f0f0f0;
  color: #333333;
}

.wechat-article tr:last-child td {
  border-bottom: 1px solid #e5e5e5;
}

/* 图片 */
.wechat-article img {
  max-width: 100%;
  height: auto !important;
  display: block;
  margin: 32px auto;
  border: none;
  border-radius: 0;
  box-shadow: none;
}

.wechat-article figcaption {
  font-size: 12px;
  color: #999999;
  text-align: center;
  margin-top: 10px;
  letter-spacing: 1px;
  text-transform: uppercase;
}

/* 分隔线 */
.wechat-article hr {
  border: none;
  height: 1px;
  background: #e5e5e5;
  margin: 40px 0;
}

/* 高亮 */
.wechat-article .highlight {
  background: #f5f5f5;
  padding: 1px 4px;
}

/* 响应式 */
@media (max-width: 480px) {
  .wechat-article {
    padding: 36px 20px;
  }

  .wechat-article h1 {
    font-size: 24px;
  }
}
`,
  variables: [
    {
      name: 'primaryColor',
      type: 'color',
      defaultValue: '#111111',
      description: '主色调'
    },
    {
      name: 'textColor',
      type: 'color',
      defaultValue: '#444444',
      description: '正文颜色'
    }
  ],
  defaultStyleSettings: {
    themeColor: '#111111',
    fontSize: 15,
    lineHeight: 1.9,
    textAlign: 'justify'
  }
};
