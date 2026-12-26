<script setup lang="ts">
/**
 * @file components/MarqueeRibbon.vue
 * @description Ruban défilant infini (Marquee) servant de transition visuelle dynamique entre les sections.
 * Accepte `reverse` pour inverser le sens de défilement et `accent` pour basculer sur fond rouge primaire.
 */
import { useI18n } from '../composables/useI18n'

withDefaults(
  defineProps<{
    reverse?: boolean
    accent?: boolean
  }>(),
  {
    reverse: false,
    accent: false,
  },
)

const { t } = useI18n()
</script>

<template>
  <div
    class="relative overflow-hidden py-4 border-y select-none"
    :class="
      accent
        ? 'bg-primary text-white border-primary'
        : 'bg-[#080808] text-white border-white/10'
    "
  >
    <div
      class="marquee-track items-center"
      :class="reverse ? 'marquee-track-right' : 'marquee-track-left'"
    >
      <div v-for="n in 4" :key="n" class="flex items-center shrink-0">
        <div
          v-for="item in t.marquee"
          :key="item + '-' + n"
          class="flex items-center gap-6 mx-6"
        >
          <span class="font-heading font-bold text-sm md:text-base uppercase tracking-[0.18em] whitespace-nowrap">
            {{ item }}
          </span>
          <span
            class="text-sm inline-block spin-badge-slow"
            :class="accent ? 'text-white/80' : 'text-primary'"
          >
            ✦
          </span>
        </div>
      </div>
    </div>
  </div>
</template>
