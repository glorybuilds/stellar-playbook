// Lesson completion progress, persisted in this browser's localStorage.
// Only completion marks are stored (never secret keys); if storage is
// unavailable everything still works, it just won't remember across visits.
const KEY = 'stellarplaybook.progress.v1'

export function loadProgress() {
  try {
    const raw = window.localStorage.getItem(KEY)
    if (!raw) return {}
    const parsed = JSON.parse(raw)
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {}
    return parsed
  } catch {
    return {}
  }
}

export function markLessonCompleted(lessonId, at = Date.now()) {
  try {
    const p = loadProgress()
    p[lessonId] = { completed: true, at }
    window.localStorage.setItem(KEY, JSON.stringify(p))
    return p
  } catch {
    return null
  }
}

export function clearAllProgress() {
  try {
    window.localStorage.removeItem(KEY)
  } catch {
    // storage unavailable — nothing to clear
  }
}

export function isLessonCompleted(progress, lessonId) {
  return !!(progress && progress[lessonId] && progress[lessonId].completed)
}

export function completedLessonCount(progress) {
  if (!progress) return 0
  return Object.keys(progress).filter((id) => isLessonCompleted(progress, id)).length
}

// ---------------------------------------------------------------------------
// In-progress step state, kept for the current browser tab only
// (sessionStorage) so switching top tabs or lessons does not wipe a lesson
// run. Only finished steps are restored — transient "running" and error
// states are never persisted. Never stores anything in localStorage.
// ---------------------------------------------------------------------------
const RUN_KEY_PREFIX = 'stellarplaybook.run.v1.'

function runStorage() {
  try {
    return window.sessionStorage
  } catch {
    return null
  }
}

// Pure: keep only completed step entries and string inputs from stored data.
export function sanitizeRunState(raw) {
  const out = { state: {}, inputs: {} }
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return out
  if (raw.state && typeof raw.state === 'object' && !Array.isArray(raw.state)) {
    for (const [stepId, entry] of Object.entries(raw.state)) {
      if (entry && typeof entry === 'object' && entry.status === 'done') {
        out.state[stepId] = { status: 'done', data: entry.data, view: entry.view }
      }
    }
  }
  if (raw.inputs && typeof raw.inputs === 'object' && !Array.isArray(raw.inputs)) {
    for (const [stepId, values] of Object.entries(raw.inputs)) {
      if (!values || typeof values !== 'object' || Array.isArray(values)) continue
      const clean = {}
      for (const [id, value] of Object.entries(values)) {
        if (typeof value === 'string') clean[id] = value
      }
      out.inputs[stepId] = clean
    }
  }
  return out
}

export function loadLessonRun(lessonId) {
  try {
    const storage = runStorage()
    if (!storage) return { state: {}, inputs: {} }
    const raw = storage.getItem(RUN_KEY_PREFIX + lessonId)
    if (!raw) return { state: {}, inputs: {} }
    return sanitizeRunState(JSON.parse(raw))
  } catch {
    return { state: {}, inputs: {} }
  }
}

export function saveLessonRun(lessonId, state, inputs) {
  try {
    const storage = runStorage()
    if (!storage) return false
    const clean = sanitizeRunState({ state, inputs })
    storage.setItem(RUN_KEY_PREFIX + lessonId, JSON.stringify(clean))
    return true
  } catch {
    return false
  }
}

export function clearLessonRun(lessonId) {
  try {
    runStorage()?.removeItem(RUN_KEY_PREFIX + lessonId)
  } catch {
    // storage unavailable — nothing to clear
  }
}
