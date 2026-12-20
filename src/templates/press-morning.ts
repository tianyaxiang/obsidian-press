import { WECHAT_BASE_CSS } from './base';
import type { WeChatTemplateDefinition } from './types';

export const pressMorningTemplate: WeChatTemplateDefinition = {
  id: 'wechat-press-morning',
  name: '晨间快报',
  description: '现代新闻速递风格，无衬线字体搭配蓝色信息层级，适合行业早报、资讯摘要与要闻速览',
  category: 'press',
  css: WECHAT_BASE_CSS + `
.wechat-article {
  font-family: -apple-system, BlinkMacSystemFont, "Helvetica Neue", "PingFang SC", "Microsoft YaHei", sans-serif;
  background: #ffffff;
  padding: 36px 32px;
  max-width: 677px;
  margin: 0 auto;
  color: #2c3e50;
  position: relative;
}

/* 顶部日期栏 */
.wechat-article::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 40px;
  background: #1a56db;
}

/* 段落 */
.wechat-article p {
  font-size: 15px;
  line-height: 1.8;
  margin: 14px 0;
  color: #374151;
  text-align: justify;
}

/* 一级标题 — 头条 */
.wechat-article h1 {
  font-size: 28px;
  font-weight: 800;
  color: #111827;
  margin: 28px 0 12px;
  padding: 0;
  line-height: 1.3;
  letter-spacing: -0.3px;
  border: none;
}

.wechat-article h1::before {
  content: 'BREAKING';
  display: inline-block;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 2px;
  color: #fff;
  background: #dc2626;
  padding: 3px 10px;
  border-radius: 3px;
  margin-bottom: 10px;
  vertical-align: top;
}

/* 二级标题 */
.wechat-article h2 {
  font-size: 20px;
  font-weight: 700;
  color: #111827;
  margin: 36px 0 12px;
  padding: 12px 0 10px;
  border-top: 3px solid #1a56db;
  border-bottom: 1px solid #e5e7eb;
  letter-spacing: -0.2px;
}

/* 三级标题 */
.wechat-article h3 {
  font-size: 17px;
  font-weight: 600;
  color: #1a56db;
  margin: 28px 0 10px;
}

.wechat-article h3::before {
  content: '▎';
  color: #1a56db;
  margin-right: 6px;
  display: inline-block;
}

/* 四级标题 */
.wechat-article h4 {
  font-size: 15px;
  font-weight: 600;
  color: #4b5563;
  margin: 22px 0 8px;
  text-transform: uppercase;
  letter-spacing: 1px;
  font-size: 13px;
}

.wechat-article strong { font-weight: 700; color: #111827; }
.wechat-article em { font-style: italic; color: #6b7280; }

/* 引用 — 要点摘要 */
.wechat-article blockquote {
  border: none;
  padding: 16px 20px;
  margin: 20px 0;
  background: #eff6ff;
  border-left: 4px solid #1a56db;
  border-radius: 0 6px 6px 0;
}

.wechat-article blockquote::before {
  content: 'KEY POINT';
  display: block;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 2px;
  color: #1a56db;
  margin-bottom: 8px;
}

.wechat-article blockquote p {
  font-size: 14.5px;
  line-height: 1.7;
  color: #1e40af;
  margin: 4px 0;
  font-weight: 500;
}

/* 列表 */
.wechat-article ul,
.wechat-article ol {
  list-style: none;
  margin: 16px 0;
  padding: 0;
  background: transparent;
  border: none;
  font-size: 15px;
  line-height: 1.75;
  color: #374151;
}

.wechat-article ul li {
  padding: 6px 0 6px 22px;
  position: relative;
  border-bottom: 1px solid #f3f4f6;
}

.wechat-article ul li:last-child { border-bottom: none; }

.wechat-article ul li::before {
  content: '';
  display: inline-block;
  width: 20px;
  margin-left: -20px;
  width: 8px;
  height: 8px;
  background: #1a56db;
  border-radius: 2px;
  vertical-align: middle;
  margin-top: -2px;
  margin-right: 8px; 
}

.wechat-article ol { counter-reset: morning-c; }
.wechat-article ol li {
  padding: 6px 0 6px 32px;
  position: relative;
  border-bottom: 1px solid #f3f4f6;
}

.wechat-article ol li:last-child { border-bottom: none; }

.wechat-article ol li::before {
  counter-increment: morning-c;
  content: counter(morning-c);
  display: inline-block;
  width: 22px;
  height: 22px;
  margin-left: -32px;
  vertical-align: top;
  margin-top: 2px;
  margin-right: 8px;
  text-align: center;
  line-height: 22px;
  font-size: 12px;
  font-weight: 800;
  color: #fff;
  background: #1a56db;
  border-radius: 4px;
}

.wechat-article li span,
.wechat-article li code,
.wechat-article li pre { display: inline; }

.wechat-article a {
  color: #1a56db;
  text-decoration: none;
  font-weight: 500;
  border-bottom: 1px solid rgba(26, 86, 219, 0.3);
}

.wechat-article code {
  background: #f3f4f6;
  color: #374151;
  padding: 2px 7px;
  border-radius: 4px;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 0.87em;
}

.wechat-article pre {
  background: #111827;
  color: #e5e7eb;
  padding: 20px 22px;
  margin: 24px 0;
  overflow-x: auto;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 13px;
  line-height: 1.7;
  border-radius: 8px;
}

.wechat-article pre code {
  background: none;
  color: inherit;
  padding: 0;
  border-radius: 0;
}

.wechat-article table {
  width: 100%;
  border-collapse: collapse;
  margin: 24px 0;
  font-size: 14px;
}

.wechat-article th {
  background: #1a56db;
  color: #fff;
  font-weight: 600;
  padding: 10px 14px;
  text-align: left;
  font-size: 12px;
  letter-spacing: 1px;
  text-transform: uppercase;
}

.wechat-article td {
  padding: 10px 14px;
  border-bottom: 1px solid #e5e7eb;
  color: #374151;
}

.wechat-article tr:nth-child(even) { background: #f9fafb; }
.wechat-article tr:last-child td { border-bottom: 2px solid #1a56db; }

.wechat-article img {
  max-width: 100%;
  height: auto !important;
  display: block;
  margin: 24px auto;
  border-radius: 6px;
  border: 1px solid #e5e7eb;
}

.wechat-article figcaption {
  font-size: 12px;
  color: #9ca3af;
  text-align: left;
  margin-top: 6px;
  padding-left: 4px;
  border-left: 2px solid #1a56db;
}

.wechat-article hr {
  border: none;
  height: 2px;
  background: #e5e7eb;
  margin: 32px 0;
}

.wechat-article .highlight {
  background: rgba(26, 86, 219, 0.08);
  padding: 1px 4px;
  border-radius: 2px;
}

@media (max-width: 480px) {
  .wechat-article { padding: 28px 18px; }
  .wechat-article h1 { font-size: 24px; }
}
`,
  variables: [
    { name: 'primaryColor', type: 'color', defaultValue: '#1a56db', description: '主色调（新闻蓝）' },
    { name: 'accentColor', type: 'color', defaultValue: '#dc2626', description: '强调色（速报红）' }
  ],
  defaultStyleSettings: {
    themeColor: '#1a56db',
    fontSize: 15,
    lineHeight: 1.8,
    textAlign: 'justify'
  }
};
