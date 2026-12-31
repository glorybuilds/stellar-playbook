import React, { lazy, Suspense, useState } from 'react'
import Showcase from './pages/Showcase.jsx'
import Marketplace from './pages/Marketplace.jsx'
import { MARKETPLACE } from './pages/marketplace.js'
import Opportunities from './pages/Opportunities.jsx'
import { PROOF_TRANSACTIONS, REPO_URL, SOROBAN_PROOF } from './pages/evidence.js'

// The Learn and Handles tabs pull in @stellar/stellar-sdk, which is large.
// Load them on demand so the landing page opens fast; each tab shows a short
// fallback while its code chunk downloads.
const LessonPage = lazy(() => import('./lesson/LessonPage.jsx'))
const HandleDemo = lazy(() => import('./handles/HandleDemo.jsx'))

const TABS = [
  { id: 'learn', label: 'Learn' },
  { id: 'showcase', label: 'Showcase' },
  { id: 'marketplace', label: 'Marketplace' },
  { id: 'handles', label: 'Handles (demo)' },
  { id: 'opportunities', label: 'Opportunities' },
]

function ProofStrip() {
  return (
    <section className="proof-strip card" aria-label="Verified Stellar testnet proof">
      <div className="proof-head">
        <h2>✅ Verified on Stellar testnet — check any hash yourself</h2>
        <p className="muted">
          Real transactions produced by this build&apos;s code, each opening on a public explorer.
          Soroban contract deployed by Lesson 4:{' '}
          <a href={SOROBAN_PROOF.contractUrl} target="_blank" rel="noreferrer" title={SOROBAN_PROOF.contractId}>
            <code>{SOROBAN_PROOF.contractId.slice(0, 12)}…</code>
          </a>{' '}
          (ledgers {SOROBAN_PROOF.deployLedger} &amp; {SOROBAN_PROOF.mintLedger}).
        </p>
      </div>
      <ul className="proof-list">
        {PROOF_TRANSACTIONS.map((t) => (
          <li key={t.id}>
            <span>{t.label}</span>
            <a href={t.url} target="_blank" rel="noreferrer" title={t.hash}>
              <code>
                {t.hash.slice(0, 10)}…{t.hash.slice(-6)}
              </code>{' '}
              ↗
            </a>
            <span className="muted">ledger {t.ledger}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}

function Home({ go }) {
  return (
    <section className="hero">
      <h1>
        Learn Stellar <span className="accent">by building.</span>
      </h1>
      <p className="lede">
        Not a course you read — a class you <em>do</em>. Every step explains the code, then does
        real work with one click: keys generated in your browser, transactions and reads on
        Stellar&apos;s test network, including a real Soroban Stellar Asset Contract. Learn by
        doing, see what others built, browse projects you can integrate in the Marketplace, and
        try a demo of an address-spoofing check with handles.
      </p>
      <div className="hero-actions">
        <button className="btn btn-primary" onClick={() => go('learn')}>
          Start Lesson 1 — your first Stellar payment
        </button>
        <button className="btn" onClick={() => go('handles')}>
          Try Handles (demo)
        </button>
      </div>
      <div className="home-links" aria-label="Proof and links">
        <a href="demo-video.mp4" target="_blank" rel="noreferrer">
          ▶ Watch demo video
        </a>
        <a href="onboarding.html" target="_blank" rel="noreferrer">
          🧭 Guided tour (offline)
        </a>
        <a href={`${REPO_URL}/blob/main/docs/EVIDENCE.md`} target="_blank" rel="noreferrer">
          📄 Evidence pack
        </a>
        <a href={REPO_URL} target="_blank" rel="noreferrer">
          💻 Source on GitHub
        </a>
      </div>
      <ProofStrip />
      <div className="grid grid-4">
        <div className="card">
          <h3>📚 Learn — 4 lessons</h3>
          <p>
            Four interactive lessons: generate keys in your browser, send real payments, issue an
            asset, pay with a memo, and deploy + call a real Soroban Stellar Asset Contract on
            testnet. Show-me-the-code on every step.
          </p>
        </div>
        <div className="card">
          <h3>🧩 Marketplace</h3>
          <p>
            {MARKETPLACE.length} other Stellar Hacks: Full Orbit builds (5 by eleven-smg, 1 by
            Soro-merge) in a free, hand-curated static list — what each one is, how it was built,
            how to integrate it and where to reach out. No accounts, checkout or payments yet.
          </p>
        </div>
        <div className="card">
          <h3>🛠️ Showcase</h3>
          <p>
            Eight real Stellar tools, docs and example contracts — not hackathon entries — each
            with a snippet you can copy straight into your own build, plus our own Soroban
            contract proof.
          </p>
        </div>
        <div className="card">
          <h3>🛡️ Handles (demo)</h3>
          <p>
            One username per address, as Stellar&apos;s SEP-2 federation describes. A client-side
            demo of an address-spoofing check — registrations are self-declared and no wallet
            signature is checked yet (Phase 2).
          </p>
        </div>
        <div className="card">
          <h3>🚀 Grow</h3>
          <p>
            Grants, hackathons and programs in the Stellar ecosystem — verified links to your next
            step.
          </p>
        </div>
      </div>
    </section>
  )
}

export default function App() {
  const [tab, setTab] = useState('home')
  const go = (t) => setTab(t)
  return (
    <div className="app">
      <header className="topbar">
        <button type="button" className="brand" onClick={() => go('home')}>
          ✦ Constella / Stellar Commons
        </button>
        <nav className="tabs" aria-label="Main">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              className={'tab' + (tab === t.id ? ' active' : '')}
              aria-current={tab === t.id ? 'page' : undefined}
              onClick={() => go(t.id)}
            >
              {t.label}
            </button>
          ))}
        </nav>
      </header>
      <main className="main">
        <Suspense fallback={<p className="muted">Loading…</p>}>
          {tab === 'home' && <Home go={go} />}
          {tab === 'learn' && <LessonPage />}
          {tab === 'showcase' && <Showcase />}
          {tab === 'marketplace' && <Marketplace />}
          {tab === 'handles' && <HandleDemo />}
          {tab === 'opportunities' && <Opportunities />}
        </Suspense>
      </main>
      <footer className="footer">
        Built for the Stellar community · lessons do real keygen, live testnet calls and Soroban
        contract calls · Handles (demo) is a client-side, SEP-2-shaped demo ·{' '}
        <a
          href="https://github.com/stellar/stellar-protocol/blob/master/ecosystem/sep-0002.md"
          target="_blank"
          rel="noreferrer"
        >
          SEP-2 spec
        </a>
      </footer>
    </div>
  )
}
