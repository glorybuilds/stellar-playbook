// Pure input validators for Lesson 3 (pay with a memo). Kept separate from the
// network code so the rules can be unit tested without touching Stellar.

export const MEMO_MAX_BYTES = 28

// Positive decimal with at most 7 decimal places (Stellar's precision).
export function validateAmount(raw) {
  const amount = String(raw ?? '').trim()
  if (!/^\d+(\.\d{1,7})?$/.test(amount) || Number(amount) <= 0) {
    return {
      ok: false,
      error:
        "Amount must be a positive number with up to 7 decimals (Stellar's precision) — e.g. 25 or 0.5.",
    }
  }
  return { ok: true, value: amount }
}

// Non-empty text memo of at most 28 UTF-8 bytes (Stellar's text-memo limit).
export function validateMemo(raw) {
  const memo = String(raw ?? '').trim()
  if (!memo) {
    return {
      ok: false,
      error: 'Enter a memo — writing and verifying the memo is the point of this lesson.',
    }
  }
  if (new TextEncoder().encode(memo).length > MEMO_MAX_BYTES) {
    return {
      ok: false,
      error:
        'A Stellar text memo is limited to 28 bytes — shorten the memo (e.g. "invoice-2026-001").',
    }
  }
  return { ok: true, value: memo }
}
