// Showcase — real Stellar entries with copyable "use in your app" snippets (P1.T05).
// Entries render from seed.js; copy uses navigator.clipboard with a textarea fallback.
import React, { useRef, useState } from 'react'
import { SHOWCASE } from './seed.js'
import './pages.css'

function CopySnippet({ text }) {
  const [copied, setCopied] = useState(false)
  const timer = useRef(null)

  async function copy() {
    try {
      if (!navigator.clipboard) throw new Error('clipboard API unavailable')
      await navigator.clipboard.writeText(text)
    } catch {
      // Fallback for non-secure contexts or blocked permissions:
      // copy via a hidden textarea + execCommand.
      const ta = document.createElement('textarea')
      ta.value = text
      ta.setAttribute('readonly', '')
      ta.style.position = 'fixed'
      ta.style.left = '-9999px'
      document.body.appendChild(ta)
      ta.select()
      try {
        document.execCommand('copy')
      } catch {
        // Nothing else we can try — the snippet stays selectable by hand.
      }
      document.body.removeChild(ta)
    }
    setCopied(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setCopied(false), 2000)
  }

  return (
    <button type="button" className="btn btn-copy" onClick={copy}>
      {copied ? 'Copied' : 'Copy'}
    </button>
  )
}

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
      <h2>Showcase</h2>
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
                <CopySnippet text={entry.snippet} />
              </div>
              <p className="muted snippet-note">{entry.snippetNote}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
