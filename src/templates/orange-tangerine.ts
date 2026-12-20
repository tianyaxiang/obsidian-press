import { WECHAT_BASE_CSS } from './base';
import type { WeChatTemplateDefinition } from './types';

export const orangeTangerineTemplate: WeChatTemplateDefinition = {
  id: 'wechat-orange-tangerine',
  name: '橘子汽水',
  description: '清新活泼的橘色系，白底搭配明快橙色卡片装饰，适合运营干货、社群分享与轻知识科普',
  category: 'business',
  css: WECHAT_BASE_CSS + `
.wechat-article {
  font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
  background: #ffffff;
  padding: 40px 36px;
  max-width: 677px;
  margin: 0 auto;
  color: #3a3a3a;
}

.wechat-article p {
  font-size: 15px;
  line-height: 1.85;
  margin: 14px 0;
  color: #444444;
  text-align: justify;
}

.wechat-article h1 {
  font-size: 24px;
  font-weight: 700;
  color: #333333;
  margin: 0 0 24px;
  padding: 16px 20px 16px 24px;
  background: #fff;
  border: none;
  border-left: 5px solid #ff8c42;
  border-radius: 0 10px 10px 0;
  box-shadow: 0 2px 12px rgba(255, 140, 66, 0.12);
}

.wechat-article h2 {
  font-size: 18px;
  font-weight: 700;
  color: #d05a10;
  margin: 32px 0 16px;
  padding: 10px 18px;
  background: #fff3ea;
  border-left: 4px solid #ff8c42;
  border-radius: 0 8px 8px 0;
}

.wechat-article h3 {
  font-size: 16px;
  font-weight: 600;
  color: #e07030;
  margin: 26px 0 10px;
  padding-bottom: 6px;
  border-bottom: 2px dashed #ffe0c8;
}

.wechat-article h4 {
  font-size: 15px;
  font-weight: 600;
  color: #a06030;
  margin: 20px 0 8px;
}

.wechat-article strong { font-weight: 600; color: #d06828; }
.wechat-article em { font-style: italic; color: #888888; }

/* 引用 — 划重点 */
.wechat-article blockquote {
  border: 2px dashed #ffc89e;
  padding: 18px 22px;
  margin: 24px 0;
  background: #fff8f2;
  border-radius: 12px;
  position: relative;
}

.wechat-article blockquote::before {
  content: '📌 划重点';
  display: block;
  font-size: 12px;
  font-weight: 700;
  color: #ff8c42;
  margin-bottom: 8px;
}

.wechat-article blockquote p {
  font-size: 14.5px;
  line-height: 1.8;
  color: #6a5a4a;
  margin: 4px 0;
}

.wechat-article ul,
.wechat-article ol {
  list-style: none;
  margin: 18px 0;
  padding: 14px 20px;
  background: #fff8f2;
  border: 1px solid #ffe8d4;
  border-radius: 12px;
  font-size: 15px;
  line-height: 1.85;
  color: #444444;
}

.wechat-article ul li {
  padding: 5px 0 5px 22px;
  position: relative;
}

.wechat-article ul li::before {
  content: '✔';
  color: #ff8c42;
  font-size: 12px;
  font-weight: 700;
  display: inline-block;
  width: 20px;
  margin-left: -20px;
  vertical-align: middle;
  margin-top: -2px;
  margin-right: 8px; 
}

.wechat-article ol { counter-reset: tang-c; }
.wechat-article ol li {
  padding: 5px 0 5px 32px;
  position: relative;
}

.wechat-article ol li::before {
  counter-increment: tang-c;
  content: counter(tang-c);
  font-weight: 800;
  color: #fff;
  background: #ff8c42;
  display: inline-block;
  width: 24px;
  height: 24px;
  margin-left: -32px;
  vertical-align: top;
  margin-top: 2px;
  margin-right: 8px;
  text-align: center;
  line-height: 24px;
  font-size: 12px;
  border-radius: 8px;
}

.wechat-article li span,
.wechat-article li code,
.wechat-article li pre { display: inline; }

.wechat-article a {
  color: #ff8c42;
  text-decoration: none;
  font-weight: 500;
  border-bottom: 1px solid #ffc89e;
}

.wechat-article code {
  background: #fff3ea;
  color: #d06828;
  padding: 2px 8px;
  border-radius: 6px;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 0.87em;
  border: 1px solid #ffe0c8;
}

.wechat-article pre {
  background: #2a1e14;
  color: #f0dcc8;
  padding: 20px 22px;
  margin: 24px 0;
  overflow-x: auto;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 13px;
  line-height: 1.7;
  border-radius: 12px;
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
  border-radius: 12px;
  overflow: hidden;
  border: 1px solid #ffe0c8;
}

.wechat-article th {
  background: linear-gradient(135deg, #ff8c42, #ffaa5c);
  color: #fff;
  font-weight: 600;
  padding: 11px 14px;
  text-align: left;
  font-size: 13px;
}

.wechat-article td {
  padding: 10px 14px;
  border-bottom: 1px solid #fff0e4;
  color: #444444;
}

.wechat-article tr:nth-child(even) { background: #fff8f2; }
.wechat-article tr:last-child td { border-bottom: none; }

.wechat-article img {
  max-width: 100%;
  height: auto !important;
  display: block;
  margin: 24px auto;
  border-radius: 12px;
  box-shadow: 0 4px 16px rgba(255, 140, 66, 0.1);
}

.wechat-article hr {
  border: none;
  height: auto;
  margin: 28px 0;
  text-align: center;
}

.wechat-article hr::before {
  content: '🍊  🍊  🍊';
  font-size: 10px;
  letter-spacing: 6px;
}

.wechat-article .highlight {
  background: linear-gradient(180deg, transparent 55%, rgba(255, 140, 66, 0.18) 55%);
}

@media (max-width: 480px) {
  .wechat-article { padding: 32px 20px; }
  .wechat-article h1 { font-size: 21px; }
}
`,
  variables: [
    { name: 'primaryColor', type: 'color', defaultValue: '#ff8c42', description: '主色调（橘橙）' },
    { name: 'accentColor', type: 'color', defaultValue: '#ffaa5c', description: '辅助色（浅橙）' }
  ],
  defaultStyleSettings: {
    themeColor: '#ff8c42',
    fontSize: 15,
    lineHeight: 1.85,
    textAlign: 'justify'
  }
};
