/**
 * @file composables/useI18n.ts
 * @description Système d'internationalisation léger et réactif (Français `fr` / Anglais `en`).
 * Persiste la langue choisie dans `localStorage` sous la clé `portfolio-lang`.
 * Pour ajouter un texte traduisible (nouveau projet, nouvelle certification, nouvelle section),
 * ajouter la clé correspondante à la fois dans `translations.fr` et `translations.en`.
 */
import { ref, computed } from 'vue'

const currentLang = ref(localStorage.getItem('portfolio-lang') || 'fr')

const translations: Record<string, any> = {
  fr: {
    nav: {
      home: 'Accueil',
      about: 'À Propos',
      services: 'Services',
      projects: 'Projets',
      certifications: 'Certifications',
      skills: 'Compétences',
      path: 'Parcours',
      contact: 'Contact',
      cta: 'Contactez-moi',
    },
    hero: {
      status: 'Disponible pour de nouveaux projets',
      greeting: 'Jean Bénisse',
      name: 'ADJAHOTO',
      description:
        'Développeur <span class="text-on-surface font-semibold">Fullstack</span> spécialisé en Vue.js & FastAPI. Je conçois des applications webs performantes et élégantes.',
      viewProjects: 'Voir mes projets',
      contactMe: 'Me contacter',
      downloadCV: 'Télécharger mon CV',
      stats: {
        techs: 'Technologies maîtrisées',
        projects: 'Projets en entreprise',
        degree: 'Ans de formation',
        energy: 'Énergie créative',
      },
      stack: 'Stack',
    },
    about: {
      title: 'À Propos',
      subtitle: 'Mon Histoire',
      description:
        "Passionné par le développement web depuis plusieurs années, je me suis spécialisé dans la création d'applications robustes et scalables.",
      content: [
        'Mon parcours a commencé par une fascination pour la manière dont le code peut résoudre des problèmes concrets. Aujourd\'hui, je combine ma maîtrise du <span class="text-primary font-semibold">Frontend (Vue.js/React)</span> et du <span class="text-primary font-semibold">Backend (FastAPI/Node.js)</span> pour offrir des solutions complètes.',
        "Titulaire d'une <span class=\"text-primary font-semibold\">Licence en Génie Logiciel à l'IFRI</span>, j'ai eu l'opportunité de travailler sur des projets d'envergure au sein de <span class=\"text-primary font-semibold\">Kapital Human & Conseils</span>, où j'ai affiné mes compétences en intégration d'API et en architecture applicative.",
        "Mon objectif est de toujours repousser les limites de l'expérience utilisateur tout en garantissant une performance optimale sous le capot.",
      ],
      signature: 'Prêt à relever de nouveaux défis.',
    },
    projects: {
      title: 'Portfolio',
      subtitle: 'Projets sélectionnés',
      description:
        'Des projets réalisés en entreprise et des réalisations personnelles conçus avec une exigence de qualité et de performance.',
      status: 'En production',
      seeAll: 'Voir tous mes projets',
      types: {
        all: 'Tous',
        company: "Projet d'entreprise",
        personal: 'Réalisation personnelle',
      },
      sections: {
        companyTitle: "Projets d'entreprise",
        companySubtitle: 'Applications conçues et développées en contexte professionnel.',
        personalTitle: 'Réalisations personnelles',
        personalSubtitle: 'Plateformes et applications imaginées et développées de bout en bout.',
      },
      items: {
        ktalent: {
          category: 'Plateforme de Recrutement',
          description:
            'Application de recrutement développée pour Kapital Human & Conseils. Frontend Vue.js, Backend FastAPI, Pinia, intégration API REST, formulaires complexes et gestion de données.',
        },
        osons: {
          category: 'Plateforme de reseaux sociaux',
          description:
            "Application fullstack complète developpé en Vue.js et FastAPI, Pinia, et Gestion des API avec publication, creation d'evenements  gestion des evenements, et gestion des rôles des utilisateurs.",
        },
        shopverse: {
          category: 'Plateforme E-commerce',
          description:
            "Site web personnel présentant une plateforme d'achat de divers articles de haute gamme et de tout gout..",
        },
        taskflow: {
          category: 'Gestion de Tâches',
          description:
            'Application fullstack complète avec gestion de tâches, historique et système multi-utilisateurs.',
        },
        beningastro: {
          category: 'Restaurant',
          description: 'Site web pour un restaurant avec menu et réservation en ligne.',
        },
        linguaia: {
          category: 'Apprentissage des langues',
          description: 'Application d\'apprentissage des langues avec IA.',
        },
        pharmafinder: {
          category: 'Santé & Géolocalisation',
          description:
            'Plateforme web de recherche géolocalisée de médicaments en stock et de localisation des pharmacies de garde 24h/24 au Bénin, avec carte interactive et espace d’administration pour les officines.',
        },
        docTranslator: {
          category: 'Plateforme SaaS / Traduction Certifiée',
          description:
            'Plateforme sécurisée de gestion de traductions officielles et certifiées par des traducteurs assermentés, avec suivi en temps réel des demandes, gestion multi-rôles (demandeur, traducteur, vérificateur, admin), espace d’administration et traçabilité complète des documents.',
        },
      },
    },
    skills: {
      title: 'Compétences',
      subtitle: 'Stack technique',
      description: 'Des technologies maîtrisées dans des contextes réels en entreprise.',
      groups: {
        frontend: 'Frontend',
        backend: 'Backend',
        tools: 'Mobile & Outils',
      },
    },
    experience: {
      title: 'Expériences',
      subtitle: 'Mon parcours',
      active: 'En cours',
      items: [
        {
          period: 'En cours',
          role: 'Développeur Fullstack',
          company: 'Kapital Human & Conseils',
          project: 'K-Talent — Plateforme de Recrutement',
          tasks: [
            "Conception frontend avec Vue.js et intégration d'APIs REST",
            'Implémentation de formulaires dynamiques et gestion de données',
            "Participation à l'UX/UI et structuration applicative",
          ],
        },
        {
          period: 'Stage Pro',
          role: 'Développeur Frontend',
          company: 'Kapital Human & Conseils',
          project: "Réseau Social d'Entreprise",
          tasks: [
            'Publications, commentaires et fonctionnalités interactives',
            'Intégration Frontend ↔ Backend via API REST',
          ],
        },
        {
          period: 'Stage',
          role: 'Développeur Web Fullstack',
          company: 'Kapital Human & Conseils',
          project: 'Application Gestion WiFi Zone',
          tasks: ["Création et consommation d'API REST", 'Gestion de données backend'],
        },
        {
          period: '2022 - 2025',
          role: 'Licence Génie Logiciel',
          company: "IFRI – Université d'Abomey-Calavi",
          project: '',
          tasks: ['Algorithmique, POO, Architecture Web & Mobile'],
        },
      ],
    },
    contact: {
      status: 'Disponible',
      title: 'Un projet en tête ?',
      subtitle: 'Discutons.',
      form: {
        name: 'Votre nom',
        email: 'Votre email',
        subject: 'Sujet',
        message: 'Votre message',
        send: 'Envoyer le message',
        sending: 'Envoi en cours...',
        success: 'Message envoyé avec succès !',
      },
      whatsapp: 'Discuter sur WhatsApp',
      networks: 'Réseaux',
      location: 'Localisation',
      city: 'Cotonou, Ste Rita',
      country: 'Bénin',
      madeWith: 'Conçu avec ❤️ et Vue.js',
    },
    Loading: 'Chargement...',
    preloader: {
      role: 'JEAN BÉNISSE ADJAHOTO // FULLSTACK & DEVOPS',
      loading: 'CHARGEMENT',
      location: 'COTONOU, BÉNIN',
    },
    marquee: [
      'Développement Fullstack',
      'Architecture API & Backend',
      'DevOps & Conteneurisation',
      'Data Science & IA',
      'Interfaces Modernes Vue & React',
      'Bases de Données & Cloud',
    ],
    services: {
      badge: 'Mes Spécialisations',
      title: 'Les services que je fournis',
      subtitle:
        'De l’architecture backend robuste aux interfaces futuristes et au déploiement conteneurisé, je conçois des produits digitaux complets.',
      items: [
        {
          num: '01',
          title: 'Ingénierie Web Fullstack',
          description:
            'Conception et développement d’applications web modernes, réactives et scalables, avec une expérience utilisateur fluide et un code maintenable.',
          tags: ['Vue.js 3 & Pinia', 'React & Next.js', 'Angular', 'TypeScript', 'Tailwind CSS'],
          metrics: 'UI Haute Performance · SPA / SSR',
        },
        {
          num: '02',
          title: 'Architecture Backend & APIs REST',
          description:
            'Développement de moteurs backend rapides et sécurisés, gestion multi-rôles, authentification JWT et intégrations tierces complexes.',
          tags: ['FastAPI', 'Django', 'Node.js & Express', 'Architecture Microservices'],
          metrics: 'Latence minimale · Sécurité & Scalabilité',
        },
        {
          num: '03',
          title: 'DevOps, Cloud & Conteneurisation',
          description:
            'Automatisation des déploiements, orchestration de conteneurs et pipelines CI/CD pour livrer en production rapidement et en toute fiabilité.',
          tags: ['Docker & Kubernetes', 'CI/CD GitHub Actions', 'Linux & Bash', 'Monitoring'],
          metrics: 'Certifié IBM DevOps & Software Engineering',
        },
        {
          num: '04',
          title: 'Bases de Données & Modélisation',
          description:
            'Structuration de schémas relationnels et NoSQL optimisés, requêtes performantes, intégrité des données et synchronisation temps réel.',
          tags: ['PostgreSQL', 'MongoDB', 'SQL Avancé', 'Firebase'],
          metrics: 'Modélisation robuste · Haute disponibilité',
        },
        {
          num: '05',
          title: 'Data Science & Intégration IA',
          description:
            'Exploitation des données, tableaux de bord analytiques, modèles prédictifs et intégration d’IA générative (LLMs) au cœur de vos applications.',
          tags: ['Python & Pandas', 'Machine Learning', 'OpenAI / LLMs', 'Data Visualization'],
          metrics: 'Certifié IBM Data Science & Microsoft Python',
        },
      ],
    },
    certifications: {
      badge: 'Formations & Diplômes',
      title: 'Mes Certifications',
      subtitle:
        'Certifications professionnelles officielles validant mes compétences en DevOps, Génie Logiciel, Développement Python et Data Science.',
      countLabel: 'certifications professionnelles',
      totalCoursesLabel: 'cours complétés au total',
      clickHint: 'Voir les détails & cours',
      coursesCount: 'cours',
      issuedBy: 'Délivré par',
      completedOn: 'Obtenu le',
      modal: {
        overview: 'Présentation du programme',
        learnedTitle: 'Ce que j\'ai appris & compétences acquises',
        coursesTitle: 'Programme détaillé des cours',
        viewPdf: 'Voir le certificat (PDF)',
        verifyCoursera: 'Vérifier sur Coursera',
        close: 'Fermer',
      },
      items: {
        ibmDevops: {
          title: 'IBM DevOps and Software Engineering',
          issuer: 'IBM · Coursera',
          date: '15 Octobre 2026',
          category: 'DevOps & Génie Logiciel',
          shortDescription:
            'Maîtrise complète de la culture DevOps, du Cloud Native, de la conteneurisation (Docker, Kubernetes, OpenShift), des microservices, du CI/CD et de la sécurité applicative.',
          fullDescription:
            'Ce certificat professionnel de 15 cours couvre l’ensemble du cycle de vie logiciel moderne avec une approche DevOps et Cloud Native. À travers des laboratoires pratiques et un projet Capstone final, j’ai acquis une solide expérience en développement agile, automatisation, déploiement conteneurisé et observabilité.',
          learned: [
            'Adopter une culture DevOps avec les méthodologies Agile et Scrum en génie logiciel',
            'Maîtriser Git, GitHub, les commandes Linux et l’automatisation via Shell Scripting',
            'Développer des applications Python, Flask et des applications intégrant l’IA',
            'Concevoir des architectures Microservices et Serverless déployées avec Docker, Kubernetes et OpenShift',
            'Appliquer le Test-Driven Development (TDD), le Behavior-Driven Development (BDD) et les pipelines CI/CD',
            'Sécuriser les applications (AppSec) et mettre en place le monitoring et l’observabilité en production',
          ],
          courses: [
            { name: 'Introduction to DevOps', detail: 'Culture DevOps, collaboration Dev/Ops, automatisation et livraison continue.' },
            { name: 'Introduction to Cloud Computing', detail: 'Modèles IaaS, PaaS, SaaS, architectures cloud hybrides et Cloud Native.' },
            { name: 'Introduction to Agile Development and Scrum', detail: 'Sprints, user stories, kanban, cérémonies Scrum et gestion agile de projet.' },
            { name: 'Introduction to Software Engineering', detail: 'Cycle de vie logiciel (SDLC), architectures applicatives et bonnes pratiques de génie logiciel.' },
            { name: 'Getting Started with Git and GitHub', detail: 'Gestion de versions, branches, pull requests et workflows collaboratifs.' },
            { name: 'Hands-on Introduction to Linux Commands and Shell Scripting', detail: 'Administration Linux en ligne de commande, pipelines Bash et scripts d’automatisation.' },
            { name: 'Python for Data Science, AI & Development', detail: 'Structures de données, POO, manipulation d’APIs et librairies Python.' },
            { name: 'Developing AI Applications with Python and Flask', detail: 'Création d’applications web et d’APIs REST avec Flask intégrant des services d’IA.' },
            { name: 'Introduction to Containers w/ Docker, Kubernetes & OpenShift', detail: 'Création d’images Docker, orchestration de conteneurs Kubernetes et déploiement OpenShift.' },
            { name: 'Application Development using Microservices and Serverless', detail: 'Découpage en microservices, APIs distribuées et fonctions Serverless.' },
            { name: 'Introduction to Test and Behavior Driven Development', detail: 'Tests unitaires, TDD, BDD, mocking et couverture de code automatisée.' },
            { name: 'Continuous Integration and Continuous Delivery (CI/CD)', detail: 'Pipelines automatisés de build, tests et déploiement continu (GitHub Actions, Tekton).' },
            { name: 'Application Security for Developers and DevOps Professionals', detail: 'OWASP, DevSecOps, gestion des vulnérabilités et bonnes pratiques de sécurité.' },
            { name: 'Monitoring and Observability for Development and DevOps', detail: 'Métriques, logs, tracing distribué, Prometheus, Grafana et alertes.' },
            { name: 'DevOps Capstone Project', detail: 'Projet final complet : conception, tests, conteneurisation, CI/CD et déploiement cloud.' },
          ],
        },
        microsoftPython: {
          title: 'Microsoft Python Development',
          issuer: 'Microsoft · Coursera',
          date: '20 Août 2026',
          category: 'Développement Python',
          shortDescription:
            'Formation complète de développeur Python : fondamentaux, analyse de données, automatisation, développement web et techniques avancées (IA & Cloud).',
          fullDescription:
            'Ce certificat professionnel conçu par Microsoft en 6 cours prépare à la conception d’applications Python professionnelles et polyvalentes. Il allie programmation solide, scripts d’automatisation, analyse de données, développement web et intégration moderne de l’IA et du cloud.',
          learned: [
            'Écrire du code Python propre, modulaire et maintenable selon les standards professionnels',
            'Analyser, nettoyer et visualiser des jeux de données complexes avec Python',
            'Créer des scripts d’automatisation pour optimiser les tâches répétitives et les workflows système',
            'Construire des applications web et des APIs modernes en Python',
            'Appliquer des techniques avancées incluant l’intégration d’IA et le déploiement cloud',
            'Mener un projet logiciel complet de la conception jusqu’à la mise en production',
          ],
          courses: [
            { name: 'Python Programming Fundamentals', detail: 'Syntaxe, structures de contrôle, fonctions, POO et gestion des erreurs.' },
            { name: 'Data Analysis and Visualization with Python', detail: 'Manipulation de données, statistiques descriptives et graphiques explicites.' },
            { name: 'Automation and Scripting with Python', detail: 'Automatisation de fichiers, tâches système, scraping et interactions API.' },
            { name: 'Web Development with Python', detail: 'Développement backend, routage, templates, bases de données et APIs REST.' },
            { name: 'Advanced Python Development Techniques', detail: 'Architecture avancée, optimisation, intégration IA et services Cloud.' },
            { name: 'Project Development in Python', detail: 'Réalisation d’un projet complet end-to-end pour le portfolio professionnel.' },
          ],
        },
        ibmDataScience: {
          title: 'IBM Data Science',
          issuer: 'IBM · Coursera',
          date: '30 Juillet 2026',
          category: 'Data Science & Machine Learning',
          shortDescription:
            'Parcours complet en Data Science et Machine Learning : Python, SQL, analyse et visualisation de données, modèles prédictifs et IA Générative.',
          fullDescription:
            'Ce certificat professionnel de 12 cours m’a permis de développer des compétences pratiques approfondies en Data Science et Machine Learning sur le cloud. De la méthodologie scientifique jusqu’au déploiement de modèles prédictifs et à l’IA générative, le programme s’achève par un projet Capstone appliqué.',
          learned: [
            'Appliquer la méthodologie complète d’un projet Data Science de la collecte à la modélisation',
            'Utiliser l’écosystème Data Science : Jupyter Notebooks, Python, Pandas, NumPy et GitHub',
            'Interroger et manipuler des bases de données relationnelles avec SQL et Python',
            'Réaliser des analyses exploratoires et créer des visualisations et dashboards interactifs',
            'Construire, entraîner et évaluer des modèles de Machine Learning (régression, classification, clustering)',
            'Exploiter l’IA Générative pour accélérer l’analyse de données et les workflows Data Science',
          ],
          courses: [
            { name: 'What is Data Science?', detail: 'Enjeux, métiers et applications concrètes de la Data Science en entreprise.' },
            { name: 'Tools for Data Science', detail: 'Prise en main de Jupyter, RStudio, GitHub et des environnements cloud.' },
            { name: 'Data Science Methodology', detail: 'Démarche structurée : formulation du problème, préparation, modélisation et évaluation.' },
            { name: 'Python for Data Science, AI & Development', detail: 'Programmation Python orientée données avec Pandas, NumPy et appels API.' },
            { name: 'Python Project for Data Science', detail: 'Extraction de données (web scraping, APIs) et création de tableaux de bord analytiques.' },
            { name: 'Databases and SQL for Data Science with Python', detail: 'Requêtes SQL avancées, jointures et connexion aux bases de données depuis Python.' },
            { name: 'Data Analysis with Python', detail: 'Nettoyage, wrangling, analyse exploratoire et modélisation statistique.' },
            { name: 'Data Visualization with Python', detail: 'Graphiques avancés et dashboards interactifs (Matplotlib, Seaborn, Folium, Plotly/Dash).' },
            { name: 'Machine Learning with Python', detail: 'Apprentissage supervisé et non supervisé (Scikit-learn : régression, arbres, SVM, K-Means).' },
            { name: 'Applied Data Science Capstone', detail: 'Projet réel complet : collecte, analyse SQL/Python, visualisation cartographique et prédiction ML.' },
            { name: 'Generative AI: Elevate Your Data Science Career', detail: 'Utilisation des LLMs et de l’IA générative pour l’augmentation de données et l’analyse.' },
            { name: 'Data Scientist Career Guide and Interview Preparation', detail: 'Structuration de portfolio, études de cas et préparation aux entretiens techniques.' },
          ],
        },
      },
    },
  },
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      services: 'Services',
      projects: 'Projects',
      certifications: 'Certifications',
      skills: 'Skills',
      path: 'Experience',
      contact: 'Contact',
      cta: 'Contact me',
    },
    hero: {
      status: 'Available for new projects',
      greeting: 'Jean Bénisse',
      name: 'ADJAHOTO',
      description:
        'Intermediate <span class="text-on-surface font-semibold">Fullstack Developer</span> specialized in Vue.js & FastAPI. I design high-performance and elegant web applications.',
      viewProjects: 'View Projects',
      contactMe: 'Contact Me',
      downloadCV: 'Download CV',
      stats: {
        techs: 'Mastered Technologies',
        projects: 'Professional Projects',
        degree: 'Years of Training',
        energy: 'Creative Energy',
      },
      stack: 'Stack',
    },
    about: {
      title: 'About Me',
      subtitle: 'My Story',
      description:
        'Passionate about web development for several years, I have specialized in creating robust and scalable applications.',
      content: [
        'My journey began with a fascination for how code can solve complex problems. Today, I combine my mastery of <span class="text-primary font-semibold">Frontend (Vue.js/React)</span> and <span class="text-primary font-semibold">Backend (FastAPI/Node.js)</span> to deliver end-to-end solutions.',
        'Holding a <span class="text-primary font-semibold">B.Sc. in Software Engineering from IFRI</span>, I had the opportunity to work on large-scale projects at <span class="text-primary font-semibold">Kapital Human & Conseils</span>, where I honed my skills in API integration and application architecture.',
        'My goal is to always push the boundaries of user experience while ensuring optimal performance under the hood.',
      ],
      signature: 'Ready for new challenges.',
    },
    projects: {
      title: 'Portfolio',
      subtitle: 'Selected projects',
      description:
        'Real-world company projects and personal builds crafted with a high standard of quality and performance.',
      status: 'Live',
      seeAll: 'View all my projects',
      types: {
        all: 'All',
        company: 'Company Project',
        personal: 'Personal Project',
      },
      sections: {
        companyTitle: 'Company Projects',
        companySubtitle: 'Applications designed and developed in a professional environment.',
        personalTitle: 'Personal Projects',
        personalSubtitle: 'Platforms and applications designed and built end-to-end.',
      },
      items: {
        ktalent: {
          category: 'Recruitment Platform',
          description:
            'Recruitment application developed for Kapital Human & Conseils. Vue.js frontend, REST API integration, complex forms, and data management.',
        },
        taskflow: {
          category: 'Task Management',
          description:
            'Complete fullstack application with task management, history, and multi-user system.',
        },
        osons: {
          category: 'Social Media Platform',
          description:
            "Complete fullstack application developed in Vue.js and FastAPI, Pinia, and API management with posting, event creation, event management, and user role management.",
        },
        linguaia: {
          category: 'AI',
          description: 'Application for translation in real time with AI.',
        },
        shopverse: {
          category: 'E-Commerce',
          description: 'Modern online store with Stripe payment and persistent cart.',
        },
        beningastro: {
          category: 'Restaurant',
          description: 'Modern online store with Stripe payment and persistent cart.',
        },
        pharmafinder: {
          category: 'Health & Geolocation',
          description:
            'Web platform for geolocated search of in-stock medicines and 24/7 on-duty pharmacies in Benin, featuring an interactive map and a pharmacy management dashboard.',
        },
        docTranslator: {
          category: 'SaaS Platform / Certified Translation',
          description:
            'Secure platform for managing official and certified translations by sworn translators, featuring real-time request tracking, role-based access control (client, translator, reviewer, admin), an admin dashboard, and full document auditability.',
        },

      },
    },
    skills: {
      title: 'Skills',
      subtitle: 'Technical Stack',
      description: 'Technologies mastered in real business contexts.',
      groups: {
        frontend: 'Frontend',
        backend: 'Backend',
        tools: 'Mobile & Tools',
      },
    },
    experience: {
      title: 'Experiences',
      subtitle: 'My path',
      active: 'Current',
      items: [
        {
          period: 'Current',
          role: 'Fullstack Developer',
          company: 'Kapital Human & Conseils',
          project: 'K-Talent — Recruitment Platform',
          tasks: [
            'Frontend design with Vue.js and REST API integration',
            'Implementation of dynamic forms and data management',
            'UX/UI contribution and application structuring',
          ],
        },
        {
          period: 'Professional Internship',
          role: 'Frontend Developer',
          company: 'Kapital Human & Conseils',
          project: 'Corporate Social Network',
          tasks: [
            'Posts, comments, and interactive features',
            'Frontend ↔ Backend integration via REST API',
          ],
        },
        {
          period: 'Internship',
          role: 'Fullstack Web Developer',
          company: 'Kapital Human & Conseils',
          project: 'WiFi Zone Management App',
          tasks: ['Creation and consumption of REST APIs', 'Backend data management'],
        },
        {
          period: '2022 - 2025',
          role: 'Software Engineering Degree',
          company: 'IFRI – University of Abomey-Calavi',
          project: '',
          tasks: ['Algorithms, OOP, Web & Mobile Architecture'],
        },
      ],
    },
    contact: {
      status: 'Available',
      title: 'Project in mind?',
      subtitle: "Let's talk.",
      form: {
        name: 'Your name',
        email: 'Your email',
        subject: 'Subject',
        message: 'Your message',
        send: 'Send message',
        sending: 'Sending...',
        success: 'Message sent successfully!',
      },
      whatsapp: 'Chat on WhatsApp',
      networks: 'Networks',
      location: 'Location',
      city: 'Cotonou, Ste Rita',
      country: 'Benin',
      madeWith: 'Designed with ❤️ and Vue.js',
    },
    Loading: 'Loading...',
    preloader: {
      role: 'JEAN BÉNISSE ADJAHOTO // FULLSTACK & DEVOPS',
      loading: 'LOADING',
      location: 'COTONOU, BENIN',
    },
    marquee: [
      'Fullstack Engineering',
      'Backend & API Architecture',
      'DevOps & Containerization',
      'Data Science & AI',
      'Modern Vue & React UI',
      'Databases & Cloud Native',
    ],
    services: {
      badge: 'My Specializations',
      title: 'Services I Provide',
      subtitle:
        'From high-performance backend architectures to futuristic interfaces and containerized deployments, I build end-to-end digital products.',
      items: [
        {
          num: '01',
          title: 'Fullstack Web Engineering',
          description:
            'Design and development of modern, responsive, and scalable web applications with seamless UX and clean, maintainable code.',
          tags: ['Vue.js 3 & Pinia', 'React & Next.js', 'Angular', 'TypeScript', 'Tailwind CSS'],
          metrics: 'High-Performance UI · SPA / SSR',
        },
        {
          num: '02',
          title: 'Backend Architecture & REST APIs',
          description:
            'Building fast, secure backend engines with role-based access control, JWT authentication, and complex third-party integrations.',
          tags: ['FastAPI', 'Django', 'Node.js & Express', 'Microservices'],
          metrics: 'Low Latency · Security & Scalability',
        },
        {
          num: '03',
          title: 'DevOps, Cloud & Containers',
          description:
            'Automating deployments, container orchestration, and CI/CD pipelines to ship reliable software faster.',
          tags: ['Docker & Kubernetes', 'CI/CD GitHub Actions', 'Linux & Bash', 'Observability'],
          metrics: 'IBM DevOps & Software Engineering Certified',
        },
        {
          num: '04',
          title: 'Database Design & Management',
          description:
            'Crafting optimized relational and NoSQL schemas, high-speed queries, data integrity, and real-time synchronization.',
          tags: ['PostgreSQL', 'MongoDB', 'Advanced SQL', 'Firebase'],
          metrics: 'Robust Modeling · High Availability',
        },
        {
          num: '05',
          title: 'Data Science & AI Integration',
          description:
            'Data analytics, interactive dashboards, predictive models, and embedding Generative AI (LLMs) into real-world products.',
          tags: ['Python & Pandas', 'Machine Learning', 'OpenAI / LLMs', 'Data Visualization'],
          metrics: 'IBM Data Science & Microsoft Python Certified',
        },
      ],
    },
    certifications: {
      badge: 'Credentials & Training',
      title: 'My Certifications',
      subtitle:
        'Official professional certificates validating my expertise in DevOps, Software Engineering, Python Development, and Data Science.',
      countLabel: 'professional certificates',
      totalCoursesLabel: 'completed courses in total',
      clickHint: 'View details & courses',
      coursesCount: 'courses',
      issuedBy: 'Issued by',
      completedOn: 'Completed on',
      modal: {
        overview: 'Program Overview',
        learnedTitle: 'What I Learned & Key Skills',
        coursesTitle: 'Complete Course Curriculum',
        viewPdf: 'View Certificate (PDF)',
        verifyCoursera: 'Verify on Coursera',
        close: 'Close',
      },
      items: {
        ibmDevops: {
          title: 'IBM DevOps and Software Engineering',
          issuer: 'IBM · Coursera',
          date: 'October 15, 2026',
          category: 'DevOps & Software Engineering',
          shortDescription:
            'End-to-end mastery of DevOps culture, Cloud Native tools, containers (Docker, Kubernetes, OpenShift), microservices, CI/CD, and application security.',
          fullDescription:
            'This 15-course Professional Certificate covers the full modern software lifecycle with a DevOps and Cloud Native mindset. Through hands-on cloud labs and a final Capstone Project, I built practical experience in agile development, automation, containerized deployments, and observability.',
          learned: [
            'Adopt a DevOps mindset in Software Engineering using Agile and Scrum methodologies',
            'Master Git, GitHub, Linux commands, and task automation using Shell Scripting',
            'Build Python, Flask, and AI-powered web applications',
            'Architect Microservices and Serverless apps deployed with Docker, Kubernetes, and OpenShift',
            'Practice Test-Driven Development (TDD), Behavior-Driven Development (BDD), and CI/CD pipelines',
            'Implement Application Security (DevSecOps), monitoring, and observability in production',
          ],
          courses: [
            { name: 'Introduction to DevOps', detail: 'DevOps culture, Dev/Ops collaboration, automation, and continuous delivery.' },
            { name: 'Introduction to Cloud Computing', detail: 'IaaS, PaaS, SaaS models, hybrid cloud, and Cloud Native architectures.' },
            { name: 'Introduction to Agile Development and Scrum', detail: 'Sprints, user stories, Kanban, Scrum ceremonies, and agile delivery.' },
            { name: 'Introduction to Software Engineering', detail: 'Software Development Lifecycle (SDLC), architecture patterns, and engineering best practices.' },
            { name: 'Getting Started with Git and GitHub', detail: 'Version control, branching strategies, pull requests, and team workflows.' },
            { name: 'Hands-on Introduction to Linux Commands and Shell Scripting', detail: 'Linux CLI administration, Bash pipelines, and automation scripting.' },
            { name: 'Python for Data Science, AI & Development', detail: 'Data structures, OOP, APIs, and core Python libraries.' },
            { name: 'Developing AI Applications with Python and Flask', detail: 'Building web apps and REST APIs with Flask integrated with AI services.' },
            { name: 'Introduction to Containers w/ Docker, Kubernetes & OpenShift', detail: 'Building Docker images, Kubernetes orchestration, and OpenShift deployments.' },
            { name: 'Application Development using Microservices and Serverless', detail: 'Designing microservices, distributed APIs, and Serverless functions.' },
            { name: 'Introduction to Test and Behavior Driven Development', detail: 'Unit testing, TDD, BDD, mocking, and automated test coverage.' },
            { name: 'Continuous Integration and Continuous Delivery (CI/CD)', detail: 'Automated build, test, and continuous deployment pipelines.' },
            { name: 'Application Security for Developers and DevOps Professionals', detail: 'OWASP, DevSecOps, vulnerability management, and secure coding.' },
            { name: 'Monitoring and Observability for Development and DevOps', detail: 'Metrics, logging, distributed tracing, Prometheus, Grafana, and alerting.' },
            { name: 'DevOps Capstone Project', detail: 'End-to-end project: development, testing, containerization, CI/CD, and cloud deployment.' },
          ],
        },
        microsoftPython: {
          title: 'Microsoft Python Development',
          issuer: 'Microsoft · Coursera',
          date: 'August 20, 2026',
          category: 'Python Development',
          shortDescription:
            'Comprehensive Python developer track covering fundamentals, data analysis, automation scripting, web development, and advanced AI & cloud techniques.',
          fullDescription:
            'Designed by Microsoft, this 6-course Professional Certificate builds production-ready Python development skills across core programming, data analysis, automation, web apps, and modern AI & cloud integration.',
          learned: [
            'Write clean, modular, and maintainable Python code following industry standards',
            'Analyze, clean, and visualize complex datasets with Python',
            'Build automation scripts to streamline workflows and system tasks',
            'Develop modern web applications and REST APIs using Python',
            'Apply advanced Python techniques including AI integration and cloud computing',
            'Deliver complete end-to-end Python software projects',
          ],
          courses: [
            { name: 'Python Programming Fundamentals', detail: 'Core syntax, control flow, functions, OOP, and error handling.' },
            { name: 'Data Analysis and Visualization with Python', detail: 'Data wrangling, descriptive analytics, and clear visual storytelling.' },
            { name: 'Automation and Scripting with Python', detail: 'File & system automation, scripting workflows, and API integrations.' },
            { name: 'Web Development with Python', detail: 'Backend web architecture, routing, databases, and REST APIs.' },
            { name: 'Advanced Python Development Techniques', detail: 'Advanced patterns, optimization, AI integration, and cloud services.' },
            { name: 'Project Development in Python', detail: 'Building a complete end-to-end portfolio project in Python.' },
          ],
        },
        ibmDataScience: {
          title: 'IBM Data Science',
          issuer: 'IBM · Coursera',
          date: 'July 30, 2026',
          category: 'Data Science & Machine Learning',
          shortDescription:
            'Complete Data Science and Machine Learning curriculum: Python, SQL, data analysis & visualization, predictive ML models, and Generative AI.',
          fullDescription:
            'This 12-course Professional Certificate built hands-on expertise in Data Science and Machine Learning on the cloud. From scientific methodology and SQL databases to predictive models, Generative AI, and an applied Capstone Project.',
          learned: [
            'Apply the end-to-end Data Science methodology from problem framing to evaluation',
            'Work proficiently with Jupyter Notebooks, Python, Pandas, NumPy, and GitHub',
            'Query and manage relational databases using SQL and Python',
            'Perform exploratory data analysis and build interactive dashboards and visualizations',
            'Train and evaluate Machine Learning models (regression, classification, clustering)',
            'Leverage Generative AI to enhance data analysis and Data Science workflows',
          ],
          courses: [
            { name: 'What is Data Science?', detail: 'Foundations, roles, and real-world applications of Data Science.' },
            { name: 'Tools for Data Science', detail: 'Hands-on with Jupyter, RStudio, GitHub, and cloud data platforms.' },
            { name: 'Data Science Methodology', detail: 'Structured workflow from business understanding to model deployment.' },
            { name: 'Python for Data Science, AI & Development', detail: 'Data-oriented Python programming with Pandas, NumPy, and APIs.' },
            { name: 'Python Project for Data Science', detail: 'Data extraction via web scraping & APIs and analytical dashboarding.' },
            { name: 'Databases and SQL for Data Science with Python', detail: 'Advanced SQL queries, joins, and database integration with Python.' },
            { name: 'Data Analysis with Python', detail: 'Data cleaning, wrangling, exploratory analysis, and statistical modeling.' },
            { name: 'Data Visualization with Python', detail: 'Charts, geospatial maps, and interactive dashboards (Matplotlib, Seaborn, Folium, Plotly).' },
            { name: 'Machine Learning with Python', detail: 'Supervised & unsupervised learning with Scikit-learn (regression, trees, SVM, K-Means).' },
            { name: 'Applied Data Science Capstone', detail: 'Real-world capstone: data collection, SQL/Python EDA, maps, and ML prediction.' },
            { name: 'Generative AI: Elevate Your Data Science Career', detail: 'Applying LLMs and Generative AI to data augmentation and analysis.' },
            { name: 'Data Scientist Career Guide and Interview Preparation', detail: 'Portfolio building, case studies, and technical interview preparation.' },
          ],
        },
      },
    },
  },
}

// Fonction qui me permet de changer la langue dans le portfolio
export function useI18n() {
  const t = computed(() => translations[currentLang.value])

  const toggleLang = () => {
    currentLang.value = currentLang.value === 'fr' ? 'en' : 'fr'
    // On stocke ici la langue choisie par l'utilisateur
    localStorage.setItem('portfolio-lang', currentLang.value)
  }

  return {
    lang: currentLang,
    t,
    toggleLang,
  }
}
