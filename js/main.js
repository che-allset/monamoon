(function () {
  'use strict';
  var root = document.documentElement;
  root.classList.add('js');

  var WA = '34639103393';
  var T = {
    es: {
      skip: 'Saltar al contenido', nav_boutique: 'La boutique', nav_gallery: 'Galería', nav_visit: 'Visítanos', nav_contact: 'Contacto',
      hero_tag: 'Moda con alma bohemia en el corazón de Estepona', hero_meta: 'Boutique · Calle Real, 94 · Estepona',
      intro_eyebrow: 'La boutique', intro_title: 'Una boutique exclusiva en pleno centro de Estepona',
      intro_p1: 'Monamoon está pensada para la mujer cosmopolita y femenina, con un toque bohemio chic. Reunimos colecciones de marcas nacionales e internacionales de diseño y gran calidad, elegidas pieza a pieza.',
      intro_p2: 'Entre madera clara, ramas secas y luz cálida, cada rincón de la tienda invita a descubrir prendas y complementos con personalidad propia.',
      intro_link: 'Ver la galería', cats_eyebrow: 'Qué encontrarás', cats_title: 'Moda y complementos con personalidad',
      cat1: 'Moda femenina', cat2: 'Tocados y sombreros', cat3: 'Bolsos y joyería', cat4: 'Chales y pañuelos',
      gal_eyebrow: 'Galería', gal_title: 'Dentro de Monamoon',
      visit_eyebrow: 'Visítanos', visit_title: 'En la Calle Real, en pleno centro de Estepona', visit_phone: 'Teléfono de la tienda', visit_dir: 'Cómo llegar',
      contact_eyebrow: 'Contacto', contact_title: '¿Te ayudamos a encontrar tu pieza?',
      contact_p: 'Escríbenos por WhatsApp y te respondemos lo antes posible. Elige tu consulta y el mensaje se escribe solo.',
      enq_avail: 'Disponibilidad de una prenda', enq_sizes: 'Tallas y asesoramiento', enq_event: 'Tocados y complementos para un evento', enq_hours: 'Horario de apertura', enq_other: 'Otra consulta',
      lb_wa: 'Consultar esta pieza', close: 'Cerrar', prev: 'Anterior', next: 'Siguiente', menu: 'Menú',
      title: 'Monamoon · Boutique de moda en Estepona',
      desc: 'Monamoon, boutique exclusiva en el centro de Estepona (Calle Real, 94). Moda femenina, complementos y piezas con un toque bohemio chic. Escríbenos por WhatsApp.',
      m_avail: 'Hola Monamoon, me gustaría saber si tenéis disponible una prenda que he visto en vuestra web.',
      m_sizes: 'Hola Monamoon, me gustaría que me asesoraseis con tallas y looks.',
      m_event: 'Hola Monamoon, busco un tocado o complemento para un evento. ¿Podéis ayudarme?',
      m_hours: 'Hola Monamoon, ¿cuál es vuestro horario de apertura?',
      m_other: 'Hola Monamoon, me gustaría pedir información.',
      m_piece: 'Hola Monamoon, me gustaría información sobre esta pieza que he visto en vuestra web: '
    },
    en: {
      skip: 'Skip to content', nav_boutique: 'The boutique', nav_gallery: 'Gallery', nav_visit: 'Visit us', nav_contact: 'Contact',
      hero_tag: 'Bohemian-soul fashion in the heart of Estepona', hero_meta: 'Boutique · Calle Real, 94 · Estepona',
      intro_eyebrow: 'The boutique', intro_title: 'An exclusive boutique in the heart of Estepona',
      intro_p1: 'Monamoon is made for the cosmopolitan, feminine woman, with a touch of bohemian chic. We bring together collections from national and international brands of fine design and quality, chosen piece by piece.',
      intro_p2: 'Among light wood, dried branches and warm light, every corner of the shop invites you to discover clothes and accessories with a personality of their own.',
      intro_link: 'View the gallery', cats_eyebrow: 'What you will find', cats_title: 'Fashion and accessories with personality',
      cat1: 'Women’s fashion', cat2: 'Headpieces & hats', cat3: 'Bags & jewellery', cat4: 'Shawls & scarves',
      gal_eyebrow: 'Gallery', gal_title: 'Inside Monamoon',
      visit_eyebrow: 'Visit us', visit_title: 'On Calle Real, in the heart of Estepona', visit_phone: 'Shop phone', visit_dir: 'Get directions',
      contact_eyebrow: 'Contact', contact_title: 'Can we help you find your piece?',
      contact_p: 'Message us on WhatsApp and we will reply as soon as we can. Choose your enquiry and the message writes itself.',
      enq_avail: 'Availability of a piece', enq_sizes: 'Sizes and styling advice', enq_event: 'Headpieces and accessories for an event', enq_hours: 'Opening hours', enq_other: 'Another question',
      lb_wa: 'Ask about this piece', close: 'Close', prev: 'Previous', next: 'Next', menu: 'Menu',
      title: 'Monamoon · Fashion boutique in Estepona',
      desc: 'Monamoon, an exclusive boutique in the centre of Estepona (Calle Real 94). Women’s fashion and accessories with a touch of bohemian chic. Message us on WhatsApp.',
      m_avail: 'Hello Monamoon, I would like to know if a piece I saw on your website is available.',
      m_sizes: 'Hello Monamoon, I would like some advice on sizes and styling.',
      m_event: 'Hello Monamoon, I am looking for a headpiece or accessory for an event. Can you help me?',
      m_hours: 'Hello Monamoon, what are your opening hours?',
      m_other: 'Hello Monamoon, I would like some information.',
      m_piece: 'Hello Monamoon, I would like information about this piece I saw on your website: '
    }
  };

  function wa(text) { return 'https://wa.me/' + WA + '?text=' + encodeURIComponent(text); }

  var lang = 'es';
  try {
    var saved = localStorage.getItem('mm-lang');
    if (saved === 'en' || saved === 'es') lang = saved;
    else if (!/^es/i.test(navigator.language || 'es')) lang = 'en';
  } catch (e) {}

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
    [].forEach.call(document.querySelectorAll('[data-enq]'), function (a) { a.href = wa(d['m_' + a.getAttribute('data-enq')]); });
    document.getElementById('waFab').href = wa(d.m_other);
    document.getElementById('burger').setAttribute('aria-label', d.menu);
    [].forEach.call(document.querySelectorAll('.lang button'), function (b) { b.setAttribute('aria-pressed', b.dataset.lang === l ? 'true' : 'false'); });
    if (lb.open) show(cur);
    try { localStorage.setItem('mm-lang', l); } catch (e) {}
  }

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
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenu(); });

  // lightbox
  var lb = document.getElementById('lightbox'), lbImg = document.getElementById('lbImg'), lbCap = document.getElementById('lbCap'), lbWa = document.getElementById('lbWa');
  var shots = [].slice.call(document.querySelectorAll('.shot')), cur = 0;
  function show(i) {
    cur = (i + shots.length) % shots.length;
    var s = shots[cur], im = s.querySelector('img');
    lbImg.src = 'assets/img/' + s.dataset.full + '-1800.webp';
    lbImg.alt = im.alt;
    lbCap.textContent = im.alt;
    lbWa.href = wa(T[lang].m_piece + im.alt + '.');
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

  [].forEach.call(document.querySelectorAll('.lang button'), function (b) { b.addEventListener('click', function () { setLang(b.dataset.lang); }); });
  setLang(lang);
  document.getElementById('year').textContent = new Date().getFullYear();

  // hero video: lighter file on small screens / data saver; poster only if reduced motion
  var v = document.getElementById('heroVideo');
  var conn = navigator.connection || {};
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) { v.removeAttribute('autoplay'); v.pause(); v.preload = 'none'; }
  else {
    if (window.innerWidth < 760 || conn.saveData) { v.innerHTML = '<source src="assets/video/hero-sm.mp4" type="video/mp4">'; v.load(); }
    var p = v.play(); if (p && p.catch) p.catch(function () {});
  }

  // reveal
  var rev = [].slice.call(document.querySelectorAll('.reveal'));
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    rev.forEach(function (r) { io.observe(r); });
  } else rev.forEach(function (r) { r.classList.add('is-in'); });
})();
