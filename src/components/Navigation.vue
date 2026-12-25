<script setup lang="ts">
import { ref, onMounted, onUnmounted, computed } from 'vue'
import { useRoute } from 'vue-router'
import { useTheme } from '../composables/useTheme'
import { useI18n } from '../composables/useI18n'
import brandLogo from '../assets/logo.svg'

const route = useRoute()
const { isDark, toggle } = useTheme()
const { lang, t, toggleLang } = useI18n()
const scrolled = ref(false)
const menuOpen = ref(false)
const activeSection = ref('')

const onScroll = () => { 
  scrolled.value = window.scrollY > 50

  const sections = ['a-propos', 'projets', 'competences', 'parcours', 'contact']
  let current = ''

  for (const id of sections) {
    const el = document.getElementById(id)
    if (el) {
      const rect = el.getBoundingClientRect()
      if (rect.top <= window.innerHeight / 2.5) {
        current = id
      }
    }
  }

  // Handle bottom of page
  if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 50) {
    const contactEl = document.getElementById('contact')
    if (contactEl) {
      current = 'contact'
    }
  }

  // Handle very top of page
  if (window.scrollY < 100) {
    current = ''
  }

  activeSection.value = current
}

onMounted(() => {
  window.addEventListener('scroll', onScroll)
  setTimeout(onScroll, 100) // Initial check
})
onUnmounted(() => window.removeEventListener('scroll', onScroll))

const links = computed(() => [
  { label: t.value.nav.about, href: '/#a-propos' },
  { label: t.value.nav.projects, href: '/#projets' },
  { label: t.value.nav.certifications, href: '/certifications' },
  { label: t.value.nav.skills, href: '/#competences' },
  { label: t.value.nav.path, href: '/#parcours' },
  { label: t.value.nav.contact, href: '/#contact' },
])

const isLinkActive = (href: string) => {
  if (href.startsWith('/#')) {
    return route.path === '/' && activeSection.value === href.split('#')[1]
  }
  return route.path === href
}
</script>

<template>
  <nav
    class="fixed top-0 left-0 w-full z-[100] transition-all duration-500"
    :class="scrolled
      ? 'py-3 nav-bg backdrop-blur-xl shadow-lg shadow-black/10 border-b border-surface'
      : 'py-5 bg-transparent'"
  >
    <div class="max-w-[1536px] mx-auto px-6 lg:px-12 w-full flex items-center justify-between">
      <router-link to="/" class="group flex items-center gap-2.5 font-heading font-bold text-xl tracking-tight text-on-surface hover:text-primary transition-colors">
        <img
          :src="brandLogo"
          alt="JB Dev Logo"
          class="w-9 h-9 rounded-lg shadow-sm group-hover:scale-105 transition-transform duration-300"
        />
        <span>John<span class="text-primary">.</span></span>
      </router-link>

      <!-- Desktop links -->
      <div class="hidden md:flex items-center gap-8">
        <router-link
          v-for="link in links" :key="link.label"
          :to="link.href"
          class="text-sm transition-colors duration-300 font-medium relative"
          :class="[
            isLinkActive(link.href)
              ? 'text-primary'
              : 'text-on-muted hover:text-on-surface'
          ]"
        >
          {{ link.label }}
          <span
            v-if="isLinkActive(link.href)"
            class="absolute -bottom-1 left-0 w-full h-[2px] bg-primary rounded-full"
          ></span>
        </router-link>

        <div class="flex items-center gap-2">
          <!-- Language toggle -->
          <button
            @click="toggleLang"
            class="h-10 px-3 rounded-full flex items-center justify-center border border-surface card-bg hover:border-primary/30 transition-all duration-300 hover:scale-110 text-xs font-bold uppercase tracking-widest text-on-surface"
            :title="lang === 'fr' ? 'Switch to English' : 'Passer au Français'"
          >
            {{ lang }}
          </button>

          <!-- Theme toggle -->
          <button
            @click="toggle"
            class="w-10 h-10 rounded-full flex items-center justify-center border border-surface card-bg hover:border-primary/30 transition-all duration-300 hover:scale-110"
            :title="isDark ? 'Mode clair' : 'Mode sombre'"
          >
            <span v-if="isDark" class="text-lg">☀️</span>
            <span v-else class="text-lg">🌙</span>
          </button>
        </div>

        <router-link to="/#contact" class="text-sm font-semibold bg-primary hover:bg-primary/80 text-white px-5 py-2.5 rounded-full transition-all duration-300 hover:shadow-lg hover:shadow-primary/20">
          {{ t.nav.cta }}
        </router-link>
      </div>

      <!-- Mobile: lang + theme + hamburger -->
      <div class="md:hidden flex items-center gap-3">
        <button @click="toggleLang" class="h-9 px-2 rounded-full flex items-center justify-center border border-surface card-bg text-[10px] font-bold uppercase tracking-widest text-on-surface">
          {{ lang }}
        </button>
        <button @click="toggle" class="w-9 h-9 rounded-full flex items-center justify-center border border-surface card-bg">
          <span v-if="isDark" class="text-base">☀️</span>
          <span v-else class="text-base">🌙</span>
        </button>
        <button @click="menuOpen = !menuOpen" class="flex flex-col gap-1.5 p-2">
          <span class="w-6 h-0.5 bg-current text-on-surface transition-all" :class="menuOpen ? 'rotate-45 translate-y-2' : ''"></span>
          <span class="w-6 h-0.5 bg-current text-on-surface transition-all" :class="menuOpen ? 'opacity-0' : ''"></span>
          <span class="w-4 h-0.5 bg-current text-on-surface transition-all" :class="menuOpen ? '-rotate-45 -translate-y-2 w-6' : ''"></span>
        </button>
      </div>
    </div>

    <!-- Mobile menu -->
    <div
      v-if="menuOpen"
      class="md:hidden absolute top-full left-0 w-full bg-surface border-b border-surface py-6 px-6 flex flex-col gap-4 animate-fadeIn"
    >
      <router-link
        v-for="link in links" :key="link.label"
        :to="link.href"
        @click="menuOpen = false"
        class="text-lg font-medium py-2 transition-colors duration-300"
        :class="[
          isLinkActive(link.href)
            ? 'text-primary'
            : 'text-on-muted hover:text-on-surface'
        ]"
      >{{ link.label }}</router-link>
    </div>
  </nav>
</template>
