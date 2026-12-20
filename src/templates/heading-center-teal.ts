import { WECHAT_BASE_CSS } from './base';
import type { WeChatTemplateDefinition } from './types';

export const headingCenterTealTemplate: WeChatTemplateDefinition = {
  id: 'wechat-heading-center-teal',
  name: '居中·青碧',
  description: '清新沉稳的居中标题设计，青碧色纯色系，h2 居中圆角色块、h3 居中点线装饰，适合健康科普与自然主题',
  category: 'basic',
  css: WECHAT_BASE_CSS + `
.wechat-article {
  font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
  background: #f9fdfb;
  padding: 40px 36px;
  max-width: 677px;
  margin: 0 auto;
  color: #2d4a40;
}

.wechat-article p {
  font-size: 15px;
  line-height: 1.9;
  margin: 16px 0;
  color: #3a5a4e;
  text-align: justify;
}

.wechat-article h1 {
  font-size: 26px;
  font-weight: 700;
  color: #0d9488;
  margin: 0 0 32px;
  padding: 16px 0;
  text-align: center;
  letter-spacing: 4px;
  border: none;
  position: relative;
}

.wechat-article h1::before {
  content: '—— ';
  color: #5eead4;
  font-weight: 300;
  letter-spacing: 0;
}

.wechat-article h1::after {
  content: ' ——';
  color: #5eead4;
  font-weight: 300;
  letter-spacing: 0;
}

.wechat-article h2 {
  font-size: 16px;
  font-weight: 600;
  color: #ffffff;
  margin: 36px auto 18px;
  padding: 10px 32px;
  text-align: center;
  background: #0d9488;
  display: table;
  border-radius: 24px;
  letter-spacing: 1px;
}

.wechat-article h3 {
  font-size: 15.5px;
  font-weight: 600;
  color: #0d9488;
  margin: 28px 0 14px;
  text-align: center;
  position: relative;
  padding: 0 20px;
}

.wechat-article h3::before {
  content: '· · ·  ';
  color: #5eead4;
  font-size: 14px;
  letter-spacing: 4px;
}

.wechat-article h3::after {
  content: '  · · ·';
  color: #5eead4;
  font-size: 14px;
  letter-spacing: 4px;
}

.wechat-article h4 {
  font-size: 15px;
  font-weight: 600;
  color: #2d7a6e;
  margin: 22px 0 10px;
  text-align: center;
}

.wechat-article strong { font-weight: 600; color: #0d7a70; }
.wechat-article em { font-style: italic; color: #6a8a80; }

.wechat-article blockquote {
  border: none;
  padding: 18px 22px;
  margin: 24px 0;
  background: #f0fdf9;
  border-left: 4px solid #5eead4;
  border-radius: 0 10px 10px 0;
}

.wechat-article blockquote p {
  font-size: 14.5px;
  line-height: 1.8;
  color: #2d6a5e;
  margin: 4px 0;
}

.wechat-article ul,
.wechat-article ol {
  list-style: none;
  margin: 18px 0;
  padding: 14px 20px;
  background: #f0fdf9;
  border: none;
  border-radius: 10px;
  font-size: 15px;
  line-height: 1.85;
  color: #2d4a40;
}

.wechat-article ul li {
  padding: 4px 0 4px 22px;
  position: relative;
}

.wechat-article ul li::before {
  content: '●';
  color: #0d9488;
  font-size: 7px;
  display: inline-block;
  width: 20px;
  margin-left: -20px;
  vertical-align: middle;
  margin-top: -2px;
}

.wechat-article ol { counter-reset: cteal-c; }
.wechat-article ol li {
  padding: 4px 0 4px 30px;
  position: relative;
}

.wechat-article ol li::before {
  counter-increment: cteal-c;
  content: counter(cteal-c);
  font-weight: 700;
  color: #fff;
  background: #0d9488;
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
  border-radius: 50%;
}

.wechat-article li span, .wechat-article li code, .wechat-article li pre { display: inline; }

.wechat-article a { color: #0d9488; text-decoration: none; border-bottom: 1px dashed #5eead4; }

.wechat-article code {
  background: #f0fdf9;
  color: #0d7a70;
  padding: 2px 7px;
  border-radius: 6px;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 0.87em;
}

.wechat-article pre {
  background: #14292a;
  color: #b8e8d8;
  padding: 20px 22px;
  margin: 24px 0;
  overflow-x: auto;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 13px;
  line-height: 1.7;
  border-radius: 10px;
}

.wechat-article pre code { background: none; color: inherit; padding: 0; border-radius: 0; }

.wechat-article table { width: 100%; border-collapse: separate; border-spacing: 0; margin: 24px 0; font-size: 14px; border-radius: 10px; overflow: hidden; border: 1px solid #d0f0e8; }
.wechat-article th { background: #0d9488; color: #fff; font-weight: 600; padding: 10px 14px; text-align: left; font-size: 13px; }
.wechat-article td { padding: 10px 14px; border-bottom: 1px solid #e0f5f0; color: #2d4a40; }
.wechat-article tr:nth-child(even) { background: #f5fdfb; }
.wechat-article tr:last-child td { border-bottom: none; }

.wechat-article img { max-width: 100%; height: auto !important; display: block; margin: 24px auto; border-radius: 10px; }
.wechat-article hr { border: none; height: auto; margin: 32px 0; text-align: center; }
.wechat-article hr::before { content: '●'; color: #5eead4; font-size: 8px; }
.wechat-article .highlight { background: rgba(13,148,136,0.08); padding: 1px 4px; border-radius: 3px; }

@media (max-width: 480px) {
  .wechat-article { padding: 32px 20px; }
  .wechat-article h1 { font-size: 22px; letter-spacing: 2px; }
}
`,
  variables: [
    { name: 'primaryColor', type: 'color', defaultValue: '#0d9488', description: '主色调（青碧）' }
  ],
  defaultStyleSettings: { themeColor: '', fontSize: 15, lineHeight: 1.9, textAlign: 'justify' }
};
