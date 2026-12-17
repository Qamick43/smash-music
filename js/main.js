let filter='all';
const $=id=>document.getElementById(id);
function draw(){
  $('filters').innerHTML=['all','guitar','acoustic','bass','keys','drums','strings','wind','amp','pedal','power','cable','case'].map(t=>`<button class="chip ${t===filter?'active':''}" data-t="${t}">${T(t)}</button>`).join('');
  $('filters').querySelectorAll('button').forEach(b=>b.onclick=()=>{filter=b.dataset.t;draw()});
  const q=$('search').value.toLowerCase();
  $('grid').innerHTML=PRODUCTS.filter(p=>p.img&&(filter==='all'||p.type===filter)&&(p.name+p.desc[lang]).toLowerCase().includes(q)).map(p=>
    `<article class="card"><div class="ph"><img src="${p.img}" alt="${p.name}"></div><div class="info"><span class="cat">${T(p.type)}</span><h3>${p.name}</h3><p>${p.desc[lang]}</p>
    <div class="row"><span class="price">${money(p.price)}</span><button class="add" data-id="${p.id}">${T('add')}</button></div></div></article>`).join('')||`<p class="empty">${T('empty')}</p>`;
  $('grid').querySelectorAll('.add').forEach(b=>b.onclick=()=>addToCart([b.dataset.id]));
}
const drawer=open=>{$('drawer').classList.toggle('open',open);$('overlay').classList.toggle('open',open)};
$('openCart').onclick=$('fabCart').onclick=()=>drawer(true);
$('closeCart').onclick=$('overlay').onclick=()=>drawer(false);
$('checkout').onclick=()=>{if(!getCart().length)return;save('sm_cart',[]);drawCart();drawer(false);toast(T('order'))};
$('search').oninput=draw;
document.addEventListener('sm:render',draw);
window.onhashchange=()=>{if(location.hash==='#cart')drawer(true)};
draw(); if(location.hash==='#cart')drawer(true);
