<script setup lang="ts">
/**
 * @file views/HomeView.vue
 * @description Vue principale de la page d'accueil (`/`).
 * Assemble dans l'ordre narratif toutes les sections du portfolio, rythmées par les rubans `MarqueeRibbon` :
 * Hero -> Marquee -> Services -> À Propos -> Projets phares -> Marquee -> Compétences -> Parcours -> Contact.
 */
import Hero from '../components/Hero.vue'
import MarqueeRibbon from '../components/MarqueeRibbon.vue'
import Services from '../components/Services.vue'
import About from '../components/About.vue'
import Projects from '../components/Projects.vue'
import Skills from '../components/Skills.vue'
import Experience from '../components/Experience.vue'
import Contact from '../components/Contact.vue'
</script>

<template>
  <main>
    <Hero />
    <MarqueeRibbon />
    <Services />
    <About />
    <Projects />
    <MarqueeRibbon :reverse="true" />
    <Skills />
    <Experience />
    <Contact />
  </main>
</template>
