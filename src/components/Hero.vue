<script setup lang="ts">
/**
 * @file components/Hero.vue
 * @description Section d'introduction (Hero) cyber-futuriste :
 * - Grille architecturale `cyber-grid`, titre dégradé animé, appels à l'action et téléchargement du CV PDF.
 * - Bandeau de 4 indicateurs clés en glassmorphism (Technologies, Projets, Certifications, Diplôme).
 * - Portrait encadré style HUD avec badge circulaire rotatif SVG (« HIRE ME • DISPONIBLE »).
 */
import { useI18n } from '../composables/useI18n'
import cvFile from '../assets/cv.pdf'

const { lang, t } = useI18n()
</script>

<template>
  <section class="min-h-screen flex items-center relative overflow-hidden bg-surface pt-24 sm:pt-28 pb-16 sm:pb-20">
    <!-- Futuristic architectural cyber-grid + radial glows -->
    <div class="absolute inset-0 cyber-grid cyber-grid-mask pointer-events-none"></div>
    <div class="absolute inset-0 hero-gradient-1 pointer-events-none"></div>
    <div class="absolute inset-0 hero-gradient-2 pointer-events-none"></div>

    <!-- Ambient red orb -->
    <div
      class="absolute top-1/4 right-1/4 w-[420px] h-[420px] rounded-full pointer-events-none blur-[130px] opacity-20 bg-primary"
    ></div>

    <div class="max-w-[1536px] mx-auto px-4 sm:px-6 w-full lg:px-12 relative z-10">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        <!-- Left column (7/12) -->
        <div class="lg:col-span-7">
          <!-- Top row: Status pill + Rotating HIRE ME badge on mobile/desktop -->
          <div class="flex flex-wrap items-center justify-between gap-4 mb-8">
            <div
              class="animate-fadeInUp delay-1 inline-flex items-center gap-2.5 badge-bg border rounded-full px-4 py-1.5 backdrop-blur-md"
            >
              <span
                class="w-2 h-2 rounded-full bg-primary"
                style="animation: pulse-glow 2s infinite"
              ></span>
              <span class="font-mono text-[11px] uppercase tracking-wider font-semibold text-primary">
                {{ t.hero.status }}
              </span>
            </div>

            <span class="hidden sm:inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-on-muted animate-fadeIn delay-2">
              <span class="text-primary">◈</span> COTONOU · FULLSTACK & DEVOPS
            </span>
          </div>

          <!-- Monumental Futuristic Name -->
          <div class="relative mb-6 animate-fadeInUp delay-2">
            <p class="font-mono text-[10px] sm:text-xs uppercase tracking-[0.22em] sm:tracking-[0.3em] text-on-muted mb-3">
              {{ lang === 'fr' ? '// INGÉNIEUR LOGICIEL & CRÉATEUR DIGITAL' : '// SOFTWARE ENGINEER & DIGITAL BUILDER' }}
            </p>
            <h1
              class="font-heading font-extrabold text-[2.35rem] sm:text-6xl lg:text-[4.5rem] leading-[1.08] tracking-tight text-on-surface break-words"
            >
              {{ t.hero.greeting }}<br />
              <span class="text-gradient-futuristic">{{ t.hero.name }}</span>
              <span class="text-primary">.</span>
            </h1>
          </div>

          <!-- Description -->
          <p
            class="animate-fadeInUp delay-3 text-base sm:text-lg md:text-xl text-on-muted max-w-xl leading-relaxed mb-10"
            v-html="t.hero.description"
          ></p>

          <!-- CTAs -->
          <div class="animate-fadeInUp delay-4 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
            <a
              href="#projets"
              class="group relative bg-primary hover:bg-primary/90 text-white font-semibold px-6 sm:px-8 py-3.5 sm:py-4 rounded-full transition-all duration-300 shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/40 hover:-translate-y-0.5 flex items-center justify-center gap-2.5"
            >
              <span>{{ t.hero.viewProjects }}</span>
              <span class="group-hover:translate-x-1 transition-transform">→</span>
            </a>

            <a
              href="#contact"
              class="futuristic-glass border font-semibold px-6 sm:px-7 py-3.5 sm:py-4 rounded-full transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/50 text-on-surface text-center"
            >
              {{ t.hero.contactMe }}
            </a>

            <a
              :href="cvFile"
              download="CV_ADJAHOTO_Jean_Benisse.pdf"
              target="_blank"
              class="group border border-primary/25 hover:border-primary text-primary px-6 py-3.5 sm:py-4 rounded-full font-bold transition-all duration-300 flex items-center justify-center gap-2 hover:-translate-y-0.5 hover:bg-primary/5"
            >
              <span class="text-base group-hover:translate-y-0.5 transition-transform">⬇</span>
              <span class="text-sm">{{ t.hero.downloadCV }}</span>
            </a>
          </div>

          <!-- Futuristic Glass Stats Strip -->
          <div
            class="animate-fadeInUp delay-5 grid grid-cols-2 sm:grid-cols-4 gap-3 mt-12"
          >
            <div class="futuristic-glass border rounded-2xl px-4 py-3.5 hover:border-primary/40 transition-colors">
              <div class="text-2xl md:text-3xl font-heading font-bold text-on-surface">15<span class="text-primary">+</span></div>
              <div class="text-[11px] text-on-muted mt-0.5">{{ t.hero.stats.techs }}</div>
            </div>
            <div class="futuristic-glass border rounded-2xl px-4 py-3.5 hover:border-primary/40 transition-colors">
              <div class="text-2xl md:text-3xl font-heading font-bold text-on-surface">08<span class="text-primary">+</span></div>
              <div class="text-[11px] text-on-muted mt-0.5">{{ lang === 'fr' ? 'Projets réalisés' : 'Projects Built' }}</div>
            </div>
            <router-link
              to="/certifications"
              class="futuristic-glass border rounded-2xl px-4 py-3.5 hover:border-primary/50 transition-colors group block"
            >
              <div class="text-2xl md:text-3xl font-heading font-bold text-primary flex items-center gap-1">
                03
                <span class="text-xs opacity-60 group-hover:translate-x-0.5 transition-transform">↗</span>
              </div>
              <div class="text-[11px] text-on-muted mt-0.5">{{ lang === 'fr' ? 'Certifs IBM & Microsoft' : 'IBM & MSFT Certs' }}</div>
            </router-link>
            <div class="futuristic-glass border rounded-2xl px-4 py-3.5 hover:border-primary/40 transition-colors">
              <div class="text-xl md:text-2xl font-heading font-bold text-on-surface leading-8 md:leading-9">
                {{ lang === 'fr' ? 'Licence' : 'B.Sc.' }}
              </div>
              <div class="text-[11px] text-on-muted mt-0.5">{{ lang === 'fr' ? 'Génie Logiciel · IFRI' : 'Software Eng · IFRI' }}</div>
            </div>
          </div>
        </div>

        <!-- Right column (5/12): Futuristic HUD Portrait + Rotating Badge + Floating Skill Pills -->
        <div class="lg:col-span-5 flex justify-center relative animate-scaleIn delay-2">
          <!-- Rotating Circular HIRE ME Badge (top-right) -->
          <a
            href="#contact"
            class="group hidden sm:flex absolute -top-6 right-2 lg:right-0 z-30 w-24 h-24 items-center justify-center rounded-full futuristic-glass border shadow-xl hover:border-primary transition-all duration-300 hover:scale-105"
            :title="t.hero.contactMe"
          >
            <svg viewBox="0 0 100 100" class="w-20 h-20 spin-badge-slow">
              <defs>
                <path
                  id="circlePath"
                  d="M 50, 50 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
                />
              </defs>
              <text class="fill-current text-on-surface font-mono text-[9.2px] uppercase tracking-[0.22em] font-bold">
                <textPath href="#circlePath">
                  • HIRE ME • DISPONIBLE • JB DEV
                </textPath>
              </text>
            </svg>
            <span
              class="absolute w-9 h-9 rounded-full bg-primary text-white flex items-center justify-center text-sm font-bold shadow-md shadow-primary/40 group-hover:rotate-45 transition-transform duration-300"
            >
              ↗
            </span>
          </a>

          <div class="relative animate-float mt-6 lg:mt-0">
            <!-- Glowing aura -->
            <div
              class="absolute -inset-5 rounded-[2rem] opacity-60 pointer-events-none"
              style="animation: glow-ring 3.5s ease-in-out infinite"
            ></div>

            <!-- Main HUD Photo Frame -->
            <div
              class="w-[260px] h-[336px] sm:w-76 sm:h-96 lg:w-84 lg:h-[430px] mx-auto rounded-3xl overflow-hidden border border-surface shadow-2xl shadow-black/40 relative group"
            >
              <img
                src="/me.jpeg"
                alt="Jean Bénisse Adjahoto"
                class="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-108"
              />
              <!-- Subtle futuristic gradient & scanline on hover -->
              <div
                class="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent"
              ></div>
              <div
                class="absolute inset-x-0 h-16 bg-gradient-to-b from-transparent via-primary/15 to-transparent opacity-0 group-hover:opacity-100 pointer-events-none scanline-sweep"
              ></div>

              <!-- Bottom inside-frame caption -->
              <div class="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white/90 font-mono text-[10px] tracking-widest uppercase">
                <span class="px-2.5 py-1 rounded-md bg-black/60 backdrop-blur-md border border-white/10">
                  ID // JB.ADJAHOTO
                </span>
                <span class="px-2 py-1 rounded-md bg-primary/90 text-white font-bold">
                  VERIFIED
                </span>
              </div>
            </div>

            <!-- HUD Neon Corner Brackets -->
            <div
              class="absolute -top-3 -left-3 w-14 h-14 border-t-2 border-l-2 border-primary rounded-tl-2xl pointer-events-none"
            ></div>
            <div
              class="absolute -bottom-3 -right-3 w-14 h-14 border-b-2 border-r-2 border-primary rounded-br-2xl pointer-events-none"
            ></div>

            <!-- Floating Pill Left: DevOps & Cloud -->
            <div
              class="hidden sm:flex items-center gap-2 absolute top-10 -left-10 futuristic-glass border rounded-full px-3.5 py-2 shadow-xl animate-fadeInUp delay-4"
            >
              <span class="w-2 h-2 rounded-full bg-primary"></span>
              <span class="text-xs font-heading font-semibold text-on-surface">DevOps & Docker</span>
            </div>

            <!-- Floating Pill Bottom-Left: Stack -->
            <div
              class="absolute -bottom-5 left-1/2 -translate-x-1/2 sm:left-auto sm:translate-x-0 sm:-left-8 w-max max-w-[90vw] futuristic-glass border rounded-2xl px-4 py-3 shadow-2xl animate-fadeInUp delay-5"
            >
              <p class="font-mono text-[9px] text-primary uppercase tracking-[0.2em] mb-0.5">
                {{ t.hero.stack }} // CORE
              </p>
              <p class="text-xs sm:text-sm font-heading font-bold text-on-surface">
                Vue.js · React · FastAPI · Python
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
