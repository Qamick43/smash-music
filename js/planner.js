const W=600,H=320,S=1; // доска в мм, 1 мм = 1 px
let items=load('sm_board',[]).filter(i=>byId(i.id));
// патч-кабели: {a:{u,s},b:{u,s}}, a всегда OUT, b всегда IN
let cables=load('sm_cables',[]);
const uid=()=>Math.random().toString(36).slice(2,9);
items.forEach(i=>i.u=i.u||uid());
const COLORS=['#d9482b','#2f7fd1','#3a9b5c','#c98a12','#8a52c4'];
const jack=c=>{const it=items.find(i=>i.u===c.u),p=byId(it.id);return {x:it.x+(c.s==='out'?9:p.w-9),y:it.y+p.h/2}};
const curve=(a,b)=>{const y=Math.max(a.y,b.y)+50;return `M${a.x} ${a.y}C${a.x} ${y} ${b.x} ${y} ${b.x} ${b.y}`};
function drawCables(from,to){
  const svg=document.getElementById('wires');
  svg.innerHTML=cables.map((c,i)=>`<path data-i="${i}" stroke="${COLORS[i%5]}" d="${curve(jack(c.a),jack(c.b))}"><title>×</title></path>`).join('')+
    (from?`<path class="temp" stroke="var(--accent)" d="${curve(from,to)}"/>`:'');
  svg.querySelectorAll('path[data-i]').forEach(el=>el.onclick=()=>{cables.splice(el.dataset.i,1);save('sm_cables',cables);drawCables()});
}
function startCable(e,start){
  e.preventDefault();e.stopPropagation();
  const board=document.getElementById('board');
  const move=m=>{const r=board.getBoundingClientRect();drawCables(jack(start),{x:m.clientX-r.left-board.clientLeft,y:m.clientY-r.top-board.clientTop})};
  const end=u=>{
    removeEventListener('pointermove',move);removeEventListener('pointerup',end);removeEventListener('pointercancel',end);
    const t=u.type==='pointerup'&&document.elementFromPoint(u.clientX,u.clientY)?.closest('.pb-jack');
    if(t&&t.dataset.s!==start.s&&t.dataset.u!==start.u){
      const other={u:t.dataset.u,s:t.dataset.s},[a,b]=start.s==='out'?[start,other]:[other,start];
      // в одно гнездо входит только один кабель
      cables=cables.filter(c=>c.a.u!==a.u&&c.b.u!==b.u);cables.push({a,b});save('sm_cables',cables);
    }
    drawCables();
  };
  addEventListener('pointermove',move);addEventListener('pointerup',end);addEventListener('pointercancel',end);
  move(e);
}
const hit=(a,b)=>a.x<b.x+byId(b.id).w&&b.x<a.x+byId(a.id).w&&a.y<b.y+byId(b.id).h&&b.y<a.y+byId(a.id).h;
function draw(){
  save('sm_board',items);
  cables=cables.filter(c=>[c.a,c.b].every(e=>items.some(i=>i.u===e.u)));save('sm_cables',cables);
  const $=i=>document.getElementById(i);
  $('palette').innerHTML=PRODUCTS.filter(p=>p.w&&p.img).map(p=>`<div class="pal-item"><span class="pthumb"><img src="${p.img}" alt=""></span><span class="pinfo"><b>${p.name}</b><small>${p.w}×${p.h} mm · ${money(p.price)}</small></span><button class="add" data-id="${p.id}">+</button></div>`).join('');
  $('palette').querySelectorAll('.add').forEach(b=>b.onclick=()=>{items.push({u:uid(),id:b.dataset.id,x:(items.length*90)%400,y:20+(items.length>4?150:0)});draw()});
  $('boardHead').textContent=`${T('board')}: ${W}×${H} mm`;
  const board=$('board');board.style.cssText=`width:${W*S}px;height:${H*S}px;background-size:50px 50px`;board.textContent='';
  items.forEach((it,i)=>{const p=byId(it.id),el=document.createElement('div');
    el.className='pb-item'+(items.some(o=>o!==it&&hit(it,o))?' bad':'');
    el.style.cssText=`left:${it.x}px;top:${it.y}px;width:${p.w}px;height:${p.h}px`;
    el.innerHTML=`<img src="${p.img}" alt="${p.name}"><button class="pb-x">×</button>`;
    if(p.type==='pedal')['out','in'].forEach(s=>{const j=document.createElement('span');
      j.className='pb-jack '+s;j.dataset.u=it.u;j.dataset.s=s;j.textContent=s.toUpperCase();
      j.onpointerdown=e=>startCable(e,{u:it.u,s});el.append(j)});
    el.querySelector('button').onclick=()=>{items.splice(i,1);draw()};
    el.onpointerdown=e=>{if(e.target.tagName==='BUTTON')return;el.setPointerCapture(e.pointerId);
      const dx=e.clientX-it.x,dy=e.clientY-it.y;
      el.onpointermove=m=>{it.x=Math.max(0,Math.min(W-p.w,m.clientX-dx));it.y=Math.max(0,Math.min(H-p.h,m.clientY-dy));el.style.left=it.x+'px';el.style.top=it.y+'px';drawCables()};
      el.onpointerup=el.onpointercancel=draw};
    board.append(el)});
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.id='wires';board.append(svg);drawCables();
  const over=items.some(a=>items.some(b=>a!==b&&hit(a,b))),pedals=items.filter(i=>byId(i.id).type==='pedal').length;
  const noPower=pedals>0&&!items.some(i=>byId(i.id).type==='power');
  $('planSum').innerHTML=(over?`<div class="issue i-bad">${T('overlap')}</div>`:'')+(noPower?`<div class="issue i-warn">${T('nopower')}</div>`:'')+(!over&&!noPower&&items.length?`<div class="issue i-ok">${T('ok')}</div>`:'')+
    `<div class="sum-row total"><span>${T('total')}</span><span>${money(items.reduce((s,i)=>s+byId(i.id).price,0))}</span></div><div class="plan-btns"><button class="btn" ${items.length?'':'disabled'}>${T('addAll')}</button></div>`;
  $('planSum').querySelector('.btn').onclick=()=>items.forEach(i=>addToCart([i.id]));
}
document.addEventListener('sm:render',draw); draw();
