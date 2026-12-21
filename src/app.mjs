import {money,dimensions,price,matches,validAperture,apertureStyle,templates,basketTotal,addItem,frameCompatible} from './model.mjs';
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const el=(tag,attrs={},text='')=>{const n=document.createElement(tag);for(const [k,v] of Object.entries(attrs))n.setAttribute(k,v);if(text)n.textContent=text;return n};
const [catalogue,scenes]=await Promise.all(['/data/catalogue.json','/data/scenes.json'].map(async url=>{const r=await fetch(url);if(!r.ok)throw Error('Cannot load data');return r.json()}));
const {prints,collections,sizes,finishes}=catalogue;
const find=id=>prints.find(p=>p.id===id);
const read=(key,fallback)=>{try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}};
let basket=read('spectraveller-basket-v1',[]);
const saveBasket=()=>{try{localStorage.setItem('spectraveller-basket-v1',JSON.stringify(basket))}catch{}$('#basket-count').textContent=basket.reduce((n,i)=>n+i.quantity,0)};
saveBasket();
$('.menu-toggle').addEventListener('click',e=>{const open=$('.nav').classList.toggle('open');e.currentTarget.setAttribute('aria-expanded',String(open))});
function storeItem(item,status){basket=addItem(basket,item);saveBasket();status.textContent='Added to demo basket.'}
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
function schematic(items,size,finish,host){
  const wall=el('div',{class:'gallery-wall','aria-label':'Relative scale layout'});
  // 240 cm equivalent wall width; fixed relative size across template and size selection.
  for(const p of items){const [w,h]=dimensions(p,size);const f=el('div',{class:'gallery-frame '+finish.id,style:'width:'+w/240*100+'%;aspect-ratio:'+w+'/'+h});f.append(el('img',{src:p.image,alt:p.title}));wall.append(f)}
  host.replaceChildren(wall);
}
function preview(items,size,finish,host){
  let drawing=host.querySelector('[data-layout-preview]');
  let roomHost=host.querySelector('[data-room-preview]');
  if(!drawing){
    host.replaceChildren();
    roomHost=el('div',{'data-room-preview':''});
    drawing=el('div',{'data-layout-preview':'',class:'preview-panel'});
    host.append(roomHost,drawing);
  }
  schematic(items,size,finish,drawing);
  drawing.append(el('p',{class:'muted'},'Proportional layout · sample '+size.label.toLowerCase()+' prints, '+finish.label.toLowerCase()+'.'));
  const room=scenes.find(s=>frameCompatible(s,items));
  if(room){
    sceneNode(room,items,roomHost);
    let label=roomHost.querySelector('p');
    if(!label){label=el('p',{class:'muted'},'Illustrative natural oak room · fixed frame arrangement; centred crop to aperture, not a scale reference.');roomHost.append(label)}
  }else{roomHost.replaceChildren()}
}
if(document.body.dataset.page==='prints'){
 const form=$('#filters'),params=new URLSearchParams(location.search);
 for(const input of form.elements)if(input.name&&params.has(input.name))input.value=params.get(input.name);
 function update(){
   const f=Object.fromEntries(new FormData(form));let count=0;
   for(const card of $$('[data-product]')){const visible=matches(find(card.dataset.product),f);card.hidden=!visible;if(visible)count++}
   $('#results').textContent=count+' print'+(count===1?'':'s');$('#no-results').hidden=count>0;
   const p=new URLSearchParams(Object.entries(f).filter(([,v])=>v));history.replaceState(null,'',location.pathname+(p.size?'?'+p:''));
 }
 form.addEventListener('input',update);form.addEventListener('reset',()=>setTimeout(update,0));form.addEventListener('submit',e=>e.preventDefault());update();if(params.has('search'))form.elements.q.focus();
}
if(document.body.dataset.page==='detail'){
 const form=$('#configuration'),{kind,id}=form.dataset;
 const item=kind==='print'?find(id):collections.find(c=>c.id===id);
 const members=kind==='print'?[item]:item.members.map(find);
 function config(){return {size:sizes.find(s=>s.id===form.elements.size.value),finish:finishes.find(s=>s.id===form.elements.finish.value)}}
 function update(){
  const {size,finish}=config();
  $('#dimensions').textContent=members.map(p=>p.title+': '+dimensions(p,size).join(' × ')+' cm').join(' · ');
  $('#configured-price').textContent=money(price(size,finish)*members.length)+' demo price';
  preview(members,size,finish,$('#product-preview'));
 }
 form.addEventListener('input',()=>{$('#added').textContent='';update()});
 form.addEventListener('submit',e=>{e.preventDefault();const {size,finish}=config();storeItem({kind,id,title:item.title,members:members.map(p=>p.id),size:size.id,finish:finish.id,price:price(size,finish)*members.length},$('#added'))});update();
}
if(document.body.dataset.page==='gallery'){
 const form=$('#gallery-form'),slots=$('#slots');let members=[];
 let layout;
 function reset(){
   layout=form.elements.template.value;
   members=templates[layout].map((orientation,i)=>prints.filter(p=>p.orientation===orientation)[i%prints.filter(p=>p.orientation===orientation).length].id);
   renderSlots();update();
 }
 function renderSlots(){
  slots.replaceChildren();
  members.forEach((id,i)=>{
   const p=find(id),row=el('div',{class:'slot'}),label=el('label',{},'Print '+(i+1)+' · '+p.orientation),select=el('select',{'aria-label':'Print '+(i+1)});
   // Statement supports either orientation; other layouts use fixed slot orientations.
   for(const option of prints.filter(q=>layout==='statement'||q.orientation===templates[layout][i])){const opt=el('option',{value:option.id},option.title);select.append(opt)}
   select.value=id;select.addEventListener('change',()=>{members[i]=select.value;renderSlots();update()});label.append(select);
   const actions=el('div',{class:'slot-actions'});
   for(const [symbol,delta] of [['←',-1],['→',1]]){
     const j=i+delta,b=el('button',{type:'button',class:'plain-button','aria-label':'Move print '+(i+1)+' '+(delta<0?'left':'right')},symbol);
     // Move within same orientation; in mixed layout two landscape slots can swap across portrait.
     const target=delta<0?members.map(find).findLastIndex((q,k)=>k<i&&q.orientation===p.orientation):members.map(find).findIndex((q,k)=>k>i&&q.orientation===p.orientation);
     b.disabled=target===-1;b.addEventListener('click',()=>{[members[i],members[target]]=[members[target],members[i]];renderSlots();update()});actions.append(b)
   }
   row.append(label,actions);slots.append(row);
  });
 }
 function update(){
   const size=sizes.find(s=>s.id===form.elements.size.value),finish=finishes.find(s=>s.id===form.elements.finish.value),items=members.map(find);
   preview(items,size,finish,$('#gallery-preview'));
   $('#gallery-price').textContent=money(price(size,finish)*items.length)+' demo total';
   $('#gallery-note').textContent='Prints retain their proportions; mixed layout reorders landscape prints without changing the portrait slot.';
   $('#gallery-status').textContent='';
 }
 form.elements.template.addEventListener('change',reset);form.elements.size.addEventListener('change',update);form.elements.finish.addEventListener('change',update);
 form.addEventListener('submit',e=>{e.preventDefault();const size=sizes.find(s=>s.id===form.elements.size.value),finish=finishes.find(s=>s.id===form.elements.finish.value);storeItem({kind:'gallery',id:layout,title:'Custom gallery · '+members.length+' prints',members:[...members],size:size.id,finish:finish.id,price:price(size,finish)*members.length},$('#gallery-status'))});reset();
}
if(document.body.dataset.page==='basket'){
 function render(){
  const host=$('#basket-items');host.replaceChildren();
  if(!basket.length)host.append(el('p',{},'Your demo basket is empty.'));
  basket.forEach((item,i)=>{
    const row=el('div',{class:'basket-row'}),info=el('div');info.append(el('strong',{},item.title),el('p',{},item.members.map(id=>find(id)?.title||id).join(' · ')),el('p',{},sizes.find(s=>s.id===item.size)?.label+' · '+finishes.find(f=>f.id===item.finish)?.label));
    const right=el('div'),quantity=el('select',{'aria-label':'Quantity for '+item.title});
    for(let n=1;n<=Math.max(10,item.quantity);n++)quantity.append(el('option',{value:n},String(n)));
    quantity.value=item.quantity;quantity.addEventListener('change',()=>{basket[i].quantity=Number(quantity.value);saveBasket();render()});
    const remove=el('button',{class:'plain-button',type:'button'},'Remove');remove.addEventListener('click',()=>{basket.splice(i,1);saveBasket();render()});
    right.append(el('p',{},money(item.price*item.quantity)),quantity,remove);row.append(info,right);host.append(row);
  });$('#basket-total').replaceChildren(el('strong',{},'Demo total'),el('strong',{},money(basketTotal(basket))));
 }render();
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
