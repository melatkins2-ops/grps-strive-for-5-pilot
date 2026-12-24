/* Strive for Less Than 5: role pages, attendance calendar and lessons (Dec 2026).
   Role duties follow the GRPS Attendance Support & Escalation Framework (April 2026).
   The calendar is built on the GRPS 2026-27 District Calendar. Saved choices stay in this browser. */
(function () {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (v) => String(v == null ? '' : v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* storage blocked */ } }
  };
  const pad = (n) => String(n).padStart(2, '0');
  const isoOf = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const todayIso = () => isoOf(new Date());
  const parse = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d, 12); };
  const nice = (s) => parse(s).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
  const addDays = (s, n) => { const d = parse(s); d.setDate(d.getDate() + n); return isoOf(d); };

  /* ---------- roles ---------- */
  const ROLES = [
    { k: 'principal', name: 'Principal', lead: 'You set the conditions and protect the time. Tier 1 is your biggest lever.',
      t1: ['Lead positive conditions for learning in every classroom', 'Protect a monthly Attendance Team meeting and attend it', 'Choose one schoolwide move each month with the team', 'Celebrate good and improved attendance in PBIS+'],
      t2: ['Oversee all tiers: make sure groups above the school rate get a group fix', 'Check that plans match a root cause, not only a call or a letter'],
      t3: ['Make sure every individual plan comes from the Attendance Team, not from one person', 'Bring partners to scholar support meetings'],
      tools: [['Rate your Tier 1 foundation', '#team/2'], ['Look schoolwide', '#team/1'], ['Run the meeting', '#team/1']] },
    { k: 'teacher', name: 'Teacher', lead: 'You see scholars every day. Your welcome and your follow-up are what scholars notice first.',
      t1: ['Take accurate attendance every day', 'Greet scholars and tell them "we missed you" when they come back', 'Make a positive call home after consecutive absences', 'Recognize improvement, not only perfect attendance'],
      t2: ['Carry out the interventions the Attendance Team designs', 'Share what you notice: patterns by day, period or subject'],
      t3: ['Keep carrying out the designed interventions', 'Stay the caring adult who notices when this scholar is gone'],
      tools: [['Caring conversation guide', '#tool/caring'], ['Support a scholar', '#support'], ['Family handouts', '#families']] },
    { k: 'fss', name: 'Family Support Specialist', short: 'FSS', lead: 'You connect families and school. You are an essential member of the Attendance Team, not the whole team.',
      t1: ['Preventive outreach and communication with families', 'Help families hear why every day counts', 'Know which families are likely to need support early'],
      t2: ['Family communication, including home visits', 'Carry out your part of the Attendance Team\'s plan, including warm handoffs to resources'],
      t3: ['Home visits and sustained family engagement', 'Bring the family\'s voice to the Attendance Team as it builds the individual plan', 'Involve McKinney-Vento support if a housing barrier is identified'],
      tools: [['My plans and reviews', '#cases'], ['Root-cause interview guide', '#tool/root-cause'], ['Support a scholar', '#support']] },
    { k: 'secretary', name: 'Secretary', lead: 'Your records are the school\'s attendance data, and your same-day contact is often the first one a family gets.',
      t1: ['Contact families the same day about unverified absences', 'Keep attendance codes accurate so the data is right', 'Pull the monthly export for the Attendance Team'],
      t2: ['As an Attendance Team member, flag scholars close to 10%', 'Note the reasons families give when they call in'],
      t3: ['As an Attendance Team member, keep the scholar\'s records complete for plan reviews'],
      tools: [['Load the school export', '#team/1'], ['Phone call scripts', 'https://drive.google.com/file/d/10csNmw6Jk6imqUhQyjwgJI5HV5RpfySD/view'], ['Which Synergy report?', '#ch/5/synergy']] },
    { k: 'kssn', name: 'KSSN Coordinator', short: 'KSSN', lead: 'You bring community resources into the school so shared barriers get solved for many families at once.',
      t1: ['Host CSLT meetings and support the Attendance Team', 'Bring partners in for schoolwide barriers like transportation, health and basic needs'],
      t2: ['Referrals to community resources as needed', 'Help design group fixes, such as a walking school bus'],
      t3: ['Wraparound services and community resources', 'Coordinate with FSS on individualized plans'],
      tools: [['Target groups', '#team/3'], ['Find a resource', '#library'], ['Support a scholar', '#support']] },
    { k: 'district', name: 'District staff', lead: 'You make the system work for every building: guidance, data, training and review.',
      t1: ['Districtwide guidance, data and professional learning', 'Help buildings run the monthly team cycle'],
      t2: ['Look for patterns across schools and groups', 'Support building teams with group-level fixes'],
      t3: ['Family Support and Attendance Outreach Specialist review', 'Connect buildings to district and community services'],
      tools: [['Look schoolwide', '#team/1'], ['Escalation framework', '#team/4'], ['The Playbook', '#ch/1']] }
  ];
  /* ---------- what each role most often needs to do ---------- */
  const ROLE_ICON = { principal: ['star', 'blue'], teacher: ['book', 'green'], fss: ['heart', 'berry'], secretary: ['phone', 'teal'], kssn: ['link', 'orange'], district: ['layers', 'gold'] };
  const TASKS = {
    principal: [['Run our Attendance Team meeting', 'Four steps with an agenda and timer', '#team/1'], ['Choose this month\'s Tier 1 move', 'Rate six practices and pick one for the whole school', '#team/2'], ['Plan a fix for a grade or group', 'When many scholars share the same pattern', '#team/3'], ['Send families a message', 'Texts, emails and call scripts, English and Español', '#messages'], ['Help one scholar', 'Find the reason and build a plan with the Attendance Team', '#support']],
    teacher: [['Reach out after an absence', 'A caring text, email or call script', '#messages/missed-today'], ['Find out what\'s getting in the way', 'Five questions for a caring conversation', '#tool/caring'], ['Celebrate improvement', 'A message families will want to read', '#messages/improved'], ['Help one scholar', 'Find the reason and build a plan with the Attendance Team', '#support'], ['Share tips with families', 'Handouts by age, English and Español', '#families']],
    fss: [['Review my plans', 'Day 10, 20 and 30 check-ins', '#cases'], ['Get a scholar ready for the team', 'Find the reason and bring a matched support to the Attendance Team', '#support'], ['Prepare for a family conversation', 'Questions that get to the root cause', '#tool/root-cause'], ['Find an intervention', 'Steps, owner and signs it\'s working', '#interventions'], ['Send families a message', 'Texts, emails and call scripts, English and Español', '#messages']],
    secretary: [['Contact a family about today\'s absence', 'A caring text, email or call script', '#messages/missed-today'], ['Find the right Synergy report', 'Daily or period, counts or names', '#ch/5/synergy'], ['Reach families close to 10%', 'A message before absences add up', '#messages/near-10'], ['Send a before-break message', 'Remind families school is open until break', '#messages/before-break'], ['Get ready for the Attendance Team', 'What the team will look at together', '#team/1']],
    kssn: [['Plan a fix for a grade or group', 'When many families share the same barrier', '#team/3'], ['Match support to a barrier', 'Steps, owner and signs it\'s working', '#interventions'], ['Help one scholar', 'Find the reason and build a plan with the Attendance Team', '#support'], ['Get ready for the Attendance Team', 'What the team will look at together', '#team/1'], ['Share tips with families', 'Handouts by age, English and Español', '#families']],
    district: [['Help a school run its team meeting', 'Four steps with an agenda and timer', '#team/1'], ['See who does what at each tier', 'The GRPS escalation framework', '#team/4'], ['Find the right Synergy report', 'Daily or period, counts or names', '#ch/5/synergy'], ['Help a school strengthen Tier 1', 'Six practices that reach every scholar', '#team/2'], ['Read the Playbook', 'Seven chapters', '#ch/1']]
  };

  /* ---------- toolkit by role and tier (ids from SYS resources) ---------- */
  const KITS = {
    principal: {
      1: ['pl', 'selfAssess', 'seat', 'awYear', 'condBrief', 'pclSlides', 'recog', 'incent', 'welcome', 'burton', 'agendaCycle', 'teaming'],
      2: ['u032', 'synPage', 'teamAssess', 'tiered', 'avi', 'evidence', 'lessonData'],
      3: ['framework', 'successPlan', 'review', 'fssKssn', 'makingCase', 'lessonWork'] },
    teacher: {
      1: ['relmap', 'welcome', 'circles', 'q50', 'recog', 'cert', 'msgSame', 'msgTeen', 'exercises', 'sick', 'famPage', 'pl'],
      2: ['caring', 'avi', 'tiered', 'playlist', 'ivLib', 'lessonRC'],
      3: ['successPlan', 'review', 'ivLib', 'caring'] },
    fss: {
      1: ['msgBank', 'brochure', 'awFam', 'famPage', 'breakLetters', 'winter', 'sick', 'kinder', 'spring', 'pl'],
      2: ['rootcause', 'caring', 'phone', 'tier2', 'over10', 'msgNear', 'successPlan', 'findhelp', 'two11'],
      3: ['planCsv', 'review', 'ivLib', 'healthy', 'fssKssn', 'fss', 'lessonWork'] },
    secretary: {
      1: ['msgSame', 'phone', 'robo', 'synPage', 'synPdf', 'leader', 'breakLetters', 'msgBank'],
      2: ['near', 'msgNear', 'tru', 'synMore', 'over10'],
      3: ['review', 'planCsv', 'synPage'] },
    kssn: {
      1: ['makingCase', 'findhelp', 'two11', 'healthy', 'spring', 'exercises', 'awVideos', 'pl'],
      2: ['u032', 'fssKssn', 'tiered', 'ivLib', 'evidence'],
      3: ['fssKssn', 'findhelp', 'two11', 'successPlan', 'makingCase'] },
    district: {
      1: ['framework', 'strategic', 'misd', 'fifty', 'awYearDist', 'analytics', 'elearn', 'pl', 'customize'],
      2: ['u032', 'analytics', 'awData', 'evidence', 'tiered'],
      3: ['framework', 'fss', 'fssKssn', 'review', 'toolkit56', 'success43', 'strat16'] }
  };
  const TIER_NOTE = { 1: 'For every scholar: prevention, welcome, recognition and family messages.', 2: 'For scholars or groups at 10–19%: finding the reason and matching a support.', 3: 'For scholars at 20%+: individualized plans, reviews and partners.' };
  let kitTier = 1;
  function toolkit(r) {
    const k = KITS[r.k]; if (!k || !window.SYS || !SYS.cards) return '';
    const R = SYS.res(), n = (t) => k[t].filter((id) => R[id]).length;
    return `<section class="role-kit" id="roleKit">
      <div class="kit-tabs" role="tablist" aria-label="Tier">${[1, 2, 3].map((t) => `<button type="button" role="tab" class="kt kt${t}${kitTier === t ? ' on' : ''}" aria-selected="${kitTier === t}" data-kittier="${t}">Tier ${t} <span>${n(t)}</span></button>`).join('')}</div>
      <p class="muted small kit-note">${esc(TIER_NOTE[kitTier])}</p>${SYS.cards(k[kitTier])}</section>`;
  }
  const roleOf = (k) => ROLES.find((r) => r.k === k) || ROLES[0];
  let role = store.get('s5_role_k', 'principal');

  /* ---------- calendar (GRPS 2026-27 District Calendar) ---------- */
  const DISTRICT = [
    ['2026-08-24', 'First day of school'], ['2026-08-28', 'Half day'], ['2026-09-04', 'No school (Sep 4–7, Labor Day)'], ['2026-10-19', 'No school'],
    ['2026-11-02', 'No school (Nov 2–3)'], ['2026-11-25', 'Thanksgiving Break (Nov 25–27)'], ['2026-12-16', 'Half days (Dec 16–18)'], ['2026-12-21', 'Winter Break (Dec 21–Jan 1)'],
    ['2027-01-04', 'First day of second semester'], ['2027-01-11', 'No school'], ['2027-01-18', 'No school (MLK Jr. Day)'], ['2027-02-15', 'Mid-Winter Break (Feb 15–16)'],
    ['2027-03-15', 'No school'], ['2027-03-26', 'Half day'], ['2027-04-02', 'Spring Break (Apr 2–9)'], ['2027-05-31', 'No school (Memorial Day)'],
    ['2027-06-02', 'Half days (Jun 2–3)'], ['2027-06-04', 'Last day of school (half day)']
  ];
  const ALL = ['principal', 'teacher', 'fss', 'secretary', 'kssn', 'district'];
  const TEAMR = ['principal', 'teacher', 'fss', 'secretary', 'kssn'];
  /* kind: family = family message, team = Attendance Team, welcome = welcome back, cheer = recognition */
  const MOMENTS = [
    ['2026-08-24', 'family', 'Start the "every day counts" message', 'Welcome every family and share the Strive for 5 goal in the first week.', ALL],
    ['2026-09-01', 'cheer', 'Attendance Awareness Month', 'September is national Attendance Awareness Month. Launch the grade-level challenge.', TEAMR],
    ['2026-09-02', 'family', 'Before the Labor Day weekend', 'Short family message: school is back Tuesday, Sep 8. Every day counts.', ['principal', 'teacher', 'fss', 'secretary']],
    ['2026-09-08', 'welcome', 'Welcome back after the long weekend', 'Greet scholars by name and follow up the same day with anyone absent.', ['teacher', 'secretary']],
    ['2026-09-21', 'team', 'First Attendance Team meeting with data', 'Look schoolwide after four weeks. Who has already missed 2 or more days?', TEAMR.concat(['district'])],
    ['2026-10-01', 'team', 'September early warning', 'Scholars who miss several days in September are much more likely to become chronically absent. Start Tier 1 outreach now.', ['principal', 'teacher', 'fss', 'secretary']],
    ['2026-10-15', 'family', 'Before Oct 19 (no school)', 'Remind families that school is open Oct 16 and Oct 20.', ['secretary', 'fss']],
    ['2026-10-29', 'family', 'Before Nov 2–3 (no school)', 'Remind families the break is two days, then back Wednesday, Nov 4.', ['secretary', 'fss']],
    ['2026-11-16', 'team', 'November team meeting', 'Check October\'s schoolwide move. Look by grade and subgroup, including scholars experiencing homelessness.', TEAMR.concat(['district'])],
    ['2026-11-19', 'family', 'Before Thanksgiving Break', 'The days just before a break are often missed. Message families: school runs through Tuesday, Nov 24.', ['principal', 'teacher', 'fss', 'secretary']],
    ['2026-11-30', 'welcome', 'Welcome back after Thanksgiving', 'Same-day contact for anyone absent on the first day back.', ['teacher', 'secretary']],
    ['2026-12-10', 'family', 'Before-break family message', 'Half days Dec 16–18 and then Winter Break: send the "every day counts before break" message.', ['principal', 'teacher', 'fss', 'secretary']],
    ['2026-12-14', 'cheer', 'Plan a reason to come Dec 16–18', 'Half days before break are high-absence days. Plan something scholars won\'t want to miss.', ['principal', 'teacher', 'kssn']],
    ['2027-01-04', 'welcome', 'Welcome-back calls', 'Second semester starts. Call scholars who were absent Dec 16–18 and welcome everyone back.', ['teacher', 'fss', 'secretary']],
    ['2027-01-20', 'team', 'Semester 1 review', 'Compare semester 1 by grade and subgroup. Did the schoolwide moves and plans change attendance?', TEAMR.concat(['district'])],
    ['2027-02-11', 'family', 'Before Mid-Winter Break', 'Remind families: no school Feb 15–16, back Wednesday, Feb 17.', ['secretary', 'fss']],
    ['2027-02-22', 'team', 'February team meeting', 'Mid-year is when attendance often slips. Recheck who is close to 10% and 20%.', TEAMR],
    ['2027-03-11', 'family', 'Before Mar 15 (no school)', 'Short reminder to families about the long weekend.', ['secretary']],
    ['2027-03-25', 'family', 'Before Spring Break', 'Half day Mar 26, then Spring Break Apr 2–9. Message families about the days before break.', ['principal', 'teacher', 'fss', 'secretary']],
    ['2027-04-12', 'welcome', 'Welcome back after Spring Break', 'Same-day contact with anyone absent on the first day back.', ['teacher', 'secretary']],
    ['2027-04-19', 'team', 'April team meeting', 'Spring push: which grades can still reach the goal? Plan May recognition.', TEAMR],
    ['2027-02-01', 'team', 'Plan for the spring slump', 'Attendance dips around spring break. Plan a day scholars won\'t want to miss, a family message, and a spirit week for March and April.', TEAMR],
    ['2027-03-29', 'cheer', 'Make a day they won\'t want to miss', 'Right after Spring Break, plan something special so scholars come back strong.', ['principal', 'teacher', 'kssn']],
    ['2027-04-26', 'family', 'Kindergarten roundup: talk attendance', 'Share why every day counts in kindergarten with incoming families at roundup and registration.', ['principal', 'fss', 'secretary', 'kssn']],
    ['2027-05-10', 'team', 'Plan next year\'s attendance calendar', 'Use the year-long planning calendar to map next year\'s attendance activities, leads and measures.', TEAMR.concat(['district'])],
    ['2027-05-03', 'cheer', 'Mental Health Awareness Month', 'May is Mental Health Awareness Month: connect attendance to belonging and wellness.', ['principal', 'teacher', 'fss', 'kssn']],
    ['2027-05-27', 'family', 'Before Memorial Day', 'Every day in the last weeks counts. Remind families school ends Jun 4.', ['secretary', 'fss']],
    ['2027-06-01', 'cheer', 'Celebrate improved attendance', 'Recognize scholars who improved, not only perfect attendance.', ['principal', 'teacher', 'kssn']],
    ['2027-06-04', 'team', 'Year-end review and next year\'s plan', 'What worked schoolwide? Which Tier 1 practices will you strengthen next year?', TEAMR.concat(['district'])]
  ].map(([d, kind, t, txt, roles]) => ({ d, kind, t, txt, roles }));
  const MSG_FOR = (t) => /every day counts/i.test(t) ? 'start' : /Labor Day|Oct 19|Nov 2|Mid-Winter|Mar 15|Memorial/.test(t) ? 'long-weekend' : /Thanksgiving Break|Before-break|Spring Break/.test(t) && /Before/i.test(t) ? 'before-break' : /reason to come/.test(t) ? 'half-days' : /Welcome/i.test(t) ? 'welcome-back' : /early warning/i.test(t) ? 'near-10' : /improved/i.test(t) ? 'improved' : /Kindergarten roundup/.test(t) ? 'start' : null;
  const KIND = { family: 'Family message', team: 'Attendance Team', welcome: 'Welcome back', cheer: 'Recognition' };
  const MONTHS = ['2026-08', '2026-09', '2026-10', '2026-11', '2026-12', '2027-01', '2027-02', '2027-03', '2027-04', '2027-05', '2027-06'];
  let calRole = store.get('s5_cal_role', 'mine');

  function upcoming(rk, days) {
    const t = todayIso(), end = addDays(t, days);
    return MOMENTS.filter((m) => m.d >= t && m.d <= end && (!rk || m.roles.includes(rk)));
  }

  function renderCalendar() {
    const box = $('#calBox'); if (!box) return;
    const rk = calRole === 'mine' ? role : calRole === 'all' ? null : calRole;
    const t = todayIso();
    const list = MOMENTS.filter((m) => !rk || m.roles.includes(rk));
    const next = list.find((m) => m.d >= t);
    const chips = [['mine', 'My role (' + (roleOf(role).short || roleOf(role).name) + ')'], ['all', 'Everyone']].concat(ROLES.filter((r) => r.k !== role).map((r) => [r.k, r.short || r.name]));
    box.innerHTML = `<div class="cal-tools"><div class="chips" role="group" aria-label="Show moments for">${chips.map(([k, l]) => `<button type="button" class="chip" data-calrole="${k}" aria-pressed="${calRole === k}">${esc(l)}</button>`).join('')}</div>
        <button class="btn secondary small" type="button" id="calIcs">Add to my calendar (.ics)</button></div>
      <div class="cal-legend">${Object.entries(KIND).map(([k, l]) => `<span class="k-${k}">${l}</span>`).join('')}<span class="k-dist">District calendar</span></div>
      ${(() => { const now = t.slice(0, 7), at = Math.max(0, MONTHS.findIndex((m) => m >= now)); const one = (mo) => {
        const items = list.filter((m) => m.d.startsWith(mo)).map((m) => ({ d: m.d, html: `<div class="mo ${m.d < t ? 'past' : ''} ${next && m === next ? 'next' : ''}"><time>${nice(m.d)}</time><div><span class="kind k-${m.kind}">${KIND[m.kind]}</span><b>${esc(m.t)}</b><p>${esc(m.txt)}</p>${MSG_FOR(m.t) ? `<a class="msg-link" href="#messages/${MSG_FOR(m.t)}">Ready-to-send message →</a>` : ''}</div></div>` }))
          .concat(DISTRICT.filter(([d]) => d.startsWith(mo)).map(([d, txt]) => ({ d, html: `<div class="mo dist ${d < t ? 'past' : ''}"><time>${nice(d)}</time><div><span class="kind k-dist">District calendar</span><b>${esc(txt)}</b></div></div>` })))
          .sort((a, b) => a.d.localeCompare(b.d));
        const label = parse(mo + '-15').toLocaleDateString(undefined, { month: 'long', year: 'numeric' });
        return `<section class="cal-month ${mo === t.slice(0, 7) ? 'now' : ''}" id="cal-${mo}"><h2>${label}${mo === t.slice(0, 7) ? ' <span class="now-tag">This month</span>' : ''}</h2>${items.length ? items.map((x) => x.html).join('') : '<p class="muted small">Nothing for this role this month.</p>'}</section>`;
      }; const past = MONTHS.slice(0, at), later = MONTHS.slice(at + 2);
      return MONTHS.slice(at, at + 2).map(one).join('') + (later.length ? `<details class="drawer more"><summary>Later this year</summary><div>${later.map(one).join('')}</div></details>` : '') + (past.length ? `<details class="drawer more"><summary>Earlier this year</summary><div>${past.map(one).join('')}</div></details>` : ''); })()}
      <p class="hint">Dates from the GRPS 2026-27 District Calendar. Suggested dates for messages and meetings are a starting point; adjust them to your building.</p>`;
    $$('[data-calrole]', box).forEach((b) => b.onclick = () => { calRole = b.dataset.calrole; store.set('s5_cal_role', calRole); renderCalendar(); });
    $('#calIcs').onclick = () => downloadIcs(list, rk);
  }
  function downloadIcs(list, rk) {
    const stamp = new Date().toISOString().replace(/[-:]/g, '').slice(0, 15) + 'Z';
    const escI = (s) => String(s).replace(/[\\,;]/g, (c) => '\\' + c).replace(/\n/g, '\\n');
    const ev = list.map((m, i) => { const d = m.d.replace(/-/g, ''); const e = addDays(m.d, 1).replace(/-/g, '');
      return ['BEGIN:VEVENT', `UID:s5-${d}-${i}@grps-attendance`, `DTSTAMP:${stamp}`, `DTSTART;VALUE=DATE:${d}`, `DTEND;VALUE=DATE:${e}`, `SUMMARY:${escI('Attendance: ' + m.t)}`, `DESCRIPTION:${escI(m.txt)}`, 'END:VEVENT'].join('\r\n'); });
    const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//GRPS//Attendance Playbook//EN', 'CALSCALE:GREGORIAN'].concat(ev, ['END:VCALENDAR']).join('\r\n');
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }));
    a.download = `GRPS_Attendance_Calendar_2026-27_${rk ? (roleOf(rk).short || roleOf(rk).name).replace(/\W+/g, '_') : 'All'}.ics`;
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    if (window.S5) S5.toast('Calendar file downloaded. Open it to add the dates.');
  }

  /* ---------- lessons ---------- */
  const LESSONS = [
    { id: 'every-day', t: 'Why every day counts', min: 5, roles: ALL,
      idea: 'Chronic absence means missing 10% or more of school days, excused or unexcused, including suspensions. It is about lost learning time, not about rule-breaking.',
      do: ['Two absences a month add up to about 18 days a year: chronic absence.', 'Excused absences count. A doctor\'s note does not give back the lost learning.', 'Chronic absence in the early grades affects reading by third grade; in older grades it raises the chance of dropping out.', 'The GRPS goal for every scholar is fewer than 5 days absent.'],
      q: ['A scholar has 14 excused absences by spring. Is that chronic absence?', ['No, they are excused', 'Yes, if it is 10% or more of school days', 'Only if a letter was sent'], 1, 'Chronic absence counts every missed day, excused or not.'],
      go: [['Playbook: why attendance matters', '#ch/1/matters'], ['Categories of chronic absence', '#ch/1/categories']] },
    { id: 'tier1-first', t: 'Tier 1 first: the six practices', min: 8, roles: ['principal', 'district', 'kssn', 'secretary'],
      idea: 'When 4 in 10 scholars are chronically absent, case-by-case work cannot keep up. Tier 1 reaches every scholar, so it moves the schoolwide rate the most.',
      do: ['Positive conditions for learning: safe, welcoming, engaging, with a caring adult for every scholar.', 'Recognize good and improved attendance. Engage scholars and families with a steady "every day counts" message.', 'Monitor data monthly by grade and subgroup. Make early, personal contact after absences.', 'Fix shared barriers with a program, not only individual plans.'],
      q: ['Half of 5th grade is chronically absent. What should the team try first?', ['Write 40 individual plans', 'Look for the shared pattern and try a grade-level fix', 'Send letters to all 5th-grade families'], 1, 'A group pattern calls for a group fix first; plans come next for those who still need them.'],
      go: [['Rate your foundation', '#team/2'], ['Universal strategies', '#ch/2/five']] },
    { id: 'action-intervention', t: 'Action or intervention?', min: 6, roles: ['principal', 'teacher', 'fss', 'kssn'],
      idea: 'An action is something staff did, like a call, a letter or a referral. An intervention is designed to change the reason a scholar is absent, and it is monitored.',
      do: ['Ask: does this address why the scholar is missing school?', 'A ride plan for a transportation barrier is an intervention; a warning letter is an action.', 'Every intervention has an owner, a start date, a goal and Day 10/20/30 reviews.', 'Actions still matter; they just are not the plan.'],
      q: ['A scholar misses because the family\'s car broke down. Which is the intervention?', ['A letter about the attendance policy', 'A primary and backup ride plan, checked at Day 10', 'A referral form filed with the office'], 1, 'The ride plan changes the barrier itself and is monitored.'],
      go: [['Action vs. intervention quiz', '#ch/6/quiz'], ['Align interventions to reasons', '#ch/6/align']] },
    { id: 'data', t: 'Reading your data by grade and subgroup', min: 8, roles: ['principal', 'secretary', 'district', 'kssn'],
      idea: 'Averages hide chronic absence. Look at how many scholars are at 10% or more, then where they are concentrated.',
      do: ['Average daily attendance can look fine while many scholars are chronically absent.', 'Compare grades, buildings and subgroups, including scholars experiencing homelessness, against the school rate.', 'Triangulate: pair the numbers with scholar and family voice before deciding why.', 'Check whether follow-up changed attendance, not only whether it happened.'],
      q: ['Average daily attendance is 91%. Is chronic absence low?', ['Yes, 91% is good', 'Not necessarily: count scholars at 10% or more', 'Only if truancy is low'], 1, 'A high average can hide a large group missing 10% or more.'],
      go: [['Look schoolwide', '#team/1'], ['Misleading metrics', '#ch/1/metrics'], ['Synergy reports', '#ch/5/synergy']] },
    { id: 'same-day', t: 'Same-day contact for absences', min: 5, roles: ['secretary', 'teacher', 'fss'],
      idea: 'A quick, caring contact on the day of an absence tells the family someone noticed, and surfaces small barriers before they grow.',
      do: ['Contact families the same day about unverified absences.', 'Lead with care: "We missed Jordan today. Is everything OK?"', 'Write down the reason the family gives; it helps the team spot patterns.', 'After consecutive absences, the teacher makes a positive call.'],
      q: ['What is the main goal of a same-day call?', ['To warn the family about consequences', 'To show someone noticed and learn what is getting in the way', 'To fill in the attendance code'], 1, 'Same-day contact is about connection and early information.'],
      go: [['Phone call scripts', 'https://drive.google.com/file/d/10csNmw6Jk6imqUhQyjwgJI5HV5RpfySD/view'], ['Handouts for Attendance Teams', '#ch/6/handouts']] },
    { id: 'root-cause', t: 'Finding the root cause', min: 8, roles: ['fss', 'teacher', 'kssn', 'principal'],
      idea: 'Every absence has a reason. The Playbook groups them into four: barriers, aversion, disengagement and misconceptions.',
      do: ['Barrier: something prevents getting to school, like transportation, health or housing.', 'Aversion: something about school causes avoidance, like anxiety, a class or peers.', 'Disengagement: weak connection or relevance. Misconception: "excused absences don\'t count."', 'Ask the scholar and family before choosing an intervention. A pattern tells you when, not why.'],
      q: ['A scholar misses every Monday and says math is "pointless." Which pathway fits best?', ['Barrier', 'Disengagement or aversion: ask more about math', 'Misconception'], 1, 'The scholar\'s words point to the school experience; a caring conversation confirms which.'],
      go: [['Caring conversation guide', '#tool/caring'], ['Root causes', '#ch/6/roots']] },
    { id: 'did-it-work', t: 'Did it work? Day 10/20/30 reviews', min: 6, roles: ['fss', 'principal', 'kssn', 'teacher'],
      idea: 'A plan is only finished when attendance changes. Reviews at Day 10, 20 and 30 school days show whether the plan was delivered and whether the barrier moved.',
      do: ['Ask three questions: was it delivered, did the barrier change, what is the absence rate now?', 'Not delivered? Fix delivery before deciding the intervention failed.', 'Delivered but no change? Revisit the root cause and adjust.', 'Improving? Continue, recognize progress, then reduce support gradually.'],
      q: ['A mentor met the scholar for 20 days and attendance did not change. First step?', ['Add two more interventions', 'Check delivery and revisit the root cause with the scholar and family', 'Close the plan'], 1, 'Check fidelity and fit before stacking more supports.'],
      go: [['My plans and reviews', '#cases'], ['Practice cases', '#practice']] },
    { id: 'team', t: 'The Attendance Team: who is on it', min: 5, roles: ['principal', 'fss', 'teacher', 'secretary', 'kssn', 'district'],
      idea: 'Attendance is a team job. Building teams include the Principal, Family Support Specialist, a Teacher, the Secretary, and the KSSN Coordinator where there is one.',
      do: ['The FSS is an essential member of the team, not the whole team.', 'Meet at least monthly and follow the cycle: look schoolwide, strengthen Tier 1, target groups, then individual plans.', 'Every decision leaves with an owner and a date.', 'Bring in counselors, social workers, nurses and partners when a plan needs them.'],
      q: ['Who owns attendance in a building?', ['The FSS', 'The Attendance Team, with every adult contributing', 'The Secretary'], 1, 'The FSS is essential, but attendance belongs to the whole team and school.'],
      go: [['Run the team cycle', '#team/1'], ['Building an effective team', '#ch/6/team']] },
    { id: 'wraparound', t: 'Wraparound and community partners', min: 6, roles: ['kssn', 'fss', 'district'],
      idea: 'Many barriers sit outside school: housing, health, food, transportation. Partners help solve them, for one family or for many at once.',
      do: ['Look for barriers many families share and bring partners in for a program-level fix.', 'Use McKinney-Vento support when a housing barrier is identified.', 'Opening a link or making a referral is an action; the intervention is the plan you carry out and monitor.', 'Coordinate KSSN and FSS so families get one plan, not two.'],
      q: ['Ten families at one bus stop report rides falling through. Best first move?', ['Ten separate referrals', 'A group transportation fix such as a walking school bus, with partners', 'A letter home'], 1, 'A shared barrier is best solved once, for the whole group.'],
      go: [['Target groups', '#team/3'], ['Find a resource', '#library'], ['FSS + KSSN: how we work together', 'https://melatkins2-ops.github.io/grps-fss-kssn-integration-test/']] }
  ];
  const done = () => store.get('s5_lessons_done', []);
  const linkAttrs = (h) => /^https?:/.test(h) ? ' target="_blank" rel="noopener"' : /\.md$/.test(h) ? ' download' : '';

  function lessonRows(list) {
    const d = done();
    return `<div class="lesson-list">${list.map((l) => `<a href="#learn/${l.id}" class="lesson-row"><span>${d.includes(l.id) ? '<i class="ok" aria-label="Done">✓</i>' : '<i aria-hidden="true">○</i>'}${esc(l.t)}</span><span class="muted">${l.min} min</span></a>`).join('')}</div>`;
  }
  function renderLessonList() {
    const host = $('#lessonList'); if (!host) return;
    host.innerHTML = ROLES.map((r) => `<div class="lesson-group"><h3>${esc(r.name)}</h3>${lessonRows(LESSONS.filter((l) => l.roles.includes(r.k)))}</div>`).join('');
  }
  function renderLesson(id) {
    const l = LESSONS.find((x) => x.id === id) || LESSONS[0];
    const box = $('#learnBox'); if (!box) return;
    const i = LESSONS.indexOf(l), nx = LESSONS[(i + 1) % LESSONS.length];
    box.innerHTML = `<p class="crumbs"><a href="#home">Home</a> · Lesson</p>
      <article class="lesson"><p class="eyebrow">Lesson · ${l.min} minutes</p><h1>${esc(l.t)}</h1><p class="lesson-idea">${esc(l.idea)}</p>
      <h2>What to know and do</h2><ol>${l.do.map((x) => `<li>${esc(x)}</li>`).join('')}</ol>
      <div class="check"><h2>Check yourself</h2><p><b>${esc(l.q[0])}</b></p><div class="check-opts">${l.q[1].map((o, j) => `<button type="button" class="opt" data-opt="${j}">${esc(o)}</button>`).join('')}</div><div id="checkOut" aria-live="polite"></div></div>
      <div class="readmore">${l.go.map(([a, h]) => `<a href="${esc(h)}"${linkAttrs(h)}>${esc(a)}</a>`).join('')}</div>
      <div class="flow-nav"><a class="btn secondary" href="#home">← Home</a><a class="btn orange" href="#learn/${nx.id}">Next lesson: ${esc(nx.t)} →</a></div></article>`;
    $$('[data-opt]', box).forEach((b) => b.onclick = () => {
      const right = Number(b.dataset.opt) === l.q[2];
      $$('[data-opt]', box).forEach((x) => x.classList.toggle('right', Number(x.dataset.opt) === l.q[2] && right));
      b.classList.toggle('wrong', !right);
      $('#checkOut').innerHTML = `<div class="callout ${right ? 'green' : 'orange'}"><b>${right ? 'That\'s right.' : 'Not quite.'}</b> ${esc(l.q[3])}</div>`;
      if (right) { const d = done(); if (!d.includes(l.id)) { d.push(l.id); store.set('s5_lessons_done', d); } }
    });
  }

  /* ---------- role home ---------- */
  function renderHome() {
    if (!$('#roleBody')) return;
    const r = roleOf(role);
    const mv = store.get('s5_t1move', null), tiers = window.SYS && SYS.tier1 ? SYS.tier1 : [];
    const mvName = mv ? ((tiers.find((p) => p.k === mv.k) || {}).name || '') : '';
    const due = window.S5 && S5.dueList ? S5.dueList() : [];
    const soon = upcoming(r.k, 60).slice(0, 2);
    const week = [];
    if (mv && ['principal', 'district', 'teacher', 'fss', 'secretary', 'kssn'].includes(r.k)) week.push(`<div class="wk"><span><b>This month's schoolwide move:</b> ${esc(mvName)}${mv.owner ? ' · ' + esc(mv.owner) : ''}</span><a href="#team/2">Open</a></div>`);
    else if (['principal', 'district'].includes(r.k)) week.push(`<div class="wk"><span>No schoolwide move chosen for this month yet.</span><a href="#team/2">Choose one</a></div>`);
    if (due.length && r.k !== 'secretary') week.push(`<div class="wk"><span><b>${due.length}</b> plan review${due.length === 1 ? '' : 's'} due</span><a href="#cases">Review</a></div>`);
    soon.slice(0, 4).forEach((m) => week.push(`<div class="wk"><span><span class="kind k-${m.kind}">${KIND[m.kind]}</span> ${esc(m.t)}</span><span class="when">${nice(m.d)}</span></div>`));
    if (!week.length) week.push('<p class="muted">Nothing due in the next three weeks.</p>');
    const myLessons = LESSONS.filter((l) => l.roles.includes(r.k)), d = done();
    const picked = !!store.get('s5_role_k', null);
    const opened = $$('#roleBody details[open]').map((x) => x.id);
    const openAttr = (id) => `id="${id}"${opened.includes(id) ? ' open' : ''}`;
    $('#roleBody').innerHTML = `
      <section class="roles${picked ? '' : ' first'}" aria-labelledby="roleQ">${picked ? '<h2 id="roleQ">Your role</h2>' : '<h1 id="roleQ">Start by picking your role</h1><p class="lead">You\'ll see the jobs, tools and dates that fit your part in attendance.</p>'}
        <div class="role-btns" role="group" aria-labelledby="roleQ">${ROLES.map((x) => `<button type="button" data-rolek="${x.k}" aria-pressed="${picked && x.k === role}">${ICON(...ROLE_ICON[x.k])}<b>${esc(x.name)}</b></button>`).join('')}</div></section>
      ${picked ? `<div class="start"><div>
        <h1 id="homeTitle">What do you need to do?</h1>
        <nav class="tasks" aria-label="Start here">${TASKS[r.k].map(([t, n, h]) => `<a href="${h}">${ICON.forLink(h)}<b>${esc(t)}</b><span>${esc(n)}</span></a>`).join('')}</nav>
        <button type="button" class="ask" data-opensearch>Something else? Search the playbook</button>
      </div>
      <aside><img src="photos/scholars-learning.jpg" alt="GRPS scholars and a teacher working on a robotics project" width="900" height="450">
        <h2>Coming up</h2>${week.slice(0, 3).join('')}<p><a href="#calendar">See the calendar</a></p></aside></div>
      <div class="home-more">
        <details class="drawer more" ${openAttr('hmPart')}><summary>My part at each tier</summary><div><p>${esc(r.lead)}</p>
          <div class="tier-row">${[['Tier 1 · Every scholar', r.t1], ['Tier 2 · Targeted', r.t2], ['Tier 3 · Intensive', r.t3]].map(([h, l], i) => `<section class="tier-box tb${i + 1}"><h3>${h}</h3><ul>${l.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></section>`).join('')}</div>
          <p class="muted">In 2025-26, 40.6% of GRPS scholars were chronically absent, about 5,342. That is too many to reach one at a time, so Tier 1 comes first. <a href="#team/4">See every role by tier</a></p></div></details>
        <details class="drawer more" ${openAttr('hmKit')}><summary>Tools for my role</summary><div>${toolkit(r)}</div></details>
        <details class="drawer more" ${openAttr('hmLearn')}><summary>Short lessons (${myLessons.filter((l) => d.includes(l.id)).length} of ${myLessons.length} done)</summary><div>${lessonRows(myLessons)}<p style="margin-top:14px"><a href="https://grps-strive-for-5-pilot.netlify.app/" target="_blank" rel="noopener">Go deeper with Strive for 5 Professional Learning ↗</a></p></div></details>
      </div>` : '<p class="or-search"><button type="button" class="ask" data-opensearch>Not sure? Search the whole playbook</button></p>'}`;
  }

  /* ---------- events ---------- */
  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-jump],[data-kittier]'); if (!t) return;
    if (t.dataset.kittier) { kitTier = Number(t.dataset.kittier); const y = window.scrollY; renderHome(); window.scrollTo(0, y); const b = document.querySelector('[data-kittier="' + kitTier + '"]'); if (b) b.focus(); return; }
    if (t.dataset.jump) { const el = document.getElementById(t.dataset.jump); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  });

  document.addEventListener('click', (e) => { const b = e.target.closest('[data-rolek]'); if (!b) return; const first = !store.get('s5_role_k', null); role = b.dataset.rolek; store.set('s5_role_k', role); kitTier = 1; renderHome(); const n = $(`[data-rolek="${role}"]`); if (n) n.focus({ preventScroll: true }); if (first) window.scrollTo(0, 0); });

  window.ROLES = { home: renderHome, calendar: renderCalendar, lesson: renderLesson, lessons: renderLessonList, lessonData: LESSONS, moments: MOMENTS, list: ROLES };
})();
