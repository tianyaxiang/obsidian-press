import { WECHAT_BASE_CSS } from './base';
import type { WeChatTemplateDefinition } from './types';

export const lakeblueTemplate: WeChatTemplateDefinition = {
  id: 'wechat-lakeblue',
  name: 'Lake Blue',
  description: '基于蓝色风格的微信公众号模板，清新淡雅',
  category: 'blue-series',
  css: WECHAT_BASE_CSS + `
/* Lake Blue 模板 */
.wechat-article {
  font-family: -apple-system-font, BlinkMacSystemFont, "Helvetica Neue", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei UI", "Microsoft YaHei", Arial, sans-serif;
  font-size: 16px;
  line-height: 1.8;
  color: rgb(0, 0, 0);
  background-color: #fff;
}

/* 标题样式 */
.wechat-article h1 {
  border-color: rgb(0, 0, 0) rgb(0, 0, 0) rgb(37, 132, 181); margin: 30px 0px 15px; align-items: unset; background: none 0% 0% / auto no-repeat scroll padding-box border-box transparent; border-style: none none solid; border-width: 1px; border-radius: 0px; box-shadow: none; display: block; flex-direction: unset; float: unset; height: auto; justify-content: unset; line-height: 1.5em; overflow: unset; padding: 0px; text-align: left; text-shadow: none; transform: none; width: auto; -webkit-box-reflect: unset; visibility: visible;
}

.wechat-article h1 span{
font-size: 20px; color: rgb(37, 132, 181); line-height: 1.5em; letter-spacing: 0em; padding: 0px; align-items: unset; background: none 0% 0% / auto no-repeat scroll padding-box border-box transparent; border-style: none; border-width: 1px; border-color: rgb(0, 0, 0); border-radius: 0px; box-shadow: none; display: block; font-weight: bold; flex-direction: unset; float: unset; height: auto; justify-content: unset; margin: 0px; overflow: unset; text-align: left; text-indent: 0em; text-shadow: none; transform: none; width: auto; -webkit-box-reflect: unset; visibility: visible;
}

.wechat-article h1 strong {
background: none 0% 0% / auto no-repeat scroll padding-box border-box rgb(37, 132, 181); align-items: unset; border-style: none; border-width: 1px; border-color: rgb(0, 0, 0); border-radius: 0px; box-shadow: none; color: rgb(255, 255, 255); display: inline-block; font-size: 20px; font-weight: bold; flex-direction: unset; float: unset; height: auto; justify-content: unset; letter-spacing: 0px; line-height: 1.5em; margin: 0px 8px 0px 0px; overflow: unset; padding: 2px 8px; text-align: left; text-indent: 0em; text-shadow: none; transform: none; width: auto; -webkit-box-reflect: unset; visibility: visible;
}

.wechat-article h2 {
  margin-top: 30px;
  margin-bottom: 15px;
  border-bottom: 4px solid rgb(37, 132, 181);
  font-size: 18px;
  font-weight: bold;
  color: rgb(37, 132, 181);
  display: block;
  padding-right: 4px;
}

.wechat-article h2 strong {
  color: rgb(159, 205, 208);
  border-bottom: 4px solid rgb(126, 163, 165) !important;
  font-size: inherit;
  margin-bottom: -4px;
  padding: 2px 4px 2px 3px;
  margin-right: 4px; /* Adjust spacing */
  display: inline-block;
}

.wechat-article h3 {
 margin-top: 30px;margin-bottom: 15px;margin-left: 0px;margin-right: 0px;padding-top: 0px;padding-bottom: 0px;padding-left: 0px;padding-right: 0px;align-items: unset;background-attachment: scroll;background-clip: border-box;background-color: transparent;background-image: none;background-origin: padding-box;background-position-x: 0%;background-position-y: 0%;background-repeat: no-repeat;background-size: auto;border-top-style: none;border-bottom-style: none;border-left-style: none;border-right-style: none;border-top-width: 1px;border-bottom-width: 1px;border-left-width: 1px;border-right-width: 1px;border-top-color: rgb(0, 0, 0);border-bottom-color: rgb(0, 0, 0);border-left-color: rgb(0, 0, 0);border-right-color: rgb(0, 0, 0);border-top-left-radius: 0px;border-top-right-radius: 0px;border-bottom-left-radius: 0px;border-bottom-right-radius: 0px;box-shadow: none;display: block;flex-direction: unset;float: unset;height: auto;justify-content: unset;line-height: 1.5em;overflow-x: unset;overflow-y: unset;text-align: left;text-shadow: none;transform: none;width: auto;-webkit-box-reflect: unset;
}

.wechat-article h3::before {
  content: "";
  background-image: linear-gradient(45deg, transparent 48%, rgb(37, 132, 181) 48%, rgb(37, 132, 181) 52%, transparent 52%);align-items: unset;background-attachment: scroll;background-clip: border-box;background-color: transparent;background-origin: padding-box;background-position-x: 0%;background-position-y: 0%;background-repeat: no-repeat;background-size: auto;border-top-style: none;border-bottom-style: none;border-left-style: none;border-right-style: none;border-top-width: 1px;border-bottom-width: 1px;border-left-width: 1px;border-right-width: 1px;border-top-color: rgb(0, 0, 0);border-bottom-color: rgb(0, 0, 0);border-left-color: rgb(0, 0, 0);border-right-color: rgb(0, 0, 0);border-top-left-radius: 0px;border-top-right-radius: 0px;border-bottom-left-radius: 0px;border-bottom-right-radius: 0px;box-shadow: none;color: rgb(0, 0, 0);display: inline-block;font-size: 22px;font-weight: bold;flex-direction: unset;float: unset;height: 30px;justify-content: unset;letter-spacing: 0px;line-height: 1.5em;margin-top: 0px;margin-bottom: -9px;margin-left: 0px;margin-right: 0px;overflow-x: unset;overflow-y: unset;padding-top: 0px;padding-bottom: 0px;padding-left: 0px;padding-right: 0px;text-align: left;text-indent: 0em;text-shadow: none;transform: none;width: 30px;-webkit-box-reflect: unset;
}

.wechat-article h3 span{
  font-size: 16px;color: rgb(37, 132, 181);border-bottom-color: rgb(37, 132, 181);line-height: 1.5em;letter-spacing: 0em;align-items: unset;background-attachment: scroll;background-clip: border-box;background-color: transparent;background-image: none;background-origin: padding-box;background-position-x: 0%;background-position-y: 0%;background-repeat: no-repeat;background-size: auto;border-top-style: none;border-bottom-style: solid;border-left-style: none;border-right-style: none;border-top-width: 1px;border-bottom-width: 2px;border-left-width: 1px;border-right-width: 1px;border-top-color: rgb(0, 0, 0);border-left-color: rgb(0, 0, 0);border-right-color: rgb(0, 0, 0);border-top-left-radius: 0px;border-top-right-radius: 0px;border-bottom-left-radius: 0px;border-bottom-right-radius: 0px;box-shadow: none;display: inline-block;font-weight: bold;flex-direction: unset;float: unset;height: auto;justify-content: unset;margin-top: 0px;margin-bottom: 0px;margin-left: 0px;margin-right: 0px;overflow-x: unset;overflow-y: unset;padding-top: 2px;padding-bottom: 2px;padding-left: 10px;padding-right: 10px;text-align: left;text-indent: 0em;text-shadow: none;transform: none;width: auto;-webkit-box-reflect: unset;
}
/* 段落样式 */
.wechat-article p {
  margin: 8px 0;
  font-size: 16px;
  line-height: 1.8;
  color: rgb(0, 0, 0);
  text-align: justify;
}

/* 链接样式 */
.wechat-article a {
  color: rgb(37, 132, 181);
  font-weight: bold;
  border-bottom: 1px solid rgb(37, 132, 181);
  text-decoration: none;
}

/* 引用块样式 */
.wechat-article blockquote {
  margin: 20px 0;
  padding: 10px 10px 10px 20px;
  border: 1px dashed rgb(37, 132, 181);
  background-color: rgba(0, 0, 0, 0);
  color: rgb(0, 0, 0);
  font-size: 16px;
  line-height: 1.8;
}

.wechat-article blockquote strong {
  color: rgb(37, 132, 181);
  font-weight: bold;
}

/* 图片样式 */
.wechat-article img {
  display: block;
  margin: 10px auto;
  max-width: 100%;
  border: 3px solid rgba(0, 0, 0, 0.4);
  box-shadow: none;
  border-radius: 0;
}

.wechat-article figure {
  margin: 10px 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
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
      defaultValue: 'rgb(37, 132, 181)',
      description: '主色调蓝色'
    },
    {
      name: 'secondaryColor',
      type: 'color',
      defaultValue: 'rgb(159, 205, 208)',
      description: '次要色调青色'
    },
    {
      name: 'textColor',
      type: 'color',
      defaultValue: 'rgb(0, 0, 0)',
      description: '文字颜色'
    }
  ]
};
