<script setup lang="ts">
/**
 * @file App.vue
 * @description Composant racine de l'application.
 * Orchestre la structure globale persistante sur toutes les routes :
 * - `Preloader`      : Animation cinématique 0 -> 100% au lancement initial du site
 * - `Navigation`     : Barre de navigation flottante en capsule (glassmorphism)
 * - `router-view`    : Rendu dynamique de la page active avec transition douce en fondu
 * - `Footer`         : Pied de page global
 * - `WhatsAppFab`    : Bouton d'action flottant vers WhatsApp
 * - `LoadingOverlay` : Écran de transition lors des navigations déclenchées par `useLoader()`
 */
import Navigation from './components/Navigation.vue'
import Footer from './components/Footer.vue'
import WhatsAppFab from './components/WhatsAppFab.vue'
import LoadingOverlay from './components/LoadingOverlay.vue'
import Preloader from './components/Preloader.vue'
import { useLoader } from './composables/useLoader'

const { isLoading } = useLoader()
</script>

<template>
  <div class="min-h-screen bg-surface selection:bg-primary selection:text-white">
    <Preloader />
    <Navigation />

    <router-view v-slot="{ Component }">
      <transition name="page" mode="out-in">
        <component :is="Component" />
      </transition>
    </router-view>

    <Footer />
    <WhatsAppFab />
    <LoadingOverlay :isVisible="isLoading" />
  </div>
</template>

<style>
.page-enter-active,
.page-leave-active {
  transition: opacity 0.45s cubic-bezier(0.16, 1, 0.3, 1);
}

.page-enter-from,
.page-leave-to {
  opacity: 0;
}
</style>
