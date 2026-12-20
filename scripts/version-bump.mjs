// Sync manifest.json and versions.json with the version in package.json (used by the "version" script).
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const projectDir = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const readJson = (file) => JSON.parse(readFileSync(join(projectDir, file), 'utf8'));
const writeJson = (file, value) => writeFileSync(join(projectDir, file), `${JSON.stringify(value, null, 2)}\n`, 'utf8');

const { version } = readJson('package.json');
const manifest = readJson('manifest.json');
manifest.version = version;
writeJson('manifest.json', manifest);

// Obsidian reads versions.json to offer older app versions a compatible plugin release.
const versions = existsSync(join(projectDir, 'versions.json')) ? readJson('versions.json') : {};
versions[version] = manifest.minAppVersion;
writeJson('versions.json', versions);
console.log(`manifest.json and versions.json updated to ${version}`);
