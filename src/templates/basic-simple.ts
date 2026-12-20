import { WECHAT_BASE_CSS } from './base';
import type { WeChatTemplateDefinition } from './types';

export const basicSimpleTemplate: WeChatTemplateDefinition = {
  id: 'wechat-basic-simple',
  name: '极简主义',
  description: '极简主义风格，黑白配色，专注于内容阅读',
  category: 'basic',
  css: WECHAT_BASE_CSS + `
/* Simple Basic 模板 */
.wechat-article {
  font-family: -apple-system-font, BlinkMacSystemFont, "Helvetica Neue", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei UI", "Microsoft YaHei", Arial, sans-serif;
  font-size: 16px;
  line-height: 1.8;
  color: #2c3e50;
  background-color: #fff;
}

/* 标题样式 */
.wechat-article h1 {
  margin: 40px 0 20px;
  font-size: 24px;
  font-weight: 800;
  color: #000;
  text-align: left;
  line-height: 1.4;
  letter-spacing: -0.5px;
}

.wechat-article h2 {
  margin: 30px 0 15px;
  font-size: 20px;
  font-weight: bold;
  color: #000;
  border-bottom: 2px solid #000;
  padding-bottom: 5px;
  display: inline-block;
}

.wechat-article h3 {
  margin: 25px 0 12px;
  font-size: 18px;
  font-weight: bold;
  color: #333;
  padding-left: 10px;
  border-left: 3px solid #000;
}

/* 段落样式 */
.wechat-article p {
  margin: 16px 0;
  text-align: justify;
}

/* 链接样式 */
.wechat-article a {
  color: #000;
  text-decoration: underline;
  text-decoration-thickness: 1px;
  text-underline-offset: 2px;
}

/* 引用块样式 */
.wechat-article blockquote {
  margin: 20px 0;
  padding: 15px 20px;
  border-left: 4px solid #000;
  background-color: #f9f9f9;
  color: #555;
  font-style: italic;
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
  color: #000;
}

.wechat-article ol li::marker {
  color: #000;
  font-weight: bold;
}
.wechat-article li span {
  display: inline; 
}
`,
  variables: [
    {
      name: 'primaryColor',
      type: 'color',
      defaultValue: '#000000',
      description: '主色调'
    }
  ],
  defaultStyleSettings: {
    themeColor: '#000000', // H1 color
    fontSize: 16,          // p font-size
    lineHeight: 1.8,       // p line-height
    textAlign: 'justify'   // p text-align
  }
};
