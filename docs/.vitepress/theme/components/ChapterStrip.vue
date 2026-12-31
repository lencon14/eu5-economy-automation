<script setup lang="ts">
import { computed, nextTick, onMounted, ref, watch } from 'vue'
import { useData, useRoute, withBase } from 'vitepress'

interface StripItem {
  text: string
  link: string
  color: string
  active: boolean
}

const COLOR_MAP: Array<[string, string]> = [
  ['/guide/getting-started', 'var(--ea-c-start)'],
  ['/guide/settings', 'var(--ea-c-settings)'],
  ['/guide/overview-and-pm', 'var(--ea-c-pm)'],
  ['/guide/construction', 'var(--ea-c-construction)'],
  ['/guide/territory', 'var(--ea-c-territory)'],
  ['/guide/economy-and-trade', 'var(--ea-c-economy)'],
  ['/guide/cabinet', 'var(--ea-c-cabinet)'],
  ['/guide/navy', 'var(--ea-c-navy)'],
  ['/guide/research', 'var(--ea-c-research)'],
  ['/reference/conditions-and-formulas', 'var(--ea-c-ref-cond)'],
  ['/reference/troubleshooting', 'var(--ea-c-ref-diag)'],
  ['/reference/api-and-compatibility', 'var(--ea-c-ref-api)'],
]

const LABELS_BY_LANG: Record<string, string> = {
  en: 'Chapters',
  pt: 'Capítulos',
  fr: 'Chapitres',
  de: 'Kapitel',
  ja: '章一覧',
  ko: '장 목록',
  pl: 'Rozdziały',
  ru: 'Главы',
  zh: '章节',
  es: 'Capítulos',
  tr: 'Bölümler',
}

const { theme, frontmatter, lang } = useData()
const route = useRoute()
const stripInner = ref<HTMLElement | null>(null)

const ariaLabel = computed(() => {
  const code = (lang.value || 'en').slice(0, 2)
  return LABELS_BY_LANG[code] || 'Chapters'
})

const isBook = computed(() => {
  const cls = frontmatter.value?.pageClass
  return typeof cls === 'string' && cls.includes('ea-book')
})

function normalize(path: string): string {
  return path.replace(/\.html$/, '').replace(/\/+$/, '') || '/'
}

function colorFor(link: string): string {
  for (const [suffix, color] of COLOR_MAP) {
    if (link.endsWith(suffix)) return color
  }
  return 'var(--ea-gold)'
}

const items = computed<StripItem[]>(() => {
  const sidebar = theme.value?.sidebar
  if (!Array.isArray(sidebar)) return []
  const current = normalize(route.path)
  const out: StripItem[] = []
  for (const group of sidebar) {
    if (!group || !Array.isArray(group.items)) continue
    for (const item of group.items) {
      if (!item || !item.link || !item.text) continue
      const target = normalize(withBase(item.link))
      out.push({
        text: item.text,
        link: item.link,
        color: colorFor(item.link),
        active: current === target,
      })
    }
  }
  return out
})

function scrollActiveIntoView() {
  if (typeof window === 'undefined' || window.innerWidth >= 768) return
  nextTick(() => {
    const activeEl = stripInner.value?.querySelector('.ea-ch-pill.is-active')
    if (activeEl instanceof HTMLElement) {
      activeEl.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'instant' as ScrollBehavior })
    }
  })
}

onMounted(scrollActiveIntoView)
watch(() => route.path, scrollActiveIntoView)
</script>

<template>
  <nav v-if="isBook && items.length" class="ea-ch-strip" :aria-label="ariaLabel">
    <div ref="stripInner" class="ea-ch-strip-inner">
      <a
        v-for="item in items"
        :key="item.link"
        :href="withBase(item.link)"
        class="ea-ch-pill"
        :class="{ 'is-active': item.active }"
        :style="{ '--pill-c': item.color }"
      >
        <span class="ea-ch-dot" aria-hidden="true" />
        <span class="ea-ch-label">{{ item.text }}</span>
      </a>
    </div>
  </nav>
</template>

<style scoped>
.ea-ch-strip {
  width: 100%;
  background: var(--ea-surface-soft);
  border-bottom: 1px solid var(--ea-border);
}

.ea-ch-strip-inner {
  max-width: 1120px;
  margin: 0 auto;
  padding: 0.65rem 24px;
  display: flex;
  flex-wrap: wrap;
  gap: 0.38rem;
  align-items: center;
}

.ea-ch-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.38rem;
  padding: 0.26rem 0.64rem;
  border-radius: 999px;
  border: 1px solid var(--ea-border);
  background: var(--ea-surface);
  color: var(--vp-c-text-2);
  font-size: 0.83rem;
  font-weight: 600;
  line-height: 1.25;
  text-decoration: none;
  white-space: nowrap;
  transition: border-color 0.15s ease, color 0.15s ease, background-color 0.15s ease;
}

.ea-ch-pill:hover {
  border-color: var(--pill-c);
  color: var(--vp-c-text-1);
}

.ea-ch-pill.is-active {
  background: var(--pill-c);
  border-color: var(--pill-c);
  color: var(--ea-ch-ink);
  font-weight: 700;
}

.ea-ch-dot {
  width: 0.48rem;
  height: 0.48rem;
  border-radius: 50%;
  background: var(--pill-c);
  flex: none;
}

.ea-ch-pill.is-active .ea-ch-dot {
  background: currentColor;
  opacity: 0.85;
}

@media (max-width: 767px) {
  .ea-ch-strip {
    margin-bottom: 0.5rem;
  }

  .ea-ch-strip-inner {
    flex-wrap: nowrap;
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
    scrollbar-width: none;
    padding: 0.58rem 12px;
  }

  .ea-ch-strip-inner::-webkit-scrollbar {
    display: none;
  }
}
</style>
