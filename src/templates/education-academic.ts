import { WECHAT_BASE_CSS } from './base';
import type { WeChatTemplateDefinition } from './types';

export const educationAcademicTemplate: WeChatTemplateDefinition = {
  id: 'wechat-education-academic',
  name: 'Academic Notes',
  description: '学术笔记风格，笔记本样式，重点突出',
  category: 'education',
  css: WECHAT_BASE_CSS + `
/* Academic Notes 模板 */
.wechat-article {
  font-family: "Times New Roman", "Songti SC", SimSun, serif;
  font-size: 16px;
  line-height: 1.8;
  color: #333;
  background-color: #fff;
  background-image: linear-gradient(#e1f5fe 1px, transparent 1px);
  background-size: 100% 30px;
}

/* 标题样式 */
.wechat-article h1 {
  margin: 40px 0 30px;
  font-size: 24px;
  font-weight: bold;
  color: #d32f2f;
  text-align: center;
  border: 2px solid #d32f2f;
  padding: 10px 20px;
  background: #fff;
  transform: rotate(-1deg);
  box-shadow: 2px 2px 0 rgba(211, 47, 47, 0.2);
}

.wechat-article h2 {
  margin: 35px 0 20px;
  font-size: 20px;
  font-weight: bold;
  color: #1976d2;
  border-bottom: 2px solid #1976d2;
  display: inline-block;
  background: #fff;
  padding: 0 5px;
}

.wechat-article h2::before {
  content: "§ ";
  color: #d32f2f;
  display: inline-block;
}

.wechat-article h3 {
  margin: 25px 0 15px;
  font-size: 18px;
  font-weight: bold;
  color: #333;
  background: #fff;
  display: inline-block;
  padding: 0 5px;
}

.wechat-article h3::before {
  content: "• ";
  color: #1976d2;
  display: inline-block;
}

/* 段落样式 */
.wechat-article p {
  margin: 15px 0;
  text-align: justify;
  background: rgba(255, 255, 255, 0.6);
}

/* 链接样式 */
.wechat-article a {
  color: #1976d2;
  text-decoration: underline;
}

/* 引用块样式 */
.wechat-article blockquote {
  margin: 20px 0;
  padding: 15px;
  border-left: 4px solid #fbc02d;
  background-color: #fff9c4;
  color: #555;
  box-shadow: 2px 2px 5px rgba(0,0,0,0.1);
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

/* 表格样式 */
.wechat-article table {
  background: #fff;
  border: 2px solid #333;
}
`,
  variables: [
    {
      name: 'primaryColor',
      type: 'color',
      defaultValue: '#1976d2',
      description: '主色调蓝色'
    },
    {
      name: 'accentColor',
      type: 'color',
      defaultValue: '#d32f2f',
      description: '强调色红色'
    }
  ]
};
