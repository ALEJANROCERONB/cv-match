import { basicNormalize } from './text'

// Meses en español e inglés, completos o abreviados (los largos primero).
const MONTHS = [
  'enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre',
  'january', 'february', 'march', 'april', 'june', 'july', 'august', 'september', 'october', 'november', 'december',
  'ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sept', 'sep', 'oct', 'nov', 'dic', 'jan', 'apr', 'aug', 'dec',
].join('|')
const ONGOING = 'actualidad|actual|presente|hoy|la fecha|now|present|current|today|date'

const RANGE_RE = new RegExp(
  `((?:19|20)\\d{2})\\s*(?:-|–|—|/|\\ba\\b|\\bal\\b|hasta|to)\\s*(?:(?:${MONTHS})\\.?\\s+(?:de\\s+|del\\s+)?)?((?:19|20)\\d{2}|${ONGOING})`,
  'g',
)
const EXPLICIT_RE = /(\d{1,2})\s*\+?\s*(?:anos|years)\s+(?:de\s+|of\s+)?(?:experiencia|experience)/g

/**
 * Calcula de forma aproximada los años de experiencia del CV:
 * - "5 años de experiencia" escrito tal cual, o
 * - la unión de rangos de fechas ("2019 - 2022", "mar 2021 - actualidad").
 * Incluye estudios si tienen fechas, por eso luego se pregunta para confirmar.
 */
export function estimateExperienceYears(cvText: string): number {
  const text = basicNormalize(cvText)
  const now = new Date().getFullYear()

  let explicit = 0
  for (const m of text.matchAll(EXPLICIT_RE)) explicit = Math.max(explicit, Number(m[1]))

  const ranges: [number, number][] = []
  for (const m of text.matchAll(RANGE_RE)) {
    const start = Number(m[1])
    const end = /^\d+$/.test(m[2]) ? Number(m[2]) : now
    if (start <= end && end <= now && start >= 1970) ranges.push([start, end])
  }

  ranges.sort((a, b) => a[0] - b[0])
  let total = 0
  let cur: [number, number] | undefined
  for (const r of ranges) {
    if (!cur || r[0] > cur[1]) {
      if (cur) total += Math.max(cur[1] - cur[0], 0.5)
      cur = [r[0], r[1]]
    } else {
      cur[1] = Math.max(cur[1], r[1])
    }
  }
  if (cur) total += Math.max(cur[1] - cur[0], 0.5)

  return Math.max(explicit, Math.round(total * 10) / 10)
}
