/**
 * @file router/index.ts
 * @description Configuration du routage SPA (Vue Router) :
 * - `/`               : Page d'accueil complète (HomeView)
 * - `/projects`       : Archive complète des projets (Entreprise vs Personnels, lazy-loaded)
 * - `/certifications` : Liste des certifications professionnelles + modale des cours (lazy-loaded)
 *
 * Comportement du scroll :
 * - Premier chargement / rafraîchissement (`START_LOCATION`) : démarre systématiquement en haut (`top: 0`).
 * - Navigation interne vers une ancre (`/#services`, `/#projets`, etc.) : défilement fluide vers la section.
 */
import { createRouter, createWebHistory, START_LOCATION } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  scrollBehavior(to, from, _savedPosition) {
    // Au premier chargement / rafraîchissement, toujours commencer tout en haut
    if (from === START_LOCATION) {
      return { top: 0, left: 0 }
    }
    if (to.hash) {
      return {
        el: to.hash,
        behavior: 'smooth',
      }
    }
    return { top: 0, left: 0, behavior: 'smooth' }
  },
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/projects',
      name: 'projects',
      component: () => import('../views/ProjectsView.vue'),
    },
    {
      path: '/certifications',
      name: 'certifications',
      component: () => import('../views/CertificationsView.vue'),
    },
  ],
})

export default router
