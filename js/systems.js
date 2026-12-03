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
    const f = typeof talkFocus === 'function' ? talkFocus(talk()) : null;
    if (f && !f.keep) { const p = TIER1.find((x) => x.k === f.k); if (p && r[p.k] !== 'yes') return p; }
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

  /* ---------- Step 1: guided data talk (reports stay in Synergy) ---------- */
  const mKey = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0'); };
  const prevKey = () => { const d = new Date(); d.setDate(1); d.setMonth(d.getMonth() - 1); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0'); };
  const talks = () => store.get('s5_talk', {});
  const talk = () => talks()[mKey()] || {};
  function setTalk(k, v) { const all = talks(), t = all[mKey()] || {}; if (t[k] === v) delete t[k]; else t[k] = v; all[mKey()] = t; store.set('s5_talk', all); }
  const TALK = [
    { k: 'rate', q: 'What share of your scholars are chronically absent?', how: 'U-CHRON 028 (Cumulative CA Status): add Moderate and Severe chronic, then divide by all scholars.', reps: ['U-CHRON-028'],
      opts: [['low', 'Under 20%'], ['mid', '20–39%'], ['high', '40% or more']],
      say: {
        low: ['Tier 1 is mostly working.', 'Keep it strong, and use early, personal outreach so scholars close to 10% don\'t cross it.', 'outreach'],
        mid: ['A large group is missing school.', 'Strengthen one Tier 1 practice schoolwide before adding more individual plans. Individual plans alone can\'t reach this many scholars.', 'engage'],
        high: ['Chronic absence is the norm here, not the exception.', 'Only schoolwide change will move this number: positive conditions for learning, a steady family message and recognition. Keep Tier 2 and 3 plans for those who need them most.', 'conditions'] } },
    { k: 'where', q: 'Where is it highest?', how: 'U-CHRON 032 (Chronic by Section) shows the share at risk or satisfactory in each section. Compare grades and classrooms.', reps: ['U-CHRON-032'],
      opts: [['stand', 'One or two grades or sections stand out'], ['even', 'It\'s spread across the school'], ['unsure', 'Not sure yet']],
      say: {
        stand: ['Target the group, not only the scholars.', 'Plan a group fix for the grades or sections that stand out in step 3: a grade-level challenge, a caring adult for every scholar in that grade, or a fix for a shared barrier.', null],
        even: ['It\'s a schoolwide pattern.', 'Put your energy into this month\'s Tier 1 move so every classroom does it.', null],
        unsure: ['Run U-CHRON 032 before the meeting.', 'It shows which sections have the most scholars at risk, so the team can see where to aim.', null] } },
    { k: 'trend', q: 'Compared with last month, is it better or worse?', how: 'U-CHRON 031 (Chronic DATT) tracks school and district rates over time.', reps: ['U-CHRON-031'],
      opts: [['better', 'Better'], ['same', 'About the same'], ['worse', 'Worse'], ['first', 'First month we\'re checking']],
      say: {
        better: ['Something is working.', 'Keep last month\'s schoolwide move going and recognize the progress with staff and scholars.', 'keep'],
        same: ['No change yet.', 'Check whether last month\'s move actually happened in every classroom. If it did, adjust it or choose a different practice.', null],
        worse: ['It\'s slipping.', 'Look at the calendar: breaks, half days and illness season pull attendance down. Choose a move that fits this time of year, like a before-break family message.', 'engage'],
        first: ['This is your starting point.', 'Write today\'s rate on the meeting notes. Next month you\'ll compare.', null] } },
    { k: 'near', q: 'Who is close to becoming chronically absent?', how: '', reps: ['ATD406', 'ATP405'],
      opts: [['done', 'List pulled and each scholar has an adult assigned'], ['todo', 'Not yet']],
      say: {
        done: ['Good. That\'s Tier 1 outreach.', 'Each adult makes a personal, caring contact this week: "We missed you. Is everything OK?" Check back at the next meeting.', null],
        todo: ['Pull the list before you leave the meeting.', 'Run it in Synergy, then give each scholar one adult who will reach out this week. Names stay in Synergy.', null] } }
  ];
  function nearHow() {
    const days = window.S5 && S5.schoolDays ? S5.schoolDays() : 0;
    const n = days ? Math.max(2, Math.floor(days * 0.08)) : 0;
    return `In Synergy, run <b>ATD406</b> (daily attendance, K–8) or <b>ATP405</b> (period attendance, 6–12), Student List by Attendance.${n ? ` With ${days} school days so far, set the minimum absence count to <b>${n}</b>: that finds scholars at about 8% who are close to 10%.` : ''}`;
  }
  function talkFocus(t) {
    const fromRate = t.rate ? TALK[0].say[t.rate][2] : null, fromTrend = t.trend ? TALK[2].say[t.trend][2] : null;
    const mv = move();
    if (fromTrend === 'keep' && mv) return { keep: true, k: mv.k };
    const k = fromTrend && fromTrend !== 'keep' ? fromTrend : fromRate;
    return k ? { k } : null;
  }
  function renderStep1() {
    const box = $('#talkBox'); if (!box) return;
    const t = talk(), last = talks()[prevKey()] || {}, mv = move();
    const repChip = (c) => { const r = SYN_INDEX[c]; return `<span class="rep"><b>${esc(c.replace('U-CHRON-', 'U-CHRON '))}</b>${r ? ' ' + esc(r) : ''}</span>`; };
    const answered = TALK.filter((x) => t[x.k]).length;
    const f = talkFocus(t), fp = f && TIER1.find((p) => p.k === f.k);
    box.innerHTML = `<div class="talk-open"><span class="muted">Open in Synergy:</span>${['U-CHRON-028', 'U-CHRON-032', 'U-CHRON-031', 'ATD406', 'ATP405'].map(repChip).join('')}<a href="#ch/5/synergy">Report guide</a></div>
      <ol class="talk">${TALK.map((x, i) => { const a = t[x.k], s = a ? x.say[a] : null, lastA = last[x.k] ? (x.opts.find((o) => o[0] === last[x.k]) || [])[1] : '';
        return `<li class="tq ${a ? 'answered' : ''}"><div class="tq-num">${i + 1}</div><div class="tq-body"><h3>${esc(x.q)}</h3><p class="how">${x.k === 'near' ? nearHow() : esc(x.how)}</p>
          ${x.k === 'trend' && lastA ? `<p class="small muted">Last month your team said: <b>${esc((TALK[0].opts.find((o) => o[0] === last.rate) || [])[1] || lastA)}</b>${mv ? `, and chose <b>${esc((TIER1.find((p) => p.k === mv.k) || {}).name || '')}</b>` : ''}.</p>` : ''}
          <div class="seg talk-seg" role="radiogroup" aria-label="${esc(x.q)}">${x.opts.map(([v, l]) => `<label><input type="radio" name="talk-${x.k}" value="${v}" data-talk="${x.k}" ${a === v ? 'checked' : ''}><span>${esc(l)}</span></label>`).join('')}</div>
          ${s ? `<div class="tq-say"><b>${esc(s[0])}</b> ${esc(s[1])}${x.k === 'where' && a === 'stand' ? ' <a href="#team/3">Plan the group fix →</a>' : ''}</div>` : ''}</div></li>`; }).join('')}</ol>
      <div class="talk-sum ${answered === TALK.length ? 'ready' : ''}"><div><p class="eyebrow">This month's read · ${answered} of ${TALK.length} answered</p>
        ${f ? (f.keep ? `<p><b>Keep going with ${esc(fp ? fp.name : 'last month\'s move')}.</b> It's working; confirm it's happening in every classroom.</p>` : `<p>Suggested Tier 1 focus: <b>${esc(fp ? fp.name : '')}</b>. ${fp ? esc(fp.why) : ''}</p>`) : '<p>Answer the questions to get a suggested focus.</p>'}</div>
        <button type="button" class="btn orange" data-cyc="2">Next: choose this month's move →</button></div>
      <p class="hint">Answers are saved on this device by month, so next month's meeting can compare. Reports with names stay in Synergy.</p>`;
  }
  const SYN_INDEX = { 'U-CHRON-028': 'Cumulative CA Status', 'U-CHRON-032': 'Chronic by Section', 'U-CHRON-031': 'Chronic DATT', 'ATD406': 'Student List by Attendance (daily)', 'ATP405': 'Student List by Attendance (period)' };

  /* ---------- Team Room cycle ---------- */
  let step = 1;
  function cycStatus() {
    const sch = window.S5 && S5.scholars ? S5.scholars() : [];
    const chronic = sch.length ? Math.round(sch.filter((s) => s.pct >= 10).length / sch.length * 1000) / 10 : null;
    const m = move(), s = summaryLine(), due = window.S5 && S5.dueList ? S5.dueList().length : 0;
    const grp = groupStats(sch).filter((g) => g.rate >= 30).length;
    return [
      (() => { const t = talk(), n = TALK.filter((x) => t[x.k]).length; return n ? (t.rate ? (TALK[0].opts.find((o) => o[0] === t.rate) || [])[1] + ' chronic' : n + ' of 4 answered') : '10-minute data talk'; })(),
      m ? 'Move: ' + ((TIER1.find((p) => p.k === m.k) || {}).short || 'chosen') : s.rated ? `${s.rated} of ${TIER1.length} rated · choose a move` : 'Rate and choose a move',
      talk().where === 'stand' ? 'Grades stand out: plan a fix' : 'Groups and early warning',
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
    if (step === 1) renderStep1();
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
      : `<div class="card move-form"><h3>Choose one schoolwide move for this month</h3>${sug && !m ? `<p class="muted small">Suggested from your ${Object.keys(ratings()).length ? 'ratings and ' : ''}step 1 data talk: <b>${esc(sug.name)}</b>.</p>` : ''}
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
    if (!sch.length) { const t = talk();
      $('#groupBox').innerHTML = `<div class="grid g2"><div class="card"><h3>Where to aim</h3>${t.where === 'stand' ? '<p>Your team said <b>one or two grades or sections stand out</b>. Name them in the meeting (from U-CHRON 032) and choose one group fix below for each.</p>' : t.where === 'even' ? '<p>Your team said chronic absence is <b>spread across the school</b>. Keep the focus on this month\'s Tier 1 move; use a group fix only where a shared barrier shows up.</p>' : '<p>Run <b>U-CHRON 032</b> (Chronic by Section) to see which sections have the most scholars at risk, then answer question 2 in step 1.</p>'}<p class="hint">Patterns show where to look, not why. Ask scholars and families before choosing a fix.</p></div>
        <div class="card"><h3>Early warning</h3><p>Scholars close to 10% get <b>Tier 1 outreach now</b>: one adult, one caring contact this week.</p><p>${nearHow()}</p><p class="small muted">${t.near === 'done' ? 'Your team has pulled the list and assigned adults this month.' : 'Not pulled yet this month.'} Names stay in Synergy.</p></div></div>${fixes}`; return; }
    const groups = groupStats(sch);
    const overall = Math.round(sch.filter((s) => s.pct >= 10).length / sch.length * 1000) / 10;
    const atRisk = sch.filter((s) => s.pct >= 5 && s.pct < 10), sev = sch.filter((s) => s.pct >= 20);
    const top = groups.slice(0, 6);
    const max = Math.max(overall, ...top.map((g) => g.rate), 1);
    $('#groupBox').innerHTML = `<div class="grid g2">
      <div class="card"><h3>Where chronic absence is concentrated</h3><p class="muted small">Groups of 5 or more, highest first. School overall: <b>${overall}%</b>.</p>
        ${top.length ? `<div class="gbars">${top.map((g) => `<div class="gbar ${g.rate > overall ? 'hi' : ''}"><span>${esc(g.label)} <small>(${g.chronic} of ${g.n})</small></span><span class="trk"><i style="width:${g.rate / max * 100}%"></i><u style="left:${overall / max * 100}%" title="School overall"></u></span><b>${g.rate}%</b></div>`).join('')}</div><p class="hint">The line marks the school overall. Groups above it are where a group-level fix pays off most.</p>` : '<p class="muted">Add a grade, school or group column to your export to compare groups.</p>'}</div>
      <div class="card"><h3>Early warning</h3>
        <div class="ew"><b>${atRisk.length}</b><span>scholars <b>at risk</b> (5–9.9% absent). Tier 1 outreach now keeps them from becoming chronically absent.</span></div>
        <div class="ew"><b>${sev.length}</b><span>scholars in <b>severe chronic absence</b> (20%+). Check that each has a working plan.</span></div>
        <p class="hint">To see who they are, run <b>ATD406</b> (daily, K–8) or <b>ATP405</b> (period, 6–12) in Synergy, where access is protected. <a href="#ch/5/synergy">Report guide</a></p>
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
    const tk = e.target.closest('[data-talk]'); if (tk) { setTalk(tk.dataset.talk, tk.value); renderStep1(); renderCycle(); return; }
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
