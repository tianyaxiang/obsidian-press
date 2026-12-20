import { WECHAT_BASE_CSS } from './base';
import type { WeChatTemplateDefinition } from './types';

export const orangeInsightTemplate: WeChatTemplateDefinition = {
  id: 'wechat-orange-insight',
  name: '橙色洞察',
  description: '活力橙色风格，适合深度分析与行业报告',
  category: 'business',
  css: WECHAT_BASE_CSS + `
/* Orange Insight 模板 */
.wechat-article {
  font-family: mp-quote, "PingFang SC", system-ui, -apple-system, BlinkMacSystemFont, "Helvetica Neue", "Hiragino Sans GB", "Microsoft YaHei UI", "Microsoft YaHei", Arial, sans-serif;
  font-size: 16px;
  line-height: 1.75;
  color: rgb(62, 62, 62);
  background-color: #fff;
  text-align: justify;
}

/* 标题样式 */
.wechat-article h1 {
  margin: 30px 0 24px;
  font-size: 22px;
  font-weight: bold;
  color: rgb(62, 62, 62);
  text-align: center;
  line-height: 1.4;
}

.wechat-article h2 {
  margin: 40px auto 20px;
  padding: 3px 10px;
  font-size: 17px;
  font-weight: bold;
  color: rgb(255, 129, 36);
  border-bottom: 5px solid rgb(255, 129, 36);
  display: table;
  line-height: 1.4;
  text-align: center;
}

.wechat-article h3 {
  margin: 30px 0 15px;
  font-size: 16px;
  font-weight: bold;
  color: rgb(62, 62, 62);
  display: flex;
  align-items: center;
  line-height: 1.4;
}

.wechat-article h3::before {
  content: '';
  display: inline-block;
  width: 18px;
  height: 18px;
  background-color: rgb(255, 129, 36);
  margin-right: 8px;
  flex-shrink: 0;
}

/* 段落样式 */
.wechat-article p {
  margin: 16px 0;
  font-size: 16px;
  line-height: 1.75;
  color: rgb(62, 62, 62);
  text-align: justify;
}

/* 链接样式 */
.wechat-article a {
  color: rgb(255, 129, 36);
  text-decoration: none;
  border-bottom: 1px solid rgba(255, 129, 36, 0.3);
}

/* 引用块样式 */
.wechat-article blockquote {
  margin: 20px 0;
  padding: 15px 20px;
  font-size: 15px;
  color: #666;
  background-color: rgba(255, 129, 36, 0.05);
  border-left: 4px solid rgb(255, 129, 36);
  border-radius: 4px;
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

/* 列表样式 */
.wechat-article ul, .wechat-article ol {
  margin: 20px 0;
  padding-left: 20px;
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
.wechat-article li span {
  display: inline; 
}

/* 表格样式 */
.wechat-article table {
  width: 100%;
  margin: 20px 0;
  border-collapse: collapse;
  font-size: 14px;
}

.wechat-article th {
  background-color: rgb(255, 129, 36);
  color: #fff;
  padding: 10px;
  font-weight: bold;
}

.wechat-article td {
  padding: 10px;
  border: 1px solid #eee;
  color: rgb(62, 62, 62);
}

.wechat-article tr:nth-child(even) {
  background-color: rgba(255, 129, 36, 0.05);
}

/* 分割线 */
.wechat-article hr {
  margin: 30px 0;
  border: 0;
  height: 1px;
  background-color: rgba(255, 129, 36, 0.3);
}
`,
  variables: [
    {
      name: 'primaryColor',
      type: 'color',
      defaultValue: 'rgb(255, 129, 36)',
      description: '主色调橙色'
    },
    {
      name: 'textColor',
      type: 'color',
      defaultValue: 'rgb(62, 62, 62)',
      description: '文字颜色'
    }
  ],
  defaultStyleSettings: {
    themeColor: '',        // Keep template colors
    fontSize: 16,          // p font-size
    lineHeight: 1.75,      // p line-height
    textAlign: 'justify'   // p text-align
  }
};
