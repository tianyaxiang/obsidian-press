import { WECHAT_BASE_CSS } from './base';
import type { WeChatTemplateDefinition } from './types';

export const darkMinimalTemplate: WeChatTemplateDefinition = {
  id: 'wechat-dark-minimal',
  name: '暗夜极简',
  description: '纯粹的深色极简风格，低对比度柔和文字搭配精细分隔线，适合夜间阅读、深度思考与个人随笔',
  category: 'dark',
  css: WECHAT_BASE_CSS + `
.wechat-article {
  font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", "Hiragino Sans GB", "Segoe UI", "Microsoft YaHei", sans-serif;
  background: #1a1a2e;
  padding: 44px 40px;
  max-width: 677px;
  margin: 0 auto;
  color: #a8a8c0;
}

.wechat-article p {
  font-size: 15px;
  line-height: 1.95;
  margin: 16px 0;
  color: #a8a8c0;
  text-align: justify;
  letter-spacing: 0.3px;
}

.wechat-article h1 {
  font-size: 26px;
  font-weight: 300;
  color: #e8e8f0;
  margin: 0 0 32px;
  padding: 0 0 20px;
  text-align: center;
  letter-spacing: 4px;
  border-bottom: 1px solid #2a2a45;
  border-top: none;
  border-left: none;
  border-right: none;
}

.wechat-article h2 {
  font-size: 19px;
  font-weight: 500;
  color: #d0d0e0;
  margin: 40px 0 16px;
  padding: 0;
  letter-spacing: 1px;
  position: relative;
}

.wechat-article h2::after {
  content: '';
  display: block;
  width: 28px;
  height: 1px;
  background: #4a4a6a;
  margin-top: 10px;
}

.wechat-article h3 {
  font-size: 16px;
  font-weight: 500;
  color: #c0c0d8;
  margin: 28px 0 10px;
}

.wechat-article h4 {
  font-size: 14px;
  font-weight: 500;
  color: #9898b0;
  margin: 22px 0 8px;
  text-transform: uppercase;
  letter-spacing: 2px;
}

.wechat-article strong { font-weight: 600; color: #e0e0f0; }
.wechat-article em { font-style: italic; color: #8888a8; }

.wechat-article blockquote {
  border: none;
  border-left: 2px solid #3a3a58;
  padding: 16px 24px;
  margin: 28px 0;
  background: rgba(255, 255, 255, 0.02);
}

.wechat-article blockquote p {
  font-size: 14.5px;
  line-height: 1.85;
  color: #8888a8;
  margin: 4px 0;
  font-style: italic;
}

.wechat-article ul,
.wechat-article ol {
  list-style: none;
  margin: 20px 0;
  padding: 0;
  background: transparent;
  border: none;
  font-size: 15px;
  line-height: 1.85;
  color: #a8a8c0;
}

.wechat-article ul li {
  padding: 5px 0 5px 20px;
  position: relative;
  border-bottom: 1px solid rgba(255, 255, 255, 0.03);
}

.wechat-article ul li:last-child { border-bottom: none; }

.wechat-article ul li::before {
  content: '';
  display: inline-block;
  width: 20px;
  margin-left: -20px;
  width: 5px;
  height: 1px;
  background: #5a5a7a;
  vertical-align: middle;
  margin-top: -2px;
}

.wechat-article ol { counter-reset: dark-min; }
.wechat-article ol li {
  padding: 5px 0 5px 28px;
  position: relative;
  border-bottom: 1px solid rgba(255, 255, 255, 0.03);
}

.wechat-article ol li:last-child { border-bottom: none; }

.wechat-article ol li::before {
  counter-increment: dark-min;
  content: counter(dark-min);
  display: inline-block;
  width: 24px;
  margin-left: -28px;
  vertical-align: top;
  margin-top: 6px;
  margin-right: 8px; 
  font-size: 12px;
  font-weight: 300;
  color: #5a5a7a;
  text-align: left;
}

.wechat-article li span,
.wechat-article li code,
.wechat-article li pre { display: inline; }

.wechat-article a {
  color: #7878b0;
  text-decoration: none;
  border-bottom: 1px solid #3a3a58;
}

.wechat-article code {
  background: rgba(255, 255, 255, 0.05);
  color: #b8b8d8;
  padding: 2px 8px;
  border-radius: 3px;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 0.85em;
  border: 1px solid #2a2a45;
}

.wechat-article pre {
  background: #12121f;
  color: #b8b8d8;
  padding: 22px 24px;
  margin: 28px 0;
  overflow-x: auto;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 13px;
  line-height: 1.7;
  border: 1px solid #22223a;
}

.wechat-article pre code {
  background: none;
  color: inherit;
  padding: 0;
  border: none;
}

.wechat-article table {
  width: 100%;
  border-collapse: collapse;
  margin: 28px 0;
  font-size: 14px;
}

.wechat-article th {
  background: transparent;
  color: #686888;
  font-weight: 400;
  padding: 10px 14px;
  text-align: left;
  font-size: 11px;
  letter-spacing: 2px;
  text-transform: uppercase;
  border-bottom: 1px solid #2a2a45;
}

.wechat-article td {
  padding: 12px 14px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.04);
  color: #a8a8c0;
}

.wechat-article tr:last-child td { border-bottom: 1px solid #2a2a45; }

.wechat-article img {
  max-width: 100%;
  height: auto !important;
  display: block;
  margin: 28px auto;
  border-radius: 4px;
  opacity: 0.92;
}

.wechat-article hr {
  border: none;
  height: 1px;
  background: #2a2a45;
  margin: 40px 0;
}

.wechat-article .highlight {
  background: rgba(120, 120, 176, 0.15);
  padding: 1px 4px;
}

@media (max-width: 480px) {
  .wechat-article { padding: 36px 22px; }
  .wechat-article h1 { font-size: 22px; letter-spacing: 2px; }
}
`,
  variables: [
    { name: 'primaryColor', type: 'color', defaultValue: '#7878b0', description: '主色调（暗紫灰）' },
    { name: 'backgroundColor', type: 'color', defaultValue: '#1a1a2e', description: '背景颜色' }
  ],
  defaultStyleSettings: {
    themeColor: '#7878b0',
    fontSize: 15,
    lineHeight: 1.95,
    textAlign: 'justify'
  }
};
