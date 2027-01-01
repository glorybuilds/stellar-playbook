// Static checks on the lesson content + progress helpers.
// Network calls live in stellar.js and are exercised for real by
// scripts/testnet-smoke.mjs and scripts/lesson2-smoke.mjs; here we make sure
// every step is well-formed and every "Show me the code" panel actually shows
// the SDK calls that step performs.

import { describe, it, expect } from 'vitest'
import { LESSONS } from '../src/lesson/lessons.js'
import { lesson1 } from '../src/lesson/lesson1.js'
import { lesson2, ASSET_CODE } from '../src/lesson/lesson2.js'
import { lesson3 } from '../src/lesson/lesson3.js'
import { lesson4, MINT_AMOUNT } from '../src/lesson/lesson4.js'
import { lesson5, CERT_CONTRACT_ID } from '../src/lesson/lesson5.js'
import { lesson5, CERT_CONTRACT_ID } from '../src/lesson/lesson5.js'
import {
  clearAllProgress,
  completedLessonCount,
  isLessonCompleted,
  loadProgress,
} from '../src/lesson/progress.js'

describe('lessons structure', () => {
  it('ships five lessons numbered 1, 2, 3, 4 and 5 with unique ids', () => {
    expect(LESSONS.map((l) => l.id)).toEqual([
      'lesson-1',
      'lesson-2',
      'lesson-3',
      'lesson-4',
      'lesson-5',
    ])
    expect(LESSONS.map((l) => l.number)).toEqual([1, 2, 3, 4, 5])
    expect(new Set(LESSONS.map((l) => l.id)).size).toBe(LESSONS.length)
  })

  it('every lesson has a title, summary and at least four runnable steps', () => {
    for (const lesson of LESSONS) {
      expect(lesson.title.trim().length).toBeGreaterThan(0)
      expect(lesson.summary.trim().length).toBeGreaterThan(0)
      expect(lesson.steps.length).toBeGreaterThanOrEqual(4)
    }
  })

  it('every step has id, title, explain, a real code snippet and a run function', () => {
    for (const lesson of LESSONS) {
      const ids = new Set()
      for (const step of lesson.steps) {
        expect(step.id, `${lesson.id} step id`).toBeTypeOf('string')
        expect(ids.has(step.id), `${lesson.id} duplicate step id ${step.id}`).toBe(false)
        ids.add(step.id)
        expect(step.title.trim().length).toBeGreaterThan(0)
        expect(step.explain.trim().length).toBeGreaterThan(40)
        expect(step.code.trim().length).toBeGreaterThan(40)
        expect(typeof step.run).toBe('function')
      }
    }
  })

  it('step ids are unique across lessons too', () => {
    const all = LESSONS.flatMap((l) => l.steps.map((s) => `${l.id}/${s.id}`))
    expect(new Set(all).size).toBe(all.length)
  })
})

describe('Lesson 1 code panels match what the step runs', () => {
  const byId = (id) => lesson1.steps.find((s) => s.id === id)

  it('has the four payment steps in order', () => {
    expect(lesson1.steps.map((s) => s.id)).toEqual(['step-1', 'step-2', 'step-3', 'step-4'])
  })

  it('shows Keypair.random in step 1, Friendbot in step 2, payment + sign in step 3, explorer in step 4', () => {
    expect(byId('step-1').code).toContain('Keypair.random()')
    expect(byId('step-2').code).toContain('friendbot.stellar.org')
    expect(byId('step-3').code).toContain('Operation.payment')
    expect(byId('step-3').code).toContain('tx.sign(')
    expect(byId('step-3').code).toContain('server.submitTransaction(tx)')
    expect(byId('step-4').code).toContain('testnet.steexp.com/tx/')
  })

  it('step 4 verifies the transaction on Horizon instead of an opaque explorer probe', () => {
    const step4 = byId('step-4')
    expect(step4.code).toContain('horizon-testnet.stellar.org/transactions/')
    expect(step4.code).toContain('record.successful')
  })
})

describe('Lesson 2 — issue your own asset', () => {
  const byId = (id) => lesson2.steps.find((s) => s.id === id)

  it('has five steps covering both accounts, funding, trustline, issuance, balance', () => {
    expect(lesson2.steps).toHaveLength(5)
    expect(lesson2.steps.map((s) => s.id)).toEqual([
      'step-1',
      'step-2',
      'step-3',
      'step-4',
      'step-5',
    ])
  })

  it('uses a valid 4-character asset code', () => {
    expect(ASSET_CODE).toBe('PLAY')
    expect(ASSET_CODE).toMatch(/^[A-Za-z0-9]{4,12}$/)
  })

  it('shows two keypairs, two Friendbot funds, changeTrust, an issuance payment and a balance read', () => {
    expect(byId('step-1').code).toContain('Keypair.random()')
    expect(byId('step-1').code.match(/Keypair\.random\(\)/g)).toHaveLength(2)
    expect(byId('step-2').code).toContain('friendbot.stellar.org')
    expect(byId('step-2').code.match(/await fund\(/g)).toHaveLength(2)
    expect(byId('step-3').code).toContain('Operation.changeTrust')
    expect(byId('step-3').code).toContain(`new Asset('${ASSET_CODE}'`)
    expect(byId('step-4').code).toContain('Operation.payment')
    expect(byId('step-4').code).toContain("amount: '1000'")
    expect(byId('step-5').code).toContain('server.loadAccount')
    expect(byId('step-5').code).toContain('account.balances.find')
  })
})

describe('Lesson 3 — pay with a memo', () => {
  const byId = (id) => lesson3.steps.find((s) => s.id === id)

  it('has four steps, with editable amount + memo inputs only on step 3', () => {
    expect(lesson3.steps).toHaveLength(4)
    expect(byId('step-3').inputs.map((i) => i.id)).toEqual(['amount', 'memo'])
    expect(byId('step-3').inputs[0].defaultValue).toBe('25')
    expect(byId('step-3').inputs[1].defaultValue).toBe('invoice-2026-001')
    expect(byId('step-3').inputs[1].maxLength).toBe(28) // Stellar text memo limit
    expect(byId('step-1').inputs).toBeUndefined()
  })

  it('shows Memo.text + addMemo in step 3 and the Horizon memo read in step 4', () => {
    expect(byId('step-3').code).toContain('Memo.text(memo)')
    expect(byId('step-3').code).toContain('.addMemo(')
    expect(byId('step-3').code).toContain('Operation.payment')
    expect(byId('step-4').code).toContain('server')
    expect(byId('step-4').code).toContain('.transaction(txHash)')
    expect(byId('step-4').code).toContain('record.memo')
  })
})

describe('Lesson 4 — Soroban Stellar Asset Contract', () => {
  const byId = (id) => lesson4.steps.find((s) => s.id === id)

  it('has five steps: keys, funding, trustline, deploy SAC, mint + read', () => {
    expect(lesson4.steps).toHaveLength(5)
    expect(lesson4.steps.map((s) => s.id)).toEqual([
      'step-1',
      'step-2',
      'step-3',
      'step-4',
      'step-5',
    ])
    expect(lesson4.number).toBe(4)
  })

  it('shows the real Soroban SDK calls in the code panels', () => {
    expect(byId('step-1').code).toContain('Keypair.random()')
    expect(byId('step-3').code).toContain('Operation.changeTrust')
    expect(byId('step-4').code).toContain('Operation.createStellarAssetContract')
    expect(byId('step-4').code).toContain('server.prepareTransaction(tx)')
    expect(byId('step-4').code).toContain('server.sendTransaction(prepared)')
    expect(byId('step-4').code).toContain('asset.contractId(Networks.TESTNET)')
    expect(byId('step-5').code).toContain('Operation.invokeContractFunction')
    expect(byId('step-5').code).toContain("function: 'mint'")
    expect(byId('step-5').code).toContain('server.simulateTransaction(call)')
    expect(byId('step-5').code).toContain('scValToNative(sim.result.retval)')
  })

  it('uses a valid asset code and 7-decimal raw mint amount', () => {
    expect(lesson4.id).toBe('lesson-4')
    expect(MINT_AMOUNT).toMatch(/^\d+$/)
    expect(String(MINT_AMOUNT)).toHaveLength(10) // 100.0000000 at 7 decimals
  })
})

describe('Lesson 5 — Completion Certificate on Soroban', () => {
  const byId = (id) => lesson5.steps.find((s) => s.id === id)

  it('has four steps: keygen, funding, issue certificate, read it back', () => {
    expect(lesson5.steps).toHaveLength(4)
    expect(lesson5.steps.map((s) => s.id)).toEqual(['step-1', 'step-2', 'step-3', 'step-4'])
    expect(lesson5.number).toBe(5)
  })

  it('shows the custom Soroban contract calls in the code panels', () => {
    expect(byId('step-1').code).toContain('Keypair.random()')
    expect(byId('step-1').code).toContain('contracts/completion-cert')
    expect(byId('step-2').code).toContain('friendbot.stellar.org')
    expect(byId('step-3').code).toContain('Operation.invokeContractFunction')
    expect(byId('step-3').code).toContain("function: 'issue'")
    expect(byId('step-3').code).toContain('stellar_basics')
    expect(byId('step-4').code).toContain("function: 'get_certificate'")
    expect(byId('step-4').code).toContain("function: 'certificate_count'")
    expect(byId('step-4').code).toContain('server.simulateTransaction')
  })

  it('CERT_CONTRACT_ID is a valid Stellar contract ID (starts with C and has 55 chars)', () => {
    expect(CERT_CONTRACT_ID).toMatch(/^C[A-Z2-7]{55}$/)
    expect(CERT_CONTRACT_ID).not.toContain('DUMMY')
  })
})

describe('lesson progress helpers', () => {
  it('isLessonCompleted / completedLessonCount read a progress map', () => {
    const progress = { 'lesson-1': { completed: true, at: 1 }, 'lesson-2': { completed: false } }
    expect(isLessonCompleted(progress, 'lesson-1')).toBe(true)
    expect(isLessonCompleted(progress, 'lesson-2')).toBe(false)
    expect(isLessonCompleted(progress, 'lesson-3')).toBe(false)
    expect(isLessonCompleted(null, 'lesson-1')).toBe(false)
    expect(completedLessonCount(progress)).toBe(1)
    expect(completedLessonCount({})).toBe(0)
  })

  it('loadProgress returns an empty object when localStorage is unavailable (node)', () => {
    expect(loadProgress()).toEqual({})
    expect(() => clearAllProgress()).not.toThrow()
  })
})
