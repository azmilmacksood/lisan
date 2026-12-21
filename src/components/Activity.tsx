import { useState } from 'react'
import { RotateCcw } from 'lucide-react'
import { isCorrect } from '../lib/learning.ts'
import type { Response } from '../lib/learning.ts'
import type { Task } from '../data/types.ts'
import { GrammarText } from './GrammarText.tsx'

export function Activity({ task, number, solved, onAnswer }: {
  task: Task; number: number; solved: boolean; onAnswer: (correct: boolean) => void
}) {
  const [answer, setAnswer] = useState<Response>(task.kind === 'build' ? [] : task.kind === 'write' ? '' : -1)
  const [feedback, setFeedback] = useState<'wrong' | 'correct' | null>(null)
  const [assisted, setAssisted] = useState(false)
  const words = task.kind === 'word' ? task.text.trim().split(/\s+/) : []
  const built = Array.isArray(answer) ? answer : []
  const ready = task.kind === 'build' ? built.length === task.words.length : task.kind === 'write' ? typeof answer === 'string' && answer.trim().length > 0 : typeof answer === 'number' && answer >= 0
  const choose = (value: Response) => { setAnswer(value); setFeedback(null) }
  const submit = () => {
    const correct = isCorrect(task, answer)
    setFeedback(correct ? 'correct' : 'wrong')
    onAnswer(correct)
  }
  return <section className={`activity ${solved ? 'activity-solved' : ''}`} aria-label={`Activity ${number}`}>
    <h3 className="text-lg font-semibold" id={`task-${number}`}><GrammarText text={task.prompt} /></h3>
    {!solved && <>
      {task.kind === 'choice' && <fieldset className="mt-4 grid gap-2" aria-labelledby={`task-${number}`}>
        <legend className="sr-only">Answer choices</legend>
        {task.options.map((option, index) => <label key={option} className={`answer ${answer === index ? 'answer-selected' : ''}`}>
          <input type="radio" name={`task-${number}`} checked={answer === index} onChange={() => choose(index)} />
          <span dir="auto" className={/[\u0600-\u06ff]/.test(option) && !/[a-z]/i.test(option) ? 'arabic arabic-option' : ''}><GrammarText text={option} /></span>
        </label>)}
      </fieldset>}
      {task.kind === 'word' && <div className="word-choices" dir="rtl" lang="ar" role="group" aria-labelledby={`task-${number}`}>
        {words.map((text, index) => <button key={index} className={`arabic word-choice ${answer === index ? 'word-selected' : ''}`}
          aria-pressed={answer === index} onClick={() => choose(index)}>{text}</button>)}
      </div>}
      {task.kind === 'write' && <div className="mt-4">
        <label className="sr-only" htmlFor={`answer-${number}`}>Your Arabic answer</label>
        <input id={`answer-${number}`} className="text-input arabic text-2xl" dir="rtl" lang="ar" autoComplete="off"
          value={typeof answer === 'string' ? answer : ''} onChange={event => choose(event.target.value)} />
        <p className="mt-2 text-sm muted">Vowels optional.</p>
        <button className="text-button mt-2" onClick={() => { setAssisted(true); onAnswer(false) }}>Use letter bank</button>
        {assisted && <div className="mt-2 flex flex-wrap gap-2" dir="rtl" lang="ar">
          {[...new Set(task.answers[0].normalize('NFKC').replace(/[\u064b-\u065f\u0670\s]/g, '').split(''))].sort().map(letter =>
            <button key={letter} className="secondary arabic text-2xl" onClick={() => choose(`${typeof answer === 'string' ? answer : ''}${letter}`)}>{letter}</button>)}
          <button className="secondary" onClick={() => choose('')}>Clear</button>
          <span className="text-sm muted self-center" dir="ltr">Assisted attempt</span>
        </div>}
      </div>}
      {task.kind === 'build' && <div className="mt-4">
        <div className="build-target arabic" dir="rtl" lang="ar" aria-label="Your phrase" aria-live="polite">
          {built.length ? built.map(index => task.words[index]).join(' ') : <span className="text-base muted" lang="en" dir="ltr">Tap words below in reading order</span>}
        </div>
        <div className="word-choices" dir="rtl" lang="ar">
          {task.words.map((_, index) => task.words.length - 1 - index).map(index => <button key={index}
            className="arabic word-choice" disabled={built.includes(index)} onClick={() => choose([...built, index])}>{task.words[index]}</button>)}
        </div>
        <button className="text-button" onClick={() => choose([])}><RotateCcw size={15} /> Clear phrase</button>
      </div>}
      <button className="primary mt-4" disabled={!ready} onClick={submit}>Check answer</button>
    </>}
    <div aria-live="polite" aria-atomic="true">
      {(feedback || solved) && <div className={`feedback ${feedback === 'wrong' && !solved ? 'feedback-retry' : ''}`}>
        <strong>{solved ? 'Understood.' : 'Not quite. Try again.'}</strong>
        <p className="mt-1"><GrammarText text={task.why} /></p>
      </div>}
    </div>
  </section>
}
