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
    
    server.listen(8768, () => {
      resolve(server);
    });
  });
}

async function testImages(width, label) {
  const browser = await puppeteer.launch({ 
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });
  const page = await browser.newPage();
  
  await page.setViewport({ width, height: 1000 });
  await page.goto('http://localhost:8768/', { waitUntil: 'networkidle0' });
  
  const imageResults = await page.evaluate(() => {
    const images = {
      'programme-photo': document.querySelector('img[alt="Table setting"]'),
      'malinovka-logo': document.querySelector('img[alt="Malinovka Event Hall"]'),
      'fabric-collage': document.querySelector('img[alt="Dress code colors"]'),
      'lilies': document.querySelector('img[alt="White lilies"]')
    };
    
    const results = {};
    Object.entries(images).forEach(([name, img]) => {
      if (img) {
        const rect = img.getBoundingClientRect();
        const styles = window.getComputedStyle(img);
        results[name] = {
          exists: true,
          visible: styles.display !== 'none' && styles.visibility !== 'hidden',
          width: Math.round(rect.width),
          height: Math.round(rect.height),
          hasSize: rect.width > 0 && rect.height > 0
        };
      } else {
        results[name] = { exists: false };
      }
    });
    
    return results;
  });
  
  console.log(`\n=== ${label} (${width}px) ===`);
  Object.entries(imageResults).forEach(([name, data]) => {
    if (data.exists) {
      const status = data.hasSize && data.visible ? '✓' : '✗';
      console.log(`${status} ${name}: ${data.width}×${data.height}px ${data.visible ? '' : '[HIDDEN]'}`);
    } else {
      console.log(`✗ ${name}: NOT FOUND`);
    }
  });
  
  await browser.close();
}

async function run() {
  const server = await startServer();
  
  await testImages(1280, 'Desktop');
  await testImages(390, 'Mobile');
  
  server.close();
}

run().catch(console.error);
