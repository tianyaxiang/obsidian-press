import { WECHAT_BASE_CSS } from './base';
import type { WeChatTemplateDefinition } from './types';

export const pressTimesTemplate: WeChatTemplateDefinition = {
  id: 'wechat-press-times',
  name: '都市日报',
  description: '经典报刊排版风格，衬线字体搭配黑白灰色调，适合深度报道与时事评论',
  category: 'press',
  css: WECHAT_BASE_CSS + `
/* 都市日报模板 - Press Times Template */
.wechat-article {
  font-family: "Georgia", "Noto Serif SC", "Source Han Serif SC", "Songti SC", SimSun, serif;
  background: #fcfcfa;
  padding: 40px 36px;
  max-width: 677px;
  margin: 0 auto;
  color: #1c1c1c;
  position: relative;
}

/* 顶部双线装饰 */
.wechat-article::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 6px;
  border-top: 3px solid #1c1c1c;
  border-bottom: 1px solid #1c1c1c;
}

/* 段落 */
.wechat-article p {
  font-size: 16.5px;
  line-height: 1.9;
  margin: 18px 0;
  color: #2c2c2c;
  text-align: justify;
  text-indent: 2em;
  letter-spacing: 0.2px;
}

/* 一级标题 - 报纸头条风格 */
.wechat-article h1 {
  font-size: 32px;
  font-weight: 900;
  color: #0f0f0f;
  margin: 0 0 8px;
  padding: 20px 0 16px;
  line-height: 1.25;
  letter-spacing: -0.5px;
  border-bottom: 2px solid #1c1c1c;
  text-align: left;
}

/* 二级标题 - 栏目标题 */
.wechat-article h2 {
  font-size: 22px;
  font-weight: 700;
  color: #1c1c1c;
  margin: 40px 0 16px;
  padding: 0 0 10px;
  border-bottom: 1px solid #d0d0d0;
  letter-spacing: 0.5px;
  text-transform: none;
}

/* 三级标题 */
.wechat-article h3 {
  font-size: 18px;
  font-weight: 700;
  color: #1c1c1c;
  margin: 32px 0 12px;
  letter-spacing: 0.3px;
}

/* 四级标题 */
.wechat-article h4 {
  font-size: 16px;
  font-weight: 600;
  color: #3a3a3a;
  margin: 24px 0 10px;
  font-style: italic;
}

/* 强调 */
.wechat-article strong {
  font-weight: 700;
  color: #0f0f0f;
}

.wechat-article em {
  font-style: italic;
  color: #2c2c2c;
}

/* 引用 - 报纸社论引语 */
.wechat-article blockquote {
  border: none;
  border-left: 3px solid #1c1c1c;
  padding: 16px 24px;
  margin: 28px 0;
  background: #f7f7f5;
  position: relative;
}

.wechat-article blockquote p {
  font-size: 15.5px;
  line-height: 1.8;
  text-indent: 0;
  color: #3a3a3a;
  font-style: italic;
  margin: 8px 0;
}

/* 列表 */
.wechat-article ul,
.wechat-article ol {
  list-style: none;
  margin: 20px 0;
  padding: 16px 20px;
  background: transparent;
  border: none;
  font-size: 16px;
  line-height: 1.8;
  color: #2c2c2c;
}

.wechat-article ul li {
  padding: 4px 0 4px 22px;
  position: relative;
}

.wechat-article ul li::before {
  content: '■';
  color: #1c1c1c;
  font-size: 6px;
  display: inline-block;
  width: 20px;
  margin-left: -20px;
  vertical-align: middle;
  margin-top: -2px;
  margin-right: 8px; 
}

.wechat-article ol {
  counter-reset: times-counter;
}

.wechat-article ol li {
  padding: 4px 0 4px 30px;
  position: relative;
}

.wechat-article ol li::before {
  counter-increment: times-counter;
  content: counter(times-counter) '.';
  font-weight: 700;
  color: #1c1c1c;
  font-family: Georgia, SimSun, serif;
  display: inline-block;
  width: 22px;
  margin-left: -30px;
  vertical-align: top;
  margin-top: 2px;
  text-align: center;
  font-size: 15px;
}

/* 链接 */
.wechat-article a {
  color: #1c1c1c;
  text-decoration: underline;
  text-underline-offset: 2px;
  text-decoration-thickness: 1px;
}

/* 行内代码 */
.wechat-article code {
  background: #f0f0ec;
  color: #2c2c2c;
  padding: 2px 6px;
  border-radius: 2px;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 0.88em;
}

/* 代码块 */
.wechat-article pre {
  background: #2a2a28;
  color: #e8e8e4;
  padding: 20px 24px;
  margin: 28px 0;
  overflow-x: auto;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 13.5px;
  line-height: 1.65;
  border-left: 3px solid #1c1c1c;
}

.wechat-article pre code {
  background: none;
  color: inherit;
  padding: 0;
  border-radius: 0;
}

/* 表格 - 经典报纸表格 */
.wechat-article table {
  width: 100%;
  border-collapse: collapse;
  margin: 28px 0;
  font-size: 14.5px;
}

.wechat-article th {
  background: #1c1c1c;
  color: #fff;
  font-weight: 700;
  padding: 12px 14px;
  text-align: left;
  font-size: 13px;
  letter-spacing: 1px;
  text-transform: uppercase;
}

.wechat-article td {
  padding: 11px 14px;
  border-bottom: 1px solid #ddd;
  color: #2c2c2c;
}

.wechat-article tr:last-child td {
  border-bottom: 2px solid #1c1c1c;
}

/* 图片 */
.wechat-article img {
  max-width: 100%;
  height: auto !important;
  display: block;
  margin: 28px auto;
  border: none;
  border-radius: 0;
  box-shadow: none;
}

.wechat-article figcaption {
  font-size: 13px;
  color: #777;
  text-align: center;
  margin-top: 8px;
  font-style: italic;
}

/* 分隔线 */
.wechat-article hr {
  border: none;
  height: auto;
  margin: 36px 0;
  text-align: center;
}

.wechat-article hr::before {
  content: '— ◆ —';
  color: #aaa;
  font-size: 12px;
  letter-spacing: 4px;
}

/* 高亮 */
.wechat-article .highlight {
  background: linear-gradient(180deg, transparent 60%, rgba(28, 28, 28, 0.1) 60%);
}

/* 响应式 */
@media (max-width: 480px) {
  .wechat-article {
    padding: 32px 20px;
  }

  .wechat-article h1 {
    font-size: 26px;
  }

  .wechat-article h2 {
    font-size: 20px;
  }

  .wechat-article p {
    font-size: 15.5px;
  }
}
`,
  variables: [
    {
      name: 'primaryColor',
      type: 'color',
      defaultValue: '#1c1c1c',
      description: '主色调（深黑）'
    },
    {
      name: 'textColor',
      type: 'color',
      defaultValue: '#2c2c2c',
      description: '正文颜色'
    },
    {
      name: 'backgroundColor',
      type: 'color',
      defaultValue: '#fcfcfa',
      description: '背景颜色'
    }
  ],
  defaultStyleSettings: {
    themeColor: '#1c1c1c',
    fontSize: 16,
    lineHeight: 1.9,
    textAlign: 'justify'
  }
};
