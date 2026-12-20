import { WECHAT_BASE_CSS } from './base';
import type { WeChatTemplateDefinition } from './types';

export const financeWealthTemplate: WeChatTemplateDefinition = {
  id: 'wechat-finance-wealth',
  name: '财富锦囊',
  description: '高端理财顾问风格，暖金色调搭配精致排版，适合基金定投科普、保险配置建议与个人理财规划',
  category: 'finance',
  css: WECHAT_BASE_CSS + `
.wechat-article {
  font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
  background: #fffcf5;
  padding: 44px 38px;
  max-width: 677px;
  margin: 0 auto;
  color: #3d3529;
  position: relative;
}

.wechat-article::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: linear-gradient(90deg, #b8860b, #daa520, #f0c75e);
}

.wechat-article p {
  font-size: 15.5px;
  line-height: 1.9;
  margin: 16px 0;
  color: #3d3529;
  text-align: justify;
}

.wechat-article h1 {
  font-size: 26px;
  font-weight: 700;
  color: #2a2018;
  margin: 8px 0 24px;
  padding: 18px 24px;
  line-height: 1.35;
  text-align: center;
  background: linear-gradient(135deg, #fdf6e3 0%, #fcefc7 100%);
  border-radius: 12px;
  border: 1px solid #f0dca0;
  border-top: none;
  border-left: none;
  border-right: none;
}

.wechat-article h1::after {
  content: ' ';
  display: block;
  width: 40px;
  height: 2px;
  background: #b8860b;
  margin: 14px auto 0;
}

.wechat-article h2 {
  font-size: 19px;
  font-weight: 600;
  color: #5a4820;
  margin: 36px 0 14px;
  padding: 8px 0 8px 14px;
  border-left: 4px solid #daa520;
  background: linear-gradient(90deg, rgba(218, 165, 32, 0.06) 0%, transparent 100%);
}

.wechat-article h3 {
  font-size: 16.5px;
  font-weight: 600;
  color: #6a5a30;
  margin: 28px 0 10px;
  position: relative;
  padding-left: 20px;
}

.wechat-article h3::before {
  content: '💰';
  position: absolute;
  left: 0;
  top: 1px;
  font-size: 13px;
}

.wechat-article h4 {
  font-size: 15px;
  font-weight: 600;
  color: #7a6a40;
  margin: 22px 0 8px;
}

.wechat-article strong { font-weight: 600; color: #2a2018; }
.wechat-article em { font-style: italic; color: #6a5a40; }

/* 引用 — 理财贴士 */
.wechat-article blockquote {
  border: none;
  padding: 18px 22px;
  margin: 24px 0;
  background: linear-gradient(135deg, #fdf6e3 0%, #fcefc7 100%);
  border-radius: 10px;
  border-left: 4px solid #daa520;
  position: relative;
}

.wechat-article blockquote::before {
  content: '💡 要点提示';
  display: block;
  font-size: 11px;
  font-weight: 700;
  color: #b8860b;
  margin-bottom: 8px;
  letter-spacing: 1px;
}

.wechat-article blockquote p {
  font-size: 14.5px;
  line-height: 1.8;
  color: #5a4820;
  margin: 4px 0;
}

/* 列表 */
.wechat-article ul,
.wechat-article ol {
  list-style: none;
  margin: 18px 0;
  padding: 16px 20px;
  background: #fefaf0;
  border: 1px solid #f5e8c8;
  border-radius: 10px;
  font-size: 15px;
  line-height: 1.85;
  color: #3d3529;
}

.wechat-article ul li {
  padding: 5px 0 5px 22px;
  position: relative;
}

.wechat-article ul li::before {
  content: '✓';
  color: #b8860b;
  font-size: 13px;
  font-weight: 700;
  display: inline-block;
  width: 20px;
  margin-left: -20px;
  vertical-align: middle;
  margin-top: -2px;
  
}

.wechat-article ol { counter-reset: wealth-c; }
.wechat-article ol li {
  padding: 5px 0 5px 32px;
  position: relative;
}

.wechat-article ol li::before {
  counter-increment: wealth-c;
  content: 'STEP ' counter(wealth-c);
  display: inline-block;
  width: auto;
  margin-left: -65px;
  vertical-align: top;
  margin-top: 4px;
  font-size: 9px;
  font-weight: 800;
  color: #fff;
  background: linear-gradient(135deg, #b8860b, #daa520);
  padding: 2px 6px;
  border-radius: 4px;
  text-transform: uppercase;
}

.wechat-article li span,
.wechat-article li code,
.wechat-article li pre { display: inline; }

.wechat-article a {
  color: #b8860b;
  text-decoration: none;
  border-bottom: 1px solid rgba(184, 134, 11, 0.3);
  font-weight: 500;
}

.wechat-article code {
  background: #fdf6e3;
  color: #7a6a30;
  padding: 2px 7px;
  border-radius: 4px;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 0.87em;
  border: 1px solid #f0dca0;
}

.wechat-article pre {
  background: #2a2018;
  color: #e8dcc8;
  padding: 20px 22px;
  margin: 24px 0;
  overflow-x: auto;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 13px;
  line-height: 1.7;
  border-radius: 8px;
  border-top: 3px solid #daa520;
}

.wechat-article pre code {
  background: none;
  color: inherit;
  padding: 0;
  border: none;
  border-radius: 0;
}

.wechat-article table {
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
  margin: 24px 0;
  font-size: 14px;
  border-radius: 8px;
  overflow: hidden;
  border: 1px solid #f0dca0;
}

.wechat-article th {
  background: linear-gradient(135deg, #b8860b, #daa520);
  color: #fff;
  font-weight: 600;
  padding: 11px 14px;
  text-align: left;
  font-size: 13px;
}

.wechat-article td {
  padding: 10px 14px;
  border-bottom: 1px solid #f5e8c8;
  color: #3d3529;
  font-variant-numeric: tabular-nums;
}

.wechat-article tr:nth-child(even) { background: #fefaf0; }
.wechat-article tr:last-child td { border-bottom: none; }

.wechat-article img {
  max-width: 100%;
  height: auto !important;
  display: block;
  margin: 24px auto;
  border-radius: 8px;
  border: 1px solid #f0dca0;
}

.wechat-article hr {
  border: none;
  height: auto;
  margin: 32px 0;
  text-align: center;
}

.wechat-article hr::before {
  content: '◆  ◆  ◆';
  color: #daa520;
  font-size: 8px;
  letter-spacing: 6px;
}

.wechat-article .highlight {
  background: linear-gradient(180deg, transparent 55%, rgba(218, 165, 32, 0.15) 55%);
}

@media (max-width: 480px) {
  .wechat-article { padding: 32px 20px; }
  .wechat-article h1 { font-size: 22px; padding: 14px 18px; }
}
`,
  variables: [
    { name: 'primaryColor', type: 'color', defaultValue: '#b8860b', description: '主色调（暗金）' },
    { name: 'accentColor', type: 'color', defaultValue: '#daa520', description: '强调色（金色）' },
    { name: 'backgroundColor', type: 'color', defaultValue: '#fffcf5', description: '背景颜色' }
  ],
  defaultStyleSettings: {
    themeColor: '#b8860b',
    fontSize: 15,
    lineHeight: 1.9,
    textAlign: 'justify'
  }
};
