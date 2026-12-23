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
   await open('/');assert.match((await page.locator('h1').innerText()).replace(/\s+/g,' '),/A world of places\. A spectrum of colours\./);assert.equal(await page.locator('.hero .scene').count(),1);assert.ok(await page.evaluate(()=>document.fonts.check('400 16px Montserrat')&&document.fonts.check('700 16px Montserrat')));assert.match(await page.locator('.hero-copy h1').evaluate(e=>getComputedStyle(e).fontFamily),/Montserrat/);assert.equal(await page.locator('.palette-tile').count(),1);assert.equal(await page.locator('#themes a').count(),3);assert.ok(await page.evaluate(()=>document.querySelector('#palettes').getBoundingClientRect().bottom<=document.querySelector('#themes').getBoundingClientRect().top));assert.ok(await page.locator('.hero-copy h1').evaluate(e=>parseFloat(getComputedStyle(e).fontSize)<=21));await layout();await page.screenshot({path:'test-results/'+name+'-home.png',fullPage:true});
   await page.locator('a[href="#palettes"]').click();await page.locator('a[href="/spectrum/amber/"]').click();await page.waitForURL('**/spectrum/amber/');assert.equal(await page.locator('.collection-card').count(),1);
   await page.locator('.collection-card a').click();await page.waitForURL('**/collections/woodland-gold/');assert.equal(await page.locator('h1').innerText(),'Woodland Gold');assert.equal(await page.locator('select').count(),0);assert.match(await page.locator('.spec-list').innerText(),/132 × 42 cm/);await layout();
   await page.screenshot({path:'test-results/'+name+'-collection.png',fullPage:true});
   assert.equal(await page.locator('#add-collection').count(),0);
   const panel=page.locator('[data-room-colours]'),canvas=page.locator('.colour-canvas');
   assert.equal(await panel.getAttribute('open'),null);
   assert.equal(await canvas.isVisible(),false);
   await panel.locator('summary').click();
   const wall=panel.getByRole('button',{name:'Wall colour: Sage'});
   await wall.click();await canvas.waitFor({state:'visible'});
   const pixel=(x,y)=>canvas.evaluate((c,[x,y])=>Array.from(c.getContext('2d').getImageData(x,y,1,1).data),[x,y]);
   const wallPixel=await pixel(800,100),sofaBefore=await pixel(830,700),frameBefore=await pixel(390,215);
   // Regression: back/seat upholstery around the scatter cushions and arm under the throw must recolour.
   const changedPoints=[[330,595],[350,811],[440,601],[1338,739],[1400,810]];
   const protectedPoints=[[340,700],[500,700],[1260,810],[1475,740]];
   const changedBefore=await Promise.all(changedPoints.map(([x,y])=>pixel(x,y)));
   const protectedBefore=await Promise.all(protectedPoints.map(([x,y])=>pixel(x,y)));
   await panel.getByRole('button',{name:'Sofa colour: Blue'}).click();
   await page.waitForFunction(before=>{const ctx=document.querySelector('.colour-canvas').getContext('2d');return JSON.stringify(Array.from(ctx.getImageData(830,700,1,1).data))!==JSON.stringify(before)},sofaBefore);
   assert.deepEqual(await pixel(800,100),wallPixel);
   assert.deepEqual(await pixel(390,215),frameBefore);
   for(const [i,[x,y]] of changedPoints.entries())assert.notDeepEqual(await pixel(x,y),changedBefore[i],'Uncoloured upholstery at '+x+','+y);
   for(const [i,[x,y]] of protectedPoints.entries())assert.deepEqual(await pixel(x,y),protectedBefore[i],'Recoloured accessory at '+x+','+y);
   assert.equal(await wall.getAttribute('aria-pressed'),'true');
   await layout();await page.screenshot({path:'test-results/'+name+'-room-colours.png',fullPage:true});
   await panel.locator('[data-reset-colours]').click();assert.equal(await canvas.isVisible(),false);
   await panel.locator('summary').click();
   assert.match(await page.locator('.availability').innerText(),/Price to be confirmed/);
   assert.equal(await page.locator('.artwork-image').count(),3);
   for (const position of ['IMG_1770','IMG_1776','IMG_1787']) {
    await page.locator('.artwork-image[href="/images/art/'+position+'.webp"]').click();
    await page.waitForURL('**/images/art/'+position+'.webp');
    await page.goBack();
   }
   for(const theme of ['woodland','nature','autumn']){
    await open('/');await page.locator('#themes a[href="/themes/'+theme+'/"]').click();await page.waitForURL('**/themes/'+theme+'/');assert.equal(await page.locator('.collection-card').count(),1);await layout();
    await page.locator('.collection-card a').click();await page.waitForURL('**/collections/woodland-gold/');assert.equal(await page.locator('h1').innerText(),'Woodland Gold');
   }
   await open('/');await page.locator('#world a.text-link').click();await page.waitForURL('**/world/');await layout();
   assert.equal(await page.locator('h1').innerText(),'Explore the World');
   const pins=await page.locator('.world-pin').count();
   assert.equal(pins,await page.locator('.location-card').count());
   const places=await page.locator('.world-pin').evaluateAll(links=>links.map(l=>l.getAttribute('href')));
   for(const route of places){await open('/world/');await page.locator('.world-pin[href="'+route+'"]').click();await page.waitForURL('**'+route);await layout();assert.equal(await page.locator('#add-collection').count(),0)}
   await open('/world/');await page.screenshot({path:'test-results/'+name+'-world.png',fullPage:true});
   await open('/');await page.locator('a[href="/team/"]').click();await page.waitForURL('**/team/');await layout();
   assert.equal(await page.locator('.team-card').count(),6);await page.locator('.team-card summary').first().click();assert.equal(await page.locator('.team-card details[open]').count(),1);
   await open('/basket/');assert.match(await page.locator('#basket-items').innerText(),/empty/);assert.ok(await page.locator('#checkout').isDisabled());
   await open('/prints/');assert.ok(page.url().endsWith('/spectrum/'));await layout();
   assert.deepEqual(errors,[]);await page.close();console.log(name+' passed');
  }
 }finally{if(browser)await browser.close();server.kill()}
})().catch(e=>{console.error(e);process.exitCode=1});

