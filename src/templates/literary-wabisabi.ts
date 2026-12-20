import { WECHAT_BASE_CSS } from './base';
import type { WeChatTemplateDefinition } from './types';

export const literaryWabisabiTemplate: WeChatTemplateDefinition = {
  id: 'wechat-literary-wabisabi',
  name: '侘寂之美',
  description: '日式侘寂美学风格，极度克制的灰调配大面积留白，适合冥想札记、设计美学与极简生活方式',
  category: 'literary',
  css: WECHAT_BASE_CSS + `
.wechat-article {
  font-family: "Noto Serif SC", "Source Han Serif SC", "Songti SC", "Hiragino Mincho ProN", Georgia, SimSun, serif;
  background: #f7f6f3;
  padding: 56px 44px;
  max-width: 677px;
  margin: 0 auto;
  color: #5a5a58;
}

.wechat-article p {
  font-size: 15.5px;
  line-height: 2.2;
  margin: 22px 0;
  color: #5a5a58;
  text-align: justify;
  letter-spacing: 0.8px;
}

.wechat-article h1 {
  font-size: 24px;
  font-weight: 400;
  color: #3a3a38;
  margin: 0 0 48px;
  padding: 40px 0 24px;
  text-align: center;
  letter-spacing: 10px;
  border: none;
  position: relative;
}

.wechat-article h1::after {
  content: '';
  display: block;
  width: 60px;
  height: 1px;
  background: #c8c6c0;
  margin: 28px auto 0;
}

.wechat-article h2 {
  font-size: 18px;
  font-weight: 400;
  color: #4a4a48;
  margin: 52px 0 20px;
  padding: 0;
  letter-spacing: 5px;
  text-align: center;
  border: none;
}

.wechat-article h3 {
  font-size: 16px;
  font-weight: 500;
  color: #5a5a58;
  margin: 36px 0 14px;
  letter-spacing: 2px;
}

.wechat-article h4 {
  font-size: 15px;
  font-weight: 400;
  color: #7a7a78;
  margin: 28px 0 10px;
  font-style: italic;
}

.wechat-article strong { font-weight: 600; color: #3a3a38; }
.wechat-article em { font-style: italic; color: #7a7a78; }

.wechat-article blockquote {
  border: none;
  padding: 32px 20px;
  margin: 36px 0;
  background: transparent;
  text-align: center;
}

.wechat-article blockquote::before {
  content: '';
  display: block;
  width: 24px;
  height: 1px;
  background: #c8c6c0;
  margin: 0 auto 16px;
}

.wechat-article blockquote::after {
  content: '';
  display: block;
  width: 24px;
  height: 1px;
  background: #c8c6c0;
  margin: 16px auto 0;
}

.wechat-article blockquote p {
  font-size: 16px;
  line-height: 2;
  color: #6a6a68;
  text-align: center;
  margin: 4px 0;
  letter-spacing: 1.5px;
}

.wechat-article ul,
.wechat-article ol {
  list-style: none;
  margin: 24px 0;
  padding: 0;
  background: transparent;
  border: none;
  font-size: 15px;
  line-height: 2.1;
  color: #5a5a58;
}

.wechat-article ul li {
  padding: 4px 0 4px 22px;
  position: relative;
}

.wechat-article ul li::before {
  content: '·';
  color: #b0aea8;
  font-size: 20px;
  display: inline-block;
  width: 20px;
  margin-left: -20px;
  vertical-align: middle;
  margin-top: -2px;
  margin-right: 8px; 
}

.wechat-article ol { counter-reset: wabi-c; }
.wechat-article ol li {
  padding: 4px 0 4px 30px;
  position: relative;
}

.wechat-article ol li::before {
  counter-increment: wabi-c;
  content: counter(wabi-c);
  display: inline-block;
  width: 22px;
  margin-left: -30px;
  vertical-align: top;
  margin-top: 4px;
  margin-right: 8px; 
  text-align: center;
  font-size: 12px;
  font-weight: 300;
  color: #b0aea8;
}

.wechat-article li span,
.wechat-article li code,
.wechat-article li pre { display: inline; }

.wechat-article a {
  color: #6a6a68;
  text-decoration: none;
  border-bottom: 1px solid #d8d6d0;
}

.wechat-article code {
  background: #efeeeb;
  color: #5a5a58;
  padding: 2px 6px;
  border-radius: 2px;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 0.85em;
}

.wechat-article pre {
  background: #efeeeb;
  color: #4a4a48;
  padding: 24px;
  margin: 28px 0;
  overflow-x: auto;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 13px;
  line-height: 1.7;
  border: none;
}

.wechat-article pre code {
  background: none;
  color: inherit;
  padding: 0;
}

.wechat-article table {
  width: 100%;
  border-collapse: collapse;
  margin: 28px 0;
  font-size: 14px;
}

.wechat-article th {
  background: transparent;
  color: #8a8a88;
  font-weight: 400;
  padding: 12px 14px;
  text-align: left;
  font-size: 12px;
  letter-spacing: 3px;
  border-bottom: 1px solid #c8c6c0;
}

.wechat-article td {
  padding: 14px 14px;
  border-bottom: 1px solid #e8e6e0;
  color: #5a5a58;
}

.wechat-article tr:last-child td { border-bottom: 1px solid #c8c6c0; }

.wechat-article img {
  max-width: 88%;
  height: auto !important;
  display: block;
  margin: 36px auto;
  border: none;
  border-radius: 0;
  box-shadow: none;
  opacity: 0.95;
}

.wechat-article figcaption {
  font-size: 12px;
  color: #b0aea8;
  text-align: center;
  margin-top: 12px;
  letter-spacing: 3px;
}

.wechat-article hr {
  border: none;
  height: auto;
  margin: 48px 0;
  text-align: center;
}

.wechat-article hr::before {
  content: '';
  display: inline-block;
  width: 4px;
  height: 4px;
  background: #c8c6c0;
  border-radius: 50%;
}

.wechat-article .highlight {
  background: transparent;
  border-bottom: 1px solid #c8c6c0;
}

@media (max-width: 480px) {
  .wechat-article { padding: 40px 24px; }
  .wechat-article h1 { font-size: 20px; letter-spacing: 6px; }
  .wechat-article p { font-size: 15px; line-height: 2; }
}
`,
  variables: [
    { name: 'textColor', type: 'color', defaultValue: '#5a5a58', description: '正文颜色' },
    { name: 'backgroundColor', type: 'color', defaultValue: '#f7f6f3', description: '背景颜色' }
  ],
  defaultStyleSettings: {
    themeColor: '#5a5a58',
    fontSize: 15,
    lineHeight: 2.2,
    textAlign: 'justify'
  }
};
