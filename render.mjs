// Render frontpage.html to a 1024x1024 entry.png with headless Chromium.
// Usage: node render.mjs [output-path]  (default: entry.png in this directory)
import { chromium } from '/home/hatch/workspace/makefun/tools/node_modules/playwright-core/index.mjs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';
import { statSync } from 'node:fs';

const HERE = dirname(fileURLToPath(import.meta.url));
const target = resolve(process.argv[2] ?? `${HERE}/entry.png`);
const SHELL =
  '/home/hatch/.cache/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-linux64/chrome-headless-shell';

const browser = await chromium.launch({ executablePath: SHELL, args: ['--no-sandbox'] });
try {
  const page = await browser.newPage({ viewport: { width: 1024, height: 1024 }, deviceScaleFactor: 1 });
  const problems = [];
  page.on('console', (msg) => { if (msg.type() === 'error') problems.push(msg.text()); });
  page.on('pageerror', (err) => problems.push(String(err)));
  await page.goto(`file://${HERE}/frontpage.html`, { waitUntil: 'load' });
  await page.waitForTimeout(500);
  await page.screenshot({ path: target, clip: { x: 0, y: 0, width: 1024, height: 1024 } });
  if (problems.length) {
    console.error('page problems:', problems);
    process.exitCode = 1;
  }
} finally {
  await browser.close();
}
const bytes = statSync(target).size;
console.log(`wrote ${target} (${bytes.toLocaleString('en-US')} bytes)`);
