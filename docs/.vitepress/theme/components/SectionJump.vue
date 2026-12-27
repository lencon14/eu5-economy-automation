<script setup lang="ts">
import { computed, ref } from 'vue'
import { onContentUpdated, useData } from 'vitepress'

interface JumpItem {
  badge: string
  text: string
  href: string
}

const { theme, frontmatter } = useData()
const items = ref<JumpItem[]>([])

const label = computed(() => {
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
  if (typeof document === 'undefined' || frontmatter.value.layout === 'home') {
    items.value = []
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
  items.value = next
}

onContentUpdated(collect)
</script>

<template>
  <nav v-if="items.length >= 2" class="ea-jump" :aria-label="label">
    <div class="ea-jump-label">{{ label }}</div>
    <ul class="ea-jump-list">
      <li v-for="item in items" :key="item.href">
        <a :href="item.href" class="ea-jump-pill">
          <span v-if="item.badge" class="ea-jump-num">{{ item.badge }}</span>
          <span v-else class="ea-jump-dot" aria-hidden="true" />
          <span class="ea-jump-text">{{ item.text }}</span>
        </a>
      </li>
    </ul>
  </nav>
</template>

<style scoped>
.ea-jump {
  margin: 0 0 1.75rem;
  padding: 0.9rem 1.05rem 1rem;
  border-radius: 12px;
  background: var(--ea-surface-soft);
  border: 1px solid var(--ea-border);
}

.ea-jump-label {
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--ea-gold);
  margin-bottom: 0.55rem;
}

.ea-jump-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.ea-jump-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.34rem 0.78rem 0.34rem 0.42rem;
  border-radius: 999px;
  background: var(--ea-surface);
  border: 1px solid var(--ea-border);
  color: var(--vp-c-text-1);
  font-size: 0.88rem;
  font-weight: 600;
  line-height: 1.3;
  text-decoration: none;
  transition: border-color 0.16s ease, color 0.16s ease, background-color 0.16s ease;
}

.ea-jump-pill:hover {
  border-color: var(--ea-gold);
  background: var(--ea-gold-soft);
  color: var(--ea-gold);
}

.ea-jump-num {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 1.45rem;
  height: 1.45rem;
  padding: 0 0.32rem;
  border-radius: 999px;
  background: var(--ea-gold-soft);
  border: 1px solid var(--ea-border-strong);
  color: var(--ea-gold);
  font-size: 0.78rem;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
}

.ea-jump-dot {
  width: 0.48rem;
  height: 0.48rem;
  margin-left: 0.25rem;
  border-radius: 50%;
  background: var(--ea-gold);
  flex: none;
}

.ea-jump-text {
  line-height: 1.3;
}
</style>
