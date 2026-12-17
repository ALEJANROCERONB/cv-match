/** Niveles de idioma del Marco Común Europeo, de menor a mayor. */
export const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'] as const

const WORDS: [RegExp, string][] = [
  [/\b(nativo|nativa|bilingue|native)\b/, 'C2'],
  [/\b(avanzado|avanzada|fluido|fluida|advanced|fluent)\b/, 'C1'],
  [/\b(intermedio alto|upper intermediate)\b/, 'B2'],
  [/\b(intermedio|intermedia|intermediate)\b/, 'B1'],
  [/\b(basico|basica|elemental|basic)\b/, 'A2'],
]

/** Busca un nivel en un texto ya normalizado: "b2", "c1", "avanzado"… */
export function findLevel(normalizedText: string): string | undefined {
  const m = normalizedText.match(/\b([abc][12])\b/)
  if (m) return m[1].toUpperCase()
  return WORDS.find(([re]) => re.test(normalizedText))?.[1]
}

export function levelRank(level: string): number {
  return LEVELS.indexOf(level as (typeof LEVELS)[number]) + 1
}
