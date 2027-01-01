#!/usr/bin/env node
// Runs the Rust host unit tests for the three Soroban contracts in contracts/
// (the inline #[cfg(test)] modules in contracts/<name>/src/lib.rs).
//
// Why this script exists instead of plain `cargo test --manifest-path contracts/Cargo.toml`:
// the contract crates are `crate-type = ["cdylib", "rlib"]`. On Windows the test
// build tries to link each crate's cdylib as a DLL, and the GNU linker fails with
// "export ordinal too large: 84xxx / collect2.exe: ld returned 1 exit status".
// The MSVC Rust toolchain is installed but has no MSVC linker / Windows SDK on
// this machine (and RUSTUP_TOOLCHAIN pins the GNU toolchain), so it cannot link
// either.
//
// Workaround (real tests, real Soroban SDK testutils): copy the workspace to a
// temp directory, switch each member to `crate-type = ["rlib"]` (no cdylib to
// link for host tests), and run `cargo test` there, sharing the existing
// contracts/target cache so dependencies are not rebuilt.
//
// Usage: node scripts/test-contracts.mjs
import { cpSync, existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { spawnSync } from 'node:child_process'

const repo = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const contracts = path.join(repo, 'contracts')
const rootManifest = readFileSync(path.join(contracts, 'Cargo.toml'), 'utf8')
const membersMatch = rootManifest.match(/members\s*=\s*\[([^\]]*)\]/)
if (!membersMatch) {
  console.error('Could not find workspace members in contracts/Cargo.toml')
  process.exit(1)
}
const members = [...membersMatch[1].matchAll(/"([^"]+)"/g)].map((m) => m[1])

const tmp = mkdtempSync(path.join(tmpdir(), 'stellar-contracts-hosttest-'))
try {
  cpSync(path.join(contracts, 'Cargo.toml'), path.join(tmp, 'Cargo.toml'))
  if (existsSync(path.join(contracts, 'Cargo.lock'))) {
    cpSync(path.join(contracts, 'Cargo.lock'), path.join(tmp, 'Cargo.lock'))
  }
  for (const name of members) {
    const from = path.join(contracts, name)
    const to = path.join(tmp, name)
    cpSync(path.join(from, 'src'), path.join(to, 'src'), { recursive: true })
    const manifest = readFileSync(path.join(from, 'Cargo.toml'), 'utf8').replace(
      /crate-type\s*=\s*\[[^\]]*cdylib[^\]]*\]/,
      'crate-type = ["rlib"]'
    )
    writeFileSync(path.join(to, 'Cargo.toml'), manifest)
  }

  const env = { ...process.env }
  delete env.RUSTUP_TOOLCHAIN // use the default toolchain unless the caller set one explicitly
  const cache = path.join(contracts, 'target')
  if (existsSync(cache)) env.CARGO_TARGET_DIR = cache
  if (!env.CARGO_TERM_PROGRESS_WHEN) env.CARGO_TERM_PROGRESS_WHEN = 'never'

  console.log(`[test-contracts] host tests for: ${members.join(', ')}`)
  const res = spawnSync('cargo', ['test', '--manifest-path', path.join(tmp, 'Cargo.toml')], {
    stdio: 'inherit',
    env,
    shell: process.platform === 'win32',
  })
  process.exitCode = res.status ?? 1
} finally {
  rmSync(tmp, { recursive: true, force: true })
}
