import { WECHAT_BASE_CSS } from './base';
import type { WeChatTemplateDefinition } from './types';

export const businessProTemplate: WeChatTemplateDefinition = {
  id: 'wechat-business-pro',
  name: '商务风',
  description: '高端商务风格，金蓝配色，稳重专业',
  category: 'business',
  css: WECHAT_BASE_CSS + `
/* Professional Business 模板 */
.wechat-article {
  font-family: "Optima", "Microsoft YaHei", sans-serif;
  font-size: 16px;
  line-height: 1.8;
  color: #333;
  background-color: #fff;
}

/* 标题样式 */
.wechat-article h1 {
  margin: 40px 0 30px;
  font-size: 24px;
  font-weight: bold;
  color: #1a237e;
  text-align: center;
  border-top: 2px solid #c5a96f;
  border-bottom: 2px solid #c5a96f;
  padding: 15px 0;
}

.wechat-article h2 {
  margin: 35px 0 20px;
  font-size: 19px;
  font-weight: bold;
  color: #fff;
  background: #1a237e;
  padding: 8px 15px;
  border-left: 5px solid #c5a96f;
  display: inline-block;
}

.wechat-article h3 {
  margin: 25px 0 15px;
  font-size: 17px;
  font-weight: bold;
  color: #1a237e;
  padding-left: 10px;
  border-left: 3px solid #c5a96f;
}

/* 段落样式 */
.wechat-article p {
  margin: 16px 0;
  text-align: justify;
}

/* 链接样式 */
.wechat-article a {
  color: #1a237e;
  text-decoration: none;
  border-bottom: 1px solid #c5a96f;
}

/* 引用块样式 */
.wechat-article blockquote {
  margin: 25px 0;
  padding: 20px;
  border: 1px solid #c5a96f;
  background-color: rgba(197, 169, 111, 0.05);
  color: #555;
  position: relative;
}

.wechat-article blockquote::before {
  content: '"';
  font-size: 40px;
  color: #c5a96f;
  position: absolute;
  top: -10px;
  left: 10px;
  font-family: serif;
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
      defaultValue: '#1a237e',
      description: '主色调深蓝'
    },
    {
      name: 'accentColor',
      type: 'color',
      defaultValue: '#c5a96f',
      description: '强调色金色'
    }
  ],
  defaultStyleSettings: {
    themeColor: '',        // Keep template colors
    fontSize: 16,          // p font-size
    lineHeight: 1.8,       // p line-height
    textAlign: 'justify'   // p text-align
  }
};
