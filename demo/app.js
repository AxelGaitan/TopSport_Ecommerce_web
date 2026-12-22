'use strict';
const products=[
{id:'pulse',name:'Pulse training top',category:'Training',color:'Carbon',fill:'#26302c',tone:'#e5e8de',price:4200,sizes:['XS','S','M','L'],shape:'zip',support:'High',detail:'Front zip · wide underband',activity:'Running and cardio'},
{id:'stride',name:'Stride training bra',category:'Training',color:'Sage',fill:'#859981',tone:'#e0e7d9',price:4800,sizes:['S','M','L','XL'],shape:'long',support:'Medium',detail:'Contrast underband · athletic cut',activity:'Gym and strength'},
{id:'flow',name:'Flow studio top',category:'Studio',color:'Dusty pink',fill:'#ad7565',tone:'#efdfd5',price:3800,sizes:['XS','S','M','L'],shape:'strappy',support:'Light',detail:'Scoop neck · soft studio style',activity:'Yoga and mobility'},
{id:'form',name:'Form studio longline',category:'Studio',color:'Chalk',fill:'#e5ded0',tone:'#e8e6df',price:3600,sizes:['XS','S','M','L','XL'],shape:'rib',support:'Light',detail:'Longline cut · V neckline',activity:'Pilates and studio'},
{id:'pace',name:'Pace performance',category:'Training',color:'Cobalt',fill:'#496a96',tone:'#dce4eb',price:4400,sizes:['XS','S','M','L'],shape:'cross',support:'High',detail:'Wide straps · scoop neck',activity:'Intervals and training'},
{id:'still',name:'Still soft bra',category:'Studio',color:'Lilac',fill:'#725065',tone:'#eadfe7',price:4000,sizes:['S','M','L','XL'],shape:'seamless',support:'Medium',detail:'Wide underband · scoop neck',activity:'Everyday training'}
];
const $=id=>document.getElementById(id);
const money=cents=>new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'}).format(cents/100);
const key='topsport-demo-v1';
function normalize(value){
 if(!Array.isArray(value))return [];
 const items=new Map();
 for(const v of value){const p=products.find(p=>p.id===v?.id);if(!p||!p.sizes.includes(v.size)||!Number.isInteger(v.qty)||v.qty<1)continue;const k=p.id+':'+v.size;items.set(k,{id:p.id,size:v.size,qty:Math.min(9,(items.get(k)?.qty||0)+v.qty)});}
 return [...items.values()];
}
let cart=[];try{cart=normalize(JSON.parse(localStorage.getItem(key)||'[]'))}catch{}
function save(){try{localStorage.setItem(key,JSON.stringify(cart))}catch{}}
function element(tag,text,cls){const e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(cls)e.className=cls;return e;}
function renderProducts(){
 const search=$('search').value.trim().toLowerCase(),cat=$('category').value,support=$('support').value,sort=$('sort').value;
 const list=products.filter(p=>(!cat||p.category===cat)&&(!support||p.support===support)&&[p.name,p.color,p.category,p.detail,p.activity,p.support].join(' ').toLowerCase().includes(search));
 if(sort!=='featured')list.sort((a,b)=>(a.price-b.price)*(sort==='low'?1:-1));
 $('result-count').textContent=list.length+' styles';
 $('products').replaceChildren();
 if(!list.length){$('products').append(element('p','No products match. Try a different search.','empty'));return}
 list.forEach(p=>{
  const card=element('article',undefined,'product');card.dataset.product=p.id;
  const visual=element('div',undefined,'product-art');visual.style.setProperty('--tone',p.tone);const photo=element('img');photo.src='photos/'+p.id+'.jpg';photo.alt='Reference photograph of a '+p.color.toLowerCase()+' sports bra';photo.loading='lazy';photo.decoding='async';photo.width=960;photo.height=1200;visual.append(photo,element('span',p.support+' support'));
  const info=element('div',undefined,'product-info'),text=element('div');text.append(element('h3',p.name),element('p',p.color+' · '+p.activity));info.append(text,element('strong',money(p.price)));
  const controls=element('div',undefined,'size-row'),label=element('label','Size'),select=element('select');select.id='size-'+p.id;label.htmlFor=select.id;select.setAttribute('aria-label','Size for '+p.name);p.sizes.forEach(s=>select.add(new Option(s,s)));
  const add=element('button','Add to bag','add');add.setAttribute('aria-label','Add '+p.name+' to bag');add.onclick=()=>addItem(p,select.value);
  controls.append(label,select,add);card.append(visual,info,element('p',p.detail,'product-detail'),controls);$('products').append(card);
 });
}
let noticeTimer;
function notify(text){$('notice').textContent=text;clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>$('notice').textContent='',3000)}
function addItem(p,size){
 const v=cart.find(v=>v.id===p.id&&v.size===size);
 if(v&&v.qty===9){notify('Maximum 9 units per size.');return;}
 if(v)v.qty++;else cart.push({id:p.id,size,qty:1});
 $('confirmation').textContent='';save();renderBag();notify(p.name+' added to bag');
}
function renderBag(){
 $('cart-count').textContent=cart.reduce((n,v)=>n+v.qty,0);
 $('bag-items').replaceChildren();let total=0;
 if(!cart.length)$('bag-items').append(element('p','Your bag is empty.','empty'));
 cart.forEach(v=>{
  const p=products.find(p=>p.id===v.id);total+=p.price*v.qty;
  const item=element('div',undefined,'bag-item'),top=element('div',undefined,'bag-item-top');
  top.append(element('strong',p.name),element('strong',money(p.price*v.qty)));item.append(top,element('p',p.color+' · Size '+v.size));
  const qty=element('div',undefined,'qty');const minus=element('button','−'),plus=element('button','+'),remove=element('button','Remove','remove');
  minus.setAttribute('aria-label','Decrease '+p.name+' size '+v.size);plus.setAttribute('aria-label','Increase '+p.name+' size '+v.size);remove.setAttribute('aria-label','Remove '+p.name+' size '+v.size);
  minus.disabled=v.qty===1;plus.disabled=v.qty===9;
  minus.onclick=()=>{v.qty--;save();renderBag()};plus.onclick=()=>{v.qty++;save();renderBag()};remove.onclick=()=>{cart=cart.filter(x=>x!==v);save();renderBag()};
  qty.append(minus,element('span',String(v.qty)),plus,remove);item.append(qty);$('bag-items').append(item);
 });
 $('subtotal').textContent=money(total);$('checkout').disabled=!cart.length;
}
$('search').oninput=renderProducts;$('category').onchange=renderProducts;$('support').onchange=renderProducts;$('sort').onchange=renderProducts;
$('reset').onclick=()=>{$('search').value='';$('category').value='';$('support').value='';$('sort').value='featured';renderProducts()};
$('cart-open').onclick=()=>{$('bag').showModal()};$('close-bag').onclick=$('continue').onclick=()=>$('bag').close();
$('checkout').onclick=()=>{
 if(!cart.length)return;
 const count=cart.reduce((n,v)=>n+v.qty,0),total=cart.reduce((n,v)=>n+products.find(p=>p.id===v.id).price*v.qty,0);
 cart=[];save();renderBag();$('confirmation').textContent='Demo order confirmed: '+count+' item(s), '+money(total)+'. Nothing was charged or submitted.';
};
renderProducts();renderBag();
