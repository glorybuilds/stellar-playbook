import React, { lazy, Suspense, useState } from 'react'
import Showcase from './pages/Showcase.jsx'
import Marketplace from './pages/Marketplace.jsx'
import { MARKETPLACE } from './pages/marketplace.js'
import Opportunities from './pages/Opportunities.jsx'

// The Learn and Verified Handles tabs pull in @stellar/stellar-sdk, which is
// large. Load them on demand so the landing page opens fast; each tab shows a
// short fallback while its code chunk downloads.
const LessonPage = lazy(() => import('./lesson/LessonPage.jsx'))
const HandleDemo = lazy(() => import('./handles/HandleDemo.jsx'))

const TABS = [
  { id: 'learn', label: 'Learn' },
  { id: 'showcase', label: 'Showcase' },
  { id: 'marketplace', label: 'Marketplace' },
  { id: 'handles', label: 'Verified Handles' },
  { id: 'opportunities', label: 'Opportunities' },
]

function Home({ go }) {
  return (
    <section className="hero">
      <h1>
        Learn Stellar <span className="accent">by building.</span>
      </h1>
      <p className="lede">
        Not a course you read — a class you <em>do</em>. Every step explains the code, then does
        real work with one click: keys generated in your browser, transactions and reads on
        Stellar&apos;s test network. Learn by doing, see what others built, browse projects you can
        integrate in the Marketplace, and try a demo of an address-spoofing check with handles.
      </p>
      <div className="hero-actions">
        <button className="btn btn-primary" onClick={() => go('learn')}>
          Start Lesson 1 — your first Stellar payment
        </button>
        <button className="btn" onClick={() => go('handles')}>
          See Verified Handles
        </button>
      </div>
      <div className="grid grid-4">
        <div className="card">
          <h3>📚 Learn</h3>
          <p>Three interactive lessons: generate keys in your browser and send real transactions on Stellar testnet. Show-me-the-code on every step.</p>
        </div>
        <div className="card">
          <h3>🧩 Marketplace</h3>
          <p>{MARKETPLACE.length} sibling hackathon builds listed free — what each one is, how it was built, how to integrate it and where to reach out.</p>
        </div>
        <div className="card">
          <h3>🛠️ Showcase</h3>
          <p>Real Stellar projects and tools, each with a snippet you can copy straight into your own build.</p>
        </div>
        <div className="card">
          <h3>🛡️ Verified Handles</h3>
          <p>One username per address, as Stellar&apos;s SEP-2 federation describes. A client-side demo of an address-spoofing check — real server and wallet ownership proof are Phase 2.</p>
        </div>
        <div className="card">
          <h3>🚀 Grow</h3>
          <p>Grants, hackathons and programs in the Stellar ecosystem — verified links to your next step.</p>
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
        Built for the Stellar community · lessons do real keygen and live testnet calls · Verified Handles is a client-side, SEP-2-shaped demo ·
        {' '}<a href="https://github.com/stellar/stellar-protocol/blob/master/ecosystem/sep-0002.md" target="_blank" rel="noreferrer">SEP-2 spec</a>
      </footer>
    </div>
  )
}
