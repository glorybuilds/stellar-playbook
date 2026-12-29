// Unit tests for src/handles/registry.js (P1.T04) — vitest, node environment.
//
// Storage note: registry.js persists registrations in window.localStorage.
// Node has no `window`, so both storage helpers throw internally and are
// caught inside registry.js itself — its documented in-memory fallback is
// what runs here. Vitest gives each test file a fresh module graph, so
// registrations made in this file never leak into other test files.

import { describe, it, expect } from 'vitest'
import {
  ADDRESS_RE,
  DOMAIN,
  MEMO_CHARSET,
  SEED_USERS,
  TAG_SUFFIX_CHARSET,
  generateOneTimeTag,
  getAllEntries,
  normalizeHandle,
  register,
  resolveHandle,
  reverseLookup,
  validateAccountId,
} from '../src/handles/registry.js'

const STELLA = SEED_USERS.find((u) => u.handle === 'stella')
const ORBITAL = SEED_USERS.find((u) => u.handle === 'orbitaldev')

// Deterministic, always-valid, never-colliding fixture addresses.
// A base-6 counter mapped onto the base32 digits 2-7 keeps every generated
// address inside ADDRESS_RE and unique for the whole file (seeds all contain
// letters outside "A" and outside 2-7, so they can never collide either).
let addrCounter = 0
function freshAddress() {
  addrCounter += 1
  const suffix = addrCounter
    .toString(6)
    .split('')
    .map((d) => '234567'[Number(d)])
    .join('')
  return 'G' + 'A'.repeat(55 - suffix.length) + suffix
}

describe('normalizeHandle', () => {
  it('rejects empty input', () => {
    expect(normalizeHandle('')).toEqual({ ok: false, error: 'Enter a username.' })
    expect(normalizeHandle('   ')).toEqual({ ok: false, error: 'Enter a username.' })
    expect(normalizeHandle(null)).toEqual({ ok: false, error: 'Enter a username.' })
    expect(normalizeHandle(undefined)).toEqual({ ok: false, error: 'Enter a username.' })
  })

  it('rejects "*" with a helpful message pointing at the bare username', () => {
    const res = normalizeHandle('stella*demo.stellarplaybook.dev')
    expect(res.ok).toBe(false)
    expect(res.error).toContain('*')
    expect(res.error).toContain('bare username')
  })

  it('rejects ">"', () => {
    const res = normalizeHandle('stella>')
    expect(res.ok).toBe(false)
    expect(res.error).toContain('>')
  })

  it('rejects embedded whitespace but trims surrounding whitespace', () => {
    expect(normalizeHandle('stella dev').ok).toBe(false)
    expect(normalizeHandle('stella\tdev').ok).toBe(false)
    expect(normalizeHandle('stella\ndev').ok).toBe(false)
    expect(normalizeHandle('  stella  ')).toEqual({ ok: true, value: 'stella' })
  })

  it('enforces the 64-character cap (64 ok, 65 rejected)', () => {
    expect(normalizeHandle('a'.repeat(64)).ok).toBe(true)
    const tooLong = normalizeHandle('a'.repeat(65))
    expect(tooLong.ok).toBe(false)
    expect(tooLong.error).toContain('64')
  })

  it('lowercases valid input', () => {
    expect(normalizeHandle('StellaDev')).toEqual({ ok: true, value: 'stelladev' })
  })
})

describe('validateAccountId', () => {
  it('rejects too-short and too-long strings', () => {
    expect(validateAccountId('G' + 'A'.repeat(54)).ok).toBe(false)
    expect(validateAccountId('G' + 'A'.repeat(56)).ok).toBe(false)
    expect(validateAccountId('').ok).toBe(false)
    expect(validateAccountId(null).ok).toBe(false)
  })

  it('rejects characters outside the base32 alphabet (0, 1, 8, 9)', () => {
    // 0/1/8/9 survive toUpperCase, so they are the real charset violations.
    for (const bad of ['0', '1', '8', '9']) {
      const res = validateAccountId('G' + 'A'.repeat(54) + bad)
      expect(res.ok, `G…${bad} tail must be rejected`).toBe(false)
      expect(res.error).toContain('56')
    }
  })

  it('accepts both seeded demo accountIds as valid fixtures', () => {
    expect(STELLA.accountId).toMatch(ADDRESS_RE)
    expect(ORBITAL.accountId).toMatch(ADDRESS_RE)
    expect(validateAccountId(STELLA.accountId)).toEqual({ ok: true, value: STELLA.accountId })
    expect(validateAccountId(ORBITAL.accountId)).toEqual({ ok: true, value: ORBITAL.accountId })
  })

  it('accepts a 56-char address whose only flaw is a lowercase "g", returning canonical uppercase', () => {
    // Lead spec expected strict rejection of a lowercase "g" prefix; the code
    // deliberately trims + uppercases BEFORE testing (same normalization
    // philosophy as normalizeHandle). The canonical uppercase form is what is
    // returned (and later stored/compared), so no lowercase value can leak in.
    // Flagged in the test report for the lead to confirm intent.
    const res = validateAccountId('g' + 'a'.repeat(55))
    expect(res.ok).toBe(true)
    expect(res.value).toBe('G' + 'A'.repeat(55))
  })
})

describe('register', () => {
  it('fails when the handle is already taken by a seeded demo user', () => {
    const res = register('stella', freshAddress())
    expect(res.ok).toBe(false)
    expect(res.error).toContain('stella')
    expect(res.error).toContain('seeded demo user')
  })

  it('fails when the G address already belongs to a seed handle (one-per-address rule)', () => {
    const res = register('freshname', STELLA.accountId)
    expect(res.ok).toBe(false)
    expect(res.error).toContain('already belongs to "stella"')
    expect(res.error).toContain('one handle per address')
  })

  it('succeeds for a fresh handle + fresh address and persists it (in-memory fallback)', () => {
    const accountId = freshAddress()
    const res = register('testpilot', accountId)
    expect(res.ok).toBe(true)
    expect(res.error).toBeUndefined()
    expect(res.entry).toEqual({
      handle: 'testpilot',
      accountId,
      createdAt: expect.any(Number),
      source: 'local',
    })
    expect(res.entry.createdAt).toBeGreaterThan(0)

    const all = getAllEntries()
    const stored = all.find((e) => e.handle === 'testpilot')
    expect(stored).toBeDefined()
    expect(stored.accountId).toBe(accountId)
    expect(stored.source).toBe('local')
    // Seeds always come first in the merged list.
    expect(all.slice(0, SEED_USERS.length)).toEqual(SEED_USERS)
  })

  it('then refuses to re-register the same handle (proof the entry persisted)', () => {
    const res = register('testpilot', freshAddress())
    expect(res.ok).toBe(false)
    expect(res.error).toContain('already registered in this browser')
  })

  it('refuses to hand a locally registered address to a second handle', () => {
    const taken = getAllEntries().find((e) => e.handle === 'testpilot')
    expect(taken).toBeDefined()
    const res = register('seconduser', taken.accountId)
    expect(res.ok).toBe(false)
    expect(res.error).toContain('already belongs to "testpilot"')
  })

  it('surfaces the underlying validation error for bad handle or bad address', () => {
    expect(register('bad*name', freshAddress()).error).toContain('*')
    expect(register('okname', 'tooshort').error).toContain('56')
    expect(register('', freshAddress()).error).toContain('Enter a username.')
  })
})

describe('resolveHandle', () => {
  it('resolves a bare seeded username with SEP-2 fields', () => {
    expect(resolveHandle('stella')).toEqual({
      ok: true,
      entry: {
        handle: 'stella',
        stellarAddress: `stella*${DOMAIN}`,
        account_id: STELLA.accountId,
        memo: '',
        memo_type: 'none',
        source: 'seed',
      },
    })
  })

  it('resolves a full name*domain address, case-insensitively', () => {
    const res = resolveHandle(`stella*${DOMAIN}`)
    expect(res.ok).toBe(true)
    expect(res.entry.handle).toBe('stella')
    expect(res.entry.account_id).toBe(STELLA.accountId)

    const upper = resolveHandle('STELLA*DEMO.StellarPlaybook.dev')
    expect(upper.ok).toBe(true)
    expect(upper.entry.account_id).toBe(STELLA.accountId)
  })

  it('answers other domains honestly (this demo registry only serves its own)', () => {
    const res = resolveHandle('stella*example.com')
    expect(res.ok).toBe(false)
    expect(res.error).toContain(DOMAIN)
    expect(res.error).toContain('federation')
  })

  it('reports unknown handles', () => {
    const res = resolveHandle('nosuchuser')
    expect(res.ok).toBe(false)
    expect(res.error).toContain('nosuchuser')
    expect(res.error).toContain('not registered')
  })

  it('rejects empty input', () => {
    expect(resolveHandle('').ok).toBe(false)
    expect(resolveHandle(null).ok).toBe(false)
  })
})

describe('reverseLookup', () => {
  it('flags malformed input as { found: false, reason: "malformed" }', () => {
    for (const bad of ['not-an-address', 'G' + 'A'.repeat(54), 'gshort', '']) {
      const res = reverseLookup(bad)
      expect(res.found, JSON.stringify(bad)).toBe(false)
      expect(res.reason).toBe('malformed')
      expect(res.handle).toBeUndefined()
    }
  })

  it('reports a valid but unregistered address as { found: false, reason: "unknown" }', () => {
    const addr = freshAddress()
    const res = reverseLookup(addr)
    expect(res.found).toBe(false)
    expect(res.reason).toBe('unknown')
    expect(res.address).toBe(addr)
    expect(res.handle).toBeUndefined()
  })

  it('maps a seeded address back to its verified handle', () => {
    const res = reverseLookup(ORBITAL.accountId)
    expect(res.found).toBe(true)
    expect(res.handle).toBe('orbitaldev')
    expect(res.stellarAddress).toBe(`orbitaldev*${DOMAIN}`)
    expect(res.accountId).toBe(ORBITAL.accountId)
    expect(res.source).toBe('seed')
  })
})

describe('generateOneTimeTag', () => {
  it('fails for an unknown handle', () => {
    const res = generateOneTimeTag('nosuchuser')
    expect(res.ok).toBe(false)
    expect(res.error).toContain('not registered')
  })

  it('issues fresh tags for stella in the lookalike-free suffix alphabet, with an 8-char memo', () => {
    // Regex derived from TAG_SUFFIX_CHARSET itself — no hardcoded assumptions
    // about which lookalike characters were removed.
    expect(TAG_SUFFIX_CHARSET).not.toMatch(/[lo01]/) // lookalike-free by design
    const tagRe = new RegExp(
      `^otp-[${TAG_SUFFIX_CHARSET}]{6}\\.stella\\*${DOMAIN.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`,
    )

    const first = generateOneTimeTag('stella')
    expect(first.ok).toBe(true)
    expect(first.handle).toBe('stella')
    expect(first.accountId).toBe(STELLA.accountId)
    expect(first.tag).toMatch(tagRe)
    expect(first.memoType).toBe('text')
    expect(first.memo).toHaveLength(8)
    for (const ch of first.memo) expect(MEMO_CHARSET).toContain(ch)

    const second = generateOneTimeTag('stella')
    expect(second.ok).toBe(true)
    expect(second.tag).toMatch(tagRe)
    expect(second.tag).not.toBe(first.tag) // single-use: a fresh tag each call
  })
})
