// seed.js — real data for the Showcase and Opportunities pages (P1.T05, P1.T06).
// Everything below is real; no invented projects, stats or links.

// ---------------------------------------------------------------------------
// URL VERIFICATION — Worker B, 2026-12-29. Each link checked with:
//   curl.exe -s -o NUL -w "%{http_code}" <url>
//
// INCLUDED:
//   200  https://developers.stellar.org/docs/build/apps/example-application-tutorial
//   301  https://www.freighter.app/   (3xx; redirects to varialwallet.com — the Freighter
//        wallet was renamed Varial, same wallet built by SDF. Task-specified URL kept;
//        browsers follow the redirect automatically. Rename confirmed on varialwallet.com
//        and by the DoraHacks Full Orbit page: "Freighter became Varial".)
//   200  https://lab.stellar.org/
//   200  https://quest.stellar.org/
//   200  https://communityfund.stellar.org/
//   200  https://stellar.org/grants-and-funding
//   200  https://developers.stellar.org/docs
//   200  https://www.risein.com/stellar
//   405  https://dorahacks.io/hackathon/stellar-hacks-full-orbit/detail
//        (405 ONLY for curl's default user-agent; the same request with a normal browser
//        User-Agent returns 200 — DoraHacks' bot wall blocks the curl UA. The page loads
//        fine in a browser and its content was confirmed: Stellar Hacks: Full Orbit,
//        $10,000 prize pool, submission deadline 2026-12-29 20:00 UTC.)
//
// CHECKED AND EXCLUDED (failed — must not be linked):
//   404  https://stellar.org/fund   (old SDF Community Fund page is gone)
//   308  https://www.stellar.org/fund  (redirects into the 404 above)
//        -> replaced with the live Stellar Community Fund site: communityfund.stellar.org (200)
//
// NPM PACKAGES referenced by showcase snippets (registry check, 2026-12-29):
//   200  https://registry.npmjs.org/@stellar/stellar-sdk
//   200  https://registry.npmjs.org/@stellar/freighter-api
// ---------------------------------------------------------------------------

export const SHOWCASE = [
  {
    id: 'basicpay-tutorial',
    tag: 'Tutorial',
    name: 'BasicPay — the official tutorial app',
    what: "Stellar's official example-application tutorial: build BasicPay, a real payment app that runs on testnet, step by step.",
    url: 'https://developers.stellar.org/docs/build/apps/example-application-tutorial',
    snippet: 'npm install @stellar/stellar-sdk',
    snippetNote: 'The JavaScript SDK this tutorial builds with.',
  },
  {
    id: 'freighter-varial',
    tag: 'Wallet',
    name: 'Varial wallet (formerly Freighter)',
    what: "Stellar's browser and mobile wallet, built by SDF. Named Freighter until recently — freighter.app now points to Varial.",
    url: 'https://www.freighter.app/',
    snippet: 'npm install @stellar/freighter-api',
    snippetNote: 'Official npm package that connects a web app to the wallet.',
  },
  {
    id: 'stellar-lab',
    tag: 'Tool',
    name: 'Stellar Lab',
    what: "Stellar's in-browser playground: create and fund testnet accounts, build and submit transactions, inspect XDR — before writing any app.",
    url: 'https://lab.stellar.org/',
    snippet: 'https://lab.stellar.org/',
    snippetNote: 'Keep it open in a tab while you build — fastest way to test ideas.',
  },
  {
    id: 'stellar-quest-learn',
    tag: 'Learn',
    name: 'Stellar Quest Learn',
    what: 'Gamified Stellar lessons you play in the browser — learn accounts, payments and contracts by completing quests.',
    url: 'https://quest.stellar.org/',
    snippet: 'https://quest.stellar.org/',
    snippetNote: 'No setup needed — it runs entirely in the browser.',
  },
]

export const OPPORTUNITIES = [
  {
    id: 'scf',
    tag: 'Grant',
    title: 'Stellar Community Fund (SCF)',
    what: "SDF-run awards program for teams building on Stellar — apply for funding to take a validated idea to launch.",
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
    what: 'The current DoraHacks Stellar hackathon — $10,000 prize pool, no required theme. This project is submitted there.',
    url: 'https://dorahacks.io/hackathon/stellar-hacks-full-orbit/detail',
    cta: 'View hackathon',
  },
]
