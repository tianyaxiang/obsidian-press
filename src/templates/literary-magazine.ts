import { WECHAT_BASE_CSS } from './base';
import type { WeChatTemplateDefinition } from './types';

export const literaryMagazineTemplate: WeChatTemplateDefinition = {
  id: 'wechat-literary-magazine',
  name: '文学杂志',
  description: '现代杂志排版的文学模板，适合人物特写、书评与深度评论',
  category: 'literary',
  css: WECHAT_BASE_CSS + `
/* 文学杂志模板 - Magazine Literary Template */
.wechat-article {
  font-family: "Playfair Display", "Noto Serif SC", "Source Han Serif SC", Georgia, SimSun, serif;
  background: #fefefe;
  padding: 48px 40px;
  max-width: 677px;
  margin: 0 auto;
  position: relative;
  color: #1a1a1a;
}

/* 杂志风格装饰线 */
.wechat-article::before {
  content: ' ';
  position: absolute;
  top: 0;
  left: 40px;
  right: 40px;
  height: 4px;
  background: linear-gradient(90deg, #1a1a1a 0%, #1a1a1a 30%, transparent 30%, transparent 35%, #1a1a1a 35%, #1a1a1a 65%, transparent 65%, transparent 70%, #1a1a1a 70%, #1a1a1a 100%);
}

.wechat-article::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 40px;
  right: 40px;
  height: 1px;
  background: #1a1a1a;
}

/* 段落样式 */
.wechat-article p {
  font-size: 16px;
  line-height: 2;
  margin: 20px 0;
  color: #2a2a2a;
  text-align: justify;
  letter-spacing: 0.3px;
}

/* 首字下沉效果 */
.wechat-article p.drop-cap::first-letter {
  float: left;
  font-size: 72px;
  line-height: 0.8;
  padding-right: 12px;
  padding-top: 8px;
  font-weight: 700;
  color: #1a1a1a;
  font-family: "Playfair Display", Georgia, SimSun, serif;
}

/* 一级标题 - 杂志封面风格 */
.wechat-article h1 {
  font-size: 36px;
  text-align: left;
  text-transform: uppercase;
  letter-spacing: 10px;
  margin: 0 0 32px;
  padding: 24px 0;
  color: #0a0a0a;
  font-weight: 700;
  line-height: 1.2;
  border-bottom: 3px double #1a1a1a;
  position: relative;
}

.wechat-article h1::before {
  content: 'FEATURE';
  display: block;
  font-size: 11px;
  letter-spacing: 6px;
  color: #666;
  margin-bottom: 12px;
  font-weight: 500;
}

/* 二级标题 - 章节风格 */
.wechat-article h2 {
  font-size: 24px;
  color: #1a1a1a;
  margin: 48px 0 20px;
  padding: 0 0 12px 0;
  font-weight: 600;
  letter-spacing: 3px;
  border-bottom: 1px solid #ddd;
  position: relative;
}

.wechat-article h2::before {
  content: '§';
  margin-right: 12px;
  color: #888;
  font-weight: 400;
  display: inline-block;
}

/* 三级标题 */
.wechat-article h3 {
  font-size: 20px;
  color: #1a1a1a;
  margin: 36px 0 16px;
  font-weight: 600;
  letter-spacing: 2px;
  text-transform: uppercase;
}

/* 四级标题 */
.wechat-article h4 {
  font-size: 17px;
  color: #333;
  margin: 28px 0 12px;
  font-weight: 600;
  font-style: italic;
}

/* 强调文本 */
.wechat-article strong {
  font-weight: 700;
  color: #0a0a0a;
}

.wechat-article em {
  font-style: italic;
  color: #333;
}

/* 引用块 - 杂志拉引风格 */
.wechat-article blockquote {
  border: none;
  border-top: 2px solid #1a1a1a;
  border-bottom: 2px solid #1a1a1a;
  padding: 28px 20px;
  margin: 40px 0;
  background: transparent;
  position: relative;
}

.wechat-article blockquote::before {
  content: '"';
  position: absolute;
  top: -20px;
  left: 50%;
  transform: translateX(-50%);
  font-size: 60px;
  color: #ccc;
  font-family: Georgia, SimSun, serif;
  background: #fefefe;
  padding: 0 16px;
  line-height: 1;
}

.wechat-article blockquote p {
  font-size: 20px;
  line-height: 1.7;
  text-align: center;
  font-style: italic;
  color: #1a1a1a;
  margin: 0;
  letter-spacing: 1px;
}

.wechat-article blockquote cite {
  display: block;
  text-align: right;
  margin-top: 16px;
  font-size: 14px;
  color: #666;
  font-style: normal;
  letter-spacing: 2px;
}

/* 列表样式 - 杂志编辑风格 */
.wechat-article ul,
.wechat-article ol {
  list-style: none;  /* 去掉圆点 */
  margin: 28px 0;
  padding: 20px 24px;
  background: linear-gradient(135deg, #fafafa 0%, #f5f5f5 100%);
  border: none;
  border-top: 2px solid #1a1a1a;
  border-bottom: 1px solid #ddd;
  font-size: 16px;
  line-height: 1.8;
  color: #2a2a2a;
}

.wechat-article ul li::before {
  content: '●';
  color: #1a1a1a;
  font-size: 8px;
  margin-right: 14px;
  display: inline-flex;
  vertical-align: middle;
}

/* 有序列表 - 杂志序号风格 */
.wechat-article ol {
  counter-reset: magazine-counter;
}

.wechat-article ol li::before {
  counter-increment: magazine-counter;
  content: '0' counter(magazine-counter);
  background: transparent;
  color: #1a1a1a;
  font-size: 14px;
  font-weight: 700;
  font-family: "Playfair Display", Georgia, SimSun, serif;
  letter-spacing: 1px;
  margin-right: 14px;
  display: inline-flex;
  min-width: 24px;
}

.wechat-article ol li{
}

.wechat-article li span,.wechat-article li code,.wechat-article li pre {
  display: inline; 
}

/* 图片样式 */
.wechat-article img {
  max-width: 100%;
  height: auto !important;
  display: block;
  margin: 36px auto;
}

.wechat-article figure {
  margin: 40px 0;
  position: relative;
}

.wechat-article figure img {
  margin: 0;
}

.wechat-article figcaption {
  font-size: 13px;
  color: #666;
  text-align: center;
  margin-top: 12px;
  font-style: italic;
  letter-spacing: 1px;
}

/* 链接样式 */
.wechat-article a {
  color: #1a1a1a;
  text-decoration: underline;
  text-underline-offset: 3px;
  transition: all 0.2s ease;
}

.wechat-article a:hover {
  color: #555;
}

/* 行内代码 */
.wechat-article code {
  background: #f5f5f5;
  color: #333;
  padding: 2px 8px;
  border-radius: 3px;
  font-family: "SF Mono", Monaco, Consolas, monospace;
  font-size: 0.9em;
}

/* 代码块 */
.wechat-article pre {
  background: #1a1a1a;
  color: #f5f5f5;
  padding: 24px;
  margin: 32px 0;
  overflow-x: auto;
  font-family: "SF Mono", Monaco, Consolas, monospace;
  font-size: 14px;
  line-height: 1.6;
}

.wechat-article pre code {
  background: none;
  color: inherit;
  padding: 0;
}

/* 表格样式 */
.wechat-article table {
  width: 100%;
  border-collapse: collapse;
  margin: 32px 0;
  font-size: 15px;
}

.wechat-article th {
  background: #1a1a1a;
  color: #fff;
  font-weight: 600;
  padding: 14px 16px;
  text-align: left;
  text-transform: uppercase;
  letter-spacing: 2px;
  font-size: 12px;
}

.wechat-article td {
  padding: 14px 16px;
  border-bottom: 1px solid #eee;
  color: #2a2a2a;
}

.wechat-article tr:last-child td {
  border-bottom: 2px solid #1a1a1a;
}

/* 分隔线 */
.wechat-article hr {
  border: none;
  height: auto;
  text-align: center;
  margin: 48px 0;
}

.wechat-article hr::before {
  content: '◆ ◆ ◆';
  color: #ccc;
  font-size: 10px;
  letter-spacing: 8px;
}

/* 特写卡片 */
.wechat-article .feature-card {
  display: grid;
  grid-template-columns: 1fr 200px;
  gap: 24px;
  padding: 28px;
  margin: 36px 0;
  background: #f9f9f9;
  border-left: 4px solid #1a1a1a;
}

.wechat-article .feature-card img {
  width: 100%;
  height: auto;
  margin: 0;
}

.wechat-article .feature-card-content h4 {
  margin-top: 0;
  font-size: 18px;
}

/* 拉引语 */
.wechat-article .pull-quote {
  font-size: 22px;
  line-height: 1.5;
  color: #1a1a1a;
  text-align: center;
  padding: 32px 40px;
  margin: 40px -20px;
  background: linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.02) 50%, transparent 100%);
  font-style: italic;
  letter-spacing: 2px;
  position: relative;
}

.wechat-article .pull-quote::before,
.wechat-article .pull-quote::after {
  content: '';
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  width: 60px;
  height: 2px;
  background: #1a1a1a;
}

.wechat-article .pull-quote::before {
  top: 0;
}

.wechat-article .pull-quote::after {
  bottom: 0;
}

/* 作者信息 */
.wechat-article .author-bio {
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 24px;
  margin: 40px 0;
  background: #f5f5f5;
  border-left: 3px solid #1a1a1a;
}

.wechat-article .author-bio img {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  margin: 0;
  object-fit: cover;
}

.wechat-article .author-bio-content {
  flex: 1;
}

.wechat-article .author-bio-content h5 {
  margin: 0 0 8px;
  font-size: 16px;
  font-weight: 600;
  letter-spacing: 2px;
}

.wechat-article .author-bio-content p {
  margin: 0;
  font-size: 14px;
  color: #666;
  line-height: 1.6;
}

/* 边栏注释 */
.wechat-article .sidebar-note {
  float: right;
  width: 180px;
  margin: 0 -20px 20px 24px;
  padding: 16px;
  background: #f9f9f9;
  font-size: 13px;
  line-height: 1.6;
  color: #555;
  border-top: 2px solid #1a1a1a;
}

/* 章节编号 */
.wechat-article .chapter-num {
  display: block;
  font-size: 72px;
  font-weight: 700;
  color: #eee;
  line-height: 1;
  margin-bottom: -20px;
  font-family: "Playfair Display", Georgia, SimSun, serif;
}

/* 结尾标记 */
.wechat-article .end-mark {
  text-align: center;
  margin: 48px 0 24px;
  font-size: 24px;
  color: #1a1a1a;
}

/* CTA 按钮 */
.wechat-article .cta-button {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 14px 32px;
  background: #1a1a1a;
  color: #fff;
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 3px;
  text-transform: uppercase;
  text-decoration: none;
  transition: all 0.2s ease;
}

.wechat-article .cta-button:hover {
  background: #333;
}

/* 工具类 */
.wechat-article .text-center {
  text-align: center;
}

.wechat-article .text-small {
  font-size: 14px;
  color: #666;
}

.wechat-article .text-caps {
  text-transform: uppercase;
  letter-spacing: 3px;
}

.wechat-article .highlight {
  background: linear-gradient(180deg, transparent 50%, rgba(255, 230, 0, 0.3) 50%);
}

/* 响应式调整 */
@media (max-width: 480px) {
  .wechat-article {
    padding: 36px 20px;
  }
  
  .wechat-article::before,
  .wechat-article::after {
    left: 20px;
    right: 20px;
  }
  
  .wechat-article h1 {
    font-size: 28px;
    letter-spacing: 6px;
  }
  
  .wechat-article h2 {
    font-size: 20px;
  }
  
  .wechat-article h3 {
    font-size: 18px;
  }
  
  .wechat-article p {
    font-size: 15px;
  }
  
  .wechat-article .feature-card {
    grid-template-columns: 1fr;
  }
  
  .wechat-article .sidebar-note {
    float: none;
    width: 100%;
    margin: 24px 0;
  }
  
  .wechat-article .pull-quote {
    font-size: 18px;
    padding: 24px 20px;
    margin: 32px 0;
  }
  
  .wechat-article p.drop-cap::first-letter {
    font-size: 56px;
  }
}
`,
  variables: [
    {
      name: 'primaryColor',
      type: 'color',
      defaultValue: '#1a1a1a',
      description: '主色调（黑色）'
    },
    {
      name: 'accentColor',
      type: 'color',
      defaultValue: '#666666',
      description: '辅助色（灰色）'
    },
    {
      name: 'textColor',
      type: 'color',
      defaultValue: '#2a2a2a',
      description: '正文颜色'
    },
    {
      name: 'titleColor',
      type: 'color',
      defaultValue: '#0a0a0a',
      description: '标题颜色'
    },
    {
      name: 'backgroundColor',
      type: 'color',
      defaultValue: '#fefefe',
      description: '背景颜色'
    },
    {
      name: 'borderColor',
      type: 'color',
      defaultValue: '#dddddd',
      description: '边框颜色'
    }
  ],
  defaultStyleSettings: {
    themeColor: '#0a0a0a', // H1 color
    fontSize: 16,          // p font-size
    lineHeight: 2.0,       // p line-height
    textAlign: 'justify'   // p text-align
  }
};
