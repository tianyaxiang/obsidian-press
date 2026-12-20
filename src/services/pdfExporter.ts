import { App, Notice, FileSystemAdapter } from 'obsidian';
import { pathToFileURL } from 'url';
import type { PdfSettings } from '../types';
import { escapeHtml } from './htmlUtils';

const PAGE_SIZES: Record<string, string> = {
  A4: 'A4',
  A3: 'A3',
  B5: 'B5',
  Letter: 'letter',
  Legal: 'legal',
};

export function buildPrintHtml(styledHtml: string, settings: PdfSettings, title?: string): string {
  const hasHeader = !!(settings.header && settings.header.trim());
  const hasFooter = !!(settings.footer && settings.footer.trim());
  const documentTitle = escapeHtml(title?.trim() || '导出 PDF 打印预览');

  let pageSize: string;
  if (settings.pageSize === 'custom' && settings.customWidth && settings.customHeight) {
    pageSize = `${settings.customWidth}mm ${settings.customHeight}mm`;
  } else {
    pageSize = PAGE_SIZES[settings.pageSize] || 'A4';
  }

  const margins = settings.margins;
  const lineColor = settings.lineColor || '#1e88e5';

  const printCSS = `
    @page {
      size: ${pageSize};
      margin: ${margins.top}mm ${margins.right}mm ${margins.bottom}mm ${margins.left}mm;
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
    
    /* 打印工具栏（仅屏幕可见，打印时自动隐藏） */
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

    /* 页眉页脚样式 */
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
  `;

  // Header HTML (Fixed)
  const headerHtml = hasHeader
    ? `<div class="print-header" style="text-align:center;font-size:10pt;color:${lineColor};font-family:'Noto Serif SC','Songti SC',SimSun,serif;border-bottom:1px solid ${lineColor};padding:8px 0;background:white;">${escapeHtml(settings.header.trim())}</div>`
    : '';

  // Footer HTML (Fixed)
  const footerHtml = hasFooter
    ? `<div class="print-footer" style="text-align:center;font-size:10pt;color:${lineColor};font-family:'Noto Serif SC','Songti SC',SimSun,serif;border-top:1px solid ${lineColor};padding:4px 0;background:white;">${escapeHtml(settings.footer.trim())}</div>`
    : '';

  // Extract existing styles and body
  let headStyles = '';
  const styleMatches = styledHtml.match(/<style[^>]*>([\s\S]*?)<\/style>/gi);
  if (styleMatches) {
    headStyles = styleMatches.join('\n');
  }

  let bodyContent = styledHtml;
  const bodyMatch = styledHtml.match(/<body[^>]*>([\s\S]*)<\/body>/i);
  if (bodyMatch) {
    bodyContent = bodyMatch[1];
  }

  // 区分是否有页眉页脚：无页眉页脚时无需使用 table，避免 Chromium 表格跨页打印塌陷
  const mainContentHtml = (hasHeader || hasFooter)
    ? `<table class="print-table">
    <thead>
      <tr>
        <td>
          <div class="print-header-space" style="${hasHeader ? 'height: 45px;' : 'height: 0;'}"></div>
        </td>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>
          <div class="print-content">
            ${bodyContent}
          </div>
        </td>
      </tr>
    </tbody>
    <tfoot>
      <tr>
        <td>
          <div class="print-footer-space" style="${hasFooter ? 'height: 30px;' : 'height: 0;'}"></div>
        </td>
      </tr>
    </tfoot>
  </table>`
    : `<div class="print-content" style="padding-top: 10px;">${bodyContent}</div>`;

  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${documentTitle}</title>
  ${headStyles}
  <style>${printCSS}</style>
</head>
<body>
  <div class="print-toolbar no-print">
    <div class="print-toolbar-tip">
      <span id="print-status" aria-live="polite">正在准备图片和字体，准备完成后将自动打开打印窗口。</span>
    </div>
    <button id="print-button" class="print-toolbar-btn" type="button" onclick="startPrint()">🖨️ 打印为 PDF</button>
  </div>

  ${headerHtml}
  ${footerHtml}

  ${mainContentHtml}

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
          button.textContent = '准备打印…';
        }
        setStatus('正在等待图片和字体加载…');
        activePrint = waitForResources().then(function (timedOut) {
          return nextFrame().then(nextFrame).then(function () {
            setStatus(timedOut
              ? '部分资源加载较慢。可取消打印，稍后点击右侧按钮重试。'
              : '页面已准备完成。关闭打印窗口后，可点击右侧按钮重新打印。');
            window.print();
          });
        }).catch(function (error) {
          console.error('Failed to print:', error);
          setStatus('无法打开打印窗口，请点击右侧按钮重试，或使用浏览器的打印菜单。');
        }).then(function () {
          activePrint = null;
          if (button) {
            button.disabled = false;
            button.textContent = '🖨️ 打印为 PDF';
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
  </script>
</body>
</html>`;
}

/**
 * 跨平台安全地在系统默认浏览器中打开本地 HTML 文件
 */
async function openInDefaultBrowser(fullPath: string): Promise<boolean> {
  let shell: {
    openPath?: (path: string) => Promise<string>;
    openExternal?: (url: string) => Promise<void>;
  } | undefined;

  try {
    // eslint-disable-next-line @typescript-eslint/no-var-requires -- Electron shell is loaded dynamically on desktop at runtime.
    const electron = require('electron');
    shell = electron.shell || electron.remote?.shell;
  } catch (e) {
    console.warn('Failed to load Electron shell:', e);
    return false;
  }

  // 通过系统 shell 打开文件；Obsidian renderer 的 window.open(file://...) 可能只留下空白页。
  if (shell?.openPath) {
    try {
      const errMsg = await shell.openPath(fullPath);
      if (!errMsg) {
        return true;
      }
      console.warn('electron.shell.openPath reported error:', errMsg);
    } catch (e) {
      console.warn('Failed to call electron.shell.openPath:', e);
    }
  }

  if (shell?.openExternal) {
    try {
      // Node 按当前平台处理盘符、UNC 和 URL 保留字符，避免 #、% 等截断本地路径。
      await shell.openExternal(pathToFileURL(fullPath).href);
      return true;
    } catch (e) {
      console.warn('Failed to call electron.shell.openExternal:', e);
    }
  }

  return false;
}

/**
 * 清理过期的历史打印临时文件（超过 30 分钟的文件）
 */
async function cleanOldTempFiles(adapter: FileSystemAdapter, tempDir: string): Promise<void> {
  try {
    const list = await adapter.list(tempDir);
    const now = Date.now();
    const maxAge = 30 * 60 * 1000; // 30 分钟

    for (const file of list.files) {
      const match = file.match(/print_(\d+)\.html$/);
      if (match && match[1]) {
        const timestamp = parseInt(match[1], 10);
        if (now - timestamp > maxAge) {
          try {
            await adapter.remove(file);
          } catch (e) {
            // 忽略正在被占用的文件
          }
        }
      }
    }
  } catch (e) {
    // 忽略目录扫描错误
  }
}

export async function exportPdf(app: App, styledHtml: string, settings: PdfSettings, title?: string): Promise<void> {
  const printHtml = buildPrintHtml(styledHtml, settings, title);
  
  const tempDir = '.obsidian-press-temp';
  const adapter = app.vault.adapter;
  
  if (!(adapter instanceof FileSystemAdapter)) {
    new Notice('当前环境不支持导出 PDF');
    return;
  }
  
  try {
    const exists = await adapter.exists(tempDir);
    if (!exists) {
      await adapter.mkdir(tempDir);
    }
    
    // 清理历史过期文件，避免无限累积
    cleanOldTempFiles(adapter, tempDir).catch(() => {});
    
    // Using a timestamp token to prevent collision
    const fileName = `print_${Date.now()}.html`;
    const filePath = `${tempDir}/${fileName}`;
    
    await adapter.write(filePath, printHtml);

    // Keep print pages out of Git-backed vaults: the folder ignores itself, including this file.
    const ignoreFile = `${tempDir}/.gitignore`;
    try {
      if (!(await adapter.exists(ignoreFile))) await adapter.write(ignoreFile, '*\n');
    } catch (e) {
      console.warn('Failed to write the print folder .gitignore', e);
    }
    
    const fullPath = adapter.getFullPath(filePath);
    
    // 跨平台安全打开系统默认浏览器
    const opened = await openInDefaultBrowser(fullPath);
    if (!opened) {
      new Notice(`无法调起系统浏览器。打印页面已保存至：${fullPath}，请手动打开后打印。`, 10000);
      return;
    }
    new Notice('已在浏览器中打开，请使用浏览器的打印功能导出为 PDF。');
    
    // 延长保留时间至 10 分钟，避免用户在打印或调试时文件被瞬间清理导致空白或 404
    setTimeout(async () => {
      try {
        if (await adapter.exists(filePath)) {
          await adapter.remove(filePath);
        }
      } catch (e) {
        console.error('Failed to cleanup temp file', e);
      }
    }, 10 * 60 * 1000);
  } catch (err) {
    console.error('PDF export error:', err);
    new Notice('生成打印页面失败');
  }
}

