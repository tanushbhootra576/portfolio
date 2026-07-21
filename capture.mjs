import puppeteer from 'puppeteer';

(async () => {
  console.log("Launching browser...");
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  
  await page.setViewport({ width: 1440, height: 900 });
  
  console.log("Navigating to URL...");
  // Use domcontentloaded so it doesn't wait for infinite network requests
  await page.goto('https://grid-campus.vercel.app/', { waitUntil: 'domcontentloaded', timeout: 30000 });
  
  console.log("Waiting for animations and assets to load (8 seconds)...");
  // Wait a fixed amount of time for images and animations to finish
  await new Promise(resolve => setTimeout(resolve, 8000));
  
  console.log("Taking screenshot...");
  await page.screenshot({ 
      path: 'public/imgs/GridSaga.webp',
      type: 'webp',
      quality: 90
  });

  await browser.close();
  console.log("Screenshot successfully saved to public/imgs/GridSaga.webp!");
})().catch(err => {
  console.error("Error occurred:", err);
  process.exit(1);
});
