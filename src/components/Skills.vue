<script setup lang="ts">
/**
 * @file Skills.vue
 * @description Section « Compétences / Stack technique » avec deux modes d'affichage adaptés :
 * - Desktop (`md:block`) : Cockpit HUD à double flux défilant continu (Quantum Tech Stream).
 * - Mobile (`md:hidden`) : Grille Bento tactile 2 colonnes avec onglets de sélection
 *   (Frontend & UI / Backend, Cloud & Data) afin d'éviter toute carte tronquée sur petit écran.
 */
import { ref, onMounted, computed } from 'vue'
import { useScrollReveal } from '../composables/useScrollReveal'
import { useI18n } from '../composables/useI18n'

const sectionRef = ref<HTMLElement | null>(null)
useScrollReveal(sectionRef)
const { lang, t } = useI18n()

// Onglet actif pour l'affichage tactile sur mobile ('frontend' | 'backend')
const mobileStream = ref<'frontend' | 'backend'>('frontend')

// Première rangée de technologies : Frontend & Ingénierie UI
const techsRow1 = [
  { name: 'Vue.js', tag: 'SPA', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vuejs/vuejs-original.svg', level: 88 },
  { name: 'React', tag: 'UI', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg', level: 80 },
  { name: 'Angular', tag: 'FRAMEWORK', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/angular/angular-original.svg', level: 75 },
  { name: 'Next.js', tag: 'SSR', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg', level: 72 },
  { name: 'TypeScript', tag: 'TYPED', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg', level: 82 },
  { name: 'Tailwind CSS', tag: 'DESIGN', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg', level: 92 },
  { name: 'JavaScript', tag: 'ES6+', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg', level: 88 },
  { name: 'HTML5 / CSS3', tag: 'CORE', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg', level: 95 },
]

// Deuxième rangée de technologies : Backend, API, Bases de données, DevOps & Data
const techsRow2 = [
  { name: 'Python', tag: 'CORE / AI', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg', level: 85 },
  { name: 'FastAPI', tag: 'ASYNC API', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/fastapi/fastapi-original.svg', level: 85 },
  { name: 'Django', tag: 'BACKEND', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/django/django-plain.svg', level: 75 },
  { name: 'Node.js', tag: 'RUNTIME', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg', level: 75 },
  { name: 'PostgreSQL', tag: 'SQL DB', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg', level: 80 },
  { name: 'Docker', tag: 'DEVOPS', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg', level: 75 },
  { name: 'Kubernetes', tag: 'CLOUD', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/kubernetes/kubernetes-original.svg', level: 65 },
  { name: 'MongoDB', tag: 'NOSQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg', level: 72 },
  { name: 'Git & CI/CD', tag: 'WORKFLOW', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg', level: 88 },
]

// On retourne la liste des technologies correspondant à l'onglet sélectionné sur mobile
const activeMobileTechs = computed(() =>
  mobileStream.value === 'frontend' ? techsRow1 : techsRow2,
)

// Groupes de compétences affichés avec leurs barres de progression en bas de section
const skillGroups = computed(() => [
  {
    code: 'SYS.01',
    title: t.value.skills.groups.frontend,
    icon: '◈',
    skills: [
      { name: 'Vue.js 3 / Pinia', level: 88 },
      { name: 'React / Next.js', level: 80 },
      { name: 'Angular', level: 75 },
      { name: 'TypeScript & Tailwind CSS', level: 88 },
    ],
  },
  {
    code: 'SYS.02',
    title: t.value.skills.groups.backend,
    icon: '⬢',
    skills: [
      { name: 'FastAPI (Python)', level: 85 },
      { name: 'Django / REST Framework', level: 75 },
      { name: 'Node.js / Express', level: 75 },
      { name: 'PostgreSQL & MongoDB', level: 80 },
    ],
  },
  {
    code: 'SYS.03',
    title: lang.value === 'fr' ? 'DevOps, Cloud & Data' : 'DevOps, Cloud & Data',
    icon: '⚡',
    skills: [
      { name: 'Docker & Kubernetes', level: 75 },
      { name: 'Git, GitHub Actions & CI/CD', level: 85 },
      { name: 'Data Science & Machine Learning', level: 75 },
      { name: 'Linux & Bash Scripting', level: 80 },
    ],
  },
])

// Permet de déclencher l'animation des barres de progression uniquement quand l'utilisateur arrive dessus
const isBarVisible = ref(false)
const barSection = ref<HTMLElement | null>(null)

// On observe l'entrée des cartes de compétences dans l'écran via IntersectionObserver
onMounted(() => {
  if (barSection.value) {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          isBarVisible.value = true
          observer.disconnect()
        }
      },
      { threshold: 0.15 },
    )
    observer.observe(barSection.value)
  }
})
</script>

<template>
  <section
    ref="sectionRef"
    id="competences"
    class="scroll-mt-24 py-20 sm:py-28 px-4 sm:px-6 lg:px-12 bg-surface-2 relative overflow-hidden"
  >
    <!-- Grille cybernétique et halo lumineux d'arrière-plan -->
    <div class="absolute inset-0 cyber-grid opacity-45 pointer-events-none"></div>
    <div
      class="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[350px] bg-primary/10 blur-[140px] rounded-full pointer-events-none"
    ></div>

    <div class="max-w-[1536px] mx-auto w-full relative z-10">
      <!-- En-tête de section -->
      <div
        class="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-16"
        data-reveal="up"
      >
        <div>
          <div class="inline-flex items-center gap-2.5 mb-3">
            <span class="w-6 h-[2px] bg-primary"></span>
            <span class="font-mono text-xs font-bold uppercase tracking-[0.25em] text-primary">
              {{ t.skills.title }} // TECH.ARSENAL
            </span>
          </div>
          <h2 class="font-heading font-bold text-3xl sm:text-4xl md:text-5xl text-on-surface">
            {{ t.skills.subtitle }}
          </h2>
          <p class="text-on-muted mt-3 max-w-xl text-sm sm:text-base leading-relaxed">
            {{ t.skills.description }}
          </p>
        </div>

        <div
          class="inline-flex items-center gap-2.5 px-4 py-2 rounded-full card-bg border border-surface w-fit font-mono text-[11px] uppercase tracking-wider text-on-muted"
        >
          <span class="w-2 h-2 rounded-full bg-primary animate-ping"></span>
          <span>{{ techsRow1.length + techsRow2.length }} {{ lang === 'fr' ? 'MODULES ACTIFS' : 'ACTIVE MODULES' }}</span>
        </div>
      </div>

      <!-- =====================================================================
           VUE MOBILE (< 768px) : Sélecteur tactile + Grille Bento 2 colonnes
           (évite les cartes coupées du marquee sur écran étroit)
           ===================================================================== -->
      <div class="md:hidden mb-12" data-reveal="up" data-delay="1">
        <div class="card-bg border border-surface rounded-3xl p-4 relative overflow-hidden shadow-xl">
          <!-- Ligne laser supérieure -->
          <div
            class="absolute top-0 left-1/5 right-1/5 h-[2px] bg-gradient-to-r from-transparent via-primary to-transparent"
          ></div>

          <!-- Onglets tactiles Frontend / Backend & Cloud -->
          <div class="grid grid-cols-2 gap-2 p-1 rounded-2xl bg-surface border border-surface mb-4">
            <button
              type="button"
              @click="mobileStream = 'frontend'"
              class="py-2.5 px-3 rounded-xl font-mono text-[11px] font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer"
              :class="
                mobileStream === 'frontend'
                  ? 'bg-primary text-white shadow-md shadow-primary/25'
                  : 'text-on-muted hover:text-on-surface'
              "
            >
              Frontend ({{ techsRow1.length }})
            </button>
            <button
              type="button"
              @click="mobileStream = 'backend'"
              class="py-2.5 px-3 rounded-xl font-mono text-[11px] font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer"
              :class="
                mobileStream === 'backend'
                  ? 'bg-primary text-white shadow-md shadow-primary/25'
                  : 'text-on-muted hover:text-on-surface'
              "
            >
              Backend & Cloud ({{ techsRow2.length }})
            </button>
          </div>

          <!-- Grille Bento 2 colonnes sans débordement ni troncature -->
          <div class="grid grid-cols-2 gap-2.5">
            <div
              v-for="tech in activeMobileTechs"
              :key="'mob-' + tech.name"
              class="p-3 rounded-2xl border border-surface bg-surface/90 flex flex-col justify-between gap-2.5 animate-fadeIn"
            >
              <div class="flex items-center gap-2.5 min-w-0">
                <div
                  class="w-9 h-9 rounded-xl icon-circle border flex items-center justify-center p-1.5 shrink-0"
                >
                  <img
                    :src="tech.icon"
                    :alt="tech.name"
                    class="w-full h-full object-contain"
                    :class="tech.name === 'Next.js' || tech.name === 'Django' ? 'dark:invert' : ''"
                  />
                </div>
                <div class="min-w-0">
                  <div class="font-mono text-[8px] uppercase tracking-wider text-primary truncate">
                    // {{ tech.tag }}
                  </div>
                  <div class="font-heading font-bold text-xs text-on-surface leading-tight truncate">
                    {{ tech.name }}
                  </div>
                </div>
              </div>

              <div>
                <div class="flex items-center justify-between text-[10px] font-mono mb-1">
                  <span class="text-on-muted">{{ lang === 'fr' ? 'Maîtrise' : 'Mastery' }}</span>
                  <span class="font-bold text-on-surface tabular-nums">
                    {{ tech.level }}<span class="text-primary">%</span>
                  </span>
                </div>
                <div class="h-1 w-full skill-bar-track rounded-full overflow-hidden">
                  <div
                    class="h-full rounded-full bg-gradient-to-r from-primary/70 to-primary"
                    :style="{ width: tech.level + '%' }"
                  ></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- =====================================================================
           VUE DESKTOP (>= 768px) : Cockpit HUD à double flux défilant continu
           ===================================================================== -->
      <div
        data-reveal="up"
        data-delay="1"
        class="hidden md:block quantum-cockpit card-bg border border-surface rounded-3xl py-9 mb-16 relative overflow-hidden shadow-2xl"
      >
        <!-- Ligne laser supérieure -->
        <div
          class="absolute top-0 left-1/4 right-1/4 h-[2px] bg-gradient-to-r from-transparent via-primary to-transparent opacity-80"
        ></div>

        <!-- Coins HUD décoratifs -->
        <div class="absolute top-3 left-3 w-5 h-5 border-t-2 border-l-2 border-primary/60 rounded-tl-lg pointer-events-none"></div>
        <div class="absolute top-3 right-3 w-5 h-5 border-t-2 border-r-2 border-primary/60 rounded-tr-lg pointer-events-none"></div>
        <div class="absolute bottom-3 left-3 w-5 h-5 border-b-2 border-l-2 border-primary/60 rounded-bl-lg pointer-events-none"></div>
        <div class="absolute bottom-3 right-3 w-5 h-5 border-b-2 border-r-2 border-primary/60 rounded-br-lg pointer-events-none"></div>

        <!-- Barre de télémétrie du cockpit -->
        <div class="px-8 pb-5 mb-5 border-b border-surface flex items-center justify-between gap-3">
          <div class="flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.2em] text-on-muted">
            <span class="text-primary font-bold">◈</span>
            <span>STREAM.01 // FRONTEND & UI</span>
            <span class="text-primary/50">|</span>
            <span>STREAM.02 // BACKEND, DEVOPS & DATA</span>
          </div>
          <span class="font-mono text-[10px] uppercase tracking-widest text-primary px-2.5 py-1 rounded-md badge-bg border">
            {{ lang === 'fr' ? 'SURVOLER POUR INSPECTER' : 'HOVER TO INSPECT' }}
          </span>
        </div>

        <!-- Rails défilants avec fondus latéraux -->
        <div class="relative">
          <div class="edge-fade-left absolute left-0 top-0 bottom-0 w-28 z-20 pointer-events-none"></div>
          <div class="edge-fade-right absolute right-0 top-0 bottom-0 w-28 z-20 pointer-events-none"></div>

          <!-- STREAM 1 (Défilement vers la gauche) -->
          <div class="marquee-wrapper relative overflow-hidden mb-4">
            <div class="marquee-track marquee-track-left py-2">
              <div v-for="n in 2" :key="'r1-' + n" class="flex gap-4 mr-4">
                <div
                  v-for="tech in techsRow1"
                  :key="tech.name + '-r1-' + n"
                  class="holo-tech-module group/mod relative w-64 p-4 rounded-2xl border border-surface bg-surface/80 backdrop-blur-md select-none cursor-default"
                >
                  <div
                    class="absolute -top-6 -right-6 w-20 h-20 bg-primary/0 group-hover/mod:bg-primary/20 blur-xl rounded-full transition-all duration-500 pointer-events-none"
                  ></div>

                  <div class="flex items-center justify-between gap-3 mb-3">
                    <div class="flex items-center gap-3 min-w-0">
                      <div
                        class="w-10 h-10 rounded-xl icon-circle border flex items-center justify-center p-2 shrink-0 group-hover/mod:border-primary/50 group-hover/mod:scale-110 transition-all duration-300"
                      >
                        <img
                          :src="tech.icon"
                          :alt="tech.name"
                          class="w-full h-full object-contain"
                          :class="tech.name === 'Next.js' ? 'dark:invert' : ''"
                        />
                      </div>
                      <div class="min-w-0">
                        <div class="font-mono text-[9px] uppercase tracking-widest text-primary">
                          // {{ tech.tag }}
                        </div>
                        <div class="font-heading font-bold text-base text-on-surface truncate">
                          {{ tech.name }}
                        </div>
                      </div>
                    </div>

                    <span class="font-mono text-xs font-bold text-on-surface tabular-nums shrink-0">
                      {{ tech.level }}<span class="text-primary">%</span>
                    </span>
                  </div>

                  <div class="h-1 w-full skill-bar-track rounded-full overflow-hidden">
                    <div
                      class="h-full rounded-full bg-gradient-to-r from-primary/60 to-primary shadow-[0_0_8px_#E31B23]"
                      :style="{ width: tech.level + '%' }"
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Séparateur laser entre les deux flux -->
          <div class="my-2 px-8 flex items-center gap-3 opacity-50">
            <div class="h-px flex-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent"></div>
            <span class="font-mono text-[9px] tracking-[0.3em] text-primary">⚡ SYNC</span>
            <div class="h-px flex-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent"></div>
          </div>

          <!-- STREAM 2 (Défilement inverse vers la droite) -->
          <div class="marquee-wrapper relative overflow-hidden">
            <div class="marquee-track marquee-track-right py-2">
              <div v-for="n in 2" :key="'r2-' + n" class="flex gap-4 mr-4">
                <div
                  v-for="tech in techsRow2"
                  :key="tech.name + '-r2-' + n"
                  class="holo-tech-module group/mod relative w-64 p-4 rounded-2xl border border-surface bg-surface/80 backdrop-blur-md select-none cursor-default"
                >
                  <div
                    class="absolute -top-6 -right-6 w-20 h-20 bg-primary/0 group-hover/mod:bg-primary/20 blur-xl rounded-full transition-all duration-500 pointer-events-none"
                  ></div>

                  <div class="flex items-center justify-between gap-3 mb-3">
                    <div class="flex items-center gap-3 min-w-0">
                      <div
                        class="w-10 h-10 rounded-xl icon-circle border flex items-center justify-center p-2 shrink-0 group-hover/mod:border-primary/50 group-hover/mod:scale-110 transition-all duration-300"
                      >
                        <img
                          :src="tech.icon"
                          :alt="tech.name"
                          class="w-full h-full object-contain"
                          :class="tech.name === 'Django' ? 'dark:invert' : ''"
                        />
                      </div>
                      <div class="min-w-0">
                        <div class="font-mono text-[9px] uppercase tracking-widest text-primary">
                          // {{ tech.tag }}
                        </div>
                        <div class="font-heading font-bold text-base text-on-surface truncate">
                          {{ tech.name }}
                        </div>
                      </div>
                    </div>

                    <span class="font-mono text-xs font-bold text-on-surface tabular-nums shrink-0">
                      {{ tech.level }}<span class="text-primary">%</span>
                    </span>
                  </div>

                  <div class="h-1 w-full skill-bar-track rounded-full overflow-hidden">
                    <div
                      class="h-full rounded-full bg-gradient-to-r from-primary/60 to-primary shadow-[0_0_8px_#E31B23]"
                      :style="{ width: tech.level + '%' }"
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- ===== DOMAINES D'ARCHITECTURE BENTO (Frontend / Backend / DevOps & Data) ===== -->
      <div ref="barSection" class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div
          v-for="(group, gi) in skillGroups"
          :key="group.code"
          data-reveal="up"
          :data-delay="gi + 1"
          class="card-bg border border-surface hover:border-primary/40 rounded-3xl p-6 sm:p-8 relative overflow-hidden transition-all duration-500 hover:-translate-y-1.5 shadow-xl group"
        >
          <div
            class="absolute -bottom-12 -right-12 w-36 h-36 bg-primary/10 blur-3xl rounded-full pointer-events-none group-hover:bg-primary/20 transition-colors"
          ></div>

          <!-- En-tête HUD de la carte -->
          <div class="flex items-center justify-between pb-5 mb-6 border-b border-surface relative">
            <div>
              <span class="font-mono text-[10px] uppercase tracking-[0.25em] text-primary block mb-1">
                // {{ group.code }}
              </span>
              <h3 class="font-heading font-bold text-xl text-on-surface">
                {{ group.title }}
              </h3>
            </div>
            <span
              class="w-10 h-10 rounded-xl badge-bg border flex items-center justify-center text-primary text-base font-bold"
            >
              {{ group.icon }}
            </span>
          </div>

          <!-- Jauges de compétences animées à l'apparition -->
          <div class="space-y-5 relative">
            <div v-for="(skill, si) in group.skills" :key="skill.name" class="group/skill">
              <div class="flex justify-between items-center mb-2">
                <span
                  class="text-sm text-on-surface/90 font-medium group-hover/skill:text-primary transition-colors"
                >
                  {{ skill.name }}
                </span>
                <span
                  class="font-mono text-xs font-bold text-primary tabular-nums"
                  :style="{
                    opacity: isBarVisible ? 1 : 0,
                    transition: `opacity 0.4s ease ${gi * 0.15 + si * 0.12 + 0.3}s`,
                  }"
                >
                  {{ skill.level }}%
                </span>
              </div>
              <div class="h-1.5 skill-bar-track rounded-full overflow-hidden">
                <div
                  class="h-full rounded-full relative overflow-hidden"
                  :style="{
                    width: isBarVisible ? skill.level + '%' : '0%',
                    background: 'linear-gradient(90deg, #E31B23 0%, #ff6167 100%)',
                    transition: `width 1.3s cubic-bezier(0.16,1,0.3,1) ${gi * 0.15 + si * 0.12 + 0.2}s`,
                  }"
                >
                  <div class="absolute inset-0 shimmer-bar"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.holo-tech-module {
  transition:
    transform 0.35s cubic-bezier(0.16, 1, 0.3, 1),
    border-color 0.3s ease,
    box-shadow 0.35s ease;
}

.holo-tech-module:hover {
  transform: translateY(-5px) scale(1.025);
  border-color: rgba(227, 27, 35, 0.55);
  box-shadow:
    0 16px 36px rgba(227, 27, 35, 0.14),
    0 0 0 1px rgba(227, 27, 35, 0.2);
}

.shimmer-bar {
  background: linear-gradient(90deg, transparent 0%, rgba(255, 255, 255, 0.35) 50%, transparent 100%);
  animation: shimmerSlide 2.6s ease-in-out infinite;
}

@keyframes shimmerSlide {
  0% {
    transform: translateX(-100%);
  }
  100% {
    transform: translateX(100%);
  }
}

:global(html.dark) .edge-fade-left {
  background: linear-gradient(to right, #111111 0%, transparent 100%);
}
:global(html.dark) .edge-fade-right {
  background: linear-gradient(to left, #111111 0%, transparent 100%);
}
:global(html.light) .edge-fade-left {
  background: linear-gradient(to right, #ffffff 0%, transparent 100%);
}
:global(html.light) .edge-fade-right {
  background: linear-gradient(to left, #ffffff 0%, transparent 100%);
}
</style>
