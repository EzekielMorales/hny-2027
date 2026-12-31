# Happy New Year 2027 🎆

A mobile-friendly, interactive New Year 2027 digital gift web app built with plain HTML, CSS, and JavaScript — styled like a warm burgundy & cream serrated thermal-printer receipt.

## Features

- **Thermal-Printer Intro (`happy new year`)**: Animated receipt slide-down from a printer slot with calligraphy artwork, ambient bokeh background, and warm New Year fireworks (tap the background to launch extra bursts).
- **Typewriter Intro Letter**: Smooth typewriter message animation (tap anywhere on the text to reveal instantly).
- **GIFTS 2027 Hub**: Tactile 2×2 tile menu (`2` `0` `2` `7`) with staggered pop-in animation and an external replay button to return to the opening screen.
- **Wrapped Recap** (Top-left `2`): 4 relationship stat cards with **interactive falling rain easter eggs** when tapped (`7`, sea creatures, piggies, and Doctor Doom), plus a Top 3 soundtrack shelf (`BLVCKHEART`, `YOUNGOHM`, `ILLSLICK`).
- **Highlights Carousel** (Top-right `0`): Polaroid-style photo gallery supporting button arrows, pagination dots, touch swipe, and keyboard arrows.
- **2027 Bucket List** (Bottom-left `2`): 10 shared goals with interactive ✓ (done) and ✕ (skip) toggles saved in `localStorage`.
- **Final Letter & Song** (Bottom-right `7`): Embedded YouTube player (*John Legend – All of Me*) with a cream frame, spinning CD disc art, and a personalized typewriter letter for Milk.
- **Mobile Responsive**: Safe-area support (`viewport-fit=cover`), touch-friendly buttons, and dynamic `ResizeObserver`-synced serrated paper edges across all screen sizes.

## Project Structure

```text
hny-2027/
├── index.html   # All 7 app screens & layout markup
├── styles.css   # Visual theme, typography, animations & responsive rules
├── app.js       # Navigation, fireworks, rain easter eggs, carousel & state
├── config.js    # Editable content (text, stats, photos, bucket list, song)
└── assets/      # Artwork, artist covers, highlight photos & song cover
```

## Run Locally

Using Python:

```bash
python -m http.server 8127
```

Then open `http://localhost:8127/` in your browser.

*(Or with Node.js: `npx serve .`)*

## Customize Content

All personal details — headings, letter paragraphs, Wrapped stats, soundtrack artists, highlight photos/captions, bucket list items, and the YouTube song ID — live in **`config.js`**. Swap any image files inside **`assets/`** and update the matching paths in `config.js`.

## Deployment

This app requires no build step and deploys directly to **GitHub Pages** from the `main` branch. After pushing changes, allow about 30 seconds to 2 minutes for GitHub Pages to finish deploying (check the **Actions** tab for status).
