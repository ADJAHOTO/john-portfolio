<script setup lang="ts">
/**
 * @file components/Experience.vue
 * @description Section « Parcours » en double colonne côte à côte :
 * - Colonne 1 : Formation universitaire (Licence Génie Logiciel - IFRI) & Certifications professionnelles.
 * - Colonne 2 : Timeline des expériences professionnelles en entreprise.
 */
import { ref, computed } from 'vue'
import { useScrollReveal } from '../composables/useScrollReveal'
import { useI18n } from '../composables/useI18n'

const sectionRef = ref<HTMLElement | null>(null)
useScrollReveal(sectionRef)
const { lang, t } = useI18n()

// On récupère les 3 expériences professionnelles depuis le dictionnaire de traductions
const workItems = computed(() => t.value.experience.items.slice(0, 3))

// Liste de la formation universitaire et des certifications officielles (traduites selon la langue active)
const educationAndCerts = computed(() => [
  {
    period: '2022 - 2025',
    title:
      lang.value === 'fr'
        ? "Institut de Formation et de Recherche en Informatique (IFRI)"
        : 'Institute of Training and Research in Computer Science (IFRI)',
    subtitle:
      lang.value === 'fr'
        ? "Licence en Génie Logiciel · Université d'Abomey-Calavi"
        : 'B.Sc. in Software Engineering · University of Abomey-Calavi',
    badge: lang.value === 'fr' ? 'Diplôme Universitaire' : 'University Degree',
    isCert: false,
  },
  {
    period: 'Oct 2026',
    title: 'IBM DevOps and Software Engineering',
    subtitle:
      lang.value === 'fr'
        ? 'Certificat Professionnel IBM · 15 cours (Docker, K8s, CI/CD, Microservices)'
        : 'IBM Professional Certificate · 15 courses (Docker, K8s, CI/CD, Microservices)',
    badge: 'IBM · Coursera',
    isCert: true,
  },
  {
    period: 'Aug 2026',
    title: 'Microsoft Python Development',
    subtitle:
      lang.value === 'fr'
        ? 'Certificat Professionnel Microsoft · 6 cours (Web, Automation, Data & IA)'
        : 'Microsoft Professional Certificate · 6 courses (Web, Automation, Data & AI)',
    badge: 'Microsoft · Coursera',
    isCert: true,
  },
  {
    period: 'Jul 2026',
    title: 'IBM Data Science',
    subtitle:
      lang.value === 'fr'
        ? 'Certificat Professionnel IBM · 12 cours (Python, SQL, Machine Learning, GenAI)'
        : 'IBM Professional Certificate · 12 courses (Python, SQL, Machine Learning, GenAI)',
    badge: 'IBM · Coursera',
    isCert: true,
  },
])
</script>

<template>
  <section
    ref="sectionRef"
    id="parcours"
    class="scroll-mt-24 py-20 sm:py-28 px-4 sm:px-6 lg:px-12 bg-surface relative overflow-hidden"
  >
    <div class="max-w-[1536px] mx-auto w-full relative z-10">
      <!-- Header -->
      <div class="mb-12 sm:mb-16" data-reveal="up">
        <div class="inline-flex items-center gap-2.5 mb-3">
          <span class="w-6 h-[2px] bg-primary"></span>
          <span class="font-mono text-xs font-bold uppercase tracking-[0.25em] text-primary">
            {{ t.experience.title }}
          </span>
        </div>
        <h2 class="font-heading font-bold text-3xl sm:text-4xl md:text-5xl text-on-surface leading-tight">
          {{
            lang === 'fr'
              ? 'Ma formation et mon expérience professionnelle'
              : 'My Education & Professional Experience'
          }}
        </h2>
      </div>

      <!-- Dual-Column Futuristic Cards (inspired by primael.info) -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <!-- Column 1: Formation & Certifications -->
        <div
          data-reveal="up"
          data-delay="1"
          class="card-bg border border-surface rounded-3xl p-5 sm:p-7 md:p-10 shadow-xl"
        >
          <div class="flex flex-wrap items-center justify-between gap-3 pb-6 mb-8 border-b border-surface">
            <div class="flex items-center gap-3.5 sm:gap-4">
              <div
                class="w-11 h-11 sm:w-12 sm:h-12 shrink-0 rounded-2xl bg-primary text-white flex items-center justify-center text-lg sm:text-xl shadow-lg shadow-primary/30"
              >
                🎓
              </div>
              <div>
                <span class="font-mono text-[10px] uppercase tracking-[0.2em] text-primary">
                  // ACADEMIC & CREDENTIALS
                </span>
                <h3 class="font-heading font-bold text-xl sm:text-2xl text-on-surface">
                  {{ lang === 'fr' ? 'Formation & Certifications' : 'Education & Certifications' }}
                </h3>
              </div>
            </div>

            <router-link
              to="/certifications"
              class="text-xs font-mono font-bold text-primary hover:underline shrink-0"
            >
              {{ lang === 'fr' ? 'Tout voir ↗' : 'View all ↗' }}
            </router-link>
          </div>

          <div class="relative pl-6 border-l border-surface space-y-7">
            <div
              v-for="(item, idx) in educationAndCerts"
              :key="idx"
              class="relative group"
            >
              <!-- Timeline node -->
              <span
                class="absolute -left-[29px] top-1.5 w-3 h-3 rounded-full border-2 border-primary bg-surface group-hover:bg-primary transition-colors"
              ></span>

              <div class="flex flex-wrap items-center gap-2.5 mb-1">
                <span class="font-mono text-xs font-bold text-primary">{{ item.period }}</span>
                <span class="text-[10px] font-semibold px-2.5 py-0.5 rounded-full tag-bg">
                  {{ item.badge }}
                </span>
              </div>

              <component
                :is="item.isCert ? 'router-link' : 'div'"
                :to="item.isCert ? '/certifications' : undefined"
                class="block"
              >
                <h4
                  class="font-heading font-bold text-lg text-on-surface group-hover:text-primary transition-colors"
                >
                  {{ item.title }}
                  <span v-if="item.isCert" class="text-xs text-primary ml-1">↗</span>
                </h4>
                <p class="text-sm text-on-muted mt-1 leading-relaxed">
                  {{ item.subtitle }}
                </p>
              </component>
            </div>
          </div>
        </div>

        <!-- Column 2: Expérience Professionnelle -->
        <div
          data-reveal="up"
          data-delay="2"
          class="card-bg border border-surface rounded-3xl p-5 sm:p-7 md:p-10 shadow-xl"
        >
          <div class="flex items-center gap-3.5 sm:gap-4 pb-6 mb-8 border-b border-surface">
            <div
              class="w-11 h-11 sm:w-12 sm:h-12 shrink-0 rounded-2xl bg-primary text-white flex items-center justify-center text-lg sm:text-xl shadow-lg shadow-primary/30"
            >
              💼
            </div>
            <div>
              <span class="font-mono text-[10px] uppercase tracking-[0.2em] text-primary">
                // CAREER.TIMELINE
              </span>
              <h3 class="font-heading font-bold text-xl sm:text-2xl text-on-surface">
                {{ lang === 'fr' ? 'Expérience professionnelle' : 'Professional Experience' }}
              </h3>
            </div>
          </div>

          <div class="relative pl-6 border-l border-surface space-y-8">
            <div
              v-for="(exp, i) in workItems"
              :key="i"
              class="relative group"
            >
              <!-- Timeline node -->
              <span
                class="absolute -left-[29px] top-1.5 w-3 h-3 rounded-full border-2 border-primary transition-colors"
                :class="exp.period === t.experience.active ? 'bg-primary' : 'bg-surface group-hover:bg-primary'"
                :style="exp.period === t.experience.active ? 'animation: pulse-glow 2s infinite;' : ''"
              ></span>

              <div class="flex flex-wrap items-center gap-2.5 mb-1">
                <span class="font-mono text-xs font-bold text-primary">{{ exp.period }}</span>
                <span class="text-xs text-on-muted font-medium">· {{ exp.company }}</span>
              </div>

              <h4
                class="font-heading font-bold text-lg text-on-surface group-hover:text-primary transition-colors"
              >
                {{ exp.role }}
              </h4>

              <p v-if="exp.project" class="text-xs font-mono text-primary/90 font-semibold mt-1 mb-2.5">
                {{ exp.project }}
              </p>

              <ul class="space-y-1.5 mt-2">
                <li
                  v-for="task in exp.tasks"
                  :key="task"
                  class="text-sm text-on-muted leading-relaxed flex items-start gap-2"
                >
                  <span class="text-primary mt-0.5 text-xs">▸</span>
                  <span>{{ task }}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
