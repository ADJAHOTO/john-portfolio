<script setup lang="ts">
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
