// One clipboard implementation for the whole app.
// Tries the async Clipboard API first; when it is missing or blocked
// (non-secure context, permissions), falls back to a hidden textarea +
// document.execCommand('copy'). Returns true when a copy was attempted
// successfully, false when both paths failed (the text stays selectable).
export async function copyText(value) {
  const text = String(value ?? '')
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text)
      return true
    }
  } catch {
    // Blocked or unavailable — try the legacy path below.
  }
  try {
    const ta = document.createElement('textarea')
    ta.value = text
    ta.setAttribute('readonly', '')
    ta.style.position = 'fixed'
    ta.style.top = '-1000px'
    ta.style.opacity = '0'
    document.body.appendChild(ta)
    ta.select()
    const ok = document.execCommand('copy')
    ta.remove()
    return ok
  } catch {
    return false
  }
}
