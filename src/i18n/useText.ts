import { useI18n } from 'vue-i18n'
import type { Msg, Skill } from '../logic/types'
import { skillLabel } from './index'

/** Ayudas para mostrar textos que vienen de la lógica (claves + parámetros). */
export function useText() {
  const { t, locale } = useI18n()

  const label = (skill: Skill) => skillLabel(skill, locale.value)

  /** Traduce un Msg. "years" se muestra como "3 años"/"3 years" y "skill" con su nombre traducido. */
  function msg(m: Msg, skill?: Skill): string {
    const params: Record<string, string | number> = { ...m.params }
    if (typeof params.years === 'number') params.years = t('common.yearsCount', params.years)
    if (skill) params.skill = label(skill)
    return t(m.key, params)
  }

  return { t, locale, label, msg }
}
