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
