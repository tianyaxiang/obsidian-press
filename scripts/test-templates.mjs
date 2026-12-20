import assert from 'node:assert/strict';
import { dirname, resolve } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { buildSync } from 'esbuild';

const projectDir = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const { outputFiles } = buildSync({
  stdin: {
    contents: `export { getAllWeChatTemplates, WECHAT_BASE_CSS } from './src/templates';
      export { CATEGORY_LABELS } from './src/services/templateManager';`,
    resolveDir: projectDir,
  },
  bundle: true,
  platform: 'node',
  format: 'esm',
  write: false,
});
const { getAllWeChatTemplates, WECHAT_BASE_CSS, CATEGORY_LABELS } = await import(
  `data:text/javascript;base64,${Buffer.from(outputFiles[0].text).toString('base64')}`
);
const templates = getAllWeChatTemplates();

// macOS-only Chinese fonts and the Windows fonts that must accompany them (see AGENTS.md).
const WINDOWS_EQUIVALENTS = [
  [/^(?:PingFang SC|Hiragino Sans GB|Heiti SC|STHeiti)$/i, ['Microsoft YaHei', 'Microsoft YaHei UI']],
  [/^(?:Songti SC|STSong|Hiragino Mincho ProN)$/i, ['SimSun', 'NSimSun', '宋体']],
  [/^(?:Kaiti SC|STKaiti)$/i, ['KaiTi', '楷体']],
  [/^STFangsong$/i, ['FangSong', '仿宋']],
];

function missingWindowsFonts(stack) {
  const fonts = stack.split(',').map(font => font.trim().replace(/^["']|["']$/g, ''));
  const has = names => fonts.some(font => names.some(name => font.toLowerCase() === name.toLowerCase()));
  const missing = WINDOWS_EQUIVALENTS
    .filter(([pattern, windows]) => fonts.some(font => pattern.test(font)) && !has(windows))
    .map(([, windows]) => windows[0]);
  const generic = fonts[fonts.length - 1];
  if (fonts.length > 1) {
    if (generic === 'monospace' && !has(['Consolas', 'Courier New'])) missing.push('Consolas');
    if (generic === 'sans-serif' && !has(['Microsoft YaHei', 'Microsoft YaHei UI'])) missing.push('Microsoft YaHei');
    if (generic === 'serif' && !has(['SimSun', 'NSimSun', '宋体', 'Microsoft YaHei'])) missing.push('SimSun');
  }
  return missing;
}

test('every template font stack names Windows fonts next to macOS fonts', () => {
  const problems = [];
  for (const { id, css } of [{ id: 'base', css: WECHAT_BASE_CSS }, ...templates]) {
    for (const [, stack] of css.matchAll(/font-family:\s*([^;}]+)/g)) {
      const missing = missingWindowsFonts(stack.replace(/\s*!important\s*$/, ''));
      if (missing.length) problems.push(`${id}: "${stack.trim()}" lacks ${missing.join(', ')}`);
    }
  }
  assert.deepEqual(problems, []);
});

test('every CSS counter shown by a template is incremented, so numbers do not stay at 0', () => {
  const problems = [];
  for (const { id, css } of templates) {
    for (const name of new Set([...css.matchAll(/counter\(\s*([\w-]+)/g)].map(match => match[1]))) {
      if (!new RegExp(`counter-increment:[^;}]*(?:^|[\\s:])${name}(?![\\w-])`).test(css)) problems.push(`${id}: ${name}`);
    }
  }
  assert.deepEqual(problems, []);
});

test('template ids are unique and every category has a Chinese label', () => {
  const ids = templates.map(template => template.id);
  assert.equal(new Set(ids).size, ids.length);
  assert.deepEqual(templates.filter(template => !CATEGORY_LABELS[template.category]).map(template => template.id), []);
});
