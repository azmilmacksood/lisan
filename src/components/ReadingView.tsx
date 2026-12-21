import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, Bookmark, CheckCircle2, ExternalLink, Hand, X } from 'lucide-react'
import { readings } from '../data/readings.ts'
import { readingSegments, readingWords } from '../lib/arabic.ts'
import { Activity } from './Activity.tsx'
import { ArabicText, MorphologyText } from './GrammarText.tsx'
import type { Collection } from '../data/collections.ts'
import type { Progress } from '../lib/learning.ts'
import type { Reading } from '../data/types.ts'

export function ReadingControls({ state, update }: { state: Progress; update: (fn: (previous: Progress) => Progress) => void }) {
  const setTashkeel = useCallback((tashkeel: boolean) => update(previous => ({ ...previous, tashkeel })), [update])
  return <fieldset className="reading-controls">
    <legend className="sr-only">Reading vowel marks</legend>
    <label className={state.tashkeel ? 'selected' : ''}><input type="radio" name="tashkeel" checked={state.tashkeel} onChange={() => setTashkeel(true)} />With tashkeel</label>
    <label className={!state.tashkeel ? 'selected' : ''}><input type="radio" name="tashkeel" checked={!state.tashkeel} onChange={() => setTashkeel(false)} />Without tashkeel</label>
  </fieldset>
}

export function ReadingView({ collection, passageId, state, update }: { collection: Collection; passageId?: string; state: Progress; update: (fn: (previous: Progress) => Progress) => void }) {
  const items = collection.ids.map(id => readings.find(reading => reading.id === id)!)
  const [selection, setSelected] = useState<{ reading: Reading; index: number } | null>(null)
  const [initialCheckpoint] = useState(() => Math.max(0, items.findIndex(reading => !state.read.includes(reading.id))))
  const requested = items.findIndex(reading => reading.id === passageId)
  const checkpoint = requested >= 0 ? requested : initialCheckpoint
  const [meaning, setMeaning] = useState(false)
  const dialog = useRef<HTMLDialogElement>(null)
  const closeButton = useRef<HTMLButtonElement>(null)
  const returnFocus = useRef<HTMLButtonElement | null>(null)
  const reading = items[checkpoint]
  const paged = collection.kind !== 'Quran'
  const selected = selection && (!paged || selection.reading.id === reading.id) ? selection : null
  const visibleItems = paged ? [reading] : items
  const readingId = reading.id
  const done = items.filter(item => state.read.includes(item.id)).length
  const analysis = selected?.reading.words[selected.index]
  const original = selected ? readingWords(selected.reading.text)[selected.index] : ''
  const close = useCallback(() => setSelected(null), [setSelected])
  const selectWord = useCallback((reading: Reading, index: number) => {
    returnFocus.current = document.querySelector<HTMLButtonElement>(`.reading-word[data-reading="${reading.id}"][data-word="${index}"]`)
    setSelected({ reading, index })
  }, [])
  const move = useCallback((index: number) => {
    setSelected(null)
    location.hash = `read/${collection.id}/${collection.ids[index]}`
  }, [collection.id, collection.ids])

  useEffect(() => {
    const element = dialog.current
    if (selected && element && !element.open) {
      element.showModal()
      closeButton.current?.focus({ preventScroll: true })
    }
    if (!selected && element?.open) {
      element.close()
      returnFocus.current?.focus()
    }
  }, [selected])

  const bookmark = useCallback((id: string) => update(previous => ({
    ...previous, bookmarks: previous.bookmarks.includes(id) ? previous.bookmarks.filter(value => value !== id) : [...previous.bookmarks, id],
  })), [update])
  const markRead = useCallback((correct: boolean) => {
    if (correct) update(previous => ({ ...previous, read: [...new Set([...previous.read, readingId])] }))
  }, [readingId, update])

  return <div className="mx-auto max-w-[960px]">
    <a className="text-button mb-6" href="#read"><ArrowLeft size={16} /> Reading library</a>
    <p className="eyebrow" aria-live="polite">{collection.kind}{paged ? ` · ${checkpoint + 1} of ${items.length}` : ''}</p>
    <h1 className="mt-2">{paged ? reading.title : collection.title}</h1>
    {paged ? <nav className="reading-pagination" aria-label="Reading navigation">
      <button className="text-button" disabled={checkpoint === 0} onClick={() => move(checkpoint - 1)}><ArrowLeft size={16} /> Previous</button>
      <label className="sr-only" htmlFor="reading-select">Choose a reading</label><select className="select" id="reading-select" value={checkpoint} onChange={event => move(Number(event.target.value))}>
        {items.map((item, index) => <option key={item.id} value={index}>{index + 1}. {item.title}</option>)}
      </select>
      <button className="text-button" disabled={checkpoint === items.length - 1} onClick={() => move(checkpoint + 1)}>Next <ArrowRight size={16} /></button>
    </nav> : <p className="muted mt-2">{collection.description}</p>}
    <div className="reader-tools">
      <ReadingControls state={state} update={update} />
      <button className="secondary" aria-pressed={meaning} onClick={() => setMeaning(value => !value)}>{meaning ? 'Hide meanings' : 'Show meanings'}</button>
    </div>
    <p className="reader-hint" id="word-help"><Hand size={18} /><span>Tap a word for its iʿrāb and root.</span></p>
    <article className={`paper connected-reading mt-4 ${paged ? 'prose-reading' : ''}`} aria-label={paged ? 'Arabic reading' : 'Connected Arabic passage'}>
      {visibleItems.map(item => <section key={item.id} className="verse">
        <div className="verse-label"><a href={item.source} target="_blank" rel="noreferrer" className="text-button">{item.reference.split(' · ')[0]}<ExternalLink size={13} /></a>
          <button className="icon-button" aria-label={`${state.bookmarks.includes(item.id) ? 'Unsave' : 'Save'} ${item.reference}`} aria-pressed={state.bookmarks.includes(item.id)} onClick={() => bookmark(item.id)}><Bookmark size={18} fill={state.bookmarks.includes(item.id) ? 'currentColor' : 'none'} /></button></div>
        <p className="arabic connected-text" lang="ar" dir="rtl">
          {readingSegments(state.tashkeel ? item.text : item.plain).map((segment, index) => segment.word === null ? <span key={index}>{segment.text}</span> : <button
            key={index} data-reading={item.id} data-word={segment.word} aria-describedby="word-help" className={`reading-word ${selected?.reading.id === item.id && selected.index === segment.word ? 'word-selected' : ''}`}
            onClick={() => selectWord(item, segment.word!)}>{segment.text}</button>)}
        </p>
        {meaning && <p className="reading-meaning">{item.meaning}</p>}
        {item.note && <details className="context-note"><summary>Notes</summary><p>{item.note}</p></details>}
      </section>)}
    </article>
    {paged ? <details className="reading-check mt-5" key={reading.id}><summary>Check understanding</summary><div className="mt-4"><Activity task={reading.check} number={checkpoint + 1} solved={state.read.includes(reading.id)} onAnswer={markRead} /></div></details> : <section className="mt-8" aria-labelledby="check-heading">
      <div className="flex flex-wrap justify-between items-center gap-3 mb-4"><h2 id="check-heading">Check understanding</h2>
        <label className="text-sm font-medium">Verse<select className="select mt-1" value={checkpoint} onChange={event => move(Number(event.target.value))}>
          {items.map((item, index) => <option key={item.id} value={index}>{item.reference}{state.read.includes(item.id) ? ' · Passed' : ''}</option>)}
        </select></label></div>
      <Activity key={reading.id} task={reading.check} number={checkpoint + 1} solved={state.read.includes(reading.id)} onAnswer={markRead} />
    </section>}
    <div className="lesson-actions"><button className="secondary" disabled={checkpoint === 0} onClick={() => move(checkpoint - 1)}><ArrowLeft size={16} /> Previous{!paged && ' check'}</button>
      {checkpoint < items.length - 1 ? <button className="primary" onClick={() => move(checkpoint + 1)}>Next{!paged && ' check'} <ArrowRight size={16} /></button> : <a className="primary" href="#read">Reading library</a>}</div>
    <p className="muted text-sm">{done} of {items.length} reading checks passed</p>
    {done === items.length && <p className="status mt-3"><CheckCircle2 size={18} /> All checks passed.</p>}
    <dialog ref={dialog} className="analysis-dialog" aria-labelledby="analysis-heading" onClose={close} onCancel={close}
      onClick={event => { if (event.target === event.currentTarget) close() }}>
      {selected && analysis && <>
        <div className="analysis-header"><h2 id="analysis-heading">Word study</h2><button ref={closeButton} className="icon-button" aria-label="Close word analysis" onClick={close}><X size={20} /></button></div>
        <div className="analysis-body">
        <div className="analysis-summary"><p className="arabic analysis-word" dir="rtl" lang="ar">{original}</p>
          <p className="text-center muted mt-1">{analysis.gloss}</p></div>
        <div className="analysis-section"><h3>Iʿrāb · <span className="arabic grammar-term" lang="ar" dir="rtl">الإِعْرَابُ</span></h3><p><ArabicText text={analysis.grammar} /></p>
          <p className="arabic analysis-irab" lang="ar" dir="rtl">{analysis.grammarArabic}</p></div>
        <details className="analysis-detail"><summary>Sarf · Word form & root</summary>
          <dl className="analysis-meta"><div><dt>Root</dt><dd>{analysis.root ? <span className="arabic" lang="ar" dir="rtl">{analysis.root}</span> : 'Not assigned'}</dd></div><div><dt>Form</dt><dd className="word-form"><MorphologyText text={analysis.morphology} /></dd></div></dl>
        </details>
        <div className="lesson-actions"><button className="secondary" disabled={selected.index === 0} onClick={() => selectWord(selected.reading, selected.index - 1)}><ArrowLeft size={16} /> Previous word</button>
          <button className="secondary" disabled={selected.index === selected.reading.words.length - 1} onClick={() => selectWord(selected.reading, selected.index + 1)}>Next word <ArrowRight size={16} /></button></div>
        <a className="text-button" href={selected.reading.source} target="_blank" rel="noreferrer">Source <ExternalLink size={14} /></a>
        </div>
      </>}
    </dialog>
  </div>
}
