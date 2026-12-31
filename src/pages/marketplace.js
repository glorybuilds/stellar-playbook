// marketplace.js — seed data for the Marketplace page (P1.T14, manager scope 2026-12-29 11:45 UTC).
// Every listing is a real, public Stellar Hacks: Full Orbit repository, listed free. Five are by
// eleven-smg (the same team as this project) and one by Soro-merge — hand-curated static list,
// no accounts, checkout or payments yet. No invented products, stats, contacts or links; each
// card carries an honest status note. Quick-start commands use `;` so they work in both Windows
// PowerShell 5.1 and POSIX shells (`&&` is a parser error in PowerShell 5.1).
//
// ---------------------------------------------------------------------------
// VERIFICATION LOG — checked 2026-12-29 ~12:15–12:25 UTC from this machine:
//   GitHub API GET https://api.github.com/repos/<owner>/<repo> → 200 for all six, default branch main:
//     eleven-smg/trustlayer          (TypeScript; MIT declared in package.json, no LICENSE file listed; pushed 2026-12-29T01:44:09Z)
//     eleven-smg/guardrail           (TypeScript; MIT; pushed 2026-12-29T01:48:12Z)
//     eleven-smg/payperpage          (TypeScript; MIT; pushed 2026-12-28T11:44:54Z)
//     eleven-smg/telegram-stellar-pay(TypeScript; no licence file declared; pushed 2026-12-29T01:48:01Z)
//     eleven-smg/proof-of-impact     (TypeScript; no licence file declared; pushed 2026-12-29T12:08:25Z)
//     Soro-merge/proofgate           (Rust; MIT; pushed 2026-12-29T11:48:04Z)
//   README at raw.githubusercontent.com/<repo>/HEAD/README.md → 200 for trustlayer, guardrail (4-line summary),
//     payperpage, proof-of-impact, proofgate. telegram-stellar-pay has NO root README (404); its facts come from
//     SUBMISSION.md + MAP.md in the repo root (both fetched 200).
//   guardrail facts also from SUBMISSION.md + MAP.md in that repo (README is only a 4-line summary).
//   Hosted pages probed: https://soro-merge.github.io/proofgate/ → 200;
//     https://eleven-smg.github.io/<repo>/ → 404 for guardrail, payperpage, trustlayer, proof-of-impact,
//     telegram-stellar-pay (no hosted demo linked at check time → listings say so).
//   https://github.com/Soro-merge/proofgate/releases/tag/v3.0.0 → 200 (prebuilt `guard` binaries).
// Counts/IDs quoted in the listings are the ones each repo's own README/SUBMISSION/MAP states.
// ---------------------------------------------------------------------------

export const MARKETPLACE_CHECKED = '2026-12-29'

export const MARKETPLACE = [
  {
    id: 'trustlayer',
    name: 'TrustLayer',
    tag: 'Escrow · Agent payments',
    pricing: 'Free',
    by: 'eleven-smg',
    repo: 'https://github.com/eleven-smg/trustlayer',
    what: 'A trust layer for AI-agent commerce on Stellar: a trustless escrow that pays a seller only when the buyer approves (or a challenge window elapses), an on-chain spend-policy contract (per-transaction and daily budgets, seller allowlist, pause switch), and a receipts ledger that records every lifecycle step with its transaction hash and exports CSV.',
    built: "Rust/Soroban contracts (escrow, policy, plus a test-only TUSD demo token) and a TypeScript backend (Hono, node:sqlite, zod, Node 24) with an event indexer, canonical receipt hashing with ed25519 signature checks, and RFC 4180 CSV export. Deployed on Stellar testnet. A full job lifecycle (create → fund → deliver → approve) was driven through the HTTP API: four confirmed transactions, receipts served, listed in the repo's README and docs/EVIDENCE.md.",
    integrate:
      "Requires Node 24 or newer (uses built-in node:sqlite). Run the backend locally and call its REST API (/api/jobs for the job lifecycle, receipts and CSV; /api/policies for policies and the dry-run simulator). Contract IDs, deploy/init hashes and the testnet deployment manifest live in deployments/testnet.json; the README documents the routes that exist and the lifecycle proof.",
    quickstart: 'npm install; npm run dev:api   # backend on http://127.0.0.1:8787',
    reach: 'Open an issue on GitHub (eleven-smg/trustlayer)',
    reachUrl: 'https://github.com/eleven-smg/trustlayer/issues',
    honesty:
      'Early prototype: the frontend is a scaffold only (no working UI pages yet), agents/ holds only a package.json (no agent CLIs yet), the x402 endpoints are placeholder stubs, and the npm run judge / seed / smoke entries point at scripts that are not in the repo yet. The escrow fund() policy hook is not active (policy checks are backend preflight only), and the policy API signs with committed testnet-only keys and is not admin-gated — do not expose it publicly. No hosted demo; testnet only, no audit.',
  },
  {
    id: 'guardrail',
    name: 'Guardrail',
    tag: 'Spending rules · Subscriptions',
    pricing: 'Free',
    by: 'eleven-smg',
    repo: 'https://github.com/eleven-smg/guardrail',
    what: 'Programmable spending rules for families, teams and AI agents on Stellar: a per-transaction cap, weekly/monthly budget, merchant allowlist and expiry, enforced by a Soroban contract. The allowance sits in a contract vault; one-off spends and recurring subscription charges run the same rule check and revert with a typed error when a limit breaks. Owners can pause, resume, or revoke-and-refund a policy.',
    built: "Rust/Soroban policy contract (policies, plans, subscriptions; entry points including create_policy and charge) plus an npm-workspaces TypeScript repo: sdk (typed client), server (Fastify event indexer, REST API, faucet and fee-bump relayer) and app (Vite + React + Tailwind UI with a Judge Mode). Deployed to Stellar testnet: policy contract CBXDUQIFG7MUQ3B7ZKI7WEHHYKNAH7DPE5XDOMHJIAS5SV4W5N5LPIBL and Test USDC (TUSD) CBHJCT32QTBFTCW7MMUV4UYRHFYYWCFRVTXPGR3FFY6X2W3SGFMJOGYQ; IDs and deploy hashes are in SUBMISSION.md.",
    integrate:
      "Install the workspace, then run the contract tests and the SDK/server tests, or start the web app: npm run dev (app), npm run test:contracts (Rust), npm test (sdk + server). Reuse the typed SDK in sdk/ or call the deployed contract; the entry points and data model are listed in MAP.md, with deployment facts in SUBMISSION.md.",
    quickstart: 'npm install; npm run test:contracts; npm test',
    reach: 'Open an issue on GitHub (eleven-smg/guardrail)',
    reachUrl: 'https://github.com/eleven-smg/guardrail/issues',
    honesty:
      'The repo README is a short summary and SUBMISSION.md is marked in progress. No hosted live demo was linked when checked (GitHub Pages returned 404) — run it locally. Testnet only; MIT licence.',
  },
  {
    id: 'payperpage',
    name: 'PayPerPage',
    tag: 'x402 · Publisher paywall',
    pricing: 'Free',
    by: 'eleven-smg',
    repo: 'https://github.com/eleven-smg/payperpage',
    what: 'An x402 pay-per-page toolkit for publishers on Stellar. Put a paywall in front of any Express or Next.js route: readers pay per article in Test USDC (TUSD) on testnet, and AI agents pay autonomously over the machine-readable HTTP 402 flow (x402 v2, scheme "exact", network "stellar:testnet").',
    built: "A pnpm monorepo: @payperpage/core (x402 v2 types, 402 builder, pricing, paywall JWTs, receipts/stats), @payperpage/middleware (paywall() for Express, withPaywall() for Next.js), @payperpage/agent (paid-fetch client, CLI and an MCP tool fetch_paid_url), a self-hosted x402 facilitator (apps/verifier: /verify, /settle, /supported) and a demo blog + publisher dashboard (apps/web). 56 unit/integration tests, and an e2e script that settles real testnet payments (README).",
    integrate:
      "Clone the repo, then run setup (generates testnet-only keys, deploys the TUSD asset, seeds articles) and the judge launcher (boots the verifier + demo blog and prints the URL). Drop paywall() or withPaywall() into your own routes; agents can call pnpm agent fetch <url> --json or add the MCP server. Needs Node 22 or newer.",
    quickstart: 'pnpm install; pnpm run setup; pnpm run judge',
    reach: 'Open an issue on GitHub (eleven-smg/payperpage)',
    reachUrl: 'https://github.com/eleven-smg/payperpage/issues',
    honesty:
      'Testnet only: TUSD is a demo token issued by the project (not Circle USDC), the browser demo uses an embedded testnet key, and storage is a JSON file. No hosted demo linked — run it locally. MIT licence.',
  },
  {
    id: 'telegram-stellar-pay',
    name: 'Telegram Stellar Pay (OrbitPay)',
    tag: 'Telegram · Social payments',
    pricing: 'Free',
    by: 'eleven-smg',
    repo: 'https://github.com/eleven-smg/telegram-stellar-pay',
    what: 'A non-custodial Stellar wallet and social-payments layer that lives inside Telegram: a @username is the address. /tip, /split, /pay and /register work from chat; a Mini App handles signing, balances, receipts and username registration against a Soroban registry on testnet, and agents can pay for chat-native services over an x402-style HTTP 402 flow.',
    built: "Vite + React Mini App (keypair kept in the browser, signs client-side with @stellar/stellar-sdk), a Fastify server (REST API, grammY bot handlers, Horizon indexer, x402 verifier, JSON store) and a Soroban username-registry contract. On testnet: registry CBG7LS2UPURXQPYUAQMGSGP6HUHL2RB7YI7JAANFUXCTALOBPN5TLI75 and Test USDC (TUSD) SAC CA2QB5IPABPJSPKQSFNVQEU45Y6KN2SL457QPEZUNJU5FHNWJCM74V72. Tip, split, payment-request and x402 receipts are listed with hashes in docs/EVIDENCE.md, and Demo Mode simulates the chat without a bot token.",
    integrate:
      "Clone the repo and run the three commands below, open http://localhost:5173, then use Judge Mode → Seed demo to see the tip, split, request and x402 receipts. Architecture, the registry interface and the demo script are in MAP.md, SUBMISSION.md and docs/EVIDENCE.md. The registry contract ID above is the on-chain piece another app can read.",
    quickstart: 'pnpm install; pnpm setup; pnpm dev   # then open http://localhost:5173',
    reach: 'Open an issue on GitHub (eleven-smg/telegram-stellar-pay)',
    reachUrl: 'https://github.com/eleven-smg/telegram-stellar-pay/issues',
    honesty:
      'There is no root README at check time (SUBMISSION.md, MAP.md and docs/ carry the docs). A live bot needs a BotFather token and a public HTTPS host — human steps listed in SUBMISSION.md. Testnet only, TUSD is a demo asset; no hosted demo linked.',
  },
  {
    id: 'proof-of-impact',
    name: 'Proof of Impact',
    tag: 'Milestone funding · Escrow',
    pricing: 'Free',
    by: 'eleven-smg',
    repo: 'https://github.com/eleven-smg/proof-of-impact',
    what: 'Milestone and impact funding with verifiable on-chain campaign contracts. An NGO opens a campaign with a goal, a deadline and ordered milestones; donors give once or stream their gift linearly over time; funds sit in escrow. Evidence bundles (invoices, receipts, photos) are hashed on-chain, a pre-committed auditor panel attests, and quorum releases the milestone tranche. Rejections, expiry or cancellation open pro-rata refunds.',
    built: "Soroban campaign and factory contracts plus a test TUSD asset, a Fastify + node:sqlite backend (REST API, event indexer, evidence store, demo signer) and a React + Vite + Tailwind web app (dashboard, campaign pages, NGO / auditor / donor consoles, metadata browser). The README reports 43/43 campaign contract tests, 8/8 factory tests and 28/28 backend tests. Live on testnet: campaign vault CAROMWAS77CBKEW34Y2ENUWCTB7PNS6GXI4FH6F2PXPXEFXRSGVXVVRL and factory CCK5ICAYUH4W5PJSBPDIYPS47VC4Y3NUVYNG3NUCGT66PVYCVLQHMVFZ, with two seeded demo campaigns and 19 real testnet transactions listed in the README.",
    integrate:
      "Requires Node 22.6 or newer. One launcher sets up and starts everything: pnpm judge runs setup if needed, then the API on 127.0.0.1:8787 and the web app on http://localhost:5173. Run pnpm test for the contract + backend tests. Deployment IDs are in DEPLOYMENTS.md and data/deploy.json; the step-by-step judge walkthrough is in JUDGE_GUIDE.md.",
    quickstart: 'pnpm install; pnpm judge   # then open http://localhost:5173',
    reach: 'Open an issue on GitHub (eleven-smg/proof-of-impact)',
    reachUrl: 'https://github.com/eleven-smg/proof-of-impact/issues',
    honesty:
      'Testnet only (TUSD is a demo token). Some actions are API/script only — evidence upload, refund claim, expiry, factory launch and judge seed are not wired as UI buttons. No hosted demo linked — run it locally.',
  },
  {
    id: 'proofgate',
    name: 'Proofgate',
    tag: 'Soroban upgrades · Verifier',
    pricing: 'Free',
    by: 'Soro-merge',
    repo: 'https://github.com/Soro-merge/proofgate',
    live: 'https://soro-merge.github.io/proofgate/',
    what: "A Soroban contract that cannot be upgraded until the new wasm has a 2-of-3 attester quorum from an immutable allowlist (never the contract's own admin) and an enforced review delay — with receipts anyone can recompute. Ships a deterministic guard verifier/scanner (10 rules), policy-as-code checks with SARIF and Markdown output, and a timelocked registry.",
    built: "A Rust workspace: the on-chain policy gate and timelocked registry contracts, the guard CLI (scanner, policy checks, verification, published JSON Schemas), a composite GitHub Action, prebuilt binaries on the v3.0.0 release and a live dashboard. On Stellar testnet: registry CBEQFVNL5Q3MXKGVFZ4H3GNAPISJJJ7DAOLIEYNXGCKNMRNACPNB5WZX, guarded contract CDUQ4WEWL3HBWVKMUAYFC4T4ANRE73ZA5V4O4KQGXINVDTYQ5YEXL26F, three attestation transactions and a successful guarded upgrade (tx cf4de250…d75978), per the repo README.",
    integrate:
      "Download the guard binary for your OS (plus its .sha256) from the v3.0.0 release into bin/, then run the demo (scripts/demo.sh, or scripts/demo.ps1 on Windows PowerShell). Add the repo's composite action to your CI, or run guard policy init and guard policy check on a repo. Source, schemas, docs and the hosted dashboard are linked here.",
    quickstart: 'powershell -ExecutionPolicy Bypass -File scripts/demo.ps1',
    reach: 'Open an issue on GitHub (Soro-merge/proofgate)',
    reachUrl: 'https://github.com/Soro-merge/proofgate/issues',
    honesty:
      'The default demo is an offline replay against the recorded testnet IDs; publishing a fresh attestation needs --live plus the Stellar CLI and a testnet identity. Maintained under Soro-merge (not eleven-smg). MIT licence.',
  },
]
