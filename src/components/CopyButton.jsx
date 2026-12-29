// CopyButton — one shared copy control for Showcase and Marketplace.
// Copies `text` through the shared clipboard helper and reports success or
// failure honestly: it only shows "Copied" when the copy really worked.
import React, { useEffect, useRef, useState } from 'react'
import { copyText } from '../utils/clipboard.js'

export default function CopyButton({ text }) {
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
        {state === 'copied'
          ? 'Snippet copied to clipboard'
          : state === 'failed'
            ? 'Copy failed — select the snippet and copy it by hand'
            : ''}
      </span>
    </>
  )
}
