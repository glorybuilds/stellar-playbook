// seed.js — real data for the Showcase and Opportunities pages (P1.T05, P1.T06).
// Everything below is real; no invented projects, stats or links.

// ---------------------------------------------------------------------------
// URL VERIFICATION — Worker B (original 6), re-verified and expanded by Worker D,
// 2026-12-29 11:25–11:34 UTC. Each link checked in PowerShell with:
//   curl.exe -s -o NUL -w "%{http_code}" -L --max-time 20 -A "Mozilla/5.0" <url>
//
// INCLUDED — SHOWCASE (all 200 with -L unless noted):
//   200  https://developers.stellar.org/docs/build/apps/example-application-tutorial
//   301  https://www.freighter.app/   (no-follow returns 301 -> https://varialwallet.com/;
//        with -L it ends at 200 on varialwallet.com. The Freighter wallet was renamed
//        Varial, same wallet built by SDF. Task-specified URL kept; browsers follow the
//        redirect automatically. Rename confirmed on varialwallet.com and by the DoraHacks
//        Full Orbit page: "Freighter became Varial".)
//   200  https://lab.stellar.org/
//   200  https://github.com/stellar/js-stellar-sdk
//   200  https://stellar.github.io/js-stellar-sdk/
//   200  https://github.com/stellar/stellar-protocol/blob/master/ecosystem/sep-0002.md
//   200  https://developers.stellar.org/docs/build/smart-contracts/overview
//   200  https://github.com/stellar/soroban-examples
//
// INCLUDED — OPPORTUNITIES (all 200 with -L unless noted):
//   200  https://communityfund.stellar.org/
//   200  https://stellar.org/grants-and-funding
//   200  https://developers.stellar.org/docs
//   200  https://quest.stellar.org/
//   200  https://www.risein.com/stellar
//   405  https://dorahacks.io/hackathon/stellar-hacks-full-orbit/detail
//        Bot wall, UA-dependent: curl's default UA AND a short "Mozilla/5.0" UA both get
//        405; a full browser UA
//        ("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko)
//        Chrome/131.0.0.0 Safari/537.36" + Accept/Accept-Language headers) returns 200.
//        Page content confirmed via browser-path fetch: Stellar Hacks: Full Orbit, $10,000
//        prize pool paid in XLM to the top ten, no required theme, open-source repo +
//        something running on Stellar required. Deadline extended to 2027-01-01 17:00 UTC
//        (original deadline 2026-12-29 20:00 UTC).
//   200  https://stellar.org/events
//   200  https://stellar.org/community
//
// CHECKED AND EXCLUDED (failed — must not be linked):
//   404  https://stellar.org/fund   (old SDF Community Fund page is gone)
//   308  https://www.stellar.org/fund  (redirects to https://stellar.org/fund -> 404)
//        -> replaced with the live Stellar Community Fund site: communityfund.stellar.org (200)
//
// Also verified reachable (candidate list, not linked here): stellar.org/ (+ /ecosystem,
// /blog/, /case-studies), github.com/stellar/stellar-core, all returned 200 on 2026-12-29.
//
// NPM PACKAGES referenced by showcase snippets (registry check, 2026-12-29):
//   200  https://registry.npmjs.org/@stellar/stellar-sdk        (latest 17.5.0)
//   200  https://registry.npmjs.org/@stellar/freighter-api      (deprecated; still works)
//   200  https://registry.npmjs.org/@stellar/varial-sdk         (latest 7.0.0, the
//        renamed package — README: "previously published as @stellar/freighter-api")
// Snippets were checked against the official README/docs/types on 2026-12-29:
//   - js-stellar-sdk README & lib/esm/horizon/server.d.ts: Horizon.Server, loadAccount,
//     TransactionBuilder, Operation.payment, Asset.native, Networks.TESTNET, BASE_FEE
//   - SEP-0002 spec text: /federation?q=...&type=name lookup example
//   - Soroban docs overview + setup: stellar contract init/build, Rust wasm32v1-none target
//   - soroban-examples README: git clone, cd increment, cargo test, stellar contract build,
//     stellar keys generate --global alice --network testnet --fund, stellar keys address
// ---------------------------------------------------------------------------

export const SHOWCASE = [
  {
    id: 'basicpay-tutorial',
    tag: 'Tutorial',
    name: 'BasicPay — the official tutorial app',
    what: "Stellar's official example-application tutorial: build BasicPay, a real payment app that runs on testnet, step by step.",
    url: 'https://developers.stellar.org/docs/build/apps/example-application-tutorial',
    snippet: 'npm install @stellar/stellar-sdk',
    snippetNote: 'The JavaScript SDK this tutorial builds with — run it in your project folder.',
  },
  {
    id: 'freighter-varial',
    tag: 'Wallet',
    name: 'Varial wallet (formerly Freighter)',
    what: "Stellar's browser-extension wallet built by SDF, renamed from Freighter to Varial. freighter.app now redirects to varialwallet.com.",
    url: 'https://www.freighter.app/',
    snippet: `// npm install @stellar/varial-sdk
import { requestAccess } from '@stellar/varial-sdk'

const { address, error } = await requestAccess()
if (error) throw new Error('Wallet not connected')
console.log('Connected wallet:', address)`,
    snippetNote: "Ask the wallet for access and log the user's public address. @stellar/varial-sdk is the renamed @stellar/freighter-api package.",
  },
  {
    id: 'stellar-lab',
    tag: 'Tool',
    name: 'Stellar Lab',
    what: "Stellar's in-browser playground: create and fund testnet accounts, build and submit transactions, inspect XDR — before writing any app.",
    url: 'https://lab.stellar.org/',
    snippet: `# Create a funded testnet identity with the Stellar CLI
stellar keys generate --global alice --network testnet --fund
stellar keys address alice`,
    snippetNote: 'Then paste the printed address into Stellar Lab to inspect the account and try transactions. Requires the Stellar CLI.',
  },
  {
    id: 'js-sdk',
    tag: 'SDK',
    name: 'Stellar JavaScript SDK on GitHub',
    what: 'Source and README for @stellar/stellar-sdk — the main Stellar client library for JavaScript, covering Horizon, Stellar RPC, and building and signing transactions.',
    url: 'https://github.com/stellar/js-stellar-sdk',
    snippet: `import { Horizon } from '@stellar/stellar-sdk'

const server = new Horizon.Server('https://horizon-testnet.stellar.org')
const account = await server.loadAccount(publicKey)
const xlm = account.balances.find((b) => b.asset_type === 'native')
console.log('XLM balance:', xlm.balance)`,
    snippetNote: 'Load an account from testnet Horizon and print its XLM balance. Run npm install @stellar/stellar-sdk first.',
  },
  {
    id: 'js-sdk-docs',
    tag: 'Docs',
    name: 'Stellar JS SDK API reference',
    what: 'Generated API docs for @stellar/stellar-sdk — a JavaScript library for communicating with a Stellar Horizon server and Stellar RPC.',
    url: 'https://stellar.github.io/js-stellar-sdk/',
    snippet: `import { Asset, BASE_FEE, Horizon, Networks, Operation, TransactionBuilder } from '@stellar/stellar-sdk'

const server = new Horizon.Server('https://horizon-testnet.stellar.org')
const source = await server.loadAccount(sender)
const tx = new TransactionBuilder(source, { fee: BASE_FEE, networkPassphrase: Networks.TESTNET })
  .addOperation(Operation.payment({ destination: receiver, asset: Asset.native(), amount: '10' }))
  .setTimeout(30)
  .build()`,
    snippetNote: 'Build an unsigned 10 XLM testnet payment transaction — sign it with your keypair, then submit it to Horizon.',
  },
  {
    id: 'sep-0002-federation',
    tag: 'Standard',
    name: 'SEP-0002: Federation protocol',
    what: 'The Stellar protocol standard that maps email-like Stellar addresses such as name*yourdomain.com to account IDs, so one address works across wallets and services.',
    url: 'https://github.com/stellar/stellar-protocol/blob/master/ecosystem/sep-0002.md',
    snippet: `# Resolve an email-like Stellar address to an account ID (SEP-0002)
curl -s "https://FEDERATION_SERVER/federation?q=bob*stellar.org&type=name"`,
    snippetNote: 'The federation lookup example from the spec — swap in your federation server host. The spec also defines type=id, type=txid and forwarding lookups.',
  },
  {
    id: 'smart-contracts-overview',
    tag: 'Contracts',
    name: 'Smart contracts on Stellar — overview',
    what: 'Official overview of Soroban smart contracts: Rust contracts compiled to WebAssembly, the Soroban Rust SDK, the Stellar CLI, storage, rent and authorization.',
    url: 'https://developers.stellar.org/docs/build/smart-contracts/overview',
    snippet: `rustup target add wasm32v1-none
stellar contract init my-contract
cd my-contract
stellar contract build`,
    snippetNote: 'Add the Wasm target, scaffold a Rust contract with the Stellar CLI, then build it. The page links the full getting-started guide.',
  },
  {
    id: 'soroban-examples',
    tag: 'Examples',
    name: 'Soroban example contracts',
    what: 'Official repo of example Soroban smart contracts in Rust — hello_world, increment, token, atomic_swap, cross_contract and more, each with tests. Educational, not audited.',
    url: 'https://github.com/stellar/soroban-examples',
    snippet: `git clone https://github.com/stellar/soroban-examples
cd soroban-examples/increment
cargo test
stellar contract build`,
    snippetNote: "Clone the official examples, run the increment contract's tests, then build its Wasm. Needs Rust and the Stellar CLI.",
  },
]

export const OPPORTUNITIES = [
  {
    id: 'scf',
    tag: 'Grant',
    title: 'Stellar Community Fund (SCF)',
    what: "SDF's open-application awards program for developers and startups building on Stellar and Soroban — apply for funding to take a validated idea to launch.",
    url: 'https://communityfund.stellar.org/',
    cta: 'Apply',
  },
  {
    id: 'grants-hub',
    tag: 'Funding',
    title: 'Stellar Grants & Funding hub',
    what: "SDF's overview of every funding route on Stellar — SCF awards, the Soroban Audit Bank, matching funds and more.",
    url: 'https://stellar.org/grants-and-funding',
    cta: 'Browse funding',
  },
  {
    id: 'dev-docs',
    tag: 'Docs',
    title: 'Stellar developer docs & quickstart',
    what: 'Official documentation that takes you from zero to your first transaction and your first app on Stellar.',
    url: 'https://developers.stellar.org/docs',
    cta: 'Read the docs',
  },
  {
    id: 'stellar-quest',
    tag: 'Learn by doing',
    title: 'Stellar Quest',
    what: 'Gamified challenges that teach Stellar development in the browser — level up by completing quests.',
    url: 'https://quest.stellar.org/',
    cta: 'Play quests',
  },
  {
    id: 'risein-stellar',
    tag: 'Programs',
    title: 'Rise In — Stellar programs',
    what: "Rise In's Stellar hub: hackathons, bounties, jobs, bootcamps and courses around the Stellar ecosystem.",
    url: 'https://www.risein.com/stellar',
    cta: 'See opportunities',
  },
  {
    id: 'dorahacks-full-orbit',
    tag: 'Hackathon',
    title: 'Stellar Hacks: Full Orbit (DoraHacks)',
    what: 'The DoraHacks Stellar hackathon — $10,000 prize pool, no required theme, open to anything built on Stellar. Deadline extended to 2027-01-01 17:00 UTC (per the page on 2026-12-29).',
    url: 'https://dorahacks.io/hackathon/stellar-hacks-full-orbit/detail',
    cta: 'View hackathon',
  },
  {
    id: 'stellar-events',
    tag: 'Events',
    title: 'Stellar Events Hub',
    what: "SDF's events hub: the Meridian conference, Stellar House gatherings, community meetups and the weekly Stellar Developer and Protocol Meeting.",
    url: 'https://stellar.org/events',
    cta: 'See events',
  },
  {
    id: 'stellar-community',
    tag: 'Community',
    title: 'Stellar Community hub',
    what: "SDF's community hub — find the Stellar Discord, r/Stellar, Stellar Stack Exchange, GitHub, the ambassador program and newsletters in one place.",
    url: 'https://stellar.org/community',
    cta: 'Join the community',
  },
]
