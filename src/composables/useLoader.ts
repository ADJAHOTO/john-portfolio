/**
 * @file composables/useLoader.ts
 * @description État partagé contrôlant l'overlay de transition (`LoadingOverlay.vue`)
 * lors de certaines navigations inter-pages (ex: clic sur « Voir tous mes projets »).
 */
import { ref } from 'vue'

// État global indiquant si l'écran de transition est visible ou non
const isLoading = ref(false)

// Composable permettant d'afficher ou de masquer l'overlay de chargement depuis n'importe quel composant
export function useLoader() {
  // Affiche l'overlay de chargement
  const showLoader = () => {
    isLoading.value = true
  }
  // Masque l'overlay de chargement
  const hideLoader = () => {
    isLoading.value = false
  }

  return { isLoading, showLoader, hideLoader }
}
