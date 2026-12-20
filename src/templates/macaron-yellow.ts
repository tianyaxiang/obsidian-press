import { WECHAT_BASE_CSS } from './base';
import type { WeChatTemplateDefinition } from './types';

export const macaronYellowTemplate: WeChatTemplateDefinition = {
  id: 'wechat-macaron-yellow',
  name: '马卡龙·柠檬黄',
  description: '活力明亮的柠檬黄色系，阳光温暖的视觉感受，适合亲子教育、美食食谱与创意手工文章',
  category: 'macaron',
  css: WECHAT_BASE_CSS + `
/* 马卡龙柠檬黄模板 */
.wechat-article {
  font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
  background: #fffcf2;
  padding: 40px 36px;
  max-width: 677px;
  margin: 0 auto;
  color: #5a5040;
}

.wechat-article p {
  font-size: 15px;
  line-height: 1.9;
  margin: 16px 0;
  color: #5a5040;
  text-align: justify;
}

.wechat-article h1 {
  font-size: 22px;
  font-weight: 700;
  color: #fff;
  margin: 0 0 24px;
  padding: 14px 24px;
  text-align: center;
  background: linear-gradient(135deg, #fccb90 0%, #fddb92 100%);
  border-radius: 24px;
  border: none;
  box-shadow: 0 4px 12px rgba(252, 203, 144, 0.3);
}

.wechat-article h2 {
  font-size: 18px;
  font-weight: 600;
  color: #d4920a;
  margin: 32px 0 14px;
  padding: 8px 0 8px 14px;
  border-left: 4px solid #fccb90;
  background: linear-gradient(90deg, #fff8ec 0%, transparent 100%);
  border-radius: 0 8px 8px 0;
}

.wechat-article h3 {
  font-size: 16px;
  font-weight: 600;
  color: #d4920a;
  margin: 24px 0 10px;
  padding-left: 18px;
  position: relative;
}

.wechat-article h3::before {
  content: '★';
  position: absolute;
  left: 0;
  color: #fddb92;
  font-size: 12px;
  top: 2px;
    display: inline-block;

}

.wechat-article h4 {
  font-size: 15px;
  font-weight: 600;
  color: #b5800a;
  margin: 20px 0 8px;
}

.wechat-article strong { font-weight: 600; color: #a07008; }
.wechat-article em { font-style: italic; color: #7a6a50; }

.wechat-article blockquote {
  border: none;
  padding: 18px 22px;
  margin: 24px 0;
  background: linear-gradient(135deg, #fff8ec 0%, #fff5e0 100%);
  border-radius: 14px;
  border-left: 4px solid #fddb92;
}

.wechat-article blockquote p {
  font-size: 14.5px;
  line-height: 1.8;
  color: #7a6a50;
  margin: 4px 0;
}

.wechat-article ul,
.wechat-article ol {
  list-style: none;
  margin: 18px 0;
  padding: 14px 18px;
  background: #fff9ee;
  border: none;
  border-radius: 12px;
  font-size: 15px;
  line-height: 1.85;
  color: #5a5040;
}

.wechat-article ul li {
  padding: 4px 0 4px 22px;
  position: relative;
}

.wechat-article ul li::before {
  content: '●';
  color: #fccb90;
  font-size: 8px;
  display: inline-block;
  width: 20px;
  margin-left: -20px;
}

.wechat-article ol { counter-reset: macaron-yw; }
.wechat-article ol li {
  padding: 4px 0 4px 30px;
  position: relative;
}

.wechat-article ol li::before {
  counter-increment: macaron-yw;
  content: counter(macaron-yw);
  font-weight: 700;
  color: #fff;
  background: #fccb90;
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
  color: #d4920a;
  text-decoration: none;
  border-bottom: 1px dashed #fddb92;
}

.wechat-article code {
  background: #fff5e0;
  color: #b07808;
  padding: 2px 7px;
  border-radius: 6px;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 0.87em;
}

.wechat-article pre {
  background: #2e2818;
  color: #e8d8b8;
  padding: 20px 22px;
  margin: 24px 0;
  overflow-x: auto;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 13px;
  line-height: 1.7;
  border-radius: 12px;
  border: 1px solid #403820;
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
  border: 1px solid #f0e0c0;
}

.wechat-article th {
  background: linear-gradient(135deg, #fccb90, #fddb92);
  color: #fff;
  font-weight: 600;
  padding: 11px 14px;
  text-align: left;
  font-size: 13px;
}

.wechat-article td {
  padding: 10px 14px;
  border-bottom: 1px solid #f5ead8;
  color: #5a5040;
}

.wechat-article tr:nth-child(even) { background: #fff9ee; }
.wechat-article tr:last-child td { border-bottom: none; }

.wechat-article img {
  max-width: 100%;
  height: auto !important;
  display: block;
  margin: 24px auto;
  border-radius: 14px;
  box-shadow: 0 4px 14px rgba(252, 203, 144, 0.2);
}

.wechat-article hr {
  border: none;
  height: auto;
  margin: 32px 0;
  text-align: center;
}

.wechat-article hr::before {
  content: '✿  ✿  ✿';
  color: #fddb92;
  font-size: 11px;
  letter-spacing: 4px;
}

.wechat-article .highlight {
  background: linear-gradient(180deg, transparent 55%, rgba(252, 203, 144, 0.22) 55%);
}

@media (max-width: 480px) {
  .wechat-article { padding: 32px 20px; }
  .wechat-article h1 { font-size: 20px; padding: 12px 20px; }
}
`,
  variables: [
    { name: 'primaryColor', type: 'color', defaultValue: '#fccb90', description: '主色调（柠檬黄）' },
    { name: 'secondaryColor', type: 'color', defaultValue: '#fddb92', description: '次要色（浅金）' }
  ],
  defaultStyleSettings: {
    themeColor: '#d4920a',
    fontSize: 15,
    lineHeight: 1.9,
    textAlign: 'justify'
  }
};
