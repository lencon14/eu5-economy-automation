<script setup lang="ts">
import { ref, computed } from 'vue'
import ZoomShot from './ZoomShot.vue'

export interface ShowcaseTab {
  id: string
  label: string
  caption: string
  file: string
}

const props = defineProps<{
  specLang: string
  tabs: ShowcaseTab[]
  heading?: string
  subtitle?: string
}>()

const activeId = ref(props.tabs[0]?.id ?? '')
const current = computed(() => props.tabs.find((t) => t.id === activeId.value) ?? props.tabs[0])
</script>

<template>
  <section class="ea-showcase">
    <div v-if="heading" class="ea-showcase-head">
      <h2 class="ea-section-title">{{ heading }}</h2>
      <p v-if="subtitle" class="ea-section-sub">{{ subtitle }}</p>
    </div>

    <div class="ea-tabs" role="tablist">
      <button
        v-for="tab in tabs"
        :key="tab.id"
        type="button"
        role="tab"
        :aria-selected="tab.id === activeId"
        class="ea-tab"
        :class="{ 'is-active': tab.id === activeId }"
        @click="activeId = tab.id"
      >
        {{ tab.label }}
      </button>
    </div>

    <div v-if="current" class="ea-showcase-stage">
      <ZoomShot
        :src="`/screenshots/${current.file}`"
        :alt="current.caption"
        :caption="current.caption"
      />
    </div>
  </section>
</template>

<style scoped>
.ea-showcase {
  margin: 1.75rem 0;
}

.ea-showcase-head {
  margin-bottom: 1rem;
}

.ea-tabs {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.45rem;
  margin-bottom: 0.9rem;
}

.ea-tab {
  padding: 0.48rem 0.95rem;
  border-radius: 999px;
  border: 1px solid var(--ea-border);
  background: var(--ea-surface);
  color: var(--vp-c-text-2);
  font-size: 0.86rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.16s ease;
}

.ea-tab:hover {
  border-color: var(--ea-border-strong);
  color: var(--vp-c-text-1);
}

.ea-tab.is-active {
  background: var(--ea-gold-soft);
  border-color: var(--ea-border-strong);
  color: var(--ea-gold);
}

.ea-showcase-stage {
  padding: 0.8rem 0.95rem 0.35rem;
  border-radius: 14px;
  background: var(--ea-surface-soft);
  border: 1px solid var(--ea-border);
}

.ea-showcase-stage :deep(.ea-zoom-shot) {
  margin: 0;
}
</style>
