import { WECHAT_BASE_CSS } from './base';
import type { WeChatTemplateDefinition } from './types';

export const orangeSunriseTemplate: WeChatTemplateDefinition = {
  id: 'wechat-orange-sunrise',
  name: '日出暖橙',
  description: '温暖渐变的日出橙色系，活力四射又不失专业感，适合创业故事、产品发布与品牌传播',
  category: 'business',
  css: WECHAT_BASE_CSS + `
.wechat-article {
  font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
  background: #fffaf5;
  padding: 40px 36px;
  max-width: 677px;
  margin: 0 auto;
  color: #3d2e1f;
  position: relative;
}

.wechat-article::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 5px;
  background: linear-gradient(90deg, #ff6b35, #f7931e, #ffc857);
}

.wechat-article p {
  font-size: 15.5px;
  line-height: 1.85;
  margin: 16px 0;
  color: #4a3828;
  text-align: justify;
}

.wechat-article h1 {
  font-size: 26px;
  font-weight: 700;
  color: #fff;
  margin: 8px 0 24px;
  padding: 18px 24px;
  text-align: center;
  background: linear-gradient(135deg, #ff6b35 0%, #f7931e 100%);
  border-radius: 14px;
  border: none;
  box-shadow: 0 6px 20px rgba(247, 147, 30, 0.25);
}

.wechat-article h2 {
  font-size: 19px;
  font-weight: 600;
  color: #e06820;
  margin: 36px 0 14px;
  padding: 10px 0 10px 16px;
  border-left: 4px solid #f7931e;
  background: linear-gradient(90deg, #fff3e6 0%, transparent 100%);
  border-radius: 0 8px 8px 0;
}

.wechat-article h3 {
  font-size: 17px;
  font-weight: 600;
  color: #d06020;
  margin: 28px 0 10px;
  position: relative;
  padding-left: 20px;
}

.wechat-article h3::before {
  content: '🔶';
  position: absolute;
  left: 0;
  top: 2px;
  font-size: 11px;
  display: inline-block;
  margin-right: 8px;
}

.wechat-article h4 {
  font-size: 15px;
  font-weight: 600;
  color: #8a5a30;
  margin: 22px 0 8px;
}

.wechat-article strong { font-weight: 600; color: #c05820; }
.wechat-article em { font-style: italic; color: #6a5040; }

.wechat-article blockquote {
  border: none;
  padding: 18px 22px;
  margin: 24px 0;
  background: linear-gradient(135deg, #fff3e6 0%, #ffecd2 100%);
  border-radius: 12px;
  border-left: 4px solid #ffc857;
}

.wechat-article blockquote p {
  font-size: 15px;
  line-height: 1.8;
  color: #7a5a30;
  margin: 4px 0;
}

.wechat-article ul,
.wechat-article ol {
  list-style: none;
  margin: 18px 0;
  padding: 14px 20px;
  background: #fff7f0;
  border: none;
  border-radius: 12px;
  font-size: 15px;
  line-height: 1.85;
  color: #4a3828;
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
  background: linear-gradient(135deg, #ff6b35, #f7931e);
  border-radius: 50%;
  vertical-align: middle;
  margin-top: -2px;
  margin-right: 8px; 
}

.wechat-article ol { counter-reset: sunrise-c; }
.wechat-article ol li {
  padding: 5px 0 5px 30px;
  position: relative;
}

.wechat-article ol li::before {
  counter-increment: sunrise-c;
  content: counter(sunrise-c);
  font-weight: 700;
  color: #fff;
  background: linear-gradient(135deg, #ff6b35, #f7931e);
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

.wechat-article li span,
.wechat-article li code,
.wechat-article li pre { display: inline; }

.wechat-article a {
  color: #e06820;
  text-decoration: none;
  border-bottom: 1px solid rgba(247, 147, 30, 0.3);
  font-weight: 500;
}

.wechat-article code {
  background: #fff3e6;
  color: #c05820;
  padding: 2px 7px;
  border-radius: 5px;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 0.87em;
  border: 1px solid #ffe4c8;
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
  border-top: 3px solid #f7931e;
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
  border-radius: 10px;
  overflow: hidden;
  border: 1px solid #ffe4c8;
}

.wechat-article th {
  background: linear-gradient(135deg, #ff6b35, #f7931e);
  color: #fff;
  font-weight: 600;
  padding: 11px 14px;
  text-align: left;
  font-size: 13px;
}

.wechat-article td {
  padding: 10px 14px;
  border-bottom: 1px solid #ffecd2;
  color: #4a3828;
}

.wechat-article tr:nth-child(even) { background: #fff7f0; }
.wechat-article tr:last-child td { border-bottom: none; }

.wechat-article img {
  max-width: 100%;
  height: auto !important;
  display: block;
  margin: 28px auto;
  border-radius: 12px;
  box-shadow: 0 4px 16px rgba(247, 147, 30, 0.12);
}

.wechat-article hr {
  border: none;
  height: auto;
  margin: 32px 0;
  text-align: center;
}

.wechat-article hr::before {
  content: '◆  ◆  ◆';
  color: #ffc857;
  font-size: 8px;
  letter-spacing: 6px;
}

.wechat-article .highlight {
  background: linear-gradient(180deg, transparent 55%, rgba(247, 147, 30, 0.15) 55%);
}

@media (max-width: 480px) {
  .wechat-article { padding: 32px 20px; }
  .wechat-article h1 { font-size: 22px; padding: 14px 20px; }
}
`,
  variables: [
    { name: 'primaryColor', type: 'color', defaultValue: '#f7931e', description: '主色调（暖橙）' },
    { name: 'accentColor', type: 'color', defaultValue: '#ff6b35', description: '强调色（亮橙红）' }
  ],
  defaultStyleSettings: {
    themeColor: '#f7931e',
    fontSize: 15,
    lineHeight: 1.85,
    textAlign: 'justify'
  }
};
