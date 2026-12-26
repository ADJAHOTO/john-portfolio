<script setup lang="ts">
/**
 * @file components/Preloader.vue
 * @description Écran de chargement cinématique futuriste affiché au démarrage du portfolio :
 * - Progression fluide de 0 à 100% pilotée par `requestAnimationFrame` avec courbe d'accélération cubique.
 * - Anneau SVG lumineux, filigrane monumental « PORTFOLIO », égaliseur animé et télémétrie HUD.
 * - Sortie par rideau coulissant vers le haut (`translateY(-102%)`) puis démontage du DOM.
 */
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useI18n } from '../composables/useI18n'
import brandLogo from '../assets/logo.svg'

const emit = defineEmits<{
  (e: 'complete'): void
}>()

const { t } = useI18n()

// États réactifs pilotant le compteur (0 -> 100), l'animation de sortie et le masquage final
const progress = ref(0)
const isExiting = ref(false)
const isHidden = ref(false)

// Calcul géométrique de l'arc SVG pour remplir progressivement le cercle rouge selon le pourcentage
const radius = 78
const circumference = 2 * Math.PI * radius
const strokeDashoffset = computed(
  () => circumference - (progress.value / 100) * circumference,
)

let rafId = 0

// Lance l'animation du compteur à l'ouverture du site et déclenche le rideau montant à 100%
onMounted(() => {
  window.scrollTo(0, 0)
  document.body.style.overflow = 'hidden'
  const duration = 2000 // Durée totale du chargement en millisecondes (2s)
  const start = performance.now()

  // Fonction exécutée à chaque frame (60 fps) pour faire évoluer le compteur de façon fluide
  const tick = (now: number) => {
    const elapsed = now - start
    const raw = Math.min(elapsed / duration, 1)
    // Courbe d'accélération/décélération cubique (easeInOutCubic)
    const eased = raw < 0.5 ? 4 * raw * raw * raw : 1 - Math.pow(-2 * raw + 2, 3) / 2
    progress.value = Math.round(eased * 100)

    if (raw < 1) {
      rafId = requestAnimationFrame(tick)
    } else {
      // Une fois à 100%, on lève le rideau puis on retire complètement le preloader du DOM
      progress.value = 100
      setTimeout(() => {
        isExiting.value = true
        document.body.style.overflow = ''
        setTimeout(() => {
          isHidden.value = true
          emit('complete')
        }, 900)
      }, 240)
    }
  }

  rafId = requestAnimationFrame(tick)
})

// Sécurité : on annule l'animation et on rétablit le scroll si le composant est détruit
onUnmounted(() => {
  cancelAnimationFrame(rafId)
  document.body.style.overflow = ''
})
</script>

<template>
  <div
    v-if="!isHidden"
    class="preloader-curtain fixed inset-0 min-h-[100dvh] z-[10000] flex flex-col justify-between bg-[#050505] text-white select-none overflow-hidden"
    :class="{ 'is-exiting': isExiting }"
  >
    <!-- Subtle cyber grid & red radial glow -->
    <div class="preloader-grid absolute inset-0 pointer-events-none"></div>
    <div
      class="absolute inset-0 pointer-events-none"
      style="background: radial-gradient(circle at 50% 50%, rgba(227, 27, 35, 0.12), transparent 60%)"
    ></div>

    <!-- Giant background watermark text (like PORTFOLIO) -->
    <div
      class="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden"
      aria-hidden="true"
    >
      <span
        class="font-heading font-black uppercase tracking-tighter text-white/[0.03] whitespace-nowrap"
        style="font-size: clamp(6rem, 21vw, 22rem); line-height: 1"
      >
        PORTFOLIO
      </span>
    </div>

    <!-- Top HUD bar -->
    <div class="relative z-10 flex items-center justify-between px-6 md:px-12 pt-6 md:pt-8">
      <div class="flex items-center gap-3">
        <img :src="brandLogo" alt="JB." class="w-8 h-8 rounded-lg" />
        <span class="font-mono text-[11px] uppercase tracking-[0.25em] text-white/60">
          JB.DEV <span class="text-primary">//</span> SYS.2026
        </span>
      </div>
      <div class="flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] text-white/50">
        <span class="w-2 h-2 rounded-full bg-primary animate-ping"></span>
        <span>ONLINE</span>
      </div>
    </div>

    <!-- Center circular progress ring + counter + equalizer bars -->
    <div class="relative z-10 flex flex-col items-center justify-center my-auto">
      <div class="relative w-44 h-44 md:w-48 md:h-48 flex items-center justify-center">
        <!-- SVG Progress Ring -->
        <svg class="w-full h-full -rotate-90" viewBox="0 0 180 180">
          <!-- Track circle -->
          <circle
            cx="90"
            cy="90"
            :r="radius"
            fill="none"
            stroke="rgba(255, 255, 255, 0.08)"
            stroke-width="2"
          />
          <!-- Animated glowing red arc -->
          <circle
            cx="90"
            cy="90"
            :r="radius"
            fill="none"
            stroke="#E31B23"
            stroke-width="2.8"
            stroke-linecap="round"
            :stroke-dasharray="circumference"
            :stroke-dashoffset="strokeDashoffset"
            class="progress-arc"
          />
        </svg>

        <!-- Glowing top dot on ring -->
        <span
          class="absolute top-2.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-primary shadow-[0_0_10px_#E31B23]"
        ></span>

        <!-- Counter number + label -->
        <div class="absolute inset-0 flex flex-col items-center justify-center">
          <span
            class="font-heading font-extrabold text-4xl md:text-5xl tracking-tight text-white tabular-nums"
          >
            {{ progress }}
          </span>
          <span
            class="text-[9px] md:text-[10px] font-semibold uppercase tracking-[0.32em] text-white/45 mt-1.5"
          >
            {{ t.preloader.loading }}
          </span>
        </div>
      </div>

      <!-- Animated red equalizer bars below circle -->
      <div class="flex items-end gap-1 h-4 mt-5">
        <span
          v-for="bar in 5"
          :key="bar"
          class="w-1 bg-primary rounded-full eq-bar"
          :style="`animation-delay: ${bar * 0.12}s`"
        ></span>
      </div>
    </div>

    <!-- Bottom HUD bar -->
    <div class="relative z-10 px-5 sm:px-6 md:px-12 pb-5 sm:pb-6 md:pb-8">
      <div class="flex flex-col sm:flex-row items-center justify-between gap-1.5 sm:gap-4 text-center sm:text-left text-[9.5px] sm:text-[10px] md:text-xs font-mono uppercase tracking-[0.18em] sm:tracking-[0.22em] text-white/45">
        <span>{{ t.preloader.role }}</span>
        <span>{{ t.preloader.location }} — © 2026</span>
      </div>

      <!-- Bottom ultra-thin laser progress line -->
      <div class="mt-4 h-[2px] w-full bg-white/5 overflow-hidden rounded-full">
        <div
          class="h-full bg-gradient-to-r from-primary/60 via-primary to-[#ff6b70] shadow-[0_0_12px_#E31B23] transition-all duration-75"
          :style="{ width: progress + '%' }"
        ></div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.preloader-curtain {
  transition:
    transform 0.88s cubic-bezier(0.76, 0, 0.24, 1),
    border-bottom-left-radius 0.88s ease,
    border-bottom-right-radius 0.88s ease;
  box-shadow: 0 12px 60px rgba(227, 27, 35, 0.25);
}

.preloader-curtain.is-exiting {
  transform: translateY(-102%);
  border-bottom-left-radius: 36px;
  border-bottom-right-radius: 36px;
}

.preloader-grid {
  background-image:
    linear-gradient(to right, rgba(255, 255, 255, 0.025) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(255, 255, 255, 0.025) 1px, transparent 1px);
  background-size: 64px 64px;
  mask-image: radial-gradient(circle at 50% 50%, #000 30%, transparent 85%);
  -webkit-mask-image: radial-gradient(circle at 50% 50%, #000 30%, transparent 85%);
}

.progress-arc {
  filter: drop-shadow(0 0 8px rgba(227, 27, 35, 0.65));
  transition: stroke-dashoffset 0.06s linear;
}

.eq-bar {
  height: 4px;
  animation: eqPulse 0.85s ease-in-out infinite;
}

@keyframes eqPulse {
  0%,
  100% {
    height: 4px;
    opacity: 0.35;
  }
  50% {
    height: 16px;
    opacity: 1;
  }
}
</style>
