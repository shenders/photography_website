import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {activePalettes,collectionsForPalette,activeThemes,collectionsForTheme,validThemeTags,layoutBounds,validLayout,validAperture,apertureStyle,mountPreviewScale,frameCompatible,addCollection,normalizeBasket,basketTotal} from '../src/model.mjs';
const catalogue=JSON.parse(await readFile('data/catalogue.json','utf8'));
const scenes=JSON.parse(await readFile('data/scenes.json','utf8'));
const demo=JSON.parse(await readFile('data/demo-catalogue.json','utf8')).collections;
const {prints,collections}=catalogue,find=id=>prints.find(p=>p.id===id);
test('palette discovery shows only palette groups with collections',()=>{
 assert.deepEqual(activePalettes(catalogue).map(p=>p.id),['amber']);
 assert.deepEqual(collectionsForPalette(collections,'amber').map(c=>c.id),['woodland-gold']);
 assert.equal(collectionsForPalette(collections,'slate').length,0);
});
test('themes are optional, support multiple subject tags and hide empty categories',()=>{
 const active=activeThemes(catalogue).map(t=>t.id);
 assert.deepEqual(active,['woodland','nature','autumn']);
 assert.deepEqual(collectionsForTheme(collections,'nature').map(c=>c.id),['woodland-gold']);
 assert.deepEqual(collectionsForTheme(collections,'woodland'),collectionsForTheme(collections,'nature'));
 assert.equal(collectionsForTheme(collections,'cityscapes').length,0);
 const untagged={...collections[0],themeIds:undefined};
 assert.ok(validThemeTags(untagged,catalogue.themes));
 assert.ok(validThemeTags({...untagged,themeIds:[]},catalogue.themes));
 assert.equal(collectionsForTheme([untagged],'woodland').length,0);
 assert.equal(collectionsForPalette([untagged],'amber').length,1);
 assert.ok(!validThemeTags({...untagged,themeIds:['unknown']},catalogue.themes));
 assert.ok(!validThemeTags({...untagged,themeIds:['woodland','woodland']},catalogue.themes));
 assert.ok(!validThemeTags({...untagged,themeIds:'woodland'},catalogue.themes));
 for(const c of collections)assert.ok(validThemeTags(c,catalogue.themes));
});
test('fixed products are complete collection designs, not options',()=>{
 assert.equal(catalogue.sizes,undefined);assert.equal(catalogue.finishes,undefined);
 for(const c of collections){assert.ok(validLayout(c.members));assert.equal(c.price,null);assert.ok(c.frameFinish);assert.ok(c.mount);assert.ok(c.members.every(m=>find(m.printId)))}
 assert.deepEqual(layoutBounds(collections[0].members),{width:132,height:42});
 assert.deepEqual(collections[0].members.map(m=>m.x),[0,40,100]);
 assert.equal(validLayout([{...collections[0].members[0]},{...collections[0].members[1],x:2}]),false);
});
test('layout allows different print sizes with physical frame dimensions and spacing',()=>{
 const items=[{printId:'a',width:30,height:20,frameWidth:32,frameHeight:22,x:0,y:0},{printId:'b',width:10,height:15,frameWidth:12,frameHeight:17,x:35,y:2}];
 assert.ok(validLayout(items));assert.deepEqual(layoutBounds(items),{width:47,height:22});
});
test('aperture validation and normalised CSS',()=>{
 const a={x:.1,y:.2,w:.5,h:.3,fit:'cover'};
 assert.ok(validAperture(a));assert.equal(apertureStyle(a),'left:10%;top:20%;width:50%;height:30%');
 for(const b of [{...a,x:-.1},{...a,w:1},{...a,h:0},{...a,fit:'stretch'},{...a,x:NaN}])assert.ok(!validAperture(b));
});
test('every collection fits mapped room and print orientations',()=>{
 for(const s of scenes){assert.ok(s.apertures.length);for(const a of s.apertures)assert.ok(validAperture(a))}
 for(const c of collections){assert.ok(frameCompatible(scenes.find(s=>s.id===c.scene),c.members.map(m=>find(m.printId))));assert.ok(c.members.every(m=>(m.frameWidth>m.frameHeight?'Landscape':'Portrait')===find(m.printId).orientation))}
});
test('basket stores only collection IDs and quantity, aggregating identical sets',()=>{
 const a=addCollection([],'golden-hour',demo),b=addCollection(a,'golden-hour',demo),c=addCollection(b,'quiet-horizons',demo);
 assert.deepEqual(a,[{id:'golden-hour',quantity:1}]);assert.deepEqual(c,[{id:'golden-hour',quantity:2},{id:'quiet-horizons',quantity:1}]);assert.equal(basketTotal(c,demo),440);
});
test('basket discards obsolete products and ignores arbitrary prices or configuration',()=>{
 const raw=[{id:'ochre-arch',quantity:1},{id:'golden-hour',quantity:2,price:1,finish:'black'},{id:'quiet-horizons',quantity:-1},null,{id:'golden-hour',quantity:1}];
 assert.deepEqual(normalizeBasket(raw,demo),[{id:'golden-hour',quantity:3}]);assert.equal(basketTotal(raw,demo),495);
 assert.deepEqual(normalizeBasket({},collections),[]);
});
test('unpriced originals cannot enter the basket, including injected stored items',()=>{
 assert.deepEqual(addCollection([],'woodland-gold',collections),[]);
 assert.deepEqual(normalizeBasket([{id:'woodland-gold',quantity:2}],collections),[]);
 assert.equal(basketTotal([{id:'woodland-gold',quantity:2}],collections),0);
});
test('real photo and scene files have exact formats and dimensions',async()=>{
 for(const p of prints){const b=await readFile('public'+p.image);assert.equal(b.subarray(0,4).toString(),'RIFF');assert.equal(b.subarray(8,12).toString(),'WEBP');assert.equal(p.pixelWidth>p.pixelHeight?'Landscape':'Portrait',p.orientation)}
 const c=collections[0],s=scenes.find(s=>s.id===c.scene),b=await readFile('public'+s.image);
 assert.equal(b.subarray(0,8).toString('hex'),'89504e470d0a1a0a');assert.equal(b.readUInt32BE(16),1536);assert.equal(b.readUInt32BE(20),1024);
 assert.deepEqual(s.apertures.map(a=>[a.x*s.width,a.y*s.height,a.w*s.width,a.h*s.height]),[[424,249,120,174],[667,249,234,174],[1024,249,120,174]]);
});

test('location discovery joins photos and canonical collections across several places without duplicates',async()=>{
 const {activeLocations,collectionsForLocation,photosForLocation,validLocationData,mapPosition}=await import('../src/model.mjs');
 const places=[{id:'a',name:'A',latitude:50,longitude:1},{id:'b',name:'B',latitude:-40,longitude:170},{id:'c',name:'C',latitude:0,longitude:0},{id:'empty',name:'Empty',latitude:0,longitude:-10}];
 const prints=[{id:'p1',locationIds:['a','b']},{id:'p2',locationIds:['a']},{id:'portfolio',locationIds:['c']}];
 const collections=[{id:'set',locationIds:['a'],members:[{printId:'p1'},{printId:'p2'}]}];
 const data={locations:places,prints,collections};
 assert.ok(validLocationData(data));
 assert.deepEqual(activeLocations(data).map(l=>l.id),['a','b','c']);
 assert.deepEqual(collectionsForLocation(collections,prints,'a').map(c=>c.id),['set']);
 assert.deepEqual(collectionsForLocation(collections,prints,'b').map(c=>c.id),['set']);
 assert.deepEqual(collectionsForLocation(collections,prints,'c'),[]);
 assert.deepEqual(photosForLocation(prints,'c').map(p=>p.id),['portfolio']);
 assert.deepEqual(mapPosition({latitude:0,longitude:0}),{x:50,y:50});
 assert.deepEqual(mapPosition({latitude:90,longitude:-180}),{x:0,y:0});
 assert.deepEqual(mapPosition({latitude:-90,longitude:180}),{x:100,y:100});
 assert.ok(!validLocationData({...data,locations:[{...places[0],latitude:91},...places.slice(1)]}));
 assert.ok(!validLocationData({...data,prints:[{id:'p',locationIds:['unknown']}]}));
 assert.ok(!validLocationData({...data,locations:[...places,places[0]]}));
});

test('approved Woodland Gold crops retain the left-centre-right order and complete composition',()=>{
 const c=collections[0];
 assert.deepEqual(c.members.map(m=>find(m.printId).image),['/images/art/IMG_1770.webp','/images/art/IMG_1776.webp','/images/art/IMG_1787.webp']);
 assert.deepEqual(c.members.map(m=>[m.nominalFrameWidth,m.nominalFrameHeight]),[[30,40],[50,40],[30,40]]);
 assert.deepEqual(c.members.slice(1).map((m,i)=>m.x-c.members[i].x-c.members[i].frameWidth),[8,8]);
 for(const p of prints)assert.ok(Math.abs(p.pixelWidth/p.pixelHeight-(p.orientation==='Portrait'?3/4:4/3))<0.001);
 assert.ok(scenes.find(s=>s.id===c.scene).apertures.every(a=>a.fit==='cover'));
 assert.deepEqual(c.members.map(m=>m.mountOpening),[{width:20,height:29},{width:39,height:29},{width:20,height:29}]);
 assert.deepEqual(c.members.map(m=>m.candidatePrint),[{widthInches:9,heightInches:12},{widthInches:16,heightInches:12},{widthInches:9,heightInches:12}]);
 assert.ok(Math.abs(mountPreviewScale(c.members[0])-30.48/29)<1e-9);
 assert.ok(Math.abs(mountPreviewScale(c.members[1])-40.64/39)<1e-9);
 assert.equal(mountPreviewScale({}),1);
});

test('room colour masks preserve untouched pixels, independent regions and shading',async()=>{
 const {colourPixel,applyMaskedColour}=await import('../src/room-colours.mjs');
 const original=new Uint8ClampedArray([171,147,130,255,100,90,80,255,220,200,180,255,171,147,130,255]);
 const result=new Uint8ClampedArray(original);
 const wallMask=new Uint8ClampedArray([0,0,0,255,0,0,0,255,0,0,0,0,0,0,0,0]);
 const sofaMask=new Uint8ClampedArray([0,0,0,0,0,0,0,0,0,0,0,255,0,0,0,0]);
 applyMaskedColour(original,result,wallMask,'#ab9382','#a1ad96');
 assert.deepEqual([...result.slice(0,3)],[161,173,150]);
 assert.ok(result[4]<result[0]);
 assert.deepEqual(result.slice(8),original.slice(8));
 const first=result.slice(0,8);
 applyMaskedColour(original,result,sofaMask,'#b9a38d','#344f68');
 assert.deepEqual(result.slice(0,8),first);
 assert.notDeepEqual(result.slice(8,12),original.slice(8,12));
 assert.deepEqual(result.slice(12),original.slice(12));
 assert.deepEqual(colourPixel(171,147,130,'#ab9382','#a1ad96'),[161,173,150]);
 // Partial mask coverage blends rather than producing hard or fully tinted edges.
 const soft=new Uint8ClampedArray(original);wallMask[3]=128;
 applyMaskedColour(original,soft,wallMask,'#ab9382','#a1ad96');
 assert.ok(soft[0]>161&&soft[0]<171);
});
