import { WECHAT_BASE_CSS } from './base';
import type { WeChatTemplateDefinition } from './types';

export const pressFinancialTemplate: WeChatTemplateDefinition = {
  id: 'wechat-press-financial',
  name: '商业周刊',
  description: '金融商业资讯风格，粉色三文鱼底色搭配衬线字体，适合财经分析与行业洞察',
  category: 'press',
  css: WECHAT_BASE_CSS + `
/* 商业周刊模板 - Financial Press Template */
.wechat-article {
  font-family: "Georgia", "Noto Serif SC", "Source Han Serif SC", "Songti SC", SimSun, serif;
  background: #fff1e6;
  padding: 44px 36px;
  max-width: 677px;
  margin: 0 auto;
  color: #33302e;
  position: relative;
}

/* 顶部装饰 - 经典金融刊物风格 */
.wechat-article::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: #9e7654;
}

/* 段落 */
.wechat-article p {
  font-size: 16px;
  line-height: 1.85;
  margin: 18px 0;
  color: #33302e;
  text-align: justify;
  letter-spacing: 0.15px;
}

/* 一级标题 - 封面报道 */
.wechat-article h1 {
  font-size: 30px;
  font-weight: 700;
  color: #2a2522;
  margin: 0 0 12px;
  padding: 16px 0 14px;
  line-height: 1.3;
  letter-spacing: -0.3px;
  border-bottom: 1px solid #c9a882;
  position: relative;
}

.wechat-article h1::after {
  content: '';
  position: absolute;
  bottom: -3px;
  left: 0;
  width: 60px;
  height: 3px;
  background: #9e7654;
}

/* 二级标题 */
.wechat-article h2 {
  font-size: 21px;
  font-weight: 700;
  color: #2a2522;
  margin: 36px 0 14px;
  padding: 0 0 10px;
  border-bottom: 1px solid #e0cebc;
  letter-spacing: 0.3px;
}

/* 三级标题 */
.wechat-article h3 {
  font-size: 18px;
  font-weight: 600;
  color: #3d3632;
  margin: 28px 0 12px;
  padding-left: 14px;
  border-left: 3px solid #9e7654;
}

/* 四级标题 */
.wechat-article h4 {
  font-size: 16px;
  font-weight: 600;
  color: #4a4340;
  margin: 24px 0 10px;
}

/* 强调 */
.wechat-article strong {
  font-weight: 700;
  color: #2a2522;
}

.wechat-article em {
  font-style: italic;
  color: #3d3632;
}

/* 引用 - 商业引言 */
.wechat-article blockquote {
  border: none;
  border-left: 4px solid #9e7654;
  padding: 18px 24px;
  margin: 28px 0;
  background: rgba(158, 118, 84, 0.08);
  position: relative;
}

.wechat-article blockquote p {
  font-size: 15.5px;
  line-height: 1.8;
  color: #4a4340;
  font-style: italic;
  margin: 6px 0;
}

/* 列表 */
.wechat-article ul,
.wechat-article ol {
  list-style: none;
  margin: 20px 0;
  padding: 16px 20px;
  background: rgba(158, 118, 84, 0.06);
  border: none;
  border-left: 2px solid #c9a882;
  font-size: 16px;
  line-height: 1.8;
  color: #33302e;
}

.wechat-article ul li {
  padding: 4px 0 4px 22px;
  position: relative;
}

.wechat-article ul li::before {
  content: '▸';
  color: #9e7654;
  font-size: 12px;
  display: inline-block;
  width: 20px;
  margin-left: -20px;
  vertical-align: middle;
  margin-top: -2px;
  margin-right: 8px; 
}

.wechat-article ol {
  counter-reset: fin-counter;
}

.wechat-article ol li {
  padding: 4px 0 4px 30px;
  position: relative;
}

.wechat-article ol li::before {
  counter-increment: fin-counter;
  content: counter(fin-counter);
  font-weight: 700;
  color: #fff;
  background: #9e7654;
  font-family: Georgia, SimSun, serif;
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
  border-radius: 2px;
}

/* 链接 */
.wechat-article a {
  color: #9e7654;
  text-decoration: none;
  border-bottom: 1px solid #c9a882;
  transition: border-color 0.2s;
}

/* 行内代码 */
.wechat-article code {
  background: rgba(158, 118, 84, 0.1);
  color: #5a4a3a;
  padding: 2px 6px;
  border-radius: 2px;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 0.88em;
}

/* 代码块 */
.wechat-article pre {
  background: #2a2522;
  color: #ede4da;
  padding: 20px 24px;
  margin: 28px 0;
  overflow-x: auto;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 13.5px;
  line-height: 1.65;
  border-top: 3px solid #9e7654;
}

.wechat-article pre code {
  background: none;
  color: inherit;
  padding: 0;
  border-radius: 0;
}

/* 表格 - 财经数据风格 */
.wechat-article table {
  width: 100%;
  border-collapse: collapse;
  margin: 28px 0;
  font-size: 14.5px;
}

.wechat-article th {
  background: #9e7654;
  color: #fff;
  font-weight: 600;
  padding: 12px 14px;
  text-align: left;
  font-size: 13px;
  letter-spacing: 0.8px;
  text-transform: uppercase;
}

.wechat-article td {
  padding: 11px 14px;
  border-bottom: 1px solid #e0cebc;
  color: #33302e;
}

.wechat-article tr:nth-child(even) {
  background: rgba(158, 118, 84, 0.04);
}

.wechat-article tr:last-child td {
  border-bottom: 2px solid #9e7654;
}

/* 图片 */
.wechat-article img {
  max-width: 100%;
  height: auto !important;
  display: block;
  margin: 28px auto;
  border: none;
  border-radius: 0;
  box-shadow: 0 2px 12px rgba(42, 37, 34, 0.1);
}

.wechat-article figcaption {
  font-size: 13px;
  color: #8a7e74;
  text-align: center;
  margin-top: 8px;
  font-style: italic;
}

/* 分隔线 */
.wechat-article hr {
  border: none;
  height: 1px;
  background: #c9a882;
  margin: 36px 0;
}

/* 高亮 */
.wechat-article .highlight {
  background: linear-gradient(180deg, transparent 60%, rgba(158, 118, 84, 0.2) 60%);
}

/* 响应式 */
@media (max-width: 480px) {
  .wechat-article {
    padding: 32px 20px;
  }

  .wechat-article h1 {
    font-size: 25px;
  }

  .wechat-article h2 {
    font-size: 19px;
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
      defaultValue: '#9e7654',
      description: '主色调（古铜色）'
    },
    {
      name: 'textColor',
      type: 'color',
      defaultValue: '#33302e',
      description: '正文颜色'
    },
    {
      name: 'backgroundColor',
      type: 'color',
      defaultValue: '#fff1e6',
      description: '背景颜色（三文鱼粉）'
    }
  ],
  defaultStyleSettings: {
    themeColor: '#9e7654',
    fontSize: 16,
    lineHeight: 1.85,
    textAlign: 'justify'
  }
};
