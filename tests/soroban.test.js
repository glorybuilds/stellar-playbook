// Behaviour tests for the Soroban Stellar Asset Contract helpers in
// src/lesson/soroban.js — pure helpers + mocked fetch, no real network.

import { describe, it, expect, vi, afterEach } from 'vitest'
import { Keypair } from '@stellar/stellar-sdk'
import {
  formatSacAmount,
  isSorobanSuccess,
  rpcGetTransaction,
  sacContractId,
  sorobanContractExplorerUrl,
  sorobanTxExplorerUrl,
  SOROBAN_RPC_URL,
} from '../src/lesson/soroban.js'
import { PROOF_TRANSACTIONS, SOROBAN_PROOF } from '../src/pages/evidence.js'

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('sacContractId', () => {
  it('derives the same deterministic contract id that was deployed on testnet', () => {
    expect(sacContractId(SOROBAN_PROOF.assetCode, SOROBAN_PROOF.issuer)).toBe(
      SOROBAN_PROOF.contractId,
    )
    expect(SOROBAN_PROOF.contractId).toMatch(/^C[A-Z2-7]{55}$/)
  })

  it('gives different contract ids for different issuers', () => {
    const otherIssuer = Keypair.random().publicKey()
    expect(otherIssuer).not.toBe(SOROBAN_PROOF.issuer)
    expect(sacContractId('CENT', otherIssuer)).not.toBe(SOROBAN_PROOF.contractId)
  })
})

describe('isSorobanSuccess', () => {
  it('accepts SUCCESS (string or enum) and rejects other statuses', () => {
    expect(isSorobanSuccess('SUCCESS')).toBe(true)
    expect(isSorobanSuccess({ toString: () => 'SUCCESS' })).toBe(true)
    expect(isSorobanSuccess('FAILED')).toBe(false)
    expect(isSorobanSuccess('NOT_FOUND')).toBe(false)
    expect(isSorobanSuccess(undefined)).toBe(false)
  })
})

describe('formatSacAmount', () => {
  it('formats raw i128 base units with Stellar 7-decimal precision', () => {
    expect(formatSacAmount('1000000000')).toBe('100.0000000')
    expect(formatSacAmount('1000')).toBe('0.0001000')
    expect(formatSacAmount('1')).toBe('0.0000001')
    expect(formatSacAmount('0')).toBe('0.0000000')
    expect(formatSacAmount('123456789012', 7)).toBe('12345.6789012')
    expect(formatSacAmount('-15000000')).toBe('-1.5000000')
    expect(formatSacAmount('42', 0)).toBe('42')
    expect(formatSacAmount('not-a-number')).toBe('not-a-number')
  })
})

describe('explorer URL helpers', () => {
  it('builds stellar.expert testnet URLs for contracts and transactions', () => {
    expect(sorobanContractExplorerUrl('CABC')).toBe(
      'https://stellar.expert/explorer/testnet/contract/CABC',
    )
    expect(sorobanTxExplorerUrl('deadbeef')).toBe(
      'https://stellar.expert/explorer/testnet/tx/deadbeef',
    )
  })
})

describe('rpcGetTransaction (raw JSON-RPC, mocked fetch)', () => {
  it('POSTs getTransaction and returns the result object', async () => {
    const fn = vi.fn(async () => ({
      ok: true,
      json: async () => ({ jsonrpc: '2.0', id: 1, result: { status: 'SUCCESS', ledger: 6542703 } }),
    }))
    vi.stubGlobal('fetch', fn)
    const out = await rpcGetTransaction('abc123')
    expect(out).toEqual({ status: 'SUCCESS', ledger: 6542703 })
    expect(fn).toHaveBeenCalledWith(
      SOROBAN_RPC_URL,
      expect.objectContaining({
        method: 'POST',
        body: JSON.stringify({
          jsonrpc: '2.0',
          id: 1,
          method: 'getTransaction',
          params: { hash: 'abc123' },
        }),
      }),
    )
  })

  it('throws on JSON-RPC errors and HTTP failures', async () => {
    vi.stubGlobal('fetch', async () => ({
      ok: true,
      json: async () => ({ error: { message: 'bad hash' } }),
    }))
    await expect(rpcGetTransaction('x')).rejects.toThrow(/bad hash/)

    vi.stubGlobal('fetch', async () => ({ ok: false, status: 502 }))
    await expect(rpcGetTransaction('x')).rejects.toThrow(/HTTP 502/)
  })
})

describe('evidence constants', () => {
  it('lists six real testnet proof transactions with full 64-hex hashes and ledgers', () => {
    expect(PROOF_TRANSACTIONS).toHaveLength(6)
    for (const t of PROOF_TRANSACTIONS) {
      expect(t.hash, `${t.id} hash`).toMatch(/^[0-9a-f]{64}$/)
      expect(typeof t.ledger).toBe('number')
      expect(t.url.startsWith('https://')).toBe(true)
    }
    const soroban = PROOF_TRANSACTIONS.filter((t) => t.id.startsWith('soroban-'))
    expect(soroban).toHaveLength(2)
    expect(soroban[0].hash).toBe(SOROBAN_PROOF.deployHash)
    expect(soroban[1].hash).toBe(SOROBAN_PROOF.mintHash)
  })
})
