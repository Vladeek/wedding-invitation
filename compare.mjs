import { chromium } from '@playwright/test';
import { readFileSync } from 'fs';

async function createComparison() {
  const browser = await chromium.launch();
  const page = await browser.newPage({
    viewport: { width: 2600, height: 5100 },
  });

  const mockupPath = '/home/ubuntu/.cursor/projects/agent-repos-wedding-invitation/assets/6af261db.png';
  const implementationPath = '/opt/cursor/artifacts/landing-1280px.png';

  const mockupBase64 = readFileSync(mockupPath).toString('base64');
  const implementationBase64 = readFileSync(implementationPath).toString('base64');

  await page.setContent(`
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body {
          margin: 0;
          padding: 20px;
          background: #f0f0f0;
          font-family: system-ui, -apple-system, sans-serif;
        }
        .container {
          display: flex;
          gap: 20px;
          max-width: 2600px;
          margin: 0 auto;
        }
        .column {
          flex: 1;
          background: white;
          padding: 10px;
          box-shadow: 0 2px 8px rgba(0,0,0,0.1);
        }
        h2 {
          margin: 0 0 10px;
          font-size: 18px;
          text-align: center;
        }
        img {
          width: 100%;
          display: block;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="column">
          <h2>Original Mockup (6af261db.png)</h2>
          <img src="data:image/png;base64,${mockupBase64}" />
        </div>
        <div class="column">
          <h2>Implementation (landing-1280px.png)</h2>
          <img src="data:image/png;base64,${implementationBase64}" />
        </div>
      </div>
    </body>
    </html>
  `);

  await page.screenshot({
    path: '/opt/cursor/artifacts/comparison-mockup-vs-implementation.png',
    fullPage: true,
  });

  console.log('Saved: /opt/cursor/artifacts/comparison-mockup-vs-implementation.png');

  await browser.close();
}

createComparison().catch(console.error);
