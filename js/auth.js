function drawAuth(){
  const box=document.getElementById('auth'),u=load('sm_user',null); if(!box)return;
  box.textContent='';
  if(u){const n=document.createElement('span');n.className='user-name';n.textContent=u.name;
    const b=document.createElement('button');b.className='auth-btn';b.textContent=T('logout');
    b.onclick=()=>{save('sm_user',null);drawAuth()};box.append(n,b);
  }else{const a=document.createElement('a');a.className='auth-btn';a.href='register.html';a.textContent=T('btn.login');box.append(a)}
}
document.addEventListener('sm:render',drawAuth); drawAuth();
