<script setup lang="ts">
/**
 * @file components/Footer.vue
 * @description Pied de page global avec logo officiel `JB.`, présentation bilingue,
 * liens rapides vers les projets phares et coordonnées de contact.
 */
import { useI18n } from '../composables/useI18n'
import brandLogo from '../assets/logo.svg'
const { lang, t } = useI18n()
</script>

<template>
  <footer class="bg-surface pt-16 sm:pt-20 pb-24 md:pb-10 border-t border-surface overflow-hidden relative">
    <!-- Decorative background elements -->
    <div
      class="absolute top-0 right-0 w-96 h-96 bg-primary/5 blur-[120px] rounded-full -mr-48 -mt-48 pointer-events-none"
    ></div>
    <div
      class="absolute bottom-0 left-0 w-64 h-64 bg-primary/5 blur-[100px] rounded-full -ml-32 -mb-32 pointer-events-none"
    ></div>

    <div class="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 sm:gap-12 mb-12 sm:mb-16">
        <!-- Logo & Tagline -->
        <div class="col-span-1 sm:col-span-2">
          <router-link
            to="/"
            class="group inline-flex items-center mb-6"
            aria-label="JB Dev Accueil"
          >
            <img
              :src="brandLogo"
              alt="JB Dev Logo"
              class="w-11 h-11 rounded-xl shadow-md group-hover:scale-105 transition-transform duration-300"
            />
          </router-link>
          <p class="text-on-muted text-sm sm:text-base max-w-xs leading-relaxed mb-6 sm:mb-8">
            {{
              lang === 'fr'
                ? 'Créateur digital & Développeur Fullstack. Je transforme des idées complexes en solutions digitales élégantes et performantes.'
                : 'Digital Creator & Fullstack Developer. Transforming complex ideas into elegant digital solutions.'
            }}
          </p>
          <div class="flex gap-3.5">
            <a
              href="https://linkedin.com/in/adjahoto-jean-benisse"
              target="_blank"
              rel="noopener noreferrer"
              class="w-10 h-10 rounded-full border border-surface card-bg flex items-center justify-center hover:bg-primary hover:border-primary hover:text-white transition-all text-sm font-semibold"
              >in</a
            >
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              class="w-10 h-10 rounded-full border border-surface card-bg flex items-center justify-center hover:bg-primary hover:border-primary hover:text-white transition-all text-sm font-semibold"
              >gh</a
            >
          </div>
        </div>

        <!-- Links -->
        <div>
          <h4 class="font-heading font-bold text-sm uppercase tracking-widest text-on-surface mb-5 sm:mb-6">
            {{ t.nav.projects }}
          </h4>
          <ul class="space-y-3.5">
            <li>
              <router-link to="/#projets" class="text-on-muted hover:text-primary transition-colors text-sm"
                >K-Talent</router-link
              >
            </li>
            <li>
              <router-link to="/#projets" class="text-on-muted hover:text-primary transition-colors text-sm"
                >Osons</router-link
              >
            </li>
            <li>
              <router-link to="/#projets" class="text-on-muted hover:text-primary transition-colors text-sm"
                >PharmaFinder Bénin</router-link
              >
            </li>
          </ul>
        </div>

        <!-- Contact Info -->
        <div>
          <h4 class="font-heading font-bold text-sm uppercase tracking-widest text-on-surface mb-5 sm:mb-6">
            {{ t.nav.contact }}
          </h4>
          <ul class="space-y-3.5">
            <li class="text-sm text-on-muted flex items-start gap-3">
              <span class="text-primary shrink-0">📍</span>
              <span>{{ t.contact.city }}, {{ t.contact.country }}</span>
            </li>
            <li class="text-sm text-on-muted flex items-center gap-3 break-all">
              <span class="text-primary shrink-0">✉</span>
              <a href="mailto:jeanbenissea@gmail.com" class="hover:text-primary transition-colors">
                jeanbenissea@gmail.com
              </a>
            </li>
          </ul>
        </div>
      </div>

      <!-- Bottom Bar -->
      <div class="pt-7 border-t border-surface/50 flex items-center justify-center md:justify-start">
        <p class="text-xs text-on-muted text-center md:text-left">
          © 2026 Jean Bénisse Adjahoto. {{ lang === 'fr' ? 'Tous droits réservés.' : 'All Rights Reserved.' }}
        </p>
      </div>
    </div>
  </footer>
</template>
