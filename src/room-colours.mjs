// The source room and artwork are never changed. Recolour only the pixels covered by each mask.
const linear=Array.from({length:256},(_,v)=>{const n=v/255;return n<=.04045?n/12.92:((n+.055)/1.055)**2.4});
const srgb=v=>Math.round(255*(v<=.0031308?12.92*v:1.055*Math.min(1,v)**(1/2.4)-.055));
const rgb=hex=>[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16));
const luminance=(r,g,b)=>.2126*linear[r]+.7152*linear[g]+.0722*linear[b];
const loadImage=async src=>{const img=new Image();img.src=src;await img.decode();return img};
export function colourPixel(r,g,b,reference,target){
 const ratio=luminance(r,g,b)/Math.max(.001,luminance(...rgb(reference)));
 return rgb(target).map(v=>srgb(linear[v]*ratio));
}
export function applyMaskedColour(original,result,mask,reference,target){
 const base=luminance(...rgb(reference)),dest=rgb(target).map(v=>linear[v]);
 for(let i=0;i<original.length;i+=4){
  const alpha=mask[i+3]/255;if(!alpha)continue;
  const ratio=luminance(original[i],original[i+1],original[i+2])/Math.max(.001,base);
  for(let j=0;j<3;j++)result[i+j]=Math.round(result[i+j]*(1-alpha)+srgb(dest[j]*ratio)*alpha);
 }
}
async function setup(panel){
 const scene=panel.closest('.product-visual').querySelector('.scene');
 const original=scene.querySelector('.scene-bg'),canvas=scene.querySelector('.colour-canvas');
 const context=canvas.getContext('2d',{willReadFrequently:true});
 const groups=[...panel.querySelectorAll('[data-colour-region]')];
 const status=panel.querySelector('[role=status]');
 let ready,initial,regions,frame;
 const selections=new Map();
 const reset=()=>{selections.clear();canvas.hidden=true;for(const group of groups){
  group.querySelector('input').value=group.dataset.reference;
  for(const button of group.querySelectorAll('[data-colour]'))button.setAttribute('aria-pressed','false');
 }status.textContent='Original room colours restored.';};
 const initialise=async()=>{
  await original.decode();canvas.width=original.naturalWidth;canvas.height=original.naturalHeight;
  context.drawImage(original,0,0);initial=context.getImageData(0,0,canvas.width,canvas.height);
  const scratch=document.createElement('canvas');scratch.width=canvas.width;scratch.height=canvas.height;
  const ctx=scratch.getContext('2d',{willReadFrequently:true});
  regions=await Promise.all(groups.map(async group=>{
   const mask=await loadImage(group.dataset.mask);
   if(mask.naturalWidth!==canvas.width||mask.naturalHeight!==canvas.height)throw Error('Room mask dimensions do not match');
   ctx.clearRect(0,0,scratch.width,scratch.height);ctx.drawImage(mask,0,0);
   return {id:group.dataset.colourRegion,reference:group.dataset.reference,mask:ctx.getImageData(0,0,scratch.width,scratch.height).data};
  }));
 };
 async function render(){
  if(!selections.size){canvas.hidden=true;return}
  try{
   ready??=initialise();await ready;
   if(!selections.size)return;
   const result=new ImageData(new Uint8ClampedArray(initial.data),canvas.width,canvas.height);
   for(const region of regions){const colour=selections.get(region.id);if(colour)applyMaskedColour(initial.data,result.data,region.mask,region.reference,colour)}
   context.putImageData(result,0,0);canvas.hidden=false;status.textContent='Room colours updated.';
  }catch{canvas.hidden=true;status.textContent='Room colours could not be changed. The original room is still shown.'}
 }
 function choose(group,colour){
  if(!/^#[0-9a-f]{6}$/i.test(colour))return;
  selections.set(group.dataset.colourRegion,colour);
  group.querySelector('input').value=colour;
  for(const button of group.querySelectorAll('[data-colour]'))button.setAttribute('aria-pressed',String(button.dataset.colour===colour));
  cancelAnimationFrame(frame);frame=requestAnimationFrame(render);
 }
 for(const group of groups){
  for(const button of group.querySelectorAll('[data-colour]'))button.addEventListener('click',()=>choose(group,button.dataset.colour));
  group.querySelector('input').addEventListener('input',e=>choose(group,e.target.value));
 }
 panel.querySelector('[data-reset-colours]').addEventListener('click',reset);
}
if(typeof document!=='undefined')for(const panel of document.querySelectorAll('[data-room-colours]'))setup(panel);
