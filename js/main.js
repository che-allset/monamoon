(function () {
  'use strict';
  var root = document.documentElement;
  root.classList.add('js');

  var WA = '34639103393';
  var T = {
    es: {
      skip: 'Saltar al contenido', nav_boutique: 'La boutique', nav_gallery: 'Galería', nav_visit: 'Visítanos', nav_contact: 'Contacto',
      hero_eyebrow: 'Boutique · Estepona', hero_tag: 'Moda con alma bohemia, en el corazón de Estepona', cta_write: 'Escríbenos',
      intro_eyebrow: 'La boutique', intro_title: 'Una boutique exclusiva en pleno centro de Estepona',
      intro_p1: 'Monamoon nace para la mujer femenina y cosmopolita, con un toque bohemio chic. Colecciones de marcas nacionales e internacionales de diseño y calidad, elegidas pieza a pieza.',
      intro_p2: 'Entre madera clara, ramas secas y luz cálida, cada rincón de la tienda está pensado para descubrir prendas y complementos con carácter propio.',
      intro_link: 'Ver la galería', cats_eyebrow: 'Qué encontrarás', cats_title: 'Ropa y complementos con carácter',
      cat1: 'Moda femenina', cat2: 'Tocados y sombreros', cat3: 'Bolsos y joyería', cat4: 'Chales y pañuelos',
      gal_eyebrow: 'Galería', gal_title: 'Dentro de Monamoon',
      visit_eyebrow: 'Visítanos', visit_title: 'En la Calle Real, el corazón comercial de Estepona', visit_phone: 'Teléfono de la tienda', visit_dir: 'Cómo llegar',
      contact_eyebrow: 'Contacto', contact_title: '¿Te ayudamos a encontrar tu pieza?',
      contact_p: 'Escríbenos por WhatsApp para preguntar por disponibilidad, tallas o novedades. Te respondemos lo antes posible.',
      cta_wa: 'Escribir por WhatsApp', close: 'Cerrar', prev: 'Anterior', next: 'Siguiente',
      title: 'Monamoon · Boutique de moda en Estepona',
      desc: 'Monamoon, boutique exclusiva en el corazón de Estepona (Calle Real, 94). Moda femenina, complementos y piezas con un toque bohemio chic. Escríbenos por WhatsApp.',
      wa: 'Hola Monamoon, me gustaría pedir información.', menu: 'Menú'
    },
    en: {
      skip: 'Skip to content', nav_boutique: 'The boutique', nav_gallery: 'Gallery', nav_visit: 'Visit us', nav_contact: 'Contact',
      hero_eyebrow: 'Boutique · Estepona', hero_tag: 'Bohemian-soul fashion in the heart of Estepona', cta_write: 'Message us',
      intro_eyebrow: 'The boutique', intro_title: 'An exclusive boutique in the heart of Estepona',
      intro_p1: 'Monamoon is made for the feminine, cosmopolitan woman with a touch of bohemian chic. Collections from national and international brands of quality design, chosen piece by piece.',
      intro_p2: 'Among light wood, dried branches and warm light, every corner of the shop is made for discovering clothes and accessories with character.',
      intro_link: 'View the gallery', cats_eyebrow: 'What you will find', cats_title: 'Clothing and accessories with character',
      cat1: 'Women’s fashion', cat2: 'Headpieces & hats', cat3: 'Bags & jewellery', cat4: 'Shawls & scarves',
      gal_eyebrow: 'Gallery', gal_title: 'Inside Monamoon',
      visit_eyebrow: 'Visit us', visit_title: 'On Calle Real, the shopping heart of Estepona', visit_phone: 'Shop phone', visit_dir: 'Get directions',
      contact_eyebrow: 'Contact', contact_title: 'Can we help you find your piece?',
      contact_p: 'Message us on WhatsApp to ask about availability, sizes or new arrivals. We will reply as soon as we can.',
      cta_wa: 'Message on WhatsApp', close: 'Close', prev: 'Previous', next: 'Next',
      title: 'Monamoon · Fashion boutique in Estepona',
      desc: 'Monamoon, an exclusive boutique in the heart of Estepona (Calle Real 94). Women’s fashion and accessories with a touch of bohemian chic. Message us on WhatsApp.',
      wa: 'Hello Monamoon, I would like some information.', menu: 'Menu'
    }
  };

  var lang = 'es';
  try { var saved = localStorage.getItem('mm-lang'); if (saved === 'en' || saved === 'es') lang = saved; else if (!/^es/i.test(navigator.language || 'es')) lang = 'en'; } catch (e) {}

  var imgs = [].slice.call(document.querySelectorAll('img[data-alt-en]'));
  imgs.forEach(function (i) { i.setAttribute('data-alt-es', i.getAttribute('alt')); });

  function setLang(l) {
    lang = l; var d = T[l];
    root.lang = l;
    [].forEach.call(document.querySelectorAll('[data-i18n]'), function (el) { var v = d[el.getAttribute('data-i18n')]; if (v) el.textContent = v; });
    [].forEach.call(document.querySelectorAll('[data-i18n-aria]'), function (el) { var v = d[el.getAttribute('data-i18n-aria')]; if (v) el.setAttribute('aria-label', v); });
    imgs.forEach(function (i) { i.alt = i.getAttribute('data-alt-' + l); });
    document.title = d.title;
    var m = document.querySelector('meta[name="description"]'); if (m) m.content = d.desc;
    var wa = document.getElementById('waMain'); if (wa) wa.href = 'https://wa.me/' + WA + '?text=' + encodeURIComponent(d.wa);
    var logo = document.getElementById('waLogo'); if (logo) logo.href = 'https://wa.me/' + WA + '?text=' + encodeURIComponent(d.wa);
    document.getElementById('burger').setAttribute('aria-label', d.menu);
    [].forEach.call(document.querySelectorAll('.lang button'), function (b) { b.setAttribute('aria-pressed', b.dataset.lang === l ? 'true' : 'false'); });
    try { localStorage.setItem('mm-lang', l); } catch (e) {}
  }
  [].forEach.call(document.querySelectorAll('.lang button'), function (b) { b.addEventListener('click', function () { setLang(b.dataset.lang); }); });
  setLang(lang);
  document.getElementById('year').textContent = new Date().getFullYear();

  // nav
  var nav = document.getElementById('nav'), burger = document.getElementById('burger');
  function onScroll() { nav.classList.toggle('is-solid', window.scrollY > 40); }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  function closeMenu() { nav.classList.remove('menu-open'); burger.setAttribute('aria-expanded', 'false'); document.body.style.overflow = ''; }
  burger.addEventListener('click', function () {
    var open = nav.classList.toggle('menu-open');
    burger.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  });
  [].forEach.call(document.querySelectorAll('.nav__links a'), function (a) { a.addEventListener('click', closeMenu); });

  // hero video: lighter file on small screens / data saver; poster only if reduced motion
  var v = document.getElementById('heroVideo');
  var conn = navigator.connection || {};
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) { v.removeAttribute('autoplay'); v.pause(); v.preload = 'none'; }
  else if (window.innerWidth < 760 || conn.saveData) {
    v.innerHTML = '<source src="assets/video/hero-sm.mp4" type="video/mp4">'; v.load();
  }
  if (!reduce) { var p = v.play(); if (p && p.catch) p.catch(function () {}); }

  // reveal
  var rev = [].slice.call(document.querySelectorAll('.reveal'));
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    rev.forEach(function (r) { io.observe(r); });
  } else rev.forEach(function (r) { r.classList.add('is-in'); });

  // lightbox
  var lb = document.getElementById('lightbox'), lbImg = document.getElementById('lbImg');
  var shots = [].slice.call(document.querySelectorAll('.shot')), cur = 0;
  function show(i) {
    cur = (i + shots.length) % shots.length;
    var s = shots[cur], im = s.querySelector('img');
    lbImg.src = 'assets/img/' + s.dataset.full + '-1800.webp';
    lbImg.alt = im.alt;
  }
  shots.forEach(function (s, i) { s.addEventListener('click', function () { show(i); if (lb.showModal) lb.showModal(); else lb.setAttribute('open', ''); }); });
  lb.querySelector('.lb__close').addEventListener('click', function () { lb.close(); });
  lb.querySelector('.lb__prev').addEventListener('click', function () { show(cur - 1); });
  lb.querySelector('.lb__next').addEventListener('click', function () { show(cur + 1); });
  lb.addEventListener('click', function (e) { if (e.target === lb) lb.close(); });
  lb.addEventListener('keydown', function (e) { if (e.key === 'ArrowLeft') show(cur - 1); if (e.key === 'ArrowRight') show(cur + 1); });
  var tx = 0;
  lb.addEventListener('touchstart', function (e) { tx = e.changedTouches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', function (e) { var dx = e.changedTouches[0].clientX - tx; if (Math.abs(dx) > 50) show(cur + (dx < 0 ? 1 : -1)); }, { passive: true });
})();
