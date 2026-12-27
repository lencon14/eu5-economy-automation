<script setup lang="ts">
import { useData, withBase } from 'vitepress'
import { useI18n } from '../i18n'

interface LangItem {
  label: string
  native: string
  href: string
  langCode: string
}

// English first (base locale), then remaining 10 languages alphabetically by official EU5 name.
const LANGUAGES: LangItem[] = [
  { label: 'English', native: 'English', href: '/', langCode: 'en-US' },
  { label: 'Brazilian Portuguese', native: 'Português', href: '/pt-BR/', langCode: 'pt-BR' },
  { label: 'French', native: 'Français', href: '/fr/', langCode: 'fr-FR' },
  { label: 'German', native: 'Deutsch', href: '/de/', langCode: 'de-DE' },
  { label: 'Japanese', native: '日本語', href: '/ja/', langCode: 'ja-JP' },
  { label: 'Korean', native: '한국어', href: '/ko/', langCode: 'ko-KR' },
  { label: 'Polish', native: 'Polski', href: '/pl/', langCode: 'pl-PL' },
  { label: 'Russian', native: 'Русский', href: '/ru/', langCode: 'ru-RU' },
  { label: 'Simplified Chinese', native: '简体中文', href: '/zh-CN/', langCode: 'zh-CN' },
  { label: 'Spanish', native: 'Español', href: '/es/', langCode: 'es-ES' },
  { label: 'Turkish', native: 'Türkçe', href: '/tr/', langCode: 'tr-TR' },
]

const { lang } = useData()
const t = useI18n()
</script>

<template>
  <nav class="ea-lang-strip" :aria-label="t.ui.lang_strip_label">
    <div class="ea-lang-label">{{ t.ui.lang_strip_label }}</div>
    <div class="ea-lang-list">
      <a
        v-for="item in LANGUAGES"
        :key="item.langCode"
        :href="withBase(item.href)"
        class="ea-lang-pill"
        :class="{ 'is-active': lang === item.langCode }"
        :title="item.label"
      >
        <span class="ea-lang-en">{{ item.label }}</span>
        <span v-if="item.native !== item.label" class="ea-lang-native">{{ item.native }}</span>
      </a>
    </div>
  </nav>
</template>

<style scoped>
.ea-lang-strip {
  max-width: 1152px;
  margin: 0.75rem auto 0;
  padding: 0 1.5rem;
  text-align: center;
}

.ea-lang-label {
  font-size: 0.72rem;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--vp-c-text-3);
  margin-bottom: 0.55rem;
}

.ea-lang-list {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.42rem;
}

.ea-lang-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.32rem;
  padding: 0.28rem 0.68rem;
  border-radius: 999px;
  font-size: 0.84rem;
  line-height: 1.25;
  text-decoration: none;
  color: var(--vp-c-text-2);
  background: var(--ea-surface);
  border: 1px solid var(--ea-border);
  transition: border-color 0.16s ease, color 0.16s ease, background-color 0.16s ease;
}

.ea-lang-pill:hover {
  border-color: var(--ea-border-strong);
  color: var(--vp-c-text-1);
}

.ea-lang-pill.is-active {
  background: var(--ea-gold-soft);
  border-color: var(--ea-border-strong);
  color: var(--ea-gold);
  font-weight: 600;
}

.ea-lang-native {
  font-size: 0.78rem;
  opacity: 0.8;
}
</style>
