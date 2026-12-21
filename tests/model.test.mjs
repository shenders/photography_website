import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {matches,dimensions,price,validAperture,apertureStyle,frameCompatible,addItem,basketTotal,templates} from '../src/model.mjs';
const catalogue=JSON.parse(await readFile('data/catalogue.json','utf8'));
const scenes=JSON.parse(await readFile('data/scenes.json','utf8'));
const {prints,collections,sizes,finishes}=catalogue, find=id=>prints.find(p=>p.id===id);
test('combined palette, orientation, search and subject filters',()=>{
 assert.deepEqual(prints.filter(p=>matches(p,{palette:'amber',orientation:'Portrait',subject:'Architecture',q:'arch'})).map(p=>p.id),['ochre-arch']);
 assert.equal(prints.filter(p=>matches(p,{palette:'sage',orientation:'Portrait'})).length,0);
});
test('all six curated palettes have matching prints',()=>{for(const p of catalogue.palettes)assert.ok(prints.some(x=>matches(x,{palette:p.id})))});
test('proportionate dimensions and demo pricing',()=>{
 assert.deepEqual(dimensions(find('ochre-arch'),sizes[1]),[30,45]);
 assert.deepEqual(dimensions(find('golden-woodland'),sizes[1]),[45,30]);
 assert.equal(price(sizes[1],finishes[1]),69);
});
test('aperture validation and normalised CSS',()=>{
 const a={x:.1,y:.2,w:.5,h:.3,fit:'cover'};
 assert.ok(validAperture(a));assert.equal(apertureStyle(a),'left:10%;top:20%;width:50%;height:30%');
 for(const b of [{...a,x:-.1},{...a,w:1},{...a,h:0},{...a,fit:'stretch'},{...a,x:NaN}])assert.ok(!validAperture(b));
});
test('every scene aperture is valid, collections fit with matching orientations',()=>{
 for(const s of scenes){assert.ok(s.apertures.length);for(const a of s.apertures)assert.ok(validAperture(a))}
 for(const c of collections)assert.ok(frameCompatible(scenes.find(s=>s.id===c.scene),c.members.map(find)));
 assert.ok(!frameCompatible(scenes[0],[find('ochre-arch'),find('last-light')]));
});
test('basket distinguishes configurations and aggregates identical items',()=>{
 const base={kind:'print',id:'ochre-arch',members:['ochre-arch'],size:'small',finish:'oak',price:55};
 const a=addItem([],base),b=addItem(a,base),c=addItem(b,{...base,finish:'white'});
 assert.equal(a[0].quantity,1);assert.equal(b[0].quantity,2);assert.equal(c.length,2);assert.equal(basketTotal(c),165);
});
test('all templates have compatible available sample artwork',()=>{
 for(const t of Object.values(templates))for(const orientation of t)assert.ok(prints.some(p=>p.orientation===orientation))
});
test('all PNG assets are genuine PNG and have the expected orientation',async()=>{
 for(const p of prints){const b=await readFile('public'+p.image);assert.equal(b.subarray(0,8).toString('hex'),'89504e470d0a1a0a');assert.equal(b.readUInt32BE(16)>b.readUInt32BE(20)?'Landscape':'Portrait',p.orientation)}
 for(const s of scenes){const b=await readFile('public'+s.image);assert.equal(b.readUInt32BE(16),s.width);assert.equal(b.readUInt32BE(20),s.height)}
});
