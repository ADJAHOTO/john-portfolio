<script setup lang="ts">
/**
 * @file components/Services.vue
 * @description Section interactive « Mes Spécialisations / Services » sous forme d'accordéon numéroté (01 à 05).
 * L'élément sélectionné s'ouvre en panneau sombre à fort contraste avec ses livrables et un terminal d'architecture HUD.
 */
import { ref } from 'vue'
import { useScrollReveal } from '../composables/useScrollReveal'
import { useI18n } from '../composables/useI18n'

const sectionRef = ref<HTMLElement | null>(null)
useScrollReveal(sectionRef)
const { t } = useI18n()

// Index du service actuellement ouvert dans l'accordéon (0 par défaut, -1 si tous sont fermés)
const activeIndex = ref<number>(0)

// Fonction qui ouvre le service cliqué ou le referme si on reclique dessus
const toggleService = (index: number) => {
  activeIndex.value = activeIndex.value === index ? -1 : index
}

// Données techniques affichées dans le petit terminal HUD à droite de chaque service ouvert
const blueprints = [
  {
    code: 'UI.ENGINE // SPA_SSR',
    lines: ['<RouterView transition="cyber" />', 'frameworks: Vue 3 · React · Angular', 'fps: 60 · Lighthouse: 99/100'],
    nodes: ['Vue 3', 'React', 'Angular', 'TS'],
  },
  {
    code: 'API.CORE // ASYNC_REST',
    lines: ['POST /api/v1/auth/jwt -> 200 OK', 'latency: 14ms · RBAC multi-roles', 'workers: Uvicorn + Gunicorn'],
    nodes: ['FastAPI', 'Django', 'Express', 'REST'],
  },
  {
    code: 'DEVOPS.PIPE // CLOUD_NATIVE',
    lines: ['pipeline: build -> test -> deploy', 'containers: Docker + Kubernetes', 'status: Zero-Downtime Active'],
    nodes: ['Docker', 'K8s', 'CI/CD', 'Linux'],
  },
  {
    code: 'DATA.LAYER // ACID_CLUSTER',
    lines: ['SELECT * FROM indexed_cluster;', 'replication: primary + read_pool', 'integrity: 99.99% ACID'],
    nodes: ['PostgreSQL', 'MongoDB', 'SQL', 'Firebase'],
  },
  {
    code: 'AI.LAB // ML_INFERENCE',
    lines: ['model.fit(X_train, y_train)', 'llm_stream: OpenAI + RAG Engine', 'insights: Real-time Analytics'],
    nodes: ['Python', 'Scikit', 'Pandas', 'LLM'],
  },
]
</script>

<template>
  <section
    ref="sectionRef"
    id="services"
    class="scroll-mt-24 py-20 sm:py-28 px-4 sm:px-6 lg:px-12 bg-surface relative overflow-hidden"
  >
    <div class="absolute inset-0 cyber-grid opacity-50 pointer-events-none"></div>

    <div class="max-w-[1536px] mx-auto w-full relative z-10">
      <!-- Header -->
      <div class="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16" data-reveal="up">
        <div>
          <div class="inline-flex items-center gap-2.5 mb-3">
            <span class="w-6 h-[2px] bg-primary"></span>
            <span class="font-mono text-xs font-bold uppercase tracking-[0.25em] text-primary">
              {{ t.services.badge }}
            </span>
          </div>
          <h2 class="font-heading font-bold text-3xl sm:text-4xl md:text-5xl text-on-surface leading-tight">
            {{ t.services.title }}
          </h2>
        </div>
        <p class="text-on-muted max-w-md text-sm md:text-base leading-relaxed">
          {{ t.services.subtitle }}
        </p>
      </div>

      <!-- Interactive Numbered Accordion (01 - 05) -->
      <div class="space-y-4">
        <div
          v-for="(service, idx) in t.services.items"
          :key="service.num"
          data-reveal="up"
          :data-delay="Number(idx) + 1"
        >
          <div
            @click="toggleService(Number(idx))"
            class="rounded-3xl border transition-all duration-500 cursor-pointer overflow-hidden"
            :class="
              activeIndex === Number(idx)
                ? 'bg-[#0b0b0b] text-white border-primary/50 shadow-[0_24px_60px_rgba(227,27,35,0.16)]'
                : 'card-bg border-surface hover:border-primary/35'
            "
          >
          <!-- Top Bar (Always visible) -->
          <div class="px-5 sm:px-6 md:px-10 py-5 sm:py-6 md:py-7 flex items-center justify-between gap-3 sm:gap-4">
            <div class="flex items-center gap-3.5 sm:gap-5 md:gap-8 min-w-0">
              <span
                class="font-mono text-xs sm:text-sm md:text-base font-bold tracking-wider shrink-0"
                :class="activeIndex === Number(idx) ? 'text-primary' : 'text-on-muted'"
              >
                {{ service.num }}.
              </span>
              <h3
                class="font-heading font-bold text-lg sm:text-xl md:text-2xl lg:text-3xl leading-snug transition-colors"
                :class="activeIndex === Number(idx) ? 'text-white' : 'text-on-surface'"
              >
                {{ service.title }}
              </h3>
            </div>

            <div class="flex items-center gap-4 shrink-0">
              <span
                class="hidden lg:inline-block font-mono text-[11px] uppercase tracking-wider px-3 py-1 rounded-full border"
                :class="
                  activeIndex === Number(idx)
                    ? 'border-primary/40 bg-primary/15 text-primary'
                    : 'border-surface text-on-muted'
                "
              >
                {{ service.metrics }}
              </span>

              <span
                class="w-9 h-9 sm:w-11 sm:h-11 rounded-full flex items-center justify-center text-sm sm:text-base font-bold transition-all duration-400"
                :class="
                  activeIndex === Number(idx)
                    ? 'bg-primary text-white rotate-45 shadow-lg shadow-primary/40'
                    : 'icon-circle border text-on-surface hover:border-primary'
                "
              >
                ↗
              </span>
            </div>
          </div>

          <!-- Expanded Futuristic Content -->
          <div
            v-show="activeIndex === Number(idx)"
            class="px-5 sm:px-6 md:px-10 pb-6 sm:pb-8 md:pb-10 pt-4 border-t border-white/10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center animate-fadeIn"
          >
            <!-- Left description & deliverable pills -->
            <div class="lg:col-span-7 space-y-6">
              <p class="text-white/75 text-base md:text-lg leading-relaxed max-w-2xl">
                {{ service.description }}
              </p>

              <div class="flex flex-wrap gap-2.5">
                <span
                  v-for="tag in service.tags"
                  :key="tag"
                  class="px-4 py-2 rounded-xl text-xs font-mono font-semibold bg-white/[0.06] border border-white/10 text-white/90 hover:border-primary/50 transition-colors"
                >
                  <span class="text-primary mr-1.5">▹</span>{{ tag }}
                </span>
              </div>
            </div>

            <!-- Right futuristic HUD Architecture Terminal -->
            <div class="lg:col-span-5">
              <div
                class="rounded-2xl bg-[#121212] border border-white/10 p-5 relative overflow-hidden"
              >
                <div
                  class="absolute top-0 right-0 w-32 h-32 bg-primary/15 blur-2xl rounded-full pointer-events-none"
                ></div>

                <!-- Terminal Header -->
                <div class="flex items-center justify-between pb-3 mb-4 border-b border-white/10">
                  <div class="flex items-center gap-1.5">
                    <span class="w-2.5 h-2.5 rounded-full bg-primary"></span>
                    <span class="w-2.5 h-2.5 rounded-full bg-white/20"></span>
                    <span class="w-2.5 h-2.5 rounded-full bg-white/20"></span>
                  </div>
                  <span class="font-mono text-[10px] tracking-widest text-primary uppercase">
                    {{ blueprints[Number(idx)]?.code }}
                  </span>
                </div>

                <!-- Code / Telemetry lines -->
                <div class="font-mono text-xs space-y-2 text-white/70 mb-4">
                  <div
                    v-for="(line, li) in blueprints[Number(idx)]?.lines"
                    :key="li"
                    class="flex items-center gap-2"
                  >
                    <span class="text-primary select-none">$</span>
                    <span class="truncate">{{ line }}</span>
                  </div>
                </div>

                <!-- Connected Architecture Nodes -->
                <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-3 border-t border-white/10">
                  <div
                    v-for="node in blueprints[Number(idx)]?.nodes"
                    :key="node"
                    class="text-center py-2 px-1 rounded-lg bg-white/[0.04] border border-white/10 font-heading font-bold text-[11px] text-white"
                  >
                    {{ node }}
                  </div>
                </div>
              </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
