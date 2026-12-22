// Optional: npm install --no-save --package-lock=false playwright && npx playwright install chromium
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const {spawn,execFileSync}=require('node:child_process');
const fs=require('node:fs/promises');
const base='http://127.0.0.1:4173';
(async()=>{
 execFileSync(process.execPath,['scripts/build.mjs']);
 const server=spawn(process.execPath,['scripts/serve.mjs'],{stdio:['ignore','pipe','inherit']});
 let browser;
 try{
  await new Promise((resolve,reject)=>{server.stdout.once('data',resolve);server.once('error',reject)});
  browser=await chromium.launch(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{});
  await fs.mkdir('test-results',{recursive:true});
  for(const [name,viewport] of [['desktop',{width:1440,height:900}],['phone',{width:390,height:844}],['small-phone',{width:320,height:640}]]){
   const page=await browser.newPage({viewport});
   const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('response',r=>{if(r.status()>=400)errors.push(r.url()+' '+r.status())});
   async function open(route){await page.goto(base+route);await page.waitForLoadState('networkidle');await page.evaluate(()=>document.fonts.ready)}
   async function layout(){for(const img of await page.locator('img').all())await img.scrollIntoViewIfNeeded();await page.waitForLoadState('networkidle');assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Horizontal overflow');assert.ok(await page.evaluate(()=>[...document.images].filter(i=>!i.hidden&&i.getBoundingClientRect().width>0).every(i=>i.complete&&i.naturalWidth>0)),'Broken image')}
   await open('/');assert.match((await page.locator('h1').innerText()).replace(/\s+/g,' '),/A world of places\. A spectrum of colours\./);assert.equal(await page.locator('.hero .scene').count(),1);assert.ok(await page.evaluate(()=>document.fonts.check('400 16px Montserrat')&&document.fonts.check('700 16px Montserrat')));assert.match(await page.locator('.hero-copy h1').evaluate(e=>getComputedStyle(e).fontFamily),/Montserrat/);assert.equal(await page.locator('.palette-tile').count(),2);assert.equal(await page.locator('#themes a').count(),5);assert.ok(await page.evaluate(()=>document.querySelector('#palettes').getBoundingClientRect().bottom<=document.querySelector('#themes').getBoundingClientRect().top));assert.ok(await page.locator('.hero-copy h1').evaluate(e=>parseFloat(getComputedStyle(e).fontSize)<=21));await layout();await page.screenshot({path:'test-results/'+name+'-home.png',fullPage:true});
   await page.locator('a[href="#palettes"]').click();await page.locator('a[href="/spectrum/amber/"]').click();await page.waitForURL('**/spectrum/amber/');assert.equal(await page.locator('.collection-card').count(),1);
   await page.locator('.collection-card a').click();await page.waitForURL('**/collections/golden-hour/');assert.equal(await page.locator('h1').innerText(),'Golden Hour');assert.equal(await page.locator('select').count(),0);assert.match(await page.locator('.spec-list').innerText(),/92 × 32 cm/);await layout();
   await page.screenshot({path:'test-results/'+name+'-collection.png',fullPage:true});
   await page.getByRole('button',{name:'Add collection to basket'}).click();
   await open('/');await page.locator('#themes a[href="/themes/woodland/"]').click();await page.waitForURL('**/themes/woodland/');assert.equal(await page.locator('.collection-card').count(),1);await layout();
   await page.locator('.collection-card a').click();await page.waitForURL('**/collections/golden-hour/');assert.match(await page.locator('.price').innerText(),/£165/);await page.getByRole('button',{name:'Add collection to basket'}).click();assert.equal(await page.locator('#basket-count').innerText(),'2');
   await page.locator('#view-basket').click();await page.waitForURL('**/basket/');assert.equal(await page.locator('.basket-row').count(),1);assert.match(await page.locator('#basket-total').innerText(),/£330/);await page.getByLabel('Quantity of Golden Hour').selectOption('3');assert.match(await page.locator('#basket-total').innerText(),/£495/);
   await page.getByRole('button',{name:'Remove Golden Hour'}).click();assert.match(await page.locator('#basket-items').innerText(),/empty/);assert.ok(await page.locator('#checkout').isDisabled());
   await open('/prints/');assert.ok(page.url().endsWith('/spectrum/'));await layout();
   assert.deepEqual(errors,[]);await page.close();console.log(name+' passed');
  }
 }finally{if(browser)await browser.close();server.kill()}
})().catch(e=>{console.error(e);process.exitCode=1});
