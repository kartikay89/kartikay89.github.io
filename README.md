# Kartikay's Data Engineering Learning Dashboard

A static GitHub Pages mirror of Kartikay's Learning Dashboard: a visual-first
path from SQL and Python to senior data engineering, then game development.

- **396 lessons · 21 areas · 11 blocks**, two subjects at a time.
- Block 1 is SQL + Python (44 lessons, 14 Dec 2026 – 2 Apr 2027);
  Block 2, Concepts + PySpark, starts 5 Apr 2027.
- Learn at **20:00** the evening before each Mon/Wed/Fri video at **19:00**.
  Holiday pause 25 Dec 2026 – 1 Jan 2027.
- Five tabs: **Roadmap, Learn, Schedule, Lessons, Revisit**.
- Warm-paper light theme with a black dark-glass theme (toggle in the header).

## How it works

This is a plain static site — `index.html`, `styles.css`, `app.js`, `data.js`.
No build step, no dependencies, no external CDNs. It works from the root of a
GitHub Pages site (e.g. `kartikay89.github.io`) and as local files
(`python3 -m http.server` in this folder, then open the printed URL).

- **Full lessons** (16 written so far) live in `data.js` and render with a
  diagram first, notice-this chips, one crisp concept paragraph, an easy
  example, code with a copy button, an exercise, an interview Q&A,
  teach-back checkboxes and a video visual plan.
- **Locked lessons** unlock automatically at their learn time. Tapping a lock
  early unlocks it permanently in that browser and generates a clearly
  labelled **starter lesson** locally, in the same structure.
- **Progress is browser-local.** Unlocked lessons, status, notes, teach-back
  ticks, bookmarks, history and generated starters are stored only in
  `localStorage`. There is no server sync. Use **Revisit → Export** to back
  up progress as JSON and **Import** to restore it on another device.
- Full lesson generation and sync still happen with Jarvis/Muse; when a full
  lesson is written it is added to `data.js` and published to this repo,
  replacing any local starter without touching local notes or progress.

## Publishing (when Kartikay approves)

Copy these files to the root of the `kartikay89/kartikay89.github.io`
repository (keeping `.nojekyll`) and push. GitHub Pages serves `index.html`
at the site root. Nothing in this folder publishes itself.

## Previewing a date

Append `?asOf=2026-12-13T12:00` to the URL to preview unlocks and the
schedule as of that moment.
