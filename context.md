# Project Context (`hny-2027`)

## Overview

Interactive **Happy New Year 2027** digital gift web app personalized for **Milk** (affectionate phrase: `"luk na auan"`). Inspired by a burgundy-and-cream thermal-printer receipt video design, optimized primarily for **mobile phone viewing**.

- **Repository**: `https://github.com/EzekielMorales/hny-2027`
- **Branch**: `main`
- **Hosting**: GitHub Pages (static deployment from `main`, ~30s–2m propagation after push)

## Screen Flow & Current Content

1. **Printer Receipt Cover (`#screen-printer` / `#pane-cover`)**
   - Dark printer slot at top, animated cream serrated receipt slide-down.
   - Exact transparent calligraphy graphic: `assets/happy-new-year-art.png`.
   - Warm champagne/gold/rose canvas fireworks behind the receipt (extra burst on background tap; stops automatically on other screens).
2. **Intro Letter (`#screen-printer` / `#pane-intro`)**
   - Heading: `Happy Newyear / My Love!`
   - Typewriter intro note (tap text to reveal immediately).
3. **GIFTS 2027 Hub (`#screen-hub`)**
   - Heading: `GIFTS` / `nothing new, still you.` (`La Belle Aurore`).
   - 2×2 tactile rounded square tiles with offset layered shadows:
     - `2` (top-left) → **Wrapped**
     - `0` (top-right) → **Highlights**
     - `2` (bottom-left) → **Bucket list**
     - `7` (bottom-right) → **Final Letter & Song**
   - External translucent replay button (`#btnBackToStart`) centered below the card to return to Screen 1 and replay the receipt + fireworks.
4. **Wrapped (`#screen-wrapped`)**
   - 4 interactive stat cards (each triggers a falling rain easter egg on click/tap):
     - `BEEN TOGETHER FOR` → `7 months` *(rain: `7`, sparkles)*
     - `BEST CORE MEMORY TOGETHER` → `Bangsaen Aquarium` *(rain: sea creatures)*
     - `WORD / PHRASE OF THE YEAR` → `"luk na auan"` *(rain: piggies & hearts)*
     - `FAVORITE MOVIE IN THEATER TOGETHER` → `Avengers: Doomsday` *(rain: inline SVG Doctor Doom masks & green sparks)*
   - Top 3 soundtrack shelf:
     - `BLVCKHEART` (`assets/cover-blvckheart.jpg`)
     - `YOUNGOHM` (`assets/cover-youngohm.jpg`)
     - `ILLSLICK` (`assets/cover-illslick.png`)
5. **Highlights (`#screen-highlights`)**
   - Polaroid carousel with **8 photos** (`.HEIC` originals already converted to `.jpg`), arrow buttons, pagination dots, touch swipe, and keyboard arrows.
   - Slide 1 starts with `assets/highlight-8.jpg` (white flower bouquet), followed by `highlight-1.jpg` through `highlight-7.jpg`.
6. **Bucket list (`#screen-bucket`)**
   - 10 shared New Year goals (all in English, interactive ✓ / ✕ toggles stored in `localStorage` key `hny_2027_bucket_state_v2`):
     1. Cook dinner together
     2. Run a 5K together
     3. Go on a trip to another province
     4. Watch 10 theater movies together
     5. Go to a live concert together
     6. Take a new photobooth set
     7. Have a sunset picnic by the beach
     8. Go cafe hopping together
     9. Celebrate our 1st anniversary
     10. Pick outfits for each other
7. **Final Letter & Song (`#screen-letter`)**
   - Heading: `Happy New year, Milk!` / `play the song and read the letter`
   - Embedded YouTube player (`450p7goxZqg` — *John Legend – All of Me*) with cream 4px border, HD cover (`assets/all-of-me-cover.jpg`), spinning full-bleed CD disc on the right, and horizontal divider line.
   - Personalized 3-paragraph typewriter letter signed `Always yours ♥`.

## Active Assets (`assets/` — 13 files)

| Category | Files |
|---|---|
| Cover calligraphy | `happy-new-year-art.png` |
| Wrapped artists | `cover-blvckheart.jpg`, `cover-youngohm.jpg`, `cover-illslick.png` |
| Highlights carousel | `highlight-1.jpg` – `highlight-8.jpg` |
| Song & disc cover | `all-of-me-cover.jpg` |

All unused initial placeholder SVGs have been removed.

## Recent Milestones

- Built all 7 screens matching reference video.
- Personalized Wrapped stats, soundtrack artists, 8 real photos (bouquet first), 10 bucket list goals, and final letter for Milk with *All of Me*.
- Added mobile safe-area responsiveness, `ResizeObserver` serrated-edge sync fix, exact Screen 1 PNG art, GIFTS 2027 block-shadow polish, external replay button, Screen 1 fireworks, Wrapped rain easter eggs, and asset cleanup.
