#!/usr/bin/env node
import { cp, mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const [command, directory = 'youtube-agent-crew', ...extra] = process.argv.slice(2);
const usage = 'Usage: youtube-agent-crew init [new-folder]';

async function main() {
  if (!command || command === '--help' || command === '-h') {
    console.log(usage);
    return;
  }
  if (command !== 'init' || extra.length || directory.startsWith('-')) {
    throw new Error(usage);
  }
  const target = path.resolve(directory);
  const relative = path.relative(root, target);
  if (!relative || (!relative.startsWith('..' + path.sep) && relative !== '..' && !path.isAbsolute(relative))) {
    throw new Error('Choose a destination outside the installer source directory.');
  }
  const manifest = JSON.parse(await readFile(path.join(root, 'package.json'), 'utf8'));
  try {
    await mkdir(target);
  } catch (error) {
    if (error.code === 'EEXIST') throw new Error('That folder already exists. Choose a new folder.');
    throw error;
  }
  for (const entry of manifest.files) {
    if (entry === 'bin') continue;
    await cp(path.join(root, entry), path.join(target, entry), { recursive: true, force: false, errorOnExist: true });
  }
  await writeFile(path.join(target, '.gitignore'), '/work/\n/voice.md\n__pycache__/\n*.py[cod]\n', { flag: 'wx' });
  console.log(`YouTube Agent Crew is ready in ${target}\nOpen that folder in your assistant. See README.md for your first prompt.`);
}

main().catch(error => {
  console.error(error.message);
  process.exitCode = 1;
});
