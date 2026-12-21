import { useCallback, useEffect, useState } from 'react'
import { freshProgress, storageKey } from '../lib/learning.ts'
import type { Progress } from '../lib/learning.ts'
import { readings } from '../data/readings.ts'
import { freshClassroom, parseClassroom, updateActive } from '../lib/students.ts'

export function useLearning() {
  const [initial] = useState(() => {
    try { return { state: parseClassroom(localStorage.getItem(storageKey), readings.map(reading => reading.id)), error: '', valid: true } }
    catch (error) {
      console.error('Lisan progress could not be loaded', error)
      return { state: freshClassroom(), error: 'Saved progress could not be read. It has not been overwritten. Recover it in Settings.', valid: false }
    }
  })
  const [classroom, setClassroom] = useState(initial.state)
  const [storageError, setStorageError] = useState(initial.error)
  const [canSave, setCanSave] = useState(initial.valid)

  useEffect(() => {
    if (!canSave) return
    try { localStorage.setItem(storageKey, JSON.stringify(classroom)) }
    catch (error) {
      console.error('Lisan progress could not be saved', error)
      // Report external storage I/O failure; this is not derived render state.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setStorageError('Progress could not be saved on this device. Keep this page open; private browsing or full storage can prevent saving.')
    }
  }, [classroom, canSave])

  const reset = useCallback(() => {
    if (!canSave) {
      setStorageError('Unreadable saved data was preserved. Use recovery to start fresh.')
      return
    }
    try {
      const clean = updateActive(classroom, freshProgress)
      localStorage.setItem(storageKey, JSON.stringify(clean))
      setClassroom(clean)
      setCanSave(true)
      setStorageError('')
    } catch (error) {
      console.error('Lisan progress could not be reset', error)
      setStorageError('Device storage is unavailable. Saved data was not reset; your current session remains available.')
    }
  }, [classroom, canSave])
  const update = useCallback((change: (previous: Progress) => Progress) => setClassroom(previous => updateActive(previous, change)), [])
  const recover = useCallback(() => {
    try {
      const clean = freshClassroom()
      localStorage.setItem(storageKey, JSON.stringify(clean))
      setClassroom(clean)
      setCanSave(true)
      setStorageError('')
    } catch (error) {
      console.error('Lisan classroom recovery failed', error)
      setStorageError('Device storage is still unavailable. No recovery was performed.')
    }
  }, [])
  const student = classroom.students[classroom.active]
  return { state: student.progress, update, storageError, reset, recover, canSave }
}
