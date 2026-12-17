import { GENERAL_EXPERIENCE_ID } from './jobParser'
import { findLevel, levelRank } from './levels'
import { containsAlias, toSegments, truncate } from './text'
import type { MatchResult, Requirement } from './types'

/** Compara cada requisito con el CV y guarda la frase que lo demuestra. */
export function matchRequirements(requirements: Requirement[], cvText: string, cvYears: number): MatchResult[] {
  const segments = toSegments(cvText)

  return requirements.map((requirement) => {
    if (requirement.id === GENERAL_EXPERIENCE_ID) {
      const needed = requirement.years ?? 1
      return {
        requirement,
        foundInCv: cvYears >= needed,
        evidence: cvYears > 0 ? `Calculo unos ${cvYears} años según las fechas de tu CV` : undefined,
        cvScore: Math.min(cvYears / needed, 1),
      }
    }

    const hit = segments.find((seg) => requirement.skill.aliases.some((a) => containsAlias(seg.normalized, a)))
    if (!hit) return { requirement, foundInCv: false, cvScore: 0 }

    // Idiomas: si la oferta pide B2 y el CV dice B1, se cumple solo en parte.
    let cvScore = 1
    const cvLevel = requirement.skill.category === 'idioma' ? findLevel(hit.normalized) : undefined
    if (requirement.level && cvLevel) {
      cvScore = Math.min(levelRank(cvLevel) / levelRank(requirement.level), 1)
    }
    return { requirement, foundInCv: true, evidence: truncate(hit.original), cvLevel, cvScore }
  })
}
