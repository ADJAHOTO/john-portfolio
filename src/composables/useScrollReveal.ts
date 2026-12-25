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

  const revealElement = (el: Element) => {
    el.classList.add('revealed')
    intersectionObserver?.unobserve(el)
    // Remove data-reveal after transition completes so it can never revert to opacity: 0
    window.setTimeout(() => {
      el.removeAttribute('data-reveal')
      el.removeAttribute('data-delay')
    }, 1100)
  }

  const observeNewElements = () => {
    if (!containerRef.value || !intersectionObserver) return
    const elements = containerRef.value.querySelectorAll('[data-reveal]:not(.revealed)')
    elements.forEach((el) => intersectionObserver?.observe(el))
  }

  onMounted(() => {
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

    if (containerRef.value) {
      mutationObserver = new MutationObserver(() => {
        observeNewElements()
      })
      mutationObserver.observe(containerRef.value, { childList: true, subtree: true })
    }
  })

  onUnmounted(() => {
    intersectionObserver?.disconnect()
    mutationObserver?.disconnect()
  })
}
