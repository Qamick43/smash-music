const picked={};
function draw(){
  const slots=document.getElementById('slots');
  slots.innerHTML=['guitar','amp','cable','case','pedal'].map(t=>`<div class="slot"><h2>${T(t)}</h2><div class="opts">${PRODUCTS.filter(p=>p.type===t&&p.img).map(p=>
    `<button class="opt ${picked[t]===p.id?'on':''}" data-t="${t}" data-id="${p.id}"><span class="oimg"><img src="${p.img}" alt=""></span><span class="oname">${p.name}</span><span class="oprice">${money(p.price)}</span></button>`).join('')}</div></div>`).join('');
  slots.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{const {t,id}=b.dataset;picked[t]===id?delete picked[t]:picked[t]=id;draw()});
  const ids=Object.values(picked).filter(byId),sum=ids.reduce((s,i)=>s+byId(i).price,0),off=({3:.05,4:.08,5:.1})[ids.length]||0;
  const box=document.getElementById('summary');
  box.innerHTML=`<h2>${T('nav.bundle')}</h2><ul class="sum-list">${ids.map(i=>`<li><span>${byId(i).name}</span><span>${money(byId(i).price)}</span></li>`).join('')}</ul>
    <div class="sum-row disc"><span>${T('discount')} ${off*100}%</span><span>−${money(sum*off)}</span></div>
    <div class="sum-row total"><span>${T('total')}</span><span>${money(sum*(1-off))}</span></div>
    <button class="btn" ${ids.length?'':'disabled'}>${T('addAll')}</button>`;
  box.querySelector('.btn').onclick=()=>addToCart(ids,off);
}
document.addEventListener('sm:render',draw); draw();
