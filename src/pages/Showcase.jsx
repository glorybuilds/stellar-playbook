// Showcase — real Stellar entries with copyable "use in your app" snippets (P1.T05).
// Entries render from seed.js; copy goes through the shared CopyButton and the
// one shared clipboard helper, which reports success or failure honestly.
import React from 'react'
import { SHOWCASE } from './seed.js'
import { COMMONS_PROOF, SOROBAN_PROOF } from './evidence.js'
import CopyButton from '../components/CopyButton.jsx'
import './pages.css'

function hostOf(url) {
  try {
    return new URL(url).host
  } catch {
    return url
  }
}

export default function Showcase() {
  return (
    <section>
      <h1 className="page-title">Showcase</h1>
      <p className="lede">
        Real Stellar ecosystem tools, docs and example contracts — not hackathon entries — each with
        a snippet you can grab and use in your own app today. Below them are the Soroban contracts
        this build deployed and called on Stellar testnet: a Stellar Asset Contract and three
        custom Rust contracts.
      </p>
      <article className="card soroban-proof" aria-label="Our Soroban contract proof">
        <span className="pill">Real Soroban on testnet — deployed by this build</span>
        <h3>Stellar Asset Contract for {SOROBAN_PROOF.symbol}</h3>
        <p className="muted">
          Lesson 4 deploys this Stellar Asset Contract for a fresh test asset and invokes its{' '}
          <code>mint()</code> function. Read-only simulation returns <code>name()</code> ={' '}
          <code>{SOROBAN_PROOF.name}</code>, <code>symbol()</code> = {SOROBAN_PROOF.symbol},{' '}
          <code>decimals()</code> = {SOROBAN_PROOF.decimals} and <code>balance()</code> ={' '}
          {SOROBAN_PROOF.balanceRaw} raw i128 base units.
        </p>
        <ul className="soroban-proof-list">
          <li>
            <strong>Contract id:</strong>{' '}
            <a href={SOROBAN_PROOF.contractUrl} target="_blank" rel="noreferrer">
              <code>{SOROBAN_PROOF.contractId}</code> ↗
            </a>
          </li>
          <li>
            <strong>Deploy tx</strong> (ledger {SOROBAN_PROOF.deployLedger}):{' '}
            <a href={SOROBAN_PROOF.deployUrl} target="_blank" rel="noreferrer">
              <code>{SOROBAN_PROOF.deployHash}</code> ↗
            </a>
          </li>
          <li>
            <strong>mint() tx</strong> (ledger {SOROBAN_PROOF.mintLedger}):{' '}
            <a href={SOROBAN_PROOF.mintUrl} target="_blank" rel="noreferrer">
              <code>{SOROBAN_PROOF.mintHash}</code> ↗
            </a>
          </li>
        </ul>
        <p className="muted snippet-note">
          Confirmed independently on Horizon and Soroban RPC; full log in{' '}
          <code>scripts/evidence-soroban.txt</code> and <code>docs/EVIDENCE.md</code>.
        </p>
      </article>
      <article className="card soroban-proof" aria-label="Our custom Rust Soroban contracts">
        <span className="pill">Custom Rust/Soroban contracts — compiled to WASM and live on testnet</span>
        <h3>Completion certificate · Handle registry · Bounty registry</h3>
        <p className="muted">
          Three <code>#![no_std]</code> Rust contracts in <code>contracts/</code>, built with the
          Soroban SDK and deployed with <code>uploadContractWasm</code> +{' '}
          <code>createCustomContract</code>. The proof run then calls them for real: Lesson 5
          issues and reads back a completion certificate; handles are registered, resolved and
          reverse-looked-up; a bounty is escrowed in XLM, claimed, approved and paid, then a second
          bounty is cancelled and refunded.
        </p>
        <ul className="soroban-proof-list">
          <li>
            <strong>completion-cert</strong> (<code>contracts/completion-cert</code>) —{' '}
            <a href={COMMONS_PROOF.completionCert.explorerUrl} target="_blank" rel="noreferrer">
              <code>{COMMONS_PROOF.completionCert.contractId}</code> ↗
            </a>
            ; deploy tx{' '}
            <a href={COMMONS_PROOF.completionCert.deployTx.explorerUrl} target="_blank" rel="noreferrer">
              <code>{COMMONS_PROOF.completionCert.deployTx.hash.slice(0, 16)}…</code> ↗
            </a>
          </li>
          <li>
            <strong>handle-registry</strong> (<code>contracts/handle-registry</code>) —{' '}
            <a href={COMMONS_PROOF.handleRegistry.explorerUrl} target="_blank" rel="noreferrer">
              <code>{COMMONS_PROOF.handleRegistry.contractId}</code> ↗
            </a>
            ; register tx{' '}
            <a
              href={COMMONS_PROOF.handleRegistry.registerTx.explorerUrl}
              target="_blank"
              rel="noreferrer"
            >
              <code>{COMMONS_PROOF.handleRegistry.registerTx.hash.slice(0, 16)}…</code> ↗
            </a>
          </li>
          <li>
            <strong>bounty-registry</strong> (<code>contracts/bounty-registry</code>) —{' '}
            <a href={COMMONS_PROOF.bountyRegistry.explorerUrl} target="_blank" rel="noreferrer">
              <code>{COMMONS_PROOF.bountyRegistry.contractId}</code> ↗
            </a>
            ; pay tx{' '}
            <a
              href={COMMONS_PROOF.bountyRegistry.approveTx.explorerUrl}
              target="_blank"
              rel="noreferrer"
            >
              <code>{COMMONS_PROOF.bountyRegistry.approveTx.hash.slice(0, 16)}…</code> ↗
            </a>
          </li>
        </ul>
        <p className="muted snippet-note">
          A full testnet proof run executed 14 transactions; all 14 were independently confirmed
          SUCCESS at the recorded ledger by raw Soroban RPC <code>getTransaction</code>. Logs:{' '}
          <code>scripts/evidence-commons.txt</code> / <code>.json</code> and{' '}
          <code>docs/EVIDENCE.md</code>.
        </p>
      </article>
      <div className="grid grid-4 showcase-grid">
        {SHOWCASE.map((entry) => (
          <article key={entry.id} className="card showcase-card">
            <div>
              <span className="pill">{entry.tag}</span>
              <h3>{entry.name}</h3>
              <p>{entry.what}</p>
            </div>
            <div className="showcase-foot">
              <a
                className="showcase-link"
                href={entry.url}
                target="_blank"
                rel="noreferrer"
                title={entry.url}
              >
                {hostOf(entry.url)} ↗
              </a>
              <span className="muted snippet-label">Use in your app</span>
              <div className="copyline">
                <code className="snippet-code">{entry.snippet}</code>
                <CopyButton text={entry.snippet} />
              </div>
              <p className="muted snippet-note">{entry.snippetNote}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
