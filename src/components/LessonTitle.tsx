import type { Lesson } from '../data/types.ts'

export function LessonTitle({ lesson }: { lesson: Lesson }) {
  return <>{lesson.title} <span className="arabic topic-arabic" lang="ar" dir="rtl">({lesson.arabic})</span></>
}
