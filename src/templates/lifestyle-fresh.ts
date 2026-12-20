import { WECHAT_BASE_CSS } from './base';
import type { WeChatTemplateDefinition } from './types';

export const lifestyleFreshTemplate: WeChatTemplateDefinition = {
  id: 'wechat-lifestyle-fresh',
  name: '清新生活',
  description: '清新生活风格，马卡龙配色，圆润活泼',
  category: 'lifestyle',
  css: WECHAT_BASE_CSS + `
/* Fresh Lifestyle 模板 */
.wechat-article {
  font-family: "PingFang SC", "Microsoft YaHei", sans-serif;
  font-size: 16px;
  line-height: 1.8;
  color: #555;
  background-color: #fff;
}

/* 标题样式 */
.wechat-article h1 {
  margin: 30px 0 20px;
  font-size: 22px;
  font-weight: bold;
  color: #ff7f50;
  text-align: center;
}

.wechat-article h1 span {
  background: #fff3e0;
  padding: 5px 15px;
  border-radius: 20px;
  box-shadow: 0 2px 5px rgba(255, 127, 80, 0.2);
}

.wechat-article h2 {
  margin: 30px 0 15px;
  font-size: 18px;
  font-weight: bold;
  color: #fff;
  background: #4db6ac;
  padding: 5px 15px;
  border-radius: 0 15px 15px 0;
  box-shadow: 2px 2px 0 rgba(77, 182, 172, 0.3);
}

.wechat-article h3 {
  margin: 25px 0 10px;
  font-size: 17px;
  font-weight: bold;
  color: #4db6ac;
  padding-bottom: 5px;
  border-bottom: 2px dashed #b2dfdb;
}

/* 段落样式 */
.wechat-article p {
  margin: 15px 0;
  text-align: justify;
}

/* 链接样式 */
.wechat-article a {
  color: #ff7f50;
  text-decoration: none;
  border-bottom: 2px solid #ffccbc;
}

/* 引用块样式 */
.wechat-article blockquote {
  margin: 20px 0;
  padding: 15px;
  background-color: #e0f2f1;
  border-radius: 10px;
  color: #00796b;
  border: 2px solid #b2dfdb;
}



.wechat-article li {
  margin: 8px 0;
}

.wechat-article ul li::marker {
  color: #ff7f50;
  content: "● ";
}

/* 图片样式 */
.wechat-article img {
  border-radius: 15px;
  box-shadow: 0 4px 10px rgba(0,0,0,0.1);
  border: 4px solid #fff;
}
/* 列表样式 */
.wechat-article ul, .wechat-article ol {
  margin: 15px 0;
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
      defaultValue: '#ff7f50',
      description: '主色调珊瑚橙'
    },
    {
      name: 'secondaryColor',
      type: 'color',
      defaultValue: '#4db6ac',
      description: '次要色调薄荷绿'
    }
  ],
  defaultStyleSettings: {
    themeColor: '',        // Keep template colors
    fontSize: 16,          // p font-size
    lineHeight: 1.8,       // p line-height
    textAlign: 'justify'   // p text-align
  }
};
