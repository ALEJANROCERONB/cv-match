import type { Answers, MatchResult, Question, ScoreSummary, ScoredItem, Skill } from './types'

/** Peso de cada requisito: los obligatorios cuentan el doble. */
export const WEIGHTS = { obligatorio: 2, deseable: 1 } as const

/**
 * % de compatibilidad = puntos obtenidos / puntos posibles × 100.
 * Cada requisito vale su peso × una nota de 0 a 1:
 * la respuesta a su pregunta si la hay, o lo que dice el CV si no.
 */
export function computeScore(matches: MatchResult[], questions: Question[], answers: Answers): ScoreSummary {
  const byId = new Map(questions.map((q) => [q.id, q]))
  let got = 0
  let gotCvOnly = 0
  let total = 0
  let pending = 0

  const items: ScoredItem[] = matches.map((match) => {
    const weight = WEIGHTS[match.requirement.importance]
    const question = byId.get(match.requirement.id)
    const chosen = question ? answers[question.id] : undefined
    const answered = question !== undefined && chosen !== undefined
    if (question && !answered) pending++

    const score = answered ? question.options[chosen].score : match.cvScore
    got += score * weight
    gotCvOnly += match.cvScore * weight
    total += weight
    return { match, question, answered, score, weight }
  })

  return {
    percent: total ? Math.round((got / total) * 100) : 0,
    cvOnlyPercent: total ? Math.round((gotCvOnly / total) * 100) : 0,
    items,
    pendingQuestions: pending,
  }
}

export type Tone = 'good' | 'ok' | 'warn' | 'bad'

/** Conclusión según el porcentaje. Los textos están en i18n: verdict.<tono>. */
export function verdict(percent: number): Tone {
  if (percent >= 80) return 'good'
  if (percent >= 60) return 'ok'
  if (percent >= 40) return 'warn'
  return 'bad'
}

export interface Advice {
  kind: 'add' | 'gap' | 'info'
  key: string
  /** Habilidad a la que se refiere, si la hay (su nombre se traduce al mostrarla). */
  skill?: Skill
  params?: Record<string, number>
}

export function buildAdvice(summary: ScoreSummary): Advice[] {
  const advice: Advice[] = []
  for (const it of summary.items) {
    const { requirement: r, foundInCv } = it.match
    if (!foundInCv && it.answered && it.score >= 0.5 && r.skill.category !== 'experiencia') {
      advice.push({ kind: 'add', key: 'advice.add', skill: r.skill })
    }
  }
  for (const it of summary.items) {
    const r = it.match.requirement
    if (r.importance === 'obligatorio' && it.score < 0.5 && (it.answered || !it.question)) {
      advice.push({ kind: 'gap', key: 'advice.gap', skill: r.skill })
    }
  }
  if (summary.pendingQuestions > 0) {
    advice.push({ kind: 'info', key: 'advice.pending', params: { n: summary.pendingQuestions } })
  }
  return advice
}
