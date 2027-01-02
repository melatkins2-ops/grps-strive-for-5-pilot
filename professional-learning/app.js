{
const C = window.S5;
const D = window.S5DATA || { asOf: "", schools: [] };
const KEY = "s5pl-v1";
const CASE_STEPS = ["Learn", "The case", "Diagnose", "Respond", "Zoom out", "Your list", "Check"];
const main = document.getElementById("main");
let lastRoute = null;

/* ---------- state ---------- */
function fresh() {
  return { role: null, name: "", school: "", f: { step: 0, a: {}, r: {}, done: false }, c: {}, plan: {}, planDone: false,
    kit: { ws: [], map: [], reviews: [], letter: {}, calc: {} } };
}
function load() {
  try { const raw = localStorage.getItem(KEY); if (raw) { const s = JSON.parse(raw); const d = fresh(); return Object.assign(d, s, { f: Object.assign(d.f, s.f || {}), kit: Object.assign(d.kit, s.kit || {}) }); } } catch (e) {}
  return fresh();
}
let st = load();
let saveTimer = null;
function save(quiet) {
  try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {}
  if (!quiet) { const el = document.getElementById("savedNote"); if (el) { el.textContent = "Saved on this device"; } }
}
function cs(id) { if (!st.c[id]) st.c[id] = { step: 0, a: {}, first: {}, open: [], done: false }; return st.c[id]; }
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[c]));
const today = () => { const d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };
const fmtDate = iso => { if (!iso) return ""; const [y, m, d] = iso.split("-").map(Number); return new Date(y, m - 1, d).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" }); };

function toast(msg) { const t = document.getElementById("toast"); t.textContent = msg; t.classList.add("on"); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove("on"), 2400); }
async function copyText(txt) {
  try { await navigator.clipboard.writeText(txt); toast("Copied"); return; } catch (e) {}
  try { const ta = document.createElement("textarea"); ta.value = txt; ta.style.position = "fixed"; ta.style.opacity = "0"; document.body.appendChild(ta); ta.select(); const ok = document.execCommand("copy"); ta.remove(); toast(ok ? "Copied" : "Select the text and copy it"); } catch (e) { toast("Select the text and copy it"); }
}
function doPrint() { try { window.print(); } catch (e) {} toast("If no print window opens, use your browser’s Print command"); }

/* ---------- progress ---------- */
function modules() {
  return [{ key: "f", label: "Foundation", hash: "foundation", done: st.f.done, started: st.f.step > 0 || Object.keys(st.f.a).length > 0, frac: st.f.done ? 1 : st.f.step / 5 }]
    .concat(C.cases.map(k => { const s = st.c[k.id]; return { key: k.id, label: k.person, hash: "case-" + k.id, done: !!(s && s.done), started: !!s, frac: s ? (s.done ? 1 : s.step / 7) : 0 }; }));
}
function nextStep() {
  const m = modules().find(x => !x.done);
  if (m) return m;
  if (!(st.t && st.t.done)) return { label: "Your attendance team", hash: "team", plan: true };
  if (!st.planDone) return { label: "Team Plan", hash: "plan", plan: true };
  return { label: "Completion record", hash: "record", rec: true };
}
function allDone() { return modules().every(m => m.done) && !!(st.t && st.t.done) && st.planDone; }
function record() {
  const r = C.causes.map(() => ({ right: 0, n: 0 }));
  C.cases.forEach(k => { const s = st.c[k.id]; if (s && s.first && s.first.diag !== undefined) { r[k.cause].n++; if (s.first.diag === k.cause) r[k.cause].right++; } });
  return r;
}


/* ---------- completion + pilot feedback form ---------- */
const FORM = { url: "https://docs.google.com/forms/d/e/1FAIpQLSf0rd06uG7Q3-SkJo0M-iQwYfArQpFdzZy-QYh9DLK2czdxkg/viewform", e: { name: "1796054507", school: "209765162", role: "579860405", modules: "1589311268", status: "2023882044", date: "98110607" } };
function formLink() {
  if (!FORM.url) return "";
  const done = modules().filter(m => m.done).map(m => m.label);
  if (st.t && st.t.done) done.push("Attendance team");
  if (st.planDone) done.push("Team plan");
  const vals = { name: st.name || "", school: st.school || "", role: st.role ? C.roles[st.role].short : "", modules: done.join(", ") || "None yet", status: allDone() ? "Completed" : "In progress", date: today() };
  const p = new URLSearchParams({ usp: "pp_url" });
  Object.keys(FORM.e).forEach(k => { if (FORM.e[k] && vals[k]) p.set("entry." + FORM.e[k], vals[k]); });
  return FORM.url + "?" + p.toString();
}
function formCard(done) {
  const u = formLink(); if (!u) return "";
  return `<div class="card stack noprint"><h2>${done ? "Send your completion" : "Pilot feedback"}</h2><p>${done ? "Send your completion to the District Attendance Team. Your name, school, role and modules are filled in for you. The feedback questions are optional, but they shape what this becomes." : "We’re piloting this learning. Tell us what’s working and what isn’t, even if you haven’t finished. Your progress so far is filled in for you."}</p><p class="muted" style="font-size:14px">Opens a Google Form. Don’t include scholar names or details.</p><div class="row"><a class="btn" href="${esc(u)}" target="_blank" rel="noopener">${done ? "Send my completion" : "Give feedback"}</a></div></div>`;
}

/* ---------- shared pieces ---------- */
function choiceList(scope, key, opts, right, picked, cls) {
  const done = picked !== undefined && picked !== null;
  return `<div class="choices ${cls || ""}" role="group">` + opts.map((t, i) => {
    let c = "choice"; if (done && i === right) c += " right"; else if (picked === i) c += " picked";
    return `<button class="${c}" data-act="ans" data-scope="${scope}" data-key="${key}" data-i="${i}" aria-pressed="${picked === i}">${esc(t)}</button>`;
  }).join("") + `</div>`;
}
function feedback(picked, right, yes, no) {
  if (picked === undefined || picked === null) return "";
  return `<p class="fb ${picked === right ? "ok" : "no"}" role="status"><strong>${picked === right ? "Yes." : "Not quite."}</strong> ${esc(picked === right ? yes.replace(/^(Yes|Right)\.\s*/, "") : no)}</p>`;
}
function quizBlock(scope, key, q, store) {
  const p = store.a[key];
  return `<div class="stack"><p class="q"><strong>Check:</strong> ${esc(q.q)}</p>${choiceList(scope, key, q.opts, q.right, p)}${feedback(p, q.right, q.yes, q.no)}</div>`;
}
function stepsNav(labels, cur, maxReached, act) {
  return `<nav class="steps" aria-label="Steps">` + labels.map((l, i) => {
    const c = i === cur ? "now" : (i < maxReached || i < cur ? "done" : "");
    return `<button class="${c}" data-act="${act}" data-i="${i}" ${i > maxReached ? "disabled" : ""} aria-current="${i === cur ? "step" : "false"}">${i < cur || (i < maxReached && i !== cur) ? "✓ " : (i + 1) + " "}${esc(l)}</button>`;
  }).join("") + `</nav>`;
}
function pager(backAct, nextAct, canNext, nextLabel, isFirst, hint) {
  return `<div class="pager"><button class="linkbtn" data-act="${backAct}" ${isFirst ? "disabled" : ""}>← Back</button><span class="saved" id="savedNote">${hint ? esc(hint) : "Saved on this device"}</span><button class="btn" data-act="${nextAct}" ${canNext ? "" : "disabled"}>${esc(nextLabel)}</button></div>`;
}
function photo(src, alt, cls) { return `<div class="photo${cls ? " " + cls : ""}"><img src="${src}" alt="${esc(alt)}" ></div>`; }

/* ---------- hand picture: the real Strive hand fills with orange ---------- */
function hand() {
  const m = modules();
  const t = st.t || {}; const teamFrac = (t.done ? 0.5 : (t.step || 0) / 6) + (st.planDone ? 0.5 : 0);
  const total = m.reduce((a, x) => a + x.frac, 0) + teamFrac;
  const pct = Math.round(total / 6 * 100);
  const keys = m.map((x, i) => ({ n: i === 0 ? "F" : String(i), l: x.label, h: x.hash, s: x.done ? "done" : x.started ? "now" : "" })).concat([{ n: "T", l: "Team", h: t.done ? "plan" : "team", s: teamFrac >= 1 ? "done" : teamFrac > 0 ? "now" : "" }]);
  return `<div class="handfill" style="--p:${pct}%" role="img" aria-label="Strive for less than Five hand, ${pct}% filled: ${m.filter(x => x.done).length} of 5 modules complete${teamFrac >= 1 ? ", attendance team and plan complete" : ""}"></div>`;
}
function allModules() { return modules().every(x => x.done); }

/* ---------- views ---------- */
const views = {};

views.home = () => {
  const m = modules(), nx = nextStep(), doneN = m.filter(x => x.done).length;
  const role = st.role ? C.roles[st.role] : null;
  const rec = record(); const hasRec = rec.some(x => x.n);
  const cards = [
    { h: "foundation", t: "Foundation", s: "Positive Conditions for Learning, the GRPS Pathway for Change, and your building’s focus condition.", min: "20 min", mm: m[0] }
  ].concat(C.cases.map((k, i) => ({ h: "case-" + k.id, t: k.person + " · " + k.grade, s: C.causes[k.cause] + ". " + k.teaser, min: "30 min", mm: m[i + 1] })));
  return `
  <section class="band top1"><div class="wrap hero">
    <div>
      <p class="kicker">GRPS · Strive for less than Five</p>
      <h1>${allDone() ? "You’ve completed Strive for 5. Keep the tools close." : role ? (doneN ? "Welcome back. Your next step is ready." : "Let’s start with the foundation.") : "Learn to see what’s behind an absence, and what to do about it."}</h1>
      <p class="lead">${role ? `${doneN} of 5 modules done${st.t && st.t.done ? ", attendance team module done" : ""}${st.planDone ? " and your team plan saved" : ""}. Each case asks you to diagnose, respond, scale up and apply it to your own scholars.` : "Five modules built on GRPS’s Positive Conditions for Learning. Real decisions, honest feedback and tools you’ll use with your own team."}</p>
      <div class="cta">${role ? `<a class="btn" href="#${nx.hash}">${allDone() ? "View your completion record" : (nx.plan ? "Next: " + esc(nx.label) + " →" : (m.find(x => x.hash === nx.hash && x.started) ? "Continue: " : "Start: ") + esc(nx.label) + (nx.plan ? "" : " →"))}</a><a class="btn ghost" href="#kit">Open the Field Kit</a>` : `<a class="btn" href="#role">Choose your role to begin →</a>`}</div>
    </div>
    <div class="handwrap">${hand()}<p class="muted" style="text-align:center;margin-top:8px">The fingers are the Foundation and four cases. The palm is your attendance team: it holds the work together.</p></div>
  </div></section>
  <section class="band quiet"><div class="wrap"><div class="statline"><div class="stat"><b>5,342</b><span>GRPS scholars chronically absent, 2025–26 (40.7%)</span></div><div class="stat"><b>34.8%</b><span>after Semester 1 this year (35.0% at the same point last year)</span></div><div class="stat"><b>18 days</b><span>is 10% of a 180-day year</span></div></div><p class="muted" style="margin-top:8px"><a href="#data">See what our data says →</a></p></div></section>
  <section class="band"><div class="wrap stack">
    <div class="row" style="justify-content:space-between;align-items:flex-end"><h2>Your learning path</h2>${role ? `<span class="muted">Learning as: <strong>${esc(role.name)}</strong> · <button class="linkbtn" data-act="changeRole" style="padding:0;min-height:0;font-size:15px;text-decoration:underline">change</button></span>` : ""}</div>
    <div class="path list">${cards.map((c, i) => `<a class="step" href="#${c.h}"><span class="st ${c.mm.done ? "done" : c.mm.started ? "now" : "no"}">${c.mm.done ? "✓ Complete" : c.mm.started ? "In progress" : (i === 0 ? "Start here" : "Not started")} · ${c.min}</span><h3>${esc(c.t)}</h3><p>${esc(c.s)}</p><div class="bar"><i style="width:${Math.round(c.mm.frac * 100)}%"></i></div></a>`).join("")}
    ${(() => { const t = st.t || {}; const fr = (t.done ? 0.5 : (t.step || 0) / 6) + (st.planDone ? 0.5 : 0); return `<a class="step" href="#${t.done ? "plan" : "team"}"><span class="st ${fr >= 1 ? "done" : fr > 0 ? "now" : "no"}">${fr >= 1 ? "✓ Complete" : fr > 0 ? "In progress" : "Capstone"} · 55 min</span><h3>Your attendance team</h3><p>Why a team, who’s at the table, a practice monthly meeting on the GRPS agenda, then your team plan.</p><div class="bar"><i style="width:${Math.round(fr * 100)}%"></i></div></a>`; })()}</div>
  </div></section>
  ${hasRec ? `<section class="band"><div class="wrap row"><div class="grow stack"><h2>Your diagnostic record</h2><p class="muted">Your first answer on each case’s root cause. It shows which causes you read well and which to practice.</p><div class="grid4">${C.causes.map((c, i) => `<div class="tile ${rec[i].n && rec[i].right === rec[i].n ? "ok" : rec[i].n ? "warn" : ""}"><strong>${c}</strong><span>${rec[i].n ? rec[i].right + " of " + rec[i].n + " read correctly" : "No case yet"}</span></div>`).join("")}</div></div></div></section>` : ""}
  <section class="band quiet"><div class="wrap"><details class="more"><summary><span><span class="kicker">Our theory of change</span><strong>The Effective Practice Pathway</strong></span></summary><div class="stack">${tocHTML(false)}<a class="linkbtn" href="#foundation" style="text-decoration:underline">How each module builds it</a></div></details></div></section>
  <section class="band closing"><div class="wrap split" style="align-items:center">
    <div class="stack"><h2>Absence is a signal about conditions, not a verdict on families.</h2><p >Scholars come more often when school is safe and healthy, when they belong, when the work is worth it, and when the adults around them are well enough to build relationships. This learning starts there.</p><div><a class="btn ghost" href="#foundation">${st.f.done ? "Revisit the Foundation" : "Start the Foundation"}</a></div></div>
    ${photo("assets/photo-playground.jpg", "GRPS scholars smiling together on a school playground")}
  </div></section>`;
};

function roleBand() {
  return `<section class="band" id="role"><div class="wrap card stack">
    <h2>What’s your role?</h2><p class="muted">You’ll choose once. Every case adds a note for your role, and you can change it any time.</p>
    <div class="roles">${Object.entries(C.roles).map(([k, r]) => `<button class="rolebtn" data-act="role" data-role="${k}" aria-pressed="${st.role === k}"><b>${esc(r.name)}</b><span>${esc(r.hint || (k === "leader" ? "Principal, assistant principal, dean" : "Classroom and specials teachers"))}</span></button>`).join("")}</div>
  </div></section>`;
}
views.role = () => roleBand();

/* ---------- foundation ---------- */
views.foundation = () => {
  const f = st.f, F = C.foundation, s = f.step;
  const max = Math.max(f.max || 0, s);
  let body = "";
  if (s === 0) {
    body = `<div class="stack"><p class="kicker">1 · The stance</p><h1>High chronic absence is a signal that positive conditions for learning are missing for too many scholars.</h1><p style="font-size:19px;max-width:820px;color:var(--muted)">Scholars attend more regularly when school is healthy and safe, builds belonging, offers real challenge, and is staffed by adults with the well-being to build relationships. Chronic absence grows when challenges in the community or the school wear those conditions down.</p></div>
    <div class="grid2"><div class="card warn stack"><p class="kicker" style="color:var(--warn)">The punitive lens asks</p><h3>“What’s wrong with this scholar or family?”</h3><p>Truancy letters, detentions, lost privileges, perfect-attendance prizes. Effort goes into compliance, and the missing condition stays missing.</p></div><div class="card ok stack"><p class="kicker" style="color:var(--ok)">The conditions lens asks</p><h3>“Which condition is missing, for whom, and when?”</h3><p>Strengthen what every scholar experiences first, then add targeted support where the data and scholar voice point.</p></div></div>
    <div class="card stack"><p class="kicker">Read chronic absence data as a conditions signal</p><h2>It works both ways: strong conditions bring scholars in, and scholars who come help build stronger conditions.</h2>
      <div class="grid3"><div class="tile"><strong>If a whole grade or school jumps</strong><span>Ask what changed for everyone: schedule, staffing, climate, a new policy.</span></div><div class="tile"><strong>If one group is much higher</strong><span>Ask which condition isn’t real for them: language access, disability supports, bias, transportation. In GRPS last year, scholars experiencing homelessness were chronically absent at 74–87%, depending on grade level.</span></div><div class="tile"><strong>If it sits in one period, day or place</strong><span>Ask what the school does at that moment: transitions, entry routines, a particular room.</span></div></div>
      <p>Suspensions are a good example. Last year, <strong>24.6% of chronically absent GRPS scholars had at least one suspension</strong>, compared with 6.3% of scholars who weren’t chronically absent. Suspension days count as absences, and removal can make school feel less welcoming.</p><div class="chips"><span class="chip soft"><strong>Put it next to:</strong></span><span class="chip soft">Suspensions and other exclusionary discipline</span><span class="chip soft">Staff attendance</span><span class="chip soft">Scholars per Family Support Specialist</span><span class="chip soft">Panorama results</span></div></div>
    <div class="card">${quizBlock("f", "q1", F.q1, f)}</div>`;
  } else if (s === 1) {
    const tints = ["var(--tint0)", "var(--tint1)", "var(--tint2)", "var(--tint3)"];
    body = `<div class="stack"><p class="kicker">2 · The four Positive Conditions for Learning</p><h1>What each looks like when it’s strong, and what wears it down.</h1></div>
    <div class="grid4">${C.conditions.map((c, i) => `<div class="card flat stack" style="background:${tints[i]}"><span class="big" style="opacity:.25">${i + 1}</span><h3>${esc(c.name)}</h3><div><p class="kicker" style="color:var(--ok)">Built by</p><p style="font-size:15px">${esc(c.builds)}</p></div><div><p class="kicker" style="color:var(--warn)">Worn down by</p><p style="font-size:15px">${esc(c.erodes)}</p></div></div>`).join("")}</div>
    <div class="split"><div class="card stack"><h2>Sort it: which condition does each practice build?</h2>${F.sorts.map((q, i) => { const p = f.a["s" + i]; return `<div class="stack" style="border-top:1px solid var(--line);padding-top:12px"><p class="q">${esc(q.q)}</p>${choiceList("f", "s" + i, C.conditions.map(c => c.short), q.right, p, "cols")}${p !== undefined ? `<p class="fb ${p === q.right ? "ok" : "no"}">${p === q.right ? "<strong>Yes.</strong> " + esc(q.why) : "<strong>Not quite.</strong> This builds " + esc(C.conditions[q.right].short) + ". " + esc(q.why)}</p>` : ""}</div>`; }).join("")}</div>
    ${photo("assets/photo-friends.jpg", "Two GRPS scholars hugging and smiling", "tall")}</div>`;
  } else if (s === 2) {
    body = `<div class="stack"><p class="kicker">3 · Theory of change</p><h1>The GRPS Effective Practice Pathway</h1><p class="muted" style="font-size:17px;max-width:820px">Why this work should change attendance, step by step. Every part of this learning builds one link in the chain.</p></div>
    ${tocHTML(true)}
    <div class="card stack"><h2>Tiers sit on top of the conditions</h2><div class="stack" style="gap:8px">
      <div class="tile b3" style="flex-direction:row;flex-wrap:wrap;gap:12px"><strong style="flex:0 0 170px">Tier 3 · 20%+</strong><span style="flex:1 1 380px">Attendance Improvement Plan (elementary or secondary), case management, wraparound partners.</span></div>
      <div class="tile b2" style="flex-direction:row;flex-wrap:wrap;gap:12px"><strong style="flex:0 0 170px">Tier 2 · 10–19%</strong><span style="flex:1 1 380px">Connect to a caring adult, small groups, after-school programming, home visits, attendance goals in the IEP, the school nurse. Use relationship mapping.</span></div>
      <div class="tile b1" style="flex-direction:row;flex-wrap:wrap;gap:12px"><strong style="flex:0 0 170px">Tier 1 · everyone</strong><span style="flex:1 1 380px">Proactive for all scholars and families. Celebrate good <em>and improving</em> attendance. Communicate in the family’s home language.</span></div>
      <div class="tile" style="flex-direction:row;flex-wrap:wrap;gap:12px;background:var(--dark);color:#fff"><strong style="flex:0 0 170px">Foundation</strong><span style="flex:1 1 380px">Positive conditions for learning in every classroom, hallway and family contact.</span></div></div></div>
    <div class="grid2"><div class="card stack"><h3>An action is not an intervention</h3><p><strong>Action:</strong> something that was done, like sending a letter or making a call.</p><p><strong>Intervention:</strong> designed to remove a barrier, change a behavior or address the situation.</p></div><div class="card stack"><h3>Incentives are not interventions by themselves</h3><p>Celebrating attendance belongs in Tier 1. But a prize doesn’t fix a missed bus, a scary hallway or a class a scholar can’t follow.</p></div></div>
    <div class="card">${quizBlock("f", "q2", F.q2, f)}</div>`;
  } else if (s === 3) {
    body = `<div class="stack"><p class="kicker">4 · Start with yourself</p><h1>Start with the adult skills that every attendance move depends on.</h1><p class="muted" style="font-size:17px;max-width:820px">It’s one of the four Positive Conditions for Learning, and “strengthening adult SEL” is a strategy in the GRPS theory of change. Scholars come to school where adults stay calm, read what a family is trying to do, and build trust. The cases ahead each turn on one of these skills.</p></div>
    ${selHTML(f)}`;
  } else {
    const levels = ["Not yet", "Emerging", "Mostly", "Strong"];
    const rated = Object.keys(f.r).length === 4;
    let low = 0; for (let i = 1; i < 4; i++) if ((f.r[i] ?? 9) < (f.r[low] ?? 9)) low = i;
    body = `<div class="stack"><p class="kicker">5 · Your building</p><h1>Rate your school on each condition. Be honest.</h1><p class="muted" style="font-size:17px">Use your Panorama results and what scholars tell you, not how it feels in the staff room.</p></div>
    <div class="card">${C.conditions.map((c, i) => `<div class="ynq"><span><strong>${esc(c.name)}</strong><br><small class="muted">Look at: ${esc(c.look)}</small></span><div class="yn" role="group" aria-label="${esc(c.name)}">${levels.map((l, j) => `<button data-act="rate" data-i="${i}" data-j="${j}" aria-pressed="${f.r[i] === j}" style="min-width:86px">${l}</button>`).join("")}</div></div>`).join("")}</div>
    ${rated ? `<div class="card dark row" style="align-items:center;justify-content:space-between"><div class="grow stack"><p class="kicker" style="color:#f7b98a">Your focus condition</p><h2>${esc(C.conditions[low].name)}</h2><p style="color:#d6dfeb">Every case asks which condition was worn down. Watch for this one. Your team plan starts here.</p></div></div>` : ""}
    <div class="card row" style="align-items:center;justify-content:space-between"><div class="grow stack"><p class="kicker">Your team’s tool</p><h3>Root Causes &amp; Conditions for Learning worksheet</h3><p class="muted">Yes/no questions about one scholar, grouped by condition, plus healthy relationships. Every case uses it. An interactive version is in the Field Kit.</p></div><a class="btn ghost" href="#kit-ws">Open it in the Field Kit</a></div>`;
  }
  const can = [f.a.q1 !== undefined, [0, 1, 2, 3].every(i => f.a["s" + i] !== undefined), f.a.q2 !== undefined, selDone(f), Object.keys(f.r).length === 4][s];
  const hints = ["Answer the check to continue", "Sort all four practices to continue", "Answer the check to continue", "Rate all 15 statements to continue", "Rate all four conditions to finish"];
  return `<div class="modhead"><div class="wrap"><div class="t"><b>Foundation · Positive Conditions for Learning</b><span>Start here · about 25 minutes</span></div>${stepsNav(C.foundation.steps, s, max, "fgo")}</div></div>
  <div class="modbody"><div class="wrap">${body}${pager("fback", "fnext", can, s === 4 ? (f.done ? "Foundation complete ✓" : "Finish the Foundation") : "Next: " + C.foundation.steps[s + 1] + " →", s === 0, can ? "" : hints[s])}</div></div>`;
};


/* ---------- theory of change + SEL ---------- */
function tocHTML(full) {
  const map = ["Foundation", "Cases: the evidence and Your list", "Attendance team", "Cases: respond, and Start with yourself", "Team plan and the 10/20/30 review"];
  return `<div class="toc">${C.toc.map((t, i) => `<div class="tocstep ${i === 0 ? "first" : ""} ${i === 4 ? "last" : ""}"><span class="tk">${esc(t.k)}</span>${full ? `<p class="ifs">${esc(t.ifs)}</p>` : ""}<ul>${t.items.map(x => `<li>${esc(x)}</li>`).join("")}</ul>${full ? `<p class="where">Built in: ${esc(map[i])}</p>` : ""}</div>`).join("")}</div>`;
}
function selDone(f) { return C.sel.every((g, gi) => g.items.every((_, ii) => (f.sel || {})[gi + "-" + ii] !== undefined)); }
function selHTML(f) {
  const sel = f.sel || {};
  const avg = C.sel.map((g, gi) => { const v = g.items.map((_, ii) => sel[gi + "-" + ii]).filter(x => x !== undefined); return v.length ? v.reduce((a, b) => a + b, 0) / v.length : null; });
  const done = selDone(f);
  let lo = 0, hi = 0; avg.forEach((a, i) => { if (a < avg[lo]) lo = i; if (a > avg[hi]) hi = i; });
  const G = C.sel[lo], S = C.sel[hi];
  return `<div class="card stack"><h2>Every move in this learning depends on an adult skill</h2><p class="muted">The five SEL competencies, and the moment in this learning where each one decides what happens.</p>
  <div class="scroll"><table class="stack-t"><thead><tr><th>Adult skill</th><th>Where you’ll see it</th><th>Why it matters for attendance</th></tr></thead><tbody>${C.sel.map(g => `<tr><td data-l="Skill"><strong>${esc(g.c)}</strong></td><td data-l="Where"><a href="#${g.hash}">${esc(g.where)}</a></td><td data-l="Why">${esc(g.why)}</td></tr>`).join("")}</tbody></table></div></div>
  <div class="card" style="background:var(--tint0)"><p><strong>Now rate yourself on those moves.</strong> This is a self-reflection, not an evaluation. Your ratings stay on this device and never appear on your record.</p></div>
  ${C.sel.map((g, gi) => `<div class="card"><div class="row" style="justify-content:space-between;align-items:baseline"><h3>${esc(g.c)}</h3><span class="muted" style="font-size:14px">${esc(g.where)}</span></div>${g.items.map((it, ii) => { const k = gi + "-" + ii; return `<div class="ynq"><span>${esc(it)}</span><div class="yn" role="group" aria-label="${esc(it)}">${C.selScale.map((l, j) => `<button data-act="selrate" data-k="${k}" data-j="${j}" aria-pressed="${sel[k] === j}" style="min-width:auto;padding:0 10px">${l}</button>`).join("")}</div></div>`; }).join("")}</div>`).join("")}
  ${done ? `<div class="grid2"><div class="card dark stack"><p class="kicker" style="color:#f7b98a">A skill to grow</p><h2>${esc(G.c)}</h2><p style="color:#d6dfeb">${esc(G.why)}</p><p style="color:#fff"><strong>Try this week:</strong> ${esc(G.move)}</p><div class="row"><a class="btn light small" href="#${G.hash}">Practice it: ${esc(G.where)}</a><a class="btn small" href="#${G.tool[0]}">${esc(G.tool[1])}</a></div></div>
  <div class="card ok stack"><p class="kicker" style="color:var(--ok)">A strength to use</p><h2>${esc(S.c)}</h2><p><strong>On your attendance team:</strong> ${esc(S.teamRole)}</p><p class="muted">Watch for it in ${esc(S.where)}.</p></div></div>
  <div class="card stack"><label for="selgoal">My adult SEL practice for attendance this month</label><textarea id="selgoal" data-kit="f.selGoal" placeholder="${esc(G.move)}">${esc(f.selGoal)}</textarea><p class="help">Strengthening adult SEL is a strategy in the GRPS theory of change. You can carry this into your team plan.</p></div>` : ""}
  <p class="muted">Adapted from the CASEL Personal SEL Reflection (2021). <a href="https://docs.google.com/document/d/1lpgTVwlBQwgdJTVYdF1eOJjg9B_zsCUj/edit" target="_blank" rel="noopener">Open the full reflection</a>.</p>`;
}
/* ---------- case engine ---------- */
function caseView(k) {
  const s = cs(k.id), step = s.step, max = Math.max(s.max || 0, step), scope = "c:" + k.id;
  let body = "";
  const head = (kick, title, intro) => `<div class="stack"><p class="kicker">${kick}</p><h1>${esc(title)}</h1>${intro ? `<p class="muted" style="font-size:17px;max-width:780px">${esc(intro)}</p>` : ""}</div>`;
  if (step === 0) {
    body = head("Learn · about 8 minutes", k.learn.intro) + k.learn.lessons.map((L, i) => `<section class="card lesson"><div class="body"><p class="kicker">${i + 1} · ${esc(L.tag)}</p><h2>${esc(L.title)}</h2>${L.body}${L.visual === "bands" ? bandsHTML() : ""}</div><div>${quizBlock(scope, "l" + i, L.check, s)}</div></section>`).join("");
  } else if (step === 1) {
    const E = k.evidence, full = s.open.length >= 3;
    const marks = {}; Object.entries(E.cal.marks).forEach(([cls, arr]) => arr.forEach(i => marks[i] = cls));
    body = head("The case", k.title, E.note) + `<div class="row"><section class="card stack side" style="flex:2 1 380px"><p class="muted"><strong>${esc(E.calTitle)}</strong></p><div class="calhead"><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span></div><div class="cal ${E.cal.small ? "small" : ""}" role="img" aria-label="${esc(E.calNote)}">${Array.from({ length: E.cal.n }, (_, i) => `<span class="${marks[i] || ""}"></span>`).join("")}</div><div class="legend">${E.legend.map(([c, l]) => `<span><i class="${c}" style="background:${c === "a" ? "#c2410c" : c === "l" ? "#f2a673" : "var(--ink)"}"></i>${esc(l)}</span>`).join("")}</div><p>${esc(E.calNote)}</p></section>
    <section class="stack grow" style="flex:3 1 460px"><div class="row" style="justify-content:space-between"><strong>Evidence</strong><strong style="color:var(--btn)">${s.open.length} of 3 opened</strong></div>${E.files.map((f, i) => { const o = s.open.includes(i); return `<button class="choice ${o ? "picked" : ""}" data-act="open" data-id="${k.id}" data-i="${i}" ${!o && full ? "disabled" : ""} aria-expanded="${o}"><span class="ch"><b>${esc(f.name)}</b><span class="tag mid">${esc(f.tag)}</span></span>${o ? `<span>${esc(f.body)}</span>` : ""}</button>`; }).join("")}
    ${full ? `<p class="muted">You used your three. On a real team, the unopened files are your next questions.</p>` : ""}</section></div>`;
  } else if (step === 2) {
    const D = k.diagnose, p = s.diag, pc = s.a.pc;
    const causeBtns = `<div class="choices">` + C.causes.map((c, i) => { let cl = "choice"; if (p !== undefined && i === k.cause) cl += " right"; else if (p === i) cl += " picked"; return `<button class="${cl}" data-act="diag" data-id="${k.id}" data-i="${i}" aria-pressed="${p === i}"><b>${c}</b><span class="sub">${esc(C.causeHints[i])}</span></button>`; }).join("") + `</div>`;
    body = head("Diagnose", D.q) + `<div class="row"><div class="side" style="flex:1 1 380px">${causeBtns}</div><div class="grow" style="flex:1 1 420px">${p !== undefined ? `<div class="card ${p === k.cause ? "ok" : "warn"} stack"><h3>${p === k.cause ? "Strong read: " + C.causes[k.cause].toLowerCase() + "." : "Look again: this one is " + C.causes[k.cause].toLowerCase() + "."}</h3><p>${esc(D.debrief)}</p><p class="muted">${esc(D.why[p])}</p></div>` : `<div class="card flat"><p class="muted">Commit to one cause. The debrief opens after you choose, and your first answer goes into your diagnostic record.</p></div>`}</div></div>
    ${p !== undefined ? `<section class="card stack"><p class="kicker">Positive Conditions for Learning</p><h2>The root cause says why ${esc(k.person)} is out. Which condition does the school need to strengthen?</h2>${choiceList(scope, "pc", C.conditions.map(c => c.name), k.cond, pc, "cols")}${pc !== undefined ? `<p class="fb ${pc === k.cond ? "ok" : "no"}">${esc(pc === k.cond ? D.pcYes : D.pcNo)}</p>
      <div class="stack" style="margin-top:8px"><h3>Check it with the Root Causes &amp; Conditions worksheet</h3><p class="muted">Questions adapted from the worksheet, answered from the evidence. “Ask” means the case can’t answer it yet. That’s your next question.</p><div class="ws">${D.worksheet.map(w => `<div class="wr"><span class="ans ${w[2] === "Ask" ? "ask" : ""}">${esc(w[2])}</span><div class="wt"><small>${esc(w[0])}</small><b>${esc(w[1])}</b><span>${esc(w[3])}</span></div></div>`).join("")}</div></div>` : ""}</section>` : ""}`;
  } else if (step === 3) {
    const R = k.respond, p = s.resp;
    const roleKey = st.role || "teacher";
    body = head("Respond", R.title) + `<div class="choices">${R.options.map((o, i) => { let cl = "choice"; if (p !== undefined && o.good) cl += " right"; else if (p === i) cl += " picked"; const tc = o.good ? "good" : (/Harmful|Mismatch|worse|Punitive|Weak/.test(o.tag) ? "bad" : "mid"); return `<button class="${cl}" data-act="resp" data-id="${k.id}" data-i="${i}" aria-pressed="${p === i}"><span class="ch"><b>${esc(o.title)}</b><span class="tag ${tc}">${p !== undefined ? esc(o.tag) : ""}</span></span>${p !== undefined ? `<span class="sub" style="color:${o.good ? "var(--ok)" : "var(--muted)"}">${esc(o.note)}</span>` : ""}</button>`; }).join("")}</div>
    ${p !== undefined ? `<div class="rolenote"><b>Your role · ${esc(C.roles[roleKey].name)}</b>${esc(R.roles[roleKey])}<details style="margin-top:6px"><summary>See the other roles</summary>${Object.keys(C.roles).filter(r => r !== roleKey).map(r => `<p style="margin:6px 0"><strong>${esc(C.roles[r].name)}:</strong> ${esc(R.roles[r])}</p>`).join("")}</details></div>
    <section class="doit"><div class="row" style="justify-content:space-between;align-items:baseline"><h2>${esc(R.doit.title)}</h2><span class="muted">${esc(R.doit.sub)}</span></div><div class="moves">${R.doit.moves.map((mv, i) => `<div class="move"><b>${i + 1} · ${esc(mv[0])}</b><span>${esc(mv[1])}</span></div>`).join("")}</div><div class="grid2"><p><strong style="color:var(--warn)">Avoid:</strong> ${esc(R.doit.avoid)}</p><p><strong style="color:var(--ok)">Log it:</strong> ${esc(R.doit.log)}</p></div><p class="muted">${esc(R.doit.note)}</p></section>
    <div class="rolenote" style="background:var(--tint3)"><b style="color:var(--ink)">Adult skill in play · ${esc(C.sel[k.sel].c)}</b>${esc(k.selLine)} <a href="#kit-sel">Revisit your reflection</a></div>` : ""}`;
  } else if (step === 4) {
    const Z = k.zoom, p = s.zoom;
    const end = p !== undefined ? Z.options[p].end : null;
    const w = v => Math.round(v / Z.max * 100);
    const good = p !== undefined && Z.options[p].good;
    body = head("Zoom out · principal lens", Z.title, Z.intro) + `<div class="row"><div class="side" style="flex:1 1 400px"><div class="choices">${Z.options.map((o, i) => { let cl = "choice"; if (p !== undefined && o.good) cl += " right"; else if (p === i) cl += " picked"; return `<button class="${cl}" data-act="zoom" data-id="${k.id}" data-i="${i}" aria-pressed="${p === i}"><b>${esc(o.title)}</b><span class="sub">${esc(o.detail)}</span></button>`; }).join("")}</div></div>
    <div class="grow card stack" style="flex:1 1 400px"><h3>${esc(Z.metric)}</h3><div class="proj"><div class="pr"><div class="pl"><span>If nothing changes</span><strong>${Z.base}%</strong></div><div class="pt"><i style="width:${w(Z.base)}%;background:#8a97a8"></i></div></div><div class="pr"><div class="pl"><span>With your plan</span><strong>${end === null ? "—" : end + "%"}</strong></div><div class="pt"><i style="width:${end === null ? 0 : w(end)}%;background:${good ? "var(--ok)" : "#c2410c"}"></i></div></div></div>${p !== undefined ? `<p class="fb ${good ? "ok" : "no"}">${esc(Z.options[p].why)}</p>` : ""}<p class="muted" style="font-size:13px">Illustrative model, loosely based on effect sizes from published studies. ${Z.higherBetter ? "Higher is better." : "Lower is better."}</p></div></div>
    ${p !== undefined ? `<section class="card stack"><h2>${esc(Z.extraTitle)}</h2>${Z.extra}</section>` : ""}`;
  } else if (step === 5) {
    const L = k.list;
    body = head("Your list", L.title, L.intro) + `<div class="chips">${L.filters.map(f => `<span class="chip">${esc(f)}</span>`).join("")}</div>
    <div class="row"><section class="card grow scroll" style="flex:3 1 560px;padding:0"><table class="stack-t"><thead><tr>${L.cols.map(c => `<th>${esc(c)}</th>`).join("")}</tr></thead><tbody>${L.rows.map(r => `<tr>${r.map((v, i) => `<td data-l="${esc(L.cols[i])}">${i === 0 ? `<strong>${esc(v)}</strong>` : esc(v)}</td>`).join("")}</tr>`).join("")}</tbody></table></section>
    <aside class="card dark stack side" style="flex:1 1 280px"><p class="kicker" style="color:#f7b98a">Before your next huddle</p><p style="font-size:18px;color:#fff">${esc(L.task)}</p><p style="color:#c9d4e2">${esc(L.taskSub)}</p>${L.relmap ? `<div style="border-top:1px solid #34465e;padding-top:10px;color:#c9d4e2;font-size:15px"><strong style="color:#fff">Relationship map each one. Can an adult:</strong><br>Name 3 strengths or interests? · Name 3 things about life outside school? · Say the scholar would bring them a problem? · Say they sent a positive message this week?<br><span style="color:#f7b98a">Recheck in 4–6 weeks.</span></div>` : ""}<a class="btn light small" href="#kit">Open the Field Kit</a></aside></div>
    <p class="muted">Sample rows. In your building, use your own Synergy list. Keep names visible only to staff who already have access.</p>`;
  } else {
    const chk = k.check;
    const both = s.a.c0 !== undefined && s.a.c1 !== undefined;
    body = head("Check yourself", "Can you carry this to the next case?") + chk.map((q, i) => `<section class="card">${quizBlock(scope, "c" + i, q, s)}</section>`).join("") +
    (both ? `<section class="card dark row" style="align-items:center;justify-content:space-between"><div class="grow stack"><p class="kicker" style="color:#f7b98a">Case ${k.n} ${s.done ? "complete" : "ready to complete"}</p><h2>${esc(k.person)} · ${esc(C.causes[k.cause])}</h2><p style="color:#d6dfeb">Your first diagnosis ${s.first.diag === k.cause ? "was right" : "was " + esc(C.causes[s.first.diag] || "—") + ". The record will bring this cause back"}.</p></div>${nextCaseLink(k)}</section>` : "");
  }
  const lessonsDone = [0, 1, 2].every(i => s.a["l" + i] !== undefined);
  const can = [lessonsDone, s.open.length >= 1, s.diag !== undefined && s.a.pc !== undefined, s.resp !== undefined, s.zoom !== undefined, true, s.a.c0 !== undefined && s.a.c1 !== undefined][step];
  const hints = ["Answer the three checks to continue", "Open at least one file to continue", "Choose a cause and a condition to continue", "Choose a response to continue", "Choose a plan to continue", "", "Answer both checks to finish"];
  const last = step === 6;
  return `<div class="modhead"><div class="wrap"><div class="t"><b>Case ${k.n} · ${esc(k.person)}, ${esc(k.grade)}</b><span>${esc(C.causes[k.cause])} · ${esc(k.lens)} lens</span></div>${stepsNav(CASE_STEPS, step, max, "cgo")}</div></div>
  <div class="modbody"><div class="wrap">${body}${pager("cback", "cnext", can, last ? (s.done ? "Case complete ✓" : "Complete case " + k.n) : "Next: " + CASE_STEPS[step + 1] + " →", step === 0, can ? "" : hints[step])}</div></div>`;
}
function nextCaseLink(k) {
  const i = C.cases.indexOf(k); const n = C.cases[i + 1];
  if (n) return `<a class="btn light" href="#case-${n.id}">Next: Case ${n.n}, ${esc(n.person)} →</a>`;
  return `<a class="btn light" href="#plan">Build your team plan →</a>`;
}
function bandsHTML() { return `<div class="bands">${C.bands.map(b => `<div class="${b.cls}"><b>${b.name}</b>${b.range} · ${b.days}</div>`).join("")}</div><p class="muted" style="font-size:13px">GRPS bands, as used in Synergy DATT and SATT reports. Days shown for a 180-day year.</p>`; }


/* ---------- attendance team ---------- */
function tst() { if (!st.t) st.t = { step: 0, a: {}, first: {}, seats: {}, roles: {}, done: false }; return st.t; }
function teamTasks(t) { return C.team.meeting.filter(m => m.q && t.a["m" + m.n] !== undefined).map(m => m.q.task); }
views.team = () => {
  const t = tst(), T = C.team, s = t.step, max = Math.max(t.max || 0, s);
  let body = "";
  if (s === 0) {
    body = `<div class="stack"><p class="kicker">1 · Why a team</p><h1>No one person can move attendance. A team can.</h1><p class="muted" style="font-size:17px;max-width:820px">Every case so far needed more than one adult: a teacher’s call, a Family Support Specialist’s home visit, a principal’s policy change, a partner’s referral. The attendance team is where those pieces meet, every month.</p></div>
    <div class="card stack"><h2>What an attendance team does</h2><div class="grid5">${T.functions.map((f, i) => `<div class="tile"><strong>${i + 1} · ${esc(f[0])}</strong><span>${esc(f[1])}</span></div>`).join("")}</div></div>
    <div class="split"><div class="card stack"><h2>From individual to shared responsibility</h2><div class="scroll"><table class="stack-t"><thead><tr><th>Individual responsibility</th><th>Shared responsibility</th></tr></thead><tbody>${T.shift.map(r => `<tr><td data-l="Individual">${esc(r[0])}</td><td data-l="Shared"><strong>${esc(r[1])}</strong></td></tr>`).join("")}</tbody></table></div></div>
    <div class="card warn stack"><h2>Avoid these pitfalls</h2><ul style="margin:0;padding-left:20px;display:flex;flex-direction:column;gap:6px">${T.pitfalls.map(p => `<li>${esc(p)}</li>`).join("")}</ul></div></div>
    <div class="card">${quizBlock("t", "q1", T.q1, t)}</div>`;
  } else if (s === 1) {
    const n = Object.values(t.seats).filter(Boolean).length;
    const missing = T.seats.filter((x, i) => x[2] && !t.seats[i]).map(x => x[0]);
    body = `<div class="stack"><p class="kicker">2 · Who’s at the table</p><h1>Build your team. It can be an existing team or a new one.</h1><p class="muted" style="font-size:17px;max-width:820px">Many GRPS buildings fold attendance into an MTSS, PBIS or student success team. What matters is that someone owns it, it meets at least monthly, and it looks like the scholars it serves.</p></div>
    <div class="row"><div class="card stack grow" style="flex:3 1 520px"><h2>Who’s on it?</h2><div class="grid2">${T.seats.map((x, i) => `<button class="choice ${t.seats[i] ? "picked" : ""}" data-act="seat" data-i="${i}" aria-pressed="${!!t.seats[i]}"><span class="ch"><b>${t.seats[i] ? "✓ " : ""}${esc(x[0])}</b>${x[2] ? `<span class="tag mid">core</span>` : ""}</span><span class="sub">${esc(x[1])}</span></button>`).join("")}</div>
      <p>${n} seat${n === 1 ? "" : "s"} filled.${missing.length ? ` <strong style="color:var(--warn)">Missing core seats:</strong> ${esc(missing.join(", "))}.` : n ? ` <strong style="color:var(--ok)">All core seats filled.</strong>` : ""}</p></div>
    <div class="card stack side" style="flex:2 1 320px"><h2>Three key roles</h2>${T.roles.map((r, i) => `<div><label for="tr${i}">${esc(r[0])}</label><input id="tr${i}" data-kit="t.roles.${i}" value="${esc(t.roles[i])}" placeholder="Name"><p class="help">${esc(r[1])}</p></div>`).join("")}<p class="muted">Divide up the work, make room for everyone’s insight, reflect on assets as well as problems, keep the whole staff informed, and set the year’s meeting dates now.</p></div></div>
    <div class="card">${quizBlock("t", "q2", T.q2, t)}</div>`;
  } else {
    const tasks = teamTasks(t);
    body = `<div class="stack"><p class="kicker">3 · Run the meeting</p><h1>Practice a monthly attendance meeting, using the GRPS agenda.</h1><p class="muted" style="font-size:17px;max-width:820px">A sample K–5 building of 410 scholars. Work through each section. Your decisions become the action items, just like the template.</p></div>
    <div class="card stack keep"><div class="row" style="justify-content:space-between;align-items:baseline"><h2>Action items</h2><span class="muted">Task · staff assigned · due date</span></div>${tasks.length ? `<div class="scroll"><table class="stack-t"><thead><tr><th>Task</th><th>Staff assigned</th><th>Due date</th></tr></thead><tbody>${tasks.map(k => `<tr><td data-l="Task"><strong>${esc(k[0])}</strong></td><td data-l="Staff">${esc(k[1])}</td><td data-l="Due">${esc(k[2])}</td></tr>`).join("")}</tbody></table></div>` : `<p class="muted">Empty for now. Decisions you make below land here.</p>`}</div>
    ${T.meeting.map(m => `<section class="card stack"><div class="row" style="gap:12px;align-items:baseline"><span class="agn">${m.n}</span><h3 style="flex:1 1 300px">${esc(m.t)}</h3></div><p>${esc(m.p)}</p>${m.ex ? `<p class="tile" style="font-style:italic">${esc(m.ex)}</p>` : ""}${m.data ? `<div class="bands">${T.bands.map(b => `<div class="${b[2]}"><b>${b[0]}</b>${b[1]}% of scholars</div>`).join("")}</div><p class="muted" style="font-size:14px">Sample data. Chronic absence is 30%, down from 32% last month. Kindergarten Mondays are up.</p>` : ""}${m.q ? quizBlock("t", "m" + m.n, m.q, t) : ""}${m.n === 8 ? `<div class="row"><button class="btn ghost small" data-act="agendacopy">Copy these notes</button><a class="btn ghost small" href="#kit-agenda">Open the agenda tool</a></div>` : ""}</section>`).join("")}`;
  }
  const meetDone = C.team.meeting.filter(m => m.q).every(m => t.a["m" + m.n] !== undefined);
  const can = [t.a.q1 !== undefined, t.a.q2 !== undefined && Object.values(t.seats).filter(Boolean).length >= 3, meetDone][s];
  const hints = ["Answer the check to continue", "Fill at least 3 seats and answer the check", "Make a decision in each section to finish"];
  return `<div class="modhead"><div class="wrap"><div class="t"><b>Your attendance team</b><span>The palm of the hand · about 25 minutes, then your team plan</span></div>${stepsNav(T.steps, s, max, "tgo")}</div></div>
  <div class="modbody"><div class="wrap">${body}${pager("tback", "tnext", can, s === 2 ? (t.done ? "Go to your team plan →" : "Finish and build your team plan →") : "Next: " + T.steps[s + 1] + " →", s === 0, can ? "" : hints[s])}</div></div>`;
};
function agendaText(src) {
  const a = src || {}; const lines = ["Attendance Meeting" + (a.date ? " · " + fmtDate(a.date) : ""), "In attendance: " + (a.who || ""), "", "ACTION ITEMS"];
  (a.items || []).filter(x => x && (x[0] || x[1] || x[2])).forEach(x => lines.push("- " + (x[0] || "") + " | " + (x[1] || "") + " | " + (x[2] || "")));
  C.team.meeting.forEach(m => { lines.push("", m.n + ") " + m.t, (a.notes || {})[m.n] || ""); });
  return lines.join("\n");
}


/* ---------- our data ---------- */
function pctOf(a, t) { return t ? (a / t * 100) : 0; }
function bandBar(arr) {
  const [sev, mod, atr, sat, tot] = arr;
  const seg = [["s3", sev, "Severe"], ["s2", mod, "Moderate"], ["s1", atr, "At risk"], ["s0", sat, "Satisfactory"]];
  return `<div class="stackbar" role="img" aria-label="${seg.map(x => x[2] + " " + pctOf(x[1], tot).toFixed(1) + "%").join(", ")}">${seg.map(x => `<i class="${x[0]}" style="width:${pctOf(x[1], tot)}%"></i>`).join("")}</div>`;
}
function chronic(arr) { return pctOf(arr[0] + arr[1], arr[4]); }
views.data = () => {
  if (!D.grades) return `<section class="band"><div class="wrap"><h1>Our data</h1><p class="muted">District data isn’t loaded in this version.</p></div></section>`;
  const maxG = 65;
  const sel = st.dataSchool || "";
  const sch = D.schools.find(x => x[0] === sel);
  const f1 = v => v.toFixed(1) + "%";
  const pairRow = (label, v, base, tag) => `<div class="meter wide"><span>${esc(label)}</span><div><i class="r" style="width:${v}%"></i></div><b>${v.toFixed(1)}%</b></div>${base != null ? `<div class="meter wide sub"><span>${esc(tag)}</span><div><i class="n" style="width:${base}%"></i></div><b>${base.toFixed(1)}%</b></div>` : ""}`;
  const r1 = v => Math.round(v * 10) / 10;
  const diff = (a, b) => { const d = r1(r1(a) - r1(b)); return Math.abs(d) < 0.05 ? "the same as" : `${Math.abs(d).toFixed(1)} point${Math.abs(d) === 1 ? "" : "s"} ${d > 0 ? "higher" : "lower"} than`; };
  const d12 = D.levelS1["K-12"], now12 = chronic(d12), last12 = chronic(D.levelS1Last["K-12"]), end12 = chronic(D.levelEnd["K-12"]);
  const ch = D.gradeS1.map((v, i) => ({ g: D.grades[i], a: D.gradeS1Last[i], b: v, d: r1(v - D.gradeS1Last[i]) })).sort((x, y) => y.d - x.d);
  const gname = g => g === "K" ? "Kindergarten" : "Grade " + g;
  const gsay = x => `${gname(x.g)} (${f1(x.a)} → ${f1(x.b)})`;
  const upN = ch.filter(x => x.d > 0).length;
  const maxT = Math.max(...D.s1trend.map(x => x[1] / x[2] * 100));
  let bld = "";
  if (sch) {
    const [, , gr, n, l, p, m, e] = sch;
    const now = chronic(n);
    const bar = (label, arr) => `<p style="font-size:15px;margin-top:6px"><strong>${label}</strong></p>${bandBar(arr)}`;
    bld = `<div class="stack"><p class="muted">Grades ${esc(gr)}, whole school</p><div class="grid4">
      <div class="tile"><strong>${f1(now)}</strong><span>chronically absent, Semester 1 this year (${n[0] + n[1]} of ${n[4]})</span></div>
      <div class="tile"><strong>${f1(chronic(l))}</strong><span>Semester 1 last year · now ${diff(now, chronic(l))} last year</span></div>
      <div class="tile"><strong>${f1(chronic(e))}</strong><span>where last year ended, in June</span></div>
      <div class="tile"><strong>${f1(now12)}</strong><span>all GRPS scholars, Semester 1 this year</span></div></div>
      <div class="stack" style="gap:6px">${bar(`Semester 1, this year</strong> (${esc(D.asOf)})<strong>`, n)}${bar("Semester 1, last year", l)}${bar("End of last year", e)}
      <div class="legend"><span><i class="s3"></i>Severe 20%+</span><span><i class="s2"></i>Moderate 10–19.9%</span><span><i class="s1"></i>At risk 5–9.9%</span><span><i class="s0"></i>Satisfactory under 5%</span></div></div>
      <p><strong>Semester 1, three years:</strong> ${f1(chronic(p))} in 2024–25 → ${f1(chronic(l))} in 2025–26 → ${f1(now)} this year.</p>
      <p><strong>This year so far:</strong> ${f1(chronic(m))} after Marking Period 1 → ${f1(now)} after Semester 1.</p>
      ${n[2] ? `<p><strong>${n[2]} scholar${n[2] === 1 ? " is" : "s are"} at risk</strong> (5–9.9%). Start Semester 2 here: a few more absences can move a scholar at the top of this range into chronic absence.</p>` : ""}
      <div class="row"><a class="btn small" href="#plan">Use this in your team plan</a><a class="btn ghost small" href="#kit-agenda">Add it to your meeting agenda</a></div></div>`;
  }
  return `<section class="band" style="padding-bottom:12px"><div class="wrap stack"><p class="kicker">Our data · Semester 1, ${esc(D.asOf)}</p><h1>After Semester 1, ${f1(now12)} of GRPS scholars are chronically absent. At the same point last year, it was ${f1(last12)}.</h1><p class="muted" style="font-size:17px;max-width:860px">We started the fall behind last year (${f1(chronic(D.levelMP1["K-12"]))} after Marking Period 1, compared with ${f1(chronic(D.levelMP1Last["K-12"]))}) and finished the semester about even. Last year the rate then climbed from ${f1(last12)} to ${f1(end12)} by June. Semester 2 is where we can change that.</p>
    <div class="grid3"><div class="tile"><strong>${(d12[0] + d12[1]).toLocaleString("en-US")}</strong><span>scholars chronically absent, out of ${d12[4].toLocaleString("en-US")}</span></div><div class="tile"><strong>${d12[0].toLocaleString("en-US")}</strong><span>of them are severe: absent 20% or more (${f1(pctOf(d12[0], d12[4]))} of all scholars)</span></div><div class="tile"><strong>${d12[2].toLocaleString("en-US")}</strong><span>more are at risk: absent 5–9.9% (${f1(pctOf(d12[2], d12[4]))} of all scholars)</span></div></div></div></section>
  <section class="band" style="padding-top:12px"><div class="wrap stack">
  <div class="card stack" id="mybuilding"><h2>Your building</h2><p class="muted">Pick your school to compare Semester 1 this year with the same point last year, and with where last year ended. Bring it to your team’s data share-out.</p>
    <div class="fields"><div><label for="schoolpick">School</label><select id="schoolpick" data-act-change="school"><option value="">Choose your school…</option>${[["Elementary", "Elementary and K–8"], ["Middle", "Middle"], ["High", "High and middle/high"], ["Alternative", "Alternative"], ["Special Education", "Transition programs"]].map(([k, l]) => `<optgroup label="${l}">${D.schools.filter(x => x[1] === k).map(x => `<option value="${esc(x[0])}" ${sel === x[0] ? "selected" : ""}>${esc(x[0])}</option>`).join("")}</optgroup>`).join("")}</select></div></div>
    ${bld}</div>
  <details class="more"><summary><strong>Chronic absence by grade</strong></summary><div class="card stack"><div class="row" style="justify-content:space-between;align-items:baseline"><h2>Chronic absence by grade, Semester 1</h2><div class="legend"><span><i style="background:var(--blue)"></i>2025–26</span><span><i style="background:var(--orange)"></i>2026–27</span><span><i class="tick"></i>2025–26, end of year</span></div></div>
    <div class="gbars">${D.grades.map((g, i) => `<div class="gcol"><div class="gpair"><i style="height:${D.gradeS1Last[i] / maxG * 100}%;background:var(--blue)" title="Semester 1, 2025–26: ${D.gradeS1Last[i]}%"><span>${Math.round(D.gradeS1Last[i])}</span></i><i style="height:${D.gradeS1[i] / maxG * 100}%;background:var(--orange)" title="Semester 1, 2026–27: ${D.gradeS1[i]}%"><span>${Math.round(D.gradeS1[i])}</span></i><em class="eoy" style="bottom:${D.gradeEnd[i] / maxG * 100}%" title="End of 2025–26: ${D.gradeEnd[i]}%"></em></div><b>${g}</b></div>`).join("")}</div>
    <p><strong>${upN} of 13 grades are higher than at this point last year.</strong> The biggest increases are ${gsay(ch[0])}, ${gsay(ch[1])} and ${gsay(ch[2])}. The biggest drops are ${gsay(ch[12])} and ${gsay(ch[11])}.</p>
    <p class="muted" style="font-size:14px">The dark marks show where each grade ended last June.</p></div>
  </details><details class="more"><summary><strong>Change over time</strong></summary><div class="grid2"><div class="card stack"><h2>Semester 1, five years</h2><p class="muted">Chronically absent after Semester 1, all grades.</p>
    <div class="mp3 years">${D.s1trend.map(([y, c, t], i) => `<div class="meter wide"><span>${y}</span><div><i class="${i === D.s1trend.length - 1 ? "o" : "n"}" style="width:${c / t * 100 / maxT * 100}%"></i></div><b>${f1(c / t * 100)}</b></div>`).join("")}</div>
    <p>The Semester 1 rate fell for two years and has held at about 35% since 2024–25. The year-end count kept falling: ${D.trend.map(x => x[1].toLocaleString("en-US")).join(", then ")}.</p></div>
  <div class="card stack"><h2>Semester 1 by grade level</h2><p class="muted">Three years at the same point.</p>
    <div class="mp3 two">${["K-5", "6-8", "9-12"].map(l => `<div class="mp3row"><span>Grades ${l.replace("-", "–")}</span>${[[D.levelS1Prev[l], "2024–25", "p"], [D.levelS1Last[l], "2025–26", "n"], [D.levelS1[l], "2026–27", "o"]].map(([a, y, c]) => `<div class="meter wide"><span>${y}</span><div><i class="${c}" style="width:${chronic(a)}%"></i></div><b>${f1(chronic(a))}</b></div>`).join("")}</div>`).join("")}</div>
    <p>Grades 9–12 are the highest, and up from last year. K–5 and 6–8 are slightly lower.</p></div></div>
  </details><details class="more"><summary><strong>The gaps between groups</strong></summary><div class="stack" style="gap:4px;margin-top:8px"><h2 class="vh">The gaps between groups</h2><p class="muted">From the end of 2025–26, the most recent full-year results by group.</p></div>
  <div class="grid2"><div class="card stack"><h2>Scholars experiencing homelessness</h2><p class="muted">Chronically absent, 2025–26 end of year, compared with all scholars at that level.</p>${D.homeless.map(h => pairRow(h[0] + " · experiencing homelessness", h[1], h[2], h[0] + " · all scholars")).join("")}<p>The gap is the widest of any group. It points to access: transportation, records and basic needs. <a href="#case-destiny">Case 3 · Destiny</a></p></div>
  <div class="card stack"><h2>Scholars with a suspension</h2><p class="muted">Chronically absent among scholars with 1 or more suspensions, 2025–26 end of year.</p>${D.suspended.map(h => pairRow(h[0] + " · 1+ suspension", h[1], h[2], h[0] + " · all scholars")).join("")}<p>Suspension days count as absences, and removal can make school harder to come back to. <a href="#case-marcus">Case 2 · Marcus</a></p></div></div>
  <div class="grid2"><div class="card stack"><h2>By group</h2><p class="muted">Chronically absent, K–12, 2025–26 end of year.</p>${[[0, 1], [2, 3], [4, 5]].map(([a, b]) => pairRow(D.groups[a][0], D.groups[a][1], D.groups[b][1], D.groups[b][0])).join("")}<p class="muted" style="font-size:14px">English learners are less likely to be chronically absent overall, but the gap reverses in high school, where 57.9% of English learners were chronically absent.</p></div>
  <div class="card stack"><h2>By race and ethnicity</h2><p class="muted">Chronically absent, K–12, 2025–26 end of year.</p>${D.race.map(r => `<div class="meter wide"><span>${esc(r[0])}</span><div><i class="${r[1] > 40.7 ? "r" : "n"}" style="width:${r[1]}%"></i></div><b>${r[1].toFixed(1)}%</b></div>`).join("")}<p>These gaps are a signal about conditions and access, not about families’ values. Use them to ask which conditions your building has built for some scholars but not others.</p></div></div>
  </details><p class="muted" style="font-size:14px;margin-top:20px">Sources: Semester 1, 2026–27: Synergy chronic absence report (${esc(D.asOf)}), totaled by grade and school. Earlier semesters, marking periods and year ends: GRPS DATT and SATT reports from Synergy. Groups: GRPS Scholar Attendance Data, End of Year 2025–26 (August 2026). Totals only. No scholar names or records are in this site.</p>
  </div></section>`;
};

/* ---------- field kit ---------- */
const KIT = [
  ["kit-calc", "Absence calculator", "Days missed ÷ days enrolled, the tier, and how many more absences until 10%."],
  ["kit-ws", "Root cause worksheet", "Work through one scholar by condition, then name the likely cause and your next question."],
  ["kit-map", "Relationship map", "Find scholars no adult has claimed, and match them."],
  ["kit-talk", "Caring conversations", "What to say to families and scholars, and what to avoid."],
  ["kit-letter", "Absence letter builder", "A warm, personalized absence-count letter to copy and send."],
  ["kit-review", "10/20/30-day review", "Dates, an implementation check and a decision at each checkpoint."],
  ["kit-agenda", "Team meeting agenda", "The GRPS 8-part agenda with action items, ready to fill in and copy."],
  ["kit-sel", "Personal SEL reflection", "A private check on your own social-emotional skills."],
  ["kit-library", "GRPS resource library", "The Playbook, tier tools, Synergy and team routines in one place."]
];
function kitShell(cur, inner) {
  return `<section class="band" style="padding-bottom:12px"><div class="wrap stack"><p class="kicker">Field Kit</p><h1>${cur ? esc(KIT.find(x => x[0] === cur)[1]) : "Tools for the work, not just the course"}</h1>${cur ? "" : `<p class="muted" style="font-size:17px;max-width:760px">Everything here saves on this device only. Use scholar ID numbers or initials, never full names.</p>`}${cur ? `<a class="backlink noprint" href="#kit">← All tools</a>` : ""}</div></section><section class="band" style="padding-top:12px"><div class="wrap stack">${inner}</div></section>`;
}
views.kit = () => kitShell(null, `<div class="res">${KIT.map(t => `<a href="#${t[0]}"><strong style="font-size:18px">${esc(t[1])}</strong><span>${esc(t[2])}</span></a>`).join("")}</div><div class="split" style="margin-top:10px">${photo("assets/photo-classroom.jpg", "A GRPS kindergartner coloring at a classroom table")}<div class="card stack"><h2>Where these tools come from</h2><p>Each tool turns a move from the cases into something your team can do this week. They follow the GRPS Attendance Resources and Attendance Works practices your team already uses.</p><a class="btn ghost" href="#kit-library">See the GRPS resource library</a></div></div>`);

function calcOut() {
  const c = st.kit.calc, a = parseFloat(c.abs ?? 14), e = parseFloat(c.enr ?? 82), y = parseFloat(c.year ?? 180) || 180;
  if (!(a >= 0) || !(e > 0) || a > e) return `<p class="muted">Enter days absent and days enrolled to see the result.</p>`;
  const pct = a / e * 100; const b = C.bands.find(x => pct >= x.min && pct < x.max) || C.bands[3];
  const proj = Math.round(a / e * y); const cap = Math.ceil(y * 0.1) - 1; const left = cap - a;
  return `<div class="stack"><div><span class="big">${pct.toFixed(1)}%</span><p class="muted">of enrolled days missed</p></div><div class="tile ${b.cls}"><strong>${b.name}</strong><span>${b.range} of days missed</span></div>
  <p>At this pace: about <strong>${proj} days</strong> missed by the end of a ${y}-day year.</p>
  <p>${left >= 0 ? `To stay under 10% for the year, no more than <strong>${left} more</strong> absence${left === 1 ? "" : "s"}.` : `Already past 10% of a full year (${cap + 1}+ days).`}</p>
  <p class="muted" style="font-size:14px">Counts excused, unexcused and suspension days.</p></div>`;
}
views["kit-calc"] = () => { const c = st.kit.calc; return kitShell("kit-calc", `<div class="split"><div class="card stack"><div class="fields"><div><label for="cabs">Days absent so far</label><input id="cabs" type="number" min="0" inputmode="numeric" data-kit="calc.abs" value="${esc(c.abs ?? 14)}"></div><div><label for="cenr">Days enrolled so far</label><input id="cenr" type="number" min="1" inputmode="numeric" data-kit="calc.enr" value="${esc(c.enr ?? 82)}"></div><div><label for="cyr">School days in the year</label><input id="cyr" type="number" min="1" inputmode="numeric" data-kit="calc.year" value="${esc(c.year ?? 180)}"></div></div><p class="help">Divide by days enrolled, not the full year. Dividing by the full year hides scholars until spring.</p></div><div class="card" id="calcOut" aria-live="polite">${calcOut()}</div></div>${bandsHTML()}`); };

views["kit-ws"] = () => {
  const cur = st.kit.wsCur || { ans: {} };
  const levels = ["Y", "N", "?"];
  const saved = st.kit.ws;
  return kitShell("kit-ws", `<div class="card stack"><div class="fields"><div><label for="wsid">Scholar ID or initials</label><input id="wsid" data-kit="wsCur.id" value="${esc(cur.id)}" placeholder="e.g. 3104 or J.R."></div><div><label for="wsdate">Date</label><input id="wsdate" type="date" data-kit="wsCur.date" value="${esc(cur.date || today())}"></div></div></div>
  ${C.worksheet.map((sec, si) => `<div class="card"><h3>${esc(sec.cond)}</h3>${sec.qs.map((q, qi) => { const k = si + "-" + qi; return `<div class="ynq"><span>${esc(q)}</span><div class="yn" role="group" aria-label="${esc(q)}">${levels.map(l => `<button data-act="wsans" data-k="${k}" data-v="${l}" aria-pressed="${cur.ans[k] === l}" aria-label="${l === "?" ? "Unknown" : l === "Y" ? "Yes" : "No"}">${l}</button>`).join("")}</div></div>`; }).join("")}</div>`).join("")}
  <div class="card stack"><h3>What does it add up to?</h3><div class="fields"><div><label for="wscond">Which condition looks weakest?</label><select id="wscond" data-kit="wsCur.cond"><option value="">Choose…</option>${C.conditions.map((c, i) => `<option value="${i}" ${String(cur.cond) === String(i) ? "selected" : ""}>${esc(c.name)}</option>`).join("")}</select></div><div><label for="wscause">Likely root cause</label><select id="wscause" data-kit="wsCur.cause"><option value="">Choose…</option>${C.causes.map((c, i) => `<option value="${i}" ${String(cur.cause) === String(i) ? "selected" : ""}>${c}</option>`).join("")}</select></div></div><div><label for="wsnext">Next question to ask, and who will ask it</label><textarea id="wsnext" data-kit="wsCur.next">${esc(cur.next)}</textarea></div><div class="row"><button class="btn" data-act="wssave">Save this worksheet</button><button class="btn ghost" data-act="wsnew">Start a new one</button></div></div>
  <p class="muted">Questions adapted from the Attendance Works “Understanding the root causes for student absenteeism” worksheet (rev. 3/3/25). <a href="https://drive.google.com/file/d/14VK9bObZ4IQh1p_d7iWyy1klcps7SL8m/view">Open the original</a>.</p>
  ${saved.length ? `<div class="card"><h3>Saved worksheets</h3>${saved.map((w, i) => `<div class="saveditem"><span><strong>${esc(w.id || "Unnamed")}</strong> · ${esc(fmtDate(w.date))} · ${w.cause !== "" && w.cause != null ? esc(C.causes[w.cause]) : "cause not set"}${w.cond !== "" && w.cond != null ? " · " + esc(C.conditions[w.cond].short) : ""}</span><span class="row" style="gap:8px"><button class="btn small ghost" data-act="wsload" data-i="${i}">Open</button><button class="btn small ghost" data-act="wsdel" data-i="${i}">Delete</button></span></div>`).join("")}</div>` : ""}`);
};

views["kit-map"] = () => {
  const rows = st.kit.map;
  const qs = ["3 strengths", "Life outside school", "Would bring a problem", "Positive message this week"];
  const un = rows.filter(r => !r.adult || (r.q || []).filter(Boolean).length < 2).length;
  return kitShell("kit-map", `<div class="card stack"><p>Add the scholars you’re mapping. For each, check what an adult at school can honestly say, and name the adult best placed to connect. Recheck in 4–6 weeks.</p>${rows.length ? `<p><strong>${un}</strong> of ${rows.length} scholar${rows.length === 1 ? "" : "s"} still need${un === 1 ? "s" : ""} a stronger connection.</p>` : ""}</div>
  ${rows.map((r, i) => `<div class="card stack"><div class="fields"><div><label for="mid${i}">Scholar ID or initials</label><input id="mid${i}" data-kit="map.${i}.id" value="${esc(r.id)}"></div><div><label for="mad${i}">Named adult</label><input id="mad${i}" data-kit="map.${i}.adult" value="${esc(r.adult)}" placeholder="Who will connect?"></div></div><div class="chips">${qs.map((q, j) => `<button class="choice" style="width:auto;min-height:44px;padding:8px 14px" data-act="mapq" data-i="${i}" data-j="${j}" aria-pressed="${!!(r.q && r.q[j])}">${r.q && r.q[j] ? "✓ " : ""}${esc(q)}</button>`).join("")}</div><div><button class="linkbtn" data-act="mapdel" data-i="${i}" style="font-size:15px">Remove</button></div></div>`).join("")}
  <div><button class="btn" data-act="mapadd">Add a scholar</button></div>`);
};

views["kit-talk"] = () => kitShell("kit-talk", `<div class="grid2"><div class="card stack"><h2>With a family</h2><div class="moves" style="grid-template-columns:1fr">${[["Open with the child", "“Jaylen lights up at centers. We notice when he’s not there.”"], ["Share real information", "Show the actual count on a calendar. Families often undercount, sometimes by half."], ["Ask, then listen", "“What makes mornings hard?” “What would help?” Let them name the barrier."], ["Agree on one next step", "One thing each of you will do, and a date to check in."]].map((m, i) => `<div class="move"><b>${i + 1} · ${m[0]}</b><span>${m[1]}</span></div>`).join("")}</div></div>
  <div class="card stack"><h2>With a scholar</h2><div class="moves" style="grid-template-columns:1fr">${[["Notice, privately", "“Mornings seem rough lately.” No audience, no lecture."], ["Ask about the hardest minute", "“What’s the hardest minute of your morning?”"], ["Find the bright spot", "“When does school feel worth it? What’s different then?”"], ["Partner on a plan", "Write it with them. Use their words."]].map((m, i) => `<div class="move"><b>${i + 1} · ${m[0]}</b><span>${m[1]}</span></div>`).join("")}</div></div></div>
  <div class="grid2"><div class="card warn stack"><h3>One-way talk</h3><p>Robocalls, policy letters, “you need to.” Information goes out; nothing comes back.</p></div><div class="card ok stack"><h3>Two-way conversation</h3><p>Personalized, warm, in the family’s home language, with a question that invites an answer. This is what changes attendance.</p></div></div>
  <div class="card stack"><h3>Avoid</h3><p>Leading with policy or court. Asking families to prove hardship. Sharing a scholar’s situation with staff who don’t need to know. Diagnosing in the question (“Is it because you don’t like school?”).</p></div>`);

function letterText() {
  const L = st.kit.letter;
  const fam = L.fam || "Ms. Carter", sch = L.sch || "Jaylen", d = L.days || "14", g = L.grade || "kindergarten", w = L.what || "build reading skills", sig = L.sig || "Ms. Rivera, Room 104";
  return [`Dear ${fam},`, `${sch} has missed ${d} days of ${g} so far this year. Many families are surprised by their total. In ${g}, these are the days we ${w}.`, `Every day counts, and you make a big difference. If something makes mornings hard, I’d love to help.`, sig];
}
views["kit-letter"] = () => { const L = st.kit.letter; return kitShell("kit-letter", `<div class="split"><div class="card stack"><div class="fields">${[["fam", "Family name", "Ms. Carter"], ["sch", "Scholar’s first name", "Jaylen"], ["days", "Days missed so far", "14"], ["grade", "Grade or class", "kindergarten"], ["what", "What they’re learning", "build reading skills"], ["sig", "Signed by", "Ms. Rivera, Room 104"]].map(f => `<div><label for="lt${f[0]}">${f[1]}</label><input id="lt${f[0]}" data-kit="letter.${f[0]}" value="${esc(L[f[0]])}" placeholder="${esc(f[2])}"></div>`).join("")}</div><p class="help">What works: the child’s real total, sent monthly by mail, warm and short, from someone the family knows. Translate into the family’s home language.</p></div>
  <div class="stack"><div class="letter" id="letterOut">${letterText().map(p => `<p>${esc(p)}</p>`).join("")}</div><div class="row"><button class="btn" data-act="lettercopy">Copy the letter</button><button class="btn ghost" data-act="print">Print</button></div></div></div>`); };

function addSchoolDays(iso, n) { if (!iso) return ""; const [y, m, d] = iso.split("-").map(Number); const dt = new Date(y, m - 1, d); let c = 0; while (c < n) { dt.setDate(dt.getDate() + 1); const wd = dt.getDay(); if (wd !== 0 && wd !== 6) c++; } return dt.getFullYear() + "-" + String(dt.getMonth() + 1).padStart(2, "0") + "-" + String(dt.getDate()).padStart(2, "0"); }
views["kit-review"] = () => {
  const R = st.kit.reviews; const dec = ["Adopt", "Adapt", "Intensify", "Fade", "Abandon"];
  return kitShell("kit-review", `<div class="card stack"><p>Check that the plan actually happened before you judge whether it worked. Dates count school days and skip weekends, not holidays.</p></div>
  ${R.map((r, i) => `<div class="card stack"><div class="fields"><div><label for="rn${i}">Plan or scholar</label><input id="rn${i}" data-kit="reviews.${i}.name" value="${esc(r.name)}"></div><div><label for="rs${i}">Start date</label><input id="rs${i}" type="date" data-kit="reviews.${i}.start" value="${esc(r.start)}"></div><div><label for="ro${i}">Owner</label><input id="ro${i}" data-kit="reviews.${i}.owner" value="${esc(r.owner)}"></div></div>
  <div class="grid3">${[10, 20, 30].map(n => { const c = (r.cp || {})[n] || {}; return `<div class="tile stack" style="gap:8px"><strong>Day ${n}${r.start ? " · " + esc(fmtDate(addSchoolDays(r.start, n))) : ""}</strong><div class="ynq" style="border:0;padding:0"><span style="font-size:15px">Happened as planned?</span><div class="yn">${["Y", "N"].map(v => `<button data-act="revfid" data-i="${i}" data-n="${n}" data-v="${v}" aria-pressed="${c.fid === v}">${v}</button>`).join("")}</div></div><label for="rv${i}${n}" style="margin:0">What moved?</label><input id="rv${i}${n}" data-kit="reviews.${i}.cp.${n}.note" value="${esc(c.note)}"><div class="chips">${dec.map(d => `<button class="choice" style="width:auto;min-height:40px;padding:6px 10px;font-size:14px" data-act="revdec" data-i="${i}" data-n="${n}" data-v="${d}" aria-pressed="${c.dec === d}">${c.dec === d ? "✓ " : ""}${d}</button>`).join("")}</div></div>`; }).join("")}</div><div><button class="linkbtn" data-act="revdel" data-i="${i}" style="font-size:15px">Remove this plan</button></div></div>`).join("")}
  <div><button class="btn" data-act="revadd">Add a plan to track</button></div>`);
};

views["kit-agenda"] = () => {
  const A = st.kit.agenda || (st.kit.agenda = { date: today(), who: "", items: [["", "", ""], ["", "", ""], ["", "", ""]], notes: {} });
  return kitShell("kit-agenda", `<div class="card stack"><div class="fields"><div><label for="agd">Date</label><input id="agd" type="date" data-kit="agenda.date" value="${esc(A.date)}"></div><div><label for="agw">In attendance</label><input id="agw" data-kit="agenda.who" value="${esc(A.who)}"></div></div></div>
  <div class="card stack"><h3>Action items</h3>${A.items.map((x, i) => `<div class="fields" style="grid-template-columns:repeat(auto-fit,minmax(160px,1fr))"><div><label for="ai${i}a">Task</label><input id="ai${i}a" data-kit="agenda.items.${i}.0" value="${esc(x[0])}"></div><div><label for="ai${i}b">Staff assigned</label><input id="ai${i}b" data-kit="agenda.items.${i}.1" value="${esc(x[1])}"></div><div><label for="ai${i}c">Due date</label><input id="ai${i}c" data-kit="agenda.items.${i}.2" value="${esc(x[2])}"></div></div>`).join("")}<div><button class="btn ghost small" data-act="agadd">Add an action item</button></div></div>
  ${C.team.meeting.map(m => `<div class="card stack"><label for="agn${m.n}" style="font-size:18px">${m.n}) ${esc(m.t)}</label><p class="help" style="margin:0 0 6px">${esc(m.p)}</p><textarea id="agn${m.n}" data-kit="agenda.notes.${m.n}">${esc((A.notes || {})[m.n])}</textarea></div>`).join("")}
  <div class="row"><button class="btn" data-act="agcopy">Copy the agenda</button><button class="btn ghost" data-act="print">Print</button><button class="btn ghost" data-act="agnew">Start a new meeting</button></div>
  <p class="muted">From the GRPS Sample Attendance Team Agenda. <a href="https://docs.google.com/document/d/1bXShZIjbKRPD9imbt7m8TajcIiYXZbq1nvYjtDh5QJg/edit" target="_blank" rel="noopener">See the example version</a>.</p>`);
};
views["kit-sel"] = () => kitShell("kit-sel", `<div class="card stack"><p>Adult and Student Wellbeing and Emotional Competence is one of the four Positive Conditions for Learning, and strengthening adult SEL is a strategy in the GRPS theory of change. Return to this reflection during the year to see what’s changed.</p></div>${selHTML(st.f)}`);
views["kit-library"] = () => kitShell("kit-library", C.resources.map(g => `<h2>${esc(g.group)}</h2><div class="res">${g.items.map(it => `<a href="${esc(it[2])}" target="_blank" rel="noopener"><strong>${esc(it[0])} ↗</strong><span>${esc(it[1])}</span></a>`).join("")}</div>`).join(""));

/* ---------- team plan ---------- */
const PLAN_FIELDS = [
  ["school", "School", "input"], ["team", "Attendance team members and meeting day", "textarea", "Led by the principal. Meets at least monthly."],
  ["pattern", "The pattern in our data", "textarea", "Who, when and where. Include at least one group and one time of day or year."],
  ["voice", "What scholars and families told us", "textarea", "Or: who we will ask, and how, before we decide."],
  ["t1", "Tier 1 move for everyone", "textarea", "Strengthens the focus condition for all scholars."],
  ["t2", "Tier 2 move for scholars at 10–19%", "textarea", "Matched to the root cause."],
  ["t3", "Tier 3 move for scholars at 20%+", "textarea", "Attendance Improvement Plan, case management, partners."],
  ["owner", "Owner and first review date", "input"],
  ["measure", "How we’ll know it’s working", "textarea", "Implementation first, then attendance."],
  ["adultsel", "Adult SEL practice for our team", "textarea", "Strengthening adult SEL is a strategy in our theory of change. Example: every late arrival gets the same calm greeting."]
];
function planText() {
  const p = st.plan; const fc = st.f.done ? C.conditions[focusIdx()].name : (p.cond !== undefined && p.cond !== "" ? C.conditions[p.cond].name : "");
  return ["Strive for 5 Team Plan" + (p.school ? " · " + p.school : ""), "Focus condition: " + (fc || "—"), "Main root cause: " + (p.cause !== undefined && p.cause !== "" ? C.causes[p.cause] : "—")].concat(PLAN_FIELDS.filter(f => f[0] !== "school").map(f => f[1] + ": " + ((f[0] === "adultsel" ? (p.adultsel ?? st.f.selGoal) : p[f[0]]) || "—"))).join("\n");
}
function focusIdx() { const r = st.f.r; let low = 0; for (let i = 1; i < 4; i++) if ((r[i] ?? 9) < (r[low] ?? 9)) low = i; return low; }
function planReady() { const p = st.plan; return ["pattern", "t1", "t2", "owner", "measure"].every(k => (p[k] || "").trim()) && p.cause !== undefined && p.cause !== ""; }
function sampleBox(k) {
  const x = C.planSample.f[k]; if (!x) return "";
  return `<details class="sample"><summary>See a sample</summary><div class="sampbody"><p>${esc(x[0])}</p><p class="muted"><strong>Why it works:</strong> ${esc(x[1])}</p><button class="btn ghost small" data-act="usesample" data-f="${k}">Use as a starting point</button></div></details>`;
}
views.plan = () => {
  const p = st.plan; const ready = planReady();
  return `<section class="band" style="padding-bottom:12px"><div class="wrap stack"><p class="kicker">Capstone · Team Plan</p><h1>Turn what you learned into your building’s next 30 days.</h1><p class="muted" style="font-size:17px;max-width:780px">Bring your attendance team, your Synergy list and your Panorama results. It saves as you type. Then run it monthly with the <a href="#kit-agenda">team meeting agenda</a>. Start with <a href="#data">your building’s numbers</a>.</p></div></section>
  <section class="band" style="padding-top:12px"><div class="wrap stack">
  <details class="card sample whole"><summary><span><strong>See a complete sample plan</strong> <span class="muted">· a sample K–5 building, following Jaylen’s pattern</span></span></summary><div class="stack" style="margin-top:10px"><p><strong>Focus condition:</strong> ${esc(C.conditions[C.planSample.cond].name)} · <strong>Main root cause:</strong> ${esc(C.causes[C.planSample.cause])}</p>${PLAN_FIELDS.map(f => `<div class="tile"><strong>${esc(f[1])}</strong><span>${esc(C.planSample.f[f[0]][0])}</span></div>`).join("")}<p class="muted">Sample only. Your plan should come from your own Synergy data and what your scholars and families tell you.</p></div></details>
  <div class="card stack"><div class="fields"><div><label>Focus condition</label>${st.f.done ? `<p style="font-size:18px;font-weight:700">${esc(C.conditions[focusIdx()].name)}</p><p class="help">From your Foundation rating. <a href="#foundation">Change it</a></p>` : `<select data-kit="plan.cond"><option value="">Choose…</option>${C.conditions.map((c, i) => `<option value="${i}" ${String(p.cond) === String(i) ? "selected" : ""}>${esc(c.name)}</option>`).join("")}</select><p class="help">Or finish the Foundation to set it from your rating.</p>`}</div><div><label for="pcause">Main root cause we see</label><select id="pcause" data-kit="plan.cause"><option value="">Choose…</option>${C.causes.map((c, i) => `<option value="${i}" ${String(p.cause) === String(i) ? "selected" : ""}>${c}</option>`).join("")}</select><details class="sample"><summary>See a sample</summary><div class="sampbody"><p><strong>${esc(C.causes[C.planSample.cause])}.</strong> ${esc(C.planSample.causeWhy)}</p></div></details></div></div></div>
  <div class="card stack">${PLAN_FIELDS.map(f => `<div><label for="pf${f[0]}">${esc(f[1])}</label>${f[2] === "input" ? `<input id="pf${f[0]}" data-kit="plan.${f[0]}" value="${esc(p[f[0]])}">` : `<textarea id="pf${f[0]}" data-kit="plan.${f[0]}">${esc(f[0] === "adultsel" ? (p.adultsel ?? st.f.selGoal ?? "") : p[f[0]])}</textarea>`}${f[3] ? `<p class="help">${esc(f[3])}</p>` : ""}${sampleBox(f[0])}</div>`).join("")}</div>
  <div class="card stack"><div class="row" style="justify-content:space-between;align-items:center"><div class="grow"><h3>${st.planDone ? "Plan saved ✓" : "Save your plan"}</h3><p class="muted" id="planHint">${ready ? "Ready. Saving marks the palm of your hand complete." : "Fill in the pattern, root cause, Tier 1 and Tier 2 moves, owner and measure to save."}</p></div><div class="row"><button class="btn" data-act="plansave" ${ready ? "" : "disabled"}>${st.planDone ? "Update plan" : "Save my plan"}</button><button class="btn ghost" data-act="plancopy">Copy as text</button><button class="btn ghost" data-act="print">Print</button></div></div></div>
  </div></section>`;
};

/* ---------- record ---------- */
views.record = () => {
  const m = modules(); const rec = record();
  if (!allDone()) {
    return `<section class="band"><div class="wrap stack"><p class="kicker">Completion record</p><h1>Almost there.</h1><p class="muted" style="font-size:17px">Your record unlocks when the Foundation, all four cases, the attendance team module and your team plan are complete.</p><div class="path">${m.map(x => `<a class="step" href="#${x.hash}"><span class="st ${x.done ? "done" : "no"}">${x.done ? "✓ Complete" : "To do"}</span><h3>${esc(x.label)}</h3><div class="bar"><i style="width:${Math.round(x.frac * 100)}%"></i></div></a>`).join("")}<a class="step" href="#team"><span class="st ${st.t && st.t.done ? "done" : "no"}">${st.t && st.t.done ? "✓ Complete" : "To do"}</span><h3>Attendance team</h3><div class="bar"><i style="width:${st.t && st.t.done ? 100 : 0}%"></i></div></a><a class="step" href="#plan"><span class="st ${st.planDone ? "done" : "no"}">${st.planDone ? "✓ Saved" : "To do"}</span><h3>Team Plan</h3><div class="bar"><i style="width:${st.planDone ? 100 : 0}%"></i></div></a></div>${formCard(false)}</div></section>`;
  }
  const doneDates = [st.f.doneAt].concat(C.cases.map(k => (st.c[k.id] || {}).doneAt)).filter(Boolean).sort();
  return `<section class="band"><div class="wrap stack"><div class="card stack noprint"><div class="fields"><div><label for="nm">Your name, as it should appear</label><input id="nm" data-kit="name" value="${esc(st.name)}"></div><div><label for="sc">School</label><input id="sc" data-kit="school" value="${esc(st.school || st.plan.school)}"></div></div></div>
  <div class="cert" id="cert"><img class="certlogo" src="assets/strive-horizontal.png" alt="Strive for less than Five, a Grand Rapids Public Schools initiative"><p class="kicker">Professional Learning · Completion record</p><h1 id="certName">${esc(st.name || "Your name")}</h1><p style="font-size:18px">${esc(C.roles[st.role || "teacher"].name)}${st.school || st.plan.school ? " · " + esc(st.school || st.plan.school) : ""}</p><p style="max-width:640px">Completed the Foundation in Positive Conditions for Learning, four diagnostic cases covering barriers, aversion, disengagement and misconceptions, an attendance team practice meeting, and a team attendance plan.</p>
  <div class="grid4" style="width:100%;text-align:left">${C.causes.map((c, i) => `<div class="tile"><strong>${c}</strong><span>${rec[i].right} of ${rec[i].n} first reads correct</span></div>`).join("")}</div>
  <p class="muted">Focus condition: ${esc(C.conditions[focusIdx()].name)} · Completed ${esc(fmtDate(doneDates[doneDates.length - 1] || today()))}</p><img src="assets/grps-logo.png" alt="GRPS, Grand Rapids Public Schools" style="height:52px"></div>
  <div class="row noprint"><button class="btn" data-act="print">Print or save as PDF</button><button class="btn ghost" data-act="reccopy">Copy as text</button><a class="btn ghost" href="#plan">View your team plan</a></div>${formCard(true)}</div></section>`;
};

views.sources = () => `<section class="band"><div class="wrap stack"><p class="kicker">About this learning</p><h1>Sources and notes</h1><div class="card stack"><p>Built from the GRPS Attendance Resources hub, the GRPS Positive Conditions for Learning deck, the Pathway for Change and Attendance Works tools, with research cited below. Case scholars, rows and projections are realistic samples for practice, not real scholars.</p><p>Progress, plans and Field Kit entries save in this browser only. Clearing your browser data or switching devices starts fresh. Never enter full scholar names.</p><div class="row"><button class="btn ghost" data-act="reset">Reset all my progress</button></div></div><div class="card"><h3>Research and guidance</h3><ul>${C.sources.map(s => `<li style="margin:6px 0"><a href="${esc(s[1])}" target="_blank" rel="noopener">${esc(s[0])}</a></li>`).join("")}</ul></div></div></section>`;

/* ---------- one part at a time ----------
   Long steps show one part per screen. Nothing is removed: Continue and Back move through the parts. */
let part = 0;
function paginate() {
  const w = main.querySelector(".modbody .wrap"); if (!w) return;
  const pg = w.querySelector(":scope > .pager");
  const kids = [...w.children].filter(x => x !== pg && !x.classList.contains("keep"));
  const light = x => !x.matches(".choices") && !x.querySelector("h1,h2,h3,.choices,table,input,textarea,.ynq,.stack>.q");
  const groups = []; let hold = [];
  kids.forEach((x, i) => {
    hold.push(x);
    if ((i === 0 && x.querySelector("h1") && kids.length > 1) || (light(x) && i < kids.length - 1)) return;
    if (light(x) && groups.length && hold.length === 1) groups[groups.length - 1].push(x); else groups.push(hold);
    hold = [];
  });
  if (hold.length) { if (groups.length && hold.every(light)) groups[groups.length - 1].push(...hold); else groups.push(hold); }
  if (groups.length < 2) return;
  part = Math.min(part, groups.length - 1);
  groups.forEach((g, i) => g.forEach(x => { x.hidden = i !== part; }));
  const open = groups[part].some(x => [x, ...x.querySelectorAll("*")].some(y => (y.matches(".choices") && !y.querySelector(".picked,.right")) || (y.matches(".yn") && !y.querySelector("[aria-pressed=true]"))));
  const last = part === groups.length - 1;
  const note = `<span class="saved">${part + 1} of ${groups.length}${open && !last ? " · Answer to continue" : ""}</span>`;
  if (!last) pg.innerHTML = `<button class="linkbtn" data-act="${part ? "pprev" : pg.querySelector(".linkbtn").dataset.act}" ${part || !pg.querySelector(".linkbtn").disabled ? "" : "disabled"}>← Back</button>${note}<button class="btn" data-act="pnext" ${open ? "disabled" : ""}>Continue</button>`;
  else { const b = pg.querySelector(".linkbtn"); b.dataset.act = "pprev"; b.disabled = false; }
}
function goPart(n) { part = n; render(true); window.scrollTo(0, 0); const h = main.querySelector(".modbody .wrap > :not([hidden])"); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); } }

/* ---------- router ---------- */
function route() { const h = (location.hash || "#home").slice(1); return h || "home"; }
function render(keepScroll) {
  const r = route();
  let html;
  if (r.startsWith("case-")) { const k = C.cases.find(x => "case-" + x.id === r); html = k ? caseView(k) : views.home(); }
  else html = (views[r] || views.home)();
  const y = window.scrollY;
  const openD = keepScroll ? [...main.querySelectorAll("details")].map(x => x.open) : [];
  main.innerHTML = html;
  if (keepScroll) main.querySelectorAll("details").forEach((x, i) => { if (openD[i]) x.open = true; });
  if (!keepScroll) part = 0;
  paginate();
  document.querySelectorAll(".nav a").forEach(a => { const t = a.getAttribute("href").slice(1); a.setAttribute("aria-current", (r === t || (t === "learn" && (r.startsWith("case-") || r === "foundation")) || (t === "kit" && r.startsWith("kit")) || (t === "team" && r === "plan")) ? "page" : "false"); });
  const rc = document.getElementById("roleChip"); rc.textContent = st.role ? C.roles[st.role].short : "Choose role";
  const titles = { data: "Our data", team: "Attendance team", home: "Home", foundation: "Foundation", kit: "Field Kit", plan: "Team Plan", record: "Completion record", sources: "Sources" };
  document.title = "Strive for 5 · " + (titles[r] || (r.startsWith("case-") ? C.cases.find(x => "case-" + x.id === r)?.person || "Case" : r.startsWith("kit") ? "Field Kit" : "Home"));
  if (keepScroll) window.scrollTo(0, y);
  else if (r === "role") { const el = document.getElementById("role"); if (el) el.scrollIntoView(); }
  else window.scrollTo(0, 0);
  lastRoute = r;
}
window.addEventListener("hashchange", () => { if (route() === "learn") { location.hash = nextStep().hash; return; } render(false); });

/* ---------- events ---------- */
function setPath(path, val) {
  const parts = path.split("."); let o = st;
  for (let i = 0; i < parts.length - 1; i++) { const p = parts[i]; if (o[p] == null) o[p] = /^\d+$/.test(parts[i + 1]) ? [] : {}; o = o[p]; }
  o[parts[parts.length - 1]] = val;
}
const act = {
  role(d) { st.role = d.role; save(); toast("Role saved: " + C.roles[d.role].name); if (route() === "role") location.hash = "home"; else render(true); },
  changeRole() { location.hash = "role"; if (route() === "role") render(false); },
  ans(d) {
    const store = d.scope === "f" ? st.f : d.scope === "t" ? tst() : cs(d.scope.slice(2));
    const i = +d.i; store.a[d.key] = i; if (store.first && store.first[d.key] === undefined) store.first[d.key] = i;
    save(); render(true);
  },
  pnext() { goPart(part + 1); },
  pprev() { goPart(part - 1); },
  fgo(d) { st.f.step = +d.i; save(); render(false); },
  fback() { if (st.f.step > 0) { st.f.step--; save(); render(false); } },
  fnext() { const f = st.f; if (f.step < 4) { f.step++; f.max = Math.max(f.max || 0, f.step); save(); render(false); } else { if (!f.done) { f.done = true; f.doneAt = today(); } save(); toast("Foundation complete"); location.hash = "case-" + C.cases[0].id; } },
  tgo(d) { const t = tst(); t.step = +d.i; save(); render(false); },
  tback() { const t = tst(); if (t.step > 0) { t.step--; save(); render(false); } },
  tnext() { const t = tst(); if (t.step < 2) { t.step++; t.max = Math.max(t.max || 0, t.step); save(); render(false); } else { if (!t.done) { t.done = true; t.doneAt = today(); } save(); toast("Attendance team module complete"); location.hash = "plan"; } },
  seat(d) { const t = tst(); t.seats[d.i] = !t.seats[d.i]; save(); render(true); },
  agendacopy() { const t = tst(); copyText(["Attendance Meeting (practice)", "", "ACTION ITEMS"].concat(teamTasks(t).map(k => "- " + k.join(" | "))).join("\n")); },
  agcopy() { copyText(agendaText(st.kit.agenda)); },
  agadd() { st.kit.agenda.items.push(["", "", ""]); save(); render(true); },
  agnew() { st.kit.agenda = { date: today(), who: "", items: [["", "", ""], ["", "", ""], ["", "", ""]], notes: {} }; save(); render(false); },
  rate(d) { st.f.r[d.i] = +d.j; save(); render(true); },
  selrate(d) { if (!st.f.sel) st.f.sel = {}; st.f.sel[d.k] = +d.j; save(); render(true); },
  cgo(d) { const k = curCase(); const s = cs(k.id); s.step = +d.i; save(); render(false); },
  cback() { const s = cs(curCase().id); if (s.step > 0) { s.step--; save(); render(false); } },
  cnext() { const k = curCase(), s = cs(k.id); if (s.step < 6) { s.step++; s.max = Math.max(s.max || 0, s.step); save(); render(false); } else { if (!s.done) { s.done = true; s.doneAt = today(); } save(); toast("Case " + k.n + " complete"); render(true); } },
  open(d) { const s = cs(d.id); const i = +d.i; if (!s.open.includes(i) && s.open.length < 3) s.open.push(i); save(); render(true); },
  diag(d) { const s = cs(d.id); s.diag = +d.i; if (s.first.diag === undefined) s.first.diag = +d.i; save(); render(true); },
  resp(d) { const s = cs(d.id); s.resp = +d.i; save(); render(true); },
  zoom(d) { const s = cs(d.id); s.zoom = +d.i; save(); render(true); },
  wsans(d) { if (!st.kit.wsCur) st.kit.wsCur = { ans: {}, date: today() }; const a = st.kit.wsCur.ans; a[d.k] = a[d.k] === d.v ? undefined : d.v; save(); render(true); },
  wssave() { const c = st.kit.wsCur || { ans: {} }; if (!c.date) c.date = today(); const copy = JSON.parse(JSON.stringify(c)); if (c._i !== undefined && st.kit.ws[c._i]) st.kit.ws[c._i] = copy; else { st.kit.ws.unshift(copy); c._i = 0; } save(); toast("Worksheet saved"); render(true); },
  wsnew() { st.kit.wsCur = { ans: {}, date: today() }; save(); render(false); },
  wsload(d) { st.kit.wsCur = JSON.parse(JSON.stringify(st.kit.ws[+d.i])); st.kit.wsCur._i = +d.i; save(); render(false); },
  wsdel(d) { st.kit.ws.splice(+d.i, 1); if (st.kit.wsCur) delete st.kit.wsCur._i; save(); render(true); },
  mapadd() { st.kit.map.push({ id: "", adult: "", q: [false, false, false, false] }); save(); render(true); const els = document.querySelectorAll("[id^=mid]"); if (els.length) els[els.length - 1].focus(); },
  mapq(d) { const r = st.kit.map[+d.i]; if (!r.q) r.q = []; r.q[+d.j] = !r.q[+d.j]; save(); render(true); },
  mapdel(d) { st.kit.map.splice(+d.i, 1); save(); render(true); },
  revadd() { st.kit.reviews.push({ name: "", start: today(), owner: "", cp: {} }); save(); render(true); },
  revfid(d) { const r = st.kit.reviews[+d.i]; r.cp = r.cp || {}; r.cp[d.n] = r.cp[d.n] || {}; r.cp[d.n].fid = r.cp[d.n].fid === d.v ? undefined : d.v; save(); render(true); },
  revdec(d) { const r = st.kit.reviews[+d.i]; r.cp = r.cp || {}; r.cp[d.n] = r.cp[d.n] || {}; r.cp[d.n].dec = r.cp[d.n].dec === d.v ? undefined : d.v; save(); render(true); },
  revdel(d) { st.kit.reviews.splice(+d.i, 1); save(); render(true); },
  lettercopy() { copyText(letterText().join("\n\n")); },
  usesample(d, el) {
    const k = d.f; const cur = k === "adultsel" ? (st.plan.adultsel ?? st.f.selGoal ?? "") : (st.plan[k] || "");
    if (cur.trim() && !el.dataset.confirm) { el.dataset.confirm = "1"; el.textContent = "Replace what you wrote? Click again"; return; }
    st.plan[k] = C.planSample.f[k][0]; save(); render(true); toast("Sample added. Make it yours.");
    const fld = document.getElementById("pf" + k); if (fld) fld.focus();
  },
  plansave() { st.planDone = true; st.planAt = today(); save(); toast("Team plan saved"); render(true); },
  plancopy() { copyText(planText()); },
  reccopy() { const rec = record(); copyText(["Strive for 5 Professional Learning — completion record", (st.name || "") + " · " + C.roles[st.role || "teacher"].name + (st.school ? " · " + st.school : ""), "Completed: Foundation, Cases 1–4, Attendance team, Team Plan", "Diagnostic record: " + C.causes.map((c, i) => c + " " + rec[i].right + "/" + rec[i].n).join(", "), "Focus condition: " + C.conditions[focusIdx()].name].join("\n")); },
  print() { doPrint(); },
  reset() { const b = document.querySelector("[data-act=reset]"); if (b.dataset.confirm) { st = fresh(); save(); toast("Progress reset"); location.hash = "home"; render(false); } else { b.dataset.confirm = "1"; b.textContent = "Click again to erase everything on this device"; } }
};
function curCase() { const r = route(); return C.cases.find(x => "case-" + x.id === r); }
document.addEventListener("click", e => {
  const t = e.target.closest("[data-act]"); if (!t || t.disabled) return;
  const fn = act[t.dataset.act]; if (fn) { e.preventDefault(); fn(t.dataset, t); }
});
document.addEventListener("input", e => {
  const t = e.target; const path = t.dataset && t.dataset.kit; if (!path) return;
  if (path === "name" || path === "school" || path.startsWith("f.")) setPath(path, t.value);
  else if (path.startsWith("t.")) { tst(); setPath(path, t.value); }
  else if (path.startsWith("plan.")) setPath(path, t.value);
  else if (path.startsWith("wsCur.")) { if (!st.kit.wsCur) st.kit.wsCur = { ans: {}, date: today() }; setPath("kit." + path, t.value); }
  else setPath("kit." + path, t.value);
  clearTimeout(saveTimer); saveTimer = setTimeout(() => save(), 250);
  if (path.startsWith("calc.")) { const o = document.getElementById("calcOut"); if (o) o.innerHTML = calcOut(); }
  if (path.startsWith("letter.")) { const o = document.getElementById("letterOut"); if (o) o.innerHTML = letterText().map(p => `<p>${esc(p)}</p>`).join(""); }
  if (path.startsWith("plan.")) { const r = planReady(); const btn = document.querySelector("[data-act=plansave]"); if (btn) btn.disabled = !r; const h = document.getElementById("planHint"); if (h) h.textContent = r ? "Ready. Saving marks the palm of your hand complete." : "Fill in the pattern, root cause, Tier 1 and Tier 2 moves, owner and measure to save."; if (st.planDone) save(true); }
  if (path === "name") { const n = document.getElementById("certName"); if (n) n.textContent = t.value || "Your name"; }
});
document.addEventListener("change", e => {
  if (e.target.id === "schoolpick") { st.dataSchool = e.target.value; save(); render(true); const el = document.getElementById("mybuilding"); if (el && e.target.value) el.scrollIntoView({ block: "start" }); return; }
  const t = e.target; if (t.tagName === "SELECT" && t.dataset.kit === "plan.cond") render(true);
});

if (route() === "learn") location.hash = nextStep().hash;
render(false);
}
