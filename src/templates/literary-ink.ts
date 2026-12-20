import { WECHAT_BASE_CSS } from './base';
import type { WeChatTemplateDefinition } from './types';

export const literaryInkTemplate: WeChatTemplateDefinition = {
  id: 'wechat-literary-ink',
  name: '水墨文学',
  description: '水墨国风质感的文学模板，适合散文、诗歌与古典文学',
  category: 'literary',
  css: WECHAT_BASE_CSS + `
/* 水墨文学模板 - Ink Literary Template */
.wechat-article {
  font-family: "LXGW WenKai", "Noto Serif SC", "Source Han Serif SC", "Songti SC", "SimSun", serif;
  background: linear-gradient(180deg, #fafaf8 0%, #f5f5f0 50%, #f0efe8 100%);
  border-radius: 0;
  padding: 0 36px 48px 36px;
  position: relative;
  color: #2c2c2c;
  max-width: 677px;
  margin: 0 auto;
}

/* 水墨纹理背景 */
.wechat-article::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-image: 
    url('data:image/svg+xml,%3Csvg width="200" height="200" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg"%3E%3Cfilter id="noise"%3E%3CfeTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="4" stitchTiles="stitch"/%3E%3C/filter%3E%3Crect width="100%25" height="100%25" filter="url(%23noise)" opacity="0.03"/%3E%3C/svg%3E'),
    url('data:image/svg+xml,%3Csvg width="400" height="300" viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg"%3E%3Cpath d="M20 280 Q80 200 120 220 T200 180 T280 200 T360 140" stroke="rgba(60,60,60,0.06)" stroke-width="20" fill="none" stroke-linecap="round"/%3E%3Cpath d="M40 260 Q100 180 160 200 T240 160 T320 180 T380 120" stroke="rgba(60,60,60,0.04)" stroke-width="15" fill="none" stroke-linecap="round"/%3E%3Ccircle cx="350" cy="60" r="30" fill="rgba(60,60,60,0.03)"/%3E%3C/svg%3E');
  background-position: center, top right;
  background-repeat: repeat, no-repeat;
  pointer-events: none;
  z-index: 0;
}

.wechat-article > * {
  position: relative;
  z-index: 1;
}

/* 段落样式 */
.wechat-article p {
  color: #3a3a3a;
  font-size: 17px;
  line-height: 2.2;
  margin: 20px 0;
  text-align: justify;
  letter-spacing: 0.5px;
}

/* 首段无上边距 - 使用 class */
.wechat-article .first-paragraph {
  margin-top: 0;
}

/* 一级标题 - 卷首风格 */
.wechat-article h1 {
  font-size: 28px;
  text-align: center;
  color: #1a1a1a;
  margin: 0 0 40px;
  padding: 24px 0;
  letter-spacing: 8px;
  font-weight: 600;
  position: relative;
  border: none;
}

.wechat-article h1::before {
  content: '◆';
  display: block;
  font-size: 12px;
  letter-spacing: 20px;
  color: rgba(80, 60, 40, 0.4);
  margin-bottom: 16px;
}

.wechat-article h1::after {
  content: '';
  display: block;
  width: 120px;
  height: 2px;
  background: linear-gradient(90deg, transparent, rgba(80, 60, 40, 0.5), transparent);
  margin: 20px auto 0;
}

/* 二级标题 - 章节风格 */
.wechat-article h2 {
  font-size: 22px;
  color: #2a2a2a;
  margin: 48px 0 24px;
  padding: 12px 0 12px 20px;
  letter-spacing: 4px;
  font-weight: 600;
  position: relative;
  border-left: none;
  background: linear-gradient(90deg, rgba(80, 60, 40, 0.08) 0%, transparent 100%);
}

.wechat-article h2::before {
  content: '〔';
  font-size: 20px;
  color: rgba(80, 60, 40, 0.5);
  margin-right: 8px;
  display: inline-block;
}

.wechat-article h2::after {
  content: '〕';
  font-size: 20px;
  color: rgba(80, 60, 40, 0.5);
  margin-left: 8px;
  display: inline-block;
}

/* 三级标题 */
.wechat-article h3 {
  font-size: 18px;
  color: #333;
  margin: 32px 0 16px;
  padding-left: 16px;
  letter-spacing: 2px;
  font-weight: 600;
  position: relative;
}

.wechat-article h3::before {
  content: '●';
  position: absolute;
  left: 0;
  color: rgba(80, 60, 40, 0.4);
  font-size: 8px;
  top: 50%;
  transform: translateY(-50%);
  display: inline-block;
}

/* 四级标题 */
.wechat-article h4 {
  font-size: 17px;
  color: #444;
  margin: 24px 0 12px;
  letter-spacing: 1px;
  font-weight: 600;
}

.wechat-article h4::before {
  content: '—';
  color: rgba(80, 60, 40, 0.4);
  margin-right: 8px;
}

/* 强调文本 */
.wechat-article strong {
  font-weight: 600;
  color: #8b4513;
}

.wechat-article em {
  font-style: italic;
  color: #5a4a3a;
}

/* 引用块 - 古籍批注风格 */
.wechat-article blockquote {
  background: linear-gradient(135deg, rgba(245, 240, 230, 0.9) 0%, rgba(240, 235, 220, 0.8) 100%);
  border: none;
  padding: 24px 28px;
  margin: 32px 0;
  font-style: normal;
  color: #4a4a4a;
  position: relative;
  box-shadow: 2px 2px 8px rgba(0, 0, 0, 0.05);
}

.wechat-article blockquote::before {
  content: '「';
  position: absolute;
  top: 8px;
  left: 10px;
  font-size: 28px;
  color: rgba(139, 69, 19, 0.3);
  font-family: "Noto Serif SC", SimSun, serif;
}

.wechat-article blockquote::after {
  content: '」';
  position: absolute;
  bottom: 8px;
  right: 10px;
  font-size: 28px;
  color: rgba(139, 69, 19, 0.3);
  font-family: "Noto Serif SC", SimSun, serif;
}

.wechat-article blockquote p {
  text-indent: 0;
  margin: 0;
  font-size: 16px;
  line-height: 2;
  color: #4a4a4a;
}

/* 无序列表 */
.wechat-article ul,
.wechat-article ol {
  list-style: none;  /* 去掉圆点 */
  margin: 24px 0;
  padding: 16px 20px;
  background: rgba(250, 248, 245, 0.8);
  border-radius: 0;
  border: 1px solid rgba(139, 69, 19, 0.1);
  border-left: 3px solid rgba(139, 69, 19, 0.3);
  font-size: 16px;
  line-height: 1.9;
  color: #3a3a3a;
}

.wechat-article ul li::before {
  content: '◆';
  color: rgba(139, 69, 19, 0.6);
  font-size: 10px;
  margin-right: 12px;
  display: inline-flex;
}

/* 有序列表 - 水墨风格圆形数字 */
.wechat-article ol {
  counter-reset: ink-counter;
}

.wechat-article ol li::before {
  counter-increment: ink-counter;
  content: counter(ink-counter);
  background: linear-gradient(135deg, rgba(139, 69, 19, 0.8) 0%, rgba(90, 50, 20, 0.9) 100%);
  color: #f5f0e8;
  font-size: 12px;
  font-weight: 500;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin-top: 4px;
  margin-right: 12px;
  box-shadow: 1px 1px 3px rgba(0, 0, 0, 0.1);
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
  margin: 32px auto;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  border: 8px solid #fff;
  outline: 1px solid rgba(139, 69, 19, 0.1);
}

/* 链接样式 */
.wechat-article a {
  color: #8b4513;
  text-decoration: none;
  border-bottom: 1px dashed rgba(139, 69, 19, 0.4);
  transition: all 0.2s ease;
}

.wechat-article a:hover {
  color: #a0522d;
  border-bottom-style: solid;
}


/* 表格样式 */
.wechat-article table {
  width: 100%;
  border-collapse: collapse;
  margin: 28px 0;
  background: #faf9f6;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);
}

.wechat-article th {
  background: linear-gradient(180deg, #4a3f35 0%, #3a3025 100%);
  color: #f5f0e8;
  font-weight: 500;
  padding: 14px 16px;
  text-align: left;
  font-size: 15px;
  letter-spacing: 2px;
}

.wechat-article td {
  padding: 14px 16px;
  border-bottom: 1px solid rgba(139, 69, 19, 0.1);
  font-size: 15px;
  color: #3a3a3a;
}

.wechat-article tr:last-child td {
  border-bottom: none;
}

.wechat-article tr:nth-child(even) {
  background-color: rgba(139, 69, 19, 0.03);
}

/* 分隔线 - 水墨晕染效果 */
.wechat-article hr {
  border: none;
  height: 20px;
  background: url('data:image/svg+xml,%3Csvg width="200" height="20" viewBox="0 0 200 20" xmlns="http://www.w3.org/2000/svg"%3E%3Cpath d="M0 10 Q50 5 100 10 T200 10" stroke="rgba(80,60,40,0.3)" stroke-width="2" fill="none"/%3E%3Ccircle cx="100" cy="10" r="3" fill="rgba(80,60,40,0.4)"/%3E%3C/svg%3E') no-repeat center;
  margin: 40px 0;
}

/* 诗词专用样式 */
.wechat-article .poem {
  text-align: center;
  margin: 36px 0;
  padding: 24px;
  background: rgba(250, 248, 245, 0.6);
  border-top: 1px solid rgba(139, 69, 19, 0.15);
  border-bottom: 1px solid rgba(139, 69, 19, 0.15);
}

.wechat-article .poem p {
  text-indent: 0;
  line-height: 2.5;
  letter-spacing: 4px;
  margin: 8px 0;
}

/* 印章效果 */
.wechat-article .seal {
  display: inline-block;
  padding: 10px 14px;
  border: 2px solid rgba(180, 50, 50, 0.7);
  color: rgba(180, 50, 50, 0.85);
  font-size: 14px;
  letter-spacing: 4px;
  border-radius: 4px;
  margin: 16px 0;
  font-weight: 500;
  background: rgba(255, 250, 245, 0.5);
  box-shadow: 1px 1px 3px rgba(180, 50, 50, 0.1);
}

/* 落款样式 */
.wechat-article .signature {
  text-align: right;
  margin-top: 48px;
  padding-top: 24px;
  border-top: 1px dashed rgba(139, 69, 19, 0.2);
  color: #5a5a5a;
  font-size: 15px;
  letter-spacing: 2px;
}

/* 注释/批注 */
.wechat-article .note {
  font-size: 14px;
  color: #777;
  padding: 12px 16px;
  background: rgba(139, 69, 19, 0.05);
  border-left: 2px solid rgba(139, 69, 19, 0.3);
  margin: 20px 0;
}

/* 工具类 */
.wechat-article .text-center {
  text-align: center;
  text-indent: 0;
}

.wechat-article .text-right {
  text-align: right;
  text-indent: 0;
}

.wechat-article .no-indent {
  text-indent: 0;
}


/* 响应式调整 */
@media (max-width: 480px) {
  .wechat-article {
    padding: 32px 20px;
  }
  
  .wechat-article h1 {
    font-size: 24px;
    letter-spacing: 4px;
  }
  
  .wechat-article h2 {
    font-size: 20px;
  }
  
  .wechat-article h3 {
    font-size: 17px;
  }
  
  .wechat-article p {
    font-size: 16px;
  }
  
  .wechat-article img {
    border-width: 4px;
  }
}
`,
  variables: [
    {
      name: 'primaryColor',
      type: 'color',
      defaultValue: 'rgba(139, 69, 19, 1)',
      description: '主色调（赭石色）'
    },
    {
      name: 'accentColor',
      type: 'color',
      defaultValue: 'rgba(180, 50, 50, 0.85)',
      description: '强调色（印章红）'
    },
    {
      name: 'textColor',
      type: 'color',
      defaultValue: '#3a3a3a',
      description: '正文颜色'
    },
    {
      name: 'titleColor',
      type: 'color',
      defaultValue: '#1a1a1a',
      description: '标题颜色'
    },
    {
      name: 'backgroundColor',
      type: 'color',
      defaultValue: '#fafaf8',
      description: '背景颜色（宣纸色）'
    },
    {
      name: 'borderColor',
      type: 'color',
      defaultValue: 'rgba(80, 60, 40, 0.3)',
      description: '边框/装饰色'
    }
  ],
  defaultStyleSettings: {
    themeColor: '#1a1a1a', // H1 color
    fontSize: 17,         // p font-size
    lineHeight: 2.2,      // p line-height
    textAlign: 'justify'  // p text-align
  }
};
