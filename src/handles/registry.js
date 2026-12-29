// Verified Handles — Phase 1 client-side demo registry.
//
// HONEST SCOPE: nothing in this file is on-chain or server-backed. It simulates
// the lookup layer of Stellar's SEP-2 federation standard
// (https://github.com/stellar/stellar-protocol/blob/master/ecosystem/sep-0002.md)
// inside the browser: addresses look like `username*domain`, a wallet resolves
// them via the domain's /.well-known/stellar.toml FEDERATION_SERVER, and a
// reverse lookup maps an account ID back to a handle.
//
// Phase 2 (see project-memory/BACKLOG.md B3/B4) replaces the lookup functions
// below with real HTTP calls to a live FEDERATION_SERVER. The shapes returned
// here intentionally mirror the SEP-2 federation response fields
// (account_id, memo, memo_type) so that swap is small.

import { StrKey } from '@stellar/stellar-sdk'

// The demo domain this "registry" serves. Phase 2: your real domain + server.
export const DOMAIN = 'demo.stellarplaybook.dev'

// Stellar account IDs: 56 chars, capital G then the base32 alphabet (A–Z, 2–7).
export const ADDRESS_RE = /^G[A-Z2-7]{55}$/

// Full validity check: right shape AND a correct StrKey CRC16 checksum.
// A regex alone would accept typo'd addresses with one wrong character —
// exactly the kind of mistake an anti-spoof tool must catch.
export function isValidAddress(value) {
  return typeof value === 'string' && ADDRESS_RE.test(value) && StrKey.isValidEd25519PublicKey(value)
}

// Memo strings use the base32 alphabet (same family as Stellar addresses).
export const MEMO_CHARSET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567'
// One-time tag suffix: lowercase, lookalike chars (l, 1, o, 0) removed.
export const TAG_SUFFIX_CHARSET = 'abcdefghjkmnpqrstuvwxyz23456789'

// Seeded demo users. The G… keys below are checksum-valid Stellar public keys
// generated for this demo (their secret keys were discarded) — they are not
// funded accounts, hold no XLM, and exist only so you can try resolve /
// reverse-verify immediately. The UI labels them "Demo users — not real accounts".
export const SEED_USERS = [
  {
    handle: 'stella',
    accountId: 'GCEXPUUKTW2MPNQLAK2WITHWSRQTIC7PKKVZHDRH6ODLZCDMZ75WOZKX',
    createdAt: 0,
    source: 'seed',
  },
  {
    handle: 'orbitaldev',
    accountId: 'GCBTK73THEBX5LNNSO4WM5ITJFTXGCN6UIY7BUBV6UX2OJL2KG5U7OV2',
    createdAt: 0,
    source: 'seed',
  },
]

// User registrations live in localStorage (this browser only). If storage is
// unavailable (strict privacy mode, file://), fall back to in-memory.
const STORAGE_KEY = 'stellarplaybook.handles.v1'
let memoryStore = null

function readStoredRaw() {
  try {
    return window.localStorage.getItem(STORAGE_KEY)
  } catch {
    return null
  }
}

// Only validated entries survive a load; corrupt data is dropped, not trusted.
export function loadUserEntries() {
  const fallback = () => (memoryStore ? memoryStore.slice() : [])
  try {
    const raw = readStoredRaw()
    if (!raw) return fallback()
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return fallback()
    const seen = new Set()
    const out = []
    for (const e of parsed) {
      if (!e || typeof e !== 'object') continue
      if (typeof e.handle !== 'string' || !e.handle) continue
      if (!isValidAddress(e.accountId)) continue
      if (seen.has(e.handle)) continue
      seen.add(e.handle)
      out.push({ handle: e.handle, accountId: e.accountId, createdAt: e.createdAt, source: 'local' })
    }
    return out
  } catch {
    return fallback()
  }
}

export function saveUserEntries(entries) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(entries))
  } catch {
    memoryStore = entries.slice()
  }
}

// Seeds first, then this browser's registrations. Uniqueness is checked here.
export function getAllEntries() {
  return SEED_USERS.concat(loadUserEntries())
}

// SEP-2 usernames: no '*', no '>', no whitespace; normalized to lowercase.
export function normalizeHandle(raw) {
  const value = String(raw ?? '').trim().toLowerCase()
  if (!value) return { ok: false, error: 'Enter a username.' }
  if (value.includes('*')) {
    return { ok: false, error: 'Usernames cannot contain "*" — enter the bare username; the *domain is added automatically.' }
  }
  if (value.includes('>')) {
    return { ok: false, error: 'Usernames cannot contain ">".' }
  }
  if (/\s/.test(value)) {
    return { ok: false, error: 'Usernames cannot contain spaces or other whitespace.' }
  }
  if (value.length > 64) {
    return { ok: false, error: 'Keep usernames to 64 characters or fewer.' }
  }
  return { ok: true, value }
}

export function validateAccountId(raw) {
  const value = String(raw ?? '').trim().toUpperCase()
  if (!ADDRESS_RE.test(value)) {
    return { ok: false, error: 'Stellar account IDs are 56 characters starting with "G" (uppercase A–Z and 2–7 only).' }
  }
  if (!StrKey.isValidEd25519PublicKey(value)) {
    return {
      ok: false,
      error: 'That address fails Stellar\'s built-in checksum — one or more characters are wrong or swapped. Copy it again from the wallet; a typo\'d address can never be a real account.',
    }
  }
  return { ok: true, value }
}

// Register a handle. Returns { ok, entry } or { ok: false, error }.
// Enforces unique handles AND one handle per address — an address claiming two
// handles would make reverse verification ambiguous.
export function register(rawHandle, rawAccountId) {
  const h = normalizeHandle(rawHandle)
  if (!h.ok) return { ok: false, error: h.error }
  const a = validateAccountId(rawAccountId)
  if (!a.ok) return { ok: false, error: a.error }

  const all = getAllEntries()
  const nameClash = all.find((e) => e.handle === h.value)
  if (nameClash) {
    return {
      ok: false,
      error:
        nameClash.source === 'seed'
          ? `"${h.value}" is taken by a seeded demo user. Try another username.`
          : `"${h.value}" is already registered in this browser. Try another username.`,
    }
  }
  const addrClash = all.find((e) => e.accountId === a.value)
  if (addrClash) {
    return {
      ok: false,
      error: `This address already belongs to "${addrClash.handle}" — one handle per address keeps verification unambiguous.`,
    }
  }

  const entry = { handle: h.value, accountId: a.value, createdAt: Date.now(), source: 'local' }
  const stored = loadUserEntries()
  stored.push(entry)
  saveUserEntries(stored)
  return { ok: true, entry }
}

// Handle → account. Accepts a bare username or a full name*domain address.
// Returns { ok, entry } (entry carries SEP-2-style fields) or { ok, error }.
export function resolveHandle(input) {
  const raw = String(input ?? '').trim()
  if (!raw) return { ok: false, error: 'Enter a handle — a username or a full name*domain address.' }
  let name = raw.toLowerCase()
  if (raw.includes('*')) {
    const starAt = raw.indexOf('*')
    const left = raw.slice(0, starAt).trim().toLowerCase()
    const domain = raw.slice(starAt + 1).trim().toLowerCase()
    if (!left) return { ok: false, error: 'Enter the username before the "*".' }
    if (domain !== DOMAIN) {
      return { ok: false, error: `This demo registry only serves *${DOMAIN}. Other domains need a live federation query (Phase 2).` }
    }
    name = left
  }
  const entry = getAllEntries().find((e) => e.handle === name)
  if (!entry) return { ok: false, error: `"${name}*${DOMAIN}" is not registered in this demo registry.` }
  return {
    ok: true,
    entry: {
      handle: entry.handle,
      stellarAddress: `${entry.handle}*${DOMAIN}`,
      account_id: entry.accountId,
      memo: '',
      memo_type: 'none',
      source: entry.source,
    },
  }
}

// Account → handle (the anti-spoof core).
// found === true  → the address has a verified handle in this demo registry.
// found === false → 'malformed' (not a valid G… address) or 'unknown'
//                   (valid address, but anonymous here).
export function reverseLookup(rawAccountId) {
  const a = validateAccountId(rawAccountId)
  if (!a.ok) return { found: false, reason: 'malformed', error: a.error }
  const entry = getAllEntries().find((e) => e.accountId === a.value)
  if (!entry) return { found: false, reason: 'unknown', address: a.value }
  return {
    found: true,
    handle: entry.handle,
    stellarAddress: `${entry.handle}*${DOMAIN}`,
    accountId: entry.accountId,
    source: entry.source,
  }
}

// One-time tag (lite, Phase-2 of B4): a fresh, single-use sub-identifier for
// one payment. On a real federation server, resolving the tag once returns the
// account + memo and then expires — the per-payment memo scheme exchanges use.
export function generateOneTimeTag(handleInput) {
  const res = resolveHandle(handleInput)
  if (!res.ok) return { ok: false, error: res.error }
  const suffix = randomString(6, TAG_SUFFIX_CHARSET)
  const memo = randomString(8, MEMO_CHARSET)
  return {
    ok: true,
    handle: res.entry.handle,
    accountId: res.entry.account_id,
    tag: `otp-${suffix}.${res.entry.handle}*${DOMAIN}`,
    memo,
    memoType: 'text',
  }
}

function randomString(len, charset) {
  const bytes = new Uint32Array(len)
  if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
    crypto.getRandomValues(bytes)
  } else {
    for (let i = 0; i < len; i++) bytes[i] = Math.floor(Math.random() * 0x100000000)
  }
  let out = ''
  for (let i = 0; i < len; i++) out += charset[bytes[i] % charset.length]
  return out
}
