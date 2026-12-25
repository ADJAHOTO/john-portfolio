<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'

const cursorRef = ref<HTMLDivElement | null>(null)
const cursorDotRef = ref<HTMLDivElement | null>(null)
const isHovering = ref(false)
const isVisible = ref(false)

const mouse = { x: -100, y: -100 }
const cursor = { x: -100, y: -100 }
let raf = 0

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t
}

function updateCursor() {
  cursor.x = lerp(cursor.x, mouse.x, 0.16)
  cursor.y = lerp(cursor.y, mouse.y, 0.16)

  const size = isHovering.value ? 56 : 36
  const half = size / 2

  if (cursorRef.value) {
    cursorRef.value.style.transform = `translate3d(${cursor.x - half}px, ${cursor.y - half}px, 0)`
  }
  if (cursorDotRef.value) {
    cursorDotRef.value.style.transform = `translate3d(${mouse.x - 3}px, ${mouse.y - 3}px, 0)`
  }
  raf = requestAnimationFrame(updateCursor)
}

const onMouseMove = (e: MouseEvent) => {
  mouse.x = e.clientX
  mouse.y = e.clientY
  if (!isVisible.value) {
    cursor.x = e.clientX
    cursor.y = e.clientY
    isVisible.value = true
  }

  const target = e.target as HTMLElement | null
  isHovering.value = Boolean(
    target?.closest('a, button, [role="button"], input, textarea, select, .cursor-pointer'),
  )
}

const onMouseLeave = () => {
  isVisible.value = false
}

onMounted(() => {
  if (window.matchMedia('(pointer: fine)').matches) {
    window.addEventListener('mousemove', onMouseMove, { passive: true })
    document.addEventListener('mouseleave', onMouseLeave)
    raf = requestAnimationFrame(updateCursor)
  }
})

onUnmounted(() => {
  window.removeEventListener('mousemove', onMouseMove)
  document.removeEventListener('mouseleave', onMouseLeave)
  cancelAnimationFrame(raf)
})
</script>

<template>
  <div v-show="isVisible" class="hidden lg:block pointer-events-none">
    <!-- Outer magnetic ring -->
    <div
      ref="cursorRef"
      class="fixed top-0 left-0 z-[9998] rounded-full border transition-[width,height,background-color,border-color,box-shadow] duration-200 ease-out pointer-events-none"
      :class="
        isHovering
          ? 'w-14 h-14 border-primary bg-primary/12 shadow-[0_0_24px_rgba(227,27,35,0.35)]'
          : 'w-9 h-9 border-primary/50 bg-transparent'
      "
    ></div>
    <!-- Precision center dot -->
    <div
      ref="cursorDotRef"
      class="fixed top-0 left-0 z-[9999] w-1.5 h-1.5 rounded-full bg-primary shadow-[0_0_8px_#E31B23] pointer-events-none transition-opacity duration-150"
      :class="isHovering ? 'opacity-40' : 'opacity-100'"
    ></div>
  </div>
</template>
