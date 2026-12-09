import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, readdirSync, renameSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const extension = join(root, 'extension');
const dist = join(root, 'dist');
const manifest = JSON.parse(readFileSync(join(extension, 'manifest.json'), 'utf8'));
const filename = `tab-links-${manifest.version}.zip`;

const locales = readdirSync(join(extension, '_locales'), { withFileTypes: true })
  .filter(entry => entry.isDirectory())
  .map(entry => `_locales/${entry.name}/messages.json`)
  .sort();
const icons = readdirSync(join(extension, 'icons'), { withFileTypes: true })
  .filter(entry => entry.isFile() && entry.name.endsWith('.png'))
  .map(entry => `icons/${entry.name}`)
  .sort();
const packageFiles = [
  'manifest.json',
  'background.js',
  'offscreen.html', 'offscreen.js',
  'popup.html', 'popup.css', 'popup.js',
  'urls.js',
  ...locales, ...icons,
];

mkdirSync(dist, { recursive: true });
const staging = mkdtempSync(join(dist, '.package-'));
try {
  const archive = join(staging, filename);
  execFileSync('zip', ['-q', '-X', '-MM', archive, ...packageFiles], { cwd: extension, stdio: 'inherit' });
  // Replace the previous ZIP only after the new archive is complete.
  renameSync(archive, join(dist, filename));
} finally {
  rmSync(staging, { recursive: true, force: true });
}

console.log(`dist/${filename}\n${packageFiles.join('\n')}`);
