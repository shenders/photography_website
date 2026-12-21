import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile,readdir,stat} from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
import {join} from 'node:path';
import {createHash} from 'node:crypto';
execFileSync(process.execPath,['scripts/build.mjs']);
async function walk(dir){const out=[];for(const e of await readdir(dir,{withFileTypes:true})){const p=join(dir,e.name);if(e.isDirectory())out.push(...await walk(p));else out.push(p)}return out}
const files=await walk('dist'),pages=files.filter(p=>p.endsWith('index.html'));
test('16 independently addressable static pages with working internal links',async()=>{
 assert.equal(pages.length,16);
 for(const page of pages){
  const html=await readFile(page,'utf8');
  assert.match(html,/<h1>/);assert.match(html,/<meta name="description"/);assert.match(html,/noindex,nofollow/);
  for(const [,url] of html.matchAll(/(?:href|src)="(\/[^"]+)"/g)){
    const path=new URL(url,'https://preview.invalid').pathname;
    let dest=join('dist',path);const info=await stat(dest);if(info.isDirectory())await stat(join(dest,'index.html'));
  }
 }
});
test('build preserves artwork and room PNG bytes exactly',async()=>{
 for(const file of files.filter(p=>p.startsWith('dist/images/')&&p.endsWith('.png'))){
  const sum=b=>createHash('sha256').update(b).digest('hex');
  assert.equal(sum(await readFile(file)),sum(await readFile(file.replace('dist/','public/'))));
 }
});
