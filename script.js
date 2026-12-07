document.addEventListener('DOMContentLoaded', () => {
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  if (menuButton && nav) {
    menuButton.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      menuButton.setAttribute('aria-expanded', String(open));
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      nav.classList.remove('open'); menuButton.setAttribute('aria-expanded', 'false');
      nav.querySelectorAll('a').forEach(a => a.classList.remove('active')); link.classList.add('active');
    }));
  }
  const slides = Array.from(document.querySelectorAll('.hero-slide'));
  const dots = Array.from(document.querySelectorAll('.dot'));
  let current = 0, timer;
  function showSlide(index) {
    if (!slides.length) return;
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      const active = i === current;
      slide.classList.toggle('active', active);
      slide.setAttribute('aria-hidden', String(!active));
    });
    dots.forEach((dot, i) => { dot.classList.toggle('active', i === current); dot.setAttribute('aria-current', i === current ? 'true' : 'false'); });
  }
  function restartTimer() { clearInterval(timer); timer = setInterval(() => showSlide(current + 1), 4500); }
  dots.forEach(dot => dot.addEventListener('click', () => { showSlide(Number(dot.dataset.slide)); restartTimer(); }));
  document.querySelector('#prevSlide')?.addEventListener('click', () => { showSlide(current - 1); restartTimer(); });
  document.querySelector('#nextSlide')?.addEventListener('click', () => { showSlide(current + 1); restartTimer(); });
  showSlide(0); restartTimer();
  const year = document.querySelector('#year'); if (year) year.textContent = new Date().getFullYear();
  const form = document.querySelector('#contactForm');
  form?.addEventListener('submit', event => { event.preventDefault(); const name = new FormData(form).get('name'); const status = document.querySelector('#formStatus'); if(status) status.textContent = `شكرًا ${name}، تم تجهيز رسالتك. لاستقبال الرسائل فعليًا يلزم ربط النموذج بخدمة بريد إلكتروني.`; form.reset(); });
});
