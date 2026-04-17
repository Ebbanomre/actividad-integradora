import { execSync } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';

const rootDir = process.cwd();
const screenshotsDir = path.join(rootDir, 'screenshots');
mkdirSync(screenshotsDir, { recursive: true });

const output = execSync('npm test', {
  cwd: rootDir,
  encoding: 'utf8',
});

const htmlPath = path.join(screenshotsDir, 'tests-output.html');
const html = `<!doctype html>
<html>
  <body style="margin:0;background:#08131e;color:#d4ffe0;font-family:Consolas, monospace;padding:32px;">
    <h1 style="margin:0 0 18px;color:#ffffff;font-size:28px;">Pruebas pasando</h1>
    <pre style="white-space:pre-wrap;font-size:20px;line-height:1.45;border:2px solid #2f8f57;border-radius:18px;background:#0d1b2a;padding:24px;">${output
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')}</pre>
  </body>
</html>`;

writeFileSync(htmlPath, html);

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1600, height: 1200 } });
await page.goto(`file:///${htmlPath.replaceAll('\\', '/')}`);
await page.screenshot({ path: path.join(screenshotsDir, '04_tests_pasando.png'), fullPage: true });
await browser.close();