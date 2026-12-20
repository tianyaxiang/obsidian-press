import { WECHAT_BASE_CSS } from './base';
import type { WeChatTemplateDefinition } from './types';

export const financeMarketTemplate: WeChatTemplateDefinition = {
  id: 'wechat-finance-market',
  name: '市场脉搏',
  description: '证券交易所风格，红绿双色系搭配实时数据感排版，适合股市复盘、期货解析与交易策略分享',
  category: 'finance',
  css: WECHAT_BASE_CSS + `
.wechat-article {
  font-family: -apple-system, BlinkMacSystemFont, "Helvetica Neue", "PingFang SC", "Microsoft YaHei", sans-serif;
  background: #0f1419;
  padding: 36px 32px;
  max-width: 677px;
  margin: 0 auto;
  color: #c8cdd5;
  position: relative;
}

.wechat-article::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: linear-gradient(90deg, #e74c3c 0%, #e74c3c 50%, #27ae60 50%, #27ae60 100%);
}

.wechat-article p {
  font-size: 14.5px;
  line-height: 1.8;
  margin: 14px 0;
  color: #b0b8c8;
  text-align: justify;
}

.wechat-article h1 {
  font-size: 24px;
  font-weight: 700;
  color: #e8ecf0;
  margin: 12px 0 16px;
  padding: 14px 0;
  line-height: 1.3;
  border: none;
  border-bottom: 1px solid #2a3040;
  position: relative;
}

.wechat-article h1::before {
  content: 'MARKET PULSE';
  display: block;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 3px;
  color: #e74c3c;
  margin-bottom: 8px;
}

.wechat-article h2 {
  font-size: 18px;
  font-weight: 600;
  color: #e0e4ea;
  margin: 32px 0 12px;
  padding: 10px 14px;
  background: rgba(231, 76, 60, 0.06);
  border-left: 3px solid #e74c3c;
}

.wechat-article h3 {
  font-size: 16px;
  font-weight: 600;
  color: #27ae60;
  margin: 26px 0 10px;
}

.wechat-article h3::before {
  content: '▶ ';
  color: #27ae60;
  font-size: 10px;
}

.wechat-article h4 {
  font-size: 14px;
  font-weight: 600;
  color: #8090a8;
  margin: 20px 0 8px;
  text-transform: uppercase;
  letter-spacing: 1.5px;
}

.wechat-article strong { font-weight: 600; color: #e8ecf0; }
.wechat-article em { font-style: italic; color: #8090a8; }

/* 引用 — 市场信号 */
.wechat-article blockquote {
  border: 1px solid #2a3040;
  border-left: 3px solid #e74c3c;
  padding: 14px 18px;
  margin: 22px 0;
  background: rgba(231, 76, 60, 0.04);
  border-radius: 0 6px 6px 0;
}

.wechat-article blockquote::before {
  content: '⚡ SIGNAL';
  display: block;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 2px;
  color: #e74c3c;
  margin-bottom: 8px;
}

.wechat-article blockquote p {
  font-size: 14px;
  line-height: 1.75;
  color: #c0c8d8;
  margin: 4px 0;
  font-weight: 500;
}

/* 列表 */
.wechat-article ul,
.wechat-article ol {
  list-style: none;
  margin: 16px 0;
  padding: 12px 16px;
  background: #161c24;
  border: 1px solid #2a3040;
  border-radius: 6px;
  font-size: 14px;
  line-height: 1.75;
  color: #b0b8c8;
}

.wechat-article ul li {
  padding: 4px 0 4px 20px;
  position: relative;
  border-bottom: 1px solid #1e2630;
}

.wechat-article ul li:last-child { border-bottom: none; }

.wechat-article ul li::before {
  content: '●';
  color: #27ae60;
  font-size: 6px;
  display: inline-block;
  width: 20px;
  margin-left: -20px;
  vertical-align: middle;
  margin-top: -2px;
  margin-right: 8px; 
}

.wechat-article ol { counter-reset: market-c; }
.wechat-article ol li {
  padding: 4px 0 4px 28px;
  position: relative;
  border-bottom: 1px solid #1e2630;
}

.wechat-article ol li:last-child { border-bottom: none; }

.wechat-article ol li::before {
  counter-increment: market-c;
  content: '#' counter(market-c);
  display: inline-block;
  width: 22px;
  margin-left: -30px;
  vertical-align: top;
  margin-top: 2px;
  text-align: center;
  font-size: 13px;
  font-weight: 700;
  color: #e74c3c;
  font-family: "SF Mono", Menlo, Consolas, monospace;
}

.wechat-article li span,
.wechat-article li code,
.wechat-article li pre { display: inline; }

.wechat-article a {
  color: #5dade2;
  text-decoration: none;
  border-bottom: 1px dashed rgba(93, 173, 226, 0.4);
}

.wechat-article code {
  background: rgba(39, 174, 96, 0.1);
  color: #27ae60;
  padding: 2px 7px;
  border-radius: 3px;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 0.87em;
  border: 1px solid #1e2e28;
}

.wechat-article pre {
  background: #0a0e12;
  color: #c8d0e0;
  padding: 18px 20px;
  margin: 22px 0;
  overflow-x: auto;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 12.5px;
  line-height: 1.7;
  border-radius: 6px;
  border: 1px solid #1e2630;
}

.wechat-article pre code {
  background: none;
  color: inherit;
  padding: 0;
  border: none;
  border-radius: 0;
}

/* 表格 — 行情数据 */
.wechat-article table {
  width: 100%;
  border-collapse: collapse;
  margin: 22px 0;
  font-size: 13px;
  font-family: "SF Mono", Menlo, Consolas, -apple-system, monospace;
  border: 1px solid #2a3040;
  overflow: hidden;
}

.wechat-article th {
  background: #161c24;
  color: #8090a8;
  font-weight: 600;
  padding: 9px 12px;
  text-align: right;
  font-size: 11px;
  letter-spacing: 1px;
  text-transform: uppercase;
  border-bottom: 1px solid #2a3040;
}

.wechat-article th:first-child { text-align: left; }

.wechat-article td {
  padding: 8px 12px;
  border-bottom: 1px solid #1e2630;
  color: #c0c8d8;
  text-align: right;
  font-variant-numeric: tabular-nums;
}

.wechat-article td:first-child {
  text-align: left;
  color: #e0e4ea;
  font-weight: 500;
  font-family: -apple-system, "Segoe UI", "Microsoft YaHei", sans-serif;
}

.wechat-article tr:last-child td { border-bottom: none; }

.wechat-article img {
  max-width: 100%;
  height: auto !important;
  display: block;
  margin: 22px auto;
  border-radius: 6px;
  border: 1px solid #2a3040;
}

.wechat-article hr {
  border: none;
  height: 1px;
  background: #2a3040;
  margin: 28px 0;
}

.wechat-article .highlight {
  background: rgba(231, 76, 60, 0.12);
  padding: 1px 4px;
  border-radius: 2px;
}

@media (max-width: 480px) {
  .wechat-article { padding: 28px 18px; }
  .wechat-article h1 { font-size: 21px; }
}
`,
  variables: [
    { name: 'primaryColor', type: 'color', defaultValue: '#e74c3c', description: '主色调（涨红）' },
    { name: 'accentColor', type: 'color', defaultValue: '#27ae60', description: '辅助色（跌绿）' },
    { name: 'backgroundColor', type: 'color', defaultValue: '#0f1419', description: '背景颜色' }
  ],
  defaultStyleSettings: {
    themeColor: '#e74c3c',
    fontSize: 14,
    lineHeight: 1.8,
    textAlign: 'justify'
  }
};
