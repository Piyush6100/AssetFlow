const puppeteer = require('puppeteer');

(async () => {
  try {
    const browser = await puppeteer.launch({ headless: 'new' });
    const page = await browser.newPage();
    
    page.on('console', msg => console.log('BROWSER LOG:', msg.type(), msg.text()));
    page.on('pageerror', err => console.log('BROWSER ERROR:', err.toString()));
    
    await page.goto('http://localhost:3000', { waitUntil: 'networkidle0' });
    await new Promise(r => setTimeout(r, 5000));
    
    await page.screenshot({ path: 'C:/Users/piyush/.gemini/antigravity-ide/brain/75d0a379-d28d-409f-b4e6-ce81900fb27a/localhost_3000_supabase.png' });
    
    await browser.close();
    console.log('SCREENSHOT SAVED');
  } catch(e) {
    console.error('PUPPETEER ERROR:', e);
  }
})();
