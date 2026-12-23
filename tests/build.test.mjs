import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile,readdir,stat} from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
import {join} from 'node:path';
import {createHash} from 'node:crypto';
execFileSync(process.execPath,['scripts/build.mjs']);
execFileSync(process.execPath,['scripts/build.mjs','--studio']);
async function walk(dir){const out=[];for(const e of await readdir(dir,{withFileTypes:true})){const p=join(dir,e.name);if(e.isDirectory())out.push(...await walk(p));else out.push(p)}return out}
const files=await walk('dist'),pages=files.filter(p=>p.endsWith('index.html'));
test('public pages with metadata and working internal links',async()=>{
 const {activeLocations}=await import('../src/model.mjs');
 const catalogue=JSON.parse(await readFile('data/catalogue.json','utf8'));
 assert.equal(pages.length,12+activeLocations(catalogue).length);
 for(const page of pages){
  const html=await readFile(page,'utf8');
  assert.match(html,/<h1>/);assert.match(html,/<meta name="description"/);assert.match(html,/noindex,nofollow/);
  for(const [,url] of html.matchAll(/(?:href|src)="(\/[^"]+)"/g)){
    const pathname=new URL(url,'https://preview.invalid').pathname;
    const dest=join('dist',pathname);const info=await stat(dest);if(info.isDirectory())await stat(join(dest,'index.html'));
  }
  assert.doesNotMatch(html,/Gallery Builder|href="\/prints|href="\/gallery|href="\/scene-studio|name="size"|name="finish"/);
 }
});
test('home directs to palette; palette links to complete collections only',async()=>{
 const html=await readFile('dist/index.html','utf8');assert.match(html,/A world of places\.<br> A spectrum of colours\./);assert.match(html,/href="#palettes"/);
 const amber=await readFile('dist/spectrum/amber/index.html','utf8');assert.match(amber,/href="\/collections\/woodland-gold\//);assert.doesNotMatch(amber,/href="\/collections\/quiet-horizons\//);
 const detail=await readFile('dist/collections/woodland-gold/index.html','utf8');assert.match(detail,/132 × 42 cm/);assert.doesNotMatch(detail,/Add collection to basket|£/);assert.match(detail,/Price to be confirmed/);assert.doesNotMatch(detail,/<select|<input(?! type="color")/);
});
test('scene editor is excluded from public build but retained in separate local studio output',async()=>{
 assert.ok(!files.some(f=>/scene-studio|studio\.mjs|scenes\.json/.test(f)));const html=await readFile('dist-studio/scene-studio/index.html','utf8');assert.match(html,/src="\/studio.mjs"/);
 assert.match(await readFile('dist/_redirects','utf8'),/\/prints\/\* \/spectrum\//);
});
test('build preserves all artwork and room image bytes exactly',async()=>{
 for(const file of files.filter(p=>p.startsWith('dist/images/')&&/\.(png|webp)$/.test(p))){
  const sum=b=>createHash('sha256').update(b).digest('hex');
  assert.equal(sum(await readFile(file)),sum(await readFile(file.replace('dist/','public/'))));
 }
});

test('collection-led homepage avoids repeated room imagery and introduces the founder',async()=>{
 const home=await readFile('dist/index.html','utf8');
 assert.equal((home.match(/class="scene"/g)||[]).length,1);
 assert.match(home,/Framed photographs,<br> chosen to work together/);
 assert.match(home,/physicist and my work involves studying spectra/);
 assert.match(home,/Digitally created room/);
 assert.match(home,/href="\/spectrum\/amber\/"/);
 assert.doesNotMatch(home,/href="\/spectrum\/sage\/"/);
 assert.doesNotMatch(home,/Featured collections|href="\/spectrum\/azure\/"/);
 for(const id of ['woodland-gold']){
  const detail=await readFile('dist/collections/'+id+'/index.html','utf8');
  assert.match(detail,/Original photographs shown in a digitally created room/);
  assert.doesNotMatch(detail,/Why these colours work together|Scandinavian interiors/);
 }
});

test('local brand fonts are packaged with their licence and preloaded on public pages',async()=>{
 const css=await readFile('dist/style.css','utf8');
 assert.match(css,/font-family:Montserrat/);
 for(const name of ['montserrat-regular.woff','montserrat-bold.woff']){
  const font=await readFile('dist/fonts/'+name);
  assert.equal(font.subarray(0,4).toString(),'wOFF');
  assert.ok(css.includes('/fonts/'+name));
  assert.deepEqual(font,await readFile('public/fonts/'+name));
 }
 assert.match(await readFile('dist/fonts/OFL-Montserrat.txt','utf8'),/SIL OPEN FONT LICENSE/);
 for(const page of pages)assert.match(await readFile(page,'utf8'),/rel="preload" href="\/fonts\/montserrat-regular.woff" as="font"/);
});

test('theme discovery is subordinate to palette and each populated tag links to the canonical collection',async()=>{
 const home=await readFile('dist/index.html','utf8');
 assert.ok(home.indexOf('id="palettes"')<home.indexOf('id="themes"'));
 assert.ok(home.indexOf('id="themes"')<home.indexOf('class="section founder-section"'));
 const catalogue=JSON.parse(await readFile('data/catalogue.json','utf8'));
 const cards=html=>[...html.matchAll(/<article class="collection-card">.*?<\/article>/gs)].map(m=>m[0]);
 const hub=await readFile('dist/themes/index.html','utf8');
 for(const theme of catalogue.themes){
  const sets=catalogue.collections.filter(c=>c.themeIds?.includes(theme.id));
  const href='/themes/'+theme.id+'/';
  if(!sets.length){
   assert.ok(!home.includes(href));assert.ok(!hub.includes(href));
   assert.ok(!pages.includes('dist'+href+'index.html'));
   continue;
  }
  assert.ok(home.includes(href));assert.ok(hub.includes(href));
  const themed=await readFile('dist'+href+'index.html','utf8');
  const themeCards=cards(themed);
  assert.equal(themeCards.length,sets.length);
  for(const c of sets){
   const link='/collections/'+c.id+'/';
   const paletteCards=cards(await readFile('dist/spectrum/'+c.palette+'/index.html','utf8'));
   assert.equal(themeCards.find(card=>card.includes(link)),paletteCards.find(card=>card.includes(link)));
   assert.ok(themeCards.some(card=>card.includes(link)));
  }
 }
 assert.equal(pages.filter(p=>p.startsWith('dist/collections/')).length,catalogue.collections.length);
 const themeSection=home.split('id="themes"')[1].split('</section>')[0];
 assert.doesNotMatch(themeSection,/<img|class="button"|class="scene"/);
});


test('Woodland Gold is the only public product and original photographs are directly inspectable',async()=>{
 const catalogue=JSON.parse(await readFile('dist/data/catalogue.json','utf8'));
 assert.deepEqual(catalogue.collections.map(c=>c.id),['woodland-gold']);
 const detail=await readFile('dist/collections/woodland-gold/index.html','utf8');
 for(const id of ['IMG_1770','IMG_1776','IMG_1787'])assert.match(detail,new RegExp('href="/images/art/'+id+'\\.webp"'));
 for(const colour of ['#D8AA45','#B87532','#777344','#A28C76','#49382C'])assert.ok(detail.includes(colour));
 assert.doesNotMatch(detail,/Add collection to basket|£|Golden Hour|Quiet Horizons/);
 assert.equal((detail.match(/class="aperture"/g)||[]).length,3);
 const scene=detail.split('class="product-room"')[1].split('</figure>')[0];
 assert.equal((scene.match(/object-fit:cover;object-position:center;transform:scale/g)||[]).length,3);
 assert.match(detail,/20 × 29 cm visible opening/);assert.match(detail,/39 × 29 cm visible opening/);
 const individual=detail.split('class="artwork-grid"')[1].split('</section>')[0];
 assert.doesNotMatch(individual,/transform:scale|object-fit:cover/);
});

test('world discovery follows themes and only publishes populated, tagged places',async()=>{
 const data=JSON.parse(await readFile('data/catalogue.json','utf8'));
 const {activeLocations,collectionsForLocation,photosForLocation}=await import('../src/model.mjs');
 const home=await readFile('dist/index.html','utf8'),world=await readFile('dist/world/index.html','utf8');
 assert.ok(home.indexOf('id="themes"')<home.indexOf('id="world"'));
 assert.ok(home.indexOf('id="world"')<home.indexOf('class="section founder-section"'));
 assert.match(world,/src="\/maps\/world.png"/);
 assert.match(world,/Made with Natural Earth/);
 assert.deepEqual(await readFile('dist/maps/world.png'),await readFile('public/maps/world.png'));
 const active=activeLocations(data);
 assert.equal((world.match(/class="world-pin"/g)||[]).length,active.length);
 for(const place of active){
  const url='/world/'+place.id+'/';assert.ok(world.includes('href="'+url+'"'));
  const page=await readFile('dist'+url+'index.html','utf8');
  for(const c of collectionsForLocation(data.collections,data.prints,place.id))assert.ok(page.includes('href="/collections/'+c.id+'/"'));
  for(const p of photosForLocation(data.prints,place.id))assert.ok(page.includes('href="'+p.image+'"'));
  assert.doesNotMatch(page,/Add collection to basket|name="size"/);
 }
 for(const place of data.locations??[])if(!active.includes(place))assert.ok(!pages.includes('dist/world/'+place.id+'/index.html'));
});

test('preview team reference lists all six AI profiles with activation prompts',async()=>{
 const home=await readFile('dist/index.html','utf8'),page=await readFile('dist/team/index.html','utf8');
 assert.match(home,/href="\/team\/">Meet the team/);
 assert.match(page,/not real people or employees/);
 assert.equal((page.match(/class="team-card"/g)||[]).length,6);
 for(const name of ['Lucy','Julie','Albert','Jason','Rachel','Sophie']){
  assert.match(page,new RegExp('<h2>'+name+'</h2>'));
  assert.ok(page.includes('agents/'+name.toUpperCase()+'.md'));
 }
});

test('Woodland Gold displays the founder-approved three-paragraph description exactly once',async()=>{
 const data=JSON.parse(await readFile('data/catalogue.json','utf8'));
 const c=data.collections.find(c=>c.id==='woodland-gold');
 const detail=await readFile('dist/collections/woodland-gold/index.html','utf8');
 assert.equal(c.blurb.length,3);
 assert.match(c.blurb[0],/^What I like about these three photographs/);
 assert.match(c.blurb[1],/^I've chosen the photograph with the sunlight/);
 assert.match(c.blurb[2],/^I think this collection would work really well above a sofa/);
 assert.ok(detail.includes('<div class="description">'+c.blurb.map(p=>'<p>'+p+'</p>').join('')+'</div>'));
 for(const paragraph of c.blurb)assert.equal(detail.split(paragraph).length,2);
 for(const page of pages){
  const html=await readFile(page,'utf8');
  assert.doesNotMatch(html,/Scandinavian interiors|honeyed light|tonal sophistication|thoughtfully curated|warm taupe softens/i);
 }
});

test('room colour preview is opt-in and uses dimension-matched separate masks',async()=>{
 const detail=await readFile('dist/collections/woodland-gold/index.html','utf8');
 const home=await readFile('dist/index.html','utf8');
 assert.match(detail,/<details class="room-colours" data-room-colours>/);
 assert.match(detail,/Try it in your colours/);
 assert.equal((detail.match(/<input type="color"/g)||[]).length,2);
 assert.match(detail,/data-reset-colours/);
 assert.match(detail,/class="colour-canvas" aria-hidden="true" hidden/);
 assert.doesNotMatch(home,/data-room-colours|colour-canvas/);
 const sceneData=JSON.parse(await readFile('data/scenes.json','utf8'));
 const room=sceneData.find(s=>s.id==='woodland-gold-room');
 for(const region of room.colourPreview){
  assert.ok(detail.includes('data-mask="'+region.mask+'"'));
  assert.equal(region.presets.length,14);
  assert.equal(new Set(region.presets.map(p=>p.hex)).size,14);
  assert.equal(new Set(region.presets.map(p=>p.label)).size,14);
  for(const preset of region.presets){
   assert.match(preset.hex,/^#[0-9a-f]{6}$/i);
   assert.ok(detail.includes('data-colour="'+preset.hex+'" aria-label="'+region.label+': '+preset.label+'"'));
  }
  assert.ok(region.presets.some(p=>p.label==='Purple'));
  const mask=await readFile('dist'+region.mask,'utf8');
  assert.match(mask,new RegExp('width="'+room.width+'" height="'+room.height+'"'));
  assert.match(mask,/<mask /);
  assert.equal(mask,await readFile('public'+region.mask,'utf8'));
  assert.match(region.mask,/-v2\.svg$/);
 }
 const wall=await readFile('dist'+room.colourPreview.find(r=>r.id==='wall').mask,'utf8');
 const sofa=await readFile('dist'+room.colourPreview.find(r=>r.id==='sofa').mask,'utf8');
 const silhouette=sofa.match(/<path fill="white" d="([^"]+)"/)[1];
 assert.ok(wall.includes('<path fill="black" d="'+silhouette+'"/>'),'Wall and sofa share the exact boundary');
});
