# VibeLaunch (Daily AI Trend Build - 2026-02-08)

A fast visual prototype inspired by the viral "one-prompt AI app builder" trend: type a product idea, choose a tone and theme, and instantly generate a polished landing-page draft with exportable HTML.

## Trend Picked

**Trend:** Prompt-to-product demos ("vibe coding" style tools that generate usable app/marketing output from minimal input).

**Why this trend:** It is highly buildable in under 30 minutes, visually impressive, and maps cleanly to a demo that users can try immediately without setup complexity.

## Spec (1 paragraph)

Build a browser-based single-page tool called **VibeLaunch** that takes a short product idea prompt and generates a launch-ready landing page preview with dynamic hero copy, feature cards, and proof-strip content; users can customize theme and copy tone, regenerate instantly, and export the generated result as a standalone HTML file. The app should feel polished and modern on desktop and mobile, with intentional typography, animated atmosphere, and concise UX controls, while keeping implementation fully client-side for zero-backend demo speed.

## What Was Built

- `index.html`: app shell with controls and preview surface
- `styles.css`: visual system, theme styles, responsive layout, animated background
- `app.js`: prompt-to-page generation logic, tone/theme variants, HTML export

## Run Locally

1. Serve the folder:

```bash
python3 -m http.server 8080
```

2. Open:

```text
http://localhost:8080
```

## Usage

1. Enter your product idea.
2. Pick a theme and copy tone.
3. Click **Generate Page**.
4. Click **Export HTML** to download a standalone file.

## Notes

The required trend-search commands were executed, but both failed in this environment due network/DNS restrictions. This prototype is therefore a best-effort trend implementation based on broadly observed viral AI app behavior patterns.
