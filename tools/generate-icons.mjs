import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { homedir } from 'node:os';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const playwrightPath = process.argv[2] ?? join(homedir(), 'Desktop/codex/Claude-onboarding/tools/node_modules/playwright-core');
const { chromium } = createRequire(import.meta.url)(resolve(playwrightPath));
const iconSizes = [16, 32, 48, 128];

// The headless shell can render these local files in one process under the macOS sandbox.
const browser = await chromium.launch({ headless: true, args: ['--single-process', '--in-process-gpu'] });

try {
  const page = await browser.newPage({ deviceScaleFactor: 1 });
  for (const size of iconSizes) {
    const source = new URL(`../extension/icons/icon-${size}.svg`, import.meta.url);
    const output = new URL(`../extension/icons/icon-${size}.png`, import.meta.url);
    const svg = await readFile(source, 'utf8');
    await page.setViewportSize({ width: size, height: size });
    await page.setContent(`<!doctype html><style>body { margin: 0 } svg { display: block }</style>${svg}`);
    await page.screenshot({ path: fileURLToPath(output), omitBackground: true });
  }
} finally {
  await browser.close();
}
