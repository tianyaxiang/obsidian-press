import { WECHAT_BASE_CSS } from './base';
import type { WeChatTemplateDefinition } from './types';

export const literaryGardenTemplate: WeChatTemplateDefinition = {
  id: 'wechat-literary-garden',
  name: '文苑清韵',
  description: '素雅书卷气质的文学模板，淡墨绿配温润纸色，适合随笔、书评、生活感悟与文化评论',
  category: 'literary',
  css: WECHAT_BASE_CSS + `
/* 文苑清韵模板 - Literary Garden Template */
.wechat-article {
  font-family: "Noto Serif SC", "Source Han Serif SC", "Songti SC", Georgia, "Times New Roman", SimSun, serif;
  background: #faf9f4;
  padding: 44px 40px;
  max-width: 677px;
  margin: 0 auto;
  color: #3b3b3b;
  position: relative;
}

/* 顶部书签装饰 */
.wechat-article::before {
  content: '';
  position: absolute;
  top: 0;
  left: 48px;
  width: 2px;
  height: 32px;
  background: #7c9a72;
}

.wechat-article::after {
  content: ' ';
  position: absolute;
  top: 0;
  left: 52px;
  width: 2px;
  height: 24px;
  background: #a8c49c;
}

/* 段落 */
.wechat-article p {
  font-size: 16.5px;
  line-height: 2.1;
  margin: 20px 0;
  color: #3b3b3b;
  text-align: justify;
  text-indent: 2em;
  letter-spacing: 0.5px;
}

/* 一级标题 - 卷首题名 */
.wechat-article h1 {
  font-size: 28px;
  font-weight: 600;
  color: #2d3a29;
  margin: 0 0 36px;
  padding: 20px 0 20px;
  line-height: 1.4;
  letter-spacing: 6px;
  text-align: center;
  border: none;
  position: relative;
}

.wechat-article h1::after {
  content: ' ';
  display: block;
  width: 100px;
  height: 1px;
  background: linear-gradient(90deg, transparent, #7c9a72, transparent);
  margin: 20px auto 0;
}

/* 二级标题 - 小辑 */
.wechat-article h2 {
  font-size: 21px;
  font-weight: 600;
  color: #2d3a29;
  margin: 44px 0 20px;
  padding: 0;
  letter-spacing: 3px;
  text-align: center;
  border: none;
  position: relative;
}

.wechat-article h2::before {
  content: '·';
  color: #7c9a72;
  margin-right: 12px;
  font-size: 24px;
  vertical-align: middle;
}

.wechat-article h2::after {
  content: '·';
  color: #7c9a72;
  margin-left: 12px;
  font-size: 24px;
  vertical-align: middle;
}

/* 三级标题 */
.wechat-article h3 {
  font-size: 18px;
  font-weight: 600;
  color: #3d4f38;
  margin: 32px 0 14px;
  padding-left: 16px;
  letter-spacing: 1.5px;
  border-left: 3px solid #a8c49c;
}

/* 四级标题 */
.wechat-article h4 {
  font-size: 16.5px;
  font-weight: 600;
  color: #4a5a44;
  margin: 24px 0 10px;
  font-style: italic;
}

/* 强调 */
.wechat-article strong {
  font-weight: 700;
  color: #2d3a29;
}

.wechat-article em {
  font-style: italic;
  color: #4a5a44;
}

/* 引用 - 书页批注 */
.wechat-article blockquote {
  border: none;
  padding: 24px 28px;
  margin: 32px 16px;
  background: linear-gradient(135deg, #f4f2ea 0%, #f0ede4 100%);
  position: relative;
  box-shadow: inset 0 0 0 1px rgba(124, 154, 114, 0.15);
}

.wechat-article blockquote::before {
  content: '"';
  position: absolute;
  top: 4px;
  left: 12px;
  font-size: 40px;
  color: rgba(124, 154, 114, 0.4);
  font-family: Georgia, SimSun, serif;
  line-height: 1;
}

.wechat-article blockquote::after {
  content: '"';
  position: absolute;
  bottom: -4px;
  right: 12px;
  font-size: 40px;
  color: rgba(124, 154, 114, 0.4);
  font-family: Georgia, SimSun, serif;
  line-height: 1;
}

.wechat-article blockquote p {
  font-size: 15.5px;
  line-height: 2;
  text-indent: 0;
  color: #4a5a44;
  margin: 6px 0;
}

/* 列表 */
.wechat-article ul,
.wechat-article ol {
  list-style: none;
  margin: 24px 0;
  padding: 16px 24px;
  background: rgba(168, 196, 156, 0.06);
  border: none;
  border-top: 1px solid rgba(124, 154, 114, 0.2);
  border-bottom: 1px solid rgba(124, 154, 114, 0.2);
  font-size: 16px;
  line-height: 1.9;
  color: #3b3b3b;
}

.wechat-article ul li {
  padding: 5px 0 5px 22px;
  position: relative;
}

.wechat-article ul li::before {
  content: '○';
  color: #7c9a72;
  font-size: 8px;
  display: inline-block;
  width: 20px;
  margin-left: -20px;
  vertical-align: middle;
  margin-top: -2px;
}

.wechat-article ol {
  counter-reset: garden-counter;
}

.wechat-article ol li {
  padding: 5px 0 5px 32px;
  position: relative;
}

.wechat-article ol li::before {
  counter-increment: garden-counter;
  content: counter(garden-counter, cjk-ideographic);
  color: #7c9a72;
  display: inline-block;
  width: 24px;
  margin-left: -32px;
  vertical-align: top;
  margin-top: 2px;
  margin-right: 8px; 
  text-align: center;
  font-size: 14px;
  font-weight: 500;
  font-family: "Noto Serif SC", SimSun, serif;
}



.wechat-article li span,
.wechat-article li code,
.wechat-article li pre {
  display: inline;
}

/* 链接 */
.wechat-article a {
  color: #5a7a52;
  text-decoration: none;
  border-bottom: 1px dashed rgba(124, 154, 114, 0.5);
}

/* 行内代码 */
.wechat-article code {
  background: rgba(168, 196, 156, 0.12);
  color: #3d5a35;
  padding: 2px 6px;
  border-radius: 3px;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 0.88em;
}

/* 代码块 */
.wechat-article pre {
  background: #2d3a29;
  color: #d4ddd0;
  padding: 22px 24px;
  margin: 28px 0;
  overflow-x: auto;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 13.5px;
  line-height: 1.7;
  border-left: 3px solid #7c9a72;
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
  border-collapse: collapse;
  margin: 28px 0;
  font-size: 14.5px;
}

.wechat-article th {
  background: #4a5f44;
  color: #f4f2ea;
  font-weight: 600;
  padding: 12px 16px;
  text-align: left;
  font-size: 14px;
  letter-spacing: 1px;
}

.wechat-article td {
  padding: 12px 16px;
  border-bottom: 1px solid rgba(124, 154, 114, 0.15);
  color: #3b3b3b;
}

.wechat-article tr:nth-child(even) {
  background: rgba(168, 196, 156, 0.05);
}

.wechat-article tr:last-child td {
  border-bottom: 2px solid rgba(124, 154, 114, 0.3);
}

/* 图片 */
.wechat-article img {
  max-width: 100%;
  height: auto !important;
  display: block;
  margin: 32px auto;
  border: 6px solid #fff;
  box-shadow: 0 3px 16px rgba(45, 58, 41, 0.08);
  border-radius: 0;
}

.wechat-article figcaption {
  font-size: 13px;
  color: #8a8a7a;
  text-align: center;
  margin-top: 8px;
  font-style: italic;
  letter-spacing: 1px;
}

/* 分隔线 - 花草纹饰 */
.wechat-article hr {
  border: none;
  height: auto;
  margin: 40px 0;
  text-align: center;
}

.wechat-article hr::before {
  content: '❦';
  color: rgba(124, 154, 114, 0.5);
  font-size: 18px;
}

/* 高亮 */
.wechat-article .highlight {
  background: linear-gradient(180deg, transparent 55%, rgba(168, 196, 156, 0.25) 55%);
}

/* 响应式 */
@media (max-width: 480px) {
  .wechat-article {
    padding: 36px 20px;
  }

  .wechat-article h1 {
    font-size: 24px;
    letter-spacing: 4px;
  }

  .wechat-article h2 {
    font-size: 19px;
  }

  .wechat-article p {
    font-size: 15.5px;
    line-height: 2;
  }

  .wechat-article blockquote {
    margin: 24px 0;
    padding: 20px 22px;
  }
}
`,
  variables: [
    {
      name: 'primaryColor',
      type: 'color',
      defaultValue: '#7c9a72',
      description: '主色调（苔绿）'
    },
    {
      name: 'accentColor',
      type: 'color',
      defaultValue: '#a8c49c',
      description: '辅助色（嫩叶绿）'
    },
    {
      name: 'textColor',
      type: 'color',
      defaultValue: '#3b3b3b',
      description: '正文颜色'
    },
    {
      name: 'titleColor',
      type: 'color',
      defaultValue: '#2d3a29',
      description: '标题颜色（墨绿）'
    },
    {
      name: 'backgroundColor',
      type: 'color',
      defaultValue: '#faf9f4',
      description: '背景颜色（米黄）'
    }
  ],
  defaultStyleSettings: {
    themeColor: '#2d3a29',
    fontSize: 16,
    lineHeight: 2.1,
    textAlign: 'justify'
  }
};
