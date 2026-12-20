# ObsidianPress 验证记录

## 未发布版本（2026-10-27）

在 macOS、Node.js 22.22、pnpm 9.14 环境执行 `pnpm test` 和 `pnpm build`：82 项通过，0 失败，0 跳过；TypeScript 检查通过；生产包 `main.js` 从 1,619,904 字节降至约 979 KB（esbuild `minify`）。

| 范围 | 验证内容 |
| --- | --- |
| Windows 规则 | `test-templates.mjs` 检查全部模版字体栈都含有 Windows 字体，并检查每个 `counter()` 都有对应的 `counter-increment`；`test-release.mjs` 检查 scripts 不含 POSIX 专用写法、`node` 调用的脚本文件真实存在，并在临时目录实际运行打包和版本同步脚本 |
| 换行 | CRLF 笔记（含 frontmatter、代码、表格、公式）的渲染结果去掉 `\r` 后与 LF 完全一致 |
| 公式 | 预览页只显示原生 MathML，KaTeX HTML 分支隐藏；块级公式为块元素。已用 Chrome 截图确认修复前的重复和错位问题，以及修复后的效果 |
| 公众号复制 | 真实 Chromium DOM：带前后缀和样式的计数器、`decimal-leading-zero`、嵌套列表与 `start=`、CSS 转义、`content: none`、同一伪元素的多条规则合并、`justify-content` 不再被误删、代码块 `white-space: pre`。新用例在旧实现上失败 |
| 预览 | 未变化时跳过渲染、进行中请求去重、仅首次显示遮罩、同模版原地更新与滚动保持、vault 事件过滤、链接拦截。另在 Chrome 中用 Obsidian DOM shim 运行真实 `PreviewView`：原地更新保持 `scrollTop`、外链不导致 iframe 跳转、脚注在预览内滚动、切换模版整页重写、非 macOS 注入细滚动条 |
| 安全 | 渲染时移除 `script`、`meta`、`base`、`on*` 属性、`srcdoc` 和 `javascript:` URL，保留 `iframe`、`details`、`style`、`data-*` |
| 生产包 | 在 Chrome 中用模拟的 Obsidian API 加载压缩后的 `main.js`：`onload` 注册视图和命令，公众号复制和 PDF 导出（Windows 路径、`.gitignore`、页眉、公式样式）端到端完成 |

尚未在 Windows 实机验证：Obsidian 内的预览与细滚动条、Windows 字体的实际渲染效果、`pnpm build:zip` 在 cmd/PowerShell 下的运行。公众号编辑器对 `white-space: pre` 代码块和 MathML 公式的粘贴效果也未在微信后台验收，代码块处理与 NeuraPress 网页版编辑器一致。

## 1.0.2

### 自动回归

在插件目录使用 Node.js 22.1+ 和 pnpm：

```bash
pnpm test
pnpm build:zip
```

`scripts/run-tests.mjs` 自动发现测试文件，通过参数列表启动 Node 测试进程，避免依赖 shell 通配符在 Windows 上的展开行为。

2026-10-21 在本机执行结果：59 项通过，0 失败，0 跳过；TypeScript 检查及 `pnpm build:zip` 通过。`obsidian-press-v1.0.2.zip` 的三个文件已逐字节比对构建目录和版本目录，manifest 版本为 `1.0.2`。

| 范围 | 验证内容 |
| --- | --- |
| Markdown 与附件 | 真实 unified → template 链路；相对路径、中文空格、URL 保留字符、wiki 图片尺寸、代码示例、缓存更新与 vault 隔离、缺图重试、YAML frontmatter |
| PDF | 从实际 `exportPdf` 入口模拟 Windows 系统 shell；盘符与 UNC 路径；失败保留文件；生成的打印脚本在受控 VM 中等待图片、解码、字体、双帧布局；超时与重复点击；标题和页眉页脚文本转义 |
| 设置 | 缺失/损坏/旧版嵌套配置、默认对象隔离、模板 ID、页面尺寸、有限数字、颜色与幂等性 |
| 操作与预览 | 未打开侧栏时命令导出；当前编辑器/最近编辑器选择；导出内容与设置快照；重复触发与失败恢复；预览异步乱序、250ms 合并刷新、关闭清理、同笔记滚动位置保留 |
| 公众号复制 | 真实 Chromium DOM 中应用根样式和完整选择器；模拟 Clipboard API 的成功与拒绝；fallback 的布尔结果、节点清理、反向选区恢复、预处理仅执行一次 |

公众号 DOM 测试自动寻找本地 Chrome/Edge。也可以使用 `OBSIDIAN_PRESS_BROWSER` 指定 Chromium 可执行文件路径；没有浏览器时，这 6 项测试会明确显示 skipped。

### 浏览器与布局检查

- 模板页在 280px 和 400px 的实际容器宽度下验证搜索焦点、名称/描述匹配、分类中文、空态清除、原生按钮和横向溢出；分别展示单列与双列布局。
- PDF 使用真实 Markdown 渲染器、模拟 vault 附件读取、实际模板和打印 HTML 生成函数，交给本机 Chrome/Edge 检查正文、中文、内嵌图片及分页。
- 浏览器检查使用独立临时 profile，不使用用户的浏览器数据，结束后清理临时文件。

本次 Chrome、Edge 分别生成无页眉页脚和有页眉页脚的四份 PDF，每份 10 页，逐页无空白，均包含 3 幅内嵌 PNG。20 节正文、5 组表格、4 组代码与长单词的 60 个标记及 40 段中文全部保留；文档标题正确，有页眉页脚的两份 PDF 每页均包含对应文本。首页、第 5 页、末页完成视觉抽查，无缺图或横向截断。

已知轻微限制：部分模板以 `inline-block` 呈现二级标题，浏览器仍可能将它留在页尾；现有打印分页规则可以改善排版，但不能保证所有模板完全避免孤标题。

### 环境边界

当前执行环境为 macOS。Windows 文件路径与 Electron 打开成功/失败分支已通过模拟回归覆盖；Windows 实机的 Obsidian → 默认浏览器 → 打印对话框仍需在对应系统验收。布局使用 Obsidian DOM shim 验证，未覆盖所有第三方主题。公众号测试验证剪贴板 HTML 与异常处理，没有替代微信公众号服务端粘贴、图片上传验收。
