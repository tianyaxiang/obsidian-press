var $f=Object.create;var Ma=Object.defineProperty;var Kf=Object.getOwnPropertyDescriptor;var Zf=Object.getOwnPropertyNames;var Jf=Object.getPrototypeOf,em=Object.prototype.hasOwnProperty;var tm=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports),an=(e,t)=>{for(var r in t)Ma(e,r,{get:t[r],enumerable:!0})},Gc=(e,t,r,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let a of Zf(t))!em.call(e,a)&&a!==r&&Ma(e,a,{get:()=>t[a],enumerable:!(n=Kf(t,a))||n.enumerable});return e};var rm=(e,t,r)=>(r=e!=null?$f(Jf(e)):{},Gc(t||!e||!e.__esModule?Ma(r,"default",{value:e,enumerable:!0}):r,e)),nm=e=>Gc(Ma({},"__esModule",{value:!0}),e);var uu=tm((TT,cu)=>{"use strict";var Ha=Object.prototype.hasOwnProperty,su=Object.prototype.toString,ru=Object.defineProperty,nu=Object.getOwnPropertyDescriptor,au=function(t){return typeof Array.isArray=="function"?Array.isArray(t):su.call(t)==="[object Array]"},iu=function(t){if(!t||su.call(t)!=="[object Object]")return!1;var r=Ha.call(t,"constructor"),n=t.constructor&&t.constructor.prototype&&Ha.call(t.constructor.prototype,"isPrototypeOf");if(t.constructor&&!r&&!n)return!1;var a;for(a in t);return typeof a=="undefined"||Ha.call(t,a)},ou=function(t,r){ru&&r.name==="__proto__"?ru(t,r.name,{enumerable:!0,configurable:!0,value:r.newValue,writable:!0}):t[r.name]=r.newValue},lu=function(t,r){if(r==="__proto__")if(Ha.call(t,r)){if(nu)return nu(t,r).value}else return;return t[r]};cu.exports=function e(){var t,r,n,a,i,o,l=arguments[0],s=1,u=arguments.length,p=!1;for(typeof l=="boolean"&&(p=l,l=arguments[1]||{},s=2),(l==null||typeof l!="object"&&typeof l!="function")&&(l={});s<u;++s)if(t=arguments[s],t!=null)for(r in t)n=lu(l,r),a=lu(t,r),l!==a&&(p&&a&&(iu(a)||(i=au(a)))?(i?(i=!1,o=n&&au(n)?n:[]):o=n&&iu(n)?n:{},ou(l,{name:r,newValue:e(p,o,a)})):typeof a!="undefined"&&ou(l,{name:r,newValue:a}));return l}});var v7={};an(v7,{default:()=>Fo});module.exports=nm(v7);var gt=require("obsidian");function jc(e){return{id:e.id,name:e.name,description:e.description,type:"wechat",css:e.css,htmlStructure:'<div class="wechat-article">{{content}}</div>',variables:e.variables||[],category:e.category||"wechat",author:"System",createdAt:new Date,updatedAt:new Date,isBuiltIn:!0,defaultStyleSettings:e.defaultStyleSettings}}var F=`
/* WeChat Official Account Base Styles */
.wechat-article {
  font-family: -apple-system-font, BlinkMacSystemFont, "Helvetica Neue", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei UI", "Microsoft YaHei", Arial, sans-serif;
  font-size: 17px;
  line-height: 1.6;
  color: #333;
  background-color: #fff;
  max-width: 677px;
  margin: 0 auto;
  padding: 20px 16px;
  letter-spacing: 0.5px;
  word-wrap: break-word;
}

/* Text styles */
.wechat-article p {
  margin: 20px 0;
  text-align: justify;
  text-justify: inter-ideograph;
  font-size: 17px;
  line-height: 1.75;
  color: #333;
}

/* Links */
.wechat-article a {
  color: #576b95;
  text-decoration: none;
  font-weight: 500;
}

/* Images */
.wechat-article img {
  max-width: 100%;
  height: auto;
  display: block;
  margin: 20px auto;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.wechat-article .image-wrapper {
  text-align: center;
  margin: 25px 0;
}

.wechat-article .image-caption {
  font-size: 14px;
  color: #888;
  margin-top: 8px;
  font-style: italic;
}

/* Tables */
.wechat-article table {
  width: 100%;
  border-collapse: collapse;
  margin: 20px 0;
  background: #fff;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.wechat-article th {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  font-weight: bold;
  padding: 15px 12px;
  text-align: left;
  font-size: 15px;
}

.wechat-article td {
  padding: 12px;
  border-bottom: 1px solid #eee;
  font-size: 15px;
}

.wechat-article tr:last-child td {
  border-bottom: none;
}

.wechat-article tr:nth-child(even) {
  background-color: #f9f9f9;
}

/* Math expressions */
.wechat-article .katex {
  font-size: 1.1em;
  color: #2c3e50;
}

.wechat-article .katex-display {
  margin: 20px 0;
  text-align: center;
  background: rgba(52, 152, 219, 0.05);
  padding: 15px;
  border-radius: 8px;
  border-left: 4px solid #3498db;
}

/* Utility styles */
.wechat-article .text-center {
  text-align: center;
}

.wechat-article .text-right {
  text-align: right;
}

.wechat-article .highlight {
  background: linear-gradient(135deg, rgba(255, 193, 7, 0.3) 0%, rgba(255, 235, 59, 0.2) 100%);
  padding: 2px 6px;
  border-radius: 4px;
  font-weight: 500;
}

.wechat-article .info-box {
  background-color: #d4edda;
  border: 1px solid #c3e6cb;
  border-radius: 4px;
  padding: 1em;
  margin: 1em 0;
}

.wechat-article .warning-box {
  background-color: #f8d7da;
  border: 1px solid #f5c6cb;
  border-radius: 4px;
  padding: 1em;
  margin: 1em 0;
}
`;var Yo={id:"wechat-literary-ink",name:"\u6C34\u58A8\u6587\u5B66",description:"\u6C34\u58A8\u56FD\u98CE\u8D28\u611F\u7684\u6587\u5B66\u6A21\u677F\uFF0C\u9002\u5408\u6563\u6587\u3001\u8BD7\u6B4C\u4E0E\u53E4\u5178\u6587\u5B66",category:"literary",css:F+`
/* \u6C34\u58A8\u6587\u5B66\u6A21\u677F - Ink Literary Template */
.wechat-article {
  font-family: "LXGW WenKai", "Noto Serif SC", "Source Han Serif SC", "Songti SC", "SimSun", serif;
  background: linear-gradient(180deg, #fafaf8 0%, #f5f5f0 50%, #f0efe8 100%);
  border-radius: 0;
  padding: 0 36px 48px 36px;
  position: relative;
  color: #2c2c2c;
  max-width: 677px;
  margin: 0 auto;
}

/* \u6C34\u58A8\u7EB9\u7406\u80CC\u666F */
.wechat-article::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-image: 
    url('data:image/svg+xml,%3Csvg width="200" height="200" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg"%3E%3Cfilter id="noise"%3E%3CfeTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="4" stitchTiles="stitch"/%3E%3C/filter%3E%3Crect width="100%25" height="100%25" filter="url(%23noise)" opacity="0.03"/%3E%3C/svg%3E'),
    url('data:image/svg+xml,%3Csvg width="400" height="300" viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg"%3E%3Cpath d="M20 280 Q80 200 120 220 T200 180 T280 200 T360 140" stroke="rgba(60,60,60,0.06)" stroke-width="20" fill="none" stroke-linecap="round"/%3E%3Cpath d="M40 260 Q100 180 160 200 T240 160 T320 180 T380 120" stroke="rgba(60,60,60,0.04)" stroke-width="15" fill="none" stroke-linecap="round"/%3E%3Ccircle cx="350" cy="60" r="30" fill="rgba(60,60,60,0.03)"/%3E%3C/svg%3E');
  background-position: center, top right;
  background-repeat: repeat, no-repeat;
  pointer-events: none;
  z-index: 0;
}

.wechat-article > * {
  position: relative;
  z-index: 1;
}

/* \u6BB5\u843D\u6837\u5F0F */
.wechat-article p {
  color: #3a3a3a;
  font-size: 17px;
  line-height: 2.2;
  margin: 20px 0;
  text-align: justify;
  letter-spacing: 0.5px;
}

/* \u9996\u6BB5\u65E0\u4E0A\u8FB9\u8DDD - \u4F7F\u7528 class */
.wechat-article .first-paragraph {
  margin-top: 0;
}

/* \u4E00\u7EA7\u6807\u9898 - \u5377\u9996\u98CE\u683C */
.wechat-article h1 {
  font-size: 28px;
  text-align: center;
  color: #1a1a1a;
  margin: 0 0 40px;
  padding: 24px 0;
  letter-spacing: 8px;
  font-weight: 600;
  position: relative;
  border: none;
}

.wechat-article h1::before {
  content: '\u25C6';
  display: block;
  font-size: 12px;
  letter-spacing: 20px;
  color: rgba(80, 60, 40, 0.4);
  margin-bottom: 16px;
}

.wechat-article h1::after {
  content: '';
  display: block;
  width: 120px;
  height: 2px;
  background: linear-gradient(90deg, transparent, rgba(80, 60, 40, 0.5), transparent);
  margin: 20px auto 0;
}

/* \u4E8C\u7EA7\u6807\u9898 - \u7AE0\u8282\u98CE\u683C */
.wechat-article h2 {
  font-size: 22px;
  color: #2a2a2a;
  margin: 48px 0 24px;
  padding: 12px 0 12px 20px;
  letter-spacing: 4px;
  font-weight: 600;
  position: relative;
  border-left: none;
  background: linear-gradient(90deg, rgba(80, 60, 40, 0.08) 0%, transparent 100%);
}

.wechat-article h2::before {
  content: '\u3014';
  font-size: 20px;
  color: rgba(80, 60, 40, 0.5);
  margin-right: 8px;
  display: inline-block;
}

.wechat-article h2::after {
  content: '\u3015';
  font-size: 20px;
  color: rgba(80, 60, 40, 0.5);
  margin-left: 8px;
  display: inline-block;
}

/* \u4E09\u7EA7\u6807\u9898 */
.wechat-article h3 {
  font-size: 18px;
  color: #333;
  margin: 32px 0 16px;
  padding-left: 16px;
  letter-spacing: 2px;
  font-weight: 600;
  position: relative;
}

.wechat-article h3::before {
  content: '\u25CF';
  position: absolute;
  left: 0;
  color: rgba(80, 60, 40, 0.4);
  font-size: 8px;
  top: 50%;
  transform: translateY(-50%);
  display: inline-block;
}

/* \u56DB\u7EA7\u6807\u9898 */
.wechat-article h4 {
  font-size: 17px;
  color: #444;
  margin: 24px 0 12px;
  letter-spacing: 1px;
  font-weight: 600;
}

.wechat-article h4::before {
  content: '\u2014';
  color: rgba(80, 60, 40, 0.4);
  margin-right: 8px;
}

/* \u5F3A\u8C03\u6587\u672C */
.wechat-article strong {
  font-weight: 600;
  color: #8b4513;
}

.wechat-article em {
  font-style: italic;
  color: #5a4a3a;
}

/* \u5F15\u7528\u5757 - \u53E4\u7C4D\u6279\u6CE8\u98CE\u683C */
.wechat-article blockquote {
  background: linear-gradient(135deg, rgba(245, 240, 230, 0.9) 0%, rgba(240, 235, 220, 0.8) 100%);
  border: none;
  padding: 24px 28px;
  margin: 32px 0;
  font-style: normal;
  color: #4a4a4a;
  position: relative;
  box-shadow: 2px 2px 8px rgba(0, 0, 0, 0.05);
}

.wechat-article blockquote::before {
  content: '\u300C';
  position: absolute;
  top: 8px;
  left: 10px;
  font-size: 28px;
  color: rgba(139, 69, 19, 0.3);
  font-family: "Noto Serif SC", SimSun, serif;
}

.wechat-article blockquote::after {
  content: '\u300D';
  position: absolute;
  bottom: 8px;
  right: 10px;
  font-size: 28px;
  color: rgba(139, 69, 19, 0.3);
  font-family: "Noto Serif SC", SimSun, serif;
}

.wechat-article blockquote p {
  text-indent: 0;
  margin: 0;
  font-size: 16px;
  line-height: 2;
  color: #4a4a4a;
}

/* \u65E0\u5E8F\u5217\u8868 */
.wechat-article ul,
.wechat-article ol {
  list-style: none;  /* \u53BB\u6389\u5706\u70B9 */
  margin: 24px 0;
  padding: 16px 20px;
  background: rgba(250, 248, 245, 0.8);
  border-radius: 0;
  border: 1px solid rgba(139, 69, 19, 0.1);
  border-left: 3px solid rgba(139, 69, 19, 0.3);
  font-size: 16px;
  line-height: 1.9;
  color: #3a3a3a;
}

.wechat-article ul li::before {
  content: '\u25C6';
  color: rgba(139, 69, 19, 0.6);
  font-size: 10px;
  margin-right: 12px;
  display: inline-flex;
}

/* \u6709\u5E8F\u5217\u8868 - \u6C34\u58A8\u98CE\u683C\u5706\u5F62\u6570\u5B57 */
.wechat-article ol {
  counter-reset: ink-counter;
}

.wechat-article ol li::before {
  counter-increment: ink-counter;
  content: counter(ink-counter);
  background: linear-gradient(135deg, rgba(139, 69, 19, 0.8) 0%, rgba(90, 50, 20, 0.9) 100%);
  color: #f5f0e8;
  font-size: 12px;
  font-weight: 500;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin-top: 4px;
  margin-right: 12px;
  box-shadow: 1px 1px 3px rgba(0, 0, 0, 0.1);
}
.wechat-article ol li{
}
.wechat-article li span,.wechat-article li code,.wechat-article li pre {
  display: inline; 
}

/* \u56FE\u7247\u6837\u5F0F */
.wechat-article img {
  max-width: 100%;
  height: auto !important;
  display: block;
  margin: 32px auto;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  border: 8px solid #fff;
  outline: 1px solid rgba(139, 69, 19, 0.1);
}

/* \u94FE\u63A5\u6837\u5F0F */
.wechat-article a {
  color: #8b4513;
  text-decoration: none;
  border-bottom: 1px dashed rgba(139, 69, 19, 0.4);
  transition: all 0.2s ease;
}

.wechat-article a:hover {
  color: #a0522d;
  border-bottom-style: solid;
}


/* \u8868\u683C\u6837\u5F0F */
.wechat-article table {
  width: 100%;
  border-collapse: collapse;
  margin: 28px 0;
  background: #faf9f6;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);
}

.wechat-article th {
  background: linear-gradient(180deg, #4a3f35 0%, #3a3025 100%);
  color: #f5f0e8;
  font-weight: 500;
  padding: 14px 16px;
  text-align: left;
  font-size: 15px;
  letter-spacing: 2px;
}

.wechat-article td {
  padding: 14px 16px;
  border-bottom: 1px solid rgba(139, 69, 19, 0.1);
  font-size: 15px;
  color: #3a3a3a;
}

.wechat-article tr:last-child td {
  border-bottom: none;
}

.wechat-article tr:nth-child(even) {
  background-color: rgba(139, 69, 19, 0.03);
}

/* \u5206\u9694\u7EBF - \u6C34\u58A8\u6655\u67D3\u6548\u679C */
.wechat-article hr {
  border: none;
  height: 20px;
  background: url('data:image/svg+xml,%3Csvg width="200" height="20" viewBox="0 0 200 20" xmlns="http://www.w3.org/2000/svg"%3E%3Cpath d="M0 10 Q50 5 100 10 T200 10" stroke="rgba(80,60,40,0.3)" stroke-width="2" fill="none"/%3E%3Ccircle cx="100" cy="10" r="3" fill="rgba(80,60,40,0.4)"/%3E%3C/svg%3E') no-repeat center;
  margin: 40px 0;
}

/* \u8BD7\u8BCD\u4E13\u7528\u6837\u5F0F */
.wechat-article .poem {
  text-align: center;
  margin: 36px 0;
  padding: 24px;
  background: rgba(250, 248, 245, 0.6);
  border-top: 1px solid rgba(139, 69, 19, 0.15);
  border-bottom: 1px solid rgba(139, 69, 19, 0.15);
}

.wechat-article .poem p {
  text-indent: 0;
  line-height: 2.5;
  letter-spacing: 4px;
  margin: 8px 0;
}

/* \u5370\u7AE0\u6548\u679C */
.wechat-article .seal {
  display: inline-block;
  padding: 10px 14px;
  border: 2px solid rgba(180, 50, 50, 0.7);
  color: rgba(180, 50, 50, 0.85);
  font-size: 14px;
  letter-spacing: 4px;
  border-radius: 4px;
  margin: 16px 0;
  font-weight: 500;
  background: rgba(255, 250, 245, 0.5);
  box-shadow: 1px 1px 3px rgba(180, 50, 50, 0.1);
}

/* \u843D\u6B3E\u6837\u5F0F */
.wechat-article .signature {
  text-align: right;
  margin-top: 48px;
  padding-top: 24px;
  border-top: 1px dashed rgba(139, 69, 19, 0.2);
  color: #5a5a5a;
  font-size: 15px;
  letter-spacing: 2px;
}

/* \u6CE8\u91CA/\u6279\u6CE8 */
.wechat-article .note {
  font-size: 14px;
  color: #777;
  padding: 12px 16px;
  background: rgba(139, 69, 19, 0.05);
  border-left: 2px solid rgba(139, 69, 19, 0.3);
  margin: 20px 0;
}

/* \u5DE5\u5177\u7C7B */
.wechat-article .text-center {
  text-align: center;
  text-indent: 0;
}

.wechat-article .text-right {
  text-align: right;
  text-indent: 0;
}

.wechat-article .no-indent {
  text-indent: 0;
}


/* \u54CD\u5E94\u5F0F\u8C03\u6574 */
@media (max-width: 480px) {
  .wechat-article {
    padding: 32px 20px;
  }
  
  .wechat-article h1 {
    font-size: 24px;
    letter-spacing: 4px;
  }
  
  .wechat-article h2 {
    font-size: 20px;
  }
  
  .wechat-article h3 {
    font-size: 17px;
  }
  
  .wechat-article p {
    font-size: 16px;
  }
  
  .wechat-article img {
    border-width: 4px;
  }
}
`,variables:[{name:"primaryColor",type:"color",defaultValue:"rgba(139, 69, 19, 1)",description:"\u4E3B\u8272\u8C03\uFF08\u8D6D\u77F3\u8272\uFF09"},{name:"accentColor",type:"color",defaultValue:"rgba(180, 50, 50, 0.85)",description:"\u5F3A\u8C03\u8272\uFF08\u5370\u7AE0\u7EA2\uFF09"},{name:"textColor",type:"color",defaultValue:"#3a3a3a",description:"\u6B63\u6587\u989C\u8272"},{name:"titleColor",type:"color",defaultValue:"#1a1a1a",description:"\u6807\u9898\u989C\u8272"},{name:"backgroundColor",type:"color",defaultValue:"#fafaf8",description:"\u80CC\u666F\u989C\u8272\uFF08\u5BA3\u7EB8\u8272\uFF09"},{name:"borderColor",type:"color",defaultValue:"rgba(80, 60, 40, 0.3)",description:"\u8FB9\u6846/\u88C5\u9970\u8272"}],defaultStyleSettings:{themeColor:"#1a1a1a",fontSize:17,lineHeight:2.2,textAlign:"justify"}};var Vo={id:"wechat-literary-magazine",name:"\u6587\u5B66\u6742\u5FD7",description:"\u73B0\u4EE3\u6742\u5FD7\u6392\u7248\u7684\u6587\u5B66\u6A21\u677F\uFF0C\u9002\u5408\u4EBA\u7269\u7279\u5199\u3001\u4E66\u8BC4\u4E0E\u6DF1\u5EA6\u8BC4\u8BBA",category:"literary",css:F+`
/* \u6587\u5B66\u6742\u5FD7\u6A21\u677F - Magazine Literary Template */
.wechat-article {
  font-family: "Playfair Display", "Noto Serif SC", "Source Han Serif SC", Georgia, SimSun, serif;
  background: #fefefe;
  padding: 48px 40px;
  max-width: 677px;
  margin: 0 auto;
  position: relative;
  color: #1a1a1a;
}

/* \u6742\u5FD7\u98CE\u683C\u88C5\u9970\u7EBF */
.wechat-article::before {
  content: ' ';
  position: absolute;
  top: 0;
  left: 40px;
  right: 40px;
  height: 4px;
  background: linear-gradient(90deg, #1a1a1a 0%, #1a1a1a 30%, transparent 30%, transparent 35%, #1a1a1a 35%, #1a1a1a 65%, transparent 65%, transparent 70%, #1a1a1a 70%, #1a1a1a 100%);
}

.wechat-article::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 40px;
  right: 40px;
  height: 1px;
  background: #1a1a1a;
}

/* \u6BB5\u843D\u6837\u5F0F */
.wechat-article p {
  font-size: 16px;
  line-height: 2;
  margin: 20px 0;
  color: #2a2a2a;
  text-align: justify;
  letter-spacing: 0.3px;
}

/* \u9996\u5B57\u4E0B\u6C89\u6548\u679C */
.wechat-article p.drop-cap::first-letter {
  float: left;
  font-size: 72px;
  line-height: 0.8;
  padding-right: 12px;
  padding-top: 8px;
  font-weight: 700;
  color: #1a1a1a;
  font-family: "Playfair Display", Georgia, SimSun, serif;
}

/* \u4E00\u7EA7\u6807\u9898 - \u6742\u5FD7\u5C01\u9762\u98CE\u683C */
.wechat-article h1 {
  font-size: 36px;
  text-align: left;
  text-transform: uppercase;
  letter-spacing: 10px;
  margin: 0 0 32px;
  padding: 24px 0;
  color: #0a0a0a;
  font-weight: 700;
  line-height: 1.2;
  border-bottom: 3px double #1a1a1a;
  position: relative;
}

.wechat-article h1::before {
  content: 'FEATURE';
  display: block;
  font-size: 11px;
  letter-spacing: 6px;
  color: #666;
  margin-bottom: 12px;
  font-weight: 500;
}

/* \u4E8C\u7EA7\u6807\u9898 - \u7AE0\u8282\u98CE\u683C */
.wechat-article h2 {
  font-size: 24px;
  color: #1a1a1a;
  margin: 48px 0 20px;
  padding: 0 0 12px 0;
  font-weight: 600;
  letter-spacing: 3px;
  border-bottom: 1px solid #ddd;
  position: relative;
}

.wechat-article h2::before {
  content: '\xA7';
  margin-right: 12px;
  color: #888;
  font-weight: 400;
  display: inline-block;
}

/* \u4E09\u7EA7\u6807\u9898 */
.wechat-article h3 {
  font-size: 20px;
  color: #1a1a1a;
  margin: 36px 0 16px;
  font-weight: 600;
  letter-spacing: 2px;
  text-transform: uppercase;
}

/* \u56DB\u7EA7\u6807\u9898 */
.wechat-article h4 {
  font-size: 17px;
  color: #333;
  margin: 28px 0 12px;
  font-weight: 600;
  font-style: italic;
}

/* \u5F3A\u8C03\u6587\u672C */
.wechat-article strong {
  font-weight: 700;
  color: #0a0a0a;
}

.wechat-article em {
  font-style: italic;
  color: #333;
}

/* \u5F15\u7528\u5757 - \u6742\u5FD7\u62C9\u5F15\u98CE\u683C */
.wechat-article blockquote {
  border: none;
  border-top: 2px solid #1a1a1a;
  border-bottom: 2px solid #1a1a1a;
  padding: 28px 20px;
  margin: 40px 0;
  background: transparent;
  position: relative;
}

.wechat-article blockquote::before {
  content: '"';
  position: absolute;
  top: -20px;
  left: 50%;
  transform: translateX(-50%);
  font-size: 60px;
  color: #ccc;
  font-family: Georgia, SimSun, serif;
  background: #fefefe;
  padding: 0 16px;
  line-height: 1;
}

.wechat-article blockquote p {
  font-size: 20px;
  line-height: 1.7;
  text-align: center;
  font-style: italic;
  color: #1a1a1a;
  margin: 0;
  letter-spacing: 1px;
}

.wechat-article blockquote cite {
  display: block;
  text-align: right;
  margin-top: 16px;
  font-size: 14px;
  color: #666;
  font-style: normal;
  letter-spacing: 2px;
}

/* \u5217\u8868\u6837\u5F0F - \u6742\u5FD7\u7F16\u8F91\u98CE\u683C */
.wechat-article ul,
.wechat-article ol {
  list-style: none;  /* \u53BB\u6389\u5706\u70B9 */
  margin: 28px 0;
  padding: 20px 24px;
  background: linear-gradient(135deg, #fafafa 0%, #f5f5f5 100%);
  border: none;
  border-top: 2px solid #1a1a1a;
  border-bottom: 1px solid #ddd;
  font-size: 16px;
  line-height: 1.8;
  color: #2a2a2a;
}

.wechat-article ul li::before {
  content: '\u25CF';
  color: #1a1a1a;
  font-size: 8px;
  margin-right: 14px;
  display: inline-flex;
  vertical-align: middle;
}

/* \u6709\u5E8F\u5217\u8868 - \u6742\u5FD7\u5E8F\u53F7\u98CE\u683C */
.wechat-article ol {
  counter-reset: magazine-counter;
}

.wechat-article ol li::before {
  counter-increment: magazine-counter;
  content: '0' counter(magazine-counter);
  background: transparent;
  color: #1a1a1a;
  font-size: 14px;
  font-weight: 700;
  font-family: "Playfair Display", Georgia, SimSun, serif;
  letter-spacing: 1px;
  margin-right: 14px;
  display: inline-flex;
  min-width: 24px;
}

.wechat-article ol li{
}

.wechat-article li span,.wechat-article li code,.wechat-article li pre {
  display: inline; 
}

/* \u56FE\u7247\u6837\u5F0F */
.wechat-article img {
  max-width: 100%;
  height: auto !important;
  display: block;
  margin: 36px auto;
}

.wechat-article figure {
  margin: 40px 0;
  position: relative;
}

.wechat-article figure img {
  margin: 0;
}

.wechat-article figcaption {
  font-size: 13px;
  color: #666;
  text-align: center;
  margin-top: 12px;
  font-style: italic;
  letter-spacing: 1px;
}

/* \u94FE\u63A5\u6837\u5F0F */
.wechat-article a {
  color: #1a1a1a;
  text-decoration: underline;
  text-underline-offset: 3px;
  transition: all 0.2s ease;
}

.wechat-article a:hover {
  color: #555;
}

/* \u884C\u5185\u4EE3\u7801 */
.wechat-article code {
  background: #f5f5f5;
  color: #333;
  padding: 2px 8px;
  border-radius: 3px;
  font-family: "SF Mono", Monaco, Consolas, monospace;
  font-size: 0.9em;
}

/* \u4EE3\u7801\u5757 */
.wechat-article pre {
  background: #1a1a1a;
  color: #f5f5f5;
  padding: 24px;
  margin: 32px 0;
  overflow-x: auto;
  font-family: "SF Mono", Monaco, Consolas, monospace;
  font-size: 14px;
  line-height: 1.6;
}

.wechat-article pre code {
  background: none;
  color: inherit;
  padding: 0;
}

/* \u8868\u683C\u6837\u5F0F */
.wechat-article table {
  width: 100%;
  border-collapse: collapse;
  margin: 32px 0;
  font-size: 15px;
}

.wechat-article th {
  background: #1a1a1a;
  color: #fff;
  font-weight: 600;
  padding: 14px 16px;
  text-align: left;
  text-transform: uppercase;
  letter-spacing: 2px;
  font-size: 12px;
}

.wechat-article td {
  padding: 14px 16px;
  border-bottom: 1px solid #eee;
  color: #2a2a2a;
}

.wechat-article tr:last-child td {
  border-bottom: 2px solid #1a1a1a;
}

/* \u5206\u9694\u7EBF */
.wechat-article hr {
  border: none;
  height: auto;
  text-align: center;
  margin: 48px 0;
}

.wechat-article hr::before {
  content: '\u25C6 \u25C6 \u25C6';
  color: #ccc;
  font-size: 10px;
  letter-spacing: 8px;
}

/* \u7279\u5199\u5361\u7247 */
.wechat-article .feature-card {
  display: grid;
  grid-template-columns: 1fr 200px;
  gap: 24px;
  padding: 28px;
  margin: 36px 0;
  background: #f9f9f9;
  border-left: 4px solid #1a1a1a;
}

.wechat-article .feature-card img {
  width: 100%;
  height: auto;
  margin: 0;
}

.wechat-article .feature-card-content h4 {
  margin-top: 0;
  font-size: 18px;
}

/* \u62C9\u5F15\u8BED */
.wechat-article .pull-quote {
  font-size: 22px;
  line-height: 1.5;
  color: #1a1a1a;
  text-align: center;
  padding: 32px 40px;
  margin: 40px -20px;
  background: linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.02) 50%, transparent 100%);
  font-style: italic;
  letter-spacing: 2px;
  position: relative;
}

.wechat-article .pull-quote::before,
.wechat-article .pull-quote::after {
  content: '';
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  width: 60px;
  height: 2px;
  background: #1a1a1a;
}

.wechat-article .pull-quote::before {
  top: 0;
}

.wechat-article .pull-quote::after {
  bottom: 0;
}

/* \u4F5C\u8005\u4FE1\u606F */
.wechat-article .author-bio {
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 24px;
  margin: 40px 0;
  background: #f5f5f5;
  border-left: 3px solid #1a1a1a;
}

.wechat-article .author-bio img {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  margin: 0;
  object-fit: cover;
}

.wechat-article .author-bio-content {
  flex: 1;
}

.wechat-article .author-bio-content h5 {
  margin: 0 0 8px;
  font-size: 16px;
  font-weight: 600;
  letter-spacing: 2px;
}

.wechat-article .author-bio-content p {
  margin: 0;
  font-size: 14px;
  color: #666;
  line-height: 1.6;
}

/* \u8FB9\u680F\u6CE8\u91CA */
.wechat-article .sidebar-note {
  float: right;
  width: 180px;
  margin: 0 -20px 20px 24px;
  padding: 16px;
  background: #f9f9f9;
  font-size: 13px;
  line-height: 1.6;
  color: #555;
  border-top: 2px solid #1a1a1a;
}

/* \u7AE0\u8282\u7F16\u53F7 */
.wechat-article .chapter-num {
  display: block;
  font-size: 72px;
  font-weight: 700;
  color: #eee;
  line-height: 1;
  margin-bottom: -20px;
  font-family: "Playfair Display", Georgia, SimSun, serif;
}

/* \u7ED3\u5C3E\u6807\u8BB0 */
.wechat-article .end-mark {
  text-align: center;
  margin: 48px 0 24px;
  font-size: 24px;
  color: #1a1a1a;
}

/* CTA \u6309\u94AE */
.wechat-article .cta-button {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 14px 32px;
  background: #1a1a1a;
  color: #fff;
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 3px;
  text-transform: uppercase;
  text-decoration: none;
  transition: all 0.2s ease;
}

.wechat-article .cta-button:hover {
  background: #333;
}

/* \u5DE5\u5177\u7C7B */
.wechat-article .text-center {
  text-align: center;
}

.wechat-article .text-small {
  font-size: 14px;
  color: #666;
}

.wechat-article .text-caps {
  text-transform: uppercase;
  letter-spacing: 3px;
}

.wechat-article .highlight {
  background: linear-gradient(180deg, transparent 50%, rgba(255, 230, 0, 0.3) 50%);
}

/* \u54CD\u5E94\u5F0F\u8C03\u6574 */
@media (max-width: 480px) {
  .wechat-article {
    padding: 36px 20px;
  }
  
  .wechat-article::before,
  .wechat-article::after {
    left: 20px;
    right: 20px;
  }
  
  .wechat-article h1 {
    font-size: 28px;
    letter-spacing: 6px;
  }
  
  .wechat-article h2 {
    font-size: 20px;
  }
  
  .wechat-article h3 {
    font-size: 18px;
  }
  
  .wechat-article p {
    font-size: 15px;
  }
  
  .wechat-article .feature-card {
    grid-template-columns: 1fr;
  }
  
  .wechat-article .sidebar-note {
    float: none;
    width: 100%;
    margin: 24px 0;
  }
  
  .wechat-article .pull-quote {
    font-size: 18px;
    padding: 24px 20px;
    margin: 32px 0;
  }
  
  .wechat-article p.drop-cap::first-letter {
    font-size: 56px;
  }
}
`,variables:[{name:"primaryColor",type:"color",defaultValue:"#1a1a1a",description:"\u4E3B\u8272\u8C03\uFF08\u9ED1\u8272\uFF09"},{name:"accentColor",type:"color",defaultValue:"#666666",description:"\u8F85\u52A9\u8272\uFF08\u7070\u8272\uFF09"},{name:"textColor",type:"color",defaultValue:"#2a2a2a",description:"\u6B63\u6587\u989C\u8272"},{name:"titleColor",type:"color",defaultValue:"#0a0a0a",description:"\u6807\u9898\u989C\u8272"},{name:"backgroundColor",type:"color",defaultValue:"#fefefe",description:"\u80CC\u666F\u989C\u8272"},{name:"borderColor",type:"color",defaultValue:"#dddddd",description:"\u8FB9\u6846\u989C\u8272"}],defaultStyleSettings:{themeColor:"#0a0a0a",fontSize:16,lineHeight:2,textAlign:"justify"}};var Go={id:"wechat-ali-orange",name:"\u6A59\u8272",description:"\u57FA\u4E8E\u963F\u91CC\u6A59\u8272\u7CFB\u7684\u73B0\u4EE3\u5316\u5FAE\u4FE1\u516C\u4F17\u53F7\u6A21\u677F\uFF0C\u9002\u7528\u4E8E\u6280\u672F\u6587\u7AE0\u548C\u4EA7\u54C1\u4ECB\u7ECD",css:F+`
/* \u963F\u91CC\u6A59\u6A21\u677F */
.wechat-article {
  font-family: "Helvetica Neue", Helvetica, Arial, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
  font-size: 16px;
  line-height: 1.75;
  color: rgb(36, 41, 46);
  background: rgb(255, 255, 255);
  overflow: hidden;
  max-width: 677px;
  margin: 0 auto;
  padding: 20px 16px;
  overflow-wrap: break-word;
}

/* \u6BB5\u843D\u6837\u5F0F */
.wechat-article p {
  margin: 16px 0;
  font-size: 16px;
  line-height: 2;
  color: rgb(85, 85, 85);
  text-align: justify;
}

/* \u6807\u9898\u6837\u5F0F */
.wechat-article h1 {
  font-size: 24px;
  font-weight: 600;
  color: rgb(51, 51, 51);
  margin: 2em 0 0.8em;
  padding-left: 12px;
  border-left: 3px solid rgb(255, 140, 0);
  line-height: 1.5;
}

.wechat-article h2 {
  font-size: 20px;
  font-weight: 600;
  color: rgb(51, 51, 51);
  margin: 2em 0 0.8em;
  padding-left: 12px;
  border-left: 3px solid rgb(255, 140, 0);
  line-height: 1.5;
}

.wechat-article h3 {
  font-size: 1.15em;
  font-weight: 600;
  color: rgb(51, 51, 51);
  margin: 2em 0 0.8em;
  padding-left: 12px;
  border-left: 3px solid rgb(255, 140, 0);
  line-height: 1.5;
}

.wechat-article h4 {
  font-size: 1.1em;
  font-weight: 600;
  color: rgb(51, 51, 51);
  margin: 1.8em 0 0.6em;
  padding-left: 10px;
  border-left: 2px solid rgb(255, 140, 0);
  line-height: 1.5;
}

/* \u5F3A\u8C03\u6587\u672C */
.wechat-article strong {
  font-weight: 600;
  color: rgb(255, 106, 0);
}

/* \u5F15\u7528\u5757\u6837\u5F0F */
.wechat-article blockquote {
  font-style: italic;
  margin: 24px 0;
  padding: 15px 20px 15px 25px;
  background: rgb(255, 250, 245);
  border-left: 4px solid rgb(255, 106, 0);
  border-radius: 0 8px 8px 0;
  color: rgb(68, 68, 68);
}

.wechat-article blockquote p {
  margin: 0;
  font-size: 15px;
  line-height: 1.75;
}

/* \u5217\u8868\u6837\u5F0F */
.wechat-article ul,
.wechat-article ol {
  list-style: none;
  margin: 16px 0;
  padding: 10px;
  background: rgba(255, 106, 0, 0.03);
  border-radius: 8px;
  border: 1px solid rgba(255, 106, 0, 0.08);
  font-size: 16px;
  line-height: 1.75;
  color: #555555;
}

.wechat-article ul li {
  padding: 5px 0 5px 22px;
  position: relative;
}

.wechat-article ul li::before {
  content: '\u2022';
  color: #ff6a00;
  font-size: 18px;
  display: inline-block;
  width: 20px;
  margin-left: -20px;
  vertical-align: middle;
  margin-top: -2px;
  margin-right: 8px;
}

.wechat-article ol {
  counter-reset: campus;
}

.wechat-article ol li {
  padding: 8px 0 8px 34px;
  position: relative;
}

.wechat-article ol li::before {
  counter-increment: campus;
  content: counter(campus);
  background-color: rgb(255, 106, 0);
  color: white; 
  font-size: 12px; 
  font-weight: 600;
  display: inline-block;
  width: 26px;
  height: 26px;
  margin-left: -34px;
  vertical-align: top;
  margin-top: 2px;
  margin-right: 8px;
  text-align: center;
  line-height: 26px;
  border-radius: 50%;
}
.wechat-article li span,
.wechat-article li code,
.wechat-article li pre { display: inline; }



/* \u56FE\u7247\u6837\u5F0F */
.wechat-article img {
  max-width: 100%;
  width: 677px !important;
  height: auto !important;
  display: block;
  margin: 20px auto;
  border-radius: 4px;
}

.wechat-article .image-center {
  text-align: center;
  margin: 20px 0;
}

/* \u94FE\u63A5\u6837\u5F0F */
.wechat-article a {
  color: rgb(255, 106, 0);
  text-decoration: none;
  font-weight: 500;
}

.wechat-article a:hover {
  text-decoration: underline;
}

/* \u4EE3\u7801\u6837\u5F0F */
.wechat-article code {
  background: rgba(255, 106, 0, 0.1);
  color: rgb(255, 106, 0);
  padding: 2px 6px;
  border-radius: 4px;
  font-family: "SF Mono", Monaco, "Cascadia Code", "Roboto Mono", Consolas, "Courier New", monospace;
  font-size: 0.9em;
}

/* \u8868\u683C\u6837\u5F0F */
.wechat-article table {
  width: 100%;
  border-collapse: collapse;
  margin: 20px 0;
  background: white;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(255, 106, 0, 0.1);
}

.wechat-article th {
  background: rgb(255, 106, 0);
  color: white;
  font-weight: 600;
  padding: 12px;
  text-align: left;
  font-size: 15px;
}

.wechat-article td {
  padding: 12px;
  border-bottom: 1px solid #f0f0f0;
  font-size: 15px;
  color: rgb(85, 85, 85);
}

.wechat-article tr:last-child td {
  border-bottom: none;
}

.wechat-article tr:nth-child(even) {
  background-color: rgba(255, 106, 0, 0.02);
}

/* \u5206\u9694\u7EBF */
.wechat-article hr {
  border: none;
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(255, 106, 0, 0.3), transparent);
  margin: 30px 0;
}

/* \u5DE5\u5177\u7C7B */
.wechat-article .text-center {
  text-align: center;
}

.wechat-article .text-orange {
  color: rgb(255, 106, 0);
}

.wechat-article .highlight-orange {
  color: rgb(255, 106, 0);
  font-weight: 600;
}

.wechat-article .bg-orange-light {
  background: rgba(255, 106, 0, 0.05);
  padding: 12px;
  border-radius: 6px;
  border-left: 3px solid rgb(255, 106, 0);
}

/* \u54CD\u5E94\u5F0F\u8C03\u6574 */
@media (max-width: 480px) {
  .wechat-article {
    padding: 15px 12px;
    font-size: 15px;
  }
  
  .wechat-article h1 {
    font-size: 20px;
  }
  
  .wechat-article h2 {
    font-size: 18px;
  }
  
  .wechat-article h3 {
    font-size: 16px;
  }
  
  .wechat-article img {
    width: 100% !important;
  }
  
  .wechat-article .numbered-item,
  .wechat-article .bullet-item {
    font-size: 15px;
  }
}
`,variables:[{name:"primaryColor",type:"color",defaultValue:"#FF6A00",description:"\u4E3B\u8272\u8C03\u6A59\u8272"},{name:"accentColor",type:"color",defaultValue:"rgb(255, 140, 0)",description:"\u5F3A\u8C03\u8272\u6A59\u8272"},{name:"textColor",type:"color",defaultValue:"rgb(85, 85, 85)",description:"\u6B63\u6587\u989C\u8272"},{name:"titleColor",type:"color",defaultValue:"#333333",description:"\u6807\u9898\u989C\u8272"},{name:"backgroundColor",type:"color",defaultValue:"rgb(255, 255, 255)",description:"\u80CC\u666F\u989C\u8272"}],defaultStyleSettings:{themeColor:"",fontSize:16,lineHeight:1.8,textAlign:"justify"}};var jo={id:"wechat-lakeblue",name:"Lake Blue",description:"\u57FA\u4E8E\u84DD\u8272\u98CE\u683C\u7684\u5FAE\u4FE1\u516C\u4F17\u53F7\u6A21\u677F\uFF0C\u6E05\u65B0\u6DE1\u96C5",category:"blue-series",css:F+`
/* Lake Blue \u6A21\u677F */
.wechat-article {
  font-family: -apple-system-font, BlinkMacSystemFont, "Helvetica Neue", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei UI", "Microsoft YaHei", Arial, sans-serif;
  font-size: 16px;
  line-height: 1.8;
  color: rgb(0, 0, 0);
  background-color: #fff;
}

/* \u6807\u9898\u6837\u5F0F */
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
/* \u6BB5\u843D\u6837\u5F0F */
.wechat-article p {
  margin: 8px 0;
  font-size: 16px;
  line-height: 1.8;
  color: rgb(0, 0, 0);
  text-align: justify;
}

/* \u94FE\u63A5\u6837\u5F0F */
.wechat-article a {
  color: rgb(37, 132, 181);
  font-weight: bold;
  border-bottom: 1px solid rgb(37, 132, 181);
  text-decoration: none;
}

/* \u5F15\u7528\u5757\u6837\u5F0F */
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

/* \u56FE\u7247\u6837\u5F0F */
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

/* \u5217\u8868\u6837\u5F0F */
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

/* \u5D4C\u5957\u5217\u8868\u6837\u5F0F */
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
`,variables:[{name:"primaryColor",type:"color",defaultValue:"rgb(37, 132, 181)",description:"\u4E3B\u8272\u8C03\u84DD\u8272"},{name:"secondaryColor",type:"color",defaultValue:"rgb(159, 205, 208)",description:"\u6B21\u8981\u8272\u8C03\u9752\u8272"},{name:"textColor",type:"color",defaultValue:"rgb(0, 0, 0)",description:"\u6587\u5B57\u989C\u8272"}]};var Xo={id:"wechat-classic-blue",name:"\u7ECF\u5178\u84DD\u8272\u5546\u52A1",description:"\u7ECF\u5178\u84DD\u8272\u5546\u52A1\u98CE\u683C\uFF0C\u7B80\u6D01\u5927\u6C14",category:"blue-series",css:F+`
/* Classic Blue \u6A21\u677F */
.wechat-article {
  font-family: -apple-system-font, BlinkMacSystemFont, "Helvetica Neue", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei UI", "Microsoft YaHei", Arial, sans-serif;
  font-size: 16px;
  line-height: 1.8;
  color: #333;
  background-color: #fff;
}

/* \u6807\u9898\u6837\u5F0F */
.wechat-article h1 {
  margin: 30px 0 20px;
  padding-bottom: 10px;
  font-size: 22px;
  font-weight: bold;
  color: rgb(30, 136, 229);
  border-bottom: 2px solid rgb(30, 136, 229);
  text-align: center;
  line-height: 1.4;
}

.wechat-article h1 span {
  font-size: inherit;
  color: inherit;
}

.wechat-article h2 {
  margin: 40px 0 20px;
  padding: 5px 15px;
  font-size: 18px;
  font-weight: bold;
  color: #fff;
  background: linear-gradient(90deg, rgb(30, 136, 229), rgb(66, 165, 245));
  border-radius: 4px;
  display: inline-block;
  line-height: 1.4;
  box-shadow: 0 2px 4px rgba(30, 136, 229, 0.2);
}

.wechat-article h3 {
  margin: 30px 0 15px;
  padding-left: 12px;
  font-size: 17px;
  font-weight: bold;
  color: rgb(30, 136, 229);
  border-left: 5px solid rgb(30, 136, 229);
  line-height: 1.4;
}

/* \u6BB5\u843D\u6837\u5F0F */
.wechat-article p {
  margin: 15px 0;
  font-size: 16px;
  line-height: 1.8;
  color: #333;
  text-align: justify;
}

/* \u94FE\u63A5\u6837\u5F0F */
.wechat-article a {
  color: rgb(30, 136, 229);
  text-decoration: none;
  border-bottom: 1px solid rgba(30, 136, 229, 0.3);
  transition: border-color 0.2s;
}

.wechat-article a:hover {
  border-bottom-color: rgb(30, 136, 229);
}

/* \u5F15\u7528\u5757\u6837\u5F0F */
.wechat-article blockquote {
  margin: 20px 0;
  padding: 15px 20px;
  font-size: 15px;
  color: #555;
  background-color: rgba(30, 136, 229, 0.05);
  border-left: 4px solid rgb(30, 136, 229);
  border-radius: 0 4px 4px 0;
}

.wechat-article blockquote strong {
  color: rgb(30, 136, 229);
}

/* \u56FE\u7247\u6837\u5F0F */
.wechat-article img {
  display: block;
  margin: 20px auto;
  max-width: 100%;
  border-radius: 6px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
}

.wechat-article figure {
  margin: 25px 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}

.wechat-article figcaption {
  margin-top: 10px;
  font-size: 14px;
  color: #888;
  text-align: center;
}

/* \u5217\u8868\u6837\u5F0F */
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

/* \u5D4C\u5957\u5217\u8868\u6837\u5F0F */
.wechat-article ul ul,
.wechat-article ol ul,
.wechat-article ul ol,
.wechat-article ol ol {
  margin: 5px 0;
  padding-left: 20px;
}

.wechat-article ul li::marker {
  color: rgb(30, 136, 229);
}

.wechat-article ol li::marker {
  color: #000;
  font-weight: bold;
}
.wechat-article li span, .wechat-article li section, .wechat-article li strong {
  display: inline; 
}



/* \u4EE3\u7801\u5757\u6837\u5F0F */
.wechat-article pre {
  margin: 15px 0;
  padding: 15px;
  background: #282c34;
  color: #abb2bf;
  border-radius: 6px;
  overflow-x: auto;
  font-family: Consolas, Monaco, "Andale Mono", "Ubuntu Mono", monospace;
  font-size: 14px;
  line-height: 1.5;
}

.wechat-article code {
  padding: 2px 5px;
  background-color: rgba(30, 136, 229, 0.1);
  color: rgb(30, 136, 229);
  border-radius: 3px;
  font-family: Consolas, Monaco, monospace;
  font-size: 14px;
}

.wechat-article pre code {
  padding: 0;
  background-color: transparent;
  color: inherit;
}

/* \u8868\u683C\u6837\u5F0F */
.wechat-article table {
  width: 100%;
  margin: 20px 0;
  border-collapse: collapse;
  font-size: 14px;
  border: 1px solid #eee;
}

.wechat-article th, .wechat-article td {
  padding: 10px 15px;
  border: 1px solid #eee;
  text-align: left;
}

.wechat-article th {
  background-color: rgb(30, 136, 229);
  color: #fff;
  font-weight: bold;
  border-color: rgb(30, 136, 229);
}

.wechat-article tr:nth-child(even) {
  background-color: rgba(30, 136, 229, 0.03);
}

/* \u5206\u5272\u7EBF */
.wechat-article hr {
  margin: 40px 0;
  border: 0;
  height: 1px;
  background-image: linear-gradient(to right, rgba(30, 136, 229, 0), rgb(30, 136, 229), rgba(30, 136, 229, 0));
}

`,variables:[{name:"primaryColor",type:"color",defaultValue:"rgb(30, 136, 229)",description:"\u4E3B\u8272\u8C03\u84DD\u8272"},{name:"secondaryColor",type:"color",defaultValue:"rgb(66, 165, 245)",description:"\u6B21\u8981\u8272\u8C03\u6D45\u84DD"},{name:"textColor",type:"color",defaultValue:"#333333",description:"\u6587\u5B57\u989C\u8272"}],defaultStyleSettings:{themeColor:"",fontSize:16,lineHeight:1.8,textAlign:"justify"}};var Qo={id:"wechat-classic-blue-pdf",name:"\u7ECF\u5178\u84DD\u8272\u5546\u52A1PDF\u7248",description:"\u7ECF\u5178\u84DD\u8272\u5546\u52A1\u98CE\u683C\uFF0C\u9488\u5BF9 PDF \u5BFC\u51FA\u4F18\u5316",category:"blue-series",css:F+`
/* Classic Blue PDF \u6A21\u677F */
.wechat-article {
  font-family: -apple-system-font, BlinkMacSystemFont, "Helvetica Neue", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei UI", "Microsoft YaHei", Arial, sans-serif;
  font-size: 16px;
  line-height: 1.8;
  color: #333;
  background-color: #fff;
}

/* \u6807\u9898\u6837\u5F0F */
.wechat-article h1 {
  margin: 10px 0 10px;
  padding-bottom: 10px;
  font-size: 22px;
  font-weight: bold;
  color: rgb(30, 136, 229);
  text-align: center;
  line-height: 1.4;
}

.wechat-article h1 span {
  font-size: inherit;
  color: inherit;
}

.wechat-article h2 {
  margin: 15px 0 15px;
  padding: 5px 15px;
  font-size: 18px;
  font-weight: bold;
  color: #fff;
  background: linear-gradient(90deg, rgb(30, 136, 229), rgb(66, 165, 245));
  border-radius: 4px;
  display: inline-block;
  line-height: 1.4;
  box-shadow: 0 2px 4px rgba(30, 136, 229, 0.2);
}

.wechat-article h3 {
  margin: 30px 0 15px;
  padding-left: 12px;
  font-size: 17px;
  font-weight: bold;
  color: rgb(30, 136, 229);
  border-left: 5px solid rgb(30, 136, 229);
  line-height: 1.4;
}

/* h4 \u2014 \u5E95\u8272\u6761 */
.wechat-article h4 {
  font-size: 16px;
  font-weight: 600;
  color: #2d8cf0;
  margin: 28px 0 14px;
  padding: 8px 14px; 
  background: #f0f7ff;
  border-radius: 6px;
  line-height: 1.5; /* \u5EFA\u8BAE\u52A0\u4E0A\u884C\u9AD8\uFF0C\u8BA9\u6587\u5B57\u770B\u8D77\u6765\u66F4\u900F\u6C14 */
}

/* h5 \u2014 \u5706\u70B9\u6807\u8BB0 + \u5E95\u7EBF */
.wechat-article h5 {
  font-size: 15px;
  font-weight: 600;
  color: #3a7bd5;
  margin: 24px 0 12px;
  padding: 0 0 6px 18px;
  position: relative;
  line-height: 1.5;
}

.wechat-article h5::before {
  content: '';
  position: absolute;
  left: 0;
  top: calc(50% - 3px);
  transform: translateY(-50%);
  width: 8px;
  height: 8px;
  background: linear-gradient(135deg, #3b82f6, #1e88e5);
  border-radius: 50%;
}

/* \u6BB5\u843D\u6837\u5F0F */
.wechat-article p {
  margin: 15px 0;
  font-size: 16px;
  line-height: 1.8;
  color: #333;
  text-align: justify;
  text-indent: 2em;
}

/* \u94FE\u63A5\u6837\u5F0F */
.wechat-article a {
  color: rgb(30, 136, 229);
  text-decoration: none;
  border-bottom: 1px solid rgba(30, 136, 229, 0.3);
  transition: border-color 0.2s;
}

.wechat-article a:hover {
  border-bottom-color: rgb(30, 136, 229);
}

/* \u5F15\u7528\u5757\u6837\u5F0F */
.wechat-article blockquote {
  margin: 20px 0;
  padding: 15px 20px;
  font-size: 15px;
  color: #555;
  background-color: rgba(30, 136, 229, 0.05);
  border-left: 4px solid rgb(30, 136, 229);
  border-radius: 0 4px 4px 0;
}

.wechat-article blockquote strong {
  color: rgb(30, 136, 229);
}

/* \u56FE\u7247\u6837\u5F0F */
.wechat-article img {
  display: block;
  margin: 20px auto;
  max-width: 100%;
  border-radius: 6px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
}

.wechat-article figure {
  margin: 25px 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}

.wechat-article figcaption {
  margin-top: 10px;
  font-size: 14px;
  color: #888;
  text-align: center;
}

/* \u5217\u8868 */
.wechat-article ul,
.wechat-article ol {
  list-style: none;
  margin: 20px 0;
  padding: 14px 18px;
  background: #f1f5f9;
  border: none;
  border-radius: 8px;
  font-size: 15px;
  line-height: 1.75;
  color: #374151;
}

.wechat-article ul li {
  padding: 5px 0 5px 22px;
  position: relative;
}

.wechat-article ul li::before {
  content: ' ';
  display: inline-block;
  width: 20px;
  margin-left: -20px;
  width: 8px;
  height: 8px;
  background: linear-gradient(135deg, #3b82f6, #06b6d4);
  border-radius: 2px;
  transform: rotate(45deg);
  vertical-align: middle;
  margin-top: -3px;
  margin-right: 8px; 
}

.wechat-article ol {
  counter-reset: blueprint-counter;
}

.wechat-article ol li {
  padding: 5px 0 5px 30px;
  position: relative;
}

.wechat-article ol li::before {
  counter-increment: blueprint-counter;
  content: counter(blueprint-counter);
  font-weight: 700;
  color: #fff;
  background: linear-gradient(135deg, #3b82f6, #06b6d4);
  font-family: -apple-system, "Segoe UI", "Microsoft YaHei", sans-serif;
  display: inline-block;
  width: 22px;
  height: 22px;
  margin-left: -30px;
  vertical-align: top;
  margin-top: 2px;
  margin-right: 8px; 
  text-align: center;
  line-height: 22px;
  font-size: 11px;
  border-radius: 6px;
}

.wechat-article li span,
.wechat-article li code,
.wechat-article li pre {
  display: inline;
}

/* \u4EE3\u7801\u5757\u6837\u5F0F */
.wechat-article pre {
  margin: 15px 0;
  padding: 15px;
  background: #282c34;
  color: #abb2bf;
  border-radius: 6px;
  overflow-x: auto;
  font-family: Consolas, Monaco, "Andale Mono", "Ubuntu Mono", monospace;
  font-size: 14px;
  line-height: 1.5;
}

.wechat-article code {
  padding: 2px 5px;
  background-color: rgba(30, 136, 229, 0.1);
  color: rgb(30, 136, 229);
  border-radius: 3px;
  font-family: Consolas, Monaco, monospace;
  font-size: 14px;
}

.wechat-article pre code {
  padding: 0;
  background-color: transparent;
  color: inherit;
}

/* \u8868\u683C\u6837\u5F0F */
.wechat-article table {
  width: 100%;
  margin: 20px 0;
  border-collapse: collapse;
  font-size: 14px;
  border: 1px solid #eee;
}

.wechat-article th, .wechat-article td {
  padding: 10px 15px;
  border: 1px solid #eee;
  text-align: left;
}

.wechat-article th {
  background-color: rgb(30, 136, 229) !important;
  color: #fff;
  font-weight: bold;
  text-align: center !important;
  border-color: rgb(30, 136, 229);
}

.wechat-article tr:nth-child(even) {
  background-color: rgba(30, 136, 229, 0.03);
}

/* \u5206\u9694\u7EBF */
.wechat-article hr {
  border: none;
  height: 1px;
  background: linear-gradient(90deg, transparent, #cbd5e1, transparent);
  margin: 32px 0;
}


/* PDF \u6253\u5370\u4F18\u5316 */
@media print {
  .wechat-article {
    max-width: 100%;
    padding: 0;
  }
  .wechat-article img {
    max-width: 100%;
    box-shadow: none;
  }
  .wechat-article table {
    box-shadow: none;
  }
}

`,variables:[{name:"primaryColor",type:"color",defaultValue:"rgb(30, 136, 229)",description:"\u4E3B\u8272\u8C03\u84DD\u8272"},{name:"secondaryColor",type:"color",defaultValue:"rgb(66, 165, 245)",description:"\u6B21\u8981\u8272\u8C03\u6D45\u84DD"},{name:"textColor",type:"color",defaultValue:"#333333",description:"\u6587\u5B57\u989C\u8272"}],defaultStyleSettings:{themeColor:"",fontSize:16,lineHeight:1.8,textAlign:"justify"}};var $o={id:"wechat-basic-simple",name:"\u6781\u7B80\u4E3B\u4E49",description:"\u6781\u7B80\u4E3B\u4E49\u98CE\u683C\uFF0C\u9ED1\u767D\u914D\u8272\uFF0C\u4E13\u6CE8\u4E8E\u5185\u5BB9\u9605\u8BFB",category:"basic",css:F+`
/* Simple Basic \u6A21\u677F */
.wechat-article {
  font-family: -apple-system-font, BlinkMacSystemFont, "Helvetica Neue", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei UI", "Microsoft YaHei", Arial, sans-serif;
  font-size: 16px;
  line-height: 1.8;
  color: #2c3e50;
  background-color: #fff;
}

/* \u6807\u9898\u6837\u5F0F */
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

/* \u6BB5\u843D\u6837\u5F0F */
.wechat-article p {
  margin: 16px 0;
  text-align: justify;
}

/* \u94FE\u63A5\u6837\u5F0F */
.wechat-article a {
  color: #000;
  text-decoration: underline;
  text-decoration-thickness: 1px;
  text-underline-offset: 2px;
}

/* \u5F15\u7528\u5757\u6837\u5F0F */
.wechat-article blockquote {
  margin: 20px 0;
  padding: 15px 20px;
  border-left: 4px solid #000;
  background-color: #f9f9f9;
  color: #555;
  font-style: italic;
}

/* \u5217\u8868\u6837\u5F0F */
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

/* \u5D4C\u5957\u5217\u8868\u6837\u5F0F */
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
`,variables:[{name:"primaryColor",type:"color",defaultValue:"#000000",description:"\u4E3B\u8272\u8C03"}],defaultStyleSettings:{themeColor:"#000000",fontSize:16,lineHeight:1.8,textAlign:"justify"}};var Ko={id:"wechat-business-pro",name:"\u5546\u52A1\u98CE",description:"\u9AD8\u7AEF\u5546\u52A1\u98CE\u683C\uFF0C\u91D1\u84DD\u914D\u8272\uFF0C\u7A33\u91CD\u4E13\u4E1A",category:"business",css:F+`
/* Professional Business \u6A21\u677F */
.wechat-article {
  font-family: "Optima", "Microsoft YaHei", sans-serif;
  font-size: 16px;
  line-height: 1.8;
  color: #333;
  background-color: #fff;
}

/* \u6807\u9898\u6837\u5F0F */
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

/* \u6BB5\u843D\u6837\u5F0F */
.wechat-article p {
  margin: 16px 0;
  text-align: justify;
}

/* \u94FE\u63A5\u6837\u5F0F */
.wechat-article a {
  color: #1a237e;
  text-decoration: none;
  border-bottom: 1px solid #c5a96f;
}

/* \u5F15\u7528\u5757\u6837\u5F0F */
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

/* \u5217\u8868\u6837\u5F0F */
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

/* \u5D4C\u5957\u5217\u8868\u6837\u5F0F */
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
`,variables:[{name:"primaryColor",type:"color",defaultValue:"#1a237e",description:"\u4E3B\u8272\u8C03\u6DF1\u84DD"},{name:"accentColor",type:"color",defaultValue:"#c5a96f",description:"\u5F3A\u8C03\u8272\u91D1\u8272"}],defaultStyleSettings:{themeColor:"",fontSize:16,lineHeight:1.8,textAlign:"justify"}};var Zo={id:"wechat-literary-classic",name:"Classic Literary",description:"\u7ECF\u5178\u6587\u5B66\u98CE\u683C\uFF0C\u886C\u7EBF\u5B57\u4F53\uFF0C\u7EB8\u8D28\u8D28\u611F",category:"literary",css:F+`
/* Classic Literary \u6A21\u677F */
.wechat-article {
  font-family: "Songti SC", "SimSun", "STSong", "Times New Roman", serif;
  font-size: 17px;
  line-height: 1.9;
  color: #4a4a4a;
  background-color: #fdfbf7;
}

/* \u6807\u9898\u6837\u5F0F */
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
  content: "\u2726";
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

/* \u6BB5\u843D\u6837\u5F0F */
.wechat-article p {
  margin: 20px 0;
  text-align: justify;
  text-indent: 2em;
}

/* \u94FE\u63A5\u6837\u5F0F */
.wechat-article a {
  color: #8b4513;
  text-decoration: none;
  border-bottom: 1px solid #8b4513;
}

/* \u5F15\u7528\u5757\u6837\u5F0F */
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
  content: "\u201C";
  font-size: 60px;
  color: #e0d6c8;
  position: absolute;
  top: -20px;
  left: 0;
  font-family: serif;
}

.wechat-article blockquote::after {
  content: "\u201D";
  font-size: 60px;
  color: #e0d6c8;
  position: absolute;
  bottom: -40px;
  right: 0;
  font-family: serif;
}

/* \u5217\u8868\u6837\u5F0F */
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

/* \u5D4C\u5957\u5217\u8868\u6837\u5F0F */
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
`,variables:[{name:"primaryColor",type:"color",defaultValue:"#8b4513",description:"\u4E3B\u8272\u8C03\u68D5\u8272"},{name:"backgroundColor",type:"color",defaultValue:"#fdfbf7",description:"\u80CC\u666F\u8272\u7C73\u767D"}]};var Jo={id:"wechat-lifestyle-fresh",name:"\u6E05\u65B0\u751F\u6D3B",description:"\u6E05\u65B0\u751F\u6D3B\u98CE\u683C\uFF0C\u9A6C\u5361\u9F99\u914D\u8272\uFF0C\u5706\u6DA6\u6D3B\u6CFC",category:"lifestyle",css:F+`
/* Fresh Lifestyle \u6A21\u677F */
.wechat-article {
  font-family: "PingFang SC", "Microsoft YaHei", sans-serif;
  font-size: 16px;
  line-height: 1.8;
  color: #555;
  background-color: #fff;
}

/* \u6807\u9898\u6837\u5F0F */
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

/* \u6BB5\u843D\u6837\u5F0F */
.wechat-article p {
  margin: 15px 0;
  text-align: justify;
}

/* \u94FE\u63A5\u6837\u5F0F */
.wechat-article a {
  color: #ff7f50;
  text-decoration: none;
  border-bottom: 2px solid #ffccbc;
}

/* \u5F15\u7528\u5757\u6837\u5F0F */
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
  content: "\u25CF ";
}

/* \u56FE\u7247\u6837\u5F0F */
.wechat-article img {
  border-radius: 15px;
  box-shadow: 0 4px 10px rgba(0,0,0,0.1);
  border: 4px solid #fff;
}
/* \u5217\u8868\u6837\u5F0F */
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

/* \u5D4C\u5957\u5217\u8868\u6837\u5F0F */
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
`,variables:[{name:"primaryColor",type:"color",defaultValue:"#ff7f50",description:"\u4E3B\u8272\u8C03\u73CA\u745A\u6A59"},{name:"secondaryColor",type:"color",defaultValue:"#4db6ac",description:"\u6B21\u8981\u8272\u8C03\u8584\u8377\u7EFF"}],defaultStyleSettings:{themeColor:"",fontSize:16,lineHeight:1.8,textAlign:"justify"}};var e0={id:"wechat-education-academic",name:"Academic Notes",description:"\u5B66\u672F\u7B14\u8BB0\u98CE\u683C\uFF0C\u7B14\u8BB0\u672C\u6837\u5F0F\uFF0C\u91CD\u70B9\u7A81\u51FA",category:"education",css:F+`
/* Academic Notes \u6A21\u677F */
.wechat-article {
  font-family: "Times New Roman", "Songti SC", SimSun, serif;
  font-size: 16px;
  line-height: 1.8;
  color: #333;
  background-color: #fff;
  background-image: linear-gradient(#e1f5fe 1px, transparent 1px);
  background-size: 100% 30px;
}

/* \u6807\u9898\u6837\u5F0F */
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
  content: "\xA7 ";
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
  content: "\u2022 ";
  color: #1976d2;
  display: inline-block;
}

/* \u6BB5\u843D\u6837\u5F0F */
.wechat-article p {
  margin: 15px 0;
  text-align: justify;
  background: rgba(255, 255, 255, 0.6);
}

/* \u94FE\u63A5\u6837\u5F0F */
.wechat-article a {
  color: #1976d2;
  text-decoration: underline;
}

/* \u5F15\u7528\u5757\u6837\u5F0F */
.wechat-article blockquote {
  margin: 20px 0;
  padding: 15px;
  border-left: 4px solid #fbc02d;
  background-color: #fff9c4;
  color: #555;
  box-shadow: 2px 2px 5px rgba(0,0,0,0.1);
}

/* \u5217\u8868\u6837\u5F0F */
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

/* \u5D4C\u5957\u5217\u8868\u6837\u5F0F */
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

/* \u8868\u683C\u6837\u5F0F */
.wechat-article table {
  background: #fff;
  border: 2px solid #333;
}
`,variables:[{name:"primaryColor",type:"color",defaultValue:"#1976d2",description:"\u4E3B\u8272\u8C03\u84DD\u8272"},{name:"accentColor",type:"color",defaultValue:"#d32f2f",description:"\u5F3A\u8C03\u8272\u7EA2\u8272"}]};var t0={id:"wechat-macaron-pink",name:"\u9A6C\u5361\u9F99\xB7\u871C\u6843\u7C89",description:"\u751C\u7F8E\u67D4\u548C\u7684\u871C\u6843\u7C89\u8272\u7CFB\uFF0C\u5706\u6DA6\u6E29\u67D4\u7684\u89C6\u89C9\u611F\u53D7\uFF0C\u9002\u5408\u60C5\u611F\u6587\u7AE0\u3001\u7F8E\u5986\u5206\u4EAB\u4E0E\u5973\u6027\u8BDD\u9898",category:"macaron",css:F+`
/* \u9A6C\u5361\u9F99\u871C\u6843\u7C89\u6A21\u677F */
.wechat-article {
  font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
  background: #fff8f8;
  padding: 40px 36px;
  max-width: 677px;
  margin: 0 auto;
  color: #5a4a4e;
}

/* \u6BB5\u843D */
.wechat-article p {
  font-size: 15px;
  line-height: 1.9;
  margin: 16px 0;
  color: #5a4a4e;
  text-align: justify;
}

/* \u4E00\u7EA7\u6807\u9898 */
.wechat-article h1 {
  font-size: 22px;
  font-weight: 700;
  color: #fff;
  margin: 0 0 24px;
  padding: 14px 24px;
  text-align: center;
  background: linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%);
  border-radius: 24px;
  border: none;
  box-shadow: 0 4px 12px rgba(255, 154, 158, 0.25);
}

/* \u4E8C\u7EA7\u6807\u9898 */
.wechat-article h2 {
  font-size: 18px;
  font-weight: 600;
  color: #e8707a;
  margin: 32px 0 14px;
  padding: 8px 0 8px 14px;
  border-left: 4px solid #ff9a9e;
  background: linear-gradient(90deg, #fff0f0 0%, transparent 100%);
  border-radius: 0 8px 8px 0;
}

/* \u4E09\u7EA7\u6807\u9898 */
.wechat-article h3 {
  font-size: 16px;
  font-weight: 600;
  color: #e8707a;
  margin: 24px 0 10px;
  padding-left: 18px;
  position: relative;
}

.wechat-article h3::before {
  content: '\u2665';
  position: absolute;
  left: 0;
  color: #fecfef;
  font-size: 12px;
  top: 3px;
  display: inline-block;
}

/* \u56DB\u7EA7\u6807\u9898 */
.wechat-article h4 {
  font-size: 15px;
  font-weight: 600;
  color: #c07080;
  margin: 20px 0 8px;
}

/* \u5F3A\u8C03 */
.wechat-article strong { font-weight: 600; color: #d4606a; }
.wechat-article em { font-style: italic; color: #8a6a6e; }

/* \u5F15\u7528 */
.wechat-article blockquote {
  border: none;
  padding: 18px 22px;
  margin: 24px 0;
  background: linear-gradient(135deg, #fff0f0 0%, #ffeef5 100%);
  border-radius: 14px;
  border-left: 4px solid #fecfef;
}

.wechat-article blockquote p {
  font-size: 14.5px;
  line-height: 1.8;
  color: #8a6a6e;
  margin: 4px 0;
}

/* \u5217\u8868 */
.wechat-article ul,
.wechat-article ol {
  list-style: none;
  margin: 18px 0;
  padding: 14px 18px;
  background: #fff5f5;
  border: none;
  border-radius: 12px;
  font-size: 15px;
  line-height: 1.85;
  color: #5a4a4e;
}

.wechat-article ul li {
  padding: 4px 0 4px 22px;
  position: relative;
}

.wechat-article ul li::before {
  content: '\u25CF';
  color: #ff9a9e;
  font-size: 8px;
  display: inline-block;
  width: 20px;
  margin-left: -20px;
}

.wechat-article ol { counter-reset: macaron-pk; }
.wechat-article ol li {
  padding: 4px 0 4px 30px;
  position: relative;
}

.wechat-article ol li::before {
  counter-increment: macaron-pk;
  content: counter(macaron-pk);
  font-weight: 700;
  color: #fff;
  background: #ff9a9e;
  display: inline-block;
  width: 22px;
  height: 22px;
  margin-left: -30px;
  vertical-align: top;
  margin-top: 2px;
  margin-right: 8px; 
  text-align: center;
  line-height: 22px;
  font-size: 11px;
  border-radius: 50%;
}

.wechat-article li span,
.wechat-article li code,
.wechat-article li pre { display: inline; }

/* \u94FE\u63A5 */
.wechat-article a {
  color: #e8707a;
  text-decoration: none;
  border-bottom: 1px dashed #fecfef;
}

/* \u884C\u5185\u4EE3\u7801 */
.wechat-article code {
  background: #fff0f0;
  color: #d4606a;
  padding: 2px 7px;
  border-radius: 6px;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 0.87em;
}

/* \u4EE3\u7801\u5757 */
.wechat-article pre {
  background: #2b2026;
  color: #f0d8dc;
  padding: 20px 22px;
  margin: 24px 0;
  overflow-x: auto;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 13px;
  line-height: 1.7;
  border-radius: 12px;
  border: 1px solid #3d2a30;
}

.wechat-article pre code {
  background: none;
  color: inherit;
  padding: 0;
  border-radius: 0;
}

/* \u8868\u683C */
.wechat-article table {
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
  margin: 24px 0;
  font-size: 14px;
  border-radius: 12px;
  overflow: hidden;
  border: 1px solid #fde0e0;
}

.wechat-article th {
  background: linear-gradient(135deg, #ff9a9e, #fecfef);
  color: #fff;
  font-weight: 600;
  padding: 11px 14px;
  text-align: left;
  font-size: 13px;
}

.wechat-article td {
  padding: 10px 14px;
  border-bottom: 1px solid #fde8e8;
  color: #5a4a4e;
}

.wechat-article tr:nth-child(even) { background: #fff5f5; }
.wechat-article tr:last-child td { border-bottom: none; }

/* \u56FE\u7247 */
.wechat-article img {
  max-width: 100%;
  height: auto !important;
  display: block;
  margin: 24px auto;
  border-radius: 14px;
  box-shadow: 0 4px 14px rgba(255, 154, 158, 0.15);
}

/* \u5206\u9694\u7EBF */
.wechat-article hr {
  border: none;
  height: auto;
  margin: 32px 0;
  text-align: center;
}

.wechat-article hr::before {
  content: '\u2661  \u2661  \u2661';
  color: #fecfef;
  font-size: 12px;
  letter-spacing: 4px;
}

/* \u9AD8\u4EAE */
.wechat-article .highlight {
  background: linear-gradient(180deg, transparent 55%, rgba(255, 154, 158, 0.18) 55%);
}

@media (max-width: 480px) {
  .wechat-article { padding: 32px 20px; }
  .wechat-article h1 { font-size: 20px; padding: 12px 20px; }
}
`,variables:[{name:"primaryColor",type:"color",defaultValue:"#ff9a9e",description:"\u4E3B\u8272\u8C03\uFF08\u871C\u6843\u7C89\uFF09"},{name:"secondaryColor",type:"color",defaultValue:"#fecfef",description:"\u6B21\u8981\u8272\uFF08\u6D45\u7C89\uFF09"}],defaultStyleSettings:{themeColor:"#ff9a9e",fontSize:15,lineHeight:1.9,textAlign:"justify"}};var r0={id:"wechat-macaron-blue",name:"\u9A6C\u5361\u9F99\xB7\u5929\u7A7A\u84DD",description:"\u6E05\u65B0\u660E\u4EAE\u7684\u5929\u7A7A\u84DD\u8272\u7CFB\uFF0C\u901A\u900F\u8F7B\u76C8\u7684\u9605\u8BFB\u4F53\u9A8C\uFF0C\u9002\u5408\u79D1\u666E\u6587\u7AE0\u3001\u804C\u573A\u5206\u4EAB\u4E0E\u6548\u7387\u5DE5\u5177\u63A8\u8350",category:"macaron",css:F+`
/* \u9A6C\u5361\u9F99\u5929\u7A7A\u84DD\u6A21\u677F */
.wechat-article {
  font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
  background: #f6fbff;
  padding: 40px 36px;
  max-width: 677px;
  margin: 0 auto;
  color: #3d5168;
}

/* \u6BB5\u843D */
.wechat-article p {
  font-size: 15px;
  line-height: 1.9;
  margin: 16px 0;
  color: #3d5168;
  text-align: justify;
}

/* \u4E00\u7EA7\u6807\u9898 */
.wechat-article h1 {
  font-size: 22px;
  font-weight: 700;
  color: #fff;
  margin: 0 0 24px;
  padding: 14px 24px;
  text-align: center;
  background: linear-gradient(135deg, #74b9ff 0%, #a1c4fd 100%);
  border-radius: 24px;
  border: none;
  box-shadow: 0 4px 12px rgba(116, 185, 255, 0.25);
}

/* \u4E8C\u7EA7\u6807\u9898 */
.wechat-article h2 {
  font-size: 18px;
  font-weight: 600;
  color: #4a90d9;
  margin: 32px 0 14px;
  padding: 8px 0 8px 14px;
  border-left: 4px solid #74b9ff;
  background: linear-gradient(90deg, #eef6ff 0%, transparent 100%);
  border-radius: 0 8px 8px 0;
}

/* \u4E09\u7EA7\u6807\u9898 */
.wechat-article h3 {
  font-size: 16px;
  font-weight: 600;
  color: #4a90d9;
  margin: 24px 0 10px;
  padding-left: 18px;
  position: relative;
}

.wechat-article h3::before {
  content: '\u25C6';
  position: absolute;
  left: 0;
  color: #a1c4fd;
  font-size: 10px;
  top: 4px;
  display: inline-block;
}

/* \u56DB\u7EA7\u6807\u9898 */
.wechat-article h4 {
  font-size: 15px;
  font-weight: 600;
  color: #5a8abf;
  margin: 20px 0 8px;
}

/* \u5F3A\u8C03 */
.wechat-article strong { font-weight: 600; color: #2d6cb5; }
.wechat-article em { font-style: italic; color: #6a8aa8; }

/* \u5F15\u7528 */
.wechat-article blockquote {
  border: none;
  padding: 18px 22px;
  margin: 24px 0;
  background: linear-gradient(135deg, #eef6ff 0%, #e6f3ff 100%);
  border-radius: 14px;
  border-left: 4px solid #a1c4fd;
}

.wechat-article blockquote p {
  font-size: 14.5px;
  line-height: 1.8;
  color: #5a7a98;
  margin: 4px 0;
}

/* \u5217\u8868 */
.wechat-article ul,
.wechat-article ol {
  list-style: none;
  margin: 18px 0;
  padding: 14px 18px;
  background: #f0f7ff;
  border: none;
  border-radius: 12px;
  font-size: 15px;
  line-height: 1.85;
  color: #3d5168;
}

.wechat-article ul li {
  padding: 4px 0 4px 22px;
  position: relative;
}

.wechat-article ul li::before {
  content: '\u25CF';
  color: #74b9ff;
  font-size: 8px;
  display: inline-block;
  width: 20px;
  margin-left: -20px;
}

.wechat-article ol { counter-reset: macaron-bl; }
.wechat-article ol li {
  padding: 4px 0 4px 30px;
  position: relative;
}

.wechat-article ol li::before {
  counter-increment: macaron-bl;
  content: counter(macaron-bl);
  font-weight: 700;
  color: #fff;
  background: #74b9ff;
  display: inline-block;
  width: 22px;
  height: 22px;
  margin-left: -30px;
  vertical-align: top;
  margin-top: 2px;
  margin-right: 8px; 
  text-align: center;
  line-height: 22px;
  font-size: 11px;
  border-radius: 50%;
}

.wechat-article li span,
.wechat-article li code,
.wechat-article li pre { display: inline; }

/* \u94FE\u63A5 */
.wechat-article a {
  color: #4a90d9;
  text-decoration: none;
  border-bottom: 1px dashed #a1c4fd;
}

/* \u884C\u5185\u4EE3\u7801 */
.wechat-article code {
  background: #eef6ff;
  color: #3a7cc9;
  padding: 2px 7px;
  border-radius: 6px;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 0.87em;
}

/* \u4EE3\u7801\u5757 */
.wechat-article pre {
  background: #1a2a3a;
  color: #c8ddf0;
  padding: 20px 22px;
  margin: 24px 0;
  overflow-x: auto;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 13px;
  line-height: 1.7;
  border-radius: 12px;
  border: 1px solid #253a4e;
}

.wechat-article pre code {
  background: none;
  color: inherit;
  padding: 0;
  border-radius: 0;
}

/* \u8868\u683C */
.wechat-article table {
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
  margin: 24px 0;
  font-size: 14px;
  border-radius: 12px;
  overflow: hidden;
  border: 1px solid #d6e8f8;
}

.wechat-article th {
  background: linear-gradient(135deg, #74b9ff, #a1c4fd);
  color: #fff;
  font-weight: 600;
  padding: 11px 14px;
  text-align: left;
  font-size: 13px;
}

.wechat-article td {
  padding: 10px 14px;
  border-bottom: 1px solid #e4f0fa;
  color: #3d5168;
}

.wechat-article tr:nth-child(even) { background: #f0f7ff; }
.wechat-article tr:last-child td { border-bottom: none; }

/* \u56FE\u7247 */
.wechat-article img {
  max-width: 100%;
  height: auto !important;
  display: block;
  margin: 24px auto;
  border-radius: 14px;
  box-shadow: 0 4px 14px rgba(116, 185, 255, 0.15);
}

/* \u5206\u9694\u7EBF */
.wechat-article hr {
  border: none;
  height: auto;
  margin: 32px 0;
  text-align: center;
}

.wechat-article hr::before {
  content: '\u25C7  \u25C7  \u25C7';
  color: #a1c4fd;
  font-size: 11px;
  letter-spacing: 4px;
}

/* \u9AD8\u4EAE */
.wechat-article .highlight {
  background: linear-gradient(180deg, transparent 55%, rgba(116, 185, 255, 0.18) 55%);
}

@media (max-width: 480px) {
  .wechat-article { padding: 32px 20px; }
  .wechat-article h1 { font-size: 20px; padding: 12px 20px; }
}
`,variables:[{name:"primaryColor",type:"color",defaultValue:"#74b9ff",description:"\u4E3B\u8272\u8C03\uFF08\u5929\u7A7A\u84DD\uFF09"},{name:"secondaryColor",type:"color",defaultValue:"#a1c4fd",description:"\u6B21\u8981\u8272\uFF08\u6D45\u84DD\uFF09"}],defaultStyleSettings:{themeColor:"#74b9ff",fontSize:15,lineHeight:1.9,textAlign:"justify"}};var n0={id:"wechat-macaron-green",name:"\u9A6C\u5361\u9F99\xB7\u8584\u8377\u7EFF",description:"\u6E05\u51C9\u8212\u9002\u7684\u8584\u8377\u7EFF\u8272\u7CFB\uFF0C\u81EA\u7136\u6E05\u723D\u7684\u89C6\u89C9\u611F\u53D7\uFF0C\u9002\u5408\u5065\u5EB7\u517B\u751F\u3001\u6237\u5916\u8FD0\u52A8\u4E0E\u73AF\u4FDD\u4E3B\u9898\u6587\u7AE0",category:"macaron",css:F+`
/* \u9A6C\u5361\u9F99\u8584\u8377\u7EFF\u6A21\u677F */
.wechat-article {
  font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
  background: #f4fcf7;
  padding: 40px 36px;
  max-width: 677px;
  margin: 0 auto;
  color: #3a5445;
}

.wechat-article p {
  font-size: 15px;
  line-height: 1.9;
  margin: 16px 0;
  color: #3a5445;
  text-align: justify;
}

.wechat-article h1 {
  font-size: 22px;
  font-weight: 700;
  color: #fff;
  margin: 0 0 24px;
  padding: 14px 24px;
  text-align: center;
  background: linear-gradient(135deg, #55efc4 0%, #81ecec 100%);
  border-radius: 24px;
  border: none;
  box-shadow: 0 4px 12px rgba(85, 239, 196, 0.25);
}

.wechat-article h2 {
  font-size: 18px;
  font-weight: 600;
  color: #00b894;
  margin: 32px 0 14px;
  padding: 8px 0 8px 14px;
  border-left: 4px solid #55efc4;
  background: linear-gradient(90deg, #e8faf3 0%, transparent 100%);
  border-radius: 0 8px 8px 0;
}

.wechat-article h3 {
  font-size: 16px;
  font-weight: 600;
  color: #00b894;
  margin: 24px 0 10px;
  padding-left: 18px;
  position: relative;
}

.wechat-article h3::before {
  content: '\u2726';
  position: absolute;
  left: 0;
  color: #81ecec;
  font-size: 10px;
  top: 4px;
  display: inline-block;
}

.wechat-article h4 {
  font-size: 15px;
  font-weight: 600;
  color: #2d9f7f;
  margin: 20px 0 8px;
}

.wechat-article strong { font-weight: 600; color: #00896a; }
.wechat-article em { font-style: italic; color: #5a8a75; }

.wechat-article blockquote {
  border: none;
  padding: 18px 22px;
  margin: 24px 0;
  background: linear-gradient(135deg, #e8faf3 0%, #e0f8f2 100%);
  border-radius: 14px;
  border-left: 4px solid #81ecec;
}

.wechat-article blockquote p {
  font-size: 14.5px;
  line-height: 1.8;
  color: #3a7a62;
  margin: 4px 0;
}

.wechat-article ul,
.wechat-article ol {
  list-style: none;
  margin: 18px 0;
  padding: 14px 18px;
  background: #edfcf4;
  border: none;
  border-radius: 12px;
  font-size: 15px;
  line-height: 1.85;
  color: #3a5445;
}

.wechat-article ul li {
  padding: 4px 0 4px 22px;
  position: relative;
}

.wechat-article ul li::before {
  content: '\u25CF';
  color: #55efc4;
  font-size: 8px;
  display: inline-block;
  width: 20px;
  margin-left: -20px;
}

.wechat-article ol { counter-reset: macaron-gn; }
.wechat-article ol li {
  padding: 4px 0 4px 30px;
  position: relative;
}

.wechat-article ol li::before {
  counter-increment: macaron-gn;
  content: counter(macaron-gn);
  font-weight: 700;
  color: #fff;
  background: #55efc4;
  display: inline-block;
  width: 22px;
  height: 22px;
  margin-left: -30px;
  vertical-align: top;
  margin-top: 2px;
  margin-right: 8px; 
  text-align: center;
  line-height: 22px;
  font-size: 11px;
  border-radius: 50%;
}

.wechat-article li span,
.wechat-article li code,
.wechat-article li pre { display: inline; }

.wechat-article a {
  color: #00b894;
  text-decoration: none;
  border-bottom: 1px dashed #81ecec;
}

.wechat-article code {
  background: #e8faf3;
  color: #00896a;
  padding: 2px 7px;
  border-radius: 6px;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 0.87em;
}

.wechat-article pre {
  background: #1a2e26;
  color: #b8e8d4;
  padding: 20px 22px;
  margin: 24px 0;
  overflow-x: auto;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 13px;
  line-height: 1.7;
  border-radius: 12px;
  border: 1px solid #24403a;
}

.wechat-article pre code {
  background: none;
  color: inherit;
  padding: 0;
  border-radius: 0;
}

.wechat-article table {
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
  margin: 24px 0;
  font-size: 14px;
  border-radius: 12px;
  overflow: hidden;
  border: 1px solid #c8f0de;
}

.wechat-article th {
  background: linear-gradient(135deg, #55efc4, #81ecec);
  color: #fff;
  font-weight: 600;
  padding: 11px 14px;
  text-align: left;
  font-size: 13px;
}

.wechat-article td {
  padding: 10px 14px;
  border-bottom: 1px solid #d8f4e8;
  color: #3a5445;
}

.wechat-article tr:nth-child(even) { background: #edfcf4; }
.wechat-article tr:last-child td { border-bottom: none; }

.wechat-article img {
  max-width: 100%;
  height: auto !important;
  display: block;
  margin: 24px auto;
  border-radius: 14px;
  box-shadow: 0 4px 14px rgba(85, 239, 196, 0.15);
}

.wechat-article hr {
  border: none;
  height: auto;
  margin: 32px 0;
  text-align: center;
}

.wechat-article hr::before {
  content: '\u273F  \u273F  \u273F';
  color: #81ecec;
  font-size: 10px;
  letter-spacing: 4px;
}

.wechat-article .highlight {
  background: linear-gradient(180deg, transparent 55%, rgba(85, 239, 196, 0.18) 55%);
}

@media (max-width: 480px) {
  .wechat-article { padding: 32px 20px; }
  .wechat-article h1 { font-size: 20px; padding: 12px 20px; }
}
`,variables:[{name:"primaryColor",type:"color",defaultValue:"#55efc4",description:"\u4E3B\u8272\u8C03\uFF08\u8584\u8377\u7EFF\uFF09"},{name:"secondaryColor",type:"color",defaultValue:"#81ecec",description:"\u6B21\u8981\u8272\uFF08\u6E56\u84DD\u7EFF\uFF09"}],defaultStyleSettings:{themeColor:"#00b894",fontSize:15,lineHeight:1.9,textAlign:"justify"}};var a0={id:"wechat-macaron-yellow",name:"\u9A6C\u5361\u9F99\xB7\u67E0\u6AAC\u9EC4",description:"\u6D3B\u529B\u660E\u4EAE\u7684\u67E0\u6AAC\u9EC4\u8272\u7CFB\uFF0C\u9633\u5149\u6E29\u6696\u7684\u89C6\u89C9\u611F\u53D7\uFF0C\u9002\u5408\u4EB2\u5B50\u6559\u80B2\u3001\u7F8E\u98DF\u98DF\u8C31\u4E0E\u521B\u610F\u624B\u5DE5\u6587\u7AE0",category:"macaron",css:F+`
/* \u9A6C\u5361\u9F99\u67E0\u6AAC\u9EC4\u6A21\u677F */
.wechat-article {
  font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
  background: #fffcf2;
  padding: 40px 36px;
  max-width: 677px;
  margin: 0 auto;
  color: #5a5040;
}

.wechat-article p {
  font-size: 15px;
  line-height: 1.9;
  margin: 16px 0;
  color: #5a5040;
  text-align: justify;
}

.wechat-article h1 {
  font-size: 22px;
  font-weight: 700;
  color: #fff;
  margin: 0 0 24px;
  padding: 14px 24px;
  text-align: center;
  background: linear-gradient(135deg, #fccb90 0%, #fddb92 100%);
  border-radius: 24px;
  border: none;
  box-shadow: 0 4px 12px rgba(252, 203, 144, 0.3);
}

.wechat-article h2 {
  font-size: 18px;
  font-weight: 600;
  color: #d4920a;
  margin: 32px 0 14px;
  padding: 8px 0 8px 14px;
  border-left: 4px solid #fccb90;
  background: linear-gradient(90deg, #fff8ec 0%, transparent 100%);
  border-radius: 0 8px 8px 0;
}

.wechat-article h3 {
  font-size: 16px;
  font-weight: 600;
  color: #d4920a;
  margin: 24px 0 10px;
  padding-left: 18px;
  position: relative;
}

.wechat-article h3::before {
  content: '\u2605';
  position: absolute;
  left: 0;
  color: #fddb92;
  font-size: 12px;
  top: 2px;
    display: inline-block;

}

.wechat-article h4 {
  font-size: 15px;
  font-weight: 600;
  color: #b5800a;
  margin: 20px 0 8px;
}

.wechat-article strong { font-weight: 600; color: #a07008; }
.wechat-article em { font-style: italic; color: #7a6a50; }

.wechat-article blockquote {
  border: none;
  padding: 18px 22px;
  margin: 24px 0;
  background: linear-gradient(135deg, #fff8ec 0%, #fff5e0 100%);
  border-radius: 14px;
  border-left: 4px solid #fddb92;
}

.wechat-article blockquote p {
  font-size: 14.5px;
  line-height: 1.8;
  color: #7a6a50;
  margin: 4px 0;
}

.wechat-article ul,
.wechat-article ol {
  list-style: none;
  margin: 18px 0;
  padding: 14px 18px;
  background: #fff9ee;
  border: none;
  border-radius: 12px;
  font-size: 15px;
  line-height: 1.85;
  color: #5a5040;
}

.wechat-article ul li {
  padding: 4px 0 4px 22px;
  position: relative;
}

.wechat-article ul li::before {
  content: '\u25CF';
  color: #fccb90;
  font-size: 8px;
  display: inline-block;
  width: 20px;
  margin-left: -20px;
}

.wechat-article ol { counter-reset: macaron-yw; }
.wechat-article ol li {
  padding: 4px 0 4px 30px;
  position: relative;
}

.wechat-article ol li::before {
  counter-increment: macaron-yw;
  content: counter(macaron-yw);
  font-weight: 700;
  color: #fff;
  background: #fccb90;
  display: inline-block;
  width: 22px;
  height: 22px;
  margin-left: -30px;
  vertical-align: top;
  margin-top: 2px;
  margin-right: 8px; 
  text-align: center;
  line-height: 22px;
  font-size: 11px;
  border-radius: 50%;
}

.wechat-article li span,
.wechat-article li code,
.wechat-article li pre { display: inline; }

.wechat-article a {
  color: #d4920a;
  text-decoration: none;
  border-bottom: 1px dashed #fddb92;
}

.wechat-article code {
  background: #fff5e0;
  color: #b07808;
  padding: 2px 7px;
  border-radius: 6px;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 0.87em;
}

.wechat-article pre {
  background: #2e2818;
  color: #e8d8b8;
  padding: 20px 22px;
  margin: 24px 0;
  overflow-x: auto;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 13px;
  line-height: 1.7;
  border-radius: 12px;
  border: 1px solid #403820;
}

.wechat-article pre code {
  background: none;
  color: inherit;
  padding: 0;
  border-radius: 0;
}

.wechat-article table {
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
  margin: 24px 0;
  font-size: 14px;
  border-radius: 12px;
  overflow: hidden;
  border: 1px solid #f0e0c0;
}

.wechat-article th {
  background: linear-gradient(135deg, #fccb90, #fddb92);
  color: #fff;
  font-weight: 600;
  padding: 11px 14px;
  text-align: left;
  font-size: 13px;
}

.wechat-article td {
  padding: 10px 14px;
  border-bottom: 1px solid #f5ead8;
  color: #5a5040;
}

.wechat-article tr:nth-child(even) { background: #fff9ee; }
.wechat-article tr:last-child td { border-bottom: none; }

.wechat-article img {
  max-width: 100%;
  height: auto !important;
  display: block;
  margin: 24px auto;
  border-radius: 14px;
  box-shadow: 0 4px 14px rgba(252, 203, 144, 0.2);
}

.wechat-article hr {
  border: none;
  height: auto;
  margin: 32px 0;
  text-align: center;
}

.wechat-article hr::before {
  content: '\u273F  \u273F  \u273F';
  color: #fddb92;
  font-size: 11px;
  letter-spacing: 4px;
}

.wechat-article .highlight {
  background: linear-gradient(180deg, transparent 55%, rgba(252, 203, 144, 0.22) 55%);
}

@media (max-width: 480px) {
  .wechat-article { padding: 32px 20px; }
  .wechat-article h1 { font-size: 20px; padding: 12px 20px; }
}
`,variables:[{name:"primaryColor",type:"color",defaultValue:"#fccb90",description:"\u4E3B\u8272\u8C03\uFF08\u67E0\u6AAC\u9EC4\uFF09"},{name:"secondaryColor",type:"color",defaultValue:"#fddb92",description:"\u6B21\u8981\u8272\uFF08\u6D45\u91D1\uFF09"}],defaultStyleSettings:{themeColor:"#d4920a",fontSize:15,lineHeight:1.9,textAlign:"justify"}};var i0={id:"wechat-macaron-purple",name:"\u9A6C\u5361\u9F99\xB7\u9999\u828B\u7D2B",description:"\u68A6\u5E7B\u4F18\u96C5\u7684\u9999\u828B\u7D2B\u8272\u7CFB\uFF0C\u6D6A\u6F2B\u67D4\u7F8E\u7684\u89C6\u89C9\u611F\u53D7\uFF0C\u9002\u5408\u5FC3\u7406\u5B66\u79D1\u666E\u3001\u661F\u5EA7\u6587\u7AE0\u4E0E\u6587\u827A\u8BC4\u8BBA",category:"macaron",css:F+`
/* \u9A6C\u5361\u9F99\u9999\u828B\u7D2B\u6A21\u677F */
.wechat-article {
  font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
  background: #faf5ff;
  padding: 40px 36px;
  max-width: 677px;
  margin: 0 auto;
  color: #4e3d5e;
}

.wechat-article p {
  font-size: 15px;
  line-height: 1.9;
  margin: 16px 0;
  color: #4e3d5e;
  text-align: justify;
}

.wechat-article h1 {
  font-size: 22px;
  font-weight: 700;
  color: #fff;
  margin: 0 0 24px;
  padding: 14px 24px;
  text-align: center;
  background: linear-gradient(135deg, #c39bd3 0%, #d7bde2 100%);
  border-radius: 24px;
  border: none;
  box-shadow: 0 4px 12px rgba(195, 155, 211, 0.3);
}

.wechat-article h2 {
  font-size: 18px;
  font-weight: 600;
  color: #8e44ad;
  margin: 32px 0 14px;
  padding: 8px 0 8px 14px;
  border-left: 4px solid #c39bd3;
  background: linear-gradient(90deg, #f5ecff 0%, transparent 100%);
  border-radius: 0 8px 8px 0;
}

.wechat-article h3 {
  font-size: 16px;
  font-weight: 600;
  color: #8e44ad;
  margin: 24px 0 10px;
  padding-left: 18px;
  position: relative;
}

.wechat-article h3::before {
  content: '\u2727';
  position: absolute;
  left: 0;
  color: #d7bde2;
  font-size: 12px;
  top: 2px;
  display: inline-block;
}

.wechat-article h4 {
  font-size: 15px;
  font-weight: 600;
  color: #7a3b96;
  margin: 20px 0 8px;
}

.wechat-article strong { font-weight: 600; color: #6c3483; }
.wechat-article em { font-style: italic; color: #7a5a8e; }

.wechat-article blockquote {
  border: none;
  padding: 18px 22px;
  margin: 24px 0;
  background: linear-gradient(135deg, #f5ecff 0%, #f0e4ff 100%);
  border-radius: 14px;
  border-left: 4px solid #d7bde2;
}

.wechat-article blockquote p {
  font-size: 14.5px;
  line-height: 1.8;
  color: #6a5080;
  margin: 4px 0;
}

.wechat-article ul,
.wechat-article ol {
  list-style: none;
  margin: 18px 0;
  padding: 14px 18px;
  background: #f8f0ff;
  border: none;
  border-radius: 12px;
  font-size: 15px;
  line-height: 1.85;
  color: #4e3d5e;
}

.wechat-article ul li {
  padding: 4px 0 4px 22px;
  position: relative;
}

.wechat-article ul li::before {
  content: '\u25CF';
  color: #c39bd3;
  font-size: 8px;
  display: inline-block;
  width: 20px;
  margin-left: -20px;
}

.wechat-article ol { counter-reset: macaron-pp; }
.wechat-article ol li {
  padding: 4px 0 4px 30px;
  position: relative;
}

.wechat-article ol li::before {
  counter-increment: macaron-pp;
  content: counter(macaron-pp);
  font-weight: 700;
  color: #fff;
  background: #c39bd3;
  display: inline-block;
  width: 22px;
  height: 22px;
  margin-left: -30px;
  vertical-align: top;
  margin-top: 2px;
  margin-right: 8px; 
  text-align: center;
  line-height: 22px;
  font-size: 11px;
  border-radius: 50%;
}

.wechat-article li span,
.wechat-article li code,
.wechat-article li pre { display: inline; }

.wechat-article a {
  color: #8e44ad;
  text-decoration: none;
  border-bottom: 1px dashed #d7bde2;
}

.wechat-article code {
  background: #f5ecff;
  color: #7a3b96;
  padding: 2px 7px;
  border-radius: 6px;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 0.87em;
}

.wechat-article pre {
  background: #261830;
  color: #dcc8e8;
  padding: 20px 22px;
  margin: 24px 0;
  overflow-x: auto;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 13px;
  line-height: 1.7;
  border-radius: 12px;
  border: 1px solid #3a2548;
}

.wechat-article pre code {
  background: none;
  color: inherit;
  padding: 0;
  border-radius: 0;
}

.wechat-article table {
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
  margin: 24px 0;
  font-size: 14px;
  border-radius: 12px;
  overflow: hidden;
  border: 1px solid #e4d0f0;
}

.wechat-article th {
  background: linear-gradient(135deg, #c39bd3, #d7bde2);
  color: #fff;
  font-weight: 600;
  padding: 11px 14px;
  text-align: left;
  font-size: 13px;
}

.wechat-article td {
  padding: 10px 14px;
  border-bottom: 1px solid #ede0f5;
  color: #4e3d5e;
}

.wechat-article tr:nth-child(even) { background: #f8f0ff; }
.wechat-article tr:last-child td { border-bottom: none; }

.wechat-article img {
  max-width: 100%;
  height: auto !important;
  display: block;
  margin: 24px auto;
  border-radius: 14px;
  box-shadow: 0 4px 14px rgba(195, 155, 211, 0.18);
}

.wechat-article hr {
  border: none;
  height: auto;
  margin: 32px 0;
  text-align: center;
}

.wechat-article hr::before {
  content: '\u2606  \u2606  \u2606';
  color: #d7bde2;
  font-size: 11px;
  letter-spacing: 4px;
}

.wechat-article .highlight {
  background: linear-gradient(180deg, transparent 55%, rgba(195, 155, 211, 0.18) 55%);
}

@media (max-width: 480px) {
  .wechat-article { padding: 32px 20px; }
  .wechat-article h1 { font-size: 20px; padding: 12px 20px; }
}
`,variables:[{name:"primaryColor",type:"color",defaultValue:"#c39bd3",description:"\u4E3B\u8272\u8C03\uFF08\u9999\u828B\u7D2B\uFF09"},{name:"secondaryColor",type:"color",defaultValue:"#d7bde2",description:"\u6B21\u8981\u8272\uFF08\u6D45\u7D2B\uFF09"}],defaultStyleSettings:{themeColor:"#8e44ad",fontSize:15,lineHeight:1.9,textAlign:"justify"}};var o0={id:"wechat-creative-mind",name:"Creative Mind",description:"\u521B\u610F\u4E0E\u521B\u9020\u529B\u98CE\u683C\uFF0C\u6DF1\u84DD\u4E0E\u6A59\u8272\u649E\u8272\uFF0C\u9002\u5408\u77E5\u8BC6\u5206\u4EAB",category:"education",css:F+`
/* Creative Mind \u6A21\u677F */
.wechat-article {
  font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Helvetica Neue", Arial, sans-serif;
  font-size: 16px;
  line-height: 1.75;
  color: #333333;
  background-color: #ffffff;
  counter-reset: h2counter;
}

/* \u9876\u90E8\u5BB9\u5668\u6A21\u62DF (\u867D\u7136\u5FAE\u4FE1\u7F16\u8F91\u5668\u4E2D\u901A\u5E38\u53EA\u663E\u793A\u6B63\u6587\uFF0C\u4F46\u6211\u4EEC\u53EF\u4EE5\u7ED9H1\u4E00\u4E2A\u7279\u6B8A\u7684\u80CC\u666F\u6765\u6A21\u62DF) */
/* \u6807\u9898\u6837\u5F0F H1 - \u6A21\u62DF\u9876\u90E8\u5934\u56FE\u533A\u57DF */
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

/* H1 \u526F\u6807\u9898\u6A21\u62DF - \u5982\u679C\u7528\u6237\u5728H1\u540E\u7D27\u8DDF\u5F15\u7528\uFF0C\u53EF\u4EE5\u4F5C\u4E3A\u526F\u6807\u9898 */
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

/* \u6807\u9898\u6837\u5F0F H2 - \u6A21\u62DF 01 \u6807\u9898 \u6837\u5F0F */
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

/* \u6BB5\u843D\u6837\u5F0F */
.wechat-article p {
  margin: 0 0 15px 0;
  font-size: 16px;
  line-height: 1.75;
  color: #333333;
  text-align: justify;
}

/* \u5BFC\u8BED/\u5F15\u7528\u5757\u6837\u5F0F */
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

/* \u5217\u8868\u6837\u5F0F */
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


/* \u5F3A\u8C03\u6837\u5F0F */
.wechat-article strong {
  font-weight: bold;
  color: #e67e22; /* \u9ED8\u8BA4\u5F3A\u8C03\u8272\u7528\u6A59\u8272\uFF0C\u547C\u5E94\u4E3B\u9898 */
}

/* \u56FE\u7247\u6837\u5F0F */
.wechat-article img {
  width: 100%;
  border-radius: 8px;
  margin-bottom: 20px;
  display: block;
  box-shadow: 0 4px 8px rgba(0,0,0,0.1);
}

/* \u94FE\u63A5\u6837\u5F0F */
.wechat-article a {
  color: #2980b9;
  text-decoration: none;
  border-bottom: 1px dashed #2980b9;
}

/* \u5206\u5272\u7EBF\u6837\u5F0F */
.wechat-article hr {
  margin-top: 50px; border-top: 1px solid #ddd; padding-top: 30px; text-align: center; color: #7f8c8d; font-size: 14px;
}
`,variables:[{name:"primaryColor",type:"color",defaultValue:"#2c3e50",description:"\u4E3B\u8272\u8C03\u6DF1\u84DD"},{name:"accentColor",type:"color",defaultValue:"#e67e22",description:"\u5F3A\u8C03\u8272\u6A59\u8272"}],defaultStyleSettings:{themeColor:"",fontSize:16,lineHeight:1.75,textAlign:"justify"}};var l0={id:"wechat-orange-insight",name:"\u6A59\u8272\u6D1E\u5BDF",description:"\u6D3B\u529B\u6A59\u8272\u98CE\u683C\uFF0C\u9002\u5408\u6DF1\u5EA6\u5206\u6790\u4E0E\u884C\u4E1A\u62A5\u544A",category:"business",css:F+`
/* Orange Insight \u6A21\u677F */
.wechat-article {
  font-family: mp-quote, "PingFang SC", system-ui, -apple-system, BlinkMacSystemFont, "Helvetica Neue", "Hiragino Sans GB", "Microsoft YaHei UI", "Microsoft YaHei", Arial, sans-serif;
  font-size: 16px;
  line-height: 1.75;
  color: rgb(62, 62, 62);
  background-color: #fff;
  text-align: justify;
}

/* \u6807\u9898\u6837\u5F0F */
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

/* \u6BB5\u843D\u6837\u5F0F */
.wechat-article p {
  margin: 16px 0;
  font-size: 16px;
  line-height: 1.75;
  color: rgb(62, 62, 62);
  text-align: justify;
}

/* \u94FE\u63A5\u6837\u5F0F */
.wechat-article a {
  color: rgb(255, 129, 36);
  text-decoration: none;
  border-bottom: 1px solid rgba(255, 129, 36, 0.3);
}

/* \u5F15\u7528\u5757\u6837\u5F0F */
.wechat-article blockquote {
  margin: 20px 0;
  padding: 15px 20px;
  font-size: 15px;
  color: #666;
  background-color: rgba(255, 129, 36, 0.05);
  border-left: 4px solid rgb(255, 129, 36);
  border-radius: 4px;
}


/* \u5217\u8868\u6837\u5F0F */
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

/* \u5D4C\u5957\u5217\u8868\u6837\u5F0F */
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

/* \u5217\u8868\u6837\u5F0F */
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

/* \u5D4C\u5957\u5217\u8868\u6837\u5F0F */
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

/* \u8868\u683C\u6837\u5F0F */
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

/* \u5206\u5272\u7EBF */
.wechat-article hr {
  margin: 30px 0;
  border: 0;
  height: 1px;
  background-color: rgba(255, 129, 36, 0.3);
}
`,variables:[{name:"primaryColor",type:"color",defaultValue:"rgb(255, 129, 36)",description:"\u4E3B\u8272\u8C03\u6A59\u8272"},{name:"textColor",type:"color",defaultValue:"rgb(62, 62, 62)",description:"\u6587\u5B57\u989C\u8272"}],defaultStyleSettings:{themeColor:"",fontSize:16,lineHeight:1.75,textAlign:"justify"}};var s0={id:"wechat-tech-modern-white",name:"Modern Professional",description:"\u73B0\u4EE3\u6781\u7B80\u98CE\u683C\uFF0C\u7C7B\u4F3C Vercel/Stripe \u5F00\u53D1\u6587\u6863\uFF0C\u9AD8\u53EF\u8BFB\u6027\u3001\u4F18\u96C5\u7559\u767D",category:"tech",css:F+`
/* Modern Professional \u6A21\u677F */
.wechat-article {
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, "Microsoft YaHei", sans-serif;
  font-size: 16px;
  line-height: 1.75;
  color: #1a1a1a;
  background-color: #ffffff;
  padding: 20px 15px;
}

/* \u6807\u9898\u6837\u5F0F */
.wechat-article h1 {
  margin: 40px 0 24px;
  font-size: 28px;
  font-weight: 800;
  color: #000;
  letter-spacing: -0.02em;
  line-height: 1.2;
}

.wechat-article h2 {
  margin: 36px 0 16px;
  font-size: 22px;
  font-weight: 700;
  color: #111;
  letter-spacing: -0.01em;
  padding-bottom: 8px;
  border-bottom: 1px solid #eaeaea;
}

.wechat-article h3 {
  margin: 28px 0 12px;
  font-size: 18px;
  font-weight: 600;
  color: #333;
}

/* \u6BB5\u843D\u6837\u5F0F */
.wechat-article p {
  margin: 16px 0;
  color: #444;
}

.wechat-article strong {
  color: #000;
  font-weight: 600;
}

/* \u94FE\u63A5\u6837\u5F0F */
.wechat-article a {
  color: #0070f3;
  text-decoration: none;
  font-weight: 500;
}

.wechat-article a:hover {
  text-decoration: underline;
}

/* \u5F15\u7528\u5757\u6837\u5F0F */
.wechat-article blockquote {
  margin: 24px 0;
  padding: 16px 24px;
  background: #f9f9f9;
  border: 1px solid #eaeaea;
  border-left: 4px solid #000;
  color: #666;
  font-style: italic;
  font-size: 0.95em;
}

/* \u5217\u8868\u6837\u5F0F */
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

/* \u5D4C\u5957\u5217\u8868\u6837\u5F0F */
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

/* \u4EE3\u7801\u5757\u6837\u5F0F */
.wechat-article pre {
  background: #fafafa;
  color: #111;
  border: 1px solid #eaeaea;
  border-radius: 8px;
  padding: 16px;
  margin: 24px 0;
  font-size: 14px;
}

.wechat-article code {
  color: #eb5757;
  background: #f7f2f2;
  padding: 3px 6px;
  border-radius: 5px;
  font-family: inherit;
  font-size: 0.85em;
  font-weight: 500;
}

.wechat-article pre code {
  color: inherit;
  background: transparent;
  padding: 0;
  font-size: inherit;
  font-family: "SF Mono", Menlo, Consolas, monospace;
}

/* \u5206\u5272\u7EBF */
.wechat-article hr {
  border: 0;
  height: 1px;
  background: #eaeaea;
  margin: 48px 0;
}

/* \u5F3A\u8C03\u6846 - \u81EA\u5B9A\u4E49\u6269\u5C55 */
.wechat-article-callout {
    margin: 24px 0;
    padding: 16px;
    border-radius: 8px;
    background: #ebf5ff;
    border: 1px solid #cce4ff;
    color: #0056b3;
}
`,variables:[{name:"primaryColor",type:"color",defaultValue:"#0070f3",description:"\u4E3B\u8272\u8C03\uFF08\u94FE\u63A5\u8272\uFF09"},{name:"headingColor",type:"color",defaultValue:"#000000",description:"\u6807\u9898\u989C\u8272"},{name:"backgroundColor",type:"color",defaultValue:"#ffffff",description:"\u9875\u9762\u80CC\u666F"}]};var c0={id:"wechat-notebooklm",name:"NotebookLM",description:"Google NotebookLM \u98CE\u683C\uFF0C\u667A\u80FD\u6E05\u723D\uFF0C\u5361\u7247\u5316\u6392\u7248\uFF0C\u9002\u5408\u8BFB\u4E66\u7B14\u8BB0\u4E0E\u786C\u6838\u77E5\u8BC6\u79D1\u666E",category:"tech",css:F+`
/* NotebookLM \u667A\u80FD\u6E05\u723D\u6A21\u677F */
.wechat-article {
  font-family: "Google Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
  font-size: 16px;
  line-height: 1.8;
  color: #1f1f1f;
  background-color: #f8f9fa;
  padding: 20px 15px;
  letter-spacing: 0.5px;
}

/* \u6807\u9898\u6837\u5F0F */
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

/* \u6BB5\u843D\u6837\u5F0F */
.wechat-article p {
  margin: 0 0 20px 0;
  color: #3c4043;
  font-size: 16px;
  text-align: justify;
}

/* \u5F3A\u8C03\u6587\u5B57\uFF08\u91CD\u70B9\uFF09 */
.wechat-article strong {
  font-weight: 600;
  color: #1a73e8; /* Google Blue */
}

/* \u628A\u6BB5\u843D\u5F00\u5934\u7684\u6216\u8005\u5355\u72EC\u7684 strong \u89C6\u4E3A\u5C0F\u6807\u9898\u6548\u679C */
.wechat-article p > strong {
  font-size: 17px;
}

/* \u65E0\u5E8F\u5217\u8868\uFF08\u5236\u4F5C\u4E3A\u5361\u7247\u6548\u679C\uFF09 */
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

/* \u6709\u5E8F\u5217\u8868 */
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

/* \u5F15\u7528\u5757\uFF08\u6A21\u62DF AI Summary / Audio Overview \u533A\u57DF\uFF09 */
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

/* \u5F15\u7528\u6587\u5B57\u524D\u7684\u56FE\u6807\u793A\u610F */
.wechat-article blockquote::before {
  content: "\u2726";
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

/* \u56FE\u7247\u6837\u5F0F */
.wechat-article img {
  width: 100%;
  border-radius: 12px;
  margin: 16px 0;
  display: block;
  border: 1px solid #e8eaed;
}

/* \u5206\u5272\u7EBF */
.wechat-article hr {
  border: none;
  height: 1px;
  background-color: #e8eaed;
  margin: 32px 0;
}

/* \u94FE\u63A5\u6837\u5F0F */
.wechat-article a {
  color: #1a73e8;
  text-decoration: none;
  border-bottom: 1px solid rgba(26, 115, 232, 0.3);
  padding-bottom: 1px;
}
`,variables:[{name:"primaryColor",type:"color",defaultValue:"#1a73e8",description:"\u4E3B\u8272\u8C03\uFF08Google\u84DD\uFF09"},{name:"backgroundColor",type:"color",defaultValue:"#f8f9fa",description:"\u80CC\u666F\u8272"}],defaultStyleSettings:{themeColor:"#1a73e8",fontSize:16,lineHeight:1.8,textAlign:"justify"}};var u0={id:"wechat-notebooklm-reading",name:"NotebookLM \u8BFB\u4E66\u7B14\u8BB0",description:"\u6A21\u4EFF NotebookLM \u77E5\u8BC6\u6E90\u9605\u8BFB\u89C6\u56FE\uFF0C\u9002\u5408\u7ED3\u6784\u5316\u7684\u4E66\u6458\u53CA\u8BFB\u4E66\u7B14\u8BB0",category:"education",css:F+`
/* NotebookLM Reading \u6A21\u677F */
.wechat-article {
  font-family: "Google Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
  font-size: 15.5px;
  line-height: 1.85;
  color: #202124;
  background-color: #ffffff;
  padding: 16px;
  letter-spacing: 0.6px;
}

/* \u4E00\u7EA7\u6807\u9898 - \u6A21\u62DF Source \u6587\u6863\u6807\u9898 */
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

/* \u4E8C\u7EA7\u548C\u4E09\u7EA7\u6807\u9898 */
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

/* \u5F3A\u8C03\u6587\u5B57\uFF08\u6BB5\u843D\u4E2D\u666E\u901A\u5F3A\u8C03\uFF09 */
.wechat-article strong {
  font-weight: 600;
  color: #174ea6; /* \u6DF1\u84DD */
}

/* \u5217\u8868\u4E2D\u7684\u5F3A\u8C03\u6587\u5B57\uFF08\u6062\u590D\u539F\u6709\u5361\u7247\u6807\u7B7E\u6837\u5F0F\uFF09 */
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

/* \u666E\u901A\u6BB5\u843D */
.wechat-article p {
  margin: 0 0 18px 0;
  color: #3c4043;
  font-size: 15.5px;
  text-align: justify;
}

/* \u8BFB\u4E66\u7B14\u8BB0\u7B2C\u4E00\u6BB5\u5BFC\u8BED\uFF0C\u6A21\u62DF\u6458\u8981 */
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

/* \u65E0\u5E8F\u5217\u8868 (\u77E5\u8BC6\u70B9\u89E3\u6784\u5361\u7247) */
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

/* \u81EA\u5B9A\u4E49\u65E0\u5E8F\u5217\u8868\u7684\u9879\u76EE\u7B26\u53F7 */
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

/* \u6709\u5E8F\u5217\u8868 */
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

/* \u5F15\u7528\u5757 (\u9AD8\u4EAE\u91D1\u53E5) */
.wechat-article blockquote {
  background: #ffffff;
  border: 1px solid #dadce0;
  border-top: 4px solid #fbbc04; /* Google \u9EC4 */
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

/* \u56FE\u7247\u6837\u5F0F */
.wechat-article img {
  width: 100%;
  border-radius: 8px;
  margin: 20px 0;
  display: block;
  border: 1px solid #dadce0;
}

/* \u5206\u5272\u7EBF */
.wechat-article hr {
  border: none;
  height: 1px;
  background-color: #dadce0;
  margin: 40px 0;
}

/* \u94FE\u63A5\u6837\u5F0F */
.wechat-article a {
  color: #1a73e8;
  text-decoration: none;
  font-weight: 500;
}
`,variables:[{name:"primaryColor",type:"color",defaultValue:"#1a73e8",description:"\u4E3B\u8272\u8C03\uFF08Google\u84DD\uFF09"},{name:"highlightColor",type:"color",defaultValue:"#fbbc04",description:"\u5F3A\u8C03\u8272\uFF08\u91D1\u53E5\u9AD8\u4EAE\u9EC4\uFF09"}],defaultStyleSettings:{themeColor:"#1a73e8",fontSize:15.5,lineHeight:1.85,textAlign:"justify"}};var p0={id:"wechat-press-times",name:"\u90FD\u5E02\u65E5\u62A5",description:"\u7ECF\u5178\u62A5\u520A\u6392\u7248\u98CE\u683C\uFF0C\u886C\u7EBF\u5B57\u4F53\u642D\u914D\u9ED1\u767D\u7070\u8272\u8C03\uFF0C\u9002\u5408\u6DF1\u5EA6\u62A5\u9053\u4E0E\u65F6\u4E8B\u8BC4\u8BBA",category:"press",css:F+`
/* \u90FD\u5E02\u65E5\u62A5\u6A21\u677F - Press Times Template */
.wechat-article {
  font-family: "Georgia", "Noto Serif SC", "Source Han Serif SC", "Songti SC", SimSun, serif;
  background: #fcfcfa;
  padding: 40px 36px;
  max-width: 677px;
  margin: 0 auto;
  color: #1c1c1c;
  position: relative;
}

/* \u9876\u90E8\u53CC\u7EBF\u88C5\u9970 */
.wechat-article::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 6px;
  border-top: 3px solid #1c1c1c;
  border-bottom: 1px solid #1c1c1c;
}

/* \u6BB5\u843D */
.wechat-article p {
  font-size: 16.5px;
  line-height: 1.9;
  margin: 18px 0;
  color: #2c2c2c;
  text-align: justify;
  text-indent: 2em;
  letter-spacing: 0.2px;
}

/* \u4E00\u7EA7\u6807\u9898 - \u62A5\u7EB8\u5934\u6761\u98CE\u683C */
.wechat-article h1 {
  font-size: 32px;
  font-weight: 900;
  color: #0f0f0f;
  margin: 0 0 8px;
  padding: 20px 0 16px;
  line-height: 1.25;
  letter-spacing: -0.5px;
  border-bottom: 2px solid #1c1c1c;
  text-align: left;
}

/* \u4E8C\u7EA7\u6807\u9898 - \u680F\u76EE\u6807\u9898 */
.wechat-article h2 {
  font-size: 22px;
  font-weight: 700;
  color: #1c1c1c;
  margin: 40px 0 16px;
  padding: 0 0 10px;
  border-bottom: 1px solid #d0d0d0;
  letter-spacing: 0.5px;
  text-transform: none;
}

/* \u4E09\u7EA7\u6807\u9898 */
.wechat-article h3 {
  font-size: 18px;
  font-weight: 700;
  color: #1c1c1c;
  margin: 32px 0 12px;
  letter-spacing: 0.3px;
}

/* \u56DB\u7EA7\u6807\u9898 */
.wechat-article h4 {
  font-size: 16px;
  font-weight: 600;
  color: #3a3a3a;
  margin: 24px 0 10px;
  font-style: italic;
}

/* \u5F3A\u8C03 */
.wechat-article strong {
  font-weight: 700;
  color: #0f0f0f;
}

.wechat-article em {
  font-style: italic;
  color: #2c2c2c;
}

/* \u5F15\u7528 - \u62A5\u7EB8\u793E\u8BBA\u5F15\u8BED */
.wechat-article blockquote {
  border: none;
  border-left: 3px solid #1c1c1c;
  padding: 16px 24px;
  margin: 28px 0;
  background: #f7f7f5;
  position: relative;
}

.wechat-article blockquote p {
  font-size: 15.5px;
  line-height: 1.8;
  text-indent: 0;
  color: #3a3a3a;
  font-style: italic;
  margin: 8px 0;
}

/* \u5217\u8868 */
.wechat-article ul,
.wechat-article ol {
  list-style: none;
  margin: 20px 0;
  padding: 16px 20px;
  background: transparent;
  border: none;
  font-size: 16px;
  line-height: 1.8;
  color: #2c2c2c;
}

.wechat-article ul li {
  padding: 4px 0 4px 22px;
  position: relative;
}

.wechat-article ul li::before {
  content: '\u25A0';
  color: #1c1c1c;
  font-size: 6px;
  display: inline-block;
  width: 20px;
  margin-left: -20px;
  vertical-align: middle;
  margin-top: -2px;
  margin-right: 8px; 
}

.wechat-article ol {
  counter-reset: times-counter;
}

.wechat-article ol li {
  padding: 4px 0 4px 30px;
  position: relative;
}

.wechat-article ol li::before {
  counter-increment: times-counter;
  content: counter(times-counter) '.';
  font-weight: 700;
  color: #1c1c1c;
  font-family: Georgia, SimSun, serif;
  display: inline-block;
  width: 22px;
  margin-left: -30px;
  vertical-align: top;
  margin-top: 2px;
  text-align: center;
  font-size: 15px;
}

/* \u94FE\u63A5 */
.wechat-article a {
  color: #1c1c1c;
  text-decoration: underline;
  text-underline-offset: 2px;
  text-decoration-thickness: 1px;
}

/* \u884C\u5185\u4EE3\u7801 */
.wechat-article code {
  background: #f0f0ec;
  color: #2c2c2c;
  padding: 2px 6px;
  border-radius: 2px;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 0.88em;
}

/* \u4EE3\u7801\u5757 */
.wechat-article pre {
  background: #2a2a28;
  color: #e8e8e4;
  padding: 20px 24px;
  margin: 28px 0;
  overflow-x: auto;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 13.5px;
  line-height: 1.65;
  border-left: 3px solid #1c1c1c;
}

.wechat-article pre code {
  background: none;
  color: inherit;
  padding: 0;
  border-radius: 0;
}

/* \u8868\u683C - \u7ECF\u5178\u62A5\u7EB8\u8868\u683C */
.wechat-article table {
  width: 100%;
  border-collapse: collapse;
  margin: 28px 0;
  font-size: 14.5px;
}

.wechat-article th {
  background: #1c1c1c;
  color: #fff;
  font-weight: 700;
  padding: 12px 14px;
  text-align: left;
  font-size: 13px;
  letter-spacing: 1px;
  text-transform: uppercase;
}

.wechat-article td {
  padding: 11px 14px;
  border-bottom: 1px solid #ddd;
  color: #2c2c2c;
}

.wechat-article tr:last-child td {
  border-bottom: 2px solid #1c1c1c;
}

/* \u56FE\u7247 */
.wechat-article img {
  max-width: 100%;
  height: auto !important;
  display: block;
  margin: 28px auto;
  border: none;
  border-radius: 0;
  box-shadow: none;
}

.wechat-article figcaption {
  font-size: 13px;
  color: #777;
  text-align: center;
  margin-top: 8px;
  font-style: italic;
}

/* \u5206\u9694\u7EBF */
.wechat-article hr {
  border: none;
  height: auto;
  margin: 36px 0;
  text-align: center;
}

.wechat-article hr::before {
  content: '\u2014 \u25C6 \u2014';
  color: #aaa;
  font-size: 12px;
  letter-spacing: 4px;
}

/* \u9AD8\u4EAE */
.wechat-article .highlight {
  background: linear-gradient(180deg, transparent 60%, rgba(28, 28, 28, 0.1) 60%);
}

/* \u54CD\u5E94\u5F0F */
@media (max-width: 480px) {
  .wechat-article {
    padding: 32px 20px;
  }

  .wechat-article h1 {
    font-size: 26px;
  }

  .wechat-article h2 {
    font-size: 20px;
  }

  .wechat-article p {
    font-size: 15.5px;
  }
}
`,variables:[{name:"primaryColor",type:"color",defaultValue:"#1c1c1c",description:"\u4E3B\u8272\u8C03\uFF08\u6DF1\u9ED1\uFF09"},{name:"textColor",type:"color",defaultValue:"#2c2c2c",description:"\u6B63\u6587\u989C\u8272"},{name:"backgroundColor",type:"color",defaultValue:"#fcfcfa",description:"\u80CC\u666F\u989C\u8272"}],defaultStyleSettings:{themeColor:"#1c1c1c",fontSize:16,lineHeight:1.9,textAlign:"justify"}};var d0={id:"wechat-press-financial",name:"\u5546\u4E1A\u5468\u520A",description:"\u91D1\u878D\u5546\u4E1A\u8D44\u8BAF\u98CE\u683C\uFF0C\u7C89\u8272\u4E09\u6587\u9C7C\u5E95\u8272\u642D\u914D\u886C\u7EBF\u5B57\u4F53\uFF0C\u9002\u5408\u8D22\u7ECF\u5206\u6790\u4E0E\u884C\u4E1A\u6D1E\u5BDF",category:"press",css:F+`
/* \u5546\u4E1A\u5468\u520A\u6A21\u677F - Financial Press Template */
.wechat-article {
  font-family: "Georgia", "Noto Serif SC", "Source Han Serif SC", "Songti SC", SimSun, serif;
  background: #fff1e6;
  padding: 44px 36px;
  max-width: 677px;
  margin: 0 auto;
  color: #33302e;
  position: relative;
}

/* \u9876\u90E8\u88C5\u9970 - \u7ECF\u5178\u91D1\u878D\u520A\u7269\u98CE\u683C */
.wechat-article::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: #9e7654;
}

/* \u6BB5\u843D */
.wechat-article p {
  font-size: 16px;
  line-height: 1.85;
  margin: 18px 0;
  color: #33302e;
  text-align: justify;
  letter-spacing: 0.15px;
}

/* \u4E00\u7EA7\u6807\u9898 - \u5C01\u9762\u62A5\u9053 */
.wechat-article h1 {
  font-size: 30px;
  font-weight: 700;
  color: #2a2522;
  margin: 0 0 12px;
  padding: 16px 0 14px;
  line-height: 1.3;
  letter-spacing: -0.3px;
  border-bottom: 1px solid #c9a882;
  position: relative;
}

.wechat-article h1::after {
  content: '';
  position: absolute;
  bottom: -3px;
  left: 0;
  width: 60px;
  height: 3px;
  background: #9e7654;
}

/* \u4E8C\u7EA7\u6807\u9898 */
.wechat-article h2 {
  font-size: 21px;
  font-weight: 700;
  color: #2a2522;
  margin: 36px 0 14px;
  padding: 0 0 10px;
  border-bottom: 1px solid #e0cebc;
  letter-spacing: 0.3px;
}

/* \u4E09\u7EA7\u6807\u9898 */
.wechat-article h3 {
  font-size: 18px;
  font-weight: 600;
  color: #3d3632;
  margin: 28px 0 12px;
  padding-left: 14px;
  border-left: 3px solid #9e7654;
}

/* \u56DB\u7EA7\u6807\u9898 */
.wechat-article h4 {
  font-size: 16px;
  font-weight: 600;
  color: #4a4340;
  margin: 24px 0 10px;
}

/* \u5F3A\u8C03 */
.wechat-article strong {
  font-weight: 700;
  color: #2a2522;
}

.wechat-article em {
  font-style: italic;
  color: #3d3632;
}

/* \u5F15\u7528 - \u5546\u4E1A\u5F15\u8A00 */
.wechat-article blockquote {
  border: none;
  border-left: 4px solid #9e7654;
  padding: 18px 24px;
  margin: 28px 0;
  background: rgba(158, 118, 84, 0.08);
  position: relative;
}

.wechat-article blockquote p {
  font-size: 15.5px;
  line-height: 1.8;
  color: #4a4340;
  font-style: italic;
  margin: 6px 0;
}

/* \u5217\u8868 */
.wechat-article ul,
.wechat-article ol {
  list-style: none;
  margin: 20px 0;
  padding: 16px 20px;
  background: rgba(158, 118, 84, 0.06);
  border: none;
  border-left: 2px solid #c9a882;
  font-size: 16px;
  line-height: 1.8;
  color: #33302e;
}

.wechat-article ul li {
  padding: 4px 0 4px 22px;
  position: relative;
}

.wechat-article ul li::before {
  content: '\u25B8';
  color: #9e7654;
  font-size: 12px;
  display: inline-block;
  width: 20px;
  margin-left: -20px;
  vertical-align: middle;
  margin-top: -2px;
  margin-right: 8px; 
}

.wechat-article ol {
  counter-reset: fin-counter;
}

.wechat-article ol li {
  padding: 4px 0 4px 30px;
  position: relative;
}

.wechat-article ol li::before {
  counter-increment: fin-counter;
  content: counter(fin-counter);
  font-weight: 700;
  color: #fff;
  background: #9e7654;
  font-family: Georgia, SimSun, serif;
  display: inline-block;
  width: 22px;
  height: 22px;
  margin-left: -30px;
  vertical-align: top;
  margin-top: 2px;
  margin-right: 8px;
  text-align: center;
  line-height: 22px;
  font-size: 11px;
  border-radius: 2px;
}

/* \u94FE\u63A5 */
.wechat-article a {
  color: #9e7654;
  text-decoration: none;
  border-bottom: 1px solid #c9a882;
  transition: border-color 0.2s;
}

/* \u884C\u5185\u4EE3\u7801 */
.wechat-article code {
  background: rgba(158, 118, 84, 0.1);
  color: #5a4a3a;
  padding: 2px 6px;
  border-radius: 2px;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 0.88em;
}

/* \u4EE3\u7801\u5757 */
.wechat-article pre {
  background: #2a2522;
  color: #ede4da;
  padding: 20px 24px;
  margin: 28px 0;
  overflow-x: auto;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 13.5px;
  line-height: 1.65;
  border-top: 3px solid #9e7654;
}

.wechat-article pre code {
  background: none;
  color: inherit;
  padding: 0;
  border-radius: 0;
}

/* \u8868\u683C - \u8D22\u7ECF\u6570\u636E\u98CE\u683C */
.wechat-article table {
  width: 100%;
  border-collapse: collapse;
  margin: 28px 0;
  font-size: 14.5px;
}

.wechat-article th {
  background: #9e7654;
  color: #fff;
  font-weight: 600;
  padding: 12px 14px;
  text-align: left;
  font-size: 13px;
  letter-spacing: 0.8px;
  text-transform: uppercase;
}

.wechat-article td {
  padding: 11px 14px;
  border-bottom: 1px solid #e0cebc;
  color: #33302e;
}

.wechat-article tr:nth-child(even) {
  background: rgba(158, 118, 84, 0.04);
}

.wechat-article tr:last-child td {
  border-bottom: 2px solid #9e7654;
}

/* \u56FE\u7247 */
.wechat-article img {
  max-width: 100%;
  height: auto !important;
  display: block;
  margin: 28px auto;
  border: none;
  border-radius: 0;
  box-shadow: 0 2px 12px rgba(42, 37, 34, 0.1);
}

.wechat-article figcaption {
  font-size: 13px;
  color: #8a7e74;
  text-align: center;
  margin-top: 8px;
  font-style: italic;
}

/* \u5206\u9694\u7EBF */
.wechat-article hr {
  border: none;
  height: 1px;
  background: #c9a882;
  margin: 36px 0;
}

/* \u9AD8\u4EAE */
.wechat-article .highlight {
  background: linear-gradient(180deg, transparent 60%, rgba(158, 118, 84, 0.2) 60%);
}

/* \u54CD\u5E94\u5F0F */
@media (max-width: 480px) {
  .wechat-article {
    padding: 32px 20px;
  }

  .wechat-article h1 {
    font-size: 25px;
  }

  .wechat-article h2 {
    font-size: 19px;
  }

  .wechat-article p {
    font-size: 15.5px;
  }
}
`,variables:[{name:"primaryColor",type:"color",defaultValue:"#9e7654",description:"\u4E3B\u8272\u8C03\uFF08\u53E4\u94DC\u8272\uFF09"},{name:"textColor",type:"color",defaultValue:"#33302e",description:"\u6B63\u6587\u989C\u8272"},{name:"backgroundColor",type:"color",defaultValue:"#fff1e6",description:"\u80CC\u666F\u989C\u8272\uFF08\u4E09\u6587\u9C7C\u7C89\uFF09"}],defaultStyleSettings:{themeColor:"#9e7654",fontSize:16,lineHeight:1.85,textAlign:"justify"}};var h0={id:"wechat-tech-blueprint",name:"\u6280\u672F\u84DD\u56FE",description:"\u5DE5\u7A0B\u5E08\u98CE\u683C\u6280\u672F\u6A21\u677F\uFF0C\u84DD\u7070\u8272\u8C03\u642D\u914D\u6E05\u6670\u7684\u4FE1\u606F\u5C42\u7EA7\uFF0C\u9002\u5408\u6280\u672F\u6559\u7A0B\u3001\u67B6\u6784\u5206\u6790\u4E0E\u5F00\u6E90\u9879\u76EE\u4ECB\u7ECD",category:"tech",css:F+`
/* \u6280\u672F\u84DD\u56FE\u6A21\u677F - Tech Blueprint Template */
.wechat-article {
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
  background: #f8fafc;
  padding: 40px 36px;
  max-width: 677px;
  margin: 0 auto;
  color: #334155;
  position: relative;
}

/* \u9876\u90E8\u6E10\u53D8\u88C5\u9970\u6761 */
.wechat-article::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: linear-gradient(90deg, #3b82f6 0%, #06b6d4 50%, #8b5cf6 100%);
}

/* \u6BB5\u843D */
.wechat-article p {
  font-size: 15.5px;
  line-height: 1.85;
  margin: 16px 0;
  color: #374151;
  text-align: justify;
  letter-spacing: 0.1px;
}

/* \u4E00\u7EA7\u6807\u9898 - \u9879\u76EE\u540D/\u4E3B\u9898 */
.wechat-article h1 {
  font-size: 26px;
  font-weight: 700;
  color: #0f172a;
  margin: 0 0 24px;
  padding: 20px 0 16px;
  line-height: 1.35;
  letter-spacing: -0.3px;
  border-bottom: 2px solid #e2e8f0;
  position: relative;
}

.wechat-article h1::after {
  content: '';
  position: absolute;
  bottom: -2px;
  left: 0;
  width: 80px;
  height: 2px;
  background: linear-gradient(90deg, #3b82f6, #06b6d4);
}

/* \u4E8C\u7EA7\u6807\u9898 - \u7AE0\u8282 */
.wechat-article h2 {
  font-size: 20px;
  font-weight: 600;
  color: #1e293b;
  margin: 36px 0 16px;
  padding: 10px 0 10px 16px;
  border-left: 4px solid #3b82f6;
  background: linear-gradient(90deg, rgba(59, 130, 246, 0.06) 0%, transparent 100%);
  letter-spacing: 0.2px;
}

/* \u4E09\u7EA7\u6807\u9898 */
.wechat-article h3 {
  font-size: 17px;
  font-weight: 600;
  color: #1e293b;
  margin: 28px 0 12px;
  padding-bottom: 8px;
  border-bottom: 1px dashed #cbd5e1;
}

.wechat-article h3::before {
  content: '#';
  color: #3b82f6;
  margin-right: 8px;
  font-weight: 700;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 15px;
  display: inline-block;
}

/* \u56DB\u7EA7\u6807\u9898 */
.wechat-article h4 {
  font-size: 15.5px;
  font-weight: 600;
  color: #334155;
  margin: 24px 0 10px;
  display: inline-block;
}

.wechat-article h4::before {
  content: '##';
  color: #94a3b8;
  margin-right: 6px;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 13px;
}

/* \u5F3A\u8C03 */
.wechat-article strong {
  font-weight: 600;
  color: #0f172a;
}

.wechat-article em {
  font-style: italic;
  color: #475569;
}

/* \u5F15\u7528 - \u63D0\u793A\u6846\u98CE\u683C */
.wechat-article blockquote {
  border: none;
  border-left: 4px solid #3b82f6;
  padding: 16px 20px;
  margin: 24px 0;
  background: #eff6ff;
  border-radius: 0 8px 8px 0;
  position: relative;
}

.wechat-article blockquote::before {
  content: '\u{1F4A1}';
  position: absolute;
  top: -10px;
  left: -2px;
  font-size: 16px;
  background: #f8fafc;
  padding: 0 4px;
}

.wechat-article blockquote p {
  font-size: 14.5px;
  line-height: 1.75;
  color: #1e40af;
  margin: 6px 0;
}

/* \u5217\u8868 */
.wechat-article ul,
.wechat-article ol {
  list-style: none;
  margin: 20px 0;
  padding: 14px 18px;
  background: #f1f5f9;
  border: none;
  border-radius: 8px;
  font-size: 15px;
  line-height: 1.75;
  color: #374151;
}

.wechat-article ul li {
  padding: 5px 0 5px 22px;
  position: relative;
}

.wechat-article ul li::before {
  content: ' ';
  display: inline-block;
  width: 20px;
  margin-left: -20px;
  width: 8px;
  height: 8px;
  background: linear-gradient(135deg, #3b82f6, #06b6d4);
  border-radius: 2px;
  transform: rotate(45deg);
  vertical-align: middle;
  margin-top: -3px;
  margin-right: 8px; 
}

.wechat-article ol {
  counter-reset: blueprint-counter;
}

.wechat-article ol li {
  padding: 5px 0 5px 30px;
  position: relative;
}

.wechat-article ol li::before {
  counter-increment: blueprint-counter;
  content: counter(blueprint-counter);
  font-weight: 700;
  color: #fff;
  background: linear-gradient(135deg, #3b82f6, #06b6d4);
  font-family: -apple-system, "Segoe UI", "Microsoft YaHei", sans-serif;
  display: inline-block;
  width: 22px;
  height: 22px;
  margin-left: -30px;
  vertical-align: top;
  margin-top: 2px;
  margin-right: 8px; 
  text-align: center;
  line-height: 22px;
  font-size: 11px;
  border-radius: 6px;
}

.wechat-article li span,
.wechat-article li code,
.wechat-article li pre {
  display: inline;
}

/* \u94FE\u63A5 */
.wechat-article a {
  color: #2563eb;
  text-decoration: none;
  border-bottom: 1px solid rgba(37, 99, 235, 0.3);
  font-weight: 500;
}

/* \u884C\u5185\u4EE3\u7801 - \u6280\u672F\u6807\u7B7E\u98CE\u683C */
.wechat-article code {
  background: linear-gradient(135deg, #eef2ff, #e0e7ff);
  color: #4338ca;
  padding: 2px 8px;
  border-radius: 4px;
  font-family: "SF Mono", "Fira Code", Menlo, Consolas, monospace;
  font-size: 0.88em;
  font-weight: 500;
  border: 1px solid rgba(99, 102, 241, 0.15);
}

/* \u4EE3\u7801\u5757 */
.wechat-article pre {
  background: #1e293b;
  color: #e2e8f0;
  padding: 20px 24px;
  margin: 24px 0;
  overflow-x: auto;
  font-family: "SF Mono", "Fira Code", Menlo, Consolas, monospace;
  font-size: 13.5px;
  line-height: 1.7;
  border-radius: 10px;
  border: 1px solid #334155;
  position: relative;
}

.wechat-article pre::before {
  content: '';
  position: absolute;
  top: 12px;
  left: 16px;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: #ef4444;
  box-shadow: 16px 0 0 #eab308, 32px 0 0 #22c55e;
}

.wechat-article pre code {
  background: none;
  color: inherit;
  padding: 0;
  border-radius: 0;
  border: none;
  font-weight: normal;
}

/* \u8868\u683C - \u6570\u636E\u9762\u677F\u98CE\u683C */
.wechat-article table {
  width: 100%;
  border-collapse: collapse;
  margin: 24px 0;
  font-size: 14px;
  border-radius: 8px;
  overflow: hidden;
  border: 1px solid #e2e8f0;
}

.wechat-article th {
  background: linear-gradient(135deg, #1e293b 0%, #334155 100%);
  color: #f1f5f9;
  font-weight: 600;
  padding: 12px 14px;
  text-align: left;
  font-size: 13px;
  letter-spacing: 0.5px;
}

.wechat-article td {
  padding: 11px 14px;
  border-bottom: 1px solid #e2e8f0;
  color: #374151;
}

.wechat-article tr:nth-child(even) {
  background: #f8fafc;
}

.wechat-article tr:last-child td {
  border-bottom: none;
}

/* \u56FE\u7247 */
.wechat-article img {
  max-width: 100%;
  height: auto !important;
  display: block;
  margin: 24px auto;
  border-radius: 10px;
  border: 1px solid #e2e8f0;
  box-shadow: 0 4px 16px rgba(15, 23, 42, 0.08);
}

.wechat-article figcaption {
  font-size: 13px;
  color: #94a3b8;
  text-align: center;
  margin-top: 8px;
}

/* \u5206\u9694\u7EBF */
.wechat-article hr {
  border: none;
  height: 1px;
  background: linear-gradient(90deg, transparent, #cbd5e1, transparent);
  margin: 32px 0;
}

/* \u9AD8\u4EAE */
.wechat-article .highlight {
  background: linear-gradient(180deg, transparent 60%, rgba(59, 130, 246, 0.15) 60%);
}

/* \u54CD\u5E94\u5F0F */
@media (max-width: 480px) {
  .wechat-article {
    padding: 32px 20px;
  }

  .wechat-article h1 {
    font-size: 22px;
  }

  .wechat-article h2 {
    font-size: 18px;
  }

  .wechat-article p {
    font-size: 15px;
  }

  .wechat-article pre {
    padding: 16px;
    font-size: 13px;
  }
}
`,variables:[{name:"primaryColor",type:"color",defaultValue:"#3b82f6",description:"\u4E3B\u8272\u8C03\uFF08\u84DD\u8272\uFF09"},{name:"accentColor",type:"color",defaultValue:"#06b6d4",description:"\u8F85\u52A9\u8272\uFF08\u9752\u8272\uFF09"},{name:"textColor",type:"color",defaultValue:"#374151",description:"\u6B63\u6587\u989C\u8272"},{name:"backgroundColor",type:"color",defaultValue:"#f8fafc",description:"\u80CC\u666F\u989C\u8272"}],defaultStyleSettings:{themeColor:"#3b82f6",fontSize:15,lineHeight:1.85,textAlign:"justify"}};var f0={id:"wechat-literary-garden",name:"\u6587\u82D1\u6E05\u97F5",description:"\u7D20\u96C5\u4E66\u5377\u6C14\u8D28\u7684\u6587\u5B66\u6A21\u677F\uFF0C\u6DE1\u58A8\u7EFF\u914D\u6E29\u6DA6\u7EB8\u8272\uFF0C\u9002\u5408\u968F\u7B14\u3001\u4E66\u8BC4\u3001\u751F\u6D3B\u611F\u609F\u4E0E\u6587\u5316\u8BC4\u8BBA",category:"literary",css:F+`
/* \u6587\u82D1\u6E05\u97F5\u6A21\u677F - Literary Garden Template */
.wechat-article {
  font-family: "Noto Serif SC", "Source Han Serif SC", "Songti SC", Georgia, "Times New Roman", SimSun, serif;
  background: #faf9f4;
  padding: 44px 40px;
  max-width: 677px;
  margin: 0 auto;
  color: #3b3b3b;
  position: relative;
}

/* \u9876\u90E8\u4E66\u7B7E\u88C5\u9970 */
.wechat-article::before {
  content: '';
  position: absolute;
  top: 0;
  left: 48px;
  width: 2px;
  height: 32px;
  background: #7c9a72;
}

.wechat-article::after {
  content: ' ';
  position: absolute;
  top: 0;
  left: 52px;
  width: 2px;
  height: 24px;
  background: #a8c49c;
}

/* \u6BB5\u843D */
.wechat-article p {
  font-size: 16.5px;
  line-height: 2.1;
  margin: 20px 0;
  color: #3b3b3b;
  text-align: justify;
  text-indent: 2em;
  letter-spacing: 0.5px;
}

/* \u4E00\u7EA7\u6807\u9898 - \u5377\u9996\u9898\u540D */
.wechat-article h1 {
  font-size: 28px;
  font-weight: 600;
  color: #2d3a29;
  margin: 0 0 36px;
  padding: 20px 0 20px;
  line-height: 1.4;
  letter-spacing: 6px;
  text-align: center;
  border: none;
  position: relative;
}

.wechat-article h1::after {
  content: ' ';
  display: block;
  width: 100px;
  height: 1px;
  background: linear-gradient(90deg, transparent, #7c9a72, transparent);
  margin: 20px auto 0;
}

/* \u4E8C\u7EA7\u6807\u9898 - \u5C0F\u8F91 */
.wechat-article h2 {
  font-size: 21px;
  font-weight: 600;
  color: #2d3a29;
  margin: 44px 0 20px;
  padding: 0;
  letter-spacing: 3px;
  text-align: center;
  border: none;
  position: relative;
}

.wechat-article h2::before {
  content: '\xB7';
  color: #7c9a72;
  margin-right: 12px;
  font-size: 24px;
  vertical-align: middle;
}

.wechat-article h2::after {
  content: '\xB7';
  color: #7c9a72;
  margin-left: 12px;
  font-size: 24px;
  vertical-align: middle;
}

/* \u4E09\u7EA7\u6807\u9898 */
.wechat-article h3 {
  font-size: 18px;
  font-weight: 600;
  color: #3d4f38;
  margin: 32px 0 14px;
  padding-left: 16px;
  letter-spacing: 1.5px;
  border-left: 3px solid #a8c49c;
}

/* \u56DB\u7EA7\u6807\u9898 */
.wechat-article h4 {
  font-size: 16.5px;
  font-weight: 600;
  color: #4a5a44;
  margin: 24px 0 10px;
  font-style: italic;
}

/* \u5F3A\u8C03 */
.wechat-article strong {
  font-weight: 700;
  color: #2d3a29;
}

.wechat-article em {
  font-style: italic;
  color: #4a5a44;
}

/* \u5F15\u7528 - \u4E66\u9875\u6279\u6CE8 */
.wechat-article blockquote {
  border: none;
  padding: 24px 28px;
  margin: 32px 16px;
  background: linear-gradient(135deg, #f4f2ea 0%, #f0ede4 100%);
  position: relative;
  box-shadow: inset 0 0 0 1px rgba(124, 154, 114, 0.15);
}

.wechat-article blockquote::before {
  content: '"';
  position: absolute;
  top: 4px;
  left: 12px;
  font-size: 40px;
  color: rgba(124, 154, 114, 0.4);
  font-family: Georgia, SimSun, serif;
  line-height: 1;
}

.wechat-article blockquote::after {
  content: '"';
  position: absolute;
  bottom: -4px;
  right: 12px;
  font-size: 40px;
  color: rgba(124, 154, 114, 0.4);
  font-family: Georgia, SimSun, serif;
  line-height: 1;
}

.wechat-article blockquote p {
  font-size: 15.5px;
  line-height: 2;
  text-indent: 0;
  color: #4a5a44;
  margin: 6px 0;
}

/* \u5217\u8868 */
.wechat-article ul,
.wechat-article ol {
  list-style: none;
  margin: 24px 0;
  padding: 16px 24px;
  background: rgba(168, 196, 156, 0.06);
  border: none;
  border-top: 1px solid rgba(124, 154, 114, 0.2);
  border-bottom: 1px solid rgba(124, 154, 114, 0.2);
  font-size: 16px;
  line-height: 1.9;
  color: #3b3b3b;
}

.wechat-article ul li {
  padding: 5px 0 5px 22px;
  position: relative;
}

.wechat-article ul li::before {
  content: '\u25CB';
  color: #7c9a72;
  font-size: 8px;
  display: inline-block;
  width: 20px;
  margin-left: -20px;
  vertical-align: middle;
  margin-top: -2px;
}

.wechat-article ol {
  counter-reset: garden-counter;
}

.wechat-article ol li {
  padding: 5px 0 5px 32px;
  position: relative;
}

.wechat-article ol li::before {
  counter-increment: garden-counter;
  content: counter(garden-counter, cjk-ideographic);
  color: #7c9a72;
  display: inline-block;
  width: 24px;
  margin-left: -32px;
  vertical-align: top;
  margin-top: 2px;
  margin-right: 8px; 
  text-align: center;
  font-size: 14px;
  font-weight: 500;
  font-family: "Noto Serif SC", SimSun, serif;
}



.wechat-article li span,
.wechat-article li code,
.wechat-article li pre {
  display: inline;
}

/* \u94FE\u63A5 */
.wechat-article a {
  color: #5a7a52;
  text-decoration: none;
  border-bottom: 1px dashed rgba(124, 154, 114, 0.5);
}

/* \u884C\u5185\u4EE3\u7801 */
.wechat-article code {
  background: rgba(168, 196, 156, 0.12);
  color: #3d5a35;
  padding: 2px 6px;
  border-radius: 3px;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 0.88em;
}

/* \u4EE3\u7801\u5757 */
.wechat-article pre {
  background: #2d3a29;
  color: #d4ddd0;
  padding: 22px 24px;
  margin: 28px 0;
  overflow-x: auto;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 13.5px;
  line-height: 1.7;
  border-left: 3px solid #7c9a72;
}

.wechat-article pre code {
  background: none;
  color: inherit;
  padding: 0;
  border-radius: 0;
}

/* \u8868\u683C */
.wechat-article table {
  width: 100%;
  border-collapse: collapse;
  margin: 28px 0;
  font-size: 14.5px;
}

.wechat-article th {
  background: #4a5f44;
  color: #f4f2ea;
  font-weight: 600;
  padding: 12px 16px;
  text-align: left;
  font-size: 14px;
  letter-spacing: 1px;
}

.wechat-article td {
  padding: 12px 16px;
  border-bottom: 1px solid rgba(124, 154, 114, 0.15);
  color: #3b3b3b;
}

.wechat-article tr:nth-child(even) {
  background: rgba(168, 196, 156, 0.05);
}

.wechat-article tr:last-child td {
  border-bottom: 2px solid rgba(124, 154, 114, 0.3);
}

/* \u56FE\u7247 */
.wechat-article img {
  max-width: 100%;
  height: auto !important;
  display: block;
  margin: 32px auto;
  border: 6px solid #fff;
  box-shadow: 0 3px 16px rgba(45, 58, 41, 0.08);
  border-radius: 0;
}

.wechat-article figcaption {
  font-size: 13px;
  color: #8a8a7a;
  text-align: center;
  margin-top: 8px;
  font-style: italic;
  letter-spacing: 1px;
}

/* \u5206\u9694\u7EBF - \u82B1\u8349\u7EB9\u9970 */
.wechat-article hr {
  border: none;
  height: auto;
  margin: 40px 0;
  text-align: center;
}

.wechat-article hr::before {
  content: '\u2766';
  color: rgba(124, 154, 114, 0.5);
  font-size: 18px;
}

/* \u9AD8\u4EAE */
.wechat-article .highlight {
  background: linear-gradient(180deg, transparent 55%, rgba(168, 196, 156, 0.25) 55%);
}

/* \u54CD\u5E94\u5F0F */
@media (max-width: 480px) {
  .wechat-article {
    padding: 36px 20px;
  }

  .wechat-article h1 {
    font-size: 24px;
    letter-spacing: 4px;
  }

  .wechat-article h2 {
    font-size: 19px;
  }

  .wechat-article p {
    font-size: 15.5px;
    line-height: 2;
  }

  .wechat-article blockquote {
    margin: 24px 0;
    padding: 20px 22px;
  }
}
`,variables:[{name:"primaryColor",type:"color",defaultValue:"#7c9a72",description:"\u4E3B\u8272\u8C03\uFF08\u82D4\u7EFF\uFF09"},{name:"accentColor",type:"color",defaultValue:"#a8c49c",description:"\u8F85\u52A9\u8272\uFF08\u5AE9\u53F6\u7EFF\uFF09"},{name:"textColor",type:"color",defaultValue:"#3b3b3b",description:"\u6B63\u6587\u989C\u8272"},{name:"titleColor",type:"color",defaultValue:"#2d3a29",description:"\u6807\u9898\u989C\u8272\uFF08\u58A8\u7EFF\uFF09"},{name:"backgroundColor",type:"color",defaultValue:"#faf9f4",description:"\u80CC\u666F\u989C\u8272\uFF08\u7C73\u9EC4\uFF09"}],defaultStyleSettings:{themeColor:"#2d3a29",fontSize:16,lineHeight:2.1,textAlign:"justify"}};var m0={id:"wechat-business-minimal",name:"\u6781\u7B80\u5546\u52A1",description:"\u514B\u5236\u800C\u7CBE\u81F4\u7684\u5546\u52A1\u98CE\u683C\uFF0C\u5927\u91CF\u7559\u767D\u642D\u914D\u7EC6\u7EBF\u6761\u5206\u9694\uFF0C\u9002\u5408\u54C1\u724C\u901A\u8BAF\u3001\u4EA7\u54C1\u516C\u544A\u4E0E\u5546\u4E1A\u7B80\u62A5",category:"business",css:F+`
/* \u6781\u7B80\u5546\u52A1\u6A21\u677F - Business Minimal Template */
.wechat-article {
  font-family: -apple-system, BlinkMacSystemFont, "Helvetica Neue", "PingFang SC", "Microsoft YaHei", sans-serif;
  background: #ffffff;
  padding: 48px 40px;
  max-width: 677px;
  margin: 0 auto;
  color: #222222;
}

/* \u6BB5\u843D */
.wechat-article p {
  font-size: 15px;
  line-height: 1.9;
  margin: 18px 0;
  color: #444444;
  text-align: justify;
  letter-spacing: 0.2px;
}

/* \u4E00\u7EA7\u6807\u9898 */
.wechat-article h1 {
  font-size: 28px;
  font-weight: 300;
  color: #111111;
  margin: 0 0 32px;
  padding: 0 0 20px;
  line-height: 1.35;
  letter-spacing: 2px;
  border-bottom: 1px solid #e5e5e5;
  text-align: center;
}

/* \u4E8C\u7EA7\u6807\u9898 */
.wechat-article h2 {
  font-size: 18px;
  font-weight: 600;
  color: #111111;
  margin: 44px 0 16px;
  padding: 0;
  letter-spacing: 1px;
  text-transform: uppercase;
  position: relative;
}

.wechat-article h2::after {
  content: '';
  display: block;
  width: 32px;
  height: 2px;
  background: #111111;
  margin-top: 10px;
}

/* \u4E09\u7EA7\u6807\u9898 */
.wechat-article h3 {
  font-size: 16px;
  font-weight: 600;
  color: #222222;
  margin: 32px 0 12px;
  letter-spacing: 0.5px;
}

/* \u56DB\u7EA7\u6807\u9898 */
.wechat-article h4 {
  font-size: 14px;
  font-weight: 600;
  color: #555555;
  margin: 24px 0 10px;
  text-transform: uppercase;
  letter-spacing: 1.5px;
}

/* \u5F3A\u8C03 */
.wechat-article strong {
  font-weight: 600;
  color: #111111;
}

.wechat-article em {
  font-style: italic;
  color: #555555;
}

/* \u5F15\u7528 */
.wechat-article blockquote {
  border: none;
  border-top: 1px solid #e5e5e5;
  border-bottom: 1px solid #e5e5e5;
  padding: 24px 0;
  margin: 32px 0;
  background: transparent;
}

.wechat-article blockquote p {
  font-size: 16px;
  line-height: 1.8;
  color: #222222;
  text-align: center;
  font-weight: 300;
  letter-spacing: 0.5px;
  margin: 0;
}

/* \u5217\u8868 */
.wechat-article ul,
.wechat-article ol {
  list-style: none;
  margin: 20px 0;
  padding: 0;
  background: transparent;
  border: none;
  font-size: 15px;
  line-height: 1.8;
  color: #444444;
}

.wechat-article ul li {
  padding: 6px 0 6px 22px;
  position: relative;
  border-bottom: 1px solid #f5f5f5;
}

.wechat-article ul li:last-child {
  border-bottom: none;
}

.wechat-article ul li::before {
  content: '';
  display: inline-block;
  width: 20px;
  margin-left: -20px;
  width: 6px;
  height: 1px;
  background: #111111;
  vertical-align: middle;
  margin-top: -2px;
  margin-right: 8px; 
}

.wechat-article ol {
  counter-reset: minimal-counter;
}

.wechat-article ol li {
  padding: 6px 0 6px 32px;
  position: relative;
  border-bottom: 1px solid #f5f5f5;
}

.wechat-article ol li:last-child {
  border-bottom: none;
}

.wechat-article ol li::before {
  counter-increment: minimal-counter;
  content: counter(minimal-counter);
  display: inline-block;
  width: 24px;
  margin-left: -32px;
  vertical-align: top;
  margin-top: 2px;
  margin-right: 8px;
  font-size: 13px;
  font-weight: 300;
  color: #999999;
  text-align: right;
}



.wechat-article li span,
.wechat-article li code,
.wechat-article li pre {
  display: inline;
}

/* \u94FE\u63A5 */
.wechat-article a {
  color: #111111;
  text-decoration: none;
  border-bottom: 1px solid #cccccc;
}

/* \u884C\u5185\u4EE3\u7801 */
.wechat-article code {
  background: #f8f8f8;
  color: #333333;
  padding: 2px 8px;
  border-radius: 0;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 0.85em;
  border: 1px solid #eeeeee;
}

/* \u4EE3\u7801\u5757 */
.wechat-article pre {
  background: #fafafa;
  color: #333333;
  padding: 24px;
  margin: 28px 0;
  overflow-x: auto;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 13px;
  line-height: 1.7;
  border: 1px solid #eeeeee;
}

.wechat-article pre code {
  background: none;
  color: inherit;
  padding: 0;
  border: none;
}

/* \u8868\u683C */
.wechat-article table {
  width: 100%;
  border-collapse: collapse;
  margin: 28px 0;
  font-size: 14px;
}

.wechat-article th {
  background: transparent;
  color: #999999;
  font-weight: 400;
  padding: 10px 14px;
  text-align: left;
  font-size: 11px;
  letter-spacing: 2px;
  text-transform: uppercase;
  border-bottom: 2px solid #111111;
}

.wechat-article td {
  padding: 12px 14px;
  border-bottom: 1px solid #f0f0f0;
  color: #333333;
}

.wechat-article tr:last-child td {
  border-bottom: 1px solid #e5e5e5;
}

/* \u56FE\u7247 */
.wechat-article img {
  max-width: 100%;
  height: auto !important;
  display: block;
  margin: 32px auto;
  border: none;
  border-radius: 0;
  box-shadow: none;
}

.wechat-article figcaption {
  font-size: 12px;
  color: #999999;
  text-align: center;
  margin-top: 10px;
  letter-spacing: 1px;
  text-transform: uppercase;
}

/* \u5206\u9694\u7EBF */
.wechat-article hr {
  border: none;
  height: 1px;
  background: #e5e5e5;
  margin: 40px 0;
}

/* \u9AD8\u4EAE */
.wechat-article .highlight {
  background: #f5f5f5;
  padding: 1px 4px;
}

/* \u54CD\u5E94\u5F0F */
@media (max-width: 480px) {
  .wechat-article {
    padding: 36px 20px;
  }

  .wechat-article h1 {
    font-size: 24px;
  }
}
`,variables:[{name:"primaryColor",type:"color",defaultValue:"#111111",description:"\u4E3B\u8272\u8C03"},{name:"textColor",type:"color",defaultValue:"#444444",description:"\u6B63\u6587\u989C\u8272"}],defaultStyleSettings:{themeColor:"#111111",fontSize:15,lineHeight:1.9,textAlign:"justify"}};var g0={id:"wechat-press-column",name:"\u6DF1\u5EA6\u4E13\u680F",description:"\u6742\u5FD7\u6DF1\u5EA6\u62A5\u9053\u98CE\u683C\uFF0C\u5927\u6807\u9898\u914D\u7CBE\u81F4\u5C0F\u6807\u7B7E\uFF0C\u9002\u5408\u957F\u6587\u6DF1\u5EA6\u5206\u6790\u3001\u4EBA\u7269\u4E13\u8BBF\u4E0E\u7279\u7A3F\u5199\u4F5C",category:"press",css:F+`
/* \u6DF1\u5EA6\u4E13\u680F\u6A21\u677F - Press Column Template */
.wechat-article {
  font-family: "Georgia", "Noto Serif SC", "Source Han Serif SC", "Songti SC", SimSun, serif;
  background: #ffffff;
  padding: 44px 36px 48px;
  max-width: 677px;
  margin: 0 auto;
  color: #2b2b2b;
  position: relative;
}

/* \u5DE6\u4FA7\u88C5\u9970\u7EBF */
.wechat-article::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 4px;
  height: 100%;
  background: linear-gradient(180deg, #c0392b 0%, #c0392b 120px, #e8e8e8 120px, #e8e8e8 100%);
}

/* \u6BB5\u843D */
.wechat-article p {
  font-size: 16px;
  line-height: 2;
  margin: 18px 0;
  color: #333333;
  text-align: justify;
  letter-spacing: 0.3px;
}

/* \u4E00\u7EA7\u6807\u9898 - \u7279\u7A3F\u5927\u6807\u9898 */
.wechat-article h1 {
  font-size: 34px;
  font-weight: 900;
  color: #1a1a1a;
  margin: 0 0 16px;
  padding: 0;
  line-height: 1.25;
  letter-spacing: -0.5px;
  border: none;
}

.wechat-article h1::after {
  content: 'FEATURE';
  display: block;
  font-family: -apple-system, "Helvetica Neue", "Segoe UI", "Microsoft YaHei", sans-serif;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 4px;
  color: #ffffff;
  background: #c0392b;
  padding: 4px 12px;
  margin-top: 14px;
  display: inline-block;
}

/* \u4E8C\u7EA7\u6807\u9898 */
.wechat-article h2 {
  font-size: 22px;
  font-weight: 700;
  color: #1a1a1a;
  margin: 44px 0 16px;
  padding: 0 0 12px;
  
  border: none;

  background-image: 
    linear-gradient(90deg, #c0392b, #c0392b), /* \u4E0A\u5C42\uFF1A\u77ED\u7C97\u7EA2\u7EBF (\u539F ::before) */
    linear-gradient(90deg, #e0e0e0, #e0e0e0); /* \u4E0B\u5C42\uFF1A\u957F\u7EC6\u7070\u7EBF (\u539F border) */
    

  background-size: 
    40px 3px, /* \u7EA2\u7EBF\uFF1A\u5BBD 40px\uFF0C\u9AD8 3px */
    100% 1px; /* \u7070\u7EBF\uFF1A\u5BBD 100%\uFF0C\u9AD8 1px */
    

  background-position: 
    left bottom, 
    left bottom;
    
  background-repeat: no-repeat;
}

/* \u4E09\u7EA7\u6807\u9898 */
.wechat-article h3 {
  font-size: 18px;
  font-weight: 700;
  color: #2b2b2b;
  margin: 32px 0 12px;
  padding-left: 14px;
  border-left: 3px solid #c0392b;
}

/* \u56DB\u7EA7\u6807\u9898 */
.wechat-article h4 {
  font-size: 16px;
  font-weight: 600;
  color: #444444;
  margin: 24px 0 10px;
  font-style: italic;
}

/* \u5F3A\u8C03 */
.wechat-article strong {
  font-weight: 700;
  color: #1a1a1a;
}

.wechat-article em {
  font-style: italic;
  color: #444444;
}

/* \u5F15\u7528 - \u62C9\u5F15\u8BED/\u91C7\u8BBF\u5F15\u8A00 */
.wechat-article blockquote {
  border: none;
  padding: 28px 32px;
  margin: 36px 0;
  background: #f9f5f3;
  position: relative;
  border-left: 4px solid #c0392b;
}

.wechat-article blockquote::before {
  content: '"';
  position: absolute;
  top: 8px;
  left: 14px;
  font-size: 48px;
  color: rgba(192, 57, 43, 0.2);
  font-family: Georgia, SimSun, serif;
  line-height: 1;
}

.wechat-article blockquote p {
  font-size: 17px;
  line-height: 1.85;
  color: #2b2b2b;
  font-style: italic;
  margin: 4px 0;
}

/* \u5217\u8868 */
.wechat-article ul,
.wechat-article ol {
  list-style: none;
  margin: 22px 0;
  padding: 0 0 0 4px;
  background: transparent;
  border: none;
  font-size: 16px;
  line-height: 1.9;
  color: #333333;
}

.wechat-article ul li {
  padding: 5px 0 5px 22px;
  position: relative;
}

.wechat-article ul li::before {
  content: '';
  display: inline-block;
  width: 20px;
  margin-left: -20px;
  width: 8px;
  height: 8px;
  border: 2px solid #c0392b;
  border-radius: 50%;
  background: transparent;
  vertical-align: middle;
  margin-top: -2px;
  margin-right: 8px; 
}

.wechat-article ol {
  counter-reset: column-counter;
}

.wechat-article ol li {
  padding: 5px 0 5px 34px;
  position: relative;
}

.wechat-article ol li::before {
  counter-increment: column-counter;
  content: counter(column-counter);
  display: inline-block;
  width: 24px;
  margin-left: -34px;
  vertical-align: top;
  margin-top: 2px;
  text-align: center;
  font-size: 14px;
  font-weight: 900;
  color: #c0392b;
  font-family: Georgia, SimSun, serif;
}



.wechat-article li span,
.wechat-article li code,
.wechat-article li pre {
  display: inline;
}

/* \u94FE\u63A5 */
.wechat-article a {
  color: #c0392b;
  text-decoration: none;
  border-bottom: 1px solid rgba(192, 57, 43, 0.3);
}

/* \u884C\u5185\u4EE3\u7801 */
.wechat-article code {
  background: #f5f2f0;
  color: #8b3a2f;
  padding: 2px 6px;
  border-radius: 2px;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 0.88em;
}

/* \u4EE3\u7801\u5757 */
.wechat-article pre {
  background: #1e1e1e;
  color: #d4d4d4;
  padding: 22px 24px;
  margin: 28px 0;
  overflow-x: auto;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 13.5px;
  line-height: 1.65;
  border-top: 3px solid #c0392b;
}

.wechat-article pre code {
  background: none;
  color: inherit;
  padding: 0;
  border-radius: 0;
}

/* \u8868\u683C */
.wechat-article table {
  width: 100%;
  border-collapse: collapse;
  margin: 28px 0;
  font-size: 14.5px;
}

.wechat-article th {
  background: #c0392b;
  color: #ffffff;
  font-weight: 600;
  padding: 12px 14px;
  text-align: left;
  font-size: 13px;
  letter-spacing: 0.5px;
}

.wechat-article td {
  padding: 12px 14px;
  border-bottom: 1px solid #eeeeee;
  color: #333333;
}

.wechat-article tr:nth-child(even) {
  background: #faf8f7;
}

.wechat-article tr:last-child td {
  border-bottom: 2px solid #c0392b;
}

/* \u56FE\u7247 */
.wechat-article img {
  max-width: 100%;
  height: auto !important;
  display: block;
  margin: 32px auto;
  border-radius: 0;
  box-shadow: 0 2px 16px rgba(0, 0, 0, 0.08);
}

.wechat-article figcaption {
  font-size: 13px;
  color: #888888;
  text-align: center;
  margin-top: 10px;
  font-style: italic;
}

/* \u5206\u9694\u7EBF */
.wechat-article hr {
  border: none;
  height: auto;
  margin: 40px 0;
  text-align: center;
}

.wechat-article hr::before {
  content: '\u25A0 \u25A0 \u25A0';
  color: #c0392b;
  font-size: 6px;
  letter-spacing: 6px;
}

/* \u9AD8\u4EAE */
.wechat-article .highlight {
  background: linear-gradient(180deg, transparent 55%, rgba(192, 57, 43, 0.12) 55%);
}

/* \u54CD\u5E94\u5F0F */
@media (max-width: 480px) {
  .wechat-article {
    padding: 36px 20px;
  }

  .wechat-article h1 {
    font-size: 28px;
  }

  .wechat-article h2 {
    font-size: 20px;
  }

  .wechat-article p {
    font-size: 15.5px;
  }
}
`,variables:[{name:"primaryColor",type:"color",defaultValue:"#c0392b",description:"\u4E3B\u8272\u8C03\uFF08\u7816\u7EA2\uFF09"},{name:"textColor",type:"color",defaultValue:"#333333",description:"\u6B63\u6587\u989C\u8272"}],defaultStyleSettings:{themeColor:"#c0392b",fontSize:16,lineHeight:2,textAlign:"justify"}};var x0={id:"wechat-lifestyle-warmth",name:"\u6696\u5149\u65E5\u8BB0",description:"\u6E29\u6696\u67D4\u548C\u7684\u65E5\u8BB0\u98CE\u683C\uFF0C\u5976\u6CB9\u6696\u8272\u8C03\u914D\u5706\u89D2\u5361\u7247\uFF0C\u9002\u5408\u751F\u6D3B\u8BB0\u5F55\u3001\u7F8E\u98DF\u5206\u4EAB\u4E0E\u65C5\u884C\u672D\u8BB0",category:"lifestyle",css:F+`
/* \u6696\u5149\u65E5\u8BB0\u6A21\u677F - Warmth Diary Template */
.wechat-article {
  font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
  background: #fdf6ee;
  padding: 40px 36px;
  max-width: 677px;
  margin: 0 auto;
  color: #5a4a3a;
  position: relative;
}

/* \u9876\u90E8\u88C5\u9970 - \u6696\u8272\u6E10\u53D8 */
.wechat-article::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: linear-gradient(90deg, #e8a87c, #d4956b, #c98860);
  border-radius: 0 0 2px 2px;
}

/* \u6BB5\u843D */
.wechat-article p {
  font-size: 15.5px;
  line-height: 2;
  margin: 16px 0;
  color: #5a4a3a;
  text-align: justify;
  letter-spacing: 0.3px;
}

/* \u4E00\u7EA7\u6807\u9898 */
.wechat-article h1 {
  font-size: 26px;
  font-weight: 700;
  color: #3d2e1e;
  margin: 0 0 28px;
  padding: 16px 24px;
  line-height: 1.4;
  text-align: center;
  background: linear-gradient(135deg, #fff5eb 0%, #fcecd8 100%);
  border-radius: 16px;
  border: none;
}

.wechat-article h1::before {
  content: '\u2726';
  display: block;
  font-size: 14px;
  color: #d4956b;
  margin-bottom: 8px;
}

/* \u4E8C\u7EA7\u6807\u9898 */
.wechat-article h2 {
  font-size: 19px;
  font-weight: 600;
  color: #3d2e1e;
  margin: 36px 0 14px;
  padding: 10px 16px;
  background: #fff8f1;
  border-radius: 10px;
  border-left: 4px solid #e8a87c;
  letter-spacing: 0.3px;
}

/* \u4E09\u7EA7\u6807\u9898 */
.wechat-article h3 {
  font-size: 17px;
  font-weight: 600;
  color: #4a3a2a;
  margin: 28px 0 10px;
  position: relative;
  padding-left: 20px;
}

.wechat-article h3::before {
  content: '\u25D5';
  position: absolute;
  left: 0;
  color: #e8a87c;
  font-size: 12px;
  top: 4px;
  display: inline-block;
}

/* \u56DB\u7EA7\u6807\u9898 */
.wechat-article h4 {
  font-size: 15.5px;
  font-weight: 600;
  color: #5a4a3a;
  margin: 24px 0 8px;
}

/* \u5F3A\u8C03 */
.wechat-article strong {
  font-weight: 600;
  color: #3d2e1e;
}

.wechat-article em {
  font-style: italic;
  color: #7a6a5a;
}

/* \u5F15\u7528 - \u65E5\u8BB0\u6458\u6284 */
.wechat-article blockquote {
  border: none;
  padding: 20px 24px;
  margin: 24px 0;
  background: #fff5eb;
  border-radius: 12px;
  position: relative;
  box-shadow: 0 2px 8px rgba(212, 149, 107, 0.1);
}

.wechat-article blockquote::before {
  content: '\u{1F4DD}';
  position: absolute;
  top: -10px;
  left: 16px;
  font-size: 16px;
  background: #fdf6ee;
  padding: 0 4px;
}

.wechat-article blockquote p {
  font-size: 15px;
  line-height: 1.9;
  color: #6a5a4a;
  margin: 4px 0;
}

/* \u5217\u8868 */
.wechat-article ul,
.wechat-article ol {
  list-style: none;
  margin: 18px 0;
  padding: 14px 20px;
  background: #fff8f1;
  border: none;
  border-radius: 12px;
  font-size: 15px;
  line-height: 1.85;
  color: #5a4a3a;
}

.wechat-article ul li {
  padding: 5px 0 5px 22px;
  position: relative;
}

.wechat-article ul li::before {
  content: '\u2661';
  color: #e8a87c;
  font-size: 10px;
  display: inline-block;
  width: 20px;
  margin-left: -20px;
  vertical-align: middle;
  margin-top: -2px;
}

.wechat-article ol {
  counter-reset: warmth-counter;
}

.wechat-article ol li {
  padding: 5px 0 5px 30px;
  position: relative;
}

.wechat-article ol li::before {
  counter-increment: warmth-counter;
  content: counter(warmth-counter);
  font-weight: 700;
  color: #fff;
  background: linear-gradient(135deg, #e8a87c, #d4956b);
  display: inline-block;
  width: 22px;
  height: 22px;
  margin-left: -30px;
  vertical-align: top;
  margin-top: 2px;
  text-align: center;
  line-height: 22px;
  font-size: 11px;
  margin-right: 8px; 
  border-radius: 50%;
}

.wechat-article li span,
.wechat-article li code,
.wechat-article li pre {
  display: inline;
}

/* \u94FE\u63A5 */
.wechat-article a {
  color: #c98860;
  text-decoration: none;
  border-bottom: 1px dashed #d4956b;
}

/* \u884C\u5185\u4EE3\u7801 */
.wechat-article code {
  background: rgba(232, 168, 124, 0.12);
  color: #8b5e3c;
  padding: 2px 8px;
  border-radius: 6px;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 0.87em;
}

/* \u4EE3\u7801\u5757 */
.wechat-article pre {
  background: #3d2e1e;
  color: #f0e6d8;
  padding: 20px 24px;
  margin: 24px 0;
  overflow-x: auto;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 13px;
  line-height: 1.7;
  border-radius: 12px;
}

.wechat-article pre code {
  background: none;
  color: inherit;
  padding: 0;
  border-radius: 0;
}

/* \u8868\u683C */
.wechat-article table {
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
  margin: 24px 0;
  font-size: 14px;
  border-radius: 12px;
  overflow: hidden;
  border: 1px solid #f0e0d0;
}

.wechat-article th {
  background: linear-gradient(135deg, #e8a87c, #d4956b);
  color: #ffffff;
  font-weight: 600;
  padding: 12px 14px;
  text-align: left;
  font-size: 13px;
}

.wechat-article td {
  padding: 11px 14px;
  border-bottom: 1px solid #f5ebe0;
  color: #5a4a3a;
}

.wechat-article tr:nth-child(even) {
  background: #fff8f1;
}

.wechat-article tr:last-child td {
  border-bottom: none;
}

/* \u56FE\u7247 */
.wechat-article img {
  max-width: 100%;
  height: auto !important;
  display: block;
  margin: 28px auto;
  border-radius: 12px;
  box-shadow: 0 4px 16px rgba(93, 64, 40, 0.1);
}

.wechat-article figcaption {
  font-size: 13px;
  color: #a08878;
  text-align: center;
  margin-top: 8px;
}

/* \u5206\u9694\u7EBF */
.wechat-article hr {
  border: none;
  height: auto;
  margin: 32px 0;
  text-align: center;
}

.wechat-article hr::before {
  content: '\xB7 \xB7 \xB7';
  color: #d4956b;
  font-size: 16px;
  letter-spacing: 8px;
}

/* \u9AD8\u4EAE */
.wechat-article .highlight {
  background: linear-gradient(180deg, transparent 55%, rgba(232, 168, 124, 0.2) 55%);
}

/* \u54CD\u5E94\u5F0F */
@media (max-width: 480px) {
  .wechat-article {
    padding: 32px 20px;
  }

  .wechat-article h1 {
    font-size: 22px;
    padding: 14px 20px;
  }

  .wechat-article h2 {
    font-size: 17px;
  }

  .wechat-article p {
    font-size: 15px;
  }
}
`,variables:[{name:"primaryColor",type:"color",defaultValue:"#e8a87c",description:"\u4E3B\u8272\u8C03\uFF08\u6696\u6A58\uFF09"},{name:"accentColor",type:"color",defaultValue:"#d4956b",description:"\u8F85\u52A9\u8272\uFF08\u7126\u7CD6\uFF09"},{name:"backgroundColor",type:"color",defaultValue:"#fdf6ee",description:"\u80CC\u666F\u989C\u8272\uFF08\u5976\u6CB9\u8272\uFF09"}],defaultStyleSettings:{themeColor:"#d4956b",fontSize:15,lineHeight:2,textAlign:"justify"}};var b0={id:"wechat-literary-poetic",name:"\u8BD7\u610F\u7559\u767D",description:"\u6781\u81F4\u7559\u767D\u7684\u73B0\u4EE3\u6587\u5B66\u98CE\u683C\uFF0C\u5927\u91CF\u547C\u5438\u7A7A\u95F4\u642D\u914D\u4F18\u96C5\u5B57\u4F53\uFF0C\u9002\u5408\u6563\u6587\u3001\u8BD7\u6B4C\u4E0E\u54F2\u7406\u77ED\u6587",category:"literary",css:F+`
/* \u8BD7\u610F\u7559\u767D\u6A21\u677F - Poetic Whitespace Template */
.wechat-article {
  font-family: "Noto Serif SC", "Source Han Serif SC", "Songti SC", Georgia, SimSun, serif;
  background: #fdfdfc;
  padding: 56px 48px;
  max-width: 677px;
  margin: 0 auto;
  color: #3a3a3a;
}

/* \u6BB5\u843D - \u5927\u884C\u8DDD\uFF0C\u4F18\u96C5\u547C\u5438\u611F */
.wechat-article p {
  font-size: 16.5px;
  line-height: 2.4;
  margin: 24px 0;
  color: #3a3a3a;
  text-align: justify;
  letter-spacing: 1px;
}

/* \u4E00\u7EA7\u6807\u9898 - \u8BD7\u9898 */
.wechat-article h1 {
  font-size: 30px;
  font-weight: 400;
  color: #1a1a1a;
  margin: 0 0 48px;
  padding: 32px 0;
  line-height: 1.5;
  letter-spacing: 8px;
  text-align: center;
  border: none;
  position: relative;
}

.wechat-article h1::before {
  content: ' ';
  display: block;
  width: 1px;
  height: 40px;
  background: linear-gradient(180deg, transparent, #bbb, transparent);
  margin: 0 auto 24px;
}

.wechat-article h1::after {
  content: ' ';
  display: block;
  width: 1px;
  height: 40px;
  background: linear-gradient(180deg, transparent, #bbb, transparent);
  margin: 24px auto 0;
}

/* \u4E8C\u7EA7\u6807\u9898 */
.wechat-article h2 {
  font-size: 20px;
  font-weight: 400;
  color: #2a2a2a;
  margin: 56px 0 24px;
  padding: 0;
  letter-spacing: 6px;
  text-align: center;
  border: none;
}

/* \u4E09\u7EA7\u6807\u9898 */
.wechat-article h3 {
  font-size: 17px;
  font-weight: 600;
  color: #3a3a3a;
  margin: 40px 0 16px;
  letter-spacing: 3px;
  text-align: center;
}

/* \u56DB\u7EA7\u6807\u9898 */
.wechat-article h4 {
  font-size: 16px;
  font-weight: 400;
  color: #555555;
  margin: 32px 0 12px;
  letter-spacing: 2px;
  font-style: italic;
}

/* \u5F3A\u8C03 */
.wechat-article strong {
  font-weight: 600;
  color: #1a1a1a;
}

.wechat-article em {
  font-style: italic;
  color: #666666;
}

/* \u5F15\u7528 - \u8BD7\u884C/\u540D\u53E5 */
.wechat-article blockquote {
  border: none;
  padding: 36px 24px;
  margin: 40px 0;
  background: transparent;
  text-align: center;
  position: relative;
}

.wechat-article blockquote::before {
  content: '';
  display: block;
  width: 40px;
  height: 1px;
  background: #ccc;
  margin: 0 auto 20px;
}

.wechat-article blockquote::after {
  content: '';
  display: block;
  width: 40px;
  height: 1px;
  background: #ccc;
  margin: 20px auto 0;
}

.wechat-article blockquote p {
  font-size: 18px;
  line-height: 2.2;
  color: #2a2a2a;
  text-align: center;
  letter-spacing: 2px;
  margin: 4px 0;
  font-weight: 400;
}

/* \u5217\u8868 */
.wechat-article ul,
.wechat-article ol {
  list-style: none;
  margin: 28px 0;
  padding: 0;
  background: transparent;
  border: none;
  font-size: 16px;
  line-height: 2.2;
  color: #3a3a3a;
}

.wechat-article ul li {
  padding: 6px 0 6px 24px;
  position: relative;
}

.wechat-article ul li::before {
  content: '\u2014';
  color: #cccccc;
  font-size: 14px;
  display: inline-block;
  width: 20px;
  margin-left: -20px;
  vertical-align: middle;
  margin-top: -2px;
}

.wechat-article ol {
  counter-reset: poetic-counter;
}

.wechat-article ol li {
  padding: 6px 0 6px 30px;
  position: relative;
}

.wechat-article ol li::before {
  counter-increment: poetic-counter;
  content: counter(poetic-counter);
  color: #bbbbbb;
  display: inline-block;
  width: 22px;
  margin-left: -30px;
  vertical-align: top;
  margin-top: 4px;
  margin-right: 8px; 
  text-align: center;
  font-size: 13px;
  font-weight: 300;
  font-family: Georgia, SimSun, serif;
}



.wechat-article li span,
.wechat-article li code,
.wechat-article li pre {
  display: inline;
}

/* \u94FE\u63A5 */
.wechat-article a {
  color: #3a3a3a;
  text-decoration: none;
  border-bottom: 1px solid #ddd;
}

/* \u884C\u5185\u4EE3\u7801 */
.wechat-article code {
  background: #f5f5f3;
  color: #555555;
  padding: 2px 8px;
  border-radius: 3px;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 0.85em;
}

/* \u4EE3\u7801\u5757 */
.wechat-article pre {
  background: #f8f8f6;
  color: #3a3a3a;
  padding: 24px 28px;
  margin: 32px 0;
  overflow-x: auto;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 13px;
  line-height: 1.7;
  border: 1px solid #eeeeee;
}

.wechat-article pre code {
  background: none;
  color: inherit;
  padding: 0;
}

/* \u8868\u683C */
.wechat-article table {
  width: 100%;
  border-collapse: collapse;
  margin: 32px 0;
  font-size: 14px;
}

.wechat-article th {
  background: transparent;
  color: #999999;
  font-weight: 400;
  padding: 12px 16px;
  text-align: left;
  font-size: 12px;
  letter-spacing: 3px;
  text-transform: uppercase;
  border-bottom: 1px solid #e5e5e5;
}

.wechat-article td {
  padding: 14px 16px;
  border-bottom: 1px solid #f0f0f0;
  color: #3a3a3a;
  font-size: 15px;
}

.wechat-article tr:last-child td {
  border-bottom: 1px solid #e5e5e5;
}

/* \u56FE\u7247 */
.wechat-article img {
  max-width: 90%;
  height: auto !important;
  display: block;
  margin: 40px auto;
  border: none;
  border-radius: 0;
  box-shadow: none;
}

.wechat-article figcaption {
  font-size: 13px;
  color: #bbbbbb;
  text-align: center;
  margin-top: 12px;
  letter-spacing: 2px;
}

/* \u5206\u9694\u7EBF - \u6781\u7B80\u7AD6\u7EBF */
.wechat-article hr {
  border: none;
  height: auto;
  margin: 48px 0;
  text-align: center;
}

.wechat-article hr::before {
  content: '';
  display: inline-block;
  width: 1px;
  height: 32px;
  background: linear-gradient(180deg, transparent, #ccc, transparent);
  vertical-align: middle;
}

/* \u9AD8\u4EAE */
.wechat-article .highlight {
  background: transparent;
  border-bottom: 1px solid #ccc;
}

/* \u54CD\u5E94\u5F0F */
@media (max-width: 480px) {
  .wechat-article {
    padding: 40px 24px;
  }

  .wechat-article h1 {
    font-size: 24px;
    letter-spacing: 6px;
  }

  .wechat-article h2 {
    font-size: 18px;
  }

  .wechat-article p {
    font-size: 15.5px;
    line-height: 2.2;
  }

  .wechat-article blockquote p {
    font-size: 16px;
  }
}
`,variables:[{name:"textColor",type:"color",defaultValue:"#3a3a3a",description:"\u6B63\u6587\u989C\u8272"},{name:"backgroundColor",type:"color",defaultValue:"#fdfdfc",description:"\u80CC\u666F\u989C\u8272"}],defaultStyleSettings:{themeColor:"#1a1a1a",fontSize:16,lineHeight:2.4,textAlign:"justify"}};var w0={id:"wechat-dark-minimal",name:"\u6697\u591C\u6781\u7B80",description:"\u7EAF\u7CB9\u7684\u6DF1\u8272\u6781\u7B80\u98CE\u683C\uFF0C\u4F4E\u5BF9\u6BD4\u5EA6\u67D4\u548C\u6587\u5B57\u642D\u914D\u7CBE\u7EC6\u5206\u9694\u7EBF\uFF0C\u9002\u5408\u591C\u95F4\u9605\u8BFB\u3001\u6DF1\u5EA6\u601D\u8003\u4E0E\u4E2A\u4EBA\u968F\u7B14",category:"dark",css:F+`
.wechat-article {
  font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", "Hiragino Sans GB", "Segoe UI", "Microsoft YaHei", sans-serif;
  background: #1a1a2e;
  padding: 44px 40px;
  max-width: 677px;
  margin: 0 auto;
  color: #a8a8c0;
}

.wechat-article p {
  font-size: 15px;
  line-height: 1.95;
  margin: 16px 0;
  color: #a8a8c0;
  text-align: justify;
  letter-spacing: 0.3px;
}

.wechat-article h1 {
  font-size: 26px;
  font-weight: 300;
  color: #e8e8f0;
  margin: 0 0 32px;
  padding: 0 0 20px;
  text-align: center;
  letter-spacing: 4px;
  border-bottom: 1px solid #2a2a45;
  border-top: none;
  border-left: none;
  border-right: none;
}

.wechat-article h2 {
  font-size: 19px;
  font-weight: 500;
  color: #d0d0e0;
  margin: 40px 0 16px;
  padding: 0;
  letter-spacing: 1px;
  position: relative;
}

.wechat-article h2::after {
  content: '';
  display: block;
  width: 28px;
  height: 1px;
  background: #4a4a6a;
  margin-top: 10px;
}

.wechat-article h3 {
  font-size: 16px;
  font-weight: 500;
  color: #c0c0d8;
  margin: 28px 0 10px;
}

.wechat-article h4 {
  font-size: 14px;
  font-weight: 500;
  color: #9898b0;
  margin: 22px 0 8px;
  text-transform: uppercase;
  letter-spacing: 2px;
}

.wechat-article strong { font-weight: 600; color: #e0e0f0; }
.wechat-article em { font-style: italic; color: #8888a8; }

.wechat-article blockquote {
  border: none;
  border-left: 2px solid #3a3a58;
  padding: 16px 24px;
  margin: 28px 0;
  background: rgba(255, 255, 255, 0.02);
}

.wechat-article blockquote p {
  font-size: 14.5px;
  line-height: 1.85;
  color: #8888a8;
  margin: 4px 0;
  font-style: italic;
}

.wechat-article ul,
.wechat-article ol {
  list-style: none;
  margin: 20px 0;
  padding: 0;
  background: transparent;
  border: none;
  font-size: 15px;
  line-height: 1.85;
  color: #a8a8c0;
}

.wechat-article ul li {
  padding: 5px 0 5px 20px;
  position: relative;
  border-bottom: 1px solid rgba(255, 255, 255, 0.03);
}

.wechat-article ul li:last-child { border-bottom: none; }

.wechat-article ul li::before {
  content: '';
  display: inline-block;
  width: 20px;
  margin-left: -20px;
  width: 5px;
  height: 1px;
  background: #5a5a7a;
  vertical-align: middle;
  margin-top: -2px;
}

.wechat-article ol { counter-reset: dark-min; }
.wechat-article ol li {
  padding: 5px 0 5px 28px;
  position: relative;
  border-bottom: 1px solid rgba(255, 255, 255, 0.03);
}

.wechat-article ol li:last-child { border-bottom: none; }

.wechat-article ol li::before {
  counter-increment: dark-min;
  content: counter(dark-min);
  display: inline-block;
  width: 24px;
  margin-left: -28px;
  vertical-align: top;
  margin-top: 6px;
  margin-right: 8px; 
  font-size: 12px;
  font-weight: 300;
  color: #5a5a7a;
  text-align: left;
}

.wechat-article li span,
.wechat-article li code,
.wechat-article li pre { display: inline; }

.wechat-article a {
  color: #7878b0;
  text-decoration: none;
  border-bottom: 1px solid #3a3a58;
}

.wechat-article code {
  background: rgba(255, 255, 255, 0.05);
  color: #b8b8d8;
  padding: 2px 8px;
  border-radius: 3px;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 0.85em;
  border: 1px solid #2a2a45;
}

.wechat-article pre {
  background: #12121f;
  color: #b8b8d8;
  padding: 22px 24px;
  margin: 28px 0;
  overflow-x: auto;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 13px;
  line-height: 1.7;
  border: 1px solid #22223a;
}

.wechat-article pre code {
  background: none;
  color: inherit;
  padding: 0;
  border: none;
}

.wechat-article table {
  width: 100%;
  border-collapse: collapse;
  margin: 28px 0;
  font-size: 14px;
}

.wechat-article th {
  background: transparent;
  color: #686888;
  font-weight: 400;
  padding: 10px 14px;
  text-align: left;
  font-size: 11px;
  letter-spacing: 2px;
  text-transform: uppercase;
  border-bottom: 1px solid #2a2a45;
}

.wechat-article td {
  padding: 12px 14px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.04);
  color: #a8a8c0;
}

.wechat-article tr:last-child td { border-bottom: 1px solid #2a2a45; }

.wechat-article img {
  max-width: 100%;
  height: auto !important;
  display: block;
  margin: 28px auto;
  border-radius: 4px;
  opacity: 0.92;
}

.wechat-article hr {
  border: none;
  height: 1px;
  background: #2a2a45;
  margin: 40px 0;
}

.wechat-article .highlight {
  background: rgba(120, 120, 176, 0.15);
  padding: 1px 4px;
}

@media (max-width: 480px) {
  .wechat-article { padding: 36px 22px; }
  .wechat-article h1 { font-size: 22px; letter-spacing: 2px; }
}
`,variables:[{name:"primaryColor",type:"color",defaultValue:"#7878b0",description:"\u4E3B\u8272\u8C03\uFF08\u6697\u7D2B\u7070\uFF09"},{name:"backgroundColor",type:"color",defaultValue:"#1a1a2e",description:"\u80CC\u666F\u989C\u8272"}],defaultStyleSettings:{themeColor:"#7878b0",fontSize:15,lineHeight:1.95,textAlign:"justify"}};var y0={id:"wechat-dark-neon",name:"\u9713\u8679\u90FD\u5E02",description:"\u8D5B\u535A\u670B\u514B\u9713\u8679\u98CE\u683C\uFF0C\u6DF1\u8272\u80CC\u666F\u642D\u914D\u9C9C\u660E\u8367\u5149\u8272\u70B9\u7F00\uFF0C\u9002\u5408\u6F6E\u6D41\u8D44\u8BAF\u3001\u7535\u7ADE\u5185\u5BB9\u4E0E\u5148\u950B\u8BBE\u8BA1\u8BDD\u9898",category:"dark",css:F+`
.wechat-article {
  font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", "Hiragino Sans GB", "Segoe UI", "Microsoft YaHei", sans-serif;
  background: #0c0c1d;
  padding: 40px 36px;
  max-width: 677px;
  margin: 0 auto;
  color: #b0b8d0;
  position: relative;
}

.wechat-article::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: linear-gradient(90deg, #ff006e, #8338ec, #3a86ff, #06d6a0);
}

.wechat-article p {
  font-size: 15px;
  line-height: 1.85;
  margin: 16px 0;
  color: #b0b8d0;
  text-align: justify;
}

.wechat-article h1 {
  font-size: 26px;
  font-weight: 700;
  color: #ffffff;
  margin: 12px 0 24px;
  padding: 18px 0;
  text-align: center;
  letter-spacing: 2px;
  border: none;
  position: relative;
  text-shadow: 0 0 20px rgba(131, 56, 236, 0.5);
}

.wechat-article h1::after {
  content: '';
  display: block;
  width: 60px;
  height: 3px;
  background: linear-gradient(90deg, #ff006e, #8338ec);
  margin: 16px auto 0;
  border-radius: 2px;
}

.wechat-article h2 {
  font-size: 19px;
  font-weight: 600;
  color: #e0e4f0;
  margin: 36px 0 14px;
  padding: 8px 0 8px 16px;
  border-left: 3px solid #8338ec;
  background: linear-gradient(90deg, rgba(131, 56, 236, 0.08) 0%, transparent 100%);
}

.wechat-article h3 {
  font-size: 16px;
  font-weight: 600;
  color: #3a86ff;
  margin: 28px 0 10px;
}

.wechat-article h3::before {
  content: '//';
  color: #8338ec;
  margin-right: 8px;
  font-weight: 400;
  display: inline-block;
}

.wechat-article h4 {
  font-size: 15px;
  font-weight: 600;
  color: #06d6a0;
  margin: 22px 0 8px;
}

.wechat-article strong { font-weight: 600; color: #e8ecf8; }
.wechat-article em { font-style: italic; color: #8890a8; }

.wechat-article blockquote {
  border: 1px solid #1e1e3a;
  border-left: 3px solid #ff006e;
  padding: 16px 20px;
  margin: 24px 0;
  background: rgba(255, 0, 110, 0.04);
  border-radius: 0 8px 8px 0;
}

.wechat-article blockquote p {
  font-size: 14.5px;
  line-height: 1.8;
  color: #c898b0;
  margin: 4px 0;
}

.wechat-article ul,
.wechat-article ol {
  list-style: none;
  margin: 18px 0;
  padding: 14px 18px;
  background: rgba(131, 56, 236, 0.04);
  border: 1px solid #1e1e3a;
  border-radius: 8px;
  font-size: 15px;
  line-height: 1.85;
  color: #b0b8d0;
}

.wechat-article ul li {
  padding: 4px 0 4px 22px;
  position: relative;
}

.wechat-article ul li::before {
  content: '\u25B9';
  color: #8338ec;
  font-size: 14px;
  display: inline-block;
  width: 20px;
  margin-left: -20px;
  vertical-align: middle;
  margin-top: -2px;
}

.wechat-article ol { counter-reset: neon-c; }
.wechat-article ol li {
  padding: 4px 0 4px 30px;
  position: relative;
}

.wechat-article ol li::before {
  counter-increment: neon-c;
  content: '0' counter(neon-c);
  display: inline-block;
  width: 26px;
  margin-left: -30px;
  vertical-align: top;
  margin-top: 5px;
  margin-right: 8px; 
  font-size: 12px;
  font-weight: 700;
  color: #ff006e;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  letter-spacing: 1px;
}

.wechat-article li span,
.wechat-article li code,
.wechat-article li pre { display: inline; }

.wechat-article a {
  color: #3a86ff;
  text-decoration: none;
  border-bottom: 1px dashed rgba(58, 134, 255, 0.4);
}

.wechat-article code {
  background: rgba(131, 56, 236, 0.1);
  color: #b080e0;
  padding: 2px 8px;
  border-radius: 4px;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 0.87em;
  border: 1px solid #2a2a4a;
}

.wechat-article pre {
  background: #080818;
  color: #c8d0e8;
  padding: 20px 24px;
  margin: 24px 0;
  overflow-x: auto;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 13px;
  line-height: 1.7;
  border-radius: 8px;
  border: 1px solid #1e1e3a;
  position: relative;
}

.wechat-article pre::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 2px;
  background: linear-gradient(90deg, #ff006e, #8338ec, #3a86ff);
  border-radius: 8px 8px 0 0;
}

.wechat-article pre code {
  background: none;
  color: inherit;
  padding: 0;
  border: none;
}

.wechat-article table {
  width: 100%;
  border-collapse: collapse;
  margin: 24px 0;
  font-size: 14px;
  border: 1px solid #1e1e3a;
  overflow: hidden;
}

.wechat-article th {
  background: linear-gradient(135deg, rgba(131, 56, 236, 0.2), rgba(58, 134, 255, 0.15));
  color: #d0d8f0;
  font-weight: 600;
  padding: 11px 14px;
  text-align: left;
  font-size: 13px;
  border-bottom: 1px solid #2a2a4a;
}

.wechat-article td {
  padding: 10px 14px;
  border-bottom: 1px solid #1a1a30;
  color: #a0a8c0;
}

.wechat-article tr:nth-child(even) { background: rgba(131, 56, 236, 0.03); }
.wechat-article tr:last-child td { border-bottom: none; }

.wechat-article img {
  max-width: 100%;
  height: auto !important;
  display: block;
  margin: 28px auto;
  border-radius: 8px;
  border: 1px solid #1e1e3a;
}

.wechat-article hr {
  border: none;
  height: 1px;
  background: linear-gradient(90deg, transparent, #2a2a4a, transparent);
  margin: 36px 0;
}

.wechat-article .highlight {
  background: rgba(131, 56, 236, 0.15);
  padding: 1px 4px;
  border-radius: 2px;
}

@media (max-width: 480px) {
  .wechat-article { padding: 32px 20px; }
  .wechat-article h1 { font-size: 22px; }
}
`,variables:[{name:"primaryColor",type:"color",defaultValue:"#8338ec",description:"\u4E3B\u8272\u8C03\uFF08\u9713\u8679\u7D2B\uFF09"},{name:"accentColor",type:"color",defaultValue:"#ff006e",description:"\u5F3A\u8C03\u8272\uFF08\u9713\u8679\u7C89\uFF09"},{name:"backgroundColor",type:"color",defaultValue:"#0c0c1d",description:"\u80CC\u666F\u989C\u8272"}],defaultStyleSettings:{themeColor:"#8338ec",fontSize:15,lineHeight:1.85,textAlign:"justify"}};var T0={id:"wechat-retro-typewriter",name:"\u590D\u53E4\u6253\u5B57\u673A",description:"\u8001\u5F0F\u6253\u5B57\u673A\u8D28\u611F\uFF0C\u7B49\u5BBD\u5B57\u4F53\u914D\u6CDB\u9EC4\u7EB8\u5F20\u5E95\u8272\uFF0C\u9002\u5408\u4E2A\u4EBA\u968F\u7B14\u3001\u590D\u53E4\u5F71\u8BC4\u4E0E\u6000\u65E7\u98CE\u683C\u5185\u5BB9",category:"retro",css:F+`
.wechat-article {
  font-family: "Courier New", "Noto Serif SC", "Songti SC", Courier, SimSun, monospace;
  background: #f5f0e1;
  padding: 48px 44px;
  max-width: 677px;
  margin: 0 auto;
  color: #3a3530;
  position: relative;
  box-shadow: inset 0 0 80px rgba(139, 119, 80, 0.06);
}

.wechat-article p {
  font-size: 15px;
  line-height: 2;
  margin: 18px 0;
  color: #3a3530;
  text-align: justify;
  letter-spacing: 0.5px;
}

.wechat-article h1 {
  font-size: 24px;
  font-weight: 700;
  color: #2a2520;
  margin: 0 0 28px;
  padding: 0 0 16px;
  text-align: center;
  letter-spacing: 6px;
  text-transform: uppercase;
  border-bottom: 2px solid #3a3530;
  border: none;
  border-bottom: 2px solid #3a3530;
}

.wechat-article h1::before {
  content: '\u2014 \u2014 \u2014';
  display: block;
  font-size: 12px;
  color: #8b7750;
  letter-spacing: 4px;
  margin-bottom: 12px;
  font-weight: 400;
}

.wechat-article h2 {
  font-size: 18px;
  font-weight: 700;
  color: #2a2520;
  margin: 40px 0 14px;
  padding: 0;
  text-transform: uppercase;
  letter-spacing: 3px;
  position: relative;
}

.wechat-article h2::before {
  content: '>> ';
  color: #8b7750;
  font-weight: 400;
}

.wechat-article h3 {
  font-size: 16px;
  font-weight: 700;
  color: #3a3530;
  margin: 28px 0 10px;
  text-decoration: underline;
  text-underline-offset: 4px;
  text-decoration-color: #c0b090;
}

.wechat-article h4 {
  font-size: 15px;
  font-weight: 700;
  color: #5a5040;
  margin: 22px 0 8px;
}

.wechat-article strong {
  font-weight: 700;
  color: #2a2520;
  text-decoration: underline;
  text-underline-offset: 2px;
  text-decoration-color: #c0b090;
}

.wechat-article em { font-style: italic; color: #5a5040; }

.wechat-article blockquote {
  border: none;
  border-left: 4px solid #8b7750;
  padding: 16px 24px;
  margin: 28px 0;
  background: rgba(139, 119, 80, 0.06);
}

.wechat-article blockquote p {
  font-size: 14.5px;
  line-height: 1.9;
  color: #5a5040;
  margin: 4px 0;
}

.wechat-article ul,
.wechat-article ol {
  list-style: none;
  margin: 20px 0;
  padding: 0;
  background: transparent;
  border: none;
  font-size: 15px;
  line-height: 2;
  color: #3a3530;
}

.wechat-article ul li {
  padding: 3px 0 3px 24px;
  position: relative;
}

.wechat-article ul li::before {
  content: '*';
  color: #8b7750;
  font-size: 16px;
  font-weight: 700;
  display: inline-block;
  width: 20px;
  margin-left: -20px;
  vertical-align: middle;
  margin-top: -2px;
}

.wechat-article ol { counter-reset: typewriter-c; }
.wechat-article ol li {
  padding: 3px 0 3px 32px;
  position: relative;
}

.wechat-article ol li::before {
  counter-increment: typewriter-c;
  content: counter(typewriter-c) ')';
  display: inline-block;
  width: 24px;
  margin-left: -32px;
  vertical-align: top;
  margin-top: 2px;
  margin-right: 8px; 
  text-align: center;
  font-size: 15px;
  font-weight: 700;
  color: #8b7750;
}

.wechat-article li span,
.wechat-article li code,
.wechat-article li pre { display: inline; }

.wechat-article a {
  color: #5a4830;
  text-decoration: underline;
  text-underline-offset: 2px;
}

.wechat-article code {
  background: rgba(139, 119, 80, 0.1);
  color: #5a4830;
  padding: 2px 6px;
  border-radius: 0;
  font-family: "Courier New", Courier, monospace;
  font-size: 0.9em;
  border: 1px dashed #c0b090;
}

.wechat-article pre {
  background: #ebe5d4;
  color: #3a3530;
  padding: 22px 24px;
  margin: 28px 0;
  overflow-x: auto;
  font-family: "Courier New", Courier, monospace;
  font-size: 13px;
  line-height: 1.75;
  border: 1px solid #d0c8b0;
  position: relative;
}

.wechat-article pre::before {
  content: '---';
  display: block;
  color: #8b7750;
  margin-bottom: 12px;
  letter-spacing: 4px;
}

.wechat-article pre code {
  background: none;
  color: inherit;
  padding: 0;
  border: none;
}

.wechat-article table {
  width: 100%;
  border-collapse: collapse;
  margin: 28px 0;
  font-size: 14px;
}

.wechat-article th {
  background: transparent;
  color: #5a5040;
  font-weight: 700;
  padding: 10px 14px;
  text-align: left;
  text-transform: uppercase;
  letter-spacing: 2px;
  font-size: 12px;
  border-bottom: 2px solid #3a3530;
}

.wechat-article td {
  padding: 10px 14px;
  border-bottom: 1px dashed #c0b090;
  color: #3a3530;
}

.wechat-article tr:last-child td {
  border-bottom: 2px solid #3a3530;
}

.wechat-article img {
  max-width: 100%;
  height: auto !important;
  display: block;
  margin: 28px auto;
  border: 4px solid #ebe5d4;
  outline: 1px solid #c0b090;
  border-radius: 0;
  box-shadow: none;
}

.wechat-article figcaption {
  font-size: 12px;
  color: #8b7750;
  text-align: center;
  margin-top: 8px;
  font-style: italic;
  letter-spacing: 1px;
}

.wechat-article hr {
  border: none;
  height: auto;
  margin: 36px 0;
  text-align: center;
}

.wechat-article hr::before {
  content: '* * *';
  color: #8b7750;
  font-size: 14px;
  letter-spacing: 8px;
}

.wechat-article .highlight {
  background: rgba(139, 119, 80, 0.15);
  padding: 1px 3px;
}

@media (max-width: 480px) {
  .wechat-article { padding: 36px 22px; }
  .wechat-article h1 { font-size: 20px; letter-spacing: 4px; }
}
`,variables:[{name:"primaryColor",type:"color",defaultValue:"#8b7750",description:"\u4E3B\u8272\u8C03\uFF08\u590D\u53E4\u68D5\uFF09"},{name:"backgroundColor",type:"color",defaultValue:"#f5f0e1",description:"\u80CC\u666F\u989C\u8272\uFF08\u65E7\u7EB8\u8272\uFF09"}],defaultStyleSettings:{themeColor:"#8b7750",fontSize:15,lineHeight:2,textAlign:"justify"}};var E0={id:"wechat-literary-wabisabi",name:"\u4F98\u5BC2\u4E4B\u7F8E",description:"\u65E5\u5F0F\u4F98\u5BC2\u7F8E\u5B66\u98CE\u683C\uFF0C\u6781\u5EA6\u514B\u5236\u7684\u7070\u8C03\u914D\u5927\u9762\u79EF\u7559\u767D\uFF0C\u9002\u5408\u51A5\u60F3\u672D\u8BB0\u3001\u8BBE\u8BA1\u7F8E\u5B66\u4E0E\u6781\u7B80\u751F\u6D3B\u65B9\u5F0F",category:"literary",css:F+`
.wechat-article {
  font-family: "Noto Serif SC", "Source Han Serif SC", "Songti SC", "Hiragino Mincho ProN", Georgia, SimSun, serif;
  background: #f7f6f3;
  padding: 56px 44px;
  max-width: 677px;
  margin: 0 auto;
  color: #5a5a58;
}

.wechat-article p {
  font-size: 15.5px;
  line-height: 2.2;
  margin: 22px 0;
  color: #5a5a58;
  text-align: justify;
  letter-spacing: 0.8px;
}

.wechat-article h1 {
  font-size: 24px;
  font-weight: 400;
  color: #3a3a38;
  margin: 0 0 48px;
  padding: 40px 0 24px;
  text-align: center;
  letter-spacing: 10px;
  border: none;
  position: relative;
}

.wechat-article h1::after {
  content: '';
  display: block;
  width: 60px;
  height: 1px;
  background: #c8c6c0;
  margin: 28px auto 0;
}

.wechat-article h2 {
  font-size: 18px;
  font-weight: 400;
  color: #4a4a48;
  margin: 52px 0 20px;
  padding: 0;
  letter-spacing: 5px;
  text-align: center;
  border: none;
}

.wechat-article h3 {
  font-size: 16px;
  font-weight: 500;
  color: #5a5a58;
  margin: 36px 0 14px;
  letter-spacing: 2px;
}

.wechat-article h4 {
  font-size: 15px;
  font-weight: 400;
  color: #7a7a78;
  margin: 28px 0 10px;
  font-style: italic;
}

.wechat-article strong { font-weight: 600; color: #3a3a38; }
.wechat-article em { font-style: italic; color: #7a7a78; }

.wechat-article blockquote {
  border: none;
  padding: 32px 20px;
  margin: 36px 0;
  background: transparent;
  text-align: center;
}

.wechat-article blockquote::before {
  content: '';
  display: block;
  width: 24px;
  height: 1px;
  background: #c8c6c0;
  margin: 0 auto 16px;
}

.wechat-article blockquote::after {
  content: '';
  display: block;
  width: 24px;
  height: 1px;
  background: #c8c6c0;
  margin: 16px auto 0;
}

.wechat-article blockquote p {
  font-size: 16px;
  line-height: 2;
  color: #6a6a68;
  text-align: center;
  margin: 4px 0;
  letter-spacing: 1.5px;
}

.wechat-article ul,
.wechat-article ol {
  list-style: none;
  margin: 24px 0;
  padding: 0;
  background: transparent;
  border: none;
  font-size: 15px;
  line-height: 2.1;
  color: #5a5a58;
}

.wechat-article ul li {
  padding: 4px 0 4px 22px;
  position: relative;
}

.wechat-article ul li::before {
  content: '\xB7';
  color: #b0aea8;
  font-size: 20px;
  display: inline-block;
  width: 20px;
  margin-left: -20px;
  vertical-align: middle;
  margin-top: -2px;
  margin-right: 8px; 
}

.wechat-article ol { counter-reset: wabi-c; }
.wechat-article ol li {
  padding: 4px 0 4px 30px;
  position: relative;
}

.wechat-article ol li::before {
  counter-increment: wabi-c;
  content: counter(wabi-c);
  display: inline-block;
  width: 22px;
  margin-left: -30px;
  vertical-align: top;
  margin-top: 4px;
  margin-right: 8px; 
  text-align: center;
  font-size: 12px;
  font-weight: 300;
  color: #b0aea8;
}

.wechat-article li span,
.wechat-article li code,
.wechat-article li pre { display: inline; }

.wechat-article a {
  color: #6a6a68;
  text-decoration: none;
  border-bottom: 1px solid #d8d6d0;
}

.wechat-article code {
  background: #efeeeb;
  color: #5a5a58;
  padding: 2px 6px;
  border-radius: 2px;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 0.85em;
}

.wechat-article pre {
  background: #efeeeb;
  color: #4a4a48;
  padding: 24px;
  margin: 28px 0;
  overflow-x: auto;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 13px;
  line-height: 1.7;
  border: none;
}

.wechat-article pre code {
  background: none;
  color: inherit;
  padding: 0;
}

.wechat-article table {
  width: 100%;
  border-collapse: collapse;
  margin: 28px 0;
  font-size: 14px;
}

.wechat-article th {
  background: transparent;
  color: #8a8a88;
  font-weight: 400;
  padding: 12px 14px;
  text-align: left;
  font-size: 12px;
  letter-spacing: 3px;
  border-bottom: 1px solid #c8c6c0;
}

.wechat-article td {
  padding: 14px 14px;
  border-bottom: 1px solid #e8e6e0;
  color: #5a5a58;
}

.wechat-article tr:last-child td { border-bottom: 1px solid #c8c6c0; }

.wechat-article img {
  max-width: 88%;
  height: auto !important;
  display: block;
  margin: 36px auto;
  border: none;
  border-radius: 0;
  box-shadow: none;
  opacity: 0.95;
}

.wechat-article figcaption {
  font-size: 12px;
  color: #b0aea8;
  text-align: center;
  margin-top: 12px;
  letter-spacing: 3px;
}

.wechat-article hr {
  border: none;
  height: auto;
  margin: 48px 0;
  text-align: center;
}

.wechat-article hr::before {
  content: '';
  display: inline-block;
  width: 4px;
  height: 4px;
  background: #c8c6c0;
  border-radius: 50%;
}

.wechat-article .highlight {
  background: transparent;
  border-bottom: 1px solid #c8c6c0;
}

@media (max-width: 480px) {
  .wechat-article { padding: 40px 24px; }
  .wechat-article h1 { font-size: 20px; letter-spacing: 6px; }
  .wechat-article p { font-size: 15px; line-height: 2; }
}
`,variables:[{name:"textColor",type:"color",defaultValue:"#5a5a58",description:"\u6B63\u6587\u989C\u8272"},{name:"backgroundColor",type:"color",defaultValue:"#f7f6f3",description:"\u80CC\u666F\u989C\u8272"}],defaultStyleSettings:{themeColor:"#5a5a58",fontSize:15,lineHeight:2.2,textAlign:"justify"}};var k0={id:"wechat-lifestyle-urban",name:"\u57CE\u5E02\u6F2B\u6B65",description:"\u73B0\u4EE3\u90FD\u5E02\u751F\u6D3B\u98CE\u683C\uFF0C\u83AB\u5170\u8FEA\u8272\u7CFB\u642D\u914D\u5229\u843D\u7248\u5F0F\uFF0C\u9002\u5408\u57CE\u5E02\u63A2\u5E97\u3001\u5496\u5561\u6587\u5316\u4E0E\u90FD\u5E02\u751F\u6D3B\u65B9\u5F0F",category:"lifestyle",css:F+`
.wechat-article {
  font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", "Hiragino Sans GB", "Segoe UI", "Microsoft YaHei", sans-serif;
  background: #f5f3f0;
  padding: 40px 36px;
  max-width: 677px;
  margin: 0 auto;
  color: #4a4744;
}

.wechat-article p {
  font-size: 15px;
  line-height: 1.9;
  margin: 16px 0;
  color: #4a4744;
  text-align: justify;
}

.wechat-article h1 {
  font-size: 24px;
  font-weight: 700;
  color: #2d2a28;
  margin: 0 0 24px;
  padding: 20px 24px;
  line-height: 1.4;
  background: #ffffff;
  border-radius: 12px;
  text-align: center;
  border: none;
  box-shadow: 0 2px 12px rgba(74, 71, 68, 0.06);
  position: relative;
}

.wechat-article h1::after {
  content: '';
  display: block;
  width: 40px;
  height: 3px;
  background: linear-gradient(90deg, #b8a99a, #9c8e80);
  margin: 14px auto 0;
  border-radius: 2px;
}

.wechat-article h2 {
  font-size: 18px;
  font-weight: 600;
  color: #3a3735;
  margin: 36px 0 14px;
  padding: 0 0 10px;
  border-bottom: 1px solid #e0dcd8;
  position: relative;
}

.wechat-article h2::before {
  content: '\u25CE';
  color: #b8a99a;
  margin-right: 8px;
  font-size: 14px;
  display: inline-block;
}

.wechat-article h3 {
  font-size: 16px;
  font-weight: 600;
  color: #4a4744;
  margin: 28px 0 10px;
}

.wechat-article h4 {
  font-size: 14px;
  font-weight: 600;
  color: #6a6764;
  margin: 22px 0 8px;
}

.wechat-article strong { font-weight: 600; color: #2d2a28; }
.wechat-article em { font-style: italic; color: #7a7774; }

.wechat-article blockquote {
  border: none;
  padding: 20px 24px;
  margin: 24px 0;
  background: #ffffff;
  border-radius: 12px;
  border-left: 4px solid #b8a99a;
  box-shadow: 0 1px 8px rgba(74, 71, 68, 0.05);
}

.wechat-article blockquote p {
  font-size: 14.5px;
  line-height: 1.8;
  color: #6a6764;
  margin: 4px 0;
}

.wechat-article ul,
.wechat-article ol {
  list-style: none;
  margin: 18px 0;
  padding: 16px 20px;
  background: #ffffff;
  border: none;
  border-radius: 12px;
  font-size: 15px;
  line-height: 1.85;
  color: #4a4744;
  box-shadow: 0 1px 8px rgba(74, 71, 68, 0.05);
}

.wechat-article ul li {
  padding: 5px 0 5px 22px;
  position: relative;
}

.wechat-article ul li::before {
  content: '';
  display: inline-block;
  width: 20px;
  margin-left: -20px;
  width: 8px;
  height: 8px;
  background: #b8a99a;
  border-radius: 50%;
  vertical-align: middle;
  margin-top: -2px; 
  margin-right: 8px; 
}

.wechat-article ol { counter-reset: urban-c; }
.wechat-article ol li {
  padding: 5px 0 5px 30px;
  position: relative;
}

.wechat-article ol li::before {
  counter-increment: urban-c;
  content: counter(urban-c);
  font-weight: 700;
  color: #fff;
  background: #b8a99a;
  display: inline-block;
  width: 22px;
  height: 22px;
  margin-left: -30px;
  vertical-align: top;
  margin-top: 2px;
  margin-right: 8px;
  text-align: center;
  line-height: 22px;
  font-size: 11px;
  border-radius: 6px;
}

.wechat-article li span,
.wechat-article li code,
.wechat-article li pre { display: inline; }

.wechat-article a {
  color: #9c8e80;
  text-decoration: none;
  border-bottom: 1px solid #d0c8c0;
  font-weight: 500;
}

.wechat-article code {
  background: #eae7e3;
  color: #5a5450;
  padding: 2px 8px;
  border-radius: 6px;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 0.87em;
}

.wechat-article pre {
  background: #2d2a28;
  color: #d8d4d0;
  padding: 20px 24px;
  margin: 24px 0;
  overflow-x: auto;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 13px;
  line-height: 1.7;
  border-radius: 12px;
}

.wechat-article pre code {
  background: none;
  color: inherit;
  padding: 0;
  border-radius: 0;
}

.wechat-article table {
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
  margin: 24px 0;
  font-size: 14px;
  border-radius: 12px;
  overflow: hidden;
  background: #fff;
  box-shadow: 0 1px 8px rgba(74, 71, 68, 0.05);
}

.wechat-article th {
  background: #b8a99a;
  color: #fff;
  font-weight: 600;
  padding: 11px 14px;
  text-align: left;
  font-size: 13px;
}

.wechat-article td {
  padding: 10px 14px;
  border-bottom: 1px solid #f0ece8;
  color: #4a4744;
}

.wechat-article tr:last-child td { border-bottom: none; }

.wechat-article img {
  max-width: 100%;
  height: auto !important;
  display: block;
  margin: 28px auto;
  border-radius: 12px;
  box-shadow: 0 4px 16px rgba(74, 71, 68, 0.1);
}

.wechat-article hr {
  border: none;
  height: auto;
  margin: 32px 0;
  text-align: center;
}

.wechat-article hr::before {
  content: '\u25CF  \u25CF  \u25CF';
  color: #c8c0b8;
  font-size: 6px;
  letter-spacing: 6px;
}

.wechat-article .highlight {
  background: linear-gradient(180deg, transparent 55%, rgba(184, 169, 154, 0.2) 55%);
}

@media (max-width: 480px) {
  .wechat-article { padding: 32px 20px; }
  .wechat-article h1 { font-size: 21px; padding: 16px 20px; }
}
`,variables:[{name:"primaryColor",type:"color",defaultValue:"#b8a99a",description:"\u4E3B\u8272\u8C03\uFF08\u83AB\u5170\u8FEA\u68D5\uFF09"},{name:"backgroundColor",type:"color",defaultValue:"#f5f3f0",description:"\u80CC\u666F\u989C\u8272"}],defaultStyleSettings:{themeColor:"#b8a99a",fontSize:15,lineHeight:1.9,textAlign:"justify"}};var v0={id:"wechat-press-morning",name:"\u6668\u95F4\u5FEB\u62A5",description:"\u73B0\u4EE3\u65B0\u95FB\u901F\u9012\u98CE\u683C\uFF0C\u65E0\u886C\u7EBF\u5B57\u4F53\u642D\u914D\u84DD\u8272\u4FE1\u606F\u5C42\u7EA7\uFF0C\u9002\u5408\u884C\u4E1A\u65E9\u62A5\u3001\u8D44\u8BAF\u6458\u8981\u4E0E\u8981\u95FB\u901F\u89C8",category:"press",css:F+`
.wechat-article {
  font-family: -apple-system, BlinkMacSystemFont, "Helvetica Neue", "PingFang SC", "Microsoft YaHei", sans-serif;
  background: #ffffff;
  padding: 36px 32px;
  max-width: 677px;
  margin: 0 auto;
  color: #2c3e50;
  position: relative;
}

/* \u9876\u90E8\u65E5\u671F\u680F */
.wechat-article::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 40px;
  background: #1a56db;
}

/* \u6BB5\u843D */
.wechat-article p {
  font-size: 15px;
  line-height: 1.8;
  margin: 14px 0;
  color: #374151;
  text-align: justify;
}

/* \u4E00\u7EA7\u6807\u9898 \u2014 \u5934\u6761 */
.wechat-article h1 {
  font-size: 28px;
  font-weight: 800;
  color: #111827;
  margin: 28px 0 12px;
  padding: 0;
  line-height: 1.3;
  letter-spacing: -0.3px;
  border: none;
}

.wechat-article h1::before {
  content: 'BREAKING';
  display: inline-block;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 2px;
  color: #fff;
  background: #dc2626;
  padding: 3px 10px;
  border-radius: 3px;
  margin-bottom: 10px;
  vertical-align: top;
}

/* \u4E8C\u7EA7\u6807\u9898 */
.wechat-article h2 {
  font-size: 20px;
  font-weight: 700;
  color: #111827;
  margin: 36px 0 12px;
  padding: 12px 0 10px;
  border-top: 3px solid #1a56db;
  border-bottom: 1px solid #e5e7eb;
  letter-spacing: -0.2px;
}

/* \u4E09\u7EA7\u6807\u9898 */
.wechat-article h3 {
  font-size: 17px;
  font-weight: 600;
  color: #1a56db;
  margin: 28px 0 10px;
}

.wechat-article h3::before {
  content: '\u258E';
  color: #1a56db;
  margin-right: 6px;
  display: inline-block;
}

/* \u56DB\u7EA7\u6807\u9898 */
.wechat-article h4 {
  font-size: 15px;
  font-weight: 600;
  color: #4b5563;
  margin: 22px 0 8px;
  text-transform: uppercase;
  letter-spacing: 1px;
  font-size: 13px;
}

.wechat-article strong { font-weight: 700; color: #111827; }
.wechat-article em { font-style: italic; color: #6b7280; }

/* \u5F15\u7528 \u2014 \u8981\u70B9\u6458\u8981 */
.wechat-article blockquote {
  border: none;
  padding: 16px 20px;
  margin: 20px 0;
  background: #eff6ff;
  border-left: 4px solid #1a56db;
  border-radius: 0 6px 6px 0;
}

.wechat-article blockquote::before {
  content: 'KEY POINT';
  display: block;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 2px;
  color: #1a56db;
  margin-bottom: 8px;
}

.wechat-article blockquote p {
  font-size: 14.5px;
  line-height: 1.7;
  color: #1e40af;
  margin: 4px 0;
  font-weight: 500;
}

/* \u5217\u8868 */
.wechat-article ul,
.wechat-article ol {
  list-style: none;
  margin: 16px 0;
  padding: 0;
  background: transparent;
  border: none;
  font-size: 15px;
  line-height: 1.75;
  color: #374151;
}

.wechat-article ul li {
  padding: 6px 0 6px 22px;
  position: relative;
  border-bottom: 1px solid #f3f4f6;
}

.wechat-article ul li:last-child { border-bottom: none; }

.wechat-article ul li::before {
  content: '';
  display: inline-block;
  width: 20px;
  margin-left: -20px;
  width: 8px;
  height: 8px;
  background: #1a56db;
  border-radius: 2px;
  vertical-align: middle;
  margin-top: -2px;
  margin-right: 8px; 
}

.wechat-article ol { counter-reset: morning-c; }
.wechat-article ol li {
  padding: 6px 0 6px 32px;
  position: relative;
  border-bottom: 1px solid #f3f4f6;
}

.wechat-article ol li:last-child { border-bottom: none; }

.wechat-article ol li::before {
  counter-increment: morning-c;
  content: counter(morning-c);
  display: inline-block;
  width: 22px;
  height: 22px;
  margin-left: -32px;
  vertical-align: top;
  margin-top: 2px;
  margin-right: 8px;
  text-align: center;
  line-height: 22px;
  font-size: 12px;
  font-weight: 800;
  color: #fff;
  background: #1a56db;
  border-radius: 4px;
}

.wechat-article li span,
.wechat-article li code,
.wechat-article li pre { display: inline; }

.wechat-article a {
  color: #1a56db;
  text-decoration: none;
  font-weight: 500;
  border-bottom: 1px solid rgba(26, 86, 219, 0.3);
}

.wechat-article code {
  background: #f3f4f6;
  color: #374151;
  padding: 2px 7px;
  border-radius: 4px;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 0.87em;
}

.wechat-article pre {
  background: #111827;
  color: #e5e7eb;
  padding: 20px 22px;
  margin: 24px 0;
  overflow-x: auto;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 13px;
  line-height: 1.7;
  border-radius: 8px;
}

.wechat-article pre code {
  background: none;
  color: inherit;
  padding: 0;
  border-radius: 0;
}

.wechat-article table {
  width: 100%;
  border-collapse: collapse;
  margin: 24px 0;
  font-size: 14px;
}

.wechat-article th {
  background: #1a56db;
  color: #fff;
  font-weight: 600;
  padding: 10px 14px;
  text-align: left;
  font-size: 12px;
  letter-spacing: 1px;
  text-transform: uppercase;
}

.wechat-article td {
  padding: 10px 14px;
  border-bottom: 1px solid #e5e7eb;
  color: #374151;
}

.wechat-article tr:nth-child(even) { background: #f9fafb; }
.wechat-article tr:last-child td { border-bottom: 2px solid #1a56db; }

.wechat-article img {
  max-width: 100%;
  height: auto !important;
  display: block;
  margin: 24px auto;
  border-radius: 6px;
  border: 1px solid #e5e7eb;
}

.wechat-article figcaption {
  font-size: 12px;
  color: #9ca3af;
  text-align: left;
  margin-top: 6px;
  padding-left: 4px;
  border-left: 2px solid #1a56db;
}

.wechat-article hr {
  border: none;
  height: 2px;
  background: #e5e7eb;
  margin: 32px 0;
}

.wechat-article .highlight {
  background: rgba(26, 86, 219, 0.08);
  padding: 1px 4px;
  border-radius: 2px;
}

@media (max-width: 480px) {
  .wechat-article { padding: 28px 18px; }
  .wechat-article h1 { font-size: 24px; }
}
`,variables:[{name:"primaryColor",type:"color",defaultValue:"#1a56db",description:"\u4E3B\u8272\u8C03\uFF08\u65B0\u95FB\u84DD\uFF09"},{name:"accentColor",type:"color",defaultValue:"#dc2626",description:"\u5F3A\u8C03\u8272\uFF08\u901F\u62A5\u7EA2\uFF09"}],defaultStyleSettings:{themeColor:"#1a56db",fontSize:15,lineHeight:1.8,textAlign:"justify"}};var S0={id:"wechat-press-weekend",name:"\u5468\u672B\u526F\u520A",description:"\u4F18\u96C5\u6587\u5316\u7248\u9762\u98CE\u683C\uFF0C\u58A8\u7EFF\u8272\u8C03\u642D\u914D\u886C\u7EBF\u5B57\u4F53\uFF0C\u9002\u5408\u4E66\u8BC4\u5F71\u8BC4\u3001\u6587\u5316\u89C2\u5BDF\u4E0E\u827A\u672F\u9274\u8D4F",category:"press",css:F+`
.wechat-article {
  font-family: "Georgia", "Noto Serif SC", "Source Han Serif SC", "Songti SC", SimSun, serif;
  background: #fafdf8;
  padding: 48px 40px;
  max-width: 677px;
  margin: 0 auto;
  color: #2d3b2d;
  position: relative;
}

/* \u9876\u90E8\u6587\u5316\u7248\u88C5\u9970 */
.wechat-article::before {
  content: '';
  position: absolute;
  top: 0;
  left: 40px;
  right: 40px;
  height: 1px;
  background: #2d5a3d;
}

.wechat-article::after {
  content: '';
  position: absolute;
  top: 4px;
  left: 40px;
  right: 40px;
  height: 1px;
  background: #2d5a3d;
}

/* \u6BB5\u843D */
.wechat-article p {
  font-size: 16px;
  line-height: 2;
  margin: 18px 0;
  color: #2d3b2d;
  text-align: justify;
  text-indent: 2em;
  letter-spacing: 0.3px;
}

/* \u4E00\u7EA7\u6807\u9898 \u2014 \u526F\u520A\u9898\u540D */
.wechat-article h1 {
  font-size: 30px;
  font-weight: 700;
  color: #1a3020;
  margin: 16px 0 20px;
  padding: 20px 0 16px;
  line-height: 1.3;
  text-align: center;
  letter-spacing: 2px;
  border: none;
  position: relative;
}

.wechat-article h1::before {
  content: 'WEEKEND SUPPLEMENT';
  display: block;
  font-family: -apple-system, "Helvetica Neue", "Segoe UI", "Microsoft YaHei", sans-serif;
  font-size: 10px;
  font-weight: 500;
  letter-spacing: 5px;
  color: #6a8a6a;
  margin-bottom: 12px;
}

.wechat-article h1::after {
  content: ' ';
  display: block;
  width: 80px;
  height: 1px;
  background: #2d5a3d;
  margin: 16px auto 0;
}

/* \u4E8C\u7EA7\u6807\u9898 \u2014 \u5FAE\u4FE1\u5B8C\u7F8E\u517C\u5BB9\u7248 (\u68EE\u7CFB\u53CC\u7EBF) */
.wechat-article h2 {
  /* --- \u4FDD\u7559\u539F\u6709\u7684\u7CBE\u7F8E\u6392\u7248 --- */
  font-size: 21px;
  font-weight: 600;
  color: #1a3020;
  margin: 44px 0 16px;
  padding: 0 0 12px;
  letter-spacing: 1px;
  
  /* 1. \u626B\u5730\u51FA\u95E8\uFF1A\u5220\u6389\u65E0\u7528\u7684\u7EDD\u5BF9\u5B9A\u4F4D\u548C\u539F\u6709\u8FB9\u6846 */
  border: none;
  /* position: relative; \u5220\u6389\u8FD9\u884C */
  
  /* 2. \u591A\u91CD\u80CC\u666F\u9B54\u6CD5\uFF1A\u540C\u65F6\u6E32\u67D3\u957F\u77ED\u4E24\u6761\u7EBF */
  background-image: 
    linear-gradient(90deg, #2d5a3d, #2d5a3d), /* \u4E0A\u5C42\uFF1A\u77ED\u7C97\u7684\u6DF1\u7EFF\u7EBF (\u539F ::after) */
    linear-gradient(90deg, #c8d8c8, #c8d8c8); /* \u4E0B\u5C42\uFF1A\u957F\u7EC6\u7684\u6D45\u7EFF\u7EBF (\u539F border) */
    
  /* 3. \u5C3A\u5BF8\u63A7\u5236\uFF1A\u5B8C\u7F8E\u8FD8\u539F\u4F60\u539F\u672C\u8BBE\u8BA1\u7684\u5BBD\u9AD8 */
  background-size: 
    48px 2px, /* \u6DF1\u7EFF\u7EBF\uFF1A\u5BBD\u5EA6 48px\uFF0C\u9AD8\u5EA6 2px */
    100% 1px; /* \u6D45\u7EFF\u7EBF\uFF1A\u5BBD\u5EA6 100%\uFF0C\u9AD8\u5EA6 1px */
    
  /* 4. \u5E95\u90E8\u5BF9\u9F50\uFF1A\u8BA9\u4E24\u6839\u7EBF\u5728\u5DE6\u4E0B\u89D2\u4E25\u4E1D\u5408\u7F1D */
  background-position: 
    left bottom, 
    left bottom;
    
  background-repeat: no-repeat;
}
/* \u4E09\u7EA7\u6807\u9898 */
.wechat-article h3 {
  font-size: 18px;
  font-weight: 600;
  color: #2d5a3d;
  margin: 32px 0 12px;
  font-style: italic;
}

/* \u56DB\u7EA7\u6807\u9898 */
.wechat-article h4 {
  font-size: 16px;
  font-weight: 600;
  color: #4a6a4a;
  margin: 24px 0 10px;
}

.wechat-article strong { font-weight: 700; color: #1a3020; }
.wechat-article em { font-style: italic; color: #4a6a4a; }

/* \u5F15\u7528 \u2014 \u540D\u53E5/\u4E66\u6458 */
.wechat-article blockquote {
  border: none;
  border-top: 1px solid #c8d8c8;
  border-bottom: 1px solid #c8d8c8;
  padding: 0 24px 28px 24px;
  margin: 36px 0;
  background: transparent;
}

.wechat-article blockquote::before {
  content: '\u275D';
  display: block;
  width: 56px;
  margin: -14px auto 16px auto;
  text-align: center;
  font-size: 28px;
  color: #6a8a6a;
  background: #fafdf8;
  line-height: 1;
}

.wechat-article blockquote p {
  font-size: 17px;
  line-height: 1.9;
  color: #2d3b2d;
  text-align: center;
  text-indent: 0;
  font-style: italic;
  margin: 4px 0;
  letter-spacing: 0.5px;
}

/* \u5217\u8868 */
.wechat-article ul,
.wechat-article ol {
  list-style: none;
  margin: 22px 0;
  padding: 16px 24px;
  background: rgba(45, 90, 61, 0.03);
  border: none;
  border-left: 2px solid #a0c0a0;
  font-size: 15.5px;
  line-height: 1.9;
  color: #2d3b2d;
}

.wechat-article ul li {
  padding: 4px 0 4px 22px;
  position: relative;
}

.wechat-article ul li::before {
  content: '\u2014';
  color: #6a8a6a;
  font-size: 14px;
  display: inline-block;
  width: 20px;
  margin-left: -20px;
  vertical-align: middle;
  margin-top: -2px;
  margin-right: 8px; 
}

.wechat-article ol { counter-reset: weekend-c; }
.wechat-article ol li {
  padding: 4px 0 4px 30px;
  position: relative;
}

.wechat-article ol li::before {
  counter-increment: weekend-c;
  content: counter(weekend-c);
  display: inline-block;
  width: 22px;
  margin-left: -30px;
  vertical-align: top;
  margin-top: 2px;
  text-align: center;
  font-size: 14px;
  font-weight: 600;
  color: #2d5a3d;
  font-family: Georgia, SimSun, serif;
  font-style: italic;
}

.wechat-article li span,
.wechat-article li code,
.wechat-article li pre { display: inline; }

.wechat-article a {
  color: #2d5a3d;
  text-decoration: none;
  border-bottom: 1px solid #a0c0a0;
}

.wechat-article code {
  background: #eef4ee;
  color: #2d5a3d;
  padding: 2px 6px;
  border-radius: 2px;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 0.87em;
}

.wechat-article pre {
  background: #1a2a1e;
  color: #c8dcc8;
  padding: 22px 24px;
  margin: 28px 0;
  overflow-x: auto;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 13px;
  line-height: 1.7;
  border-left: 3px solid #2d5a3d;
}

.wechat-article pre code {
  background: none;
  color: inherit;
  padding: 0;
  border-radius: 0;
}

.wechat-article table {
  width: 100%;
  border-collapse: collapse;
  margin: 28px 0;
  font-size: 14.5px;
}

.wechat-article th {
  background: #2d5a3d;
  color: #f0f8f0;
  font-weight: 600;
  padding: 12px 14px;
  text-align: left;
  font-size: 13px;
  letter-spacing: 1px;
}

.wechat-article td {
  padding: 12px 14px;
  border-bottom: 1px solid #d8e4d8;
  color: #2d3b2d;
}

.wechat-article tr:nth-child(even) { background: rgba(45, 90, 61, 0.03); }
.wechat-article tr:last-child td { border-bottom: 2px solid #2d5a3d; }

.wechat-article img {
  max-width: 100%;
  height: auto !important;
  display: block;
  margin: 32px auto;
  border: none;
  border-radius: 0;
  box-shadow: none;
}

.wechat-article figcaption {
  font-size: 13px;
  color: #6a8a6a;
  text-align: center;
  margin-top: 10px;
  font-style: italic;
  letter-spacing: 0.5px;
}

.wechat-article hr {
  border: none;
  height: auto;
  margin: 40px 0;
  text-align: center;
}

.wechat-article hr::before {
  content: '\xA7';
  color: #a0c0a0;
  font-size: 16px;
}

.wechat-article .highlight {
  background: linear-gradient(180deg, transparent 60%, rgba(45, 90, 61, 0.1) 60%);
}

@media (max-width: 480px) {
  .wechat-article { padding: 36px 22px; }
  .wechat-article::before, .wechat-article::after { left: 22px; right: 22px; }
  .wechat-article h1 { font-size: 25px; }
  .wechat-article h2 { font-size: 19px; }
  .wechat-article p { font-size: 15px; }
}
`,variables:[{name:"primaryColor",type:"color",defaultValue:"#2d5a3d",description:"\u4E3B\u8272\u8C03\uFF08\u58A8\u7EFF\uFF09"},{name:"accentColor",type:"color",defaultValue:"#6a8a6a",description:"\u8F85\u52A9\u8272\uFF08\u7070\u7EFF\uFF09"},{name:"backgroundColor",type:"color",defaultValue:"#fafdf8",description:"\u80CC\u666F\u989C\u8272"}],defaultStyleSettings:{themeColor:"#2d5a3d",fontSize:16,lineHeight:2,textAlign:"justify"}};var A0={id:"wechat-press-global",name:"\u73AF\u7403\u89C6\u91CE",description:"\u56FD\u9645\u5927\u520A\u6392\u7248\u98CE\u683C\uFF0C\u6DF1\u84DD\u5E84\u91CD\u57FA\u8C03\u642D\u914D\u91D1\u7EBF\u70B9\u7F00\uFF0C\u9002\u5408\u56FD\u9645\u65F6\u4E8B\u3001\u653F\u7B56\u89E3\u8BFB\u4E0E\u5B8F\u89C2\u5206\u6790",category:"press",css:F+`
.wechat-article {
  font-family: "Georgia", "Noto Serif SC", "Source Han Serif SC", "Songti SC", SimSun, serif;
  background: #f8f9fb;
  padding: 44px 38px;
  max-width: 677px;
  margin: 0 auto;
  color: #2a3040;
  position: relative;
}

/* \u9876\u90E8\u53CC\u8272\u88C5\u9970 */
.wechat-article::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 5px;
  background: linear-gradient(180deg, #1b2a4a 0%, #1b2a4a 60%, #c5a55a 60%, #c5a55a 100%);
}

/* \u6BB5\u843D */
.wechat-article p {
  font-size: 16px;
  line-height: 1.9;
  margin: 16px 0;
  color: #303848;
  text-align: justify;
  letter-spacing: 0.2px;
}

/* \u4E00\u7EA7\u6807\u9898 \u2014 \u5C01\u9762\u5934\u6761 */
.wechat-article h1 {
  font-size: 30px;
  font-weight: 800;
  color: #0f1a30;
  margin: 12px 0 16px;
  padding: 16px 0;
  line-height: 1.25;
  letter-spacing: -0.3px;
  border: none;
  position: relative;
}

.wechat-article h1::after {
  content: '';
  display: block;
  width: 100%;
  height: 1px;
  background: linear-gradient(90deg, #1b2a4a 0%, #1b2a4a 70%, #c5a55a 70%, #c5a55a 100%);
  margin-top: 16px;
}

/* \u4E8C\u7EA7\u6807\u9898 */
/* \u4E8C\u7EA7\u6807\u9898 \u2014 \u5FAE\u4FE1\u5B8C\u7F8E\u517C\u5BB9\u7248 */
.wechat-article h2 {
  font-size: 22px;
  font-weight: 700;
  color: #1b2a4a;
  margin: 40px 0 16px;
  padding: 0 0 12px;
  
  /* 1. \u5F7B\u5E95\u53BB\u6389\u539F\u672C\u7684\u8FB9\u6846\u548C\u65E0\u7528\u7684\u5B9A\u4F4D */
  border: none;
  /* position: relative; \u5220\u6389 */
  
  /* 2. \u7528\u591A\u91CD\u80CC\u666F\u201C\u753B\u201D\u51FA\u4E24\u6761\u7EBF (\u5199\u5728\u524D\u9762\u7684\u5728\u6700\u4E0A\u5C42) */
  background-image: 
    linear-gradient(90deg, #c5a55a, #c5a55a), /* \u4E0A\u5C42\u77ED\u7C97\u7EBF\uFF1A\u4E5F\u5C31\u662F\u4F60\u539F\u672C\u7684 ::before */
    linear-gradient(90deg, #d8dce4, #d8dce4); /* \u4E0B\u5C42\u957F\u7EC6\u7EBF\uFF1A\u4E5F\u5C31\u662F\u4F60\u539F\u672C\u7684 border */
    
  /* 3. \u5206\u522B\u5B9A\u4E49\u8FD9\u4E24\u6761\u7EBF\u7684\u5C3A\u5BF8 */
  background-size: 
    36px 3px, /* \u77ED\u7C97\u7EBF\uFF1A\u5BBD 36px\uFF0C\u9AD8 3px */
    100% 1px; /* \u957F\u7EC6\u7EBF\uFF1A\u5BBD 100%\uFF08\u5360\u6EE1\u5168\u5BBD\uFF09\uFF0C\u9AD8 1px */
    
  /* 4. \u8BA9\u5B83\u4EEC\u90FD\u4E56\u4E56\u8D34\u5728\u5DE6\u4E0B\u89D2 */
  background-position: 
    left bottom, 
    left bottom;
    
  /* 5. \u9632\u6B62\u80CC\u666F\u50CF\u74F7\u7816\u4E00\u6837\u5E73\u94FA\u91CD\u590D */
  background-repeat: no-repeat;
}

/* \u4E09\u7EA7\u6807\u9898 */
.wechat-article h3 {
  font-size: 18px;
  font-weight: 700;
  color: #1b2a4a;
  margin: 32px 0 12px;
  padding-left: 16px;
  border-left: 3px solid #c5a55a;
}

/* \u56DB\u7EA7\u6807\u9898 */
.wechat-article h4 {
  font-size: 16px;
  font-weight: 600;
  color: #3a4a60;
  margin: 24px 0 10px;
}

.wechat-article strong { font-weight: 700; color: #0f1a30; }
.wechat-article em { font-style: italic; color: #4a5a70; }

/* \u5F15\u7528 \u2014 \u5206\u6790\u5E08\u89C2\u70B9 */
.wechat-article blockquote {
  border: none;
  padding: 20px 24px;
  margin: 28px 0;
  background: #f0f2f6;
  border-left: 4px solid #1b2a4a;
  position: relative;
}

.wechat-article blockquote::before {
  content: 'ANALYSIS';
  display: block;
  font-family: -apple-system, "Helvetica Neue", "Segoe UI", "Microsoft YaHei", sans-serif;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 3px;
  color: #c5a55a;
  margin-bottom: 10px;
}

.wechat-article blockquote p {
  font-size: 15.5px;
  line-height: 1.85;
  color: #2a3040;
  margin: 4px 0;
  font-style: italic;
}

/* \u5217\u8868 */
.wechat-article ul,
.wechat-article ol {
  list-style: none;
  margin: 20px 0;
  padding: 0 0 0 4px;
  background: transparent;
  border: none;
  font-size: 15.5px;
  line-height: 1.85;
  color: #303848;
}

.wechat-article ul li {
  padding: 5px 0 5px 22px;
  position: relative;
  border-bottom: 1px solid #f0f2f4;
}

.wechat-article ul li:last-child { border-bottom: none; }

.wechat-article ul li::before {
  content: '\u25A0';
  color: #c5a55a;
  font-size: 6px;
  display: inline-block;
  width: 20px;
  margin-left: -20px;
  vertical-align: middle;
  margin-top: -2px;
  margin-right: 8px; 
}

.wechat-article ol { counter-reset: global-c; }
.wechat-article ol li {
  padding: 5px 0 5px 32px;
  position: relative;
  border-bottom: 1px solid #f0f2f4;
}

.wechat-article ol li:last-child { border-bottom: none; }

.wechat-article ol li::before {
  counter-increment: global-c;
  content: counter(global-c);
  display: inline-block;
  width: 22px;
  margin-left: -32px;
  vertical-align: top;
  margin-top: 2px;
  text-align: center;
  font-size: 14px;
  font-weight: 800;
  color: #1b2a4a;
  font-family: Georgia, SimSun, serif;
}

.wechat-article li span,
.wechat-article li code,
.wechat-article li pre { display: inline; }

.wechat-article a {
  color: #1b2a4a;
  text-decoration: none;
  border-bottom: 1px solid #c5a55a;
}

.wechat-article code {
  background: #eef0f4;
  color: #2a3a50;
  padding: 2px 7px;
  border-radius: 2px;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 0.87em;
}

.wechat-article pre {
  background: #0f1a30;
  color: #c8d0e0;
  padding: 22px 24px;
  margin: 28px 0;
  overflow-x: auto;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 13px;
  line-height: 1.7;
  border-top: 3px solid #c5a55a;
}

.wechat-article pre code {
  background: none;
  color: inherit;
  padding: 0;
  border-radius: 0;
}

/* \u8868\u683C \u2014 \u6570\u636E\u9762\u677F */
.wechat-article table {
  width: 100%;
  border-collapse: collapse;
  margin: 28px 0;
  font-size: 14.5px;
}

.wechat-article th {
  background: #1b2a4a;
  color: #e8ecf0;
  font-weight: 600;
  padding: 12px 14px;
  text-align: left;
  font-size: 13px;
  letter-spacing: 0.5px;
}

.wechat-article td {
  padding: 12px 14px;
  border-bottom: 1px solid #e0e4ea;
  color: #2a3040;
}

.wechat-article tr:nth-child(even) { background: #f4f5f8; }
.wechat-article tr:last-child td { border-bottom: 2px solid #c5a55a; }

.wechat-article img {
  max-width: 100%;
  height: auto !important;
  display: block;
  margin: 28px auto;
  border: none;
  border-radius: 0;
  box-shadow: 0 2px 12px rgba(15, 26, 48, 0.08);
}

.wechat-article figcaption {
  font-size: 12px;
  color: #8090a0;
  text-align: center;
  margin-top: 8px;
  font-style: italic;
}

.wechat-article hr {
  border: none;
  height: 1px;
  background: linear-gradient(90deg, transparent, #c5a55a, transparent);
  margin: 36px 0;
}

.wechat-article .highlight {
  background: linear-gradient(180deg, transparent 60%, rgba(197, 165, 90, 0.15) 60%);
}

@media (max-width: 480px) {
  .wechat-article { padding: 36px 20px; }
  .wechat-article h1 { font-size: 25px; }
  .wechat-article h2 { font-size: 20px; }
  .wechat-article p { font-size: 15px; }
}
`,variables:[{name:"primaryColor",type:"color",defaultValue:"#1b2a4a",description:"\u4E3B\u8272\u8C03\uFF08\u6DF1\u84DD\uFF09"},{name:"accentColor",type:"color",defaultValue:"#c5a55a",description:"\u5F3A\u8C03\u8272\uFF08\u91D1\u7EBF\uFF09"},{name:"backgroundColor",type:"color",defaultValue:"#f8f9fb",description:"\u80CC\u666F\u989C\u8272"}],defaultStyleSettings:{themeColor:"#1b2a4a",fontSize:16,lineHeight:1.9,textAlign:"justify"}};var C0={id:"wechat-finance-data",name:"\u6570\u636E\u7814\u62A5",description:"\u91CF\u5316\u6570\u636E\u5206\u6790\u98CE\u683C\uFF0C\u6DF1\u84DD\u57FA\u8C03\u642D\u914D\u6570\u636E\u56FE\u8868\u4F18\u5316\u6392\u7248\uFF0C\u9002\u5408\u6295\u7814\u62A5\u544A\u3001\u884C\u4E1A\u6570\u636E\u89E3\u8BFB\u4E0E\u5E02\u573A\u5206\u6790",category:"finance",css:F+`
.wechat-article {
  font-family: -apple-system, BlinkMacSystemFont, "Helvetica Neue", "PingFang SC", "Microsoft YaHei", sans-serif;
  background: #f7f8fc;
  padding: 40px 36px;
  max-width: 677px;
  margin: 0 auto;
  color: #2d3748;
  position: relative;
}

.wechat-article::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: linear-gradient(90deg, #1e3a5f 0%, #2c5282 50%, #38b2ac 100%);
}

.wechat-article p {
  font-size: 15px;
  line-height: 1.8;
  margin: 14px 0;
  color: #2d3748;
  text-align: justify;
}

.wechat-article h1 {
  font-size: 26px;
  font-weight: 700;
  color: #1a202c;
  margin: 12px 0 8px;
  /* \u5982\u679C\u5220\u9664\u4E86\u8FB9\u6846\uFF0C\u4E3A\u4E86\u4FDD\u6301\u539F\u672C\u7684\u9AD8\u5EA6\u89C6\u89C9\uFF0C\u53EF\u4EE5\u628A padding-bottom \u7A0D\u5FAE\u52A0\u5927 2px */
  padding: 16px 0 14px; 
  line-height: 1.3;
  
  /* 1. \u5F7B\u5E95\u53BB\u6389\u771F\u5B9E\u7684\u8FB9\u6846 */
  border: none; 
  
  /* 2. \u7528\u591A\u91CD\u80CC\u666F\u540C\u65F6\u753B\u51FA\u4E24\u6761\u7EBF\uFF08\u5199\u5728\u524D\u9762\u7684\u56FE\u5C42\u5728\u6700\u4E0A\u9762\uFF09 */
  background-image: 
    linear-gradient(90deg, #1e3a5f, #38b2ac), /* \u4E0A\u5C42\uFF1A\u6E10\u53D8\u77ED\u7EBF */
    linear-gradient(90deg, #e2e8f0, #e2e8f0); /* \u4E0B\u5C42\uFF1A\u7EAF\u7070\u8272\u957F\u7EBF */
    
  /* 3. \u5206\u522B\u8BBE\u7F6E\u8FD9\u4E24\u6761\u7EBF\u7684\u5C3A\u5BF8 */
  background-size: 
    60px 2px,   /* \u4E0A\u5C42\u6E10\u53D8\u7EBF\uFF1A\u5BBD 60px\uFF0C\u9AD8 2px */
    100% 2px;   /* \u4E0B\u5C42\u7070\u8272\u7EBF\uFF1A\u5BBD 100%\uFF0C\u9AD8 2px */
    
  /* 4. \u8BA9\u5B83\u4EEC\u90FD\u8D34\u7D27\u5DE6\u4E0B\u89D2 */
  background-position: 
    left bottom, 
    left bottom;
    
  background-repeat: no-repeat;
}

.wechat-article h1::before {
  content: 'RESEARCH REPORT';
  display: block;
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 3px;
  color: #38b2ac;
  margin-bottom: 8px;
}



.wechat-article h2 {
  font-size: 19px;
  font-weight: 600;
  color: #1e3a5f;
  margin: 36px 0 14px;
  padding: 10px 14px;
  background: linear-gradient(90deg, rgba(30, 58, 95, 0.06) 0%, transparent 100%);
  border-left: 4px solid #1e3a5f;
}

.wechat-article h3 {
  font-size: 16px;
  font-weight: 600;
  color: #2c5282;
  margin: 28px 0 10px;
}

.wechat-article h3::before {
  content: '\u258D';
  color: #38b2ac;
  margin-right: 4px;
  display: inline-block;
}

.wechat-article h4 {
  font-size: 14px;
  font-weight: 600;
  color: #4a5568;
  margin: 22px 0 8px;
  text-transform: uppercase;
  letter-spacing: 1.5px;
}

.wechat-article strong { font-weight: 600; color: #1a202c; }
.wechat-article em { font-style: italic; color: #718096; }

/* \u5F15\u7528 \u2014 \u6838\u5FC3\u89C2\u70B9 */
.wechat-article blockquote {
  border: 1px solid #e2e8f0;
  border-left: 4px solid #38b2ac;
  padding: 16px 20px;
  margin: 24px 0;
  background: #f0faf9;
  border-radius: 0 6px 6px 0;
}

.wechat-article blockquote::before {
  content: '\u{1F4CA} \u6838\u5FC3\u89C2\u70B9';
  display: block;
  font-size: 11px;
  font-weight: 700;
  color: #1e3a5f;
  margin-bottom: 8px;
  letter-spacing: 1px;
}

.wechat-article blockquote p {
  font-size: 14.5px;
  line-height: 1.75;
  color: #2c5282;
  margin: 4px 0;
  font-weight: 500;
}

/* \u5217\u8868 */
.wechat-article ul,
.wechat-article ol {
  list-style: none;
  margin: 18px 0;
  padding: 14px 18px;
  background: #f7fafc;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  font-size: 14.5px;
  line-height: 1.8;
  color: #2d3748;
}

.wechat-article ul li {
  padding: 5px 0 5px 22px;
  position: relative;
  border-bottom: 1px dashed #e2e8f0;
}

.wechat-article ul li:last-child { border-bottom: none; }

.wechat-article ul li::before {
  content: '\u25B8';
  color: #38b2ac;
  font-size: 12px;
  display: inline-block;
  width: 20px;
  margin-left: -20px;
  vertical-align: middle;
  margin-top: -2px;
  margin-right: 8px; 
}

.wechat-article ol { counter-reset: fin-data; }
.wechat-article ol li {
  padding: 5px 0 5px 30px;
  position: relative;
  border-bottom: 1px dashed #e2e8f0;
}

.wechat-article ol li:last-child { border-bottom: none; }

.wechat-article ol li::before {
  counter-increment: fin-data;
  content: counter(fin-data);
  font-weight: 700;
  color: #fff;
  background: linear-gradient(135deg, #1e3a5f, #2c5282);
  display: inline-block;
  width: 22px;
  height: 22px;
  margin-left: -30px;
  vertical-align: top;
  margin-top: 2px;
  margin-right: 8px;
  text-align: center;
  line-height: 22px;
  font-size: 11px;
  border-radius: 4px;
}

.wechat-article li span,
.wechat-article li code,
.wechat-article li pre { display: inline; }

.wechat-article a {
  color: #2c5282;
  text-decoration: none;
  border-bottom: 1px solid rgba(44, 82, 130, 0.3);
  font-weight: 500;
}

.wechat-article code {
  background: #edf2f7;
  color: #2c5282;
  padding: 2px 7px;
  border-radius: 3px;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 0.87em;
}

.wechat-article pre {
  background: #1a202c;
  color: #e2e8f0;
  padding: 20px 22px;
  margin: 24px 0;
  overflow-x: auto;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 13px;
  line-height: 1.7;
  border-radius: 6px;
  border-top: 3px solid #38b2ac;
}

.wechat-article pre code {
  background: none;
  color: inherit;
  padding: 0;
  border-radius: 0;
}

/* \u8868\u683C \u2014 \u6570\u636E\u6838\u5FC3 */
.wechat-article table {
  width: 100%;
  border-collapse: collapse;
  margin: 24px 0;
  font-size: 13.5px;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  overflow: hidden;
}

.wechat-article th {
  background: linear-gradient(135deg, #1e3a5f, #2c5282);
  color: #e2e8f0;
  font-weight: 600;
  padding: 10px 12px;
  text-align: right;
  font-size: 12px;
  letter-spacing: 0.5px;
}

.wechat-article th:first-child { text-align: left; }

.wechat-article td {
  padding: 9px 12px;
  border-bottom: 1px solid #edf2f7;
  color: #2d3748;
  text-align: right;
  font-variant-numeric: tabular-nums;
}

.wechat-article td:first-child {
  text-align: left;
  font-weight: 500;
}

.wechat-article tr:nth-child(even) { background: #f7fafc; }
.wechat-article tr:last-child td { border-bottom: none; }

.wechat-article img {
  max-width: 100%;
  height: auto !important;
  display: block;
  margin: 24px auto;
  border-radius: 6px;
  border: 1px solid #e2e8f0;
}

.wechat-article figcaption {
  font-size: 12px;
  color: #a0aec0;
  text-align: left;
  margin-top: 6px;
  font-style: italic;
}

.wechat-article hr {
  border: none;
  height: 1px;
  background: #e2e8f0;
  margin: 32px 0;
}

.wechat-article .highlight {
  background: rgba(56, 178, 172, 0.1);
  padding: 1px 4px;
  border-radius: 2px;
}

@media (max-width: 480px) {
  .wechat-article { padding: 32px 18px; }
  .wechat-article h1 { font-size: 22px; }
}
`,variables:[{name:"primaryColor",type:"color",defaultValue:"#1e3a5f",description:"\u4E3B\u8272\u8C03\uFF08\u6DF1\u84DD\uFF09"},{name:"accentColor",type:"color",defaultValue:"#38b2ac",description:"\u5F3A\u8C03\u8272\uFF08\u9752\u7EFF\uFF09"}],defaultStyleSettings:{themeColor:"",fontSize:15,lineHeight:1.8,textAlign:"justify"}};var I0={id:"wechat-finance-wealth",name:"\u8D22\u5BCC\u9526\u56CA",description:"\u9AD8\u7AEF\u7406\u8D22\u987E\u95EE\u98CE\u683C\uFF0C\u6696\u91D1\u8272\u8C03\u642D\u914D\u7CBE\u81F4\u6392\u7248\uFF0C\u9002\u5408\u57FA\u91D1\u5B9A\u6295\u79D1\u666E\u3001\u4FDD\u9669\u914D\u7F6E\u5EFA\u8BAE\u4E0E\u4E2A\u4EBA\u7406\u8D22\u89C4\u5212",category:"finance",css:F+`
.wechat-article {
  font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
  background: #fffcf5;
  padding: 44px 38px;
  max-width: 677px;
  margin: 0 auto;
  color: #3d3529;
  position: relative;
}

.wechat-article::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: linear-gradient(90deg, #b8860b, #daa520, #f0c75e);
}

.wechat-article p {
  font-size: 15.5px;
  line-height: 1.9;
  margin: 16px 0;
  color: #3d3529;
  text-align: justify;
}

.wechat-article h1 {
  font-size: 26px;
  font-weight: 700;
  color: #2a2018;
  margin: 8px 0 24px;
  padding: 18px 24px;
  line-height: 1.35;
  text-align: center;
  background: linear-gradient(135deg, #fdf6e3 0%, #fcefc7 100%);
  border-radius: 12px;
  border: 1px solid #f0dca0;
  border-top: none;
  border-left: none;
  border-right: none;
}

.wechat-article h1::after {
  content: ' ';
  display: block;
  width: 40px;
  height: 2px;
  background: #b8860b;
  margin: 14px auto 0;
}

.wechat-article h2 {
  font-size: 19px;
  font-weight: 600;
  color: #5a4820;
  margin: 36px 0 14px;
  padding: 8px 0 8px 14px;
  border-left: 4px solid #daa520;
  background: linear-gradient(90deg, rgba(218, 165, 32, 0.06) 0%, transparent 100%);
}

.wechat-article h3 {
  font-size: 16.5px;
  font-weight: 600;
  color: #6a5a30;
  margin: 28px 0 10px;
  position: relative;
  padding-left: 20px;
}

.wechat-article h3::before {
  content: '\u{1F4B0}';
  position: absolute;
  left: 0;
  top: 1px;
  font-size: 13px;
}

.wechat-article h4 {
  font-size: 15px;
  font-weight: 600;
  color: #7a6a40;
  margin: 22px 0 8px;
}

.wechat-article strong { font-weight: 600; color: #2a2018; }
.wechat-article em { font-style: italic; color: #6a5a40; }

/* \u5F15\u7528 \u2014 \u7406\u8D22\u8D34\u58EB */
.wechat-article blockquote {
  border: none;
  padding: 18px 22px;
  margin: 24px 0;
  background: linear-gradient(135deg, #fdf6e3 0%, #fcefc7 100%);
  border-radius: 10px;
  border-left: 4px solid #daa520;
  position: relative;
}

.wechat-article blockquote::before {
  content: '\u{1F4A1} \u8981\u70B9\u63D0\u793A';
  display: block;
  font-size: 11px;
  font-weight: 700;
  color: #b8860b;
  margin-bottom: 8px;
  letter-spacing: 1px;
}

.wechat-article blockquote p {
  font-size: 14.5px;
  line-height: 1.8;
  color: #5a4820;
  margin: 4px 0;
}

/* \u5217\u8868 */
.wechat-article ul,
.wechat-article ol {
  list-style: none;
  margin: 18px 0;
  padding: 16px 20px;
  background: #fefaf0;
  border: 1px solid #f5e8c8;
  border-radius: 10px;
  font-size: 15px;
  line-height: 1.85;
  color: #3d3529;
}

.wechat-article ul li {
  padding: 5px 0 5px 22px;
  position: relative;
}

.wechat-article ul li::before {
  content: '\u2713';
  color: #b8860b;
  font-size: 13px;
  font-weight: 700;
  display: inline-block;
  width: 20px;
  margin-left: -20px;
  vertical-align: middle;
  margin-top: -2px;
  
}

.wechat-article ol { counter-reset: wealth-c; }
.wechat-article ol li {
  padding: 5px 0 5px 32px;
  position: relative;
}

.wechat-article ol li::before {
  counter-increment: wealth-c;
  content: 'STEP ' counter(wealth-c);
  display: inline-block;
  width: auto;
  margin-left: -65px;
  vertical-align: top;
  margin-top: 4px;
  font-size: 9px;
  font-weight: 800;
  color: #fff;
  background: linear-gradient(135deg, #b8860b, #daa520);
  padding: 2px 6px;
  border-radius: 4px;
  text-transform: uppercase;
}

.wechat-article li span,
.wechat-article li code,
.wechat-article li pre { display: inline; }

.wechat-article a {
  color: #b8860b;
  text-decoration: none;
  border-bottom: 1px solid rgba(184, 134, 11, 0.3);
  font-weight: 500;
}

.wechat-article code {
  background: #fdf6e3;
  color: #7a6a30;
  padding: 2px 7px;
  border-radius: 4px;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 0.87em;
  border: 1px solid #f0dca0;
}

.wechat-article pre {
  background: #2a2018;
  color: #e8dcc8;
  padding: 20px 22px;
  margin: 24px 0;
  overflow-x: auto;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 13px;
  line-height: 1.7;
  border-radius: 8px;
  border-top: 3px solid #daa520;
}

.wechat-article pre code {
  background: none;
  color: inherit;
  padding: 0;
  border: none;
  border-radius: 0;
}

.wechat-article table {
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
  margin: 24px 0;
  font-size: 14px;
  border-radius: 8px;
  overflow: hidden;
  border: 1px solid #f0dca0;
}

.wechat-article th {
  background: linear-gradient(135deg, #b8860b, #daa520);
  color: #fff;
  font-weight: 600;
  padding: 11px 14px;
  text-align: left;
  font-size: 13px;
}

.wechat-article td {
  padding: 10px 14px;
  border-bottom: 1px solid #f5e8c8;
  color: #3d3529;
  font-variant-numeric: tabular-nums;
}

.wechat-article tr:nth-child(even) { background: #fefaf0; }
.wechat-article tr:last-child td { border-bottom: none; }

.wechat-article img {
  max-width: 100%;
  height: auto !important;
  display: block;
  margin: 24px auto;
  border-radius: 8px;
  border: 1px solid #f0dca0;
}

.wechat-article hr {
  border: none;
  height: auto;
  margin: 32px 0;
  text-align: center;
}

.wechat-article hr::before {
  content: '\u25C6  \u25C6  \u25C6';
  color: #daa520;
  font-size: 8px;
  letter-spacing: 6px;
}

.wechat-article .highlight {
  background: linear-gradient(180deg, transparent 55%, rgba(218, 165, 32, 0.15) 55%);
}

@media (max-width: 480px) {
  .wechat-article { padding: 32px 20px; }
  .wechat-article h1 { font-size: 22px; padding: 14px 18px; }
}
`,variables:[{name:"primaryColor",type:"color",defaultValue:"#b8860b",description:"\u4E3B\u8272\u8C03\uFF08\u6697\u91D1\uFF09"},{name:"accentColor",type:"color",defaultValue:"#daa520",description:"\u5F3A\u8C03\u8272\uFF08\u91D1\u8272\uFF09"},{name:"backgroundColor",type:"color",defaultValue:"#fffcf5",description:"\u80CC\u666F\u989C\u8272"}],defaultStyleSettings:{themeColor:"#b8860b",fontSize:15,lineHeight:1.9,textAlign:"justify"}};var _0={id:"wechat-finance-market",name:"\u5E02\u573A\u8109\u640F",description:"\u8BC1\u5238\u4EA4\u6613\u6240\u98CE\u683C\uFF0C\u7EA2\u7EFF\u53CC\u8272\u7CFB\u642D\u914D\u5B9E\u65F6\u6570\u636E\u611F\u6392\u7248\uFF0C\u9002\u5408\u80A1\u5E02\u590D\u76D8\u3001\u671F\u8D27\u89E3\u6790\u4E0E\u4EA4\u6613\u7B56\u7565\u5206\u4EAB",category:"finance",css:F+`
.wechat-article {
  font-family: -apple-system, BlinkMacSystemFont, "Helvetica Neue", "PingFang SC", "Microsoft YaHei", sans-serif;
  background: #0f1419;
  padding: 36px 32px;
  max-width: 677px;
  margin: 0 auto;
  color: #c8cdd5;
  position: relative;
}

.wechat-article::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: linear-gradient(90deg, #e74c3c 0%, #e74c3c 50%, #27ae60 50%, #27ae60 100%);
}

.wechat-article p {
  font-size: 14.5px;
  line-height: 1.8;
  margin: 14px 0;
  color: #b0b8c8;
  text-align: justify;
}

.wechat-article h1 {
  font-size: 24px;
  font-weight: 700;
  color: #e8ecf0;
  margin: 12px 0 16px;
  padding: 14px 0;
  line-height: 1.3;
  border: none;
  border-bottom: 1px solid #2a3040;
  position: relative;
}

.wechat-article h1::before {
  content: 'MARKET PULSE';
  display: block;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 3px;
  color: #e74c3c;
  margin-bottom: 8px;
}

.wechat-article h2 {
  font-size: 18px;
  font-weight: 600;
  color: #e0e4ea;
  margin: 32px 0 12px;
  padding: 10px 14px;
  background: rgba(231, 76, 60, 0.06);
  border-left: 3px solid #e74c3c;
}

.wechat-article h3 {
  font-size: 16px;
  font-weight: 600;
  color: #27ae60;
  margin: 26px 0 10px;
}

.wechat-article h3::before {
  content: '\u25B6 ';
  color: #27ae60;
  font-size: 10px;
}

.wechat-article h4 {
  font-size: 14px;
  font-weight: 600;
  color: #8090a8;
  margin: 20px 0 8px;
  text-transform: uppercase;
  letter-spacing: 1.5px;
}

.wechat-article strong { font-weight: 600; color: #e8ecf0; }
.wechat-article em { font-style: italic; color: #8090a8; }

/* \u5F15\u7528 \u2014 \u5E02\u573A\u4FE1\u53F7 */
.wechat-article blockquote {
  border: 1px solid #2a3040;
  border-left: 3px solid #e74c3c;
  padding: 14px 18px;
  margin: 22px 0;
  background: rgba(231, 76, 60, 0.04);
  border-radius: 0 6px 6px 0;
}

.wechat-article blockquote::before {
  content: '\u26A1 SIGNAL';
  display: block;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 2px;
  color: #e74c3c;
  margin-bottom: 8px;
}

.wechat-article blockquote p {
  font-size: 14px;
  line-height: 1.75;
  color: #c0c8d8;
  margin: 4px 0;
  font-weight: 500;
}

/* \u5217\u8868 */
.wechat-article ul,
.wechat-article ol {
  list-style: none;
  margin: 16px 0;
  padding: 12px 16px;
  background: #161c24;
  border: 1px solid #2a3040;
  border-radius: 6px;
  font-size: 14px;
  line-height: 1.75;
  color: #b0b8c8;
}

.wechat-article ul li {
  padding: 4px 0 4px 20px;
  position: relative;
  border-bottom: 1px solid #1e2630;
}

.wechat-article ul li:last-child { border-bottom: none; }

.wechat-article ul li::before {
  content: '\u25CF';
  color: #27ae60;
  font-size: 6px;
  display: inline-block;
  width: 20px;
  margin-left: -20px;
  vertical-align: middle;
  margin-top: -2px;
  margin-right: 8px; 
}

.wechat-article ol { counter-reset: market-c; }
.wechat-article ol li {
  padding: 4px 0 4px 28px;
  position: relative;
  border-bottom: 1px solid #1e2630;
}

.wechat-article ol li:last-child { border-bottom: none; }

.wechat-article ol li::before {
  counter-increment: market-c;
  content: '#' counter(market-c);
  display: inline-block;
  width: 22px;
  margin-left: -30px;
  vertical-align: top;
  margin-top: 2px;
  text-align: center;
  font-size: 13px;
  font-weight: 700;
  color: #e74c3c;
  font-family: "SF Mono", Menlo, Consolas, monospace;
}

.wechat-article li span,
.wechat-article li code,
.wechat-article li pre { display: inline; }

.wechat-article a {
  color: #5dade2;
  text-decoration: none;
  border-bottom: 1px dashed rgba(93, 173, 226, 0.4);
}

.wechat-article code {
  background: rgba(39, 174, 96, 0.1);
  color: #27ae60;
  padding: 2px 7px;
  border-radius: 3px;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 0.87em;
  border: 1px solid #1e2e28;
}

.wechat-article pre {
  background: #0a0e12;
  color: #c8d0e0;
  padding: 18px 20px;
  margin: 22px 0;
  overflow-x: auto;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 12.5px;
  line-height: 1.7;
  border-radius: 6px;
  border: 1px solid #1e2630;
}

.wechat-article pre code {
  background: none;
  color: inherit;
  padding: 0;
  border: none;
  border-radius: 0;
}

/* \u8868\u683C \u2014 \u884C\u60C5\u6570\u636E */
.wechat-article table {
  width: 100%;
  border-collapse: collapse;
  margin: 22px 0;
  font-size: 13px;
  font-family: "SF Mono", Menlo, Consolas, -apple-system, monospace;
  border: 1px solid #2a3040;
  overflow: hidden;
}

.wechat-article th {
  background: #161c24;
  color: #8090a8;
  font-weight: 600;
  padding: 9px 12px;
  text-align: right;
  font-size: 11px;
  letter-spacing: 1px;
  text-transform: uppercase;
  border-bottom: 1px solid #2a3040;
}

.wechat-article th:first-child { text-align: left; }

.wechat-article td {
  padding: 8px 12px;
  border-bottom: 1px solid #1e2630;
  color: #c0c8d8;
  text-align: right;
  font-variant-numeric: tabular-nums;
}

.wechat-article td:first-child {
  text-align: left;
  color: #e0e4ea;
  font-weight: 500;
  font-family: -apple-system, "Segoe UI", "Microsoft YaHei", sans-serif;
}

.wechat-article tr:last-child td { border-bottom: none; }

.wechat-article img {
  max-width: 100%;
  height: auto !important;
  display: block;
  margin: 22px auto;
  border-radius: 6px;
  border: 1px solid #2a3040;
}

.wechat-article hr {
  border: none;
  height: 1px;
  background: #2a3040;
  margin: 28px 0;
}

.wechat-article .highlight {
  background: rgba(231, 76, 60, 0.12);
  padding: 1px 4px;
  border-radius: 2px;
}

@media (max-width: 480px) {
  .wechat-article { padding: 28px 18px; }
  .wechat-article h1 { font-size: 21px; }
}
`,variables:[{name:"primaryColor",type:"color",defaultValue:"#e74c3c",description:"\u4E3B\u8272\u8C03\uFF08\u6DA8\u7EA2\uFF09"},{name:"accentColor",type:"color",defaultValue:"#27ae60",description:"\u8F85\u52A9\u8272\uFF08\u8DCC\u7EFF\uFF09"},{name:"backgroundColor",type:"color",defaultValue:"#0f1419",description:"\u80CC\u666F\u989C\u8272"}],defaultStyleSettings:{themeColor:"#e74c3c",fontSize:14,lineHeight:1.8,textAlign:"justify"}};var N0={id:"wechat-orange-sunrise",name:"\u65E5\u51FA\u6696\u6A59",description:"\u6E29\u6696\u6E10\u53D8\u7684\u65E5\u51FA\u6A59\u8272\u7CFB\uFF0C\u6D3B\u529B\u56DB\u5C04\u53C8\u4E0D\u5931\u4E13\u4E1A\u611F\uFF0C\u9002\u5408\u521B\u4E1A\u6545\u4E8B\u3001\u4EA7\u54C1\u53D1\u5E03\u4E0E\u54C1\u724C\u4F20\u64AD",category:"business",css:F+`
.wechat-article {
  font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
  background: #fffaf5;
  padding: 40px 36px;
  max-width: 677px;
  margin: 0 auto;
  color: #3d2e1f;
  position: relative;
}

.wechat-article::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 5px;
  background: linear-gradient(90deg, #ff6b35, #f7931e, #ffc857);
}

.wechat-article p {
  font-size: 15.5px;
  line-height: 1.85;
  margin: 16px 0;
  color: #4a3828;
  text-align: justify;
}

.wechat-article h1 {
  font-size: 26px;
  font-weight: 700;
  color: #fff;
  margin: 8px 0 24px;
  padding: 18px 24px;
  text-align: center;
  background: linear-gradient(135deg, #ff6b35 0%, #f7931e 100%);
  border-radius: 14px;
  border: none;
  box-shadow: 0 6px 20px rgba(247, 147, 30, 0.25);
}

.wechat-article h2 {
  font-size: 19px;
  font-weight: 600;
  color: #e06820;
  margin: 36px 0 14px;
  padding: 10px 0 10px 16px;
  border-left: 4px solid #f7931e;
  background: linear-gradient(90deg, #fff3e6 0%, transparent 100%);
  border-radius: 0 8px 8px 0;
}

.wechat-article h3 {
  font-size: 17px;
  font-weight: 600;
  color: #d06020;
  margin: 28px 0 10px;
  position: relative;
  padding-left: 20px;
}

.wechat-article h3::before {
  content: '\u{1F536}';
  position: absolute;
  left: 0;
  top: 2px;
  font-size: 11px;
  display: inline-block;
  margin-right: 8px;
}

.wechat-article h4 {
  font-size: 15px;
  font-weight: 600;
  color: #8a5a30;
  margin: 22px 0 8px;
}

.wechat-article strong { font-weight: 600; color: #c05820; }
.wechat-article em { font-style: italic; color: #6a5040; }

.wechat-article blockquote {
  border: none;
  padding: 18px 22px;
  margin: 24px 0;
  background: linear-gradient(135deg, #fff3e6 0%, #ffecd2 100%);
  border-radius: 12px;
  border-left: 4px solid #ffc857;
}

.wechat-article blockquote p {
  font-size: 15px;
  line-height: 1.8;
  color: #7a5a30;
  margin: 4px 0;
}

.wechat-article ul,
.wechat-article ol {
  list-style: none;
  margin: 18px 0;
  padding: 14px 20px;
  background: #fff7f0;
  border: none;
  border-radius: 12px;
  font-size: 15px;
  line-height: 1.85;
  color: #4a3828;
}

.wechat-article ul li {
  padding: 5px 0 5px 22px;
  position: relative;
}

.wechat-article ul li::before {
  content: '';
  display: inline-block;
  width: 20px;
  margin-left: -20px;
  width: 8px;
  height: 8px;
  background: linear-gradient(135deg, #ff6b35, #f7931e);
  border-radius: 50%;
  vertical-align: middle;
  margin-top: -2px;
  margin-right: 8px; 
}

.wechat-article ol { counter-reset: sunrise-c; }
.wechat-article ol li {
  padding: 5px 0 5px 30px;
  position: relative;
}

.wechat-article ol li::before {
  counter-increment: sunrise-c;
  content: counter(sunrise-c);
  font-weight: 700;
  color: #fff;
  background: linear-gradient(135deg, #ff6b35, #f7931e);
  display: inline-block;
  width: 22px;
  height: 22px;
  margin-left: -30px;
  vertical-align: top;
  margin-top: 2px;
  margin-right: 8px;
  text-align: center;
  line-height: 22px;
  font-size: 11px;
  border-radius: 50%;
}

.wechat-article li span,
.wechat-article li code,
.wechat-article li pre { display: inline; }

.wechat-article a {
  color: #e06820;
  text-decoration: none;
  border-bottom: 1px solid rgba(247, 147, 30, 0.3);
  font-weight: 500;
}

.wechat-article code {
  background: #fff3e6;
  color: #c05820;
  padding: 2px 7px;
  border-radius: 5px;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 0.87em;
  border: 1px solid #ffe4c8;
}

.wechat-article pre {
  background: #2a1e14;
  color: #f0dcc8;
  padding: 20px 22px;
  margin: 24px 0;
  overflow-x: auto;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 13px;
  line-height: 1.7;
  border-radius: 12px;
  border-top: 3px solid #f7931e;
}

.wechat-article pre code {
  background: none;
  color: inherit;
  padding: 0;
  border: none;
  border-radius: 0;
}

.wechat-article table {
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
  margin: 24px 0;
  font-size: 14px;
  border-radius: 10px;
  overflow: hidden;
  border: 1px solid #ffe4c8;
}

.wechat-article th {
  background: linear-gradient(135deg, #ff6b35, #f7931e);
  color: #fff;
  font-weight: 600;
  padding: 11px 14px;
  text-align: left;
  font-size: 13px;
}

.wechat-article td {
  padding: 10px 14px;
  border-bottom: 1px solid #ffecd2;
  color: #4a3828;
}

.wechat-article tr:nth-child(even) { background: #fff7f0; }
.wechat-article tr:last-child td { border-bottom: none; }

.wechat-article img {
  max-width: 100%;
  height: auto !important;
  display: block;
  margin: 28px auto;
  border-radius: 12px;
  box-shadow: 0 4px 16px rgba(247, 147, 30, 0.12);
}

.wechat-article hr {
  border: none;
  height: auto;
  margin: 32px 0;
  text-align: center;
}

.wechat-article hr::before {
  content: '\u25C6  \u25C6  \u25C6';
  color: #ffc857;
  font-size: 8px;
  letter-spacing: 6px;
}

.wechat-article .highlight {
  background: linear-gradient(180deg, transparent 55%, rgba(247, 147, 30, 0.15) 55%);
}

@media (max-width: 480px) {
  .wechat-article { padding: 32px 20px; }
  .wechat-article h1 { font-size: 22px; padding: 14px 20px; }
}
`,variables:[{name:"primaryColor",type:"color",defaultValue:"#f7931e",description:"\u4E3B\u8272\u8C03\uFF08\u6696\u6A59\uFF09"},{name:"accentColor",type:"color",defaultValue:"#ff6b35",description:"\u5F3A\u8C03\u8272\uFF08\u4EAE\u6A59\u7EA2\uFF09"}],defaultStyleSettings:{themeColor:"#f7931e",fontSize:15,lineHeight:1.85,textAlign:"justify"}};var D0={id:"wechat-orange-ember",name:"\u7425\u73C0\u4F59\u70EC",description:"\u6DF1\u6C89\u5185\u655B\u7684\u7425\u73C0\u6A59\u8272\u7CFB\uFF0C\u6697\u5E95\u4EAE\u6A59\u7684\u9AD8\u7EA7\u8D28\u611F\uFF0C\u9002\u5408\u6DF1\u5EA6\u590D\u76D8\u3001\u6218\u7565\u601D\u8003\u4E0E\u884C\u4E1A\u6D1E\u89C1",category:"business",css:F+`
.wechat-article {
  font-family: "Georgia", "Noto Serif SC", "Source Han Serif SC", "PingFang SC", "Microsoft YaHei", serif;
  background: #1c1410;
  padding: 44px 38px;
  max-width: 677px;
  margin: 0 auto;
  color: #c8b8a0;
  position: relative;
}

.wechat-article::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: linear-gradient(90deg, #d4790a, #e89830, #f0b860);
}

.wechat-article p {
  font-family: -apple-system, "PingFang SC", "Segoe UI", "Microsoft YaHei", sans-serif;
  font-size: 15px;
  line-height: 1.9;
  margin: 16px 0;
  color: #b8a890;
  text-align: justify;
}

.wechat-article h1 {
  font-size: 26px;
  font-weight: 700;
  color: #f0d0a0;
  margin: 8px 0 24px;
  padding: 18px 0 16px;
  text-align: left;
  border: none;
  border-bottom: 1px solid #3a2a1a;
  position: relative;
}

.wechat-article h1::after {
  content: '';
  position: absolute;
  bottom: -1px;
  left: 0;
  width: 50px;
  height: 3px;
  background: #d4790a;
}

.wechat-article h2 {
  font-size: 20px;
  font-weight: 600;
  color: #e8a840;
  margin: 40px 0 14px;
  padding: 0 0 10px;
  border-bottom: 1px solid #2a2018;
}

.wechat-article h3 {
  font-size: 17px;
  font-weight: 600;
  color: #d4960a;
  margin: 28px 0 10px;
  padding-left: 14px;
  border-left: 3px solid #d4790a;
}

.wechat-article h4 {
  font-size: 15px;
  font-weight: 600;
  color: #a08860;
  margin: 22px 0 8px;
}

.wechat-article strong { font-weight: 700; color: #f0d0a0; }
.wechat-article em { font-style: italic; color: #907858; }

.wechat-article blockquote {
  border: none;
  border-left: 3px solid #d4790a;
  padding: 16px 22px;
  margin: 28px 0;
  background: rgba(212, 121, 10, 0.06);
}

.wechat-article blockquote p {
  font-size: 15px;
  line-height: 1.8;
  color: #c0a070;
  font-style: italic;
  margin: 4px 0;
}

.wechat-article ul,
.wechat-article ol {
  list-style: none;
  margin: 20px 0;
  padding: 0;
  background: transparent;
  border: none;
  font-size: 15px;
  line-height: 1.85;
  color: #b8a890;
}

.wechat-article ul li {
  padding: 5px 0 5px 22px;
  position: relative;
  border-bottom: 1px solid #3a2a1a;
}

.wechat-article ul li::before {
  content: '\u25C6';
  color: #d4790a;
  font-size: 6px;
  display: inline-block;
  width: 20px;
  margin-left: -20px;
  vertical-align: middle;
  margin-top: -2px;
  margin-right: 8px; 
}

.wechat-article ol { counter-reset: ember-c; }
.wechat-article ol li {
  padding: 5px 0 5px 30px;
  position: relative;
  border-bottom: 1px solid #3a2a1a;
}

.wechat-article ol li::before {
  counter-increment: ember-c;
  content: counter(ember-c);
  display: inline-block;
  width: 22px;
  margin-left: -30px;
  font-size: 14px;
  font-weight: 700;
  color: #d4790a;
  font-family: Georgia, SimSun, serif;
  vertical-align: top;
  margin-top: 2px;
  text-align: center;
}

.wechat-article li span,
.wechat-article li code,
.wechat-article li pre { display: inline; }

.wechat-article a {
  color: #e8a840;
  text-decoration: none;
  border-bottom: 1px solid rgba(232, 168, 64, 0.3);
}

.wechat-article code {
  background: rgba(212, 121, 10, 0.12);
  color: #e8a840;
  padding: 2px 7px;
  border-radius: 3px;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 0.87em;
  border: 1px solid #3a2a1a;
}

.wechat-article pre {
  background: #0e0a06;
  color: #c8b890;
  padding: 20px 22px;
  margin: 24px 0;
  overflow-x: auto;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 13px;
  line-height: 1.7;
  border: 1px solid #2a2018;
  border-top: 2px solid #d4790a;
}

.wechat-article pre code {
  background: none;
  color: inherit;
  padding: 0;
  border: none;
  border-radius: 0;
}

.wechat-article table {
  width: 100%;
  border-collapse: collapse;
  margin: 24px 0;
  font-size: 14px;
  border: 1px solid #2a2018;
}

.wechat-article th {
  background: #2a2018;
  color: #e8c880;
  font-weight: 600;
  padding: 10px 14px;
  text-align: left;
  font-size: 12px;
  letter-spacing: 1px;
  text-transform: uppercase;
}

.wechat-article td {
  padding: 10px 14px;
  border-bottom: 1px solid #2a2018;
  color: #b8a890;
}

.wechat-article tr:last-child td { border-bottom: none; }

.wechat-article img {
  max-width: 100%;
  height: auto !important;
  display: block;
  margin: 28px auto;
  border-radius: 6px;
  border: 1px solid #2a2018;
}

.wechat-article hr {
  border: none;
  height: 1px;
  background: linear-gradient(90deg, transparent, #3a2a1a, transparent);
  margin: 36px 0;
}

.wechat-article .highlight {
  background: rgba(212, 121, 10, 0.15);
  padding: 1px 4px;
  border-radius: 2px;
}

@media (max-width: 480px) {
  .wechat-article { padding: 36px 20px; }
  .wechat-article h1 { font-size: 22px; }
}
`,variables:[{name:"primaryColor",type:"color",defaultValue:"#d4790a",description:"\u4E3B\u8272\u8C03\uFF08\u7425\u73C0\u6A59\uFF09"},{name:"accentColor",type:"color",defaultValue:"#e8a840",description:"\u5F3A\u8C03\u8272\uFF08\u6696\u91D1\uFF09"},{name:"backgroundColor",type:"color",defaultValue:"#1c1410",description:"\u80CC\u666F\u989C\u8272\uFF08\u6DF1\u68D5\uFF09"}],defaultStyleSettings:{themeColor:"#d4790a",fontSize:15,lineHeight:1.9,textAlign:"justify"}};var M0={id:"wechat-orange-tangerine",name:"\u6A58\u5B50\u6C7D\u6C34",description:"\u6E05\u65B0\u6D3B\u6CFC\u7684\u6A58\u8272\u7CFB\uFF0C\u767D\u5E95\u642D\u914D\u660E\u5FEB\u6A59\u8272\u5361\u7247\u88C5\u9970\uFF0C\u9002\u5408\u8FD0\u8425\u5E72\u8D27\u3001\u793E\u7FA4\u5206\u4EAB\u4E0E\u8F7B\u77E5\u8BC6\u79D1\u666E",category:"business",css:F+`
.wechat-article {
  font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
  background: #ffffff;
  padding: 40px 36px;
  max-width: 677px;
  margin: 0 auto;
  color: #3a3a3a;
}

.wechat-article p {
  font-size: 15px;
  line-height: 1.85;
  margin: 14px 0;
  color: #444444;
  text-align: justify;
}

.wechat-article h1 {
  font-size: 24px;
  font-weight: 700;
  color: #333333;
  margin: 0 0 24px;
  padding: 16px 20px 16px 24px;
  background: #fff;
  border: none;
  border-left: 5px solid #ff8c42;
  border-radius: 0 10px 10px 0;
  box-shadow: 0 2px 12px rgba(255, 140, 66, 0.12);
}

.wechat-article h2 {
  font-size: 18px;
  font-weight: 700;
  color: #d05a10;
  margin: 32px 0 16px;
  padding: 10px 18px;
  background: #fff3ea;
  border-left: 4px solid #ff8c42;
  border-radius: 0 8px 8px 0;
}

.wechat-article h3 {
  font-size: 16px;
  font-weight: 600;
  color: #e07030;
  margin: 26px 0 10px;
  padding-bottom: 6px;
  border-bottom: 2px dashed #ffe0c8;
}

.wechat-article h4 {
  font-size: 15px;
  font-weight: 600;
  color: #a06030;
  margin: 20px 0 8px;
}

.wechat-article strong { font-weight: 600; color: #d06828; }
.wechat-article em { font-style: italic; color: #888888; }

/* \u5F15\u7528 \u2014 \u5212\u91CD\u70B9 */
.wechat-article blockquote {
  border: 2px dashed #ffc89e;
  padding: 18px 22px;
  margin: 24px 0;
  background: #fff8f2;
  border-radius: 12px;
  position: relative;
}

.wechat-article blockquote::before {
  content: '\u{1F4CC} \u5212\u91CD\u70B9';
  display: block;
  font-size: 12px;
  font-weight: 700;
  color: #ff8c42;
  margin-bottom: 8px;
}

.wechat-article blockquote p {
  font-size: 14.5px;
  line-height: 1.8;
  color: #6a5a4a;
  margin: 4px 0;
}

.wechat-article ul,
.wechat-article ol {
  list-style: none;
  margin: 18px 0;
  padding: 14px 20px;
  background: #fff8f2;
  border: 1px solid #ffe8d4;
  border-radius: 12px;
  font-size: 15px;
  line-height: 1.85;
  color: #444444;
}

.wechat-article ul li {
  padding: 5px 0 5px 22px;
  position: relative;
}

.wechat-article ul li::before {
  content: '\u2714';
  color: #ff8c42;
  font-size: 12px;
  font-weight: 700;
  display: inline-block;
  width: 20px;
  margin-left: -20px;
  vertical-align: middle;
  margin-top: -2px;
  margin-right: 8px; 
}

.wechat-article ol { counter-reset: tang-c; }
.wechat-article ol li {
  padding: 5px 0 5px 32px;
  position: relative;
}

.wechat-article ol li::before {
  counter-increment: tang-c;
  content: counter(tang-c);
  font-weight: 800;
  color: #fff;
  background: #ff8c42;
  display: inline-block;
  width: 24px;
  height: 24px;
  margin-left: -32px;
  vertical-align: top;
  margin-top: 2px;
  margin-right: 8px;
  text-align: center;
  line-height: 24px;
  font-size: 12px;
  border-radius: 8px;
}

.wechat-article li span,
.wechat-article li code,
.wechat-article li pre { display: inline; }

.wechat-article a {
  color: #ff8c42;
  text-decoration: none;
  font-weight: 500;
  border-bottom: 1px solid #ffc89e;
}

.wechat-article code {
  background: #fff3ea;
  color: #d06828;
  padding: 2px 8px;
  border-radius: 6px;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 0.87em;
  border: 1px solid #ffe0c8;
}

.wechat-article pre {
  background: #2a1e14;
  color: #f0dcc8;
  padding: 20px 22px;
  margin: 24px 0;
  overflow-x: auto;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 13px;
  line-height: 1.7;
  border-radius: 12px;
}

.wechat-article pre code {
  background: none;
  color: inherit;
  padding: 0;
  border: none;
  border-radius: 0;
}

.wechat-article table {
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
  margin: 24px 0;
  font-size: 14px;
  border-radius: 12px;
  overflow: hidden;
  border: 1px solid #ffe0c8;
}

.wechat-article th {
  background: linear-gradient(135deg, #ff8c42, #ffaa5c);
  color: #fff;
  font-weight: 600;
  padding: 11px 14px;
  text-align: left;
  font-size: 13px;
}

.wechat-article td {
  padding: 10px 14px;
  border-bottom: 1px solid #fff0e4;
  color: #444444;
}

.wechat-article tr:nth-child(even) { background: #fff8f2; }
.wechat-article tr:last-child td { border-bottom: none; }

.wechat-article img {
  max-width: 100%;
  height: auto !important;
  display: block;
  margin: 24px auto;
  border-radius: 12px;
  box-shadow: 0 4px 16px rgba(255, 140, 66, 0.1);
}

.wechat-article hr {
  border: none;
  height: auto;
  margin: 28px 0;
  text-align: center;
}

.wechat-article hr::before {
  content: '\u{1F34A}  \u{1F34A}  \u{1F34A}';
  font-size: 10px;
  letter-spacing: 6px;
}

.wechat-article .highlight {
  background: linear-gradient(180deg, transparent 55%, rgba(255, 140, 66, 0.18) 55%);
}

@media (max-width: 480px) {
  .wechat-article { padding: 32px 20px; }
  .wechat-article h1 { font-size: 21px; }
}
`,variables:[{name:"primaryColor",type:"color",defaultValue:"#ff8c42",description:"\u4E3B\u8272\u8C03\uFF08\u6A58\u6A59\uFF09"},{name:"accentColor",type:"color",defaultValue:"#ffaa5c",description:"\u8F85\u52A9\u8272\uFF08\u6D45\u6A59\uFF09"}],defaultStyleSettings:{themeColor:"#ff8c42",fontSize:15,lineHeight:1.85,textAlign:"justify"}};var L0={id:"wechat-heading-ribbon",name:"\u5F69\u5E26\u6807\u9898",description:"\u9192\u76EE\u7684\u5F69\u5E26\u5F0F\u6807\u9898\u8BBE\u8BA1\uFF0Ch2 \u5E26\u503E\u659C\u8272\u5757\u80CC\u666F\u3001h3 \u5E26\u5706\u89D2\u6807\u7B7E\uFF0C\u89C6\u89C9\u5C42\u7EA7\u5206\u660E\uFF0C\u9002\u5408\u6559\u7A0B\u6B65\u9AA4\u4E0E\u77E5\u8BC6\u68B3\u7406",category:"basic",css:F+`
.wechat-article {
  font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
  background: #ffffff;
  padding: 40px 36px;
  max-width: 677px;
  margin: 0 auto;
  color: #333333;
}

.wechat-article p {
  font-size: 15px;
  line-height: 1.85;
  margin: 14px 0;
  color: #444444;
  text-align: justify;
}

/* h1 \u2014 \u5927\u6807\u9898\u5E26\u5E95\u90E8\u6E10\u53D8\u6761 */
.wechat-article h1 {
  font-size: 26px;
  font-weight: 800;
  color: #1a1a1a;
  margin: 0 0 28px;
  padding: 0 0 14px;
  text-align: center;
  border: none;
  position: relative;
}

.wechat-article h1::after {
  content: ' ';
  display: block;
  width: 120px;
  height: 4px;
  background: linear-gradient(90deg, #667eea, #764ba2);
  border-radius: 2px;     /* \u5706\u89D2\u5B8C\u7F8E\u4FDD\u7559 */
  margin: 0 auto 28px;    /* \u6838\u5FC3\uFF1A\u5DE6\u53F3 auto \u5B9E\u73B0\u5B8C\u7F8E\u5C45\u4E2D\uFF0C\u4E0B\u8FB9\u8DDD 28px \u8FD8\u539F\u4F60\u539F\u672C\u7684\u8BBE\u8BA1 */
}

/* h2 \u2014 \u503E\u659C\u8272\u5757\u5F69\u5E26 */
.wechat-article h2 {
  font-size: 18px;
  font-weight: 700;
  color: #ffffff;
  margin: 36px 0 18px;
  padding: 12px 20px 12px 24px; /* \u8BB0\u4F4F\u8FD9\u91CC\u7684 padding-bottom \u662F 12px\uFF0C\u5DE6\u4FA7\u662F 24px */
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 4px 4px 4px 0;
  display: block;
  line-height: 1.4;
  /* position: relative; \u5220\u6389\u8FD9\u884C */
}

.wechat-article h2::after {
  content: ' ';
  display: block;
  width: 0;
  height: 0;
  border-style: solid;
  border-width: 8px 12px 0 0;
  border-color: #5a3d8a transparent transparent transparent;
  
  /* --- \u6838\u5FC3\u9B54\u6CD5\uFF1A\u6587\u6863\u6D41\u4F4D\u79FB --- */
  margin-top: 12px;     /* 1. \u5F80\u4E0B\u63A8\uFF1A\u6570\u503C\u7B49\u4E8E h2 \u7684 padding-bottom\uFF0C\u8BA9\u6298\u89D2\u521A\u597D\u79BB\u5F00\u7D2B\u8272\u80CC\u666F */
  margin-left: -24px;   /* 2. \u5F80\u5DE6\u62C9\uFF1A\u6570\u503C\u7B49\u4E8E h2 \u7684 padding-left \u7684\u8D1F\u6570\uFF0C\u8BA9\u6298\u89D2\u7D27\u8D34\u6700\u5DE6\u4FA7\u8FB9\u7F18 */
  margin-bottom: -20px; /* 3. \u5F80\u56DE\u62FD\uFF1A-(margin-top 12px + \u81EA\u8EAB\u9AD8\u5EA6 8px)\uFF0C\u628A\u88AB\u6491\u5F00\u7684\u7236\u5143\u7D20\u5E95\u90E8\u62C9\u56DE\u539F\u4F4D */
  
  /* \u9632\u6B62\u5FAE\u4FE1\u51FA\u73B0\u5E7D\u7075\u7A7A\u767D */
  line-height: 0;
  font-size: 0;
}

/* h3 \u2014 \u5706\u89D2\u6807\u7B7E+\u5E95\u90E8\u865A\u7EBF */
.wechat-article h3 {
  font-size: 16px;
  font-weight: 600;
  color: #667eea;
  margin: 28px 0 14px;
  padding: 8px 16px;
  background: linear-gradient(135deg, #eef0ff 0%, #f5f0ff 100%);
  border-radius: 20px;
  display: inline-block;
  border: 1px solid #ddd8f8;
}

/* h4 \u2014 \u5DE6\u4FA7\u5C0F\u5706\u70B9 */
.wechat-article h4 {
  font-size: 15px;
  font-weight: 600;
  color: #555;
  margin: 22px 0 10px;
  padding-left: 16px;
  position: relative;
}

.wechat-article h4::before {
  content: ' ';
  position: absolute;
  left: 0;
  top: 50%;
  transform: translateY(-50%);
  width: 8px;
  height: 8px;
  background: #764ba2;
  border-radius: 50%;
}

.wechat-article strong { font-weight: 600; color: #1a1a1a; }
.wechat-article em { font-style: italic; color: #777; }

.wechat-article blockquote {
  border: none;
  padding: 18px 22px;
  margin: 24px 0;
  background: linear-gradient(135deg, #f0edff 0%, #eef0ff 100%);
  border-radius: 10px;
  border-left: 4px solid #667eea;
}

.wechat-article blockquote p {
  font-size: 14.5px;
  line-height: 1.8;
  color: #555;
  margin: 4px 0;
}

.wechat-article ul,
.wechat-article ol {
  list-style: none;
  margin: 18px 0;
  padding: 14px 20px;
  background: #f8f7ff;
  border: none;
  border-radius: 10px;
  font-size: 15px;
  line-height: 1.85;
  color: #444;
}

.wechat-article ul li {
  padding: 4px 0 4px 22px;
}

.wechat-article ul li::before {
  content: '\u25C6';         /* \u76F4\u63A5\u8F93\u5165 Unicode \u83F1\u5F62\u5B57\u7B26 */
  display: inline-flex;
  width: 20px;          /* \u5BBD\u5EA6\u4E0E\u7236\u5143\u7D20\u7684 padding-left \u4FDD\u6301\u4E00\u81F4 */
  margin-left: -20px;   /* \u8D1F\u8FB9\u8DDD\u5927\u6CD5\uFF1A\u628A\u83F1\u5F62\u7CBE\u51C6\u62C9\u56DE\u5230\u5DE6\u4FA7\u7A7A\u767D\u5904 */
  font-size: 14px;      /* \u8C03\u6574\u83F1\u5F62\u5927\u5C0F */
  /* --- \u5FAE\u4FE1\u652F\u6301\u7684\u6587\u5B57\u6E10\u53D8\u9B54\u6CD5 --- */
  background: linear-gradient(135deg, #667eea, #764ba2);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}


.wechat-article ol { counter-reset: ribbon-c; }
.wechat-article ol li {
  padding: 4px 0 4px 30px;
  position: relative;
}

.wechat-article ol li::before {
 counter-increment: ribbon-c;
  content: counter(ribbon-c);
  
  /* --- \u5FAE\u4FE1\u517C\u5BB9\u6392\u7248\u9B54\u6CD5 --- */
  display: inline-block;
  width: 22px;
  height: 22px;
  margin-left: -30px;    /* \u6838\u5FC3\uFF01\u5411\u5DE6\u62C9 30px\uFF0C\u521A\u597D\u586B\u5165 li \u7559\u51FA\u7684\u7A7A\u767D\u5904 */
  vertical-align: top;   /* \u8BA9\u8272\u5757\u4E0E\u7B2C\u4E00\u884C\u6587\u5B57\u9876\u90E8\u5BF9\u9F50 */
  margin-top: 2px;       /* \u7A0D\u5FAE\u5F80\u4E0B\u63A8\u4E00\u70B9\uFF0C\u8BA9\u5B83\u5728\u89C6\u89C9\u4E0A\u548C\u6587\u5B57\u4E2D\u5FC3\u5BF9\u9F50\uFF08\u53EF\u6839\u636E\u5177\u4F53\u5B57\u4F53\u5FAE\u8C03\uFF09 */
  margin-right: 8px;     /* \u53EF\u9009\uFF1A\u786E\u4FDD\u5373\u4F7F\u6392\u7248\u51FA\u610F\u5916\uFF0C\u8272\u5757\u53F3\u4FA7\u4E5F\u6709 8px \u7F13\u51B2 */
  
  /* --- \u66FF\u4EE3 flex \u7684\u5B8C\u7F8E\u5C45\u4E2D\u6CD5 --- */
  text-align: center;    /* \u5DE6\u53F3\u5C45\u4E2D */
  line-height: 22px;     /* \u4E0A\u4E0B\u5C45\u4E2D\uFF1A\u53EA\u8981 line-height \u7B49\u4E8E height\uFF0C\u6587\u5B57\u5C31\u7EDD\u5BF9\u5782\u76F4\u5C45\u4E2D\uFF01 */
  
  /* --- \u89C6\u89C9\u6837\u5F0F\uFF08\u4FDD\u7559\u4F60\u539F\u672C\u7684\u8BBE\u8BA1\uFF09 --- */
  font-weight: 700;
  color: #fff;
  background: linear-gradient(135deg, #667eea, #764ba2);
  font-size: 11px;
  border-radius: 6px;
}

.wechat-article li section,
.wechat-article li span,
.wechat-article li code,
.wechat-article li pre { display: inline; }

.wechat-article a {
  color: #667eea;
  text-decoration: none;
  border-bottom: 1px solid rgba(102, 126, 234, 0.3);
  font-weight: 500;
}

.wechat-article code {
  background: #f0edff;
  color: #5a4d8a;
  padding: 2px 7px;
  border-radius: 4px;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 0.87em;
}

.wechat-article pre {
  background: #1e1b2e;
  color: #d8d0f0;
  padding: 20px 22px;
  margin: 24px 0;
  overflow-x: auto;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 13px;
  line-height: 1.7;
  border-radius: 10px;
}

.wechat-article pre code {
  background: none;
  color: inherit;
  padding: 0;
  border-radius: 0;
}

.wechat-article table {
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
  margin: 24px 0;
  font-size: 14px;
  border-radius: 10px;
  overflow: hidden;
  border: 1px solid #e8e4f8;
}

.wechat-article th {
  background: linear-gradient(135deg, #667eea, #764ba2);
  color: #fff;
  font-weight: 600;
  padding: 11px 14px;
  text-align: left;
  font-size: 13px;
}

.wechat-article td {
  padding: 10px 14px;
  border-bottom: 1px solid #f0edff;
  color: #444;
}

.wechat-article tr:nth-child(even) { background: #faf9ff; }
.wechat-article tr:last-child td { border-bottom: none; }

.wechat-article img {
  max-width: 100%;
  height: auto !important;
  display: block;
  margin: 24px auto;
  border-radius: 10px;
  box-shadow: 0 4px 16px rgba(102, 126, 234, 0.1);
}

.wechat-article hr {
  border: none;
  height: 1px;
  background: linear-gradient(90deg, transparent, #ddd8f8, transparent);
  margin: 32px 0;
}

.wechat-article .highlight {
  background: linear-gradient(180deg, transparent 55%, rgba(102, 126, 234, 0.15) 55%);
}

@media (max-width: 480px) {
  .wechat-article { padding: 32px 20px; }
  .wechat-article h1 { font-size: 22px; }
  .wechat-article h2 { font-size: 16px; padding: 10px 16px 10px 20px; }
}
`,variables:[{name:"primaryColor",type:"color",defaultValue:"#667eea",description:"\u4E3B\u8272\u8C03\uFF08\u975B\u84DD\u7D2B\uFF09"},{name:"accentColor",type:"color",defaultValue:"#764ba2",description:"\u5F3A\u8C03\u8272\uFF08\u6DF1\u7D2B\uFF09"}],defaultStyleSettings:{themeColor:"",fontSize:15,lineHeight:1.85,textAlign:"justify"}};var O0={id:"wechat-heading-bracket",name:"\u65B9\u62EC\u53F7\u6807\u9898",description:"\u4E2A\u6027\u65B9\u62EC\u53F7\u6807\u9898\u88C5\u9970\uFF0Ch2 \u5DE6\u53F3\u65B9\u62EC\u53F7\u73AF\u7ED5\u3001h3 \u5E26\u7F16\u53F7\u5E8F\u53F7\uFF0C\u7ED3\u6784\u611F\u5F3A\u70C8\uFF0C\u9002\u5408\u8BFE\u7A0B\u5927\u7EB2\u4E0E\u6E05\u5355\u7C7B\u6587\u7AE0",category:"basic",css:F+`
.wechat-article {
  font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
  background: #fafbfc;
  padding: 40px 36px;
  max-width: 677px;
  margin: 0 auto;
  color: #333333;
  counter-reset: h3-counter;
}

.wechat-article p {
  font-size: 15px;
  line-height: 1.85;
  margin: 14px 0;
  color: #444444;
  text-align: justify;
}

/* h1 \u2014 \u5C45\u4E2D\u5927\u6807\u9898+\u4E0A\u4E0B\u53CC\u7EBF */
.wechat-article h1 {
  font-size: 26px;
  font-weight: 700;
  color: #1a1a1a;
  margin: 0 0 28px;
  padding: 20px 0;
  text-align: center;
  letter-spacing: 2px;
  border-top: 2px solid #2d8cf0;
  border-bottom: 2px solid #2d8cf0;
  border-left: none;
  border-right: none;
  position: relative;
}

/* h2 \u2014 \u65B9\u62EC\u53F7\u73AF\u7ED5 */
.wechat-article h2 {
  font-size: 18px;
  font-weight: 700;
  color: #2d8cf0;
  margin: 36px 0 16px;
  padding: 10px 0;
  text-align: center;
  border: none;
  position: relative;
}

.wechat-article h2::before {
  content: '\u3010';
  color: #2d8cf0;
  font-weight: 400;
  margin-right: 4px;
  display: inline; 
}

.wechat-article h2::after {
  content: '\u3011';
  color: #2d8cf0;
  font-weight: 400;
  margin-left: 4px;
  display: inline; 
}

/* h3 \u2014 \u7F16\u53F7\u5706\u6807+\u5E95\u8272\u6761 */
.wechat-article h3 {
  font-size: 16px;
  font-weight: 600;
  color: #333;
  margin: 28px 0 14px;
  padding: 8px 14px; 
  background: #f0f7ff;
  border-radius: 6px;
  line-height: 1.5; /* \u5EFA\u8BAE\u52A0\u4E0A\u884C\u9AD8\uFF0C\u8BA9\u6587\u5B57\u770B\u8D77\u6765\u66F4\u900F\u6C14 */
}

/* \u8FD9\u91CC\u7684 ::before \u4F1A\u88AB\u4F60\u7684\u5DE5\u5177\u8F6C\u6362\u4E3A\u771F\u5B9E\u6807\u7B7E */
.wechat-article h3::before {
  counter-increment: h3-counter;
  content: counter(h3-counter, decimal-leading-zero);
  

  /* --- \u5C3A\u5BF8\u548C\u5916\u89C2\uFF08\u6E05\u7406\u4E86\u91CD\u590D\u5199\u7684\u5BBD\u9AD8\uFF09 --- */
  width: 24px;
  height: 24px;
  background: #2d8cf0;
  color: #fff;
  font-size: 13px;
  font-weight: 800;
  border-radius: 6px;

  /* --- \u5FAE\u4FE1\u6700\u7A33\u7684\u5185\u90E8\u5C45\u4E2D\u65B9\u5F0F --- */
  display: inline-block; 
  text-align: center;    
  line-height: 24px;     

  /* --- \u{1F680} \u6838\u5FC3\u4FEE\u6539 3\uFF1A\u66FF\u4EE3\u539F\u5148 left \u548C top \u7684\u5916\u90E8\u5BF9\u9F50\u65B9\u5F0F --- */
  margin-right: 8px;      /* \u66FF\u4EE3\u539F\u672C\u7684 left\uFF0C\u628A\u5B83\u548C\u53F3\u8FB9\u7684\u6587\u5B57\u63A8\u5F00 8px \u7684\u8DDD\u79BB */
  vertical-align: middle; /* \u66FF\u4EE3\u539F\u672C\u7684 top: 50%\uFF0C\u8BA9\u6570\u5B57\u5757\u548C\u53F3\u4FA7\u7684\u6587\u5B57\u6574\u4F53\u5782\u76F4\u5C45\u4E2D */
  margin-top: -2px;       /* \u5FAE\u8C03\u9B54\u6CD5\uFF1A\u56E0\u4E3A\u4E0D\u540C\u5B57\u4F53\u57FA\u7EBF\u4E0D\u540C\uFF0C\u5F80\u4E0A\u63D0 2px \u901A\u5E38\u80FD\u8BA9\u89C6\u89C9\u4E2D\u5FC3\u5B8C\u7F8E\u5BF9\u9F50 */
}

/* h4 \u2014 \u865A\u7EBF\u524D\u7F00 */
.wechat-article h4 {
  font-size: 15px;
  font-weight: 600;
  color: #555;
  margin: 22px 0 10px;
}

.wechat-article h4::before {
  content: '--- ';
  color: #2d8cf0;
  font-weight: 400;
  letter-spacing: -1px;
  display: inline; 
}

.wechat-article strong { font-weight: 600; color: #1a1a1a; }
.wechat-article em { font-style: italic; color: #777; }

.wechat-article blockquote {
  border: none;
  padding: 16px 20px;
  margin: 24px 0;
  background: #f0f7ff;
  border-left: 4px solid #2d8cf0;
  border-radius: 0 8px 8px 0;
}

.wechat-article blockquote p {
  font-size: 14.5px;
  line-height: 1.8;
  color: #4a6a8a;
  margin: 4px 0;
}

.wechat-article ul,
.wechat-article ol {
  list-style: none;
  margin: 18px 0;
  padding: 14px 20px;
  background: #f8fafc;
  border: 1px solid #e8f0f8;
  border-radius: 8px;
  font-size: 15px;
  line-height: 1.85;
  color: #444;
}

/* \u53BB\u6389\u5FAE\u4FE1\u81EA\u5E26\u7684\u5217\u8868\u5706\u70B9\uFF0C\u7ED9\u6392\u7248\u6253\u597D\u57FA\u7840 */
.wechat-article ul {
  list-style: none;
  padding-left: 0;
}

.wechat-article ul li {
  padding: 4px 0 4px 22px; /* \u4FDD\u7559\u539F\u672C\u7684\u5185\u8FB9\u8DDD\uFF0C\u7ED9\u56FE\u6807\u7559\u51FA 22px \u7684\u201C\u505C\u8F66\u4F4D\u201D */
  line-height: 1.6;
}

.wechat-article ul li::before {
  content: '\u25AA';
  color: #2d8cf0;
  font-size: 10px;
  
  /* --- \u5FAE\u4FE1\u5B89\u5168\u6392\u7248 --- */
  display: inline-block;
  width: 18px;          /* 22px\u7684\u7A7A\u95F4\uFF0C\u6211\u4EEC\u536018px */
  margin-left: 8px;   /* \u5F80\u5DE6\u62C9 18px\u3002\u56E0\u4E3A\u4E00\u5171\u53EA\u670922px\u7A7A\u4F4D\uFF0C\u62C918px\u540E\uFF0C\u8DDD\u79BB\u6700\u5DE6\u8FB9\u521A\u597D\u5269\u4E0B 4px\uFF0C\u5B8C\u7F8E\u7B49\u6548\u4E8E\u539F\u6765\u7684 left: 4px\uFF01 */
  
  vertical-align: middle; /* \u5782\u76F4\u5C45\u4E2D\u5BF9\u9F50 */
  margin-top: -2px;       /* \u89C6\u89C9\u5FAE\u8C03\uFF1A\u5982\u679C\u53D1\u73B0\u65B9\u5757\u504F\u4E0B\uFF0C\u53EF\u4EE5\u8C03\u8282\u8FD9\u4E2A\u6570\u503C */
  
}
  .wechat-article ol { 
  counter-reset: bracket-c; 
  list-style: none; /* \u9690\u85CF\u7CFB\u7EDF\u81EA\u5E26\u7684 1. 2. 3. */
  padding-left: 0;
}

.wechat-article ol li {
  padding: 4px 0 4px 30px;
  position: relative;
}
.wechat-article ol li section{
  padding: 4px 0 4px 30px; /* \u5DE6\u4FA7\u7559\u51FA 30px \u7684\u5B89\u5168\u533A */
  line-height: 1.6;
}

.wechat-article ol li::before {
  counter-increment: bracket-c;
  content: counter(bracket-c);
  
  font-weight: 700;
  color: #fff;
  background: #2d8cf0;
  font-size: 11px;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  
  display: inline-block;
  margin-left: -10px;   /* \u5B8C\u7F8E\u7B49\u6548\u4E8E left: 0\u3002\u7531\u4E8E\u7236\u5143\u7D20\u5DE6\u4FA7\u670930px\u7A7A\u4F4D\uFF0C\u5F80\u56DE\u62C930px\u521A\u597D\u8D34\u4F4F\u6700\u5DE6\u8FB9\u7F18 */
  margin-right: 8px;    /* \u4FDD\u8BC1\u6570\u5B57\u548C\u53F3\u4FA7\u6587\u5B57\u7684\u5B89\u5168\u8DDD\u79BB */
  
  text-align: center;     /* \u6C34\u5E73\u5C45\u4E2D */
  line-height: 22px;      /* \u5782\u76F4\u5C45\u4E2D\uFF08\u884C\u9AD8\u7B49\u4E8E\u9AD8\u5EA6\uFF09 */
  vertical-align: middle; /* \u8BA9\u6574\u4E2A\u5706\u5708\u548C\u53F3\u4FA7\u6587\u5B57\u6574\u4F53\u5C45\u4E2D\u5BF9\u9F50 */
  
}
.wechat-article li section,
.wechat-article li span,
.wechat-article li code,
.wechat-article li pre { display: inline; }

.wechat-article a {
  color: #2d8cf0;
  text-decoration: none;
  border-bottom: 1px solid rgba(45, 140, 240, 0.3);
  font-weight: 500;
}

.wechat-article code {
  background: #f0f7ff;
  color: #2868b0;
  padding: 2px 7px;
  border-radius: 4px;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 0.87em;
}

.wechat-article pre {
  background: #1a2536;
  color: #c8d8e8;
  padding: 20px 22px;
  margin: 24px 0;
  overflow-x: auto;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 13px;
  line-height: 1.7;
  border-radius: 8px;
}

.wechat-article pre code {
  background: none;
  color: inherit;
  padding: 0;
  border-radius: 0;
}

.wechat-article table {
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
  margin: 24px 0;
  font-size: 14px;
  border-radius: 8px;
  overflow: hidden;
  border: 1px solid #d8e8f8;
}

.wechat-article th {
  background: #2d8cf0;
  color: #fff;
  font-weight: 600;
  padding: 11px 14px;
  text-align: left;
  font-size: 13px;
}

.wechat-article td {
  padding: 10px 14px;
  border-bottom: 1px solid #e8f0f8;
  color: #444;
}

.wechat-article tr:nth-child(even) { background: #f8fafc; }
.wechat-article tr:last-child td { border-bottom: none; }

.wechat-article img {
  max-width: 100%;
  height: auto !important;
  display: block;
  margin: 24px auto;
  border-radius: 8px;
  border: 1px solid #e8f0f8;
}

.wechat-article hr {
  border: none;
  height: 2px;
  background: #e8f0f8;
  margin: 32px 0;
}

.wechat-article .highlight {
  background: rgba(45, 140, 240, 0.08);
  padding: 1px 4px;
  border-radius: 3px;
}

@media (max-width: 480px) {
  .wechat-article { padding: 32px 20px; }
  .wechat-article h1 { font-size: 22px; }
}
`,variables:[{name:"primaryColor",type:"color",defaultValue:"#2d8cf0",description:"\u4E3B\u8272\u8C03\uFF08\u5929\u84DD\uFF09"}],defaultStyleSettings:{themeColor:"#2d8cf0",fontSize:15,lineHeight:1.85,textAlign:"justify"}};var R0={id:"wechat-heading-center-red",name:"\u5C45\u4E2D\u7EA2",description:"\u7AEF\u6B63\u5927\u6C14\u7684\u5C45\u4E2D\u6807\u9898\u8BBE\u8BA1\uFF0C\u7EA2\u7EAF\u8272\u7CFB\uFF0Ch2 \u5C45\u4E2D\u7EA2\u5E95\u767D\u5B57\u3001h3 \u5C45\u4E2D\u7EA2\u8272\u4E0B\u5212\u7EBF\uFF0C\u9002\u5408\u653F\u7B56\u89E3\u8BFB\u4E0E\u5B98\u65B9\u901A\u544A",category:"basic",css:F+`
.wechat-article {
  font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
  background: #ffffff;
  padding: 40px 36px;
  max-width: 677px;
  margin: 0 auto;
  color: #333333;
}

.wechat-article p {
  font-size: 15px;
  line-height: 1.9;
  margin: 16px 0;
  color: #444444;
  text-align: justify;
}

.wechat-article h1 {
  font-size: 26px;
  font-weight: 800;
  color: #cc2936;
  margin: 0 0 32px;
  padding: 20px 0;
  text-align: center;
  letter-spacing: 2px;
  border: none;
  border-top: 3px solid #cc2936;
  border-bottom: 3px solid #cc2936;
}

.wechat-article h2 {
  font-size: 17px;
  font-weight: 700;
  color: #ffffff;
  margin: 36px auto 18px;
  padding: 10px 28px;
  text-align: center;
  background: #cc2936;
  display: table;
  border-radius: 0;
  letter-spacing: 1px;
}

.wechat-article h3 {
  font-size: 16px;
  font-weight: 600;
  color: #cc2936;
  margin: 28px 0 14px;
  padding: 0 0 8px;
  text-align: center;
  position: relative;
}

.wechat-article h3::after {
  content: ' ';
  display: block;
  width: 40px;
  height: 2px;
  background: #cc2936;
  margin: 8px auto 0;
}

.wechat-article h4 {
  font-size: 15px;
  font-weight: 600;
  color: #8a1a24;
  margin: 22px 0 10px;
  text-align: center;
  letter-spacing: 1px;
}

.wechat-article strong { font-weight: 600; color: #cc2936; }
.wechat-article em { font-style: italic; color: #888; }

.wechat-article blockquote {
  border: none;
  padding: 18px 22px;
  margin: 24px 0;
  background: #fdf2f2;
  border-left: 4px solid #cc2936;
}

.wechat-article blockquote p {
  font-size: 14.5px;
  line-height: 1.8;
  color: #6a3a3a;
  margin: 4px 0;
}

.wechat-article ul,
.wechat-article ol {
  list-style: none;
  margin: 18px 0;
  padding: 14px 20px;
  background: #fdf8f8;
  border: none;
  border-radius: 0;
  font-size: 15px;
  line-height: 1.85;
  color: #444;
}

.wechat-article ul li {
  padding: 4px 0 4px 22px;
  position: relative;
}

.wechat-article ul li::before {
  content: '\u25A0';
  color: #cc2936;
  font-size: 6px;
  display: inline-block;
  width: 20px;
  margin-left: -20px;
  vertical-align: middle;
  margin-top: -2px;
  margin-right: 8px; 
}

.wechat-article ol { counter-reset: cred-c; }
.wechat-article ol li {
  padding: 4px 0 4px 30px;
  position: relative;
}

.wechat-article ol li::before {
  counter-increment: cred-c;
  content: counter(cred-c);
  font-weight: 700;
  color: #fff;
  background: #cc2936;
  display: inline-block;
  width: 22px;
  height: 22px;
  margin-left: -30px;
  vertical-align: top;
  margin-top: 2px;
  margin-right: 8px; 
  text-align: center;
  line-height: 22px;
  font-size: 11px;
}

.wechat-article li span, .wechat-article li code, .wechat-article li pre { display: inline; }

.wechat-article a { color: #cc2936; text-decoration: none; border-bottom: 1px solid rgba(204,41,54,0.3); }

.wechat-article code {
  background: #fdf2f2;
  color: #a02030;
  padding: 2px 7px;
  border-radius: 0;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 0.87em;
}

.wechat-article pre {
  background: #2a1418;
  color: #e8c8c8;
  padding: 20px 22px;
  margin: 24px 0;
  overflow-x: auto;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 13px;
  line-height: 1.7;
  border-top: 3px solid #cc2936;
}

.wechat-article pre code { background: none; color: inherit; padding: 0; }

.wechat-article table { width: 100%; border-collapse: collapse; margin: 24px 0; font-size: 14px; }
.wechat-article th { background: #cc2936; color: #fff; font-weight: 600; padding: 10px 14px; text-align: left; font-size: 13px; }
.wechat-article td { padding: 10px 14px; border-bottom: 1px solid #f0e0e0; color: #444; }
.wechat-article tr:nth-child(even) { background: #fdf8f8; }
.wechat-article tr:last-child td { border-bottom: 2px solid #cc2936; }

.wechat-article img { max-width: 100%; height: auto !important; display: block; margin: 24px auto; }
.wechat-article hr { border: none; height: 1px; background: #e8d0d0; margin: 32px 0; }
.wechat-article .highlight { background: rgba(204,41,54,0.08); padding: 1px 4px; }

@media (max-width: 480px) {
  .wechat-article { padding: 32px 20px; }
  .wechat-article h1 { font-size: 22px; }
}
`,variables:[{name:"primaryColor",type:"color",defaultValue:"#cc2936",description:"\u4E3B\u8272\u8C03\uFF08\u4E2D\u56FD\u7EA2\uFF09"}],defaultStyleSettings:{themeColor:"",fontSize:15,lineHeight:1.9,textAlign:"justify"}};var z0={id:"wechat-heading-center-teal",name:"\u5C45\u4E2D\xB7\u9752\u78A7",description:"\u6E05\u65B0\u6C89\u7A33\u7684\u5C45\u4E2D\u6807\u9898\u8BBE\u8BA1\uFF0C\u9752\u78A7\u8272\u7EAF\u8272\u7CFB\uFF0Ch2 \u5C45\u4E2D\u5706\u89D2\u8272\u5757\u3001h3 \u5C45\u4E2D\u70B9\u7EBF\u88C5\u9970\uFF0C\u9002\u5408\u5065\u5EB7\u79D1\u666E\u4E0E\u81EA\u7136\u4E3B\u9898",category:"basic",css:F+`
.wechat-article {
  font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
  background: #f9fdfb;
  padding: 40px 36px;
  max-width: 677px;
  margin: 0 auto;
  color: #2d4a40;
}

.wechat-article p {
  font-size: 15px;
  line-height: 1.9;
  margin: 16px 0;
  color: #3a5a4e;
  text-align: justify;
}

.wechat-article h1 {
  font-size: 26px;
  font-weight: 700;
  color: #0d9488;
  margin: 0 0 32px;
  padding: 16px 0;
  text-align: center;
  letter-spacing: 4px;
  border: none;
  position: relative;
}

.wechat-article h1::before {
  content: '\u2014\u2014 ';
  color: #5eead4;
  font-weight: 300;
  letter-spacing: 0;
}

.wechat-article h1::after {
  content: ' \u2014\u2014';
  color: #5eead4;
  font-weight: 300;
  letter-spacing: 0;
}

.wechat-article h2 {
  font-size: 16px;
  font-weight: 600;
  color: #ffffff;
  margin: 36px auto 18px;
  padding: 10px 32px;
  text-align: center;
  background: #0d9488;
  display: table;
  border-radius: 24px;
  letter-spacing: 1px;
}

.wechat-article h3 {
  font-size: 15.5px;
  font-weight: 600;
  color: #0d9488;
  margin: 28px 0 14px;
  text-align: center;
  position: relative;
  padding: 0 20px;
}

.wechat-article h3::before {
  content: '\xB7 \xB7 \xB7  ';
  color: #5eead4;
  font-size: 14px;
  letter-spacing: 4px;
}

.wechat-article h3::after {
  content: '  \xB7 \xB7 \xB7';
  color: #5eead4;
  font-size: 14px;
  letter-spacing: 4px;
}

.wechat-article h4 {
  font-size: 15px;
  font-weight: 600;
  color: #2d7a6e;
  margin: 22px 0 10px;
  text-align: center;
}

.wechat-article strong { font-weight: 600; color: #0d7a70; }
.wechat-article em { font-style: italic; color: #6a8a80; }

.wechat-article blockquote {
  border: none;
  padding: 18px 22px;
  margin: 24px 0;
  background: #f0fdf9;
  border-left: 4px solid #5eead4;
  border-radius: 0 10px 10px 0;
}

.wechat-article blockquote p {
  font-size: 14.5px;
  line-height: 1.8;
  color: #2d6a5e;
  margin: 4px 0;
}

.wechat-article ul,
.wechat-article ol {
  list-style: none;
  margin: 18px 0;
  padding: 14px 20px;
  background: #f0fdf9;
  border: none;
  border-radius: 10px;
  font-size: 15px;
  line-height: 1.85;
  color: #2d4a40;
}

.wechat-article ul li {
  padding: 4px 0 4px 22px;
  position: relative;
}

.wechat-article ul li::before {
  content: '\u25CF';
  color: #0d9488;
  font-size: 7px;
  display: inline-block;
  width: 20px;
  margin-left: -20px;
  vertical-align: middle;
  margin-top: -2px;
}

.wechat-article ol { counter-reset: cteal-c; }
.wechat-article ol li {
  padding: 4px 0 4px 30px;
  position: relative;
}

.wechat-article ol li::before {
  counter-increment: cteal-c;
  content: counter(cteal-c);
  font-weight: 700;
  color: #fff;
  background: #0d9488;
  display: inline-block;
  width: 22px;
  height: 22px;
  margin-left: -30px;
  vertical-align: top;
  margin-top: 2px;
  margin-right: 8px; 
  text-align: center;
  line-height: 22px;
  font-size: 11px;
  border-radius: 50%;
}

.wechat-article li span, .wechat-article li code, .wechat-article li pre { display: inline; }

.wechat-article a { color: #0d9488; text-decoration: none; border-bottom: 1px dashed #5eead4; }

.wechat-article code {
  background: #f0fdf9;
  color: #0d7a70;
  padding: 2px 7px;
  border-radius: 6px;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 0.87em;
}

.wechat-article pre {
  background: #14292a;
  color: #b8e8d8;
  padding: 20px 22px;
  margin: 24px 0;
  overflow-x: auto;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 13px;
  line-height: 1.7;
  border-radius: 10px;
}

.wechat-article pre code { background: none; color: inherit; padding: 0; border-radius: 0; }

.wechat-article table { width: 100%; border-collapse: separate; border-spacing: 0; margin: 24px 0; font-size: 14px; border-radius: 10px; overflow: hidden; border: 1px solid #d0f0e8; }
.wechat-article th { background: #0d9488; color: #fff; font-weight: 600; padding: 10px 14px; text-align: left; font-size: 13px; }
.wechat-article td { padding: 10px 14px; border-bottom: 1px solid #e0f5f0; color: #2d4a40; }
.wechat-article tr:nth-child(even) { background: #f5fdfb; }
.wechat-article tr:last-child td { border-bottom: none; }

.wechat-article img { max-width: 100%; height: auto !important; display: block; margin: 24px auto; border-radius: 10px; }
.wechat-article hr { border: none; height: auto; margin: 32px 0; text-align: center; }
.wechat-article hr::before { content: '\u25CF'; color: #5eead4; font-size: 8px; }
.wechat-article .highlight { background: rgba(13,148,136,0.08); padding: 1px 4px; border-radius: 3px; }

@media (max-width: 480px) {
  .wechat-article { padding: 32px 20px; }
  .wechat-article h1 { font-size: 22px; letter-spacing: 2px; }
}
`,variables:[{name:"primaryColor",type:"color",defaultValue:"#0d9488",description:"\u4E3B\u8272\u8C03\uFF08\u9752\u78A7\uFF09"}],defaultStyleSettings:{themeColor:"",fontSize:15,lineHeight:1.9,textAlign:"justify"}};var Xc={id:"wechat-heading-center-red-1",name:"\u5927\u7EA2",description:"\u7AEF\u6B63\u5927\u6C14\u7684\u5C45\u4E2D\u6807\u9898\u8BBE\u8BA1\uFF0C\u5927\u7EA2\u7EAF\u8272\u7CFB\uFF0Ch2 \u5C45\u4E2D\u7EA2\u5E95\u767D\u5B57\u3001h3 \u5C45\u4E2D\u7EA2\u8272\u4E0B\u5212\u7EBF\uFF0C\u9002\u5408\u653F\u7B56\u89E3\u8BFB\u4E0E\u5B98\u65B9\u901A\u544A",category:"basic",css:F+`
.wechat-article {
  font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
  background: #ffffff;
  padding: 40px 36px;
  max-width: 677px;
  margin: 0 auto;
  color: #333333;
}

.wechat-article p {
  font-size: 15px;
  line-height: 1.9;
  margin: 16px 0;
  color: #444444;
  text-align: justify;
}

.wechat-article h1 {
  font-size: 26px;
  font-weight: 800;
  color: #cc2936;
  margin: 0 0 32px;
  padding: 20px 0;
  text-align: center;
  letter-spacing: 2px;
  border: none;
  border-top: 3px solid #cc2936;
  border-bottom: 3px solid #cc2936;
}

.wechat-article h2 {
  font-size: 17px;
  font-weight: 700;
  color: #cc2936;
  margin: 36px 0 18px;
  padding: 10px 0;
  text-align: center;
  background: transparent;
  border: none;
  border-top: 1px solid #cc2936;
  border-bottom: 1px solid #cc2936;
  letter-spacing: 1px;
}

.wechat-article h3 {
  font-size: 16px;
  font-weight: 600;
  color: #cc2936;
  margin: 28px 0 14px;
  padding: 0 0 8px;
  text-align: center;
  position: relative;
}

.wechat-article h3::after {
  content: ' ';
  display: block;
  width: 40px;
  height: 2px;
  background: #cc2936;
  margin: 8px auto 0;
}

.wechat-article h4 {
  font-size: 15px;
  font-weight: 600;
  color: #8a1a24;
  margin: 22px 0 10px;
  text-align: center;
  letter-spacing: 1px;
}

.wechat-article strong { font-weight: 600; color: #cc2936; }
.wechat-article em { font-style: italic; color: #888; }

.wechat-article blockquote {
  border: none;
  padding: 18px 22px;
  margin: 24px 0;
  background: #fdf2f2;
  border-left: 4px solid #cc2936;
}

.wechat-article blockquote p {
  font-size: 14.5px;
  line-height: 1.8;
  color: #6a3a3a;
  margin: 4px 0;
}

.wechat-article ul,
.wechat-article ol {
  list-style: none;
  margin: 18px 0;
  padding: 14px 20px;
  background: #fdf8f8;
  border: none;
  border-radius: 0;
  font-size: 15px;
  line-height: 1.85;
  color: #444;
}

.wechat-article ul li {
  padding: 4px 0 4px 22px;
  position: relative;
}

.wechat-article ul li::before {
  content: '\u25A0';
  color: #cc2936;
  font-size: 6px;
  display: inline-block;
  width: 20px;
  margin-left: -20px;
}

.wechat-article ol { counter-reset: cred-c; }
.wechat-article ol li {
  padding: 4px 0 4px 28px;
  position: relative;
}

.wechat-article ol li::before {
  counter-increment: cred-c;
  content: counter(cred-c);
  font-weight: 700;
  color: #fff;
  background: #cc2936;
  display: inline-block;
  width: 22px;
  height: 22px;
  margin-left: -30px;
  vertical-align: top;
  margin-top: 2px;
  text-align: center;
  line-height: 22px;
  font-size: 11px;
  margin-right: 8px; 
}

.wechat-article li span, .wechat-article li code, .wechat-article li pre { display: inline; }

.wechat-article a { color: #cc2936; text-decoration: none; border-bottom: 1px solid rgba(204,41,54,0.3); }

.wechat-article code {
  background: #fdf2f2;
  color: #a02030;
  padding: 2px 7px;
  border-radius: 0;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 0.87em;
}

.wechat-article pre {
  background: #2a1418;
  color: #e8c8c8;
  padding: 20px 22px;
  margin: 24px 0;
  overflow-x: auto;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 13px;
  line-height: 1.7;
  border-top: 3px solid #cc2936;
}

.wechat-article pre code { background: none; color: inherit; padding: 0; }

.wechat-article table { width: 100%; border-collapse: collapse; margin: 24px 0; font-size: 14px; }
.wechat-article th { background: #cc2936; color: #fff; font-weight: 600; padding: 10px 14px; text-align: left; font-size: 13px; }
.wechat-article td { padding: 10px 14px; border-bottom: 1px solid #f0e0e0; color: #444; }
.wechat-article tr:nth-child(even) { background: #fdf8f8; }
.wechat-article tr:last-child td { border-bottom: 2px solid #cc2936; }

.wechat-article img { max-width: 100%; height: auto !important; display: block; margin: 24px auto; }
.wechat-article hr { border: none; height: 1px; background: #e8d0d0; margin: 32px 0; }
.wechat-article .highlight { background: rgba(204,41,54,0.08); padding: 1px 4px; }

@media (max-width: 480px) {
  .wechat-article { padding: 32px 20px; }
  .wechat-article h1 { font-size: 22px; }
}
`,variables:[{name:"primaryColor",type:"color",defaultValue:"#cc2936",description:"\u4E3B\u8272\u8C03\uFF08\u4E2D\u56FD\u7EA2\uFF09"}],defaultStyleSettings:{themeColor:"#cc2936",fontSize:15,lineHeight:1.9,textAlign:"justify"}};var Qc={id:"wechat-heading-center-teal-1",name:"\u9752\u78A7",description:"\u6E05\u65B0\u6C89\u7A33\u7684\u5C45\u4E2D\u6807\u9898\u8BBE\u8BA1\uFF0C\u9752\u78A7\u8272\u7EAF\u8272\u7CFB\uFF0Ch2 \u5C45\u4E2D\u5706\u89D2\u8272\u5757\u3001h3 \u5C45\u4E2D\u70B9\u7EBF\u88C5\u9970\uFF0C\u9002\u5408\u5065\u5EB7\u79D1\u666E\u4E0E\u81EA\u7136\u4E3B\u9898",category:"basic",css:F+`
.wechat-article {
  font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
  background: #f9fdfb;
  padding: 40px 36px;
  max-width: 677px;
  margin: 0 auto;
  color: #2d4a40;
}

.wechat-article p {
  font-size: 15px;
  line-height: 1.9;
  margin: 16px 0;
  color: #3a5a4e;
  text-align: justify;
}

.wechat-article h1 {
  font-size: 26px;
  font-weight: 700;
  color: #0d9488;
  margin: 0 0 32px;
  padding: 16px 0;
  text-align: center;
  letter-spacing: 4px;
  border: none;
  position: relative;
}

.wechat-article h1::before {
  content: '\u2014\u2014 ';
  color: #5eead4;
  font-weight: 300;
  letter-spacing: 0;
}

.wechat-article h1::after {
  content: ' \u2014\u2014';
  color: #5eead4;
  font-weight: 300;
  letter-spacing: 0;
}

.wechat-article h2 {
  font-size: 16px;
  font-weight: 600;
  color: #0d9488;
  margin: 36px 0 18px;
  padding: 10px 0;
  text-align: center;
  background: #f0fdf9;
  border: none;
  border-radius: 8px;
  letter-spacing: 1px;
}

.wechat-article h3 {
  font-size: 15.5px;
  font-weight: 600;
  color: #0d9488;
  margin: 28px 0 14px;
  text-align: center;
  position: relative;
  padding: 0 20px;
}

.wechat-article h3::before {
  content: '\xB7 \xB7 \xB7  ';
  color: #5eead4;
  font-size: 14px;
  letter-spacing: 4px;
}

.wechat-article h3::after {
  content: '  \xB7 \xB7 \xB7';
  color: #5eead4;
  font-size: 14px;
  letter-spacing: 4px;
}

.wechat-article h4 {
  font-size: 15px;
  font-weight: 600;
  color: #2d7a6e;
  margin: 22px 0 10px;
  text-align: center;
}

.wechat-article strong { font-weight: 600; color: #0d7a70; }
.wechat-article em { font-style: italic; color: #6a8a80; }

.wechat-article blockquote {
  border: none;
  padding: 18px 22px;
  margin: 24px 0;
  background: #f0fdf9;
  border-left: 4px solid #5eead4;
  border-radius: 0 10px 10px 0;
}

.wechat-article blockquote p {
  font-size: 14.5px;
  line-height: 1.8;
  color: #2d6a5e;
  margin: 4px 0;
}

.wechat-article ul,
.wechat-article ol {
  list-style: none;
  margin: 18px 0;
  padding: 14px 20px;
  background: #f0fdf9;
  border: none;
  border-radius: 10px;
  font-size: 15px;
  line-height: 1.85;
  color: #2d4a40;
}

.wechat-article ul li {
  padding: 4px 0 4px 22px;
  position: relative;
}

.wechat-article ul li::before {
  content: '\u25CF';
  color: #0d9488;
  font-size: 7px;
  display: inline-block;
  width: 20px;
  margin-left: -20px;
  vertical-align: middle;
  margin-top: -2px;
}

.wechat-article ol { counter-reset: cteal-c; }
.wechat-article ol li {
  padding: 4px 0 4px 30px;
  position: relative;
}

.wechat-article ol li::before {
  counter-increment: cteal-c;
  content: counter(cteal-c);
  font-weight: 700;
  color: #fff;
  background: #0d9488;
  display: inline-block;
  width: 22px;
  height: 22px;
  margin-left: -30px;
  vertical-align: top;
  margin-top: 2px;
  margin-right: 8px; 
  text-align: center;
  line-height: 22px;
  font-size: 11px;
  border-radius: 50%;
}

.wechat-article li span, .wechat-article li code, .wechat-article li pre { display: inline; }

.wechat-article a { color: #0d9488; text-decoration: none; border-bottom: 1px dashed #5eead4; }

.wechat-article code {
  background: #f0fdf9;
  color: #0d7a70;
  padding: 2px 7px;
  border-radius: 6px;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 0.87em;
}

.wechat-article pre {
  background: #14292a;
  color: #b8e8d8;
  padding: 20px 22px;
  margin: 24px 0;
  overflow-x: auto;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 13px;
  line-height: 1.7;
  border-radius: 10px;
}

.wechat-article pre code { background: none; color: inherit; padding: 0; border-radius: 0; }

.wechat-article table { width: 100%; border-collapse: separate; border-spacing: 0; margin: 24px 0; font-size: 14px; border-radius: 10px; overflow: hidden; border: 1px solid #d0f0e8; }
.wechat-article th { background: #0d9488; color: #fff; font-weight: 600; padding: 10px 14px; text-align: left; font-size: 13px; }
.wechat-article td { padding: 10px 14px; border-bottom: 1px solid #e0f5f0; color: #2d4a40; }
.wechat-article tr:nth-child(even) { background: #f5fdfb; }
.wechat-article tr:last-child td { border-bottom: none; }

.wechat-article img { max-width: 100%; height: auto !important; display: block; margin: 24px auto; border-radius: 10px; }
.wechat-article hr { border: none; height: auto; margin: 32px 0; text-align: center; }
.wechat-article hr::before { content: '\u25CF'; color: #5eead4; font-size: 8px; }
.wechat-article .highlight { background: rgba(13,148,136,0.08); padding: 1px 4px; border-radius: 3px; }

@media (max-width: 480px) {
  .wechat-article { padding: 32px 20px; }
  .wechat-article h1 { font-size: 22px; letter-spacing: 2px; }
}
`,variables:[{name:"primaryColor",type:"color",defaultValue:"#0d9488",description:"\u4E3B\u8272\u8C03\uFF08\u9752\u78A7\uFF09"}],defaultStyleSettings:{themeColor:"#0d9488",fontSize:15,lineHeight:1.9,textAlign:"justify"}};var P0={id:"wechat-heading-center-indigo",name:"\u5C45\u4E2D\xB7\u975B\u84DD",description:"\u6C89\u7A33\u4E13\u4E1A\u7684\u5C45\u4E2D\u6807\u9898\u8BBE\u8BA1\uFF0C\u975B\u84DD\u7EAF\u8272\u7CFB\uFF0Ch2 \u5C45\u4E2D\u53CC\u6A2A\u7EBF\u5939\u6587\u5B57\u3001h3 \u5C45\u4E2D\u83F1\u5F62\u70B9\u7F00\uFF0C\u9002\u5408\u884C\u4E1A\u5206\u6790\u4E0E\u4E13\u4E1A\u62A5\u544A",category:"basic",css:F+`
.wechat-article {
  font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
  background: #fafaff;
  padding: 40px 36px;
  max-width: 677px;
  margin: 0 auto;
  color: #2e3448;
}

.wechat-article p {
  font-size: 15px;
  line-height: 1.9;
  margin: 16px 0;
  color: #3a4058;
  text-align: justify;
}

.wechat-article h1 {
  font-size: 26px;
  font-weight: 700;
  color: #3730a3;
  margin: 0 0 32px;
  padding: 24px 0 20px;
  text-align: center;
  letter-spacing: 3px;
  border: none;
  position: relative;
}

.wechat-article h1::after {
  content: ' ';
  display: block;
  width: 48px;
  height: 3px;
  background: #3730a3;
  margin: 16px auto 0;
}

/* h2 \u2014 \u5C45\u4E2D\uFF0C\u5DE6\u53F3\u6A2A\u7EBF\u5939\u6587\u5B57 */
.wechat-article h2 {
  font-size: 17px;
  font-weight: 700;
  color: #3730a3;
  margin: 40px 0 18px;
  padding: 0;
  text-align: center;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16px;
}

.wechat-article h2::before,
.wechat-article h2::after {
  content: ' ';
  flex: 1;
  max-width: 80px;
  height: 1px;
  background: #3730a3;
}

/* h3 \u2014 \u5C45\u4E2D\uFF0C\u83F1\u5F62\u88C5\u9970 */
.wechat-article h3 {
  font-size: 15.5px;
  font-weight: 600;
  color: #4338ca;
  margin: 28px 0 14px;
  text-align: center;
  letter-spacing: 1px;
}

.wechat-article h3::before {
  content: '\u25C7 ';
  color: #818cf8;
  font-size: 10px;
}

.wechat-article h3::after {
  content: ' \u25C7';
  color: #818cf8;
  font-size: 10px;
}

.wechat-article h4 {
  font-size: 15px;
  font-weight: 600;
  color: #4a4a80;
  margin: 22px 0 10px;
  text-align: center;
  font-style: italic;
}

.wechat-article strong { font-weight: 600; color: #3730a3; }
.wechat-article em { font-style: italic; color: #6a6a90; }

.wechat-article blockquote {
  border: none;
  padding: 18px 22px;
  margin: 24px 0;
  background: #f0f0ff;
  border-left: 4px solid #818cf8;
  border-radius: 0 8px 8px 0;
}

.wechat-article blockquote p {
  font-size: 14.5px;
  line-height: 1.8;
  color: #4a4a78;
  margin: 4px 0;
}

.wechat-article ul,
.wechat-article ol {
  list-style: none;
  margin: 18px 0;
  padding: 14px 20px;
  background: #f5f5ff;
  border: none;
  border-radius: 8px;
  font-size: 15px;
  line-height: 1.85;
  color: #2e3448;
}

.wechat-article ul li {
  padding: 4px 0 4px 20px;
  position: relative;
}

.wechat-article ul li::before {
  content: '\u25C6';
  color: #818cf8;
  font-size: 6px;
  display: inline-block;
  width: 20px;
  margin-left: -20px;
  vertical-align: middle;
  margin-top: -1px;
}

.wechat-article ol { counter-reset: cindigo-c; }
.wechat-article ol li {
  padding: 4px 0 4px 28px;
  position: relative;
}

.wechat-article ol li::before {
  counter-increment: cindigo-c;
  content: counter(cindigo-c);
  font-weight: 700;
  color: #fff;
  background: #3730a3;
  display: inline-block;
  width: 22px;
  height: 22px;
  margin-left: -30px;
  vertical-align: top;
  margin-top: 1px;
  margin-right: 8px; 
  text-align: center;
  line-height: 22px;
  font-size: 11px;
  border-radius: 50%;
}

.wechat-article li span, .wechat-article li code, .wechat-article li pre { display: inline; }

.wechat-article a { color: #4338ca; text-decoration: none; border-bottom: 1px solid rgba(67,56,202,0.3); }

.wechat-article code {
  background: #f0f0ff;
  color: #3730a3;
  padding: 2px 7px;
  border-radius: 4px;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 0.87em;
}

.wechat-article pre {
  background: #1a1a30;
  color: #c8c8e8;
  padding: 20px 22px;
  margin: 24px 0;
  overflow-x: auto;
  font-family: "SF Mono", Menlo, Consolas, monospace;
  font-size: 13px;
  line-height: 1.7;
  border-radius: 8px;
}

.wechat-article pre code { background: none; color: inherit; padding: 0; border-radius: 0; }

.wechat-article table { width: 100%; border-collapse: separate; border-spacing: 0; margin: 24px 0; font-size: 14px; border-radius: 8px; overflow: hidden; border: 1px solid #e0e0f0; }
.wechat-article th { background: #3730a3; color: #fff; font-weight: 600; padding: 10px 14px; text-align: left; font-size: 13px; }
.wechat-article td { padding: 10px 14px; border-bottom: 1px solid #ececf8; color: #2e3448; }
.wechat-article tr:nth-child(even) { background: #f8f8ff; }
.wechat-article tr:last-child td { border-bottom: none; }

.wechat-article img { max-width: 100%; height: auto !important; display: block; margin: 24px auto; border-radius: 8px; }
.wechat-article hr { border: none; height: auto; margin: 32px 0; text-align: center; }
.wechat-article hr::before { content: '\u25C6'; color: #c7c7f0; font-size: 8px; }
.wechat-article .highlight { background: rgba(55,48,163,0.08); padding: 1px 4px; border-radius: 3px; }

@media (max-width: 480px) {
  .wechat-article { padding: 32px 20px; }
  .wechat-article h1 { font-size: 22px; letter-spacing: 2px; }
}
`,variables:[{name:"primaryColor",type:"color",defaultValue:"#3730a3",description:"\u4E3B\u8272\u8C03\uFF08\u975B\u84DD\uFF09"}],defaultStyleSettings:{themeColor:"#3730a3",fontSize:15,lineHeight:1.9,textAlign:"justify"}};var $c=[$o,L0,O0,R0,Xc,Qc,z0,P0,h0,s0,m0,Ko,Go,l0,N0,D0,M0,b0,E0,f0,Yo,Vo,Zo,p0,d0,g0,v0,S0,A0,k0,x0,Jo,o0,e0,c0,u0,C0,I0,_0,w0,y0,T0,Xo,Qo,jo,t0,r0,n0,a0,i0];function Kc(){return $c.map(jc)}function Zc(e){return $c.find(t=>t.id===e)}var Bn={selectedTemplateId:"wechat-basic-simple",exportTarget:"wechat",pdfSettings:{pageSize:"A4",customWidth:210,customHeight:297,header:"",footer:"",lineColor:"#1e88e5",margins:{top:10,right:15,bottom:10,left:15}},wechatApi:{appId:"",appSecret:"",author:""}},am=["A4","A3","B5","Letter","Legal","custom"];function La(e){return e!==null&&typeof e=="object"&&!Array.isArray(e)?e:{}}function on(e,t,r,n){return typeof e=="number"&&Number.isFinite(e)?Math.min(n,Math.max(r,e)):t}function im(e){if(typeof e!="string")return Bn.pdfSettings.lineColor;let t=e.trim().toLowerCase();return/^#[0-9a-f]{6}$/.test(t)?t:/^#[0-9a-f]{3}$/.test(t)?"#"+t.slice(1).split("").map(r=>r+r).join(""):Bn.pdfSettings.lineColor}function B0(e){let t=La(e),r=La(t.pdfSettings),n=La(r.margins),a=La(t.wechatApi),i=u=>typeof u=="string"?u.trim():"",o=Bn.pdfSettings,l=typeof t.selectedTemplateId=="string"?t.selectedTemplateId.trim():"",s=am.find(u=>u===r.pageSize)||o.pageSize;return{selectedTemplateId:Zc(l)?l:Bn.selectedTemplateId,exportTarget:t.exportTarget==="pdf"||t.exportTarget==="wechat"?t.exportTarget:Bn.exportTarget,pdfSettings:{pageSize:s,customWidth:on(r.customWidth,o.customWidth,50,1e3),customHeight:on(r.customHeight,o.customHeight,50,1500),header:typeof r.header=="string"?r.header:o.header,footer:typeof r.footer=="string"?r.footer:o.footer,lineColor:im(r.lineColor),margins:{top:on(n.top,o.margins.top,0,100),right:on(n.right,o.margins.right,0,100),bottom:on(n.bottom,o.margins.bottom,0,100),left:on(n.left,o.margins.left,0,100)}},wechatApi:{appId:i(a.appId),appSecret:i(a.appSecret),author:i(a.author)}}}var zf=require("obsidian");var tu=require("obsidian");var F0=null,om=`
.katex-html { display: none; }
.katex-display, .katex-display > .katex { display: block; }
`;function Jc(){return F0||(F0=Kc()),F0}function H0(e){return Jc().find(t=>t.id===e)}function eu(){return F}function U0(e){return e.css.includes(F)?e.css:`${F}
${e.css}`}function Oa(e){return`<section class="wechat-article" style="margin: 0 auto; max-width: 677px; padding: 16px;">${e}</section>`}function Ra(e,t){let r=H0(t);return r?`<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <style>
    /* Template: ${r.name} */
    ${U0(r)}
    ${om}
  </style>
</head>
<body>
  <div id="notion-press-preview">
    ${Oa(e)}
  </div>
</body>
</html>`:e}function za(){let e=Jc(),t={};for(let r of e){let n=r.category||"other";t[n]||(t[n]=[]),t[n].push(r)}return t}var Pa={wechat:"\u57FA\u7840",basic:"\u57FA\u7840",tech:"\u6280\u672F",business:"\u5546\u52A1",literary:"\u6587\u827A",press:"\u62A5\u520A",lifestyle:"\u751F\u6D3B",education:"\u6559\u80B2",finance:"\u8D22\u7ECF",dark:"\u6697\u8272",retro:"\u590D\u53E4",blue:"\u84DD\u8272\u7CFB","blue-series":"\u84DD\u8272\u7CFB",macaron:"\u9A6C\u5361\u9F99",orange:"\u6A59\u8272\u7CFB",heading:"\u6807\u9898\u6837\u5F0F",other:"\u5176\u4ED6"};var Ba=class{constructor(t){this.activeCategory="all";this.searchQuery="";this.isSelecting=!1;this.parent=t}render(t){let r=t.createDiv("op-template-grid-wrapper");r.createEl("h3",{text:"\u9009\u62E9\u6A21\u7248",cls:"op-section-title"});let n=Object.values(za()).flat(),a=m=>m==="wechat"?"basic":m||"other",i=["all",...new Set(n.map(m=>a(m.category)))],o=r.createEl("input",{type:"search",value:this.searchQuery,cls:"op-template-search",attr:{placeholder:"\u641C\u7D22\u6A21\u7248\u540D\u79F0\u6216\u63CF\u8FF0","aria-label":"\u641C\u7D22\u6A21\u7248\u540D\u79F0\u6216\u63CF\u8FF0"}}),l=r.createDiv("op-category-pills");l.setAttr("role","group"),l.setAttr("aria-label","\u6A21\u7248\u5206\u7C7B");let s=[];i.forEach(m=>{let y=m==="all"?"\u5168\u90E8":Pa[m]||m,S=l.createEl("button",{cls:"op-pill",attr:{type:"button"}});S.createSpan({text:y});let _=S.createSpan({cls:"op-pill-count"});s.push({id:m,button:S,count:_}),S.addEventListener("click",()=>{this.activeCategory=m,h()})});let u=r.createDiv("op-template-result-count");u.setAttr("role","status"),u.setAttr("aria-live","polite"),u.setAttr("aria-atomic","true");let p=r.createDiv("op-grid-container"),h=()=>{let m=this.searchQuery.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean),g=n.filter(S=>{let _=`${S.name} ${S.description}`.toLocaleLowerCase();return m.every(A=>_.includes(A))}),y=g.filter(S=>this.activeCategory==="all"||a(S.category)===this.activeCategory);if(s.forEach(({id:S,button:_,count:A})=>{let D=this.activeCategory===S;_.toggleClass("is-active",D),_.setAttr("aria-pressed",String(D)),A.setText(String(S==="all"?g.length:g.filter(z=>a(z.category)===S).length))}),u.setText(`\u663E\u793A ${y.length} / ${n.length} \u6B3E\u6A21\u7248`),p.empty(),y.length===0){let S=p.createDiv("op-empty-state");S.createDiv({text:"\u672A\u627E\u5230\u5339\u914D\u7684\u6A21\u7248",cls:"op-empty-state-title"}),S.createDiv({text:"\u8BD5\u8BD5\u5176\u4ED6\u5173\u952E\u8BCD\uFF0C\u6216\u5207\u6362\u5230\u5176\u4ED6\u5206\u7C7B\u3002"}),S.createEl("button",{text:"\u6E05\u9664\u7B5B\u9009",attr:{type:"button"}}).addEventListener("click",()=>{this.searchQuery="",this.activeCategory="all",o.value="",h(),o.focus()});return}y.forEach(S=>{let _=S.id===this.parent.plugin.settings.selectedTemplateId,A=p.createEl("button",{cls:`op-template-card ${_?"is-selected":""}`,attr:{type:"button","aria-pressed":String(_),"aria-label":`${S.name}\u3002${S.description}${_?"\uFF0C\u5DF2\u9009\u62E9":""}`,title:`${S.name}
${S.description}`}});A.disabled=this.isSelecting;let D=A.createSpan({cls:"op-card-indicator",attr:{"aria-hidden":"true"}});_&&D.addClass("is-active"),A.createSpan({text:S.name,cls:"op-card-title"}),A.createSpan({text:S.description,cls:"op-card-desc"}),_&&A.createSpan({text:"\u2713",cls:"op-card-check",attr:{"aria-hidden":"true"}}),A.addEventListener("click",async()=>{if(this.isSelecting)return;let z=this.parent.plugin.settings.selectedTemplateId;this.isSelecting=!0,A.disabled=!0;try{this.parent.plugin.settings.selectedTemplateId=S.id,await this.parent.plugin.saveSettings(),this.parent.activeTab==="templates"&&(this.parent.activeTab="preview",this.parent.renderTabs(),this.parent.renderContent())}catch(Q){this.parent.plugin.settings.selectedTemplateId=z,console.error("Failed to save ObsidianPress template selection:",Q),new tu.Notice("\u6A21\u7248\u9009\u62E9\u4FDD\u5B58\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5")}finally{this.isSelecting=!1,r.isConnected&&this.parent.activeTab==="templates"&&h()}})})};o.addEventListener("input",()=>{this.searchQuery=o.value,h()}),h()}};var Fa=class{constructor(t){this.actionBtn=null;this.wechatButtons=[];this.parent=t}render(t){let r=t.createDiv("op-export-panel"),n=this.parent.plugin.settings;r.createEl("div",{text:"\u5BFC\u51FA\u76EE\u6807",cls:"op-setting-label"});let a=r.createDiv("op-target-group"),i=a.createEl("button",{text:"\u516C\u4F17\u5E73\u53F0",cls:`op-target-btn ${n.exportTarget==="wechat"?"is-active":""}`}),o=a.createEl("button",{text:"PDF \u6587\u6863",cls:`op-target-btn ${n.exportTarget==="pdf"?"is-active":""}`});if(i.addEventListener("click",async()=>{n.exportTarget="wechat",await this.parent.plugin.saveSettings(),this.parent.renderContent()}),o.addEventListener("click",async()=>{n.exportTarget="pdf",await this.parent.plugin.saveSettings(),this.parent.renderContent()}),n.exportTarget==="pdf"){let s=r.createDiv("op-pdf-settings");if(this.createSelect(s,"\u9875\u9762\u5C3A\u5BF8",n.pdfSettings.pageSize,["A4","A3","B5","Letter","Legal","custom"],async m=>{n.pdfSettings.pageSize=m,await this.parent.plugin.saveSettings(),this.parent.renderContent()}),n.pdfSettings.pageSize==="custom"){let m=s.createDiv("op-setting-row");this.createNumberInput(m,"\u5BBD\u5EA6 (mm)",n.pdfSettings.customWidth,50,1e3,async g=>{n.pdfSettings.customWidth=g,await this.parent.plugin.saveSettings()}),this.createNumberInput(m,"\u9AD8\u5EA6 (mm)",n.pdfSettings.customHeight,50,1500,async g=>{n.pdfSettings.customHeight=g,await this.parent.plugin.saveSettings()})}s.createDiv({text:"\u9875\u8FB9\u8DDD (mm)",cls:"op-setting-item-name",attr:{style:"margin: 8px 0 4px 0;"}});let u=s.createDiv("op-margin-grid"),p=["top","right","bottom","left"],h={top:"\u4E0A",right:"\u53F3",bottom:"\u4E0B",left:"\u5DE6"};p.forEach(m=>{this.createNumberInput(u,h[m],n.pdfSettings.margins[m],0,100,async g=>{n.pdfSettings.margins[m]=g,await this.parent.plugin.saveSettings()},!0)}),this.createInput(s,"\u9875\u7709\u6587\u672C",n.pdfSettings.header,async m=>{n.pdfSettings.header=m,await this.parent.plugin.saveSettings()}),this.createInput(s,"\u9875\u811A\u6587\u672C",n.pdfSettings.footer,async m=>{n.pdfSettings.footer=m,await this.parent.plugin.saveSettings()}),this.createColorInput(s,"\u88C5\u9970\u7EBF\u989C\u8272",n.pdfSettings.lineColor,async m=>{n.pdfSettings.lineColor=m,await this.parent.plugin.saveSettings()})}if(n.exportTarget==="wechat"){let s=r.createDiv("op-pdf-settings");s.createDiv({text:"\u516C\u4F17\u53F7 API\uFF08\u53D1\u5E03\u5230\u8349\u7A3F\u7BB1\uFF09",cls:"op-setting-item-name",attr:{style:"margin: 0 0 4px 0; font-weight: 600;"}}),this.createInput(s,"AppID",n.wechatApi.appId,async u=>{n.wechatApi.appId=u.trim(),await this.parent.plugin.saveSettings()}),this.createInput(s,"AppSecret",n.wechatApi.appSecret,async u=>{n.wechatApi.appSecret=u.trim(),await this.parent.plugin.saveSettings()},"password"),this.createInput(s,"\u4F5C\u8005",n.wechatApi.author,async u=>{n.wechatApi.author=u.trim(),await this.parent.plugin.saveSettings()}),s.createDiv({text:"\u9700\u5728\u516C\u4F17\u53F7\u540E\u53F0\u300C\u8BBE\u7F6E\u4E0E\u5F00\u53D1 \u2192 \u57FA\u672C\u914D\u7F6E\u300D\u83B7\u53D6 AppSecret \u5E76\u628A\u672C\u673A\u516C\u7F51 IP \u52A0\u5165\u767D\u540D\u5355\u3002\u6587\u4E2D\u7B2C\u4E00\u5F20\u56FE\u7247\u4F1A\u4F5C\u4E3A\u5C01\u9762\u3002AppSecret \u4EE5\u660E\u6587\u4FDD\u5B58\u5728\u672C\u5E93\u63D2\u4EF6\u6570\u636E\u4E2D\u3002",cls:"op-setting-item-name",attr:{style:"font-size: var(--font-ui-smaller); color: var(--text-muted); margin-top: 4px;"}})}let l=r.createEl("button",{text:n.exportTarget==="wechat"?"\u590D\u5236\u5230\u526A\u8D34\u677F":"\u751F\u6210 PDF (\u6D4F\u89C8\u5668\u4E2D\u6253\u5370)",cls:"op-primary-btn mod-cta"});if(this.actionBtn=l,this.updateExportState(),l.addEventListener("click",()=>this.parent.plugin.exportDocument(n.exportTarget)),this.wechatButtons=[],n.exportTarget==="wechat"){let s=r.createEl("button",{text:"\u53D1\u5E03\u5230\u516C\u4F17\u53F7\u8349\u7A3F\u7BB1",cls:"op-primary-btn"});s.addEventListener("click",()=>this.parent.plugin.exportDocument("wechat-draft"));let u=r.createEl("button",{text:"\u590D\u5236\u5E76\u6253\u5F00\u516C\u4F17\u53F7\u540E\u53F0",cls:"op-primary-btn"});u.addEventListener("click",()=>this.parent.plugin.exportDocument("wechat-browser")),this.wechatButtons=[s,u],this.updateExportState()}}updateExportState(){this.actionBtn&&(this.wechatButtons.forEach(t=>{t.disabled=this.parent.plugin.isExporting}),this.actionBtn.disabled=this.parent.plugin.isExporting,this.actionBtn.setText(this.parent.plugin.isExporting?"\u5904\u7406\u4E2D\u2026":this.parent.plugin.settings.exportTarget==="wechat"?"\u590D\u5236\u5230\u526A\u8D34\u677F":"\u751F\u6210 PDF (\u6D4F\u89C8\u5668\u4E2D\u6253\u5370)"))}createSelect(t,r,n,a,i){let o=t.createDiv("op-setting-item");o.createDiv({text:r,cls:"op-setting-item-name"});let l=o.createEl("select",{cls:"dropdown"});a.forEach(s=>{let u=l.createEl("option",{value:s,text:s});s===n&&(u.selected=!0)}),l.addEventListener("change",()=>i(l.value))}createInput(t,r,n,a,i="text"){let o=t.createDiv("op-setting-item");o.createDiv({text:r,cls:"op-setting-item-name"});let l=o.createEl("input",{type:i,value:n,cls:"op-input"});l.addEventListener("change",()=>a(l.value))}createNumberInput(t,r,n,a,i,o,l=!1){let s=t.createDiv(l?"op-setting-item-compact":"op-setting-item");s.createDiv({text:r,cls:"op-setting-item-name"});let u=s.createEl("input",{type:"number",value:n.toString(),cls:"op-input-number"});u.setAttr("min",a),u.setAttr("max",i),u.setAttr("step","0.5"),u.setAttr("aria-label",r),u.addEventListener("change",()=>{let p=u.valueAsNumber,h=Number.isFinite(p)?Math.min(i,Math.max(a,p)):n;u.value=String(h),n=h,o(h)})}createColorInput(t,r,n,a){let i=t.createDiv("op-setting-item");i.createDiv({text:r,cls:"op-setting-item-name"});let o=i.createDiv("op-color-group"),l=o.createEl("input",{type:"color",value:n,cls:"op-color-picker"}),s=o.createEl("input",{type:"text",value:n,cls:"op-input-color-text"});l.addEventListener("input",()=>{s.value=l.value,a(l.value)}),s.addEventListener("change",()=>{let u=s.value.trim();if(!/^#(?:[\da-f]{3}|[\da-f]{6})$/i.test(u)){s.value=l.value;return}let p=u.length===4?"#"+u.slice(1).split("").map(h=>h+h).join(""):u;l.value=p.toLowerCase(),s.value=l.value,a(l.value)})}async handleExportWechat(){await this.parent.plugin.copyToWeChat()}async handleExportPdf(){await this.parent.plugin.exportToPdf()}};var $t=require("obsidian");function q0(e){if(e)throw e}var qa=rm(uu(),1);function Fn(e){if(typeof e!="object"||e===null)return!1;let t=Object.getPrototypeOf(e);return(t===null||t===Object.prototype||Object.getPrototypeOf(t)===null)&&!(Symbol.toStringTag in e)&&!(Symbol.iterator in e)}function W0(){let e=[],t={run:r,use:n};return t;function r(...a){let i=-1,o=a.pop();if(typeof o!="function")throw new TypeError("Expected function as last argument, not "+o);l(null,...a);function l(s,...u){let p=e[++i],h=-1;if(s){o(s);return}for(;++h<a.length;)(u[h]===null||u[h]===void 0)&&(u[h]=a[h]);a=u,p?pu(p,l)(...u):o(null,...u)}}function n(a){if(typeof a!="function")throw new TypeError("Expected `middelware` to be a function, not "+a);return e.push(a),t}}function pu(e,t){let r;return n;function n(...o){let l=e.length>o.length,s;l&&o.push(a);try{s=e.apply(this,o)}catch(u){let p=u;if(l&&r)throw p;return a(p)}l||(s&&s.then&&typeof s.then=="function"?s.then(i,a):s instanceof Error?a(s):i(s))}function a(o,...l){r||(r=!0,t(o,...l))}function i(o){a(null,o)}}function br(e){return!e||typeof e!="object"?"":"position"in e||"type"in e?du(e.position):"start"in e||"end"in e?du(e):"line"in e||"column"in e?Y0(e):""}function Y0(e){return hu(e&&e.line)+":"+hu(e&&e.column)}function du(e){return Y0(e&&e.start)+"-"+Y0(e&&e.end)}function hu(e){return e&&typeof e=="number"?e:1}var Ve=class extends Error{constructor(t,r,n){super(),typeof r=="string"&&(n=r,r=void 0);let a="",i={},o=!1;if(r&&("line"in r&&"column"in r?i={place:r}:"start"in r&&"end"in r?i={place:r}:"type"in r?i={ancestors:[r],place:r.position}:i={...r}),typeof t=="string"?a=t:!i.cause&&t&&(o=!0,a=t.message,i.cause=t),!i.ruleId&&!i.source&&typeof n=="string"){let s=n.indexOf(":");s===-1?i.ruleId=n:(i.source=n.slice(0,s),i.ruleId=n.slice(s+1))}if(!i.place&&i.ancestors&&i.ancestors){let s=i.ancestors[i.ancestors.length-1];s&&(i.place=s.position)}let l=i.place&&"start"in i.place?i.place.start:i.place;this.ancestors=i.ancestors||void 0,this.cause=i.cause||void 0,this.column=l?l.column:void 0,this.fatal=void 0,this.file="",this.message=a,this.line=l?l.line:void 0,this.name=br(i.place)||"1:1",this.place=i.place||void 0,this.reason=this.message,this.ruleId=i.ruleId||void 0,this.source=i.source||void 0,this.stack=o&&i.cause&&typeof i.cause.stack=="string"?i.cause.stack:"",this.actual=void 0,this.expected=void 0,this.note=void 0,this.url=void 0}};Ve.prototype.file="";Ve.prototype.name="";Ve.prototype.reason="";Ve.prototype.message="";Ve.prototype.stack="";Ve.prototype.column=void 0;Ve.prototype.line=void 0;Ve.prototype.ancestors=void 0;Ve.prototype.cause=void 0;Ve.prototype.fatal=void 0;Ve.prototype.place=void 0;Ve.prototype.ruleId=void 0;Ve.prototype.source=void 0;var _t={basename:lm,dirname:sm,extname:cm,join:um,sep:"/"};function lm(e,t){if(t!==void 0&&typeof t!="string")throw new TypeError('"ext" argument must be a string');Hn(e);let r=0,n=-1,a=e.length,i;if(t===void 0||t.length===0||t.length>e.length){for(;a--;)if(e.codePointAt(a)===47){if(i){r=a+1;break}}else n<0&&(i=!0,n=a+1);return n<0?"":e.slice(r,n)}if(t===e)return"";let o=-1,l=t.length-1;for(;a--;)if(e.codePointAt(a)===47){if(i){r=a+1;break}}else o<0&&(i=!0,o=a+1),l>-1&&(e.codePointAt(a)===t.codePointAt(l--)?l<0&&(n=a):(l=-1,n=o));return r===n?n=o:n<0&&(n=e.length),e.slice(r,n)}function sm(e){if(Hn(e),e.length===0)return".";let t=-1,r=e.length,n;for(;--r;)if(e.codePointAt(r)===47){if(n){t=r;break}}else n||(n=!0);return t<0?e.codePointAt(0)===47?"/":".":t===1&&e.codePointAt(0)===47?"//":e.slice(0,t)}function cm(e){Hn(e);let t=e.length,r=-1,n=0,a=-1,i=0,o;for(;t--;){let l=e.codePointAt(t);if(l===47){if(o){n=t+1;break}continue}r<0&&(o=!0,r=t+1),l===46?a<0?a=t:i!==1&&(i=1):a>-1&&(i=-1)}return a<0||r<0||i===0||i===1&&a===r-1&&a===n+1?"":e.slice(a,r)}function um(...e){let t=-1,r;for(;++t<e.length;)Hn(e[t]),e[t]&&(r=r===void 0?e[t]:r+"/"+e[t]);return r===void 0?".":pm(r)}function pm(e){Hn(e);let t=e.codePointAt(0)===47,r=dm(e,!t);return r.length===0&&!t&&(r="."),r.length>0&&e.codePointAt(e.length-1)===47&&(r+="/"),t?"/"+r:r}function dm(e,t){let r="",n=0,a=-1,i=0,o=-1,l,s;for(;++o<=e.length;){if(o<e.length)l=e.codePointAt(o);else{if(l===47)break;l=47}if(l===47){if(!(a===o-1||i===1))if(a!==o-1&&i===2){if(r.length<2||n!==2||r.codePointAt(r.length-1)!==46||r.codePointAt(r.length-2)!==46){if(r.length>2){if(s=r.lastIndexOf("/"),s!==r.length-1){s<0?(r="",n=0):(r=r.slice(0,s),n=r.length-1-r.lastIndexOf("/")),a=o,i=0;continue}}else if(r.length>0){r="",n=0,a=o,i=0;continue}}t&&(r=r.length>0?r+"/..":"..",n=2)}else r.length>0?r+="/"+e.slice(a+1,o):r=e.slice(a+1,o),n=o-a-1;a=o,i=0}else l===46&&i>-1?i++:i=-1}return r}function Hn(e){if(typeof e!="string")throw new TypeError("Path must be a string. Received "+JSON.stringify(e))}var fu={cwd:hm};function hm(){return"/"}function ln(e){return Boolean(e!==null&&typeof e=="object"&&"href"in e&&e.href&&"protocol"in e&&e.protocol&&e.auth===void 0)}function mu(e){if(typeof e=="string")e=new URL(e);else if(!ln(e)){let t=new TypeError('The "path" argument must be of type string or an instance of URL. Received `'+e+"`");throw t.code="ERR_INVALID_ARG_TYPE",t}if(e.protocol!=="file:"){let t=new TypeError("The URL must be of scheme file");throw t.code="ERR_INVALID_URL_SCHEME",t}return fm(e)}function fm(e){if(e.hostname!==""){let n=new TypeError('File URL host must be "localhost" or empty on darwin');throw n.code="ERR_INVALID_FILE_URL_HOST",n}let t=e.pathname,r=-1;for(;++r<t.length;)if(t.codePointAt(r)===37&&t.codePointAt(r+1)===50){let n=t.codePointAt(r+2);if(n===70||n===102){let a=new TypeError("File URL path must not include encoded / characters");throw a.code="ERR_INVALID_FILE_URL_PATH",a}}return decodeURIComponent(t)}var V0=["history","path","basename","stem","extname","dirname"],Un=class{constructor(t){let r;t?ln(t)?r={path:t}:typeof t=="string"||mm(t)?r={value:t}:r=t:r={},this.cwd="cwd"in r?"":fu.cwd(),this.data={},this.history=[],this.messages=[],this.value,this.map,this.result,this.stored;let n=-1;for(;++n<V0.length;){let i=V0[n];i in r&&r[i]!==void 0&&r[i]!==null&&(this[i]=i==="history"?[...r[i]]:r[i])}let a;for(a in r)V0.includes(a)||(this[a]=r[a])}get basename(){return typeof this.path=="string"?_t.basename(this.path):void 0}set basename(t){j0(t,"basename"),G0(t,"basename"),this.path=_t.join(this.dirname||"",t)}get dirname(){return typeof this.path=="string"?_t.dirname(this.path):void 0}set dirname(t){gu(this.basename,"dirname"),this.path=_t.join(t||"",this.basename)}get extname(){return typeof this.path=="string"?_t.extname(this.path):void 0}set extname(t){if(G0(t,"extname"),gu(this.dirname,"extname"),t){if(t.codePointAt(0)!==46)throw new Error("`extname` must start with `.`");if(t.includes(".",1))throw new Error("`extname` cannot contain multiple dots")}this.path=_t.join(this.dirname,this.stem+(t||""))}get path(){return this.history[this.history.length-1]}set path(t){ln(t)&&(t=mu(t)),j0(t,"path"),this.path!==t&&this.history.push(t)}get stem(){return typeof this.path=="string"?_t.basename(this.path,this.extname):void 0}set stem(t){j0(t,"stem"),G0(t,"stem"),this.path=_t.join(this.dirname||"",t+(this.extname||""))}fail(t,r,n){let a=this.message(t,r,n);throw a.fatal=!0,a}info(t,r,n){let a=this.message(t,r,n);return a.fatal=void 0,a}message(t,r,n){let a=new Ve(t,r,n);return this.path&&(a.name=this.path+":"+a.name,a.file=this.path),a.fatal=!1,this.messages.push(a),a}toString(t){return this.value===void 0?"":typeof this.value=="string"?this.value:new TextDecoder(t||void 0).decode(this.value)}};function G0(e,t){if(e&&e.includes(_t.sep))throw new Error("`"+t+"` cannot be a path: did not expect `"+_t.sep+"`")}function j0(e,t){if(!e)throw new Error("`"+t+"` cannot be empty")}function gu(e,t){if(!e)throw new Error("Setting `"+t+"` requires `path` to be set too")}function mm(e){return Boolean(e&&typeof e=="object"&&"byteLength"in e&&"byteOffset"in e)}var xu=function(e){let n=this.constructor.prototype,a=n[e],i=function(){return a.apply(i,arguments)};return Object.setPrototypeOf(i,n),i};var gm={}.hasOwnProperty,qn=class extends xu{constructor(){super("copy"),this.Compiler=void 0,this.Parser=void 0,this.attachers=[],this.compiler=void 0,this.freezeIndex=-1,this.frozen=void 0,this.namespace={},this.parser=void 0,this.transformers=W0()}copy(){let t=new qn,r=-1;for(;++r<this.attachers.length;){let n=this.attachers[r];t.use(...n)}return t.data((0,qa.default)(!0,{},this.namespace)),t}data(t,r){return typeof t=="string"?arguments.length===2?($0("data",this.frozen),this.namespace[t]=r,this):gm.call(this.namespace,t)&&this.namespace[t]||void 0:t?($0("data",this.frozen),this.namespace=t,this):this.namespace}freeze(){if(this.frozen)return this;let t=this;for(;++this.freezeIndex<this.attachers.length;){let[r,...n]=this.attachers[this.freezeIndex];if(n[0]===!1)continue;n[0]===!0&&(n[0]=void 0);let a=r.call(t,...n);typeof a=="function"&&this.transformers.use(a)}return this.frozen=!0,this.freezeIndex=Number.POSITIVE_INFINITY,this}parse(t){this.freeze();let r=Ua(t),n=this.parser||this.Parser;return X0("parse",n),n(String(r),r)}process(t,r){let n=this;return this.freeze(),X0("process",this.parser||this.Parser),Q0("process",this.compiler||this.Compiler),r?a(void 0,r):new Promise(a);function a(i,o){let l=Ua(t),s=n.parse(l);n.run(s,l,function(p,h,m){if(p||!h||!m)return u(p);let g=h,y=n.stringify(g,m);bm(y)?m.value=y:m.result=y,u(p,m)});function u(p,h){p||!h?o(p):i?i(h):r(void 0,h)}}}processSync(t){let r=!1,n;return this.freeze(),X0("processSync",this.parser||this.Parser),Q0("processSync",this.compiler||this.Compiler),this.process(t,a),wu("processSync","process",r),n;function a(i,o){r=!0,q0(i),n=o}}run(t,r,n){bu(t),this.freeze();let a=this.transformers;return!n&&typeof r=="function"&&(n=r,r=void 0),n?i(void 0,n):new Promise(i);function i(o,l){let s=Ua(r);a.run(t,s,u);function u(p,h,m){let g=h||t;p?l(p):o?o(g):n(void 0,g,m)}}}runSync(t,r){let n=!1,a;return this.run(t,r,i),wu("runSync","run",n),a;function i(o,l){q0(o),a=l,n=!0}}stringify(t,r){this.freeze();let n=Ua(r),a=this.compiler||this.Compiler;return Q0("stringify",a),bu(t),a(t,n)}use(t,...r){let n=this.attachers,a=this.namespace;if($0("use",this.frozen),t!=null)if(typeof t=="function")s(t,r);else if(typeof t=="object")Array.isArray(t)?l(t):o(t);else throw new TypeError("Expected usable value, not `"+t+"`");return this;function i(u){if(typeof u=="function")s(u,[]);else if(typeof u=="object")if(Array.isArray(u)){let[p,...h]=u;s(p,h)}else o(u);else throw new TypeError("Expected usable value, not `"+u+"`")}function o(u){if(!("plugins"in u)&&!("settings"in u))throw new Error("Expected usable value but received an empty preset, which is probably a mistake: presets typically come with `plugins` and sometimes with `settings`, but this has neither");l(u.plugins),u.settings&&(a.settings=(0,qa.default)(!0,a.settings,u.settings))}function l(u){let p=-1;if(u!=null)if(Array.isArray(u))for(;++p<u.length;){let h=u[p];i(h)}else throw new TypeError("Expected a list of plugins, not `"+u+"`")}function s(u,p){let h=-1,m=-1;for(;++h<n.length;)if(n[h][0]===u){m=h;break}if(m===-1)n.push([u,...p]);else if(p.length>0){let[g,...y]=p,S=n[m][1];Fn(S)&&Fn(g)&&(g=(0,qa.default)(!0,S,g)),n[m]=[u,g,...y]}}}},K0=new qn().freeze();function X0(e,t){if(typeof t!="function")throw new TypeError("Cannot `"+e+"` without `parser`")}function Q0(e,t){if(typeof t!="function")throw new TypeError("Cannot `"+e+"` without `compiler`")}function $0(e,t){if(t)throw new Error("Cannot call `"+e+"` on a frozen processor.\nCreate a new processor first, by calling it: use `processor()` instead of `processor`.")}function bu(e){if(!Fn(e)||typeof e.type!="string")throw new TypeError("Expected node, got `"+e+"`")}function wu(e,t,r){if(!r)throw new Error("`"+e+"` finished async. Use `"+t+"` instead")}function Ua(e){return xm(e)?e:new Un(e)}function xm(e){return Boolean(e&&typeof e=="object"&&"message"in e&&"messages"in e)}function bm(e){return typeof e=="string"||wm(e)}function wm(e){return Boolean(e&&typeof e=="object"&&"byteLength"in e&&"byteOffset"in e)}var ym={};function Or(e,t){let r=t||ym,n=typeof r.includeImageAlt=="boolean"?r.includeImageAlt:!0,a=typeof r.includeHtml=="boolean"?r.includeHtml:!0;return Tu(e,n,a)}function Tu(e,t,r){if(Tm(e)){if("value"in e)return e.type==="html"&&!r?"":e.value;if(t&&"alt"in e&&e.alt)return e.alt;if("children"in e)return yu(e.children,t,r)}return Array.isArray(e)?yu(e,t,r):""}function yu(e,t,r){let n=[],a=-1;for(;++a<e.length;)n[a]=Tu(e[a],t,r);return n.join("")}function Tm(e){return Boolean(e&&typeof e=="object")}var Eu=document.createElement("i");function sn(e){let t="&"+e+";";Eu.innerHTML=t;let r=Eu.textContent;return r.charCodeAt(r.length-1)===59&&e!=="semi"||r===t?!1:r}function Ge(e,t,r,n){let a=e.length,i=0,o;if(t<0?t=-t>a?0:a+t:t=t>a?a:t,r=r>0?r:0,n.length<1e4)o=Array.from(n),o.unshift(t,r),e.splice(...o);else for(r&&e.splice(t,r);i<n.length;)o=n.slice(i,i+1e4),o.unshift(t,0),e.splice(...o),i+=1e4,t+=1e4}function at(e,t){return e.length>0?(Ge(e,e.length,0,t),e):t}var ku={}.hasOwnProperty;function Wa(e){let t={},r=-1;for(;++r<e.length;)Em(t,e[r]);return t}function Em(e,t){let r;for(r in t){let a=(ku.call(e,r)?e[r]:void 0)||(e[r]={}),i=t[r],o;if(i)for(o in i){ku.call(a,o)||(a[o]=[]);let l=i[o];km(a[o],Array.isArray(l)?l:l?[l]:[])}}}function km(e,t){let r=-1,n=[];for(;++r<t.length;)(t[r].add==="after"?e:n).push(t[r]);Ge(e,0,0,n)}function Ya(e,t){let r=Number.parseInt(e,t);return r<9||r===11||r>13&&r<32||r>126&&r<160||r>55295&&r<57344||r>64975&&r<65008||(r&65535)===65535||(r&65535)===65534||r>1114111?"\uFFFD":String.fromCodePoint(r)}function $e(e){return e.replace(/[\t\n\r ]+/g," ").replace(/^ | $/g,"").toLowerCase().toUpperCase()}var He=wr(/[A-Za-z]/),Me=wr(/[\dA-Za-z]/),vu=wr(/[#-'*+\--9=?A-Z^-~]/);function Rr(e){return e!==null&&(e<32||e===127)}var Wn=wr(/\d/),Su=wr(/[\dA-Fa-f]/),Au=wr(/[!-/:-@[-`{-~]/);function $(e){return e!==null&&e<-2}function ge(e){return e!==null&&(e<0||e===32)}function ae(e){return e===-2||e===-1||e===32}var zr=wr(/\p{P}|\p{S}/u),Pt=wr(/\s/);function wr(e){return t;function t(r){return r!==null&&r>-1&&e.test(String.fromCharCode(r))}}function Et(e){let t=[],r=-1,n=0,a=0;for(;++r<e.length;){let i=e.charCodeAt(r),o="";if(i===37&&Me(e.charCodeAt(r+1))&&Me(e.charCodeAt(r+2)))a=2;else if(i<128)/[!#$&-;=?-Z_a-z~]/.test(String.fromCharCode(i))||(o=String.fromCharCode(i));else if(i>55295&&i<57344){let l=e.charCodeAt(r+1);i<56320&&l>56319&&l<57344?(o=String.fromCharCode(i,l),a=1):o="\uFFFD"}else o=String.fromCharCode(i);o&&(t.push(e.slice(n,r),encodeURIComponent(o)),n=r+a+1,o=""),a&&(r+=a,a=0)}return t.join("")+e.slice(n)}function ne(e,t,r,n){let a=n?n-1:1/0,i=0;return o;function o(s){return ae(s)?(e.enter(r),l(s)):t(s)}function l(s){return ae(s)&&i++<a?(e.consume(s),l):(e.exit(r),t(s))}}function Z0(e,t,r,n,a,i){let o=0;return l;function l(p){return i>0&&ae(p)?(e.enter(n),s(p)):u(p)}function s(p){return ae(p)&&o<i?(e.consume(p),o++,s):(e.exit(n),u(p))}function u(p){return o>=a?t(p):r(p)}}var Cu={tokenize:vm};function vm(e){let t=e.attempt(this.parser.constructs.contentInitial,n,a),r;return t;function n(l){if(l===null){e.consume(l);return}return e.enter("lineEnding"),e.consume(l),e.exit("lineEnding"),ne(e,t,"linePrefix")}function a(l){return e.enter("paragraph"),i(l)}function i(l){let s=e.enter("chunkText",{contentType:"text",previous:r});return r&&(r.next=s),r=s,o(l)}function o(l){if(l===null){e.exit("chunkText"),e.exit("paragraph"),e.consume(l);return}return $(l)?(e.consume(l),e.exit("chunkText"),i):(e.consume(l),o)}}var er=class{constructor(){this.index=new Map,this.map=[]}add(t,r,n){Iu(this,t,r,n,!1)}addBefore(t,r,n){Iu(this,t,r,n,!0)}consume(t){if(this.map.sort(function(i,o){return i[0]-o[0]}),this.map.length===0)return;let r=this.map.length,n=[];for(;r>0;)r-=1,n.push(t.slice(this.map[r][0]+this.map[r][1]),this.map[r][2]),t.length=this.map[r][0];n.push(t.slice()),t.length=0;let a=n.pop();for(;a;){for(let i of a)t.push(i);a=n.pop()}this.map.length=0,this.index.clear()}};function Iu(e,t,r,n,a){if(r===0&&n.length===0)return;let i=e.index.get(t);if(i){i[1]+=r,a?(n.push(...i[2]),i[2]=n):i[2].push(...n);return}let o=[t,r,n];e.map.push(o),e.index.set(t,o)}var Nu={tokenize:Sm},_u={tokenize:Am};function Sm(e){let t=this,r=[],n=0,a,i,o;return l;function l(z){if(n<r.length){let Q=r[n];return t.containerState=Q[1],e.attempt(Q[0].continuation,s,u)(z)}return u(z)}function s(z){if(n++,t.containerState._closeFlow){t.containerState._closeFlow=void 0,a&&D();let Q=t.events.length,G=Q,L;for(;G--;)if(t.events[G][0]==="exit"&&t.events[G][1].type==="chunkFlow"){L=t.events[G][1].end;break}A(n);let K=Q;for(;K<t.events.length;)t.events[K][1].end={...L},K++;let re=new er;return re.add(G+1,0,t.events.slice(Q)),re.add(Q,K-Q,[]),re.consume(t.events),u(z)}return l(z)}function u(z){if(n===r.length){if(!a)return m(z);if(a.currentConstruct&&a.currentConstruct.concrete)return y(z);t.interrupt=Boolean(a.currentConstruct&&!a._gfmTableDynamicInterruptHack)}return t.containerState={},e.check(_u,p,h)(z)}function p(z){return a&&D(),A(n),m(z)}function h(z){return t.parser.lazy[t.now().line]=n!==r.length,o=t.now().offset,y(z)}function m(z){return t.containerState={},e.attempt(_u,g,y)(z)}function g(z){return n++,r.push([t.currentConstruct,t.containerState]),m(z)}function y(z){if(z===null){a&&D(),A(0),e.consume(z);return}return a=a||t.parser.flow(t.now()),e.enter("chunkFlow",{_tokenizer:a,contentType:"flow",previous:i}),S(z)}function S(z){if(z===null){_(e.exit("chunkFlow"),!0),A(0),e.consume(z);return}return $(z)?(e.consume(z),_(e.exit("chunkFlow")),n=0,t.interrupt=void 0,l):(e.consume(z),S)}function _(z,Q){let G=t.sliceStream(z);if(Q&&G.push(null),z.previous=i,i&&(i.next=z),i=z,a.defineSkip(z.start),a.write(G),t.parser.lazy[z.start.line]){let L=a.events.length;for(;L--;)if(a.events[L][1].start.offset<o&&(!a.events[L][1].end||a.events[L][1].end.offset>o))return;let K=t.events.length,re=K,ee,O;for(;re--;)if(t.events[re][0]==="exit"&&t.events[re][1].type==="chunkFlow"){if(ee){O=t.events[re][1].end;break}ee=!0}for(A(n),L=K;L<t.events.length;)t.events[L][1].end={...O},L++;let he=new er;he.add(re+1,0,t.events.slice(K)),he.add(K,L-K,[]),he.consume(t.events)}}function A(z){let Q=r.length;for(;Q-- >z;){let G=r[Q];t.containerState=G[1],G[0].exit.call(t,e)}r.length=z}function D(){a.write([null]),i=void 0,a=void 0,t.containerState._closeFlow=void 0}}function Am(e,t,r){return ne(e,e.attempt(this.parser.constructs.document,t,r),"linePrefix",this.parser.constructs.disable.null.includes("codeIndented")?void 0:4)}function cn(e){if(e===null||ge(e)||Pt(e))return 1;if(zr(e))return 2}function yr(e,t,r){let n=[],a=-1;for(;++a<e.length;){let i=e[a].resolveAll;i&&!n.includes(i)&&(t=i(t,r),n.push(i))}return t}var Yn={name:"attention",resolveAll:Cm,tokenize:Im};function Cm(e,t){let r=-1,n;for(;++r<e.length;)if(e[r][0]==="enter"&&e[r][1].type==="attentionSequence"&&e[r][1]._close){let a=r;for(;a--;)if(e[a][0]==="exit"&&e[a][1].type==="attentionSequence"&&e[a][1]._open&&t.sliceSerialize(e[a][1]).charCodeAt(0)===t.sliceSerialize(e[r][1]).charCodeAt(0)){if((e[a][1]._close||e[r][1]._open)&&(e[r][1].end.offset-e[r][1].start.offset)%3&&!((e[a][1].end.offset-e[a][1].start.offset+e[r][1].end.offset-e[r][1].start.offset)%3))continue;let i=e[a][1].end.offset-e[a][1].start.offset>1&&e[r][1].end.offset-e[r][1].start.offset>1?2:1,o={...e[a][1].end},l={...e[r][1].start};Du(o,-i),Du(l,i);let s={type:i>1?"strongSequence":"emphasisSequence",start:o,end:{...e[a][1].end}},u={type:i>1?"strongSequence":"emphasisSequence",start:{...e[r][1].start},end:l},p={type:i>1?"strongText":"emphasisText",start:{...e[a][1].end},end:{...e[r][1].start}},h={type:i>1?"strong":"emphasis",start:{...s.start},end:{...u.end}};e[a][1].end={...s.start},e[r][1].start={...u.end},n=[],e[a][1].end.offset-e[a][1].start.offset&&(n=at(n,[["enter",e[a][1],t],["exit",e[a][1],t]])),n=at(n,[["enter",h,t],["enter",s,t],["exit",s,t],["enter",p,t]]),n=at(n,yr(t.parser.constructs.insideSpan.null,e.slice(a+1,r),t)),n=at(n,[["exit",p,t],["enter",u,t],["exit",u,t],["exit",h,t]]);let m=0;e[r][1].end.offset-e[r][1].start.offset&&(m=2,n=at(n,[["enter",e[r][1],t],["exit",e[r][1],t]])),Ge(e,a-1,r-a+3,n),r=a+n.length-m-2;break}}for(r=-1;++r<e.length;)e[r][1].type==="attentionSequence"&&(e[r][1].type="data");return e}function Im(e,t){let r=this.parser.constructs.attentionMarkers.null,n=this.previous,a=cn(n),i;return o;function o(s){return i=s,e.enter("attentionSequence"),l(s)}function l(s){if(s===i)return e.consume(s),l;let u=e.exit("attentionSequence"),p=cn(s),h=!p||p===2&&a||r.includes(s)&&s!==42&&s!==95,m=!a||a===2&&p||r.includes(n)&&n!==42&&n!==95;return u._open=Boolean(i===42?h:h&&(a||!m)),u._close=Boolean(i===42?m:m&&(p||!h)),t(s)}}function Du(e,t){e.column+=t,e.offset+=t,e._bufferIndex+=t}var J0={name:"autolink",tokenize:_m};function _m(e,t,r){let n=0;return a;function a(g){return e.enter("autolink"),e.enter("autolinkMarker"),e.consume(g),e.exit("autolinkMarker"),e.enter("autolinkProtocol"),i}function i(g){return He(g)?(e.consume(g),o):g===64?r(g):u(g)}function o(g){return g===43||g===45||g===46||Me(g)?(n=1,l(g)):u(g)}function l(g){return g===58?(e.consume(g),n=0,s):(g===43||g===45||g===46||Me(g))&&n++<32?(e.consume(g),l):(n=0,u(g))}function s(g){return g===62?(e.exit("autolinkProtocol"),e.enter("autolinkMarker"),e.consume(g),e.exit("autolinkMarker"),e.exit("autolink"),t):g===null||g===32||g===60||Rr(g)?r(g):(e.consume(g),s)}function u(g){return g===64?(e.consume(g),p):vu(g)?(e.consume(g),u):r(g)}function p(g){return Me(g)?h(g):r(g)}function h(g){return g===46?(e.consume(g),n=0,p):g===62?(e.exit("autolinkProtocol").type="autolinkEmail",e.enter("autolinkMarker"),e.consume(g),e.exit("autolinkMarker"),e.exit("autolink"),t):m(g)}function m(g){if((g===45||Me(g))&&n++<63){let y=g===45?m:h;return e.consume(g),y}return r(g)}}var Bt={partial:!0,tokenize:Nm};function Nm(e,t,r){return n;function n(i){return ae(i)?ne(e,a,"linePrefix")(i):a(i)}function a(i){return i===null||$(i)?t(i):r(i)}}var Va={continuation:{tokenize:Mm},exit:Lm,name:"blockQuote",tokenize:Dm};function Dm(e,t,r){let n=this;return a;function a(o){if(o===62){let l=n.containerState;return l.open||(e.enter("blockQuote",{_container:!0}),l.open=!0),e.enter("blockQuotePrefix"),e.enter("blockQuoteMarker"),e.consume(o),e.exit("blockQuoteMarker"),i}return r(o)}function i(o){return ae(o)?(e.enter("blockQuotePrefixWhitespace"),e.consume(o),e.exit("blockQuotePrefixWhitespace"),e.exit("blockQuotePrefix"),t):(e.exit("blockQuotePrefix"),t(o))}}function Mm(e,t,r){let n=this;return a;function a(o){return ae(o)?ne(e,i,"linePrefix",n.parser.constructs.disable.null.includes("codeIndented")?void 0:4)(o):i(o)}function i(o){return e.attempt(Va,t,r)(o)}}function Lm(e){e.exit("blockQuote")}var Ga={name:"characterEscape",tokenize:Om};function Om(e,t,r){return n;function n(i){return e.enter("characterEscape"),e.enter("escapeMarker"),e.consume(i),e.exit("escapeMarker"),a}function a(i){return Au(i)?(e.enter("characterEscapeValue"),e.consume(i),e.exit("characterEscapeValue"),e.exit("characterEscape"),t):r(i)}}var ja={name:"characterReference",tokenize:Rm};function Rm(e,t,r){let n=this,a=0,i,o;return l;function l(h){return e.enter("characterReference"),e.enter("characterReferenceMarker"),e.consume(h),e.exit("characterReferenceMarker"),s}function s(h){return h===35?(e.enter("characterReferenceMarkerNumeric"),e.consume(h),e.exit("characterReferenceMarkerNumeric"),u):(e.enter("characterReferenceValue"),i=31,o=Me,p(h))}function u(h){return h===88||h===120?(e.enter("characterReferenceMarkerHexadecimal"),e.consume(h),e.exit("characterReferenceMarkerHexadecimal"),e.enter("characterReferenceValue"),i=6,o=Su,p):(e.enter("characterReferenceValue"),i=7,o=Wn,p(h))}function p(h){if(h===59&&a){let m=e.exit("characterReferenceValue");return o===Me&&!sn(n.sliceSerialize(m))?r(h):(e.enter("characterReferenceMarker"),e.consume(h),e.exit("characterReferenceMarker"),e.exit("characterReference"),t)}return o(h)&&a++<i?(e.consume(h),p):r(h)}}var Vn={partial:!0,tokenize:zm};function zm(e,t,r){let n=this;return a;function a(o){return o===null?r(o):(e.enter("lineEnding"),e.consume(o),e.exit("lineEnding"),i)}function i(o){return n.parser.lazy[n.now().line]?r(o):t(o)}}var Xa={concrete:!0,name:"codeFenced",tokenize:Pm};function Pm(e,t,r){let n=this,a={partial:!0,tokenize:G},i=0,o=0,l;return s;function s(L){return u(L)}function u(L){let K=n.events[n.events.length-1];return i=K&&K[1].type==="linePrefix"?K[2].sliceSerialize(K[1],!0).length:0,l=L,e.enter("codeFenced"),e.enter("codeFencedFence"),e.enter("codeFencedFenceSequence"),p(L)}function p(L){return L===l?(o++,e.consume(L),p):o<3?r(L):(e.exit("codeFencedFenceSequence"),ae(L)?ne(e,h,"whitespace")(L):h(L))}function h(L){return L===null||$(L)?(e.exit("codeFencedFence"),n.interrupt?t(L):e.check(Vn,S,Q)(L)):(e.enter("codeFencedFenceInfo"),e.enter("chunkString",{contentType:"string"}),m(L))}function m(L){return L===null||$(L)?(e.exit("chunkString"),e.exit("codeFencedFenceInfo"),h(L)):ae(L)?(e.exit("chunkString"),e.exit("codeFencedFenceInfo"),ne(e,g,"whitespace")(L)):L===96&&L===l?r(L):(e.consume(L),m)}function g(L){return L===null||$(L)?h(L):(e.enter("codeFencedFenceMeta"),e.enter("chunkString",{contentType:"string"}),y(L))}function y(L){return L===null||$(L)?(e.exit("chunkString"),e.exit("codeFencedFenceMeta"),h(L)):L===96&&L===l?r(L):(e.consume(L),y)}function S(L){return e.attempt(a,Q,_)(L)}function _(L){return e.enter("lineEnding"),e.consume(L),e.exit("lineEnding"),A}function A(L){return i>0&&ae(L)?ne(e,D,"linePrefix",i+1)(L):D(L)}function D(L){return L===null||$(L)?e.check(Vn,S,Q)(L):(e.enter("codeFlowValue"),z(L))}function z(L){return L===null||$(L)?(e.exit("codeFlowValue"),D(L)):(e.consume(L),z)}function Q(L){return e.exit("codeFenced"),t(L)}function G(L,K,re){let ee=0;return O;function O(le){return L.enter("lineEnding"),L.consume(le),L.exit("lineEnding"),he}function he(le){return L.enter("codeFencedFence"),ae(le)?ne(L,oe,"linePrefix",n.parser.constructs.disable.null.includes("codeIndented")?void 0:4)(le):oe(le)}function oe(le){return le===l?(L.enter("codeFencedFenceSequence"),te(le)):re(le)}function te(le){return le===l?(ee++,L.consume(le),te):ee>=o?(L.exit("codeFencedFenceSequence"),ae(le)?ne(L,ce,"whitespace")(le):ce(le)):re(le)}function ce(le){return le===null||$(le)?(L.exit("codeFencedFence"),K(le)):re(le)}}}var Gn={name:"codeIndented",tokenize:Fm},Bm={partial:!0,tokenize:Hm};function Fm(e,t,r){return n;function n(l){return e.enter("codeIndented"),Z0(e,a,r,"linePrefix",4,4)(l)}function a(l){return l===null?o(l):$(l)?e.attempt(Bm,a,o)(l):(e.enter("codeFlowValue"),i(l))}function i(l){return l===null||$(l)?(e.exit("codeFlowValue"),a(l)):(e.consume(l),i)}function o(l){return e.exit("codeIndented"),t(l)}}function Hm(e,t,r){let n=this;return a;function a(o){return n.parser.lazy[n.now().line]?r(o):$(o)?(e.enter("lineEnding"),e.consume(o),e.exit("lineEnding"),a):Z0(e,t,i,"linePrefix",4,4)(o)}function i(o){return $(o)?a(o):r(o)}}var el={name:"codeText",previous:qm,resolve:Um,tokenize:Wm};function Um(e){let t=e.length-4,r=3,n,a;if((e[r][1].type==="lineEnding"||e[r][1].type==="space")&&(e[t][1].type==="lineEnding"||e[t][1].type==="space")){for(n=r;++n<t;)if(e[n][1].type==="codeTextData"){e[r][1].type="codeTextPadding",e[t][1].type="codeTextPadding",r+=2,t-=2;break}}for(n=r-1,t++;++n<=t;)a===void 0?n!==t&&e[n][1].type!=="lineEnding"&&(a=n):(n===t||e[n][1].type==="lineEnding")&&(e[a][1].type="codeTextData",n!==a+2&&(e[a][1].end=e[n-1][1].end,e.splice(a+2,n-a-2),t-=n-a-2,n=a+2),a=void 0);return e}function qm(e){return e!==96||this.events[this.events.length-1][1].type==="characterEscape"}function Wm(e,t,r){let n=this,a=0,i,o;return l;function l(m){return e.enter("codeText"),e.enter("codeTextSequence"),s(m)}function s(m){return m===96?(e.consume(m),a++,s):(e.exit("codeTextSequence"),u(m))}function u(m){return m===null?r(m):m===32?(e.enter("space"),e.consume(m),e.exit("space"),u):m===96?(o=e.enter("codeTextSequence"),i=0,h(m)):$(m)?(e.enter("lineEnding"),e.consume(m),e.exit("lineEnding"),u):(e.enter("codeTextData"),p(m))}function p(m){return m===null||m===32||m===96||$(m)?(e.exit("codeTextData"),u(m)):(e.consume(m),p)}function h(m){return m===96?(e.consume(m),i++,h):i===a?(e.exit("codeTextSequence"),e.exit("codeText"),t(m)):(o.type="codeTextData",p(m))}}var Qa=class{constructor(t){this.left=t?[...t]:[],this.right=[]}get(t){if(t<0||t>=this.left.length+this.right.length)throw new RangeError("Cannot access index `"+t+"` in a splice buffer of size `"+(this.left.length+this.right.length)+"`");return t<this.left.length?this.left[t]:this.right[this.right.length-t+this.left.length-1]}get length(){return this.left.length+this.right.length}shift(){return this.setCursor(0),this.right.pop()}slice(t,r){let n=r==null?Number.POSITIVE_INFINITY:r;return n<this.left.length?this.left.slice(t,n):t>this.left.length?this.right.slice(this.right.length-n+this.left.length,this.right.length-t+this.left.length).reverse():this.left.slice(t).concat(this.right.slice(this.right.length-n+this.left.length).reverse())}splice(t,r,n){let a=r||0;this.setCursor(Math.trunc(t));let i=this.right.splice(this.right.length-a,Number.POSITIVE_INFINITY);return n&&jn(this.left,n),i.reverse()}pop(){return this.setCursor(Number.POSITIVE_INFINITY),this.left.pop()}push(t){this.setCursor(Number.POSITIVE_INFINITY),this.left.push(t)}pushMany(t){this.setCursor(Number.POSITIVE_INFINITY),jn(this.left,t)}unshift(t){this.setCursor(0),this.right.push(t)}unshiftMany(t){this.setCursor(0),jn(this.right,t.reverse())}setCursor(t){if(!(t===this.left.length||t>this.left.length&&this.right.length===0||t<0&&this.left.length===0))if(t<this.left.length){let r=this.left.splice(t,Number.POSITIVE_INFINITY);jn(this.right,r.reverse())}else{let r=this.right.splice(this.left.length+this.right.length-t,Number.POSITIVE_INFINITY);jn(this.left,r.reverse())}}};function jn(e,t){let r=0;if(t.length<1e4)e.push(...t);else for(;r<t.length;)e.push(...t.slice(r,r+1e4)),r+=1e4}function $a(e){let t={},r=-1,n,a,i,o,l,s,u,p=new Qa(e);for(;++r<p.length;){for(;r in t;)r=t[r];if(n=p.get(r),r&&n[1].type==="chunkFlow"&&p.get(r-1)[1].type==="listItemPrefix"&&(s=n[1]._tokenizer.events,i=0,i<s.length&&s[i][1].type==="lineEndingBlank"&&(i+=2),i<s.length&&s[i][1].type==="content"))for(;++i<s.length&&s[i][1].type!=="content";)s[i][1].type==="chunkText"&&(s[i][1]._isInFirstContentOfListItem=!0,i++);if(n[0]==="enter")n[1].contentType&&(Object.assign(t,Ym(p,r)),r=t[r],u=!0);else if(n[1]._container){for(i=r,a=void 0;i--;)if(o=p.get(i),o[1].type==="lineEnding"||o[1].type==="lineEndingBlank")o[0]==="enter"&&(a&&(p.get(a)[1].type="lineEndingBlank"),o[1].type="lineEnding",a=i);else if(!(o[1].type==="linePrefix"||o[1].type==="listItemIndent"))break;a&&(n[1].end={...p.get(a)[1].start},l=p.slice(a,r),l.unshift(n),p.splice(a,r-a+1,l))}}return Ge(e,0,Number.POSITIVE_INFINITY,p.slice(0)),!u}function Ym(e,t){let r=e.get(t)[1],n=e.get(t)[2],a=t-1,i=[],o=r._tokenizer;o||(o=n.parser[r.contentType](r.start),r._contentTypeTextTrailing&&(o._contentTypeTextTrailing=!0));let l=o.events,s=[],u={},p,h,m=-1,g=r,y=0,S=0,_=[S];for(;g;){for(;e.get(++a)[1]!==g;);i.push(a),g._tokenizer||(p=n.sliceStream(g),g.next||p.push(null),h&&o.defineSkip(g.start),g._isInFirstContentOfListItem&&(o._gfmTasklistFirstContentOfListItem=!0),o.write(p),g._isInFirstContentOfListItem&&(o._gfmTasklistFirstContentOfListItem=void 0)),h=g,g=g.next}for(g=r;++m<l.length;)l[m][0]==="exit"&&l[m-1][0]==="enter"&&l[m][1].type===l[m-1][1].type&&l[m][1].start.line!==l[m][1].end.line&&(S=m+1,_.push(S),g._tokenizer=void 0,g.previous=void 0,g=g.next);for(o.events=[],g?(g._tokenizer=void 0,g.previous=void 0):_.pop(),m=_.length;m--;){let A=l.slice(_[m],_[m+1]),D=i.pop();s.push([D,D+A.length-1]),e.splice(D,2,A)}for(s.reverse(),m=-1;++m<s.length;)u[y+s[m][0]]=y+s[m][1],y+=s[m][1]-s[m][0]-1;return u}var tl={resolve:Gm,tokenize:jm},Vm={partial:!0,tokenize:Xm};function Gm(e){return $a(e),e}function jm(e,t){let r;return n;function n(l){return e.enter("content"),r=e.enter("chunkContent",{contentType:"content"}),a(l)}function a(l){return l===null?i(l):$(l)?e.check(Vm,o,i)(l):(e.consume(l),a)}function i(l){return e.exit("chunkContent"),e.exit("content"),t(l)}function o(l){return e.consume(l),e.exit("chunkContent"),r.next=e.enter("chunkContent",{contentType:"content",previous:r}),r=r.next,a}}function Xm(e,t,r){let n=this;return a;function a(o){return e.exit("chunkContent"),e.enter("lineEnding"),e.consume(o),e.exit("lineEnding"),ne(e,i,"linePrefix")}function i(o){if(o===null||$(o))return r(o);let l=n.events[n.events.length-1];return!n.parser.constructs.disable.null.includes("codeIndented")&&l&&l[1].type==="linePrefix"&&l[2].sliceSerialize(l[1],!0).length>=4?t(o):e.interrupt(n.parser.constructs.flow,r,t)(o)}}function Ka(e,t,r,n,a,i,o,l,s){let u=s||Number.POSITIVE_INFINITY,p=0;return h;function h(A){return A===60?(e.enter(n),e.enter(a),e.enter(i),e.consume(A),e.exit(i),m):A===null||A===32||A===41||Rr(A)?r(A):(e.enter(n),e.enter(o),e.enter(l),e.enter("chunkString",{contentType:"string"}),S(A))}function m(A){return A===62?(e.enter(i),e.consume(A),e.exit(i),e.exit(a),e.exit(n),t):(e.enter(l),e.enter("chunkString",{contentType:"string"}),g(A))}function g(A){return A===62?(e.exit("chunkString"),e.exit(l),m(A)):A===null||A===60||$(A)?r(A):(e.consume(A),A===92?y:g)}function y(A){return A===60||A===62||A===92?(e.consume(A),g):g(A)}function S(A){return!p&&(A===null||A===41||ge(A))?(e.exit("chunkString"),e.exit(l),e.exit(o),e.exit(n),t(A)):p<u&&A===40?(e.consume(A),p++,S):A===41?(e.consume(A),p--,S):A===null||A===32||A===40||Rr(A)?r(A):(e.consume(A),A===92?_:S)}function _(A){return A===40||A===41||A===92?(e.consume(A),S):S(A)}}function Za(e,t,r,n,a,i){let o=this,l=0,s;return u;function u(g){return e.enter(n),e.enter(a),e.consume(g),e.exit(a),e.enter(i),p}function p(g){return l>999||g===null||g===91||g===93&&!s||g===94&&!l&&"_hiddenFootnoteSupport"in o.parser.constructs?r(g):g===93?(e.exit(i),e.enter(a),e.consume(g),e.exit(a),e.exit(n),t):$(g)?(e.enter("lineEnding"),e.consume(g),e.exit("lineEnding"),p):(e.enter("chunkString",{contentType:"string"}),h(g))}function h(g){return g===null||g===91||g===93||$(g)||l++>999?(e.exit("chunkString"),p(g)):(e.consume(g),s||(s=!ae(g)),g===92?m:h)}function m(g){return g===91||g===92||g===93?(e.consume(g),l++,h):h(g)}}function Ja(e,t,r,n,a,i){let o;return l;function l(m){return m===34||m===39||m===40?(e.enter(n),e.enter(a),e.consume(m),e.exit(a),o=m===40?41:m,s):r(m)}function s(m){return m===o?(e.enter(a),e.consume(m),e.exit(a),e.exit(n),t):(e.enter(i),u(m))}function u(m){return m===o?(e.exit(i),s(o)):m===null?r(m):$(m)?(e.enter("lineEnding"),e.consume(m),e.exit("lineEnding"),ne(e,u,"linePrefix")):(e.enter("chunkString",{contentType:"string"}),p(m))}function p(m){return m===o||m===null||$(m)?(e.exit("chunkString"),u(m)):(e.consume(m),m===92?h:p)}function h(m){return m===o||m===92?(e.consume(m),p):p(m)}}function Pr(e,t){let r;return n;function n(a){return $(a)?(e.enter("lineEnding"),e.consume(a),e.exit("lineEnding"),r=!0,n):ae(a)?ne(e,n,r?"linePrefix":"lineSuffix")(a):t(a)}}var rl={name:"definition",tokenize:$m},Qm={partial:!0,tokenize:Km};function $m(e,t,r){let n=this,a;return i;function i(g){return e.enter("definition"),o(g)}function o(g){return Za.call(n,e,l,r,"definitionLabel","definitionLabelMarker","definitionLabelString")(g)}function l(g){return a=$e(n.sliceSerialize(n.events[n.events.length-1][1]).slice(1,-1)),g===58?(e.enter("definitionMarker"),e.consume(g),e.exit("definitionMarker"),s):r(g)}function s(g){return ge(g)?Pr(e,u)(g):u(g)}function u(g){return Ka(e,p,r,"definitionDestination","definitionDestinationLiteral","definitionDestinationLiteralMarker","definitionDestinationRaw","definitionDestinationString")(g)}function p(g){return e.attempt(Qm,h,h)(g)}function h(g){return ae(g)?ne(e,m,"whitespace")(g):m(g)}function m(g){return g===null||$(g)?(e.exit("definition"),n.parser.defined.push(a),t(g)):r(g)}}function Km(e,t,r){return n;function n(l){return ge(l)?Pr(e,a)(l):r(l)}function a(l){return Ja(e,i,r,"definitionTitle","definitionTitleMarker","definitionTitleString")(l)}function i(l){return ae(l)?ne(e,o,"whitespace")(l):o(l)}function o(l){return l===null||$(l)?t(l):r(l)}}var nl={name:"hardBreakEscape",tokenize:Zm};function Zm(e,t,r){return n;function n(i){return e.enter("hardBreakEscape"),e.consume(i),a}function a(i){return $(i)?(e.exit("hardBreakEscape"),t(i)):r(i)}}var al={name:"headingAtx",resolve:Jm,tokenize:eg};function Jm(e,t){let r=e.length-2,n=3;if(e[n][1].type==="whitespace"&&(n+=2),r-2>n&&e[r][1].type==="whitespace"&&(r-=2),e[r][1].type==="atxHeadingSequence"&&(n===r-1||r-4>n&&e[r-2][1].type==="whitespace")&&(r-=n+1===r?2:4),r>n){let a={type:"atxHeadingText",start:e[n][1].start,end:e[r][1].end},i={type:"chunkText",start:e[n][1].start,end:e[r][1].end,contentType:"text"};Ge(e,n,r-n+1,[["enter",a,t],["enter",i,t],["exit",i,t],["exit",a,t]])}return e}function eg(e,t,r){let n=0;return a;function a(p){return e.enter("atxHeading"),i(p)}function i(p){return e.enter("atxHeadingSequence"),o(p)}function o(p){return p===35&&n++<6?(e.consume(p),o):p===null||ge(p)?(e.exit("atxHeadingSequence"),l(p)):r(p)}function l(p){return p===35?(e.enter("atxHeadingSequence"),s(p)):p===null||$(p)?(e.exit("atxHeading"),t(p)):ae(p)?ne(e,l,"whitespace")(p):(e.enter("atxHeadingText"),u(p))}function s(p){return p===35?(e.consume(p),s):(e.exit("atxHeadingSequence"),l(p))}function u(p){return p===null||p===35||ge(p)?(e.exit("atxHeadingText"),l(p)):(e.consume(p),u)}}var Mu=["address","article","aside","base","basefont","blockquote","body","caption","center","col","colgroup","dd","details","dialog","dir","div","dl","dt","fieldset","figcaption","figure","footer","form","frame","frameset","h1","h2","h3","h4","h5","h6","head","header","hr","html","iframe","legend","li","link","main","menu","menuitem","nav","noframes","ol","optgroup","option","p","param","search","section","summary","table","tbody","td","tfoot","th","thead","title","tr","track","ul"],il=["pre","script","style","textarea"];var ol={concrete:!0,name:"htmlFlow",resolveTo:rg,tokenize:ng},tg={partial:!0,tokenize:ag};function rg(e){let t=e.length;for(;t--&&!(e[t][0]==="enter"&&e[t][1].type==="htmlFlow"););return t>1&&e[t-2][1].type==="linePrefix"&&(e[t][1].start=e[t-2][1].start,e[t+1][1].start=e[t-2][1].start,e.splice(t-2,2)),e}function ng(e,t,r){let n=this,a,i,o,l,s;return u;function u(I){return p(I)}function p(I){return e.enter("htmlFlow"),e.enter("htmlFlowData"),e.consume(I),h}function h(I){return I===33?(e.consume(I),m):I===47?(e.consume(I),i=!0,S):I===63?(e.consume(I),a=3,n.interrupt?t:C):He(I)?(e.consume(I),o=String.fromCharCode(I),_):r(I)}function m(I){return I===45?(e.consume(I),a=2,g):I===91?(e.consume(I),a=5,l=0,y):He(I)?(e.consume(I),a=4,n.interrupt?t:C):r(I)}function g(I){return I===45?(e.consume(I),n.interrupt?t:C):r(I)}function y(I){let Ye="CDATA[";return I===Ye.charCodeAt(l++)?(e.consume(I),l===Ye.length?n.interrupt?t:oe:y):r(I)}function S(I){return He(I)?(e.consume(I),o=String.fromCharCode(I),_):r(I)}function _(I){if(I===null||I===47||I===62||ge(I)){let Ye=I===47,Kt=o.toLowerCase();return!Ye&&!i&&il.includes(Kt)?(a=1,n.interrupt?t(I):oe(I)):Mu.includes(o.toLowerCase())?(a=6,Ye?(e.consume(I),A):n.interrupt?t(I):oe(I)):(a=7,n.interrupt&&!n.parser.lazy[n.now().line]?r(I):i?D(I):z(I))}return I===45||Me(I)?(e.consume(I),o+=String.fromCharCode(I),_):r(I)}function A(I){return I===62?(e.consume(I),n.interrupt?t:oe):r(I)}function D(I){return ae(I)?(e.consume(I),D):O(I)}function z(I){return I===47?(e.consume(I),O):I===58||I===95||He(I)?(e.consume(I),Q):ae(I)?(e.consume(I),z):O(I)}function Q(I){return I===45||I===46||I===58||I===95||Me(I)?(e.consume(I),Q):G(I)}function G(I){return I===61?(e.consume(I),L):ae(I)?(e.consume(I),G):z(I)}function L(I){return I===null||I===60||I===61||I===62||I===96?r(I):I===34||I===39?(e.consume(I),s=I,K):ae(I)?(e.consume(I),L):re(I)}function K(I){return I===s?(e.consume(I),s=null,ee):I===null||$(I)?r(I):(e.consume(I),K)}function re(I){return I===null||I===34||I===39||I===47||I===60||I===61||I===62||I===96||ge(I)?G(I):(e.consume(I),re)}function ee(I){return I===47||I===62||ae(I)?z(I):r(I)}function O(I){return I===62?(e.consume(I),he):r(I)}function he(I){return I===null||$(I)?oe(I):ae(I)?(e.consume(I),he):r(I)}function oe(I){return I===45&&a===2?(e.consume(I),be):I===60&&a===1?(e.consume(I),ke):I===62&&a===4?(e.consume(I),Re):I===63&&a===3?(e.consume(I),C):I===93&&a===5?(e.consume(I),pt):$(I)&&(a===6||a===7)?(e.exit("htmlFlowData"),e.check(tg,nt,te)(I)):I===null||$(I)?(e.exit("htmlFlowData"),te(I)):(e.consume(I),oe)}function te(I){return e.check(Vn,ce,nt)(I)}function ce(I){return e.enter("lineEnding"),e.consume(I),e.exit("lineEnding"),le}function le(I){return I===null||$(I)?te(I):(e.enter("htmlFlowData"),oe(I))}function be(I){return I===45?(e.consume(I),C):oe(I)}function ke(I){return I===47?(e.consume(I),o="",We):oe(I)}function We(I){if(I===62){let Ye=o.toLowerCase();return il.includes(Ye)?(e.consume(I),Re):oe(I)}return He(I)&&o.length<8?(e.consume(I),o+=String.fromCharCode(I),We):oe(I)}function pt(I){return I===93?(e.consume(I),C):oe(I)}function C(I){return I===62?(e.consume(I),Re):I===45&&a===2?(e.consume(I),C):oe(I)}function Re(I){return I===null||$(I)?(e.exit("htmlFlowData"),nt(I)):(e.consume(I),Re)}function nt(I){return e.exit("htmlFlow"),t(I)}}function ag(e,t,r){return n;function n(a){return e.enter("lineEnding"),e.consume(a),e.exit("lineEnding"),e.attempt(Bt,t,r)}}var ll={name:"htmlText",tokenize:ig};function ig(e,t,r){let n=this,a,i,o;return l;function l(C){return e.enter("htmlText"),e.enter("htmlTextData"),e.consume(C),s}function s(C){return C===33?(e.consume(C),u):C===47?(e.consume(C),G):C===63?(e.consume(C),z):He(C)?(e.consume(C),re):r(C)}function u(C){return C===45?(e.consume(C),p):C===91?(e.consume(C),i=0,y):He(C)?(e.consume(C),D):r(C)}function p(C){return C===45?(e.consume(C),g):r(C)}function h(C){return C===null?r(C):C===45?(e.consume(C),m):$(C)?(o=h,ke(C)):(e.consume(C),h)}function m(C){return C===45?(e.consume(C),g):h(C)}function g(C){return C===62?be(C):C===45?m(C):h(C)}function y(C){let Re="CDATA[";return C===Re.charCodeAt(i++)?(e.consume(C),i===Re.length?S:y):r(C)}function S(C){return C===null?r(C):C===93?(e.consume(C),_):$(C)?(o=S,ke(C)):(e.consume(C),S)}function _(C){return C===93?(e.consume(C),A):S(C)}function A(C){return C===62?be(C):C===93?(e.consume(C),A):S(C)}function D(C){return C===null||C===62?be(C):$(C)?(o=D,ke(C)):(e.consume(C),D)}function z(C){return C===null?r(C):C===63?(e.consume(C),Q):$(C)?(o=z,ke(C)):(e.consume(C),z)}function Q(C){return C===62?be(C):z(C)}function G(C){return He(C)?(e.consume(C),L):r(C)}function L(C){return C===45||Me(C)?(e.consume(C),L):K(C)}function K(C){return $(C)?(o=K,ke(C)):ae(C)?(e.consume(C),K):be(C)}function re(C){return C===45||Me(C)?(e.consume(C),re):C===47||C===62||ge(C)?ee(C):r(C)}function ee(C){return C===47?(e.consume(C),be):C===58||C===95||He(C)?(e.consume(C),O):$(C)?(o=ee,ke(C)):ae(C)?(e.consume(C),ee):be(C)}function O(C){return C===45||C===46||C===58||C===95||Me(C)?(e.consume(C),O):he(C)}function he(C){return C===61?(e.consume(C),oe):$(C)?(o=he,ke(C)):ae(C)?(e.consume(C),he):ee(C)}function oe(C){return C===null||C===60||C===61||C===62||C===96?r(C):C===34||C===39?(e.consume(C),a=C,te):$(C)?(o=oe,ke(C)):ae(C)?(e.consume(C),oe):(e.consume(C),ce)}function te(C){return C===a?(e.consume(C),a=void 0,le):C===null?r(C):$(C)?(o=te,ke(C)):(e.consume(C),te)}function ce(C){return C===null||C===34||C===39||C===60||C===61||C===96?r(C):C===47||C===62||ge(C)?ee(C):(e.consume(C),ce)}function le(C){return C===47||C===62||ge(C)?ee(C):r(C)}function be(C){return C===62?(e.consume(C),e.exit("htmlTextData"),e.exit("htmlText"),t):r(C)}function ke(C){return e.exit("htmlTextData"),e.enter("lineEnding"),e.consume(C),e.exit("lineEnding"),We}function We(C){return ae(C)?ne(e,pt,"linePrefix",n.parser.constructs.disable.null.includes("codeIndented")?void 0:4)(C):pt(C)}function pt(C){return e.enter("htmlTextData"),o(C)}}var Br={name:"labelEnd",resolveAll:cg,resolveTo:ug,tokenize:pg},og={tokenize:dg},lg={tokenize:hg},sg={tokenize:fg};function cg(e){let t=-1,r=[];for(;++t<e.length;){let n=e[t][1];if(r.push(e[t]),n.type==="labelImage"||n.type==="labelLink"||n.type==="labelEnd"){let a=n.type==="labelImage"?4:2;n.type="data",t+=a}}return e.length!==r.length&&Ge(e,0,e.length,r),e}function ug(e,t){let r=e.length,n=0,a,i,o;for(;r--;){let p=e[r][1];if(a){if(p.type==="link"||p.type==="labelLink"&&p._inactive)break;e[r][0]==="enter"&&p.type==="labelLink"&&(p._inactive=!0)}else if(i){if(e[r][0]==="enter"&&(p.type==="labelImage"||p.type==="labelLink")&&!p._balanced&&(a=r,p.type!=="labelLink")){n=2;break}}else p.type==="labelEnd"&&(i=r)}let l={type:e[a][1].type==="labelLink"?"link":"image",start:{...e[a][1].start},end:{...e[e.length-1][1].end}},s={type:"label",start:{...e[a][1].start},end:{...e[i][1].end}},u={type:"labelText",start:{...e[a+n+2][1].end},end:{...e[i-2][1].start}};return o=[["enter",l,t],["enter",s,t]],o=at(o,e.slice(a+1,a+n+3)),o=at(o,[["enter",u,t]]),o=at(o,yr(t.parser.constructs.insideSpan.null,e.slice(a+n+4,i-3),t)),o=at(o,[["exit",u,t],e[i-2],e[i-1],["exit",s,t]]),o=at(o,e.slice(i+1)),o=at(o,[["exit",l,t]]),Ge(e,a,e.length,o),e}function pg(e,t,r){let n=this,a=n._labelStarts,i,o;if(a){for(;a.length>0&&a[a.length-1]._balanced;)a.pop();i=a[a.length-1]}return l;function l(m){return i?i._inactive?h(m):(o=n.parser.defined.includes($e(n.sliceSerialize({start:i.end,end:n.now()}))),e.enter("labelEnd"),e.enter("labelMarker"),e.consume(m),e.exit("labelMarker"),e.exit("labelEnd"),s):r(m)}function s(m){return m===40?e.attempt(og,p,o?p:h)(m):m===91?e.attempt(lg,p,o?u:h)(m):o?p(m):h(m)}function u(m){return e.attempt(sg,p,h)(m)}function p(m){return a.pop(),t(m)}function h(m){return i._balanced=!0,r(m)}}function dg(e,t,r){return n;function n(h){return e.enter("resource"),e.enter("resourceMarker"),e.consume(h),e.exit("resourceMarker"),a}function a(h){return ge(h)?Pr(e,i)(h):i(h)}function i(h){return h===41?p(h):Ka(e,o,l,"resourceDestination","resourceDestinationLiteral","resourceDestinationLiteralMarker","resourceDestinationRaw","resourceDestinationString",32)(h)}function o(h){return ge(h)?Pr(e,s)(h):p(h)}function l(h){return r(h)}function s(h){return h===34||h===39||h===40?Ja(e,u,r,"resourceTitle","resourceTitleMarker","resourceTitleString")(h):p(h)}function u(h){return ge(h)?Pr(e,p)(h):p(h)}function p(h){return h===41?(e.enter("resourceMarker"),e.consume(h),e.exit("resourceMarker"),e.exit("resource"),t):r(h)}}function hg(e,t,r){let n=this;return a;function a(l){return Za.call(n,e,i,o,"reference","referenceMarker","referenceString")(l)}function i(l){return n.parser.defined.includes($e(n.sliceSerialize(n.events[n.events.length-1][1]).slice(1,-1)))?t(l):r(l)}function o(l){return r(l)}}function fg(e,t,r){return n;function n(i){return e.enter("reference"),e.enter("referenceMarker"),e.consume(i),e.exit("referenceMarker"),a}function a(i){return i===93?(e.enter("referenceMarker"),e.consume(i),e.exit("referenceMarker"),e.exit("reference"),t):r(i)}}var sl={name:"labelStartImage",resolveAll:Br.resolveAll,tokenize:mg};function mg(e,t,r){let n=this,a;return i;function i(s){return e.enter("labelImage"),e.enter("labelImageMarker"),e.consume(s),e.exit("labelImageMarker"),o}function o(s){return s===91?(e.enter("labelMarker"),e.consume(s),e.exit("labelMarker"),a=e.exit("labelImage"),l):r(s)}function l(s){return s===94&&"_hiddenFootnoteSupport"in n.parser.constructs?r(s):(n._labelStarts=n._labelStarts||[],n._labelStarts.push(a),t(s))}}var cl={name:"labelStartLink",resolveAll:Br.resolveAll,tokenize:gg};function gg(e,t,r){let n=this,a;return i;function i(l){return e.enter("labelLink"),e.enter("labelMarker"),e.consume(l),e.exit("labelMarker"),a=e.exit("labelLink"),o}function o(l){return l===94&&"_hiddenFootnoteSupport"in n.parser.constructs?r(l):(n._labelStarts=n._labelStarts||[],n._labelStarts.push(a),t(l))}}var Xn={name:"lineEnding",tokenize:xg};function xg(e,t){return r;function r(n){return e.enter("lineEnding"),e.consume(n),e.exit("lineEnding"),ne(e,t,"linePrefix")}}var Fr={name:"thematicBreak",tokenize:bg};function bg(e,t,r){let n=0,a;return i;function i(u){return e.enter("thematicBreak"),o(u)}function o(u){return a=u,l(u)}function l(u){return u===a?(e.enter("thematicBreakSequence"),s(u)):n>=3&&(u===null||$(u))?(e.exit("thematicBreak"),t(u)):r(u)}function s(u){return u===a?(e.consume(u),n++,s):(e.exit("thematicBreakSequence"),ae(u)?ne(e,l,"whitespace")(u):l(u))}}var Ke={continuation:{tokenize:Eg},exit:vg,name:"list",tokenize:Tg},wg={partial:!0,tokenize:Sg},yg={partial:!0,tokenize:kg};function Tg(e,t,r){let n=this,a=n.events[n.events.length-1],i=a&&a[1].type==="linePrefix"?a[2].sliceSerialize(a[1],!0).length:0,o=0;return l;function l(g){let y=n.containerState.type||(g===42||g===43||g===45?"listUnordered":"listOrdered");if(y==="listUnordered"?!n.containerState.marker||g===n.containerState.marker:Wn(g)){if(n.containerState.type||(n.containerState.type=y,e.enter(y,{_container:!0})),y==="listUnordered")return e.enter("listItemPrefix"),g===42||g===45?e.check(Fr,r,u)(g):u(g);if(!n.interrupt||g===49)return e.enter("listItemPrefix"),e.enter("listItemValue"),s(g)}return r(g)}function s(g){return Wn(g)&&++o<10?(e.consume(g),s):(!n.interrupt||o<2)&&(n.containerState.marker?g===n.containerState.marker:g===41||g===46)?(e.exit("listItemValue"),u(g)):r(g)}function u(g){return e.enter("listItemMarker"),e.consume(g),e.exit("listItemMarker"),n.containerState.marker=n.containerState.marker||g,e.check(Bt,n.interrupt?r:p,e.attempt(wg,m,h))}function p(g){return n.containerState.initialBlankLine=!0,i++,m(g)}function h(g){return ae(g)?(e.enter("listItemPrefixWhitespace"),e.consume(g),e.exit("listItemPrefixWhitespace"),m):r(g)}function m(g){return n.containerState.size=i+n.sliceSerialize(e.exit("listItemPrefix"),!0).length,t(g)}}function Eg(e,t,r){let n=this;return n.containerState._closeFlow=void 0,e.check(Bt,a,i);function a(l){return n.containerState.furtherBlankLines=n.containerState.furtherBlankLines||n.containerState.initialBlankLine,ne(e,t,"listItemIndent",n.containerState.size+1)(l)}function i(l){return n.containerState.furtherBlankLines||!ae(l)?(n.containerState.furtherBlankLines=void 0,n.containerState.initialBlankLine=void 0,o(l)):(n.containerState.furtherBlankLines=void 0,n.containerState.initialBlankLine=void 0,e.attempt(yg,t,o)(l))}function o(l){return n.containerState._closeFlow=!0,n.interrupt=void 0,ne(e,e.attempt(Ke,t,r),"linePrefix",n.parser.constructs.disable.null.includes("codeIndented")?void 0:4)(l)}}function kg(e,t,r){let n=this;return ne(e,a,"listItemIndent",n.containerState.size+1);function a(i){let o=n.events[n.events.length-1];return o&&o[1].type==="listItemIndent"&&o[2].sliceSerialize(o[1],!0).length===n.containerState.size?t(i):r(i)}}function vg(e){e.exit(this.containerState.type)}function Sg(e,t,r){let n=this;return ne(e,a,"listItemPrefixWhitespace",n.parser.constructs.disable.null.includes("codeIndented")?void 0:4+1);function a(i){let o=n.events[n.events.length-1];return!ae(i)&&o&&o[1].type==="listItemPrefixWhitespace"?t(i):r(i)}}var ei={name:"setextUnderline",resolveTo:Ag,tokenize:Cg};function Ag(e,t){let r=new er,n=e.length,a,i,o;for(;n--;)if(e[n][0]==="enter"){if(e[n][1].type==="content"){a=n;break}e[n][1].type==="paragraph"&&(i=n)}else e[n][1].type==="content"&&r.add(n,1,[]),!o&&e[n][1].type==="definition"&&(o=n);let l={type:"setextHeading",start:{...e[a][1].start},end:{...e[e.length-1][1].end}};return e[i][1].type="setextHeadingText",o?(r.add(i,0,[["enter",l,t]]),r.add(o+1,0,[["exit",e[a][1],t]]),e[a][1].end={...e[o][1].end}):e[a][1]=l,r.add(e.length,0,[["exit",l,t]]),r.consume(e),e}function Cg(e,t,r){let n=this,a;return i;function i(u){let p=n.events.length,h;for(;p--;)if(n.events[p][1].type!=="lineEnding"&&n.events[p][1].type!=="linePrefix"&&n.events[p][1].type!=="content"){h=n.events[p][1].type==="paragraph";break}return!n.parser.lazy[n.now().line]&&(n.interrupt||h)?(e.enter("setextHeadingLine"),a=u,o(u)):r(u)}function o(u){return e.enter("setextHeadingLineSequence"),l(u)}function l(u){return u===a?(e.consume(u),l):(e.exit("setextHeadingLineSequence"),ae(u)?ne(e,s,"lineSuffix")(u):s(u))}function s(u){return u===null||$(u)?(e.exit("setextHeadingLine"),t(u)):r(u)}}var Lu={tokenize:Ig};function Ig(e){let t=this,r=e.attempt(Bt,n,e.attempt(this.parser.constructs.flowInitial,a,ne(e,e.attempt(this.parser.constructs.flow,a,e.attempt(tl,a)),"linePrefix")));return r;function n(i){if(i===null){e.consume(i);return}return e.enter("lineEndingBlank"),e.consume(i),e.exit("lineEndingBlank"),t.currentConstruct=void 0,r}function a(i){if(i===null){e.consume(i);return}return e.enter("lineEnding"),e.consume(i),e.exit("lineEnding"),t.currentConstruct=void 0,r}}var Ou={resolveAll:Bu()},Ru=Pu("string"),zu=Pu("text");function Pu(e){return{resolveAll:Bu(e==="text"?_g:void 0),tokenize:t};function t(r){let n=this,a=this.parser.constructs[e],i=r.attempt(a,o,l);return o;function o(p){return u(p)?i(p):l(p)}function l(p){if(p===null){r.consume(p);return}return r.enter("data"),r.consume(p),s}function s(p){return u(p)?(r.exit("data"),i(p)):(r.consume(p),s)}function u(p){if(p===null)return!0;let h=a[p],m=-1;if(h)for(;++m<h.length;){let g=h[m];if(!g.previous||g.previous.call(n,n.previous))return!0}return!1}}}function Bu(e){return t;function t(r,n){let a=-1,i;for(;++a<=r.length;)i===void 0?r[a]&&r[a][1].type==="data"&&(i=a,a++):(!r[a]||r[a][1].type!=="data")&&(a!==i+2&&(r[i][1].end=r[a-1][1].end,r.splice(i+2,a-i-2),a=i+2),i=void 0);return e?e(r,n):r}}function _g(e,t){let r=new er,n=0;for(;++n<=e.length;)if((n===e.length||e[n][1].type==="lineEnding")&&e[n-1][1].type==="data"){let a=e[n-1][1],i=t.sliceStream(a),o=i.length,l=-1,s=0,u;for(;o--;){let p=i[o];if(typeof p=="string"){for(l=p.length;p.charCodeAt(l-1)===32;)s++,l--;if(l)break;l=-1}else if(p===-2)u=!0,s++;else if(p!==-1){o++;break}}if(t._contentTypeTextTrailing&&n===e.length&&(s=0),s){let p={type:n===e.length||u||s<2?"lineSuffix":"hardBreakTrailing",start:{_bufferIndex:o?l:a.start._bufferIndex+l,_index:a.start._index+o,line:a.end.line,column:a.end.column-s,offset:a.end.offset-s},end:{...a.end}};a.end={...p.start},a.start.offset===a.end.offset?Object.assign(a,p):r.add(n,0,[["enter",p,t],["exit",p,t]])}n++}return r.consume(e),e}var ul={};an(ul,{attentionMarkers:()=>Pg,contentInitial:()=>Dg,disable:()=>Bg,document:()=>Ng,flow:()=>Lg,flowInitial:()=>Mg,insideSpan:()=>zg,string:()=>Og,text:()=>Rg});var Ng={[42]:Ke,[43]:Ke,[45]:Ke,[48]:Ke,[49]:Ke,[50]:Ke,[51]:Ke,[52]:Ke,[53]:Ke,[54]:Ke,[55]:Ke,[56]:Ke,[57]:Ke,[62]:Va},Dg={[91]:rl},Mg={[-2]:Gn,[-1]:Gn,[32]:Gn},Lg={[35]:al,[42]:Fr,[45]:[ei,Fr],[60]:ol,[61]:ei,[95]:Fr,[96]:Xa,[126]:Xa},Og={[38]:ja,[92]:Ga},Rg={[-5]:Xn,[-4]:Xn,[-3]:Xn,[33]:sl,[38]:ja,[42]:Yn,[60]:[J0,ll],[91]:cl,[92]:[nl,Ga],[93]:Br,[95]:Yn,[96]:el},zg={null:[Yn,Ou]},Pg={null:[42,95]},Bg={null:[]};function Fu(e,t,r){let n={_bufferIndex:-1,_index:0,line:r&&r.line||1,column:r&&r.column||1,offset:r&&r.offset||0},a={},i=[],o=[],l=[],s=!0,u={attempt:ee(K),check:ee(re),consume:Q,enter:G,exit:L,interrupt:ee(re,{interrupt:!0})},p={code:null,containerState:{},defineSkip:A,events:[],now:_,parser:e,previous:null,sliceSerialize:y,sliceStream:S,write:g},h=t.tokenize.call(p,u),m;return t.resolveAll&&i.push(t),p;function g(te){return o=at(o,te),D(),o[o.length-1]!==null?[]:(O(t,0),p.events=yr(i,p.events,p),p.events)}function y(te,ce){return Hg(S(te),ce)}function S(te){return Fg(o,te)}function _(){let{_bufferIndex:te,_index:ce,line:le,column:be,offset:ke}=n;return{_bufferIndex:te,_index:ce,line:le,column:be,offset:ke}}function A(te){a[te.line]=te.column,oe()}function D(){for(;n._index<o.length;){let te=o[n._index];if(typeof te=="string"){let ce=n._index;for(n._bufferIndex<0&&(n._bufferIndex=0);n._index===ce&&n._bufferIndex<te.length;)z(te.charCodeAt(n._bufferIndex))}else z(te)}}function z(te){s=void 0,m=te,h=h(te)}function Q(te){$(te)?(n.line++,n.column=1,n.offset+=te===-3?2:1,oe()):te!==-1&&(n.column++,n.offset++),n._bufferIndex<0?n._index++:(n._bufferIndex++,n._bufferIndex===o[n._index].length&&(n._bufferIndex=-1,n._index++)),p.previous=te,s=!0}function G(te,ce){let le=ce||{};return le.type=te,le.start=_(),p.events.push(["enter",le,p]),l.push(le),le}function L(te){let ce=l.pop();return ce.end=_(),p.events.push(["exit",ce,p]),ce}function K(te,ce){O(te,ce.from)}function re(te,ce){ce.restore()}function ee(te,ce){return le;function le(be,ke,We){let pt,C,Re,nt;return Array.isArray(be)?Ye(be):"tokenize"in be?Ye([be]):I(be);function I(Pe){return yt;function yt(Tt){let Zt=Tt!==null&&Pe[Tt],Rt=Tt!==null&&Pe.null,xr=[...Array.isArray(Zt)?Zt:Zt?[Zt]:[],...Array.isArray(Rt)?Rt:Rt?[Rt]:[]];return Ye(xr)(Tt)}}function Ye(Pe){return pt=Pe,C=0,Pe.length===0?We:Kt(Pe[C])}function Kt(Pe){return yt;function yt(Tt){return nt=he(),Re=Pe,Pe.partial||(p.currentConstruct=Pe),Pe.name&&p.parser.constructs.disable.null.includes(Pe.name)?It(Tt):Pe.tokenize.call(ce?Object.assign(Object.create(p),ce):p,u,tn,It)(Tt)}}function tn(Pe){return s=!0,te(Re,nt),ke}function It(Pe){return s=!0,nt.restore(),++C<pt.length?Kt(pt[C]):We}}}function O(te,ce){te.resolveAll&&!i.includes(te)&&i.push(te),te.resolve&&Ge(p.events,ce,p.events.length-ce,te.resolve(p.events.slice(ce),p)),te.resolveTo&&(p.events=te.resolveTo(p.events,p))}function he(){let te=_(),ce=p.previous,le=p.currentConstruct,be=p.events.length,ke=Array.from(l);return{from:be,restore:We};function We(){n=te,p.previous=ce,p.currentConstruct=le,p.events.length=be,l=ke,oe()}}function oe(){n.line in a&&n.column<2&&(n.column=a[n.line],n.offset+=a[n.line]-1)}}function Fg(e,t){let r=t.start._index,n=t.start._bufferIndex,a=t.end._index,i=t.end._bufferIndex,o;if(r===a)o=[e[r].slice(n,i)];else{if(o=e.slice(r,a),n>-1){let l=o[0];typeof l=="string"?o[0]=l.slice(n):o.shift()}i>0&&o.push(e[a].slice(0,i))}return o}function Hg(e,t){let r=-1,n=[],a;for(;++r<e.length;){let i=e[r],o;if(typeof i=="string")o=i;else switch(i){case-5:{o="\r";break}case-4:{o=`
`;break}case-3:{o=`\r
`;break}case-2:{o=t?" ":"	";break}case-1:{if(!t&&a)continue;o=" ";break}default:o=String.fromCharCode(i)}a=i===-2,n.push(o)}return n.join("")}function pl(e){let n={constructs:Wa([ul,...(e||{}).extensions||[]]),content:a(Cu),defined:[],document:a(Nu),flow:a(Lu),lazy:{},string:a(Ru),text:a(zu)};return n;function a(i){return o;function o(l){return Fu(n,i,l)}}}function dl(e){for(;!$a(e););return e}var Hu=/[\0\t\n\r]/g;function hl(){let e=1,t="",r=!0,n;return a;function a(i,o,l){i=t+(typeof i=="string"?i.toString():new TextDecoder(o||void 0).decode(i));let s=[],u=0;for(t="",r&&(i.charCodeAt(0)===65279&&u++,r=void 0);u<i.length;){Hu.lastIndex=u;let p=Hu.exec(i),h=p&&p.index!==void 0?p.index:i.length,m=i.charCodeAt(h);if(!p){t=i.slice(u);break}if(m===10&&u===h&&n)s.push(-3),n=void 0;else switch(n&&(s.push(-5),n=void 0),u<h&&(s.push(i.slice(u,h)),e+=h-u),m){case 0:{s.push(65533),e++;break}case 9:{let g=Math.ceil(e/4)*4;for(s.push(-2);e++<g;)s.push(-1);break}case 10:{s.push(-4),e=1;break}default:n=!0,e=1}u=h+1}return l&&(n&&s.push(-5),t&&s.push(t),s.push(null)),s}}var Ug=/\\([!-/:-@[-`{-~])|&(#(?:\d{1,7}|x[\da-f]{1,6})|[\da-z]{1,31});/gi;function Uu(e){return e.replace(Ug,qg)}function qg(e,t,r){if(t)return t;if(r.charCodeAt(0)===35){let a=r.charCodeAt(1),i=a===120||a===88;return Ya(r.slice(i?2:1),i?16:10)}return sn(r)||e}var Wu={}.hasOwnProperty;function fl(e,t,r){return t&&typeof t=="object"&&(r=t,t=void 0),Wg(r)(dl(pl(r).document().write(hl()(e,t,!0))))}function Wg(e){let t={afterExit:[],beforeEnter:[],transforms:[],canContainEols:["emphasis","fragment","heading","paragraph","strong"],enter:{autolink:o(Lr),autolinkProtocol:O,autolinkEmail:O,atxHeading:o(Aa),blockQuote:o(Zt),characterEscape:O,characterReference:O,codeFenced:o(Rt),codeFencedFenceInfo:l,codeFencedFenceMeta:l,codeIndented:o(Rt,l),codeText:o(xr,l),codeTextData:O,data:O,codeFlowValue:O,definition:o(rn),definitionDestinationString:l,definitionLabelString:l,definitionTitleString:l,emphasis:o(Ho),hardBreakEscape:o(Ca),hardBreakTrailing:o(Ca),htmlFlow:o(Ln,l),htmlFlowData:O,htmlText:o(Ln,l),htmlTextData:O,image:o(Ia),label:l,link:o(Lr),listItem:o(Uo),listItemValue:g,listOrdered:o(_a,m),listUnordered:o(_a),paragraph:o(On),reference:Ye,referenceString:l,resourceDestinationString:l,resourceTitleString:l,setextHeading:o(Aa),strong:o(Na),thematicBreak:o(qo)},exit:{atxHeading:u(),atxHeadingSequence:L,autolink:u(),autolinkEmail:Tt,autolinkProtocol:yt,blockQuote:u(),characterEscapeValue:he,characterReferenceMarkerHexadecimal:tn,characterReferenceMarkerNumeric:tn,characterReferenceValue:It,characterReference:Pe,codeFenced:u(A),codeFencedFence:_,codeFencedFenceInfo:y,codeFencedFenceMeta:S,codeFlowValue:he,codeIndented:u(D),codeText:u(be),codeTextData:he,data:he,definition:u(),definitionDestinationString:G,definitionLabelString:z,definitionTitleString:Q,emphasis:u(),hardBreakEscape:u(te),hardBreakTrailing:u(te),htmlFlow:u(ce),htmlFlowData:he,htmlText:u(le),htmlTextData:he,image:u(We),label:C,labelText:pt,lineEnding:oe,link:u(ke),listItem:u(),listOrdered:u(),listUnordered:u(),paragraph:u(),referenceString:Kt,resourceDestinationString:Re,resourceTitleString:nt,resource:I,setextHeading:u(ee),setextHeadingLineSequence:re,setextHeadingText:K,strong:u(),thematicBreak:u()}};Yu(t,(e||{}).mdastExtensions||[]);let r={};return n;function n(P){let j={type:"root",children:[],position:void 0},se={stack:[j],tokenStack:[],config:t,enter:s,exit:p,buffer:l,resume:h,data:r},me=[],dt=[],Se=-1;for(;++Se<P.length;)if(dt.push(P[Se]),P[Se][1].type==="listOrdered"||P[Se][1].type==="listUnordered")if(P[Se][0]==="enter")me.push(dt.length-1);else{let ht=me.pop();i(dt,ht)}for(P=dt,Se=-1;++Se<P.length;){let ht=t[P[Se][0]];P[Se][0]==="enter"&&t.beforeEnter.length>0&&a(t.beforeEnter,{...se,sliceSerialize:P[Se][2].sliceSerialize},P[Se][1]),Wu.call(ht,P[Se][1].type)&&ht[P[Se][1].type].call({...se,sliceSerialize:P[Se][2].sliceSerialize},P[Se][1]),P[Se][0]==="exit"&&t.afterExit.length>0&&a(t.afterExit,{...se,sliceSerialize:P[Se][2].sliceSerialize},P[Se][1])}if(se.tokenStack.length>0){let ht=se.tokenStack[se.tokenStack.length-1];(ht[1]||qu).call(se,void 0,ht[0])}for(j.position={start:Tr(P.length>0?P[0][1].start:{line:1,column:1,offset:0}),end:Tr(P.length>0?P[P.length-2][1].end:{line:1,column:1,offset:0})},Se=-1;++Se<t.transforms.length;)j=t.transforms[Se](j)||j;return j}function a(P,j,se){let me=-1;for(;++me<P.length;)P[me].call(j,se)}function i(P,j){let se=P.length-1,me=j-1,dt=-1,Se=!1,ht,zt,Rn,zn,Pn=[];for(;++me<=se;){let xt=P[me];switch(xt[1].type){case"listUnordered":case"listOrdered":case"blockQuote":{xt[0]==="enter"?dt++:dt--,zn=void 0;break}case"lineEndingBlank":{xt[0]==="enter"&&(ht&&!zn&&!dt&&!Rn&&(Rn=me),zn=void 0);break}case"linePrefix":case"listItemValue":case"listItemMarker":case"listItemPrefix":case"listItemPrefixWhitespace":break;default:zn=void 0}if(!dt&&xt[0]==="enter"&&xt[1].type==="listItemPrefix"||dt===-1&&xt[0]==="exit"&&(xt[1].type==="listUnordered"||xt[1].type==="listOrdered")){if(ht){let nn=me;for(zt=void 0;nn--;){let Jt=P[nn];if(Jt[1].type==="lineEnding"||Jt[1].type==="lineEndingBlank"){if(Jt[0]==="exit")continue;zt&&(P[zt][1].type="lineEndingBlank",Se=!0),Jt[1].type="lineEnding",zt=nn}else if(!(Jt[1].type==="linePrefix"||Jt[1].type==="blockQuotePrefix"||Jt[1].type==="blockQuotePrefixWhitespace"||Jt[1].type==="blockQuoteMarker"||Jt[1].type==="listItemIndent"))break}Rn&&(!zt||Rn<zt)&&(ht._spread=!0),ht.end=Object.assign({},zt?P[zt][1].start:xt[1].end),Pn.push({at:zt||me,event:["exit",ht,xt[2]]})}if(xt[1].type==="listItemPrefix"){let nn={type:"listItem",_spread:!1,start:Object.assign({},xt[1].start),end:void 0};ht=nn,Pn.push({at:me,event:["enter",nn,xt[2]]}),Rn=void 0,zn=!0}}}let Vc=P.splice(j),Wo=0;for(me=-1;++me<Vc.length;){for(;Wo<Pn.length&&Pn[Wo].at===j+me;)P.push(Pn[Wo++].event);P.push(Vc[me])}P[j][1]._spread=Se}function o(P,j){return se;function se(me){s.call(this,P(me),me),j&&j.call(this,me)}}function l(){this.stack.push({type:"fragment",children:[]})}function s(P,j,se){this.stack[this.stack.length-1].children.push(P),this.stack.push(P),this.tokenStack.push([j,se||void 0]),P.position={start:Tr(j.start),end:void 0}}function u(P){return j;function j(se){P&&P.call(this,se),p.call(this,se)}}function p(P,j){let se=this.stack.pop(),me=this.tokenStack.pop();if(!me)throw new Error("Cannot close `"+P.type+"` ("+br({start:P.start,end:P.end})+"): it\u2019s not open");me[0].type!==P.type&&(j?j.call(this,P,me[0]):(me[1]||qu).call(this,P,me[0])),se.position.end=Tr(P.end)}function h(){return Or(this.stack.pop())}function m(){this.data.expectingFirstListItemValue=!0}function g(P){if(this.data.expectingFirstListItemValue){let j=this.stack[this.stack.length-2];j.start=Number.parseInt(this.sliceSerialize(P),10),this.data.expectingFirstListItemValue=void 0}}function y(){let P=this.resume(),j=this.stack[this.stack.length-1];j.lang=P}function S(){let P=this.resume(),j=this.stack[this.stack.length-1];j.meta=P}function _(){this.data.flowCodeInside||(this.buffer(),this.data.flowCodeInside=!0)}function A(){let P=this.resume(),j=this.stack[this.stack.length-1];j.value=P.replace(/^(\r?\n|\r)|(\r?\n|\r)$/g,""),this.data.flowCodeInside=void 0}function D(){let P=this.resume(),j=this.stack[this.stack.length-1];j.value=P.replace(/(\r?\n|\r)$/g,"")}function z(P){let j=this.resume(),se=this.stack[this.stack.length-1];se.label=j,se.identifier=$e(this.sliceSerialize(P)).toLowerCase()}function Q(){let P=this.resume(),j=this.stack[this.stack.length-1];j.title=P}function G(){let P=this.resume(),j=this.stack[this.stack.length-1];j.url=P}function L(P){let j=this.stack[this.stack.length-1];if(!j.depth){let se=this.sliceSerialize(P).length;j.depth=se}}function K(){this.data.setextHeadingSlurpLineEnding=!0}function re(P){let j=this.stack[this.stack.length-1];j.depth=this.sliceSerialize(P).codePointAt(0)===61?1:2}function ee(){this.data.setextHeadingSlurpLineEnding=void 0}function O(P){let se=this.stack[this.stack.length-1].children,me=se[se.length-1];(!me||me.type!=="text")&&(me=Da(),me.position={start:Tr(P.start),end:void 0},se.push(me)),this.stack.push(me)}function he(P){let j=this.stack.pop();j.value+=this.sliceSerialize(P),j.position.end=Tr(P.end)}function oe(P){let j=this.stack[this.stack.length-1];if(this.data.atHardBreak){let se=j.children[j.children.length-1];se.position.end=Tr(P.end),this.data.atHardBreak=void 0;return}!this.data.setextHeadingSlurpLineEnding&&t.canContainEols.includes(j.type)&&(O.call(this,P),he.call(this,P))}function te(){this.data.atHardBreak=!0}function ce(){let P=this.resume(),j=this.stack[this.stack.length-1];j.value=P}function le(){let P=this.resume(),j=this.stack[this.stack.length-1];j.value=P}function be(){let P=this.resume(),j=this.stack[this.stack.length-1];j.value=P}function ke(){let P=this.stack[this.stack.length-1];if(this.data.inReference){let j=this.data.referenceType||"shortcut";P.type+="Reference",P.referenceType=j,delete P.url,delete P.title}else delete P.identifier,delete P.label;this.data.referenceType=void 0}function We(){let P=this.stack[this.stack.length-1];if(this.data.inReference){let j=this.data.referenceType||"shortcut";P.type+="Reference",P.referenceType=j,delete P.url,delete P.title}else delete P.identifier,delete P.label;this.data.referenceType=void 0}function pt(P){let j=this.sliceSerialize(P),se=this.stack[this.stack.length-2];se.label=Uu(j),se.identifier=$e(j).toLowerCase()}function C(){let P=this.stack[this.stack.length-1],j=this.resume(),se=this.stack[this.stack.length-1];if(this.data.inReference=!0,se.type==="link"){let me=P.children;se.children=me}else se.alt=j}function Re(){let P=this.resume(),j=this.stack[this.stack.length-1];j.url=P}function nt(){let P=this.resume(),j=this.stack[this.stack.length-1];j.title=P}function I(){this.data.inReference=void 0}function Ye(){this.data.referenceType="collapsed"}function Kt(P){let j=this.resume(),se=this.stack[this.stack.length-1];se.label=j,se.identifier=$e(this.sliceSerialize(P)).toLowerCase(),this.data.referenceType="full"}function tn(P){this.data.characterReferenceType=P.type}function It(P){let j=this.sliceSerialize(P),se=this.data.characterReferenceType,me;se?(me=Ya(j,se==="characterReferenceMarkerNumeric"?10:16),this.data.characterReferenceType=void 0):me=sn(j);let dt=this.stack[this.stack.length-1];dt.value+=me}function Pe(P){let j=this.stack.pop();j.position.end=Tr(P.end)}function yt(P){he.call(this,P);let j=this.stack[this.stack.length-1];j.url=this.sliceSerialize(P)}function Tt(P){he.call(this,P);let j=this.stack[this.stack.length-1];j.url="mailto:"+this.sliceSerialize(P)}function Zt(){return{type:"blockquote",children:[],position:void 0}}function Rt(){return{type:"code",lang:null,meta:null,value:"",position:void 0}}function xr(){return{type:"inlineCode",value:"",position:void 0}}function rn(){return{type:"definition",identifier:"",label:null,title:null,url:"",position:void 0}}function Ho(){return{type:"emphasis",children:[],position:void 0}}function Aa(){return{type:"heading",depth:0,children:[],position:void 0}}function Ca(){return{type:"break",position:void 0}}function Ln(){return{type:"html",value:"",position:void 0}}function Ia(){return{type:"image",title:null,url:"",alt:null,position:void 0}}function Lr(){return{type:"link",title:null,url:"",children:[],position:void 0}}function _a(P){return{type:"list",ordered:P.type==="listOrdered",start:null,spread:P._spread,children:[],position:void 0}}function Uo(P){return{type:"listItem",spread:P._spread,checked:null,children:[],position:void 0}}function On(){return{type:"paragraph",children:[],position:void 0}}function Na(){return{type:"strong",children:[],position:void 0}}function Da(){return{type:"text",value:"",position:void 0}}function qo(){return{type:"thematicBreak",position:void 0}}}function Tr(e){return{line:e.line,column:e.column,offset:e.offset}}function Yu(e,t){let r=-1;for(;++r<t.length;){let n=t[r];Array.isArray(n)?Yu(e,n):Yg(e,n)}}function Yg(e,t){let r;for(r in t)if(Wu.call(t,r))switch(r){case"canContainEols":{let n=t[r];n&&e[r].push(...n);break}case"transforms":{let n=t[r];n&&e[r].push(...n);break}case"afterExit":case"beforeEnter":{let n=t[r];n&&e[r].push(n);break}case"enter":case"exit":{let n=t[r];n&&Object.assign(e[r],n);break}}}function qu(e,t){throw e?new Error("Cannot close `"+e.type+"` ("+br({start:e.start,end:e.end})+"): a different token (`"+t.type+"`, "+br({start:t.start,end:t.end})+") is open"):new Error("Cannot close document, a token (`"+t.type+"`, "+br({start:t.start,end:t.end})+") is still open")}function ti(e){let t=this;t.parser=r;function r(n){return fl(n,{...t.data("settings"),...e,extensions:t.data("micromarkExtensions")||[],mdastExtensions:t.data("fromMarkdownExtensions")||[]})}}function un(e,t){let r=String(e);if(typeof t!="string")throw new TypeError("Expected character");let n=0,a=r.indexOf(t);for(;a!==-1;)n++,a=r.indexOf(t,a+t.length);return n}function ml(e){if(typeof e!="string")throw new TypeError("Expected a string");return e.replace(/[|\\{}()[\]^$+*?.]/g,"\\$&").replace(/-/g,"\\x2d")}var Ft=function(e){if(e==null)return Xg;if(typeof e=="function")return ri(e);if(typeof e=="object")return Array.isArray(e)?Vg(e):Gg(e);if(typeof e=="string")return jg(e);throw new Error("Expected function, string, or object as test")};function Vg(e){let t=[],r=-1;for(;++r<e.length;)t[r]=Ft(e[r]);return ri(n);function n(...a){let i=-1;for(;++i<t.length;)if(t[i].apply(this,a))return!0;return!1}}function Gg(e){let t=e;return ri(r);function r(n){let a=n,i;for(i in e)if(a[i]!==t[i])return!1;return!0}}function jg(e){return ri(t);function t(r){return r&&r.type===e}}function ri(e){return t;function t(r,n,a){return Boolean(Qg(r)&&e.call(this,r,typeof n=="number"?n:void 0,a||void 0))}}function Xg(){return!0}function Qg(e){return e!==null&&typeof e=="object"&&"type"in e}var Vu=[],ni=!0,Hr=!1,pn="skip";function Ur(e,t,r,n){let a;typeof t=="function"&&typeof r!="function"?(n=r,r=t):a=t;let i=Ft(a),o=n?-1:1;l(e,void 0,[])();function l(s,u,p){let h=s&&typeof s=="object"?s:{};if(typeof h.type=="string"){let g=typeof h.tagName=="string"?h.tagName:typeof h.name=="string"?h.name:void 0;Object.defineProperty(m,"name",{value:"node ("+(s.type+(g?"<"+g+">":""))+")"})}return m;function m(){let g=Vu,y,S,_;if((!t||i(s,u,p[p.length-1]||void 0))&&(g=$g(r(s,p)),g[0]===Hr))return g;if("children"in s&&s.children){let A=s;if(A.children&&g[0]!==pn)for(S=(n?A.children.length:-1)+o,_=p.concat(A);S>-1&&S<A.children.length;){let D=A.children[S];if(y=l(D,S,_)(),y[0]===Hr)return y;S=typeof y[1]=="number"?y[1]:S+o}}return g}}}function $g(e){return Array.isArray(e)?e:typeof e=="number"?[ni,e]:e==null?Vu:[e]}function gl(e,t,r){let a=Ft((r||{}).ignore||[]),i=Kg(t),o=-1;for(;++o<i.length;)Ur(e,"text",l);function l(u,p){let h=-1,m;for(;++h<p.length;){let g=p[h],y=m?m.children:void 0;if(a(g,y?y.indexOf(g):void 0,m))return;m=g}if(m)return s(u,p)}function s(u,p){let h=p[p.length-1],m=i[o][0],g=i[o][1],y=0,_=h.children.indexOf(u),A=!1,D=[];m.lastIndex=0;let z=m.exec(u.value);for(;z;){let G=z.index,L={index:z.index,input:z.input,stack:[...p,u]},K=g(...z,L);if(typeof K=="string"&&(K=K.length>0?{type:"text",value:K}:void 0),K===!1)m.lastIndex=G+1;else{if(y!==G&&Q({type:"text",value:u.value.slice(y,G)}),Array.isArray(K))for(let re of K)Q(re);else K&&Q(K);y=G+z[0].length,A=!0}if(!m.global)break;z=m.exec(u.value)}return A?(y<u.value.length&&Q({type:"text",value:u.value.slice(y)}),h.children.splice(_,1,...D)):D=[u],_+D.length;function Q(G){let L=D[D.length-1];L&&L.type==="text"&&G.type==="text"?L.value+=G.value:D.push(G)}}}function Kg(e){if(!Array.isArray(e))throw new TypeError("Expected find and replace tuple or list of tuples");let t=[],r=!e[0]||Array.isArray(e[0])?e:[e],n=-1;for(;++n<r.length;){let a=r[n];t.push([Zg(a[0]),Jg(a[1])])}return t}function Zg(e){return typeof e=="string"?new RegExp(ml(e),"g"):e}function Jg(e){return typeof e=="function"?e:function(){return e}}var xl="phrasing",bl=["autolink","link","image","label"];function yl(){return{transforms:[i2],enter:{literalAutolink:e2,literalAutolinkEmail:wl,literalAutolinkHttp:wl,literalAutolinkWww:wl},exit:{literalAutolink:a2,literalAutolinkEmail:n2,literalAutolinkHttp:t2,literalAutolinkWww:r2}}}function Tl(){return{unsafe:[{character:"@",before:"[+\\-.\\w]",after:"[\\-.\\w]",inConstruct:xl,notInConstruct:bl},{character:".",before:"[Ww]",after:"[\\-.\\w]",inConstruct:xl,notInConstruct:bl},{character:":",before:"[ps]",after:"\\/",inConstruct:xl,notInConstruct:bl}]}}function e2(e){this.enter({type:"link",title:null,url:"",children:[]},e)}function wl(e){this.config.enter.autolinkProtocol.call(this,e)}function t2(e){this.config.exit.autolinkProtocol.call(this,e)}function r2(e){this.config.exit.data.call(this,e);let t=this.stack[this.stack.length-1];t.type,t.url="http://"+this.sliceSerialize(e)}function n2(e){this.config.exit.autolinkEmail.call(this,e)}function a2(e){this.exit(e)}function i2(e){gl(e,[[/(https?:\/\/|www(?=\.))([-.\w]+)([^ \t\r\n]*)/gi,o2],[/(?<=^|\s|\p{P}|\p{S})([-.\w+]+)@([-\w]+(?:\.[-\w]+)+)/gu,l2]],{ignore:["link","linkReference"]})}function o2(e,t,r,n,a){let i="";if(!Gu(a)||(/^w/i.test(t)&&(r=t+r,t="",i="http://"),!s2(r)))return!1;let o=c2(r+n);if(!o[0])return!1;let l={type:"link",title:null,url:i+t+o[0],children:[{type:"text",value:t+o[0]}]};return o[1]?[l,{type:"text",value:o[1]}]:l}function l2(e,t,r,n){return!Gu(n,!0)||/[-\d_]$/.test(r)?!1:{type:"link",title:null,url:"mailto:"+t+"@"+r,children:[{type:"text",value:t+"@"+r}]}}function s2(e){let t=e.split(".");return!(t.length<2||t[t.length-1]&&(/_/.test(t[t.length-1])||!/[a-zA-Z\d]/.test(t[t.length-1]))||t[t.length-2]&&(/_/.test(t[t.length-2])||!/[a-zA-Z\d]/.test(t[t.length-2])))}function c2(e){let t=/[!"&'),.:;<>?\]}]+$/.exec(e);if(!t)return[e,void 0];e=e.slice(0,t.index);let r=t[0],n=r.indexOf(")"),a=un(e,"("),i=un(e,")");for(;n!==-1&&a>i;)e+=r.slice(0,n+1),r=r.slice(n+1),n=r.indexOf(")"),i++;return[e,r]}function Gu(e,t){let r=e.input.charCodeAt(e.index-1);return(e.index===0||Pt(r)||zr(r))&&(!t||r!==47)}ju.peek=b2;function u2(){this.buffer()}function p2(e){this.enter({type:"footnoteReference",identifier:"",label:""},e)}function d2(){this.buffer()}function h2(e){this.enter({type:"footnoteDefinition",identifier:"",label:"",children:[]},e)}function f2(e){let t=this.resume(),r=this.stack[this.stack.length-1];r.type,r.identifier=$e(this.sliceSerialize(e)).toLowerCase(),r.label=t}function m2(e){this.exit(e)}function g2(e){let t=this.resume(),r=this.stack[this.stack.length-1];r.type,r.identifier=$e(this.sliceSerialize(e)).toLowerCase(),r.label=t}function x2(e){this.exit(e)}function b2(){return"["}function ju(e,t,r,n){let a=r.createTracker(n),i=a.move("[^"),o=r.enter("footnoteReference"),l=r.enter("reference");return i+=a.move(r.safe(r.associationId(e),{after:"]",before:i})),l(),o(),i+=a.move("]"),i}function El(){return{enter:{gfmFootnoteCallString:u2,gfmFootnoteCall:p2,gfmFootnoteDefinitionLabelString:d2,gfmFootnoteDefinition:h2},exit:{gfmFootnoteCallString:f2,gfmFootnoteCall:m2,gfmFootnoteDefinitionLabelString:g2,gfmFootnoteDefinition:x2}}}function kl(e){let t=!1;return e&&e.firstLineBlank&&(t=!0),{handlers:{footnoteDefinition:r,footnoteReference:ju},unsafe:[{character:"[",inConstruct:["label","phrasing","reference"]}]};function r(n,a,i,o){let l=i.createTracker(o),s=l.move("[^"),u=i.enter("footnoteDefinition"),p=i.enter("label");return s+=l.move(i.safe(i.associationId(n),{before:s,after:"]"})),p(),s+=l.move("]:"),n.children&&n.children.length>0&&(l.shift(4),s+=l.move((t?`
`:" ")+i.indentLines(i.containerFlow(n,l.current()),t?Xu:w2))),u(),s}}function w2(e,t,r){return t===0?e:Xu(e,t,r)}function Xu(e,t,r){return(r?"":"    ")+e}var y2=["autolink","destinationLiteral","destinationRaw","reference","titleQuote","titleApostrophe"];Al.attention=k2;Al.peek=v2;function vl(){return{canContainEols:["delete"],enter:{strikethrough:T2},exit:{strikethrough:E2}}}function Sl(){return{handlers:{delete:Al},unsafe:[{character:"~",inConstruct:"phrasing",notInConstruct:y2}]}}function T2(e){this.enter({type:"delete",children:[],position:void 0},e)}function E2(e){this.exit(e)}function Al(e,t,r,n){let a=r.createTracker(n),i=r.stack.includes("strikethrough")?"~":"~~",o=r.enter("strikethrough"),l=a.move(i);return l+=r.containerPhrasing(e,{...a.current(),before:l,after:"~"}),l+=a.move(i),o(),l}function k2(){return{construct:"strikethrough",markers:["~"],sizes:[2,1]}}function v2(){return"~"}function S2(e){return e.length}function $u(e,t){let r=t||{},n=(r.align||[]).concat(),a=r.stringLength||S2,i=[],o=[],l=[],s=[],u=0,p=-1;for(;++p<e.length;){let S=[],_=[],A=-1;for(e[p].length>u&&(u=e[p].length);++A<e[p].length;){let D=A2(e[p][A]);if(r.alignDelimiters!==!1){let z=a(D);_[A]=z,(s[A]===void 0||z>s[A])&&(s[A]=z)}S.push(D)}o[p]=S,l[p]=_}let h=-1;if(typeof n=="object"&&"length"in n)for(;++h<u;)i[h]=Qu(n[h]);else{let S=Qu(n);for(;++h<u;)i[h]=S}h=-1;let m=[],g=[];for(;++h<u;){let S=i[h],_="",A="";S===99?(_=":",A=":"):S===108?_=":":S===114&&(A=":");let D=r.alignDelimiters===!1?1:Math.max(1,s[h]-_.length-A.length),z=_+"-".repeat(D)+A;r.alignDelimiters!==!1&&(D=_.length+D+A.length,D>s[h]&&(s[h]=D),g[h]=D),m[h]=z}o.splice(1,0,m),l.splice(1,0,g),p=-1;let y=[];for(;++p<o.length;){let S=o[p],_=l[p];h=-1;let A=[];for(;++h<u;){let D=S[h]||"",z="",Q="";if(r.alignDelimiters!==!1){let G=s[h]-(_[h]||0),L=i[h];L===114?z=" ".repeat(G):L===99?G%2?(z=" ".repeat(G/2+.5),Q=" ".repeat(G/2-.5)):(z=" ".repeat(G/2),Q=z):Q=" ".repeat(G)}r.delimiterStart!==!1&&!h&&A.push("|"),r.padding!==!1&&!(r.alignDelimiters===!1&&D==="")&&(r.delimiterStart!==!1||h)&&A.push(" "),r.alignDelimiters!==!1&&A.push(z),A.push(D),r.alignDelimiters!==!1&&A.push(Q),r.padding!==!1&&A.push(" "),(r.delimiterEnd!==!1||h!==u-1)&&A.push("|")}y.push(r.delimiterEnd===!1?A.join("").replace(/ +$/,""):A.join(""))}return y.join(`
`)}function A2(e){return e==null?"":String(e)}function Qu(e){let t=typeof e=="string"?e.codePointAt(0):0;return t===67||t===99?99:t===76||t===108?108:t===82||t===114?114:0}var Cl=Ft(["break","delete","emphasis","footnote","footnoteReference","image","imageReference","inlineCode","inlineMath","link","linkReference","mdxJsxTextElement","mdxTextExpression","strong","text","textDirective"]);var Ku={}.hasOwnProperty;function dn(e,t){let r=t||{};function n(a,...i){let o=n.invalid,l=n.handlers;if(a&&Ku.call(a,e)){let s=String(a[e]);o=Ku.call(l,s)?l[s]:n.unknown}if(o)return o.call(this,a,...i)}return n.handlers=r.handlers||{},n.invalid=r.invalid,n.unknown=r.unknown,n}function Zu(e,t,r,n){let a=r.enter("blockquote"),i=r.createTracker(n);i.move("> "),i.shift(2);let o=r.indentLines(r.containerFlow(e,i.current()),C2);return a(),o}function C2(e,t,r){return">"+(r?"":" ")+e}function ep(e,t){return Ju(e,t.inConstruct,!0)&&!Ju(e,t.notInConstruct,!1)}function Ju(e,t,r){if(typeof t=="string"&&(t=[t]),!t||t.length===0)return r;let n=-1;for(;++n<t.length;)if(e.includes(t[n]))return!0;return!1}function Il(e,t,r,n){let a=-1;for(;++a<r.unsafe.length;){let i=r.unsafe[a];if(i.character===`
`&&!i.before&&!i.after&&ep(r.stack,i))return/[\t ]/.test(n.before)?"":" "}return`\\
`}function ai(e,t){let r=String(e),n=r.indexOf(t),a=n,i=0,o=0;if(typeof t!="string")throw new TypeError("Expected substring");for(;n!==-1;)n===a?++i>o&&(o=i):i=1,a=n+t.length,n=r.indexOf(t,a);return o}function tp(e,t){return Boolean(t.options.fences===!1&&e.value&&!e.lang&&/[^\n\r ]/.test(e.value)&&!/^[\t ]*(?:[\n\r]|$)|(?:^|[\n\r])[\t ]*$/.test(e.value))}function rp(e){let t=e.options.fence||"`";if(t!=="`"&&t!=="~")throw new Error("Cannot serialize code with `"+t+"` for `options.fence`, expected `` ` `` or `~`");return t}function np(e,t,r,n){let a=rp(r),i=e.value||"";if(tp(e,r)){let h=r.enter("codeIndented"),m=r.indentLines(i,I2);return h(),m}let o=r.createTracker(n),l=a.repeat(Math.max(ai(i,a)+1,3)),s=r.enter("codeFenced"),u=a==="`"?"GraveAccent":"Tilde",p=o.move(l);if(e.lang){let h=r.enter(`codeFencedLang${u}`);p+=o.move(r.safe(e.lang,{before:p,after:" ",encode:["`"],...o.current()})),h()}if(e.lang&&e.meta){let h=r.enter(`codeFencedMeta${u}`);p+=o.move(" "),p+=o.move(r.safe(e.meta,{before:p,after:`
`,encode:["`"],...o.current()})),h()}return p+=o.move(`
`),i&&(p+=o.move(i+`
`)),p+=o.move(l),s(),p}function I2(e,t,r){return(r?"":"    ")+e}function hn(e){let t=e.options.quote||'"';if(t!=='"'&&t!=="'")throw new Error("Cannot serialize title with `"+t+"` for `options.quote`, expected `\"`, or `'`");return t}function ap(e,t,r,n){let a=hn(r),i=a==='"'?"Quote":"Apostrophe",o=r.enter("definition"),l=r.enter("label"),s=r.createTracker(n),u=s.move("[");return u+=s.move(r.safe(r.associationId(e),{before:u,after:"]",...s.current()})),u+=s.move("]: "),l(),!e.url||/[\0- \u007F]/.test(e.url)?(l=r.enter("destinationLiteral"),u+=s.move("<"),u+=s.move(r.safe(e.url,{before:u,after:">",...s.current()})),u+=s.move(">")):(l=r.enter("destinationRaw"),u+=s.move(r.safe(e.url,{before:u,after:e.title?" ":`
`,...s.current()}))),l(),e.title&&(l=r.enter(`title${i}`),u+=s.move(" "+a),u+=s.move(r.safe(e.title,{before:u,after:a,...s.current()})),u+=s.move(a),l()),o(),u}function ip(e){let t=e.options.emphasis||"*";if(t!=="*"&&t!=="_")throw new Error("Cannot serialize emphasis with `"+t+"` for `options.emphasis`, expected `*`, or `_`");return t}ii.attention=_2;ii.peek=N2;function ii(e,t,r,n){let a=r.enter("phrasing"),i=r.containerPhrasing({type:"root",children:[e]},n);return a(),i}function _2(e,t){return{construct:"emphasis",markers:ip(t)==="*"?["*","_"]:["_","*"],sizes:[1]}}function N2(e,t,r){return r.options.emphasis||"*"}function op(e){return"&#x"+e.toString(16).toUpperCase()+";"}function qr(e,t,r,n){let a,i,o;typeof t=="function"&&typeof r!="function"?(i=void 0,o=t,a=r):(i=t,o=r,a=n),Ur(e,i,l,a);function l(s,u){let p=u[u.length-1],h=p?p.children.indexOf(s):void 0;return o(s,h,p)}}function lp(e,t){let r=!1;return qr(e,function(n){if("value"in n&&/\r?\n|\r/.test(n.value)||n.type==="break")return r=!0,Hr}),Boolean((!e.depth||e.depth<3)&&Or(e)&&(t.options.setext||r))}function sp(e,t,r,n){let a=Math.max(Math.min(6,e.depth||1),1),i=r.createTracker(n);if(lp(e,r)){let h=r.enter("headingSetext"),m=r.enter("phrasing"),g=r.containerPhrasing(e,{...i.current(),before:`
`,after:`
`});return m(),h(),g+`
`+(a===1?"=":"-").repeat(g.length-(Math.max(g.lastIndexOf("\r"),g.lastIndexOf(`
`))+1))}let o="#".repeat(a),l=r.enter("headingAtx"),s=r.enter("phrasing");i.move(o+" ");let u=r.containerPhrasing(e,{before:"# ",after:`
`,...i.current()}),p=u.charCodeAt(0);return(p===9||p===32)&&(u=op(p)+u.slice(1)),u=u?o+" "+u:o,r.options.closeAtx&&(u+=" "+o),s(),l(),u}_l.peek=D2;function _l(e){return e.value||""}function D2(){return"<"}Nl.peek=M2;function Nl(e,t,r,n){let a=hn(r),i=a==='"'?"Quote":"Apostrophe",o=r.enter("image"),l=r.enter("label"),s=r.createTracker(n),u=s.move("![");return u+=s.move(r.safe(e.alt,{before:u,after:"]",...s.current()})),u+=s.move("]("),l(),!e.url&&e.title||/[\0- \u007F]/.test(e.url)?(l=r.enter("destinationLiteral"),u+=s.move("<"),u+=s.move(r.safe(e.url,{before:u,after:">",...s.current()})),u+=s.move(">")):(l=r.enter("destinationRaw"),u+=s.move(r.safe(e.url,{before:u,after:e.title?" ":")",...s.current()}))),l(),e.title&&(l=r.enter(`title${i}`),u+=s.move(" "+a),u+=s.move(r.safe(e.title,{before:u,after:a,...s.current()})),u+=s.move(a),l()),u+=s.move(")"),o(),u}function M2(){return"!"}Dl.peek=L2;function Dl(e,t,r,n){let a=e.referenceType,i=r.enter("imageReference"),o=r.enter("label"),l=r.createTracker(n),s=l.move("!["),u=r.safe(e.alt,{before:s,after:"]",...l.current()});s+=l.move(u+"]["),o();let p=r.stack;r.stack=p.filter(function(m){return m!=="phrasing"}),o=r.enter("reference");let h=r.safe(r.associationId(e),{before:s,after:"]",...l.current()});return o(),r.stack=p,i(),a==="full"||!u||u!==h?s+=l.move(h+"]"):a==="shortcut"?s=s.slice(0,-1):s+=l.move("]"),s}function L2(){return"!"}Ml.peek=O2;function Ml(e,t,r){let n=e.value||"",a="`",i=-1;for(;new RegExp("(^|[^`])"+a+"([^`]|$)").test(n);)a+="`";for(/[^\n\r ]/.test(n)&&(/^[\n\r ]/.test(n)&&/[\n\r ]$/.test(n)||/^`|`$/.test(n))&&(n=" "+n+" ");++i<r.unsafe.length;){let o=r.unsafe[i],l=r.compilePattern(o);if(!o.atBreak)continue;let s;for(;s=l.exec(n);){let u=s.index;n.charCodeAt(u)===10&&n.charCodeAt(u-1)===13&&u--,n=n.slice(0,u)+" "+n.slice(s.index+1)}}return a+n+a}function O2(){return"`"}function Ll(e,t){let r=Or(e);return Boolean(!t.options.resourceLink&&e.url&&!e.title&&e.children&&e.children.length===1&&e.children[0].type==="text"&&(r===e.url||"mailto:"+r===e.url)&&/^[a-z][+\-.a-z]+:/i.test(e.url)&&!/[\0- <>\u007F]/.test(e.url))}Ol.peek=R2;function Ol(e,t,r,n){let a=hn(r),i=a==='"'?"Quote":"Apostrophe",o=r.createTracker(n);if(Ll(e,r)){let p=r.stack;r.stack=p.filter(function(g){return g!=="phrasing"});let h=r.enter("autolink"),m=o.move("<");return m+=o.move(r.containerPhrasing(e,{before:m,after:">",...o.current()})),m+=o.move(">"),h(),r.stack=p,m}let l=r.enter("link"),s=r.enter("label"),u=o.move("[");return u+=o.move(r.containerPhrasing(e,{before:u,after:"](",...o.current()})),u+=o.move("]("),s(),!e.url&&e.title||/[\0- \u007F]/.test(e.url)?(s=r.enter("destinationLiteral"),u+=o.move("<"),u+=o.move(r.safe(e.url,{before:u,after:">",...o.current()})),u+=o.move(">")):(s=r.enter("destinationRaw"),u+=o.move(r.safe(e.url,{before:u,after:e.title?" ":")",...o.current()}))),s(),e.title&&(s=r.enter(`title${i}`),u+=o.move(" "+a),u+=o.move(r.safe(e.title,{before:u,after:a,...o.current()})),u+=o.move(a),s()),u+=o.move(")"),l(),u}function R2(e,t,r){return Ll(e,r)?"<":"["}Rl.peek=z2;function Rl(e,t,r,n){let a=e.referenceType,i=r.enter("linkReference"),o=r.enter("label"),l=r.createTracker(n),s=l.move("["),u=r.containerPhrasing(e,{before:s,after:"]",...l.current()});s+=l.move(u+"]["),o();let p=r.stack;r.stack=p.filter(function(m){return m!=="phrasing"}),o=r.enter("reference");let h=r.safe(r.associationId(e),{before:s,after:"]",...l.current()});return o(),r.stack=p,i(),a==="full"||!u||u!==h?s+=l.move(h+"]"):a==="shortcut"?s=s.slice(0,-1):s+=l.move("]"),s}function z2(){return"["}function fn(e){let t=e.options.bullet||"*";if(t!=="*"&&t!=="+"&&t!=="-")throw new Error("Cannot serialize items with `"+t+"` for `options.bullet`, expected `*`, `+`, or `-`");return t}function cp(e){let t=fn(e),r=e.options.bulletOther;if(!r)return t==="*"?"-":"*";if(r!=="*"&&r!=="+"&&r!=="-")throw new Error("Cannot serialize items with `"+r+"` for `options.bulletOther`, expected `*`, `+`, or `-`");if(r===t)throw new Error("Expected `bullet` (`"+t+"`) and `bulletOther` (`"+r+"`) to be different");return r}function up(e){let t=e.options.bulletOrdered||".";if(t!=="."&&t!==")")throw new Error("Cannot serialize items with `"+t+"` for `options.bulletOrdered`, expected `.` or `)`");return t}function oi(e){let t=e.options.rule||"*";if(t!=="*"&&t!=="-"&&t!=="_")throw new Error("Cannot serialize rules with `"+t+"` for `options.rule`, expected `*`, `-`, or `_`");return t}function pp(e,t,r,n){let a=r.enter("list"),i=r.bulletCurrent,o=e.ordered?up(r):fn(r),l=e.ordered?o==="."?")":".":cp(r),s=t&&r.bulletLastUsed?o===r.bulletLastUsed:!1;if(!e.ordered){let p=e.children?e.children[0]:void 0;if((o==="*"||o==="-")&&p&&(!p.children||!p.children[0])&&r.stack[r.stack.length-1]==="list"&&r.stack[r.stack.length-2]==="listItem"&&r.stack[r.stack.length-3]==="list"&&r.stack[r.stack.length-4]==="listItem"&&r.indexStack[r.indexStack.length-1]===0&&r.indexStack[r.indexStack.length-2]===0&&r.indexStack[r.indexStack.length-3]===0&&(s=!0),oi(r)===o&&p){let h=-1;for(;++h<e.children.length;){let m=e.children[h];if(m&&m.type==="listItem"&&m.children&&m.children[0]&&m.children[0].type==="thematicBreak"){s=!0;break}}}}s&&(o=l),r.bulletCurrent=o;let u=r.containerFlow(e,n);return r.bulletLastUsed=o,r.bulletCurrent=i,a(),u}function dp(e){let t=e.options.listItemIndent||"one";if(t!=="tab"&&t!=="one"&&t!=="mixed")throw new Error("Cannot serialize items with `"+t+"` for `options.listItemIndent`, expected `tab`, `one`, or `mixed`");return t}function hp(e,t,r,n){let a=dp(r),i=r.bulletCurrent||fn(r);t&&t.type==="list"&&t.ordered&&(i=(typeof t.start=="number"&&t.start>-1?t.start:1)+(r.options.incrementListMarker===!1?0:t.children.indexOf(e))+i);let o=i.length+1;(a==="tab"||a==="mixed"&&(t&&t.type==="list"&&t.spread||e.spread))&&(o=Math.ceil(o/4)*4);let l=r.createTracker(n);l.move(i+" ".repeat(o-i.length)),l.shift(o);let s=r.enter("listItem"),u=r.indentLines(r.containerFlow(e,l.current()),p);return s(),u;function p(h,m,g){return m?(g?"":" ".repeat(o))+h:(g?i:i+" ".repeat(o-i.length))+h}}function fp(e,t,r,n){let a=r.enter("paragraph"),i=r.enter("phrasing"),o=r.containerPhrasing(e,n);return i(),a(),o}function mp(e,t,r,n){if(!e.children.some(function(l){return Cl(l)}))return r.containerFlow(e,n);let i=r.enter("phrasing"),o=r.containerPhrasing(e,n);return i(),o}function gp(e){let t=e.options.strong||"*";if(t!=="*"&&t!=="_")throw new Error("Cannot serialize strong with `"+t+"` for `options.strong`, expected `*`, or `_`");return t}li.attention=P2;li.peek=B2;function li(e,t,r,n){let a=r.enter("phrasing"),i=r.containerPhrasing({type:"root",children:[e]},n);return a(),i}function P2(e,t){return{construct:"strong",markers:gp(t)==="*"?["*","_"]:["_","*"],sizes:[2]}}function B2(e,t,r){return r.options.strong||"*"}function xp(e,t,r,n){let a=t?t.children:[],i=a.indexOf(e);return r.safe(e.value,{...n,afterNode:a[i+1],beforeNode:a[i-1]})}function bp(e){let t=e.options.ruleRepetition||3;if(t<3)throw new Error("Cannot serialize rules with repetition `"+t+"` for `options.ruleRepetition`, expected `3` or more");return t}function wp(e,t,r){let n=(oi(r)+(r.options.ruleSpaces?" ":"")).repeat(bp(r));return r.options.ruleSpaces?n.slice(0,-1):n}var Qn={blockquote:Zu,break:Il,code:np,definition:ap,emphasis:ii,hardBreak:Il,heading:sp,html:_l,image:Nl,imageReference:Dl,inlineCode:Ml,link:Ol,linkReference:Rl,list:pp,listItem:hp,paragraph:fp,root:mp,strong:li,text:xp,thematicBreak:wp};function Pl(){return{enter:{table:F2,tableData:yp,tableHeader:yp,tableRow:U2},exit:{codeText:q2,table:H2,tableData:zl,tableHeader:zl,tableRow:zl}}}function F2(e){let t=e._align;this.enter({type:"table",align:t.map(function(r){return r==="none"?null:r}),children:[]},e),this.data.inTable=!0}function H2(e){this.exit(e),this.data.inTable=void 0}function U2(e){this.enter({type:"tableRow",children:[]},e)}function zl(e){this.exit(e)}function yp(e){this.enter({type:"tableCell",children:[]},e)}function q2(e){let t=this.resume();this.data.inTable&&(t=t.replace(/\\([\\|])/g,W2));let r=this.stack[this.stack.length-1];r.type,r.value=t,this.exit(e)}function W2(e,t){return t==="|"?t:e}function Bl(e){let t=e||{},r=t.tableCellPadding,n=t.tablePipeAlign,a=t.stringLength,i=r?" ":"|";return{unsafe:[{character:"\r",inConstruct:"tableCell"},{character:`
`,inConstruct:"tableCell"},{atBreak:!0,character:"|",after:"[	 :-]"},{character:"|",inConstruct:"tableCell"},{atBreak:!0,character:":",after:"-"},{atBreak:!0,character:"-",after:"[:|-]"}],handlers:{inlineCode:m,table:o,tableCell:s,tableRow:l}};function o(g,y,S,_){return u(p(g,S,_),g.align)}function l(g,y,S,_){let A=h(g,S,_),D=u([A]);return D.slice(0,D.indexOf(`
`))}function s(g,y,S,_){let A=S.enter("tableCell"),D=S.enter("phrasing"),z=S.containerPhrasing(g,{..._,before:i,after:i});return D(),A(),z}function u(g,y){return $u(g,{align:y,alignDelimiters:n,padding:r,stringLength:a})}function p(g,y,S){let _=g.children,A=-1,D=[],z=y.enter("table");for(;++A<_.length;)D[A]=h(_[A],y,S);return z(),D}function h(g,y,S){let _=g.children,A=-1,D=[],z=y.enter("tableRow");for(;++A<_.length;)D[A]=s(_[A],g,y,S);return z(),D}function m(g,y,S){let _=Qn.inlineCode(g,y,S);return S.stack.includes("tableCell")&&(_=_.replace(/\|/g,"\\$&")),_}}function Fl(){return{exit:{taskListCheckValueChecked:Tp,taskListCheckValueUnchecked:Tp,paragraph:Y2}}}function Hl(){return{unsafe:[{atBreak:!0,character:"-",after:"[:|-]"}],handlers:{listItem:V2}}}function Tp(e){let t=this.stack[this.stack.length-2];t.type,t.checked=e.type==="taskListCheckValueChecked"}function Y2(e){let t=this.stack[this.stack.length-2];if(t&&t.type==="listItem"&&typeof t.checked=="boolean"){let r=this.stack[this.stack.length-1];r.type;let n=r.children[0];if(n&&n.type==="text"){let a=t.children,i=-1,o;for(;++i<a.length;){let l=a[i];if(l.type==="paragraph"){o=l;break}}o===r&&(n.value=n.value.slice(1),n.value.length===0?r.children.shift():r.position&&n.position&&typeof n.position.start.offset=="number"&&(n.position.start.column++,n.position.start.offset++,r.position.start=Object.assign({},n.position.start)))}}this.exit(e)}function V2(e,t,r,n){let a=e.children[0],i=typeof e.checked=="boolean"&&a&&a.type==="paragraph",o="["+(e.checked?"x":" ")+"] ",l=r.createTracker(n);i&&l.move(o);let s=Qn.listItem(e,t,r,{...n,...l.current()});return i&&(s=s.replace(/^(?:[*+-]|\d+\.)([\r\n]| {1,3})/,u)),s;function u(p){return p+o}}function Ul(){return[yl(),El(),vl(),Pl(),Fl()]}function ql(e){return{extensions:[Tl(),kl(e),Sl(),Bl(e),Hl()]}}var G2={tokenize:K2,partial:!0},Ep={tokenize:Z2,partial:!0},kp={tokenize:J2,partial:!0},vp={tokenize:e4,partial:!0},j2={tokenize:t4,partial:!0},Sp={name:"wwwAutolink",tokenize:Q2,previous:Cp},Ap={name:"protocolAutolink",tokenize:$2,previous:Ip},tr={name:"emailAutolink",tokenize:X2,previous:_p},Ht={};function Yl(){return{text:Ht}}var Wr=48;for(;Wr<123;)Ht[Wr]=tr,Wr++,Wr===58?Wr=65:Wr===91&&(Wr=97);Ht[43]=tr;Ht[45]=tr;Ht[46]=tr;Ht[95]=tr;Ht[72]=[tr,Ap];Ht[104]=[tr,Ap];Ht[87]=[tr,Sp];Ht[119]=[tr,Sp];function X2(e,t,r){let n=this,a,i;return o;function o(h){return!Wl(h)||!_p.call(n,n.previous)||Vl(n.events)?r(h):(e.enter("literalAutolink"),e.enter("literalAutolinkEmail"),l(h))}function l(h){return Wl(h)?(e.consume(h),l):h===64?(e.consume(h),s):r(h)}function s(h){return h===46?e.check(j2,p,u)(h):h===45||h===95||Me(h)?(i=!0,e.consume(h),s):p(h)}function u(h){return e.consume(h),a=!0,s}function p(h){return i&&a&&He(n.previous)?(e.exit("literalAutolinkEmail"),e.exit("literalAutolink"),t(h)):r(h)}}function Q2(e,t,r){let n=this;return a;function a(o){return o!==87&&o!==119||!Cp.call(n,n.previous)||Vl(n.events)?r(o):(e.enter("literalAutolink"),e.enter("literalAutolinkWww"),e.check(G2,e.attempt(Ep,e.attempt(kp,i),r),r)(o))}function i(o){return e.exit("literalAutolinkWww"),e.exit("literalAutolink"),t(o)}}function $2(e,t,r){let n=this,a="",i=!1;return o;function o(h){return(h===72||h===104)&&Ip.call(n,n.previous)&&!Vl(n.events)?(e.enter("literalAutolink"),e.enter("literalAutolinkHttp"),a+=String.fromCodePoint(h),e.consume(h),l):r(h)}function l(h){if(He(h)&&a.length<5)return a+=String.fromCodePoint(h),e.consume(h),l;if(h===58){let m=a.toLowerCase();if(m==="http"||m==="https")return e.consume(h),s}return r(h)}function s(h){return h===47?(e.consume(h),i?u:(i=!0,s)):r(h)}function u(h){return h===null||Rr(h)||ge(h)||Pt(h)||zr(h)?r(h):e.attempt(Ep,e.attempt(kp,p),r)(h)}function p(h){return e.exit("literalAutolinkHttp"),e.exit("literalAutolink"),t(h)}}function K2(e,t,r){let n=0;return a;function a(o){return(o===87||o===119)&&n<3?(n++,e.consume(o),a):o===46&&n===3?(e.consume(o),i):r(o)}function i(o){return o===null?r(o):t(o)}}function Z2(e,t,r){let n,a,i;return o;function o(u){return u===46||u===95?e.check(vp,s,l)(u):u===null||ge(u)||Pt(u)||u!==45&&zr(u)?s(u):(i=!0,e.consume(u),o)}function l(u){return u===95?n=!0:(a=n,n=void 0),e.consume(u),o}function s(u){return a||n||!i?r(u):t(u)}}function J2(e,t){let r=0,n=0;return a;function a(o){return o===40?(r++,e.consume(o),a):o===41&&n<r?i(o):o===33||o===34||o===38||o===39||o===41||o===42||o===44||o===46||o===58||o===59||o===60||o===63||o===93||o===95||o===126?e.check(vp,t,i)(o):o===null||ge(o)||Pt(o)?t(o):(e.consume(o),a)}function i(o){return o===41&&n++,e.consume(o),a}}function e4(e,t,r){return n;function n(l){return l===33||l===34||l===39||l===41||l===42||l===44||l===46||l===58||l===59||l===63||l===95||l===126?(e.consume(l),n):l===38?(e.consume(l),i):l===93?(e.consume(l),a):l===60||l===null||ge(l)||Pt(l)?t(l):r(l)}function a(l){return l===null||l===40||l===91||ge(l)||Pt(l)?t(l):n(l)}function i(l){return He(l)?o(l):r(l)}function o(l){return l===59?(e.consume(l),n):He(l)?(e.consume(l),o):r(l)}}function t4(e,t,r){return n;function n(i){return e.consume(i),a}function a(i){return Me(i)?r(i):t(i)}}function Cp(e){return e===null||e===40||e===42||e===95||e===91||e===93||e===126||ge(e)}function Ip(e){return!He(e)}function _p(e){return!(e===47||Wl(e))}function Wl(e){return e===43||e===45||e===46||e===95||Me(e)}function Vl(e){let t=e.length,r=!1;for(;t--;){let n=e[t][1];if((n.type==="labelLink"||n.type==="labelImage")&&!n._balanced){r=!0;break}if(n._gfmAutolinkLiteralWalkedInto){r=!1;break}}return e.length>0&&!r&&(e[e.length-1][1]._gfmAutolinkLiteralWalkedInto=!0),r}var r4={tokenize:c4,partial:!0};function Gl(){return{document:{[91]:{name:"gfmFootnoteDefinition",tokenize:o4,continuation:{tokenize:l4},exit:s4}},text:{[91]:{name:"gfmFootnoteCall",tokenize:i4},[93]:{name:"gfmPotentialFootnoteCall",add:"after",tokenize:n4,resolveTo:a4}}}}function n4(e,t,r){let n=this,a=n.events.length,i=n.parser.gfmFootnotes||(n.parser.gfmFootnotes=[]),o;for(;a--;){let s=n.events[a][1];if(s.type==="labelImage"){o=s;break}if(s.type==="gfmFootnoteCall"||s.type==="labelLink"||s.type==="label"||s.type==="image"||s.type==="link")break}return l;function l(s){if(!o||!o._balanced)return r(s);let u=$e(n.sliceSerialize({start:o.end,end:n.now()}));return u.codePointAt(0)!==94||!i.includes(u.slice(1))?r(s):(e.enter("gfmFootnoteCallLabelMarker"),e.consume(s),e.exit("gfmFootnoteCallLabelMarker"),t(s))}}function a4(e,t){let r=e.length,n;for(;r--;)if(e[r][1].type==="labelImage"&&e[r][0]==="enter"){n=e[r][1];break}e[r+1][1].type="data",e[r+3][1].type="gfmFootnoteCallLabelMarker";let a={type:"gfmFootnoteCall",start:Object.assign({},e[r+3][1].start),end:Object.assign({},e[e.length-1][1].end)},i={type:"gfmFootnoteCallMarker",start:Object.assign({},e[r+3][1].end),end:Object.assign({},e[r+3][1].end)};i.end.column++,i.end.offset++,i.end._bufferIndex++;let o={type:"gfmFootnoteCallString",start:Object.assign({},i.end),end:Object.assign({},e[e.length-1][1].start)},l={type:"chunkString",contentType:"string",start:Object.assign({},o.start),end:Object.assign({},o.end)},s=[e[r+1],e[r+2],["enter",a,t],e[r+3],e[r+4],["enter",i,t],["exit",i,t],["enter",o,t],["enter",l,t],["exit",l,t],["exit",o,t],e[e.length-2],e[e.length-1],["exit",a,t]];return e.splice(r,e.length-r+1,...s),e}function i4(e,t,r){let n=this,a=n.parser.gfmFootnotes||(n.parser.gfmFootnotes=[]),i=0,o;return l;function l(h){return e.enter("gfmFootnoteCall"),e.enter("gfmFootnoteCallLabelMarker"),e.consume(h),e.exit("gfmFootnoteCallLabelMarker"),s}function s(h){return h!==94?r(h):(e.enter("gfmFootnoteCallMarker"),e.consume(h),e.exit("gfmFootnoteCallMarker"),e.enter("gfmFootnoteCallString"),e.enter("chunkString").contentType="string",u)}function u(h){if(i>999||h===93&&!o||h===null||h===91||ge(h))return r(h);if(h===93){e.exit("chunkString");let m=e.exit("gfmFootnoteCallString");return a.includes($e(n.sliceSerialize(m)))?(e.enter("gfmFootnoteCallLabelMarker"),e.consume(h),e.exit("gfmFootnoteCallLabelMarker"),e.exit("gfmFootnoteCall"),t):r(h)}return ge(h)||(o=!0),i++,e.consume(h),h===92?p:u}function p(h){return h===91||h===92||h===93?(e.consume(h),i++,u):u(h)}}function o4(e,t,r){let n=this,a=n.parser.gfmFootnotes||(n.parser.gfmFootnotes=[]),i,o=0,l;return s;function s(y){return e.enter("gfmFootnoteDefinition")._container=!0,e.enter("gfmFootnoteDefinitionLabel"),e.enter("gfmFootnoteDefinitionLabelMarker"),e.consume(y),e.exit("gfmFootnoteDefinitionLabelMarker"),u}function u(y){return y===94?(e.enter("gfmFootnoteDefinitionMarker"),e.consume(y),e.exit("gfmFootnoteDefinitionMarker"),e.enter("gfmFootnoteDefinitionLabelString"),e.enter("chunkString").contentType="string",p):r(y)}function p(y){if(o>999||y===93&&!l||y===null||y===91||ge(y))return r(y);if(y===93){e.exit("chunkString");let S=e.exit("gfmFootnoteDefinitionLabelString");return i=$e(n.sliceSerialize(S)),e.enter("gfmFootnoteDefinitionLabelMarker"),e.consume(y),e.exit("gfmFootnoteDefinitionLabelMarker"),e.exit("gfmFootnoteDefinitionLabel"),m}return ge(y)||(l=!0),o++,e.consume(y),y===92?h:p}function h(y){return y===91||y===92||y===93?(e.consume(y),o++,p):p(y)}function m(y){return y===58?(e.enter("definitionMarker"),e.consume(y),e.exit("definitionMarker"),a.includes(i)||a.push(i),ne(e,g,"gfmFootnoteDefinitionWhitespace")):r(y)}function g(y){return t(y)}}function l4(e,t,r){return e.check(Bt,t,e.attempt(r4,t,r))}function s4(e){e.exit("gfmFootnoteDefinition")}function c4(e,t,r){let n=this;return ne(e,a,"gfmFootnoteDefinitionIndent",4+1);function a(i){let o=n.events[n.events.length-1];return o&&o[1].type==="gfmFootnoteDefinitionIndent"&&o[2].sliceSerialize(o[1],!0).length===4?t(i):r(i)}}function jl(e){let r=(e||{}).singleTilde,n={name:"strikethrough",tokenize:i,resolveAll:a};return r==null&&(r=!0),{text:{[126]:n},insideSpan:{null:[n]},attentionMarkers:{null:[126]}};function a(o,l){let s=-1;for(;++s<o.length;)if(o[s][0]==="enter"&&o[s][1].type==="strikethroughSequenceTemporary"&&o[s][1]._close){let u=s;for(;u--;)if(o[u][0]==="exit"&&o[u][1].type==="strikethroughSequenceTemporary"&&o[u][1]._open&&o[s][1].end.offset-o[s][1].start.offset===o[u][1].end.offset-o[u][1].start.offset){o[s][1].type="strikethroughSequence",o[u][1].type="strikethroughSequence";let p={type:"strikethrough",start:Object.assign({},o[u][1].start),end:Object.assign({},o[s][1].end)},h={type:"strikethroughText",start:Object.assign({},o[u][1].end),end:Object.assign({},o[s][1].start)},m=[["enter",p,l],["enter",o[u][1],l],["exit",o[u][1],l],["enter",h,l]],g=l.parser.constructs.insideSpan.null;g&&Ge(m,m.length,0,yr(g,o.slice(u+1,s),l)),Ge(m,m.length,0,[["exit",h,l],["enter",o[s][1],l],["exit",o[s][1],l],["exit",p,l]]),Ge(o,u-1,s-u+3,m),s=u+m.length-2;break}}for(s=-1;++s<o.length;)o[s][1].type==="strikethroughSequenceTemporary"&&(o[s][1].type="data");return o}function i(o,l,s){let u=this.previous,p=this.events,h=0;return m;function m(y){return u===126&&p[p.length-1][1].type!=="characterEscape"?s(y):(o.enter("strikethroughSequenceTemporary"),g(y))}function g(y){let S=cn(u);if(y===126)return h>1?s(y):(o.consume(y),h++,g);if(h<2&&!r)return s(y);let _=o.exit("strikethroughSequenceTemporary"),A=cn(y);return _._open=!A||A===2&&Boolean(S),_._close=!S||S===2&&Boolean(A),l(y)}}}var si=class{constructor(){this.map=[],this.index=new Map}add(t,r,n){u4(this,t,r,n)}consume(t){if(this.map.sort(function(i,o){return i[0]-o[0]}),this.map.length===0)return;let r=this.map.length,n=[];for(;r>0;)r-=1,n.push(t.slice(this.map[r][0]+this.map[r][1]),this.map[r][2]),t.length=this.map[r][0];n.push(t.slice()),t.length=0;let a=n.pop();for(;a;){for(let i of a)t.push(i);a=n.pop()}this.map.length=0,this.index.clear()}};function u4(e,t,r,n){if(r===0&&n.length===0)return;let a=e.index.get(t);if(a){a[1]+=r,a[2].push(...n);return}let i=[t,r,n];e.map.push(i),e.index.set(t,i)}function Np(e,t){let r=!1,n=[];for(;t<e.length;){let a=e[t];if(r){if(a[0]==="enter")a[1].type==="tableContent"&&n.push(e[t+1][1].type==="tableDelimiterMarker"?"left":"none");else if(a[1].type==="tableContent"){if(e[t-1][1].type==="tableDelimiterMarker"){let i=n.length-1;n[i]=n[i]==="left"?"center":"right"}}else if(a[1].type==="tableDelimiterRow")break}else a[0]==="enter"&&a[1].type==="tableDelimiterRow"&&(r=!0);t+=1}return n}function Xl(){return{flow:{null:{name:"table",tokenize:p4,resolveAll:d4}}}}function p4(e,t,r){let n=this,a=0,i=0,o;return l;function l(O){let he=n.events.length-1;for(;he>-1;){let{type:ce}=n.events[he][1];if(ce==="lineEnding"||ce==="linePrefix")he--;else break}let oe=he>-1?n.events[he][1].type:null,te=oe==="tableHead"||oe==="tableRow"?L:s;return te===L&&n.parser.lazy[n.now().line]?r(O):te(O)}function s(O){return e.enter("tableHead"),e.enter("tableRow"),u(O)}function u(O){return O===124||(o=!0,i+=1),p(O)}function p(O){return O===null?r(O):$(O)?i>1?(i=0,n.interrupt=!0,e.exit("tableRow"),e.enter("lineEnding"),e.consume(O),e.exit("lineEnding"),g):r(O):ae(O)?ne(e,p,"whitespace")(O):(i+=1,o&&(o=!1,a+=1),O===124?(e.enter("tableCellDivider"),e.consume(O),e.exit("tableCellDivider"),o=!0,p):(e.enter("data"),h(O)))}function h(O){return O===null||O===124||ge(O)?(e.exit("data"),p(O)):(e.consume(O),O===92?m:h)}function m(O){return O===92||O===124?(e.consume(O),h):h(O)}function g(O){return n.interrupt=!1,n.parser.lazy[n.now().line]?r(O):(e.enter("tableDelimiterRow"),o=!1,ae(O)?ne(e,y,"linePrefix",n.parser.constructs.disable.null.includes("codeIndented")?void 0:4)(O):y(O))}function y(O){return O===45||O===58?_(O):O===124?(o=!0,e.enter("tableCellDivider"),e.consume(O),e.exit("tableCellDivider"),S):G(O)}function S(O){return ae(O)?ne(e,_,"whitespace")(O):_(O)}function _(O){return O===58?(i+=1,o=!0,e.enter("tableDelimiterMarker"),e.consume(O),e.exit("tableDelimiterMarker"),A):O===45?(i+=1,A(O)):O===null||$(O)?Q(O):G(O)}function A(O){return O===45?(e.enter("tableDelimiterFiller"),D(O)):G(O)}function D(O){return O===45?(e.consume(O),D):O===58?(o=!0,e.exit("tableDelimiterFiller"),e.enter("tableDelimiterMarker"),e.consume(O),e.exit("tableDelimiterMarker"),z):(e.exit("tableDelimiterFiller"),z(O))}function z(O){return ae(O)?ne(e,Q,"whitespace")(O):Q(O)}function Q(O){return O===124?y(O):O===null||$(O)?!o||a!==i?G(O):(e.exit("tableDelimiterRow"),e.exit("tableHead"),t(O)):G(O)}function G(O){return r(O)}function L(O){return e.enter("tableRow"),K(O)}function K(O){return O===124?(e.enter("tableCellDivider"),e.consume(O),e.exit("tableCellDivider"),K):O===null||$(O)?(e.exit("tableRow"),t(O)):ae(O)?ne(e,K,"whitespace")(O):(e.enter("data"),re(O))}function re(O){return O===null||O===124||ge(O)?(e.exit("data"),K(O)):(e.consume(O),O===92?ee:re)}function ee(O){return O===92||O===124?(e.consume(O),re):re(O)}}function d4(e,t){let r=-1,n=!0,a=0,i=[0,0,0,0],o=[0,0,0,0],l=!1,s=0,u,p,h,m=new si;for(;++r<e.length;){let g=e[r],y=g[1];g[0]==="enter"?y.type==="tableHead"?(l=!1,s!==0&&(Dp(m,t,s,u,p),p=void 0,s=0),u={type:"table",start:Object.assign({},y.start),end:Object.assign({},y.end)},m.add(r,0,[["enter",u,t]])):y.type==="tableRow"||y.type==="tableDelimiterRow"?(n=!0,h=void 0,i=[0,0,0,0],o=[0,r+1,0,0],l&&(l=!1,p={type:"tableBody",start:Object.assign({},y.start),end:Object.assign({},y.end)},m.add(r,0,[["enter",p,t]])),a=y.type==="tableDelimiterRow"?2:p?3:1):a&&(y.type==="data"||y.type==="tableDelimiterMarker"||y.type==="tableDelimiterFiller")?(n=!1,o[2]===0&&(i[1]!==0&&(o[0]=o[1],h=ci(m,t,i,a,void 0,h),i=[0,0,0,0]),o[2]=r)):y.type==="tableCellDivider"&&(n?n=!1:(i[1]!==0&&(o[0]=o[1],h=ci(m,t,i,a,void 0,h)),i=o,o=[i[1],r,0,0])):y.type==="tableHead"?(l=!0,s=r):y.type==="tableRow"||y.type==="tableDelimiterRow"?(s=r,i[1]!==0?(o[0]=o[1],h=ci(m,t,i,a,r,h)):o[1]!==0&&(h=ci(m,t,o,a,r,h)),a=0):a&&(y.type==="data"||y.type==="tableDelimiterMarker"||y.type==="tableDelimiterFiller")&&(o[3]=r)}for(s!==0&&Dp(m,t,s,u,p),m.consume(t.events),r=-1;++r<t.events.length;){let g=t.events[r];g[0]==="enter"&&g[1].type==="table"&&(g[1]._align=Np(t.events,r))}return e}function ci(e,t,r,n,a,i){let o=n===1?"tableHeader":n===2?"tableDelimiter":"tableData",l="tableContent";r[0]!==0&&(i.end=Object.assign({},mn(t.events,r[0])),e.add(r[0],0,[["exit",i,t]]));let s=mn(t.events,r[1]);if(i={type:o,start:Object.assign({},s),end:Object.assign({},s)},e.add(r[1],0,[["enter",i,t]]),r[2]!==0){let u=mn(t.events,r[2]),p=mn(t.events,r[3]),h={type:l,start:Object.assign({},u),end:Object.assign({},p)};if(e.add(r[2],0,[["enter",h,t]]),n!==2){let m=t.events[r[2]],g=t.events[r[3]];if(m[1].end=Object.assign({},g[1].end),m[1].type="chunkText",m[1].contentType="text",r[3]>r[2]+1){let y=r[2]+1,S=r[3]-r[2]-1;e.add(y,S,[])}}e.add(r[3]+1,0,[["exit",h,t]])}return a!==void 0&&(i.end=Object.assign({},mn(t.events,a)),e.add(a,0,[["exit",i,t]]),i=void 0),i}function Dp(e,t,r,n,a){let i=[],o=mn(t.events,r);a&&(a.end=Object.assign({},o),i.push(["exit",a,t])),n.end=Object.assign({},o),i.push(["exit",n,t]),e.add(r+1,0,i)}function mn(e,t){let r=e[t],n=r[0]==="enter"?"start":"end";return r[1][n]}var h4={name:"tasklistCheck",tokenize:f4};function Ql(){return{text:{[91]:h4}}}function f4(e,t,r){let n=this;return a;function a(s){return n.previous!==null||!n._gfmTasklistFirstContentOfListItem?r(s):(e.enter("taskListCheck"),e.enter("taskListCheckMarker"),e.consume(s),e.exit("taskListCheckMarker"),i)}function i(s){return ge(s)?(e.enter("taskListCheckValueUnchecked"),e.consume(s),e.exit("taskListCheckValueUnchecked"),o):s===88||s===120?(e.enter("taskListCheckValueChecked"),e.consume(s),e.exit("taskListCheckValueChecked"),o):r(s)}function o(s){return s===93?(e.enter("taskListCheckMarker"),e.consume(s),e.exit("taskListCheckMarker"),e.exit("taskListCheck"),l):r(s)}function l(s){return $(s)?t(s):ae(s)?e.check({tokenize:m4},t,r)(s):r(s)}}function m4(e,t,r){return ne(e,n,"whitespace");function n(a){return a===null?r(a):t(a)}}function Mp(e){return Wa([Yl(),Gl(),jl(e),Xl(),Ql()])}var g4={};function ui(e){let t=this,r=e||g4,n=t.data(),a=n.micromarkExtensions||(n.micromarkExtensions=[]),i=n.fromMarkdownExtensions||(n.fromMarkdownExtensions=[]),o=n.toMarkdownExtensions||(n.toMarkdownExtensions=[]);a.push(Mp(r)),i.push(Ul()),o.push(ql(r))}function $l(){return{enter:{mathFlow:e,mathFlowFenceMeta:t,mathText:i},exit:{mathFlow:a,mathFlowFence:n,mathFlowFenceMeta:r,mathFlowValue:l,mathText:o,mathTextData:l}};function e(s){let u={type:"element",tagName:"code",properties:{className:["language-math","math-display"]},children:[]};this.enter({type:"math",meta:null,value:"",data:{hName:"pre",hChildren:[u]}},s)}function t(){this.buffer()}function r(){let s=this.resume(),u=this.stack[this.stack.length-1];u.type,u.meta=s}function n(){this.data.mathFlowInside||(this.buffer(),this.data.mathFlowInside=!0)}function a(s){let u=this.resume().replace(/^(\r?\n|\r)|(\r?\n|\r)$/g,""),p=this.stack[this.stack.length-1];p.type,this.exit(s),p.value=u;let h=p.data.hChildren[0];h.type,h.tagName,h.children.push({type:"text",value:u}),this.data.mathFlowInside=void 0}function i(s){this.enter({type:"inlineMath",value:"",data:{hName:"code",hProperties:{className:["language-math","math-inline"]},hChildren:[]}},s),this.buffer()}function o(s){let u=this.resume(),p=this.stack[this.stack.length-1];p.type,this.exit(s),p.value=u,p.data.hChildren.push({type:"text",value:u})}function l(s){this.config.enter.data.call(this,s),this.config.exit.data.call(this,s)}}function Kl(e){let t=(e||{}).singleDollarTextMath;return t==null&&(t=!0),n.peek=a,{unsafe:[{character:"\r",inConstruct:"mathFlowMeta"},{character:`
`,inConstruct:"mathFlowMeta"},{character:"$",after:t?void 0:"\\$",inConstruct:"phrasing"},{character:"$",inConstruct:"mathFlowMeta"},{atBreak:!0,character:"$",after:"\\$"}],handlers:{math:r,inlineMath:n}};function r(i,o,l,s){let u=i.value||"",p=l.createTracker(s),h="$".repeat(Math.max(ai(u,"$")+1,2)),m=l.enter("mathFlow"),g=p.move(h);if(i.meta){let y=l.enter("mathFlowMeta");g+=p.move(l.safe(i.meta,{after:`
`,before:g,encode:["$"],...p.current()})),y()}return g+=p.move(`
`),u&&(g+=p.move(u+`
`)),g+=p.move(h),m(),g}function n(i,o,l){let s=i.value||"",u=1;for(t||u++;new RegExp("(^|[^$])"+"\\$".repeat(u)+"([^$]|$)").test(s);)u++;let p="$".repeat(u);/[^ \r\n]/.test(s)&&(/^[ \r\n]/.test(s)&&/[ \r\n]$/.test(s)||/^\$|\$$/.test(s))&&(s=" "+s+" ");let h=-1;for(;++h<l.unsafe.length;){let m=l.unsafe[h];if(!m.atBreak)continue;let g=l.compilePattern(m),y;for(;y=g.exec(s);){let S=y.index;s.codePointAt(S)===10&&s.codePointAt(S-1)===13&&S--,s=s.slice(0,S)+" "+s.slice(y.index+1)}}return p+s+p}function a(){return"$"}}var Op={tokenize:x4,concrete:!0,name:"mathFlow"},Lp={tokenize:b4,partial:!0};function x4(e,t,r){let n=this,a=n.events[n.events.length-1],i=a&&a[1].type==="linePrefix"?a[2].sliceSerialize(a[1],!0).length:0,o=0;return l;function l(D){return e.enter("mathFlow"),e.enter("mathFlowFence"),e.enter("mathFlowFenceSequence"),s(D)}function s(D){return D===36?(e.consume(D),o++,s):o<2?r(D):(e.exit("mathFlowFenceSequence"),ne(e,u,"whitespace")(D))}function u(D){return D===null||$(D)?h(D):(e.enter("mathFlowFenceMeta"),e.enter("chunkString",{contentType:"string"}),p(D))}function p(D){return D===null||$(D)?(e.exit("chunkString"),e.exit("mathFlowFenceMeta"),h(D)):D===36?r(D):(e.consume(D),p)}function h(D){return e.exit("mathFlowFence"),n.interrupt?t(D):e.attempt(Lp,m,_)(D)}function m(D){return e.attempt({tokenize:A,partial:!0},_,g)(D)}function g(D){return(i?ne(e,y,"linePrefix",i+1):y)(D)}function y(D){return D===null?_(D):$(D)?e.attempt(Lp,m,_)(D):(e.enter("mathFlowValue"),S(D))}function S(D){return D===null||$(D)?(e.exit("mathFlowValue"),y(D)):(e.consume(D),S)}function _(D){return e.exit("mathFlow"),t(D)}function A(D,z,Q){let G=0;return ne(D,L,"linePrefix",n.parser.constructs.disable.null.includes("codeIndented")?void 0:4);function L(ee){return D.enter("mathFlowFence"),D.enter("mathFlowFenceSequence"),K(ee)}function K(ee){return ee===36?(G++,D.consume(ee),K):G<o?Q(ee):(D.exit("mathFlowFenceSequence"),ne(D,re,"whitespace")(ee))}function re(ee){return ee===null||$(ee)?(D.exit("mathFlowFence"),z(ee)):Q(ee)}}}function b4(e,t,r){let n=this;return a;function a(o){return o===null?t(o):(e.enter("lineEnding"),e.consume(o),e.exit("lineEnding"),i)}function i(o){return n.parser.lazy[n.now().line]?r(o):t(o)}}function Rp(e){let r=(e||{}).singleDollarTextMath;return r==null&&(r=!0),{tokenize:n,resolve:w4,previous:y4,name:"mathText"};function n(a,i,o){let l=this,s=0,u,p;return h;function h(_){return a.enter("mathText"),a.enter("mathTextSequence"),m(_)}function m(_){return _===36?(a.consume(_),s++,m):s<2&&!r?o(_):(a.exit("mathTextSequence"),g(_))}function g(_){return _===null?o(_):_===36?(p=a.enter("mathTextSequence"),u=0,S(_)):_===32?(a.enter("space"),a.consume(_),a.exit("space"),g):$(_)?(a.enter("lineEnding"),a.consume(_),a.exit("lineEnding"),g):(a.enter("mathTextData"),y(_))}function y(_){return _===null||_===32||_===36||$(_)?(a.exit("mathTextData"),g(_)):(a.consume(_),y)}function S(_){return _===36?(a.consume(_),u++,S):u===s?(a.exit("mathTextSequence"),a.exit("mathText"),i(_)):(p.type="mathTextData",y(_))}}}function w4(e){let t=e.length-4,r=3,n,a;if((e[r][1].type==="lineEnding"||e[r][1].type==="space")&&(e[t][1].type==="lineEnding"||e[t][1].type==="space")){for(n=r;++n<t;)if(e[n][1].type==="mathTextData"){e[t][1].type="mathTextPadding",e[r][1].type="mathTextPadding",r+=2,t-=2;break}}for(n=r-1,t++;++n<=t;)a===void 0?n!==t&&e[n][1].type!=="lineEnding"&&(a=n):(n===t||e[n][1].type==="lineEnding")&&(e[a][1].type="mathTextData",n!==a+2&&(e[a][1].end=e[n-1][1].end,e.splice(a+2,n-a-2),t-=n-a-2,n=a+2),a=void 0);return e}function y4(e){return e!==36||this.events[this.events.length-1][1].type==="characterEscape"}function Zl(e){return{flow:{[36]:Op},text:{[36]:Rp(e)}}}var Y=class extends Error{constructor(t,r){var n="KaTeX parse error: "+t,a,i,o=r&&r.loc;if(o&&o.start<=o.end){var l=o.lexer.input;a=o.start,i=o.end,a===l.length?n+=" at end of input: ":n+=" at position "+(a+1)+": ";var s=l.slice(a,i).replace(/[^]/g,"$&\u0332"),u;a>15?u="\u2026"+l.slice(a-15,a):u=l.slice(0,a);var p;i+15<l.length?p=l.slice(i,i+15)+"\u2026":p=l.slice(i),n+=u+s+p}super(n),this.name="ParseError",this.position=void 0,this.length=void 0,this.rawMessage=void 0,Object.setPrototypeOf(this,Y.prototype),this.position=a,a!=null&&i!=null&&(this.length=i-a),this.rawMessage=t}},T4=/([A-Z])/g,E4=e=>e.replace(T4,"-$1").toLowerCase(),k4={"&":"&amp;",">":"&gt;","<":"&lt;",'"':"&quot;","'":"&#x27;"},v4=/[&><"']/g,et=e=>String(e).replace(v4,t=>k4[t]),Ti=e=>e.type==="ordgroup"||e.type==="color"?e.body.length===1?Ti(e.body[0]):e:e.type==="font"?Ti(e.body):e,S4=new Set(["mathord","textord","atom"]),ir=e=>S4.has(Ti(e).type),A4=e=>{var t=/^[\x00-\x20]*([^\\/#?]*?)(:|&#0*58|&#x0*3a|&colon)/i.exec(e);return t?t[2]!==":"||!/^[a-zA-Z][a-zA-Z0-9+\-.]*$/.test(t[1])?null:t[1].toLowerCase():"_relative"},hs={displayMode:{type:"boolean",description:"Render math in display mode, which puts the math in display style (so \\int and \\sum are large, for example), and centers the math on the page on its own line.",cli:"-d, --display-mode"},output:{type:{enum:["htmlAndMathml","html","mathml"]},description:"Determines the markup language of the output.",cli:"-F, --format <type>"},leqno:{type:"boolean",description:"Render display math in leqno style (left-justified tags)."},fleqn:{type:"boolean",description:"Render display math flush left."},throwOnError:{type:"boolean",default:!0,cli:"-t, --no-throw-on-error",cliDescription:"Render errors (in the color given by --error-color) instead of throwing a ParseError exception when encountering an error."},errorColor:{type:"string",default:"#cc0000",cli:"-c, --error-color <color>",cliDescription:"A color string given in the format 'rgb' or 'rrggbb' (no #). This option determines the color of errors rendered by the -t option.",cliProcessor:e=>"#"+e},macros:{type:"object",cli:"-m, --macro <def>",cliDescription:"Define custom macro of the form '\\foo:expansion' (use multiple -m arguments for multiple macros).",cliDefault:[],cliProcessor:(e,t)=>(t.push(e),t)},minRuleThickness:{type:"number",description:"Specifies a minimum thickness, in ems, for fraction lines, `\\sqrt` top lines, `{array}` vertical lines, `\\hline`, `\\hdashline`, `\\underline`, `\\overline`, and the borders of `\\fbox`, `\\boxed`, and `\\fcolorbox`.",processor:e=>Math.max(0,e),cli:"--min-rule-thickness <size>",cliProcessor:parseFloat},colorIsTextColor:{type:"boolean",description:"Makes \\color behave like LaTeX's 2-argument \\textcolor, instead of LaTeX's one-argument \\color mode change.",cli:"-b, --color-is-text-color"},strict:{type:[{enum:["warn","ignore","error"]},"boolean","function"],description:"Turn on strict / LaTeX faithfulness mode, which throws an error if the input uses features that are not supported by LaTeX.",cli:"-S, --strict",cliDefault:!1},trust:{type:["boolean","function"],description:"Trust the input, enabling all HTML features such as \\url.",cli:"-T, --trust"},maxSize:{type:"number",default:1/0,description:"If non-zero, all user-specified sizes, e.g. in \\rule{500em}{500em}, will be capped to maxSize ems. Otherwise, elements and spaces can be arbitrarily large",processor:e=>Math.max(0,e),cli:"-s, --max-size <n>",cliProcessor:parseInt},maxExpand:{type:"number",default:1e3,description:"Limit the number of macro expansions to the specified number, to prevent e.g. infinite macro loops. If set to Infinity, the macro expander will try to fully expand as in LaTeX.",processor:e=>Math.max(0,e),cli:"-e, --max-expand <n>",cliProcessor:e=>e==="Infinity"?1/0:parseInt(e)},globalGroup:{type:"boolean",cli:!1}};function C4(e){if(typeof e!="string")return e.enum[0];switch(e){case"boolean":return!1;case"string":return"";case"number":return 0;case"object":return{};default:throw new Error("Unexpected schema type; settings must declare an explicit default.")}}function I4(e){if(e.default!==void 0)return e.default;var t=Array.isArray(e.type)?e.type[0]:e.type;return C4(t)}function _4(e,t,r,n){var a=r[t];e[t]=a!==void 0?n.processor?n.processor(a):a:I4(n)}var ea=class{constructor(t){t===void 0&&(t={}),this.displayMode=void 0,this.output=void 0,this.leqno=void 0,this.fleqn=void 0,this.throwOnError=void 0,this.errorColor=void 0,this.macros=void 0,this.minRuleThickness=void 0,this.colorIsTextColor=void 0,this.strict=void 0,this.trust=void 0,this.maxSize=void 0,this.maxExpand=void 0,this.globalGroup=void 0,t=t||{};for(var r of Object.keys(hs)){var n=hs[r];n&&_4(this,r,t,n)}}reportNonstrict(t,r,n){var a=this.strict;if(typeof a=="function"&&(a=a(t,r,n)),!(!a||a==="ignore")){if(a===!0||a==="error")throw new Y("LaTeX-incompatible input and strict mode is set to 'error': "+(r+" ["+t+"]"),n);a==="warn"?typeof console!="undefined"&&console.warn("LaTeX-incompatible input and strict mode is set to 'warn': "+(r+" ["+t+"]")):typeof console!="undefined"&&console.warn("LaTeX-incompatible input and strict mode is set to "+("unrecognized '"+a+"': "+r+" ["+t+"]"))}}useStrictBehavior(t,r,n){var a=this.strict;if(typeof a=="function")try{a=a(t,r,n)}catch(i){a="error"}return!a||a==="ignore"?!1:a===!0||a==="error"?!0:a==="warn"?(typeof console!="undefined"&&console.warn("LaTeX-incompatible input and strict mode is set to 'warn': "+(r+" ["+t+"]")),!1):(typeof console!="undefined"&&console.warn("LaTeX-incompatible input and strict mode is set to "+("unrecognized '"+a+"': "+r+" ["+t+"]")),!1)}isTrusted(t){if("url"in t&&t.url&&!t.protocol){var r=A4(t.url);if(r==null)return!1;t.protocol=r}var n=typeof this.trust=="function"?this.trust(t):this.trust;return Boolean(n)}},Ut=class{constructor(t,r,n){this.id=void 0,this.size=void 0,this.cramped=void 0,this.id=t,this.size=r,this.cramped=n}sup(){return qt[N4[this.id]]}sub(){return qt[D4[this.id]]}fracNum(){return qt[M4[this.id]]}fracDen(){return qt[L4[this.id]]}cramp(){return qt[O4[this.id]]}text(){return qt[R4[this.id]]}isTight(){return this.size>=2}},Os=0,ki=1,xn=2,ar=3,ta=4,kt=5,bn=6,ot=7,qt=[new Ut(Os,0,!1),new Ut(ki,0,!0),new Ut(xn,1,!1),new Ut(ar,1,!0),new Ut(ta,2,!1),new Ut(kt,2,!0),new Ut(bn,3,!1),new Ut(ot,3,!0)],N4=[ta,kt,ta,kt,bn,ot,bn,ot],D4=[kt,kt,kt,kt,ot,ot,ot,ot],M4=[xn,ar,ta,kt,bn,ot,bn,ot],L4=[ar,ar,kt,kt,ot,ot,ot,ot],O4=[ki,ki,ar,ar,kt,kt,ot,ot],R4=[Os,ki,xn,ar,xn,ar,xn,ar],de={DISPLAY:qt[Os],TEXT:qt[xn],SCRIPT:qt[ta],SCRIPTSCRIPT:qt[bn]},fs=[{name:"latin",blocks:[[256,591],[768,879]]},{name:"cyrillic",blocks:[[1024,1279]]},{name:"armenian",blocks:[[1328,1423]]},{name:"brahmic",blocks:[[2304,4255]]},{name:"georgian",blocks:[[4256,4351]]},{name:"cjk",blocks:[[12288,12543],[19968,40879],[65280,65376]]},{name:"hangul",blocks:[[44032,55215]]}];function z4(e){for(var t=0;t<fs.length;t++)for(var r=fs[t],n=0;n<r.blocks.length;n++){var a=r.blocks[n];if(e>=a[0]&&e<=a[1])return r.name}return null}var Ei=[];fs.forEach(e=>e.blocks.forEach(t=>Ei.push(...t)));function xd(e){for(var t=0;t<Ei.length;t+=2)if(e>=Ei[t]&&e<=Ei[t+1])return!0;return!1}var Ue=e=>e+" "+e,gn=80,P4=function(t,r){return"M95,"+(622+t+r)+`
c-2.7,0,-7.17,-2.7,-13.5,-8c-5.8,-5.3,-9.5,-10,-9.5,-14
c0,-2,0.3,-3.3,1,-4c1.3,-2.7,23.83,-20.7,67.5,-54
c44.2,-33.3,65.8,-50.3,66.5,-51c1.3,-1.3,3,-2,5,-2c4.7,0,8.7,3.3,12,10
s173,378,173,378c0.7,0,35.3,-71,104,-213c68.7,-142,137.5,-285,206.5,-429
c69,-144,104.5,-217.7,106.5,-221
l`+t/2.075+" -"+t+`
c5.3,-9.3,12,-14,20,-14
H400000v`+(40+t)+`H845.2724
s-225.272,467,-225.272,467s-235,486,-235,486c-2.7,4.7,-9,7,-19,7
c-6,0,-10,-1,-12,-3s-194,-422,-194,-422s-65,47,-65,47z
M`+(834+t)+" "+r+"h400000v"+(40+t)+"h-400000z"},B4=function(t,r){return"M263,"+(601+t+r)+`c0.7,0,18,39.7,52,119
c34,79.3,68.167,158.7,102.5,238c34.3,79.3,51.8,119.3,52.5,120
c340,-704.7,510.7,-1060.3,512,-1067
l`+t/2.084+" -"+t+`
c4.7,-7.3,11,-11,19,-11
H40000v`+(40+t)+`H1012.3
s-271.3,567,-271.3,567c-38.7,80.7,-84,175,-136,283c-52,108,-89.167,185.3,-111.5,232
c-22.3,46.7,-33.8,70.3,-34.5,71c-4.7,4.7,-12.3,7,-23,7s-12,-1,-12,-1
s-109,-253,-109,-253c-72.7,-168,-109.3,-252,-110,-252c-10.7,8,-22,16.7,-34,26
c-22,17.3,-33.3,26,-34,26s-26,-26,-26,-26s76,-59,76,-59s76,-60,76,-60z
M`+(1001+t)+" "+r+"h400000v"+(40+t)+"h-400000z"},F4=function(t,r){return"M983 "+(10+t+r)+`
l`+t/3.13+" -"+t+`
c4,-6.7,10,-10,18,-10 H400000v`+(40+t)+`
H1013.1s-83.4,268,-264.1,840c-180.7,572,-277,876.3,-289,913c-4.7,4.7,-12.7,7,-24,7
s-12,0,-12,0c-1.3,-3.3,-3.7,-11.7,-7,-25c-35.3,-125.3,-106.7,-373.3,-214,-744
c-10,12,-21,25,-33,39s-32,39,-32,39c-6,-5.3,-15,-14,-27,-26s25,-30,25,-30
c26.7,-32.7,52,-63,76,-91s52,-60,52,-60s208,722,208,722
c56,-175.3,126.3,-397.3,211,-666c84.7,-268.7,153.8,-488.2,207.5,-658.5
c53.7,-170.3,84.5,-266.8,92.5,-289.5z
M`+(1001+t)+" "+r+"h400000v"+(40+t)+"h-400000z"},H4=function(t,r){return"M424,"+(2398+t+r)+`
c-1.3,-0.7,-38.5,-172,-111.5,-514c-73,-342,-109.8,-513.3,-110.5,-514
c0,-2,-10.7,14.3,-32,49c-4.7,7.3,-9.8,15.7,-15.5,25c-5.7,9.3,-9.8,16,-12.5,20
s-5,7,-5,7c-4,-3.3,-8.3,-7.7,-13,-13s-13,-13,-13,-13s76,-122,76,-122s77,-121,77,-121
s209,968,209,968c0,-2,84.7,-361.7,254,-1079c169.3,-717.3,254.7,-1077.7,256,-1081
l`+t/4.223+" -"+t+`c4,-6.7,10,-10,18,-10 H400000
v`+(40+t)+`H1014.6
s-87.3,378.7,-272.6,1166c-185.3,787.3,-279.3,1182.3,-282,1185
c-2,6,-10,9,-24,9
c-8,0,-12,-0.7,-12,-2z M`+(1001+t)+" "+r+`
h400000v`+(40+t)+"h-400000z"},U4=function(t,r){return"M473,"+(2713+t+r)+`
c339.3,-1799.3,509.3,-2700,510,-2702 l`+t/5.298+" -"+t+`
c3.3,-7.3,9.3,-11,18,-11 H400000v`+(40+t)+`H1017.7
s-90.5,478,-276.2,1466c-185.7,988,-279.5,1483,-281.5,1485c-2,6,-10,9,-24,9
c-8,0,-12,-0.7,-12,-2c0,-1.3,-5.3,-32,-16,-92c-50.7,-293.3,-119.7,-693.3,-207,-1200
c0,-1.3,-5.3,8.7,-16,30c-10.7,21.3,-21.3,42.7,-32,64s-16,33,-16,33s-26,-26,-26,-26
s76,-153,76,-153s77,-151,77,-151c0.7,0.7,35.7,202,105,604c67.3,400.7,102,602.7,104,
606zM`+(1001+t)+" "+r+"h400000v"+(40+t)+"H1017.7z"},q4=function(t){var r=t/2;return"M400000 "+t+" H0 L"+r+" 0 l65 45 L145 "+(t-80)+" H400000z"},W4=function(t,r,n){var a=n-54-r-t;return"M702 "+(t+r)+"H400000"+(40+t)+`
H742v`+a+`l-4 4-4 4c-.667.7 -2 1.5-4 2.5s-4.167 1.833-6.5 2.5-5.5 1-9.5 1
h-12l-28-84c-16.667-52-96.667 -294.333-240-727l-212 -643 -85 170
c-4-3.333-8.333-7.667-13 -13l-13-13l77-155 77-156c66 199.333 139 419.667
219 661 l218 661zM702 `+r+"H400000v"+(40+t)+"H742z"},Y4=function(t,r,n){r=1e3*r;var a="";switch(t){case"sqrtMain":a=P4(r,gn);break;case"sqrtSize1":a=B4(r,gn);break;case"sqrtSize2":a=F4(r,gn);break;case"sqrtSize3":a=H4(r,gn);break;case"sqrtSize4":a=U4(r,gn);break;case"sqrtTall":a=W4(r,gn,n)}return a},V4=function(t,r){switch(t){case"\u239C":return Ue("M291 0 H417 V"+r+" H291z");case"\u2223":return Ue("M145 0 H188 V"+r+" H145z");case"\u2225":return Ue("M145 0 H188 V"+r+" H145z")+Ue("M367 0 H410 V"+r+" H367z");case"\u239F":return Ue("M457 0 H583 V"+r+" H457z");case"\u23A2":return Ue("M319 0 H403 V"+r+" H319z");case"\u23A5":return Ue("M263 0 H347 V"+r+" H263z");case"\u23AA":return Ue("M384 0 H504 V"+r+" H384z");case"\u23D0":return Ue("M312 0 H355 V"+r+" H312z");case"\u2016":return Ue("M257 0 H300 V"+r+" H257z")+Ue("M478 0 H521 V"+r+" H478z");default:return""}},zp={doubleleftarrow:`M262 157
l10-10c34-36 62.7-77 86-123 3.3-8 5-13.3 5-16 0-5.3-6.7-8-20-8-7.3
 0-12.2.5-14.5 1.5-2.3 1-4.8 4.5-7.5 10.5-49.3 97.3-121.7 169.3-217 216-28
 14-57.3 25-88 33-6.7 2-11 3.8-13 5.5-2 1.7-3 4.2-3 7.5s1 5.8 3 7.5
c2 1.7 6.3 3.5 13 5.5 68 17.3 128.2 47.8 180.5 91.5 52.3 43.7 93.8 96.2 124.5
 157.5 9.3 8 15.3 12.3 18 13h6c12-.7 18-4 18-10 0-2-1.7-7-5-15-23.3-46-52-87
-86-123l-10-10h399738v-40H218c328 0 0 0 0 0l-10-8c-26.7-20-65.7-43-117-69 2.7
-2 6-3.7 10-5 36.7-16 72.3-37.3 107-64l10-8h399782v-40z
m8 0v40h399730v-40zm0 194v40h399730v-40z`,doublerightarrow:`M399738 392l
-10 10c-34 36-62.7 77-86 123-3.3 8-5 13.3-5 16 0 5.3 6.7 8 20 8 7.3 0 12.2-.5
 14.5-1.5 2.3-1 4.8-4.5 7.5-10.5 49.3-97.3 121.7-169.3 217-216 28-14 57.3-25 88
-33 6.7-2 11-3.8 13-5.5 2-1.7 3-4.2 3-7.5s-1-5.8-3-7.5c-2-1.7-6.3-3.5-13-5.5-68
-17.3-128.2-47.8-180.5-91.5-52.3-43.7-93.8-96.2-124.5-157.5-9.3-8-15.3-12.3-18
-13h-6c-12 .7-18 4-18 10 0 2 1.7 7 5 15 23.3 46 52 87 86 123l10 10H0v40h399782
c-328 0 0 0 0 0l10 8c26.7 20 65.7 43 117 69-2.7 2-6 3.7-10 5-36.7 16-72.3 37.3
-107 64l-10 8H0v40zM0 157v40h399730v-40zm0 194v40h399730v-40z`,leftarrow:`M400000 241H110l3-3c68.7-52.7 113.7-120
 135-202 4-14.7 6-23 6-25 0-7.3-7-11-21-11-8 0-13.2.8-15.5 2.5-2.3 1.7-4.2 5.8
-5.5 12.5-1.3 4.7-2.7 10.3-4 17-12 48.7-34.8 92-68.5 130S65.3 228.3 18 247
c-10 4-16 7.7-18 11 0 8.7 6 14.3 18 17 47.3 18.7 87.8 47 121.5 85S196 441.3 208
 490c.7 2 1.3 5 2 9s1.2 6.7 1.5 8c.3 1.3 1 3.3 2 6s2.2 4.5 3.5 5.5c1.3 1 3.3
 1.8 6 2.5s6 1 10 1c14 0 21-3.7 21-11 0-2-2-10.3-6-25-20-79.3-65-146.7-135-202
 l-3-3h399890zM100 241v40h399900v-40z`,leftbrace:`M6 548l-6-6v-35l6-11c56-104 135.3-181.3 238-232 57.3-28.7 117
-45 179-50h399577v120H403c-43.3 7-81 15-113 26-100.7 33-179.7 91-237 174-2.7
 5-6 9-10 13-.7 1-7.3 1-20 1H6z`,leftbraceunder:`M0 6l6-6h17c12.688 0 19.313.3 20 1 4 4 7.313 8.3 10 13
 35.313 51.3 80.813 93.8 136.5 127.5 55.688 33.7 117.188 55.8 184.5 66.5.688
 0 2 .3 4 1 18.688 2.7 76 4.3 172 5h399450v120H429l-6-1c-124.688-8-235-61.7
-331-161C60.687 138.7 32.312 99.3 7 54L0 41V6z`,leftgroup:`M400000 80
H435C64 80 168.3 229.4 21 260c-5.9 1.2-18 0-18 0-2 0-3-1-3-3v-38C76 61 257 0
 435 0h399565z`,leftgroupunder:`M400000 262
H435C64 262 168.3 112.6 21 82c-5.9-1.2-18 0-18 0-2 0-3 1-3 3v38c76 158 257 219
 435 219h399565z`,leftharpoon:`M0 267c.7 5.3 3 10 7 14h399993v-40H93c3.3
-3.3 10.2-9.5 20.5-18.5s17.8-15.8 22.5-20.5c50.7-52 88-110.3 112-175 4-11.3 5
-18.3 3-21-1.3-4-7.3-6-18-6-8 0-13 .7-15 2s-4.7 6.7-8 16c-42 98.7-107.3 174.7
-196 228-6.7 4.7-10.7 8-12 10-1.3 2-2 5.7-2 11zm100-26v40h399900v-40z`,leftharpoonplus:`M0 267c.7 5.3 3 10 7 14h399993v-40H93c3.3-3.3 10.2-9.5
 20.5-18.5s17.8-15.8 22.5-20.5c50.7-52 88-110.3 112-175 4-11.3 5-18.3 3-21-1.3
-4-7.3-6-18-6-8 0-13 .7-15 2s-4.7 6.7-8 16c-42 98.7-107.3 174.7-196 228-6.7 4.7
-10.7 8-12 10-1.3 2-2 5.7-2 11zm100-26v40h399900v-40zM0 435v40h400000v-40z
m0 0v40h400000v-40z`,leftharpoondown:`M7 241c-4 4-6.333 8.667-7 14 0 5.333.667 9 2 11s5.333
 5.333 12 10c90.667 54 156 130 196 228 3.333 10.667 6.333 16.333 9 17 2 .667 5
 1 9 1h5c10.667 0 16.667-2 18-6 2-2.667 1-9.667-3-21-32-87.333-82.667-157.667
-152-211l-3-3h399907v-40zM93 281 H400000 v-40L7 241z`,leftharpoondownplus:`M7 435c-4 4-6.3 8.7-7 14 0 5.3.7 9 2 11s5.3 5.3 12
 10c90.7 54 156 130 196 228 3.3 10.7 6.3 16.3 9 17 2 .7 5 1 9 1h5c10.7 0 16.7
-2 18-6 2-2.7 1-9.7-3-21-32-87.3-82.7-157.7-152-211l-3-3h399907v-40H7zm93 0
v40h399900v-40zM0 241v40h399900v-40zm0 0v40h399900v-40z`,lefthook:`M400000 281 H103s-33-11.2-61-33.5S0 197.3 0 164s14.2-61.2 42.5
-83.5C70.8 58.2 104 47 142 47 c16.7 0 25 6.7 25 20 0 12-8.7 18.7-26 20-40 3.3
-68.7 15.7-86 37-10 12-15 25.3-15 40 0 22.7 9.8 40.7 29.5 54 19.7 13.3 43.5 21
 71.5 23h399859zM103 281v-40h399897v40z`,leftlinesegment:Ue("M40 281 V428 H0 V94 H40 V241 H400000 v40z"),leftbracketunder:Ue("M0 0 h120 V290 H399995 v120 H0z"),leftbracketover:Ue("M0 440 h120 V150 H399995 v-120 H0z"),leftmapsto:Ue("M40 281 V448H0V74H40V241H400000v40z"),leftToFrom:`M0 147h400000v40H0zm0 214c68 40 115.7 95.7 143 167h22c15.3 0 23
-.3 23-1 0-1.3-5.3-13.7-16-37-18-35.3-41.3-69-70-101l-7-8h399905v-40H95l7-8
c28.7-32 52-65.7 70-101 10.7-23.3 16-35.7 16-37 0-.7-7.7-1-23-1h-22C115.7 265.3
 68 321 0 361zm0-174v-40h399900v40zm100 154v40h399900v-40z`,longequal:Ue("M0 50 h400000 v40H0z m0 194h40000v40H0z"),midbrace:`M200428 334
c-100.7-8.3-195.3-44-280-108-55.3-42-101.7-93-139-153l-9-14c-2.7 4-5.7 8.7-9 14
-53.3 86.7-123.7 153-211 199-66.7 36-137.3 56.3-212 62H0V214h199568c178.3-11.7
 311.7-78.3 403-201 6-8 9.7-12 11-12 .7-.7 6.7-1 18-1s17.3.3 18 1c1.3 0 5 4 11
 12 44.7 59.3 101.3 106.3 170 141s145.3 54.3 229 60h199572v120z`,midbraceunder:`M199572 214
c100.7 8.3 195.3 44 280 108 55.3 42 101.7 93 139 153l9 14c2.7-4 5.7-8.7 9-14
 53.3-86.7 123.7-153 211-199 66.7-36 137.3-56.3 212-62h199568v120H200432c-178.3
 11.7-311.7 78.3-403 201-6 8-9.7 12-11 12-.7.7-6.7 1-18 1s-17.3-.3-18-1c-1.3 0
-5-4-11-12-44.7-59.3-101.3-106.3-170-141s-145.3-54.3-229-60H0V214z`,oiintSize1:`M512.6 71.6c272.6 0 320.3 106.8 320.3 178.2 0 70.8-47.7 177.6
-320.3 177.6S193.1 320.6 193.1 249.8c0-71.4 46.9-178.2 319.5-178.2z
m368.1 178.2c0-86.4-60.9-215.4-368.1-215.4-306.4 0-367.3 129-367.3 215.4 0 85.8
60.9 214.8 367.3 214.8 307.2 0 368.1-129 368.1-214.8z`,oiintSize2:`M757.8 100.1c384.7 0 451.1 137.6 451.1 230 0 91.3-66.4 228.8
-451.1 228.8-386.3 0-452.7-137.5-452.7-228.8 0-92.4 66.4-230 452.7-230z
m502.4 230c0-111.2-82.4-277.2-502.4-277.2s-504 166-504 277.2
c0 110 84 276 504 276s502.4-166 502.4-276z`,oiiintSize1:`M681.4 71.6c408.9 0 480.5 106.8 480.5 178.2 0 70.8-71.6 177.6
-480.5 177.6S202.1 320.6 202.1 249.8c0-71.4 70.5-178.2 479.3-178.2z
m525.8 178.2c0-86.4-86.8-215.4-525.7-215.4-437.9 0-524.7 129-524.7 215.4 0
85.8 86.8 214.8 524.7 214.8 438.9 0 525.7-129 525.7-214.8z`,oiiintSize2:`M1021.2 53c603.6 0 707.8 165.8 707.8 277.2 0 110-104.2 275.8
-707.8 275.8-606 0-710.2-165.8-710.2-275.8C311 218.8 415.2 53 1021.2 53z
m770.4 277.1c0-131.2-126.4-327.6-770.5-327.6S248.4 198.9 248.4 330.1
c0 130 128.8 326.4 772.7 326.4s770.5-196.4 770.5-326.4z`,rightarrow:`M0 241v40h399891c-47.3 35.3-84 78-110 128
-16.7 32-27.7 63.7-33 95 0 1.3-.2 2.7-.5 4-.3 1.3-.5 2.3-.5 3 0 7.3 6.7 11 20
 11 8 0 13.2-.8 15.5-2.5 2.3-1.7 4.2-5.5 5.5-11.5 2-13.3 5.7-27 11-41 14.7-44.7
 39-84.5 73-119.5s73.7-60.2 119-75.5c6-2 9-5.7 9-11s-3-9-9-11c-45.3-15.3-85
-40.5-119-75.5s-58.3-74.8-73-119.5c-4.7-14-8.3-27.3-11-40-1.3-6.7-3.2-10.8-5.5
-12.5-2.3-1.7-7.5-2.5-15.5-2.5-14 0-21 3.7-21 11 0 2 2 10.3 6 25 20.7 83.3 67
 151.7 139 205zm0 0v40h399900v-40z`,rightbrace:`M400000 542l
-6 6h-17c-12.7 0-19.3-.3-20-1-4-4-7.3-8.3-10-13-35.3-51.3-80.8-93.8-136.5-127.5
s-117.2-55.8-184.5-66.5c-.7 0-2-.3-4-1-18.7-2.7-76-4.3-172-5H0V214h399571l6 1
c124.7 8 235 61.7 331 161 31.3 33.3 59.7 72.7 85 118l7 13v35z`,rightbraceunder:`M399994 0l6 6v35l-6 11c-56 104-135.3 181.3-238 232-57.3
 28.7-117 45-179 50H-300V214h399897c43.3-7 81-15 113-26 100.7-33 179.7-91 237
-174 2.7-5 6-9 10-13 .7-1 7.3-1 20-1h17z`,rightgroup:`M0 80h399565c371 0 266.7 149.4 414 180 5.9 1.2 18 0 18 0 2 0
 3-1 3-3v-38c-76-158-257-219-435-219H0z`,rightgroupunder:`M0 262h399565c371 0 266.7-149.4 414-180 5.9-1.2 18 0 18
 0 2 0 3 1 3 3v38c-76 158-257 219-435 219H0z`,rightharpoon:`M0 241v40h399993c4.7-4.7 7-9.3 7-14 0-9.3
-3.7-15.3-11-18-92.7-56.7-159-133.7-199-231-3.3-9.3-6-14.7-8-16-2-1.3-7-2-15-2
-10.7 0-16.7 2-18 6-2 2.7-1 9.7 3 21 15.3 42 36.7 81.8 64 119.5 27.3 37.7 58
 69.2 92 94.5zm0 0v40h399900v-40z`,rightharpoonplus:`M0 241v40h399993c4.7-4.7 7-9.3 7-14 0-9.3-3.7-15.3-11
-18-92.7-56.7-159-133.7-199-231-3.3-9.3-6-14.7-8-16-2-1.3-7-2-15-2-10.7 0-16.7
 2-18 6-2 2.7-1 9.7 3 21 15.3 42 36.7 81.8 64 119.5 27.3 37.7 58 69.2 92 94.5z
m0 0v40h399900v-40z m100 194v40h399900v-40zm0 0v40h399900v-40z`,rightharpoondown:`M399747 511c0 7.3 6.7 11 20 11 8 0 13-.8 15-2.5s4.7-6.8
 8-15.5c40-94 99.3-166.3 178-217 13.3-8 20.3-12.3 21-13 5.3-3.3 8.5-5.8 9.5
-7.5 1-1.7 1.5-5.2 1.5-10.5s-2.3-10.3-7-15H0v40h399908c-34 25.3-64.7 57-92 95
-27.3 38-48.7 77.7-64 119-3.3 8.7-5 14-5 16zM0 241v40h399900v-40z`,rightharpoondownplus:`M399747 705c0 7.3 6.7 11 20 11 8 0 13-.8
 15-2.5s4.7-6.8 8-15.5c40-94 99.3-166.3 178-217 13.3-8 20.3-12.3 21-13 5.3-3.3
 8.5-5.8 9.5-7.5 1-1.7 1.5-5.2 1.5-10.5s-2.3-10.3-7-15H0v40h399908c-34 25.3
-64.7 57-92 95-27.3 38-48.7 77.7-64 119-3.3 8.7-5 14-5 16zM0 435v40h399900v-40z
m0-194v40h400000v-40zm0 0v40h400000v-40z`,righthook:`M399859 241c-764 0 0 0 0 0 40-3.3 68.7-15.7 86-37 10-12 15-25.3
 15-40 0-22.7-9.8-40.7-29.5-54-19.7-13.3-43.5-21-71.5-23-17.3-1.3-26-8-26-20 0
-13.3 8.7-20 26-20 38 0 71 11.2 99 33.5 0 0 7 5.6 21 16.7 14 11.2 21 33.5 21
 66.8s-14 61.2-42 83.5c-28 22.3-61 33.5-99 33.5L0 241z M0 281v-40h399859v40z`,rightlinesegment:Ue("M399960 241 V94 h40 V428 h-40 V281 H0 v-40z"),rightbracketunder:Ue("M399995 0 h-120 V290 H0 v120 H400000z"),rightbracketover:Ue("M399995 440 h-120 V150 H0 v-120 H399995z"),rightToFrom:`M400000 167c-70.7-42-118-97.7-142-167h-23c-15.3 0-23 .3-23
 1 0 1.3 5.3 13.7 16 37 18 35.3 41.3 69 70 101l7 8H0v40h399905l-7 8c-28.7 32
-52 65.7-70 101-10.7 23.3-16 35.7-16 37 0 .7 7.7 1 23 1h23c24-69.3 71.3-125 142
-167z M100 147v40h399900v-40zM0 341v40h399900v-40z`,twoheadleftarrow:`M0 167c68 40
 115.7 95.7 143 167h22c15.3 0 23-.3 23-1 0-1.3-5.3-13.7-16-37-18-35.3-41.3-69
-70-101l-7-8h125l9 7c50.7 39.3 85 86 103 140h46c0-4.7-6.3-18.7-19-42-18-35.3
-40-67.3-66-96l-9-9h399716v-40H284l9-9c26-28.7 48-60.7 66-96 12.7-23.333 19
-37.333 19-42h-46c-18 54-52.3 100.7-103 140l-9 7H95l7-8c28.7-32 52-65.7 70-101
 10.7-23.333 16-35.7 16-37 0-.7-7.7-1-23-1h-22C115.7 71.3 68 127 0 167z`,twoheadrightarrow:`M400000 167
c-68-40-115.7-95.7-143-167h-22c-15.3 0-23 .3-23 1 0 1.3 5.3 13.7 16 37 18 35.3
 41.3 69 70 101l7 8h-125l-9-7c-50.7-39.3-85-86-103-140h-46c0 4.7 6.3 18.7 19 42
 18 35.3 40 67.3 66 96l9 9H0v40h399716l-9 9c-26 28.7-48 60.7-66 96-12.7 23.333
-19 37.333-19 42h46c18-54 52.3-100.7 103-140l9-7h125l-7 8c-28.7 32-52 65.7-70
 101-10.7 23.333-16 35.7-16 37 0 .7 7.7 1 23 1h22c27.3-71.3 75-127 143-167z`,tilde1:`M200 55.538c-77 0-168 73.953-177 73.953-3 0-7
-2.175-9-5.437L2 97c-1-2-2-4-2-6 0-4 2-7 5-9l20-12C116 12 171 0 207 0c86 0
 114 68 191 68 78 0 168-68 177-68 4 0 7 2 9 5l12 19c1 2.175 2 4.35 2 6.525 0
 4.35-2 7.613-5 9.788l-19 13.05c-92 63.077-116.937 75.308-183 76.128
-68.267.847-113-73.952-191-73.952z`,tilde2:`M344 55.266c-142 0-300.638 81.316-311.5 86.418
-8.01 3.762-22.5 10.91-23.5 5.562L1 120c-1-2-1-3-1-4 0-5 3-9 8-10l18.4-9C160.9
 31.9 283 0 358 0c148 0 188 122 331 122s314-97 326-97c4 0 8 2 10 7l7 21.114
c1 2.14 1 3.21 1 4.28 0 5.347-3 9.626-7 10.696l-22.3 12.622C852.6 158.372 751
 181.476 676 181.476c-149 0-189-126.21-332-126.21z`,tilde3:`M786 59C457 59 32 175.242 13 175.242c-6 0-10-3.457
-11-10.37L.15 138c-1-7 3-12 10-13l19.2-6.4C378.4 40.7 634.3 0 804.3 0c337 0
 411.8 157 746.8 157 328 0 754-112 773-112 5 0 10 3 11 9l1 14.075c1 8.066-.697
 16.595-6.697 17.492l-21.052 7.31c-367.9 98.146-609.15 122.696-778.15 122.696
 -338 0-409-156.573-744-156.573z`,tilde4:`M786 58C457 58 32 177.487 13 177.487c-6 0-10-3.345
-11-10.035L.15 143c-1-7 3-12 10-13l22-6.7C381.2 35 637.15 0 807.15 0c337 0 409
 177 744 177 328 0 754-127 773-127 5 0 10 3 11 9l1 14.794c1 7.805-3 13.38-9
 14.495l-20.7 5.574c-366.85 99.79-607.3 139.372-776.3 139.372-338 0-409
 -175.236-744-175.236z`,vec:`M377 20c0-5.333 1.833-10 5.5-14S391 0 397 0c4.667 0 8.667 1.667 12 5
3.333 2.667 6.667 9 10 19 6.667 24.667 20.333 43.667 41 57 7.333 4.667 11
10.667 11 18 0 6-1 10-3 12s-6.667 5-14 9c-28.667 14.667-53.667 35.667-75 63
-1.333 1.333-3.167 3.5-5.5 6.5s-4 4.833-5 5.5c-1 .667-2.5 1.333-4.5 2s-4.333 1
-7 1c-4.667 0-9.167-1.833-13.5-5.5S337 184 337 178c0-12.667 15.667-32.333 47-59
H213l-171-1c-8.667-6-13-12.333-13-19 0-4.667 4.333-11.333 13-20h359
c-16-25.333-24-45-24-59z`,widehat1:`M529 0h5l519 115c5 1 9 5 9 10 0 1-1 2-1 3l-4 22
c-1 5-5 9-11 9h-2L532 67 19 159h-2c-5 0-9-4-11-9l-5-22c-1-6 2-12 8-13z`,widehat2:`M1181 0h2l1171 176c6 0 10 5 10 11l-2 23c-1 6-5 10
-11 10h-1L1182 67 15 220h-1c-6 0-10-4-11-10l-2-23c-1-6 4-11 10-11z`,widehat3:`M1181 0h2l1171 236c6 0 10 5 10 11l-2 23c-1 6-5 10
-11 10h-1L1182 67 15 280h-1c-6 0-10-4-11-10l-2-23c-1-6 4-11 10-11z`,widehat4:`M1181 0h2l1171 296c6 0 10 5 10 11l-2 23c-1 6-5 10
-11 10h-1L1182 67 15 340h-1c-6 0-10-4-11-10l-2-23c-1-6 4-11 10-11z`,widecheck1:`M529,159h5l519,-115c5,-1,9,-5,9,-10c0,-1,-1,-2,-1,-3l-4,-22c-1,
-5,-5,-9,-11,-9h-2l-512,92l-513,-92h-2c-5,0,-9,4,-11,9l-5,22c-1,6,2,12,8,13z`,widecheck2:`M1181,220h2l1171,-176c6,0,10,-5,10,-11l-2,-23c-1,-6,-5,-10,
-11,-10h-1l-1168,153l-1167,-153h-1c-6,0,-10,4,-11,10l-2,23c-1,6,4,11,10,11z`,widecheck3:`M1181,280h2l1171,-236c6,0,10,-5,10,-11l-2,-23c-1,-6,-5,-10,
-11,-10h-1l-1168,213l-1167,-213h-1c-6,0,-10,4,-11,10l-2,23c-1,6,4,11,10,11z`,widecheck4:`M1181,340h2l1171,-296c6,0,10,-5,10,-11l-2,-23c-1,-6,-5,-10,
-11,-10h-1l-1168,273l-1167,-273h-1c-6,0,-10,4,-11,10l-2,23c-1,6,4,11,10,11z`,baraboveleftarrow:`M400000 620h-399890l3 -3c68.7 -52.7 113.7 -120 135 -202
c4 -14.7 6 -23 6 -25c0 -7.3 -7 -11 -21 -11c-8 0 -13.2 0.8 -15.5 2.5
c-2.3 1.7 -4.2 5.8 -5.5 12.5c-1.3 4.7 -2.7 10.3 -4 17c-12 48.7 -34.8 92 -68.5 130
s-74.2 66.3 -121.5 85c-10 4 -16 7.7 -18 11c0 8.7 6 14.3 18 17c47.3 18.7 87.8 47
121.5 85s56.5 81.3 68.5 130c0.7 2 1.3 5 2 9s1.2 6.7 1.5 8c0.3 1.3 1 3.3 2 6
s2.2 4.5 3.5 5.5c1.3 1 3.3 1.8 6 2.5s6 1 10 1c14 0 21 -3.7 21 -11
c0 -2 -2 -10.3 -6 -25c-20 -79.3 -65 -146.7 -135 -202l-3 -3h399890z
M100 620v40h399900v-40z M0 241v40h399900v-40zM0 241v40h399900v-40z`,rightarrowabovebar:`M0 241v40h399891c-47.3 35.3-84 78-110 128-16.7 32
-27.7 63.7-33 95 0 1.3-.2 2.7-.5 4-.3 1.3-.5 2.3-.5 3 0 7.3 6.7 11 20 11 8 0
13.2-.8 15.5-2.5 2.3-1.7 4.2-5.5 5.5-11.5 2-13.3 5.7-27 11-41 14.7-44.7 39
-84.5 73-119.5s73.7-60.2 119-75.5c6-2 9-5.7 9-11s-3-9-9-11c-45.3-15.3-85-40.5
-119-75.5s-58.3-74.8-73-119.5c-4.7-14-8.3-27.3-11-40-1.3-6.7-3.2-10.8-5.5
-12.5-2.3-1.7-7.5-2.5-15.5-2.5-14 0-21 3.7-21 11 0 2 2 10.3 6 25 20.7 83.3 67
151.7 139 205zm96 379h399894v40H0zm0 0h399904v40H0z`,baraboveshortleftharpoon:`M507,435c-4,4,-6.3,8.7,-7,14c0,5.3,0.7,9,2,11
c1.3,2,5.3,5.3,12,10c90.7,54,156,130,196,228c3.3,10.7,6.3,16.3,9,17
c2,0.7,5,1,9,1c0,0,5,0,5,0c10.7,0,16.7,-2,18,-6c2,-2.7,1,-9.7,-3,-21
c-32,-87.3,-82.7,-157.7,-152,-211c0,0,-3,-3,-3,-3l399351,0l0,-40
c-398570,0,-399437,0,-399437,0z M593 435 v40 H399500 v-40z
M0 281 v-40 H399908 v40z M0 281 v-40 H399908 v40z`,rightharpoonaboveshortbar:`M0,241 l0,40c399126,0,399993,0,399993,0
c4.7,-4.7,7,-9.3,7,-14c0,-9.3,-3.7,-15.3,-11,-18c-92.7,-56.7,-159,-133.7,-199,
-231c-3.3,-9.3,-6,-14.7,-8,-16c-2,-1.3,-7,-2,-15,-2c-10.7,0,-16.7,2,-18,6
c-2,2.7,-1,9.7,3,21c15.3,42,36.7,81.8,64,119.5c27.3,37.7,58,69.2,92,94.5z
M0 241 v40 H399908 v-40z M0 475 v-40 H399500 v40z M0 475 v-40 H399500 v40z`,shortbaraboveleftharpoon:`M7,435c-4,4,-6.3,8.7,-7,14c0,5.3,0.7,9,2,11
c1.3,2,5.3,5.3,12,10c90.7,54,156,130,196,228c3.3,10.7,6.3,16.3,9,17c2,0.7,5,1,9,
1c0,0,5,0,5,0c10.7,0,16.7,-2,18,-6c2,-2.7,1,-9.7,-3,-21c-32,-87.3,-82.7,-157.7,
-152,-211c0,0,-3,-3,-3,-3l399907,0l0,-40c-399126,0,-399993,0,-399993,0z
M93 435 v40 H400000 v-40z M500 241 v40 H400000 v-40z M500 241 v40 H400000 v-40z`,shortrightharpoonabovebar:`M53,241l0,40c398570,0,399437,0,399437,0
c4.7,-4.7,7,-9.3,7,-14c0,-9.3,-3.7,-15.3,-11,-18c-92.7,-56.7,-159,-133.7,-199,
-231c-3.3,-9.3,-6,-14.7,-8,-16c-2,-1.3,-7,-2,-15,-2c-10.7,0,-16.7,2,-18,6
c-2,2.7,-1,9.7,3,21c15.3,42,36.7,81.8,64,119.5c27.3,37.7,58,69.2,92,94.5z
M500 241 v40 H399408 v-40z M500 435 v40 H400000 v-40z`},G4=function(t,r){switch(t){case"lbrack":return"M403 1759 V84 H666 V0 H319 V1759 v"+r+` v1759 v84 h347 v-84
H403z M403 1759 V0 H319 V1759 v`+r+" v1759 v84 h84z";case"rbrack":return"M347 1759 V0 H0 V84 H263 V1759 v"+r+` v1759 H0 v84 H347z
M347 1759 V0 H263 V1759 v`+r+" v1759 h84z";case"vert":return"M145 15 v585 v"+r+` v585 c2.667,10,9.667,15,21,15
c10,0,16.667,-5,20,-15 v-585 v`+-r+` v-585 c-2.667,-10,-9.667,-15,-21,-15
c-10,0,-16.667,5,-20,15z M188 15 H145 v585 v`+r+" v585 h43z";case"doublevert":return"M145 15 v585 v"+r+` v585 c2.667,10,9.667,15,21,15
c10,0,16.667,-5,20,-15 v-585 v`+-r+` v-585 c-2.667,-10,-9.667,-15,-21,-15
c-10,0,-16.667,5,-20,15z M188 15 H145 v585 v`+r+` v585 h43z
M367 15 v585 v`+r+` v585 c2.667,10,9.667,15,21,15
c10,0,16.667,-5,20,-15 v-585 v`+-r+` v-585 c-2.667,-10,-9.667,-15,-21,-15
c-10,0,-16.667,5,-20,15z M410 15 H367 v585 v`+r+" v585 h43z";case"lfloor":return"M319 602 V0 H403 V602 v"+r+` v1715 h263 v84 H319z
MM319 602 V0 H403 V602 v`+r+" v1715 H319z";case"rfloor":return"M319 602 V0 H403 V602 v"+r+` v1799 H0 v-84 H319z
MM319 602 V0 H403 V602 v`+r+" v1715 H319z";case"lceil":return"M403 1759 V84 H666 V0 H319 V1759 v"+r+` v602 h84z
M403 1759 V0 H319 V1759 v`+r+" v602 h84z";case"rceil":return"M347 1759 V0 H0 V84 H263 V1759 v"+r+` v602 h84z
M347 1759 V0 h-84 V1759 v`+r+" v602 h84z";case"lparen":return`M863,9c0,-2,-2,-5,-6,-9c0,0,-17,0,-17,0c-12.7,0,-19.3,0.3,-20,1
c-5.3,5.3,-10.3,11,-15,17c-242.7,294.7,-395.3,682,-458,1162c-21.3,163.3,-33.3,349,
-36,557 l0,`+(r+84)+`c0.2,6,0,26,0,60c2,159.3,10,310.7,24,454c53.3,528,210,
949.7,470,1265c4.7,6,9.7,11.7,15,17c0.7,0.7,7,1,19,1c0,0,18,0,18,0c4,-4,6,-7,6,-9
c0,-2.7,-3.3,-8.7,-10,-18c-135.3,-192.7,-235.5,-414.3,-300.5,-665c-65,-250.7,-102.5,
-544.7,-112.5,-882c-2,-104,-3,-167,-3,-189
l0,-`+(r+92)+`c0,-162.7,5.7,-314,17,-454c20.7,-272,63.7,-513,129,-723c65.3,
-210,155.3,-396.3,270,-559c6.7,-9.3,10,-15.3,10,-18z`;case"rparen":return`M76,0c-16.7,0,-25,3,-25,9c0,2,2,6.3,6,13c21.3,28.7,42.3,60.3,
63,95c96.7,156.7,172.8,332.5,228.5,527.5c55.7,195,92.8,416.5,111.5,664.5
c11.3,139.3,17,290.7,17,454c0,28,1.7,43,3.3,45l0,`+(r+9)+`
c-3,4,-3.3,16.7,-3.3,38c0,162,-5.7,313.7,-17,455c-18.7,248,-55.8,469.3,-111.5,664
c-55.7,194.7,-131.8,370.3,-228.5,527c-20.7,34.7,-41.7,66.3,-63,95c-2,3.3,-4,7,-6,11
c0,7.3,5.7,11,17,11c0,0,11,0,11,0c9.3,0,14.3,-0.3,15,-1c5.3,-5.3,10.3,-11,15,-17
c242.7,-294.7,395.3,-681.7,458,-1161c21.3,-164.7,33.3,-350.7,36,-558
l0,-`+(r+144)+`c-2,-159.3,-10,-310.7,-24,-454c-53.3,-528,-210,-949.7,
-470,-1265c-4.7,-6,-9.7,-11.7,-15,-17c-0.7,-0.7,-6.7,-1,-18,-1z`;default:throw new Error("Unknown stretchy delimiter.")}};function j4(e){return"toText"in e}var vr=class{constructor(t){this.children=void 0,this.classes=void 0,this.height=void 0,this.depth=void 0,this.maxFontSize=void 0,this.style=void 0,this.children=t,this.classes=[],this.height=0,this.depth=0,this.maxFontSize=0,this.style={}}hasClass(t){return this.classes.includes(t)}toNode(){for(var t=document.createDocumentFragment(),r=0;r<this.children.length;r++)t.appendChild(this.children[r].toNode());return t}toMarkup(){for(var t="",r=0;r<this.children.length;r++)t+=this.children[r].toMarkup();return t}toText(){return this.children.map(t=>{if(j4(t))return t.toText();throw new Error("Expected MathDomNode with toText, got "+t.constructor.name)}).join("")}},ms={pt:1,mm:7227/2540,cm:7227/254,in:72.27,bp:803/800,pc:12,dd:1238/1157,cc:14856/1157,nd:685/642,nc:1370/107,sp:1/65536,px:803/800},X4={ex:!0,em:!0,mu:!0},bd=function(t){return typeof t!="string"&&(t=t.unit),t in ms||t in X4||t==="ex"},De=function(t,r){var n;if(t.unit in ms)n=ms[t.unit]/r.fontMetrics().ptPerEm/r.sizeMultiplier;else if(t.unit==="mu")n=r.fontMetrics().cssEmPerMu;else{var a;if(r.style.isTight()?a=r.havingStyle(r.style.text()):a=r,t.unit==="ex")n=a.fontMetrics().xHeight;else if(t.unit==="em")n=a.fontMetrics().quad;else throw new Y("Invalid unit: '"+t.unit+"'");a!==r&&(n*=a.sizeMultiplier/r.sizeMultiplier)}return Math.min(t.number*n,r.maxSize)},X=function(t){return+t.toFixed(4)+"em"},Sr=function(t){return t.filter(r=>r).join(" ")},Rs=function(t){var r="";for(var n of Object.keys(t)){var a=t[n];a!==void 0&&(r+=E4(n)+":"+a+";")}return r},wd=function(t,r,n){if(this.classes=t||[],this.attributes={},this.height=0,this.depth=0,this.maxFontSize=0,this.style=n||{},r){r.style.isTight()&&this.classes.push("mtight");var a=r.getColor();a&&(this.style.color=a)}},yd=function(t){var r=document.createElement(t);r.className=Sr(this.classes),Object.assign(r.style,this.style);for(var n of Object.keys(this.attributes))r.setAttribute(n,this.attributes[n]);for(var a=0;a<this.children.length;a++)r.appendChild(this.children[a].toNode());return r},Q4=/[\s"'>/=\x00-\x1f]/,Td=function(t){var r="<"+t;this.classes.length&&(r+=' class="'+et(Sr(this.classes))+'"');var n=Rs(this.style);n&&(r+=' style="'+et(n)+'"');for(var a of Object.keys(this.attributes)){if(Q4.test(a))throw new Y("Invalid attribute name '"+a+"'");r+=" "+a+'="'+et(this.attributes[a])+'"'}r+=">";for(var i=0;i<this.children.length;i++)r+=this.children[i].toMarkup();return r+="</"+t+">",r},Ar=class{constructor(t,r,n,a){this.children=void 0,this.attributes=void 0,this.classes=void 0,this.height=void 0,this.depth=void 0,this.width=void 0,this.maxFontSize=void 0,this.style=void 0,this.italic=void 0,wd.call(this,t,n,a),this.children=r||[]}setAttribute(t,r){this.attributes[t]=r}hasClass(t){return this.classes.includes(t)}toNode(){return yd.call(this,"span")}toMarkup(){return Td.call(this,"span")}},wn=class{constructor(t,r,n,a){this.children=void 0,this.attributes=void 0,this.classes=void 0,this.height=void 0,this.depth=void 0,this.maxFontSize=void 0,this.style=void 0,wd.call(this,r,a),this.children=n||[],this.setAttribute("href",t)}setAttribute(t,r){this.attributes[t]=r}hasClass(t){return this.classes.includes(t)}toNode(){return yd.call(this,"a")}toMarkup(){return Td.call(this,"a")}},gs=class{constructor(t,r,n){this.src=void 0,this.alt=void 0,this.classes=void 0,this.height=void 0,this.depth=void 0,this.maxFontSize=void 0,this.style=void 0,this.alt=r,this.src=t,this.classes=["mord"],this.height=0,this.depth=0,this.maxFontSize=0,this.style=n}hasClass(t){return this.classes.includes(t)}toNode(){var t=document.createElement("img");return t.src=this.src,t.alt=this.alt,t.className="mord",Object.assign(t.style,this.style),t}toMarkup(){var t='<img src="'+et(this.src)+'"'+(' alt="'+et(this.alt)+'"'),r=Rs(this.style);return r&&(t+=' style="'+et(r)+'"'),t+="'/>",t}},$4={\u00EE:"\u0131\u0302",\u00EF:"\u0131\u0308",\u00ED:"\u0131\u0301",\u00EC:"\u0131\u0300"},st=class{constructor(t,r,n,a,i,o,l,s){this.text=void 0,this.height=void 0,this.depth=void 0,this.italic=void 0,this.skew=void 0,this.width=void 0,this.maxFontSize=void 0,this.classes=void 0,this.style=void 0,this.text=t,this.height=r||0,this.depth=n||0,this.italic=a||0,this.skew=i||0,this.width=o||0,this.classes=l||[],this.style=s||{},this.maxFontSize=0;var u=z4(this.text.charCodeAt(0));u&&this.classes.push(u+"_fallback"),/[îïíì]/.test(this.text)&&(this.text=$4[this.text])}hasClass(t){return this.classes.includes(t)}toNode(){var t=document.createTextNode(this.text),r=null;return this.italic>0&&(r=document.createElement("span"),r.style.marginRight=X(this.italic)),this.classes.length>0&&(r=r||document.createElement("span"),r.className=Sr(this.classes)),Object.keys(this.style).length>0&&(r=r||document.createElement("span"),Object.assign(r.style,this.style)),r?(r.appendChild(t),r):t}toMarkup(){var t=!1,r="<span";this.classes.length&&(t=!0,r+=' class="',r+=et(Sr(this.classes)),r+='"');var n="";this.italic>0&&(n+="margin-right:"+X(this.italic)+";"),n+=Rs(this.style),n&&(t=!0,r+=' style="'+et(n)+'"');var a=et(this.text);return t?(r+=">",r+=a,r+="</span>",r):a}},Dt=class{constructor(t,r){this.children=void 0,this.attributes=void 0,this.children=t||[],this.attributes=r||{}}toNode(){var t="http://www.w3.org/2000/svg",r=document.createElementNS(t,"svg");for(var n of Object.keys(this.attributes))r.setAttribute(n,this.attributes[n]);for(var a=0;a<this.children.length;a++)r.appendChild(this.children[a].toNode());return r}toMarkup(){var t='<svg xmlns="http://www.w3.org/2000/svg"';for(var r of Object.keys(this.attributes))t+=" "+r+'="'+et(this.attributes[r])+'"';t+=">";for(var n=0;n<this.children.length;n++)t+=this.children[n].toMarkup();return t+="</svg>",t}},Yt=class{constructor(t,r){this.pathName=void 0,this.alternate=void 0,this.pathName=t,this.alternate=r}toNode(){var t="http://www.w3.org/2000/svg",r=document.createElementNS(t,"path");return this.alternate?r.setAttribute("d",this.alternate):r.setAttribute("d",zp[this.pathName]),r}toMarkup(){return this.alternate?'<path d="'+et(this.alternate)+'"/>':'<path d="'+et(zp[this.pathName])+'"/>'}},ra=class{constructor(t){this.attributes=void 0,this.attributes=t||{}}toNode(){var t="http://www.w3.org/2000/svg",r=document.createElementNS(t,"line");for(var n of Object.keys(this.attributes))r.setAttribute(n,this.attributes[n]);return r}toMarkup(){var t="<line";for(var r of Object.keys(this.attributes))t+=" "+r+'="'+et(this.attributes[r])+'"';return t+="/>",t}};function K4(e){if(e instanceof st)return e;throw new Error("Expected symbolNode but got "+String(e)+".")}function Z4(e){if(e instanceof Ar)return e;throw new Error("Expected span<HtmlDomNode> but got "+String(e)+".")}var J4=e=>e instanceof Ar||e instanceof wn||e instanceof vr,Wt={"AMS-Regular":{32:[0,0,0,0,.25],65:[0,.68889,0,0,.72222],66:[0,.68889,0,0,.66667],67:[0,.68889,0,0,.72222],68:[0,.68889,0,0,.72222],69:[0,.68889,0,0,.66667],70:[0,.68889,0,0,.61111],71:[0,.68889,0,0,.77778],72:[0,.68889,0,0,.77778],73:[0,.68889,0,0,.38889],74:[.16667,.68889,0,0,.5],75:[0,.68889,0,0,.77778],76:[0,.68889,0,0,.66667],77:[0,.68889,0,0,.94445],78:[0,.68889,0,0,.72222],79:[.16667,.68889,0,0,.77778],80:[0,.68889,0,0,.61111],81:[.16667,.68889,0,0,.77778],82:[0,.68889,0,0,.72222],83:[0,.68889,0,0,.55556],84:[0,.68889,0,0,.66667],85:[0,.68889,0,0,.72222],86:[0,.68889,0,0,.72222],87:[0,.68889,0,0,1],88:[0,.68889,0,0,.72222],89:[0,.68889,0,0,.72222],90:[0,.68889,0,0,.66667],107:[0,.68889,0,0,.55556],160:[0,0,0,0,.25],165:[0,.675,.025,0,.75],174:[.15559,.69224,0,0,.94666],240:[0,.68889,0,0,.55556],295:[0,.68889,0,0,.54028],710:[0,.825,0,0,2.33334],732:[0,.9,0,0,2.33334],770:[0,.825,0,0,2.33334],771:[0,.9,0,0,2.33334],989:[.08167,.58167,0,0,.77778],1008:[0,.43056,.04028,0,.66667],8245:[0,.54986,0,0,.275],8463:[0,.68889,0,0,.54028],8487:[0,.68889,0,0,.72222],8498:[0,.68889,0,0,.55556],8502:[0,.68889,0,0,.66667],8503:[0,.68889,0,0,.44445],8504:[0,.68889,0,0,.66667],8513:[0,.68889,0,0,.63889],8592:[-.03598,.46402,0,0,.5],8594:[-.03598,.46402,0,0,.5],8602:[-.13313,.36687,0,0,1],8603:[-.13313,.36687,0,0,1],8606:[.01354,.52239,0,0,1],8608:[.01354,.52239,0,0,1],8610:[.01354,.52239,0,0,1.11111],8611:[.01354,.52239,0,0,1.11111],8619:[0,.54986,0,0,1],8620:[0,.54986,0,0,1],8621:[-.13313,.37788,0,0,1.38889],8622:[-.13313,.36687,0,0,1],8624:[0,.69224,0,0,.5],8625:[0,.69224,0,0,.5],8630:[0,.43056,0,0,1],8631:[0,.43056,0,0,1],8634:[.08198,.58198,0,0,.77778],8635:[.08198,.58198,0,0,.77778],8638:[.19444,.69224,0,0,.41667],8639:[.19444,.69224,0,0,.41667],8642:[.19444,.69224,0,0,.41667],8643:[.19444,.69224,0,0,.41667],8644:[.1808,.675,0,0,1],8646:[.1808,.675,0,0,1],8647:[.1808,.675,0,0,1],8648:[.19444,.69224,0,0,.83334],8649:[.1808,.675,0,0,1],8650:[.19444,.69224,0,0,.83334],8651:[.01354,.52239,0,0,1],8652:[.01354,.52239,0,0,1],8653:[-.13313,.36687,0,0,1],8654:[-.13313,.36687,0,0,1],8655:[-.13313,.36687,0,0,1],8666:[.13667,.63667,0,0,1],8667:[.13667,.63667,0,0,1],8669:[-.13313,.37788,0,0,1],8672:[-.064,.437,0,0,1.334],8674:[-.064,.437,0,0,1.334],8705:[0,.825,0,0,.5],8708:[0,.68889,0,0,.55556],8709:[.08167,.58167,0,0,.77778],8717:[0,.43056,0,0,.42917],8722:[-.03598,.46402,0,0,.5],8724:[.08198,.69224,0,0,.77778],8726:[.08167,.58167,0,0,.77778],8733:[0,.69224,0,0,.77778],8736:[0,.69224,0,0,.72222],8737:[0,.69224,0,0,.72222],8738:[.03517,.52239,0,0,.72222],8739:[.08167,.58167,0,0,.22222],8740:[.25142,.74111,0,0,.27778],8741:[.08167,.58167,0,0,.38889],8742:[.25142,.74111,0,0,.5],8756:[0,.69224,0,0,.66667],8757:[0,.69224,0,0,.66667],8764:[-.13313,.36687,0,0,.77778],8765:[-.13313,.37788,0,0,.77778],8769:[-.13313,.36687,0,0,.77778],8770:[-.03625,.46375,0,0,.77778],8774:[.30274,.79383,0,0,.77778],8776:[-.01688,.48312,0,0,.77778],8778:[.08167,.58167,0,0,.77778],8782:[.06062,.54986,0,0,.77778],8783:[.06062,.54986,0,0,.77778],8785:[.08198,.58198,0,0,.77778],8786:[.08198,.58198,0,0,.77778],8787:[.08198,.58198,0,0,.77778],8790:[0,.69224,0,0,.77778],8791:[.22958,.72958,0,0,.77778],8796:[.08198,.91667,0,0,.77778],8806:[.25583,.75583,0,0,.77778],8807:[.25583,.75583,0,0,.77778],8808:[.25142,.75726,0,0,.77778],8809:[.25142,.75726,0,0,.77778],8812:[.25583,.75583,0,0,.5],8814:[.20576,.70576,0,0,.77778],8815:[.20576,.70576,0,0,.77778],8816:[.30274,.79383,0,0,.77778],8817:[.30274,.79383,0,0,.77778],8818:[.22958,.72958,0,0,.77778],8819:[.22958,.72958,0,0,.77778],8822:[.1808,.675,0,0,.77778],8823:[.1808,.675,0,0,.77778],8828:[.13667,.63667,0,0,.77778],8829:[.13667,.63667,0,0,.77778],8830:[.22958,.72958,0,0,.77778],8831:[.22958,.72958,0,0,.77778],8832:[.20576,.70576,0,0,.77778],8833:[.20576,.70576,0,0,.77778],8840:[.30274,.79383,0,0,.77778],8841:[.30274,.79383,0,0,.77778],8842:[.13597,.63597,0,0,.77778],8843:[.13597,.63597,0,0,.77778],8847:[.03517,.54986,0,0,.77778],8848:[.03517,.54986,0,0,.77778],8858:[.08198,.58198,0,0,.77778],8859:[.08198,.58198,0,0,.77778],8861:[.08198,.58198,0,0,.77778],8862:[0,.675,0,0,.77778],8863:[0,.675,0,0,.77778],8864:[0,.675,0,0,.77778],8865:[0,.675,0,0,.77778],8872:[0,.69224,0,0,.61111],8873:[0,.69224,0,0,.72222],8874:[0,.69224,0,0,.88889],8876:[0,.68889,0,0,.61111],8877:[0,.68889,0,0,.61111],8878:[0,.68889,0,0,.72222],8879:[0,.68889,0,0,.72222],8882:[.03517,.54986,0,0,.77778],8883:[.03517,.54986,0,0,.77778],8884:[.13667,.63667,0,0,.77778],8885:[.13667,.63667,0,0,.77778],8888:[0,.54986,0,0,1.11111],8890:[.19444,.43056,0,0,.55556],8891:[.19444,.69224,0,0,.61111],8892:[.19444,.69224,0,0,.61111],8901:[0,.54986,0,0,.27778],8903:[.08167,.58167,0,0,.77778],8905:[.08167,.58167,0,0,.77778],8906:[.08167,.58167,0,0,.77778],8907:[0,.69224,0,0,.77778],8908:[0,.69224,0,0,.77778],8909:[-.03598,.46402,0,0,.77778],8910:[0,.54986,0,0,.76042],8911:[0,.54986,0,0,.76042],8912:[.03517,.54986,0,0,.77778],8913:[.03517,.54986,0,0,.77778],8914:[0,.54986,0,0,.66667],8915:[0,.54986,0,0,.66667],8916:[0,.69224,0,0,.66667],8918:[.0391,.5391,0,0,.77778],8919:[.0391,.5391,0,0,.77778],8920:[.03517,.54986,0,0,1.33334],8921:[.03517,.54986,0,0,1.33334],8922:[.38569,.88569,0,0,.77778],8923:[.38569,.88569,0,0,.77778],8926:[.13667,.63667,0,0,.77778],8927:[.13667,.63667,0,0,.77778],8928:[.30274,.79383,0,0,.77778],8929:[.30274,.79383,0,0,.77778],8934:[.23222,.74111,0,0,.77778],8935:[.23222,.74111,0,0,.77778],8936:[.23222,.74111,0,0,.77778],8937:[.23222,.74111,0,0,.77778],8938:[.20576,.70576,0,0,.77778],8939:[.20576,.70576,0,0,.77778],8940:[.30274,.79383,0,0,.77778],8941:[.30274,.79383,0,0,.77778],8994:[.19444,.69224,0,0,.77778],8995:[.19444,.69224,0,0,.77778],9416:[.15559,.69224,0,0,.90222],9484:[0,.69224,0,0,.5],9488:[0,.69224,0,0,.5],9492:[0,.37788,0,0,.5],9496:[0,.37788,0,0,.5],9585:[.19444,.68889,0,0,.88889],9586:[.19444,.74111,0,0,.88889],9632:[0,.675,0,0,.77778],9633:[0,.675,0,0,.77778],9650:[0,.54986,0,0,.72222],9651:[0,.54986,0,0,.72222],9654:[.03517,.54986,0,0,.77778],9660:[0,.54986,0,0,.72222],9661:[0,.54986,0,0,.72222],9664:[.03517,.54986,0,0,.77778],9674:[.11111,.69224,0,0,.66667],9733:[.19444,.69224,0,0,.94445],10003:[0,.69224,0,0,.83334],10016:[0,.69224,0,0,.83334],10731:[.11111,.69224,0,0,.66667],10846:[.19444,.75583,0,0,.61111],10877:[.13667,.63667,0,0,.77778],10878:[.13667,.63667,0,0,.77778],10885:[.25583,.75583,0,0,.77778],10886:[.25583,.75583,0,0,.77778],10887:[.13597,.63597,0,0,.77778],10888:[.13597,.63597,0,0,.77778],10889:[.26167,.75726,0,0,.77778],10890:[.26167,.75726,0,0,.77778],10891:[.48256,.98256,0,0,.77778],10892:[.48256,.98256,0,0,.77778],10901:[.13667,.63667,0,0,.77778],10902:[.13667,.63667,0,0,.77778],10933:[.25142,.75726,0,0,.77778],10934:[.25142,.75726,0,0,.77778],10935:[.26167,.75726,0,0,.77778],10936:[.26167,.75726,0,0,.77778],10937:[.26167,.75726,0,0,.77778],10938:[.26167,.75726,0,0,.77778],10949:[.25583,.75583,0,0,.77778],10950:[.25583,.75583,0,0,.77778],10955:[.28481,.79383,0,0,.77778],10956:[.28481,.79383,0,0,.77778],57350:[.08167,.58167,0,0,.22222],57351:[.08167,.58167,0,0,.38889],57352:[.08167,.58167,0,0,.77778],57353:[0,.43056,.04028,0,.66667],57356:[.25142,.75726,0,0,.77778],57357:[.25142,.75726,0,0,.77778],57358:[.41951,.91951,0,0,.77778],57359:[.30274,.79383,0,0,.77778],57360:[.30274,.79383,0,0,.77778],57361:[.41951,.91951,0,0,.77778],57366:[.25142,.75726,0,0,.77778],57367:[.25142,.75726,0,0,.77778],57368:[.25142,.75726,0,0,.77778],57369:[.25142,.75726,0,0,.77778],57370:[.13597,.63597,0,0,.77778],57371:[.13597,.63597,0,0,.77778]},"Caligraphic-Regular":{32:[0,0,0,0,.25],65:[0,.68333,0,.19445,.79847],66:[0,.68333,.03041,.13889,.65681],67:[0,.68333,.05834,.13889,.52653],68:[0,.68333,.02778,.08334,.77139],69:[0,.68333,.08944,.11111,.52778],70:[0,.68333,.09931,.11111,.71875],71:[.09722,.68333,.0593,.11111,.59487],72:[0,.68333,.00965,.11111,.84452],73:[0,.68333,.07382,0,.54452],74:[.09722,.68333,.18472,.16667,.67778],75:[0,.68333,.01445,.05556,.76195],76:[0,.68333,0,.13889,.68972],77:[0,.68333,0,.13889,1.2009],78:[0,.68333,.14736,.08334,.82049],79:[0,.68333,.02778,.11111,.79611],80:[0,.68333,.08222,.08334,.69556],81:[.09722,.68333,0,.11111,.81667],82:[0,.68333,0,.08334,.8475],83:[0,.68333,.075,.13889,.60556],84:[0,.68333,.25417,0,.54464],85:[0,.68333,.09931,.08334,.62583],86:[0,.68333,.08222,0,.61278],87:[0,.68333,.08222,.08334,.98778],88:[0,.68333,.14643,.13889,.7133],89:[.09722,.68333,.08222,.08334,.66834],90:[0,.68333,.07944,.13889,.72473],160:[0,0,0,0,.25]},"Fraktur-Regular":{32:[0,0,0,0,.25],33:[0,.69141,0,0,.29574],34:[0,.69141,0,0,.21471],38:[0,.69141,0,0,.73786],39:[0,.69141,0,0,.21201],40:[.24982,.74947,0,0,.38865],41:[.24982,.74947,0,0,.38865],42:[0,.62119,0,0,.27764],43:[.08319,.58283,0,0,.75623],44:[0,.10803,0,0,.27764],45:[.08319,.58283,0,0,.75623],46:[0,.10803,0,0,.27764],47:[.24982,.74947,0,0,.50181],48:[0,.47534,0,0,.50181],49:[0,.47534,0,0,.50181],50:[0,.47534,0,0,.50181],51:[.18906,.47534,0,0,.50181],52:[.18906,.47534,0,0,.50181],53:[.18906,.47534,0,0,.50181],54:[0,.69141,0,0,.50181],55:[.18906,.47534,0,0,.50181],56:[0,.69141,0,0,.50181],57:[.18906,.47534,0,0,.50181],58:[0,.47534,0,0,.21606],59:[.12604,.47534,0,0,.21606],61:[-.13099,.36866,0,0,.75623],63:[0,.69141,0,0,.36245],65:[0,.69141,0,0,.7176],66:[0,.69141,0,0,.88397],67:[0,.69141,0,0,.61254],68:[0,.69141,0,0,.83158],69:[0,.69141,0,0,.66278],70:[.12604,.69141,0,0,.61119],71:[0,.69141,0,0,.78539],72:[.06302,.69141,0,0,.7203],73:[0,.69141,0,0,.55448],74:[.12604,.69141,0,0,.55231],75:[0,.69141,0,0,.66845],76:[0,.69141,0,0,.66602],77:[0,.69141,0,0,1.04953],78:[0,.69141,0,0,.83212],79:[0,.69141,0,0,.82699],80:[.18906,.69141,0,0,.82753],81:[.03781,.69141,0,0,.82699],82:[0,.69141,0,0,.82807],83:[0,.69141,0,0,.82861],84:[0,.69141,0,0,.66899],85:[0,.69141,0,0,.64576],86:[0,.69141,0,0,.83131],87:[0,.69141,0,0,1.04602],88:[0,.69141,0,0,.71922],89:[.18906,.69141,0,0,.83293],90:[.12604,.69141,0,0,.60201],91:[.24982,.74947,0,0,.27764],93:[.24982,.74947,0,0,.27764],94:[0,.69141,0,0,.49965],97:[0,.47534,0,0,.50046],98:[0,.69141,0,0,.51315],99:[0,.47534,0,0,.38946],100:[0,.62119,0,0,.49857],101:[0,.47534,0,0,.40053],102:[.18906,.69141,0,0,.32626],103:[.18906,.47534,0,0,.5037],104:[.18906,.69141,0,0,.52126],105:[0,.69141,0,0,.27899],106:[0,.69141,0,0,.28088],107:[0,.69141,0,0,.38946],108:[0,.69141,0,0,.27953],109:[0,.47534,0,0,.76676],110:[0,.47534,0,0,.52666],111:[0,.47534,0,0,.48885],112:[.18906,.52396,0,0,.50046],113:[.18906,.47534,0,0,.48912],114:[0,.47534,0,0,.38919],115:[0,.47534,0,0,.44266],116:[0,.62119,0,0,.33301],117:[0,.47534,0,0,.5172],118:[0,.52396,0,0,.5118],119:[0,.52396,0,0,.77351],120:[.18906,.47534,0,0,.38865],121:[.18906,.47534,0,0,.49884],122:[.18906,.47534,0,0,.39054],160:[0,0,0,0,.25],8216:[0,.69141,0,0,.21471],8217:[0,.69141,0,0,.21471],58112:[0,.62119,0,0,.49749],58113:[0,.62119,0,0,.4983],58114:[.18906,.69141,0,0,.33328],58115:[.18906,.69141,0,0,.32923],58116:[.18906,.47534,0,0,.50343],58117:[0,.69141,0,0,.33301],58118:[0,.62119,0,0,.33409],58119:[0,.47534,0,0,.50073]},"Main-Bold":{32:[0,0,0,0,.25],33:[0,.69444,0,0,.35],34:[0,.69444,0,0,.60278],35:[.19444,.69444,0,0,.95833],36:[.05556,.75,0,0,.575],37:[.05556,.75,0,0,.95833],38:[0,.69444,0,0,.89444],39:[0,.69444,0,0,.31944],40:[.25,.75,0,0,.44722],41:[.25,.75,0,0,.44722],42:[0,.75,0,0,.575],43:[.13333,.63333,0,0,.89444],44:[.19444,.15556,0,0,.31944],45:[0,.44444,0,0,.38333],46:[0,.15556,0,0,.31944],47:[.25,.75,0,0,.575],48:[0,.64444,0,0,.575],49:[0,.64444,0,0,.575],50:[0,.64444,0,0,.575],51:[0,.64444,0,0,.575],52:[0,.64444,0,0,.575],53:[0,.64444,0,0,.575],54:[0,.64444,0,0,.575],55:[0,.64444,0,0,.575],56:[0,.64444,0,0,.575],57:[0,.64444,0,0,.575],58:[0,.44444,0,0,.31944],59:[.19444,.44444,0,0,.31944],60:[.08556,.58556,0,0,.89444],61:[-.10889,.39111,0,0,.89444],62:[.08556,.58556,0,0,.89444],63:[0,.69444,0,0,.54305],64:[0,.69444,0,0,.89444],65:[0,.68611,0,0,.86944],66:[0,.68611,0,0,.81805],67:[0,.68611,0,0,.83055],68:[0,.68611,0,0,.88194],69:[0,.68611,0,0,.75555],70:[0,.68611,0,0,.72361],71:[0,.68611,0,0,.90416],72:[0,.68611,0,0,.9],73:[0,.68611,0,0,.43611],74:[0,.68611,0,0,.59444],75:[0,.68611,0,0,.90138],76:[0,.68611,0,0,.69166],77:[0,.68611,0,0,1.09166],78:[0,.68611,0,0,.9],79:[0,.68611,0,0,.86388],80:[0,.68611,0,0,.78611],81:[.19444,.68611,0,0,.86388],82:[0,.68611,0,0,.8625],83:[0,.68611,0,0,.63889],84:[0,.68611,0,0,.8],85:[0,.68611,0,0,.88472],86:[0,.68611,.01597,0,.86944],87:[0,.68611,.01597,0,1.18888],88:[0,.68611,0,0,.86944],89:[0,.68611,.02875,0,.86944],90:[0,.68611,0,0,.70277],91:[.25,.75,0,0,.31944],92:[.25,.75,0,0,.575],93:[.25,.75,0,0,.31944],94:[0,.69444,0,0,.575],95:[.31,.13444,.03194,0,.575],97:[0,.44444,0,0,.55902],98:[0,.69444,0,0,.63889],99:[0,.44444,0,0,.51111],100:[0,.69444,0,0,.63889],101:[0,.44444,0,0,.52708],102:[0,.69444,.10903,0,.35139],103:[.19444,.44444,.01597,0,.575],104:[0,.69444,0,0,.63889],105:[0,.69444,0,0,.31944],106:[.19444,.69444,0,0,.35139],107:[0,.69444,0,0,.60694],108:[0,.69444,0,0,.31944],109:[0,.44444,0,0,.95833],110:[0,.44444,0,0,.63889],111:[0,.44444,0,0,.575],112:[.19444,.44444,0,0,.63889],113:[.19444,.44444,0,0,.60694],114:[0,.44444,0,0,.47361],115:[0,.44444,0,0,.45361],116:[0,.63492,0,0,.44722],117:[0,.44444,0,0,.63889],118:[0,.44444,.01597,0,.60694],119:[0,.44444,.01597,0,.83055],120:[0,.44444,0,0,.60694],121:[.19444,.44444,.01597,0,.60694],122:[0,.44444,0,0,.51111],123:[.25,.75,0,0,.575],124:[.25,.75,0,0,.31944],125:[.25,.75,0,0,.575],126:[.35,.34444,0,0,.575],160:[0,0,0,0,.25],163:[0,.69444,0,0,.86853],168:[0,.69444,0,0,.575],172:[0,.44444,0,0,.76666],176:[0,.69444,0,0,.86944],177:[.13333,.63333,0,0,.89444],184:[.17014,0,0,0,.51111],198:[0,.68611,0,0,1.04166],215:[.13333,.63333,0,0,.89444],216:[.04861,.73472,0,0,.89444],223:[0,.69444,0,0,.59722],230:[0,.44444,0,0,.83055],247:[.13333,.63333,0,0,.89444],248:[.09722,.54167,0,0,.575],305:[0,.44444,0,0,.31944],338:[0,.68611,0,0,1.16944],339:[0,.44444,0,0,.89444],567:[.19444,.44444,0,0,.35139],710:[0,.69444,0,0,.575],711:[0,.63194,0,0,.575],713:[0,.59611,0,0,.575],714:[0,.69444,0,0,.575],715:[0,.69444,0,0,.575],728:[0,.69444,0,0,.575],729:[0,.69444,0,0,.31944],730:[0,.69444,0,0,.86944],732:[0,.69444,0,0,.575],733:[0,.69444,0,0,.575],915:[0,.68611,0,0,.69166],916:[0,.68611,0,0,.95833],920:[0,.68611,0,0,.89444],923:[0,.68611,0,0,.80555],926:[0,.68611,0,0,.76666],928:[0,.68611,0,0,.9],931:[0,.68611,0,0,.83055],933:[0,.68611,0,0,.89444],934:[0,.68611,0,0,.83055],936:[0,.68611,0,0,.89444],937:[0,.68611,0,0,.83055],8211:[0,.44444,.03194,0,.575],8212:[0,.44444,.03194,0,1.14999],8216:[0,.69444,0,0,.31944],8217:[0,.69444,0,0,.31944],8220:[0,.69444,0,0,.60278],8221:[0,.69444,0,0,.60278],8224:[.19444,.69444,0,0,.51111],8225:[.19444,.69444,0,0,.51111],8242:[0,.55556,0,0,.34444],8407:[0,.72444,.15486,0,.575],8463:[0,.69444,0,0,.66759],8465:[0,.69444,0,0,.83055],8467:[0,.69444,0,0,.47361],8472:[.19444,.44444,0,0,.74027],8476:[0,.69444,0,0,.83055],8501:[0,.69444,0,0,.70277],8592:[-.10889,.39111,0,0,1.14999],8593:[.19444,.69444,0,0,.575],8594:[-.10889,.39111,0,0,1.14999],8595:[.19444,.69444,0,0,.575],8596:[-.10889,.39111,0,0,1.14999],8597:[.25,.75,0,0,.575],8598:[.19444,.69444,0,0,1.14999],8599:[.19444,.69444,0,0,1.14999],8600:[.19444,.69444,0,0,1.14999],8601:[.19444,.69444,0,0,1.14999],8636:[-.10889,.39111,0,0,1.14999],8637:[-.10889,.39111,0,0,1.14999],8640:[-.10889,.39111,0,0,1.14999],8641:[-.10889,.39111,0,0,1.14999],8656:[-.10889,.39111,0,0,1.14999],8657:[.19444,.69444,0,0,.70277],8658:[-.10889,.39111,0,0,1.14999],8659:[.19444,.69444,0,0,.70277],8660:[-.10889,.39111,0,0,1.14999],8661:[.25,.75,0,0,.70277],8704:[0,.69444,0,0,.63889],8706:[0,.69444,.06389,0,.62847],8707:[0,.69444,0,0,.63889],8709:[.05556,.75,0,0,.575],8711:[0,.68611,0,0,.95833],8712:[.08556,.58556,0,0,.76666],8715:[.08556,.58556,0,0,.76666],8722:[.13333,.63333,0,0,.89444],8723:[.13333,.63333,0,0,.89444],8725:[.25,.75,0,0,.575],8726:[.25,.75,0,0,.575],8727:[-.02778,.47222,0,0,.575],8728:[-.02639,.47361,0,0,.575],8729:[-.02639,.47361,0,0,.575],8730:[.18,.82,0,0,.95833],8733:[0,.44444,0,0,.89444],8734:[0,.44444,0,0,1.14999],8736:[0,.69224,0,0,.72222],8739:[.25,.75,0,0,.31944],8741:[.25,.75,0,0,.575],8743:[0,.55556,0,0,.76666],8744:[0,.55556,0,0,.76666],8745:[0,.55556,0,0,.76666],8746:[0,.55556,0,0,.76666],8747:[.19444,.69444,.12778,0,.56875],8764:[-.10889,.39111,0,0,.89444],8768:[.19444,.69444,0,0,.31944],8771:[.00222,.50222,0,0,.89444],8773:[.027,.638,0,0,.894],8776:[.02444,.52444,0,0,.89444],8781:[.00222,.50222,0,0,.89444],8801:[.00222,.50222,0,0,.89444],8804:[.19667,.69667,0,0,.89444],8805:[.19667,.69667,0,0,.89444],8810:[.08556,.58556,0,0,1.14999],8811:[.08556,.58556,0,0,1.14999],8826:[.08556,.58556,0,0,.89444],8827:[.08556,.58556,0,0,.89444],8834:[.08556,.58556,0,0,.89444],8835:[.08556,.58556,0,0,.89444],8838:[.19667,.69667,0,0,.89444],8839:[.19667,.69667,0,0,.89444],8846:[0,.55556,0,0,.76666],8849:[.19667,.69667,0,0,.89444],8850:[.19667,.69667,0,0,.89444],8851:[0,.55556,0,0,.76666],8852:[0,.55556,0,0,.76666],8853:[.13333,.63333,0,0,.89444],8854:[.13333,.63333,0,0,.89444],8855:[.13333,.63333,0,0,.89444],8856:[.13333,.63333,0,0,.89444],8857:[.13333,.63333,0,0,.89444],8866:[0,.69444,0,0,.70277],8867:[0,.69444,0,0,.70277],8868:[0,.69444,0,0,.89444],8869:[0,.69444,0,0,.89444],8900:[-.02639,.47361,0,0,.575],8901:[-.02639,.47361,0,0,.31944],8902:[-.02778,.47222,0,0,.575],8968:[.25,.75,0,0,.51111],8969:[.25,.75,0,0,.51111],8970:[.25,.75,0,0,.51111],8971:[.25,.75,0,0,.51111],8994:[-.13889,.36111,0,0,1.14999],8995:[-.13889,.36111,0,0,1.14999],9651:[.19444,.69444,0,0,1.02222],9657:[-.02778,.47222,0,0,.575],9661:[.19444,.69444,0,0,1.02222],9667:[-.02778,.47222,0,0,.575],9711:[.19444,.69444,0,0,1.14999],9824:[.12963,.69444,0,0,.89444],9825:[.12963,.69444,0,0,.89444],9826:[.12963,.69444,0,0,.89444],9827:[.12963,.69444,0,0,.89444],9837:[0,.75,0,0,.44722],9838:[.19444,.69444,0,0,.44722],9839:[.19444,.69444,0,0,.44722],10216:[.25,.75,0,0,.44722],10217:[.25,.75,0,0,.44722],10815:[0,.68611,0,0,.9],10927:[.19667,.69667,0,0,.89444],10928:[.19667,.69667,0,0,.89444],57376:[.19444,.69444,0,0,0]},"Main-BoldItalic":{32:[0,0,0,0,.25],33:[0,.69444,.11417,0,.38611],34:[0,.69444,.07939,0,.62055],35:[.19444,.69444,.06833,0,.94444],37:[.05556,.75,.12861,0,.94444],38:[0,.69444,.08528,0,.88555],39:[0,.69444,.12945,0,.35555],40:[.25,.75,.15806,0,.47333],41:[.25,.75,.03306,0,.47333],42:[0,.75,.14333,0,.59111],43:[.10333,.60333,.03306,0,.88555],44:[.19444,.14722,0,0,.35555],45:[0,.44444,.02611,0,.41444],46:[0,.14722,0,0,.35555],47:[.25,.75,.15806,0,.59111],48:[0,.64444,.13167,0,.59111],49:[0,.64444,.13167,0,.59111],50:[0,.64444,.13167,0,.59111],51:[0,.64444,.13167,0,.59111],52:[.19444,.64444,.13167,0,.59111],53:[0,.64444,.13167,0,.59111],54:[0,.64444,.13167,0,.59111],55:[.19444,.64444,.13167,0,.59111],56:[0,.64444,.13167,0,.59111],57:[0,.64444,.13167,0,.59111],58:[0,.44444,.06695,0,.35555],59:[.19444,.44444,.06695,0,.35555],61:[-.10889,.39111,.06833,0,.88555],63:[0,.69444,.11472,0,.59111],64:[0,.69444,.09208,0,.88555],65:[0,.68611,0,0,.86555],66:[0,.68611,.0992,0,.81666],67:[0,.68611,.14208,0,.82666],68:[0,.68611,.09062,0,.87555],69:[0,.68611,.11431,0,.75666],70:[0,.68611,.12903,0,.72722],71:[0,.68611,.07347,0,.89527],72:[0,.68611,.17208,0,.8961],73:[0,.68611,.15681,0,.47166],74:[0,.68611,.145,0,.61055],75:[0,.68611,.14208,0,.89499],76:[0,.68611,0,0,.69777],77:[0,.68611,.17208,0,1.07277],78:[0,.68611,.17208,0,.8961],79:[0,.68611,.09062,0,.85499],80:[0,.68611,.0992,0,.78721],81:[.19444,.68611,.09062,0,.85499],82:[0,.68611,.02559,0,.85944],83:[0,.68611,.11264,0,.64999],84:[0,.68611,.12903,0,.7961],85:[0,.68611,.17208,0,.88083],86:[0,.68611,.18625,0,.86555],87:[0,.68611,.18625,0,1.15999],88:[0,.68611,.15681,0,.86555],89:[0,.68611,.19803,0,.86555],90:[0,.68611,.14208,0,.70888],91:[.25,.75,.1875,0,.35611],93:[.25,.75,.09972,0,.35611],94:[0,.69444,.06709,0,.59111],95:[.31,.13444,.09811,0,.59111],97:[0,.44444,.09426,0,.59111],98:[0,.69444,.07861,0,.53222],99:[0,.44444,.05222,0,.53222],100:[0,.69444,.10861,0,.59111],101:[0,.44444,.085,0,.53222],102:[.19444,.69444,.21778,0,.4],103:[.19444,.44444,.105,0,.53222],104:[0,.69444,.09426,0,.59111],105:[0,.69326,.11387,0,.35555],106:[.19444,.69326,.1672,0,.35555],107:[0,.69444,.11111,0,.53222],108:[0,.69444,.10861,0,.29666],109:[0,.44444,.09426,0,.94444],110:[0,.44444,.09426,0,.64999],111:[0,.44444,.07861,0,.59111],112:[.19444,.44444,.07861,0,.59111],113:[.19444,.44444,.105,0,.53222],114:[0,.44444,.11111,0,.50167],115:[0,.44444,.08167,0,.48694],116:[0,.63492,.09639,0,.385],117:[0,.44444,.09426,0,.62055],118:[0,.44444,.11111,0,.53222],119:[0,.44444,.11111,0,.76777],120:[0,.44444,.12583,0,.56055],121:[.19444,.44444,.105,0,.56166],122:[0,.44444,.13889,0,.49055],126:[.35,.34444,.11472,0,.59111],160:[0,0,0,0,.25],168:[0,.69444,.11473,0,.59111],176:[0,.69444,0,0,.94888],184:[.17014,0,0,0,.53222],198:[0,.68611,.11431,0,1.02277],216:[.04861,.73472,.09062,0,.88555],223:[.19444,.69444,.09736,0,.665],230:[0,.44444,.085,0,.82666],248:[.09722,.54167,.09458,0,.59111],305:[0,.44444,.09426,0,.35555],338:[0,.68611,.11431,0,1.14054],339:[0,.44444,.085,0,.82666],567:[.19444,.44444,.04611,0,.385],710:[0,.69444,.06709,0,.59111],711:[0,.63194,.08271,0,.59111],713:[0,.59444,.10444,0,.59111],714:[0,.69444,.08528,0,.59111],715:[0,.69444,0,0,.59111],728:[0,.69444,.10333,0,.59111],729:[0,.69444,.12945,0,.35555],730:[0,.69444,0,0,.94888],732:[0,.69444,.11472,0,.59111],733:[0,.69444,.11472,0,.59111],915:[0,.68611,.12903,0,.69777],916:[0,.68611,0,0,.94444],920:[0,.68611,.09062,0,.88555],923:[0,.68611,0,0,.80666],926:[0,.68611,.15092,0,.76777],928:[0,.68611,.17208,0,.8961],931:[0,.68611,.11431,0,.82666],933:[0,.68611,.10778,0,.88555],934:[0,.68611,.05632,0,.82666],936:[0,.68611,.10778,0,.88555],937:[0,.68611,.0992,0,.82666],8211:[0,.44444,.09811,0,.59111],8212:[0,.44444,.09811,0,1.18221],8216:[0,.69444,.12945,0,.35555],8217:[0,.69444,.12945,0,.35555],8220:[0,.69444,.16772,0,.62055],8221:[0,.69444,.07939,0,.62055]},"Main-Italic":{32:[0,0,0,0,.25],33:[0,.69444,.12417,0,.30667],34:[0,.69444,.06961,0,.51444],35:[.19444,.69444,.06616,0,.81777],37:[.05556,.75,.13639,0,.81777],38:[0,.69444,.09694,0,.76666],39:[0,.69444,.12417,0,.30667],40:[.25,.75,.16194,0,.40889],41:[.25,.75,.03694,0,.40889],42:[0,.75,.14917,0,.51111],43:[.05667,.56167,.03694,0,.76666],44:[.19444,.10556,0,0,.30667],45:[0,.43056,.02826,0,.35778],46:[0,.10556,0,0,.30667],47:[.25,.75,.16194,0,.51111],48:[0,.64444,.13556,0,.51111],49:[0,.64444,.13556,0,.51111],50:[0,.64444,.13556,0,.51111],51:[0,.64444,.13556,0,.51111],52:[.19444,.64444,.13556,0,.51111],53:[0,.64444,.13556,0,.51111],54:[0,.64444,.13556,0,.51111],55:[.19444,.64444,.13556,0,.51111],56:[0,.64444,.13556,0,.51111],57:[0,.64444,.13556,0,.51111],58:[0,.43056,.0582,0,.30667],59:[.19444,.43056,.0582,0,.30667],61:[-.13313,.36687,.06616,0,.76666],63:[0,.69444,.1225,0,.51111],64:[0,.69444,.09597,0,.76666],65:[0,.68333,0,0,.74333],66:[0,.68333,.10257,0,.70389],67:[0,.68333,.14528,0,.71555],68:[0,.68333,.09403,0,.755],69:[0,.68333,.12028,0,.67833],70:[0,.68333,.13305,0,.65277],71:[0,.68333,.08722,0,.77361],72:[0,.68333,.16389,0,.74333],73:[0,.68333,.15806,0,.38555],74:[0,.68333,.14028,0,.525],75:[0,.68333,.14528,0,.76888],76:[0,.68333,0,0,.62722],77:[0,.68333,.16389,0,.89666],78:[0,.68333,.16389,0,.74333],79:[0,.68333,.09403,0,.76666],80:[0,.68333,.10257,0,.67833],81:[.19444,.68333,.09403,0,.76666],82:[0,.68333,.03868,0,.72944],83:[0,.68333,.11972,0,.56222],84:[0,.68333,.13305,0,.71555],85:[0,.68333,.16389,0,.74333],86:[0,.68333,.18361,0,.74333],87:[0,.68333,.18361,0,.99888],88:[0,.68333,.15806,0,.74333],89:[0,.68333,.19383,0,.74333],90:[0,.68333,.14528,0,.61333],91:[.25,.75,.1875,0,.30667],93:[.25,.75,.10528,0,.30667],94:[0,.69444,.06646,0,.51111],95:[.31,.12056,.09208,0,.51111],97:[0,.43056,.07671,0,.51111],98:[0,.69444,.06312,0,.46],99:[0,.43056,.05653,0,.46],100:[0,.69444,.10333,0,.51111],101:[0,.43056,.07514,0,.46],102:[.19444,.69444,.21194,0,.30667],103:[.19444,.43056,.08847,0,.46],104:[0,.69444,.07671,0,.51111],105:[0,.65536,.1019,0,.30667],106:[.19444,.65536,.14467,0,.30667],107:[0,.69444,.10764,0,.46],108:[0,.69444,.10333,0,.25555],109:[0,.43056,.07671,0,.81777],110:[0,.43056,.07671,0,.56222],111:[0,.43056,.06312,0,.51111],112:[.19444,.43056,.06312,0,.51111],113:[.19444,.43056,.08847,0,.46],114:[0,.43056,.10764,0,.42166],115:[0,.43056,.08208,0,.40889],116:[0,.61508,.09486,0,.33222],117:[0,.43056,.07671,0,.53666],118:[0,.43056,.10764,0,.46],119:[0,.43056,.10764,0,.66444],120:[0,.43056,.12042,0,.46389],121:[.19444,.43056,.08847,0,.48555],122:[0,.43056,.12292,0,.40889],126:[.35,.31786,.11585,0,.51111],160:[0,0,0,0,.25],168:[0,.66786,.10474,0,.51111],176:[0,.69444,0,0,.83129],184:[.17014,0,0,0,.46],198:[0,.68333,.12028,0,.88277],216:[.04861,.73194,.09403,0,.76666],223:[.19444,.69444,.10514,0,.53666],230:[0,.43056,.07514,0,.71555],248:[.09722,.52778,.09194,0,.51111],338:[0,.68333,.12028,0,.98499],339:[0,.43056,.07514,0,.71555],710:[0,.69444,.06646,0,.51111],711:[0,.62847,.08295,0,.51111],713:[0,.56167,.10333,0,.51111],714:[0,.69444,.09694,0,.51111],715:[0,.69444,0,0,.51111],728:[0,.69444,.10806,0,.51111],729:[0,.66786,.11752,0,.30667],730:[0,.69444,0,0,.83129],732:[0,.66786,.11585,0,.51111],733:[0,.69444,.1225,0,.51111],915:[0,.68333,.13305,0,.62722],916:[0,.68333,0,0,.81777],920:[0,.68333,.09403,0,.76666],923:[0,.68333,0,0,.69222],926:[0,.68333,.15294,0,.66444],928:[0,.68333,.16389,0,.74333],931:[0,.68333,.12028,0,.71555],933:[0,.68333,.11111,0,.76666],934:[0,.68333,.05986,0,.71555],936:[0,.68333,.11111,0,.76666],937:[0,.68333,.10257,0,.71555],8211:[0,.43056,.09208,0,.51111],8212:[0,.43056,.09208,0,1.02222],8216:[0,.69444,.12417,0,.30667],8217:[0,.69444,.12417,0,.30667],8220:[0,.69444,.1685,0,.51444],8221:[0,.69444,.06961,0,.51444],8463:[0,.68889,0,0,.54028]},"Main-Regular":{32:[0,0,0,0,.25],33:[0,.69444,0,0,.27778],34:[0,.69444,0,0,.5],35:[.19444,.69444,0,0,.83334],36:[.05556,.75,0,0,.5],37:[.05556,.75,0,0,.83334],38:[0,.69444,0,0,.77778],39:[0,.69444,0,0,.27778],40:[.25,.75,0,0,.38889],41:[.25,.75,0,0,.38889],42:[0,.75,0,0,.5],43:[.08333,.58333,0,0,.77778],44:[.19444,.10556,0,0,.27778],45:[0,.43056,0,0,.33333],46:[0,.10556,0,0,.27778],47:[.25,.75,0,0,.5],48:[0,.64444,0,0,.5],49:[0,.64444,0,0,.5],50:[0,.64444,0,0,.5],51:[0,.64444,0,0,.5],52:[0,.64444,0,0,.5],53:[0,.64444,0,0,.5],54:[0,.64444,0,0,.5],55:[0,.64444,0,0,.5],56:[0,.64444,0,0,.5],57:[0,.64444,0,0,.5],58:[0,.43056,0,0,.27778],59:[.19444,.43056,0,0,.27778],60:[.0391,.5391,0,0,.77778],61:[-.13313,.36687,0,0,.77778],62:[.0391,.5391,0,0,.77778],63:[0,.69444,0,0,.47222],64:[0,.69444,0,0,.77778],65:[0,.68333,0,0,.75],66:[0,.68333,0,0,.70834],67:[0,.68333,0,0,.72222],68:[0,.68333,0,0,.76389],69:[0,.68333,0,0,.68056],70:[0,.68333,0,0,.65278],71:[0,.68333,0,0,.78472],72:[0,.68333,0,0,.75],73:[0,.68333,0,0,.36111],74:[0,.68333,0,0,.51389],75:[0,.68333,0,0,.77778],76:[0,.68333,0,0,.625],77:[0,.68333,0,0,.91667],78:[0,.68333,0,0,.75],79:[0,.68333,0,0,.77778],80:[0,.68333,0,0,.68056],81:[.19444,.68333,0,0,.77778],82:[0,.68333,0,0,.73611],83:[0,.68333,0,0,.55556],84:[0,.68333,0,0,.72222],85:[0,.68333,0,0,.75],86:[0,.68333,.01389,0,.75],87:[0,.68333,.01389,0,1.02778],88:[0,.68333,0,0,.75],89:[0,.68333,.025,0,.75],90:[0,.68333,0,0,.61111],91:[.25,.75,0,0,.27778],92:[.25,.75,0,0,.5],93:[.25,.75,0,0,.27778],94:[0,.69444,0,0,.5],95:[.31,.12056,.02778,0,.5],97:[0,.43056,0,0,.5],98:[0,.69444,0,0,.55556],99:[0,.43056,0,0,.44445],100:[0,.69444,0,0,.55556],101:[0,.43056,0,0,.44445],102:[0,.69444,.07778,0,.30556],103:[.19444,.43056,.01389,0,.5],104:[0,.69444,0,0,.55556],105:[0,.66786,0,0,.27778],106:[.19444,.66786,0,0,.30556],107:[0,.69444,0,0,.52778],108:[0,.69444,0,0,.27778],109:[0,.43056,0,0,.83334],110:[0,.43056,0,0,.55556],111:[0,.43056,0,0,.5],112:[.19444,.43056,0,0,.55556],113:[.19444,.43056,0,0,.52778],114:[0,.43056,0,0,.39167],115:[0,.43056,0,0,.39445],116:[0,.61508,0,0,.38889],117:[0,.43056,0,0,.55556],118:[0,.43056,.01389,0,.52778],119:[0,.43056,.01389,0,.72222],120:[0,.43056,0,0,.52778],121:[.19444,.43056,.01389,0,.52778],122:[0,.43056,0,0,.44445],123:[.25,.75,0,0,.5],124:[.25,.75,0,0,.27778],125:[.25,.75,0,0,.5],126:[.35,.31786,0,0,.5],160:[0,0,0,0,.25],163:[0,.69444,0,0,.76909],167:[.19444,.69444,0,0,.44445],168:[0,.66786,0,0,.5],172:[0,.43056,0,0,.66667],176:[0,.69444,0,0,.75],177:[.08333,.58333,0,0,.77778],182:[.19444,.69444,0,0,.61111],184:[.17014,0,0,0,.44445],198:[0,.68333,0,0,.90278],215:[.08333,.58333,0,0,.77778],216:[.04861,.73194,0,0,.77778],223:[0,.69444,0,0,.5],230:[0,.43056,0,0,.72222],247:[.08333,.58333,0,0,.77778],248:[.09722,.52778,0,0,.5],305:[0,.43056,0,0,.27778],338:[0,.68333,0,0,1.01389],339:[0,.43056,0,0,.77778],567:[.19444,.43056,0,0,.30556],710:[0,.69444,0,0,.5],711:[0,.62847,0,0,.5],713:[0,.56778,0,0,.5],714:[0,.69444,0,0,.5],715:[0,.69444,0,0,.5],728:[0,.69444,0,0,.5],729:[0,.66786,0,0,.27778],730:[0,.69444,0,0,.75],732:[0,.66786,0,0,.5],733:[0,.69444,0,0,.5],915:[0,.68333,0,0,.625],916:[0,.68333,0,0,.83334],920:[0,.68333,0,0,.77778],923:[0,.68333,0,0,.69445],926:[0,.68333,0,0,.66667],928:[0,.68333,0,0,.75],931:[0,.68333,0,0,.72222],933:[0,.68333,0,0,.77778],934:[0,.68333,0,0,.72222],936:[0,.68333,0,0,.77778],937:[0,.68333,0,0,.72222],8211:[0,.43056,.02778,0,.5],8212:[0,.43056,.02778,0,1],8216:[0,.69444,0,0,.27778],8217:[0,.69444,0,0,.27778],8220:[0,.69444,0,0,.5],8221:[0,.69444,0,0,.5],8224:[.19444,.69444,0,0,.44445],8225:[.19444,.69444,0,0,.44445],8230:[0,.123,0,0,1.172],8242:[0,.55556,0,0,.275],8407:[0,.71444,.15382,0,.5],8463:[0,.68889,0,0,.54028],8465:[0,.69444,0,0,.72222],8467:[0,.69444,0,.11111,.41667],8472:[.19444,.43056,0,.11111,.63646],8476:[0,.69444,0,0,.72222],8501:[0,.69444,0,0,.61111],8592:[-.13313,.36687,0,0,1],8593:[.19444,.69444,0,0,.5],8594:[-.13313,.36687,0,0,1],8595:[.19444,.69444,0,0,.5],8596:[-.13313,.36687,0,0,1],8597:[.25,.75,0,0,.5],8598:[.19444,.69444,0,0,1],8599:[.19444,.69444,0,0,1],8600:[.19444,.69444,0,0,1],8601:[.19444,.69444,0,0,1],8614:[.011,.511,0,0,1],8617:[.011,.511,0,0,1.126],8618:[.011,.511,0,0,1.126],8636:[-.13313,.36687,0,0,1],8637:[-.13313,.36687,0,0,1],8640:[-.13313,.36687,0,0,1],8641:[-.13313,.36687,0,0,1],8652:[.011,.671,0,0,1],8656:[-.13313,.36687,0,0,1],8657:[.19444,.69444,0,0,.61111],8658:[-.13313,.36687,0,0,1],8659:[.19444,.69444,0,0,.61111],8660:[-.13313,.36687,0,0,1],8661:[.25,.75,0,0,.61111],8704:[0,.69444,0,0,.55556],8706:[0,.69444,.05556,.08334,.5309],8707:[0,.69444,0,0,.55556],8709:[.05556,.75,0,0,.5],8711:[0,.68333,0,0,.83334],8712:[.0391,.5391,0,0,.66667],8715:[.0391,.5391,0,0,.66667],8722:[.08333,.58333,0,0,.77778],8723:[.08333,.58333,0,0,.77778],8725:[.25,.75,0,0,.5],8726:[.25,.75,0,0,.5],8727:[-.03472,.46528,0,0,.5],8728:[-.05555,.44445,0,0,.5],8729:[-.05555,.44445,0,0,.5],8730:[.2,.8,0,0,.83334],8733:[0,.43056,0,0,.77778],8734:[0,.43056,0,0,1],8736:[0,.69224,0,0,.72222],8739:[.25,.75,0,0,.27778],8741:[.25,.75,0,0,.5],8743:[0,.55556,0,0,.66667],8744:[0,.55556,0,0,.66667],8745:[0,.55556,0,0,.66667],8746:[0,.55556,0,0,.66667],8747:[.19444,.69444,.11111,0,.41667],8764:[-.13313,.36687,0,0,.77778],8768:[.19444,.69444,0,0,.27778],8771:[-.03625,.46375,0,0,.77778],8773:[-.022,.589,0,0,.778],8776:[-.01688,.48312,0,0,.77778],8781:[-.03625,.46375,0,0,.77778],8784:[-.133,.673,0,0,.778],8801:[-.03625,.46375,0,0,.77778],8804:[.13597,.63597,0,0,.77778],8805:[.13597,.63597,0,0,.77778],8810:[.0391,.5391,0,0,1],8811:[.0391,.5391,0,0,1],8826:[.0391,.5391,0,0,.77778],8827:[.0391,.5391,0,0,.77778],8834:[.0391,.5391,0,0,.77778],8835:[.0391,.5391,0,0,.77778],8838:[.13597,.63597,0,0,.77778],8839:[.13597,.63597,0,0,.77778],8846:[0,.55556,0,0,.66667],8849:[.13597,.63597,0,0,.77778],8850:[.13597,.63597,0,0,.77778],8851:[0,.55556,0,0,.66667],8852:[0,.55556,0,0,.66667],8853:[.08333,.58333,0,0,.77778],8854:[.08333,.58333,0,0,.77778],8855:[.08333,.58333,0,0,.77778],8856:[.08333,.58333,0,0,.77778],8857:[.08333,.58333,0,0,.77778],8866:[0,.69444,0,0,.61111],8867:[0,.69444,0,0,.61111],8868:[0,.69444,0,0,.77778],8869:[0,.69444,0,0,.77778],8872:[.249,.75,0,0,.867],8900:[-.05555,.44445,0,0,.5],8901:[-.05555,.44445,0,0,.27778],8902:[-.03472,.46528,0,0,.5],8904:[.005,.505,0,0,.9],8942:[.03,.903,0,0,.278],8943:[-.19,.313,0,0,1.172],8945:[-.1,.823,0,0,1.282],8968:[.25,.75,0,0,.44445],8969:[.25,.75,0,0,.44445],8970:[.25,.75,0,0,.44445],8971:[.25,.75,0,0,.44445],8994:[-.14236,.35764,0,0,1],8995:[-.14236,.35764,0,0,1],9136:[.244,.744,0,0,.412],9137:[.244,.745,0,0,.412],9651:[.19444,.69444,0,0,.88889],9657:[-.03472,.46528,0,0,.5],9661:[.19444,.69444,0,0,.88889],9667:[-.03472,.46528,0,0,.5],9711:[.19444,.69444,0,0,1],9824:[.12963,.69444,0,0,.77778],9825:[.12963,.69444,0,0,.77778],9826:[.12963,.69444,0,0,.77778],9827:[.12963,.69444,0,0,.77778],9837:[0,.75,0,0,.38889],9838:[.19444,.69444,0,0,.38889],9839:[.19444,.69444,0,0,.38889],10216:[.25,.75,0,0,.38889],10217:[.25,.75,0,0,.38889],10222:[.244,.744,0,0,.412],10223:[.244,.745,0,0,.412],10229:[.011,.511,0,0,1.609],10230:[.011,.511,0,0,1.638],10231:[.011,.511,0,0,1.859],10232:[.024,.525,0,0,1.609],10233:[.024,.525,0,0,1.638],10234:[.024,.525,0,0,1.858],10236:[.011,.511,0,0,1.638],10815:[0,.68333,0,0,.75],10927:[.13597,.63597,0,0,.77778],10928:[.13597,.63597,0,0,.77778],57376:[.19444,.69444,0,0,0]},"Math-BoldItalic":{32:[0,0,0,0,.25],48:[0,.44444,0,0,.575],49:[0,.44444,0,0,.575],50:[0,.44444,0,0,.575],51:[.19444,.44444,0,0,.575],52:[.19444,.44444,0,0,.575],53:[.19444,.44444,0,0,.575],54:[0,.64444,0,0,.575],55:[.19444,.44444,0,0,.575],56:[0,.64444,0,0,.575],57:[.19444,.44444,0,0,.575],65:[0,.68611,0,0,.86944],66:[0,.68611,.04835,0,.8664],67:[0,.68611,.06979,0,.81694],68:[0,.68611,.03194,0,.93812],69:[0,.68611,.05451,0,.81007],70:[0,.68611,.15972,0,.68889],71:[0,.68611,0,0,.88673],72:[0,.68611,.08229,0,.98229],73:[0,.68611,.07778,0,.51111],74:[0,.68611,.10069,0,.63125],75:[0,.68611,.06979,0,.97118],76:[0,.68611,0,0,.75555],77:[0,.68611,.11424,0,1.14201],78:[0,.68611,.11424,0,.95034],79:[0,.68611,.03194,0,.83666],80:[0,.68611,.15972,0,.72309],81:[.19444,.68611,0,0,.86861],82:[0,.68611,.00421,0,.87235],83:[0,.68611,.05382,0,.69271],84:[0,.68611,.15972,0,.63663],85:[0,.68611,.11424,0,.80027],86:[0,.68611,.25555,0,.67778],87:[0,.68611,.15972,0,1.09305],88:[0,.68611,.07778,0,.94722],89:[0,.68611,.25555,0,.67458],90:[0,.68611,.06979,0,.77257],97:[0,.44444,0,0,.63287],98:[0,.69444,0,0,.52083],99:[0,.44444,0,0,.51342],100:[0,.69444,0,0,.60972],101:[0,.44444,0,0,.55361],102:[.19444,.69444,.11042,0,.56806],103:[.19444,.44444,.03704,0,.5449],104:[0,.69444,0,0,.66759],105:[0,.69326,0,0,.4048],106:[.19444,.69326,.0622,0,.47083],107:[0,.69444,.01852,0,.6037],108:[0,.69444,.0088,0,.34815],109:[0,.44444,0,0,1.0324],110:[0,.44444,0,0,.71296],111:[0,.44444,0,0,.58472],112:[.19444,.44444,0,0,.60092],113:[.19444,.44444,.03704,0,.54213],114:[0,.44444,.03194,0,.5287],115:[0,.44444,0,0,.53125],116:[0,.63492,0,0,.41528],117:[0,.44444,0,0,.68102],118:[0,.44444,.03704,0,.56666],119:[0,.44444,.02778,0,.83148],120:[0,.44444,0,0,.65903],121:[.19444,.44444,.03704,0,.59028],122:[0,.44444,.04213,0,.55509],160:[0,0,0,0,.25],915:[0,.68611,.15972,0,.65694],916:[0,.68611,0,0,.95833],920:[0,.68611,.03194,0,.86722],923:[0,.68611,0,0,.80555],926:[0,.68611,.07458,0,.84125],928:[0,.68611,.08229,0,.98229],931:[0,.68611,.05451,0,.88507],933:[0,.68611,.15972,0,.67083],934:[0,.68611,0,0,.76666],936:[0,.68611,.11653,0,.71402],937:[0,.68611,.04835,0,.8789],945:[0,.44444,0,0,.76064],946:[.19444,.69444,.03403,0,.65972],947:[.19444,.44444,.06389,0,.59003],948:[0,.69444,.03819,0,.52222],949:[0,.44444,0,0,.52882],950:[.19444,.69444,.06215,0,.50833],951:[.19444,.44444,.03704,0,.6],952:[0,.69444,.03194,0,.5618],953:[0,.44444,0,0,.41204],954:[0,.44444,0,0,.66759],955:[0,.69444,0,0,.67083],956:[.19444,.44444,0,0,.70787],957:[0,.44444,.06898,0,.57685],958:[.19444,.69444,.03021,0,.50833],959:[0,.44444,0,0,.58472],960:[0,.44444,.03704,0,.68241],961:[.19444,.44444,0,0,.6118],962:[.09722,.44444,.07917,0,.42361],963:[0,.44444,.03704,0,.68588],964:[0,.44444,.13472,0,.52083],965:[0,.44444,.03704,0,.63055],966:[.19444,.44444,0,0,.74722],967:[.19444,.44444,0,0,.71805],968:[.19444,.69444,.03704,0,.75833],969:[0,.44444,.03704,0,.71782],977:[0,.69444,0,0,.69155],981:[.19444,.69444,0,0,.7125],982:[0,.44444,.03194,0,.975],1009:[.19444,.44444,0,0,.6118],1013:[0,.44444,0,0,.48333],57649:[0,.44444,0,0,.39352],57911:[.19444,.44444,0,0,.43889]},"Math-Italic":{32:[0,0,0,0,.25],48:[0,.43056,0,0,.5],49:[0,.43056,0,0,.5],50:[0,.43056,0,0,.5],51:[.19444,.43056,0,0,.5],52:[.19444,.43056,0,0,.5],53:[.19444,.43056,0,0,.5],54:[0,.64444,0,0,.5],55:[.19444,.43056,0,0,.5],56:[0,.64444,0,0,.5],57:[.19444,.43056,0,0,.5],65:[0,.68333,0,.13889,.75],66:[0,.68333,.05017,.08334,.75851],67:[0,.68333,.07153,.08334,.71472],68:[0,.68333,.02778,.05556,.82792],69:[0,.68333,.05764,.08334,.7382],70:[0,.68333,.13889,.08334,.64306],71:[0,.68333,0,.08334,.78625],72:[0,.68333,.08125,.05556,.83125],73:[0,.68333,.07847,.11111,.43958],74:[0,.68333,.09618,.16667,.55451],75:[0,.68333,.07153,.05556,.84931],76:[0,.68333,0,.02778,.68056],77:[0,.68333,.10903,.08334,.97014],78:[0,.68333,.10903,.08334,.80347],79:[0,.68333,.02778,.08334,.76278],80:[0,.68333,.13889,.08334,.64201],81:[.19444,.68333,0,.08334,.79056],82:[0,.68333,.00773,.08334,.75929],83:[0,.68333,.05764,.08334,.6132],84:[0,.68333,.13889,.08334,.58438],85:[0,.68333,.10903,.02778,.68278],86:[0,.68333,.22222,0,.58333],87:[0,.68333,.13889,0,.94445],88:[0,.68333,.07847,.08334,.82847],89:[0,.68333,.22222,0,.58056],90:[0,.68333,.07153,.08334,.68264],97:[0,.43056,0,0,.52859],98:[0,.69444,0,0,.42917],99:[0,.43056,0,.05556,.43276],100:[0,.69444,0,.16667,.52049],101:[0,.43056,0,.05556,.46563],102:[.19444,.69444,.10764,.16667,.48959],103:[.19444,.43056,.03588,.02778,.47697],104:[0,.69444,0,0,.57616],105:[0,.65952,0,0,.34451],106:[.19444,.65952,.05724,0,.41181],107:[0,.69444,.03148,0,.5206],108:[0,.69444,.01968,.08334,.29838],109:[0,.43056,0,0,.87801],110:[0,.43056,0,0,.60023],111:[0,.43056,0,.05556,.48472],112:[.19444,.43056,0,.08334,.50313],113:[.19444,.43056,.03588,.08334,.44641],114:[0,.43056,.02778,.05556,.45116],115:[0,.43056,0,.05556,.46875],116:[0,.61508,0,.08334,.36111],117:[0,.43056,0,.02778,.57246],118:[0,.43056,.03588,.02778,.48472],119:[0,.43056,.02691,.08334,.71592],120:[0,.43056,0,.02778,.57153],121:[.19444,.43056,.03588,.05556,.49028],122:[0,.43056,.04398,.05556,.46505],160:[0,0,0,0,.25],915:[0,.68333,.13889,.08334,.61528],916:[0,.68333,0,.16667,.83334],920:[0,.68333,.02778,.08334,.76278],923:[0,.68333,0,.16667,.69445],926:[0,.68333,.07569,.08334,.74236],928:[0,.68333,.08125,.05556,.83125],931:[0,.68333,.05764,.08334,.77986],933:[0,.68333,.13889,.05556,.58333],934:[0,.68333,0,.08334,.66667],936:[0,.68333,.11,.05556,.61222],937:[0,.68333,.05017,.08334,.7724],945:[0,.43056,.0037,.02778,.6397],946:[.19444,.69444,.05278,.08334,.56563],947:[.19444,.43056,.05556,0,.51773],948:[0,.69444,.03785,.05556,.44444],949:[0,.43056,0,.08334,.46632],950:[.19444,.69444,.07378,.08334,.4375],951:[.19444,.43056,.03588,.05556,.49653],952:[0,.69444,.02778,.08334,.46944],953:[0,.43056,0,.05556,.35394],954:[0,.43056,0,0,.57616],955:[0,.69444,0,0,.58334],956:[.19444,.43056,0,.02778,.60255],957:[0,.43056,.06366,.02778,.49398],958:[.19444,.69444,.04601,.11111,.4375],959:[0,.43056,0,.05556,.48472],960:[0,.43056,.03588,0,.57003],961:[.19444,.43056,0,.08334,.51702],962:[.09722,.43056,.07986,.08334,.36285],963:[0,.43056,.03588,0,.57141],964:[0,.43056,.1132,.02778,.43715],965:[0,.43056,.03588,.02778,.54028],966:[.19444,.43056,0,.08334,.65417],967:[.19444,.43056,0,.05556,.62569],968:[.19444,.69444,.03588,.11111,.65139],969:[0,.43056,.03588,0,.62245],977:[0,.69444,0,.08334,.59144],981:[.19444,.69444,0,.08334,.59583],982:[0,.43056,.02778,0,.82813],1009:[.19444,.43056,0,.08334,.51702],1013:[0,.43056,0,.05556,.4059],57649:[0,.43056,0,.02778,.32246],57911:[.19444,.43056,0,.08334,.38403]},"SansSerif-Bold":{32:[0,0,0,0,.25],33:[0,.69444,0,0,.36667],34:[0,.69444,0,0,.55834],35:[.19444,.69444,0,0,.91667],36:[.05556,.75,0,0,.55],37:[.05556,.75,0,0,1.02912],38:[0,.69444,0,0,.83056],39:[0,.69444,0,0,.30556],40:[.25,.75,0,0,.42778],41:[.25,.75,0,0,.42778],42:[0,.75,0,0,.55],43:[.11667,.61667,0,0,.85556],44:[.10556,.13056,0,0,.30556],45:[0,.45833,0,0,.36667],46:[0,.13056,0,0,.30556],47:[.25,.75,0,0,.55],48:[0,.69444,0,0,.55],49:[0,.69444,0,0,.55],50:[0,.69444,0,0,.55],51:[0,.69444,0,0,.55],52:[0,.69444,0,0,.55],53:[0,.69444,0,0,.55],54:[0,.69444,0,0,.55],55:[0,.69444,0,0,.55],56:[0,.69444,0,0,.55],57:[0,.69444,0,0,.55],58:[0,.45833,0,0,.30556],59:[.10556,.45833,0,0,.30556],61:[-.09375,.40625,0,0,.85556],63:[0,.69444,0,0,.51945],64:[0,.69444,0,0,.73334],65:[0,.69444,0,0,.73334],66:[0,.69444,0,0,.73334],67:[0,.69444,0,0,.70278],68:[0,.69444,0,0,.79445],69:[0,.69444,0,0,.64167],70:[0,.69444,0,0,.61111],71:[0,.69444,0,0,.73334],72:[0,.69444,0,0,.79445],73:[0,.69444,0,0,.33056],74:[0,.69444,0,0,.51945],75:[0,.69444,0,0,.76389],76:[0,.69444,0,0,.58056],77:[0,.69444,0,0,.97778],78:[0,.69444,0,0,.79445],79:[0,.69444,0,0,.79445],80:[0,.69444,0,0,.70278],81:[.10556,.69444,0,0,.79445],82:[0,.69444,0,0,.70278],83:[0,.69444,0,0,.61111],84:[0,.69444,0,0,.73334],85:[0,.69444,0,0,.76389],86:[0,.69444,.01528,0,.73334],87:[0,.69444,.01528,0,1.03889],88:[0,.69444,0,0,.73334],89:[0,.69444,.0275,0,.73334],90:[0,.69444,0,0,.67223],91:[.25,.75,0,0,.34306],93:[.25,.75,0,0,.34306],94:[0,.69444,0,0,.55],95:[.35,.10833,.03056,0,.55],97:[0,.45833,0,0,.525],98:[0,.69444,0,0,.56111],99:[0,.45833,0,0,.48889],100:[0,.69444,0,0,.56111],101:[0,.45833,0,0,.51111],102:[0,.69444,.07639,0,.33611],103:[.19444,.45833,.01528,0,.55],104:[0,.69444,0,0,.56111],105:[0,.69444,0,0,.25556],106:[.19444,.69444,0,0,.28611],107:[0,.69444,0,0,.53056],108:[0,.69444,0,0,.25556],109:[0,.45833,0,0,.86667],110:[0,.45833,0,0,.56111],111:[0,.45833,0,0,.55],112:[.19444,.45833,0,0,.56111],113:[.19444,.45833,0,0,.56111],114:[0,.45833,.01528,0,.37222],115:[0,.45833,0,0,.42167],116:[0,.58929,0,0,.40417],117:[0,.45833,0,0,.56111],118:[0,.45833,.01528,0,.5],119:[0,.45833,.01528,0,.74445],120:[0,.45833,0,0,.5],121:[.19444,.45833,.01528,0,.5],122:[0,.45833,0,0,.47639],126:[.35,.34444,0,0,.55],160:[0,0,0,0,.25],168:[0,.69444,0,0,.55],176:[0,.69444,0,0,.73334],180:[0,.69444,0,0,.55],184:[.17014,0,0,0,.48889],305:[0,.45833,0,0,.25556],567:[.19444,.45833,0,0,.28611],710:[0,.69444,0,0,.55],711:[0,.63542,0,0,.55],713:[0,.63778,0,0,.55],728:[0,.69444,0,0,.55],729:[0,.69444,0,0,.30556],730:[0,.69444,0,0,.73334],732:[0,.69444,0,0,.55],733:[0,.69444,0,0,.55],915:[0,.69444,0,0,.58056],916:[0,.69444,0,0,.91667],920:[0,.69444,0,0,.85556],923:[0,.69444,0,0,.67223],926:[0,.69444,0,0,.73334],928:[0,.69444,0,0,.79445],931:[0,.69444,0,0,.79445],933:[0,.69444,0,0,.85556],934:[0,.69444,0,0,.79445],936:[0,.69444,0,0,.85556],937:[0,.69444,0,0,.79445],8211:[0,.45833,.03056,0,.55],8212:[0,.45833,.03056,0,1.10001],8216:[0,.69444,0,0,.30556],8217:[0,.69444,0,0,.30556],8220:[0,.69444,0,0,.55834],8221:[0,.69444,0,0,.55834]},"SansSerif-Italic":{32:[0,0,0,0,.25],33:[0,.69444,.05733,0,.31945],34:[0,.69444,.00316,0,.5],35:[.19444,.69444,.05087,0,.83334],36:[.05556,.75,.11156,0,.5],37:[.05556,.75,.03126,0,.83334],38:[0,.69444,.03058,0,.75834],39:[0,.69444,.07816,0,.27778],40:[.25,.75,.13164,0,.38889],41:[.25,.75,.02536,0,.38889],42:[0,.75,.11775,0,.5],43:[.08333,.58333,.02536,0,.77778],44:[.125,.08333,0,0,.27778],45:[0,.44444,.01946,0,.33333],46:[0,.08333,0,0,.27778],47:[.25,.75,.13164,0,.5],48:[0,.65556,.11156,0,.5],49:[0,.65556,.11156,0,.5],50:[0,.65556,.11156,0,.5],51:[0,.65556,.11156,0,.5],52:[0,.65556,.11156,0,.5],53:[0,.65556,.11156,0,.5],54:[0,.65556,.11156,0,.5],55:[0,.65556,.11156,0,.5],56:[0,.65556,.11156,0,.5],57:[0,.65556,.11156,0,.5],58:[0,.44444,.02502,0,.27778],59:[.125,.44444,.02502,0,.27778],61:[-.13,.37,.05087,0,.77778],63:[0,.69444,.11809,0,.47222],64:[0,.69444,.07555,0,.66667],65:[0,.69444,0,0,.66667],66:[0,.69444,.08293,0,.66667],67:[0,.69444,.11983,0,.63889],68:[0,.69444,.07555,0,.72223],69:[0,.69444,.11983,0,.59722],70:[0,.69444,.13372,0,.56945],71:[0,.69444,.11983,0,.66667],72:[0,.69444,.08094,0,.70834],73:[0,.69444,.13372,0,.27778],74:[0,.69444,.08094,0,.47222],75:[0,.69444,.11983,0,.69445],76:[0,.69444,0,0,.54167],77:[0,.69444,.08094,0,.875],78:[0,.69444,.08094,0,.70834],79:[0,.69444,.07555,0,.73611],80:[0,.69444,.08293,0,.63889],81:[.125,.69444,.07555,0,.73611],82:[0,.69444,.08293,0,.64584],83:[0,.69444,.09205,0,.55556],84:[0,.69444,.13372,0,.68056],85:[0,.69444,.08094,0,.6875],86:[0,.69444,.1615,0,.66667],87:[0,.69444,.1615,0,.94445],88:[0,.69444,.13372,0,.66667],89:[0,.69444,.17261,0,.66667],90:[0,.69444,.11983,0,.61111],91:[.25,.75,.15942,0,.28889],93:[.25,.75,.08719,0,.28889],94:[0,.69444,.0799,0,.5],95:[.35,.09444,.08616,0,.5],97:[0,.44444,.00981,0,.48056],98:[0,.69444,.03057,0,.51667],99:[0,.44444,.08336,0,.44445],100:[0,.69444,.09483,0,.51667],101:[0,.44444,.06778,0,.44445],102:[0,.69444,.21705,0,.30556],103:[.19444,.44444,.10836,0,.5],104:[0,.69444,.01778,0,.51667],105:[0,.67937,.09718,0,.23889],106:[.19444,.67937,.09162,0,.26667],107:[0,.69444,.08336,0,.48889],108:[0,.69444,.09483,0,.23889],109:[0,.44444,.01778,0,.79445],110:[0,.44444,.01778,0,.51667],111:[0,.44444,.06613,0,.5],112:[.19444,.44444,.0389,0,.51667],113:[.19444,.44444,.04169,0,.51667],114:[0,.44444,.10836,0,.34167],115:[0,.44444,.0778,0,.38333],116:[0,.57143,.07225,0,.36111],117:[0,.44444,.04169,0,.51667],118:[0,.44444,.10836,0,.46111],119:[0,.44444,.10836,0,.68334],120:[0,.44444,.09169,0,.46111],121:[.19444,.44444,.10836,0,.46111],122:[0,.44444,.08752,0,.43472],126:[.35,.32659,.08826,0,.5],160:[0,0,0,0,.25],168:[0,.67937,.06385,0,.5],176:[0,.69444,0,0,.73752],184:[.17014,0,0,0,.44445],305:[0,.44444,.04169,0,.23889],567:[.19444,.44444,.04169,0,.26667],710:[0,.69444,.0799,0,.5],711:[0,.63194,.08432,0,.5],713:[0,.60889,.08776,0,.5],714:[0,.69444,.09205,0,.5],715:[0,.69444,0,0,.5],728:[0,.69444,.09483,0,.5],729:[0,.67937,.07774,0,.27778],730:[0,.69444,0,0,.73752],732:[0,.67659,.08826,0,.5],733:[0,.69444,.09205,0,.5],915:[0,.69444,.13372,0,.54167],916:[0,.69444,0,0,.83334],920:[0,.69444,.07555,0,.77778],923:[0,.69444,0,0,.61111],926:[0,.69444,.12816,0,.66667],928:[0,.69444,.08094,0,.70834],931:[0,.69444,.11983,0,.72222],933:[0,.69444,.09031,0,.77778],934:[0,.69444,.04603,0,.72222],936:[0,.69444,.09031,0,.77778],937:[0,.69444,.08293,0,.72222],8211:[0,.44444,.08616,0,.5],8212:[0,.44444,.08616,0,1],8216:[0,.69444,.07816,0,.27778],8217:[0,.69444,.07816,0,.27778],8220:[0,.69444,.14205,0,.5],8221:[0,.69444,.00316,0,.5]},"SansSerif-Regular":{32:[0,0,0,0,.25],33:[0,.69444,0,0,.31945],34:[0,.69444,0,0,.5],35:[.19444,.69444,0,0,.83334],36:[.05556,.75,0,0,.5],37:[.05556,.75,0,0,.83334],38:[0,.69444,0,0,.75834],39:[0,.69444,0,0,.27778],40:[.25,.75,0,0,.38889],41:[.25,.75,0,0,.38889],42:[0,.75,0,0,.5],43:[.08333,.58333,0,0,.77778],44:[.125,.08333,0,0,.27778],45:[0,.44444,0,0,.33333],46:[0,.08333,0,0,.27778],47:[.25,.75,0,0,.5],48:[0,.65556,0,0,.5],49:[0,.65556,0,0,.5],50:[0,.65556,0,0,.5],51:[0,.65556,0,0,.5],52:[0,.65556,0,0,.5],53:[0,.65556,0,0,.5],54:[0,.65556,0,0,.5],55:[0,.65556,0,0,.5],56:[0,.65556,0,0,.5],57:[0,.65556,0,0,.5],58:[0,.44444,0,0,.27778],59:[.125,.44444,0,0,.27778],61:[-.13,.37,0,0,.77778],63:[0,.69444,0,0,.47222],64:[0,.69444,0,0,.66667],65:[0,.69444,0,0,.66667],66:[0,.69444,0,0,.66667],67:[0,.69444,0,0,.63889],68:[0,.69444,0,0,.72223],69:[0,.69444,0,0,.59722],70:[0,.69444,0,0,.56945],71:[0,.69444,0,0,.66667],72:[0,.69444,0,0,.70834],73:[0,.69444,0,0,.27778],74:[0,.69444,0,0,.47222],75:[0,.69444,0,0,.69445],76:[0,.69444,0,0,.54167],77:[0,.69444,0,0,.875],78:[0,.69444,0,0,.70834],79:[0,.69444,0,0,.73611],80:[0,.69444,0,0,.63889],81:[.125,.69444,0,0,.73611],82:[0,.69444,0,0,.64584],83:[0,.69444,0,0,.55556],84:[0,.69444,0,0,.68056],85:[0,.69444,0,0,.6875],86:[0,.69444,.01389,0,.66667],87:[0,.69444,.01389,0,.94445],88:[0,.69444,0,0,.66667],89:[0,.69444,.025,0,.66667],90:[0,.69444,0,0,.61111],91:[.25,.75,0,0,.28889],93:[.25,.75,0,0,.28889],94:[0,.69444,0,0,.5],95:[.35,.09444,.02778,0,.5],97:[0,.44444,0,0,.48056],98:[0,.69444,0,0,.51667],99:[0,.44444,0,0,.44445],100:[0,.69444,0,0,.51667],101:[0,.44444,0,0,.44445],102:[0,.69444,.06944,0,.30556],103:[.19444,.44444,.01389,0,.5],104:[0,.69444,0,0,.51667],105:[0,.67937,0,0,.23889],106:[.19444,.67937,0,0,.26667],107:[0,.69444,0,0,.48889],108:[0,.69444,0,0,.23889],109:[0,.44444,0,0,.79445],110:[0,.44444,0,0,.51667],111:[0,.44444,0,0,.5],112:[.19444,.44444,0,0,.51667],113:[.19444,.44444,0,0,.51667],114:[0,.44444,.01389,0,.34167],115:[0,.44444,0,0,.38333],116:[0,.57143,0,0,.36111],117:[0,.44444,0,0,.51667],118:[0,.44444,.01389,0,.46111],119:[0,.44444,.01389,0,.68334],120:[0,.44444,0,0,.46111],121:[.19444,.44444,.01389,0,.46111],122:[0,.44444,0,0,.43472],126:[.35,.32659,0,0,.5],160:[0,0,0,0,.25],168:[0,.67937,0,0,.5],176:[0,.69444,0,0,.66667],184:[.17014,0,0,0,.44445],305:[0,.44444,0,0,.23889],567:[.19444,.44444,0,0,.26667],710:[0,.69444,0,0,.5],711:[0,.63194,0,0,.5],713:[0,.60889,0,0,.5],714:[0,.69444,0,0,.5],715:[0,.69444,0,0,.5],728:[0,.69444,0,0,.5],729:[0,.67937,0,0,.27778],730:[0,.69444,0,0,.66667],732:[0,.67659,0,0,.5],733:[0,.69444,0,0,.5],915:[0,.69444,0,0,.54167],916:[0,.69444,0,0,.83334],920:[0,.69444,0,0,.77778],923:[0,.69444,0,0,.61111],926:[0,.69444,0,0,.66667],928:[0,.69444,0,0,.70834],931:[0,.69444,0,0,.72222],933:[0,.69444,0,0,.77778],934:[0,.69444,0,0,.72222],936:[0,.69444,0,0,.77778],937:[0,.69444,0,0,.72222],8211:[0,.44444,.02778,0,.5],8212:[0,.44444,.02778,0,1],8216:[0,.69444,0,0,.27778],8217:[0,.69444,0,0,.27778],8220:[0,.69444,0,0,.5],8221:[0,.69444,0,0,.5]},"Script-Regular":{32:[0,0,0,0,.25],65:[0,.7,.22925,0,.80253],66:[0,.7,.04087,0,.90757],67:[0,.7,.1689,0,.66619],68:[0,.7,.09371,0,.77443],69:[0,.7,.18583,0,.56162],70:[0,.7,.13634,0,.89544],71:[0,.7,.17322,0,.60961],72:[0,.7,.29694,0,.96919],73:[0,.7,.19189,0,.80907],74:[.27778,.7,.19189,0,1.05159],75:[0,.7,.31259,0,.91364],76:[0,.7,.19189,0,.87373],77:[0,.7,.15981,0,1.08031],78:[0,.7,.3525,0,.9015],79:[0,.7,.08078,0,.73787],80:[0,.7,.08078,0,1.01262],81:[0,.7,.03305,0,.88282],82:[0,.7,.06259,0,.85],83:[0,.7,.19189,0,.86767],84:[0,.7,.29087,0,.74697],85:[0,.7,.25815,0,.79996],86:[0,.7,.27523,0,.62204],87:[0,.7,.27523,0,.80532],88:[0,.7,.26006,0,.94445],89:[0,.7,.2939,0,.70961],90:[0,.7,.24037,0,.8212],160:[0,0,0,0,.25]},"Size1-Regular":{32:[0,0,0,0,.25],40:[.35001,.85,0,0,.45834],41:[.35001,.85,0,0,.45834],47:[.35001,.85,0,0,.57778],91:[.35001,.85,0,0,.41667],92:[.35001,.85,0,0,.57778],93:[.35001,.85,0,0,.41667],123:[.35001,.85,0,0,.58334],125:[.35001,.85,0,0,.58334],160:[0,0,0,0,.25],710:[0,.72222,0,0,.55556],732:[0,.72222,0,0,.55556],770:[0,.72222,0,0,.55556],771:[0,.72222,0,0,.55556],8214:[-99e-5,.601,0,0,.77778],8593:[1e-5,.6,0,0,.66667],8595:[1e-5,.6,0,0,.66667],8657:[1e-5,.6,0,0,.77778],8659:[1e-5,.6,0,0,.77778],8719:[.25001,.75,0,0,.94445],8720:[.25001,.75,0,0,.94445],8721:[.25001,.75,0,0,1.05556],8730:[.35001,.85,0,0,1],8739:[-.00599,.606,0,0,.33333],8741:[-.00599,.606,0,0,.55556],8747:[.30612,.805,.19445,0,.47222],8748:[.306,.805,.19445,0,.47222],8749:[.306,.805,.19445,0,.47222],8750:[.30612,.805,.19445,0,.47222],8896:[.25001,.75,0,0,.83334],8897:[.25001,.75,0,0,.83334],8898:[.25001,.75,0,0,.83334],8899:[.25001,.75,0,0,.83334],8968:[.35001,.85,0,0,.47222],8969:[.35001,.85,0,0,.47222],8970:[.35001,.85,0,0,.47222],8971:[.35001,.85,0,0,.47222],9168:[-99e-5,.601,0,0,.66667],10216:[.35001,.85,0,0,.47222],10217:[.35001,.85,0,0,.47222],10752:[.25001,.75,0,0,1.11111],10753:[.25001,.75,0,0,1.11111],10754:[.25001,.75,0,0,1.11111],10756:[.25001,.75,0,0,.83334],10758:[.25001,.75,0,0,.83334]},"Size2-Regular":{32:[0,0,0,0,.25],40:[.65002,1.15,0,0,.59722],41:[.65002,1.15,0,0,.59722],47:[.65002,1.15,0,0,.81111],91:[.65002,1.15,0,0,.47222],92:[.65002,1.15,0,0,.81111],93:[.65002,1.15,0,0,.47222],123:[.65002,1.15,0,0,.66667],125:[.65002,1.15,0,0,.66667],160:[0,0,0,0,.25],710:[0,.75,0,0,1],732:[0,.75,0,0,1],770:[0,.75,0,0,1],771:[0,.75,0,0,1],8719:[.55001,1.05,0,0,1.27778],8720:[.55001,1.05,0,0,1.27778],8721:[.55001,1.05,0,0,1.44445],8730:[.65002,1.15,0,0,1],8747:[.86225,1.36,.44445,0,.55556],8748:[.862,1.36,.44445,0,.55556],8749:[.862,1.36,.44445,0,.55556],8750:[.86225,1.36,.44445,0,.55556],8896:[.55001,1.05,0,0,1.11111],8897:[.55001,1.05,0,0,1.11111],8898:[.55001,1.05,0,0,1.11111],8899:[.55001,1.05,0,0,1.11111],8968:[.65002,1.15,0,0,.52778],8969:[.65002,1.15,0,0,.52778],8970:[.65002,1.15,0,0,.52778],8971:[.65002,1.15,0,0,.52778],10216:[.65002,1.15,0,0,.61111],10217:[.65002,1.15,0,0,.61111],10752:[.55001,1.05,0,0,1.51112],10753:[.55001,1.05,0,0,1.51112],10754:[.55001,1.05,0,0,1.51112],10756:[.55001,1.05,0,0,1.11111],10758:[.55001,1.05,0,0,1.11111]},"Size3-Regular":{32:[0,0,0,0,.25],40:[.95003,1.45,0,0,.73611],41:[.95003,1.45,0,0,.73611],47:[.95003,1.45,0,0,1.04445],91:[.95003,1.45,0,0,.52778],92:[.95003,1.45,0,0,1.04445],93:[.95003,1.45,0,0,.52778],123:[.95003,1.45,0,0,.75],125:[.95003,1.45,0,0,.75],160:[0,0,0,0,.25],710:[0,.75,0,0,1.44445],732:[0,.75,0,0,1.44445],770:[0,.75,0,0,1.44445],771:[0,.75,0,0,1.44445],8730:[.95003,1.45,0,0,1],8968:[.95003,1.45,0,0,.58334],8969:[.95003,1.45,0,0,.58334],8970:[.95003,1.45,0,0,.58334],8971:[.95003,1.45,0,0,.58334],10216:[.95003,1.45,0,0,.75],10217:[.95003,1.45,0,0,.75]},"Size4-Regular":{32:[0,0,0,0,.25],40:[1.25003,1.75,0,0,.79167],41:[1.25003,1.75,0,0,.79167],47:[1.25003,1.75,0,0,1.27778],91:[1.25003,1.75,0,0,.58334],92:[1.25003,1.75,0,0,1.27778],93:[1.25003,1.75,0,0,.58334],123:[1.25003,1.75,0,0,.80556],125:[1.25003,1.75,0,0,.80556],160:[0,0,0,0,.25],710:[0,.825,0,0,1.8889],732:[0,.825,0,0,1.8889],770:[0,.825,0,0,1.8889],771:[0,.825,0,0,1.8889],8730:[1.25003,1.75,0,0,1],8968:[1.25003,1.75,0,0,.63889],8969:[1.25003,1.75,0,0,.63889],8970:[1.25003,1.75,0,0,.63889],8971:[1.25003,1.75,0,0,.63889],9115:[.64502,1.155,0,0,.875],9116:[1e-5,.6,0,0,.875],9117:[.64502,1.155,0,0,.875],9118:[.64502,1.155,0,0,.875],9119:[1e-5,.6,0,0,.875],9120:[.64502,1.155,0,0,.875],9121:[.64502,1.155,0,0,.66667],9122:[-99e-5,.601,0,0,.66667],9123:[.64502,1.155,0,0,.66667],9124:[.64502,1.155,0,0,.66667],9125:[-99e-5,.601,0,0,.66667],9126:[.64502,1.155,0,0,.66667],9127:[1e-5,.9,0,0,.88889],9128:[.65002,1.15,0,0,.88889],9129:[.90001,0,0,0,.88889],9130:[0,.3,0,0,.88889],9131:[1e-5,.9,0,0,.88889],9132:[.65002,1.15,0,0,.88889],9133:[.90001,0,0,0,.88889],9143:[.88502,.915,0,0,1.05556],10216:[1.25003,1.75,0,0,.80556],10217:[1.25003,1.75,0,0,.80556],57344:[-.00499,.605,0,0,1.05556],57345:[-.00499,.605,0,0,1.05556],57680:[0,.12,0,0,.45],57681:[0,.12,0,0,.45],57682:[0,.12,0,0,.45],57683:[0,.12,0,0,.45]},"Typewriter-Regular":{32:[0,0,0,0,.525],33:[0,.61111,0,0,.525],34:[0,.61111,0,0,.525],35:[0,.61111,0,0,.525],36:[.08333,.69444,0,0,.525],37:[.08333,.69444,0,0,.525],38:[0,.61111,0,0,.525],39:[0,.61111,0,0,.525],40:[.08333,.69444,0,0,.525],41:[.08333,.69444,0,0,.525],42:[0,.52083,0,0,.525],43:[-.08056,.53055,0,0,.525],44:[.13889,.125,0,0,.525],45:[-.08056,.53055,0,0,.525],46:[0,.125,0,0,.525],47:[.08333,.69444,0,0,.525],48:[0,.61111,0,0,.525],49:[0,.61111,0,0,.525],50:[0,.61111,0,0,.525],51:[0,.61111,0,0,.525],52:[0,.61111,0,0,.525],53:[0,.61111,0,0,.525],54:[0,.61111,0,0,.525],55:[0,.61111,0,0,.525],56:[0,.61111,0,0,.525],57:[0,.61111,0,0,.525],58:[0,.43056,0,0,.525],59:[.13889,.43056,0,0,.525],60:[-.05556,.55556,0,0,.525],61:[-.19549,.41562,0,0,.525],62:[-.05556,.55556,0,0,.525],63:[0,.61111,0,0,.525],64:[0,.61111,0,0,.525],65:[0,.61111,0,0,.525],66:[0,.61111,0,0,.525],67:[0,.61111,0,0,.525],68:[0,.61111,0,0,.525],69:[0,.61111,0,0,.525],70:[0,.61111,0,0,.525],71:[0,.61111,0,0,.525],72:[0,.61111,0,0,.525],73:[0,.61111,0,0,.525],74:[0,.61111,0,0,.525],75:[0,.61111,0,0,.525],76:[0,.61111,0,0,.525],77:[0,.61111,0,0,.525],78:[0,.61111,0,0,.525],79:[0,.61111,0,0,.525],80:[0,.61111,0,0,.525],81:[.13889,.61111,0,0,.525],82:[0,.61111,0,0,.525],83:[0,.61111,0,0,.525],84:[0,.61111,0,0,.525],85:[0,.61111,0,0,.525],86:[0,.61111,0,0,.525],87:[0,.61111,0,0,.525],88:[0,.61111,0,0,.525],89:[0,.61111,0,0,.525],90:[0,.61111,0,0,.525],91:[.08333,.69444,0,0,.525],92:[.08333,.69444,0,0,.525],93:[.08333,.69444,0,0,.525],94:[0,.61111,0,0,.525],95:[.09514,0,0,0,.525],96:[0,.61111,0,0,.525],97:[0,.43056,0,0,.525],98:[0,.61111,0,0,.525],99:[0,.43056,0,0,.525],100:[0,.61111,0,0,.525],101:[0,.43056,0,0,.525],102:[0,.61111,0,0,.525],103:[.22222,.43056,0,0,.525],104:[0,.61111,0,0,.525],105:[0,.61111,0,0,.525],106:[.22222,.61111,0,0,.525],107:[0,.61111,0,0,.525],108:[0,.61111,0,0,.525],109:[0,.43056,0,0,.525],110:[0,.43056,0,0,.525],111:[0,.43056,0,0,.525],112:[.22222,.43056,0,0,.525],113:[.22222,.43056,0,0,.525],114:[0,.43056,0,0,.525],115:[0,.43056,0,0,.525],116:[0,.55358,0,0,.525],117:[0,.43056,0,0,.525],118:[0,.43056,0,0,.525],119:[0,.43056,0,0,.525],120:[0,.43056,0,0,.525],121:[.22222,.43056,0,0,.525],122:[0,.43056,0,0,.525],123:[.08333,.69444,0,0,.525],124:[.08333,.69444,0,0,.525],125:[.08333,.69444,0,0,.525],126:[0,.61111,0,0,.525],127:[0,.61111,0,0,.525],160:[0,0,0,0,.525],176:[0,.61111,0,0,.525],184:[.19445,0,0,0,.525],305:[0,.43056,0,0,.525],567:[.22222,.43056,0,0,.525],711:[0,.56597,0,0,.525],713:[0,.56555,0,0,.525],714:[0,.61111,0,0,.525],715:[0,.61111,0,0,.525],728:[0,.61111,0,0,.525],730:[0,.61111,0,0,.525],770:[0,.61111,0,0,.525],771:[0,.61111,0,0,.525],776:[0,.61111,0,0,.525],915:[0,.61111,0,0,.525],916:[0,.61111,0,0,.525],920:[0,.61111,0,0,.525],923:[0,.61111,0,0,.525],926:[0,.61111,0,0,.525],928:[0,.61111,0,0,.525],931:[0,.61111,0,0,.525],933:[0,.61111,0,0,.525],934:[0,.61111,0,0,.525],936:[0,.61111,0,0,.525],937:[0,.61111,0,0,.525],8216:[0,.61111,0,0,.525],8217:[0,.61111,0,0,.525],8242:[0,.61111,0,0,.525],9251:[.11111,.21944,0,0,.525]}},pi={slant:[.25,.25,.25],space:[0,0,0],stretch:[0,0,0],shrink:[0,0,0],xHeight:[.431,.431,.431],quad:[1,1.171,1.472],extraSpace:[0,0,0],num1:[.677,.732,.925],num2:[.394,.384,.387],num3:[.444,.471,.504],denom1:[.686,.752,1.025],denom2:[.345,.344,.532],sup1:[.413,.503,.504],sup2:[.363,.431,.404],sup3:[.289,.286,.294],sub1:[.15,.143,.2],sub2:[.247,.286,.4],supDrop:[.386,.353,.494],subDrop:[.05,.071,.1],delim1:[2.39,1.7,1.98],delim2:[1.01,1.157,1.42],axisHeight:[.25,.25,.25],defaultRuleThickness:[.04,.049,.049],bigOpSpacing1:[.111,.111,.111],bigOpSpacing2:[.166,.166,.166],bigOpSpacing3:[.2,.2,.2],bigOpSpacing4:[.6,.611,.611],bigOpSpacing5:[.1,.143,.143],sqrtRuleThickness:[.04,.04,.04],ptPerEm:[10,10,10],doubleRuleSep:[.2,.2,.2],arrayRuleWidth:[.04,.04,.04],fboxsep:[.3,.3,.3],fboxrule:[.04,.04,.04]},Pp={\u00C5:"A",\u00D0:"D",\u00DE:"o",\u00E5:"a",\u00F0:"d",\u00FE:"o",\u0410:"A",\u0411:"B",\u0412:"B",\u0413:"F",\u0414:"A",\u0415:"E",\u0416:"K",\u0417:"3",\u0418:"N",\u0419:"N",\u041A:"K",\u041B:"N",\u041C:"M",\u041D:"H",\u041E:"O",\u041F:"N",\u0420:"P",\u0421:"C",\u0422:"T",\u0423:"y",\u0424:"O",\u0425:"X",\u0426:"U",\u0427:"h",\u0428:"W",\u0429:"W",\u042A:"B",\u042B:"X",\u042C:"B",\u042D:"3",\u042E:"X",\u042F:"R",\u0430:"a",\u0431:"b",\u0432:"a",\u0433:"r",\u0434:"y",\u0435:"e",\u0436:"m",\u0437:"e",\u0438:"n",\u0439:"n",\u043A:"n",\u043B:"n",\u043C:"m",\u043D:"n",\u043E:"o",\u043F:"n",\u0440:"p",\u0441:"c",\u0442:"o",\u0443:"y",\u0444:"b",\u0445:"x",\u0446:"n",\u0447:"n",\u0448:"w",\u0449:"w",\u044A:"a",\u044B:"m",\u044C:"a",\u044D:"e",\u044E:"m",\u044F:"r"};function ex(e,t){Wt[e]=t}function zs(e,t,r){if(!Wt[t])throw new Error("Font metrics not found for font: "+t+".");var n=e.charCodeAt(0),a=Wt[t][n];if(!a&&e[0]in Pp&&(n=Pp[e[0]].charCodeAt(0),a=Wt[t][n]),!a&&r==="text"&&xd(n)&&(a=Wt[t][77]),a)return{depth:a[0],height:a[1],italic:a[2],skew:a[3],width:a[4]}}var Jl={};function tx(e){var t;if(e>=5?t=0:e>=3?t=1:t=2,!Jl[t]){var r=Jl[t]={cssEmPerMu:pi.quad[t]/18};for(var n in pi)pi.hasOwnProperty(n)&&(r[n]=pi[n][t])}return Jl[t]}var Ae={math:{},text:{}};function d(e,t,r,n,a,i){Ae[e][a]={font:t,group:r,replace:n},i&&n&&(Ae[e][n]=Ae[e][a])}var f="math",H="text",x="main",E="ams",Ce="accent-token",J="bin",ct="close",kn="inner",ie="mathord",Fe="op-token",bt="open",aa="punct",k="rel",or="spacing",N="textord";d(f,x,k,"\u2261","\\equiv",!0);d(f,x,k,"\u227A","\\prec",!0);d(f,x,k,"\u227B","\\succ",!0);d(f,x,k,"\u223C","\\sim",!0);d(f,x,k,"\u22A5","\\perp");d(f,x,k,"\u2AAF","\\preceq",!0);d(f,x,k,"\u2AB0","\\succeq",!0);d(f,x,k,"\u2243","\\simeq",!0);d(f,x,k,"\u2223","\\mid",!0);d(f,x,k,"\u226A","\\ll",!0);d(f,x,k,"\u226B","\\gg",!0);d(f,x,k,"\u224D","\\asymp",!0);d(f,x,k,"\u2225","\\parallel");d(f,x,k,"\u22C8","\\bowtie",!0);d(f,x,k,"\u2323","\\smile",!0);d(f,x,k,"\u2291","\\sqsubseteq",!0);d(f,x,k,"\u2292","\\sqsupseteq",!0);d(f,x,k,"\u2250","\\doteq",!0);d(f,x,k,"\u2322","\\frown",!0);d(f,x,k,"\u220B","\\ni",!0);d(f,x,k,"\u221D","\\propto",!0);d(f,x,k,"\u22A2","\\vdash",!0);d(f,x,k,"\u22A3","\\dashv",!0);d(f,x,k,"\u220B","\\owns");d(f,x,aa,".","\\ldotp");d(f,x,aa,"\u22C5","\\cdotp");d(f,x,aa,"\u22C5","\xB7");d(H,x,N,"\u22C5","\xB7");d(f,x,N,"#","\\#");d(H,x,N,"#","\\#");d(f,x,N,"&","\\&");d(H,x,N,"&","\\&");d(f,x,N,"\u2135","\\aleph",!0);d(f,x,N,"\u2200","\\forall",!0);d(f,x,N,"\u210F","\\hbar",!0);d(f,x,N,"\u2203","\\exists",!0);d(f,x,N,"\u2207","\\nabla",!0);d(f,x,N,"\u266D","\\flat",!0);d(f,x,N,"\u2113","\\ell",!0);d(f,x,N,"\u266E","\\natural",!0);d(f,x,N,"\u2663","\\clubsuit",!0);d(f,x,N,"\u2118","\\wp",!0);d(f,x,N,"\u266F","\\sharp",!0);d(f,x,N,"\u2662","\\diamondsuit",!0);d(f,x,N,"\u211C","\\Re",!0);d(f,x,N,"\u2661","\\heartsuit",!0);d(f,x,N,"\u2111","\\Im",!0);d(f,x,N,"\u2660","\\spadesuit",!0);d(f,x,N,"\xA7","\\S",!0);d(H,x,N,"\xA7","\\S");d(f,x,N,"\xB6","\\P",!0);d(H,x,N,"\xB6","\\P");d(f,x,N,"\u2020","\\dag");d(H,x,N,"\u2020","\\dag");d(H,x,N,"\u2020","\\textdagger");d(f,x,N,"\u2021","\\ddag");d(H,x,N,"\u2021","\\ddag");d(H,x,N,"\u2021","\\textdaggerdbl");d(f,x,ct,"\u23B1","\\rmoustache",!0);d(f,x,bt,"\u23B0","\\lmoustache",!0);d(f,x,ct,"\u27EF","\\rgroup",!0);d(f,x,bt,"\u27EE","\\lgroup",!0);d(f,x,J,"\u2213","\\mp",!0);d(f,x,J,"\u2296","\\ominus",!0);d(f,x,J,"\u228E","\\uplus",!0);d(f,x,J,"\u2293","\\sqcap",!0);d(f,x,J,"\u2217","\\ast");d(f,x,J,"\u2294","\\sqcup",!0);d(f,x,J,"\u25EF","\\bigcirc",!0);d(f,x,J,"\u2219","\\bullet",!0);d(f,x,J,"\u2021","\\ddagger");d(f,x,J,"\u2240","\\wr",!0);d(f,x,J,"\u2A3F","\\amalg");d(f,x,J,"&","\\And");d(f,x,k,"\u27F5","\\longleftarrow",!0);d(f,x,k,"\u21D0","\\Leftarrow",!0);d(f,x,k,"\u27F8","\\Longleftarrow",!0);d(f,x,k,"\u27F6","\\longrightarrow",!0);d(f,x,k,"\u21D2","\\Rightarrow",!0);d(f,x,k,"\u27F9","\\Longrightarrow",!0);d(f,x,k,"\u2194","\\leftrightarrow",!0);d(f,x,k,"\u27F7","\\longleftrightarrow",!0);d(f,x,k,"\u21D4","\\Leftrightarrow",!0);d(f,x,k,"\u27FA","\\Longleftrightarrow",!0);d(f,x,k,"\u21A6","\\mapsto",!0);d(f,x,k,"\u27FC","\\longmapsto",!0);d(f,x,k,"\u2197","\\nearrow",!0);d(f,x,k,"\u21A9","\\hookleftarrow",!0);d(f,x,k,"\u21AA","\\hookrightarrow",!0);d(f,x,k,"\u2198","\\searrow",!0);d(f,x,k,"\u21BC","\\leftharpoonup",!0);d(f,x,k,"\u21C0","\\rightharpoonup",!0);d(f,x,k,"\u2199","\\swarrow",!0);d(f,x,k,"\u21BD","\\leftharpoondown",!0);d(f,x,k,"\u21C1","\\rightharpoondown",!0);d(f,x,k,"\u2196","\\nwarrow",!0);d(f,x,k,"\u21CC","\\rightleftharpoons",!0);d(f,E,k,"\u226E","\\nless",!0);d(f,E,k,"\uE010","\\@nleqslant");d(f,E,k,"\uE011","\\@nleqq");d(f,E,k,"\u2A87","\\lneq",!0);d(f,E,k,"\u2268","\\lneqq",!0);d(f,E,k,"\uE00C","\\@lvertneqq");d(f,E,k,"\u22E6","\\lnsim",!0);d(f,E,k,"\u2A89","\\lnapprox",!0);d(f,E,k,"\u2280","\\nprec",!0);d(f,E,k,"\u22E0","\\npreceq",!0);d(f,E,k,"\u22E8","\\precnsim",!0);d(f,E,k,"\u2AB9","\\precnapprox",!0);d(f,E,k,"\u2241","\\nsim",!0);d(f,E,k,"\uE006","\\@nshortmid");d(f,E,k,"\u2224","\\nmid",!0);d(f,E,k,"\u22AC","\\nvdash",!0);d(f,E,k,"\u22AD","\\nvDash",!0);d(f,E,k,"\u22EA","\\ntriangleleft");d(f,E,k,"\u22EC","\\ntrianglelefteq",!0);d(f,E,k,"\u228A","\\subsetneq",!0);d(f,E,k,"\uE01A","\\@varsubsetneq");d(f,E,k,"\u2ACB","\\subsetneqq",!0);d(f,E,k,"\uE017","\\@varsubsetneqq");d(f,E,k,"\u226F","\\ngtr",!0);d(f,E,k,"\uE00F","\\@ngeqslant");d(f,E,k,"\uE00E","\\@ngeqq");d(f,E,k,"\u2A88","\\gneq",!0);d(f,E,k,"\u2269","\\gneqq",!0);d(f,E,k,"\uE00D","\\@gvertneqq");d(f,E,k,"\u22E7","\\gnsim",!0);d(f,E,k,"\u2A8A","\\gnapprox",!0);d(f,E,k,"\u2281","\\nsucc",!0);d(f,E,k,"\u22E1","\\nsucceq",!0);d(f,E,k,"\u22E9","\\succnsim",!0);d(f,E,k,"\u2ABA","\\succnapprox",!0);d(f,E,k,"\u2246","\\ncong",!0);d(f,E,k,"\uE007","\\@nshortparallel");d(f,E,k,"\u2226","\\nparallel",!0);d(f,E,k,"\u22AF","\\nVDash",!0);d(f,E,k,"\u22EB","\\ntriangleright");d(f,E,k,"\u22ED","\\ntrianglerighteq",!0);d(f,E,k,"\uE018","\\@nsupseteqq");d(f,E,k,"\u228B","\\supsetneq",!0);d(f,E,k,"\uE01B","\\@varsupsetneq");d(f,E,k,"\u2ACC","\\supsetneqq",!0);d(f,E,k,"\uE019","\\@varsupsetneqq");d(f,E,k,"\u22AE","\\nVdash",!0);d(f,E,k,"\u2AB5","\\precneqq",!0);d(f,E,k,"\u2AB6","\\succneqq",!0);d(f,E,k,"\uE016","\\@nsubseteqq");d(f,E,J,"\u22B4","\\unlhd");d(f,E,J,"\u22B5","\\unrhd");d(f,E,k,"\u219A","\\nleftarrow",!0);d(f,E,k,"\u219B","\\nrightarrow",!0);d(f,E,k,"\u21CD","\\nLeftarrow",!0);d(f,E,k,"\u21CF","\\nRightarrow",!0);d(f,E,k,"\u21AE","\\nleftrightarrow",!0);d(f,E,k,"\u21CE","\\nLeftrightarrow",!0);d(f,E,k,"\u25B3","\\vartriangle");d(f,E,N,"\u210F","\\hslash");d(f,E,N,"\u25BD","\\triangledown");d(f,E,N,"\u25CA","\\lozenge");d(f,E,N,"\u24C8","\\circledS");d(f,E,N,"\xAE","\\circledR");d(H,E,N,"\xAE","\\circledR");d(f,E,N,"\u2221","\\measuredangle",!0);d(f,E,N,"\u2204","\\nexists");d(f,E,N,"\u2127","\\mho");d(f,E,N,"\u2132","\\Finv",!0);d(f,E,N,"\u2141","\\Game",!0);d(f,E,N,"\u2035","\\backprime");d(f,E,N,"\u25B2","\\blacktriangle");d(f,E,N,"\u25BC","\\blacktriangledown");d(f,E,N,"\u25A0","\\blacksquare");d(f,E,N,"\u29EB","\\blacklozenge");d(f,E,N,"\u2605","\\bigstar");d(f,E,N,"\u2222","\\sphericalangle",!0);d(f,E,N,"\u2201","\\complement",!0);d(f,E,N,"\xF0","\\eth",!0);d(H,x,N,"\xF0","\xF0");d(f,E,N,"\u2571","\\diagup");d(f,E,N,"\u2572","\\diagdown");d(f,E,N,"\u25A1","\\square");d(f,E,N,"\u25A1","\\Box");d(f,E,N,"\u25CA","\\Diamond");d(f,E,N,"\xA5","\\yen",!0);d(H,E,N,"\xA5","\\yen",!0);d(f,E,N,"\u2713","\\checkmark",!0);d(H,E,N,"\u2713","\\checkmark");d(f,E,N,"\u2136","\\beth",!0);d(f,E,N,"\u2138","\\daleth",!0);d(f,E,N,"\u2137","\\gimel",!0);d(f,E,N,"\u03DD","\\digamma",!0);d(f,E,N,"\u03F0","\\varkappa");d(f,E,bt,"\u250C","\\@ulcorner",!0);d(f,E,ct,"\u2510","\\@urcorner",!0);d(f,E,bt,"\u2514","\\@llcorner",!0);d(f,E,ct,"\u2518","\\@lrcorner",!0);d(f,E,k,"\u2266","\\leqq",!0);d(f,E,k,"\u2A7D","\\leqslant",!0);d(f,E,k,"\u2A95","\\eqslantless",!0);d(f,E,k,"\u2272","\\lesssim",!0);d(f,E,k,"\u2A85","\\lessapprox",!0);d(f,E,k,"\u224A","\\approxeq",!0);d(f,E,J,"\u22D6","\\lessdot");d(f,E,k,"\u22D8","\\lll",!0);d(f,E,k,"\u2276","\\lessgtr",!0);d(f,E,k,"\u22DA","\\lesseqgtr",!0);d(f,E,k,"\u2A8B","\\lesseqqgtr",!0);d(f,E,k,"\u2251","\\doteqdot");d(f,E,k,"\u2253","\\risingdotseq",!0);d(f,E,k,"\u2252","\\fallingdotseq",!0);d(f,E,k,"\u223D","\\backsim",!0);d(f,E,k,"\u22CD","\\backsimeq",!0);d(f,E,k,"\u2AC5","\\subseteqq",!0);d(f,E,k,"\u22D0","\\Subset",!0);d(f,E,k,"\u228F","\\sqsubset",!0);d(f,E,k,"\u227C","\\preccurlyeq",!0);d(f,E,k,"\u22DE","\\curlyeqprec",!0);d(f,E,k,"\u227E","\\precsim",!0);d(f,E,k,"\u2AB7","\\precapprox",!0);d(f,E,k,"\u22B2","\\vartriangleleft");d(f,E,k,"\u22B4","\\trianglelefteq");d(f,E,k,"\u22A8","\\vDash",!0);d(f,E,k,"\u22AA","\\Vvdash",!0);d(f,E,k,"\u2323","\\smallsmile");d(f,E,k,"\u2322","\\smallfrown");d(f,E,k,"\u224F","\\bumpeq",!0);d(f,E,k,"\u224E","\\Bumpeq",!0);d(f,E,k,"\u2267","\\geqq",!0);d(f,E,k,"\u2A7E","\\geqslant",!0);d(f,E,k,"\u2A96","\\eqslantgtr",!0);d(f,E,k,"\u2273","\\gtrsim",!0);d(f,E,k,"\u2A86","\\gtrapprox",!0);d(f,E,J,"\u22D7","\\gtrdot");d(f,E,k,"\u22D9","\\ggg",!0);d(f,E,k,"\u2277","\\gtrless",!0);d(f,E,k,"\u22DB","\\gtreqless",!0);d(f,E,k,"\u2A8C","\\gtreqqless",!0);d(f,E,k,"\u2256","\\eqcirc",!0);d(f,E,k,"\u2257","\\circeq",!0);d(f,E,k,"\u225C","\\triangleq",!0);d(f,E,k,"\u223C","\\thicksim");d(f,E,k,"\u2248","\\thickapprox");d(f,E,k,"\u2AC6","\\supseteqq",!0);d(f,E,k,"\u22D1","\\Supset",!0);d(f,E,k,"\u2290","\\sqsupset",!0);d(f,E,k,"\u227D","\\succcurlyeq",!0);d(f,E,k,"\u22DF","\\curlyeqsucc",!0);d(f,E,k,"\u227F","\\succsim",!0);d(f,E,k,"\u2AB8","\\succapprox",!0);d(f,E,k,"\u22B3","\\vartriangleright");d(f,E,k,"\u22B5","\\trianglerighteq");d(f,E,k,"\u22A9","\\Vdash",!0);d(f,E,k,"\u2223","\\shortmid");d(f,E,k,"\u2225","\\shortparallel");d(f,E,k,"\u226C","\\between",!0);d(f,E,k,"\u22D4","\\pitchfork",!0);d(f,E,k,"\u221D","\\varpropto");d(f,E,k,"\u25C0","\\blacktriangleleft");d(f,E,k,"\u2234","\\therefore",!0);d(f,E,k,"\u220D","\\backepsilon");d(f,E,k,"\u25B6","\\blacktriangleright");d(f,E,k,"\u2235","\\because",!0);d(f,E,k,"\u22D8","\\llless");d(f,E,k,"\u22D9","\\gggtr");d(f,E,J,"\u22B2","\\lhd");d(f,E,J,"\u22B3","\\rhd");d(f,E,k,"\u2242","\\eqsim",!0);d(f,x,k,"\u22C8","\\Join");d(f,E,k,"\u2251","\\Doteq",!0);d(f,E,J,"\u2214","\\dotplus",!0);d(f,E,J,"\u2216","\\smallsetminus");d(f,E,J,"\u22D2","\\Cap",!0);d(f,E,J,"\u22D3","\\Cup",!0);d(f,E,J,"\u2A5E","\\doublebarwedge",!0);d(f,E,J,"\u229F","\\boxminus",!0);d(f,E,J,"\u229E","\\boxplus",!0);d(f,E,J,"\u22C7","\\divideontimes",!0);d(f,E,J,"\u22C9","\\ltimes",!0);d(f,E,J,"\u22CA","\\rtimes",!0);d(f,E,J,"\u22CB","\\leftthreetimes",!0);d(f,E,J,"\u22CC","\\rightthreetimes",!0);d(f,E,J,"\u22CF","\\curlywedge",!0);d(f,E,J,"\u22CE","\\curlyvee",!0);d(f,E,J,"\u229D","\\circleddash",!0);d(f,E,J,"\u229B","\\circledast",!0);d(f,E,J,"\u22C5","\\centerdot");d(f,E,J,"\u22BA","\\intercal",!0);d(f,E,J,"\u22D2","\\doublecap");d(f,E,J,"\u22D3","\\doublecup");d(f,E,J,"\u22A0","\\boxtimes",!0);d(f,E,k,"\u21E2","\\dashrightarrow",!0);d(f,E,k,"\u21E0","\\dashleftarrow",!0);d(f,E,k,"\u21C7","\\leftleftarrows",!0);d(f,E,k,"\u21C6","\\leftrightarrows",!0);d(f,E,k,"\u21DA","\\Lleftarrow",!0);d(f,E,k,"\u219E","\\twoheadleftarrow",!0);d(f,E,k,"\u21A2","\\leftarrowtail",!0);d(f,E,k,"\u21AB","\\looparrowleft",!0);d(f,E,k,"\u21CB","\\leftrightharpoons",!0);d(f,E,k,"\u21B6","\\curvearrowleft",!0);d(f,E,k,"\u21BA","\\circlearrowleft",!0);d(f,E,k,"\u21B0","\\Lsh",!0);d(f,E,k,"\u21C8","\\upuparrows",!0);d(f,E,k,"\u21BF","\\upharpoonleft",!0);d(f,E,k,"\u21C3","\\downharpoonleft",!0);d(f,x,k,"\u22B6","\\origof",!0);d(f,x,k,"\u22B7","\\imageof",!0);d(f,E,k,"\u22B8","\\multimap",!0);d(f,E,k,"\u21AD","\\leftrightsquigarrow",!0);d(f,E,k,"\u21C9","\\rightrightarrows",!0);d(f,E,k,"\u21C4","\\rightleftarrows",!0);d(f,E,k,"\u21A0","\\twoheadrightarrow",!0);d(f,E,k,"\u21A3","\\rightarrowtail",!0);d(f,E,k,"\u21AC","\\looparrowright",!0);d(f,E,k,"\u21B7","\\curvearrowright",!0);d(f,E,k,"\u21BB","\\circlearrowright",!0);d(f,E,k,"\u21B1","\\Rsh",!0);d(f,E,k,"\u21CA","\\downdownarrows",!0);d(f,E,k,"\u21BE","\\upharpoonright",!0);d(f,E,k,"\u21C2","\\downharpoonright",!0);d(f,E,k,"\u21DD","\\rightsquigarrow",!0);d(f,E,k,"\u21DD","\\leadsto");d(f,E,k,"\u21DB","\\Rrightarrow",!0);d(f,E,k,"\u21BE","\\restriction");d(f,x,N,"\u2018","`");d(f,x,N,"$","\\$");d(H,x,N,"$","\\$");d(H,x,N,"$","\\textdollar");d(f,x,N,"%","\\%");d(H,x,N,"%","\\%");d(f,x,N,"_","\\_");d(H,x,N,"_","\\_");d(H,x,N,"_","\\textunderscore");d(f,x,N,"\u2220","\\angle",!0);d(f,x,N,"\u221E","\\infty",!0);d(f,x,N,"\u2032","\\prime");d(f,x,N,"\u25B3","\\triangle");d(f,x,N,"\u0393","\\Gamma",!0);d(f,x,N,"\u0394","\\Delta",!0);d(f,x,N,"\u0398","\\Theta",!0);d(f,x,N,"\u039B","\\Lambda",!0);d(f,x,N,"\u039E","\\Xi",!0);d(f,x,N,"\u03A0","\\Pi",!0);d(f,x,N,"\u03A3","\\Sigma",!0);d(f,x,N,"\u03A5","\\Upsilon",!0);d(f,x,N,"\u03A6","\\Phi",!0);d(f,x,N,"\u03A8","\\Psi",!0);d(f,x,N,"\u03A9","\\Omega",!0);d(f,x,N,"A","\u0391");d(f,x,N,"B","\u0392");d(f,x,N,"E","\u0395");d(f,x,N,"Z","\u0396");d(f,x,N,"H","\u0397");d(f,x,N,"I","\u0399");d(f,x,N,"K","\u039A");d(f,x,N,"M","\u039C");d(f,x,N,"N","\u039D");d(f,x,N,"O","\u039F");d(f,x,N,"P","\u03A1");d(f,x,N,"T","\u03A4");d(f,x,N,"X","\u03A7");d(f,x,N,"\xAC","\\neg",!0);d(f,x,N,"\xAC","\\lnot");d(f,x,N,"\u22A4","\\top");d(f,x,N,"\u22A5","\\bot");d(f,x,N,"\u2205","\\emptyset");d(f,E,N,"\u2205","\\varnothing");d(f,x,ie,"\u03B1","\\alpha",!0);d(f,x,ie,"\u03B2","\\beta",!0);d(f,x,ie,"\u03B3","\\gamma",!0);d(f,x,ie,"\u03B4","\\delta",!0);d(f,x,ie,"\u03F5","\\epsilon",!0);d(f,x,ie,"\u03B6","\\zeta",!0);d(f,x,ie,"\u03B7","\\eta",!0);d(f,x,ie,"\u03B8","\\theta",!0);d(f,x,ie,"\u03B9","\\iota",!0);d(f,x,ie,"\u03BA","\\kappa",!0);d(f,x,ie,"\u03BB","\\lambda",!0);d(f,x,ie,"\u03BC","\\mu",!0);d(f,x,ie,"\u03BD","\\nu",!0);d(f,x,ie,"\u03BE","\\xi",!0);d(f,x,ie,"\u03BF","\\omicron",!0);d(f,x,ie,"\u03C0","\\pi",!0);d(f,x,ie,"\u03C1","\\rho",!0);d(f,x,ie,"\u03C3","\\sigma",!0);d(f,x,ie,"\u03C4","\\tau",!0);d(f,x,ie,"\u03C5","\\upsilon",!0);d(f,x,ie,"\u03D5","\\phi",!0);d(f,x,ie,"\u03C7","\\chi",!0);d(f,x,ie,"\u03C8","\\psi",!0);d(f,x,ie,"\u03C9","\\omega",!0);d(f,x,ie,"\u03B5","\\varepsilon",!0);d(f,x,ie,"\u03D1","\\vartheta",!0);d(f,x,ie,"\u03D6","\\varpi",!0);d(f,x,ie,"\u03F1","\\varrho",!0);d(f,x,ie,"\u03C2","\\varsigma",!0);d(f,x,ie,"\u03C6","\\varphi",!0);d(f,x,J,"\u2217","*",!0);d(f,x,J,"+","+");d(f,x,J,"\u2212","-",!0);d(f,x,J,"\u22C5","\\cdot",!0);d(f,x,J,"\u2218","\\circ",!0);d(f,x,J,"\xF7","\\div",!0);d(f,x,J,"\xB1","\\pm",!0);d(f,x,J,"\xD7","\\times",!0);d(f,x,J,"\u2229","\\cap",!0);d(f,x,J,"\u222A","\\cup",!0);d(f,x,J,"\u2216","\\setminus",!0);d(f,x,J,"\u2227","\\land");d(f,x,J,"\u2228","\\lor");d(f,x,J,"\u2227","\\wedge",!0);d(f,x,J,"\u2228","\\vee",!0);d(f,x,N,"\u221A","\\surd");d(f,x,bt,"\u27E8","\\langle",!0);d(f,x,bt,"\u2223","\\lvert");d(f,x,bt,"\u2225","\\lVert");d(f,x,ct,"?","?");d(f,x,ct,"!","!");d(f,x,ct,"\u27E9","\\rangle",!0);d(f,x,ct,"\u2223","\\rvert");d(f,x,ct,"\u2225","\\rVert");d(f,x,k,"=","=");d(f,x,k,":",":");d(f,x,k,"\u2248","\\approx",!0);d(f,x,k,"\u2245","\\cong",!0);d(f,x,k,"\u2265","\\ge");d(f,x,k,"\u2265","\\geq",!0);d(f,x,k,"\u2190","\\gets");d(f,x,k,">","\\gt",!0);d(f,x,k,"\u2208","\\in",!0);d(f,x,k,"\uE020","\\@not");d(f,x,k,"\u2282","\\subset",!0);d(f,x,k,"\u2283","\\supset",!0);d(f,x,k,"\u2286","\\subseteq",!0);d(f,x,k,"\u2287","\\supseteq",!0);d(f,E,k,"\u2288","\\nsubseteq",!0);d(f,E,k,"\u2289","\\nsupseteq",!0);d(f,x,k,"\u22A8","\\models");d(f,x,k,"\u2190","\\leftarrow",!0);d(f,x,k,"\u2264","\\le");d(f,x,k,"\u2264","\\leq",!0);d(f,x,k,"<","\\lt",!0);d(f,x,k,"\u2192","\\rightarrow",!0);d(f,x,k,"\u2192","\\to");d(f,E,k,"\u2271","\\ngeq",!0);d(f,E,k,"\u2270","\\nleq",!0);d(f,x,or,"\xA0","\\ ");d(f,x,or,"\xA0","\\space");d(f,x,or,"\xA0","\\nobreakspace");d(H,x,or,"\xA0","\\ ");d(H,x,or,"\xA0"," ");d(H,x,or,"\xA0","\\space");d(H,x,or,"\xA0","\\nobreakspace");d(f,x,or,"","\\nobreak");d(f,x,or,"","\\allowbreak");d(f,x,aa,",",",");d(f,x,aa,";",";");d(f,E,J,"\u22BC","\\barwedge",!0);d(f,E,J,"\u22BB","\\veebar",!0);d(f,x,J,"\u2299","\\odot",!0);d(f,x,J,"\u2295","\\oplus",!0);d(f,x,J,"\u2297","\\otimes",!0);d(f,x,N,"\u2202","\\partial",!0);d(f,x,J,"\u2298","\\oslash",!0);d(f,E,J,"\u229A","\\circledcirc",!0);d(f,E,J,"\u22A1","\\boxdot",!0);d(f,x,J,"\u25B3","\\bigtriangleup");d(f,x,J,"\u25BD","\\bigtriangledown");d(f,x,J,"\u2020","\\dagger");d(f,x,J,"\u22C4","\\diamond");d(f,x,J,"\u22C6","\\star");d(f,x,J,"\u25C3","\\triangleleft");d(f,x,J,"\u25B9","\\triangleright");d(f,x,bt,"{","\\{");d(H,x,N,"{","\\{");d(H,x,N,"{","\\textbraceleft");d(f,x,ct,"}","\\}");d(H,x,N,"}","\\}");d(H,x,N,"}","\\textbraceright");d(f,x,bt,"{","\\lbrace");d(f,x,ct,"}","\\rbrace");d(f,x,bt,"[","\\lbrack",!0);d(H,x,N,"[","\\lbrack",!0);d(f,x,ct,"]","\\rbrack",!0);d(H,x,N,"]","\\rbrack",!0);d(f,x,bt,"(","\\lparen",!0);d(f,x,ct,")","\\rparen",!0);d(H,x,N,"<","\\textless",!0);d(H,x,N,">","\\textgreater",!0);d(f,x,bt,"\u230A","\\lfloor",!0);d(f,x,ct,"\u230B","\\rfloor",!0);d(f,x,bt,"\u2308","\\lceil",!0);d(f,x,ct,"\u2309","\\rceil",!0);d(f,x,N,"\\","\\backslash");d(f,x,N,"\u2223","|");d(f,x,N,"\u2223","\\vert");d(H,x,N,"|","\\textbar",!0);d(f,x,N,"\u2225","\\|");d(f,x,N,"\u2225","\\Vert");d(H,x,N,"\u2225","\\textbardbl");d(H,x,N,"~","\\textasciitilde");d(H,x,N,"\\","\\textbackslash");d(H,x,N,"^","\\textasciicircum");d(f,x,k,"\u2191","\\uparrow",!0);d(f,x,k,"\u21D1","\\Uparrow",!0);d(f,x,k,"\u2193","\\downarrow",!0);d(f,x,k,"\u21D3","\\Downarrow",!0);d(f,x,k,"\u2195","\\updownarrow",!0);d(f,x,k,"\u21D5","\\Updownarrow",!0);d(f,x,Fe,"\u2210","\\coprod");d(f,x,Fe,"\u22C1","\\bigvee");d(f,x,Fe,"\u22C0","\\bigwedge");d(f,x,Fe,"\u2A04","\\biguplus");d(f,x,Fe,"\u22C2","\\bigcap");d(f,x,Fe,"\u22C3","\\bigcup");d(f,x,Fe,"\u222B","\\int");d(f,x,Fe,"\u222B","\\intop");d(f,x,Fe,"\u222C","\\iint");d(f,x,Fe,"\u222D","\\iiint");d(f,x,Fe,"\u220F","\\prod");d(f,x,Fe,"\u2211","\\sum");d(f,x,Fe,"\u2A02","\\bigotimes");d(f,x,Fe,"\u2A01","\\bigoplus");d(f,x,Fe,"\u2A00","\\bigodot");d(f,x,Fe,"\u222E","\\oint");d(f,x,Fe,"\u222F","\\oiint");d(f,x,Fe,"\u2230","\\oiiint");d(f,x,Fe,"\u2A06","\\bigsqcup");d(f,x,Fe,"\u222B","\\smallint");d(H,x,kn,"\u2026","\\textellipsis");d(f,x,kn,"\u2026","\\mathellipsis");d(H,x,kn,"\u2026","\\ldots",!0);d(f,x,kn,"\u2026","\\ldots",!0);d(f,x,kn,"\u22EF","\\@cdots",!0);d(f,x,kn,"\u22F1","\\ddots",!0);d(f,x,N,"\u22EE","\\varvdots");d(H,x,N,"\u22EE","\\varvdots");d(f,x,Ce,"\u02CA","\\acute");d(f,x,Ce,"\u02CB","\\grave");d(f,x,Ce,"\xA8","\\ddot");d(f,x,Ce,"~","\\tilde");d(f,x,Ce,"\u02C9","\\bar");d(f,x,Ce,"\u02D8","\\breve");d(f,x,Ce,"\u02C7","\\check");d(f,x,Ce,"^","\\hat");d(f,x,Ce,"\u20D7","\\vec");d(f,x,Ce,"\u02D9","\\dot");d(f,x,Ce,"\u02DA","\\mathring");d(f,x,ie,"\uE131","\\@imath");d(f,x,ie,"\uE237","\\@jmath");d(f,x,N,"\u0131","\u0131");d(f,x,N,"\u0237","\u0237");d(H,x,N,"\u0131","\\i",!0);d(H,x,N,"\u0237","\\j",!0);d(H,x,N,"\xDF","\\ss",!0);d(H,x,N,"\xE6","\\ae",!0);d(H,x,N,"\u0153","\\oe",!0);d(H,x,N,"\xF8","\\o",!0);d(H,x,N,"\xC6","\\AE",!0);d(H,x,N,"\u0152","\\OE",!0);d(H,x,N,"\xD8","\\O",!0);d(H,x,Ce,"\u02CA","\\'");d(H,x,Ce,"\u02CB","\\`");d(H,x,Ce,"\u02C6","\\^");d(H,x,Ce,"\u02DC","\\~");d(H,x,Ce,"\u02C9","\\=");d(H,x,Ce,"\u02D8","\\u");d(H,x,Ce,"\u02D9","\\.");d(H,x,Ce,"\xB8","\\c");d(H,x,Ce,"\u02DA","\\r");d(H,x,Ce,"\u02C7","\\v");d(H,x,Ce,"\xA8",'\\"');d(H,x,Ce,"\u02DD","\\H");d(H,x,Ce,"\u25EF","\\textcircled");var Ed={"--":!0,"---":!0,"``":!0,"''":!0};d(H,x,N,"\u2013","--",!0);d(H,x,N,"\u2013","\\textendash");d(H,x,N,"\u2014","---",!0);d(H,x,N,"\u2014","\\textemdash");d(H,x,N,"\u2018","`",!0);d(H,x,N,"\u2018","\\textquoteleft");d(H,x,N,"\u2019","'",!0);d(H,x,N,"\u2019","\\textquoteright");d(H,x,N,"\u201C","``",!0);d(H,x,N,"\u201C","\\textquotedblleft");d(H,x,N,"\u201D","''",!0);d(H,x,N,"\u201D","\\textquotedblright");d(f,x,N,"\xB0","\\degree",!0);d(H,x,N,"\xB0","\\degree");d(H,x,N,"\xB0","\\textdegree",!0);d(f,x,N,"\xA3","\\pounds");d(f,x,N,"\xA3","\\mathsterling",!0);d(H,x,N,"\xA3","\\pounds");d(H,x,N,"\xA3","\\textsterling",!0);d(f,E,N,"\u2720","\\maltese");d(H,E,N,"\u2720","\\maltese");var Bp='0123456789/@."';for(di=0;di<Bp.length;di++)es=Bp.charAt(di),d(f,x,N,es,es);var es,di,Fp='0123456789!@*()-=+";:?/.,';for(hi=0;hi<Fp.length;hi++)ts=Fp.charAt(hi),d(H,x,N,ts,ts);var ts,hi,vi="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";for(fi=0;fi<vi.length;fi++)$n=vi.charAt(fi),d(f,x,ie,$n,$n),d(H,x,N,$n,$n);var $n,fi;d(f,E,N,"C","\u2102");d(H,E,N,"C","\u2102");d(f,E,N,"H","\u210D");d(H,E,N,"H","\u210D");d(f,E,N,"N","\u2115");d(H,E,N,"N","\u2115");d(f,E,N,"P","\u2119");d(H,E,N,"P","\u2119");d(f,E,N,"Q","\u211A");d(H,E,N,"Q","\u211A");d(f,E,N,"R","\u211D");d(H,E,N,"R","\u211D");d(f,E,N,"Z","\u2124");d(H,E,N,"Z","\u2124");d(f,x,ie,"h","\u210E");d(H,x,ie,"h","\u210E");var ue;for(Ze=0;Ze<vi.length;Ze++)_e=vi.charAt(Ze),ue=String.fromCharCode(55349,56320+Ze),d(f,x,ie,_e,ue),d(H,x,N,_e,ue),ue=String.fromCharCode(55349,56372+Ze),d(f,x,ie,_e,ue),d(H,x,N,_e,ue),ue=String.fromCharCode(55349,56424+Ze),d(f,x,ie,_e,ue),d(H,x,N,_e,ue),ue=String.fromCharCode(55349,56580+Ze),d(f,x,ie,_e,ue),d(H,x,N,_e,ue),ue=String.fromCharCode(55349,56684+Ze),d(f,x,ie,_e,ue),d(H,x,N,_e,ue),ue=String.fromCharCode(55349,56736+Ze),d(f,x,ie,_e,ue),d(H,x,N,_e,ue),ue=String.fromCharCode(55349,56788+Ze),d(f,x,ie,_e,ue),d(H,x,N,_e,ue),ue=String.fromCharCode(55349,56840+Ze),d(f,x,ie,_e,ue),d(H,x,N,_e,ue),ue=String.fromCharCode(55349,56944+Ze),d(f,x,ie,_e,ue),d(H,x,N,_e,ue),Ze<26&&(ue=String.fromCharCode(55349,56632+Ze),d(f,x,ie,_e,ue),d(H,x,N,_e,ue),ue=String.fromCharCode(55349,56476+Ze),d(f,x,ie,_e,ue),d(H,x,N,_e,ue));var _e,Ze;ue=String.fromCharCode(55349,56668);d(f,x,ie,"k",ue);d(H,x,N,"k",ue);for(Er=0;Er<10;Er++)rr=Er.toString(),ue=String.fromCharCode(55349,57294+Er),d(f,x,ie,rr,ue),d(H,x,N,rr,ue),ue=String.fromCharCode(55349,57314+Er),d(f,x,ie,rr,ue),d(H,x,N,rr,ue),ue=String.fromCharCode(55349,57324+Er),d(f,x,ie,rr,ue),d(H,x,N,rr,ue),ue=String.fromCharCode(55349,57334+Er),d(f,x,ie,rr,ue),d(H,x,N,rr,ue);var rr,Er,xs="\xD0\xDE\xFE";for(mi=0;mi<xs.length;mi++)Kn=xs.charAt(mi),d(f,x,ie,Kn,Kn),d(H,x,N,Kn,Kn);var Kn,mi,bs={mathClass:"mathbf",textClass:"textbf",font:"Main-Bold"},Hp={mathClass:"mathnormal",textClass:"textit",font:"Math-Italic"},Up={mathClass:"boldsymbol",textClass:"boldsymbol",font:"Main-BoldItalic"},rx={mathClass:"mathscr",textClass:"textscr",font:"Script-Regular"},Vr={mathClass:"",textClass:"",font:""},qp={mathClass:"mathfrak",textClass:"textfrak",font:"Fraktur-Regular"},Wp={mathClass:"mathbb",textClass:"textbb",font:"AMS-Regular"},Yp={mathClass:"mathboldfrak",textClass:"textboldfrak",font:"Fraktur-Regular"},ws={mathClass:"mathsf",textClass:"textsf",font:"SansSerif-Regular"},ys={mathClass:"mathboldsf",textClass:"textboldsf",font:"SansSerif-Bold"},Vp={mathClass:"mathitsf",textClass:"textitsf",font:"SansSerif-Italic"},Ts={mathClass:"mathtt",textClass:"texttt",font:"Typewriter-Regular"},Gp=[bs,bs,Hp,Hp,Up,Up,rx,Vr,Vr,Vr,qp,qp,Wp,Wp,Yp,Yp,ws,ws,ys,ys,Vp,Vp,Vr,Vr,Ts,Ts],nx=[bs,Vr,ws,ys,Ts],ax=e=>{var t=e.charCodeAt(0),r=e.charCodeAt(1),n=(t-55296)*1024+(r-56320)+65536;if(119808<=n&&n<120484){var a=Math.floor((n-119808)/26);return Gp[a]}else if(120782<=n&&n<=120831){var i=Math.floor((n-120782)/10);return nx[i]}else{if(n===120485||n===120486)return Gp[0];if(120486<n&&n<120782)return Vr;throw new Y("Unsupported character: "+e)}},Ni=function(t,r,n){if(Ae[n][t]){var a=Ae[n][t].replace;a&&(t=a)}return{value:t,metrics:zs(t,r,n)}},it=function(t,r,n,a,i){var o=Ni(t,r,n),l=o.metrics;t=o.value;var s;if(l){var u=l.italic;(n==="text"||a&&a.font==="mathit")&&(u=0),s=new st(t,l.height,l.depth,u,l.skew,l.width,i)}else typeof console!="undefined"&&console.warn("No character metrics "+("for '"+t+"' in style '"+r+"' and mode '"+n+"'")),s=new st(t,0,0,0,0,0,i);if(a){s.maxFontSize=a.sizeMultiplier,a.style.isTight()&&s.classes.push("mtight");var p=a.getColor();p&&(s.style.color=p)}return s},Ps=function(t,r,n,a){return a===void 0&&(a=[]),n.font==="boldsymbol"&&Ni(t,"Main-Bold",r).metrics?it(t,"Main-Bold",r,n,a.concat(["mathbf"])):t==="\\"||Ae[r][t].font==="main"?it(t,"Main-Regular",r,n,a):it(t,"AMS-Regular",r,n,a.concat(["amsrm"]))},ix=function(t,r,n){return n!=="textord"&&Ni(t,"Math-BoldItalic",r).metrics?{fontName:"Math-BoldItalic",fontClass:"boldsymbol"}:{fontName:"Main-Bold",fontClass:"mathbf"}},Di=function(t,r,n){var a=t.mode,i=t.text,o=["mord"],{font:l,fontFamily:s,fontWeight:u,fontShape:p}=r,h=a==="math"||a==="text"&&!!l,m=h?l:s,g="",y="";if(i.charCodeAt(0)===55349){var S=ax(i);g=S.font,y=S[a+"Class"]}if(g)return it(i,g,a,r,o.concat(y));if(m){var _,A;if(m==="boldsymbol"){var D=ix(i,a,n);_=D.fontName,A=[D.fontClass]}else h?(_=Es[l].fontName,A=[l]):(_=gi(s,u,p),A=[s,u,p]);if(Ni(i,_,a).metrics)return it(i,_,a,r,o.concat(A));if(Ed.hasOwnProperty(i)&&_.slice(0,10)==="Typewriter"){for(var z=[],Q=0;Q<i.length;Q++)z.push(it(i[Q],_,a,r,o.concat(A)));return lr(z)}}if(n==="mathord")return it(i,"Math-Italic",a,r,o.concat(["mathnormal"]));if(n==="textord"){var G=Ae[a][i]&&Ae[a][i].font;if(G==="ams"){var L=gi("amsrm",u,p);return it(i,L,a,r,o.concat("amsrm",u,p))}else if(G==="main"||!G){var K=gi("textrm",u,p);return it(i,K,a,r,o.concat(u,p))}else{var re=gi(G,u,p);return it(i,re,a,r,o.concat(re,u,p))}}else throw new Error("unexpected type: "+n+" in makeOrd")},ox=(e,t)=>{if(Sr(e.classes)!==Sr(t.classes)||e.skew!==t.skew||e.maxFontSize!==t.maxFontSize||e.italic!==0&&e.hasClass("mathnormal"))return!1;if(e.classes.length===1){var r=e.classes[0];if(r==="mbin"||r==="mord")return!1}for(var n of Object.keys(e.style))if(e.style[n]!==t.style[n])return!1;for(var a of Object.keys(t.style))if(e.style[a]!==t.style[a])return!1;return!0},kd=e=>{for(var t=0;t<e.length-1;t++){var r=e[t],n=e[t+1];r instanceof st&&n instanceof st&&ox(r,n)&&(r.text+=n.text,r.height=Math.max(r.height,n.height),r.depth=Math.max(r.depth,n.depth),r.italic=n.italic,e.splice(t+1,1),t--)}return e},Bs=function(t){for(var r=0,n=0,a=0,i=0;i<t.children.length;i++){var o=t.children[i];o.height>r&&(r=o.height),o.depth>n&&(n=o.depth),o.maxFontSize>a&&(a=o.maxFontSize)}t.height=r,t.depth=n,t.maxFontSize=a},U=function(t,r,n,a){var i=new Ar(t,r,n,a);return Bs(i),i},Cr=(e,t,r,n)=>new Ar(e,t,r,n),yn=function(t,r,n){var a=U([t],[],r);return a.height=Math.max(n||r.fontMetrics().defaultRuleThickness,r.minRuleThickness),a.style.borderBottomWidth=X(a.height),a.maxFontSize=1,a},lx=function(t,r,n,a){var i=new wn(t,r,n,a);return Bs(i),i},lr=function(t){var r=new vr(t);return Bs(r),r},Tn=function(t,r){return t instanceof vr?U([],[t],r):t},sx=function(t){if(t.positionType==="individualShift"){for(var r=t.children,n=[r[0]],a=-r[0].shift-r[0].elem.depth,i=a,o=1;o<r.length;o++){var l=-r[o].shift-i-r[o].elem.depth,s=l-(r[o-1].elem.height+r[o-1].elem.depth);i=i+l,n.push({type:"kern",size:s}),n.push(r[o])}return{children:n,depth:a}}var u;if(t.positionType==="top"){for(var p=t.positionData,h=0;h<t.children.length;h++){var m=t.children[h];p-=m.type==="kern"?m.size:m.elem.height+m.elem.depth}u=p}else if(t.positionType==="bottom")u=-t.positionData;else{var g=t.children[0];if(g.type!=="elem")throw new Error('First child must have type "elem".');if(t.positionType==="shift")u=-g.elem.depth-t.positionData;else if(t.positionType==="firstBaseline")u=-g.elem.depth;else throw new Error("Invalid positionType "+t.positionType+".")}return{children:t.children,depth:u}},we=function(t,r){for(var{children:n,depth:a}=sx(t),i=0,o=0;o<n.length;o++){var l=n[o];if(l.type==="elem"){var s=l.elem;i=Math.max(i,s.maxFontSize,s.height)}}i+=2;var u=U(["pstrut"],[]);u.style.height=X(i);for(var p=[],h=a,m=a,g=a,y=0;y<n.length;y++){var S=n[y];if(S.type==="kern")g+=S.size;else{var _=S.elem,A=S.wrapperClasses||[],D=S.wrapperStyle||{},z=U(A,[u,_],void 0,D);z.style.top=X(-i-g-_.depth),S.marginLeft&&(z.style.marginLeft=S.marginLeft),S.marginRight&&(z.style.marginRight=S.marginRight),p.push(z),g+=_.height+_.depth}h=Math.min(h,g),m=Math.max(m,g)}var Q=U(["vlist"],p);Q.style.height=X(m);var G;if(h<0){var L=U([],[]),K=U(["vlist"],[L]);K.style.height=X(-h);var re=U(["vlist-s"],[new st("\u200B")]);G=[U(["vlist-r"],[Q,re]),U(["vlist-r"],[K])]}else G=[U(["vlist-r"],[Q])];var ee=U(["vlist-t"],G);return G.length===2&&ee.classes.push("vlist-t2"),ee.height=m,ee.depth=-h,ee},vd=(e,t)=>{var r=U(["mspace"],[],t),n=De(e,t);return r.style.marginRight=X(n),r},gi=(e,t,r)=>{var n,a;switch(e){case"amsrm":n="AMS";break;case"textrm":n="Main";break;case"textsf":n="SansSerif";break;case"texttt":n="Typewriter";break;default:n=e}return t==="textbf"&&r==="textit"?a="BoldItalic":t==="textbf"?a="Bold":r==="textit"?a="Italic":a="Regular",n+"-"+a},Es={mathbf:{variant:"bold",fontName:"Main-Bold"},mathrm:{variant:"normal",fontName:"Main-Regular"},textit:{variant:"italic",fontName:"Main-Italic"},mathit:{variant:"italic",fontName:"Main-Italic"},mathnormal:{variant:"italic",fontName:"Math-Italic"},mathsfit:{variant:"sans-serif-italic",fontName:"SansSerif-Italic"},mathbb:{variant:"double-struck",fontName:"AMS-Regular"},mathcal:{variant:"script",fontName:"Caligraphic-Regular"},mathfrak:{variant:"fraktur",fontName:"Fraktur-Regular"},mathscr:{variant:"script",fontName:"Script-Regular"},mathsf:{variant:"sans-serif",fontName:"SansSerif-Regular"},mathtt:{variant:"monospace",fontName:"Typewriter-Regular"}},Sd={vec:["vec",.471,.714],oiintSize1:["oiintSize1",.957,.499],oiintSize2:["oiintSize2",1.472,.659],oiiintSize1:["oiiintSize1",1.304,.499],oiiintSize2:["oiiintSize2",1.98,.659]},Ad=function(t,r){var[n,a,i]=Sd[t],o=new Yt(n),l=new Dt([o],{width:X(a),height:X(i),style:"width:"+X(a),viewBox:"0 0 "+1e3*a+" "+1e3*i,preserveAspectRatio:"xMinYMin"}),s=Cr(["overlay"],[l],r);return s.height=i,s.style.height=X(i),s.style.width=X(a),s},Ne={number:3,unit:"mu"},Yr={number:4,unit:"mu"},nr={number:5,unit:"mu"},cx={mord:{mop:Ne,mbin:Yr,mrel:nr,minner:Ne},mop:{mord:Ne,mop:Ne,mrel:nr,minner:Ne},mbin:{mord:Yr,mop:Yr,mopen:Yr,minner:Yr},mrel:{mord:nr,mop:nr,mopen:nr,minner:nr},mopen:{},mclose:{mop:Ne,mbin:Yr,mrel:nr,minner:Ne},mpunct:{mord:Ne,mop:Ne,mrel:nr,mopen:Ne,mclose:Ne,mpunct:Ne,minner:Ne},minner:{mord:Ne,mop:Ne,mbin:Yr,mrel:nr,mopen:Ne,mpunct:Ne,minner:Ne}},ux={mord:{mop:Ne},mop:{mord:Ne,mop:Ne},mbin:{},mrel:{},mopen:{},mclose:{mop:Ne},mpunct:{},minner:{mop:Ne}},Cd={},Si={},Ai={};function Z(e){for(var{type:t,names:r,props:n,handler:a,htmlBuilder:i,mathmlBuilder:o}=e,l={type:t,numArgs:n.numArgs,argTypes:n.argTypes,allowedInArgument:!!n.allowedInArgument,allowedInText:!!n.allowedInText,allowedInMath:n.allowedInMath===void 0?!0:n.allowedInMath,numOptionalArgs:n.numOptionalArgs||0,infix:!!n.infix,primitive:!!n.primitive,handler:a},s=0;s<r.length;++s)Cd[r[s]]=l;t&&(i&&(Si[t]=i),o&&(Ai[t]=o))}function Gr(e){var{type:t,htmlBuilder:r,mathmlBuilder:n}=e;Z({type:t,names:[],props:{numArgs:0},handler(){throw new Error("Should never be called.")},htmlBuilder:r,mathmlBuilder:n})}var Ci=function(t){return t.type==="ordgroup"&&t.body.length===1?t.body[0]:t},Be=function(t){return t.type==="ordgroup"?t.body:[t]},px=new Set(["leftmost","mbin","mopen","mrel","mop","mpunct"]),dx=new Set(["rightmost","mrel","mclose","mpunct"]),hx={display:de.DISPLAY,text:de.TEXT,script:de.SCRIPT,scriptscript:de.SCRIPTSCRIPT},fx={mord:"mord",mop:"mop",mbin:"mbin",mrel:"mrel",mopen:"mopen",mclose:"mclose",mpunct:"mpunct",minner:"minner"},qe=function(t,r,n,a){a===void 0&&(a=[null,null]);for(var i=[],o=0;o<t.length;o++){var l=ye(t[o],r);if(l instanceof vr){var s=l.children;i.push(...s)}else i.push(l)}if(kd(i),!n)return i;var u=r;if(t.length===1){var p=t[0];p.type==="sizing"?u=r.havingSize(p.size):p.type==="styling"&&(u=r.havingStyle(hx[p.style]))}var h=U([a[0]||"leftmost"],[],r),m=U([a[1]||"rightmost"],[],r),g=n==="root";return ks(i,(y,S)=>{var _=S.classes[0],A=y.classes[0];_==="mbin"&&dx.has(A)?S.classes[0]="mord":A==="mbin"&&px.has(_)&&(y.classes[0]="mord")},{node:h},m,g),ks(i,(y,S)=>{var _,A,D=Ss(S),z=Ss(y),Q=D&&z?y.hasClass("mtight")?(_=ux[D])==null?void 0:_[z]:(A=cx[D])==null?void 0:A[z]:null;if(Q)return vd(Q,u)},{node:h},m,g),i},ks=function(t,r,n,a,i){a&&t.push(a);for(var o=0;o<t.length;o++){var l=t[o],s=Id(l);if(s){ks(s.children,r,n,null,i);continue}var u=!l.hasClass("mspace");if(u){var p=r(l,n.node);p&&(n.insertAfter?n.insertAfter(p):(t.unshift(p),o++))}u?n.node=l:i&&l.hasClass("newline")&&(n.node=U(["leftmost"])),n.insertAfter=(h=>m=>{t.splice(h+1,0,m),o++})(o)}a&&t.pop()},Id=function(t){return t instanceof vr||t instanceof wn||t instanceof Ar&&t.hasClass("enclosing")?t:null},vs=function(t,r){var n=Id(t);if(n){var a=n.children;if(a.length){if(r==="right")return vs(a[a.length-1],"right");if(r==="left")return vs(a[0],"left")}}return t},Ss=function(t,r){if(!t)return null;r&&(t=vs(t,r));var n=t.classes[0];return fx[n]||null},na=function(t,r){var n=["nulldelimiter"].concat(t.baseSizingClasses());return U(r.concat(n))},ye=function(t,r,n){if(!t)return U();if(Si[t.type]){var a=Si[t.type](t,r);if(n&&r.size!==n.size){a=U(r.sizingClasses(n),[a],r);var i=r.sizeMultiplier/n.sizeMultiplier;a.height*=i,a.depth*=i}return a}else throw new Y("Got group of unknown type: '"+t.type+"'")};function xi(e,t){var r=U(["base"],e,t),n=U(["strut"]);return n.style.height=X(r.height+r.depth),r.depth&&(n.style.verticalAlign=X(-r.depth)),r.children.unshift(n),r}function As(e,t){var r=null;e.length===1&&e[0].type==="tag"&&(r=e[0].tag,e=e[0].body);var n=qe(e,t,"root"),a;n.length===2&&n[1].hasClass("tag")&&(a=n.pop());for(var i=[],o=[],l=0;l<n.length;l++)if(o.push(n[l]),n[l].hasClass("mbin")||n[l].hasClass("mrel")||n[l].hasClass("allowbreak")){for(var s=!1;l<n.length-1&&n[l+1].hasClass("mspace")&&!n[l+1].hasClass("newline");)l++,o.push(n[l]),n[l].hasClass("nobreak")&&(s=!0);s||(i.push(xi(o,t)),o=[])}else n[l].hasClass("newline")&&(o.pop(),o.length>0&&(i.push(xi(o,t)),o=[]),i.push(n[l]));o.length>0&&i.push(xi(o,t));var u;r?(u=xi(qe(r,t,!0),t),u.classes=["tag"],i.push(u)):a&&i.push(a);var p=U(["katex-html"],i);if(p.setAttribute("aria-hidden","true"),u){var h=u.children[0];h.style.height=X(p.height+p.depth),p.depth&&(h.style.verticalAlign=X(-p.depth))}return p}function _d(e){return new vr(e)}var V=class{constructor(t,r,n){this.type=void 0,this.attributes=void 0,this.children=void 0,this.classes=void 0,this.type=t,this.attributes={},this.children=r||[],this.classes=n||[]}setAttribute(t,r){this.attributes[t]=r}getAttribute(t){return this.attributes[t]}toNode(){var t=document.createElementNS("http://www.w3.org/1998/Math/MathML",this.type);for(var r in this.attributes)Object.prototype.hasOwnProperty.call(this.attributes,r)&&t.setAttribute(r,this.attributes[r]);this.classes.length>0&&(t.className=Sr(this.classes));for(var n=0;n<this.children.length;n++)if(this.children[n]instanceof Le&&this.children[n+1]instanceof Le){for(var a=this.children[n].toText()+this.children[++n].toText();this.children[n+1]instanceof Le;)a+=this.children[++n].toText();t.appendChild(new Le(a).toNode())}else t.appendChild(this.children[n].toNode());return t}toMarkup(){var t="<"+this.type;for(var r in this.attributes)Object.prototype.hasOwnProperty.call(this.attributes,r)&&(t+=" "+r+'="',t+=et(this.attributes[r]),t+='"');this.classes.length>0&&(t+=' class ="'+et(Sr(this.classes))+'"'),t+=">";for(var n=0;n<this.children.length;n++)t+=this.children[n].toMarkup();return t+="</"+this.type+">",t}toText(){return this.children.map(t=>t.toText()).join("")}},Le=class{constructor(t){this.text=void 0,this.text=t}toNode(){return document.createTextNode(this.text)}toMarkup(){return et(this.toText())}toText(){return this.text}},Ii=class{constructor(t){this.width=void 0,this.character=void 0,this.width=t,t>=.05555&&t<=.05556?this.character="\u200A":t>=.1666&&t<=.1667?this.character="\u2009":t>=.2222&&t<=.2223?this.character="\u2005":t>=.2777&&t<=.2778?this.character="\u2005\u200A":t>=-.05556&&t<=-.05555?this.character="\u200A\u2063":t>=-.1667&&t<=-.1666?this.character="\u2009\u2063":t>=-.2223&&t<=-.2222?this.character="\u205F\u2063":t>=-.2778&&t<=-.2777?this.character="\u2005\u2063":this.character=null}toNode(){if(this.character)return document.createTextNode(this.character);var t=document.createElementNS("http://www.w3.org/1998/Math/MathML","mspace");return t.setAttribute("width",X(this.width)),t}toMarkup(){return this.character?"<mtext>"+this.character+"</mtext>":'<mspace width="'+X(this.width)+'"/>'}toText(){return this.character?this.character:" "}},mx=new Set(["\\imath","\\jmath"]),gx=new Set(["mrow","mtable"]),vt=function(t,r,n){return Ae[r][t]&&Ae[r][t].replace&&t.charCodeAt(0)!==55349&&!(Ed.hasOwnProperty(t)&&n&&(n.fontFamily&&n.fontFamily.slice(4,6)==="tt"||n.font&&n.font.slice(4,6)==="tt"))&&(t=Ae[r][t].replace),new Le(t)},Fs=function(t){return t.length===1?t[0]:new V("mrow",t)},xx={mathit:"italic",boldsymbol:e=>e.type==="textord"?"bold":"bold-italic",mathbf:"bold",mathbb:"double-struck",mathsfit:"sans-serif-italic",mathfrak:"fraktur",mathscr:"script",mathcal:"script",mathsf:"sans-serif",mathtt:"monospace"},Hs=(e,t)=>{if(e.mode==="text"){if(t.fontFamily==="texttt")return"monospace";if(t.fontFamily==="textsf")return t.fontShape==="textit"&&t.fontWeight==="textbf"?"sans-serif-bold-italic":t.fontShape==="textit"?"sans-serif-italic":t.fontWeight==="textbf"?"bold-sans-serif":"sans-serif";if(t.fontShape==="textit"&&t.fontWeight==="textbf")return"bold-italic";if(t.fontShape==="textit")return"italic";if(t.fontWeight==="textbf")return"bold"}var r=t.font;if(!r||r==="mathnormal")return null;var n=e.mode,a=xx[r];if(a)return typeof a=="function"?a(e):a;var i=e.text;if(mx.has(i))return null;if(Ae[n][i]){var o=Ae[n][i].replace;o&&(i=o)}var l=Es[r].fontName;return zs(i,l,n)?Es[r].variant:null};function rs(e){if(!e)return!1;if(e.type==="mi"&&e.children.length===1){var t=e.children[0];return t instanceof Le&&t.text==="."}else if(e.type==="mo"&&e.children.length===1&&e.getAttribute("separator")==="true"&&e.getAttribute("lspace")==="0em"&&e.getAttribute("rspace")==="0em"){var r=e.children[0];return r instanceof Le&&r.text===","}else return!1}var wt=function(t,r,n){if(t.length===1){var a=Ee(t[0],r);return n&&a instanceof V&&a.type==="mo"&&(a.setAttribute("lspace","0em"),a.setAttribute("rspace","0em")),[a]}for(var i=[],o,l=0;l<t.length;l++){var s=Ee(t[l],r);if(s instanceof V&&o instanceof V){if(s.type==="mtext"&&o.type==="mtext"&&s.getAttribute("mathvariant")===o.getAttribute("mathvariant")){o.children.push(...s.children);continue}else if(s.type==="mn"&&o.type==="mn"){o.children.push(...s.children);continue}else if(rs(s)&&o.type==="mn"){o.children.push(...s.children);continue}else if(s.type==="mn"&&rs(o))s.children=[...o.children,...s.children],i.pop();else if((s.type==="msup"||s.type==="msub")&&s.children.length>=1&&(o.type==="mn"||rs(o))){var u=s.children[0];u instanceof V&&u.type==="mn"&&(u.children=[...o.children,...u.children],i.pop())}else if(o.type==="mi"&&o.children.length===1){var p=o.children[0];if(p instanceof Le&&p.text==="\u0338"&&(s.type==="mo"||s.type==="mi"||s.type==="mn")){var h=s.children[0];h instanceof Le&&h.text.length>0&&(h.text=h.text.slice(0,1)+"\u0338"+h.text.slice(1),i.pop())}}}i.push(s),o=s}return i},Ir=function(t,r,n){return Fs(wt(t,r,n))},Ee=function(t,r){if(!t)return new V("mrow");if(Ai[t.type])return Ai[t.type](t,r);throw new Y("Got group of unknown type: '"+t.type+"'")};function jp(e,t,r,n,a){var i=wt(e,r),o;i.length===1&&i[0]instanceof V&&gx.has(i[0].type)?o=i[0]:o=new V("mrow",i);var l=new V("annotation",[new Le(t)]);l.setAttribute("encoding","application/x-tex");var s=new V("semantics",[o,l]),u=new V("math",[s]);u.setAttribute("xmlns","http://www.w3.org/1998/Math/MathML"),n&&u.setAttribute("display","block");var p=a?"katex":"katex-mathml";return U([p],[u])}var bx=[[1,1,1],[2,1,1],[3,1,1],[4,2,1],[5,2,1],[6,3,1],[7,4,2],[8,6,3],[9,7,6],[10,8,7],[11,10,9]],Xp=[.5,.6,.7,.8,.9,1,1.2,1.44,1.728,2.074,2.488],Qp=function(t,r){return r.size<2?t:bx[t-1][r.size-1]},Nt=class{constructor(t){this.style=void 0,this.color=void 0,this.size=void 0,this.textSize=void 0,this.phantom=void 0,this.font=void 0,this.fontFamily=void 0,this.fontWeight=void 0,this.fontShape=void 0,this.sizeMultiplier=void 0,this.maxSize=void 0,this.minRuleThickness=void 0,this._fontMetrics=void 0,this.style=t.style,this.color=t.color,this.size=t.size||Nt.BASESIZE,this.textSize=t.textSize||this.size,this.phantom=!!t.phantom,this.font=t.font||"",this.fontFamily=t.fontFamily||"",this.fontWeight=t.fontWeight||"",this.fontShape=t.fontShape||"",this.sizeMultiplier=Xp[this.size-1],this.maxSize=t.maxSize,this.minRuleThickness=t.minRuleThickness,this._fontMetrics=void 0}extend(t){var r={style:this.style,size:this.size,textSize:this.textSize,color:this.color,phantom:this.phantom,font:this.font,fontFamily:this.fontFamily,fontWeight:this.fontWeight,fontShape:this.fontShape,maxSize:this.maxSize,minRuleThickness:this.minRuleThickness};return Object.assign(r,t),new Nt(r)}havingStyle(t){return this.style===t?this:this.extend({style:t,size:Qp(this.textSize,t)})}havingCrampedStyle(){return this.havingStyle(this.style.cramp())}havingSize(t){return this.size===t&&this.textSize===t?this:this.extend({style:this.style.text(),size:t,textSize:t,sizeMultiplier:Xp[t-1]})}havingBaseStyle(t){t=t||this.style.text();var r=Qp(Nt.BASESIZE,t);return this.size===r&&this.textSize===Nt.BASESIZE&&this.style===t?this:this.extend({style:t,size:r})}havingBaseSizing(){var t;switch(this.style.id){case 4:case 5:t=3;break;case 6:case 7:t=1;break;default:t=6}return this.extend({style:this.style.text(),size:t})}withColor(t){return this.extend({color:t})}withPhantom(){return this.extend({phantom:!0})}withFont(t){return this.extend({font:t})}withTextFontFamily(t){return this.extend({fontFamily:t,font:""})}withTextFontWeight(t){return this.extend({fontWeight:t,font:""})}withTextFontShape(t){return this.extend({fontShape:t,font:""})}sizingClasses(t){return t.size!==this.size?["sizing","reset-size"+t.size,"size"+this.size]:[]}baseSizingClasses(){return this.size!==Nt.BASESIZE?["sizing","reset-size"+this.size,"size"+Nt.BASESIZE]:[]}fontMetrics(){return this._fontMetrics||(this._fontMetrics=tx(this.size)),this._fontMetrics}getColor(){return this.phantom?"transparent":this.color}};Nt.BASESIZE=6;var Nd=function(t){return new Nt({style:t.displayMode?de.DISPLAY:de.TEXT,maxSize:t.maxSize,minRuleThickness:t.minRuleThickness})},Dd=function(t,r){if(r.displayMode){var n=["katex-display"];r.leqno&&n.push("leqno"),r.fleqn&&n.push("fleqn"),t=U(n,[t])}return t},wx=function(t,r,n){var a=Nd(n),i;if(n.output==="mathml")return jp(t,r,a,n.displayMode,!0);if(n.output==="html"){var o=As(t,a);i=U(["katex"],[o])}else{var l=jp(t,r,a,n.displayMode,!1),s=As(t,a);i=U(["katex"],[l,s])}return Dd(i,n)},yx=function(t,r,n){var a=Nd(n),i=As(t,a),o=U(["katex"],[i]);return Dd(o,n)},Tx={widehat:"^",widecheck:"\u02C7",widetilde:"~",utilde:"~",overleftarrow:"\u2190",underleftarrow:"\u2190",xleftarrow:"\u2190",overrightarrow:"\u2192",underrightarrow:"\u2192",xrightarrow:"\u2192",underbrace:"\u23DF",overbrace:"\u23DE",underbracket:"\u23B5",overbracket:"\u23B4",overgroup:"\u23E0",undergroup:"\u23E1",overleftrightarrow:"\u2194",underleftrightarrow:"\u2194",xleftrightarrow:"\u2194",Overrightarrow:"\u21D2",xRightarrow:"\u21D2",overleftharpoon:"\u21BC",xleftharpoonup:"\u21BC",overrightharpoon:"\u21C0",xrightharpoonup:"\u21C0",xLeftarrow:"\u21D0",xLeftrightarrow:"\u21D4",xhookleftarrow:"\u21A9",xhookrightarrow:"\u21AA",xmapsto:"\u21A6",xrightharpoondown:"\u21C1",xleftharpoondown:"\u21BD",xrightleftharpoons:"\u21CC",xleftrightharpoons:"\u21CB",xtwoheadleftarrow:"\u219E",xtwoheadrightarrow:"\u21A0",xlongequal:"=",xtofrom:"\u21C4",xrightleftarrows:"\u21C4",xrightequilibrium:"\u21CC",xleftequilibrium:"\u21CB","\\cdrightarrow":"\u2192","\\cdleftarrow":"\u2190","\\cdlongequal":"="},Mi=function(t){var r=new V("mo",[new Le(Tx[t.replace(/^\\/,"")])]);return r.setAttribute("stretchy","true"),r},Ex={overrightarrow:[["rightarrow"],.888,522,"xMaxYMin"],overleftarrow:[["leftarrow"],.888,522,"xMinYMin"],underrightarrow:[["rightarrow"],.888,522,"xMaxYMin"],underleftarrow:[["leftarrow"],.888,522,"xMinYMin"],xrightarrow:[["rightarrow"],1.469,522,"xMaxYMin"],"\\cdrightarrow":[["rightarrow"],3,522,"xMaxYMin"],xleftarrow:[["leftarrow"],1.469,522,"xMinYMin"],"\\cdleftarrow":[["leftarrow"],3,522,"xMinYMin"],Overrightarrow:[["doublerightarrow"],.888,560,"xMaxYMin"],xRightarrow:[["doublerightarrow"],1.526,560,"xMaxYMin"],xLeftarrow:[["doubleleftarrow"],1.526,560,"xMinYMin"],overleftharpoon:[["leftharpoon"],.888,522,"xMinYMin"],xleftharpoonup:[["leftharpoon"],.888,522,"xMinYMin"],xleftharpoondown:[["leftharpoondown"],.888,522,"xMinYMin"],overrightharpoon:[["rightharpoon"],.888,522,"xMaxYMin"],xrightharpoonup:[["rightharpoon"],.888,522,"xMaxYMin"],xrightharpoondown:[["rightharpoondown"],.888,522,"xMaxYMin"],xlongequal:[["longequal"],.888,334,"xMinYMin"],"\\cdlongequal":[["longequal"],3,334,"xMinYMin"],xtwoheadleftarrow:[["twoheadleftarrow"],.888,334,"xMinYMin"],xtwoheadrightarrow:[["twoheadrightarrow"],.888,334,"xMaxYMin"],overleftrightarrow:[["leftarrow","rightarrow"],.888,522],overbrace:[["leftbrace","midbrace","rightbrace"],1.6,548],underbrace:[["leftbraceunder","midbraceunder","rightbraceunder"],1.6,548],underleftrightarrow:[["leftarrow","rightarrow"],.888,522],xleftrightarrow:[["leftarrow","rightarrow"],1.75,522],xLeftrightarrow:[["doubleleftarrow","doublerightarrow"],1.75,560],xrightleftharpoons:[["leftharpoondownplus","rightharpoonplus"],1.75,716],xleftrightharpoons:[["leftharpoonplus","rightharpoondownplus"],1.75,716],xhookleftarrow:[["leftarrow","righthook"],1.08,522],xhookrightarrow:[["lefthook","rightarrow"],1.08,522],overlinesegment:[["leftlinesegment","rightlinesegment"],.888,522],underlinesegment:[["leftlinesegment","rightlinesegment"],.888,522],overbracket:[["leftbracketover","rightbracketover"],1.6,440],underbracket:[["leftbracketunder","rightbracketunder"],1.6,410],overgroup:[["leftgroup","rightgroup"],.888,342],undergroup:[["leftgroupunder","rightgroupunder"],.888,342],xmapsto:[["leftmapsto","rightarrow"],1.5,522],xtofrom:[["leftToFrom","rightToFrom"],1.75,528],xrightleftarrows:[["baraboveleftarrow","rightarrowabovebar"],1.75,901],xrightequilibrium:[["baraboveshortleftharpoon","rightharpoonaboveshortbar"],1.75,716],xleftequilibrium:[["shortbaraboveleftharpoon","shortrightharpoonabovebar"],1.75,716]},kx=new Set(["widehat","widecheck","widetilde","utilde"]),Li=function(t,r){function n(){var l=4e5,s=t.label.slice(1);if(kx.has(s)&&"base"in t){var u=t.base.type==="ordgroup"?t.base.body.length:1,p,h,m;if(u>5)s==="widehat"||s==="widecheck"?(p=420,l=2364,m=.42,h=s+"4"):(p=312,l=2340,m=.34,h="tilde4");else{var g=[1,1,2,2,3,3][u];s==="widehat"||s==="widecheck"?(l=[0,1062,2364,2364,2364][g],p=[0,239,300,360,420][g],m=[0,.24,.3,.3,.36,.42][g],h=s+g):(l=[0,600,1033,2339,2340][g],p=[0,260,286,306,312][g],m=[0,.26,.286,.3,.306,.34][g],h="tilde"+g)}var y=new Yt(h),S=new Dt([y],{width:"100%",height:X(m),viewBox:"0 0 "+l+" "+p,preserveAspectRatio:"none"});return{span:Cr([],[S],r),minWidth:0,height:m}}else{var _=[],A=Ex[s];if(!A)throw new Error('No SVG data for "'+s+'".');var[D,z,Q]=A,G=Q/1e3,L=D.length,K,re;if(L===1){if(A.length!==4)throw new Error('Expected 4-tuple for single-path SVG data "'+s+'".');K=["hide-tail"],re=[A[3]]}else if(L===2)K=["halfarrow-left","halfarrow-right"],re=["xMinYMin","xMaxYMin"];else if(L===3)K=["brace-left","brace-center","brace-right"],re=["xMinYMin","xMidYMin","xMaxYMin"];else throw new Error(`Correct katexImagesData or update code here to support
                    `+L+" children.");for(var ee=0;ee<L;ee++){var O=new Yt(D[ee]),he=new Dt([O],{width:"400em",height:X(G),viewBox:"0 0 "+l+" "+Q,preserveAspectRatio:re[ee]+" slice"}),oe=Cr([K[ee]],[he],r);if(L===1)return{span:oe,minWidth:z,height:G};oe.style.height=X(G),_.push(oe)}return{span:U(["stretchy"],_,r),minWidth:z,height:G}}}var{span:a,minWidth:i,height:o}=n();return a.height=o,a.style.height=X(o),i>0&&(a.style.minWidth=X(i)),a},vx=function(t,r,n,a,i){var o,l=t.height+t.depth+n+a;if(/fbox|color|angl/.test(r)){if(o=U(["stretchy",r],[],i),r==="fbox"){var s=i.color&&i.getColor();s&&(o.style.borderColor=s)}}else{var u=[];/^[bx]cancel$/.test(r)&&u.push(new ra({x1:"0",y1:"0",x2:"100%",y2:"100%","stroke-width":"0.046em"})),/^x?cancel$/.test(r)&&u.push(new ra({x1:"0",y1:"100%",x2:"100%",y2:"0","stroke-width":"0.046em"}));var p=new Dt(u,{width:"100%",height:X(l)});o=Cr([],[p],i)}return o.height=l,o.style.height=X(l),o},Sx={bin:1,close:1,inner:1,open:1,punct:1,rel:1},Ax={"accent-token":1,mathord:1,"op-token":1,spacing:1,textord:1};function Cx(e){return e in Sx}function fe(e,t){if(!e||e.type!==t)throw new Error("Expected node of type "+t+", but got "+(e?"node of type "+e.type:String(e)));return e}function Oi(e){var t=Ri(e);if(!t)throw new Error("Expected node of symbol group type, but got "+(e?"node of type "+e.type:String(e)));return t}function Ri(e){return e&&(e.type==="atom"||Ax.hasOwnProperty(e.type))?e:null}var Md=e=>{if(e instanceof st)return e;if(J4(e)&&e.children.length===1)return Md(e.children[0])},Us=(e,t)=>{var r,n,a;e&&e.type==="supsub"?(n=fe(e.base,"accent"),r=n.base,e.base=r,a=Z4(ye(e,t)),e.base=n):(n=fe(e,"accent"),r=n.base);var i=ye(r,t.havingCrampedStyle()),o=n.isShifty&&ir(r),l=0;if(o){var s,u;l=(s=(u=Md(i))==null?void 0:u.skew)!=null?s:0}var p=n.label==="\\c",h=p?i.height+i.depth:Math.min(i.height,t.fontMetrics().xHeight),m;if(n.isStretchy)m=Li(n,t),m=we({positionType:"firstBaseline",children:[{type:"elem",elem:i},{type:"elem",elem:m,wrapperClasses:["svg-align"],wrapperStyle:l>0?{width:"calc(100% - "+X(2*l)+")",marginLeft:X(2*l)}:void 0}]});else{var g,y;n.label==="\\vec"?(g=Ad("vec",t),y=Sd.vec[1]):(g=Di({type:"textord",mode:n.mode,text:n.label},t,"textord"),g=K4(g),g.italic=0,y=g.width,p&&(h+=g.depth)),m=U(["accent-body"],[g]);var S=n.label==="\\textcircled";S&&(m.classes.push("accent-full"),h=i.height);var _=l;S||(_-=y/2),m.style.left=X(_),n.label==="\\textcircled"&&(m.style.top=".2em"),m=we({positionType:"firstBaseline",children:[{type:"elem",elem:i},{type:"kern",size:-h},{type:"elem",elem:m}]})}var A=U(["mord","accent"],[m],t);return a?(a.children[0]=A,a.height=Math.max(A.height,a.height),a.classes[0]="mord",a):A},Ld=(e,t)=>{var r=e.isStretchy?Mi(e.label):new V("mo",[vt(e.label,e.mode)]),n=new V("mover",[Ee(e.base,t),r]);return n.setAttribute("accent","true"),n},Ix=new RegExp(["\\acute","\\grave","\\ddot","\\tilde","\\bar","\\breve","\\check","\\hat","\\vec","\\dot","\\mathring"].map(e=>"\\"+e).join("|"));Z({type:"accent",names:["\\acute","\\grave","\\ddot","\\tilde","\\bar","\\breve","\\check","\\hat","\\vec","\\dot","\\mathring","\\widecheck","\\widehat","\\widetilde","\\overrightarrow","\\overleftarrow","\\Overrightarrow","\\overleftrightarrow","\\overgroup","\\overlinesegment","\\overleftharpoon","\\overrightharpoon"],props:{numArgs:1},handler:(e,t)=>{var r=Ci(t[0]),n=!Ix.test(e.funcName),a=!n||e.funcName==="\\widehat"||e.funcName==="\\widetilde"||e.funcName==="\\widecheck";return{type:"accent",mode:e.parser.mode,label:e.funcName,isStretchy:n,isShifty:a,base:r}},htmlBuilder:Us,mathmlBuilder:Ld});Z({type:"accent",names:["\\'","\\`","\\^","\\~","\\=","\\u","\\.",'\\"',"\\c","\\r","\\H","\\v","\\textcircled"],props:{numArgs:1,allowedInText:!0,allowedInMath:!0,argTypes:["primitive"]},handler:(e,t)=>{var r=t[0],n=e.parser.mode;return n==="math"&&(e.parser.settings.reportNonstrict("mathVsTextAccents","LaTeX's accent "+e.funcName+" works only in text mode"),n="text"),{type:"accent",mode:n,label:e.funcName,isStretchy:!1,isShifty:!0,base:r}},htmlBuilder:Us,mathmlBuilder:Ld});Z({type:"accentUnder",names:["\\underleftarrow","\\underrightarrow","\\underleftrightarrow","\\undergroup","\\underlinesegment","\\utilde"],props:{numArgs:1},handler:(e,t)=>{var{parser:r,funcName:n}=e,a=t[0];return{type:"accentUnder",mode:r.mode,label:n,base:a}},htmlBuilder:(e,t)=>{var r=ye(e.base,t),n=Li(e,t),a=e.label==="\\utilde"?.12:0,i=we({positionType:"top",positionData:r.height,children:[{type:"elem",elem:n,wrapperClasses:["svg-align"]},{type:"kern",size:a},{type:"elem",elem:r}]});return U(["mord","accentunder"],[i],t)},mathmlBuilder:(e,t)=>{var r=Mi(e.label),n=new V("munder",[Ee(e.base,t),r]);return n.setAttribute("accentunder","true"),n}});var bi=e=>{var t=new V("mpadded",e?[e]:[]);return t.setAttribute("width","+0.6em"),t.setAttribute("lspace","0.3em"),t};Z({type:"xArrow",names:["\\xleftarrow","\\xrightarrow","\\xLeftarrow","\\xRightarrow","\\xleftrightarrow","\\xLeftrightarrow","\\xhookleftarrow","\\xhookrightarrow","\\xmapsto","\\xrightharpoondown","\\xrightharpoonup","\\xleftharpoondown","\\xleftharpoonup","\\xrightleftharpoons","\\xleftrightharpoons","\\xlongequal","\\xtwoheadrightarrow","\\xtwoheadleftarrow","\\xtofrom","\\xrightleftarrows","\\xrightequilibrium","\\xleftequilibrium","\\\\cdrightarrow","\\\\cdleftarrow","\\\\cdlongequal"],props:{numArgs:1,numOptionalArgs:1},handler(e,t,r){var{parser:n,funcName:a}=e;return{type:"xArrow",mode:n.mode,label:a,body:t[0],below:r[0]}},htmlBuilder(e,t){var r=t.style,n=t.havingStyle(r.sup()),a=Tn(ye(e.body,n,t),t),i=e.label.slice(0,2)==="\\x"?"x":"cd";a.classes.push(i+"-arrow-pad");var o;e.below&&(n=t.havingStyle(r.sub()),o=Tn(ye(e.below,n,t),t),o.classes.push(i+"-arrow-pad"));var l=Li(e,t),s=-t.fontMetrics().axisHeight+.5*l.height,u=-t.fontMetrics().axisHeight-.5*l.height-.111;(a.depth>.25||e.label==="\\xleftequilibrium")&&(u-=a.depth);var p;if(o){var h=-t.fontMetrics().axisHeight+o.height+.5*l.height+.111;p=we({positionType:"individualShift",children:[{type:"elem",elem:a,shift:u},{type:"elem",elem:l,shift:s,wrapperClasses:["svg-align"]},{type:"elem",elem:o,shift:h}]})}else p=we({positionType:"individualShift",children:[{type:"elem",elem:a,shift:u},{type:"elem",elem:l,shift:s,wrapperClasses:["svg-align"]}]});return U(["mrel","x-arrow"],[p],t)},mathmlBuilder(e,t){var r=Mi(e.label);r.setAttribute("minsize",e.label.charAt(0)==="x"?"1.75em":"3.0em");var n;if(e.body){var a=bi(Ee(e.body,t));if(e.below){var i=bi(Ee(e.below,t));n=new V("munderover",[r,i,a])}else n=new V("mover",[r,a])}else if(e.below){var o=bi(Ee(e.below,t));n=new V("munder",[r,o])}else n=bi(),n=new V("mover",[r,n]);return n}});function Od(e,t){var r=qe(e.body,t,!0);return U([e.mclass],r,t)}function Rd(e,t){var r,n=wt(e.body,t);return e.mclass==="minner"?r=new V("mpadded",n):e.mclass==="mord"?e.isCharacterBox?(r=n[0],r.type="mi"):r=new V("mi",n):(e.isCharacterBox?(r=n[0],r.type="mo"):r=new V("mo",n),e.mclass==="mbin"?(r.attributes.lspace="0.22em",r.attributes.rspace="0.22em"):e.mclass==="mpunct"?(r.attributes.lspace="0em",r.attributes.rspace="0.17em"):e.mclass==="mopen"||e.mclass==="mclose"?(r.attributes.lspace="0em",r.attributes.rspace="0em"):e.mclass==="minner"&&(r.attributes.lspace="0.0556em",r.attributes.width="+0.1111em")),r}Z({type:"mclass",names:["\\mathord","\\mathbin","\\mathrel","\\mathopen","\\mathclose","\\mathpunct","\\mathinner"],props:{numArgs:1,primitive:!0},handler(e,t){var{parser:r,funcName:n}=e,a=t[0];return{type:"mclass",mode:r.mode,mclass:"m"+n.slice(5),body:Be(a),isCharacterBox:ir(a)}},htmlBuilder:Od,mathmlBuilder:Rd});var zi=e=>{var t=e.type==="ordgroup"&&e.body.length?e.body[0]:e;return t.type==="atom"&&(t.family==="bin"||t.family==="rel")?"m"+t.family:"mord"};Z({type:"mclass",names:["\\@binrel"],props:{numArgs:2},handler(e,t){var{parser:r}=e;return{type:"mclass",mode:r.mode,mclass:zi(t[0]),body:Be(t[1]),isCharacterBox:ir(t[1])}}});Z({type:"mclass",names:["\\stackrel","\\overset","\\underset"],props:{numArgs:2},handler(e,t){var{parser:r,funcName:n}=e,a=t[1],i=t[0],o;n!=="\\stackrel"?o=zi(a):o="mrel";var l={type:"op",mode:a.mode,limits:!0,alwaysHandleSupSub:!0,parentIsSupSub:!1,symbol:!1,suppressBaseShift:n!=="\\stackrel",body:Be(a)},s={type:"supsub",mode:i.mode,base:l,sup:n==="\\underset"?null:i,sub:n==="\\underset"?i:null};return{type:"mclass",mode:r.mode,mclass:o,body:[s],isCharacterBox:ir(s)}},htmlBuilder:Od,mathmlBuilder:Rd});Z({type:"pmb",names:["\\pmb"],props:{numArgs:1,allowedInText:!0},handler(e,t){var{parser:r}=e;return{type:"pmb",mode:r.mode,mclass:zi(t[0]),body:Be(t[0])}},htmlBuilder(e,t){var r=qe(e.body,t,!0),n=U([e.mclass],r,t);return n.style.textShadow="0.02em 0.01em 0.04px",n},mathmlBuilder(e,t){var r=wt(e.body,t),n=new V("mstyle",r);return n.setAttribute("style","text-shadow: 0.02em 0.01em 0.04px"),n}});var _x={">":"\\\\cdrightarrow","<":"\\\\cdleftarrow","=":"\\\\cdlongequal",A:"\\uparrow",V:"\\downarrow","|":"\\Vert",".":"no arrow"},$p=()=>({type:"styling",body:[],mode:"math",style:"display",resetFont:!0}),Kp=e=>e.type==="textord"&&e.text==="@",Nx=(e,t)=>(e.type==="mathord"||e.type==="atom")&&e.text===t;function Dx(e,t,r){var n=_x[e];switch(n){case"\\\\cdrightarrow":case"\\\\cdleftarrow":return r.callFunction(n,[t[0]],[t[1]]);case"\\uparrow":case"\\downarrow":{var a=r.callFunction("\\\\cdleft",[t[0]],[]),i={type:"atom",text:n,mode:"math",family:"rel"},o=r.callFunction("\\Big",[i],[]),l=r.callFunction("\\\\cdright",[t[1]],[]),s={type:"ordgroup",mode:"math",body:[a,o,l]};return r.callFunction("\\\\cdparent",[s],[])}case"\\\\cdlongequal":return r.callFunction("\\\\cdlongequal",[],[]);case"\\Vert":{var u={type:"textord",text:"\\Vert",mode:"math"};return r.callFunction("\\Big",[u],[])}default:return{type:"textord",text:" ",mode:"math"}}}function Mx(e){var t=[];for(e.gullet.beginGroup(),e.gullet.macros.set("\\cr","\\\\\\relax"),e.gullet.beginGroup();;){t.push(e.parseExpression(!1,"\\\\")),e.gullet.endGroup(),e.gullet.beginGroup();var r=e.fetch().text;if(r==="&"||r==="\\\\")e.consume();else if(r==="\\end"){t[t.length-1].length===0&&t.pop();break}else throw new Y("Expected \\\\ or \\cr or \\end",e.nextToken)}for(var n=[],a=[n],i=0;i<t.length;i++){for(var o=t[i],l=$p(),s=0;s<o.length;s++)if(!Kp(o[s]))l.body.push(o[s]);else{n.push(l),s+=1;var u=Oi(o[s]).text,p=new Array(2);if(p[0]={type:"ordgroup",mode:"math",body:[]},p[1]={type:"ordgroup",mode:"math",body:[]},!"=|.".includes(u))if("<>AV".includes(u))for(var h=0;h<2;h++){for(var m=!0,g=s+1;g<o.length;g++){if(Nx(o[g],u)){m=!1,s=g;break}if(Kp(o[g]))throw new Y("Missing a "+u+" character to complete a CD arrow.",o[g]);p[h].body.push(o[g])}if(m)throw new Y("Missing a "+u+" character to complete a CD arrow.",o[s])}else throw new Y('Expected one of "<>AV=|." after @',o[s]);var y=Dx(u,p,e),S={type:"styling",body:[y],mode:"math",style:"display",resetFont:!0};n.push(S),l=$p()}i%2===0?n.push(l):n.shift(),n=[],a.push(n)}e.gullet.endGroup(),e.gullet.endGroup();var _=new Array(a[0].length).fill({type:"align",align:"c",pregap:.25,postgap:.25});return{type:"array",mode:"math",body:a,arraystretch:1,addJot:!0,rowGaps:[null],cols:_,colSeparationType:"CD",hLinesBeforeRow:new Array(a.length+1).fill([])}}Z({type:"cdlabel",names:["\\\\cdleft","\\\\cdright"],props:{numArgs:1},handler(e,t){var{parser:r,funcName:n}=e;return{type:"cdlabel",mode:r.mode,side:n.slice(4),label:t[0]}},htmlBuilder(e,t){var r=t.havingStyle(t.style.sup()),n=Tn(ye(e.label,r,t),t);return n.classes.push("cd-label-"+e.side),n.style.bottom=X(.8-n.depth),n.height=0,n.depth=0,n},mathmlBuilder(e,t){var r=new V("mrow",[Ee(e.label,t)]);return r=new V("mpadded",[r]),r.setAttribute("width","0"),e.side==="left"&&r.setAttribute("lspace","-1width"),r.setAttribute("voffset","0.7em"),r=new V("mstyle",[r]),r.setAttribute("displaystyle","false"),r.setAttribute("scriptlevel","1"),r}});Z({type:"cdlabelparent",names:["\\\\cdparent"],props:{numArgs:1},handler(e,t){var{parser:r}=e;return{type:"cdlabelparent",mode:r.mode,fragment:t[0]}},htmlBuilder(e,t){var r=Tn(ye(e.fragment,t),t);return r.classes.push("cd-vert-arrow"),r},mathmlBuilder(e,t){return new V("mrow",[Ee(e.fragment,t)])}});Z({type:"textord",names:["\\@char"],props:{numArgs:1,allowedInText:!0},handler(e,t){for(var{parser:r}=e,n=fe(t[0],"ordgroup"),a=n.body,i="",o=0;o<a.length;o++){var l=fe(a[o],"textord");i+=l.text}var s=parseInt(i),u;if(isNaN(s))throw new Y("\\@char has non-numeric argument "+i);if(s<0||s>=1114111)throw new Y("\\@char with invalid code point "+i);return s<=65535?u=String.fromCharCode(s):(s-=65536,u=String.fromCharCode((s>>10)+55296,(s&1023)+56320)),{type:"textord",mode:r.mode,text:u}}});var zd=(e,t)=>{var r=qe(e.body,t.withColor(e.color),!1);return lr(r)},Pd=(e,t)=>{var r=wt(e.body,t.withColor(e.color)),n=new V("mstyle",r);return n.setAttribute("mathcolor",e.color),n};Z({type:"color",names:["\\textcolor"],props:{numArgs:2,allowedInText:!0,argTypes:["color","original"]},handler(e,t){var{parser:r}=e,n=fe(t[0],"color-token").color,a=t[1];return{type:"color",mode:r.mode,color:n,body:Be(a)}},htmlBuilder:zd,mathmlBuilder:Pd});Z({type:"color",names:["\\color"],props:{numArgs:1,allowedInText:!0,argTypes:["color"]},handler(e,t){var{parser:r,breakOnTokenText:n}=e,a=fe(t[0],"color-token").color;r.gullet.macros.set("\\current@color",a);var i=r.parseExpression(!0,n);return{type:"color",mode:r.mode,color:a,body:i}},htmlBuilder:zd,mathmlBuilder:Pd});Z({type:"cr",names:["\\\\"],props:{numArgs:0,numOptionalArgs:0,allowedInText:!0},handler(e,t,r){var{parser:n}=e,a=n.gullet.future().text==="["?n.parseSizeGroup(!0):null,i=!n.settings.displayMode||!n.settings.useStrictBehavior("newLineInDisplayMode","In LaTeX, \\\\ or \\newline does nothing in display mode");return{type:"cr",mode:n.mode,newLine:i,size:a&&fe(a,"size").value}},htmlBuilder(e,t){var r=U(["mspace"],[],t);return e.newLine&&(r.classes.push("newline"),e.size&&(r.style.marginTop=X(De(e.size,t)))),r},mathmlBuilder(e,t){var r=new V("mspace");return e.newLine&&(r.setAttribute("linebreak","newline"),e.size&&r.setAttribute("height",X(De(e.size,t)))),r}});var Cs={"\\global":"\\global","\\long":"\\\\globallong","\\\\globallong":"\\\\globallong","\\def":"\\gdef","\\gdef":"\\gdef","\\edef":"\\xdef","\\xdef":"\\xdef","\\let":"\\\\globallet","\\futurelet":"\\\\globalfuture"},Bd=e=>{var t=e.text;if(/^(?:[\\{}$&#^_]|EOF)$/.test(t))throw new Y("Expected a control sequence",e);return t},Lx=e=>{var t=e.gullet.popToken();return t.text==="="&&(t=e.gullet.popToken(),t.text===" "&&(t=e.gullet.popToken())),t},Fd=(e,t,r,n)=>{var a=e.gullet.macros.get(r.text);a==null&&(r.noexpand=!0,a={tokens:[r],numArgs:0,unexpandable:!e.gullet.isExpandable(r.text)}),e.gullet.macros.set(t,a,n)};Z({type:"internal",names:["\\global","\\long","\\\\globallong"],props:{numArgs:0,allowedInText:!0},handler(e){var{parser:t,funcName:r}=e;t.consumeSpaces();var n=t.fetch();if(Cs[n.text])return(r==="\\global"||r==="\\\\globallong")&&(n.text=Cs[n.text]),fe(t.parseFunction(),"internal");throw new Y("Invalid token after macro prefix",n)}});Z({type:"internal",names:["\\def","\\gdef","\\edef","\\xdef"],props:{numArgs:0,allowedInText:!0,primitive:!0},handler(e){var{parser:t,funcName:r}=e,n=t.gullet.popToken(),a=n.text;if(/^(?:[\\{}$&#^_]|EOF)$/.test(a))throw new Y("Expected a control sequence",n);for(var i=0,o,l=[[]];t.gullet.future().text!=="{";)if(n=t.gullet.popToken(),n.text==="#"){if(t.gullet.future().text==="{"){o=t.gullet.future(),l[i].push("{");break}if(n=t.gullet.popToken(),!/^[1-9]$/.test(n.text))throw new Y('Invalid argument number "'+n.text+'"');if(parseInt(n.text)!==i+1)throw new Y('Argument number "'+n.text+'" out of order');i++,l.push([])}else{if(n.text==="EOF")throw new Y("Expected a macro definition");l[i].push(n.text)}var{tokens:s}=t.gullet.consumeArg();return o&&s.unshift(o),(r==="\\edef"||r==="\\xdef")&&(s=t.gullet.expandTokens(s),s.reverse()),t.gullet.macros.set(a,{tokens:s,numArgs:i,delimiters:l},r===Cs[r]),{type:"internal",mode:t.mode}}});Z({type:"internal",names:["\\let","\\\\globallet"],props:{numArgs:0,allowedInText:!0,primitive:!0},handler(e){var{parser:t,funcName:r}=e,n=Bd(t.gullet.popToken());t.gullet.consumeSpaces();var a=Lx(t);return Fd(t,n,a,r==="\\\\globallet"),{type:"internal",mode:t.mode}}});Z({type:"internal",names:["\\futurelet","\\\\globalfuture"],props:{numArgs:0,allowedInText:!0,primitive:!0},handler(e){var{parser:t,funcName:r}=e,n=Bd(t.gullet.popToken()),a=t.gullet.popToken(),i=t.gullet.popToken();return Fd(t,n,i,r==="\\\\globalfuture"),t.gullet.pushToken(i),t.gullet.pushToken(a),{type:"internal",mode:t.mode}}});var Zn=function(t,r,n){var a=Ae.math[t]&&Ae.math[t].replace,i=zs(a||t,r,n);if(!i)throw new Error("Unsupported symbol "+t+" and font size "+r+".");return i},qs=function(t,r,n,a){var i=n.havingBaseStyle(r),o=U(a.concat(i.sizingClasses(n)),[t],n),l=i.sizeMultiplier/n.sizeMultiplier;return o.height*=l,o.depth*=l,o.maxFontSize=i.sizeMultiplier,o},Hd=function(t,r,n){var a=r.havingBaseStyle(n),i=(1-r.sizeMultiplier/a.sizeMultiplier)*r.fontMetrics().axisHeight;t.classes.push("delimcenter"),t.style.top=X(i),t.height-=i,t.depth+=i},Ox=function(t,r,n,a,i,o){var l=it(t,"Main-Regular",i,a),s=qs(l,r,a,o);return n&&Hd(s,a,r),s},Rx=function(t,r,n,a){return it(t,"Size"+r+"-Regular",n,a)},Ud=function(t,r,n,a,i,o){var l=Rx(t,r,i,a),s=qs(U(["delimsizing","size"+r],[l],a),de.TEXT,a,o);return n&&Hd(s,a,de.TEXT),s},ns=function(t,r,n){var a;r==="Size1-Regular"?a="delim-size1":a="delim-size4";var i=U(["delimsizinginner",a],[U([],[it(t,r,n)])]);return{type:"elem",elem:i}},as=function(t,r,n){var a=Wt["Size4-Regular"][t.charCodeAt(0)]?Wt["Size4-Regular"][t.charCodeAt(0)][4]:Wt["Size1-Regular"][t.charCodeAt(0)][4],i=new Yt("inner",V4(t,Math.round(1e3*r))),o=new Dt([i],{width:X(a),height:X(r),style:"width:"+X(a),viewBox:"0 0 "+1e3*a+" "+Math.round(1e3*r),preserveAspectRatio:"xMinYMin"}),l=Cr([],[o],n);return l.height=r,l.style.height=X(r),l.style.width=X(a),{type:"elem",elem:l}},Is=.008,wi={type:"kern",size:-1*Is},zx=new Set(["|","\\lvert","\\rvert","\\vert"]),Px=new Set(["\\|","\\lVert","\\rVert","\\Vert"]),qd=function(t,r,n,a,i,o){var l,s,u,p,h="",m=0;l=u=p=t,s=null;var g="Size1-Regular";t==="\\uparrow"?u=p="\u23D0":t==="\\Uparrow"?u=p="\u2016":t==="\\downarrow"?l=u="\u23D0":t==="\\Downarrow"?l=u="\u2016":t==="\\updownarrow"?(l="\\uparrow",u="\u23D0",p="\\downarrow"):t==="\\Updownarrow"?(l="\\Uparrow",u="\u2016",p="\\Downarrow"):zx.has(t)?(u="\u2223",h="vert",m=333):Px.has(t)?(u="\u2225",h="doublevert",m=556):t==="["||t==="\\lbrack"?(l="\u23A1",u="\u23A2",p="\u23A3",g="Size4-Regular",h="lbrack",m=667):t==="]"||t==="\\rbrack"?(l="\u23A4",u="\u23A5",p="\u23A6",g="Size4-Regular",h="rbrack",m=667):t==="\\lfloor"||t==="\u230A"?(u=l="\u23A2",p="\u23A3",g="Size4-Regular",h="lfloor",m=667):t==="\\lceil"||t==="\u2308"?(l="\u23A1",u=p="\u23A2",g="Size4-Regular",h="lceil",m=667):t==="\\rfloor"||t==="\u230B"?(u=l="\u23A5",p="\u23A6",g="Size4-Regular",h="rfloor",m=667):t==="\\rceil"||t==="\u2309"?(l="\u23A4",u=p="\u23A5",g="Size4-Regular",h="rceil",m=667):t==="("||t==="\\lparen"?(l="\u239B",u="\u239C",p="\u239D",g="Size4-Regular",h="lparen",m=875):t===")"||t==="\\rparen"?(l="\u239E",u="\u239F",p="\u23A0",g="Size4-Regular",h="rparen",m=875):t==="\\{"||t==="\\lbrace"?(l="\u23A7",s="\u23A8",p="\u23A9",u="\u23AA",g="Size4-Regular"):t==="\\}"||t==="\\rbrace"?(l="\u23AB",s="\u23AC",p="\u23AD",u="\u23AA",g="Size4-Regular"):t==="\\lgroup"||t==="\u27EE"?(l="\u23A7",p="\u23A9",u="\u23AA",g="Size4-Regular"):t==="\\rgroup"||t==="\u27EF"?(l="\u23AB",p="\u23AD",u="\u23AA",g="Size4-Regular"):t==="\\lmoustache"||t==="\u23B0"?(l="\u23A7",p="\u23AD",u="\u23AA",g="Size4-Regular"):(t==="\\rmoustache"||t==="\u23B1")&&(l="\u23AB",p="\u23A9",u="\u23AA",g="Size4-Regular");var y=Zn(l,g,i),S=y.height+y.depth,_=Zn(u,g,i),A=_.height+_.depth,D=Zn(p,g,i),z=D.height+D.depth,Q=0,G=1;if(s!==null){var L=Zn(s,g,i);Q=L.height+L.depth,G=2}var K=S+z+Q,re=Math.max(0,Math.ceil((r-K)/(G*A))),ee=K+re*G*A,O=a.fontMetrics().axisHeight;n&&(O*=a.sizeMultiplier);var he=ee/2-O,oe=[];if(h.length>0){var te=ee-S-z,ce=Math.round(ee*1e3),le=G4(h,Math.round(te*1e3)),be=new Yt(h,le),ke=X(m/1e3),We=X(ce/1e3),pt=new Dt([be],{width:ke,height:We,viewBox:"0 0 "+m+" "+ce}),C=Cr([],[pt],a);C.height=ce/1e3,C.style.width=ke,C.style.height=We,oe.push({type:"elem",elem:C})}else{if(oe.push(ns(p,g,i)),oe.push(wi),s===null){var Re=ee-S-z+2*Is;oe.push(as(u,Re,a))}else{var nt=(ee-S-z-Q)/2+2*Is;oe.push(as(u,nt,a)),oe.push(wi),oe.push(ns(s,g,i)),oe.push(wi),oe.push(as(u,nt,a))}oe.push(wi),oe.push(ns(l,g,i))}var I=a.havingBaseStyle(de.TEXT),Ye=we({positionType:"bottom",positionData:he,children:oe});return qs(U(["delimsizing","mult"],[Ye],I),de.TEXT,a,o)},is=80,os=.08,ls=function(t,r,n,a,i){var o=Y4(t,a,n),l=new Yt(t,o),s=new Dt([l],{width:"400em",height:X(r),viewBox:"0 0 400000 "+n,preserveAspectRatio:"xMinYMin slice"});return Cr(["hide-tail"],[s],i)},Bx=function(t,r){var n=r.havingBaseSizing(),a=jd("\\surd",t*n.sizeMultiplier,Gd,n),i=n.sizeMultiplier,o=Math.max(0,r.minRuleThickness-r.fontMetrics().sqrtRuleThickness),l,s,u,p,h;return a.type==="small"?(p=1e3+1e3*o+is,t<1?i=1:t<1.4&&(i=.7),s=(1+o+os)/i,u=(1+o)/i,l=ls("sqrtMain",s,p,o,r),l.style.minWidth="0.853em",h=.833/i):a.type==="large"?(p=(1e3+is)*Jn[a.size],u=(Jn[a.size]+o)/i,s=(Jn[a.size]+o+os)/i,l=ls("sqrtSize"+a.size,s,p,o,r),l.style.minWidth="1.02em",h=1/i):(s=t+o+os,u=t+o,p=Math.floor(1e3*t+o)+is,l=ls("sqrtTall",s,p,o,r),l.style.minWidth="0.742em",h=1.056),l.height=u,l.style.height=X(s),{span:l,advanceWidth:h,ruleWidth:(r.fontMetrics().sqrtRuleThickness+o)*i}},Wd=new Set(["(","\\lparen",")","\\rparen","[","\\lbrack","]","\\rbrack","\\{","\\lbrace","\\}","\\rbrace","\\lfloor","\\rfloor","\u230A","\u230B","\\lceil","\\rceil","\u2308","\u2309","\\surd"]),Fx=new Set(["\\uparrow","\\downarrow","\\updownarrow","\\Uparrow","\\Downarrow","\\Updownarrow","|","\\|","\\vert","\\Vert","\\lvert","\\rvert","\\lVert","\\rVert","\\lgroup","\\rgroup","\u27EE","\u27EF","\\lmoustache","\\rmoustache","\u23B0","\u23B1"]),Yd=new Set(["<",">","\\langle","\\rangle","/","\\backslash","\\lt","\\gt"]),Jn=[0,1.2,1.8,2.4,3],Vd=function(t,r,n,a,i){if(t==="<"||t==="\\lt"||t==="\u27E8"?t="\\langle":(t===">"||t==="\\gt"||t==="\u27E9")&&(t="\\rangle"),Wd.has(t)||Yd.has(t))return Ud(t,r,!1,n,a,i);if(Fx.has(t))return qd(t,Jn[r],!1,n,a,i);throw new Y("Illegal delimiter: '"+t+"'")},Hx=[{type:"small",style:de.SCRIPTSCRIPT},{type:"small",style:de.SCRIPT},{type:"small",style:de.TEXT},{type:"large",size:1},{type:"large",size:2},{type:"large",size:3},{type:"large",size:4}],Ux=[{type:"small",style:de.SCRIPTSCRIPT},{type:"small",style:de.SCRIPT},{type:"small",style:de.TEXT},{type:"stack"}],Gd=[{type:"small",style:de.SCRIPTSCRIPT},{type:"small",style:de.SCRIPT},{type:"small",style:de.TEXT},{type:"large",size:1},{type:"large",size:2},{type:"large",size:3},{type:"large",size:4},{type:"stack"}],qx=function(t){if(t.type==="small")return"Main-Regular";if(t.type==="large")return"Size"+t.size+"-Regular";if(t.type==="stack")return"Size4-Regular";var r=t.type;throw new Error("Add support for delim type '"+r+"' here.")},jd=function(t,r,n,a){for(var i=Math.min(2,3-a.style.size),o=i;o<n.length;o++){var l=n[o];if(l.type==="stack")break;var s=Zn(t,qx(l),"math"),u=s.height+s.depth;if(l.type==="small"){var p=a.havingBaseStyle(l.style);u*=p.sizeMultiplier}if(u>r)return l}return n[n.length-1]},_s=function(t,r,n,a,i,o){t==="<"||t==="\\lt"||t==="\u27E8"?t="\\langle":(t===">"||t==="\\gt"||t==="\u27E9")&&(t="\\rangle");var l;Yd.has(t)?l=Hx:Wd.has(t)?l=Gd:l=Ux;var s=jd(t,r,l,a);return s.type==="small"?Ox(t,s.style,n,a,i,o):s.type==="large"?Ud(t,s.size,n,a,i,o):qd(t,r,n,a,i,o)},ss=function(t,r,n,a,i,o){var l=a.fontMetrics().axisHeight*a.sizeMultiplier,s=901,u=5/a.fontMetrics().ptPerEm,p=Math.max(r-l,n+l),h=Math.max(p/500*s,2*p-u);return _s(t,h,!0,a,i,o)},Zp={"\\bigl":{mclass:"mopen",size:1},"\\Bigl":{mclass:"mopen",size:2},"\\biggl":{mclass:"mopen",size:3},"\\Biggl":{mclass:"mopen",size:4},"\\bigr":{mclass:"mclose",size:1},"\\Bigr":{mclass:"mclose",size:2},"\\biggr":{mclass:"mclose",size:3},"\\Biggr":{mclass:"mclose",size:4},"\\bigm":{mclass:"mrel",size:1},"\\Bigm":{mclass:"mrel",size:2},"\\biggm":{mclass:"mrel",size:3},"\\Biggm":{mclass:"mrel",size:4},"\\big":{mclass:"mord",size:1},"\\Big":{mclass:"mord",size:2},"\\bigg":{mclass:"mord",size:3},"\\Bigg":{mclass:"mord",size:4}},Wx=new Set(["(","\\lparen",")","\\rparen","[","\\lbrack","]","\\rbrack","\\{","\\lbrace","\\}","\\rbrace","\\lfloor","\\rfloor","\u230A","\u230B","\\lceil","\\rceil","\u2308","\u2309","<",">","\\langle","\u27E8","\\rangle","\u27E9","\\lt","\\gt","\\lvert","\\rvert","\\lVert","\\rVert","\\lgroup","\\rgroup","\u27EE","\u27EF","\\lmoustache","\\rmoustache","\u23B0","\u23B1","/","\\backslash","|","\\vert","\\|","\\Vert","\\uparrow","\\Uparrow","\\downarrow","\\Downarrow","\\updownarrow","\\Updownarrow","."]);function Jp(e){return"isMiddle"in e}function Pi(e,t){var r=Ri(e);if(r&&Wx.has(r.text))return r;throw r?new Y("Invalid delimiter '"+r.text+"' after '"+t.funcName+"'",e):new Y("Invalid delimiter type '"+e.type+"'",e)}Z({type:"delimsizing",names:["\\bigl","\\Bigl","\\biggl","\\Biggl","\\bigr","\\Bigr","\\biggr","\\Biggr","\\bigm","\\Bigm","\\biggm","\\Biggm","\\big","\\Big","\\bigg","\\Bigg"],props:{numArgs:1,argTypes:["primitive"]},handler:(e,t)=>{var r=Pi(t[0],e);return{type:"delimsizing",mode:e.parser.mode,size:Zp[e.funcName].size,mclass:Zp[e.funcName].mclass,delim:r.text}},htmlBuilder:(e,t)=>e.delim==="."?U([e.mclass]):Vd(e.delim,e.size,t,e.mode,[e.mclass]),mathmlBuilder:e=>{var t=[];e.delim!=="."&&t.push(vt(e.delim,e.mode));var r=new V("mo",t);e.mclass==="mopen"||e.mclass==="mclose"?r.setAttribute("fence","true"):r.setAttribute("fence","false"),r.setAttribute("stretchy","true");var n=X(Jn[e.size]);return r.setAttribute("minsize",n),r.setAttribute("maxsize",n),r}});function ed(e){if(!e.body)throw new Error("Bug: The leftright ParseNode wasn't fully parsed.")}Z({type:"leftright-right",names:["\\right"],props:{numArgs:1,primitive:!0},handler:(e,t)=>{var r=e.parser.gullet.macros.get("\\current@color");if(r&&typeof r!="string")throw new Y("\\current@color set to non-string in \\right");return{type:"leftright-right",mode:e.parser.mode,delim:Pi(t[0],e).text,color:r}}});Z({type:"leftright",names:["\\left"],props:{numArgs:1,primitive:!0},handler:(e,t)=>{var r=Pi(t[0],e),n=e.parser;++n.leftrightDepth;var a=n.parseExpression(!1);--n.leftrightDepth,n.expect("\\right",!1);var i=fe(n.parseFunction(),"leftright-right");return{type:"leftright",mode:n.mode,body:a,left:r.text,right:i.delim,rightColor:i.color}},htmlBuilder:(e,t)=>{ed(e);for(var r=qe(e.body,t,!0,["mopen","mclose"]),n=0,a=0,i=!1,o=0;o<r.length;o++){var l=r[o];Jp(l)?i=!0:(n=Math.max(r[o].height,n),a=Math.max(r[o].depth,a))}n*=t.sizeMultiplier,a*=t.sizeMultiplier;var s;if(e.left==="."?s=na(t,["mopen"]):s=ss(e.left,n,a,t,e.mode,["mopen"]),r.unshift(s),i)for(var u=1;u<r.length;u++){var p=r[u];if(Jp(p)){var h=p.isMiddle;r[u]=ss(h.delim,n,a,h.options,e.mode,[])}}var m;if(e.right===".")m=na(t,["mclose"]);else{var g=e.rightColor?t.withColor(e.rightColor):t;m=ss(e.right,n,a,g,e.mode,["mclose"])}return r.push(m),U(["minner"],r,t)},mathmlBuilder:(e,t)=>{ed(e);var r=wt(e.body,t);if(e.left!=="."){var n=new V("mo",[vt(e.left,e.mode)]);n.setAttribute("fence","true"),r.unshift(n)}if(e.right!=="."){var a=new V("mo",[vt(e.right,e.mode)]);a.setAttribute("fence","true"),e.rightColor&&a.setAttribute("mathcolor",e.rightColor),r.push(a)}return Fs(r)}});Z({type:"middle",names:["\\middle"],props:{numArgs:1,primitive:!0},handler:(e,t)=>{var r=Pi(t[0],e);if(!e.parser.leftrightDepth)throw new Y("\\middle without preceding \\left",r);return{type:"middle",mode:e.parser.mode,delim:r.text}},htmlBuilder:(e,t)=>{var r;return e.delim==="."?r=na(t,[]):(r=Vd(e.delim,1,t,e.mode,[]),r.isMiddle={delim:e.delim,options:t}),r},mathmlBuilder:(e,t)=>{var r=e.delim==="\\vert"||e.delim==="|"?vt("|","text"):vt(e.delim,e.mode),n=new V("mo",[r]);return n.setAttribute("fence","true"),n.setAttribute("lspace","0.05em"),n.setAttribute("rspace","0.05em"),n}});var Bi=(e,t)=>{var r=Tn(ye(e.body,t),t),n=e.label.slice(1),a=t.sizeMultiplier,i,o,l=ir(e.body);if(n==="sout")i=U(["stretchy","sout"]),i.height=t.fontMetrics().defaultRuleThickness/a,o=-.5*t.fontMetrics().xHeight;else if(n==="phase"){var s=De({number:.6,unit:"pt"},t),u=De({number:.35,unit:"ex"},t),p=t.havingBaseSizing();a=a/p.sizeMultiplier;var h=r.height+r.depth+s+u;r.style.paddingLeft=X(h/2+s);var m=Math.floor(1e3*h*a),g=q4(m),y=new Dt([new Yt("phase",g)],{width:"400em",height:X(m/1e3),viewBox:"0 0 400000 "+m,preserveAspectRatio:"xMinYMin slice"});i=Cr(["hide-tail"],[y],t),i.style.height=X(h),o=r.depth+s+u}else{/cancel/.test(n)?l||r.classes.push("cancel-pad"):n==="angl"?r.classes.push("anglpad"):r.classes.push("boxpad");var S,_,A=0;/box/.test(n)?(A=Math.max(t.fontMetrics().fboxrule,t.minRuleThickness),S=t.fontMetrics().fboxsep+(n==="colorbox"?0:A),_=S):n==="angl"?(A=Math.max(t.fontMetrics().defaultRuleThickness,t.minRuleThickness),S=4*A,_=Math.max(0,.25-r.depth)):(S=l?.2:0,_=S),i=vx(r,n,S,_,t),/fbox|boxed|fcolorbox/.test(n)?(i.style.borderStyle="solid",i.style.borderWidth=X(A)):n==="angl"&&A!==.049&&(i.style.borderTopWidth=X(A),i.style.borderRightWidth=X(A)),o=r.depth+_,e.backgroundColor&&(i.style.backgroundColor=e.backgroundColor,e.borderColor&&(i.style.borderColor=e.borderColor))}var D;if(e.backgroundColor)D=we({positionType:"individualShift",children:[{type:"elem",elem:i,shift:o},{type:"elem",elem:r,shift:0}]});else{var z=/cancel|phase/.test(n)?["svg-align"]:[];D=we({positionType:"individualShift",children:[{type:"elem",elem:r,shift:0},{type:"elem",elem:i,shift:o,wrapperClasses:z}]})}return/cancel/.test(n)&&(D.height=r.height,D.depth=r.depth),/cancel/.test(n)&&!l?U(["mord","cancel-lap"],[D],t):U(["mord"],[D],t)},Fi=(e,t)=>{var r,n=new V(e.label.includes("colorbox")?"mpadded":"menclose",[Ee(e.body,t)]);switch(e.label){case"\\cancel":n.setAttribute("notation","updiagonalstrike");break;case"\\bcancel":n.setAttribute("notation","downdiagonalstrike");break;case"\\phase":n.setAttribute("notation","phasorangle");break;case"\\sout":n.setAttribute("notation","horizontalstrike");break;case"\\fbox":n.setAttribute("notation","box");break;case"\\angl":n.setAttribute("notation","actuarial");break;case"\\fcolorbox":case"\\colorbox":if(r=t.fontMetrics().fboxsep*t.fontMetrics().ptPerEm,n.setAttribute("width","+"+2*r+"pt"),n.setAttribute("height","+"+2*r+"pt"),n.setAttribute("lspace",r+"pt"),n.setAttribute("voffset",r+"pt"),e.label==="\\fcolorbox"){var a=Math.max(t.fontMetrics().fboxrule,t.minRuleThickness);n.setAttribute("style","border: "+X(a)+" solid "+e.borderColor)}break;case"\\xcancel":n.setAttribute("notation","updiagonalstrike downdiagonalstrike");break}return e.backgroundColor&&n.setAttribute("mathbackground",e.backgroundColor),n};Z({type:"enclose",names:["\\colorbox"],props:{numArgs:2,allowedInText:!0,argTypes:["color","hbox"]},handler(e,t,r){var{parser:n,funcName:a}=e,i=fe(t[0],"color-token").color,o=t[1];return{type:"enclose",mode:n.mode,label:a,backgroundColor:i,body:o}},htmlBuilder:Bi,mathmlBuilder:Fi});Z({type:"enclose",names:["\\fcolorbox"],props:{numArgs:3,allowedInText:!0,argTypes:["color","color","hbox"]},handler(e,t,r){var{parser:n,funcName:a}=e,i=fe(t[0],"color-token").color,o=fe(t[1],"color-token").color,l=t[2];return{type:"enclose",mode:n.mode,label:a,backgroundColor:o,borderColor:i,body:l}},htmlBuilder:Bi,mathmlBuilder:Fi});Z({type:"enclose",names:["\\fbox"],props:{numArgs:1,argTypes:["hbox"],allowedInText:!0},handler(e,t){var{parser:r}=e;return{type:"enclose",mode:r.mode,label:"\\fbox",body:t[0]}}});Z({type:"enclose",names:["\\cancel","\\bcancel","\\xcancel","\\phase"],props:{numArgs:1},handler(e,t){var{parser:r,funcName:n}=e,a=t[0];return{type:"enclose",mode:r.mode,label:n,body:a}},htmlBuilder:Bi,mathmlBuilder:Fi});Z({type:"enclose",names:["\\sout"],props:{numArgs:1,allowedInText:!0},handler(e,t){var{parser:r,funcName:n}=e;r.mode==="math"&&r.settings.reportNonstrict("mathVsSout","LaTeX's \\sout works only in text mode");var a=t[0];return{type:"enclose",mode:r.mode,label:n,body:a}},htmlBuilder:Bi,mathmlBuilder:Fi});Z({type:"enclose",names:["\\angl"],props:{numArgs:1,argTypes:["hbox"],allowedInText:!1},handler(e,t){var{parser:r}=e;return{type:"enclose",mode:r.mode,label:"\\angl",body:t[0]}}});var Xd={};function Vt(e){for(var{type:t,names:r,props:n,handler:a,htmlBuilder:i,mathmlBuilder:o}=e,l={type:t,numArgs:n.numArgs||0,allowedInText:!1,numOptionalArgs:0,handler:a},s=0;s<r.length;++s)Xd[r[s]]=l;i&&(Si[t]=i),o&&(Ai[t]=o)}var Qd={};function b(e,t){Qd[e]=t}var Je=class{constructor(t,r,n){this.lexer=void 0,this.start=void 0,this.end=void 0,this.lexer=t,this.start=r,this.end=n}static range(t,r){return r?!t||!t.loc||!r.loc||t.loc.lexer!==r.loc.lexer?null:new Je(t.loc.lexer,t.loc.start,r.loc.end):t&&t.loc}},lt=class{constructor(t,r){this.text=void 0,this.loc=void 0,this.noexpand=void 0,this.treatAsRelax=void 0,this.text=t,this.loc=r}range(t,r){return new lt(r,Je.range(this,t))}};function td(e){var t=[];e.consumeSpaces();var r=e.fetch().text;for(r==="\\relax"&&(e.consume(),e.consumeSpaces(),r=e.fetch().text);r==="\\hline"||r==="\\hdashline";)e.consume(),t.push(r==="\\hdashline"),e.consumeSpaces(),r=e.fetch().text;return t}var Hi=e=>{var t=e.parser.settings;if(!t.displayMode)throw new Y("{"+e.envName+"} can be used only in display mode.")},Yx=new Set(["gather","gather*"]);function Ws(e){if(!e.includes("ed"))return!e.includes("*")}function _r(e,t,r){var{hskipBeforeAndAfter:n,addJot:a,cols:i,arraystretch:o,colSeparationType:l,autoTag:s,singleRow:u,emptySingleRow:p,maxNumCols:h,leqno:m}=t;if(e.gullet.beginGroup(),u||e.gullet.macros.set("\\cr","\\\\\\relax"),!o){var g=e.gullet.expandMacroAsText("\\arraystretch");if(g==null)o=1;else if(o=parseFloat(g),!o||o<0)throw new Y("Invalid \\arraystretch: "+g)}e.gullet.beginGroup();var y=[],S=[y],_=[],A=[],D=s!=null?[]:void 0;function z(){s&&e.gullet.macros.set("\\@eqnsw","1",!0)}function Q(){D&&(e.gullet.macros.get("\\df@tag")?(D.push(e.subparse([new lt("\\df@tag")])),e.gullet.macros.set("\\df@tag",void 0,!0)):D.push(Boolean(s)&&e.gullet.macros.get("\\@eqnsw")==="1"))}for(z(),A.push(td(e));;){var G=e.parseExpression(!1,u?"\\end":"\\\\");e.gullet.endGroup(),e.gullet.beginGroup();var L={type:"ordgroup",mode:e.mode,body:G};r&&(L={type:"styling",mode:e.mode,style:r,resetFont:!0,body:[L]}),y.push(L);var K=e.fetch().text;if(K==="&"){if(h&&y.length===h){if(u||l)throw new Y("Too many tab characters: &",e.nextToken);e.settings.reportNonstrict("textEnv","Too few columns specified in the {array} column argument.")}e.consume()}else if(K==="\\end"){Q(),y.length===1&&L.type==="styling"&&L.body.length===1&&L.body[0].type==="ordgroup"&&L.body[0].body.length===0&&(S.length>1||!p)&&S.pop(),A.length<S.length+1&&A.push([]);break}else if(K==="\\\\"){e.consume();var re=void 0;e.gullet.future().text!==" "&&(re=e.parseSizeGroup(!0)),_.push(re?re.value:null),Q(),A.push(td(e)),y=[],S.push(y),z()}else throw new Y("Expected & or \\\\ or \\cr or \\end",e.nextToken)}return e.gullet.endGroup(),e.gullet.endGroup(),{type:"array",mode:e.mode,addJot:a,arraystretch:o,body:S,cols:i,rowGaps:_,hskipBeforeAndAfter:n,hLinesBeforeRow:A,colSeparationType:l,tags:D,leqno:m}}function Ys(e){return e.slice(0,1)==="d"?"display":"text"}var Gt=function(t,r){var n,a,i=t.body.length,o=t.hLinesBeforeRow,l=0,s=new Array(i),u=[],p=Math.max(r.fontMetrics().arrayRuleWidth,r.minRuleThickness),h=1/r.fontMetrics().ptPerEm,m=5*h;if(t.colSeparationType&&t.colSeparationType==="small"){var g=r.havingStyle(de.SCRIPT).sizeMultiplier;m=.2778*(g/r.sizeMultiplier)}var y=t.colSeparationType==="CD"?De({number:3,unit:"ex"},r):12*h,S=3*h,_=t.arraystretch*y,A=.7*_,D=.3*_,z=0;function Q(j){for(var se=0;se<j.length;++se)se>0&&(z+=.25),u.push({pos:z,isDashed:j[se]})}for(Q(o[0]),n=0;n<t.body.length;++n){var G=t.body[n],L=A,K=D;l<G.length&&(l=G.length);var re={cells:new Array(G.length),height:0,depth:0,pos:0};for(a=0;a<G.length;++a){var ee=ye(G[a],r);K<ee.depth&&(K=ee.depth),L<ee.height&&(L=ee.height),re.cells[a]=ee}var O=t.rowGaps[n],he=0;O&&(he=De(O,r),he>0&&(he+=D,K<he&&(K=he),he=0)),t.addJot&&n<t.body.length-1&&(K+=S),re.height=L,re.depth=K,z+=L,re.pos=z,z+=K+he,s[n]=re,Q(o[n+1])}var oe=z/2+r.fontMetrics().axisHeight,te=t.cols||[],ce=[],le,be,ke=[];if(t.tags&&t.tags.some(j=>j))for(n=0;n<i;++n){var We=s[n],pt=We.pos-oe,C=t.tags[n],Re=void 0;C===!0?Re=U(["eqn-num"],[],r):C===!1?Re=U([],[],r):Re=U([],qe(C,r,!0),r),Re.depth=We.depth,Re.height=We.height,ke.push({type:"elem",elem:Re,shift:pt})}for(a=0,be=0;a<l||be<te.length;++a,++be){for(var nt,I=te[be],Ye=!0;((Kt=I)==null?void 0:Kt.type)==="separator";){var Kt;if(Ye||(le=U(["arraycolsep"],[]),le.style.width=X(r.fontMetrics().doubleRuleSep),ce.push(le)),I.separator==="|"||I.separator===":"){var tn=I.separator==="|"?"solid":"dashed",It=U(["vertical-separator"],[],r);It.style.height=X(z),It.style.borderRightWidth=X(p),It.style.borderRightStyle=tn,It.style.margin="0 "+X(-p/2);var Pe=z-oe;Pe&&(It.style.verticalAlign=X(-Pe)),ce.push(It)}else throw new Y("Invalid separator type: "+I.separator);be++,I=te[be],Ye=!1}if(!(a>=l)){var yt=void 0;if(a>0||t.hskipBeforeAndAfter){var Tt,Zt;yt=(Tt=(Zt=I)==null?void 0:Zt.pregap)!=null?Tt:m,yt!==0&&(le=U(["arraycolsep"],[]),le.style.width=X(yt),ce.push(le))}var Rt=[];for(n=0;n<i;++n){var xr=s[n],rn=xr.cells[a];if(rn){var Ho=xr.pos-oe;rn.depth=xr.depth,rn.height=xr.height,Rt.push({type:"elem",elem:rn,shift:Ho})}}var Aa=we({positionType:"individualShift",children:Rt}),Ca=U(["col-align-"+(((nt=I)==null?void 0:nt.align)||"c")],[Aa]);if(ce.push(Ca),a<l-1||t.hskipBeforeAndAfter){var Ln,Ia;yt=(Ln=(Ia=I)==null?void 0:Ia.postgap)!=null?Ln:m,yt!==0&&(le=U(["arraycolsep"],[]),le.style.width=X(yt),ce.push(le))}}}var Lr=U(["mtable"],ce);if(u.length>0){for(var _a=yn("hline",r,p),Uo=yn("hdashline",r,p),On=[{type:"elem",elem:Lr,shift:0}];u.length>0;){var Na=u.pop(),Da=Na.pos-oe;Na.isDashed?On.push({type:"elem",elem:Uo,shift:Da}):On.push({type:"elem",elem:_a,shift:Da})}Lr=we({positionType:"individualShift",children:On})}if(ke.length===0)return U(["mord"],[Lr],r);var qo=we({positionType:"individualShift",children:ke}),P=U(["tag"],[qo],r);return lr([Lr,P])},Vx={c:"center ",l:"left ",r:"right "},jt=function(t,r){for(var n=[],a=new V("mtd",[],["mtr-glue"]),i=new V("mtd",[],["mml-eqn-num"]),o=0;o<t.body.length;o++){for(var l=t.body[o],s=[],u=0;u<l.length;u++)s.push(new V("mtd",[Ee(l[u],r)]));t.tags&&t.tags[o]&&(s.unshift(a),s.push(a),t.leqno?s.unshift(i):s.push(i)),n.push(new V("mtr",s))}var p=new V("mtable",n),h=t.arraystretch===.5?.1:.16+t.arraystretch-1+(t.addJot?.09:0);p.setAttribute("rowspacing",X(h));var m="",g="";if(t.cols&&t.cols.length>0){var y=t.cols,S="",_=!1,A=0,D=y.length;y[0].type==="separator"&&(m+="top ",A=1),y[y.length-1].type==="separator"&&(m+="bottom ",D-=1);for(var z=A;z<D;z++){var Q=y[z];Q.type==="align"?(g+=Vx[Q.align],_&&(S+="none "),_=!0):Q.type==="separator"&&_&&(S+=Q.separator==="|"?"solid ":"dashed ",_=!1)}p.setAttribute("columnalign",g.trim()),/[sd]/.test(S)&&p.setAttribute("columnlines",S.trim())}if(t.colSeparationType==="align"){for(var G=t.cols||[],L="",K=1;K<G.length;K++)L+=K%2?"0em ":"1em ";p.setAttribute("columnspacing",L.trim())}else t.colSeparationType==="alignat"||t.colSeparationType==="gather"?p.setAttribute("columnspacing","0em"):t.colSeparationType==="small"?p.setAttribute("columnspacing","0.2778em"):t.colSeparationType==="CD"?p.setAttribute("columnspacing","0.5em"):p.setAttribute("columnspacing","1em");var re="",ee=t.hLinesBeforeRow;m+=ee[0].length>0?"left ":"",m+=ee[ee.length-1].length>0?"right ":"";for(var O=1;O<ee.length-1;O++)re+=ee[O].length===0?"none ":ee[O][0]?"dashed ":"solid ";return/[sd]/.test(re)&&p.setAttribute("rowlines",re.trim()),m!==""&&(p=new V("menclose",[p]),p.setAttribute("notation",m.trim())),t.arraystretch&&t.arraystretch<1&&(p=new V("mstyle",[p]),p.setAttribute("scriptlevel","1")),p},$d=function(t,r){t.envName.includes("ed")||Hi(t);var n=[],a=t.envName.includes("at")?"alignat":"align",i=t.envName==="split",o=_r(t.parser,{cols:n,addJot:!0,autoTag:i?void 0:Ws(t.envName),emptySingleRow:!0,colSeparationType:a,maxNumCols:i?2:void 0,leqno:t.parser.settings.leqno},"display"),l=0,s=0,u={type:"ordgroup",mode:t.mode,body:[]};if(r[0]&&r[0].type==="ordgroup"){for(var p="",h=0;h<r[0].body.length;h++){var m=fe(r[0].body[h],"textord");p+=m.text}l=Number(p),s=l*2}var g=!s;o.body.forEach(function(A){for(var D=1;D<A.length;D+=2){var z=fe(A[D],"styling"),Q=fe(z.body[0],"ordgroup");Q.body.unshift(u)}if(g)s<A.length&&(s=A.length);else{var G=A.length/2;if(l<G)throw new Y("Too many math in a row: "+("expected "+l+", but got "+G),A[0])}});for(var y=0;y<s;++y){var S="r",_=0;y%2===1?S="l":y>0&&g&&(_=1),n[y]={type:"align",align:S,pregap:_,postgap:0}}return o.colSeparationType=g?"align":"alignat",o};Vt({type:"array",names:["array","darray"],props:{numArgs:1},handler(e,t){var r=Ri(t[0]),n=r?[t[0]]:fe(t[0],"ordgroup").body,a=n.map(function(o){var l=Oi(o),s=l.text;if("lcr".includes(s))return{type:"align",align:s};if(s==="|")return{type:"separator",separator:"|"};if(s===":")return{type:"separator",separator:":"};throw new Y("Unknown column alignment: "+s,o)}),i={cols:a,hskipBeforeAndAfter:!0,maxNumCols:a.length};return _r(e.parser,i,Ys(e.envName))},htmlBuilder:Gt,mathmlBuilder:jt});Vt({type:"array",names:["matrix","pmatrix","bmatrix","Bmatrix","vmatrix","Vmatrix","matrix*","pmatrix*","bmatrix*","Bmatrix*","vmatrix*","Vmatrix*"],props:{numArgs:0},handler(e){var t={matrix:null,pmatrix:["(",")"],bmatrix:["[","]"],Bmatrix:["\\{","\\}"],vmatrix:["|","|"],Vmatrix:["\\Vert","\\Vert"]}[e.envName.replace("*","")],r="c",n={hskipBeforeAndAfter:!1,cols:[{type:"align",align:r}]};if(e.envName.charAt(e.envName.length-1)==="*"){var a=e.parser;if(a.consumeSpaces(),a.fetch().text==="["){if(a.consume(),a.consumeSpaces(),r=a.fetch().text,!"lcr".includes(r))throw new Y("Expected l or c or r",a.nextToken);a.consume(),a.consumeSpaces(),a.expect("]"),a.consume(),n.cols=[{type:"align",align:r}]}}var i=_r(e.parser,n,Ys(e.envName)),o=Math.max(0,...i.body.map(l=>l.length));return i.cols=new Array(o).fill({type:"align",align:r}),t?{type:"leftright",mode:e.mode,body:[i],left:t[0],right:t[1],rightColor:void 0}:i},htmlBuilder:Gt,mathmlBuilder:jt});Vt({type:"array",names:["smallmatrix"],props:{numArgs:0},handler(e){var t={arraystretch:.5},r=_r(e.parser,t,"script");return r.colSeparationType="small",r},htmlBuilder:Gt,mathmlBuilder:jt});Vt({type:"array",names:["subarray"],props:{numArgs:1},handler(e,t){var r=Ri(t[0]),n=r?[t[0]]:fe(t[0],"ordgroup").body,a=n.map(function(l){var s=Oi(l),u=s.text;if("lc".includes(u))return{type:"align",align:u};throw new Y("Unknown column alignment: "+u,l)});if(a.length>1)throw new Y("{subarray} can contain only one column");var i={cols:a,hskipBeforeAndAfter:!1,arraystretch:.5},o=_r(e.parser,i,"script");if(o.body.length>0&&o.body[0].length>1)throw new Y("{subarray} can contain only one column");return o},htmlBuilder:Gt,mathmlBuilder:jt});Vt({type:"array",names:["cases","dcases","rcases","drcases"],props:{numArgs:0},handler(e){var t={arraystretch:1.2,cols:[{type:"align",align:"l",pregap:0,postgap:1},{type:"align",align:"l",pregap:0,postgap:0}]},r=_r(e.parser,t,Ys(e.envName));return{type:"leftright",mode:e.mode,body:[r],left:e.envName.includes("r")?".":"\\{",right:e.envName.includes("r")?"\\}":".",rightColor:void 0}},htmlBuilder:Gt,mathmlBuilder:jt});Vt({type:"array",names:["align","align*","aligned","split"],props:{numArgs:0},handler:$d,htmlBuilder:Gt,mathmlBuilder:jt});Vt({type:"array",names:["gathered","gather","gather*"],props:{numArgs:0},handler(e){Yx.has(e.envName)&&Hi(e);var t={cols:[{type:"align",align:"c"}],addJot:!0,colSeparationType:"gather",autoTag:Ws(e.envName),emptySingleRow:!0,leqno:e.parser.settings.leqno};return _r(e.parser,t,"display")},htmlBuilder:Gt,mathmlBuilder:jt});Vt({type:"array",names:["alignat","alignat*","alignedat"],props:{numArgs:1},handler:$d,htmlBuilder:Gt,mathmlBuilder:jt});Vt({type:"array",names:["equation","equation*"],props:{numArgs:0},handler(e){Hi(e);var t={autoTag:Ws(e.envName),emptySingleRow:!0,singleRow:!0,maxNumCols:1,leqno:e.parser.settings.leqno};return _r(e.parser,t,"display")},htmlBuilder:Gt,mathmlBuilder:jt});Vt({type:"array",names:["CD"],props:{numArgs:0},handler(e){return Hi(e),Mx(e.parser)},htmlBuilder:Gt,mathmlBuilder:jt});b("\\nonumber","\\gdef\\@eqnsw{0}");b("\\notag","\\nonumber");Z({type:"text",names:["\\hline","\\hdashline"],props:{numArgs:0,allowedInText:!0,allowedInMath:!0},handler(e,t){throw new Y(e.funcName+" valid only within array environment")}});var rd=Xd;Z({type:"environment",names:["\\begin","\\end"],props:{numArgs:1,argTypes:["text"]},handler(e,t){var{parser:r,funcName:n}=e,a=t[0];if(a.type!=="ordgroup")throw new Y("Invalid environment name",a);for(var i="",o=0;o<a.body.length;++o)i+=fe(a.body[o],"textord").text;if(n==="\\begin"){if(!rd.hasOwnProperty(i))throw new Y("No such environment: "+i,a);var l=rd[i],{args:s,optArgs:u}=r.parseArguments("\\begin{"+i+"}",l),p={mode:r.mode,envName:i,parser:r},h=l.handler(p,s,u);r.expect("\\end",!1);var m=r.nextToken,g=fe(r.parseFunction(),"environment");if(g.name!==i)throw new Y("Mismatch: \\begin{"+i+"} matched by \\end{"+g.name+"}",m);return h}return{type:"environment",mode:r.mode,name:i,nameGroup:a}}});var Kd=(e,t)=>{var r=e.font,n=t.withFont(r);return ye(e.body,n)},Zd=(e,t)=>{var r=e.font,n=t.withFont(r);return Ee(e.body,n)},nd={"\\Bbb":"\\mathbb","\\bold":"\\mathbf","\\frak":"\\mathfrak"};Z({type:"font",names:["\\mathrm","\\mathit","\\mathbf","\\mathnormal","\\mathsfit","\\mathbb","\\mathcal","\\mathfrak","\\mathscr","\\mathsf","\\mathtt","\\Bbb","\\bold","\\frak"],props:{numArgs:1,allowedInArgument:!0},handler:(e,t)=>{var{parser:r,funcName:n}=e,a=Ci(t[0]),i=n;return i in nd&&(i=nd[i]),{type:"font",mode:r.mode,font:i.slice(1),body:a}},htmlBuilder:Kd,mathmlBuilder:Zd});Z({type:"mclass",names:["\\boldsymbol","\\bm"],props:{numArgs:1},handler:(e,t)=>{var{parser:r}=e,n=t[0];return{type:"mclass",mode:r.mode,mclass:zi(n),body:[{type:"font",mode:r.mode,font:"boldsymbol",body:n}],isCharacterBox:ir(n)}}});Z({type:"font",names:["\\rm","\\sf","\\tt","\\bf","\\it","\\cal"],props:{numArgs:0,allowedInText:!0},handler:(e,t)=>{var{parser:r,funcName:n,breakOnTokenText:a}=e,{mode:i}=r,o=r.parseExpression(!0,a);return{type:"font",mode:i,font:"math"+n.slice(1),body:{type:"ordgroup",mode:r.mode,body:o}}},htmlBuilder:Kd,mathmlBuilder:Zd});var Gx=(e,t)=>{var r=t.style,n=r.fracNum(),a=r.fracDen(),i;i=t.havingStyle(n);var o=ye(e.numer,i,t);if(e.continued){var l=8.5/t.fontMetrics().ptPerEm,s=3.5/t.fontMetrics().ptPerEm;o.height=o.height<l?l:o.height,o.depth=o.depth<s?s:o.depth}i=t.havingStyle(a);var u=ye(e.denom,i,t),p,h,m;e.hasBarLine?(e.barSize?(h=De(e.barSize,t),p=yn("frac-line",t,h)):p=yn("frac-line",t),h=p.height,m=p.height):(p=null,h=0,m=t.fontMetrics().defaultRuleThickness);var g,y,S;r.size===de.DISPLAY.size?(g=t.fontMetrics().num1,h>0?y=3*m:y=7*m,S=t.fontMetrics().denom1):(h>0?(g=t.fontMetrics().num2,y=m):(g=t.fontMetrics().num3,y=3*m),S=t.fontMetrics().denom2);var _;if(p){var D=t.fontMetrics().axisHeight;g-o.depth-(D+.5*h)<y&&(g+=y-(g-o.depth-(D+.5*h))),D-.5*h-(u.height-S)<y&&(S+=y-(D-.5*h-(u.height-S)));var z=-(D-.5*h);_=we({positionType:"individualShift",children:[{type:"elem",elem:u,shift:S},{type:"elem",elem:p,shift:z},{type:"elem",elem:o,shift:-g}]})}else{var A=g-o.depth-(u.height-S);A<y&&(g+=.5*(y-A),S+=.5*(y-A)),_=we({positionType:"individualShift",children:[{type:"elem",elem:u,shift:S},{type:"elem",elem:o,shift:-g}]})}i=t.havingStyle(r),_.height*=i.sizeMultiplier/t.sizeMultiplier,_.depth*=i.sizeMultiplier/t.sizeMultiplier;var Q;r.size===de.DISPLAY.size?Q=t.fontMetrics().delim1:r.size===de.SCRIPTSCRIPT.size?Q=t.havingStyle(de.SCRIPT).fontMetrics().delim2:Q=t.fontMetrics().delim2;var G,L;return e.leftDelim==null?G=na(t,["mopen"]):G=_s(e.leftDelim,Q,!0,t.havingStyle(r),e.mode,["mopen"]),e.continued?L=U([]):e.rightDelim==null?L=na(t,["mclose"]):L=_s(e.rightDelim,Q,!0,t.havingStyle(r),e.mode,["mclose"]),U(["mord"].concat(i.sizingClasses(t)),[G,U(["mfrac"],[_]),L],t)},jx=(e,t)=>{var r=new V("mfrac",[Ee(e.numer,t),Ee(e.denom,t)]);if(!e.hasBarLine)r.setAttribute("linethickness","0px");else if(e.barSize){var n=De(e.barSize,t);r.setAttribute("linethickness",X(n))}if(e.leftDelim!=null||e.rightDelim!=null){var a=[];if(e.leftDelim!=null){var i=new V("mo",[new Le(e.leftDelim.replace("\\",""))]);i.setAttribute("fence","true"),a.push(i)}if(a.push(r),e.rightDelim!=null){var o=new V("mo",[new Le(e.rightDelim.replace("\\",""))]);o.setAttribute("fence","true"),a.push(o)}return Fs(a)}return r},Jd=(e,t)=>{if(!t)return e;var r={type:"styling",mode:e.mode,style:t,body:[e]};return r};Z({type:"genfrac",names:["\\cfrac","\\dfrac","\\frac","\\tfrac","\\dbinom","\\binom","\\tbinom","\\\\atopfrac","\\\\bracefrac","\\\\brackfrac"],props:{numArgs:2,allowedInArgument:!0},handler:(e,t)=>{var{parser:r,funcName:n}=e,a=t[0],i=t[1],o,l=null,s=null;switch(n){case"\\cfrac":case"\\dfrac":case"\\frac":case"\\tfrac":o=!0;break;case"\\\\atopfrac":o=!1;break;case"\\dbinom":case"\\binom":case"\\tbinom":o=!1,l="(",s=")";break;case"\\\\bracefrac":o=!1,l="\\{",s="\\}";break;case"\\\\brackfrac":o=!1,l="[",s="]";break;default:throw new Error("Unrecognized genfrac command")}var u=n==="\\cfrac",p=null;return u||n.startsWith("\\d")?p="display":n.startsWith("\\t")&&(p="text"),Jd({type:"genfrac",mode:r.mode,numer:a,denom:i,continued:u,hasBarLine:o,leftDelim:l,rightDelim:s,barSize:null},p)},htmlBuilder:Gx,mathmlBuilder:jx});Z({type:"infix",names:["\\over","\\choose","\\atop","\\brace","\\brack"],props:{numArgs:0,infix:!0},handler(e){var{parser:t,funcName:r,token:n}=e,a;switch(r){case"\\over":a="\\frac";break;case"\\choose":a="\\binom";break;case"\\atop":a="\\\\atopfrac";break;case"\\brace":a="\\\\bracefrac";break;case"\\brack":a="\\\\brackfrac";break;default:throw new Error("Unrecognized infix genfrac command")}return{type:"infix",mode:t.mode,replaceWith:a,token:n}}});var ad=["display","text","script","scriptscript"],id=function(t){var r=null;return t.length>0&&(r=t,r=r==="."?null:r),r};Z({type:"genfrac",names:["\\genfrac"],props:{numArgs:6,allowedInArgument:!0,argTypes:["math","math","size","text","math","math"]},handler(e,t){var{parser:r}=e,n=t[4],a=t[5],i=Ci(t[0]),o=i.type==="atom"&&i.family==="open"?id(i.text):null,l=Ci(t[1]),s=l.type==="atom"&&l.family==="close"?id(l.text):null,u=fe(t[2],"size"),p,h=null;u.isBlank?p=!0:(h=u.value,p=h.number>0);var m=null,g=t[3];if(g.type==="ordgroup"){if(g.body.length>0){var y=fe(g.body[0],"textord");m=ad[Number(y.text)]}}else g=fe(g,"textord"),m=ad[Number(g.text)];return Jd({type:"genfrac",mode:r.mode,numer:n,denom:a,continued:!1,hasBarLine:p,barSize:h,leftDelim:o,rightDelim:s},m)}});Z({type:"infix",names:["\\above"],props:{numArgs:1,argTypes:["size"],infix:!0},handler(e,t){var{parser:r,funcName:n,token:a}=e;return{type:"infix",mode:r.mode,replaceWith:"\\\\abovefrac",size:fe(t[0],"size").value,token:a}}});Z({type:"genfrac",names:["\\\\abovefrac"],props:{numArgs:3,argTypes:["math","size","math"]},handler:(e,t)=>{var{parser:r,funcName:n}=e,a=t[0],i=fe(t[1],"infix").size;if(!i)throw new Error("\\\\abovefrac expected size, but got "+String(i));var o=t[2],l=i.number>0;return{type:"genfrac",mode:r.mode,numer:a,denom:o,continued:!1,hasBarLine:l,barSize:i,leftDelim:null,rightDelim:null}}});var eh=(e,t)=>{var r=t.style,n,a;e.type==="supsub"?(n=e.sup?ye(e.sup,t.havingStyle(r.sup()),t):ye(e.sub,t.havingStyle(r.sub()),t),a=fe(e.base,"horizBrace")):a=fe(e,"horizBrace");var i=ye(a.base,t.havingBaseStyle(de.DISPLAY)),o=Li(a,t),l;if(a.isOver?l=we({positionType:"firstBaseline",children:[{type:"elem",elem:i},{type:"kern",size:.1},{type:"elem",elem:o,wrapperClasses:["svg-align"]}]}):l=we({positionType:"bottom",positionData:i.depth+.1+o.height,children:[{type:"elem",elem:o,wrapperClasses:["svg-align"]},{type:"kern",size:.1},{type:"elem",elem:i}]}),n){var s=U(["minner",a.isOver?"mover":"munder"],[l],t);a.isOver?l=we({positionType:"firstBaseline",children:[{type:"elem",elem:s},{type:"kern",size:.2},{type:"elem",elem:n}]}):l=we({positionType:"bottom",positionData:s.depth+.2+n.height+n.depth,children:[{type:"elem",elem:n},{type:"kern",size:.2},{type:"elem",elem:s}]})}return U(["minner",a.isOver?"mover":"munder"],[l],t)},Xx=(e,t)=>{var r=Mi(e.label);return new V(e.isOver?"mover":"munder",[Ee(e.base,t),r])};Z({type:"horizBrace",names:["\\overbrace","\\underbrace","\\overbracket","\\underbracket"],props:{numArgs:1},handler(e,t){var{parser:r,funcName:n}=e;return{type:"horizBrace",mode:r.mode,label:n,isOver:n.includes("\\over"),base:t[0]}},htmlBuilder:eh,mathmlBuilder:Xx});Z({type:"href",names:["\\href"],props:{numArgs:2,argTypes:["url","original"],allowedInText:!0},handler:(e,t)=>{var{parser:r}=e,n=t[1],a=fe(t[0],"url").url;return r.settings.isTrusted({command:"\\href",url:a})?{type:"href",mode:r.mode,href:a,body:Be(n)}:r.formatUnsupportedCmd("\\href")},htmlBuilder:(e,t)=>{var r=qe(e.body,t,!1);return lx(e.href,[],r,t)},mathmlBuilder:(e,t)=>{var r=Ir(e.body,t);return r instanceof V||(r=new V("mrow",[r])),r.setAttribute("href",e.href),r}});Z({type:"href",names:["\\url"],props:{numArgs:1,argTypes:["url"],allowedInText:!0},handler:(e,t)=>{var{parser:r}=e,n=fe(t[0],"url").url;if(!r.settings.isTrusted({command:"\\url",url:n}))return r.formatUnsupportedCmd("\\url");for(var a=[],i=0;i<n.length;i++){var o=n[i];o==="~"&&(o="\\textasciitilde"),a.push({type:"textord",mode:"text",text:o})}var l={type:"text",mode:r.mode,font:"\\texttt",body:a};return{type:"href",mode:r.mode,href:n,body:Be(l)}}});Z({type:"hbox",names:["\\hbox"],props:{numArgs:1,argTypes:["text"],allowedInText:!0,primitive:!0},handler(e,t){var{parser:r}=e;return{type:"hbox",mode:r.mode,body:Be(t[0])}},htmlBuilder(e,t){var r=qe(e.body,t.withFont(""),!1);return lr(r)},mathmlBuilder(e,t){return new V("mrow",wt(e.body,t.withFont("")))}});Z({type:"html",names:["\\htmlClass","\\htmlId","\\htmlStyle","\\htmlData"],props:{numArgs:2,argTypes:["raw","original"],allowedInText:!0},handler:(e,t)=>{var{parser:r,funcName:n,token:a}=e,i=fe(t[0],"raw").string,o=t[1];r.settings.strict&&r.settings.reportNonstrict("htmlExtension","HTML extension is disabled on strict mode");var l,s={};switch(n){case"\\htmlClass":s.class=i,l={command:"\\htmlClass",class:i};break;case"\\htmlId":s.id=i,l={command:"\\htmlId",id:i};break;case"\\htmlStyle":s.style=i,l={command:"\\htmlStyle",style:i};break;case"\\htmlData":{for(var u=i.split(","),p=0;p<u.length;p++){var h=u[p],m=h.indexOf("=");if(m<0)throw new Y("\\htmlData key/value '"+h+"' missing equals sign");var g=h.slice(0,m),y=h.slice(m+1);s["data-"+g.trim()]=y}l={command:"\\htmlData",attributes:s};break}default:throw new Error("Unrecognized html command")}return r.settings.isTrusted(l)?{type:"html",mode:r.mode,attributes:s,body:Be(o)}:r.formatUnsupportedCmd(n)},htmlBuilder:(e,t)=>{var r=qe(e.body,t,!1),n=["enclosing"];e.attributes.class&&n.push(...e.attributes.class.trim().split(/\s+/));var a=U(n,r,t);for(var i in e.attributes)i!=="class"&&e.attributes.hasOwnProperty(i)&&a.setAttribute(i,e.attributes[i]);return a},mathmlBuilder:(e,t)=>Ir(e.body,t)});Z({type:"htmlmathml",names:["\\html@mathml"],props:{numArgs:2,allowedInArgument:!0,allowedInText:!0},handler:(e,t)=>{var{parser:r}=e;return{type:"htmlmathml",mode:r.mode,html:Be(t[0]),mathml:Be(t[1])}},htmlBuilder:(e,t)=>{var r=qe(e.html,t,!1);return lr(r)},mathmlBuilder:(e,t)=>Ir(e.mathml,t)});var cs=function(t){if(/^[-+]? *(\d+(\.\d*)?|\.\d+)$/.test(t))return{number:+t,unit:"bp"};var r=/([-+]?) *(\d+(?:\.\d*)?|\.\d+) *([a-z]{2})/.exec(t);if(!r)throw new Y("Invalid size: '"+t+"' in \\includegraphics");var n={number:+(r[1]+r[2]),unit:r[3]};if(!bd(n))throw new Y("Invalid unit: '"+n.unit+"' in \\includegraphics.");return n};Z({type:"includegraphics",names:["\\includegraphics"],props:{numArgs:1,numOptionalArgs:1,argTypes:["raw","url"],allowedInText:!1},handler:(e,t,r)=>{var{parser:n}=e,a={number:0,unit:"em"},i={number:.9,unit:"em"},o={number:0,unit:"em"},l="";if(r[0])for(var s=fe(r[0],"raw").string,u=s.split(","),p=0;p<u.length;p++){var h=u[p].split("=");if(h.length===2){var m=h[1].trim();switch(h[0].trim()){case"alt":l=m;break;case"width":a=cs(m);break;case"height":i=cs(m);break;case"totalheight":o=cs(m);break;default:throw new Y("Invalid key: '"+h[0]+"' in \\includegraphics.")}}}var g=fe(t[0],"url").url;return l===""&&(l=g,l=l.replace(/^.*[\\/]/,""),l=l.substring(0,l.lastIndexOf("."))),n.settings.isTrusted({command:"\\includegraphics",url:g})?{type:"includegraphics",mode:n.mode,alt:l,width:a,height:i,totalheight:o,src:g}:n.formatUnsupportedCmd("\\includegraphics")},htmlBuilder:(e,t)=>{var r=De(e.height,t),n=0;e.totalheight.number>0&&(n=De(e.totalheight,t)-r);var a=0;e.width.number>0&&(a=De(e.width,t));var i={height:X(r+n)};a>0&&(i.width=X(a)),n>0&&(i.verticalAlign=X(-n));var o=new gs(e.src,e.alt,i);return o.height=r,o.depth=n,o},mathmlBuilder:(e,t)=>{var r=new V("mglyph",[]);r.setAttribute("alt",e.alt);var n=De(e.height,t),a=0;if(e.totalheight.number>0&&(a=De(e.totalheight,t)-n,r.setAttribute("valign",X(-a))),r.setAttribute("height",X(n+a)),e.width.number>0){var i=De(e.width,t);r.setAttribute("width",X(i))}return r.setAttribute("src",e.src),r}});Z({type:"kern",names:["\\kern","\\mkern","\\hskip","\\mskip"],props:{numArgs:1,argTypes:["size"],primitive:!0,allowedInText:!0},handler(e,t){var{parser:r,funcName:n}=e,a=fe(t[0],"size");if(r.settings.strict){var i=n[1]==="m",o=a.value.unit==="mu";i?(o||r.settings.reportNonstrict("mathVsTextUnits","LaTeX's "+n+" supports only mu units, "+("not "+a.value.unit+" units")),r.mode!=="math"&&r.settings.reportNonstrict("mathVsTextUnits","LaTeX's "+n+" works only in math mode")):o&&r.settings.reportNonstrict("mathVsTextUnits","LaTeX's "+n+" doesn't support mu units")}return{type:"kern",mode:r.mode,dimension:a.value}},htmlBuilder(e,t){return vd(e.dimension,t)},mathmlBuilder(e,t){var r=De(e.dimension,t);return new Ii(r)}});Z({type:"lap",names:["\\mathllap","\\mathrlap","\\mathclap"],props:{numArgs:1,allowedInText:!0},handler:(e,t)=>{var{parser:r,funcName:n}=e,a=t[0];return{type:"lap",mode:r.mode,alignment:n.slice(5),body:a}},htmlBuilder:(e,t)=>{var r;e.alignment==="clap"?(r=U([],[ye(e.body,t)]),r=U(["inner"],[r],t)):r=U(["inner"],[ye(e.body,t)]);var n=U(["fix"],[]),a=U([e.alignment],[r,n],t),i=U(["strut"]);return i.style.height=X(a.height+a.depth),a.depth&&(i.style.verticalAlign=X(-a.depth)),a.children.unshift(i),a=U(["thinbox"],[a],t),U(["mord","vbox"],[a],t)},mathmlBuilder:(e,t)=>{var r=new V("mpadded",[Ee(e.body,t)]);if(e.alignment!=="rlap"){var n=e.alignment==="llap"?"-1":"-0.5";r.setAttribute("lspace",n+"width")}return r.setAttribute("width","0px"),r}});Z({type:"styling",names:["\\(","$"],props:{numArgs:0,allowedInText:!0,allowedInMath:!1},handler(e,t){var{funcName:r,parser:n}=e,a=n.mode;n.switchMode("math");var i=r==="\\("?"\\)":"$",o=n.parseExpression(!1,i);return n.expect(i),n.switchMode(a),{type:"styling",mode:n.mode,style:"text",resetFont:!0,body:o}}});Z({type:"text",names:["\\)","\\]"],props:{numArgs:0,allowedInText:!0,allowedInMath:!1},handler(e,t){throw new Y("Mismatched "+e.funcName)}});var od=(e,t)=>{switch(t.style.size){case de.DISPLAY.size:return e.display;case de.TEXT.size:return e.text;case de.SCRIPT.size:return e.script;case de.SCRIPTSCRIPT.size:return e.scriptscript;default:return e.text}};Z({type:"mathchoice",names:["\\mathchoice"],props:{numArgs:4,primitive:!0},handler:(e,t)=>{var{parser:r}=e;return{type:"mathchoice",mode:r.mode,display:Be(t[0]),text:Be(t[1]),script:Be(t[2]),scriptscript:Be(t[3])}},htmlBuilder:(e,t)=>{var r=od(e,t),n=qe(r,t,!1);return lr(n)},mathmlBuilder:(e,t)=>{var r=od(e,t);return Ir(r,t)}});var th=(e,t,r,n,a,i,o)=>{e=U([],[e]);var l=r&&ir(r),s,u;if(t){var p=ye(t,n.havingStyle(a.sup()),n);u={elem:p,kern:Math.max(n.fontMetrics().bigOpSpacing1,n.fontMetrics().bigOpSpacing3-p.depth)}}if(r){var h=ye(r,n.havingStyle(a.sub()),n);s={elem:h,kern:Math.max(n.fontMetrics().bigOpSpacing2,n.fontMetrics().bigOpSpacing4-h.height)}}var m;if(u&&s){var g=n.fontMetrics().bigOpSpacing5+s.elem.height+s.elem.depth+s.kern+e.depth+o;m=we({positionType:"bottom",positionData:g,children:[{type:"kern",size:n.fontMetrics().bigOpSpacing5},{type:"elem",elem:s.elem,marginLeft:X(-i)},{type:"kern",size:s.kern},{type:"elem",elem:e},{type:"kern",size:u.kern},{type:"elem",elem:u.elem,marginLeft:X(i)},{type:"kern",size:n.fontMetrics().bigOpSpacing5}]})}else if(s){var y=e.height-o;m=we({positionType:"top",positionData:y,children:[{type:"kern",size:n.fontMetrics().bigOpSpacing5},{type:"elem",elem:s.elem,marginLeft:X(-i)},{type:"kern",size:s.kern},{type:"elem",elem:e}]})}else if(u){var S=e.depth+o;m=we({positionType:"bottom",positionData:S,children:[{type:"elem",elem:e},{type:"kern",size:u.kern},{type:"elem",elem:u.elem,marginLeft:X(i)},{type:"kern",size:n.fontMetrics().bigOpSpacing5}]})}else return e;var _=[m];if(s&&i!==0&&!l){var A=U(["mspace"],[],n);A.style.marginRight=X(i),_.unshift(A)}return U(["mop","op-limits"],_,n)},rh=new Set(["\\smallint"]),vn=(e,t)=>{var r,n,a=!1,i;e.type==="supsub"?(r=e.sup,n=e.sub,i=fe(e.base,"op"),a=!0):i=fe(e,"op");var o=t.style,l=!1;o.size===de.DISPLAY.size&&i.symbol&&!rh.has(i.name)&&(l=!0);var s,u;if(i.symbol){var p=l?"Size2-Regular":"Size1-Regular",h="";if((i.name==="\\oiint"||i.name==="\\oiiint")&&(h=i.name.slice(1),i.name=h==="oiint"?"\\iint":"\\iiint"),s=it(i.name,p,"math",t,["mop","op-symbol",l?"large-op":"small-op"]),u=s.italic,h.length>0){var m=Ad(h+"Size"+(l?"2":"1"),t);s=we({positionType:"individualShift",children:[{type:"elem",elem:s,shift:0},{type:"elem",elem:m,shift:l?.08:0}]}),i.name="\\"+h,s.classes.unshift("mop"),s.italic=u}}else if(i.body){var g=qe(i.body,t,!0);g.length===1&&g[0]instanceof st?(s=g[0],s.classes[0]="mop"):s=U(["mop"],g,t)}else{for(var y=[],S=1;S<i.name.length;S++)y.push(Ps(i.name[S],i.mode,t));s=U(["mop"],y,t)}var _=0,A=0;if((s instanceof st||i.name==="\\oiint"||i.name==="\\oiiint")&&!i.suppressBaseShift){var D;_=(s.height-s.depth)/2-t.fontMetrics().axisHeight,A=(D=s.italic)!=null?D:0}return a?th(s,r,n,t,o,A,_):(_&&(s.style.position="relative",s.style.top=X(_)),s)},ia=(e,t)=>{var r;if(e.symbol)r=new V("mo",[vt(e.name,e.mode)]),rh.has(e.name)&&r.setAttribute("largeop","false");else if(e.body)r=new V("mo",wt(e.body,t));else{r=new V("mi",[new Le(e.name.slice(1))]);var n=new V("mo",[vt("\u2061","text")]);e.parentIsSupSub?r=new V("mrow",[r,n]):r=_d([r,n])}return r},Qx={"\u220F":"\\prod","\u2210":"\\coprod","\u2211":"\\sum","\u22C0":"\\bigwedge","\u22C1":"\\bigvee","\u22C2":"\\bigcap","\u22C3":"\\bigcup","\u2A00":"\\bigodot","\u2A01":"\\bigoplus","\u2A02":"\\bigotimes","\u2A04":"\\biguplus","\u2A06":"\\bigsqcup"};Z({type:"op",names:["\\coprod","\\bigvee","\\bigwedge","\\biguplus","\\bigcap","\\bigcup","\\intop","\\prod","\\sum","\\bigotimes","\\bigoplus","\\bigodot","\\bigsqcup","\\smallint","\u220F","\u2210","\u2211","\u22C0","\u22C1","\u22C2","\u22C3","\u2A00","\u2A01","\u2A02","\u2A04","\u2A06"],props:{numArgs:0},handler:(e,t)=>{var{parser:r,funcName:n}=e,a=n;return a.length===1&&(a=Qx[a]),{type:"op",mode:r.mode,limits:!0,parentIsSupSub:!1,symbol:!0,name:a}},htmlBuilder:vn,mathmlBuilder:ia});Z({type:"op",names:["\\mathop"],props:{numArgs:1,primitive:!0},handler:(e,t)=>{var{parser:r}=e,n=t[0];return{type:"op",mode:r.mode,limits:!1,parentIsSupSub:!1,symbol:!1,body:Be(n)}},htmlBuilder:vn,mathmlBuilder:ia});var $x={"\u222B":"\\int","\u222C":"\\iint","\u222D":"\\iiint","\u222E":"\\oint","\u222F":"\\oiint","\u2230":"\\oiiint"};Z({type:"op",names:["\\arcsin","\\arccos","\\arctan","\\arctg","\\arcctg","\\arg","\\ch","\\cos","\\cosec","\\cosh","\\cot","\\cotg","\\coth","\\csc","\\ctg","\\cth","\\deg","\\dim","\\exp","\\hom","\\ker","\\lg","\\ln","\\log","\\sec","\\sin","\\sinh","\\sh","\\tan","\\tanh","\\tg","\\th"],props:{numArgs:0},handler(e){var{parser:t,funcName:r}=e;return{type:"op",mode:t.mode,limits:!1,parentIsSupSub:!1,symbol:!1,name:r}},htmlBuilder:vn,mathmlBuilder:ia});Z({type:"op",names:["\\det","\\gcd","\\inf","\\lim","\\max","\\min","\\Pr","\\sup"],props:{numArgs:0},handler(e){var{parser:t,funcName:r}=e;return{type:"op",mode:t.mode,limits:!0,parentIsSupSub:!1,symbol:!1,name:r}},htmlBuilder:vn,mathmlBuilder:ia});Z({type:"op",names:["\\int","\\iint","\\iiint","\\oint","\\oiint","\\oiiint","\u222B","\u222C","\u222D","\u222E","\u222F","\u2230"],props:{numArgs:0,allowedInArgument:!0},handler(e){var{parser:t,funcName:r}=e,n=r;return n.length===1&&(n=$x[n]),{type:"op",mode:t.mode,limits:!1,parentIsSupSub:!1,symbol:!0,name:n}},htmlBuilder:vn,mathmlBuilder:ia});var nh=(e,t)=>{var r,n,a=!1,i;e.type==="supsub"?(r=e.sup,n=e.sub,i=fe(e.base,"operatorname"),a=!0):i=fe(e,"operatorname");var o;if(i.body.length>0){for(var l=i.body.map(h=>{var m="text"in h?h.text:void 0;return typeof m=="string"?{type:"textord",mode:h.mode,text:m}:h}),s=qe(l,t.withFont("mathrm"),!0),u=0;u<s.length;u++){var p=s[u];p instanceof st&&(p.text=p.text.replace(/\u2212/,"-").replace(/\u2217/,"*"))}o=U(["mop"],s,t)}else o=U(["mop"],[],t);return a?th(o,r,n,t,t.style,0,0):o},Kx=(e,t)=>{for(var r=wt(e.body,t.withFont("mathrm")),n=!0,a=0;a<r.length;a++){var i=r[a];if(!(i instanceof Ii))if(i instanceof V)switch(i.type){case"mi":case"mn":case"mspace":case"mtext":break;case"mo":{var o=i.children[0];i.children.length===1&&o instanceof Le?o.text=o.text.replace(/\u2212/,"-").replace(/\u2217/,"*"):n=!1;break}default:n=!1}else n=!1}if(n){var l=r.map(p=>p.toText()).join("");r=[new Le(l)]}var s=new V("mi",r);s.setAttribute("mathvariant","normal");var u=new V("mo",[vt("\u2061","text")]);return e.parentIsSupSub?new V("mrow",[s,u]):_d([s,u])};Z({type:"operatorname",names:["\\operatorname@","\\operatornamewithlimits"],props:{numArgs:1},handler:(e,t)=>{var{parser:r,funcName:n}=e,a=t[0];return{type:"operatorname",mode:r.mode,body:Be(a),alwaysHandleSupSub:n==="\\operatornamewithlimits",limits:!1,parentIsSupSub:!1}},htmlBuilder:nh,mathmlBuilder:Kx});b("\\operatorname","\\@ifstar\\operatornamewithlimits\\operatorname@");Gr({type:"ordgroup",htmlBuilder(e,t){return e.semisimple?lr(qe(e.body,t,!1)):U(["mord"],qe(e.body,t,!0),t)},mathmlBuilder(e,t){return Ir(e.body,t,!0)}});Z({type:"overline",names:["\\overline"],props:{numArgs:1},handler(e,t){var{parser:r}=e,n=t[0];return{type:"overline",mode:r.mode,body:n}},htmlBuilder(e,t){var r=ye(e.body,t.havingCrampedStyle()),n=yn("overline-line",t),a=t.fontMetrics().defaultRuleThickness,i=we({positionType:"firstBaseline",children:[{type:"elem",elem:r},{type:"kern",size:3*a},{type:"elem",elem:n},{type:"kern",size:a}]});return U(["mord","overline"],[i],t)},mathmlBuilder(e,t){var r=new V("mo",[new Le("\u203E")]);r.setAttribute("stretchy","true");var n=new V("mover",[Ee(e.body,t),r]);return n.setAttribute("accent","true"),n}});Z({type:"phantom",names:["\\phantom"],props:{numArgs:1,allowedInText:!0},handler:(e,t)=>{var{parser:r}=e,n=t[0];return{type:"phantom",mode:r.mode,body:Be(n)}},htmlBuilder:(e,t)=>{var r=qe(e.body,t.withPhantom(),!1);return lr(r)},mathmlBuilder:(e,t)=>{var r=wt(e.body,t);return new V("mphantom",r)}});b("\\hphantom","\\smash{\\phantom{#1}}");Z({type:"vphantom",names:["\\vphantom"],props:{numArgs:1,allowedInText:!0},handler:(e,t)=>{var{parser:r}=e,n=t[0];return{type:"vphantom",mode:r.mode,body:n}},htmlBuilder:(e,t)=>{var r=U(["inner"],[ye(e.body,t.withPhantom())]),n=U(["fix"],[]);return U(["mord","rlap"],[r,n],t)},mathmlBuilder:(e,t)=>{var r=wt(Be(e.body),t),n=new V("mphantom",r),a=new V("mpadded",[n]);return a.setAttribute("width","0px"),a}});Z({type:"raisebox",names:["\\raisebox"],props:{numArgs:2,argTypes:["size","hbox"],allowedInText:!0},handler(e,t){var{parser:r}=e,n=fe(t[0],"size").value,a=t[1];return{type:"raisebox",mode:r.mode,dy:n,body:a}},htmlBuilder(e,t){var r=ye(e.body,t),n=De(e.dy,t);return we({positionType:"shift",positionData:-n,children:[{type:"elem",elem:r}]})},mathmlBuilder(e,t){var r=new V("mpadded",[Ee(e.body,t)]),n=e.dy.number+e.dy.unit;return r.setAttribute("voffset",n),r}});Z({type:"internal",names:["\\relax"],props:{numArgs:0,allowedInText:!0,allowedInArgument:!0},handler(e){var{parser:t}=e;return{type:"internal",mode:t.mode}}});Z({type:"rule",names:["\\rule"],props:{numArgs:2,numOptionalArgs:1,allowedInText:!0,allowedInMath:!0,argTypes:["size","size","size"]},handler(e,t,r){var{parser:n}=e,a=r[0],i=fe(t[0],"size"),o=fe(t[1],"size");return{type:"rule",mode:n.mode,shift:a&&fe(a,"size").value,width:i.value,height:o.value}},htmlBuilder(e,t){var r=U(["mord","rule"],[],t),n=De(e.width,t),a=De(e.height,t),i=e.shift?De(e.shift,t):0;return r.style.borderRightWidth=X(n),r.style.borderTopWidth=X(a),r.style.bottom=X(i),r.width=n,r.height=a+i,r.depth=-i,r.maxFontSize=a*1.125*t.sizeMultiplier,r},mathmlBuilder(e,t){var r=De(e.width,t),n=De(e.height,t),a=e.shift?De(e.shift,t):0,i=t.color&&t.getColor()||"black",o=new V("mspace");o.setAttribute("mathbackground",i),o.setAttribute("width",X(r)),o.setAttribute("height",X(n));var l=new V("mpadded",[o]);return a>=0?l.setAttribute("height",X(a)):(l.setAttribute("height",X(a)),l.setAttribute("depth",X(-a))),l.setAttribute("voffset",X(a)),l}});function ah(e,t,r){for(var n=qe(e,t,!1),a=t.sizeMultiplier/r.sizeMultiplier,i=0;i<n.length;i++){var o=n[i].classes.indexOf("sizing");o<0?Array.prototype.push.apply(n[i].classes,t.sizingClasses(r)):n[i].classes[o+1]==="reset-size"+t.size&&(n[i].classes[o+1]="reset-size"+r.size),n[i].height*=a,n[i].depth*=a}return lr(n)}var ld=["\\tiny","\\sixptsize","\\scriptsize","\\footnotesize","\\small","\\normalsize","\\large","\\Large","\\LARGE","\\huge","\\Huge"],Zx=(e,t)=>{var r=t.havingSize(e.size);return ah(e.body,r,t)};Z({type:"sizing",names:ld,props:{numArgs:0,allowedInText:!0},handler:(e,t)=>{var{breakOnTokenText:r,funcName:n,parser:a}=e,i=a.parseExpression(!1,r);return{type:"sizing",mode:a.mode,size:ld.indexOf(n)+1,body:i}},htmlBuilder:Zx,mathmlBuilder:(e,t)=>{var r=t.havingSize(e.size),n=wt(e.body,r),a=new V("mstyle",n);return a.setAttribute("mathsize",X(r.sizeMultiplier)),a}});Z({type:"smash",names:["\\smash"],props:{numArgs:1,numOptionalArgs:1,allowedInText:!0},handler:(e,t,r)=>{var{parser:n}=e,a=!1,i=!1,o=r[0]&&fe(r[0],"ordgroup");if(o)for(var l,s=0;s<o.body.length;++s){var u=o.body[s];if(l=Oi(u).text,l==="t")a=!0;else if(l==="b")i=!0;else{a=!1,i=!1;break}}else a=!0,i=!0;var p=t[0];return{type:"smash",mode:n.mode,body:p,smashHeight:a,smashDepth:i}},htmlBuilder:(e,t)=>{var r=U([],[ye(e.body,t)]);if(!e.smashHeight&&!e.smashDepth)return r;if(e.smashHeight&&(r.height=0),e.smashDepth&&(r.depth=0),e.smashHeight&&e.smashDepth)return U(["mord","smash"],[r],t);if(r.children)for(var n=0;n<r.children.length;n++)e.smashHeight&&(r.children[n].height=0),e.smashDepth&&(r.children[n].depth=0);var a=we({positionType:"firstBaseline",children:[{type:"elem",elem:r}]});return U(["mord"],[a],t)},mathmlBuilder:(e,t)=>{var r=new V("mpadded",[Ee(e.body,t)]);return e.smashHeight&&r.setAttribute("height","0px"),e.smashDepth&&r.setAttribute("depth","0px"),r}});Z({type:"sqrt",names:["\\sqrt"],props:{numArgs:1,numOptionalArgs:1},handler(e,t,r){var{parser:n}=e,a=r[0],i=t[0];return{type:"sqrt",mode:n.mode,body:i,index:a}},htmlBuilder(e,t){var r=ye(e.body,t.havingCrampedStyle());r.height===0&&(r.height=t.fontMetrics().xHeight),r=Tn(r,t);var n=t.fontMetrics(),a=n.defaultRuleThickness,i=a;t.style.id<de.TEXT.id&&(i=t.fontMetrics().xHeight);var o=a+i/4,l=r.height+r.depth+o+a,{span:s,ruleWidth:u,advanceWidth:p}=Bx(l,t),h=s.height-u;h>r.height+r.depth+o&&(o=(o+h-r.height-r.depth)/2);var m=s.height-r.height-o-u;r.style.paddingLeft=X(p);var g=we({positionType:"firstBaseline",children:[{type:"elem",elem:r,wrapperClasses:["svg-align"]},{type:"kern",size:-(r.height+m)},{type:"elem",elem:s},{type:"kern",size:u}]});if(e.index){var y=t.havingStyle(de.SCRIPTSCRIPT),S=ye(e.index,y,t),_=.6*(g.height-g.depth),A=we({positionType:"shift",positionData:-_,children:[{type:"elem",elem:S}]}),D=U(["root"],[A]);return U(["mord","sqrt"],[D,g],t)}else return U(["mord","sqrt"],[g],t)},mathmlBuilder(e,t){var{body:r,index:n}=e;return n?new V("mroot",[Ee(r,t),Ee(n,t)]):new V("msqrt",[Ee(r,t)])}});var Ns={display:de.DISPLAY,text:de.TEXT,script:de.SCRIPT,scriptscript:de.SCRIPTSCRIPT};function Jx(e){return e in Ns}Z({type:"styling",names:["\\displaystyle","\\textstyle","\\scriptstyle","\\scriptscriptstyle"],props:{numArgs:0,allowedInText:!0,primitive:!0},handler(e,t){var{breakOnTokenText:r,funcName:n,parser:a}=e,i=a.parseExpression(!0,r),o=n.slice(1,n.length-5);if(!Jx(o))throw new Error("Unknown style: "+o);return{type:"styling",mode:a.mode,style:o,body:i}},htmlBuilder(e,t){var r=Ns[e.style],n=t.havingStyle(r);return e.resetFont&&(n=n.withFont("")),ah(e.body,n,t)},mathmlBuilder(e,t){var r=Ns[e.style],n=t.havingStyle(r);e.resetFont&&(n=n.withFont(""));var a=wt(e.body,n),i=new V("mstyle",a),o={display:["0","true"],text:["0","false"],script:["1","false"],scriptscript:["2","false"]},l=o[e.style];return i.setAttribute("scriptlevel",l[0]),i.setAttribute("displaystyle",l[1]),i}});var e3=function(t,r){var n=t.base;if(n)if(n.type==="op"){var a=n.limits&&(r.style.size===de.DISPLAY.size||n.alwaysHandleSupSub);return a?vn:null}else if(n.type==="operatorname"){var i=n.alwaysHandleSupSub&&(r.style.size===de.DISPLAY.size||n.limits);return i?nh:null}else{if(n.type==="accent")return ir(n.base)?Us:null;if(n.type==="horizBrace"){var o=!t.sub;return o===n.isOver?eh:null}else return null}else return null};Gr({type:"supsub",htmlBuilder(e,t){var r=e3(e,t);if(r)return r(e,t);var{base:n,sup:a,sub:i}=e,o=ye(n,t),l,s,u=t.fontMetrics(),p=0,h=0,m=n&&ir(n);if(a){var g=t.havingStyle(t.style.sup());l=ye(a,g,t),m||(p=o.height-g.fontMetrics().supDrop*g.sizeMultiplier/t.sizeMultiplier)}if(i){var y=t.havingStyle(t.style.sub());s=ye(i,y,t),m||(h=o.depth+y.fontMetrics().subDrop*y.sizeMultiplier/t.sizeMultiplier)}var S;t.style===de.DISPLAY?S=u.sup1:t.style.cramped?S=u.sup3:S=u.sup2;var _=t.sizeMultiplier,A=X(.5/u.ptPerEm/_),D=null;if(s){var z=e.base&&e.base.type==="op"&&e.base.name&&(e.base.name==="\\oiint"||e.base.name==="\\oiiint");if(o instanceof st||z){var Q;D=X(-((Q=o.italic)!=null?Q:0))}}var G;if(l&&s){p=Math.max(p,S,l.depth+.25*u.xHeight),h=Math.max(h,u.sub2);var L=u.defaultRuleThickness,K=4*L;if(p-l.depth-(s.height-h)<K){h=K-(p-l.depth)+s.height;var re=.8*u.xHeight-(p-l.depth);re>0&&(p+=re,h-=re)}var ee=[{type:"elem",elem:s,shift:h,marginRight:A,marginLeft:D},{type:"elem",elem:l,shift:-p,marginRight:A}];G=we({positionType:"individualShift",children:ee})}else if(s){h=Math.max(h,u.sub1,s.height-.8*u.xHeight);var O=[{type:"elem",elem:s,marginLeft:D,marginRight:A}];G=we({positionType:"shift",positionData:h,children:O})}else if(l)p=Math.max(p,S,l.depth+.25*u.xHeight),G=we({positionType:"shift",positionData:-p,children:[{type:"elem",elem:l,marginRight:A}]});else throw new Error("supsub must have either sup or sub.");var he=Ss(o,"right")||"mord";return U([he],[o,U(["msupsub"],[G])],t)},mathmlBuilder(e,t){var r=!1,n,a;e.base&&e.base.type==="horizBrace"&&(a=!!e.sup,a===e.base.isOver&&(r=!0,n=e.base.isOver)),e.base&&(e.base.type==="op"||e.base.type==="operatorname")&&(e.base.parentIsSupSub=!0);var i=[Ee(e.base,t)];e.sub&&i.push(Ee(e.sub,t)),e.sup&&i.push(Ee(e.sup,t));var o;if(r)o=n?"mover":"munder";else if(e.sub)if(e.sup){var u=e.base;u&&u.type==="op"&&u.limits&&t.style===de.DISPLAY||u&&u.type==="operatorname"&&u.alwaysHandleSupSub&&(t.style===de.DISPLAY||u.limits)?o="munderover":o="msubsup"}else{var s=e.base;s&&s.type==="op"&&s.limits&&(t.style===de.DISPLAY||s.alwaysHandleSupSub)||s&&s.type==="operatorname"&&s.alwaysHandleSupSub&&(s.limits||t.style===de.DISPLAY)?o="munder":o="msub"}else{var l=e.base;l&&l.type==="op"&&l.limits&&(t.style===de.DISPLAY||l.alwaysHandleSupSub)||l&&l.type==="operatorname"&&l.alwaysHandleSupSub&&(l.limits||t.style===de.DISPLAY)?o="mover":o="msup"}return new V(o,i)}});Gr({type:"atom",htmlBuilder(e,t){return Ps(e.text,e.mode,t,["m"+e.family])},mathmlBuilder(e,t){var r=new V("mo",[vt(e.text,e.mode)]);if(e.family==="bin"){var n=Hs(e,t);n==="bold-italic"&&r.setAttribute("mathvariant",n)}else e.family==="punct"?r.setAttribute("separator","true"):(e.family==="open"||e.family==="close")&&r.setAttribute("stretchy","false");return r}});var ih={mi:"italic",mn:"normal",mtext:"normal"};Gr({type:"mathord",htmlBuilder(e,t){return Di(e,t,"mathord")},mathmlBuilder(e,t){var r=new V("mi",[vt(e.text,e.mode,t)]),n=Hs(e,t)||"italic";return n!==ih[r.type]&&r.setAttribute("mathvariant",n),r}});Gr({type:"textord",htmlBuilder(e,t){return Di(e,t,"textord")},mathmlBuilder(e,t){var r=vt(e.text,e.mode,t),n=Hs(e,t)||"normal",a;return e.mode==="text"?a=new V("mtext",[r]):/[0-9]/.test(e.text)?a=new V("mn",[r]):e.text==="\\prime"?a=new V("mo",[r]):a=new V("mi",[r]),n!==ih[a.type]&&a.setAttribute("mathvariant",n),a}});var us={"\\nobreak":"nobreak","\\allowbreak":"allowbreak"},ps={" ":{},"\\ ":{},"~":{className:"nobreak"},"\\space":{},"\\nobreakspace":{className:"nobreak"}};Gr({type:"spacing",htmlBuilder(e,t){if(ps.hasOwnProperty(e.text)){var r=ps[e.text].className||"";if(e.mode==="text"){var n=Di(e,t,"textord");return n.classes.push(r),n}else return U(["mspace",r],[Ps(e.text,e.mode,t)],t)}else{if(us.hasOwnProperty(e.text))return U(["mspace",us[e.text]],[],t);throw new Y('Unknown type of space "'+e.text+'"')}},mathmlBuilder(e,t){var r;if(ps.hasOwnProperty(e.text))r=new V("mtext",[new Le("\xA0")]);else{if(us.hasOwnProperty(e.text))return new V("mspace");throw new Y('Unknown type of space "'+e.text+'"')}return r}});var sd=()=>{var e=new V("mtd",[]);return e.setAttribute("width","50%"),e};Gr({type:"tag",mathmlBuilder(e,t){var r=new V("mtable",[new V("mtr",[sd(),new V("mtd",[Ir(e.body,t)]),sd(),new V("mtd",[Ir(e.tag,t)])])]);return r.setAttribute("width","100%"),r}});var cd={"\\text":void 0,"\\textrm":"textrm","\\textsf":"textsf","\\texttt":"texttt","\\textnormal":"textrm"},ud={"\\textbf":"textbf","\\textmd":"textmd"},t3={"\\textit":"textit","\\textup":"textup"},pd=(e,t)=>{var r=e.font;if(r){if(cd[r])return t.withTextFontFamily(cd[r]);if(ud[r])return t.withTextFontWeight(ud[r]);if(r==="\\emph")return t.fontShape==="textit"?t.withTextFontShape("textup"):t.withTextFontShape("textit")}else return t;return t.withTextFontShape(t3[r])};Z({type:"text",names:["\\text","\\textrm","\\textsf","\\texttt","\\textnormal","\\textbf","\\textmd","\\textit","\\textup","\\emph"],props:{numArgs:1,argTypes:["text"],allowedInArgument:!0,allowedInText:!0},handler(e,t){var{parser:r,funcName:n}=e,a=t[0];return{type:"text",mode:r.mode,body:Be(a),font:n}},htmlBuilder(e,t){var r=pd(e,t),n=qe(e.body,r,!0);return U(["mord","text"],n,r)},mathmlBuilder(e,t){var r=pd(e,t);return Ir(e.body,r)}});Z({type:"underline",names:["\\underline"],props:{numArgs:1,allowedInText:!0},handler(e,t){var{parser:r}=e;return{type:"underline",mode:r.mode,body:t[0]}},htmlBuilder(e,t){var r=ye(e.body,t),n=yn("underline-line",t),a=t.fontMetrics().defaultRuleThickness,i=we({positionType:"top",positionData:r.height,children:[{type:"kern",size:a},{type:"elem",elem:n},{type:"kern",size:3*a},{type:"elem",elem:r}]});return U(["mord","underline"],[i],t)},mathmlBuilder(e,t){var r=new V("mo",[new Le("\u203E")]);r.setAttribute("stretchy","true");var n=new V("munder",[Ee(e.body,t),r]);return n.setAttribute("accentunder","true"),n}});Z({type:"vcenter",names:["\\vcenter"],props:{numArgs:1,argTypes:["original"],allowedInText:!1},handler(e,t){var{parser:r}=e;return{type:"vcenter",mode:r.mode,body:t[0]}},htmlBuilder(e,t){var r=ye(e.body,t),n=t.fontMetrics().axisHeight,a=.5*(r.height-n-(r.depth+n));return we({positionType:"shift",positionData:a,children:[{type:"elem",elem:r}]})},mathmlBuilder(e,t){var r=new V("mpadded",[Ee(e.body,t)],["vcenter"]);return new V("mrow",[r])}});Z({type:"verb",names:["\\verb"],props:{numArgs:0,allowedInText:!0},handler(e,t,r){throw new Y("\\verb ended by end of line instead of matching delimiter")},htmlBuilder(e,t){for(var r=dd(e),n=[],a=t.havingStyle(t.style.text()),i=0;i<r.length;i++){var o=r[i];o==="~"&&(o="\\textasciitilde"),n.push(it(o,"Typewriter-Regular",e.mode,a,["mord","texttt"]))}return U(["mord","text"].concat(a.sizingClasses(t)),kd(n),a)},mathmlBuilder(e,t){var r=new Le(dd(e)),n=new V("mtext",[r]);return n.setAttribute("mathvariant","monospace"),n}});var dd=e=>e.body.replace(/ /g,e.star?"\u2423":"\xA0"),kr=Cd,oh=`[ \r
	]`,r3="\\\\[a-zA-Z@]+",n3="\\\\[^\uD800-\uDFFF]",a3="("+r3+")"+oh+"*",i3=`\\\\(
|[ \r	]+
?)[ \r	]*`,Ds="[\u0300-\u036F]",o3=new RegExp(Ds+"+$"),l3="("+oh+"+)|"+(i3+"|")+"([!-\\[\\]-\u2027\u202A-\uD7FF\uF900-\uFFFF]"+(Ds+"*")+"|[\uD800-\uDBFF][\uDC00-\uDFFF]"+(Ds+"*")+"|\\\\verb\\*([^]).*?\\4|\\\\verb([^*a-zA-Z]).*?\\5"+("|"+a3)+("|"+n3+")"),_i=class{constructor(t,r){this.input=void 0,this.settings=void 0,this.tokenRegex=void 0,this.catcodes=void 0,this.input=t,this.settings=r,this.tokenRegex=new RegExp(l3,"g"),this.catcodes={"%":14,"~":13}}setCatcode(t,r){this.catcodes[t]=r}lex(){var t=this.input,r=this.tokenRegex.lastIndex;if(r===t.length)return new lt("EOF",new Je(this,r,r));var n=this.tokenRegex.exec(t);if(n===null||n.index!==r)throw new Y("Unexpected character: '"+t[r]+"'",new lt(t[r],new Je(this,r,r+1)));var a=n[6]||n[3]||(n[2]?"\\ ":" ");if(this.catcodes[a]===14){var i=t.indexOf(`
`,this.tokenRegex.lastIndex);return i===-1?(this.tokenRegex.lastIndex=t.length,this.settings.reportNonstrict("commentAtEnd","% comment has no terminating newline; LaTeX would fail because of commenting the end of math mode (e.g. $)")):this.tokenRegex.lastIndex=i+1,this.lex()}return new lt(a,new Je(this,r,this.tokenRegex.lastIndex))}},Ms=class{constructor(t,r){t===void 0&&(t={}),r===void 0&&(r={}),this.current=void 0,this.builtins=void 0,this.undefStack=void 0,this.current=r,this.builtins=t,this.undefStack=[]}beginGroup(){this.undefStack.push({})}endGroup(){if(this.undefStack.length===0)throw new Y("Unbalanced namespace destruction: attempt to pop global namespace; please report this as a bug");var t=this.undefStack.pop();for(var r in t)t.hasOwnProperty(r)&&(t[r]==null?delete this.current[r]:this.current[r]=t[r])}endGroups(){for(;this.undefStack.length>0;)this.endGroup()}has(t){return this.current.hasOwnProperty(t)||this.builtins.hasOwnProperty(t)}get(t){return this.current.hasOwnProperty(t)?this.current[t]:this.builtins[t]}set(t,r,n){if(n===void 0&&(n=!1),n){for(var a=0;a<this.undefStack.length;a++)delete this.undefStack[a][t];this.undefStack.length>0&&(this.undefStack[this.undefStack.length-1][t]=r)}else{var i=this.undefStack[this.undefStack.length-1];i&&!i.hasOwnProperty(t)&&(i[t]=this.current[t])}r==null?delete this.current[t]:this.current[t]=r}},s3=Qd;b("\\noexpand",function(e){var t=e.popToken();return e.isExpandable(t.text)&&(t.noexpand=!0,t.treatAsRelax=!0),{tokens:[t],numArgs:0}});b("\\expandafter",function(e){var t=e.popToken();return e.expandOnce(!0),{tokens:[t],numArgs:0}});b("\\@firstoftwo",function(e){var t=e.consumeArgs(2);return{tokens:t[0],numArgs:0}});b("\\@secondoftwo",function(e){var t=e.consumeArgs(2);return{tokens:t[1],numArgs:0}});b("\\@ifnextchar",function(e){var t=e.consumeArgs(3);e.consumeSpaces();var r=e.future();return t[0].length===1&&t[0][0].text===r.text?{tokens:t[1],numArgs:0}:{tokens:t[2],numArgs:0}});b("\\@ifstar","\\@ifnextchar *{\\@firstoftwo{#1}}");b("\\TextOrMath",function(e){var t=e.consumeArgs(2);return e.mode==="text"?{tokens:t[0],numArgs:0}:{tokens:t[1],numArgs:0}});var hd={0:0,1:1,2:2,3:3,4:4,5:5,6:6,7:7,8:8,9:9,a:10,A:10,b:11,B:11,c:12,C:12,d:13,D:13,e:14,E:14,f:15,F:15};b("\\char",function(e){var t=e.popToken(),r,n=0;if(t.text==="'")r=8,t=e.popToken();else if(t.text==='"')r=16,t=e.popToken();else if(t.text==="`")if(t=e.popToken(),t.text[0]==="\\")n=t.text.charCodeAt(1);else{if(t.text==="EOF")throw new Y("\\char` missing argument");n=t.text.charCodeAt(0)}else r=10;if(r){if(n=hd[t.text],n==null||n>=r)throw new Y("Invalid base-"+r+" digit "+t.text);for(var a;(a=hd[e.future().text])!=null&&a<r;)n*=r,n+=a,e.popToken()}return"\\@char{"+n+"}"});var Vs=(e,t,r,n)=>{var a=e.consumeArg().tokens;if(a.length!==1)throw new Y("\\newcommand's first argument must be a macro name");var i=a[0].text,o=e.isDefined(i);if(o&&!t)throw new Y("\\newcommand{"+i+"} attempting to redefine "+(i+"; use \\renewcommand"));if(!o&&!r)throw new Y("\\renewcommand{"+i+"} when command "+i+" does not yet exist; use \\newcommand");var l=0;if(a=e.consumeArg().tokens,a.length===1&&a[0].text==="["){for(var s="",u=e.expandNextToken();u.text!=="]"&&u.text!=="EOF";)s+=u.text,u=e.expandNextToken();if(!s.match(/^\s*[0-9]+\s*$/))throw new Y("Invalid number of arguments: "+s);l=parseInt(s),a=e.consumeArg().tokens}return o&&n||e.macros.set(i,{tokens:a,numArgs:l}),""};b("\\newcommand",e=>Vs(e,!1,!0,!1));b("\\renewcommand",e=>Vs(e,!0,!1,!1));b("\\providecommand",e=>Vs(e,!0,!0,!0));b("\\message",e=>{var t=e.consumeArgs(1)[0];return console.log(t.reverse().map(r=>r.text).join("")),""});b("\\errmessage",e=>{var t=e.consumeArgs(1)[0];return console.error(t.reverse().map(r=>r.text).join("")),""});b("\\show",e=>{var t=e.popToken(),r=t.text;return console.log(t,e.macros.get(r),kr[r],Ae.math[r],Ae.text[r]),""});b("\\bgroup","{");b("\\egroup","}");b("~","\\nobreakspace");b("\\lq","`");b("\\rq","'");b("\\aa","\\r a");b("\\AA","\\r A");b("\\textcopyright","\\html@mathml{\\textcircled{c}}{\\char`\xA9}");b("\\copyright","\\TextOrMath{\\textcopyright}{\\text{\\textcopyright}}");b("\\textregistered","\\html@mathml{\\textcircled{\\scriptsize R}}{\\char`\xAE}");b("\u212C","\\mathscr{B}");b("\u2130","\\mathscr{E}");b("\u2131","\\mathscr{F}");b("\u210B","\\mathscr{H}");b("\u2110","\\mathscr{I}");b("\u2112","\\mathscr{L}");b("\u2133","\\mathscr{M}");b("\u211B","\\mathscr{R}");b("\u212D","\\mathfrak{C}");b("\u210C","\\mathfrak{H}");b("\u2128","\\mathfrak{Z}");b("\\Bbbk","\\Bbb{k}");b("\\llap","\\mathllap{\\textrm{#1}}");b("\\rlap","\\mathrlap{\\textrm{#1}}");b("\\clap","\\mathclap{\\textrm{#1}}");b("\\mathstrut","\\vphantom{(}");b("\\underbar","\\underline{\\text{#1}}");b("\\not",'\\html@mathml{\\mathrel{\\mathrlap\\@not}\\nobreak}{\\char"338}');b("\\neq","\\html@mathml{\\mathrel{\\not=}}{\\mathrel{\\char`\u2260}}");b("\\ne","\\neq");b("\u2260","\\neq");b("\\notin","\\html@mathml{\\mathrel{{\\in}\\mathllap{/\\mskip1mu}}}{\\mathrel{\\char`\u2209}}");b("\u2209","\\notin");b("\u2258","\\html@mathml{\\mathrel{=\\kern{-1em}\\raisebox{0.4em}{$\\scriptsize\\frown$}}}{\\mathrel{\\char`\u2258}}");b("\u2259","\\html@mathml{\\stackrel{\\tiny\\wedge}{=}}{\\mathrel{\\char`\u2258}}");b("\u225A","\\html@mathml{\\stackrel{\\tiny\\vee}{=}}{\\mathrel{\\char`\u225A}}");b("\u225B","\\html@mathml{\\stackrel{\\scriptsize\\star}{=}}{\\mathrel{\\char`\u225B}}");b("\u225D","\\html@mathml{\\stackrel{\\tiny\\mathrm{def}}{=}}{\\mathrel{\\char`\u225D}}");b("\u225E","\\html@mathml{\\stackrel{\\tiny\\mathrm{m}}{=}}{\\mathrel{\\char`\u225E}}");b("\u225F","\\html@mathml{\\stackrel{\\tiny?}{=}}{\\mathrel{\\char`\u225F}}");b("\u27C2","\\perp");b("\u203C","\\mathclose{!\\mkern-0.8mu!}");b("\u220C","\\notni");b("\u231C","\\ulcorner");b("\u231D","\\urcorner");b("\u231E","\\llcorner");b("\u231F","\\lrcorner");b("\xA9","\\copyright");b("\xAE","\\textregistered");b("\\ulcorner",'\\html@mathml{\\@ulcorner}{\\mathop{\\char"231c}}');b("\\urcorner",'\\html@mathml{\\@urcorner}{\\mathop{\\char"231d}}');b("\\llcorner",'\\html@mathml{\\@llcorner}{\\mathop{\\char"231e}}');b("\\lrcorner",'\\html@mathml{\\@lrcorner}{\\mathop{\\char"231f}}');b("\\vdots","{\\varvdots\\rule{0pt}{15pt}}");b("\u22EE","\\vdots");b("\\varGamma","\\mathit{\\Gamma}");b("\\varDelta","\\mathit{\\Delta}");b("\\varTheta","\\mathit{\\Theta}");b("\\varLambda","\\mathit{\\Lambda}");b("\\varXi","\\mathit{\\Xi}");b("\\varPi","\\mathit{\\Pi}");b("\\varSigma","\\mathit{\\Sigma}");b("\\varUpsilon","\\mathit{\\Upsilon}");b("\\varPhi","\\mathit{\\Phi}");b("\\varPsi","\\mathit{\\Psi}");b("\\varOmega","\\mathit{\\Omega}");b("\\substack","\\begin{subarray}{c}#1\\end{subarray}");b("\\colon","\\nobreak\\mskip2mu\\mathpunct{}\\mathchoice{\\mkern-3mu}{\\mkern-3mu}{}{}{:}\\mskip6mu\\relax");b("\\boxed","\\fbox{$\\displaystyle{#1}$}");b("\\iff","\\DOTSB\\;\\Longleftrightarrow\\;");b("\\implies","\\DOTSB\\;\\Longrightarrow\\;");b("\\impliedby","\\DOTSB\\;\\Longleftarrow\\;");b("\\dddot","{\\overset{\\raisebox{-0.1ex}{\\normalsize ...}}{#1}}");b("\\ddddot","{\\overset{\\raisebox{-0.1ex}{\\normalsize ....}}{#1}}");var fd={",":"\\dotsc","\\not":"\\dotsb","+":"\\dotsb","=":"\\dotsb","<":"\\dotsb",">":"\\dotsb","-":"\\dotsb","*":"\\dotsb",":":"\\dotsb","\\DOTSB":"\\dotsb","\\coprod":"\\dotsb","\\bigvee":"\\dotsb","\\bigwedge":"\\dotsb","\\biguplus":"\\dotsb","\\bigcap":"\\dotsb","\\bigcup":"\\dotsb","\\prod":"\\dotsb","\\sum":"\\dotsb","\\bigotimes":"\\dotsb","\\bigoplus":"\\dotsb","\\bigodot":"\\dotsb","\\bigsqcup":"\\dotsb","\\And":"\\dotsb","\\longrightarrow":"\\dotsb","\\Longrightarrow":"\\dotsb","\\longleftarrow":"\\dotsb","\\Longleftarrow":"\\dotsb","\\longleftrightarrow":"\\dotsb","\\Longleftrightarrow":"\\dotsb","\\mapsto":"\\dotsb","\\longmapsto":"\\dotsb","\\hookrightarrow":"\\dotsb","\\doteq":"\\dotsb","\\mathbin":"\\dotsb","\\mathrel":"\\dotsb","\\relbar":"\\dotsb","\\Relbar":"\\dotsb","\\xrightarrow":"\\dotsb","\\xleftarrow":"\\dotsb","\\DOTSI":"\\dotsi","\\int":"\\dotsi","\\oint":"\\dotsi","\\iint":"\\dotsi","\\iiint":"\\dotsi","\\iiiint":"\\dotsi","\\idotsint":"\\dotsi","\\DOTSX":"\\dotsx"},c3=new Set(["bin","rel"]);b("\\dots",function(e){var t="\\dotso",r=e.expandAfterFuture().text;return r in fd?t=fd[r]:(r.slice(0,4)==="\\not"||r in Ae.math&&c3.has(Ae.math[r].group))&&(t="\\dotsb"),t});var Gs={")":!0,"]":!0,"\\rbrack":!0,"\\}":!0,"\\rbrace":!0,"\\rangle":!0,"\\rceil":!0,"\\rfloor":!0,"\\rgroup":!0,"\\rmoustache":!0,"\\right":!0,"\\bigr":!0,"\\biggr":!0,"\\Bigr":!0,"\\Biggr":!0,$:!0,";":!0,".":!0,",":!0};b("\\dotso",function(e){var t=e.future().text;return t in Gs?"\\ldots\\,":"\\ldots"});b("\\dotsc",function(e){var t=e.future().text;return t in Gs&&t!==","?"\\ldots\\,":"\\ldots"});b("\\cdots",function(e){var t=e.future().text;return t in Gs?"\\@cdots\\,":"\\@cdots"});b("\\dotsb","\\cdots");b("\\dotsm","\\cdots");b("\\dotsi","\\!\\cdots");b("\\dotsx","\\ldots\\,");b("\\DOTSI","\\relax");b("\\DOTSB","\\relax");b("\\DOTSX","\\relax");b("\\tmspace","\\TextOrMath{\\kern#1#3}{\\mskip#1#2}\\relax");b("\\,","\\tmspace+{3mu}{.1667em}");b("\\thinspace","\\,");b("\\>","\\mskip{4mu}");b("\\:","\\tmspace+{4mu}{.2222em}");b("\\medspace","\\:");b("\\;","\\tmspace+{5mu}{.2777em}");b("\\thickspace","\\;");b("\\!","\\tmspace-{3mu}{.1667em}");b("\\negthinspace","\\!");b("\\negmedspace","\\tmspace-{4mu}{.2222em}");b("\\negthickspace","\\tmspace-{5mu}{.277em}");b("\\enspace","\\kern.5em ");b("\\enskip","\\hskip.5em\\relax");b("\\quad","\\hskip1em\\relax");b("\\qquad","\\hskip2em\\relax");b("\\tag","\\@ifstar\\tag@literal\\tag@paren");b("\\tag@paren","\\tag@literal{({#1})}");b("\\tag@literal",e=>{if(e.macros.get("\\df@tag"))throw new Y("Multiple \\tag");return"\\gdef\\df@tag{\\text{#1}}"});b("\\bmod","\\mathchoice{\\mskip1mu}{\\mskip1mu}{\\mskip5mu}{\\mskip5mu}\\mathbin{\\rm mod}\\mathchoice{\\mskip1mu}{\\mskip1mu}{\\mskip5mu}{\\mskip5mu}");b("\\pod","\\allowbreak\\mathchoice{\\mkern18mu}{\\mkern8mu}{\\mkern8mu}{\\mkern8mu}(#1)");b("\\pmod","\\pod{{\\rm mod}\\mkern6mu#1}");b("\\mod","\\allowbreak\\mathchoice{\\mkern18mu}{\\mkern12mu}{\\mkern12mu}{\\mkern12mu}{\\rm mod}\\,\\,#1");b("\\newline","\\\\\\relax");b("\\TeX","\\textrm{\\html@mathml{T\\kern-.1667em\\raisebox{-.5ex}{E}\\kern-.125emX}{TeX}}");var lh=X(Wt["Main-Regular"]["T".charCodeAt(0)][1]-.7*Wt["Main-Regular"]["A".charCodeAt(0)][1]);b("\\LaTeX","\\textrm{\\html@mathml{"+("L\\kern-.36em\\raisebox{"+lh+"}{\\scriptstyle A}")+"\\kern-.15em\\TeX}{LaTeX}}");b("\\KaTeX","\\textrm{\\html@mathml{"+("K\\kern-.17em\\raisebox{"+lh+"}{\\scriptstyle A}")+"\\kern-.15em\\TeX}{KaTeX}}");b("\\hspace","\\@ifstar\\@hspacer\\@hspace");b("\\@hspace","\\hskip #1\\relax");b("\\@hspacer","\\rule{0pt}{0pt}\\hskip #1\\relax");b("\\ordinarycolon",":");b("\\vcentcolon","\\mathrel{\\mathop\\ordinarycolon}");b("\\dblcolon",'\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-.9mu}\\vcentcolon}}{\\mathop{\\char"2237}}');b("\\coloneqq",'\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}=}}{\\mathop{\\char"2254}}');b("\\Coloneqq",'\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}=}}{\\mathop{\\char"2237\\char"3d}}');b("\\coloneq",'\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}\\mathrel{-}}}{\\mathop{\\char"3a\\char"2212}}');b("\\Coloneq",'\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}\\mathrel{-}}}{\\mathop{\\char"2237\\char"2212}}');b("\\eqqcolon",'\\html@mathml{\\mathrel{=\\mathrel{\\mkern-1.2mu}\\vcentcolon}}{\\mathop{\\char"2255}}');b("\\Eqqcolon",'\\html@mathml{\\mathrel{=\\mathrel{\\mkern-1.2mu}\\dblcolon}}{\\mathop{\\char"3d\\char"2237}}');b("\\eqcolon",'\\html@mathml{\\mathrel{\\mathrel{-}\\mathrel{\\mkern-1.2mu}\\vcentcolon}}{\\mathop{\\char"2239}}');b("\\Eqcolon",'\\html@mathml{\\mathrel{\\mathrel{-}\\mathrel{\\mkern-1.2mu}\\dblcolon}}{\\mathop{\\char"2212\\char"2237}}');b("\\colonapprox",'\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}\\approx}}{\\mathop{\\char"3a\\char"2248}}');b("\\Colonapprox",'\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}\\approx}}{\\mathop{\\char"2237\\char"2248}}');b("\\colonsim",'\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}\\sim}}{\\mathop{\\char"3a\\char"223c}}');b("\\Colonsim",'\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}\\sim}}{\\mathop{\\char"2237\\char"223c}}');b("\u2237","\\dblcolon");b("\u2239","\\eqcolon");b("\u2254","\\coloneqq");b("\u2255","\\eqqcolon");b("\u2A74","\\Coloneqq");b("\\ratio","\\vcentcolon");b("\\coloncolon","\\dblcolon");b("\\colonequals","\\coloneqq");b("\\coloncolonequals","\\Coloneqq");b("\\equalscolon","\\eqqcolon");b("\\equalscoloncolon","\\Eqqcolon");b("\\colonminus","\\coloneq");b("\\coloncolonminus","\\Coloneq");b("\\minuscolon","\\eqcolon");b("\\minuscoloncolon","\\Eqcolon");b("\\coloncolonapprox","\\Colonapprox");b("\\coloncolonsim","\\Colonsim");b("\\simcolon","\\mathrel{\\sim\\mathrel{\\mkern-1.2mu}\\vcentcolon}");b("\\simcoloncolon","\\mathrel{\\sim\\mathrel{\\mkern-1.2mu}\\dblcolon}");b("\\approxcolon","\\mathrel{\\approx\\mathrel{\\mkern-1.2mu}\\vcentcolon}");b("\\approxcoloncolon","\\mathrel{\\approx\\mathrel{\\mkern-1.2mu}\\dblcolon}");b("\\notni","\\html@mathml{\\not\\ni}{\\mathrel{\\char`\u220C}}");b("\\limsup","\\DOTSB\\operatorname*{lim\\,sup}");b("\\liminf","\\DOTSB\\operatorname*{lim\\,inf}");b("\\injlim","\\DOTSB\\operatorname*{inj\\,lim}");b("\\projlim","\\DOTSB\\operatorname*{proj\\,lim}");b("\\varlimsup","\\DOTSB\\operatorname*{\\overline{lim}}");b("\\varliminf","\\DOTSB\\operatorname*{\\underline{lim}}");b("\\varinjlim","\\DOTSB\\operatorname*{\\underrightarrow{lim}}");b("\\varprojlim","\\DOTSB\\operatorname*{\\underleftarrow{lim}}");b("\\gvertneqq","\\html@mathml{\\@gvertneqq}{\u2269}");b("\\lvertneqq","\\html@mathml{\\@lvertneqq}{\u2268}");b("\\ngeqq","\\html@mathml{\\@ngeqq}{\u2271}");b("\\ngeqslant","\\html@mathml{\\@ngeqslant}{\u2271}");b("\\nleqq","\\html@mathml{\\@nleqq}{\u2270}");b("\\nleqslant","\\html@mathml{\\@nleqslant}{\u2270}");b("\\nshortmid","\\html@mathml{\\@nshortmid}{\u2224}");b("\\nshortparallel","\\html@mathml{\\@nshortparallel}{\u2226}");b("\\nsubseteqq","\\html@mathml{\\@nsubseteqq}{\u2288}");b("\\nsupseteqq","\\html@mathml{\\@nsupseteqq}{\u2289}");b("\\varsubsetneq","\\html@mathml{\\@varsubsetneq}{\u228A}");b("\\varsubsetneqq","\\html@mathml{\\@varsubsetneqq}{\u2ACB}");b("\\varsupsetneq","\\html@mathml{\\@varsupsetneq}{\u228B}");b("\\varsupsetneqq","\\html@mathml{\\@varsupsetneqq}{\u2ACC}");b("\\imath","\\html@mathml{\\@imath}{\u0131}");b("\\jmath","\\html@mathml{\\@jmath}{\u0237}");b("\\llbracket","\\html@mathml{\\mathopen{[\\mkern-3.2mu[}}{\\mathopen{\\char`\u27E6}}");b("\\rrbracket","\\html@mathml{\\mathclose{]\\mkern-3.2mu]}}{\\mathclose{\\char`\u27E7}}");b("\u27E6","\\llbracket");b("\u27E7","\\rrbracket");b("\\lBrace","\\html@mathml{\\mathopen{\\{\\mkern-3.2mu[}}{\\mathopen{\\char`\u2983}}");b("\\rBrace","\\html@mathml{\\mathclose{]\\mkern-3.2mu\\}}}{\\mathclose{\\char`\u2984}}");b("\u2983","\\lBrace");b("\u2984","\\rBrace");b("\\minuso","\\mathbin{\\html@mathml{{\\mathrlap{\\mathchoice{\\kern{0.145em}}{\\kern{0.145em}}{\\kern{0.1015em}}{\\kern{0.0725em}}\\circ}{-}}}{\\char`\u29B5}}");b("\u29B5","\\minuso");b("\\darr","\\downarrow");b("\\dArr","\\Downarrow");b("\\Darr","\\Downarrow");b("\\lang","\\langle");b("\\rang","\\rangle");b("\\uarr","\\uparrow");b("\\uArr","\\Uparrow");b("\\Uarr","\\Uparrow");b("\\N","\\mathbb{N}");b("\\R","\\mathbb{R}");b("\\Z","\\mathbb{Z}");b("\\alef","\\aleph");b("\\alefsym","\\aleph");b("\\Alpha","\\mathrm{A}");b("\\Beta","\\mathrm{B}");b("\\bull","\\bullet");b("\\Chi","\\mathrm{X}");b("\\clubs","\\clubsuit");b("\\cnums","\\mathbb{C}");b("\\Complex","\\mathbb{C}");b("\\Dagger","\\ddagger");b("\\diamonds","\\diamondsuit");b("\\empty","\\emptyset");b("\\Epsilon","\\mathrm{E}");b("\\Eta","\\mathrm{H}");b("\\exist","\\exists");b("\\harr","\\leftrightarrow");b("\\hArr","\\Leftrightarrow");b("\\Harr","\\Leftrightarrow");b("\\hearts","\\heartsuit");b("\\image","\\Im");b("\\infin","\\infty");b("\\Iota","\\mathrm{I}");b("\\isin","\\in");b("\\Kappa","\\mathrm{K}");b("\\larr","\\leftarrow");b("\\lArr","\\Leftarrow");b("\\Larr","\\Leftarrow");b("\\lrarr","\\leftrightarrow");b("\\lrArr","\\Leftrightarrow");b("\\Lrarr","\\Leftrightarrow");b("\\Mu","\\mathrm{M}");b("\\natnums","\\mathbb{N}");b("\\Nu","\\mathrm{N}");b("\\Omicron","\\mathrm{O}");b("\\plusmn","\\pm");b("\\rarr","\\rightarrow");b("\\rArr","\\Rightarrow");b("\\Rarr","\\Rightarrow");b("\\real","\\Re");b("\\reals","\\mathbb{R}");b("\\Reals","\\mathbb{R}");b("\\Rho","\\mathrm{P}");b("\\sdot","\\cdot");b("\\sect","\\S");b("\\spades","\\spadesuit");b("\\sub","\\subset");b("\\sube","\\subseteq");b("\\supe","\\supseteq");b("\\Tau","\\mathrm{T}");b("\\thetasym","\\vartheta");b("\\weierp","\\wp");b("\\Zeta","\\mathrm{Z}");b("\\argmin","\\DOTSB\\operatorname*{arg\\,min}");b("\\argmax","\\DOTSB\\operatorname*{arg\\,max}");b("\\plim","\\DOTSB\\mathop{\\operatorname{plim}}\\limits");b("\\bra","\\mathinner{\\langle{#1}|}");b("\\ket","\\mathinner{|{#1}\\rangle}");b("\\braket","\\mathinner{\\langle{#1}\\rangle}");b("\\Bra","\\left\\langle#1\\right|");b("\\Ket","\\left|#1\\right\\rangle");var sh=e=>t=>{var r=t.consumeArg().tokens,n=t.consumeArg().tokens,a=t.consumeArg().tokens,i=t.consumeArg().tokens,o=t.macros.get("|"),l=t.macros.get("\\|");t.macros.beginGroup();var s=h=>m=>{e&&(m.macros.set("|",o),a.length&&m.macros.set("\\|",l));var g=h;if(!h&&a.length){var y=m.future();y.text==="|"&&(m.popToken(),g=!0)}return{tokens:g?a:n,numArgs:0}};t.macros.set("|",s(!1)),a.length&&t.macros.set("\\|",s(!0));var u=t.consumeArg().tokens,p=t.expandTokens([...i,...u,...r]);return t.macros.endGroup(),{tokens:p.reverse(),numArgs:0}};b("\\bra@ket",sh(!1));b("\\bra@set",sh(!0));b("\\Braket","\\bra@ket{\\left\\langle}{\\,\\middle\\vert\\,}{\\,\\middle\\vert\\,}{\\right\\rangle}");b("\\Set","\\bra@set{\\left\\{\\:}{\\;\\middle\\vert\\;}{\\;\\middle\\Vert\\;}{\\:\\right\\}}");b("\\set","\\bra@set{\\{\\,}{\\mid}{}{\\,\\}}");b("\\angln","{\\angl n}");b("\\blue","\\textcolor{##6495ed}{#1}");b("\\orange","\\textcolor{##ffa500}{#1}");b("\\pink","\\textcolor{##ff00af}{#1}");b("\\red","\\textcolor{##df0030}{#1}");b("\\green","\\textcolor{##28ae7b}{#1}");b("\\gray","\\textcolor{gray}{#1}");b("\\purple","\\textcolor{##9d38bd}{#1}");b("\\blueA","\\textcolor{##ccfaff}{#1}");b("\\blueB","\\textcolor{##80f6ff}{#1}");b("\\blueC","\\textcolor{##63d9ea}{#1}");b("\\blueD","\\textcolor{##11accd}{#1}");b("\\blueE","\\textcolor{##0c7f99}{#1}");b("\\tealA","\\textcolor{##94fff5}{#1}");b("\\tealB","\\textcolor{##26edd5}{#1}");b("\\tealC","\\textcolor{##01d1c1}{#1}");b("\\tealD","\\textcolor{##01a995}{#1}");b("\\tealE","\\textcolor{##208170}{#1}");b("\\greenA","\\textcolor{##b6ffb0}{#1}");b("\\greenB","\\textcolor{##8af281}{#1}");b("\\greenC","\\textcolor{##74cf70}{#1}");b("\\greenD","\\textcolor{##1fab54}{#1}");b("\\greenE","\\textcolor{##0d923f}{#1}");b("\\goldA","\\textcolor{##ffd0a9}{#1}");b("\\goldB","\\textcolor{##ffbb71}{#1}");b("\\goldC","\\textcolor{##ff9c39}{#1}");b("\\goldD","\\textcolor{##e07d10}{#1}");b("\\goldE","\\textcolor{##a75a05}{#1}");b("\\redA","\\textcolor{##fca9a9}{#1}");b("\\redB","\\textcolor{##ff8482}{#1}");b("\\redC","\\textcolor{##f9685d}{#1}");b("\\redD","\\textcolor{##e84d39}{#1}");b("\\redE","\\textcolor{##bc2612}{#1}");b("\\maroonA","\\textcolor{##ffbde0}{#1}");b("\\maroonB","\\textcolor{##ff92c6}{#1}");b("\\maroonC","\\textcolor{##ed5fa6}{#1}");b("\\maroonD","\\textcolor{##ca337c}{#1}");b("\\maroonE","\\textcolor{##9e034e}{#1}");b("\\purpleA","\\textcolor{##ddd7ff}{#1}");b("\\purpleB","\\textcolor{##c6b9fc}{#1}");b("\\purpleC","\\textcolor{##aa87ff}{#1}");b("\\purpleD","\\textcolor{##7854ab}{#1}");b("\\purpleE","\\textcolor{##543b78}{#1}");b("\\mintA","\\textcolor{##f5f9e8}{#1}");b("\\mintB","\\textcolor{##edf2df}{#1}");b("\\mintC","\\textcolor{##e0e5cc}{#1}");b("\\grayA","\\textcolor{##f6f7f7}{#1}");b("\\grayB","\\textcolor{##f0f1f2}{#1}");b("\\grayC","\\textcolor{##e3e5e6}{#1}");b("\\grayD","\\textcolor{##d6d8da}{#1}");b("\\grayE","\\textcolor{##babec2}{#1}");b("\\grayF","\\textcolor{##888d93}{#1}");b("\\grayG","\\textcolor{##626569}{#1}");b("\\grayH","\\textcolor{##3b3e40}{#1}");b("\\grayI","\\textcolor{##21242c}{#1}");b("\\kaBlue","\\textcolor{##314453}{#1}");b("\\kaGreen","\\textcolor{##71B307}{#1}");var ch={"^":!0,_:!0,"\\limits":!0,"\\nolimits":!0},Ls=class{constructor(t,r,n){this.settings=void 0,this.expansionCount=void 0,this.lexer=void 0,this.macros=void 0,this.stack=void 0,this.mode=void 0,this.settings=r,this.expansionCount=0,this.feed(t),this.macros=new Ms(s3,r.macros),this.mode=n,this.stack=[]}feed(t){this.lexer=new _i(t,this.settings)}switchMode(t){this.mode=t}beginGroup(){this.macros.beginGroup()}endGroup(){this.macros.endGroup()}endGroups(){this.macros.endGroups()}future(){return this.stack.length===0&&this.pushToken(this.lexer.lex()),this.stack[this.stack.length-1]}popToken(){return this.future(),this.stack.pop()}pushToken(t){this.stack.push(t)}pushTokens(t){this.stack.push(...t)}scanArgument(t){var r,n,a;if(t){if(this.consumeSpaces(),this.future().text!=="[")return null;r=this.popToken(),{tokens:a,end:n}=this.consumeArg(["]"])}else({tokens:a,start:r,end:n}=this.consumeArg());return this.pushToken(new lt("EOF",n.loc)),this.pushTokens(a),new lt("",Je.range(r,n))}consumeSpaces(){for(;;){var t=this.future();if(t.text===" ")this.stack.pop();else break}}consumeArg(t){var r=[],n=t&&t.length>0;n||this.consumeSpaces();var a=this.future(),i,o=0,l=0;do{if(i=this.popToken(),r.push(i),i.text==="{")++o;else if(i.text==="}"){if(--o,o===-1)throw new Y("Extra }",i)}else if(i.text==="EOF")throw new Y("Unexpected end of input in a macro argument, expected '"+(t&&n?t[l]:"}")+"'",i);if(t&&n)if((o===0||o===1&&t[l]==="{")&&i.text===t[l]){if(++l,l===t.length){r.splice(-l,l);break}}else l=0}while(o!==0||n);return a.text==="{"&&r[r.length-1].text==="}"&&(r.pop(),r.shift()),r.reverse(),{tokens:r,start:a,end:i}}consumeArgs(t,r){if(r){if(r.length!==t+1)throw new Y("The length of delimiters doesn't match the number of args!");for(var n=r[0],a=0;a<n.length;a++){var i=this.popToken();if(n[a]!==i.text)throw new Y("Use of the macro doesn't match its definition",i)}}for(var o=[],l=0;l<t;l++)o.push(this.consumeArg(r&&r[l+1]).tokens);return o}countExpansion(t){if(this.expansionCount+=t,this.expansionCount>this.settings.maxExpand)throw new Y("Too many expansions: infinite loop or need to increase maxExpand setting")}expandOnce(t){var r=this.popToken(),n=r.text,a=r.noexpand?null:this._getExpansion(n);if(a==null||t&&a.unexpandable){if(t&&a==null&&n[0]==="\\"&&!this.isDefined(n))throw new Y("Undefined control sequence: "+n);return this.pushToken(r),!1}this.countExpansion(1);var i=a.tokens,o=this.consumeArgs(a.numArgs,a.delimiters);if(a.numArgs){i=i.slice();for(var l=i.length-1;l>=0;--l){var s=i[l];if(s.text==="#"){if(l===0)throw new Y("Incomplete placeholder at end of macro body",s);if(s=i[--l],s.text==="#")i.splice(l+1,1);else if(/^[1-9]$/.test(s.text))i.splice(l,2,...o[+s.text-1]);else throw new Y("Not a valid argument number",s)}}}return this.pushTokens(i),i.length}expandAfterFuture(){return this.expandOnce(),this.future()}expandNextToken(){for(;;)if(this.expandOnce()===!1){var t=this.stack.pop();return t.treatAsRelax&&(t.text="\\relax"),t}}expandMacro(t){return this.macros.has(t)?this.expandTokens([new lt(t)]):void 0}expandTokens(t){var r=[],n=this.stack.length;for(this.pushTokens(t);this.stack.length>n;)if(this.expandOnce(!0)===!1){var a=this.stack.pop();a.treatAsRelax&&(a.noexpand=!1,a.treatAsRelax=!1),r.push(a)}return this.countExpansion(r.length),r}expandMacroAsText(t){var r=this.expandMacro(t);return r&&r.map(n=>n.text).join("")}_getExpansion(t){var r=this.macros.get(t);if(r==null)return r;if(t.length===1){var n=this.lexer.catcodes[t];if(n!=null&&n!==13)return}var a=typeof r=="function"?r(this):r;if(typeof a=="string"){var i=0;if(a.includes("#"))for(var o=a.replace(/##/g,"");o.includes("#"+(i+1));)++i;for(var l=new _i(a,this.settings),s=[],u=l.lex();u.text!=="EOF";)s.push(u),u=l.lex();s.reverse();var p={tokens:s,numArgs:i};return p}return a}isDefined(t){return this.macros.has(t)||kr.hasOwnProperty(t)||Ae.math.hasOwnProperty(t)||Ae.text.hasOwnProperty(t)||ch.hasOwnProperty(t)}isExpandable(t){var r=this.macros.get(t);return r!=null?typeof r=="string"||typeof r=="function"||!r.unexpandable:kr.hasOwnProperty(t)&&!kr[t].primitive}},md=/^[₊₋₌₍₎₀₁₂₃₄₅₆₇₈₉ₐₑₕᵢⱼₖₗₘₙₒₚᵣₛₜᵤᵥₓᵦᵧᵨᵩᵪ]/,yi=Object.freeze({"\u208A":"+","\u208B":"-","\u208C":"=","\u208D":"(","\u208E":")","\u2080":"0","\u2081":"1","\u2082":"2","\u2083":"3","\u2084":"4","\u2085":"5","\u2086":"6","\u2087":"7","\u2088":"8","\u2089":"9","\u2090":"a","\u2091":"e","\u2095":"h","\u1D62":"i","\u2C7C":"j","\u2096":"k","\u2097":"l","\u2098":"m","\u2099":"n","\u2092":"o","\u209A":"p","\u1D63":"r","\u209B":"s","\u209C":"t","\u1D64":"u","\u1D65":"v","\u2093":"x","\u1D66":"\u03B2","\u1D67":"\u03B3","\u1D68":"\u03C1","\u1D69":"\u03D5","\u1D6A":"\u03C7","\u207A":"+","\u207B":"-","\u207C":"=","\u207D":"(","\u207E":")","\u2070":"0","\xB9":"1","\xB2":"2","\xB3":"3","\u2074":"4","\u2075":"5","\u2076":"6","\u2077":"7","\u2078":"8","\u2079":"9","\u1D2C":"A","\u1D2E":"B","\u1D30":"D","\u1D31":"E","\u1D33":"G","\u1D34":"H","\u1D35":"I","\u1D36":"J","\u1D37":"K","\u1D38":"L","\u1D39":"M","\u1D3A":"N","\u1D3C":"O","\u1D3E":"P","\u1D3F":"R","\u1D40":"T","\u1D41":"U","\u2C7D":"V","\u1D42":"W","\u1D43":"a","\u1D47":"b","\u1D9C":"c","\u1D48":"d","\u1D49":"e","\u1DA0":"f","\u1D4D":"g",\u02B0:"h","\u2071":"i",\u02B2:"j","\u1D4F":"k",\u02E1:"l","\u1D50":"m",\u207F:"n","\u1D52":"o","\u1D56":"p",\u02B3:"r",\u02E2:"s","\u1D57":"t","\u1D58":"u","\u1D5B":"v",\u02B7:"w",\u02E3:"x",\u02B8:"y","\u1DBB":"z","\u1D5D":"\u03B2","\u1D5E":"\u03B3","\u1D5F":"\u03B4","\u1D60":"\u03D5","\u1D61":"\u03C7","\u1DBF":"\u03B8"}),ds={"\u0301":{text:"\\'",math:"\\acute"},"\u0300":{text:"\\`",math:"\\grave"},"\u0308":{text:'\\"',math:"\\ddot"},"\u0303":{text:"\\~",math:"\\tilde"},"\u0304":{text:"\\=",math:"\\bar"},"\u0306":{text:"\\u",math:"\\breve"},"\u030C":{text:"\\v",math:"\\check"},"\u0302":{text:"\\^",math:"\\hat"},"\u0307":{text:"\\.",math:"\\dot"},"\u030A":{text:"\\r",math:"\\mathring"},"\u030B":{text:"\\H"},"\u0327":{text:"\\c"}},gd={\u00E1:"a\u0301",\u00E0:"a\u0300",\u00E4:"a\u0308",\u01DF:"a\u0308\u0304",\u00E3:"a\u0303",\u0101:"a\u0304",\u0103:"a\u0306",\u1EAF:"a\u0306\u0301",\u1EB1:"a\u0306\u0300",\u1EB5:"a\u0306\u0303",\u01CE:"a\u030C",\u00E2:"a\u0302",\u1EA5:"a\u0302\u0301",\u1EA7:"a\u0302\u0300",\u1EAB:"a\u0302\u0303",\u0227:"a\u0307",\u01E1:"a\u0307\u0304",\u00E5:"a\u030A",\u01FB:"a\u030A\u0301",\u1E03:"b\u0307",\u0107:"c\u0301",\u1E09:"c\u0327\u0301",\u010D:"c\u030C",\u0109:"c\u0302",\u010B:"c\u0307",\u00E7:"c\u0327",\u010F:"d\u030C",\u1E0B:"d\u0307",\u1E11:"d\u0327",\u00E9:"e\u0301",\u00E8:"e\u0300",\u00EB:"e\u0308",\u1EBD:"e\u0303",\u0113:"e\u0304",\u1E17:"e\u0304\u0301",\u1E15:"e\u0304\u0300",\u0115:"e\u0306",\u1E1D:"e\u0327\u0306",\u011B:"e\u030C",\u00EA:"e\u0302",\u1EBF:"e\u0302\u0301",\u1EC1:"e\u0302\u0300",\u1EC5:"e\u0302\u0303",\u0117:"e\u0307",\u0229:"e\u0327",\u1E1F:"f\u0307",\u01F5:"g\u0301",\u1E21:"g\u0304",\u011F:"g\u0306",\u01E7:"g\u030C",\u011D:"g\u0302",\u0121:"g\u0307",\u0123:"g\u0327",\u1E27:"h\u0308",\u021F:"h\u030C",\u0125:"h\u0302",\u1E23:"h\u0307",\u1E29:"h\u0327",\u00ED:"i\u0301",\u00EC:"i\u0300",\u00EF:"i\u0308",\u1E2F:"i\u0308\u0301",\u0129:"i\u0303",\u012B:"i\u0304",\u012D:"i\u0306",\u01D0:"i\u030C",\u00EE:"i\u0302",\u01F0:"j\u030C",\u0135:"j\u0302",\u1E31:"k\u0301",\u01E9:"k\u030C",\u0137:"k\u0327",\u013A:"l\u0301",\u013E:"l\u030C",\u013C:"l\u0327",\u1E3F:"m\u0301",\u1E41:"m\u0307",\u0144:"n\u0301",\u01F9:"n\u0300",\u00F1:"n\u0303",\u0148:"n\u030C",\u1E45:"n\u0307",\u0146:"n\u0327",\u00F3:"o\u0301",\u00F2:"o\u0300",\u00F6:"o\u0308",\u022B:"o\u0308\u0304",\u00F5:"o\u0303",\u1E4D:"o\u0303\u0301",\u1E4F:"o\u0303\u0308",\u022D:"o\u0303\u0304",\u014D:"o\u0304",\u1E53:"o\u0304\u0301",\u1E51:"o\u0304\u0300",\u014F:"o\u0306",\u01D2:"o\u030C",\u00F4:"o\u0302",\u1ED1:"o\u0302\u0301",\u1ED3:"o\u0302\u0300",\u1ED7:"o\u0302\u0303",\u022F:"o\u0307",\u0231:"o\u0307\u0304",\u0151:"o\u030B",\u1E55:"p\u0301",\u1E57:"p\u0307",\u0155:"r\u0301",\u0159:"r\u030C",\u1E59:"r\u0307",\u0157:"r\u0327",\u015B:"s\u0301",\u1E65:"s\u0301\u0307",\u0161:"s\u030C",\u1E67:"s\u030C\u0307",\u015D:"s\u0302",\u1E61:"s\u0307",\u015F:"s\u0327",\u1E97:"t\u0308",\u0165:"t\u030C",\u1E6B:"t\u0307",\u0163:"t\u0327",\u00FA:"u\u0301",\u00F9:"u\u0300",\u00FC:"u\u0308",\u01D8:"u\u0308\u0301",\u01DC:"u\u0308\u0300",\u01D6:"u\u0308\u0304",\u01DA:"u\u0308\u030C",\u0169:"u\u0303",\u1E79:"u\u0303\u0301",\u016B:"u\u0304",\u1E7B:"u\u0304\u0308",\u016D:"u\u0306",\u01D4:"u\u030C",\u00FB:"u\u0302",\u016F:"u\u030A",\u0171:"u\u030B",\u1E7D:"v\u0303",\u1E83:"w\u0301",\u1E81:"w\u0300",\u1E85:"w\u0308",\u0175:"w\u0302",\u1E87:"w\u0307",\u1E98:"w\u030A",\u1E8D:"x\u0308",\u1E8B:"x\u0307",\u00FD:"y\u0301",\u1EF3:"y\u0300",\u00FF:"y\u0308",\u1EF9:"y\u0303",\u0233:"y\u0304",\u0177:"y\u0302",\u1E8F:"y\u0307",\u1E99:"y\u030A",\u017A:"z\u0301",\u017E:"z\u030C",\u1E91:"z\u0302",\u017C:"z\u0307",\u00C1:"A\u0301",\u00C0:"A\u0300",\u00C4:"A\u0308",\u01DE:"A\u0308\u0304",\u00C3:"A\u0303",\u0100:"A\u0304",\u0102:"A\u0306",\u1EAE:"A\u0306\u0301",\u1EB0:"A\u0306\u0300",\u1EB4:"A\u0306\u0303",\u01CD:"A\u030C",\u00C2:"A\u0302",\u1EA4:"A\u0302\u0301",\u1EA6:"A\u0302\u0300",\u1EAA:"A\u0302\u0303",\u0226:"A\u0307",\u01E0:"A\u0307\u0304",\u00C5:"A\u030A",\u01FA:"A\u030A\u0301",\u1E02:"B\u0307",\u0106:"C\u0301",\u1E08:"C\u0327\u0301",\u010C:"C\u030C",\u0108:"C\u0302",\u010A:"C\u0307",\u00C7:"C\u0327",\u010E:"D\u030C",\u1E0A:"D\u0307",\u1E10:"D\u0327",\u00C9:"E\u0301",\u00C8:"E\u0300",\u00CB:"E\u0308",\u1EBC:"E\u0303",\u0112:"E\u0304",\u1E16:"E\u0304\u0301",\u1E14:"E\u0304\u0300",\u0114:"E\u0306",\u1E1C:"E\u0327\u0306",\u011A:"E\u030C",\u00CA:"E\u0302",\u1EBE:"E\u0302\u0301",\u1EC0:"E\u0302\u0300",\u1EC4:"E\u0302\u0303",\u0116:"E\u0307",\u0228:"E\u0327",\u1E1E:"F\u0307",\u01F4:"G\u0301",\u1E20:"G\u0304",\u011E:"G\u0306",\u01E6:"G\u030C",\u011C:"G\u0302",\u0120:"G\u0307",\u0122:"G\u0327",\u1E26:"H\u0308",\u021E:"H\u030C",\u0124:"H\u0302",\u1E22:"H\u0307",\u1E28:"H\u0327",\u00CD:"I\u0301",\u00CC:"I\u0300",\u00CF:"I\u0308",\u1E2E:"I\u0308\u0301",\u0128:"I\u0303",\u012A:"I\u0304",\u012C:"I\u0306",\u01CF:"I\u030C",\u00CE:"I\u0302",\u0130:"I\u0307",\u0134:"J\u0302",\u1E30:"K\u0301",\u01E8:"K\u030C",\u0136:"K\u0327",\u0139:"L\u0301",\u013D:"L\u030C",\u013B:"L\u0327",\u1E3E:"M\u0301",\u1E40:"M\u0307",\u0143:"N\u0301",\u01F8:"N\u0300",\u00D1:"N\u0303",\u0147:"N\u030C",\u1E44:"N\u0307",\u0145:"N\u0327",\u00D3:"O\u0301",\u00D2:"O\u0300",\u00D6:"O\u0308",\u022A:"O\u0308\u0304",\u00D5:"O\u0303",\u1E4C:"O\u0303\u0301",\u1E4E:"O\u0303\u0308",\u022C:"O\u0303\u0304",\u014C:"O\u0304",\u1E52:"O\u0304\u0301",\u1E50:"O\u0304\u0300",\u014E:"O\u0306",\u01D1:"O\u030C",\u00D4:"O\u0302",\u1ED0:"O\u0302\u0301",\u1ED2:"O\u0302\u0300",\u1ED6:"O\u0302\u0303",\u022E:"O\u0307",\u0230:"O\u0307\u0304",\u0150:"O\u030B",\u1E54:"P\u0301",\u1E56:"P\u0307",\u0154:"R\u0301",\u0158:"R\u030C",\u1E58:"R\u0307",\u0156:"R\u0327",\u015A:"S\u0301",\u1E64:"S\u0301\u0307",\u0160:"S\u030C",\u1E66:"S\u030C\u0307",\u015C:"S\u0302",\u1E60:"S\u0307",\u015E:"S\u0327",\u0164:"T\u030C",\u1E6A:"T\u0307",\u0162:"T\u0327",\u00DA:"U\u0301",\u00D9:"U\u0300",\u00DC:"U\u0308",\u01D7:"U\u0308\u0301",\u01DB:"U\u0308\u0300",\u01D5:"U\u0308\u0304",\u01D9:"U\u0308\u030C",\u0168:"U\u0303",\u1E78:"U\u0303\u0301",\u016A:"U\u0304",\u1E7A:"U\u0304\u0308",\u016C:"U\u0306",\u01D3:"U\u030C",\u00DB:"U\u0302",\u016E:"U\u030A",\u0170:"U\u030B",\u1E7C:"V\u0303",\u1E82:"W\u0301",\u1E80:"W\u0300",\u1E84:"W\u0308",\u0174:"W\u0302",\u1E86:"W\u0307",\u1E8C:"X\u0308",\u1E8A:"X\u0307",\u00DD:"Y\u0301",\u1EF2:"Y\u0300",\u0178:"Y\u0308",\u1EF8:"Y\u0303",\u0232:"Y\u0304",\u0176:"Y\u0302",\u1E8E:"Y\u0307",\u0179:"Z\u0301",\u017D:"Z\u030C",\u1E90:"Z\u0302",\u017B:"Z\u0307",\u03AC:"\u03B1\u0301",\u1F70:"\u03B1\u0300",\u1FB1:"\u03B1\u0304",\u1FB0:"\u03B1\u0306",\u03AD:"\u03B5\u0301",\u1F72:"\u03B5\u0300",\u03AE:"\u03B7\u0301",\u1F74:"\u03B7\u0300",\u03AF:"\u03B9\u0301",\u1F76:"\u03B9\u0300",\u03CA:"\u03B9\u0308",\u0390:"\u03B9\u0308\u0301",\u1FD2:"\u03B9\u0308\u0300",\u1FD1:"\u03B9\u0304",\u1FD0:"\u03B9\u0306",\u03CC:"\u03BF\u0301",\u1F78:"\u03BF\u0300",\u03CD:"\u03C5\u0301",\u1F7A:"\u03C5\u0300",\u03CB:"\u03C5\u0308",\u03B0:"\u03C5\u0308\u0301",\u1FE2:"\u03C5\u0308\u0300",\u1FE1:"\u03C5\u0304",\u1FE0:"\u03C5\u0306",\u03CE:"\u03C9\u0301",\u1F7C:"\u03C9\u0300",\u038E:"\u03A5\u0301",\u1FEA:"\u03A5\u0300",\u03AB:"\u03A5\u0308",\u1FE9:"\u03A5\u0304",\u1FE8:"\u03A5\u0306",\u038F:"\u03A9\u0301",\u1FFA:"\u03A9\u0300"},En=class{constructor(t,r){this.mode=void 0,this.gullet=void 0,this.settings=void 0,this.leftrightDepth=void 0,this.nextToken=void 0,this.mode="math",this.gullet=new Ls(t,r,this.mode),this.settings=r,this.leftrightDepth=0,this.nextToken=null}expect(t,r){if(r===void 0&&(r=!0),this.fetch().text!==t)throw new Y("Expected '"+t+"', got '"+this.fetch().text+"'",this.fetch());r&&this.consume()}consume(){this.nextToken=null}fetch(){return this.nextToken==null&&(this.nextToken=this.gullet.expandNextToken()),this.nextToken}switchMode(t){this.mode=t,this.gullet.switchMode(t)}parse(){this.settings.globalGroup||this.gullet.beginGroup(),this.settings.colorIsTextColor&&this.gullet.macros.set("\\color","\\textcolor");try{var t=this.parseExpression(!1);return this.expect("EOF"),this.settings.globalGroup||this.gullet.endGroup(),t}finally{this.gullet.endGroups()}}subparse(t){var r=this.nextToken;this.consume(),this.gullet.pushToken(new lt("}")),this.gullet.pushTokens(t);var n=this.parseExpression(!1);return this.expect("}"),this.nextToken=r,n}parseExpression(t,r){for(var n=[];;){this.mode==="math"&&this.consumeSpaces();var a=this.fetch();if(En.endOfExpression.has(a.text)||r&&a.text===r||t&&kr[a.text]&&kr[a.text].infix)break;var i=this.parseAtom(r);if(i){if(i.type==="internal")continue}else break;n.push(i)}return this.mode==="text"&&this.formLigatures(n),this.handleInfixNodes(n)}handleInfixNodes(t){for(var r=-1,n,a=0;a<t.length;a++){var i=t[a];if(i.type==="infix"){if(r!==-1)throw new Y("only one infix operator per group",i.token);r=a,n=i.replaceWith}}if(r!==-1&&n){var o,l,s=t.slice(0,r),u=t.slice(r+1);s.length===1&&s[0].type==="ordgroup"?o=s[0]:o={type:"ordgroup",mode:this.mode,body:s},u.length===1&&u[0].type==="ordgroup"?l=u[0]:l={type:"ordgroup",mode:this.mode,body:u};var p;return n==="\\\\abovefrac"?p=this.callFunction(n,[o,t[r],l],[]):p=this.callFunction(n,[o,l],[]),[p]}else return t}handleSupSubscript(t){var r=this.fetch(),n=r.text;this.consume(),this.consumeSpaces();var a;do{var i;a=this.parseGroup(t)}while(((i=a)==null?void 0:i.type)==="internal");if(!a)throw new Y("Expected group after '"+n+"'",r);return a}formatUnsupportedCmd(t){for(var r=[],n=0;n<t.length;n++)r.push({type:"textord",mode:"text",text:t[n]});var a={type:"text",mode:this.mode,body:r},i={type:"color",mode:this.mode,color:this.settings.errorColor,body:[a]};return i}parseAtom(t){var r=this.parseGroup("atom",t);if((r==null?void 0:r.type)==="internal"||this.mode==="text")return r;for(var n,a;;){this.consumeSpaces();var i=this.fetch();if(i.text==="\\limits"||i.text==="\\nolimits"){if(r&&r.type==="op"){var o=i.text==="\\limits";r.limits=o,r.alwaysHandleSupSub=!0}else if(r&&r.type==="operatorname")r.alwaysHandleSupSub&&(r.limits=i.text==="\\limits");else throw new Y("Limit controls must follow a math operator",i);this.consume()}else if(i.text==="^"){if(n)throw new Y("Double superscript",i);n=this.handleSupSubscript("superscript")}else if(i.text==="_"){if(a)throw new Y("Double subscript",i);a=this.handleSupSubscript("subscript")}else if(i.text==="'"){if(n)throw new Y("Double superscript",i);var l={type:"textord",mode:this.mode,text:"\\prime"},s=[l];for(this.consume();this.fetch().text==="'";)s.push(l),this.consume();this.fetch().text==="^"&&s.push(this.handleSupSubscript("superscript")),n={type:"ordgroup",mode:this.mode,body:s}}else if(yi[i.text]){var u=md.test(i.text),p=[];for(p.push(new lt(yi[i.text])),this.consume();;){var h=this.fetch().text;if(!yi[h]||md.test(h)!==u)break;p.unshift(new lt(yi[h])),this.consume()}var m=this.subparse(p);u?a={type:"ordgroup",mode:"math",body:m}:n={type:"ordgroup",mode:"math",body:m}}else break}return n||a?{type:"supsub",mode:this.mode,base:r,sup:n,sub:a}:r}parseFunction(t,r){var n=this.fetch(),a=n.text,i=kr[a];if(!i)return null;if(this.consume(),r&&r!=="atom"&&!i.allowedInArgument)throw new Y("Got function '"+a+"' with no arguments"+(r?" as "+r:""),n);if(this.mode==="text"&&!i.allowedInText)throw new Y("Can't use function '"+a+"' in text mode",n);if(this.mode==="math"&&i.allowedInMath===!1)throw new Y("Can't use function '"+a+"' in math mode",n);var{args:o,optArgs:l}=this.parseArguments(a,i);return this.callFunction(a,o,l,n,t)}callFunction(t,r,n,a,i){var o={funcName:t,parser:this,token:a,breakOnTokenText:i},l=kr[t];if(l&&l.handler)return l.handler(o,r,n);throw new Y("No function handler for "+t)}parseArguments(t,r){var n=r.numArgs+r.numOptionalArgs;if(n===0)return{args:[],optArgs:[]};for(var a=[],i=[],o=0;o<n;o++){var l=r.argTypes&&r.argTypes[o],s=o<r.numOptionalArgs;("primitive"in r&&r.primitive&&l==null||r.type==="sqrt"&&o===1&&i[0]==null)&&(l="primitive");var u=this.parseGroupOfType("argument to '"+t+"'",l,s);if(s)i.push(u);else if(u!=null)a.push(u);else throw new Y("Null argument, please report this as a bug")}return{args:a,optArgs:i}}parseGroupOfType(t,r,n){switch(r){case"color":return this.parseColorGroup(n);case"size":return this.parseSizeGroup(n);case"url":return this.parseUrlGroup(n);case"math":case"text":return this.parseArgumentGroup(n,r);case"hbox":{var a=this.parseArgumentGroup(n,"text");return a!=null?{type:"styling",mode:a.mode,body:[a],style:"text",resetFont:!0}:null}case"raw":{var i=this.parseStringGroup("raw",n);return i!=null?{type:"raw",mode:"text",string:i.text}:null}case"primitive":{if(n)throw new Y("A primitive argument cannot be optional");var o=this.parseGroup(t);if(o==null)throw new Y("Expected group as "+t,this.fetch());return o}case"original":case null:case void 0:return this.parseArgumentGroup(n);default:throw new Y("Unknown group type as "+t,this.fetch())}}consumeSpaces(){for(;this.fetch().text===" ";)this.consume()}parseStringGroup(t,r){var n=this.gullet.scanArgument(r);if(n==null)return null;for(var a="",i;(i=this.fetch()).text!=="EOF";)a+=i.text,this.consume();return this.consume(),n.text=a,n}parseRegexGroup(t,r){for(var n=this.fetch(),a=n,i="",o;(o=this.fetch()).text!=="EOF"&&t.test(i+o.text);)a=o,i+=a.text,this.consume();if(i==="")throw new Y("Invalid "+r+": '"+n.text+"'",n);return n.range(a,i)}parseColorGroup(t){var r=this.parseStringGroup("color",t);if(r==null)return null;var n=/^(#[a-f0-9]{3,4}|#[a-f0-9]{6}|#[a-f0-9]{8}|[a-f0-9]{6}|[a-z]+)$/i.exec(r.text);if(!n)throw new Y("Invalid color: '"+r.text+"'",r);var a=n[0];return/^[0-9a-f]{6}$/i.test(a)&&(a="#"+a),{type:"color-token",mode:this.mode,color:a}}parseSizeGroup(t){var r,n=!1;if(this.gullet.consumeSpaces(),!t&&this.gullet.future().text!=="{"?r=this.parseRegexGroup(/^[-+]? *(?:$|\d+|\d+\.\d*|\.\d*) *[a-z]{0,2} *$/,"size"):r=this.parseStringGroup("size",t),!r)return null;!t&&r.text.length===0&&(r.text="0pt",n=!0);var a=/([-+]?) *(\d+(?:\.\d*)?|\.\d+) *([a-z]{2})/.exec(r.text);if(!a)throw new Y("Invalid size: '"+r.text+"'",r);var i={number:+(a[1]+a[2]),unit:a[3]};if(!bd(i))throw new Y("Invalid unit: '"+i.unit+"'",r);return{type:"size",mode:this.mode,value:i,isBlank:n}}parseUrlGroup(t){this.gullet.lexer.setCatcode("%",13),this.gullet.lexer.setCatcode("~",12);var r=this.parseStringGroup("url",t);if(this.gullet.lexer.setCatcode("%",14),this.gullet.lexer.setCatcode("~",13),r==null)return null;var n=r.text.replace(/\\([#$%&~_^{}])/g,"$1");return{type:"url",mode:this.mode,url:n}}parseArgumentGroup(t,r){var n=this.gullet.scanArgument(t);if(n==null)return null;var a=this.mode;r&&this.switchMode(r),this.gullet.beginGroup();var i=this.parseExpression(!1,"EOF");this.expect("EOF"),this.gullet.endGroup();var o={type:"ordgroup",mode:this.mode,loc:n.loc,body:i};return r&&this.switchMode(a),o}parseGroup(t,r){var n=this.fetch(),a=n.text,i;if(a==="{"||a==="\\begingroup"){this.consume();var o=a==="{"?"}":"\\endgroup";this.gullet.beginGroup();var l=this.parseExpression(!1,o),s=this.fetch();this.expect(o),this.gullet.endGroup(),i={type:"ordgroup",mode:this.mode,loc:Je.range(n,s),body:l,semisimple:a==="\\begingroup"||void 0}}else if(i=this.parseFunction(r,t)||this.parseSymbol(),i==null&&a[0]==="\\"&&!ch.hasOwnProperty(a)){if(this.settings.throwOnError)throw new Y("Undefined control sequence: "+a,n);i=this.formatUnsupportedCmd(a),this.consume()}return i}formLigatures(t){for(var r=t.length-1,n=0;n<r;++n){var a=t[n];if(a.type==="textord"){var i=a.text,o=t[n+1];if(!(!o||o.type!=="textord")){if(i==="-"&&o.text==="-"){var l=t[n+2];n+1<r&&l&&l.type==="textord"&&l.text==="-"?(t.splice(n,3,{type:"textord",mode:"text",loc:Je.range(a,l),text:"---"}),r-=2):(t.splice(n,2,{type:"textord",mode:"text",loc:Je.range(a,o),text:"--"}),r-=1)}(i==="'"||i==="`")&&o.text===i&&(t.splice(n,2,{type:"textord",mode:"text",loc:Je.range(a,o),text:i+i}),r-=1)}}}}parseSymbol(){var t=this.fetch(),r=t.text;if(/^\\verb[^a-zA-Z]/.test(r)){this.consume();var n=r.slice(5),a=n.charAt(0)==="*";if(a&&(n=n.slice(1)),n.length<2||n.charAt(0)!==n.slice(-1))throw new Y(`\\verb assertion failed --
                    please report what input caused this bug`);return n=n.slice(1,-1),{type:"verb",mode:"text",body:n,star:a}}gd.hasOwnProperty(r[0])&&!Ae[this.mode][r[0]]&&(this.settings.strict&&this.mode==="math"&&this.settings.reportNonstrict("unicodeTextInMathMode",'Accented Unicode text character "'+r[0]+'" used in math mode',t),r=gd[r[0]]+r.slice(1));var i=o3.exec(r);i&&(r=r.substring(0,i.index),r==="i"?r="\u0131":r==="j"&&(r="\u0237"));var o;if(Ae[this.mode][r]){this.settings.strict&&this.mode==="math"&&xs.includes(r)&&this.settings.reportNonstrict("unicodeTextInMathMode",'Latin-1/Unicode text character "'+r[0]+'" used in math mode',t);var l=Ae[this.mode][r].group,s=Je.range(t),u;Cx(l)?u={type:"atom",mode:this.mode,family:l,loc:s,text:r}:u={type:l,mode:this.mode,loc:s,text:r},o=u}else if(r.charCodeAt(0)>=128)this.settings.strict&&(xd(r.charCodeAt(0))?this.mode==="math"&&this.settings.reportNonstrict("unicodeTextInMathMode",'Unicode text character "'+r[0]+'" used in math mode',t):this.settings.reportNonstrict("unknownSymbol",'Unrecognized Unicode character "'+r[0]+'"'+(" ("+r.charCodeAt(0)+")"),t)),o={type:"textord",mode:"text",loc:Je.range(t),text:r};else return null;if(this.consume(),i)for(var p=0;p<i[0].length;p++){var h=i[0][p];if(!ds[h])throw new Y("Unknown accent ' "+h+"'",t);var m=ds[h][this.mode]||ds[h].text;if(!m)throw new Y("Accent "+h+" unsupported in "+this.mode+" mode",t);o={type:"accent",mode:this.mode,loc:Je.range(t),label:m,isStretchy:!1,isShifty:!0,base:o}}return o}};En.endOfExpression=new Set(["}","\\endgroup","\\end","\\right","&"]);var js=function(t,r){if(!(typeof t=="string"||t instanceof String))throw new TypeError("KaTeX can only parse string typed expression");var n=new En(t,r);delete n.gullet.macros.current["\\df@tag"];var a=n.parse();if(delete n.gullet.macros.current["\\current@color"],delete n.gullet.macros.current["\\color"],n.gullet.macros.get("\\df@tag")){if(!r.displayMode)throw new Y("\\tag works only in display equations");a=[{type:"tag",mode:"text",body:a,tag:n.subparse([new lt("\\df@tag")])}]}return a},uh=function(t,r,n){r.textContent="";var a=Xs(t,n).toNode();r.appendChild(a)};typeof document!="undefined"&&document.compatMode!=="CSS1Compat"&&(typeof console!="undefined"&&console.warn("Warning: KaTeX doesn't work in quirks mode. Make sure your website has a suitable doctype."),uh=function(){throw new Y("KaTeX doesn't work in quirks mode.")});var u3=function(t,r){var n=Xs(t,r).toMarkup();return n},p3=function(t,r){var n=new ea(r);return js(t,n)},ph=function(t,r,n){if(n.throwOnError||!(t instanceof Y))throw t;var a=U(["katex-error"],[new st(r)]);return a.setAttribute("title",t.toString()),a.setAttribute("style","color:"+n.errorColor),a},Xs=function(t,r){var n=new ea(r);try{var a=js(t,n);return wx(a,t,n)}catch(i){return ph(i,t,n)}},d3=function(t,r){var n=new ea(r);try{var a=js(t,n);return yx(a,t,n)}catch(i){return ph(i,t,n)}},h3="0.16.47",f3={Span:Ar,Anchor:wn,SymbolNode:st,SvgNode:Dt,PathNode:Yt,LineNode:ra},Qs={version:h3,render:uh,renderToString:u3,ParseError:Y,SETTINGS_SCHEMA:hs,__parse:p3,__renderToDomTree:Xs,__renderToHTMLTree:d3,__setFontMetrics:ex,__defineSymbol:d,__defineFunction:Z,__defineMacro:b,__domTree:f3};var m3={};function Ui(e){let t=this,r=e||m3,n=t.data(),a=n.micromarkExtensions||(n.micromarkExtensions=[]),i=n.fromMarkdownExtensions||(n.fromMarkdownExtensions=[]),o=n.toMarkdownExtensions||(n.toMarkdownExtensions=[]);a.push(Zl(r)),i.push($l()),o.push(Kl(r))}function dh(e,t){let r={type:"element",tagName:"blockquote",properties:{},children:e.wrap(e.all(t),!0)};return e.patch(t,r),e.applyData(t,r)}function hh(e,t){let r={type:"element",tagName:"br",properties:{},children:[]};return e.patch(t,r),[e.applyData(t,r),{type:"text",value:`
`}]}function fh(e,t){let r=t.value?t.value+`
`:"",n={},a=t.lang?t.lang.split(/\s+/):[];a.length>0&&(n.className=["language-"+a[0]]);let i={type:"element",tagName:"code",properties:n,children:[{type:"text",value:r}]};return t.meta&&(i.data={meta:t.meta}),e.patch(t,i),i=e.applyData(t,i),i={type:"element",tagName:"pre",properties:{},children:[i]},e.patch(t,i),i}function mh(e,t){let r={type:"element",tagName:"del",properties:{},children:e.all(t)};return e.patch(t,r),e.applyData(t,r)}function gh(e,t){let r={type:"element",tagName:"em",properties:{},children:e.all(t)};return e.patch(t,r),e.applyData(t,r)}function xh(e,t){let r=typeof e.options.clobberPrefix=="string"?e.options.clobberPrefix:"user-content-",n=String(t.identifier).toUpperCase(),a=Et(n.toLowerCase()),i=e.footnoteOrder.indexOf(n),o,l=e.footnoteCounts.get(n);l===void 0?(l=0,e.footnoteOrder.push(n),o=e.footnoteOrder.length):o=i+1,l+=1,e.footnoteCounts.set(n,l);let s={type:"element",tagName:"a",properties:{href:"#"+r+"fn-"+a,id:r+"fnref-"+a+(l>1?"-"+l:""),dataFootnoteRef:!0,ariaDescribedBy:["footnote-label"]},children:[{type:"text",value:String(o)}]};e.patch(t,s);let u={type:"element",tagName:"sup",properties:{},children:[s]};return e.patch(t,u),e.applyData(t,u)}function bh(e,t){let r={type:"element",tagName:"h"+t.depth,properties:{},children:e.all(t)};return e.patch(t,r),e.applyData(t,r)}function wh(e,t){if(e.options.allowDangerousHtml){let r={type:"raw",value:t.value};return e.patch(t,r),e.applyData(t,r)}}function qi(e,t){let r=t.referenceType,n="]";if(r==="collapsed"?n+="[]":r==="full"&&(n+="["+(t.label||t.identifier)+"]"),t.type==="imageReference")return[{type:"text",value:"!["+t.alt+n}];let a=e.all(t),i=a[0];i&&i.type==="text"?i.value="["+i.value:a.unshift({type:"text",value:"["});let o=a[a.length-1];return o&&o.type==="text"?o.value+=n:a.push({type:"text",value:n}),a}function yh(e,t){let r=String(t.identifier).toUpperCase(),n=e.definitionById.get(r);if(!n)return qi(e,t);let a={src:Et(n.url||""),alt:t.alt};n.title!==null&&n.title!==void 0&&(a.title=n.title);let i={type:"element",tagName:"img",properties:a,children:[]};return e.patch(t,i),e.applyData(t,i)}function Th(e,t){let r={src:Et(t.url)};t.alt!==null&&t.alt!==void 0&&(r.alt=t.alt),t.title!==null&&t.title!==void 0&&(r.title=t.title);let n={type:"element",tagName:"img",properties:r,children:[]};return e.patch(t,n),e.applyData(t,n)}function Eh(e,t){let r={type:"text",value:t.value.replace(/\r?\n|\r/g," ")};e.patch(t,r);let n={type:"element",tagName:"code",properties:{},children:[r]};return e.patch(t,n),e.applyData(t,n)}function kh(e,t){let r=String(t.identifier).toUpperCase(),n=e.definitionById.get(r);if(!n)return qi(e,t);let a={href:Et(n.url||"")};n.title!==null&&n.title!==void 0&&(a.title=n.title);let i={type:"element",tagName:"a",properties:a,children:e.all(t)};return e.patch(t,i),e.applyData(t,i)}function vh(e,t){let r={href:Et(t.url)};t.title!==null&&t.title!==void 0&&(r.title=t.title);let n={type:"element",tagName:"a",properties:r,children:e.all(t)};return e.patch(t,n),e.applyData(t,n)}function Sh(e,t,r){let n=e.all(t),a=r?g3(r):Ah(t),i={},o=[];if(typeof t.checked=="boolean"){let p=n[0],h;p&&p.type==="element"&&p.tagName==="p"?h=p:(h={type:"element",tagName:"p",properties:{},children:[]},n.unshift(h)),h.children.length>0&&h.children.unshift({type:"text",value:" "}),h.children.unshift({type:"element",tagName:"input",properties:{type:"checkbox",checked:t.checked,disabled:!0},children:[]}),i.className=["task-list-item"]}let l=-1;for(;++l<n.length;){let p=n[l];(a||l!==0||p.type!=="element"||p.tagName!=="p")&&o.push({type:"text",value:`
`}),p.type==="element"&&p.tagName==="p"&&!a?o.push(...p.children):o.push(p)}let s=n[n.length-1];s&&(a||s.type!=="element"||s.tagName!=="p")&&o.push({type:"text",value:`
`});let u={type:"element",tagName:"li",properties:i,children:o};return e.patch(t,u),e.applyData(t,u)}function g3(e){let t=!1;if(e.type==="list"){t=e.spread||!1;let r=e.children,n=-1;for(;!t&&++n<r.length;)t=Ah(r[n])}return t}function Ah(e){let t=e.spread;return t==null?e.children.length>1:t}function Ch(e,t){let r={},n=e.all(t),a=-1;for(typeof t.start=="number"&&t.start!==1&&(r.start=t.start);++a<n.length;){let o=n[a];if(o.type==="element"&&o.tagName==="li"&&o.properties&&Array.isArray(o.properties.className)&&o.properties.className.includes("task-list-item")){r.className=["contains-task-list"];break}}let i={type:"element",tagName:t.ordered?"ol":"ul",properties:r,children:e.wrap(n,!0)};return e.patch(t,i),e.applyData(t,i)}function Ih(e,t){let r={type:"element",tagName:"p",properties:{},children:e.all(t)};return e.patch(t,r),e.applyData(t,r)}function _h(e,t){let r={type:"root",children:e.wrap(e.all(t))};return e.patch(t,r),e.applyData(t,r)}function Nh(e,t){let r={type:"element",tagName:"strong",properties:{},children:e.all(t)};return e.patch(t,r),e.applyData(t,r)}var jr=Dh("end"),St=Dh("start");function Dh(e){return t;function t(r){let n=r&&r.position&&r.position[e]||{};if(typeof n.line=="number"&&n.line>0&&typeof n.column=="number"&&n.column>0)return{line:n.line,column:n.column,offset:typeof n.offset=="number"&&n.offset>-1?n.offset:void 0}}}function $s(e){let t=St(e),r=jr(e);if(t&&r)return{start:t,end:r}}function Mh(e,t){let r=e.all(t),n=r.shift(),a=[];if(n){let o={type:"element",tagName:"thead",properties:{},children:e.wrap([n],!0)};e.patch(t.children[0],o),a.push(o)}if(r.length>0){let o={type:"element",tagName:"tbody",properties:{},children:e.wrap(r,!0)},l=St(t.children[1]),s=jr(t.children[t.children.length-1]);l&&s&&(o.position={start:l,end:s}),a.push(o)}let i={type:"element",tagName:"table",properties:{},children:e.wrap(a,!0)};return e.patch(t,i),e.applyData(t,i)}function Lh(e,t,r){let n=r?r.children:void 0,i=(n?n.indexOf(t):1)===0?"th":"td",o=r&&r.type==="table"?r.align:void 0,l=o?o.length:t.children.length,s=-1,u=[];for(;++s<l;){let h=t.children[s],m={},g=o?o[s]:void 0;g&&(m.align=g);let y={type:"element",tagName:i,properties:m,children:[]};h&&(y.children=e.all(h),e.patch(h,y),y=e.applyData(h,y)),u.push(y)}let p={type:"element",tagName:"tr",properties:{},children:e.wrap(u,!0)};return e.patch(t,p),e.applyData(t,p)}function Oh(e,t){let r={type:"element",tagName:"td",properties:{},children:e.all(t)};return e.patch(t,r),e.applyData(t,r)}function zh(e){let t=String(e),r=/\r?\n|\r/g,n=r.exec(t),a=0,i=[];for(;n;)i.push(Rh(t.slice(a,n.index),a>0,!0),n[0]),a=n.index+n[0].length,n=r.exec(t);return i.push(Rh(t.slice(a),a>0,!1)),i.join("")}function Rh(e,t,r){let n=0,a=e.length;if(t){let i=e.codePointAt(n);for(;i===9||i===32;)n++,i=e.codePointAt(n)}if(r){let i=e.codePointAt(a-1);for(;i===9||i===32;)a--,i=e.codePointAt(a-1)}return a>n?e.slice(n,a):""}function Ph(e,t){let r={type:"text",value:zh(String(t.value))};return e.patch(t,r),e.applyData(t,r)}function Bh(e,t){let r={type:"element",tagName:"hr",properties:{},children:[]};return e.patch(t,r),e.applyData(t,r)}var Fh={blockquote:dh,break:hh,code:fh,delete:mh,emphasis:gh,footnoteReference:xh,heading:bh,html:wh,imageReference:yh,image:Th,inlineCode:Eh,linkReference:kh,link:vh,listItem:Sh,list:Ch,paragraph:Ih,root:_h,strong:Nh,table:Mh,tableCell:Oh,tableRow:Lh,text:Ph,thematicBreak:Bh,toml:Wi,yaml:Wi,definition:Wi,footnoteDefinition:Wi};function Wi(){}var{defineProperty:y3}=Object,Vh=typeof self=="object"?self:globalThis,Hh=(e,t)=>{switch(e){case"Function":case"SharedWorker":case"Worker":case"eval":case"setInterval":case"setTimeout":throw new TypeError("unable to deserialize "+e)}return new Vh[e](t)},T3=(e,t)=>{let r=(a,i)=>(e.set(i,a),a),n=a=>{if(e.has(a))return e.get(a);let[i,o]=t[a];switch(i){case 0:case-1:return r(o,a);case 1:{let l=r([],a);for(let s of o)l.push(n(s));return l}case 2:{let l=r({},a);for(let[s,u]of o){let p=n(s),h=n(u);p==="__proto__"?y3(l,p,{value:h,configurable:!0,enumerable:!0,writable:!0}):l[p]=h}return l}case 3:return r(new Date(o),a);case 4:{let{source:l,flags:s}=o;return r(new RegExp(l,s),a)}case 5:{let l=r(new Map,a);for(let[s,u]of o)l.set(n(s),n(u));return l}case 6:{let l=r(new Set,a);for(let s of o)l.add(n(s));return l}case 7:{let{name:l,message:s}=o;return r(typeof Vh[l]=="function"?Hh(l,s):new Error(s),a)}case 8:return r(BigInt(o),a);case"BigInt":return r(Object(BigInt(o)),a);case"ArrayBuffer":return r(new Uint8Array(o).buffer,o);case"DataView":{let{buffer:l}=new Uint8Array(o);return r(new DataView(l),o)}case"-0":return-0}return r(Hh(i,o),a)};return n},Js=e=>T3(new Map,e)(0);var Xr="",{toString:E3}={},{keys:k3,is:v3}=Object,oa=e=>{let t=typeof e;if(t!=="object"||!e)return[0,t];let r=E3.call(e).slice(8,-1);switch(r){case"Array":return[1,Xr];case"Object":return[2,Xr];case"Date":return[3,Xr];case"RegExp":return[4,Xr];case"Map":return[5,Xr];case"Set":return[6,Xr];case"DataView":return[1,r]}return r.includes("Array")?[1,r]:e instanceof Error?[7,e.name||"Error"]:[2,r]},Vi=([e,t])=>e===0&&(t==="function"||t==="symbol"),S3=(e,t,r,n)=>{let a=(o,l)=>{let s=n.push(o)-1;return r.set(l,s),s},i=o=>{if(r.has(o))return r.get(o);let[l,s]=oa(o);switch(l){case 0:{let p=o;switch(s){case"bigint":l=8,p=o.toString();break;case"number":if(!o&&v3(o,-0))return n.push(["-0"])-1;break;case"function":case"symbol":if(e)throw new TypeError("unable to serialize "+s);p=null;break;case"undefined":return a([-1],o)}return a([l,p],o)}case 1:{if(s){let m=o;return s==="DataView"?m=new Uint8Array(o.buffer):s==="ArrayBuffer"&&(m=new Uint8Array(o)),a([s,[...m]],o)}let p=[],h=a([l,p],o);for(let m of o)p.push(i(m));return h}case 2:{if(s)switch(s){case"BigInt":return a([s,o.toString()],o);case"Boolean":case"Number":case"String":return a([s,o.valueOf()],o)}if(t&&"toJSON"in o)return i(o.toJSON());let p=[],h=a([l,p],o);for(let m of k3(o))(e||!Vi(oa(o[m])))&&p.push([i(m),i(o[m])]);return h}case 3:return a([l,isNaN(o.getTime())?Xr:o.toISOString()],o);case 4:{let{source:p,flags:h}=o;return a([l,{source:p,flags:h}],o)}case 5:{let p=[],h=a([l,p],o);for(let[m,g]of o)(e||!(Vi(oa(m))||Vi(oa(g))))&&p.push([i(m),i(g)]);return h}case 6:{let p=[],h=a([l,p],o);for(let m of o)(e||!Vi(oa(m)))&&p.push(i(m));return h}}let{message:u}=o;return a([l,{name:s,message:u}],o)};return i},ec=(e,{json:t,lossy:r}={})=>{let n=[];return S3(!(t||r),!!t,new Map,n)(e),n};var sr=typeof structuredClone=="function"?(e,t)=>t&&("json"in t||"lossy"in t)?Js(ec(e,t)):structuredClone(e):(e,t)=>Js(ec(e,t));function A3(e,t){let r=[{type:"text",value:"\u21A9"}];return t>1&&r.push({type:"element",tagName:"sup",properties:{},children:[{type:"text",value:String(t)}]}),r}function C3(e,t){return"Back to reference "+(e+1)+(t>1?"-"+t:"")}function Gh(e){let t=typeof e.options.clobberPrefix=="string"?e.options.clobberPrefix:"user-content-",r=e.options.footnoteBackContent||A3,n=e.options.footnoteBackLabel||C3,a=e.options.footnoteLabel||"Footnotes",i=e.options.footnoteLabelTagName||"h2",o=e.options.footnoteLabelProperties||{className:["sr-only"]},l=[],s=-1;for(;++s<e.footnoteOrder.length;){let u=e.footnoteById.get(e.footnoteOrder[s]);if(!u)continue;let p=e.all(u),h=String(u.identifier).toUpperCase(),m=Et(h.toLowerCase()),g=0,y=[],S=e.footnoteCounts.get(h);for(;S!==void 0&&++g<=S;){y.length>0&&y.push({type:"text",value:" "});let D=typeof r=="string"?r:r(s,g);typeof D=="string"&&(D={type:"text",value:D}),y.push({type:"element",tagName:"a",properties:{href:"#"+t+"fnref-"+m+(g>1?"-"+g:""),dataFootnoteBackref:"",ariaLabel:typeof n=="string"?n:n(s,g),className:["data-footnote-backref"]},children:Array.isArray(D)?D:[D]})}let _=p[p.length-1];if(_&&_.type==="element"&&_.tagName==="p"){let D=_.children[_.children.length-1];D&&D.type==="text"?D.value+=" ":_.children.push({type:"text",value:" "}),_.children.push(...y)}else p.push(...y);let A={type:"element",tagName:"li",properties:{id:t+"fn-"+m},children:e.wrap(p,!0)};e.patch(u,A),l.push(A)}if(l.length!==0)return{type:"element",tagName:"section",properties:{dataFootnotes:!0,className:["footnotes"]},children:[{type:"element",tagName:i,properties:{...sr(o),id:"footnote-label"},children:[{type:"text",value:a}]},{type:"text",value:`
`},{type:"element",tagName:"ol",properties:{},children:e.wrap(l,!0)},{type:"text",value:`
`}]}}var tc={}.hasOwnProperty,I3={};function Xh(e,t){let r=t||I3,n=new Map,a=new Map,i=new Map,o={...Fh,...r.handlers},l={all:u,applyData:N3,definitionById:n,footnoteById:a,footnoteCounts:i,footnoteOrder:[],handlers:o,one:s,options:r,patch:_3,wrap:M3};return qr(e,function(p){if(p.type==="definition"||p.type==="footnoteDefinition"){let h=p.type==="definition"?n:a,m=String(p.identifier).toUpperCase();h.has(m)||h.set(m,p)}}),l;function s(p,h){let m=p.type,g=l.handlers[m];if(tc.call(l.handlers,m)&&g)return g(l,p,h);if(l.options.passThrough&&l.options.passThrough.includes(m)){if("children"in p){let{children:S,..._}=p,A=sr(_);return A.children=l.all(p),A}return sr(p)}return(l.options.unknownHandler||D3)(l,p,h)}function u(p){let h=[];if("children"in p){let m=p.children,g=-1;for(;++g<m.length;){let y=l.one(m[g],p);if(y){if(g&&m[g-1].type==="break"&&(!Array.isArray(y)&&y.type==="text"&&(y.value=jh(y.value)),!Array.isArray(y)&&y.type==="element")){let S=y.children[0];S&&S.type==="text"&&(S.value=jh(S.value))}Array.isArray(y)?h.push(...y):h.push(y)}}}return h}}function _3(e,t){e.position&&(t.position=$s(e))}function N3(e,t){let r=t;if(e&&e.data){let n=e.data.hName,a=e.data.hChildren,i=e.data.hProperties;if(typeof n=="string")if(r.type==="element")r.tagName=n;else{let o="children"in r?r.children:[r];r={type:"element",tagName:n,properties:{},children:o}}r.type==="element"&&i&&Object.assign(r.properties,sr(i)),"children"in r&&r.children&&a!==null&&a!==void 0&&(r.children=a)}return r}function D3(e,t){let r=t.data||{},n="value"in t&&!(tc.call(r,"hProperties")||tc.call(r,"hChildren"))?{type:"text",value:t.value}:{type:"element",tagName:"div",properties:{},children:e.all(t)};return e.patch(t,n),e.applyData(t,n)}function M3(e,t){let r=[],n=-1;for(t&&r.push({type:"text",value:`
`});++n<e.length;)n&&r.push({type:"text",value:`
`}),r.push(e[n]);return t&&e.length>0&&r.push({type:"text",value:`
`}),r}function jh(e){let t=0,r=e.charCodeAt(t);for(;r===9||r===32;)t++,r=e.charCodeAt(t);return e.slice(t)}function Gi(e,t){let r=Xh(e,t),n=r.one(e,void 0),a=Gh(r),i=Array.isArray(n)?{type:"root",children:n}:n||{type:"root",children:[]};return a&&("children"in i,i.children.push({type:"text",value:`
`},a)),i}function ji(e,t){return e&&"run"in e?async function(r,n){let a=Gi(r,{file:n,...t});await e.run(a,n)}:function(r,n){return Gi(r,{file:n,...e||t})}}var cr=class{constructor(t,r,n){this.normal=r,this.property=t,n&&(this.space=n)}};cr.prototype.normal={};cr.prototype.property={};cr.prototype.space=void 0;function rc(e,t){let r={},n={};for(let a of e)Object.assign(r,a.property),Object.assign(n,a.normal);return new cr(r,n,t)}function ur(e){return e.toLowerCase()}var je=class{constructor(t,r){this.attribute=r,this.property=t}};je.prototype.attribute="";je.prototype.booleanish=!1;je.prototype.boolean=!1;je.prototype.commaOrSpaceSeparated=!1;je.prototype.commaSeparated=!1;je.prototype.defined=!1;je.prototype.mustUseProperty=!1;je.prototype.number=!1;je.prototype.overloadedBoolean=!1;je.prototype.property="";je.prototype.spaceSeparated=!1;je.prototype.space=void 0;var la={};an(la,{boolean:()=>pe,booleanish:()=>Oe,commaOrSpaceSeparated:()=>ft,commaSeparated:()=>pr,number:()=>W,overloadedBoolean:()=>Xi,spaceSeparated:()=>Te});var L3=0,pe=Qr(),Oe=Qr(),Xi=Qr(),W=Qr(),Te=Qr(),pr=Qr(),ft=Qr();function Qr(){return 2**++L3}var nc=Object.keys(la),$r=class extends je{constructor(t,r,n,a){let i=-1;if(super(t,r),Qh(this,"space",a),typeof n=="number")for(;++i<nc.length;){let o=nc[i];Qh(this,nc[i],(n&la[o])===la[o])}}};$r.prototype.defined=!0;function Qh(e,t,r){r&&(e[t]=r)}function At(e){let t={},r={};for(let[n,a]of Object.entries(e.properties)){let i=new $r(n,e.transform(e.attributes||{},n),a,e.space);e.mustUseProperty&&e.mustUseProperty.includes(n)&&(i.mustUseProperty=!0),t[n]=i,r[ur(n)]=n,r[ur(i.attribute)]=n}return new cr(t,r,e.space)}var ac=At({properties:{ariaActiveDescendant:null,ariaAtomic:Oe,ariaAutoComplete:null,ariaBusy:Oe,ariaChecked:Oe,ariaColCount:W,ariaColIndex:W,ariaColSpan:W,ariaControls:Te,ariaCurrent:null,ariaDescribedBy:Te,ariaDetails:null,ariaDisabled:Oe,ariaDropEffect:Te,ariaErrorMessage:null,ariaExpanded:Oe,ariaFlowTo:Te,ariaGrabbed:Oe,ariaHasPopup:null,ariaHidden:Oe,ariaInvalid:null,ariaKeyShortcuts:null,ariaLabel:null,ariaLabelledBy:Te,ariaLevel:W,ariaLive:null,ariaModal:Oe,ariaMultiLine:Oe,ariaMultiSelectable:Oe,ariaOrientation:null,ariaOwns:Te,ariaPlaceholder:null,ariaPosInSet:W,ariaPressed:Oe,ariaReadOnly:Oe,ariaRelevant:null,ariaRequired:Oe,ariaRoleDescription:Te,ariaRowCount:W,ariaRowIndex:W,ariaRowSpan:W,ariaSelected:Oe,ariaSetSize:W,ariaSort:null,ariaValueMax:W,ariaValueMin:W,ariaValueNow:W,ariaValueText:null,role:null},transform(e,t){return t==="role"?t:"aria-"+t.slice(4).toLowerCase()}});function Qi(e,t){return t in e?e[t]:t}function $i(e,t){return Qi(e,t.toLowerCase())}var $h=At({attributes:{acceptcharset:"accept-charset",classname:"class",htmlfor:"for",httpequiv:"http-equiv"},mustUseProperty:["checked","multiple","muted","selected"],properties:{abbr:null,accept:pr,acceptCharset:Te,accessKey:Te,action:null,allow:null,allowFullScreen:pe,allowPaymentRequest:pe,allowUserMedia:pe,alpha:pe,alt:null,as:null,async:pe,autoCapitalize:null,autoComplete:Te,autoFocus:pe,autoPlay:pe,blocking:Te,capture:null,charSet:null,checked:pe,cite:null,className:Te,closedBy:null,colorSpace:null,cols:W,colSpan:W,command:null,commandFor:null,content:null,contentEditable:Oe,controls:pe,controlsList:Te,coords:W|pr,crossOrigin:null,data:null,dateTime:null,decoding:null,default:pe,defer:pe,dir:null,dirName:null,disabled:pe,download:Xi,draggable:Oe,encType:null,enterKeyHint:null,fetchPriority:null,form:null,formAction:null,formEncType:null,formMethod:null,formNoValidate:pe,formTarget:null,headers:Te,height:W,hidden:Xi,high:W,href:null,hrefLang:null,htmlFor:Te,httpEquiv:Te,id:null,imageSizes:null,imageSrcSet:null,inert:pe,inputMode:null,integrity:null,is:null,isMap:pe,itemId:null,itemProp:Te,itemRef:Te,itemScope:pe,itemType:Te,kind:null,label:null,lang:null,language:null,list:null,loading:null,loop:pe,low:W,manifest:null,max:null,maxLength:W,media:null,method:null,min:null,minLength:W,multiple:pe,muted:pe,name:null,nonce:null,noModule:pe,noValidate:pe,onAbort:null,onAfterPrint:null,onAuxClick:null,onBeforeMatch:null,onBeforePrint:null,onBeforeToggle:null,onBeforeUnload:null,onBlur:null,onCancel:null,onCanPlay:null,onCanPlayThrough:null,onChange:null,onClick:null,onClose:null,onContextLost:null,onContextMenu:null,onContextRestored:null,onCopy:null,onCueChange:null,onCut:null,onDblClick:null,onDrag:null,onDragEnd:null,onDragEnter:null,onDragExit:null,onDragLeave:null,onDragOver:null,onDragStart:null,onDrop:null,onDurationChange:null,onEmptied:null,onEnded:null,onError:null,onFocus:null,onFormData:null,onHashChange:null,onInput:null,onInvalid:null,onKeyDown:null,onKeyPress:null,onKeyUp:null,onLanguageChange:null,onLoad:null,onLoadedData:null,onLoadedMetadata:null,onLoadEnd:null,onLoadStart:null,onMessage:null,onMessageError:null,onMouseDown:null,onMouseEnter:null,onMouseLeave:null,onMouseMove:null,onMouseOut:null,onMouseOver:null,onMouseUp:null,onOffline:null,onOnline:null,onPageHide:null,onPageShow:null,onPaste:null,onPause:null,onPlay:null,onPlaying:null,onPopState:null,onProgress:null,onRateChange:null,onRejectionHandled:null,onReset:null,onResize:null,onScroll:null,onScrollEnd:null,onSecurityPolicyViolation:null,onSeeked:null,onSeeking:null,onSelect:null,onSlotChange:null,onStalled:null,onStorage:null,onSubmit:null,onSuspend:null,onTimeUpdate:null,onToggle:null,onUnhandledRejection:null,onUnload:null,onVolumeChange:null,onWaiting:null,onWheel:null,open:pe,optimum:W,pattern:null,ping:Te,placeholder:null,playsInline:pe,popover:null,popoverTarget:null,popoverTargetAction:null,poster:null,preload:null,readOnly:pe,referrerPolicy:null,rel:Te,required:pe,reversed:pe,rows:W,rowSpan:W,sandbox:Te,scope:null,scoped:pe,seamless:pe,selected:pe,shadowRootClonable:pe,shadowRootCustomElementRegistry:pe,shadowRootDelegatesFocus:pe,shadowRootMode:null,shadowRootSerializable:pe,shape:null,size:W,sizes:null,slot:null,span:W,spellCheck:Oe,src:null,srcDoc:null,srcLang:null,srcSet:null,start:W,step:null,style:null,tabIndex:W,target:null,title:null,translate:null,type:null,typeMustMatch:pe,useMap:null,value:Oe,width:W,wrap:null,writingSuggestions:null,align:null,aLink:null,archive:Te,axis:null,background:null,bgColor:null,border:W,borderColor:null,bottomMargin:W,cellPadding:null,cellSpacing:null,char:null,charOff:null,classId:null,clear:null,code:null,codeBase:null,codeType:null,color:null,compact:pe,declare:pe,event:null,face:null,frame:null,frameBorder:null,hSpace:W,leftMargin:W,link:null,longDesc:null,lowSrc:null,marginHeight:W,marginWidth:W,noResize:pe,noHref:pe,noShade:pe,noWrap:pe,object:null,profile:null,prompt:null,rev:null,rightMargin:W,rules:null,scheme:null,scrolling:Oe,standby:null,summary:null,text:null,topMargin:W,valueType:null,version:null,vAlign:null,vLink:null,vSpace:W,allowTransparency:null,autoCorrect:null,autoSave:null,credentialless:pe,disablePictureInPicture:pe,disableRemotePlayback:pe,exportParts:pr,part:Te,prefix:null,property:null,results:W,security:null,unselectable:null},space:"html",transform:$i});var Kh=At({attributes:{accentHeight:"accent-height",alignmentBaseline:"alignment-baseline",arabicForm:"arabic-form",baselineShift:"baseline-shift",capHeight:"cap-height",className:"class",clipPath:"clip-path",clipRule:"clip-rule",colorInterpolation:"color-interpolation",colorInterpolationFilters:"color-interpolation-filters",colorProfile:"color-profile",colorRendering:"color-rendering",crossOrigin:"crossorigin",dataType:"datatype",dominantBaseline:"dominant-baseline",enableBackground:"enable-background",fillOpacity:"fill-opacity",fillRule:"fill-rule",floodColor:"flood-color",floodOpacity:"flood-opacity",fontFamily:"font-family",fontSize:"font-size",fontSizeAdjust:"font-size-adjust",fontStretch:"font-stretch",fontStyle:"font-style",fontVariant:"font-variant",fontWeight:"font-weight",glyphName:"glyph-name",glyphOrientationHorizontal:"glyph-orientation-horizontal",glyphOrientationVertical:"glyph-orientation-vertical",hrefLang:"hreflang",horizAdvX:"horiz-adv-x",horizOriginX:"horiz-origin-x",horizOriginY:"horiz-origin-y",imageRendering:"image-rendering",letterSpacing:"letter-spacing",lightingColor:"lighting-color",markerEnd:"marker-end",markerMid:"marker-mid",markerStart:"marker-start",maskType:"mask-type",navDown:"nav-down",navDownLeft:"nav-down-left",navDownRight:"nav-down-right",navLeft:"nav-left",navNext:"nav-next",navPrev:"nav-prev",navRight:"nav-right",navUp:"nav-up",navUpLeft:"nav-up-left",navUpRight:"nav-up-right",onAbort:"onabort",onActivate:"onactivate",onAfterPrint:"onafterprint",onBeforePrint:"onbeforeprint",onBegin:"onbegin",onCancel:"oncancel",onCanPlay:"oncanplay",onCanPlayThrough:"oncanplaythrough",onChange:"onchange",onClick:"onclick",onClose:"onclose",onCopy:"oncopy",onCueChange:"oncuechange",onCut:"oncut",onDblClick:"ondblclick",onDrag:"ondrag",onDragEnd:"ondragend",onDragEnter:"ondragenter",onDragExit:"ondragexit",onDragLeave:"ondragleave",onDragOver:"ondragover",onDragStart:"ondragstart",onDrop:"ondrop",onDurationChange:"ondurationchange",onEmptied:"onemptied",onEnd:"onend",onEnded:"onended",onError:"onerror",onFocus:"onfocus",onFocusIn:"onfocusin",onFocusOut:"onfocusout",onHashChange:"onhashchange",onInput:"oninput",onInvalid:"oninvalid",onKeyDown:"onkeydown",onKeyPress:"onkeypress",onKeyUp:"onkeyup",onLoad:"onload",onLoadedData:"onloadeddata",onLoadedMetadata:"onloadedmetadata",onLoadStart:"onloadstart",onMessage:"onmessage",onMouseDown:"onmousedown",onMouseEnter:"onmouseenter",onMouseLeave:"onmouseleave",onMouseMove:"onmousemove",onMouseOut:"onmouseout",onMouseOver:"onmouseover",onMouseUp:"onmouseup",onMouseWheel:"onmousewheel",onOffline:"onoffline",onOnline:"ononline",onPageHide:"onpagehide",onPageShow:"onpageshow",onPaste:"onpaste",onPause:"onpause",onPlay:"onplay",onPlaying:"onplaying",onPopState:"onpopstate",onProgress:"onprogress",onRateChange:"onratechange",onRepeat:"onrepeat",onReset:"onreset",onResize:"onresize",onScroll:"onscroll",onSeeked:"onseeked",onSeeking:"onseeking",onSelect:"onselect",onShow:"onshow",onStalled:"onstalled",onStorage:"onstorage",onSubmit:"onsubmit",onSuspend:"onsuspend",onTimeUpdate:"ontimeupdate",onToggle:"ontoggle",onUnload:"onunload",onVolumeChange:"onvolumechange",onWaiting:"onwaiting",onZoom:"onzoom",overlinePosition:"overline-position",overlineThickness:"overline-thickness",paintOrder:"paint-order",panose1:"panose-1",pointerEvents:"pointer-events",referrerPolicy:"referrerpolicy",renderingIntent:"rendering-intent",shapeRendering:"shape-rendering",stopColor:"stop-color",stopOpacity:"stop-opacity",strikethroughPosition:"strikethrough-position",strikethroughThickness:"strikethrough-thickness",strokeDashArray:"stroke-dasharray",strokeDashOffset:"stroke-dashoffset",strokeLineCap:"stroke-linecap",strokeLineJoin:"stroke-linejoin",strokeMiterLimit:"stroke-miterlimit",strokeOpacity:"stroke-opacity",strokeWidth:"stroke-width",tabIndex:"tabindex",textAnchor:"text-anchor",textDecoration:"text-decoration",textRendering:"text-rendering",transformOrigin:"transform-origin",typeOf:"typeof",underlinePosition:"underline-position",underlineThickness:"underline-thickness",unicodeBidi:"unicode-bidi",unicodeRange:"unicode-range",unitsPerEm:"units-per-em",vAlphabetic:"v-alphabetic",vHanging:"v-hanging",vIdeographic:"v-ideographic",vMathematical:"v-mathematical",vectorEffect:"vector-effect",vertAdvY:"vert-adv-y",vertOriginX:"vert-origin-x",vertOriginY:"vert-origin-y",wordSpacing:"word-spacing",writingMode:"writing-mode",xHeight:"x-height",playbackOrder:"playbackorder",timelineBegin:"timelinebegin"},properties:{about:ft,accentHeight:W,accumulate:null,additive:null,alignmentBaseline:null,alphabetic:W,amplitude:W,arabicForm:null,ascent:W,attributeName:null,attributeType:null,azimuth:W,bandwidth:null,baselineShift:null,baseFrequency:null,baseProfile:null,bbox:null,begin:null,bias:W,by:null,calcMode:null,capHeight:W,className:Te,clip:null,clipPath:null,clipPathUnits:null,clipRule:null,color:null,colorInterpolation:null,colorInterpolationFilters:null,colorProfile:null,colorRendering:null,content:null,contentScriptType:null,contentStyleType:null,crossOrigin:null,cursor:null,cx:null,cy:null,d:null,dataType:null,defaultAction:null,descent:W,diffuseConstant:W,direction:null,display:null,dur:null,divisor:W,dominantBaseline:null,download:pe,dx:null,dy:null,edgeMode:null,editable:null,elevation:W,enableBackground:null,end:null,event:null,exponent:W,externalResourcesRequired:null,fill:null,fillOpacity:W,fillRule:null,filter:null,filterRes:null,filterUnits:null,floodColor:null,floodOpacity:null,focusable:null,focusHighlight:null,fontFamily:null,fontSize:null,fontSizeAdjust:null,fontStretch:null,fontStyle:null,fontVariant:null,fontWeight:null,format:null,fr:null,from:null,fx:null,fy:null,g1:pr,g2:pr,glyphName:pr,glyphOrientationHorizontal:null,glyphOrientationVertical:null,glyphRef:null,gradientTransform:null,gradientUnits:null,handler:null,hanging:W,hatchContentUnits:null,hatchUnits:null,height:null,href:null,hrefLang:null,horizAdvX:W,horizOriginX:W,horizOriginY:W,id:null,ideographic:W,imageRendering:null,initialVisibility:null,in:null,in2:null,intercept:W,k:W,k1:W,k2:W,k3:W,k4:W,kernelMatrix:ft,kernelUnitLength:null,keyPoints:null,keySplines:null,keyTimes:null,kerning:null,lang:null,lengthAdjust:null,letterSpacing:null,lightingColor:null,limitingConeAngle:W,local:null,markerEnd:null,markerMid:null,markerStart:null,markerHeight:null,markerUnits:null,markerWidth:null,mask:null,maskContentUnits:null,maskType:null,maskUnits:null,mathematical:null,max:null,media:null,mediaCharacterEncoding:null,mediaContentEncodings:null,mediaSize:W,mediaTime:null,method:null,min:null,mode:null,name:null,navDown:null,navDownLeft:null,navDownRight:null,navLeft:null,navNext:null,navPrev:null,navRight:null,navUp:null,navUpLeft:null,navUpRight:null,numOctaves:null,observer:null,offset:null,onAbort:null,onActivate:null,onAfterPrint:null,onBeforePrint:null,onBegin:null,onCancel:null,onCanPlay:null,onCanPlayThrough:null,onChange:null,onClick:null,onClose:null,onCopy:null,onCueChange:null,onCut:null,onDblClick:null,onDrag:null,onDragEnd:null,onDragEnter:null,onDragExit:null,onDragLeave:null,onDragOver:null,onDragStart:null,onDrop:null,onDurationChange:null,onEmptied:null,onEnd:null,onEnded:null,onError:null,onFocus:null,onFocusIn:null,onFocusOut:null,onHashChange:null,onInput:null,onInvalid:null,onKeyDown:null,onKeyPress:null,onKeyUp:null,onLoad:null,onLoadedData:null,onLoadedMetadata:null,onLoadStart:null,onMessage:null,onMouseDown:null,onMouseEnter:null,onMouseLeave:null,onMouseMove:null,onMouseOut:null,onMouseOver:null,onMouseUp:null,onMouseWheel:null,onOffline:null,onOnline:null,onPageHide:null,onPageShow:null,onPaste:null,onPause:null,onPlay:null,onPlaying:null,onPopState:null,onProgress:null,onRateChange:null,onRepeat:null,onReset:null,onResize:null,onScroll:null,onSeeked:null,onSeeking:null,onSelect:null,onShow:null,onStalled:null,onStorage:null,onSubmit:null,onSuspend:null,onTimeUpdate:null,onToggle:null,onUnload:null,onVolumeChange:null,onWaiting:null,onZoom:null,opacity:null,operator:null,order:null,orient:null,orientation:null,origin:null,overflow:null,overlay:null,overlinePosition:W,overlineThickness:W,paintOrder:null,panose1:null,path:null,pathLength:W,patternContentUnits:null,patternTransform:null,patternUnits:null,phase:null,ping:Te,pitch:null,playbackOrder:null,pointerEvents:null,points:null,pointsAtX:W,pointsAtY:W,pointsAtZ:W,preserveAlpha:null,preserveAspectRatio:null,primitiveUnits:null,propagate:null,property:ft,r:null,radius:null,referrerPolicy:null,refX:null,refY:null,rel:ft,rev:ft,renderingIntent:null,repeatCount:null,repeatDur:null,requiredExtensions:ft,requiredFeatures:ft,requiredFonts:ft,requiredFormats:ft,resource:null,restart:null,result:null,rotate:null,rx:null,ry:null,scale:null,seed:null,shapeRendering:null,side:null,slope:null,snapshotTime:null,specularConstant:W,specularExponent:W,spreadMethod:null,spacing:null,startOffset:null,stdDeviation:null,stemh:null,stemv:null,stitchTiles:null,stopColor:null,stopOpacity:null,strikethroughPosition:W,strikethroughThickness:W,string:null,stroke:null,strokeDashArray:ft,strokeDashOffset:null,strokeLineCap:null,strokeLineJoin:null,strokeMiterLimit:W,strokeOpacity:W,strokeWidth:null,style:null,surfaceScale:W,syncBehavior:null,syncBehaviorDefault:null,syncMaster:null,syncTolerance:null,syncToleranceDefault:null,systemLanguage:ft,tabIndex:W,tableValues:null,target:null,targetX:W,targetY:W,textAnchor:null,textDecoration:null,textRendering:null,textLength:null,timelineBegin:null,title:null,transformBehavior:null,type:null,typeOf:ft,to:null,transform:null,transformOrigin:null,u1:null,u2:null,underlinePosition:W,underlineThickness:W,unicode:null,unicodeBidi:null,unicodeRange:null,unitsPerEm:W,values:null,vAlphabetic:W,vMathematical:W,vectorEffect:null,vHanging:W,vIdeographic:W,version:null,vertAdvY:W,vertOriginX:W,vertOriginY:W,viewBox:null,viewTarget:null,visibility:null,width:null,widths:null,wordSpacing:null,writingMode:null,x:null,x1:null,x2:null,xChannelSelector:null,xHeight:W,y:null,y1:null,y2:null,yChannelSelector:null,z:null,zoomAndPan:null},space:"svg",transform:Qi});var ic=At({properties:{xLinkActuate:null,xLinkArcRole:null,xLinkHref:null,xLinkRole:null,xLinkShow:null,xLinkTitle:null,xLinkType:null},space:"xlink",transform(e,t){return"xlink:"+t.slice(5).toLowerCase()}});var oc=At({attributes:{xmlnsxlink:"xmlns:xlink"},properties:{xmlnsXLink:null,xmlns:null},space:"xmlns",transform:$i});var lc=At({properties:{xmlBase:null,xmlLang:null,xmlSpace:null},space:"xml",transform(e,t){return"xml:"+t.slice(3).toLowerCase()}});var O3=/[A-Z]/g,Zh=/-[a-z]/g,R3=/^data[-\w.:]+$/i;function dr(e,t){let r=ur(t),n=t,a=je;if(r in e.normal)return e.property[e.normal[r]];if(r.length>4&&r.slice(0,4)==="data"&&R3.test(t)){if(t.charAt(4)==="-"){let i=t.slice(5).replace(Zh,P3);n="data"+i.charAt(0).toUpperCase()+i.slice(1)}else{let i=t.slice(4);if(!Zh.test(i)){let o=i.replace(O3,z3);o.charAt(0)!=="-"&&(o="-"+o),t="data"+o}}a=$r}return new a(n,t)}function z3(e){return"-"+e.toLowerCase()}function P3(e){return e.charAt(1).toUpperCase()}var hr=rc([ac,$h,ic,oc,lc],"html"),Ct=rc([ac,Kh,ic,oc,lc],"svg");function sc(e){let t=[],r=String(e||""),n=r.indexOf(","),a=0,i=!1;for(;!i;){n===-1&&(n=r.length,i=!0);let o=r.slice(a,n).trim();(o||!i)&&t.push(o),a=n+1,n=r.indexOf(",",a)}return t}function Ki(e,t){let r=t||{};return(e[e.length-1]===""?[...e,""]:e).join((r.padRight?" ":"")+","+(r.padLeft===!1?"":" ")).trim()}var Jh=/[#.]/g;function cc(e,t){let r=e||"",n={},a=0,i,o;for(;a<r.length;){Jh.lastIndex=a;let l=Jh.exec(r),s=r.slice(a,l?l.index:r.length);s&&(i?i==="#"?n.id=s:Array.isArray(n.className)?n.className.push(s):n.className=[s]:o=s,a+=s.length),l&&(i=l[0],a++)}return{type:"element",tagName:o||t||"div",properties:n,children:[]}}function uc(e){let t=String(e||"").trim();return t?t.split(/[ \t\n\r\f]+/g):[]}function Zi(e){return e.join(" ").trim()}function dc(e,t,r){let n=r?U3(r):void 0;function a(i,o,...l){let s;if(i==null){s={type:"root",children:[]};let u=o;l.unshift(u)}else{s=cc(i,t);let u=s.tagName.toLowerCase(),p=n?n.get(u):void 0;if(s.tagName=p||u,B3(o))l.unshift(o);else for(let[h,m]of Object.entries(o))F3(e,s.properties,h,m)}for(let u of l)pc(s.children,u);return s.type==="element"&&s.tagName==="template"&&(s.content={type:"root",children:s.children},s.children=[]),s}return a}function B3(e){if(e===null||typeof e!="object"||Array.isArray(e))return!0;if(typeof e.type!="string")return!1;let t=e,r=Object.keys(e);for(let n of r){let a=t[n];if(a&&typeof a=="object"){if(!Array.isArray(a))return!0;let i=a;for(let o of i)if(typeof o!="number"&&typeof o!="string")return!0}}return!!("children"in e&&Array.isArray(e.children))}function F3(e,t,r,n){let a=dr(e,r),i;if(n!=null){if(typeof n=="number"){if(Number.isNaN(n))return;i=n}else typeof n=="boolean"?i=n:typeof n=="string"?a.spaceSeparated?i=uc(n):a.commaSeparated?i=sc(n):a.commaOrSpaceSeparated?i=uc(sc(n).join(" ")):i=e1(a,a.property,n):Array.isArray(n)?i=[...n]:i=a.property==="style"?H3(n):String(n);if(Array.isArray(i)){let o=[];for(let l of i)o.push(e1(a,a.property,l));i=o}a.property==="className"&&Array.isArray(t.className)&&(i=t.className.concat(i)),t[a.property]=i}}function pc(e,t){if(t!=null)if(typeof t=="number"||typeof t=="string")e.push({type:"text",value:String(t)});else if(Array.isArray(t))for(let r of t)pc(e,r);else if(typeof t=="object"&&"type"in t)t.type==="root"?pc(e,t.children):e.push(t);else throw new Error("Expected node, nodes, or string, got `"+t+"`")}function e1(e,t,r){if(typeof r=="string"){if(e.number&&r&&!Number.isNaN(Number(r)))return Number(r);if((e.boolean||e.overloadedBoolean)&&(r===""||ur(r)===ur(t)))return!0}return r}function H3(e){let t=[];for(let[r,n]of Object.entries(e))t.push([r,n].join(": "));return t.join("; ")}function U3(e){let t=new Map;for(let r of e)t.set(r.toLowerCase(),r);return t}var t1=["altGlyph","altGlyphDef","altGlyphItem","animateColor","animateMotion","animateTransform","clipPath","feBlend","feColorMatrix","feComponentTransfer","feComposite","feConvolveMatrix","feDiffuseLighting","feDisplacementMap","feDistantLight","feDropShadow","feFlood","feFuncA","feFuncB","feFuncG","feFuncR","feGaussianBlur","feImage","feMerge","feMergeNode","feMorphology","feOffset","fePointLight","feSpecularLighting","feSpotLight","feTile","feTurbulence","foreignObject","glyphRef","linearGradient","radialGradient","solidColor","textArea","textPath"];var sa=dc(hr,"div"),ca=dc(Ct,"g",t1);function hc(e){let t=String(e),r=[];return{toOffset:a,toPoint:n};function n(i){if(typeof i=="number"&&i>-1&&i<=t.length){let o=0;for(;;){let l=r[o];if(l===void 0){let s=r1(t,r[o-1]);l=s===-1?t.length+1:s+1,r[o]=l}if(l>i)return{line:o+1,column:i-(o>0?r[o-1]:0)+1,offset:i};o++}}}function a(i){if(i&&typeof i.line=="number"&&typeof i.column=="number"&&!Number.isNaN(i.line)&&!Number.isNaN(i.column)){for(;r.length<i.line;){let l=r[r.length-1],s=r1(t,l),u=s===-1?t.length+1:s+1;if(l===u)break;r.push(u)}let o=(i.line>1?r[i.line-2]:0)+i.column-1;if(o<r[i.line-1])return o}}}function r1(e,t){let r=e.indexOf("\r",t),n=e.indexOf(`
`,t);return n===-1?r:r===-1||r+1===n?n:r<n?r:n}var mt={html:"http://www.w3.org/1999/xhtml",mathml:"http://www.w3.org/1998/Math/MathML",svg:"http://www.w3.org/2000/svg",xlink:"http://www.w3.org/1999/xlink",xml:"http://www.w3.org/XML/1998/namespace",xmlns:"http://www.w3.org/2000/xmlns/"};var a1={}.hasOwnProperty,q3=Object.prototype;function fc(e,t){let r=t||{};return mc({file:r.file||void 0,location:!1,schema:r.space==="svg"?Ct:hr,verbose:r.verbose||!1},e)}function mc(e,t){let r;switch(t.nodeName){case"#comment":{let n=t;return r={type:"comment",value:n.data},Ji(e,n,r),r}case"#document":case"#document-fragment":{let n=t,a="mode"in n?n.mode==="quirks"||n.mode==="limited-quirks":!1;if(r={type:"root",children:i1(e,t.childNodes),data:{quirksMode:a}},e.file&&e.location){let i=String(e.file),o=hc(i),l=o.toPoint(0),s=o.toPoint(i.length);r.position={start:l,end:s}}return r}case"#documentType":{let n=t;return r={type:"doctype"},Ji(e,n,r),r}case"#text":{let n=t;return r={type:"text",value:n.value},Ji(e,n,r),r}default:return r=W3(e,t),r}}function i1(e,t){let r=-1,n=[];for(;++r<t.length;){let a=mc(e,t[r]);n.push(a)}return n}function W3(e,t){let r=e.schema;e.schema=t.namespaceURI===mt.svg?Ct:hr;let n=-1,a={};for(;++n<t.attrs.length;){let l=t.attrs[n],s=(l.prefix?l.prefix+":":"")+l.name;a1.call(q3,s)||(a[s]=l.value)}let o=(e.schema.space==="svg"?ca:sa)(t.tagName,a,i1(e,t.childNodes));if(Ji(e,t,o),o.tagName==="template"){let l=t,s=l.sourceCodeLocation,u=s&&s.startTag&&Sn(s.startTag),p=s&&s.endTag&&Sn(s.endTag),h=mc(e,l.content);u&&p&&e.file&&(h.position={start:u.end,end:p.start}),o.content=h}return e.schema=r,o}function Ji(e,t,r){if("sourceCodeLocation"in t&&t.sourceCodeLocation&&e.file){let n=Y3(e,r,t.sourceCodeLocation);n&&(e.location=!0,r.position=n)}}function Y3(e,t,r){let n=Sn(r);if(t.type==="element"){let a=t.children[t.children.length-1];if(n&&!r.endTag&&a&&a.position&&a.position.end&&(n.end=Object.assign({},a.position.end)),e.verbose){let i={},o;if(r.attrs)for(o in r.attrs)a1.call(r.attrs,o)&&(i[dr(e.schema,o).property]=Sn(r.attrs[o]));r.startTag;let l=Sn(r.startTag),s=r.endTag?Sn(r.endTag):void 0,u={opening:l};s&&(u.closing=s),u.properties=i,t.data={position:u}}}return n}function Sn(e){let t=n1({line:e.startLine,column:e.startCol,offset:e.startOffset}),r=n1({line:e.endLine,column:e.endCol,offset:e.endOffset});return t||r?{start:t,end:r}:void 0}function n1(e){return e.line&&e.column?e:void 0}var V3={},G3={}.hasOwnProperty,o1=dn("type",{handlers:{root:j3,element:Z3,text:$3,comment:K3,doctype:Q3}});function gc(e,t){let n=(t||V3).space;return o1(e,n==="svg"?Ct:hr)}function j3(e,t){let r={nodeName:"#document",mode:(e.data||{}).quirksMode?"quirks":"no-quirks",childNodes:[]};return r.childNodes=xc(e.children,r,t),An(e,r),r}function X3(e,t){let r={nodeName:"#document-fragment",childNodes:[]};return r.childNodes=xc(e.children,r,t),An(e,r),r}function Q3(e){let t={nodeName:"#documentType",name:"html",publicId:"",systemId:"",parentNode:null};return An(e,t),t}function $3(e){let t={nodeName:"#text",value:e.value,parentNode:null};return An(e,t),t}function K3(e){let t={nodeName:"#comment",data:e.value,parentNode:null};return An(e,t),t}function Z3(e,t){let r=t,n=r;e.type==="element"&&e.tagName.toLowerCase()==="svg"&&r.space==="html"&&(n=Ct);let a=[],i;if(e.properties){for(i in e.properties)if(i!=="children"&&G3.call(e.properties,i)){let s=J3(n,i,e.properties[i]);s&&a.push(s)}}let o=n.space;let l={nodeName:e.tagName,tagName:e.tagName,attrs:a,namespaceURI:mt[o],childNodes:[],parentNode:null};return l.childNodes=xc(e.children,l,n),An(e,l),e.tagName==="template"&&e.content&&(l.content=X3(e.content,n)),l}function J3(e,t,r){let n=dr(e,t);if(r===!1||r===null||r===void 0||typeof r=="number"&&Number.isNaN(r)||!r&&n.boolean)return;Array.isArray(r)&&(r=n.commaSeparated?Ki(r):Zi(r));let a={name:n.attribute,value:r===!0?"":String(r)};if(n.space&&n.space!=="html"&&n.space!=="svg"){let i=a.name.indexOf(":");i<0?a.prefix="":(a.name=a.name.slice(i+1),a.prefix=n.attribute.slice(0,i)),a.namespace=mt[n.space]}return a}function xc(e,t,r){let n=-1,a=[];if(e)for(;++n<e.length;){let i=o1(e[n],r);i.parentNode=t,a.push(i)}return a}function An(e,t){let r=e.position;r&&r.start&&r.end&&(r.start.offset,r.end.offset,t.sourceCodeLocation={startLine:r.start.line,startCol:r.start.column,startOffset:r.start.offset,endLine:r.end.line,endCol:r.end.column,endOffset:r.end.offset})}var eo=["area","base","basefont","bgsound","br","col","command","embed","frame","hr","image","img","input","keygen","link","meta","param","source","track","wbr"];var eb=new Set([65534,65535,131070,131071,196606,196607,262142,262143,327678,327679,393214,393215,458750,458751,524286,524287,589822,589823,655358,655359,720894,720895,786430,786431,851966,851967,917502,917503,983038,983039,1048574,1048575,1114110,1114111]),ve="\uFFFD",w;(function(e){e[e.EOF=-1]="EOF",e[e.NULL=0]="NULL",e[e.TABULATION=9]="TABULATION",e[e.CARRIAGE_RETURN=13]="CARRIAGE_RETURN",e[e.LINE_FEED=10]="LINE_FEED",e[e.FORM_FEED=12]="FORM_FEED",e[e.SPACE=32]="SPACE",e[e.EXCLAMATION_MARK=33]="EXCLAMATION_MARK",e[e.QUOTATION_MARK=34]="QUOTATION_MARK",e[e.AMPERSAND=38]="AMPERSAND",e[e.APOSTROPHE=39]="APOSTROPHE",e[e.HYPHEN_MINUS=45]="HYPHEN_MINUS",e[e.SOLIDUS=47]="SOLIDUS",e[e.DIGIT_0=48]="DIGIT_0",e[e.DIGIT_9=57]="DIGIT_9",e[e.SEMICOLON=59]="SEMICOLON",e[e.LESS_THAN_SIGN=60]="LESS_THAN_SIGN",e[e.EQUALS_SIGN=61]="EQUALS_SIGN",e[e.GREATER_THAN_SIGN=62]="GREATER_THAN_SIGN",e[e.QUESTION_MARK=63]="QUESTION_MARK",e[e.LATIN_CAPITAL_A=65]="LATIN_CAPITAL_A",e[e.LATIN_CAPITAL_Z=90]="LATIN_CAPITAL_Z",e[e.RIGHT_SQUARE_BRACKET=93]="RIGHT_SQUARE_BRACKET",e[e.GRAVE_ACCENT=96]="GRAVE_ACCENT",e[e.LATIN_SMALL_A=97]="LATIN_SMALL_A",e[e.LATIN_SMALL_Z=122]="LATIN_SMALL_Z"})(w||(w={}));var ut={DASH_DASH:"--",CDATA_START:"[CDATA[",DOCTYPE:"doctype",SCRIPT:"script",PUBLIC:"public",SYSTEM:"system"};function to(e){return e>=55296&&e<=57343}function l1(e){return e>=56320&&e<=57343}function s1(e,t){return(e-55296)*1024+9216+t}function ro(e){return e!==32&&e!==10&&e!==13&&e!==9&&e!==12&&e>=1&&e<=31||e>=127&&e<=159}function no(e){return e>=64976&&e<=65007||eb.has(e)}var R;(function(e){e.controlCharacterInInputStream="control-character-in-input-stream",e.noncharacterInInputStream="noncharacter-in-input-stream",e.surrogateInInputStream="surrogate-in-input-stream",e.nonVoidHtmlElementStartTagWithTrailingSolidus="non-void-html-element-start-tag-with-trailing-solidus",e.endTagWithAttributes="end-tag-with-attributes",e.endTagWithTrailingSolidus="end-tag-with-trailing-solidus",e.unexpectedSolidusInTag="unexpected-solidus-in-tag",e.unexpectedNullCharacter="unexpected-null-character",e.unexpectedQuestionMarkInsteadOfTagName="unexpected-question-mark-instead-of-tag-name",e.invalidFirstCharacterOfTagName="invalid-first-character-of-tag-name",e.unexpectedEqualsSignBeforeAttributeName="unexpected-equals-sign-before-attribute-name",e.missingEndTagName="missing-end-tag-name",e.unexpectedCharacterInAttributeName="unexpected-character-in-attribute-name",e.unknownNamedCharacterReference="unknown-named-character-reference",e.missingSemicolonAfterCharacterReference="missing-semicolon-after-character-reference",e.unexpectedCharacterAfterDoctypeSystemIdentifier="unexpected-character-after-doctype-system-identifier",e.unexpectedCharacterInUnquotedAttributeValue="unexpected-character-in-unquoted-attribute-value",e.eofBeforeTagName="eof-before-tag-name",e.eofInTag="eof-in-tag",e.missingAttributeValue="missing-attribute-value",e.missingWhitespaceBetweenAttributes="missing-whitespace-between-attributes",e.missingWhitespaceAfterDoctypePublicKeyword="missing-whitespace-after-doctype-public-keyword",e.missingWhitespaceBetweenDoctypePublicAndSystemIdentifiers="missing-whitespace-between-doctype-public-and-system-identifiers",e.missingWhitespaceAfterDoctypeSystemKeyword="missing-whitespace-after-doctype-system-keyword",e.missingQuoteBeforeDoctypePublicIdentifier="missing-quote-before-doctype-public-identifier",e.missingQuoteBeforeDoctypeSystemIdentifier="missing-quote-before-doctype-system-identifier",e.missingDoctypePublicIdentifier="missing-doctype-public-identifier",e.missingDoctypeSystemIdentifier="missing-doctype-system-identifier",e.abruptDoctypePublicIdentifier="abrupt-doctype-public-identifier",e.abruptDoctypeSystemIdentifier="abrupt-doctype-system-identifier",e.cdataInHtmlContent="cdata-in-html-content",e.incorrectlyOpenedComment="incorrectly-opened-comment",e.eofInScriptHtmlCommentLikeText="eof-in-script-html-comment-like-text",e.eofInDoctype="eof-in-doctype",e.nestedComment="nested-comment",e.abruptClosingOfEmptyComment="abrupt-closing-of-empty-comment",e.eofInComment="eof-in-comment",e.incorrectlyClosedComment="incorrectly-closed-comment",e.eofInCdata="eof-in-cdata",e.absenceOfDigitsInNumericCharacterReference="absence-of-digits-in-numeric-character-reference",e.nullCharacterReference="null-character-reference",e.surrogateCharacterReference="surrogate-character-reference",e.characterReferenceOutsideUnicodeRange="character-reference-outside-unicode-range",e.controlCharacterReference="control-character-reference",e.noncharacterCharacterReference="noncharacter-character-reference",e.missingWhitespaceBeforeDoctypeName="missing-whitespace-before-doctype-name",e.missingDoctypeName="missing-doctype-name",e.invalidCharacterSequenceAfterDoctypeName="invalid-character-sequence-after-doctype-name",e.duplicateAttribute="duplicate-attribute",e.nonConformingDoctype="non-conforming-doctype",e.missingDoctype="missing-doctype",e.misplacedDoctype="misplaced-doctype",e.endTagWithoutMatchingOpenElement="end-tag-without-matching-open-element",e.closingOfElementWithOpenChildElements="closing-of-element-with-open-child-elements",e.disallowedContentInNoscriptInHead="disallowed-content-in-noscript-in-head",e.openElementsLeftAfterEof="open-elements-left-after-eof",e.abandonedHeadElementChild="abandoned-head-element-child",e.misplacedStartTagForHeadElement="misplaced-start-tag-for-head-element",e.nestedNoscriptInHead="nested-noscript-in-head",e.eofInElementThatCanContainOnlyText="eof-in-element-that-can-contain-only-text"})(R||(R={}));var rb=1<<16,ao=class{constructor(t){this.handler=t,this.html="",this.pos=-1,this.lastGapPos=-2,this.gapStack=[],this.skipNextNewLine=!1,this.lastChunkWritten=!1,this.endOfChunkHit=!1,this.bufferWaterline=rb,this.isEol=!1,this.lineStartPos=0,this.droppedBufferSize=0,this.line=1,this.lastErrOffset=-1}get col(){return this.pos-this.lineStartPos+Number(this.lastGapPos!==this.pos)}get offset(){return this.droppedBufferSize+this.pos}getError(t,r){let{line:n,col:a,offset:i}=this,o=a+r,l=i+r;return{code:t,startLine:n,endLine:n,startCol:o,endCol:o,startOffset:l,endOffset:l}}_err(t){this.handler.onParseError&&this.lastErrOffset!==this.offset&&(this.lastErrOffset=this.offset,this.handler.onParseError(this.getError(t,0)))}_addGap(){this.gapStack.push(this.lastGapPos),this.lastGapPos=this.pos}_processSurrogate(t){if(this.pos!==this.html.length-1){let r=this.html.charCodeAt(this.pos+1);if(l1(r))return this.pos++,this._addGap(),s1(t,r)}else if(!this.lastChunkWritten)return this.endOfChunkHit=!0,w.EOF;return this._err(R.surrogateInInputStream),t}willDropParsedChunk(){return this.pos>this.bufferWaterline}dropParsedChunk(){this.willDropParsedChunk()&&(this.html=this.html.substring(this.pos),this.lineStartPos-=this.pos,this.droppedBufferSize+=this.pos,this.pos=0,this.lastGapPos=-2,this.gapStack.length=0)}write(t,r){this.html.length>0?this.html+=t:this.html=t,this.endOfChunkHit=!1,this.lastChunkWritten=r}insertHtmlAtCurrentPos(t){this.html=this.html.substring(0,this.pos+1)+t+this.html.substring(this.pos+1),this.endOfChunkHit=!1}startsWith(t,r){if(this.pos+t.length>this.html.length)return this.endOfChunkHit=!this.lastChunkWritten,!1;if(r)return this.html.startsWith(t,this.pos);for(let n=0;n<t.length;n++)if((this.html.charCodeAt(this.pos+n)|32)!==t.charCodeAt(n))return!1;return!0}peek(t){let r=this.pos+t;if(r>=this.html.length)return this.endOfChunkHit=!this.lastChunkWritten,w.EOF;let n=this.html.charCodeAt(r);return n===w.CARRIAGE_RETURN?w.LINE_FEED:n}advance(){if(this.pos++,this.isEol&&(this.isEol=!1,this.line++,this.lineStartPos=this.pos),this.pos>=this.html.length)return this.endOfChunkHit=!this.lastChunkWritten,w.EOF;let t=this.html.charCodeAt(this.pos);return t===w.CARRIAGE_RETURN?(this.isEol=!0,this.skipNextNewLine=!0,w.LINE_FEED):t===w.LINE_FEED&&(this.isEol=!0,this.skipNextNewLine)?(this.line--,this.skipNextNewLine=!1,this._addGap(),this.advance()):(this.skipNextNewLine=!1,to(t)&&(t=this._processSurrogate(t)),this.handler.onParseError===null||t>31&&t<127||t===w.LINE_FEED||t===w.CARRIAGE_RETURN||t>159&&t<64976||this._checkForProblematicCharacters(t),t)}_checkForProblematicCharacters(t){ro(t)?this._err(R.controlCharacterInInputStream):no(t)&&this._err(R.noncharacterInInputStream)}retreat(t){for(this.pos-=t;this.pos<this.lastGapPos;)this.lastGapPos=this.gapStack.pop(),this.pos--;this.isEol=!1}};var fr={};an(fr,{TokenType:()=>xe,getTokenAttr:()=>ua});var xe;(function(e){e[e.CHARACTER=0]="CHARACTER",e[e.NULL_CHARACTER=1]="NULL_CHARACTER",e[e.WHITESPACE_CHARACTER=2]="WHITESPACE_CHARACTER",e[e.START_TAG=3]="START_TAG",e[e.END_TAG=4]="END_TAG",e[e.COMMENT=5]="COMMENT",e[e.DOCTYPE=6]="DOCTYPE",e[e.EOF=7]="EOF",e[e.HIBERNATION=8]="HIBERNATION"})(xe||(xe={}));function ua(e,t){for(let r=e.attrs.length-1;r>=0;r--)if(e.attrs[r].name===t)return e.attrs[r].value;return null}var io=new Uint16Array('\u1D41<\xD5\u0131\u028A\u049D\u057B\u05D0\u0675\u06DE\u07A2\u07D6\u080F\u0A4A\u0A91\u0DA1\u0E6D\u0F09\u0F26\u10CA\u1228\u12E1\u1415\u149D\u14C3\u14DF\u1525\0\0\0\0\0\0\u156B\u16CD\u198D\u1C12\u1DDD\u1F7E\u2060\u21B0\u228D\u23C0\u23FB\u2442\u2824\u2912\u2D08\u2E48\u2FCE\u3016\u32BA\u3639\u37AC\u38FE\u3A28\u3A71\u3AE0\u3B2E\u0800EMabcfglmnoprstu\\bfms\x7F\x84\x8B\x90\x95\x98\xA6\xB3\xB9\xC8\xCFlig\u803B\xC6\u40C6P\u803B&\u4026cute\u803B\xC1\u40C1reve;\u4102\u0100iyx}rc\u803B\xC2\u40C2;\u4410r;\uC000\u{1D504}rave\u803B\xC0\u40C0pha;\u4391acr;\u4100d;\u6A53\u0100gp\x9D\xA1on;\u4104f;\uC000\u{1D538}plyFunction;\u6061ing\u803B\xC5\u40C5\u0100cs\xBE\xC3r;\uC000\u{1D49C}ign;\u6254ilde\u803B\xC3\u40C3ml\u803B\xC4\u40C4\u0400aceforsu\xE5\xFB\xFE\u0117\u011C\u0122\u0127\u012A\u0100cr\xEA\xF2kslash;\u6216\u0176\xF6\xF8;\u6AE7ed;\u6306y;\u4411\u0180crt\u0105\u010B\u0114ause;\u6235noullis;\u612Ca;\u4392r;\uC000\u{1D505}pf;\uC000\u{1D539}eve;\u42D8c\xF2\u0113mpeq;\u624E\u0700HOacdefhilorsu\u014D\u0151\u0156\u0180\u019E\u01A2\u01B5\u01B7\u01BA\u01DC\u0215\u0273\u0278\u027Ecy;\u4427PY\u803B\xA9\u40A9\u0180cpy\u015D\u0162\u017Aute;\u4106\u0100;i\u0167\u0168\u62D2talDifferentialD;\u6145leys;\u612D\u0200aeio\u0189\u018E\u0194\u0198ron;\u410Cdil\u803B\xC7\u40C7rc;\u4108nint;\u6230ot;\u410A\u0100dn\u01A7\u01ADilla;\u40B8terDot;\u40B7\xF2\u017Fi;\u43A7rcle\u0200DMPT\u01C7\u01CB\u01D1\u01D6ot;\u6299inus;\u6296lus;\u6295imes;\u6297o\u0100cs\u01E2\u01F8kwiseContourIntegral;\u6232eCurly\u0100DQ\u0203\u020FoubleQuote;\u601Duote;\u6019\u0200lnpu\u021E\u0228\u0247\u0255on\u0100;e\u0225\u0226\u6237;\u6A74\u0180git\u022F\u0236\u023Aruent;\u6261nt;\u622FourIntegral;\u622E\u0100fr\u024C\u024E;\u6102oduct;\u6210nterClockwiseContourIntegral;\u6233oss;\u6A2Fcr;\uC000\u{1D49E}p\u0100;C\u0284\u0285\u62D3ap;\u624D\u0580DJSZacefios\u02A0\u02AC\u02B0\u02B4\u02B8\u02CB\u02D7\u02E1\u02E6\u0333\u048D\u0100;o\u0179\u02A5trahd;\u6911cy;\u4402cy;\u4405cy;\u440F\u0180grs\u02BF\u02C4\u02C7ger;\u6021r;\u61A1hv;\u6AE4\u0100ay\u02D0\u02D5ron;\u410E;\u4414l\u0100;t\u02DD\u02DE\u6207a;\u4394r;\uC000\u{1D507}\u0100af\u02EB\u0327\u0100cm\u02F0\u0322ritical\u0200ADGT\u0300\u0306\u0316\u031Ccute;\u40B4o\u0174\u030B\u030D;\u42D9bleAcute;\u42DDrave;\u4060ilde;\u42DCond;\u62C4ferentialD;\u6146\u0470\u033D\0\0\0\u0342\u0354\0\u0405f;\uC000\u{1D53B}\u0180;DE\u0348\u0349\u034D\u40A8ot;\u60DCqual;\u6250ble\u0300CDLRUV\u0363\u0372\u0382\u03CF\u03E2\u03F8ontourIntegra\xEC\u0239o\u0274\u0379\0\0\u037B\xBB\u0349nArrow;\u61D3\u0100eo\u0387\u03A4ft\u0180ART\u0390\u0396\u03A1rrow;\u61D0ightArrow;\u61D4e\xE5\u02CAng\u0100LR\u03AB\u03C4eft\u0100AR\u03B3\u03B9rrow;\u67F8ightArrow;\u67FAightArrow;\u67F9ight\u0100AT\u03D8\u03DErrow;\u61D2ee;\u62A8p\u0241\u03E9\0\0\u03EFrrow;\u61D1ownArrow;\u61D5erticalBar;\u6225n\u0300ABLRTa\u0412\u042A\u0430\u045E\u047F\u037Crrow\u0180;BU\u041D\u041E\u0422\u6193ar;\u6913pArrow;\u61F5reve;\u4311eft\u02D2\u043A\0\u0446\0\u0450ightVector;\u6950eeVector;\u695Eector\u0100;B\u0459\u045A\u61BDar;\u6956ight\u01D4\u0467\0\u0471eeVector;\u695Fector\u0100;B\u047A\u047B\u61C1ar;\u6957ee\u0100;A\u0486\u0487\u62A4rrow;\u61A7\u0100ct\u0492\u0497r;\uC000\u{1D49F}rok;\u4110\u0800NTacdfglmopqstux\u04BD\u04C0\u04C4\u04CB\u04DE\u04E2\u04E7\u04EE\u04F5\u0521\u052F\u0536\u0552\u055D\u0560\u0565G;\u414AH\u803B\xD0\u40D0cute\u803B\xC9\u40C9\u0180aiy\u04D2\u04D7\u04DCron;\u411Arc\u803B\xCA\u40CA;\u442Dot;\u4116r;\uC000\u{1D508}rave\u803B\xC8\u40C8ement;\u6208\u0100ap\u04FA\u04FEcr;\u4112ty\u0253\u0506\0\0\u0512mallSquare;\u65FBerySmallSquare;\u65AB\u0100gp\u0526\u052Aon;\u4118f;\uC000\u{1D53C}silon;\u4395u\u0100ai\u053C\u0549l\u0100;T\u0542\u0543\u6A75ilde;\u6242librium;\u61CC\u0100ci\u0557\u055Ar;\u6130m;\u6A73a;\u4397ml\u803B\xCB\u40CB\u0100ip\u056A\u056Fsts;\u6203onentialE;\u6147\u0280cfios\u0585\u0588\u058D\u05B2\u05CCy;\u4424r;\uC000\u{1D509}lled\u0253\u0597\0\0\u05A3mallSquare;\u65FCerySmallSquare;\u65AA\u0370\u05BA\0\u05BF\0\0\u05C4f;\uC000\u{1D53D}All;\u6200riertrf;\u6131c\xF2\u05CB\u0600JTabcdfgorst\u05E8\u05EC\u05EF\u05FA\u0600\u0612\u0616\u061B\u061D\u0623\u066C\u0672cy;\u4403\u803B>\u403Emma\u0100;d\u05F7\u05F8\u4393;\u43DCreve;\u411E\u0180eiy\u0607\u060C\u0610dil;\u4122rc;\u411C;\u4413ot;\u4120r;\uC000\u{1D50A};\u62D9pf;\uC000\u{1D53E}eater\u0300EFGLST\u0635\u0644\u064E\u0656\u065B\u0666qual\u0100;L\u063E\u063F\u6265ess;\u62DBullEqual;\u6267reater;\u6AA2ess;\u6277lantEqual;\u6A7Eilde;\u6273cr;\uC000\u{1D4A2};\u626B\u0400Aacfiosu\u0685\u068B\u0696\u069B\u069E\u06AA\u06BE\u06CARDcy;\u442A\u0100ct\u0690\u0694ek;\u42C7;\u405Eirc;\u4124r;\u610ClbertSpace;\u610B\u01F0\u06AF\0\u06B2f;\u610DizontalLine;\u6500\u0100ct\u06C3\u06C5\xF2\u06A9rok;\u4126mp\u0144\u06D0\u06D8ownHum\xF0\u012Fqual;\u624F\u0700EJOacdfgmnostu\u06FA\u06FE\u0703\u0707\u070E\u071A\u071E\u0721\u0728\u0744\u0778\u078B\u078F\u0795cy;\u4415lig;\u4132cy;\u4401cute\u803B\xCD\u40CD\u0100iy\u0713\u0718rc\u803B\xCE\u40CE;\u4418ot;\u4130r;\u6111rave\u803B\xCC\u40CC\u0180;ap\u0720\u072F\u073F\u0100cg\u0734\u0737r;\u412AinaryI;\u6148lie\xF3\u03DD\u01F4\u0749\0\u0762\u0100;e\u074D\u074E\u622C\u0100gr\u0753\u0758ral;\u622Bsection;\u62C2isible\u0100CT\u076C\u0772omma;\u6063imes;\u6062\u0180gpt\u077F\u0783\u0788on;\u412Ef;\uC000\u{1D540}a;\u4399cr;\u6110ilde;\u4128\u01EB\u079A\0\u079Ecy;\u4406l\u803B\xCF\u40CF\u0280cfosu\u07AC\u07B7\u07BC\u07C2\u07D0\u0100iy\u07B1\u07B5rc;\u4134;\u4419r;\uC000\u{1D50D}pf;\uC000\u{1D541}\u01E3\u07C7\0\u07CCr;\uC000\u{1D4A5}rcy;\u4408kcy;\u4404\u0380HJacfos\u07E4\u07E8\u07EC\u07F1\u07FD\u0802\u0808cy;\u4425cy;\u440Cppa;\u439A\u0100ey\u07F6\u07FBdil;\u4136;\u441Ar;\uC000\u{1D50E}pf;\uC000\u{1D542}cr;\uC000\u{1D4A6}\u0580JTaceflmost\u0825\u0829\u082C\u0850\u0863\u09B3\u09B8\u09C7\u09CD\u0A37\u0A47cy;\u4409\u803B<\u403C\u0280cmnpr\u0837\u083C\u0841\u0844\u084Dute;\u4139bda;\u439Bg;\u67EAlacetrf;\u6112r;\u619E\u0180aey\u0857\u085C\u0861ron;\u413Ddil;\u413B;\u441B\u0100fs\u0868\u0970t\u0500ACDFRTUVar\u087E\u08A9\u08B1\u08E0\u08E6\u08FC\u092F\u095B\u0390\u096A\u0100nr\u0883\u088FgleBracket;\u67E8row\u0180;BR\u0899\u089A\u089E\u6190ar;\u61E4ightArrow;\u61C6eiling;\u6308o\u01F5\u08B7\0\u08C3bleBracket;\u67E6n\u01D4\u08C8\0\u08D2eeVector;\u6961ector\u0100;B\u08DB\u08DC\u61C3ar;\u6959loor;\u630Aight\u0100AV\u08EF\u08F5rrow;\u6194ector;\u694E\u0100er\u0901\u0917e\u0180;AV\u0909\u090A\u0910\u62A3rrow;\u61A4ector;\u695Aiangle\u0180;BE\u0924\u0925\u0929\u62B2ar;\u69CFqual;\u62B4p\u0180DTV\u0937\u0942\u094CownVector;\u6951eeVector;\u6960ector\u0100;B\u0956\u0957\u61BFar;\u6958ector\u0100;B\u0965\u0966\u61BCar;\u6952ight\xE1\u039Cs\u0300EFGLST\u097E\u098B\u0995\u099D\u09A2\u09ADqualGreater;\u62DAullEqual;\u6266reater;\u6276ess;\u6AA1lantEqual;\u6A7Dilde;\u6272r;\uC000\u{1D50F}\u0100;e\u09BD\u09BE\u62D8ftarrow;\u61DAidot;\u413F\u0180npw\u09D4\u0A16\u0A1Bg\u0200LRlr\u09DE\u09F7\u0A02\u0A10eft\u0100AR\u09E6\u09ECrrow;\u67F5ightArrow;\u67F7ightArrow;\u67F6eft\u0100ar\u03B3\u0A0Aight\xE1\u03BFight\xE1\u03CAf;\uC000\u{1D543}er\u0100LR\u0A22\u0A2CeftArrow;\u6199ightArrow;\u6198\u0180cht\u0A3E\u0A40\u0A42\xF2\u084C;\u61B0rok;\u4141;\u626A\u0400acefiosu\u0A5A\u0A5D\u0A60\u0A77\u0A7C\u0A85\u0A8B\u0A8Ep;\u6905y;\u441C\u0100dl\u0A65\u0A6FiumSpace;\u605Flintrf;\u6133r;\uC000\u{1D510}nusPlus;\u6213pf;\uC000\u{1D544}c\xF2\u0A76;\u439C\u0480Jacefostu\u0AA3\u0AA7\u0AAD\u0AC0\u0B14\u0B19\u0D91\u0D97\u0D9Ecy;\u440Acute;\u4143\u0180aey\u0AB4\u0AB9\u0ABEron;\u4147dil;\u4145;\u441D\u0180gsw\u0AC7\u0AF0\u0B0Eative\u0180MTV\u0AD3\u0ADF\u0AE8ediumSpace;\u600Bhi\u0100cn\u0AE6\u0AD8\xEB\u0AD9eryThi\xEE\u0AD9ted\u0100GL\u0AF8\u0B06reaterGreate\xF2\u0673essLes\xF3\u0A48Line;\u400Ar;\uC000\u{1D511}\u0200Bnpt\u0B22\u0B28\u0B37\u0B3Areak;\u6060BreakingSpace;\u40A0f;\u6115\u0680;CDEGHLNPRSTV\u0B55\u0B56\u0B6A\u0B7C\u0BA1\u0BEB\u0C04\u0C5E\u0C84\u0CA6\u0CD8\u0D61\u0D85\u6AEC\u0100ou\u0B5B\u0B64ngruent;\u6262pCap;\u626DoubleVerticalBar;\u6226\u0180lqx\u0B83\u0B8A\u0B9Bement;\u6209ual\u0100;T\u0B92\u0B93\u6260ilde;\uC000\u2242\u0338ists;\u6204reater\u0380;EFGLST\u0BB6\u0BB7\u0BBD\u0BC9\u0BD3\u0BD8\u0BE5\u626Fqual;\u6271ullEqual;\uC000\u2267\u0338reater;\uC000\u226B\u0338ess;\u6279lantEqual;\uC000\u2A7E\u0338ilde;\u6275ump\u0144\u0BF2\u0BFDownHump;\uC000\u224E\u0338qual;\uC000\u224F\u0338e\u0100fs\u0C0A\u0C27tTriangle\u0180;BE\u0C1A\u0C1B\u0C21\u62EAar;\uC000\u29CF\u0338qual;\u62ECs\u0300;EGLST\u0C35\u0C36\u0C3C\u0C44\u0C4B\u0C58\u626Equal;\u6270reater;\u6278ess;\uC000\u226A\u0338lantEqual;\uC000\u2A7D\u0338ilde;\u6274ested\u0100GL\u0C68\u0C79reaterGreater;\uC000\u2AA2\u0338essLess;\uC000\u2AA1\u0338recedes\u0180;ES\u0C92\u0C93\u0C9B\u6280qual;\uC000\u2AAF\u0338lantEqual;\u62E0\u0100ei\u0CAB\u0CB9verseElement;\u620CghtTriangle\u0180;BE\u0CCB\u0CCC\u0CD2\u62EBar;\uC000\u29D0\u0338qual;\u62ED\u0100qu\u0CDD\u0D0CuareSu\u0100bp\u0CE8\u0CF9set\u0100;E\u0CF0\u0CF3\uC000\u228F\u0338qual;\u62E2erset\u0100;E\u0D03\u0D06\uC000\u2290\u0338qual;\u62E3\u0180bcp\u0D13\u0D24\u0D4Eset\u0100;E\u0D1B\u0D1E\uC000\u2282\u20D2qual;\u6288ceeds\u0200;EST\u0D32\u0D33\u0D3B\u0D46\u6281qual;\uC000\u2AB0\u0338lantEqual;\u62E1ilde;\uC000\u227F\u0338erset\u0100;E\u0D58\u0D5B\uC000\u2283\u20D2qual;\u6289ilde\u0200;EFT\u0D6E\u0D6F\u0D75\u0D7F\u6241qual;\u6244ullEqual;\u6247ilde;\u6249erticalBar;\u6224cr;\uC000\u{1D4A9}ilde\u803B\xD1\u40D1;\u439D\u0700Eacdfgmoprstuv\u0DBD\u0DC2\u0DC9\u0DD5\u0DDB\u0DE0\u0DE7\u0DFC\u0E02\u0E20\u0E22\u0E32\u0E3F\u0E44lig;\u4152cute\u803B\xD3\u40D3\u0100iy\u0DCE\u0DD3rc\u803B\xD4\u40D4;\u441Eblac;\u4150r;\uC000\u{1D512}rave\u803B\xD2\u40D2\u0180aei\u0DEE\u0DF2\u0DF6cr;\u414Cga;\u43A9cron;\u439Fpf;\uC000\u{1D546}enCurly\u0100DQ\u0E0E\u0E1AoubleQuote;\u601Cuote;\u6018;\u6A54\u0100cl\u0E27\u0E2Cr;\uC000\u{1D4AA}ash\u803B\xD8\u40D8i\u016C\u0E37\u0E3Cde\u803B\xD5\u40D5es;\u6A37ml\u803B\xD6\u40D6er\u0100BP\u0E4B\u0E60\u0100ar\u0E50\u0E53r;\u603Eac\u0100ek\u0E5A\u0E5C;\u63DEet;\u63B4arenthesis;\u63DC\u0480acfhilors\u0E7F\u0E87\u0E8A\u0E8F\u0E92\u0E94\u0E9D\u0EB0\u0EFCrtialD;\u6202y;\u441Fr;\uC000\u{1D513}i;\u43A6;\u43A0usMinus;\u40B1\u0100ip\u0EA2\u0EADncareplan\xE5\u069Df;\u6119\u0200;eio\u0EB9\u0EBA\u0EE0\u0EE4\u6ABBcedes\u0200;EST\u0EC8\u0EC9\u0ECF\u0EDA\u627Aqual;\u6AAFlantEqual;\u627Cilde;\u627Eme;\u6033\u0100dp\u0EE9\u0EEEuct;\u620Fortion\u0100;a\u0225\u0EF9l;\u621D\u0100ci\u0F01\u0F06r;\uC000\u{1D4AB};\u43A8\u0200Ufos\u0F11\u0F16\u0F1B\u0F1FOT\u803B"\u4022r;\uC000\u{1D514}pf;\u611Acr;\uC000\u{1D4AC}\u0600BEacefhiorsu\u0F3E\u0F43\u0F47\u0F60\u0F73\u0FA7\u0FAA\u0FAD\u1096\u10A9\u10B4\u10BEarr;\u6910G\u803B\xAE\u40AE\u0180cnr\u0F4E\u0F53\u0F56ute;\u4154g;\u67EBr\u0100;t\u0F5C\u0F5D\u61A0l;\u6916\u0180aey\u0F67\u0F6C\u0F71ron;\u4158dil;\u4156;\u4420\u0100;v\u0F78\u0F79\u611Cerse\u0100EU\u0F82\u0F99\u0100lq\u0F87\u0F8Eement;\u620Builibrium;\u61CBpEquilibrium;\u696Fr\xBB\u0F79o;\u43A1ght\u0400ACDFTUVa\u0FC1\u0FEB\u0FF3\u1022\u1028\u105B\u1087\u03D8\u0100nr\u0FC6\u0FD2gleBracket;\u67E9row\u0180;BL\u0FDC\u0FDD\u0FE1\u6192ar;\u61E5eftArrow;\u61C4eiling;\u6309o\u01F5\u0FF9\0\u1005bleBracket;\u67E7n\u01D4\u100A\0\u1014eeVector;\u695Dector\u0100;B\u101D\u101E\u61C2ar;\u6955loor;\u630B\u0100er\u102D\u1043e\u0180;AV\u1035\u1036\u103C\u62A2rrow;\u61A6ector;\u695Biangle\u0180;BE\u1050\u1051\u1055\u62B3ar;\u69D0qual;\u62B5p\u0180DTV\u1063\u106E\u1078ownVector;\u694FeeVector;\u695Cector\u0100;B\u1082\u1083\u61BEar;\u6954ector\u0100;B\u1091\u1092\u61C0ar;\u6953\u0100pu\u109B\u109Ef;\u611DndImplies;\u6970ightarrow;\u61DB\u0100ch\u10B9\u10BCr;\u611B;\u61B1leDelayed;\u69F4\u0680HOacfhimoqstu\u10E4\u10F1\u10F7\u10FD\u1119\u111E\u1151\u1156\u1161\u1167\u11B5\u11BB\u11BF\u0100Cc\u10E9\u10EEHcy;\u4429y;\u4428FTcy;\u442Ccute;\u415A\u0280;aeiy\u1108\u1109\u110E\u1113\u1117\u6ABCron;\u4160dil;\u415Erc;\u415C;\u4421r;\uC000\u{1D516}ort\u0200DLRU\u112A\u1134\u113E\u1149ownArrow\xBB\u041EeftArrow\xBB\u089AightArrow\xBB\u0FDDpArrow;\u6191gma;\u43A3allCircle;\u6218pf;\uC000\u{1D54A}\u0272\u116D\0\0\u1170t;\u621Aare\u0200;ISU\u117B\u117C\u1189\u11AF\u65A1ntersection;\u6293u\u0100bp\u118F\u119Eset\u0100;E\u1197\u1198\u628Fqual;\u6291erset\u0100;E\u11A8\u11A9\u6290qual;\u6292nion;\u6294cr;\uC000\u{1D4AE}ar;\u62C6\u0200bcmp\u11C8\u11DB\u1209\u120B\u0100;s\u11CD\u11CE\u62D0et\u0100;E\u11CD\u11D5qual;\u6286\u0100ch\u11E0\u1205eeds\u0200;EST\u11ED\u11EE\u11F4\u11FF\u627Bqual;\u6AB0lantEqual;\u627Dilde;\u627FTh\xE1\u0F8C;\u6211\u0180;es\u1212\u1213\u1223\u62D1rset\u0100;E\u121C\u121D\u6283qual;\u6287et\xBB\u1213\u0580HRSacfhiors\u123E\u1244\u1249\u1255\u125E\u1271\u1276\u129F\u12C2\u12C8\u12D1ORN\u803B\xDE\u40DEADE;\u6122\u0100Hc\u124E\u1252cy;\u440By;\u4426\u0100bu\u125A\u125C;\u4009;\u43A4\u0180aey\u1265\u126A\u126Fron;\u4164dil;\u4162;\u4422r;\uC000\u{1D517}\u0100ei\u127B\u1289\u01F2\u1280\0\u1287efore;\u6234a;\u4398\u0100cn\u128E\u1298kSpace;\uC000\u205F\u200ASpace;\u6009lde\u0200;EFT\u12AB\u12AC\u12B2\u12BC\u623Cqual;\u6243ullEqual;\u6245ilde;\u6248pf;\uC000\u{1D54B}ipleDot;\u60DB\u0100ct\u12D6\u12DBr;\uC000\u{1D4AF}rok;\u4166\u0AE1\u12F7\u130E\u131A\u1326\0\u132C\u1331\0\0\0\0\0\u1338\u133D\u1377\u1385\0\u13FF\u1404\u140A\u1410\u0100cr\u12FB\u1301ute\u803B\xDA\u40DAr\u0100;o\u1307\u1308\u619Fcir;\u6949r\u01E3\u1313\0\u1316y;\u440Eve;\u416C\u0100iy\u131E\u1323rc\u803B\xDB\u40DB;\u4423blac;\u4170r;\uC000\u{1D518}rave\u803B\xD9\u40D9acr;\u416A\u0100di\u1341\u1369er\u0100BP\u1348\u135D\u0100ar\u134D\u1350r;\u405Fac\u0100ek\u1357\u1359;\u63DFet;\u63B5arenthesis;\u63DDon\u0100;P\u1370\u1371\u62C3lus;\u628E\u0100gp\u137B\u137Fon;\u4172f;\uC000\u{1D54C}\u0400ADETadps\u1395\u13AE\u13B8\u13C4\u03E8\u13D2\u13D7\u13F3rrow\u0180;BD\u1150\u13A0\u13A4ar;\u6912ownArrow;\u61C5ownArrow;\u6195quilibrium;\u696Eee\u0100;A\u13CB\u13CC\u62A5rrow;\u61A5own\xE1\u03F3er\u0100LR\u13DE\u13E8eftArrow;\u6196ightArrow;\u6197i\u0100;l\u13F9\u13FA\u43D2on;\u43A5ing;\u416Ecr;\uC000\u{1D4B0}ilde;\u4168ml\u803B\xDC\u40DC\u0480Dbcdefosv\u1427\u142C\u1430\u1433\u143E\u1485\u148A\u1490\u1496ash;\u62ABar;\u6AEBy;\u4412ash\u0100;l\u143B\u143C\u62A9;\u6AE6\u0100er\u1443\u1445;\u62C1\u0180bty\u144C\u1450\u147Aar;\u6016\u0100;i\u144F\u1455cal\u0200BLST\u1461\u1465\u146A\u1474ar;\u6223ine;\u407Ceparator;\u6758ilde;\u6240ThinSpace;\u600Ar;\uC000\u{1D519}pf;\uC000\u{1D54D}cr;\uC000\u{1D4B1}dash;\u62AA\u0280cefos\u14A7\u14AC\u14B1\u14B6\u14BCirc;\u4174dge;\u62C0r;\uC000\u{1D51A}pf;\uC000\u{1D54E}cr;\uC000\u{1D4B2}\u0200fios\u14CB\u14D0\u14D2\u14D8r;\uC000\u{1D51B};\u439Epf;\uC000\u{1D54F}cr;\uC000\u{1D4B3}\u0480AIUacfosu\u14F1\u14F5\u14F9\u14FD\u1504\u150F\u1514\u151A\u1520cy;\u442Fcy;\u4407cy;\u442Ecute\u803B\xDD\u40DD\u0100iy\u1509\u150Drc;\u4176;\u442Br;\uC000\u{1D51C}pf;\uC000\u{1D550}cr;\uC000\u{1D4B4}ml;\u4178\u0400Hacdefos\u1535\u1539\u153F\u154B\u154F\u155D\u1560\u1564cy;\u4416cute;\u4179\u0100ay\u1544\u1549ron;\u417D;\u4417ot;\u417B\u01F2\u1554\0\u155BoWidt\xE8\u0AD9a;\u4396r;\u6128pf;\u6124cr;\uC000\u{1D4B5}\u0BE1\u1583\u158A\u1590\0\u15B0\u15B6\u15BF\0\0\0\0\u15C6\u15DB\u15EB\u165F\u166D\0\u1695\u169B\u16B2\u16B9\0\u16BEcute\u803B\xE1\u40E1reve;\u4103\u0300;Ediuy\u159C\u159D\u15A1\u15A3\u15A8\u15AD\u623E;\uC000\u223E\u0333;\u623Frc\u803B\xE2\u40E2te\u80BB\xB4\u0306;\u4430lig\u803B\xE6\u40E6\u0100;r\xB2\u15BA;\uC000\u{1D51E}rave\u803B\xE0\u40E0\u0100ep\u15CA\u15D6\u0100fp\u15CF\u15D4sym;\u6135\xE8\u15D3ha;\u43B1\u0100ap\u15DFc\u0100cl\u15E4\u15E7r;\u4101g;\u6A3F\u0264\u15F0\0\0\u160A\u0280;adsv\u15FA\u15FB\u15FF\u1601\u1607\u6227nd;\u6A55;\u6A5Clope;\u6A58;\u6A5A\u0380;elmrsz\u1618\u1619\u161B\u161E\u163F\u164F\u1659\u6220;\u69A4e\xBB\u1619sd\u0100;a\u1625\u1626\u6221\u0461\u1630\u1632\u1634\u1636\u1638\u163A\u163C\u163E;\u69A8;\u69A9;\u69AA;\u69AB;\u69AC;\u69AD;\u69AE;\u69AFt\u0100;v\u1645\u1646\u621Fb\u0100;d\u164C\u164D\u62BE;\u699D\u0100pt\u1654\u1657h;\u6222\xBB\xB9arr;\u637C\u0100gp\u1663\u1667on;\u4105f;\uC000\u{1D552}\u0380;Eaeiop\u12C1\u167B\u167D\u1682\u1684\u1687\u168A;\u6A70cir;\u6A6F;\u624Ad;\u624Bs;\u4027rox\u0100;e\u12C1\u1692\xF1\u1683ing\u803B\xE5\u40E5\u0180cty\u16A1\u16A6\u16A8r;\uC000\u{1D4B6};\u402Amp\u0100;e\u12C1\u16AF\xF1\u0288ilde\u803B\xE3\u40E3ml\u803B\xE4\u40E4\u0100ci\u16C2\u16C8onin\xF4\u0272nt;\u6A11\u0800Nabcdefiklnoprsu\u16ED\u16F1\u1730\u173C\u1743\u1748\u1778\u177D\u17E0\u17E6\u1839\u1850\u170D\u193D\u1948\u1970ot;\u6AED\u0100cr\u16F6\u171Ek\u0200ceps\u1700\u1705\u170D\u1713ong;\u624Cpsilon;\u43F6rime;\u6035im\u0100;e\u171A\u171B\u623Dq;\u62CD\u0176\u1722\u1726ee;\u62BDed\u0100;g\u172C\u172D\u6305e\xBB\u172Drk\u0100;t\u135C\u1737brk;\u63B6\u0100oy\u1701\u1741;\u4431quo;\u601E\u0280cmprt\u1753\u175B\u1761\u1764\u1768aus\u0100;e\u010A\u0109ptyv;\u69B0s\xE9\u170Cno\xF5\u0113\u0180ahw\u176F\u1771\u1773;\u43B2;\u6136een;\u626Cr;\uC000\u{1D51F}g\u0380costuvw\u178D\u179D\u17B3\u17C1\u17D5\u17DB\u17DE\u0180aiu\u1794\u1796\u179A\xF0\u0760rc;\u65EFp\xBB\u1371\u0180dpt\u17A4\u17A8\u17ADot;\u6A00lus;\u6A01imes;\u6A02\u0271\u17B9\0\0\u17BEcup;\u6A06ar;\u6605riangle\u0100du\u17CD\u17D2own;\u65BDp;\u65B3plus;\u6A04e\xE5\u1444\xE5\u14ADarow;\u690D\u0180ako\u17ED\u1826\u1835\u0100cn\u17F2\u1823k\u0180lst\u17FA\u05AB\u1802ozenge;\u69EBriangle\u0200;dlr\u1812\u1813\u1818\u181D\u65B4own;\u65BEeft;\u65C2ight;\u65B8k;\u6423\u01B1\u182B\0\u1833\u01B2\u182F\0\u1831;\u6592;\u65914;\u6593ck;\u6588\u0100eo\u183E\u184D\u0100;q\u1843\u1846\uC000=\u20E5uiv;\uC000\u2261\u20E5t;\u6310\u0200ptwx\u1859\u185E\u1867\u186Cf;\uC000\u{1D553}\u0100;t\u13CB\u1863om\xBB\u13CCtie;\u62C8\u0600DHUVbdhmptuv\u1885\u1896\u18AA\u18BB\u18D7\u18DB\u18EC\u18FF\u1905\u190A\u1910\u1921\u0200LRlr\u188E\u1890\u1892\u1894;\u6557;\u6554;\u6556;\u6553\u0280;DUdu\u18A1\u18A2\u18A4\u18A6\u18A8\u6550;\u6566;\u6569;\u6564;\u6567\u0200LRlr\u18B3\u18B5\u18B7\u18B9;\u655D;\u655A;\u655C;\u6559\u0380;HLRhlr\u18CA\u18CB\u18CD\u18CF\u18D1\u18D3\u18D5\u6551;\u656C;\u6563;\u6560;\u656B;\u6562;\u655Fox;\u69C9\u0200LRlr\u18E4\u18E6\u18E8\u18EA;\u6555;\u6552;\u6510;\u650C\u0280;DUdu\u06BD\u18F7\u18F9\u18FB\u18FD;\u6565;\u6568;\u652C;\u6534inus;\u629Flus;\u629Eimes;\u62A0\u0200LRlr\u1919\u191B\u191D\u191F;\u655B;\u6558;\u6518;\u6514\u0380;HLRhlr\u1930\u1931\u1933\u1935\u1937\u1939\u193B\u6502;\u656A;\u6561;\u655E;\u653C;\u6524;\u651C\u0100ev\u0123\u1942bar\u803B\xA6\u40A6\u0200ceio\u1951\u1956\u195A\u1960r;\uC000\u{1D4B7}mi;\u604Fm\u0100;e\u171A\u171Cl\u0180;bh\u1968\u1969\u196B\u405C;\u69C5sub;\u67C8\u016C\u1974\u197El\u0100;e\u1979\u197A\u6022t\xBB\u197Ap\u0180;Ee\u012F\u1985\u1987;\u6AAE\u0100;q\u06DC\u06DB\u0CE1\u19A7\0\u19E8\u1A11\u1A15\u1A32\0\u1A37\u1A50\0\0\u1AB4\0\0\u1AC1\0\0\u1B21\u1B2E\u1B4D\u1B52\0\u1BFD\0\u1C0C\u0180cpr\u19AD\u19B2\u19DDute;\u4107\u0300;abcds\u19BF\u19C0\u19C4\u19CA\u19D5\u19D9\u6229nd;\u6A44rcup;\u6A49\u0100au\u19CF\u19D2p;\u6A4Bp;\u6A47ot;\u6A40;\uC000\u2229\uFE00\u0100eo\u19E2\u19E5t;\u6041\xEE\u0693\u0200aeiu\u19F0\u19FB\u1A01\u1A05\u01F0\u19F5\0\u19F8s;\u6A4Don;\u410Ddil\u803B\xE7\u40E7rc;\u4109ps\u0100;s\u1A0C\u1A0D\u6A4Cm;\u6A50ot;\u410B\u0180dmn\u1A1B\u1A20\u1A26il\u80BB\xB8\u01ADptyv;\u69B2t\u8100\xA2;e\u1A2D\u1A2E\u40A2r\xE4\u01B2r;\uC000\u{1D520}\u0180cei\u1A3D\u1A40\u1A4Dy;\u4447ck\u0100;m\u1A47\u1A48\u6713ark\xBB\u1A48;\u43C7r\u0380;Ecefms\u1A5F\u1A60\u1A62\u1A6B\u1AA4\u1AAA\u1AAE\u65CB;\u69C3\u0180;el\u1A69\u1A6A\u1A6D\u42C6q;\u6257e\u0261\u1A74\0\0\u1A88rrow\u0100lr\u1A7C\u1A81eft;\u61BAight;\u61BB\u0280RSacd\u1A92\u1A94\u1A96\u1A9A\u1A9F\xBB\u0F47;\u64C8st;\u629Birc;\u629Aash;\u629Dnint;\u6A10id;\u6AEFcir;\u69C2ubs\u0100;u\u1ABB\u1ABC\u6663it\xBB\u1ABC\u02EC\u1AC7\u1AD4\u1AFA\0\u1B0Aon\u0100;e\u1ACD\u1ACE\u403A\u0100;q\xC7\xC6\u026D\u1AD9\0\0\u1AE2a\u0100;t\u1ADE\u1ADF\u402C;\u4040\u0180;fl\u1AE8\u1AE9\u1AEB\u6201\xEE\u1160e\u0100mx\u1AF1\u1AF6ent\xBB\u1AE9e\xF3\u024D\u01E7\u1AFE\0\u1B07\u0100;d\u12BB\u1B02ot;\u6A6Dn\xF4\u0246\u0180fry\u1B10\u1B14\u1B17;\uC000\u{1D554}o\xE4\u0254\u8100\xA9;s\u0155\u1B1Dr;\u6117\u0100ao\u1B25\u1B29rr;\u61B5ss;\u6717\u0100cu\u1B32\u1B37r;\uC000\u{1D4B8}\u0100bp\u1B3C\u1B44\u0100;e\u1B41\u1B42\u6ACF;\u6AD1\u0100;e\u1B49\u1B4A\u6AD0;\u6AD2dot;\u62EF\u0380delprvw\u1B60\u1B6C\u1B77\u1B82\u1BAC\u1BD4\u1BF9arr\u0100lr\u1B68\u1B6A;\u6938;\u6935\u0270\u1B72\0\0\u1B75r;\u62DEc;\u62DFarr\u0100;p\u1B7F\u1B80\u61B6;\u693D\u0300;bcdos\u1B8F\u1B90\u1B96\u1BA1\u1BA5\u1BA8\u622Arcap;\u6A48\u0100au\u1B9B\u1B9Ep;\u6A46p;\u6A4Aot;\u628Dr;\u6A45;\uC000\u222A\uFE00\u0200alrv\u1BB5\u1BBF\u1BDE\u1BE3rr\u0100;m\u1BBC\u1BBD\u61B7;\u693Cy\u0180evw\u1BC7\u1BD4\u1BD8q\u0270\u1BCE\0\0\u1BD2re\xE3\u1B73u\xE3\u1B75ee;\u62CEedge;\u62CFen\u803B\xA4\u40A4earrow\u0100lr\u1BEE\u1BF3eft\xBB\u1B80ight\xBB\u1BBDe\xE4\u1BDD\u0100ci\u1C01\u1C07onin\xF4\u01F7nt;\u6231lcty;\u632D\u0980AHabcdefhijlorstuwz\u1C38\u1C3B\u1C3F\u1C5D\u1C69\u1C75\u1C8A\u1C9E\u1CAC\u1CB7\u1CFB\u1CFF\u1D0D\u1D7B\u1D91\u1DAB\u1DBB\u1DC6\u1DCDr\xF2\u0381ar;\u6965\u0200glrs\u1C48\u1C4D\u1C52\u1C54ger;\u6020eth;\u6138\xF2\u1133h\u0100;v\u1C5A\u1C5B\u6010\xBB\u090A\u016B\u1C61\u1C67arow;\u690Fa\xE3\u0315\u0100ay\u1C6E\u1C73ron;\u410F;\u4434\u0180;ao\u0332\u1C7C\u1C84\u0100gr\u02BF\u1C81r;\u61CAtseq;\u6A77\u0180glm\u1C91\u1C94\u1C98\u803B\xB0\u40B0ta;\u43B4ptyv;\u69B1\u0100ir\u1CA3\u1CA8sht;\u697F;\uC000\u{1D521}ar\u0100lr\u1CB3\u1CB5\xBB\u08DC\xBB\u101E\u0280aegsv\u1CC2\u0378\u1CD6\u1CDC\u1CE0m\u0180;os\u0326\u1CCA\u1CD4nd\u0100;s\u0326\u1CD1uit;\u6666amma;\u43DDin;\u62F2\u0180;io\u1CE7\u1CE8\u1CF8\u40F7de\u8100\xF7;o\u1CE7\u1CF0ntimes;\u62C7n\xF8\u1CF7cy;\u4452c\u026F\u1D06\0\0\u1D0Arn;\u631Eop;\u630D\u0280lptuw\u1D18\u1D1D\u1D22\u1D49\u1D55lar;\u4024f;\uC000\u{1D555}\u0280;emps\u030B\u1D2D\u1D37\u1D3D\u1D42q\u0100;d\u0352\u1D33ot;\u6251inus;\u6238lus;\u6214quare;\u62A1blebarwedg\xE5\xFAn\u0180adh\u112E\u1D5D\u1D67ownarrow\xF3\u1C83arpoon\u0100lr\u1D72\u1D76ef\xF4\u1CB4igh\xF4\u1CB6\u0162\u1D7F\u1D85karo\xF7\u0F42\u026F\u1D8A\0\0\u1D8Ern;\u631Fop;\u630C\u0180cot\u1D98\u1DA3\u1DA6\u0100ry\u1D9D\u1DA1;\uC000\u{1D4B9};\u4455l;\u69F6rok;\u4111\u0100dr\u1DB0\u1DB4ot;\u62F1i\u0100;f\u1DBA\u1816\u65BF\u0100ah\u1DC0\u1DC3r\xF2\u0429a\xF2\u0FA6angle;\u69A6\u0100ci\u1DD2\u1DD5y;\u445Fgrarr;\u67FF\u0900Dacdefglmnopqrstux\u1E01\u1E09\u1E19\u1E38\u0578\u1E3C\u1E49\u1E61\u1E7E\u1EA5\u1EAF\u1EBD\u1EE1\u1F2A\u1F37\u1F44\u1F4E\u1F5A\u0100Do\u1E06\u1D34o\xF4\u1C89\u0100cs\u1E0E\u1E14ute\u803B\xE9\u40E9ter;\u6A6E\u0200aioy\u1E22\u1E27\u1E31\u1E36ron;\u411Br\u0100;c\u1E2D\u1E2E\u6256\u803B\xEA\u40EAlon;\u6255;\u444Dot;\u4117\u0100Dr\u1E41\u1E45ot;\u6252;\uC000\u{1D522}\u0180;rs\u1E50\u1E51\u1E57\u6A9Aave\u803B\xE8\u40E8\u0100;d\u1E5C\u1E5D\u6A96ot;\u6A98\u0200;ils\u1E6A\u1E6B\u1E72\u1E74\u6A99nters;\u63E7;\u6113\u0100;d\u1E79\u1E7A\u6A95ot;\u6A97\u0180aps\u1E85\u1E89\u1E97cr;\u4113ty\u0180;sv\u1E92\u1E93\u1E95\u6205et\xBB\u1E93p\u01001;\u1E9D\u1EA4\u0133\u1EA1\u1EA3;\u6004;\u6005\u6003\u0100gs\u1EAA\u1EAC;\u414Bp;\u6002\u0100gp\u1EB4\u1EB8on;\u4119f;\uC000\u{1D556}\u0180als\u1EC4\u1ECE\u1ED2r\u0100;s\u1ECA\u1ECB\u62D5l;\u69E3us;\u6A71i\u0180;lv\u1EDA\u1EDB\u1EDF\u43B5on\xBB\u1EDB;\u43F5\u0200csuv\u1EEA\u1EF3\u1F0B\u1F23\u0100io\u1EEF\u1E31rc\xBB\u1E2E\u0269\u1EF9\0\0\u1EFB\xED\u0548ant\u0100gl\u1F02\u1F06tr\xBB\u1E5Dess\xBB\u1E7A\u0180aei\u1F12\u1F16\u1F1Als;\u403Dst;\u625Fv\u0100;D\u0235\u1F20D;\u6A78parsl;\u69E5\u0100Da\u1F2F\u1F33ot;\u6253rr;\u6971\u0180cdi\u1F3E\u1F41\u1EF8r;\u612Fo\xF4\u0352\u0100ah\u1F49\u1F4B;\u43B7\u803B\xF0\u40F0\u0100mr\u1F53\u1F57l\u803B\xEB\u40EBo;\u60AC\u0180cip\u1F61\u1F64\u1F67l;\u4021s\xF4\u056E\u0100eo\u1F6C\u1F74ctatio\xEE\u0559nential\xE5\u0579\u09E1\u1F92\0\u1F9E\0\u1FA1\u1FA7\0\0\u1FC6\u1FCC\0\u1FD3\0\u1FE6\u1FEA\u2000\0\u2008\u205Allingdotse\xF1\u1E44y;\u4444male;\u6640\u0180ilr\u1FAD\u1FB3\u1FC1lig;\u8000\uFB03\u0269\u1FB9\0\0\u1FBDg;\u8000\uFB00ig;\u8000\uFB04;\uC000\u{1D523}lig;\u8000\uFB01lig;\uC000fj\u0180alt\u1FD9\u1FDC\u1FE1t;\u666Dig;\u8000\uFB02ns;\u65B1of;\u4192\u01F0\u1FEE\0\u1FF3f;\uC000\u{1D557}\u0100ak\u05BF\u1FF7\u0100;v\u1FFC\u1FFD\u62D4;\u6AD9artint;\u6A0D\u0100ao\u200C\u2055\u0100cs\u2011\u2052\u03B1\u201A\u2030\u2038\u2045\u2048\0\u2050\u03B2\u2022\u2025\u2027\u202A\u202C\0\u202E\u803B\xBD\u40BD;\u6153\u803B\xBC\u40BC;\u6155;\u6159;\u615B\u01B3\u2034\0\u2036;\u6154;\u6156\u02B4\u203E\u2041\0\0\u2043\u803B\xBE\u40BE;\u6157;\u615C5;\u6158\u01B6\u204C\0\u204E;\u615A;\u615D8;\u615El;\u6044wn;\u6322cr;\uC000\u{1D4BB}\u0880Eabcdefgijlnorstv\u2082\u2089\u209F\u20A5\u20B0\u20B4\u20F0\u20F5\u20FA\u20FF\u2103\u2112\u2138\u0317\u213E\u2152\u219E\u0100;l\u064D\u2087;\u6A8C\u0180cmp\u2090\u2095\u209Dute;\u41F5ma\u0100;d\u209C\u1CDA\u43B3;\u6A86reve;\u411F\u0100iy\u20AA\u20AErc;\u411D;\u4433ot;\u4121\u0200;lqs\u063E\u0642\u20BD\u20C9\u0180;qs\u063E\u064C\u20C4lan\xF4\u0665\u0200;cdl\u0665\u20D2\u20D5\u20E5c;\u6AA9ot\u0100;o\u20DC\u20DD\u6A80\u0100;l\u20E2\u20E3\u6A82;\u6A84\u0100;e\u20EA\u20ED\uC000\u22DB\uFE00s;\u6A94r;\uC000\u{1D524}\u0100;g\u0673\u061Bmel;\u6137cy;\u4453\u0200;Eaj\u065A\u210C\u210E\u2110;\u6A92;\u6AA5;\u6AA4\u0200Eaes\u211B\u211D\u2129\u2134;\u6269p\u0100;p\u2123\u2124\u6A8Arox\xBB\u2124\u0100;q\u212E\u212F\u6A88\u0100;q\u212E\u211Bim;\u62E7pf;\uC000\u{1D558}\u0100ci\u2143\u2146r;\u610Am\u0180;el\u066B\u214E\u2150;\u6A8E;\u6A90\u8300>;cdlqr\u05EE\u2160\u216A\u216E\u2173\u2179\u0100ci\u2165\u2167;\u6AA7r;\u6A7Aot;\u62D7Par;\u6995uest;\u6A7C\u0280adels\u2184\u216A\u2190\u0656\u219B\u01F0\u2189\0\u218Epro\xF8\u209Er;\u6978q\u0100lq\u063F\u2196les\xF3\u2088i\xED\u066B\u0100en\u21A3\u21ADrtneqq;\uC000\u2269\uFE00\xC5\u21AA\u0500Aabcefkosy\u21C4\u21C7\u21F1\u21F5\u21FA\u2218\u221D\u222F\u2268\u227Dr\xF2\u03A0\u0200ilmr\u21D0\u21D4\u21D7\u21DBrs\xF0\u1484f\xBB\u2024il\xF4\u06A9\u0100dr\u21E0\u21E4cy;\u444A\u0180;cw\u08F4\u21EB\u21EFir;\u6948;\u61ADar;\u610Firc;\u4125\u0180alr\u2201\u220E\u2213rts\u0100;u\u2209\u220A\u6665it\xBB\u220Alip;\u6026con;\u62B9r;\uC000\u{1D525}s\u0100ew\u2223\u2229arow;\u6925arow;\u6926\u0280amopr\u223A\u223E\u2243\u225E\u2263rr;\u61FFtht;\u623Bk\u0100lr\u2249\u2253eftarrow;\u61A9ightarrow;\u61AAf;\uC000\u{1D559}bar;\u6015\u0180clt\u226F\u2274\u2278r;\uC000\u{1D4BD}as\xE8\u21F4rok;\u4127\u0100bp\u2282\u2287ull;\u6043hen\xBB\u1C5B\u0AE1\u22A3\0\u22AA\0\u22B8\u22C5\u22CE\0\u22D5\u22F3\0\0\u22F8\u2322\u2367\u2362\u237F\0\u2386\u23AA\u23B4cute\u803B\xED\u40ED\u0180;iy\u0771\u22B0\u22B5rc\u803B\xEE\u40EE;\u4438\u0100cx\u22BC\u22BFy;\u4435cl\u803B\xA1\u40A1\u0100fr\u039F\u22C9;\uC000\u{1D526}rave\u803B\xEC\u40EC\u0200;ino\u073E\u22DD\u22E9\u22EE\u0100in\u22E2\u22E6nt;\u6A0Ct;\u622Dfin;\u69DCta;\u6129lig;\u4133\u0180aop\u22FE\u231A\u231D\u0180cgt\u2305\u2308\u2317r;\u412B\u0180elp\u071F\u230F\u2313in\xE5\u078Ear\xF4\u0720h;\u4131f;\u62B7ed;\u41B5\u0280;cfot\u04F4\u232C\u2331\u233D\u2341are;\u6105in\u0100;t\u2338\u2339\u621Eie;\u69DDdo\xF4\u2319\u0280;celp\u0757\u234C\u2350\u235B\u2361al;\u62BA\u0100gr\u2355\u2359er\xF3\u1563\xE3\u234Darhk;\u6A17rod;\u6A3C\u0200cgpt\u236F\u2372\u2376\u237By;\u4451on;\u412Ff;\uC000\u{1D55A}a;\u43B9uest\u803B\xBF\u40BF\u0100ci\u238A\u238Fr;\uC000\u{1D4BE}n\u0280;Edsv\u04F4\u239B\u239D\u23A1\u04F3;\u62F9ot;\u62F5\u0100;v\u23A6\u23A7\u62F4;\u62F3\u0100;i\u0777\u23AElde;\u4129\u01EB\u23B8\0\u23BCcy;\u4456l\u803B\xEF\u40EF\u0300cfmosu\u23CC\u23D7\u23DC\u23E1\u23E7\u23F5\u0100iy\u23D1\u23D5rc;\u4135;\u4439r;\uC000\u{1D527}ath;\u4237pf;\uC000\u{1D55B}\u01E3\u23EC\0\u23F1r;\uC000\u{1D4BF}rcy;\u4458kcy;\u4454\u0400acfghjos\u240B\u2416\u2422\u2427\u242D\u2431\u2435\u243Bppa\u0100;v\u2413\u2414\u43BA;\u43F0\u0100ey\u241B\u2420dil;\u4137;\u443Ar;\uC000\u{1D528}reen;\u4138cy;\u4445cy;\u445Cpf;\uC000\u{1D55C}cr;\uC000\u{1D4C0}\u0B80ABEHabcdefghjlmnoprstuv\u2470\u2481\u2486\u248D\u2491\u250E\u253D\u255A\u2580\u264E\u265E\u2665\u2679\u267D\u269A\u26B2\u26D8\u275D\u2768\u278B\u27C0\u2801\u2812\u0180art\u2477\u247A\u247Cr\xF2\u09C6\xF2\u0395ail;\u691Barr;\u690E\u0100;g\u0994\u248B;\u6A8Bar;\u6962\u0963\u24A5\0\u24AA\0\u24B1\0\0\0\0\0\u24B5\u24BA\0\u24C6\u24C8\u24CD\0\u24F9ute;\u413Amptyv;\u69B4ra\xEE\u084Cbda;\u43BBg\u0180;dl\u088E\u24C1\u24C3;\u6991\xE5\u088E;\u6A85uo\u803B\xAB\u40ABr\u0400;bfhlpst\u0899\u24DE\u24E6\u24E9\u24EB\u24EE\u24F1\u24F5\u0100;f\u089D\u24E3s;\u691Fs;\u691D\xEB\u2252p;\u61ABl;\u6939im;\u6973l;\u61A2\u0180;ae\u24FF\u2500\u2504\u6AABil;\u6919\u0100;s\u2509\u250A\u6AAD;\uC000\u2AAD\uFE00\u0180abr\u2515\u2519\u251Drr;\u690Crk;\u6772\u0100ak\u2522\u252Cc\u0100ek\u2528\u252A;\u407B;\u405B\u0100es\u2531\u2533;\u698Bl\u0100du\u2539\u253B;\u698F;\u698D\u0200aeuy\u2546\u254B\u2556\u2558ron;\u413E\u0100di\u2550\u2554il;\u413C\xEC\u08B0\xE2\u2529;\u443B\u0200cqrs\u2563\u2566\u256D\u257Da;\u6936uo\u0100;r\u0E19\u1746\u0100du\u2572\u2577har;\u6967shar;\u694Bh;\u61B2\u0280;fgqs\u258B\u258C\u0989\u25F3\u25FF\u6264t\u0280ahlrt\u2598\u25A4\u25B7\u25C2\u25E8rrow\u0100;t\u0899\u25A1a\xE9\u24F6arpoon\u0100du\u25AF\u25B4own\xBB\u045Ap\xBB\u0966eftarrows;\u61C7ight\u0180ahs\u25CD\u25D6\u25DErrow\u0100;s\u08F4\u08A7arpoon\xF3\u0F98quigarro\xF7\u21F0hreetimes;\u62CB\u0180;qs\u258B\u0993\u25FAlan\xF4\u09AC\u0280;cdgs\u09AC\u260A\u260D\u261D\u2628c;\u6AA8ot\u0100;o\u2614\u2615\u6A7F\u0100;r\u261A\u261B\u6A81;\u6A83\u0100;e\u2622\u2625\uC000\u22DA\uFE00s;\u6A93\u0280adegs\u2633\u2639\u263D\u2649\u264Bppro\xF8\u24C6ot;\u62D6q\u0100gq\u2643\u2645\xF4\u0989gt\xF2\u248C\xF4\u099Bi\xED\u09B2\u0180ilr\u2655\u08E1\u265Asht;\u697C;\uC000\u{1D529}\u0100;E\u099C\u2663;\u6A91\u0161\u2669\u2676r\u0100du\u25B2\u266E\u0100;l\u0965\u2673;\u696Alk;\u6584cy;\u4459\u0280;acht\u0A48\u2688\u268B\u2691\u2696r\xF2\u25C1orne\xF2\u1D08ard;\u696Bri;\u65FA\u0100io\u269F\u26A4dot;\u4140ust\u0100;a\u26AC\u26AD\u63B0che\xBB\u26AD\u0200Eaes\u26BB\u26BD\u26C9\u26D4;\u6268p\u0100;p\u26C3\u26C4\u6A89rox\xBB\u26C4\u0100;q\u26CE\u26CF\u6A87\u0100;q\u26CE\u26BBim;\u62E6\u0400abnoptwz\u26E9\u26F4\u26F7\u271A\u272F\u2741\u2747\u2750\u0100nr\u26EE\u26F1g;\u67ECr;\u61FDr\xEB\u08C1g\u0180lmr\u26FF\u270D\u2714eft\u0100ar\u09E6\u2707ight\xE1\u09F2apsto;\u67FCight\xE1\u09FDparrow\u0100lr\u2725\u2729ef\xF4\u24EDight;\u61AC\u0180afl\u2736\u2739\u273Dr;\u6985;\uC000\u{1D55D}us;\u6A2Dimes;\u6A34\u0161\u274B\u274Fst;\u6217\xE1\u134E\u0180;ef\u2757\u2758\u1800\u65CAnge\xBB\u2758ar\u0100;l\u2764\u2765\u4028t;\u6993\u0280achmt\u2773\u2776\u277C\u2785\u2787r\xF2\u08A8orne\xF2\u1D8Car\u0100;d\u0F98\u2783;\u696D;\u600Eri;\u62BF\u0300achiqt\u2798\u279D\u0A40\u27A2\u27AE\u27BBquo;\u6039r;\uC000\u{1D4C1}m\u0180;eg\u09B2\u27AA\u27AC;\u6A8D;\u6A8F\u0100bu\u252A\u27B3o\u0100;r\u0E1F\u27B9;\u601Arok;\u4142\u8400<;cdhilqr\u082B\u27D2\u2639\u27DC\u27E0\u27E5\u27EA\u27F0\u0100ci\u27D7\u27D9;\u6AA6r;\u6A79re\xE5\u25F2mes;\u62C9arr;\u6976uest;\u6A7B\u0100Pi\u27F5\u27F9ar;\u6996\u0180;ef\u2800\u092D\u181B\u65C3r\u0100du\u2807\u280Dshar;\u694Ahar;\u6966\u0100en\u2817\u2821rtneqq;\uC000\u2268\uFE00\xC5\u281E\u0700Dacdefhilnopsu\u2840\u2845\u2882\u288E\u2893\u28A0\u28A5\u28A8\u28DA\u28E2\u28E4\u0A83\u28F3\u2902Dot;\u623A\u0200clpr\u284E\u2852\u2863\u287Dr\u803B\xAF\u40AF\u0100et\u2857\u2859;\u6642\u0100;e\u285E\u285F\u6720se\xBB\u285F\u0100;s\u103B\u2868to\u0200;dlu\u103B\u2873\u2877\u287Bow\xEE\u048Cef\xF4\u090F\xF0\u13D1ker;\u65AE\u0100oy\u2887\u288Cmma;\u6A29;\u443Cash;\u6014asuredangle\xBB\u1626r;\uC000\u{1D52A}o;\u6127\u0180cdn\u28AF\u28B4\u28C9ro\u803B\xB5\u40B5\u0200;acd\u1464\u28BD\u28C0\u28C4s\xF4\u16A7ir;\u6AF0ot\u80BB\xB7\u01B5us\u0180;bd\u28D2\u1903\u28D3\u6212\u0100;u\u1D3C\u28D8;\u6A2A\u0163\u28DE\u28E1p;\u6ADB\xF2\u2212\xF0\u0A81\u0100dp\u28E9\u28EEels;\u62A7f;\uC000\u{1D55E}\u0100ct\u28F8\u28FDr;\uC000\u{1D4C2}pos\xBB\u159D\u0180;lm\u2909\u290A\u290D\u43BCtimap;\u62B8\u0C00GLRVabcdefghijlmoprstuvw\u2942\u2953\u297E\u2989\u2998\u29DA\u29E9\u2A15\u2A1A\u2A58\u2A5D\u2A83\u2A95\u2AA4\u2AA8\u2B04\u2B07\u2B44\u2B7F\u2BAE\u2C34\u2C67\u2C7C\u2CE9\u0100gt\u2947\u294B;\uC000\u22D9\u0338\u0100;v\u2950\u0BCF\uC000\u226B\u20D2\u0180elt\u295A\u2972\u2976ft\u0100ar\u2961\u2967rrow;\u61CDightarrow;\u61CE;\uC000\u22D8\u0338\u0100;v\u297B\u0C47\uC000\u226A\u20D2ightarrow;\u61CF\u0100Dd\u298E\u2993ash;\u62AFash;\u62AE\u0280bcnpt\u29A3\u29A7\u29AC\u29B1\u29CCla\xBB\u02DEute;\u4144g;\uC000\u2220\u20D2\u0280;Eiop\u0D84\u29BC\u29C0\u29C5\u29C8;\uC000\u2A70\u0338d;\uC000\u224B\u0338s;\u4149ro\xF8\u0D84ur\u0100;a\u29D3\u29D4\u666El\u0100;s\u29D3\u0B38\u01F3\u29DF\0\u29E3p\u80BB\xA0\u0B37mp\u0100;e\u0BF9\u0C00\u0280aeouy\u29F4\u29FE\u2A03\u2A10\u2A13\u01F0\u29F9\0\u29FB;\u6A43on;\u4148dil;\u4146ng\u0100;d\u0D7E\u2A0Aot;\uC000\u2A6D\u0338p;\u6A42;\u443Dash;\u6013\u0380;Aadqsx\u0B92\u2A29\u2A2D\u2A3B\u2A41\u2A45\u2A50rr;\u61D7r\u0100hr\u2A33\u2A36k;\u6924\u0100;o\u13F2\u13F0ot;\uC000\u2250\u0338ui\xF6\u0B63\u0100ei\u2A4A\u2A4Ear;\u6928\xED\u0B98ist\u0100;s\u0BA0\u0B9Fr;\uC000\u{1D52B}\u0200Eest\u0BC5\u2A66\u2A79\u2A7C\u0180;qs\u0BBC\u2A6D\u0BE1\u0180;qs\u0BBC\u0BC5\u2A74lan\xF4\u0BE2i\xED\u0BEA\u0100;r\u0BB6\u2A81\xBB\u0BB7\u0180Aap\u2A8A\u2A8D\u2A91r\xF2\u2971rr;\u61AEar;\u6AF2\u0180;sv\u0F8D\u2A9C\u0F8C\u0100;d\u2AA1\u2AA2\u62FC;\u62FAcy;\u445A\u0380AEadest\u2AB7\u2ABA\u2ABE\u2AC2\u2AC5\u2AF6\u2AF9r\xF2\u2966;\uC000\u2266\u0338rr;\u619Ar;\u6025\u0200;fqs\u0C3B\u2ACE\u2AE3\u2AEFt\u0100ar\u2AD4\u2AD9rro\xF7\u2AC1ightarro\xF7\u2A90\u0180;qs\u0C3B\u2ABA\u2AEAlan\xF4\u0C55\u0100;s\u0C55\u2AF4\xBB\u0C36i\xED\u0C5D\u0100;r\u0C35\u2AFEi\u0100;e\u0C1A\u0C25i\xE4\u0D90\u0100pt\u2B0C\u2B11f;\uC000\u{1D55F}\u8180\xAC;in\u2B19\u2B1A\u2B36\u40ACn\u0200;Edv\u0B89\u2B24\u2B28\u2B2E;\uC000\u22F9\u0338ot;\uC000\u22F5\u0338\u01E1\u0B89\u2B33\u2B35;\u62F7;\u62F6i\u0100;v\u0CB8\u2B3C\u01E1\u0CB8\u2B41\u2B43;\u62FE;\u62FD\u0180aor\u2B4B\u2B63\u2B69r\u0200;ast\u0B7B\u2B55\u2B5A\u2B5Flle\xEC\u0B7Bl;\uC000\u2AFD\u20E5;\uC000\u2202\u0338lint;\u6A14\u0180;ce\u0C92\u2B70\u2B73u\xE5\u0CA5\u0100;c\u0C98\u2B78\u0100;e\u0C92\u2B7D\xF1\u0C98\u0200Aait\u2B88\u2B8B\u2B9D\u2BA7r\xF2\u2988rr\u0180;cw\u2B94\u2B95\u2B99\u619B;\uC000\u2933\u0338;\uC000\u219D\u0338ghtarrow\xBB\u2B95ri\u0100;e\u0CCB\u0CD6\u0380chimpqu\u2BBD\u2BCD\u2BD9\u2B04\u0B78\u2BE4\u2BEF\u0200;cer\u0D32\u2BC6\u0D37\u2BC9u\xE5\u0D45;\uC000\u{1D4C3}ort\u026D\u2B05\0\0\u2BD6ar\xE1\u2B56m\u0100;e\u0D6E\u2BDF\u0100;q\u0D74\u0D73su\u0100bp\u2BEB\u2BED\xE5\u0CF8\xE5\u0D0B\u0180bcp\u2BF6\u2C11\u2C19\u0200;Ees\u2BFF\u2C00\u0D22\u2C04\u6284;\uC000\u2AC5\u0338et\u0100;e\u0D1B\u2C0Bq\u0100;q\u0D23\u2C00c\u0100;e\u0D32\u2C17\xF1\u0D38\u0200;Ees\u2C22\u2C23\u0D5F\u2C27\u6285;\uC000\u2AC6\u0338et\u0100;e\u0D58\u2C2Eq\u0100;q\u0D60\u2C23\u0200gilr\u2C3D\u2C3F\u2C45\u2C47\xEC\u0BD7lde\u803B\xF1\u40F1\xE7\u0C43iangle\u0100lr\u2C52\u2C5Ceft\u0100;e\u0C1A\u2C5A\xF1\u0C26ight\u0100;e\u0CCB\u2C65\xF1\u0CD7\u0100;m\u2C6C\u2C6D\u43BD\u0180;es\u2C74\u2C75\u2C79\u4023ro;\u6116p;\u6007\u0480DHadgilrs\u2C8F\u2C94\u2C99\u2C9E\u2CA3\u2CB0\u2CB6\u2CD3\u2CE3ash;\u62ADarr;\u6904p;\uC000\u224D\u20D2ash;\u62AC\u0100et\u2CA8\u2CAC;\uC000\u2265\u20D2;\uC000>\u20D2nfin;\u69DE\u0180Aet\u2CBD\u2CC1\u2CC5rr;\u6902;\uC000\u2264\u20D2\u0100;r\u2CCA\u2CCD\uC000<\u20D2ie;\uC000\u22B4\u20D2\u0100At\u2CD8\u2CDCrr;\u6903rie;\uC000\u22B5\u20D2im;\uC000\u223C\u20D2\u0180Aan\u2CF0\u2CF4\u2D02rr;\u61D6r\u0100hr\u2CFA\u2CFDk;\u6923\u0100;o\u13E7\u13E5ear;\u6927\u1253\u1A95\0\0\0\0\0\0\0\0\0\0\0\0\0\u2D2D\0\u2D38\u2D48\u2D60\u2D65\u2D72\u2D84\u1B07\0\0\u2D8D\u2DAB\0\u2DC8\u2DCE\0\u2DDC\u2E19\u2E2B\u2E3E\u2E43\u0100cs\u2D31\u1A97ute\u803B\xF3\u40F3\u0100iy\u2D3C\u2D45r\u0100;c\u1A9E\u2D42\u803B\xF4\u40F4;\u443E\u0280abios\u1AA0\u2D52\u2D57\u01C8\u2D5Alac;\u4151v;\u6A38old;\u69BClig;\u4153\u0100cr\u2D69\u2D6Dir;\u69BF;\uC000\u{1D52C}\u036F\u2D79\0\0\u2D7C\0\u2D82n;\u42DBave\u803B\xF2\u40F2;\u69C1\u0100bm\u2D88\u0DF4ar;\u69B5\u0200acit\u2D95\u2D98\u2DA5\u2DA8r\xF2\u1A80\u0100ir\u2D9D\u2DA0r;\u69BEoss;\u69BBn\xE5\u0E52;\u69C0\u0180aei\u2DB1\u2DB5\u2DB9cr;\u414Dga;\u43C9\u0180cdn\u2DC0\u2DC5\u01CDron;\u43BF;\u69B6pf;\uC000\u{1D560}\u0180ael\u2DD4\u2DD7\u01D2r;\u69B7rp;\u69B9\u0380;adiosv\u2DEA\u2DEB\u2DEE\u2E08\u2E0D\u2E10\u2E16\u6228r\xF2\u1A86\u0200;efm\u2DF7\u2DF8\u2E02\u2E05\u6A5Dr\u0100;o\u2DFE\u2DFF\u6134f\xBB\u2DFF\u803B\xAA\u40AA\u803B\xBA\u40BAgof;\u62B6r;\u6A56lope;\u6A57;\u6A5B\u0180clo\u2E1F\u2E21\u2E27\xF2\u2E01ash\u803B\xF8\u40F8l;\u6298i\u016C\u2E2F\u2E34de\u803B\xF5\u40F5es\u0100;a\u01DB\u2E3As;\u6A36ml\u803B\xF6\u40F6bar;\u633D\u0AE1\u2E5E\0\u2E7D\0\u2E80\u2E9D\0\u2EA2\u2EB9\0\0\u2ECB\u0E9C\0\u2F13\0\0\u2F2B\u2FBC\0\u2FC8r\u0200;ast\u0403\u2E67\u2E72\u0E85\u8100\xB6;l\u2E6D\u2E6E\u40B6le\xEC\u0403\u0269\u2E78\0\0\u2E7Bm;\u6AF3;\u6AFDy;\u443Fr\u0280cimpt\u2E8B\u2E8F\u2E93\u1865\u2E97nt;\u4025od;\u402Eil;\u6030enk;\u6031r;\uC000\u{1D52D}\u0180imo\u2EA8\u2EB0\u2EB4\u0100;v\u2EAD\u2EAE\u43C6;\u43D5ma\xF4\u0A76ne;\u660E\u0180;tv\u2EBF\u2EC0\u2EC8\u43C0chfork\xBB\u1FFD;\u43D6\u0100au\u2ECF\u2EDFn\u0100ck\u2ED5\u2EDDk\u0100;h\u21F4\u2EDB;\u610E\xF6\u21F4s\u0480;abcdemst\u2EF3\u2EF4\u1908\u2EF9\u2EFD\u2F04\u2F06\u2F0A\u2F0E\u402Bcir;\u6A23ir;\u6A22\u0100ou\u1D40\u2F02;\u6A25;\u6A72n\u80BB\xB1\u0E9Dim;\u6A26wo;\u6A27\u0180ipu\u2F19\u2F20\u2F25ntint;\u6A15f;\uC000\u{1D561}nd\u803B\xA3\u40A3\u0500;Eaceinosu\u0EC8\u2F3F\u2F41\u2F44\u2F47\u2F81\u2F89\u2F92\u2F7E\u2FB6;\u6AB3p;\u6AB7u\xE5\u0ED9\u0100;c\u0ECE\u2F4C\u0300;acens\u0EC8\u2F59\u2F5F\u2F66\u2F68\u2F7Eppro\xF8\u2F43urlye\xF1\u0ED9\xF1\u0ECE\u0180aes\u2F6F\u2F76\u2F7Approx;\u6AB9qq;\u6AB5im;\u62E8i\xED\u0EDFme\u0100;s\u2F88\u0EAE\u6032\u0180Eas\u2F78\u2F90\u2F7A\xF0\u2F75\u0180dfp\u0EEC\u2F99\u2FAF\u0180als\u2FA0\u2FA5\u2FAAlar;\u632Eine;\u6312urf;\u6313\u0100;t\u0EFB\u2FB4\xEF\u0EFBrel;\u62B0\u0100ci\u2FC0\u2FC5r;\uC000\u{1D4C5};\u43C8ncsp;\u6008\u0300fiopsu\u2FDA\u22E2\u2FDF\u2FE5\u2FEB\u2FF1r;\uC000\u{1D52E}pf;\uC000\u{1D562}rime;\u6057cr;\uC000\u{1D4C6}\u0180aeo\u2FF8\u3009\u3013t\u0100ei\u2FFE\u3005rnion\xF3\u06B0nt;\u6A16st\u0100;e\u3010\u3011\u403F\xF1\u1F19\xF4\u0F14\u0A80ABHabcdefhilmnoprstux\u3040\u3051\u3055\u3059\u30E0\u310E\u312B\u3147\u3162\u3172\u318E\u3206\u3215\u3224\u3229\u3258\u326E\u3272\u3290\u32B0\u32B7\u0180art\u3047\u304A\u304Cr\xF2\u10B3\xF2\u03DDail;\u691Car\xF2\u1C65ar;\u6964\u0380cdenqrt\u3068\u3075\u3078\u307F\u308F\u3094\u30CC\u0100eu\u306D\u3071;\uC000\u223D\u0331te;\u4155i\xE3\u116Emptyv;\u69B3g\u0200;del\u0FD1\u3089\u308B\u308D;\u6992;\u69A5\xE5\u0FD1uo\u803B\xBB\u40BBr\u0580;abcfhlpstw\u0FDC\u30AC\u30AF\u30B7\u30B9\u30BC\u30BE\u30C0\u30C3\u30C7\u30CAp;\u6975\u0100;f\u0FE0\u30B4s;\u6920;\u6933s;\u691E\xEB\u225D\xF0\u272El;\u6945im;\u6974l;\u61A3;\u619D\u0100ai\u30D1\u30D5il;\u691Ao\u0100;n\u30DB\u30DC\u6236al\xF3\u0F1E\u0180abr\u30E7\u30EA\u30EEr\xF2\u17E5rk;\u6773\u0100ak\u30F3\u30FDc\u0100ek\u30F9\u30FB;\u407D;\u405D\u0100es\u3102\u3104;\u698Cl\u0100du\u310A\u310C;\u698E;\u6990\u0200aeuy\u3117\u311C\u3127\u3129ron;\u4159\u0100di\u3121\u3125il;\u4157\xEC\u0FF2\xE2\u30FA;\u4440\u0200clqs\u3134\u3137\u313D\u3144a;\u6937dhar;\u6969uo\u0100;r\u020E\u020Dh;\u61B3\u0180acg\u314E\u315F\u0F44l\u0200;ips\u0F78\u3158\u315B\u109Cn\xE5\u10BBar\xF4\u0FA9t;\u65AD\u0180ilr\u3169\u1023\u316Esht;\u697D;\uC000\u{1D52F}\u0100ao\u3177\u3186r\u0100du\u317D\u317F\xBB\u047B\u0100;l\u1091\u3184;\u696C\u0100;v\u318B\u318C\u43C1;\u43F1\u0180gns\u3195\u31F9\u31FCht\u0300ahlrst\u31A4\u31B0\u31C2\u31D8\u31E4\u31EErrow\u0100;t\u0FDC\u31ADa\xE9\u30C8arpoon\u0100du\u31BB\u31BFow\xEE\u317Ep\xBB\u1092eft\u0100ah\u31CA\u31D0rrow\xF3\u0FEAarpoon\xF3\u0551ightarrows;\u61C9quigarro\xF7\u30CBhreetimes;\u62CCg;\u42DAingdotse\xF1\u1F32\u0180ahm\u320D\u3210\u3213r\xF2\u0FEAa\xF2\u0551;\u600Foust\u0100;a\u321E\u321F\u63B1che\xBB\u321Fmid;\u6AEE\u0200abpt\u3232\u323D\u3240\u3252\u0100nr\u3237\u323Ag;\u67EDr;\u61FEr\xEB\u1003\u0180afl\u3247\u324A\u324Er;\u6986;\uC000\u{1D563}us;\u6A2Eimes;\u6A35\u0100ap\u325D\u3267r\u0100;g\u3263\u3264\u4029t;\u6994olint;\u6A12ar\xF2\u31E3\u0200achq\u327B\u3280\u10BC\u3285quo;\u603Ar;\uC000\u{1D4C7}\u0100bu\u30FB\u328Ao\u0100;r\u0214\u0213\u0180hir\u3297\u329B\u32A0re\xE5\u31F8mes;\u62CAi\u0200;efl\u32AA\u1059\u1821\u32AB\u65B9tri;\u69CEluhar;\u6968;\u611E\u0D61\u32D5\u32DB\u32DF\u332C\u3338\u3371\0\u337A\u33A4\0\0\u33EC\u33F0\0\u3428\u3448\u345A\u34AD\u34B1\u34CA\u34F1\0\u3616\0\0\u3633cute;\u415Bqu\xEF\u27BA\u0500;Eaceinpsy\u11ED\u32F3\u32F5\u32FF\u3302\u330B\u330F\u331F\u3326\u3329;\u6AB4\u01F0\u32FA\0\u32FC;\u6AB8on;\u4161u\xE5\u11FE\u0100;d\u11F3\u3307il;\u415Frc;\u415D\u0180Eas\u3316\u3318\u331B;\u6AB6p;\u6ABAim;\u62E9olint;\u6A13i\xED\u1204;\u4441ot\u0180;be\u3334\u1D47\u3335\u62C5;\u6A66\u0380Aacmstx\u3346\u334A\u3357\u335B\u335E\u3363\u336Drr;\u61D8r\u0100hr\u3350\u3352\xEB\u2228\u0100;o\u0A36\u0A34t\u803B\xA7\u40A7i;\u403Bwar;\u6929m\u0100in\u3369\xF0nu\xF3\xF1t;\u6736r\u0100;o\u3376\u2055\uC000\u{1D530}\u0200acoy\u3382\u3386\u3391\u33A0rp;\u666F\u0100hy\u338B\u338Fcy;\u4449;\u4448rt\u026D\u3399\0\0\u339Ci\xE4\u1464ara\xEC\u2E6F\u803B\xAD\u40AD\u0100gm\u33A8\u33B4ma\u0180;fv\u33B1\u33B2\u33B2\u43C3;\u43C2\u0400;deglnpr\u12AB\u33C5\u33C9\u33CE\u33D6\u33DE\u33E1\u33E6ot;\u6A6A\u0100;q\u12B1\u12B0\u0100;E\u33D3\u33D4\u6A9E;\u6AA0\u0100;E\u33DB\u33DC\u6A9D;\u6A9Fe;\u6246lus;\u6A24arr;\u6972ar\xF2\u113D\u0200aeit\u33F8\u3408\u340F\u3417\u0100ls\u33FD\u3404lsetm\xE9\u336Ahp;\u6A33parsl;\u69E4\u0100dl\u1463\u3414e;\u6323\u0100;e\u341C\u341D\u6AAA\u0100;s\u3422\u3423\u6AAC;\uC000\u2AAC\uFE00\u0180flp\u342E\u3433\u3442tcy;\u444C\u0100;b\u3438\u3439\u402F\u0100;a\u343E\u343F\u69C4r;\u633Ff;\uC000\u{1D564}a\u0100dr\u344D\u0402es\u0100;u\u3454\u3455\u6660it\xBB\u3455\u0180csu\u3460\u3479\u349F\u0100au\u3465\u346Fp\u0100;s\u1188\u346B;\uC000\u2293\uFE00p\u0100;s\u11B4\u3475;\uC000\u2294\uFE00u\u0100bp\u347F\u348F\u0180;es\u1197\u119C\u3486et\u0100;e\u1197\u348D\xF1\u119D\u0180;es\u11A8\u11AD\u3496et\u0100;e\u11A8\u349D\xF1\u11AE\u0180;af\u117B\u34A6\u05B0r\u0165\u34AB\u05B1\xBB\u117Car\xF2\u1148\u0200cemt\u34B9\u34BE\u34C2\u34C5r;\uC000\u{1D4C8}tm\xEE\xF1i\xEC\u3415ar\xE6\u11BE\u0100ar\u34CE\u34D5r\u0100;f\u34D4\u17BF\u6606\u0100an\u34DA\u34EDight\u0100ep\u34E3\u34EApsilo\xEE\u1EE0h\xE9\u2EAFs\xBB\u2852\u0280bcmnp\u34FB\u355E\u1209\u358B\u358E\u0480;Edemnprs\u350E\u350F\u3511\u3515\u351E\u3523\u352C\u3531\u3536\u6282;\u6AC5ot;\u6ABD\u0100;d\u11DA\u351Aot;\u6AC3ult;\u6AC1\u0100Ee\u3528\u352A;\u6ACB;\u628Alus;\u6ABFarr;\u6979\u0180eiu\u353D\u3552\u3555t\u0180;en\u350E\u3545\u354Bq\u0100;q\u11DA\u350Feq\u0100;q\u352B\u3528m;\u6AC7\u0100bp\u355A\u355C;\u6AD5;\u6AD3c\u0300;acens\u11ED\u356C\u3572\u3579\u357B\u3326ppro\xF8\u32FAurlye\xF1\u11FE\xF1\u11F3\u0180aes\u3582\u3588\u331Bppro\xF8\u331Aq\xF1\u3317g;\u666A\u0680123;Edehlmnps\u35A9\u35AC\u35AF\u121C\u35B2\u35B4\u35C0\u35C9\u35D5\u35DA\u35DF\u35E8\u35ED\u803B\xB9\u40B9\u803B\xB2\u40B2\u803B\xB3\u40B3;\u6AC6\u0100os\u35B9\u35BCt;\u6ABEub;\u6AD8\u0100;d\u1222\u35C5ot;\u6AC4s\u0100ou\u35CF\u35D2l;\u67C9b;\u6AD7arr;\u697Bult;\u6AC2\u0100Ee\u35E4\u35E6;\u6ACC;\u628Blus;\u6AC0\u0180eiu\u35F4\u3609\u360Ct\u0180;en\u121C\u35FC\u3602q\u0100;q\u1222\u35B2eq\u0100;q\u35E7\u35E4m;\u6AC8\u0100bp\u3611\u3613;\u6AD4;\u6AD6\u0180Aan\u361C\u3620\u362Drr;\u61D9r\u0100hr\u3626\u3628\xEB\u222E\u0100;o\u0A2B\u0A29war;\u692Alig\u803B\xDF\u40DF\u0BE1\u3651\u365D\u3660\u12CE\u3673\u3679\0\u367E\u36C2\0\0\0\0\0\u36DB\u3703\0\u3709\u376C\0\0\0\u3787\u0272\u3656\0\0\u365Bget;\u6316;\u43C4r\xEB\u0E5F\u0180aey\u3666\u366B\u3670ron;\u4165dil;\u4163;\u4442lrec;\u6315r;\uC000\u{1D531}\u0200eiko\u3686\u369D\u36B5\u36BC\u01F2\u368B\0\u3691e\u01004f\u1284\u1281a\u0180;sv\u3698\u3699\u369B\u43B8ym;\u43D1\u0100cn\u36A2\u36B2k\u0100as\u36A8\u36AEppro\xF8\u12C1im\xBB\u12ACs\xF0\u129E\u0100as\u36BA\u36AE\xF0\u12C1rn\u803B\xFE\u40FE\u01EC\u031F\u36C6\u22E7es\u8180\xD7;bd\u36CF\u36D0\u36D8\u40D7\u0100;a\u190F\u36D5r;\u6A31;\u6A30\u0180eps\u36E1\u36E3\u3700\xE1\u2A4D\u0200;bcf\u0486\u36EC\u36F0\u36F4ot;\u6336ir;\u6AF1\u0100;o\u36F9\u36FC\uC000\u{1D565}rk;\u6ADA\xE1\u3362rime;\u6034\u0180aip\u370F\u3712\u3764d\xE5\u1248\u0380adempst\u3721\u374D\u3740\u3751\u3757\u375C\u375Fngle\u0280;dlqr\u3730\u3731\u3736\u3740\u3742\u65B5own\xBB\u1DBBeft\u0100;e\u2800\u373E\xF1\u092E;\u625Cight\u0100;e\u32AA\u374B\xF1\u105Aot;\u65ECinus;\u6A3Alus;\u6A39b;\u69CDime;\u6A3Bezium;\u63E2\u0180cht\u3772\u377D\u3781\u0100ry\u3777\u377B;\uC000\u{1D4C9};\u4446cy;\u445Brok;\u4167\u0100io\u378B\u378Ex\xF4\u1777head\u0100lr\u3797\u37A0eftarro\xF7\u084Fightarrow\xBB\u0F5D\u0900AHabcdfghlmoprstuw\u37D0\u37D3\u37D7\u37E4\u37F0\u37FC\u380E\u381C\u3823\u3834\u3851\u385D\u386B\u38A9\u38CC\u38D2\u38EA\u38F6r\xF2\u03EDar;\u6963\u0100cr\u37DC\u37E2ute\u803B\xFA\u40FA\xF2\u1150r\u01E3\u37EA\0\u37EDy;\u445Eve;\u416D\u0100iy\u37F5\u37FArc\u803B\xFB\u40FB;\u4443\u0180abh\u3803\u3806\u380Br\xF2\u13ADlac;\u4171a\xF2\u13C3\u0100ir\u3813\u3818sht;\u697E;\uC000\u{1D532}rave\u803B\xF9\u40F9\u0161\u3827\u3831r\u0100lr\u382C\u382E\xBB\u0957\xBB\u1083lk;\u6580\u0100ct\u3839\u384D\u026F\u383F\0\0\u384Arn\u0100;e\u3845\u3846\u631Cr\xBB\u3846op;\u630Fri;\u65F8\u0100al\u3856\u385Acr;\u416B\u80BB\xA8\u0349\u0100gp\u3862\u3866on;\u4173f;\uC000\u{1D566}\u0300adhlsu\u114B\u3878\u387D\u1372\u3891\u38A0own\xE1\u13B3arpoon\u0100lr\u3888\u388Cef\xF4\u382Digh\xF4\u382Fi\u0180;hl\u3899\u389A\u389C\u43C5\xBB\u13FAon\xBB\u389Aparrows;\u61C8\u0180cit\u38B0\u38C4\u38C8\u026F\u38B6\0\0\u38C1rn\u0100;e\u38BC\u38BD\u631Dr\xBB\u38BDop;\u630Eng;\u416Fri;\u65F9cr;\uC000\u{1D4CA}\u0180dir\u38D9\u38DD\u38E2ot;\u62F0lde;\u4169i\u0100;f\u3730\u38E8\xBB\u1813\u0100am\u38EF\u38F2r\xF2\u38A8l\u803B\xFC\u40FCangle;\u69A7\u0780ABDacdeflnoprsz\u391C\u391F\u3929\u392D\u39B5\u39B8\u39BD\u39DF\u39E4\u39E8\u39F3\u39F9\u39FD\u3A01\u3A20r\xF2\u03F7ar\u0100;v\u3926\u3927\u6AE8;\u6AE9as\xE8\u03E1\u0100nr\u3932\u3937grt;\u699C\u0380eknprst\u34E3\u3946\u394B\u3952\u395D\u3964\u3996app\xE1\u2415othin\xE7\u1E96\u0180hir\u34EB\u2EC8\u3959op\xF4\u2FB5\u0100;h\u13B7\u3962\xEF\u318D\u0100iu\u3969\u396Dgm\xE1\u33B3\u0100bp\u3972\u3984setneq\u0100;q\u397D\u3980\uC000\u228A\uFE00;\uC000\u2ACB\uFE00setneq\u0100;q\u398F\u3992\uC000\u228B\uFE00;\uC000\u2ACC\uFE00\u0100hr\u399B\u399Fet\xE1\u369Ciangle\u0100lr\u39AA\u39AFeft\xBB\u0925ight\xBB\u1051y;\u4432ash\xBB\u1036\u0180elr\u39C4\u39D2\u39D7\u0180;be\u2DEA\u39CB\u39CFar;\u62BBq;\u625Alip;\u62EE\u0100bt\u39DC\u1468a\xF2\u1469r;\uC000\u{1D533}tr\xE9\u39AEsu\u0100bp\u39EF\u39F1\xBB\u0D1C\xBB\u0D59pf;\uC000\u{1D567}ro\xF0\u0EFBtr\xE9\u39B4\u0100cu\u3A06\u3A0Br;\uC000\u{1D4CB}\u0100bp\u3A10\u3A18n\u0100Ee\u3980\u3A16\xBB\u397En\u0100Ee\u3992\u3A1E\xBB\u3990igzag;\u699A\u0380cefoprs\u3A36\u3A3B\u3A56\u3A5B\u3A54\u3A61\u3A6Airc;\u4175\u0100di\u3A40\u3A51\u0100bg\u3A45\u3A49ar;\u6A5Fe\u0100;q\u15FA\u3A4F;\u6259erp;\u6118r;\uC000\u{1D534}pf;\uC000\u{1D568}\u0100;e\u1479\u3A66at\xE8\u1479cr;\uC000\u{1D4CC}\u0AE3\u178E\u3A87\0\u3A8B\0\u3A90\u3A9B\0\0\u3A9D\u3AA8\u3AAB\u3AAF\0\0\u3AC3\u3ACE\0\u3AD8\u17DC\u17DFtr\xE9\u17D1r;\uC000\u{1D535}\u0100Aa\u3A94\u3A97r\xF2\u03C3r\xF2\u09F6;\u43BE\u0100Aa\u3AA1\u3AA4r\xF2\u03B8r\xF2\u09EBa\xF0\u2713is;\u62FB\u0180dpt\u17A4\u3AB5\u3ABE\u0100fl\u3ABA\u17A9;\uC000\u{1D569}im\xE5\u17B2\u0100Aa\u3AC7\u3ACAr\xF2\u03CEr\xF2\u0A01\u0100cq\u3AD2\u17B8r;\uC000\u{1D4CD}\u0100pt\u17D6\u3ADCr\xE9\u17D4\u0400acefiosu\u3AF0\u3AFD\u3B08\u3B0C\u3B11\u3B15\u3B1B\u3B21c\u0100uy\u3AF6\u3AFBte\u803B\xFD\u40FD;\u444F\u0100iy\u3B02\u3B06rc;\u4177;\u444Bn\u803B\xA5\u40A5r;\uC000\u{1D536}cy;\u4457pf;\uC000\u{1D56A}cr;\uC000\u{1D4CE}\u0100cm\u3B26\u3B29y;\u444El\u803B\xFF\u40FF\u0500acdefhiosw\u3B42\u3B48\u3B54\u3B58\u3B64\u3B69\u3B6D\u3B74\u3B7A\u3B80cute;\u417A\u0100ay\u3B4D\u3B52ron;\u417E;\u4437ot;\u417C\u0100et\u3B5D\u3B61tr\xE6\u155Fa;\u43B6r;\uC000\u{1D537}cy;\u4436grarr;\u61DDpf;\uC000\u{1D56B}cr;\uC000\u{1D4CF}\u0100jn\u3B85\u3B87;\u600Dj;\u600C'.split("").map(e=>e.charCodeAt(0)));var bc,nb=new Map([[0,65533],[128,8364],[130,8218],[131,402],[132,8222],[133,8230],[134,8224],[135,8225],[136,710],[137,8240],[138,352],[139,8249],[140,338],[142,381],[145,8216],[146,8217],[147,8220],[148,8221],[149,8226],[150,8211],[151,8212],[152,732],[153,8482],[154,353],[155,8250],[156,339],[158,382],[159,376]]),c1=(bc=String.fromCodePoint)!==null&&bc!==void 0?bc:function(e){let t="";return e>65535&&(e-=65536,t+=String.fromCharCode(e>>>10&1023|55296),e=56320|e&1023),t+=String.fromCharCode(e),t};function wc(e){var t;return e>=55296&&e<=57343||e>1114111?65533:(t=nb.get(e))!==null&&t!==void 0?t:e}var Qe;(function(e){e[e.NUM=35]="NUM",e[e.SEMI=59]="SEMI",e[e.EQUALS=61]="EQUALS",e[e.ZERO=48]="ZERO",e[e.NINE=57]="NINE",e[e.LOWER_A=97]="LOWER_A",e[e.LOWER_F=102]="LOWER_F",e[e.LOWER_X=120]="LOWER_X",e[e.LOWER_Z=122]="LOWER_Z",e[e.UPPER_A=65]="UPPER_A",e[e.UPPER_F=70]="UPPER_F",e[e.UPPER_Z=90]="UPPER_Z"})(Qe||(Qe={}));var ib=32,Nr;(function(e){e[e.VALUE_LENGTH=49152]="VALUE_LENGTH",e[e.BRANCH_LENGTH=16256]="BRANCH_LENGTH",e[e.JUMP_TABLE=127]="JUMP_TABLE"})(Nr||(Nr={}));function yc(e){return e>=Qe.ZERO&&e<=Qe.NINE}function ob(e){return e>=Qe.UPPER_A&&e<=Qe.UPPER_F||e>=Qe.LOWER_A&&e<=Qe.LOWER_F}function lb(e){return e>=Qe.UPPER_A&&e<=Qe.UPPER_Z||e>=Qe.LOWER_A&&e<=Qe.LOWER_Z||yc(e)}function sb(e){return e===Qe.EQUALS||lb(e)}var Xe;(function(e){e[e.EntityStart=0]="EntityStart",e[e.NumericStart=1]="NumericStart",e[e.NumericDecimal=2]="NumericDecimal",e[e.NumericHex=3]="NumericHex",e[e.NamedEntity=4]="NamedEntity"})(Xe||(Xe={}));var Xt;(function(e){e[e.Legacy=0]="Legacy",e[e.Strict=1]="Strict",e[e.Attribute=2]="Attribute"})(Xt||(Xt={}));var oo=class{constructor(t,r,n){this.decodeTree=t,this.emitCodePoint=r,this.errors=n,this.state=Xe.EntityStart,this.consumed=1,this.result=0,this.treeIndex=0,this.excess=1,this.decodeMode=Xt.Strict}startEntity(t){this.decodeMode=t,this.state=Xe.EntityStart,this.result=0,this.treeIndex=0,this.excess=1,this.consumed=1}write(t,r){switch(this.state){case Xe.EntityStart:return t.charCodeAt(r)===Qe.NUM?(this.state=Xe.NumericStart,this.consumed+=1,this.stateNumericStart(t,r+1)):(this.state=Xe.NamedEntity,this.stateNamedEntity(t,r));case Xe.NumericStart:return this.stateNumericStart(t,r);case Xe.NumericDecimal:return this.stateNumericDecimal(t,r);case Xe.NumericHex:return this.stateNumericHex(t,r);case Xe.NamedEntity:return this.stateNamedEntity(t,r)}}stateNumericStart(t,r){return r>=t.length?-1:(t.charCodeAt(r)|ib)===Qe.LOWER_X?(this.state=Xe.NumericHex,this.consumed+=1,this.stateNumericHex(t,r+1)):(this.state=Xe.NumericDecimal,this.stateNumericDecimal(t,r))}addToNumericResult(t,r,n,a){if(r!==n){let i=n-r;this.result=this.result*Math.pow(a,i)+Number.parseInt(t.substr(r,i),a),this.consumed+=i}}stateNumericHex(t,r){let n=r;for(;r<t.length;){let a=t.charCodeAt(r);if(yc(a)||ob(a))r+=1;else return this.addToNumericResult(t,n,r,16),this.emitNumericEntity(a,3)}return this.addToNumericResult(t,n,r,16),-1}stateNumericDecimal(t,r){let n=r;for(;r<t.length;){let a=t.charCodeAt(r);if(yc(a))r+=1;else return this.addToNumericResult(t,n,r,10),this.emitNumericEntity(a,2)}return this.addToNumericResult(t,n,r,10),-1}emitNumericEntity(t,r){var n;if(this.consumed<=r)return(n=this.errors)===null||n===void 0||n.absenceOfDigitsInNumericCharacterReference(this.consumed),0;if(t===Qe.SEMI)this.consumed+=1;else if(this.decodeMode===Xt.Strict)return 0;return this.emitCodePoint(wc(this.result),this.consumed),this.errors&&(t!==Qe.SEMI&&this.errors.missingSemicolonAfterCharacterReference(),this.errors.validateNumericCharacterReference(this.result)),this.consumed}stateNamedEntity(t,r){let{decodeTree:n}=this,a=n[this.treeIndex],i=(a&Nr.VALUE_LENGTH)>>14;for(;r<t.length;r++,this.excess++){let o=t.charCodeAt(r);if(this.treeIndex=cb(n,a,this.treeIndex+Math.max(1,i),o),this.treeIndex<0)return this.result===0||this.decodeMode===Xt.Attribute&&(i===0||sb(o))?0:this.emitNotTerminatedNamedEntity();if(a=n[this.treeIndex],i=(a&Nr.VALUE_LENGTH)>>14,i!==0){if(o===Qe.SEMI)return this.emitNamedEntityData(this.treeIndex,i,this.consumed+this.excess);this.decodeMode!==Xt.Strict&&(this.result=this.treeIndex,this.consumed+=this.excess,this.excess=0)}}return-1}emitNotTerminatedNamedEntity(){var t;let{result:r,decodeTree:n}=this,a=(n[r]&Nr.VALUE_LENGTH)>>14;return this.emitNamedEntityData(r,a,this.consumed),(t=this.errors)===null||t===void 0||t.missingSemicolonAfterCharacterReference(),this.consumed}emitNamedEntityData(t,r,n){let{decodeTree:a}=this;return this.emitCodePoint(r===1?a[t]&~Nr.VALUE_LENGTH:a[t+1],n),r===3&&this.emitCodePoint(a[t+2],n),n}end(){var t;switch(this.state){case Xe.NamedEntity:return this.result!==0&&(this.decodeMode!==Xt.Attribute||this.result===this.treeIndex)?this.emitNotTerminatedNamedEntity():0;case Xe.NumericDecimal:return this.emitNumericEntity(0,2);case Xe.NumericHex:return this.emitNumericEntity(0,3);case Xe.NumericStart:return(t=this.errors)===null||t===void 0||t.absenceOfDigitsInNumericCharacterReference(this.consumed),0;case Xe.EntityStart:return 0}}};function cb(e,t,r,n){let a=(t&Nr.BRANCH_LENGTH)>>7,i=t&Nr.JUMP_TABLE;if(a===0)return i!==0&&n===i?r:-1;if(i){let s=n-i;return s<0||s>=a?-1:e[r+s]-1}let o=r,l=o+a-1;for(;o<=l;){let s=o+l>>>1,u=e[s];if(u<n)o=s+1;else if(u>n)l=s-1;else return e[s+a]}return-1}var In={};an(In,{ATTRS:()=>Qt,DOCUMENT_MODE:()=>tt,NS:()=>B,NUMBERED_HEADERS:()=>Cn,SPECIAL_ELEMENTS:()=>Tc,TAG_ID:()=>c,TAG_NAMES:()=>M,getTagID:()=>Dr,hasUnescapedText:()=>u1});var B;(function(e){e.HTML="http://www.w3.org/1999/xhtml",e.MATHML="http://www.w3.org/1998/Math/MathML",e.SVG="http://www.w3.org/2000/svg",e.XLINK="http://www.w3.org/1999/xlink",e.XML="http://www.w3.org/XML/1998/namespace",e.XMLNS="http://www.w3.org/2000/xmlns/"})(B||(B={}));var Qt;(function(e){e.TYPE="type",e.ACTION="action",e.ENCODING="encoding",e.PROMPT="prompt",e.NAME="name",e.COLOR="color",e.FACE="face",e.SIZE="size"})(Qt||(Qt={}));var tt;(function(e){e.NO_QUIRKS="no-quirks",e.QUIRKS="quirks",e.LIMITED_QUIRKS="limited-quirks"})(tt||(tt={}));var M;(function(e){e.A="a",e.ADDRESS="address",e.ANNOTATION_XML="annotation-xml",e.APPLET="applet",e.AREA="area",e.ARTICLE="article",e.ASIDE="aside",e.B="b",e.BASE="base",e.BASEFONT="basefont",e.BGSOUND="bgsound",e.BIG="big",e.BLOCKQUOTE="blockquote",e.BODY="body",e.BR="br",e.BUTTON="button",e.CAPTION="caption",e.CENTER="center",e.CODE="code",e.COL="col",e.COLGROUP="colgroup",e.DD="dd",e.DESC="desc",e.DETAILS="details",e.DIALOG="dialog",e.DIR="dir",e.DIV="div",e.DL="dl",e.DT="dt",e.EM="em",e.EMBED="embed",e.FIELDSET="fieldset",e.FIGCAPTION="figcaption",e.FIGURE="figure",e.FONT="font",e.FOOTER="footer",e.FOREIGN_OBJECT="foreignObject",e.FORM="form",e.FRAME="frame",e.FRAMESET="frameset",e.H1="h1",e.H2="h2",e.H3="h3",e.H4="h4",e.H5="h5",e.H6="h6",e.HEAD="head",e.HEADER="header",e.HGROUP="hgroup",e.HR="hr",e.HTML="html",e.I="i",e.IMG="img",e.IMAGE="image",e.INPUT="input",e.IFRAME="iframe",e.KEYGEN="keygen",e.LABEL="label",e.LI="li",e.LINK="link",e.LISTING="listing",e.MAIN="main",e.MALIGNMARK="malignmark",e.MARQUEE="marquee",e.MATH="math",e.MENU="menu",e.META="meta",e.MGLYPH="mglyph",e.MI="mi",e.MO="mo",e.MN="mn",e.MS="ms",e.MTEXT="mtext",e.NAV="nav",e.NOBR="nobr",e.NOFRAMES="noframes",e.NOEMBED="noembed",e.NOSCRIPT="noscript",e.OBJECT="object",e.OL="ol",e.OPTGROUP="optgroup",e.OPTION="option",e.P="p",e.PARAM="param",e.PLAINTEXT="plaintext",e.PRE="pre",e.RB="rb",e.RP="rp",e.RT="rt",e.RTC="rtc",e.RUBY="ruby",e.S="s",e.SCRIPT="script",e.SEARCH="search",e.SECTION="section",e.SELECT="select",e.SOURCE="source",e.SMALL="small",e.SPAN="span",e.STRIKE="strike",e.STRONG="strong",e.STYLE="style",e.SUB="sub",e.SUMMARY="summary",e.SUP="sup",e.TABLE="table",e.TBODY="tbody",e.TEMPLATE="template",e.TEXTAREA="textarea",e.TFOOT="tfoot",e.TD="td",e.TH="th",e.THEAD="thead",e.TITLE="title",e.TR="tr",e.TRACK="track",e.TT="tt",e.U="u",e.UL="ul",e.SVG="svg",e.VAR="var",e.WBR="wbr",e.XMP="xmp"})(M||(M={}));var c;(function(e){e[e.UNKNOWN=0]="UNKNOWN",e[e.A=1]="A",e[e.ADDRESS=2]="ADDRESS",e[e.ANNOTATION_XML=3]="ANNOTATION_XML",e[e.APPLET=4]="APPLET",e[e.AREA=5]="AREA",e[e.ARTICLE=6]="ARTICLE",e[e.ASIDE=7]="ASIDE",e[e.B=8]="B",e[e.BASE=9]="BASE",e[e.BASEFONT=10]="BASEFONT",e[e.BGSOUND=11]="BGSOUND",e[e.BIG=12]="BIG",e[e.BLOCKQUOTE=13]="BLOCKQUOTE",e[e.BODY=14]="BODY",e[e.BR=15]="BR",e[e.BUTTON=16]="BUTTON",e[e.CAPTION=17]="CAPTION",e[e.CENTER=18]="CENTER",e[e.CODE=19]="CODE",e[e.COL=20]="COL",e[e.COLGROUP=21]="COLGROUP",e[e.DD=22]="DD",e[e.DESC=23]="DESC",e[e.DETAILS=24]="DETAILS",e[e.DIALOG=25]="DIALOG",e[e.DIR=26]="DIR",e[e.DIV=27]="DIV",e[e.DL=28]="DL",e[e.DT=29]="DT",e[e.EM=30]="EM",e[e.EMBED=31]="EMBED",e[e.FIELDSET=32]="FIELDSET",e[e.FIGCAPTION=33]="FIGCAPTION",e[e.FIGURE=34]="FIGURE",e[e.FONT=35]="FONT",e[e.FOOTER=36]="FOOTER",e[e.FOREIGN_OBJECT=37]="FOREIGN_OBJECT",e[e.FORM=38]="FORM",e[e.FRAME=39]="FRAME",e[e.FRAMESET=40]="FRAMESET",e[e.H1=41]="H1",e[e.H2=42]="H2",e[e.H3=43]="H3",e[e.H4=44]="H4",e[e.H5=45]="H5",e[e.H6=46]="H6",e[e.HEAD=47]="HEAD",e[e.HEADER=48]="HEADER",e[e.HGROUP=49]="HGROUP",e[e.HR=50]="HR",e[e.HTML=51]="HTML",e[e.I=52]="I",e[e.IMG=53]="IMG",e[e.IMAGE=54]="IMAGE",e[e.INPUT=55]="INPUT",e[e.IFRAME=56]="IFRAME",e[e.KEYGEN=57]="KEYGEN",e[e.LABEL=58]="LABEL",e[e.LI=59]="LI",e[e.LINK=60]="LINK",e[e.LISTING=61]="LISTING",e[e.MAIN=62]="MAIN",e[e.MALIGNMARK=63]="MALIGNMARK",e[e.MARQUEE=64]="MARQUEE",e[e.MATH=65]="MATH",e[e.MENU=66]="MENU",e[e.META=67]="META",e[e.MGLYPH=68]="MGLYPH",e[e.MI=69]="MI",e[e.MO=70]="MO",e[e.MN=71]="MN",e[e.MS=72]="MS",e[e.MTEXT=73]="MTEXT",e[e.NAV=74]="NAV",e[e.NOBR=75]="NOBR",e[e.NOFRAMES=76]="NOFRAMES",e[e.NOEMBED=77]="NOEMBED",e[e.NOSCRIPT=78]="NOSCRIPT",e[e.OBJECT=79]="OBJECT",e[e.OL=80]="OL",e[e.OPTGROUP=81]="OPTGROUP",e[e.OPTION=82]="OPTION",e[e.P=83]="P",e[e.PARAM=84]="PARAM",e[e.PLAINTEXT=85]="PLAINTEXT",e[e.PRE=86]="PRE",e[e.RB=87]="RB",e[e.RP=88]="RP",e[e.RT=89]="RT",e[e.RTC=90]="RTC",e[e.RUBY=91]="RUBY",e[e.S=92]="S",e[e.SCRIPT=93]="SCRIPT",e[e.SEARCH=94]="SEARCH",e[e.SECTION=95]="SECTION",e[e.SELECT=96]="SELECT",e[e.SOURCE=97]="SOURCE",e[e.SMALL=98]="SMALL",e[e.SPAN=99]="SPAN",e[e.STRIKE=100]="STRIKE",e[e.STRONG=101]="STRONG",e[e.STYLE=102]="STYLE",e[e.SUB=103]="SUB",e[e.SUMMARY=104]="SUMMARY",e[e.SUP=105]="SUP",e[e.TABLE=106]="TABLE",e[e.TBODY=107]="TBODY",e[e.TEMPLATE=108]="TEMPLATE",e[e.TEXTAREA=109]="TEXTAREA",e[e.TFOOT=110]="TFOOT",e[e.TD=111]="TD",e[e.TH=112]="TH",e[e.THEAD=113]="THEAD",e[e.TITLE=114]="TITLE",e[e.TR=115]="TR",e[e.TRACK=116]="TRACK",e[e.TT=117]="TT",e[e.U=118]="U",e[e.UL=119]="UL",e[e.SVG=120]="SVG",e[e.VAR=121]="VAR",e[e.WBR=122]="WBR",e[e.XMP=123]="XMP"})(c||(c={}));var ub=new Map([[M.A,c.A],[M.ADDRESS,c.ADDRESS],[M.ANNOTATION_XML,c.ANNOTATION_XML],[M.APPLET,c.APPLET],[M.AREA,c.AREA],[M.ARTICLE,c.ARTICLE],[M.ASIDE,c.ASIDE],[M.B,c.B],[M.BASE,c.BASE],[M.BASEFONT,c.BASEFONT],[M.BGSOUND,c.BGSOUND],[M.BIG,c.BIG],[M.BLOCKQUOTE,c.BLOCKQUOTE],[M.BODY,c.BODY],[M.BR,c.BR],[M.BUTTON,c.BUTTON],[M.CAPTION,c.CAPTION],[M.CENTER,c.CENTER],[M.CODE,c.CODE],[M.COL,c.COL],[M.COLGROUP,c.COLGROUP],[M.DD,c.DD],[M.DESC,c.DESC],[M.DETAILS,c.DETAILS],[M.DIALOG,c.DIALOG],[M.DIR,c.DIR],[M.DIV,c.DIV],[M.DL,c.DL],[M.DT,c.DT],[M.EM,c.EM],[M.EMBED,c.EMBED],[M.FIELDSET,c.FIELDSET],[M.FIGCAPTION,c.FIGCAPTION],[M.FIGURE,c.FIGURE],[M.FONT,c.FONT],[M.FOOTER,c.FOOTER],[M.FOREIGN_OBJECT,c.FOREIGN_OBJECT],[M.FORM,c.FORM],[M.FRAME,c.FRAME],[M.FRAMESET,c.FRAMESET],[M.H1,c.H1],[M.H2,c.H2],[M.H3,c.H3],[M.H4,c.H4],[M.H5,c.H5],[M.H6,c.H6],[M.HEAD,c.HEAD],[M.HEADER,c.HEADER],[M.HGROUP,c.HGROUP],[M.HR,c.HR],[M.HTML,c.HTML],[M.I,c.I],[M.IMG,c.IMG],[M.IMAGE,c.IMAGE],[M.INPUT,c.INPUT],[M.IFRAME,c.IFRAME],[M.KEYGEN,c.KEYGEN],[M.LABEL,c.LABEL],[M.LI,c.LI],[M.LINK,c.LINK],[M.LISTING,c.LISTING],[M.MAIN,c.MAIN],[M.MALIGNMARK,c.MALIGNMARK],[M.MARQUEE,c.MARQUEE],[M.MATH,c.MATH],[M.MENU,c.MENU],[M.META,c.META],[M.MGLYPH,c.MGLYPH],[M.MI,c.MI],[M.MO,c.MO],[M.MN,c.MN],[M.MS,c.MS],[M.MTEXT,c.MTEXT],[M.NAV,c.NAV],[M.NOBR,c.NOBR],[M.NOFRAMES,c.NOFRAMES],[M.NOEMBED,c.NOEMBED],[M.NOSCRIPT,c.NOSCRIPT],[M.OBJECT,c.OBJECT],[M.OL,c.OL],[M.OPTGROUP,c.OPTGROUP],[M.OPTION,c.OPTION],[M.P,c.P],[M.PARAM,c.PARAM],[M.PLAINTEXT,c.PLAINTEXT],[M.PRE,c.PRE],[M.RB,c.RB],[M.RP,c.RP],[M.RT,c.RT],[M.RTC,c.RTC],[M.RUBY,c.RUBY],[M.S,c.S],[M.SCRIPT,c.SCRIPT],[M.SEARCH,c.SEARCH],[M.SECTION,c.SECTION],[M.SELECT,c.SELECT],[M.SOURCE,c.SOURCE],[M.SMALL,c.SMALL],[M.SPAN,c.SPAN],[M.STRIKE,c.STRIKE],[M.STRONG,c.STRONG],[M.STYLE,c.STYLE],[M.SUB,c.SUB],[M.SUMMARY,c.SUMMARY],[M.SUP,c.SUP],[M.TABLE,c.TABLE],[M.TBODY,c.TBODY],[M.TEMPLATE,c.TEMPLATE],[M.TEXTAREA,c.TEXTAREA],[M.TFOOT,c.TFOOT],[M.TD,c.TD],[M.TH,c.TH],[M.THEAD,c.THEAD],[M.TITLE,c.TITLE],[M.TR,c.TR],[M.TRACK,c.TRACK],[M.TT,c.TT],[M.U,c.U],[M.UL,c.UL],[M.SVG,c.SVG],[M.VAR,c.VAR],[M.WBR,c.WBR],[M.XMP,c.XMP]]);function Dr(e){var t;return(t=ub.get(e))!==null&&t!==void 0?t:c.UNKNOWN}var q=c,Tc={[B.HTML]:new Set([q.ADDRESS,q.APPLET,q.AREA,q.ARTICLE,q.ASIDE,q.BASE,q.BASEFONT,q.BGSOUND,q.BLOCKQUOTE,q.BODY,q.BR,q.BUTTON,q.CAPTION,q.CENTER,q.COL,q.COLGROUP,q.DD,q.DETAILS,q.DIR,q.DIV,q.DL,q.DT,q.EMBED,q.FIELDSET,q.FIGCAPTION,q.FIGURE,q.FOOTER,q.FORM,q.FRAME,q.FRAMESET,q.H1,q.H2,q.H3,q.H4,q.H5,q.H6,q.HEAD,q.HEADER,q.HGROUP,q.HR,q.HTML,q.IFRAME,q.IMG,q.INPUT,q.LI,q.LINK,q.LISTING,q.MAIN,q.MARQUEE,q.MENU,q.META,q.NAV,q.NOEMBED,q.NOFRAMES,q.NOSCRIPT,q.OBJECT,q.OL,q.P,q.PARAM,q.PLAINTEXT,q.PRE,q.SCRIPT,q.SECTION,q.SELECT,q.SOURCE,q.STYLE,q.SUMMARY,q.TABLE,q.TBODY,q.TD,q.TEMPLATE,q.TEXTAREA,q.TFOOT,q.TH,q.THEAD,q.TITLE,q.TR,q.TRACK,q.UL,q.WBR,q.XMP]),[B.MATHML]:new Set([q.MI,q.MO,q.MN,q.MS,q.MTEXT,q.ANNOTATION_XML]),[B.SVG]:new Set([q.TITLE,q.FOREIGN_OBJECT,q.DESC]),[B.XLINK]:new Set,[B.XML]:new Set,[B.XMLNS]:new Set},Cn=new Set([q.H1,q.H2,q.H3,q.H4,q.H5,q.H6]),pb=new Set([M.STYLE,M.SCRIPT,M.XMP,M.IFRAME,M.NOEMBED,M.NOFRAMES,M.PLAINTEXT]);function u1(e,t){return pb.has(e)||t&&e===M.NOSCRIPT}var T;(function(e){e[e.DATA=0]="DATA",e[e.RCDATA=1]="RCDATA",e[e.RAWTEXT=2]="RAWTEXT",e[e.SCRIPT_DATA=3]="SCRIPT_DATA",e[e.PLAINTEXT=4]="PLAINTEXT",e[e.TAG_OPEN=5]="TAG_OPEN",e[e.END_TAG_OPEN=6]="END_TAG_OPEN",e[e.TAG_NAME=7]="TAG_NAME",e[e.RCDATA_LESS_THAN_SIGN=8]="RCDATA_LESS_THAN_SIGN",e[e.RCDATA_END_TAG_OPEN=9]="RCDATA_END_TAG_OPEN",e[e.RCDATA_END_TAG_NAME=10]="RCDATA_END_TAG_NAME",e[e.RAWTEXT_LESS_THAN_SIGN=11]="RAWTEXT_LESS_THAN_SIGN",e[e.RAWTEXT_END_TAG_OPEN=12]="RAWTEXT_END_TAG_OPEN",e[e.RAWTEXT_END_TAG_NAME=13]="RAWTEXT_END_TAG_NAME",e[e.SCRIPT_DATA_LESS_THAN_SIGN=14]="SCRIPT_DATA_LESS_THAN_SIGN",e[e.SCRIPT_DATA_END_TAG_OPEN=15]="SCRIPT_DATA_END_TAG_OPEN",e[e.SCRIPT_DATA_END_TAG_NAME=16]="SCRIPT_DATA_END_TAG_NAME",e[e.SCRIPT_DATA_ESCAPE_START=17]="SCRIPT_DATA_ESCAPE_START",e[e.SCRIPT_DATA_ESCAPE_START_DASH=18]="SCRIPT_DATA_ESCAPE_START_DASH",e[e.SCRIPT_DATA_ESCAPED=19]="SCRIPT_DATA_ESCAPED",e[e.SCRIPT_DATA_ESCAPED_DASH=20]="SCRIPT_DATA_ESCAPED_DASH",e[e.SCRIPT_DATA_ESCAPED_DASH_DASH=21]="SCRIPT_DATA_ESCAPED_DASH_DASH",e[e.SCRIPT_DATA_ESCAPED_LESS_THAN_SIGN=22]="SCRIPT_DATA_ESCAPED_LESS_THAN_SIGN",e[e.SCRIPT_DATA_ESCAPED_END_TAG_OPEN=23]="SCRIPT_DATA_ESCAPED_END_TAG_OPEN",e[e.SCRIPT_DATA_ESCAPED_END_TAG_NAME=24]="SCRIPT_DATA_ESCAPED_END_TAG_NAME",e[e.SCRIPT_DATA_DOUBLE_ESCAPE_START=25]="SCRIPT_DATA_DOUBLE_ESCAPE_START",e[e.SCRIPT_DATA_DOUBLE_ESCAPED=26]="SCRIPT_DATA_DOUBLE_ESCAPED",e[e.SCRIPT_DATA_DOUBLE_ESCAPED_DASH=27]="SCRIPT_DATA_DOUBLE_ESCAPED_DASH",e[e.SCRIPT_DATA_DOUBLE_ESCAPED_DASH_DASH=28]="SCRIPT_DATA_DOUBLE_ESCAPED_DASH_DASH",e[e.SCRIPT_DATA_DOUBLE_ESCAPED_LESS_THAN_SIGN=29]="SCRIPT_DATA_DOUBLE_ESCAPED_LESS_THAN_SIGN",e[e.SCRIPT_DATA_DOUBLE_ESCAPE_END=30]="SCRIPT_DATA_DOUBLE_ESCAPE_END",e[e.BEFORE_ATTRIBUTE_NAME=31]="BEFORE_ATTRIBUTE_NAME",e[e.ATTRIBUTE_NAME=32]="ATTRIBUTE_NAME",e[e.AFTER_ATTRIBUTE_NAME=33]="AFTER_ATTRIBUTE_NAME",e[e.BEFORE_ATTRIBUTE_VALUE=34]="BEFORE_ATTRIBUTE_VALUE",e[e.ATTRIBUTE_VALUE_DOUBLE_QUOTED=35]="ATTRIBUTE_VALUE_DOUBLE_QUOTED",e[e.ATTRIBUTE_VALUE_SINGLE_QUOTED=36]="ATTRIBUTE_VALUE_SINGLE_QUOTED",e[e.ATTRIBUTE_VALUE_UNQUOTED=37]="ATTRIBUTE_VALUE_UNQUOTED",e[e.AFTER_ATTRIBUTE_VALUE_QUOTED=38]="AFTER_ATTRIBUTE_VALUE_QUOTED",e[e.SELF_CLOSING_START_TAG=39]="SELF_CLOSING_START_TAG",e[e.BOGUS_COMMENT=40]="BOGUS_COMMENT",e[e.MARKUP_DECLARATION_OPEN=41]="MARKUP_DECLARATION_OPEN",e[e.COMMENT_START=42]="COMMENT_START",e[e.COMMENT_START_DASH=43]="COMMENT_START_DASH",e[e.COMMENT=44]="COMMENT",e[e.COMMENT_LESS_THAN_SIGN=45]="COMMENT_LESS_THAN_SIGN",e[e.COMMENT_LESS_THAN_SIGN_BANG=46]="COMMENT_LESS_THAN_SIGN_BANG",e[e.COMMENT_LESS_THAN_SIGN_BANG_DASH=47]="COMMENT_LESS_THAN_SIGN_BANG_DASH",e[e.COMMENT_LESS_THAN_SIGN_BANG_DASH_DASH=48]="COMMENT_LESS_THAN_SIGN_BANG_DASH_DASH",e[e.COMMENT_END_DASH=49]="COMMENT_END_DASH",e[e.COMMENT_END=50]="COMMENT_END",e[e.COMMENT_END_BANG=51]="COMMENT_END_BANG",e[e.DOCTYPE=52]="DOCTYPE",e[e.BEFORE_DOCTYPE_NAME=53]="BEFORE_DOCTYPE_NAME",e[e.DOCTYPE_NAME=54]="DOCTYPE_NAME",e[e.AFTER_DOCTYPE_NAME=55]="AFTER_DOCTYPE_NAME",e[e.AFTER_DOCTYPE_PUBLIC_KEYWORD=56]="AFTER_DOCTYPE_PUBLIC_KEYWORD",e[e.BEFORE_DOCTYPE_PUBLIC_IDENTIFIER=57]="BEFORE_DOCTYPE_PUBLIC_IDENTIFIER",e[e.DOCTYPE_PUBLIC_IDENTIFIER_DOUBLE_QUOTED=58]="DOCTYPE_PUBLIC_IDENTIFIER_DOUBLE_QUOTED",e[e.DOCTYPE_PUBLIC_IDENTIFIER_SINGLE_QUOTED=59]="DOCTYPE_PUBLIC_IDENTIFIER_SINGLE_QUOTED",e[e.AFTER_DOCTYPE_PUBLIC_IDENTIFIER=60]="AFTER_DOCTYPE_PUBLIC_IDENTIFIER",e[e.BETWEEN_DOCTYPE_PUBLIC_AND_SYSTEM_IDENTIFIERS=61]="BETWEEN_DOCTYPE_PUBLIC_AND_SYSTEM_IDENTIFIERS",e[e.AFTER_DOCTYPE_SYSTEM_KEYWORD=62]="AFTER_DOCTYPE_SYSTEM_KEYWORD",e[e.BEFORE_DOCTYPE_SYSTEM_IDENTIFIER=63]="BEFORE_DOCTYPE_SYSTEM_IDENTIFIER",e[e.DOCTYPE_SYSTEM_IDENTIFIER_DOUBLE_QUOTED=64]="DOCTYPE_SYSTEM_IDENTIFIER_DOUBLE_QUOTED",e[e.DOCTYPE_SYSTEM_IDENTIFIER_SINGLE_QUOTED=65]="DOCTYPE_SYSTEM_IDENTIFIER_SINGLE_QUOTED",e[e.AFTER_DOCTYPE_SYSTEM_IDENTIFIER=66]="AFTER_DOCTYPE_SYSTEM_IDENTIFIER",e[e.BOGUS_DOCTYPE=67]="BOGUS_DOCTYPE",e[e.CDATA_SECTION=68]="CDATA_SECTION",e[e.CDATA_SECTION_BRACKET=69]="CDATA_SECTION_BRACKET",e[e.CDATA_SECTION_END=70]="CDATA_SECTION_END",e[e.CHARACTER_REFERENCE=71]="CHARACTER_REFERENCE",e[e.AMBIGUOUS_AMPERSAND=72]="AMBIGUOUS_AMPERSAND"})(T||(T={}));var Ie={DATA:T.DATA,RCDATA:T.RCDATA,RAWTEXT:T.RAWTEXT,SCRIPT_DATA:T.SCRIPT_DATA,PLAINTEXT:T.PLAINTEXT,CDATA_SECTION:T.CDATA_SECTION};function db(e){return e>=w.DIGIT_0&&e<=w.DIGIT_9}function pa(e){return e>=w.LATIN_CAPITAL_A&&e<=w.LATIN_CAPITAL_Z}function hb(e){return e>=w.LATIN_SMALL_A&&e<=w.LATIN_SMALL_Z}function Mr(e){return hb(e)||pa(e)}function p1(e){return Mr(e)||db(e)}function lo(e){return e+32}function h1(e){return e===w.SPACE||e===w.LINE_FEED||e===w.TABULATION||e===w.FORM_FEED}function d1(e){return h1(e)||e===w.SOLIDUS||e===w.GREATER_THAN_SIGN}function fb(e){return e===w.NULL?R.nullCharacterReference:e>1114111?R.characterReferenceOutsideUnicodeRange:to(e)?R.surrogateCharacterReference:no(e)?R.noncharacterCharacterReference:ro(e)||e===w.CARRIAGE_RETURN?R.controlCharacterReference:null}var da=class{constructor(t,r){this.options=t,this.handler=r,this.paused=!1,this.inLoop=!1,this.inForeignNode=!1,this.lastStartTagName="",this.active=!1,this.state=T.DATA,this.returnState=T.DATA,this.entityStartPos=0,this.consumedAfterSnapshot=-1,this.currentCharacterToken=null,this.currentToken=null,this.currentAttr={name:"",value:""},this.preprocessor=new ao(r),this.currentLocation=this.getCurrentLocation(-1),this.entityDecoder=new oo(io,(n,a)=>{this.preprocessor.pos=this.entityStartPos+a-1,this._flushCodePointConsumedAsCharacterReference(n)},r.onParseError?{missingSemicolonAfterCharacterReference:()=>{this._err(R.missingSemicolonAfterCharacterReference,1)},absenceOfDigitsInNumericCharacterReference:n=>{this._err(R.absenceOfDigitsInNumericCharacterReference,this.entityStartPos-this.preprocessor.pos+n)},validateNumericCharacterReference:n=>{let a=fb(n);a&&this._err(a,1)}}:void 0)}_err(t,r=0){var n,a;(a=(n=this.handler).onParseError)===null||a===void 0||a.call(n,this.preprocessor.getError(t,r))}getCurrentLocation(t){return this.options.sourceCodeLocationInfo?{startLine:this.preprocessor.line,startCol:this.preprocessor.col-t,startOffset:this.preprocessor.offset-t,endLine:-1,endCol:-1,endOffset:-1}:null}_runParsingLoop(){if(!this.inLoop){for(this.inLoop=!0;this.active&&!this.paused;){this.consumedAfterSnapshot=0;let t=this._consume();this._ensureHibernation()||this._callState(t)}this.inLoop=!1}}pause(){this.paused=!0}resume(t){if(!this.paused)throw new Error("Parser was already resumed");this.paused=!1,!this.inLoop&&(this._runParsingLoop(),this.paused||t==null||t())}write(t,r,n){this.active=!0,this.preprocessor.write(t,r),this._runParsingLoop(),this.paused||n==null||n()}insertHtmlAtCurrentPos(t){this.active=!0,this.preprocessor.insertHtmlAtCurrentPos(t),this._runParsingLoop()}_ensureHibernation(){return this.preprocessor.endOfChunkHit?(this.preprocessor.retreat(this.consumedAfterSnapshot),this.consumedAfterSnapshot=0,this.active=!1,!0):!1}_consume(){return this.consumedAfterSnapshot++,this.preprocessor.advance()}_advanceBy(t){this.consumedAfterSnapshot+=t;for(let r=0;r<t;r++)this.preprocessor.advance()}_consumeSequenceIfMatch(t,r){return this.preprocessor.startsWith(t,r)?(this._advanceBy(t.length-1),!0):!1}_createStartTagToken(){this.currentToken={type:xe.START_TAG,tagName:"",tagID:c.UNKNOWN,selfClosing:!1,ackSelfClosing:!1,attrs:[],location:this.getCurrentLocation(1)}}_createEndTagToken(){this.currentToken={type:xe.END_TAG,tagName:"",tagID:c.UNKNOWN,selfClosing:!1,ackSelfClosing:!1,attrs:[],location:this.getCurrentLocation(2)}}_createCommentToken(t){this.currentToken={type:xe.COMMENT,data:"",location:this.getCurrentLocation(t)}}_createDoctypeToken(t){this.currentToken={type:xe.DOCTYPE,name:t,forceQuirks:!1,publicId:null,systemId:null,location:this.currentLocation}}_createCharacterToken(t,r){this.currentCharacterToken={type:t,chars:r,location:this.currentLocation}}_createAttr(t){this.currentAttr={name:t,value:""},this.currentLocation=this.getCurrentLocation(0)}_leaveAttrName(){var t,r;let n=this.currentToken;if(ua(n,this.currentAttr.name)===null){if(n.attrs.push(this.currentAttr),n.location&&this.currentLocation){let a=(t=(r=n.location).attrs)!==null&&t!==void 0?t:r.attrs=Object.create(null);a[this.currentAttr.name]=this.currentLocation,this._leaveAttrValue()}}else this._err(R.duplicateAttribute)}_leaveAttrValue(){this.currentLocation&&(this.currentLocation.endLine=this.preprocessor.line,this.currentLocation.endCol=this.preprocessor.col,this.currentLocation.endOffset=this.preprocessor.offset)}prepareToken(t){this._emitCurrentCharacterToken(t.location),this.currentToken=null,t.location&&(t.location.endLine=this.preprocessor.line,t.location.endCol=this.preprocessor.col+1,t.location.endOffset=this.preprocessor.offset+1),this.currentLocation=this.getCurrentLocation(-1)}emitCurrentTagToken(){let t=this.currentToken;this.prepareToken(t),t.tagID=Dr(t.tagName),t.type===xe.START_TAG?(this.lastStartTagName=t.tagName,this.handler.onStartTag(t)):(t.attrs.length>0&&this._err(R.endTagWithAttributes),t.selfClosing&&this._err(R.endTagWithTrailingSolidus),this.handler.onEndTag(t)),this.preprocessor.dropParsedChunk()}emitCurrentComment(t){this.prepareToken(t),this.handler.onComment(t),this.preprocessor.dropParsedChunk()}emitCurrentDoctype(t){this.prepareToken(t),this.handler.onDoctype(t),this.preprocessor.dropParsedChunk()}_emitCurrentCharacterToken(t){if(this.currentCharacterToken){switch(t&&this.currentCharacterToken.location&&(this.currentCharacterToken.location.endLine=t.startLine,this.currentCharacterToken.location.endCol=t.startCol,this.currentCharacterToken.location.endOffset=t.startOffset),this.currentCharacterToken.type){case xe.CHARACTER:{this.handler.onCharacter(this.currentCharacterToken);break}case xe.NULL_CHARACTER:{this.handler.onNullCharacter(this.currentCharacterToken);break}case xe.WHITESPACE_CHARACTER:{this.handler.onWhitespaceCharacter(this.currentCharacterToken);break}}this.currentCharacterToken=null}}_emitEOFToken(){let t=this.getCurrentLocation(0);t&&(t.endLine=t.startLine,t.endCol=t.startCol,t.endOffset=t.startOffset),this._emitCurrentCharacterToken(t),this.handler.onEof({type:xe.EOF,location:t}),this.active=!1}_appendCharToCurrentCharacterToken(t,r){if(this.currentCharacterToken)if(this.currentCharacterToken.type===t){this.currentCharacterToken.chars+=r;return}else this.currentLocation=this.getCurrentLocation(0),this._emitCurrentCharacterToken(this.currentLocation),this.preprocessor.dropParsedChunk();this._createCharacterToken(t,r)}_emitCodePoint(t){let r=h1(t)?xe.WHITESPACE_CHARACTER:t===w.NULL?xe.NULL_CHARACTER:xe.CHARACTER;this._appendCharToCurrentCharacterToken(r,String.fromCodePoint(t))}_emitChars(t){this._appendCharToCurrentCharacterToken(xe.CHARACTER,t)}_startCharacterReference(){this.returnState=this.state,this.state=T.CHARACTER_REFERENCE,this.entityStartPos=this.preprocessor.pos,this.entityDecoder.startEntity(this._isCharacterReferenceInAttribute()?Xt.Attribute:Xt.Legacy)}_isCharacterReferenceInAttribute(){return this.returnState===T.ATTRIBUTE_VALUE_DOUBLE_QUOTED||this.returnState===T.ATTRIBUTE_VALUE_SINGLE_QUOTED||this.returnState===T.ATTRIBUTE_VALUE_UNQUOTED}_flushCodePointConsumedAsCharacterReference(t){this._isCharacterReferenceInAttribute()?this.currentAttr.value+=String.fromCodePoint(t):this._emitCodePoint(t)}_callState(t){switch(this.state){case T.DATA:{this._stateData(t);break}case T.RCDATA:{this._stateRcdata(t);break}case T.RAWTEXT:{this._stateRawtext(t);break}case T.SCRIPT_DATA:{this._stateScriptData(t);break}case T.PLAINTEXT:{this._statePlaintext(t);break}case T.TAG_OPEN:{this._stateTagOpen(t);break}case T.END_TAG_OPEN:{this._stateEndTagOpen(t);break}case T.TAG_NAME:{this._stateTagName(t);break}case T.RCDATA_LESS_THAN_SIGN:{this._stateRcdataLessThanSign(t);break}case T.RCDATA_END_TAG_OPEN:{this._stateRcdataEndTagOpen(t);break}case T.RCDATA_END_TAG_NAME:{this._stateRcdataEndTagName(t);break}case T.RAWTEXT_LESS_THAN_SIGN:{this._stateRawtextLessThanSign(t);break}case T.RAWTEXT_END_TAG_OPEN:{this._stateRawtextEndTagOpen(t);break}case T.RAWTEXT_END_TAG_NAME:{this._stateRawtextEndTagName(t);break}case T.SCRIPT_DATA_LESS_THAN_SIGN:{this._stateScriptDataLessThanSign(t);break}case T.SCRIPT_DATA_END_TAG_OPEN:{this._stateScriptDataEndTagOpen(t);break}case T.SCRIPT_DATA_END_TAG_NAME:{this._stateScriptDataEndTagName(t);break}case T.SCRIPT_DATA_ESCAPE_START:{this._stateScriptDataEscapeStart(t);break}case T.SCRIPT_DATA_ESCAPE_START_DASH:{this._stateScriptDataEscapeStartDash(t);break}case T.SCRIPT_DATA_ESCAPED:{this._stateScriptDataEscaped(t);break}case T.SCRIPT_DATA_ESCAPED_DASH:{this._stateScriptDataEscapedDash(t);break}case T.SCRIPT_DATA_ESCAPED_DASH_DASH:{this._stateScriptDataEscapedDashDash(t);break}case T.SCRIPT_DATA_ESCAPED_LESS_THAN_SIGN:{this._stateScriptDataEscapedLessThanSign(t);break}case T.SCRIPT_DATA_ESCAPED_END_TAG_OPEN:{this._stateScriptDataEscapedEndTagOpen(t);break}case T.SCRIPT_DATA_ESCAPED_END_TAG_NAME:{this._stateScriptDataEscapedEndTagName(t);break}case T.SCRIPT_DATA_DOUBLE_ESCAPE_START:{this._stateScriptDataDoubleEscapeStart(t);break}case T.SCRIPT_DATA_DOUBLE_ESCAPED:{this._stateScriptDataDoubleEscaped(t);break}case T.SCRIPT_DATA_DOUBLE_ESCAPED_DASH:{this._stateScriptDataDoubleEscapedDash(t);break}case T.SCRIPT_DATA_DOUBLE_ESCAPED_DASH_DASH:{this._stateScriptDataDoubleEscapedDashDash(t);break}case T.SCRIPT_DATA_DOUBLE_ESCAPED_LESS_THAN_SIGN:{this._stateScriptDataDoubleEscapedLessThanSign(t);break}case T.SCRIPT_DATA_DOUBLE_ESCAPE_END:{this._stateScriptDataDoubleEscapeEnd(t);break}case T.BEFORE_ATTRIBUTE_NAME:{this._stateBeforeAttributeName(t);break}case T.ATTRIBUTE_NAME:{this._stateAttributeName(t);break}case T.AFTER_ATTRIBUTE_NAME:{this._stateAfterAttributeName(t);break}case T.BEFORE_ATTRIBUTE_VALUE:{this._stateBeforeAttributeValue(t);break}case T.ATTRIBUTE_VALUE_DOUBLE_QUOTED:{this._stateAttributeValueDoubleQuoted(t);break}case T.ATTRIBUTE_VALUE_SINGLE_QUOTED:{this._stateAttributeValueSingleQuoted(t);break}case T.ATTRIBUTE_VALUE_UNQUOTED:{this._stateAttributeValueUnquoted(t);break}case T.AFTER_ATTRIBUTE_VALUE_QUOTED:{this._stateAfterAttributeValueQuoted(t);break}case T.SELF_CLOSING_START_TAG:{this._stateSelfClosingStartTag(t);break}case T.BOGUS_COMMENT:{this._stateBogusComment(t);break}case T.MARKUP_DECLARATION_OPEN:{this._stateMarkupDeclarationOpen(t);break}case T.COMMENT_START:{this._stateCommentStart(t);break}case T.COMMENT_START_DASH:{this._stateCommentStartDash(t);break}case T.COMMENT:{this._stateComment(t);break}case T.COMMENT_LESS_THAN_SIGN:{this._stateCommentLessThanSign(t);break}case T.COMMENT_LESS_THAN_SIGN_BANG:{this._stateCommentLessThanSignBang(t);break}case T.COMMENT_LESS_THAN_SIGN_BANG_DASH:{this._stateCommentLessThanSignBangDash(t);break}case T.COMMENT_LESS_THAN_SIGN_BANG_DASH_DASH:{this._stateCommentLessThanSignBangDashDash(t);break}case T.COMMENT_END_DASH:{this._stateCommentEndDash(t);break}case T.COMMENT_END:{this._stateCommentEnd(t);break}case T.COMMENT_END_BANG:{this._stateCommentEndBang(t);break}case T.DOCTYPE:{this._stateDoctype(t);break}case T.BEFORE_DOCTYPE_NAME:{this._stateBeforeDoctypeName(t);break}case T.DOCTYPE_NAME:{this._stateDoctypeName(t);break}case T.AFTER_DOCTYPE_NAME:{this._stateAfterDoctypeName(t);break}case T.AFTER_DOCTYPE_PUBLIC_KEYWORD:{this._stateAfterDoctypePublicKeyword(t);break}case T.BEFORE_DOCTYPE_PUBLIC_IDENTIFIER:{this._stateBeforeDoctypePublicIdentifier(t);break}case T.DOCTYPE_PUBLIC_IDENTIFIER_DOUBLE_QUOTED:{this._stateDoctypePublicIdentifierDoubleQuoted(t);break}case T.DOCTYPE_PUBLIC_IDENTIFIER_SINGLE_QUOTED:{this._stateDoctypePublicIdentifierSingleQuoted(t);break}case T.AFTER_DOCTYPE_PUBLIC_IDENTIFIER:{this._stateAfterDoctypePublicIdentifier(t);break}case T.BETWEEN_DOCTYPE_PUBLIC_AND_SYSTEM_IDENTIFIERS:{this._stateBetweenDoctypePublicAndSystemIdentifiers(t);break}case T.AFTER_DOCTYPE_SYSTEM_KEYWORD:{this._stateAfterDoctypeSystemKeyword(t);break}case T.BEFORE_DOCTYPE_SYSTEM_IDENTIFIER:{this._stateBeforeDoctypeSystemIdentifier(t);break}case T.DOCTYPE_SYSTEM_IDENTIFIER_DOUBLE_QUOTED:{this._stateDoctypeSystemIdentifierDoubleQuoted(t);break}case T.DOCTYPE_SYSTEM_IDENTIFIER_SINGLE_QUOTED:{this._stateDoctypeSystemIdentifierSingleQuoted(t);break}case T.AFTER_DOCTYPE_SYSTEM_IDENTIFIER:{this._stateAfterDoctypeSystemIdentifier(t);break}case T.BOGUS_DOCTYPE:{this._stateBogusDoctype(t);break}case T.CDATA_SECTION:{this._stateCdataSection(t);break}case T.CDATA_SECTION_BRACKET:{this._stateCdataSectionBracket(t);break}case T.CDATA_SECTION_END:{this._stateCdataSectionEnd(t);break}case T.CHARACTER_REFERENCE:{this._stateCharacterReference();break}case T.AMBIGUOUS_AMPERSAND:{this._stateAmbiguousAmpersand(t);break}default:throw new Error("Unknown state")}}_stateData(t){switch(t){case w.LESS_THAN_SIGN:{this.state=T.TAG_OPEN;break}case w.AMPERSAND:{this._startCharacterReference();break}case w.NULL:{this._err(R.unexpectedNullCharacter),this._emitCodePoint(t);break}case w.EOF:{this._emitEOFToken();break}default:this._emitCodePoint(t)}}_stateRcdata(t){switch(t){case w.AMPERSAND:{this._startCharacterReference();break}case w.LESS_THAN_SIGN:{this.state=T.RCDATA_LESS_THAN_SIGN;break}case w.NULL:{this._err(R.unexpectedNullCharacter),this._emitChars(ve);break}case w.EOF:{this._emitEOFToken();break}default:this._emitCodePoint(t)}}_stateRawtext(t){switch(t){case w.LESS_THAN_SIGN:{this.state=T.RAWTEXT_LESS_THAN_SIGN;break}case w.NULL:{this._err(R.unexpectedNullCharacter),this._emitChars(ve);break}case w.EOF:{this._emitEOFToken();break}default:this._emitCodePoint(t)}}_stateScriptData(t){switch(t){case w.LESS_THAN_SIGN:{this.state=T.SCRIPT_DATA_LESS_THAN_SIGN;break}case w.NULL:{this._err(R.unexpectedNullCharacter),this._emitChars(ve);break}case w.EOF:{this._emitEOFToken();break}default:this._emitCodePoint(t)}}_statePlaintext(t){switch(t){case w.NULL:{this._err(R.unexpectedNullCharacter),this._emitChars(ve);break}case w.EOF:{this._emitEOFToken();break}default:this._emitCodePoint(t)}}_stateTagOpen(t){if(Mr(t))this._createStartTagToken(),this.state=T.TAG_NAME,this._stateTagName(t);else switch(t){case w.EXCLAMATION_MARK:{this.state=T.MARKUP_DECLARATION_OPEN;break}case w.SOLIDUS:{this.state=T.END_TAG_OPEN;break}case w.QUESTION_MARK:{this._err(R.unexpectedQuestionMarkInsteadOfTagName),this._createCommentToken(1),this.state=T.BOGUS_COMMENT,this._stateBogusComment(t);break}case w.EOF:{this._err(R.eofBeforeTagName),this._emitChars("<"),this._emitEOFToken();break}default:this._err(R.invalidFirstCharacterOfTagName),this._emitChars("<"),this.state=T.DATA,this._stateData(t)}}_stateEndTagOpen(t){if(Mr(t))this._createEndTagToken(),this.state=T.TAG_NAME,this._stateTagName(t);else switch(t){case w.GREATER_THAN_SIGN:{this._err(R.missingEndTagName),this.state=T.DATA;break}case w.EOF:{this._err(R.eofBeforeTagName),this._emitChars("</"),this._emitEOFToken();break}default:this._err(R.invalidFirstCharacterOfTagName),this._createCommentToken(2),this.state=T.BOGUS_COMMENT,this._stateBogusComment(t)}}_stateTagName(t){let r=this.currentToken;switch(t){case w.SPACE:case w.LINE_FEED:case w.TABULATION:case w.FORM_FEED:{this.state=T.BEFORE_ATTRIBUTE_NAME;break}case w.SOLIDUS:{this.state=T.SELF_CLOSING_START_TAG;break}case w.GREATER_THAN_SIGN:{this.state=T.DATA,this.emitCurrentTagToken();break}case w.NULL:{this._err(R.unexpectedNullCharacter),r.tagName+=ve;break}case w.EOF:{this._err(R.eofInTag),this._emitEOFToken();break}default:r.tagName+=String.fromCodePoint(pa(t)?lo(t):t)}}_stateRcdataLessThanSign(t){t===w.SOLIDUS?this.state=T.RCDATA_END_TAG_OPEN:(this._emitChars("<"),this.state=T.RCDATA,this._stateRcdata(t))}_stateRcdataEndTagOpen(t){Mr(t)?(this.state=T.RCDATA_END_TAG_NAME,this._stateRcdataEndTagName(t)):(this._emitChars("</"),this.state=T.RCDATA,this._stateRcdata(t))}handleSpecialEndTag(t){if(!this.preprocessor.startsWith(this.lastStartTagName,!1))return!this._ensureHibernation();this._createEndTagToken();let r=this.currentToken;switch(r.tagName=this.lastStartTagName,this.preprocessor.peek(this.lastStartTagName.length)){case w.SPACE:case w.LINE_FEED:case w.TABULATION:case w.FORM_FEED:return this._advanceBy(this.lastStartTagName.length),this.state=T.BEFORE_ATTRIBUTE_NAME,!1;case w.SOLIDUS:return this._advanceBy(this.lastStartTagName.length),this.state=T.SELF_CLOSING_START_TAG,!1;case w.GREATER_THAN_SIGN:return this._advanceBy(this.lastStartTagName.length),this.emitCurrentTagToken(),this.state=T.DATA,!1;default:return!this._ensureHibernation()}}_stateRcdataEndTagName(t){this.handleSpecialEndTag(t)&&(this._emitChars("</"),this.state=T.RCDATA,this._stateRcdata(t))}_stateRawtextLessThanSign(t){t===w.SOLIDUS?this.state=T.RAWTEXT_END_TAG_OPEN:(this._emitChars("<"),this.state=T.RAWTEXT,this._stateRawtext(t))}_stateRawtextEndTagOpen(t){Mr(t)?(this.state=T.RAWTEXT_END_TAG_NAME,this._stateRawtextEndTagName(t)):(this._emitChars("</"),this.state=T.RAWTEXT,this._stateRawtext(t))}_stateRawtextEndTagName(t){this.handleSpecialEndTag(t)&&(this._emitChars("</"),this.state=T.RAWTEXT,this._stateRawtext(t))}_stateScriptDataLessThanSign(t){switch(t){case w.SOLIDUS:{this.state=T.SCRIPT_DATA_END_TAG_OPEN;break}case w.EXCLAMATION_MARK:{this.state=T.SCRIPT_DATA_ESCAPE_START,this._emitChars("<!");break}default:this._emitChars("<"),this.state=T.SCRIPT_DATA,this._stateScriptData(t)}}_stateScriptDataEndTagOpen(t){Mr(t)?(this.state=T.SCRIPT_DATA_END_TAG_NAME,this._stateScriptDataEndTagName(t)):(this._emitChars("</"),this.state=T.SCRIPT_DATA,this._stateScriptData(t))}_stateScriptDataEndTagName(t){this.handleSpecialEndTag(t)&&(this._emitChars("</"),this.state=T.SCRIPT_DATA,this._stateScriptData(t))}_stateScriptDataEscapeStart(t){t===w.HYPHEN_MINUS?(this.state=T.SCRIPT_DATA_ESCAPE_START_DASH,this._emitChars("-")):(this.state=T.SCRIPT_DATA,this._stateScriptData(t))}_stateScriptDataEscapeStartDash(t){t===w.HYPHEN_MINUS?(this.state=T.SCRIPT_DATA_ESCAPED_DASH_DASH,this._emitChars("-")):(this.state=T.SCRIPT_DATA,this._stateScriptData(t))}_stateScriptDataEscaped(t){switch(t){case w.HYPHEN_MINUS:{this.state=T.SCRIPT_DATA_ESCAPED_DASH,this._emitChars("-");break}case w.LESS_THAN_SIGN:{this.state=T.SCRIPT_DATA_ESCAPED_LESS_THAN_SIGN;break}case w.NULL:{this._err(R.unexpectedNullCharacter),this._emitChars(ve);break}case w.EOF:{this._err(R.eofInScriptHtmlCommentLikeText),this._emitEOFToken();break}default:this._emitCodePoint(t)}}_stateScriptDataEscapedDash(t){switch(t){case w.HYPHEN_MINUS:{this.state=T.SCRIPT_DATA_ESCAPED_DASH_DASH,this._emitChars("-");break}case w.LESS_THAN_SIGN:{this.state=T.SCRIPT_DATA_ESCAPED_LESS_THAN_SIGN;break}case w.NULL:{this._err(R.unexpectedNullCharacter),this.state=T.SCRIPT_DATA_ESCAPED,this._emitChars(ve);break}case w.EOF:{this._err(R.eofInScriptHtmlCommentLikeText),this._emitEOFToken();break}default:this.state=T.SCRIPT_DATA_ESCAPED,this._emitCodePoint(t)}}_stateScriptDataEscapedDashDash(t){switch(t){case w.HYPHEN_MINUS:{this._emitChars("-");break}case w.LESS_THAN_SIGN:{this.state=T.SCRIPT_DATA_ESCAPED_LESS_THAN_SIGN;break}case w.GREATER_THAN_SIGN:{this.state=T.SCRIPT_DATA,this._emitChars(">");break}case w.NULL:{this._err(R.unexpectedNullCharacter),this.state=T.SCRIPT_DATA_ESCAPED,this._emitChars(ve);break}case w.EOF:{this._err(R.eofInScriptHtmlCommentLikeText),this._emitEOFToken();break}default:this.state=T.SCRIPT_DATA_ESCAPED,this._emitCodePoint(t)}}_stateScriptDataEscapedLessThanSign(t){t===w.SOLIDUS?this.state=T.SCRIPT_DATA_ESCAPED_END_TAG_OPEN:Mr(t)?(this._emitChars("<"),this.state=T.SCRIPT_DATA_DOUBLE_ESCAPE_START,this._stateScriptDataDoubleEscapeStart(t)):(this._emitChars("<"),this.state=T.SCRIPT_DATA_ESCAPED,this._stateScriptDataEscaped(t))}_stateScriptDataEscapedEndTagOpen(t){Mr(t)?(this.state=T.SCRIPT_DATA_ESCAPED_END_TAG_NAME,this._stateScriptDataEscapedEndTagName(t)):(this._emitChars("</"),this.state=T.SCRIPT_DATA_ESCAPED,this._stateScriptDataEscaped(t))}_stateScriptDataEscapedEndTagName(t){this.handleSpecialEndTag(t)&&(this._emitChars("</"),this.state=T.SCRIPT_DATA_ESCAPED,this._stateScriptDataEscaped(t))}_stateScriptDataDoubleEscapeStart(t){if(this.preprocessor.startsWith(ut.SCRIPT,!1)&&d1(this.preprocessor.peek(ut.SCRIPT.length))){this._emitCodePoint(t);for(let r=0;r<ut.SCRIPT.length;r++)this._emitCodePoint(this._consume());this.state=T.SCRIPT_DATA_DOUBLE_ESCAPED}else this._ensureHibernation()||(this.state=T.SCRIPT_DATA_ESCAPED,this._stateScriptDataEscaped(t))}_stateScriptDataDoubleEscaped(t){switch(t){case w.HYPHEN_MINUS:{this.state=T.SCRIPT_DATA_DOUBLE_ESCAPED_DASH,this._emitChars("-");break}case w.LESS_THAN_SIGN:{this.state=T.SCRIPT_DATA_DOUBLE_ESCAPED_LESS_THAN_SIGN,this._emitChars("<");break}case w.NULL:{this._err(R.unexpectedNullCharacter),this._emitChars(ve);break}case w.EOF:{this._err(R.eofInScriptHtmlCommentLikeText),this._emitEOFToken();break}default:this._emitCodePoint(t)}}_stateScriptDataDoubleEscapedDash(t){switch(t){case w.HYPHEN_MINUS:{this.state=T.SCRIPT_DATA_DOUBLE_ESCAPED_DASH_DASH,this._emitChars("-");break}case w.LESS_THAN_SIGN:{this.state=T.SCRIPT_DATA_DOUBLE_ESCAPED_LESS_THAN_SIGN,this._emitChars("<");break}case w.NULL:{this._err(R.unexpectedNullCharacter),this.state=T.SCRIPT_DATA_DOUBLE_ESCAPED,this._emitChars(ve);break}case w.EOF:{this._err(R.eofInScriptHtmlCommentLikeText),this._emitEOFToken();break}default:this.state=T.SCRIPT_DATA_DOUBLE_ESCAPED,this._emitCodePoint(t)}}_stateScriptDataDoubleEscapedDashDash(t){switch(t){case w.HYPHEN_MINUS:{this._emitChars("-");break}case w.LESS_THAN_SIGN:{this.state=T.SCRIPT_DATA_DOUBLE_ESCAPED_LESS_THAN_SIGN,this._emitChars("<");break}case w.GREATER_THAN_SIGN:{this.state=T.SCRIPT_DATA,this._emitChars(">");break}case w.NULL:{this._err(R.unexpectedNullCharacter),this.state=T.SCRIPT_DATA_DOUBLE_ESCAPED,this._emitChars(ve);break}case w.EOF:{this._err(R.eofInScriptHtmlCommentLikeText),this._emitEOFToken();break}default:this.state=T.SCRIPT_DATA_DOUBLE_ESCAPED,this._emitCodePoint(t)}}_stateScriptDataDoubleEscapedLessThanSign(t){t===w.SOLIDUS?(this.state=T.SCRIPT_DATA_DOUBLE_ESCAPE_END,this._emitChars("/")):(this.state=T.SCRIPT_DATA_DOUBLE_ESCAPED,this._stateScriptDataDoubleEscaped(t))}_stateScriptDataDoubleEscapeEnd(t){if(this.preprocessor.startsWith(ut.SCRIPT,!1)&&d1(this.preprocessor.peek(ut.SCRIPT.length))){this._emitCodePoint(t);for(let r=0;r<ut.SCRIPT.length;r++)this._emitCodePoint(this._consume());this.state=T.SCRIPT_DATA_ESCAPED}else this._ensureHibernation()||(this.state=T.SCRIPT_DATA_DOUBLE_ESCAPED,this._stateScriptDataDoubleEscaped(t))}_stateBeforeAttributeName(t){switch(t){case w.SPACE:case w.LINE_FEED:case w.TABULATION:case w.FORM_FEED:break;case w.SOLIDUS:case w.GREATER_THAN_SIGN:case w.EOF:{this.state=T.AFTER_ATTRIBUTE_NAME,this._stateAfterAttributeName(t);break}case w.EQUALS_SIGN:{this._err(R.unexpectedEqualsSignBeforeAttributeName),this._createAttr("="),this.state=T.ATTRIBUTE_NAME;break}default:this._createAttr(""),this.state=T.ATTRIBUTE_NAME,this._stateAttributeName(t)}}_stateAttributeName(t){switch(t){case w.SPACE:case w.LINE_FEED:case w.TABULATION:case w.FORM_FEED:case w.SOLIDUS:case w.GREATER_THAN_SIGN:case w.EOF:{this._leaveAttrName(),this.state=T.AFTER_ATTRIBUTE_NAME,this._stateAfterAttributeName(t);break}case w.EQUALS_SIGN:{this._leaveAttrName(),this.state=T.BEFORE_ATTRIBUTE_VALUE;break}case w.QUOTATION_MARK:case w.APOSTROPHE:case w.LESS_THAN_SIGN:{this._err(R.unexpectedCharacterInAttributeName),this.currentAttr.name+=String.fromCodePoint(t);break}case w.NULL:{this._err(R.unexpectedNullCharacter),this.currentAttr.name+=ve;break}default:this.currentAttr.name+=String.fromCodePoint(pa(t)?lo(t):t)}}_stateAfterAttributeName(t){switch(t){case w.SPACE:case w.LINE_FEED:case w.TABULATION:case w.FORM_FEED:break;case w.SOLIDUS:{this.state=T.SELF_CLOSING_START_TAG;break}case w.EQUALS_SIGN:{this.state=T.BEFORE_ATTRIBUTE_VALUE;break}case w.GREATER_THAN_SIGN:{this.state=T.DATA,this.emitCurrentTagToken();break}case w.EOF:{this._err(R.eofInTag),this._emitEOFToken();break}default:this._createAttr(""),this.state=T.ATTRIBUTE_NAME,this._stateAttributeName(t)}}_stateBeforeAttributeValue(t){switch(t){case w.SPACE:case w.LINE_FEED:case w.TABULATION:case w.FORM_FEED:break;case w.QUOTATION_MARK:{this.state=T.ATTRIBUTE_VALUE_DOUBLE_QUOTED;break}case w.APOSTROPHE:{this.state=T.ATTRIBUTE_VALUE_SINGLE_QUOTED;break}case w.GREATER_THAN_SIGN:{this._err(R.missingAttributeValue),this.state=T.DATA,this.emitCurrentTagToken();break}default:this.state=T.ATTRIBUTE_VALUE_UNQUOTED,this._stateAttributeValueUnquoted(t)}}_stateAttributeValueDoubleQuoted(t){switch(t){case w.QUOTATION_MARK:{this.state=T.AFTER_ATTRIBUTE_VALUE_QUOTED;break}case w.AMPERSAND:{this._startCharacterReference();break}case w.NULL:{this._err(R.unexpectedNullCharacter),this.currentAttr.value+=ve;break}case w.EOF:{this._err(R.eofInTag),this._emitEOFToken();break}default:this.currentAttr.value+=String.fromCodePoint(t)}}_stateAttributeValueSingleQuoted(t){switch(t){case w.APOSTROPHE:{this.state=T.AFTER_ATTRIBUTE_VALUE_QUOTED;break}case w.AMPERSAND:{this._startCharacterReference();break}case w.NULL:{this._err(R.unexpectedNullCharacter),this.currentAttr.value+=ve;break}case w.EOF:{this._err(R.eofInTag),this._emitEOFToken();break}default:this.currentAttr.value+=String.fromCodePoint(t)}}_stateAttributeValueUnquoted(t){switch(t){case w.SPACE:case w.LINE_FEED:case w.TABULATION:case w.FORM_FEED:{this._leaveAttrValue(),this.state=T.BEFORE_ATTRIBUTE_NAME;break}case w.AMPERSAND:{this._startCharacterReference();break}case w.GREATER_THAN_SIGN:{this._leaveAttrValue(),this.state=T.DATA,this.emitCurrentTagToken();break}case w.NULL:{this._err(R.unexpectedNullCharacter),this.currentAttr.value+=ve;break}case w.QUOTATION_MARK:case w.APOSTROPHE:case w.LESS_THAN_SIGN:case w.EQUALS_SIGN:case w.GRAVE_ACCENT:{this._err(R.unexpectedCharacterInUnquotedAttributeValue),this.currentAttr.value+=String.fromCodePoint(t);break}case w.EOF:{this._err(R.eofInTag),this._emitEOFToken();break}default:this.currentAttr.value+=String.fromCodePoint(t)}}_stateAfterAttributeValueQuoted(t){switch(t){case w.SPACE:case w.LINE_FEED:case w.TABULATION:case w.FORM_FEED:{this._leaveAttrValue(),this.state=T.BEFORE_ATTRIBUTE_NAME;break}case w.SOLIDUS:{this._leaveAttrValue(),this.state=T.SELF_CLOSING_START_TAG;break}case w.GREATER_THAN_SIGN:{this._leaveAttrValue(),this.state=T.DATA,this.emitCurrentTagToken();break}case w.EOF:{this._err(R.eofInTag),this._emitEOFToken();break}default:this._err(R.missingWhitespaceBetweenAttributes),this.state=T.BEFORE_ATTRIBUTE_NAME,this._stateBeforeAttributeName(t)}}_stateSelfClosingStartTag(t){switch(t){case w.GREATER_THAN_SIGN:{let r=this.currentToken;r.selfClosing=!0,this.state=T.DATA,this.emitCurrentTagToken();break}case w.EOF:{this._err(R.eofInTag),this._emitEOFToken();break}default:this._err(R.unexpectedSolidusInTag),this.state=T.BEFORE_ATTRIBUTE_NAME,this._stateBeforeAttributeName(t)}}_stateBogusComment(t){let r=this.currentToken;switch(t){case w.GREATER_THAN_SIGN:{this.state=T.DATA,this.emitCurrentComment(r);break}case w.EOF:{this.emitCurrentComment(r),this._emitEOFToken();break}case w.NULL:{this._err(R.unexpectedNullCharacter),r.data+=ve;break}default:r.data+=String.fromCodePoint(t)}}_stateMarkupDeclarationOpen(t){this._consumeSequenceIfMatch(ut.DASH_DASH,!0)?(this._createCommentToken(ut.DASH_DASH.length+1),this.state=T.COMMENT_START):this._consumeSequenceIfMatch(ut.DOCTYPE,!1)?(this.currentLocation=this.getCurrentLocation(ut.DOCTYPE.length+1),this.state=T.DOCTYPE):this._consumeSequenceIfMatch(ut.CDATA_START,!0)?this.inForeignNode?this.state=T.CDATA_SECTION:(this._err(R.cdataInHtmlContent),this._createCommentToken(ut.CDATA_START.length+1),this.currentToken.data="[CDATA[",this.state=T.BOGUS_COMMENT):this._ensureHibernation()||(this._err(R.incorrectlyOpenedComment),this._createCommentToken(2),this.state=T.BOGUS_COMMENT,this._stateBogusComment(t))}_stateCommentStart(t){switch(t){case w.HYPHEN_MINUS:{this.state=T.COMMENT_START_DASH;break}case w.GREATER_THAN_SIGN:{this._err(R.abruptClosingOfEmptyComment),this.state=T.DATA;let r=this.currentToken;this.emitCurrentComment(r);break}default:this.state=T.COMMENT,this._stateComment(t)}}_stateCommentStartDash(t){let r=this.currentToken;switch(t){case w.HYPHEN_MINUS:{this.state=T.COMMENT_END;break}case w.GREATER_THAN_SIGN:{this._err(R.abruptClosingOfEmptyComment),this.state=T.DATA,this.emitCurrentComment(r);break}case w.EOF:{this._err(R.eofInComment),this.emitCurrentComment(r),this._emitEOFToken();break}default:r.data+="-",this.state=T.COMMENT,this._stateComment(t)}}_stateComment(t){let r=this.currentToken;switch(t){case w.HYPHEN_MINUS:{this.state=T.COMMENT_END_DASH;break}case w.LESS_THAN_SIGN:{r.data+="<",this.state=T.COMMENT_LESS_THAN_SIGN;break}case w.NULL:{this._err(R.unexpectedNullCharacter),r.data+=ve;break}case w.EOF:{this._err(R.eofInComment),this.emitCurrentComment(r),this._emitEOFToken();break}default:r.data+=String.fromCodePoint(t)}}_stateCommentLessThanSign(t){let r=this.currentToken;switch(t){case w.EXCLAMATION_MARK:{r.data+="!",this.state=T.COMMENT_LESS_THAN_SIGN_BANG;break}case w.LESS_THAN_SIGN:{r.data+="<";break}default:this.state=T.COMMENT,this._stateComment(t)}}_stateCommentLessThanSignBang(t){t===w.HYPHEN_MINUS?this.state=T.COMMENT_LESS_THAN_SIGN_BANG_DASH:(this.state=T.COMMENT,this._stateComment(t))}_stateCommentLessThanSignBangDash(t){t===w.HYPHEN_MINUS?this.state=T.COMMENT_LESS_THAN_SIGN_BANG_DASH_DASH:(this.state=T.COMMENT_END_DASH,this._stateCommentEndDash(t))}_stateCommentLessThanSignBangDashDash(t){t!==w.GREATER_THAN_SIGN&&t!==w.EOF&&this._err(R.nestedComment),this.state=T.COMMENT_END,this._stateCommentEnd(t)}_stateCommentEndDash(t){let r=this.currentToken;switch(t){case w.HYPHEN_MINUS:{this.state=T.COMMENT_END;break}case w.EOF:{this._err(R.eofInComment),this.emitCurrentComment(r),this._emitEOFToken();break}default:r.data+="-",this.state=T.COMMENT,this._stateComment(t)}}_stateCommentEnd(t){let r=this.currentToken;switch(t){case w.GREATER_THAN_SIGN:{this.state=T.DATA,this.emitCurrentComment(r);break}case w.EXCLAMATION_MARK:{this.state=T.COMMENT_END_BANG;break}case w.HYPHEN_MINUS:{r.data+="-";break}case w.EOF:{this._err(R.eofInComment),this.emitCurrentComment(r),this._emitEOFToken();break}default:r.data+="--",this.state=T.COMMENT,this._stateComment(t)}}_stateCommentEndBang(t){let r=this.currentToken;switch(t){case w.HYPHEN_MINUS:{r.data+="--!",this.state=T.COMMENT_END_DASH;break}case w.GREATER_THAN_SIGN:{this._err(R.incorrectlyClosedComment),this.state=T.DATA,this.emitCurrentComment(r);break}case w.EOF:{this._err(R.eofInComment),this.emitCurrentComment(r),this._emitEOFToken();break}default:r.data+="--!",this.state=T.COMMENT,this._stateComment(t)}}_stateDoctype(t){switch(t){case w.SPACE:case w.LINE_FEED:case w.TABULATION:case w.FORM_FEED:{this.state=T.BEFORE_DOCTYPE_NAME;break}case w.GREATER_THAN_SIGN:{this.state=T.BEFORE_DOCTYPE_NAME,this._stateBeforeDoctypeName(t);break}case w.EOF:{this._err(R.eofInDoctype),this._createDoctypeToken(null);let r=this.currentToken;r.forceQuirks=!0,this.emitCurrentDoctype(r),this._emitEOFToken();break}default:this._err(R.missingWhitespaceBeforeDoctypeName),this.state=T.BEFORE_DOCTYPE_NAME,this._stateBeforeDoctypeName(t)}}_stateBeforeDoctypeName(t){if(pa(t))this._createDoctypeToken(String.fromCharCode(lo(t))),this.state=T.DOCTYPE_NAME;else switch(t){case w.SPACE:case w.LINE_FEED:case w.TABULATION:case w.FORM_FEED:break;case w.NULL:{this._err(R.unexpectedNullCharacter),this._createDoctypeToken(ve),this.state=T.DOCTYPE_NAME;break}case w.GREATER_THAN_SIGN:{this._err(R.missingDoctypeName),this._createDoctypeToken(null);let r=this.currentToken;r.forceQuirks=!0,this.emitCurrentDoctype(r),this.state=T.DATA;break}case w.EOF:{this._err(R.eofInDoctype),this._createDoctypeToken(null);let r=this.currentToken;r.forceQuirks=!0,this.emitCurrentDoctype(r),this._emitEOFToken();break}default:this._createDoctypeToken(String.fromCodePoint(t)),this.state=T.DOCTYPE_NAME}}_stateDoctypeName(t){let r=this.currentToken;switch(t){case w.SPACE:case w.LINE_FEED:case w.TABULATION:case w.FORM_FEED:{this.state=T.AFTER_DOCTYPE_NAME;break}case w.GREATER_THAN_SIGN:{this.state=T.DATA,this.emitCurrentDoctype(r);break}case w.NULL:{this._err(R.unexpectedNullCharacter),r.name+=ve;break}case w.EOF:{this._err(R.eofInDoctype),r.forceQuirks=!0,this.emitCurrentDoctype(r),this._emitEOFToken();break}default:r.name+=String.fromCodePoint(pa(t)?lo(t):t)}}_stateAfterDoctypeName(t){let r=this.currentToken;switch(t){case w.SPACE:case w.LINE_FEED:case w.TABULATION:case w.FORM_FEED:break;case w.GREATER_THAN_SIGN:{this.state=T.DATA,this.emitCurrentDoctype(r);break}case w.EOF:{this._err(R.eofInDoctype),r.forceQuirks=!0,this.emitCurrentDoctype(r),this._emitEOFToken();break}default:this._consumeSequenceIfMatch(ut.PUBLIC,!1)?this.state=T.AFTER_DOCTYPE_PUBLIC_KEYWORD:this._consumeSequenceIfMatch(ut.SYSTEM,!1)?this.state=T.AFTER_DOCTYPE_SYSTEM_KEYWORD:this._ensureHibernation()||(this._err(R.invalidCharacterSequenceAfterDoctypeName),r.forceQuirks=!0,this.state=T.BOGUS_DOCTYPE,this._stateBogusDoctype(t))}}_stateAfterDoctypePublicKeyword(t){let r=this.currentToken;switch(t){case w.SPACE:case w.LINE_FEED:case w.TABULATION:case w.FORM_FEED:{this.state=T.BEFORE_DOCTYPE_PUBLIC_IDENTIFIER;break}case w.QUOTATION_MARK:{this._err(R.missingWhitespaceAfterDoctypePublicKeyword),r.publicId="",this.state=T.DOCTYPE_PUBLIC_IDENTIFIER_DOUBLE_QUOTED;break}case w.APOSTROPHE:{this._err(R.missingWhitespaceAfterDoctypePublicKeyword),r.publicId="",this.state=T.DOCTYPE_PUBLIC_IDENTIFIER_SINGLE_QUOTED;break}case w.GREATER_THAN_SIGN:{this._err(R.missingDoctypePublicIdentifier),r.forceQuirks=!0,this.state=T.DATA,this.emitCurrentDoctype(r);break}case w.EOF:{this._err(R.eofInDoctype),r.forceQuirks=!0,this.emitCurrentDoctype(r),this._emitEOFToken();break}default:this._err(R.missingQuoteBeforeDoctypePublicIdentifier),r.forceQuirks=!0,this.state=T.BOGUS_DOCTYPE,this._stateBogusDoctype(t)}}_stateBeforeDoctypePublicIdentifier(t){let r=this.currentToken;switch(t){case w.SPACE:case w.LINE_FEED:case w.TABULATION:case w.FORM_FEED:break;case w.QUOTATION_MARK:{r.publicId="",this.state=T.DOCTYPE_PUBLIC_IDENTIFIER_DOUBLE_QUOTED;break}case w.APOSTROPHE:{r.publicId="",this.state=T.DOCTYPE_PUBLIC_IDENTIFIER_SINGLE_QUOTED;break}case w.GREATER_THAN_SIGN:{this._err(R.missingDoctypePublicIdentifier),r.forceQuirks=!0,this.state=T.DATA,this.emitCurrentDoctype(r);break}case w.EOF:{this._err(R.eofInDoctype),r.forceQuirks=!0,this.emitCurrentDoctype(r),this._emitEOFToken();break}default:this._err(R.missingQuoteBeforeDoctypePublicIdentifier),r.forceQuirks=!0,this.state=T.BOGUS_DOCTYPE,this._stateBogusDoctype(t)}}_stateDoctypePublicIdentifierDoubleQuoted(t){let r=this.currentToken;switch(t){case w.QUOTATION_MARK:{this.state=T.AFTER_DOCTYPE_PUBLIC_IDENTIFIER;break}case w.NULL:{this._err(R.unexpectedNullCharacter),r.publicId+=ve;break}case w.GREATER_THAN_SIGN:{this._err(R.abruptDoctypePublicIdentifier),r.forceQuirks=!0,this.emitCurrentDoctype(r),this.state=T.DATA;break}case w.EOF:{this._err(R.eofInDoctype),r.forceQuirks=!0,this.emitCurrentDoctype(r),this._emitEOFToken();break}default:r.publicId+=String.fromCodePoint(t)}}_stateDoctypePublicIdentifierSingleQuoted(t){let r=this.currentToken;switch(t){case w.APOSTROPHE:{this.state=T.AFTER_DOCTYPE_PUBLIC_IDENTIFIER;break}case w.NULL:{this._err(R.unexpectedNullCharacter),r.publicId+=ve;break}case w.GREATER_THAN_SIGN:{this._err(R.abruptDoctypePublicIdentifier),r.forceQuirks=!0,this.emitCurrentDoctype(r),this.state=T.DATA;break}case w.EOF:{this._err(R.eofInDoctype),r.forceQuirks=!0,this.emitCurrentDoctype(r),this._emitEOFToken();break}default:r.publicId+=String.fromCodePoint(t)}}_stateAfterDoctypePublicIdentifier(t){let r=this.currentToken;switch(t){case w.SPACE:case w.LINE_FEED:case w.TABULATION:case w.FORM_FEED:{this.state=T.BETWEEN_DOCTYPE_PUBLIC_AND_SYSTEM_IDENTIFIERS;break}case w.GREATER_THAN_SIGN:{this.state=T.DATA,this.emitCurrentDoctype(r);break}case w.QUOTATION_MARK:{this._err(R.missingWhitespaceBetweenDoctypePublicAndSystemIdentifiers),r.systemId="",this.state=T.DOCTYPE_SYSTEM_IDENTIFIER_DOUBLE_QUOTED;break}case w.APOSTROPHE:{this._err(R.missingWhitespaceBetweenDoctypePublicAndSystemIdentifiers),r.systemId="",this.state=T.DOCTYPE_SYSTEM_IDENTIFIER_SINGLE_QUOTED;break}case w.EOF:{this._err(R.eofInDoctype),r.forceQuirks=!0,this.emitCurrentDoctype(r),this._emitEOFToken();break}default:this._err(R.missingQuoteBeforeDoctypeSystemIdentifier),r.forceQuirks=!0,this.state=T.BOGUS_DOCTYPE,this._stateBogusDoctype(t)}}_stateBetweenDoctypePublicAndSystemIdentifiers(t){let r=this.currentToken;switch(t){case w.SPACE:case w.LINE_FEED:case w.TABULATION:case w.FORM_FEED:break;case w.GREATER_THAN_SIGN:{this.emitCurrentDoctype(r),this.state=T.DATA;break}case w.QUOTATION_MARK:{r.systemId="",this.state=T.DOCTYPE_SYSTEM_IDENTIFIER_DOUBLE_QUOTED;break}case w.APOSTROPHE:{r.systemId="",this.state=T.DOCTYPE_SYSTEM_IDENTIFIER_SINGLE_QUOTED;break}case w.EOF:{this._err(R.eofInDoctype),r.forceQuirks=!0,this.emitCurrentDoctype(r),this._emitEOFToken();break}default:this._err(R.missingQuoteBeforeDoctypeSystemIdentifier),r.forceQuirks=!0,this.state=T.BOGUS_DOCTYPE,this._stateBogusDoctype(t)}}_stateAfterDoctypeSystemKeyword(t){let r=this.currentToken;switch(t){case w.SPACE:case w.LINE_FEED:case w.TABULATION:case w.FORM_FEED:{this.state=T.BEFORE_DOCTYPE_SYSTEM_IDENTIFIER;break}case w.QUOTATION_MARK:{this._err(R.missingWhitespaceAfterDoctypeSystemKeyword),r.systemId="",this.state=T.DOCTYPE_SYSTEM_IDENTIFIER_DOUBLE_QUOTED;break}case w.APOSTROPHE:{this._err(R.missingWhitespaceAfterDoctypeSystemKeyword),r.systemId="",this.state=T.DOCTYPE_SYSTEM_IDENTIFIER_SINGLE_QUOTED;break}case w.GREATER_THAN_SIGN:{this._err(R.missingDoctypeSystemIdentifier),r.forceQuirks=!0,this.state=T.DATA,this.emitCurrentDoctype(r);break}case w.EOF:{this._err(R.eofInDoctype),r.forceQuirks=!0,this.emitCurrentDoctype(r),this._emitEOFToken();break}default:this._err(R.missingQuoteBeforeDoctypeSystemIdentifier),r.forceQuirks=!0,this.state=T.BOGUS_DOCTYPE,this._stateBogusDoctype(t)}}_stateBeforeDoctypeSystemIdentifier(t){let r=this.currentToken;switch(t){case w.SPACE:case w.LINE_FEED:case w.TABULATION:case w.FORM_FEED:break;case w.QUOTATION_MARK:{r.systemId="",this.state=T.DOCTYPE_SYSTEM_IDENTIFIER_DOUBLE_QUOTED;break}case w.APOSTROPHE:{r.systemId="",this.state=T.DOCTYPE_SYSTEM_IDENTIFIER_SINGLE_QUOTED;break}case w.GREATER_THAN_SIGN:{this._err(R.missingDoctypeSystemIdentifier),r.forceQuirks=!0,this.state=T.DATA,this.emitCurrentDoctype(r);break}case w.EOF:{this._err(R.eofInDoctype),r.forceQuirks=!0,this.emitCurrentDoctype(r),this._emitEOFToken();break}default:this._err(R.missingQuoteBeforeDoctypeSystemIdentifier),r.forceQuirks=!0,this.state=T.BOGUS_DOCTYPE,this._stateBogusDoctype(t)}}_stateDoctypeSystemIdentifierDoubleQuoted(t){let r=this.currentToken;switch(t){case w.QUOTATION_MARK:{this.state=T.AFTER_DOCTYPE_SYSTEM_IDENTIFIER;break}case w.NULL:{this._err(R.unexpectedNullCharacter),r.systemId+=ve;break}case w.GREATER_THAN_SIGN:{this._err(R.abruptDoctypeSystemIdentifier),r.forceQuirks=!0,this.emitCurrentDoctype(r),this.state=T.DATA;break}case w.EOF:{this._err(R.eofInDoctype),r.forceQuirks=!0,this.emitCurrentDoctype(r),this._emitEOFToken();break}default:r.systemId+=String.fromCodePoint(t)}}_stateDoctypeSystemIdentifierSingleQuoted(t){let r=this.currentToken;switch(t){case w.APOSTROPHE:{this.state=T.AFTER_DOCTYPE_SYSTEM_IDENTIFIER;break}case w.NULL:{this._err(R.unexpectedNullCharacter),r.systemId+=ve;break}case w.GREATER_THAN_SIGN:{this._err(R.abruptDoctypeSystemIdentifier),r.forceQuirks=!0,this.emitCurrentDoctype(r),this.state=T.DATA;break}case w.EOF:{this._err(R.eofInDoctype),r.forceQuirks=!0,this.emitCurrentDoctype(r),this._emitEOFToken();break}default:r.systemId+=String.fromCodePoint(t)}}_stateAfterDoctypeSystemIdentifier(t){let r=this.currentToken;switch(t){case w.SPACE:case w.LINE_FEED:case w.TABULATION:case w.FORM_FEED:break;case w.GREATER_THAN_SIGN:{this.emitCurrentDoctype(r),this.state=T.DATA;break}case w.EOF:{this._err(R.eofInDoctype),r.forceQuirks=!0,this.emitCurrentDoctype(r),this._emitEOFToken();break}default:this._err(R.unexpectedCharacterAfterDoctypeSystemIdentifier),this.state=T.BOGUS_DOCTYPE,this._stateBogusDoctype(t)}}_stateBogusDoctype(t){let r=this.currentToken;switch(t){case w.GREATER_THAN_SIGN:{this.emitCurrentDoctype(r),this.state=T.DATA;break}case w.NULL:{this._err(R.unexpectedNullCharacter);break}case w.EOF:{this.emitCurrentDoctype(r),this._emitEOFToken();break}default:}}_stateCdataSection(t){switch(t){case w.RIGHT_SQUARE_BRACKET:{this.state=T.CDATA_SECTION_BRACKET;break}case w.EOF:{this._err(R.eofInCdata),this._emitEOFToken();break}default:this._emitCodePoint(t)}}_stateCdataSectionBracket(t){t===w.RIGHT_SQUARE_BRACKET?this.state=T.CDATA_SECTION_END:(this._emitChars("]"),this.state=T.CDATA_SECTION,this._stateCdataSection(t))}_stateCdataSectionEnd(t){switch(t){case w.GREATER_THAN_SIGN:{this.state=T.DATA;break}case w.RIGHT_SQUARE_BRACKET:{this._emitChars("]");break}default:this._emitChars("]]"),this.state=T.CDATA_SECTION,this._stateCdataSection(t)}}_stateCharacterReference(){let t=this.entityDecoder.write(this.preprocessor.html,this.preprocessor.pos);if(t<0)if(this.preprocessor.lastChunkWritten)t=this.entityDecoder.end();else{this.active=!1,this.preprocessor.pos=this.preprocessor.html.length-1,this.consumedAfterSnapshot=0,this.preprocessor.endOfChunkHit=!0;return}t===0?(this.preprocessor.pos=this.entityStartPos,this._flushCodePointConsumedAsCharacterReference(w.AMPERSAND),this.state=!this._isCharacterReferenceInAttribute()&&p1(this.preprocessor.peek(1))?T.AMBIGUOUS_AMPERSAND:this.returnState):this.state=this.returnState}_stateAmbiguousAmpersand(t){p1(t)?this._flushCodePointConsumedAsCharacterReference(t):(t===w.SEMICOLON&&this._err(R.unknownNamedCharacterReference),this.state=this.returnState,this._callState(t))}};var x1=new Set([c.DD,c.DT,c.LI,c.OPTGROUP,c.OPTION,c.P,c.RB,c.RP,c.RT,c.RTC]),f1=new Set([...x1,c.CAPTION,c.COLGROUP,c.TBODY,c.TD,c.TFOOT,c.TH,c.THEAD,c.TR]),so=new Set([c.APPLET,c.CAPTION,c.HTML,c.MARQUEE,c.OBJECT,c.TABLE,c.TD,c.TEMPLATE,c.TH]),mb=new Set([...so,c.OL,c.UL]),gb=new Set([...so,c.BUTTON]),m1=new Set([c.ANNOTATION_XML,c.MI,c.MN,c.MO,c.MS,c.MTEXT]),g1=new Set([c.DESC,c.FOREIGN_OBJECT,c.TITLE]),xb=new Set([c.TR,c.TEMPLATE,c.HTML]),bb=new Set([c.TBODY,c.TFOOT,c.THEAD,c.TEMPLATE,c.HTML]),wb=new Set([c.TABLE,c.TEMPLATE,c.HTML]),yb=new Set([c.TD,c.TH]),co=class{get currentTmplContentOrNode(){return this._isInTemplate()?this.treeAdapter.getTemplateContent(this.current):this.current}constructor(t,r,n){this.treeAdapter=r,this.handler=n,this.items=[],this.tagIDs=[],this.stackTop=-1,this.tmplCount=0,this.currentTagId=c.UNKNOWN,this.current=t}_indexOf(t){return this.items.lastIndexOf(t,this.stackTop)}_isInTemplate(){return this.currentTagId===c.TEMPLATE&&this.treeAdapter.getNamespaceURI(this.current)===B.HTML}_updateCurrentElement(){this.current=this.items[this.stackTop],this.currentTagId=this.tagIDs[this.stackTop]}push(t,r){this.stackTop++,this.items[this.stackTop]=t,this.current=t,this.tagIDs[this.stackTop]=r,this.currentTagId=r,this._isInTemplate()&&this.tmplCount++,this.handler.onItemPush(t,r,!0)}pop(){let t=this.current;this.tmplCount>0&&this._isInTemplate()&&this.tmplCount--,this.stackTop--,this._updateCurrentElement(),this.handler.onItemPop(t,!0)}replace(t,r){let n=this._indexOf(t);this.items[n]=r,n===this.stackTop&&(this.current=r)}insertAfter(t,r,n){let a=this._indexOf(t)+1;this.items.splice(a,0,r),this.tagIDs.splice(a,0,n),this.stackTop++,a===this.stackTop&&this._updateCurrentElement(),this.current&&this.currentTagId!==void 0&&this.handler.onItemPush(this.current,this.currentTagId,a===this.stackTop)}popUntilTagNamePopped(t){let r=this.stackTop+1;do r=this.tagIDs.lastIndexOf(t,r-1);while(r>0&&this.treeAdapter.getNamespaceURI(this.items[r])!==B.HTML);this.shortenToLength(Math.max(r,0))}shortenToLength(t){for(;this.stackTop>=t;){let r=this.current;this.tmplCount>0&&this._isInTemplate()&&(this.tmplCount-=1),this.stackTop--,this._updateCurrentElement(),this.handler.onItemPop(r,this.stackTop<t)}}popUntilElementPopped(t){let r=this._indexOf(t);this.shortenToLength(Math.max(r,0))}popUntilPopped(t,r){let n=this._indexOfTagNames(t,r);this.shortenToLength(Math.max(n,0))}popUntilNumberedHeaderPopped(){this.popUntilPopped(Cn,B.HTML)}popUntilTableCellPopped(){this.popUntilPopped(yb,B.HTML)}popAllUpToHtmlElement(){this.tmplCount=0,this.shortenToLength(1)}_indexOfTagNames(t,r){for(let n=this.stackTop;n>=0;n--)if(t.has(this.tagIDs[n])&&this.treeAdapter.getNamespaceURI(this.items[n])===r)return n;return-1}clearBackTo(t,r){let n=this._indexOfTagNames(t,r);this.shortenToLength(n+1)}clearBackToTableContext(){this.clearBackTo(wb,B.HTML)}clearBackToTableBodyContext(){this.clearBackTo(bb,B.HTML)}clearBackToTableRowContext(){this.clearBackTo(xb,B.HTML)}remove(t){let r=this._indexOf(t);r>=0&&(r===this.stackTop?this.pop():(this.items.splice(r,1),this.tagIDs.splice(r,1),this.stackTop--,this._updateCurrentElement(),this.handler.onItemPop(t,!1)))}tryPeekProperlyNestedBodyElement(){return this.stackTop>=1&&this.tagIDs[1]===c.BODY?this.items[1]:null}contains(t){return this._indexOf(t)>-1}getCommonAncestor(t){let r=this._indexOf(t)-1;return r>=0?this.items[r]:null}isRootHtmlElementCurrent(){return this.stackTop===0&&this.tagIDs[0]===c.HTML}hasInDynamicScope(t,r){for(let n=this.stackTop;n>=0;n--){let a=this.tagIDs[n];switch(this.treeAdapter.getNamespaceURI(this.items[n])){case B.HTML:{if(a===t)return!0;if(r.has(a))return!1;break}case B.SVG:{if(g1.has(a))return!1;break}case B.MATHML:{if(m1.has(a))return!1;break}}}return!0}hasInScope(t){return this.hasInDynamicScope(t,so)}hasInListItemScope(t){return this.hasInDynamicScope(t,mb)}hasInButtonScope(t){return this.hasInDynamicScope(t,gb)}hasNumberedHeaderInScope(){for(let t=this.stackTop;t>=0;t--){let r=this.tagIDs[t];switch(this.treeAdapter.getNamespaceURI(this.items[t])){case B.HTML:{if(Cn.has(r))return!0;if(so.has(r))return!1;break}case B.SVG:{if(g1.has(r))return!1;break}case B.MATHML:{if(m1.has(r))return!1;break}}}return!0}hasInTableScope(t){for(let r=this.stackTop;r>=0;r--)if(this.treeAdapter.getNamespaceURI(this.items[r])===B.HTML)switch(this.tagIDs[r]){case t:return!0;case c.TABLE:case c.HTML:return!1}return!0}hasTableBodyContextInTableScope(){for(let t=this.stackTop;t>=0;t--)if(this.treeAdapter.getNamespaceURI(this.items[t])===B.HTML)switch(this.tagIDs[t]){case c.TBODY:case c.THEAD:case c.TFOOT:return!0;case c.TABLE:case c.HTML:return!1}return!0}hasInSelectScope(t){for(let r=this.stackTop;r>=0;r--)if(this.treeAdapter.getNamespaceURI(this.items[r])===B.HTML)switch(this.tagIDs[r]){case t:return!0;case c.OPTION:case c.OPTGROUP:break;default:return!1}return!0}generateImpliedEndTags(){for(;this.currentTagId!==void 0&&x1.has(this.currentTagId);)this.pop()}generateImpliedEndTagsThoroughly(){for(;this.currentTagId!==void 0&&f1.has(this.currentTagId);)this.pop()}generateImpliedEndTagsWithExclusion(t){for(;this.currentTagId!==void 0&&this.currentTagId!==t&&f1.has(this.currentTagId);)this.pop()}};var Mt;(function(e){e[e.Marker=0]="Marker",e[e.Element=1]="Element"})(Mt||(Mt={}));var b1={type:Mt.Marker},uo=class{constructor(t){this.treeAdapter=t,this.entries=[],this.bookmark=null}_getNoahArkConditionCandidates(t,r){let n=[],a=r.length,i=this.treeAdapter.getTagName(t),o=this.treeAdapter.getNamespaceURI(t);for(let l=0;l<this.entries.length;l++){let s=this.entries[l];if(s.type===Mt.Marker)break;let{element:u}=s;if(this.treeAdapter.getTagName(u)===i&&this.treeAdapter.getNamespaceURI(u)===o){let p=this.treeAdapter.getAttrList(u);p.length===a&&n.push({idx:l,attrs:p})}}return n}_ensureNoahArkCondition(t){if(this.entries.length<3)return;let r=this.treeAdapter.getAttrList(t),n=this._getNoahArkConditionCandidates(t,r);if(n.length<3)return;let a=new Map(r.map(o=>[o.name,o.value])),i=0;for(let o=0;o<n.length;o++){let l=n[o];l.attrs.every(s=>a.get(s.name)===s.value)&&(i+=1,i>=3&&this.entries.splice(l.idx,1))}}insertMarker(){this.entries.unshift(b1)}pushElement(t,r){this._ensureNoahArkCondition(t),this.entries.unshift({type:Mt.Element,element:t,token:r})}insertElementAfterBookmark(t,r){let n=this.entries.indexOf(this.bookmark);this.entries.splice(n,0,{type:Mt.Element,element:t,token:r})}removeEntry(t){let r=this.entries.indexOf(t);r!==-1&&this.entries.splice(r,1)}clearToLastMarker(){let t=this.entries.indexOf(b1);t===-1?this.entries.length=0:this.entries.splice(0,t+1)}getElementEntryInScopeWithTagName(t){let r=this.entries.find(n=>n.type===Mt.Marker||this.treeAdapter.getTagName(n.element)===t);return r&&r.type===Mt.Element?r:null}getElementEntry(t){return this.entries.find(r=>r.type===Mt.Element&&r.element===t)}};var Lt={createDocument(){return{nodeName:"#document",mode:tt.NO_QUIRKS,childNodes:[]}},createDocumentFragment(){return{nodeName:"#document-fragment",childNodes:[]}},createElement(e,t,r){return{nodeName:e,tagName:e,attrs:r,namespaceURI:t,childNodes:[],parentNode:null}},createCommentNode(e){return{nodeName:"#comment",data:e,parentNode:null}},createTextNode(e){return{nodeName:"#text",value:e,parentNode:null}},appendChild(e,t){e.childNodes.push(t),t.parentNode=e},insertBefore(e,t,r){let n=e.childNodes.indexOf(r);e.childNodes.splice(n,0,t),t.parentNode=e},setTemplateContent(e,t){e.content=t},getTemplateContent(e){return e.content},setDocumentType(e,t,r,n){let a=e.childNodes.find(i=>i.nodeName==="#documentType");if(a)a.name=t,a.publicId=r,a.systemId=n;else{let i={nodeName:"#documentType",name:t,publicId:r,systemId:n,parentNode:null};Lt.appendChild(e,i)}},setDocumentMode(e,t){e.mode=t},getDocumentMode(e){return e.mode},detachNode(e){if(e.parentNode){let t=e.parentNode.childNodes.indexOf(e);e.parentNode.childNodes.splice(t,1),e.parentNode=null}},insertText(e,t){if(e.childNodes.length>0){let r=e.childNodes[e.childNodes.length-1];if(Lt.isTextNode(r)){r.value+=t;return}}Lt.appendChild(e,Lt.createTextNode(t))},insertTextBefore(e,t,r){let n=e.childNodes[e.childNodes.indexOf(r)-1];n&&Lt.isTextNode(n)?n.value+=t:Lt.insertBefore(e,Lt.createTextNode(t),r)},adoptAttributes(e,t){let r=new Set(e.attrs.map(n=>n.name));for(let n=0;n<t.length;n++)r.has(t[n].name)||e.attrs.push(t[n])},getFirstChild(e){return e.childNodes[0]},getChildNodes(e){return e.childNodes},getParentNode(e){return e.parentNode},getAttrList(e){return e.attrs},getTagName(e){return e.tagName},getNamespaceURI(e){return e.namespaceURI},getTextNodeContent(e){return e.value},getCommentNodeContent(e){return e.data},getDocumentTypeNodeName(e){return e.name},getDocumentTypeNodePublicId(e){return e.publicId},getDocumentTypeNodeSystemId(e){return e.systemId},isTextNode(e){return e.nodeName==="#text"},isCommentNode(e){return e.nodeName==="#comment"},isDocumentTypeNode(e){return e.nodeName==="#documentType"},isElementNode(e){return Object.prototype.hasOwnProperty.call(e,"tagName")},setNodeSourceCodeLocation(e,t){e.sourceCodeLocation=t},getNodeSourceCodeLocation(e){return e.sourceCodeLocation},updateNodeSourceCodeLocation(e,t){e.sourceCodeLocation={...e.sourceCodeLocation,...t}}};var y1="html",Tb="about:legacy-compat",Eb="http://www.ibm.com/data/dtd/v11/ibmxhtml1-transitional.dtd",T1=["+//silmaril//dtd html pro v0r11 19970101//","-//as//dtd html 3.0 aswedit + extensions//","-//advasoft ltd//dtd html 3.0 aswedit + extensions//","-//ietf//dtd html 2.0 level 1//","-//ietf//dtd html 2.0 level 2//","-//ietf//dtd html 2.0 strict level 1//","-//ietf//dtd html 2.0 strict level 2//","-//ietf//dtd html 2.0 strict//","-//ietf//dtd html 2.0//","-//ietf//dtd html 2.1e//","-//ietf//dtd html 3.0//","-//ietf//dtd html 3.2 final//","-//ietf//dtd html 3.2//","-//ietf//dtd html 3//","-//ietf//dtd html level 0//","-//ietf//dtd html level 1//","-//ietf//dtd html level 2//","-//ietf//dtd html level 3//","-//ietf//dtd html strict level 0//","-//ietf//dtd html strict level 1//","-//ietf//dtd html strict level 2//","-//ietf//dtd html strict level 3//","-//ietf//dtd html strict//","-//ietf//dtd html//","-//metrius//dtd metrius presentational//","-//microsoft//dtd internet explorer 2.0 html strict//","-//microsoft//dtd internet explorer 2.0 html//","-//microsoft//dtd internet explorer 2.0 tables//","-//microsoft//dtd internet explorer 3.0 html strict//","-//microsoft//dtd internet explorer 3.0 html//","-//microsoft//dtd internet explorer 3.0 tables//","-//netscape comm. corp.//dtd html//","-//netscape comm. corp.//dtd strict html//","-//o'reilly and associates//dtd html 2.0//","-//o'reilly and associates//dtd html extended 1.0//","-//o'reilly and associates//dtd html extended relaxed 1.0//","-//sq//dtd html 2.0 hotmetal + extensions//","-//softquad software//dtd hotmetal pro 6.0::19990601::extensions to html 4.0//","-//softquad//dtd hotmetal pro 4.0::19971010::extensions to html 4.0//","-//spyglass//dtd html 2.0 extended//","-//sun microsystems corp.//dtd hotjava html//","-//sun microsystems corp.//dtd hotjava strict html//","-//w3c//dtd html 3 1995-03-24//","-//w3c//dtd html 3.2 draft//","-//w3c//dtd html 3.2 final//","-//w3c//dtd html 3.2//","-//w3c//dtd html 3.2s draft//","-//w3c//dtd html 4.0 frameset//","-//w3c//dtd html 4.0 transitional//","-//w3c//dtd html experimental 19960712//","-//w3c//dtd html experimental 970421//","-//w3c//dtd w3 html//","-//w3o//dtd w3 html 3.0//","-//webtechs//dtd mozilla html 2.0//","-//webtechs//dtd mozilla html//"],kb=[...T1,"-//w3c//dtd html 4.01 frameset//","-//w3c//dtd html 4.01 transitional//"],vb=new Set(["-//w3o//dtd w3 html strict 3.0//en//","-/w3c/dtd html 4.0 transitional/en","html"]),E1=["-//w3c//dtd xhtml 1.0 frameset//","-//w3c//dtd xhtml 1.0 transitional//"],Sb=[...E1,"-//w3c//dtd html 4.01 frameset//","-//w3c//dtd html 4.01 transitional//"];function w1(e,t){return t.some(r=>e.startsWith(r))}function k1(e){return e.name===y1&&e.publicId===null&&(e.systemId===null||e.systemId===Tb)}function v1(e){if(e.name!==y1)return tt.QUIRKS;let{systemId:t}=e;if(t&&t.toLowerCase()===Eb)return tt.QUIRKS;let{publicId:r}=e;if(r!==null){if(r=r.toLowerCase(),vb.has(r))return tt.QUIRKS;let n=t===null?kb:T1;if(w1(r,n))return tt.QUIRKS;if(n=t===null?E1:Sb,w1(r,n))return tt.LIMITED_QUIRKS}return tt.NO_QUIRKS}var fo={};an(fo,{SVG_TAG_NAMES_ADJUSTMENT_MAP:()=>A1,adjustTokenMathMLAttrs:()=>po,adjustTokenSVGAttrs:()=>ho,adjustTokenSVGTagName:()=>kc,adjustTokenXMLAttrs:()=>ha,causesExit:()=>Ec,isIntegrationPoint:()=>vc});var S1={TEXT_HTML:"text/html",APPLICATION_XML:"application/xhtml+xml"},Cb="definitionurl",Ib="definitionURL",_b=new Map(["attributeName","attributeType","baseFrequency","baseProfile","calcMode","clipPathUnits","diffuseConstant","edgeMode","filterUnits","glyphRef","gradientTransform","gradientUnits","kernelMatrix","kernelUnitLength","keyPoints","keySplines","keyTimes","lengthAdjust","limitingConeAngle","markerHeight","markerUnits","markerWidth","maskContentUnits","maskUnits","numOctaves","pathLength","patternContentUnits","patternTransform","patternUnits","pointsAtX","pointsAtY","pointsAtZ","preserveAlpha","preserveAspectRatio","primitiveUnits","refX","refY","repeatCount","repeatDur","requiredExtensions","requiredFeatures","specularConstant","specularExponent","spreadMethod","startOffset","stdDeviation","stitchTiles","surfaceScale","systemLanguage","tableValues","targetX","targetY","textLength","viewBox","viewTarget","xChannelSelector","yChannelSelector","zoomAndPan"].map(e=>[e.toLowerCase(),e])),Nb=new Map([["xlink:actuate",{prefix:"xlink",name:"actuate",namespace:B.XLINK}],["xlink:arcrole",{prefix:"xlink",name:"arcrole",namespace:B.XLINK}],["xlink:href",{prefix:"xlink",name:"href",namespace:B.XLINK}],["xlink:role",{prefix:"xlink",name:"role",namespace:B.XLINK}],["xlink:show",{prefix:"xlink",name:"show",namespace:B.XLINK}],["xlink:title",{prefix:"xlink",name:"title",namespace:B.XLINK}],["xlink:type",{prefix:"xlink",name:"type",namespace:B.XLINK}],["xml:lang",{prefix:"xml",name:"lang",namespace:B.XML}],["xml:space",{prefix:"xml",name:"space",namespace:B.XML}],["xmlns",{prefix:"",name:"xmlns",namespace:B.XMLNS}],["xmlns:xlink",{prefix:"xmlns",name:"xlink",namespace:B.XMLNS}]]),A1=new Map(["altGlyph","altGlyphDef","altGlyphItem","animateColor","animateMotion","animateTransform","clipPath","feBlend","feColorMatrix","feComponentTransfer","feComposite","feConvolveMatrix","feDiffuseLighting","feDisplacementMap","feDistantLight","feFlood","feFuncA","feFuncB","feFuncG","feFuncR","feGaussianBlur","feImage","feMerge","feMergeNode","feMorphology","feOffset","fePointLight","feSpecularLighting","feSpotLight","feTile","feTurbulence","foreignObject","glyphRef","linearGradient","radialGradient","textPath"].map(e=>[e.toLowerCase(),e])),Db=new Set([c.B,c.BIG,c.BLOCKQUOTE,c.BODY,c.BR,c.CENTER,c.CODE,c.DD,c.DIV,c.DL,c.DT,c.EM,c.EMBED,c.H1,c.H2,c.H3,c.H4,c.H5,c.H6,c.HEAD,c.HR,c.I,c.IMG,c.LI,c.LISTING,c.MENU,c.META,c.NOBR,c.OL,c.P,c.PRE,c.RUBY,c.S,c.SMALL,c.SPAN,c.STRONG,c.STRIKE,c.SUB,c.SUP,c.TABLE,c.TT,c.U,c.UL,c.VAR]);function Ec(e){let t=e.tagID;return t===c.FONT&&e.attrs.some(({name:n})=>n===Qt.COLOR||n===Qt.SIZE||n===Qt.FACE)||Db.has(t)}function po(e){for(let t=0;t<e.attrs.length;t++)if(e.attrs[t].name===Cb){e.attrs[t].name=Ib;break}}function ho(e){for(let t=0;t<e.attrs.length;t++){let r=_b.get(e.attrs[t].name);r!=null&&(e.attrs[t].name=r)}}function ha(e){for(let t=0;t<e.attrs.length;t++){let r=Nb.get(e.attrs[t].name);r&&(e.attrs[t].prefix=r.prefix,e.attrs[t].name=r.name,e.attrs[t].namespace=r.namespace)}}function kc(e){let t=A1.get(e.tagName);t!=null&&(e.tagName=t,e.tagID=Dr(e.tagName))}function Mb(e,t){return t===B.MATHML&&(e===c.MI||e===c.MO||e===c.MN||e===c.MS||e===c.MTEXT)}function Lb(e,t,r){if(t===B.MATHML&&e===c.ANNOTATION_XML){for(let n=0;n<r.length;n++)if(r[n].name===Qt.ENCODING){let a=r[n].value.toLowerCase();return a===S1.TEXT_HTML||a===S1.APPLICATION_XML}}return t===B.SVG&&(e===c.FOREIGN_OBJECT||e===c.DESC||e===c.TITLE)}function vc(e,t,r,n){return(!n||n===B.HTML)&&Lb(e,t,r)||(!n||n===B.MATHML)&&Mb(e,t)}var Ob="hidden",Rb=8,zb=3,v;(function(e){e[e.INITIAL=0]="INITIAL",e[e.BEFORE_HTML=1]="BEFORE_HTML",e[e.BEFORE_HEAD=2]="BEFORE_HEAD",e[e.IN_HEAD=3]="IN_HEAD",e[e.IN_HEAD_NO_SCRIPT=4]="IN_HEAD_NO_SCRIPT",e[e.AFTER_HEAD=5]="AFTER_HEAD",e[e.IN_BODY=6]="IN_BODY",e[e.TEXT=7]="TEXT",e[e.IN_TABLE=8]="IN_TABLE",e[e.IN_TABLE_TEXT=9]="IN_TABLE_TEXT",e[e.IN_CAPTION=10]="IN_CAPTION",e[e.IN_COLUMN_GROUP=11]="IN_COLUMN_GROUP",e[e.IN_TABLE_BODY=12]="IN_TABLE_BODY",e[e.IN_ROW=13]="IN_ROW",e[e.IN_CELL=14]="IN_CELL",e[e.IN_SELECT=15]="IN_SELECT",e[e.IN_SELECT_IN_TABLE=16]="IN_SELECT_IN_TABLE",e[e.IN_TEMPLATE=17]="IN_TEMPLATE",e[e.AFTER_BODY=18]="AFTER_BODY",e[e.IN_FRAMESET=19]="IN_FRAMESET",e[e.AFTER_FRAMESET=20]="AFTER_FRAMESET",e[e.AFTER_AFTER_BODY=21]="AFTER_AFTER_BODY",e[e.AFTER_AFTER_FRAMESET=22]="AFTER_AFTER_FRAMESET"})(v||(v={}));var Pb={startLine:-1,startCol:-1,startOffset:-1,endLine:-1,endCol:-1,endOffset:-1},N1=new Set([c.TABLE,c.TBODY,c.TFOOT,c.THEAD,c.TR]),C1={scriptingEnabled:!0,sourceCodeLocationInfo:!1,treeAdapter:Lt,onParseError:null},Kr=class{constructor(t,r,n=null,a=null){this.fragmentContext=n,this.scriptHandler=a,this.currentToken=null,this.stopped=!1,this.insertionMode=v.INITIAL,this.originalInsertionMode=v.INITIAL,this.headElement=null,this.formElement=null,this.currentNotInHTML=!1,this.tmplInsertionModeStack=[],this.pendingCharacterTokens=[],this.hasNonWhitespacePendingCharacterToken=!1,this.framesetOk=!0,this.skipNextNewLine=!1,this.fosterParentingEnabled=!1,this.options={...C1,...t},this.treeAdapter=this.options.treeAdapter,this.onParseError=this.options.onParseError,this.onParseError&&(this.options.sourceCodeLocationInfo=!0),this.document=r!=null?r:this.treeAdapter.createDocument(),this.tokenizer=new da(this.options,this),this.activeFormattingElements=new uo(this.treeAdapter),this.fragmentContextID=n?Dr(this.treeAdapter.getTagName(n)):c.UNKNOWN,this._setContextModes(n!=null?n:this.document,this.fragmentContextID),this.openElements=new co(this.document,this.treeAdapter,this)}static parse(t,r){let n=new this(r);return n.tokenizer.write(t,!0),n.document}static getFragmentParser(t,r){let n={...C1,...r};t!=null||(t=n.treeAdapter.createElement(M.TEMPLATE,B.HTML,[]));let a=n.treeAdapter.createElement("documentmock",B.HTML,[]),i=new this(n,a,t);return i.fragmentContextID===c.TEMPLATE&&i.tmplInsertionModeStack.unshift(v.IN_TEMPLATE),i._initTokenizerForFragmentParsing(),i._insertFakeRootElement(),i._resetInsertionMode(),i._findFormInFragmentContext(),i}getFragment(){let t=this.treeAdapter.getFirstChild(this.document),r=this.treeAdapter.createDocumentFragment();return this._adoptNodes(t,r),r}_err(t,r,n){var a;if(!this.onParseError)return;let i=(a=t.location)!==null&&a!==void 0?a:Pb,o={code:r,startLine:i.startLine,startCol:i.startCol,startOffset:i.startOffset,endLine:n?i.startLine:i.endLine,endCol:n?i.startCol:i.endCol,endOffset:n?i.startOffset:i.endOffset};this.onParseError(o)}onItemPush(t,r,n){var a,i;(i=(a=this.treeAdapter).onItemPush)===null||i===void 0||i.call(a,t),n&&this.openElements.stackTop>0&&this._setContextModes(t,r)}onItemPop(t,r){var n,a;if(this.options.sourceCodeLocationInfo&&this._setEndLocation(t,this.currentToken),(a=(n=this.treeAdapter).onItemPop)===null||a===void 0||a.call(n,t,this.openElements.current),r){let i,o;this.openElements.stackTop===0&&this.fragmentContext?(i=this.fragmentContext,o=this.fragmentContextID):{current:i,currentTagId:o}=this.openElements,this._setContextModes(i,o)}}_setContextModes(t,r){let n=t===this.document||t&&this.treeAdapter.getNamespaceURI(t)===B.HTML;this.currentNotInHTML=!n,this.tokenizer.inForeignNode=!n&&t!==void 0&&r!==void 0&&!this._isIntegrationPoint(r,t)}_switchToTextParsing(t,r){this._insertElement(t,B.HTML),this.tokenizer.state=r,this.originalInsertionMode=this.insertionMode,this.insertionMode=v.TEXT}switchToPlaintextParsing(){this.insertionMode=v.TEXT,this.originalInsertionMode=v.IN_BODY,this.tokenizer.state=Ie.PLAINTEXT}_getAdjustedCurrentElement(){return this.openElements.stackTop===0&&this.fragmentContext?this.fragmentContext:this.openElements.current}_findFormInFragmentContext(){let t=this.fragmentContext;for(;t;){if(this.treeAdapter.getTagName(t)===M.FORM){this.formElement=t;break}t=this.treeAdapter.getParentNode(t)}}_initTokenizerForFragmentParsing(){if(!(!this.fragmentContext||this.treeAdapter.getNamespaceURI(this.fragmentContext)!==B.HTML))switch(this.fragmentContextID){case c.TITLE:case c.TEXTAREA:{this.tokenizer.state=Ie.RCDATA;break}case c.STYLE:case c.XMP:case c.IFRAME:case c.NOEMBED:case c.NOFRAMES:case c.NOSCRIPT:{this.tokenizer.state=Ie.RAWTEXT;break}case c.SCRIPT:{this.tokenizer.state=Ie.SCRIPT_DATA;break}case c.PLAINTEXT:{this.tokenizer.state=Ie.PLAINTEXT;break}default:}}_setDocumentType(t){let r=t.name||"",n=t.publicId||"",a=t.systemId||"";if(this.treeAdapter.setDocumentType(this.document,r,n,a),t.location){let o=this.treeAdapter.getChildNodes(this.document).find(l=>this.treeAdapter.isDocumentTypeNode(l));o&&this.treeAdapter.setNodeSourceCodeLocation(o,t.location)}}_attachElementToTree(t,r){if(this.options.sourceCodeLocationInfo){let n=r&&{...r,startTag:r};this.treeAdapter.setNodeSourceCodeLocation(t,n)}if(this._shouldFosterParentOnInsertion())this._fosterParentElement(t);else{let n=this.openElements.currentTmplContentOrNode;this.treeAdapter.appendChild(n!=null?n:this.document,t)}}_appendElement(t,r){let n=this.treeAdapter.createElement(t.tagName,r,t.attrs);this._attachElementToTree(n,t.location)}_insertElement(t,r){let n=this.treeAdapter.createElement(t.tagName,r,t.attrs);this._attachElementToTree(n,t.location),this.openElements.push(n,t.tagID)}_insertFakeElement(t,r){let n=this.treeAdapter.createElement(t,B.HTML,[]);this._attachElementToTree(n,null),this.openElements.push(n,r)}_insertTemplate(t){let r=this.treeAdapter.createElement(t.tagName,B.HTML,t.attrs),n=this.treeAdapter.createDocumentFragment();this.treeAdapter.setTemplateContent(r,n),this._attachElementToTree(r,t.location),this.openElements.push(r,t.tagID),this.options.sourceCodeLocationInfo&&this.treeAdapter.setNodeSourceCodeLocation(n,null)}_insertFakeRootElement(){let t=this.treeAdapter.createElement(M.HTML,B.HTML,[]);this.options.sourceCodeLocationInfo&&this.treeAdapter.setNodeSourceCodeLocation(t,null),this.treeAdapter.appendChild(this.openElements.current,t),this.openElements.push(t,c.HTML)}_appendCommentNode(t,r){let n=this.treeAdapter.createCommentNode(t.data);this.treeAdapter.appendChild(r,n),this.options.sourceCodeLocationInfo&&this.treeAdapter.setNodeSourceCodeLocation(n,t.location)}_insertCharacters(t){let r,n;if(this._shouldFosterParentOnInsertion()?({parent:r,beforeElement:n}=this._findFosterParentingLocation(),n?this.treeAdapter.insertTextBefore(r,t.chars,n):this.treeAdapter.insertText(r,t.chars)):(r=this.openElements.currentTmplContentOrNode,this.treeAdapter.insertText(r,t.chars)),!t.location)return;let a=this.treeAdapter.getChildNodes(r),i=n?a.lastIndexOf(n):a.length,o=a[i-1];if(this.treeAdapter.getNodeSourceCodeLocation(o)){let{endLine:s,endCol:u,endOffset:p}=t.location;this.treeAdapter.updateNodeSourceCodeLocation(o,{endLine:s,endCol:u,endOffset:p})}else this.options.sourceCodeLocationInfo&&this.treeAdapter.setNodeSourceCodeLocation(o,t.location)}_adoptNodes(t,r){for(let n=this.treeAdapter.getFirstChild(t);n;n=this.treeAdapter.getFirstChild(t))this.treeAdapter.detachNode(n),this.treeAdapter.appendChild(r,n)}_setEndLocation(t,r){if(this.treeAdapter.getNodeSourceCodeLocation(t)&&r.location){let n=r.location,a=this.treeAdapter.getTagName(t),i=r.type===xe.END_TAG&&a===r.tagName?{endTag:{...n},endLine:n.endLine,endCol:n.endCol,endOffset:n.endOffset}:{endLine:n.startLine,endCol:n.startCol,endOffset:n.startOffset};this.treeAdapter.updateNodeSourceCodeLocation(t,i)}}shouldProcessStartTagTokenInForeignContent(t){if(!this.currentNotInHTML)return!1;let r,n;return this.openElements.stackTop===0&&this.fragmentContext?(r=this.fragmentContext,n=this.fragmentContextID):{current:r,currentTagId:n}=this.openElements,t.tagID===c.SVG&&this.treeAdapter.getTagName(r)===M.ANNOTATION_XML&&this.treeAdapter.getNamespaceURI(r)===B.MATHML?!1:this.tokenizer.inForeignNode||(t.tagID===c.MGLYPH||t.tagID===c.MALIGNMARK)&&n!==void 0&&!this._isIntegrationPoint(n,r,B.HTML)}_processToken(t){switch(t.type){case xe.CHARACTER:{this.onCharacter(t);break}case xe.NULL_CHARACTER:{this.onNullCharacter(t);break}case xe.COMMENT:{this.onComment(t);break}case xe.DOCTYPE:{this.onDoctype(t);break}case xe.START_TAG:{this._processStartTag(t);break}case xe.END_TAG:{this.onEndTag(t);break}case xe.EOF:{this.onEof(t);break}case xe.WHITESPACE_CHARACTER:{this.onWhitespaceCharacter(t);break}}}_isIntegrationPoint(t,r,n){let a=this.treeAdapter.getNamespaceURI(r),i=this.treeAdapter.getAttrList(r);return vc(t,a,i,n)}_reconstructActiveFormattingElements(){let t=this.activeFormattingElements.entries.length;if(t){let r=this.activeFormattingElements.entries.findIndex(a=>a.type===Mt.Marker||this.openElements.contains(a.element)),n=r===-1?t-1:r-1;for(let a=n;a>=0;a--){let i=this.activeFormattingElements.entries[a];this._insertElement(i.token,this.treeAdapter.getNamespaceURI(i.element)),i.element=this.openElements.current}}}_closeTableCell(){this.openElements.generateImpliedEndTags(),this.openElements.popUntilTableCellPopped(),this.activeFormattingElements.clearToLastMarker(),this.insertionMode=v.IN_ROW}_closePElement(){this.openElements.generateImpliedEndTagsWithExclusion(c.P),this.openElements.popUntilTagNamePopped(c.P)}_resetInsertionMode(){for(let t=this.openElements.stackTop;t>=0;t--)switch(t===0&&this.fragmentContext?this.fragmentContextID:this.openElements.tagIDs[t]){case c.TR:{this.insertionMode=v.IN_ROW;return}case c.TBODY:case c.THEAD:case c.TFOOT:{this.insertionMode=v.IN_TABLE_BODY;return}case c.CAPTION:{this.insertionMode=v.IN_CAPTION;return}case c.COLGROUP:{this.insertionMode=v.IN_COLUMN_GROUP;return}case c.TABLE:{this.insertionMode=v.IN_TABLE;return}case c.BODY:{this.insertionMode=v.IN_BODY;return}case c.FRAMESET:{this.insertionMode=v.IN_FRAMESET;return}case c.SELECT:{this._resetInsertionModeForSelect(t);return}case c.TEMPLATE:{this.insertionMode=this.tmplInsertionModeStack[0];return}case c.HTML:{this.insertionMode=this.headElement?v.AFTER_HEAD:v.BEFORE_HEAD;return}case c.TD:case c.TH:{if(t>0){this.insertionMode=v.IN_CELL;return}break}case c.HEAD:{if(t>0){this.insertionMode=v.IN_HEAD;return}break}}this.insertionMode=v.IN_BODY}_resetInsertionModeForSelect(t){if(t>0)for(let r=t-1;r>0;r--){let n=this.openElements.tagIDs[r];if(n===c.TEMPLATE)break;if(n===c.TABLE){this.insertionMode=v.IN_SELECT_IN_TABLE;return}}this.insertionMode=v.IN_SELECT}_isElementCausesFosterParenting(t){return N1.has(t)}_shouldFosterParentOnInsertion(){return this.fosterParentingEnabled&&this.openElements.currentTagId!==void 0&&this._isElementCausesFosterParenting(this.openElements.currentTagId)}_findFosterParentingLocation(){for(let t=this.openElements.stackTop;t>=0;t--){let r=this.openElements.items[t];switch(this.openElements.tagIDs[t]){case c.TEMPLATE:{if(this.treeAdapter.getNamespaceURI(r)===B.HTML)return{parent:this.treeAdapter.getTemplateContent(r),beforeElement:null};break}case c.TABLE:{let n=this.treeAdapter.getParentNode(r);return n?{parent:n,beforeElement:r}:{parent:this.openElements.items[t-1],beforeElement:null}}default:}}return{parent:this.openElements.items[0],beforeElement:null}}_fosterParentElement(t){let r=this._findFosterParentingLocation();r.beforeElement?this.treeAdapter.insertBefore(r.parent,t,r.beforeElement):this.treeAdapter.appendChild(r.parent,t)}_isSpecialElement(t,r){let n=this.treeAdapter.getNamespaceURI(t);return Tc[n].has(r)}onCharacter(t){if(this.skipNextNewLine=!1,this.tokenizer.inForeignNode){h5(this,t);return}switch(this.insertionMode){case v.INITIAL:{fa(this,t);break}case v.BEFORE_HTML:{ga(this,t);break}case v.BEFORE_HEAD:{xa(this,t);break}case v.IN_HEAD:{ba(this,t);break}case v.IN_HEAD_NO_SCRIPT:{wa(this,t);break}case v.AFTER_HEAD:{ya(this,t);break}case v.IN_BODY:case v.IN_CAPTION:case v.IN_CELL:case v.IN_TEMPLATE:{M1(this,t);break}case v.TEXT:case v.IN_SELECT:case v.IN_SELECT_IN_TABLE:{this._insertCharacters(t);break}case v.IN_TABLE:case v.IN_TABLE_BODY:case v.IN_ROW:{Sc(this,t);break}case v.IN_TABLE_TEXT:{B1(this,t);break}case v.IN_COLUMN_GROUP:{go(this,t);break}case v.AFTER_BODY:{xo(this,t);break}case v.AFTER_AFTER_BODY:{mo(this,t);break}default:}}onNullCharacter(t){if(this.skipNextNewLine=!1,this.tokenizer.inForeignNode){d5(this,t);return}switch(this.insertionMode){case v.INITIAL:{fa(this,t);break}case v.BEFORE_HTML:{ga(this,t);break}case v.BEFORE_HEAD:{xa(this,t);break}case v.IN_HEAD:{ba(this,t);break}case v.IN_HEAD_NO_SCRIPT:{wa(this,t);break}case v.AFTER_HEAD:{ya(this,t);break}case v.TEXT:{this._insertCharacters(t);break}case v.IN_TABLE:case v.IN_TABLE_BODY:case v.IN_ROW:{Sc(this,t);break}case v.IN_COLUMN_GROUP:{go(this,t);break}case v.AFTER_BODY:{xo(this,t);break}case v.AFTER_AFTER_BODY:{mo(this,t);break}default:}}onComment(t){if(this.skipNextNewLine=!1,this.currentNotInHTML){Ac(this,t);return}switch(this.insertionMode){case v.INITIAL:case v.BEFORE_HTML:case v.BEFORE_HEAD:case v.IN_HEAD:case v.IN_HEAD_NO_SCRIPT:case v.AFTER_HEAD:case v.IN_BODY:case v.IN_TABLE:case v.IN_CAPTION:case v.IN_COLUMN_GROUP:case v.IN_TABLE_BODY:case v.IN_ROW:case v.IN_CELL:case v.IN_SELECT:case v.IN_SELECT_IN_TABLE:case v.IN_TEMPLATE:case v.IN_FRAMESET:case v.AFTER_FRAMESET:{Ac(this,t);break}case v.IN_TABLE_TEXT:{ma(this,t);break}case v.AFTER_BODY:{Yb(this,t);break}case v.AFTER_AFTER_BODY:case v.AFTER_AFTER_FRAMESET:{Vb(this,t);break}default:}}onDoctype(t){switch(this.skipNextNewLine=!1,this.insertionMode){case v.INITIAL:{Gb(this,t);break}case v.BEFORE_HEAD:case v.IN_HEAD:case v.IN_HEAD_NO_SCRIPT:case v.AFTER_HEAD:{this._err(t,R.misplacedDoctype);break}case v.IN_TABLE_TEXT:{ma(this,t);break}default:}}onStartTag(t){this.skipNextNewLine=!1,this.currentToken=t,this._processStartTag(t),t.selfClosing&&!t.ackSelfClosing&&this._err(t,R.nonVoidHtmlElementStartTagWithTrailingSolidus)}_processStartTag(t){this.shouldProcessStartTagTokenInForeignContent(t)?f5(this,t):this._startTagOutsideForeignContent(t)}_startTagOutsideForeignContent(t){switch(this.insertionMode){case v.INITIAL:{fa(this,t);break}case v.BEFORE_HTML:{jb(this,t);break}case v.BEFORE_HEAD:{Qb(this,t);break}case v.IN_HEAD:{Ot(this,t);break}case v.IN_HEAD_NO_SCRIPT:{Zb(this,t);break}case v.AFTER_HEAD:{e6(this,t);break}case v.IN_BODY:{rt(this,t);break}case v.IN_TABLE:{_n(this,t);break}case v.IN_TABLE_TEXT:{ma(this,t);break}case v.IN_CAPTION:{$6(this,t);break}case v.IN_COLUMN_GROUP:{Nc(this,t);break}case v.IN_TABLE_BODY:{yo(this,t);break}case v.IN_ROW:{To(this,t);break}case v.IN_CELL:{J6(this,t);break}case v.IN_SELECT:{U1(this,t);break}case v.IN_SELECT_IN_TABLE:{t5(this,t);break}case v.IN_TEMPLATE:{n5(this,t);break}case v.AFTER_BODY:{i5(this,t);break}case v.IN_FRAMESET:{o5(this,t);break}case v.AFTER_FRAMESET:{s5(this,t);break}case v.AFTER_AFTER_BODY:{u5(this,t);break}case v.AFTER_AFTER_FRAMESET:{p5(this,t);break}default:}}onEndTag(t){this.skipNextNewLine=!1,this.currentToken=t,this.currentNotInHTML?m5(this,t):this._endTagOutsideForeignContent(t)}_endTagOutsideForeignContent(t){switch(this.insertionMode){case v.INITIAL:{fa(this,t);break}case v.BEFORE_HTML:{Xb(this,t);break}case v.BEFORE_HEAD:{$b(this,t);break}case v.IN_HEAD:{Kb(this,t);break}case v.IN_HEAD_NO_SCRIPT:{Jb(this,t);break}case v.AFTER_HEAD:{t6(this,t);break}case v.IN_BODY:{wo(this,t);break}case v.TEXT:{H6(this,t);break}case v.IN_TABLE:{Ta(this,t);break}case v.IN_TABLE_TEXT:{ma(this,t);break}case v.IN_CAPTION:{K6(this,t);break}case v.IN_COLUMN_GROUP:{Z6(this,t);break}case v.IN_TABLE_BODY:{Cc(this,t);break}case v.IN_ROW:{H1(this,t);break}case v.IN_CELL:{e5(this,t);break}case v.IN_SELECT:{q1(this,t);break}case v.IN_SELECT_IN_TABLE:{r5(this,t);break}case v.IN_TEMPLATE:{a5(this,t);break}case v.AFTER_BODY:{Y1(this,t);break}case v.IN_FRAMESET:{l5(this,t);break}case v.AFTER_FRAMESET:{c5(this,t);break}case v.AFTER_AFTER_BODY:{mo(this,t);break}default:}}onEof(t){switch(this.insertionMode){case v.INITIAL:{fa(this,t);break}case v.BEFORE_HTML:{ga(this,t);break}case v.BEFORE_HEAD:{xa(this,t);break}case v.IN_HEAD:{ba(this,t);break}case v.IN_HEAD_NO_SCRIPT:{wa(this,t);break}case v.AFTER_HEAD:{ya(this,t);break}case v.IN_BODY:case v.IN_TABLE:case v.IN_CAPTION:case v.IN_COLUMN_GROUP:case v.IN_TABLE_BODY:case v.IN_ROW:case v.IN_CELL:case v.IN_SELECT:case v.IN_SELECT_IN_TABLE:{z1(this,t);break}case v.TEXT:{U6(this,t);break}case v.IN_TABLE_TEXT:{ma(this,t);break}case v.IN_TEMPLATE:{W1(this,t);break}case v.AFTER_BODY:case v.IN_FRAMESET:case v.AFTER_FRAMESET:case v.AFTER_AFTER_BODY:case v.AFTER_AFTER_FRAMESET:{_c(this,t);break}default:}}onWhitespaceCharacter(t){if(this.skipNextNewLine&&(this.skipNextNewLine=!1,t.chars.charCodeAt(0)===w.LINE_FEED)){if(t.chars.length===1)return;t.chars=t.chars.substr(1)}if(this.tokenizer.inForeignNode){this._insertCharacters(t);return}switch(this.insertionMode){case v.IN_HEAD:case v.IN_HEAD_NO_SCRIPT:case v.AFTER_HEAD:case v.TEXT:case v.IN_COLUMN_GROUP:case v.IN_SELECT:case v.IN_SELECT_IN_TABLE:case v.IN_FRAMESET:case v.AFTER_FRAMESET:{this._insertCharacters(t);break}case v.IN_BODY:case v.IN_CAPTION:case v.IN_CELL:case v.IN_TEMPLATE:case v.AFTER_BODY:case v.AFTER_AFTER_BODY:case v.AFTER_AFTER_FRAMESET:{D1(this,t);break}case v.IN_TABLE:case v.IN_TABLE_BODY:case v.IN_ROW:{Sc(this,t);break}case v.IN_TABLE_TEXT:{P1(this,t);break}default:}}};function Bb(e,t){let r=e.activeFormattingElements.getElementEntryInScopeWithTagName(t.tagName);return r?e.openElements.contains(r.element)?e.openElements.hasInScope(t.tagID)||(r=null):(e.activeFormattingElements.removeEntry(r),r=null):R1(e,t),r}function Fb(e,t){let r=null,n=e.openElements.stackTop;for(;n>=0;n--){let a=e.openElements.items[n];if(a===t.element)break;e._isSpecialElement(a,e.openElements.tagIDs[n])&&(r=a)}return r||(e.openElements.shortenToLength(Math.max(n,0)),e.activeFormattingElements.removeEntry(t)),r}function Hb(e,t,r){let n=t,a=e.openElements.getCommonAncestor(t);for(let i=0,o=a;o!==r;i++,o=a){a=e.openElements.getCommonAncestor(o);let l=e.activeFormattingElements.getElementEntry(o),s=l&&i>=zb;!l||s?(s&&e.activeFormattingElements.removeEntry(l),e.openElements.remove(o)):(o=Ub(e,l),n===t&&(e.activeFormattingElements.bookmark=l),e.treeAdapter.detachNode(n),e.treeAdapter.appendChild(o,n),n=o)}return n}function Ub(e,t){let r=e.treeAdapter.getNamespaceURI(t.element),n=e.treeAdapter.createElement(t.token.tagName,r,t.token.attrs);return e.openElements.replace(t.element,n),t.element=n,n}function qb(e,t,r){let n=e.treeAdapter.getTagName(t),a=Dr(n);if(e._isElementCausesFosterParenting(a))e._fosterParentElement(r);else{let i=e.treeAdapter.getNamespaceURI(t);a===c.TEMPLATE&&i===B.HTML&&(t=e.treeAdapter.getTemplateContent(t)),e.treeAdapter.appendChild(t,r)}}function Wb(e,t,r){let n=e.treeAdapter.getNamespaceURI(r.element),{token:a}=r,i=e.treeAdapter.createElement(a.tagName,n,a.attrs);e._adoptNodes(t,i),e.treeAdapter.appendChild(t,i),e.activeFormattingElements.insertElementAfterBookmark(i,a),e.activeFormattingElements.removeEntry(r),e.openElements.remove(r.element),e.openElements.insertAfter(t,i,a.tagID)}function Ic(e,t){for(let r=0;r<Rb;r++){let n=Bb(e,t);if(!n)break;let a=Fb(e,n);if(!a)break;e.activeFormattingElements.bookmark=n;let i=Hb(e,a,n.element),o=e.openElements.getCommonAncestor(n.element);e.treeAdapter.detachNode(i),o&&qb(e,o,i),Wb(e,a,n)}}function Ac(e,t){e._appendCommentNode(t,e.openElements.currentTmplContentOrNode)}function Yb(e,t){e._appendCommentNode(t,e.openElements.items[0])}function Vb(e,t){e._appendCommentNode(t,e.document)}function _c(e,t){if(e.stopped=!0,t.location){let r=e.fragmentContext?0:2;for(let n=e.openElements.stackTop;n>=r;n--)e._setEndLocation(e.openElements.items[n],t);if(!e.fragmentContext&&e.openElements.stackTop>=0){let n=e.openElements.items[0],a=e.treeAdapter.getNodeSourceCodeLocation(n);if(a&&!a.endTag&&(e._setEndLocation(n,t),e.openElements.stackTop>=1)){let i=e.openElements.items[1],o=e.treeAdapter.getNodeSourceCodeLocation(i);o&&!o.endTag&&e._setEndLocation(i,t)}}}}function Gb(e,t){e._setDocumentType(t);let r=t.forceQuirks?tt.QUIRKS:v1(t);k1(t)||e._err(t,R.nonConformingDoctype),e.treeAdapter.setDocumentMode(e.document,r),e.insertionMode=v.BEFORE_HTML}function fa(e,t){e._err(t,R.missingDoctype,!0),e.treeAdapter.setDocumentMode(e.document,tt.QUIRKS),e.insertionMode=v.BEFORE_HTML,e._processToken(t)}function jb(e,t){t.tagID===c.HTML?(e._insertElement(t,B.HTML),e.insertionMode=v.BEFORE_HEAD):ga(e,t)}function Xb(e,t){let r=t.tagID;(r===c.HTML||r===c.HEAD||r===c.BODY||r===c.BR)&&ga(e,t)}function ga(e,t){e._insertFakeRootElement(),e.insertionMode=v.BEFORE_HEAD,e._processToken(t)}function Qb(e,t){switch(t.tagID){case c.HTML:{rt(e,t);break}case c.HEAD:{e._insertElement(t,B.HTML),e.headElement=e.openElements.current,e.insertionMode=v.IN_HEAD;break}default:xa(e,t)}}function $b(e,t){let r=t.tagID;r===c.HEAD||r===c.BODY||r===c.HTML||r===c.BR?xa(e,t):e._err(t,R.endTagWithoutMatchingOpenElement)}function xa(e,t){e._insertFakeElement(M.HEAD,c.HEAD),e.headElement=e.openElements.current,e.insertionMode=v.IN_HEAD,e._processToken(t)}function Ot(e,t){switch(t.tagID){case c.HTML:{rt(e,t);break}case c.BASE:case c.BASEFONT:case c.BGSOUND:case c.LINK:case c.META:{e._appendElement(t,B.HTML),t.ackSelfClosing=!0;break}case c.TITLE:{e._switchToTextParsing(t,Ie.RCDATA);break}case c.NOSCRIPT:{e.options.scriptingEnabled?e._switchToTextParsing(t,Ie.RAWTEXT):(e._insertElement(t,B.HTML),e.insertionMode=v.IN_HEAD_NO_SCRIPT);break}case c.NOFRAMES:case c.STYLE:{e._switchToTextParsing(t,Ie.RAWTEXT);break}case c.SCRIPT:{e._switchToTextParsing(t,Ie.SCRIPT_DATA);break}case c.TEMPLATE:{e._insertTemplate(t),e.activeFormattingElements.insertMarker(),e.framesetOk=!1,e.insertionMode=v.IN_TEMPLATE,e.tmplInsertionModeStack.unshift(v.IN_TEMPLATE);break}case c.HEAD:{e._err(t,R.misplacedStartTagForHeadElement);break}default:ba(e,t)}}function Kb(e,t){switch(t.tagID){case c.HEAD:{e.openElements.pop(),e.insertionMode=v.AFTER_HEAD;break}case c.BODY:case c.BR:case c.HTML:{ba(e,t);break}case c.TEMPLATE:{Zr(e,t);break}default:e._err(t,R.endTagWithoutMatchingOpenElement)}}function Zr(e,t){e.openElements.tmplCount>0?(e.openElements.generateImpliedEndTagsThoroughly(),e.openElements.currentTagId!==c.TEMPLATE&&e._err(t,R.closingOfElementWithOpenChildElements),e.openElements.popUntilTagNamePopped(c.TEMPLATE),e.activeFormattingElements.clearToLastMarker(),e.tmplInsertionModeStack.shift(),e._resetInsertionMode()):e._err(t,R.endTagWithoutMatchingOpenElement)}function ba(e,t){e.openElements.pop(),e.insertionMode=v.AFTER_HEAD,e._processToken(t)}function Zb(e,t){switch(t.tagID){case c.HTML:{rt(e,t);break}case c.BASEFONT:case c.BGSOUND:case c.HEAD:case c.LINK:case c.META:case c.NOFRAMES:case c.STYLE:{Ot(e,t);break}case c.NOSCRIPT:{e._err(t,R.nestedNoscriptInHead);break}default:wa(e,t)}}function Jb(e,t){switch(t.tagID){case c.NOSCRIPT:{e.openElements.pop(),e.insertionMode=v.IN_HEAD;break}case c.BR:{wa(e,t);break}default:e._err(t,R.endTagWithoutMatchingOpenElement)}}function wa(e,t){let r=t.type===xe.EOF?R.openElementsLeftAfterEof:R.disallowedContentInNoscriptInHead;e._err(t,r),e.openElements.pop(),e.insertionMode=v.IN_HEAD,e._processToken(t)}function e6(e,t){switch(t.tagID){case c.HTML:{rt(e,t);break}case c.BODY:{e._insertElement(t,B.HTML),e.framesetOk=!1,e.insertionMode=v.IN_BODY;break}case c.FRAMESET:{e._insertElement(t,B.HTML),e.insertionMode=v.IN_FRAMESET;break}case c.BASE:case c.BASEFONT:case c.BGSOUND:case c.LINK:case c.META:case c.NOFRAMES:case c.SCRIPT:case c.STYLE:case c.TEMPLATE:case c.TITLE:{e._err(t,R.abandonedHeadElementChild),e.openElements.push(e.headElement,c.HEAD),Ot(e,t),e.openElements.remove(e.headElement);break}case c.HEAD:{e._err(t,R.misplacedStartTagForHeadElement);break}default:ya(e,t)}}function t6(e,t){switch(t.tagID){case c.BODY:case c.HTML:case c.BR:{ya(e,t);break}case c.TEMPLATE:{Zr(e,t);break}default:e._err(t,R.endTagWithoutMatchingOpenElement)}}function ya(e,t){e._insertFakeElement(M.BODY,c.BODY),e.insertionMode=v.IN_BODY,bo(e,t)}function bo(e,t){switch(t.type){case xe.CHARACTER:{M1(e,t);break}case xe.WHITESPACE_CHARACTER:{D1(e,t);break}case xe.COMMENT:{Ac(e,t);break}case xe.START_TAG:{rt(e,t);break}case xe.END_TAG:{wo(e,t);break}case xe.EOF:{z1(e,t);break}default:}}function D1(e,t){e._reconstructActiveFormattingElements(),e._insertCharacters(t)}function M1(e,t){e._reconstructActiveFormattingElements(),e._insertCharacters(t),e.framesetOk=!1}function r6(e,t){e.openElements.tmplCount===0&&e.treeAdapter.adoptAttributes(e.openElements.items[0],t.attrs)}function n6(e,t){let r=e.openElements.tryPeekProperlyNestedBodyElement();r&&e.openElements.tmplCount===0&&(e.framesetOk=!1,e.treeAdapter.adoptAttributes(r,t.attrs))}function a6(e,t){let r=e.openElements.tryPeekProperlyNestedBodyElement();e.framesetOk&&r&&(e.treeAdapter.detachNode(r),e.openElements.popAllUpToHtmlElement(),e._insertElement(t,B.HTML),e.insertionMode=v.IN_FRAMESET)}function i6(e,t){e.openElements.hasInButtonScope(c.P)&&e._closePElement(),e._insertElement(t,B.HTML)}function o6(e,t){e.openElements.hasInButtonScope(c.P)&&e._closePElement(),e.openElements.currentTagId!==void 0&&Cn.has(e.openElements.currentTagId)&&e.openElements.pop(),e._insertElement(t,B.HTML)}function l6(e,t){e.openElements.hasInButtonScope(c.P)&&e._closePElement(),e._insertElement(t,B.HTML),e.skipNextNewLine=!0,e.framesetOk=!1}function s6(e,t){let r=e.openElements.tmplCount>0;(!e.formElement||r)&&(e.openElements.hasInButtonScope(c.P)&&e._closePElement(),e._insertElement(t,B.HTML),r||(e.formElement=e.openElements.current))}function c6(e,t){e.framesetOk=!1;let r=t.tagID;for(let n=e.openElements.stackTop;n>=0;n--){let a=e.openElements.tagIDs[n];if(r===c.LI&&a===c.LI||(r===c.DD||r===c.DT)&&(a===c.DD||a===c.DT)){e.openElements.generateImpliedEndTagsWithExclusion(a),e.openElements.popUntilTagNamePopped(a);break}if(a!==c.ADDRESS&&a!==c.DIV&&a!==c.P&&e._isSpecialElement(e.openElements.items[n],a))break}e.openElements.hasInButtonScope(c.P)&&e._closePElement(),e._insertElement(t,B.HTML)}function u6(e,t){e.openElements.hasInButtonScope(c.P)&&e._closePElement(),e._insertElement(t,B.HTML),e.tokenizer.state=Ie.PLAINTEXT}function p6(e,t){e.openElements.hasInScope(c.BUTTON)&&(e.openElements.generateImpliedEndTags(),e.openElements.popUntilTagNamePopped(c.BUTTON)),e._reconstructActiveFormattingElements(),e._insertElement(t,B.HTML),e.framesetOk=!1}function d6(e,t){let r=e.activeFormattingElements.getElementEntryInScopeWithTagName(M.A);r&&(Ic(e,t),e.openElements.remove(r.element),e.activeFormattingElements.removeEntry(r)),e._reconstructActiveFormattingElements(),e._insertElement(t,B.HTML),e.activeFormattingElements.pushElement(e.openElements.current,t)}function h6(e,t){e._reconstructActiveFormattingElements(),e._insertElement(t,B.HTML),e.activeFormattingElements.pushElement(e.openElements.current,t)}function f6(e,t){e._reconstructActiveFormattingElements(),e.openElements.hasInScope(c.NOBR)&&(Ic(e,t),e._reconstructActiveFormattingElements()),e._insertElement(t,B.HTML),e.activeFormattingElements.pushElement(e.openElements.current,t)}function m6(e,t){e._reconstructActiveFormattingElements(),e._insertElement(t,B.HTML),e.activeFormattingElements.insertMarker(),e.framesetOk=!1}function g6(e,t){e.treeAdapter.getDocumentMode(e.document)!==tt.QUIRKS&&e.openElements.hasInButtonScope(c.P)&&e._closePElement(),e._insertElement(t,B.HTML),e.framesetOk=!1,e.insertionMode=v.IN_TABLE}function L1(e,t){e._reconstructActiveFormattingElements(),e._appendElement(t,B.HTML),e.framesetOk=!1,t.ackSelfClosing=!0}function O1(e){let t=ua(e,Qt.TYPE);return t!=null&&t.toLowerCase()===Ob}function x6(e,t){e._reconstructActiveFormattingElements(),e._appendElement(t,B.HTML),O1(t)||(e.framesetOk=!1),t.ackSelfClosing=!0}function b6(e,t){e._appendElement(t,B.HTML),t.ackSelfClosing=!0}function w6(e,t){e.openElements.hasInButtonScope(c.P)&&e._closePElement(),e._appendElement(t,B.HTML),e.framesetOk=!1,t.ackSelfClosing=!0}function y6(e,t){t.tagName=M.IMG,t.tagID=c.IMG,L1(e,t)}function T6(e,t){e._insertElement(t,B.HTML),e.skipNextNewLine=!0,e.tokenizer.state=Ie.RCDATA,e.originalInsertionMode=e.insertionMode,e.framesetOk=!1,e.insertionMode=v.TEXT}function E6(e,t){e.openElements.hasInButtonScope(c.P)&&e._closePElement(),e._reconstructActiveFormattingElements(),e.framesetOk=!1,e._switchToTextParsing(t,Ie.RAWTEXT)}function k6(e,t){e.framesetOk=!1,e._switchToTextParsing(t,Ie.RAWTEXT)}function I1(e,t){e._switchToTextParsing(t,Ie.RAWTEXT)}function v6(e,t){e._reconstructActiveFormattingElements(),e._insertElement(t,B.HTML),e.framesetOk=!1,e.insertionMode=e.insertionMode===v.IN_TABLE||e.insertionMode===v.IN_CAPTION||e.insertionMode===v.IN_TABLE_BODY||e.insertionMode===v.IN_ROW||e.insertionMode===v.IN_CELL?v.IN_SELECT_IN_TABLE:v.IN_SELECT}function S6(e,t){e.openElements.currentTagId===c.OPTION&&e.openElements.pop(),e._reconstructActiveFormattingElements(),e._insertElement(t,B.HTML)}function A6(e,t){e.openElements.hasInScope(c.RUBY)&&e.openElements.generateImpliedEndTags(),e._insertElement(t,B.HTML)}function C6(e,t){e.openElements.hasInScope(c.RUBY)&&e.openElements.generateImpliedEndTagsWithExclusion(c.RTC),e._insertElement(t,B.HTML)}function I6(e,t){e._reconstructActiveFormattingElements(),po(t),ha(t),t.selfClosing?e._appendElement(t,B.MATHML):e._insertElement(t,B.MATHML),t.ackSelfClosing=!0}function _6(e,t){e._reconstructActiveFormattingElements(),ho(t),ha(t),t.selfClosing?e._appendElement(t,B.SVG):e._insertElement(t,B.SVG),t.ackSelfClosing=!0}function _1(e,t){e._reconstructActiveFormattingElements(),e._insertElement(t,B.HTML)}function rt(e,t){switch(t.tagID){case c.I:case c.S:case c.B:case c.U:case c.EM:case c.TT:case c.BIG:case c.CODE:case c.FONT:case c.SMALL:case c.STRIKE:case c.STRONG:{h6(e,t);break}case c.A:{d6(e,t);break}case c.H1:case c.H2:case c.H3:case c.H4:case c.H5:case c.H6:{o6(e,t);break}case c.P:case c.DL:case c.OL:case c.UL:case c.DIV:case c.DIR:case c.NAV:case c.MAIN:case c.MENU:case c.ASIDE:case c.CENTER:case c.FIGURE:case c.FOOTER:case c.HEADER:case c.HGROUP:case c.DIALOG:case c.DETAILS:case c.ADDRESS:case c.ARTICLE:case c.SEARCH:case c.SECTION:case c.SUMMARY:case c.FIELDSET:case c.BLOCKQUOTE:case c.FIGCAPTION:{i6(e,t);break}case c.LI:case c.DD:case c.DT:{c6(e,t);break}case c.BR:case c.IMG:case c.WBR:case c.AREA:case c.EMBED:case c.KEYGEN:{L1(e,t);break}case c.HR:{w6(e,t);break}case c.RB:case c.RTC:{A6(e,t);break}case c.RT:case c.RP:{C6(e,t);break}case c.PRE:case c.LISTING:{l6(e,t);break}case c.XMP:{E6(e,t);break}case c.SVG:{_6(e,t);break}case c.HTML:{r6(e,t);break}case c.BASE:case c.LINK:case c.META:case c.STYLE:case c.TITLE:case c.SCRIPT:case c.BGSOUND:case c.BASEFONT:case c.TEMPLATE:{Ot(e,t);break}case c.BODY:{n6(e,t);break}case c.FORM:{s6(e,t);break}case c.NOBR:{f6(e,t);break}case c.MATH:{I6(e,t);break}case c.TABLE:{g6(e,t);break}case c.INPUT:{x6(e,t);break}case c.PARAM:case c.TRACK:case c.SOURCE:{b6(e,t);break}case c.IMAGE:{y6(e,t);break}case c.BUTTON:{p6(e,t);break}case c.APPLET:case c.OBJECT:case c.MARQUEE:{m6(e,t);break}case c.IFRAME:{k6(e,t);break}case c.SELECT:{v6(e,t);break}case c.OPTION:case c.OPTGROUP:{S6(e,t);break}case c.NOEMBED:case c.NOFRAMES:{I1(e,t);break}case c.FRAMESET:{a6(e,t);break}case c.TEXTAREA:{T6(e,t);break}case c.NOSCRIPT:{e.options.scriptingEnabled?I1(e,t):_1(e,t);break}case c.PLAINTEXT:{u6(e,t);break}case c.COL:case c.TH:case c.TD:case c.TR:case c.HEAD:case c.FRAME:case c.TBODY:case c.TFOOT:case c.THEAD:case c.CAPTION:case c.COLGROUP:break;default:_1(e,t)}}function N6(e,t){if(e.openElements.hasInScope(c.BODY)&&(e.insertionMode=v.AFTER_BODY,e.options.sourceCodeLocationInfo)){let r=e.openElements.tryPeekProperlyNestedBodyElement();r&&e._setEndLocation(r,t)}}function D6(e,t){e.openElements.hasInScope(c.BODY)&&(e.insertionMode=v.AFTER_BODY,Y1(e,t))}function M6(e,t){let r=t.tagID;e.openElements.hasInScope(r)&&(e.openElements.generateImpliedEndTags(),e.openElements.popUntilTagNamePopped(r))}function L6(e){let t=e.openElements.tmplCount>0,{formElement:r}=e;t||(e.formElement=null),(r||t)&&e.openElements.hasInScope(c.FORM)&&(e.openElements.generateImpliedEndTags(),t?e.openElements.popUntilTagNamePopped(c.FORM):r&&e.openElements.remove(r))}function O6(e){e.openElements.hasInButtonScope(c.P)||e._insertFakeElement(M.P,c.P),e._closePElement()}function R6(e){e.openElements.hasInListItemScope(c.LI)&&(e.openElements.generateImpliedEndTagsWithExclusion(c.LI),e.openElements.popUntilTagNamePopped(c.LI))}function z6(e,t){let r=t.tagID;e.openElements.hasInScope(r)&&(e.openElements.generateImpliedEndTagsWithExclusion(r),e.openElements.popUntilTagNamePopped(r))}function P6(e){e.openElements.hasNumberedHeaderInScope()&&(e.openElements.generateImpliedEndTags(),e.openElements.popUntilNumberedHeaderPopped())}function B6(e,t){let r=t.tagID;e.openElements.hasInScope(r)&&(e.openElements.generateImpliedEndTags(),e.openElements.popUntilTagNamePopped(r),e.activeFormattingElements.clearToLastMarker())}function F6(e){e._reconstructActiveFormattingElements(),e._insertFakeElement(M.BR,c.BR),e.openElements.pop(),e.framesetOk=!1}function R1(e,t){let r=t.tagName,n=t.tagID;for(let a=e.openElements.stackTop;a>0;a--){let i=e.openElements.items[a],o=e.openElements.tagIDs[a];if(n===o&&(n!==c.UNKNOWN||e.treeAdapter.getTagName(i)===r)){e.openElements.generateImpliedEndTagsWithExclusion(n),e.openElements.stackTop>=a&&e.openElements.shortenToLength(a);break}if(e._isSpecialElement(i,o))break}}function wo(e,t){switch(t.tagID){case c.A:case c.B:case c.I:case c.S:case c.U:case c.EM:case c.TT:case c.BIG:case c.CODE:case c.FONT:case c.NOBR:case c.SMALL:case c.STRIKE:case c.STRONG:{Ic(e,t);break}case c.P:{O6(e);break}case c.DL:case c.UL:case c.OL:case c.DIR:case c.DIV:case c.NAV:case c.PRE:case c.MAIN:case c.MENU:case c.ASIDE:case c.BUTTON:case c.CENTER:case c.FIGURE:case c.FOOTER:case c.HEADER:case c.HGROUP:case c.DIALOG:case c.ADDRESS:case c.ARTICLE:case c.DETAILS:case c.SEARCH:case c.SECTION:case c.SUMMARY:case c.LISTING:case c.FIELDSET:case c.BLOCKQUOTE:case c.FIGCAPTION:{M6(e,t);break}case c.LI:{R6(e);break}case c.DD:case c.DT:{z6(e,t);break}case c.H1:case c.H2:case c.H3:case c.H4:case c.H5:case c.H6:{P6(e);break}case c.BR:{F6(e);break}case c.BODY:{N6(e,t);break}case c.HTML:{D6(e,t);break}case c.FORM:{L6(e);break}case c.APPLET:case c.OBJECT:case c.MARQUEE:{B6(e,t);break}case c.TEMPLATE:{Zr(e,t);break}default:R1(e,t)}}function z1(e,t){e.tmplInsertionModeStack.length>0?W1(e,t):_c(e,t)}function H6(e,t){var r;t.tagID===c.SCRIPT&&((r=e.scriptHandler)===null||r===void 0||r.call(e,e.openElements.current)),e.openElements.pop(),e.insertionMode=e.originalInsertionMode}function U6(e,t){e._err(t,R.eofInElementThatCanContainOnlyText),e.openElements.pop(),e.insertionMode=e.originalInsertionMode,e.onEof(t)}function Sc(e,t){if(e.openElements.currentTagId!==void 0&&N1.has(e.openElements.currentTagId))switch(e.pendingCharacterTokens.length=0,e.hasNonWhitespacePendingCharacterToken=!1,e.originalInsertionMode=e.insertionMode,e.insertionMode=v.IN_TABLE_TEXT,t.type){case xe.CHARACTER:{B1(e,t);break}case xe.WHITESPACE_CHARACTER:{P1(e,t);break}}else Ea(e,t)}function q6(e,t){e.openElements.clearBackToTableContext(),e.activeFormattingElements.insertMarker(),e._insertElement(t,B.HTML),e.insertionMode=v.IN_CAPTION}function W6(e,t){e.openElements.clearBackToTableContext(),e._insertElement(t,B.HTML),e.insertionMode=v.IN_COLUMN_GROUP}function Y6(e,t){e.openElements.clearBackToTableContext(),e._insertFakeElement(M.COLGROUP,c.COLGROUP),e.insertionMode=v.IN_COLUMN_GROUP,Nc(e,t)}function V6(e,t){e.openElements.clearBackToTableContext(),e._insertElement(t,B.HTML),e.insertionMode=v.IN_TABLE_BODY}function G6(e,t){e.openElements.clearBackToTableContext(),e._insertFakeElement(M.TBODY,c.TBODY),e.insertionMode=v.IN_TABLE_BODY,yo(e,t)}function j6(e,t){e.openElements.hasInTableScope(c.TABLE)&&(e.openElements.popUntilTagNamePopped(c.TABLE),e._resetInsertionMode(),e._processStartTag(t))}function X6(e,t){O1(t)?e._appendElement(t,B.HTML):Ea(e,t),t.ackSelfClosing=!0}function Q6(e,t){!e.formElement&&e.openElements.tmplCount===0&&(e._insertElement(t,B.HTML),e.formElement=e.openElements.current,e.openElements.pop())}function _n(e,t){switch(t.tagID){case c.TD:case c.TH:case c.TR:{G6(e,t);break}case c.STYLE:case c.SCRIPT:case c.TEMPLATE:{Ot(e,t);break}case c.COL:{Y6(e,t);break}case c.FORM:{Q6(e,t);break}case c.TABLE:{j6(e,t);break}case c.TBODY:case c.TFOOT:case c.THEAD:{V6(e,t);break}case c.INPUT:{X6(e,t);break}case c.CAPTION:{q6(e,t);break}case c.COLGROUP:{W6(e,t);break}default:Ea(e,t)}}function Ta(e,t){switch(t.tagID){case c.TABLE:{e.openElements.hasInTableScope(c.TABLE)&&(e.openElements.popUntilTagNamePopped(c.TABLE),e._resetInsertionMode());break}case c.TEMPLATE:{Zr(e,t);break}case c.BODY:case c.CAPTION:case c.COL:case c.COLGROUP:case c.HTML:case c.TBODY:case c.TD:case c.TFOOT:case c.TH:case c.THEAD:case c.TR:break;default:Ea(e,t)}}function Ea(e,t){let r=e.fosterParentingEnabled;e.fosterParentingEnabled=!0,bo(e,t),e.fosterParentingEnabled=r}function P1(e,t){e.pendingCharacterTokens.push(t)}function B1(e,t){e.pendingCharacterTokens.push(t),e.hasNonWhitespacePendingCharacterToken=!0}function ma(e,t){let r=0;if(e.hasNonWhitespacePendingCharacterToken)for(;r<e.pendingCharacterTokens.length;r++)Ea(e,e.pendingCharacterTokens[r]);else for(;r<e.pendingCharacterTokens.length;r++)e._insertCharacters(e.pendingCharacterTokens[r]);e.insertionMode=e.originalInsertionMode,e._processToken(t)}var F1=new Set([c.CAPTION,c.COL,c.COLGROUP,c.TBODY,c.TD,c.TFOOT,c.TH,c.THEAD,c.TR]);function $6(e,t){let r=t.tagID;F1.has(r)?e.openElements.hasInTableScope(c.CAPTION)&&(e.openElements.generateImpliedEndTags(),e.openElements.popUntilTagNamePopped(c.CAPTION),e.activeFormattingElements.clearToLastMarker(),e.insertionMode=v.IN_TABLE,_n(e,t)):rt(e,t)}function K6(e,t){let r=t.tagID;switch(r){case c.CAPTION:case c.TABLE:{e.openElements.hasInTableScope(c.CAPTION)&&(e.openElements.generateImpliedEndTags(),e.openElements.popUntilTagNamePopped(c.CAPTION),e.activeFormattingElements.clearToLastMarker(),e.insertionMode=v.IN_TABLE,r===c.TABLE&&Ta(e,t));break}case c.BODY:case c.COL:case c.COLGROUP:case c.HTML:case c.TBODY:case c.TD:case c.TFOOT:case c.TH:case c.THEAD:case c.TR:break;default:wo(e,t)}}function Nc(e,t){switch(t.tagID){case c.HTML:{rt(e,t);break}case c.COL:{e._appendElement(t,B.HTML),t.ackSelfClosing=!0;break}case c.TEMPLATE:{Ot(e,t);break}default:go(e,t)}}function Z6(e,t){switch(t.tagID){case c.COLGROUP:{e.openElements.currentTagId===c.COLGROUP&&(e.openElements.pop(),e.insertionMode=v.IN_TABLE);break}case c.TEMPLATE:{Zr(e,t);break}case c.COL:break;default:go(e,t)}}function go(e,t){e.openElements.currentTagId===c.COLGROUP&&(e.openElements.pop(),e.insertionMode=v.IN_TABLE,e._processToken(t))}function yo(e,t){switch(t.tagID){case c.TR:{e.openElements.clearBackToTableBodyContext(),e._insertElement(t,B.HTML),e.insertionMode=v.IN_ROW;break}case c.TH:case c.TD:{e.openElements.clearBackToTableBodyContext(),e._insertFakeElement(M.TR,c.TR),e.insertionMode=v.IN_ROW,To(e,t);break}case c.CAPTION:case c.COL:case c.COLGROUP:case c.TBODY:case c.TFOOT:case c.THEAD:{e.openElements.hasTableBodyContextInTableScope()&&(e.openElements.clearBackToTableBodyContext(),e.openElements.pop(),e.insertionMode=v.IN_TABLE,_n(e,t));break}default:_n(e,t)}}function Cc(e,t){let r=t.tagID;switch(t.tagID){case c.TBODY:case c.TFOOT:case c.THEAD:{e.openElements.hasInTableScope(r)&&(e.openElements.clearBackToTableBodyContext(),e.openElements.pop(),e.insertionMode=v.IN_TABLE);break}case c.TABLE:{e.openElements.hasTableBodyContextInTableScope()&&(e.openElements.clearBackToTableBodyContext(),e.openElements.pop(),e.insertionMode=v.IN_TABLE,Ta(e,t));break}case c.BODY:case c.CAPTION:case c.COL:case c.COLGROUP:case c.HTML:case c.TD:case c.TH:case c.TR:break;default:Ta(e,t)}}function To(e,t){switch(t.tagID){case c.TH:case c.TD:{e.openElements.clearBackToTableRowContext(),e._insertElement(t,B.HTML),e.insertionMode=v.IN_CELL,e.activeFormattingElements.insertMarker();break}case c.CAPTION:case c.COL:case c.COLGROUP:case c.TBODY:case c.TFOOT:case c.THEAD:case c.TR:{e.openElements.hasInTableScope(c.TR)&&(e.openElements.clearBackToTableRowContext(),e.openElements.pop(),e.insertionMode=v.IN_TABLE_BODY,yo(e,t));break}default:_n(e,t)}}function H1(e,t){switch(t.tagID){case c.TR:{e.openElements.hasInTableScope(c.TR)&&(e.openElements.clearBackToTableRowContext(),e.openElements.pop(),e.insertionMode=v.IN_TABLE_BODY);break}case c.TABLE:{e.openElements.hasInTableScope(c.TR)&&(e.openElements.clearBackToTableRowContext(),e.openElements.pop(),e.insertionMode=v.IN_TABLE_BODY,Cc(e,t));break}case c.TBODY:case c.TFOOT:case c.THEAD:{(e.openElements.hasInTableScope(t.tagID)||e.openElements.hasInTableScope(c.TR))&&(e.openElements.clearBackToTableRowContext(),e.openElements.pop(),e.insertionMode=v.IN_TABLE_BODY,Cc(e,t));break}case c.BODY:case c.CAPTION:case c.COL:case c.COLGROUP:case c.HTML:case c.TD:case c.TH:break;default:Ta(e,t)}}function J6(e,t){let r=t.tagID;F1.has(r)?(e.openElements.hasInTableScope(c.TD)||e.openElements.hasInTableScope(c.TH))&&(e._closeTableCell(),To(e,t)):rt(e,t)}function e5(e,t){let r=t.tagID;switch(r){case c.TD:case c.TH:{e.openElements.hasInTableScope(r)&&(e.openElements.generateImpliedEndTags(),e.openElements.popUntilTagNamePopped(r),e.activeFormattingElements.clearToLastMarker(),e.insertionMode=v.IN_ROW);break}case c.TABLE:case c.TBODY:case c.TFOOT:case c.THEAD:case c.TR:{e.openElements.hasInTableScope(r)&&(e._closeTableCell(),H1(e,t));break}case c.BODY:case c.CAPTION:case c.COL:case c.COLGROUP:case c.HTML:break;default:wo(e,t)}}function U1(e,t){switch(t.tagID){case c.HTML:{rt(e,t);break}case c.OPTION:{e.openElements.currentTagId===c.OPTION&&e.openElements.pop(),e._insertElement(t,B.HTML);break}case c.OPTGROUP:{e.openElements.currentTagId===c.OPTION&&e.openElements.pop(),e.openElements.currentTagId===c.OPTGROUP&&e.openElements.pop(),e._insertElement(t,B.HTML);break}case c.HR:{e.openElements.currentTagId===c.OPTION&&e.openElements.pop(),e.openElements.currentTagId===c.OPTGROUP&&e.openElements.pop(),e._appendElement(t,B.HTML),t.ackSelfClosing=!0;break}case c.INPUT:case c.KEYGEN:case c.TEXTAREA:case c.SELECT:{e.openElements.hasInSelectScope(c.SELECT)&&(e.openElements.popUntilTagNamePopped(c.SELECT),e._resetInsertionMode(),t.tagID!==c.SELECT&&e._processStartTag(t));break}case c.SCRIPT:case c.TEMPLATE:{Ot(e,t);break}default:}}function q1(e,t){switch(t.tagID){case c.OPTGROUP:{e.openElements.stackTop>0&&e.openElements.currentTagId===c.OPTION&&e.openElements.tagIDs[e.openElements.stackTop-1]===c.OPTGROUP&&e.openElements.pop(),e.openElements.currentTagId===c.OPTGROUP&&e.openElements.pop();break}case c.OPTION:{e.openElements.currentTagId===c.OPTION&&e.openElements.pop();break}case c.SELECT:{e.openElements.hasInSelectScope(c.SELECT)&&(e.openElements.popUntilTagNamePopped(c.SELECT),e._resetInsertionMode());break}case c.TEMPLATE:{Zr(e,t);break}default:}}function t5(e,t){let r=t.tagID;r===c.CAPTION||r===c.TABLE||r===c.TBODY||r===c.TFOOT||r===c.THEAD||r===c.TR||r===c.TD||r===c.TH?(e.openElements.popUntilTagNamePopped(c.SELECT),e._resetInsertionMode(),e._processStartTag(t)):U1(e,t)}function r5(e,t){let r=t.tagID;r===c.CAPTION||r===c.TABLE||r===c.TBODY||r===c.TFOOT||r===c.THEAD||r===c.TR||r===c.TD||r===c.TH?e.openElements.hasInTableScope(r)&&(e.openElements.popUntilTagNamePopped(c.SELECT),e._resetInsertionMode(),e.onEndTag(t)):q1(e,t)}function n5(e,t){switch(t.tagID){case c.BASE:case c.BASEFONT:case c.BGSOUND:case c.LINK:case c.META:case c.NOFRAMES:case c.SCRIPT:case c.STYLE:case c.TEMPLATE:case c.TITLE:{Ot(e,t);break}case c.CAPTION:case c.COLGROUP:case c.TBODY:case c.TFOOT:case c.THEAD:{e.tmplInsertionModeStack[0]=v.IN_TABLE,e.insertionMode=v.IN_TABLE,_n(e,t);break}case c.COL:{e.tmplInsertionModeStack[0]=v.IN_COLUMN_GROUP,e.insertionMode=v.IN_COLUMN_GROUP,Nc(e,t);break}case c.TR:{e.tmplInsertionModeStack[0]=v.IN_TABLE_BODY,e.insertionMode=v.IN_TABLE_BODY,yo(e,t);break}case c.TD:case c.TH:{e.tmplInsertionModeStack[0]=v.IN_ROW,e.insertionMode=v.IN_ROW,To(e,t);break}default:e.tmplInsertionModeStack[0]=v.IN_BODY,e.insertionMode=v.IN_BODY,rt(e,t)}}function a5(e,t){t.tagID===c.TEMPLATE&&Zr(e,t)}function W1(e,t){e.openElements.tmplCount>0?(e.openElements.popUntilTagNamePopped(c.TEMPLATE),e.activeFormattingElements.clearToLastMarker(),e.tmplInsertionModeStack.shift(),e._resetInsertionMode(),e.onEof(t)):_c(e,t)}function i5(e,t){t.tagID===c.HTML?rt(e,t):xo(e,t)}function Y1(e,t){var r;if(t.tagID===c.HTML){if(e.fragmentContext||(e.insertionMode=v.AFTER_AFTER_BODY),e.options.sourceCodeLocationInfo&&e.openElements.tagIDs[0]===c.HTML){e._setEndLocation(e.openElements.items[0],t);let n=e.openElements.items[1];n&&!(!((r=e.treeAdapter.getNodeSourceCodeLocation(n))===null||r===void 0)&&r.endTag)&&e._setEndLocation(n,t)}}else xo(e,t)}function xo(e,t){e.insertionMode=v.IN_BODY,bo(e,t)}function o5(e,t){switch(t.tagID){case c.HTML:{rt(e,t);break}case c.FRAMESET:{e._insertElement(t,B.HTML);break}case c.FRAME:{e._appendElement(t,B.HTML),t.ackSelfClosing=!0;break}case c.NOFRAMES:{Ot(e,t);break}default:}}function l5(e,t){t.tagID===c.FRAMESET&&!e.openElements.isRootHtmlElementCurrent()&&(e.openElements.pop(),!e.fragmentContext&&e.openElements.currentTagId!==c.FRAMESET&&(e.insertionMode=v.AFTER_FRAMESET))}function s5(e,t){switch(t.tagID){case c.HTML:{rt(e,t);break}case c.NOFRAMES:{Ot(e,t);break}default:}}function c5(e,t){t.tagID===c.HTML&&(e.insertionMode=v.AFTER_AFTER_FRAMESET)}function u5(e,t){t.tagID===c.HTML?rt(e,t):mo(e,t)}function mo(e,t){e.insertionMode=v.IN_BODY,bo(e,t)}function p5(e,t){switch(t.tagID){case c.HTML:{rt(e,t);break}case c.NOFRAMES:{Ot(e,t);break}default:}}function d5(e,t){t.chars=ve,e._insertCharacters(t)}function h5(e,t){e._insertCharacters(t),e.framesetOk=!1}function V1(e){for(;e.treeAdapter.getNamespaceURI(e.openElements.current)!==B.HTML&&e.openElements.currentTagId!==void 0&&!e._isIntegrationPoint(e.openElements.currentTagId,e.openElements.current);)e.openElements.pop()}function f5(e,t){if(Ec(t))V1(e),e._startTagOutsideForeignContent(t);else{let r=e._getAdjustedCurrentElement(),n=e.treeAdapter.getNamespaceURI(r);n===B.MATHML?po(t):n===B.SVG&&(kc(t),ho(t)),ha(t),t.selfClosing?e._appendElement(t,n):e._insertElement(t,n),t.ackSelfClosing=!0}}function m5(e,t){if(t.tagID===c.P||t.tagID===c.BR){V1(e),e._endTagOutsideForeignContent(t);return}for(let r=e.openElements.stackTop;r>0;r--){let n=e.openElements.items[r];if(e.treeAdapter.getNamespaceURI(n)===B.HTML){e._endTagOutsideForeignContent(t);break}let a=e.treeAdapter.getTagName(n);if(a.toLowerCase()===t.tagName){t.tagName=a,e.openElements.shortenToLength(r);break}}}var aL=String.prototype.codePointAt==null?(e,t)=>(e.charCodeAt(t)&64512)===55296?(e.charCodeAt(t)-55296)*1024+e.charCodeAt(t+1)-56320+65536:e.charCodeAt(t):(e,t)=>e.codePointAt(t);var pL=new Set([M.AREA,M.BASE,M.BASEFONT,M.BGSOUND,M.BR,M.COL,M.EMBED,M.FRAME,M.HR,M.IMG,M.INPUT,M.KEYGEN,M.LINK,M.META,M.PARAM,M.SOURCE,M.TRACK,M.WBR]);var g5=/<(\/?)(iframe|noembed|noframes|plaintext|script|style|textarea|title|xmp)(?=[\t\n\f\r />])/gi,x5=new Set(["mdxFlowExpression","mdxJsxFlowElement","mdxJsxTextElement","mdxTextExpression","mdxjsEsm"]),G1={sourceCodeLocationInfo:!0,scriptingEnabled:!1};function Eo(e,t){let r=C5(e),n=dn("type",{handlers:{root:b5,element:w5,text:y5,comment:X1,doctype:T5,raw:k5},unknown:v5}),a={parser:r?new Kr(G1):Kr.getFragmentParser(void 0,G1),handle(l){n(l,a)},stitches:!1,options:t||{}};n(e,a),Nn(a,St());let i=r?a.parser.document:a.parser.getFragment(),o=fc(i,{file:a.options.file});return a.stitches&&qr(o,"comment",function(l,s,u){let p=l;if(p.value.stitch&&u&&s!==void 0){let h=u.children;return h[s]=p.value.stitch,s}}),o.type==="root"&&o.children.length===1&&o.children[0].type===e.type?o.children[0]:o}function j1(e,t){let r=-1;if(e)for(;++r<e.length;)t.handle(e[r])}function b5(e,t){j1(e.children,t)}function w5(e,t){S5(e,t),j1(e.children,t),A5(e,t)}function y5(e,t){t.parser.tokenizer.state>4&&(t.parser.tokenizer.state=0);let r={type:fr.TokenType.CHARACTER,chars:e.value,location:ka(e)};Nn(t,St(e)),t.parser.currentToken=r,t.parser._processToken(t.parser.currentToken)}function T5(e,t){let r={type:fr.TokenType.DOCTYPE,name:"html",forceQuirks:!1,publicId:"",systemId:"",location:ka(e)};Nn(t,St(e)),t.parser.currentToken=r,t.parser._processToken(t.parser.currentToken)}function E5(e,t){t.stitches=!0;let r=I5(e);if("children"in e&&"children"in r){let n=Eo({type:"root",children:e.children},t.options);r.children=n.children}X1({type:"comment",value:{stitch:r}},t)}function X1(e,t){let r=e.value,n={type:fr.TokenType.COMMENT,data:r,location:ka(e)};Nn(t,St(e)),t.parser.currentToken=n,t.parser._processToken(t.parser.currentToken)}function k5(e,t){if(t.parser.tokenizer.preprocessor.html="",t.parser.tokenizer.preprocessor.pos=-1,t.parser.tokenizer.preprocessor.lastGapPos=-2,t.parser.tokenizer.preprocessor.gapStack=[],t.parser.tokenizer.preprocessor.skipNextNewLine=!1,t.parser.tokenizer.preprocessor.lastChunkWritten=!1,t.parser.tokenizer.preprocessor.endOfChunkHit=!1,t.parser.tokenizer.preprocessor.isEol=!1,Q1(t,St(e)),t.parser.tokenizer.write(t.options.tagfilter?e.value.replace(g5,"&lt;$1$2"):e.value,!1),t.parser.tokenizer._runParsingLoop(),t.parser.tokenizer.state===72||t.parser.tokenizer.state===78){t.parser.tokenizer.preprocessor.lastChunkWritten=!0;let r=t.parser.tokenizer._consume();t.parser.tokenizer._callState(r)}}function v5(e,t){let r=e;if(t.options.passThrough&&t.options.passThrough.includes(r.type))E5(r,t);else{let n="";throw x5.has(r.type)&&(n=". It looks like you are using MDX nodes with `hast-util-raw` (or `rehype-raw`). If you use this because you are using remark or rehype plugins that inject `'html'` nodes, then please raise an issue with that plugin, as its a bad and slow idea. If you use this because you are using markdown syntax, then you have to configure this utility (or plugin) to pass through these nodes (see `passThrough` in docs), but you can also migrate to use the MDX syntax"),new Error("Cannot compile `"+r.type+"` node"+n)}}function Nn(e,t){Q1(e,t);let r=e.parser.tokenizer.currentCharacterToken;r&&r.location&&(r.location.endLine=e.parser.tokenizer.preprocessor.line,r.location.endCol=e.parser.tokenizer.preprocessor.col+1,r.location.endOffset=e.parser.tokenizer.preprocessor.offset+1,e.parser.currentToken=r,e.parser._processToken(e.parser.currentToken)),e.parser.tokenizer.paused=!1,e.parser.tokenizer.inLoop=!1,e.parser.tokenizer.active=!1,e.parser.tokenizer.returnState=Ie.DATA,e.parser.tokenizer.charRefCode=-1,e.parser.tokenizer.consumedAfterSnapshot=-1,e.parser.tokenizer.currentLocation=null,e.parser.tokenizer.currentCharacterToken=null,e.parser.tokenizer.currentToken=null,e.parser.tokenizer.currentAttr={name:"",value:""}}function Q1(e,t){if(t&&t.offset!==void 0){let r={startLine:t.line,startCol:t.column,startOffset:t.offset,endLine:-1,endCol:-1,endOffset:-1};e.parser.tokenizer.preprocessor.lineStartPos=-t.column+1,e.parser.tokenizer.preprocessor.droppedBufferSize=t.offset,e.parser.tokenizer.preprocessor.line=t.line,e.parser.tokenizer.currentLocation=r}}function S5(e,t){let r=e.tagName.toLowerCase();if(t.parser.tokenizer.state===Ie.PLAINTEXT)return;Nn(t,St(e));let n=t.parser.openElements.current,a="namespaceURI"in n?n.namespaceURI:mt.html;a===mt.html&&r==="svg"&&(a=mt.svg);let i=gc({...e,children:[]},{space:a===mt.svg?"svg":"html"}),o={type:fr.TokenType.START_TAG,tagName:r,tagID:In.getTagID(r),selfClosing:!1,ackSelfClosing:!1,attrs:"attrs"in i?i.attrs:[],location:ka(e)};t.parser.currentToken=o,t.parser._processToken(t.parser.currentToken),t.parser.tokenizer.lastStartTagName=r}function A5(e,t){let r=e.tagName.toLowerCase();if(!t.parser.tokenizer.inForeignNode&&eo.includes(r)||t.parser.tokenizer.state===Ie.PLAINTEXT)return;Nn(t,jr(e));let n={type:fr.TokenType.END_TAG,tagName:r,tagID:In.getTagID(r),selfClosing:!1,ackSelfClosing:!1,attrs:[],location:ka(e)};t.parser.currentToken=n,t.parser._processToken(t.parser.currentToken),r===t.parser.tokenizer.lastStartTagName&&(t.parser.tokenizer.state===Ie.RCDATA||t.parser.tokenizer.state===Ie.RAWTEXT||t.parser.tokenizer.state===Ie.SCRIPT_DATA)&&(t.parser.tokenizer.state=Ie.DATA)}function C5(e){let t=e.type==="root"?e.children[0]:e;return Boolean(t&&(t.type==="doctype"||t.type==="element"&&t.tagName.toLowerCase()==="html"))}function ka(e){let t=St(e)||{line:void 0,column:void 0,offset:void 0},r=jr(e)||{line:void 0,column:void 0,offset:void 0};return{startLine:t.line,startCol:t.column,startOffset:t.offset,endLine:r.line,endCol:r.column,endOffset:r.offset}}function I5(e){return"children"in e?sr({...e,children:[]}):sr(e)}function ko(e){return function(t,r){return Eo(t,{...e,file:r})}}var _5=/["&'<>`]/g,N5=/[\uD800-\uDBFF][\uDC00-\uDFFF]/g,D5=/[\x01-\t\v\f\x0E-\x1F\x7F\x81\x8D\x8F\x90\x9D\xA0-\uFFFF]/g,M5=/[|\\{}()[\]^$+*?.]/g,$1=new WeakMap;function K1(e,t){if(e=e.replace(t.subset?L5(t.subset):_5,n),t.subset||t.escapeOnly)return e;return e.replace(N5,r).replace(D5,n);function r(a,i,o){return t.format((a.charCodeAt(0)-55296)*1024+a.charCodeAt(1)-56320+65536,o.charCodeAt(i+2),t)}function n(a,i,o){return t.format(a.charCodeAt(0),o.charCodeAt(i+1),t)}}function L5(e){let t=$1.get(e);return t||(t=O5(e),$1.set(e,t)),t}function O5(e){let t=[],r=-1;for(;++r<e.length;)t.push(e[r].replace(M5,"\\$&"));return new RegExp("(?:"+t.join("|")+")","g")}var R5=/[\dA-Fa-f]/;function Z1(e,t,r){let n="&#x"+e.toString(16).toUpperCase();return r&&t&&!R5.test(String.fromCharCode(t))?n:n+";"}var z5=/\d/;function J1(e,t,r){let n="&#"+String(e);return r&&t&&!z5.test(String.fromCharCode(t))?n:n+";"}var ef=["AElig","AMP","Aacute","Acirc","Agrave","Aring","Atilde","Auml","COPY","Ccedil","ETH","Eacute","Ecirc","Egrave","Euml","GT","Iacute","Icirc","Igrave","Iuml","LT","Ntilde","Oacute","Ocirc","Ograve","Oslash","Otilde","Ouml","QUOT","REG","THORN","Uacute","Ucirc","Ugrave","Uuml","Yacute","aacute","acirc","acute","aelig","agrave","amp","aring","atilde","auml","brvbar","ccedil","cedil","cent","copy","curren","deg","divide","eacute","ecirc","egrave","eth","euml","frac12","frac14","frac34","gt","iacute","icirc","iexcl","igrave","iquest","iuml","laquo","lt","macr","micro","middot","nbsp","not","ntilde","oacute","ocirc","ograve","ordf","ordm","oslash","otilde","ouml","para","plusmn","pound","quot","raquo","reg","sect","shy","sup1","sup2","sup3","szlig","thorn","times","uacute","ucirc","ugrave","uml","uuml","yacute","yen","yuml"];var vo={nbsp:"\xA0",iexcl:"\xA1",cent:"\xA2",pound:"\xA3",curren:"\xA4",yen:"\xA5",brvbar:"\xA6",sect:"\xA7",uml:"\xA8",copy:"\xA9",ordf:"\xAA",laquo:"\xAB",not:"\xAC",shy:"\xAD",reg:"\xAE",macr:"\xAF",deg:"\xB0",plusmn:"\xB1",sup2:"\xB2",sup3:"\xB3",acute:"\xB4",micro:"\xB5",para:"\xB6",middot:"\xB7",cedil:"\xB8",sup1:"\xB9",ordm:"\xBA",raquo:"\xBB",frac14:"\xBC",frac12:"\xBD",frac34:"\xBE",iquest:"\xBF",Agrave:"\xC0",Aacute:"\xC1",Acirc:"\xC2",Atilde:"\xC3",Auml:"\xC4",Aring:"\xC5",AElig:"\xC6",Ccedil:"\xC7",Egrave:"\xC8",Eacute:"\xC9",Ecirc:"\xCA",Euml:"\xCB",Igrave:"\xCC",Iacute:"\xCD",Icirc:"\xCE",Iuml:"\xCF",ETH:"\xD0",Ntilde:"\xD1",Ograve:"\xD2",Oacute:"\xD3",Ocirc:"\xD4",Otilde:"\xD5",Ouml:"\xD6",times:"\xD7",Oslash:"\xD8",Ugrave:"\xD9",Uacute:"\xDA",Ucirc:"\xDB",Uuml:"\xDC",Yacute:"\xDD",THORN:"\xDE",szlig:"\xDF",agrave:"\xE0",aacute:"\xE1",acirc:"\xE2",atilde:"\xE3",auml:"\xE4",aring:"\xE5",aelig:"\xE6",ccedil:"\xE7",egrave:"\xE8",eacute:"\xE9",ecirc:"\xEA",euml:"\xEB",igrave:"\xEC",iacute:"\xED",icirc:"\xEE",iuml:"\xEF",eth:"\xF0",ntilde:"\xF1",ograve:"\xF2",oacute:"\xF3",ocirc:"\xF4",otilde:"\xF5",ouml:"\xF6",divide:"\xF7",oslash:"\xF8",ugrave:"\xF9",uacute:"\xFA",ucirc:"\xFB",uuml:"\xFC",yacute:"\xFD",thorn:"\xFE",yuml:"\xFF",fnof:"\u0192",Alpha:"\u0391",Beta:"\u0392",Gamma:"\u0393",Delta:"\u0394",Epsilon:"\u0395",Zeta:"\u0396",Eta:"\u0397",Theta:"\u0398",Iota:"\u0399",Kappa:"\u039A",Lambda:"\u039B",Mu:"\u039C",Nu:"\u039D",Xi:"\u039E",Omicron:"\u039F",Pi:"\u03A0",Rho:"\u03A1",Sigma:"\u03A3",Tau:"\u03A4",Upsilon:"\u03A5",Phi:"\u03A6",Chi:"\u03A7",Psi:"\u03A8",Omega:"\u03A9",alpha:"\u03B1",beta:"\u03B2",gamma:"\u03B3",delta:"\u03B4",epsilon:"\u03B5",zeta:"\u03B6",eta:"\u03B7",theta:"\u03B8",iota:"\u03B9",kappa:"\u03BA",lambda:"\u03BB",mu:"\u03BC",nu:"\u03BD",xi:"\u03BE",omicron:"\u03BF",pi:"\u03C0",rho:"\u03C1",sigmaf:"\u03C2",sigma:"\u03C3",tau:"\u03C4",upsilon:"\u03C5",phi:"\u03C6",chi:"\u03C7",psi:"\u03C8",omega:"\u03C9",thetasym:"\u03D1",upsih:"\u03D2",piv:"\u03D6",bull:"\u2022",hellip:"\u2026",prime:"\u2032",Prime:"\u2033",oline:"\u203E",frasl:"\u2044",weierp:"\u2118",image:"\u2111",real:"\u211C",trade:"\u2122",alefsym:"\u2135",larr:"\u2190",uarr:"\u2191",rarr:"\u2192",darr:"\u2193",harr:"\u2194",crarr:"\u21B5",lArr:"\u21D0",uArr:"\u21D1",rArr:"\u21D2",dArr:"\u21D3",hArr:"\u21D4",forall:"\u2200",part:"\u2202",exist:"\u2203",empty:"\u2205",nabla:"\u2207",isin:"\u2208",notin:"\u2209",ni:"\u220B",prod:"\u220F",sum:"\u2211",minus:"\u2212",lowast:"\u2217",radic:"\u221A",prop:"\u221D",infin:"\u221E",ang:"\u2220",and:"\u2227",or:"\u2228",cap:"\u2229",cup:"\u222A",int:"\u222B",there4:"\u2234",sim:"\u223C",cong:"\u2245",asymp:"\u2248",ne:"\u2260",equiv:"\u2261",le:"\u2264",ge:"\u2265",sub:"\u2282",sup:"\u2283",nsub:"\u2284",sube:"\u2286",supe:"\u2287",oplus:"\u2295",otimes:"\u2297",perp:"\u22A5",sdot:"\u22C5",lceil:"\u2308",rceil:"\u2309",lfloor:"\u230A",rfloor:"\u230B",lang:"\u2329",rang:"\u232A",loz:"\u25CA",spades:"\u2660",clubs:"\u2663",hearts:"\u2665",diams:"\u2666",quot:'"',amp:"&",lt:"<",gt:">",OElig:"\u0152",oelig:"\u0153",Scaron:"\u0160",scaron:"\u0161",Yuml:"\u0178",circ:"\u02C6",tilde:"\u02DC",ensp:"\u2002",emsp:"\u2003",thinsp:"\u2009",zwnj:"\u200C",zwj:"\u200D",lrm:"\u200E",rlm:"\u200F",ndash:"\u2013",mdash:"\u2014",lsquo:"\u2018",rsquo:"\u2019",sbquo:"\u201A",ldquo:"\u201C",rdquo:"\u201D",bdquo:"\u201E",dagger:"\u2020",Dagger:"\u2021",permil:"\u2030",lsaquo:"\u2039",rsaquo:"\u203A",euro:"\u20AC"};var tf=["cent","copy","divide","gt","lt","not","para","times"];var rf={}.hasOwnProperty,Dc={},So;for(So in vo)rf.call(vo,So)&&(Dc[vo[So]]=So);var P5=/[^\dA-Za-z]/;function nf(e,t,r,n){let a=String.fromCharCode(e);if(rf.call(Dc,a)){let i=Dc[a],o="&"+i;return r&&ef.includes(i)&&!tf.includes(i)&&(!n||t&&t!==61&&P5.test(String.fromCharCode(t)))?o:o+";"}return""}function af(e,t,r){let n=Z1(e,t,r.omitOptionalSemicolons),a;if((r.useNamedReferences||r.useShortestReferences)&&(a=nf(e,t,r.omitOptionalSemicolons,r.attribute)),(r.useShortestReferences||!a)&&r.useShortestReferences){let i=J1(e,t,r.omitOptionalSemicolons);i.length<n.length&&(n=i)}return a&&(!r.useShortestReferences||a.length<n.length)?a:n}function mr(e,t){return K1(e,Object.assign({format:af},t))}var B5=/^>|^->|<!--|-->|--!>|<!-$/g,F5=[">"],H5=["<",">"];function of(e,t,r,n){return n.settings.bogusComments?"<?"+mr(e.value,Object.assign({},n.settings.characterReferences,{subset:F5}))+">":"<!--"+e.value.replace(B5,a)+"-->";function a(i){return mr(i,Object.assign({},n.settings.characterReferences,{subset:H5}))}}function lf(e,t,r,n){return"<!"+(n.settings.upperDoctype?"DOCTYPE":"doctype")+(n.settings.tightDoctype?"":" ")+"html>"}var U5=/[ \t\n\f\r]/g;function Jr(e){return typeof e=="object"?e.type==="text"?sf(e.value):!1:sf(e)}function sf(e){return e.replace(U5,"")===""}var ze=cf(1),Mc=cf(-1),q5=[];function cf(e){return t;function t(r,n,a){let i=r?r.children:q5,o=(n||0)+e,l=i[o];if(!a)for(;l&&Jr(l);)o+=e,l=i[o];return l}}var W5={}.hasOwnProperty;function Ao(e){return t;function t(r,n,a){return W5.call(e,r.tagName)&&e[r.tagName](r,n,a)}}var va=Ao({body:V5,caption:Lc,colgroup:Lc,dd:Q5,dt:X5,head:Lc,html:Y5,li:j5,optgroup:$5,option:K5,p:G5,rp:uf,rt:uf,tbody:J5,td:pf,tfoot:e8,th:pf,thead:Z5,tr:t8});function Lc(e,t,r){let n=ze(r,t,!0);return!n||n.type!=="comment"&&!(n.type==="text"&&Jr(n.value.charAt(0)))}function Y5(e,t,r){let n=ze(r,t);return!n||n.type!=="comment"}function V5(e,t,r){let n=ze(r,t);return!n||n.type!=="comment"}function G5(e,t,r){let n=ze(r,t);return n?n.type==="element"&&(n.tagName==="address"||n.tagName==="article"||n.tagName==="aside"||n.tagName==="blockquote"||n.tagName==="details"||n.tagName==="div"||n.tagName==="dl"||n.tagName==="fieldset"||n.tagName==="figcaption"||n.tagName==="figure"||n.tagName==="footer"||n.tagName==="form"||n.tagName==="h1"||n.tagName==="h2"||n.tagName==="h3"||n.tagName==="h4"||n.tagName==="h5"||n.tagName==="h6"||n.tagName==="header"||n.tagName==="hgroup"||n.tagName==="hr"||n.tagName==="main"||n.tagName==="menu"||n.tagName==="nav"||n.tagName==="ol"||n.tagName==="p"||n.tagName==="pre"||n.tagName==="section"||n.tagName==="table"||n.tagName==="ul"):!r||!(r.type==="element"&&(r.tagName==="a"||r.tagName==="audio"||r.tagName==="del"||r.tagName==="ins"||r.tagName==="map"||r.tagName==="noscript"||r.tagName==="video"))}function j5(e,t,r){let n=ze(r,t);return!n||n.type==="element"&&n.tagName==="li"}function X5(e,t,r){let n=ze(r,t);return Boolean(n&&n.type==="element"&&(n.tagName==="dt"||n.tagName==="dd"))}function Q5(e,t,r){let n=ze(r,t);return!n||n.type==="element"&&(n.tagName==="dt"||n.tagName==="dd")}function uf(e,t,r){let n=ze(r,t);return!n||n.type==="element"&&(n.tagName==="rp"||n.tagName==="rt")}function $5(e,t,r){let n=ze(r,t);return!n||n.type==="element"&&n.tagName==="optgroup"}function K5(e,t,r){let n=ze(r,t);return!n||n.type==="element"&&(n.tagName==="option"||n.tagName==="optgroup")}function Z5(e,t,r){let n=ze(r,t);return Boolean(n&&n.type==="element"&&(n.tagName==="tbody"||n.tagName==="tfoot"))}function J5(e,t,r){let n=ze(r,t);return!n||n.type==="element"&&(n.tagName==="tbody"||n.tagName==="tfoot")}function e8(e,t,r){return!ze(r,t)}function t8(e,t,r){let n=ze(r,t);return!n||n.type==="element"&&n.tagName==="tr"}function pf(e,t,r){let n=ze(r,t);return!n||n.type==="element"&&(n.tagName==="td"||n.tagName==="th")}var df=Ao({body:a8,colgroup:i8,head:n8,html:r8,tbody:o8});function r8(e){let t=ze(e,-1);return!t||t.type!=="comment"}function n8(e){let t=new Set;for(let n of e.children)if(n.type==="element"&&(n.tagName==="base"||n.tagName==="title")){if(t.has(n.tagName))return!1;t.add(n.tagName)}let r=e.children[0];return!r||r.type==="element"}function a8(e){let t=ze(e,-1,!0);return!t||t.type!=="comment"&&!(t.type==="text"&&Jr(t.value.charAt(0)))&&!(t.type==="element"&&(t.tagName==="meta"||t.tagName==="link"||t.tagName==="script"||t.tagName==="style"||t.tagName==="template"))}function i8(e,t,r){let n=Mc(r,t),a=ze(e,-1,!0);return r&&n&&n.type==="element"&&n.tagName==="colgroup"&&va(n,r.children.indexOf(n),r)?!1:Boolean(a&&a.type==="element"&&a.tagName==="col")}function o8(e,t,r){let n=Mc(r,t),a=ze(e,-1);return r&&n&&n.type==="element"&&(n.tagName==="thead"||n.tagName==="tbody")&&va(n,r.children.indexOf(n),r)?!1:Boolean(a&&a.type==="element"&&a.tagName==="tr")}var Co={name:[[`	
\f\r &/=>`.split(""),`	
\f\r "&'/=>\``.split("")],[`\0	
\f\r "&'/<=>`.split(""),`\0	
\f\r "&'/<=>\``.split("")]],unquoted:[[`	
\f\r &>`.split(""),`\0	
\f\r "&'<=>\``.split("")],[`\0	
\f\r "&'<=>\``.split(""),`\0	
\f\r "&'<=>\``.split("")]],single:[["&'".split(""),"\"&'`".split("")],["\0&'".split(""),"\0\"&'`".split("")]],double:[['"&'.split(""),"\"&'`".split("")],['\0"&'.split(""),"\0\"&'`".split("")]]};function hf(e,t,r,n){let a=n.schema,i=a.space==="svg"?!1:n.settings.omitOptionalTags,o=a.space==="svg"?n.settings.closeEmptyElements:n.settings.voids.includes(e.tagName.toLowerCase()),l=[],s;a.space==="html"&&e.tagName==="svg"&&(n.schema=Ct);let u=l8(n,e.properties),p=n.all(a.space==="html"&&e.tagName==="template"?e.content:e);return n.schema=a,p&&(o=!1),(u||!i||!df(e,t,r))&&(l.push("<",e.tagName,u?" "+u:""),o&&(a.space==="svg"||n.settings.closeSelfClosing)&&(s=u.charAt(u.length-1),(!n.settings.tightSelfClosing||s==="/"||s&&s!=='"'&&s!=="'")&&l.push(" "),l.push("/")),l.push(">")),l.push(p),!o&&(!i||!va(e,t,r))&&l.push("</"+e.tagName+">"),l.join("")}function l8(e,t){let r=[],n=-1,a;if(t){for(a in t)if(t[a]!==null&&t[a]!==void 0){let i=s8(e,a,t[a]);i&&r.push(i)}}for(;++n<r.length;){let i=e.settings.tightAttributes?r[n].charAt(r[n].length-1):void 0;n!==r.length-1&&i!=='"'&&i!=="'"&&(r[n]+=" ")}return r.join("")}function s8(e,t,r){let n=dr(e.schema,t),a=e.settings.allowParseErrors&&e.schema.space==="html"?0:1,i=e.settings.allowDangerousCharacters?0:1,o=e.quote,l;if(n.overloadedBoolean&&(r===n.attribute||r==="")?r=!0:(n.boolean||n.overloadedBoolean)&&(typeof r!="string"||r===n.attribute||r==="")&&(r=Boolean(r)),r==null||r===!1||typeof r=="number"&&Number.isNaN(r))return"";let s=mr(n.attribute,Object.assign({},e.settings.characterReferences,{subset:Co.name[a][i]}));return r===!0||(r=Array.isArray(r)?(n.commaSeparated?Ki:Zi)(r,{padLeft:!e.settings.tightCommaSeparatedLists}):String(r),e.settings.collapseEmptyAttributes&&!r)?s:(e.settings.preferUnquoted&&(l=mr(r,Object.assign({},e.settings.characterReferences,{attribute:!0,subset:Co.unquoted[a][i]}))),l!==r&&(e.settings.quoteSmart&&un(r,o)>un(r,e.alternative)&&(o=e.alternative),l=o+mr(r,Object.assign({},e.settings.characterReferences,{subset:(o==="'"?Co.single:Co.double)[a][i],attribute:!0}))+o),s+(l&&"="+l))}var c8=["<","&"];function Io(e,t,r,n){return r&&r.type==="element"&&(r.tagName==="script"||r.tagName==="style")?e.value:mr(e.value,Object.assign({},n.settings.characterReferences,{subset:c8}))}function ff(e,t,r,n){return n.settings.allowDangerousHtml?e.value:Io(e,t,r,n)}function mf(e,t,r,n){return n.all(e)}var gf=dn("type",{invalid:u8,unknown:p8,handlers:{comment:of,doctype:lf,element:hf,raw:ff,root:mf,text:Io}});function u8(e){throw new Error("Expected node, not `"+e+"`")}function p8(e){let t=e;throw new Error("Cannot compile unknown node `"+t.type+"`")}var d8={},h8={},f8=[];function Oc(e,t){let r=t||d8,n=r.quote||'"',a=n==='"'?"'":'"';if(n!=='"'&&n!=="'")throw new Error("Invalid quote `"+n+"`, expected `'` or `\"`");return{one:m8,all:g8,settings:{omitOptionalTags:r.omitOptionalTags||!1,allowParseErrors:r.allowParseErrors||!1,allowDangerousCharacters:r.allowDangerousCharacters||!1,quoteSmart:r.quoteSmart||!1,preferUnquoted:r.preferUnquoted||!1,tightAttributes:r.tightAttributes||!1,upperDoctype:r.upperDoctype||!1,tightDoctype:r.tightDoctype||!1,bogusComments:r.bogusComments||!1,tightCommaSeparatedLists:r.tightCommaSeparatedLists||!1,tightSelfClosing:r.tightSelfClosing||!1,collapseEmptyAttributes:r.collapseEmptyAttributes||!1,allowDangerousHtml:r.allowDangerousHtml||!1,voids:r.voids||eo,characterReferences:r.characterReferences||h8,closeSelfClosing:r.closeSelfClosing||!1,closeEmptyElements:r.closeEmptyElements||!1},schema:r.space==="svg"?Ct:hr,quote:n,alternative:a}.one(Array.isArray(e)?{type:"root",children:e}:e,void 0,void 0)}function m8(e,t,r){return gf(e,t,r,this)}function g8(e){let t=[],r=e&&e.children||f8,n=-1;for(;++n<r.length;)t[n]=this.one(r[n],n,e);return t.join("")}function _o(e){let t=this,r={...t.data("settings"),...e};t.compiler=n;function n(a){return Oc(a,r)}}function Rc(e,t){return bf(e,t||{})||{type:"root",children:[]}}function bf(e,t){let r=x8(e,t);return r&&t.afterTransform&&t.afterTransform(e,r),r}function x8(e,t){switch(e.nodeType){case 1:return T8(e,t);case 3:return w8(e);case 8:return y8(e);case 9:return xf(e,t);case 10:return b8();case 11:return xf(e,t);default:return}}function xf(e,t){return{type:"root",children:wf(e,t)}}function b8(){return{type:"doctype"}}function w8(e){return{type:"text",value:e.nodeValue||""}}function y8(e){return{type:"comment",value:e.nodeValue||""}}function T8(e,t){let r=e.namespaceURI,n=r===mt.svg?ca:sa,a=r===mt.html?e.tagName.toLowerCase():e.tagName,i=r===mt.html&&a==="template"?e.content:e,o=e.getAttributeNames(),l={},s=-1;for(;++s<o.length;)l[o[s]]=e.getAttribute(o[s])||"";return n(a,l,wf(i,t))}function wf(e,t){let r=e.childNodes,n=[],a=-1;for(;++a<r.length;){let i=bf(r[a],t);i!==void 0&&n.push(i)}return n}var E8=new DOMParser;function yf(e,t){let r=t!=null&&t.fragment?k8(e):E8.parseFromString(e,"text/html");return Rc(r)}function k8(e){let t=document.createElement("template");return t.innerHTML=e,t.content}var No=function(e,t,r){let n=Ft(r);if(!e||!e.type||!e.children)throw new Error("Expected parent node");if(typeof t=="number"){if(t<0||t===Number.POSITIVE_INFINITY)throw new Error("Expected positive finite number as index")}else if(t=e.children.indexOf(t),t<0)throw new Error("Expected child node or index");for(;++t<e.children.length;)if(n(e.children[t],t,e))return e.children[t]};var gr=function(e){if(e==null)return A8;if(typeof e=="string")return S8(e);if(typeof e=="object")return v8(e);if(typeof e=="function")return zc(e);throw new Error("Expected function, string, or array as `test`")};function v8(e){let t=[],r=-1;for(;++r<e.length;)t[r]=gr(e[r]);return zc(n);function n(...a){let i=-1;for(;++i<t.length;)if(t[i].apply(this,a))return!0;return!1}}function S8(e){return zc(t);function t(r){return r.tagName===e}}function zc(e){return t;function t(r,n,a){return Boolean(C8(r)&&e.call(this,r,typeof n=="number"?n:void 0,a||void 0))}}function A8(e){return Boolean(e&&typeof e=="object"&&"type"in e&&e.type==="element"&&"tagName"in e&&typeof e.tagName=="string")}function C8(e){return e!==null&&typeof e=="object"&&"type"in e&&"tagName"in e}var Tf=/\n/g,Ef=/[\t ]+/g,Pc=gr("br"),kf=gr(O8),I8=gr("p"),vf=gr("tr"),_8=gr(["datalist","head","noembed","noframes","noscript","rp","script","style","template","title",L8,R8]),Sf=gr(["address","article","aside","blockquote","body","caption","center","dd","dialog","dir","dl","dt","div","figure","figcaption","footer","form,","h1","h2","h3","h4","h5","h6","header","hgroup","hr","html","legend","li","listing","main","menu","nav","ol","p","plaintext","pre","section","ul","xmp"]);function Bc(e,t){let r=t||{},n="children"in e?e.children:[],a=Sf(e),i=If(e,{whitespace:r.whitespace||"normal",breakBefore:!1,breakAfter:!1}),o=[];(e.type==="text"||e.type==="comment")&&o.push(...Cf(e,{whitespace:i,breakBefore:!0,breakAfter:!0}));let l=-1;for(;++l<n.length;)o.push(...Af(n[l],e,{whitespace:i,breakBefore:l?void 0:a,breakAfter:l<n.length-1?Pc(n[l+1]):a}));let s=[],u;for(l=-1;++l<o.length;){let p=o[l];typeof p=="number"?u!==void 0&&p>u&&(u=p):p&&(u!==void 0&&u>-1&&s.push(`
`.repeat(u)||" "),u=-1,s.push(p))}return s.join("")}function Af(e,t,r){return e.type==="element"?N8(e,t,r):e.type==="text"?r.whitespace==="normal"?Cf(e,r):D8(e):[]}function N8(e,t,r){let n=If(e,r),a=e.children||[],i=-1,o=[];if(_8(e))return o;let l,s;for(Pc(e)||vf(e)&&No(t,e,vf)?s=`
`:I8(e)?(l=2,s=2):Sf(e)&&(l=1,s=1);++i<a.length;)o=o.concat(Af(a[i],e,{whitespace:n,breakBefore:i?void 0:l,breakAfter:i<a.length-1?Pc(a[i+1]):s}));return kf(e)&&No(t,e,kf)&&o.push("	"),l&&o.unshift(l),s&&o.push(s),o}function Cf(e,t){let r=String(e.value),n=[],a=[],i=0;for(;i<=r.length;){Tf.lastIndex=i;let s=Tf.exec(r),u=s&&"index"in s?s.index:r.length;n.push(M8(r.slice(i,u).replace(/[\u061C\u200E\u200F\u202A-\u202E\u2066-\u2069]/g,""),i===0?t.breakBefore:!0,u===r.length?t.breakAfter:!0)),i=u+1}let o=-1,l;for(;++o<n.length;)n[o].charCodeAt(n[o].length-1)===8203||o<n.length-1&&n[o+1].charCodeAt(0)===8203?(a.push(n[o]),l=void 0):n[o]?(typeof l=="number"&&a.push(l),a.push(n[o]),l=0):(o===0||o===n.length-1)&&a.push(0);return a}function D8(e){return[String(e.value)]}function M8(e,t,r){let n=[],a=0,i;for(;a<e.length;){Ef.lastIndex=a;let o=Ef.exec(e);i=o?o.index:e.length,!a&&!i&&o&&!t&&n.push(""),a!==i&&n.push(e.slice(a,i)),a=o?i+o[0].length:i}return a!==i&&!r&&n.push(""),n.join(" ")}function If(e,t){if(e.type==="element"){let r=e.properties||{};switch(e.tagName){case"listing":case"plaintext":case"xmp":return"pre";case"nobr":return"nowrap";case"pre":return r.wrap?"pre-wrap":"pre";case"td":case"th":return r.noWrap?"nowrap":t.whitespace;case"textarea":return"pre-wrap";default:}}return t.whitespace}function L8(e){return Boolean((e.properties||{}).hidden)}function O8(e){return e.tagName==="td"||e.tagName==="th"}function R8(e){return e.tagName==="dialog"&&!(e.properties||{}).open}var z8={},P8=[];function Do(e){let t=e||z8;return function(r,n){Ur(r,"element",function(a,i){let o=Array.isArray(a.properties.className)?a.properties.className:P8,l=o.includes("language-math"),s=o.includes("math-display"),u=o.includes("math-inline"),p=s;if(!l&&!s&&!u)return;let h=i[i.length-1],m=a;if(a.tagName==="code"&&l&&h&&h.type==="element"&&h.tagName==="pre"&&(m=h,h=i[i.length-2],p=!0),!h)return;let g=Bc(m,{whitespace:"pre"}),y;try{y=Qs.renderToString(g,{...t,displayMode:p,throwOnError:!0})}catch(_){let A=_,D=A.name.toLowerCase();n.message("Could not render math with KaTeX",{ancestors:[...i,a],cause:A,place:a.position,ruleId:D,source:"rehype-katex"});try{y=Qs.renderToString(g,{...t,displayMode:p,strict:"ignore",throwOnError:!1})}catch(z){y=[{type:"element",tagName:"span",properties:{className:["katex-error"],style:"color:"+(t.errorColor||"#cc0000"),title:String(_)},children:[{type:"text",value:g}]}]}}typeof y=="string"&&(y=yf(y,{fragment:!0}).children);let S=h.children.indexOf(m);return h.children.splice(S,1,...y),pn})}}var _f={avif:"image/avif",bmp:"image/bmp",gif:"image/gif",ico:"image/x-icon",jpeg:"image/jpeg",jpg:"image/jpeg",png:"image/png",svg:"image/svg+xml",webp:"image/webp"},Nf=new WeakMap,B8=64,F8=32*1024*1024,H8=new Set(["code","pre","script","style","textarea"]);function Df(e){return/^(?:[a-z][a-z\d+.-]*:|\/\/|#)/i.test(e)}function Fc(e){try{return decodeURIComponent(e)}catch(t){return e}}function Mf(e,t){let r=[Fc(e),Fc(e.replace(/[?#].*$/,""))];for(let n of new Set(r)){let a=t.app.metadataCache.getFirstLinkpathDest(n,t.sourcePath);if(a)return a}return null}function U8(e){return Mo(e.replace(/[?#].*$/,"").split(".").pop()||"")}function Mo(e){let t=e.toLowerCase();return Object.prototype.hasOwnProperty.call(_f,t)?_f[t]:void 0}function Lf(e){return Mo(e.extension)!==void 0}function q8(e,t){let r=new Uint8Array(e),n="";for(let a=0;a<r.length;a+=32768)n+=String.fromCharCode(...r.subarray(a,a+32768));return`data:${t};base64,${btoa(n)}`}function W8(e,t,r){let n=Nf.get(t.app);n||(n=new Map,Nf.set(t.app,n));let a=n.get(e.path);if(a&&a.mtime===e.stat.mtime&&a.size===e.stat.size)return n.delete(e.path),n.set(e.path,a),a.dataUrl;let i=t.app.vault.readBinary(e).then(s=>q8(s,r)),o={mtime:e.stat.mtime,size:e.stat.size,dataUrl:i};n.delete(e.path),n.set(e.path,o);let l=0;n.forEach(s=>{l+=s.size});for(let[s,u]of n){if(n.size<=1||n.size<=B8&&l<=F8)break;n.delete(s),l-=u.size}return i.catch(()=>{(n==null?void 0:n.get(e.path))===o&&n.delete(e.path)}),i}async function Of(e,t,r){var i,o,l;let n=e.properties||(e.properties={});if(typeof n.src!="string")return;let a=n.src.trim();if(!(!a||Df(a)||!t)){n.alt||(n.alt=Fc(a));try{let s=r===void 0?Mf(a,t):r;if(!s){(i=t.onAssetWarning)==null||i.call(t,{source:a,reason:"not-found"});return}let u=Mo(s.extension);if(!u){(o=t.onAssetWarning)==null||o.call(t,{source:a,reason:"unsupported"});return}n.src=await W8(s,t,u)}catch(s){(l=t.onAssetWarning)==null||l.call(t,{source:a,reason:"read-failed",error:s})}}}async function Y8(e,t){var p;let[r,...n]=e.split("|"),a=r.trim();if(!a||Df(a))return null;let i;try{i=t?Mf(a,t):void 0}catch(h){(p=t==null?void 0:t.onAssetWarning)==null||p.call(t,{source:a,reason:"read-failed",error:h})}if(!U8(a)&&!(i&&Mo(i.extension)))return null;let o=n.join("|").trim(),l=o.match(/^([1-9]\d*)(?:x([1-9]\d*))?$/i),s={src:a,alt:o&&!l?o:a};l&&(s.width=Number(l[1]),l[2]&&(s.height=Number(l[2])));let u={type:"element",tagName:"img",properties:s,children:[]};return await Of(u,t,i),u}async function V8(e,t){let r=e.value||"",n=/!\[\[([^\]\n]+)\]\]/g,a=[],i=0,o;for(;(o=n.exec(r))!==null;){let l=await Y8(o[1],t);l&&(o.index>i&&a.push({type:"text",value:r.slice(i,o.index)}),a.push(l),i=n.lastIndex)}return i===0?[e]:(i<r.length&&a.push({type:"text",value:r.slice(i)}),a)}async function Hc(e,t){if(e.tagName&&H8.has(e.tagName)||(e.tagName==="img"&&await Of(e,t),!e.children))return;let r=[];for(let n of e.children)n.type==="text"?r.push(...await V8(n,t)):(await Hc(n,t),r.push(n));e.children=r}var G8=new Set(["script","base","meta"]),j8=new Set(["href","src","action","formAction","xLinkHref","data","poster"]);function Rf(e){if(e.children){e.children=e.children.filter(t=>!(t.tagName&&G8.has(t.tagName)));for(let t of e.children){let r=t.properties||{};for(let[n,a]of Object.entries(r)){let i=typeof a=="string"?a.replace(/[\u0000- ]/g,""):"";(/^on/i.test(n)||n==="srcDoc"||j8.has(n)&&/^(?:javascript|vbscript):/i.test(i))&&delete r[n]}Rf(t)}}}function X8(){return e=>Rf(e)}function Q8(){return(e,t)=>Hc(e,t.data.markdownContext)}function $8(){return K0().use(ti).use(ui).use(Ui).use(ji,{allowDangerousHtml:!0}).use(ko).use(X8).use(Q8).use(Do).use(_o)}var K8=$8();function Z8(e){let t=/^\uFEFF?---[ \t]*\r?\n/.exec(e);if(!t)return e;let r=e.slice(t[0].length),n=/^(?:---|\.\.\.)[ \t]*(?:\r?\n|$)/m.exec(r);return n?r.slice(n.index+n[0].length):e}async function Lo(e,t){let r=await K8.process({value:Z8(e),data:{markdownContext:t}});return String(r)}function Dn(e){return e.replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]||t)}var J8="#notion-press-preview > .wechat-article",e7=`
::-webkit-scrollbar { width: 8px; height: 8px; }
::-webkit-scrollbar-thumb { background: rgba(0, 0, 0, 0.2); border-radius: 4px; }
::-webkit-scrollbar-track, ::-webkit-scrollbar-corner { background: transparent; }
`,Oo=class{constructor(t){this.iframeEl=null;this.loadingEl=null;this.sourceTitleEl=null;this.sourceMetaEl=null;this.statusEl=null;this.exportButtons=[];this.renderVersion=0;this.refreshTimer=null;this.forceNextRefresh=!1;this.sourcePath=null;this.renderedKey=null;this.pendingKey=null;this.renderedTemplateId=null;this.parent=t}render(t){let r=t.createDiv("op-preview-wrapper"),n=r.createDiv("op-preview-tools"),a=n.createDiv("op-preview-title-group");a.createSpan({text:"\u5185\u5BB9\u9884\u89C8",cls:"op-preview-title"});let i=a.createEl("select",{cls:"op-quick-template-select dropdown",attr:{"aria-label":"\u9884\u89C8\u6A21\u7248"}}),o=za(),l=new Map;Object.keys(o).forEach(y=>{var A;let S=Pa[y]||y,_=(A=l.get(S))!=null?A:i.createEl("optgroup",{attr:{label:S}});l.set(S,_),o[y].forEach(D=>{let z=_.createEl("option",{value:D.id,text:D.name});z.selected=D.id===this.parent.plugin.settings.selectedTemplateId})}),i.addEventListener("change",async()=>{let y=this.parent.plugin.settings.selectedTemplateId;this.parent.plugin.settings.selectedTemplateId=i.value,i.disabled=!0;try{await this.parent.plugin.saveSettings(),await this.refresh()}catch(S){this.parent.plugin.settings.selectedTemplateId=y,i.value=y,new $t.Notice("\u4FDD\u5B58\u6A21\u7248\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5")}finally{i.disabled=!1}});let s=n.createDiv("op-preview-actions"),u=s.createEl("button",{cls:"op-icon-btn",title:"\u590D\u5236\u5230\u516C\u4F17\u53F7",attr:{"aria-label":"\u590D\u5236\u5230\u516C\u4F17\u53F7"}});(0,$t.setIcon)(u,"clipboard-copy"),u.addEventListener("click",()=>this.parent.exportPanel.handleExportWechat());let p=s.createEl("button",{cls:"op-icon-btn",title:"\u5BFC\u51FA PDF",attr:{"aria-label":"\u5BFC\u51FA PDF"}});(0,$t.setIcon)(p,"file-down"),p.addEventListener("click",()=>this.parent.exportPanel.handleExportPdf()),this.exportButtons=[u,p],this.updateExportState();let h=s.createEl("button",{cls:"op-icon-btn",title:"\u5237\u65B0\u9884\u89C8",attr:{"aria-label":"\u5237\u65B0\u9884\u89C8"}});(0,$t.setIcon)(h,"refresh-cw"),h.addEventListener("click",()=>this.refresh(!0));let m=r.createDiv("op-source-info");this.sourceTitleEl=m.createSpan({cls:"op-source-title"}),this.sourceMetaEl=m.createSpan({cls:"op-source-meta"}),this.statusEl=m.createSpan({cls:"op-preview-status",attr:{role:"status","aria-live":"polite"}});let g=r.createDiv("op-preview-content-area");this.loadingEl=g.createDiv("op-loading-spinner"),this.loadingEl.setText("\u6B63\u5728\u751F\u6210\u9884\u89C8\u2026"),this.loadingEl.toggleClass("is-visible",!1),this.iframeEl=g.createEl("iframe",{cls:"op-preview-iframe",attr:{sandbox:"allow-same-origin",title:"\u6587\u6863\u6392\u7248\u9884\u89C8"}}),this.refresh()}updateExportState(){this.exportButtons.forEach(t=>{t.disabled=this.parent.plugin.isExporting})}scheduleRefresh(t=!1){this.renderVersion++,this.pendingKey=null,this.forceNextRefresh=this.forceNextRefresh||t,this.refreshTimer!==null&&window.clearTimeout(this.refreshTimer),this.refreshTimer=window.setTimeout(()=>{this.refreshTimer=null,this.refresh()},250)}handleVaultChange(t,r){t instanceof $t.TFile&&(t.path===this.sourcePath||r===this.sourcePath?this.scheduleRefresh():Lf(t)&&this.scheduleRefresh(!0))}async refresh(t=!1){var l,s,u,p,h,m,g;this.refreshTimer!==null&&(window.clearTimeout(this.refreshTimer),this.refreshTimer=null),t=t||this.forceNextRefresh,this.forceNextRefresh=!1;let r=this.iframeEl;if(!r)return;let n=this.parent.getCurrentDocument(),a=this.parent.plugin.settings.selectedTemplateId,i=n?`${a}
${n.file.path}
${n.markdown}`:"";if(!t&&i===((l=this.pendingKey)!=null?l:this.renderedKey))return;let o=++this.renderVersion;this.pendingKey=i,this.loadingEl&&this.renderedKey===null&&this.loadingEl.toggleClass("is-visible",!0),this.setStatus("\u66F4\u65B0\u4E2D\u2026");try{if(!n){(s=this.sourceTitleEl)==null||s.setText("\u672A\u9009\u62E9\u6587\u6863"),(u=this.sourceMetaEl)==null||u.setText(""),this.sourcePath=null,this.writeToIframe('<p style="font-family:sans-serif;color:#777;text-align:center;padding:40px;">\u8BF7\u5148\u6253\u5F00\u4E00\u4E2A Markdown \u6587\u6863</p>'),this.setStatus("\u7B49\u5F85\u6587\u6863"),this.renderedKey=i;return}(p=this.sourceTitleEl)==null||p.setText(n.file.basename),(h=this.sourceTitleEl)==null||h.setAttr("title",n.file.path),(m=this.sourceMetaEl)==null||m.setText(`${Array.from(n.markdown.replace(/\s/g,"")).length.toLocaleString()} \u5B57\u7B26`);let y=new Set,S=await Lo(n.markdown,{app:this.parent.app,sourcePath:n.file.path,onAssetWarning:_=>{y.add(_.source)}});if(o!==this.renderVersion||r!==this.iframeEl)return;this.showArticle(S,a,n.file.path===this.sourcePath),this.sourcePath=n.file.path,this.renderedKey=i,this.setStatus(y.size?`\u5DF2\u66F4\u65B0 \xB7 ${y.size} \u5F20\u56FE\u7247\u672A\u8BFB\u53D6`:n.markdown.trim()?"\u5DF2\u66F4\u65B0":"\u6587\u6863\u4E3A\u7A7A",y.size>0),(g=this.statusEl)==null||g.setAttr("title",Array.from(y).join(`
`))}catch(y){if(o!==this.renderVersion||r!==this.iframeEl)return;console.error("[ObsidianPress] Preview failed:",y);let S=y instanceof Error?y.message:String(y);this.writeToIframe(`<p style="font-family:sans-serif;color:#c33;padding:20px;">\u9884\u89C8\u5931\u8D25\uFF1A${Dn(S)}</p>`),this.renderedKey=null,this.setStatus("\u66F4\u65B0\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5",!0)}finally{o===this.renderVersion&&r===this.iframeEl&&(this.pendingKey=null,this.loadingEl&&this.loadingEl.toggleClass("is-visible",!1))}}setStatus(t,r=!1){var n,a;(n=this.statusEl)==null||n.setText(t),(a=this.statusEl)==null||a.toggleClass("is-error",r)}showArticle(t,r,n){var o;let a=(o=this.iframeEl)==null?void 0:o.contentDocument,i=this.renderedTemplateId===r?a==null?void 0:a.querySelector(J8):null;if(a&&i){let l=new DOMParser().parseFromString(t,"text/html"),s=Array.from(l.body.childNodes).map(u=>a.importNode(u,!0));i.replaceChildren(...s),!n&&a.scrollingElement&&(a.scrollingElement.scrollTop=0);return}this.writeToIframe(Ra(t,r),n),this.renderedTemplateId=r}writeToIframe(t,r=!1){var o;this.renderedTemplateId=null;let n=this.iframeEl,a=n==null?void 0:n.contentDocument;if(!n||!a)return;let i=r&&((o=a.scrollingElement)==null?void 0:o.scrollTop)||0;if(n.addEventListener("load",()=>{n===this.iframeEl&&a.scrollingElement&&(a.scrollingElement.scrollTop=i)},{once:!0}),a.open(),a.write(t),a.close(),a.addEventListener("click",l=>this.handlePreviewClick(l)),!$t.Platform.isMacOS&&a.head){let l=a.createElement("style");l.textContent=e7,a.head.appendChild(l)}}handlePreviewClick(t){var i,o;let r=t.target,n=(i=r==null?void 0:r.closest)==null?void 0:i.call(r,"a[href]");if(!n)return;t.preventDefault();let a=n.getAttribute("href")||"";if(a.startsWith("#")){let l=a.slice(1);try{l=decodeURIComponent(l)}catch(s){}(o=n.ownerDocument.getElementById(l))==null||o.scrollIntoView()}else/^(?:https?|mailto):/i.test(a)&&window.open(a)}dispose(){this.renderVersion++,this.refreshTimer!==null&&window.clearTimeout(this.refreshTimer),this.refreshTimer=null,this.forceNextRefresh=!1,this.iframeEl=null,this.loadingEl=null,this.statusEl=null,this.sourceTitleEl=null,this.sourceMetaEl=null,this.sourcePath=null,this.renderedKey=null,this.pendingKey=null,this.renderedTemplateId=null,this.exportButtons=[]}};var Ro=require("obsidian");function zo(e){var i;let t=e.workspace.getActiveViewOfType(Ro.MarkdownView),r=(i=e.workspace.getMostRecentLeaf())==null?void 0:i.view,n=e.workspace.getLeavesOfType("markdown"),a=t||(r instanceof Ro.MarkdownView?r:null)||(n.length===1&&n[0].view instanceof Ro.MarkdownView?n[0].view:null);return a!=null&&a.file?{file:a.file,markdown:a.getViewData()}:null}var Mn="obsidian-press-view",Sa=class extends zf.ItemView{constructor(r,n){super(r);this.activeTab="preview";this.plugin=n,this.templateGrid=new Ba(this),this.exportPanel=new Fa(this),this.previewView=new Oo(this)}getViewType(){return Mn}getDisplayText(){return"ObsidianPress \u5BFC\u51FA"}getIcon(){return"file-check-2"}async onOpen(){let r=this.contentEl;r.empty(),r.addClass("obsidian-press-container"),this.tabsContainer=r.createDiv("op-tabs-bar"),this.renderTabs(),this.contentContainer=r.createDiv("op-content-area"),this.renderContent(),this.registerEvent(this.app.workspace.on("active-leaf-change",()=>{this.activeTab==="preview"&&this.previewView.refresh()})),this.registerEvent(this.app.workspace.on("file-open",()=>{this.activeTab==="preview"&&this.previewView.refresh()})),this.registerEvent(this.app.workspace.on("editor-change",()=>{this.activeTab==="preview"&&this.previewView.scheduleRefresh()})),this.registerEvent(this.app.vault.on("modify",n=>{this.activeTab==="preview"&&this.previewView.handleVaultChange(n)})),this.registerEvent(this.app.vault.on("rename",(n,a)=>{this.activeTab==="preview"&&this.previewView.handleVaultChange(n,a)}))}async onClose(){this.previewView.dispose()}renderTabs(){this.tabsContainer.empty(),[{id:"preview",label:"\u9884\u89C8",icon:"scan-search"},{id:"templates",label:"\u6A21\u7248",icon:"palette"},{id:"export",label:"\u5BFC\u51FA",icon:"upload"}].forEach(n=>{let a=this.tabsContainer.createEl("button",{cls:`op-tab-btn ${this.activeTab===n.id?"is-active":""}`});a.createSpan({text:n.label}),a.addEventListener("click",()=>{this.activeTab=n.id,this.renderTabs(),this.renderContent()})})}renderContent(){this.previewView.dispose(),this.contentContainer.empty(),this.activeTab==="preview"?this.previewView.render(this.contentContainer):this.activeTab==="templates"?this.templateGrid.render(this.contentContainer):this.activeTab==="export"&&this.exportPanel.render(this.contentContainer)}getCurrentDocument(){return zo(this.app)}};var Po=/::?(before|after)\b/i;function Hf(e,t){let r=new DOMParser().parseFromString(c7(e),"text/html"),n=s7(t);r.querySelectorAll("h1, h2, h3, h4, h5, h6").forEach(i=>{if(i.children.length===1&&i.children[0].tagName.toLowerCase()==="span")return;let o=r.createElement("span");for(;i.firstChild;)o.appendChild(i.firstChild);i.appendChild(o)});for(let i of n)if(!Po.test(i.selector))for(let o of Uc(r,i.selector)){let l=o.getAttribute("style")||"";o.setAttribute("style",l?`${l}; ${i.styles}`:i.styles)}return t7(r,n),r.querySelectorAll("pre, pre code").forEach(i=>{let o=i.getAttribute("style")||"";/(?:^|;)\s*white-space\s*:/i.test(o)||i.setAttribute("style",o?`${o}; white-space: pre`:"white-space: pre")}),r.body.innerHTML}function Uc(e,t){try{return Array.from(e.querySelectorAll(t))}catch(r){return[]}}function Uf(e){var o;let t=[],r="",n="",a=0,i=()=>{let l=r.indexOf(":");l>0&&t.push({property:r.slice(0,l).trim().toLowerCase(),value:r.slice(l+1).trim()}),r=""};for(let l=0;l<e.length;l++){let s=e[l];if(s==="\\"){r+=s+((o=e[++l])!=null?o:"");continue}if(n)s===n&&(n="");else if(s==='"'||s==="'")n=s;else if(s==="(")a++;else if(s===")")a=Math.max(0,a-1);else if(s===";"&&a===0){i();continue}r+=s}return i(),t}function t7(e,t){let r=r7(t),n=new Map,a=(l,s)=>{var h;let u=l.parentElement;if(l.tagName==="LI"&&u&&(u.tagName==="OL"||u.tagName==="UL")){let m=Array.from(u.children).filter(y=>y.tagName==="LI"),g=u.tagName==="OL"?parseInt(u.getAttribute("start")||"1",10):1;return m.indexOf(l)+(Number.isFinite(g)?g:1)}let p=n.get(s);return p||(p=n7(e,s,r),n.set(s,p)),(h=p.get(l))!=null?h:0},i=new Map;for(let l of t){let s=l.selector.match(Po);if(!s)continue;let u=s[1].toLowerCase(),p=Uf(l.styles);for(let h of Uc(e,l.selector.replace(Po,"").trim()||"*")){let m=i.get(h);m||(m={before:[],after:[]},i.set(h,m)),m[u].push(...p)}}let o=[];i.forEach((l,s)=>{["before","after"].forEach(u=>{let p=l[u],h=p.filter(S=>S.property==="content").pop(),m=h&&a7(h.value,s,a);if(m==null)return;let g=p.filter(S=>!["content","counter-increment","counter-reset"].includes(S.property)).map(S=>`${S.property}: ${S.value}`),y=e.createElement(s.tagName==="LI"?"span":"section");y.setAttribute("style",["display: inline-block",...g].join("; ")),y.textContent=m,o.push({element:s,position:u,node:y})})}),o.forEach(({element:l,position:s,node:u})=>{s==="before"?l.prepend(u):l.append(u)})}function r7(e){let t=[];for(let r of e){let n=r.selector.replace(Po,"").trim()||"*";for(let a of Uf(r.styles)){let i=a.property==="counter-reset";if(!i&&a.property!=="counter-increment")continue;let o=new Map,l=a.value.split(/\s+/).filter(Boolean);for(let s=0;s<l.length;s++){let u=l[s];if(/^none$/i.test(u))continue;let p=i?0:1;/^[-+]?\d+$/.test(l[s+1]||"")&&(p=parseInt(l[++s],10)),o.set(u,p)}t.push({selector:n,reset:i,values:o})}}return t}function n7(e,t,r){let n=r.filter(o=>o.values.has(t)).map(o=>({rule:o,elements:new Set(Uc(e,o.selector))})),a=new Map,i=0;for(let o of Array.from(e.body.querySelectorAll("*"))){for(let l of[!0,!1])for(let{rule:s,elements:u}of n){if(s.reset!==l||!u.has(o))continue;let p=s.values.get(t)||0;i=l?p:i+p}a.set(o,i)}return a}var Pf=/"((?:\\[\s\S]|[^"\\])*)"|'((?:\\[\s\S]|[^'\\])*)'|(counters?)\(([^)]*)\)|attr\(\s*([^)\s]+)\s*\)|([a-z-]+)/gi;function a7(e,t,r){if(/^(?:none|normal)$/i.test(e.trim()))return null;let n="",a;for(Pf.lastIndex=0;(a=Pf.exec(e))!==null;){let[,i,o,l,s,u,p]=a;if(i!==void 0||o!==void 0)n+=i7(i!=null?i:o);else if(l){let h=s.split(",").map(g=>g.trim()),m=l.toLowerCase()==="counters"?h[2]:h[1];n+=o7(r(t,h[0]),m)}else u?n+=t.getAttribute(u)||"":(p==null?void 0:p.toLowerCase())==="open-quote"?n+="\u201C":(p==null?void 0:p.toLowerCase())==="close-quote"&&(n+="\u201D")}return n}function i7(e){return e.replace(/\\(?:([\da-f]{1,6})\s?|([\s\S]))/gi,(t,r,n)=>{if(r){let a=parseInt(r,16);return a>0&&a<=1114111?String.fromCodePoint(a):"\uFFFD"}return n===`
`?"":n||""})}function o7(e,t="decimal"){switch(t.trim().toLowerCase()){case"decimal-leading-zero":return e>=0&&e<10?`0${e}`:String(e);case"lower-alpha":case"lower-latin":return Bf(e).toLowerCase();case"upper-alpha":case"upper-latin":return Bf(e);case"lower-roman":return Ff(e).toLowerCase();case"upper-roman":return Ff(e);case"cjk-ideographic":case"simp-chinese-informal":case"trad-chinese-informal":return l7(e);default:return String(e)}}function Bf(e){if(e<1)return String(e);let t="";for(let r=e;r>0;r=Math.floor((r-1)/26))t=String.fromCharCode(65+(r-1)%26)+t;return t}function Ff(e){if(e<1||e>3999)return String(e);let t=[[1e3,"M"],[900,"CM"],[500,"D"],[400,"CD"],[100,"C"],[90,"XC"],[50,"L"],[40,"XL"],[10,"X"],[9,"IX"],[5,"V"],[4,"IV"],[1,"I"]],r=e;return t.reduce((n,[a,i])=>{for(;r>=a;)n+=i,r-=a;return n},"")}function l7(e){if(!Number.isInteger(e)||e<1||e>9999)return String(e);let t="\u96F6\u4E00\u4E8C\u4E09\u56DB\u4E94\u516D\u4E03\u516B\u4E5D",r=["","\u5341","\u767E","\u5343"],n=String(e).split("").map(Number),a="";return n.forEach((i,o)=>{i?a+=t[i]+r[n.length-1-o]:a.endsWith("\u96F6")||(a+="\u96F6")}),a=a.replace(/零+$/,""),a.startsWith("\u4E00\u5341")?a.slice(1):a}function s7(e){let t=[],r=e.replace(/\/\*[\s\S]*?\*\//g,"").replace(/\s+/g," ").trim(),n=/([^{]+)\{([^{}]*(?:\{[^}]*\}[^{}]*)*)\}/g,a;for(;(a=n.exec(r))!==null;){let i=a[1].trim(),o=a[2].trim();i.startsWith("@")||(o=o.replace(/;\s*$/,"").replace(/\s*;\s*/g,"; ").trim(),o&&i.split(",").forEach(l=>t.push({selector:l.trim(),styles:o})))}return t}function c7(e){return e.replace(/<li([^>]*)>([\s\S]*?)<\/li>/gi,(r,n,a)=>{let i=a.replace(/<section([^>]*)>/gi,"<span$1>").replace(/<\/section>/gi,"</span>").replace(/<div([^>]*)>/gi,"<span$1>").replace(/<\/div>/gi,"</span>");return`<li${n}><span>${i}</span></li>`}).replace(/<div([^>]*)>/gi,"<p$1>").replace(/<\/div>/gi,"</p>").replace(/<p[^>]*><\/p>/gi,"").trim()}function qf(e,t){return Hf(e,t)}async function Wf(e,t){let r;try{r=Hf(e,t)}catch(n){return console.error("[ObsidianPress] Could not prepare clipboard HTML:",n),!1}try{let n=new Blob([r],{type:"text/html"}),a=new Blob([p7(r)],{type:"text/plain"});return await navigator.clipboard.write([new ClipboardItem({"text/html":n,"text/plain":a})]),!0}catch(n){console.warn("[ObsidianPress] Clipboard API failed, trying selection copy:",n);try{return u7(r)}catch(a){return console.error("[ObsidianPress] Fallback copy failed:",a),!1}}}function u7(e){let t=window.getSelection();if(!t)return!1;let r=Array.from({length:t.rangeCount},(s,u)=>t.getRangeAt(u).cloneRange()),{anchorNode:n,anchorOffset:a,focusNode:i,focusOffset:o}=t,l=createDiv("op-copy-staging");try{let s=new DOMParser().parseFromString(e,"text/html");l.append(...Array.from(s.body.childNodes)),document.body.appendChild(l);let u=document.createRange();return u.selectNodeContents(l),t.removeAllRanges(),t.addRange(u),document.execCommand("copy")}finally{l.remove();try{t.removeAllRanges(),r.forEach(s=>t.addRange(s)),r.length===1&&n&&i&&typeof t.setBaseAndExtent=="function"&&t.setBaseAndExtent(n,a,i,o)}catch(s){console.warn("[ObsidianPress] Could not restore the previous selection:",s)}}}function p7(e){return e.replace(/<[^>]*>/g,"")}var Gf="https://api.weixin.qq.com/cgi-bin";var d7={40001:"AppSecret \u9519\u8BEF\u6216 access_token \u5DF2\u5931\u6548",40013:"AppID \u65E0\u6548",40125:"AppSecret \u65E0\u6548",40164:"\u5F53\u524D IP \u4E0D\u5728\u516C\u4F17\u53F7\u540E\u53F0\u7684 IP \u767D\u540D\u5355\u4E2D\uFF08\u8BBE\u7F6E\u4E0E\u5F00\u53D1 \u2192 \u57FA\u672C\u914D\u7F6E \u2192 IP\u767D\u540D\u5355\uFF09",45009:"\u63A5\u53E3\u8C03\u7528\u6B21\u6570\u5DF2\u8FBE\u4ECA\u65E5\u4E0A\u9650",48001:"\u516C\u4F17\u53F7\u672A\u83B7\u5F97\u8BE5\u63A5\u53E3\u6743\u9650\uFF08\u9700\u8BA4\u8BC1\u7684\u8BA2\u9605\u53F7\u6216\u670D\u52A1\u53F7\uFF09",40007:"\u5C01\u9762\u7D20\u6750 media_id \u65E0\u6548",45002:"\u6B63\u6587\u5185\u5BB9\u8D85\u51FA\u957F\u5EA6\u9650\u5236"},Yc=class extends Error{constructor(r,n){var a;super(`${(a=d7[r])!=null?a:n}\uFF08errcode ${r}\uFF09`);this.errcode=r;this.name="WeChatApiError"}},Yf=new Map,Bo=class{constructor(t,r,n=Date.now){this.http=t;this.credentials=r;this.now=n}async publishDraft(t){var u,p;if(!t.title.trim())throw new Error("\u6587\u7AE0\u6807\u9898\u4E0D\u80FD\u4E3A\u7A7A");let r=new DOMParser().parseFromString(`<body>${t.html}</body>`,"text/html"),n=Array.from(r.querySelectorAll("img")),a=null,i=0,o=new Map;for(let h of n){let m=h.getAttribute("src")||"";if(!m)continue;if(h7(m)){a!=null||(a=await this.loadImage(m));continue}let g=await this.loadImage(m);a!=null||(a=g);let y=o.get(m);y||(y=await this.uploadBodyImage(g),o.set(m,y),i++),h.setAttribute("src",y)}if(!a)throw new Error("\u516C\u4F17\u53F7\u8349\u7A3F\u9700\u8981\u5C01\u9762\uFF1A\u8BF7\u5728\u6587\u7AE0\u4E2D\u81F3\u5C11\u63D2\u5165\u4E00\u5F20\u56FE\u7247\uFF0C\u7B2C\u4E00\u5F20\u56FE\u7247\u5C06\u4F5C\u4E3A\u5C01\u9762");let l=await this.uploadCover(a),s=await this.callJson("draft/add",{articles:[{title:Wc(t.title.trim(),64),author:Wc(((u=t.author)==null?void 0:u.trim())||"",16),digest:Wc(((p=t.digest)==null?void 0:p.trim())||"",120),content:r.body.innerHTML,thumb_media_id:l,need_open_comment:0,only_fans_can_comment:0}]});return{mediaId:String(s.media_id),uploadedImages:i}}async accessToken(){let{appId:t,appSecret:r}=this.credentials;if(!t.trim()||!r.trim())throw new Error("\u8BF7\u5148\u5728 ObsidianPress \u8BBE\u7F6E\u4E2D\u586B\u5199\u516C\u4F17\u53F7 AppID \u548C AppSecret");let n=`${t}
${r}`,a=Yf.get(n);if(a&&a.expiresAt>this.now())return a.token;let i=await this.http({url:`${Gf}/stable_token`,method:"POST",contentType:"application/json",body:JSON.stringify({grant_type:"client_credential",appid:t.trim(),secret:r.trim()})}),o=qc(i),l=String(o.access_token||""),s=Number(o.expires_in)||7200;return Yf.set(n,{token:l,expiresAt:this.now()+s*1e3-3e5}),l}async callJson(t,r){let n=await this.accessToken();return qc(await this.http({url:Vf(t,n),method:"POST",contentType:"application/json",body:JSON.stringify(r)}))}async callMultipart(t,r){let n=await this.accessToken(),{body:a,contentType:i}=g7(r);return qc(await this.http({url:Vf(t,n),method:"POST",contentType:i,body:a}))}async uploadBodyImage(t){if(t.bytes.byteLength>1048576)throw new Error(`\u6B63\u6587\u56FE\u7247\u8D85\u8FC7 1MB\uFF08${(t.bytes.byteLength/1024/1024).toFixed(1)}MB\uFF09\uFF0C\u8BF7\u538B\u7F29\u540E\u518D\u53D1\u5E03`);if(!/^image\/(?:jpeg|png)$/.test(t.mimeType))throw new Error(`\u516C\u4F17\u53F7\u6B63\u6587\u56FE\u7247\u4EC5\u652F\u6301 JPG/PNG\uFF0C\u5F53\u524D\u4E3A ${t.mimeType}`);let r=await this.callMultipart("media/uploadimg",t);return String(r.url)}async uploadCover(t){let r=await this.callMultipart("material/add_material?type=image",t);return String(r.media_id)}async loadImage(t){var i;if(t.startsWith("data:"))return f7(t);if(!/^https?:\/\//i.test(t))throw new Error(`\u65E0\u6CD5\u8BFB\u53D6\u56FE\u7247\uFF1A${t}`);let r=await this.http({url:t,method:"GET"});if(r.status>=400)throw new Error(`\u4E0B\u8F7D\u56FE\u7247\u5931\u8D25\uFF08HTTP ${r.status}\uFF09\uFF1A${t}`);let n=(i=Object.entries(r.headers).find(([o])=>o.toLowerCase()==="content-type"))==null?void 0:i[1],a=new Uint8Array(r.arrayBuffer);return{bytes:a,mimeType:jf(a)||(n==null?void 0:n.split(";")[0].trim().toLowerCase())||"image/jpeg"}}};function Vf(e,t){return`${Gf}/${e}${e.includes("?")?"&":"?"}access_token=${encodeURIComponent(t)}`}function h7(e){return/^https?:\/\/mmbiz\.(?:qpic|qlogo)\.cn\//i.test(e)}function qc(e){let t=new TextDecoder().decode(e.arrayBuffer),r;try{r=JSON.parse(t)}catch(a){throw new Error(`\u516C\u4F17\u53F7\u63A5\u53E3\u8FD4\u56DE\u4E86\u65E0\u6CD5\u89E3\u6790\u7684\u5185\u5BB9\uFF08HTTP ${e.status}\uFF09`)}let n=Number(r.errcode||0);if(n)throw new Yc(n,String(r.errmsg||""));return r}function f7(e){let t=e.match(/^data:([^;,]+)?((?:;[^;,]*)*?),(.*)$/s);if(!t)throw new Error("\u56FE\u7247\u6570\u636E\u683C\u5F0F\u65E0\u6548");let r=t[3],n=/;base64/i.test(t[2])?atob(r):decodeURIComponent(r),a=Uint8Array.from(n,i=>i.charCodeAt(0));return{bytes:a,mimeType:jf(a)||(t[1]||"image/png").toLowerCase()}}function jf(e){return e[0]===255&&e[1]===216&&e[2]===255?"image/jpeg":e[0]===137&&e[1]===80&&e[2]===78&&e[3]===71?"image/png":e[0]===71&&e[1]===73&&e[2]===70?"image/gif":e[8]===87&&e[9]===69&&e[10]===66&&e[11]===80?"image/webp":null}var m7={"image/jpeg":"jpg","image/png":"png","image/gif":"gif","image/webp":"webp","image/bmp":"bmp"};function g7(e){var l;let t=`----ObsidianPress${Math.random().toString(16).slice(2)}`,r=`image.${(l=m7[e.mimeType])!=null?l:"jpg"}`,n=new TextEncoder,a=n.encode(`--${t}\r
Content-Disposition: form-data; name="media"; filename="${r}"\r
Content-Type: ${e.mimeType}\r
\r
`),i=n.encode(`\r
--${t}--\r
`),o=new Uint8Array(a.byteLength+e.bytes.byteLength+i.byteLength);return o.set(a,0),o.set(e.bytes,a.byteLength),o.set(i,a.byteLength+e.bytes.byteLength),{body:o.buffer,contentType:`multipart/form-data; boundary=${t}`}}function Wc(e,t){return Array.from(e).slice(0,t).join("")}var en=require("obsidian"),Xf=require("url");var x7={A4:"A4",A3:"A3",B5:"B5",Letter:"letter",Legal:"legal"};function b7(e,t,r){let n=!!(t.header&&t.header.trim()),a=!!(t.footer&&t.footer.trim()),i=Dn((r==null?void 0:r.trim())||"\u5BFC\u51FA PDF \u6253\u5370\u9884\u89C8"),o;t.pageSize==="custom"&&t.customWidth&&t.customHeight?o=`${t.customWidth}mm ${t.customHeight}mm`:o=x7[t.pageSize]||"A4";let l=t.margins,s=t.lineColor||"#1e88e5",u=`
    @page {
      size: ${o};
      margin: ${l.top}mm ${l.right}mm ${l.bottom}mm ${l.left}mm;
    }
    html, body {
      background-color: #ffffff !important;
    }
    body {
      max-width: none !important;
      margin: 0 !important;
      padding: 0 !important;
    }
    * {
      -webkit-print-color-adjust: exact !important;
      print-color-adjust: exact !important;
    }
    
    /* \u6253\u5370\u5DE5\u5177\u680F\uFF08\u4EC5\u5C4F\u5E55\u53EF\u89C1\uFF0C\u6253\u5370\u65F6\u81EA\u52A8\u9690\u85CF\uFF09 */
    @media print {
      .no-print {
        display: none !important;
      }
      .print-content h1, .print-content h2, .print-content h3,
      .print-content h4, .print-content h5, .print-content h6 {
        break-after: avoid-page;
        page-break-after: avoid;
        break-inside: avoid;
      }
      .print-content p, .print-content li {
        orphans: 3;
        widows: 3;
      }
      .print-content pre, .print-content code {
        white-space: pre-wrap !important;
        overflow-wrap: anywhere !important;
        word-break: break-word !important;
      }
      .print-content pre {
        overflow: visible !important;
        max-width: 100%;
        break-inside: auto;
        page-break-inside: auto;
      }
      .print-content img {
        max-width: 100%;
        height: auto;
      }
      .print-content img, .print-content figure {
        break-inside: avoid;
        page-break-inside: avoid;
      }
    }
    @media screen {
      .print-toolbar {
        position: sticky;
        top: 0;
        left: 0;
        right: 0;
        z-index: 99999;
        background: #1e88e5;
        color: #ffffff;
        padding: 10px 20px;
        box-shadow: 0 2px 10px rgba(0,0,0,0.15);
        display: flex;
        justify-content: space-between;
        align-items: center;
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "PingFang SC", "Microsoft YaHei", sans-serif;
        font-size: 14px;
      }
      .print-toolbar-tip {
        display: flex;
        align-items: center;
        gap: 8px;
        opacity: 0.95;
      }
      .print-toolbar-btn {
        background: #ffffff;
        color: #1e88e5;
        border: none;
        border-radius: 6px;
        padding: 8px 18px;
        font-size: 14px;
        font-weight: 600;
        cursor: pointer;
        transition: all 0.2s;
        box-shadow: 0 1px 3px rgba(0,0,0,0.12);
      }
      .print-toolbar-btn:hover {
        background: #f0f7ff;
        transform: translateY(-1px);
        box-shadow: 0 2px 6px rgba(0,0,0,0.18);
      }
      .print-toolbar-btn:active {
        transform: translateY(0);
      }
      .print-toolbar-btn:disabled {
        opacity: 0.65;
        cursor: wait;
        transform: none;
      }
    }

    /* \u9875\u7709\u9875\u811A\u6837\u5F0F */
    .print-header { position: fixed; top: 0; left: 0; right: 0; width: 100%; z-index: 1000; }
    .print-footer { position: fixed; bottom: 0; left: 0; right: 0; width: 100%; z-index: 1000; }

    .print-table {
      width: 100%;
      border-collapse: collapse;
      table-layout: fixed;
    }
    .print-header-space {
      height: 40px;
    }
    .print-footer-space {
      height: 35px;
    }
    .print-content {
      width: 100%;
      word-break: break-word;
      overflow-wrap: anywhere;
    }
    .print-table tr, .print-table td {
      break-inside: auto;
      page-break-inside: auto;
    }
  `,p=n?`<div class="print-header" style="text-align:center;font-size:10pt;color:${s};font-family:'Noto Serif SC','Songti SC',SimSun,serif;border-bottom:1px solid ${s};padding:8px 0;background:white;">${Dn(t.header.trim())}</div>`:"",h=a?`<div class="print-footer" style="text-align:center;font-size:10pt;color:${s};font-family:'Noto Serif SC','Songti SC',SimSun,serif;border-top:1px solid ${s};padding:4px 0;background:white;">${Dn(t.footer.trim())}</div>`:"",m="",g=e.match(/<style[^>]*>([\s\S]*?)<\/style>/gi);g&&(m=g.join(`
`));let y=e,S=e.match(/<body[^>]*>([\s\S]*)<\/body>/i);S&&(y=S[1]);let _=n||a?`<table class="print-table">
    <thead>
      <tr>
        <td>
          <div class="print-header-space" style="${n?"height: 45px;":"height: 0;"}"></div>
        </td>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>
          <div class="print-content">
            ${y}
          </div>
        </td>
      </tr>
    </tbody>
    <tfoot>
      <tr>
        <td>
          <div class="print-footer-space" style="${a?"height: 30px;":"height: 0;"}"></div>
        </td>
      </tr>
    </tfoot>
  </table>`:`<div class="print-content" style="padding-top: 10px;">${y}</div>`;return`<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${i}</title>
  ${m}
  <style>${u}</style>
</head>
<body>
  <div class="print-toolbar no-print">
    <div class="print-toolbar-tip">
      <span id="print-status" aria-live="polite">\u6B63\u5728\u51C6\u5907\u56FE\u7247\u548C\u5B57\u4F53\uFF0C\u51C6\u5907\u5B8C\u6210\u540E\u5C06\u81EA\u52A8\u6253\u5F00\u6253\u5370\u7A97\u53E3\u3002</span>
    </div>
    <button id="print-button" class="print-toolbar-btn" type="button" onclick="startPrint()">\u{1F5A8}\uFE0F \u6253\u5370\u4E3A PDF</button>
  </div>

  ${p}
  ${h}

  ${_}

  <script>
    (function () {
      var activePrint = null;
      var autoStarted = false;
      var button = document.getElementById('print-button');
      var status = document.getElementById('print-status');
      var domReady = document.readyState === 'loading'
        ? new Promise(function (resolve) {
            document.addEventListener('DOMContentLoaded', resolve, { once: true });
          })
        : Promise.resolve();

      function setStatus(text) {
        if (status) status.textContent = text;
      }

      function waitForResources() {
        return domReady.then(function () {
          return new Promise(function (resolve) {
            var finished = false;
            var cleanups = [];
            var timeout = setTimeout(function () { finish(true); }, 8000);

            function finish(timedOut) {
              if (finished) return;
              finished = true;
              clearTimeout(timeout);
              cleanups.forEach(function (cleanup) { cleanup(); });
              resolve(timedOut);
            }

            var images = Array.prototype.slice.call(document.images);
            var waits = images.map(function (image) {
              // Loading every image prevents lazy content below the viewport from disappearing in print.
              image.loading = 'eager';
              return new Promise(function (resolveImage) {
                var settled = false;
                function cleanup() {
                  image.removeEventListener('load', complete);
                  image.removeEventListener('error', complete);
                }
                function complete() {
                  if (settled) return;
                  settled = true;
                  cleanup();
                  try {
                    var decoded = typeof image.decode === 'function' ? image.decode() : null;
                    Promise.resolve(decoded).then(resolveImage, resolveImage);
                  } catch (error) {
                    resolveImage();
                  }
                }
                cleanups.push(cleanup);
                image.addEventListener('load', complete);
                image.addEventListener('error', complete);
                if (image.complete) complete();
              });
            });

            if (document.fonts && document.fonts.ready) {
              waits.push(Promise.resolve(document.fonts.ready).catch(function () {}));
            }
            Promise.all(waits).then(function () { finish(false); }, function () { finish(false); });
          });
        });
      }

      function nextFrame() {
        return new Promise(function (resolve) {
          var settled = false;
          var frame;
          var timeout = setTimeout(done, 100);
          function done() {
            if (settled) return;
            settled = true;
            clearTimeout(timeout);
            if (frame !== undefined && typeof cancelAnimationFrame === 'function') cancelAnimationFrame(frame);
            resolve();
          }
          if (typeof requestAnimationFrame === 'function') frame = requestAnimationFrame(done);
        });
      }

      window.startPrint = function () {
        if (activePrint) return activePrint;
        if (button) {
          button.disabled = true;
          button.textContent = '\u51C6\u5907\u6253\u5370\u2026';
        }
        setStatus('\u6B63\u5728\u7B49\u5F85\u56FE\u7247\u548C\u5B57\u4F53\u52A0\u8F7D\u2026');
        activePrint = waitForResources().then(function (timedOut) {
          return nextFrame().then(nextFrame).then(function () {
            setStatus(timedOut
              ? '\u90E8\u5206\u8D44\u6E90\u52A0\u8F7D\u8F83\u6162\u3002\u53EF\u53D6\u6D88\u6253\u5370\uFF0C\u7A0D\u540E\u70B9\u51FB\u53F3\u4FA7\u6309\u94AE\u91CD\u8BD5\u3002'
              : '\u9875\u9762\u5DF2\u51C6\u5907\u5B8C\u6210\u3002\u5173\u95ED\u6253\u5370\u7A97\u53E3\u540E\uFF0C\u53EF\u70B9\u51FB\u53F3\u4FA7\u6309\u94AE\u91CD\u65B0\u6253\u5370\u3002');
            window.print();
          });
        }).catch(function (error) {
          console.error('Failed to print:', error);
          setStatus('\u65E0\u6CD5\u6253\u5F00\u6253\u5370\u7A97\u53E3\uFF0C\u8BF7\u70B9\u51FB\u53F3\u4FA7\u6309\u94AE\u91CD\u8BD5\uFF0C\u6216\u4F7F\u7528\u6D4F\u89C8\u5668\u7684\u6253\u5370\u83DC\u5355\u3002');
        }).then(function () {
          activePrint = null;
          if (button) {
            button.disabled = false;
            button.textContent = '\u{1F5A8}\uFE0F \u6253\u5370\u4E3A PDF';
          }
        });
        return activePrint;
      };

      domReady.then(function () {
        if (autoStarted) return;
        autoStarted = true;
        window.startPrint();
      });
    })();
  <\/script>
</body>
</html>`}async function w7(e){var r;let t;try{let n=require("electron");t=n.shell||((r=n.remote)==null?void 0:r.shell)}catch(n){return console.warn("Failed to load Electron shell:",n),!1}if(t!=null&&t.openPath)try{let n=await t.openPath(e);if(!n)return!0;console.warn("electron.shell.openPath reported error:",n)}catch(n){console.warn("Failed to call electron.shell.openPath:",n)}if(t!=null&&t.openExternal)try{return await t.openExternal((0,Xf.pathToFileURL)(e).href),!0}catch(n){console.warn("Failed to call electron.shell.openExternal:",n)}return!1}async function y7(e,t){try{let r=await e.list(t),n=Date.now(),a=30*60*1e3;for(let i of r.files){let o=i.match(/print_(\d+)\.html$/);if(o&&o[1]){let l=parseInt(o[1],10);if(n-l>a)try{await e.remove(i)}catch(s){}}}}catch(r){}}async function Qf(e,t,r,n){let a=b7(t,r,n),i=".obsidian-press-temp",o=e.vault.adapter;if(!(o instanceof en.FileSystemAdapter)){new en.Notice("\u5F53\u524D\u73AF\u5883\u4E0D\u652F\u6301\u5BFC\u51FA PDF");return}try{await o.exists(i)||await o.mkdir(i),y7(o,i).catch(()=>{});let s=`print_${Date.now()}.html`,u=`${i}/${s}`;await o.write(u,a);let p=`${i}/.gitignore`;try{await o.exists(p)||await o.write(p,`*
`)}catch(g){console.warn("Failed to write the print folder .gitignore",g)}let h=o.getFullPath(u);if(!await w7(h)){new en.Notice(`\u65E0\u6CD5\u8C03\u8D77\u7CFB\u7EDF\u6D4F\u89C8\u5668\u3002\u6253\u5370\u9875\u9762\u5DF2\u4FDD\u5B58\u81F3\uFF1A${h}\uFF0C\u8BF7\u624B\u52A8\u6253\u5F00\u540E\u6253\u5370\u3002`,1e4);return}new en.Notice("\u5DF2\u5728\u6D4F\u89C8\u5668\u4E2D\u6253\u5F00\uFF0C\u8BF7\u4F7F\u7528\u6D4F\u89C8\u5668\u7684\u6253\u5370\u529F\u80FD\u5BFC\u51FA\u4E3A PDF\u3002"),setTimeout(async()=>{try{await o.exists(u)&&await o.remove(u)}catch(g){console.error("Failed to cleanup temp file",g)}},10*60*1e3)}catch(l){console.error("PDF export error:",l),new en.Notice("\u751F\u6210\u6253\u5370\u9875\u9762\u5931\u8D25")}}var T7="https://mp.weixin.qq.com/",E7=async({url:e,method:t,body:r,contentType:n})=>{let a=await(0,gt.requestUrl)({url:e,method:t,body:r,contentType:n,throw:!1});return{status:a.status,arrayBuffer:a.arrayBuffer,headers:a.headers}};function k7(e){let{shell:t}=require("electron");t.openExternal(e)}var Fo=class extends gt.Plugin{constructor(){super(...arguments);this.isExporting=!1}async onload(){await this.loadSettings(),this.registerView(Mn,r=>new Sa(r,this)),this.addRibbonIcon("file-check-2","ObsidianPress \u5BFC\u51FA",()=>{this.activateView()}),this.addCommand({id:"open-obsidian-press",name:"\u6253\u5F00\u5BFC\u51FA\u9762\u677F",callback:()=>{this.activateView()}}),this.addCommand({id:"copy-wechat",name:"\u6839\u636E\u5F53\u524D\u6A21\u7248\u590D\u5236\u5230\u516C\u4F17\u53F7",callback:()=>this.copyToWeChat()}),this.addCommand({id:"publish-wechat-draft",name:"\u53D1\u5E03\u5230\u516C\u4F17\u53F7\u8349\u7A3F\u7BB1",callback:()=>this.exportDocument("wechat-draft")}),this.addCommand({id:"open-wechat-editor",name:"\u590D\u5236\u6392\u7248\u5E76\u6253\u5F00\u516C\u4F17\u53F7\u540E\u53F0",callback:()=>this.exportDocument("wechat-browser")}),this.addCommand({id:"export-pdf",name:"\u6839\u636E\u5F53\u524D\u6A21\u7248\u5BFC\u51FA\u4E3A PDF",callback:()=>this.exportToPdf()})}async copyToWeChat(){await this.exportDocument("wechat")}async exportToPdf(){await this.exportDocument("pdf")}async exportDocument(r){if(this.isExporting)return;let n=zo(this.app);if(!n){new gt.Notice("\u8BF7\u5148\u6253\u5F00\u4E00\u4E2A Markdown \u6587\u6863");return}if(!n.markdown.trim()){new gt.Notice("\u5F53\u524D\u6587\u6863\u4E3A\u7A7A\uFF0C\u8BF7\u6DFB\u52A0\u5185\u5BB9\u540E\u518D\u5BFC\u51FA");return}let a=B0(this.settings),{path:i,basename:o}=n.file;this.isExporting=!0,this.updateExportState();try{let l=new Set,s=await Lo(n.markdown,{app:this.app,sourcePath:i,onAssetWarning:u=>{l.add(u.source)}});if(l.size&&new gt.Notice(`\u6709 ${l.size} \u5F20\u672C\u5730\u56FE\u7247\u672A\u80FD\u8BFB\u53D6\uFF0C\u8BF7\u68C0\u67E5\u9644\u4EF6\u662F\u5426\u5B58\u5728\u3002\u5176\u4F59\u5185\u5BB9\u5C06\u7EE7\u7EED\u5BFC\u51FA\u3002`,8e3),r==="pdf")await Qf(this.app,Ra(s,a.selectedTemplateId),a.pdfSettings,o);else{let u=H0(a.selectedTemplateId),p=u?U0(u):eu();if(r==="wechat-draft"){new gt.Notice("\u6B63\u5728\u4E0A\u4F20\u56FE\u7247\u5E76\u521B\u5EFA\u516C\u4F17\u53F7\u8349\u7A3F\u2026");let m=await new Bo(E7,a.wechatApi).publishDraft({title:o,author:a.wechatApi.author,html:qf(Oa(s),p)});new gt.Notice(`\u5DF2\u53D1\u5E03\u5230\u516C\u4F17\u53F7\u8349\u7A3F\u7BB1\uFF08\u4E0A\u4F20 ${m.uploadedImages} \u5F20\u56FE\u7247\uFF09\uFF0C\u8BF7\u5230\u516C\u4F17\u53F7\u540E\u53F0\u300C\u8349\u7A3F\u7BB1\u300D\u67E5\u770B\u5E76\u7FA4\u53D1`,8e3)}else await Wf(Oa(s),p)?r==="wechat-browser"?(k7(T7),new gt.Notice("\u5DF2\u590D\u5236\u6392\u7248\u5185\u5BB9\uFF0C\u8BF7\u5728\u516C\u4F17\u53F7\u540E\u53F0\u65B0\u5EFA\u56FE\u6587\u540E\u7C98\u8D34\uFF08\u6216\u4F7F\u7528 mp-editor \u63D2\u4EF6\u5BFC\u5165\uFF09",8e3)):new gt.Notice("\u5DF2\u590D\u5236\u6392\u7248\u5185\u5BB9\uFF0C\u8BF7\u5230\u5FAE\u4FE1\u516C\u4F17\u53F7\u7F16\u8F91\u5668\u7C98\u8D34"):new gt.Notice("\u590D\u5236\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5")}}catch(l){console.error("[ObsidianPress] Export failed:",l),new gt.Notice(`\u5BFC\u51FA\u5931\u8D25\uFF1A${l instanceof Error?l.message:String(l)}`)}finally{this.isExporting=!1,this.updateExportState()}}updateExportState(){this.app.workspace.getLeavesOfType(Mn).forEach(r=>{r.view instanceof Sa&&(r.view.exportPanel.updateExportState(),r.view.previewView.updateExportState())})}async loadSettings(){this.settings=B0(await this.loadData())}async saveSettings(){await this.saveData(this.settings)}async activateView(){let{workspace:r}=this.app,n=null,a=r.getLeavesOfType(Mn);if(a.length>0)n=a[0];else{let i=r.getRightLeaf(!1);i&&(n=i,await n.setViewState({type:Mn,active:!0}))}n&&r.revealLeaf(n)}};
