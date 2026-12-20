import { WECHAT_BASE_CSS } from './base';
import type { WeChatTemplateDefinition } from './types';

export const macaronPinkTemplate: WeChatTemplateDefinition = {
  id: 'wechat-macaron-pink',
  name: '马卡龙·蜜桃粉',
  description: '甜美柔和的蜜桃粉色系，圆润温柔的视觉感受，适合情感文章、美妆分享与女性话题',
  category: 'macaron',
  css: WECHAT_BASE_CSS + `
/* 马卡龙蜜桃粉模板 */
.wechat-article {
  font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
  background: #fff8f8;
  padding: 40px 36px;
  max-width: 677px;
  margin: 0 auto;
  color: #5a4a4e;
}

/* 段落 */
.wechat-article p {
  font-size: 15px;
  line-height: 1.9;
  margin: 16px 0;
  color: #5a4a4e;
  text-align: justify;
}

/* 一级标题 */
.wechat-article h1 {
  font-size: 22px;
  font-weight: 700;
  color: #fff;
  margin: 0 0 24px;
  padding: 14px 24px;
  text-align: center;
  background: linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%);
  border-radius: 24px;
  border: none;
  box-shadow: 0 4px 12px rgba(255, 154, 158, 0.25);
}

/* 二级标题 */
.wechat-article h2 {
  font-size: 18px;
  font-weight: 600;
  color: #e8707a;
  margin: 32px 0 14px;
  padding: 8px 0 8px 14px;
  border-left: 4px solid #ff9a9e;
  background: linear-gradient(90deg, #fff0f0 0%, transparent 100%);
  border-radius: 0 8px 8px 0;
}

/* 三级标题 */
.wechat-article h3 {
  font-size: 16px;
  font-weight: 600;
  color: #e8707a;
  margin: 24px 0 10px;
  padding-left: 18px;
  position: relative;
}

.wechat-article h3::before {
  content: '♥';
  position: absolute;
  left: 0;
  color: #fecfef;
  font-size: 12px;
  top: 3px;
  display: inline-block;
}

/* 四级标题 */
.wechat-article h4 {
  font-size: 15px;
  font-weight: 600;
  color: #c07080;
  margin: 20px 0 8px;
}

/* 强调 */
.wechat-article strong { font-weight: 600; color: #d4606a; }
.wechat-article em { font-style: italic; color: #8a6a6e; }

/* 引用 */
.wechat-article blockquote {
  border: none;
  padding: 18px 22px;
  margin: 24px 0;
  background: linear-gradient(135deg, #fff0f0 0%, #ffeef5 100%);
  border-radius: 14px;
  border-left: 4px solid #fecfef;
}

.wechat-article blockquote p {
  font-size: 14.5px;
  line-height: 1.8;
  color: #8a6a6e;
  margin: 4px 0;
}

/* 列表 */
.wechat-article ul,
.wechat-article ol {
  list-style: none;
  margin: 18px 0;
  padding: 14px 18px;
  background: #fff5f5;
  border: none;
  border-radius: 12px;
  font-size: 15px;
  line-height: 1.85;
  color: #5a4a4e;
}

.wechat-article ul li {
  padding: 4px 0 4px 22px;
  position: relative;
}

.wechat-article ul li::before {
  content: '●';
  color: #ff9a9e;
  font-size: 8px;
  display: inline-block;
  width: 20px;
  margin-left: -20px;
}

.wechat-article ol { counter-reset: macaron-pk; }
.wechat-article ol li {
  padding: 4px 0 4px 30px;
  position: relative;
}

.wechat-article ol li::before {
  counter-increment: macaron-pk;
  content: counter(macaron-pk);
  font-weight: 700;
  color: #fff;
  background: #ff9a9e;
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

/* 链接 */
.wechat-article a {
  color: #e8707a;
  text-decoration: none;
  border-bottom: 1px dashed #fecfef;
}

/* 行内代码 */
.wechat-article code {
  background: #fff0f0;
  color: #d4606a;
  padding: 2px 7px;
  border-radius: 6px;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 0.87em;
}

/* 代码块 */
.wechat-article pre {
  background: #2b2026;
  color: #f0d8dc;
  padding: 20px 22px;
  margin: 24px 0;
  overflow-x: auto;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 13px;
  line-height: 1.7;
  border-radius: 12px;
  border: 1px solid #3d2a30;
}

.wechat-article pre code {
  background: none;
  color: inherit;
  padding: 0;
  border-radius: 0;
}

/* 表格 */
.wechat-article table {
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
  margin: 24px 0;
  font-size: 14px;
  border-radius: 12px;
  overflow: hidden;
  border: 1px solid #fde0e0;
}

.wechat-article th {
  background: linear-gradient(135deg, #ff9a9e, #fecfef);
  color: #fff;
  font-weight: 600;
  padding: 11px 14px;
  text-align: left;
  font-size: 13px;
}

.wechat-article td {
  padding: 10px 14px;
  border-bottom: 1px solid #fde8e8;
  color: #5a4a4e;
}

.wechat-article tr:nth-child(even) { background: #fff5f5; }
.wechat-article tr:last-child td { border-bottom: none; }

/* 图片 */
.wechat-article img {
  max-width: 100%;
  height: auto !important;
  display: block;
  margin: 24px auto;
  border-radius: 14px;
  box-shadow: 0 4px 14px rgba(255, 154, 158, 0.15);
}

/* 分隔线 */
.wechat-article hr {
  border: none;
  height: auto;
  margin: 32px 0;
  text-align: center;
}

.wechat-article hr::before {
  content: '♡  ♡  ♡';
  color: #fecfef;
  font-size: 12px;
  letter-spacing: 4px;
}

/* 高亮 */
.wechat-article .highlight {
  background: linear-gradient(180deg, transparent 55%, rgba(255, 154, 158, 0.18) 55%);
}

@media (max-width: 480px) {
  .wechat-article { padding: 32px 20px; }
  .wechat-article h1 { font-size: 20px; padding: 12px 20px; }
}
`,
  variables: [
    { name: 'primaryColor', type: 'color', defaultValue: '#ff9a9e', description: '主色调（蜜桃粉）' },
    { name: 'secondaryColor', type: 'color', defaultValue: '#fecfef', description: '次要色（浅粉）' }
  ],
  defaultStyleSettings: {
    themeColor: '#ff9a9e',
    fontSize: 15,
    lineHeight: 1.9,
    textAlign: 'justify'
  }
};
