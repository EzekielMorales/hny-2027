# README_AI.md

Guide for AI coding agents working on **`hny-2027`**.

## Architecture

- **Zero-build static web app**: plain HTML, CSS, and vanilla JS served directly via GitHub Pages (or `python -m http.server 8127`).
- **Files**:
  - `index.html` — Markup for all 7 screens (`.screen`) and ambient bokeh / fireworks layers.
  - `styles.css` — Theme variables, Google Fonts, card layouts, animations, rain easter eggs, and mobile responsive rules (`<= 440px`, `<= 380px`).
  - `config.js` — Single source of truth (`window.GIFT_CONFIG`) for all editable text, stats, tracks, highlight slides, bucket list items, and song metadata.
  - `app.js` — Navigation state machine, dynamic serrated edge generator, `Fireworks` canvas engine, typewriter renderer, carousel controls, `localStorage` bucket list, YouTube embed facade, and Wrapped rain easter eggs.
  - `assets/` — Active images only (13 files). Keep unused placeholders deleted.

## Key Invariants & Gotchas

1. **Serrated receipt edges (`buildZigZagPolygon` in `app.js`)**:
   - `cols` and `rows` **must stay even** so all four corners meet symmetrically without notch glitches.
   - Screen 1 & 2 (`.receipt--printer`) use `data-top-flat="true"` so the top stays straight inside the printer slot.
   - `.receipt-shadow--printer` **must keep `filter: none`** — Chromium renders a dark rectangular box behind the `clip-path` when `transform` and `filter: drop-shadow()` are combined on the printer wrapper.
2. **Typewriter growth vs. `clip-path`**:
   - A `ResizeObserver` watches all `.receipt` elements and re-runs `applySerratedEdges()` via `requestAnimationFrame` whenever height/width changes (plus `document.fonts.ready`). Do not remove it, or the bottom star button (`★`) gets clipped while Screen 7 types out.
3. **Bucket list persistence**:
   - State is stored in `localStorage` under `STORAGE_KEY` in `app.js` (currently `hny_2027_bucket_state_v2`). Bump the version suffix if you reorder or replace `CFG.bucketList.items`.
4. **Screen 1 calligraphy**:
   - `assets/happy-new-year-art.png` is an exact transparent-background extraction in `#581118` matching the receipt ink color. Replace via `img.hny-art`, not hand-coded SVG text.
5. **External replay button**:
   - The replay button (`#btnBackToStart`) on Screen 3 (`GIFTS 2027`) intentionally sits **outside** `.receipt-shadow` so the card stays visually faithful to the original design.
6. **YouTube embed & mobile playback**:
   - Screen 7 uses a click-to-load facade (`#ytFacade`) over `youtube-nocookie.com/embed/<id>` so the page loads fast and cleanly. Update both `config.js` (`letter.song`) and the fallback text/aria-label in `index.html` and background URL in `styles.css` if changing the song cover.
7. **Git / Environment**:
   - Local shell on Windows is PowerShell 5.1 (use `;`, not `&&`).
   - User preference: **commit after every completed change** with clear commit messages.

## Quick Verification

```powershell
python -m http.server 8127
```

Open `http://localhost:8127/` (prefer a mobile viewport ~390–430px wide) and verify:
1. Screen 1 receipt slides down, fireworks run smoothly behind it, artwork renders crisply.
2. Clicking star buttons transitions smoothly through Screens 1 → 2 → 3 and back from 4/5/6/7 → 3.
3. Tapping all 4 Wrapped stat cards triggers their rain easter eggs (`7`, sea creatures, piggies, Doctor Doom).
4. Highlights carousel arrows, dots, and swipe work across all 8 photos.
5. Bucket list toggles persist across refresh and wrap cleanly on narrow mobile screens.
6. Screen 7 star button never clips while typing, and YouTube facade + CD disc render clearly.
