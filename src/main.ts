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
