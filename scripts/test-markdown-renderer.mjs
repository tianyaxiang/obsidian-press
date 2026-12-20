import assert from 'node:assert/strict';
import { dirname, posix, resolve } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { buildSync } from 'esbuild';

const projectDir = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const { outputFiles } = buildSync({
  stdin: {
    contents: `export { renderMarkdownToHtml } from './src/services/markdownRenderer';
      export { applyTemplate, getTemplateById, getTemplateCss } from './src/services/templateManager';
      export { WECHAT_BASE_CSS } from './src/templates';`,
    resolveDir: projectDir,
  },
  bundle: true,
  platform: 'node',
  format: 'esm',
  write: false,
});
const { renderMarkdownToHtml, applyTemplate, getTemplateById, getTemplateCss, WECHAT_BASE_CSS } = await import(
  `data:text/javascript;base64,${Buffer.from(outputFiles[0].text).toString('base64')}`
);

const imageBytes = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVQIHWP4z8DwHwAFgAI/ScLbtAAAAABJRU5ErkJggg==',
  'base64',
);
const imageDataUrl = `data:image/png;base64,${imageBytes.toString('base64')}`;

function createVault(entries, sourcePath = '课程/导论.md') {
  const files = new Map(Object.entries(entries).map(([path, entry]) => [path, {
    path,
    name: posix.basename(path),
    extension: posix.extname(path).slice(1),
    stat: { mtime: 1, size: imageBytes.length },
    ...entry,
  }]));
  const lookups = [];
  const reads = [];
  const warnings = [];
  const app = {
    metadataCache: {
      getFirstLinkpathDest(linkpath, source) {
        lookups.push({ linkpath, source });
        return files.get(posix.normalize(posix.join(posix.dirname(source), linkpath))) ||
          files.get(linkpath) ||
          [...files.values()].find(file => file.name === linkpath) || null;
      },
    },
    vault: {
      async readBinary(file) {
        reads.push(file.path);
        if (file.error) throw file.error;
        const bytes = file.bytes || imageBytes;
        return bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength);
      },
    },
  };
  return {
    files, reads, lookups, warnings,
    context: { app, sourcePath, onAssetWarning(warning) { warnings.push(warning); } },
  };
}

test('embeds relative Markdown images with Chinese names and spaces using the note path', async () => {
  const vault = createVault({ '附件/知识 图.png': {} });
  const html = await renderMarkdownToHtml('正文\n\n![架构图](<../附件/知识 图.png>)', vault.context);
  const styledHtml = applyTemplate(html, 'wechat-basic-simple');

  assert.ok(html.includes(`src="${imageDataUrl}"`));
  assert.match(html, /alt="架构图"/);
  assert.match(html, /正文/);
  assert.ok(styledHtml.includes(imageDataUrl), 'the actual template pipeline retains the embedded bytes');
  assert.deepEqual(vault.lookups[0], { linkpath: '../附件/知识 图.png', source: '课程/导论.md' });
  assert.deepEqual(vault.reads, ['附件/知识 图.png']);
});

test('embeds raw HTML img sources while retaining their existing attributes and text', async () => {
  const vault = createVault({ '附件/知识 图.png': {} });
  const html = await renderMarkdownToHtml(
    '<figure><img src="../附件/知识 图.png" alt="流程" width="180" style="border: 1px solid red"><figcaption>图片说明</figcaption></figure>',
    vault.context,
  );

  assert.ok(html.includes(`src="${imageDataUrl}"`));
  assert.match(html, /width="180"/);
  assert.match(html, /alt="流程"/);
  assert.match(html, /border: 1px solid red/);
  assert.match(html, /图片说明/);
});

test('renders wiki images, preserving width and width x height without rereading shared attachments', async () => {
  const vault = createVault({ '附件/知识 图.png': {} });
  const html = await renderMarkdownToHtml(
    '之前 ![[知识 图.png|320]] 中间 ![[知识 图.png|120x80]] 之后',
    vault.context,
  );

  assert.equal(html.split(imageDataUrl).length - 1, 2);
  assert.match(html, /width="320"/);
  assert.match(html, /width="120" height="80"/);
  assert.match(html, /之前/);
  assert.match(html, /中间/);
  assert.match(html, /之后/);
  assert.deepEqual(vault.reads, ['附件/知识 图.png']);
});

test('leaves wiki image syntax inside inline code and fenced code intact', async () => {
  const vault = createVault({ '附件/知识 图.png': {} });
  const html = await renderMarkdownToHtml(
    '`![[知识 图.png|320]]`\n\n```md\n![[知识 图.png|120x80]]\n![example](../附件/知识%20图.png)\n```\n\n![[知识 图.png]]',
    vault.context,
  );

  assert.match(html, /<code>!\[\[知识 图\.png\|320\]\]<\/code>/);
  assert.match(html, /<pre><code class="language-md">!\[\[知识 图\.png\|120x80\]\]/);
  assert.match(html, /!\[example\]\(\.\.\/附件\/知识%20图\.png\)/);
  assert.equal(html.split(imageDataUrl).length - 1, 1);
  assert.deepEqual(vault.reads, ['附件/知识 图.png']);
});

test('preserves ordinary wiki links and note transclusions alongside images', async () => {
  const vault = createVault({ '附件/知识 图.png': {}, '课程/另一篇笔记.md': {} });
  const html = await renderMarkdownToHtml(
    '[[另一篇笔记#标题|阅读笔记]] ![[另一篇笔记.md]] ![[知识 图.png|流程图]]',
    vault.context,
  );

  assert.match(html, /\[\[另一篇笔记#标题\|阅读笔记\]\]/);
  assert.match(html, /!\[\[另一篇笔记\.md\]\]/);
  assert.match(html, /alt="流程图"/);
  assert.ok(html.includes(imageDataUrl));
  assert.equal(vault.warnings.length, 0);
});

test('preserves remote, protocol relative and data images without attempting vault reads', async () => {
  const vault = createVault({});
  const html = await renderMarkdownToHtml(
    `![remote](https://example.com/image.png?q=1#view)\n\n<img src="//example.com/image.png">\n\n<img src="${imageDataUrl}">`,
    vault.context,
  );

  assert.match(html, /https:\/\/example.com\/image.png\?q=1#view/);
  assert.match(html, /src="\/\/example.com\/image.png"/);
  assert.ok(html.includes(imageDataUrl));
  assert.equal(vault.lookups.length, 0);
  assert.equal(vault.reads.length, 0);
});

test('reuses unchanged attachment bytes and invalidates them after a file modification', async () => {
  const vault = createVault({ '附件/知识 图.png': {} });
  await renderMarkdownToHtml('![[知识 图.png]]', vault.context);
  await renderMarkdownToHtml('![same](<../附件/知识 图.png>)', vault.context);
  assert.equal(vault.reads.length, 1);

  const file = vault.files.get('附件/知识 图.png');
  file.stat.mtime += 1;
  file.bytes = Buffer.from(imageBytes);
  file.bytes[file.bytes.length - 1] ^= 1;
  const html = await renderMarkdownToHtml('![[知识 图.png]]', vault.context);
  assert.equal(vault.reads.length, 2);
  assert.ok(html.includes(`data:image/png;base64,${file.bytes.toString('base64')}`));
});

test('keeps image caches isolated between vaults and concurrent renders', async () => {
  const first = createVault({ '附件/知识 图.png': {} });
  const second = createVault({ '附件/知识 图.png': { bytes: Buffer.from('other vault') } });
  const [one, two] = await Promise.all([
    renderMarkdownToHtml('![[知识 图.png]]', first.context),
    renderMarkdownToHtml('![[知识 图.png]]', second.context),
  ]);

  assert.ok(one.includes(imageDataUrl));
  assert.ok(two.includes(`data:image/png;base64,${Buffer.from('other vault').toString('base64')}`));
  assert.equal(first.reads.length, 1);
  assert.equal(second.reads.length, 1);
});

test('shares an in-flight attachment read between preview and export', async () => {
  const vault = createVault({ '附件/知识 图.png': {} });
  const [preview, exported] = await Promise.all([
    renderMarkdownToHtml('![[知识 图.png]]', vault.context),
    renderMarkdownToHtml('![diagram](<../附件/知识 图.png>)', vault.context),
  ]);

  assert.ok(preview.includes(imageDataUrl));
  assert.ok(exported.includes(imageDataUrl));
  assert.equal(vault.reads.length, 1);
});

test('retains missing image placeholders, body text and warnings', async () => {
  const vault = createVault({});
  const html = await renderMarkdownToHtml(
    '正文必须保留\n\n![缺失图](missing.png)\n\n![[另一张.png|320]]',
    vault.context,
  );

  assert.match(html, /正文必须保留/);
  assert.match(html, /src="missing.png" alt="缺失图"/);
  assert.match(html, /src="另一张.png" alt="另一张.png" width="320"/);
  assert.deepEqual(vault.warnings.map(warning => warning.reason), ['not-found', 'not-found']);
  assert.equal(vault.reads.length, 0);
});

test('preserves unsupported image sources with a warning instead of reading arbitrary files', async () => {
  const vault = createVault({ '附件/document.pdf': {} });
  const html = await renderMarkdownToHtml('正文 <img src="../附件/document.pdf">', vault.context);

  assert.match(html, /正文/);
  assert.match(html, /src="\.\.\/附件\/document.pdf"/);
  assert.equal(vault.warnings[0].reason, 'unsupported');
  assert.equal(vault.reads.length, 0);
});

test('keeps the document usable when an attachment read fails and retries on the next render', async () => {
  const vault = createVault({ '附件/知识 图.png': { error: new Error('temporarily unavailable') } });
  const failed = await renderMarkdownToHtml('前文 ![[知识 图.png]] 后文', vault.context);
  assert.match(failed, /前文/);
  assert.match(failed, /后文/);
  assert.match(failed, /src="知识 图.png"/);
  assert.equal(vault.warnings[0].reason, 'read-failed');

  vault.files.get('附件/知识 图.png').error = undefined;
  const retried = await renderMarkdownToHtml('![[知识 图.png]]', vault.context);
  assert.ok(retried.includes(imageDataUrl));
  assert.equal(vault.reads.length, 2);
});

test('resolves percent encoded URL reserved characters as part of the attachment name', async () => {
  const vault = createVault({ '附件/进度 #1 100%.png': {} });
  const html = await renderMarkdownToHtml(
    '![进度](../附件/进度%20%231%20100%25.png)',
    vault.context,
  );

  assert.ok(html.includes(imageDataUrl));
  assert.deepEqual(vault.reads, ['附件/进度 #1 100%.png']);
});

test('keeps the existing context-free renderer compatible with Markdown and code', async () => {
  const html = await renderMarkdownToHtml('# 标题\n\n![image](relative.png)\n\n`![[example.png]]`\n\n- [x] checked');
  assert.match(html, /<h1>标题<\/h1>/);
  assert.match(html, /src="relative.png"/);
  assert.match(html, /<code>!\[\[example.png\]\]<\/code>/);
  assert.match(html, /type="checkbox"/);
});

test('hides closed YAML frontmatter only at the document start, including BOM and Windows newlines', async () => {
  const html = await renderMarkdownToHtml(
    '\uFEFF---\r\ntitle: 隐藏标题\r\ntags: [private]\r\n---\r\n# 可见标题\r\n\r\n正文\r\n\r\n---\r\n\r\n分隔线后的正文',
  );

  assert.doesNotMatch(html, /隐藏标题|private|tags:|title:/);
  assert.match(html, /<h1>可见标题<\/h1>/);
  assert.match(html, /<hr>/);
  assert.match(html, /分隔线后的正文/);
});

test('accepts the YAML end marker and an empty frontmatter block', async () => {
  const endMarker = await renderMarkdownToHtml('---\ntitle: 隐藏标题\n...\n# 正文');
  const empty = await renderMarkdownToHtml('---\n---\n# 正文');

  assert.doesNotMatch(endMarker, /隐藏标题/);
  assert.equal(endMarker, '<h1>正文</h1>');
  assert.equal(empty, '<h1>正文</h1>');
});

test('retains unclosed leading separators, separators in the body, and frontmatter examples in code', async () => {
  const unclosed = await renderMarkdownToHtml('---\n这是一段普通正文');
  const body = await renderMarkdownToHtml('# 正文\n\n---\n\ntitle: 可见内容\n\n---');
  const code = await renderMarkdownToHtml('```yaml\n---\ntitle: 示例\n---\n```');

  assert.match(unclosed, /<hr>/);
  assert.match(unclosed, /普通正文/);
  assert.equal(body.split('<hr>').length - 1, 2);
  assert.match(body, /可见内容/);
  assert.match(code, /<pre><code class="language-yaml">---\ntitle: 示例\n---/);
});

test('bounds cached image bytes and evicts the least recently used attachment first', async () => {
  const large = { stat: { mtime: 1, size: 12 * 1024 * 1024 } };
  const vault = createVault({ '附件/a.png': large, '附件/b.png': large, '附件/c.png': large });
  await renderMarkdownToHtml('![[a.png]] ![[b.png]]', vault.context);
  await renderMarkdownToHtml('![[a.png]]', vault.context);
  await renderMarkdownToHtml('![[c.png]]', vault.context);
  assert.deepEqual(vault.reads, ['附件/a.png', '附件/b.png', '附件/c.png']);

  await renderMarkdownToHtml('![[a.png]] ![[b.png]]', vault.context);
  assert.deepEqual(vault.reads.slice(3), ['附件/b.png'], 'the recently used image stays cached');
});

test('renders Windows line endings exactly like Unix line endings', async () => {
  const markdown = '---\ntitle: 隐藏\n---\n# 标题\n\n```js\nif (a) {\n    run();\n}\n```\n\n段落一\n段落二\n\n| 列 | 值 |\n| --- | --- |\n| a | 1 |\n\n$$\nx^2\n$$\n';
  const unix = await renderMarkdownToHtml(markdown);
  const windows = await renderMarkdownToHtml(markdown.replace(/\n/g, '\r\n'));
  assert.equal(windows.replace(/\r\n/g, '\n'), unix);
  assert.match(unix, /<pre><code class="language-js">if \(a\) \{\n    run\(\);\n\}/);
  assert.doesNotMatch(unix, /隐藏/);
});

test('drops scripts, event handlers and script URLs while keeping ordinary raw HTML', async () => {
  const html = await renderMarkdownToHtml([
    '正文<script>alert(1)</script>',
    '',
    '<img src="https://example.com/a.png" onerror="alert(2)" alt="图"> <a href=" java\tscript:alert(3)" title="t">链接</a> <a href="https://example.com">外链</a>',
    '',
    '<details open><summary>概要</summary>内容</details>',
    '',
    '<iframe src="https://www.youtube.com/embed/x" srcdoc="<script>alert(4)</script>"></iframe><meta http-equiv="refresh" content="0;url=https://example.com">',
    '',
    '<span style="color:red" data-note="1">红字</span>',
  ].join('\n'));

  assert.doesNotMatch(html, /<script|onerror|javascript|srcdoc|http-equiv/i);
  assert.match(html, /<img src="https:\/\/example.com\/a.png" alt="图">/);
  assert.match(html, /<a title="t">链接<\/a>/);
  assert.match(html, /<a href="https:\/\/example.com">外链<\/a>/);
  assert.match(html, /<details open><summary>概要<\/summary>内容<\/details>/);
  assert.match(html, /<iframe src="https:\/\/www.youtube.com\/embed\/x"><\/iframe>/);
  assert.match(html, /<span style="color:red" data-note="1">红字<\/span>/);
});

test('styles the page with each template once and shows math through native MathML', async () => {
  const html = await renderMarkdownToHtml('行内 $E=mc^2$\n\n$$\n\\frac{a}{b}\n$$');
  const page = applyTemplate(html, 'wechat-basic-simple');

  assert.match(html, /<math xmlns="http:\/\/www.w3.org\/1998\/Math\/MathML"/);
  assert.match(html, /class="katex-display"/);
  assert.equal(page.split(WECHAT_BASE_CSS).length - 1, 1, 'base CSS must not be repeated');
  assert.match(page, /\.katex-html \{ display: none; \}/, 'KaTeX HTML needs fonts the page does not ship');
  assert.match(page, /\.katex-display, \.katex-display > \.katex \{ display: block; \}/);
  assert.match(page, /<html lang="zh-CN">/, 'Chinese glyph fallbacks need a language hint on Windows');

  const legacy = { ...getTemplateById('wechat-basic-simple'), css: '.wechat-article p { color: red; }' };
  assert.equal(getTemplateCss(legacy), `${WECHAT_BASE_CSS}\n.wechat-article p { color: red; }`);
});
