// Real component-render tests using react-dom/server (no browser/jsdom needed).
// Renders the actual React components and asserts what a visitor sees.

import { describe, it, expect } from 'vitest'
import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import App from '../src/App.jsx'
import Showcase from '../src/pages/Showcase.jsx'
import Marketplace from '../src/pages/Marketplace.jsx'
import { SHOWCASE } from '../src/pages/seed.js'
import { MARKETPLACE } from '../src/pages/marketplace.js'
import { SOROBAN_PROOF } from '../src/pages/evidence.js'

const h = React.createElement

describe('App home (server-rendered real component)', () => {
  const html = renderToStaticMarkup(h(App))

  it('renders the brand, all five tabs and the Home hero', () => {
    expect(html).toContain('Constella / Stellar Commons')
    for (const label of ['Learn', 'Showcase', 'Marketplace', 'Handles (demo)', 'Opportunities']) {
      expect(html, `tab ${label}`).toContain(label)
    }
    expect(html).toContain('Start Lesson 1')
  })

  it('renders the proof strip with real transaction hashes and the Soroban contract', () => {
    expect(html).toContain('Verified on Stellar testnet')
    expect(html).toContain(SOROBAN_PROOF.contractUrl)
    expect(html).toContain(SOROBAN_PROOF.deployHash.slice(0, 10))
    expect(html).toContain(SOROBAN_PROOF.mintHash.slice(0, 10))
    expect(html).toContain('4fceb76735')
  })

  it('links the demo video, offline tour, evidence pack and source from Home', () => {
    expect(html).toContain('href="demo-video.mp4"')
    expect(html).toContain('href="onboarding.html"')
    expect(html).toContain('docs/EVIDENCE.md')
    expect(html).toContain('https://github.com/glorybuilds/stellar-playbook')
  })
})

describe('Showcase (server-rendered real component)', () => {
  const html = renderToStaticMarkup(h(Showcase))

  it('renders all eight ecosystem entries with copy buttons', () => {
    for (const entry of SHOWCASE) {
      expect(html, entry.name).toContain(entry.name.replace(/&/g, '&amp;').split('—')[0].trim())
    }
    expect((html.match(/Use in your app/g) ?? []).length).toBe(SHOWCASE.length)
  })

  it('renders our real Soroban contract proof block', () => {
    expect(html).toContain('Real Soroban on testnet')
    expect(html).toContain(SOROBAN_PROOF.contractId)
    expect(html).toContain(SOROBAN_PROOF.deployHash)
    expect(html).toContain(SOROBAN_PROOF.mintHash)
  })
})

describe('Marketplace (server-rendered real component)', () => {
  const html = renderToStaticMarkup(h(Marketplace))

  it('renders six listing cards with the four parts and honest status', () => {
    for (const item of MARKETPLACE) {
      expect(html, item.name).toContain(item.name)
    }
    for (const label of ['What it is', 'How it was built', 'How to integrate', 'Where to reach out', 'Honest status', 'Quick start']) {
      expect(html, `label ${label}`).toContain(label)
    }
    expect((html.match(/Honest status/g) ?? []).length).toBe(6)
  })

  it('discloses ownership and the static-list status, and has no && quick-start commands', () => {
    expect(html).toContain('five by eleven-smg')
    expect(html).toContain('Soro-merge')
    expect(html).toContain('static')
    expect(html).not.toContain('&amp;&amp;')
  })
})
