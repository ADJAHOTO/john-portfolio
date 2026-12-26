/**
 * @file composables/useTheme.ts
 * @description Gestionnaire global du thème visuel (Mode sombre `dark` par défaut / Mode clair `light`).
 * Applique la classe correspondante sur `<html>` et persiste la préférence dans `localStorage` (`portfolio-theme`).
 */
import { ref, watch } from 'vue'

// État global du thème : mode sombre activé par défaut
const isDark = ref(true)

// On récupère le thème précédemment choisi par l'utilisateur dans le localStorage
const saved = localStorage.getItem('portfolio-theme')
if (saved) {
  isDark.value = saved === 'dark'
}

// Fonction qui applique la classe 'dark' ou 'light' directement sur la balise <html>
function applyTheme() {
  const html = document.documentElement
  if (isDark.value) {
    html.classList.add('dark')
    html.classList.remove('light')
  } else {
    html.classList.add('light')
    html.classList.remove('dark')
  }
}

// À chaque changement de thème, on sauvegarde le choix et on met à jour les classes CSS
watch(isDark, () => {
  localStorage.setItem('portfolio-theme', isDark.value ? 'dark' : 'light')
  applyTheme()
}, { immediate: true })

// Composable exposant l'état du thème et la fonction pour basculer entre sombre et clair
export function useTheme() {
  return {
    isDark,
    toggle: () => { isDark.value = !isDark.value },
  }
}
