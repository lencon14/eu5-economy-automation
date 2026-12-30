<script setup lang="ts">
import { withBase } from 'vitepress'

export interface GuideStep {
  label: string
  box: [number, number, number, number]
  badge: [number, number]
}

defineProps<{
  src: string
  alt: string
  mark?: [number, number, number, number]
  steps?: GuideStep[]
}>()
</script>

<template>
  <svg viewBox="0 0 2560 1440" width="2560" height="1440" role="img" :aria-label="alt">
    <image :href="withBase(src)" width="2560" height="1440" />
    <rect v-if="mark" :x="mark[0]" :y="mark[1]" :width="mark[2]" :height="mark[3]" rx="6"
          fill="none" stroke="#ffdf69" stroke-width="2.5" vector-effect="non-scaling-stroke" />
    <g v-for="({ box: [x, y, w, h], badge: [cx, cy] }, i) in steps" :key="i">
      <rect :x="x" :y="y" :width="w" :height="h" rx="8" fill="none" stroke="#291e09" stroke-width="11" />
      <rect :x="x" :y="y" :width="w" :height="h" rx="8" fill="none" stroke="#ffd34a" stroke-width="6" />
      <circle :cx="cx" :cy="cy" r="34" fill="#ffd34a" stroke="#231907" stroke-width="5" />
      <text :x="cx" :y="cy + 16" font-family="Georgia,serif" font-weight="700" font-size="48"
        text-anchor="middle" fill="#201807">{{ i + 1 }}</text>
    </g>
  </svg>
</template>
