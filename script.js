const menuButton=document.querySelector('.menu-toggle');
const nav=document.querySelector('.main-nav');
menuButton.addEventListener('click',()=>{const opened=nav.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(opened));});
document.querySelectorAll('.main-nav a').forEach(link=>link.addEventListener('click',()=>{nav.classList.remove('open');menuButton.setAttribute('aria-expanded','false');document.querySelectorAll('.main-nav a').forEach(a=>a.classList.remove('active'));link.classList.add('active');}));
const slides=[
 {title:'ORGA لحلول الأعمال',text:'نطلق لنظام المحاسبة والمستودعات أون لاين رسميًا في 2026، لنمنح فريقك إدارة أسهل ورؤية أوضح لأعمالك.',image:'images/dashboard-orga.png',alt:'لوحة تحكم رقمية لإدارة الأعمال'},
 {title:'حلول ذكية للقطاع الطبي',text:'نظام ORGA للعيادات والمستشفيات والمراكز الطبية، مع إدارة المواعيد والتقارير ودعم التأمين الطبي.',image:'images/medical-team.png',alt:'حلول إدارة القطاع الطبي'},
 {title:'نظام متكامل لشركات المقاولات',text:'تابع مشاريعك وعملياتك المالية من خلال أدوات تساعدك على إدارة أعمالك بكفاءة.',image:'images/construction-team.png',alt:'حلول إدارة شركات المقاولات'}
];
const dots=[...document.querySelectorAll('.dot')];
function showSlide(index){const slide=slides[index];document.querySelector('#heroTitle').textContent=slide.title;document.querySelector('#heroText').textContent=slide.text;const img=document.querySelector('#heroImage');img.src=slide.image;img.alt=slide.alt;dots.forEach((dot,i)=>dot.classList.toggle('selected',i===index));}
dots.forEach(dot=>dot.addEventListener('click',()=>showSlide(Number(dot.dataset.slide))));
document.querySelector('#year').textContent=new Date().getFullYear();
document.querySelector('#contactForm').addEventListener('submit',event=>{event.preventDefault();const form=event.currentTarget;const data=new FormData(form);const name=data.get('name').trim();document.querySelector('#formStatus').textContent=`شكرًا ${name}، تم تجهيز رسالتك. اربط النموذج بخدمة بريد إلكتروني لاستقبال الرسائل فعليًا.`;form.reset();});
