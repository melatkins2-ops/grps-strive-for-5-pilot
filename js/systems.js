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
      go: [['Caring conversation guide', '#tool/caring'], ['Handouts for Attendance Teams', '#ch/6/handouts']] },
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
  const T1_ICON = { conditions: ['heart', 'berry'], recognize: ['star', 'green'], engage: ['chat', 'teal'], data: ['chart', 'gold'], outreach: ['phone', 'orange'], barriers: ['link', 'blue'] };
  function rateBar() { const r = ratings(); return `<div class="rate-bar" aria-hidden="true">${TIER1.map((p) => `<i class="${r[p.k] || ''}"></i>`).join('')}</div>`; }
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

  /* ---------- Resource kit: concrete tools for each step and each Tier 1 practice ---------- */
  const D = (id) => 'https://drive.google.com/file/d/' + id + '/view';
  const AWU = 'https://attendanceworks.org/wp-content/uploads/';
  const RES = {
    agenda: ['GRPS Attendance Team agenda (blank)', 'Template', 'Copy it for each monthly meeting.', [['Open', 'https://docs.google.com/document/d/1Lj5PQn7NOtlNpvXPDNYD_FQ0jGoF0FGdbzVRx7MP4pA/edit']]],
    agendaCycle: ['Meeting agenda in cycle order', 'Template', 'The four steps with times, roles and notes.', [['Open', '#tool/agenda']]],
    framework: ['GRPS Attendance Support and Escalation Framework', 'Guide', 'Who does what at each tier.', [['Open', D('1F-wNamt2IWeF1FkubeOC7-vZ2T1Elltc')]]],
    strategic: ['GRPS and Attendance Works strategic plan', 'Guide', '', [['Open', D('1ZmDGBl0g6whzpTR10c5wGvrksXbJBrJu')]]],
    synPage: ['Which Synergy report?', 'Guide', 'Searchable, daily or period, counts vs. names.', [['Open', '#ch/5/synergy']]],
    synPdf: ['GRPS Synergy attendance report guide', 'Guide', 'The district\'s one-page report list.', [['Open', D('1QEwsX-Ac8NuTk_9O0v0Y-kGQggnZVEWn')]]],
    synMore: ['Additional attendance Synergy reports', 'Guide', 'GRPS staff sign-in.', [['Open', 'https://grpublicschools.sharepoint.com/:b:/s/AtkinsShare/EcUKeMYdOulLkESzIHQB4UcBgG5rd-aFzW4-RbXr_LVUeQ?e=i6hWkm']]],
    analytics: ['Synergy Analytics dashboard catalog', 'Guide', 'Dashboards for trends by grade and group.', [['Open', 'https://docs.google.com/document/d/1HHGuB9pJl2tNw50jkkS1B8ctIvIxEj6q-lIlKvVUJNw/edit']]],
    awTeams: ['Guidance for school attendance teams', 'Guide', 'Attendance Works: who is on the team and how it runs.', [['PDF', 'https://www.attendanceworks.org/wp-content/uploads/2019/06/Attendance-Works-Guidance-for-SCHOOL-Attendance-Teams-1.14.2023.pdf']]],
    teaming: ['Tier 1 attendance teaming routine checklist', 'Checklist', 'Meetings, roles, data routines (WA OSPI).', [['PDF', 'https://www.k12.wa.us/sites/default/files/2024-03/attendance-teaming-routine-checklist.pdf']]],
    teamAssess: ['Attendance team self-assessment', 'Checklist', 'Rate how well your team works.', [['PDF', 'https://www.attendanceworks.org/wp-content/uploads/2019/02/Attendance-Team-Self-Assessment-rev-2-4-19.pdf']]],
    selfAssess: ['School attendance self-assessment', 'Checklist', 'Attendance Works: rate your school\'s practices.', [['Open', 'https://www.attendanceworks.org/resources/self-assessment/']]],
    condBrief: ['Using chronic absence data to improve conditions for learning', 'Guide', 'The four positive conditions, explained.', [['Open', D('1c0zjfUzVlD9OFdudHQ8DcVxpTMUSZmKA')]]],
    pclSlides: ['Positive conditions: strategies and barriers', 'Slides', 'Use with staff.', [['Open', 'https://docs.google.com/presentation/d/1sEFCsZSZtVnaiOrCDr1nMUK2ERnaKxQ4/edit']]],
    relmap: ['Relationship mapping', 'Tool', 'Find scholars with no connection to an adult, then assign one.', [['Open', 'https://mcc.gse.harvard.edu/educators-relationship-mapping']]],
    welcome: ['Welcome students to school', 'Toolkit', 'Attendance Works: greetings, belonging, first days.', [['Open', 'https://www.attendanceworks.org/resources/welcome-students-to-school/']]],
    circles: ['Community building circles', 'Guide', '', [['Open', D('18x_WMW3faQ44wx_XOuRpPNSTfPkByLOz')]]],
    q50: ['50 community-building questions for scholars', 'Handout', '', [['Open', D('1qhp4Ccl70sJffmFoECVikOG6yfcSkD4I')]]],
    recog: ['Attendance recognition: tips and ideas', 'Guide', 'Recognize good and improved attendance, not bribes.', [['Open', 'https://www.attendanceworks.org/?p=21041']]],
    incent: ['Establishing schoolwide attendance incentives', 'Handout', 'Attendance Works tips.', [['PDF', 'https://www.attendanceworks.org/wp-content/uploads/2017/09/incentives.pdf']]],
    cert: ['Attendance certificate template', 'Template', 'Tailor it for good or improved attendance.', [['Open', 'https://awareness.attendanceworks.org/attendance-incentives-contests/']]],
    leader: ['U-CHRON 026 leaderboard', 'Report', 'For the grade-level challenge and data walls.', [['Report guide', '#ch/5/synergy']]],
    merch: ['Order Strive for Less Than 5 merchandise', 'Form', '', [['Open', D('13G6vKtC-s870xmIABvXW4S5SP-Tz-9FI')]]],
    brochure: ['Strive for Less Than 5 brochure', 'Handout', 'For families.', [['English', D('1EW_e2pjlZYIHKKT2coU0IsfnUAQr7ehm')], ['Español', D('1mFTYWpkaE0l1mZcI9deXWiuL_zD2AYRT')], ['KY', D('1k964VUd_lbJWJDrt9wIUVxOcvCwmZ8Hn')], ['SW', D('1dLJEzgXgNnAfeG95ZwxyUunQIFBGPIov')]]],
    flyer: ['Strive for 5 flyer (8.5 × 11)', 'Handout', '', [['English', D('1bVCaeFG1KVt7oOh6k1EZ_gP38lZUA0bO')], ['Español', D('13Qqae4iWYxZ15FOkfT0aI2skrUHdrI9D')]]],
    poster: ['Strive for 5 poster (11 × 17)', 'Handout', 'For hallways and the front office.', [['Open', D('1qhFM7r8p6PZq_DCm-DCzK4XRlBlIoycy')]]],
    breakLetters: ['GRPS break letters', 'Letter', 'Send before each break.', [['Open', 'https://drive.google.com/drive/folders/1oGadjP_ptnrLB5fbD7iIqitSX1Xfq1Ar']]],
    winter: ['Winter attendance tips for parents', 'Handout', '', [['Open', D('1i59SOWDSp3yOVfgJ9vqKBPkq8CRUAhOs')]]],
    famPage: ['Families page', 'Handout', '"Should my child go today?" and tips by age, English and Español.', [['Open', '#families']]],
    awFam: ['Attendance Works family handouts', 'Handout', 'By grade, many languages.', [['Open', 'https://www.attendanceworks.org/resources/handouts-for-families/']]],
    sick: ['When is sick too sick for school?', 'Handout', 'Attendance Works, many languages.', [['English', AWU + '2019/06/Attendance-Works-When-Is-Sick-Too-Sick-092524.pdf'], ['More languages', AWU + '2019/06/AW-When-is-Sick-Too-Sick-for-School-102924.zip']]],
    phone: ['Phone call scripts', 'Script', 'For same-day and follow-up calls.', [['Open', D('10csNmw6Jk6imqUhQyjwgJI5HV5RpfySD')]]],
    robo: ['Robocall script', 'Script', '', [['Open', D('1ovJDrZJnd7O3kUrF7DcY9JrxiYoI54Gs')]]],
    caring: ['Caring conversation guide', 'Script', 'Questions to ask a scholar and family.', [['Open', '#tool/caring']]],
    rootcause: ['Root-cause interview guide', 'Script', 'Find the reason before choosing a fix.', [['Open', '#tool/root-cause']]],
    tier2: ['Script for Tier II', 'Script', '', [['Open', D('1oChZkNGgm8356GYjHxZ44ZB22RiEEtVT')]]],
    over10: ['"Over 10 days or 5 in a row" letter', 'Letter', '', [['Open', D('1J2AaSOxpfirDoZHMWPt1J784af0fr3HY')]]],
    successPlan: ['Student attendance success plans', 'Template', 'Attendance Works, for families and scholars.', [['Open', 'https://www.attendanceworks.org/resources/student-attendance-success-plans/']]],
    planCsv: ['Attendance plan template', 'Template', 'Print it or download a spreadsheet.', [['Open', '#tool/plan']]],
    review: ['10/20/30-day review template', 'Template', 'Print it or download a spreadsheet.', [['Open', '#tool/review']]],
    avi: ['Action vs. intervention quick reference', 'Handout', '', [['Open', '#tool/action']]],
    tiered: ['Tiered absence intervention strategies', 'Guide', '', [['Open', 'https://docs.google.com/document/d/1dHTYdTj5wu_pVKyzuigMOx2SI_NOdzFlegYNIWn_l-o/edit']]],
    playlist: ['Playlist: interventions for chronic absenteeism', 'Guide', '', [['Open', 'https://docs.google.com/spreadsheets/d/1snQRg5QdLiK-AhtXpVO0iav3bgHV2FFo/edit']]],
    futureEd: ['Attendance Playbook: smart strategies', 'Guide', 'FutureEd and Attendance Works: Tier 1–3 strategies with evidence.', [['Open', 'https://www.future-ed.org/attendance-playbook/']]],
    healthy: ['Addressing health-related chronic absence', 'Toolkit', 'Healthy Schools Campaign.', [['PDF', 'https://healthyschoolscampaign.org/wp-content/uploads/2017/02/Addressing_Health-Related_Chronic_Absenteeism_Toolkit_for_Action_Full.pdf']]],
    toolkit56: ['Attendance toolkit (56 pp.)', 'Toolkit', '', [['Open', D('1UvciawVD0sCPWwMg1sOnO260Budb7G7N')]]],
    success43: ['Attendance success toolkit (43 pp.)', 'Toolkit', '', [['Open', D('1wTjxtTEaHfmbEKI3rtMurPw0iEOOb73P')]]],
    strat16: ['Successful attendance strategies (16 pp.)', 'Guide', '', [['Open', D('1no51ZcvBdclLVxj8BNyzBNuDuYwy8vCU')]]],
    fss: ['Family Support Specialist overview', 'Guide', '', [['Open', D('1cC7onuuS8GkBDJguCNOMftWqGMpmkZO3')]]],
    fssKssn: ['FSS + KSSN: how we work together', 'Guide', '', [['Open', 'https://melatkins2-ops.github.io/grps-fss-kssn-integration-test/']]],
    findhelp: ['Findhelp', 'Tool', 'Free and low-cost help near any address.', [['Open', 'https://www.findhelp.org/']]],
    two11: ['2-1-1 (Heart of West Michigan United Way)', 'Tool', '', [['Open', 'https://www.hwmuw.org/211']]],
    u032: ['U-CHRON 032 Chronic by Section', 'Report', 'Which sections have the most scholars at risk.', [['Report guide', '#ch/5/synergy']]],
    near: ['ATD406 / ATP405 Student List by Attendance', 'Report', 'Scholars close to 10%. Names stay in Synergy.', [['Report guide', '#ch/5/synergy']]],
    tru: ['U-TRU-004 and U-TRU-007', 'Report', 'Family Support contact sheet and truancy checklist.', [['Report guide', '#ch/5/synergy']]],
    supportFlow: ['Support a scholar', 'Tool', 'Guided steps to a matched plan with Day 10/20/30 reviews.', [['Open', '#support']]],
    lessonData: ['Lesson: reading your data by grade and subgroup', 'Lesson', '8 minutes.', [['Open', '#learn/data']]],
    lessonRC: ['Lesson: finding the root cause', 'Lesson', '8 minutes.', [['Open', '#learn/root-cause']]],
    pl: ['Strive for 5 Professional Learning', 'Training', 'GRPS course: Positive Conditions for Learning, four practice cases, a field kit and a team plan.', [['Open', 'https://grps-strive-for-5-pilot.netlify.app/']]],
    burton: ['Burton Elementary: Focused on Attendance', 'Video', 'See a GRPS attendance team meeting in action.', [['Watch', 'https://vimeo.com/1238926970/5a7b6dc303']]],
    awYear: ['Year-long attendance planning calendar (K–12)', 'Template', 'Attendance Works: plan activities month by month, with a lead and a measure for each.', [['Sample', 'https://attendanceworks.org/wp-content/uploads/2019/06/Attendance-Planning-Calendar-K-12-SAMPLE-ACTIVITIES-05122026.pdf'], ['Blank', 'https://attendanceworks.org/wp-content/uploads/2019/06/Attendance-Planning-Calendar-K-12-BLANK-051326.pdf']]],
    awYearPk: ['Year-long attendance planning calendar (Pre-K)', 'Template', '', [['Sample', 'https://attendanceworks.org/wp-content/uploads/2019/06/Preschool-Yearlong-Attendance-Planning-Calendar-rev-10-16-19-SAMPLE-ACTIVITES.pdf'], ['Blank', 'https://attendanceworks.org/wp-content/uploads/2019/06/Preschool-Yearlong-Attendance-Planning-Calendar-rev-10-16-19-BLANK-FORM.pdf']]],
    awYearDist: ['District attendance team planning calendar', 'Template', 'For the District Attendance Team.', [['Sample', 'https://attendanceworks.org/wp-content/uploads/2019/06/District-Attendance-Team-Planning-Calendar-SAMPLE-ACTIVITIES-rev-10-7-24.pdf'], ['Blank', 'https://attendanceworks.org/wp-content/uploads/2019/06/District-Attendance-Team-Planning-Calendar-BLANK-FORM-rev-10-7-24.pdf']]],
    seat: ['SEAT: Scan of Environment and Attendance', 'Checklist', 'Walk the building and check climate and environment features that support attendance. Use it several times a year.', [['K–5 tool', 'https://attendanceworks.org/wp-content/uploads/2019/06/ES-SEAT-TOOL-FINAL-ver-2-13-18.pdf'], ['K–5 guide', 'https://attendanceworks.org/wp-content/uploads/2019/06/ES-SEAT-User-Guide-FINAL-ver-2-13-18.pdf'], ['6–12 tool', 'https://attendanceworks.org/wp-content/uploads/2019/06/MS.HS-SEAT-TOOL-FINAL-ver-2-13-18.pdf'], ['6–12 guide', 'https://attendanceworks.org/wp-content/uploads/2019/06/MS.HS-SEAT-User-Guide-FINAL-ver-2-13-18.pdf']]],
    spring: ['Beat the spring attendance slump', 'Toolkit', 'Attendance drops around spring break. Family letter, activity ideas and a spirit-week calendar.', [['Guide', 'https://www.attendanceworks.org/resources/spring-attendance-slump/'], ['Family letter', 'https://attendanceworks.org/wp-content/uploads/2019/06/Attendance-Works-Spring-Dip-sample-letter_021424.docx'], ['Activity ideas', 'https://attendanceworks.org/wp-content/uploads/2019/06/Avoiding-Spring-Slide-030625.pdf'], ['Spirit calendar', 'https://attendanceworks.org/wp-content/uploads/2019/06/Attendance-Works-Sprinting-Calendar-030221.docx']]],
    teens: ['Messages for teens and their families', 'Script', 'Attendance Works messaging for middle and high school.', [['Open', 'https://www.attendanceworks.org/resources/messaging/teens-and-their-families/']]],
    exercises: ['Interactive exercises for scholars and families', 'Tool', 'Hands-on activities, like counting how fast absences add up.', [['Open', 'https://attendanceworks.org/resources/exercises/']]],
    awVideos: ['Attendance Works videos', 'Video', 'Short videos for staff meetings and family nights.', [['Open', 'https://attendanceworks.org/resources/videos/']]],
    awPosters: ['Attendance Works posters and banners', 'Handout', 'Free, customizable.', [['Open', 'https://attendanceworks.org/resources/posters/']]],
    customize: ['Add the GRPS logo to Attendance Works handouts', 'Guide', '', [['How to', 'https://attendanceworks.org/resources/customizing-handouts/']]],
    kinder: ['Early Matters: attendance in kindergarten transition', 'Toolkit', 'Build attendance into kindergarten roundup, orientation and the first weeks.', [['Open', 'https://www.attendanceworks.org/resources/toolkits/integrating-attendance-into-kindergarten-transition-2/']]],
    makingCase: ['Making the case to partners', 'Guide', 'Short statements for bringing community partners on board.', [['Open', 'https://attendanceworks.org/resources/messaging/making-the-case/']]],
    evidence: ['Evidence-based attendance solutions', 'Guide', 'Research on what works, including home visits and a 2024 study of 47 Michigan districts.', [['Open', 'https://www.attendanceworks.org/research/evidence-based-solutions/']]],
    awData: ['Attendance Works data tools', 'Tool', 'Tools for finding scholars with too many absences.', [['Open', 'https://attendanceworks.org/resources/data-tools/']]],
    misd: ['MI School Data: chronic absenteeism', 'Report', 'Public Michigan data to compare GRPS with the state.', [['Open', 'https://www.mischooldata.org/']]],
    fifty: ['The 50% Challenge', 'Guide', 'Cut chronic absence in half over five years: the national goal and framework.', [['Open', 'https://www.attendanceworks.org/resources/the-50-chronic-absenteeism-challenge/']]],
    elearn: ['Attendance Works e-learning for educators', 'Training', 'Self-paced courses for staff.', [['Open', 'https://www.attendanceworks.org/technical-assistance/e-learning-series-for-educators/']]],
    msgTeen: ['Message to a teen', 'Script', 'Written to the scholar, for middle and high school.', [['Open', '#messages/teen']]],
    msgBank: ['Family message bank', 'Script', 'Texts, emails and call scripts for every attendance moment, English and Español.', [['Open', '#messages']]],
    msgNear: ['Close-to-10% outreach message', 'Script', 'Caring text, email and call script, English and Español.', [['Open', '#messages/near-10']]],
    msgSame: ['Same-day absence check-in', 'Script', 'Text, email and call script.', [['Open', '#messages/missed-today']]],
    ivLib: ['Intervention library', 'Guide', 'Step-by-step interventions by root cause, with signs they\'re working.', [['Open', '#interventions']]],
    lessonWork: ['Lesson: did it work? Day 10/20/30 reviews', 'Lesson', '6 minutes.', [['Open', '#learn/did-it-work']]]
  };
  const STEP_RES = {
    1: [['See it in action', ['burton']], ['Plan the year', ['awYear', 'awYearPk', 'awYearDist']], ['For the meeting', ['agenda', 'agendaCycle', 'framework']], ['After the meeting', ['msgNear', 'msgBank']], ['Reports and data', ['synPage', 'synPdf', 'synMore', 'analytics', 'lessonData']], ['Check how your team works', ['teaming', 'teamAssess', 'awTeams', 'selfAssess', 'seat']], ['Compare and set goals', ['misd', 'fifty', 'awData']]],
    2: [['For any practice', ['pl', 'selfAssess', 'seat', 'awYear', 'strategic', 'futureEd', 'evidence', 'elearn']]],
    3: [['Find the pattern', ['u032', 'near', 'rootcause', 'lessonRC']], ['Choose a group fix', ['ivLib', 'futureEd', 'playlist', 'tiered', 'healthy', 'findhelp', 'two11']], ['Go deeper', ['evidence', 'toolkit56', 'success43', 'strat16']]],
    4: [['Talk with the scholar and family', ['caring', 'rootcause', 'tier2', 'phone', 'msgSame']], ['Choose the intervention', ['ivLib', 'supportFlow']], ['Letters, plans and reviews', ['over10', 'successPlan', 'planCsv', 'review', 'avi', 'lessonWork']], ['Family Support Specialists', ['fss', 'fssKssn', 'tru', 'supportFlow']]]
  };
  const T1_RES = {
    conditions: ['pl', 'seat', 'condBrief', 'pclSlides', 'relmap', 'welcome', 'circles', 'q50'],
    recognize: ['recog', 'incent', 'cert', 'leader', 'awPosters', 'merch'],
    engage: ['msgBank', 'msgTeen', 'spring', 'kinder', 'teens', 'exercises', 'awVideos', 'customize', 'brochure', 'flyer', 'poster', 'breakLetters', 'winter', 'famPage', 'awFam'],
    data: ['synPage', 'analytics', 'misd', 'awData', 'teaming', 'awTeams', 'lessonData'],
    outreach: ['msgSame', 'msgNear', 'phone', 'robo', 'caring', 'sick', 'welcome'],
    barriers: ['findhelp', 'two11', 'makingCase', 'healthy', 'fssKssn', 'fss']
  };
  const resLinkAttrs = (h) => h.charAt(0) === '#' ? '' : /\.(md|csv)$/.test(h) ? ' download' : ' target="_blank" rel="noopener"';
  function resCards(ids) {
    return `<div class="res-grid">${ids.filter((id) => RES[id]).map((id) => { const [t, type, note, links] = RES[id];
      return `<div class="res"><span class="res-type rt-${type.toLowerCase()}">${esc(type)}</span><b>${esc(t)}</b>${note ? `<p>${esc(note)}</p>` : ''}<div class="res-links">${links.map(([l, h]) => `<a href="${esc(h)}"${resLinkAttrs(h)}>${esc(l)}</a>`).join('')}</div></div>`; }).join('')}</div>`;
  }
  function resKit(step) {
    const groups = STEP_RES[step] || []; if (!groups.length) return '';
    const n = groups.reduce((a, g) => a + g[1].filter((id) => RES[id]).length, 0);
    return `<details class="drawer more res-kit"><summary>Resources for this step (${n})</summary><div>${groups.map(([h, ids]) => `<h4>${esc(h)}</h4>${resCards(ids)}`).join('')}</div></details>`;
  }
  function mountKits() { [1, 2, 3, 4].forEach((n) => { const p = $(`.cyc-panel[data-panel="${n}"]`); if (!p) return; let k = $('.res-kit-host', p); if (!k) { k = document.createElement('div'); k.className = 'res-kit-host'; p.appendChild(k); } if (!k.dataset.done) { k.innerHTML = resKit(n); k.dataset.done = '1'; } }); }

  /* ---------- Step 1: guided data talk (reports stay in Synergy) ---------- */
  const mKey = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0'); };
  const prevKey = () => { const d = new Date(); d.setDate(1); d.setMonth(d.getMonth() - 1); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0'); };
  const talks = () => store.get('s5_talk', {});
  const talk = () => talks()[mKey()] || {};
  function setTalk(k, v) { const all = talks(), t = all[mKey()] || {}; if (t[k] === v) delete t[k]; else t[k] = v; all[mKey()] = t; store.set('s5_talk', all); }
  const TALK = [
    /* Levels are the Playbook's four absenteeism categories (ch. 1). Only Satisfactory (under 5%) is on track. */
    { k: 'level', q: 'Which attendance level has the most scholars?', how: 'U-CHRON 028 (Cumulative CA Status) shows scholars by level, based on the percent of school days each has missed. Only Satisfactory is on track.', reps: ['U-CHRON-028'],
      opts: [['sat', 'Satisfactory · less than 5%'], ['risk', 'At risk · 5–9.9%'], ['mod', 'Moderate chronic · 10–19.9%'], ['sev', 'Severe chronic · 20% or more']],
      say: {
        sat: ['This is where every scholar should be.', 'Keep those scholars here with recognition, then look at the other three levels. Every scholar at 5% or more needs a stronger response, so don\'t count Tier 1 as working from this group alone.', 'recognize'],
        risk: ['Tier 1 needs to be stronger.', 'These scholars are not chronically absent yet, but they are already missing too much school. Act now with early, personal outreach before they reach 10%.', 'outreach'],
        mod: ['These scholars are already chronically absent.', 'Strengthen Tier 1 for the whole school, and give these scholars Tier 2 support matched to the reason they are missing school.', 'engage'],
        sev: ['This is urgent.', 'These scholars need individualized Tier 3 plans with a team behind them. With this many at the most severe level, Tier 1 conditions across the school need to change too.', 'conditions'] } },
    { k: 'where', q: 'Where is chronic absence highest?', how: 'U-CHRON 032 (Chronic by Section) shows the share at risk or satisfactory in each section. Compare grades and classrooms.', reps: ['U-CHRON-032'],
      opts: [['stand', 'One or two grades or sections stand out'], ['even', 'It\'s spread across the school'], ['unsure', 'Not sure yet']],
      say: {
        stand: ['Target the group, not only the scholars.', 'Plan a group fix for the grades or sections that stand out in step 3: a grade-level challenge, a caring adult for every scholar in that grade, or a fix for a shared barrier.', null],
        even: ['It\'s a schoolwide pattern.', 'Put your energy into this month\'s Tier 1 move so every classroom does it.', null],
        unsure: ['Run U-CHRON 032 before the meeting.', 'It shows which sections have the most scholars at risk, so the team can see where to aim.', null] } },
    { k: 'trend', q: 'Compared with last month, is chronic absence better or worse?', how: 'U-CHRON 031 (Chronic DATT) tracks school and district rates over time.', reps: ['U-CHRON-031'],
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
    const fromRate = t.level ? TALK[0].say[t.level][2] : null, fromTrend = t.trend ? TALK[2].say[t.trend][2] : null;
    const mv = move();
    if (fromTrend === 'keep' && mv) return { keep: true, k: mv.k };
    const k = fromTrend && fromTrend !== 'keep' ? fromTrend : fromRate;
    return k ? { k } : null;
  }
  let openQ = null; // the question just answered or reopened stays open so its advice can be read
  function renderStep1() {
    const box = $('#talkBox'); if (!box) return;
    const t = talk(), last = talks()[prevKey()] || {}, mv = move();
    const repChip = (c) => { const r = SYN_INDEX[c]; return `<span class="rep"><b>${esc(c.replace('U-CHRON-', 'U-CHRON '))}</b>${r ? ' ' + esc(r) : ''}</span>`; };
    const answered = TALK.filter((x) => t[x.k]).length;
    const f = talkFocus(t), fp = f && TIER1.find((p) => p.k === f.k);
    const first = TALK.findIndex((x) => !t[x.k]);
    box.innerHTML = `<ol class="talk">${TALK.map((x, i) => { const a = t[x.k], s = a ? x.say[a] : null, lastA = last[x.k] ? (x.opts.find((o) => o[0] === last[x.k]) || [])[1] : '';
        const open = i === first || x.k === openQ; const said = a ? (x.opts.find((o) => o[0] === a) || [])[1] : '';
        if (!open) return `<li class="tq shut ${a ? 'answered' : ''}"><div class="tq-num">${a ? '✓' : i + 1}</div><button type="button" class="tq-open" data-openq="${x.k}"><b>${esc(x.q)}</b>${a ? `<span>${esc(said)} · Change</span>` : ''}</button></li>`;
        return `<li class="tq ${a ? 'answered' : ''}"><div class="tq-num">${i + 1}</div><div class="tq-body"><h3>${esc(x.q)}</h3><p class="how">${x.k === 'near' ? nearHow() : esc(x.how)}${x.k === 'level' ? ' <a href="#ch/1/categories">See the definitions</a>' : ''}</p>
          ${x.k === 'trend' && lastA ? `<p class="small muted">Last month your team said: <b>${esc((TALK[0].opts.find((o) => o[0] === last.level) || [])[1] || lastA)}</b>${mv ? `, and chose <b>${esc((TIER1.find((p) => p.k === mv.k) || {}).name || '')}</b>` : ''}.</p>` : ''}
          <div class="seg talk-seg" role="radiogroup" aria-label="${esc(x.q)}">${x.opts.map(([v, l]) => `<label class="${x.k === 'level' ? 'lv lv-' + v : ''}"><input type="radio" name="talk-${x.k}" value="${v}" data-talk="${x.k}" ${a === v ? 'checked' : ''}><span>${esc(l)}</span></label>`).join('')}</div>
          ${s ? `<div class="tq-say"><b>${esc(s[0])}</b> ${esc(s[1])}${x.k === 'where' && a === 'stand' ? ' <a href="#team/3">Plan the group fix →</a>' : ''}</div>` : ''}</div></li>`; }).join('')}</ol>
      <div class="talk-sum ${answered === TALK.length ? 'ready' : ''}"><div><p class="eyebrow">This month's read · ${answered} of ${TALK.length} answered</p>
        ${f ? (f.keep ? `<p><b>Keep going with ${esc(fp ? fp.name : 'last month\'s move')}.</b> It's working; confirm it's happening in every classroom.</p>` : `<p>Suggested Tier 1 focus: <b>${esc(fp ? fp.name : '')}</b>. ${fp ? esc(fp.why) : ''}</p>`) : '<p>Answer the questions to get a suggested focus.</p>'}</div>
        <button type="button" class="btn orange" data-cyc="2">Next: choose this month's move →</button></div>
      <p class="hint">Answers are saved on this device by month, so next month's meeting can compare. Reports with names stay in Synergy. <a href="#ch/5/synergy">Synergy report guide</a></p>`;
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
      (() => { const t = talk(), n = TALK.filter((x) => t[x.k]).length; return n ? (t.level ? 'Most: ' + (TALK[0].opts.find((o) => o[0] === t.level) || [''  , ''])[1].split(' · ')[0] : n + ' of 4 answered') : '10-minute data talk'; })(),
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
    mountKits();
    if (step === 1) renderStep1();
    if (step === 2) renderStep2();
    if (step === 3) renderStep3();
    const sch = window.S5 && S5.scholars ? S5.scholars() : [];
    const p1 = $('#p1Next'); if (p1) p1.hidden = !sch.length;
  }

  function renderStep2() {
    const r = ratings(), m = move(), sug = suggestion();
    $('#t1Check').innerHTML = `<div class="card"><div class="spread"><h3>How strong is our foundation?</h3><span class="muted small">${esc(summaryLine().text)}</span></div>
      <p class="muted small" style="margin-top:0">Rate each practice together. Saved on this device.</p>${rateBar()}
      ${TIER1.map((p) => `<div class="chk-row" data-k="${p.k}">${ICON(...T1_ICON[p.k])}<div><b>${esc(p.name)}</b><span>${esc(p.check)}</span><details class="t1-more"><summary>What it looks like · who owns it</summary><p>${esc(p.why)}</p><ul>${p.looks.map((x) => `<li>${esc(x)}</li>`).join('')}</ul><p><b>Owner:</b> ${esc(p.owner)}</p>${T1_RES[p.k] ? resCards(T1_RES[p.k]) : ''}<div class="readmore">${p.go.map(([l, h]) => `<a href="${esc(h)}"${/\.md$/.test(h) ? ' download' : ''}>${esc(l)}</a>`).join('')}</div></details></div>${rateSeg(p, 'team')}</div>`).join('')}</div>`;
    const pick = m ? m.k : (sug ? sug.k : TIER1[0].k);
    const mp = m && TIER1.find((p) => p.k === m.k);
    $('#t1Move').innerHTML = m && !m.editing ? `<div class="move-card"><p class="eyebrow">This month's schoolwide move</p><h3>${esc(mp ? mp.name : '')}</h3>
        ${m.what ? `<p>${esc(m.what)}</p>` : ''}<p class="small">${m.owner ? `<b>Owner:</b> ${esc(m.owner)} · ` : ''}${m.check ? `<b>Check at:</b> ${esc(niceDate(m.check))}` : ''}</p>
        ${mp && T1_RES[mp.k] ? `<p class="eyebrow" style="margin-top:12px">Use these for ${esc(mp.name.toLowerCase())}</p>${resCards(T1_RES[mp.k])}` : ''}
        <div class="row"><button class="btn secondary small" type="button" id="mvEdit">Edit</button><button class="btn secondary small" type="button" id="mvDone">Done: choose next month's move</button></div></div>`
      : `<div class="card move-form"><h3>Choose one schoolwide move for this month</h3>${sug && !m ? `<p class="muted small">Suggested from your ${Object.keys(ratings()).length ? 'ratings and ' : ''}step 1 data talk: <b>${esc(sug.name)}</b>.</p>` : ''}
        <div class="grid g2">
          <div><label class="field" for="mvK">Tier 1 practice</label><select class="input" id="mvK">${TIER1.map((p) => `<option value="${p.k}" ${p.k === pick ? 'selected' : ''}>${esc(p.name)}${r[p.k] ? ' (' + RATE.find((x) => x[0] === r[p.k])[1].toLowerCase() + ')' : ''}</option>`).join('')}</select></div>
          <div><label class="field" for="mvOwner">Owner</label><input class="input" id="mvOwner" value="${esc(m ? m.owner : '')}" placeholder="Name or role, like Principal or 3rd-grade team"></div>
          <div style="grid-column:1/-1"><label class="field" for="mvWhat">What we'll do</label><input class="input" id="mvWhat" value="${esc(m ? m.what : '')}" placeholder="Same-day calls for every unverified absence, starting Monday"></div>
          <div><label class="field" for="mvCheck">Check progress at</label><input class="input" id="mvCheck" type="date" value="${esc(m ? m.check : nextMonth())}"></div>
        </div><p class="hint" id="mvLooks"></p><div class="row" style="margin-top:12px"><button class="btn orange" type="button" id="mvSave">Save this month's move</button>${m ? '<button class="btn ghost" type="button" id="mvCancel">Cancel</button>' : ''}</div><div id="mvRes"></div></div>`;
    const looks = () => { const p = TIER1.find((x) => x.k === $('#mvK').value); $('#mvLooks').textContent = p ? 'Looks like: ' + p.looks.join('; ') + '.' : ''; $('#mvRes').innerHTML = p && T1_RES[p.k] ? `<details class="drawer more" style="margin-top:16px"><summary>Resources for this practice (${T1_RES[p.k].filter((id) => RES[id]).length})</summary><div>${resCards(T1_RES[p.k])}</div></details>` : ''; };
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
    const oq = e.target.closest('[data-openq]'); if (oq) { openQ = oq.dataset.openq; renderStep1(); const r = $(`[data-talk="${openQ}"]`); if (r) r.focus({ preventScroll: true }); return; }
    const t = e.target.closest('[data-t1],[data-t1close],[data-cyc]');
    if (!t) return;
    if (t.dataset.t1 !== undefined) { sel.home = sel.home === t.dataset.t1 ? null : t.dataset.t1; store.set('s5_t1sel', sel.home); renderHome(); const d = $('#t1Detail'); if (sel.home && d && window.innerWidth < 900) d.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }
    else if (t.dataset.t1close !== undefined) { sel.home = null; store.set('s5_t1sel', null); renderHome(); }
    else if (t.dataset.cyc) { e.preventDefault(); const n = Number(t.dataset.cyc); if (location.hash !== '#team/' + n) history.replaceState(null, '', '#team/' + n); team(n); const b = $('#cycNav'); if (b && window.scrollY > b.getBoundingClientRect().top + window.scrollY) b.scrollIntoView({ block: 'start' }); }
  });
  document.addEventListener('change', (e) => {
    const tk = e.target.closest('[data-talk]'); if (tk) { setTalk(tk.dataset.talk, tk.value); openQ = tk.dataset.talk; renderStep1(); renderCycle(); return; }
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

  window.SYS = { res: () => RES, cards: resCards, home: renderHome, team, dataChanged() { if ($('#view-team.active')) team(); }, tier1: TIER1 };
})();
