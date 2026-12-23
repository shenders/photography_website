export const isPriced = c => Number.isFinite(c.price) && c.price > 0;
export const money = n => new Intl.NumberFormat('en-GB',{style:'currency',currency:'GBP',maximumFractionDigits:0}).format(n);
export const validAperture = a => [a.x,a.y,a.w,a.h].every(Number.isFinite) && a.x>=0 && a.y>=0 && a.w>0 && a.h>0 && a.x+a.w<=1.000001 && a.y+a.h<=1.000001 && ['cover','contain'].includes(a.fit);
export const apertureStyle = a => `left:${a.x*100}%;top:${a.y*100}%;width:${a.w*100}%;height:${a.h*100}%`;
export const collectionsForPalette = (collections,id) => collections.filter(c=>c.palette===id);
export const activePalettes = ({palettes,collections}) => palettes.filter(p=>collectionsForPalette(collections,p.id).length);
// Optional collection-level subject tags; an untagged collection remains available by palette.
export const collectionsForTheme = (collections,id) => collections.filter(c=>Array.isArray(c.themeIds)&&c.themeIds.includes(id));
export const activeThemes = ({themes=[],collections}) => themes.filter(t=>collectionsForTheme(collections,t.id).length);
export function validThemeTags(collection,themes){
 const tags=collection.themeIds;
 return tags===undefined||(Array.isArray(tags)&&new Set(tags).size===tags.length&&tags.every(id=>themes.some(t=>t.id===id)));
}
export function layoutBounds(members){
 return {width:Math.max(...members.map(m=>m.x+m.frameWidth)), height:Math.max(...members.map(m=>m.y+m.frameHeight))};
}
// Cover the opening first, then simulate the extra overlap from an oversized print.
export function mountPreviewScale(m){
 if(!m.mountOpening||!m.candidatePrint)return 1;
 const {width,height}=m.mountOpening;
 const {widthInches,heightInches}=m.candidatePrint;
 return Math.max(1,Math.min(widthInches*2.54/width,heightInches*2.54/height));
}
export function validLayout(members){
 if(!Array.isArray(members)||members.length<2)return false;
 return members.every((m,i)=>[m.x,m.y,m.frameWidth,m.frameHeight].every(Number.isFinite)&&m.x>=0&&m.y>=0&&m.frameWidth>0&&m.frameHeight>0&&((m.width===null&&m.height===null)||([m.width,m.height].every(Number.isFinite)&&m.width>0&&m.height>0&&m.frameWidth>=m.width&&m.frameHeight>=m.height))&&members.every((n,j)=>i===j||m.x+m.frameWidth<=n.x||n.x+n.frameWidth<=m.x||m.y+m.frameHeight<=n.y||n.y+n.frameHeight<=m.y));
}
export function frameCompatible(scene,prints){
 return scene.apertures.length===prints.length && scene.apertures.every((a,i)=>((a.w*scene.width)/(a.h*scene.height)>1?'Landscape':'Portrait')===prints[i].orientation);
}
// Only fixed collection IDs and quantities are stored, never a customer-created configuration or price.
export function normalizeBasket(raw,collections){
 if(!Array.isArray(raw))return [];
 const counts=new Map();
 for(const item of raw){
  if(!item||!collections.some(c=>c.id===item.id&&isPriced(c))||!Number.isInteger(item.quantity)||item.quantity<1)continue;
  counts.set(item.id,Math.min(99,(counts.get(item.id)||0)+item.quantity));
 }
 return [...counts].map(([id,quantity])=>({id,quantity}));
}
export function addCollection(items,id,collections){
 return normalizeBasket([...items,{id,quantity:1}],collections);
}
export function basketTotal(items,collections){
 return normalizeBasket(items,collections).reduce((total,item)=>total+collections.find(c=>c.id===item.id).price*item.quantity,0);
}


// Places are editorial discovery tags, not a second product catalogue.
export const hasLocation = (record,id) => Array.isArray(record.locationIds)&&record.locationIds.includes(id);
export const photosForLocation = (prints,id) => prints.filter(p=>hasLocation(p,id));
export const collectionsForLocation = (collections,prints,id) => collections.filter(c=>hasLocation(c,id)||c.members.some(m=>hasLocation(prints.find(p=>p.id===m.printId)??{},id)));
export const activeLocations = ({locations=[],prints,collections}) => locations.filter(l=>photosForLocation(prints,l.id).length||collectionsForLocation(collections,prints,l.id).length);
export const mapPosition = ({latitude,longitude}) => ({x:(longitude+180)/360*100,y:(90-latitude)/180*100});
export function validLocationData({locations=[],prints,collections}){
 const ids=locations.map(l=>l.id);
 const tags=r=>r.locationIds===undefined||(Array.isArray(r.locationIds)&&new Set(r.locationIds).size===r.locationIds.length&&r.locationIds.every(id=>ids.includes(id)));
 return new Set(ids).size===ids.length&&locations.every(l=>typeof l.id==='string'&&/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(l.id)&&typeof l.name==='string'&&l.name.trim()&&Number.isFinite(l.latitude)&&Math.abs(l.latitude)<=90&&Number.isFinite(l.longitude)&&Math.abs(l.longitude)<=180)&&[...prints,...collections].every(tags);
}
