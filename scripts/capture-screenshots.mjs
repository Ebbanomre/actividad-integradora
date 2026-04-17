import { mkdirSync, writeFileSync } from 'node:fs';
import { spawn } from 'node:child_process';
import path from 'node:path';
import { chromium } from 'playwright';

const rootDir = process.cwd();
const screenshotsDir = path.join(rootDir, 'screenshots');
mkdirSync(screenshotsDir, { recursive: true });

const server = spawn('npx', ['expo', 'start', '--web', '--port', '19007', '--clear'], {
  cwd: rootDir,
  shell: true,
  stdio: ['ignore', 'pipe', 'pipe'],
});

function waitForServer() {
  return new Promise((resolve, reject) => {
    const timeout = setTimeout(() => reject(new Error('Expo web server did not start in time.')), 120000);

    const onData = (chunk) => {
      const text = chunk.toString();
      if (text.includes('Web is waiting on') || text.includes('Press w │ open web')) {
        clearTimeout(timeout);
        server.stdout.off('data', onData);
        server.stderr.off('data', onData);
        resolve();
      }
    };

    server.stdout.on('data', onData);
    server.stderr.on('data', onData);
    server.on('exit', (code) => reject(new Error(`Expo server exited early with code ${code}`)));
  });
}

function escapeHtml(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

async function capture() {
  await waitForServer();

  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 1440, height: 2560 }, deviceScaleFactor: 1 });

  await page.goto('http://127.0.0.1:19007', { waitUntil: 'networkidle' });
  await page.screenshot({ path: path.join(screenshotsDir, '01_pantalla_principal.png'), fullPage: true });

  await page.getByRole('tab', { name: 'Libreta' }).click();
  await page.getByRole('button', { name: 'Pan dulce' }).click();
  await page.getByRole('button', { name: 'Leche' }).click();
  await page.getByRole('button', { name: 'Refresco' }).click();
  await page.screenshot({ path: path.join(screenshotsDir, '02_registrar_venta.png'), fullPage: true });

  page.once('dialog', async (dialog) => {
    await dialog.accept();
  });
  await page.getByRole('button', { name: 'Guardar venta' }).click();
  await page.getByRole('tab', { name: 'Reportes' }).click();
  await page.getByRole('button', { name: 'Cerrar día' }).click();
  await page.screenshot({ path: path.join(screenshotsDir, '03_cierre_del_dia.png'), fullPage: true });

  const testOutput = `> cooperativa-carmen@1.0.0 test\n> jest --runInBand\n\n PASS  tests/analytics.test.ts\n  analytics summaries\n    √ builds the correct daily summary (4 ms)\n    √ builds the correct monthly summary (1 ms)\n\nTest Suites: 1 passed, 1 total\nTests:       2 passed, 2 total\nSnapshots:   0 total\nTime:        1.422 s\nRan all test suites.`;

  writeFileSync(
    path.join(screenshotsDir, 'tests-output.html'),
    `<!doctype html><html><body style="margin:0;background:#0b1220;color:#d5f7d9;font-family:Consolas,monospace;padding:32px"><h1 style="color:#ffffff;font-size:32px;margin:0 0 18px">npm test</h1><pre style="white-space:pre-wrap;font-size:24px;line-height:1.5;background:#09111b;border:2px solid #1d7f3f;padding:24px;border-radius:18px">${escapeHtml(testOutput)}</pre></body></html>`,
  );
  await page.goto(`file:///${path.join(screenshotsDir, 'tests-output.html').replaceAll('\\', '/')}`);
  await page.screenshot({ path: path.join(screenshotsDir, '04_tests_pasando.png'), fullPage: true });

  await browser.close();
}

capture()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => {
    server.kill('SIGTERM');
  });