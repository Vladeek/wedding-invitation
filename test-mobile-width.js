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
    
    server.listen(8767, () => {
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
  
  await page.goto('http://localhost:8767/', { waitUntil: 'networkidle0' });
  
  const wideElements = await page.evaluate(() => {
    const results = [];
    document.querySelectorAll('*').forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.width > 390 || rect.right > 390) {
        const styles = window.getComputedStyle(el);
        const isHidden = styles.display === 'none' || styles.visibility === 'hidden';
        results.push({
          tag: el.tagName,
          id: el.id || '',
          class: el.className || '',
          width: Math.round(rect.width),
          right: Math.round(rect.right),
          display: styles.display,
          isHidden
        });
      }
    });
    return results.sort((a, b) => b.right - a.right).slice(0, 20);
  });
  
  console.log('\n=== Elements causing horizontal scroll ===\n');
  console.log('Scroll width:', await page.evaluate(() => document.documentElement.scrollWidth));
  console.log('\nTop offenders (sorted by right edge):\n');
  
  wideElements.forEach((el, i) => {
    const hidden = el.isHidden ? ' [HIDDEN]' : '';
    console.log(`${i + 1}. <${el.tag}>${hidden}`);
    console.log(`   class: ${el.class.substring(0, 80)}`);
    console.log(`   width: ${el.width}px, right: ${el.right}px, display: ${el.display}`);
    console.log('');
  });
  
  await browser.close();
  server.close();
}

testMobile().catch(console.error);
