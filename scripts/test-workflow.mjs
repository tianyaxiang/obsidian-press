import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import { transformSync } from 'esbuild';

const projectDir = resolve(dirname(fileURLToPath(import.meta.url)), '..');

function loadModule(path, mocks, globals = {}) {
  const { code } = transformSync(readFileSync(resolve(projectDir, path), 'utf8'), {
    loader: 'ts', format: 'cjs', target: 'es2018',
  });
  const module = { exports: {} };
  vm.runInNewContext(code, {
    module, exports: module.exports,
    require(name) {
      assert.ok(name in mocks, `unexpected dependency: ${name}`);
      return mocks[name];
    },
    console: { error() {}, warn() {} },
    setTimeout, clearTimeout,
    ...globals,
  });
  return module.exports;
}

function deferred() {
  let resolvePromise;
  let rejectPromise;
  const promise = new Promise((resolve, reject) => { resolvePromise = resolve; rejectPromise = reject; });
  return { promise, resolve: resolvePromise, reject: rejectPromise };
}

class MarkdownView {
  constructor(path, markdown) {
    this.file = { path, basename: path.replace(/\.md$/, '') };
    this.markdown = markdown;
  }
  getViewData() { return this.markdown; }
}
const { getCurrentDocument } = loadModule('src/services/documentSource.ts', { obsidian: { MarkdownView } });

function workspace({ active = null, recent = null, views = [] } = {}) {
  return {
    getActiveViewOfType: () => active,
    getMostRecentLeaf: () => recent ? { view: recent } : null,
    getLeavesOfType: () => views.map(view => ({ view })),
  };
}

test('sidebar actions use the recently edited note instead of the first open split', () => {
  const first = new MarkdownView('first.md', 'first');
  const recent = new MarkdownView('recent.md', 'unsaved edits');
  const source = getCurrentDocument({ workspace: workspace({ recent, views: [first, recent] }) });
  assert.equal(source.file.path, 'recent.md');
  assert.equal(source.markdown, 'unsaved edits');
});

test('the focused Markdown editor takes precedence over the previously used split', () => {
  const active = new MarkdownView('focused.md', 'active');
  const recent = new MarkdownView('recent.md', 'recent');
  assert.equal(getCurrentDocument({ workspace: workspace({ active, recent, views: [recent, active] }) }).file.path, 'focused.md');
});

test('an ambiguous background workspace never silently exports an unrelated note', () => {
  const first = new MarkdownView('first.md', 'first');
  const second = new MarkdownView('second.md', 'second');
  assert.equal(getCurrentDocument({ workspace: workspace({ views: [first, second] }) }), null);
  assert.equal(getCurrentDocument({ workspace: workspace({ views: [first] }) }).file.path, 'first.md');
});

function createPluginHarness(renderer = async value => `<p>${value}</p>`) {
  const notices = [];
  const pdfExports = [];
  const clipboardExports = [];
  const drafts = [];
  const opened = [];
  let source = { file: { path: 'notes/source.md', basename: 'source' }, markdown: 'original' };
  const { default: Plugin } = loadModule('src/main.ts', {
    obsidian: { Plugin: class {}, Notice: class { constructor(text) { notices.push(text); } } },
    './settings': { normalizeSettings: value => structuredClone(value) },
    './views/ObsidianPressView': { ObsidianPressView: class {}, VIEW_TYPE: 'obsidian-press-view' },
    './services/documentSource': { getCurrentDocument: () => source },
    './services/markdownRenderer': { renderMarkdownToHtml: renderer },
    './services/templateManager': {
      applyTemplate: (html, id) => `${id}:${html}`,
      getBaseCSS: () => 'base', getTemplateById: () => ({ css: 'template' }),
      getTemplateCss: template => `base+${template.css}`, wrapArticle: html => `<section>${html}</section>`,
    },
    './services/wechatExporter': {
      copyForWeChat: async (...args) => { clipboardExports.push(args); return true; },
      prepareWeChatHtml: (html, css) => `${css}|${html}`,
    },
    './services/wechatPublisher': {
      WeChatPublisher: class {
        constructor(http, credentials) { this.credentials = credentials; }
        async publishDraft(draft) { drafts.push({ draft, credentials: this.credentials }); return { mediaId: 'm', uploadedImages: 2 }; }
      },
    },
    electron: { shell: { openExternal: async (url) => { opened.push(url); } } },
    './services/pdfExporter': { exportPdf: async (...args) => { pdfExports.push(args); } },
  });
  const plugin = new Plugin();
  plugin.app = { workspace: { getLeavesOfType: () => [] } };
  plugin.settings = {
    selectedTemplateId: 'original-template', pdfSettings: { margins: { top: 10 } },
    wechatApi: { appId: 'wx', appSecret: 'secret', author: '作者' },
  };
  return { plugin, pdfExports, clipboardExports, drafts, opened, notices, setSource: value => { source = value; } };
}

test('both export commands work without an existing sidebar view', async () => {
  const harness = createPluginHarness();
  await harness.plugin.exportToPdf();
  await harness.plugin.copyToWeChat();
  assert.equal(harness.pdfExports.length, 1);
  assert.equal(harness.pdfExports[0][3], 'source');
  assert.equal(harness.clipboardExports.length, 1);
  assert.deepEqual(harness.clipboardExports[0], ['<section><p>original</p></section>', 'base+template']);
  assert.equal(harness.plugin.isExporting, false);
});

test('publishes the inlined article as a WeChat draft titled after the note', async () => {
  const harness = createPluginHarness();
  await harness.plugin.exportDocument('wechat-draft');
  assert.deepEqual(JSON.parse(JSON.stringify(harness.drafts)), [{
    draft: { title: 'source', author: '作者', html: 'base+template|<section><p>original</p></section>' },
    credentials: { appId: 'wx', appSecret: 'secret', author: '作者' },
  }]);
  assert.equal(harness.clipboardExports.length, 0);
  assert.match(harness.notices.at(-1), /草稿箱/);
});

test('the browser fallback copies the article and opens the WeChat backend', async () => {
  const harness = createPluginHarness();
  await harness.plugin.exportDocument('wechat-browser');
  assert.equal(harness.clipboardExports.length, 1);
  assert.deepEqual(harness.opened, ['https://mp.weixin.qq.com/']);
});

test('an export keeps its initial source/settings and blocks duplicate actions', async () => {
  const render = deferred();
  const contexts = [];
  const harness = createPluginHarness((markdown, context) => { contexts.push({ markdown, context }); return render.promise; });
  const pending = harness.plugin.exportToPdf();
  assert.equal(harness.plugin.isExporting, true);
  harness.setSource({ file: { path: 'different.md', basename: 'different' }, markdown: 'new note' });
  harness.plugin.settings.selectedTemplateId = 'changed-template';
  harness.plugin.settings.pdfSettings.margins.top = 99;
  await harness.plugin.copyToWeChat();
  render.resolve('<p>original</p>');
  await pending;

  assert.equal(contexts.length, 1);
  assert.equal(contexts[0].context.sourcePath, 'notes/source.md');
  assert.equal(contexts[0].markdown, 'original');
  assert.equal(harness.pdfExports[0][1], 'original-template:<p>original</p>');
  assert.equal(harness.pdfExports[0][2].margins.top, 10);
  assert.equal(harness.pdfExports[0][3], 'source');
  assert.equal(harness.clipboardExports.length, 0);
  assert.equal(harness.plugin.isExporting, false);
});

test('a failed export releases the shared busy state and allows retry', async () => {
  let attempts = 0;
  const harness = createPluginHarness(async () => {
    if (++attempts === 1) throw new Error('unavailable attachment');
    return '<p>retry</p>';
  });
  await harness.plugin.exportToPdf();
  assert.equal(harness.plugin.isExporting, false);
  assert.match(harness.notices[0], /导出失败/);
  await harness.plugin.exportToPdf();
  assert.equal(harness.pdfExports.length, 1);
});

test('empty or missing documents produce a useful message without opening a browser', async () => {
  const harness = createPluginHarness();
  harness.setSource(null);
  await harness.plugin.exportToPdf();
  harness.setSource({ file: { path: 'empty.md', basename: 'empty' }, markdown: '  \n' });
  await harness.plugin.exportToPdf();
  assert.equal(harness.pdfExports.length, 0);
  assert.match(harness.notices[0], /先打开/);
  assert.match(harness.notices[1], /文档为空/);
});

function textElement() {
  const classes = new Set();
  return {
    text: '',
    style: {},
    classes,
    setText(text) { this.text = text; },
    setAttr() {},
    toggleClass(cls, force) {
      if (force === undefined) {
        if (classes.has(cls)) classes.delete(cls);
        else classes.add(cls);
      } else if (force) {
        classes.add(cls);
      } else {
        classes.delete(cls);
      }
    },
  };
}

class TFile {
  constructor(path) {
    this.path = path;
    this.extension = path.split('.').pop();
  }
}

function createPreviewHarness(renderer, { iframeDocument } = {}) {
  const pendingTimers = new Map();
  let nextTimerId = 0;
  let source = { file: { path: 'first.md', basename: 'first' }, markdown: 'first' };
  const opened = [];
  const { escapeHtml } = loadModule('src/services/htmlUtils.ts', {});
  const { PreviewView } = loadModule('src/views/PreviewView.ts', {
    obsidian: { setIcon() {}, Notice: class {}, Platform: { isMacOS: false }, TFile },
    '../services/markdownRenderer': { renderMarkdownToHtml: renderer },
    '../services/markdownAssets': { isImageFile: file => /^(?:png|jpe?g|gif|svg|webp)$/i.test(file.extension) },
    '../services/templateManager': { applyTemplate: html => html, CATEGORY_LABELS: {}, getTemplatesByCategory: () => ({}) },
    '../services/htmlUtils': { escapeHtml },
  }, {
    setTimeout(callback) { const id = ++nextTimerId; pendingTimers.set(id, callback); return id; },
    clearTimeout(id) { pendingTimers.delete(id); },
    DOMParser: class {
      parseFromString(html) { return { body: { childNodes: [html] } }; }
    },
    window: {
      open(url) { opened.push(url); },
      setTimeout(callback) { const id = ++nextTimerId; pendingTimers.set(id, callback); return id; },
      clearTimeout(id) { pendingTimers.delete(id); },
    },
  });
  const settings = { selectedTemplateId: 'template' };
  const preview = new PreviewView({
    app: {}, getCurrentDocument: () => source,
    plugin: { settings, isExporting: false },
  });
  preview.iframeEl = { style: {}, contentDocument: iframeDocument };
  preview.loadingEl = textElement();
  preview.statusEl = textElement();
  preview.sourceTitleEl = textElement();
  preview.sourceMetaEl = textElement();
  const writes = [];
  preview.writeToIframe = (html, preserveScroll) => { writes.push({ html, preserveScroll }); };
  const runTimers = async () => {
    const callbacks = [...pendingTimers.values()];
    pendingTimers.clear();
    callbacks.forEach(callback => callback());
    await new Promise(resolve => setImmediate(resolve));
  };
  return { preview, writes, pendingTimers, runTimers, settings, opened, setSource: value => { source = value; } };
}

test('an older asynchronous preview never overwrites a newer document', async () => {
  const first = deferred();
  const second = deferred();
  let calls = 0;
  const harness = createPreviewHarness(() => (++calls === 1 ? first.promise : second.promise));
  const oldRender = harness.preview.refresh();
  harness.setSource({ file: { path: 'second.md', basename: 'second' }, markdown: 'second' });
  const newRender = harness.preview.refresh();
  second.resolve('<h1>second</h1>');
  await newRender;
  first.resolve('<h1>first</h1>');
  await oldRender;

  assert.deepEqual(harness.writes.map(item => item.html), ['<h1>second</h1>']);
  assert.equal(harness.preview.sourceTitleEl.text, 'second');
  assert.equal(harness.preview.statusEl.text, '已更新');
});

test('rapid editor changes schedule one render and invalidate pending old content immediately', async () => {
  const old = deferred();
  let calls = 0;
  const harness = createPreviewHarness(() => (++calls === 1 ? old.promise : Promise.resolve('<p>new</p>')));
  const running = harness.preview.refresh();
  harness.preview.scheduleRefresh();
  harness.preview.scheduleRefresh();
  harness.preview.scheduleRefresh();
  assert.equal(harness.pendingTimers.size, 1);
  old.resolve('<p>stale</p>');
  await running;
  assert.equal(harness.writes.length, 0);
  const callback = [...harness.pendingTimers.values()][0];
  harness.pendingTimers.clear();
  callback();
  await new Promise(resolve => setImmediate(resolve));
  assert.equal(calls, 2);
  assert.equal(harness.writes[0].html, '<p>new</p>');
});

test('closing a preview cancels pending work without touching a detached iframe', async () => {
  const render = deferred();
  const harness = createPreviewHarness(() => render.promise);
  const running = harness.preview.refresh();
  harness.preview.scheduleRefresh();
  harness.preview.dispose();
  render.resolve('<p>detached</p>');
  await running;
  assert.equal(harness.pendingTimers.size, 0);
  assert.equal(harness.writes.length, 0);
  assert.equal(harness.preview.iframeEl, null);
});

test('refreshing the same document preserves scroll, while changing notes resets it', async () => {
  const harness = createPreviewHarness(async markdown => `<p>${markdown}</p>`);
  await harness.preview.refresh();
  harness.setSource({ file: { path: 'first.md', basename: 'first' }, markdown: 'first, edited' });
  await harness.preview.refresh();
  harness.setSource({ file: { path: 'second.md', basename: 'second' }, markdown: 'second' });
  await harness.preview.refresh();
  assert.deepEqual(harness.writes.map(item => item.preserveScroll), [false, true, false]);
});

test('preview errors render as escaped text and restore the loading state', async () => {
  const harness = createPreviewHarness(async () => { throw new Error('<img src=x onerror=alert(1)>'); });
  await harness.preview.refresh();
  assert.match(harness.writes[0].html, /&lt;img/);
  assert.doesNotMatch(harness.writes[0].html, /<img/);
  assert.equal(harness.preview.loadingEl.classes.has('is-visible'), false);
  assert.equal(harness.preview.statusEl.text, '更新失败，请重试');
});

test('focus changes and saves skip unchanged previews, while explicit refreshes and new templates render', async () => {
  let calls = 0;
  const harness = createPreviewHarness(async markdown => `<p>${markdown} ${++calls}</p>`);
  await harness.preview.refresh();
  await harness.preview.refresh();
  assert.equal(calls, 1, 'clicking the sidebar or saving the same text must not rebuild the preview');
  await harness.preview.refresh(true);
  assert.equal(calls, 2);
  harness.settings.selectedTemplateId = 'another-template';
  await harness.preview.refresh();
  assert.equal(calls, 3);
  assert.equal(harness.writes.length, 3);
});

test('an identical refresh does not start a second render while the first is in flight', async () => {
  const render = deferred();
  let calls = 0;
  const harness = createPreviewHarness(() => { calls++; return render.promise; });
  const first = harness.preview.refresh();
  await harness.preview.refresh();
  assert.equal(calls, 1);
  render.resolve('<p>first</p>');
  await first;
  assert.deepEqual(harness.writes.map(item => item.html), ['<p>first</p>']);
});

test('only the first render covers the preview with the loading overlay', async () => {
  const first = deferred();
  const second = deferred();
  let calls = 0;
  const harness = createPreviewHarness(() => (++calls === 1 ? first.promise : second.promise));
  const initial = harness.preview.refresh();
  assert.equal(harness.preview.loadingEl.classes.has('is-visible'), true);
  first.resolve('<p>first</p>');
  await initial;
  assert.equal(harness.preview.loadingEl.classes.has('is-visible'), false);
  harness.setSource({ file: { path: 'first.md', basename: 'first' }, markdown: 'typing' });
  const update = harness.preview.refresh();
  assert.equal(harness.preview.loadingEl.classes.has('is-visible'), false, 'typing must not flash an overlay');
  assert.equal(harness.preview.statusEl.text, '更新中…');
  second.resolve('<p>typing</p>');
  await update;
});

test('updates the article in place for the same template, keeping or resetting scroll by note', async () => {
  const article = {
    innerHTML: '',
    replaceChildren(...nodes) { this.innerHTML = nodes.join(''); },
  };
  const iframeDocument = {
    scrollingElement: { scrollTop: 120 },
    importNode: node => node,
    querySelector: selector => (selector === '#notion-press-preview > .wechat-article' ? article : null),
  };
  const harness = createPreviewHarness(async markdown => `<p>${markdown}</p>`, { iframeDocument });
  await harness.preview.refresh();
  assert.equal(harness.writes.length, 1, 'the first render writes the template page');

  harness.setSource({ file: { path: 'first.md', basename: 'first' }, markdown: 'edited' });
  await harness.preview.refresh();
  assert.equal(harness.writes.length, 1, 'edits only replace the article');
  assert.equal(article.innerHTML, '<p>edited</p>');
  assert.equal(iframeDocument.scrollingElement.scrollTop, 120);

  harness.setSource({ file: { path: 'second.md', basename: 'second' }, markdown: 'second' });
  await harness.preview.refresh();
  assert.equal(article.innerHTML, '<p>second</p>');
  assert.equal(iframeDocument.scrollingElement.scrollTop, 0, 'a different note starts at the top');

  harness.settings.selectedTemplateId = 'another-template';
  await harness.preview.refresh();
  assert.equal(harness.writes.length, 2, 'a new template writes a new page');
});

test('vault changes refresh for the previewed note, its renames and images, but not unrelated notes', async () => {
  let calls = 0;
  const harness = createPreviewHarness(async markdown => `<p>${markdown} ${++calls}</p>`);
  await harness.preview.refresh();

  harness.preview.handleVaultChange(new TFile('other.md'));
  assert.equal(harness.pendingTimers.size, 0);

  harness.preview.handleVaultChange(new TFile('first.md'));
  await harness.runTimers();
  assert.equal(calls, 1, 'saving the previewed text again changes nothing');

  harness.preview.handleVaultChange(new TFile('附件/图.png'));
  await harness.runTimers();
  assert.equal(calls, 2, 'an embedded image may have new bytes');

  harness.preview.handleVaultChange(new TFile('附件/图.png'));
  await harness.preview.refresh();
  assert.equal(calls, 3, 'a focus refresh keeps a pending image update');

  harness.setSource({ file: { path: 'renamed.md', basename: 'renamed' }, markdown: 'first' });
  harness.preview.handleVaultChange(new TFile('renamed.md'), 'first.md');
  await harness.runTimers();
  assert.equal(calls, 4);
  assert.equal(harness.preview.sourceTitleEl.text, 'renamed');
});

test('preview links scroll within the page or open externally instead of replacing the preview', () => {
  const harness = createPreviewHarness(async () => '');
  const click = (href) => {
    const result = { prevented: false, scrolled: [] };
    const link = href === null ? null : {
      getAttribute: () => href,
      ownerDocument: { getElementById: id => ({ scrollIntoView() { result.scrolled.push(id); } }) },
    };
    harness.preview.handlePreviewClick({ target: { closest: () => link }, preventDefault() { result.prevented = true; } });
    return result;
  };

  assert.deepEqual(click('#user-content-fn-1'), { prevented: true, scrolled: ['user-content-fn-1'] });
  assert.deepEqual(click('#%E8%84%9A%E6%B3%A8').scrolled, ['脚注']);
  assert.equal(click('https://example.com/a').prevented, true);
  assert.equal(click('javascript:alert(1)').prevented, true);
  assert.equal(click(null).prevented, false);
  assert.deepEqual(harness.opened, ['https://example.com/a']);
});
