import { createI18n } from 'vue-i18n'
import type { Skill } from '../logic/types'
import en from './en'
import es from './es'

export type Locale = 'es' | 'en'
export const LOCALES: Locale[] = ['es', 'en']

const STORAGE_KEY = 'cv-match:locale'

function initialLocale(): Locale {
  const saved = localStorage.getItem(STORAGE_KEY)
  if (saved === 'es' || saved === 'en') return saved
  return navigator.language.toLowerCase().startsWith('es') ? 'es' : 'en'
}

export const i18n = createI18n({
  legacy: false,
  locale: initialLocale(),
  fallbackLocale: 'es',
  messages: { es, en },
})

export function setLocale(locale: Locale): void {
  i18n.global.locale.value = locale
  localStorage.setItem(STORAGE_KEY, locale)
  document.documentElement.lang = locale
}

document.documentElement.lang = i18n.global.locale.value

/** Nombre de una habilidad en el idioma de la interfaz. */
export function skillLabel(skill: Skill, locale: string): string {
  return locale === 'en' && skill.labelEn ? skill.labelEn : skill.label
}
