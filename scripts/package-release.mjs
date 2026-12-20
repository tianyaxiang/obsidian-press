// Copy the built plugin into releases/ and zip it with Node only, so `pnpm build:zip` also works on Windows.
import { copyFileSync, mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createZip } from './zip.mjs';

const projectDir = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const FILES = ['main.js', 'manifest.json', 'styles.css'];
const readJson = (file) => JSON.parse(readFileSync(join(projectDir, file), 'utf8'));

const { version } = readJson('package.json');
const manifest = readJson('manifest.json');
if (manifest.version !== version) {
  console.error(`package.json (${version}) and manifest.json (${manifest.version}) differ. Run "pnpm run version" first.`);
  process.exit(1);
}

const name = `obsidian-press-v${version}`;
const releaseDir = join(projectDir, 'releases', name);
mkdirSync(releaseDir, { recursive: true });
const entries = FILES.map((file) => {
  const source = join(projectDir, file);
  copyFileSync(source, join(releaseDir, file));
  return { name: file, data: readFileSync(source), modified: statSync(source).mtime };
});
const zipPath = join(projectDir, 'releases', `${name}.zip`);
writeFileSync(zipPath, createZip(entries));
console.log(`Packaged ${relative(projectDir, zipPath)}`);
