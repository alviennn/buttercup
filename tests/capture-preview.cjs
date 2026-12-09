const { chromium } = require('C:/Users/Alvien/AppData/Roaming/npm/node_modules/@playwright/cli/node_modules/playwright-core');
const fs = require('node:fs');
(async () => {
  fs.mkdirSync('tmp/visual-review', { recursive: true });
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
  const url = 'https://tabg73-q0.myshopify.com/?preview_theme_id=191233982831';
  await page.goto(url, { waitUntil: 'domcontentloaded' });
  if (page.url().includes('/password')) {
    await page.locator('input[name="password"]').evaluate((input, password) => {
      input.value = password;
      input.form.submit();
    }, process.env.STOREFRONT_PASSWORD);
    await page.waitForURL(u => !u.pathname.includes('/password'), { timeout: 30000 });
    await page.goto(url, { waitUntil: 'domcontentloaded' });
  }
  await page.waitForTimeout(3000);
  // Exercise lazy loading before taking a full-page screenshot.
  for (const section of await page.locator('main > div, main > section, .brands, .image-text, .site-footer').all()) {
    await section.scrollIntoViewIfNeeded();
    await page.waitForTimeout(180);
  }
  await page.locator('.brands').scrollIntoViewIfNeeded();
  await page.waitForTimeout(1200);
  // Hide only Shopify's preview chrome in test screenshots, not in the theme.
  await page.addStyleTag({content:'#preview-bar-iframe, #ShopifyPreviewBar, shopify-preview-bar { display:none!important; }'});
  await page.evaluate(() => window.scrollTo(0, 0));
  console.log('Brands:', await page.locator('.brand-card img').evaluateAll(images => images.map(i => ({src:i.currentSrc,loaded:i.complete && i.naturalWidth>0,width:i.getBoundingClientRect().width}))));
  await page.screenshot({ path: 'tmp/visual-review/home-desktop.png', fullPage: true });
  console.log(JSON.stringify({url:page.url(),title:await page.title(),headings:await page.locator('h1,h2').allTextContents(),products:await page.locator('a[href*="/products/"]').evaluateAll(a=>a.map(x=>x.href).slice(0,8))}));
  await page.setViewportSize({ width:390,height:844 });
  await page.waitForTimeout(500);
  await page.screenshot({ path:'tmp/visual-review/home-mobile.png',fullPage:true });
  await page.screenshot({ path:'tmp/visual-review/home-mobile-top.png' });
  console.log('Mobile overflow:',await page.evaluate(()=>document.documentElement.scrollWidth > innerWidth));
  await page.locator('[data-menu-open]').click();
  const shopLabels = await page.locator('[data-menu-root] .mobile-nav').first().locator('a,button').allTextContents();
  const expectedShop = ['Car Seats','Strollers','Gear','Sale','Feeding','Bath & Potty','Toys','Clothing','Shoes'];
  if (shopLabels.map(x=>x.trim()).join('|') !== expectedShop.join('|')) throw new Error(`Unexpected mobile Shop navigation: ${shopLabels.join('|')}`);
  await page.locator('[data-submenu-open*="ReferenceSubmenu"]').first().click();
  if (!(await page.locator('[data-submenu]:not([hidden])').getByText('Infant Car Seats', {exact:true}).isVisible())) throw new Error('Mobile Car Seats drill-down did not open');
  await page.locator('[data-submenu]:not([hidden]) [data-submenu-back]').click();
  await page.locator('[data-menu-close]').click();
  console.log('PASS: exact mobile Shop inventory and drill-down');
  for (const width of [390, 768, 1440]) {
    await page.setViewportSize({width, height:1000});
    const overflow = await page.evaluate(()=>document.documentElement.scrollWidth > innerWidth);
    if (overflow) throw new Error(`Page overflow at ${width}px`);
    console.log(`PASS: no page overflow at ${width}px`);
  }
  const broken = await page.locator('main img').evaluateAll(images=>images.filter(i=>i.complete && i.naturalWidth===0).map(i=>i.src));
  if (broken.length) throw new Error(`Broken images: ${broken.join(', ')}`);
  console.log('PASS: no failed homepage images');
  await browser.close();
})().catch(e=>{console.error(e.message);process.exitCode=1});
