import { chromium } from 'playwright';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const outputDir = join(__dirname, 'screenshots');

(async () => {
  const browser = await chromium.launch();
  const context = await browser.newContext();
  
  // Desktop screenshot (1440px)
  console.log('Taking desktop screenshot (1440px)...');
  const desktopPage = await context.newPage();
  await desktopPage.setViewportSize({ width: 1440, height: 900 });
  await desktopPage.goto('http://localhost:3000');
  await desktopPage.waitForTimeout(3000); // Wait for fonts and animations
  await desktopPage.screenshot({ 
    path: join(outputDir, 'wedding-landing-desktop-1440px.png'),
    fullPage: true 
  });
  await desktopPage.close();
  console.log('✓ Desktop screenshot saved');

  // Mobile screenshot (390px)
  console.log('Taking mobile screenshot (390px)...');
  const mobilePage = await context.newPage();
  await mobilePage.setViewportSize({ width: 390, height: 844 });
  await mobilePage.goto('http://localhost:3000');
  await mobilePage.waitForTimeout(3000); // Wait for fonts and animations
  await mobilePage.screenshot({ 
    path: join(outputDir, 'wedding-landing-mobile-390px.png'),
    fullPage: true 
  });
  await mobilePage.close();
  console.log('✓ Mobile screenshot saved');

  await browser.close();
  console.log('\nScreenshots saved to:', outputDir);
})();
