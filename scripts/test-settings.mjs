import assert from 'node:assert/strict';
import { dirname, resolve } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import { buildSync } from 'esbuild';

const projectDir = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const { outputFiles } = buildSync({
  entryPoints: [resolve(projectDir, 'src/settings.ts')],
  bundle: true,
  platform: 'node',
  format: 'cjs',
  write: false,
});
const module = { exports: {} };
vm.runInNewContext(outputFiles[0].text, { module, exports: module.exports });
const { DEFAULT_SETTINGS, normalizeSettings } = module.exports;
const plain = (value) => JSON.parse(JSON.stringify(value));

test('restores defaults from missing or malformed saved settings', () => {
  for (const raw of [undefined, null, false, 42, 'invalid', []]) {
    assert.deepEqual(plain(normalizeSettings(raw)), plain(DEFAULT_SETTINGS));
  }
});

test('fills missing nested PDF fields while keeping an older partial configuration', () => {
  const raw = {
    exportTarget: 'pdf',
    pdfSettings: { pageSize: 'Letter', header: '学习资料', margins: { left: 22 } },
  };
  const before = plain(raw);
  const settings = normalizeSettings(raw);

  assert.equal(settings.exportTarget, 'pdf');
  assert.equal(settings.pdfSettings.pageSize, 'Letter');
  assert.equal(settings.pdfSettings.header, '学习资料');
  assert.equal(settings.pdfSettings.customWidth, 210);
  assert.equal(settings.pdfSettings.customHeight, 297);
  assert.deepEqual(plain(settings.pdfSettings.margins), { top: 10, right: 15, bottom: 10, left: 22 });
  assert.deepEqual(raw, before, 'normalization must not mutate saved data');
});

test('keeps normalized settings independent from both defaults and source data', () => {
  const raw = { pdfSettings: { margins: { top: 18 } } };
  const first = normalizeSettings(raw);
  const second = normalizeSettings(raw);
  first.pdfSettings.margins.top = 80;
  first.pdfSettings.header = 'changed';

  assert.equal(second.pdfSettings.margins.top, 18);
  assert.equal(raw.pdfSettings.margins.top, 18);
  assert.equal(DEFAULT_SETTINGS.pdfSettings.margins.top, 10);
  assert.equal(second.pdfSettings.header, '');
  assert.notEqual(first.pdfSettings, second.pdfSettings);
  assert.notEqual(first.pdfSettings.margins, second.pdfSettings.margins);
});

test('validates template, export target and page size against supported values', () => {
  const invalid = normalizeSettings({
    selectedTemplateId: 'removed-template',
    exportTarget: 'html',
    pdfSettings: { pageSize: 'A0' },
  });
  assert.equal(invalid.selectedTemplateId, DEFAULT_SETTINGS.selectedTemplateId);
  assert.equal(invalid.exportTarget, DEFAULT_SETTINGS.exportTarget);
  assert.equal(invalid.pdfSettings.pageSize, DEFAULT_SETTINGS.pdfSettings.pageSize);

  const valid = normalizeSettings({
    selectedTemplateId: 'wechat-classic-blue-pdf',
    exportTarget: 'pdf',
    pdfSettings: { pageSize: 'custom' },
  });
  assert.equal(valid.selectedTemplateId, 'wechat-classic-blue-pdf');
  assert.equal(valid.exportTarget, 'pdf');
  assert.equal(valid.pdfSettings.pageSize, 'custom');
});

test('bounds finite numeric dimensions and margins without accepting numeric strings', () => {
  const settings = normalizeSettings({ pdfSettings: {
    customWidth: 5,
    customHeight: 2000,
    margins: { top: -1, right: 101, bottom: 12.5, left: '20' },
  } });
  assert.equal(settings.pdfSettings.customWidth, 50);
  assert.equal(settings.pdfSettings.customHeight, 1500);
  assert.deepEqual(plain(settings.pdfSettings.margins), { top: 0, right: 100, bottom: 12.5, left: 15 });

  for (const bad of [NaN, Infinity, -Infinity, null, '210', {}, []]) {
    const normalized = normalizeSettings({ pdfSettings: {
      customWidth: bad,
      customHeight: bad,
      margins: { top: bad },
    } });
    assert.equal(normalized.pdfSettings.customWidth, 210);
    assert.equal(normalized.pdfSettings.customHeight, 297);
    assert.equal(normalized.pdfSettings.margins.top, 10);
  }
});

test('accepts text headers and footers and normalizes supported hex colors', () => {
  const settings = normalizeSettings({ pdfSettings: {
    header: '  第一章  ',
    footer: '复习笔记',
    lineColor: '#AbC',
  } });
  assert.equal(settings.pdfSettings.header, '  第一章  ');
  assert.equal(settings.pdfSettings.footer, '复习笔记');
  assert.equal(settings.pdfSettings.lineColor, '#aabbcc');

  for (const lineColor of ['', 'red', '#12345', '#abcdef80', '#123456;display:none', null]) {
    const normalized = normalizeSettings({ pdfSettings: { header: 123, footer: {}, lineColor } });
    assert.equal(normalized.pdfSettings.header, '');
    assert.equal(normalized.pdfSettings.footer, '');
    assert.equal(normalized.pdfSettings.lineColor, DEFAULT_SETTINGS.pdfSettings.lineColor);
  }
  assert.equal(normalizeSettings({ pdfSettings: { lineColor: '#A1B2C3' } }).pdfSettings.lineColor, '#a1b2c3');
});

test('handles malformed nested PDF settings and remains idempotent', () => {
  for (const pdfSettings of [null, [], 'invalid']) {
    assert.deepEqual(plain(normalizeSettings({ pdfSettings })), plain(DEFAULT_SETTINGS));
  }
  for (const margins of [null, [], 'invalid']) {
    const normalized = normalizeSettings({ pdfSettings: { margins } });
    assert.deepEqual(plain(normalized.pdfSettings.margins), plain(DEFAULT_SETTINGS.pdfSettings.margins));
  }
  const normalized = normalizeSettings({ pdfSettings: { customWidth: 123.5, margins: { bottom: 30 } } });
  assert.deepEqual(plain(normalizeSettings(normalized)), plain(normalized));
});

test('keeps trimmed WeChat API credentials and defaults them for older settings', () => {
  assert.deepEqual(plain(normalizeSettings({}).wechatApi), { appId: '', appSecret: '', author: '' });
  const settings = normalizeSettings({ wechatApi: { appId: ' wx123 ', appSecret: 'secret\n', author: 42 } });
  assert.deepEqual(plain(settings.wechatApi), { appId: 'wx123', appSecret: 'secret', author: '' });
});
