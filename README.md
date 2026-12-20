# NeuraPress

[![GitHub Release](https://img.shields.io/github/v/release/tianyaxiang/obsidian-press?style=flat-square)](https://github.com/tianyaxiang/obsidian-press/releases)
[![CI](https://img.shields.io/github/actions/workflow/status/tianyaxiang/obsidian-press/ci.yml?branch=main&style=flat-square&label=CI)](https://github.com/tianyaxiang/obsidian-press/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg?style=flat-square)](LICENSE)
[![Obsidian](https://img.shields.io/badge/Obsidian-%3E%3D1.4.0-7C3AED?style=flat-square)](https://obsidian.md)
[![Platform](https://img.shields.io/badge/Platform-Desktop-2ea44f?style=flat-square)](#installation)

[简体中文文档](README.zh-CN.md)

**NeuraPress** is an open-source typography and publishing plugin for Obsidian featuring **50+ designer templates**. Export Markdown notes into styled PDFs or WeChat Official Account articles with one click, including direct publishing to your WeChat draft box.

---

## Key Features

- **50+ Designer Templates**: Covers technical, literary, business, minimalist, and editorial styles with keyword search, category filtering, and keyboard selection.
- **WeChat Official Account Publishing**:
  - One-click copy as inline-styled HTML that faithfully preserves lists, heading numbers (`STEP 1`, `01`, `1)`), and code block wrapping/indentation in the WeChat editor.
  - Direct draft publishing via WeChat AppID / AppSecret: local and external images are automatically uploaded to WeChat and the first image is set as the cover.
- **High-Fidelity PDF Export**: Customizable headers, footers, and margins; waits for images and web fonts before triggering browser print, automatically uses the note title as filename, and wraps long code lines cleanly.
- **Live Preview Sidebar**: Real-time debounced preview that preserves scroll position, supports external links and footnote jumps, and offers quick template switching and export controls.
- **Full Image & Math Support**: Supports standard Markdown images, HTML images, and Obsidian embeds `![[attachment.png]]` (including `|320` and `|120x80` sizing), plus native MathML rendering for inline and block equations.
- **Cross-Platform & Safe**: Pure TypeScript implementation with font stacks tailored for macOS, Windows, and Linux; strips scripts and `javascript:` URLs on export, adds `.gitignore` to temporary PDF folders, and caps image cache size at 32 MB.

---

## Installation

### Option 1: Install via BRAT (Recommended)

1. Install and enable **[BRAT](https://github.com/TfTHacker/obsidian42-brat)** from Obsidian Community Plugins.
2. Open BRAT settings and click **Add Beta plugin**.
3. Enter `tianyaxiang/obsidian-press` and click **Add Plugin**.
4. Go to **Settings → Community plugins** and enable **NeuraPress**.

### Option 2: Manual Installation (GitHub Releases)

1. Download `main.js`, `manifest.json`, and `styles.css` from the [latest release](https://github.com/tianyaxiang/obsidian-press/releases/latest).
2. Copy them into `<your-vault>/.obsidian/plugins/neurapress/`.
3. Reload Obsidian and enable **NeuraPress** in **Settings → Community plugins**.

### Option 3: Build from Source

```bash
git clone https://github.com/tianyaxiang/obsidian-press.git
cd obsidian-press
pnpm install
pnpm build
```

Copy the generated `main.js`, `manifest.json`, and `styles.css` into `.obsidian/plugins/neurapress/`.

---

## Quick Start

1. **Open Panel**: Click the sidebar ribbon icon or open the Command Palette (`Ctrl/Cmd + P`) and run the export panel command.
2. **Choose a Template**: Filter or search templates in the **Templates** tab and click any style to apply it.
3. **Preview**: Inspect the live styled output in the **Preview** tab or trigger quick export actions from the preview toolbar.
4. **Export**:
   - **Copy for WeChat**: Click **Copy to Clipboard** in the **Export** tab and paste directly into the WeChat Official Account editor.
   - **Publish to WeChat Drafts**: Enter your WeChat AppID and AppSecret (with your public IP whitelisted in WeChat settings) to push drafts directly. Note that AppSecret is stored in `.obsidian/plugins/neurapress/data.json`—do not commit this file to public repositories.
   - **Export PDF**: Click **Generate PDF**, wait for images and fonts to load, and save as PDF from the print dialog.

---

## Development

Requires Node.js `>= 22.1` (for tests) and `pnpm`:

```bash
pnpm install
pnpm dev         # watch mode development build
pnpm test        # run automated regression tests
pnpm build       # TypeScript type-check and production bundle
pnpm build:zip   # package release zip into releases/
```

## Contributing

Bug reports, template ideas, and pull requests are welcome via [GitHub Issues](https://github.com/tianyaxiang/obsidian-press/issues). Before opening a PR, please ensure `pnpm test` and `pnpm build` pass.

## License

Released under the [MIT License](LICENSE).
