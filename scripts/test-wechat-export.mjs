import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import test from 'node:test';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { buildSync } from 'esbuild';

const projectDir = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const browser = [
  process.env.OBSIDIAN_PRESS_BROWSER,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
  '/usr/bin/google-chrome',
  '/usr/bin/microsoft-edge',
  // Edge ships with Windows 10/11, so most Windows machines can run these checks without Chrome.
  ...['PROGRAMFILES(X86)', 'PROGRAMFILES', 'LOCALAPPDATA'].flatMap((variable) => process.env[variable] ? [
    join(process.env[variable], 'Microsoft/Edge/Application/msedge.exe'),
    join(process.env[variable], 'Google/Chrome/Application/chrome.exe'),
  ] : []),
].find((candidate) => candidate && existsSync(candidate));

function runBrowserChecks() {
  const fixtureDir = mkdtempSync(join(tmpdir(), 'obsidian-press-wechat-test-'));
  try {
    const { outputFiles } = buildSync({
      entryPoints: [resolve(projectDir, 'src/services/wechatExporter.ts')],
      bundle: true,
      platform: 'browser',
      format: 'iife',
      globalName: 'wechatExporter',
      write: false,
    });
    const pseudoHtml = '<section class="wechat-article"><h2>甲</h2><h2>乙</h2><blockquote><p>引用</p></blockquote>'
      + '<ol><li>一<ol><li>内</li></ol></li><li>二</li></ol><ol start="3"><li>三</li></ol>'
      + '<p class="none">无</p><pre><code>if (a) {\n    run();\n}</code></pre></section>';
    const pseudoCss = `
      .wechat-article { counter-reset: h; }
      .wechat-article h2::before { counter-increment: h; content: counter(h, decimal-leading-zero) ". "; }
      .wechat-article blockquote::before { content: '"'; display: flex; justify-content: center; color: rgb(1, 2, 3); }
      .wechat-article blockquote::before { font-weight: 700; }
      .wechat-article blockquote::after { content: "\\201D"; }
      .wechat-article ol { counter-reset: n; }
      .wechat-article ol li::before { counter-increment: n; content: 'STEP ' counter(n) ')'; }
      .wechat-article p.none::before { content: none; }`;
    const fixtureScript = `
      (async () => {
        const results = {};
        window.createDiv = (cls) => {
          const el = document.createElement('div');
          if (typeof cls === 'string') el.className = cls;
          else if (cls && typeof cls.cls === 'string') el.className = cls.cls;
          return el;
        };
        const nativeParser = DOMParser;
        let parseCalls = 0;
        window.DOMParser = class extends nativeParser {
          parseFromString(...args) { parseCalls++; return super.parseFromString(...args); }
        };
        const html = '<section class="wechat-article" style="margin:0 auto"><h1>标题</h1><p>正文</p></section><p class="outside">外部正文</p>';
        const css = '.wechat-article { font-size:17px; line-height:1.8; background-color:rgb(255,247,237) } .wechat-article p { color:rgb(12,34,56) } .wechat-article > h1 span { font-weight:700 }';
        let clipboardItems;
        Object.defineProperty(window, 'ClipboardItem', { configurable: true, value: class { constructor(items) { this.items = items; } } });
        function setClipboard(write) {
          Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { write } });
        }
        setClipboard(async (items) => { clipboardItems = items; });
        const copied = await wechatExporter.copyForWeChat(html, css);
        const copiedHtml = await clipboardItems[0].items['text/html'].text();
        const parsed = new nativeParser().parseFromString(copiedHtml, 'text/html');
        const article = parsed.querySelector('.wechat-article');
        results.rootStyle = copied && article.style.fontSize === '17px' && article.style.lineHeight === '1.8' && article.style.backgroundColor === 'rgb(255, 247, 237)' && article.style.margin === '0px auto';
        results.selectorScope = parsed.querySelector('.wechat-article p').style.color === 'rgb(12, 34, 56)' && parsed.querySelector('.outside').style.color === '';
        results.headingSpan = parsed.querySelector('.wechat-article > h1 span').style.fontWeight === '700';

        await wechatExporter.copyForWeChat(${JSON.stringify(pseudoHtml)}, ${JSON.stringify(pseudoCss)});
        const pseudoDoc = new nativeParser().parseFromString(await clipboardItems[0].items['text/html'].text(), 'text/html');
        const quote = pseudoDoc.querySelector('blockquote');
        results.pseudo = {
          headings: [...pseudoDoc.querySelectorAll('h2')].map(heading => heading.firstElementChild.textContent),
          quoteBefore: quote.firstElementChild.textContent,
          quoteStyle: quote.firstElementChild.getAttribute('style'),
          quoteAfter: quote.lastElementChild.textContent,
          quoteChildren: quote.children.length,
          items: [...pseudoDoc.querySelectorAll('ol > li')].map(item => item.firstElementChild.textContent),
          none: pseudoDoc.querySelector('p.none').children.length,
          preStyle: pseudoDoc.querySelector('pre').getAttribute('style'),
          codeStyle: pseudoDoc.querySelector('pre code').getAttribute('style'),
          preText: pseudoDoc.querySelector('pre').textContent,
        };

        setClipboard(async () => { throw new Error('Clipboard API unavailable'); });
        const original = document.getElementById('original').firstChild;
        const selection = window.getSelection();
        const sameSelection = () => selection.anchorNode === original && selection.anchorOffset === 9 && selection.focusNode === original && selection.focusOffset === 2;
        for (const mode of ['false', 'throw', 'true']) {
          selection.setBaseAndExtent(original, 9, original, 2);
          const childCount = document.body.children.length;
          document.execCommand = () => {
            if (mode === 'throw') throw new Error('Copy rejected');
            return mode === 'true';
          };
          parseCalls = 0;
          const outcome = await wechatExporter.copyForWeChat(html, css);
          results[mode] = { outcome, cleaned: document.body.children.length === childCount, selection: sameSelection(), parseCalls };
        }
        document.documentElement.setAttribute('data-wechat-results', encodeURIComponent(JSON.stringify(results)));
      })().catch(error => document.documentElement.setAttribute('data-wechat-error', String(error)));
    `;
    const fixturePath = join(fixtureDir, 'index.html');
    writeFileSync(fixturePath, `<!DOCTYPE html><meta charset="UTF-8"><p id="original">Original selection</p><script>${outputFiles[0].text}</script><script>${fixtureScript}</script>`);
    const dom = execFileSync(browser, [
      '--headless', '--disable-gpu', '--no-first-run', '--no-default-browser-check',
      ...(process.platform === 'linux' ? ['--no-sandbox'] : []),
      `--user-data-dir=${join(fixtureDir, 'profile')}`,
      '--virtual-time-budget=3000', '--dump-dom', pathToFileURL(fixturePath).href,
    ], { encoding: 'utf8', timeout: 20000, maxBuffer: 2 * 1024 * 1024, stdio: ['ignore', 'pipe', 'pipe'] });
    const match = dom.match(/data-wechat-results="([^"]+)"/);
    assert.ok(match, `Browser checks did not finish: ${dom.match(/data-wechat-error="([^"]*)"/)?.[1] || dom.slice(-1000)}`);
    return JSON.parse(decodeURIComponent(match[1]));
  } finally {
    rmSync(fixtureDir, { recursive: true, force: true });
  }
}

const results = browser ? runBrowserChecks() : null;
const options = { skip: !browser && 'Set OBSIDIAN_PRESS_BROWSER to a Chromium browser executable to run real-DOM clipboard checks' };

test('copies article root typography and background while retaining its wrapper styles', options, () => {
  assert.equal(results.rootStyle, true);
});

test('keeps full CSS selectors scoped to the article and styles heading spans', options, () => {
  assert.equal(results.selectorScope, true);
  assert.equal(results.headingSpan, true);
});

test('reports a refused fallback copy and removes its temporary node', options, () => {
  assert.equal(results.false.outcome, false);
  assert.equal(results.false.cleaned, true);
});

test('removes the temporary node when fallback copy throws', options, () => {
  assert.equal(results.throw.outcome, false);
  assert.equal(results.throw.cleaned, true);
});

test('restores the original backward selection after fallback success or failure', options, () => {
  for (const mode of ['false', 'throw', 'true']) {
    assert.equal(results[mode].selection, true, mode);
  }
  assert.equal(results.true.outcome, true);
});

test('prepares the HTML only once when falling back from the Clipboard API', options, () => {
  for (const mode of ['false', 'throw', 'true']) {
    // One parse in prepareWeChatHtml + one parse in copyUsingSelection (not re-inlined).
    assert.equal(results[mode].parseCalls, 2, mode);
  }
});

test('turns generated content into text, including quotes, escapes and formatted counters', options, () => {
  assert.deepEqual(results.pseudo.headings, ['01. ', '02. ']);
  assert.equal(results.pseudo.quoteBefore, '"');
  assert.equal(results.pseudo.quoteAfter, '”');
  assert.deepEqual(results.pseudo.items, ['STEP 1)', 'STEP 1)', 'STEP 2)', 'STEP 3)'], 'nested lists restart and start= continues');
  assert.equal(results.pseudo.none, 0, 'content: none generates nothing');
});

test('merges pseudo-element rules and keeps properties whose names contain "content"', options, () => {
  assert.equal(results.pseudo.quoteChildren, 3, 'one node per pseudo-element, around the paragraph');
  assert.match(results.pseudo.quoteStyle, /justify-content: center/);
  assert.match(results.pseudo.quoteStyle, /color: rgb\(1, 2, 3\)/);
  assert.match(results.pseudo.quoteStyle, /font-weight: 700/);
});

test('keeps code line breaks and indentation for the WeChat editor', options, () => {
  assert.match(results.pseudo.preStyle, /white-space: pre/);
  assert.match(results.pseudo.codeStyle, /white-space: pre/);
  assert.equal(results.pseudo.preText, 'if (a) {\n    run();\n}');
});
