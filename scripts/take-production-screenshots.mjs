import { chromium } from 'playwright';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const outputDir = join(__dirname, '..', 'screenshots');

(async () => {
  const browser = await chromium.launch();
  
  // Desktop screenshot (1440px)
  console.log('Taking desktop screenshot (1440px) from production build...');
  const desktopPage = await browser.newPage();
  await desktopPage.setViewportSize({ width: 1440, height: 900 });
  await desktopPage.goto('http://localhost:3001', { waitUntil: 'networkidle' });
  
  // Wait for fonts to load
  await desktopPage.waitForTimeout(2000);
  
  // Scroll through the entire page to trigger any lazy loading
  await desktopPage.evaluate(async () => {
    await new Promise((resolve) => {
      let totalHeight = 0;
      const distance = 100;
      const timer = setInterval(() => {
        const scrollHeight = document.body.scrollHeight;
        window.scrollBy(0, distance);
        totalHeight += distance;

        if (totalHeight >= scrollHeight) {
          clearInterval(timer);
          window.scrollTo(0, 0);
          setTimeout(resolve, 500);
        }
      }, 50);
    });
  });
  
  // Wait a bit more after scrolling
  await desktopPage.waitForTimeout(1000);
  
  await desktopPage.screenshot({ 
    path: join(outputDir, 'wedding-landing-desktop-1440px.png'),
    fullPage: true 
  });
  await desktopPage.close();
  console.log('✓ Desktop screenshot saved');

  // Mobile screenshot (390px)
  console.log('Taking mobile screenshot (390px) from production build...');
  const mobilePage = await browser.newPage();
  await mobilePage.setViewportSize({ width: 390, height: 844 });
  await mobilePage.goto('http://localhost:3001', { waitUntil: 'networkidle' });
  
  // Wait for fonts
  await mobilePage.waitForTimeout(2000);
  
  // Scroll through the page
  await mobilePage.evaluate(async () => {
    await new Promise((resolve) => {
      let totalHeight = 0;
      const distance = 100;
      const timer = setInterval(() => {
        const scrollHeight = document.body.scrollHeight;
        window.scrollBy(0, distance);
        totalHeight += distance;

        if (totalHeight >= scrollHeight) {
          clearInterval(timer);
          window.scrollTo(0, 0);
          setTimeout(resolve, 500);
        }
      }, 50);
    });
  });
  
  await mobilePage.waitForTimeout(1000);
  
  await mobilePage.screenshot({ 
    path: join(outputDir, 'wedding-landing-mobile-390px.png'),
    fullPage: true 
  });
  await mobilePage.close();
  console.log('✓ Mobile screenshot saved');

  await browser.close();
  console.log('\nScreenshots saved to:', outputDir);
  console.log('Note: Screenshots taken from production build (out/ directory)');
})();
