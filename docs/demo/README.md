# Constella / Stellar Commons — demo video

Verified demo video of the live site **https://glorybuilds.github.io/stellar-playbook/**.

Every frame in the video is a real, unedited screenshot of the deployed site captured in a
headless Chrome session against the live URL on 2026-12-29 (17:36–17:48 local time, UTC+1).
Nothing was mocked, re-drawn or staged. The testnet transactions shown on screen were executed
live in the browser during the recording and independently confirmed on Horizon testnet
(see "Real testnet transactions observed" below).

## Deliverables

| File | Size | What it is |
| --- | --- | --- |
| `demo-video.mp4` (repo root) | 6,565,602 bytes (6.57 MB) | Final rendered video: 1920x1080, 30 fps, H.264 High + AAC-LC stereo, 163.2 s |
| `public/demo-video.mp4` | 6,565,602 bytes (6.57 MB) | Byte-identical copy (SHA-256 `36E2138E825D9B17D490086741FDB54E83A114EB514EA726D76EA8A50ABDD9D6`) for Vite to serve at `demo-video.mp4` on the next `npm run build` |
| `docs/demo/poster.jpg` | 207,587 bytes | Poster / thumbnail, 1920x1080 JPEG (quality 90), taken from rendered frame 14 of 19 (Lesson 1 step 3 payment result with real tx hash and caption) |
| `docs/demo/storyboard.json` | 4,997 bytes | Storyboard used for the recording (17 steps, intro + outro, 1440x810 viewport @2x, voice Zira) |
| `docs/demo/README.md` | this file | Provenance, ffprobe output, scene list, observed hashes |

## Skill and exact command

Skill: `C:\Users\Devine\.config\opencode\skills\demo-video\SKILL.md`
Script: `C:\Users\Devine\.config\opencode\skills\demo-video\scripts\make_demo.py`

Run from `C:\Users\Devine\Desktop\help oc\stellar-playbook` with the ffmpeg bin folder prepended to `PATH`:

```powershell
$ffdir = "$env:LOCALAPPDATA\Microsoft\WinGet\Packages\Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe\ffmpeg-9.1-full_build\bin"
$env:PATH = "$ffdir;$env:PATH"
python "C:\Users\Devine\.config\opencode\skills\demo-video\scripts\make_demo.py" record "docs\demo\storyboard.json" --out "C:\Users\Devine\Desktop\help oc\stellar-playbook\demo-video.mp4" --workdir "C:\Users\Devine\AppData\Local\Temp\opencode\demo-video\work"
```

The successful run was the one already in progress when the video worker took over
(PID 7316, started 2026-12-29 17:36:39 local, log `C:\Users\Devine\AppData\Local\Temp\opencode\demo-video\record.log`).
No second record was started; the worker verified its output and produced the copies/poster/docs.

### Earlier failed attempts (for the record)

- A prior run (log overwritten, earlier in the day) failed during Lesson 1 step 2 waiting for
  `ol.lesson-steps li:nth-child(2) .lesson-results .ok` because Friendbot was transiently
  unreachable ("Could not reach Friendbot").
- A second attempt at ~17:11 also failed at the same step (log error: `Page.wait_for_selector:
  Timeout 90000ms exceeded` on that selector).
- The storyboard was **not** changed for the successful run. At 17:36 local Friendbot answered
  again and the full flow completed, so no selector fix was needed.
- The final video contains **no** error state and no "Could not reach Friendbot" text. Step 12's
  screenshot shows the green check "Account created and funded with 10,000 XLM." with a real
  Friendbot transaction hash.

## ffprobe output (final `demo-video.mp4`)

```
$ ffprobe -v error -show_entries format=duration,size,bit_rate:stream=index,codec_name,codec_type,width,height,r_frame_rate,avg_frame_rate,sample_rate,channels,pix_fmt -of default=nw=1 demo-video.mp4
index=0
codec_name=h264
codec_type=video
width=1920
height=1080
pix_fmt=yuv420p
r_frame_rate=30/1
avg_frame_rate=2505728/83555
index=1
codec_name=aac
codec_type=audio
sample_rate=48000
channels=2
r_frame_rate=0/0
avg_frame_rate=0/0
duration=163.214713
size=6565602
bit_rate=321814
```

Additional ffprobe / ffmpeg lines:

```
codec_name=h264
profile=High
codec_type=video
width=1920
height=1080
pix_fmt=yuv420p
r_frame_rate=30/1
codec_name=aac
profile=LC
codec_type=audio
sample_rate=48000
channels=2
duration=163.214713
size=6565602
bit_rate=321814

Stream #0:0[0x1](und): Video: h264 (High) (avc1 / 0x31637661), yuv420p(progressive), 1920x1080, 210 kb/s, 29.99 fps, 30 tbr, 15360 tbn
Stream #0:1[0x2](und): Audio: aac (LC) (mp4a / 0x6134706D), 48000 Hz, stereo, fltp, 102 kb/s
Duration: 00:02:43.21, start: 0.000000, bitrate: 321 kb/s
[Parsed_volumedetect_0] mean_volume: -24.3 dB
[Parsed_volumedetect_0] max_volume: -4.8 dB
```

- Duration: **163.2 s** (2 min 43 s) — longer than the skill's 35–75 s guideline because the
  storyboard has 17 real steps plus intro/outro (19 narrated scenes) covering all five tabs and
  the full Lesson 1 on testnet.
- Streams: 1 video (H.264 High, yuv420p, 1920x1080, 30 fps) + 1 audio (AAC-LC, 48 kHz, stereo).
- Audio is present and non-silent (mean -24.3 dB, max -4.8 dB); every scene printed `voice=yes`.

## Narration

- Voice: **Windows SAPI Zira** (built-in offline `System.Speech` voice), rate `-1` (slightly slow), `tts: "sapi"`.
- Each scene's caption is read aloud and burned in as a large bottom caption; interactive steps also
  show a numbered badge (`STEP n / 17`) and a red box + arrow on the control that was clicked/used.
- 19 of 19 scenes narrated (intro, 17 steps, outro).

## Scene list

Times are scene durations from the recording log; total = 163.2 s.
`frames/frame-NN.png` refers to `C:\Users\Devine\AppData\Local\Temp\opencode\demo-video\work\frames\`.

| # | Frame | Sec | Type | Caption (narrated + burned in) |
| --- | --- | --- | --- | --- |
| 1 | frame-01 | 9.9 | Intro card | "Constella / Stellar Commons. Learn Stellar by doing real testnet transactions in your browser" (kicker: STELLAR HACKS: FULL ORBIT) |
| 2 | frame-02 | 9.2 | Step 1 — Home / Learn landing | "Constella / Stellar Commons is a frontend-only platform for learning Stellar by building real things." |
| 3 | frame-03 | 8.0 | Step 2 — click Marketplace tab (red box + arrow on tab) | "Open the Marketplace to browse six free listings from sibling Stellar hackathon teams." |
| 4 | frame-04 | 9.6 | Step 3 — scroll Marketplace listing card (red box on card) | "Every listing explains what it is, how it was built, how to integrate it, and where to reach the team." |
| 5 | frame-05 | 9.0 | Step 4 — click Showcase tab (red box + arrow on tab) | "The Showcase lists real Stellar projects on testnet, each with transaction evidence you can check." |
| 6 | frame-06 | 8.3 | Step 5 — click Verified Handles tab (red box + arrow on tab) | "Verified Handles is a client-side demo of human-readable names for long Stellar addresses." |
| 7 | frame-07 | 7.9 | Step 6 — click Resolve sub-tab (red box + arrow) | "Pick Resolve, then type a handle instead of a fifty-six character G address." |
| 8 | frame-08 | 4.6 | Step 7 — type `stella` into Handle field (red box + arrow on input) | "Enter the demo handle stella." |
| 9 | frame-09 | 8.2 | Step 8 — click Resolve button (red box + arrow; `.hd-okbox` result visible) | "It resolves to a full Stellar address, the same lookup shape as SEP-2 federation." |
| 10 | frame-10 | 7.9 | Step 9 — click Opportunities tab (red box + arrow on tab) | "Opportunities collects grants, bounties, and programs to keep building on Stellar." |
| 11 | frame-11 | 8.4 | Step 10 — click Learn tab (red box + arrow on tab) | "Now the Learn tab: three lessons where every step runs for real against Stellar testnet." |
| 12 | frame-12 | 8.5 | Step 11 — click "Run this step" on Lesson 1 step 1; real keypair generated locally (red box + arrow) | "Step one generates a real Stellar keypair locally in your browser, with nothing sent anywhere." |
| 13 | frame-13 | 8.1 | Step 12 — click "Run this step" on Lesson 1 step 2; Friendbot funds the account (red box + arrow) | "Step two funds the new account with Friendbot and shows the real funding transaction hash." |
| 14 | frame-14 | 7.5 | Step 13 — click "Run this step" on Lesson 1 step 3; real 10 XLM testnet payment (red box + arrow; payment tx hash + ledger visible) — **also `docs/demo/poster.jpg`** | "Step three sends ten XLM to a second account in a real testnet payment." |
| 15 | frame-15 | 8.9 | Step 14 — click "Show me the code" on step 3; code panel opens, button now reads "Hide the code" (red box + arrow on that toggle) | "Show me the code opens the exact core code the step just ran, trimmed only of UI plumbing." |
| 16 | frame-16 | 8.2 | Step 15 — click "Run this step" on Lesson 1 step 4; explorer check succeeds, steexp URL shown (red box + arrow) | "Step four checks the payment on the testnet explorer and confirms the transaction is real." |
| 17 | frame-17 | 8.4 | Step 16 — scroll to "Lesson complete" banner (red box + arrow on banner) | "Lesson complete: every step ran for real, and progress is saved in your browser." |
| 18 | frame-18 | 10.4 | Step 17 — click brand button to return Home (red box + arrow on brand) | "Back on the home page: no backend, no API keys, and every claim links to real testnet evidence." |
| 19 | frame-19 | 12.2 | Outro card | "Constella / Stellar Commons. https://glorybuilds.github.io/stellar-playbook/" (kicker: TRY IT) |

## Real testnet transactions observed (from the recorded frames)

These values were read from the rendered frame / raw screenshot (`raw/step-13.png`,
`frames/frame-14.png`, `frames/frame-16.png`) and then independently confirmed by a read-only
Horizon testnet lookup (`https://horizon-testnet.stellar.org/transactions/<hash>`).

- **Lesson 1, step 3 — payment transaction hash (the one the task asked for):**
  `4fceb76735b9799193d3577b6d7d03c9bf8708a794525e70a4b7799669a8a427`
  - On-screen: "Payment submitted and accepted by the network." · "Settled in testnet ledger 6507729." · Explorer URL `https://testnet.steexp.com/tx/4fceb76735b9799193d3577b6d7d03c9bf8708a794525e70a4b7799669a8a427`
  - Horizon check: `successful=true`, ledger `6507729`, created `2026-12-29T16:38:26Z`, fee charged 100 stroops, source account `GAVIIQRLXUJG3ZGCQHVT5CXFGOUKDZKFGVW36KWMT6ZCAS6YYPNEIVVZ`.
  - Operation: 1 payment, `10.0000000` native XLM, from `GAVIIQRLXUJG3ZGCQHVT5CXFGOUKDZKFGVW36KWMT6ZCAS6YYPNEIVVZ` to `GCHHVJC6HJ67ZCAHDU5KIWTHPX2Q7WEFMHCZ6UPGZRI3B4K54IHSNIG0`, `transaction_successful=true`.
- **Lesson 1, step 2 — Friendbot funding transaction hash (also visible in frame 14):**
  `499c3296c1578713e395031f237b2bb0b0d4d626ff90219620b73ffec698d0b7`
  - On-screen: "Account created and funded with 10,000 XLM." · "Friendbot tx 499c3296c1578713e395031f237b2bb0b0d4d626ff90219620b73ffec698d0b7"
  - Horizon check: `successful=true`, ledger `6507724`, created `2026-12-29T16:38:01Z`, source account `GBXD2KS66PJM4XMOQS3XKNYZPY5KEDPH6GLGRMDNB7XY2G4KJAI54FSW` (Friendbot).
- **Lesson 1, step 4 — explorer check:** the UI reported "Explorer responded: reachable (opaque response)" and showed the same steexp URL for the payment hash. This is a browser fetch that the UI labels as opaque, so the video does not claim the explorer page itself was read; the transaction was confirmed independently on Horizon as listed above.
- **Keypair (step 1):** a throwaway testnet-only keypair generated in the browser during the recording; the screen warns "Secret keys shown are TESTNET-ONLY." The secret key is intentionally not copied into this document. Public key: `GAVIIQRLXUJG3ZGCQHVT5CXFGOUKDZKFGVW36KWMT6ZCAS6YYPNEIVVZ`.

## Frames checked during verification

Read and visually inspected from `work\frames\` and `work\raw\`:

- `frames/frame-01.png` — intro title card, readable.
- `frames/frame-02.png` — Home/Learn landing, caption readable.
- `frames/frame-03.png` — Marketplace tab highlighted, red box + arrow on "Marketplace".
- `frames/frame-05.png` — Showcase tab highlighted, red box + arrow on "Showcase".
- `frames/frame-08.png` — "stella" typed in Handle field, red box + arrow on the input.
- `frames/frame-09.png` — Resolve clicked, `.hd-okbox` shows `stella*demo.stellarplaybook.dev` → `GCEXPUUKTW2MPNQLAK2WITHWSRQTI C7PKKVZHRDH6ODLZCDMZ75WOZKX` (on-screen address), red box + arrow on Resolve.
- `frames/frame-11.png` — Learn tab highlighted, three lessons listed.
- `frames/frame-12.png` — step 1 keypair result, red box + arrow on "Run again".
- `frames/frame-13.png` — step 2 Friendbot, red box + arrow on "Run again"; caption readable.
- `frames/frame-14.png` — step 3 payment result, tx hash + ledger 6507729 legible, red box + arrow on "Run again".
- `frames/frame-15.png` — code panel open, red box + arrow on "Hide the code" toggle.
- `frames/frame-16.png` — step 4 explorer result, tx hash and steexp URL legible, red box + arrow on "Run again".
- `frames/frame-17.png` — "Lesson complete" banner highlighted, progress 4/4.
- `frames/frame-18.png` — Home again, brand button highlighted with left-pointing arrow.
- `frames/frame-19.png` — outro card with URL.
- `raw/step-12.png`, `raw/step-13.png`, `raw/step-15.png`, `raw/step-16.png` — raw 2880x1620 screenshots confirming the same results without overlays.

No inspected frame shows an error state, a "Could not reach Friendbot" message, or a blank page.
All 17 steps logged `okay` and all 19 scenes logged `voice=yes` in `record.log`.

## Notes / limits

- `public/` was created for the web-served copy. The existing `dist/` build predates this copy, so
  `dist/demo-video.mp4` will only exist after the next `npm run build` (not performed here; out of
  this worker's scope).
- The video is 163 s, above the skill's 35–75 s guideline, because the storyboard walks through all
  five tabs plus the complete four-step Lesson 1 flow; every caption was kept because each step is
  a distinct real surface.
- Work directory (raw screenshots, steps.json, per-scene frames/audio/segments):
  `C:\Users\Devine\AppData\Local\Temp\opencode\demo-video\work`.
