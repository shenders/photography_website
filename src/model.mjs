export const money = n => new Intl.NumberFormat('en-GB',{style:'currency',currency:'GBP',maximumFractionDigits:0}).format(n);
export const dimensions = (print,size) => print.orientation === 'Portrait' ? [size.short,size.long] : [size.long,size.short];
export const price = (size,finish) => size.price + finish.price;
export const matches = (p,f) => (!f.palette || p.palette.includes(f.palette)) && ['subject','location','orientation','mood'].every(k=>!f[k]||p[k]===f[k]) && (!f.q||[p.title,p.location,p.subject,p.description].join(' ').toLowerCase().includes(f.q.toLowerCase()));
export const validAperture = a => [a.x,a.y,a.w,a.h].every(Number.isFinite) && a.x>=0 && a.y>=0 && a.w>0 && a.h>0 && a.x+a.w<=1.000001 && a.y+a.h<=1.000001 && ['cover','contain'].includes(a.fit);
export const apertureStyle = a => `left:${a.x*100}%;top:${a.y*100}%;width:${a.w*100}%;height:${a.h*100}%`;
export const templates = {
  statement:['Landscape'],
  pair:['Landscape','Landscape'],
  triptych:['Landscape','Landscape','Landscape'],
  mixed:['Landscape','Portrait','Landscape']
};
export function basketTotal(items){return items.reduce((total,item)=>total+item.price*item.quantity,0)}
export function addItem(items,item){
  const key=JSON.stringify([item.kind,item.id,item.members,item.size,item.finish]);
  const found=items.find(i=>i.key===key);
  return found?items.map(i=>i.key===key?{...i,quantity:i.quantity+1}:i):[...items,{...item,key,quantity:1}];
}
export function frameCompatible(scene,prints){
  return scene.apertures.length===prints.length && scene.apertures.every((a,i)=>((a.w*scene.width)/(a.h*scene.height)>1?'Landscape':'Portrait')===prints[i].orientation);
}
