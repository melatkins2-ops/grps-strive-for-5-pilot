/* Strive for Less Than 5: systems layer (Dec 2026).
   Home: the tiered foundation with the six Tier 1 practices and a "how strong is ours?" check.
   Team Room: the monthly cycle (1 Look schoolwide, 2 Strengthen Tier 1, 3 Target groups, 4 Individual plans).
   Ratings and the monthly move are saved only in this browser. */
(function () {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (v) => String(v == null ? '' : v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* storage blocked */ } }
  };
  const toast = (m) => { if (window.S5 && S5.toast) S5.toast(m); };

  /* The six Tier 1 practices: the Playbook's five universal strategies (Attendance Works)
     plus positive conditions for learning. Owners follow the April 2026 escalation framework. */
  const TIER1 = [
    { k: 'conditions', name: 'Positive conditions for learning', short: 'Safe, welcoming, engaging',
      why: 'When school is engaging, supportive, welcoming and culturally responsive, scholars want to come and families help them get there, even when there are hurdles.',
      looks: ['Physical and emotional health and safety', 'Belonging, connection and support: every scholar has an adult who notices when they\'re gone', 'Academic challenge and engagement', 'Adult and scholar wellness'],
      owner: 'Principal leads; every adult contributes',
      check: 'Every scholar is connected to a caring adult who notices absences',
      go: [['Positive conditions (Playbook p. 8)', '#ch/1/conditions'], ['SEL', '#ch/2/sel'], ['Restorative practices', '#ch/2/restorative']] },
    { k: 'recognize', name: 'Recognize good and improved attendance', short: 'Celebrate progress',
      why: 'Recognition builds a culture where attendance matters. Celebrating improvement includes the scholars who need it most; perfect-attendance awards leave them out.',
      looks: ['Improvement is celebrated, not only perfect attendance', 'The Strive for 5 grade-level challenge runs every month', 'Recognition is part of PBIS+ celebrations'],
      owner: 'Attendance Team, with teachers',
      check: 'Good and improved attendance are celebrated every month',
      go: [['Run the grade-level challenge', '#team/2'], ['Strive for Less Than 5', '#ch/1/strive']] },
    { k: 'engage', name: 'Engage scholars and families', short: 'Every day counts',
      why: 'Many families don\'t know that two days a month adds up to chronic absence. A warm, steady message and real relationships change that.',
      looks: ['Families hear why every day counts early in the year and throughout it', 'Scholars hear "we missed you" when they come back', 'Family events and FACE partnerships build trust'],
      owner: 'Teachers and FSS, with FACE',
      check: 'Families hear a clear, positive "every day counts" message all year',
      go: [['Family & community engagement', '#ch/4/face'], ['Family page (English & Español)', '#families']] },
    { k: 'data', name: 'Monitor attendance data', short: 'Monthly team review',
      why: 'A team that looks at the whole school every month spots patterns early, by grade, group or time of year, before they become hundreds of individual cases.',
      looks: ['The Attendance Team meets at least monthly', 'Rates are reviewed by grade and subgroup, not only by scholar', 'The team watches trends and who is close to 10%'],
      owner: 'Attendance Team; Principal protects the time',
      check: 'The Attendance Team meets monthly and reviews data by grade and subgroup',
      go: [['Look schoolwide (Team Room step 1)', '#team/1'], ['Synergy reports', '#ch/5/synergy']] },
    { k: 'outreach', name: 'Early, personalized outreach', short: 'Same-day contact',
      why: 'A quick, caring contact after an absence tells scholars and families someone noticed, and surfaces barriers while they are still small.',
      looks: ['Families are contacted the same day about unverified absences', 'Teachers make a positive call after consecutive absences', 'FSS reaches out early to families likely to need support'],
      owner: 'Teachers, Secretary and FSS',
      check: 'Every absence gets a same-day, personal contact',
      go: [['Caring conversation guide', 'tools/Caring_Conversation_Guide.md'], ['Handouts for Attendance Teams', '#ch/6/handouts']] },
    { k: 'barriers', name: 'Schoolwide response to barriers', short: 'Fix shared barriers',
      why: 'When many scholars share a barrier, like rides, illness, housing or mornings, one program reaches all of them faster than many individual plans.',
      looks: ['The team looks for barriers many scholars share', 'Shared barriers get a program, such as a walking school bus or Parent University', 'KSSN and community partners help where there is a KSSN school'],
      owner: 'Attendance Team with KSSN, FSS and partners',
      check: 'Common barriers get a schoolwide fix, not only individual plans',
      go: [['Target groups (Team Room step 3)', '#team/3'], ['Root causes', '#ch/6/roots']] }
  ];
  const RATE = [['yes', 'In place'], ['partly', 'Partly'], ['no', 'Not yet']];
  const ratings = () => store.get('s5_tier1', {});
  function setRating(k, v) { const r = ratings(); if (r[k] === v) delete r[k]; else r[k] = v; store.set('s5_tier1', r); }
  const move = () => store.get('s5_t1move', null);
  const sel = { home: store.get('s5_t1sel', null) };

  function suggestion() {
    const r = ratings();
    return TIER1.find((p) => r[p.k] === 'no') || TIER1.find((p) => r[p.k] === 'partly') || TIER1.find((p) => !r[p.k]) || null;
  }
  function rateSeg(p, scope) {
    const r = ratings()[p.k];
    return `<div class="seg rate" role="radiogroup" aria-label="How strong is ours: ${esc(p.name)}">${RATE.map(([v, l]) => `<label><input type="radio" name="r-${scope}-${p.k}" value="${v}" data-rate="${p.k}" ${r === v ? 'checked' : ''}><span>${l}</span></label>`).join('')}</div>`;
  }
  function summaryLine() {
    const r = ratings(); const n = { yes: 0, partly: 0, no: 0 }; Object.values(r).forEach((v) => { if (n[v] != null) n[v]++; });
    const rated = n.yes + n.partly + n.no;
    return { n, rated, text: rated ? `${n.yes} in place · ${n.partly} partly · ${n.no} not yet${rated < TIER1.length ? ` · ${TIER1.length - rated} not rated` : ''}` : 'Not rated yet' };
  }

  /* ---------- Home ---------- */
  function renderHome() {
    const host = $('#pyr'); if (!host) return;
    const r = ratings();
    host.innerHTML = `
      <a class="lay l3" href="#support"><b>Tier 3 · Intensive</b><span>20%+ absent · FSS and the Attendance Team · individualized plans</span></a>
      <a class="lay l2" href="#team/3"><b>Tier 2 · Targeted</b><span>10–19% absent · Attendance Team · groups first, then matched plans</span></a>
      <div class="lay l1"><div class="l1-head"><b>Tier 1 · Foundation</b><span>Every scholar, every day · all school staff</span></div>
        <div class="t1-grid">${TIER1.map((p, i) => `<button type="button" class="t1tile ${sel.home === p.k ? 'on' : ''}" data-t1="${p.k}" aria-pressed="${sel.home === p.k}"><i class="dot ${r[p.k] ? 'r-' + r[p.k] : ''}" aria-hidden="true"></i><b>${esc(p.name)}</b><span>${r[p.k] ? esc(RATE.find((x) => x[0] === r[p.k])[1]) : esc(p.short)}</span></button>`).join('')}</div>
      </div>`;
    renderDetail();
    const s = summaryLine(), sug = suggestion(), m = move();
    $('#t1Sum').innerHTML = `<div><p class="eyebrow">Your school's foundation</p><p class="sum-line">${esc(s.text)}</p>${m ? `<p class="small">This month's schoolwide move: <b>${esc((TIER1.find((p) => p.k === m.k) || {}).name || '')}</b>${m.owner ? ' · ' + esc(m.owner) : ''}</p>` : sug && s.rated ? `<p class="small">Suggested focus: <b>${esc(sug.name)}</b></p>` : '<p class="small">Rate each practice with your team to find your next schoolwide move.</p>'}</div>
      <a class="btn orange" href="#team/2">${m ? 'Review in the Team Room' : 'Choose this month\'s move'} →</a>`;
  }
  function renderDetail() {
    const box = $('#t1Detail'); if (!box) return;
    const p = TIER1.find((x) => x.k === sel.home);
    if (!p) { box.innerHTML = ''; box.hidden = true; return; }
    box.hidden = false;
    box.innerHTML = `<div class="spread"><h3>${esc(p.name)}</h3><button type="button" class="link-btn" data-t1close>Close</button></div>
      <p>${esc(p.why)}</p>
      <div class="t1-cols"><div><p class="eyebrow">What it looks like</p><ul>${p.looks.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>
        <div><p class="eyebrow">Who owns it</p><p>${esc(p.owner)}</p><p class="eyebrow" style="margin-top:14px">How strong is ours?</p><p class="small" style="margin:0 0 6px">${esc(p.check)}</p>${rateSeg(p, 'home')}</div></div>
      <div class="readmore">${p.go.map(([l, h]) => `<a href="${esc(h)}"${/\.md$/.test(h) ? ' download' : ''}>${esc(l)}</a>`).join('')}</div>`;
  }

  /* ---------- Team Room cycle ---------- */
  let step = 1;
  function cycStatus() {
    const sch = window.S5 && S5.scholars ? S5.scholars() : [];
    const chronic = sch.length ? Math.round(sch.filter((s) => s.pct >= 10).length / sch.length * 1000) / 10 : null;
    const m = move(), s = summaryLine(), due = window.S5 && S5.dueList ? S5.dueList().length : 0;
    const grp = groupStats(sch).filter((g) => g.rate >= 30).length;
    return [
      chronic == null ? 'Load your export' : `${chronic}% chronically absent`,
      m ? 'Move: ' + ((TIER1.find((p) => p.k === m.k) || {}).short || 'chosen') : s.rated ? `${s.rated} of ${TIER1.length} rated · choose a move` : 'Rate and choose a move',
      chronic == null ? 'Needs step 1 data' : grp ? `${grp} group${grp === 1 ? '' : 's'} at 30%+` : 'Groups and early warning',
      due ? `${due} review${due === 1 ? '' : 's'} due` : 'Tier 2 and 3 plans'
    ];
  }
  const CYC = [['Look schoolwide', 'The whole school'], ['Strengthen Tier 1', 'Every scholar'], ['Target groups', 'Grades and groups'], ['Individual plans', 'Tier 2 and 3']];
  function renderCycle() {
    const nav = $('#cycNav'); if (!nav) return;
    const st = cycStatus();
    nav.innerHTML = CYC.map(([t, w], i) => `<button type="button" data-cyc="${i + 1}" aria-current="${step === i + 1 ? 'step' : 'false'}"><em>${i + 1}</em><b>${t}</b><span>${w}</span><small>${esc(st[i])}</small></button>`).join('');
  }
  function team(n) {
    if (n != null && n !== '') { const v = Number(n); if (v >= 1 && v <= 4) step = v; }
    if (!$('#cycNav')) return;
    renderCycle();
    $$('.cyc-panel').forEach((p) => { p.hidden = Number(p.dataset.panel) !== step; });
    if (step === 2) renderStep2();
    if (step === 3) renderStep3();
    const sch = window.S5 && S5.scholars ? S5.scholars() : [];
    const p1 = $('#p1Next'); if (p1) p1.hidden = !sch.length;
  }

  function renderStep2() {
    const r = ratings(), m = move(), sug = suggestion();
    $('#t1Check').innerHTML = `<div class="card"><div class="spread"><h3>How strong is our foundation?</h3><span class="muted small">${esc(summaryLine().text)}</span></div>
      <p class="muted small" style="margin-top:0">Rate each practice together. Saved on this device.</p>
      ${TIER1.map((p) => `<div class="chk-row"><div><b>${esc(p.name)}</b><span>${esc(p.check)}</span><details class="t1-more"><summary>What it looks like · who owns it</summary><p>${esc(p.why)}</p><ul>${p.looks.map((x) => `<li>${esc(x)}</li>`).join('')}</ul><p><b>Owner:</b> ${esc(p.owner)}</p><div class="readmore">${p.go.map(([l, h]) => `<a href="${esc(h)}"${/\.md$/.test(h) ? ' download' : ''}>${esc(l)}</a>`).join('')}</div></details></div>${rateSeg(p, 'team')}</div>`).join('')}</div>`;
    const pick = m ? m.k : (sug ? sug.k : TIER1[0].k);
    const mp = m && TIER1.find((p) => p.k === m.k);
    $('#t1Move').innerHTML = m && !m.editing ? `<div class="move-card"><p class="eyebrow">This month's schoolwide move</p><h3>${esc(mp ? mp.name : '')}</h3>
        ${m.what ? `<p>${esc(m.what)}</p>` : ''}<p class="small">${m.owner ? `<b>Owner:</b> ${esc(m.owner)} · ` : ''}${m.check ? `<b>Check at:</b> ${esc(niceDate(m.check))}` : ''}</p>
        <div class="row"><button class="btn secondary small" type="button" id="mvEdit">Edit</button><button class="btn secondary small" type="button" id="mvDone">Done: choose next month's move</button></div></div>`
      : `<div class="card move-form"><h3>Choose one schoolwide move for this month</h3>${sug && !m ? `<p class="muted small">Suggested from your ratings: <b>${esc(sug.name)}</b>.</p>` : ''}
        <div class="grid g2">
          <div><label class="field" for="mvK">Tier 1 practice</label><select class="input" id="mvK">${TIER1.map((p) => `<option value="${p.k}" ${p.k === pick ? 'selected' : ''}>${esc(p.name)}${r[p.k] ? ' (' + RATE.find((x) => x[0] === r[p.k])[1].toLowerCase() + ')' : ''}</option>`).join('')}</select></div>
          <div><label class="field" for="mvOwner">Owner</label><input class="input" id="mvOwner" value="${esc(m ? m.owner : '')}" placeholder="Name or role, like Principal or 3rd-grade team"></div>
          <div style="grid-column:1/-1"><label class="field" for="mvWhat">What we'll do</label><input class="input" id="mvWhat" value="${esc(m ? m.what : '')}" placeholder="Same-day calls for every unverified absence, starting Monday"></div>
          <div><label class="field" for="mvCheck">Check progress at</label><input class="input" id="mvCheck" type="date" value="${esc(m ? m.check : nextMonth())}"></div>
        </div><p class="hint" id="mvLooks"></p><div class="row" style="margin-top:12px"><button class="btn orange" type="button" id="mvSave">Save this month's move</button>${m ? '<button class="btn ghost" type="button" id="mvCancel">Cancel</button>' : ''}</div></div>`;
    const looks = () => { const p = TIER1.find((x) => x.k === $('#mvK').value); $('#mvLooks').textContent = p ? 'Looks like: ' + p.looks.join('; ') + '.' : ''; };
    if ($('#mvK')) { $('#mvK').onchange = looks; looks(); }
    if ($('#mvSave')) $('#mvSave').onclick = () => {
      const v = { k: $('#mvK').value, owner: $('#mvOwner').value.trim(), what: $('#mvWhat').value.trim(), check: $('#mvCheck').value, saved: new Date().toISOString().slice(0, 10) };
      if (!v.what) { $('#mvWhat').focus(); toast('Add what the school will do.'); return; }
      store.set('s5_t1move', v); renderStep2(); renderCycle(); toast('Schoolwide move saved');
    };
    if ($('#mvCancel')) $('#mvCancel').onclick = () => { const x = move(); delete x.editing; store.set('s5_t1move', x); renderStep2(); };
    if ($('#mvEdit')) $('#mvEdit').onclick = () => { store.set('s5_t1move', Object.assign(move(), { editing: true })); renderStep2(); };
    if ($('#mvDone')) $('#mvDone').onclick = () => { const h = store.get('s5_t1history', []); h.unshift(move()); store.set('s5_t1history', h.slice(0, 24)); store.set('s5_t1move', null); renderStep2(); renderCycle(); toast('Move logged. Choose next month\'s move.'); };
  }
  const niceDate = (s) => { const [y, m, d] = String(s).split('-').map(Number); return y ? new Date(y, m - 1, d).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }) : s; };
  function nextMonth() { const d = new Date(); d.setDate(d.getDate() + 28); return d.toISOString().slice(0, 10); }

  function groupStats(sch) {
    if (!sch || !sch.length) return [];
    const out = [];
    [['grade', 'Grade'], ['school', 'School'], ['group', 'Group']].forEach(([key, label]) => {
      const g = {}; sch.forEach((s) => { if (s[key]) (g[s[key]] = g[s[key]] || []).push(s); });
      const keys = Object.keys(g); if (keys.length < 2) return;
      keys.forEach((k) => { const a = g[k]; if (a.length < 5) return; out.push({ label: `${label} ${k}`, n: a.length, chronic: a.filter((s) => s.pct >= 10).length, rate: Math.round(a.filter((s) => s.pct >= 10).length / a.length * 1000) / 10 }); });
    });
    return out.sort((a, b) => b.rate - a.rate);
  }
  const FIXES = [
    ['Transportation', 'Walking school bus, carpool matching, bus-stop check-ins'],
    ['Mornings and late arrival', 'Welcoming arrival routine, breakfast in the classroom, wake-up call program'],
    ['Illness and health', '"When to stay home" message to families, nurse or school-based health access'],
    ['A grade or class pattern', 'Grade-level challenge, class meetings, a caring adult for every scholar in that grade'],
    ['Mondays, Fridays and breaks', 'Family message before long weekends and breaks, Monday welcome-back routines'],
    ['Housing and basic needs', 'FSS and KSSN resource connections, McKinney-Vento support, food and clothing access']
  ];
  function renderStep3() {
    const sch = window.S5 && S5.scholars ? S5.scholars() : [];
    const fixes = `<div class="card section"><h3>Systemic fixes for shared patterns</h3><p class="muted small">Match the fix to the pattern you see. One program can reach a whole group at once.</p>
      <div class="fix-grid">${FIXES.map(([a, b]) => `<div><b>${esc(a)}</b><span>${esc(b)}</span></div>`).join('')}</div>
      <div class="readmore"><a href="#ch/6/roots">Root causes</a><a href="#ch/6/align">Align interventions to reasons</a><a href="#library">Find a resource</a></div></div>`;
    if (!sch.length) { $('#groupBox').innerHTML = `<div class="empty">Load your attendance export in step 1 to see which grades and groups are highest and who is close to crossing a tier line.<br><button class="btn orange" type="button" data-cyc="1" style="margin-top:12px">Go to step 1</button></div>${fixes}`; return; }
    const groups = groupStats(sch);
    const overall = Math.round(sch.filter((s) => s.pct >= 10).length / sch.length * 1000) / 10;
    const near10 = sch.filter((s) => s.pct >= 8 && s.pct < 10), near20 = sch.filter((s) => s.pct >= 18 && s.pct < 20).sort((a, b) => b.pct - a.pct);
    const top = groups.slice(0, 6);
    const max = Math.max(overall, ...top.map((g) => g.rate), 1);
    $('#groupBox').innerHTML = `<div class="grid g2">
      <div class="card"><h3>Where chronic absence is concentrated</h3><p class="muted small">Groups of 5 or more, highest first. School overall: <b>${overall}%</b>.</p>
        ${top.length ? `<div class="gbars">${top.map((g) => `<div class="gbar ${g.rate > overall ? 'hi' : ''}"><span>${esc(g.label)} <small>(${g.chronic} of ${g.n})</small></span><span class="trk"><i style="width:${g.rate / max * 100}%"></i><u style="left:${overall / max * 100}%" title="School overall"></u></span><b>${g.rate}%</b></div>`).join('')}</div><p class="hint">The line marks the school overall. Groups above it are where a group-level fix pays off most.</p>` : '<p class="muted">Add a grade, school or group column to your export to compare groups.</p>'}</div>
      <div class="card"><h3>Early warning</h3>
        <div class="ew"><b>${near10.length}</b><span>scholars at 8–9.9% absent. <b>Tier 1 outreach now</b> keeps them from becoming chronically absent.</span></div>
        <div class="ew"><b>${near20.length}</b><span>scholars at 18–19.9%, close to Tier 3. Check that each has a working plan.</span></div>
        ${near20.length ? `<div class="cusp-list">${near20.slice(0, 6).map((s) => `<div><span>${esc(s.label)}${s.grade ? ' · Grade ' + esc(s.grade) : ''} · <em>${s.pct}%</em></span><button class="btn secondary small" type="button" data-start="${esc(s.label)}" data-pct="${s.pct}" data-school="${esc(s.school || '')}">Start a plan</button></div>`).join('')}</div>` : ''}
      </div></div>${fixes}`;
  }

  /* ---------- events ---------- */
  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-t1],[data-t1close],[data-cyc]');
    if (!t) return;
    if (t.dataset.t1 !== undefined) { sel.home = sel.home === t.dataset.t1 ? null : t.dataset.t1; store.set('s5_t1sel', sel.home); renderHome(); const d = $('#t1Detail'); if (sel.home && d && window.innerWidth < 900) d.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }
    else if (t.dataset.t1close !== undefined) { sel.home = null; store.set('s5_t1sel', null); renderHome(); }
    else if (t.dataset.cyc) { e.preventDefault(); const n = Number(t.dataset.cyc); if (location.hash !== '#team/' + n) history.replaceState(null, '', '#team/' + n); team(n); const b = $('#cycNav'); if (b && window.scrollY > b.getBoundingClientRect().top + window.scrollY) b.scrollIntoView({ block: 'start' }); }
  });
  document.addEventListener('change', (e) => {
    const t = e.target.closest('[data-rate]'); if (!t) return;
    setRating(t.dataset.rate, t.value);
    if ($('#view-home.active')) renderHome();
    if ($('#view-team.active')) { renderStep2(); renderCycle(); }
  });
  // Clicking the checked rating again clears it.
  document.addEventListener('click', (e) => {
    const lab = e.target.closest('.seg.rate label'); if (!lab) return;
    const inp = lab.querySelector('input'); if (inp && inp.checked) { e.preventDefault(); setRating(inp.dataset.rate, inp.value); if ($('#view-home.active')) renderHome(); if ($('#view-team.active')) { renderStep2(); renderCycle(); } }
  });

  window.SYS = { home: renderHome, team, dataChanged() { if ($('#view-team.active')) team(); }, tier1: TIER1 };
})();
