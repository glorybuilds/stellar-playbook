# Human-only tasks / open human actions

Updated 2026-12-29 19:23 UTC. The app, repo, tests, CI, deploy, video and evidence docs are committed and live at `4a377bd`. What is left is listed here honestly.

1. **DoraHacks registration for *Stellar Hacks: Full Orbit*** — **DONE** (completed by the account owner before 16:50 UTC; reported by the lead — not re-checked by the evidence worker).
   - Hackathon page: <https://dorahacks.io/hackathon/stellar-hacks-full-orbit/detail>
   - Reminder: the DoraHacks page showed a deadline extension to 2027-01-01 17:00 UTC when checked at 11:30 UTC; we do **not** rely on it — treat 2026-12-29 20:00 UTC as the deadline.

2. **GitHub account for the public repo** — **RESOLVED** 2026-12-29 ~05:45 UTC: pushed with the only active vault identity **@glorybuilds**.
   - Repo: <https://github.com/glorybuilds/stellar-playbook> (public, `main`, MIT, HEAD `4a377bd`, 10 commits)
   - Live demo: <https://glorybuilds.github.io/stellar-playbook/> (serving `4a377bd`, Pages run 52587357548 success; index HTTP 200 re-checked 18:53 UTC)
   - Hosted demo video: <https://glorybuilds.github.io/stellar-playbook/demo-video.mp4> (HTTP 200, 6,565,602 bytes, video/mp4, checked 18:53 UTC)
   - Tell the lead if you want it moved to `dhillic` instead.

3. **DoraHacks BUIDL submission (P1.T12)** — **IN PROGRESS / PENDING** (no longer waiting on the human to register; the agent is entering the BUIDL in the signed-in browser). At 19:23 UTC there is no `docs/submission/dorahacks-submission.json` (the `docs/submission/` folder does not exist), no submission URL and no BUIDL ID.
   - A human may still be needed if the form hits a login/2FA/CAPTCHA wall, or to confirm the account's real contact details (name, email, country/timezone, socials) — **these are not recorded in this repo and must not be invented**; enter only real values supplied by the account owner.
   - Ready-to-paste text, links, tags and evidence: [`SUBMISSION.md`](../SUBMISSION.md). The video field can now use the working Pages URL above (HTTP 200).
   - When the BUIDL page shows the project as submitted: save the real page URL / BUIDL ID and a confirmation screenshot under `docs/submission/` (e.g. `docs/submission/dorahacks-submission.json`), then update `DONE.md` §9, `SUBMISSION.md` (status box + checklist), `project-memory/STATE.json` (`submission`), `project-memory/STATUS.json` (`p1_t12`, `submission`, `phase1_done` 15/15, `overall_pct` 55) and mark **P1.T12 DONE** in `project-memory/CHECKLIST.md`. Do **not** mark it DONE before that evidence exists.

4. **Public video URL** — **DONE**. The recorded video is committed in `4a377bd` (`demo-video.mp4` at repo root and `public/demo-video.mp4`, 6,565,602 bytes, H.264 1920×1080 + AAC, 163.21 s, 30 fps, 19 scenes, narrated with SAPI Zira) and reachable at <https://glorybuilds.github.io/stellar-playbook/demo-video.mp4> — **HTTP 200**, Content-Length 6,565,602, Content-Type video/mp4 (checked 18:44 and 18:53 UTC). No external video-host upload exists or is needed while this URL returns 200; if DoraHacks insists on a non-GitHub host, upload the file to a real host and record the URL, do not invent one.

5. **Lead-only follow-ups (not human-account tasks, listed so nothing is lost)**
   - **Done in `4a377bd`** (committed 18:30:58 UTC + pushed = `origin/main`, 10 commits): `DONE.md`, `SUBMISSION.md`, `demo-video.mp4`, `public/demo-video.mp4`, `docs/demo/` (`README.md`, `storyboard.json`, `poster.jpg`), `docs/screenshots/live-verify-*.png`, refreshed `project-memory/` with `STATE.json` + `QUEUE.md`, and README/FEATURE-GUIDE sync to 114 tests in 8 files + Demo video section. Verified: CI Tests run 52587357607 success, Pages run 52587357548 success (both on `4a377bd`), live index 200, hosted video URL 200, README/guide counts say 114/8.
   - **Remaining (non-blocking):** at 19:23 UTC `git status --short` shows no untracked files and these modified files: `docs/demo/README.md` (video worker's one-line wording clarification of frame-09, seen 18:49 UTC), plus the evidence worker's 18:58–19:23 UTC refresh of `DONE.md`, `SUBMISSION.md` and `project-memory/{AUDIT,CHECKLIST,HUMAN-TASKS,PROGRESS,QUEUE,ROADMAP,SESSION_LOG,STATE.json,STATUS.json}`. Commit or discard as desired; the committed versions are already in `4a377bd`.
   - **Remaining:** when the BUIDL submission confirms, record the real URL/ID in `docs/submission/`, `SUBMISSION.md`, `DONE.md` §9, `STATE.json`, `STATUS.json`, `CHECKLIST.md` P1.T12 → DONE.
   - **No longer pending:** video worker frame verification + `docs/demo/README.md` (done, committed in `4a377bd`; tx hashes `4fceb767…` ledger 6507729 and `499c3296…` ledger 6507724 re-confirmed on Horizon 17:49 UTC).
