import { WECHAT_BASE_CSS } from './base';
import type { WeChatTemplateDefinition } from './types';

export const headingBracketTemplate: WeChatTemplateDefinition = {
  id: 'wechat-heading-bracket',
  name: '方括号标题',
  description: '个性方括号标题装饰，h2 左右方括号环绕、h3 带编号序号，结构感强烈，适合课程大纲与清单类文章',
  category: 'basic',
  css: WECHAT_BASE_CSS + `
.wechat-article {
  font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
  background: #fafbfc;
  padding: 40px 36px;
  max-width: 677px;
  margin: 0 auto;
  color: #333333;
  counter-reset: h3-counter;
}

.wechat-article p {
  font-size: 15px;
  line-height: 1.85;
  margin: 14px 0;
  color: #444444;
  text-align: justify;
}

/* h1 — 居中大标题+上下双线 */
.wechat-article h1 {
  font-size: 26px;
  font-weight: 700;
  color: #1a1a1a;
  margin: 0 0 28px;
  padding: 20px 0;
  text-align: center;
  letter-spacing: 2px;
  border-top: 2px solid #2d8cf0;
  border-bottom: 2px solid #2d8cf0;
  border-left: none;
  border-right: none;
  position: relative;
}

/* h2 — 方括号环绕 */
.wechat-article h2 {
  font-size: 18px;
  font-weight: 700;
  color: #2d8cf0;
  margin: 36px 0 16px;
  padding: 10px 0;
  text-align: center;
  border: none;
  position: relative;
}

.wechat-article h2::before {
  content: '【';
  color: #2d8cf0;
  font-weight: 400;
  margin-right: 4px;
  display: inline; 
}

.wechat-article h2::after {
  content: '】';
  color: #2d8cf0;
  font-weight: 400;
  margin-left: 4px;
  display: inline; 
}

/* h3 — 编号圆标+底色条 */
.wechat-article h3 {
  font-size: 16px;
  font-weight: 600;
  color: #333;
  margin: 28px 0 14px;
  padding: 8px 14px; 
  background: #f0f7ff;
  border-radius: 6px;
  line-height: 1.5; /* 建议加上行高，让文字看起来更透气 */
}

/* 这里的 ::before 会被你的工具转换为真实标签 */
.wechat-article h3::before {
  counter-increment: h3-counter;
  content: counter(h3-counter, decimal-leading-zero);
  

  /* --- 尺寸和外观（清理了重复写的宽高） --- */
  width: 24px;
  height: 24px;
  background: #2d8cf0;
  color: #fff;
  font-size: 13px;
  font-weight: 800;
  border-radius: 6px;

  /* --- 微信最稳的内部居中方式 --- */
  display: inline-block; 
  text-align: center;    
  line-height: 24px;     

  /* --- 🚀 核心修改 3：替代原先 left 和 top 的外部对齐方式 --- */
  margin-right: 8px;      /* 替代原本的 left，把它和右边的文字推开 8px 的距离 */
  vertical-align: middle; /* 替代原本的 top: 50%，让数字块和右侧的文字整体垂直居中 */
  margin-top: -2px;       /* 微调魔法：因为不同字体基线不同，往上提 2px 通常能让视觉中心完美对齐 */
}

/* h4 — 虚线前缀 */
.wechat-article h4 {
  font-size: 15px;
  font-weight: 600;
  color: #555;
  margin: 22px 0 10px;
}

.wechat-article h4::before {
  content: '--- ';
  color: #2d8cf0;
  font-weight: 400;
  letter-spacing: -1px;
  display: inline; 
}

.wechat-article strong { font-weight: 600; color: #1a1a1a; }
.wechat-article em { font-style: italic; color: #777; }

.wechat-article blockquote {
  border: none;
  padding: 16px 20px;
  margin: 24px 0;
  background: #f0f7ff;
  border-left: 4px solid #2d8cf0;
  border-radius: 0 8px 8px 0;
}

.wechat-article blockquote p {
  font-size: 14.5px;
  line-height: 1.8;
  color: #4a6a8a;
  margin: 4px 0;
}

.wechat-article ul,
.wechat-article ol {
  list-style: none;
  margin: 18px 0;
  padding: 14px 20px;
  background: #f8fafc;
  border: 1px solid #e8f0f8;
  border-radius: 8px;
  font-size: 15px;
  line-height: 1.85;
  color: #444;
}

/* 去掉微信自带的列表圆点，给排版打好基础 */
.wechat-article ul {
  list-style: none;
  padding-left: 0;
}

.wechat-article ul li {
  padding: 4px 0 4px 22px; /* 保留原本的内边距，给图标留出 22px 的“停车位” */
  line-height: 1.6;
}

.wechat-article ul li::before {
  content: '▪';
  color: #2d8cf0;
  font-size: 10px;
  
  /* --- 微信安全排版 --- */
  display: inline-block;
  width: 18px;          /* 22px的空间，我们占18px */
  margin-left: 8px;   /* 往左拉 18px。因为一共只有22px空位，拉18px后，距离最左边刚好剩下 4px，完美等效于原来的 left: 4px！ */
  
  vertical-align: middle; /* 垂直居中对齐 */
  margin-top: -2px;       /* 视觉微调：如果发现方块偏下，可以调节这个数值 */
  
}
  .wechat-article ol { 
  counter-reset: bracket-c; 
  list-style: none; /* 隐藏系统自带的 1. 2. 3. */
  padding-left: 0;
}

.wechat-article ol li {
  padding: 4px 0 4px 30px;
  position: relative;
}
.wechat-article ol li section{
  padding: 4px 0 4px 30px; /* 左侧留出 30px 的安全区 */
  line-height: 1.6;
}

.wechat-article ol li::before {
  counter-increment: bracket-c;
  content: counter(bracket-c);
  
  font-weight: 700;
  color: #fff;
  background: #2d8cf0;
  font-size: 11px;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  
  display: inline-block;
  margin-left: -10px;   /* 完美等效于 left: 0。由于父元素左侧有30px空位，往回拉30px刚好贴住最左边缘 */
  margin-right: 8px;    /* 保证数字和右侧文字的安全距离 */
  
  text-align: center;     /* 水平居中 */
  line-height: 22px;      /* 垂直居中（行高等于高度） */
  vertical-align: middle; /* 让整个圆圈和右侧文字整体居中对齐 */
  
}
.wechat-article li section,
.wechat-article li span,
.wechat-article li code,
.wechat-article li pre { display: inline; }

.wechat-article a {
  color: #2d8cf0;
  text-decoration: none;
  border-bottom: 1px solid rgba(45, 140, 240, 0.3);
  font-weight: 500;
}

.wechat-article code {
  background: #f0f7ff;
  color: #2868b0;
  padding: 2px 7px;
  border-radius: 4px;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 0.87em;
}

.wechat-article pre {
  background: #1a2536;
  color: #c8d8e8;
  padding: 20px 22px;
  margin: 24px 0;
  overflow-x: auto;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 13px;
  line-height: 1.7;
  border-radius: 8px;
}

.wechat-article pre code {
  background: none;
  color: inherit;
  padding: 0;
  border-radius: 0;
}

.wechat-article table {
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
  margin: 24px 0;
  font-size: 14px;
  border-radius: 8px;
  overflow: hidden;
  border: 1px solid #d8e8f8;
}

.wechat-article th {
  background: #2d8cf0;
  color: #fff;
  font-weight: 600;
  padding: 11px 14px;
  text-align: left;
  font-size: 13px;
}

.wechat-article td {
  padding: 10px 14px;
  border-bottom: 1px solid #e8f0f8;
  color: #444;
}

.wechat-article tr:nth-child(even) { background: #f8fafc; }
.wechat-article tr:last-child td { border-bottom: none; }

.wechat-article img {
  max-width: 100%;
  height: auto !important;
  display: block;
  margin: 24px auto;
  border-radius: 8px;
  border: 1px solid #e8f0f8;
}

.wechat-article hr {
  border: none;
  height: 2px;
  background: #e8f0f8;
  margin: 32px 0;
}

.wechat-article .highlight {
  background: rgba(45, 140, 240, 0.08);
  padding: 1px 4px;
  border-radius: 3px;
}

@media (max-width: 480px) {
  .wechat-article { padding: 32px 20px; }
  .wechat-article h1 { font-size: 22px; }
}
`,
  variables: [
    { name: 'primaryColor', type: 'color', defaultValue: '#2d8cf0', description: '主色调（天蓝）' }
  ],
  defaultStyleSettings: {
    themeColor: '#2d8cf0',
    fontSize: 15,
    lineHeight: 1.85,
    textAlign: 'justify'
  }
};
