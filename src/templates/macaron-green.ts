import { WECHAT_BASE_CSS } from './base';
import type { WeChatTemplateDefinition } from './types';

export const macaronGreenTemplate: WeChatTemplateDefinition = {
  id: 'wechat-macaron-green',
  name: '马卡龙·薄荷绿',
  description: '清凉舒适的薄荷绿色系，自然清爽的视觉感受，适合健康养生、户外运动与环保主题文章',
  category: 'macaron',
  css: WECHAT_BASE_CSS + `
/* 马卡龙薄荷绿模板 */
.wechat-article {
  font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
  background: #f4fcf7;
  padding: 40px 36px;
  max-width: 677px;
  margin: 0 auto;
  color: #3a5445;
}

.wechat-article p {
  font-size: 15px;
  line-height: 1.9;
  margin: 16px 0;
  color: #3a5445;
  text-align: justify;
}

.wechat-article h1 {
  font-size: 22px;
  font-weight: 700;
  color: #fff;
  margin: 0 0 24px;
  padding: 14px 24px;
  text-align: center;
  background: linear-gradient(135deg, #55efc4 0%, #81ecec 100%);
  border-radius: 24px;
  border: none;
  box-shadow: 0 4px 12px rgba(85, 239, 196, 0.25);
}

.wechat-article h2 {
  font-size: 18px;
  font-weight: 600;
  color: #00b894;
  margin: 32px 0 14px;
  padding: 8px 0 8px 14px;
  border-left: 4px solid #55efc4;
  background: linear-gradient(90deg, #e8faf3 0%, transparent 100%);
  border-radius: 0 8px 8px 0;
}

.wechat-article h3 {
  font-size: 16px;
  font-weight: 600;
  color: #00b894;
  margin: 24px 0 10px;
  padding-left: 18px;
  position: relative;
}

.wechat-article h3::before {
  content: '✦';
  position: absolute;
  left: 0;
  color: #81ecec;
  font-size: 10px;
  top: 4px;
  display: inline-block;
}

.wechat-article h4 {
  font-size: 15px;
  font-weight: 600;
  color: #2d9f7f;
  margin: 20px 0 8px;
}

.wechat-article strong { font-weight: 600; color: #00896a; }
.wechat-article em { font-style: italic; color: #5a8a75; }

.wechat-article blockquote {
  border: none;
  padding: 18px 22px;
  margin: 24px 0;
  background: linear-gradient(135deg, #e8faf3 0%, #e0f8f2 100%);
  border-radius: 14px;
  border-left: 4px solid #81ecec;
}

.wechat-article blockquote p {
  font-size: 14.5px;
  line-height: 1.8;
  color: #3a7a62;
  margin: 4px 0;
}

.wechat-article ul,
.wechat-article ol {
  list-style: none;
  margin: 18px 0;
  padding: 14px 18px;
  background: #edfcf4;
  border: none;
  border-radius: 12px;
  font-size: 15px;
  line-height: 1.85;
  color: #3a5445;
}

.wechat-article ul li {
  padding: 4px 0 4px 22px;
  position: relative;
}

.wechat-article ul li::before {
  content: '●';
  color: #55efc4;
  font-size: 8px;
  display: inline-block;
  width: 20px;
  margin-left: -20px;
}

.wechat-article ol { counter-reset: macaron-gn; }
.wechat-article ol li {
  padding: 4px 0 4px 30px;
  position: relative;
}

.wechat-article ol li::before {
  counter-increment: macaron-gn;
  content: counter(macaron-gn);
  font-weight: 700;
  color: #fff;
  background: #55efc4;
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
  color: #00b894;
  text-decoration: none;
  border-bottom: 1px dashed #81ecec;
}

.wechat-article code {
  background: #e8faf3;
  color: #00896a;
  padding: 2px 7px;
  border-radius: 6px;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 0.87em;
}

.wechat-article pre {
  background: #1a2e26;
  color: #b8e8d4;
  padding: 20px 22px;
  margin: 24px 0;
  overflow-x: auto;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 13px;
  line-height: 1.7;
  border-radius: 12px;
  border: 1px solid #24403a;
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
  border: 1px solid #c8f0de;
}

.wechat-article th {
  background: linear-gradient(135deg, #55efc4, #81ecec);
  color: #fff;
  font-weight: 600;
  padding: 11px 14px;
  text-align: left;
  font-size: 13px;
}

.wechat-article td {
  padding: 10px 14px;
  border-bottom: 1px solid #d8f4e8;
  color: #3a5445;
}

.wechat-article tr:nth-child(even) { background: #edfcf4; }
.wechat-article tr:last-child td { border-bottom: none; }

.wechat-article img {
  max-width: 100%;
  height: auto !important;
  display: block;
  margin: 24px auto;
  border-radius: 14px;
  box-shadow: 0 4px 14px rgba(85, 239, 196, 0.15);
}

.wechat-article hr {
  border: none;
  height: auto;
  margin: 32px 0;
  text-align: center;
}

.wechat-article hr::before {
  content: '✿  ✿  ✿';
  color: #81ecec;
  font-size: 10px;
  letter-spacing: 4px;
}

.wechat-article .highlight {
  background: linear-gradient(180deg, transparent 55%, rgba(85, 239, 196, 0.18) 55%);
}

@media (max-width: 480px) {
  .wechat-article { padding: 32px 20px; }
  .wechat-article h1 { font-size: 20px; padding: 12px 20px; }
}
`,
  variables: [
    { name: 'primaryColor', type: 'color', defaultValue: '#55efc4', description: '主色调（薄荷绿）' },
    { name: 'secondaryColor', type: 'color', defaultValue: '#81ecec', description: '次要色（湖蓝绿）' }
  ],
  defaultStyleSettings: {
    themeColor: '#00b894',
    fontSize: 15,
    lineHeight: 1.9,
    textAlign: 'justify'
  }
};
