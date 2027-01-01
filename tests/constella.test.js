// Core product checks for Constella / Stellar Commons.
//
// These are the discoverable, top-level assertions a reviewer runs first:
// package + page identity, the five tabs and brand button, the five lessons,
// the payment code panel, validators, explorer URL, seed data, Marketplace
// listings, and the required docs/tour/README files.
//
// Everything here reads real files or imports real modules — no invented
// values, no network, no browser.

import { describe, it, expect } from 'vitest'
import { existsSync, readFileSync, statSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { LESSONS } from '../src/lesson/lessons.js'
import { lesson1 } from '../src/lesson/lesson1.js'

import { explorerTxUrl } from '../src/lesson/stellar.js'
import { validateAmount, validateMemo } from '../src/lesson/validate.js'
import { SHOWCASE, OPPORTUNITIES } from '../src/pages/seed.js'
import { MARKETPLACE } from '../src/pages/marketplace.js'

const root = (rel) => fileURLToPath(new URL(rel, import.meta.url))
const read = (rel) => readFileSync(root(rel), 'utf8')

describe('Constella / Stellar Commons identity', () => {
  it('package.json is named constella-stellar-commons', () => {
    const pkg = JSON.parse(read('../package.json'))
    expect(pkg.name).toBe('constella-stellar-commons')
  })

  it('index.html title contains "Constella / Stellar Commons"', () => {
    const html = read('../index.html')
    const match = html.match(/<title>([^<]+)<\/title>/)
    expect(match, 'index.html has no <title>').not.toBeNull()
    expect(match[1]).toContain('Constella / Stellar Commons')
  })

  it('App.jsx registers all five tabs (Learn, Showcase, Marketplace, Handles (demo), Opportunities) and renders each page', () => {
    const app = read('../src/App.jsx')
    for (const [id, label] of [
      ['learn', 'Learn'],
      ['showcase', 'Showcase'],
      ['marketplace', 'Marketplace'],
      ['handles', 'Handles (demo)'],
      ['opportunities', 'Opportunities'],
    ]) {
      expect(app, `tab entry for ${label} missing`).toContain(`{ id: '${id}', label: '${label}' }`)
    }
    // Each tab id is wired to a rendered page component.
    expect(app).toContain("tab === 'learn' && <LessonPage />")
    expect(app).toContain("tab === 'showcase' && <Showcase />")
    expect(app).toContain("tab === 'marketplace' && <Marketplace />")
    expect(app).toContain("tab === 'handles' && <HandleDemo />")
    expect(app).toContain("tab === 'opportunities' && <Opportunities />")
  })

  it('App.jsx has a brand button that returns to Home', () => {
    const app = read('../src/App.jsx')
    expect(app).toContain('className="brand"')
    expect(app).toContain("onClick={() => go('home')}")
    expect(app).toContain('Constella / Stellar Commons')
    expect(app).toContain("tab === 'home' && <Home go={go} />")
  })
})

describe('Lessons', () => {
  it('ships five lessons numbered 1, 2, 3, 4 and 5 with unique ids (3 classic + 2 Soroban contracts)', () => {
    expect(LESSONS).toHaveLength(5)
    const ids = LESSONS.map((l) => l.id)
    expect(ids).toEqual(['lesson-1', 'lesson-2', 'lesson-3', 'lesson-4', 'lesson-5'])
    expect(new Set(ids).size).toBe(5)
  })

  it('every lesson step has non-empty id, title, explain, code and a run function', () => {
    for (const lesson of LESSONS) {
      expect(lesson.steps.length).toBeGreaterThan(0)
      for (const step of lesson.steps) {
        const where = `${lesson.id}/${step.id}`
        expect(typeof step.id, `${where} id`).toBe('string')
        expect(step.id.trim().length, `${where} id empty`).toBeGreaterThan(0)
        expect(typeof step.title, `${where} title`).toBe('string')
        expect(step.title.trim().length, `${where} title empty`).toBeGreaterThan(0)
        expect(typeof step.explain, `${where} explain`).toBe('string')
        expect(step.explain.trim().length, `${where} explain empty`).toBeGreaterThan(0)
        expect(typeof step.code, `${where} code`).toBe('string')
        expect(step.code.trim().length, `${where} code empty`).toBeGreaterThan(0)
        expect(typeof step.run, `${where} run must be a function`).toBe('function')
      }
    }
  })

  it('Lesson 1 payment step code uses Operation.payment with amount 10 and signs locally with the secret', () => {
    const paymentStep = lesson1.steps.find((s) => s.code.includes('Operation.payment'))
    expect(paymentStep, 'Lesson 1 has no step whose code calls Operation.payment').toBeDefined()
    expect(paymentStep.code).toContain('Operation.payment')
    expect(paymentStep.code).toMatch(/amount:\s*'10'/)
    expect(paymentStep.code).toContain('tx.sign(Keypair.fromSecret(secret))')
  })
})

describe('Explorer URL', () => {
  it('explorerTxUrl builds https://testnet.steexp.com/tx/<hash>', () => {
    const hash = 'abc123def456'
    expect(explorerTxUrl(hash)).toBe(`https://testnet.steexp.com/tx/${hash}`)
    expect(explorerTxUrl('deadbeef')).toMatch(/^https:\/\/testnet\.steexp\.com\/tx\/[0-9a-f]+$/)
  })
})

describe('Input validators', () => {
  it('validateAmount accepts valid positive amounts and rejects invalid values', () => {
    for (const good of ['10', '25', '0.5', '0.0000001', ' 12.5 ']) {
      const res = validateAmount(good)
      expect(res.ok, `expected ${JSON.stringify(good)} to be accepted`).toBe(true)
      expect(res.value.length).toBeGreaterThan(0)
    }
    for (const bad of ['', '0', '-5', 'abc', '1.12345678', '1e3']) {
      const res = validateAmount(bad)
      expect(res.ok, `expected ${JSON.stringify(bad)} to be rejected`).toBe(false)
      expect(res.error).toBeTruthy()
    }
  })

  it('validateMemo accepts a non-empty memo up to 28 bytes and rejects empty or oversized values', () => {
    const ok = validateMemo('invoice-2026-001')
    expect(ok).toEqual({ ok: true, value: 'invoice-2026-001' })
    expect(validateMemo('a'.repeat(28)).ok).toBe(true)
    expect(validateMemo('é'.repeat(14)).ok).toBe(true) // 28 UTF-8 bytes

    for (const bad of ['', '   ', null, undefined]) {
      const res = validateMemo(bad)
      expect(res.ok).toBe(false)
      expect(res.error).toBeTruthy()
    }
    expect(validateMemo('a'.repeat(29)).ok).toBe(false)
    expect(validateMemo('é'.repeat(15)).ok).toBe(false) // 30 UTF-8 bytes
  })
})

describe('Showcase and Opportunities data', () => {
  it('SHOWCASE has at least 8 https entries with unique ids', () => {
    expect(SHOWCASE.length).toBeGreaterThanOrEqual(8)
    for (const entry of SHOWCASE) {
      expect(entry.url.startsWith('https://'), `${entry.id} url must be https`).toBe(true)
      expect(entry.name.trim().length).toBeGreaterThan(0)
    }
    expect(new Set(SHOWCASE.map((e) => e.id)).size).toBe(SHOWCASE.length)
  })

  it('OPPORTUNITIES is non-empty with https links', () => {
    expect(OPPORTUNITIES.length).toBeGreaterThan(0)
    for (const entry of OPPORTUNITIES) {
      expect(entry.url.startsWith('https://'), `${entry.id} url must be https`).toBe(true)
      expect(entry.title.trim().length).toBeGreaterThan(0)
    }
  })
})

describe('Marketplace listings', () => {
  it('MARKETPLACE has 6 all-Free listings with the four parts, quickstart and GitHub repo links', () => {
    expect(MARKETPLACE).toHaveLength(6)
    for (const item of MARKETPLACE) {
      expect(item.pricing, `${item.id} must be Free`).toBe('Free')
      // Four parts: what it is, how it was built, how to integrate, where to reach out.
      for (const field of ['what', 'built', 'integrate', 'reach']) {
        expect(typeof item[field], `${item.id}.${field}`).toBe('string')
        expect(item[field].trim().length, `${item.id}.${field} empty`).toBeGreaterThan(0)
      }
      expect(item.quickstart.trim().length, `${item.id}.quickstart empty`).toBeGreaterThan(0)
      expect(item.repo, `${item.id}.repo`).toMatch(/^https:\/\/github\.com\/[^/]+\/[^/]+$/)
      expect(item.reachUrl, `${item.id}.reachUrl`).toMatch(/^https:\/\/github\.com\/.+\/issues$/)
    }
  })
})

describe('Docs, tour and README', () => {
  it('docs/FEATURE-GUIDE.md and docs/tour/onboarding.html exist and are non-empty', () => {
    const guide = root('../docs/FEATURE-GUIDE.md')
    const tour = root('../docs/tour/onboarding.html')
    expect(existsSync(guide), 'docs/FEATURE-GUIDE.md is missing').toBe(true)
    expect(existsSync(tour), 'docs/tour/onboarding.html is missing').toBe(true)
    expect(statSync(guide).size).toBeGreaterThan(500)
    expect(statSync(tour).size).toBeGreaterThan(1000)
    const guideText = readFileSync(guide, 'utf8')
    const tourText = readFileSync(tour, 'utf8')
    expect(guideText).toContain('Constella / Stellar Commons')
    expect(tourText).toContain('Constella / Stellar Commons')
  })

  it('README mentions Marketplace and does not point at a private local path', () => {
    const readme = read('../README.md')
    expect(readme).toMatch(/Marketplace/)
    expect(readme).toContain('Constella / Stellar Commons')
    expect(readme).not.toContain('C:\\Users\\Devine')
    expect(readme).not.toMatch(/eight real testnet projects/i)
  })

  it('ships docs/EVIDENCE.md as the unified evidence pack', () => {
    const evidence = root('../docs/EVIDENCE.md')
    expect(existsSync(evidence), 'docs/EVIDENCE.md is missing').toBe(true)
    expect(statSync(evidence).size).toBeGreaterThan(800)
  })
})
