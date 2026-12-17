import { GENERAL_EXPERIENCE_ID } from './jobParser'
import { LEVELS, levelRank } from './levels'
import type { MatchResult, Question, QuestionOption } from './types'

const SKILL_OPTIONS: QuestionOption[] = [
  { label: 'No lo he usado', score: 0 },
  { label: 'Nivel básico (cursos, tutoriales)', score: 0.35 },
  { label: 'En proyectos personales o académicos', score: 0.65 },
  { label: 'En un trabajo real', score: 1 },
]

const LANGUAGE_OPTIONS: QuestionOption[] = [
  { label: 'No lo hablo', score: 0 },
  { label: 'Básico (A1-A2)', score: 0.3 },
  { label: 'Intermedio (B1-B2)', score: 0.75 },
  { label: 'Avanzado o nativo (C1-C2)', score: 1 },
]

const SOFT_OPTIONS: QuestionOption[] = [
  { label: 'No es mi punto fuerte', score: 0.2 },
  { label: 'Lo tengo, pero no podría dar ejemplos', score: 0.5 },
  { label: 'Sí, y puedo dar ejemplos concretos', score: 1 },
]

/** Opciones por nivel, puntuadas respecto al nivel que pide la oferta. */
function levelOptions(required: string): QuestionOption[] {
  const req = levelRank(required)
  return [
    { label: 'No lo hablo', score: 0 },
    ...LEVELS.map((l, i) => ({ label: l, score: Math.min((i + 1) / req, 1) })),
  ]
}

function plural(n: number): string {
  return n === 1 ? 'año' : 'años'
}

function yearsOptions(n: number): QuestionOption[] {
  if (n <= 1) {
    return [
      { label: 'Ninguna', score: 0 },
      { label: 'Menos de 1 año', score: 0.5 },
      { label: '1 año o más', score: 1 },
    ]
  }
  const half = Math.ceil(n / 2)
  return [
    { label: 'Ninguna', score: 0 },
    { label: `Menos de ${half} ${plural(half)}`, score: 0.3 },
    { label: `Entre ${half} y ${n} ${plural(n)}`, score: 0.7 },
    { label: `${n} ${plural(n)} o más`, score: 1 },
  ]
}

/**
 * Crea una pregunta solo cuando el CV no basta para saber si se cumple:
 * - habilidad que no aparece en el CV,
 * - habilidad que aparece, pero la oferta pide unos años concretos,
 * - experiencia general por debajo de lo que piden.
 */
export function buildQuestions(matches: MatchResult[]): Question[] {
  const questions: Question[] = []

  for (const { requirement: r, foundInCv, cvLevel, cvScore } of matches) {
    const name = r.skill.label

    if (r.id === GENERAL_EXPERIENCE_ID) {
      if (!foundInCv) {
        questions.push({
          id: r.id,
          kind: 'years',
          text: `La oferta pide ${r.years} ${plural(r.years ?? 1)} de experiencia y en tu CV no lo veo claro. ¿Cuánta experiencia profesional tienes en total?`,
          options: yearsOptions(r.years ?? 1),
        })
      }
      continue
    }

    if (foundInCv && r.level && cvLevel && cvScore < 1) {
      questions.push({
        id: r.id,
        kind: 'skill',
        text: `La oferta pide ${name} ${r.level} y en tu CV pones ${cvLevel}. ¿Cuál es tu nivel real?`,
        options: levelOptions(r.level),
      })
      continue
    }

    if (foundInCv && r.years) {
      questions.push({
        id: r.id,
        kind: 'years',
        text: `Tu CV menciona ${name} y la oferta pide ${r.years} ${plural(r.years)}. ¿Cuánta experiencia tienes con ${name}?`,
        options: yearsOptions(r.years),
      })
      continue
    }

    if (!foundInCv) {
      if (r.skill.category === 'idioma') {
        const asked = r.level ? ` (piden ${r.level})` : ''
        questions.push({
          id: r.id,
          kind: 'skill',
          text: `No aparece ${name} en tu CV${asked}. ¿Qué nivel tienes?`,
          options: r.level ? levelOptions(r.level) : LANGUAGE_OPTIONS,
        })
      } else if (r.skill.category === 'blanda') {
        questions.push({
          id: r.id,
          kind: 'skill',
          text: `La oferta busca «${name}» y no aparece en tu CV. ¿Te identificas con ello?`,
          options: SOFT_OPTIONS,
        })
      } else {
        const extra = r.years ? ` (piden ${r.years} ${plural(r.years)})` : ''
        questions.push({
          id: r.id,
          kind: 'skill',
          text: `No encuentro ${name} en tu CV${extra}. ¿Qué experiencia tienes con ${name}?`,
          options: SKILL_OPTIONS,
        })
      }
    }
  }

  return questions
}
