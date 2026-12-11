/* ============================================================
   VIANNEY AKA — portfolio.js
   Rendu piloté par les données (VAContent) + i18n FR/EN +
   « build » : une équipe de curseurs construit chaque section
   (guides, cadres, frappe lettre à lettre, scan des images).
   Dépendances : GSAP + ScrollTrigger + Flip, Lenis (CDN).
   ============================================================ */
(function () {
  'use strict';
  const $  = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const C = window.VAContent ? window.VAContent.get() : null;
  const gsap = window.gsap, ScrollTrigger = window.ScrollTrigger, Flip = window.Flip;
  // shortcut: sans GSAP (CDN bloqué) ou en mouvement réduit, la page s'affiche directement, sans « build ».
  const motion = !!(gsap && ScrollTrigger) && !matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (gsap) gsap.registerPlugin(ScrollTrigger, Flip);

  /* ---------- i18n ---------- */
  const T = {
    fr: { joining: 'Tout le monde arrive…', people: 'personnes', layers: 'calques', building: 'Construction', built: 'Construit',
          together: 'Construit ensemble en', all: 'Tous', view: 'Voir le projet ↗', of: 'sur', copied: 'Copié ✓', copy: "Copier l'e-mail",
          sent: 'Message envoyé ✓', sending: 'Envoi…', failed: 'Échec, réessayez', send: 'Envoyer le message', service: 'Service', projects: 'Projets présentés' },
    en: { joining: "Everyone's joining…", people: 'people', layers: 'layers', building: 'Building', built: 'Built',
          together: 'Built together in', all: 'All', view: 'View project ↗', of: 'of', copied: 'Copied ✓', copy: 'Copy email',
          sent: 'Message sent ✓', sending: 'Sending…', failed: 'Failed, try again', send: 'Send message', service: 'Service', projects: 'Projects showcased' }
  };
  const lang = () => (document.documentElement.lang === 'en' ? 'en' : 'fr');
  const t = (k) => T[lang()][k];

  /* ---------- DOM builders ---------- */
  function el(tag, attrs, kids) {
    const n = document.createElement(tag);
    if (attrs) for (const k in attrs) {
      if (attrs[k] == null) continue;
      if (k === 'class') n.className = attrs[k];
      else if (k === 'text') n.textContent = attrs[k];
      else n.setAttribute(k, attrs[k]);
    }
    if (kids) (Array.isArray(kids) ? kids : [kids]).forEach((c) => c && n.appendChild(typeof c === 'string' ? document.createTextNode(c) : c));
    return n;
  }
  // élément bilingue : textes stockés, langue appliquée par setLang
  const bi = (tag, attrs, fr, en, mode) => {
    const a = Object.assign({}, attrs);
    const key = mode === 'html' ? ['data-fr-html', 'data-en-html'] : mode === 'type' ? ['data-t-fr', 'data-t-en'] : ['data-fr', 'data-en'];
    a[key[0]] = fr || ''; a[key[1]] = en || fr || '';
    return el(tag, a);
  };
  const tone = (i, list) => list[i % list.length];

  // texte riche de l'admin : on ne garde que b / strong / em / i / br (le reste devient du texte)
  const RICH = new Set(['B', 'STRONG', 'EM', 'I', 'BR']);
  function rich(target, html) {
    const doc = new DOMParser().parseFromString('<body>' + html, 'text/html');
    const copy = (src, dst) => src.childNodes.forEach((n) => {
      if (n.nodeType === 3) dst.appendChild(document.createTextNode(n.nodeValue));
      else if (n.nodeType === 1) { const k = RICH.has(n.tagName) ? document.createElement(n.tagName) : document.createDocumentFragment(); copy(n, k); dst.appendChild(k); }
    });
    target.replaceChildren(); copy(doc.body, target);
  }
  // texte → une <span class="ch"> par lettre (frappe au clavier)
  function chars(s) {
    const f = document.createDocumentFragment();
    for (const c of String(s)) f.appendChild(c === ' ' ? document.createTextNode(' ') : el('span', { class: 'ch', text: c }));
    return f;
  }
  // "ligne 1|ligne [bloc] {surligné}" → titre construit morceau par morceau
  function words(src, base) {
    let o = base == null || base === '' ? null : +base;
    const next = () => (o == null ? null : o++);
    const f = document.createDocumentFragment();
    src.split('|').forEach((line) => {
      const hl = el('span', { class: 'hl' });
      line.split(/(\[[^\]]+\]|\{[^}]+\})/).map((s) => s.trim()).filter(Boolean).forEach((s) => {
        if (s[0] === '[') {
          hl.appendChild(el('span', { class: 'blk', 'data-o': next(), 'data-b': 'scan', 'data-label': 'Bloc', text: s.slice(1, -1) }));
        } else if (s[0] === '{') {
          const mo = o == null ? null : o + 40, to = o == null ? null : o + 1;
          if (o != null) o += 2;
          hl.appendChild(el('span', { class: 'mark-w' }, [
            el('span', { class: 'mark', 'data-o': mo, 'data-b': 'line', 'data-label': 'Surlignage', 'aria-hidden': 'true' }),
            el('span', { class: 'mark-t', 'data-o': to, 'data-b': 'type', 'data-label': 'Titre' }, chars(s.slice(1, -1)))
          ]));
        } else {
          hl.appendChild(el('span', { class: /^[.,!?;:]/.test(s) ? 'punct' : null, 'data-o': next(), 'data-b': 'type', 'data-label': 'Titre' }, chars(s)));
        }
        // espace réel (ignoré par la mise en page flex) pour que le titre se lise correctement (SEO, lecteurs d'écran)
        if (!/^[.,!?;:]/.test(s)) hl.insertBefore(document.createTextNode(' '), hl.lastChild);
      });
      f.appendChild(hl); f.appendChild(document.createTextNode(' '));
    });
    return f;
  }

  /* ============================================================
     RENDER
     ============================================================ */
  function render() {
    if (!C) return;
    const ct = C.contact || {};

    // hero
    $('#heroStatus').setAttribute('data-fr', C.hero.statusFr); $('#heroStatus').setAttribute('data-en', C.hero.statusEn);
    $('#heroSub').setAttribute('data-fr-html', C.hero.subFr); $('#heroSub').setAttribute('data-en-html', C.hero.subEn);
    $('#heroStats').replaceChildren(...C.about.stats.slice(0, 3).map((s, i) => el('li', { 'data-o': 23 + i, 'data-b': 'count', 'data-label': 'Nombre' }, [
      el('b', { 'data-n': s.num, 'data-suffix': s.suf || '', text: s.num + (s.suf || '') }),
      bi('span', null, s.lblFr, s.lblEn)
    ])).concat(el('li', { 'data-o': 26, 'data-b': 'count', 'data-label': 'Projets' }, [
      el('b', { 'data-n': C.projects.length, text: String(C.projects.length) }), bi('span', null, T.fr.projects, T.en.projects)
    ])));

    // clients (marquee) — organisations du parcours et des projets
    const orgs = ['UNESCO', "Impact'Lab", 'TotalEnergies Fondation', 'Prosper Cashew', 'TechnoServe', 'Orange Digital Center', 'GGGI', 'KOICA', 'Villa HOH', 'Nounou Minute'];
    const logos = { UNESCO: 'unesco.svg', "Impact'Lab": 'impactlab.webp', 'TotalEnergies Fondation': 'totalenergies.svg', TechnoServe: 'technoserve.webp',
      'Orange Digital Center': 'orange.svg', GGGI: 'gggi.webp', KOICA: 'koica.webp', 'Villa HOH': 'villahoh.svg', 'Nounou Minute': 'nounouminute.webp' };
    const named = ['Villa HOH', 'Orange Digital Center', 'Nounou Minute'];
    $('#mqTrack').replaceChildren(...orgs.concat(orgs).map((o, i) => el('span', { class: 'logo', title: o, 'aria-hidden': i >= orgs.length ? 'true' : null }, [
      logos[o] && el('img', { src: 'assets/images/clients/' + logos[o], alt: named.includes(o) ? '' : o, height: 48, decoding: 'async' }),
      (!logos[o] || named.includes(o)) && el('b', { text: o })
    ])));

    // work
    const cat = (p) => String(p.tagFr || p.tag || '').split(/[\s·]+/)[0] || 'Autre';
    const catEn = (p) => String(p.tagEn || p.tagFr || '').split(/[\s·]+/)[0] || 'Other';
    $('#wkGrid').replaceChildren(...C.projects.map((p, i) => {
      const tn = tone(i, [2, 5, 1, 3, 6, 4]);
      const link = (p.links || []).find((l) => l.url && l.url !== '#');
      const wide = Math.floor(i / 2) % 2 === 0 ? i % 2 === 0 : i % 2 === 1;
      const media = el('div', { class: 'wk-media t' + tn, style: 'background:var(--c' + tn + ')', 'data-b': 'scan', 'data-label': 'Image · couverture' }, [
        p.img ? el('img', { src: p.img, alt: p.titleFr, loading: 'lazy' }) : el('span', { class: 'stand', 'aria-hidden': 'true' }, [
          bi('small', null, p.tagFr, p.tagEn), bi('b', null, p.titleFr, p.titleEn),
          el('ul', null, (p.tags || []).slice(0, 4).map((x) => el('li', { text: x })))
        ]),
        el('span', { class: 'wk-chip', 'aria-hidden': 'true' }, el('b', { 'data-fr': T.fr.view, 'data-en': T.en.view, text: T.fr.view }))
      ]);
      return el(link ? 'a' : 'article', {
        class: 'wk-card' + (wide ? ' wide' : ''), 'data-scene': '', 'data-build': p.titleFr, 'data-count': 6, 'data-start': 'top 82%',
        'data-cat': cat(p), href: link ? link.url : null, target: link ? '_blank' : null, rel: link ? 'noopener' : null
      }, [
        media,
        el('div', { class: 'wk-cap' }, [
          bi('h3', { 'data-b': 'type', 'data-label': 'H3' }, p.titleFr, p.titleEn, 'type'),
          bi('p', { 'data-b': 'fade', 'data-label': 'Texte' }, p.descFr, p.descEn),
          bi('span', { class: 'wk-meta', 'data-b': 'fade', 'data-label': 'Meta' }, p.periodFr, p.periodEn),
          el('span', { class: 'go', 'aria-hidden': 'true', 'data-b': 'pop', 'data-label': 'Icône', text: '↗' })
        ])
      ]);
    }));
    // filtres (catégorie = premier mot du tag : Mobile, LMS, Hackathon…)
    const cats = [];
    C.projects.forEach((p) => { if (!cats.some((c) => c.fr === cat(p))) cats.push({ fr: cat(p), en: catEn(p) }); });
    $('#filters').replaceChildren(...[{ fr: T.fr.all, en: T.en.all, all: true }].concat(cats).map((c, i) => el('button', {
      type: 'button', role: 'tab', 'aria-selected': i === 0 ? 'true' : 'false', 'data-filter': c.all ? '*' : c.fr
    }, [bi('span', null, c.fr, c.en), el('sup', { text: String(c.all ? C.projects.length : C.projects.filter((p) => cat(p) === c.fr).length) })])));

    // about
    $('#aboutLead').setAttribute('data-fr-html', C.about.leadFr); $('#aboutLead').setAttribute('data-en-html', C.about.leadEn);
    $('#aboutBody').setAttribute('data-fr', C.about.p1Fr); $('#aboutBody').setAttribute('data-en', C.about.p1En);
    $('#abFacts').replaceChildren(...(C.certs || []).map((c) => el('div', { 'data-b': 'fade', 'data-label': 'Certification' }, [
      el('dt', { text: (c.badge ? c.badge + ' · ' : '') + (c.issuer || '') }), bi('dd', null, c.titleFr, c.titleEn)
    ])));
    const tools = [...new Set(C.skills.flatMap((s) => s.chips || []))].slice(0, 16);
    $('#abTools').replaceChildren(...tools.map((x, i) => el('li', { style: '--c:var(--c' + (i % 6 + 1) + ')', text: x })));

    // compétences (tuiles)
    $('#svGrid').replaceChildren(...C.skills.map((s, i) => {
      const tn = tone(i, [2, 1, 4, 3]);
      return el('article', { class: 'sv-tile t' + tn, 'data-scene': '', 'data-build': s.titleFr, 'data-count': 5, 'data-start': 'top 82%', 'data-label': 'Cadre · Tuile' }, [
        el('span', { class: 'sv-bg', style: 'background:var(--c' + tn + ')', 'data-b': 'scan', 'data-label': 'Fond', 'aria-hidden': 'true' }),
        el('span', { class: 'sv-ix', 'data-b': 'fade', 'data-label': 'Index', text: s.ix || '/0' + (i + 1) }),
        bi('h3', { 'data-b': 'type', 'data-label': 'H3' }, s.titleFr, s.titleEn, 'type'),
        bi('p', { 'data-b': 'fade', 'data-label': 'Texte' }, s.descFr, s.descEn),
        el('ul', { 'data-b': 'fade', 'data-label': 'Tags · ' + (s.chips || []).length }, (s.chips || []).map((x) => el('li', { text: x })))
      ]);
    }));

    // parcours
    $('#prTrack').replaceChildren(...C.experience.map((x, i) => el('article', { class: 'pr-card', 'data-scene': '', 'data-build': x.org || x.titleFr, 'data-count': 5, 'data-start': 'top 78%', 'data-label': 'Cadre · Carte' }, [
      el('div', { class: 'pr-top' }, [
        el('span', { class: 'pr-dot', style: 'background:var(--c' + tone(i, [5, 6, 2, 1, 4, 3]) + ')', 'data-b': 'pop', 'data-label': 'Forme', 'aria-hidden': 'true' }),
        bi('span', { class: 'pr-date', 'data-b': 'fade', 'data-label': 'Date' }, x.dateFr, x.dateEn)
      ]),
      bi('h3', { 'data-b': 'type', 'data-label': 'H3' }, x.titleFr, x.titleEn, 'type'),
      bi('p', { 'data-b': 'fade', 'data-label': 'Texte' }, x.descFr, x.descEn),
      el('span', { class: 'pr-out', 'data-b': 'fade', 'data-label': 'Organisation', text: x.org || '' })
    ])));

    // contact
    if (ct.email) { const m = $('#ctMail'); m.href = 'mailto:' + ct.email; m.setAttribute('data-t-fr', ct.email); m.setAttribute('data-t-en', ct.email); }
    const soc = [['LinkedIn', ct.linkedin], ['GitHub', ct.github], [ct.phoneDisplay || ct.phone, ct.phone && 'tel:' + ct.phone], ['Brief projet', 'brief/']];
    $('#socials').replaceChildren(...soc.filter((s) => s[1]).map(([label, href]) => {
      const ext = /^https?:/.test(href);
      return el('a', { href, target: ext ? '_blank' : null, rel: ext ? 'noopener' : null, text: label + (ext ? ' ↗' : '') });
    }));
  }

  /* ---------- Services (carrousel) ---------- */
  const qTile = $('#qTile');
  let qi = 0, qTimer = null;
  function showService(animate) {
    const list = (C && C.services) || [];
    if (!list.length) { qTile.closest('section').hidden = true; return; }
    const s = list[qi], tn = tone(qi, [2, 1, 6]), en = lang() === 'en';
    qTile.classList.remove('t1', 't2', 't6'); qTile.classList.add('t' + tn);
    qTile.style.background = 'var(--c' + tn + ')';
    const ws = ((en ? s.descEn : s.descFr) || s.descFr || '').split(' ');
    $('#qText').replaceChildren(...ws.map((w, i) => el('span', { class: 'qw', text: w + (i < ws.length - 1 ? ' ' : '') })));
    $('#qWho').textContent = (en ? s.titleEn : s.titleFr) || s.titleFr;
    $('#qRole').textContent = t('service') + ' ' + String(qi + 1).padStart(2, '0');
    $('#qCount').textContent = (qi + 1) + ' ' + t('of') + ' ' + list.length;
    if (animate && motion) gsap.fromTo($$('.qw', qTile), { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.025, ease: 'power3.out' });
    clearTimeout(qTimer);
    qTimer = setTimeout(() => { qi = (qi + 1) % list.length; showService(true); }, 8000);
  }
  const stepService = (d) => { const n = C.services.length; qi = (qi + d + n) % n; showService(true); };

  /* ---------- Langue ---------- */
  function setLang(l, initial) {
    document.documentElement.lang = l;
    $$('[data-fr]').forEach((e) => { const v = e.getAttribute('data-' + l); if (v != null) e.textContent = v; });
    $$('[data-fr-html]').forEach((e) => { const v = e.getAttribute('data-' + l + '-html'); if (v != null) rich(e, v); });
    $$('[data-t-fr]').forEach((e) => e.replaceChildren(chars(e.getAttribute('data-t-' + l) || e.getAttribute('data-t-fr'))));
    $$('[data-w-fr]').forEach((e) => e.replaceChildren(words(e.getAttribute('data-w-' + l) || e.getAttribute('data-w-fr'), e.getAttribute('data-o'))));
    $$('.lang button').forEach((b) => b.classList.toggle('active', b.dataset.lang === l));
    try { localStorage.setItem('va_lang', l); } catch (e) {}
    if (!initial) {
      if (C) showService(false);
    }
  }

  /* ============================================================
     BUILD ENGINE
     ============================================================ */
  const COLORS = ['#ff4d2e', '#2f4bff', '#9ad600', '#ff5fc8', '#ffb800', '#00b884'];
  const NAMES = ['Awa', 'Koffi', 'Aya', 'Yao', 'Mariam', 'Ibrahim', 'Ama', 'Seydou'];
  const rnd = (a, b = 1) => ((43758.5453 * Math.sin(91.7 * a + 13.1 * b)) % 1 + 1) % 1;
  const colorOf = (i) => COLORS[(i % 2 === 0 ? i / 2 : (i - 1) / 2 + 3) % COLORS.length];
  function arrow(size) {
    const ns = 'http://www.w3.org/2000/svg', s = document.createElementNS(ns, 'svg'), p = document.createElementNS(ns, 'path');
    s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('width', size); s.setAttribute('height', size);
    p.setAttribute('d', 'M4 2.5l15 8.2-6.6 1.6-3.1 6.9z'); s.appendChild(p);
    return s;
  }
  const makeAgent = (i) => el('div', { class: 'agent' }, [
    el('span', { class: 'ripple' }), arrow(18),
    i % 2 === 0 && i / 2 < NAMES.length ? el('span', { class: 'tag', text: NAMES[i / 2] }) : null
  ]);

  // éléments à construire d'une scène, dans l'ordre (data-o), sans ceux des scènes imbriquées
  function parts(scene) {
    return $$('[data-b]', scene).filter((p) => p.closest('[data-scene]') === scene)
      .map((p, i) => ({ p, o: p.dataset.o ? +p.dataset.o : 1000 + i })).sort((a, b) => a.o - b.o).map((x) => x.p);
  }
  function prepare(scene) {
    parts(scene).forEach((p) => {
      const b = p.dataset.b;
      if (b === 'type') gsap.set($$('.ch', p), { opacity: 0 });
      else if (b === 'scan') gsap.set(p, { clipPath: 'inset(0 0 100% 0)' });
      else if (b === 'line') gsap.set(p, { scaleX: 0, transformOrigin: '0 50%' });
      else gsap.set(p, { opacity: 0 });
    });
  }

  function buildScene(scene, o = {}) {
    const R0 = scene.getBoundingClientRect(), W = R0.width, H = R0.height;
    const box = (e) => { const r0 = e.style.rotate; e.style.rotate = '0deg'; const r = e.getBoundingClientRect(); e.style.rotate = r0; return { x: r.left - R0.left, y: r.top - R0.top, w: r.width, h: r.height }; };
    const list = parts(scene), rects = list.map(box);
    const letters = new Map(list.map((e) => [e, $$('.ch', e).map((c) => ({ c, b: box(c) }))]));
    const layer = el('div', { class: 'bp' }); scene.appendChild(layer);
    const mk = (cls, kid, c) => { const r = el('div', { class: cls }, kid); if (c) r.style.setProperty('--c', c); layer.appendChild(r); return r; };
    const ag = o.agents || Array.from({ length: o.count || 10 }, (_, i) => layer.appendChild(makeAgent(i)));
    ag.forEach((a, i) => a.style.setProperty('--c', colorOf(i)));
    const n = ag.length;
    const uniq = (a) => a.map(Math.round).sort((x, y) => x - y).filter((x, k, arr) => !k || x - arr[k - 1] > 24);
    const ys = uniq(rects.flatMap((r) => [r.y, r.y + r.h])).filter((y) => y > 8 && y < H - 8).slice(0, 10);
    const xs = uniq(rects.flatMap((r) => [r.x, r.x + r.w])).filter((x) => x > 8 && x < W - 8).slice(0, 9);
    const gh = ys.map((y, k) => { const r = mk('guide h', null, colorOf(k)); gsap.set(r, { y, width: W, scaleX: 0, transformOrigin: '0 50%' }); return r; });
    const gv = xs.map((x, k) => { const r = mk('guide v', null, colorOf(k + 3)); gsap.set(r, { x, height: H, scaleY: 0, transformOrigin: '50% 0' }); return r; });
    const crosses = xs.flatMap((x, e) => ys.filter((_, k) => (e + k) % 3 === 0).map((y) => ({ x, y }))).slice(0, 14)
      .map(({ x, y }, k) => { const r = mk('cross', '+', colorOf(k + 1)); gsap.set(r, { x, y, opacity: 0, scale: 0.4 }); return r; });
    const sk = list.map((e, k) => {
      const r = rects[k];
      const s = mk('sk', el('span', { text: (e.dataset.label || e.dataset.b) + ' · ' + Math.round(r.w) + '×' + Math.round(r.h) }), colorOf(k % n));
      gsap.set(s, { x: r.x, y: r.y, width: r.w, height: r.h, opacity: 0 });
      return s;
    });
    const scan = mk('scanline'); gsap.set(scan, { opacity: 0 });
    const away = (k) => { const a = rnd(k) * Math.PI * 2, vh = Math.min(H, innerHeight); return { x: W / 2 + Math.cos(a) * W * 0.75, y: vh / 2 + Math.sin(a) * vh * 0.85 }; };
    ag.forEach((a, k) => gsap.set(a, Object.assign(away(k), { opacity: 1 })));

    const tl = gsap.timeline({ onComplete: () => { layer.remove(); o.onDone && o.onDone(); } });
    const speed = o.speed || 1; tl.timeScale(speed);
    const go = (k, pt, at, d = 0.55, ease = 'power3.inOut') => { tl.to(ag[k], { x: pt.x, duration: d, ease: 'power2.inOut' }, at); tl.to(ag[k], { y: pt.y, duration: d, ease }, at); };
    const ripple = (k, at) => { const r = $('.ripple', ag[k]); if (r) tl.fromTo(r, { scale: 0.2, opacity: 0.8 }, { scale: 1, opacity: 0, duration: 0.5, ease: 'power2.out' }, at); };
    const st = o.status, stText = st && $('.st-text', st), stBar = st && $('.st-bar b', st), total = o.layers || 7 * list.length;
    const say = (s) => { if (stText) stText.textContent = s; };
    let L = 0.15;
    if (st) {
      tl.call(() => { st.classList.remove('ok'); say(o.cluster ? t('joining') : t('building') + ' ' + (o.label || '') + ' · 0/' + total + ' ' + t('layers')); }, null, 0);
      tl.fromTo(st, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.45, ease: 'power3.out' }, 0);
    }
    if (o.cluster) { ag.forEach((_, k) => go(k, { x: W / 2 + (rnd(k, 2) - 0.5) * 170, y: 0.46 * H + (rnd(k, 3) - 0.5) * 120 }, 0.25 * rnd(k, 4), 0.75, 'power3.out')); L = 0.95; }
    const every = o.every || 0.05, fill = o.fillEvery || 0.1, D = L + 0.6 + Math.min(list.length, 14) * every, prog = { v: 0 };
    if (st) tl.to(prog, { v: total, duration: D - L + list.length * fill + 0.5, ease: 'power1.inOut', onUpdate: () => {
      say((o.cluster ? n + ' ' + t('people') : t('building') + ' ' + (o.label || '')) + ' · ' + Math.round(prog.v) + '/' + total + ' ' + t('layers'));
      if (stBar) stBar.style.transform = 'scaleX(' + prog.v / total + ')';
    } }, L);
    tl.to(gh, { scaleX: 1, duration: 0.7, stagger: 0.04, ease: 'power3.inOut' }, L);
    tl.to(gv, { scaleY: 1, duration: 0.7, stagger: 0.04, ease: 'power3.inOut' }, L + 0.08);
    tl.to(crosses, { opacity: 1, scale: 1, duration: 0.3, stagger: 0.025, ease: 'back.out(3)' }, L + 0.4);
    // 1) chaque curseur trace le cadre d'un élément
    list.forEach((_, e) => {
      const k = e % n, r = rects[e], at = L + e * every;
      go(k, { x: r.x, y: r.y }, at, 0.45);
      tl.fromTo(sk[e], { opacity: 0, clipPath: 'inset(0 100% 100% 0)' }, { opacity: 1, clipPath: 'inset(-26px -4px -4px -4px)', duration: 0.38, ease: 'power2.inOut' }, at + 0.45);
      go(k, { x: r.x + r.w, y: r.y + r.h }, at + 0.45, 0.38, 'power2.inOut');
    });
    for (let k = list.length; k < n && crosses.length; k++) {
      const c = crosses[k % crosses.length];
      go(k, { x: +gsap.getProperty(c, 'x') + 6, y: +gsap.getProperty(c, 'y') + 6 }, L + 0.2 + (k - list.length) * 0.04, 0.6);
    }
    // 2) puis remplit chaque élément selon son type
    list.forEach((e, idx) => {
      const k = (idx + Math.ceil(n / 2)) % n, r = rects[idx], at = D + idx * fill, b = e.dataset.b, pre = Math.max(0, at - 0.4);
      if (b === 'type') {
        const ls = letters.get(e); if (!ls.length) return;
        const step = Math.min(0.045, 0.55 / ls.length);
        go(k, { x: ls[0].b.x, y: ls[0].b.y + 0.8 * ls[0].b.h }, pre, 0.4);
        ls.forEach(({ c, b: bb }, q) => { tl.set(c, { opacity: 1 }, at + q * step); tl.set(ag[k], { x: bb.x + bb.w + 2, y: bb.y + 0.8 * bb.h }, at + q * step); });
        tl.to(sk[idx], { opacity: 0, duration: 0.3 }, at + ls.length * step);
      } else if (b === 'scan') {
        go(k, { x: r.x + r.w / 2, y: r.y }, pre, 0.4);
        tl.set(scan, { x: r.x - 0.04 * r.w, y: r.y, width: 1.08 * r.w, opacity: 1, '--c': colorOf(k) }, at);
        tl.to(e, { clipPath: 'inset(0 0 0% 0)', duration: 0.9, ease: 'power2.inOut', clearProps: 'clipPath' }, at);
        tl.to(scan, { y: r.y + r.h, duration: 0.9, ease: 'power2.inOut' }, at);
        go(k, { x: r.x + r.w / 2, y: r.y + 0.92 * r.h }, at, 0.9, 'power2.inOut');
        tl.to(scan, { opacity: 0, duration: 0.25 }, at + 0.9);
        tl.to(sk[idx], { opacity: 0, duration: 0.4 }, at + 0.6);
      } else if (b === 'pop') {
        go(k, { x: r.x + 0.7 * r.w, y: r.y + 0.7 * r.h }, pre, 0.4); ripple(k, at);
        tl.fromTo(e, { scale: 0, opacity: 1, rotate: -40 }, { scale: 1, rotate: 0, duration: 0.7, ease: 'back.out(2.4)', clearProps: 'transform' }, at);
        tl.to(sk[idx], { opacity: 0, duration: 0.3 }, at + 0.15);
      } else if (b === 'count') {
        const num = e.matches('[data-n]') ? e : $('[data-n]', e), cnt = { v: 0 };
        go(k, { x: r.x + 0.8 * r.w, y: r.y + 0.4 * r.h }, pre, 0.4); ripple(k, at);
        tl.to(e, { opacity: 1, duration: 0.3 }, at);
        tl.to(cnt, { v: () => +(num.dataset.n || 0), duration: 0.9, ease: 'power2.out', onUpdate: () => { num.textContent = Math.round(cnt.v) + (num.dataset.suffix || ''); } }, at);
        tl.to(sk[idx], { opacity: 0, duration: 0.3 }, at + 0.3);
      } else if (b === 'line') {
        go(k, { x: r.x, y: r.y + r.h / 2 }, pre, 0.4);
        tl.to(e, { scaleX: 1, duration: 0.6, ease: 'power3.inOut' }, at);
        go(k, { x: r.x + r.w, y: r.y + r.h / 2 }, at, 0.6, 'power2.inOut');
        tl.to(sk[idx], { opacity: 0, duration: 0.3 }, at + 0.3);
      } else {
        go(k, { x: r.x + r.w / 2, y: r.y + r.h / 2 }, pre, 0.4); ripple(k, at);
        tl.fromTo(e, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out', clearProps: 'transform' }, at);
        tl.to(sk[idx], { opacity: 0, duration: 0.3 }, at + 0.2);
      }
    });
    // 3) tout le monde repart
    const F = D + list.length * fill + 0.35;
    tl.to(gh.concat(gv), { opacity: 0, duration: 0.5, stagger: 0.015 }, F);
    tl.to(crosses, { opacity: 0, scale: 0.4, duration: 0.3, stagger: 0.012 }, F);
    ag.forEach((_, k) => go(k, away(k + 7), F + 0.05 + 0.25 * rnd(k, 5), 0.7, 'power2.in'));
    tl.to(ag, { opacity: 0, duration: 0.3 }, F + 0.65);
    if (st) {
      tl.call(() => {
        say(o.cluster ? t('together') + ' ' + ((F + 0.3) / speed).toFixed(1) + 's · ' + total + ' ' + t('layers') : t('built') + ' ' + (o.label || '') + ' · ' + total + ' ' + t('layers'));
        if (stBar) stBar.style.transform = 'scaleX(1)';
        st.classList.add('ok');
      }, null, F + 0.15);
      tl.to(st, { opacity: 0, y: 12, duration: 0.45 }, F + 1.3);
    }
    tl.to({}, { duration: 0.1 }, F + 1.4);
    return { tl, layer };
  }

  /* ============================================================
     INIT
     ============================================================ */
  const hero = $('#hero'), replay = $('.replay', hero);
  render();
  let savedLang = 'fr';
  try { savedLang = localStorage.getItem('va_lang') || 'fr'; } catch (e) {}
  setLang(savedLang === 'en' ? 'en' : 'fr', true);
  if (C) showService(false);
  $$('.lang button').forEach((b) => b.addEventListener('click', () => setLang(b.dataset.lang)));
  $('#qPrev').addEventListener('click', () => stepService(-1));
  $('#qNext').addEventListener('click', () => stepService(1));
  $('#year').textContent = new Date().getFullYear();

  const done = () => { hero.classList.add('is-done'); replay.classList.add('on'); };

  if (!motion) {
    hero.classList.remove('pre'); done();
  } else {
    /* ---- Hero : l'équipe construit la page ---- */
    $('.agents', hero).replaceChildren(...Array.from({ length: 20 }, (_, i) => makeAgent(i)));
    let heroBuild = null;
    const runHero = () => {
      if (heroBuild) { heroBuild.tl.kill(); heroBuild.layer.remove(); }
      hero.classList.remove('is-done'); replay.classList.remove('on');
      prepare(hero); hero.classList.remove('pre');
      heroBuild = buildScene(hero, { agents: $$('.agent', hero), cluster: true, status: $('.hero-status'), layers: 186, every: 0.05, fillEvery: 0.13, speed: 2, onDone: done }); // ~3 s au lieu de ~6 s
    };
    // le visiteur qui fait défiler, touche l'écran ou appuie sur une touche n'attend pas la fin : on termine la construction
    const skipHero = () => { if (heroBuild && heroBuild.tl.isActive()) heroBuild.tl.progress(1); };
    ['wheel', 'touchstart', 'keydown'].forEach((ev) => addEventListener(ev, skipHero, { passive: true }));
    document.fonts.ready.then(runHero);
    replay.addEventListener('click', runHero);

    /* ---- Parcours : défilement horizontal épinglé (créé avant les déclencheurs situés plus bas) ---- */
    gsap.matchMedia().add('(min-width: 901px)', () => {
      const sec = $('#xp'), track = $('.pr-track', sec);
      const dist = () => track.scrollWidth - innerWidth + 80;
      gsap.timeline({ scrollTrigger: { trigger: sec, start: 'top top', end: () => '+=' + dist(), pin: true, scrub: 1, invalidateOnRefresh: true } })
        .to(track, { x: () => -dist(), ease: 'none' }, 0)
        .to($('.pr-bar b', sec), { scaleX: 1, ease: 'none' }, 0);
    });

    /* ---- Sections : contenu affiché tout de suite (la construction animée reste sur l'accueil) ---- */

    /* ---- Défilement fluide (Lenis) ---- */
    if (window.Lenis) {
      const lenis = new window.Lenis({ lerp: 0.09 });
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add((time) => lenis.raf(time * 1000));
      gsap.ticker.lagSmoothing(0);
      document.addEventListener('click', (e) => {
        const a = e.target.closest('a[href^="#"]'), h = a && a.getAttribute('href');
        if (!a || !h || h === '#') return;
        const target = document.querySelector(h);
        if (target) { e.preventDefault(); lenis.scrollTo(target, { offset: h === '#hero' ? 0 : -20, duration: 1.4 }); }
      });
    }
  }

  /* ---------- Filtres projets (Flip) ---------- */
  $('#filters').addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b || b.getAttribute('aria-selected') === 'true') return;
    $$('#filters button').forEach((x) => x.setAttribute('aria-selected', x === b ? 'true' : 'false'));
    const cards = $$('.wk-card'), f = b.dataset.filter;
    const state = motion && Flip ? Flip.getState(cards) : null;
    cards.forEach((c) => { c.style.display = f === '*' || c.dataset.cat === f ? '' : 'none'; });
    if (state) Flip.from(state, { duration: 0.7, ease: 'power3.inOut', absolute: true, onEnter: (els) => gsap.fromTo(els, { opacity: 0, scale: 0.94 }, { opacity: 1, scale: 1, duration: 0.5 }), onComplete: () => ScrollTrigger.refresh() });
  });

  /* ---------- Pastille « Voir le projet » qui suit la souris ---------- */
  if (motion) $$('.wk-media').forEach((m) => {
    const chip = $('.wk-chip', m);
    const pos = (e) => { const r = m.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
    m.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') gsap.set(chip, Object.assign(pos(e), { xPercent: -50, yPercent: -50 })); });
    m.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') gsap.to(chip, Object.assign(pos(e), { duration: 0.3, ease: 'power3.out', overwrite: true })); });
  });

  /* ---------- Nav pilule ---------- */
  const pill = $('.pill-nav');
  const onScroll = () => {
    const on = scrollY > 0.85 * innerHeight;
    if (pill.classList.contains('on') === on) return;
    pill.classList.toggle('on', on); pill.setAttribute('aria-hidden', String(!on));
    $$('a, button', pill).forEach((x) => { x.tabIndex = on ? 0 : -1; });
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* ---------- Surlignage coloré du menu ---------- */
  $$('.menu').forEach((menu) => {
    const hl = $('.menu-hl', menu);
    $$('a', menu).forEach((a, i) => a.addEventListener('pointerenter', () => {
      hl.style.setProperty('--x', a.offsetLeft + 'px'); hl.style.setProperty('--w', a.offsetWidth + 'px');
      hl.style.background = 'var(--c' + [2, 1, 6, 4][i % 4] + ')'; hl.classList.add('on'); menu.classList.add('hot');
    }));
    menu.addEventListener('pointerleave', () => { hl.classList.remove('on'); menu.classList.remove('hot'); });
  });

  /* ---------- Sélection « Vous » façon outil de design ---------- */
  if (motion && matchMedia('(pointer: fine)').matches) {
    const you = $('.you'); let cur = null;
    const place = (instant) => {
      if (!cur) return;
      const r = cur.getBoundingClientRect(), s = { x: r.left - 5, y: r.top - 5, width: r.width + 10, height: r.height + 10 };
      if (instant) gsap.set(you, s); else gsap.to(you, Object.assign(s, { duration: 0.3, ease: 'power3.out', overwrite: true }));
      you.dataset.label = cur.dataset.label + ' · ' + Math.round(r.width) + '×' + Math.round(r.height);
    };
    document.addEventListener('pointerover', (e) => {
      const tgt = e.target.closest('[data-label]');
      const ok = tgt && !tgt.closest('.bp') && (hero.classList.contains('is-done') || !tgt.closest('.hero'));
      if (!ok) { cur = null; you.classList.remove('on'); return; }
      const first = !you.classList.contains('on'); cur = tgt; place(first); you.classList.add('on');
    });
    document.documentElement.addEventListener('pointerleave', () => { cur = null; you.classList.remove('on'); });
    addEventListener('scroll', () => place(true), { passive: true });
  }

  /* ---------- Contact : copier, horloge, formulaire ---------- */
  const mail = (C && C.contact && C.contact.email) || 'aka.vianney@ik.me';
  $('#copyMail').addEventListener('click', async (e) => {
    const b = e.currentTarget;
    try { await navigator.clipboard.writeText(mail); } catch (err) {}
    b.textContent = t('copied');
    setTimeout(() => { b.textContent = t('copy'); }, 1800);
  });
  const clock = () => { $('#ctClock').textContent = new Intl.DateTimeFormat('fr-FR', { timeZone: 'Africa/Abidjan', hour: '2-digit', minute: '2-digit' }).format(new Date()); };
  clock(); setInterval(clock, 10000);

  // Clé publique Web3Forms (gratuite, liée à aka.vianney@ik.me) : les messages arrivent directement dans la boîte mail.
  const W3F_KEY = '';
  const form = $('#contactForm');
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = { name: form.name.value, email: form.email.value, message: form.message.value, lang: lang() };
    try { if (window.VAContent) window.VAContent.addMessage(data); } catch (err) {}
    const btn = $('button', form);
    if (!W3F_KEY) { // pas encore de clé : on ouvre la messagerie du visiteur, message pré-rempli
      location.href = 'mailto:' + mail + '?subject=' + encodeURIComponent('Portfolio — ' + data.name) + '&body=' + encodeURIComponent(data.message + '\n\n' + data.name + ' <' + data.email + '>');
      return;
    }
    btn.disabled = true; btn.textContent = t('sending');
    let ok = false;
    try {
      const r = await fetch('https://api.web3forms.com/submit', { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ access_key: W3F_KEY, subject: 'Nouveau message du portfolio — ' + data.name, from_name: 'Portfolio Vianney Aka', replyto: data.email, ...data }) });
      ok = (await r.json()).success === true;
    } catch (err) {}
    btn.disabled = false; btn.textContent = t(ok ? 'sent' : 'failed'); btn.classList.toggle('ok', ok);
    setTimeout(() => { if (ok) form.reset(); btn.textContent = t('send'); btn.classList.remove('ok'); }, 2600);
  });

  /* ---------- Popup brief projet ---------- */
  // n'apparaît qu'après la section Projets (pour ne pas cacher les cartes), et s'efface près du contact,
  // qui propose déjà « Décrire mon projet »
  const pop = $('#briefPopup'), work = $('#work'), contact = $('#contact');
  let popClosed = false, popReady = false;
  try { popClosed = !!sessionStorage.getItem('brief_popup_closed'); } catch (e) {}
  const popCheck = () => {
    if (popClosed) return;
    if (!popReady && work.getBoundingClientRect().bottom < innerHeight * 0.3) { popReady = true; setTimeout(popCheck, 1500); return; }
    if (!popReady) return;
    pop.classList.toggle('on', contact.getBoundingClientRect().top > innerHeight * 0.85);
  };
  addEventListener('scroll', popCheck, { passive: true });
  $('#briefClose').addEventListener('click', () => {
    popClosed = true; pop.classList.remove('on');
    try { sessionStorage.setItem('brief_popup_closed', '1'); } catch (e) {}
  });

  /* ---------- Menu mobile ---------- */
  const mm = $('#mMenu'), mmBtns = $$('.mm-btn');
  let opener = null;
  const setMenu = (open) => {
    mm.classList.toggle('on', open); mm.setAttribute('aria-hidden', String(!open));
    $$('a, button', mm).forEach((x) => { x.tabIndex = open ? 0 : -1; });
    mmBtns.forEach((b) => b.setAttribute('aria-expanded', String(open)));
    if (open) $('a', mm).focus(); else if (opener) opener.focus({ preventScroll: true });
  };
  mmBtns.forEach((b) => b.addEventListener('click', () => { opener = b; setMenu(!mm.classList.contains('on')); }));
  $$('a', mm).forEach((a) => a.addEventListener('click', () => { opener = null; setMenu(false); }));
  $('.mm-close', mm).addEventListener('click', () => setMenu(false));
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && mm.classList.contains('on')) setMenu(false); });
})();
