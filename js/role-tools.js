/* Strive for Less Than 5: printable tools and resource groups for each role (Dec 2026).
   Home visit steps follow the GRPS Family Support home visit training. Tiers follow the April 2026 framework.
   Drive files listed here were checked on 2026-12-28: anyone with the link can open them. */
(function () {
  'use strict';
  const { note, box, pick, step, say, SAFE, esc, val } = TOOLS.kit;
  const cks = (p, list) => `<div class="cks">${list.map((x, i) => box(p + i, x)).join('')}</div>`;
  const nts = (...x) => `<div class="nts">${x.join('')}</div>`;
  /* a table people can type in or print: cols are headings, rows are a count or a list of row labels */
  const grid = (p, cols, rows) => { const lab = Array.isArray(rows), n = lab ? rows.length : rows; return `<div class="tbl"><table class="wwb${lab ? ' lab' : ''}"><thead><tr>${cols.map((c) => `<th>${c}</th>`).join('')}</tr></thead><tbody>${Array.from({ length: n }, (_, i) => `<tr>${cols.map((c, j) => lab && !j ? `<th scope="row">${rows[i]}</th>` : `<td><textarea rows="1" data-k="${p}${i}-${j}" aria-label="${c.replace(/<[^>]+>/g, '')}, ${lab ? rows[i] : 'row ' + (i + 1)}">${esc(val(`${p}${i}-${j}`) || '')}</textarea></td>`).join('')}</tr>`).join('')}</tbody></table></div>`; };
  const rate = (p, list) => `<div class="tests">${list.map((q, i) => `<div><b>${q}</b>${pick(p + i, [['yes', 'Yes'], ['some', 'Partly'], ['no', 'Not yet']])}</div>`).join('')}</div>`;
  const swap = (title, a, b, rows) => `<section class="swap"><h2>${title}</h2><div class="tbl"><table><thead><tr><th>${a}</th><th>${b}</th></tr></thead><tbody>${rows.map((r) => `<tr><td>${r[0]}</td><td><b>${r[1]}</b></td></tr>`).join('')}</tbody></table></div></section>`;
  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

  Object.assign(TOOLS.list, {
    /* ---------- principal ---------- */
    'staff-meeting': { t: 'Ten-minute attendance segment', icon: ['people', 'blue'], lead: 'A ready-to-run part of your staff meeting, once a month.', when: 'Any monthly staff meeting', who: 'Principal, with one Attendance Team member', time: '10 minutes',
      html: () => nts(note('date', 'Staff meeting date'), note('move', 'This month\'s schoolwide move'))
        + step('2<small>min</small>', 'gold', 'Show where we are', `${say('Here\'s how many of our scholars are at each level today, and how that compares with last month.')}${nts(note('sat', 'Satisfactory (under 5%)'), note('risk', 'At risk (5–9.9%)'), note('mod', 'Moderate chronic (10–19.9%)'), note('sev', 'Severe chronic (20% or more)'))}`, 'Counts come from U-CHRON 028. Show counts, never names.')
        + step('3<small>min</small>', 'teal', 'Talk in pairs', '<ol class="qs"><li>What did you do this week that made a scholar glad to be here?</li><li>What makes it hard to do that every day?</li></ol>', 'Hear from two or three pairs.')
        + step('3<small>min</small>', 'green', 'Practice the move', '<p>Try it out loud. If the move is greeting returning scholars, stand up and practice the greeting. If it\'s the first five minutes of class, have one teacher show theirs.</p>', 'Practice beats a reminder email.')
        + step('2<small>min</small>', 'orange', 'Agree on what everyone will do', nts(note('will', 'Starting tomorrow, every adult will', { wide: 1 }), note('look', 'What I\'ll look for when I visit'), note('back', 'We\'ll check back on')))
        + swap('A topic for each month', 'Month', 'Topic', [['September', 'Learn every name and greet at the door'], ['October', 'What our first numbers say'], ['November', 'Bring attendance into family conferences'], ['December', 'Every day counts until break'], ['January', 'Welcome everyone back'], ['February', 'Recognize improvement'], ['March', 'Who still needs a caring adult?'], ['April', 'Keep class engaging after spring break'], ['May', 'Finish strong'], ['June', 'What worked, and what we\'ll keep']]),
      next: [['Choose this month\'s move', '#team/2'], ['Walk the building', '#tool/walkthrough']] },
    walkthrough: { t: 'Attendance walkthrough', icon: ['home', 'green'], lead: 'What to look for, from the front door to dismissal, that makes scholars want to come back.', when: 'Once a month, or after a new schoolwide move starts', who: 'Principal or designee, with a teammate', time: '20 to 30 minutes',
      html: () => nts(note('date', 'Date and time of day'), note('with', 'Who walked together'))
        + step(1, 'orange', 'Arrival and front office', rate('a', ['Adults greet scholars by name at the door', 'Scholars who arrive late get a warm welcome and a quick path to class', 'Families can tell where to go and who to ask']))
        + step(2, 'teal', 'Classrooms', rate('c', ['Attendance is taken in the first few minutes', 'Scholars returning from an absence are welcomed back', 'Something worth being on time for happens right away', 'A returning scholar can see how to catch up']))
        + step(3, 'berry', 'Hallways, lunch and dismissal', rate('h', ['Adults are present and talking with scholars', 'Few scholars are alone or avoiding a space', 'Recognition on the walls shows improvement, not only perfect attendance']))
        + step(4, 'green', 'Decide', nts(note('best', 'One thing to celebrate with staff', { wide: 1 }), note('fix', 'One thing to change', { wide: 1 }), note('own', 'Owner'), note('by', 'Look again on')), 'One change at a time. Share the celebration the same day.')
        + '<p class="note"><b>This is about the school, not one adult.</b> Use it to find what to support. Don\'t use it to evaluate staff.</p>',
      next: [['Rate your Tier 1 foundation', '#team/2'], ['Plan the staff meeting', '#tool/staff-meeting']] },
    'principal-note': { t: 'Monthly attendance message', icon: ['mail', 'teal'], lead: 'Short messages to families and staff. Fill in the brackets and send.', when: 'The first week of each month', who: 'Principal', time: '10 minutes',
      html: () => step(1, 'teal', 'To families', say('Dear [School] families,<br><br>Thank you for getting your scholars here. In [month], our scholars [something they learned or did]. We want every scholar to be part of [what\'s coming next month].<br><br>Our goal is fewer than five days missed all year. If mornings are hard, or something is getting in the way, call [name] at [number]. We want to help.<br><br>[Your name]') + note('fam', 'Your version', { rows: 4, wide: 1 }), 'For your newsletter, email or website.')
        + step(2, 'orange', 'As a recorded call or video', say('Hello [School] families, this is [your name]. It was a good month: [one highlight]. Next month we have [event], and it\'s better with everyone here. If your scholar needs help getting to school, call us at [number]. Thank you.') + note('call', 'Your version', { rows: 3, wide: 1 }), 'Keep it under 30 seconds.')
        + step(3, 'blue', 'To staff', say('Thank you for [something specific you saw]. This month, [number] more scholars are in the satisfactory range than last month. Our move for [month] is [move]. If a scholar\'s attendance worries you, tell [name], and our Attendance Team will look at it on [date].') + note('staff', 'Your version', { rows: 3, wide: 1 }), 'Only share a number you\'ve checked.')
        + swap('Say it this way', 'Instead of', 'Try', [['Attendance is mandatory.', 'We miss your scholar when they\'re not here.'], ['Don\'t miss school.', 'Aim for fewer than five days missed all year.'], ['Bring a note.', 'Tell us how they\'re feeling and what they need from us.']])
        + '<p class="note"><b>Before you send it,</b> have it translated for the families who need it.</p>',
      next: [['More messages, English and Español', '#messages'], ['See the attendance calendar', '#calendar']] },

    /* ---------- teacher ---------- */
    'class-routine': { t: 'My daily attendance routine', icon: ['book', 'green'], lead: 'Small habits that help every scholar feel expected.', when: 'Every day. Set it up in one planning period', who: 'Classroom teacher', time: '5 minutes a day',
      html: () => step(1, 'green', 'As scholars arrive', cks('a', ['Greet each scholar by name at the door', 'Tell returning scholars "We missed you"', 'Have something ready to start on']) + nts(note('greet', 'My greeting', { wide: 1 })))
        + step(2, 'blue', 'First few minutes', cks('b', ['Take attendance accurately', 'Notice who isn\'t here, without calling them out', 'Start with something scholars won\'t want to miss']) + nts(note('open', 'How I\'ll open class this week', { wide: 1 })))
        + step(3, 'orange', 'Before the day ends', cks('c', ['Set aside work for scholars who were out', 'Make one positive call or message home', 'Preview something good about tomorrow']))
        + step(4, 'berry', 'Once a week', `<p>Look back at the week. Who was out more than once? Who is always late on the same day?</p>${grid('w', ['Scholar (initials or local ID)', 'What I noticed', 'What I\'ll do'], 4)}`, 'If the same scholar shows up two weeks in a row, tell the Attendance Team.'),
      next: [['Plan a welcome back', '#tool/welcome-back'], ['Send a message after an absence', '#messages/missed-today']] },
    'welcome-back': { t: 'Welcome back and catch-up plan', icon: ['heart', 'berry'], lead: 'Make the first day back a good one, and keep makeup work from becoming a reason to stay home.', when: 'A scholar returns after two or more days out', who: 'Classroom teacher', time: '10 minutes',
      html: () => step(1, 'berry', 'Welcome first', `${say('I\'m really glad you\'re back. We missed you. You don\'t have to do it all today. I have a plan for us.')}`, 'Quietly, at the door or the desk. Don\'t ask why in front of others.')
        + step(2, 'orange', 'Choose what matters most', grid('m', ['What we did', 'Must do', 'Can skip', 'When I\'ll help'], 4), 'Pick two or three things that the next lesson depends on. Let the rest go.')
        + step(3, 'teal', 'Set up support', cks('s', ['A classmate to fill them in', 'Notes or examples to keep', 'A time to work together', 'A due date that\'s realistic']) + nts(note('buddy', 'Classmate'), note('time', 'When we\'ll work together')))
        + step(4, 'green', 'Check on day three', nts(note('how', 'How are they doing?', { wide: 1, rows: 2 }), note('worry', 'Anything the Attendance Team should know?', { wide: 1 })), 'Ask what would make tomorrow easier.') + SAFE,
      next: [['Have a caring conversation', '#tool/caring'], ['Help one scholar', '#support']] },
    'class-goal': { t: 'Class attendance goal', icon: ['star', 'gold'], lead: 'Set one goal together, track it as a class and celebrate improvement.', when: 'The start of a month, or after a break', who: 'Teacher and scholars', time: '15 minutes to set up, 2 minutes a day',
      html: () => step(1, 'teal', 'Talk about it', '<ol class="qs"><li>What do we miss when someone isn\'t here?</li><li>What helps you get to school on hard mornings?</li><li>What could we do for each other?</li></ol>', 'Let scholars do most of the talking.')
        + step(2, 'gold', 'Set the goal', `${say('For the next four weeks, our class will [goal]. We\'ll help each other by [what we\'ll do].')}${nts(note('goal', 'Our goal', { wide: 1 }), note('help', 'How we\'ll help each other', { wide: 1 }), note('party', 'How we\'ll celebrate', { wide: 1 }))}`, 'Choose something everyone can help with, like more on-time starts than last week.')
        + step(3, 'green', 'Track it as a class', grid('t', ['Week', ...days.map((d) => d.slice(0, 3))], ['Week 1', 'Week 2', 'Week 3', 'Week 4']), 'Record the class total. Don\'t post names.')
        + swap('Celebrate in a way that includes everyone', 'Skip', 'Do', [['Perfect attendance prizes', 'Recognize improvement, week over week'], ['Charts with scholar names', 'One number for the whole class'], ['Losing the reward if one person is out', 'Celebrate progress toward the goal'], ['Expecting sick scholars to come in', '"Rest up. We\'ll be glad to see you when you\'re better."']]),
      next: [['Send a family some good news', '#messages/improved'], ['Family handouts', '#families']] },

    /* ---------- FSS ---------- */
    'home-visit': { t: 'Home visit planner', icon: ['home', 'orange'], lead: 'Before, during and after a visit that builds a relationship first.', when: 'Building trust with a family, or when calls aren\'t enough', who: 'Family Support Specialist, with a partner when possible', time: '30 minutes with the family',
      html: () => step(1, 'blue', 'Get ready', cks('r', ['I know why I\'m going, and it isn\'t to deliver a warning', 'I have a partner, or my building knows where I\'ll be', 'I asked school staff for something positive to share', 'I know if the family needs an interpreter', 'I have an upcoming school event to invite them to', 'I have my contact information to leave with them']) + nts(note('id', 'Scholar (local ID, not a name)'), note('partner', 'Who is going')))
        + step(2, 'teal', 'Make the call', `${say('Hi, this is [name] from [School]. I work with families, and I\'d love to meet you and hear about [Scholar]. Would you be open to a short visit, about 30 minutes? It can be at home, somewhere else you like, or by video.')}${nts(note('when', 'Day and time'), note('where', 'Home, community spot or video'), note('lang', 'Language'), note('conf', 'Confirm the visit on'))}`, 'Schedule it. Don\'t drop in.')
        + step(3, 'berry', 'During the visit', `<ol class="qs"><li>Thank you for having us. What do you want us to know about your child?</li><li>What makes them smile?</li><li>What do you hope for them this year?</li><li>How are they feeling about school?</li><li>What would help you feel welcome at school?</li><li>May I check in with you again?</li></ol><p>Share the good thing school staff told you. Listen more than you talk, and keep note-taking light.</p>${SAFE}`, 'Relationship first. If this is a first visit, save the plan for the next contact.')
        + step(4, 'green', 'Right after', nts(note('str', 'Strengths I saw', { wide: 1, rows: 2 }), note('told', 'What the family told us', { wide: 1, rows: 2 }), note('prom', 'What I promised'), note('by', 'By when'), note('team', 'What the Attendance Team needs to know', { wide: 1 })), 'Record the visit in the approved system. Don\'t leave this page with names on it.')
        + '<p class="muted small">Adapted from the GRPS Family Support home visit training (Attendance Works and Connecticut LEAP materials).</p>',
      next: [['Plan a family meeting', '#tool/family-meeting'], ['Find the root cause', '#tool/root-cause']] },
    'family-meeting': { t: 'Family meeting guide', icon: ['people', 'berry'], lead: 'A 30-minute meeting where the family helps shape the plan.', when: 'A scholar has missed 10% or more', who: 'Family, scholar and Attendance Team members who know them', time: '30 minutes',
      html: () => step(1, 'blue', 'Before', cks('b', ['Asked the family what time and place work', 'Interpreter booked if needed', 'Total days missed checked in Synergy', 'Three people from school at most, plus partners the family wants', 'Something positive ready to share']))
        + step('5<small>min</small>', 'berry', 'Welcome', say('Thank you for being here. We\'re here to work this out together. Let\'s start with what [Scholar] is good at.'), 'Everyone gives their name and how they know the scholar.')
        + step('10<small>min</small>', 'teal', 'Listen', `<ol class="qs"><li>What\'s going well?</li><li>On the days they miss, what happens?</li><li>What has helped before?</li><li>[Scholar], what would make it easier?</li></ol>${note('heard', 'What we heard', { rows: 3, wide: 1 })}${SAFE}`, 'Share total days missed once. Then ask.')
        + step('10<small>min</small>', 'orange', 'Agree on a plan', grid('p', ['Who', 'What we\'ll do', 'Starts'], ['School', 'Family', 'Scholar', 'Partner']), 'One or two supports that fit the reason. The family says what\'s realistic.')
        + step('5<small>min</small>', 'green', 'Close', `${say('Here\'s what each of us will do. I\'ll call you on [day]. If anything changes before then, here\'s my number.')}${nts(note('next', 'First check-in'), note('d10', 'Day 10 review'))}`)
        + '<p class="note"><b>The plan belongs to the Attendance Team.</b> Bring back what the family said and what everyone agreed to, so the team can finish the plan and follow it.</p>',
      next: [['Write the attendance plan', '#tool/plan'], ['Day 10/20/30 review', '#tool/review']] },
    'outreach-week': { t: 'My weekly outreach planner', icon: ['cal', 'green'], lead: 'Who to reach this week, why, and what happens next.', when: 'Monday morning, then a look back on Friday', who: 'Family Support Specialist', time: '15 minutes',
      html: () => step(1, 'gold', 'Choose who to reach', cks('c', ['Family I promised to call back', 'Plan review due this week', 'Scholar who just crossed 10%', 'Scholar out several days in a row', 'Family with good news to hear', 'Asked who else is already helping']), 'Start with promises. Then reach the newest concerns.')
        + step(2, 'orange', 'Plan the week', grid('w', ['Local ID', 'Why now', 'Call, visit or meeting', 'Day', 'What happened'], 8), 'Local IDs only. Keep notes in the approved system.')
        + step(3, 'green', 'Look back on Friday', nts(note('good', 'What worked', { wide: 1 }), note('same', 'A barrier I heard more than once', { wide: 1, hint: 'If several families say it, it needs a group fix, not one call at a time.' }), note('team', 'What to bring to the Attendance Team', { wide: 1 }))),
      next: [['Messages to send', '#messages'], ['Plan a group fix', '#team/3']] },

    /* ---------- secretary ---------- */
    'office-routine': { t: 'Front office attendance routine', icon: ['check', 'green'], lead: 'What keeps attendance right each day, week and month.', when: 'Every day', who: 'School secretary and office staff', time: 'A checklist to keep at your desk',
      html: () => step(1, 'orange', 'Every day', cks('d', ['Check that every class has taken attendance', 'Follow up on missing attendance before calling families', 'Contact families about unverified absences the same day', 'Record the reason the family gives', 'Record late arrivals and early pickups', 'Fix coding errors the day you find them']), 'Missing attendance reports: ATD403 (daily) or ATP602 (period).')
        + step(2, 'teal', 'Every week', cks('w', ['Run ATD406 (daily) or ATP405 (period) for scholars close to 10%', 'Look at late arrivals and early pickups for patterns', 'Update phone numbers that didn\'t work', 'Tell the Attendance Team who you\'re worried about']))
        + step(3, 'berry', 'Before the Attendance Team meets', cks('m', ['Run U-CHRON 028, 031 and 032', 'Check that this month\'s codes are complete', 'List the reasons families gave most often', 'Bring what you\'re noticing at the front desk']), 'Names stay in Synergy.')
        + step(4, 'blue', 'Keep it covered', nts(note('back', 'Who does this when I\'m out'), note('time', 'Time I make calls'), note('num', 'Interpreter or language line', { wide: 1 }), note('dist', 'District attendance contact', { wide: 1 }))),
      next: [['Same-day call card', '#tool/absence-call'], ['Which Synergy report?', '#ch/5/synergy']] },
    'absence-call': { t: 'Same-day call card', icon: ['phone', 'teal'], lead: 'What to say when a scholar isn\'t here and you don\'t know why.', when: 'The same morning', who: 'Secretary or office staff', time: '1 minute a call',
      html: () => step(1, 'teal', 'If someone answers', `${say('Good morning, this is [name] at [School]. We missed [Scholar] today and wanted to make sure everything is okay.')}<p>Pause and listen. Then:</p>${say('Thank you for telling me. Is there anything we can do to help [Scholar] be here tomorrow?')}`, 'Warm first. Reason second.')
        + step(2, 'orange', 'If you get voicemail', say('Good morning, this is [name] at [School]. We missed your scholar today and hope everything is okay. Please call us at [number] when you can. We hope to see them tomorrow.'), 'Don\'t leave private details on a voicemail.')
        + step(3, 'berry', 'Listen for the reason', `<div class="tbl"><table><thead><tr><th>If you hear</th><th>Say</th><th>Then tell</th></tr></thead><tbody>${[['"They\'re sick."', 'I\'m sorry to hear that. Do you need anything from us?', 'The nurse or health aide, if it keeps happening'], ['"We missed the bus." "No ride."', 'That\'s a hard morning. Can they still come in late? We\'d love to see them.', 'FSS or KSSN Coordinator'], ['"They didn\'t want to go."', 'Thank you for being honest. I\'ll ask someone they trust to check in.', 'FSS, counselor or teacher'], ['"We\'re moving" or "staying with family."', 'Thank you for telling me. We have people who can help.', 'FSS, the same day']].map((r) => `<tr><td>${r[0]}</td><td><b>${r[1]}</b></td><td>${r[2]}</td></tr>`).join('')}</tbody></table></div>${SAFE}`)
        + step(4, 'green', 'Write it down', cks('w', ['Reason, in the family\'s words', 'Correct code in Synergy', 'Told the right person', 'New phone number, if there is one'])),
      next: [['More texts and scripts', '#messages/missed-today'], ['Front office routine', '#tool/office-routine']] },
    arrival: { t: 'Late arrivals and early pickups', icon: ['clock', 'orange'], lead: 'Welcome scholars who come late, and spot the patterns behind partial days.', when: 'For two weeks, or any time tardies climb', who: 'Secretary, with the Attendance Team', time: 'A tally at the front desk',
      html: () => step(1, 'orange', 'Welcome first', `${say('Good morning, [Scholar]. I\'m so glad you made it. Here\'s your pass. [Teacher] will be happy to see you.')}`, 'The front desk decides how the rest of the day feels.')
        + step(2, 'teal', 'Tally late arrivals by reason', grid('l', ['Reason', ...days.map((d) => d.slice(0, 3))], ['Bus or ride', 'Overslept', 'Family schedule', 'Appointment', 'Didn\'t want to come', 'Other']), 'Marks only. No names on this page.')
        + step(3, 'gold', 'Tally early pickups', grid('e', ['Reason', ...days.map((d) => d.slice(0, 3))], ['Appointment', 'Family schedule', 'Not feeling well', 'Other']))
        + step(4, 'green', 'Bring it to the team', nts(note('day', 'Busiest day'), note('why', 'Most common reason'), note('idea', 'What might fix it for many families', { wide: 1 }))),
      next: [['Get ready for the Attendance Team', '#team/1'], ['Supports for late arrivals', '#interventions/tardiness-partial-day']] },

    /* ---------- KSSN ---------- */
    'partner-ask': { t: 'Partner ask planner', icon: ['link', 'orange'], lead: 'Turn a barrier many families share into one clear request to a partner.', when: 'Several families name the same barrier', who: 'KSSN Coordinator with the Attendance Team', time: '15 minutes',
      html: () => step(1, 'gold', 'Name the need', nts(note('bar', 'The barrier'), note('num', 'About how many scholars', { hint: 'A count, never a list of names' }), note('proof', 'How we know', { wide: 1 }), note('voice', 'What families say would help', { wide: 1 })))
        + step(2, 'teal', 'Match a partner', `<div class="tbl"><table><thead><tr><th>If the barrier is</th><th>Think of</th></tr></thead><tbody>${[['Getting to school', 'Parent volunteers, transit agencies, neighborhood groups, congregations'], ['Health', 'Clinics, pediatricians, dental and vision programs'], ['Food, clothing or housing', '2-1-1, food pantries, housing agencies'], ['Before and after school', 'Out-of-school programs, Boys and Girls Clubs, parks and recreation'], ['No connection to an adult', 'Mentoring programs, colleges, retired volunteers']].map((r) => `<tr><td>${r[0]}</td><td><b>${r[1]}</b></td></tr>`).join('')}</tbody></table></div>${nts(note('who', 'Partner'), note('con', 'Contact person'))}`, 'Start with partners already in the building.')
        + step(3, 'orange', 'Make the ask', `${say('About [number] of our scholars miss school because of [barrier]. If you could provide [one specific thing] on [days], they could be here. We\'d handle [our part]. Could we try it for [weeks] and look at how it\'s going together?')}${nts(note('ask', 'The one thing we\'re asking for', { wide: 1 }), note('our', 'What school will do', { wide: 1 }))}`, 'One specific request is easier to say yes to.')
        + step(4, 'green', 'Follow through', cks('f', ['Thanked them within a day', 'Agreed on a start date', 'Followed district rules for volunteers and data sharing', 'Set a date to look at results together']) + nts(note('start', 'Start date'), note('look', 'Look at results on'), note('how', 'How we\'ll know it helped', { wide: 1 }))),
      next: [['Check that referrals helped', '#tool/referral-loop'], ['Plan a group fix', '#team/3']] },
    'walking-bus': { t: 'Walking school bus starter', icon: ['people', 'green'], lead: 'A group of scholars walks to school together with adults on a set route.', when: 'Scholars live close enough to walk but mornings fall apart', who: 'KSSN Coordinator, principal and family volunteers', time: 'Two to four weeks to plan',
      html: () => step(1, 'gold', 'Is it a good fit?', rate('q', ['Several absent or late scholars live within walking distance', 'Families say getting to school is the barrier', 'At least two adults can walk each route']), 'If most answers are "not yet," try a ride plan or carpool first.')
        + step(2, 'berry', 'Get approval and set safety rules', cks('s', ['Principal approved it', 'District safety and volunteer requirements met', 'Route walked by adults, at the same time of day', 'Family permission and emergency contacts collected', 'Plan for bad weather', 'Plan for a scholar who isn\'t at the stop']), 'Nobody walks until these are done.')
        + step(3, 'teal', 'Plan the route', grid('r', ['Stop', 'Time', 'Adult', 'Number of scholars'], 5), 'Start with one route. Count scholars here. Keep names in a secure place.')
        + step(4, 'green', 'Start small and check', nts(note('start', 'First day'), note('days', 'Days it runs'), note('own', 'Lead adult'), note('back', 'Backup adult'), note('how', 'After four weeks, did riders miss fewer days?', { wide: 1 }))),
      next: [['Transportation supports', '#interventions/transportation'], ['Ask a partner', '#tool/partner-ask']] },
    'referral-loop': { t: 'Did the referral help?', icon: ['check', 'teal'], lead: 'A referral only helps when the family gets connected and the barrier gets smaller.', when: 'After any referral to a service or partner', who: 'KSSN Coordinator or FSS, whoever made the referral', time: '2 minutes per referral',
      html: () => step(1, 'orange', 'Make a warm handoff', cks('h', ['Asked the family if they want this', 'Checked who else is already helping', 'Introduced the family to a real person', 'Told them what happens next', 'Agreed on when I\'ll check in']), 'A phone number on paper isn\'t a handoff.')
        + step(2, 'teal', 'Track it', grid('t', ['Local ID', 'Referred to', 'Connected by day 3?', 'Service started by day 10?', 'Barrier smaller by day 20?'], 7), 'Local IDs only.')
        + step(3, 'gold', 'If it stalled', `<div class="tbl"><table><thead><tr><th>What happened</th><th>Try</th></tr></thead><tbody>${[['No one called the family', 'Call the partner together with the family'], ['There\'s a waiting list', 'Ask what can help right now, and try 2-1-1'], ['The family didn\'t go', 'Ask what got in the way: time, ride, language or trust'], ['It started but attendance didn\'t change', 'Go back to the reason. It may be something else']].map((r) => `<tr><td>${r[0]}</td><td><b>${r[1]}</b></td></tr>`).join('')}</tbody></table></div>`)
        + step(4, 'green', 'Tell the team', nts(note('good', 'Partners that respond quickly', { wide: 1 }), note('gap', 'Help families need that we can\'t find', { wide: 1 }))),
      next: [['Day 10/20/30 review', '#tool/review'], ['Match support to a barrier', '#interventions']] },

    /* ---------- district ---------- */
    'school-visit': { t: 'School attendance support visit', icon: ['home', 'orange'], lead: 'Visit to help, and leave with one thing the district will do.', when: 'A school asks for help, or its numbers need attention', who: 'District staff with the principal and Attendance Team', time: '60 minutes',
      html: () => nts(note('school', 'School'), note('date', 'Date'))
        + step(1, 'gold', 'Before you go', cks('b', ['Asked the principal what would help most', 'Looked at U-CHRON 028 by level and 032 by section', 'Compared with the same time last year', 'Read notes from the last visit']) + nts(note('want', 'What the school wants from this visit', { wide: 1 })))
        + step(2, 'teal', 'Sit in on the team meeting', rate('t', ['The team started with the whole school, not individual scholars', 'They chose one Tier 1 move with an owner', 'They planned for a group, not only one scholar at a time', 'Each plan matched a reason', 'Everyone left knowing who does what by when']), 'Listen first. Share what you saw at the end.')
        + step(3, 'berry', 'Ask the team', '<ol class="qs"><li>What are you proud of?</li><li>Which grade or group worries you most, and why do you think it\'s happening?</li><li>What have you tried that didn\'t work?</li><li>What\'s in your way that only the district can fix?</li></ol>' + note('heard', 'What you heard', { rows: 3, wide: 1 }))
        + step(4, 'green', 'Leave with two commitments', nts(note('sch', 'The school will', { wide: 1 }), note('dis', 'The district will', { wide: 1 }), note('own', 'District owner'), note('by', 'Follow up by')), 'Send both to the principal within two days.'),
      next: [['Look across schools', '#tool/cross-school'], ['Help with Tier 1', '#team/2']] },
    'datt-agenda': { t: 'District Attendance Team agenda', icon: ['cal', 'blue'], lead: 'Look across schools, clear barriers and decide what the district will do.', when: 'Once a month', who: 'District Attendance Team', time: '60 minutes',
      html: () => nts(note('date', 'Date'), note('fac', 'Facilitator'))
        + step('5<small>min</small>', 'blue', 'What we said we\'d do', nts(note('last', 'Finished since last time', { wide: 1 }), note('open', 'Still open, and why', { wide: 1 })))
        + step('15<small>min</small>', 'gold', 'Look across schools', nts(note('trend', 'District trend compared with this time last year (U-CHRON 031)', { wide: 1 }), note('up', 'Schools or grades improving'), note('down', 'Schools or grades slipping'), note('grp', 'Groups above the district rate', { wide: 1 })))
        + step('15<small>min</small>', 'green', 'Learn from what\'s working', nts(note('bright', 'A school that\'s improving, and what they did', { wide: 1, rows: 2 }), note('share', 'How we\'ll share it')))
        + step('15<small>min</small>', 'orange', 'Clear barriers', nts(note('bar', 'A barrier more than one school raised', { wide: 1 }), note('fix', 'What the district will change', { wide: 1 }), note('dept', 'Departments to involve', { wide: 1 })))
        + step('10<small>min</small>', 'teal', 'Who does what by when', grid('w', ['Who', 'Does what', 'By when'], 4)),
      next: [['Plan a school visit', '#tool/school-visit'], ['See who does what at each tier', '#team/4']] },
    'cross-school': { t: 'Look across schools', icon: ['chart', 'gold'], lead: 'Find patterns no single school can see, and learn from schools that are improving.', when: 'Monthly, before the District Attendance Team meets', who: 'District staff', time: '30 minutes',
      html: () => step(1, 'gold', 'Compare fairly', cks('c', ['Same point in the year as last year', 'Similar grade levels together', 'Attendance entry is complete', 'Very small groups left out, so no scholar can be identified']))
        + step(2, 'teal', 'Look for patterns', '<ol class="qs"><li>Does one grade level stand out in many schools?</li><li>Is a group missing more school almost everywhere?</li><li>Are absences higher on certain days, or before breaks?</li><li>Which schools are improving fastest from where they started?</li></ol>' + grid('p', ['School or group', 'What we see', 'What might explain it', 'Who to ask'], 5), 'Treat every explanation as a guess until a school confirms it.')
        + step(3, 'green', 'Learn from the bright spots', nts(note('who', 'School that\'s improving'), note('what', 'What they say made the difference', { wide: 1, rows: 2 }), note('try', 'Schools that could try it', { wide: 1 })))
        + step(4, 'orange', 'Decide', nts(note('one', 'One pattern the district will act on', { wide: 1 }), note('own', 'Owner'), note('by', 'Check on'))),
      next: [['District Attendance Team agenda', '#tool/datt-agenda'], ['Which Synergy report?', '#ch/5/synergy']] }
  });

  /* ---------- resources ---------- */
  const D = (id) => `https://drive.google.com/file/d/${id}/view`, AW = 'https://www.attendanceworks.org/resources/', T2 = AW + 'toolkits/teaching-attendance-2-0/';
  const R = SYS.res();
  const MINE = { principal: ['staff-meeting', 'walkthrough', 'principal-note'], teacher: ['class-routine', 'welcome-back', 'class-goal'], fss: ['home-visit', 'family-meeting', 'outreach-week'], secretary: ['office-routine', 'absence-call', 'arrival'], kssn: ['partner-ask', 'walking-bus', 'referral-loop'], district: ['school-visit', 'datt-agenda', 'cross-school'] };
  Object.values(MINE).flat().forEach((id) => { const x = TOOLS.list[id]; R[id] = [x.t, 'Template', x.lead, [['Open', '#tool/' + id]]]; });
  Object.assign(R, {
    awPrincipal: ['Principals leading attendance', 'Toolkit', 'Attendance Works: what principals can do all year.', [['Open', AW + 'toolkits/for-principals-leading-attendance/']]],
    awTeach: ['Teaching Attendance 2.0', 'Toolkit', 'Attendance Works: strategies for teachers.', [['Open', T2]]],
    awTeachWelcome: ['A classroom that feels welcoming', 'Guide', 'From Teaching Attendance 2.0.', [['Open', T2 + 'create-a-welcoming-environment-that-engages-students-and-families/']]],
    awTeachConf: ['Attendance at family conferences', 'Guide', 'From Teaching Attendance 2.0.', [['Open', T2 + 'engage-families-at-teacher-conferences/']]],
    awTeachData: ['Using attendance data in your classroom', 'Guide', 'From Teaching Attendance 2.0.', [['Open', T2 + 'use-data-for-intervention-and-support/']]],
    mentors: ['Elementary success mentors', 'Toolkit', 'Set up mentors for scholars who are missing school.', [['Open', AW + 'toolkits/mentoring-elementary-success-mentors/']]],
    positive: ['The power of positive connections', 'Toolkit', 'Build relationships early with scholars likely to need support.', [['Open', AW + 'toolkits/the-power-of-positive-connections-toolkit/']]],
    punctual: ['Perfectly punctual', 'Toolkit', 'Help scholars and families get to school on time.', [['Open', AW + 'toolkits/perfectly-punctual/']]],
    bringHome: ['Bringing attendance home', 'Toolkit', 'Talk with families about attendance.', [['Open', AW + 'toolkits/bringing-attendance-home/']]],
    earlyEd: ['Early education attendance toolkit', 'Toolkit', 'For pre-K and early childhood.', [['Open', AW + 'toolkits/early-education-toolkit/']]],
    real: ['Showing Up Matters for R.E.A.L.', 'Toolkit', 'Explain why showing up matters.', [['Open', AW + 'toolkits/showing-up-matters-for-real/']]],
    whatWorks: ['What works in our community', 'Toolkit', 'Learn from schools and scholars doing better than expected.', [['Open', AW + 'toolkits/what-works-in-our-community/']]],
    holidays: ['Holiday attendance messages', 'Toolkit', 'For the weeks before and after breaks.', [['Open', AW + 'messaging/holiday-messaging/']]],
    winterMsg: ['Winter messaging toolkit', 'Toolkit', 'Keep attendance up through the winter months.', [['Open', AW + 'messaging/stay-the-course-a-winter-messaging-toolkit/']]],
    privacy: ['Protecting privacy when sharing data', 'Guide', 'Read before sharing scholar data with a partner.', [['Open', AW + 'data-tools/protecting-student-privacy-when-sharing-data/']]],
    healthHand: ['Health handouts for families', 'Handout', 'When to stay home, when to come, and when to call.', [['Open', AW + 'health-handouts-for-families/']]],
    frame27: ['GRPS Attendance Action Framework 2026–27', 'Guide', 'This year\'s district goal and priorities.', [['Open', D('17M78ZNUGyPI9Wh2nvGWvGufYSvOeM0B2')]]],
    launch27: ['GRPS attendance launch flyer 2026–27', 'Handout', 'Team setup, attendance levels and contacts on one flyer.', [['Open', D('1Pc2SQvq1C8eqA5giRGiYLWj7WE9yYhSA')]]],
    pop: ['GRPS problem of practice template', 'Template', 'Who, what pattern, where or when, and the likely cause.', [['Open', D('17PvwJg7Rf7124dXRoXGTZfbZHvub9uG2')]]],
    dataTalk: ['Data conversation process', 'Guide', 'Focus, observe, explain, plan.', [['Open', D('1n1xpcw3mczrajyKvXAtOyzFRMTupRqu0')]]],
    commsMatrix: ['GRPS communications and supports chart', 'Guide', 'Which contact to make, by number of absences.', [['Open', D('1xWxj0siTRGmWl-JgbfLiAR3wVXrJsEGt')]]],
    mobilize: ['Mobilize the whole school community', 'Slides', 'Move from one person\'s job to a shared one.', [['Open', D('1CpB_wJFmJPtEz-ebNodhKbkwFfu83hhf')]]],
    partnersG: ['Match partners to reasons for absence', 'Slides', 'Which partners fit which barrier.', [['Open', D('1stuzz-IgwPkW541G5k1tNxuQJTja_oF9')]]],
    listen: ['Listen and learn from scholars and families', 'Slides', 'The 2x10 strategy, lunch groups, attendance cafés and surveys.', [['Open', D('1lXRJS4yiQV8iy1Ps_6wBTORiretsDS98')]]],
    peer: ['School-to-school check-in', 'Template', 'Questions for schools to talk through together.', [['Open', 'https://docs.google.com/document/d/19xJtju2i04LJDXxINK-FZH4icF0YKZi3pAWjMVrv814/edit']]],
    relmapG: ['Relationship mapping for missing scholars', 'Slides', 'Find who doesn\'t have a caring adult yet.', [['Open', D('1Bw6aS5bMyvPcvg8nsp3ts_XXb17aAPCW')]]],
    caringGRPS: ['The GRPS caring conversation process', 'Handout', 'Learn, share, inform, discuss, arrive at a plan.', [['Open', D('1wkCoq3KdPZRHt4spS3mmQtFBHXPraQ8V')]]],
    welcomeLetter: ['GRPS welcome letter', 'Letter', 'For the start of the year or a new family.', [['Open', D('1CA2rrUMILT57nX-BU0UrbTPnU_4YHBD7')]]],
    whatDo: ['"What can you do?" family flyers', 'Handout', 'GRPS flyers by grade band.', [['PK–K', D('1pX8oiWZB4daFVYKghnY-irYaNvy1seJ4')], ['Elementary', D('14UiO9XJwPFTLhWuoKhTjQO2kozjvmLRu')], ['Secondary', D('1DTLhX2MgwYa2oJ0MdMi5oEYtzqtnw12D')]]],
    coloring: ['Strive for Less Than 5 coloring book', 'Handout', 'For younger scholars and family nights.', [['Open', D('1bcScAoHRiSlyy7hwdduuCJcWOhS6LHit')]]],
    record: ['Scholar attendance record', 'Handout', 'A chart scholars can take home and fill in.', [['Open', D('1s1l_76AAwP_1_5QIuu0EooNf8lATfW2Q')]]],
    visitPD: ['GRPS home visit training slides', 'Slides', 'From the Family Support training.', [['Open', D('1YJVzPZUaj14WdxBfuC6p1uAnLapiv7Wi')]]],
    helpBank: ['Pre-K and K family help bank', 'Template', 'Families list who can help get their child to school.', [['Open', D('1F9v08uzX-XR69wtsG7Qrz_rJLjqLZaDt')]]],
    invite: ['GRPS family meeting letters', 'Letter', '', [['Tier 2', D('1OudxEQQC5vIV_tZNkZZVnyfldQ3tCgpz')], ['Tier 3', D('18wayg06hr8j2PDbSsUqZbdnqydJFHW1V')]]],
    grpsPlans: ['GRPS success plans', 'Template', 'Pre-K, elementary and secondary.', [['Open', 'https://drive.google.com/drive/folders/1iZXH75oTv6jJ7Cirmf3n9e9QWS_wgIvM']]],
    cheat: ['Synergy Analytics cheat sheet', 'Guide', 'Find the attendance dashboards quickly.', [['Open', D('1XwSPx6gW6F1rn4t7Z9M7tz1JP6Qbj21P')]]],
    anaGuide: ['Synergy Analytics guide', 'Guide', 'Step by step, with screens.', [['Open', D('16B3ayW7nUONMEoyouyjHr_aw_blj6RWd')]]],
    yearTool: ['GRPS year-long planning tool', 'Template', 'Make a copy and plan month by month.', [['Copy', 'https://docs.google.com/presentation/d/12K3nfQFvMo_tP0FZ1xjsPyWpOyuzWXCC4-uAhuQxYjM/copy']]],
    homeless: ['GRPS Homeless Services', 'Website', 'When housing is part of the reason.', [['Open', 'https://grps.org/departments/homeless-services/']]],
    msgBack: ['Welcome-back message', 'Script', 'Text or email for a scholar returning to school.', [['Open', '#messages/welcome-back']]],
    msgConsec: ['Several absences in a row', 'Script', 'Text, email and call script.', [['Open', '#messages/consecutive']]],
    msgGood: ['Improved attendance message', 'Script', 'Good news for a family.', [['Open', '#messages/improved']]],
    msgBreak: ['Before-break message', 'Script', 'School is open until break.', [['Open', '#messages/before-break']]]
  });

  /* ---------- groups on Home: [title, tier, icon, color, resource ids] ---------- */
  window.ROLEKIT = { mine: MINE, groups: {
    principal: [
      ['Lead the work all year', 'Tier 1', 'star', 'blue', ['awYear', 'yearTool', 'awPrincipal', 'frame27', 'launch27', 'pl', 'mobilize']],
      ['Build a school scholars want to come to', 'Tier 1', 'home', 'green', ['seat', 'selfAssess', 'condBrief', 'pclSlides', 'welcome', 'relmap']],
      ['Run a strong Attendance Team', 'All tiers', 'people', 'orange', ['agendaCycle', 'agenda', 'burton', 'awTeams', 'teaming', 'teamAssess']],
      ['Celebrate and send messages', 'Tier 1', 'chat', 'teal', ['recog', 'incent', 'leader', 'cert', 'msgBank', 'holidays', 'awPosters', 'breakLetters']],
      ['Read your data', 'All tiers', 'chart', 'gold', ['synPage', 'cheat', 'analytics', 'u032', 'dataTalk', 'pop', 'lessonData']],
      ['Oversee group fixes and plans', 'Tiers 2 and 3', 'layers', 'berry', ['framework', 'tiered', 'avi', 'evidence', 'futureEd', 'successPlan', 'review', 'lessonWork']]],
    teacher: [
      ['Build a classroom scholars don\'t want to miss', 'Tier 1', 'book', 'green', ['awTeach', 'awTeachWelcome', 'welcome', 'circles', 'q50', 'pl']],
      ['Welcome back and connect', 'Tier 1', 'heart', 'berry', ['msgBack', 'relmap', 'relmapG', 'listen', 'positive']],
      ['Talk with families', 'Tiers 1 and 2', 'chat', 'teal', ['msgSame', 'msgConsec', 'phone', 'caring', 'caringGRPS', 'awTeachConf', 'msgTeen', 'sick', 'whatDo']],
      ['Celebrate and set goals', 'Tier 1', 'star', 'gold', ['record', 'msgGood', 'cert', 'recog', 'exercises', 'coloring']],
      ['Notice patterns and carry out supports', 'Tiers 2 and 3', 'layers', 'orange', ['awTeachData', 'lessonRC', 'ivLib', 'playlist', 'tiered', 'avi', 'successPlan', 'review']]],
    fss: [
      ['Reach families early', 'Tier 1', 'mail', 'gold', ['welcomeLetter', 'brochure', 'whatDo', 'bringHome', 'kinder', 'earlyEd', 'breakLetters', 'winterMsg', 'spring']],
      ['Visit and talk with families', 'Tiers 2 and 3', 'home', 'orange', ['visitPD', 'caring', 'caringGRPS', 'rootcause', 'phone', 'tier2', 'listen']],
      ['Messages and letters', 'Tiers 1 and 2', 'chat', 'teal', ['msgBank', 'msgNear', 'msgConsec', 'commsMatrix', 'over10', 'invite']],
      ['Connect families to help', 'Tiers 2 and 3', 'link', 'berry', ['two11', 'findhelp', 'homeless', 'healthy', 'healthHand', 'partnersG']],
      ['Plans and follow-through', 'Tiers 2 and 3', 'check', 'green', ['grpsPlans', 'successPlan', 'helpBank', 'planCsv', 'review', 'ivLib', 'lessonWork', 'fss']]],
    secretary: [
      ['Call and message families', 'Tier 1', 'chat', 'teal', ['msgSame', 'phone', 'robo', 'msgConsec', 'msgBreak', 'msgBank', 'commsMatrix']],
      ['Keep the data right', 'All tiers', 'chart', 'gold', ['synPage', 'synPdf', 'synMore', 'cheat', 'leader']],
      ['Help with late arrivals', 'Tiers 1 and 2', 'clock', 'orange', ['punctual', 'welcome', 'msgBack']],
      ['Reach scholars close to 10%', 'Tier 2', 'heart', 'berry', ['near', 'msgNear', 'tru', 'over10', 'caring']],
      ['For the front office and to send home', 'Tier 1', 'home', 'green', ['poster', 'flyer', 'brochure', 'whatDo', 'sick', 'healthHand', 'breakLetters', 'awPosters', 'famPage']],
      ['Get ready for the Attendance Team', 'Tiers 2 and 3', 'people', 'blue', ['agendaCycle', 'u032', 'framework', 'planCsv', 'review']]],
    kssn: [
      ['Bring partners in', 'Tier 1', 'link', 'orange', ['makingCase', 'partnersG', 'mobilize', 'privacy']],
      ['Solve a barrier for a group', 'Tier 2', 'group', 'teal', ['u032', 'pop', 'tiered', 'ivLib', 'evidence', 'futureEd']],
      ['Connect families to help', 'Tiers 2 and 3', 'heart', 'berry', ['two11', 'findhelp', 'homeless', 'healthy', 'healthHand']],
      ['Find scholars a caring adult', 'Tiers 1 and 2', 'people', 'green', ['mentors', 'relmap', 'relmapG', 'positive', 'listen']],
      ['Plan family events', 'Tier 1', 'home', 'gold', ['exercises', 'awVideos', 'bringHome', 'coloring', 'whatDo', 'famPage', 'spring', 'holidays']],
      ['Work with the Attendance Team', 'All tiers', 'layers', 'blue', ['framework', 'agendaCycle', 'burton', 'successPlan', 'review', 'pl']]],
    district: [
      ['Help schools run strong teams', 'All tiers', 'people', 'orange', ['peer', 'agendaCycle', 'awTeams', 'teamAssess', 'selfAssess', 'burton', 'framework']],
      ['Set direction for the year', 'Tier 1', 'cal', 'blue', ['frame27', 'awYearDist', 'strategic', 'fifty', 'mobilize']],
      ['Look across schools', 'All tiers', 'chart', 'gold', ['analytics', 'anaGuide', 'cheat', 'misd', 'awData', 'whatWorks', 'dataTalk', 'pop']],
      ['Train and coach staff', 'Tier 1', 'play', 'green', ['pl', 'elearn', 'awPrincipal', 'awTeach', 'pclSlides', 'launch27', 'awVideos']],
      ['Messages and materials for schools', 'Tier 1', 'chat', 'teal', ['msgBank', 'holidays', 'winterMsg', 'real', 'customize', 'awPosters', 'brochure', 'merch']],
      ['Interventions and what works', 'Tiers 2 and 3', 'layers', 'berry', ['futureEd', 'evidence', 'tiered', 'ivLib', 'toolkit56', 'success43', 'strat16', 'fss', 'privacy']]]
  } };
})();
