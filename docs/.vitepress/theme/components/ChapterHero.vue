<script setup lang="ts">
import { computed, ref } from 'vue'
import { onContentUpdated, useData } from 'vitepress'
import { useI18n } from '../i18n'

interface JumpItem {
  badge: string
  text: string
  href: string
}

const { page, theme, frontmatter } = useData()
const t = useI18n()
const jumpItems = ref<JumpItem[]>([])

const isBook = computed(() => {
  const cls = frontmatter.value?.pageClass
  return typeof cls === 'string' && cls.includes('ea-book')
})

const kicker = computed(() => {
  const group = frontmatter.value?.chapterGroup || ''
  const code = frontmatter.value?.chapterCode || ''
  if (group && code) return `${group} · ${code}`
  return group || code
})

const lead = computed(() => frontmatter.value?.chapterLead || '')

const badges = computed(() => {
  const refBadges = frontmatter.value?.refBadges
  if (Array.isArray(refBadges) && refBadges.length) {
    return refBadges as Array<{ cls: string; text: string }>
  }
  const key = frontmatter.value?.glanceKey
  if (!key || typeof key !== 'string') return []
  const glance = t.value?.glance as Record<string, Array<{ cls: string; text: string }>> | undefined
  return glance?.[key] || []
})

const jumpLabel = computed(() => {
  const outline = theme.value?.outline
  if (outline && typeof outline === 'object' && !Array.isArray(outline) && outline.label) {
    return outline.label
  }
  return 'On this page'
})

function cleanHeading(el: Element): string {
  const parts: string[] = []
  el.childNodes.forEach((node) => {
    if (node.nodeType === 1) {
      const cls = (node as Element).className
      if (typeof cls === 'string' && /\b(?:VPBadge|header-anchor|footnote-ref|ignore-header)\b/.test(cls)) {
        return
      }
      parts.push(node.textContent || '')
    } else if (node.nodeType === 3) {
      parts.push(node.textContent || '')
    }
  })
  return parts.join('').trim()
}

function collect() {
  if (typeof document === 'undefined' || !isBook.value) {
    jumpItems.value = []
    return
  }
  const headings = Array.from(document.querySelectorAll('.vp-doc h2[id]'))
  const next: JumpItem[] = []
  for (const h of headings) {
    const id = h.getAttribute('id')
    if (!id) continue
    const raw = cleanHeading(h)
    if (!raw) continue
    const m = raw.match(/^(\d+)\.\s*(.+)$/)
    if (m) {
      next.push({ badge: m[1], text: m[2], href: `#${id}` })
    } else {
      next.push({ badge: '', text: raw, href: `#${id}` })
    }
  }
  jumpItems.value = next
}

onContentUpdated(collect)
</script>

<template>
  <header v-if="isBook" class="ea-ch-hero">
    <div class="ea-ch-hero-top">
      <span v-if="kicker" class="ea-ch-kicker">{{ kicker }}</span>
      <h1 class="ea-ch-title">{{ page.title }}</h1>
      <p v-if="lead" class="ea-ch-lead">{{ lead }}</p>
      <div v-if="badges.length" class="ea-ch-badges">
        <span
          v-for="(b, idx) in badges"
          :key="idx"
          class="ea-badge"
          :class="b.cls"
        >{{ b.text }}</span>
      </div>
    </div>

    <nav v-if="jumpItems.length >= 2" class="ea-ch-jump" :aria-label="jumpLabel">
      <div class="ea-ch-jump-label">{{ jumpLabel }}</div>
      <ul class="ea-ch-jump-list">
        <li v-for="item in jumpItems" :key="item.href">
          <a :href="item.href" class="ea-ch-jump-pill">
            <span v-if="item.badge" class="ea-ch-jump-num">{{ item.badge }}</span>
            <span v-else class="ea-ch-jump-dot" aria-hidden="true" />
            <span class="ea-ch-jump-text">{{ item.text }}</span>
          </a>
        </li>
      </ul>
    </nav>
  </header>
</template>

<style scoped>
.ea-ch-hero {
  margin: 0 0 2.2rem;
  border-radius: 18px;
  border: 2px solid var(--ea-ch-bd);
  border-top: 7px solid var(--ea-ch);
  background: linear-gradient(155deg, var(--ea-ch-band) 0%, var(--ea-surface) 75%);
  box-shadow: var(--ea-shadow);
  overflow: hidden;
}

.ea-ch-hero-top {
  padding: 1.75rem 2rem 1.45rem;
}

.ea-ch-kicker {
  display: inline-flex;
  align-items: center;
  padding: 0.24rem 0.85rem;
  border-radius: 999px;
  background: var(--ea-ch);
  color: var(--ea-ch-ink);
  font-size: 0.82rem;
  font-weight: 700;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  margin-bottom: 0.85rem;
}

.ea-ch-title {
  margin: 0;
  font-family: var(--ea-font-display);
  font-size: clamp(1.95rem, 3.6vw, 2.75rem);
  font-weight: 700;
  line-height: 1.18;
  letter-spacing: 0.015em;
  color: var(--vp-c-text-1);
  text-wrap: balance;
}

.ea-ch-lead {
  margin: 0.72rem 0 0;
  max-width: 52rem;
  font-size: 1.08rem;
  line-height: 1.65;
  color: var(--vp-c-text-2);
}

.ea-ch-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 1.1rem;
}

.ea-ch-jump {
  padding: 1rem 2rem 1.25rem;
  border-top: 1px solid var(--ea-ch-bd);
  background: var(--ea-surface-soft);
}

.ea-ch-jump-label {
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--ea-ch);
  margin-bottom: 0.55rem;
}

.ea-ch-jump-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.48rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.ea-ch-jump-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.48rem;
  padding: 0.36rem 0.82rem 0.36rem 0.42rem;
  border-radius: 999px;
  background: var(--ea-surface);
  border: 1.5px solid var(--ea-border);
  color: var(--vp-c-text-1);
  font-size: 0.9rem;
  font-weight: 600;
  line-height: 1.3;
  text-decoration: none;
  transition: border-color 0.16s ease, color 0.16s ease, background-color 0.16s ease;
}

.ea-ch-jump-pill:hover {
  border-color: var(--ea-ch);
  background: var(--ea-ch-soft);
  color: var(--vp-c-text-1);
}

.ea-ch-jump-num {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 1.55rem;
  height: 1.55rem;
  padding: 0 0.36rem;
  border-radius: 999px;
  background: var(--ea-ch);
  color: var(--ea-ch-ink);
  font-size: 0.8rem;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
}

.ea-ch-jump-dot {
  width: 0.5rem;
  height: 0.5rem;
  margin-left: 0.3rem;
  border-radius: 50%;
  background: var(--ea-ch);
  flex: none;
}

.ea-ch-jump-text {
  line-height: 1.3;
}

@media (max-width: 640px) {
  .ea-ch-hero-top {
    padding: 1.35rem 1.25rem 1.15rem;
  }

  .ea-ch-jump {
    padding: 0.85rem 1.25rem 1rem;
  }
}
</style>
