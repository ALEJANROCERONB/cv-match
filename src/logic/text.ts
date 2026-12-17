/** Minúsculas y sin tildes, conservando la puntuación. */
export function basicNormalize(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
}

/**
 * Normalización para buscar palabras: minúsculas, sin tildes y con todo
 * lo que no sea letra, número, "+" o "#" convertido en espacio.
 * Así "Node.js" -> "node js", "C#" -> "c#", "CI/CD" -> "ci cd".
 */
export function normalize(text: string): string {
  return ` ${basicNormalize(text)
    .replace(/[^a-z0-9+#]+/g, ' ')
    .trim()} `
}

function escapeRegex(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

const aliasCache = new Map<string, RegExp>()

/** Busca un alias como palabra completa dentro de un texto ya normalizado. */
export function containsAlias(normalizedText: string, alias: string): boolean {
  let re = aliasCache.get(alias)
  if (!re) {
    const a = normalize(alias).trim()
    if (!a) return false
    re = new RegExp(`(?<![a-z0-9+#])${escapeRegex(a)}(?![a-z0-9+#])`)
    aliasCache.set(alias, re)
  }
  return re.test(normalizedText)
}

export interface Segment {
  original: string
  normalized: string
}

/** Divide un texto en líneas y frases, guardando la versión original y la normalizada. */
export function toSegments(text: string): Segment[] {
  return text
    .split(/\r?\n|(?<=[.;!?•])\s+/)
    .map((s) => s.replace(/\s+/g, ' ').trim())
    .filter((s) => s.length > 1)
    .map((original) => ({ original, normalized: normalize(original) }))
}

export function truncate(s: string, max = 140): string {
  return s.length > max ? `${s.slice(0, max - 1)}…` : s
}

export function slugify(s: string): string {
  return normalize(s).trim().replace(/\s+/g, '-')
}
