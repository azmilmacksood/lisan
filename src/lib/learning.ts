import { lessons, lessonSequence } from '../data/curriculum.ts'
import type { LearningMode, Lesson, Task } from '../data/types.ts'

export const storageKey = 'lisan-al-qari:v1'
export type Stage = 'learn' | 'practice' | 'reading'
export interface Run { solved: number[]; wrong: number[] }
export interface Progress {
  version: 1
  completed: string[]
  scores: Record<string, number>
  runs: Record<string, Run>
  review: string[]
  bookmarks: string[]
  read: string[]
  current: string
  stage: Stage
  theme: 'system' | 'light' | 'dark'
  largeArabic: boolean
  tashkeel: boolean
  learningMode: LearningMode
}

export const freshProgress = (): Progress => ({
  version: 1, completed: [], scores: {}, runs: {}, review: [], bookmarks: [], read: [],
  current: 'n01', stage: 'learn', theme: 'system', largeArabic: false, tashkeel: true, learningMode: 'single',
})

const unique = <T,>(values: T[]) => [...new Set(values)]
const isRecord = (value: unknown): value is Record<string, unknown> => typeof value === 'object' && value !== null && !Array.isArray(value)
const strings = (value: unknown): value is string[] => Array.isArray(value) && value.every(item => typeof item === 'string')
const ids = new Set(lessons.map(lesson => lesson.id))

export function parseProgress(raw: string | null, readingIds: string[]): Progress {
  if (raw === null) return freshProgress()
  const data: unknown = JSON.parse(raw)
  if (!isRecord(data) || data.version !== 1) throw new Error('Unrecognized progress format')
  if (!strings(data.completed) || !strings(data.review) || !strings(data.bookmarks) || !strings(data.read)
    || !isRecord(data.runs) || !isRecord(data.scores) || typeof data.current !== 'string'
    || !['learn', 'practice', 'reading'].includes(String(data.stage))
    || !['system', 'light', 'dark'].includes(String(data.theme)) || typeof data.largeArabic !== 'boolean'
    || data.learningMode !== undefined && data.learningMode !== 'single' && data.learningMode !== 'separate') {
    throw new Error('Progress contains invalid fields')
  }
  const result = freshProgress()
  result.completed = unique(data.completed.filter(id => ids.has(id)))
  result.review = unique(data.review.filter(id => ids.has(id)))
  result.bookmarks = unique(data.bookmarks.filter(id => readingIds.includes(id)))
  result.read = unique(data.read.filter(id => readingIds.includes(id)))
  result.current = ids.has(data.current) ? data.current : 'n01'
  result.stage = data.stage as Stage
  result.theme = data.theme as Progress['theme']
  result.largeArabic = data.largeArabic
  result.tashkeel = typeof data.tashkeel === 'boolean' ? data.tashkeel : true
  result.learningMode = data.learningMode === 'separate' ? 'separate' : 'single'
  for (const [id, value] of Object.entries(data.scores)) {
    if (ids.has(id) && typeof value === 'number' && Number.isFinite(value) && value >= 0 && value <= 100) result.scores[id] = value
  }
  for (const [id, run] of Object.entries(data.runs)) {
    if (!ids.has(id)) continue
    const count = lessons.find(lesson => lesson.id === id)!.tasks.length
    if (!isRecord(run) || !Array.isArray(run.solved) || !Array.isArray(run.wrong)
      || ![...run.solved, ...run.wrong].every(index => Number.isInteger(index) && index >= 0 && index < count)) {
      throw new Error(`Invalid activity progress in ${id}`)
    }
    result.runs[id] = { solved: unique(run.solved), wrong: unique(run.wrong) }
  }
  return result
}

export function normalizeArabic(value: string) {
  return value.normalize('NFKC').replace(/[\u0610-\u061a\u064b-\u065f\u0670\u06d6-\u06edـ]/g, '')
    .replace(/[أإآٱ]/g, 'ا').replace(/\s+/g, '').trim()
}

export type Response = number | string | number[]
export function isCorrect(task: Task, answer: Response): boolean {
  switch (task.kind) {
    case 'choice': case 'word': return typeof answer === 'number' && answer === task.answer
    case 'write': return typeof answer === 'string' && answer.trim().length > 0 && task.answers.some(value => normalizeArabic(value) === normalizeArabic(answer))
    case 'build': return Array.isArray(answer) && answer.length === task.words.length && answer.every((value, index) => value === index)
  }
}

export function answerTask(progress: Progress, lesson: Lesson, index: number, correct: boolean): Progress {
  if (index < 0 || index >= lesson.tasks.length || !Number.isInteger(index)) throw new Error('Invalid activity index')
  const run = progress.runs[lesson.id] ?? { solved: [], wrong: [] }
  if (run.solved.includes(index)) return progress
  const updated = correct ? { ...run, solved: unique([...run.solved, index]) } : { ...run, wrong: unique([...run.wrong, index]) }
  return { ...progress, runs: { ...progress.runs, [lesson.id]: updated } }
}

export function completeLesson(progress: Progress, lesson: Lesson): Progress {
  const run = progress.runs[lesson.id]
  if (!run || !lesson.tasks.every((_, index) => run.solved.includes(index))) throw new Error('Complete every practice and reading check first')
  const score = Math.round((lesson.tasks.length - run.wrong.length) / lesson.tasks.length * 100)
  return {
    ...progress,
    completed: unique([...progress.completed, lesson.id]),
    scores: { ...progress.scores, [lesson.id]: score },
    review: run.wrong.length ? unique([...progress.review, lesson.id]) : progress.review.filter(id => id !== lesson.id),
  }
}

export function nextLesson(progress: Progress) {
  const current = lessons.find(lesson => lesson.id === progress.current) ?? lessons[0]
  return lessonSequence(progress.learningMode, current.track).find(lesson => !progress.completed.includes(lesson.id))
    ?? lessons.find(lesson => !progress.completed.includes(lesson.id))
    ?? current
}
