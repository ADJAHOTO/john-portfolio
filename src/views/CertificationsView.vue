<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from '../composables/useI18n'

import ibmDevopsPdf from '../assets/Certifications/IBM DevOps and Software Engineering.pdf'
import microsoftPythonPdf from '../assets/Certifications/Microsoft Python Development.pdf'
import ibmDataSciencePdf from '../assets/Certifications/Certificat Professionnel IBM Data Science.pdf'

interface CourseItem {
  name: string
  detail: string
}

interface CertificationItem {
  id: string
  brand: 'IBM' | 'Microsoft'
  title: string
  issuer: string
  date: string
  category: string
  shortDescription: string
  fullDescription: string
  learned: string[]
  courses: CourseItem[]
  tags: string[]
  verifyUrl: string
  pdfUrl: string
}

const router = useRouter()
const { lang, t } = useI18n()

const backHome = () => {
  router.push('/')
}

const certifications = computed<CertificationItem[]>(() => [
  {
    id: 'ibm-devops',
    brand: 'IBM',
    title: t.value.certifications.items.ibmDevops.title,
    issuer: t.value.certifications.items.ibmDevops.issuer,
    date: t.value.certifications.items.ibmDevops.date,
    category: t.value.certifications.items.ibmDevops.category,
    shortDescription: t.value.certifications.items.ibmDevops.shortDescription,
    fullDescription: t.value.certifications.items.ibmDevops.fullDescription,
    learned: t.value.certifications.items.ibmDevops.learned,
    courses: t.value.certifications.items.ibmDevops.courses,
    tags: [
      'DevOps',
      'Docker',
      'Kubernetes',
      'OpenShift',
      'CI/CD',
      'Microservices',
      'Linux & Bash',
      'Python & Flask',
      'TDD/BDD',
      'AppSec',
    ],
    verifyUrl: 'https://coursera.org/verify/professional-cert/6Y8PRV5MU24R',
    pdfUrl: ibmDevopsPdf,
  },
  {
    id: 'microsoft-python',
    brand: 'Microsoft',
    title: t.value.certifications.items.microsoftPython.title,
    issuer: t.value.certifications.items.microsoftPython.issuer,
    date: t.value.certifications.items.microsoftPython.date,
    category: t.value.certifications.items.microsoftPython.category,
    shortDescription: t.value.certifications.items.microsoftPython.shortDescription,
    fullDescription: t.value.certifications.items.microsoftPython.fullDescription,
    learned: t.value.certifications.items.microsoftPython.learned,
    courses: t.value.certifications.items.microsoftPython.courses,
    tags: [
      'Python',
      'Data Analysis',
      'Automation',
      'Scripting',
      'Web Development',
      'AI Integration',
      'Cloud',
    ],
    verifyUrl: 'https://coursera.org/verify/professional-cert/E9QHFNTBA2G0',
    pdfUrl: microsoftPythonPdf,
  },
  {
    id: 'ibm-data-science',
    brand: 'IBM',
    title: t.value.certifications.items.ibmDataScience.title,
    issuer: t.value.certifications.items.ibmDataScience.issuer,
    date: t.value.certifications.items.ibmDataScience.date,
    category: t.value.certifications.items.ibmDataScience.category,
    shortDescription: t.value.certifications.items.ibmDataScience.shortDescription,
    fullDescription: t.value.certifications.items.ibmDataScience.fullDescription,
    learned: t.value.certifications.items.ibmDataScience.learned,
    courses: t.value.certifications.items.ibmDataScience.courses,
    tags: [
      'Data Science',
      'Machine Learning',
      'Python',
      'SQL',
      'Pandas & NumPy',
      'Data Visualization',
      'Generative AI',
      'Jupyter',
    ],
    verifyUrl: 'https://coursera.org/verify/professional-cert/PPVN91OUTGCY',
    pdfUrl: ibmDataSciencePdf,
  },
])

const totalCourses = computed(() =>
  certifications.value.reduce((acc, cert) => acc + cert.courses.length, 0),
)

const selectedCertId = ref<string | null>(null)
const selectedCert = computed(
  () => certifications.value.find((c) => c.id === selectedCertId.value) ?? null,
)

const openModal = (cert: CertificationItem) => {
  selectedCertId.value = cert.id
}

const closeModal = () => {
  selectedCertId.value = null
}

const onKeydown = (e: KeyboardEvent) => {
  if (e.key === 'Escape' && selectedCertId.value) {
    closeModal()
  }
}

watch(selectedCertId, (val) => {
  document.body.style.overflow = val ? 'hidden' : ''
})

const pageReady = ref(false)
onMounted(() => {
  window.addEventListener('keydown', onKeydown)
  requestAnimationFrame(() => {
    setTimeout(() => {
      pageReady.value = true
    }, 50)
  })
})

onUnmounted(() => {
  window.removeEventListener('keydown', onKeydown)
  document.body.style.overflow = ''
})
</script>

<template>
  <main class="min-h-screen pt-24 sm:pt-32 pb-20 sm:pb-24 px-4 sm:px-6 lg:px-12 bg-surface relative overflow-hidden">
    <!-- Particules de fond -->
    <div class="absolute inset-0 pointer-events-none overflow-hidden">
      <div class="particle particle-1"></div>
      <div class="particle particle-2"></div>
      <div class="particle particle-3"></div>
    </div>

    <!-- Gradient de fond subtil -->
    <div
      class="absolute top-0 right-0 w-[600px] h-[600px] pointer-events-none"
      style="
        background: radial-gradient(ellipse at top right, rgba(227, 27, 35, 0.06), transparent 65%);
        border-radius: 50%;
      "
    ></div>

    <div class="max-w-[1200px] mx-auto w-full relative z-10">
      <!-- Header animé -->
      <div class="flex flex-col gap-4 mb-12 sm:mb-16">
        <!-- Bouton retour -->
        <button
          @click="backHome"
          class="w-fit flex items-center gap-2 text-on-muted hover:text-primary transition-all duration-300 text-sm font-semibold mb-2 group cursor-pointer"
          :class="pageReady ? 'animate-slideInLeft' : 'opacity-0'"
          style="animation-delay: 0.05s"
        >
          <span class="inline-block group-hover:-translate-x-1 transition-transform duration-200"
            >←</span
          >
          {{ lang === 'fr' ? "Retour à l'accueil" : 'Back to home' }}
        </button>

        <!-- Badge + Titre -->
        <div :class="pageReady ? 'animate-fadeInUp' : 'opacity-0'" style="animation-delay: 0.12s">
          <span class="text-primary text-sm font-semibold uppercase tracking-wider">
            {{ t.certifications.badge }}
          </span>
          <h1
            class="font-heading font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl mt-2 text-on-surface leading-tight"
          >
            {{ t.certifications.title }}
          </h1>
          <div
            :class="pageReady ? 'line-reveal' : 'w-0'"
            class="mt-5 h-0.5 bg-gradient-to-r from-primary to-transparent rounded-full transition-all duration-1000"
            style="transition-delay: 0.4s"
          ></div>
        </div>

        <!-- Sous-titre -->
        <p
          :class="pageReady ? 'animate-fadeInUp' : 'opacity-0'"
          style="animation-delay: 0.22s"
          class="text-on-muted max-w-2xl text-base leading-relaxed"
        >
          {{ t.certifications.subtitle }}
        </p>

        <!-- Compteurs -->
        <div
          :class="pageReady ? 'animate-fadeInUp' : 'opacity-0'"
          style="animation-delay: 0.3s"
          class="flex flex-wrap items-center gap-8 mt-2"
        >
          <div class="flex items-center gap-3">
            <span class="text-3xl font-heading font-bold text-primary">{{
              certifications.length
            }}</span>
            <span class="text-on-muted text-sm">{{ t.certifications.countLabel }}</span>
          </div>
          <div class="hidden sm:block h-6 w-px bg-surface border-r border-surface"></div>
          <div class="flex items-center gap-3">
            <span class="text-3xl font-heading font-bold text-on-surface">{{ totalCourses }}</span>
            <span class="text-on-muted text-sm">{{ t.certifications.totalCoursesLabel }}</span>
          </div>
        </div>
      </div>

      <!-- Liste des certifications -->
      <div class="flex flex-col gap-5">
        <button
          v-for="(cert, i) in certifications"
          :key="cert.id"
          type="button"
          @click="openModal(cert)"
          class="cert-card group text-left card-bg card-shimmer border border-surface rounded-2xl p-5 sm:p-6 md:p-8 transition-all duration-400 cursor-pointer w-full"
          :class="pageReady ? 'animate-cardEntrance' : 'opacity-0'"
          :style="`animation-delay: ${0.28 + i * 0.1}s;`"
        >
          <div class="flex flex-col md:flex-row md:items-center gap-6">
            <!-- Badge organisme -->
            <div
              class="shrink-0 w-16 h-16 md:w-20 md:h-20 rounded-2xl border border-surface flex flex-col items-center justify-center relative overflow-hidden transition-transform duration-300 group-hover:scale-105"
              :class="
                cert.brand === 'IBM'
                  ? 'bg-blue-500/10 border-blue-500/20'
                  : 'bg-emerald-500/10 border-emerald-500/20'
              "
            >
              <!-- Microsoft 4-squares icon -->
              <div v-if="cert.brand === 'Microsoft'" class="grid grid-cols-2 gap-1 w-7 h-7 mb-1">
                <span class="bg-[#F25022] rounded-[2px]"></span>
                <span class="bg-[#7FBA00] rounded-[2px]"></span>
                <span class="bg-[#00A4EF] rounded-[2px]"></span>
                <span class="bg-[#FFB900] rounded-[2px]"></span>
              </div>
              <!-- IBM typographic badge -->
              <span
                v-else
                class="font-heading font-extrabold text-xl tracking-widest text-blue-500"
              >
                IBM
              </span>
              <span class="text-[9px] font-semibold uppercase tracking-wider text-on-muted">
                Coursera
              </span>
            </div>

            <!-- Contenu principal -->
            <div class="flex-1 min-w-0">
              <div class="flex flex-wrap items-center gap-2.5 mb-2">
                <span class="text-primary text-xs font-semibold uppercase tracking-wider">
                  {{ cert.category }}
                </span>
                <span class="text-on-muted text-xs">•</span>
                <span class="text-on-muted text-xs font-medium">{{ cert.date }}</span>
                <span
                  class="badge-bg border text-primary text-[11px] font-semibold px-2.5 py-0.5 rounded-full"
                >
                  {{ cert.courses.length }} {{ t.certifications.coursesCount }}
                </span>
              </div>

              <h2
                class="font-heading font-bold text-xl md:text-2xl text-on-surface group-hover:text-primary transition-colors duration-300"
              >
                {{ cert.title }}
              </h2>

              <p class="text-on-muted text-sm md:text-base mt-2 leading-relaxed line-clamp-2">
                {{ cert.shortDescription }}
              </p>

              <!-- Tags -->
              <div class="flex flex-wrap gap-1.5 mt-4">
                <span
                  v-for="tag in cert.tags.slice(0, 6)"
                  :key="tag"
                  class="text-[11px] font-medium px-2.5 py-1 rounded-full tag-bg group-hover:border-primary/20 transition-colors"
                >
                  {{ tag }}
                </span>
                <span
                  v-if="cert.tags.length > 6"
                  class="text-[11px] font-medium px-2.5 py-1 rounded-full tag-bg"
                >
                  +{{ cert.tags.length - 6 }}
                </span>
              </div>
            </div>

            <!-- Action droite -->
            <div class="shrink-0 flex items-center md:flex-col md:items-end justify-between gap-2">
              <span
                class="inline-flex items-center gap-2 text-xs md:text-sm font-semibold text-primary group-hover:translate-x-1 transition-transform duration-300"
              >
                {{ t.certifications.clickHint }}
                <span class="text-base">→</span>
              </span>
            </div>
          </div>
        </button>
      </div>
    </div>

    <!-- Modale détaillée -->
    <Teleport to="body">
      <Transition name="modal">
        <div
          v-if="selectedCert"
          class="fixed inset-0 z-[200] flex items-end sm:items-center justify-center p-2.5 sm:p-6 bg-black/75 backdrop-blur-md"
          @click.self="closeModal"
          role="dialog"
          aria-modal="true"
          :aria-label="selectedCert.title"
        >
          <div
            class="modal-panel card-bg border border-surface rounded-3xl w-full max-w-3xl max-h-[92dvh] sm:max-h-[90vh] flex flex-col overflow-hidden shadow-2xl shadow-black/50"
          >
            <!-- En-tête modale -->
            <div class="p-5 sm:p-6 md:p-8 border-b border-surface flex items-start justify-between gap-3 sm:gap-4">
              <div>
                <div class="flex flex-wrap items-center gap-2.5 mb-2">
                  <span
                    class="badge-bg border text-primary text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full"
                  >
                    {{ selectedCert.category }}
                  </span>
                  <span class="text-xs text-on-muted font-medium">
                    {{ t.certifications.issuedBy }}
                    <strong class="text-on-surface">{{ selectedCert.issuer }}</strong>
                  </span>
                  <span class="text-on-muted text-xs">•</span>
                  <span class="text-xs text-on-muted">
                    {{ t.certifications.completedOn }}
                    <strong class="text-on-surface">{{ selectedCert.date }}</strong>
                  </span>
                </div>
                <h2 class="font-heading font-bold text-xl sm:text-2xl md:text-3xl text-on-surface leading-snug">
                  {{ selectedCert.title }}
                </h2>
              </div>

              <button
                type="button"
                @click="closeModal"
                class="shrink-0 w-10 h-10 rounded-full border border-surface icon-circle flex items-center justify-center text-on-muted hover:text-primary hover:border-primary/40 transition-all duration-200 cursor-pointer"
                :title="t.certifications.modal.close"
              >
                ✕
              </button>
            </div>

            <!-- Corps scrollable -->
            <div class="p-5 sm:p-6 md:p-8 overflow-y-auto space-y-7 sm:space-y-8 flex-1">
              <!-- Présentation -->
              <div>
                <h3
                  class="text-xs font-bold uppercase tracking-widest text-primary mb-2.5 flex items-center gap-2"
                >
                  <span class="w-2 h-2 rounded-full bg-primary"></span>
                  {{ t.certifications.modal.overview }}
                </h3>
                <p class="text-on-muted text-sm md:text-base leading-relaxed">
                  {{ selectedCert.fullDescription }}
                </p>
              </div>

              <!-- Ce que j'ai appris -->
              <div>
                <h3
                  class="text-xs font-bold uppercase tracking-widest text-primary mb-3.5 flex items-center gap-2"
                >
                  <span class="w-2 h-2 rounded-full bg-primary"></span>
                  {{ t.certifications.modal.learnedTitle }}
                </h3>
                <ul class="grid grid-cols-1 gap-2.5">
                  <li
                    v-for="(item, idx) in selectedCert.learned"
                    :key="idx"
                    class="flex items-start gap-3 text-sm text-on-surface/90 bg-surface-2/60 border border-surface rounded-xl px-4 py-3"
                  >
                    <span class="text-primary font-bold mt-0.5 shrink-0">✓</span>
                    <span class="leading-relaxed">{{ item }}</span>
                  </li>
                </ul>
              </div>

              <!-- Programme détaillé des cours -->
              <div>
                <div class="flex items-center justify-between mb-3.5">
                  <h3
                    class="text-xs font-bold uppercase tracking-widest text-primary flex items-center gap-2"
                  >
                    <span class="w-2 h-2 rounded-full bg-primary"></span>
                    {{ t.certifications.modal.coursesTitle }}
                  </h3>
                  <span class="text-xs font-semibold text-on-muted">
                    {{ selectedCert.courses.length }} {{ t.certifications.coursesCount }}
                  </span>
                </div>

                <div class="grid grid-cols-1 gap-2.5">
                  <div
                    v-for="(course, idx) in selectedCert.courses"
                    :key="course.name"
                    class="flex items-start gap-3.5 p-3.5 rounded-xl border border-surface bg-surface/50 hover:border-primary/30 transition-colors"
                  >
                    <span
                      class="shrink-0 w-7 h-7 rounded-lg badge-bg border text-primary font-heading font-bold text-xs flex items-center justify-center mt-0.5"
                    >
                      {{ String(idx + 1).padStart(2, '0') }}
                    </span>
                    <div>
                      <div class="font-heading font-semibold text-sm text-on-surface">
                        {{ course.name }}
                      </div>
                      <p class="text-xs text-on-muted mt-0.5 leading-relaxed">
                        {{ course.detail }}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Compétences / Tags -->
              <div class="flex flex-wrap gap-2 pt-1">
                <span
                  v-for="tag in selectedCert.tags"
                  :key="tag"
                  class="text-xs font-medium px-3 py-1 rounded-full tag-bg"
                >
                  {{ tag }}
                </span>
              </div>
            </div>

            <!-- Pied de modale (liens PDF + Vérification Coursera) -->
            <div
              class="p-4 sm:p-5 md:px-8 border-t border-surface flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-between gap-2.5 sm:gap-3 bg-surface/40"
            >
              <div class="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3">
                <a
                  :href="selectedCert.pdfUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary/85 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-all duration-300 hover:shadow-lg hover:shadow-primary/25"
                >
                  <span>📄</span>
                  {{ t.certifications.modal.viewPdf }}
                </a>
                <a
                  :href="selectedCert.verifyUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex items-center justify-center gap-2 btn-outline-theme border text-sm font-semibold px-5 py-2.5 rounded-full transition-all duration-300 hover:border-primary hover:text-primary"
                >
                  {{ t.certifications.modal.verifyCoursera }} ↗
                </a>
              </div>

              <button
                type="button"
                @click="closeModal"
                class="text-xs font-semibold text-on-muted hover:text-on-surface px-3 py-2 cursor-pointer"
              >
                {{ t.certifications.modal.close }}
              </button>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </main>
</template>

<style scoped>
.line-reveal {
  width: 90px;
}

.cert-card {
  transition:
    transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1),
    box-shadow 0.35s ease,
    border-color 0.35s ease;
}

.cert-card:hover {
  transform: translateY(-4px);
  border-color: rgba(227, 27, 35, 0.45);
  box-shadow:
    0 20px 44px rgba(0, 0, 0, 0.2),
    0 0 0 1px rgba(227, 27, 35, 0.2);
}

.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.25s ease;
}
.modal-enter-active .modal-panel,
.modal-leave-active .modal-panel {
  transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}
.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}
.modal-enter-from .modal-panel,
.modal-leave-to .modal-panel {
  transform: scale(0.95) translateY(16px);
}

.particle {
  position: absolute;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(227, 27, 35, 0.14), transparent 70%);
  pointer-events: none;
  animation: float-particle 12s ease-in-out infinite;
}
.particle-1 {
  width: 280px;
  height: 280px;
  top: 12%;
  left: -80px;
  animation-delay: 0s;
}
.particle-2 {
  width: 220px;
  height: 220px;
  top: 55%;
  right: -60px;
  animation-delay: 4s;
}
.particle-3 {
  width: 170px;
  height: 170px;
  bottom: 8%;
  left: 35%;
  animation-delay: 8s;
}
@keyframes float-particle {
  0%,
  100% {
    transform: translateY(0) scale(1);
    opacity: 0.6;
  }
  50% {
    transform: translateY(-30px) scale(1.1);
    opacity: 1;
  }
}
</style>
