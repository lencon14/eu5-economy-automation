<script setup lang="ts">
import { ref, computed } from 'vue'
import { withBase } from 'vitepress'
import { useI18n } from '../i18n'

const props = withDefaults(
  defineProps<{
    prefix?: string
  }>(),
  { prefix: '' },
)

const t = useI18n()
const filter = ref<'all' | 'on' | 'off' | 'manual'>('all')
const rows = computed(() => t.value.matrix.rows)
const filtered = computed(() =>
  filter.value === 'all' ? rows.value : rows.value.filter((r) => r.status === filter.value),
)
</script>

<template>
  <section class="ea-home-section ea-matrix-wrap">
    <h2 class="ea-section-title">{{ t.matrix.heading }}</h2>
    <p class="ea-section-sub">{{ t.matrix.subtitle }}</p>

    <div class="ea-filter-bar" role="tablist">
      <button
        type="button"
        class="ea-filter-btn"
        :class="{ 'is-active': filter === 'all' }"
        @click="filter = 'all'"
      >
        {{ t.matrix.filters.all }} ({{ rows.length }})
      </button>
      <button
        type="button"
        class="ea-filter-btn"
        :class="{ 'is-active': filter === 'on' }"
        @click="filter = 'on'"
      >
        {{ t.matrix.filters.on }} ({{ rows.filter((r) => r.status === 'on').length }})
      </button>
      <button
        type="button"
        class="ea-filter-btn"
        :class="{ 'is-active': filter === 'off' }"
        @click="filter = 'off'"
      >
        {{ t.matrix.filters.off }} ({{ rows.filter((r) => r.status === 'off').length }})
      </button>
      <button
        type="button"
        class="ea-filter-btn"
        :class="{ 'is-active': filter === 'manual' }"
        @click="filter = 'manual'"
      >
        {{ t.matrix.filters.manual }} ({{ rows.filter((r) => r.status === 'manual').length }})
      </button>
    </div>

    <div class="ea-table-scroll">
      <table class="ea-matrix-table">
        <thead>
          <tr>
            <th>{{ t.matrix.cols.module }}</th>
            <th>{{ t.matrix.cols.default }}</th>
            <th>{{ t.matrix.cols.cadence }}</th>
            <th>{{ t.matrix.cols.vanilla }}</th>
            <th>{{ t.matrix.cols.details }}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="row in filtered" :key="row.name">
            <td>
              <a :href="withBase(`${props.prefix}${row.link}`)" class="ea-row-link">
                {{ row.name }}
              </a>
            </td>
            <td>
              <span class="ea-badge" :class="`is-${row.status}`">{{ row.statusLabel }}</span>
            </td>
            <td>
              <span class="ea-cadence">{{ row.cadence }}</span>
            </td>
            <td class="ea-muted">{{ row.vanilla }}</td>
            <td class="ea-muted">{{ row.note }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>

<style scoped>
.ea-filter-bar {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.45rem;
  margin-bottom: 1rem;
}

.ea-filter-btn {
  padding: 0.38rem 0.85rem;
  border-radius: 999px;
  border: 1px solid var(--ea-border);
  background: var(--ea-surface);
  color: var(--vp-c-text-2);
  font-size: 0.88rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.15s ease;
}

.ea-filter-btn:hover {
  border-color: var(--ea-border-strong);
  color: var(--vp-c-text-1);
}

.ea-filter-btn.is-active {
  background: var(--ea-gold-soft);
  border-color: var(--ea-border-strong);
  color: var(--ea-gold);
}

.ea-table-scroll {
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  border-radius: 14px;
  border: 1px solid var(--ea-border);
  background: var(--ea-surface);
  box-shadow: var(--ea-shadow);
}

.ea-matrix-table {
  width: 100%;
  min-width: 680px;
  border-collapse: collapse;
  font-size: 0.94rem;
  line-height: 1.52;
  margin: 0 !important;
  border: 0 !important;
  border-radius: 0 !important;
  box-shadow: none !important;
}

.ea-matrix-table th,
.ea-matrix-table td {
  padding: 0.72rem 0.9rem;
  text-align: left;
  border-bottom: 1px solid var(--vp-c-divider);
  vertical-align: middle;
}

.ea-matrix-table th {
  font-size: 0.84rem;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--vp-c-text-2);
  background: var(--ea-surface-soft);
}

.ea-matrix-table tr:last-child td {
  border-bottom: none;
}

.ea-matrix-table tbody tr:hover {
  background: var(--ea-gold-soft);
}

.ea-row-link {
  font-weight: 600;
  color: var(--vp-c-brand-1);
  text-decoration: none;
}

.ea-row-link:hover {
  text-decoration: underline;
}

.ea-cadence {
  font-size: 0.88rem;
  color: var(--vp-c-text-1);
  white-space: nowrap;
}

.ea-muted {
  color: var(--vp-c-text-2);
}
</style>
