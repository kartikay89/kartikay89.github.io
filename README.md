# Kartikay's Dashboard

A static GitHub Pages mirror of Kartikay's public-safe dashboards: the
Learning Dashboard and the Channel Dashboard, plus a study-reminders
mirror. A calm, visual-first path from SQL and Python to senior data
engineering, then games.

**Public-safe scope only.** Private dashboards and personal reminder
lists are excluded entirely — no data from them is published here.

- **Navbar:** Kartikay's Dashboard (home) on the left; **Roadmap**,
  **Subjects** and **Coding Practice** on the right.
- **Home:** where he is now (Block 1, SQL + Python), the next lesson,
  progress, the three entry points, and cards for the Channel and
  Study Reminders mirrors.
- **Roadmap:** a tree **per subject** — pick a subject (the current pair,
  SQL + Python, is prominent; the 11 two-subject blocks stay as context)
  and follow its chapters as connected nodes: completed, unlocked,
  "You are here", locked ahead, and the subject destination at the end.
  Tapping a chapter node opens it in Subjects.
- **Subjects:** 21 subjects with expandable chapters on the left (396
  chapters, locks, blue subject strips, search); the selected chapter's
  full explanation on the right — diagrams, deep-dive sections, code,
  common mistakes, interview questions, teach-back, and practice questions
  with answer boxes.
- **Coding Practice:** tasks built from lessons' practice questions,
  exercises and interview tasks, plus Coding Tasks/DSA chapters. Hints,
  a code/answer editor, mark-done, and model answers. No code is executed;
  checking is labelled self-check.
- **Channel** (`#channel`, from the home card or footer): the public
  video plan derived from the same catalogue and schedule as Subjects —
  next video, a chronological list grouped by week (date, title, Learn
  20:00 the evening before, Create 19:00, blue subject tag, status),
  search, and one playlist card per subject. ETL in Python is marked
  Video created on 12 Dec 2026 with no schedule slot; other episodes are
  Planned or Lesson ready. Personal progress is not published.
- **Study Reminders** (`#reminders`, from the home card or footer): a
  sanitized mirror of study learn/create reminders only (list, title,
  due time, completed), with next reminder, counts per list, filters and
  search. It is a public study schedule updated by sync; editing this
  page does not change Apple Reminders.
- Two subjects at a time; learn at **20:00** the evening before each
  Mon/Wed/Fri video at **19:00**. Holiday pause 25 Dec 2026 – 1 Jan 2027.
- Simple colours only: white + blue in light mode, black + blue in
  dark mode. Blue is the only accent; subject tags/strips vary only by
  blue intensity. The navbar theme toggle follows the visitor's system
  preference on first visit and remembers their choice in this browser.

## How it works

Plain static site — `index.html`, `styles.css`, `app.js`, `data.js`,
`public-data.js`. No build step, no dependencies, no external CDNs.
Works at a GitHub Pages root (e.g. `kartikay89.github.io`) or locally
(`python3 -m http.server`).

- **Full lessons** (17 written so far, including detailed SQL 1, Python 1
  and System Design 2) live in `data.js`, synced from the Learning
  Dashboard. Only lesson content is published.
- **Channel schedule** is derived in `app.js` from the same catalogue,
  blocks and Mon/Wed/Fri schedule as the Learning Dashboard, so titles,
  dates and subject tags stay in sync.
- **Study reminders** live in `public-data.js` as a sanitized snapshot
  (allowed study lists only; no notes, ids, locations or personal
  details), refreshed by the sync process.
- **Locked chapters** unlock automatically at learn time. Unlocking early
  generates a clearly labelled **starter lesson** locally in that browser.
- **Private state stays in the browser:** progress, notes, practice
  answers/drafts, bookmarks, history and generated starters live only in
  `localStorage` (key `kartikay-learning-dashboard-v1`) and are never
  published. Export/import a JSON backup from the footer.
- When lessons, the channel plan or study reminders update, the
  public-safe content is mirrored here and published; personal state and
  private dashboards/reminders are never copied across.

## Previewing a date

Append `?asOf=2026-12-13T12:00` to the URL to preview unlocks and the
schedule as of that moment. Views are also linkable: `#roadmap`,
`#subjects`, `#practice`, `#channel`, `#reminders`.
