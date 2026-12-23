import {readFile,writeFile,mkdir,cp,rm} from 'node:fs/promises';
import {join} from 'node:path';
import {apertureStyle,mountPreviewScale,money,isPriced,layoutBounds,activePalettes,collectionsForPalette,activeThemes,collectionsForTheme,validThemeTags,validLayout,frameCompatible,activeLocations,photosForLocation,collectionsForLocation,mapPosition,validLocationData} from '../src/model.mjs';
const studio=process.argv.includes('--studio'),showTeam=!process.argv.includes('--hide-team'),out=studio?'dist-studio':'dist';
const team=showTeam?JSON.parse(await readFile('data/team.json','utf8')):[];
const catalogue=JSON.parse(await readFile('data/catalogue.json','utf8'));
const scenes=JSON.parse(await readFile('data/scenes.json','utf8'));
const {prints,collections}=catalogue,palettes=activePalettes(catalogue),themes=activeThemes(catalogue),locations=activeLocations(catalogue);
if(!validLocationData(catalogue))throw Error('Invalid location data');
const find=id=>prints.find(p=>p.id===id), palette=id=>palettes.find(p=>p.id===id),room=c=>scenes.find(s=>s.id===c.scene),art=c=>c.members.map(m=>find(m.printId));
for(const c of collections){if(!validThemeTags(c,catalogue.themes??[])||!validLayout(c.members)||!palette(c.palette)||!room(c)||!frameCompatible(room(c),art(c)))throw Error('Invalid collection: '+c.id);}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
const swatches=c=>'<div class="swatches" aria-hidden="true">'+c.map(x=>'<span class="swatch" style="background:'+x+'"></span>').join('')+'</div>';
const mountedStyle=(m,fit)=>'object-fit:'+fit+';object-position:center'+(fit==='cover'&&mountPreviewScale(m)>1?';transform:scale('+mountPreviewScale(m)+');transform-origin:center':'');
const scene=(c,priority=false,interactive=false)=>{const s=room(c),items=art(c);return '<div class="scene" style="aspect-ratio:'+s.width+'/'+s.height+'"><img class="scene-bg" src="'+s.image+'" alt="Room preview with '+c.members.length+' framed photographs" '+(priority?'fetchpriority="high"':'loading="lazy"')+'>'+(interactive&&s.colourPreview?.length?'<canvas class="colour-canvas" aria-hidden="true" hidden></canvas>':'')+s.apertures.map((a,i)=>'<span class="aperture" style="'+apertureStyle(a)+'"><img src="'+items[i].image+'" alt="'+esc(items[i].alt??items[i].title)+'" style="'+mountedStyle(c.members[i],a.fit)+'" '+(priority?'':'loading="lazy"')+'></span>').join('')+'</div>'};
const roomControls=s=>!s.colourPreview?.length?'':'<details class="room-colours" data-room-colours><summary>Try it in your colours</summary><p>Change the colours of the room to see how the photographs might look at home. The pictures and frames stay the same.</p>'+s.colourPreview.map(region=>'<fieldset data-colour-region="'+esc(region.id)+'" data-mask="'+esc(region.mask)+'" data-reference="'+esc(region.reference)+'"><legend>'+esc(region.label)+'</legend><div class="room-swatches">'+region.presets.map(p=>'<button type="button" data-colour="'+esc(p.hex)+'" aria-label="'+esc(region.label+': '+p.label)+'" aria-pressed="false"><span style="background:'+esc(p.hex)+'"></span><small>'+esc(p.label)+'</small></button>').join('')+'<label class="custom-room-colour"><input type="color" value="'+esc(region.reference)+'" aria-label="Custom '+esc(region.label.toLowerCase())+'"><small>Custom</small></label></div></fieldset>').join('')+'<div class="room-colour-actions"><button type="button" class="plain-button" data-reset-colours>Reset colours</button><p role="status" aria-live="polite"></p></div><p class="muted">Colours are a guide, not an exact paint or fabric match.</p></details>';
const card=c=>'<article class="collection-card"><a href="/collections/'+c.id+'/">'+scene(c)+'<div class="card-info"><div><h3>'+esc(c.title)+'</h3><p>'+c.members.length+' framed prints · '+esc(palette(c.palette).name)+'</p>'+ (c.originalPhotography?'<p class="preview-caption">Digitally created room</p>':'') +'</div><span class="card-price">'+(isPriced(c)?money(c.price)+' <small>demo</small>':'Price to be confirmed')+'</span></div></a></article>';
const tile=p=>'<a class="palette-tile" href="/spectrum/'+p.id+'/">'+swatches(p.colours)+'<div class="palette-label"><h3>'+p.name+'</h3><span aria-hidden="true">→</span></div><p>'+p.description+'</p></a>';
const tiles=()=>'<div class="palette-grid">'+palettes.map(tile).join('')+'</div>';
const themeLinks=()=>'<ul class="theme-links">'+themes.map(t=>'<li><a href="/themes/'+esc(t.id)+'/">'+esc(t.name)+' <span aria-hidden="true">→</span></a></li>').join('')+'</ul>';
const themeDiscovery=()=>themes.length?'<section class="theme-home" id="themes"><div class="wrap theme-home-inner"><h2>Explore by Theme</h2>'+themeLinks()+'</div></section>':'';
const intro=(title,desc)=>'<div class="intro"><h1>'+title+'</h1><p>'+desc+'</p></div>';
const nav=[['/spectrum/','Explore the Spectrum'],['/world/','Explore the World']];
const layout=(path,title,desc,content,page='')=>`<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title)} | Spectraveller Studio</title><meta name="description" content="${esc(desc)}"><meta name="robots" content="noindex,nofollow"><link rel="preload" href="/fonts/montserrat-regular.woff" as="font" type="font/woff" crossorigin><link rel="stylesheet" href="/style.css"><script type="module" src="/app.mjs"></script>${page==='detail'?'<script type="module" src="/room-colours.mjs"></script>':''}${page==='editor'?'<script type="module" src="/studio.mjs"></script>':''}</head><body data-page="${page}"><a class="skip" href="#main">Skip to content</a><header class="site-header"><div class="wrap header-inner"><a class="logo" href="/" aria-label="Spectraveller Studio home"><img src="/brand/spectraveller-studio-logo.svg" alt="Spectraveller Studio"></a><nav aria-label="Main navigation">${nav.map(([url,label])=>'<a href="'+url+'"'+(path.startsWith(url)?' aria-current="page"':'')+'>'+label+'</a>').join('')}</nav><a class="basket-link" href="/basket/" aria-label="Demo basket"><span class="bag-icon" aria-hidden="true"></span><span id="basket-count">0</span></a></div></header><main id="main">${content}</main><footer class="footer"><div class="wrap footer-inner"><div><a href="/"><img src="/brand/spectraveller-studio-logo.svg" alt="Spectraveller Studio"></a><p>Inspired by places. Curated through colour.</p></div><div class="footer-links"><a href="/about/">About &amp; help</a>${showTeam?'<a href="/team/">Meet the team <span class="team-preview-label">(preview)</span></a>':''}</div></div><div class="wrap prototype">Preview · Original photographs shown in digitally created rooms · No orders or payments</div></footer></body></html>`;
await rm(out,{recursive:true,force:true});await mkdir(out,{recursive:true});
await cp('public',out,{recursive:true,filter:source=>studio||!source.includes('/images/')||source==='public/images'||source==='public/images/art'||source==='public/images/scenes'||prints.some(p=>'public'+p.image===source)||collections.some(c=>'public'+room(c).image===source)});await cp('assets/brand',out+'/brand',{recursive:true});
for(const file of ['style.css','app.mjs','model.mjs','room-colours.mjs',...(studio?['studio.mjs']:[])])await cp('src/'+file,out+'/'+file);
await mkdir(out+'/data',{recursive:true});await cp('data/catalogue.json',out+'/data/catalogue.json');if(studio)await cp('data/scenes.json',out+'/data/scenes.json');
let count=0;
async function page(path,title,desc,content,id=''){const dir=join(out,path);await mkdir(dir,{recursive:true});await writeFile(join(dir,'index.html'),layout(path,title,desc,content,id));count++}
const feature=collections[0];
const founderNote='I\'m a physicist and my work involves studying spectra. I also enjoy travelling and taking photographs. I find it interesting how changing the colours in a photograph can help it work alongside another.';
await page('/','Framed photographic collections','Sets of original photographs chosen to work well together and shown in their frames.',`
<section class="hero"><div class="wrap hero-grid">
  <div class="hero-copy">
    <h1>A world of places.<br> A spectrum of colours.</h1>
    <p class="hero-product">Framed photographs,<br> chosen to work together.</p>
    <p class="hero-description">Original photographs, edited and arranged in sets for your home.</p>
    <a class="button" href="#palettes">Explore the Spectrum <span aria-hidden="true">→</span></a>
  </div>
  <figure class="hero-image"><a href="/collections/${feature.id}/">${scene(feature,true)}</a>
    <figcaption><a href="/collections/${feature.id}/"><strong>${esc(feature.title)}</strong> <span>· ${feature.members.length} framed prints →</span></a><span class="preview-caption">${feature.originalPhotography?'Digitally created room':'Illustrative collection'}</span></figcaption>
  </figure>
</div></section>
<section class="section spectrum-home" id="palettes"><div class="wrap">
  <h2>Explore the Spectrum</h2>
  <p class="section-sub">Find a collection by colour.</p>
  ${tiles()}
</div></section>
${themeDiscovery()}
<section class="world-home" id="world"><div class="wrap world-invitation">
 <div><h2>Explore the World</h2><p>Discover the places behind the photographs.</p><a class="text-link" href="/world/">Explore the map →</a></div>
 <div class="world-mini"><img src="/maps/world.png" alt="" width="1440" height="720" loading="lazy"></div>
</div></section>
<section class="section founder-section"><div class="wrap founder-grid">
  <h2>Photography and colour</h2>
  <div class="founder-copy"><p>${founderNote}</p><p class="founder-signature">Stuart Henderson · Founder</p><a class="text-link" href="/about/">About Spectraveller →</a></div>
</div></section>`,'home');
await page('/spectrum/','Explore the Spectrum','Browse framed photographic collections by colour.','<section class="section"><div class="wrap"><h1>Explore the Spectrum</h1><p class="section-sub">Find a collection that works with the colours in your home.</p>'+tiles()+(themes.length?'<p class="alternate-discovery"><a class="text-link" href="/themes/">Explore by Theme →</a></p>':'')+'</div></section>');
for(const p of palettes){
 const sets=collectionsForPalette(collections,p.id);
 await page('/spectrum/'+p.id+'/',p.name+' collections',p.description,'<section class="section"><div class="wrap"><a class="back-link" href="/spectrum/">← Explore the Spectrum</a><h1>'+p.name+'</h1><div class="palette-intro">'+swatches(p.colours)+'<p>'+p.description+'</p></div><div class="collection-grid">'+sets.map(card).join('')+'</div></div></section>');
}
if(themes.length){
 await page('/themes/','Explore by Theme','Browse framed photographic collections by subject.','<section class="section"><div class="wrap"><a class="back-link" href="/#themes">← Home</a><h1>Explore by Theme</h1><p class="section-sub">Find collections featuring subjects that interest you.</p>'+themeLinks()+'<p class="alternate-discovery"><a class="text-link" href="/spectrum/">Explore the Spectrum →</a></p></div></section>');
 for(const t of themes){
  const sets=collectionsForTheme(collections,t.id);
  await page('/themes/'+t.id+'/',t.name+' collections',t.description,'<section class="section"><div class="wrap"><a class="back-link" href="/themes/">← Explore by Theme</a><h1>'+esc(t.name)+'</h1><p class="section-sub">'+esc(t.description)+'</p><div class="collection-grid">'+sets.map(card).join('')+'</div></div></section>');
 }
}
// Map and location pages are static, accessible link-based navigation, with no external map service.
const locationURL=l=>'/world/'+l.id+'/';
const mapPins=locations.map(l=>{
 const {x,y}=mapPosition(l);
 return '<a class="world-pin" href="'+locationURL(l)+'" style="left:clamp(22px,'+x+'%,calc(100% - 22px));top:clamp(22px,'+y+'%,calc(100% - 22px))" aria-label="Explore '+esc(l.name)+'" title="'+esc(l.name)+'"><span class="pin-dot" aria-hidden="true"></span><span class="pin-name">'+esc(l.name)+'</span></a>';
}).join('');
const locationLinks=locations.map(l=>{
 const sets=collectionsForLocation(collections,prints,l.id),photos=photosForLocation(prints,l.id);
 const thumbnail=photos[0];
 const summary=[sets.length?sets.length+' collection'+(sets.length===1?'':'s'):'',photos.length?photos.length+' photograph'+(photos.length===1?'':'s'):''].filter(Boolean).join(' · ');
 return '<li><a class="location-card" href="'+locationURL(l)+'">'+(thumbnail?'<img src="'+thumbnail.image+'" alt="" loading="lazy">':'')+'<div><h3>'+esc(l.name)+'</h3><p>'+esc(summary)+'</p></div><span aria-hidden="true">→</span></a></li>';
}).join('');
await page('/world/','Explore the World','Discover where the photographs were taken and see the collections from those places.',
 '<section class="section world-section"><div class="wrap"><h1>Explore the World</h1><p class="section-sub">Find out where the photographs were taken and see the pictures and collections from those places.</p><figure class="world-map"><div class="world-map-image" role="group" aria-label="World map with links to photographed places"><img src="/maps/world.png" alt="World map showing land and oceans" width="1440" height="720">'+mapPins+'</div><figcaption>Made with Natural Earth'+(locations.length?' · Select a marker or a location below.':'')+'</figcaption></figure>'+
 (locations.length?'<h2 class="world-list-heading">Places to explore</h2><ul class="location-list">'+locationLinks+'</ul>':'<p class="world-empty">Locations will be added here as the photographs are linked to places.</p><a class="text-link" href="/spectrum/">Explore the current collections →</a>')+'</div></section>','world');
for(const l of locations){
 const sets=collectionsForLocation(collections,prints,l.id),photos=photosForLocation(prints,l.id);
 const portfolio=photos.map(p=>'<figure class="world-photo"><a href="'+p.image+'" aria-label="View full photograph: '+esc(p.alt??p.title)+'"><img src="'+p.image+'" alt="'+esc(p.alt??p.title)+'" loading="lazy"></a>'+(p.story?'<figcaption>'+esc(p.story)+'</figcaption>':'')+'</figure>').join('');
 await page(locationURL(l),l.name+' photography','See photographs and collections from '+l.name+'.',
 '<section class="section"><div class="wrap"><a class="back-link" href="/world/">← Explore the World</a><h1>'+esc(l.name)+'</h1>'+(l.story?'<p class="section-sub">'+esc(l.story)+'</p>':'')+
 (sets.length?'<section class="world-location-block"><h2>Collections from this place</h2><div class="collection-grid">'+sets.map(card).join('')+'</div></section>':'')+
 (photos.length?'<section class="world-location-block"><h2>Photography</h2><p class="section-sub">View the full photographs. Individual photographs are not available to purchase.</p><div class="world-photo-grid">'+portfolio+'</div></section>':'')+'</div></section>','location');
}
function designNotes(c){
 if(!c.designNotes)return '';
 return '<section class="section design-notes"><div class="wrap notes-grid"><div><h2>Why these colours work together</h2>'+swatches(c.colours??palette(c.palette).colours)+'</div><div><p>'+esc(c.designNotes.harmony)+'</p><h3>In your home</h3><p>'+esc(c.designNotes.interior)+'</p>'+(c.originalPhotography?'':'<p class="muted sample-note">Design notes for this illustrative collection.</p>')+'</div></div></section>';
}
function diagram(c){
 const {width,height}=layoutBounds(c.members);
 const displayedArt=m=>m.mountOpening?'<div style="width:'+100*m.mountOpening.width/m.frameWidth+'%;height:'+100*m.mountOpening.height/m.frameHeight+'%;overflow:hidden"><img src="'+find(m.printId).image+'" alt="'+esc(find(m.printId).title)+'" style="width:100%;height:100%;'+mountedStyle(m,'cover')+'"></div>':'<img src="'+find(m.printId).image+'" alt="'+esc(find(m.printId).title)+'" style="width:'+(m.width===null?76:100*m.width/m.frameWidth)+'%;height:'+(m.height===null?72:100*m.height/m.frameHeight)+'%;object-fit:contain">';
 return '<div class="dimensioned"><div class="layout-width">'+width+' cm overall</div><div class="layout-body"><div class="layout-height">'+height+' cm</div><div class="layout-wall" style="aspect-ratio:'+width+'/'+height+'">'+c.members.map(m=>'<div class="layout-frame" style="left:'+100*m.x/width+'%;top:'+100*m.y/height+'%;width:'+100*m.frameWidth/width+'%;height:'+100*m.frameHeight/height+'%">'+displayedArt(m)+'</div>').join('')+'</div></div></div>';
}
for(const c of collections){
 const bounds=layoutBounds(c.members), real=c.originalPhotography;
 const price=isPriced(c)?'<p class="price">'+money(c.price)+' <small>demo price · complete collection</small></p>':'<p class="availability">Price to be confirmed</p>';
 const purchase=isPriced(c)?'<form id="add-collection" data-id="'+c.id+'"><button class="button" type="submit">Add collection to basket</button><p id="added" role="status"></p><a id="view-basket" href="/basket/" hidden>View demo basket →</a></form>':'<p class="muted">Not yet available to order.</p>';
 const namedPalette=c.colourNames?'<ul class="named-palette">'+(c.colours??palette(c.palette).colours).map((colour,i)=>'<li><span style="background:'+colour+'" aria-hidden="true"></span>'+esc(c.colourNames[i])+'</li>').join('')+'</ul>':swatches(c.colours??palette(c.palette).colours);
 const placeLinks=locations.filter(l=>collectionsForLocation([c],prints,l.id).length).map(l=>'<a href="/world/'+l.id+'/">'+esc(l.name)+'</a>');
 const placeInfo=placeLinks.length?'<p class="collection-places">Explore the places: '+placeLinks.join(' · ')+'</p>':'';
 const spacing=c.spacing!==undefined?'<div><dt>Frame spacing</dt><dd>'+c.spacing+' cm</dd></div>':'';
 const note=real?esc(c.dimensionStatus):'Illustrative collection. Dimensions and prices are provisional; no orders or payment.';
 const blurb=(c.blurb??[c.description]).map(p=>'<p>'+esc(p)+'</p>').join('');
 const gallery=c.members.map(m=>{
  const p=find(m.printId), label=p.alt??p.title;
  return '<figure class="artwork"><a class="artwork-image" href="'+p.image+'" aria-label="View full '+esc(p.title.toLowerCase())+'"><img src="'+p.image+'" alt="'+esc(label)+'" loading="lazy"></a><figcaption><strong>'+esc(p.title)+'</strong><p>'+(m.nominalFrameWidth??m.frameWidth)+' × '+(m.nominalFrameHeight??m.frameHeight)+' cm frame'+(m.nominalFrameWidth?' · '+m.frameWidth+' × '+m.frameHeight+' cm exterior':'')+(m.mountOpening?' · '+m.mountOpening.width+' × '+m.mountOpening.height+' cm visible opening':'')+(m.width===null?'':' · '+m.width+' × '+m.height+' cm print')+'</p><a class="photo-link" href="'+p.image+'">View photograph ↗</a></figcaption></figure>';
 }).join('');
 await page('/collections/'+c.id+'/',c.title,c.description,'<section class="section product-section"><div class="wrap"><a class="back-link" href="/spectrum/'+c.palette+'/">← '+palette(c.palette).name+' collections</a><div class="detail-grid"><div class="product-visual"><figure class="product-room">'+scene(c,true,true)+'<figcaption>'+(real?'Original photographs shown in a digitally created room, with a preview of the frames and mounts.':'Illustrative room preview')+'</figcaption></figure>'+roomControls(room(c))+'</div><div class="detail-info"><p class="collection-category">'+palette(c.palette).name+' · '+c.members.length+' framed photographs</p><h1>'+esc(c.title)+'</h1>'+namedPalette+'<div class="description">'+blurb+'</div>'+placeInfo+price+'<dl class="spec-list"><div><dt>Arrangement</dt><dd>'+bounds.width+' × '+bounds.height+' cm'+(c.dimensionBasis==='exterior'?' (outer frames)':real?' (nominal)':'')+'</dd></div><div><dt>Frames</dt><dd>'+esc(c.frameFinish)+'</dd></div>'+spacing+'<div><dt>Mount</dt><dd>'+esc(c.mount)+'</dd></div></dl>'+purchase+'<p class="muted demo-note">'+note+'</p></div></div></div></section><section class="section photographs"><div class="wrap"><h2>The photographs</h2><p class="section-sub">'+(real?'View the full photographs. The mounts cover a little of each picture at the edges. The photographs are part of a set, not sold individually.':'Illustrative artwork for the complete collection.')+'</p><div class="artwork-grid">'+gallery+'</div></div></section>'+designNotes(c)+'<section class="section soft"><div class="wrap"><h2>The arrangement</h2><p class="section-sub">The layout includes the recommended gaps between frames. '+(c.dimensionBasis==='exterior'?'Measurements include the outer edges of the frames. The mount openings are shown for illustration.':real?'Nominal dimensions in centimetres; mount openings are illustrative.':'Sample dimensions in centimetres.')+'</p>'+diagram(c)+'</div></section>', 'detail');
}
await page('/basket/','Demo basket','Review your chosen collections.','<section class="section"><div class="wrap"><h1>Your basket</h1><p class="section-sub">Only complete sets can be added to the basket. Orders and payments are not available yet.</p><div id="basket-items"></div><div id="basket-total" class="basket-total"></div><a class="button secondary" href="/spectrum/">Continue exploring</a> <button id="checkout" class="button" disabled>Checkout unavailable</button></div></section>','basket');
await page('/about/','About & help','About Spectraveller Studio and the website preview.','<section class="section"><div class="wrap narrow"><h1>Photography and colour</h1><p class="section-sub">'+founderNote+'</p><p class="founder-signature">Stuart Henderson · Founder</p><h2>How the collections are designed</h2><p>A set of photographs might have similar colours, show the same place or simply look good together. I make adjustments to the pictures where needed, then choose the sizes, frames and layout to suit the set.</p><h2>About this preview</h2><p>Woodland Gold features my original photographs. The room images are digitally created to show how the pictures might look in a home. Print quality, final measurements, prices and delivery arrangements still need to be confirmed before orders open.</p><h2>Delivery &amp; returns</h2><p>Delivery and returns details will be added before orders open.</p></div></section>');
if(showTeam){
 const cards=team.map(member=>{
  const prompt='Act as '+member.name+' for Spectraveller Studio. Read agents/'+member.profile+'.md and the project instructions in shenders/photography_website.';
  return '<article class="team-card"><h2>'+esc(member.name)+'</h2><p class="team-role">'+esc(member.role)+'</p><p>'+esc(member.remit)+'</p><p class="team-ask"><strong>Ask me:</strong> '+esc(member.ask)+'</p><details><summary>Activation prompt</summary><p class="team-prompt">'+esc(prompt)+'</p></details></article>';
 }).join('');
 await page('/team/','Meet the team','Founder reference for the AI adviser profiles.','<section class="section team-section"><div class="wrap"><a class="back-link" href="/">← Home</a><h1>Meet the team</h1><p class="section-sub">A reference for Stuart while the website is being developed. These six AI advisers are not real people or employees. Use the prompts in ChatGPT to bring up their profiles.</p><div class="team-grid">'+cards+'</div></div></section>','team');
}
if(studio)await page('/scene-studio/','Scene studio demo','Local empty-frame scene mapping demo.','<div class="wrap section">'+intro('Scene studio','Prototype of the future authenticated scene library. Drafts are saved in this browser only; nothing is published.')+'<div class="editor-grid"><div><label>Empty-frame PNG<input id="scene-upload" type="file" accept="image/png"></label><p class="muted" style="margin:10px 0">Drag from one corner of an empty aperture to the opposite corner, or add a rectangle and edit its values. Coordinates are proportions of the image.</p><div id="editor-image" class="editor-image"></div><div style="display:flex;gap:8px;flex-wrap:wrap;margin:12px 0"><button id="add-rectangle" class="plain-button">Add rectangle</button><button id="undo" class="plain-button">Undo last</button><button id="reset" class="plain-button">Reset apertures</button></div><h3>Artwork preview</h3><div id="editor-preview"></div></div><div class="editor-fields"><label>Load sample scene<select id="sample-scene"><option value="">Select a scene</option>'+scenes.map(s=>'<option value="'+s.id+'">'+s.name+'</option>').join('')+'</select></label><label>Scene name<input id="scene-name" required></label><label>Style / palette tags<input id="scene-tags" placeholder="sage, living room"></label><label>Frame finish<select id="scene-finish"><option value="oak">Natural oak</option><option value="walnut">Walnut effect</option><option value="black">Black</option><option value="white">White</option></select></label><div id="aperture-fields"></div><button id="save-draft" class="button">Save local draft</button><button id="load-draft" class="plain-button">Load saved draft</button><p id="editor-status" role="status"></p></div></div></div>','editor');
await writeFile(out+'/_redirects','/prints/* /spectrum/ 301\n/prints /spectrum/ 301\n/gallery/* /spectrum/ 301\n/gallery /spectrum/ 301\n/collections /spectrum/ 301\n/collections/ /spectrum/ 301\n');
console.log('Built '+count+' static '+(studio?'local studio':'storefront')+' pages to '+out+'.');

