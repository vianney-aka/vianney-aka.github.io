/* ============================================================
   VIANNEY AKA — content-data.js
   Modèle de données + store (localStorage) + auth + messages.
   Source de vérité partagée entre le site public et l'admin.
   ============================================================ */
(function (global) {
  'use strict';

  const KEY_CONTENT  = 'va_content_v1';
  const KEY_MESSAGES = 'va_messages_v1';
  const KEY_HASH     = 'va_admin_hash';
  const KEY_SESSION  = 'va_admin_ok';

  /* ---------- Defaults (issus du CV) ---------- */
  const DEFAULT_CONTENT = {
    hero: {
      statusFr: "Disponible pour de nouveaux projets",
      statusEn: "Available for new projects",
      subFr: "Développeur <b>full-stack</b>, responsable <b>IT &amp; digitalisation</b> et expert <b>Moodle / LMS</b>. Je conçois des plateformes e-learning et des applications web &amp; mobiles (Next.js, Django, React Native) à <b>fort impact</b>.",
      subEn: "<b>Full-stack</b> developer · <b>IT &amp; Digitalisation</b> lead · <b>Moodle / LMS</b> expert. I build e-learning platforms and web &amp; mobile apps (Next.js, Django, React Native) with <b>real impact</b>."
    },
    about: {
      leadFr: "Je conçois des <em>plateformes e-learning</em> et des applications qui forment, connectent et <em>créent de l'impact</em>.",
      leadEn: "I build <em>e-learning platforms</em> and applications that train, connect and <em>create impact</em>.",
      p1Fr: "Développeur Full-Stack et Responsable IT & Digitalisation, avec plus de 5 ans d'expérience dans la conception de plateformes e-learning (Moodle/LMS), la gestion de projets numériques et le développement d'applications web et mobiles (Next.js, Django/DRF, Laravel, React Native, TypeScript).",
      p1En: "Full-Stack developer and IT & Digitalisation lead, with over 5 years of experience designing e-learning platforms (Moodle/LMS), managing digital projects and building web and mobile applications (Next.js, Django/DRF, Laravel, React Native, TypeScript).",
      p2Fr: "Reconnu pour la structuration de systèmes robustes, l'administration de serveurs Linux et l'automatisation des processus, j'ai piloté des projets à fort impact social (GGGI/KOICA, TechnoServe, TotalEnergies Fondation) et formé plus de 300 jeunes aux métiers du numérique. Basé à Abidjan, Côte d'Ivoire.",
      p2En: "Recognised for building robust systems, administering Linux servers and automating processes, I have led high-impact social projects (GGGI/KOICA, TechnoServe, TotalEnergies Foundation) and trained over 300 young people in digital skills. Based in Abidjan, Côte d'Ivoire.",
      stats: [
        { num: 5,   suf: "+", lblFr: "Années d'expérience",        lblEn: "Years of experience" },
        { num: 300, suf: "+", lblFr: "Jeunes formés au numérique", lblEn: "Youth trained in digital" },
        { num: 200, suf: "+", lblFr: "Apprenants actifs (LMS)",    lblEn: "Active LMS learners" },
        { num: 95,  suf: "%", lblFr: "Taux de satisfaction",       lblEn: "Satisfaction rate" }
      ]
    },
    skills: [
      { ix: "/01", titleFr: "Développement web & mobile", titleEn: "Web & Mobile Dev",
        descFr: "Applications full-stack, du back-end aux interfaces.", descEn: "Full-stack apps, from back-end to interfaces.",
        chips: ["Next.js / React", "Django / DRF", "PHP / Laravel", "React Native", "TypeScript", "Prisma", "WordPress", "HTML / CSS", "Bootstrap"] },
      { ix: "/02", titleFr: "E-learning & LMS", titleEn: "E-learning & LMS",
        descFr: "Plateformes de formation à grande échelle.", descEn: "Training platforms at scale.",
        chips: ["Moodle (Expert)", "Thème Boost", "H5P", "SCORM", "TalentLMS", "Rise 360"] },
      { ix: "/03", titleFr: "Systèmes & DevOps", titleEn: "Systems & DevOps",
        descFr: "Bases de données, serveurs et déploiement.", descEn: "Databases, servers and deployment.",
        chips: ["PostgreSQL", "MySQL / MariaDB", "Redis", "Linux (VPS)", "Nginx", "PHP-FPM", "Git / GitHub", "Nextcloud"] },
      { ix: "/04", titleFr: "Gestion de projet", titleEn: "Project Management",
        descFr: "Pilotage, formation et qualité.", descEn: "Leadership, training and quality.",
        chips: ["Méthodes Agiles", "Jira / Trello", "Kanban", "Cahiers des charges", "Rédaction de SOPs", "Formation d'équipes"] }
    ],
    projects: [
      { id: "proj5", tagFr: "Site · ONG", tagEn: "Website · NGO",
        periodFr: "01 — Impact'Lab Green Digital Center", periodEn: "01 — Impact'Lab Green Digital Center",
        titleFr: "Impact'Lab GDC", titleEn: "Impact'Lab GDC",
        descFr: "Site institutionnel d'Impact'Lab : formation, insertion et incubation des jeunes et des femmes de Côte d'Ivoire. Programmes, opportunités d'emploi et agenda des événements, actualités d'impact et dons en ligne.",
        descEn: "Impact'Lab's institutional website: training, job placement and incubation for young people and women in Côte d'Ivoire. Programs, job openings and event agenda, impact news and online donations.",
        tags: ["Site institutionnel", "Offres d'emploi", "Agenda", "Dons en ligne"], img: "assets/images/projects/impactlab.webp",
        links: [{ labelFr: "Voir le site ↗", labelEn: "Visit site ↗", url: "https://www.impactlab-cilis.org/" }] },
      { id: "proj1", tagFr: "Mobile · Startup", tagEn: "Mobile · Startup",
        periodFr: "02 — 2025 · Co-fondateur & CTO", periodEn: "02 — 2025 · Co-founder & CTO",
        titleFr: "Nounou Minute CI", titleEn: "Nounou Minute CI",
        descFr: "Marketplace mobile de garde d'enfants. MVP livré en 3 mois : architecture full-stack React Native + backend Next.js avec 4 rôles utilisateurs, géolocalisation et calcul d'itinéraire en temps réel (Google Routes API v2, proxy backend sécurisé), paiements Mobile Money, messagerie temps réel avec notifications push et système d'avis. Documentation REST de l'API (45 pages), publiée sur le Play Store et l'App Store.",
        descEn: "Mobile childcare marketplace. MVP shipped in 3 months: full-stack React Native + Next.js backend with 4 user roles, real-time geolocation and routing (Google Routes API v2, secure backend proxy), Mobile Money payments, real-time messaging with push notifications and a review system. 45-page REST API documentation, released on Play Store & App Store.",
        tags: ["React Native", "Next.js", "Google Routes API", "Mobile Money", "Temps réel"],
        img: "assets/images/projects/nounouminute.webp",
        links: [{ labelFr: "Landing page ↗", labelEn: "Landing page ↗", url: "https://nounouminute.pro" }] },
      { id: "proj2", tagFr: "LMS · E-learning", tagEn: "LMS · E-learning",
        periodFr: "03 — 2023 · Impact'Lab Green Digital", periodEn: "03 — 2023 · Impact'Lab Green Digital",
        titleFr: "Impact'Lab Academy", titleEn: "Impact'Lab Academy",
        descFr: "Plateforme e-learning Moodle gérant plus de 200 utilisateurs actifs (95 % de satisfaction) : architecture de 6 branches de catégories, 7 rôles personnalisés, plugins (customcert, configurable_reports) et thème enfant Boost. Digitalisation des modules Green Practices/Green Business, migration de contenus SCORM Genially vers 65 quiz H5P. Coordination des programmes Génie (GGGI / KOICA / Primature) et Youth Mobile (120 jeunes formés au NoCode).",
        descEn: "Moodle e-learning platform serving 200+ active users (95% satisfaction): a 6-branch category structure, 7 custom roles, plugins (customcert, configurable_reports) and a Boost child theme. Digitalised the Green Practices/Green Business modules, migrated Genially SCORM content to 65 H5P quizzes. Coordinated the Génie (GGGI / KOICA / Primature) and Youth Mobile (120 youth trained in NoCode) programs.",
        tags: ["Moodle", "H5P", "SCORM", "Thème Boost", "Nextcloud"],
        img: "assets/images/projects/academy.webp",
        links: [{ labelFr: "Voir la plateforme ↗", labelEn: "View platform ↗", url: "https://academy.impactlab-cilis.org" }] },
      { id: "proj6", tagFr: "Plateforme · Incubation", tagEn: "Platform · Incubation",
        periodFr: "04 — Impact'Lab Green Digital Center", periodEn: "04 — Impact'Lab Green Digital Center",
        titleFr: "Incubation GDC", titleEn: "GDC Incubation",
        descFr: "Plateforme d'incubation virtuelle pour les entrepreneurs verts : candidature en ligne guidée, trois parcours (IGBS pré-incubation, SAGEO pour les PME, Impact Scale), diagnostic SAGEO SCOPE noté AAA–D sur 61 critères, suivi d'accompagnement et data room pour la levée de fonds.",
        descEn: "Virtual incubation platform for green entrepreneurs: guided online application, three tracks (IGBS pre-incubation, SAGEO for SMEs, Impact Scale), SAGEO SCOPE diagnostic rated AAA–D on 61 criteria, coaching follow-up and a data room for fundraising.",
        tags: ["Candidature en ligne", "Diagnostic noté", "Espace membre", "Data room"], img: "assets/images/projects/incubation.webp",
        links: [{ labelFr: "Voir la plateforme ↗", labelEn: "View platform ↗", url: "https://incubation.impactlab-cilis.org/" }] },
      { id: "proj7", tagFr: "Plateforme · Associations", tagEn: "Platform · Nonprofits",
        periodFr: "05 — ASSO-PRO · Impact'Lab", periodEn: "05 — ASSO-PRO · Impact'Lab",
        titleFr: "ASSO-PRO", titleEn: "ASSO-PRO",
        descFr: "Premier incubateur des associations en Afrique : diagnostic de maturité organisationnelle en ligne (15 minutes) avec rapport et feuille de route téléchargeables, formations, incubation, espace membre et réseau de coachs et mentors.",
        descEn: "Africa's first incubator for nonprofits: online organizational maturity diagnostic (15 minutes) with downloadable report and roadmap, training, incubation, member area and a network of coaches and mentors.",
        tags: ["Diagnostic en ligne", "Rapport PDF", "Espace membre", "Paiement"], img: "assets/images/projects/assopro.webp",
        links: [{ labelFr: "Voir la plateforme ↗", labelEn: "View platform ↗", url: "https://assopro.impactlab-cilis.org/" }] },
      { id: "proj8", tagFr: "Site · Coworking", tagEn: "Website · Coworking",
        periodFr: "06 — Villa HOH · SONOPI Group", periodEn: "06 — Villa HOH · SONOPI Group",
        titleFr: "Villa HOH", titleEn: "Villa HOH",
        descFr: "Site bilingue de Villa HOH, espace de coworking, de formation et d'incubation à Abidjan dédié à l'impact social : présentation des offres et des espaces, catalogue de formations et espace de connexion.",
        descEn: "Bilingual website for Villa HOH, a coworking, training and incubation space in Abidjan focused on social impact: offers and spaces, training catalog and member login.",
        tags: ["Site bilingue", "Coworking", "Formations", "Espace membre"], img: "assets/images/projects/villahoh.webp",
        links: [{ labelFr: "Voir le site ↗", labelEn: "Visit site ↗", url: "https://villahoh.com/" }] },
      { id: "proj9", tagFr: "Site · Conseil", tagEn: "Website · Consulting",
        periodFr: "07 — Kiyali Consulting Group", periodEn: "07 — Kiyali Consulting Group",
        titleFr: "Kiyali Consulting Group", titleEn: "Kiyali Consulting Group",
        descFr: "Site bilingue d'un cabinet de conseil et de formation : offres présentées en carrousel, orientation du visiteur selon son besoin, présentation de la salle de formation, blog et prise de rendez-vous en ligne.",
        descEn: "Bilingual website for a consulting and training firm: offers in a carousel, visitor guidance by need, training-room showcase, blog and online appointment booking.",
        tags: ["Site bilingue", "Prise de rendez-vous", "Blog", "Carrousel"], img: "assets/images/projects/kiyali.webp",
        links: [{ labelFr: "Voir le site ↗", labelEn: "Visit site ↗", url: "https://kiyali-consulting-group.com/" }] },
      { id: "proj10", tagFr: "Site · Cabinet", tagEn: "Website · Firm",
        periodFr: "08 — 2025 · Freelance · Cabinet GECED", periodEn: "08 — 2025 · Freelance · GECED firm",
        titleFr: "GECED", titleEn: "GECED",
        descFr: "Site bilingue du cabinet GECED, expert en genre, environnement et développement durable : préparation au label GECE, audit et conseil, film institutionnel, chiffres d'impact (programme de la Banque mondiale), actualités et événements. Back-office sur un CMS bilingue développé sur mesure (remplacement de Payload CMS) : modèles Prisma, contrôle d'accès par rôles et revalidation ISR.",
        descEn: "Bilingual website for GECED, a firm specialised in gender, environment and sustainable development: GECE label preparation, audit and advisory, institutional film, impact figures (World Bank program), news and events. Back-office built on a custom bilingual CMS (replacing Payload CMS): Prisma models, role-based access control and ISR revalidation.",
        tags: ["Next.js", "Prisma", "CMS bilingue", "ISR"], img: "assets/images/projects/geced.webp",
        links: [{ labelFr: "Voir le site ↗", labelEn: "Visit site ↗", url: "https://geced.org/" }] },
      { id: "proj11", tagFr: "Architecture · Fintech / ESG", tagEn: "Architecture · Fintech / ESG",
        periodFr: "09 — 2025 · Impact'Lab Green Digital", periodEn: "09 — 2025 · Impact'Lab Green Digital",
        titleFr: "SAGEO SCOPE — Moteur de scoring", titleEn: "SAGEO SCOPE — Scoring Engine",
        descFr: "Spécification fonctionnelle d'un moteur de scoring d'incubation : 7 domaines, niveaux de structuration (GERME→ARBRE), notation financière (AAA→D), 14 ratios financiers (formules SYSCOHADA) et logique d'empreinte carbone ESG. Recommandation d'un socle unifié Next.js + Django REST Framework + PostgreSQL pour les procédures de pré-incubation et d'incubation PME.",
        descEn: "Functional specification of an incubation scoring engine: 7 domains, structuring levels (GERME→ARBRE), financial rating (AAA→D), 14 financial ratios (SYSCOHADA formulas) and ESG carbon-footprint logic. Recommended a unified Next.js + Django REST Framework + PostgreSQL stack for pre-incubation and SME incubation workflows.",
        tags: ["Next.js", "Django REST", "PostgreSQL", "SYSCOHADA", "ESG"],
        links: [] },
      { id: "proj3", tagFr: "LMS sur mesure", tagEn: "Custom LMS",
        periodFr: "10 — 2024 · Prosper Cashew / TechnoServe", periodEn: "10 — 2024 · Prosper Cashew / TechnoServe",
        titleFr: "LMS Prosper Cashew", titleEn: "Prosper Cashew LMS",
        descFr: "Plateforme LMS sur mesure intégrant vidéos, animations et quiz interactifs. Formation de 15 collaborateurs à la gestion de la plateforme et amélioration de 40 % du taux d'engagement des apprenants.",
        descEn: "Custom LMS platform with videos, animations and interactive quizzes. Trained 15 staff to manage the platform and improved learner engagement by 40%.",
        tags: ["LMS", "Conception pédagogique", "UX", "Rise 360"],
        links: [{ labelFr: "Étude de cas ↗", labelEn: "Case study ↗", url: "#" }] },
      { id: "proj4", tagFr: "Hackathon · IoT", tagEn: "Hackathon · IoT",
        periodFr: "11 — 2022 · Orange Digital Center", periodEn: "11 — 2022 · Orange Digital Center",
        titleFr: "Drone Patrouilleur", titleEn: "Patrol Drone",
        descFr: "Finaliste du Hackathon 5G d'Orange Côte d'Ivoire : application web de gestion des alertes citoyennes et prototype de drone (Raspberry Pi 4, Linux, caméra avec détection de mouvement et reconnaissance d'objet) piloté à distance.",
        descEn: "Finalist of Orange Côte d'Ivoire's 5G Hackathon: a web app for managing citizen alerts and a drone prototype (Raspberry Pi 4, Linux, camera with motion detection and object recognition) controlled remotely.",
        tags: ["Python", "Raspberry Pi", "Linux", "Vision par ordinateur"],
        links: [{ labelFr: "En savoir plus ↗", labelEn: "Learn more ↗", url: "#" }] }
    ],
    experience: [
      { dateFr: "Sept. 2025 — aujourd'hui", dateEn: "Sep 2025 — Present", titleFr: "Co-fondateur & Directeur Technique (CTO)", titleEn: "Co-founder & CTO", org: "Nounou Minute CI",
        descFr: "Direction technique d'une startup mobile : architecture full-stack React Native + backend Next.js, MVP livré en 3 mois, géolocalisation temps réel (Google Routes API), paiements Mobile Money et publication sur le Play Store et l'App Store.",
        descEn: "Technical leadership of a mobile startup: full-stack React Native + Next.js backend, MVP shipped in 3 months, real-time geolocation (Google Routes API), Mobile Money payments and release on Play Store & App Store." },
      { dateFr: "Août 2023 — aujourd'hui", dateEn: "Aug 2023 — Present", titleFr: "Responsable IT & Digitalisation", titleEn: "IT & Digitalisation Lead", org: "Impact'Lab Green Digital",
        descFr: "Plateforme e-learning Moodle (200+ utilisateurs, 95 % de satisfaction), infrastructure interne (Nextcloud, pools PHP-FPM, Redis, OAuth2 Google Drive), coordination des programmes Génie (GGGI/KOICA), Youth Mobile (120 jeunes) et TEWA (30 femmes), refonte du site institutionnel.",
        descEn: "Moodle e-learning platform (200+ users, 95% satisfaction), internal infrastructure (Nextcloud, dedicated PHP-FPM pools, Redis, Google Drive OAuth2), coordination of the Génie (GGGI/KOICA), Youth Mobile (120 youth) and TEWA (30 women) programs, institutional website redesign." },
      { dateFr: "Sept. 2024 — juin 2025", dateEn: "Sep 2024 — Jun 2025", titleFr: "Consultant en Digitalisation", titleEn: "Digitalization Consultant", org: "Prosper Cashew / TechnoServe",
        descFr: "Conception d'une plateforme LMS sur mesure, formation de l'équipe et amélioration de 40 % de l'engagement des apprenants.",
        descEn: "Built a custom LMS platform, trained the team and improved learner engagement by 40%." },
      { dateFr: "Nov. 2021 — août 2023", dateEn: "Nov 2021 — Aug 2023", titleFr: "Développeur Web & Formateur", titleEn: "Web Developer & Trainer", org: "Villa HOH — Univers de l'Intelligence Collective",
        descFr: "Sites web sous Laravel & WordPress, et formation de plusieurs cohortes de jeunes (jusqu'à 120) à la conception web (projet Projeunes / IRC).",
        descEn: "Laravel & WordPress websites, and training of several youth cohorts (up to 120) in web design (Projeunes / IRC program)." },
      { dateFr: "Juin 2020 — 2021", dateEn: "Jun 2020 — 2021", titleFr: "Développeur Web (Stage)", titleEn: "Web Developer (Internship)", org: "Villa HOH — Univers de l'Intelligence Collective",
        descFr: "Développement du site de l'entreprise (HTML/CSS/JS/PHP), gestion de bases MySQL et première plateforme e-learning Moodle.",
        descEn: "Built the company website (HTML/CSS/JS/PHP), MySQL database management and a first Moodle e-learning platform." }
    ],
    certs: [
      { badge: "BTS", titleFr: "BTS Informatique — Développeur d'Application", titleEn: "Software Developer Diploma (BTS)", issuer: "PIGIER Côte d'Ivoire · 2019" },
      { badge: "LIC", titleFr: "Licence — Réseaux Télécom & Génie Logiciel", titleEn: "Bachelor — Telecom Networks & Software Eng.", issuer: "IFSM Cocody" },
      { badge: "LMS", titleFr: "Moodle Expert — H5P / SCORM", titleEn: "Moodle Expert — H5P / SCORM", issuer: "Administration LMS" },
      { badge: "5G",  titleFr: "Finaliste Hackathon 5G", titleEn: "5G Hackathon Finalist", issuer: "Orange Digital Center · 2022" },
      { badge: "VIA", titleFr: "Formateur — Programme VIA", titleEn: "Trainer — VIA Program", issuer: "TotalEnergies Fondation · 2023 & 2024" },
      { badge: "MS",  titleFr: "Microsoft Excel 2016", titleEn: "Microsoft Excel 2016", issuer: "Certificat" }
    ],
    services: [
      { icon: "code", titleFr: "Développement web & mobile", titleEn: "Web & Mobile Development",
        descFr: "Sites et applications sur mesure avec Next.js, Django/DRF, Laravel et React Native — du prototype à la mise en production.",
        descEn: "Custom websites and apps with Next.js, Django/DRF, Laravel and React Native — from prototype to production." },
      { icon: "lms", titleFr: "Plateformes E-learning / LMS", titleEn: "E-learning / LMS Platforms",
        descFr: "Conception, déploiement et administration de plateformes Moodle & LMS sur mesure, avec contenus interactifs (H5P, SCORM).",
        descEn: "Design, deployment and administration of custom Moodle & LMS platforms, with interactive content (H5P, SCORM)." },
      { icon: "consult", titleFr: "Conseil & Formation", titleEn: "Consulting & Training",
        descFr: "Gestion de projet digital, accompagnement d'équipes et formation aux métiers du numérique (+300 jeunes formés).",
        descEn: "Digital project management, team support and training in digital skills (300+ youth trained)." }
    ],
    contact: {
      email: "aka.vianney@ik.me",
      phone: "+2250789814308",
      phoneDisplay: "+225 07 89 81 43 08",
      linkedin: "https://www.linkedin.com/in/akavianney/",
      linkedinDisplay: "in/akavianney",
      github: "https://github.com/vianney-aka",
      githubDisplay: "vianney-aka"
    }
  };

  const clone = (o) => JSON.parse(JSON.stringify(o));
  function read(key, fallback) {
    try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; }
    catch (e) { return fallback; }
  }
  function write(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); return true; }
    catch (e) { return false; }
  }

  /* ---------- Content ---------- */
  function get() {
    const stored = read(KEY_CONTENT, null);
    if (!stored) return clone(DEFAULT_CONTENT);
    // merge so new top-level keys appear even on old saves
    const base = clone(DEFAULT_CONTENT);
    Object.keys(stored).forEach(k => { base[k] = stored[k]; });
    return base;
  }
  function save(content) { return write(KEY_CONTENT, content); }
  function reset() { try { localStorage.removeItem(KEY_CONTENT); } catch (e) {} }

  /* ---------- Messages ---------- */
  function getMessages() { return read(KEY_MESSAGES, []); }
  function addMessage(msg) {
    const list = getMessages();
    list.unshift({
      id: 'm_' + Date.now() + '_' + Math.random().toString(36).slice(2, 7),
      name: msg.name || '', email: msg.email || '', message: msg.message || '',
      lang: msg.lang || 'fr', date: new Date().toISOString(), read: false
    });
    write(KEY_MESSAGES, list);
  }
  function deleteMessage(id) { write(KEY_MESSAGES, getMessages().filter(m => m.id !== id)); }
  function setRead(id, val) {
    const list = getMessages(); const m = list.find(x => x.id === id);
    if (m) { m.read = val !== false; write(KEY_MESSAGES, list); }
  }
  function markAllRead() { const l = getMessages(); l.forEach(m => m.read = true); write(KEY_MESSAGES, l); }
  function unreadCount() { return getMessages().filter(m => !m.read).length; }

  /* ---------- Auth (côté navigateur — prototype) ---------- */
  async function sha256(str) {
    const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(str));
    return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
  }
  const Auth = {
    isSetup() { return !!localStorage.getItem(KEY_HASH); },
    async setPassword(pw) { localStorage.setItem(KEY_HASH, await sha256(pw)); },
    async check(pw) { return (await sha256(pw)) === localStorage.getItem(KEY_HASH); },
    login() { try { sessionStorage.setItem(KEY_SESSION, '1'); } catch (e) {} },
    logout() { try { sessionStorage.removeItem(KEY_SESSION); } catch (e) {} },
    isLoggedIn() { try { return sessionStorage.getItem(KEY_SESSION) === '1'; } catch (e) { return false; } }
  };

  global.VAContent = {
    DEFAULT_CONTENT, get, save, reset,
    getMessages, addMessage, deleteMessage, setRead, markAllRead, unreadCount,
    Auth
  };
})(window);
