import type { Lesson } from '../data/types.ts'

export function LessonTitle({ lesson }: { lesson: Lesson }) {
  return <>{lesson.title} <bdi className="arabic topic-arabic" lang="ar" dir="rtl">({lesson.arabic})</bdi></>
}
