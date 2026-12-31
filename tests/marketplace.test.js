// Tests for the Marketplace tab (P1.T14): seed data integrity plus light
// wiring checks proving the tab is registered and shows the four labelled
// parts (what it is / how it was built / how to integrate / where to reach out).

import { describe, it, expect } from 'vitest'
import { readFileSync } from 'node:fs'
import { MARKETPLACE, MARKETPLACE_CHECKED } from '../src/pages/marketplace.js'

const read = (rel) => readFileSync(new URL(rel, import.meta.url), 'utf8')

function expectNonEmptyString(value, label) {
  expect(value, `${label} is missing`).toBeTypeOf('string')
  expect(value.trim().length > 0, `${label} is empty`).toBe(true)
}

const EXPECTED_REPOS = [
  'https://github.com/eleven-smg/trustlayer',
  'https://github.com/eleven-smg/guardrail',
  'https://github.com/eleven-smg/payperpage',
  'https://github.com/eleven-smg/telegram-stellar-pay',
  'https://github.com/eleven-smg/proof-of-impact',
  'https://github.com/Soro-merge/proofgate',
]

describe('MARKETPLACE seed data', () => {
  it('lists the six sibling hackathon products, exactly once each', () => {
    expect(MARKETPLACE.length).toBe(6)
    expect(MARKETPLACE.map((m) => m.repo).sort()).toEqual([...EXPECTED_REPOS].sort())
    expect(new Set(MARKETPLACE.map((m) => m.id)).size).toBe(6)
    expect(new Set(MARKETPLACE.map((m) => m.name)).size).toBe(6)
  })

  it('gives every listing the four parts, a quick start, a repo and an honesty note', () => {
    MARKETPLACE.forEach((item, i) => {
      for (const field of [
        'id',
        'name',
        'tag',
        'pricing',
        'by',
        'repo',
        'what',
        'built',
        'integrate',
        'quickstart',
        'reach',
        'reachUrl',
        'honesty',
      ]) {
        expectNonEmptyString(item[field], `MARKETPLACE[${i}].${field}`)
      }
    })
  })

  it('keeps every listing free', () => {
    MARKETPLACE.forEach((item, i) => {
      expect(item.pricing, `MARKETPLACE[${i}].pricing`).toBe('Free')
    })
  })

  it('uses https:// links only and points at real GitHub repos and issues', () => {
    MARKETPLACE.forEach((item, i) => {
      for (const field of ['repo', 'reachUrl', 'live']) {
        if (item[field] !== undefined) {
          expect(
            item[field].startsWith('https://'),
            `MARKETPLACE[${i}].${field} must start with https:// (got ${item[field]})`,
          ).toBe(true)
        }
      }
      expect(item.repo, `MARKETPLACE[${i}].repo`).toMatch(/^https:\/\/github\.com\/[^/]+\/[^/]+$/)
      expect(item.reachUrl, `MARKETPLACE[${i}].reachUrl`).toMatch(/^https:\/\/github\.com\/.+\/issues$/)
    })
  })

  it('has a real quick-start command (not a bare URL) and no placeholder text', () => {
    MARKETPLACE.forEach((item, i) => {
      const cmd = item.quickstart.trim()
      expect(cmd, `MARKETPLACE[${i}].quickstart is a bare URL`).not.toMatch(/^https?:\/\/\S+$/i)
      expect(/\s/.test(cmd), `MARKETPLACE[${i}].quickstart should be a command`).toBe(true)
      for (const field of ['what', 'built', 'integrate', 'quickstart', 'honesty']) {
        expect(item[field], `MARKETPLACE[${i}].${field} has placeholder text`).not.toMatch(
          /\b(TBD|TODO|FIXME|lorem ipsum)\b/i,
        )
      }
    })
  })

  it('records the date the listings were checked', () => {
    expect(MARKETPLACE_CHECKED).toMatch(/^\d{4}-\d{2}-\d{2}$/)
  })

  it('keeps quick-start commands PowerShell 5.1 safe (no POSIX-only &&)', () => {
    MARKETPLACE.forEach((item, i) => {
      expect(item.quickstart, `MARKETPLACE[${i}].quickstart contains &&`).not.toContain('&&')
    })
  })

  it('discloses listing ownership honestly (5 by eleven-smg, 1 by Soro-merge)', () => {
    const owners = MARKETPLACE.map((m) => m.by)
    expect(owners.filter((o) => o === 'eleven-smg')).toHaveLength(5)
    expect(owners.filter((o) => o === 'Soro-merge')).toHaveLength(1)
    const page = read('../src/pages/Marketplace.jsx')
    expect(page).toContain('five by')
    expect(page).toContain('eleven-smg')
    expect(page).toContain('Soro-merge')
    expect(page).toContain('static')
    expect(page).toContain('no accounts, checkout or payments')
  })
})

describe('Marketplace tab wiring', () => {
  it('registers a Marketplace tab and renders the Marketplace page', () => {
    const app = read('../src/App.jsx')
    expect(app).toContain("{ id: 'marketplace', label: 'Marketplace' }")
    expect(app).toContain("tab === 'marketplace' && <Marketplace />")
  })

  it('labels the four parts and the honest status on every card', () => {
    const page = read('../src/pages/Marketplace.jsx')
    for (const label of [
      'What it is',
      'How it was built',
      'How to integrate',
      'Where to reach out',
      'Honest status',
      'Quick start',
    ]) {
      expect(page, `label "${label}" missing`).toContain(label)
    }
    expect(page).toContain('<h1 className="page-title">Marketplace</h1>')
    expect(page).toContain('CopyButton')
  })

  it('reuses the shared copy control instead of duplicating clipboard code', () => {
    const showcase = read('../src/pages/Showcase.jsx')
    const marketplace = read('../src/pages/Marketplace.jsx')
    expect(showcase).toContain("from '../components/CopyButton.jsx'")
    expect(marketplace).toContain("from '../components/CopyButton.jsx'")
    expect(showcase).not.toContain('copyText')
    expect(marketplace).not.toContain('copyText')
  })
})
