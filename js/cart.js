// строка корзины: {ids:[...], qty, off} (off: скидка комплекта)
const getCart=()=>load('sm_cart',[]).filter(l=>l.ids.every(byId));
const price=l=>Math.round(l.ids.reduce((s,i)=>s+byId(i).price,0)*(1-l.off));
function addToCart(ids,off=0){const c=getCart(),key=ids.join()+off,l=c.find(x=>x.ids.join()+x.off===key);
  l?l.qty++:c.push({ids,off,qty:1});save('sm_cart',c);drawCart();toast(T('added'))}
function drawCart(){
  const c=getCart(),n=c.reduce((s,l)=>s+l.qty,0);
  ['count','fabCount'].forEach(i=>{const e=document.getElementById(i);if(e)e.textContent=n});
  const box=document.getElementById('items');if(!box)return;
  box.innerHTML=c.length?c.map((l,i)=>`<div class="item"><span class="t"><img src="${byId(l.ids[0]).img}" alt=""></span>
    <span class="n">${l.ids.map(x=>byId(x).name).join(' + ')}<small>${money(price(l))}</small></span>
    <span class="qty"><button data-i="${i}" data-d="-1">−</button>${l.qty}<button data-i="${i}" data-d="1">+</button></span></div>`).join(''):`<div class="empty">${T('empty')}</div>`;
  document.getElementById('total').textContent=money(c.reduce((s,l)=>s+price(l)*l.qty,0));
  box.querySelectorAll('button').forEach(b=>b.onclick=()=>{const c=getCart(),l=c[b.dataset.i];l.qty+=+b.dataset.d;
    if(l.qty<1)c.splice(b.dataset.i,1);save('sm_cart',c);drawCart()});
}
document.addEventListener('DOMContentLoaded',drawCart);
document.addEventListener('sm:render',drawCart);
