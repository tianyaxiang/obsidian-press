import { WECHAT_BASE_CSS } from './base';
import type { WeChatTemplateDefinition } from './types';

export const literaryPoeticTemplate: WeChatTemplateDefinition = {
  id: 'wechat-literary-poetic',
  name: '诗意留白',
  description: '极致留白的现代文学风格，大量呼吸空间搭配优雅字体，适合散文、诗歌与哲理短文',
  category: 'literary',
  css: WECHAT_BASE_CSS + `
/* 诗意留白模板 - Poetic Whitespace Template */
.wechat-article {
  font-family: "Noto Serif SC", "Source Han Serif SC", "Songti SC", Georgia, SimSun, serif;
  background: #fdfdfc;
  padding: 56px 48px;
  max-width: 677px;
  margin: 0 auto;
  color: #3a3a3a;
}

/* 段落 - 大行距，优雅呼吸感 */
.wechat-article p {
  font-size: 16.5px;
  line-height: 2.4;
  margin: 24px 0;
  color: #3a3a3a;
  text-align: justify;
  letter-spacing: 1px;
}

/* 一级标题 - 诗题 */
.wechat-article h1 {
  font-size: 30px;
  font-weight: 400;
  color: #1a1a1a;
  margin: 0 0 48px;
  padding: 32px 0;
  line-height: 1.5;
  letter-spacing: 8px;
  text-align: center;
  border: none;
  position: relative;
}

.wechat-article h1::before {
  content: ' ';
  display: block;
  width: 1px;
  height: 40px;
  background: linear-gradient(180deg, transparent, #bbb, transparent);
  margin: 0 auto 24px;
}

.wechat-article h1::after {
  content: ' ';
  display: block;
  width: 1px;
  height: 40px;
  background: linear-gradient(180deg, transparent, #bbb, transparent);
  margin: 24px auto 0;
}

/* 二级标题 */
.wechat-article h2 {
  font-size: 20px;
  font-weight: 400;
  color: #2a2a2a;
  margin: 56px 0 24px;
  padding: 0;
  letter-spacing: 6px;
  text-align: center;
  border: none;
}

/* 三级标题 */
.wechat-article h3 {
  font-size: 17px;
  font-weight: 600;
  color: #3a3a3a;
  margin: 40px 0 16px;
  letter-spacing: 3px;
  text-align: center;
}

/* 四级标题 */
.wechat-article h4 {
  font-size: 16px;
  font-weight: 400;
  color: #555555;
  margin: 32px 0 12px;
  letter-spacing: 2px;
  font-style: italic;
}

/* 强调 */
.wechat-article strong {
  font-weight: 600;
  color: #1a1a1a;
}

.wechat-article em {
  font-style: italic;
  color: #666666;
}

/* 引用 - 诗行/名句 */
.wechat-article blockquote {
  border: none;
  padding: 36px 24px;
  margin: 40px 0;
  background: transparent;
  text-align: center;
  position: relative;
}

.wechat-article blockquote::before {
  content: '';
  display: block;
  width: 40px;
  height: 1px;
  background: #ccc;
  margin: 0 auto 20px;
}

.wechat-article blockquote::after {
  content: '';
  display: block;
  width: 40px;
  height: 1px;
  background: #ccc;
  margin: 20px auto 0;
}

.wechat-article blockquote p {
  font-size: 18px;
  line-height: 2.2;
  color: #2a2a2a;
  text-align: center;
  letter-spacing: 2px;
  margin: 4px 0;
  font-weight: 400;
}

/* 列表 */
.wechat-article ul,
.wechat-article ol {
  list-style: none;
  margin: 28px 0;
  padding: 0;
  background: transparent;
  border: none;
  font-size: 16px;
  line-height: 2.2;
  color: #3a3a3a;
}

.wechat-article ul li {
  padding: 6px 0 6px 24px;
  position: relative;
}

.wechat-article ul li::before {
  content: '—';
  color: #cccccc;
  font-size: 14px;
  display: inline-block;
  width: 20px;
  margin-left: -20px;
  vertical-align: middle;
  margin-top: -2px;
}

.wechat-article ol {
  counter-reset: poetic-counter;
}

.wechat-article ol li {
  padding: 6px 0 6px 30px;
  position: relative;
}

.wechat-article ol li::before {
  counter-increment: poetic-counter;
  content: counter(poetic-counter);
  color: #bbbbbb;
  display: inline-block;
  width: 22px;
  margin-left: -30px;
  vertical-align: top;
  margin-top: 4px;
  margin-right: 8px; 
  text-align: center;
  font-size: 13px;
  font-weight: 300;
  font-family: Georgia, SimSun, serif;
}



.wechat-article li span,
.wechat-article li code,
.wechat-article li pre {
  display: inline;
}

/* 链接 */
.wechat-article a {
  color: #3a3a3a;
  text-decoration: none;
  border-bottom: 1px solid #ddd;
}

/* 行内代码 */
.wechat-article code {
  background: #f5f5f3;
  color: #555555;
  padding: 2px 8px;
  border-radius: 3px;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 0.85em;
}

/* 代码块 */
.wechat-article pre {
  background: #f8f8f6;
  color: #3a3a3a;
  padding: 24px 28px;
  margin: 32px 0;
  overflow-x: auto;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 13px;
  line-height: 1.7;
  border: 1px solid #eeeeee;
}

.wechat-article pre code {
  background: none;
  color: inherit;
  padding: 0;
}

/* 表格 */
.wechat-article table {
  width: 100%;
  border-collapse: collapse;
  margin: 32px 0;
  font-size: 14px;
}

.wechat-article th {
  background: transparent;
  color: #999999;
  font-weight: 400;
  padding: 12px 16px;
  text-align: left;
  font-size: 12px;
  letter-spacing: 3px;
  text-transform: uppercase;
  border-bottom: 1px solid #e5e5e5;
}

.wechat-article td {
  padding: 14px 16px;
  border-bottom: 1px solid #f0f0f0;
  color: #3a3a3a;
  font-size: 15px;
}

.wechat-article tr:last-child td {
  border-bottom: 1px solid #e5e5e5;
}

/* 图片 */
.wechat-article img {
  max-width: 90%;
  height: auto !important;
  display: block;
  margin: 40px auto;
  border: none;
  border-radius: 0;
  box-shadow: none;
}

.wechat-article figcaption {
  font-size: 13px;
  color: #bbbbbb;
  text-align: center;
  margin-top: 12px;
  letter-spacing: 2px;
}

/* 分隔线 - 极简竖线 */
.wechat-article hr {
  border: none;
  height: auto;
  margin: 48px 0;
  text-align: center;
}

.wechat-article hr::before {
  content: '';
  display: inline-block;
  width: 1px;
  height: 32px;
  background: linear-gradient(180deg, transparent, #ccc, transparent);
  vertical-align: middle;
}

/* 高亮 */
.wechat-article .highlight {
  background: transparent;
  border-bottom: 1px solid #ccc;
}

/* 响应式 */
@media (max-width: 480px) {
  .wechat-article {
    padding: 40px 24px;
  }

  .wechat-article h1 {
    font-size: 24px;
    letter-spacing: 6px;
  }

  .wechat-article h2 {
    font-size: 18px;
  }

  .wechat-article p {
    font-size: 15.5px;
    line-height: 2.2;
  }

  .wechat-article blockquote p {
    font-size: 16px;
  }
}
`,
  variables: [
    {
      name: 'textColor',
      type: 'color',
      defaultValue: '#3a3a3a',
      description: '正文颜色'
    },
    {
      name: 'backgroundColor',
      type: 'color',
      defaultValue: '#fdfdfc',
      description: '背景颜色'
    }
  ],
  defaultStyleSettings: {
    themeColor: '#1a1a1a',
    fontSize: 16,
    lineHeight: 2.4,
    textAlign: 'justify'
  }
};
