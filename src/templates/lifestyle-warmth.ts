import { WECHAT_BASE_CSS } from './base';
import type { WeChatTemplateDefinition } from './types';

export const lifestyleWarmthTemplate: WeChatTemplateDefinition = {
  id: 'wechat-lifestyle-warmth',
  name: '暖光日记',
  description: '温暖柔和的日记风格，奶油暖色调配圆角卡片，适合生活记录、美食分享与旅行札记',
  category: 'lifestyle',
  css: WECHAT_BASE_CSS + `
/* 暖光日记模板 - Warmth Diary Template */
.wechat-article {
  font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
  background: #fdf6ee;
  padding: 40px 36px;
  max-width: 677px;
  margin: 0 auto;
  color: #5a4a3a;
  position: relative;
}

/* 顶部装饰 - 暖色渐变 */
.wechat-article::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: linear-gradient(90deg, #e8a87c, #d4956b, #c98860);
  border-radius: 0 0 2px 2px;
}

/* 段落 */
.wechat-article p {
  font-size: 15.5px;
  line-height: 2;
  margin: 16px 0;
  color: #5a4a3a;
  text-align: justify;
  letter-spacing: 0.3px;
}

/* 一级标题 */
.wechat-article h1 {
  font-size: 26px;
  font-weight: 700;
  color: #3d2e1e;
  margin: 0 0 28px;
  padding: 16px 24px;
  line-height: 1.4;
  text-align: center;
  background: linear-gradient(135deg, #fff5eb 0%, #fcecd8 100%);
  border-radius: 16px;
  border: none;
}

.wechat-article h1::before {
  content: '✦';
  display: block;
  font-size: 14px;
  color: #d4956b;
  margin-bottom: 8px;
}

/* 二级标题 */
.wechat-article h2 {
  font-size: 19px;
  font-weight: 600;
  color: #3d2e1e;
  margin: 36px 0 14px;
  padding: 10px 16px;
  background: #fff8f1;
  border-radius: 10px;
  border-left: 4px solid #e8a87c;
  letter-spacing: 0.3px;
}

/* 三级标题 */
.wechat-article h3 {
  font-size: 17px;
  font-weight: 600;
  color: #4a3a2a;
  margin: 28px 0 10px;
  position: relative;
  padding-left: 20px;
}

.wechat-article h3::before {
  content: '◕';
  position: absolute;
  left: 0;
  color: #e8a87c;
  font-size: 12px;
  top: 4px;
  display: inline-block;
}

/* 四级标题 */
.wechat-article h4 {
  font-size: 15.5px;
  font-weight: 600;
  color: #5a4a3a;
  margin: 24px 0 8px;
}

/* 强调 */
.wechat-article strong {
  font-weight: 600;
  color: #3d2e1e;
}

.wechat-article em {
  font-style: italic;
  color: #7a6a5a;
}

/* 引用 - 日记摘抄 */
.wechat-article blockquote {
  border: none;
  padding: 20px 24px;
  margin: 24px 0;
  background: #fff5eb;
  border-radius: 12px;
  position: relative;
  box-shadow: 0 2px 8px rgba(212, 149, 107, 0.1);
}

.wechat-article blockquote::before {
  content: '📝';
  position: absolute;
  top: -10px;
  left: 16px;
  font-size: 16px;
  background: #fdf6ee;
  padding: 0 4px;
}

.wechat-article blockquote p {
  font-size: 15px;
  line-height: 1.9;
  color: #6a5a4a;
  margin: 4px 0;
}

/* 列表 */
.wechat-article ul,
.wechat-article ol {
  list-style: none;
  margin: 18px 0;
  padding: 14px 20px;
  background: #fff8f1;
  border: none;
  border-radius: 12px;
  font-size: 15px;
  line-height: 1.85;
  color: #5a4a3a;
}

.wechat-article ul li {
  padding: 5px 0 5px 22px;
  position: relative;
}

.wechat-article ul li::before {
  content: '♡';
  color: #e8a87c;
  font-size: 10px;
  display: inline-block;
  width: 20px;
  margin-left: -20px;
  vertical-align: middle;
  margin-top: -2px;
}

.wechat-article ol {
  counter-reset: warmth-counter;
}

.wechat-article ol li {
  padding: 5px 0 5px 30px;
  position: relative;
}

.wechat-article ol li::before {
  counter-increment: warmth-counter;
  content: counter(warmth-counter);
  font-weight: 700;
  color: #fff;
  background: linear-gradient(135deg, #e8a87c, #d4956b);
  display: inline-block;
  width: 22px;
  height: 22px;
  margin-left: -30px;
  vertical-align: top;
  margin-top: 2px;
  text-align: center;
  line-height: 22px;
  font-size: 11px;
  margin-right: 8px; 
  border-radius: 50%;
}

.wechat-article li span,
.wechat-article li code,
.wechat-article li pre {
  display: inline;
}

/* 链接 */
.wechat-article a {
  color: #c98860;
  text-decoration: none;
  border-bottom: 1px dashed #d4956b;
}

/* 行内代码 */
.wechat-article code {
  background: rgba(232, 168, 124, 0.12);
  color: #8b5e3c;
  padding: 2px 8px;
  border-radius: 6px;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 0.87em;
}

/* 代码块 */
.wechat-article pre {
  background: #3d2e1e;
  color: #f0e6d8;
  padding: 20px 24px;
  margin: 24px 0;
  overflow-x: auto;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 13px;
  line-height: 1.7;
  border-radius: 12px;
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
  border: 1px solid #f0e0d0;
}

.wechat-article th {
  background: linear-gradient(135deg, #e8a87c, #d4956b);
  color: #ffffff;
  font-weight: 600;
  padding: 12px 14px;
  text-align: left;
  font-size: 13px;
}

.wechat-article td {
  padding: 11px 14px;
  border-bottom: 1px solid #f5ebe0;
  color: #5a4a3a;
}

.wechat-article tr:nth-child(even) {
  background: #fff8f1;
}

.wechat-article tr:last-child td {
  border-bottom: none;
}

/* 图片 */
.wechat-article img {
  max-width: 100%;
  height: auto !important;
  display: block;
  margin: 28px auto;
  border-radius: 12px;
  box-shadow: 0 4px 16px rgba(93, 64, 40, 0.1);
}

.wechat-article figcaption {
  font-size: 13px;
  color: #a08878;
  text-align: center;
  margin-top: 8px;
}

/* 分隔线 */
.wechat-article hr {
  border: none;
  height: auto;
  margin: 32px 0;
  text-align: center;
}

.wechat-article hr::before {
  content: '· · ·';
  color: #d4956b;
  font-size: 16px;
  letter-spacing: 8px;
}

/* 高亮 */
.wechat-article .highlight {
  background: linear-gradient(180deg, transparent 55%, rgba(232, 168, 124, 0.2) 55%);
}

/* 响应式 */
@media (max-width: 480px) {
  .wechat-article {
    padding: 32px 20px;
  }

  .wechat-article h1 {
    font-size: 22px;
    padding: 14px 20px;
  }

  .wechat-article h2 {
    font-size: 17px;
  }

  .wechat-article p {
    font-size: 15px;
  }
}
`,
  variables: [
    {
      name: 'primaryColor',
      type: 'color',
      defaultValue: '#e8a87c',
      description: '主色调（暖橘）'
    },
    {
      name: 'accentColor',
      type: 'color',
      defaultValue: '#d4956b',
      description: '辅助色（焦糖）'
    },
    {
      name: 'backgroundColor',
      type: 'color',
      defaultValue: '#fdf6ee',
      description: '背景颜色（奶油色）'
    }
  ],
  defaultStyleSettings: {
    themeColor: '#d4956b',
    fontSize: 15,
    lineHeight: 2,
    textAlign: 'justify'
  }
};
