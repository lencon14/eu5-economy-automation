<script setup lang="ts">
import { computed, nextTick, ref, onUnmounted } from 'vue'
import { withBase } from 'vitepress'
import { useI18n } from '../i18n'
import GuideRoute, { type GuideStep } from './GuideRoute.vue'

const props = defineProps<{
  src: string
  alt: string
  caption?: string
  route?: GuideStep[]
  detail?: {
    size: [number, number]
    view: [number, number, number, number]
    mark: [number, number, number, number]
  }
}>()

const t = useI18n()
const fullCaption = computed(() => props.route
  ? props.route.map((step, i) => (i + 1) + '. ' + step.label).join(' · ')
  : props.caption || props.alt)
const open = ref(false)
const trigger = ref<HTMLButtonElement>()
const dismiss = ref<HTMLButtonElement>()

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape') {
    close()
  }
}

function show() {
  open.value = true
  nextTick(() => dismiss.value?.focus({ preventScroll: true }))
  if (typeof window !== 'undefined') {
    window.addEventListener('keydown', onKeydown)
  }
}

function close() {
  open.value = false
  trigger.value?.focus({ preventScroll: true })
  if (typeof window !== 'undefined') {
    window.removeEventListener('keydown', onKeydown)
  }
}

onUnmounted(() => {
  if (typeof window !== 'undefined') {
    window.removeEventListener('keydown', onKeydown)
  }
})
</script>

<template>
  <figure class="ea-zoom-shot">
    <button
      type="button"
      class="ea-zoom-btn"
      ref="trigger"
      aria-haspopup="dialog"
      :aria-label="props.alt"
      :aria-description="detail ? t.ui.zoom_hint : undefined"
      @click="show"
    >
      <svg
        v-if="detail"
        class="ea-shot-detail"
        :viewBox="detail.view.join(' ')"
        aria-hidden="true"
      >
        <image :href="withBase(src)" :width="detail.size[0]" :height="detail.size[1]" />
        <rect
          :x="detail.mark[0]" :y="detail.mark[1]"
          :width="detail.mark[2]" :height="detail.mark[3]"
          rx="6" fill="none" stroke="#ffdf69" stroke-width="2.5"
          vector-effect="non-scaling-stroke"
        />
      </svg>
      <GuideRoute v-else-if="route" :src="props.src" :alt="props.alt" :steps="route" class="ea-shot-detail" />
      <img v-else :src="withBase(props.src)" :alt="props.alt" loading="lazy" />
      <span v-if="detail" class="ea-detail-zoom" aria-hidden="true">
        <svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor"
             stroke-width="1.7" stroke-linecap="round">
          <circle cx="8.3" cy="8.3" r="5.8" />
          <path d="M12.5 12.5 18 18 M5.6 8.3h5.4 M8.3 5.6V11" />
        </svg>
      </span>
      <span v-else class="ea-zoom-hint">{{ t.ui.zoom_hint }}</span>
    </button>
    <figcaption v-if="props.caption || props.alt" class="ea-zoom-caption">
      <ol v-if="route" class="ea-route-key">
        <li v-for="step in route" :key="step.label">{{ step.label }}</li>
      </ol>
      <template v-else>{{ props.caption || props.alt }}</template>
    </figcaption>
  </figure>

  <Teleport v-if="open" to="body">
    <div class="ea-lightbox" role="dialog" aria-modal="true" @keydown.tab.prevent :aria-label="props.alt" @click.self="close">
      <button type="button" ref="dismiss" class="ea-lightbox-close" :aria-label="t.ui.zoom_close" @click="close">×</button>
      <GuideRoute v-if="route || detail" :src="props.src" :alt="props.alt"
                  :steps="route" :mark="detail?.mark" class="ea-lightbox-img" />
      <img v-else :src="withBase(props.src)" :alt="props.alt" class="ea-lightbox-img" />
      <p v-if="props.caption || props.alt" class="ea-lightbox-cap">
        {{ fullCaption }}
      </p>
    </div>
  </Teleport>
</template>

<style scoped>
.ea-zoom-shot {
  margin: 1.4rem 0;
}

.ea-shot-detail {
  display: block;
  width: 100%;
  height: auto;
  overflow: hidden;
}

@media (min-width: 801px) {
  .ea-activation .ea-zoom-shot {
    display: grid;
    grid-template-columns: 1fr 1fr;
    align-items: center;
    gap: 1.5rem;
  }

  .ea-activation .ea-zoom-caption {
    margin-top: 0;
    text-align: start;
    color: var(--vp-c-text-1);
  }
}

.ea-zoom-btn {
  position: relative;
  display: block;
  width: 100%;
  padding: 0;
  border: 1px solid var(--ea-border);
  border-radius: 12px;
  overflow: hidden;
  background: var(--ea-surface);
  box-shadow: var(--ea-shadow);
  cursor: zoom-in;
  transition: border-color 0.2s ease, transform 0.2s ease;
}

.ea-zoom-btn:hover {
  border-color: var(--ea-border-strong);
  transform: translateY(-1px);
}

.ea-zoom-btn img {
  display: block;
  width: 100%;
  height: auto;
  margin: 0 !important;
  border: none !important;
  border-radius: 0 !important;
  box-shadow: none !important;
}

.ea-zoom-hint {
  position: absolute;
  right: 0.7rem;
  bottom: 0.7rem;
  padding: 0.22rem 0.6rem;
  border-radius: 999px;
  font-size: 0.82rem;
  font-weight: 600;
  letter-spacing: 0.03em;
  color: #f8f4ea;
  background: rgba(16, 19, 25, 0.78);
  border: 1px solid rgba(224, 184, 92, 0.45);
  backdrop-filter: blur(4px);
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.18s ease;
}

.ea-zoom-btn:hover .ea-zoom-hint,
.ea-zoom-btn:focus-visible .ea-zoom-hint {
  opacity: 0.95;
}

/* The highlighted action may sit against the lower edge of the screenshot. */
.ea-detail-zoom {
  position: absolute;
  top: 0.35rem;
  right: 0.35rem;
  display: grid;
  place-items: center;
  width: 1.6rem;
  height: 1.6rem;
  color: #fff3cc;
  background: rgba(16, 19, 25, 0.86);
  border: 1px solid rgba(224, 184, 92, 0.55);
  border-radius: 50%;
  pointer-events: none;
}

.ea-zoom-caption {
  margin-top: 0.5rem;
  text-align: center;
  font-size: 0.9rem;
  color: var(--vp-c-text-2);
}

.ea-zoom-caption .ea-route-key {
  display: flex;
  justify-content: space-evenly;
  flex-wrap: wrap;
  gap: 0.5rem 1.25rem;
  margin: 0.65rem 0;
  padding: 0;
  list-style: decimal inside;
  color: var(--vp-c-text-1);
  text-align: start;
}

.ea-zoom-caption .ea-route-key li {
  margin: 0;
  font-size: 0.96rem;
  line-height: 1.55;
}

.ea-route-key li::marker {
  font-weight: 700;
  color: var(--vp-c-brand-1);
}

@media (max-width: 800px) {
  .ea-zoom-caption .ea-route-key {
    display: block;
    list-style-position: outside;
    padding-inline-start: 1.5rem;
  }
  .ea-activation .ea-zoom-caption {
    text-align: start;
    color: var(--vp-c-text-1);
  }
}

.ea-lightbox {
  position: fixed;
  inset: 0;
  z-index: 9999;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 1.5rem;
  background: rgba(8, 10, 14, 0.9);
  backdrop-filter: blur(6px);
  cursor: zoom-out;
}

.ea-lightbox-img {
  max-width: min(96vw, 1800px);
  max-height: 86vh;
  border-radius: 10px;
  border: 1px solid rgba(224, 184, 92, 0.45);
  box-shadow: 0 24px 70px rgba(0, 0, 0, 0.7);
  cursor: default;
}

svg.ea-lightbox-img {
  width: min(96vw, 145vh, 1800px);
  height: auto;
}

.ea-lightbox-cap {
  margin-top: 0.75rem;
  color: #e9e4d8;
  font-size: 0.9rem;
  text-align: center;
}

.ea-lightbox-close {
  position: fixed;
  top: 1rem;
  right: 1.25rem;
  width: 2.3rem;
  height: 2.3rem;
  border-radius: 999px;
  border: 1px solid rgba(224, 184, 92, 0.5);
  background: rgba(16, 19, 25, 0.85);
  color: #f4d78f;
  font-size: 1.45rem;
  line-height: 1;
  cursor: pointer;
}
</style>
