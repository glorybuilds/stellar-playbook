// Browser shims required by @stellar/stellar-sdk under Vite. Keep as FIRST import in main.jsx.
import { Buffer } from 'buffer'

if (typeof window !== 'undefined') {
  if (!window.Buffer) window.Buffer = Buffer
  if (!window.global) window.global = window
  if (!window.process) window.process = { env: {} }
}
