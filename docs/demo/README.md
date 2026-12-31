# Demo video — Constella / Stellar Commons

Verified on 2026-12-29 (video-worker check).

## File facts (ffprobe / SHA-256)

| Item | Value |
|---|---|
| File | `demo-video.mp4` (repo root) and identical copy `public/demo-video.mp4` (served by GitHub Pages after commit + deploy) |
| Size | 6,565,602 bytes (6.6 MB) |
| Duration | 163.21 s (163.214713 s) |
| Video | H.264, 1920×1080, 30 fps |
| Audio | AAC (narrated, Windows SAPI voice "Zira") |
| Scenes | intro + 17 storyboard steps + outro = 19 scenes (`docs/demo/storyboard.json`) |
| SHA-256 | `36e2138e825d9b17d490086741fdb54e83a114eb514ea726d76ea8a50abdd9d6` (both copies identical) |
| Poster | `docs/demo/poster.jpg` — frame at storyboard step 13/17 (Lesson 1, 10 XLM payment step), 207,587 bytes |
| Recorded from | live site <https://glorybuilds.github.io/stellar-playbook/> |

## Real testnet transactions shown in the video

The Lesson 1 run in the video happened on the live site at **2026-12-29 16:38 UTC**. Both hashes shown on screen were checked against Stellar **testnet** Horizon (`horizon-testnet.stellar.org`) and confirmed `successful: true`:

| What | Transaction hash | Horizon result |
|---|---|---|
| Friendbot funding (step 2) | `499c3296c1578713e395031f237b2bb0b0d4d626ff90219620b73ffec698d0b7` | successful, ledger **6507724**, created `2026-12-29T16:38:01Z`; funded account `GAVIIQRLXUJG3ZGCQHVT5CXFGOUKDZKFGVW36KWMT6ZCAS6YYPNEIVVZ` |
| Lesson 1 payment, 10 XLM (step 3) | `4fceb76735b9799193d3577b6d7d03c9bf8708a794525e70a4b7799669a8a427` | successful, ledger **6507729**, created `2026-12-29T16:38:26Z`; source `GAVIIQRLXUJG3ZGCQHVT5CXFGOUKDZKFGVW36KWMT6ZCAS6YYPNEIVVZ` |

Explorer links: <https://testnet.steexp.com/tx/499c3296c1578713e395031f237b2bb0b0d4d626ff90219620b73ffec698d0b7> and <https://testnet.steexp.com/tx/4fceb76735b9799193d3577b6d7d03c9bf8708a794525e70a4b7799669a8a427>.

This run is separate from the earlier README/DONE.md runs (12:23 UTC etc.); its hashes are listed here and are also referenced in `DONE.md` §6.

## Frame verification (extracted frames inspected)

- `f20` (20 s, "STEP 2 / 17"): Marketplace tab active; six listing cards visible (TrustLayer, Guardrail, …), caption "Open the Marketplace…".
- `f95` (95 s, "STEP 11 / 17"): Learn / Lesson 1; step 1 "Generate a keypair" completed with public key `GAVIIQRLXUJG3ZGCQHVT5CXFGOUKDZKFGVW36KWMT6ZCAS6YYPNEIVVZ`; caption "Step one generates a real Stellar keypair locally in your browser…".
- `poster.jpg` ("STEP 13 / 17"): Lesson 1 step 2 Friendbot result `499c3296…d0b7`; step 3 "Send 10 XLM to a second account" completed with tx hash `4fceb767…8a427`, "Settled in testnet ledger 6507729".
- `f140` (140 s, "STEP 16 / 17"): Lesson 1 complete banner "Lesson complete — every step ran for real: keys generated in your browser, transactions and network reads on Stellar testnet. Progress is saved in this browser."; caption "Lesson complete…".

The burned-in scene counter runs 1/17 … 17/17 across the 17 storyboard steps, and the caption/subtitle bar matches the storyboard captions. Earlier/later frames were not individually audited beyond the sampled frames above.

## Storyboard and recording notes

- Storyboard: `docs/demo/storyboard.json` — intro, 17 steps (Home → Marketplace → Showcase → Verified Handles resolve `stella` → Opportunities → Learn Lesson 1: keypair, Friendbot, 10 XLM payment, Show me the code, explorer check, Lesson complete → back Home), outro with the live URL.
- Red highlight box + arrow are drawn over the control used in each interactive step; captions are burned in at the bottom.
- Nothing was mocked: all Lesson 1 transactions were submitted to Stellar testnet during the recording and are verifiable on Horizon (table above).

## Hosting / public URL

- <https://glorybuilds.github.io/stellar-playbook/demo-video.mp4> serves `public/demo-video.mp4` once that file is committed, pushed and GitHub Pages redeploys. Check the live URL after the final push; before the push it returns 404.
- No external video-host upload exists; the repo file and the Pages URL are the only copies.
