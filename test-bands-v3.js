const puppeteer = require('puppeteer');
const http = require('http');
const fs = require('fs');
const path = require('path');

// Simple static server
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
    
    server.listen(8765, () => {
      resolve(server);
    });
  });
}

async function analyzeBands() {
  const server = await startServer();
  
  const browser = await puppeteer.launch({ 
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });
  const page = await browser.newPage();
  
  await page.setViewport({ width: 1280, height: 5500 });
  
  await page.goto('http://localhost:8765/', { waitUntil: 'networkidle0' });
  
  const pageHeight = await page.evaluate(() => document.documentElement.scrollHeight);
  
  await page.screenshot({ 
    path: '/tmp/desktop-1280.png', 
    fullPage: true 
  });
  
  const bands = await page.evaluate(() => {
    const results = [];
    
    const getAbsolutePosition = (element) => {
      const rect = element.getBoundingClientRect();
      return {
        top: Math.round(rect.top + window.scrollY),
        bottom: Math.round(rect.bottom + window.scrollY),
        left: Math.round(rect.left),
        right: Math.round(rect.right)
      };
    };
    
    const vladislav = document.querySelector('h1 span:nth-child(1)');
    if (vladislav) {
      const pos = getAbsolutePosition(vladislav);
      results.push({ name: 'VLADISLAV', ...pos });
    }
    
    const daria = document.querySelector('h1 span:nth-child(2)');
    if (daria) {
      const pos = getAbsolutePosition(daria);
      results.push({ name: '& DARIA (line)', ...pos });
    }
    
    const date = document.querySelector('h1 + div');
    if (date) {
      const pos = getAbsolutePosition(date);
      results.push({ name: 'Date', ...pos });
    }
    
    if (daria && date) {
      const dariaPos = getAbsolutePosition(daria);
      const datePos = getAbsolutePosition(date);
      results.push({ 
        name: '& DARIA + date (combined)', 
        top: Math.min(dariaPos.top, datePos.top),
        bottom: Math.max(dariaPos.bottom, datePos.bottom)
      });
    }
    
    const greetingSection = document.querySelectorAll('section')[1];
    if (greetingSection) {
      const textElements = greetingSection.querySelectorAll('p');
      if (textElements.length > 0) {
        const firstPos = getAbsolutePosition(textElements[0]);
        const lastPos = getAbsolutePosition(textElements[textElements.length - 1]);
        results.push({ 
          name: 'Greeting', 
          top: firstPos.top, 
          bottom: lastPos.bottom 
        });
      }
    }
    
    const programmeH2 = document.querySelector('section:nth-of-type(3) h2');
    if (programmeH2) {
      const pos = getAbsolutePosition(programmeH2);
      results.push({ name: 'PROGRAMME heading', ...pos });
      
      const spans = programmeH2.querySelectorAll('span');
      if (spans.length >= 2) {
        const line1 = getAbsolutePosition(spans[0]);
        const line2 = getAbsolutePosition(spans[1]);
        results.push({ name: '  PROGRAMME line 1', ...line1 });
        results.push({ name: '  PROGRAMME line 2', ...line2 });
      }
    }
    
    const programmeContent = document.querySelector('section:nth-of-type(3) .flex');
    if (programmeContent) {
      const pos = getAbsolutePosition(programmeContent);
      results.push({ name: 'Programme list+photo', ...pos });
    }
    
    const detailsH2 = document.querySelector('section:nth-of-type(4) h2');
    if (detailsH2) {
      const pos = getAbsolutePosition(detailsH2);
      results.push({ name: 'LES DÉTAILS', ...pos });
    }
    
    const venueGrid = document.querySelector('section:nth-of-type(4) .grid:first-of-type');
    if (venueGrid) {
      const pos = getAbsolutePosition(venueGrid);
      results.push({ name: 'Venue+logo', ...pos });
    }
    
    const dressCodeGrid = document.querySelector('section:nth-of-type(4) .grid:last-of-type');
    if (dressCodeGrid) {
      const pos = getAbsolutePosition(dressCodeGrid);
      results.push({ name: 'Dress code', ...pos });
    }
    
    const giftsSection = document.querySelector('section:nth-of-type(5)');
    if (giftsSection) {
      const pos = getAbsolutePosition(giftsSection);
      results.push({ name: 'Gifts+lilies', ...pos });
    }
    
    const footer = document.querySelector('footer');
    if (footer) {
      const pos = getAbsolutePosition(footer);
      const pElement = footer.querySelector('p');
      if (pElement) {
        const textPos = getAbsolutePosition(pElement);
        results.push({ name: 'Footer text', ...textPos });
      }
      results.push({ name: 'Footer (bg)', ...pos });
    }
    
    return { results, pageHeight: document.documentElement.scrollHeight };
  });
  
  console.log('\n=== Band Analysis at 1280px ===\n');
  console.log('Element                      | Mockup Range  | Actual Range  | Delta Top');
  console.log('-----------------------------|---------------|---------------|-----------');
  
  const mockup = {
    'VLADISLAV': [323, 428],
    '& DARIA + date (combined)': [492, 626],
    'Greeting': [892, 1124],
    'PROGRAMME heading': [1242, 1488],
    '  PROGRAMME line 1': [1242, 1347],
    '  PROGRAMME line 2': [1383, 1488],
    'Programme list+photo': [1545, 2293],
    'LES DÉTAILS': [2345, 2476],
    'Venue+logo': [2543, 2862],
    'Dress code': [3145, 3711],
    'Gifts+lilies': [3900, 4550],
    'Footer text': [4845, 4900]
  };
  
  bands.results.forEach(band => {
    const expected = mockup[band.name];
    if (expected) {
      const mockupRange = `${expected[0]}-${expected[1]}`.padEnd(13);
      const actualRange = `${band.top}-${band.bottom}`.padEnd(13);
      const deltaTop = band.top - expected[0];
      const delta = `${deltaTop > 0 ? '+' : ''}${deltaTop}`.padStart(10);
      console.log(`${band.name.padEnd(28)} | ${mockupRange} | ${actualRange} | ${delta}`);
    } else {
      const actualRange = `${band.top}-${band.bottom}`.padEnd(13);
      console.log(`${band.name.padEnd(28)} | ${''.padEnd(13)} | ${actualRange} |`);
    }
  });
  
  console.log('\nPage height:', bands.pageHeight, '(expected ~5007)');
  console.log('Screenshot saved to /tmp/desktop-1280.png\n');
  
  await browser.close();
  server.close();
}

analyzeBands().catch(console.error);
