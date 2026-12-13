"use strict";
/* Kartikay's Learning Dashboard — static GitHub Pages mirror.
   All personal state lives in this browser's localStorage only. */
const DATA = window.LEARNING_DATA;
const LS_KEY = "kartikay-learning-dashboard-v1";
const THEME_KEY = "kartikay-learning-dashboard-theme";
const TOTAL = 396;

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

/* ---------- schedule: two subjects at a time, alternating Mon/Wed/Fri ---------- */
const areaById = {}, topicById = {}, topicArea = {};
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
    history: { "sql-1": { first:"2026-12-13", last:"2026-12-13", count:1 } },
    lastOpened: "sql-1"
  };
}
let state;
try { state = JSON.parse(localStorage.getItem(LS_KEY)) || seedState(); }
catch (e) { state = seedState(); }
["unlocked","status","notes","teachBack","bookmarks","generated","history"].forEach(k => { if (!state[k]) state[k] = {}; });
function save() { try { localStorage.setItem(LS_KEY, JSON.stringify(state)); } catch (e) {} }

/* ---------- derived helpers ---------- */
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function isUnlocked(id) {
  if (id === "concepts-7") return true;
  if (state.unlocked[id]) return true;
  return schedule[id] && schedule[id].learnAt <= now();
}
function hasFullLesson(id) { return !!DATA.lessons[id]; }
function lessonFor(id) { return DATA.lessons[id] || state.generated[id] || null; }
function statusOf(id) {
  if (state.status[id]) return state.status[id];
  if (!isUnlocked(id)) return "locked";
  if (hasFullLesson(id) || state.generated[id]) return "ready";
  return "planned";
}
const STATUS_LABEL = { locked:"Locked", planned:"Planned", ready:"Lesson ready", learning:"Learning",
  learned:"Learned", "video-created":"Video created", approved:"Approved", published:"Published" };
function stageOf(t) {
  const a = topicArea[t.id], f = t.n / a.topics.length;
  return f <= .25 ? "Foundations" : f <= .55 ? "Core" : f <= .8 ? "Advanced" : "Mastery";
}
function counts() {
  let unlocked=0, learned=0, videos=0, ready=0, generated=0, notes=0, bookmarks=0;
  Object.keys(topicById).forEach(id => {
    if (isUnlocked(id)) unlocked++;
    const s = statusOf(id);
    if (s === "learned") learned++; // pipeline stage count: video-created counted separately
    if (s === "video-created" || s === "approved" || s === "published") videos++;
    if (hasFullLesson(id)) ready++;
    if (state.generated[id]) generated++;
    if ((state.notes[id]||"").trim()) notes++;
    if (state.bookmarks[id]) bookmarks++;
  });
  return { unlocked, locked: TOTAL-unlocked, learned, videos, ready, generated, notes, bookmarks };
}
function nextLessonId() {
  const t = now();
  for (const id of sequence) {
    const s = statusOf(id);
    if (s === "learned" || s === "video-created" || s === "approved" || s === "published") continue;
    if (schedule[id].videoAt >= addDays(t,-1) || isUnlocked(id)) return id;
  }
  return sequence[sequence.length-1];
}
function upcoming(n) {
  const t = now(), out = [];
  for (const id of sequence) { if (schedule[id].videoAt >= addDays(t,-1)) { out.push(id); if (out.length >= n) break; } }
  return out;
}
const lockSvg = open => `<svg class="lock-ic ${open?"open":""}" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2"><rect x="5" y="11" width="14" height="9" rx="2"/>${open?'<path d="M8 11V8a4 4 0 0 1 7.8-1.3"/>':'<path d="M8 11V8a4 4 0 0 1 8 0v3"/>'}</svg>`;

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
    videoVisual: `On a black background, the title “${title}” appears over a dark-glass ${games ? "scene" : "table of orders 101, 102 and 103"}. One element glows in the ${a.short} colour as the code is typed in VS Code, then the animation shows exactly that element changing while everything else stays calm and still.`,
    diagram: { title: clean, caption: `See ${clean.toLowerCase()} as one clear move: input, the idea, output, check.`,
      kind: "flow", nodes: [games ? "Small scene" : "Orders 101–103", clean, games ? "Player sees it" : "Result you can check", "Edge case"] }
  };
}
function ensureLesson(id) {
  if (!DATA.lessons[id] && !state.generated[id]) { state.generated[id] = starterLesson(id); save(); }
  return lessonFor(id);
}

/* ---------- UI state ---------- */
const ui = { tab:"roadmap", areaFilter:"all", expanded:"sql", reader:null, query:"",
             revisitFilter:"all", revisitQuery:"", showAreas:false };
const TABS = [["roadmap","Roadmap"],["learn","Learn"],["schedule","Schedule"],["lessons","Lessons"],["revisit","Revisit"]];
const $ = s => document.querySelector(s);

function renderHeader() {
  const c = counts();
  $("#progressMini").innerHTML =
    `<strong>${c.learned}</strong> learned · <strong>${c.unlocked}</strong>/${TOTAL} unlocked · ${c.locked} locked` +
    `<div class="progress-bar" role="progressbar" aria-valuenow="${c.learned}" aria-valuemin="0" aria-valuemax="${TOTAL}" aria-label="Lessons learned"><i style="width:${(c.learned/TOTAL*100).toFixed(1)}%"></i></div>`;
  $("#tabs").innerHTML = TABS.map(([id,label]) =>
    `<button class="tab" role="tab" id="tab-${id}" aria-selected="${ui.tab===id}" data-tab="${id}">${label}</button>`).join("");
  document.querySelectorAll("[data-tab]").forEach(b => b.addEventListener("click", () => go(b.dataset.tab)));
  const dark = document.documentElement.dataset.theme === "dark";
  $("#themeToggle").textContent = dark ? "☀ Warm paper" : "☾ Dark glass";
  $("#themeToggle").setAttribute("aria-label", dark ? "Switch to warm-paper light theme" : "Switch to black dark-glass theme");
  if (params.get("asOf")) {
    const n = $("#previewNotice"); n.hidden = false;
    n.textContent = "Previewing the dashboard as of " + fmtDay(dstr(now())) + " (asOf parameter). Remove it from the URL for today's view.";
  }
}
function go(tab) {
  ui.tab = tab;
  TABS.forEach(([id]) => { $("#view-"+id).hidden = id !== tab; });
  renderHeader(); render();
  window.scrollTo({ top:0 });
}
function tagBlock(area) { return `<div class="tag-block" style="--c:${area.color};background:${area.color}" aria-hidden="true"><span>${esc(area.short)}</span></div>`; }
function statusPill(id) {
  const s = statusOf(id);
  return `<span class="pill ${["learned","video-created","approved","published"].includes(s)?"good":""}">${STATUS_LABEL[s]}</span>`;
}
function datesLine(id) {
  const sc = schedule[id];
  if (sc.special) return `Video created ${fmtShort(sc.video)} · no schedule slot`;
  return `Learn ${fmtShort(sc.learn)} 20:00 · Video ${fmtShort(sc.video)} 19:00`;
}

/* ---------- Roadmap ---------- */
function blockRange(b) {
  const ids = sequence.filter(id => b.areas.includes(topicArea[id].id));
  return ids.length ? { start: schedule[ids[0]].video, end: schedule[ids[ids.length-1]].video, slots: ids.length } : null;
}
function renderRoadmap() {
  const c = counts(), nid = nextLessonId(), nt = topicById[nid], na = topicArea[nid];
  const blockCards = DATA.blocks.map(b => {
    const r = blockRange(b), areas = b.areas.map(id => areaById[id]);
    const total = areas.reduce((s,a)=>s+a.topics.length,0);
    const learned = areas.reduce((s,a)=>s+a.topics.filter(t=>["learned","video-created","approved","published"].includes(statusOf(t.id))).length,0);
    const chips = areas.flatMap(a => a.topics.slice(0,3).map(t=>t.title)).slice(0,6);
    return `<article class="card block-card" style="--c1:${areas[0].color};--c2:${areas[areas.length-1].color}">
      <div class="block-meta"><span class="pill">Block ${b.n}</span><span class="pill">${esc(b.priority)}</span>
      <span class="pill">${total} lessons</span><span class="pill ${learned?"good":""}">${learned}/${total} learned</span></div>
      <h3>${esc(b.title)}</h3>
      <p class="muted small">Starts ${fmtShort(r.start)} · ends ${fmtShort(r.end)}${b.n===2?" · next block after SQL + Python":""}</p>
      <p>${esc(b.goal)}</p>
      <div>${chips.map(ch=>`<span class="chip">${esc(ch)}</span>`).join("")}<span class="chip">+ ${total-chips.length} more</span></div>
      <p class="exit small"><strong>Exit check:</strong> ${esc(b.exit)}</p>
      <div><button class="btn small" data-open-area="${areas[0].id}">Open ${esc(areas[0].short)} lessons</button></div>
    </article>`;
  }).join("");
  $("#view-roadmap").innerHTML = `
  <div class="card hero">
    <p class="eyebrow">Two subjects at a time · visual first · from zero, calmly</p>
    <h2>Your path to senior data engineer</h2>
    <p class="lede">396 lessons across 21 areas, in 11 blocks. Interview-related learning comes first — SQL and Python, then concepts and PySpark — and only two subjects run at once, so nothing feels random. Learn at 20:00 the evening before each Mon/Wed/Fri video at 19:00. Games come after the data core, as joy and build-once income.</p>
    <div class="now-next">
      <div class="card"><p class="eyebrow">Now</p><h3 class="serif" style="font-size:1.4rem;margin:6px 0">Block 1 · SQL + Python</h3>
        <p class="muted small">44 lessons · 14 Dec 2026 – 2 Apr 2027 · ${c.learned} learned, ${c.unlocked} unlocked of ${TOTAL}</p></div>
      <div class="card"><p class="eyebrow">Next</p><h3 class="serif" style="font-size:1.4rem;margin:6px 0">Block 2 · Concepts + PySpark</h3>
        <p class="muted small">64 lessons · starts 5 Apr 2027, when SQL + Python finish</p></div>
      <div class="card"><p class="eyebrow">Next lesson</p><h3 class="serif" style="font-size:1.4rem;margin:6px 0">${esc(nt.title)}</h3>
        <p class="muted small">${esc(na.name)} · Episode ${nt.n} · ${datesLine(nid)}</p>
        <p style="margin-top:10px"><button class="btn primary small" data-open-lesson="${nid}">Open lesson</button></p></div>
    </div>
  </div>

  <div class="section-head"><h2>The industry picture</h2>
    <p>Every tool in this roadmap sits somewhere on one pipeline. Learn the picture once, and each new tool is just a better box on the same line.</p></div>
  <div class="card">
    <div class="flow" role="img" aria-label="Pipeline flow: Sources to Ingest to Store to Transform to Serve">
      ${[["Sources","APIs, databases, files, events"],["Ingest","Batch loads, CDC, Kafka streams"],["Store","Lakehouse tables: Delta, Iceberg"],["Transform","SQL, PySpark, dbt models"],["Serve","Dashboards, features, AI retrieval"]]
        .map(([h,p],i)=>`${i?'<span class="arrow" aria-hidden="true">→</span>':""}<div class="node"><b>${h}</b><span class="muted small">${p}</span></div>`).join("")}
    </div>
    <div class="trust"><strong>The trust layer runs underneath all of it:</strong> data quality checks, contracts, lineage, governance and cost control. That is the senior differentiator — anyone can move data; senior engineers make it trustworthy.</div>
  </div>

  <div class="section-head"><h2>11 blocks, two subjects at a time</h2>
    <p>Finish both subjects in a block before the next pair starts. Within the week they alternate, so each subject gets two videos one week and one the next.</p></div>
  <div class="blocks">${blockCards}</div>

  <div class="section-head"><h2>Latest industry modules</h2>
    <p>The newest layer of the field, woven into the later blocks so it lands on solid foundations.</p></div>
  <div class="card"><div>
    ${[["databricks","Delta & Iceberg lakehouse"],["dbt","dbt contracts & semantic layer"],["kafka","Kafka exactly-once & CDC"],["production","Quality, lineage & observability"],["snowflake","Snowflake cost control"],["ai-data","Embeddings, RAG & MCP for data"],["azure","Azure / Fabric awareness"]]
      .map(([id,label])=>`<button class="chip" data-open-area="${id}" style="cursor:pointer">${esc(label)}</button>`).join("")}
  </div><p class="muted small">Planned later, after the 396: ${DATA.laterAreas.map(l=>esc(l.name)).join(" · ")}.</p></div>

  <div class="section-head"><h2>Weekly rhythm</h2></div>
  <div class="rhythm">
    ${[["Monday","Video 19:00","Learn Sunday 20:00 — the week starts with a win already banked."],
       ["Wednesday","Video 19:00","Learn Tuesday 20:00 — subjects alternate, so both stay warm."],
       ["Friday","Video 19:00","Learn Thursday 20:00 — weekend stays free for rest and family."],
       ["Holiday pause","25 Dec 2026 – 1 Jan 2027","No learn or video slots. The schedule resumes Mon 4 Jan 2027."]]
      .map(([d,h,p])=>`<div class="card"><p class="day">${d}</p><p><strong>${h}</strong></p><p class="muted small">${p}</p></div>`).join("")}
  </div>

  <div class="section-head"><h2>How I will teach you</h2>
    <p>Visual first, text second. Every lesson opens with a diagram, explains the concept in one crisp paragraph with an easy example, shows the code, and ends with an exercise and teach-back questions. The same three orders follow you through the whole data core:</p></div>
  <div class="card"><div class="orders">
    <div class="order"><b>Order 101</b><p class="muted small">amount 1200 · completed<br>The clean, happy row.</p></div>
    <div class="order dim"><b>Order 102</b><p class="muted small">amount missing · pending<br>The row that tests every rule.</p></div>
    <div class="order"><b>Order 103</b><p class="muted small">amount 45 · completed<br>Small, ordinary, easy to check by hand.</p></div>
  </div>
  <p style="margin-top:16px">Locked lessons unlock automatically at their learn time. Tap a lock early and it unlocks permanently in this browser, generating a starter lesson you can learn from straight away — full lessons written with Jarvis replace starters when they sync. Nothing is published without your approval.</p></div>`;
  bindCommon($("#view-roadmap"));
}

/* ---------- Learn ---------- */
function renderLearn() {
  const c = counts(), nid = nextLessonId(), nt = topicById[nid], na = topicArea[nid];
  const lesson = lessonFor(nid);
  $("#view-learn").innerHTML = `
  <div class="card hero" style="position:relative;overflow:hidden">
    ${tagBlock(na)}
    <p class="eyebrow">Next lesson · ${esc(na.name)} · Episode ${nt.n} · ${stageOf(nt)}</p>
    <h2 style="max-width:20ch">${esc(nt.title)}</h2>
    <p class="lede">${lesson && isUnlocked(nid) ? esc(lesson.idea) : "Learn it the evening before the video — visual first, one crisp idea, tiny exercise."}</p>
    <p class="muted" style="margin-top:10px">${datesLine(nid)} · ${statusPill(nid)}</p>
    <p style="margin-top:18px;display:flex;gap:10px;flex-wrap:wrap">
      <button class="btn primary" ${isUnlocked(nid)?`data-open-lesson="${nid}"`:`data-unlock="${nid}"`}>${isUnlocked(nid) ? "Open lesson" : "🔓 Unlock & open"}</button>
      <button class="btn" data-goto="schedule">See schedule</button>
      <button class="btn" data-goto="lessons">Browse all lessons</button></p>
  </div>
  <div class="section-head"><h2>Progress</h2></div>
  <div class="counters">
    ${[[c.learned,"learned"],[c.videos,"video created"],[c.ready,"full lessons ready"],[c.unlocked+" / "+TOTAL,"unlocked"],[c.locked,"still locked"],[c.generated,"starter lessons generated"]]
      .map(([n,l])=>`<div class="card counter"><div class="num">${n}</div><p class="muted">${l} <span class="small">of ${TOTAL}</span></p></div>`).join("")}
  </div>
  <div class="section-head"><h2>Lesson archive</h2>
    <p>${c.ready} full lessons are written and stored in this site. ${c.generated} starter lesson${c.generated===1?"":"s"} generated locally in this browser. ${c.notes} lesson${c.notes===1?"":"s"} with your notes, ${c.bookmarks} bookmarked. Nothing you write here leaves this browser — export a backup from Revisit.</p></div>
  <div class="section-head"><h2>Coming up</h2></div>
  <div class="row-list">${upcoming(5).map(id => rowItem(id)).join("")}</div>
  <div class="section-head"><h2>How a lesson travels</h2>
    <p>The same status everywhere — this dashboard, your study lists and the channel plan.</p>
    <div class="status-flow">${["Planned","Lesson ready","Learned","Video created","Approved","Published"]
      .map((s,i)=>`${i?'<span class="arrow" aria-hidden="true">→</span>':""}<span class="pill">${s}</span>`).join("")}</div>
    <p class="muted small" style="margin-top:10px">Learn the evening before, create the video the next day, publish only after you approve the exact video. On this static site, status is tracked locally in your browser.</p></div>`;
  bindCommon($("#view-learn"));
}
function rowItem(id) {
  const t = topicById[id], a = topicArea[id], sc = schedule[id];
  return `<div class="row-item" style="border-left:6px solid ${a.color}">
    <div class="grow"><strong class="serif" style="font-size:1.08rem">${esc(t.title)}</strong>
      <p class="muted small">${esc(a.short)} · Episode ${t.n} · ${stageOf(t)}</p>
      <p class="small">Learn ${sc.learn?fmtDay(sc.learn)+" 20:00":"—"} &nbsp;·&nbsp; Create video ${fmtDay(sc.video)} 19:00</p></div>
    ${statusPill(id)}
    <button class="btn small" ${isUnlocked(id)?`data-open-lesson="${id}"`:`data-unlock="${id}"`}>${isUnlocked(id)?"Open":"🔓 Unlock"}</button>
  </div>`;
}

/* ---------- Schedule ---------- */
function renderSchedule() {
  const ids = upcoming(12);
  const spansPause = ids.some(id => schedule[id].video <= "2026-12-23") && ids.some(id => schedule[id].video >= "2027-01-04");
  const rows = [];
  ids.forEach(id => {
    if (spansPause && schedule[id].video === "2027-01-04")
      rows.push(`<div class="row-item" style="border-style:dashed"><div class="grow"><strong class="serif">Holiday pause</strong>
        <p class="muted small">25 Dec 2026 – 1 Jan 2027 · no learn or video slots · resumes Mon 4 Jan 2027</p></div><span class="pill">Pause</span></div>`);
    rows.push(rowItem(id));
  });
  $("#view-schedule").innerHTML = `
  <div class="section-head" style="margin-top:0"><h2>Next 12 videos</h2>
    <p>Three videos a week — Monday, Wednesday, Friday at 19:00 — alternating the two current subjects. Learn each lesson at 20:00 the evening before. Holiday pause 25 Dec 2026 – 1 Jan 2027.</p></div>
  <div class="row-list">${rows.join("") || '<div class="card empty">No upcoming videos in the schedule.</div>'}</div>
  <p class="muted small" style="margin-top:16px">Block 1 (SQL + Python, 44 lessons) runs 14 Dec 2026 – 2 Apr 2027. Block 2 (Concepts + PySpark) starts 5 Apr 2027. ETL in Python (Concepts Ep 7) was created on 12 Dec 2026 and takes no schedule slot.</p>`;
  bindCommon($("#view-schedule"));
}

/* ---------- Lessons (two-pane) ---------- */
function areaStats(a) {
  const learned = a.topics.filter(t=>["learned","video-created","approved","published"].includes(statusOf(t.id))).length;
  const locked = a.topics.filter(t=>!isUnlocked(t.id)).length;
  return { learned, locked, total:a.topics.length };
}
function topicCaption(t) {
  const sc = schedule[t.id];
  if (!isUnlocked(t.id))
    return `Locked · learn ${fmtShort(sc.learn)} · tap the lock to generate`;
  return `${STATUS_LABEL[statusOf(t.id)]} · video ${fmtShort(sc.video)}`;
}
function renderLessons() {
  const q = ui.query.trim().toLowerCase();
  const match = t => !q || t.title.toLowerCase().includes(q) || topicArea[t.id].name.toLowerCase().includes(q) ||
    (lessonFor(t.id) && JSON.stringify(lessonFor(t.id)).toLowerCase().includes(q));
  const leftAreas = DATA.areas.map(a => {
    const st = areaStats(a), expanded = ui.expanded === a.id;
    const topics = expanded ? `<ul class="topic-list">${a.topics.filter(match).map(t => `
      <li><button class="topic-row ${ui.reader===t.id?"current":""}" style="--c:${a.color}" data-topic="${t.id}"
        aria-label="${esc(t.title)} — ${isUnlocked(t.id)?"unlocked":"locked"}">
        <span class="num">${t.n}</span>${lockSvg(isUnlocked(t.id))}
        <span class="grow"><span class="t">${esc(t.title)}</span><span class="cap">${esc(topicCaption(t))}</span></span>
      </button></li>`).join("")}</ul>` : "";
    return `<div>
      <button class="area-btn ${ui.areaFilter===a.id?"selected":""}" data-area="${a.id}" aria-expanded="${expanded}">
        <span class="swatch" style="background:${a.color}"></span>
        <span class="grow"><span class="name">${esc(a.short)}</span>
        <span class="meta">Block ${a.block} · ${st.learned}/${st.total} learned · ${st.locked} locked</span></span>
        <span class="chev" aria-hidden="true">›</span>
      </button>${topics}</div>`;
  }).join("");

  let right;
  if (ui.reader) right = renderReader(ui.reader);
  else {
    let topics = DATA.areas.flatMap(a=>a.topics);
    if (ui.areaFilter !== "all") topics = areaById[ui.areaFilter].topics;
    topics = topics.filter(match);
    // schedule order for All, teaching order within an area
    if (ui.areaFilter === "all" && !q) topics = [...topics].sort((x,y)=>schedule[x.id].seq-schedule[y.id].seq);
    const cards = topics.map(t => lessonCard(t)).join("");
    const later = (ui.areaFilter==="all" && !q) ? `
      <div class="section-head"><h2>Later areas</h2><p>Planned after the 396 — not counted in the total.</p></div>
      <div class="cards">${DATA.laterAreas.map(l=>`<article class="card lesson-card later-card">
        <div class="tag-block" style="background:#78716c"><span>Later</span></div>
        <p class="meta"><span class="pill">Planned</span></p><h3>${esc(l.name)}</h3>
        <p class="idea">${esc(l.note)}</p><div class="foot">${lockSvg(false)}<span class="muted small">Locked — joins the roadmap after Blender</span></div>
      </article>`).join("")}</div>` : "";
    right = `<div class="cards">${cards || '<div class="card empty">No lessons match your search.</div>'}</div>${later}`;
  }

  $("#view-lessons").innerHTML = `
  <div class="lessons-head">
    <p class="eyebrow">396 lessons · 21 areas · 11 blocks</p>
    <h2>Areas on the left, lessons on the right</h2>
    <p class="muted" style="margin-top:6px">Expand an area to see its sub-topics in teaching order. Future lessons show a lock — tap it to unlock early and generate a starter lesson, or wait and it unlocks itself at learn time.</p>
  </div>
  <button class="btn mobile-areas-btn" id="areasToggle" aria-expanded="${ui.showAreas}">${ui.showAreas?"Hide areas":"Show areas & topics"}</button>
  <div class="lessons-layout">
    <aside class="areas-pane ${ui.showAreas?"show":""}" aria-label="Areas and topics">
      <button class="area-btn ${ui.areaFilter==="all"?"selected":""}" data-area="all" aria-expanded="${ui.areaFilter==="all"}">
        <span class="swatch" style="background:linear-gradient(135deg,#2563eb,#eab308)"></span>
        <span class="grow"><span class="name">All lessons</span><span class="meta">${TOTAL} lessons · ${counts().locked} locked</span></span>
      </button>
      ${leftAreas}
    </aside>
    <div style="min-width:0">${right}</div>
  </div>`;
  bindCommon($("#view-lessons"));
  const at = $("#areasToggle");
  if (at) at.addEventListener("click", () => { ui.showAreas = !ui.showAreas; renderLessons(); });
  document.querySelectorAll("[data-area]").forEach(b => b.addEventListener("click", () => {
    const id = b.dataset.area;
    ui.reader = null;
    if (id === "all") { ui.areaFilter = "all"; }
    else { const was = ui.expanded === id && ui.areaFilter === id; ui.areaFilter = id; ui.expanded = was ? null : id; }
    renderLessons();
  }));
  document.querySelectorAll("[data-topic]").forEach(b => b.addEventListener("click", () => openTopic(b.dataset.topic)));
}
function lessonCard(t) {
  const a = topicArea[t.id], sc = schedule[t.id], unlocked = isUnlocked(t.id), lesson = lessonFor(t.id);
  const idea = unlocked && lesson ? `<p class="idea">${esc(lesson.idea)}</p>`
    : !unlocked && hasFullLesson(t.id) ? `<p class="idea">Full lesson written and ready — it unlocks at learn time, or tap the lock to open it now.</p>`
    : !unlocked ? `<p class="idea">Catalogue entry — the full lesson is written closer to its date. Tap the lock to generate a starter now.</p>`
    : `<p class="idea">Unlocked — open it to generate your starter lesson.</p>`;
  return `<article class="card lesson-card">
    ${tagBlock(a)}
    <p class="meta"><span>${sc.special ? "Video created "+fmtShort(sc.video) : "Video "+fmtShort(sc.video)}</span>
      <span>· Episode ${t.n}</span><span>· ${stageOf(t)}</span>${statusPill(t.id)}</p>
    <h3>${esc(t.title)}</h3>
    ${idea}
    <p class="muted small">${datesLine(t.id)}</p>
    <div class="foot">
      ${unlocked
        ? `<button class="btn primary small" data-open-lesson="${t.id}">Open lesson</button>`
        : `<button class="btn small" data-unlock="${t.id}" aria-label="Unlock ${esc(t.title)} early">${lockSvg(false)} Unlock & generate</button>`}
      ${state.bookmarks[t.id] ? '<span class="pill">★ Bookmarked</span>' : ""}
      ${lesson && lesson.starter ? '<span class="pill">Starter lesson</span>' : hasFullLesson(t.id) ? '<span class="pill good">Full lesson</span>' : ""}
    </div>
  </article>`;
}
function openTopic(id) {
  if (!isUnlocked(id)) { ui.reader = id; ui.showAreas = false; renderLessons(); window.scrollTo({top:0}); return; }
  openLesson(id);
}
function unlockTopic(id) {
  state.unlocked[id] = dstr(now());
  ensureLesson(id);
  save(); renderHeader();
  openLesson(id);
}
function openLesson(id) {
  if (!isUnlocked(id)) { ui.tab="lessons"; ui.reader=id; ui.expanded=topicArea[id].id;
    TABS.forEach(([tid])=>{ $("#view-"+tid).hidden = tid!=="lessons"; });
    renderHeader(); renderLessons(); window.scrollTo({top:0}); return; }
  ensureLesson(id);
  const h = state.history[id] || { first:dstr(now()), last:dstr(now()), count:0 };
  h.count++; h.last = dstr(now()); state.history[id] = h; state.lastOpened = id;
  if (!state.status[id] && id !== "concepts-7") state.status[id] = "learning";
  save();
  ui.tab = "lessons"; ui.reader = id; ui.expanded = topicArea[id].id; ui.showAreas = false;
  TABS.forEach(([tid]) => { $("#view-"+tid).hidden = tid !== "lessons"; });
  renderHeader(); renderLessons(); window.scrollTo({top:0});
}

/* ---------- Reader ---------- */
function renderReader(id) {
  const t = topicById[id], a = topicArea[id], sc = schedule[id];
  if (!isUnlocked(id)) {
    return `<article class="card reader locked-hero">${tagBlock(a)}<div class="reader-inner">
      <button class="btn small" data-back>← Back to lessons</button>
      <p style="margin:22px 0 8px">${lockSvg(false).replace('class="lock-ic','class="big-lock')}</p>
      <p class="eyebrow">${esc(a.name)} · Episode ${t.n} · ${stageOf(t)}</p>
      <h2>${esc(t.title)}</h2>
      <p class="muted" style="margin:12px 0">${datesLine(id)}</p>
      <p class="body">${hasFullLesson(id)
        ? "The full lesson for this topic is already written. It unlocks automatically at learn time — or unlock it now and it stays unlocked in this browser."
        : "This lesson unlocks automatically at learn time. Unlock it early and a starter lesson is generated for you locally, in the same visual-first structure, ready to learn from now."}</p>
      <p style="margin-top:20px"><button class="btn primary" data-unlock="${id}">🔓 Unlock now${hasFullLesson(id)?"":" & generate starter lesson"}</button></p>
    </div></article>`;
  }
  const lesson = ensureLesson(id);
  const tb = state.teachBack[id] || [];
  const hist = state.history[id];
  const pipeline = ["Planned","Lesson ready","Learned","Video created","Approved","Published"];
  const cur = { planned:0, ready:1, learning:1, learned:2, "video-created":3, approved:4, published:5 }[statusOf(id)] ?? 0;
  const prev = a.topics[t.n-2], next = a.topics[t.n];
  const nodes = (lesson.diagram && lesson.diagram.nodes) || [];
  return `<article class="card reader">${tagBlock(a)}<div class="reader-inner">
    <button class="btn small" data-back>← Back to lessons</button>
    <p class="eyebrow" style="margin-top:18px">${esc(a.name)} · Episode ${t.n} · ${stageOf(t)} · Block ${a.block}</p>
    <h2>${esc(t.title)}</h2>
    <p class="muted" style="margin-top:8px">${datesLine(id)} ${statusPill(id)}
      ${lesson.starter ? '<span class="pill">Starter lesson</span>' : '<span class="pill good">Full lesson</span>'}</p>
    <div class="pipeline" aria-label="Lesson status pipeline">
      ${pipeline.map((s,i)=>`<span class="step ${i<=cur?"on":""}">${s}</span>${i<pipeline.length-1?'<span aria-hidden="true">→</span>':""}`).join("")}
    </div>
    <p class="small muted">Archive: ${lesson.starter ? "starter generated "+esc(lesson.generatedAt||"")+" in this browser" : "full lesson v1, synced to this site"}
      ${hist ? ` · opened ${hist.count}× · last ${fmtShort(hist.last)}` : ""}
      · <button class="btn small" data-bookmark="${id}" aria-pressed="${!!state.bookmarks[id]}">${state.bookmarks[id]?"★ Bookmarked":"☆ Bookmark"}</button></p>
    ${lesson.starter ? `<div class="starter-banner"><strong>Starter lesson.</strong> Generated locally in your browser so you can learn now. Jarvis can deepen it into a full lesson and sync it here later — your notes, teach-back ticks and status stay put either way.</div>` : ""}
    <p class="idea">${esc(lesson.idea)}</p>

    <div class="diagram" style="--c:${a.color}">
      <h3 style="margin:0">${esc(lesson.diagram ? lesson.diagram.title : "See it first")}</h3>
      <div class="nodes">${nodes.map((n,i)=>`${i?'<span class="arrow" aria-hidden="true">→</span>':""}<div class="node">${esc(n)}</div>`).join("")}</div>
      ${lesson.diagram && lesson.diagram.caption ? `<p class="muted small" style="margin-top:12px">${esc(lesson.diagram.caption)}</p>` : ""}
      <div class="notice-chips">${(lesson.notice||[]).map(n=>`<span class="chip">👁 ${esc(n)}</span>`).join("")}</div>
    </div>

    <h3>Picture it</h3><p class="body">${esc(lesson.picture)}</p>
    <h3>The concept</h3><p class="body">${esc(lesson.explanation)}</p>
    <h3>Easy example</h3><p class="body">${esc(lesson.example)}</p>

    <h3>Code</h3>
    <div class="codebox">
      <div class="code-head"><span class="dots" aria-hidden="true"><i style="background:#f87171"></i><i style="background:#fbbf24"></i><i style="background:#4ade80"></i></span>
      <span>${esc(lesson.codeTitle || "lesson")}</span>
      <button type="button" data-copy aria-label="Copy code">Copy</button></div>
      <pre><code>${esc(lesson.code)}</code></pre>
    </div>

    <h3>Try it</h3><p class="body">${esc(lesson.exercise)}</p>

    <h3>Interview angle</h3>
    <details class="qa"><summary>${esc(lesson.interviewQ)}</summary><p>${esc(lesson.interviewA)}</p></details>

    <h3>Teach it back</h3>
    <ul class="teach-list">${(lesson.teachBack||[]).map((q,i)=>`
      <li><label><input type="checkbox" data-teach="${i}" ${tb[i]?"checked":""}>
      <span>${esc(q)}</span></label></li>`).join("")}</ul>

    <h3>Video visual plan</h3><p class="body">${esc(lesson.videoVisual)}</p>

    <h3>Your notes</h3>
    <label class="sr-only" for="notes-${id}">Notes for ${esc(t.title)}</label>
    <textarea class="notes" id="notes-${id}" data-notes placeholder="Write it in your own words — autosaves in this browser…">${esc(state.notes[id]||"")}</textarea>
    <p class="muted small" data-notes-status>${(state.notes[id]||"").trim() ? "Saved in this browser." : "Notes autosave as you type."}</p>

    <h3>Versions</h3>
    <p class="body small muted">${lesson.starter
      ? `Starter v1 generated ${esc(lesson.generatedAt||"")} locally. When Jarvis writes the full lesson it syncs here as v2; this starter stays in your export backup.`
      : "Full lesson v1. Future deepened versions sync here from Jarvis; your local notes and progress are never overwritten."}</p>

    <div class="reader-actions" role="group" aria-label="Mark lesson status">
      ${[["learning","Learning"],["learned","✓ Learned"],["video-created","🎬 Video created"]]
        .map(([s,l])=>`<button class="btn small ${statusOf(id)===s?"primary":""}" data-status="${s}" aria-pressed="${statusOf(id)===s}">${l}</button>`).join("")}
    </div>
    <nav class="prev-next" aria-label="Previous and next lesson in this area">
      <span>${prev?`<button class="btn small" data-open-lesson="${prev.id}">← Ep ${prev.n}: ${esc(prev.title)}</button>`:""}</span>
      <span>${next?`<button class="btn small" data-open-lesson="${next.id}">Ep ${next.n}: ${esc(next.title)} →</button>`:""}</span>
    </nav>
  </div></article>`;
}
function bindReader() {
  const id = ui.reader; if (!id) return;
  document.querySelectorAll("[data-back]").forEach(b=>b.addEventListener("click",()=>{ ui.reader=null; renderLessons(); }));
  document.querySelectorAll("[data-bookmark]").forEach(b=>b.addEventListener("click",()=>{
    state.bookmarks[id] = !state.bookmarks[id]; if (!state.bookmarks[id]) delete state.bookmarks[id];
    save(); renderHeader(); renderLessons();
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
  const notes = document.querySelector("[data-notes]");
  if (notes) notes.addEventListener("input", ()=>{
    state.notes[id] = notes.value; save();
    const st = document.querySelector("[data-notes-status]");
    if (st) st.textContent = "Saved in this browser just now.";
  });
  document.querySelectorAll("[data-status]").forEach(b=>b.addEventListener("click",()=>{
    state.status[id] = b.dataset.status; save(); renderHeader(); renderLessons();
  }));
}

/* ---------- Revisit ---------- */
function renderRevisit() {
  const c = counts(), q = ui.revisitQuery.trim().toLowerCase();
  const filters = [["all","All saved"],["bookmarked","★ Bookmarks"],["notes","With notes"],["generated","Starter lessons"],["history","Recently opened"],["ready","Full lessons ready"]];
  let ids = Object.keys(topicById).filter(id => {
    if (ui.revisitFilter==="bookmarked" && !state.bookmarks[id]) return false;
    if (ui.revisitFilter==="notes" && !(state.notes[id]||"").trim()) return false;
    if (ui.revisitFilter==="generated" && !state.generated[id]) return false;
    if (ui.revisitFilter==="history" && !state.history[id]) return false;
    if (ui.revisitFilter==="ready" && !hasFullLesson(id)) return false;
    if (ui.revisitFilter==="all" && !(state.bookmarks[id]||(state.notes[id]||"").trim()||state.generated[id]||state.history[id])) return false;
    if (!q) return true;
    const hay = (topicById[id].title+" "+topicArea[id].name+" "+(state.notes[id]||"")+" "+
      (lessonFor(id)?JSON.stringify(lessonFor(id)):"")).toLowerCase();
    return hay.includes(q);
  });
  ids.sort((x,y)=>((state.history[y]||{}).last||"").localeCompare((state.history[x]||{}).last||"") || schedule[x].seq-schedule[y].seq);
  $("#view-revisit").innerHTML = `
  <div class="section-head" style="margin-top:0"><h2>Revisit</h2>
    <p>Your archive in this browser: ${c.ready} full lessons ready, ${c.generated} starter lessons generated, ${c.notes} with notes, ${c.bookmarks} bookmarked, ${Object.keys(state.history).length} opened. Search covers lesson text and your notes.</p></div>
  <label class="sr-only" for="revisitSearch">Search saved lessons and notes</label>
  <input class="text-input" id="revisitSearch" type="search" placeholder="Search lessons, notes, bookmarks…" value="${esc(ui.revisitQuery)}">
  <div class="filters" role="group" aria-label="Revisit filters">
    ${filters.map(([id,l])=>`<button class="filter-btn" data-rfilter="${id}" aria-pressed="${ui.revisitFilter===id}">${l}</button>`).join("")}
  </div>
  <div class="row-list">${ids.slice(0,80).map(id=>{
    const t=topicById[id], a=topicArea[id], h=state.history[id];
    return `<div class="row-item" style="border-left:6px solid ${a.color}">
      <div class="grow"><strong class="serif" style="font-size:1.08rem">${esc(t.title)}</strong>
      <p class="muted small">${esc(a.short)} · Episode ${t.n} · ${datesLine(id)}
        ${state.bookmarks[id]?" · ★":""}${(state.notes[id]||"").trim()?" · has notes":""}
        ${state.generated[id]?" · starter lesson":""}${h?` · opened ${h.count}×, last ${fmtShort(h.last)}`:""}</p>
      ${(state.notes[id]||"").trim()?`<p class="small" style="margin-top:6px">“${esc(state.notes[id].trim().slice(0,180))}${state.notes[id].trim().length>180?"…":""}”</p>`:""}</div>
      ${statusPill(id)}
      <button class="btn small" ${isUnlocked(id)?`data-open-lesson="${id}"`:`data-unlock="${id}"`}>${isUnlocked(id)?"Open":"🔓 Unlock"}</button></div>`;
  }).join("") || '<div class="card empty">Nothing here yet — open a lesson, add notes or bookmark it, and it will live here.</div>'}</div>
  ${ids.length>80?`<p class="muted small" style="margin-top:10px">Showing first 80 of ${ids.length} — refine your search.</p>`:""}
  <div class="section-head"><h2>Backup</h2>
    <p>Progress lives only in this browser. Export a JSON backup before switching devices or clearing site data; import it anywhere to restore.</p></div>
  <div class="card" style="display:flex;gap:10px;flex-wrap:wrap;align-items:center">
    <button class="btn primary" id="exportBtn">⬇ Export progress & notes (JSON)</button>
    <label class="btn" for="importFile" style="cursor:pointer">⬆ Import backup</label>
    <input class="sr-only" type="file" id="importFile" accept="application/json,.json">
    <button class="btn" id="resetBtn">Reset local progress</button>
    <span class="muted small" id="backupStatus" role="status"></span>
  </div>`;
  bindCommon($("#view-revisit"));
  const search = $("#revisitSearch");
  search.addEventListener("input", ()=>{ ui.revisitQuery = search.value;
    const pos = search.selectionStart; renderRevisit();
    const s2 = $("#revisitSearch"); s2.focus(); s2.setSelectionRange(pos,pos); });
  document.querySelectorAll("[data-rfilter]").forEach(b=>b.addEventListener("click",()=>{ ui.revisitFilter=b.dataset.rfilter; renderRevisit(); }));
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
      ["unlocked","status","notes","teachBack","bookmarks","generated","history"].forEach(k=>{ if(!state[k]) state[k]={}; });
      save(); renderHeader(); renderRevisit();
      $("#backupStatus").textContent = "Backup imported ✓";
    } catch(err) { $("#backupStatus").textContent = "That file could not be imported — please choose a dashboard backup JSON."; }
  });
  $("#resetBtn").addEventListener("click", ()=>{
    if (!confirm("Reset all local progress, notes, bookmarks and generated starter lessons in this browser?")) return;
    state = seedState(); save(); renderHeader(); renderRevisit();
  });
}

/* ---------- shared bindings / render / init ---------- */
function bindCommon(root) {
  root.querySelectorAll("[data-open-lesson]").forEach(b=>b.addEventListener("click",()=>openLesson(b.dataset.openLesson)));
  root.querySelectorAll("[data-unlock]").forEach(b=>b.addEventListener("click",()=>unlockTopic(b.dataset.unlock)));
  root.querySelectorAll("[data-open-area]").forEach(b=>b.addEventListener("click",()=>{
    ui.areaFilter = b.dataset.openArea; ui.expanded = b.dataset.openArea; ui.reader = null; ui.query=""; $("#globalSearch").value="";
    go("lessons");
  }));
  root.querySelectorAll("[data-goto]").forEach(b=>b.addEventListener("click",()=>go(b.dataset.goto)));
  if (ui.tab === "lessons" && ui.reader) bindReader();
}
function render() {
  ({ roadmap:renderRoadmap, learn:renderLearn, schedule:renderSchedule,
     lessons:renderLessons, revisit:renderRevisit })[ui.tab]();
}
/* theme */
(function initTheme(){
  const saved = localStorage.getItem(THEME_KEY);
  document.documentElement.dataset.theme = saved === "light" ? "light" : "dark";
  $("#themeToggle").addEventListener("click", ()=>{
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    localStorage.setItem(THEME_KEY, next); renderHeader();
  });
})();
/* global search -> Lessons */
$("#globalSearch").addEventListener("input", e=>{
  ui.query = e.target.value; ui.reader = null;
  if (ui.tab !== "lessons") { ui.tab = "lessons";
    TABS.forEach(([id])=>{ $("#view-"+id).hidden = id!=="lessons"; }); renderHeader(); }
  renderLessons();
});
save();
renderHeader();
render();
