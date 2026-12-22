'use strict';
const products=[
{id:'pulse',name:'Pulse training top',category:'Training',color:'Carbon',fill:'#26302c',tone:'#e5e8de',price:4200,sizes:['XS','S','M','L'],shape:'crop'},
{id:'stride',name:'Stride longline',category:'Training',color:'Sage',fill:'#859981',tone:'#e0e7d9',price:4800,sizes:['S','M','L','XL'],shape:'long'},
{id:'flow',name:'Flow studio top',category:'Studio',color:'Clay',fill:'#ad7565',tone:'#efdfd5',price:3800,sizes:['XS','S','M','L'],shape:'crop'},
{id:'form',name:'Form rib tank',category:'Studio',color:'Chalk',fill:'#e5ded0',tone:'#e8e6df',price:3600,sizes:['XS','S','M','L','XL'],shape:'long'},
{id:'pace',name:'Pace crossback',category:'Training',color:'Cobalt',fill:'#496a96',tone:'#dce4eb',price:4400,sizes:['XS','S','M','L'],shape:'cross'},
{id:'still',name:'Still soft bra',category:'Studio',color:'Plum',fill:'#725065',tone:'#eadfe7',price:4000,sizes:['S','M','L','XL'],shape:'cross'}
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
function art(p){
 const bottom=p.shape==='long'?230:194;
 const neck=p.shape==='cross'?'Q150 114 185 28':'Q150 102 185 28';
 return '<svg viewBox="0 0 300 260" role="img" aria-label="Illustration of '+p.name+' in '+p.color+'"><path d="M91 28H115'+neck+'H209L239 99L213 115L201 93L198 '+bottom+'Q150 '+(bottom+12)+' 102 '+bottom+'L99 93L87 115L61 99Z" fill="'+p.fill+'" stroke="#33413a" stroke-width="1.4"/><path d="M115 28Q119 112 150 112T185 28M99 93Q150 135 201 93M102 '+(bottom-12)+'Q150 '+bottom+' 198 '+(bottom-12)+'" stroke="#33413a" stroke-width="1.7" fill="none" opacity=".55"/><path d="M137 145H163" stroke="#c9df8c" stroke-width="3"/></svg>';
}
function renderProducts(){
 const search=$('search').value.trim().toLowerCase(),cat=$('category').value,sort=$('sort').value;
 const list=products.filter(p=>(!cat||p.category===cat)&&[p.name,p.color,p.category].join(' ').toLowerCase().includes(search));
 if(sort!=='featured')list.sort((a,b)=>(a.price-b.price)*(sort==='low'?1:-1));
 $('result-count').textContent=list.length+' styles';
 $('products').replaceChildren();
 if(!list.length){$('products').append(element('p','No products match. Try a different search.','empty'));return}
 list.forEach(p=>{
  const card=element('article',undefined,'product');card.dataset.product=p.id;
  const visual=element('div',undefined,'product-art');visual.style.setProperty('--tone',p.tone);visual.innerHTML=art(p);visual.append(element('span',p.category));
  const info=element('div',undefined,'product-info'),text=element('div');text.append(element('h3',p.name),element('p',p.color));info.append(text,element('strong',money(p.price)));
  const controls=element('div',undefined,'size-row'),label=element('label','Size'),select=element('select');select.id='size-'+p.id;label.htmlFor=select.id;select.setAttribute('aria-label','Size for '+p.name);p.sizes.forEach(s=>select.add(new Option(s,s)));
  const add=element('button','Add to bag','add');add.setAttribute('aria-label','Add '+p.name+' to bag');add.onclick=()=>addItem(p,select.value);
  controls.append(label,select,add);card.append(visual,info,controls);$('products').append(card);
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
$('search').oninput=renderProducts;$('category').onchange=renderProducts;$('sort').onchange=renderProducts;
$('reset').onclick=()=>{$('search').value='';$('category').value='';$('sort').value='featured';renderProducts()};
$('cart-open').onclick=()=>{$('bag').showModal()};$('close-bag').onclick=$('continue').onclick=()=>$('bag').close();
$('checkout').onclick=()=>{
 if(!cart.length)return;
 const count=cart.reduce((n,v)=>n+v.qty,0),total=cart.reduce((n,v)=>n+products.find(p=>p.id===v.id).price*v.qty,0);
 cart=[];save();renderBag();$('confirmation').textContent='Demo order confirmed: '+count+' item(s), '+money(total)+'. Nothing was charged or submitted.';
};
renderProducts();renderBag();
