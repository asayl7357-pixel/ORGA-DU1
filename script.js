const menuButton=document.querySelector('.menu-toggle');
const nav=document.querySelector('.main-nav');
menuButton.addEventListener('click',()=>{const opened=nav.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(opened));});
document.querySelectorAll('.main-nav a').forEach(link=>link.addEventListener('click',()=>{nav.classList.remove('open');menuButton.setAttribute('aria-expanded','false');document.querySelectorAll('.main-nav a').forEach(a=>a.classList.remove('active'));link.classList.add('active');}));
const slides=[
 {title:'حلول الأعمال ORGA DU',text:'لوحة موحدة لإدارة أعمالك ومتابعة العمليات والمخزون والتقارير، برؤية أوضح تساعدك على اتخاذ القرار.',image:'dashboard-orga.png',alt:'لوحة تحكم ORGA لإدارة الأعمال'},
 {title:'نظام إدارة العيادات والمراكز الطبية',text:'نظّم المواعيد والملفات الطبية والتقارير، وتابع تفاصيل العمل اليومي في منشأتك الصحية بسهولة.',image:'medical-team.png',alt:'حلول إدارة العيادات والمراكز الطبية'},
 {title:'نظام متكامل لشركات المقاولات',text:'تابع المشاريع والعمليات المالية ومؤشرات الأداء، واجمع تفاصيل أعمال المقاولات في مكان واحد.',image:'construction-team.png',alt:'حلول إدارة شركات المقاولات'},
 {title:'نظام المحاسبة والمستودعات',text:'أدر الحسابات والمخزون واطّلع على تقارير دقيقة تساعدك على تنظيم العمليات وتطوير أعمالك.',image:'accounting-team.png',alt:'حلول المحاسبة وإدارة المستودعات'}
];
let currentSlide=0;
const dots=[...document.querySelectorAll('.dot')];
const heroImage=document.querySelector('#heroImage');
function showSlide(index){
 currentSlide=(index+slides.length)%slides.length;
 const slide=slides[currentSlide];
 const title=document.querySelector('#heroTitle');
 const text=document.querySelector('#heroText');
 title.classList.add('is-changing');text.classList.add('is-changing');heroImage.classList.add('is-changing');
 window.setTimeout(()=>{
  title.textContent=slide.title;text.textContent=slide.text;heroImage.src=slide.image;heroImage.alt=slide.alt;
  title.classList.remove('is-changing');text.classList.remove('is-changing');heroImage.classList.remove('is-changing');
 },220);
 dots.forEach((dot,i)=>{dot.classList.toggle('selected',i===currentSlide);dot.setAttribute('aria-selected',String(i===currentSlide));});
}
dots.forEach(dot=>dot.addEventListener('click',()=>{showSlide(Number(dot.dataset.slide));restartAutoPlay();}));
document.querySelector('#prevSlide').addEventListener('click',()=>{showSlide(currentSlide-1);restartAutoPlay();});
document.querySelector('#nextSlide').addEventListener('click',()=>{showSlide(currentSlide+1);restartAutoPlay();});
let autoPlay=setInterval(()=>showSlide(currentSlide+1),4000);
function restartAutoPlay(){clearInterval(autoPlay);autoPlay=setInterval(()=>showSlide(currentSlide+1),4000);}
document.querySelector('#year').textContent=new Date().getFullYear();
document.querySelector('#contactForm').addEventListener('submit',event=>{event.preventDefault();const form=event.currentTarget;const data=new FormData(form);const name=data.get('name').trim();document.querySelector('#formStatus').textContent=`شكرًا ${name}، تم تجهيز رسالتك. اربط النموذج بخدمة بريد إلكتروني لاستقبال الرسائل فعليًا.`;form.reset();});
