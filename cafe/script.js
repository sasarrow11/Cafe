/* =========================================
   BREW & BEAN — INTERACTIONS + i18n
   ========================================= */

(function () {

  // ─── TRANSLATIONS ────────────────────────────────────────────────────────────
  var translations = {
    en: {
      'nav.home': 'Home', 'nav.about': 'About', 'nav.featured': 'Featured',
      'nav.menu': 'Menu', 'nav.shop': 'Shop', 'nav.try': 'Try Now', 'nav.visit': 'Visit',
      'hero.tagline': 'Artisan Coffee House',
      'hero.h1': 'Brewed with <span>Love &amp; Passion</span>',
      'hero.sub': 'Where every cup tells a story and every sip is a moment to savor',
      'hero.btn': 'Explore Our Menu',
      'about.h2': 'Our Story',
      'about.p': 'Nestled in the heart of the city, Brew &amp; Bean is more than just a cafe — it is a sanctuary for coffee lovers, artists, and dreamers. Each bean is hand-picked, each roast is crafted with care, and each cup is poured with intention.',
      'about.signature': '— A place where moments are brewed',
      'featured.h2': 'Featured',
      'feat1.h3': 'Conversations Over Coffee',
      'feat1.p': 'A warm gathering spot where ideas flow as freely as our signature single-origin pours. Every table tells a new story.',
      'feat2.h3': 'The Artisan Approach',
      'feat2.p': 'From bean to cup, we honor traditional craftsmanship. Slow-roasted, hand-poured, and made to elevate your everyday ritual.',
      'feat3.h3': 'Cakes and Bakes',
      'feat3.p': 'Freshly baked pastries and artisan cakes made each morning by hand. The perfect companion to your favorite brew.',
      'menu.h2': 'Menu',
      'menu.bakes': 'Cakes &amp; Bakes',
      'shop.h2': 'Shop',
      'shop.ceramics.h4': 'Coffee Shop Ceramics',
      'shop.ceramics.p': 'Handcrafted mugs and pour-over sets made by local artisans.',
      'shop.mokapots.h4': 'Moka Pots',
      'shop.mokapots.p': 'Classic Italian stovetop espresso makers for the perfect home brew.',
      'shop.artisan.h4': 'Artisan Roast Coffee',
      'shop.artisan.p': 'Single-origin beans, roasted in small batches every week.',
      'shop.travel.h4': 'Travel Accessories',
      'shop.travel.p': 'Reusable tumblers and travel mugs for coffee on the go.',
      'try.h2': 'TRY<br/>THE BEST COFFEE<br/>IN THE CITY',
      'try.btn': 'Visit Now',
      'testimonial.p': 'The coffee here is poetry in a cup. Every visit feels like coming home — the warm aroma, the gentle hum of conversation, and that first perfect sip.',
      'testimonial.author': '— Isabella M., Regular Since 2019',
      'visit.h2': 'Visit Us',
      'visit.findus.h4': 'Find Us',
      'visit.findus.p': "42 Roaster's Lane<br/>Old Town District<br/>Coffee City, CC 10001",
      'visit.hours.h4': 'Hours',
      'visit.hours.p': 'Mon – Fri: 7am – 9pm<br/>Sat – Sun: 8am – 10pm<br/>Always open for coffee lovers',
      'visit.contact.h4': 'Contact',
      'visit.contact.p': 'hello@brewandbean.cafe<br/>+1 (555) 123-4567<br/>Reservations welcome',
      'visit.btn': 'Reserve a Table',
      'footer.tagline': 'Crafted with care, served with love',
      'footer.copy': '© 2026 Brew &amp; Bean Cafe · All Rights Reserved',
      'alert.reserve': "Thank you for your interest!\nReservation system coming soon.\nPlease call +1 (555) 123-4567 to book.",
      'bc.home': 'Home', 'bc.shop': 'Shop',
      'prod.artisan.title': 'Artisan Roast Coffee',
      'prod.artisan.tagline': 'Single-origin beans, roasted in small batches every week. From farm to cup, every step crafted with care.',
      'prod.ceramics.title': 'Coffee Shop Ceramics',
      'prod.ceramics.tagline': 'Handcrafted mugs and pour-over sets, each one shaped by hand by local artisans. A piece of warmth for every cup.',
      'prod.moka.title': 'Moka Pots',
      'prod.moka.tagline': 'Classic Italian stovetop espresso makers. Generations of tradition in every pour, ready for your kitchen.',
      'prod.travel.title': 'Travel Accessories',
      'prod.travel.tagline': 'Reusable tumblers, travel mugs, and on-the-go essentials. Take the warmth of Brew &amp; Bean wherever you go.',
      'prod.back': '← Back to Shop',
    },
    fr: {
      'nav.home': 'Accueil', 'nav.about': 'À propos', 'nav.featured': 'À la une',
      'nav.menu': 'Menu', 'nav.shop': 'Boutique', 'nav.try': 'Essayer', 'nav.visit': 'Nous rendre visite',
      'hero.tagline': 'Café Artisan',
      'hero.h1': 'Préparé avec <span>Amour &amp; Passion</span>',
      'hero.sub': 'Où chaque tasse raconte une histoire et chaque gorgée est un moment à savourer',
      'hero.btn': 'Découvrir notre menu',
      'about.h2': 'Notre histoire',
      'about.p': "Niché au cœur de la ville, Brew &amp; Bean est bien plus qu'un simple café — c'est un sanctuaire pour les amateurs de café, les artistes et les rêveurs. Chaque grain est cueilli à la main, chaque torréfaction est réalisée avec soin, et chaque tasse est versée avec intention.",
      'about.signature': '— Un endroit où les moments se préparent',
      'featured.h2': 'À la une',
      'feat1.h3': "Conversations autour d'un café",
      'feat1.p': "Un lieu de rassemblement chaleureux où les idées coulent aussi librement que nos cafés à torréfaction unique. Chaque table raconte une nouvelle histoire.",
      'feat2.h3': "L'approche artisanale",
      'feat2.p': "Du grain à la tasse, nous honorons le savoir-faire traditionnel. Torréfié lentement, versé à la main, conçu pour sublimer votre rituel quotidien.",
      'feat3.h3': 'Gâteaux et pâtisseries',
      'feat3.p': "Des viennoiseries fraîchement cuites et des gâteaux artisanaux préparés chaque matin à la main. L'accompagnement parfait pour votre boisson préférée.",
      'menu.h2': 'Menu',
      'menu.bakes': 'Gâteaux &amp; Pâtisseries',
      'shop.h2': 'Boutique',
      'shop.ceramics.h4': 'Céramiques de café',
      'shop.ceramics.p': 'Tasses et sets pour café filtré fabriqués à la main par des artisans locaux.',
      'shop.mokapots.h4': 'Cafetières Moka',
      'shop.mokapots.p': 'Cafetières italiennes classiques sur le feu pour un espresso maison parfait.',
      'shop.artisan.h4': 'Café torréfié artisanal',
      'shop.artisan.p': 'Grains à origine unique, torréfiés en petits lots chaque semaine.',
      'shop.travel.h4': 'Accessoires de voyage',
      'shop.travel.p': 'Tumblers réutilisables et mugs de voyage pour un café en déplacement.',
      'try.h2': 'ESSAYEZ<br/>LE MEILLEUR CAFÉ<br/>DE LA VILLE',
      'try.btn': 'Nous rendre visite',
      'testimonial.p': "Le café ici est de la poésie dans une tasse. Chaque visite ressemble à un retour à la maison — le doux arôme, le murmure des conversations, et cette première gorgée parfaite.",
      'testimonial.author': '— Isabella M., fidèle cliente depuis 2019',
      'visit.h2': 'Nous rendre visite',
      'visit.findus.h4': 'Nous trouver',
      'visit.findus.p': "42 Roaster's Lane<br/>Quartier de la Vieille Ville<br/>Coffee City, CC 10001",
      'visit.hours.h4': 'Horaires',
      'visit.hours.p': 'Lun – Ven : 7h – 21h<br/>Sam – Dim : 8h – 22h<br/>Toujours ouvert pour les amateurs de café',
      'visit.contact.h4': 'Contact',
      'visit.contact.p': 'hello@brewandbean.cafe<br/>+1 (555) 123-4567<br/>Réservations bienvenues',
      'visit.btn': 'Réserver une table',
      'footer.tagline': 'Préparé avec soin, servi avec amour',
      'footer.copy': '© 2026 Brew &amp; Bean Café · Tous droits réservés',
      'alert.reserve': "Merci de votre intérêt !\nSystème de réservation bientôt disponible.\nVeuillez appeler le +1 (555) 123-4567 pour réserver.",
      'bc.home': 'Accueil', 'bc.shop': 'Boutique',
      'prod.artisan.title': 'Café torréfié artisanal',
      'prod.artisan.tagline': 'Grains à origine unique, torréfiés en petits lots chaque semaine. De la ferme à la tasse, chaque étape réalisée avec soin.',
      'prod.ceramics.title': 'Céramiques de café',
      'prod.ceramics.tagline': "Tasses et sets pour café filtré façonnés à la main par des artisans locaux. Un objet chaleureux pour chaque tasse.",
      'prod.moka.title': 'Cafetières Moka',
      'prod.moka.tagline': "Cafetières italiennes classiques sur le feu. Des générations de tradition dans chaque versée, prêtes pour votre cuisine.",
      'prod.travel.title': 'Accessoires de voyage',
      'prod.travel.tagline': "Tumblers réutilisables, mugs de voyage et essentiels nomades. Emportez la chaleur de Brew &amp; Bean où que vous alliez.",
      'prod.back': '← Retour à la boutique',
    }
  };

  // ─── APPLY TRANSLATIONS ───────────────────────────────────────────────────────
  function applyLang(lang) {
    var t = translations[lang] || translations['en'];
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (!t[key]) return;
      var attr = el.getAttribute('data-i18n-attr');
      if (attr) { el.setAttribute(attr, t[key]); }
      else { el.innerHTML = t[key]; }
    });
    document.documentElement.lang = lang;
    try { localStorage.setItem('bb-lang', lang); } catch(e) {}
    document.querySelectorAll('.lang-option').forEach(function (btn) {
      btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
    });
    var label = document.querySelector('.lang-label');
    if (label) label.textContent = lang.toUpperCase();
  }

  // ─── BUILD LANG SWITCHER ──────────────────────────────────────────────────────
  function buildLangSwitcher() {
    var wrap = document.createElement('div');
    wrap.className = 'lang-switcher';
    wrap.innerHTML =
      '<button class="lang-toggle" aria-label="Language" aria-expanded="false">' +
        '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>' +
        '<span class="lang-label">EN</span>' +
        '<svg class="lang-caret" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>' +
      '</button>' +
      '<ul class="lang-dropdown" role="listbox">' +
        '<li><button class="lang-option active" data-lang="en" role="option">🇬🇧 English</button></li>' +
        '<li><button class="lang-option" data-lang="fr" role="option">🇫🇷 Français</button></li>' +
      '</ul>';
    return wrap;
  }

  // Inject switcher into navbar before hamburger
  var navbarEl = document.getElementById('navbar');
  var hamburgerEl = document.getElementById('hamburger');
  if (navbarEl && hamburgerEl) {
    navbarEl.insertBefore(buildLangSwitcher(), hamburgerEl);
  }

  // Mobile lang inside nav-links
  var navLinksEl = document.querySelector('.nav-links');
  if (navLinksEl) {
    var mobileItem = document.createElement('li');
    mobileItem.className = 'mobile-lang-item';
    mobileItem.innerHTML =
      '<div class="mobile-lang">' +
        '<button class="lang-option active" data-lang="en">🇬🇧 English</button>' +
        '<button class="lang-option" data-lang="fr">🇫🇷 Français</button>' +
      '</div>';
    navLinksEl.appendChild(mobileItem);
  }

  // ─── CLICK DELEGATION ────────────────────────────────────────────────────────
  document.addEventListener('click', function (e) {
    var toggle = e.target.closest('.lang-toggle');
    if (toggle) {
      var dd = toggle.parentElement.querySelector('.lang-dropdown');
      var open = dd.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
      e.stopPropagation();
      return;
    }
    var opt = e.target.closest('.lang-option');
    if (opt) {
      applyLang(opt.getAttribute('data-lang'));
      document.querySelectorAll('.lang-dropdown').forEach(function(d){ d.classList.remove('open'); });
      var tg = document.querySelector('.lang-toggle');
      if (tg) tg.setAttribute('aria-expanded', 'false');
      return;
    }
    document.querySelectorAll('.lang-dropdown').forEach(function(d){ d.classList.remove('open'); });
    var tg2 = document.querySelector('.lang-toggle');
    if (tg2) tg2.setAttribute('aria-expanded', 'false');
  });

  // ─── RESTORE SAVED LANG ──────────────────────────────────────────────────────
  var saved = 'en';
  try { saved = localStorage.getItem('bb-lang') || 'en'; } catch(e) {}
  if (saved !== 'en') applyLang(saved);

  // ─── NAVBAR SCROLL ───────────────────────────────────────────────────────────
  var nb = document.getElementById('navbar');
  if (nb && !nb.classList.contains('scrolled')) {
    window.addEventListener('scroll', function () {
      nb.classList.toggle('scrolled', window.scrollY > 80);
    });
  }

  // ─── MOBILE HAMBURGER ────────────────────────────────────────────────────────
  var hb = document.getElementById('hamburger');
  var nl = document.querySelector('.nav-links');
  if (hb && nl) {
    hb.addEventListener('click', function () { nl.classList.toggle('active'); });
    document.querySelectorAll('.nav-links a').forEach(function (a) {
      a.addEventListener('click', function () { nl.classList.remove('active'); });
    });
  }

  // ─── SCROLL REVEAL ───────────────────────────────────────────────────────────
  var reveals = document.querySelectorAll(
    '.section-header, .about-content, .feature-item, .menu-item, .menu-bakes, .shop-item, .shop-image-wrapper, .testimonial-content, .visit-block, .try-content, .try-image, .product-card'
  );
  reveals.forEach(function (el) { el.classList.add('reveal'); });
  var obs = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry, i) {
      if (entry.isIntersecting) {
        setTimeout(function () { entry.target.classList.add('visible'); }, i * 60);
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });
  reveals.forEach(function (el) { obs.observe(el); });

  // ─── SMOOTH SCROLL ───────────────────────────────────────────────────────────
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var id = this.getAttribute('href');
      if (id === '#') return;
      var target = document.querySelector(id);
      if (target) { e.preventDefault(); window.scrollTo({ top: target.offsetTop - 70, behavior: 'smooth' }); }
    });
  });

  // ─── PARALLAX ────────────────────────────────────────────────────────────────
  var heroSec = document.querySelector('.hero');
  var heroC = document.querySelector('.hero-content');
  if (heroSec) {
    window.addEventListener('scroll', function () {
      var s = window.scrollY;
      if (s < window.innerHeight) {
        heroSec.style.backgroundPositionY = (s * 0.4) + 'px';
        if (heroC) { heroC.style.opacity = 1 - s / 600; heroC.style.transform = 'translateY(' + s * 0.3 + 'px)'; }
      }
    });
  }

  // ─── RESERVE ALERT (translated) ──────────────────────────────────────────────
  document.querySelectorAll('.btn, .btn-outline, .btn-dark').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      var txt = btn.textContent.trim().toLowerCase();
      if (txt.includes('reserve') || txt.includes('réserver')) {
        e.preventDefault();
        var lang2 = 'en'; try { lang2 = localStorage.getItem('bb-lang') || 'en'; } catch(ex) {}
        alert((translations[lang2] || translations['en'])['alert.reserve']);
      }
    });
  });

  console.log('☕ Welcome to Brew & Bean');

})();
