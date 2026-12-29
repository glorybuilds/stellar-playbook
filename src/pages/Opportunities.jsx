// Opportunities — real, hand-verified Stellar ecosystem opportunities (P1.T06).
// All URLs verified 2026-12-29; see the verification table in seed.js.
import React from 'react'
import { OPPORTUNITIES } from './seed.js'
import './pages.css'

export default function Opportunities() {
  return (
    <section>
      <h1 className="page-title">Opportunities</h1>
      <p className="lede">
        Real ways to get funded, learn and compete in the Stellar ecosystem. Every link was
        hand-verified the day it was listed.
      </p>
      <div className="grid opps-grid">
        {OPPORTUNITIES.map((o) => (
          <article key={o.id} className="card opp-card">
            <div className="opp-body">
              <span className="pill">{o.tag}</span>
              <h3>{o.title}</h3>
              <p>{o.what}</p>
            </div>
            <a className="btn opp-cta" href={o.url} target="_blank" rel="noreferrer" title={o.url}>
              {o.cta}
            </a>
          </article>
        ))}
      </div>
    </section>
  )
}
