/* London Salon Bommasandra — minimal interactions */
(function(){
  const root = document.documentElement;
  const header = document.querySelector('header.site-header');

  // Mobile nav toggle
  const toggle = document.querySelector('[data-nav-toggle]');
  toggle?.addEventListener('click', () => {
    document.body.classList.toggle('nav-open');
    toggle.setAttribute('aria-expanded', String(document.body.classList.contains('nav-open')));
  });

  // Set aria-current on nav based on path
  const path = location.pathname.replace(/\/$/, '') || '/index.html';
  document.querySelectorAll('.nav a').forEach(a => {
    const href = a.getAttribute('href');
    if(!href) return;
    const normalized = href.replace(/\/$/, '');
    if(normalized === '' && (path === '' || path.endsWith('index.html'))){
      a.setAttribute('aria-current','page');
    } else if(normalized !== '' && path.endsWith(normalized)){
      a.setAttribute('aria-current','page');
    }
  });

  // Lightbox for gallery
  const lightbox = document.querySelector('.lightbox');
  if(lightbox){
    const images = Array.from(document.querySelectorAll('[data-lightbox]'));
    const imgEl = lightbox.querySelector('img');
    let idx = 0;
    const open = (i) => {
      idx = i; if(!images[idx]) return; imgEl.src = images[idx].getAttribute('data-src') || images[idx].src;
      lightbox.classList.add('open');
      lightbox.setAttribute('aria-hidden','false');
    };
    const close = () => { lightbox.classList.remove('open'); lightbox.setAttribute('aria-hidden','true'); };
    const next = () => open((idx+1) % images.length);
    const prev = () => open((idx-1+images.length) % images.length);

    images.forEach((img, i) => img.addEventListener('click', () => open(i)));
    lightbox.querySelector('[data-close]')?.addEventListener('click', close);
    lightbox.querySelector('[data-next]')?.addEventListener('click', next);
    lightbox.querySelector('[data-prev]')?.addEventListener('click', prev);
    document.addEventListener('keydown', (e) => {
      if(!lightbox.classList.contains('open')) return;
      if(e.key === 'Escape') close();
      if(e.key === 'ArrowRight') next();
      if(e.key === 'ArrowLeft') prev();
    });
  }

  // Simple carousel for testimonials
  document.querySelectorAll('[data-carousel]').forEach(carousel => {
    const track = carousel.querySelector('[data-track]');
    const slides = Array.from(track.children);
    let index = 0;
    const update = () => {
      track.style.transform = `translateX(-${index*100}%)`;
      carousel.setAttribute('aria-live','polite');
    };
    carousel.querySelector('[data-next]')?.addEventListener('click', () => { index = (index+1)%slides.length; update(); });
    carousel.querySelector('[data-prev]')?.addEventListener('click', () => { index = (index-1+slides.length)%slides.length; update(); });
  });
})();
