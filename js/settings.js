const RATES={KZT:[1,'₸'],USD:[0.002,'$'],EUR:[0.0018,'€']}; // примерные курсы
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}};
const save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
lang=load('sm_lang','ru'); let cur=load('sm_cur','KZT');
const money=v=>Math.round(v*RATES[cur][0]).toLocaleString('ru-RU')+' '+RATES[cur][1];
function toast(t){const e=document.getElementById('toast');if(!e)return;e.textContent=t;e.classList.add('show');setTimeout(()=>e.classList.remove('show'),1800)}
function translate(){
  document.documentElement.lang=lang;
  document.querySelectorAll('[data-i18n]').forEach(e=>e.textContent=T(e.dataset.i18n));
  document.querySelectorAll('[data-i18n-ph]').forEach(e=>e.placeholder=T(e.dataset.i18nPh));
}
(function(){
  const box=document.getElementById('tools'); if(!box)return;
  const sel=(list,val,fn)=>{const s=document.createElement('select');list.forEach(x=>s.add(new Option(x.toUpperCase(),x)));
    s.value=val.toLowerCase()===val?val:val;s.onchange=()=>{fn(s.value);translate();document.dispatchEvent(new Event('sm:render'))};box.append(s)};
  sel(['ru','en','kk'],lang,v=>{lang=v;save('sm_lang',v)});
  if('currency' in box.dataset){sel(Object.keys(RATES),cur,v=>{cur=v;save('sm_cur',v)});box.lastChild.value=cur}
  const b=document.createElement('button');b.className='icon-btn';b.textContent='🌓';
  b.onclick=()=>{const d=document.documentElement.dataset;d.theme=d.theme==='dark'?'light':'dark';try{localStorage.setItem('sm_theme',d.theme)}catch(e){}};
  box.append(b);
})();
translate();
