# Demo video - Constella / Stellar Commons

Refreshed and verified on **2027-01-01** (UTC) against the **live site** <https://glorybuilds.github.io/stellar-playbook/>.

| Field | Value |
|---|---|
| File | `demo-video.mp4` (repo root) and byte-identical copy `public/demo-video.mp4` (served by GitHub Pages) |
| Size | **4,444,478 bytes** (4.4 MB) |
| Duration | **100.69 s** (`ffprobe` format duration 100.691341 s) |
| Format | MP4, H.264 video 1920×1080, 30 fps + AAC audio |
| SHA-256 | `E5D634CAAD42E5EF65F66353248E72835033C22B01183AB157A1034A3743D7E0` |
| Scenes | intro + **8 storyboard steps** + outro = **10 scenes**, all narrated with Windows SAPI voice Zira |
| Poster | `docs/demo/poster.jpg` (270,054 bytes, extracted from the refreshed video at 32 s) |
| Storyboard | `docs/demo/storyboard.json` (source: `.demo-video-work/storyboard.json`) |
| Recording command | `python <demo-video skill>/scripts/make_demo.py record .demo-video-work/storyboard.json --out demo-video.mp4` |
| Hosted URL | <https://glorybuilds.github.io/stellar-playbook/demo-video.mp4> |

## What the refreshed video shows (in order)

1. Intro card - Constella / Stellar Commons, five click-to-run Stellar lessons, three custom Rust contracts and a read-only on-chain handle registry.
2. Home - the five-lesson platform.
3. Home proof strip - real testnet transactions plus the three custom Rust Soroban contracts: completion-cert, handle-registry and bounty-registry.
4. Showcase - the three custom Rust contracts with live contract ids and deploy transactions.
5. Showcase - scrolled proof block: 14 confirmed testnet transactions.
6. Learn - five lessons (three classic + two Soroban).
7. Learn - Lesson 5: issue a completion certificate on the deployed `completion-cert` contract.
8. Handles (demo) - read-only on-chain registry panel against the deployed `handle-registry` contract.
9. Handles (demo) - Resolve on-chain simulates resolve on the deployed contract and returns the Stellar address; nothing is signed or submitted.
10. Outro card - the live URL.

## Recording provenance and scope

- All 8 steps logged `okay` in the recorder against the live production site; 10 scenes were assembled at 1920x1080 with voice narration (Zira), captions burned in and red highlight boxes/arrows on the clicked controls.
- Nothing is mocked. The recording navigates the real live site and runs the read-only on-chain resolve simulation; it does **not** claim new testnet transactions from the video itself. The transactions, hashes, contract ids and live Lesson 5 run are recorded in `docs/EVIDENCE.md`, the README evidence table and the 15-slide guided tour.
- Frames inspected after rendering: `frame-03.png` (proof strip / custom contracts), `frame-07.png` (Handles on-chain resolve), `frame-09.png` (outro) - all showed the expected live UI, no error state.
- The previous 2026-12-29 recording (163.21 s, 6,565,602 bytes, 19 scenes, Lesson 1 testnet run) is superseded and was replaced in the working tree, `public/demo-video.mp4`, poster and storyboard.
