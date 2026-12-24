/* Strive for Less Than 5: guides and templates staff can use on screen or on paper (Dec 2026).
   Root-cause signs come from the Playbook, p. 32. Matched interventions come from engine.js.
   Notes stay in memory until the page is closed. They are never saved or sent. */
(function () {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (v) => String(v == null ? '' : v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const slug = (n) => n.replace(/\W+/g, '-').toLowerCase();
  const drafts = {}; // tool id -> field key -> value
  let cur = 'caring';
  const val = (k) => (drafts[cur] || {})[k];

  /* ---------- building blocks ---------- */
  const note = (k, label, o = {}) => `<label class="nt${o.wide ? ' wide' : ''}"><b>${label}</b>${o.hint ? `<small>${o.hint}</small>` : ''}<textarea data-k="${k}" rows="${o.rows || 1}">${esc(val(k) || '')}</textarea></label>`;
  const box = (k, label) => `<label class="ck"><input type="checkbox" data-k="${k}"${val(k) ? ' checked' : ''}><span>${label}</span></label>`;
  const pick = (k, opts) => `<div class="seg pk" role="radiogroup">${opts.map(([v, l]) => `<label class="pk-${v}"><input type="radio" name="t-${k}" data-k="${k}" value="${v}"${val(k) === v ? ' checked' : ''}><span>${l}</span></label>`).join('')}</div>`;
  const step = (n, color, title, body, sub) => `<section class="ts ts-${color}"><header><i>${n}</i><div><h2>${title}</h2>${sub ? `<p>${sub}</p>` : ''}</div></header><div class="ts-in">${body}</div></section>`;
  const say = (t) => `<blockquote class="say">${t}</blockquote>`;
  const SAFE = '<p class="safe"><b>If you hear that a scholar may be unsafe,</b> follow your building\'s safety and reporting steps right away. Don\'t wait for the Attendance Team.</p>';

  /* ---------- root causes (Playbook p. 32) ---------- */
  const ROOTS = {
    Barrier: { c: 'orange', d: 'Something gets in the way of getting to school.', s: ['Chronic or acute illness', 'Family responsibilities or home situation', 'Poor transportation', 'Housing or food insecurity', 'Trauma or community violence', 'No access to a needed service or technology'] },
    Aversion: { c: 'berry', d: 'Something at school makes the scholar want to stay away.', s: ['Struggling academically or behaviorally', 'Anxiety', 'Social or peer challenges', 'School doesn\'t feel welcoming', 'Discipline or suspensions', 'Possible unmet disability need'] },
    Disengagement: { c: 'teal', d: 'School doesn\'t feel connected or worth it.', s: ['Bored or not challenged', 'No meaningful relationship with an adult at school', 'Not enough academic or behavior support', 'Behind on credits', 'Work conflicts with school'] },
    Misconception: { c: 'gold', d: 'The impact of missing school is misunderstood.', s: ['"Excused absences don\'t count"', '"Two days a month is no big deal"', 'Didn\'t realize the total', 'Stays home for any symptom', '"It only matters in older grades"', '"Suspensions don\'t count"'] }
  };
  const needsOf = (r) => (typeof matcherNeeds !== 'undefined' && matcherNeeds[r]) || [];
  const firstIv = (n) => (typeof interventionMap !== 'undefined' && (interventionMap[n] || [])[0]) || null;

  const qs = (who, open, list) => `<div class="ask-set" data-who="${who}"><h3>${{ scholar: 'Ask the scholar', family: 'Ask the family', staff: 'Ask school staff' }[who]}</h3><p class="lbl">Open with</p>${say(open)}<ol class="qs">${list.map((q) => `<li>${q}</li>`).join('')}</ol>${note('n-' + who, 'What you heard', { rows: 3, wide: 1 })}</div>`;

  function rootResult() {
    const t = Object.keys(ROOTS).map((r) => [r, ROOTS[r].s.filter((_, i) => val(`s-${r}-${i}`)).length]).sort((a, b) => b[1] - a[1]);
    if (!t[0][1]) return '<p class="muted">Check what you heard above. The reason with the most signs will show here, with matched supports.</p>';
    const top = t.filter((x) => x[1] === t[0][1]);
    return `<p class="rr-top">${top.length > 1 ? 'More than one reason fits: ' : 'Points most to: '}<b>${top.map((x) => x[0]).join(' and ')}</b></p>
      <p>${top.length > 1 ? 'Ask the scholar and family which one matters most, and start there.' : 'Check this with the scholar and family, then bring it to the Attendance Team. The plan comes from the team.'}</p>
      ${top.map(([r]) => `<div class="rr rr-${ROOTS[r].c}"><b>${r}: matched supports</b><ul>${needsOf(r).map((n) => { const iv = firstIv(n); return `<li><a href="#interventions/${slug(n)}">${esc(n)}</a>${iv ? ` <span>${esc(iv.name)}</span>` : ''}</li>`; }).join('')}</ul></div>`).join('')}
      ${top.length === 1 ? `<button type="button" class="btn orange no-print" data-startroot="${top[0][0]}">Start a plan with this reason</button>` : ''}`;
  }

  /* ---------- Day 10/20/30 decision (same rules as My plans) ---------- */
  const DEC = { delivery: ['Fix delivery first', 'The plan hasn\'t really been tried yet. Find out what got in the way, then restart it.', 'gold'], adjust: ['Adjust the plan', 'It was delivered but isn\'t moving the barrier or attendance. Go back to the scholar and family and recheck the reason.', 'orange'], intensify: ['Intensify', 'It was delivered and the barrier is getting worse. Bring it to the Attendance Team this week and add support.', 'berry'], keep: ['Keep going', 'It\'s working. Tell the scholar and family what you see, and stay with the plan.', 'green'], fade: ['Start to step down', 'It worked. Recognize the progress, reduce support a little at a time, and keep watching attendance.', 'green'] };
  function decide(d) {
    const del = val('del' + d), bar = val('bar' + d), att = val('att' + d);
    if (!del || !bar || !att) return '<p class="muted">Answer all three to see a suggested decision.</p>';
    const k = del !== 'yes' ? 'delivery' : bar === 'worse' ? 'intensify' : bar === 'same' || att === 'worse' ? 'adjust' : d === 30 && att === 'better' ? 'fade' : 'keep';
    return `<div class="dec dec-${DEC[k][2]}"><b>${DEC[k][0]}</b><p>${DEC[k][1]}</p></div>`;
  }
  const dueOf = (d) => { const s = val('start'); return s && window.S5 && S5.schoolDate ? S5.schoolDate(s, d) : ''; };

  /* ---------- action or intervention ---------- */
  function verdict() {
    const a = ['t1', 't2', 't3'].map(val); if (a.some((x) => !x)) return '<p class="muted">Answer all three to find out.</p>';
    if (a.every((x) => x === 'yes')) return '<div class="dec dec-green"><b>That\'s an intervention.</b><p>Write it down below and set the Day 10 review.</p></div>';
    if (a[0] !== 'yes') return '<div class="dec dec-gold"><b>That\'s an action.</b><p>It can still help, but it doesn\'t change why the scholar is missing school. Find the reason, then choose a support that fits it.</p></div>';
    return `<div class="dec dec-gold"><b>Almost there.</b><p>It fits the reason. To make it an intervention, add ${[a[1] !== 'yes' && 'an owner and a schedule', a[2] !== 'yes' && 'a date to check whether it worked'].filter(Boolean).join(' and ')}.</p></div>`;
  }

  /* ---------- attendance plan ---------- */
  const EX = { id: 'Example 07', pattern: 'Absent most Mondays, late twice a week', pct: '14%', root: 'Barrier', need: 'Transportation', svoice: '"If I miss the bus there\'s no other way to get here."', fvoice: 'Caregiver starts work at 6 a.m. and can\'t drive', strengths: 'Loves art, close with a cousin in the same grade', iv: 'Primary and backup ride plan: bus, then ride with cousin\'s family', owner: 'Attendance Team. FSS talks with the family; Secretary checks arrival', partners: 'Cousin\'s family', often: 'Arrival checked every morning', start: '', goal: 'No more than 1 absence in the next 20 school days', checkin: 'Office greets the scholar by name at arrival' };
  const sel = (k, label, opts) => `<label class="nt"><b>${label}</b><select data-k="${k}"><option value="">Choose…</option>${opts.map((o) => `<option${val(k) === o ? ' selected' : ''}>${esc(o)}</option>`).join('')}</select></label>`;
  function planMatch() {
    const n = val('need'), list = n && typeof interventionMap !== 'undefined' ? interventionMap[n] || [] : [];
    return list.length ? `<div class="match no-print"><b>Supports that fit ${esc(n.toLowerCase())}</b>${list.map((x) => `<button type="button" data-useiv="${esc(x.name)}" data-useowner="${esc(x.owner)}"><span>${esc(x.name)}<small>${esc(x.owner)}</small></span><em>Use this</em></button>`).join('')}<a href="#interventions/${slug(n)}">See the steps →</a></div>` : '<p class="muted no-print">Choose the reason and the specific need above to see supports that fit.</p>';
  }

  const TOOLS = {
    'root-cause': { t: 'Root cause interview guide', icon: ['search', 'gold'], lead: 'Questions to ask, what to listen for, and which support fits what you hear.', when: 'A scholar has missed 10% or more, or a plan isn\'t working', who: 'Whoever knows the scholar and family best', time: '15 to 20 minutes',
      html: () => step(1, 'blue', 'Look at the pattern', `<div class="cks">${['Same day of the week', 'Before or after weekends and breaks', 'Same class or period', 'Often late or leaves early', 'Several days in a row', 'Scattered days', 'Started after a change'].map((x, i) => box('p' + i, x)).join('')}</div>`, 'A pattern tells you when, not why. Take it into the conversation as a question.')
        + step(2, 'teal', 'Ask and listen', `<div class="who-tabs no-print" role="group" aria-label="Who are you talking with?">${[['scholar', 'Scholar'], ['family', 'Family'], ['staff', 'School staff']].map(([k, l]) => `<button type="button" data-whotab="${k}" aria-pressed="${(val('_who') || 'scholar') === k}">${l}</button>`).join('')}</div>`
          + qs('scholar', 'I\'m glad you\'re here. I noticed you\'ve missed some days, and I want to understand what\'s been going on. You\'re not in trouble.', ['What\'s a good day at school like for you?', 'Walk me through a morning when you don\'t make it here. What happens?', 'Is there a class, a place or a person that makes it hard to come?', 'Which adult here do you talk to when something\'s wrong?', 'What\'s one thing that would make tomorrow easier?'])
          + qs('family', 'We\'ve missed [Scholar]. They\'ve been out [number] days this year. I\'m reaching out to see how we can help.', ['What does [Scholar] say about school at home?', 'On the mornings they miss, what gets in the way?', 'Has anything changed lately, at home or at school?', 'How do you decide when it\'s a stay-home day?', 'What has helped before? What would help most now?'])
          + qs('staff', 'I\'m trying to understand why [Scholar] is missing school. What are you seeing?', ['When did you first notice a change?', 'What is the scholar like on days they\'re here: work, friends, mood?', 'Which adult has the strongest connection with them?', 'What has already been tried, and did it change anything?']) + SAFE, 'Talk with the scholar and the family. Ask one question, then wait.')
        + step(3, 'orange', 'Check what you heard', `<div class="roots">${Object.keys(ROOTS).map((r) => `<fieldset class="root root-${ROOTS[r].c}"><legend>${r}</legend><p>${ROOTS[r].d}</p>${ROOTS[r].s.map((x, i) => box(`s-${r}-${i}`, x)).join('')}</fieldset>`).join('')}</div>`, 'Check only what someone told you or you can see in the record.')
        + step(4, 'green', 'Name the reason and match a support', `<div class="live no-print" id="live-root" aria-live="polite">${rootResult()}</div><div class="nts">${note('main', 'We believe the main reason is', { wide: 1 })}${note('because', 'because we heard or saw', { wide: 1, rows: 2 })}${note('next', 'The support we\'ll try first', { wide: 1 })}${note('own', 'Owner')}${note('check', 'Check back on')}</div>`) },

    caring: { t: 'Caring conversation guide', icon: ['heart', 'berry'], lead: 'What to say, in five short steps, when a scholar has been missing school.', when: 'After a few absences, or any time you\'re concerned', who: 'Any adult the scholar or family trusts', time: '5 to 10 minutes',
      html: () => step(1, 'berry', 'Connect first', say('Hi, this is [name] from [School]. I work with [Scholar], and I wanted to tell you something good: [a real strength].'), 'Start with something true and positive.')
        + step(2, 'blue', 'Share what you\'ve noticed', say('[Scholar] has missed [number] days so far. We miss them when they\'re not here.'), 'Give the number once. No blame, no warning.')
        + step(3, 'teal', 'Ask, then listen', `<ol class="qs"><li>What\'s going well?</li><li>What makes it easier to get to school?</li><li>What gets in the way?</li><li>How does [Scholar] feel about school right now?</li><li>What support would make the biggest difference?</li></ol>${note('heard', 'What you heard', { rows: 3, wide: 1 })}${SAFE}`, 'Let silence do some of the work.')
        + step(4, 'orange', 'Agree on one next step', `${say('So the hardest part is [what they said]. What if we try [one idea]? I\'ll take care of [your part].')}<div class="nts">${note('step', 'The next step we agreed on', { wide: 1 })}${note('own', 'Who will do it')}${note('when', 'By when')}</div>`, 'One step that fits what they told you.')
        + step(5, 'green', 'Follow up', `${say('I\'ll call you on [day] to see how it\'s going. Thank you for talking with me.')}<div class="nts">${note('back', 'I\'ll check back on')}${note('share', 'Who on the Attendance Team needs to know')}</div>`, 'Keep the promise, even if nothing has changed.')
        + `<section class="swap"><h2>Say it this way</h2><div class="tbl"><table><thead><tr><th>Instead of</th><th>Try</th></tr></thead><tbody>${[['Why do you keep missing school?', 'What\'s been making it hard to get here?'], ['You need to be here every day.', 'We miss you when you\'re not here.'], ['These absences are becoming a problem.', 'I want to help before this gets harder to catch up from.'], ['Do you have a doctor\'s note?', 'How are they feeling? What do you need from us?']].map(([a, b]) => `<tr><td>${a}</td><td><b>${b}</b></td></tr>`).join('')}</tbody></table></div></section>
          <section class="swap"><h2>If you hear this</h2><dl class="hear">${[['"They were all excused."', 'Thank you for letting us know each time. Even excused days are missed learning, so let\'s look at how to help them catch up and be here more.'], ['"We\'re dealing with a lot right now."', 'I\'m sorry. You don\'t have to share details. What\'s one thing we could take off your plate?'], ['"They just don\'t want to go."', 'That helps to know. When did it start? Is there a part of the day they talk about most?'], ['The person is upset', 'I hear you, and I\'m glad you told me. Let me look into that and call you back by [day].']].map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join('')}</dl></section>
          <p class="note"><b>This is outreach, not the intervention.</b> If the same reason keeps coming up, use the root cause guide and match a support.</p>`,
      next: [['Find the root cause', '#tool/root-cause'], ['Get a text, email or call script', '#messages/consecutive']] },

    action: { t: 'Action or intervention?', icon: ['layers', 'teal'], lead: 'Three questions that show whether a plan will change attendance.', when: 'Writing or reviewing any plan', who: 'Attendance Team', time: '2 minutes',
      html: () => step(1, 'teal', 'Test it', `${note('what', 'What are you planning to do?', { wide: 1 })}<div class="tests">${[['t1', 'Does it change the reason the scholar is missing school?'], ['t2', 'Does it have an owner and a schedule?'], ['t3', 'Will you check whether it worked at Day 10, 20 and 30?']].map(([k, q]) => `<div><b>${q}</b>${pick(k, [['yes', 'Yes'], ['no', 'No']])}</div>`).join('')}</div><div class="live no-print" id="live-verdict" aria-live="polite">${verdict()}</div>`, 'You need three yeses.')
        + step(2, 'orange', 'Turn an action into an intervention', `<div class="tbl"><table><thead><tr><th>Reason</th><th>Action</th><th>Intervention</th></tr></thead><tbody>${[['No reliable ride', 'Called home about absences', 'A primary and backup ride plan, with arrival checked each morning'], ['Anxiety about school', 'Referred to the counselor', 'Small-group calming skills twice a week and a calm arrival spot'], ['No adult connection', 'Talked with the scholar once', 'A daily check-in with one trusted adult'], ['"Excused days don\'t count"', 'Sent a letter', 'A meeting with the family to look at total days, set a goal and track it together']].map((r) => `<tr><td>${r[0]}</td><td>${r[1]}</td><td><b>${r[2]}</b></td></tr>`).join('')}</tbody></table></div>`, 'Actions matter. They just aren\'t the plan.')
        + step(3, 'green', 'Write it down', `<div class="nts">${note('root', 'Reason for the absences', { wide: 1 })}${note('iv', 'Intervention', { wide: 1 })}${note('own', 'Owner')}${note('often', 'How often')}${note('proof', 'How we\'ll know it happened')}${note('smaller', 'How we\'ll know the reason is getting smaller')}</div>`),
      next: [['Practice telling them apart', '#practice'], ['Find an intervention', '#interventions']] },

    review: { t: 'Day 10/20/30 review', icon: ['check', 'green'], lead: 'Answer three questions at each check-in and get a suggested decision.', when: 'Day 10, 20 and 30 of any plan, counted in school days', who: 'Plan owner and Attendance Team', time: '3 minutes per scholar', csv: 'tools/10_20_30_Day_Review_Template.csv',
      html: () => `<div class="nts top-nts">${note('id', 'Scholar (local ID, not a name)')}<label class="nt"><b>Plan start date</b><input type="date" data-k="start" value="${esc(val('start') || '')}"></label>${note('iv', 'Intervention')}${note('pct', 'Absence % at the start')}</div>`
        + [10, 20, 30].map((d, i) => step(d, ['blue', 'orange', 'green'][i], `Day ${d}<span class="due" id="due-${d}">${dueOf(d)}</span>`, `<div class="tests"><div><b>Did the support happen as planned?</b>${pick('del' + d, [['yes', 'Yes'], ['some', 'Partly'], ['no', 'No']])}</div><div><b>Is the reason for absences getting smaller?</b>${pick('bar' + d, [['smaller', 'Smaller'], ['same', 'Same'], ['worse', 'Worse']])}</div><div><b>Attendance since the last check-in?</b>${pick('att' + d, [['better', 'Better'], ['same', 'Same'], ['worse', 'Worse']])}</div></div><div class="live no-print" id="live-d${d}" aria-live="polite">${decide(d)}</div><div class="nts">${note('pct' + d, 'Absence % now')}${note('dec' + d, 'What we decided')}</div>`, ['Is it really happening?', 'Is it helping?', 'Did it work?'][i])).join(''),
      next: [['Plans I need to review', '#cases'], ['Rethink the root cause', '#tool/root-cause']] },

    plan: { t: 'Attendance plan', icon: ['heart', 'berry'], lead: 'One page for one scholar, built by the Attendance Team with the family.', when: 'A scholar has missed 10% or more', who: 'Attendance Team with the scholar and family', time: '15 minutes', csv: 'tools/Attendance_Plan_Template.csv', example: 1,
      html: () => step(1, 'blue', 'What we know', `<div class="nts">${note('id', 'Scholar (local ID, not a name)')}${note('pct', 'Absence % now')}${note('pattern', 'Attendance pattern', { wide: 1 })}${note('svoice', 'What the scholar says', { wide: 1, rows: 2 })}${note('fvoice', 'What the family says', { wide: 1, rows: 2 })}${note('strengths', 'Strengths and what motivates them', { wide: 1 })}</div>`)
        + step(2, 'orange', 'Why it\'s happening', `<div class="nts">${sel('root', 'Main reason', Object.keys(ROOTS))}${sel('need', 'Specific need', val('root') ? needsOf(val('root')) : [])}</div><p class="muted small no-print">Not sure? <a href="#tool/root-cause">Use the root cause guide</a> first.</p>`)
        + step(3, 'green', 'What we\'ll do', `<div class="live" id="live-match">${planMatch()}</div><div class="nts">${note('iv', 'Intervention', { wide: 1 })}${note('owner', 'Who does what')}${note('partners', 'Partners')}${note('often', 'How often')}<label class="nt"><b>Start date</b><input type="date" data-k="start" value="${esc(val('start') || '')}"></label>${note('goal', 'Goal', { wide: 1, hint: 'A number and a date, like "no more than 1 absence in the next 20 school days"' })}${note('checkin', 'What the scholar will notice this week', { wide: 1 })}</div>`)
        + step(4, 'berry', 'When we\'ll check', `<div class="dues">${[10, 20, 30].map((d) => `<div><b>Day ${d}</b><span id="due-${d}">${dueOf(d) || '&nbsp;'}</span></div>`).join('')}</div><p class="muted small no-print">Add a start date to fill these in. They skip breaks and days off.</p>`),
      next: [['Build and save this plan step by step', '#support'], ['Day 10/20/30 review', '#tool/review']] },

    agenda: { t: 'Attendance Team meeting agenda', icon: ['people', 'orange'], lead: 'Whole school first, individual scholars last.', when: 'At least once a month', who: 'Principal, FSS, Teacher, Secretary, and KSSN Coordinator if applicable', time: '55 minutes',
      html: () => `<div class="nts top-nts">${note('school', 'School')}${note('date', 'Date')}${note('fac', 'Facilitator')}${note('ntk', 'Note-taker')}</div>
        <section class="before"><h2>Before the meeting</h2><div class="cks">${['Run U-CHRON 028, 032 and 031', 'Run ATD406 (daily) or ATP405 (period)', 'List plan reviews that are due', 'Bring last month\'s move and owner'].map((x, i) => box('b' + i, x)).join('')}</div><p>Names stay in Synergy.</p></section>`
        + step('10<small>min</small>', 'blue', 'Look schoolwide', `<p class="lbl">Scholars at each level (U-CHRON 028)</p><div class="lvls">${[['sat', 'Satisfactory', 'under 5%'], ['risk', 'At risk', '5–9.9%'], ['mod', 'Moderate chronic', '10–19.9%'], ['sev', 'Severe chronic', '20% or more']].map(([k, a, b]) => `<label class="lvl lvl-${k}"><b>${a}</b><small>${b}</small><input data-k="l-${k}" inputmode="numeric" value="${esc(val('l-' + k) || '')}"></label>`).join('')}</div><div class="nts">${note('high', 'Where chronic absence is highest (U-CHRON 032)')}${note('trend', 'Better, same or worse than last month (U-CHRON 031)')}${note('near', 'Adults assigned to scholars close to 10%', { wide: 1 })}</div>`)
        + step('15<small>min</small>', 'green', 'Strengthen Tier 1', `<div class="nts">${note('last', 'Did last month\'s move happen in every classroom?', { wide: 1 })}${note('move', 'This month\'s schoolwide move', { wide: 1 })}${note('mown', 'Owner')}${note('mchk', 'Check on')}${note('lead', 'Most improved grade to celebrate (U-CHRON 026)', { wide: 1 })}</div>`)
        + step('15<small>min</small>', 'orange', 'Target groups', `<div class="nts">${note('grp', 'Group above the school rate')}${note('pat', 'Pattern or barrier they share')}${note('fix', 'Group fix')}${note('gown', 'Owner')}</div>`)
        + step('10<small>min</small>', 'berry', 'Individual plans', `<div class="nts">${note('rev', 'Reviews due and what we decided (local IDs)', { wide: 1, rows: 2 })}${note('new', 'New plans: reason, support, owner (local IDs)', { wide: 1, rows: 2 })}</div>`)
        + step('5<small>min</small>', 'teal', 'Who does what by when', `<div class="tbl"><table class="wwb"><thead><tr><th>Who</th><th>Does what</th><th>By when</th></tr></thead><tbody>${[0, 1, 2, 3].map((i) => `<tr>${['a', 'b', 'c'].map((c, j) => `<td><textarea rows="1" data-k="w${i}${c}" aria-label="Row ${i + 1}, ${['who', 'does what', 'by when'][j]}">${esc(val(`w${i}${c}`) || '')}</textarea></td>`).join('')}</tr>`).join('')}</tbody></table></div><div class="nts">${note('raise', 'Barriers to raise with the school or district', { wide: 1 })}</div>`)
        + '<p class="muted small">Adapted from the Strive for 5 Attendance Toolkit (Attendance Works).</p>',
      next: [['Run the meeting on screen', '#team/1'], ['Choose this month\'s Tier 1 move', '#team/2']] }
  };
  const F = () => ICON('heart', 'blue'), K = () => ICON('link', 'orange');
  TOOLS['fss-kssn'] = { plain: 1, icon: ['people', 'green'], t: 'Check who\'s already helping', lead: 'For FSS and KSSN coordinators. Before you contact a family, open the GRPS interventions log. What does it show?',
    html: () => `<p class="draft"><b>Draft</b> for FSS and KSSN to review together.</p>
      <div class="who4">
        <section class="w-fss"><span class="pp">${F()}</span><h2>FSS is helping</h2><p>Talk with the FSS before you call the family.</p></section>
        <section class="w-kssn"><span class="pp">${K()}</span><h2>KSSN is helping</h2><p>Talk with the KSSN coordinator before you call the family.</p></section>
        <section class="w-both"><span class="pp">${F()}${K()}</span><h2>Both are helping</h2><p>Choose one main contact for the family.</p></section>
        <section class="w-none"><span class="pp"><i class="ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 7v10M7 12h10"/></svg></i></span><h2>No one yet</h2><p>Reach out, and let the other person know.</p></section>
      </div>
      <p class="teamline"><b>Does the scholar need a plan?</b> Bring what you know to the Attendance Team. The plan comes from the team.</p>
      <section class="weekly"><h2>Once a week, keep it current</h2><div><section><h3 class="k">KSSN coordinator</h3><p>Tell the FSS which scholars you started working with. Names only. Your notes stay with KSSN.</p></section><section><h3 class="f">FSS</h3><p>Add one entry for each in the log: "KSSN is working with this scholar."</p></section></div></section>
      <p class="muted small">Scholar names belong in the log, never on this site.</p>`,
    next: [['Run the Attendance Team meeting', '#team/1'], ['Caring conversation guide', '#tool/caring']] };
  TOOLS['root-cause'].next = [['See all matched interventions', '#interventions'], ['Write the attendance plan', '#tool/plan']];

  function grow(t) { if (t.tagName !== 'TEXTAREA') return; t.style.height = 'auto'; t.style.height = Math.max(t.scrollHeight + 2, 40) + 'px'; }
  function showWho() { const w = val('_who') || 'scholar'; $$('.ask-set').forEach((s) => s.classList.toggle('on', s.dataset.who === w)); $$('.ask-set.on textarea').forEach(grow); }
  function live() {
    const put = (id, h) => { const e = document.getElementById(id); if (e) e.innerHTML = h; };
    if (cur === 'root-cause') put('live-root', rootResult());
    if (cur === 'action') put('live-verdict', verdict());
    if (cur === 'plan') put('live-match', planMatch());
    [10, 20, 30].forEach((d) => { put('live-d' + d, cur === 'review' ? decide(d) : ''); put('due-' + d, esc(dueOf(d)) || (cur === 'plan' ? '&nbsp;' : '')); });
  }
  function render(id) {
    cur = TOOLS[id] ? id : 'caring'; drafts[cur] = drafts[cur] || {};
    const x = TOOLS[cur], host = $('#toolBox'); if (!host) return;
    host.innerHTML = `<p class="crumbs no-print"><a href="#home">Home</a> · <a href="#library">Resources</a></p>
      <article class="tool-page tool-${cur}"><div class="th">${ICON(...x.icon)}<div><h1>${x.t}</h1><p class="lead">${x.lead}</p></div></div>
      ${x.plain ? '<div class="row tool-acts no-print"><button type="button" class="btn orange" data-toolact="print">Print</button></div>' : `<dl class="facts"><div><dt>Use it when</dt><dd>${x.when}</dd></div><div><dt>Who</dt><dd>${x.who}</dd></div><div><dt>Time</dt><dd>${x.time}</dd></div></dl>
      <div class="row tool-acts no-print"><button type="button" class="btn orange" data-toolact="print">Print</button>${x.example ? '<button type="button" class="btn secondary" data-toolact="example">See an example</button>' : ''}<button type="button" class="btn secondary" data-toolact="clear">Clear my notes</button>${x.csv ? `<a class="btn secondary" href="${x.csv}" download>Download as spreadsheet</a>` : ''}</div>
      <p class="muted small no-print">Type here or print it blank. Notes aren't saved or sent, and they clear when you close or refresh the page. Don't type scholar names.</p>`}
      ${x.html()}
      <div class="tool-next no-print"><h2>Next</h2>${x.next.map(([l, h]) => `<a href="${h}">${l} →</a>`).join('')}</div></article>`;
    showWho(); $$('textarea', host).forEach(grow);
  }
  const host = () => $('#toolBox');
  function onField(e) {
    const t = e.target; if (!t.dataset || !t.dataset.k || !host() || !host().contains(t)) return;
    const d = drafts[cur]; d[t.dataset.k] = t.type === 'checkbox' ? t.checked : t.value; grow(t);
    if (cur === 'plan' && t.dataset.k === 'root') { d.need = ''; render(cur); const n = $('[data-k="need"]'); if (n) n.focus({ preventScroll: true }); return; }
    if (t.tagName !== 'TEXTAREA') live();
  }
  document.addEventListener('input', onField); document.addEventListener('change', onField);
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-toolact],[data-whotab],[data-startroot],[data-useiv]'); if (!b) return;
    if (b.dataset.toolact === 'print') window.print();
    if (b.dataset.toolact === 'clear') { drafts[cur] = {}; render(cur); if (window.S5) S5.toast('Notes cleared'); }
    if (b.dataset.toolact === 'example') { const has = Object.keys(drafts[cur]).some((k) => drafts[cur][k] && drafts[cur][k] !== EX[k]); if (has) { if (window.S5) S5.toast('Clear your notes first to see the example.'); return; } drafts[cur] = Object.assign({}, EX); render(cur); if (window.S5) S5.toast('Example plan shown. Clear my notes starts a blank one.'); }
    if (b.dataset.whotab) { drafts[cur]._who = b.dataset.whotab; $$('[data-whotab]').forEach((x) => x.setAttribute('aria-pressed', x === b)); showWho(); }
    if (b.dataset.startroot && window.S5) S5.startSupport({ root: b.dataset.startroot });
    if (b.dataset.useiv) { drafts[cur].iv = b.dataset.useiv; drafts[cur].owner = b.dataset.useowner; ['iv', 'owner'].forEach((k) => { const f = $(`[data-k="${k}"]`); f.value = drafts[cur][k]; grow(f); }); if (window.S5) S5.toast('Added to the plan'); }
  });
  /* Blank fields print as short writing lines; filled ones keep the height of their text. */
  window.addEventListener('beforeprint', () => $$('#toolBox textarea, #toolBox select, #toolBox input[type=date]').forEach((t) => { t.classList.toggle('mt', !t.value); if (!t.value || (window.CSS && CSS.supports('field-sizing', 'content'))) t.style.height = ''; }));
  window.addEventListener('afterprint', () => $$('#toolBox textarea').forEach(grow));
  window.TOOLS = { render, list: TOOLS };
})();
