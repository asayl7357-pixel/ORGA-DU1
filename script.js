const menuButton=document.querySelector('.menu-toggle');
const nav=document.querySelector('.main-nav');
menuButton.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open));});
document.querySelectorAll('.main-nav a').forEach(link=>link.addEventListener('click',()=>{nav.classList.remove('open');menuButton.setAttribute('aria-expanded','false');document.querySelectorAll('.main-nav a').forEach(a=>a.classList.remove('active'));link.classList.add('active');}));
const slides=[...document.querySelectorAll('.hero-slide')];
const dots=[...document.querySelectorAll('.dot')];
let current=0;
function showSlide(index){current=(index+slides.length)%slides.length;slides.forEach((slide,i)=>slide.classList.toggle('active',i===current));dots.forEach((dot,i)=>dot.classList.toggle('active',i===current));}
dots.forEach(dot=>dot.addEventListener('click',()=>{showSlide(Number(dot.dataset.slide));restartTimer();}));
document.querySelector('#prevSlide').addEventListener('click',()=>{showSlide(current-1);restartTimer();});
document.querySelector('#nextSlide').addEventListener('click',()=>{showSlide(current+1);restartTimer();});
let timer=setInterval(()=>showSlide(current+1),4500);
function restartTimer(){clearInterval(timer);timer=setInterval(()=>showSlide(current+1),4500);}
document.querySelector('#year').textContent=new Date().getFullYear();
document.querySelector('#contactForm').addEventListener('submit',event=>{event.preventDefault();const name=new FormData(event.currentTarget).get('name');document.querySelector('#formStatus').textContent=`شكرًا ${name}، تم تجهيز رسالتك. لاستقبال الرسائل فعليًا يلزم ربط النموذج بخدمة بريد إلكتروني.`;event.currentTarget.reset();});
