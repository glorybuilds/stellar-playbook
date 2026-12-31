// Showcase — real Stellar entries with copyable "use in your app" snippets (P1.T05).
// Entries render from seed.js; copy goes through the shared CopyButton and the
// one shared clipboard helper, which reports success or failure honestly.
import React from 'react'
import { SHOWCASE } from './seed.js'
import { SOROBAN_PROOF } from './evidence.js'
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
        a snippet you can grab and use in your own app today. Below them is the Soroban Stellar
        Asset Contract this build deployed and called on Stellar testnet.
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
