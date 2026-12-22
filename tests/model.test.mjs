import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {activePalettes,collectionsForPalette,activeThemes,collectionsForTheme,validThemeTags,layoutBounds,validLayout,validAperture,apertureStyle,frameCompatible,addCollection,normalizeBasket,basketTotal} from '../src/model.mjs';
const catalogue=JSON.parse(await readFile('data/catalogue.json','utf8'));
const scenes=JSON.parse(await readFile('data/scenes.json','utf8'));
const {prints,collections}=catalogue,find=id=>prints.find(p=>p.id===id);
test('palette discovery shows only palette groups with collections',()=>{
 assert.deepEqual(activePalettes(catalogue).map(p=>p.id),['amber','sage']);
 assert.deepEqual(collectionsForPalette(collections,'amber').map(c=>c.id),['golden-hour']);
 assert.equal(collectionsForPalette(collections,'slate').length,0);
});
test('themes are optional, support multiple subject tags and hide empty categories',()=>{
 const active=activeThemes(catalogue).map(t=>t.id);
 assert.deepEqual(active,['mountains','coastal','woodland','architecture','countryside']);
 assert.deepEqual(collectionsForTheme(collections,'coastal').map(c=>c.id),['golden-hour']);
 assert.deepEqual(collectionsForTheme(collections,'woodland'),collectionsForTheme(collections,'coastal'));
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
 for(const c of collections){assert.ok(validLayout(c.members));assert.ok(c.price>0);assert.ok(c.frameFinish);assert.ok(c.mount);assert.ok(c.members.every(m=>find(m.printId)))}
 assert.deepEqual(layoutBounds(collections[0].members),{width:92,height:32});
 assert.deepEqual(layoutBounds(collections[1].members),{width:68,height:22});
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
 for(const c of collections){assert.ok(frameCompatible(scenes.find(s=>s.id===c.scene),c.members.map(m=>find(m.printId))));assert.ok(c.members.every(m=>(m.width>m.height?'Landscape':'Portrait')===find(m.printId).orientation))}
});
test('basket stores only collection IDs and quantity, aggregating identical sets',()=>{
 const a=addCollection([],'golden-hour',collections),b=addCollection(a,'golden-hour',collections),c=addCollection(b,'quiet-horizons',collections);
 assert.deepEqual(a,[{id:'golden-hour',quantity:1}]);assert.deepEqual(c,[{id:'golden-hour',quantity:2},{id:'quiet-horizons',quantity:1}]);assert.equal(basketTotal(c,collections),440);
});
test('basket discards obsolete products and ignores arbitrary prices or configuration',()=>{
 const raw=[{id:'ochre-arch',quantity:1},{id:'golden-hour',quantity:2,price:1,finish:'black'},{id:'quiet-horizons',quantity:-1},null,{id:'golden-hour',quantity:1}];
 assert.deepEqual(normalizeBasket(raw,collections),[{id:'golden-hour',quantity:3}]);assert.equal(basketTotal(raw,collections),495);
 assert.deepEqual(normalizeBasket({},collections),[]);
});
test('all PNG assets are genuine PNG and have expected dimensions and orientation',async()=>{
 for(const p of prints){const b=await readFile('public'+p.image);assert.equal(b.subarray(0,8).toString('hex'),'89504e470d0a1a0a');assert.equal(b.readUInt32BE(16)>b.readUInt32BE(20)?'Landscape':'Portrait',p.orientation)}
 for(const s of scenes){const b=await readFile('public'+s.image);assert.equal(b.readUInt32BE(16),s.width);assert.equal(b.readUInt32BE(20),s.height)}
});
