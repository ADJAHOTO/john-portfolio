<script setup lang="ts">
/**
 * @file views/ProjectsView.vue
 * @description Page dédiée `/projects` regroupant l'ensemble des réalisations du portfolio.
 * Sépare clairement deux catégories filtrables :
 * - `company`  : Projets réalisés en entreprise (ex: K-Talent, Osons)
 * - `personal` : Réalisations personnelles (ex: PharmaFinder Bénin, DocTranslator, ShopVerse...)
 *
 * Pour ajouter un projet :
 * 1. Placer sa capture dans `src/assets/Projects/` et l'importer ci-dessous.
 * 2. Ajouter ses textes FR/EN dans `src/composables/useI18n.ts` (`projects.items.<cle>`).
 * 3. Ajouter l'entrée correspondante dans le tableau `allProjects`.
 */
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from '../composables/useI18n'
import ktalentImage from '../assets/Projects/talent.png'
import osonsImage from '../assets/Projects/osons.png'
import shopverseImage from '../assets/Projects/shopverse.png'
import taskflowImage from '../assets/Projects/taskflow.png'
import beningastroImage from '../assets/Projects/beningastro.png'
import linguaiaImage from '../assets/Projects/linguaai.png'
import pharmafinderImage from '../assets/Projects/pharmafinder.png'
import docTranslatorImage from '../assets/Projects/doctranslator.png'

const router = useRouter()
const { lang, t } = useI18n()

// Fonction qui redirige l'utilisateur vers la page d'accueil
const backHome = () => {
  router.push('/')
}

// Type permettant de distinguer un projet d'entreprise d'une réalisation personnelle
type ProjectType = 'company' | 'personal'

// Filtre actif sélectionné par l'utilisateur ('all' | 'company' | 'personal')
const activeFilter = ref<'all' | ProjectType>('personal')

// On récupère le domaine du lien pour l'affichage dans la barre du navigateur simulé
const getDomain = (url: string) => {
  if (!url || url === '#') return 'staging.jbdev.app'
  try {
    return new URL(url).hostname.replace(/^www\./, '')
  } catch {
    return 'app.jbdev.io'
  }
}

// Liste réactive de tous les projets (les textes se mettent à jour selon la langue FR/EN)
const allProjects = computed(() => [
  {
    title: 'K-Talent',
    category: t.value.projects.items.ktalent.category,
    description: t.value.projects.items.ktalent.description,
    tags: ['Vue.js', 'Pinia', 'TypeScript', 'Tailwind CSS', 'FastAPI', 'PostgreSQL', 'Docker'],
    image: ktalentImage,
    type: 'company' as ProjectType,
    link: 'https://talent.kapitalhc.com',
  },
  {
    title: 'Osons',
    category: t.value.projects.items.osons.category,
    description: t.value.projects.items.osons.description,
    tags: ['Vue.js', 'Pinia', 'FastAPI', 'Tailwind CSS', 'PostgreSQL', 'Docker'],
    image: osonsImage,
    type: 'company' as ProjectType,
    link: 'https://osonsbenin.org/',
  },
  {
    title: 'PharmaFinder Bénin',
    category: t.value.projects.items.pharmafinder.category,
    description: t.value.projects.items.pharmafinder.description,
    tags: ['React', 'TypeScript', 'Express', 'Tailwind CSS', 'PostgreSQL', 'Docker'],
    image: pharmafinderImage,
    type: 'personal' as ProjectType,
    link: '#', // À remplacer par l'URL de production (ou le lien GitHub)
  },
  {
    title: 'DocTranslator',
    category: t.value.projects.items.docTranslator.category,
    description: t.value.projects.items.docTranslator.description,
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'TanStack Query', 'Django', 'PostgreSQL'],
    image: docTranslatorImage,
    type: 'personal' as ProjectType,
    link: '#',
  },
  {
    title: 'ShopVerse',
    category: t.value.projects.items.shopverse.category,
    description: t.value.projects.items.shopverse.description,
    tags: ['Vue.js', 'Pinia', 'FastAPI', 'Tailwind CSS', 'PostgreSQL', 'Docker'],
    image: shopverseImage,
    type: 'personal' as ProjectType,
    link: 'https://benadjahoto-shop-modern.vercel.app/',
  },
  {
    title: 'LinguaIA',
    category: t.value.projects.items.linguaia.category,
    description: t.value.projects.items.linguaia.description,
    tags: ['Next.js', 'Firebase', 'Tailwind CSS', 'TypeScript', 'OpenAI'],
    image: linguaiaImage,
    type: 'personal' as ProjectType,
    link: '#',
  },
  {
    title: 'TaskFlow',
    category: t.value.projects.items.taskflow.category,
    description: t.value.projects.items.taskflow.description,
    tags: ['Vue.js', 'Tailwind CSS', 'REST API'],
    image: taskflowImage,
    type: 'personal' as ProjectType,
    link: 'https://taskflow-peach-alpha.vercel.app/',
  },
  {
    title: 'BeninGastro',
    category: t.value.projects.items.beningastro.category,
    description: t.value.projects.items.beningastro.description,
    tags: ['Vue.js', 'Tailwind CSS', 'UI/UX'],
    image: beningastroImage,
    type: 'personal' as ProjectType,
    link: 'https://beningastro.netlify.app/',
  },
])

// On sépare les projets d'entreprise et les réalisations personnelles pour les compteurs et l'affichage
const companyProjects = computed(() => allProjects.value.filter((p) => p.type === 'company'))
const personalProjects = computed(() => allProjects.value.filter((p) => p.type === 'personal'))

// On génère les sections à afficher à l'écran en fonction du filtre actif choisi
const sections = computed(() => {
  const list = [
    {
      key: 'company' as const,
      code: 'SYS.CORP // 01',
      title: t.value.projects.sections.companyTitle,
      subtitle: t.value.projects.sections.companySubtitle,
      items: companyProjects.value,
    },
    {
      key: 'personal' as const,
      code: 'SYS.LABS // 02',
      title: t.value.projects.sections.personalTitle,
      subtitle: t.value.projects.sections.personalSubtitle,
      items: personalProjects.value,
    },
  ]
  if (activeFilter.value === 'all') return list
  return list.filter((s) => s.key === activeFilter.value)
})

// Contrôle le déclenchement fluide des animations d'entrée après le montage de la page
const pageReady = ref(false)
onMounted(() => {
  requestAnimationFrame(() => {
    setTimeout(() => {
      pageReady.value = true
    }, 40)
  })
})
</script>

<template>
  <main class="min-h-screen pt-24 sm:pt-32 pb-20 sm:pb-28 px-4 sm:px-6 lg:px-12 bg-surface relative overflow-hidden">
    <!-- Futuristic Cyber Grid + Radial Glows -->
    <div class="absolute inset-0 cyber-grid cyber-grid-mask pointer-events-none"></div>
    <div
      class="absolute top-0 right-0 w-[560px] h-[560px] pointer-events-none blur-[130px] opacity-15 bg-primary rounded-full"
    ></div>
    <div
      class="absolute bottom-1/4 left-0 w-[420px] h-[420px] pointer-events-none blur-[130px] opacity-10 bg-primary rounded-full"
    ></div>

    <div class="max-w-[1536px] mx-auto w-full relative z-10">
      <!-- Futuristic HUD Header -->
      <div class="flex flex-col gap-6 mb-14 sm:mb-16">
        <!-- Capsule Back Button -->
        <button
          @click="backHome"
          class="w-fit inline-flex items-center gap-2.5 futuristic-glass border rounded-full px-4 py-2 text-on-muted hover:text-primary hover:border-primary/40 transition-all duration-300 text-xs sm:text-sm font-semibold group cursor-pointer"
          :class="pageReady ? 'animate-slideInLeft' : 'opacity-0'"
        >
          <span class="inline-block group-hover:-translate-x-1 transition-transform duration-200 text-primary">←</span>
          <span>{{ lang === 'fr' ? "Retour à l'accueil" : 'Back to home' }}</span>
        </button>

        <!-- Title + Telemetry Bento Strip -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div class="lg:col-span-7" :class="pageReady ? 'animate-fadeInUp' : 'opacity-0'" style="animation-delay: 0.08s">
            <div class="inline-flex items-center gap-2.5 mb-3">
              <span class="w-6 h-[2px] bg-primary"></span>
              <span class="font-mono text-xs font-bold uppercase tracking-[0.25em] text-primary">
                {{ t.projects.title }} // ARCHIVE.INDEX
              </span>
            </div>

            <h1 class="font-heading font-extrabold text-3xl sm:text-5xl lg:text-6xl text-on-surface leading-tight">
              {{ lang === 'fr' ? 'Tous mes ' : 'All my ' }}
              <span class="text-gradient-futuristic">{{ lang === 'fr' ? 'projets' : 'projects' }}</span>
              <span class="text-primary">.</span>
            </h1>

            <p class="text-on-muted max-w-2xl text-sm sm:text-base leading-relaxed mt-4">
              {{ t.projects.description }}
            </p>
          </div>

          <!-- 3 Telemetry Metric Cards -->
          <div
            class="lg:col-span-5 grid grid-cols-3 gap-3"
            :class="pageReady ? 'animate-fadeInUp' : 'opacity-0'"
            style="animation-delay: 0.16s"
          >
            <div class="futuristic-glass border rounded-2xl p-3.5 sm:p-4">
              <div class="font-mono text-[9px] uppercase tracking-widest text-primary">// TOTAL</div>
              <div class="text-2xl sm:text-3xl font-heading font-extrabold text-on-surface mt-1">
                0{{ allProjects.length }}
              </div>
              <div class="text-[11px] text-on-muted mt-0.5 truncate">
                {{ lang === 'fr' ? 'Applications' : 'Applications' }}
              </div>
            </div>
            <div class="futuristic-glass border rounded-2xl p-3.5 sm:p-4">
              <div class="font-mono text-[9px] uppercase tracking-widest text-primary">// CORP</div>
              <div class="text-2xl sm:text-3xl font-heading font-extrabold text-on-surface mt-1">
                0{{ companyProjects.length }}
              </div>
              <div class="text-[11px] text-on-muted mt-0.5 truncate">
                {{ lang === 'fr' ? 'Entreprise' : 'Company' }}
              </div>
            </div>
            <div class="futuristic-glass border rounded-2xl p-3.5 sm:p-4">
              <div class="font-mono text-[9px] uppercase tracking-widest text-primary">// LABS</div>
              <div class="text-2xl sm:text-3xl font-heading font-extrabold text-on-surface mt-1">
                0{{ personalProjects.length }}
              </div>
              <div class="text-[11px] text-on-muted mt-0.5 truncate">
                {{ lang === 'fr' ? 'Personnels' : 'Personal' }}
              </div>
            </div>
          </div>
        </div>

        <!-- Futuristic Segmented Filter Bar -->
        <div
          :class="pageReady ? 'animate-fadeInUp' : 'opacity-0'"
          style="animation-delay: 0.22s"
          class="flex flex-wrap items-center gap-2.5 pt-2"
        >
          <button
            type="button"
            @click="activeFilter = 'all'"
            class="px-5 py-2.5 rounded-full text-xs font-mono font-bold uppercase tracking-wider transition-all duration-300 border cursor-pointer"
            :class="
              activeFilter === 'all'
                ? 'bg-primary text-white border-primary shadow-lg shadow-primary/25'
                : 'futuristic-glass text-on-muted hover:text-on-surface hover:border-primary/40'
            "
          >
            {{ t.projects.types.all }} [0{{ allProjects.length }}]
          </button>
          <button
            type="button"
            @click="activeFilter = 'company'"
            class="px-5 py-2.5 rounded-full text-xs font-mono font-bold uppercase tracking-wider transition-all duration-300 border cursor-pointer"
            :class="
              activeFilter === 'company'
                ? 'bg-primary text-white border-primary shadow-lg shadow-primary/25'
                : 'futuristic-glass text-on-muted hover:text-on-surface hover:border-primary/40'
            "
          >
            {{ t.projects.sections.companyTitle }} [0{{ companyProjects.length }}]
          </button>
          <button
            type="button"
            @click="activeFilter = 'personal'"
            class="px-5 py-2.5 rounded-full text-xs font-mono font-bold uppercase tracking-wider transition-all duration-300 border cursor-pointer"
            :class="
              activeFilter === 'personal'
                ? 'bg-primary text-white border-primary shadow-lg shadow-primary/25'
                : 'futuristic-glass text-on-muted hover:text-on-surface hover:border-primary/40'
            "
          >
            {{ t.projects.sections.personalTitle }} [0{{ personalProjects.length }}]
          </button>
        </div>
      </div>

      <!-- Distinct Project Sections -->
      <div class="space-y-20">
        <section v-for="section in sections" :key="section.key">
          <!-- Section HUD Header -->
          <div class="flex flex-wrap items-end justify-between gap-4 mb-8 pb-5 border-b border-surface">
            <div>
              <span class="font-mono text-[10px] uppercase tracking-[0.25em] text-primary block mb-1.5">
                // {{ section.code }}
              </span>
              <div class="flex items-center gap-3">
                <h2 class="font-heading font-bold text-2xl sm:text-3xl text-on-surface">
                  {{ section.title }}
                </h2>
                <span class="font-mono text-xs font-bold px-2.5 py-0.5 rounded-full badge-bg border text-primary">
                  0{{ section.items.length }}
                </span>
              </div>
              <p class="text-sm text-on-muted mt-1.5">{{ section.subtitle }}</p>
            </div>
          </div>

          <!-- Futuristic Browser-Frame Project Grid -->
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            <a
              v-for="(project, i) in section.items"
              :key="project.title"
              :href="project.link"
              :target="project.link !== '#' ? '_blank' : undefined"
              rel="noopener noreferrer"
              class="project-card group card-bg border border-surface rounded-3xl overflow-hidden flex flex-col cursor-pointer relative"
              :class="pageReady ? 'animate-cardEntrance' : 'opacity-0'"
              :style="`animation-delay: ${0.15 + i * 0.08}s;`"
            >
              <!-- Futuristic Browser Window Top Bar -->
              <div class="px-4 py-2.5 bg-[#0f0f0f] border-b border-white/10 flex items-center justify-between gap-2">
                <div class="flex items-center gap-1.5 shrink-0">
                  <span class="w-2 h-2 rounded-full bg-primary/85"></span>
                  <span class="w-2 h-2 rounded-full bg-white/20"></span>
                  <span class="w-2 h-2 rounded-full bg-white/20"></span>
                </div>
                <span class="font-mono text-[10px] text-white/50 truncate">
                  {{ getDomain(project.link) }}
                </span>
                <span
                  class="font-mono text-[9px] uppercase tracking-wider shrink-0"
                  :class="project.link !== '#' ? 'text-primary font-bold' : 'text-white/35'"
                >
                  {{ project.link !== '#' ? 'LIVE ↗' : 'DEV' }}
                </span>
              </div>

              <!-- Screenshot Preview -->
              <div class="aspect-video overflow-hidden relative bg-[#0a0a0a]">
                <img
                  :src="project.image"
                  :alt="project.title"
                  class="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 ease-out"
                />
                <div
                  class="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent opacity-70 group-hover:opacity-40 transition-opacity duration-300"
                ></div>

                <!-- Hover Floating Action Orb -->
                <div
                  v-if="project.link !== '#'"
                  class="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300"
                >
                  <div
                    class="w-12 h-12 bg-primary/90 text-white backdrop-blur-md rounded-full flex items-center justify-center text-lg font-bold shadow-xl shadow-primary/40 transform scale-75 group-hover:scale-100 transition-transform duration-300"
                  >
                    ↗
                  </div>
                </div>
              </div>

              <!-- Card Body -->
              <div class="p-5 sm:p-6 flex-1 flex flex-col">
                <div class="flex items-center justify-between gap-2 mb-2">
                  <span class="text-primary text-[11px] font-semibold uppercase tracking-wider truncate">
                    {{ project.category }}
                  </span>
                  <span class="font-mono text-[11px] font-bold text-on-muted shrink-0">
                    // {{ String(i + 1).padStart(2, '0') }}
                  </span>
                </div>

                <h3
                  class="font-heading font-bold text-xl sm:text-2xl text-on-surface mb-2.5 group-hover:text-primary transition-colors duration-300"
                >
                  {{ project.title }}
                </h3>

                <p class="text-sm text-on-muted leading-relaxed mb-5 line-clamp-3">
                  {{ project.description }}
                </p>

                <!-- Stack Tags -->
                <div class="flex flex-wrap gap-1.5 mt-auto pt-3 border-t border-surface">
                  <span
                    v-for="tag in project.tags"
                    :key="tag"
                    class="text-[11px] font-mono font-medium tag-bg px-2.5 py-1 rounded-lg"
                  >
                    {{ tag }}
                  </span>
                </div>
              </div>

              <!-- Bottom Laser Progress Accent -->
              <div
                class="h-[2px] w-0 group-hover:w-full bg-gradient-to-r from-primary via-[#ff5e64] to-transparent transition-all duration-500 ease-out"
              ></div>
            </a>
          </div>
        </section>
      </div>
    </div>
  </main>
</template>

<style scoped>
.project-card {
  transition:
    transform 0.4s cubic-bezier(0.16, 1, 0.3, 1),
    box-shadow 0.4s ease,
    border-color 0.3s ease;
}
.project-card:hover {
  transform: translateY(-7px);
  box-shadow:
    0 24px 54px rgba(227, 27, 35, 0.12),
    0 8px 24px rgba(0, 0, 0, 0.16);
  border-color: rgba(227, 27, 35, 0.4);
}
</style>
