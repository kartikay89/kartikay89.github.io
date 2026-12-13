"use strict";
/* Data Engineering — static GitHub Pages mirror.
   All personal state lives in this browser's localStorage only. */
const DATA = window.LEARNING_DATA;
const PUBLIC = window.PUBLIC_MIRROR || { syncedAt:"", studyReminders:[] };
const LS_KEY = "kartikay-learning-dashboard-v1";
const TOTAL = 396;
/* Waitlist/contact submissions go through Google Forms (email notifications
   to the owner). Paste each form's public URL here to wire the buttons —
   until then both pages show a calm "opening soon" state, never a fake form. */
const WAITLIST_FORM_URL = "https://docs.google.com/forms/d/e/1FAIpQLSf-L1j9-NDRfPRMup3e6Gyj5lRrVKZMdpfalpRV1oVswn5yVA/viewform";
const CONTACT_FORM_URL = "https://docs.google.com/forms/d/e/1FAIpQLSdOHx5QZ-n-rGfwRfih7skQwyx5gB3Mj3Xkvnjg0ABsHdgTOA/viewform";

/* ---------- date helpers (local time; learn 20:00 eve before, video 19:00) ---------- */
const params = new URLSearchParams(location.search);
function now() {
  const a = params.get("asOf");
  if (a) { const d = new Date(a); if (!isNaN(d)) return d; }
  return new Date();
}
function dstr(d) { return d.getFullYear() + "-" + String(d.getMonth()+1).padStart(2,"0") + "-" + String(d.getDate()).padStart(2,"0"); }
function parseDay(s) { const [y,m,dd] = s.split("-").map(Number); return new Date(y, m-1, dd, 12); }
function addDays(d, n) { const x = new Date(d); x.setDate(x.getDate()+n); return x; }
const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const DAYS = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
function fmtDay(s) { const d = parseDay(s); return DAYS[d.getDay()] + " " + d.getDate() + " " + MONTHS[d.getMonth()] + " " + d.getFullYear(); }
function fmtShort(s) { const d = parseDay(s); return d.getDate() + " " + MONTHS[d.getMonth()] + " " + d.getFullYear(); }

/* ---------- schedule: alternating Mon/Wed/Fri ---------- */
const areaById = {}, topicById = {}, topicArea = {};
/* One colour per subject, used identically on every page/view.
   Every view reads subject colours from this single map (data.js mirrors it). */
const SUBJECT_COLORS = {
  "sql":"#7c3aed",
  "python":"#15803d",
  "concepts":"#2563eb",
  "pyspark":"#b91c1c",
  "dsa":"#4f46e5",
  "interview":"#be185d",
  "system-design":"#065f46",
  "coding-tasks":"#9a3412",
  "hadoop":"#b45309",
  "hive":"#a16207",
  "databricks":"#dc2626",
  "dbt":"#e11d48",
  "airflow":"#0891b2",
  "azure":"#0369a1",
  "kafka":"#111827",
  "production":"#0f766e",
  "snowflake":"#0284c7",
  "ai-data":"#9333ea",
  "game-dev":"#65a30d",
  "unity":"#374151",
  "blender":"#ea580c"
};
function subjectColor(area) {
  const id = typeof area === "string" ? area : area && area.id;
  return SUBJECT_COLORS[id] || "#2563eb";
}
function subjectTextColor(area) { return "#ffffff"; }
function subjectStyle(area) {
  return `--c:${subjectColor(area)};--on-c:${subjectTextColor(area)}`;
}
DATA.areas.forEach(a => { areaById[a.id] = a; a.topics.forEach(t => { topicById[t.id] = t; topicArea[t.id] = a; }); });
const schedule = {};   // topicId -> {video, learn, learnAt, videoAt, seq}
const sequence = [];   // topicIds in scheduled order (excludes concepts-7)
(function buildSchedule() {
  const order = [];
  DATA.blocks.forEach(b => {
    const lists = b.areas.map(id => areaById[id].topics.map(t => t.id).filter(id => id !== "concepts-7"));
    let i = 0;
    while (lists.some(l => i < l.length)) { lists.forEach(l => { if (i < l.length) order.push(l[i]); }); i++; }
  });
  let day = parseDay("2026-12-14"); // Monday
  const step = {1:2, 3:2, 5:3};    // Mon->Wed->Fri->Mon
  order.forEach((id, idx) => {
    while (dstr(day) >= "2026-12-25" && dstr(day) <= "2027-01-01") day = addDays(day, step[day.getDay()] || 1);
    const video = dstr(day), learn = dstr(addDays(day, -1));
    const learnAt = parseDay(learn); learnAt.setHours(20,0,0,0);
    const videoAt = parseDay(video); videoAt.setHours(19,0,0,0);
    schedule[id] = { video, learn, learnAt, videoAt, seq: idx + 1 };
    sequence.push(id);
    day = addDays(day, step[day.getDay()]);
  });
  // concepts-7: video created 12 Dec 2026, no Mon/Wed/Fri slot
  schedule["concepts-7"] = { video:"2026-12-12", learn:null, learnAt:new Date(2026,11,12,20), videoAt:new Date(2026,11,12,19), seq:0, special:true };
})();

/* ---------- state (localStorage only) ---------- */
function seedState() {
  return {
    unlocked: { "sql-1": "2026-12-13", "concepts-7": "2026-12-12" },
    status: { "concepts-7": "video-created" },
    notes: {}, teachBack: {}, bookmarks: {}, generated: {},
    practiceAnswers: {}, practice: {},
    history: { "sql-1": { first:"2026-12-13", last:"2026-12-13", count:1 } },
    lastOpened: "sql-1"
  };
}
let state;
try { state = JSON.parse(localStorage.getItem(LS_KEY)) || seedState(); }
catch (e) { state = seedState(); }
["unlocked","status","notes","teachBack","bookmarks","generated","history","practiceAnswers","practice"].forEach(k => { if (!state[k]) state[k] = {}; });
function save() { try { localStorage.setItem(LS_KEY, JSON.stringify(state)); } catch (e) {} }

/* ---------- derived helpers ---------- */
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
/* Every lesson is open on the public site: full lessons show in full,
   chapters without one show a clearly labelled starter lesson. */
function hasFullLesson(id) { return !!DATA.lessons[id]; }
function lessonFor(id) { return DATA.lessons[id] || state.generated[id] || null; }
function statusOf(id) {
  if (state.status[id]) return state.status[id];
  if (hasFullLesson(id) || state.generated[id]) return "ready";
  return "planned";
}
const STATUS_LABEL = { planned:"Planned", ready:"Lesson ready", learning:"Learning",
  learned:"Learned", "video-created":"Video created", approved:"Approved", published:"Published" };
function stageOf(t) {
  const a = topicArea[t.id], f = t.n / a.topics.length;
  return f <= .25 ? "Foundations" : f <= .55 ? "Core" : f <= .8 ? "Advanced" : "Mastery";
}
function counts() {
  let learned=0, videos=0, ready=0, generated=0, notes=0, bookmarks=0;
  Object.keys(topicById).forEach(id => {
    const s = statusOf(id);
    if (s === "learned") learned++; // pipeline stage count: video-created counted separately
    if (s === "video-created" || s === "approved" || s === "published") videos++;
    if (hasFullLesson(id)) ready++;
    if (state.generated[id]) generated++;
    if ((state.notes[id]||"").trim()) notes++;
    if (state.bookmarks[id]) bookmarks++;
  });
  return { open: TOTAL, learned, videos, ready, generated, notes, bookmarks };
}
function nextLessonId() {
  const t = now();
  for (const id of sequence) {
    const s = statusOf(id);
    if (s === "learned" || s === "video-created" || s === "approved" || s === "published") continue;
    if (schedule[id].videoAt >= addDays(t,-1)) return id;
  }
  return sequence[sequence.length-1];
}
function upcoming(n) {
  const t = now(), out = [];
  for (const id of sequence) { if (schedule[id].videoAt >= addDays(t,-1)) { out.push(id); if (out.length >= n) break; } }
  return out;
}

/* ---------- starter lesson generator (local, clearly labelled) ---------- */
function starterLesson(id) {
  const t = topicById[id], a = topicArea[id];
  const prev = a.topics[t.n-2], next = a.topics[t.n];
  const title = t.title, clean = title.replace(/[:?].*$/,"").trim();
  const games = ["game-dev","unity","blender"].includes(a.id);
  const codeByArea = {
    sql:`-- ${title}\n-- Start from the three orders you know, then apply the new idea.\nSELECT order_id, amount, status\nFROM orders\nORDER BY order_id;\n-- 101 | 1200 | completed\n-- 102 | NULL | pending\n-- 103 | 45   | completed`,
    hive:`-- ${title}\nSELECT order_id, amount, status\nFROM orders\nLIMIT 10;`,
    snowflake:`-- ${title}\nSELECT order_id, amount, status\nFROM orders\nORDER BY order_id;`,
    databricks:`-- ${title}\nSELECT order_id, amount, status\nFROM orders\nORDER BY order_id;`,
    dbt:`-- ${title}\n-- models/staging/stg_orders.sql\nselect order_id, amount, status\nfrom {{ source('raw', 'orders') }}`,
    pyspark:`# ${title}\nfrom pyspark.sql import functions as F\n\norders = spark.table("orders")\nresult = orders.select("order_id", "amount", "status")\nresult.show()\n# Watch: which rows survive? Did anything shuffle?`,
    dsa:`# ${title}\norders = [101, 102, 103]\n\ndef solve(values):\n    # 1. Say the input and output out loud.\n    # 2. Apply the pattern from this lesson.\n    # 3. Check the empty and one-item cases.\n    return values\n\nprint(solve(orders))`,
    interview:`# ${title}\n# Answer shape: define it, give the orders example,\n# name the trade-off, say how you would check it.\n# 1. Definition in one sentence\n# 2. Orders 101 / 102 / 103 example\n# 3. Trade-off\n# 4. How I would verify`,
    "system-design":`# ${title}\n# 1. Requirements: who, how fresh, how correct?\n# 2. Scale: orders/day -> orders/second\n# 3. Design the flow\n# 4. Trade-offs: what does each choice give up?`,
    "game-dev":`# ${title}\n# Tiny loop: input -> update -> draw\nrunning = True\nwhile running:\n    events = read_input()      # what did the player do?\n    update_game(events)        # apply this lesson's idea\n    draw_frame()               # show the result immediately`,
    unity:`// ${title}\nusing UnityEngine;\n\npublic class Lesson : MonoBehaviour\n{\n    void Update()\n    {\n        // Apply this lesson's idea here,\n        // then press Play and watch one thing change.\n    }\n}`,
    blender:`# ${title}\nimport bpy\n\n# Work on a copy first: duplicate the object,\n# apply the idea, compare before and after.\nobj = bpy.context.active_object\nprint(obj.name, obj.dimensions[:])`
  };
  const code = codeByArea[a.id] || `# ${title}\norders = [\n    {"order_id": 101, "amount": 1200, "status": "completed"},\n    {"order_id": 102, "amount": None, "status": "pending"},\n    {"order_id": 103, "amount": 45,   "status": "completed"},\n]\n\n# Apply the idea from this lesson to these three rows.\n# Predict the result first, then run it and compare.\nfor order in orders:\n    print(order)`;
  const example = games
    ? `Take the smallest scene you can build and change only one thing connected to ${clean.toLowerCase()}: run it, watch what the player sees and feels, then undo it and run it again. The difference between those two runs is the lesson — if nothing visibly changes, shrink the scene until it does.`
    : `Use the three orders you already know — 101 (1200, completed), 102 (amount missing, pending) and 103 (45, completed) — and apply ${clean.toLowerCase()} to them on paper before touching code. Predict exactly which rows or values change, especially what happens to order 102, then run the code below and check your prediction line by line.`;
  return {
    starter: true,
    generatedAt: dstr(now()),
    idea: `${clean} — the next step in ${a.short}, learned by seeing it work on a tiny example first.`,
    explanation: `This starter lesson introduces ${title.toLowerCase()} inside ${a.name} (${a.description}) ${prev ? `It builds directly on “${prev.title}”, so keep that picture in mind` : "It is the first step in this area, so nothing before it is assumed"}${next ? `, and it prepares you for “${next.title}” next` : ""}. The honest way to learn it is the same as every lesson here: look at the visual, say in one sentence what goes in and what comes out, try it on the smallest example, and name one edge case where it could mislead you. Jarvis can deepen this starter into a full lesson and sync it here later.`,
    example,
    picture: games
      ? `Picture a single room with one object in it. ${clean} is the one rule you change in that room — everything else stays still so your eyes can catch exactly what the rule does.`
      : `Picture the three orders as three cards on a table. ${clean} is one clear move you make with those cards — nothing else on the table moves, so you can see precisely what the move changed and what it left alone.`,
    code, codeTitle: "starter_" + id.replace(/-/g,"_") + (["sql","hive","snowflake","databricks","dbt"].includes(a.id) ? ".sql" : a.id==="unity" ? ".cs" : ".py"),
    exercise: games
      ? `Build the smallest scene that shows ${clean.toLowerCase()}, play it for one minute, and write down one thing that felt right and one thing that felt off. Change one value, play again, and note which note changed.`
      : `Without looking at the code, write your predicted result for orders 101, 102 and 103. Then run the code, compare, and write one sentence explaining any difference — especially anything involving order 102's missing amount.`,
    interviewQ: games ? `How would you show ${clean.toLowerCase()} in a portfolio piece?` : `Explain ${clean.toLowerCase()} — what is it, when do you use it, and what can go wrong?`,
    interviewA: games
      ? `Show, don't tell: a 20-second clip of before and after, one sentence on the rule you changed, and one sentence on what you would tune next. Small, finished and explained beats large and unfinished.`
      : `Define it in one sentence, walk through orders 101, 102 and 103 as the example, name the main trade-off or failure mode, and finish with how you would verify the result (row counts, checks, or a small test). That structure — definition, example, trade-off, check — is what interviewers are listening for.`,
    notice: [
      `Notice what goes in and what comes out — name both before running anything.`,
      games ? `Notice what the player sees change, not just what the code changed.` : `Notice order 102: missing values are where most surprises hide.`,
      `Notice the one edge case you would test first.`
    ],
    teachBack: [
      `Explain ${clean.toLowerCase()} in one sentence, without reading.`,
      games ? `What visibly changed when you applied it, and why?` : `What happens to order 102, and why is that the honest result?`,
      `When would you avoid this, or what would you check before trusting it?`
    ],
    videoVisual: `On a clean background, the title “${title}” appears over a ${games ? "scene" : "table of orders 101, 102 and 103"}. One element glows blue as the code is typed in VS Code, then the animation shows exactly that element changing while everything else stays calm and still.`,
    diagram: { title: clean, caption: `See ${clean.toLowerCase()} as one clear move: input, the idea, output, check.`,
      kind: "flow", nodes: [games ? "Small scene" : "Orders 101–103", clean, games ? "Player sees it" : "Result you can check", "Edge case"] }
  };
}
function ensureLesson(id) {
  if (!DATA.lessons[id] && !state.generated[id]) { state.generated[id] = starterLesson(id); save(); }
  return lessonFor(id);
}

/* ---------- UI state & routing ---------- */
const VIEWS = ["home","roadmap","subjects","practice","channel","reminders","software","contact"];
const ui = { view:"home", expanded:"sql", selected:null, query:"",
             practiceFilter:"all", practiceSelected:null, showSubjects:false, roadmapSubject:"sql",
             channelQuery:"", reminderQuery:"", reminderFilter:"all" };
const $ = s => document.querySelector(s);
function viewFromHash() {
  const h = location.hash.replace("#","").split("/")[0];
  return VIEWS.includes(h) ? h : "home";
}
ui.view = viewFromHash();
ui.selected = nextLessonId();
ui.expanded = topicArea[ui.selected].id;

function go(view) {
  ui.view = VIEWS.includes(view) ? view : "home";
  VIEWS.forEach(v => { $("#view-"+v).hidden = v !== ui.view; });
  document.querySelectorAll("[data-nav]").forEach(b =>
    b.setAttribute("aria-current", b.dataset.nav === ui.view ? "page" : "false"));
  try { history.replaceState(null, "", ui.view === "home" ? location.pathname + location.search : "#" + ui.view); } catch (e) {}
  render();
  window.scrollTo({ top:0 });
}
function tagBlock(area, variant) {
  const len = area.short.length;
  const size = len <= 4 ? ".72rem" : len <= 7 ? ".66rem" : len <= 9 ? ".6rem" : len <= 11 ? ".55rem" : ".5rem";
  const cls = variant === "channel" ? "tag-block tag-block--channel" : "tag-block";
  return `<div class="${cls}" style="${subjectStyle(area)};--tag-size:${size};background:${subjectColor(area)};color:${subjectTextColor(area)}" aria-hidden="true"><span>${esc(area.short)}</span></div>`;
}
function statusPill(id) {
  const s = statusOf(id);
  return `<span class="pill ${["learned","video-created","approved","published"].includes(s)?"good":""}">${STATUS_LABEL[s]}</span>`;
}
function datesLine(id) {
  const sc = schedule[id];
  if (sc.special) return `Video created ${fmtShort(sc.video)} · no schedule slot`;
  return `Learn ${fmtShort(sc.learn)} 20:00 · Video ${fmtShort(sc.video)} 19:00`;
}
function paras(text) {
  return String(text || "").split(/\n\s*\n/).filter(Boolean)
    .map(p => `<p class="body">${esc(p.trim())}</p>`).join("");
}
function diagramHtml(diagram, color) {
  if (!diagram) return "";
  const nodes = diagram.nodes || [];
  return `<div class="diagram" style="--c:${color}">
    ${diagram.title ? `<h4>${esc(diagram.title)}</h4>` : ""}
    <div class="nodes">${nodes.map((n,i)=>`<div class="diagram-step">${i?'<span class="arrow" aria-hidden="true">→</span>':""}<div class="node">${esc(n)}</div></div>`).join("")}</div>
    ${diagram.caption ? `<p class="muted small diagram-caption">${esc(diagram.caption)}</p>` : ""}
  </div>`;
}

/* ---------- blocks ---------- */
function blockRange(b) {
  const ids = sequence.filter(id => b.areas.includes(topicArea[id].id));
  return ids.length ? { start: schedule[ids[0]].video, end: schedule[ids[ids.length-1]].video, slots: ids.length } : null;
}
function blockStats(b) {
  const areas = b.areas.map(id => areaById[id]);
  const total = areas.reduce((s,a)=>s+a.topics.length,0);
  const learned = areas.reduce((s,a)=>s+a.topics.filter(t=>
    ["learned","video-created","approved","published"].includes(statusOf(t.id))).length,0);
  return { areas, total, learned };
}
function currentBlock() {
  const today = dstr(now());
  for (const b of DATA.blocks) {
    const r = blockRange(b), st = blockStats(b);
    if (st.learned < st.total && r && r.end >= today) return b;
  }
  return DATA.blocks[DATA.blocks.length-1];
}

/* ---------- Home (landing) ---------- */
function nextUpItem(id) {
  const t = topicById[id], a = topicArea[id];
  return `<button class="next-up-item" style="${subjectStyle(a)}" data-open-lesson="${id}">
    <i class="subject-dot" style="background:${subjectColor(a)}" aria-hidden="true"></i>
    <span class="grow"><strong>${esc(t.title)}</strong>
    <span class="muted small">${esc(a.short)} · Learn ${fmtShort(schedule[id].learn)} 20:00</span></span>
  </button>`;
}
function renderHome() {
  const c = counts(), nid = nextLessonId(), nt = topicById[nid], na = topicArea[nid];
  const cur = currentBlock(), cs = blockStats(cur);
  const vid = nextVideoId(), vt = topicById[vid], va = topicArea[vid];
  const rem = nextReminder();
  const curAreas = cur.areas.map(id => areaById[id]);
  const progressFill = curAreas.length > 1
    ? `background:linear-gradient(90deg,${subjectColor(curAreas[0])},${subjectColor(curAreas[1])})`
    : `background:${subjectColor(curAreas[0])}`;
  $("#view-home").innerHTML = `
  <div class="hero">
    <h1>Data Engineering Dashboard</h1>
    <p class="lede">Learning, YouTube and software — one calm overview.</p>
  </div>

  <div class="overview-grid">
    <article class="card overview-card" style="${subjectStyle(na)}">
      <p class="eyebrow">Learning</p>
      <h2>${esc(cur.title)}</h2>
      <p class="overview-next"><span class="subject-dots" aria-hidden="true">${curAreas.map(a=>`<i style="background:${subjectColor(a)}"></i>`).join("")}</span>
        Next lesson: <strong>${esc(nt.title)}</strong></p>
      <p class="muted small">${esc(na.short)} · Chapter ${nt.n} · ${datesLine(nid)}</p>
      <div class="progress-bar wide" role="progressbar" aria-valuenow="${cs.learned}" aria-valuemin="0" aria-valuemax="${cs.total}" aria-label="Current block progress"><i style="width:${(cs.learned/cs.total*100).toFixed(1)}%;${progressFill}"></i></div>
      <p class="small muted">${c.learned} learned · ${c.open} lessons open · ${c.ready} full lessons ready</p>
      <div class="overview-actions">
        <button class="btn primary" data-open-lesson="${nid}">Continue learning</button>
        <button class="link-btn" data-goto="roadmap">Roadmap</button>
        <button class="link-btn" data-goto="subjects">Subjects</button>
        <button class="link-btn" data-goto="practice">Coding Practice</button>
      </div>
    </article>

    <article class="card overview-card" style="${subjectStyle(va)}">
      <p class="eyebrow">YouTube</p>
      <h2>${esc(vt.title)}</h2>
      <p class="overview-next"><i class="subject-dot" style="background:${subjectColor(va)}" aria-hidden="true"></i>
        Next video · ${esc(va.short)}</p>
      <p class="muted small">${fmtDay(schedule[vid].video)} · Create 19:00 · Learn the evening before at 20:00</p>
      <p class="small muted">396 videos planned, in sync with your learning.</p>
      <div class="overview-actions">
        <button class="btn primary" data-goto="channel">Open Channel</button>
        <button class="link-btn" data-goto="reminders">Study Reminders${rem ? " · next " + fmtReminderDue(rem) : ""}</button>
      </div>
    </article>

    <article class="card overview-card overview-business">
      <p class="eyebrow">Software business</p>
      <h2>Data Quality Alerts</h2>
      <p class="overview-next">Lightweight data quality alerts for small data teams.</p>
      <p class="small muted">Build once, help small teams catch bad data early.</p>
      <div class="overview-actions">
        <span class="pill good">Status: validating</span>
        <button class="btn primary" data-goto="software">Join the waitlist</button>
      </div>
    </article>
  </div>

  <div class="next-strip">
    <h2>Next up</h2>
    <div class="next-up-list">${upcoming(3).map(nextUpItem).join("")}</div>
  </div>`;
  bindCommon($("#view-home"));
}

/* ---------- Roadmap (subject list left, that subject's tree right) ---------- */
function chapterState(t, currentId) {
  const s = statusOf(t.id);
  if (["learned","video-created","approved","published"].includes(s)) return ["done","Completed"];
  if (t.id === currentId) return ["current","You are here"];
  return ["open","Open"];
}
function renderRoadmap() {
  const cur = currentBlock();
  if (!areaById[ui.roadmapSubject]) ui.roadmapSubject = cur.areas[0];
  const area = areaById[ui.roadmapSubject];
  const block = DATA.blocks[area.block-1];
  const st = areaStats(area);
  const inCurrentBlock = cur.areas.includes(area.id);
  const currentTopic = inCurrentBlock ? area.topics.find(t =>
    !["learned","video-created","approved","published"].includes(statusOf(t.id))) : null;

  const subjectList = DATA.areas.map(a => `
    <button class="roadmap-subject ${a.id===area.id?"selected":""}" style="${subjectStyle(a)}"
      data-roadmap-subject="${a.id}" aria-pressed="${a.id===area.id}">
      <i style="background:${subjectColor(a)}" aria-hidden="true"></i>
      <span class="grow">${esc(a.short)}</span><span class="roadmap-count">${a.topics.length}</span>
    </button>`).join("");

  const nodes = area.topics.map((t, i) => {
    const [cls,label] = chapterState(t, currentTopic && currentTopic.id);
    const icon = cls === "done" ? "✓" : t.n;
    return `<div class="tree-row chapter-row ${i%2===0?"left":"right"} ${cls}">
      <div class="tree-node" aria-hidden="true"><span>${icon}</span></div>
      <button class="card tree-card chapter-card" style="${subjectStyle(area)}" data-roadmap-chapter="${t.id}"
        aria-label="Chapter ${t.n}: ${esc(t.title)} — ${label}. Open in Subjects">
        <span class="block-meta"><span class="pill ${cls==="current"?"here":cls==="done"?"good":""}">${label}</span>
          <span class="pill">Chapter ${t.n}</span><span class="pill">${stageOf(t)}</span>
          ${hasFullLesson(t.id)?'<span class="pill good">Full lesson</span>':'<span class="pill">Starter lesson</span>'}</span>
        <strong class="chapter-title">${esc(t.title)}</strong>
        <span class="muted small">${datesLine(t.id)}</span>
      </button>
    </div>`;
  }).join("");

  $("#view-roadmap").innerHTML = `
  <div class="page-head compact roadmap-head">
    <p class="eyebrow">Roadmap</p>
    <h1>Roadmap</h1>
  </div>
  <div class="roadmap-layout">
    <aside class="roadmap-subjects" aria-label="Subjects">
      <p class="eyebrow roadmap-subjects-title">Subjects</p>
      <div class="roadmap-subject-list">${subjectList}</div>
      <p class="muted small roadmap-later">Later, after the 396: ${DATA.laterAreas.map(l=>esc(l.name)).join(" · ")}.</p>
    </aside>
    <div class="roadmap-tree-wrap">
      <div class="subject-tree-head" style="${subjectStyle(area)}">
        <span class="swatch big" style="background:${subjectColor(area)}"></span>
        <div>
          <h2>${esc(area.name)}</h2>
          <p class="muted">${esc(area.description)}</p>
          <p class="muted small">${st.total} chapters · all open · ${st.full} full lesson${st.full===1?"":"s"} ready · ${st.learned}/${st.total} learned</p>
          <div class="progress-bar wide" role="progressbar" aria-valuenow="${st.learned}" aria-valuemin="0"
            aria-valuemax="${st.total}" aria-label="${esc(area.short)} progress">
            <i style="width:${(st.learned/st.total*100).toFixed(1)}%"></i></div>
        </div>
      </div>
      <div class="tree subject-tree" style="${subjectStyle(area)}">
        <div class="tree-start"><p><strong>Start</strong> · ${esc(area.short)} foundations</p></div>
        ${nodes}
        <div class="tree-destination subject-destination">
          <p class="eyebrow">${esc(area.short)} destination</p>
          <h2>${esc(block.goal)}</h2>
          <p><strong>Exit check:</strong> ${esc(block.exit)}</p>
        </div>
      </div>
    </div>
  </div>`;
  bindCommon($("#view-roadmap"));
  document.querySelectorAll("[data-roadmap-subject]").forEach(b=>b.addEventListener("click",()=>{
    ui.roadmapSubject = b.dataset.roadmapSubject; renderRoadmap();
    if (window.innerWidth <= 920) $(".roadmap-tree-wrap")?.scrollIntoView({behavior:"smooth"});
  }));
  document.querySelectorAll("[data-roadmap-chapter]").forEach(b=>b.addEventListener("click",()=>{
    openTopic(b.dataset.roadmapChapter);
  }));
}

/* ---------- Subjects ---------- */
function areaStats(a) {
  const learned = a.topics.filter(t=>["learned","video-created","approved","published"].includes(statusOf(t.id))).length;
  const full = a.topics.filter(t=>hasFullLesson(t.id)).length;
  return { learned, full, total:a.topics.length };
}
function chapterCaption(t) {
  const sc = schedule[t.id];
  return `${hasFullLesson(t.id) ? "Full lesson" : "Starter lesson"} · video ${fmtShort(sc.video)}`;
}
function renderSubjects() {
  const q = ui.query.trim().toLowerCase();
  const match = t => !q || t.title.toLowerCase().includes(q) ||
    topicArea[t.id].name.toLowerCase().includes(q) || topicArea[t.id].short.toLowerCase().includes(q);
  const left = DATA.areas.map(a => {
    const st = areaStats(a);
    const topics = a.topics.filter(match);
    const expanded = q ? topics.length > 0 : ui.expanded === a.id;
    if (q && !topics.length) return "";
    return `<div class="subject-group">
      <button class="area-btn ${expanded?"selected":""}" style="${subjectStyle(a)}" data-area="${a.id}" aria-expanded="${expanded}">
        <span class="swatch" style="background:${subjectColor(a)}"></span>
        <span class="grow"><span class="name">${esc(a.short)}</span>
        <span class="meta">${st.total} chapters · all open · ${st.learned}/${st.total} learned</span></span>
        <span class="chev" aria-hidden="true">›</span>
      </button>
      ${expanded ? `<ul class="topic-list">${topics.map(t=>`
        <li><button class="topic-row ${ui.selected===t.id?"current":""}" style="${subjectStyle(a)}" data-topic="${t.id}"
          aria-label="${esc(t.title)} — open lesson">
          <span class="num">${t.n}</span>
          <span class="grow"><span class="t">${esc(t.title)}</span><span class="cap">${esc(chapterCaption(t))}</span></span>
        </button></li>`).join("")}</ul>` : ""}
    </div>`;
  }).join("");
  $("#view-subjects").innerHTML = `
  <button class="btn mobile-areas-btn" id="subjectsToggle" aria-expanded="${ui.showSubjects}">${ui.showSubjects?"Hide subjects":"Show subjects & chapters"}</button>
  <div class="subjects-layout">
    <aside class="subjects-pane ${ui.showSubjects?"show":""}" aria-label="Subjects and chapters">
      <label class="sr-only" for="subjectSearch">Search subjects and chapters</label>
      <input class="text-input" id="subjectSearch" type="search" placeholder="Search 396 chapters…" value="${esc(ui.query)}" autocomplete="off">
      <div class="subjects-list">${left || '<p class="empty">No chapters match your search.</p>'}</div>
    </aside>
    <div class="reader-wrap">${renderReader(ui.selected)}</div>
  </div>`;
  bindCommon($("#view-subjects"));
  const toggle = $("#subjectsToggle");
  if (toggle) toggle.addEventListener("click", () => { ui.showSubjects = !ui.showSubjects; renderSubjects(); });
  const search = $("#subjectSearch");
  search.addEventListener("input", () => {
    ui.query = search.value;
    const pos = search.selectionStart;
    renderSubjects();
    const s2 = $("#subjectSearch"); s2.focus(); try { s2.setSelectionRange(pos,pos); } catch(e) {}
  });
  document.querySelectorAll("[data-area]").forEach(b => b.addEventListener("click", () => {
    const id = b.dataset.area;
    ui.expanded = ui.expanded === id ? null : id;
    renderSubjects();
  }));
  document.querySelectorAll("[data-topic]").forEach(b => b.addEventListener("click", () => openTopic(b.dataset.topic)));
  bindReader();
}
function openTopic(id) { openLesson(id); }
function openLesson(id) {
  ui.selected = id; ui.expanded = topicArea[id].id; ui.showSubjects = false;
  ensureLesson(id);
  const h = state.history[id] || { first:dstr(now()), last:dstr(now()), count:0 };
  h.count++; h.last = dstr(now()); state.history[id] = h; state.lastOpened = id;
  if (!state.status[id] && id !== "concepts-7") state.status[id] = "learning";
  save();
  if (ui.view !== "subjects") go("subjects"); else renderSubjects();
  window.scrollTo({ top:0 });
}

/* ---------- Lesson reader ---------- */
function practiceList(id, lesson) {
  if (lesson.practiceQuestions && lesson.practiceQuestions.length) return lesson.practiceQuestions;
  return [{ question: lesson.exercise,
            hint: (lesson.notice || [])[0] || "Say what goes in, what comes out, and check the edge case.",
            modelAnswer: lesson.interviewA || "" }];
}
function renderReader(id) {
  const t = topicById[id], a = topicArea[id];
  const lesson = ensureLesson(id);
  const tb = state.teachBack[id] || [];
  const answers = state.practiceAnswers[id] || [];
  const hist = state.history[id];
  const prev = a.topics[t.n-2], next = a.topics[t.n];
  const interviews = (lesson.interviewQuestions && lesson.interviewQuestions.length)
    ? lesson.interviewQuestions
    : [{ question: lesson.interviewQ, answer: lesson.interviewA, followUp: "" }];
  const practice = practiceList(id, lesson);
  const sc = schedule[id];
  const videoSchedule = sc.special
    ? `<strong>Video created: ${fmtDay(sc.video)} · 19:00</strong>`
    : `<strong>Video: ${fmtDay(sc.video)} · 19:00</strong><span>Learn: ${fmtDay(sc.learn)} · 20:00</span>`;
  return `<article class="card reader" style="${subjectStyle(a)}">${tagBlock(a)}<div class="reader-inner">
    <div class="reader-head">
      <p class="eyebrow">${esc(a.name)} · Chapter ${t.n} · ${stageOf(t)}</p>
      <div class="lesson-schedule" aria-label="Video schedule">${videoSchedule}</div>
    </div>
    <h2>${esc(t.title)}</h2>
    <p class="muted reader-dates">${statusPill(id)}
      ${lesson.starter ? '<span class="pill">Starter lesson</span>' : '<span class="pill good">Full lesson</span>'}
      <button class="btn small" data-bookmark="${id}" aria-pressed="${!!state.bookmarks[id]}">${state.bookmarks[id]?"★ Bookmarked":"☆ Bookmark"}</button></p>
    ${lesson.starter ? `<div class="starter-banner"><strong>Starter lesson.</strong> Generated locally in your browser so you can learn now. A full lesson written with Jarvis replaces it when it syncs — your notes and answers stay put.</div>` : ""}
    <p class="idea">${esc(lesson.idea)}</p>

    ${diagramHtml(lesson.diagram, subjectColor(a))}
    ${(lesson.notice||[]).length ? `<div class="notice-chips">${lesson.notice.map(n=>`<span class="chip">${esc(n)}</span>`).join("")}</div>` : ""}

    <h3>Picture it</h3>${paras(lesson.picture)}
    <h3>The concept</h3>${paras(lesson.explanation)}
    <h3>Easy example</h3>${paras(lesson.example)}

    ${(lesson.deepDive||[]).map(sec=>`
      <h3>${esc(sec.heading)}</h3>
      ${diagramHtml(sec.diagram, subjectColor(a))}
      ${paras(sec.body)}`).join("")}

    <h3>Code</h3>
    <div class="codebox">
      <div class="code-head"><span class="dots" aria-hidden="true"><i></i><i></i><i></i></span>
      <span>${esc(lesson.codeTitle || "lesson")}</span>
      <button type="button" data-copy aria-label="Copy code">Copy</button></div>
      <pre><code>${esc(lesson.code)}</code></pre>
    </div>

    ${(lesson.commonMistakes||[]).length ? `<h3>Common mistakes</h3>
      <div class="mistakes">${lesson.commonMistakes.map(m=>`
        <div class="mistake"><p><strong>✗ ${esc(m.mistake)}</strong></p><p class="muted">✓ ${esc(m.fix)}</p></div>`).join("")}</div>` : ""}

    <h3>Try it</h3>${paras(lesson.exercise)}

    <h3>Interview questions</h3>
    <div class="qa-list">${interviews.map(q=>`
      <details class="qa"><summary>${esc(q.question)}</summary>
        ${paras(q.answer)}
        ${q.followUp ? `<p class="follow-up"><strong>Follow-up:</strong> ${esc(q.followUp)}</p>` : ""}
      </details>`).join("")}</div>

    <h3>Teach it back</h3>
    <ul class="teach-list">${(lesson.teachBack||[]).map((q,i)=>`
      <li><label><input type="checkbox" data-teach="${i}" ${tb[i]?"checked":""}>
      <span>${esc(q)}</span></label></li>`).join("")}</ul>

    <h3>Practice questions</h3>
    <p class="muted small">Type or paste your answer for each one. Answers save only in this browser — check yourself against the model answer when you are ready.</p>
    <div class="practice-questions">${practice.map((q,i)=>`
      <div class="practice-q">
        <p><strong>${i+1}. ${esc(q.question)}</strong></p>
        ${q.hint ? `<details class="hint"><summary>Hint</summary><p>${esc(q.hint)}</p></details>` : ""}
        <label class="sr-only" for="pq-${id}-${i}">Your answer to practice question ${i+1}</label>
        <textarea class="answer-box" id="pq-${id}-${i}" data-practice-answer="${i}"
          placeholder="Type or paste your answer…">${esc(answers[i]||"")}</textarea>
        ${q.modelAnswer ? `<details class="qa model"><summary>Model answer — reveal when ready</summary>${paras(q.modelAnswer)}</details>` : ""}
      </div>`).join("")}</div>

    ${lesson.videoVisual ? `<h3>Video visual plan</h3>${paras(lesson.videoVisual)}` : ""}

    <h3>Your notes</h3>
    <label class="sr-only" for="notes-${id}">Notes for ${esc(t.title)}</label>
    <textarea class="notes" id="notes-${id}" data-notes placeholder="Write it in your own words — autosaves in this browser…">${esc(state.notes[id]||"")}</textarea>
    <p class="muted small" data-notes-status>${(state.notes[id]||"").trim() ? "Saved in this browser." : "Notes autosave as you type."}${hist ? ` · opened ${hist.count}×` : ""}</p>

    <div class="reader-actions" role="group" aria-label="Mark chapter status">
      ${[["learning","Learning"],["learned","✓ Learned"],["video-created","🎬 Video created"]]
        .map(([s,l])=>`<button class="btn small ${statusOf(id)===s?"primary":""}" data-status="${s}" aria-pressed="${statusOf(id)===s}">${l}</button>`).join("")}
    </div>
    <nav class="prev-next" aria-label="Previous and next chapter in this subject">
      <span>${prev?`<button class="btn small" data-open-lesson="${prev.id}">← Ch ${prev.n}: ${esc(prev.title)}</button>`:""}</span>
      <span>${next?`<button class="btn small" data-open-lesson="${next.id}">Ch ${next.n}: ${esc(next.title)} →</button>`:""}</span>
    </nav>
  </div></article>`;
}
function bindReader() {
  const id = ui.selected; if (!id) return;
  document.querySelectorAll("[data-bookmark]").forEach(b=>b.addEventListener("click",()=>{
    state.bookmarks[id] = !state.bookmarks[id]; if (!state.bookmarks[id]) delete state.bookmarks[id];
    save(); renderSubjects();
  }));
  document.querySelectorAll("[data-copy]").forEach(b=>b.addEventListener("click", async ()=>{
    const code = lessonFor(id).code;
    try { await navigator.clipboard.writeText(code); b.textContent = "Copied ✓"; }
    catch(e) { const ta=document.createElement("textarea"); ta.value=code; document.body.appendChild(ta);
      ta.select(); document.execCommand("copy"); ta.remove(); b.textContent = "Copied ✓"; }
    setTimeout(()=>{ b.textContent = "Copy"; }, 1600);
  }));
  document.querySelectorAll("[data-teach]").forEach(cb=>cb.addEventListener("change",()=>{
    const arr = state.teachBack[id] || []; arr[Number(cb.dataset.teach)] = cb.checked;
    state.teachBack[id] = arr; save();
  }));
  document.querySelectorAll("[data-practice-answer]").forEach(ta=>ta.addEventListener("input",()=>{
    const arr = state.practiceAnswers[id] || [];
    arr[Number(ta.dataset.practiceAnswer)] = ta.value;
    state.practiceAnswers[id] = arr; save();
  }));
  const notes = document.querySelector("[data-notes]");
  if (notes) notes.addEventListener("input", ()=>{
    state.notes[id] = notes.value; save();
    const st = document.querySelector("[data-notes-status]");
    if (st) st.textContent = "Saved in this browser just now.";
  });
  document.querySelectorAll("[data-status]").forEach(b=>b.addEventListener("click",()=>{
    state.status[id] = b.dataset.status; save(); renderSubjects();
  }));
}

/* ---------- Coding Practice ---------- */
/* Theory questions keep the plain answer box, exactly as before.
   Coding questions get a code editor (line numbers, starter code, Tab). */
const CODING_AREAS = ["sql","python","pyspark","dsa","coding-tasks","hive","dbt",
  "airflow","kafka","databricks","snowflake","azure","hadoop","production",
  "ai-data","game-dev","unity","blender"];
function isCodingPrompt(areaId, type, prompt) {
  if (type === "Chapter task") return true;
  if (type === "Interview task") return false;
  if (!CODING_AREAS.includes(areaId)) return false;
  if (type === "Exercise") return !["databricks"].includes(areaId);
  return /\b(write|create|implement|code|query|function|print|fix|complete the|build a|append|read both)\b/i.test(prompt || "");
}
function starterCode(areaId, topic) {
  const title = topic ? topic.title : "";
  if (["sql","hive","snowflake","databricks","dbt"].includes(areaId))
    return `-- ${title}\n-- Write your query here\nSELECT order_id, amount, status\nFROM orders;\n`;
  if (areaId === "unity")
    return `// ${title}\n// Write your C# here\n`;
  if (areaId === "dsa" || areaId === "coding-tasks")
    return `# ${title}\n# State the input, the output, then code the pattern.\n\ndef solve():\n    pass\n\n\nif __name__ == "__main__":\n    print(solve())\n`;
  if (areaId === "pyspark")
    return `# ${title}\nfrom pyspark.sql import SparkSession\nfrom pyspark.sql.functions import col\n\n# Write your PySpark here\n`;
  if (areaId === "airflow")
    return `# ${title}\nfrom airflow import DAG\nfrom airflow.operators.python import PythonOperator\n\n# Write your DAG here\n`;
  return `# ${title}\n# Write your code here\n`;
}
function practiceTasks() {
  const tasks = [];
  const lessonIds = [...new Set([...Object.keys(DATA.lessons), ...Object.keys(state.generated)])];
  lessonIds.forEach(id => {
    const lesson = lessonFor(id), t = topicById[id], a = topicArea[id];
    if (!lesson || !t) return;
    (lesson.practiceQuestions||[]).forEach((q,i)=>tasks.push({
      id:`${id}:practice:${i}`, lessonId:id, area:a, topic:t, type:"Practice question",
      prompt:q.question, hint:q.hint||"", model:q.modelAnswer||"",
      kind:isCodingPrompt(a.id,"Practice question",q.question)?"coding":"theory",
      starter:starterCode(a.id,t) }));
    if (lesson.exercise) tasks.push({
      id:`${id}:exercise`, lessonId:id, area:a, topic:t, type:"Exercise",
      prompt:lesson.exercise, hint:(lesson.notice||[])[0]||lesson.picture||"",
      model:lesson.code ? "One worked approach:\n\n"+lesson.code : (lesson.interviewA||""),
      kind:isCodingPrompt(a.id,"Exercise",lesson.exercise)?"coding":"theory",
      starter:starterCode(a.id,t) });
    const interviews = (lesson.interviewQuestions&&lesson.interviewQuestions.length)
      ? lesson.interviewQuestions : (lesson.interviewQ ? [{question:lesson.interviewQ,answer:lesson.interviewA}] : []);
    interviews.forEach((q,i)=>tasks.push({
      id:`${id}:interview:${i}`, lessonId:id, area:a, topic:t, type:"Interview task",
      prompt:q.question, hint:"Shape: definition, tiny example, trade-off, how you would check it.",
      model:q.answer||"", kind:"theory", starter:"" }));
  });
  ["coding-tasks","dsa"].forEach(areaId => {
    areaById[areaId].topics.forEach(t => {
      if (DATA.lessons[t.id] || state.generated[t.id]) return;
      tasks.push({
        id:`${t.id}:chapter`, lessonId:t.id, area:areaById[areaId], topic:t, type:"Chapter task",
        prompt:`${t.title} — write your solution or approach for this chapter. State the input, the output, the pattern you would use, and one edge case you would test.`,
        hint:"Say it out loud first: input, output, pattern, edge case. Small example before clever code.",
        model:"Self-check approach: name the pattern, walk a tiny example by hand, state the time/space cost, then test the empty and one-item cases. The full lesson for this chapter syncs closer to its date.",
        kind:"coding", starter:starterCode(areaId,t) });
    });
  });
  const cur = currentBlock();
  return tasks.map(task => ({ ...task, current: cur.areas.includes(task.area.id) }))
    .sort((x,y)=>schedule[x.lessonId].seq-schedule[y.lessonId].seq || x.id.localeCompare(y.id));
}
const PRACTICE_FILTERS = [["all","All"],["current","Current subjects"],["coding-tasks","Coding Tasks"],
  ["dsa","DSA"],["sql","SQL"],["python","Python"]];
function filteredTasks(tasks) {
  const f = ui.practiceFilter;
  if (f === "all") return tasks;
  if (f === "current") return tasks.filter(t=>t.current);
  return tasks.filter(t=>t.area.id===f);
}
function renderPractice() {
  const tasks = practiceTasks();
  const shown = filteredTasks(tasks);
  if (!ui.practiceSelected || !shown.some(t=>t.id===ui.practiceSelected))
    ui.practiceSelected = shown.length ? shown[0].id : null;
  const task = tasks.find(t=>t.id===ui.practiceSelected);
  const doneCount = tasks.filter(t=>(state.practice[t.id]||{}).done).length;
  const left = shown.map(t=>{
    const p = state.practice[t.id] || {};
    return `<li><button class="task-row ${ui.practiceSelected===t.id?"current":""}" style="${subjectStyle(t.area)}" data-task="${esc(t.id)}">
      <span class="task-check ${p.done?"done":""}" aria-hidden="true">${p.done?"✓":""}</span>
      <span class="grow"><span class="t">${esc(t.prompt.length>110?t.prompt.slice(0,110)+"…":t.prompt)}</span>
      <span class="cap">${esc(t.area.short)} · Ch ${t.topic.n} · ${esc(t.type)}${p.done?" · done":""}</span></span>
    </button></li>`;
  }).join("");
  let right = '<div class="card empty">No practice tasks in this filter yet.</div>';
  if (task) {
    const p = state.practice[task.id] || {};
    const coding = task.kind === "coding";
    const draft = p.draft != null && p.draft !== "" ? p.draft : (coding ? (task.starter || "") : "");
    const lineCount = Math.max(1, draft.split("\n").length);
    const lineNumbers = Array.from({length:lineCount},(_,i)=>i+1).join("\n");
    const editorHtml = coding ? `
      <label class="editor-label" for="practiceEditor">Your code <span class="muted">(draft autosaves in this browser · Tab indents)</span></label>
      <div class="code-editor-wrap">
        <pre class="line-numbers" id="practiceLineNumbers" aria-hidden="true">${lineNumbers}</pre>
        <textarea class="code-editor code-editor-input" id="practiceEditor" spellcheck="false"
          autocomplete="off" autocapitalize="off" wrap="off"
          aria-label="Code editor"
          placeholder="Type or paste your code here…">${esc(draft)}</textarea>
      </div>` : `
      <label class="editor-label" for="practiceEditor">Your code / answer <span class="muted">(draft autosaves in this browser)</span></label>
      <textarea class="code-editor" id="practiceEditor" spellcheck="false"
        placeholder="Type or paste your code or answer here…">${esc(p.draft||"")}</textarea>`;
    const actionsHtml = coding ? `
      <div class="practice-actions">
        <button class="btn primary" id="practiceCheck" aria-expanded="${!!p.answerShown}">${p.answerShown?"Hide check":"Check answer"}</button>
        <button class="btn" id="practiceDone" aria-pressed="${!!p.done}">${p.done?"✓ Done — tap to undo":"Mark done"}</button>
        ${task.model ? `<button class="btn" id="practiceReveal" aria-expanded="${!!p.answerShown}">${p.answerShown?"Hide model answer":"Reveal model answer / approach"}</button>` : ""}
      </div>
      <p class="muted small editor-note">Self-check here — no code is run on this site. Full Jarvis code review lives in the Muse dashboard.</p>` : `
      <div class="practice-actions">
        <button class="btn ${p.done?"":"primary"}" id="practiceDone" aria-pressed="${!!p.done}">${p.done?"✓ Done — tap to undo":"Mark done"}</button>
        ${task.model ? `<button class="btn" id="practiceReveal" aria-expanded="${!!p.answerShown}">${p.answerShown?"Hide model answer":"Reveal model answer / approach"}</button>` : ""}
      </div>`;
    right = `<article class="card practice-detail" style="${subjectStyle(task.area)}">
      <p class="eyebrow">${esc(task.area.name)} · Chapter ${task.topic.n} · ${esc(task.type)}${coding?" · Coding":" · Theory"}</p>
      <h2>${esc(task.topic.title)}</h2>
      <p class="task-prompt">${esc(task.prompt)}</p>
      <p class="muted small">From the lesson <button class="link-btn" data-open-lesson="${task.lessonId}">${esc(task.topic.title)}</button></p>
      ${task.hint ? `<details class="hint" ${p.hintShown?"open":""} data-hint-box><summary>Hint</summary><p>${esc(task.hint)}</p></details>` : ""}
      ${editorHtml}
      ${actionsHtml}
      ${p.answerShown && task.model ? `<div class="model-answer"><h3>Model answer / approach</h3>${paras(task.model)}</div>` : ""}
      <div class="self-check"><strong>Self-check</strong> (no code is run here): does your answer handle the edge case,
        say what goes in and what comes out, and would you be able to explain it out loud in two minutes?</div>
    </article>`;
  }
  $("#view-practice").innerHTML = `
  <div class="page-head compact practice-head">
    <p class="eyebrow">Coding Practice</p>
    <h1>Practice, calmly</h1>
    <p class="lede">${tasks.length} tasks from your lessons, Coding Tasks and DSA chapters · ${doneCount} marked done. Drafts and done ticks live only in this browser.</p>
  </div>
  <div class="filters" role="group" aria-label="Practice filters">
    ${PRACTICE_FILTERS.map(([id,label])=>`<button class="filter-btn" data-pfilter="${id}" aria-pressed="${ui.practiceFilter===id}">${label}</button>`).join("")}
  </div>
  <div class="practice-layout">
    <aside class="tasks-pane" aria-label="Practice tasks">
      <ul class="task-list">${left || '<li class="empty">No tasks in this filter.</li>'}</ul>
    </aside>
    <div class="reader-wrap">${right}</div>
  </div>`;
  bindCommon($("#view-practice"));
  document.querySelectorAll("[data-pfilter]").forEach(b=>b.addEventListener("click",()=>{
    ui.practiceFilter = b.dataset.pfilter; renderPractice();
  }));
  document.querySelectorAll("[data-task]").forEach(b=>b.addEventListener("click",()=>{
    ui.practiceSelected = b.dataset.task; renderPractice();
    if (window.innerWidth <= 920) $(".practice-detail")?.scrollIntoView({behavior:"smooth"});
  }));
  if (task) {
    const editor = $("#practiceEditor");
    const gutter = $("#practiceLineNumbers");
    const syncGutter = ()=>{
      if (!gutter) return;
      const n = Math.max(1, editor.value.split("\n").length);
      gutter.textContent = Array.from({length:n},(_,i)=>i+1).join("\n");
      gutter.scrollTop = editor.scrollTop;
    };
    if (gutter) {
      syncGutter();
      editor.addEventListener("scroll", ()=>{ gutter.scrollTop = editor.scrollTop; });
      editor.addEventListener("keydown", e=>{
        if (e.key !== "Tab") return;
        e.preventDefault();
        const start = editor.selectionStart, end = editor.selectionEnd;
        if (e.shiftKey) {
          const lineStart = editor.value.lastIndexOf("\n", start - 1) + 1;
          const indent = editor.value.slice(lineStart, lineStart + 4).match(/^ {1,4}/);
          if (indent) {
            editor.setRangeText("", lineStart, lineStart + indent[0].length, "end");
            editor.selectionStart = editor.selectionEnd = Math.max(lineStart, start - indent[0].length);
          }
        } else {
          editor.setRangeText("    ", start, end, "end");
        }
        editor.dispatchEvent(new Event("input", {bubbles:true}));
      });
    }
    editor.addEventListener("input", ()=>{
      const p = state.practice[task.id] || {}; p.draft = editor.value;
      state.practice[task.id] = p; save(); syncGutter();
    });
    const check = $("#practiceCheck");
    if (check) check.addEventListener("click", ()=>{
      const p = state.practice[task.id] || {}; p.answerShown = !p.answerShown;
      state.practice[task.id] = p; save(); renderPractice();
    });
    $("#practiceDone").addEventListener("click", ()=>{
      const p = state.practice[task.id] || {}; p.done = !p.done;
      state.practice[task.id] = p; save(); renderPractice();
    });
    const reveal = $("#practiceReveal");
    if (reveal) reveal.addEventListener("click", ()=>{
      const p = state.practice[task.id] || {}; p.answerShown = !p.answerShown;
      state.practice[task.id] = p; save(); renderPractice();
    });
    const hintBox = document.querySelector("[data-hint-box]");
    if (hintBox) hintBox.addEventListener("toggle", ()=>{
      const p = state.practice[task.id] || {}; p.hintShown = hintBox.open;
      state.practice[task.id] = p; save();
    });
  }
}

/* ---------- public-safe mirrors: Channel + study reminders ---------- */
function channelStatus(id) {
  if (id === "concepts-7") return "Video created";
  return hasFullLesson(id) ? "Lesson ready" : "Planned";
}
function channelEpisodes() {
  return ["concepts-7", ...sequence];
}
function nextVideoId() {
  const t = now();
  for (const id of sequence) if (schedule[id].videoAt >= t) return id;
  return sequence[sequence.length - 1];
}
function studyReminders() {
  return [...(PUBLIC.studyReminders || [])].sort((a,b) => a.due.localeCompare(b.due));
}
function reminderDate(r) { return new Date(r.due); }
function nextReminder() {
  const t = now();
  return studyReminders().find(r => !r.completed && reminderDate(r) >= t) || null;
}
function fmtReminderDue(r) {
  const d = reminderDate(r);
  return fmtDay(dstr(d)) + " · " +
    String(d.getHours()).padStart(2,"0") + ":" + String(d.getMinutes()).padStart(2,"0");
}
function mondayOf(dateStr) {
  const d = parseDay(dateStr);
  const shift = (d.getDay() + 6) % 7; // Monday = 0
  return dstr(addDays(d, -shift));
}
function channelRow(id) {
  const t = topicById[id], a = topicArea[id], sc = schedule[id];
  const status = channelStatus(id);
  return `<div class="row-item channel-row" style="${subjectStyle(a)}">
    <div class="channel-date"><strong>${fmtShort(sc.video)}</strong><span>${DAYS[parseDay(sc.video).getDay()]}</span></div>
    <div class="grow"><strong class="serif row-title">${esc(t.title)}</strong>
      <p class="muted small">${sc.special
        ? "Video created · no schedule slot"
        : `Learn ${fmtShort(sc.learn)} 20:00 · Create ${fmtShort(sc.video)} 19:00`}</p></div>
    <span class="pill ${status === "Video created" ? "good" : ""}">${status}</span>
    ${tagBlock(a, "channel")}
  </div>`;
}
function renderChannel() {
  const q = ui.channelQuery.trim().toLowerCase();
  const vid = nextVideoId(), vt = topicById[vid], va = topicArea[vid];
  const ids = channelEpisodes().filter(id => !q ||
    topicById[id].title.toLowerCase().includes(q) ||
    topicArea[id].name.toLowerCase().includes(q) ||
    topicArea[id].short.toLowerCase().includes(q));
  const groups = new Map();
  ids.forEach(id => {
    const key = mondayOf(schedule[id].video);
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(id);
  });
  const weeks = [...groups.entries()].map(([monday, list]) => `
    <div class="section-head compact-head"><h2>Week of ${fmtShort(monday)}</h2></div>
    <div class="row-list">${list.map(channelRow).join("")}</div>`).join("");
  const playlists = DATA.areas.map(a => {
    const ready = a.topics.filter(t => hasFullLesson(t.id)).length;
    return `<button class="card playlist-card" data-open-area="${a.id}" style="${subjectStyle(a)}">
      <span class="swatch" style="background:${subjectColor(a)}"></span>
      <strong>${esc(a.short)}</strong>
      <span>${a.topics.length} videos · Block ${a.block}${ready ? ` · ${ready} lesson${ready===1?"":"s"} ready` : ""}</span>
    </button>`;
  }).join("");
  $("#view-channel").innerHTML = `
  <div class="page-head compact">
    <p class="eyebrow">Channel</p>
    <h1>Data Engineering</h1>
    <p class="lede">The public video plan, in sync with Subjects: learn at 20:00 the evening before, create Mon/Wed/Fri at 19:00. Holiday pause 25 Dec 2026 – 1 Jan 2027.</p>
  </div>
  <article class="card now-card next-card channel-next" style="${subjectStyle(va)}">
    <p class="eyebrow">Next video</p>
    <h2>${esc(vt.title)}</h2>
    <p class="muted">${esc(va.name)} · ${datesLine(vid)} · ${channelStatus(vid)}</p>
    <p><button class="btn primary" data-open-lesson="${vid}">Open lesson</button></p>
  </article>
  <div class="mirror-search">
    <label class="sr-only" for="channelSearch">Search videos</label>
    <input class="text-input" id="channelSearch" type="search" placeholder="Search 396 videos by title or subject…" value="${esc(ui.channelQuery)}" autocomplete="off">
    <p class="muted small">${ids.length} of 396 videos</p>
  </div>
  ${weeks || '<p class="empty">No videos match your search.</p>'}
  <div class="section-head"><h2>Playlists</h2>
    <p>One playlist per subject, in learning order. Tap one to open it in Subjects.</p></div>
  <div class="playlist-grid">${playlists}</div>`;
  bindCommon($("#view-channel"));
  const search = $("#channelSearch");
  search.addEventListener("input", () => {
    ui.channelQuery = search.value;
    const pos = search.selectionStart;
    renderChannel();
    const s2 = $("#channelSearch"); s2.focus(); try { s2.setSelectionRange(pos,pos); } catch(e) {}
  });
}
function reminderArea(list) {
  return DATA.areas.find(a => a.short === list || a.name === list || a.id === list.toLowerCase()) || null;
}
function renderReminders() {
  const all = studyReminders();
  const lists = [...new Set(all.map(r => r.list))];
  const q = ui.reminderQuery.trim().toLowerCase();
  const filtered = all.filter(r =>
    (ui.reminderFilter === "all" || r.list === ui.reminderFilter) &&
    (!q || r.title.toLowerCase().includes(q) || r.list.toLowerCase().includes(q)));
  const next = nextReminder();
  const countsByList = lists.map(list => {
    const a = reminderArea(list);
    return `<span class="chip reminder-chip" ${a ? `style="${subjectStyle(a)}"` : ""}>${a ? `<i class="subject-dot" style="background:${subjectColor(a)}" aria-hidden="true"></i>` : ""}${esc(list)} · ${all.filter(r => r.list === list).length}</span>`;
  }).join("");
  const rows = filtered.map(r => {
    const a = reminderArea(r.list);
    return `
    <div class="row-item reminder-row ${r.completed ? "done" : ""}" ${a ? `style="${subjectStyle(a)};border-left:6px solid ${subjectColor(a)}"` : ""}>
      <div class="grow"><strong class="serif row-title">${esc(r.title)}</strong>
        <p class="muted small">${a ? `<span class="reminder-list-tag" style="background:${subjectColor(a)};color:${subjectTextColor(a)}">${esc(r.list)}</span> ` : esc(r.list) + " · "}${fmtReminderDue(r)}</p></div>
      <span class="pill ${r.completed ? "good" : ""}">${r.completed ? "Done" : "Upcoming"}</span>
    </div>`;
  }).join("");
  $("#view-reminders").innerHTML = `
  <div class="page-head compact">
    <p class="eyebrow">Study Reminders</p>
    <h1>Study schedule</h1>
    <p class="lede">A public mirror of the study learn/create reminders, updated by sync${PUBLIC.syncedAt ? " · synced " + fmtShort(PUBLIC.syncedAt) : ""}. Editing this page does not change Apple Reminders.</p>
  </div>
  <article class="card now-card channel-next next-card" ${next && reminderArea(next.list) ? `style="${subjectStyle(reminderArea(next.list))}"` : ""}>
    <p class="eyebrow">Next reminder</p>
    <h2>${next ? esc(next.title) : "All caught up"}</h2>
    <p class="muted">${next ? esc(next.list) + " · " + fmtReminderDue(next) : "No upcoming study reminders in this mirror."}</p>
    <p class="notice-chips">${countsByList}</p>
  </article>
  <div class="filters" role="group" aria-label="Filter by list">
    <button class="filter-btn" data-rfilter="all" aria-pressed="${ui.reminderFilter==="all"}">All · ${all.length}</button>
    ${lists.map(list => { const a = reminderArea(list); return `<button class="filter-btn" data-rfilter="${esc(list)}" aria-pressed="${ui.reminderFilter===list}">${a ? `<i class="subject-dot" style="background:${subjectColor(a)}" aria-hidden="true"></i> ` : ""}${esc(list)} · ${all.filter(r=>r.list===list).length}</button>`; }).join("")}
  </div>
  <div class="mirror-search">
    <label class="sr-only" for="reminderSearch">Search study reminders</label>
    <input class="text-input" id="reminderSearch" type="search" placeholder="Search study reminders…" value="${esc(ui.reminderQuery)}" autocomplete="off">
    <p class="muted small">${filtered.length} of ${all.length} reminders</p>
  </div>
  <div class="row-list">${rows || '<p class="empty">No study reminders match.</p>'}</div>`;
  bindCommon($("#view-reminders"));
  document.querySelectorAll("[data-rfilter]").forEach(b => b.addEventListener("click", () => {
    ui.reminderFilter = b.dataset.rfilter; renderReminders();
  }));
  const search = $("#reminderSearch");
  search.addEventListener("input", () => {
    ui.reminderQuery = search.value;
    const pos = search.selectionStart;
    renderReminders();
    const s2 = $("#reminderSearch"); s2.focus(); try { s2.setSelectionRange(pos,pos); } catch(e) {}
  });
}


/* ---------- Software waitlist + Contact (Google Forms backed) ---------- */
/* Forms are embedded on the page; submissions email the owner via Google
   Forms notifications. The fallback link opens the same form in a new tab. */
function formEmbed(url, title, height) {
  if (!url) return `<p class="muted small opening-note">Opening soon — check back shortly.</p>`;
  return `<iframe class="form-frame" src="${esc(url)}?embedded=true" title="${esc(title)}"
      width="100%" height="${height}" loading="lazy" frameborder="0" marginheight="0" marginwidth="0">Loading…</iframe>
    <p class="form-fallback">
      <a class="btn primary small" href="${esc(url)}" target="_blank" rel="noopener">Open form</a>
      <span class="muted small"> if the embedded form does not load.</span></p>`;
}
function renderSoftware() {
  $("#view-software").innerHTML = `
  <div class="page-head compact">
    <p class="eyebrow">Software · Waitlist</p>
    <h1>Software</h1>
    <p class="lede">Software I'm building for data teams. Join the waitlist to buy it when it opens — launch updates by email, no spam.</p>
  </div>
  <div class="software-layout">
    <aside class="software-pane" aria-label="Software list">
      <p class="eyebrow roadmap-subjects-title">Software</p>
      <div class="software-list">
        <button type="button" class="software-item selected" aria-current="true">
          <span class="swatch" style="background:var(--accent)" aria-hidden="true"></span>
          <span class="grow"><span class="name">Data Quality Alerts</span>
          <span class="meta">Validating · waitlist open</span></span>
        </button>
        <p class="software-item muted-item" aria-disabled="true">
          <span class="swatch swatch-muted" aria-hidden="true"></span>
          <span class="grow"><span class="name">More software coming</span>
          <span class="meta">Next tools will appear here</span></span>
        </p>
      </div>
    </aside>
    <div class="software-main">
      <article class="card software-card">
        <p class="eyebrow">Data Quality Alerts</p>
        <h2>Know when your data breaks</h2>
        <p class="muted">Lightweight data quality alerts for small data teams — stale tables,
          null spikes and schema changes, caught early, before your dashboards (or your
          stakeholders) notice. Status: validating / in development.</p>
        <div class="watch-grid">
          <div class="watch-mini"><strong>Stale tables</strong>
            <span>A pipeline quietly stops landing data. You hear about it first.</span></div>
          <div class="watch-mini"><strong>Null spikes</strong>
            <span>A column suddenly fills with missing values. Catch it the day it starts.</span></div>
          <div class="watch-mini"><strong>Schema changes</strong>
            <span>A column is renamed or dropped upstream. See exactly what changed.</span></div>
        </div>
        <div class="price-row">
          <div class="price"><strong>€29<span>/month</span></strong><span>Founding price, planned for waitlist members</span></div>
          <div class="price"><strong>€49<span>/month</span></strong><span>Standard price, planned</span></div>
        </div>
      </article>
      <article class="card form-card">
        <p class="eyebrow">Join the waitlist</p>
        <h2>Be first in when it opens</h2>
        <p class="muted">One short form, right here. Your request comes straight to my inbox.</p>
        ${formEmbed(WAITLIST_FORM_URL, "Data Quality Alerts waitlist form", 1000)}
      </article>
    </div>
  </div>`;
  bindCommon($("#view-software"));
}
function renderContact() {
  $("#view-contact").innerHTML = `
  <div class="page-head compact">
    <p class="eyebrow">Contact</p>
    <h1>Contact</h1>
    <p class="lede">Questions about data engineering, the channel, learning, or software?
      Send a message below — I'll reply by email.</p>
  </div>
  <article class="card form-card contact-card">
    <h2>Send a message</h2>
    <p class="muted">One short form, straight to my inbox. I'll reply by email.</p>
    ${formEmbed(CONTACT_FORM_URL, "Contact form", 800)}
    <p class="muted small contact-alt">Also on GitHub:
      <a href="https://github.com/kartikay89" rel="noopener">github.com/kartikay89</a></p>
  </article>`;
  bindCommon($("#view-contact"));
}

/* ---------- light/dark theme (white background / black background) ---------- */
const THEME_KEY = "kartikay-dashboard-theme";
function applyTheme(theme, persist) {
  const next = theme === "dark" ? "dark" : "light";
  document.documentElement.dataset.theme = next;
  document.documentElement.style.colorScheme = next;
  document.documentElement.style.backgroundColor = next === "dark" ? "#000000" : "#ffffff";
  if (document.body) document.body.style.backgroundColor = next === "dark" ? "#000000" : "#ffffff";
  const meta = document.getElementById("themeColor");
  if (meta) meta.setAttribute("content", next === "dark" ? "#000000" : "#ffffff");
  const toggle = document.getElementById("themeToggle");
  if (toggle) {
    const label = next === "dark" ? "Switch to light mode" : "Switch to dark mode";
    toggle.setAttribute("aria-label", label);
    toggle.setAttribute("title", label);
    toggle.setAttribute("aria-pressed", String(next === "dark"));
  }
  if (persist) { try { localStorage.setItem(THEME_KEY, next); } catch (e) {} }
  return next;
}
function initTheme() {
  let stored = null;
  try { stored = localStorage.getItem(THEME_KEY); } catch (e) {}
  const initial = stored === "light" || stored === "dark" ? stored
    : (document.documentElement.dataset.theme === "dark" ? "dark" : "light");
  applyTheme(initial, false);
  const toggle = document.getElementById("themeToggle");
  if (toggle) toggle.addEventListener("click", () => {
    applyTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark", true);
  });
  if (window.matchMedia) {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = e => {
      let saved = null;
      try { saved = localStorage.getItem(THEME_KEY); } catch (err) {}
      if (saved !== "light" && saved !== "dark") applyTheme(e.matches ? "dark" : "light", false);
    };
    if (mq.addEventListener) mq.addEventListener("change", onChange);
    else if (mq.addListener) mq.addListener(onChange);
  }
}

/* ---------- shared bindings / backup / init ---------- */
function bindCommon(root) {
  root.querySelectorAll("[data-open-lesson]").forEach(b=>b.addEventListener("click",()=>openLesson(b.dataset.openLesson)));
  root.querySelectorAll("[data-open-area]").forEach(b=>b.addEventListener("click",()=>{
    const a = areaById[b.dataset.openArea];
    ui.expanded = a.id; ui.query = "";
    const first = a.topics[0];
    ui.selected = first.id;
    go("subjects");
  }));
  root.querySelectorAll("[data-goto]").forEach(b=>b.addEventListener("click",()=>go(b.dataset.goto)));
}
function render() {
  ({ home:renderHome, roadmap:renderRoadmap, subjects:renderSubjects, practice:renderPractice,
     channel:renderChannel, reminders:renderReminders,
     software:renderSoftware, contact:renderContact })[ui.view]();
}
document.querySelectorAll("[data-nav]").forEach(b=>b.addEventListener("click",()=>go(b.dataset.nav)));
$("#brandHome").addEventListener("click",()=>go("home"));
window.addEventListener("hashchange",()=>{ const v=viewFromHash(); if (v!==ui.view) go(v); });
if (params.get("asOf")) {
  const n = $("#previewNotice"); n.hidden = false;
  n.textContent = "Previewing the dashboard as of " + fmtDay(dstr(now())) + " (asOf parameter). Remove it from the URL for today's view.";
}
$("#exportBtn").addEventListener("click", ()=>{
  const blob = new Blob([JSON.stringify({app:"kartikay-learning-dashboard",version:1,exportedAt:new Date().toISOString(),state},null,2)],{type:"application/json"});
  const a = document.createElement("a"); a.href = URL.createObjectURL(blob);
  a.download = "learning-dashboard-backup-" + dstr(now()) + ".json"; a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href), 2000);
  $("#backupStatus").textContent = "Backup downloaded.";
});
$("#importFile").addEventListener("change", async e=>{
  const f = e.target.files[0]; if (!f) return;
  try {
    const data = JSON.parse(await f.text());
    const s = data.state || data;
    if (!s || typeof s !== "object" || !s.unlocked) throw new Error("bad file");
    state = Object.assign(seedState(), s);
    ["unlocked","status","notes","teachBack","bookmarks","generated","history","practiceAnswers","practice"]
      .forEach(k=>{ if(!state[k]) state[k]={}; });
    save(); render();
    $("#backupStatus").textContent = "Backup imported ✓";
  } catch(err) { $("#backupStatus").textContent = "That file could not be imported — please choose a dashboard backup JSON."; }
});
$("#resetBtn").addEventListener("click", ()=>{
  if (!confirm("Reset all local progress, notes, practice answers and generated starter lessons in this browser?")) return;
  state = seedState(); save(); render();
  $("#backupStatus").textContent = "Local progress reset.";
});
initTheme();
save();
go(ui.view);
