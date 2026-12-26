<script setup lang="ts">
/**
 * @file components/Navigation.vue
 * @description Barre de navigation flottante en capsule (Floating Pill Glassmorphism) :
 * - Détecte automatiquement la section active au défilement (`Intersection`/offset vertical).
 * - Affiche une ligne laser rouge de progression de lecture tout en haut de l'écran.
 * - Intègre le sélecteur de langue FR/EN avec drapeau SVG, le switch thème sombre/clair et le menu mobile.
 */
import { ref, onMounted, onUnmounted, computed, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useTheme } from '../composables/useTheme'
import { useI18n } from '../composables/useI18n'
import brandLogo from '../assets/logo.svg'

const route = useRoute()
const { isDark, toggle } = useTheme()
const { lang, t, toggleLang } = useI18n()

// États réactifs de la barre de navigation (défilement, progression de lecture, menu mobile et section active)
const scrolled = ref(false)
const scrollProgress = ref(0)
const menuOpen = ref(false)
const activeSection = ref('')

// Fonction appelée au scroll pour mettre à jour la barre de progression et détecter la section visible à l'écran
const onScroll = () => {
  scrolled.value = window.scrollY > 30
  const docHeight = document.documentElement.scrollHeight - window.innerHeight
  scrollProgress.value = docHeight > 0 ? Math.min(100, (window.scrollY / docHeight) * 100) : 0

  // Ordre exact des sections présentes de haut en bas dans HomeView.vue
  const sections = ['services', 'a-propos', 'projets', 'competences', 'parcours', 'contact']
  let current = ''

  // On vérifie quelle section a franchi le tiers supérieur de la fenêtre
  for (const id of sections) {
    const el = document.getElementById(id)
    if (el) {
      const rect = el.getBoundingClientRect()
      if (rect.top <= window.innerHeight / 2.4) {
        current = id
      }
    }
  }

  // Si on atteint tout en bas de la page, on force l'activation de la section Contact
  if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 50) {
    const contactEl = document.getElementById('contact')
    if (contactEl) {
      current = 'contact'
    }
  }

  // Tout en haut de la page, aucune sous-section n'est active (c'est le lien Accueil qui s'allume)
  if (window.scrollY < 140) {
    current = ''
  }

  activeSection.value = current
}

// Ajout et nettoyage de l'écouteur de scroll au cycle de vie du composant
onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  setTimeout(onScroll, 100)
})
onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
  document.body.style.overflow = ''
})

// On ferme automatiquement le menu mobile dès que l'utilisateur navigue vers une nouvelle route ou ancre
watch(
  () => route.fullPath,
  () => {
    menuOpen.value = false
  },
)

// On bloque le scroll de la page derrière le menu mobile lorsqu'il est ouvert
watch(menuOpen, (open) => {
  document.body.style.overflow = open ? 'hidden' : ''
})

// Liste des liens de navigation générée dynamiquement selon la langue active (FR/EN)
const links = computed(() => [
  { label: t.value.nav.home, href: '/' },
  { label: t.value.nav.services, href: '/#services' },
  { label: t.value.nav.about, href: '/#a-propos' },
  { label: t.value.nav.projects, href: '/#projets' },
  { label: t.value.nav.skills, href: '/#competences' },
  { label: t.value.nav.path, href: '/#parcours' },
  { label: t.value.nav.certifications, href: '/certifications' },
])

// Vérifie si un lien de la navbar doit être affiché comme actif (souligné en rouge)
const isLinkActive = (href: string) => {
  if (href === '/') {
    return route.path === '/' && activeSection.value === ''
  }
  if (href.startsWith('/#')) {
    return route.path === '/' && activeSection.value === href.split('#')[1]
  }
  return route.path === href
}

// Remonte doucement tout en haut si l'utilisateur clique sur Accueil alors qu'il est déjà sur "/"
const scrollToTopIfHome = (href: string) => {
  if (href === '/' && route.path === '/') {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
}
</script>

<template>
  <header class="fixed top-0 left-0 w-full z-[100] px-4 sm:px-6 lg:px-10 pt-3 sm:pt-4 pointer-events-none">
    <!-- Backdrop dimming behind open mobile menu -->
    <div
      v-if="menuOpen"
      @click="menuOpen = false"
      class="lg:hidden fixed inset-0 bg-black/45 backdrop-blur-[3px] pointer-events-auto animate-fadeIn"
    ></div>

    <!-- Top laser reading progress bar -->
    <div
      v-if="scrolled"
      class="fixed top-0 left-0 h-[2px] bg-primary shadow-[0_0_10px_#E31B23] transition-[width] duration-75 z-[110]"
      :style="{ width: scrollProgress + '%' }"
    ></div>

    <!-- Floating Glassmorphism Pill Container -->
    <nav
      class="nav-pill relative z-10 pointer-events-auto max-w-[1340px] mx-auto w-full rounded-full px-3.5 sm:px-5 py-2.5 flex items-center justify-between gap-4 transition-all duration-500"
      :class="scrolled ? 'scale-[0.99]' : 'scale-100'"
    >
      <!-- Left: Brand Logo + Name -->
      <router-link
        to="/"
        @click="scrollToTopIfHome('/')"
        class="group flex items-center gap-2.5 font-heading font-bold text-xl tracking-tight text-on-surface hover:text-primary transition-colors shrink-0 pl-1"
      >
        <img
          :src="brandLogo"
          alt="JB Dev Logo"
          class="w-9 h-9 rounded-full shadow-sm group-hover:scale-105 transition-transform duration-300"
        />
        <span>John<span class="text-primary">.</span></span>
      </router-link>

      <!-- Center: Desktop Navigation Links -->
      <div class="hidden xl:flex items-center gap-6">
        <router-link
          v-for="link in links"
          :key="link.href"
          :to="link.href"
          @click="scrollToTopIfHome(link.href)"
          class="text-[13.5px] font-medium transition-colors duration-300 relative py-1 whitespace-nowrap"
          :class="
            isLinkActive(link.href)
              ? 'text-primary font-semibold'
              : 'text-on-surface/80 hover:text-primary'
          "
        >
          {{ link.label }}
          <span
            v-if="isLinkActive(link.href)"
            class="absolute -bottom-0.5 left-0 w-full h-[1.8px] bg-primary rounded-full"
          ></span>
        </router-link>
      </div>

      <!-- Compact Desktop Links for lg (1024-1279px) -->
      <div class="hidden lg:flex xl:hidden items-center gap-4">
        <router-link
          v-for="link in links"
          :key="link.href + '-lg'"
          :to="link.href"
          @click="scrollToTopIfHome(link.href)"
          class="text-xs font-medium transition-colors duration-300 relative py-1 whitespace-nowrap"
          :class="
            isLinkActive(link.href)
              ? 'text-primary font-semibold'
              : 'text-on-surface/80 hover:text-primary'
          "
        >
          {{ link.label }}
          <span
            v-if="isLinkActive(link.href)"
            class="absolute -bottom-0.5 left-0 w-full h-[1.8px] bg-primary rounded-full"
          ></span>
        </router-link>
      </div>

      <!-- Right: Language with flag + Theme toggle + Pill CTA -->
      <div class="hidden lg:flex items-center gap-2.5 shrink-0">
        <!-- Language selector with crisp SVG flag -->
        <button
          type="button"
          @click="toggleLang"
          class="h-9 px-3 rounded-full flex items-center gap-2 hover:bg-primary/10 transition-all duration-300 text-xs font-bold uppercase tracking-wider text-on-surface cursor-pointer"
          :title="lang === 'fr' ? 'Switch to English' : 'Passer au Français'"
        >
          <!-- FR Flag SVG -->
          <svg v-if="lang === 'fr'" class="w-4 h-3 rounded-[2px] shadow-xs shrink-0" viewBox="0 0 3 2">
            <rect width="1" height="2" x="0" fill="#002395" />
            <rect width="1" height="2" x="1" fill="#FFFFFF" />
            <rect width="1" height="2" x="2" fill="#ED2939" />
          </svg>
          <!-- GB Flag SVG -->
          <svg v-else class="w-4 h-3 rounded-[2px] shadow-xs shrink-0" viewBox="0 0 60 30">
            <rect width="60" height="30" fill="#012169" />
            <path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" stroke-width="6" />
            <path d="M0,0 L60,30 M60,0 L0,30" stroke="#C8102E" stroke-width="3" />
            <path d="M30,0 v30 M0,15 h60" stroke="#fff" stroke-width="10" />
            <path d="M30,0 v30 M0,15 h60" stroke="#C8102E" stroke-width="6" />
          </svg>
          <span>{{ lang }}</span>
          <span class="text-[10px] opacity-60">▾</span>
        </button>

        <!-- Theme toggle -->
        <button
          type="button"
          @click="toggle"
          class="w-9 h-9 rounded-full flex items-center justify-center border border-surface hover:border-primary/40 transition-all duration-300 hover:scale-105 cursor-pointer"
          :title="isDark ? 'Mode clair' : 'Mode sombre'"
        >
          <span v-if="isDark" class="text-sm">☀️</span>
          <span v-else class="text-sm">🌙</span>
        </button>

        <!-- High-contrast Capsule CTA Button -->
        <router-link
          to="/#contact"
          class="nav-cta-pill text-xs sm:text-sm font-semibold px-6 py-2.5 rounded-full transition-all duration-300 hover:shadow-lg hover:shadow-primary/25"
        >
          {{ t.nav.cta }}
        </router-link>
      </div>

      <!-- Mobile / Tablet (< lg): lang + theme + hamburger inside the pill -->
      <div class="lg:hidden flex items-center gap-2">
        <button
          type="button"
          @click="toggleLang"
          class="h-8 px-2.5 rounded-full flex items-center gap-1.5 border border-surface text-[11px] font-bold uppercase text-on-surface"
        >
          <span>{{ lang === 'fr' ? '🇫🇷' : '🇬🇧' }}</span>
          <span>{{ lang }}</span>
        </button>
        <button
          type="button"
          @click="toggle"
          class="w-8 h-8 rounded-full flex items-center justify-center border border-surface"
        >
          <span v-if="isDark" class="text-sm">☀️</span>
          <span v-else class="text-sm">🌙</span>
        </button>
        <button
          type="button"
          @click="menuOpen = !menuOpen"
          class="w-9 h-9 rounded-full flex flex-col items-center justify-center gap-1.5 hover:bg-primary/10 transition-colors"
          aria-label="Menu"
        >
          <span
            class="w-5 h-0.5 bg-current text-on-surface transition-all duration-300"
            :class="menuOpen ? 'rotate-45 translate-y-2' : ''"
          ></span>
          <span
            class="w-5 h-0.5 bg-current text-on-surface transition-all duration-300"
            :class="menuOpen ? 'opacity-0' : ''"
          ></span>
          <span
            class="w-5 h-0.5 bg-current text-on-surface transition-all duration-300"
            :class="menuOpen ? '-rotate-45 -translate-y-2' : ''"
          ></span>
        </button>
      </div>
    </nav>

    <!-- Floating Mobile Dropdown Card -->
    <div
      v-if="menuOpen"
      class="lg:hidden relative z-10 pointer-events-auto nav-mobile-panel max-w-[1340px] mx-auto mt-2.5 rounded-3xl p-4 flex flex-col gap-1.5 animate-fadeIn max-h-[calc(100dvh-5.5rem)] overflow-y-auto"
    >
      <router-link
        v-for="link in links"
        :key="link.href + '-m'"
        :to="link.href"
        @click="menuOpen = false; scrollToTopIfHome(link.href)"
        class="font-heading text-base py-3 px-4 rounded-2xl transition-all duration-200 flex items-center justify-between border"
        :class="
          isLinkActive(link.href)
            ? 'text-primary bg-primary/12 border-primary/30 font-bold'
            : 'text-on-surface font-semibold border-transparent hover:text-primary hover:bg-primary/5'
        "
      >
        <span>{{ link.label }}</span>
        <span
          v-if="isLinkActive(link.href)"
          class="w-2 h-2 rounded-full bg-primary shadow-[0_0_8px_#E31B23]"
        ></span>
        <span v-else class="text-xs text-on-muted/60">→</span>
      </router-link>

      <router-link
        to="/#contact"
        @click="menuOpen = false"
        class="bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/25 mt-2 text-center font-heading text-sm font-bold py-3.5 rounded-full transition-all duration-300"
      >
        {{ t.nav.cta }}
      </router-link>
    </div>
  </header>
</template>
