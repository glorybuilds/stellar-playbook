# Human-only tasks / open human actions

Updated 2026-12-31 11:00 UTC. The app, repo, tests, CI, deploy, video, evidence docs and the DoraHacks submission (Build 57727, application 63488) are done. **Phase 1: 15/15 DONE.** Deadline extended to **2027-01-01 17:00 UTC** (DoraHacks API timeline_end 1798822800). No human action is currently required.

1. **DoraHacks registration for *Stellar Hacks: Full Orbit*** — **DONE** (signed-in session handle `eleven-smg`; the account's submissions list was read back via the API).
   - Hackathon page: <https://dorahacks.io/hackathon/stellar-hacks-full-orbit/detail>
   - Deadline is now **2027-01-01 17:00 UTC** (DoraHacks display 2027/01/01 18:00 UTC+1; API `timeline_end` 1798822800, `is_extended: true`).

2. **GitHub account for the public repo** — **RESOLVED** 2026-12-29 ~05:45 UTC: pushed with the only active vault identity **@glorybuilds**.
   - Repo: <https://github.com/glorybuilds/stellar-playbook> (public, `main`, MIT, HEAD `4a377bd`, 10 commits)
   - Live demo: <https://glorybuilds.github.io/stellar-playbook/> (serving `4a377bd`, Pages run 52587357548 success; index HTTP 200 re-checked 18:53 UTC)
   - Hosted demo video: <https://glorybuilds.github.io/stellar-playbook/demo-video.mp4> (HTTP 200, 6,565,602 bytes, video/mp4, checked 18:53 UTC)
   - Tell the lead if you want it moved to `dhillic` instead.

3. **DoraHacks BUIDL submission (P1.T12)** — **DONE** 2026-12-31 10:34:47 UTC. **Build 57727** — <https://dorahacks.io/build/57727> — submitted to *Stellar Hacks: Full Orbit* (hackathon 2507), application id **63488**, Default Track (4848), status code 4; links include the repo, live site and hosted demo video. Created with `POST /api/v1/hub/buidls/v2` and submitted with `POST /api/v1/hub/hackathons/2507/publish-buidl` (both HTTP 200) from the signed-in dorahacks.io tab after the UI Create-Build modal froze; confirmed by `GET /api/v1/hub/hackathons/2507/buidls/me` (row id 63488, buidl.id 57727). Proof: [`docs/submission/dorahacks-submission.json`](../docs/submission/dorahacks-submission.json).
   - A human may still be needed only if DoraHacks later asks for account details not recorded in this repo (name, email, country/timezone, socials) — **these must not be invented**.
   - Remaining non-blocking item: a screenshot of the build page under `docs/submission/` once the shared Chrome browse extension recovers (P1.5.1 in ROADMAP.md).

4. **Public video URL** — **DONE**. The recorded video is committed in `4a377bd` (`demo-video.mp4` at repo root and `public/demo-video.mp4`, 6,565,602 bytes, H.264 1920×1080 + AAC, 163.21 s, 30 fps, 19 scenes, narrated with SAPI Zira) and reachable at <https://glorybuilds.github.io/stellar-playbook/demo-video.mp4> — **HTTP 200**, Content-Length 6,565,602, Content-Type video/mp4 (checked 18:44 and 18:53 UTC). No external video-host upload exists or is needed while this URL returns 200; if DoraHacks insists on a non-GitHub host, upload the file to a real host and record the URL, do not invent one.

5. **Lead-only follow-ups (not human-account tasks, listed so nothing is lost)**
   - **Done in `4a377bd`** (committed 18:30:58 UTC + pushed = `origin/main`, 10 commits): `DONE.md`, `SUBMISSION.md`, `demo-video.mp4`, `public/demo-video.mp4`, `docs/demo/` (`README.md`, `storyboard.json`, `poster.jpg`), `docs/screenshots/live-verify-*.png`, refreshed `project-memory/` with `STATE.json` + `QUEUE.md`, and README/FEATURE-GUIDE sync to 114 tests in 8 files + Demo video section. Verified: CI Tests run 52587357607 success, Pages run 52587357548 success (both on `4a377bd`), live index 200, hosted video URL 200, README/guide counts say 114/8.
   - **Done 2026-12-31:** evidence refresh + `docs/submission/dorahacks-submission.json` committed and pushed as `98dd931`; P1.T12 recorded DONE with Build 57727 / application 63488; ROADMAP Phase 1.5 items added.
   - **Remaining (non-blocking, post-submission):** P1.5.2 refresh demo video to cover every section; P1.5.3 Soroban on-chain proof; P1.5.4 recorded end-to-end flow proof; P1.5.5 more tests; P1.5.6 `docs/EVIDENCE.md`; P1.5.7 blind judges; P1.5.8 guide/tour refresh; P1.5.1 screenshot when Chrome recovers.
   - **No longer pending:** video worker frame verification + `docs/demo/README.md` (done, committed in `4a377bd`; tx hashes `4fceb767…` ledger 6507729 and `499c3296…` ledger 6507724 re-confirmed on Horizon 17:49 UTC).
