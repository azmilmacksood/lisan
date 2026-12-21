import { readFile, writeFile } from 'node:fs/promises'

// Keep source strings verbatim. Tokenization happens only in the reader.
const selected = new Set([
  ...Array.from({ length: 7 }, (_, i) => `1:${i + 1}`),
  ...Array.from({ length: 8 }, (_, i) => `94:${i + 1}`),
  ...Array.from({ length: 4 }, (_, i) => `112:${i + 1}`),
  ...Array.from({ length: 3 }, (_, i) => `108:${i + 1}`),
  ...Array.from({ length: 5 }, (_, i) => `96:${i + 1}`),
  ...Array.from({ length: 3 }, (_, i) => `103:${i + 1}`),
  ...Array.from({ length: 5 }, (_, i) => `113:${i + 1}`),
  ...Array.from({ length: 6 }, (_, i) => `114:${i + 1}`),
  ...Array.from({ length: 3 }, (_, i) => `110:${i + 1}`),
  ...Array.from({ length: 5 }, (_, i) => `97:${i + 1}`),
  ...Array.from({ length: 7 }, (_, i) => `107:${i + 1}`),
  ...Array.from({ length: 8 }, (_, i) => `102:${i + 1}`),
])
const verses = {}
const simple = {}
for (const chapter of [1, 94, 112, 108, 96, 103, 113, 114, 110, 97, 107, 102]) {
  const response = await fetch(`https://api.quran.com/api/v4/quran/verses/uthmani?chapter_number=${chapter}`, { signal: AbortSignal.timeout(30000) })
  if (!response.ok) throw new Error(`Quran source returned ${response.status} for chapter ${chapter}`)
  const body = await response.json()
  for (const verse of body.verses) if (selected.has(verse.verse_key)) verses[verse.verse_key] = verse.text_uthmani
  const plainResponse = await fetch(`https://api.quran.com/api/v4/verses/by_chapter/${chapter}?fields=text_imlaei_simple&per_page=50`, { signal: AbortSignal.timeout(30000) })
  if (!plainResponse.ok) throw new Error(`Quran simple source returned ${plainResponse.status}`)
  const plainBody = await plainResponse.json()
  for (const verse of plainBody.verses) if (selected.has(verse.verse_key)) simple[verse.verse_key] = verse.text_imlaei_simple
}
if (Object.keys(verses).length !== selected.size || Object.keys(simple).length !== selected.size) throw new Error('Source response omitted selected verses')
const path = new URL('../src/data/quran-text.json', import.meta.url)
const simplePath = new URL('../src/data/quran-simple.json', import.meta.url)
if (process.argv.includes('--check')) {
  const stored = JSON.parse(await readFile(path, 'utf8'))
  const storedSimple = JSON.parse(await readFile(simplePath, 'utf8'))
  for (const key of selected) if (stored[key] !== verses[key]) throw new Error(`Verbatim source mismatch at ${key}`)
  for (const key of selected) if (storedSimple[key] !== simple[key]) throw new Error(`Simple source mismatch at ${key}`)
  console.log(`Verified ${selected.size} complete verses in both source-supplied orthographies byte-for-byte against Quran.com API v4.`)
} else {
  await writeFile(path, `${JSON.stringify(verses, null, 2)}\n`)
  await writeFile(simplePath, `${JSON.stringify(simple, null, 2)}\n`)
  console.log(`Saved ${selected.size} complete source verses without changing the strings.`)
}
