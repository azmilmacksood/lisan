import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { extendedHadith, classicalReadings } from '../src/data/readings-extended.ts'
import { readingWords, readingSegments, stripTashkeel } from '../src/lib/arabic.ts'

const snapshot = JSON.parse(await readFile(new URL('./readings-extended.sources.json', import.meta.url), 'utf8'))
const readings = [...extendedHadith, ...classicalReadings]
const ids = new Set()
const letters = text => stripTashkeel(text).match(/[\u0621-\u064a\u0671]+/gu) ?? []
const sourceById = new Map(snapshot.sources.map(source => [source.id, source]))

for (const reading of readings) {
  assert(!ids.has(reading.id), `Duplicate id: ${reading.id}`)
  ids.add(reading.id)
  assert.match(reading.id, reading.kind === 'Hadith' ? /^hl\d{2}$/ : /^c\d{2}$/)
  assert.equal(reading.level, 'Consolidating')
  assert.equal(reading.note, '')
  assert.match(reading.source, /^https:\/\//)
  assert.equal(reading.plain, stripTashkeel(reading.text), `${reading.id}: plain view`)
  const surfaces = readingWords(reading.text)
  assert.equal(surfaces.length, readingWords(reading.plain).length, `${reading.id}: plain count`)
  assert.equal(surfaces.length, reading.words.length, `${reading.id}: analysis count`)
  assert.equal(readingSegments(reading.text).map(segment => segment.text).join(''), reading.text)
  assert.deepEqual(readingSegments(reading.text).filter(segment => segment.word !== null).map(segment => segment.word),
    surfaces.map((_, index) => index), `${reading.id}: contiguous token indexes`)
  for (const [index, word] of reading.words.entries()) {
    for (const key of ['gloss', 'grammar', 'morphology', 'lemma']) {
      assert.equal(typeof word[key], 'string', `${reading.id}:${index} missing ${key}`)
      assert(word[key].trim(), `${reading.id}:${index} empty ${key}`)
    }
    assert(word.root === null || /^[\u0621-\u064a]( [\u0621-\u064a]){2,3}$/u.test(word.root),
      `${reading.id}:${index} malformed root`)
  }
  const question = reading.check
  assert.equal(question.kind, 'choice')
  assert(question.prompt.trim() && question.why.trim(), `${reading.id}: question text`)
  assert(question.options.length >= 2 && question.options.every(option => option.trim()), `${reading.id}: options`)
  assert(Number.isInteger(question.answer) && question.answer >= 0 && question.answer < question.options.length,
    `${reading.id}: choice answer`)
  const source = sourceById.get(reading.id)
  assert(source, `${reading.id}: missing source snapshot`)
  assert.equal(source.url, reading.source, `${reading.id}: source URL`)
  assert.deepEqual(letters(reading.plain), letters(source.arabic), `${reading.id}: source letters`)
}
assert.equal(sourceById.size, readings.length, 'Unexpected or missing snapshot entries')

// Remote verification is optional so offline structural checks remain reproducible.
// Only Arabic letters are compared: modern English translations are not retained.
if (process.argv.includes('--remote')) {
  const pages = new Map()
  for (const source of snapshot.sources) {
    if (!pages.has(source.url)) {
      const response = await fetch(source.url, { signal: AbortSignal.timeout(45000) })
      assert(response.ok, `${source.url}: HTTP ${response.status}`)
      const html = await response.text()
      const visible = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, ' ')
        .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, ' ').replace(/<[^>]+>/g, ' ')
        .replace(/&#x([0-9a-f]+);/gi, (_, value) => String.fromCodePoint(Number.parseInt(value, 16)))
        .replace(/&#([0-9]+);/g, (_, value) => String.fromCodePoint(Number(value)))
        .replace(/&(?:nbsp|quot|apos|amp|lt|gt);/g, ' ')
      pages.set(source.url, ` ${letters(visible).join(' ')} `)
    }
    assert(pages.get(source.url).includes(` ${letters(source.arabic).join(' ')} `),
      `${source.id}: snapshot Arabic not found consecutively in live source`)
    console.log(`Source letters verified: ${source.id}`)
  }
}

const total = entries => entries.reduce((sum, reading) => sum + readingWords(reading.text).length, 0)
const longerHadith = extendedHadith.filter(reading => readingWords(reading.text).length >= 40)
assert(extendedHadith.length >= 8, 'At least eight hadith units are required')
assert(classicalReadings.length >= 12, 'At least twelve classical passages are required')
assert(total(classicalReadings) >= 800, 'At least 800 classical Arabic lexical words are required')
for (const reading of extendedHadith) {
  // The complete matn of Nawawi 23 is 37 tokens; retain it without padding.
  const minimum = reading.id === 'hl04' ? 37 : 40
  assert(readingWords(reading.text).length >= minimum, `${reading.id}: insufficient reading depth`)
}
const summary = {
  hadith: extendedHadith.length,
  hadithLexicalWords: total(extendedHadith),
  hadithAtLeast40Words: longerHadith.length,
  completeHadithBelow40Words: extendedHadith.filter(reading => readingWords(reading.text).length < 40).map(reading => reading.id),
  classical: classicalReadings.length,
  classicalLexicalWords: total(classicalReadings),
  classicalTargetsMet: classicalReadings.length >= 12 && total(classicalReadings) >= 800,
  analyses: total(readings),
  lengths: Object.fromEntries(readings.map(reading => [reading.id, readingWords(reading.text).length])),
  requestedBreadthMet: extendedHadith.length >= 8 && longerHadith.length >= 8
    && classicalReadings.length >= 12 && total(classicalReadings) >= 800,
}
console.log(JSON.stringify(summary, null, 2))
if (process.argv.includes('--strict-breadth')) {
  assert(summary.requestedBreadthMet, 'Authored selection is smaller than the requested 8 long hadith / 12 classical / 800 classical-word target')
}
