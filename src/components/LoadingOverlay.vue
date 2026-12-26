<script setup lang="ts">
/**
 * @file components/LoadingOverlay.vue
 * @description Écran de chargement intermédiaire affiché lors des transitions inter-vues
 * pilotées par le composable `useLoader()`.
 */
import { useI18n } from '../composables/useI18n'
import brandLogo from '../assets/logo.svg'

defineProps<{
  isVisible: boolean
}>()

const { t } = useI18n()
</script>

<template>
  <transition name="fade-overlay">
    <div
      v-if="isVisible"
      class="fixed inset-0 z-[999] flex flex-col items-center justify-center bg-[#060606]/95 backdrop-blur-2xl"
    >
      <div class="relative flex items-center justify-center w-24 h-24 mb-6">
        <span class="absolute inset-0 border border-white/10 rounded-full"></span>
        <span
          class="absolute inset-0 border-2 border-primary rounded-full border-t-transparent border-l-transparent animate-spin"
        ></span>
        <img :src="brandLogo" alt="JB." class="w-11 h-11 rounded-xl shadow-lg" />
      </div>
      <p class="font-mono text-xs text-white/70 tracking-[0.35em] uppercase animate-pulse">
        {{ t.Loading }}
      </p>
    </div>
  </transition>
</template>

<style scoped>
.fade-overlay-enter-active,
.fade-overlay-leave-active {
  transition:
    opacity 0.45s cubic-bezier(0.16, 1, 0.3, 1),
    backdrop-filter 0.45s ease;
}

.fade-overlay-enter-from,
.fade-overlay-leave-to {
  opacity: 0;
  backdrop-filter: blur(0px);
}
</style>
