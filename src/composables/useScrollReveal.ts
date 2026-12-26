import { ref, onMounted, onUnmounted } from 'vue'

/**
 * Composable to add scroll-triggered reveal animations.
 * Watches children with [data-reveal] attribute, adds 'revealed' class when visible,
 * removes [data-reveal] once the entrance transition finishes (so reactive :class updates
 * in Vue never reset opacity to 0), and observes dynamically re-rendered children (e.g. i18n switch).
 */
export function useScrollReveal(containerRef: ReturnType<typeof ref<HTMLElement | null>>) {
  let intersectionObserver: IntersectionObserver | null = null
  let mutationObserver: MutationObserver | null = null

  // Fonction qui déclenche l'animation d'apparition d'un élément puis nettoie ses attributs
  const revealElement = (el: Element) => {
    el.classList.add('revealed')
    intersectionObserver?.unobserve(el)
    // On retire data-reveal une fois la transition finie pour éviter qu'un re-render Vue ne remette l'opacité à 0
    window.setTimeout(() => {
      el.removeAttribute('data-reveal')
      el.removeAttribute('data-delay')
    }, 1100)
  }

  // Recherche et observe tous les éléments enfants ayant l'attribut [data-reveal] non encore révélés
  const observeNewElements = () => {
    if (!containerRef.value || !intersectionObserver) return
    const elements = containerRef.value.querySelectorAll('[data-reveal]:not(.revealed)')
    elements.forEach((el) => intersectionObserver?.observe(el))
  }

  onMounted(() => {
    // Détecte le moment où chaque bloc entre dans la zone visible de l'écran au scroll
    intersectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            revealElement(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    )

    observeNewElements()

    // Surveille aussi les nouveaux éléments ajoutés dynamiquement au DOM (ex: lors d'un changement de langue)
    if (containerRef.value) {
      mutationObserver = new MutationObserver(() => {
        observeNewElements()
      })
      mutationObserver.observe(containerRef.value, { childList: true, subtree: true })
    }
  })

  // On déconnecte proprement les observateurs lorsque le composant est détruit
  onUnmounted(() => {
    intersectionObserver?.disconnect()
    mutationObserver?.disconnect()
  })
}
