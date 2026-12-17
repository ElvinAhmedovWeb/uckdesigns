/* UCK DESIGNS — script.js
   Motion & Interaction Engine powered by GSAP + ScrollTrigger.
   Turkish text lives in the HTML; English dictionary is kept here. */

const CFG = { email: 'ugurcankaya@ultraslanlise.org', wa: '905523901136' };

// TODO: İsterseniz her proje için harici link (Behance/Instagram vb.) ekleyin.
const PROJECTS = [
  {
    id: '01',
    year: '2027',
    img: 'assets/project-1.png',
    w: 900,
    h: 1125,
    link: '',
    t: ['Emir Can — Konser Afişi', 'Emir Can — Concert Poster'],
    c: ['Afiş & Baskı Tasarımı', 'Poster & Print Design']
  },
  {
    id: '02',
    year: '2026',
    img: 'assets/project-2.png',
    w: 1088,
    h: 1344,
    link: '',
    t: ['AEK Athens vs Galatasaray', 'AEK Athens vs Galatasaray'],
    c: ['Sosyal Medya & Spor Tasarımı', 'Social Media & Sports Design']
  },
  {
    id: '03',
    year: '2026',
    img: 'assets/project-3.png',
    w: 1080,
    h: 1350,
    link: '',
    t: ['Aleksey Batrakov — Konsept Afiş', 'Aleksey Batrakov — Concept Poster'],
    c: ['Sosyal Medya & Manipülasyon', 'Social Media & Manipulation']
  },
  {
    id: '04',
    year: '2026',
    img: 'assets/project-4.png',
    w: 1080,
    h: 1350,
    link: '',
    t: ['Barış #53 — Editoryal Afiş', 'Barış #53 — Editorial Poster'],
    c: ['Sosyal Medya & Spor Tasarımı', 'Social Media & Sports Design']
  },
  {
    id: '05',
    year: '2026',
    img: 'assets/project-5.png',
    w: 1088,
    h: 1344,
    link: '',
    t: ['Deniz Cool — Spor Afişi', 'Deniz Cool — Sports Poster'],
    c: ['Sosyal Medya & Tipografi', 'Social Media & Typography']
  }
];

const EN = {
  'n.work': 'Work', 'n.services': 'Services', 'n.about': 'About', 'n.contact': 'Contact', 'n.talk': "Let's Talk",
  'h.eye': 'UCK DESIGNS · ISTANBUL',
  'h.l1': 'Ideas,', 'h.l2': 'visually strong.',
  'h.sub': 'An independent design studio crafting identities, digital experiences and high-impact visuals that make brands stand out.',
  'h.c1': 'Start a Project', 'h.c2': 'View Work', 'h.scr': 'SCROLL',
  'w.t': 'Selected work', 's.t': 'Services',
  's1.t': 'Brand Identity', 's1.d': 'Logo, visual systems and guidelines for a distinctive presence.',
  's2.t': 'Social Media Design', 's2.d': 'Engagement-driven campaign visuals and scalable feed systems.',
  's3.t': 'UI/UX Design', 's3.d': 'Web and mobile interfaces that pair aesthetics with seamless use.',
  's4.t': 'Creative Direction', 's4.d': 'Concept, visual storytelling and cohesive art direction.',
  's5.t': 'Print Design', 's5.d': 'Print-ready posters, brochures and corporate collateral.',
  'a.t': 'Visual communication with purpose.',
  'a.r': 'Visual Communication Designer, İstanbul Yeni Yüzyıl Üniversitesi',
  'a.b1': 'I believe effective visual communication is the strongest bridge between a brand’s identity and its community. In my work, I focus on creating high-impact visuals that are not only aesthetically strong, but also drive measurable growth.',
  'a.b2': 'I currently serve as Social Media Lead at Galatasaray / ultrAslan LİSE, leading a creative team that manages a broad digital identity. My expertise spans from digital content strategy to large-scale print production. I channel the rapid growth mindset I proved by moving from designer to manager in just 7 months into raising the standards of sports and community design.',
  'a.cur': 'Currently', 'a.curv': 'Social Media Lead', 'a.seven': 'Growth', 'a.sevenv': 'months from designer to manager',
  'e1': 'Visual Communication', 'e2': 'Social Media', 'e3': 'Digital Content Strategy', 'e4': 'Large-Scale Print Production', 'e5': 'Community Design',
  'p1t': 'Brief', 'p1d': 'Clarifying goals, audience and visual requirements.',
  'p2t': 'Concept', 'p2d': 'Defining strategic direction and a cohesive visual language.',
  'p3t': 'Delivery', 'p3d': 'Complete, production-ready digital and print files.',
  'c.t1': 'Have a project?', 'c.t2': 'Let’s make it stand out.',
  'c.lead': 'Whether you are launching a venture, redefining a brand, or looking for bespoke visual direction, let’s create something memorable together.',
  'c.mail': 'Send Email', 'f.r': 'All Rights Reserved.', 'f.top': 'Back to top'
};

const MARQUEE_WORDS = {
  tr: ['MARKA KİMLİĞİ', 'SOSYAL MEDYA TASARIMI', 'UI/UX TASARIMI', 'KREATİF DİREKTÖRLÜK', 'BASKI TASARIMI'],
  en: ['BRAND IDENTITY', 'SOCIAL MEDIA DESIGN', 'UI/UX DESIGN', 'CREATIVE DIRECTION', 'PRINT DESIGN']
};

const MSG = {
  subj: ['Proje Talebi', 'Project inquiry'],
  wa: ['Merhaba, bir proje hakkında konuşmak istiyorum', 'Hello, I would like to discuss a project'],
  sel: ['Seçilen hizmet:', 'Selected service:'],
  view: ['İNCELE', 'VIEW'],
  open: ['AÇ', 'OPEN']
};

document.addEventListener('DOMContentLoaded', () => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = matchMedia('(pointer: fine)').matches;
  const hasGSAP = typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined';
  const root = document.documentElement;
  let lang = 'tr';
  let service = null;
  let activeLbIndex = 0;
  let lbTrigger = null;

  try { if (localStorage.getItem('uck_lang') === 'en') lang = 'en'; } catch (_) {}
  const L = () => (lang === 'en' ? 1 : 0);

  if (hasGSAP && !reduce) {
    gsap.registerPlugin(ScrollTrigger);
  } else {
    root.classList.remove('is-loading');
    const ldr = $('#loader');
    if (ldr) ldr.hidden = true;
  }

  /* Remember Turkish source HTML for i18n */
  const i18n = $$('[data-i18n]');
  i18n.forEach(el => (el.dataset.tr = el.innerHTML));

  /* Word-splitting helper for masked word-by-word reveals */
  function splitWords(el) {
    if (!el) return [];
    const wrapNode = (node) => {
      if (node.nodeType === 3) {
        const parts = node.textContent.split(/(\s+)/);
        const frag = document.createDocumentFragment();
        parts.forEach(part => {
          if (!part) return;
          if (/^\s+$/.test(part)) {
            frag.appendChild(document.createTextNode(part));
          } else {
            const outer = document.createElement('span');
            outer.className = 'w-wrap';
            const inner = document.createElement('span');
            inner.className = 'w';
            inner.textContent = part;
            outer.appendChild(inner);
            frag.appendChild(outer);
          }
        });
        node.parentNode.replaceChild(frag, node);
      } else if (node.nodeType === 1 && node.tagName !== 'BR') {
        [...node.childNodes].forEach(wrapNode);
      }
    };
    [...el.childNodes].forEach(wrapNode);
    return $$('.w', el);
  }

  /* ------------------------------------------------------------------------
     PROJECTS & INTERACTIVE LIGHTBOX (WITH PREV / NEXT GALLERY NAVIGATION)
     ------------------------------------------------------------------------ */
  const grid = $('#grid');
  const lb = $('#lb');
  const lbImg = $('#lb-img');
  const lbCap = $('#lb-cap');
  const lbIdx = $('#lb-idx');
  const lbPrev = $('#lb-prev');
  const lbNext = $('#lb-next');
  const lbX = $('#lb-x');

  const renderLightbox = (index) => {
    activeLbIndex = (index + PROJECTS.length) % PROJECTS.length;
    const p = PROJECTS[activeLbIndex];
    if (!p || !lbImg) return;
    lbImg.src = p.img;
    lbImg.alt = p.t[L()];
    if (lbIdx) lbIdx.textContent = `${p.id} / ${String(PROJECTS.length).padStart(2, '0')}`;
    if (lbCap) lbCap.textContent = `${p.t[L()]} — ${p.c[L()]} · ${p.year}`;
    if (hasGSAP && !reduce) {
      gsap.fromTo('.lb-stage img', { opacity: 0, scale: 0.96 }, { opacity: 1, scale: 1, duration: 0.4, ease: 'power3.out' });
    }
  };

  const openLb = (index, trigger) => {
    if (!lb) return;
    lbTrigger = trigger;
    renderLightbox(index);
    lb.showModal();
    if (hasGSAP && !reduce) {
      gsap.fromTo(lb, { opacity: 0, scale: 0.96, y: 14 }, { opacity: 1, scale: 1, y: 0, duration: 0.4, ease: 'power3.out' });
    }
    if (lbX) lbX.focus();
  };

  const stepLb = (delta) => {
    if (!lb || !lb.open) return;
    renderLightbox(activeLbIndex + delta);
  };

  if (lb) {
    lb.addEventListener('click', e => { if (e.target === lb) lb.close(); });
    lb.addEventListener('close', () => {
      if (lbTrigger && typeof lbTrigger.focus === 'function') lbTrigger.focus();
    });
  }
  if (lbPrev) lbPrev.addEventListener('click', () => stepLb(-1));
  if (lbNext) lbNext.addEventListener('click', () => stepLb(1));
  if (lbX && lb) lbX.addEventListener('click', () => lb.close());

  document.addEventListener('keydown', e => {
    if (!lb || !lb.open) return;
    if (e.key === 'ArrowLeft') { e.preventDefault(); stepLb(-1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); stepLb(1); }
  });

  if (grid) {
    PROJECTS.forEach((p, i) => {
      const link = (p.link || '').trim();
      const card = document.createElement(link ? 'a' : 'button');
      card.className = 'card';
      card.dataset.cursor = link ? 'open' : 'view';
      if (link) {
        card.href = link;
        card.target = '_blank';
        card.rel = 'noopener noreferrer';
      } else {
        card.type = 'button';
        card.addEventListener('click', () => openLb(i, card));
      }
      card.innerHTML = `<div class="media"><span class="num" aria-hidden="true">${p.id}</span><img src="${p.img}" alt="" width="${p.w}" height="${p.h}" loading="${i < 2 ? 'eager' : 'lazy'}" decoding="async"><span class="card-go" aria-hidden="true">↗</span></div>
        <div class="cap"><h3></h3><span></span></div>`;
      const img = $('img', card);
      img.addEventListener('error', () => img.remove());
      p.el = card;
      grid.appendChild(card);
    });
  }

  /* ------------------------------------------------------------------------
     CONTACT LINKS & SERVICE PREFILL
     ------------------------------------------------------------------------ */
  const svcName = () => (service ? $('.row-t', service).textContent : '');
  const updContact = () => {
    const s = svcName();
    const subject = MSG.subj[L()] + (s ? ' — ' + s : '');
    const mail = `mailto:${CFG.email}?subject=${encodeURIComponent(subject)}`;
    $('#c-mail').href = mail;
    $('#c-mail2').href = mail;
    $('#c-wa').href = `https://wa.me/${CFG.wa}?text=${encodeURIComponent(MSG.wa[L()] + (s ? ' — ' + s : '') + '.')}`;
    $('#pill').hidden = !s;
    $('#pill-t').textContent = s ? `${MSG.sel[L()]} ${s}` : '';
  };

  /* ------------------------------------------------------------------------
     INTERNATIONALIZATION (TR DEFAULT / EN TOGGLE)
     ------------------------------------------------------------------------ */
  const marqueeTrack = $('#marquee-track');
  const updateMarqueeText = () => {
    if (!marqueeTrack) return;
    const items = MARQUEE_WORDS[lang] || MARQUEE_WORDS.tr;
    const chunk = items.map(t => `<span>${t}</span><i>◆</i>`).join('');
    marqueeTrack.innerHTML = chunk + chunk;
  };

  const applyLang = (isSwitch = false) => {
    root.lang = lang;
    i18n.forEach(el => {
      el.innerHTML = lang === 'en' ? (EN[el.dataset.i18n] ?? el.dataset.tr) : el.dataset.tr;
    });

    // Re-split words in headings after text replacement
    const heroWords = splitWords($('.hero h1[data-split]'));
    $$('[data-reveal-text]').forEach(el => splitWords(el));

    if (isSwitch && hasGSAP && !reduce) {
      gsap.fromTo(heroWords, { yPercent: 105 }, { yPercent: 0, duration: 0.7, stagger: 0.045, ease: 'power4.out' });
    }

    PROJECTS.forEach(p => {
      if (!p.el) return;
      $('h3', p.el).textContent = p.t[L()];
      $('.cap span', p.el).textContent = `${p.c[L()]} · ${p.year}`;
      const im = $('img', p.el);
      if (im) im.alt = p.t[L()];
    });

    if (lb && lb.open) renderLightbox(activeLbIndex);

    $$('.lang button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    $('#pill-x').setAttribute('aria-label', lang === 'en' ? 'Clear' : 'Temizle');
    if (lbPrev) lbPrev.setAttribute('aria-label', lang === 'en' ? 'Previous project' : 'Önceki proje');
    if (lbNext) lbNext.setAttribute('aria-label', lang === 'en' ? 'Next project' : 'Sonraki proje');
    if (lbX) lbX.setAttribute('aria-label', lang === 'en' ? 'Close' : 'Kapat');

    updateMarqueeText();
    updContact();
  };

  $$('.lang button').forEach(b => b.addEventListener('click', () => {
    if (b.dataset.lang === lang) return;
    lang = b.dataset.lang;
    try { localStorage.setItem('uck_lang', lang); } catch (_) {}
    applyLang(true);
    if (hasGSAP && !reduce) ScrollTrigger.refresh();
  }));

  /* Services → smooth scroll to Contact + prefill */
  const scrollToTarget = (selector) => {
    const target = $(selector);
    if (!target) return;
    const headerH = 72;
    const y = Math.max(0, target.getBoundingClientRect().top + scrollY - headerH);
    if (reduce) {
      window.scrollTo(0, y);
      return;
    }
    const obj = { y: scrollY };
    if (hasGSAP) {
      gsap.to(obj, {
        y,
        duration: 1.0,
        ease: 'power3.inOut',
        onUpdate: () => window.scrollTo(0, obj.y),
        onComplete: () => {
          if (history.pushState) history.pushState(null, '', selector);
        }
      });
    } else {
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  $$('[data-svc]').forEach(b => b.addEventListener('click', () => {
    service = b;
    updContact();
    scrollToTarget('#contact');
  }));
  $('#pill-x').addEventListener('click', () => { service = null; updContact(); });

  /* Smooth internal anchor clicks */
  $$('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const id = a.getAttribute('href');
      if (!id || id === '#') return;
      if ($(id)) {
        e.preventDefault();
        scrollToTarget(id);
      }
    });
  });

  /* Portrait fallback */
  const pimg = $('#pimg');
  if (pimg) {
    pimg.addEventListener('error', () => pimg.remove());
    if (pimg.complete && !pimg.naturalWidth) pimg.remove();
  }

  /* Footer year */
  $('#yr').textContent = new Date().getFullYear();

  /* Initial language + word split */
  applyLang(false);

  /* ------------------------------------------------------------------------
     MOBILE FULL-SCREEN MENU
     ------------------------------------------------------------------------ */
  const burger = $('#burger');
  const nav = $('#nav');
  const links = $$('.nav a');

  const setMenu = open => {
    document.body.classList.toggle('menu', open);
    burger.setAttribute('aria-expanded', String(open));
    if (open) {
      if (hasGSAP && !reduce) {
        gsap.fromTo(links, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.55, stagger: 0.06, ease: 'power3.out', delay: 0.1 });
      }
      if (links[0]) links[0].focus();
    }
  };

  burger.addEventListener('click', () => setMenu(!document.body.classList.contains('menu')));
  links.forEach(a => a.addEventListener('click', () => setMenu(false)));
  addEventListener('keydown', e => {
    if (e.key === 'Escape' && document.body.classList.contains('menu')) {
      setMenu(false);
      burger.focus();
    }
  });
  matchMedia('(min-width:901px)').addEventListener('change', () => {
    if (document.body.classList.contains('menu')) setMenu(false);
    gsap.set(links, { clearProps: 'transform,opacity' });
  });

  /* Active section highlight */
  if ('IntersectionObserver' in window) {
    const so = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) links.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id));
    }), { rootMargin: '-42% 0px -50% 0px' });
    $$('main section[id]').forEach(s => so.observe(s));
  }

  /* Scroll-aware navbar background */
  const bar = $('#bar');
  const updateBar = () => bar.classList.toggle('on', scrollY > 24);
  addEventListener('scroll', updateBar, { passive: true });
  updateBar();

  /* ------------------------------------------------------------------------
     MOTION ENGINE: PRELOADER, HERO, SCROLLTRIGGER, MAGNETS & CUSTOM CURSOR
     ------------------------------------------------------------------------ */
  if (!hasGSAP || reduce) return;

  /* 1. Custom Cursor + Magnetic Buttons (Desktop fine pointers only) */
  if (finePointer) {
    root.classList.add('has-cursor');
    const cursorEl = $('#cursor');
    const dot = $('.cursor-dot');
    const ring = $('.cursor-ring');
    const label = $('#cursor-label');

    const dotX = gsap.quickTo(dot, 'x', { duration: 0.12, ease: 'power3.out' });
    const dotY = gsap.quickTo(dot, 'y', { duration: 0.12, ease: 'power3.out' });
    const ringX = gsap.quickTo(ring, 'x', { duration: 0.34, ease: 'power3.out' });
    const ringY = gsap.quickTo(ring, 'y', { duration: 0.34, ease: 'power3.out' });

    addEventListener('pointermove', e => {
      dotX(e.clientX); dotY(e.clientY);
      ringX(e.clientX); ringY(e.clientY);
    }, { passive: true });

    addEventListener('pointerdown', () => cursorEl.classList.add('is-down'));
    addEventListener('pointerup', () => cursorEl.classList.remove('is-down'));
    document.addEventListener('mouseleave', () => gsap.to(cursorEl, { opacity: 0, duration: 0.2 }));
    document.addEventListener('mouseenter', () => gsap.to(cursorEl, { opacity: 1, duration: 0.2 }));

    document.addEventListener('pointerover', e => {
      const card = e.target.closest('.card');
      if (card) {
        cursorEl.classList.add('is-card');
        cursorEl.classList.remove('is-hover');
        if (label) label.textContent = card.dataset.cursor === 'open' ? MSG.open[L()] : MSG.view[L()];
        return;
      }
      if (e.target.closest('a, button, [data-svc]')) {
        cursorEl.classList.add('is-hover');
        cursorEl.classList.remove('is-card');
      }
    });

    document.addEventListener('pointerout', e => {
      const related = e.relatedTarget;
      if (!related || !related.closest || !related.closest('a, button, .card, [data-svc]')) {
        cursorEl.classList.remove('is-hover', 'is-card');
      }
    });

    /* Magnetic Pull */
    $$('[data-magnet]').forEach(el => {
      const mx = gsap.quickTo(el, 'x', { duration: 0.45, ease: 'power3.out' });
      const my = gsap.quickTo(el, 'y', { duration: 0.45, ease: 'power3.out' });
      el.addEventListener('pointermove', e => {
        const r = el.getBoundingClientRect();
        mx((e.clientX - r.left - r.width / 2) * 0.26);
        my((e.clientY - r.top - r.height / 2) * 0.26);
      });
      el.addEventListener('pointerleave', () => {
        gsap.to(el, { x: 0, y: 0, duration: 0.65, ease: 'elastic.out(1, 0.45)' });
      });
    });

    /* Hero Mouse Follow (Glow + Subtle Artwork Drift) */
    const hero = $('#hero');
    const glow = $('.glow');
    const heroBg = $('.hero-bg');
    const gx = gsap.quickTo(glow, 'x', { duration: 0.9, ease: 'power3.out' });
    const gy = gsap.quickTo(glow, 'y', { duration: 0.9, ease: 'power3.out' });
    const bx = gsap.quickTo(heroBg, 'x', { duration: 1.1, ease: 'power3.out' });
    const by = gsap.quickTo(heroBg, 'y', { duration: 1.1, ease: 'power3.out' });

    hero.addEventListener('pointermove', e => {
      const r = hero.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width - 0.5;
      const ny = (e.clientY - r.top) / r.height - 0.5;
      gx(nx * 110);
      gy(ny * 70);
      bx(nx * -18);
      by(ny * -12);
    });
  }

  /* 2. Hero Entrance Choreography */
  const heroWordsInitial = $$('.hero h1 .w');
  gsap.set(heroWordsInitial, { yPercent: 112 });
  gsap.set('.h-anim', { y: 24, opacity: 0 });
  gsap.set('.hero-bg', { scale: 1.14, opacity: 0.3 });

  const playHeroEntrance = () => {
    const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
    tl.to('.hero-bg', { scale: 1.06, opacity: 1, duration: 1.5, ease: 'power3.out' }, 0)
      .to('.eyebrow', { y: 0, opacity: 1, duration: 0.7 }, 0.08)
      .to($$('.hero h1 .w'), { yPercent: 0, duration: 0.95, stagger: 0.06 }, 0.14)
      .to(['.hero .lead', '.hero .actions', '.scroll-cue'], { y: 0, opacity: 1, duration: 0.85, stagger: 0.1 }, 0.42);
  };

  /* 3. Studio Intro Preloader */
  const loader = $('#loader');
  const loaderFill = $('#loader-fill');
  const loaderPct = $('#loader-pct');
  const progressObj = { p: 0 };

  const runPreloader = () => {
    if (!loader || !root.classList.contains('is-loading')) {
      playHeroEntrance();
      return;
    }
    const introTl = gsap.timeline({
      onComplete: () => {
        const exitTl = gsap.timeline({
          onComplete: () => {
            root.classList.remove('is-loading');
            loader.hidden = true;
            playHeroEntrance();
            ScrollTrigger.refresh();
          }
        });
        exitTl.to('.loader-inner', { opacity: 0, y: -20, duration: 0.38, ease: 'power3.in' })
          .to(loader, { clipPath: 'inset(0 0 100% 0)', duration: 0.78, ease: 'power4.inOut' }, '-=0.1');
      }
    });

    introTl
      .to('.loader-arc', { strokeDashoffset: 0, duration: 1.0, ease: 'power2.inOut' }, 0)
      .to('.loader-mark img', { opacity: 1, scale: 1, duration: 0.65, ease: 'power3.out' }, 0.12)
      .to('.loader-title', { y: 0, duration: 0.7, ease: 'power4.out' }, 0.18)
      .to('.loader-sub', { y: 0, duration: 0.65, ease: 'power4.out' }, 0.28)
      .to(loaderFill, { scaleX: 1, duration: 1.05, ease: 'power2.inOut' }, 0.08)
      .to(progressObj, {
        p: 100,
        duration: 1.05,
        ease: 'power2.inOut',
        onUpdate: () => {
          if (loaderPct) loaderPct.textContent = `${String(Math.round(progressObj.p)).padStart(2, '0')}%`;
        }
      }, 0.08);
  };

  runPreloader();

  /* 4. Scroll-Triggered Motion & Parallax */
  // Top scroll progress hairline
  gsap.to('#scroll-progress', {
    scaleX: 1,
    ease: 'none',
    scrollTrigger: { trigger: document.body, start: 'top top', end: 'bottom bottom', scrub: true }
  });

  // Hero scroll parallax & graceful exit
  gsap.to('.hero-in', {
    y: -64,
    opacity: 0.1,
    ease: 'none',
    scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: true }
  });
  gsap.to('.scroll-cue', {
    opacity: 0,
    y: 16,
    ease: 'none',
    scrollTrigger: { trigger: '#hero', start: 'top top', end: '22% top', scrub: true }
  });

  // Kinetic Discipline Marquee (smooth infinite loop + scroll velocity nudge)
  if (marqueeTrack) {
    const marqueeTween = gsap.to(marqueeTrack, {
      xPercent: -50,
      duration: 26,
      repeat: -1,
      ease: 'none'
    });
    ScrollTrigger.create({
      onUpdate: self => {
        const vel = Math.min(Math.abs(self.getVelocity()) / 400, 3);
        gsap.to(marqueeTween, { timeScale: 1 + vel, duration: 0.25, overwrite: true });
        gsap.to(marqueeTween, { timeScale: 1, duration: 0.8, delay: 0.15, ease: 'power2.out' });
      }
    });
  }

  // Section heading masked word reveals
  $$('[data-reveal-text]').forEach(h => {
    ScrollTrigger.create({
      trigger: h,
      start: 'top 86%',
      once: true,
      onEnter: () => {
        const words = $$('.w', h);
        gsap.fromTo(words, { yPercent: 112 }, { yPercent: 0, duration: 0.85, stagger: 0.045, ease: 'power4.out' });
      }
    });
  });

  // Work cards: clip-path curtain mask + inner image scale settle
  $$('#grid .card').forEach((card, i) => {
    const media = $('.media', card);
    const img = $('img', card);
    const cap = $('.cap', card);
    gsap.set(media, { clipPath: 'inset(14% 0% 0% 0% round 28px)', opacity: 0.4 });
    if (img) gsap.set(img, { scale: 1.12 });
    gsap.set(cap, { y: 16, opacity: 0 });

    const tl = gsap.timeline({
      scrollTrigger: { trigger: card, start: 'top 86%', once: true }
    });
    tl.to(media, { clipPath: 'inset(0% 0% 0% 0% round 28px)', opacity: 1, duration: 0.95, ease: 'power4.out', delay: (i % 3) * 0.08 })
      .to(cap, { y: 0, opacity: 1, duration: 0.65, ease: 'power3.out' }, '-=0.55');
    if (img) {
      tl.to(img, { scale: 1, duration: 1.15, ease: 'power3.out', clearProps: 'transform' }, 0);
    }
  });

  // Services staggered rows
  gsap.from('.rv-row', {
    y: 30,
    opacity: 0,
    duration: 0.75,
    stagger: 0.08,
    ease: 'power3.out',
    scrollTrigger: { trigger: '.svc', start: 'top 82%', once: true }
  });

  // About portrait clip reveal + subtle scrub parallax
  const portrait = $('.portrait.rv-mask');
  if (portrait) {
    gsap.fromTo(portrait,
      { clipPath: 'inset(18% 0% 0% 0% round 28px)', opacity: 0.3 },
      {
        clipPath: 'inset(0% 0% 0% 0% round 28px)',
        opacity: 1,
        duration: 1.05,
        ease: 'power4.out',
        scrollTrigger: { trigger: portrait, start: 'top 84%', once: true }
      }
    );
    const pImgEl = $('#pimg');
    if (pImgEl) {
      gsap.fromTo(pImgEl, { yPercent: -5, scale: 1.08 }, {
        yPercent: 5,
        scale: 1.08,
        ease: 'none',
        scrollTrigger: { trigger: '#about', start: 'top bottom', end: 'bottom top', scrub: true }
      });
    }
  }

  // About stat counter ("0 → 7")
  const statSeven = $('#stat-seven');
  if (statSeven) {
    const cnt = { val: 0 };
    ScrollTrigger.create({
      trigger: statSeven,
      start: 'top 88%',
      once: true,
      onEnter: () => {
        gsap.to(cnt, {
          val: 7,
          duration: 1.1,
          ease: 'power2.out',
          onUpdate: () => { statSeven.textContent = String(Math.round(cnt.val)); }
        });
      }
    });
  }

  // About bio, chips, steps, and Contact elements
  $$('.rv-up').forEach(el => {
    gsap.from(el, {
      y: 28,
      opacity: 0,
      duration: 0.8,
      ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 88%', once: true }
    });
  });

  gsap.from('.rv-chips li', {
    y: 16,
    opacity: 0,
    duration: 0.55,
    stagger: 0.05,
    ease: 'power3.out',
    scrollTrigger: { trigger: '.rv-chips', start: 'top 88%', once: true }
  });

  gsap.from('.rv-steps li', {
    y: 24,
    opacity: 0,
    duration: 0.65,
    stagger: 0.1,
    ease: 'power3.out',
    scrollTrigger: { trigger: '.rv-steps', start: 'top 88%', once: true }
  });
});
