import { WECHAT_BASE_CSS } from './base';
import type { WeChatTemplateDefinition } from './types';

export const techBlueprintTemplate: WeChatTemplateDefinition = {
  id: 'wechat-tech-blueprint',
  name: '技术蓝图',
  description: '工程师风格技术模板，蓝灰色调搭配清晰的信息层级，适合技术教程、架构分析与开源项目介绍',
  category: 'tech',
  css: WECHAT_BASE_CSS + `
/* 技术蓝图模板 - Tech Blueprint Template */
.wechat-article {
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
  background: #f8fafc;
  padding: 40px 36px;
  max-width: 677px;
  margin: 0 auto;
  color: #334155;
  position: relative;
}

/* 顶部渐变装饰条 */
.wechat-article::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: linear-gradient(90deg, #3b82f6 0%, #06b6d4 50%, #8b5cf6 100%);
}

/* 段落 */
.wechat-article p {
  font-size: 15.5px;
  line-height: 1.85;
  margin: 16px 0;
  color: #374151;
  text-align: justify;
  letter-spacing: 0.1px;
}

/* 一级标题 - 项目名/主题 */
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

/* 二级标题 - 章节 */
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

/* 三级标题 */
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

/* 四级标题 */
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

/* 强调 */
.wechat-article strong {
  font-weight: 600;
  color: #0f172a;
}

.wechat-article em {
  font-style: italic;
  color: #475569;
}

/* 引用 - 提示框风格 */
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
  content: '💡';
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

/* 列表 */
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

/* 链接 */
.wechat-article a {
  color: #2563eb;
  text-decoration: none;
  border-bottom: 1px solid rgba(37, 99, 235, 0.3);
  font-weight: 500;
}

/* 行内代码 - 技术标签风格 */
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

/* 代码块 */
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

/* 表格 - 数据面板风格 */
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

/* 图片 */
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

/* 分隔线 */
.wechat-article hr {
  border: none;
  height: 1px;
  background: linear-gradient(90deg, transparent, #cbd5e1, transparent);
  margin: 32px 0;
}

/* 高亮 */
.wechat-article .highlight {
  background: linear-gradient(180deg, transparent 60%, rgba(59, 130, 246, 0.15) 60%);
}

/* 响应式 */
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
`,
  variables: [
    {
      name: 'primaryColor',
      type: 'color',
      defaultValue: '#3b82f6',
      description: '主色调（蓝色）'
    },
    {
      name: 'accentColor',
      type: 'color',
      defaultValue: '#06b6d4',
      description: '辅助色（青色）'
    },
    {
      name: 'textColor',
      type: 'color',
      defaultValue: '#374151',
      description: '正文颜色'
    },
    {
      name: 'backgroundColor',
      type: 'color',
      defaultValue: '#f8fafc',
      description: '背景颜色'
    }
  ],
  defaultStyleSettings: {
    themeColor: '#3b82f6',
    fontSize: 15,
    lineHeight: 1.85,
    textAlign: 'justify'
  }
};
