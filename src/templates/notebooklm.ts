import { WECHAT_BASE_CSS } from './base';
import type { WeChatTemplateDefinition } from './types';

export const notebooklmTemplate: WeChatTemplateDefinition = {
    id: 'wechat-notebooklm',
    name: 'NotebookLM',
    description: 'Google NotebookLM 风格，智能清爽，卡片化排版，适合读书笔记与硬核知识科普',
    category: 'tech',
    css: WECHAT_BASE_CSS + `
/* NotebookLM 智能清爽模板 */
.wechat-article {
  font-family: "Google Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
  font-size: 16px;
  line-height: 1.8;
  color: #1f1f1f;
  background-color: #f8f9fa;
  padding: 20px 15px;
  letter-spacing: 0.5px;
}

/* 标题样式 */
.wechat-article h1 {
  font-size: 24px;
  font-weight: 700;
  color: #1a73e8;
  margin-bottom: 24px;
  line-height: 1.4;
  text-align: left;
}

.wechat-article h2 {
  font-size: 20px;
  font-weight: 600;
  color: #202124;
  margin: 32px 0 16px 0;
  padding-bottom: 8px;
  border-bottom: 1px solid #e8eaed;
}

.wechat-article h3 {
  font-size: 18px;
  font-weight: 600;
  color: #202124;
  margin: 24px 0 12px 0;
}

/* 段落样式 */
.wechat-article p {
  margin: 0 0 20px 0;
  color: #3c4043;
  font-size: 16px;
  text-align: justify;
}

/* 强调文字（重点） */
.wechat-article strong {
  font-weight: 600;
  color: #1a73e8; /* Google Blue */
}

/* 把段落开头的或者单独的 strong 视为小标题效果 */
.wechat-article p > strong {
  font-size: 17px;
}

/* 无序列表（制作为卡片效果） */
.wechat-article ul {
  list-style-type: disc;
  padding: 24px 24px 24px 40px;
  margin-bottom: 24px;
  color: #3c4043;
  background-color: #ffffff;
  border: 1px solid #dadce0;
  border-radius: 12px;
  box-shadow: 0 2px 6px rgba(60, 64, 67, 0.04);
}

.wechat-article ul li {
  margin-bottom: 12px;
}

.wechat-article ul li::marker {
  color: #1a73e8;
}

/* 有序列表 */
.wechat-article ol {
  padding: 24px 24px 24px 40px;
  margin-bottom: 24px;
  color: #3c4043;
  background-color: #ffffff;
  border: 1px solid #dadce0;
  border-radius: 12px;
  box-shadow: 0 2px 6px rgba(60, 64, 67, 0.04);
}

.wechat-article ol li {
  margin-bottom: 12px;
  padding-left: 4px;
}

.wechat-article ol li::marker {
  color: #1a73e8;
  font-weight: 600;
}

/* 引用块（模拟 AI Summary / Audio Overview 区域） */
.wechat-article blockquote {
  background: linear-gradient(145deg, #f4f8fb 0%, #f1f3f4 100%);
  border-left: 4px solid #1a73e8;
  border-radius: 0 12px 12px 0;
  padding: 20px;
  margin: 24px 0;
  color: #3c4043;
  font-size: 15px;
  position: relative;
}

.wechat-article blockquote p {
  margin-bottom: 0;
}

.wechat-article blockquote p:not(:last-child) {
  margin-bottom: 12px;
}

/* 引用文字前的图标示意 */
.wechat-article blockquote::before {
  content: "✦";
  color: #1a73e8;
  font-size: 20px;
  position: absolute;
  top: 15px;
  left: -20px;
  background: #fff;
  border-radius: 50%;
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 1px 3px rgba(0,0,0,0.1);
}

/* 图片样式 */
.wechat-article img {
  width: 100%;
  border-radius: 12px;
  margin: 16px 0;
  display: block;
  border: 1px solid #e8eaed;
}

/* 分割线 */
.wechat-article hr {
  border: none;
  height: 1px;
  background-color: #e8eaed;
  margin: 32px 0;
}

/* 链接样式 */
.wechat-article a {
  color: #1a73e8;
  text-decoration: none;
  border-bottom: 1px solid rgba(26, 115, 232, 0.3);
  padding-bottom: 1px;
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
            name: 'backgroundColor',
            type: 'color',
            defaultValue: '#f8f9fa',
            description: '背景色'
        }
    ],
    defaultStyleSettings: {
        themeColor: '#1a73e8',
        fontSize: 16,
        lineHeight: 1.8,
        textAlign: 'justify'
    }
};
