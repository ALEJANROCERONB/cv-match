import { GENERAL_EXPERIENCE_ID } from './jobParser'
import { LEVELS, levelRank } from './levels'
import type { MatchResult, Msg, Question, QuestionOption } from './types'

// Los textos son claves de i18n (ver src/i18n). Los parámetros "years" se
// muestran como "3 años" / "3 years" al traducirlos.

const opt = (key: string, score: number, params?: Msg['params']): QuestionOption => ({ label: { key, params }, score })

const SKILL_OPTIONS: QuestionOption[] = [
  opt('opt.skill.none', 0),
  opt('opt.skill.basic', 0.35),
  opt('opt.skill.personal', 0.65),
  opt('opt.skill.work', 1),
]

const LANGUAGE_OPTIONS: QuestionOption[] = [
  opt('opt.lang.none', 0),
  opt('opt.lang.basic', 0.3),
  opt('opt.lang.intermediate', 0.75),
  opt('opt.lang.advanced', 1),
]

const SOFT_OPTIONS: QuestionOption[] = [opt('opt.soft.weak', 0.2), opt('opt.soft.some', 0.5), opt('opt.soft.strong', 1)]

/** Opciones por nivel, puntuadas respecto al nivel que pide la oferta. */
function levelOptions(required: string): QuestionOption[] {
  const req = levelRank(required)
  return [opt('opt.lang.none', 0), ...LEVELS.map((l, i) => opt('opt.raw', Math.min((i + 1) / req, 1), { text: l }))]
}

function yearsOptions(n: number): QuestionOption[] {
  if (n <= 1) {
    return [opt('opt.years.none', 0), opt('opt.years.lessThanOne', 0.5), opt('opt.years.oneOrMore', 1)]
  }
  const half = Math.ceil(n / 2)
  return [
    opt('opt.years.none', 0),
    opt('opt.years.lessThan', 0.3, { years: half }),
    opt('opt.years.between', 0.7, { from: half, years: n }),
    opt('opt.years.orMore', 1, { years: n }),
  ]
}

/**
 * Crea una pregunta solo cuando el CV no basta para saber si se cumple:
 * - habilidad que no aparece en el CV,
 * - habilidad que aparece, pero la oferta pide unos años o un nivel concretos,
 * - experiencia general por debajo de lo que piden.
 */
export function buildQuestions(matches: MatchResult[]): Question[] {
  const questions: Question[] = []

  for (const { requirement: r, foundInCv, cvLevel, cvScore } of matches) {
    const base = { id: r.id, skill: r.skill }

    if (r.id === GENERAL_EXPERIENCE_ID) {
      if (!foundInCv) {
        const years = r.years ?? 1
        questions.push({ ...base, kind: 'years', text: { key: 'q.generalYears', params: { years } }, options: yearsOptions(years) })
      }
      continue
    }

    if (foundInCv && r.level && cvLevel && cvScore < 1) {
      questions.push({
        ...base,
        kind: 'skill',
        text: { key: 'q.languageLevel', params: { level: r.level, cvLevel } },
        options: levelOptions(r.level),
      })
      continue
    }

    if (foundInCv && r.years) {
      questions.push({ ...base, kind: 'years', text: { key: 'q.skillYears', params: { years: r.years } }, options: yearsOptions(r.years) })
      continue
    }

    if (foundInCv) continue

    if (r.skill.category === 'idioma') {
      questions.push({
        ...base,
        kind: 'skill',
        text: r.level ? { key: 'q.languageMissingLevel', params: { level: r.level } } : { key: 'q.languageMissing' },
        options: r.level ? levelOptions(r.level) : LANGUAGE_OPTIONS,
      })
    } else if (r.skill.category === 'blanda') {
      questions.push({ ...base, kind: 'skill', text: { key: 'q.soft' }, options: SOFT_OPTIONS })
    } else {
      questions.push({
        ...base,
        kind: 'skill',
        text: r.years ? { key: 'q.skillMissingYears', params: { years: r.years } } : { key: 'q.skillMissing' },
        options: SKILL_OPTIONS,
      })
    }
  }

  return questions
}
