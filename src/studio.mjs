import {validAperture,apertureStyle} from './model.mjs';
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const el=(tag,attrs={},text='')=>{const n=document.createElement(tag);for(const [k,v] of Object.entries(attrs))n.setAttribute(k,v);if(text)n.textContent=text;return n};
const [catalogue,scenes]=await Promise.all(['/data/catalogue.json','/data/scenes.json'].map(async url=>{const r=await fetch(url);if(!r.ok)throw Error('Cannot load data');return r.json()}));
const {prints}=catalogue;
const find=id=>prints.find(p=>p.id===id);
const read=(key,fallback)=>{try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}};
function sceneNode(s,items,host){
  let root=host.querySelector('.scene');
  if(!root || root.dataset.scene!==s.id || root.dataset.image!==s.image || root.dataset.geometry!==JSON.stringify(s.apertures)){
    host.replaceChildren();root=el('div',{class:'scene','data-scene':s.id,'data-image':s.image,'data-geometry':JSON.stringify(s.apertures),style:'aspect-ratio:'+s.width+'/'+s.height});
    root.append(el('img',{class:'scene-bg',src:s.image,alt:'Illustrative interior with empty frames'}));
    for(const a of s.apertures){const aperture=el('span',{class:'aperture',style:apertureStyle(a)});aperture.append(el('img',{style:'object-fit:'+a.fit,alt:''}));root.append(aperture)}
    host.append(root);
  }
  $$('.aperture img',root).forEach((img,i)=>{if(items[i]){img.src=items[i].image;img.alt=items[i].title;img.hidden=false}else{img.removeAttribute('src');img.hidden=true}});
  return root;
}
if(document.body.dataset.page==='editor'){
 let draft=null,chosen=[],start=null;const area=$('#editor-image'),status=$('#editor-status');
 const msg=t=>status.textContent=t;
 function load(s,art=[]){draft=structuredClone(s);draft.status='draft';chosen=art.length?art:draft.apertures.map((a,i)=>prints.filter(p=>p.orientation===((a.w*draft.width)/(a.h*draft.height)>1?'Landscape':'Portrait'))[0].id);$('#scene-name').value=draft.name;$('#scene-tags').value=draft.tags.join(', ');$('#scene-finish').value=draft.finish||'oak';draw()}
 function draw(){
  area.replaceChildren();if(!draft)return;
  area.append(el('img',{src:draft.image,alt:'Empty frame scene for aperture mapping'}));
  draft.apertures.forEach((a,i)=>area.append(el('div',{class:'editor-box',style:apertureStyle(a)},String(i+1))));
  const fields=$('#aperture-fields');fields.replaceChildren();
  draft.apertures.forEach((a,i)=>{
    const group=el('div',{class:'geometry'});group.append(el('strong',{},'Aperture '+(i+1)));
    const remove=el('button',{class:'plain-button',type:'button'},'Remove');remove.addEventListener('click',()=>{draft.apertures.splice(i,1);chosen.splice(i,1);draw()});group.append(remove);
    for(const [key,name] of [['x','Left'],['y','Top'],['w','Width'],['h','Height']]){
      const label=el('label',{},name),input=el('input',{type:'number',min:'0',max:'1',step:'0.001',value:a[key].toFixed(6),'aria-label':'Aperture '+(i+1)+' '+name});
      input.addEventListener('change',()=>{const next={...a,[key]:Number(input.value)};if(validAperture(next)){draft.apertures[i]=next;draw();msg('Geometry updated.')}else{input.value=a[key].toFixed(6);msg('Invalid rectangle: keep it inside the image with positive dimensions.')}});label.append(input);group.append(label)
    }
    for(const [name,opts,current,change] of [['Fit',[['cover','Crop to fill'],['contain','Fit entire artwork']],a.fit,v=>{a.fit=v;draw()}],['Artwork',prints.map(p=>[p.id,p.title]),chosen[i],v=>{chosen[i]=v;sceneNode(draft,chosen.map(find),$('#editor-preview'))}]]){
      const label=el('label',{},name),select=el('select',{'aria-label':'Aperture '+(i+1)+' '+name});opts.forEach(([v,t])=>select.append(el('option',{value:v},t)));select.value=current;select.addEventListener('change',()=>change(select.value));label.append(select);group.append(label)
    }fields.append(group)
  });sceneNode(draft,chosen.map(find),$('#editor-preview'));
 }
 function append(a){if(!draft){msg('Upload or load a scene first.');return}if(!validAperture(a)){msg('Draw a larger rectangle inside the image.');return}draft.apertures.push(a);chosen.push(prints[0].id);draw()}
 const point=e=>{const b=area.getBoundingClientRect();return [Math.max(0,Math.min(1,(e.clientX-b.left)/b.width)),Math.max(0,Math.min(1,(e.clientY-b.top)/b.height))]};
 area.addEventListener('pointerdown',e=>{if(!draft)return;start=point(e);area.setPointerCapture(e.pointerId)});
 area.addEventListener('pointerup',e=>{if(!start)return;const [x,y]=point(e),[x0,y0]=start;start=null;if(Math.abs(x-x0)>0.005&&Math.abs(y-y0)>0.005)append({x:Math.min(x,x0),y:Math.min(y,y0),w:Math.abs(x-x0),h:Math.abs(y-y0),fit:'cover'})});
 area.addEventListener('pointercancel',()=>{start=null});
 $('#add-rectangle').addEventListener('click',()=>append({x:.2,y:.2,w:.25,h:.3,fit:'cover'}));
 $('#undo').addEventListener('click',()=>{if(draft){draft.apertures.pop();chosen.pop();draw()}});
 $('#reset').addEventListener('click',()=>{if(draft){draft.apertures=[];chosen=[];draw()}});
 $('#sample-scene').addEventListener('change',e=>{const s=scenes.find(s=>s.id===e.target.value);if(s)load(s)});
 $('#scene-upload').addEventListener('change',async e=>{
   const file=e.target.files[0];if(!file)return;
   if(file.size>3*1024*1024){msg('PNG must be 3 MB or smaller for this local demo.');return}
   const signature=new Uint8Array(await file.slice(0,8).arrayBuffer());if(String(signature)!=='137,80,78,71,13,10,26,10'){msg('Please choose a valid PNG.');return}
   const reader=new FileReader();reader.onload=()=>{const img=new Image();img.onload=()=>{load({id:'draft-'+Date.now(),name:file.name.replace(/\.png$/i,''),tags:[],finish:'oak',image:reader.result,width:img.naturalWidth,height:img.naturalHeight,apertures:[]});msg('PNG loaded. Mark the empty apertures.');};img.onerror=()=>msg('Unable to decode PNG.');img.src=reader.result};reader.readAsDataURL(file)
 });
 $('#save-draft').addEventListener('click',()=>{
   if(!draft||!draft.apertures.length||!$('#scene-name').value.trim()){msg('Name the scene and add at least one aperture.');return}
   draft.name=$('#scene-name').value.trim();draft.tags=$('#scene-tags').value.split(',').map(x=>x.trim()).filter(Boolean);draft.finish=$('#scene-finish').value;
   try{localStorage.setItem('spectraveller-scene-draft-v1',JSON.stringify({scene:draft,chosen}));msg('Draft saved in this browser.')}catch{msg('Browser storage is full. Try a smaller scene PNG.')}
 });
 $('#load-draft').addEventListener('click',()=>{const saved=read('spectraveller-scene-draft-v1',null);if(saved){load(saved.scene,saved.chosen);msg('Local draft loaded.')}else msg('No saved draft found.')});
 load(scenes[0]);$('#sample-scene').value=scenes[0].id;
}
