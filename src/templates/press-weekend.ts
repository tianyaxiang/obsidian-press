import { WECHAT_BASE_CSS } from './base';
import type { WeChatTemplateDefinition } from './types';

export const pressWeekendTemplate: WeChatTemplateDefinition = {
  id: 'wechat-press-weekend',
  name: '周末副刊',
  description: '优雅文化版面风格，墨绿色调搭配衬线字体，适合书评影评、文化观察与艺术鉴赏',
  category: 'press',
  css: WECHAT_BASE_CSS + `
.wechat-article {
  font-family: "Georgia", "Noto Serif SC", "Source Han Serif SC", "Songti SC", SimSun, serif;
  background: #fafdf8;
  padding: 48px 40px;
  max-width: 677px;
  margin: 0 auto;
  color: #2d3b2d;
  position: relative;
}

/* 顶部文化版装饰 */
.wechat-article::before {
  content: '';
  position: absolute;
  top: 0;
  left: 40px;
  right: 40px;
  height: 1px;
  background: #2d5a3d;
}

.wechat-article::after {
  content: '';
  position: absolute;
  top: 4px;
  left: 40px;
  right: 40px;
  height: 1px;
  background: #2d5a3d;
}

/* 段落 */
.wechat-article p {
  font-size: 16px;
  line-height: 2;
  margin: 18px 0;
  color: #2d3b2d;
  text-align: justify;
  text-indent: 2em;
  letter-spacing: 0.3px;
}

/* 一级标题 — 副刊题名 */
.wechat-article h1 {
  font-size: 30px;
  font-weight: 700;
  color: #1a3020;
  margin: 16px 0 20px;
  padding: 20px 0 16px;
  line-height: 1.3;
  text-align: center;
  letter-spacing: 2px;
  border: none;
  position: relative;
}

.wechat-article h1::before {
  content: 'WEEKEND SUPPLEMENT';
  display: block;
  font-family: -apple-system, "Helvetica Neue", "Segoe UI", "Microsoft YaHei", sans-serif;
  font-size: 10px;
  font-weight: 500;
  letter-spacing: 5px;
  color: #6a8a6a;
  margin-bottom: 12px;
}

.wechat-article h1::after {
  content: ' ';
  display: block;
  width: 80px;
  height: 1px;
  background: #2d5a3d;
  margin: 16px auto 0;
}

/* 二级标题 — 微信完美兼容版 (森系双线) */
.wechat-article h2 {
  /* --- 保留原有的精美排版 --- */
  font-size: 21px;
  font-weight: 600;
  color: #1a3020;
  margin: 44px 0 16px;
  padding: 0 0 12px;
  letter-spacing: 1px;
  
  /* 1. 扫地出门：删掉无用的绝对定位和原有边框 */
  border: none;
  /* position: relative; 删掉这行 */
  
  /* 2. 多重背景魔法：同时渲染长短两条线 */
  background-image: 
    linear-gradient(90deg, #2d5a3d, #2d5a3d), /* 上层：短粗的深绿线 (原 ::after) */
    linear-gradient(90deg, #c8d8c8, #c8d8c8); /* 下层：长细的浅绿线 (原 border) */
    
  /* 3. 尺寸控制：完美还原你原本设计的宽高 */
  background-size: 
    48px 2px, /* 深绿线：宽度 48px，高度 2px */
    100% 1px; /* 浅绿线：宽度 100%，高度 1px */
    
  /* 4. 底部对齐：让两根线在左下角严丝合缝 */
  background-position: 
    left bottom, 
    left bottom;
    
  background-repeat: no-repeat;
}
/* 三级标题 */
.wechat-article h3 {
  font-size: 18px;
  font-weight: 600;
  color: #2d5a3d;
  margin: 32px 0 12px;
  font-style: italic;
}

/* 四级标题 */
.wechat-article h4 {
  font-size: 16px;
  font-weight: 600;
  color: #4a6a4a;
  margin: 24px 0 10px;
}

.wechat-article strong { font-weight: 700; color: #1a3020; }
.wechat-article em { font-style: italic; color: #4a6a4a; }

/* 引用 — 名句/书摘 */
.wechat-article blockquote {
  border: none;
  border-top: 1px solid #c8d8c8;
  border-bottom: 1px solid #c8d8c8;
  padding: 0 24px 28px 24px;
  margin: 36px 0;
  background: transparent;
}

.wechat-article blockquote::before {
  content: '❝';
  display: block;
  width: 56px;
  margin: -14px auto 16px auto;
  text-align: center;
  font-size: 28px;
  color: #6a8a6a;
  background: #fafdf8;
  line-height: 1;
}

.wechat-article blockquote p {
  font-size: 17px;
  line-height: 1.9;
  color: #2d3b2d;
  text-align: center;
  text-indent: 0;
  font-style: italic;
  margin: 4px 0;
  letter-spacing: 0.5px;
}

/* 列表 */
.wechat-article ul,
.wechat-article ol {
  list-style: none;
  margin: 22px 0;
  padding: 16px 24px;
  background: rgba(45, 90, 61, 0.03);
  border: none;
  border-left: 2px solid #a0c0a0;
  font-size: 15.5px;
  line-height: 1.9;
  color: #2d3b2d;
}

.wechat-article ul li {
  padding: 4px 0 4px 22px;
  position: relative;
}

.wechat-article ul li::before {
  content: '—';
  color: #6a8a6a;
  font-size: 14px;
  display: inline-block;
  width: 20px;
  margin-left: -20px;
  vertical-align: middle;
  margin-top: -2px;
  margin-right: 8px; 
}

.wechat-article ol { counter-reset: weekend-c; }
.wechat-article ol li {
  padding: 4px 0 4px 30px;
  position: relative;
}

.wechat-article ol li::before {
  counter-increment: weekend-c;
  content: counter(weekend-c);
  display: inline-block;
  width: 22px;
  margin-left: -30px;
  vertical-align: top;
  margin-top: 2px;
  text-align: center;
  font-size: 14px;
  font-weight: 600;
  color: #2d5a3d;
  font-family: Georgia, SimSun, serif;
  font-style: italic;
}

.wechat-article li span,
.wechat-article li code,
.wechat-article li pre { display: inline; }

.wechat-article a {
  color: #2d5a3d;
  text-decoration: none;
  border-bottom: 1px solid #a0c0a0;
}

.wechat-article code {
  background: #eef4ee;
  color: #2d5a3d;
  padding: 2px 6px;
  border-radius: 2px;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 0.87em;
}

.wechat-article pre {
  background: #1a2a1e;
  color: #c8dcc8;
  padding: 22px 24px;
  margin: 28px 0;
  overflow-x: auto;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 13px;
  line-height: 1.7;
  border-left: 3px solid #2d5a3d;
}

.wechat-article pre code {
  background: none;
  color: inherit;
  padding: 0;
  border-radius: 0;
}

.wechat-article table {
  width: 100%;
  border-collapse: collapse;
  margin: 28px 0;
  font-size: 14.5px;
}

.wechat-article th {
  background: #2d5a3d;
  color: #f0f8f0;
  font-weight: 600;
  padding: 12px 14px;
  text-align: left;
  font-size: 13px;
  letter-spacing: 1px;
}

.wechat-article td {
  padding: 12px 14px;
  border-bottom: 1px solid #d8e4d8;
  color: #2d3b2d;
}

.wechat-article tr:nth-child(even) { background: rgba(45, 90, 61, 0.03); }
.wechat-article tr:last-child td { border-bottom: 2px solid #2d5a3d; }

.wechat-article img {
  max-width: 100%;
  height: auto !important;
  display: block;
  margin: 32px auto;
  border: none;
  border-radius: 0;
  box-shadow: none;
}

.wechat-article figcaption {
  font-size: 13px;
  color: #6a8a6a;
  text-align: center;
  margin-top: 10px;
  font-style: italic;
  letter-spacing: 0.5px;
}

.wechat-article hr {
  border: none;
  height: auto;
  margin: 40px 0;
  text-align: center;
}

.wechat-article hr::before {
  content: '§';
  color: #a0c0a0;
  font-size: 16px;
}

.wechat-article .highlight {
  background: linear-gradient(180deg, transparent 60%, rgba(45, 90, 61, 0.1) 60%);
}

@media (max-width: 480px) {
  .wechat-article { padding: 36px 22px; }
  .wechat-article::before, .wechat-article::after { left: 22px; right: 22px; }
  .wechat-article h1 { font-size: 25px; }
  .wechat-article h2 { font-size: 19px; }
  .wechat-article p { font-size: 15px; }
}
`,
  variables: [
    { name: 'primaryColor', type: 'color', defaultValue: '#2d5a3d', description: '主色调（墨绿）' },
    { name: 'accentColor', type: 'color', defaultValue: '#6a8a6a', description: '辅助色（灰绿）' },
    { name: 'backgroundColor', type: 'color', defaultValue: '#fafdf8', description: '背景颜色' }
  ],
  defaultStyleSettings: {
    themeColor: '#2d5a3d',
    fontSize: 16,
    lineHeight: 2,
    textAlign: 'justify'
  }
};
