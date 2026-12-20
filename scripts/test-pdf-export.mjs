import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { dirname, posix, resolve, win32 } from 'node:path';
import test from 'node:test';
import { fileURLToPath, pathToFileURL } from 'node:url';
import vm from 'node:vm';
import { buildSync } from 'esbuild';

const projectDir = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(import.meta.url);
const { outputFiles } = buildSync({
  entryPoints: [resolve(projectDir, 'src/services/pdfExporter.ts')],
  bundle: true,
  platform: 'node',
  format: 'cjs',
  external: ['obsidian', 'electron'],
  write: false,
});
const exporterCode = outputFiles[0].text;
const settings = {
  pageSize: 'A4',
  header: '',
  footer: '',
  lineColor: '#1e88e5',
  margins: { top: 10, right: 15, bottom: 10, left: 15 },
};
const styledHtml = `<!DOCTYPE html><html>
<head><style>h1 { color: blue; }</style></head>
<body><h1>Windows PDF 导出回归</h1><p>正文必须可见。</p></body></html>`;

function createExportHarness({ root = String.raw`C:\Users\Alice\知识 #1 100%`, windows = true, electron = {} } = {}) {
  const notices = [];
  const windowCalls = [];
  const files = new Map();
  const timers = [];
  class FileSystemAdapter {
    async exists(path) { return files.has(path); }
    async mkdir() {}
    async list() { return { files: [] }; }
    async write(path, content) { files.set(path, content); }
    async remove(path) { files.delete(path); }
    getFullPath(path) { return windows ? win32.join(root, path) : posix.join(root, path); }
  }
  const adapter = new FileSystemAdapter();
  const module = { exports: {} };
  vm.runInNewContext(exporterCode, {
    module,
    exports: module.exports,
    require(name) {
      if (name === 'obsidian') {
        return { FileSystemAdapter, Notice: class { constructor(message) { notices.push(message); } } };
      }
      if (name === 'electron') {
        if (electron instanceof Error) throw electron;
        return electron;
      }
      // Exercise Windows' native file URL conversion while running on macOS/Linux.
      if (name === 'url' || name === 'node:url') {
        return { pathToFileURL: (path) => pathToFileURL(path, { windows }) };
      }
      return require(name);
    },
    window: { open(...args) { windowCalls.push(args); return {}; } },
    console: { warn() {}, error() {} },
    setTimeout(callback, delay) { timers.push({ callback, delay }); },
  });
  return {
    notices, windowCalls, files, timers,
    fullPath: () => adapter.getFullPath([...files.keys()][0]),
    printPages: () => [...files.keys()].filter(path => path.endsWith('.html')),
    buildPrintHtml: module.exports.buildPrintHtml,
    export: (title) => module.exports.exportPdf({ vault: { adapter } }, styledHtml, settings, title),
  };
}

test('opens the exact Windows file when the vault path contains Chinese, spaces, # and %', async () => {
  const openedUrls = [];
  const harness = createExportHarness({ electron: { shell: {
    openPath: async () => 'No file association',
    openExternal: async (url) => { openedUrls.push(url); },
  } } });
  await harness.export();

  assert.equal(openedUrls.length, 1);
  assert.equal(fileURLToPath(openedUrls[0], { windows: true }), harness.fullPath());
  assert.equal(new URL(openedUrls[0]).hash, '');
  assert.equal(new URL(openedUrls[0]).search, '');
  const html = [...harness.files.values()][0];
  assert.match(html, /print-toolbar-btn/);
  assert.match(html, /Windows PDF 导出回归/);
});

test('reports an unavailable system shell without opening an empty renderer window', async () => {
  const harness = createExportHarness();
  await harness.export();

  assert.equal(harness.windowCalls.length, 0);
  assert.equal(harness.notices.some((message) => message.startsWith('已在浏览器中打开')), false);
  assert.equal(harness.notices.length, 1);
  assert.match(harness.notices[0], /无法/);
  assert.ok(harness.notices[0].includes(harness.fullPath()));
  assert.equal(harness.printPages().length, 1, 'keep the saved page for manual opening');
  assert.equal(harness.timers.length, 0, 'do not delete the page while the user is opening it manually');
});

test('does not report success when both system shell methods reject the file', async () => {
  const harness = createExportHarness({ electron: { shell: {
    openPath: async () => 'Cannot open this file',
    openExternal: async () => { throw new Error('Shell rejected file navigation'); },
  } } });
  await harness.export();

  assert.equal(harness.windowCalls.length, 0);
  assert.equal(harness.notices.some((message) => message.startsWith('已在浏览器中打开')), false);
});

test('opens the saved Windows file directly when the native file handler is available', async () => {
  const paths = [];
  const harness = createExportHarness({ electron: { shell: {
    openPath: async (path) => { paths.push(path); return ''; },
    openExternal: async () => assert.fail('the file is already open'),
  } } });
  await harness.export();

  assert.deepEqual(paths, [harness.fullPath()]);
  assert.match(harness.notices[0], /^已在浏览器中打开/);
  assert.equal(harness.windowCalls.length, 0);
  assert.equal(harness.timers[0].delay, 10 * 60 * 1000);
});

test('falls back to an encoded file URL when the native file handler throws', async () => {
  const openedUrls = [];
  const harness = createExportHarness({ electron: { shell: {
    openPath: async () => { throw new Error('File handler failed'); },
    openExternal: async (url) => { openedUrls.push(url); },
  } } });
  await harness.export();

  assert.equal(openedUrls.length, 1);
  assert.equal(fileURLToPath(openedUrls[0], { windows: true }), harness.fullPath());
  assert.match(harness.notices[0], /^已在浏览器中打开/);
});

test('preserves the server and shared path for a Windows UNC vault', async () => {
  const openedUrls = [];
  const harness = createExportHarness({
    root: String.raw`\\server\团队共享\知识 #1`,
    electron: { shell: { openExternal: async (url) => { openedUrls.push(url); } } },
  });
  await harness.export();

  assert.equal(openedUrls.length, 1);
  assert.equal(new URL(openedUrls[0]).hostname, 'server');
  assert.equal(fileURLToPath(openedUrls[0], { windows: true }), harness.fullPath());
});

test('preserves URL delimiters in a macOS/Linux vault path', async () => {
  const openedUrls = [];
  const harness = createExportHarness({
    root: '/Users/alice/知识 #1 ?draft 100%',
    windows: false,
    electron: { shell: { openExternal: async (url) => { openedUrls.push(url); } } },
  });
  await harness.export();

  assert.equal(openedUrls.length, 1);
  assert.equal(fileURLToPath(openedUrls[0], { windows: false }), harness.fullPath());
  assert.equal(new URL(openedUrls[0]).hash, '');
  assert.equal(new URL(openedUrls[0]).search, '');
});

test('uses the remote shell on Electron versions that expose it there', async () => {
  const paths = [];
  const harness = createExportHarness({ electron: { remote: { shell: {
    openPath: async (path) => { paths.push(path); return ''; },
  } } } });
  await harness.export();

  assert.deepEqual(paths, [harness.fullPath()]);
  assert.match(harness.notices[0], /^已在浏览器中打开/);
  assert.equal(harness.windowCalls.length, 0);
});

test('keeps a manually accessible print page when Electron cannot be loaded', async () => {
  const harness = createExportHarness({ electron: new Error('Electron is unavailable') });
  await harness.export();

  assert.equal(harness.windowCalls.length, 0);
  assert.equal(harness.notices.length, 1);
  assert.ok(harness.notices[0].includes(harness.fullPath()));
  assert.equal(harness.printPages().length, 1);
  assert.equal(harness.timers.length, 0);
});

test('keeps print pages out of Git-backed vaults without blocking the export', async () => {
  const harness = createExportHarness({ electron: { shell: { openPath: async () => '' } } });
  await harness.export();
  await harness.export();
  assert.equal(harness.files.get('.obsidian-press-temp/.gitignore'), '*\n');
  assert.ok(harness.printPages().length >= 1);
  assert.match(harness.notices.at(-1), /^已在浏览器中打开/);
});

test('uses an escaped note title as the PDF document title and treats headers and footers as text', async () => {
  const harness = createExportHarness();
  const html = harness.buildPrintHtml(styledHtml, {
    ...settings,
    header: '<img src=x onerror="alert(1)"> & 标题',
    footer: "</div><script>alert('footer')</script>",
  }, ' 学习 <script> & "笔记" ');
  assert.match(html, /<title>学习 &lt;script&gt; &amp; &quot;笔记&quot;<\/title>/);
  assert.ok(html.includes('&lt;img src=x onerror=&quot;alert(1)&quot;&gt; &amp; 标题'));
  assert.ok(html.includes('&lt;/div&gt;&lt;script&gt;alert(&#39;footer&#39;)&lt;/script&gt;'));
  assert.equal((html.match(/<script>/g) || []).length, 1, 'only the generated printing script should execute');
  assert.equal((html.match(/font-family:'Noto Serif SC','Songti SC',SimSun,serif/g) || []).length, 2, 'Windows has no Noto Serif SC by default');

  await harness.export('当前笔记');
  assert.match([...harness.files.values()][0], /<title>当前笔记<\/title>/);
  assert.match(harness.buildPrintHtml(styledHtml, settings, '  '), /<title>导出 PDF 打印预览<\/title>/);
});

test('keeps content and template styles while adding conservative wrapping and pagination rules', () => {
  const html = createExportHarness().buildPrintHtml(styledHtml, settings);
  assert.match(html, /h1 \{ color: blue; \}/);
  assert.match(html, /<h1>Windows PDF 导出回归<\/h1>/);
  assert.match(html, /white-space: pre-wrap !important/);
  assert.match(html, /overflow-wrap: anywhere/);
  assert.match(html, /break-after: avoid-page/);
  assert.match(html, /page-break-inside: avoid/);
  assert.doesNotMatch(html, /<table class="print-table">/, 'avoid a page-spanning table when no header or footer is needed');
});

function deferred() {
  let resolve;
  let reject;
  const promise = new Promise((resolvePromise, rejectPromise) => {
    resolve = resolvePromise;
    reject = rejectPromise;
  });
  return { promise, resolve, reject };
}

function createImage({ complete = false, decode = () => Promise.resolve() } = {}) {
  const listeners = new Map();
  return {
    complete,
    loading: 'lazy',
    decodeCalls: 0,
    decode() { this.decodeCalls += 1; return decode(); },
    addEventListener(event, callback) {
      if (!listeners.has(event)) listeners.set(event, new Set());
      listeners.get(event).add(callback);
    },
    removeEventListener(event, callback) { listeners.get(event)?.delete(callback); },
    dispatch(event) {
      this.complete = true;
      for (const callback of [...(listeners.get(event) || [])]) callback();
    },
    listenerCount() { return [...listeners.values()].reduce((sum, callbacks) => sum + callbacks.size, 0); },
  };
}

async function flushMicrotasks() {
  // Cross-context promises may need more than one host microtask to settle.
  await new Promise(setImmediate);
}

function createPrintHarness({ images = [], fonts = Promise.resolve(), printError = null, animationFrames = true } = {}) {
  const html = createExportHarness().buildPrintHtml(styledHtml, settings);
  const script = html.match(/<script>([\s\S]*?)<\/script>/)[1];
  const button = { disabled: false, textContent: '🖨️ 打印为 PDF' };
  const status = { textContent: '' };
  const timers = new Map();
  const frames = new Map();
  const domListeners = new Map();
  const printCalls = [];
  let now = 0;
  let nextId = 0;
  let currentPrintError = printError;
  const document = {
    readyState: 'loading',
    images,
    fonts: { ready: fonts },
    getElementById(id) { return id === 'print-button' ? button : status; },
    addEventListener(event, callback, options) {
      if (!domListeners.has(event)) domListeners.set(event, []);
      domListeners.get(event).push({ callback, once: options?.once });
    },
  };
  const window = { print() {
    printCalls.push(now);
    if (currentPrintError) throw currentPrintError;
  } };
  const context = {
    document,
    window,
    console: { error() {} },
    setTimeout(callback, delay) {
      const id = ++nextId;
      timers.set(id, { callback, at: now + delay });
      return id;
    },
    clearTimeout(id) { timers.delete(id); },
  };
  if (animationFrames) {
    context.requestAnimationFrame = (callback) => {
      const id = ++nextId;
      frames.set(id, callback);
      return id;
    };
    context.cancelAnimationFrame = (id) => frames.delete(id);
  }
  vm.runInNewContext(script, context);
  return {
    button, status, printCalls, frames,
    startPrint: () => window.startPrint(),
    setPrintError(error) { currentPrintError = error; },
    async domReady() {
      document.readyState = 'interactive';
      const listeners = domListeners.get('DOMContentLoaded') || [];
      domListeners.set('DOMContentLoaded', listeners.filter(({ once }) => !once));
      for (const { callback } of listeners) callback();
      await flushMicrotasks();
    },
    async frame() {
      const [id, callback] = frames.entries().next().value || [];
      assert.ok(callback, 'expected a queued animation frame');
      frames.delete(id);
      callback(now);
      await flushMicrotasks();
    },
    async advance(milliseconds) {
      const end = now + milliseconds;
      while (true) {
        const due = [...timers.entries()].filter(([, timer]) => timer.at <= end)
          .sort((left, right) => left[1].at - right[1].at)[0];
        if (!due) break;
        const [id, timer] = due;
        timers.delete(id);
        now = timer.at;
        timer.callback();
        await flushMicrotasks();
      }
      now = end;
      await flushMicrotasks();
    },
  };
}

test('starts at DOMContentLoaded and waits for image loading, decoding, fonts and two layout frames', async () => {
  const decoded = deferred();
  const fonts = deferred();
  const image = createImage({ decode: () => decoded.promise });
  const harness = createPrintHarness({ images: [image], fonts: fonts.promise });
  await harness.advance(1000);
  assert.equal(harness.printCalls.length, 0);
  assert.equal(image.loading, 'lazy', 'resource work starts once the DOM is available');

  await harness.domReady();
  assert.equal(image.loading, 'eager');
  assert.equal(harness.button.disabled, true);
  await harness.advance(1000);
  assert.equal(harness.printCalls.length, 0, 'slow resources must not trigger an 800 ms print');
  image.dispatch('load');
  fonts.resolve();
  await flushMicrotasks();
  assert.equal(image.decodeCalls, 1);
  assert.equal(harness.frames.size, 0, 'image decode must finish before layout frames');
  decoded.resolve();
  await flushMicrotasks();
  await harness.frame();
  assert.equal(harness.printCalls.length, 0, 'one layout frame is insufficient');
  await harness.frame();
  assert.equal(harness.printCalls.length, 1);
  assert.equal(harness.button.disabled, false);
  await harness.domReady();
  assert.equal(harness.printCalls.length, 1, 'the automatic print only runs once');
});

test('treats broken images, decode rejection and font rejection as settled resources', async () => {
  const fonts = deferred();
  const broken = createImage({ decode: () => { throw new Error('No image data'); } });
  const cached = createImage({ complete: true, decode: () => Promise.reject(new Error('Decode failed')) });
  const harness = createPrintHarness({ images: [broken, cached], fonts: fonts.promise });
  await harness.domReady();
  broken.dispatch('error');
  fonts.reject(new Error('Font failed'));
  await flushMicrotasks();
  await harness.frame();
  await harness.frame();
  assert.equal(harness.printCalls.length, 1);
  assert.equal(harness.button.disabled, false);
  assert.equal(broken.listenerCount(), 0);
});

test('prints after the eight second resource deadline and allows a later retry', async () => {
  const fonts = deferred();
  const image = createImage();
  const harness = createPrintHarness({ images: [image], fonts: fonts.promise });
  await harness.domReady();
  await harness.advance(7999);
  assert.equal(harness.printCalls.length, 0);
  assert.equal(harness.frames.size, 0);
  await harness.advance(1);
  await harness.frame();
  await harness.frame();
  assert.equal(harness.printCalls.length, 1);
  assert.equal(harness.button.disabled, false);
  assert.match(harness.status.textContent, /部分资源加载较慢/);
  assert.equal(image.listenerCount(), 0, 'release event listeners after the deadline');

  const retry = harness.startPrint();
  await flushMicrotasks();
  assert.equal(harness.button.disabled, true);
  assert.equal(harness.frames.size, 0, 'manual retries must use the same readiness checks');
  image.dispatch('load');
  fonts.resolve();
  await flushMicrotasks();
  await harness.frame();
  await harness.frame();
  await retry;
  assert.equal(harness.printCalls.length, 2);
  assert.equal(harness.button.disabled, false);
});

test('coalesces rapid manual clicks and the automatic print into one pending operation', async () => {
  const fonts = deferred();
  const harness = createPrintHarness({ fonts: fonts.promise });
  const first = harness.startPrint();
  const second = harness.startPrint();
  assert.equal(first, second);
  await harness.domReady();
  assert.equal(harness.startPrint(), first);
  fonts.resolve();
  await flushMicrotasks();
  await harness.frame();
  await harness.frame();
  await first;
  assert.equal(harness.printCalls.length, 1);
  assert.equal(harness.button.disabled, false);
});

test('restores the manual button after a printing error and supports retry', async () => {
  const harness = createPrintHarness({ printError: new Error('Printing unavailable') });
  await harness.domReady();
  await harness.frame();
  await harness.frame();
  assert.equal(harness.button.disabled, false);
  assert.match(harness.status.textContent, /无法打开打印窗口/);
  harness.setPrintError(null);
  const retry = harness.startPrint();
  await flushMicrotasks();
  await harness.frame();
  await harness.frame();
  await retry;
  assert.equal(harness.printCalls.length, 2);
  assert.equal(harness.button.disabled, false);
});

test('bounds layout waiting when animation frames are unavailable or paused', async () => {
  const harness = createPrintHarness({ animationFrames: false });
  await harness.domReady();
  await harness.advance(199);
  assert.equal(harness.printCalls.length, 0);
  await harness.advance(1);
  assert.equal(harness.printCalls.length, 1);
  assert.equal(harness.button.disabled, false);
});
