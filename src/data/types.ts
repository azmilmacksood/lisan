export type Track = 'nahwu' | 'sarf'
export type LearningMode = 'single' | 'separate'
export type Task =
  | { kind: 'choice'; prompt: string; options: string[]; answer: number; why: string }
  | { kind: 'word'; prompt: string; text: string; answer: number; why: string }
  | { kind: 'write'; prompt: string; answers: string[]; why: string }
  | { kind: 'build'; prompt: string; words: string[]; why: string }

export interface Lesson {
  id: string
  track: Track
  unit: string
  title: string
  arabic: string
  goal: string
  examples: { explanation: string; ar: string; en: string; note: string }[]
  caution: string
  reading: { ar: string; en: string }
  tasks: Task[]
}

export interface Analysis {
  gloss: string
  grammar: string
  grammarArabic: string
  morphology: string
  root: string | null
  lemma: string
}

export interface Reading {
  id: string
  title: string
  kind: 'Quran' | 'Hadith' | 'Classical'
  reference: string
  source: string
  text: string
  plain: string
  meaning: string
  focus: string
  level: 'Developing' | 'Consolidating'
  note: string
  words: Analysis[]
  check: Extract<Task, { kind: 'choice' }>
}

export const choice = (prompt: string, options: string[], answer: number, why: string): Task =>
  ({ kind: 'choice', prompt, options, answer, why })
export const word = (prompt: string, text: string, answer: number, why: string): Task =>
  ({ kind: 'word', prompt, text, answer, why })
export const write = (prompt: string, answers: string[], why: string): Task =>
  ({ kind: 'write', prompt, answers, why })
export const build = (prompt: string, words: string[], why: string): Task =>
  ({ kind: 'build', prompt, words, why })
