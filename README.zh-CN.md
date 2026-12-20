# NeuraPress（Obsidian 排版与导出插件）

[![GitHub Release](https://img.shields.io/github/v/release/tianyaxiang/obsidian-press?style=flat-square)](https://github.com/tianyaxiang/obsidian-press/releases)
[![CI](https://img.shields.io/github/actions/workflow/status/tianyaxiang/obsidian-press/ci.yml?branch=main&style=flat-square&label=CI)](https://github.com/tianyaxiang/obsidian-press/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg?style=flat-square)](LICENSE)
[![Obsidian](https://img.shields.io/badge/Obsidian-%3E%3D1.4.0-7C3AED?style=flat-square)](https://obsidian.md)
[![Platform](https://img.shields.io/badge/Platform-Desktop-2ea44f?style=flat-square)](#安装方式)

[English Documentation](README.md)

**NeuraPress** 是一款专为 Obsidian 打造的排版与导出开源插件，内置 **50+ 套精选排版模版**，一键将 Markdown 笔记转化为高质量 PDF 或微信公众号文章，并支持直接发布至公众号草稿箱。

---

## 核心特性

- **50+ 精选模版**：涵盖技术、文学、商务、简约等多种风格，支持按名称、描述搜索以及中文分类筛选与键盘选择。
- **微信公众号排版与草稿箱直发**：
  - 一键生成带内联样式的 HTML 复制到剪贴板，列表、标题编号（`STEP 1`、`01`、`1)`、`一`）、代码块换行缩进等高度还原预览效果。
  - 支持配置公众号 AppID / AppSecret 一键发布至官方草稿箱，正文中的本地和外链图片自动上传至微信，首图自动设为封面；也可选择「复制并打开公众号后台」。
- **高质量 PDF 导出**：支持自定义页眉、页脚、边距，等待图片与字体加载完成后调用浏览器打印，还原度高；自动使用笔记标题作为文件名，长代码自动换行。
- **实时排版预览**：侧边栏实时预览，编辑防抖合并更新并保持滚动位置，支持外链跳转浏览器、脚注页内跳转与工具栏一键切换模版或导出。
- **完整图片与公式支持**：支持标准 Markdown 图片、HTML 图片和 `![[附件.png]]`（含 `|320`、`|120x80` 尺寸写法）内嵌导出；行内与块级公式原生 MathML 渲染不重影。
- **跨平台与安全轻量**：纯 TypeScript 原生实现，模版字体全面适配 macOS / Windows / Linux；导出自动过滤脚本与 `javascript:` 链接，PDF 临时目录自带 `.gitignore`，图片缓存自动淘汰（上限 32 MB）。

---

## 安装方式

### 方式一：通过 BRAT 安装（推荐）

1. 在 Obsidian 社区插件市场安装并启用 **[BRAT](https://github.com/TfTHacker/obsidian42-brat)**。
2. 打开 BRAT 设置，点击 **Add Beta plugin**。
3. 输入仓库地址：`tianyaxiang/obsidian-press`，点击 **Add Plugin**。
4. 前往 **设置 → 第三方插件**，启用 **NeuraPress**。

### 方式二：手动安装（GitHub Releases）

1. 前往 [Releases 页面](https://github.com/tianyaxiang/obsidian-press/releases/latest) 下载最新版本的 `main.js`、`manifest.json` 和 `styles.css`。
2. 在你的 Obsidian 笔记库中创建目录：`.obsidian/plugins/neurapress/`，将上述 3 个文件放入其中。
3. 重启 Obsidian（或重新加载插件），在 **设置 → 第三方插件** 中启用 **NeuraPress**。

### 方式三：从源码构建

```bash
git clone https://github.com/tianyaxiang/obsidian-press.git
cd obsidian-press
pnpm install
pnpm build
```

构建完成后，将根目录的 `main.js`、`manifest.json`、`styles.css` 复制到 `.obsidian/plugins/neurapress/` 即可。

---

## 快速上手

1. **打开面板**：点击左侧边栏图标，或通过命令面板（`Ctrl/Cmd + P`）搜索 **打开导出面板**。
2. **选择模版**：在「模版」标签页按分类或关键字筛选并点击任意排版风格。
3. **实时预览**：在「预览」标签页查看当前笔记的实时排版效果，也可直接从预览工具栏一键复制或导出。
4. **执行导出**：
   - **复制到公众号**：在「导出」标签页点击「复制到剪贴板」，直接粘贴到微信公众号后台。
   - **发布到公众号草稿箱**：填写公众号 AppID 与 AppSecret（公众号后台「设置与开发 → 基本配置」），并将本机公网 IP 加入白名单后一键推送草稿（需已认证且具草稿箱接口权限的公众号；正文图片需为 JPG/PNG 且不超过 1 MB，文中至少含一张图片作为封面）。
     > 注意：AppSecret 以明文保存在库的 `.obsidian/plugins/neurapress/data.json` 中，请勿将该文件提交到公开仓库。
   - **导出 PDF**：点击「生成 PDF」，浏览器打开并等待图片与字体就绪后弹出打印窗口，选择「另存为 PDF」即可。

也可以直接通过命令面板执行「根据当前模版复制到公众号」「发布到公众号草稿箱」「复制排版并打开公众号后台」「根据当前模版导出为 PDF」，无需提前打开侧栏。

> 说明：普通 `[[笔记链接]]` 与 `![[笔记嵌入]]` 当前保留为纯文本；微信公众号编辑器对数学公式与外链图片的支持取决于平台策略，粘贴后请以公众号预览为准。

---

## 本地开发

需要 Node.js `>= 22.1`（运行测试）与 `pnpm`：

```bash
pnpm install
pnpm dev         # 监听文件变化并开发构建
pnpm test        # 运行自动回归测试（含跨平台路径、CRLF、公众号 DOM 与导出测试）
pnpm build       # TypeScript 类型检查与生产构建
pnpm build:zip   # 打包可安装压缩包至 releases/（纯 Node 实现，跨平台通用）
pnpm run version # 修改 package.json 版本后同步 manifest.json 与 versions.json
```

公众号真实 DOM 测试会自动查找本机的 Chrome 或 Edge，也可通过环境变量 `OBSIDIAN_PRESS_BROWSER` 指定浏览器路径。

## 参与贡献

欢迎通过 [Issues](https://github.com/tianyaxiang/obsidian-press/issues) 反馈 Bug 或提出模版与功能建议，也欢迎提交 Pull Request：

1. Fork 本仓库并创建特性分支（`git checkout -b feat/your-feature`）。
2. 提交前请确保 `pnpm test` 与 `pnpm build` 全部通过，且兼容 Windows / macOS / Linux。
3. 发起 Pull Request 并简述变更原因与测试情况。

## 开源协议

本项目基于 [MIT License](LICENSE) 开源。

---

Made with ❤️ by [NeuraPress](https://neurapress.com)
