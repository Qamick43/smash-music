const $=id=>document.getElementById(id);
function tab(login){$('regForm').classList.toggle('hidden',login);$('loginForm').classList.toggle('hidden',!login);
  $('tabReg').classList.toggle('active',!login);$('tabLogin').classList.toggle('active',login);$('msg').className='msg'}
$('tabReg').onclick=()=>tab(false); $('tabLogin').onclick=()=>tab(true);
const say=(k,ok)=>{$('msg').textContent=T(k);$('msg').className='msg '+(ok?'ok':'error')};
const hash=async s=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s)))].join('.');
const enter=u=>{save('sm_user',{name:u.name,email:u.email});location.href='index.html'};
$('regForm').onsubmit=async e=>{e.preventDefault();
  const name=$('rName').value.trim(),email=$('rEmail').value.trim().toLowerCase(),p=$('rPass').value,users=load('sm_users',[]);
  const errs={rName:!name&&'e.req',rEmail:!/^\S+@\S+\.\S+$/.test(email)&&'e.email',rPass:p.length<6&&'e.pass',rPass2:p!==$('rPass2').value&&'e.pass2',rAgree:!$('rAgree').checked&&'e.req'};
  for(const k in errs)document.querySelector(`[data-for=${k}]`).textContent=errs[k]?T(errs[k]):'';
  if(Object.values(errs).some(Boolean))return;
  if(users.some(u=>u.email===email))return say('e.exists');
  const u={name,email,pass:await hash(p)};save('sm_users',[...users,u]);enter(u)};
$('loginForm').onsubmit=async e=>{e.preventDefault();
  const h=await hash($('lPass').value),u=load('sm_users',[]).find(u=>u.email===$('lEmail').value.trim().toLowerCase()&&u.pass===h);
  u?enter(u):say('e.login')};
