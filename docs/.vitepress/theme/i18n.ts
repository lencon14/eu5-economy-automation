import { computed } from 'vue'
import { useData } from 'vitepress'
import braz_por from './i18n/braz_por.json'
import english from './i18n/english.json'
import french from './i18n/french.json'
import german from './i18n/german.json'
import japanese from './i18n/japanese.json'
import korean from './i18n/korean.json'
import polish from './i18n/polish.json'
import russian from './i18n/russian.json'
import simp_chinese from './i18n/simp_chinese.json'
import spanish from './i18n/spanish.json'
import turkish from './i18n/turkish.json'

export type LocaleMessages = typeof english

const MESSAGES: Record<string, LocaleMessages> = {
  'pt-BR': braz_por,
  'en-US': english,
  'fr-FR': french,
  'de-DE': german,
  'ja-JP': japanese,
  'ko-KR': korean,
  'pl-PL': polish,
  'ru-RU': russian,
  'zh-CN': simp_chinese,
  'es-ES': spanish,
  'tr-TR': turkish,
}

export function useI18n() {
  const { lang } = useData()
  return computed<LocaleMessages>(() => MESSAGES[lang.value] ?? english)
}
