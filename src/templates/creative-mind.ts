import { WECHAT_BASE_CSS } from './base';
import type { WeChatTemplateDefinition } from './types';

export const creativeMindTemplate: WeChatTemplateDefinition = {
  id: 'wechat-creative-mind',
  name: 'Creative Mind',
  description: '创意与创造力风格，深蓝与橙色撞色，适合知识分享',
  category: 'education',
  css: WECHAT_BASE_CSS + `
/* Creative Mind 模板 */
.wechat-article {
  font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Helvetica Neue", Arial, sans-serif;
  font-size: 16px;
  line-height: 1.75;
  color: #333333;
  background-color: #ffffff;
  counter-reset: h2counter;
}

/* 顶部容器模拟 (虽然微信编辑器中通常只显示正文，但我们可以给H1一个特殊的背景来模拟) */
/* 标题样式 H1 - 模拟顶部头图区域 */
.wechat-article h1 {
  background-image: linear-gradient(135deg, #2c3e50 0%, #34495e 100%);
  color: #ffffff;
  font-size: 26px;
  font-weight: 700;
  margin: 0 0 30px 0;
  padding: 40px 20px;
  text-align: center;
  border-radius: 6px;
  letter-spacing: 1px;
  line-height: 1.4;
  box-shadow: 0 4px 10px rgba(0,0,0,0.1);
}

/* H1 副标题模拟 - 如果用户在H1后紧跟引用，可以作为副标题 */
.wechat-article h1 + blockquote {
  margin-top: -20px;
  background: transparent;
  border: none;
  text-align: center;
  color: #f39c12;
  font-size: 16px;
  font-weight: 500;
  padding: 0;
}

/* 标题样式 H2 - 模拟 01 标题 样式 */
.wechat-article h2 {
  display: flex; align-items: center; margin: 30px 0 20px 0;
}

.wechat-article h2::before {
  counter-increment: h2counter;
  content: counter(h2counter, decimal-leading-zero);
 font-size: 24px; color: #e1e1e1; font-weight: 900; margin-right: 10px;
}

.wechat-article h2 span{
  font-size: 18px; font-weight: 700; color: #2c3e50; border-bottom: 2px solid #e67e22; padding-bottom: 5px;
}

.wechat-article h3{
  margin-top: 0; font-size: 17px; color: #2980b9;
  margin-block-start: 1em;
  margin-block-end: 1em;
  margin-inline-start: 0px;
  margin-inline-end: 0px;
  font-weight: bold;
  unicode-bidi: isolate;
}

/* 段落样式 */
.wechat-article p {
  margin: 0 0 15px 0;
  font-size: 16px;
  line-height: 1.75;
  color: #333333;
  text-align: justify;
}

/* 导语/引用块样式 */
.wechat-article blockquote {
  background-color: #fdf6ec;
  border-left: 5px solid #e67e22;
  padding: 15px;
  margin: 20px 0 30px 0;
  border-radius: 4px;
  font-size: 15px;
  color: #666;
}

.wechat-article blockquote p {
  margin: 0;
}

.wechat-article ul{
    display: block;
    list-style-type: disc;
    margin-block-start: 1em;
    margin-block-end: 1em;
    padding-inline-start: 40px;
    unicode-bidi: isolate;
    padding-left: 20px;
    margin-bottom: 0;
    color: #555;
    background-color: #f8f9fa; 
    padding: 20px;
    border-radius: 8px; 
    margin-bottom: 20px;
}

.wechat-article ul li {
  margin-left:20px;
  margin-bottom: 10px;
}

/* 列表样式 */
.wechat-article ol {
  margin-bottom: 20px;
  color: #555;
}

.wechat-article ol li {
  margin-bottom: 10px;
}
.wechat-article ol li strong {
    font-weight: bold;
    color: #c0392b;
    margin-bottom: 8px;
}

.wechat-article li strong {
  color: #333;
}
.wechat-article li span {
  display: inline; 
}


/* 强调样式 */
.wechat-article strong {
  font-weight: bold;
  color: #e67e22; /* 默认强调色用橙色，呼应主题 */
}

/* 图片样式 */
.wechat-article img {
  width: 100%;
  border-radius: 8px;
  margin-bottom: 20px;
  display: block;
  box-shadow: 0 4px 8px rgba(0,0,0,0.1);
}

/* 链接样式 */
.wechat-article a {
  color: #2980b9;
  text-decoration: none;
  border-bottom: 1px dashed #2980b9;
}

/* 分割线样式 */
.wechat-article hr {
  margin-top: 50px; border-top: 1px solid #ddd; padding-top: 30px; text-align: center; color: #7f8c8d; font-size: 14px;
}
`,
  variables: [
    {
      name: 'primaryColor',
      type: 'color',
      defaultValue: '#2c3e50',
      description: '主色调深蓝'
    },
    {
      name: 'accentColor',
      type: 'color',
      defaultValue: '#e67e22',
      description: '强调色橙色'
    }
  ],
  defaultStyleSettings: {
    themeColor: '',        // Keep template colors
    fontSize: 16,          // p font-size
    lineHeight: 1.75,      // p line-height
    textAlign: 'justify'   // p text-align
  }
};
