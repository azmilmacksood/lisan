export function stripTashkeel(text: string) {
  return text.replace(/[\u0610-\u061a\u064b-\u0652\u0656-\u065f\u0670\u06d6-\u06edـ]/g, '')
}

export function readingSegments(text: string): { text: string; word: number | null }[] {
  let index = 0
  return text.split(/(\s+)/).filter(Boolean).map(segment =>
    /[\u0621-\u064a\u0671]/.test(segment) ? { text: segment, word: index++ } : { text: segment, word: null })
}

export const readingWords = (text: string) => readingSegments(text).filter(segment => segment.word !== null).map(segment => segment.text)
