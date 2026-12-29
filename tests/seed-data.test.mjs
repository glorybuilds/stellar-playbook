// Unit tests for src/pages/seed.js (P1.T05, P1.T06) — data integrity only.
//
// NOTE on fields: SHOWCASE entries carry `name` + `snippet`; OPPORTUNITIES
// entries carry `title` + `cta`. The "same field checks" are therefore
// applied to the fields each array actually defines.

import { describe, it, expect } from 'vitest'
import { SHOWCASE, OPPORTUNITIES } from '../src/pages/seed.js'

function expectNonEmptyString(value, label) {
  expect(value, `${label} is missing`).toBeTypeOf('string')
  expect(value.trim().length > 0, `${label} is empty`).toBe(true)
}

describe('SHOWCASE seed data', () => {
  it('has at least 4 entries', () => {
    expect(SHOWCASE.length).toBeGreaterThanOrEqual(4)
  })

  it('gives every entry non-empty id/tag/name/what/url/snippet', () => {
    SHOWCASE.forEach((entry, i) => {
      for (const field of ['id', 'tag', 'name', 'what', 'url', 'snippet']) {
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
})

describe('OPPORTUNITIES seed data', () => {
  it('has at least 4 entries', () => {
    expect(OPPORTUNITIES.length).toBeGreaterThanOrEqual(4)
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
})
