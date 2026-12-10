const puppeteer = require('puppeteer');
const http = require('http');
const fs = require('fs');
const path = require('path');

function startServer() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      let filePath = path.join(__dirname, 'out', req.url === '/' ? 'index.html' : req.url);
      
      const extname = path.extname(filePath);
      let contentType = 'text/html';
      
      if (extname === '.js') contentType = 'text/javascript';
      if (extname === '.css') contentType = 'text/css';
      if (extname === '.png') contentType = 'image/png';
      if (extname === '.jpg') contentType = 'image/jpeg';
      if (extname === '.woff2') contentType = 'font/woff2';
      
      fs.readFile(filePath, (err, content) => {
        if (err) {
          res.writeHead(404);
          res.end('Not found');
        } else {
          res.writeHead(200, { 'Content-Type': contentType });
          res.end(content);
        }
      });
    });
    
    server.listen(8766, () => {
      resolve(server);
    });
  });
}

async function testMobile() {
  const server = await startServer();
  
  const browser = await puppeteer.launch({ 
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });
  const page = await browser.newPage();
  
  await page.setViewport({ width: 390, height: 844 });
  
  await page.goto('http://localhost:8766/', { waitUntil: 'networkidle0' });
  
  const results = await page.evaluate(() => {
    const scrollWidth = document.documentElement.scrollWidth;
    const scrollHeight = document.documentElement.scrollHeight;
    
    // Find elements wider than viewport
    const wideElements = [];
    document.querySelectorAll('*').forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.right > 390) {
        const styles = window.getComputedStyle(el);
        wideElements.push({
          tag: el.tagName,
          class: el.className,
          right: Math.round(rect.right),
          width: Math.round(rect.width),
          overflow: styles.overflow,
          overflowX: styles.overflowX
        });
      }
    });
    
    // Check hero structure
    const heroH1 = document.querySelector('h1');
    const heroSpans = heroH1 ? heroH1.querySelectorAll('span') : [];
    const heroDate = heroH1 ? heroH1.nextElementSibling : null;
    
    const heroStructure = {
      hasH1: !!heroH1,
      span1Text: heroSpans[0] ? heroSpans[0].textContent : null,
      span2Text: heroSpans[1] ? heroSpans[1].textContent : null,
      dateText: heroDate ? heroDate.textContent : null,
      span1Display: heroSpans[0] ? window.getComputedStyle(heroSpans[0]).display : null,
      span2Display: heroSpans[1] ? window.getComputedStyle(heroSpans[1]).display : null,
    };
    
    // Check programme heading
    const programmeH2 = document.querySelector('section:nth-of-type(3) h2');
    const programmeHeight = programmeH2 ? programmeH2.getBoundingClientRect().height : 0;
    const programmeLineCount = programmeH2 ? programmeH2.querySelectorAll('span').length : 0;
    
    // Check details heading
    const detailsH2 = document.querySelector('section:nth-of-type(4) h2');
    const detailsHeight = detailsH2 ? detailsH2.getBoundingClientRect().height : 0;
    
    return {
      scrollWidth,
      scrollHeight,
      wideElementsCount: wideElements.length,
      wideElements: wideElements.slice(0, 10), // First 10
      heroStructure,
      programmeHeadingHeight: Math.round(programmeHeight),
      programmeLineCount,
      detailsHeadingHeight: Math.round(detailsHeight)
    };
  });
  
  await page.screenshot({ 
    path: '/tmp/mobile-390.png', 
    fullPage: true 
  });
  
  console.log('\n=== Mobile Test (390px) ===\n');
  console.log('Scroll width:', results.scrollWidth, results.scrollWidth === 390 ? '✓' : '✗ FAIL');
  console.log('Page height:', results.scrollHeight);
  console.log('\nHero structure:');
  console.log('  Span 1:', results.heroStructure.span1Text, `(${results.heroStructure.span1Display})`);
  console.log('  Span 2:', results.heroStructure.span2Text, `(${results.heroStructure.span2Display})`);
  console.log('  Date:', results.heroStructure.dateText);
  console.log('\nHeadings:');
  console.log('  PROGRAMME height:', results.programmeHeadingHeight, 'px');
  console.log('  LES DÉTAILS height:', results.detailsHeadingHeight, 'px');
  
  if (results.wideElementsCount > 0) {
    console.log('\nElements extending beyond 390px:');
    results.wideElements.forEach(el => {
      console.log(`  <${el.tag}> class="${el.class}" right=${el.right} width=${el.width}`);
    });
  } else {
    console.log('\nNo elements extend beyond viewport ✓');
  }
  
  console.log('\nScreenshot saved to /tmp/mobile-390.png\n');
  
  await browser.close();
  server.close();
}

testMobile().catch(console.error);
