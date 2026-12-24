/* Strive for Less Than 5: guides and templates as readable, printable pages (Dec 2026).
   These replace raw .md and .csv downloads. The original files are still in tools/. */
(function () {
  'use strict';
  const line = (l) => `<p class="fill"><b>${l}</b><span></span></p>`;
  const lines = (a) => a.map(line).join('');
  const list = (a) => `<ul>${a.map((x) => `<li>${x}</li>`).join('')}</ul>`;
  const TOOLS = {
    caring: { t: 'Caring conversation guide', lead: 'Five questions to ask a scholar or family, and what to write down.',
      html: `<h2>Ask</h2><ol><li>What is going well?</li><li>What makes it easier to come to school?</li><li>What gets in the way?</li><li>What do you say, or what does your scholar say, about school?</li><li>What support would make the biggest difference?</li></ol>
        <h2>Before you finish, write down</h2>${lines(['What we think is getting in the way', 'The next step we agreed on', 'Who owns it', 'When we will check back'])}
        <p class="note">A caring conversation is outreach. It becomes the intervention only when ongoing adult support is the matched plan, with a set schedule and reviews.</p>`,
      next: [['Find the root cause', '#tool/root-cause'], ['Start a plan for this scholar', '#support']] },
    'root-cause': { t: 'Root cause interview guide', lead: 'Find out why before you choose what to do.',
      html: `<h2>Look at four things together</h2>${list(['The attendance pattern', 'What the scholar says', 'What the family says', 'What school staff know'])}
        <h2>Which reason fits best?</h2><dl class="why"><dt>Barrier</dt><dd>Something prevents getting to school, like transportation, health or housing.</dd><dt>Aversion</dt><dd>Something about school is being avoided, like anxiety, a class or peers.</dd><dt>Disengagement</dt><dd>Connection or relevance is weak.</dd><dt>Misconception</dt><dd>The impact of absences is misunderstood, like "excused absences don't count."</dd></dl>
        <h2>Finish this sentence</h2>${lines(['We believe the main attendance barrier is', 'because'])}
        <p class="note">Then choose the smallest response that matches that reason.</p>`,
      next: [['Find a matched intervention', '#interventions'], ['Start a plan for this scholar', '#support']] },
    action: { t: 'Action or intervention?', lead: 'A quick check for every plan.',
      html: `<dl class="why"><dt>Action</dt><dd>Something staff did: a call, letter, referral, resource link or conference. By itself, it is not an intervention.</dd><dt>Intervention</dt><dd>A planned response that removes the barrier, changes a condition, builds a skill or relationship, or otherwise addresses the reason for absence.</dd></dl>
        <h2>Write down for every intervention</h2>${lines(['Root cause', 'Intervention', 'Owner', 'How often', 'How we know it was delivered', 'How we know the barrier is smaller', 'What happened to attendance', 'Day 10, 20 and 30 decisions'])}`,
      next: [['Practice telling them apart', '#practice'], ['Find an intervention', '#interventions']] },
    review: { t: 'Day 10/20/30 review', lead: 'Three short check-ins, counted in school days.', csv: 'tools/10_20_30_Day_Review_Template.csv',
      html: `<div class="tbl"><table><thead><tr><th>Check-in</th><th>Was it delivered?</th><th>Is the barrier smaller?</th><th>Attendance now</th><th>Decision</th></tr></thead><tbody>${[10, 20, 30].map((d) => `<tr><th>Day ${d}</th><td></td><td></td><td></td><td></td></tr>`).join('')}</tbody></table></div>
        <p class="note">Decide each time: continue, adjust, fade or intensify.</p>`,
      next: [['Plans I need to review', '#cases']] },
    plan: { t: 'Attendance plan', lead: 'One page for one scholar. Use a local ID, never a name.', csv: 'tools/Attendance_Plan_Template.csv',
      html: `<h2>What we know</h2>${lines(['Scholar (local ID)', 'Attendance pattern', 'Current absence %', 'Root cause', 'Specific barrier or need', 'What the scholar says', 'What the family says', 'Strengths and motivators'])}
        <h2>What we will do</h2>${lines(['Matched intervention', 'Owner', 'Partners', 'How often', 'Start date', 'Goal'])}
        <h2>Did it work?</h2>${lines(['Was it delivered?', 'Is the barrier smaller?', 'What happened to attendance?', 'Day 10 decision', 'Day 20 decision', 'Day 30 decision'])}`,
      next: [['Build this plan step by step', '#support'], ['Day 10/20/30 review', '#tool/review']] },
    agenda: { t: 'Attendance Team meeting agenda', lead: 'Principal, Family Support Specialist, Teacher, Secretary, and KSSN Coordinator if applicable. About 55 minutes.',
      html: `${lines(['School', 'Date', 'Facilitator', 'Note-taker'])}
        <p class="note">Open in Synergy first: U-CHRON 028, 032 and 031, and ATD406 (daily) or ATP405 (period). Names stay in Synergy.</p>
        <h2>1. Look schoolwide · 10 min</h2>${lines(['Scholars at each level (U-CHRON 028): Satisfactory, under 5%', 'At risk, 5–9.9%', 'Moderate chronic, 10–19.9%', 'Severe chronic, 20% or more', 'Where it is highest (U-CHRON 032)', 'Better, same or worse than last month (U-CHRON 031)', 'Close-to-10% list pulled, adults assigned'])}
        <h2>2. Strengthen Tier 1 · 15 min</h2>${lines(["Did last month's move happen in every classroom?", "This month's schoolwide move", 'What we will do', 'Owner and check date', 'Grade-level challenge leader (U-CHRON 026)'])}
        <h2>3. Target groups · 15 min</h2>${lines(['Groups above the school rate', 'Shared pattern or barrier', 'Group fix and owner'])}
        <h2>4. Individual plans · 10 min</h2>${lines(['Day 10/20/30 reviews due and decisions', 'New Tier 2 and 3 plans: cause, intervention, owner'])}
        <h2>5. Next steps · 5 min</h2><div class="tbl"><table><thead><tr><th>Who</th><th>Does what</th><th>By when</th></tr></thead><tbody>${'<tr><td></td><td></td><td></td></tr>'.repeat(3)}</tbody></table></div>
        ${lines(['Barriers to raise with the school or district'])}
        <p class="muted small">Adapted from the Strive for 5 Attendance Toolkit (Attendance Works).</p>`,
      next: [['Run the meeting on screen', '#team/1']] }
  };
  function render(id) {
    const x = TOOLS[id] || TOOLS.caring, box = document.getElementById('toolBox'); if (!box) return;
    box.innerHTML = `<p class="crumbs no-print"><a href="#home">Home</a> · <a href="#library">Resources</a></p>
      <article class="tool-page"><h1>${x.t}</h1><p class="lead">${x.lead}</p>
      <div class="row no-print"><button type="button" class="btn orange" id="toolPrint">Print</button>${x.csv ? `<a class="btn secondary" href="${x.csv}" download>Download as spreadsheet</a>` : ''}</div>
      ${x.html}
      <div class="tool-next no-print"><h2>Next</h2>${x.next.map(([l, h]) => `<a href="${h}">${l} →</a>`).join('')}</div></article>`;
    document.getElementById('toolPrint').onclick = () => window.print();
  }
  window.TOOLS = { render, list: TOOLS };
})();
