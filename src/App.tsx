import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { ArrowRight, BookOpen, Check, ChevronRight, GraduationCap, Home, Library, RotateCcw, Search, Settings, Sprout } from 'lucide-react'
import { lessons, lessonSequence, tracks } from './data/curriculum.ts'
import { readings } from './data/readings.ts'
import { collections } from './data/collections.ts'
import { glossary } from './data/glossary.ts'
import { useLearning } from './hooks/useLearning.ts'
import { nextLesson } from './lib/learning.ts'
import type { Progress, Stage } from './lib/learning.ts'
import { stripTashkeel } from './lib/arabic.ts'
import { LessonView } from './components/LessonView.tsx'
import { LessonTitle } from './components/LessonTitle.tsx'
import { ReadingControls, ReadingView } from './components/ReadingView.tsx'
import type { Reading } from './data/types.ts'

const subscribeRoute = (notify: () => void) => {
  window.addEventListener('hashchange', notify)
  return () => window.removeEventListener('hashchange', notify)
}
const routeSnapshot = () => location.hash.slice(1) || 'home'
type Update = (fn: (previous: Progress) => Progress) => void
type Learning = ReturnType<typeof useLearning>

function SearchBox({ value, onChange, label }: { value: string; onChange: (value: string) => void; label: string }) {
  return <label className="search-box"><Search size={18} /><span className="sr-only">{label}</span>
    <input type="search" placeholder={label} value={value} onChange={event => onChange(event.target.value)} />
    {value && <button className="text-button text-sm" onClick={() => onChange('')}>Clear</button>}
  </label>
}

function HomePage({ state, remember }: { state: Progress; remember: (id: string, stage: Stage) => void }) {
  const started = (id: string) => !state.completed.includes(id) && Boolean(state.runs[id]?.solved.length || state.runs[id]?.wrong.length)
  const activeLesson = lessons.find(lesson => lesson.id === state.current && started(lesson.id)) ?? lessons.find(lesson => started(lesson.id))
  const completed = state.completed.length
  const hasStarted = completed > 0 || Boolean(activeLesson)
  const resume = activeLesson ?? nextLesson(hasStarted ? state : { ...state, current: 'n01' })
  const sequence = lessonSequence(state.learningMode, resume.track)
  const position = sequence.findIndex(lesson => lesson.id === resume.id) + 1
  const stage = activeLesson?.id === state.current ? state.stage : activeLesson ? 'practice' : 'learn'
  return <>
    <h1>Learn Quranic Arabic</h1>
    <section className="paper start-card mt-6" aria-labelledby="next-lesson-heading">
      <p className="eyebrow">{completed === lessons.length ? 'Revisit' : activeLesson ? 'Continue' : 'Next lesson'} · {position} of {sequence.length}</p>
      <h2 id="next-lesson-heading" className="mt-3"><LessonTitle lesson={resume} /></h2>
      <a className="primary mt-5" href={`#lesson/${resume.id}/${stage}`} onClick={() => remember(resume.id, stage)}>{completed === lessons.length ? 'Revisit lesson' : activeLesson ? 'Continue lesson' : 'Start lesson'}<ArrowRight size={18} /></a>
      <div className="course-progress mt-6"><p className="muted text-sm">{completed} / {lessons.length} lessons completed</p><div className="progress-track" role="progressbar" aria-label="Course progress" aria-valuenow={completed} aria-valuemin={0} aria-valuemax={lessons.length}><span style={{ width: `${completed / lessons.length * 100}%` }} /></div></div>
    </section>
    {state.learningMode === 'single' ? <a className="paper p-5 mt-6 flex items-center gap-4" href="#learn"><BookOpen size={24} className="shrink-0 text-[var(--accent)]" /><div className="grow"><h2>Learning path</h2><p className="muted text-sm mt-1">{lessons.length} lessons</p></div><ChevronRight size={20} /></a>
      : <div className="track-grid mt-6">{tracks.map(track => <a className="track-card" href={`#learn/${track.id}`} key={track.id}><h2>{track.title} <span className="arabic topic-arabic" lang="ar" dir="rtl">({track.arabic})</span></h2><p className="muted text-sm mt-2">{track.lessons.filter(lesson => state.completed.includes(lesson.id)).length} / {track.lessons.length} completed</p></a>)}</div>}
    <a className="paper p-5 mt-4 flex items-center gap-4" href="#read"><Library size={24} className="shrink-0 text-[var(--accent)]" /><div className="grow"><h2>Reading library</h2><p className="muted text-sm mt-1">Quran · Hadith · Classical Arabic</p></div><ChevronRight size={20} /></a>
  </>
}

function LearnPage({ trackId, state, remember }: { trackId: string; state: Progress; remember: (id: string, stage: Stage) => void }) {
  const [query, setQuery] = useState('')
  const topic = trackId === 'sarf' ? 'sarf' : 'nahwu'
  const sequence = lessonSequence(state.learningMode, topic)
  const normalized = stripTashkeel(query).toLocaleLowerCase().trim()
  const filtered = sequence.filter(lesson => stripTashkeel(`${lesson.title} ${lesson.arabic} ${lesson.goal} ${lesson.unit}`).toLocaleLowerCase().includes(normalized))
  const units = [...new Set(filtered.map(lesson => lesson.unit))]
  return <>
    <h1>{state.learningMode === 'single' ? 'Learning path' : 'Learning tracks'}</h1>
    {state.learningMode === 'separate' && <nav className="path-tabs" aria-label="Learning track">{tracks.map(track => <a key={track.id} href={`#learn/${track.id}`} aria-current={topic === track.id ? 'page' : undefined}>{track.title} <span className="arabic topic-arabic" lang="ar" dir="rtl">({track.arabic})</span></a>)}</nav>}
    <div className="learning-toolbar flex flex-wrap gap-4 items-center justify-between my-6"><p className="muted">{sequence.filter(lesson => state.completed.includes(lesson.id)).length} / {sequence.length} completed</p>
      <SearchBox value={query} onChange={setQuery} label="Find a topic or Arabic term" /></div>
    {units.map(unit => <section key={unit} className="mb-8"><h2 className="unit-heading">{unit}</h2><div className="lesson-list">
      {filtered.filter(lesson => lesson.unit === unit).map(lesson => {
        const complete = state.completed.includes(lesson.id)
        const corrected = state.runs[lesson.id]?.solved.length ?? 0
        return <a key={lesson.id} className="lesson-row" href={`#lesson/${lesson.id}/learn`} onClick={() => remember(lesson.id, 'learn')}>
          <span className={`lesson-number ${complete ? 'done' : ''}`}>{complete ? <Check size={19} /> : String(sequence.findIndex(item => item.id === lesson.id) + 1).padStart(2, '0')}</span>
          <div className="min-w-0 grow"><h3><LessonTitle lesson={lesson} /></h3>{(complete || corrected > 0) && <p className="lesson-meta">{complete ? `Completed · ${state.scores[lesson.id] ?? 100}% first try` : `${corrected} of ${lesson.tasks.length} checks`}</p>}</div>
          <ChevronRight size={18} className="shrink-0 muted" />
        </a>
      })}</div></section>)}
    {!filtered.length && <div className="empty"><Search size={30} /><h2>No matching lessons</h2><button className="secondary mt-4" onClick={() => setQuery('')}>Clear search</button></div>}
  </>
}

function LibraryPage({ state }: { state: Progress }) {
  const [query, setQuery] = useState('')
  const [kind, setKind] = useState<'All' | 'Saved' | Reading['kind']>('All')
  const normalized = stripTashkeel(query).toLocaleLowerCase().trim()
  const filtered = collections.filter(collection => (kind === 'All' || kind === collection.kind || kind === 'Saved' && collection.ids.some(id => state.bookmarks.includes(id)))
    && stripTashkeel(`${collection.title} ${collection.focus} ${collection.ids.map(id => {
      const item = readings.find(reading => reading.id === id)!
      return `${item.title} ${item.reference} ${item.text} ${item.plain}`
    }).join(' ')}`).toLocaleLowerCase().includes(normalized))
  return <>
    <h1>Reading library</h1>
    <div className="library-stats"><span>{readings.length} readings</span><span>{state.read.length} checks passed</span></div>
    <div className="filter-toolbar"><fieldset className="filter-chips"><legend className="sr-only">Reading filter</legend>{(['All', 'Quran', 'Hadith', 'Classical', 'Saved'] as const).map(value => <label key={value} className={kind === value ? 'selected' : ''}><input type="radio" name="library-filter" checked={kind === value} onChange={() => setKind(value)} />{value}</label>)}</fieldset>
      <SearchBox value={query} onChange={setQuery} label="Find a passage or reference" /></div>
    <div className="collection-grid">{filtered.map(collection => {
      const done = collection.ids.filter(id => state.read.includes(id)).length
      const saved = kind === 'Saved' ? collection.ids.find(id => state.bookmarks.includes(id)) : undefined
      return <a className="collection-card" key={collection.id} href={`#read/${collection.id}${saved ? `/${saved}` : ''}`}><div className="flex justify-between gap-3"><span className="eyebrow">{collection.kind}</span><span className="text-sm muted">{done}/{collection.ids.length} checks</span></div>
        <h2 className="mt-3">{collection.title}</h2><p className="text-sm muted mt-2">{collection.description}</p><span className="text-button mt-3">Read <ArrowRight size={16} /></span></a>
    })}</div>
    {!filtered.length && <div className="empty"><Library size={32} /><h2>{kind === 'Saved' ? 'No saved readings' : 'No matching readings'}</h2><button className="secondary mt-4" onClick={() => { setKind('All'); setQuery('') }}>Show all readings</button></div>}
  </>
}

function ReviewPage({ state, update, remember }: { state: Progress; update: Update; remember: (id: string, stage: Stage) => void }) {
  const retry = useCallback((id: string) => {
    update(previous => ({ ...previous, runs: { ...previous.runs, [id]: { solved: [], wrong: [] } } }))
    remember(id, 'practice')
    location.hash = `lesson/${id}/practice`
  }, [remember, update])
  return <>
    <h1>Review</h1>
    <div className="mt-7 grid gap-4">{state.review.map(id => {
      const lesson = lessons.find(item => item.id === id)!
      return <article className="paper p-6 flex flex-wrap items-center justify-between gap-4" key={id}><div><h2><LessonTitle lesson={lesson} /></h2><p className="muted text-sm mt-1">First-try score: {state.scores[id]}%</p></div><button className="primary" onClick={() => retry(id)}><RotateCcw size={17} /> Practise again</button></article>
    })}</div>
    {!state.review.length && <div className="empty"><Sprout size={36} /><h2>Nothing to review yet</h2><a href="#learn" className="primary mt-5">View lessons <ArrowRight size={17} /></a></div>}
  </>
}

function GuidePage() {
  const [query, setQuery] = useState('')
  const filtered = glossary.filter(item => stripTashkeel(item.join(' ')).toLocaleLowerCase().includes(stripTashkeel(query).toLocaleLowerCase()))
  return <div className="mx-auto max-w-[820px]">
    <h1>Grammar glossary</h1>
    <section className="mt-6"><SearchBox value={query} onChange={setQuery} label="Search English or Arabic terms" />
      <dl className="glossary mt-5">{filtered.map(([term, arabic, definition]) => <div key={term}><dt><strong>{term}</strong><span className="arabic" lang="ar" dir="rtl">{arabic}</span></dt><dd>{definition}</dd></div>)}</dl>
      {!filtered.length && <p className="muted mt-4">No matching term. Try a shorter word.</p>}
    </section>
  </div>
}

function SettingsPage({ learning }: { learning: Learning }) {
  const { state, update, reset, canSave, recover } = learning
  const [notice, setNotice] = useState('')
  const [confirmReset, setConfirmReset] = useState(false)
  const [confirmRecover, setConfirmRecover] = useState(false)
  return <div className="mx-auto max-w-[780px]">
    <h1>Settings</h1>
    <section className="paper p-6 sm:p-8 mt-6"><label className="setting-label" htmlFor="learning-mode">Learning path</label>
      <select className="select w-full mt-2" id="learning-mode" value={state.learningMode} onChange={event => {
        const mode = event.target.value
        if (mode === 'single' || mode === 'separate') update(previous => ({ ...previous, learningMode: mode }))
      }}><option value="single">Single path</option><option value="separate">Separate Nahwu and Sarf tracks</option></select>
    </section>
    <section className="paper p-6 sm:p-8 mt-5"><h2 className="mb-5">Reading preferences</h2>
      <span className="setting-label">Vowel marks</span><ReadingControls state={state} update={update} />
      <label className="setting-label mt-5" htmlFor="theme">Appearance</label><select className="select w-full mt-2 mb-5" id="theme" value={state.theme} onChange={event => update(previous => ({ ...previous, theme: event.target.value as Progress['theme'] }))}>
        <option value="system">Match device</option><option value="light">Light</option><option value="dark">Dark</option>
      </select>
      <label className="flex items-center gap-3 min-h-12 cursor-pointer"><input type="checkbox" checked={state.largeArabic} onChange={event => update(previous => ({ ...previous, largeArabic: event.target.checked }))} />Larger Arabic text</label>
    </section>
    <section className="paper p-6 sm:p-8 mt-5"><h2>Reset progress</h2>
      {!confirmReset ? <button className="secondary mt-4" disabled={!canSave} onClick={() => setConfirmReset(true)}>Reset progress</button> : <div className="feedback feedback-retry mt-4"><p>Delete your progress and preferences? This cannot be undone.</p><div className="flex flex-wrap gap-3 mt-4"><button className="danger" onClick={() => { reset(); setConfirmReset(false); setNotice('Progress reset.') }}>Confirm reset</button><button className="secondary" onClick={() => setConfirmReset(false)}>Cancel</button></div></div>}
      {notice && <p role="status" className="status mt-4">{notice}</p>}
      {!canSave && <div className="mt-6"><h3 className="font-semibold">Recover saved data</h3><p className="muted mt-2">Unreadable data is preserved. Starting fresh deletes all saved learning data.</p>
        {!confirmRecover ? <button className="danger mt-4" onClick={() => setConfirmRecover(true)}>Start fresh</button> : <div className="mt-4 flex flex-wrap gap-3"><button className="danger" onClick={recover}>Confirm replacing saved data</button><button className="secondary" onClick={() => setConfirmRecover(false)}>Cancel</button></div>}
      </div>}
    </section>
    <details className="context-note mt-6"><summary>Sources & licences</summary><p>Quran: <a className="text-link" href="https://tanzil.net" target="_blank" rel="noreferrer">Tanzil Project</a>, Copyright (C) 2007–2021, CC BY 3.0. <a className="text-link" href="/TEXT-NOTICE.txt" target="_blank" rel="noreferrer">Text notice</a> · <a className="text-link" href="/fonts/LICENSE.txt" target="_blank" rel="noreferrer">Font licence</a></p></details>
  </div>
}

function Experience({ learning }: { learning: Learning }) {
  const { state, update, storageError } = learning
  const route = useSyncExternalStore(subscribeRoute, routeSnapshot)
  const [page, id, step] = route.split('/')
  const main = useRef<HTMLElement>(null)
  const remember = useCallback((lesson: string, stage: Stage) => update(previous => ({ ...previous, current: lesson, stage })), [update])
  const currentLesson = lessons.find(lesson => lesson.id === id)
  const collection = collections.find(item => item.id === id)
  const stage: Stage = step === 'practice' || step === 'reading' ? step : 'learn'

  useEffect(() => {
    const query = matchMedia('(prefers-color-scheme: dark)')
    const apply = () => {
      document.documentElement.classList.toggle('dark', state.theme === 'dark' || state.theme === 'system' && query.matches)
      document.documentElement.classList.toggle('large-arabic', state.largeArabic)
    }
    apply()
    query.addEventListener('change', apply)
    return () => query.removeEventListener('change', apply)
  }, [state.theme, state.largeArabic])
  useEffect(() => {
    window.scrollTo(0, 0)
    main.current?.focus({ preventScroll: true })
  }, [route])

  const active = page === 'lesson' ? 'learn' : page
  return <div className="app-shell">
    <a className="skip-link" href="#main-content" onClick={event => { event.preventDefault(); main.current?.focus() }}>Skip to learning</a>
    <header className="app-header"><a className="brand" href="#home"><img src="/icon-192.png" alt="Lisan in Arabic" width="40" height="40" /><span>Lisan <span className="brand-suffix">Al-Qari</span></span></a>
      <a href="#settings" className="icon-button" aria-label="Settings" aria-current={page === 'settings' ? 'page' : undefined}><Settings size={22} strokeWidth={1.7} /></a>
    </header>
    <nav className="main-nav" aria-label="Main navigation">
      {[{ page: 'home', title: 'Home', icon: Home, url: '#home' }, { page: 'learn', title: 'Learn', icon: GraduationCap, url: '#learn' }, { page: 'read', title: 'Read', icon: Library, url: '#read' }, { page: 'review', title: 'Review', icon: RotateCcw, url: '#review' }].map(item => <a key={item.page} href={item.url} aria-current={active === item.page ? 'page' : undefined}><item.icon size={20} /><span>{item.title}</span>{item.page === 'review' && state.review.length > 0 && <span className="nav-count">{state.review.length}</span>}</a>)}
    </nav>
    {storageError && <p role="alert" className="storage-warning">{storageError}</p>}
    <main id="main-content" ref={main} tabIndex={-1} className="main-content">
      {page === 'home' ? <HomePage state={state} remember={remember} />
        : page === 'learn' ? <LearnPage key={id} trackId={id} state={state} remember={remember} />
        : page === 'lesson' && currentLesson ? <LessonView key={id} lesson={currentLesson} stage={stage} state={state} update={update} remember={remember} />
        : page === 'read' && collection && (!step || collection.ids.includes(step)) ? <ReadingView key={id} collection={collection} passageId={step} state={state} update={update} />
        : page === 'read' && !id ? <LibraryPage state={state} />
        : page === 'review' ? <ReviewPage state={state} update={update} remember={remember} />
        : page === 'guide' ? <GuidePage />
        : page === 'settings' ? <SettingsPage learning={learning} />
        : <div className="empty"><h1>Page not found</h1><a className="primary mt-5" href="#home">Return home</a></div>}
    </main>
  </div>
}

export default function App() {
  const learning = useLearning()
  return <Experience learning={learning} />
}
