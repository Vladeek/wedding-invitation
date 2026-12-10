import { chromium } from '@playwright/test';
import { spawn } from 'child_process';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

async function waitForServer(url, maxAttempts = 30) {
  for (let i = 0; i < maxAttempts; i++) {
    try {
      const response = await fetch(url);
      if (response.ok) {
        console.log('Server is ready');
        return;
      }
    } catch (e) {
      await new Promise(resolve => setTimeout(resolve, 1000));
    }
  }
  throw new Error('Server failed to start');
}

async function takeScreenshots() {
  console.log('Starting Next.js dev server...');
  const server = spawn('npm', ['run', 'dev'], {
    cwd: __dirname,
    stdio: 'pipe',
  });

  server.stdout.on('data', (data) => {
    console.log(`Server: ${data}`);
  });

  try {
    await waitForServer('http://localhost:3000');

    console.log('Launching browser...');
    const browser = await chromium.launch();
    
    console.log('Taking 1280px screenshot...');
    const page1280 = await browser.newPage({
      viewport: { width: 1280, height: 1080 },
      deviceScaleFactor: 1,
    });
    await page1280.goto('http://localhost:3000', { waitUntil: 'networkidle' });
    await page1280.screenshot({
      path: '/opt/cursor/artifacts/landing-1280px.png',
      fullPage: true,
    });
    console.log('Saved: /opt/cursor/artifacts/landing-1280px.png');
    await page1280.close();

    console.log('Taking 390px screenshot...');
    const page390 = await browser.newPage({
      viewport: { width: 390, height: 844 },
      deviceScaleFactor: 2,
    });
    await page390.goto('http://localhost:3000', { waitUntil: 'networkidle' });
    await page390.screenshot({
      path: '/opt/cursor/artifacts/landing-390px.png',
      fullPage: true,
    });
    console.log('Saved: /opt/cursor/artifacts/landing-390px.png');
    await page390.close();

    await browser.close();
    console.log('Screenshots complete!');
  } finally {
    server.kill();
  }
}

takeScreenshots().catch(console.error);
