import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp,cp,readFile,writeFile,rm,mkdir,access} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {execFileSync} from 'node:child_process';
test('world build connects multiple locations to the same collection and supports editorial-only photography; release option omits team reference',async()=>{
 const dir=await mkdtemp(join(tmpdir(),'spectra-world-'));
 try{
  for(const name of ['src','scripts','assets','public','data'])await cp(name,join(dir,name),{recursive:true});
  const file=join(dir,'data/catalogue.json'),data=JSON.parse(await readFile(file,'utf8'));
  for(const record of [...data.prints,...data.collections])delete record.locationIds;
  data.locations=[{id:'fixture-one',name:'Fixture One',latitude:52,longitude:0,story:'Example only'},{id:'fixture-two',name:'Fixture Two',latitude:18,longitude:40},{id:'fixture-photo',name:'Photo only',latitude:-20,longitude:100},{id:'fixture-empty',name:'Unpublished',latitude:0,longitude:0}];
  data.prints[0].locationIds=['fixture-one','fixture-two'];
  data.collections[0].locationIds=['fixture-one'];
  data.prints.push({...data.prints[0],id:'editorial-fixture',locationIds:['fixture-photo']});
  await writeFile(file,JSON.stringify(data));
  execFileSync(process.execPath,['scripts/build.mjs'],{cwd:dir});
  const read=path=>readFile(join(dir,'dist',path),'utf8');
  const hub=await read('world/index.html');
  for(const id of ['fixture-one','fixture-two','fixture-photo'])assert.match(hub,new RegExp('href="/world/'+id+'/'));
  assert.doesNotMatch(hub,/fixture-empty/);
  for(const id of ['fixture-one','fixture-two']){
   const page=await read('world/'+id+'/index.html');assert.match(page,/href="\/collections\/woodland-gold\//);assert.match(page,/href="\/images\/art\/IMG_1770.webp"/);
  }
  const portfolio=await read('world/fixture-photo/index.html');assert.match(portfolio,/Individual photographs are not available to purchase/);assert.doesNotMatch(portfolio,/collection-card|basket.*submit/);
  const product=await read('collections/woodland-gold/index.html');assert.match(product,/href="\/world\/fixture-one\//);assert.match(product,/href="\/world\/fixture-two\//);
  execFileSync(process.execPath,['scripts/build.mjs','--hide-team'],{cwd:dir});
  assert.doesNotMatch(await read('index.html'),/href="\/team\/"/);
  assert.doesNotMatch(await read('about/index.html'),/href="\/team\/"/);
  await assert.rejects(access(join(dir,'dist/team/index.html')));
 }finally{await rm(dir,{recursive:true,force:true})}
});
