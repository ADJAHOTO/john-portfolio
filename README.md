<div align="center">

<img src="./public/favicon.svg" alt="JB Dev Logo" width="76" height="76" />

# JB Dev — Portfolio Professionnel

**Portfolio moderne & cyber-futuriste de Jean Bénisse ADJAHOTO**  
*Ingénieur en Génie Logiciel · Développeur Fullstack, DevOps & Data*

[![Vue 3](https://img.shields.io/badge/Vue.js-3.x-4FC08D?style=flat-square&logo=vuedotjs&logoColor=white)](https://vuejs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-6.0-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Vite](https://img.shields.io/badge/Vite-8.0-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vite.dev/)
[![i18n](https://img.shields.io/badge/i18n-FR_%7C_EN-E31B23?style=flat-square)](#internationalisation-fr--en)

</div>

---

## Aperçu du projet

Ce dépôt contient le code source de mon portfolio personnel **JB Dev**, conçu avec une direction artistique **cyber-futuriste** (palette charbon `#0a0a0a` / clair `#fafafa` et rouge signature `#E31B23`), des micro-interactions soignées et une architecture Vue 3 + TypeScript entièrement documentée et responsive.

### Fonctionnalités principales

- **Preloader cinématique (`0 → 100 %`)** : écran d'initialisation avec anneau SVG lumineux, filigrane monumental `PORTFOLIO`, égaliseur animé, télémétrie HUD et ouverture en rideau fluide.
- **Navbar flottante en capsule (*Floating Pill Glassmorphism*)** : suivi automatique de la section active au défilement, barre laser de progression de lecture, switch de langue avec drapeau SVG et menu mobile en verre dépoli.
- **Thème Sombre & Clair persistant** : bascule instantanée entre `dark` et `light` sauvegardée dans `localStorage`.
- **Bilingue Français / Anglais (`FR` | `EN`)** : système d'internationalisation réactif sans dépendance lourde couvrant l'intégralité des pages, projets et programmes de certifications.
- **Section Spécialisations / Services interactive (`01` → `05`)** : accordéon à fort contraste accompagné d'un terminal d'architecture HUD dynamique.
- **Stack technique adaptative Desktop vs Mobile** :
  - *Desktop* : cockpit HUD à double flux défilant continu (*Quantum Tech Stream*) avec pause à l'inspection.
  - *Mobile* : grille Bento tactile 2 colonnes filtrable par domaine (*Frontend* / *Backend & Cloud*) sans aucune troncature.
- **Archive des projets (`/projects`)** : séparation claire et filtrable entre **Projets d'entreprise** (*K-Talent*, *Osons*) et **Réalisations personnelles** (*PharmaFinder Bénin*, *DocTranslator*, *ShopVerse*, etc.) présentés dans des fenêtres navigateur HUD.
- **Vault des certifications (`/certifications`)** : présentation des certificats professionnels officiels (**IBM DevOps & Software Engineering**, **Microsoft Python Development**, **IBM Data Science**) avec modale détaillée listant chaque cours, ouverture du PDF officiel et lien de vérification Coursera.

---

## Stack technique

| Couche | Technologies utilisées |
| :--- | :--- |
| **Framework UI** | Vue 3 (`<script setup lang="ts">`, Composition API) |
| **Langage** | TypeScript (`vue-tsc`) |
| **Routage & État** | Vue Router 5 (lazy-loading des vues secondaires) · Pinia |
| **Design & Styles** | Tailwind CSS v4 (`@tailwindcss/vite`), CSS Custom Properties, Glassmorphism |
| **Typographie** | `Space Grotesk` (titres & HUD) · `Inter` (corps de texte) |
| **Outillage & Qualité** | Vite 8 · ESLint · Oxlint · Prettier · Vitest |

---

## Architecture du projet

```text
portfolio-john/
├── index.html                      # Entrée HTML, polices Google Fonts et favicons
├── public/
│   ├── favicon.svg                 # Logo vectoriel principal JB.
│   ├── favicon.ico                 # Favicon multi-résolutions (16x16, 32x32, 48x48)
│   ├── apple-touch-icon.png        # Icône iOS / écrans d'accueil (180x180)
│   └── me.jpeg                     # Portrait affiché dans la section Hero
└── src/
    ├── main.ts                     # Bootstrap Vue, Pinia, Router & remise en haut au refresh
    ├── App.vue                     # Layout racine (Preloader, Navbar, RouterView, Footer, WhatsAppFab)
    ├── assets/
    │   ├── main.css                # Design system (@theme, thèmes dark/light, cyber-grid, animations)
    │   ├── logo.svg                # Logo officiel JB. utilisé dans la navbar et le footer
    │   ├── cv.pdf                  # CV téléchargeable depuis la section Hero
    │   ├── Projects/               # Captures d'écran des projets
    │   └── Certifications/         # Certificats professionnels officiels au format PDF
    ├── composables/
    │   ├── useI18n.ts              # Dictionnaire complet FR/EN et bascule réactive de langue
    │   ├── useTheme.ts             # Gestion et persistance du thème sombre / clair
    │   ├── useLoader.ts            # Contrôle de l'écran de transition inter-pages
    │   └── useScrollReveal.ts      # Animations d'apparition au scroll (Intersection + MutationObserver)
    ├── router/
    │   └── index.ts                # Définition des routes (/, /projects, /certifications) et scrollBehavior
    ├── components/
    │   ├── Preloader.vue           # Animation cinématique de démarrage 0 -> 100%
    │   ├── Navigation.vue          # Navbar flottante glassmorphism + menu mobile
    │   ├── Hero.vue                # Section Hero, stats glassmorphism, portrait HUD & badge rotatif
    │   ├── MarqueeRibbon.vue       # Ruban défilant infini entre les sections
    │   ├── Services.vue            # Accordéon interactif des 5 spécialisations + terminal HUD
    │   ├── About.vue               # Présentation en Bento Grid + raccourci certifications
    │   ├── Projects.vue            # Études de cas des 3 projets phares sur l'accueil
    │   ├── Skills.vue              # Stack technique (Cockpit défilant Desktop / Bento tactile Mobile)
    │   ├── Experience.vue          # Double colonne Formation & Certifications / Expériences Pro
    │   ├── Contact.vue             # Coordonnées directes et formulaire de contact
    │   ├── Footer.vue              # Pied de page global
    │   ├── WhatsAppFab.vue         # Bouton flottant de contact rapide WhatsApp
    │   └── LoadingOverlay.vue      # Overlay de transition entre vues
    └── views/
        ├── HomeView.vue            # Assemblage des sections de la page d'accueil
        ├── ProjectsView.vue        # Page dédiée à tous les projets (filtres Entreprise / Personnel)
        └── CertificationsView.vue  # Page dédiée aux certifications + modale complète des cours
```

---

## Installation & Démarrage rapide

### Prérequis
- **Node.js** `^20.19.0` ou `>=22.12.0`
- **npm** `>=10`

### 1. Installer les dépendances

```bash
npm install
```

### 2. Lancer le serveur de développement

```bash
npm run dev
```

L'application est accessible par défaut sur `http://localhost:5173`.

### 3. Vérifier le typage et compiler pour la production

```bash
# Vérification TypeScript du code applicatif
npx vue-tsc -p tsconfig.app.json --noEmit

# Build optimisé de production (généré dans dist/)
npm run build-only

# Prévisualiser le build de production localement
npm run preview
```

### 4. Qualité du code (Lint & Formatage)

```bash
npm run lint
npm run format
```

---

## Guide développeur (Maintenance & Évolution)

Le code source comporte des commentaires JSDoc en français en tête de chaque fichier pour faciliter sa prise en main. Voici comment effectuer les mises à jour courantes :

### Ajouter un nouveau projet
1. Placer la capture d'écran (format `16:9` recommandé) dans `src/assets/Projects/`.
2. Dans `src/composables/useI18n.ts`, ajouter la clé du projet (`category` et `description`) dans `translations.fr.projects.items` **et** `translations.en.projects.items`.
3. Dans `src/views/ProjectsView.vue`, importer l'image et ajouter l'objet dans `allProjects` en précisant `type: 'company'` (projet d'entreprise) ou `type: 'personal'` (réalisation personnelle).
4. *(Optionnel)* Pour l'afficher également parmi les 3 études de cas de la page d'accueil, l'ajouter dans `src/components/Projects.vue`.

### Ajouter une nouvelle certification
1. Placer le fichier PDF officiel dans `src/assets/Certifications/`.
2. Dans `src/composables/useI18n.ts`, ajouter ses informations (`title`, `issuer`, `date`, `category`, `shortDescription`, `fullDescription`, `learned`, `courses`) en français et en anglais sous `certifications.items`.
3. Dans `src/views/CertificationsView.vue`, importer le PDF et ajouter l'entrée correspondante (avec son `credentialId` et son `verifyUrl`) dans le tableau `certifications`.

### Personnaliser la palette ou la typographie
Les variables globales du thème sont centralisées en haut de `src/assets/main.css` dans le bloc `@theme` (`--color-primary: #E31B23`, `--font-heading`, `--font-body`, ainsi que les variantes `html.dark` et `html.light`).

---

## Auteur & Contact

**Jean Bénisse ADJAHOTO** — *Développeur Fullstack & Ingénieur Génie Logiciel (IFRI)*

- **Localisation** : Cotonou, Bénin
- **Email** : [jeanbenissea@gmail.com](mailto:jeanbenissea@gmail.com)
- **LinkedIn** : [linkedin.com/in/adjahoto-jean-benisse](https://linkedin.com/in/adjahoto-jean-benisse)

---

© 2026 Jean Bénisse Adjahoto. Tous droits réservés.
