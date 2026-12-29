# Queue — remaining items (updated 2026-12-29 17:15 UTC)

HEAD `fd63c7f` (= `origin/main`) · live <https://glorybuilds.github.io/stellar-playbook/> (Pages run 52568021498, success) · tests 114/114 in 8 files · Phase 1: 14/15 DONE.

Items are ordered by what blocks the Phase 1 submission (deadline 2026-12-29 20:00 UTC). Status values: `PENDING`, `IN PROGRESS`, `BLOCKED`, `DONE`.

| # | Item | Owner | Status | What "done" requires (evidence) | Notes / last check |
|---|---|---|---|---|---|
| 1 | **DoraHacks BUIDL submission** (P1.T12) | Agent (lead) via signed-in browser | **IN PROGRESS** | DoraHacks project page shows the BUIDL submitted; real submission URL + BUIDL ID written into `SUBMISSION.md`, `DONE.md` §9, `project-memory/STATE.json` (`submission`), `STATUS.json` (`p1_t12`), `CHECKLIST.md` P1.T12 → DONE; confirmation screenshot / JSON in `docs/submission/dorahacks-submission.json` | Registration DONE (per lead). At 17:13 UTC: `docs/submission/` absent, `submitted: false`, no URL. Copy ready in `SUBMISSION.md`. Do not mark DONE without the URL/ID. |
| 2 | **Lead final commit + push of the uncommitted/untracked batch** | Lead | **PENDING** | `git status` clean; `origin/main` = new HEAD; Pages + Tests runs success on the new commit; live URL 200; Pages-hosted video URL 200 | At 17:31 UTC: untracked `DONE.md`, `SUBMISSION.md`, `demo-video.mp4`, `public/demo-video.mp4`, `docs/demo/` (`storyboard.json`, `poster.jpg`), `docs/screenshots/live-verify-{home,learn,marketplace,handles}.png`, `project-memory/QUEUE.md`, `project-memory/STATE.json`; modified `README.md`, `docs/FEATURE-GUIDE.md`, `project-memory/{AUDIT,BACKLOG,CHECKLIST,HUMAN-TASKS,PROGRESS,ROADMAP,SESSION_LOG}.md`, `project-memory/STATUS.json`. |
| 3 | **README + FEATURE-GUIDE test-count sync** (and video wording / DONE.md / SUBMISSION.md links) | Lead | **IN PROGRESS — edits in working tree, uncommitted** | Committed README.md + docs/FEATURE-GUIDE.md say 114 tests in 8 files; video described as recorded with path + working Pages URL; DONE.md / SUBMISSION.md linked | Working-tree edits seen 17:30 UTC already do this (114 tests in 8 files, Demo video section linking `demo-video.mp4` and `https://glorybuilds.github.io/stellar-playbook/demo-video.mp4`, DONE.md/SUBMISSION.md links, CI note). At commit `fd63c7f` both still say 83 in 6 and call the video not built. **Pages video URL returned HTTP 404 at 17:30 UTC** until `public/demo-video.mp4` is pushed. |
| 4 | **Demo video frame verification + `docs/demo/README.md`** | Video worker | **PENDING** | `docs/demo/README.md` written with ffprobe facts, the real tx hash shown in the video, and scene/frame verification notes | `demo-video.mp4` exists (6,565,602 bytes; ffprobe: h264 1920×1080 + aac, 163.21 s; 19 scenes / SAPI Zira per recording worker); `docs/demo/poster.jpg` present (207,587 bytes); `docs/demo/README.md` still absent at 17:31 UTC. |
| 5 | **Working public video URL** | Agent (lead) / account owner | **PENDING** | A URL that returns HTTP 200 for the video: either the Pages URL `https://glorybuilds.github.io/stellar-playbook/demo-video.mp4` (after `public/demo-video.mp4` is committed + pushed + Pages redeploys — **404 at 17:30 UTC**) or a real external upload URL; recorded in `SUBMISSION.md`, `STATE.json` (`video`), `DONE.md` §8 | No external upload exists; Pages URL not live yet. Not invented. |
| 6 | **Live re-verification after the final push** | Lead / evidence worker | **PENDING** | After item 2: new Pages run success URL recorded in `STATE.json` (`pages_run`) + `STATUS.json` (`live_commit`, `pages_run`); live HTTP 200 check + browser spot-check of 5 tabs and Marketplace 6 cards | Bundle will likely keep the same content hash (`index-BFZkLT1z.js`) because no `src/` file changes unless the lead edits app code. |
| 7 | **Update P1.T12 status everywhere once submitted** | Agent (lead) / evidence worker | **PENDING** (depends on 1) | `CHECKLIST.md` P1.T12 → DONE with URL; `STATUS.json` `phase1_done` 15/15, `overall_pct` 55, `status` FINAL; `STATE.json` `submission.status` SUBMITTED + URL; `DONE.md` §9 and `SUBMISSION.md` status box updated | Until then Phase 1 stays 14/15 (51%) and `submission.status` stays PENDING. |

## Not shipped — Phase 2/3 queue (do NOT claim in the submission)

| Item | Status | Backlog |
|---|---|---|
| Own deployed smart contract; Soroban contract lesson | NOT SHIPPED | B24, B28 |
| Full Build-on-Stellar workspace (projects public/private, issues, guides, bounties, applications, ranking) | NOT SHIPPED | B11, B13, B14, B28 |
| Community-taught classes and events (Playbook drops, live classes, RSVP, replays) | NOT SHIPPED | B15, B16, B28 |
| Groups / DMs / payment requests | NOT SHIPPED | B2, B17, B19, B28 |
| Real SEP-2 federation server + `stellar.toml` + on-chain handle registry + wallet ownership proof (signature check) + server-side one-time tag expiry | NOT SHIPPED (Verified Handles is a client-side `localStorage` demo, self-declared, no signature check) | B1, B3, B4 |
| Editable in-browser code in lessons | NOT SHIPPED (code panels read-only; only Lesson 3 amount/memo editable) | B24 |
| Paid / escrowed Marketplace listings, payments, checkout, submissions flow | NOT SHIPPED (Marketplace is free, static, 6 listings linking to sibling repos, not audited by us) | B22, B28 |
| Accounts / sign-in, backend, database, cross-device sync | NOT SHIPPED | B28 |
| Campaigns, wallet integrations, Telegram mini-app, paste-guard extension, Opportunities filters/alerts | NOT SHIPPED | B6, B7, B5, B20, B21, B23 |
| Showcase/Opportunities live data fetching + deadline tracking | NOT SHIPPED (static, curl-verified 2026-12-29) | B21 |

## Done in the final batch (for reference — no action needed)

- `fd63c7f` committed + pushed: 6 test files renamed `tests/*.test.mjs` → `tests/*.test.js`; `tests/constella.test.js` (15) + `tests/constella-flows.test.js` (16) added; `.github/workflows/test.yml` added; `.gitignore` +`.demo-video-work/`; FEATURE-GUIDE `.test.js` mentions.
- `npx vitest run`: 114 passed (114) in 8 files — 16:47:39 UTC (confirmation 17:12:59 UTC).
- GitHub Actions Tests run 52568021587 success; Pages run 52568021498 success on `fd63c7f`; live HTTP 200 re-checked 16:58 UTC.
- `DONE.md`, `SUBMISSION.md`, `STATE.json`, `QUEUE.md` written; trackers refreshed (`CHECKLIST`, `PROGRESS`, `STATUS.json`, `ROADMAP`, `AUDIT`, `SESSION_LOG`, `HUMAN-TASKS`, `BACKLOG` B25–B28 appended).
- `demo-video.mp4` recorded from the live site; `docs/demo/storyboard.json` + `docs/demo/poster.jpg` and `public/demo-video.mp4` copy in the working tree (untracked).
- Lead working-tree edits to `README.md` + `docs/FEATURE-GUIDE.md` (seen 17:30 UTC, uncommitted): 114 tests in 8 files, Demo video section, DONE.md/SUBMISSION.md links, CI note.
