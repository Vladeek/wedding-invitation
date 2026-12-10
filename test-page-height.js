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
    
    server.listen(8769, () => {
      resolve(server);
    });
  });
}

async function testPageHeight() {
  const server = await startServer();
  
  const browser = await puppeteer.launch({ 
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });
  const page = await browser.newPage();
  
  await page.setViewport({ width: 1280, height: 6000 });
  await page.goto('http://localhost:8769/', { waitUntil: 'networkidle0' });
  
  const measurements = await page.evaluate(() => {
    const footer = document.querySelector('footer');
    const main = document.querySelector('main');
    const body = document.body;
    const html = document.documentElement;
    
    const footerRect = footer ? footer.getBoundingClientRect() : null;
    const mainRect = main ? main.getBoundingClientRect() : null;
    
    return {
      scrollHeight: html.scrollHeight,
      bodyHeight: body.scrollHeight,
      mainHeight: mainRect ? Math.round(mainRect.height) : 0,
      footerTop: footerRect ? Math.round(footerRect.top) : 0,
      footerHeight: footerRect ? Math.round(footerRect.height) : 0,
      footerBottom: footerRect ? Math.round(footerRect.bottom) : 0,
      computedStyles: footer ? {
        paddingTop: window.getComputedStyle(footer).paddingTop,
        paddingBottom: window.getComputedStyle(footer).paddingBottom,
        marginTop: window.getComputedStyle(footer).marginTop
      } : null
    };
  });
  
  console.log('\n=== Page Height Analysis (1280px) ===\n');
  console.log('Document scrollHeight:', measurements.scrollHeight);
  console.log('Body scrollHeight:', measurements.bodyHeight);
  console.log('Main height:', measurements.mainHeight);
  console.log('\nFooter:');
  console.log('  Top:', measurements.footerTop);
  console.log('  Height:', measurements.footerHeight, '(target ~160px)');
  console.log('  Bottom:', measurements.footerBottom);
  console.log('  Padding top:', measurements.computedStyles.paddingTop);
  console.log('  Padding bottom:', measurements.computedStyles.paddingBottom);
  console.log('  Margin top:', measurements.computedStyles.marginTop);
  console.log('\nExpected page height: ~5007px');
  console.log('Difference:', measurements.scrollHeight - 5007);
  
  await browser.close();
  server.close();
}

testPageHeight().catch(console.error);
