import { WECHAT_BASE_CSS } from './base';
import type { WeChatTemplateDefinition } from './types';

export const classicBluePdfTemplate: WeChatTemplateDefinition = {
  id: 'wechat-classic-blue-pdf',
  name: '经典蓝色商务PDF版',
  description: '经典蓝色商务风格，针对 PDF 导出优化',
  category: 'blue-series',
  css: WECHAT_BASE_CSS + `
/* Classic Blue PDF 模板 */
.wechat-article {
  font-family: -apple-system-font, BlinkMacSystemFont, "Helvetica Neue", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei UI", "Microsoft YaHei", Arial, sans-serif;
  font-size: 16px;
  line-height: 1.8;
  color: #333;
  background-color: #fff;
}

/* 标题样式 */
.wechat-article h1 {
  margin: 10px 0 10px;
  padding-bottom: 10px;
  font-size: 22px;
  font-weight: bold;
  color: rgb(30, 136, 229);
  text-align: center;
  line-height: 1.4;
}

.wechat-article h1 span {
  font-size: inherit;
  color: inherit;
}

.wechat-article h2 {
  margin: 15px 0 15px;
  padding: 5px 15px;
  font-size: 18px;
  font-weight: bold;
  color: #fff;
  background: linear-gradient(90deg, rgb(30, 136, 229), rgb(66, 165, 245));
  border-radius: 4px;
  display: inline-block;
  line-height: 1.4;
  box-shadow: 0 2px 4px rgba(30, 136, 229, 0.2);
}

.wechat-article h3 {
  margin: 30px 0 15px;
  padding-left: 12px;
  font-size: 17px;
  font-weight: bold;
  color: rgb(30, 136, 229);
  border-left: 5px solid rgb(30, 136, 229);
  line-height: 1.4;
}

/* h4 — 底色条 */
.wechat-article h4 {
  font-size: 16px;
  font-weight: 600;
  color: #2d8cf0;
  margin: 28px 0 14px;
  padding: 8px 14px; 
  background: #f0f7ff;
  border-radius: 6px;
  line-height: 1.5; /* 建议加上行高，让文字看起来更透气 */
}

/* h5 — 圆点标记 + 底线 */
.wechat-article h5 {
  font-size: 15px;
  font-weight: 600;
  color: #3a7bd5;
  margin: 24px 0 12px;
  padding: 0 0 6px 18px;
  position: relative;
  line-height: 1.5;
}

.wechat-article h5::before {
  content: '';
  position: absolute;
  left: 0;
  top: calc(50% - 3px);
  transform: translateY(-50%);
  width: 8px;
  height: 8px;
  background: linear-gradient(135deg, #3b82f6, #1e88e5);
  border-radius: 50%;
}

/* 段落样式 */
.wechat-article p {
  margin: 15px 0;
  font-size: 16px;
  line-height: 1.8;
  color: #333;
  text-align: justify;
  text-indent: 2em;
}

/* 链接样式 */
.wechat-article a {
  color: rgb(30, 136, 229);
  text-decoration: none;
  border-bottom: 1px solid rgba(30, 136, 229, 0.3);
  transition: border-color 0.2s;
}

.wechat-article a:hover {
  border-bottom-color: rgb(30, 136, 229);
}

/* 引用块样式 */
.wechat-article blockquote {
  margin: 20px 0;
  padding: 15px 20px;
  font-size: 15px;
  color: #555;
  background-color: rgba(30, 136, 229, 0.05);
  border-left: 4px solid rgb(30, 136, 229);
  border-radius: 0 4px 4px 0;
}

.wechat-article blockquote strong {
  color: rgb(30, 136, 229);
}

/* 图片样式 */
.wechat-article img {
  display: block;
  margin: 20px auto;
  max-width: 100%;
  border-radius: 6px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
}

.wechat-article figure {
  margin: 25px 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}

.wechat-article figcaption {
  margin-top: 10px;
  font-size: 14px;
  color: #888;
  text-align: center;
}

/* 列表 */
.wechat-article ul,
.wechat-article ol {
  list-style: none;
  margin: 20px 0;
  padding: 14px 18px;
  background: #f1f5f9;
  border: none;
  border-radius: 8px;
  font-size: 15px;
  line-height: 1.75;
  color: #374151;
}

.wechat-article ul li {
  padding: 5px 0 5px 22px;
  position: relative;
}

.wechat-article ul li::before {
  content: ' ';
  display: inline-block;
  width: 20px;
  margin-left: -20px;
  width: 8px;
  height: 8px;
  background: linear-gradient(135deg, #3b82f6, #06b6d4);
  border-radius: 2px;
  transform: rotate(45deg);
  vertical-align: middle;
  margin-top: -3px;
  margin-right: 8px; 
}

.wechat-article ol {
  counter-reset: blueprint-counter;
}

.wechat-article ol li {
  padding: 5px 0 5px 30px;
  position: relative;
}

.wechat-article ol li::before {
  counter-increment: blueprint-counter;
  content: counter(blueprint-counter);
  font-weight: 700;
  color: #fff;
  background: linear-gradient(135deg, #3b82f6, #06b6d4);
  font-family: -apple-system, "Segoe UI", "Microsoft YaHei", sans-serif;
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
  border-radius: 6px;
}

.wechat-article li span,
.wechat-article li code,
.wechat-article li pre {
  display: inline;
}

/* 代码块样式 */
.wechat-article pre {
  margin: 15px 0;
  padding: 15px;
  background: #282c34;
  color: #abb2bf;
  border-radius: 6px;
  overflow-x: auto;
  font-family: Consolas, Monaco, "Andale Mono", "Ubuntu Mono", monospace;
  font-size: 14px;
  line-height: 1.5;
}

.wechat-article code {
  padding: 2px 5px;
  background-color: rgba(30, 136, 229, 0.1);
  color: rgb(30, 136, 229);
  border-radius: 3px;
  font-family: Consolas, Monaco, monospace;
  font-size: 14px;
}

.wechat-article pre code {
  padding: 0;
  background-color: transparent;
  color: inherit;
}

/* 表格样式 */
.wechat-article table {
  width: 100%;
  margin: 20px 0;
  border-collapse: collapse;
  font-size: 14px;
  border: 1px solid #eee;
}

.wechat-article th, .wechat-article td {
  padding: 10px 15px;
  border: 1px solid #eee;
  text-align: left;
}

.wechat-article th {
  background-color: rgb(30, 136, 229) !important;
  color: #fff;
  font-weight: bold;
  text-align: center !important;
  border-color: rgb(30, 136, 229);
}

.wechat-article tr:nth-child(even) {
  background-color: rgba(30, 136, 229, 0.03);
}

/* 分隔线 */
.wechat-article hr {
  border: none;
  height: 1px;
  background: linear-gradient(90deg, transparent, #cbd5e1, transparent);
  margin: 32px 0;
}


/* PDF 打印优化 */
@media print {
  .wechat-article {
    max-width: 100%;
    padding: 0;
  }
  .wechat-article img {
    max-width: 100%;
    box-shadow: none;
  }
  .wechat-article table {
    box-shadow: none;
  }
}

`,
  variables: [
    {
      name: 'primaryColor',
      type: 'color',
      defaultValue: 'rgb(30, 136, 229)',
      description: '主色调蓝色'
    },
    {
      name: 'secondaryColor',
      type: 'color',
      defaultValue: 'rgb(66, 165, 245)',
      description: '次要色调浅蓝'
    },
    {
      name: 'textColor',
      type: 'color',
      defaultValue: '#333333',
      description: '文字颜色'
    }
  ],
  defaultStyleSettings: {
    themeColor: '',
    fontSize: 16,
    lineHeight: 1.8,
    textAlign: 'justify'
  }
};
