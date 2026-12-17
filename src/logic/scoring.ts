import type { Answers, MatchResult, Question, ScoreSummary, ScoredItem } from './types'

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

export function verdict(percent: number): { title: string; text: string; tone: 'good' | 'ok' | 'warn' | 'bad' } {
  if (percent >= 80) return { title: 'Muy compatible', text: 'Cumples casi todo lo que piden. Aplica con confianza.', tone: 'good' }
  if (percent >= 60) return { title: 'Compatible', text: 'Encajas bien. Refuerza en el CV los puntos que faltan.', tone: 'ok' }
  if (percent >= 40)
    return { title: 'Compatibilidad parcial', text: 'Cumples una parte. Puede valer la pena aplicar si los huecos no son obligatorios.', tone: 'warn' }
  return { title: 'Baja compatibilidad', text: 'Te faltan varios requisitos clave para este puesto.', tone: 'bad' }
}

export interface Advice {
  kind: 'add' | 'gap' | 'info'
  text: string
}

export function buildAdvice(summary: ScoreSummary): Advice[] {
  const advice: Advice[] = []
  for (const it of summary.items) {
    const { requirement: r, foundInCv } = it.match
    if (!foundInCv && it.answered && it.score >= 0.5 && r.skill.category !== 'experiencia') {
      advice.push({ kind: 'add', text: `Añade «${r.skill.label}» a tu CV: dices tener experiencia, pero no aparece y muchos filtros buscan esa palabra.` })
    }
  }
  for (const it of summary.items) {
    const r = it.match.requirement
    if (r.importance === 'obligatorio' && it.score < 0.5 && (it.answered || !it.question)) {
      advice.push({ kind: 'gap', text: `Requisito obligatorio flojo: «${r.skill.label}». Es lo primero que conviene reforzar.` })
    }
  }
  if (summary.pendingQuestions > 0) {
    advice.push({
      kind: 'info',
      text: `Tienes ${summary.pendingQuestions} pregunta(s) sin responder: cuentan como no cumplidas. Respóndelas para un resultado más preciso.`,
    })
  }
  return advice
}
