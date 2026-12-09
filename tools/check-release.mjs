import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const extension = join(root, 'extension');
const storeImages = join(root, 'store/images');
const manifest = JSON.parse(readFileSync(join(extension, 'manifest.json'), 'utf8'));
const permissions = ['clipboardWrite', 'contextMenus', 'offscreen', 'tabs'];
const icons = {
  16: 'icons/icon-16.png', 32: 'icons/icon-32.png',
  48: 'icons/icon-48.png', 128: 'icons/icon-128.png',
};

assert.equal(manifest.manifest_version, 3, 'manifest_version');
assert.match(manifest.version ?? '', /^(?:0|[1-9]\d{0,4})(?:\.(?:0|[1-9]\d{0,4})){0,3}$/, 'version');
const versionParts = manifest.version.split('.').map(Number);
assert.ok(versionParts.some(part => part > 0) && versionParts.every(part => part <= 65535), 'version');
assert.equal(manifest.minimum_chrome_version, '116', 'minimum_chrome_version');
assert.equal(manifest.default_locale, 'en', 'default_locale');
assert.equal(manifest.name, '__MSG_extensionName__', 'name');
assert.equal(manifest.description, '__MSG_extensionDescription__', 'description');
assert.deepEqual(manifest.icons, icons, 'manifest.icons');
assert.deepEqual(manifest.action.default_icon, { 16: icons[16], 32: icons[32] }, 'action.default_icon');
assert.equal(manifest.background.service_worker, 'background.js', 'background.service_worker');
assert.equal(manifest.action.default_popup, 'popup.html', 'action.default_popup');
assert.deepEqual([...manifest.permissions].sort(), permissions, 'permissions');
for (const field of ['optional_permissions', 'host_permissions', 'optional_host_permissions', 'content_scripts']) {
  assert.ok(!Object.hasOwn(manifest, field), `Unexpected manifest field: ${field}`);
}
console.log(`OK manifest ${manifest.version} · MV3 · Chrome ${manifest.minimum_chrome_version}+ · 4 permissions`);

// Reuse the tests that check every locale's keys, placeholders, lengths and listing text.
const localeTests = spawnSync(process.execPath, ['--test', 'tests/locales.test.js'], { cwd: root, encoding: 'utf8' });
if (localeTests.error) throw localeTests.error;
assert.equal(localeTests.status, 0, `${localeTests.stdout}${localeTests.stderr}`);
const locales = readdirSync(join(extension, '_locales')).sort();
console.log(`OK ${locales.length} locales · matching keys, names ≤75, descriptions ≤132, listing text matches`);

function checkPng(path, width, height, colorType) {
  const png = readFileSync(path);
  assert.equal(png.subarray(0, 8).toString('hex'), '89504e470d0a1a0a', `${path}: PNG signature`);
  assert.equal(png.toString('ascii', 12, 16), 'IHDR', path);
  assert.equal(png.readUInt32BE(8), 13, `${path}: IHDR length`);
  assert.equal(png.readUInt32BE(16), width, `${path}: width`);
  assert.equal(png.readUInt32BE(20), height, `${path}: height`);
  assert.equal(png.readUInt8(24), 8, `${path}: bits per channel`);
  assert.equal(png.readUInt8(25), colorType, `${path}: expected ${colorType === 2 ? 'RGB without alpha' : 'RGBA'}`);

  let offset = 8;
  while (offset + 12 <= png.length) {
    const chunk = png.toString('ascii', offset + 4, offset + 8);
    offset += 12 + png.readUInt32BE(offset);
    assert.ok(offset <= png.length, `${path}: truncated PNG chunk`);
    if (colorType === 2) assert.notEqual(chunk, 'tRNS', `${path}: transparent color`);
    if (chunk === 'IEND') {
      assert.equal(offset, png.length, `${path}: data after IEND`);
      return;
    }
  }
  assert.fail(`${path}: missing IEND`);
}

for (const [size, path] of Object.entries(icons)) checkPng(join(extension, path), Number(size), Number(size), 6);
const artwork = ['copy', 'open', 'menu', 'dark', 'privacy'];
const screenshots = ['en', 'zh_CN'].flatMap(locale => artwork.map((shot, index) => `${locale}-${index + 1}-${shot}.png`));
const promo = [
  ['promo-small.png', 440, 280],
  ['promo-large.png', 1400, 560],
  ['github-social-preview.png', 1280, 640],
];
assert.deepEqual(
  readdirSync(storeImages).filter(file => !file.startsWith('.')).sort(),
  [...screenshots, ...promo.map(([file]) => file)].sort(),
  'Store artwork files',
);
for (const file of screenshots) checkPng(join(storeImages, file), 1280, 800, 2);
for (const [file, width, height] of promo) checkPng(join(storeImages, file), width, height, 2);
console.log('OK 4 PNG icons · 10 screenshot assets and 3 promo/social assets in RGB without transparency');

const runtimeFiles = ['background.js', 'offscreen.html', 'offscreen.js', 'popup.html', 'popup.css', 'popup.js', 'urls.js'];
const zipPath = join(root, 'dist', `tab-links-${manifest.version}.zip`);
assert.ok(statSync(zipPath, { throwIfNoEntry: false })?.isFile(), 'Run node tools/package.mjs to build the ZIP first');
const bytes = statSync(zipPath).size;
assert.ok(bytes > 0 && bytes <= 2_000_000_000, `ZIP size: ${bytes} bytes`);
execFileSync('unzip', ['-tq', zipPath]);
const entries = execFileSync('unzip', ['-Z1', zipPath], { encoding: 'utf8' }).trim().split('\n');
const expectedEntries = ['manifest.json', ...runtimeFiles, ...Object.values(icons), ...locales.map(locale => `_locales/${locale}/messages.json`)];
assert.deepEqual(entries.sort(), expectedEntries.sort(), 'ZIP entries must match the runtime file list');
for (const file of expectedEntries) {
  const zipped = execFileSync('unzip', ['-p', zipPath, file]);
  assert.ok(zipped.equals(readFileSync(join(extension, file))), `ZIP differs from source: ${file}`);
}
console.log(`OK dist/tab-links-${manifest.version}.zip · ${entries.length} runtime files · ${bytes} bytes · matches extension/`);

// Check the shipped sources. URL parsing and user-initiated tab navigation are allowed.
const forbiddenCode = [
  /\b(?:eval|fetch|XMLHttpRequest|WebSocket)\b/,
  /\b(?:new\s+Function\b|Function\s*\()/,
  /['"`](?:https?:)?\/\/[^\s'"`]+\.(?:[cm]?js|wasm)(?=[?#'"`])/i,
  /\b(?:from|import|importScripts|require|Worker|SharedWorker)\s*\(?\s*['"`](?:https?:)?\/\//i,
  /\bsrc\s*=\s*['"`]?(?:https?:)?\/\//i,
  /\b(?:url\(\s*|@import\s+)['"]?(?:https?:)?\/\//i,
];
for (const file of runtimeFiles) {
  const source = readFileSync(join(extension, file), 'utf8');
  for (const pattern of forbiddenCode) assert.doesNotMatch(source, pattern, file);
  if (!file.endsWith('.html')) continue;
  for (const [, asset] of source.matchAll(/<(?:script|link)\b[^>]*?\b(?:src|href)\s*=\s*['"]([^'"]+)['"]/gi)) {
    assert.ok(runtimeFiles.includes(asset), `${file}: script or stylesheet is not a packaged runtime file: ${asset}`);
  }
}
console.log('OK shipped code · no eval, Function constructor, remote scripts, fetch, XMLHttpRequest or WebSocket');
