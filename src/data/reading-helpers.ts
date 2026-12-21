import quran from './quran-text.json' with { type: 'json' }
import simple from './quran-simple.json' with { type: 'json' }
import type { Analysis, Reading } from './types.ts'
import { stripTashkeel } from '../lib/arabic.ts'
import { irabArabic } from './irab-arabic.ts'

export const a = (gloss: string, grammar: string, morphology: string, root: string | null, lemma: string): Analysis => {
  const grammarArabic = irabArabic[grammar]
  if (typeof grammarArabic !== 'string' || !grammarArabic.trim()) throw new Error(`Missing authored Arabic analysis for: ${grammar}`)
  return { gloss, grammar, grammarArabic, morphology, root, lemma }
}
export const check = (prompt: string, options: string[], answer: number, why: string): Reading['check'] =>
  ({ kind: 'choice', prompt, options, answer, why })
export const q = (reference: keyof typeof quran, title: string, meaning: string, focus: string, words: Analysis[], question: Reading['check'], note = ''): Reading =>
  ({ id: `q${reference.replace(':', '-')}`, title, kind: 'Quran', reference: `Quran ${reference}`, source: `https://quran.com/${reference}`, text: quran[reference], plain: simple[reference], meaning, focus, words, check: question, level: ['1:1', '1:2', '1:3', '1:4', '112:2'].includes(reference) ? 'Developing' : 'Consolidating', note })
export const h = (id: string, title: string, reference: string, source: string, text: string, meaning: string, focus: string, words: Analysis[], question: Reading['check']): Reading =>
  ({ id, title, kind: 'Hadith', reference, source, text, plain: stripTashkeel(text), meaning, focus, words, check: question, level: 'Consolidating', note: '' })
export const divine = (grammar: string) => a('Allah', grammar, 'Proper divine name. Its derivation is discussed by grammarians; no root or productive pattern is assigned here.', null, 'اللَّه')
