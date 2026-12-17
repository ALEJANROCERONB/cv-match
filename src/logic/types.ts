export type Importance = 'obligatorio' | 'deseable'

export type Category =
  | 'lenguaje'
  | 'frontend'
  | 'backend'
  | 'datos'
  | 'devops'
  | 'herramienta'
  | 'metodologia'
  | 'idioma'
  | 'blanda'
  | 'experiencia'
  | 'otro'

/** Texto traducible: clave de i18n y sus parámetros. */
export interface Msg {
  key: string
  params?: Record<string, string | number>
}

export interface Skill {
  id: string
  /** Nombre en español. */
  label: string
  /** Nombre en inglés, si es distinto. */
  labelEn?: string
  category: Category
  /** Formas de escribirla. Se normalizan (minúsculas, sin tildes) antes de buscar. */
  aliases: string[]
}

export interface Requirement {
  id: string
  skill: Skill
  importance: Importance
  /** Años de experiencia que pide la oferta para este requisito, si los indica. */
  years?: number
  /** Nivel de idioma que pide la oferta (A1…C2), si lo indica. */
  level?: string
  /** Frase de la oferta donde se detectó. */
  context: string
  manual?: boolean
}

export interface MatchResult {
  requirement: Requirement
  foundInCv: boolean
  /** Frase del CV que lo demuestra. */
  evidence?: string
  /** Años de experiencia calculados del CV (solo para la experiencia general). */
  cvYears?: number
  /** Nivel de idioma que aparece en el CV, si se detecta. */
  cvLevel?: string
  /** Puntuación 0..1 usando solo el CV. */
  cvScore: number
}

export interface QuestionOption {
  label: Msg
  score: number
}

export interface Question {
  /** Igual al id del requisito: una pregunta por requisito como máximo. */
  id: string
  kind: 'skill' | 'years'
  /** Habilidad por la que se pregunta: su nombre se traduce al mostrarla. */
  skill: Skill
  text: Msg
  options: QuestionOption[]
}

/** id de pregunta -> índice de la opción elegida */
export type Answers = Record<string, number>

export interface ScoredItem {
  match: MatchResult
  question?: Question
  answered: boolean
  score: number
  weight: number
}

export interface ScoreSummary {
  percent: number
  cvOnlyPercent: number
  items: ScoredItem[]
  pendingQuestions: number
}
