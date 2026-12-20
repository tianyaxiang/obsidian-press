import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { inflateRawSync } from 'node:zlib';
import { createZip, crc32 } from './zip.mjs';

const projectDir = resolve(dirname(fileURLToPath(import.meta.url)), '..');

function readZip(buffer) {
  const end = buffer.lastIndexOf(Buffer.from([0x50, 0x4b, 0x05, 0x06]));
  assert.ok(end >= 0, 'end of central directory');
  const entries = [];
  let offset = buffer.readUInt32LE(end + 16);
  for (let index = 0; index < buffer.readUInt16LE(end + 10); index++) {
    assert.equal(buffer.readUInt32LE(offset), 0x02014b50);
    const nameLength = buffer.readUInt16LE(offset + 28);
    const localOffset = buffer.readUInt32LE(offset + 42);
    assert.equal(buffer.readUInt32LE(localOffset), 0x04034b50);
    const dataStart = localOffset + 30 + buffer.readUInt16LE(localOffset + 26) + buffer.readUInt16LE(localOffset + 28);
    entries.push({
      name: buffer.toString('utf8', offset + 46, offset + 46 + nameLength),
      flags: buffer.readUInt16LE(offset + 8),
      method: buffer.readUInt16LE(offset + 10),
      crc: buffer.readUInt32LE(offset + 16),
      size: buffer.readUInt32LE(offset + 24),
      data: inflateRawSync(buffer.subarray(dataStart, dataStart + buffer.readUInt32LE(offset + 20))),
    });
    offset += 46 + nameLength + buffer.readUInt16LE(offset + 30) + buffer.readUInt16LE(offset + 32);
  }
  return entries;
}

// A throwaway copy of the plugin, so packaging can run for real without touching releases/.
function createProject({ packageVersion = '1.2.3', manifestVersion = '1.2.3', versions } = {}) {
  const dir = mkdtempSync(join(tmpdir(), 'obsidian-press-release-'));
  mkdirSync(join(dir, 'scripts'));
  for (const script of ['zip.mjs', 'package-release.mjs', 'version-bump.mjs']) {
    copyFileSync(join(projectDir, 'scripts', script), join(dir, 'scripts', script));
  }
  writeFileSync(join(dir, 'package.json'), JSON.stringify({ version: packageVersion }));
  writeFileSync(join(dir, 'manifest.json'), JSON.stringify({ id: 'obsidian-press', version: manifestVersion, minAppVersion: '1.4.0' }, null, 2));
  if (versions) writeFileSync(join(dir, 'versions.json'), JSON.stringify(versions));
  writeFileSync(join(dir, 'main.js'), 'module.exports = "插件";\n');
  writeFileSync(join(dir, 'styles.css'), '.op {}\n');
  const run = script => spawnSync(process.execPath, [join(dir, 'scripts', script)], { cwd: tmpdir(), encoding: 'utf8' });
  return { dir, run, cleanup: () => rmSync(dir, { recursive: true, force: true }) };
}

test('computes the standard CRC-32 check value', () => {
  assert.equal(crc32(Buffer.from('123456789')), 0xcbf43926);
});

test('writes a deflate zip whose UTF-8 entries inflate to the original bytes', () => {
  const files = [
    { name: 'main.js', data: Buffer.from('console.log("插件");\n'.repeat(200)) },
    { name: '中文/空文件.css', data: Buffer.alloc(0) },
  ];
  const entries = readZip(createZip(files.map(file => ({ ...file, modified: new Date(2026, 9, 27, 8, 30, 10) }))));
  assert.deepEqual(entries.map(entry => entry.name), files.map(file => file.name));
  entries.forEach((entry, index) => {
    assert.equal(entry.flags & 0x0800, 0x0800, 'UTF-8 names');
    assert.equal(entry.method, 8);
    assert.equal(entry.size, files[index].data.length);
    assert.equal(entry.crc, crc32(files[index].data));
    assert.deepEqual(entry.data, files[index].data);
  });
});

test('packages the three plugin files without shell tools, from any working directory', () => {
  const project = createProject();
  try {
    const result = project.run('package-release.mjs');
    assert.equal(result.status, 0, result.stderr);
    const releaseDir = join(project.dir, 'releases', 'obsidian-press-v1.2.3');
    const entries = readZip(readFileSync(`${releaseDir}.zip`));
    assert.deepEqual(entries.map(entry => entry.name), ['main.js', 'manifest.json', 'styles.css']);
    for (const entry of entries) {
      assert.deepEqual(entry.data, readFileSync(join(project.dir, entry.name)));
      assert.deepEqual(readFileSync(join(releaseDir, entry.name)), entry.data);
    }
  } finally {
    project.cleanup();
  }
});

test('refuses to package mismatched package.json and manifest.json versions', () => {
  const project = createProject({ manifestVersion: '1.2.2' });
  try {
    const result = project.run('package-release.mjs');
    assert.notEqual(result.status, 0);
    assert.match(result.stderr, /1\.2\.3.*1\.2\.2/);
    assert.equal(existsSync(join(project.dir, 'releases')), false);
  } finally {
    project.cleanup();
  }
});

test('syncs manifest.json and versions.json with package.json, keeping earlier releases', () => {
  const project = createProject({ manifestVersion: '1.2.2', versions: { '1.2.2': '1.4.0' } });
  try {
    const result = project.run('version-bump.mjs');
    assert.equal(result.status, 0, result.stderr);
    const read = file => JSON.parse(readFileSync(join(project.dir, file), 'utf8'));
    assert.equal(read('manifest.json').version, '1.2.3');
    assert.deepEqual(read('versions.json'), { '1.2.2': '1.4.0', '1.2.3': '1.4.0' });
  } finally {
    project.cleanup();
  }
});

test('package scripts avoid POSIX-only shell syntax and only run files that exist', () => {
  const { scripts } = JSON.parse(readFileSync(join(projectDir, 'package.json'), 'utf8'));
  for (const [name, command] of Object.entries(scripts)) {
    // cmd.exe has no mkdir -p/cp/rm/zip, expands %VAR% instead of $VAR, and does not treat ' as a quote.
    assert.doesNotMatch(command, /\b(?:mkdir\s+-p|cp|mv|rm|zip|cat|ln|cd|export)\s|\$\w|'|;\s/, `${name}: ${command}`);
    for (const [, script] of command.matchAll(/\bnode\s+(\S+\.m?js)\b/g)) {
      assert.ok(existsSync(join(projectDir, script)), `${name} runs a missing file: ${script}`);
    }
  }
});
