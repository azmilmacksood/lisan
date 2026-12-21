import { Fragment } from 'react'

const caseNames = new Map([
  ['nominative', 'الرَّفْعُ'],
  ['accusative', 'النَّصْبُ'],
  ['genitive', 'الجَرُّ'],
  ['jussive', 'الجَزْمُ'],
])

const verbForms = new Map([
  ['I', 'الثُّلَاثِيُّ الْمُجَرَّدُ · فَعَلَ / فَعِلَ / فَعُلَ'],
  ['II', 'بَابُ التَّفْعِيلِ · فَعَّلَ'],
  ['III', 'بَابُ الْمُفَاعَلَةِ · فَاعَلَ'],
  ['IV', 'بَابُ الْإِفْعَالِ · أَفْعَلَ'],
  ['V', 'بَابُ التَّفَعُّلِ · تَفَعَّلَ'],
  ['VI', 'بَابُ التَّفَاعُلِ · تَفَاعَلَ'],
  ['VII', 'بَابُ الِانْفِعَالِ · اِنْفَعَلَ'],
  ['VIII', 'بَابُ الِافْتِعَالِ · اِفْتَعَلَ'],
  ['IX', 'بَابُ الِافْعِلَالِ · اِفْعَلَّ'],
  ['X', 'بَابُ الِاسْتِفْعَالِ · اِسْتَفْعَلَ'],
])

function arabicRuns(text: string) {
  return text.split(/([\u0600-\u06ff]+(?:[ \t]+[\u0600-\u06ff]+)*)/g).map((part, index) =>
    /[\u0600-\u06ff]/.test(part) ? <bdi key={index} className="arabic grammar-term" lang="ar" dir="rtl">{part}</bdi> : part)
}

export function ArabicText({ text }: { text: string }) {
  return arabicRuns(text)
}

export function GrammarText({ text }: { text: string }) {
  const parts = text.split(/\b(nominative|accusative|genitive|jussive)\b/gi)
  return parts.map((part, index) => {
    const arabic = caseNames.get(part.toLowerCase())
    if (!arabic || /^\s*(?:\(|\[)\s*[\u0600-\u06ff]/.test(parts[index + 1] ?? '')) return <Fragment key={index}>{arabicRuns(part)}</Fragment>
    return <Fragment key={index}>{part} (<bdi className="arabic grammar-term" lang="ar" dir="rtl">{arabic}</bdi>)</Fragment>
  })
}

export function MorphologyText({ text }: { text: string }) {
  const description = text.replace(/\bForm (VIII|VII|III|VI|IV|IX|II|X|V|I)\b/g,
    (label, form: string) => `${label}\n${verbForms.get(form)}\n`)
  return <div className="morphology-description">{description.split('\n').map(line => line.trim()).filter(Boolean).map((line, index) =>
    /^[\u0600-\u06ff\s·/]+$/.test(line)
      ? <p key={index} className="arabic morphology-pattern" lang="ar" dir="rtl">{line}</p>
      : <p key={index}><ArabicText text={line} /></p>)}</div>
}
