import { WECHAT_BASE_CSS } from './base';
import type { WeChatTemplateDefinition } from './types';

export const macaronBlueTemplate: WeChatTemplateDefinition = {
  id: 'wechat-macaron-blue',
  name: '马卡龙·天空蓝',
  description: '清新明亮的天空蓝色系，通透轻盈的阅读体验，适合科普文章、职场分享与效率工具推荐',
  category: 'macaron',
  css: WECHAT_BASE_CSS + `
/* 马卡龙天空蓝模板 */
.wechat-article {
  font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
  background: #f6fbff;
  padding: 40px 36px;
  max-width: 677px;
  margin: 0 auto;
  color: #3d5168;
}

/* 段落 */
.wechat-article p {
  font-size: 15px;
  line-height: 1.9;
  margin: 16px 0;
  color: #3d5168;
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
  background: linear-gradient(135deg, #74b9ff 0%, #a1c4fd 100%);
  border-radius: 24px;
  border: none;
  box-shadow: 0 4px 12px rgba(116, 185, 255, 0.25);
}

/* 二级标题 */
.wechat-article h2 {
  font-size: 18px;
  font-weight: 600;
  color: #4a90d9;
  margin: 32px 0 14px;
  padding: 8px 0 8px 14px;
  border-left: 4px solid #74b9ff;
  background: linear-gradient(90deg, #eef6ff 0%, transparent 100%);
  border-radius: 0 8px 8px 0;
}

/* 三级标题 */
.wechat-article h3 {
  font-size: 16px;
  font-weight: 600;
  color: #4a90d9;
  margin: 24px 0 10px;
  padding-left: 18px;
  position: relative;
}

.wechat-article h3::before {
  content: '◆';
  position: absolute;
  left: 0;
  color: #a1c4fd;
  font-size: 10px;
  top: 4px;
  display: inline-block;
}

/* 四级标题 */
.wechat-article h4 {
  font-size: 15px;
  font-weight: 600;
  color: #5a8abf;
  margin: 20px 0 8px;
}

/* 强调 */
.wechat-article strong { font-weight: 600; color: #2d6cb5; }
.wechat-article em { font-style: italic; color: #6a8aa8; }

/* 引用 */
.wechat-article blockquote {
  border: none;
  padding: 18px 22px;
  margin: 24px 0;
  background: linear-gradient(135deg, #eef6ff 0%, #e6f3ff 100%);
  border-radius: 14px;
  border-left: 4px solid #a1c4fd;
}

.wechat-article blockquote p {
  font-size: 14.5px;
  line-height: 1.8;
  color: #5a7a98;
  margin: 4px 0;
}

/* 列表 */
.wechat-article ul,
.wechat-article ol {
  list-style: none;
  margin: 18px 0;
  padding: 14px 18px;
  background: #f0f7ff;
  border: none;
  border-radius: 12px;
  font-size: 15px;
  line-height: 1.85;
  color: #3d5168;
}

.wechat-article ul li {
  padding: 4px 0 4px 22px;
  position: relative;
}

.wechat-article ul li::before {
  content: '●';
  color: #74b9ff;
  font-size: 8px;
  display: inline-block;
  width: 20px;
  margin-left: -20px;
}

.wechat-article ol { counter-reset: macaron-bl; }
.wechat-article ol li {
  padding: 4px 0 4px 30px;
  position: relative;
}

.wechat-article ol li::before {
  counter-increment: macaron-bl;
  content: counter(macaron-bl);
  font-weight: 700;
  color: #fff;
  background: #74b9ff;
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
  color: #4a90d9;
  text-decoration: none;
  border-bottom: 1px dashed #a1c4fd;
}

/* 行内代码 */
.wechat-article code {
  background: #eef6ff;
  color: #3a7cc9;
  padding: 2px 7px;
  border-radius: 6px;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 0.87em;
}

/* 代码块 */
.wechat-article pre {
  background: #1a2a3a;
  color: #c8ddf0;
  padding: 20px 22px;
  margin: 24px 0;
  overflow-x: auto;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 13px;
  line-height: 1.7;
  border-radius: 12px;
  border: 1px solid #253a4e;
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
  border: 1px solid #d6e8f8;
}

.wechat-article th {
  background: linear-gradient(135deg, #74b9ff, #a1c4fd);
  color: #fff;
  font-weight: 600;
  padding: 11px 14px;
  text-align: left;
  font-size: 13px;
}

.wechat-article td {
  padding: 10px 14px;
  border-bottom: 1px solid #e4f0fa;
  color: #3d5168;
}

.wechat-article tr:nth-child(even) { background: #f0f7ff; }
.wechat-article tr:last-child td { border-bottom: none; }

/* 图片 */
.wechat-article img {
  max-width: 100%;
  height: auto !important;
  display: block;
  margin: 24px auto;
  border-radius: 14px;
  box-shadow: 0 4px 14px rgba(116, 185, 255, 0.15);
}

/* 分隔线 */
.wechat-article hr {
  border: none;
  height: auto;
  margin: 32px 0;
  text-align: center;
}

.wechat-article hr::before {
  content: '◇  ◇  ◇';
  color: #a1c4fd;
  font-size: 11px;
  letter-spacing: 4px;
}

/* 高亮 */
.wechat-article .highlight {
  background: linear-gradient(180deg, transparent 55%, rgba(116, 185, 255, 0.18) 55%);
}

@media (max-width: 480px) {
  .wechat-article { padding: 32px 20px; }
  .wechat-article h1 { font-size: 20px; padding: 12px 20px; }
}
`,
  variables: [
    { name: 'primaryColor', type: 'color', defaultValue: '#74b9ff', description: '主色调（天空蓝）' },
    { name: 'secondaryColor', type: 'color', defaultValue: '#a1c4fd', description: '次要色（浅蓝）' }
  ],
  defaultStyleSettings: {
    themeColor: '#74b9ff',
    fontSize: 15,
    lineHeight: 1.9,
    textAlign: 'justify'
  }
};
