'use strict';
const products=[
{id:'pulse',name:'Pulse training top',category:'Training',color:'Carbon',fill:'#26302c',tone:'#e5e8de',price:4200,sizes:['XS','S','M','L'],shape:'zip',support:'High',detail:'Front zip · wide underband',activity:'Running and cardio'},
{id:'stride',name:'Stride longline',category:'Training',color:'Sage',fill:'#859981',tone:'#e0e7d9',price:4800,sizes:['S','M','L','XL'],shape:'long',support:'Medium',detail:'Longline cut · racerback',activity:'Gym and strength'},
{id:'flow',name:'Flow studio top',category:'Studio',color:'Clay',fill:'#ad7565',tone:'#efdfd5',price:3800,sizes:['XS','S','M','L'],shape:'strappy',support:'Light',detail:'Fine straps · open back',activity:'Yoga and mobility'},
{id:'form',name:'Form rib longline',category:'Studio',color:'Chalk',fill:'#e5ded0',tone:'#e8e6df',price:3600,sizes:['XS','S','M','L','XL'],shape:'rib',support:'Light',detail:'Ribbed longline · scoop neck',activity:'Pilates and studio'},
{id:'pace',name:'Pace crossback',category:'Training',color:'Cobalt',fill:'#496a96',tone:'#dce4eb',price:4400,sizes:['XS','S','M','L'],shape:'cross',support:'High',detail:'Crossback · broad straps',activity:'Intervals and training'},
{id:'still',name:'Still soft bra',category:'Studio',color:'Plum',fill:'#725065',tone:'#eadfe7',price:4000,sizes:['S','M','L','XL'],shape:'seamless',support:'Medium',detail:'Seamless concept · racerback',activity:'Everyday training'}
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
function art(p,back=false){
 const long=p.shape==='long'||p.shape==='rib', thin=p.shape==='strappy', cross=p.shape==='cross'||thin;
 const bottom=long?214:176, band=bottom-20, outer=thin?96:80, inner=thin?105:109;
 const fill=p.fill, gid='fabric-'+p.id+(back?'b':'f');
 const top=back?'Back':'Front';
 const body=back&&cross
  ? 'M64 111Q75 101 85 103L215 103Q225 101 236 111L229 '+bottom+'Q150 '+(bottom+9)+' 71 '+bottom+'Z'
  : 'M'+outer+' 37Q92 29 '+inner+' 34Q112 89 150 91Q188 89 '+(300-inner)+' 34Q208 29 '+(300-outer)+' 37Q216 79 236 111L229 '+bottom+'Q150 '+(bottom+9)+' 71 '+bottom+'L64 111Q84 79 '+outer+' 37Z';
 let extras='';
 if(back&&cross)extras+='<path d="M88 34L201 115M212 34L99 115" stroke="'+fill+'" stroke-width="'+(thin?10:24)+'" stroke-linecap="round"/><path d="M88 34L201 115M212 34L99 115" stroke="#fff" opacity=".16" stroke-width="2" fill="none"/>';
 else if(back)extras+='<path d="M'+inner+' 36Q112 85 150 112Q188 85 '+(300-inner)+' 36" stroke="#fff" opacity=".24" stroke-width="4" fill="none"/>';
 else extras+='<path d="M79 113Q106 124 150 126Q194 124 221 113M85 '+(band-5)+'Q150 '+(band+8)+' 215 '+(band-5)+'" stroke="#17231e" opacity=".25" fill="none" stroke-width="2"/>';
 if(p.shape==='zip'&&!back)extras+='<path d="M150 93V'+band+'" stroke="#151c18" stroke-width="5"/><path d="M150 96V110" stroke="#dbe3d9" stroke-width="3" stroke-linecap="round"/>';
 if(p.shape==='rib')for(let x=82;x<=218;x+=7)extras+='<path d="M'+x+' 128V'+(bottom-6)+'" stroke="#fff" opacity=".14" stroke-width="1.5"/>';
 return '<svg viewBox="0 0 300 260" role="img" aria-label="'+top+' illustration of '+p.name+' in '+p.color+'"><defs><linearGradient id="'+gid+'" x1="0" x2="1" y1="0" y2="1"><stop stop-color="#fff" stop-opacity=".19"/><stop offset=".45" stop-color="'+fill+'"/><stop offset="1" stop-color="#101b17" stop-opacity=".28"/></linearGradient></defs><ellipse cx="150" cy="'+(bottom+26)+'" rx="88" ry="9" fill="#18281f" opacity=".09"/><path d="'+body+'" fill="'+fill+'" stroke="#26362d" stroke-width="1.2"/><path d="'+body+'" fill="url(#'+gid+')" opacity=".75"/>'+extras+'<path d="M70 '+band+'Q150 '+(band+7)+' 230 '+band+'" stroke="#18251f" stroke-width="2" opacity=".5" fill="none"/><path d="M72 '+(bottom-5)+'Q150 '+(bottom+3)+' 228 '+(bottom-5)+'" stroke="#fff" stroke-width="1.2" opacity=".24" fill="none"/>'+(!back?'<path d="M143 '+(band+9)+'h14" stroke="#e0edcc" stroke-width="2.5" stroke-linecap="round"/>':'')+'</svg>';
}
function renderProducts(){
 const search=$('search').value.trim().toLowerCase(),cat=$('category').value,support=$('support').value,sort=$('sort').value;
 const list=products.filter(p=>(!cat||p.category===cat)&&(!support||p.support===support)&&[p.name,p.color,p.category,p.detail,p.activity,p.support].join(' ').toLowerCase().includes(search));
 if(sort!=='featured')list.sort((a,b)=>(a.price-b.price)*(sort==='low'?1:-1));
 $('result-count').textContent=list.length+' styles';
 $('products').replaceChildren();
 if(!list.length){$('products').append(element('p','No products match. Try a different search.','empty'));return}
 list.forEach(p=>{
  const card=element('article',undefined,'product');card.dataset.product=p.id;
  const visual=element('div',undefined,'product-art');visual.style.setProperty('--tone',p.tone);const illustration=element('div',undefined,'illustration');illustration.innerHTML=art(p);visual.append(illustration,element('span',p.support+' support'));const flip=element('button','Back view','flip');flip.setAttribute('aria-label','Show back view of '+p.name);let back=false;flip.onclick=()=>{back=!back;illustration.innerHTML=art(p,back);flip.textContent=back?'Front view':'Back view';flip.setAttribute('aria-label','Show '+(back?'front':'back')+' view of '+p.name)};visual.append(flip);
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
