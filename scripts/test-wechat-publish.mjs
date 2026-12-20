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
  ...['PROGRAMFILES(X86)', 'PROGRAMFILES', 'LOCALAPPDATA'].flatMap((variable) => process.env[variable] ? [
    join(process.env[variable], 'Microsoft/Edge/Application/msedge.exe'),
    join(process.env[variable], 'Google/Chrome/Application/chrome.exe'),
  ] : []),
].find((candidate) => candidate && existsSync(candidate));

// 1x1 PNG
const PNG = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==';

function runBrowserChecks() {
  const fixtureDir = mkdtempSync(join(tmpdir(), 'obsidian-press-publish-test-'));
  try {
    const { outputFiles } = buildSync({
      entryPoints: [resolve(projectDir, 'src/services/wechatPublisher.ts')],
      bundle: true,
      platform: 'browser',
      format: 'iife',
      globalName: 'publisher',
      write: false,
    });
    const fixtureScript = `
      (async () => {
        const results = {};
        const encode = (value) => new TextEncoder().encode(JSON.stringify(value)).buffer;
        const pngBytes = Uint8Array.from(atob(${JSON.stringify(PNG)}), c => c.charCodeAt(0)).buffer;
        const makeHttp = (overrides = {}) => {
          const calls = [];
          const http = async (request) => {
            calls.push(request);
            const path = new URL(request.url).pathname;
            const body = overrides[path] ?? ({
              '/cgi-bin/stable_token': { access_token: 'TOKEN', expires_in: 7200 },
              '/cgi-bin/media/uploadimg': { url: 'http://mmbiz.qpic.cn/uploaded/' + calls.length },
              '/cgi-bin/material/add_material': { media_id: 'COVER_ID' },
              '/cgi-bin/draft/add': { media_id: 'DRAFT_ID' },
            })[path];
            if (path === '/remote.png') return { status: 200, arrayBuffer: pngBytes, headers: { 'Content-Type': 'image/png' } };
            return { status: 200, arrayBuffer: encode(body), headers: {} };
          };
          return { http, calls };
        };

        const ok = makeHttp();
        const html = '<section style="color:red"><p>正文</p>'
          + '<img src="data:image/png;base64,${PNG}"><img src="data:image/png;base64,${PNG}">'
          + '<img src="https://example.com/remote.png"><img src="https://mmbiz.qpic.cn/existing.png"></section>';
        const result = await new publisher.WeChatPublisher(ok.http, { appId: 'wx1', appSecret: 's1' })
          .publishDraft({ title: '标题', author: '作者', html });
        const draftCall = ok.calls.find(call => call.url.includes('/draft/add'));
        const article = JSON.parse(draftCall.body).articles[0];
        const multipart = ok.calls.find(call => call.url.includes('/media/uploadimg'));
        results.ok = {
          result,
          paths: ok.calls.map(call => new URL(call.url).pathname),
          tokenOnDraft: new URL(draftCall.url).searchParams.get('access_token'),
          coverQuery: new URL(ok.calls.find(call => call.url.includes('add_material')).url).search,
          article,
          multipartType: multipart.contentType,
          multipartHead: new TextDecoder().decode(new Uint8Array(multipart.body).slice(0, 160)),
        };

        const errors = {};
        for (const [name, setup] of Object.entries({
          ip: [{ '/cgi-bin/stable_token': { errcode: 40164, errmsg: 'invalid ip' } }, { appId: 'wx2', appSecret: 's2' }, html],
          noImage: [{}, { appId: 'wx3', appSecret: 's3' }, '<p>无图</p>'],
          noCredentials: [{}, { appId: '', appSecret: '' }, html],
        })) {
          try {
            await new publisher.WeChatPublisher(makeHttp(setup[0]).http, setup[1]).publishDraft({ title: 't', html: setup[2] });
            errors[name] = 'resolved';
          } catch (error) {
            errors[name] = String(error.message);
          }
        }
        results.errors = errors;

        const cached = makeHttp();
        const client = new publisher.WeChatPublisher(cached.http, { appId: 'wx4', appSecret: 's4' });
        await client.publishDraft({ title: 'a', html });
        await client.publishDraft({ title: 'b', html });
        results.tokenRequests = cached.calls.filter(call => call.url.includes('stable_token')).length;

        document.documentElement.setAttribute('data-results', encodeURIComponent(JSON.stringify(results)));
      })().catch(error => document.documentElement.setAttribute('data-error', String(error && error.stack || error)));
    `;
    const fixturePath = join(fixtureDir, 'index.html');
    writeFileSync(fixturePath, `<!DOCTYPE html><meta charset="UTF-8"><script>${outputFiles[0].text}</script><script>${fixtureScript}</script>`, 'utf8');
    const dom = execFileSync(browser, [
      '--headless', '--disable-gpu', '--no-first-run', '--no-default-browser-check',
      ...(process.platform === 'linux' ? ['--no-sandbox'] : []),
      `--user-data-dir=${join(fixtureDir, 'profile')}`,
      '--virtual-time-budget=3000', '--dump-dom', pathToFileURL(fixturePath).href,
    ], { encoding: 'utf8', timeout: 20000, maxBuffer: 2 * 1024 * 1024, stdio: ['ignore', 'pipe', 'pipe'] });
    const match = dom.match(/data-results="([^"]+)"/);
    assert.ok(match, `Browser checks did not finish: ${dom.match(/data-error="([^"]*)"/)?.[1] || dom.slice(-1000)}`);
    return JSON.parse(decodeURIComponent(match[1]));
  } finally {
    rmSync(fixtureDir, { recursive: true, force: true });
  }
}

const results = browser ? runBrowserChecks() : null;
const options = { skip: !browser && 'Set OBSIDIAN_PRESS_BROWSER to a Chromium browser executable to run publisher checks' };

test('uploads each distinct non-WeChat image once, then the cover, then creates the draft', options, () => {
  assert.deepEqual(results.ok.paths, [
    '/cgi-bin/stable_token',
    '/cgi-bin/media/uploadimg',
    '/remote.png',
    '/cgi-bin/media/uploadimg',
    '/cgi-bin/material/add_material',
    '/cgi-bin/draft/add',
  ]);
  assert.deepEqual(results.ok.result, { mediaId: 'DRAFT_ID', uploadedImages: 2 });
  assert.equal(results.ok.tokenOnDraft, 'TOKEN');
  assert.equal(results.ok.coverQuery, '?type=image&access_token=TOKEN');
});

test('rewrites image sources and keeps inline styles in the draft content', options, () => {
  const { article } = results.ok;
  assert.equal(article.title, '标题');
  assert.equal(article.author, '作者');
  assert.equal(article.thumb_media_id, 'COVER_ID');
  assert.match(article.content, /style="color:red"/);
  assert.doesNotMatch(article.content, /data:image|example\.com/);
  assert.match(article.content, /https:\/\/mmbiz\.qpic\.cn\/existing\.png/);
});

test('sends images as multipart form data in the media field', options, () => {
  assert.match(results.ok.multipartType, /^multipart\/form-data; boundary=/);
  assert.match(results.ok.multipartHead, /name="media"; filename="image\.png"\r\nContent-Type: image\/png/);
});

test('explains common failures in Chinese', options, () => {
  assert.match(results.errors.ip, /IP 白名单.*40164/);
  assert.match(results.errors.noImage, /封面/);
  assert.match(results.errors.noCredentials, /AppID/);
});

test('reuses the access token across publishes', options, () => {
  assert.equal(results.tokenRequests, 1);
});
