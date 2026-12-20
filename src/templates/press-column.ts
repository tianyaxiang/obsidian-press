import { WECHAT_BASE_CSS } from './base';
import type { WeChatTemplateDefinition } from './types';

export const pressColumnTemplate: WeChatTemplateDefinition = {
  id: 'wechat-press-column',
  name: '深度专栏',
  description: '杂志深度报道风格，大标题配精致小标签，适合长文深度分析、人物专访与特稿写作',
  category: 'press',
  css: WECHAT_BASE_CSS + `
/* 深度专栏模板 - Press Column Template */
.wechat-article {
  font-family: "Georgia", "Noto Serif SC", "Source Han Serif SC", "Songti SC", SimSun, serif;
  background: #ffffff;
  padding: 44px 36px 48px;
  max-width: 677px;
  margin: 0 auto;
  color: #2b2b2b;
  position: relative;
}

/* 左侧装饰线 */
.wechat-article::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 4px;
  height: 100%;
  background: linear-gradient(180deg, #c0392b 0%, #c0392b 120px, #e8e8e8 120px, #e8e8e8 100%);
}

/* 段落 */
.wechat-article p {
  font-size: 16px;
  line-height: 2;
  margin: 18px 0;
  color: #333333;
  text-align: justify;
  letter-spacing: 0.3px;
}

/* 一级标题 - 特稿大标题 */
.wechat-article h1 {
  font-size: 34px;
  font-weight: 900;
  color: #1a1a1a;
  margin: 0 0 16px;
  padding: 0;
  line-height: 1.25;
  letter-spacing: -0.5px;
  border: none;
}

.wechat-article h1::after {
  content: 'FEATURE';
  display: block;
  font-family: -apple-system, "Helvetica Neue", "Segoe UI", "Microsoft YaHei", sans-serif;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 4px;
  color: #ffffff;
  background: #c0392b;
  padding: 4px 12px;
  margin-top: 14px;
  display: inline-block;
}

/* 二级标题 */
.wechat-article h2 {
  font-size: 22px;
  font-weight: 700;
  color: #1a1a1a;
  margin: 44px 0 16px;
  padding: 0 0 12px;
  
  border: none;

  background-image: 
    linear-gradient(90deg, #c0392b, #c0392b), /* 上层：短粗红线 (原 ::before) */
    linear-gradient(90deg, #e0e0e0, #e0e0e0); /* 下层：长细灰线 (原 border) */
    

  background-size: 
    40px 3px, /* 红线：宽 40px，高 3px */
    100% 1px; /* 灰线：宽 100%，高 1px */
    

  background-position: 
    left bottom, 
    left bottom;
    
  background-repeat: no-repeat;
}

/* 三级标题 */
.wechat-article h3 {
  font-size: 18px;
  font-weight: 700;
  color: #2b2b2b;
  margin: 32px 0 12px;
  padding-left: 14px;
  border-left: 3px solid #c0392b;
}

/* 四级标题 */
.wechat-article h4 {
  font-size: 16px;
  font-weight: 600;
  color: #444444;
  margin: 24px 0 10px;
  font-style: italic;
}

/* 强调 */
.wechat-article strong {
  font-weight: 700;
  color: #1a1a1a;
}

.wechat-article em {
  font-style: italic;
  color: #444444;
}

/* 引用 - 拉引语/采访引言 */
.wechat-article blockquote {
  border: none;
  padding: 28px 32px;
  margin: 36px 0;
  background: #f9f5f3;
  position: relative;
  border-left: 4px solid #c0392b;
}

.wechat-article blockquote::before {
  content: '"';
  position: absolute;
  top: 8px;
  left: 14px;
  font-size: 48px;
  color: rgba(192, 57, 43, 0.2);
  font-family: Georgia, SimSun, serif;
  line-height: 1;
}

.wechat-article blockquote p {
  font-size: 17px;
  line-height: 1.85;
  color: #2b2b2b;
  font-style: italic;
  margin: 4px 0;
}

/* 列表 */
.wechat-article ul,
.wechat-article ol {
  list-style: none;
  margin: 22px 0;
  padding: 0 0 0 4px;
  background: transparent;
  border: none;
  font-size: 16px;
  line-height: 1.9;
  color: #333333;
}

.wechat-article ul li {
  padding: 5px 0 5px 22px;
  position: relative;
}

.wechat-article ul li::before {
  content: '';
  display: inline-block;
  width: 20px;
  margin-left: -20px;
  width: 8px;
  height: 8px;
  border: 2px solid #c0392b;
  border-radius: 50%;
  background: transparent;
  vertical-align: middle;
  margin-top: -2px;
  margin-right: 8px; 
}

.wechat-article ol {
  counter-reset: column-counter;
}

.wechat-article ol li {
  padding: 5px 0 5px 34px;
  position: relative;
}

.wechat-article ol li::before {
  counter-increment: column-counter;
  content: counter(column-counter);
  display: inline-block;
  width: 24px;
  margin-left: -34px;
  vertical-align: top;
  margin-top: 2px;
  text-align: center;
  font-size: 14px;
  font-weight: 900;
  color: #c0392b;
  font-family: Georgia, SimSun, serif;
}



.wechat-article li span,
.wechat-article li code,
.wechat-article li pre {
  display: inline;
}

/* 链接 */
.wechat-article a {
  color: #c0392b;
  text-decoration: none;
  border-bottom: 1px solid rgba(192, 57, 43, 0.3);
}

/* 行内代码 */
.wechat-article code {
  background: #f5f2f0;
  color: #8b3a2f;
  padding: 2px 6px;
  border-radius: 2px;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 0.88em;
}

/* 代码块 */
.wechat-article pre {
  background: #1e1e1e;
  color: #d4d4d4;
  padding: 22px 24px;
  margin: 28px 0;
  overflow-x: auto;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 13.5px;
  line-height: 1.65;
  border-top: 3px solid #c0392b;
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
  background: #c0392b;
  color: #ffffff;
  font-weight: 600;
  padding: 12px 14px;
  text-align: left;
  font-size: 13px;
  letter-spacing: 0.5px;
}

.wechat-article td {
  padding: 12px 14px;
  border-bottom: 1px solid #eeeeee;
  color: #333333;
}

.wechat-article tr:nth-child(even) {
  background: #faf8f7;
}

.wechat-article tr:last-child td {
  border-bottom: 2px solid #c0392b;
}

/* 图片 */
.wechat-article img {
  max-width: 100%;
  height: auto !important;
  display: block;
  margin: 32px auto;
  border-radius: 0;
  box-shadow: 0 2px 16px rgba(0, 0, 0, 0.08);
}

.wechat-article figcaption {
  font-size: 13px;
  color: #888888;
  text-align: center;
  margin-top: 10px;
  font-style: italic;
}

/* 分隔线 */
.wechat-article hr {
  border: none;
  height: auto;
  margin: 40px 0;
  text-align: center;
}

.wechat-article hr::before {
  content: '■ ■ ■';
  color: #c0392b;
  font-size: 6px;
  letter-spacing: 6px;
}

/* 高亮 */
.wechat-article .highlight {
  background: linear-gradient(180deg, transparent 55%, rgba(192, 57, 43, 0.12) 55%);
}

/* 响应式 */
@media (max-width: 480px) {
  .wechat-article {
    padding: 36px 20px;
  }

  .wechat-article h1 {
    font-size: 28px;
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
      defaultValue: '#c0392b',
      description: '主色调（砖红）'
    },
    {
      name: 'textColor',
      type: 'color',
      defaultValue: '#333333',
      description: '正文颜色'
    }
  ],
  defaultStyleSettings: {
    themeColor: '#c0392b',
    fontSize: 16,
    lineHeight: 2,
    textAlign: 'justify'
  }
};
