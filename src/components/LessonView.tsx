import { useCallback, useState } from 'react'
import { ArrowLeft, ArrowRight, CheckCircle2, Lightbulb } from 'lucide-react'
import { Activity } from './Activity.tsx'
import { answerTask, completeLesson } from '../lib/learning.ts'
import type { Progress, Stage } from '../lib/learning.ts'
import type { Lesson } from '../data/types.ts'
import { lessonSequence, tracks } from '../data/curriculum.ts'
import { LessonTitle } from './LessonTitle.tsx'
import { stripTashkeel } from '../lib/arabic.ts'
import { ReadingControls } from './ReadingView.tsx'
import { ArabicText } from './GrammarText.tsx'

export function LessonView({ lesson, stage, state, update, remember }: {
  lesson: Lesson; stage: Stage; state: Progress
  update: (fn: (previous: Progress) => Progress) => void
  remember: (id: string, stage: Stage) => void
}) {
  const run = state.runs[lesson.id] ?? { solved: [], wrong: [] }
  const [practiceStep, setPracticeStep] = useState(() => Math.max(0, [0, 1, 2].findIndex(index => !run.solved.includes(index))))
  const [readingStep, setReadingStep] = useState(() => run.solved.includes(3) ? 1 : 0)
  const sequence = lessonSequence(state.learningMode, lesson.track)
  const index = sequence.findIndex(item => item.id === lesson.id)
  const next = sequence[index + 1] ?? (state.learningMode === 'separate'
    ? tracks.find(track => track.id !== lesson.track)!.lessons.find(item => !state.completed.includes(item.id))
    : undefined)
  const allSolved = lesson.tasks.every((_, taskIndex) => run.solved.includes(taskIndex))
  const practiceSolved = [0, 1, 2].every(taskIndex => run.solved.includes(taskIndex))
  const stageLink = useCallback((target: Stage) => `#lesson/${lesson.id}/${target}`, [lesson.id])
  const answer = useCallback((taskIndex: number, correct: boolean) => update(previous => answerTask(previous, lesson, taskIndex, correct)), [lesson, update])
  const finish = useCallback(() => {
    update(previous => {
      const completed = completeLesson(previous, lesson)
      return next ? { ...completed, current: next.id, stage: 'learn' } : completed
    })
    location.hash = next ? `lesson/${next.id}/learn` : 'read'
  }, [lesson, next, update])

  return <div className="lesson-view mx-auto max-w-[820px]">
    <a className="text-button mb-6" href={state.learningMode === 'separate' ? `#learn/${lesson.track}` : '#learn'}><ArrowLeft size={16} /> {state.learningMode === 'separate' ? `${lesson.track === 'nahwu' ? 'Nahwu' : 'Sarf'} track` : 'Learning path'}</a>
    <p className="eyebrow">Lesson {index + 1} of {sequence.length}</p>
    <div className="lesson-title"><h1><LessonTitle lesson={lesson} /></h1></div>
    <nav className="stage-nav" aria-label="Lesson steps">
      {(['learn', 'practice', 'reading'] as const).map((target, step) => <a key={target} aria-current={stage === target ? 'step' : undefined}
        href={stageLink(target)} onClick={() => remember(lesson.id, target)}><span>{step + 1}</span>{target === 'reading' ? 'Read & check' : target === 'learn' ? 'Learn' : 'Practice'}</a>)}
    </nav>
    {stage === 'learn' && <>
      <article className="paper lesson-explanation" aria-label="Explanation and examples">
        {lesson.examples.map(example => <section className="lesson-concept" key={example.ar}>
            <p className="prose-copy"><ArabicText text={example.explanation} /></p>
            <div className="concept-example">
              <p className="arabic" dir="rtl" lang="ar">{example.ar}</p>
              <p className="mt-2 font-medium">{example.en}</p>
              <p className="muted mt-2 text-sm leading-relaxed"><ArabicText text={example.note} /></p>
            </div>
          </section>)}
      </article>
      <div className="lesson-next"><a className="primary" href={stageLink('practice')} onClick={() => remember(lesson.id, 'practice')}>Try the activities <ArrowRight size={17} /></a></div>
      <details className="lesson-notes mt-4"><summary><Lightbulb size={17} /> Lesson note</summary><div className="prose-copy"><p><ArabicText text={lesson.caution} /></p><a href="#guide" className="text-link inline-block mt-4">Grammar glossary</a></div></details>
    </>}
    {stage === 'practice' && <>
      <Activity key={practiceStep} task={lesson.tasks[practiceStep]} number={practiceStep + 1} solved={run.solved.includes(practiceStep)} onAnswer={correct => answer(practiceStep, correct)} />
      <div className="focused-navigation"><button className="text-button" disabled={practiceStep === 0} onClick={() => setPracticeStep(value => value - 1)}><ArrowLeft size={16} /> Back</button>
        {practiceStep < 2 ? <button className="primary" aria-label="Next activity" disabled={!run.solved.includes(practiceStep)} onClick={() => setPracticeStep(value => value + 1)}>Next <ArrowRight size={16} /></button>
          : practiceSolved ? <a className="primary" href={stageLink('reading')} onClick={() => remember(lesson.id, 'reading')}>Read & check <ArrowRight size={16} /></a>
            : <button className="primary" onClick={() => setPracticeStep([0, 1, 2].find(index => !run.solved.includes(index))!)}>Finish earlier activities</button>}</div>
      <a className="text-button text-sm" href={stageLink('learn')} onClick={() => remember(lesson.id, 'learn')}>Revisit explanation</a>
    </>}
    {stage === 'reading' && <>
      <ReadingControls state={state} update={update} />
      <article className="paper p-5 sm:p-6 mt-4">
        <p className="arabic passage" dir="rtl" lang="ar">{state.tashkeel ? lesson.reading.ar : stripTashkeel(lesson.reading.ar)}</p>
        <details className="translation"><summary>Show meaning</summary><p>{lesson.reading.en}</p></details>
      </article>
      <div className="mt-5"><Activity key={readingStep} task={lesson.tasks[readingStep + 3]} number={readingStep + 4} solved={run.solved.includes(readingStep + 3)} onAnswer={correct => answer(readingStep + 3, correct)} /></div>
      <div className="focused-navigation"><button className="text-button" disabled={readingStep === 0} onClick={() => setReadingStep(0)}><ArrowLeft size={16} /> Back</button>
        {readingStep === 0 && <button className="primary" aria-label="Next reading check" disabled={!run.solved.includes(3)} onClick={() => setReadingStep(1)}>Next <ArrowRight size={16} /></button>}</div>
      <div className="completion-summary mt-5">
          {!allSolved && <p className="muted text-center text-sm">Finish the remaining checks to continue.</p>}
          <div className="completion-actions"><button className="primary" disabled={!allSolved} onClick={finish}>Complete lesson <CheckCircle2 size={17} /></button></div>
      </div>
    </>}
  </div>
}
