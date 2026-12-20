import { WECHAT_BASE_CSS } from './base';
import type { WeChatTemplateDefinition } from './types';

export const headingRibbonTemplate: WeChatTemplateDefinition = {
  id: 'wechat-heading-ribbon',
  name: '彩带标题',
  description: '醒目的彩带式标题设计，h2 带倾斜色块背景、h3 带圆角标签，视觉层级分明，适合教程步骤与知识梳理',
  category: 'basic',
  css: WECHAT_BASE_CSS + `
.wechat-article {
  font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
  background: #ffffff;
  padding: 40px 36px;
  max-width: 677px;
  margin: 0 auto;
  color: #333333;
}

.wechat-article p {
  font-size: 15px;
  line-height: 1.85;
  margin: 14px 0;
  color: #444444;
  text-align: justify;
}

/* h1 — 大标题带底部渐变条 */
.wechat-article h1 {
  font-size: 26px;
  font-weight: 800;
  color: #1a1a1a;
  margin: 0 0 28px;
  padding: 0 0 14px;
  text-align: center;
  border: none;
  position: relative;
}

.wechat-article h1::after {
  content: ' ';
  display: block;
  width: 120px;
  height: 4px;
  background: linear-gradient(90deg, #667eea, #764ba2);
  border-radius: 2px;     /* 圆角完美保留 */
  margin: 0 auto 28px;    /* 核心：左右 auto 实现完美居中，下边距 28px 还原你原本的设计 */
}

/* h2 — 倾斜色块彩带 */
.wechat-article h2 {
  font-size: 18px;
  font-weight: 700;
  color: #ffffff;
  margin: 36px 0 18px;
  padding: 12px 20px 12px 24px; /* 记住这里的 padding-bottom 是 12px，左侧是 24px */
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 4px 4px 4px 0;
  display: block;
  line-height: 1.4;
  /* position: relative; 删掉这行 */
}

.wechat-article h2::after {
  content: ' ';
  display: block;
  width: 0;
  height: 0;
  border-style: solid;
  border-width: 8px 12px 0 0;
  border-color: #5a3d8a transparent transparent transparent;
  
  /* --- 核心魔法：文档流位移 --- */
  margin-top: 12px;     /* 1. 往下推：数值等于 h2 的 padding-bottom，让折角刚好离开紫色背景 */
  margin-left: -24px;   /* 2. 往左拉：数值等于 h2 的 padding-left 的负数，让折角紧贴最左侧边缘 */
  margin-bottom: -20px; /* 3. 往回拽：-(margin-top 12px + 自身高度 8px)，把被撑开的父元素底部拉回原位 */
  
  /* 防止微信出现幽灵空白 */
  line-height: 0;
  font-size: 0;
}

/* h3 — 圆角标签+底部虚线 */
.wechat-article h3 {
  font-size: 16px;
  font-weight: 600;
  color: #667eea;
  margin: 28px 0 14px;
  padding: 8px 16px;
  background: linear-gradient(135deg, #eef0ff 0%, #f5f0ff 100%);
  border-radius: 20px;
  display: inline-block;
  border: 1px solid #ddd8f8;
}

/* h4 — 左侧小圆点 */
.wechat-article h4 {
  font-size: 15px;
  font-weight: 600;
  color: #555;
  margin: 22px 0 10px;
  padding-left: 16px;
  position: relative;
}

.wechat-article h4::before {
  content: ' ';
  position: absolute;
  left: 0;
  top: 50%;
  transform: translateY(-50%);
  width: 8px;
  height: 8px;
  background: #764ba2;
  border-radius: 50%;
}

.wechat-article strong { font-weight: 600; color: #1a1a1a; }
.wechat-article em { font-style: italic; color: #777; }

.wechat-article blockquote {
  border: none;
  padding: 18px 22px;
  margin: 24px 0;
  background: linear-gradient(135deg, #f0edff 0%, #eef0ff 100%);
  border-radius: 10px;
  border-left: 4px solid #667eea;
}

.wechat-article blockquote p {
  font-size: 14.5px;
  line-height: 1.8;
  color: #555;
  margin: 4px 0;
}

.wechat-article ul,
.wechat-article ol {
  list-style: none;
  margin: 18px 0;
  padding: 14px 20px;
  background: #f8f7ff;
  border: none;
  border-radius: 10px;
  font-size: 15px;
  line-height: 1.85;
  color: #444;
}

.wechat-article ul li {
  padding: 4px 0 4px 22px;
}

.wechat-article ul li::before {
  content: '◆';         /* 直接输入 Unicode 菱形字符 */
  display: inline-flex;
  width: 20px;          /* 宽度与父元素的 padding-left 保持一致 */
  margin-left: -20px;   /* 负边距大法：把菱形精准拉回到左侧空白处 */
  font-size: 14px;      /* 调整菱形大小 */
  /* --- 微信支持的文字渐变魔法 --- */
  background: linear-gradient(135deg, #667eea, #764ba2);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}


.wechat-article ol { counter-reset: ribbon-c; }
.wechat-article ol li {
  padding: 4px 0 4px 30px;
  position: relative;
}

.wechat-article ol li::before {
 counter-increment: ribbon-c;
  content: counter(ribbon-c);
  
  /* --- 微信兼容排版魔法 --- */
  display: inline-block;
  width: 22px;
  height: 22px;
  margin-left: -30px;    /* 核心！向左拉 30px，刚好填入 li 留出的空白处 */
  vertical-align: top;   /* 让色块与第一行文字顶部对齐 */
  margin-top: 2px;       /* 稍微往下推一点，让它在视觉上和文字中心对齐（可根据具体字体微调） */
  margin-right: 8px;     /* 可选：确保即使排版出意外，色块右侧也有 8px 缓冲 */
  
  /* --- 替代 flex 的完美居中法 --- */
  text-align: center;    /* 左右居中 */
  line-height: 22px;     /* 上下居中：只要 line-height 等于 height，文字就绝对垂直居中！ */
  
  /* --- 视觉样式（保留你原本的设计） --- */
  font-weight: 700;
  color: #fff;
  background: linear-gradient(135deg, #667eea, #764ba2);
  font-size: 11px;
  border-radius: 6px;
}

.wechat-article li section,
.wechat-article li span,
.wechat-article li code,
.wechat-article li pre { display: inline; }

.wechat-article a {
  color: #667eea;
  text-decoration: none;
  border-bottom: 1px solid rgba(102, 126, 234, 0.3);
  font-weight: 500;
}

.wechat-article code {
  background: #f0edff;
  color: #5a4d8a;
  padding: 2px 7px;
  border-radius: 4px;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 0.87em;
}

.wechat-article pre {
  background: #1e1b2e;
  color: #d8d0f0;
  padding: 20px 22px;
  margin: 24px 0;
  overflow-x: auto;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 13px;
  line-height: 1.7;
  border-radius: 10px;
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
  border-radius: 10px;
  overflow: hidden;
  border: 1px solid #e8e4f8;
}

.wechat-article th {
  background: linear-gradient(135deg, #667eea, #764ba2);
  color: #fff;
  font-weight: 600;
  padding: 11px 14px;
  text-align: left;
  font-size: 13px;
}

.wechat-article td {
  padding: 10px 14px;
  border-bottom: 1px solid #f0edff;
  color: #444;
}

.wechat-article tr:nth-child(even) { background: #faf9ff; }
.wechat-article tr:last-child td { border-bottom: none; }

.wechat-article img {
  max-width: 100%;
  height: auto !important;
  display: block;
  margin: 24px auto;
  border-radius: 10px;
  box-shadow: 0 4px 16px rgba(102, 126, 234, 0.1);
}

.wechat-article hr {
  border: none;
  height: 1px;
  background: linear-gradient(90deg, transparent, #ddd8f8, transparent);
  margin: 32px 0;
}

.wechat-article .highlight {
  background: linear-gradient(180deg, transparent 55%, rgba(102, 126, 234, 0.15) 55%);
}

@media (max-width: 480px) {
  .wechat-article { padding: 32px 20px; }
  .wechat-article h1 { font-size: 22px; }
  .wechat-article h2 { font-size: 16px; padding: 10px 16px 10px 20px; }
}
`,
  variables: [
    { name: 'primaryColor', type: 'color', defaultValue: '#667eea', description: '主色调（靛蓝紫）' },
    { name: 'accentColor', type: 'color', defaultValue: '#764ba2', description: '强调色（深紫）' }
  ],
  defaultStyleSettings: {
    themeColor: '',
    fontSize: 15,
    lineHeight: 1.85,
    textAlign: 'justify'
  }
};
