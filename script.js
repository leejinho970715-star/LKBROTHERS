const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', open);
});

document.querySelectorAll('.nav a').forEach((link) => link.addEventListener('click', () => nav.classList.remove('open')));

if (window.Swiper) {
  new Swiper('.solution-slider', {
    rewind: true,
    speed: 850,
    spaceBetween: 30,
    grabCursor: true,
    autoplay: { delay: 2800, disableOnInteraction: false, pauseOnMouseEnter: true },
    pagination: { el: '.swiper-pagination', clickable: true },
    navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' },
    breakpoints: {
      0: { slidesPerView: 1.05, spaceBetween: 14 },
      640: { slidesPerView: 1.6, spaceBetween: 20 },
      1000: { slidesPerView: 3, spaceBetween: 30 },
    },
  });
}

if (window.gsap && window.ScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger);
  gsap.set('.reveal', { autoAlpha: 1, y: 0 });
  gsap.from('.hero-copy > *', { y: 45, autoAlpha: 0, duration: .9, stagger: .14, ease: 'power3.out', delay: .15 });
  gsap.from('.feature-dock article', { y: 30, autoAlpha: 0, duration: .7, stagger: .12, ease: 'power2.out', delay: .65 });

  document.querySelectorAll('.section').forEach((section) => {
    const headings = section.querySelectorAll('.eyebrow, h2');
    const cards = section.querySelectorAll('.value-list article, .business-grid article, .swiper-slide, .partner-grid span');
    if (headings.length) gsap.from(headings, { scrollTrigger: { trigger: section, start: 'top 78%', once: true }, y: 48, autoAlpha: 0, duration: .85, stagger: .12, ease: 'power3.out' });
    if (cards.length) gsap.from(cards, { scrollTrigger: { trigger: cards[0], start: 'top 86%', once: true }, y: 42, autoAlpha: 0, scale: .97, duration: .7, stagger: .09, ease: 'power2.out' });
  });

  const desktopMotion = window.matchMedia('(min-width: 769px)').matches;
  gsap.from('.company-image', { scrollTrigger: { trigger: '#company', start: 'top 75%', once: true }, x: desktopMotion ? -70 : 0, y: desktopMotion ? 0 : 35, autoAlpha: 0, duration: 1, ease: 'power3.out' });
  gsap.from('.company-copy', { scrollTrigger: { trigger: '#company', start: 'top 75%', once: true }, x: desktopMotion ? 70 : 0, y: desktopMotion ? 0 : 35, autoAlpha: 0, duration: 1, ease: 'power3.out' });
  gsap.from('.values-art img', { scrollTrigger: { trigger: '#values', start: 'top 70%', once: true }, y: 80, rotation: 5, autoAlpha: 0, duration: 1.2, ease: 'back.out(1.4)' });
  gsap.to('.values-art img', { y: -18, duration: 2.8, repeat: -1, yoyo: true, ease: 'sine.inOut' });
} else {
  document.querySelectorAll('.reveal').forEach((el) => el.classList.add('visible'));
}
