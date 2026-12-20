import { WECHAT_BASE_CSS } from './base';
import type { WeChatTemplateDefinition } from './types';

export const aliOrangeTemplate: WeChatTemplateDefinition = {
  id: 'wechat-ali-orange',
  name: '橙色',
  description: '基于阿里橙色系的现代化微信公众号模板，适用于技术文章和产品介绍',
  css: WECHAT_BASE_CSS + `
/* 阿里橙模板 */
.wechat-article {
  font-family: "Helvetica Neue", Helvetica, Arial, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
  font-size: 16px;
  line-height: 1.75;
  color: rgb(36, 41, 46);
  background: rgb(255, 255, 255);
  overflow: hidden;
  max-width: 677px;
  margin: 0 auto;
  padding: 20px 16px;
  overflow-wrap: break-word;
}

/* 段落样式 */
.wechat-article p {
  margin: 16px 0;
  font-size: 16px;
  line-height: 2;
  color: rgb(85, 85, 85);
  text-align: justify;
}

/* 标题样式 */
.wechat-article h1 {
  font-size: 24px;
  font-weight: 600;
  color: rgb(51, 51, 51);
  margin: 2em 0 0.8em;
  padding-left: 12px;
  border-left: 3px solid rgb(255, 140, 0);
  line-height: 1.5;
}

.wechat-article h2 {
  font-size: 20px;
  font-weight: 600;
  color: rgb(51, 51, 51);
  margin: 2em 0 0.8em;
  padding-left: 12px;
  border-left: 3px solid rgb(255, 140, 0);
  line-height: 1.5;
}

.wechat-article h3 {
  font-size: 1.15em;
  font-weight: 600;
  color: rgb(51, 51, 51);
  margin: 2em 0 0.8em;
  padding-left: 12px;
  border-left: 3px solid rgb(255, 140, 0);
  line-height: 1.5;
}

.wechat-article h4 {
  font-size: 1.1em;
  font-weight: 600;
  color: rgb(51, 51, 51);
  margin: 1.8em 0 0.6em;
  padding-left: 10px;
  border-left: 2px solid rgb(255, 140, 0);
  line-height: 1.5;
}

/* 强调文本 */
.wechat-article strong {
  font-weight: 600;
  color: rgb(255, 106, 0);
}

/* 引用块样式 */
.wechat-article blockquote {
  font-style: italic;
  margin: 24px 0;
  padding: 15px 20px 15px 25px;
  background: rgb(255, 250, 245);
  border-left: 4px solid rgb(255, 106, 0);
  border-radius: 0 8px 8px 0;
  color: rgb(68, 68, 68);
}

.wechat-article blockquote p {
  margin: 0;
  font-size: 15px;
  line-height: 1.75;
}

/* 列表样式 */
.wechat-article ul,
.wechat-article ol {
  list-style: none;
  margin: 16px 0;
  padding: 10px;
  background: rgba(255, 106, 0, 0.03);
  border-radius: 8px;
  border: 1px solid rgba(255, 106, 0, 0.08);
  font-size: 16px;
  line-height: 1.75;
  color: #555555;
}

.wechat-article ul li {
  padding: 5px 0 5px 22px;
  position: relative;
}

.wechat-article ul li::before {
  content: '•';
  color: #ff6a00;
  font-size: 18px;
  display: inline-block;
  width: 20px;
  margin-left: -20px;
  vertical-align: middle;
  margin-top: -2px;
  margin-right: 8px;
}

.wechat-article ol {
  counter-reset: campus;
}

.wechat-article ol li {
  padding: 8px 0 8px 34px;
  position: relative;
}

.wechat-article ol li::before {
  counter-increment: campus;
  content: counter(campus);
  background-color: rgb(255, 106, 0);
  color: white; 
  font-size: 12px; 
  font-weight: 600;
  display: inline-block;
  width: 26px;
  height: 26px;
  margin-left: -34px;
  vertical-align: top;
  margin-top: 2px;
  margin-right: 8px;
  text-align: center;
  line-height: 26px;
  border-radius: 50%;
}
.wechat-article li span,
.wechat-article li code,
.wechat-article li pre { display: inline; }



/* 图片样式 */
.wechat-article img {
  max-width: 100%;
  width: 677px !important;
  height: auto !important;
  display: block;
  margin: 20px auto;
  border-radius: 4px;
}

.wechat-article .image-center {
  text-align: center;
  margin: 20px 0;
}

/* 链接样式 */
.wechat-article a {
  color: rgb(255, 106, 0);
  text-decoration: none;
  font-weight: 500;
}

.wechat-article a:hover {
  text-decoration: underline;
}

/* 代码样式 */
.wechat-article code {
  background: rgba(255, 106, 0, 0.1);
  color: rgb(255, 106, 0);
  padding: 2px 6px;
  border-radius: 4px;
  font-family: "SF Mono", Monaco, "Cascadia Code", "Roboto Mono", Consolas, "Courier New", monospace;
  font-size: 0.9em;
}

/* 表格样式 */
.wechat-article table {
  width: 100%;
  border-collapse: collapse;
  margin: 20px 0;
  background: white;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(255, 106, 0, 0.1);
}

.wechat-article th {
  background: rgb(255, 106, 0);
  color: white;
  font-weight: 600;
  padding: 12px;
  text-align: left;
  font-size: 15px;
}

.wechat-article td {
  padding: 12px;
  border-bottom: 1px solid #f0f0f0;
  font-size: 15px;
  color: rgb(85, 85, 85);
}

.wechat-article tr:last-child td {
  border-bottom: none;
}

.wechat-article tr:nth-child(even) {
  background-color: rgba(255, 106, 0, 0.02);
}

/* 分隔线 */
.wechat-article hr {
  border: none;
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(255, 106, 0, 0.3), transparent);
  margin: 30px 0;
}

/* 工具类 */
.wechat-article .text-center {
  text-align: center;
}

.wechat-article .text-orange {
  color: rgb(255, 106, 0);
}

.wechat-article .highlight-orange {
  color: rgb(255, 106, 0);
  font-weight: 600;
}

.wechat-article .bg-orange-light {
  background: rgba(255, 106, 0, 0.05);
  padding: 12px;
  border-radius: 6px;
  border-left: 3px solid rgb(255, 106, 0);
}

/* 响应式调整 */
@media (max-width: 480px) {
  .wechat-article {
    padding: 15px 12px;
    font-size: 15px;
  }
  
  .wechat-article h1 {
    font-size: 20px;
  }
  
  .wechat-article h2 {
    font-size: 18px;
  }
  
  .wechat-article h3 {
    font-size: 16px;
  }
  
  .wechat-article img {
    width: 100% !important;
  }
  
  .wechat-article .numbered-item,
  .wechat-article .bullet-item {
    font-size: 15px;
  }
}
`,
  variables: [
    {
      name: 'primaryColor',
      type: 'color',
      defaultValue: '#FF6A00',
      description: '主色调橙色'
    },
    {
      name: 'accentColor',
      type: 'color',
      defaultValue: 'rgb(255, 140, 0)',
      description: '强调色橙色'
    },
    {
      name: 'textColor',
      type: 'color',
      defaultValue: 'rgb(85, 85, 85)',
      description: '正文颜色'
    },
    {
      name: 'titleColor',
      type: 'color',
      defaultValue: '#333333',
      description: '标题颜色'
    },
    {
      name: 'backgroundColor',
      type: 'color',
      defaultValue: 'rgb(255, 255, 255)',
      description: '背景颜色'
    }
  ],
  defaultStyleSettings: {
    themeColor: '',        // Keep template colors
    fontSize: 16,          // p font-size
    lineHeight: 1.8,       // p line-height
    textAlign: 'justify'   // p text-align
  }
};