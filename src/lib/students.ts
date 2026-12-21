import { freshProgress, parseProgress } from './learning.ts'
import type { Progress } from './learning.ts'

export interface Student { name: string; progress: Progress }
export interface Classroom { version: 1; active: string; students: Record<string, Student> }
export const freshClassroom = (): Classroom => ({ version: 1, active: 'self', students: { self: { name: 'My learning', progress: freshProgress() } } })

export function parseClassroom(raw: string | null, readingIds: string[]): Classroom {
  if (!raw) return freshClassroom()
  const value: unknown = JSON.parse(raw)
  if (typeof value !== 'object' || value === null || !('version' in value) || value.version !== 1) throw new Error('Unsupported classroom data')
  if (!('students' in value)) {
    const initial = freshClassroom()
    initial.students.self.progress = parseProgress(raw, readingIds)
    return initial
  }
  if (typeof value.students !== 'object' || value.students === null || Array.isArray(value.students)
    || !('active' in value) || typeof value.active !== 'string') throw new Error('Invalid classroom fields')
  const students: Record<string, Student> = {}
  for (const [id, student] of Object.entries(value.students)) {
    if (!/^[a-zA-Z0-9-]+$/.test(id) || ['__proto__', 'constructor', 'prototype'].includes(id)
      || typeof student !== 'object' || student === null || !('name' in student) || typeof student.name !== 'string'
      || !student.name.trim() || student.name.length > 50 || !('progress' in student)) throw new Error('Invalid student data')
    students[id] = { name: student.name, progress: parseProgress(JSON.stringify(student.progress), readingIds) }
  }
  if (!Object.hasOwn(students, value.active)) throw new Error('Active student was not found')
  return { version: 1, active: value.active, students }
}

export function addStudent(classroom: Classroom, name: string, id: string): Classroom {
  const cleaned = name.trim().replace(/\s+/g, ' ')
  if (!cleaned || cleaned.length > 50) throw new Error('Use a name or nickname between 1 and 50 characters.')
  if (Object.values(classroom.students).some(student => student.name.toLocaleLowerCase() === cleaned.toLocaleLowerCase())) throw new Error('That student name already exists. Select it above or use a distinct nickname.')
  if (!/^[a-zA-Z0-9-]+$/.test(id) || Object.hasOwn(classroom.students, id) || ['__proto__', 'constructor', 'prototype'].includes(id)) throw new Error('Could not create a unique student profile.')
  return { ...classroom, active: id, students: { ...classroom.students, [id]: { name: cleaned, progress: freshProgress() } } }
}

export function updateActive(classroom: Classroom, update: (progress: Progress) => Progress): Classroom {
  const active = classroom.students[classroom.active]
  return { ...classroom, students: { ...classroom.students, [classroom.active]: { ...active, progress: update(active.progress) } } }
}
