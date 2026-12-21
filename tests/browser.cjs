// Optional end-to-end check: npm install --no-save playwright && npx playwright install chromium
// Run: node tests/browser.cjs  (uses installed Chrome if CHROMIUM_PATH is provided)
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const {spawn,execFileSync}=require('node:child_process');
const fs=require('node:fs/promises');
const path=require('node:path');
const base='http://127.0.0.1:4173';
(async()=>{
 execFileSync(process.execPath,['scripts/build.mjs']);
 const server=spawn(process.execPath,['scripts/serve.mjs'],{stdio:['ignore','pipe','inherit']});
 let browser;
 try{
  await new Promise((resolve,reject)=>{server.stdout.once('data',resolve);server.once('error',reject)});
  browser=await chromium.launch(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{});
  await fs.mkdir('test-results',{recursive:true});
  for(const [name,viewport] of [['desktop',{width:1440,height:900}],['phone',{width:390,height:844}]]){
   const page=await browser.newPage({viewport});
   const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('response',r=>{if(r.status()>=400)errors.push(r.url()+' '+r.status())});
   async function open(route){await page.goto(base+route);await page.waitForLoadState('networkidle')}
   async function layout(){assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Horizontal overflow');assert.ok(await page.evaluate(()=>[...document.images].filter(i=>!i.hidden&&i.getBoundingClientRect().width>0).every(i=>i.complete&&i.naturalWidth>0)),'Broken image')}
   await open('/');assert.match(await page.locator('h1').innerText(),/A world of places\. A spectrum of colours\./);await layout();
   await page.screenshot({path:'test-results/'+name+'-home.png',fullPage:true});
   if(name==='phone'){await page.getByRole('button',{name:'Menu'}).click();assert.equal(await page.getByRole('button',{name:'Menu'}).getAttribute('aria-expanded'),'true');await page.getByRole('navigation').getByRole('link',{name:'Prints',exact:true}).click();await page.waitForLoadState('networkidle')}
   await open('/spectrum/');await page.getByRole('link',{name:/^Amber/}).first().click();await page.waitForLoadState('networkidle');assert.equal(await page.locator('#results').innerText(),'3 prints');
   await page.getByLabel('Orientation',{exact:true}).selectOption('Portrait');assert.equal(await page.locator('#results').innerText(),'1 print');await page.getByLabel('Palette',{exact:true}).selectOption('sage');assert.equal(await page.locator('#results').innerText(),'0 prints');await page.getByRole('button',{name:'Clear'}).click();await page.waitForFunction(()=>document.querySelector('#results').innerText==='6 prints');await layout();
   await open('/prints/ochre-arch/');await page.locator('#configuration select[name=size]').selectOption('medium');await page.locator('#configuration select[name=finish]').selectOption('oak');assert.match(await page.locator('#configured-price').innerText(),/£69/);await page.getByRole('button',{name:'Add to demo basket'}).click();await layout();
   await open('/collections/golden-hour/');await page.locator('#configuration select[name=finish]').selectOption('oak');assert.match(await page.locator('#configured-price').innerText(),/£165/);await page.getByRole('button',{name:'Add to demo basket'}).click();await layout();await page.screenshot({path:'test-results/'+name+'-collection.png',fullPage:true});
   await open('/gallery/');await page.locator('select[name=template]').selectOption('pair');await page.evaluate(()=>window.originalRoom=document.querySelector('[data-room-preview] .scene-bg'));
   await page.getByLabel('Print 1',{exact:true}).selectOption('quiet-hills');
   assert.ok(await page.evaluate(()=>window.originalRoom===document.querySelector('[data-room-preview] .scene-bg')));
   assert.ok(await page.locator('[data-room-preview] .aperture img').first().getAttribute('src').then(s=>s.endsWith('sage-hills.png')));
   await page.getByRole('button',{name:'Move print 1 right'}).click();await page.getByRole('button',{name:'Add arrangement to demo basket'}).click();await layout();
   await open('/basket/');assert.equal(await page.locator('.basket-row').count(),3);assert.ok(await page.locator('#checkout').isDisabled());await page.getByRole('button',{name:'Remove'}).first().click();assert.equal(await page.locator('.basket-row').count(),2);await layout();
   await open('/scene-studio/');await page.locator('#sample-scene').selectOption('single-sage');await page.evaluate(()=>window.originalRoom=document.querySelector('#editor-preview .scene-bg'));await page.getByLabel('Aperture 1 Artwork').selectOption('blue-hour');assert.ok(await page.evaluate(()=>window.originalRoom===document.querySelector('#editor-preview .scene-bg')));
   const r=await page.locator('#editor-preview .scene').boundingBox(),a=await page.locator('#editor-preview .aperture').boundingBox();assert.ok(Math.abs((a.x-r.x)/r.width-526/1536)<.005);assert.ok(Math.abs((a.y-r.y)/r.height-59/1024)<.005);
   await page.getByRole('button',{name:'Save local draft'}).click();await page.reload();await page.waitForLoadState('networkidle');await page.getByRole('button',{name:'Load saved draft'}).click();assert.equal(await page.getByLabel('Aperture 1 Artwork').inputValue(),'blue-hour');
   await page.locator('#scene-upload').setInputFiles(path.resolve('public/images/scenes/room-landscape.png'));await page.waitForFunction(()=>document.querySelector('#editor-status').textContent.includes('PNG loaded'));
   await page.getByRole('button',{name:'Add rectangle'}).click();await page.getByLabel('Aperture 1 Left').fill('0.25');await page.getByLabel('Aperture 1 Left').press('Tab');await page.getByRole('button',{name:'Save local draft'}).click();await layout();
   assert.deepEqual(errors,[]);await page.close();console.log(name+' passed');
  }
 }finally{if(browser)await browser.close();server.kill()}
})().catch(e=>{console.error(e);process.exitCode=1});
