import { WECHAT_BASE_CSS } from './base';
import type { WeChatTemplateDefinition } from './types';

export const financeDataTemplate: WeChatTemplateDefinition = {
  id: 'wechat-finance-data',
  name: '数据研报',
  description: '量化数据分析风格，深蓝基调搭配数据图表优化排版，适合投研报告、行业数据解读与市场分析',
  category: 'finance',
  css: WECHAT_BASE_CSS + `
.wechat-article {
  font-family: -apple-system, BlinkMacSystemFont, "Helvetica Neue", "PingFang SC", "Microsoft YaHei", sans-serif;
  background: #f7f8fc;
  padding: 40px 36px;
  max-width: 677px;
  margin: 0 auto;
  color: #2d3748;
  position: relative;
}

.wechat-article::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: linear-gradient(90deg, #1e3a5f 0%, #2c5282 50%, #38b2ac 100%);
}

.wechat-article p {
  font-size: 15px;
  line-height: 1.8;
  margin: 14px 0;
  color: #2d3748;
  text-align: justify;
}

.wechat-article h1 {
  font-size: 26px;
  font-weight: 700;
  color: #1a202c;
  margin: 12px 0 8px;
  /* 如果删除了边框，为了保持原本的高度视觉，可以把 padding-bottom 稍微加大 2px */
  padding: 16px 0 14px; 
  line-height: 1.3;
  
  /* 1. 彻底去掉真实的边框 */
  border: none; 
  
  /* 2. 用多重背景同时画出两条线（写在前面的图层在最上面） */
  background-image: 
    linear-gradient(90deg, #1e3a5f, #38b2ac), /* 上层：渐变短线 */
    linear-gradient(90deg, #e2e8f0, #e2e8f0); /* 下层：纯灰色长线 */
    
  /* 3. 分别设置这两条线的尺寸 */
  background-size: 
    60px 2px,   /* 上层渐变线：宽 60px，高 2px */
    100% 2px;   /* 下层灰色线：宽 100%，高 2px */
    
  /* 4. 让它们都贴紧左下角 */
  background-position: 
    left bottom, 
    left bottom;
    
  background-repeat: no-repeat;
}

.wechat-article h1::before {
  content: 'RESEARCH REPORT';
  display: block;
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 3px;
  color: #38b2ac;
  margin-bottom: 8px;
}



.wechat-article h2 {
  font-size: 19px;
  font-weight: 600;
  color: #1e3a5f;
  margin: 36px 0 14px;
  padding: 10px 14px;
  background: linear-gradient(90deg, rgba(30, 58, 95, 0.06) 0%, transparent 100%);
  border-left: 4px solid #1e3a5f;
}

.wechat-article h3 {
  font-size: 16px;
  font-weight: 600;
  color: #2c5282;
  margin: 28px 0 10px;
}

.wechat-article h3::before {
  content: '▍';
  color: #38b2ac;
  margin-right: 4px;
  display: inline-block;
}

.wechat-article h4 {
  font-size: 14px;
  font-weight: 600;
  color: #4a5568;
  margin: 22px 0 8px;
  text-transform: uppercase;
  letter-spacing: 1.5px;
}

.wechat-article strong { font-weight: 600; color: #1a202c; }
.wechat-article em { font-style: italic; color: #718096; }

/* 引用 — 核心观点 */
.wechat-article blockquote {
  border: 1px solid #e2e8f0;
  border-left: 4px solid #38b2ac;
  padding: 16px 20px;
  margin: 24px 0;
  background: #f0faf9;
  border-radius: 0 6px 6px 0;
}

.wechat-article blockquote::before {
  content: '📊 核心观点';
  display: block;
  font-size: 11px;
  font-weight: 700;
  color: #1e3a5f;
  margin-bottom: 8px;
  letter-spacing: 1px;
}

.wechat-article blockquote p {
  font-size: 14.5px;
  line-height: 1.75;
  color: #2c5282;
  margin: 4px 0;
  font-weight: 500;
}

/* 列表 */
.wechat-article ul,
.wechat-article ol {
  list-style: none;
  margin: 18px 0;
  padding: 14px 18px;
  background: #f7fafc;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  font-size: 14.5px;
  line-height: 1.8;
  color: #2d3748;
}

.wechat-article ul li {
  padding: 5px 0 5px 22px;
  position: relative;
  border-bottom: 1px dashed #e2e8f0;
}

.wechat-article ul li:last-child { border-bottom: none; }

.wechat-article ul li::before {
  content: '▸';
  color: #38b2ac;
  font-size: 12px;
  display: inline-block;
  width: 20px;
  margin-left: -20px;
  vertical-align: middle;
  margin-top: -2px;
  margin-right: 8px; 
}

.wechat-article ol { counter-reset: fin-data; }
.wechat-article ol li {
  padding: 5px 0 5px 30px;
  position: relative;
  border-bottom: 1px dashed #e2e8f0;
}

.wechat-article ol li:last-child { border-bottom: none; }

.wechat-article ol li::before {
  counter-increment: fin-data;
  content: counter(fin-data);
  font-weight: 700;
  color: #fff;
  background: linear-gradient(135deg, #1e3a5f, #2c5282);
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
  border-radius: 4px;
}

.wechat-article li span,
.wechat-article li code,
.wechat-article li pre { display: inline; }

.wechat-article a {
  color: #2c5282;
  text-decoration: none;
  border-bottom: 1px solid rgba(44, 82, 130, 0.3);
  font-weight: 500;
}

.wechat-article code {
  background: #edf2f7;
  color: #2c5282;
  padding: 2px 7px;
  border-radius: 3px;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 0.87em;
}

.wechat-article pre {
  background: #1a202c;
  color: #e2e8f0;
  padding: 20px 22px;
  margin: 24px 0;
  overflow-x: auto;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 13px;
  line-height: 1.7;
  border-radius: 6px;
  border-top: 3px solid #38b2ac;
}

.wechat-article pre code {
  background: none;
  color: inherit;
  padding: 0;
  border-radius: 0;
}

/* 表格 — 数据核心 */
.wechat-article table {
  width: 100%;
  border-collapse: collapse;
  margin: 24px 0;
  font-size: 13.5px;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  overflow: hidden;
}

.wechat-article th {
  background: linear-gradient(135deg, #1e3a5f, #2c5282);
  color: #e2e8f0;
  font-weight: 600;
  padding: 10px 12px;
  text-align: right;
  font-size: 12px;
  letter-spacing: 0.5px;
}

.wechat-article th:first-child { text-align: left; }

.wechat-article td {
  padding: 9px 12px;
  border-bottom: 1px solid #edf2f7;
  color: #2d3748;
  text-align: right;
  font-variant-numeric: tabular-nums;
}

.wechat-article td:first-child {
  text-align: left;
  font-weight: 500;
}

.wechat-article tr:nth-child(even) { background: #f7fafc; }
.wechat-article tr:last-child td { border-bottom: none; }

.wechat-article img {
  max-width: 100%;
  height: auto !important;
  display: block;
  margin: 24px auto;
  border-radius: 6px;
  border: 1px solid #e2e8f0;
}

.wechat-article figcaption {
  font-size: 12px;
  color: #a0aec0;
  text-align: left;
  margin-top: 6px;
  font-style: italic;
}

.wechat-article hr {
  border: none;
  height: 1px;
  background: #e2e8f0;
  margin: 32px 0;
}

.wechat-article .highlight {
  background: rgba(56, 178, 172, 0.1);
  padding: 1px 4px;
  border-radius: 2px;
}

@media (max-width: 480px) {
  .wechat-article { padding: 32px 18px; }
  .wechat-article h1 { font-size: 22px; }
}
`,
  variables: [
    { name: 'primaryColor', type: 'color', defaultValue: '#1e3a5f', description: '主色调（深蓝）' },
    { name: 'accentColor', type: 'color', defaultValue: '#38b2ac', description: '强调色（青绿）' }
  ],
  defaultStyleSettings: {
    themeColor: '',
    fontSize: 15,
    lineHeight: 1.8,
    textAlign: 'justify'
  }
};
