// Pure flow logic for Constella / Stellar Commons — no browser, no network.
//
// Covers:
//   - Verified Handles registry: register -> resolveHandle -> reverseLookup
//     round trip, duplicate handle / one-handle-per-address rules, other
//     domains, unknown handles
//   - generateOneTimeTag format and single-use behaviour
//   - lesson progress load / mark / completed count (localStorage stubbed)
//   - lesson runner beginRun / settleRun stale-token discard
//
// Storage note: registry.js and progress.js both read `window.localStorage`.
// In Node `window` is undefined, so each test stubs `globalThis.window` with a
// tiny Map-backed storage object and restores it afterwards.

import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import { Keypair } from '@stellar/stellar-sdk'
import {
  DOMAIN,
  MEMO_CHARSET,
  SEED_USERS,
  TAG_SUFFIX_CHARSET,
  generateOneTimeTag,
  getAllEntries,
  register,
  resolveHandle,
  reverseLookup,
} from '../src/handles/registry.js'
import {
  clearAllProgress,
  clearLessonRun,
  completedLessonCount,
  isLessonCompleted,
  loadLessonRun,
  loadProgress,
  markLessonCompleted,
  sanitizeRunState,
  saveLessonRun,
} from '../src/lesson/progress.js'
import { beginRun, settleRun } from '../src/lesson/runnerState.js'

// --- tiny Map-backed localStorage stub -------------------------------------
function makeStorage() {
  const map = new Map()
  return {
    getItem: (k) => (map.has(k) ? map.get(k) : null),
    setItem: (k, v) => {
      map.set(String(k), String(v))
    },
    removeItem: (k) => {
      map.delete(k)
    },
    clear: () => map.clear(),
    key: (i) => Array.from(map.keys())[i] ?? null,
    get length() {
      return map.size
    },
  }
}

let originalWindow
let originalLocalStorage

beforeEach(() => {
  originalWindow = Object.getOwnPropertyDescriptor(globalThis, 'window')
  originalLocalStorage = Object.getOwnPropertyDescriptor(globalThis, 'localStorage')
  const storage = makeStorage()
  const session = makeStorage()
  Object.defineProperty(globalThis, 'localStorage', {
    value: storage,
    configurable: true,
    writable: true,
  })
  Object.defineProperty(globalThis, 'window', {
    value: { localStorage: storage, sessionStorage: session },
    configurable: true,
    writable: true,
  })
})

afterEach(() => {
  if (originalWindow) Object.defineProperty(globalThis, 'window', originalWindow)
  else delete globalThis.window
  if (originalLocalStorage) Object.defineProperty(globalThis, 'localStorage', originalLocalStorage)
  else delete globalThis.localStorage
})

const freshAddress = () => Keypair.random().publicKey()

// --- Verified Handles registry flow ----------------------------------------
describe('Verified Handles registry flow (register -> resolve -> reverse lookup)', () => {
  it('round-trips a fresh handle through register, resolveHandle and reverseLookup', () => {
    const accountId = freshAddress()
    const reg = register('FlowTester', accountId)
    expect(reg.ok).toBe(true)
    expect(reg.entry.handle).toBe('flowtester')
    expect(reg.entry.accountId).toBe(accountId)
    expect(reg.entry.source).toBe('local')

    // Forward resolution: bare name and full name*domain both work.
    const bare = resolveHandle('flowtester')
    expect(bare.ok).toBe(true)
    expect(bare.entry.handle).toBe('flowtester')
    expect(bare.entry.stellarAddress).toBe(`flowtester*${DOMAIN}`)
    expect(bare.entry.account_id).toBe(accountId)
    expect(bare.entry.memo_type).toBe('none')
    expect(bare.entry.source).toBe('local')

    const full = resolveHandle(`FlowTester*${DOMAIN.toUpperCase()}`)
    expect(full.ok).toBe(true)
    expect(full.entry.account_id).toBe(accountId)

    // Reverse lookup maps the address back to the same handle.
    const reverse = reverseLookup(accountId)
    expect(reverse.found).toBe(true)
    expect(reverse.handle).toBe('flowtester')
    expect(reverse.stellarAddress).toBe(`flowtester*${DOMAIN}`)
    expect(reverse.accountId).toBe(accountId)
    expect(reverse.source).toBe('local')
  })

  it('persists the registration in the stubbed localStorage (not just memory)', () => {
    const accountId = freshAddress()
    expect(register('storeduser', accountId).ok).toBe(true)
    const raw = globalThis.localStorage.getItem('stellarplaybook.handles.v1')
    expect(raw, 'registration was not written to localStorage').toBeTruthy()
    const parsed = JSON.parse(raw)
    expect(parsed).toHaveLength(1)
    expect(parsed[0]).toMatchObject({ handle: 'storeduser', accountId, source: 'local' })
  })

  it('rejects duplicate handles: seeded demo user and already-registered local handle', () => {
    const seeded = SEED_USERS[0]
    const seedClash = register(seeded.handle, freshAddress())
    expect(seedClash.ok).toBe(false)
    expect(seedClash.error).toContain(seeded.handle)
    expect(seedClash.error).toContain('seeded demo user')

    const accountId = freshAddress()
    expect(register('dupehandle', accountId).ok).toBe(true)
    const localClash = register('DupeHandle', freshAddress())
    expect(localClash.ok).toBe(false)
    expect(localClash.error).toContain('dupehandle')
    expect(localClash.error).toContain('already registered in this browser')
  })

  it('rejects one handle per address, both for seeded and local addresses', () => {
    const seededClash = register('anothername', SEED_USERS[1].accountId)
    expect(seededClash.ok).toBe(false)
    expect(seededClash.error).toContain(SEED_USERS[1].handle)
    expect(seededClash.error).toContain('one handle per address')

    const accountId = freshAddress()
    expect(register('firstowner', accountId).ok).toBe(true)
    const second = register('secondowner', accountId)
    expect(second.ok).toBe(false)
    expect(second.error).toContain('firstowner')
    expect(second.error).toContain('one handle per address')

    // The failed second registration did not add a second entry.
    expect(getAllEntries().filter((e) => e.accountId === accountId)).toHaveLength(1)
  })

  it('rejects invalid handles and invalid/checksum-broken addresses without storing them', () => {
    expect(register('', freshAddress()).ok).toBe(false)
    expect(register('bad*name', freshAddress()).ok).toBe(false)
    expect(register('bad>name', freshAddress()).ok).toBe(false)
    expect(register('has space', freshAddress()).ok).toBe(false)
    expect(register('a'.repeat(65), freshAddress()).ok).toBe(false)

    const badChecksum = 'G' + 'A'.repeat(55)
    const res = register('typoflow', badChecksum)
    expect(res.ok).toBe(false)
    expect(res.error).toContain('checksum')
    expect(getAllEntries().some((e) => e.handle === 'typoflow')).toBe(false)
  })

  it('resolveHandle rejects unknown handles, empty input and other domains', () => {
    const unknown = resolveHandle('nobodyhere')
    expect(unknown.ok).toBe(false)
    expect(unknown.error).toContain('nobodyhere')
    expect(unknown.error).toContain('not registered')

    expect(resolveHandle('').ok).toBe(false)
    expect(resolveHandle('   ').ok).toBe(false)
    expect(resolveHandle(null).ok).toBe(false)

    const otherDomain = resolveHandle(`stella*example.com`)
    expect(otherDomain.ok).toBe(false)
    expect(otherDomain.error).toContain(DOMAIN)
    expect(otherDomain.error).toContain('federation')
  })

  it('reverseLookup distinguishes malformed, unknown and known addresses', () => {
    const malformed = reverseLookup('not-an-address')
    expect(malformed).toMatchObject({ found: false, reason: 'malformed' })
    expect(malformed.handle).toBeUndefined()

    const unknown = reverseLookup(freshAddress())
    expect(unknown).toMatchObject({ found: false, reason: 'unknown' })
    expect(unknown.handle).toBeUndefined()

    const known = reverseLookup(SEED_USERS[0].accountId)
    expect(known.found).toBe(true)
    expect(known.handle).toBe(SEED_USERS[0].handle)
    expect(known.source).toBe('seed')
  })
})

// --- One-time tags ----------------------------------------------------------
describe('generateOneTimeTag', () => {
  it('returns a fresh otp-<6>.<handle>*<domain> tag with an 8-char base32 memo', () => {
    const tagRe = new RegExp(
      `^otp-[${TAG_SUFFIX_CHARSET}]{6}\\.stella\\*${DOMAIN.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`,
    )
    const first = generateOneTimeTag('stella')
    expect(first.ok).toBe(true)
    expect(first.handle).toBe('stella')
    expect(first.accountId).toBe(SEED_USERS[0].accountId)
    expect(first.tag).toMatch(tagRe)
    expect(first.memoType).toBe('text')
    expect(first.memo).toHaveLength(8)
    for (const ch of first.memo) expect(MEMO_CHARSET).toContain(ch)
    // Suffix alphabet is lookalike-free.
    expect(TAG_SUFFIX_CHARSET).not.toMatch(/[lo01]/)

    const second = generateOneTimeTag('stella')
    expect(second.ok).toBe(true)
    expect(second.tag).toMatch(tagRe)
    expect(second.tag).not.toBe(first.tag)
    expect(second.memo).not.toBe(first.memo)
  })

  it('works for a locally registered handle and fails for an unknown one', () => {
    const accountId = freshAddress()
    expect(register('tagowner', accountId).ok).toBe(true)
    const tag = generateOneTimeTag('tagowner')
    expect(tag.ok).toBe(true)
    expect(tag.accountId).toBe(accountId)
    expect(tag.tag).toContain(`.tagowner*${DOMAIN}`)

    const missing = generateOneTimeTag('ghostuser')
    expect(missing.ok).toBe(false)
    expect(missing.error).toContain('not registered')
  })
})

// --- Lesson progress --------------------------------------------------------
describe('lesson progress (load / mark / completed count)', () => {
  it('starts empty, marks a lesson, persists it and counts completed lessons', () => {
    clearAllProgress()
    expect(loadProgress()).toEqual({})
    expect(completedLessonCount(loadProgress())).toBe(0)

    const afterMark = markLessonCompleted('lesson-1', 1700000000000)
    expect(afterMark).toEqual({ 'lesson-1': { completed: true, at: 1700000000000 } })

    const loaded = loadProgress()
    expect(isLessonCompleted(loaded, 'lesson-1')).toBe(true)
    expect(isLessonCompleted(loaded, 'lesson-2')).toBe(false)
    expect(completedLessonCount(loaded)).toBe(1)

    markLessonCompleted('lesson-2', 1700000001000)
    const both = loadProgress()
    expect(completedLessonCount(both)).toBe(2)
    expect(both['lesson-1']).toEqual({ completed: true, at: 1700000000000 })
    expect(both['lesson-2']).toEqual({ completed: true, at: 1700000001000 })

    clearAllProgress()
    expect(loadProgress()).toEqual({})
  })

  it('ignores corrupt or non-object stored progress', () => {
    globalThis.localStorage.setItem('stellarplaybook.progress.v1', '{not json')
    expect(loadProgress()).toEqual({})

    globalThis.localStorage.setItem('stellarplaybook.progress.v1', '[1,2,3]')
    expect(loadProgress()).toEqual({})

    globalThis.localStorage.setItem('stellarplaybook.progress.v1', 'null')
    expect(loadProgress()).toEqual({})
  })

  it('counts only entries with completed === true', () => {
    const progress = {
      'lesson-1': { completed: true, at: 1 },
      'lesson-2': { completed: false, at: 2 },
      'lesson-3': { at: 3 },
    }
    expect(completedLessonCount(progress)).toBe(1)
    expect(completedLessonCount(null)).toBe(0)
    expect(completedLessonCount({})).toBe(0)
  })
})

// --- In-progress lesson run persistence (sessionStorage) --------------------
describe('lesson run persistence (sessionStorage, per tab)', () => {
  it('sanitizeRunState keeps only completed steps and string inputs', () => {
    const raw = {
      state: {
        'step-1': { status: 'done', data: { publicKey: 'G…' }, view: { ok: 'keypair' } },
        'step-2': { status: 'running', data: null, view: null },
        'step-3': { status: 'error', error: { message: 'boom' } },
      },
      inputs: {
        'step-3': { amount: '25', memo: 'invoice-1', bad: 42 },
        nope: 'not-an-object',
      },
    }
    const clean = sanitizeRunState(raw)
    expect(Object.keys(clean.state)).toEqual(['step-1'])
    expect(clean.state['step-1']).toEqual({
      status: 'done',
      data: { publicKey: 'G…' },
      view: { ok: 'keypair' },
    })
    expect(clean.inputs).toEqual({ 'step-3': { amount: '25', memo: 'invoice-1' } })
    expect(sanitizeRunState(null)).toEqual({ state: {}, inputs: {} })
    expect(sanitizeRunState([1, 2])).toEqual({ state: {}, inputs: {} })
  })

  it('round-trips finished steps and inputs through saveLessonRun/loadLessonRun', () => {
    const state = {
      'step-1': { status: 'done', data: { publicKey: 'GPUB' }, view: { ok: 'made a key' } },
      'step-2': { status: 'awaiting-user-click' },
    }
    const inputs = { 'step-3': { amount: '12.5', memo: 'hello' } }
    expect(saveLessonRun('lesson-4', state, inputs)).toBe(true)
    expect(loadLessonRun('lesson-4')).toEqual({
      state: { 'step-1': { status: 'done', data: { publicKey: 'GPUB' }, view: { ok: 'made a key' } } },
      inputs,
    })
    // Stored in sessionStorage, never localStorage.
    expect(globalThis.window.sessionStorage.getItem('stellarplaybook.run.v1.lesson-4')).toBeTruthy()
    expect(globalThis.localStorage.getItem('stellarplaybook.run.v1.lesson-4')).toBeNull()

    clearLessonRun('lesson-4')
    expect(loadLessonRun('lesson-4')).toEqual({ state: {}, inputs: {} })
  })

  it('ignores corrupt stored runs and returns empty when storage is unavailable', () => {
    globalThis.window.sessionStorage.setItem('stellarplaybook.run.v1.lesson-1', '{not json')
    expect(loadLessonRun('lesson-1')).toEqual({ state: {}, inputs: {} })

    const saved = globalThis.window
    Object.defineProperty(globalThis, 'window', {
      value: {},
      configurable: true,
      writable: true,
    })
    expect(loadLessonRun('lesson-1')).toEqual({ state: {}, inputs: {} })
    expect(saveLessonRun('lesson-1', {}, {})).toBe(false)
    expect(() => clearLessonRun('lesson-1')).not.toThrow()
    Object.defineProperty(globalThis, 'window', { value: saved, configurable: true, writable: true })
  })
})

// --- Lesson runner state ----------------------------------------------------
describe('runnerState beginRun / settleRun', () => {
  const steps = [{ id: 'step-1' }, { id: 'step-2' }, { id: 'step-3' }]

  it('beginRun marks the target step running and invalidates all later steps', () => {
    const done = { status: 'done', data: { hash: 'old' }, view: { ok: 'done' } }
    const before = {
      'step-1': done,
      'step-2': done,
      'step-3': done,
    }
    const after = beginRun(steps, before, 0)
    expect(after['step-1'].status).toBe('running')
    expect(after['step-1'].data).toEqual({ hash: 'old' }) // prior data kept on the re-run step
    expect(after['step-2']).toBeUndefined()
    expect(after['step-3']).toBeUndefined()
    // Original state is not mutated.
    expect(before['step-2']).toEqual(done)
  })

  it('beginRun clears a previous error on the step being re-run and keeps earlier steps', () => {
    const before = {
      'step-1': { status: 'done' },
      'step-2': { status: 'error', error: new Error('boom') },
      'step-3': { status: 'done' },
    }
    const after = beginRun(steps, before, 1)
    expect(after['step-1']).toEqual({ status: 'done' })
    expect(after['step-2'].status).toBe('running')
    expect(after['step-2'].error).toBeUndefined()
    expect(after['step-3']).toBeUndefined()
  })

  it('settleRun applies a result when the token is still the latest', () => {
    const prev = { 'step-2': { status: 'running' } }
    const payload = { status: 'done', data: { hash: 'new' }, view: { ok: 'paid' } }
    const after = settleRun(prev, 'step-2', 7, 7, payload)
    expect(after['step-2']).toEqual(payload)
    expect(after).not.toBe(prev)
  })

  it('settleRun discards a stale result or error from an invalidated run', () => {
    const prev = { 'step-1': { status: 'running' } }
    const staleSuccess = { status: 'done', data: { hash: 'stale' } }
    expect(settleRun(prev, 'step-2', 2, 3, staleSuccess)).toBe(prev)
    expect(settleRun(prev, 'step-2', 2, 3, staleSuccess)['step-2']).toBeUndefined()

    const staleError = { status: 'error', error: new Error('stale') }
    expect(settleRun(prev, 'step-2', 2, 3, staleError)).toBe(prev)
  })
})
