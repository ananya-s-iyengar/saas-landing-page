const puppeteer = require('puppeteer-core');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

async function capture() {
  const browser = await puppeteer.launch({
    executablePath: chromePath,
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--window-size=1920,1080']
  });

  const page = await browser.newPage();

  // 1. Desktop Viewport
  await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1.5 });
  await page.goto('http://localhost:8000/index.html', { waitUntil: 'networkidle0' });
  await new Promise(r => setTimeout(r, 1200));

  console.log('Capturing Desktop Hero View...');
  await page.screenshot({ path: 'assets/screenshots/01-desktop-hero.png' });

  // Scroll to Features Bento Grid
  const featuresEl = await page.$('#features');
  if (featuresEl) {
    await featuresEl.scrollIntoView();
    await new Promise(r => setTimeout(r, 600));
    console.log('Capturing Features Bento Grid...');
    await page.screenshot({ path: 'assets/screenshots/02-desktop-features.png' });
  }

  // Scroll to Showcase
  const showcaseEl = await page.$('#showcase');
  if (showcaseEl) {
    await showcaseEl.scrollIntoView();
    await new Promise(r => setTimeout(r, 600));
    console.log('Capturing Product Showcase...');
    await page.screenshot({ path: 'assets/screenshots/03-desktop-showcase.png' });
  }

  // Scroll to How It Works
  const howEl = await page.$('#how-it-works');
  if (howEl) {
    await howEl.scrollIntoView();
    await new Promise(r => setTimeout(r, 600));
    console.log('Capturing How It Works...');
    await page.screenshot({ path: 'assets/screenshots/04-desktop-how-it-works.png' });
  }

  // Scroll to Pricing
  const pricingEl = await page.$('#pricing');
  if (pricingEl) {
    await pricingEl.scrollIntoView();
    await new Promise(r => setTimeout(r, 600));
    console.log('Capturing Pricing Section...');
    await page.screenshot({ path: 'assets/screenshots/05-desktop-pricing.png' });
  }

  // Scroll to FAQ & Final CTA
  const faqEl = await page.$('#faq');
  if (faqEl) {
    await faqEl.scrollIntoView();
    await new Promise(r => setTimeout(r, 600));
    console.log('Capturing FAQ & CTA...');
    await page.screenshot({ path: 'assets/screenshots/06-desktop-faq-cta.png' });
  }

  // 2. Mobile Viewport (iPhone 14 / modern smartphone)
  console.log('Capturing Mobile Viewport...');
  await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await page.goto('http://localhost:8000/index.html', { waitUntil: 'networkidle0' });
  await new Promise(r => setTimeout(r, 1000));
  await page.screenshot({ path: 'assets/screenshots/07-mobile-hero.png' });

  // Open mobile drawer
  console.log('Capturing Mobile Drawer Menu...');
  await page.evaluate(() => {
    const btn = document.querySelector('.mobile-nav-toggle');
    if (btn) btn.click();
  });
  await new Promise(r => setTimeout(r, 500));
  await page.screenshot({ path: 'assets/screenshots/08-mobile-menu.png' });

  await browser.close();
  console.log('All screenshots captured successfully!');
}

capture().catch(err => {
  console.error('Error:', err);
  process.exit(1);
});
