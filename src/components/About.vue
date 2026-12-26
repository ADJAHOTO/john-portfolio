<script setup lang="ts">
/**
 * @file components/About.vue
 * @description Section « À Propos » structurée en Bento Grid futuriste :
 * - Carte principale : parcours, vision technique et contact rapide.
 * - Carte Credentials : synthèse cliquable des 3 certificats officiels Coursera (IBM & Microsoft).
 * - Carte Base Location : localisation (Cotonou, Bénin · UTC+1) et disponibilité présentiel/remote.
 */
import { ref } from 'vue'
import { useScrollReveal } from '../composables/useScrollReveal'
import { useI18n } from '../composables/useI18n'

const sectionRef = ref<HTMLElement | null>(null)
useScrollReveal(sectionRef)
const { lang, t } = useI18n()
</script>

<template>
  <section
    ref="sectionRef"
    id="a-propos"
    class="scroll-mt-24 py-20 sm:py-28 px-4 sm:px-6 lg:px-12 bg-surface-2 relative overflow-hidden"
  >
    <div class="max-w-[1536px] mx-auto w-full relative z-10">
      <!-- Header -->
      <div class="mb-14" data-reveal="up">
        <div class="inline-flex items-center gap-2.5 mb-3">
          <span class="w-6 h-[2px] bg-primary"></span>
          <span class="font-mono text-xs font-bold uppercase tracking-[0.25em] text-primary">
            {{ t.about.title }}
          </span>
        </div>
        <h2 class="font-heading font-bold text-3xl sm:text-4xl md:text-5xl text-on-surface">
          {{ t.about.subtitle }}
        </h2>
      </div>

      <!-- Futuristic Bento Grid -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <!-- Main Bio Bento Card (8 cols) -->
        <div
          data-reveal="up"
          data-delay="1"
          class="lg:col-span-8 card-bg border border-surface rounded-3xl p-6 sm:p-8 md:p-12 shadow-xl relative overflow-hidden flex flex-col justify-between"
        >
          <div
            class="absolute -top-16 -right-16 w-56 h-56 bg-primary rounded-full blur-[120px] opacity-10 pointer-events-none"
          ></div>

          <div>
            <div class="font-mono text-[11px] uppercase tracking-[0.25em] text-primary mb-4">
              // PROFILE.OVERVIEW
            </div>

            <p
              class="text-lg sm:text-xl md:text-2xl text-on-surface font-heading font-semibold leading-snug mb-7 sm:mb-8 border-l-4 border-primary pl-4 sm:pl-6 py-1"
            >
              {{ t.about.description }}
            </p>

            <div class="space-y-5 text-on-muted leading-relaxed text-base md:text-lg">
              <p v-for="(p, index) in t.about.content" :key="index" v-html="p"></p>
            </div>
          </div>

          <div
            class="mt-10 pt-7 border-t border-surface flex flex-wrap items-center justify-between gap-4"
          >
            <div class="flex items-center gap-4">
              <div class="flex -space-x-2.5">
                <div
                  v-for="(icon, i) in ['⚡', '🧠', '🚀']"
                  :key="i"
                  class="w-11 h-11 rounded-full border-2 border-surface card-bg flex items-center justify-center text-base shadow-sm"
                >
                  {{ icon }}
                </div>
              </div>
              <p class="text-sm md:text-base font-heading font-bold text-primary">
                {{ t.about.signature }}
              </p>
            </div>

            <a
              href="mailto:jeanbenissea@gmail.com"
              class="font-mono text-xs text-on-muted hover:text-primary transition-colors break-all"
            >
              jeanbenissea@gmail.com ↗
            </a>
          </div>
        </div>

        <!-- Right Bento Column (4 cols) -->
        <div class="lg:col-span-4 flex flex-col gap-6">
          <!-- Verified Certifications Bento Card -->
          <router-link
            to="/certifications"
            data-reveal="up"
            data-delay="2"
            class="group bg-[#0b0b0b] text-white border border-white/10 hover:border-primary/60 rounded-3xl p-7 relative overflow-hidden transition-all duration-300 hover:-translate-y-1 shadow-xl block"
          >
            <div
              class="absolute -bottom-10 -right-10 w-40 h-40 bg-primary/25 blur-3xl rounded-full pointer-events-none"
            ></div>

            <div class="flex items-center justify-between mb-6">
              <span class="font-mono text-[10px] uppercase tracking-[0.25em] text-primary">
                // CREDENTIALS
              </span>
              <span
                class="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-sm group-hover:bg-primary group-hover:rotate-45 transition-all duration-300"
              >
                ↗
              </span>
            </div>

            <div class="text-4xl font-heading font-extrabold mb-1">
              03 <span class="text-primary text-lg font-mono">CERTIFS</span>
            </div>
            <p class="text-white/65 text-sm mb-6">
              {{
                lang === 'fr'
                  ? '33 cours officiels validés sur Coursera (IBM & Microsoft).'
                  : '33 official courses completed on Coursera (IBM & Microsoft).'
              }}
            </p>

            <div class="space-y-2 text-xs font-mono">
              <div class="flex items-center justify-between py-2 px-3 rounded-xl bg-white/[0.05] border border-white/10">
                <span>IBM DevOps & Software Eng.</span>
                <span class="text-primary font-bold">15</span>
              </div>
              <div class="flex items-center justify-between py-2 px-3 rounded-xl bg-white/[0.05] border border-white/10">
                <span>IBM Data Science</span>
                <span class="text-primary font-bold">12</span>
              </div>
              <div class="flex items-center justify-between py-2 px-3 rounded-xl bg-white/[0.05] border border-white/10">
                <span>Microsoft Python Dev.</span>
                <span class="text-primary font-bold">06</span>
              </div>
            </div>
          </router-link>

          <!-- Location & Availability Telemetry Card -->
          <div
            data-reveal="up"
            data-delay="3"
            class="card-bg border border-surface rounded-3xl p-7 flex-1 flex flex-col justify-between relative overflow-hidden"
          >
            <div class="flex items-center justify-between mb-4">
              <span class="font-mono text-[10px] uppercase tracking-[0.25em] text-on-muted">
                // BASE.LOCATION
              </span>
              <span class="inline-flex items-center gap-1.5 text-[11px] font-semibold text-emerald-500">
                <span class="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
                UTC+1
              </span>
            </div>

            <div>
              <h3 class="font-heading font-bold text-2xl text-on-surface">
                Cotonou, {{ t.contact.country }}
              </h3>
              <p class="text-sm text-on-muted mt-1">
                {{
                  lang === 'fr'
                    ? 'Disponible en présentiel, hybride ou full-remote international.'
                    : 'Available on-site, hybrid, or international full-remote.'
                }}
              </p>
            </div>

            <div class="mt-6 pt-4 border-t border-surface flex items-center justify-between text-xs font-mono text-on-muted">
              <span>IFRI · GÉNIE LOGICIEL</span>
              <span class="text-primary font-bold">FR / EN</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
