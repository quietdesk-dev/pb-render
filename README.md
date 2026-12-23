# Cloud render (GitHub Actions, free): Powerbound Shorts

- **Repo:** `quietdesk-dev/pb-render`, **PRIVATE** (never make it public).
- **Local copy:** `C:\Users\ycbar\Videos\Powerbound\cloud-repo\` (outside OneDrive). It is NOT this folder: copy files there, then push.
- **What it does:** it runs `filmc.mjs` (silent render), then `--sound` and the mixer, on a free Ubuntu runner. The mp4 comes back as an artifact that is kept 3 days.
- **Workflow:** `.github/workflows/render.yml`. Its inputs are `spec`, `stub`, `plates`, `out_name`, plus `mixer` (default `v3cmix.py`) and `ep` (default `p05`).

## Render a new Short
1. **Copy its inputs into `cloud-repo\`, at the same paths as here:**
   - the spec and any NEW kit files it imports: `kit\wide\<spec>.js`, its gfx/acts/plates files, and a new mixer if it has one;
   - the voice: `v3\<stub>\audio\_take.wav` + `timeline.json` (+ the `*_N.wav` line files if there's no take);
   - its plates: `plates\<plate set>\<angle>\` (back/mid/fg PNGs + `meta.json`), copied from `Videos\Powerbound\shorts-v3\_work\<plate set>\`.
   - Not sure what a spec imports? In the OneDrive `shorts2d` folder, run:
     `node C:/Users/ycbar/Videos/Powerbound/cloud-repo/closure.mjs . kit/wide/<spec>.js kit/wide/acts11.js kit/wide/p11sets.js kit/wide/v3acts.js kit/wide/v3sets.js kit/wide/acts05.js kit/wide/p05sets.js kit/wide/v3cacts.js kit/wide/people.js kit/wide/film.js`
   - That is the spec plus everything `filmc.html` loads. It lists every file needed; copy the ones the repo lacks.
   - A file that's still missing shows up as BOOT ERROR in the run log.
   - Also copy `kit/wide/acts<NN>.js` + `kit/wide/p<NN>sets.js` for a different `--ep`.
   - Never copy keys, `.env`, `api-spend.json` or mp4s.
2. **Push:** `cd C:\Users\ycbar\Videos\Powerbound\cloud-repo` → `git add -A` → `git commit -m "<stub>"` → `git push`.
3. **Render (one command):**
   `gh workflow run render.yml -R quietdesk-dev/pb-render -f spec=<spec> -f stub=<stub> -f plates=<plate set> -f out_name="<Title of the Short>"`
4. **Watch:**
   - get the run id: `gh run list -R quietdesk-dev/pb-render --limit 1 --json databaseId --jq ".[0].databaseId"`;
   - then `gh run watch <id> -R quietdesk-dev/pb-render --exit-status`. A bare `gh run watch` prompts.
5. **Download:** `gh run download <id> -R quietdesk-dev/pb-render -D "C:\Users\ycbar\Videos\Powerbound\shorts-v3\<folder>"`.
   - The download holds `<out_name>.mp4`, `silent.checks.txt` (the engine checks), `silent.frames.json`, `render.log`, `mix.log`, `probe.txt` and `loudness.txt`.
6. **Free the storage (500 MB cap):**
   - list the artifacts: `gh api repos/quietdesk-dev/pb-render/actions/artifacts --jq ".artifacts[] | [.id,.name] | @tsv"`;
   - delete one: `gh api -X DELETE repos/quietdesk-dev/pb-render/actions/artifacts/<id>`.
   - No leading slash on `gh api` paths in Git Bash.

- **Several Shorts at once:** run step 3 once per Short. Each run is its own job.
- **Engine changes:** copy the changed `kit\` files over before pushing, so the cloud copy matches the local one.

## Portability switches (the engine defaults are unchanged)
`kit\wide\filmc.mjs` reads three environment variables. Unset = the old Windows values, so local runs behave exactly as before.

| variable | default (local) | cloud |
|---|---|---|
| `PB_PLAYWRIGHT` | `C:/Users/ycbar/TrialStudio/studio/node_modules/playwright/index.mjs` | the repo's `node_modules/playwright/index.mjs` (1.56.0) |
| `PB_PLATES_BASE` | `C:/Users/ycbar/Videos/Powerbound/shorts-v3/_work` | `<repo>/plates` |
| `PB_BROWSER_CHANNEL` | `msedge` | `chromium` (Playwright's own build) |

- **Fonts:** the runner installs `ttf-mscorefonts-installer` (Microsoft's free core fonts, EULA auto-accepted). That gives the same Arial and Arial Black.
- The job fails if `fc-match` falls back to any other font.

- **ffmpeg:** the runner uses ffmpeg **9.0** (BtbN static build, cached), like the laptop.
  - The file comes from BtbN's moving `latest` release (`ffmpeg-n9.0-latest-linux64-gpl-9.0.tar.xz`).
  - If that step ever fails (the 9.0 branch was retired), point the URL in `render.yml` at the current `n9.x`/`n10.x` asset and bump the cache key (`-v2`).
  - Do NOT switch to Ubuntu's apt ffmpeg 6.1.
  - The first test used it, and the mixer's `-colorspace bt709` only re-tagged the BT.601 JPEG frames without converting them. Saturated reds shifted (the MAX stamp went from G 40 to G 61).

## Test result (2026-11-25, s195 v3c195)
- **Cloud vs the local READY-C:**
  - same 1080x1920, 30 fps, 848 frames, 28.27 s;
  - same -14.0 LUFS, -1.9 dBTP, LRA 4.4;
  - same engine checks:
    - `silent.checks.txt` = a local dry run of the same spec (only the `--step 2` sampling differs);
    - vs the old `_work\c195-silent.checks.txt`, only OPENING differs (890 vs 807 px), because that file comes from the later-reverted frame-0 test render.
  - same pictures, fonts, layout and colours on the 1 fps sheets, side by side;
  - the MAX stamp red: 226,39,58 in the cloud vs 225,40,59 locally.
- **Pixel numbers:**
  - Full resolution: mean difference 2-3/255, PSNR-Y ~29 dB. At phone size (270x480 grey): ~1/255.
  - The big pixel differences sit on text edges (monitor digits, HUD, captions) and other outlines.
  - Cause: Linux Chromium vs Windows Edge rasterise text and anti-aliasing differently. The font and layout are the same; it is invisible at viewing size.
- **Times:**
  - Silent render: 131 s in the cloud vs 126 s locally. With no RAM wait in the cloud.
  - Mix: ~100 s (x264 slow on 2 cores).
  - Whole job: about 5.5 min wall (setup ~1 min, render 2.3 min, mix 1.7 min).

## Minutes (free plan)
- **Allowance:** GitHub Free gives **$12 of Actions usage a month**, for private repos. That's about **2,000 minutes** on the standard 2-core Linux runner at $0.006/min (derived from GitHub's price list; the docs now state dollars, not minutes).
  - Artifacts: 500 MB (shared with Packages).
  - Cache: 10 GB per repo, separate.
  - Without a payment method, runs are simply blocked when the allowance is used up.
- **Billing:** each job is billed rounded up to the whole minute. **One Short ≈ 6 billed minutes** ≈ **330 Shorts a month**, if nothing else runs.
- **The test used 12 minutes** (2 runs x 6).
- `gh api .../runs/<id>/timing` reports 0 ms billable (that API is retired). Count 6 minutes per run, or check github.com → Settings → Billing.
- **Storage:** delete each artifact after downloading (step 6). The artifacts are kept 3 days anyway; an mp4 is ~22 MB, so about 20 waiting artifacts fill the 500 MB.

## OVERFLOW RULE (batches)
- **Before a batch, run:** `python -I C:/Users/ycbar/Videos/Powerbound/cloud-repo/minutes_used.py <number of Shorts>`.
  - It adds up this month's jobs on **every private repo** of the account (the allowance is account-wide), each rounded up to the minute.
  - It keeps a 100-minute reserve and prints `FIT` (Shorts that still fit at 6 minutes each) plus the cloud/local split.
  - Exit code 0 = all fit; 2 = overflow.
  - It's a lower bound: the billing API needs the `user` scope, which the gh token doesn't have.
- If the batch would go over, render the first `FIT` Shorts in the cloud and the rest **locally, automatically**:
  - use the usual local commands (NEXT-BUILD-shorts-v3.md, "ROUTE A HYBRID"), each gated by `tools\prerender_check.py` (WAIT = re-check in 10 min);
  - **never stop to ask.**
- **Backstop:** if a dispatched run is blocked, queued for a long time or fails on billing/quota, render that Short locally the same way.
- Plates are still rendered locally (`kit/plates/plates.mjs`, the heaviest local step). Only the film render and the mix moved to the cloud.
- Never add a payment method or raise a budget to get more minutes. Without a payment method, GitHub simply blocks runs once the free amount is used up: it never charges.

## Voice (A3, 2026-12-16)
`voice.yml` = the locked Kokoro Shorts voice (kv3.py unchanged) + exact word times. How to use: `shorts2d\CLOUD-VOICE.md` in OneDrive.
