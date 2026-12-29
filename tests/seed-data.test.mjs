// Unit tests for src/pages/seed.js (P1.T05, P1.T06) — data integrity only.
//
// NOTE on fields: SHOWCASE entries carry `name` + `snippet` + `snippetNote`;
// OPPORTUNITIES entries carry `title` + `cta`. The "same field checks" are
// therefore applied to the fields each array actually defines.

import { describe, it, expect } from 'vitest'
import { SHOWCASE, OPPORTUNITIES } from '../src/pages/seed.js'

function expectNonEmptyString(value, label) {
  expect(value, `${label} is missing`).toBeTypeOf('string')
  expect(value.trim().length > 0, `${label} is empty`).toBe(true)
}

// Normalize for duplicate/overlap checks: trim, lowercase host+path, drop trailing slash.
function normalizeUrl(url) {
  return url.trim().toLowerCase().replace(/\/+$/, '')
}

describe('SHOWCASE seed data', () => {
  it('has at least 8 entries', () => {
    expect(SHOWCASE.length).toBeGreaterThanOrEqual(8)
  })

  it('gives every entry non-empty id/tag/name/what/url/snippet/snippetNote', () => {
    SHOWCASE.forEach((entry, i) => {
      for (const field of ['id', 'tag', 'name', 'what', 'url', 'snippet', 'snippetNote']) {
        expectNonEmptyString(entry[field], `SHOWCASE[${i}].${field}`)
      }
    })
  })

  it('uses https:// urls only', () => {
    SHOWCASE.forEach((entry, i) => {
      expect(
        entry.url.startsWith('https://'),
        `SHOWCASE[${i}].url must start with https:// (got ${entry.url})`,
      ).toBe(true)
    })
  })

  it('has no duplicate ids', () => {
    expect(new Set(SHOWCASE.map((e) => e.id)).size).toBe(SHOWCASE.length)
  })

  it('has no duplicate urls', () => {
    const urls = SHOWCASE.map((e) => normalizeUrl(e.url))
    expect(new Set(urls).size).toBe(SHOWCASE.length)
  })

  it('gives every entry a real snippet, not just a bare URL', () => {
    SHOWCASE.forEach((entry, i) => {
      const snippet = entry.snippet.trim()
      expect(snippet, `SHOWCASE[${i}].snippet is just a URL`).not.toMatch(/^https?:\/\/\S+$/i)
      expect(snippet, `SHOWCASE[${i}].snippet is identical to its url`).not.toBe(entry.url.trim())
      expect(
        /\s/.test(snippet),
        `SHOWCASE[${i}].snippet should be a command or code snippet (contains whitespace)`,
      ).toBe(true)
    })
  })
})

describe('OPPORTUNITIES seed data', () => {
  it('has at least 8 entries', () => {
    expect(OPPORTUNITIES.length).toBeGreaterThanOrEqual(8)
  })

  it('gives every entry non-empty id/tag/title/what/url/cta', () => {
    OPPORTUNITIES.forEach((entry, i) => {
      for (const field of ['id', 'tag', 'title', 'what', 'url', 'cta']) {
        expectNonEmptyString(entry[field], `OPPORTUNITIES[${i}].${field}`)
      }
    })
  })

  it('uses https:// urls only', () => {
    OPPORTUNITIES.forEach((entry, i) => {
      expect(
        entry.url.startsWith('https://'),
        `OPPORTUNITIES[${i}].url must start with https:// (got ${entry.url})`,
      ).toBe(true)
    })
  })

  it('has no duplicate ids', () => {
    expect(new Set(OPPORTUNITIES.map((e) => e.id)).size).toBe(OPPORTUNITIES.length)
  })

  it('has no duplicate urls', () => {
    const urls = OPPORTUNITIES.map((e) => normalizeUrl(e.url))
    expect(new Set(urls).size).toBe(OPPORTUNITIES.length)
  })
})

describe('SHOWCASE and OPPORTUNITIES together', () => {
  it('share no urls between the two arrays', () => {
    const showcaseUrls = new Set(SHOWCASE.map((e) => normalizeUrl(e.url)))
    const overlap = OPPORTUNITIES.map((e) => e.url).filter((url) => showcaseUrls.has(normalizeUrl(url)))
    expect(overlap, `URLs listed in both SHOWCASE and OPPORTUNITIES: ${overlap.join(', ')}`).toEqual([])
  })
})
