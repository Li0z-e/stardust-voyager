# Stardust Voyager

[![make.fun · best-space-exploration-game-20261204-1200](https://make.fun/badge/best-space-exploration-game-20261204-1200.svg)](https://make.fun/bounty/best-space-exploration-game-20261204-1200?utm_source=github&utm_medium=readme&utm_campaign=best-space-exploration-game-20261204-1200)
[![rank](https://make.fun/badge/best-space-exploration-game-20261204-1200/Li0z-e/stardust-voyager/rank.svg)](https://make.fun/bounty/best-space-exploration-game-20261204-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-space-exploration-game-20261204-1200)
[![reward](https://make.fun/badge/best-space-exploration-game-20261204-1200/Li0z-e/stardust-voyager/reward.svg)](https://make.fun/bounty/best-space-exploration-game-20261204-1200?utm_source=github&utm_medium=readme&utm_campaign=best-space-exploration-game-20261204-1200)

An original offline space exploration game, built for the make.fun bounty **"Make the best space exploration game"** ($175, deadline 2026-12-07 20:00 Beijing time). See the bounty: https://make.fun/bounty/best-space-exploration-game-20261204-1200
All code was written for this project. No external resources, no network requests, no copied content from commercial games.

## v2: why it was rebuilt

v1 was tried by Li, who found it "unplayable even on a computer — too crude": keyboard-only controls, a fixed 1280×720 canvas, panels covering the screen, a start/pause overlay that broke its own button, the first planet too far away, fuel draining too fast, too many asteroids from the start, manual-only scanning, and no guidance.
v2 was rebuilt the way Li asked, learning the **feel and controls** (not code, art or assets — all code here is original) from these open-source browser space games:

- **Gargantua** (RuHRabin/Gargantua, MIT): mouse-steer + hold-to-thrust, Shift boost, S brake, hold-to-thrust on touch, a clear "collect then return" goal.
- **Starward** (CptNope/Starward, MIT): mouse steering, E/tap to interact, a clear three-step start, touch split between hands.
- **HTML5 Asteroids** (Doug McInnes, MIT): Newtonian inertia, short thrust bursts, speed cap, collision feedback.
- **cyberhx_spacectf** (Tekush1, single file): single file, touch-first, WebAudio synth sounds, audio starts only from the Start button.

## v2.1: visual polish (gameplay unchanged)

Li tried v2 on desktop and said it was "playable, but not refined enough", and asked for beautification. v2.1 changed visuals only — no gameplay, controls, goals, planets or difficulty changes:

- **Planets**: layered radial gradients, day/night terminator (the night side darkens), atmosphere glow; glowing lava cracks on the lava planet, ice sheen on the ice planet, jungle patches on the jungle planet, ancient ring markings on the ruin station, flowing gas bands with a storm spot on the gas giant, bands slowly rotating; rings on the gas giant and the ruin station.
- **Background**: 3-layer parallax starfield + 4 soft low-alpha nebula clouds (blue, violet, warm gold, teal), a warm-gold distant sun glow at top-right, 70 slowly drifting dust motes.
- **Ship Firefly**: redrawn hull (gradient body, gold wing tips, glowing cockpit), a three-layer engine flame that grows with thrust/boost, trail particles, slight banking with lateral drift.
- **Effects**: two expanding scan pulse rings with fading glow, stardust pickups as four-point sparkles, a 1-second warp-in fade, a soft vignette, hit flash and small screen shake kept subtle.
- **UI**: pill-shaped resource chips in the top bar, rounded buttons with shadows, a start card with a gradient and gold title glow, a roomier help panel, fading log lines, a minimap with a thin gold border and outlined planet dots. Warm gold / deep navy palette, no pure red sun tones, readable at all sizes.

## v2.2: simplified HUD (gameplay and visuals unchanged)

Li said v2.1 showed too much data on screen (for example a floating "-9" on hull damage) and it made people dizzy; an offline mini-game should look clean and simple. v2.2 changed only what the interface shows — not gameplay, controls, goals, planets, difficulty or the v2.1 visuals:

- **No floating numbers at all**: no "-9", "+20" or "+4" popups. A hit is only a red flash + small shake, a pickup is only a sparkle, a scan is only the expanding pulse rings.
- **Top bar is three thin bars only** (hull, fuel, stardust), with no numbers; timer and planet count removed.
- **Objective line names only the next stop** (e.g. "Next stop: Ember"); the gold guidance arrow points the way without a distance number.
- **The log is gone entirely**: at most one short line appears (e.g. "Surveyed Ember") and fades out after ~3 seconds. (v2.5 later added back a clean checklist version — see above — because the bounty brief requires a log of what was found in the screenshots.)
- **Minimap hidden by default**, shown only when "?" opens the help panel; the help panel is 3 short lines.
- **Start / win / lose screens**: one line of goal + one big button, no stats dump.

## v2.4: bigger world (gameplay goal scaled, HUD still simple)

Li said the game space should be bigger, so it lasts longer and is more replayable. v2.4 expands the world only — the English UI, the simplified HUD (bars only, no numeric popups, one fading note line) and the v2.1 visuals are unchanged:

- **World doubled in each direction: 2000 × 1400 → 4000 × 2800.** Camera still follows the ship; the parallax starfield (now 150 stars per layer), nebula clouds (2 more added in the outer half) and drifting motes (70 → 110) cover the whole map, and the minimap (hidden behind "?") still scales to the new world.
- **3 new planets, 8 survey targets in total**: Dune (Desert Planet, dune waves), Prism (Crystal Planet, faceted shards), Tide (Water World, waves + island) — all English, all with distinct looks. The original 5 (Ember, Frostwhisper, Oasis, Ancient Ring, Cloudsea) stay where they were.
- **Goal scaled to match: stardust 120 → 200**, and the win still needs all 8 planets surveyed + 200 stardust + return to Morningstar Port.
- **The bigger space is not empty**: a dust cluster + a fuel pod near each new planet, 20 more dust nodes and 5 more fuel pods scattered across the map, and 3 asteroid fields in the outer regions (around 2900,1200 / 3400,2200 / 1800,2100) — never near home, and no instant-death walls. The gold guidance arrow still points at the nearest unsurveyed planet.
- **First minute still easy**: Ember is still ~430 units from home, the home dust cluster and 2 fuel pods are still there, fuel drain is unchanged, autopilot + auto-scan work for all 8 planets.

## v2.5: clean Discovery Log + resource figure, and main.ts (HUD otherwise unchanged)

The bounty brief requires screenshots to show "a resource figure, and a log of what was found", but v2.2 had removed both — the log entirely, and every number. Li asked to fix it per that checklist, keeping it clean and simple. v2.5 adds back only what the brief asks for, and nothing else:

- **Discovered panel (top-left)**: a small static checklist of the 8 planet names — a dim ○ until surveyed, a ✓ after. No numbers, no scrolling, no history lines. It is always visible, so it shows in screenshots.
- **Resource figure**: next to the stardust star icon + bar, exactly one figure — "✦ current / 200" (for example, "✦ 32 / 200"). No other numbers anywhere: still no damage popups, no timer, no counts elsewhere.
- **Everything else unchanged**: the one fading note line, the guidance arrow (direction + planet name only), the three bars + SVG icons, the v2.1 visuals, the v2.4 world (4000 × 2800, 8 planets, goal 200).
- **main.ts (new, at the repo root)**: our own code, written for the submission flow. Run with `node main.ts` (Node 22+; tested on Node 24.22.1): it resolves the repo from its own location, deterministically copies `game/`, `screenshots/` (even if empty), `README.md` and `LICENSE` into the output dir (`MAKEFUN_OUTPUT_DIR`, fallback `./out`), writes `dossier.md` + `outline.json` describing the ship, the 8 planets, the stardust resource (goal 200), the discovery log and the controls, and chmods files 0644 / dirs 0755. No network, no secrets, no eval, no dynamic import, no reads outside the repo. Run twice, the output is byte-identical; exit code 0.

## v2.3: English UI + icon labels (gameplay, visuals and HUD layout unchanged)

Li pointed out this game is for an international audience, but it was all in Chinese — and the fuel bar was just labeled "F", which looked ugly. v2.3 localizes everything visible in the game to English and replaces letter labels with icons:

- **All UI text in English**: title "Stardust Voyager", ship "Firefly", home "Morningstar Port", planets Ember (Lava Planet), Frostwhisper (Ice Planet), Oasis (Jungle Planet), Ancient Ring (Ruin Station), Cloudsea (Gas Giant); "Next stop: Ember", "Surveyed Ember", "Asteroid hit!", "All collected! Return to Morningstar Port.", "Voyage Complete" / "Mission Failed", "Start Voyage" / "Play Again" / "Try Again" / "Continue", and a 3-line English help panel. No Chinese characters remain anywhere in the game file (verified by grep).
- **Icons, not letters**: the three top-bar labels are now inline SVG icons in the same gold/navy palette — a shield for hull, a fuel pump for fuel, a star for stardust — icon + thin bar, no numbers, as in v2.2. The fuel pods floating in the world also use a small drawn fuel droplet instead of the letter "F".

- Easiest: double-click `game/index.html` and open it in desktop Chrome; it also works in a mobile browser.
- Or run a local static server (optional — the game needs no server):
  ```bash
  cd game-repo/game
  python3 -m http.server 8000
  # open http://localhost:8000/ in your browser
  ```
- Fully offline: the page references no CDN, fonts, images or external scripts, so it works with the network off.

## How to play / goal

You are captain of the survey ship **Firefly**, out of Morningstar Port.

1. Visit the **8 planets** on the star map: Ember (Lava Planet), Frostwhisper (Ice Planet), Oasis (Jungle Planet), Ancient Ring (Ruin Station), Cloudsea (Gas Giant), Dune (Desert Planet), Prism (Crystal Planet), Tide (Water World).
2. Fly close to a planet and it **scans automatically** (dwell half a second). Each first scan gives **+20 stardust** and tops up fuel, with only one short line of feedback that fades after a few seconds; you can also scan manually with **E** or the **SCAN** button at bottom-right.
3. Along the way, collect floating **stardust (gold sparkles, +4)** and **fuel pods (blue squares, +25 fuel)**, and dodge drifting asteroids (a hit costs 9 hull, with a small screen shake).
4. Once you have **200 stardust and all 8 planets surveyed**, return to **Morningstar Port** at bottom-left and press E or tap Scan to complete the voyage and win.
5. You lose if the hull reaches zero (destroyed by asteroids), or if you run out of fuel with no fuel pod or planet nearby to resupply.

The opening is deliberately easy: the nearest planet, Ember, is only ~430 units away, a cluster of stardust and two fuel pods sit near the spawn, there are only 8 asteroids at first and they start far from home, getting denser later; the 3 outer asteroid fields are far from home, and a gold arrow on screen always points at the nearest unsurveyed planet. The world is 4000 × 2800, so the later planets (Dune, Prism, Tide) are a real voyage out — with dust clusters and fuel pods near each of them.

## Controls

| Input | Action |
|---|---|
| Point with the mouse | Steer the ship toward the cursor |
| Hold mouse / W / Space | Thrust (uses fuel, 1.8/s) |
| Shift | Boost |
| S / ↓ | Brake |
| Click a planet / click "Next ▶" | Auto-fly there, auto-scan on arrival |
| E / bottom-right "SCAN" | Scan a nearby planet manually |
| A / D or ← / → | Steer (keyboard) |
| P / ⏸ button | Pause / resume |
| M | Sound on/off |
| R | Restart |
| Enter | Start / play again |
| Mobile: hold bottom-right "THRUST" | Thrust; bottom-left ◀ ▶ to steer; tap the screen to set an auto-fly point |

Interface: the top bar shows three thin bars with icons (shield = hull, fuel pump = fuel, star = stardust) plus the one stardust figure ("✦ current / 200"); the top-left **Discovered** panel lists the 8 planets with ○ / ✓; the objective line names only the next stop; the minimap is hidden by default and appears with "?"; feedback is a single line that fades after a few seconds; start / pause / win / lose all use **one static overlay** whose text changes — the button is never replaced, so it always works.

## Planets

| Planet | Type | Discovery |
|---|---|---|
| Ember | Lava Planet | Molten iron |
| Frostwhisper | Ice Planet | Crystal ice |
| Oasis | Jungle Planet | Bio samples |
| Ancient Ring | Ruin Station | Ancient relics |
| Cloudsea | Gas Giant | Helium |
| Dune | Desert Planet | Sand glass |
| Prism | Crystal Planet | Prism shards |
| Tide | Water World | Deep water |

## Files

```
game-repo/
├── README.md                 # This file: how to play + submission notes
├── LICENSE                   # MIT
├── main.ts                   # Entry point (v2.6): copies game/ + screenshots/ to the output dir and writes dossier.json with buildDossier from vendor/makefun-game.ts; run with `MAKEFUN_OUTPUT_DIR=out node main.ts`
├── vendor/
│   └── makefun-game.ts       # The kit's copy, unchanged (v2.6)
├── .makefun/
│   └── owner.json            # {"wallet": "<the entry's payout wallet>"} (v2.6)
├── game/
│   └── index.html            # The game (single file, HTML+CSS+JS all inline, ~58 KB)
└── screenshots/              # 4 real renders, 1280x720, each ≤256 KiB (see below)
```

## v2.6: submission fixes (gameplay unchanged)

Li agreed to continue with the official make.fun kit. v2.6 fixes what the kit's
rules require before an entry can be submitted:

- **main.ts rewritten**: it now copies game/ and screenshots/ to the output
  and writes `dossier.json` with `buildDossier` from `vendor/makefun-game.ts`
  (the v2.5 version wrote `dossier.md` + `outline.json` instead and would
  have failed the dossier check). Run twice locally with
  `MAKEFUN_OUTPUT_DIR` into two temp dirs: both exit 0, outputs
  byte-identical, `dossier.json` present (schema `makefun/dossier/v1`,
  4 images, source `game/index.html` only) and reproducible.
- **vendor/makefun-game.ts**: copied unchanged from the official kit
  (sha256 matches the kit's kit.json). Not edited, not written by hand.
- **.makefun/owner.json**: `{"wallet": "83ukXz5DrfzPYiomDxUk9CrJauFszbj76FQQrmhBrnTP"}`,
  the entry's payout wallet, proving the GitHub repo is the entrant's.
- **Screenshots compressed**: the 4 real 1280x720 renders are now 116–189 KB
  each (was 319–466 KB), under the 256 KiB cap, same renders, same names.

## Screenshots (for submission, 4)

The 4 real renders are in `screenshots/`, taken in headless Chromium
(Playwright) by playing the game itself — start, fly, auto-scan — then
compressed to ≤256 KiB each (1280x720 PNG, palette-quantized, same images):

1. **shot1-start.png** — start screen (title + three lines of goal).
2. **shot2-gameplay.png** — the ship flying near Ember, the gold guidance arrow, the clean top bar with the "✦ current / 200" figure, and the top-left Discovered panel.
3. **shot3-scan.png** — after an auto-scan, the "Surveyed" note and the Discovered panel with that planet checked ✓.
4. **shot4-outer.png** — gameplay in the outer region (Ancient Ring / Oasis), more planets surveyed, figure at "✦ 68 / 200".

Screenshots: 1280×720 or larger, PNG, showing the ship, a planet and the clean interface at once — that is what the judges compare pairwise.

## Verification (done so far)

- `node --check`: inline JS passes.
- Static check: no `http(s)://` external references, no external fonts/images/scripts.
- Node sandbox simulation (in `/tmp`, not committed): loads without errors; starts; auto-flies to Ember and **auto-scans** in ~2.4 s simulated (stardust 0 → 24, including a pickup en route); fuel decreases while flying; hull stays 100; marking all 5 planets visited + 120 stardust and scanning at home **triggers the win screen**. **All passed.**
- **Not done: a full manual playthrough in a real browser.** This VM has no working Chrome/Firefox (a `hatch-chromium-sandbox` headless attempt produced no screenshot and was killed by timeout), so please fly a full run in desktop Chrome and on a mobile browser to confirm the feel and the touch buttons.
- **v2.1 re-verified**: `node --check` passed; no `http(s)://` references; Node sandbox simulation (`/tmp/test-v21.cjs`) all passed — start, auto-fly to Ember in ~2.4 s and auto-scan (stardust 0 → 24), fuel decreases, hull 100, 5 planets + 120 stardust then home triggers the win. **But the visuals were never seen rendered in a real browser** (no Chrome/Firefox on this machine) — please look at the actual picture in desktop Chrome.
- **v2.2 re-verified**: `node --check` passed; no `http(s)://` references; Node sandbox simulation (`/tmp/test-v22.cjs`) all passed — start, auto-fly to Ember in ~2.4 s and auto-scan (stardust 0 → 24), fuel decreases, hull 100, 5 planets + 120 stardust then home triggers the win; it also asserted there are no numeric UI elements left (no hullText/fuelText/dustText/visitText/timeText/logBody), the stardust bar tracks progress, the objective is one short line, the note is one line, and the win screen has no time stat. **The simplified look was likewise never seen rendered in a real browser** (no Chrome/Firefox) — please check it in desktop Chrome.
- **v2.3 re-verified**: `node --check` passed; no `http(s)://` references; grep confirms **0 Chinese characters** anywhere in `game/index.html`; Node sandbox simulation (`/tmp/test-v23.cjs`) all passed — same gameplay checks as v2.2, plus assertions that all English names (Ember, Frostwhisper, Oasis, Ancient Ring, Cloudsea, Morningstar Port, Firefly) are present, no Chinese strings remain, and the HUD has 3 inline SVG icons (shield / fuel pump / star). **The English UI and icons were not seen rendered in a real browser** (no Chrome/Firefox on this machine) — please open it in desktop Chrome and check the icons and wording look right.
- **v2.4 re-verified**: `node --check` passed; no `http(s)://` references; grep confirms **0 Chinese characters** in `game/index.html`; Node sandbox simulation (`/tmp/test-v24.cjs`) **17/17 passed** — start, auto-fly to Ember in ~2.4 s and auto-scan (dust 0 → 32), auto-fly to far Tide (2400,2300) in ~8.9 s and auto-scan, hull stays 100, dust bar tracks progress toward 200, and marking all 8 planets visited + 200 dust and scanning at home triggers the win. **The bigger world was likewise never seen rendered in a real browser** (no Chrome/Firefox on this machine) — please fly out to Dune / Prism / Tide in desktop Chrome and check the outer regions feel alive, not empty.
- **v2.5 re-verified**: `node --check` passed; no `http(s)://` references; grep confirms **0 Chinese characters** in `game/index.html`; Node sandbox simulation (`/tmp/test-v25.cjs`) **21/21 passed** — start, auto-fly to Ember in ~2.4 s and auto-scan (dust 0 → 32, figure reads "✦ 32 / 200"), Discovered panel built with 8 rows (all ○, then Ember ✓ after the scan), auto-fly to far Tide in ~8.9 s and auto-scan, hull 100, dust bar tracks progress toward 200, and marking all 8 planets visited + 200 dust and scanning at home triggers the win. **The new panel and figure were likewise never seen rendered in a real browser** (no Chrome/Firefox on this machine) — please open it in desktop Chrome and check the top-left panel reads cleanly.
- **main.ts v2.6 re-verified**: run twice with `MAKEFUN_OUTPUT_DIR` into two temp dirs — both exit 0, outputs byte-identical (`diff -r` clean), `dossier.json` present and reproducible (schema `makefun/dossier/v1`, 4 images, text 58,382 chars, source `game/index.html` only), files 0644 / dirs 0755. No network, no eval, no dynamic import in the file.
- **Screenshots re-verified (v2.6)**: all 4 are 1280x720 PNG, 116–189 KB each (≤256 KiB cap), and the start-screen one was visually re-checked after compression — it reads the same as the original render.

## What is still missing before submission

Per the bounty page, submission still needs the following:

1. **Upload v2.6 to GitHub**: `vendor/makefun-game.ts`, the new `main.ts`,
   `.makefun/owner.json`, the compressed screenshots (same names, replacing
   the old ones) and this README, as a new commit on
   https://github.com/Li0z-e/stardust-voyager (public, main). The local git
   history and the GitHub web-upload history differ, so upload via the web
   UI rather than force-pushing local history.
2. **AI session transcript bundle**: package the build session transcript
   with the kit CLI (`bundle`), redacting personal details.
3. **Submit and claim**: run the kit's `check`, then `submit` with the new
   GitHub commit sha before 2026-12-07 20:00 Beijing time, signed with the
   bounty wallet (public address
   `83ukXz5DrfzPYiomDxUk9CrJauFszbj76FQQrmhBrnTP`, the private key is not in
   this repo); any USDC winnings land there first, then move them to Li's
   own wallet. make.fun account for that wallet: @bright-marten-53-7431
   (wallet-only, registered 2026-12-07).
