
document.addEventListener('DOMContentLoaded',()=>{
 const toggle=document.querySelector('.menu-toggle');
 const nav=document.querySelector('.nav-links');
 if(toggle&&nav){
  toggle.addEventListener('click',()=>{
   const open=nav.classList.toggle('open');
   toggle.setAttribute('aria-expanded',String(open));
  });
  nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));
 }
 document.querySelectorAll('[data-year]').forEach(el=>el.textContent=new Date().getFullYear());
 const form=document.querySelector('.contact-form form');
 if(form) form.addEventListener('submit',e=>{
  e.preventDefault();
  const data=new FormData(form);
  const subject=encodeURIComponent('رسالة جديدة من موقع ORGA DU');
  const body=encodeURIComponent(`الاسم: ${data.get('name')}\nالبريد: ${data.get('email')}\nالجوال: ${data.get('phone')}\nالرسالة: ${data.get('message')}`);
  window.location.href=`mailto:info@orga-du.com?subject=${subject}&body=${body}`;
 });
});
