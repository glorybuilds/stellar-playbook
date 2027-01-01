// Behaviour tests for the network helpers in src/lesson/stellar.js using a
// mocked global fetch — no real network. Covers the Friendbot branches the
// UI relies on (success, already funded, rate limit, other failure, offline),
// the per-account rate-limit retry helper, and the Horizon transaction
// confirmation used by Lesson 1 step 4.

import { describe, it, expect, vi, afterEach } from 'vitest'
import {
  fundWithFriendbot,
  fundWithFriendbotRetry,
  verifyTransactionOnHorizon,
} from '../src/lesson/stellar.js'

afterEach(() => {
  vi.unstubAllGlobals()
})

function mockFetch(impl) {
  const fn = vi.fn(impl)
  vi.stubGlobal('fetch', fn)
  return fn
}

const res = (status, body) => ({
  ok: status >= 200 && status < 300,
  status,
  text: async () => body,
  json: async () => JSON.parse(body),
})

describe('fundWithFriendbot', () => {
  it('returns the funding tx hash on HTTP 200', async () => {
    const fetchMock = mockFetch(async () => res(200, JSON.stringify({ hash: 'feedface' })))
    const out = await fundWithFriendbot('GPUBLIC')
    expect(out).toEqual({ funded: true, friendbotTx: 'feedface', alreadyFunded: false })
    expect(fetchMock.mock.calls[0][0]).toBe('https://friendbot.stellar.org?addr=GPUBLIC')
  })

  it('treats "already funded" HTTP 400 as success with no new tx', async () => {
    mockFetch(async () => res(400, '{"detail":"account already funded to starting balance"}'))
    const out = await fundWithFriendbot('GPUBLIC')
    expect(out).toEqual({ funded: true, friendbotTx: null, alreadyFunded: true })
  })

  it('also recognises the account_already_exists result code', async () => {
    mockFetch(async () => res(400, '{"extras":{"result_codes":{"transaction":"tx_failed"}}} account_already_exists'))
    const out = await fundWithFriendbot('GPUBLIC')
    expect(out.alreadyFunded).toBe(true)
  })

  it('flags HTTP 429 with kind "rate-limit" so the UI can offer Retry', async () => {
    mockFetch(async () => res(429, 'slow down'))
    await expect(fundWithFriendbot('GPUBLIC')).rejects.toMatchObject({
      kind: 'rate-limit',
      message: expect.stringMatching(/rate limit/i),
    })
  })

  it('surfaces other HTTP failures with the status code', async () => {
    mockFetch(async () => res(500, '{"detail":"boom"}'))
    await expect(fundWithFriendbot('GPUBLIC')).rejects.toThrow(/HTTP 500/)
  })

  it('returns a null tx hash when a 200 body is not JSON', async () => {
    mockFetch(async () => res(200, 'not json'))
    await expect(fundWithFriendbot('GPUBLIC')).resolves.toEqual({
      funded: true,
      friendbotTx: null,
      alreadyFunded: false,
    })
  })

  it('throws a readable error when the network is unreachable', async () => {
    mockFetch(async () => {
      throw new TypeError('Failed to fetch')
    })
    await expect(fundWithFriendbot('GPUBLIC')).rejects.toThrow(/Could not reach Friendbot/)
  })
})

describe('fundWithFriendbotRetry', () => {
  it('retries after a 429 rate limit and returns the successful funding', async () => {
    let calls = 0
    const fetchMock = mockFetch(async () => {
      calls += 1
      if (calls === 1) return res(429, 'slow down')
      return res(200, JSON.stringify({ hash: 'retrytx' }))
    })
    const out = await fundWithFriendbotRetry('GPUBLIC', { attempts: 3, delayMs: 1 })
    expect(out).toEqual({ funded: true, friendbotTx: 'retrytx', alreadyFunded: false })
    expect(fetchMock).toHaveBeenCalledTimes(2)
  })

  it('retries a transient network error (Could not reach Friendbot) then succeeds', async () => {
    let calls = 0
    const fetchMock = mockFetch(async () => {
      calls += 1
      if (calls === 1) throw new TypeError('fetch failed')
      return res(200, JSON.stringify({ hash: 'nettx' }))
    })
    const out = await fundWithFriendbotRetry('GPUBLIC', { attempts: 3, delayMs: 1 })
    expect(out).toEqual({ funded: true, friendbotTx: 'nettx', alreadyFunded: false })
    expect(fetchMock).toHaveBeenCalledTimes(2)
  })

  it('gives up after the configured attempts with the rate-limit error', async () => {
    const fetchMock = mockFetch(async () => res(429, 'slow down'))
    await expect(
      fundWithFriendbotRetry('GPUBLIC', { attempts: 2, delayMs: 1 }),
    ).rejects.toMatchObject({ kind: 'rate-limit' })
    expect(fetchMock).toHaveBeenCalledTimes(2)
  })

  it('does not retry non-rate-limit errors', async () => {
    const fetchMock = mockFetch(async () => res(500, 'boom'))
    await expect(
      fundWithFriendbotRetry('GPUBLIC', { attempts: 3, delayMs: 1 }),
    ).rejects.toThrow(/HTTP 500/)
    expect(fetchMock).toHaveBeenCalledTimes(1)
  })
})

describe('verifyTransactionOnHorizon', () => {
  const horizonBody = {
    hash: 'abc123',
    successful: true,
    ledger: 6507729,
    memo: 'invoice-1',
    memo_type: 'text',
    operation_types: ['payment'],
    created_at: '2026-12-29T16:38:26Z',
  }

  it('returns the authoritative Horizon record for a real transaction', async () => {
    const fetchMock = mockFetch(async () => res(200, JSON.stringify(horizonBody)))
    const out = await verifyTransactionOnHorizon('abc123')
    expect(fetchMock.mock.calls[0][0]).toBe(
      'https://horizon-testnet.stellar.org/transactions/abc123',
    )
    expect(out).toEqual({
      hash: 'abc123',
      successful: true,
      ledger: 6507729,
      memo: 'invoice-1',
      memoType: 'text',
      operationTypes: ['payment'],
      createdAt: '2026-12-29T16:38:26Z',
    })
  })

  it('reports a failed transaction honestly instead of faking success', async () => {
    mockFetch(async () => res(200, JSON.stringify({ ...horizonBody, successful: false })))
    const out = await verifyTransactionOnHorizon('abc123')
    expect(out.successful).toBe(false)
  })

  it('throws a readable error on 404 (Horizon has not seen the hash)', async () => {
    mockFetch(async () => res(404, '{}'))
    await expect(verifyTransactionOnHorizon('missing')).rejects.toThrow(/has not seen this transaction/)
  })

  it('throws on other HTTP failures', async () => {
    mockFetch(async () => res(503, 'down'))
    await expect(verifyTransactionOnHorizon('abc')).rejects.toThrow(/HTTP 503/)
  })

  it('throws a readable error when the network is unreachable', async () => {
    mockFetch(async () => {
      throw new TypeError('Failed to fetch')
    })
    await expect(verifyTransactionOnHorizon('abc')).rejects.toThrow(/Could not reach Horizon/)
  })
})
