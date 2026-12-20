import { WECHAT_BASE_CSS } from './base';
import type { WeChatTemplateDefinition } from './types';

export const macaronPurpleTemplate: WeChatTemplateDefinition = {
  id: 'wechat-macaron-purple',
  name: '马卡龙·香芋紫',
  description: '梦幻优雅的香芋紫色系，浪漫柔美的视觉感受，适合心理学科普、星座文章与文艺评论',
  category: 'macaron',
  css: WECHAT_BASE_CSS + `
/* 马卡龙香芋紫模板 */
.wechat-article {
  font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
  background: #faf5ff;
  padding: 40px 36px;
  max-width: 677px;
  margin: 0 auto;
  color: #4e3d5e;
}

.wechat-article p {
  font-size: 15px;
  line-height: 1.9;
  margin: 16px 0;
  color: #4e3d5e;
  text-align: justify;
}

.wechat-article h1 {
  font-size: 22px;
  font-weight: 700;
  color: #fff;
  margin: 0 0 24px;
  padding: 14px 24px;
  text-align: center;
  background: linear-gradient(135deg, #c39bd3 0%, #d7bde2 100%);
  border-radius: 24px;
  border: none;
  box-shadow: 0 4px 12px rgba(195, 155, 211, 0.3);
}

.wechat-article h2 {
  font-size: 18px;
  font-weight: 600;
  color: #8e44ad;
  margin: 32px 0 14px;
  padding: 8px 0 8px 14px;
  border-left: 4px solid #c39bd3;
  background: linear-gradient(90deg, #f5ecff 0%, transparent 100%);
  border-radius: 0 8px 8px 0;
}

.wechat-article h3 {
  font-size: 16px;
  font-weight: 600;
  color: #8e44ad;
  margin: 24px 0 10px;
  padding-left: 18px;
  position: relative;
}

.wechat-article h3::before {
  content: '✧';
  position: absolute;
  left: 0;
  color: #d7bde2;
  font-size: 12px;
  top: 2px;
  display: inline-block;
}

.wechat-article h4 {
  font-size: 15px;
  font-weight: 600;
  color: #7a3b96;
  margin: 20px 0 8px;
}

.wechat-article strong { font-weight: 600; color: #6c3483; }
.wechat-article em { font-style: italic; color: #7a5a8e; }

.wechat-article blockquote {
  border: none;
  padding: 18px 22px;
  margin: 24px 0;
  background: linear-gradient(135deg, #f5ecff 0%, #f0e4ff 100%);
  border-radius: 14px;
  border-left: 4px solid #d7bde2;
}

.wechat-article blockquote p {
  font-size: 14.5px;
  line-height: 1.8;
  color: #6a5080;
  margin: 4px 0;
}

.wechat-article ul,
.wechat-article ol {
  list-style: none;
  margin: 18px 0;
  padding: 14px 18px;
  background: #f8f0ff;
  border: none;
  border-radius: 12px;
  font-size: 15px;
  line-height: 1.85;
  color: #4e3d5e;
}

.wechat-article ul li {
  padding: 4px 0 4px 22px;
  position: relative;
}

.wechat-article ul li::before {
  content: '●';
  color: #c39bd3;
  font-size: 8px;
  display: inline-block;
  width: 20px;
  margin-left: -20px;
}

.wechat-article ol { counter-reset: macaron-pp; }
.wechat-article ol li {
  padding: 4px 0 4px 30px;
  position: relative;
}

.wechat-article ol li::before {
  counter-increment: macaron-pp;
  content: counter(macaron-pp);
  font-weight: 700;
  color: #fff;
  background: #c39bd3;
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
  color: #8e44ad;
  text-decoration: none;
  border-bottom: 1px dashed #d7bde2;
}

.wechat-article code {
  background: #f5ecff;
  color: #7a3b96;
  padding: 2px 7px;
  border-radius: 6px;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 0.87em;
}

.wechat-article pre {
  background: #261830;
  color: #dcc8e8;
  padding: 20px 22px;
  margin: 24px 0;
  overflow-x: auto;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 13px;
  line-height: 1.7;
  border-radius: 12px;
  border: 1px solid #3a2548;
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
  border: 1px solid #e4d0f0;
}

.wechat-article th {
  background: linear-gradient(135deg, #c39bd3, #d7bde2);
  color: #fff;
  font-weight: 600;
  padding: 11px 14px;
  text-align: left;
  font-size: 13px;
}

.wechat-article td {
  padding: 10px 14px;
  border-bottom: 1px solid #ede0f5;
  color: #4e3d5e;
}

.wechat-article tr:nth-child(even) { background: #f8f0ff; }
.wechat-article tr:last-child td { border-bottom: none; }

.wechat-article img {
  max-width: 100%;
  height: auto !important;
  display: block;
  margin: 24px auto;
  border-radius: 14px;
  box-shadow: 0 4px 14px rgba(195, 155, 211, 0.18);
}

.wechat-article hr {
  border: none;
  height: auto;
  margin: 32px 0;
  text-align: center;
}

.wechat-article hr::before {
  content: '☆  ☆  ☆';
  color: #d7bde2;
  font-size: 11px;
  letter-spacing: 4px;
}

.wechat-article .highlight {
  background: linear-gradient(180deg, transparent 55%, rgba(195, 155, 211, 0.18) 55%);
}

@media (max-width: 480px) {
  .wechat-article { padding: 32px 20px; }
  .wechat-article h1 { font-size: 20px; padding: 12px 20px; }
}
`,
  variables: [
    { name: 'primaryColor', type: 'color', defaultValue: '#c39bd3', description: '主色调（香芋紫）' },
    { name: 'secondaryColor', type: 'color', defaultValue: '#d7bde2', description: '次要色（浅紫）' }
  ],
  defaultStyleSettings: {
    themeColor: '#8e44ad',
    fontSize: 15,
    lineHeight: 1.9,
    textAlign: 'justify'
  }
};
