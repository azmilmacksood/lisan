import { readings } from './readings.ts'
import type { Reading } from './types.ts'

export interface Collection { id: string; title: string; description: string; focus: string; ids: string[]; kind: Reading['kind'] }
const chapter = (id: number, title: string, description: string, focus: string): Collection => ({
  id: `surah-${id}`, title, description, focus, kind: 'Quran',
  ids: readings.filter(reading => reading.id.startsWith(`q${id}-`))
    .sort((left, right) => Number(left.id.split('-')[1]) - Number(right.id.split('-')[1])).map(reading => reading.id),
})
export const collections: Collection[] = [
  chapter(1, 'Al-Fātiḥa', 'Complete surah · 7 verses', 'Follow noun phrases, fronted objects, and a request for guidance.'),
  chapter(94, 'Ash-Sharḥ', 'Complete surah · 8 verses', 'See negation, pronoun suffixes, inna, and connected commands.'),
  chapter(112, 'Al-Ikhlāṣ', 'Complete surah · 4 verses', 'Read definite predicates and active/passive weak verbs.'),
  chapter(108, 'Al-Kawthar', 'Complete surah · 3 verses', 'Distinguish two objects, final-weak commands, and participles.'),
  chapter(96, 'Al-ʿAlaq · opening', 'Verses 1–5', 'Read a sustained passage about creation and teaching.'),
  chapter(103, 'Al-ʿAṣr', 'Complete surah · 3 verses', 'Trace an oath, its response, an exception, and reciprocal verbs.'),
  chapter(113, 'Al-Falaq', 'Complete surah · 5 verses', 'Practice repeated iḍāfa, participles, and time clauses.'),
  chapter(114, 'An-Nās', 'Complete surah · 6 verses', 'Follow descriptions across verses and discover a quadriliteral family.'),
  chapter(110, 'An-Naṣr', 'Complete surah · 3 verses', 'Hold a long conditional structure through to its response.'),
  chapter(97, 'Al-Qadr', 'Complete surah · 5 verses', 'Read questions, number expressions, and fronted predicates.'),
  chapter(107, 'Al-Māʿūn', 'Complete surah · 7 verses', 'Read every qualification in context, with relative clauses and derived verbs.'),
  chapter(102, 'At-Takāthur', 'Complete surah · 8 verses', 'Stretch into omitted responses, emphasis, and emphatic passive forms.'),
  { id: 'hadith-foundations', title: 'Hadith · clear foundations', description: '8 short, sourced selections', focus: 'Nominal sentences, adjectives, prohibitions, and active/passive contrast.', kind: 'Hadith', ids: ['h01', 'h02', 'h03', 'h04', 'h05', 'h06', 'h07', 'h08'] },
  { id: 'hadith-connected', title: 'Hadith · connected meaning', description: '8 longer or more demanding selections', focus: 'Conditions, relative clauses, subtle vowel changes, and multi-clause meaning.', kind: 'Hadith', ids: ['h15', 'h16', 'h09', 'h10', 'h11', 'h12', 'h13', 'h14'] },
  { id: 'hadith-extended', title: 'Hadith · sustained reading', description: '8 substantial narrations', focus: 'Read connected counsel, conditions, contrasts, and moral descriptions.', kind: 'Hadith', ids: ['hl01', 'hl02', 'hl03', 'hl04', 'hl05', 'hl06', 'hl07', 'hl08'] },
  { id: 'classical-tafsir', title: 'Ibn Kathir · Tafsir', description: '5 passages from Tafsir al-Fatiha', focus: 'Follow definitions, questions, reasons, and connected explanations.', kind: 'Classical', ids: ['c01', 'c02', 'c03', 'c06', 'c07'] },
  { id: 'classical-muqaddimah', title: 'Ibn Khaldun · Al-Muqaddimah', description: '7 passages on learning and language', focus: 'Read extended classical prose about teaching, habits, and language acquisition.', kind: 'Classical', ids: ['c04', 'c05', 'c08', 'c09', 'c10', 'c11', 'c12'] },
]
