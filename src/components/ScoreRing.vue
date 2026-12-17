<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{ percent: number; tone: 'good' | 'ok' | 'warn' | 'bad' }>()
const R = 52
const C = 2 * Math.PI * R
const offset = computed(() => C * (1 - props.percent / 100))
</script>

<template>
  <svg class="ring" :class="tone" viewBox="0 0 120 120" role="img" :aria-label="`${percent}% de compatibilidad`">
    <circle class="ring-bg" cx="60" cy="60" :r="R" />
    <circle class="ring-fg" cx="60" cy="60" :r="R" :stroke-dasharray="C" :stroke-dashoffset="offset" />
    <text x="60" y="66" text-anchor="middle">{{ percent }}%</text>
  </svg>
</template>
