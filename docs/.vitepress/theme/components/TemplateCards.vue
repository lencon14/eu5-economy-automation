<script setup lang="ts">
import { ref } from 'vue'
import { useI18n } from '../i18n'

const t = useI18n()
const selected = ref('growth')
</script>

<template>
  <div class="ea-templates">
    <div class="ea-templates-head">
      <div class="ea-templates-title">{{ t.templates.title }}</div>
      <div class="ea-templates-note">{{ t.templates.note }}</div>
    </div>

    <div class="ea-template-grid">
      <button
        v-for="preset in t.templates.presets"
        :key="preset.id"
        type="button"
        class="ea-preset-card"
        :class="{ 'is-selected': selected === preset.id }"
        @click="selected = preset.id"
      >
        <div class="ea-preset-top">
          <span class="ea-preset-name">{{ preset.name }}</span>
          <span v-if="preset.badge" class="ea-badge is-cadence">{{ preset.badge }}</span>
        </div>
        <p class="ea-preset-summary">{{ preset.summary }}</p>

        <div class="ea-metric-list">
          <div v-for="m in preset.metrics" :key="m.label" class="ea-metric">
            <div class="ea-metric-row">
              <span>{{ m.label }}</span>
              <strong>{{ m.value }}{{ m.unit }}</strong>
            </div>
            <div class="ea-bar-track">
              <div
                class="ea-bar-fill"
                :style="{ width: `${Math.round((m.value / m.max) * 100)}%` }"
              />
            </div>
          </div>
        </div>
      </button>
    </div>
  </div>
</template>

<style scoped>
.ea-templates {
  margin: 1.6rem 0;
  padding: 1.15rem;
  border-radius: 14px;
  background: var(--ea-surface-soft);
  border: 1px solid var(--ea-border);
}

.ea-templates-head {
  margin-bottom: 1rem;
}

.ea-templates-title {
  font-family: var(--ea-font-display);
  font-size: 1.14rem;
  font-weight: 700;
  color: var(--vp-c-text-1);
}

.ea-templates-note {
  font-size: 0.88rem;
  color: var(--vp-c-text-2);
  margin-top: 0.2rem;
}

.ea-template-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(225px, 1fr));
  gap: 0.85rem;
}

.ea-preset-card {
  text-align: left;
  padding: 1rem;
  border-radius: 12px;
  background: var(--ea-surface);
  border: 1px solid var(--ea-border);
  cursor: pointer;
  transition: border-color 0.18s ease, box-shadow 0.18s ease, transform 0.18s ease;
}

.ea-preset-card:hover {
  border-color: var(--ea-border-strong);
  transform: translateY(-2px);
}

.ea-preset-card.is-selected {
  border-color: var(--ea-gold);
  box-shadow: 0 0 0 2px var(--ea-gold-soft), var(--ea-shadow);
}

.ea-preset-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  margin-bottom: 0.35rem;
}

.ea-preset-name {
  font-family: var(--ea-font-display);
  font-size: 1.08rem;
  font-weight: 700;
  color: var(--vp-c-text-1);
}

.ea-preset-summary {
  margin: 0 0 0.8rem !important;
  font-size: 0.87rem;
  line-height: 1.52;
  color: var(--vp-c-text-2);
}

.ea-metric-list {
  display: flex;
  flex-direction: column;
  gap: 0.48rem;
}

.ea-metric-row {
  display: flex;
  justify-content: space-between;
  font-size: 0.82rem;
  color: var(--vp-c-text-2);
  margin-bottom: 0.18rem;
}

.ea-metric-row strong {
  color: var(--vp-c-text-1);
  font-variant-numeric: tabular-nums;
}

.ea-bar-track {
  height: 5px;
  border-radius: 999px;
  background: var(--vp-c-divider);
  overflow: hidden;
}

.ea-bar-fill {
  height: 100%;
  border-radius: 999px;
  background: linear-gradient(90deg, var(--vp-c-brand-3), var(--vp-c-brand-1));
}
</style>
