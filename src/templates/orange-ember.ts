import { WECHAT_BASE_CSS } from './base';
import type { WeChatTemplateDefinition } from './types';

export const orangeEmberTemplate: WeChatTemplateDefinition = {
  id: 'wechat-orange-ember',
  name: '琥珀余烬',
  description: '深沉内敛的琥珀橙色系，暗底亮橙的高级质感，适合深度复盘、战略思考与行业洞见',
  category: 'business',
  css: WECHAT_BASE_CSS + `
.wechat-article {
  font-family: "Georgia", "Noto Serif SC", "Source Han Serif SC", "PingFang SC", "Microsoft YaHei", serif;
  background: #1c1410;
  padding: 44px 38px;
  max-width: 677px;
  margin: 0 auto;
  color: #c8b8a0;
  position: relative;
}

.wechat-article::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: linear-gradient(90deg, #d4790a, #e89830, #f0b860);
}

.wechat-article p {
  font-family: -apple-system, "PingFang SC", "Segoe UI", "Microsoft YaHei", sans-serif;
  font-size: 15px;
  line-height: 1.9;
  margin: 16px 0;
  color: #b8a890;
  text-align: justify;
}

.wechat-article h1 {
  font-size: 26px;
  font-weight: 700;
  color: #f0d0a0;
  margin: 8px 0 24px;
  padding: 18px 0 16px;
  text-align: left;
  border: none;
  border-bottom: 1px solid #3a2a1a;
  position: relative;
}

.wechat-article h1::after {
  content: '';
  position: absolute;
  bottom: -1px;
  left: 0;
  width: 50px;
  height: 3px;
  background: #d4790a;
}

.wechat-article h2 {
  font-size: 20px;
  font-weight: 600;
  color: #e8a840;
  margin: 40px 0 14px;
  padding: 0 0 10px;
  border-bottom: 1px solid #2a2018;
}

.wechat-article h3 {
  font-size: 17px;
  font-weight: 600;
  color: #d4960a;
  margin: 28px 0 10px;
  padding-left: 14px;
  border-left: 3px solid #d4790a;
}

.wechat-article h4 {
  font-size: 15px;
  font-weight: 600;
  color: #a08860;
  margin: 22px 0 8px;
}

.wechat-article strong { font-weight: 700; color: #f0d0a0; }
.wechat-article em { font-style: italic; color: #907858; }

.wechat-article blockquote {
  border: none;
  border-left: 3px solid #d4790a;
  padding: 16px 22px;
  margin: 28px 0;
  background: rgba(212, 121, 10, 0.06);
}

.wechat-article blockquote p {
  font-size: 15px;
  line-height: 1.8;
  color: #c0a070;
  font-style: italic;
  margin: 4px 0;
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
  color: #b8a890;
}

.wechat-article ul li {
  padding: 5px 0 5px 22px;
  position: relative;
  border-bottom: 1px solid #3a2a1a;
}

.wechat-article ul li::before {
  content: '◆';
  color: #d4790a;
  font-size: 6px;
  display: inline-block;
  width: 20px;
  margin-left: -20px;
  vertical-align: middle;
  margin-top: -2px;
  margin-right: 8px; 
}

.wechat-article ol { counter-reset: ember-c; }
.wechat-article ol li {
  padding: 5px 0 5px 30px;
  position: relative;
  border-bottom: 1px solid #3a2a1a;
}

.wechat-article ol li::before {
  counter-increment: ember-c;
  content: counter(ember-c);
  display: inline-block;
  width: 22px;
  margin-left: -30px;
  font-size: 14px;
  font-weight: 700;
  color: #d4790a;
  font-family: Georgia, SimSun, serif;
  vertical-align: top;
  margin-top: 2px;
  text-align: center;
}

.wechat-article li span,
.wechat-article li code,
.wechat-article li pre { display: inline; }

.wechat-article a {
  color: #e8a840;
  text-decoration: none;
  border-bottom: 1px solid rgba(232, 168, 64, 0.3);
}

.wechat-article code {
  background: rgba(212, 121, 10, 0.12);
  color: #e8a840;
  padding: 2px 7px;
  border-radius: 3px;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 0.87em;
  border: 1px solid #3a2a1a;
}

.wechat-article pre {
  background: #0e0a06;
  color: #c8b890;
  padding: 20px 22px;
  margin: 24px 0;
  overflow-x: auto;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 13px;
  line-height: 1.7;
  border: 1px solid #2a2018;
  border-top: 2px solid #d4790a;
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
  border-collapse: collapse;
  margin: 24px 0;
  font-size: 14px;
  border: 1px solid #2a2018;
}

.wechat-article th {
  background: #2a2018;
  color: #e8c880;
  font-weight: 600;
  padding: 10px 14px;
  text-align: left;
  font-size: 12px;
  letter-spacing: 1px;
  text-transform: uppercase;
}

.wechat-article td {
  padding: 10px 14px;
  border-bottom: 1px solid #2a2018;
  color: #b8a890;
}

.wechat-article tr:last-child td { border-bottom: none; }

.wechat-article img {
  max-width: 100%;
  height: auto !important;
  display: block;
  margin: 28px auto;
  border-radius: 6px;
  border: 1px solid #2a2018;
}

.wechat-article hr {
  border: none;
  height: 1px;
  background: linear-gradient(90deg, transparent, #3a2a1a, transparent);
  margin: 36px 0;
}

.wechat-article .highlight {
  background: rgba(212, 121, 10, 0.15);
  padding: 1px 4px;
  border-radius: 2px;
}

@media (max-width: 480px) {
  .wechat-article { padding: 36px 20px; }
  .wechat-article h1 { font-size: 22px; }
}
`,
  variables: [
    { name: 'primaryColor', type: 'color', defaultValue: '#d4790a', description: '主色调（琥珀橙）' },
    { name: 'accentColor', type: 'color', defaultValue: '#e8a840', description: '强调色（暖金）' },
    { name: 'backgroundColor', type: 'color', defaultValue: '#1c1410', description: '背景颜色（深棕）' }
  ],
  defaultStyleSettings: {
    themeColor: '#d4790a',
    fontSize: 15,
    lineHeight: 1.9,
    textAlign: 'justify'
  }
};
