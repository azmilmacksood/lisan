import { test } from 'node:test'
import assert from 'node:assert/strict'
import { lessons, tracks } from '../src/data/curriculum.ts'
import { nahwu } from '../src/data/nahwu.ts'
import { sarf } from '../src/data/sarf.ts'
import { readings } from '../src/data/readings.ts'
import { collections } from '../src/data/collections.ts'
import { curriculumMap, prerequisitePairs } from '../src/data/alignment.ts'
import { answerTask, completeLesson, freshProgress, isCorrect, nextLesson, normalizeArabic, parseProgress } from '../src/lib/learning.ts'
import { addStudent, freshClassroom, parseClassroom, updateActive } from '../src/lib/students.ts'
import { readingWords } from '../src/lib/arabic.ts'
import { a } from '../src/data/reading-helpers.ts'
import quran from '../src/data/quran-text.json' with { type: 'json' }
import simple from '../src/data/quran-simple.json' with { type: 'json' }

test('all word analyses include authored Arabic iʿrāb without replacing the English explanation', () => {
  const analyses = readings.flatMap(reading => reading.words)
  assert.equal(analyses.length, 1792)
  for (const analysis of analyses) {
    assert.match(analysis.grammarArabic, /[\u0600-\u06ff]/u, analysis.grammar)
    assert.doesNotMatch(analysis.grammarArabic, /[a-z]/iu, analysis.grammar)
    assert.ok(analysis.grammar.trim())
  }
  const example = readings.find(reading => reading.id === 'c01')!.words[1]
  for (const phrase of ['فعل ماض', 'واو الجماعة فاعل', 'في محل رفع خبر لكن']) {
    assert.ok(normalizeArabic(example.grammarArabic).includes(normalizeArabic(phrase)), phrase)
  }
  assert.throws(() => a('test', 'Unknown authored analysis for coverage test', 'test', null, 'test'), /Missing authored Arabic analysis/)
})

test('every incremental lesson has distinct instruction, examples and a two-check final reading', () => {
  assert.equal(lessons.length, 56)
  assert.deepEqual(['nahwu', 'sarf'].map(topic => lessons.filter(lesson => lesson.track === topic).length), [31, 25])
  assert.deepEqual(lessons.map(lesson => lesson.id).sort(), [...nahwu, ...sarf].map(lesson => lesson.id).sort())
  assert.equal(new Set(lessons.map(lesson => lesson.id)).size, lessons.length)
  assert.equal(new Set(lessons.map(lesson => lesson.examples.map(example => example.explanation).join())).size, lessons.length)
  assert.equal(new Set(lessons.map(lesson => lesson.reading.ar)).size, lessons.length)
  for (const lesson of lessons) {
    assert.ok(lesson.title.startsWith(lesson.track === 'nahwu' ? 'Nahwu: ' : 'Sarf: '), lesson.id)
    assert.equal(lesson.examples.length, 3, lesson.id)
    for (const example of lesson.examples) assert.ok(example.explanation.trim().length > 30, `${lesson.id}: missing paired explanation`)
    assert.equal(lesson.tasks.length, 5, lesson.id)
    assert.ok(lesson.caution.length > 30, lesson.id)
    for (const task of lesson.tasks) {
      assert.ok(task.why.trim().length > 0, `${lesson.id}: missing feedback`)
      if (task.kind === 'word') assert.ok(task.answer >= 0 && task.answer < task.text.trim().split(/\s+/).length, `${lesson.id}: word answer out of bounds`)
      if (task.kind === 'choice') {
        assert.ok(task.answer >= 0 && task.answer < task.options.length, lesson.id)
        assert.equal(new Set(task.options).size, task.options.length, lesson.id)
        task.options.forEach((_, index) => assert.equal(isCorrect(task, index), index === task.answer, lesson.id))
      }
      if (task.kind === 'build') {
        assert.ok(isCorrect(task, task.words.map((_, index) => index)))
        assert.ok(!isCorrect(task, task.words.map((_, index) => task.words.length - 1 - index)))
      }
    }
    for (const task of lesson.tasks.slice(3)) {
      if (task.kind === 'word') assert.equal(task.text, lesson.reading.ar, `${lesson.id}: final word check must use the displayed reading`)
    }
  }
})

test('published topic alignment covers every lesson and teaching prerequisites precede their dependents', () => {
  const mapped = curriculumMap.flatMap(row => row.lessons)
  assert.deepEqual([...new Set(mapped)].sort(), lessons.map(lesson => lesson.id).sort())
  for (const [before, after] of prerequisitePairs) {
    const first = lessons.findIndex(lesson => lesson.id === before)
    const second = lessons.findIndex(lesson => lesson.id === after)
    assert.ok(first >= 0 && second > first, `${before} must precede ${after}`)
  }
  const units = lessons.map(lesson => Number(lesson.unit[0]))
  assert.deepEqual(units, [...units].sort(), 'The single learning path must not jump backwards between stages')
  assert.deepEqual(lessons.slice(-2).map(lesson => lesson.id), ['s20', 'n20'], 'Both analysis capstones belong at the end')
})

test('one learning path advances across topics and preserves existing saved lesson IDs', () => {
  const progress = { ...freshProgress(), current: 'n04', completed: ['n01', 'n02', 'n03', 'n04'] }
  assert.equal(nextLesson(progress).id, 's01')
  const completed = lessons.slice(0, 8).map(lesson => lesson.id)
  assert.equal(nextLesson({ ...progress, current: 's21', completed }).id, 'n05')
  assert.equal(nextLesson({ ...progress, current: 's20', completed: lessons.map(lesson => lesson.id) }).id, 's20')
  const restored = parseProgress(JSON.stringify({ ...progress, bookmarks: ['h01'], scores: { n04: 80 } }), ['h01'])
  assert.deepEqual(restored.completed, progress.completed)
  assert.deepEqual(restored.bookmarks, ['h01'])
  assert.equal(restored.scores.n04, 80)
  assert.equal(nextLesson(restored).id, 's01')
})

test('learning mode persists per student, preserves progress, and defaults old saves to the single path', () => {
  let classroom = freshClassroom()
  classroom = updateActive(classroom, previous => ({ ...previous, learningMode: 'separate', current: 'n04', completed: ['n01', 'n02', 'n03', 'n04'], bookmarks: ['h01'], scores: { n04: 80 } }))
  assert.equal(nextLesson(classroom.students.self.progress).id, 'n05')
  classroom = addStudent(classroom, 'Second learner', 'second')
  assert.equal(classroom.students.second.progress.learningMode, 'single')
  classroom = parseClassroom(JSON.stringify(classroom), ['h01'])
  const first = classroom.students.self.progress
  assert.equal(first.learningMode, 'separate')
  assert.deepEqual(first.bookmarks, ['h01'])
  assert.equal(first.scores.n04, 80)
  assert.equal(nextLesson({ ...first, learningMode: 'single' }).id, 's01')
  for (const track of tracks) {
    assert.equal(track.lessons.at(-1)?.id, track.id === 'nahwu' ? 'n20' : 's20')
    for (const lesson of track.lessons) assert.equal(lesson.track, track.id)
  }
  const legacy: Record<string, unknown> = { ...first }
  delete legacy.learningMode
  assert.equal(parseProgress(JSON.stringify(legacy), ['h01']).learningMode, 'single')
  assert.throws(() => parseProgress(JSON.stringify({ ...first, learningMode: 'unknown' }), []))
})

test('connected collections cover every reading exactly once, with complete advertised verse sequences', () => {
  assert.equal(readings.length, 100)
  assert.equal(readings.filter(reading => reading.kind === 'Quran').length, 64)
  assert.equal(readings.filter(reading => reading.kind === 'Hadith').length, 24)
  const classical = readings.filter(reading => reading.kind === 'Classical')
  assert.equal(classical.length, 12)
  assert.ok(classical.reduce((total, reading) => total + reading.words.length, 0) >= 800, 'Classical readings must contain substantial prose')
  assert.ok(readings.filter(reading => reading.kind === 'Hadith' && reading.words.length >= 40).length >= 7, 'Retain sustained Hadith reading beyond short quotations')
  const allIds = collections.flatMap(collection => collection.ids)
  assert.equal(new Set(allIds).size, readings.length)
  assert.equal(allIds.length, readings.length)
  for (const collection of collections.filter(collection => collection.kind === 'Quran')) {
    const chapter = collection.id.split('-')[1]
    assert.deepEqual(collection.ids, Array.from({ length: collection.ids.length }, (_, index) => `q${chapter}-${index + 1}`))
  }
})

test('every source word in both tashkeel modes maps to exactly one curated occurrence analysis', () => {
  for (const reading of readings) {
    const count = readingWords(reading.text).length
    assert.equal(reading.words.length, count, `${reading.id}: vowelled word count`)
    assert.equal(readingWords(reading.plain).length, count, `${reading.id}: plain mapping`)
    assert.ok(reading.check.options[reading.check.answer], reading.id)
    assert.ok(reading.source.startsWith('https://'), reading.id)
    for (const analysis of reading.words) {
      assert.ok(analysis.grammar.trim() && analysis.morphology.trim() && analysis.gloss.trim() && analysis.lemma.trim(), reading.id)
      if (analysis.root) assert.ok([3, 4].includes(analysis.root.split(' ').length), `${reading.id}: radical count`)
    }
    if (reading.kind === 'Quran') {
      const key = reading.reference.replace('Quran ', '') as keyof typeof quran
      assert.equal(reading.text, quran[key])
      assert.equal(reading.plain, simple[key])
    }
  }
  assert.ok(readings.some(reading => reading.words.some(word => word.root === 'و س و س')))
  assert.ok(readings.some(reading => reading.words.some(word => word.root === null)))
})

test('vowels optional for typing, but letters and full ordered phrases still matter', () => {
  assert.equal(normalizeArabic('اَلْكِتَابُ'), normalizeArabic('الكتاب'))
  assert.ok(isCorrect({ kind: 'write', prompt: '', answers: ['ق ر أ'], why: '' }, 'قرأ'))
  assert.ok(!isCorrect({ kind: 'write', prompt: '', answers: ['علم'], why: '' }, 'عمل'))
  assert.ok(!isCorrect({ kind: 'write', prompt: '', answers: ['علم'], why: '' }, ' '))
  assert.ok(!isCorrect({ kind: 'build', prompt: '', words: ['أ', 'ب'], why: '' }, [0]))
  assert.ok(!isCorrect({ kind: 'build', prompt: '', words: ['أ', 'ب'], why: '' }, [0, 0]))
})

test('completion requires all practice and reading checks; retries preserve honest first-try score', () => {
  const lesson = lessons[0]
  let state = freshProgress()
  assert.throws(() => completeLesson(state, lesson))
  state = answerTask(state, lesson, 0, false)
  state = answerTask(state, lesson, 0, false)
  for (let index = 0; index < 3; index++) state = answerTask(state, lesson, index, true)
  assert.throws(() => completeLesson(state, lesson), 'Practice alone must not count as complete')
  for (let index = 3; index < 5; index++) state = answerTask(state, lesson, index, true)
  state = completeLesson(state, lesson)
  assert.equal(state.scores.n01, 80)
  assert.deepEqual(state.review, ['n01'])
  const completedState = answerTask(state, lesson, 0, false)
  assert.equal(completedState, state, 'Repeated events on a solved task must not change its score')
  state = { ...state, runs: { n01: { solved: [], wrong: [] } } }
  for (let index = 0; index < 5; index++) state = answerTask(state, lesson, index, true)
  state = completeLesson(state, lesson)
  assert.equal(state.scores.n01, 100)
  assert.deepEqual(state.review, [])
  assert.deepEqual(state.completed, ['n01'])
})

test('student switching, adding, persistence and resets isolate all progress', () => {
  let classroom = freshClassroom()
  classroom = updateActive(classroom, previous => ({ ...previous, completed: ['n01'], scores: { n01: 80 }, review: ['n01'], read: ['q1-1'], bookmarks: ['h01'], tashkeel: false }))
  classroom = addStudent(classroom, '  Learner   Two  ', 'student-2')
  assert.equal(classroom.students['student-2'].name, 'Learner Two')
  assert.deepEqual(classroom.students['student-2'].progress.completed, [])
  classroom = updateActive(classroom, previous => ({ ...previous, current: 's02', read: ['h02'] }))
  assert.equal(classroom.students.self.progress.current, 'n01')
  assert.deepEqual(classroom.students.self.progress.read, ['q1-1'])
  assert.equal(classroom.students.self.progress.tashkeel, false)
  classroom = parseClassroom(JSON.stringify(classroom), readings.map(reading => reading.id))
  assert.equal(classroom.active, 'student-2')
  classroom = updateActive(classroom, freshProgress)
  assert.deepEqual(classroom.students['student-2'].progress.read, [])
  assert.deepEqual(classroom.students.self.progress.read, ['q1-1'])
  assert.throws(() => addStudent(classroom, 'learner two', 'duplicate'))
  assert.throws(() => addStudent(classroom, ' ', 'empty'))
  assert.throws(() => addStudent(classroom, 'A', '__proto__'))
  assert.throws(() => parseClassroom('{"version":1,"active":"lost","students":{}}', []))
})

test('invalid saved structures are rejected; stale IDs are pruned and legacy single-student data is migrated', () => {
  assert.throws(() => parseProgress('not-json', []))
  assert.throws(() => parseProgress('{"version":2}', []))
  assert.throws(() => parseProgress(JSON.stringify({ ...freshProgress(), runs: { n01: { solved: [100], wrong: [] } } }), []))
  const stale = parseProgress(JSON.stringify({ ...freshProgress(), completed: ['n01', 'removed', 'n01'], bookmarks: ['removed'] }), ['h01'])
  assert.deepEqual(stale.completed, ['n01'])
  assert.deepEqual(stale.bookmarks, [])
  const migrated = parseClassroom(JSON.stringify({ ...freshProgress(), current: 's12' }), [])
  assert.equal(migrated.students.self.progress.current, 's12')
})
