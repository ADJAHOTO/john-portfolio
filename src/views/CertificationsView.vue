<script setup lang="ts">
/**
 * @file views/CertificationsView.vue
 * @description Page dédiée `/certifications` présentant les certificats professionnels officiels.
 * Au clic sur une carte, ouvre une modale accessible (fermable via Échap, clic extérieur ou bouton ✕)
 * détaillant le programme, les compétences acquises, la liste complète des cours, le PDF officiel
 * bundlé par Vite et l'URL publique de vérification Coursera.
 *
 * Pour ajouter une certification :
 * 1. Placer le PDF dans `src/assets/Certifications/` et l'importer ci-dessous.
 * 2. Déclarer ses textes et la liste de ses cours en FR/EN dans `src/composables/useI18n.ts`.
 * 3. Ajouter l'objet dans `certifications`.
 */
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
  code: string
  credentialId: string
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

// Fonction qui permet de retourner sur la page d'accueil
const backHome = () => {
  router.push('/')
}

// Liste complète des certifications avec leurs cours, PDF et liens de vérification Coursera
const certifications = computed<CertificationItem[]>(() => [
  {
    id: 'ibm-devops',
    code: 'CERT // 01',
    credentialId: '6Y8PRV5MU24R',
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
    code: 'CERT // 02',
    credentialId: 'E9QHFNTBA2G0',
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
    code: 'CERT // 03',
    credentialId: 'PPVN91OUTGCY',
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

// On calcule automatiquement le nombre total de cours validés sur l'ensemble des certificats
const totalCourses = computed(() =>
  certifications.value.reduce((acc, cert) => acc + cert.courses.length, 0),
)

// Identifiant de la certification actuellement ouverte dans la modale (null si fermée)
const selectedCertId = ref<string | null>(null)

// On récupère l'objet complet de la certification sélectionnée pour alimenter la modale
const selectedCert = computed(
  () => certifications.value.find((c) => c.id === selectedCertId.value) ?? null,
)

// Fonction qui ouvre la modale détaillée pour une certification donnée
const openModal = (cert: CertificationItem) => {
  selectedCertId.value = cert.id
}

// Fonction qui referme la modale active
const closeModal = () => {
  selectedCertId.value = null
}

// Ferme la modale lorsque l'utilisateur appuie sur la touche Échap du clavier
const onKeydown = (e: KeyboardEvent) => {
  if (e.key === 'Escape' && selectedCertId.value) {
    closeModal()
  }
}

// On bloque le défilement de l'arrière-plan tant que la modale est ouverte
watch(selectedCertId, (val) => {
  document.body.style.overflow = val ? 'hidden' : ''
})

// Contrôle les animations d'apparition à l'ouverture de la page et branche l'écoute clavier
const pageReady = ref(false)
onMounted(() => {
  window.addEventListener('keydown', onKeydown)
  requestAnimationFrame(() => {
    setTimeout(() => {
      pageReady.value = true
    }, 40)
  })
})

// Nettoyage des écouteurs et réactivation du scroll à la destruction du composant
onUnmounted(() => {
  window.removeEventListener('keydown', onKeydown)
  document.body.style.overflow = ''
})
</script>

<template>
  <main class="min-h-screen pt-24 sm:pt-32 pb-20 sm:pb-28 px-4 sm:px-6 lg:px-12 bg-surface relative overflow-hidden">
    <!-- Futuristic Cyber Grid & Ambient Glows -->
    <div class="absolute inset-0 cyber-grid cyber-grid-mask pointer-events-none"></div>
    <div
      class="absolute top-0 right-0 w-[550px] h-[550px] pointer-events-none blur-[130px] opacity-15 bg-primary rounded-full"
    ></div>

    <div class="max-w-[1280px] mx-auto w-full relative z-10">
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

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div
            class="lg:col-span-7"
            :class="pageReady ? 'animate-fadeInUp' : 'opacity-0'"
            style="animation-delay: 0.08s"
          >
            <div class="inline-flex items-center gap-2.5 mb-3">
              <span class="w-6 h-[2px] bg-primary"></span>
              <span class="font-mono text-xs font-bold uppercase tracking-[0.25em] text-primary">
                {{ t.certifications.badge }} // CREDENTIALS.VAULT
              </span>
            </div>

            <h1
              class="font-heading font-extrabold text-3xl sm:text-5xl lg:text-6xl text-on-surface leading-tight"
            >
              {{ lang === 'fr' ? 'Mes ' : 'My ' }}
              <span class="text-gradient-futuristic">Certifications</span>
              <span class="text-primary">.</span>
            </h1>

            <p class="text-on-muted max-w-2xl text-sm sm:text-base leading-relaxed mt-4">
              {{ t.certifications.subtitle }}
            </p>
          </div>

          <!-- 3 Telemetry Bento Stats -->
          <div
            class="lg:col-span-5 grid grid-cols-3 gap-3"
            :class="pageReady ? 'animate-fadeInUp' : 'opacity-0'"
            style="animation-delay: 0.16s"
          >
            <div class="futuristic-glass border rounded-2xl p-3.5 sm:p-4">
              <div class="font-mono text-[9px] uppercase tracking-widest text-primary">// CERTIFS</div>
              <div class="text-2xl sm:text-3xl font-heading font-extrabold text-on-surface mt-1">
                0{{ certifications.length }}
              </div>
              <div class="text-[11px] text-on-muted mt-0.5 truncate">IBM & Microsoft</div>
            </div>
            <div class="futuristic-glass border rounded-2xl p-3.5 sm:p-4">
              <div class="font-mono text-[9px] uppercase tracking-widest text-primary">// MODULES</div>
              <div class="text-2xl sm:text-3xl font-heading font-extrabold text-on-surface mt-1">
                {{ totalCourses }}
              </div>
              <div class="text-[11px] text-on-muted mt-0.5 truncate">
                {{ lang === 'fr' ? 'Cours validés' : 'Courses passed' }}
              </div>
            </div>
            <div class="futuristic-glass border rounded-2xl p-3.5 sm:p-4">
              <div class="font-mono text-[9px] uppercase tracking-widest text-emerald-500">// STATUS</div>
              <div class="text-2xl sm:text-3xl font-heading font-extrabold text-emerald-500 mt-1">
                100%
              </div>
              <div class="text-[11px] text-on-muted mt-0.5 truncate">Coursera Verified</div>
            </div>
          </div>
        </div>
      </div>

      <!-- Futuristic Cyber Vault List -->
      <div class="flex flex-col gap-6">
        <button
          v-for="(cert, i) in certifications"
          :key="cert.id"
          type="button"
          @click="openModal(cert)"
          class="cert-card group text-left card-bg border border-surface rounded-3xl overflow-hidden transition-all duration-400 cursor-pointer w-full relative"
          :class="pageReady ? 'animate-cardEntrance' : 'opacity-0'"
          :style="`animation-delay: ${0.18 + i * 0.1}s;`"
        >
          <!-- Top HUD Strip -->
          <div class="px-5 sm:px-8 py-3 bg-[#0f0f0f] border-b border-white/10 flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono uppercase tracking-widest">
            <div class="flex items-center gap-3">
              <span class="text-primary font-bold">{{ cert.code }}</span>
              <span class="text-white/30">|</span>
              <span class="text-white/60">ID: {{ cert.credentialId }}</span>
            </div>
            <div class="flex items-center gap-2 text-emerald-400 font-semibold">
              <span class="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
              <span>VERIFIED · {{ cert.date }}</span>
            </div>
          </div>

          <!-- Main Card Body -->
          <div class="p-5 sm:p-7 md:p-8 flex flex-col md:flex-row md:items-center gap-6">
            <!-- Issuer Holographic Emblem -->
            <div
              class="shrink-0 w-16 h-16 sm:w-20 sm:h-20 rounded-2xl border flex flex-col items-center justify-center relative overflow-hidden transition-transform duration-300 group-hover:scale-105"
              :class="
                cert.brand === 'IBM'
                  ? 'bg-blue-500/10 border-blue-500/25 shadow-[0_0_24px_rgba(59,130,246,0.12)]'
                  : 'bg-emerald-500/10 border-emerald-500/25 shadow-[0_0_24px_rgba(16,185,129,0.12)]'
              "
            >
              <div v-if="cert.brand === 'Microsoft'" class="grid grid-cols-2 gap-1 w-7 h-7 mb-1">
                <span class="bg-[#F25022] rounded-[2px]"></span>
                <span class="bg-[#7FBA00] rounded-[2px]"></span>
                <span class="bg-[#00A4EF] rounded-[2px]"></span>
                <span class="bg-[#FFB900] rounded-[2px]"></span>
              </div>
              <span
                v-else
                class="font-heading font-extrabold text-xl tracking-widest text-blue-500"
              >
                IBM
              </span>
              <span class="font-mono text-[8px] font-bold uppercase tracking-widest text-on-muted">
                Coursera
              </span>
            </div>

            <!-- Content -->
            <div class="flex-1 min-w-0">
              <div class="flex flex-wrap items-center gap-2.5 mb-2">
                <span class="text-primary text-xs font-semibold uppercase tracking-wider">
                  {{ cert.category }}
                </span>
                <span
                  class="badge-bg border text-primary font-mono text-[11px] font-bold px-2.5 py-0.5 rounded-full"
                >
                  {{ cert.courses.length }} {{ t.certifications.coursesCount }}
                </span>
              </div>

              <h2
                class="font-heading font-extrabold text-xl sm:text-2xl md:text-3xl text-on-surface group-hover:text-primary transition-colors duration-300"
              >
                {{ cert.title }}
              </h2>

              <p class="text-on-muted text-sm sm:text-base mt-2 leading-relaxed line-clamp-2">
                {{ cert.shortDescription }}
              </p>

              <!-- Tags -->
              <div class="flex flex-wrap gap-1.5 mt-4">
                <span
                  v-for="tag in cert.tags.slice(0, 7)"
                  :key="tag"
                  class="text-[11px] font-mono font-medium px-2.5 py-1 rounded-lg tag-bg"
                >
                  {{ tag }}
                </span>
                <span
                  v-if="cert.tags.length > 7"
                  class="text-[11px] font-mono font-medium px-2.5 py-1 rounded-lg tag-bg text-primary"
                >
                  +{{ cert.tags.length - 7 }}
                </span>
              </div>
            </div>

            <!-- Right Inspect CTA Pill -->
            <div class="shrink-0 flex items-center justify-end pt-2 md:pt-0">
              <span
                class="inline-flex items-center gap-2.5 px-5 py-3 rounded-full border border-surface futuristic-glass text-xs sm:text-sm font-semibold text-on-surface group-hover:bg-primary group-hover:text-white group-hover:border-primary transition-all duration-300 shadow-sm"
              >
                <span>{{ t.certifications.clickHint }}</span>
                <span class="group-hover:translate-x-1 transition-transform">→</span>
              </span>
            </div>
          </div>

          <!-- Bottom laser hover line -->
          <div
            class="h-[2px] w-0 group-hover:w-full bg-gradient-to-r from-primary via-[#ff5e64] to-transparent transition-all duration-500 ease-out"
          ></div>
        </button>
      </div>
    </div>

    <!-- Futuristic HUD Modal -->
    <Teleport to="body">
      <Transition name="modal">
        <div
          v-if="selectedCert"
          class="fixed inset-0 z-[200] flex items-end sm:items-center justify-center p-2.5 sm:p-6 bg-black/80 backdrop-blur-md"
          @click.self="closeModal"
          role="dialog"
          aria-modal="true"
          :aria-label="selectedCert.title"
        >
          <div
            class="modal-panel card-bg border border-surface rounded-3xl w-full max-w-3xl max-h-[92dvh] sm:max-h-[90vh] flex flex-col overflow-hidden shadow-2xl shadow-black/70 relative"
          >
            <!-- Top HUD Telemetry Strip inside modal -->
            <div class="px-5 sm:px-8 py-2.5 bg-[#0c0c0c] border-b border-white/10 flex items-center justify-between text-[10px] font-mono uppercase tracking-widest text-white/60">
              <span>{{ selectedCert.code }} // CREDENTIAL.ID: {{ selectedCert.credentialId }}</span>
              <span class="text-emerald-400 font-bold">● VERIFIED</span>
            </div>

            <!-- Modal Header -->
            <div class="p-5 sm:p-6 md:px-8 md:py-6 border-b border-surface flex items-start justify-between gap-3 sm:gap-4">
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
                <h2 class="font-heading font-extrabold text-xl sm:text-2xl md:text-3xl text-on-surface leading-snug">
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

            <!-- Scrollable Modal Body -->
            <div class="p-5 sm:p-6 md:p-8 overflow-y-auto space-y-7 sm:space-y-8 flex-1">
              <!-- Overview -->
              <div>
                <h3
                  class="font-mono text-xs font-bold uppercase tracking-[0.2em] text-primary mb-2.5 flex items-center gap-2"
                >
                  <span class="w-2 h-2 rounded-full bg-primary"></span>
                  {{ t.certifications.modal.overview }}
                </h3>
                <p class="text-on-muted text-sm sm:text-base leading-relaxed">
                  {{ selectedCert.fullDescription }}
                </p>
              </div>

              <!-- Key Learnings -->
              <div>
                <h3
                  class="font-mono text-xs font-bold uppercase tracking-[0.2em] text-primary mb-3.5 flex items-center gap-2"
                >
                  <span class="w-2 h-2 rounded-full bg-primary"></span>
                  {{ t.certifications.modal.learnedTitle }}
                </h3>
                <ul class="grid grid-cols-1 gap-2.5">
                  <li
                    v-for="(item, idx) in selectedCert.learned"
                    :key="idx"
                    class="flex items-start gap-3 text-sm text-on-surface/90 bg-surface-2/70 border border-surface rounded-2xl px-4 py-3.5"
                  >
                    <span class="text-primary font-bold mt-0.5 shrink-0">✓</span>
                    <span class="leading-relaxed">{{ item }}</span>
                  </li>
                </ul>
              </div>

              <!-- Detailed Courses Curriculum -->
              <div>
                <div class="flex items-center justify-between mb-3.5">
                  <h3
                    class="font-mono text-xs font-bold uppercase tracking-[0.2em] text-primary flex items-center gap-2"
                  >
                    <span class="w-2 h-2 rounded-full bg-primary"></span>
                    {{ t.certifications.modal.coursesTitle }}
                  </h3>
                  <span class="font-mono text-xs font-bold text-primary px-2.5 py-0.5 rounded-full badge-bg border">
                    {{ selectedCert.courses.length }} {{ t.certifications.coursesCount }}
                  </span>
                </div>

                <div class="grid grid-cols-1 gap-2.5">
                  <div
                    v-for="(course, idx) in selectedCert.courses"
                    :key="course.name"
                    class="flex items-start gap-3.5 p-3.5 sm:p-4 rounded-2xl border border-surface bg-surface/60 hover:border-primary/35 transition-colors"
                  >
                    <span
                      class="shrink-0 px-2 py-1 rounded-lg badge-bg border text-primary font-mono font-bold text-[11px] mt-0.5"
                    >
                      MOD.{{ String(idx + 1).padStart(2, '0') }}
                    </span>
                    <div>
                      <div class="font-heading font-bold text-sm text-on-surface">
                        {{ course.name }}
                      </div>
                      <p class="text-xs text-on-muted mt-1 leading-relaxed">
                        {{ course.detail }}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Tags -->
              <div class="flex flex-wrap gap-2 pt-1">
                <span
                  v-for="tag in selectedCert.tags"
                  :key="tag"
                  class="text-xs font-mono font-medium px-3 py-1 rounded-lg tag-bg"
                >
                  {{ tag }}
                </span>
              </div>
            </div>

            <!-- Modal Footer Actions -->
            <div
              class="p-4 sm:p-5 md:px-8 border-t border-surface flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-between gap-2.5 sm:gap-3 bg-surface/50"
            >
              <div class="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3">
                <a
                  :href="selectedCert.pdfUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary/85 text-white text-sm font-semibold px-6 py-3 rounded-full transition-all duration-300 shadow-lg shadow-primary/25"
                >
                  <span>📄</span>
                  {{ t.certifications.modal.viewPdf }}
                </a>
                <a
                  :href="selectedCert.verifyUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex items-center justify-center gap-2 futuristic-glass border text-sm font-semibold px-6 py-3 rounded-full transition-all duration-300 hover:border-primary hover:text-primary text-on-surface"
                >
                  {{ t.certifications.modal.verifyCoursera }} ↗
                </a>
              </div>

              <button
                type="button"
                @click="closeModal"
                class="text-xs font-mono uppercase tracking-wider font-bold text-on-muted hover:text-primary px-3 py-2 cursor-pointer"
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
.cert-card {
  transition:
    transform 0.35s cubic-bezier(0.16, 1, 0.3, 1),
    box-shadow 0.35s ease,
    border-color 0.35s ease;
}

.cert-card:hover {
  transform: translateY(-5px);
  border-color: rgba(227, 27, 35, 0.45);
  box-shadow:
    0 24px 50px rgba(227, 27, 35, 0.1),
    0 8px 24px rgba(0, 0, 0, 0.16);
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
</style>
