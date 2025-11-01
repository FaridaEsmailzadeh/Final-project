document.addEventListener('DOMContentLoaded',()=>{
 const landing=document.getElementById('landing');
 const app=document.getElementById('app');
 document.getElementById('enterBtn').addEventListener('click',()=>{
  landing.style.opacity='0';
  setTimeout(()=>{landing.classList.add('d-none');app.classList.remove('d-none');},700);
 });
 const loginModal=document.getElementById('loginModal');
 document.getElementById('loginOpen').addEventListener('click',()=>loginModal.classList.remove('d-none'));
 document.getElementById('loginClose').addEventListener('click',()=>loginModal.classList.add('d-none'));
 document.getElementById('loginForm').addEventListener('submit',e=>{
  e.preventDefault();
  const u=document.getElementById('user').value,p=document.getElementById('pass').value;
  const msg=document.getElementById('loginMsg');
  msg.textContent=(u==='farida'&&p==='1234')?'Login successful!':'Invalid credentials.';
 });
});
