/* Site-wide search: one box that finds Playbook sections, Tier 1 practices, tools,
   messages, interventions, lessons, calendar moments and pages. Opens from the
   header button or the "/" key. Nothing typed here is stored. */
(function () {
  'use strict';
  const $ = (s, r) => (r || document).querySelector(s);
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const strip = (h) => String(h || '').replace(/<[^>]+>/g, ' ').replace(/&[a-z]+;/g, ' ').replace(/\s+/g, ' ');
  const norm = (s) => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  const slug = (n) => n.replace(/\W+/g, '-').toLowerCase();

  const STOP = new Set('a an and are as at be by can do for from how i in is it me my of on or our the this to we what when where who why with you your'.split(' '));
  const SYN = { pcl: 'positive conditions for learning', climate: 'conditions', bus: 'transportation', ride: 'transportation', sick: 'illness', anxious: 'anxiety', spanish: 'espanol', letter: 'letters', text: 'message', calls: 'call', phone: 'call', kinder: 'kindergarten', k: 'kindergarten', mtss: 'tier', rewards: 'recognize', incentives: 'recognize', synergy: 'report' };

  const PAGES = [
    ['Home', 'Your duties by tier, tools and lessons', '#home'],
    ['Team meeting · Step 1: Look schoolwide', 'Ten-minute guided data talk', '#team/1'],
    ['Team meeting · Step 2: Strengthen Tier 1', 'Rate the foundation, choose a monthly move', '#team/2'],
    ['Team meeting · Step 3: Target groups', 'Group fixes for grades or sections that stand out', '#team/3'],
    ['Team meeting · Step 4: Escalate', 'Individual plans and the escalation framework', '#team/4'],
    ['Help a scholar: guided support', 'Walk through support for one scholar', '#support'],
    ['Practice cases', 'Try the steps on sample cases', '#practice'],
    ['Calendar', 'District dates and attendance moments for 2026-27', '#calendar'],
    ['Resources', 'All resources, guides and Playbook chapters', '#library'],
    ['Family message bank', 'Ready-to-send texts, emails and call scripts, English and Spanish', '#messages'],
    ['Intervention library', 'Step-by-step help for each barrier', '#interventions'],
    ['Synergy report guide', 'Which reports to run and what they show', '#ch/5/synergy'],
    ['Caring conversation guide', 'Five questions to ask, and what to write down', '#tool/caring'],
    ['Root cause interview guide', 'Find out why before choosing what to do', '#tool/root-cause'],
    ['FSS + KSSN: check who\'s already helping', 'What to do before you contact a family', '#tool/fss-kssn'],
    ['Attendance plan', 'Printable one-page plan', '#tool/plan'],
    ['Attendance Team meeting agenda', 'Printable agenda in cycle order', '#tool/agenda'],
    ['Families', 'Tips and handouts for families by age', '#families'],
    ['Strive for 5 Professional Learning', 'GRPS course: Positive Conditions for Learning, practice cases, field kit, team plan · opens in a new tab', 'https://grps-strive-for-5-pilot.netlify.app/']
  ];

  let IDX = null;
  function build() {
    const out = [];
    const add = (t, kind, sub, href, body, extra) => out.push(Object.assign({ t, kind, sub: sub || '', href, nt: norm(t), nb: norm((sub || '') + ' ' + (body || '')) }, extra || {}));
    PAGES.forEach((p) => add(p[0], /^http/.test(p[2]) ? 'Training' : 'Page', p[1], p[2], /^http/.test(p[2]) ? 'professional learning pd training course strive for 5 positive conditions for learning' : '', /^http/.test(p[2]) ? { ext: true } : null));
    if (window.SYS && SYS.tier1) SYS.tier1.forEach((p) => add(p.name, 'Tier 1 practice', p.short + ' · Schoolwide step 2', '#team/2', [p.why, (p.looks || []).join(' '), p.check, p.owner].join(' '), { t1: p.k }));
    if (window.PB && PB.chapters) PB.chapters.forEach((c) => c.secs.forEach((s) => add(s.t, 'Playbook', 'Ch. ' + c.n + ' · ' + c.title + (s.p ? ' · p. ' + s.p : ''), '#ch/' + c.n + '/' + s.id, strip(s.html))));
    if (window.SYS && SYS.res) { const R = SYS.res(); Object.keys(R).forEach((k) => { const r = R[k]; const l = r[3] && r[3][0]; if (!l) return; add(r[0], 'Tool · ' + r[1], r[2], l[1], '', { ext: !/^#/.test(l[1]) }); }); }
    if (typeof resources !== 'undefined' && Array.isArray(resources)) resources.forEach((r) => add(r.title, 'Practice guide', r.topic, null, [r.summary, (r.tags || []).join(' ')].join(' '), { open: r.title }));
    if (window.KIT && KIT.msgs) KIT.msgs.forEach((m) => add(m.t, 'Message', m.when, '#messages/' + m.id, m.en ? m.en.text : ''));
    if (typeof matcherNeeds !== 'undefined') { const seen = {}; Object.keys(matcherNeeds).forEach((root) => matcherNeeds[root].forEach((n) => { if (seen[n]) return; seen[n] = 1; const h = (window.KIT && KIT.how && KIT.how[n]) || {}; add(n, 'Intervention', h.why || root, '#interventions/' + slug(n), (h.steps || []).join(' ')); })); }
    if (window.ROLES && ROLES.lessonData) ROLES.lessonData.forEach((l) => add(l.t, 'Lesson', (l.min ? l.min + ' min · ' : '') + 'My role', '#learn/' + l.id, [l.idea, (l.do || []).join(' ')].join(' ')));
    if (window.ROLES && ROLES.moments) ROLES.moments.forEach((m) => { const d = m.d || m[0], t = m.t || m[2], tx = m.txt || m[3]; if (!t) return; const dt = new Date(d + 'T12:00'); add(t, 'Calendar', isNaN(dt) ? '' : dt.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }), '#calendar', tx); });
    // drop exact duplicates (same title and destination)
    const seen = new Set();
    return out.filter((x) => { const key = x.nt + '|' + (x.href || x.open); if (seen.has(key)) return false; seen.add(key); return true; });
  }

  function terms(q) {
    let n = norm(q).replace(/[^a-z0-9\s-]/g, ' ');
    Object.keys(SYN).forEach((k) => { n = n.replace(new RegExp('\\b' + k + '\\b', 'g'), k + ' ' + SYN[k]); });
    return Array.from(new Set(n.split(/\s+/).filter((w) => w.length > 1 && !STOP.has(w))));
  }
  const KIND_W = { 'Tier 1 practice': 6, Page: 5, Playbook: 4, Intervention: 3, Message: 3, Lesson: 2, 'Practice guide': 2, Calendar: 0 };
  function search(q) {
    if (!IDX) IDX = build();
    const phrase = norm(q).trim(), ws = terms(q);
    if (phrase.length < 2 || !ws.length) return [];
    const hits = [];
    IDX.forEach((x) => {
      let sc = 0, matched = 0;
      ws.forEach((w) => { const re = new RegExp('\\b' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')); const inT = re.test(x.nt), inB = re.test(x.nb); if (inT) sc += 10; else if (inB) sc += 2; if (inT || inB) matched++; });
      if (!matched) return;
      if (x.nt.includes(phrase)) sc += 40; else if (x.nb.includes(phrase)) sc += 12;
      if (x.nt === phrase) sc += 30;
      sc += matched === ws.length ? 8 : -6;
      sc += KIND_W[x.kind] || (x.kind.startsWith('Tool') ? 2 : 0);
      if (sc > 6) hits.push([sc, x]);
    });
    return hits.sort((a, b) => b[0] - a[0]).slice(0, 30).map((h) => h[1]);
  }

  /* ---------- UI ---------- */
  function mount() {
    const top = $('.top-in') || $('header .wrap') || $('header');
    if (!top || $('#srchBtn')) return;
    const btn = document.createElement('button');
    btn.type = 'button'; btn.id = 'srchBtn'; btn.className = 'srch-btn';
    btn.setAttribute('aria-label', 'Search the playbook'); btn.setAttribute('aria-haspopup', 'dialog');
    btn.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M15.5 15.5 21 21" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg><span>Search</span>';
    const nav = $('nav.tabs', top);
    if (nav && nav.nextSibling) top.insertBefore(btn, nav.nextSibling); else top.appendChild(btn);

    const dlg = document.createElement('div');
    dlg.id = 'srch'; dlg.className = 'srch'; dlg.hidden = true;
    dlg.setAttribute('role', 'dialog'); dlg.setAttribute('aria-modal', 'true'); dlg.setAttribute('aria-label', 'Search the playbook');
    dlg.innerHTML = `<div class="srch-panel">
      <div class="srch-bar"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M15.5 15.5 21 21" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <input id="srchQ" type="search" autocomplete="off" spellcheck="false" placeholder="Search everything: practices, chapters, tools, messages…" aria-label="Search" aria-controls="srchList">
        <button type="button" class="srch-x" id="srchClose" aria-label="Close search">Close</button></div>
      <div class="srch-body" id="srchList" role="listbox" aria-label="Results"></div></div>`;
    document.body.appendChild(dlg);

    const q = $('#srchQ'), list = $('#srchList');
    let sel = 0, cur = [], lastFocus = null;
    const SUGGEST = ['Positive conditions for learning', 'Transportation', 'Message to families', 'Recognize attendance', 'Synergy report', 'Spring slump', 'Escalation', 'Kindergarten'];
    function empty() { list.innerHTML = `<p class="srch-hint">Try:</p><div class="srch-sugg">${SUGGEST.map((s) => `<button type="button" data-sugg="${esc(s)}">${esc(s)}</button>`).join('')}</div>`; cur = []; }
    function draw() {
      const v = q.value.trim(); if (!v) return empty();
      cur = search(v); sel = 0;
      if (!cur.length) { list.innerHTML = `<p class="srch-hint">No matches for “${esc(v)}”. Try a shorter word, or <a href="#library" data-lib="${esc(v)}">search all resources</a>.</p>`; return; }
      list.innerHTML = cur.map((x, i) => `<a class="srch-hit${i === 0 ? ' on' : ''}" role="option" id="sh${i}" aria-selected="${i === 0}" data-i="${i}" href="${esc(x.href || '#library')}"${x.ext ? ' target="_blank" rel="noopener"' : ''}><span class="srch-kind">${esc(x.kind)}</span><b>${esc(x.t)}</b>${x.sub ? `<span class="srch-sub">${esc(x.sub)}</span>` : ''}</a>`).join('') + `<p class="srch-hint">${cur.length} result${cur.length === 1 ? '' : 's'} · ↑↓ to move, Enter to open</p>`;
      q.setAttribute('aria-activedescendant', 'sh0');
    }
    function mark() { list.querySelectorAll('.srch-hit').forEach((a, i) => { a.classList.toggle('on', i === sel); a.setAttribute('aria-selected', i === sel); }); const a = $('#sh' + sel); if (a) { a.scrollIntoView({ block: 'nearest' }); q.setAttribute('aria-activedescendant', 'sh' + sel); } }
    function open(seed) { lastFocus = document.activeElement; dlg.hidden = false; document.documentElement.classList.add('srch-open'); q.value = seed || q.value; draw(); setTimeout(() => { q.focus(); q.select(); }, 0); }
    function close() { dlg.hidden = true; document.documentElement.classList.remove('srch-open'); if (lastFocus && lastFocus.focus) lastFocus.focus(); }
    function go(x) {
      close();
      if (x.open) { location.hash = '#library'; setTimeout(() => { const b = document.createElement('button'); b.dataset.openRes = x.open; b.hidden = true; document.body.appendChild(b); b.click(); b.remove(); }, 120); return; }
      if (x.ext) { window.open(x.href, '_blank', 'noopener'); return; }
      if (location.hash === x.href) window.dispatchEvent(new HashChangeEvent('hashchange')); else location.hash = x.href;
      if (x.t1) focusPractice(x.t1);
    }
    function focusPractice(k) {
      let n = 0; const t = setInterval(() => { const row = document.querySelector(`#t1Check .chk-row[data-k="${k}"]`); if (row || ++n > 30) { clearInterval(t); if (!row) return; const d = row.querySelector('details'); if (d) d.open = true; row.classList.add('flash'); row.scrollIntoView({ behavior: 'smooth', block: 'center' }); setTimeout(() => row.classList.remove('flash'), 2200); } }, 80);
    }

    btn.addEventListener('click', () => open());
    document.addEventListener('click', (e) => { if (e.target.closest('[data-opensearch]')) open(''); });
    $('#srchClose').addEventListener('click', close);
    dlg.addEventListener('click', (e) => {
      if (e.target === dlg) return close();
      const s = e.target.closest('[data-sugg]'); if (s) { q.value = s.dataset.sugg; draw(); q.focus(); return; }
      const l = e.target.closest('[data-lib]'); if (l) { e.preventDefault(); close(); location.hash = '#library'; setTimeout(() => { const i = $('#q'); if (i) { i.value = l.dataset.lib; i.dispatchEvent(new Event('input', { bubbles: true })); } }, 150); return; }
      const a = e.target.closest('.srch-hit'); if (a) { const x = cur[Number(a.dataset.i)]; if (x && !e.metaKey && !e.ctrlKey) { e.preventDefault(); go(x); } }
    });
    q.addEventListener('input', draw);
    q.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown' && cur.length) { e.preventDefault(); sel = Math.min(cur.length - 1, sel + 1); mark(); }
      else if (e.key === 'ArrowUp' && cur.length) { e.preventDefault(); sel = Math.max(0, sel - 1); mark(); }
      else if (e.key === 'Enter' && cur[sel]) { e.preventDefault(); go(cur[sel]); }
    });
    document.addEventListener('keydown', (e) => {
      if (!dlg.hidden) {
        if (e.key === 'Escape') { e.preventDefault(); close(); }
        else if (e.key === 'Tab') { const f = Array.from(dlg.querySelectorAll('input,button,a[href]')).filter((el) => el.offsetParent); if (!f.length) return; const first = f[0], last = f[f.length - 1]; if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); } else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); } }
        return;
      }
      const tag = (e.target.tagName || '').toLowerCase();
      if ((e.key === '/' || ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k')) && !/input|textarea|select/.test(tag) && !e.target.isContentEditable) { e.preventDefault(); open(); }
    });
  }

  window.SEARCH = { find: search, open: () => { const b = $('#srchBtn'); if (b) b.click(); } };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();
})();
