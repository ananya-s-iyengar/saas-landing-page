const puppeteer = require('puppeteer-core');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

async function testConsole() {
  const browser = await puppeteer.launch({
    executablePath: chromePath,
    headless: 'new',
    args: ['--no-sandbox']
  });

  const page = await browser.newPage();
  page.on('console', msg => console.log('PAGE LOG:', msg.text()));
  page.on('pageerror', err => console.log('PAGE ERROR:', err.toString()));

  await page.goto('http://localhost:8000/index.html', { waitUntil: 'networkidle0' });
  
  const heroOpacity = await page.evaluate(() => {
    const el = document.querySelector('.hero-headline');
    const badge = document.querySelector('.hero-badge-container');
    const frame = document.querySelector('.dashboard-mockup-frame');
    return {
      headlineOpacity: el ? window.getComputedStyle(el).opacity : null,
      badgeOpacity: badge ? window.getComputedStyle(badge).opacity : null,
      frameOpacity: frame ? window.getComputedStyle(frame).opacity : null
    };
  });
  console.log('Hero elements computed opacities:', heroOpacity);

  await browser.close();
}

testConsole().catch(console.error);
