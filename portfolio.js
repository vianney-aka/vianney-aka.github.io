/* ============================================================
   VIANNEY AKA — portfolio.js (v4)
   Interface « assistant » : une question → une réponse composée
   à partir du contenu vérifié de portfolio-data.js.
   Aucune dépendance. Tout le texte passe par textContent.
   ============================================================ */
(function () {
  'use strict';

  var D = window.VA_DATA;
  if (!D) return;

  var doc = document;
  var $ = function (id) { return doc.getElementById(id); };

  var root = $('va-root'), main = $('va-main'), hero = $('va-hero'), turnsEl = $('va-turns');
  var input = $('va-input'), form = $('va-form'), slashEl = $('va-slash'), suggestEl = $('va-suggest');
  var resetBtn = $('va-reset'), micBtn = $('va-mic'), toastEl = $('va-toast');
  var langBtns = [].slice.call(doc.querySelectorAll('[data-lang]'));

  var KINDS = ['impact', 'projects', 'skills', 'path', 'edu', 'contact'];
  var SLASH = [['/impact', 'impact'], ['/projets', 'projects'], ['/competences', 'skills'], ['/parcours', 'path'], ['/formation', 'edu'], ['/contact', 'contact']];
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition;

  var state = {
    lang: readLang(),
    turns: [],                                   // { key, kind, pid, q }
    typing: null,                                // { key, p } pendant la frappe de l'intro
    counts: D.stats.map(function (s) { return s.v; }),
    slashIdx: 0,
    listening: false
  };
  var refs = {};                                 // key → nœuds vivants du tour
  var raf = 0, raf2 = 0, typeT = 0, toastT = 0, tourT = [], rec = null;

  /* ---------- utilitaires ---------- */
  function readLang() {
    var l = null;
    try { l = localStorage.getItem('va-lang'); } catch (e) {}
    return l === 'en' ? 'en' : 'fr';
  }
  function T() { return D.copy[state.lang]; }
  function norm(s) { return s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); }
  function reduced() { return !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches); }
  function projectOf(pid) { for (var i = 0; i < D.projects.length; i++) if (D.projects[i].id === pid) return D.projects[i]; return null; }

  /* h('tag', { class, onclick, … }, enfants…) — les chaînes deviennent des nœuds texte */
  function h(tag, attrs) {
    var el = doc.createElement(tag), k;
    for (k in attrs || {}) {
      if (attrs[k] == null || attrs[k] === false) continue;
      if (k === 'class') el.className = attrs[k];
      else if (k.slice(0, 2) === 'on') el.addEventListener(k.slice(2), attrs[k]);
      else el.setAttribute(k, attrs[k]);
    }
    for (var i = 2; i < arguments.length; i++) append(el, arguments[i]);
    return el;
  }
  function append(el, c) {
    if (c == null || c === false) return;
    if (Array.isArray(c)) c.forEach(function (x) { append(el, x); });
    else el.appendChild(typeof c === 'string' ? doc.createTextNode(c) : c);
  }
  function chip(label, fn) { return h('button', { type: 'button', class: 'va-chip', onclick: fn }, label); }
  function fill(el, children) { el.textContent = ''; append(el, children); }

  /* ---------- compréhension de la question ---------- */
  function match(text) {
    var q = norm(text), best = null, score = 0;
    Object.keys(D.kw).forEach(function (k) {
      var n = D.kw[k].filter(function (w) { return q.indexOf(w) !== -1; }).length * (k.indexOf('p_') === 0 ? 2 : 1);
      if (n > score) { score = n; best = k; }
    });
    if (!best) return { kind: 'unknown' };
    return best.indexOf('p_') === 0 ? { kind: 'project', pid: best.slice(2) } : { kind: best };
  }
  function intro(tr) {
    var L = state.lang, t = T();
    if (tr.kind === 'project') { var p = projectOf(tr.pid); return p[L].title + ' · ' + p[L].cat + '.'; }
    if (tr.kind === 'need') return t.needA[tr.pid];
    return t.a[tr.kind];
  }

  /* ---------- blocs de réponse ---------- */
  function rowButton(n, title, result, fn) {
    return h('li', null, h('button', { type: 'button', class: 'va-row', onclick: fn },
      n ? h('span', { class: 'va-row-n' }, n) : null,
      h('span', { class: 'va-row-title' }, title),
      h('span', { class: 'va-row-result' }, result),
      h('span', { class: 'va-arrow', 'aria-hidden': 'true' }, '→')));
  }
  function tags(list) { return list.map(function (x) { return h('span', { class: 'va-tag' }, x); }); }

  function buildImpact(r) {
    var L = state.lang;
    r.nums = [];
    return h('div', { class: 'va-stats' }, D.stats.map(function (s, i) {
      var num = h('span', { class: 'va-stat-num' }, state.counts[i] + s.suf);
      r.nums.push(num);
      return h('div', { class: 'va-stat' }, num,
        h('span', { class: 'va-stat-label' }, s[L][0]),
        h('span', { class: 'va-stat-source' }, s[L][1]));
    }));
  }

  function buildMap() {
    var L = state.lang, t = T(), NS = 'http://www.w3.org/2000/svg';
    var svg = doc.createElementNS(NS, 'svg'), lines = [], nodes = [], pos = {};
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('viewBox', '0 0 100 100');
    svg.setAttribute('preserveAspectRatio', 'none');
    D.nodes.forEach(function (n) { pos[n.id] = n; });
    function line(a, b, dashed, ids) {
      var ln = doc.createElementNS(NS, 'line');
      ln.setAttribute('x1', a.x); ln.setAttribute('y1', a.y); ln.setAttribute('x2', b.x); ln.setAttribute('y2', b.y);
      ln.setAttribute('vector-effect', 'non-scaling-stroke');
      if (dashed) ln.setAttribute('stroke-dasharray', '4 4');
      svg.appendChild(ln); lines.push({ el: ln, ids: ids });
    }
    D.nodes.forEach(function (n) { line(D.hub, n, false, [n.id]); });
    D.links.forEach(function (l) { line(pos[l[0]], pos[l[1]], true, l); });
    function hover(id) {
      lines.forEach(function (l) { l.el.classList.toggle('is-on', l.ids.indexOf(id) !== -1); });
      nodes.forEach(function (n) { n.el.classList.toggle('is-on', n.id === id); });
    }
    var off = function () { hover(null); };
    var map = h('div', { class: 'va-map', role: 'group', 'aria-label': t.mapAria }, svg,
      h('div', { class: 'va-hub', style: 'left:' + D.hub.x + '%;top:' + D.hub.y + '%' }, h('strong', null, 'Vianney Aka'), h('span', null, t.hubSub)));
    D.nodes.forEach(function (n) {
      var on = function () { hover(n.id); };
      var b = h('button', { type: 'button', class: 'va-node', style: 'left:' + n.x + '%;top:' + n.y + '%', 'aria-label': n[L][0] + ' — ' + n[L][1],
        onclick: function () { askProject(n.target); }, onmouseenter: on, onmouseleave: off, onfocus: on, onblur: off },
        h('span', { class: 'va-node-type' }, n[L][1]), h('span', { class: 'va-node-label' }, n[L][0]));
      nodes.push({ el: b, id: n.id }); map.appendChild(b);
    });
    return map;
  }

  function buildProjects() {
    var L = state.lang;
    return [buildMap(), h('ul', { class: 'va-rows' }, D.projects.map(function (p, i) {
      return rowButton('0' + (i + 1), p[L].title, p[L].result, function () { askProject(p.id); });
    }))];
  }

  function buildProject(P) {
    var L = state.lang, t = T(), p = P[L];
    return h('div', { class: 'va-project' },
      h('dl', null,
        h('dt', null, t.ctx), h('dd', null, p.context),
        h('dt', null, t.role), h('dd', null, p.role),
        h('dt', { class: 'va-dt-low' }, 'Stack'), h('dd', { class: 'va-tags' }, tags(P.stack)),
        h('dt', { class: 'va-dt-low' }, t.result),
        h('dd', { class: 'va-result' }, h('strong', null, p.result),
          P.link ? h('a', { href: 'https://' + P.link, target: '_blank', rel: 'noopener' }, P.link + ' ↗') : null)),
      P.shot ? h('div', { class: 'va-shot' }, h('img', { src: P.shot, alt: p.title, loading: 'lazy' })) : null);
  }

  function buildSkills() {
    return h('div', { class: 'va-cols' }, D.skills[state.lang].map(function (g) {
      return h('div', { class: 'va-colblock' }, h('h3', null, g.title),
        h('ul', null, g.items.map(function (it) { return h('li', null, it); })));
    }));
  }

  function buildPath() {
    return h('ol', { class: 'va-timeline' }, D.timeline[state.lang].map(function (e) {
      return h('li', null, h('span', { class: 'va-tl-date' }, e.date),
        h('div', { class: 'va-tl-body' }, h('span', { class: 'va-tl-role' }, e.role),
          h('span', { class: 'va-tl-org' }, e.org), h('span', { class: 'va-tl-desc' }, e.desc)));
    }));
  }

  function buildEdu() {
    return h('div', { class: 'va-cols va-cols-edu' }, D.edu[state.lang].map(function (c) {
      return h('div', { class: 'va-colblock' }, h('h3', null, c.title), c.items.map(function (i) {
        return h('div', { class: 'va-edu-item' }, h('strong', null, i.a), h('span', null, i.b));
      }));
    }));
  }

  function buildContact() {
    return h('ul', { class: 'va-contacts' }, D.contacts.map(function (k) {
      return h('li', null, h('a', { class: 'va-contact', href: k.href, target: k.target, rel: 'noopener' },
        h('span', { class: 'va-contact-label' }, k.label), h('span', { class: 'va-contact-value' }, k.value),
        h('span', { class: 'va-arrow', 'aria-hidden': 'true' }, '↗')));
    }));
  }

  function buildNeed(tr) {
    var L = state.lang, t = T(), need = D.needs[tr.pid];
    return [h('ul', { class: 'va-rows' }, need.p.map(function (id) {
      var p = projectOf(id);
      return rowButton(null, p[L].title, p[L].result, function () { askProject(id); });
    })), h('div', { class: 'va-related' }, h('span', { class: 'va-related-label' }, t.related),
      tags(need.s.map(function (s) { return D.skills[L][s[0]].items[s[1]]; })))];
  }

  function buildTurn(tr) {
    var t = T(), typing = state.typing && state.typing.key === tr.key, full = intro(tr);
    var r = refs[tr.key] = {};
    r.intro = doc.createTextNode(typing ? full.slice(0, Math.round(full.length * state.typing.p)) : full);
    r.caret = h('span', { class: 'va-caret', 'aria-hidden': 'true' });
    r.caret.hidden = !typing;
    var body = null;
    if (tr.kind === 'impact') body = buildImpact(r);
    else if (tr.kind === 'projects') body = buildProjects();
    else if (tr.kind === 'project') body = buildProject(projectOf(tr.pid));
    else if (tr.kind === 'skills') body = buildSkills();
    else if (tr.kind === 'path') body = buildPath();
    else if (tr.kind === 'edu') body = buildEdu();
    else if (tr.kind === 'contact') body = buildContact();
    else if (tr.kind === 'need') body = buildNeed(tr);
    else if (tr.kind === 'about') body = h('p', { class: 'va-about' }, t.heroSub);
    r.body = h('div', { class: 'va-turn-body' }, body,
      h('div', { class: 'va-chips' }, h('span', { class: 'va-chips-label' }, t.then),
        D.follow[tr.kind].map(function (k) { return chip(t.q[k], function () { askKind(k); }); })));
    r.body.style.opacity = typing ? '0' : '1';
    if (!typing) r.body.classList.add('is-in');
    r.el = h('article', { class: 'va-turn', id: 'turn-' + tr.key, 'data-screen-label': 'Réponse' },
      h('p', { class: 'va-q' }, tr.q),
      h('div', { class: 'va-answer' }, h('span', { class: 'va-verified' }, t.verified),
        h('p', { class: 'va-intro' }, r.intro, r.caret)),
      r.body);
    return r.el;
  }

  /* ---------- conversation ---------- */
  function settle(tr) {                          // fin de frappe : texte complet, corps visible
    var r = refs[tr.key]; if (!r) return;
    r.intro.nodeValue = intro(tr); r.caret.hidden = true; r.body.style.opacity = '1';
    r.body.classList.add('is-in');                // déclenche l'arrivée en cascade des blocs
  }
  function turnByKey(key) { for (var i = 0; i < state.turns.length; i++) if (state.turns[i].key === key) return state.turns[i]; return null; }

  function ask(text, intent) {
    var it = intent || match(text), key = it.kind + (it.pid ? '-' + it.pid : '');
    var tr = { key: key, kind: it.kind, pid: it.pid, q: text };
    cancelAnimationFrame(raf); clearTimeout(typeT);
    if (state.typing) { var prev = turnByKey(state.typing.key); if (prev) settle(prev); }
    if (refs[key] && refs[key].el.parentNode) refs[key].el.parentNode.removeChild(refs[key].el);
    state.turns = state.turns.filter(function (x) { return x.key !== key; }).concat(tr);
    state.typing = { key: key, p: 0 };
    input.value = ''; renderSlash();
    turnsEl.appendChild(buildTurn(tr));
    updateChrome();
    setTimeout(function () {
      var r = refs[key];
      if (r && r.el.isConnected) main.scrollTo({ top: r.el.offsetTop - 20, behavior: reduced() ? 'auto' : 'smooth' });
    }, 30);
    var len = intro(tr).length, d = Math.min(1100, 250 + len * 12), t0 = performance.now();
    var finish = function () {
      if (!state.typing || state.typing.key !== key) return;
      cancelAnimationFrame(raf); clearTimeout(typeT);
      state.typing = null; settle(tr);
      if (it.kind === 'impact') countUp();
    };
    var step = function (now) {
      var p = Math.min(1, (now - t0) / d), r = refs[key];
      if (p < 1) {
        state.typing = { key: key, p: p };
        if (r) { var full = intro(tr); r.intro.nodeValue = full.slice(0, Math.round(full.length * p)); }
        raf = requestAnimationFrame(step);
      } else finish();
    };
    raf = requestAnimationFrame(step);
    /* filet de sécurité : la réponse s'affiche même si les images d'animation sont suspendues */
    clearTimeout(typeT); typeT = setTimeout(finish, d + 300);
  }
  function askKind(kind) { ask(T().q[kind], { kind: kind }); }
  function askProject(pid) { ask(T().q.project + projectOf(pid)[state.lang].title, { kind: 'project', pid: pid }); }
  function askNeed(id) { var t = T(); ask(t.needQ + t.need[id], { kind: 'need', pid: id }); }

  function paintCounts() {
    var r = refs.impact; if (!r || !r.nums) return;
    r.nums.forEach(function (n, i) { n.textContent = state.counts[i] + D.stats[i].suf; });
  }
  function countUp() {
    cancelAnimationFrame(raf2);
    var t0 = performance.now(), d = 1100;
    var step = function (now) {
      var k = Math.min(1, (now - t0) / d), ease = 1 - Math.pow(1 - k, 3);
      state.counts = D.stats.map(function (s) { return Math.round(s.v * ease); });
      paintCounts();
      if (k < 1) raf2 = requestAnimationFrame(step);
    };
    raf2 = requestAnimationFrame(step);
  }

  function stopTour() { tourT.forEach(clearTimeout); tourT = []; }
  function tour() {
    stopTour(); askKind('impact');
    tourT = [setTimeout(function () { askKind('projects'); }, 3200), setTimeout(function () { askKind('contact'); }, 6400)];
  }
  function reset() {
    stopTour(); cancelAnimationFrame(raf); cancelAnimationFrame(raf2); clearTimeout(typeT);
    state.turns = []; state.typing = null; state.counts = D.stats.map(function (s) { return s.v; });
    refs = {}; turnsEl.textContent = '';
    updateChrome(); main.scrollTo({ top: 0 });
  }
  function showToast(msg) {
    toastEl.textContent = msg; toastEl.hidden = false;
    clearTimeout(toastT); toastT = setTimeout(function () { toastEl.hidden = true; }, 1800);
  }

  /* ---------- commandes « / » ---------- */
  function slashList() {
    var t = T(), q = norm(input.value.trim());
    var all = SLASH.map(function (c) { return { cmd: c[0], label: t.q[c[1]], run: function () { askKind(c[1]); } }; });
    all.push({ cmd: '/visite', label: t.tour, run: tour },
      { cmd: '/langue', label: t.aLang, run: function () { setLang(state.lang === 'fr' ? 'en' : 'fr'); } },
      { cmd: '/email', label: t.aCopy, run: function () {
        try { navigator.clipboard.writeText(D.email).catch(function () {}); } catch (e) {}
        showToast(t.copied);
      } },
      { cmd: '/reset', label: t.newSession, run: reset });
    return all.filter(function (k) { return k.cmd.indexOf(q) === 0; });
  }
  function paintSlashActive() {
    [].forEach.call(slashEl.children, function (li, i) { li.setAttribute('aria-selected', String(i === state.slashIdx)); });
  }
  function renderSlash() {
    var open = input.value.charAt(0) === '/';
    slashEl.hidden = !open;
    if (!open) { slashEl.textContent = ''; return; }
    fill(slashEl, slashList().map(function (c, i) {
      return h('li', { role: 'option', 'aria-selected': String(i === state.slashIdx),
        onclick: function () { runSlash(c); }, onmouseenter: function () { state.slashIdx = i; paintSlashActive(); } },
        h('span', { class: 'va-slash-cmd' }, c.cmd), h('span', { class: 'va-slash-label' }, c.label));
    }));
  }
  function runSlash(c) {
    if (!c) return;
    input.value = ''; state.slashIdx = 0; renderSlash();
    c.run();
  }

  /* ---------- voix (si le navigateur la propose) ---------- */
  function paintMic() {
    var t = T();
    micBtn.textContent = state.listening ? t.micOn : t.mic;
    micBtn.setAttribute('aria-pressed', String(state.listening));
    micBtn.setAttribute('aria-label', t.voice);
  }
  function voice() {
    if (!SR) return;
    if (rec) { try { rec.stop(); } catch (e) {} rec = null; state.listening = false; paintMic(); return; }
    var r = new SR(); rec = r;
    r.lang = state.lang === 'fr' ? 'fr-FR' : 'en-US'; r.interimResults = false;
    r.onresult = function (e) { var v = e.results[0][0].transcript; if (v) ask(v); };
    r.onend = r.onerror = function () { rec = null; state.listening = false; paintMic(); };
    state.listening = true; paintMic();
    try { r.start(); } catch (e) { rec = null; state.listening = false; paintMic(); }
  }

  /* ---------- rendu des parties fixes ---------- */
  function updateChrome() {
    var n = state.turns.length;
    resetBtn.hidden = !n;
    suggestEl.hidden = !!n;
    hero.style.minHeight = n ? '0px' : '';
  }
  function renderStatic() {
    var t = T();
    doc.documentElement.lang = state.lang;
    langBtns.forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-lang') === state.lang)); });
    $('va-status').textContent = t.status;
    resetBtn.textContent = t.newSession;
    $('va-kicker').textContent = t.heroKicker;
    $('va-value').textContent = t.heroValue;
    $('va-lead').textContent = t.lead;
    $('va-cta-projects').textContent = t.ctaProjects;
    $('va-cta-contact').textContent = t.ctaContact;
    $('va-cta-tour').textContent = '▸ ' + t.tour;
    fill($('va-needs'), [h('span', { class: 'va-chips-label' }, t.needLabel),
      Object.keys(D.needs).map(function (id) { return chip(t.need[id], function () { askNeed(id); }); })]);
    $('va-portrait-caption').textContent = t.portraitCaption;
    fill(suggestEl, KINDS.map(function (k) { return chip(t.q[k], function () { askKind(k); }); }));
    slashEl.setAttribute('aria-label', t.cmds);
    input.placeholder = t.ph; input.setAttribute('aria-label', t.ph);
    $('va-send').setAttribute('aria-label', t.send);
    $('va-disclaimer').textContent = t.disclaimer;
    paintMic();
  }
  function renderTurns() {
    refs = {}; turnsEl.textContent = '';
    state.turns.forEach(function (tr) { turnsEl.appendChild(buildTurn(tr)); });
  }
  function setLang(l) {
    try { localStorage.setItem('va-lang', l); } catch (e) {}
    state.lang = l;
    renderStatic(); renderTurns(); renderSlash();
  }

  /* ---------- événements ---------- */
  langBtns.forEach(function (b) { b.addEventListener('click', function () { setLang(b.getAttribute('data-lang')); }); });
  resetBtn.addEventListener('click', reset);
  $('va-cta-projects').addEventListener('click', function () { askKind('projects'); });
  $('va-cta-contact').addEventListener('click', function () { askKind('contact'); });
  $('va-cta-tour').addEventListener('click', tour);
  micBtn.addEventListener('click', voice);

  input.addEventListener('input', function () { state.slashIdx = 0; renderSlash(); });
  input.addEventListener('keydown', function (e) {
    if (input.value.charAt(0) !== '/') return;
    var n = slashList().length;
    if (e.key === 'ArrowDown') { e.preventDefault(); state.slashIdx = Math.min(n - 1, state.slashIdx + 1); paintSlashActive(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); state.slashIdx = Math.max(0, state.slashIdx - 1); paintSlashActive(); }
    else if (e.key === 'Escape') { e.preventDefault(); input.value = ''; state.slashIdx = 0; renderSlash(); }
  });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var v = input.value.trim();
    if (!v) return;
    if (v.charAt(0) === '/') { var l = slashList(); runSlash(l[state.slashIdx] || l[0]); return; }
    stopTour(); ask(v);
  });
  window.addEventListener('keydown', function (e) {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); input.focus(); input.select(); }
  });

  /* ombre sous l'en-tête dès que la conversation défile */
  main.addEventListener('scroll', function () { root.setAttribute('data-scrolled', String(main.scrollTop > 8)); }, { passive: true });

  /* « large » = conteneur ≥ 760 px : statut, ⌘K et carte d'architecture */
  function setWide(w) { root.setAttribute('data-wide', String(w >= 760)); }
  setWide(root.clientWidth || window.innerWidth);
  if (window.ResizeObserver) new ResizeObserver(function (e) { setWide(e[0].contentRect.width); }).observe(root);
  else window.addEventListener('resize', function () { setWide(root.clientWidth); });

  /* ---------- démarrage ---------- */
  if (D.portrait) {
    $('va-portrait-img').src = D.portrait;
    $('va-portrait').hidden = false;
  }
  micBtn.hidden = !SR;
  renderStatic();
  updateChrome();
})();
