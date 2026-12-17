import { findLevel } from './levels'
import { containsAlias, toSegments, truncate } from './text'
import type { Importance, Requirement, Skill } from './types'

// Palabras en español e inglés (el texto ya está normalizado: sin tildes ni guiones).
const OPTIONAL_RE =
  /\b(deseable|deseables|valorable|valorables|se valora|valoraremos|valorara|plus|preferible|preferiblemente|preferente|ideal|opcional|sera un plus|nice to have|nice to haves|good to have|preferred|bonus|bonus points|desirable|optional|would be great|extra points|is an advantage|advantageous)\b/
const MANDATORY_RE =
  /\b(imprescindible|imprescindibles|obligatorio|obligatorios|requisito|requisitos|requerido|requeridos|requerimos|necesario|necesaria|indispensable|minimo|minima|buscamos|debes|exigimos|must|must have|must haves|required|requirements|requirement|mandatory|minimum|essential|qualifications|what you need|what you ll need|you have|you bring|looking for)\b/

/** Secciones que no son requisitos: lo que ofrece la empresa. */
const IGNORE_RE =
  /\b(ofrecemos|te ofrecemos|beneficios|condiciones|salario|sobre nosotros|quienes somos|we offer|what we offer|benefits|perks|compensation|salary|about us|who we are|why join us|why join)\b/

const YEARS_RE = /(\d{1,2})\s*\+?\s*(?:o mas\s+|or more\s+)?(?:anos|ano|years|year|yrs)\b/

export const GENERAL_EXPERIENCE_ID = 'experiencia-general'

export const GENERAL_EXPERIENCE_SKILL: Skill = {
  id: GENERAL_EXPERIENCE_ID,
  label: 'Experiencia profesional',
  labelEn: 'Professional experience',
  category: 'experiencia',
  aliases: [],
}

function importanceOf(text: string): Importance | undefined {
  // Se mira primero "deseable" porque frases como "requisitos deseables" contienen ambas.
  if (OPTIONAL_RE.test(text)) return 'deseable'
  if (MANDATORY_RE.test(text)) return 'obligatorio'
  return undefined
}

function yearsOf(text: string): number | undefined {
  const m = text.match(YEARS_RE)
  if (!m) return undefined
  const n = Number(m[1])
  return n > 0 && n <= 30 ? n : undefined
}

/**
 * Detecta los requisitos de una oferta: qué habilidades del diccionario
 * aparecen, si son obligatorias o deseables y cuántos años piden.
 */
export function parseJob(jobText: string, skills: Skill[]): Requirement[] {
  const found = new Map<string, Requirement>()
  let section: Importance | 'ignorar' = 'obligatorio'
  let generalYears: { years: number; context: string; importance: Importance } | undefined

  for (const seg of toSegments(jobText)) {
    const text = seg.normalized
    const segImportance = importanceOf(text)

    // Un título corto ("Requisitos", "Se valorará:") cambia la sección actual.
    const looksLikeHeading = seg.original.length < 60 && (seg.original.endsWith(':') || seg.original.split(' ').length <= 4)
    const skillsHere = skills.filter((sk) => sk.aliases.some((a) => containsAlias(text, a)))

    if (looksLikeHeading && skillsHere.length === 0) {
      if (IGNORE_RE.test(text)) {
        section = 'ignorar'
        continue
      }
      if (segImportance) {
        section = segImportance
        continue
      }
    }

    if (section === 'ignorar' && !segImportance) continue
    const importance = segImportance ?? (section === 'ignorar' ? 'obligatorio' : section)
    const years = yearsOf(text)

    if (skillsHere.length === 0) {
      // "Al menos 3 años de experiencia en desarrollo" sin tecnología concreta.
      if (years && /experiencia|experience/.test(text)) {
        if (!generalYears || years > generalYears.years) {
          generalYears = { years, context: seg.original, importance }
        }
      }
      continue
    }

    for (const skill of skillsHere) {
      const prev = found.get(skill.id)
      if (!prev) {
        found.set(skill.id, {
          id: skill.id,
          skill,
          importance,
          years,
          level: skill.category === 'idioma' ? findLevel(text) : undefined,
          context: truncate(seg.original),
        })
      } else {
        if (importance === 'obligatorio') prev.importance = 'obligatorio'
        if (years && (!prev.years || years > prev.years)) prev.years = years
      }
    }
  }

  const list = [...found.values()]
  if (generalYears) {
    list.unshift({
      id: GENERAL_EXPERIENCE_ID,
      skill: GENERAL_EXPERIENCE_SKILL,
      importance: generalYears.importance,
      years: generalYears.years,
      context: truncate(generalYears.context),
    })
  }
  return list
}
