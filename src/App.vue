<script setup lang="ts">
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
