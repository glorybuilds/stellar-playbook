// Showcase — real Stellar entries with copyable "use in your app" snippets (P1.T05).
// Entries render from seed.js; copy goes through the one shared clipboard helper
// and reports success or failure honestly.
import React, { useEffect, useRef, useState } from 'react'
import { SHOWCASE } from './seed.js'
import { copyText } from '../utils/clipboard.js'
import './pages.css'

function CopySnippet({ text }) {
  const [state, setState] = useState('idle') // idle | copied | failed
  const timer = useRef(null)

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current)
    },
    [],
  )

  async function copy() {
    const ok = await copyText(text)
    setState(ok ? 'copied' : 'failed')
    if (timer.current) clearTimeout(timer.current)
    timer.current = setTimeout(() => setState('idle'), 2000)
  }

  return (
    <>
      <button type="button" className="btn btn-copy" onClick={copy}>
        {state === 'copied' ? 'Copied' : state === 'failed' ? 'Copy failed' : 'Copy'}
      </button>
      <span className="sr-only" aria-live="polite">
        {state === 'copied' ? 'Snippet copied to clipboard' : state === 'failed' ? 'Copy failed — select the snippet and copy it by hand' : ''}
      </span>
    </>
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
