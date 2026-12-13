# Data Engineering

A static GitHub Pages mirror of the public-safe dashboards: the
Learning Dashboard and the Channel Dashboard, plus a study-reminders
mirror. A calm, visual-first path from SQL and Python to senior data
engineering, then games.

**Public-safe scope only.** Private dashboards and personal reminder
lists are excluded entirely — no data from them is published here.

- **Navbar:** Data Engineering (home) on the left; **Roadmap**,
  **Subjects**, **Coding Practice**, **Waitlist** and **Contact Me** on
  the right, plus a light/dark theme toggle. On mobile the links wrap
  onto their own row so all five stay reachable.
- **Home:** a simple overview of three areas — **Learning** (current
  block SQL + Python, next lesson, progress), **YouTube** (next video,
  link to the Channel and Study Reminders mirrors) and **Software
  business** (Data Quality Alerts, status: validating) — with one slim
  "Next up" strip. Nothing else competes for attention.
- **Roadmap:** a vertical, scrollable list of all 21 subjects on the
  left (subject-colour dot, name, chapter count; SQL selected by
  default). Clicking a subject opens only that subject's tree on the
  right — its chapters as connected nodes (completed, "You are here",
  open) ending at the subject destination. On mobile the subject list
  becomes a horizontal scroll row above the tree. Tapping a chapter
  node opens it in Subjects.
- **Subjects:** no top header section — just the two panes. 21 subjects
  with expandable chapters on the left (396 chapters, subject-colour
  strips, search inside the left panel); the selected chapter's
  explanation on the right — diagrams, deep-dive sections, code, common
  mistakes, interview questions, teach-back, and practice questions
  with answer boxes. The lesson header shows its video schedule at the
  top right (video date/time, plus learn time the evening before).
- **Coding Practice:** tasks built from lessons' practice questions,
  exercises and interview tasks, plus Coding Tasks/DSA chapters. Theory
  questions keep the plain answer box; coding questions get a built-in
  code editor — monospace, line numbers, starter code prefilled, Tab
  indents (Shift-Tab outdents), drafts autosave in the browser — with
  Check answer / reveal model answer self-check and mark-done. No code
  is executed and no fake checking happens here; full Jarvis code
  review lives in the Muse dashboard.
- **Channel** (`#channel`, from the home overview or footer): the public
  video plan derived from the same catalogue and schedule as Subjects —
  next video, a chronological list grouped by week (date, title, Learn
  20:00 the evening before, Create 19:00, subject tag, status), search,
  and one playlist card per subject. ETL in Python is marked Video
  created on 12 Dec 2026 with no schedule slot; other episodes are
  Planned or Lesson ready. Personal progress is not published.
- **Waitlist** (`#software`, in the navbar, home overview
  and footer): software list on the left (Data Quality Alerts selected;
  "More software coming" placeholder), selected software on the right —
  pitch (stale tables, null spikes, schema changes), status
  validating/in development, planned €29/month founding and €49/month
  standard pricing, and the waitlist form embedded on the page
  (Google Forms iframe, with an open-in-new-tab fallback link).
- **Contact Me** (`#contact`, in the navbar and footer): short intro, the
  contact form embedded on the page (with fallback link), plus the
  GitHub profile link. No personal email or phone is published.
- Waitlist and contact submissions go through **Google Forms** with email
  notifications to the owner. The form URLs live in two one-line config
  constants at the top of `app.js` (`WAITLIST_FORM_URL`,
  `CONTACT_FORM_URL`), both wired to live forms and embedded with
  `?embedded=true`. Nothing is stored in the browser as if it had been
  submitted.
- **Study Reminders** (`#reminders`, from the home overview or footer):
  a sanitized mirror of study learn/create reminders only (list, title,
  due time, completed), with next reminder, counts per list, filters and
  search. It is a public study schedule updated by sync; editing this
  page does not change Apple Reminders.
- Learn at **20:00** the evening before each Mon/Wed/Fri video at
  **19:00**. Holiday pause 25 Dec 2026 – 1 Jan 2027.
- **Colours:** matched to the Muse Learning Dashboard design tokens
  (light surface `#f6f6f7` on white, dark surface `#141416` on black,
  blue accent, serif headings, rounded-3xl surface cards) — and **one
  consistent colour per subject** (SQL purple, Python green, Concepts
  blue, PySpark red, …),
  used identically on every page (landing, Roadmap, Subjects, Coding
  Practice, Channel, Reminders). The single source is `SUBJECT_COLORS`
  in `app.js`; `data.js` mirrors the same values. Subject tags pick
  white or dark text per colour for contrast in both modes. The navbar
  theme toggle follows the visitor's system preference on first visit
  and remembers their choice in this browser.

## How it works

Plain static site — `index.html`, `styles.css`, `app.js`, `data.js`,
`public-data.js`. No build step, no dependencies, no external CDNs.
Works at a GitHub Pages root (e.g. `kartikay89.github.io`) or locally
(`python3 -m http.server`).

- **Full lessons** (21 written so far, including detailed SQL 1, Python 1,
  System Design 2, Kafka 1, Airflow 1, PySpark 4 and SQL 6) live in `data.js`, synced from the Learning
  Dashboard. Only lesson content is published.
- **Channel schedule** is derived in `app.js` from the same catalogue,
  blocks and Mon/Wed/Fri schedule as the Learning Dashboard, so titles,
  dates and subject colours stay in sync.
- **Study reminders** live in `public-data.js` as a sanitized snapshot
  (allowed study lists only; no notes, ids, locations or personal
  details), refreshed by the sync process.
- **All 396 lessons are open** on this site — no locks. Chapters with a
  full written lesson (21 so far) show it in full; every other chapter
  shows a clearly labelled **starter lesson** generated locally in that
  browser when opened, replaced by the full lesson when it syncs.
  Coding Practice tasks are likewise all open.
- **Private state stays in the browser:** progress, notes, practice
  answers/drafts, bookmarks, history and generated starters live only in
  `localStorage` and are never published. Export/import a JSON backup
  from the footer.
- When lessons, the channel plan or study reminders update, the
  public-safe content is mirrored here and published; personal state and
  private dashboards/reminders are never copied across.

## Previewing a date

Append `?asOf=2026-12-13T12:00` to the URL to preview the schedule and the
schedule as of that moment. Views are also linkable: `#roadmap`,
`#subjects`, `#practice`, `#channel`, `#reminders`, `#software`,
`#contact`.
