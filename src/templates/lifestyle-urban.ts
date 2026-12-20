import { WECHAT_BASE_CSS } from './base';
import type { WeChatTemplateDefinition } from './types';

export const lifestyleUrbanTemplate: WeChatTemplateDefinition = {
  id: 'wechat-lifestyle-urban',
  name: '城市漫步',
  description: '现代都市生活风格，莫兰迪色系搭配利落版式，适合城市探店、咖啡文化与都市生活方式',
  category: 'lifestyle',
  css: WECHAT_BASE_CSS + `
.wechat-article {
  font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", "Hiragino Sans GB", "Segoe UI", "Microsoft YaHei", sans-serif;
  background: #f5f3f0;
  padding: 40px 36px;
  max-width: 677px;
  margin: 0 auto;
  color: #4a4744;
}

.wechat-article p {
  font-size: 15px;
  line-height: 1.9;
  margin: 16px 0;
  color: #4a4744;
  text-align: justify;
}

.wechat-article h1 {
  font-size: 24px;
  font-weight: 700;
  color: #2d2a28;
  margin: 0 0 24px;
  padding: 20px 24px;
  line-height: 1.4;
  background: #ffffff;
  border-radius: 12px;
  text-align: center;
  border: none;
  box-shadow: 0 2px 12px rgba(74, 71, 68, 0.06);
  position: relative;
}

.wechat-article h1::after {
  content: '';
  display: block;
  width: 40px;
  height: 3px;
  background: linear-gradient(90deg, #b8a99a, #9c8e80);
  margin: 14px auto 0;
  border-radius: 2px;
}

.wechat-article h2 {
  font-size: 18px;
  font-weight: 600;
  color: #3a3735;
  margin: 36px 0 14px;
  padding: 0 0 10px;
  border-bottom: 1px solid #e0dcd8;
  position: relative;
}

.wechat-article h2::before {
  content: '◎';
  color: #b8a99a;
  margin-right: 8px;
  font-size: 14px;
  display: inline-block;
}

.wechat-article h3 {
  font-size: 16px;
  font-weight: 600;
  color: #4a4744;
  margin: 28px 0 10px;
}

.wechat-article h4 {
  font-size: 14px;
  font-weight: 600;
  color: #6a6764;
  margin: 22px 0 8px;
}

.wechat-article strong { font-weight: 600; color: #2d2a28; }
.wechat-article em { font-style: italic; color: #7a7774; }

.wechat-article blockquote {
  border: none;
  padding: 20px 24px;
  margin: 24px 0;
  background: #ffffff;
  border-radius: 12px;
  border-left: 4px solid #b8a99a;
  box-shadow: 0 1px 8px rgba(74, 71, 68, 0.05);
}

.wechat-article blockquote p {
  font-size: 14.5px;
  line-height: 1.8;
  color: #6a6764;
  margin: 4px 0;
}

.wechat-article ul,
.wechat-article ol {
  list-style: none;
  margin: 18px 0;
  padding: 16px 20px;
  background: #ffffff;
  border: none;
  border-radius: 12px;
  font-size: 15px;
  line-height: 1.85;
  color: #4a4744;
  box-shadow: 0 1px 8px rgba(74, 71, 68, 0.05);
}

.wechat-article ul li {
  padding: 5px 0 5px 22px;
  position: relative;
}

.wechat-article ul li::before {
  content: '';
  display: inline-block;
  width: 20px;
  margin-left: -20px;
  width: 8px;
  height: 8px;
  background: #b8a99a;
  border-radius: 50%;
  vertical-align: middle;
  margin-top: -2px; 
  margin-right: 8px; 
}

.wechat-article ol { counter-reset: urban-c; }
.wechat-article ol li {
  padding: 5px 0 5px 30px;
  position: relative;
}

.wechat-article ol li::before {
  counter-increment: urban-c;
  content: counter(urban-c);
  font-weight: 700;
  color: #fff;
  background: #b8a99a;
  display: inline-block;
  width: 22px;
  height: 22px;
  margin-left: -30px;
  vertical-align: top;
  margin-top: 2px;
  margin-right: 8px;
  text-align: center;
  line-height: 22px;
  font-size: 11px;
  border-radius: 6px;
}

.wechat-article li span,
.wechat-article li code,
.wechat-article li pre { display: inline; }

.wechat-article a {
  color: #9c8e80;
  text-decoration: none;
  border-bottom: 1px solid #d0c8c0;
  font-weight: 500;
}

.wechat-article code {
  background: #eae7e3;
  color: #5a5450;
  padding: 2px 8px;
  border-radius: 6px;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 0.87em;
}

.wechat-article pre {
  background: #2d2a28;
  color: #d8d4d0;
  padding: 20px 24px;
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
  background: #fff;
  box-shadow: 0 1px 8px rgba(74, 71, 68, 0.05);
}

.wechat-article th {
  background: #b8a99a;
  color: #fff;
  font-weight: 600;
  padding: 11px 14px;
  text-align: left;
  font-size: 13px;
}

.wechat-article td {
  padding: 10px 14px;
  border-bottom: 1px solid #f0ece8;
  color: #4a4744;
}

.wechat-article tr:last-child td { border-bottom: none; }

.wechat-article img {
  max-width: 100%;
  height: auto !important;
  display: block;
  margin: 28px auto;
  border-radius: 12px;
  box-shadow: 0 4px 16px rgba(74, 71, 68, 0.1);
}

.wechat-article hr {
  border: none;
  height: auto;
  margin: 32px 0;
  text-align: center;
}

.wechat-article hr::before {
  content: '●  ●  ●';
  color: #c8c0b8;
  font-size: 6px;
  letter-spacing: 6px;
}

.wechat-article .highlight {
  background: linear-gradient(180deg, transparent 55%, rgba(184, 169, 154, 0.2) 55%);
}

@media (max-width: 480px) {
  .wechat-article { padding: 32px 20px; }
  .wechat-article h1 { font-size: 21px; padding: 16px 20px; }
}
`,
  variables: [
    { name: 'primaryColor', type: 'color', defaultValue: '#b8a99a', description: '主色调（莫兰迪棕）' },
    { name: 'backgroundColor', type: 'color', defaultValue: '#f5f3f0', description: '背景颜色' }
  ],
  defaultStyleSettings: {
    themeColor: '#b8a99a',
    fontSize: 15,
    lineHeight: 1.9,
    textAlign: 'justify'
  }
};
