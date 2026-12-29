// Showcase — real Stellar entries with copyable "use in your app" snippets (P1.T05).
// Entries render from seed.js; copy goes through the shared CopyButton and the
// one shared clipboard helper, which reports success or failure honestly.
import React from 'react'
import { SHOWCASE } from './seed.js'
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
        Real Stellar tools and tutorials — each with a snippet you can grab and use in your own app
        today.
      </p>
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
