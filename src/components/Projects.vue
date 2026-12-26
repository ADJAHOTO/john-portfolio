<script setup lang="ts">
/**
 * @file components/Projects.vue
 * @description Vitrine des 3 projets phares sur la page d'accueil, présentés façon « Études de cas »
 * avec disposition alternée gauche/droite, maquette de fenêtre navigateur, métadonnées structurées
 * et bouton de navigation vers l'archive complète (`/projects`).
 */
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useScrollReveal } from '../composables/useScrollReveal'
import { useI18n } from '../composables/useI18n'
import { useLoader } from '../composables/useLoader'
import osonsImage from '../assets/Projects/osons.png'
import ktalentImage from '../assets/Projects/talent.png'
import pharmafinderImage from '../assets/Projects/pharmafinder.png'

const sectionRef = ref<HTMLElement | null>(null)
useScrollReveal(sectionRef)
const { lang, t } = useI18n()
const router = useRouter()
const { showLoader, hideLoader } = useLoader()

// Fonction qui affiche l'animation de transition puis redirige vers la page de tous les projets
const navigateToAllProjects = () => {
  showLoader()
  setTimeout(() => {
    router.push('/projects').then(() => {
      setTimeout(hideLoader, 300)
    })
  }, 900)
}

// Liste des 3 projets phares mis en avant sous forme d'études de cas sur la page d'accueil
const projects = computed(() => [
  {
    num: '01',
    title: 'K-Talent',
    category: t.value.projects.items.ktalent.category,
    description: t.value.projects.items.ktalent.description,
    client: 'Kapital Human & Conseils',
    period: '2025 - 2026',
    domain: 'talent.kapitalhc.com',
    tags: ['Vue.js', 'Pinia', 'FastAPI', 'TypeScript', 'Tailwind CSS', 'PostgreSQL', 'Docker'],
    image: ktalentImage,
    type: 'company' as const,
    link: 'https://talent.kapitalhc.com',
  },
  {
    num: '02',
    title: 'Osons',
    category: t.value.projects.items.osons.category,
    description: t.value.projects.items.osons.description,
    client: 'Osons Bénin · Entreprise',
    period: '2025 - 2026',
    domain: 'osonsbenin.org',
    tags: ['Vue.js', 'Pinia', 'FastAPI', 'Tailwind CSS', 'PostgreSQL', 'Docker'],
    image: osonsImage,
    type: 'company' as const,
    link: 'https://osonsbenin.org/',
  },
  {
    num: '03',
    title: 'PharmaFinder Bénin',
    category: t.value.projects.items.pharmafinder.category,
    description: t.value.projects.items.pharmafinder.description,
    client: lang.value === 'fr' ? 'Réalisation personnelle' : 'Personal Build',
    period: '2026',
    domain: 'pharmafinder-benin.vercel.app',
    tags: ['React', 'TypeScript', 'Express', 'Tailwind CSS', 'PostgreSQL', 'Docker'],
    image: pharmafinderImage,
    type: 'personal' as const,
    link: 'https://pharmafinder-benin.vercel.app/',
  },
])
</script>

<template>
  <section
    ref="sectionRef"
    id="projets"
    class="scroll-mt-24 py-20 sm:py-28 px-4 sm:px-6 lg:px-12 bg-surface relative overflow-hidden"
  >
    <div
      class="absolute bottom-0 left-0 w-[500px] h-[500px] pointer-events-none"
      style="
        background: radial-gradient(ellipse at bottom left, rgba(227, 27, 35, 0.06), transparent 70%);
        border-radius: 50%;
      "
    ></div>

    <div class="max-w-[1536px] mx-auto w-full relative z-10">
      <!-- Header -->
      <div class="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
        <div data-reveal="up">
          <div class="inline-flex items-center gap-2.5 mb-3">
            <span class="w-6 h-[2px] bg-primary"></span>
            <span class="font-mono text-xs font-bold uppercase tracking-[0.25em] text-primary">
              {{ t.projects.title }}
            </span>
          </div>
          <h2 class="font-heading font-bold text-3xl sm:text-4xl md:text-5xl text-on-surface">
            {{ t.projects.subtitle }}
          </h2>
        </div>
        <p data-reveal="up" data-delay="1" class="text-on-muted max-w-md text-sm md:text-base leading-relaxed">
          {{ t.projects.description }}
        </p>
      </div>

      <!-- Case Study Showcase Cards (alternating futuristic layout) -->
      <div class="space-y-10">
        <article
          v-for="(project, i) in projects"
          :key="project.title"
          data-reveal="up"
          :data-delay="i + 1"
          class="case-card group card-bg border border-surface rounded-3xl p-5 sm:p-6 md:p-8 lg:p-10 transition-all duration-500 hover:border-primary/35"
        >
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <!-- Browser Mockup Image (7 cols, alternates side on desktop) -->
            <a
              :href="project.link"
              target="_blank"
              rel="noopener noreferrer"
              class="lg:col-span-7 block rounded-2xl overflow-hidden border border-surface bg-[#0c0c0c] shadow-2xl relative"
              :class="i % 2 === 1 ? 'lg:order-2' : 'lg:order-1'"
            >
              <!-- Futuristic Browser Top Bar -->
              <div class="px-4 py-2.5 bg-[#121212] border-b border-white/10 flex items-center justify-between">
                <div class="flex items-center gap-1.5">
                  <span class="w-2.5 h-2.5 rounded-full bg-primary/80"></span>
                  <span class="w-2.5 h-2.5 rounded-full bg-white/20"></span>
                  <span class="w-2.5 h-2.5 rounded-full bg-white/20"></span>
                </div>
                <span class="font-mono text-[10px] text-white/50 tracking-wider truncate max-w-[140px] sm:max-w-[220px]">
                  https://{{ project.domain }}
                </span>
                <span class="font-mono text-[10px] text-primary">LIVE ↗</span>
              </div>

              <!-- Project Screenshot -->
              <div class="aspect-video overflow-hidden relative">
                <img
                  :src="project.image"
                  :alt="project.title"
                  class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div
                  class="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60 group-hover:opacity-30 transition-opacity"
                ></div>
              </div>
            </a>

            <!-- Case Study Details (5 cols) -->
            <div
              class="lg:col-span-5 flex flex-col justify-between"
              :class="i % 2 === 1 ? 'lg:order-1' : 'lg:order-2'"
            >
              <div>
                <!-- Index + Case study badge -->
                <div class="flex flex-wrap items-center gap-3 mb-4">
                  <span class="font-mono text-sm font-bold text-primary">
                    // {{ project.num }}
                  </span>
                  <span
                    class="text-[10px] font-mono font-bold uppercase tracking-widest px-3 py-1 rounded-full border"
                    :class="
                      project.type === 'company'
                        ? 'badge-bg text-primary'
                        : 'tag-bg border-surface'
                    "
                  >
                    {{
                      project.type === 'company'
                        ? t.projects.types.company
                        : t.projects.types.personal
                    }}
                  </span>
                </div>

                <span class="text-xs font-semibold uppercase tracking-wider text-primary">
                  {{ project.category }}
                </span>

                <div class="flex items-start justify-between gap-4 mt-1.5 mb-4">
                  <h3
                    class="font-heading font-extrabold text-2xl md:text-3xl text-on-surface group-hover:text-primary transition-colors"
                  >
                    {{ project.title }}
                  </h3>
                  <a
                    :href="project.link"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="shrink-0 inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:underline mt-2"
                  >
                    {{ lang === 'fr' ? 'Voir démo' : 'Live Demo' }} ↗
                  </a>
                </div>

                <p class="text-sm md:text-base text-on-muted leading-relaxed mb-6">
                  {{ project.description }}
                </p>

                <!-- Structured Metadata Grid (like primael.info case studies) -->
                <div class="grid grid-cols-2 sm:grid-cols-3 gap-3 py-3.5 sm:py-4 px-4 rounded-2xl bg-surface-2/70 border border-surface mb-6">
                  <div class="col-span-2 sm:col-span-1">
                    <div class="font-mono text-[9px] uppercase tracking-widest text-on-muted">
                      {{ lang === 'fr' ? 'CONTEXTE' : 'CONTEXT' }}
                    </div>
                    <div class="text-xs font-heading font-bold text-on-surface mt-0.5 sm:truncate">
                      {{ project.client }}
                    </div>
                  </div>
                  <div>
                    <div class="font-mono text-[9px] uppercase tracking-widest text-on-muted">
                      {{ lang === 'fr' ? 'PÉRIODE' : 'YEAR' }}
                    </div>
                    <div class="text-xs font-heading font-bold text-on-surface mt-0.5">
                      {{ project.period }}
                    </div>
                  </div>
                  <div>
                    <div class="font-mono text-[9px] uppercase tracking-widest text-on-muted">
                      {{ lang === 'fr' ? 'VILLE' : 'CITY' }}
                    </div>
                    <div class="text-xs font-heading font-bold text-on-surface mt-0.5">
                      Cotonou
                    </div>
                  </div>
                </div>
              </div>

              <!-- Stack Tags -->
              <div class="flex flex-wrap gap-2">
                <span
                  v-for="tag in project.tags"
                  :key="tag"
                  class="text-[11px] font-medium tag-bg px-3 py-1 rounded-full"
                >
                  {{ tag }}
                </span>
              </div>
            </div>
          </div>
        </article>
      </div>

      <!-- CTA to all 8 projects -->
      <div class="mt-16 flex justify-center" data-reveal="up" data-delay="4">
        <button
          @click="navigateToAllProjects"
          class="cta-btn group relative futuristic-glass border font-semibold w-full sm:w-auto justify-center px-6 sm:px-10 py-3.5 sm:py-4 rounded-full transition-all duration-300 hover:-translate-y-1 flex items-center gap-3 overflow-hidden cursor-pointer text-on-surface hover:border-primary/50"
        >
          <span
            class="absolute inset-0 bg-primary opacity-0 group-hover:opacity-10 transition-opacity duration-300 rounded-full"
          ></span>
          <span class="relative">{{ t.projects.seeAll }}</span>
          <span class="relative font-mono text-xs text-primary px-2 py-0.5 rounded-full badge-bg border">
            08
          </span>
          <span class="relative group-hover:translate-x-1.5 transition-transform duration-300 text-primary">
            →
          </span>
        </button>
      </div>
    </div>
  </section>
</template>

<style scoped>
.case-card:hover {
  box-shadow:
    0 28px 60px rgba(227, 27, 35, 0.08),
    0 8px 24px rgba(0, 0, 0, 0.14);
}
</style>
