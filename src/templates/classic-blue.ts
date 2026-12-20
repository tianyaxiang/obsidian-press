import { WECHAT_BASE_CSS } from './base';
import type { WeChatTemplateDefinition } from './types';

export const classicBlueTemplate: WeChatTemplateDefinition = {
  id: 'wechat-classic-blue',
  name: '经典蓝色商务',
  description: '经典蓝色商务风格，简洁大气',
  category: 'blue-series',
  css: WECHAT_BASE_CSS + `
/* Classic Blue 模板 */
.wechat-article {
  font-family: -apple-system-font, BlinkMacSystemFont, "Helvetica Neue", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei UI", "Microsoft YaHei", Arial, sans-serif;
  font-size: 16px;
  line-height: 1.8;
  color: #333;
  background-color: #fff;
}

/* 标题样式 */
.wechat-article h1 {
  margin: 30px 0 20px;
  padding-bottom: 10px;
  font-size: 22px;
  font-weight: bold;
  color: rgb(30, 136, 229);
  border-bottom: 2px solid rgb(30, 136, 229);
  text-align: center;
  line-height: 1.4;
}

.wechat-article h1 span {
  font-size: inherit;
  color: inherit;
}

.wechat-article h2 {
  margin: 40px 0 20px;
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

/* 段落样式 */
.wechat-article p {
  margin: 15px 0;
  font-size: 16px;
  line-height: 1.8;
  color: #333;
  text-align: justify;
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

/* 列表样式 */
.wechat-article ul, .wechat-article ol {
  margin: 20px 0;
  padding-left: 28px;
}

.wechat-article ul {
  list-style-type: disc;
}

.wechat-article ol {
  list-style-type: decimal;
}

.wechat-article li { 
  margin: 8px 0;
  line-height: 1.8;
  text-align: justify;
}

/* 嵌套列表样式 */
.wechat-article ul ul,
.wechat-article ol ul,
.wechat-article ul ol,
.wechat-article ol ol {
  margin: 5px 0;
  padding-left: 20px;
}

.wechat-article ul li::marker {
  color: rgb(30, 136, 229);
}

.wechat-article ol li::marker {
  color: #000;
  font-weight: bold;
}
.wechat-article li span, .wechat-article li section, .wechat-article li strong {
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
  background-color: rgb(30, 136, 229);
  color: #fff;
  font-weight: bold;
  border-color: rgb(30, 136, 229);
}

.wechat-article tr:nth-child(even) {
  background-color: rgba(30, 136, 229, 0.03);
}

/* 分割线 */
.wechat-article hr {
  margin: 40px 0;
  border: 0;
  height: 1px;
  background-image: linear-gradient(to right, rgba(30, 136, 229, 0), rgb(30, 136, 229), rgba(30, 136, 229, 0));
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
    themeColor: '',                  // Keep template colors
    fontSize: 16,                    // p font-size
    lineHeight: 1.8,                 // p line-height
    textAlign: 'justify'             // p text-align
  }
};
