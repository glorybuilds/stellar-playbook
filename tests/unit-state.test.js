// Behaviour tests for the pure logic behind the lesson runner:
//   - input validation for Lesson 3 (amount + 28-byte memo)
//   - the step-invalidation rule and the stale-result guard that fixes the
//     "step 2 finishes after step 1 was re-run" race.

import { describe, it, expect } from 'vitest'
import { validateAmount, validateMemo } from '../src/lesson/validate.js'
import { beginRun, settleRun } from '../src/lesson/runnerState.js'

describe('validateAmount', () => {
  it('accepts positive decimals with up to 7 places and trims spaces', () => {
    expect(validateAmount('25')).toEqual({ ok: true, value: '25' })
    expect(validateAmount(' 0.5 ')).toEqual({ ok: true, value: '0.5' })
    expect(validateAmount('12.5')).toEqual({ ok: true, value: '12.5' })
    expect(validateAmount('0.0000001')).toEqual({ ok: true, value: '0.0000001' })
  })

  it('rejects zero, negatives, empty, non-numeric and over-precise input', () => {
    for (const bad of ['0', '0.0', '-5', '', '   ', 'abc', '1.', '.5', '1.12345678', '1e3']) {
      const res = validateAmount(bad)
      expect(res.ok, `expected ${JSON.stringify(bad)} to be rejected`).toBe(false)
      expect(res.error).toMatch(/positive number with up to 7 decimals/)
    }
  })
})

describe('validateMemo', () => {
  it('accepts a non-empty memo up to 28 UTF-8 bytes', () => {
    expect(validateMemo('invoice-2026-001')).toEqual({ ok: true, value: 'invoice-2026-001' })
    expect(validateMemo('  trimmed  ')).toEqual({ ok: true, value: 'trimmed' })
    expect(validateMemo('a'.repeat(28)).ok).toBe(true)
    expect(validateMemo('é'.repeat(14)).ok).toBe(true) // 14 × 2 bytes = 28
  })

  it('rejects empty memos', () => {
    for (const bad of ['', '   ', undefined, null]) {
      const res = validateMemo(bad)
      expect(res.ok).toBe(false)
      expect(res.error).toMatch(/Enter a memo/)
    }
  })

  it('counts bytes, not characters: 29 ASCII bytes and 15 two-byte chars fail', () => {
    expect(validateMemo('a'.repeat(29)).ok).toBe(false)
    const multi = validateMemo('é'.repeat(15)) // 30 bytes
    expect(multi.ok).toBe(false)
    expect(multi.error).toMatch(/28 bytes/)
  })
})

describe('runnerState.beginRun', () => {
  const steps = [{ id: 's1' }, { id: 's2' }, { id: 's3' }]
  const done = { status: 'done', data: { k: 1 }, view: { ok: 'done' } }

  it('marks the target step running and clears its error', () => {
    const before = { s1: { status: 'error', error: new Error('boom') } }
    const after = beginRun(steps, before, 0)
    expect(after.s1.status).toBe('running')
    expect(after.s1.error).toBeUndefined()
  })

  it('keeps earlier steps and deletes every later step', () => {
    const before = { s1: done, s2: done, s3: done }
    const after = beginRun(steps, before, 1)
    expect(after.s1).toEqual(done)
    expect(after.s2.status).toBe('running')
    expect(after.s3).toBeUndefined()
  })
})

describe('runnerState.settleRun (stale-result guard)', () => {
  const payload = { status: 'done', data: { k: 2 }, view: { ok: 'new' } }

  it('applies the result when the token is still the latest run', () => {
    const prev = { s2: { status: 'running' } }
    const after = settleRun(prev, 's2', 5, 5, payload)
    expect(after.s2).toEqual(payload)
  })

  it('ignores a slow step whose run was invalidated by a newer run', () => {
    // Step 2 launched as token 2; step 1 was re-run (token 3) and deleted s2.
    const prev = { s1: { status: 'running' } }
    const after = settleRun(prev, 's2', 2, 3, payload)
    expect(after).toBe(prev)
    expect(after.s2).toBeUndefined()
  })

  it('ignores an error from an invalidated run too', () => {
    const prev = { s1: { status: 'running' } }
    const errPayload = { status: 'error', error: new Error('stale') }
    expect(settleRun(prev, 's2', 2, 3, errPayload)).toBe(prev)
  })
})
