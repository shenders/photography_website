import {money,normalizeBasket,addCollection,basketTotal} from './model.mjs';
const $=(s,r=document)=>r.querySelector(s);
const el=(tag,attrs={},text='')=>{const n=document.createElement(tag);for(const [k,v] of Object.entries(attrs))n.setAttribute(k,v);if(text)n.textContent=text;return n};
const r=await fetch('/data/catalogue.json');if(!r.ok)throw Error('Cannot load catalogue');
const {collections}=await r.json();
const key='spectraveller-collection-basket-v2';
let stored=[];try{stored=JSON.parse(localStorage.getItem(key))}catch{}
let basket=normalizeBasket(stored,collections);
function saveBasket(){try{localStorage.setItem(key,JSON.stringify(basket))}catch{}$('#basket-count').textContent=basket.reduce((n,i)=>n+i.quantity,0)}
saveBasket();
const form=$('#add-collection');
if(form)form.addEventListener('submit',e=>{
 e.preventDefault();basket=addCollection(basket,form.dataset.id,collections);saveBasket();
 $('#added').textContent='Collection added to your demo basket.';$('#view-basket').hidden=false;
});
if(document.body.dataset.page==='basket'){
 function render(){
  const host=$('#basket-items');host.replaceChildren();
  if(!basket.length)host.append(el('p',{},'Your demo basket is empty.'));
  basket.forEach((item,i)=>{
   const c=collections.find(c=>c.id===item.id),row=el('article',{class:'basket-row'}),info=el('div',{class:'basket-info'});
   const title=el('a',{href:'/collections/'+c.id+'/'},c.title);
   info.append(title,el('p',{},c.members.length+' framed prints · '+c.frameFinish),el('p',{},money(c.price)+' per collection · demo'));
   const controls=el('div',{class:'basket-controls'}),quantity=el('select',{'aria-label':'Quantity of '+c.title});
   for(let n=1;n<=Math.max(10,item.quantity);n++)quantity.append(el('option',{value:n},String(n)));
   quantity.value=item.quantity;quantity.addEventListener('change',()=>{basket[i].quantity=Number(quantity.value);saveBasket();render()});
   const remove=el('button',{class:'plain-button',type:'button','aria-label':'Remove '+c.title},'Remove');remove.addEventListener('click',()=>{basket.splice(i,1);saveBasket();render()});
   controls.append(el('strong',{},money(c.price*item.quantity)),quantity,remove);row.append(info,controls);host.append(row);
  });
  $('#basket-total').replaceChildren(el('strong',{},'Demo total'),el('strong',{},money(basketTotal(basket,collections))));
 }render();
}
