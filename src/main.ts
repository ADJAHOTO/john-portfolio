/**
 * @file main.ts
 * @description Point d'entrée principal de l'application Vue 3 (Portfolio JB Dev).
 * Initialise les styles globaux Tailwind CSS v4, Pinia, Vue Router et force le retour
 * en haut de page (`top: 0`) à chaque rechargement initial du navigateur.
 */
import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'
import router from './router'

import App from './App.vue'

// Toujours démarrer tout en haut de la page lors d'un chargement / rafraîchissement
if ('scrollRestoration' in history) {
  history.scrollRestoration = 'manual'
}
if (window.location.hash) {
  history.replaceState(null, '', window.location.pathname + window.location.search)
}
window.scrollTo(0, 0)

const app = createApp(App)

app.use(createPinia())
app.use(router)

router.isReady().then(() => {
  window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior })
})

app.mount('#app')
