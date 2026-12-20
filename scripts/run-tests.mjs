import { readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

const directory = dirname(fileURLToPath(import.meta.url));
const tests = readdirSync(directory).filter(name => /^test-.*\.mjs$/.test(name)).sort();
const result = spawnSync(process.execPath, ['--test', ...tests.map(name => join(directory, name))], { stdio: 'inherit' });
if (result.error) throw result.error;
process.exit(result.status ?? 1);
