import { WECHAT_BASE_CSS } from './base';
import type { WeChatTemplateDefinition } from './types';

export const notebooklmReadingTemplate: WeChatTemplateDefinition = {
  id: 'wechat-notebooklm-reading',
  name: 'NotebookLM 读书笔记',
  description: '模仿 NotebookLM 知识源阅读视图，适合结构化的书摘及读书笔记',
  category: 'education',
  css: WECHAT_BASE_CSS + `
/* NotebookLM Reading 模板 */
.wechat-article {
  font-family: "Google Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
  font-size: 15.5px;
  line-height: 1.85;
  color: #202124;
  background-color: #ffffff;
  padding: 16px;
  letter-spacing: 0.6px;
}

/* 一级标题 - 模拟 Source 文档标题 */
.wechat-article h1 {
  font-size: 26px;
  font-weight: 700;
  color: #1a73e8;
  margin-bottom: 32px;
  line-height: 1.4;
  text-align: center;
  border-bottom: 2px solid #e8eaed;
  padding-bottom: 16px;
}

/* 二级和三级标题 */
.wechat-article h2 {
  font-size: 20px;
  font-weight: 600;
  color: #202124;
  margin: 32px 0 16px 0;
}

.wechat-article h3 {
  font-size: 18px;
  font-weight: 600;
  color: #3c4043;
  margin: 24px 0 12px 0;
  display: inline-block;

}

/* 强调文字（段落中普通强调） */
.wechat-article strong {
  font-weight: 600;
  color: #174ea6; /* 深蓝 */
}

/* 列表中的强调文字（恢复原有卡片标签样式） */
.wechat-article ul strong,
.wechat-article ol strong {
  display: inline-block;
  font-size: 16px;
  font-weight: 600;
  color: #174ea6; 
  background-color: #e8f0fe; 
  padding: 6px 14px;
  border-radius: 6px;
  margin: 0 0 8px 0;
}

/* 普通段落 */
.wechat-article p {
  margin: 0 0 18px 0;
  color: #3c4043;
  font-size: 15.5px;
  text-align: justify;
}

/* 读书笔记第一段导语，模拟摘要 */
.wechat-article > p:first-of-type {
  font-weight: 500;
  color: #202124;
  background: #f8f9fa;
  padding: 16px 20px;
  border-radius: 12px;
  border: 1px solid #dadce0;
  box-shadow: 0 1px 2px rgba(60,64,67,0.1);
  margin-bottom: 32px;
}

/* 无序列表 (知识点解构卡片) */
.wechat-article ul {
  list-style-type: none;
  padding: 0;
  margin: 16px 0 32px 0;
  color: #3c4043;
  background-color: #f8f9fa;
  border: 1px solid #dadce0;
  border-left: 4px solid #1a73e8;
  border-radius: 8px;
  overflow: hidden;
}

.wechat-article ul li {
  padding: 16px 20px 16px 36px;
  border-bottom: 1px solid #e8eaed;
  position: relative;
  margin: 0;
}

.wechat-article ul li:last-child {
  border-bottom: none;
}

/* 自定义无序列表的项目符号 */
.wechat-article ul li::before {
  content: "";
  display: inline-block;
  width: 20px;
  margin-left: -20px;
  width: 6px;
  height: 6px;
  background-color: #1a73e8;
  border-radius: 50%;
  vertical-align: middle;
  margin-top: -2px;
  margin-right: 8px; 
}

/* 有序列表 */
.wechat-article ol {
  padding: 16px 20px 16px 40px;
  margin: 16px 0 32px 0;
  color: #3c4043;
  background-color: #f8f9fa;
  border: 1px solid #dadce0;
  border-radius: 8px;
}

.wechat-article ol li {
  margin-bottom: 12px;
  padding-left: 4px;
}

.wechat-article ol li::marker {
  color: #1a73e8;
  font-weight: 600;
}

/* 引用块 (高亮金句) */
.wechat-article blockquote {
  background: #ffffff;
  border: 1px solid #dadce0;
  border-top: 4px solid #fbbc04; /* Google 黄 */
  border-radius: 8px;
  padding: 20px;
  margin: 24px 0;
  color: #202124;
  font-size: 16px;
  font-style: italic;
  font-weight: 500;
  box-shadow: 0 1px 3px rgba(60,64,67,0.15);
}

.wechat-article blockquote p {
  margin-bottom: 0;
}

/* 图片样式 */
.wechat-article img {
  width: 100%;
  border-radius: 8px;
  margin: 20px 0;
  display: block;
  border: 1px solid #dadce0;
}

/* 分割线 */
.wechat-article hr {
  border: none;
  height: 1px;
  background-color: #dadce0;
  margin: 40px 0;
}

/* 链接样式 */
.wechat-article a {
  color: #1a73e8;
  text-decoration: none;
  font-weight: 500;
}
`,
  variables: [
    {
      name: 'primaryColor',
      type: 'color',
      defaultValue: '#1a73e8',
      description: '主色调（Google蓝）'
    },
    {
      name: 'highlightColor',
      type: 'color',
      defaultValue: '#fbbc04',
      description: '强调色（金句高亮黄）'
    }
  ],
  defaultStyleSettings: {
    themeColor: '#1a73e8',
    fontSize: 15.5,
    lineHeight: 1.85,
    textAlign: 'justify'
  }
};
