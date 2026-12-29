import React, { useState } from 'react'
import LessonPage from './lesson/LessonPage.jsx'
import HandleDemo from './handles/HandleDemo.jsx'
import Showcase from './pages/Showcase.jsx'
import Opportunities from './pages/Opportunities.jsx'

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
        for real on Stellar&apos;s test network with one click. Finish with a working app, show it
        off, and prove who you pay with verified handles.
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
          <p>Interactive builds: click Run, a real transaction hits Stellar testnet. Show-me-the-code on every step.</p>
        </div>
        <div className="card">
          <h3>🛠️ Showcase</h3>
          <p>Builders post what they made. Grab a snippet and plug it into your own app.</p>
        </div>
        <div className="card">
          <h3>🛡️ Verified Handles</h3>
          <p>One unique username per person, bound to a Stellar address — built on Stellar&apos;s own SEP-2 federation standard. Stop address spoofing.</p>
        </div>
        <div className="card">
          <h3>🚀 Grow</h3>
          <p>Grants, bounties, jobs and campaigns — your next step in the Stellar economy.</p>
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
        {tab === 'home' && <Home go={go} />}
        {tab === 'learn' && <LessonPage />}
        {tab === 'showcase' && <Showcase />}
        {tab === 'handles' && <HandleDemo />}
        {tab === 'opportunities' && <Opportunities />}
      </main>
      <footer className="footer">
        Built for the Stellar community · runs on Stellar testnet · handles follow the SEP-2 federation standard ·
        {' '}<a href="https://github.com/stellar/stellar-protocol/blob/master/ecosystem/sep-0002.md" target="_blank" rel="noreferrer">SEP-2 spec</a>
      </footer>
    </div>
  )
}
