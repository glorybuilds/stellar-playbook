# Human-only tasks / open human actions

Updated 2026-12-29 17:15 UTC. The app, repo, tests, CI and deploy are ready and the evidence docs are written. What is left is listed here honestly.

1. **DoraHacks registration for *Stellar Hacks: Full Orbit*** — **DONE** (completed by the account owner before 16:50 UTC; reported by the lead — not re-checked by the evidence worker).
   - Hackathon page: <https://dorahacks.io/hackathon/stellar-hacks-full-orbit/detail>
   - Reminder: the DoraHacks page showed a deadline extension to 2027-01-01 17:00 UTC when checked at 11:30 UTC; we do **not** rely on it — treat 2026-12-29 20:00 UTC as the deadline.

2. **GitHub account for the public repo** — **RESOLVED** 2026-12-29 ~05:45 UTC: pushed with the only active vault identity **@glorybuilds**.
   - Repo: <https://github.com/glorybuilds/stellar-playbook> (public, `main`, MIT, HEAD `fd63c7f`)
   - Live demo: <https://glorybuilds.github.io/stellar-playbook/>
   - Tell the lead if you want it moved to `dhillic` instead.

3. **DoraHacks BUIDL submission (P1.T12)** — **IN PROGRESS / PENDING** (no longer waiting on the human to register; the agent is entering the BUIDL in the signed-in browser). At 17:13 UTC there is no `docs/submission/dorahacks-submission.json`, no submission URL and no BUIDL ID.
   - A human may still be needed if the form hits a login/2FA/CAPTCHA wall, or to confirm the account's real contact details (name, email, country/timezone, socials) — **these are not recorded in this repo and must not be invented**; enter only real values supplied by the account owner.
   - Ready-to-paste text, links, tags and evidence: [`SUBMISSION.md`](../SUBMISSION.md).
   - When the BUIDL page shows the project as submitted: save the real page URL / BUIDL ID and a confirmation screenshot under `docs/submission/` (e.g. `docs/submission/dorahacks-submission.json`), then update `DONE.md` §9, `SUBMISSION.md` (status box + checklist), `project-memory/STATE.json` (`submission`), `project-memory/STATUS.json` (`p1_t12`, `submission`) and mark **P1.T12 DONE** in `project-memory/CHECKLIST.md`. Do **not** mark it DONE before that evidence exists.

4. **Working public video URL** — **PENDING**. The demo video is recorded: `demo-video.mp4` in repo root (1920×1080 H.264 + AAC, 163.21 s, 6,565,602 bytes, recorded from the live site, narrated; untracked at 17:31 UTC). A copy `public/demo-video.mp4` and poster `docs/demo/poster.jpg` are in the working tree; the lead's uncommitted README links it as <https://glorybuilds.github.io/stellar-playbook/demo-video.mp4>, which returned **HTTP 404 at 17:30 UTC** because `public/` is not committed/pushed yet. No external video-host upload exists. It becomes reachable at the Pages URL only after the lead commits + pushes + Pages redeploys; if DoraHacks needs a link right now, paste nothing until that URL returns 200 (or upload the file to a real host and record the URL) — do not invent one.

5. **Lead-only follow-ups (not human-account tasks, listed so nothing is lost)**
   - Commit + push the uncommitted/untracked batch (`DONE.md`, `SUBMISSION.md`, `demo-video.mp4`, `public/demo-video.mp4`, `docs/demo/` storyboard + poster, `docs/screenshots/live-verify-*.png`, refreshed `project-memory/` with `STATE.json` + `QUEUE.md`, and the README/FEATURE-GUIDE edits that sync test counts to 114 in 8 files and add the Demo video section).
   - Verify after the push: CI + Pages success for the new commit; live URL 200; Pages-hosted video URL `…/demo-video.mp4` returns 200; README/guide counts say 114 tests in 8 files.
   - Video worker: frame verification, tx hash shown in the video, write `docs/demo/README.md`.
