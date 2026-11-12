/* ============================================================
   VIANNEY AKA — portfolio-data.js
   Contenu vérifié du portfolio v4 (interface « assistant »).
   Tout ce que la page affiche vient d'ici : aucune génération libre.
   ============================================================ */
(function (global) {
  'use strict';

  global.VA_DATA = {
    email: 'aka.vianney@ik.me',

    /* Images optionnelles : laisser '' tant que le fichier n'existe pas.
       Portrait au format 4:5, captures de projet au format 16:10.
       Ex. portrait: 'assets/images/portrait.jpg'                         */
    portrait: '',

    copy: {
      fr: {
        status: 'Disponible pour de nouveaux projets',
        portraitCaption: 'Vianney Aka · Abidjan',
        heroKicker: 'Chargé IT · Responsable Informatique & Digitalisation',
        heroValue: 'Je fais fonctionner des systèmes numériques fiables, utilisés par des centaines de personnes.',
        heroSub: "Plus de 5 ans d'administration de plateformes (Moodle, TalentLMS, H5P, SCORM), de gestion des comptes et accès, de développement full stack et de formation. Co-fondateur & CTO de Nounou Minute CI.",
        lead: 'Ce portfolio se consulte comme un assistant : posez une question, la page compose la réponse à partir de faits vérifiés.',
        ctaProjects: 'Voir mes projets', ctaContact: 'Me contacter',
        tour: 'Visite guidée', needLabel: 'Votre besoin :',
        mapAria: "Carte d'architecture des plateformes", hubSub: 'Admin · Dev · Coordination',
        ctx: 'Contexte', role: 'Rôle', result: 'Résultat',
        related: 'Compétences associées', cmds: 'Commandes',
        ph: 'Posez une question, ou tapez / pour les commandes',
        send: 'Envoyer', voice: 'Dicter une question', mic: 'voix', micOn: 'écoute…',
        verified: 'Réponse composée à partir de données vérifiées', then: 'Ensuite :', newSession: 'Nouvelle session',
        disclaimer: 'Aucune génération libre : chaque réponse est assemblée à partir du contenu vérifié de ce portfolio.',
        copied: 'Email copié', aLang: 'Switch to English', aCopy: "Copier l'email",
        q: { impact: 'Quel est ton impact ?', projects: 'Montre-moi tes projets', skills: 'Quelles sont tes compétences ?', path: 'Quel est ton parcours ?', edu: 'Formation et distinctions ?', contact: 'Comment te contacter ?', about: 'Qui es-tu ?', project: 'Parle-moi de ' },
        a: { impact: 'Quatre chiffres vérifiés, issus des plateformes et des formations.', projects: 'Six projets reliés dans un même écosystème. Choisissez-en un pour le détail.', skills: 'Quatre domaines de compétences.', path: 'Le parcours professionnel.', edu: 'Formation, distinctions et langues.', contact: 'Poste IT, mission de consultance ou projet de plateforme : écrivez-moi.', about: 'Chargé IT, Responsable Informatique & Digitalisation, basé à Abidjan.', unknown: 'Je n’ai pas d’information vérifiée sur ce point. Voici ce que je peux montrer.' },
        needQ: 'J’ai besoin de : ',
        need: { lms: 'un LMS', mobile: 'une app mobile', web: 'une plateforme web', formation: 'une formation' },
        needA: { lms: 'Pour une plateforme de formation : trois LMS déjà déployés.', mobile: 'Pour une application mobile : Nounou Minute CI, publiée sur Google Play et App Store.', web: 'Pour une plateforme web : les plateformes Incubation et VIA.', formation: 'Pour former : 300+ jeunes formés aux métiers du numérique, et deux modules conçus pour le projet Génie.' }
      },
      en: {
        status: 'Available for new projects',
        portraitCaption: 'Vianney Aka · Abidjan',
        heroKicker: 'IT Officer · Head of IT & Digital',
        heroValue: 'I keep reliable digital systems running, used by hundreds of people.',
        heroSub: '5+ years of platform administration (Moodle, TalentLMS, H5P, SCORM), account and access management, full stack development and training. Co-founder & CTO of Nounou Minute CI.',
        lead: 'This portfolio works like an assistant: ask a question and the page composes the answer from verified facts.',
        ctaProjects: 'See my projects', ctaContact: 'Contact me',
        tour: 'Guided tour', needLabel: 'Your need:',
        mapAria: 'Platform architecture map', hubSub: 'Admin · Dev · Coordination',
        ctx: 'Context', role: 'Role', result: 'Outcome',
        related: 'Related skills', cmds: 'Commands',
        ph: 'Ask a question, or type / for commands',
        send: 'Send', voice: 'Dictate a question', mic: 'voice', micOn: 'listening…',
        verified: 'Answer composed from verified data', then: 'Next:', newSession: 'New session',
        disclaimer: 'No free generation: every answer is assembled from the verified content of this portfolio.',
        copied: 'Email copied', aLang: 'Passer en français', aCopy: 'Copy email',
        q: { impact: 'What is your impact?', projects: 'Show me your projects', skills: 'What are your skills?', path: 'What is your experience?', edu: 'Education and awards?', contact: 'How can I contact you?', about: 'Who are you?', project: 'Tell me about ' },
        a: { impact: 'Four verified figures, from the platforms and training programmes.', projects: 'Six projects connected in one ecosystem. Pick one for details.', skills: 'Four skill domains.', path: 'Professional experience.', edu: 'Education, awards and languages.', contact: 'IT role, consulting assignment or platform project: write to me.', about: 'IT Officer, Head of IT & Digital, based in Abidjan.', unknown: 'I have no verified information on that. Here is what I can show.' },
        needQ: 'I need: ',
        need: { lms: 'an LMS', mobile: 'a mobile app', web: 'a web platform', formation: 'training' },
        needA: { lms: 'For a training platform: three LMS already deployed.', mobile: 'For a mobile app: Nounou Minute CI, live on Google Play and the App Store.', web: 'For a web platform: the Incubation and VIA platforms.', formation: 'For training: 300+ young people trained in digital careers, and two modules designed for the Génie project.' }
      }
    },

    stats: [
      { v: 200, suf: '+', fr: ['utilisateurs actifs sur la plateforme e-learning', 'Académie Impact’Lab · Moodle'], en: ['active users on the e-learning platform', 'Impact’Lab Academy · Moodle'] },
      { v: 95, suf: ' %', fr: ['de satisfaction des utilisateurs', 'Académie Impact’Lab · Moodle'], en: ['user satisfaction', 'Impact’Lab Academy · Moodle'] },
      { v: 300, suf: '+', fr: ['jeunes formés aux métiers du numérique', 'Formation'], en: ['young people trained in digital careers', 'Training'] },
      { v: 120, suf: '', fr: ["jeunes formés à la création d'applis NoCode", 'Youth Mobile'], en: ['young people trained to build NoCode apps', 'Youth Mobile'] }
    ],

    /* shot : chemin d'une capture 16:10 (optionnel, '' = pas de capture affichée) */
    projects: [
      { id: 'academie', shot: '', stack: ['Moodle', 'H5P', 'SCORM'],
        fr: { cat: 'E-learning', title: "Académie Impact'Lab", context: "Plateforme e-learning d'Impact'Lab, au service de ses programmes de formation.", role: 'Création et administration de la plateforme Moodle, gestion des comptes et accès.', result: '200+ utilisateurs actifs · 95 % de satisfaction' },
        en: { cat: 'E-learning', title: "Impact'Lab Academy", context: "Impact'Lab's e-learning platform, serving its training programmes.", role: 'Built and administers the Moodle platform; account and access management.', result: '200+ active users · 95% satisfaction' } },
      { id: 'incubation', shot: '', link: 'incubation.impactlab-cilis.org', stack: ['Next.js', 'Prisma', 'NextAuth'],
        fr: { cat: 'Plateformes web', title: 'Incubation & VIA', context: "Plateformes du programme d'incubation et du programme VIA, et refonte du site impactlab-cilis.org.", role: 'Conception et développement des plateformes.', result: 'Site institutionnel refondu : CMS, rôles et accès, revalidation ISR' },
        en: { cat: 'Web platforms', title: 'Incubation & VIA', context: 'Platforms for the incubation programme and the VIA programme, plus the impactlab-cilis.org redesign.', role: 'Design and development of the platforms.', result: 'Institutional site rebuilt: CMS, roles and access, ISR revalidation' } },
      { id: 'gggi', shot: '', stack: ['Moodle', 'Ingénierie pédagogique'],
        fr: { cat: 'LMS institutionnel', title: 'Projet Génie / GGGI', context: 'LMS Moodle déployé avec la Primature de Côte d’Ivoire et le KOICA.', role: 'Coordination technique du LMS et ingénierie pédagogique.', result: '2 modules conçus : Green Practices, Green Business' },
        en: { cat: 'Institutional LMS', title: 'Génie Project / GGGI', context: "Moodle LMS deployed with Côte d'Ivoire's Prime Minister's Office and KOICA.", role: 'Technical coordination of the LMS and instructional design.', result: '2 modules designed: Green Practices, Green Business' } },
      { id: 'nounou', shot: '', stack: ['React Native', 'Next.js', 'Paiement mobile', 'Temps réel'],
        fr: { cat: 'App mobile', title: 'Nounou Minute CI', context: 'App mobile : authentification, recherche géolocalisée, réservations, paiement mobile, messagerie et suivi de trajet en temps réel, avis.', role: 'Co-fondateur & CTO.', result: 'Publiée sur Google Play et App Store' },
        en: { cat: 'Mobile app', title: 'Nounou Minute CI', context: 'Mobile app: authentication, geolocated search, bookings, mobile payment, real-time messaging and trip tracking, reviews.', role: 'Co-founder & CTO.', result: 'Live on Google Play and the App Store' } },
      { id: 'prosper', shot: '', stack: ['TalentLMS'],
        fr: { cat: 'LMS client · 2024–2025', title: 'LMS Prosper Cashew / TechnoServe', context: 'Plateforme de formation TalentLMS pour le programme Prosper Cashew de TechnoServe.', role: 'Consultant en digitalisation : conception de la plateforme et formation de 15 collaborateurs.', result: '+40 % d’engagement des apprenants · 15 collaborateurs formés' },
        en: { cat: 'Client LMS · 2024–2025', title: 'Prosper Cashew / TechnoServe LMS', context: "TalentLMS training platform for TechnoServe's Prosper Cashew programme.", role: 'Digitalisation consultant: platform design and training of 15 staff.', result: '+40% learner engagement · 15 staff trained' } },
      { id: 'hackathon', shot: '', stack: ['Raspberry Pi 4', '5G'],
        fr: { cat: 'Prototype matériel', title: 'Hackathon 5G Orange CI', context: 'Drone patrouilleur piloté par un Raspberry Pi 4.', role: 'Prototype du drone, application web d’alertes citoyennes et application de pilotage à distance.', result: 'Finaliste' },
        en: { cat: 'Hardware prototype', title: 'Orange CI 5G Hackathon', context: 'Patrol drone driven by a Raspberry Pi 4.', role: 'Drone prototype, citizen-alert web app and remote piloting app.', result: 'Finalist' } }
    ],

    /* Carte d'architecture : positions en % du cadre */
    hub: { x: 44, y: 50 },
    nodes: [
      { id: 'academie', target: 'academie', x: 18, y: 25, fr: ['Académie', 'LMS Moodle'], en: ['Academy', 'Moodle LMS'] },
      { id: 'gggi', target: 'gggi', x: 20, y: 77, fr: ['Génie / GGGI', 'LMS Moodle'], en: ['Génie / GGGI', 'Moodle LMS'] },
      { id: 'incubation', target: 'incubation', x: 66, y: 17, fr: ['Incubation', 'Plateforme web'], en: ['Incubation', 'Web platform'] },
      { id: 'via', target: 'incubation', x: 85, y: 47, fr: ['Programme VIA', 'Plateforme web'], en: ['VIA programme', 'Web platform'] },
      { id: 'nounou', target: 'nounou', x: 70, y: 82, fr: ['Nounou Minute', 'App mobile'], en: ['Nounou Minute', 'Mobile app'] }
    ],
    links: [['academie', 'gggi'], ['incubation', 'via']],

    skills: {
      fr: [
        { title: 'Plateformes', items: ['Moodle (expert)', 'TalentLMS', 'H5P', 'SCORM'] },
        { title: 'Accès & données', items: ['Gestion des comptes et des accès', 'Administration des utilisateurs de plateformes', 'PostgreSQL · MySQL / MariaDB · Redis'] },
        { title: 'Développement', items: ['PHP / Laravel', 'Python / Django', 'React', 'React Native', 'Node.js'] },
        { title: 'Gestion de projet', items: ['Projets digitaux', 'Coordination technique multi-acteurs', 'Ingénierie pédagogique', 'Formation'] }
      ],
      en: [
        { title: 'Platforms', items: ['Moodle (expert)', 'TalentLMS', 'H5P', 'SCORM'] },
        { title: 'Access & data', items: ['Account and access management', 'Platform user administration', 'PostgreSQL · MySQL / MariaDB · Redis'] },
        { title: 'Development', items: ['PHP / Laravel', 'Python / Django', 'React', 'React Native', 'Node.js'] },
        { title: 'Project management', items: ['Digital projects', 'Multi-stakeholder technical coordination', 'Instructional design', 'Training'] }
      ]
    },

    timeline: {
      fr: [
        { date: 'Août 2023 — Présent', role: 'Chargé IT / Responsable Informatique & Digitalisation', org: "Impact'Lab", desc: "Administration de l'académie Moodle, gestion des comptes et accès, plateformes d'incubation et VIA, refonte du site impactlab-cilis.org." },
        { date: 'Sept. 2025 — Présent', role: 'Co-fondateur & CTO', org: 'Nounou Minute CI', desc: 'App mobile publiée sur Google Play et App Store.' },
        { date: '2024 — 2025', role: 'LMS TalentLMS', org: 'Prosper Cashew / TechnoServe', desc: 'Plateforme de formation TalentLMS.' },
        { date: 'via Impact’Lab', role: 'Coordination technique LMS', org: 'Projet Génie / GGGI', desc: 'LMS Moodle avec la Primature de Côte d’Ivoire et le KOICA ; modules Green Practices et Green Business.' }
      ],
      en: [
        { date: 'Aug 2023 — Present', role: 'IT Officer / Head of IT & Digital', org: "Impact'Lab", desc: 'Moodle academy administration, account and access management, incubation and VIA platforms, impactlab-cilis.org redesign.' },
        { date: 'Sept 2025 — Present', role: 'Co-founder & CTO', org: 'Nounou Minute CI', desc: 'Mobile app live on Google Play and the App Store.' },
        { date: '2024 — 2025', role: 'TalentLMS LMS', org: 'Prosper Cashew / TechnoServe', desc: 'TalentLMS training platform.' },
        { date: 'via Impact’Lab', role: 'LMS technical coordination', org: 'Génie Project / GGGI', desc: "Moodle LMS with Côte d'Ivoire's Prime Minister's Office and KOICA; Green Practices and Green Business modules." }
      ]
    },

    edu: {
      fr: [
        { title: 'Formation', items: [{ a: 'Licence 3 Réseaux Télécom et Génie Logiciel', b: 'IFSM' }, { a: 'BTS Informatique Développeur d’Application', b: 'Pigier' }] },
        { title: 'Distinctions', items: [{ a: 'Prix national d’excellence 2026', b: 'Meilleure association de jeunesse' }, { a: 'Finaliste, Hackathon 5G Orange CI', b: 'Drone patrouilleur, Raspberry Pi 4' }] },
        { title: 'Langues', items: [{ a: 'Français', b: 'Natif' }, { a: 'Anglais', b: 'Technique et professionnel' }] }
      ],
      en: [
        { title: 'Education', items: [{ a: 'Bachelor (L3), Telecom Networks & Software Engineering', b: 'IFSM' }, { a: 'BTS in Computing, Application Developer', b: 'Pigier' }] },
        { title: 'Awards', items: [{ a: '2026 National Excellence Award', b: 'Best youth association' }, { a: 'Finalist, Orange CI 5G Hackathon', b: 'Patrol drone, Raspberry Pi 4' }] },
        { title: 'Languages', items: [{ a: 'French', b: 'Native' }, { a: 'English', b: 'Technical and professional' }] }
      ]
    },

    contacts: [
      { label: 'Email', value: 'aka.vianney@ik.me', href: 'mailto:aka.vianney@ik.me', target: '_self' },
      { label: 'WhatsApp', value: '+225 01 40 39 95 80', href: 'https://wa.me/2250140399580', target: '_blank' },
      { label: 'LinkedIn', value: 'linkedin.com/in/akavianney', href: 'https://www.linkedin.com/in/akavianney/', target: '_blank' },
      { label: 'GitHub', value: 'github.com/vianney-aka', href: 'https://github.com/vianney-aka', target: '_blank' }
    ],

    /* Mots-clés (sans accents) → intention. Les projets (p_*) pèsent double. */
    kw: {
      p_academie: ['academie', 'academy', 'e-learning', 'elearning'], p_incubation: ['incubation', 'via', 'refonte'], p_gggi: ['genie', 'gggi', 'green', 'primature', 'koica'],
      p_nounou: ['nounou', 'mobile', 'appli', 'app store', 'google play'], p_prosper: ['prosper', 'cashew', 'technoserve', 'talentlms'], p_hackathon: ['hackathon', '5g', 'drone', 'orange', 'raspberry'],
      impact: ['impact', 'chiffre', 'resultat', 'combien', 'figure', 'number', 'utilisateur', 'users', 'satisfaction'],
      projects: ['projet', 'project', 'realisation', 'travaux', 'work', 'carte', 'architecture', 'plateforme', 'platform', 'solution'],
      skills: ['competence', 'skill', 'stack', 'techno', 'moodle', 'laravel', 'django', 'react', 'node', 'php', 'python', 'scorm', 'h5p', 'sais'],
      path: ['parcours', 'experience', 'carriere', 'career', 'cto', 'poste', 'role'],
      edu: ['formation', 'diplome', 'etude', 'education', 'licence', 'bts', 'distinction', 'prix', 'award', 'langue', 'language', 'anglais', 'english'],
      contact: ['contact', 'email', 'mail', 'whatsapp', 'linkedin', 'github', 'joindre', 'recruter', 'hire', 'disponib', 'availab', 'ecrire'],
      about: ['qui es', 'who are', 'presente', 'about', 'bonjour', 'hello', 'salut']
    },

    follow: {
      impact: ['projects', 'skills', 'contact'], projects: ['impact', 'skills', 'contact'], project: ['projects', 'path', 'contact'],
      skills: ['projects', 'path', 'contact'], path: ['edu', 'projects', 'contact'], edu: ['path', 'skills', 'contact'],
      contact: ['projects', 'impact', 'about'], about: ['impact', 'projects', 'contact'], need: ['projects', 'impact', 'contact'],
      unknown: ['impact', 'projects', 'skills', 'path', 'edu', 'contact']
    },

    /* Besoin → projets (p) et compétences (s : [groupe, index] dans skills) */
    needs: {
      lms: { p: ['academie', 'gggi', 'prosper'], s: [[0, 0], [0, 1], [0, 2], [0, 3]] },
      mobile: { p: ['nounou'], s: [[2, 3], [2, 4]] },
      web: { p: ['incubation'], s: [[2, 0], [2, 1], [2, 2], [2, 4]] },
      formation: { p: ['gggi', 'academie'], s: [[3, 2], [3, 3]] }
    }
  };
})(window);
