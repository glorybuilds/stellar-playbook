// Behaviour tests for the network helpers in src/lesson/stellar.js using a
// mocked global fetch — no real network. Covers the Friendbot branches the
// UI relies on (success, already funded, rate limit, other failure, offline)
// and the explorer reachability check.

import { describe, it, expect, vi, afterEach } from 'vitest'
import { fundWithFriendbot, checkExplorerUrl } from '../src/lesson/stellar.js'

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

describe('checkExplorerUrl', () => {
  it('reports an opaque no-cors response as reachable', async () => {
    const fetchMock = mockFetch(async () => ({ status: 0 }))
    await expect(checkExplorerUrl('https://testnet.steexp.com/tx/abc')).resolves.toBe(
      'reachable (opaque response)',
    )
    expect(fetchMock.mock.calls[0][1]).toEqual({ mode: 'no-cors' })
  })

  it('reports an explicit HTTP status when one is visible', async () => {
    mockFetch(async () => ({ status: 200 }))
    await expect(checkExplorerUrl('https://testnet.steexp.com/tx/abc')).resolves.toBe('HTTP 200')
  })

  it('explains when the browser blocks the check', async () => {
    mockFetch(async () => {
      throw new TypeError('CORS blocked')
    })
    await expect(checkExplorerUrl('https://testnet.steexp.com/tx/abc')).resolves.toMatch(
      /could not check from the browser/,
    )
  })
})
