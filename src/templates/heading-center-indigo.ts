import { WECHAT_BASE_CSS } from './base';
import type { WeChatTemplateDefinition } from './types';

export const headingCenterIndigoTemplate: WeChatTemplateDefinition = {
  id: 'wechat-heading-center-indigo',
  name: '居中·靛蓝',
  description: '沉稳专业的居中标题设计，靛蓝纯色系，h2 居中双横线夹文字、h3 居中菱形点缀，适合行业分析与专业报告',
  category: 'basic',
  css: WECHAT_BASE_CSS + `
.wechat-article {
  font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
  background: #fafaff;
  padding: 40px 36px;
  max-width: 677px;
  margin: 0 auto;
  color: #2e3448;
}

.wechat-article p {
  font-size: 15px;
  line-height: 1.9;
  margin: 16px 0;
  color: #3a4058;
  text-align: justify;
}

.wechat-article h1 {
  font-size: 26px;
  font-weight: 700;
  color: #3730a3;
  margin: 0 0 32px;
  padding: 24px 0 20px;
  text-align: center;
  letter-spacing: 3px;
  border: none;
  position: relative;
}

.wechat-article h1::after {
  content: ' ';
  display: block;
  width: 48px;
  height: 3px;
  background: #3730a3;
  margin: 16px auto 0;
}

/* h2 — 居中，左右横线夹文字 */
.wechat-article h2 {
  font-size: 17px;
  font-weight: 700;
  color: #3730a3;
  margin: 40px 0 18px;
  padding: 0;
  text-align: center;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16px;
}

.wechat-article h2::before,
.wechat-article h2::after {
  content: ' ';
  flex: 1;
  max-width: 80px;
  height: 1px;
  background: #3730a3;
}

/* h3 — 居中，菱形装饰 */
.wechat-article h3 {
  font-size: 15.5px;
  font-weight: 600;
  color: #4338ca;
  margin: 28px 0 14px;
  text-align: center;
  letter-spacing: 1px;
}

.wechat-article h3::before {
  content: '◇ ';
  color: #818cf8;
  font-size: 10px;
}

.wechat-article h3::after {
  content: ' ◇';
  color: #818cf8;
  font-size: 10px;
}

.wechat-article h4 {
  font-size: 15px;
  font-weight: 600;
  color: #4a4a80;
  margin: 22px 0 10px;
  text-align: center;
  font-style: italic;
}

.wechat-article strong { font-weight: 600; color: #3730a3; }
.wechat-article em { font-style: italic; color: #6a6a90; }

.wechat-article blockquote {
  border: none;
  padding: 18px 22px;
  margin: 24px 0;
  background: #f0f0ff;
  border-left: 4px solid #818cf8;
  border-radius: 0 8px 8px 0;
}

.wechat-article blockquote p {
  font-size: 14.5px;
  line-height: 1.8;
  color: #4a4a78;
  margin: 4px 0;
}

.wechat-article ul,
.wechat-article ol {
  list-style: none;
  margin: 18px 0;
  padding: 14px 20px;
  background: #f5f5ff;
  border: none;
  border-radius: 8px;
  font-size: 15px;
  line-height: 1.85;
  color: #2e3448;
}

.wechat-article ul li {
  padding: 4px 0 4px 20px;
  position: relative;
}

.wechat-article ul li::before {
  content: '◆';
  color: #818cf8;
  font-size: 6px;
  display: inline-block;
  width: 20px;
  margin-left: -20px;
  vertical-align: middle;
  margin-top: -1px;
}

.wechat-article ol { counter-reset: cindigo-c; }
.wechat-article ol li {
  padding: 4px 0 4px 28px;
  position: relative;
}

.wechat-article ol li::before {
  counter-increment: cindigo-c;
  content: counter(cindigo-c);
  font-weight: 700;
  color: #fff;
  background: #3730a3;
  display: inline-block;
  width: 22px;
  height: 22px;
  margin-left: -30px;
  vertical-align: top;
  margin-top: 1px;
  margin-right: 8px; 
  text-align: center;
  line-height: 22px;
  font-size: 11px;
  border-radius: 50%;
}

.wechat-article li span, .wechat-article li code, .wechat-article li pre { display: inline; }

.wechat-article a { color: #4338ca; text-decoration: none; border-bottom: 1px solid rgba(67,56,202,0.3); }

.wechat-article code {
  background: #f0f0ff;
  color: #3730a3;
  padding: 2px 7px;
  border-radius: 4px;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 0.87em;
}

.wechat-article pre {
  background: #1a1a30;
  color: #c8c8e8;
  padding: 20px 22px;
  margin: 24px 0;
  overflow-x: auto;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 13px;
  line-height: 1.7;
  border-radius: 8px;
}

.wechat-article pre code { background: none; color: inherit; padding: 0; border-radius: 0; }

.wechat-article table { width: 100%; border-collapse: separate; border-spacing: 0; margin: 24px 0; font-size: 14px; border-radius: 8px; overflow: hidden; border: 1px solid #e0e0f0; }
.wechat-article th { background: #3730a3; color: #fff; font-weight: 600; padding: 10px 14px; text-align: left; font-size: 13px; }
.wechat-article td { padding: 10px 14px; border-bottom: 1px solid #ececf8; color: #2e3448; }
.wechat-article tr:nth-child(even) { background: #f8f8ff; }
.wechat-article tr:last-child td { border-bottom: none; }

.wechat-article img { max-width: 100%; height: auto !important; display: block; margin: 24px auto; border-radius: 8px; }
.wechat-article hr { border: none; height: auto; margin: 32px 0; text-align: center; }
.wechat-article hr::before { content: '◆'; color: #c7c7f0; font-size: 8px; }
.wechat-article .highlight { background: rgba(55,48,163,0.08); padding: 1px 4px; border-radius: 3px; }

@media (max-width: 480px) {
  .wechat-article { padding: 32px 20px; }
  .wechat-article h1 { font-size: 22px; letter-spacing: 2px; }
}
`,
  variables: [
    { name: 'primaryColor', type: 'color', defaultValue: '#3730a3', description: '主色调（靛蓝）' }
  ],
  defaultStyleSettings: { themeColor: '#3730a3', fontSize: 15, lineHeight: 1.9, textAlign: 'justify' }
};
