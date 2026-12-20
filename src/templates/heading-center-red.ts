import { WECHAT_BASE_CSS } from './base';
import type { WeChatTemplateDefinition } from './types';

export const headingCenterRedTemplate: WeChatTemplateDefinition = {
  id: 'wechat-heading-center-red',
  name: '居中红',
  description: '端正大气的居中标题设计，红纯色系，h2 居中红底白字、h3 居中红色下划线，适合政策解读与官方通告',
  category: 'basic',
  css: WECHAT_BASE_CSS + `
.wechat-article {
  font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
  background: #ffffff;
  padding: 40px 36px;
  max-width: 677px;
  margin: 0 auto;
  color: #333333;
}

.wechat-article p {
  font-size: 15px;
  line-height: 1.9;
  margin: 16px 0;
  color: #444444;
  text-align: justify;
}

.wechat-article h1 {
  font-size: 26px;
  font-weight: 800;
  color: #cc2936;
  margin: 0 0 32px;
  padding: 20px 0;
  text-align: center;
  letter-spacing: 2px;
  border: none;
  border-top: 3px solid #cc2936;
  border-bottom: 3px solid #cc2936;
}

.wechat-article h2 {
  font-size: 17px;
  font-weight: 700;
  color: #ffffff;
  margin: 36px auto 18px;
  padding: 10px 28px;
  text-align: center;
  background: #cc2936;
  display: table;
  border-radius: 0;
  letter-spacing: 1px;
}

.wechat-article h3 {
  font-size: 16px;
  font-weight: 600;
  color: #cc2936;
  margin: 28px 0 14px;
  padding: 0 0 8px;
  text-align: center;
  position: relative;
}

.wechat-article h3::after {
  content: ' ';
  display: block;
  width: 40px;
  height: 2px;
  background: #cc2936;
  margin: 8px auto 0;
}

.wechat-article h4 {
  font-size: 15px;
  font-weight: 600;
  color: #8a1a24;
  margin: 22px 0 10px;
  text-align: center;
  letter-spacing: 1px;
}

.wechat-article strong { font-weight: 600; color: #cc2936; }
.wechat-article em { font-style: italic; color: #888; }

.wechat-article blockquote {
  border: none;
  padding: 18px 22px;
  margin: 24px 0;
  background: #fdf2f2;
  border-left: 4px solid #cc2936;
}

.wechat-article blockquote p {
  font-size: 14.5px;
  line-height: 1.8;
  color: #6a3a3a;
  margin: 4px 0;
}

.wechat-article ul,
.wechat-article ol {
  list-style: none;
  margin: 18px 0;
  padding: 14px 20px;
  background: #fdf8f8;
  border: none;
  border-radius: 0;
  font-size: 15px;
  line-height: 1.85;
  color: #444;
}

.wechat-article ul li {
  padding: 4px 0 4px 22px;
  position: relative;
}

.wechat-article ul li::before {
  content: '■';
  color: #cc2936;
  font-size: 6px;
  display: inline-block;
  width: 20px;
  margin-left: -20px;
  vertical-align: middle;
  margin-top: -2px;
  margin-right: 8px; 
}

.wechat-article ol { counter-reset: cred-c; }
.wechat-article ol li {
  padding: 4px 0 4px 30px;
  position: relative;
}

.wechat-article ol li::before {
  counter-increment: cred-c;
  content: counter(cred-c);
  font-weight: 700;
  color: #fff;
  background: #cc2936;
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
}

.wechat-article li span, .wechat-article li code, .wechat-article li pre { display: inline; }

.wechat-article a { color: #cc2936; text-decoration: none; border-bottom: 1px solid rgba(204,41,54,0.3); }

.wechat-article code {
  background: #fdf2f2;
  color: #a02030;
  padding: 2px 7px;
  border-radius: 0;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 0.87em;
}

.wechat-article pre {
  background: #2a1418;
  color: #e8c8c8;
  padding: 20px 22px;
  margin: 24px 0;
  overflow-x: auto;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 13px;
  line-height: 1.7;
  border-top: 3px solid #cc2936;
}

.wechat-article pre code { background: none; color: inherit; padding: 0; }

.wechat-article table { width: 100%; border-collapse: collapse; margin: 24px 0; font-size: 14px; }
.wechat-article th { background: #cc2936; color: #fff; font-weight: 600; padding: 10px 14px; text-align: left; font-size: 13px; }
.wechat-article td { padding: 10px 14px; border-bottom: 1px solid #f0e0e0; color: #444; }
.wechat-article tr:nth-child(even) { background: #fdf8f8; }
.wechat-article tr:last-child td { border-bottom: 2px solid #cc2936; }

.wechat-article img { max-width: 100%; height: auto !important; display: block; margin: 24px auto; }
.wechat-article hr { border: none; height: 1px; background: #e8d0d0; margin: 32px 0; }
.wechat-article .highlight { background: rgba(204,41,54,0.08); padding: 1px 4px; }

@media (max-width: 480px) {
  .wechat-article { padding: 32px 20px; }
  .wechat-article h1 { font-size: 22px; }
}
`,
  variables: [
    { name: 'primaryColor', type: 'color', defaultValue: '#cc2936', description: '主色调（中国红）' }
  ],
  defaultStyleSettings: { themeColor: '', fontSize: 15, lineHeight: 1.9, textAlign: 'justify' }
};
