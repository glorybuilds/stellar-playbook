import React, { lazy, Suspense, useState } from 'react'
import Showcase from './pages/Showcase.jsx'
import Opportunities from './pages/Opportunities.jsx'

// The Learn and Verified Handles tabs pull in @stellar/stellar-sdk, which is
// large. Load them on demand so the landing page opens fast; each tab shows a
// short fallback while its code chunk downloads.
const LessonPage = lazy(() => import('./lesson/LessonPage.jsx'))
const HandleDemo = lazy(() => import('./handles/HandleDemo.jsx'))

const TABS = [
  { id: 'learn', label: 'Learn' },
  { id: 'showcase', label: 'Showcase' },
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
        Not a course you read — a class you <em>do</em>. Every step explains the code, then runs it
        for real on Stellar&apos;s test network with one click. Learn by doing, see what others
        built, and prove who you pay with verified handles.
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
          <p>Three interactive lessons: click Run and a real transaction hits Stellar testnet. Show-me-the-code on every step.</p>
        </div>
        <div className="card">
          <h3>🛠️ Showcase</h3>
          <p>Real Stellar projects and tools, each with a snippet you can copy straight into your own build.</p>
        </div>
        <div className="card">
          <h3>🛡️ Verified Handles</h3>
          <p>One unique username per person, bound to a Stellar address — a client-side demo of Stellar&apos;s SEP-2 federation flow. Stop address spoofing.</p>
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
        <button className="brand" onClick={() => go('home')}>
          ✦ Stellar Playbook
        </button>
        <nav className="tabs">
          {TABS.map((t) => (
            <button
              key={t.id}
              className={'tab' + (tab === t.id ? ' active' : '')}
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
          {tab === 'handles' && <HandleDemo />}
          {tab === 'opportunities' && <Opportunities />}
        </Suspense>
      </main>
      <footer className="footer">
        Built for the Stellar community · lessons run live on Stellar testnet · Verified Handles is a client-side, SEP-2-shaped demo ·
        {' '}<a href="https://github.com/stellar/stellar-protocol/blob/master/ecosystem/sep-0002.md" target="_blank" rel="noreferrer">SEP-2 spec</a>
      </footer>
    </div>
  )
}
