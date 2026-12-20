import { WECHAT_BASE_CSS } from './base';
import type { WeChatTemplateDefinition } from './types';

export const literaryClassicTemplate: WeChatTemplateDefinition = {
  id: 'wechat-literary-classic',
  name: 'Classic Literary',
  description: '经典文学风格，衬线字体，纸质质感',
  category: 'literary',
  css: WECHAT_BASE_CSS + `
/* Classic Literary 模板 */
.wechat-article {
  font-family: "Songti SC", "SimSun", "STSong", "Times New Roman", serif;
  font-size: 17px;
  line-height: 1.9;
  color: #4a4a4a;
  background-color: #fdfbf7;
}

/* 标题样式 */
.wechat-article h1 {
  margin: 50px 0 30px;
  font-size: 26px;
  font-weight: normal;
  color: #8b4513;
  text-align: center;
  writing-mode: horizontal-tb;
  letter-spacing: 2px;
}

.wechat-article h1::after {
  content: "✦";
  display: block;
  margin-top: 10px;
  font-size: 14px;
  color: #d2b48c;
}

.wechat-article h2 {
  margin: 40px 0 20px;
  font-size: 20px;
  font-weight: normal;
  color: #8b4513;
  text-align: center;
  border-top: 1px solid #d2b48c;
  border-bottom: 1px solid #d2b48c;
  padding: 10px 0;
  display: table;
  margin-left: auto;
  margin-right: auto;
}

.wechat-article h3 {
  margin: 30px 0 15px;
  font-size: 18px;
  font-weight: bold;
  color: #5d4037;
}

/* 段落样式 */
.wechat-article p {
  margin: 20px 0;
  text-align: justify;
  text-indent: 2em;
}

/* 链接样式 */
.wechat-article a {
  color: #8b4513;
  text-decoration: none;
  border-bottom: 1px solid #8b4513;
}

/* 引用块样式 */
.wechat-article blockquote {
  margin: 30px 0;
  padding: 20px 40px;
  border: none;
  background: transparent;
  color: #666;
  font-style: italic;
  text-align: center;
  position: relative;
}

.wechat-article blockquote::before {
  content: "“";
  font-size: 60px;
  color: #e0d6c8;
  position: absolute;
  top: -20px;
  left: 0;
  font-family: serif;
}

.wechat-article blockquote::after {
  content: "”";
  font-size: 60px;
  color: #e0d6c8;
  position: absolute;
  bottom: -40px;
  right: 0;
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
      defaultValue: '#8b4513',
      description: '主色调棕色'
    },
    {
      name: 'backgroundColor',
      type: 'color',
      defaultValue: '#fdfbf7',
      description: '背景色米白'
    }
  ]
};
