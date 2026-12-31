// Marketplace — free, hand-curated static listings of other Stellar Hacks:
// Full Orbit builds (P1.T14). Every listing is a real, public repository with
// four labelled parts: what it is, how it was built, how to integrate, where
// to reach out — plus an honest status note. No accounts, checkout or payments
// yet. Five of six listings are by eleven-smg (same team as this project) and
// one by Soro-merge. Data and its verification log live in marketplace.js.
import React from 'react'
import { MARKETPLACE, MARKETPLACE_CHECKED } from './marketplace.js'
import CopyButton from '../components/CopyButton.jsx'
import './pages.css'

const LISTING_ISSUE_URL = 'https://github.com/glorybuilds/stellar-playbook/issues'

function RepoName({ repo }) {
  return repo.replace(/^https:\/\/github\.com\//, '')
}

function Part({ label, children }) {
  return (
    <div className="market-part">
      <h3>{label}</h3>
      <p>{children}</p>
    </div>
  )
}

export default function Marketplace() {
  return (
    <section>
      <h1 className="page-title">Marketplace</h1>
      <p className="lede">
        A free, hand-curated static list of six other Stellar Hacks: Full Orbit builds — five by
        eleven-smg (the same team as this project) and one by Soro-merge. Every card says what it
        is, how it was built, how to integrate it and where to reach out.
      </p>
      <p className="muted marketplace-meta">
        {MARKETPLACE.length} listings · links and facts checked {MARKETPLACE_CHECKED} · free,
        hand-curated static list — no accounts, checkout or payments yet · no paid placement · each
        listing is a public GitHub repository · not an audit or endorsement.
      </p>
      <div className="grid marketplace-grid">
        {MARKETPLACE.map((item) => (
          <article key={item.id} className="card market-card">
            <div>
              <div className="market-tags">
                <span className="pill">{item.tag}</span>
                <span className="pill">{item.pricing}</span>
                <span className="pill">by {item.by}</span>
              </div>
              <h2>{item.name}</h2>
            </div>

            <div className="market-parts">
              <Part label="What it is">{item.what}</Part>
              <Part label="How it was built">{item.built}</Part>
              <Part label="How to integrate">{item.integrate}</Part>
              <Part label="Where to reach out">
                <a href={item.reachUrl} target="_blank" rel="noreferrer">
                  {item.reach} ↗
                </a>
              </Part>
              <div className="market-part market-honest">
                <h3>Honest status</h3>
                <p>{item.honesty}</p>
              </div>
            </div>

            <div className="market-foot">
              <span className="muted snippet-label">Quick start</span>
              <div className="copyline">
                <code className="snippet-code">{item.quickstart}</code>
                <CopyButton text={item.quickstart} />
              </div>
              <div className="market-links">
                <a href={item.repo} target="_blank" rel="noreferrer" title={item.repo}>
                  Repository: {RepoName({ repo: item.repo })} ↗
                </a>
                {item.live && (
                  <a href={item.live} target="_blank" rel="noreferrer" title={item.live}>
                    Live dashboard ↗
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
      <p className="muted marketplace-add">
        Want a project listed here? Listings are free — open an issue at{' '}
        <a href={LISTING_ISSUE_URL} target="_blank" rel="noreferrer">
          github.com/glorybuilds/stellar-playbook/issues ↗
        </a>{' '}
        with a link to the public repo. Listings are curated by hand; nothing is published
        automatically.
      </p>
    </section>
  )
}
