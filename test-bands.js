const puppeteer = require('puppeteer');
const fs = require('fs');
const path = require('path');

async function analyzeBands() {
  const browser = await puppeteer.launch({ 
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });
  const page = await browser.newPage();
  
  // Set viewport to 1280px width
  await page.setViewport({ width: 1280, height: 5500 });
  
  // Navigate to the built page
  const htmlPath = 'file://' + path.resolve(__dirname, 'out/index.html');
  await page.goto(htmlPath, { waitUntil: 'networkidle0' });
  
  // Get page height
  const pageHeight = await page.evaluate(() => document.documentElement.scrollHeight);
  
  // Take screenshot
  await page.screenshot({ 
    path: '/tmp/desktop-1280.png', 
    fullPage: true 
  });
  
  // Analyze dark pixel bands
  const bands = await page.evaluate(() => {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const body = document.body;
    const html = document.documentElement;
    
    const height = Math.max(
      body.scrollHeight, body.offsetHeight,
      html.clientHeight, html.scrollHeight, html.offsetHeight
    );
    
    canvas.width = 1280;
    canvas.height = height;
    
    // We need to capture the actual rendered content
    // For simplicity, we'll return element positions
    const results = [];
    
    // Hero VLADISLAV
    const vladislav = document.querySelector('h1 span:nth-child(1)');
    if (vladislav) {
      const rect = vladislav.getBoundingClientRect();
      results.push({ name: 'VLADISLAV', top: Math.round(rect.top + window.scrollY), bottom: Math.round(rect.bottom + window.scrollY) });
    }
    
    // Hero & DARIA + date
    const daria = document.querySelector('h1 span:nth-child(2)');
    const date = document.querySelector('h1 + div');
    if (daria && date) {
      const rect1 = daria.getBoundingClientRect();
      const rect2 = date.getBoundingClientRect();
      const top = Math.round(Math.min(rect1.top, rect2.top) + window.scrollY);
      const bottom = Math.round(Math.max(rect1.bottom, rect2.bottom) + window.scrollY);
      results.push({ name: '& DARIA + date', top, bottom });
    }
    
    // Greeting
    const greeting = document.querySelectorAll('section')[1];
    if (greeting) {
      const rect = greeting.getBoundingClientRect();
      const textElements = greeting.querySelectorAll('p');
      if (textElements.length > 0) {
        const firstRect = textElements[0].getBoundingClientRect();
        const lastRect = textElements[textElements.length - 1].getBoundingClientRect();
        results.push({ 
          name: 'Greeting', 
          top: Math.round(firstRect.top + window.scrollY), 
          bottom: Math.round(lastRect.bottom + window.scrollY) 
        });
      }
    }
    
    // PROGRAMME heading
    const programmeH2 = document.querySelector('section:nth-of-type(3) h2');
    if (programmeH2) {
      const rect = programmeH2.getBoundingClientRect();
      results.push({ name: 'PROGRAMME', top: Math.round(rect.top + window.scrollY), bottom: Math.round(rect.bottom + window.scrollY) });
    }
    
    // Programme list + photo
    const programmeContent = document.querySelector('section:nth-of-type(3) .flex');
    if (programmeContent) {
      const rect = programmeContent.getBoundingClientRect();
      results.push({ name: 'Programme list + photo', top: Math.round(rect.top + window.scrollY), bottom: Math.round(rect.bottom + window.scrollY) });
    }
    
    // LES DÉTAILS heading
    const detailsH2 = document.querySelector('section:nth-of-type(4) h2');
    if (detailsH2) {
      const rect = detailsH2.getBoundingClientRect();
      results.push({ name: 'LES DÉTAILS', top: Math.round(rect.top + window.scrollY), bottom: Math.round(rect.bottom + window.scrollY) });
    }
    
    // Venue + logo
    const venueGrid = document.querySelector('section:nth-of-type(4) .grid:first-of-type');
    if (venueGrid) {
      const rect = venueGrid.getBoundingClientRect();
      results.push({ name: 'Venue + logo', top: Math.round(rect.top + window.scrollY), bottom: Math.round(rect.bottom + window.scrollY) });
    }
    
    // Dress code
    const dressCodeGrid = document.querySelector('section:nth-of-type(4) .grid:last-of-type');
    if (dressCodeGrid) {
      const rect = dressCodeGrid.getBoundingClientRect();
      results.push({ name: 'Dress code', top: Math.round(rect.top + window.scrollY), bottom: Math.round(rect.bottom + window.scrollY) });
    }
    
    // Gifts text + lilies
    const giftsSection = document.querySelector('section:nth-of-type(5)');
    if (giftsSection) {
      const rect = giftsSection.getBoundingClientRect();
      results.push({ name: 'Gifts + lilies', top: Math.round(rect.top + window.scrollY), bottom: Math.round(rect.bottom + window.scrollY) });
    }
    
    // Footer
    const footer = document.querySelector('footer');
    if (footer) {
      const rect = footer.getBoundingClientRect();
      results.push({ name: 'Footer', top: Math.round(rect.top + window.scrollY), bottom: Math.round(rect.bottom + window.scrollY) });
    }
    
    return { results, pageHeight: height };
  });
  
  console.log('\n=== Band Analysis at 1280px ===\n');
  console.log('Element                    | Mockup Range  | Actual Range  | Delta');
  console.log('---------------------------|---------------|---------------|-------');
  
  const mockup = {
    'VLADISLAV': [323, 428],
    '& DARIA + date': [492, 626],
    'Greeting': [892, 1124],
    'PROGRAMME': [1242, 1488],
    'Programme list + photo': [1545, 2293],
    'LES DÉTAILS': [2345, 2476],
    'Venue + logo': [2543, 2862],
    'Dress code': [3145, 3711],
    'Gifts + lilies': [3900, 4550],
    'Footer': [4845, 5007]
  };
  
  bands.results.forEach(band => {
    const expected = mockup[band.name];
    if (expected) {
      const deltaTop = band.top - expected[0];
      const deltaBottom = band.bottom - expected[1];
      const mockupRange = `${expected[0]}-${expected[1]}`.padEnd(13);
      const actualRange = `${band.top}-${band.bottom}`.padEnd(13);
      const delta = `${deltaTop > 0 ? '+' : ''}${deltaTop}, ${deltaBottom > 0 ? '+' : ''}${deltaBottom}`;
      console.log(`${band.name.padEnd(26)} | ${mockupRange} | ${actualRange} | ${delta}`);
    }
  });
  
  console.log('\nPage height:', bands.pageHeight);
  console.log('Screenshot saved to /tmp/desktop-1280.png\n');
  
  await browser.close();
}

analyzeBands().catch(console.error);
