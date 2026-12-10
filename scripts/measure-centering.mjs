import { chromium } from 'playwright';

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('http://localhost:3000', { waitUntil: 'networkidle' });
  
  // Wait for fonts
  await page.waitForTimeout(2000);
  
  // Measure the story section container
  const measurements = await page.evaluate(() => {
    // Find the story section
    const storySection = document.querySelector('#story');
    if (!storySection) return null;
    
    // Find the container div (should have max-w-[1014px] mx-auto)
    const container = storySection.querySelector('[class*="max-w"]');
    if (!container) return null;
    
    const rect = container.getBoundingClientRect();
    const viewportWidth = window.innerWidth;
    
    return {
      containerLeft: rect.left,
      containerRight: viewportWidth - rect.right,
      containerWidth: rect.width,
      viewportWidth: viewportWidth,
    };
  });
  
  if (measurements) {
    console.log('Story Section Container Measurements:');
    console.log(`Viewport width: ${measurements.viewportWidth}px`);
    console.log(`Container width: ${measurements.containerWidth}px`);
    console.log(`Left margin: ${measurements.containerLeft.toFixed(2)}px`);
    console.log(`Right margin: ${measurements.containerRight.toFixed(2)}px`);
    console.log(`Difference: ${Math.abs(measurements.containerLeft - measurements.containerRight).toFixed(2)}px`);
    
    if (Math.abs(measurements.containerLeft - measurements.containerRight) < 2) {
      console.log('✓ Container is properly centered!');
    } else {
      console.log('✗ Container is NOT centered');
    }
  }
  
  // Also measure RSVP section
  const rsvpMeasurements = await page.evaluate(() => {
    const rsvpSection = document.querySelector('#rsvp');
    if (!rsvpSection) return null;
    
    const container = rsvpSection.querySelector('[class*="max-w"]');
    if (!container) return null;
    
    const rect = container.getBoundingClientRect();
    const viewportWidth = window.innerWidth;
    
    return {
      containerLeft: rect.left,
      containerRight: viewportWidth - rect.right,
      containerWidth: rect.width,
      viewportWidth: viewportWidth,
    };
  });
  
  if (rsvpMeasurements) {
    console.log('\nRSVP Section Container Measurements:');
    console.log(`Viewport width: ${rsvpMeasurements.viewportWidth}px`);
    console.log(`Container width: ${rsvpMeasurements.containerWidth}px`);
    console.log(`Left margin: ${rsvpMeasurements.containerLeft.toFixed(2)}px`);
    console.log(`Right margin: ${rsvpMeasurements.containerRight.toFixed(2)}px`);
    console.log(`Difference: ${Math.abs(rsvpMeasurements.containerLeft - rsvpMeasurements.containerRight).toFixed(2)}px`);
    
    if (Math.abs(rsvpMeasurements.containerLeft - rsvpMeasurements.containerRight) < 2) {
      console.log('✓ Container is properly centered!');
    } else {
      console.log('✗ Container is NOT centered');
    }
  }
  
  await browser.close();
})();
