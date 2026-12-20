import { WECHAT_BASE_CSS } from './base';
import type { WeChatTemplateDefinition } from './types';

export const pressGlobalTemplate: WeChatTemplateDefinition = {
  id: 'wechat-press-global',
  name: '环球视野',
  description: '国际大刊排版风格，深蓝庄重基调搭配金线点缀，适合国际时事、政策解读与宏观分析',
  category: 'press',
  css: WECHAT_BASE_CSS + `
.wechat-article {
  font-family: "Georgia", "Noto Serif SC", "Source Han Serif SC", "Songti SC", SimSun, serif;
  background: #f8f9fb;
  padding: 44px 38px;
  max-width: 677px;
  margin: 0 auto;
  color: #2a3040;
  position: relative;
}

/* 顶部双色装饰 */
.wechat-article::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 5px;
  background: linear-gradient(180deg, #1b2a4a 0%, #1b2a4a 60%, #c5a55a 60%, #c5a55a 100%);
}

/* 段落 */
.wechat-article p {
  font-size: 16px;
  line-height: 1.9;
  margin: 16px 0;
  color: #303848;
  text-align: justify;
  letter-spacing: 0.2px;
}

/* 一级标题 — 封面头条 */
.wechat-article h1 {
  font-size: 30px;
  font-weight: 800;
  color: #0f1a30;
  margin: 12px 0 16px;
  padding: 16px 0;
  line-height: 1.25;
  letter-spacing: -0.3px;
  border: none;
  position: relative;
}

.wechat-article h1::after {
  content: '';
  display: block;
  width: 100%;
  height: 1px;
  background: linear-gradient(90deg, #1b2a4a 0%, #1b2a4a 70%, #c5a55a 70%, #c5a55a 100%);
  margin-top: 16px;
}

/* 二级标题 */
/* 二级标题 — 微信完美兼容版 */
.wechat-article h2 {
  font-size: 22px;
  font-weight: 700;
  color: #1b2a4a;
  margin: 40px 0 16px;
  padding: 0 0 12px;
  
  /* 1. 彻底去掉原本的边框和无用的定位 */
  border: none;
  /* position: relative; 删掉 */
  
  /* 2. 用多重背景“画”出两条线 (写在前面的在最上层) */
  background-image: 
    linear-gradient(90deg, #c5a55a, #c5a55a), /* 上层短粗线：也就是你原本的 ::before */
    linear-gradient(90deg, #d8dce4, #d8dce4); /* 下层长细线：也就是你原本的 border */
    
  /* 3. 分别定义这两条线的尺寸 */
  background-size: 
    36px 3px, /* 短粗线：宽 36px，高 3px */
    100% 1px; /* 长细线：宽 100%（占满全宽），高 1px */
    
  /* 4. 让它们都乖乖贴在左下角 */
  background-position: 
    left bottom, 
    left bottom;
    
  /* 5. 防止背景像瓷砖一样平铺重复 */
  background-repeat: no-repeat;
}

/* 三级标题 */
.wechat-article h3 {
  font-size: 18px;
  font-weight: 700;
  color: #1b2a4a;
  margin: 32px 0 12px;
  padding-left: 16px;
  border-left: 3px solid #c5a55a;
}

/* 四级标题 */
.wechat-article h4 {
  font-size: 16px;
  font-weight: 600;
  color: #3a4a60;
  margin: 24px 0 10px;
}

.wechat-article strong { font-weight: 700; color: #0f1a30; }
.wechat-article em { font-style: italic; color: #4a5a70; }

/* 引用 — 分析师观点 */
.wechat-article blockquote {
  border: none;
  padding: 20px 24px;
  margin: 28px 0;
  background: #f0f2f6;
  border-left: 4px solid #1b2a4a;
  position: relative;
}

.wechat-article blockquote::before {
  content: 'ANALYSIS';
  display: block;
  font-family: -apple-system, "Helvetica Neue", "Segoe UI", "Microsoft YaHei", sans-serif;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 3px;
  color: #c5a55a;
  margin-bottom: 10px;
}

.wechat-article blockquote p {
  font-size: 15.5px;
  line-height: 1.85;
  color: #2a3040;
  margin: 4px 0;
  font-style: italic;
}

/* 列表 */
.wechat-article ul,
.wechat-article ol {
  list-style: none;
  margin: 20px 0;
  padding: 0 0 0 4px;
  background: transparent;
  border: none;
  font-size: 15.5px;
  line-height: 1.85;
  color: #303848;
}

.wechat-article ul li {
  padding: 5px 0 5px 22px;
  position: relative;
  border-bottom: 1px solid #f0f2f4;
}

.wechat-article ul li:last-child { border-bottom: none; }

.wechat-article ul li::before {
  content: '■';
  color: #c5a55a;
  font-size: 6px;
  display: inline-block;
  width: 20px;
  margin-left: -20px;
  vertical-align: middle;
  margin-top: -2px;
  margin-right: 8px; 
}

.wechat-article ol { counter-reset: global-c; }
.wechat-article ol li {
  padding: 5px 0 5px 32px;
  position: relative;
  border-bottom: 1px solid #f0f2f4;
}

.wechat-article ol li:last-child { border-bottom: none; }

.wechat-article ol li::before {
  counter-increment: global-c;
  content: counter(global-c);
  display: inline-block;
  width: 22px;
  margin-left: -32px;
  vertical-align: top;
  margin-top: 2px;
  text-align: center;
  font-size: 14px;
  font-weight: 800;
  color: #1b2a4a;
  font-family: Georgia, SimSun, serif;
}

.wechat-article li span,
.wechat-article li code,
.wechat-article li pre { display: inline; }

.wechat-article a {
  color: #1b2a4a;
  text-decoration: none;
  border-bottom: 1px solid #c5a55a;
}

.wechat-article code {
  background: #eef0f4;
  color: #2a3a50;
  padding: 2px 7px;
  border-radius: 2px;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 0.87em;
}

.wechat-article pre {
  background: #0f1a30;
  color: #c8d0e0;
  padding: 22px 24px;
  margin: 28px 0;
  overflow-x: auto;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 13px;
  line-height: 1.7;
  border-top: 3px solid #c5a55a;
}

.wechat-article pre code {
  background: none;
  color: inherit;
  padding: 0;
  border-radius: 0;
}

/* 表格 — 数据面板 */
.wechat-article table {
  width: 100%;
  border-collapse: collapse;
  margin: 28px 0;
  font-size: 14.5px;
}

.wechat-article th {
  background: #1b2a4a;
  color: #e8ecf0;
  font-weight: 600;
  padding: 12px 14px;
  text-align: left;
  font-size: 13px;
  letter-spacing: 0.5px;
}

.wechat-article td {
  padding: 12px 14px;
  border-bottom: 1px solid #e0e4ea;
  color: #2a3040;
}

.wechat-article tr:nth-child(even) { background: #f4f5f8; }
.wechat-article tr:last-child td { border-bottom: 2px solid #c5a55a; }

.wechat-article img {
  max-width: 100%;
  height: auto !important;
  display: block;
  margin: 28px auto;
  border: none;
  border-radius: 0;
  box-shadow: 0 2px 12px rgba(15, 26, 48, 0.08);
}

.wechat-article figcaption {
  font-size: 12px;
  color: #8090a0;
  text-align: center;
  margin-top: 8px;
  font-style: italic;
}

.wechat-article hr {
  border: none;
  height: 1px;
  background: linear-gradient(90deg, transparent, #c5a55a, transparent);
  margin: 36px 0;
}

.wechat-article .highlight {
  background: linear-gradient(180deg, transparent 60%, rgba(197, 165, 90, 0.15) 60%);
}

@media (max-width: 480px) {
  .wechat-article { padding: 36px 20px; }
  .wechat-article h1 { font-size: 25px; }
  .wechat-article h2 { font-size: 20px; }
  .wechat-article p { font-size: 15px; }
}
`,
  variables: [
    { name: 'primaryColor', type: 'color', defaultValue: '#1b2a4a', description: '主色调（深蓝）' },
    { name: 'accentColor', type: 'color', defaultValue: '#c5a55a', description: '强调色（金线）' },
    { name: 'backgroundColor', type: 'color', defaultValue: '#f8f9fb', description: '背景颜色' }
  ],
  defaultStyleSettings: {
    themeColor: '#1b2a4a',
    fontSize: 16,
    lineHeight: 1.9,
    textAlign: 'justify'
  }
};
