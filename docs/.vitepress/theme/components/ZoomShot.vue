<script setup lang="ts">
import { ref, onUnmounted } from 'vue'
import { withBase } from 'vitepress'
import { useI18n } from '../i18n'

const props = defineProps<{
  src: string
  alt: string
  caption?: string
}>()

const t = useI18n()
const open = ref(false)

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape') {
    close()
  }
}

function show() {
  open.value = true
  if (typeof window !== 'undefined') {
    window.addEventListener('keydown', onKeydown)
  }
}

function close() {
  open.value = false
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
      :aria-label="props.alt"
      @click="show"
    >
      <img :src="withBase(props.src)" :alt="props.alt" loading="lazy" />
      <span class="ea-zoom-hint">{{ t.ui.zoom_hint }}</span>
    </button>
    <figcaption v-if="props.caption || props.alt" class="ea-zoom-caption">
      {{ props.caption || props.alt }}
    </figcaption>
  </figure>

  <Teleport v-if="open" to="body">
    <div class="ea-lightbox" role="dialog" aria-modal="true" :aria-label="props.alt" @click.self="close">
      <button type="button" class="ea-lightbox-close" :aria-label="t.ui.zoom_close" @click="close">×</button>
      <img :src="withBase(props.src)" :alt="props.alt" class="ea-lightbox-img" />
      <p v-if="props.caption || props.alt" class="ea-lightbox-cap">
        {{ props.caption || props.alt }}
      </p>
    </div>
  </Teleport>
</template>

<style scoped>
.ea-zoom-shot {
  margin: 1.4rem 0;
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

.ea-zoom-caption {
  margin-top: 0.5rem;
  text-align: center;
  font-size: 0.9rem;
  color: var(--vp-c-text-2);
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
