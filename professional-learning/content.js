/* Strive for 5 Professional Learning — content
   All case names, numbers and rows are realistic samples for practice, not real scholars. */
window.S5 = {};

S5.roles = {
  leader: { name: "Principal / school leader", short: "School leader" },
  teacher: { name: "Teacher", short: "Teacher" },
  support: { name: "Support staff", short: "Support staff", hint: "Family Support Specialist, secretary, KSSN Coordinator" }
};

S5.causes = ["Barriers", "Aversion", "Disengagement", "Misconceptions"];
S5.causeHints = [
  "Something makes it hard to get to school",
  "Something at school makes the scholar want to avoid it",
  "The scholar doesn’t see a reason to be there",
  "Beliefs about absences and their effects"
];

S5.conditions = [
  { name: "Physical and Emotional Health and Safety", short: "Health & Safety",
    builds: "Healthy, welcoming learning environments. Access to food and other basic needs. District-wide health guidance on going to school. Restorative circles.",
    erodes: "Housing and food insecurity. Chronic and acute illness. Family responsibilities or the home situation.",
    look: "Panorama school safety items, nurse visits, chronic illness and McKinney-Vento counts" },
  { name: "Belonging, Connection, and Support", short: "Belonging",
    builds: "Active scholar and family engagement. Advisories and community meetings. Enrichment, clubs and after-school programs. Positive peer connections.",
    erodes: "An unwelcoming school climate. No connection to enrichment or after-school opportunities.",
    look: "Panorama sense of belonging, relationship mapping, club and after-school participation" },
  { name: "Academic Challenge and Engagement", short: "Challenge & Engagement",
    builds: "Rigorous, culturally affirming grade-level instruction. Project-based learning. Learning supports and credit recovery. Mentors, internships and flexible scheduling.",
    erodes: "Boredom. Too little academic and behavioral support. No plan to recover credits.",
    look: "Course failures, Panorama engagement items, which classes scholars skip" },
  { name: "Adult and Student Wellbeing and Emotional Competence", short: "Wellbeing",
    builds: "Restorative check-ins. Access to health care and mental health supports. Trauma-informed practice. Staff self-care.",
    erodes: "Trauma. No access to mental health supports for scholars or staff.",
    look: "Staff Panorama well-being, staff attendance, access to counseling and social work" }
];

S5.bands = [
  { name: "Satisfactory", range: "under 5%", days: "fewer than 9 days", min: 0, max: 5, cls: "b0" },
  { name: "At risk", range: "5–9.9%", days: "9–17 days", min: 5, max: 10, cls: "b1" },
  { name: "Moderate chronic", range: "10–19.9%", days: "18–35 days", min: 10, max: 20, cls: "b2" },
  { name: "Severe chronic", range: "20% or more", days: "36+ days", min: 20, max: 101, cls: "b3" }
];

/* ---------- Foundation ---------- */
S5.foundation = {
  steps: ["The stance", "Four conditions", "Theory of change", "Start with yourself", "Your building"],
  q1: { q: "A 6th-grade team’s chronic absence jumped from 18% to 29% since October. What’s the team’s first question?",
    opts: ["Which families need a truancy letter?", "Which conditions changed since October, for which scholars, and on which days?", "What prize could bring them back?"], right: 1,
    yes: "Yes. A jump that sudden usually means something changed in the school day or the community. Find it before you choose a response.",
    no: "That starts with blame or a reward. Start with what changed: which condition, for whom, and when." },
  sorts: [
    { q: "Breakfast served in the classroom after the bell", right: 0, why: "Access to food and basic needs builds health and safety." },
    { q: "A daily 15-minute advisory where every scholar has a named adult", right: 1, why: "Advisories and a named adult build belonging and connection." },
    { q: "A project-based unit designed with a local business partner", right: 2, why: "Project-based, real-world learning builds challenge and engagement." },
    { q: "Staff start each week with a restorative check-in of their own", right: 3, why: "Adults need well-being and emotional competence to build the relationships everything else rests on." }
  ],
  q2: { q: "A school starts a monthly pizza party for perfect attendance. What would make it stronger?",
    opts: ["Make the prizes bigger", "Celebrate improving attendance too, and pair it with work on the condition the data points to", "Replace it with consequences for absences"], right: 1,
    yes: "Yes. Celebrating improvement keeps scholars who are working at it in the game, and the condition work is the intervention.",
    no: "Bigger prizes or consequences don’t remove the cause. Celebrate improvement too, and fix the missing condition." }
};

/* ---------- Cases ---------- */
S5.cases = [
/* ===== CASE 1: MISCONCEPTIONS ===== */
{
  id: "jaylen", n: 1, cause: 3, cond: 0, sel: 2, selLine: "Reading his mom’s intent, protection rather than neglect, is what makes the call a partnership instead of a warning.",
  person: "Jaylen", grade: "Kindergarten", lens: "Teacher + family",
  title: "Jaylen, kindergarten. 14 absences by January.",
  teaser: "Every absence excused. His mom thinks he’s missed “a few days.”",
  learn: {
    intro: "Three things you need before you open the case.",
    lessons: [
      { tag: "Do the math", title: "10% sounds small. It’s 2 days a month.",
        body: "<p>A year is about 180 school days, so 10% is 18 days. Excused absences, unexcused absences and suspensions all count. Divide by the scholar’s <strong>days enrolled so far</strong>, not the full year, or you won’t notice scholars until spring.</p><p>In GRPS last year, <strong>38% of kindergartners</strong> were chronically absent, the highest rate of any elementary grade.</p>",
        visual: "bands",
        check: { q: "Jaylen has missed 14 of the 82 days he’s been enrolled. Where is he today?",
          opts: ["Satisfactory", "At risk", "Moderate chronic absence", "Severe chronic absence"], right: 2,
          yes: "Right. 14 ÷ 82 = 17%. Divided by the full 180-day year it looks like 8%, and he would stay off your radar until spring.",
          no: "Divide by days enrolled: 14 ÷ 82 = 17%, which is moderate chronic absence. The full-year math (14 ÷ 180 = 8%) is what hides scholars like Jaylen." } },
      { tag: "Root causes", title: "Know the four root causes by what you hear.",
        body: "<div class='grid4'><div class='tile'><strong>Barriers</strong><span>“The bus never came.” “I watch my little sister.” Asthma, housing moves, no clean uniform.</span></div><div class='tile'><strong>Aversion</strong><span>“My stomach hurts before math.” Anxiety, bullying, being behind, a harsh late entry.</span></div><div class='tile'><strong>Disengagement</strong><span>“Nothing happens there.” No adult who knows them, boredom, credits slipping.</span></div><div class='tile'><strong>Misconceptions</strong><span>“It’s only a few days.” “Excused doesn’t count.” “Kindergarten is just play.”</span></div></div><p class='muted'>Causes stack. Start with the one you can confirm through scholar and family voice, not the one that feels likely.</p>",
        check: { q: "A 7th grader says, “I’m fine once I’m there. I just can’t walk in after the bell with everyone staring.” Most likely?",
          opts: ["Barriers", "Aversion", "Disengagement", "Misconceptions"], right: 1,
          yes: "Yes. The trigger is something at school: a public late entry. Changing the entry routine is a school-side intervention.",
          no: "Listen for where the pain sits. “With everyone staring” points to aversion: something at school makes arriving feel bad." } },
      { tag: "Action vs. intervention", title: "A call or a letter is an action. An intervention targets a confirmed cause.",
        body: "<div class='grid2'><div class='tile'><strong>Action</strong><span>Something that was done, like sending a letter or making a phone call. “We called home three times.”</span></div><div class='tile ok'><strong>Intervention</strong><span>Designed to remove a barrier, change a behavior or address the situation. “Mom thought he’d missed 4 days. We showed her 14 and shared when to stay home.”</span></div></div>",
        check: { q: "Which is an intervention?",
          opts: ["Sent the standard 5-absence letter", "Called home and left a voicemail", "Set up a private side-door entry for a scholar who avoids late, public arrivals, with a Day-10 check"], right: 2,
          yes: "Yes. It targets a confirmed cause and has a date to check whether it worked.",
          no: "That’s an action. Useful, but it doesn’t target a confirmed cause or plan a check." } }
    ]
  },
  evidence: {
    note: "Real teams never get every file. Open any 3 of the 5 before you decide. Choose the ones that would change your mind.",
    calTitle: "Absence calendar, Sept – Jan",
    cal: { n: 45, marks: { a: [0,4,10,14,15,20,24,29,30,35,39,40,41,44] } },
    legend: [["a", "Absent (excused)"]],
    calNote: "All 14 excused with a parent note. 17% of days enrolled. Mostly single days, clustered on Mondays and Fridays.",
    files: [
      { name: "Nurse log", tag: "Health", body: "Two visits this year: runny nose, mild cough. No fever. Sent back to class both times." },
      { name: "Mom, by phone", tag: "Family voice", body: "“He’s only missed a few days. I keep him home if he’s sniffly so he doesn’t get worse.”" },
      { name: "Teacher", tag: "Classroom", body: "Happy, has friends, loves centers. Behind on letter sounds, mostly from missed small-group lessons." },
      { name: "Transportation", tag: "Access", body: "Lives 0.4 miles away. Walks with an older cousin. No reported problems." },
      { name: "Pre-K record", tag: "History", body: "Missed 21 days in Pre-K, nearly all excused. No outreach on record." }
    ]
  },
  diagnose: {
    q: "What is most likely driving Jaylen’s absences?",
    debrief: "Excused absences still count toward chronic absence. Most families undercount how many days their child has missed, often by about half. Jaylen likes school. His mom keeps him home for symptoms that, by the nurse’s guidance, didn’t need a day off.",
    why: [
      "Barriers was reasonable to test. The transportation file rules it out, and the nurse log shows the illness wasn’t serious.",
      "Aversion shows up as anxiety, peer trouble or struggling. His teacher describes a happy kid with friends.",
      "Disengagement shows up as boredom or no connection. Jaylen loves centers.",
      "The family voice and nurse log together are the tell: protective intent, minor symptoms, an undercounted total."
    ],
    pcYes: "Yes. His mom is making a health call without clear guidance. GRPS lists district-wide health guidance on going to school as a strategy for this condition. Share it with every K–2 family, not just his.",
    pcNo: "His belonging and engagement are strong. What’s missing is clear health guidance for the family. That’s Physical and Emotional Health and Safety, and GRPS names district-wide health guidance as a strategy for it.",
    worksheet: [
      ["Health & Safety", "Does a health or mental health need keep the scholar out of school?", "No", "Nurse log: mild symptoms only, sent back to class."],
      ["Belonging", "Does the family see regular attendance as important, and support it?", "Partly", "Mom values school but undercounts days and keeps him home for sniffles."],
      ["Healthy relationships", "Is there at least one adult at school the scholar connects with?", "Yes", "His teacher. She should make the call."],
      ["Challenge & Engagement", "Is the scholar behind? What did the absences cost?", "Yes", "Letter sounds, from missed small-group lessons."],
      ["Wellbeing", "Has the family named specific barriers to getting here?", "Ask", "Not yet. Ask on the call: “What makes mornings hard?”"]
    ]
  },
  respond: {
    title: "Choose the smallest response strong enough to work.",
    options: [
      { title: "Refer for a truancy letter", tag: "Mismatch", good: false, note: "His absences are excused and his family is trying to protect him. A compliance letter damages the trust you need." },
      { title: "Teacher calls mom: shows his real count on a calendar, names what he missed, shares when to stay home", tag: "Strong evidence", good: true, note: "It corrects the exact belief behind the pattern, and it comes from someone the family trusts. In large trials, giving families personalized absence information cut chronic absence by about 10–15%." },
      { title: "Add Jaylen to a weekly mentoring group", tag: "Promising, wrong target", good: false, note: "Mentoring helps disengaged scholars, mostly in the middle grades. Jaylen is already connected." },
      { title: "Send home the district attendance policy", tag: "Weak", good: false, note: "Generic rules don’t tell mom he has missed 14 days. The undercount stays in place." }
    ],
    doit: { title: "Do it: the 3-minute call", sub: "Practice it out loud once before you dial.",
      moves: [
        ["Open with the child", "“Jaylen lights up at centers. We notice when he’s not there.”"],
        ["Show the real count", "“I marked his days on this calendar. It’s 14 so far, almost three weeks of kindergarten.”"],
        ["Name what he missed", "“Most of those days were letter-sound groups. That’s why he’s a little behind.”"],
        ["Share the guide, then ask", "“Fever of 100.4 or higher, vomiting or diarrhea: keep him home. Sniffles with no fever: send him, and we’ll call you. What would make mornings easier?”"]
      ],
      avoid: "Leading with policy, the word “truancy,” or “you need to…”",
      log: "Misconception confirmed? Y/N · Agreed next step · Day-10 check date",
      note: "Confirm the illness guidance against GRPS school nurse guidance before use." },
    roles: {
      leader: "Make health guidance a Tier 1 message for every K–2 family, in home languages, and protect teacher time for calls like this one.",
      teacher: "You make the call. You know what he missed, and his mom trusts you. Keep it warm and short, and log the agreed next step.",
      support: "Give the teacher the nurse’s “when to stay home” guide in the family’s language, and be ready if the call surfaces a barrier."
    }
  },
  zoom: {
    title: "Jaylen isn’t alone. 23 K–2 scholars share his pattern.",
    intro: "Mostly excused, single days, families who think it’s “only a few.” You have 10 staff hours a month. What scales?",
    metric: "K–2 chronic absence by June", base: 21, max: 25,
    options: [
      { title: "Personal calls to all 23 families", detail: "Uses every hour. Reaches today’s 23 and no one else.", end: 17, good: false, why: "The 23 improve. But 140 other K–2 families hold the same belief, and next month’s Jaylens are already forming." },
      { title: "Monthly absence-count letters to every K–2 family, plus calls to the 23", detail: "Letters run from Synergy. Calls go where they matter most.", end: 12, good: true, why: "The letter corrects the undercount for everyone at almost no cost. Calls go deeper for those already slipping. Tier 1 makes Tier 2 affordable." },
      { title: "Kindergarten perfect-attendance assembly", detail: "Prizes and a classroom competition.", end: 19, good: false, why: "Incentives are not interventions by themselves. Families keeping kids home “to be safe” hear nothing new, and some feel judged for keeping a sick child home." }
    ],
    extraTitle: "What makes the letter work",
    extra: "<div class='split'><div class='stack-list'><p><strong>The child’s real total.</strong> It corrects the undercount, which is the cause.</p><p><strong>Sent monthly, by mail.</strong> In the trials, paper beat texts and emails.</p><p><strong>Warm and short.</strong> No threats, no policy citations, from someone the family knows.</p><p><strong>Your part as principal:</strong> one Synergy report, one mail merge, signed by the teacher. Build yours in the Field Kit.</p></div><div class='letter'><p>Dear Ms. Carter,</p><p>Jaylen has missed <strong>14 days</strong> of kindergarten so far this year. Many families are surprised by their total. In kindergarten, these are the days we build reading skills.</p><p>Every day counts, and you make a big difference. If something makes mornings hard, I’d love to help.</p><p>Ms. Rivera, Room 104</p></div></div>"
  },
  list: {
    title: "Now find your Jaylens.",
    intro: "The same pattern, filtered from your building’s Synergy list.",
    filters: ["Grades K–2", "Mostly excused", "Single-day absences", "5–19% missed"],
    cols: ["Scholar", "Missed", "Excused", "Family conversation"],
    rows: [["Scholar 3104 · K", "9.4%", "13 of 14", "Not yet"], ["Scholar 2876 · 1st", "7.1%", "9 of 10", "Not yet"], ["Scholar 3350 · K", "11.8%", "16 of 17", "Scheduled Tue"], ["Scholar 2719 · 2nd", "6.3%", "8 of 9", "Not yet"], ["Scholar 3021 · 1st", "8.5%", "11 of 12", "Not yet"]],
    task: "Use the 3-minute call with 3 of these families. Log whether the misconception was confirmed.",
    taskSub: "Bring the count: how many families guessed lower than the real total?"
  },
  check: [
    { q: "A 2nd grader has 8 absences in 60 days, all with doctor’s notes. What’s true?",
      opts: ["Excused absences don’t count, so there’s no concern", "At 13%, chronically absent, and the notes suggest checking for a health barrier", "At risk, so watch for now"], right: 1,
      yes: "Right. 8 ÷ 60 = 13%. Repeated doctor’s notes point to a possible barrier like asthma. Loop in the nurse.",
      no: "8 ÷ 60 = 13%: chronically absent. Excused absences count, and repeated doctor’s notes are a clue to a health barrier." },
    { q: "Your building has 140 at-risk K–2 scholars and 2 staff with time. Where do you start?",
      opts: ["Call the 10 with the most absences", "Monthly count letters to all 140 families, then calls to the ones still slipping", "An attendance assembly"], right: 1,
      yes: "Yes. Build the universal layer first. It fixes the most common cause at scale and frees staff time for the scholars who need more.",
      no: "Two people can’t reach 140 families one at a time. The universal layer comes first, and calls follow for the ones still slipping." }
  ]
},

/* ===== CASE 2: AVERSION ===== */
{
  id: "marcus", n: 2, cause: 1, cond: 0, sel: 1, selLine: "The plan only works if the adult at the door stays calm and warm, especially on the tenth late morning.",
  person: "Marcus", grade: "Grade 7", lens: "Teacher + Family Support Specialist",
  title: "Marcus, Grade 7. Rarely absent all day. Rarely in 1st period.",
  teaser: "Strong in five classes. Waits in the bathroom through the sixth.",
  learn: {
    intro: "Aversion: when something at school makes showing up feel bad.",
    lessons: [
      { tag: "Look below the daily rate", title: "A scholar can be “present” and still miss a third of one class.",
        body: "<p>In middle and high school, run attendance by <strong>period</strong> and include <strong>tardies over 10 minutes</strong>. Aversion usually hides in one class, one time of day or one transition, not in full-day absences.</p><div class='meters'><div class='meter'><span>Full day</span><div><i style='width:91%' class='g'></i></div><b>91%</b></div><div class='meter'><span>1st period</span><div><i style='width:69%' class='r'></i></div><b>69%</b></div><div class='meter'><span>Periods 2–6</span><div><i style='width:92%' class='g'></i></div><b>92%</b></div></div>",
        check: { q: "Marcus has 6 full-day absences in 70 days and missed or was 10+ minutes late to 1st period 22 times. What does that tell you?",
          opts: ["He’s at 8.6% full-day, so at risk. Monitor.", "He’s losing about a third of 1st period. The problem lives in one class at one time of day.", "Tardies aren’t absences, so there’s nothing to act on."], right: 1,
          yes: "Right. The full-day rate says “at risk.” The period data says where to look: 22 of 70 first periods is 31%.",
          no: "The full-day rate hides it. 22 of 70 first periods is 31% of one class, and that class is where the cause lives." } },
      { tag: "The avoidance cycle", title: "Each skipped morning brings relief, and makes the next return harder.",
        body: "<div class='grid4 cycle'><div class='tile'><strong>Trigger</strong><span>Walking in late, eyes on him</span></div><div class='tile'><strong>Avoid</strong><span>Stays in the bathroom until 2nd period</span></div><div class='tile'><strong>Relief</strong><span>The bad feeling stops, so the habit is rewarded</span></div><div class='tile warn'><strong>Next day</strong><span>More behind, more to dread, easier to avoid</span></div></div><p>So the response has two halves: <strong>shrink the trigger</strong>, and <strong>keep him in the room</strong> with support. Waiting until a scholar “feels ready” usually lets the avoidance grow.</p>",
        check: { q: "Marcus dreads walking into 1st period. What should tomorrow morning look like?",
          opts: ["Excuse him from 1st period until he feels ready", "Assign detention until he arrives on time", "He’s in 1st period tomorrow, and the entry is easier: a trusted adult meets him at the door, a task card is waiting, nothing is said in front of the class"], right: 2,
          yes: "Yes. He stays in the class and the trigger gets smaller. That’s both halves: shrink the trigger, keep him in the room.",
          no: "Letting him skip the class he dreads teaches him that avoiding works, and he falls further behind in math. Detention adds to the dread. Keep him in 1st period and make walking in easier." } },
      { tag: "School-created friction", title: "Rules meant to improve attendance can push scholars away.",
        body: "<div class='stack-list'><p><strong>Public tardy routines:</strong> an office line, a colored pass, being called out on entry.</p><p><strong>Consequences that remove time in class:</strong> detention during class, lockouts, suspensions for tardies. Suspension days count as absences.</p><p><strong>Grade penalties for absence:</strong> they make it feel pointless to come back.</p></div><p><strong>In GRPS last year,</strong> 38.5% of chronically absent middle schoolers had at least one suspension, compared with 9.9% of middle schoolers who weren’t chronically absent.</p><p class='muted'>Minnetonka High School (MN) stopped lowering grades for unexcused absences. Unexcused absences then fell 42%.</p>",
        check: { q: "Which is school-created friction?",
          opts: ["A scholar’s asthma flares in winter", "Late scholars wait in an office line, then walk in holding a pink pass", "A family moves twice in one year"], right: 1,
          yes: "Yes. The school designed that experience, so the school can change it this week.",
          no: "That one is a real barrier, but the school didn’t create it. The office line and pink pass are school-made." } }
    ]
  },
  evidence: {
    note: "Open any 3 of the 5 files. Choose the ones that would change your mind.",
    calTitle: "1st period, Sept – Dec",
    cal: { n: 70, small: true, marks: { a: [32,36,41,45,46,50,51,55,56,60,61,65,66], l: [33,38,40,43,48,53,58,63,67], d: [42,52,57,62,64,68] } },
    legend: [["a", "Missed 1st period"], ["l", "10+ min late"], ["d", "Absent all day"]],
    calNote: "September was clean. The pattern starts in mid-October.",
    files: [
      { name: "Tardy & discipline log", tag: "School response", body: "Late scholars check in at the main office and walk into class with a pink pass. Marcus: 4 lunch detentions for tardies since November." },
      { name: "Marcus, with the Family Support Specialist", tag: "Scholar voice", body: "“I’m fine once I’m there. Walking in late with the pass, everyone looks. Then he says ‘nice of you to join us.’ So I just wait in the bathroom.”" },
      { name: "Mom, by phone", tag: "Family voice", body: "Leaves for work at 6:30, so Marcus gets himself up. Says he’s had stomachaches on school mornings since October." },
      { name: "1st-period math teacher", tag: "Classroom", body: "Grade fell from B to D. “He goes quiet. When he’s here he’s capable. He’s missed most of the fractions unit.”" },
      { name: "Other teachers", tag: "Periods 2–6", body: "On time, participates, has friends. Science says he’s one of the most curious kids in class." }
    ]
  },
  diagnose: {
    q: "What is most likely driving Marcus’s pattern?",
    debrief: "Marcus gets to the building. The avoidance starts at one door: arriving late to 1st period, where the entry is public and the teacher’s comment stings. The detentions add more of what he’s avoiding. Falling behind in math makes the room harder to walk into each week.",
    why: [
      "Close. Getting himself up alone is a real contributor and belongs in the plan. But he reaches the building most days. What keeps him out is what happens at the door.",
      "The scholar voice is the tell: “I’m fine once I’m there.” Periods 2–6 are strong, and the stomachaches started when the pattern did.",
      "Disengaged scholars miss across the day. Marcus is engaged in five of six periods, and science calls him one of the most curious kids in class.",
      "Nothing suggests his family thinks this doesn’t matter. Mom noticed the stomachaches. The pattern sits in one period, not in beliefs."
    ],
    pcYes: "Yes: emotional safety. The public entry and the sarcastic comment make 1st period feel unsafe to walk into. The adult’s own emotional competence is the lever: a calm, private welcome.",
    pcNo: "Look at what he says: walking in feels unsafe. That’s emotional safety. The fix runs through adult emotional competence, meaning a calm, private welcome instead of a public comment.",
    worksheet: [
      ["Health & Safety", "Are transitions hard for the scholar, like entering the building or changing classes?", "Yes", "Walking into 1st period late, in front of the class."],
      ["Wellbeing", "Does the scholar avoid hard social or academic situations by staying away?", "Yes", "He waits in the bathroom until 2nd period."],
      ["Healthy relationships", "Is there at least one adult at school the scholar connects with?", "Yes", "His science teacher. A possible door greeter."],
      ["Challenge & Engagement", "Is the scholar behind? What did the absences cost?", "Yes", "Missed most of the fractions unit; B to D."],
      ["Health & Safety", "Have there been any reports of bullying?", "Ask", "No file answers this. Ask Marcus privately before you rule it out."]
    ]
  },
  respond: {
    title: "Shrink the trigger. Keep him in the room.",
    options: [
      { title: "Move to after-school detention for every tardy", tag: "Makes it worse", good: false, note: "It adds more of what he dreads and does nothing about the door. Punishment can turn late arrivals into missed days." },
      { title: "Family Support Specialist and math teacher build a re-entry plan with Marcus: quiet door, no public comment, brief check-ins, math catch-up", tag: "Strong fit", good: true, note: "It shrinks the trigger and keeps him in the room, with support. Guidance on anxiety-related avoidance pairs school adjustments with an early, steady return." },
      { title: "School calls Marcus every morning at 7:00", tag: "Partial", good: false, note: "It helps with getting up, which is real. But he would still wait in the bathroom at the door." },
      { title: "Refer to outside counseling and wait", tag: "Not alone", good: false, note: "Worth offering if the worry spreads. But waitlists are long, and nothing changes at school in the meantime." }
    ],
    doit: { title: "Do it: Marcus’s re-entry plan", sub: "Write it with Marcus, not about him.",
      moves: [
        ["Quiet door", "Late? Straight to class. No office line, no colored pass. Attendance gets fixed later."],
        ["Teacher’s first 30 seconds", "A nod. “Task card’s on your desk.” Nothing else in front of the class."],
        ["Two-minute check-in", "Family Support Specialist, 3 mornings a week. Marcus rates his morning 1–5 and names one thing that would help."],
        ["Make math winnable", "Two lunch catch-ups a week on the units he missed, so the room stops feeling impossible."],
        ["The morning barrier", "A phone alarm plan with Marcus, and a 7:15 text from mom on her break."]
      ],
      avoid: "“Nice of you to join us,” lunch detention for tardies, threats about failing math.",
      log: "Day 10: on time 8 of 10 days? Cut check-ins to weekly and keep the quiet door.",
      note: "Ask Marcus: “Mornings seem rough lately. What’s the hardest minute of your morning?” If worry spreads beyond 1st period, loop in the Family Support Specialist and the family." },
    roles: {
      leader: "Change the late-entry routine for the whole building, not just for Marcus. The office line and the pink pass are yours to remove.",
      teacher: "Your first 30 seconds decide whether he comes back tomorrow. Greet at the door, keep the task card ready, and save any conversation for later, in private.",
      support: "Lead the check-ins, write the plan with Marcus, and watch for signs that the worry is spreading beyond one class."
    }
  },
  zoom: {
    title: "38 seventh graders have missed 1st period 10+ times.",
    intro: "Your 112 tardy detentions this semester went mostly to the same 38 scholars. What do you change?",
    metric: "Grade 7 first-period attendance by June", base: 71, max: 100, higherBetter: true,
    options: [
      { title: "Tardy sweeps and a 10-minute lockout", detail: "Doors close at the bell. Late scholars go to a holding room.", end: 64, good: false, why: "Tardies drop on paper, but scholars locked out lose whole periods. The 38 now have more reason to stay away." },
      { title: "Redesign the entry for everyone", detail: "Teachers greet at the door, late scholars go straight to class, detention becomes a check-in, lateness reviewed by teacher.", end: 84, good: true, why: "The trigger shrinks for all 38 at once. The Family Support Specialist’s time goes to the few who still struggle after the redesign." },
      { title: "Individual plans for all 38", detail: "The Family Support Specialist writes and monitors 38 re-entry plans.", end: 76, good: false, why: "Plans help, but one person can’t hold 38 well, and the policy keeps producing new cases." }
    ],
    extraTitle: "Run the school-created barriers audit",
    extra: "<div class='grid5'><div class='tile'><strong>Late arrival</strong><span>What does a scholar experience in their first 2 minutes in the building?</span></div><div class='tile'><strong>Consequences</strong><span>Does any consequence for lateness remove more time in class?</span></div><div class='tile'><strong>Return after absence</strong><span>Is there a welcome, or a stack of missing work?</span></div><div class='tile'><strong>Grading</strong><span>Do absences lower grades directly?</span></div><div class='tile'><strong>The door</strong><span>Who greets 1st period, and how?</span></div></div><p class='muted'>Walk it yourself one morning at 8:15, entering through the late door.</p>"
  },
  list: {
    title: "Find the scholars who are here, but not in the room.",
    intro: "Period-level data from your building’s Synergy list.",
    filters: ["Grades 6–8", "Full-day attendance 90%+", "One period below 80%"],
    cols: ["Scholar", "Full day", "Lowest period", "Tardy consequences", "Scholar voice"],
    rows: [["Scholar 5512 · Gr 7", "93%", "1st · 66%", "4", "Not yet asked"], ["Scholar 6048 · Gr 8", "95%", "6th · 72%", "0", "“Gym locker room.”"], ["Scholar 5309 · Gr 6", "91%", "1st · 70%", "3", "Not yet asked"], ["Scholar 5877 · Gr 7", "94%", "4th · 74%", "1", "Not yet asked"], ["Scholar 6120 · Gr 8", "92%", "1st · 68%", "5", "Scheduled Wed"]],
    task: "The Family Support Specialist asks 3 of these scholars: “What’s the hardest minute of your morning?”",
    taskSub: "Bring back: is it the same period, the same door, the same adult?",
    relmap: true
  },
  check: [
    { q: "A 1st-period teacher says, “If I don’t call out late kids, they’ll all start coming late.” Your best response?",
      opts: ["Agree. Calling it out keeps standards high", "Greet every scholar at the door, track lateness privately, and review the data together in 3 weeks", "Tell the teacher to stop tracking tardies"], right: 1,
      yes: "Yes. It takes the worry seriously and tests it with data instead of a public consequence.",
      no: "Public call-outs feed aversion, and ignoring lateness loses the data. Greet, track privately, and review together." },
    { q: "Day 10: Marcus was on time 9 of 10 days. What next?",
      opts: ["End all supports now", "Fade: weekly check-ins, keep the quiet door and math catch-up, review at Day 30", "Keep everything exactly the same all year"], right: 1,
      yes: "Right. Fade the most intensive piece first and keep what’s cheap and working. Check again on Day 30.",
      no: "Dropping everything risks a relapse, and keeping it all uses capacity you need for others. Fade step by step." }
  ]
},

/* ===== CASE 3: BARRIERS ===== */
{
  id: "destiny", n: 3, cause: 0, cond: 0, sel: 4, selLine: "Choosing a warm handoff over the standard letter means weighing the root cause and the family’s dignity before acting.",
  person: "Destiny", grade: "Grade 10", lens: "Support staff + leader",
  title: "Destiny, Grade 10. Whole days missed since October.",
  teaser: "Her address in Synergy hasn’t changed. Her life has.",
  learn: {
    intro: "Barriers: when something outside the scholar’s control makes getting here hard.",
    lessons: [
      { tag: "Know who counts", title: "“Staying with my aunt” can mean homelessness under federal law.",
        body: "<p>Under the federal <strong>McKinney-Vento Act</strong>, scholars count as experiencing homelessness if they lack a fixed, regular, adequate place to sleep at night. That includes sharing someone else’s housing because they lost their own (“doubled up”), motels, shelters and cars.</p><div class='grid4'><div class='tile'><strong>Immediate enrollment</strong><span>Even without the usual documents.</span></div><div class='tile'><strong>School of origin</strong><span>The right to stay at their school after a move.</span></div><div class='tile'><strong>Transportation</strong><span>To and from the school of origin, if the family asks.</span></div><div class='tile'><strong>A liaison</strong><span>Every district has a homeless education liaison to arrange it.</span></div></div>",
        check: { q: "Which family may be eligible for McKinney-Vento supports?",
          opts: ["A family that bought a new house across town", "A family staying with relatives after an eviction", "A family whose car broke down this week"], right: 1,
          yes: "Yes. Doubled up after losing housing is the most common kind of homelessness for scholars, and the easiest to miss.",
          no: "Look for loss of housing. A family staying with relatives after an eviction is doubled up, which counts. The others are hard, but they aren’t homelessness." } },
      { tag: "Remove it, don’t talk about it", title: "Barriers need a fix, not a pep talk.",
        body: "<p>A letter, a talk about responsibility or a prize can’t fix a missing bus or a younger sibling who needs care at 7:00. Barriers call for the school and its partners to <strong>change the situation</strong>.</p><div class='grid2'><div class='tile'><strong>Referral</strong><span>“Here’s a number to call.” The family carries all the work, often while in crisis.</span></div><div class='tile ok'><strong>Warm handoff</strong><span>You make the call together, introduce the family to a named person, and confirm the next step happened.</span></div></div>",
        check: { q: "A staff member hands a family the McKinney-Vento liaison’s phone number and a Findhelp printout. Is that enough?",
          opts: ["Yes, they have what they need", "No. Make a warm handoff: call the liaison together, set the next step, and check that it happened", "No. Wait for the family to ask for more help"], right: 1,
          yes: "Right. Giving information doesn’t remove a barrier. A warm handoff makes sure the help actually arrives.",
          no: "Information alone leaves the work with a family in crisis. Make the call together and confirm the next step happened." } },
      { tag: "Look at groups", title: "When one group is much higher, the condition isn’t real for them.",
        body: "<p>Break your chronic absence rate down by group: scholars experiencing homelessness, scholars with disabilities, multilingual learners, grade and neighborhood. A gap between groups tells you which condition the school hasn’t built for everyone, and where Tier 1 needs to change.</p><div class='meters'><div class='meter'><span>All scholars, 9–12</span><div><i style='width:51.8%' class='n'></i></div><b>52%</b></div><div class='meter'><span>Experiencing homelessness, 9–12</span><div><i style='width:87.2%' class='r'></i></div><b>87%</b></div></div><p class='muted'>GRPS, 2025–26 end of year. The gap is just as wide in K–5 (74% vs. 35%) and 6–8 (83% vs. 41%).</p>",
        check: { q: "In GRPS high schools last year, 87% of scholars experiencing homelessness were chronically absent, against 52% of all high schoolers. What does that suggest?",
          opts: ["Those families don’t value school", "Something about access, like transportation, records or basic needs, isn’t working for this group", "It’s too small a group to matter"], right: 1,
          yes: "Yes. A gap that large points to a system, not to hundreds of separate families. Fix the system once.",
          no: "A gap that large points to how the system works for this group, not to their values. Look at transportation, records and basic needs." } }
    ]
  },
  evidence: {
    note: "Open any 3 of the 5 files. Choose the ones that would change your mind.",
    calTitle: "Full-day absences, Sept – Dec",
    cal: { n: 70, small: true, marks: { a: [35,38,40,43,45,48,50,53,55,58,60,63,65,68], d: [36,46,56,66] } },
    legend: [["a", "Absent all day"], ["d", "Arrived after 10:00"]],
    calNote: "Nothing until late October. Since then, mostly Mondays and Thursdays.",
    files: [
      { name: "Enrollment record", tag: "Synergy", body: "Address unchanged since 2023. No housing flag. Last family contact on file: August." },
      { name: "Destiny, with the Family Support Specialist", tag: "Scholar voice", body: "“We’re staying at my aunt’s on the other side of town since we lost the apartment. It’s two buses. Thursdays I watch my brother because my mom’s shift changed.”" },
      { name: "Mom, by phone", tag: "Family voice", body: "Embarrassed to say anything. Didn’t know the school could help with transportation. Wants Destiny to stay at this school." },
      { name: "Teachers", tag: "Classroom", body: "Solid B student when here. Art teacher: “She’s my most committed kid in the studio. She asked if she could stay after.”" },
      { name: "Nurse and meals", tag: "Basic needs", body: "Two nurse visits for headaches in November, both before lunch. Not signed up for meals." }
    ]
  },
  diagnose: {
    q: "What is most likely driving Destiny’s absences?",
    debrief: "Destiny wants to be here. Since the eviction, getting here takes two buses from her aunt’s, and Thursdays she’s the childcare. Her family doesn’t know she has the right to transportation to this school, and the school doesn’t know she’s doubled up. The records still show the old address.",
    why: [
      "The scholar and family voice are clear: a move, two buses, and a younger brother on Thursdays. Those are barriers.",
      "Nothing at school is pushing her away. Her art teacher calls her the most committed kid in the studio.",
      "She’s a solid student who asks to stay after school. That’s engagement, not disengagement.",
      "Her mom values school and wants her to stay. The family isn’t missing information about attendance. It’s missing information about its rights."
    ],
    pcYes: "Yes. Housing insecurity, a family responsibility and possibly hunger, given the headaches before lunch, are the barriers GRPS lists under this condition. Access to basic needs is the strategy.",
    pcNo: "Her belonging and engagement are strong. Housing, a family responsibility and basic needs are the barriers GRPS lists under Physical and Emotional Health and Safety.",
    worksheet: [
      ["Health & Safety", "Is something at home driving the absences, like housing loss or childcare?", "Yes", "Doubled up after an eviction. Watches her brother on Thursdays."],
      ["Healthy relationships", "Is there at least one adult at school the scholar connects with?", "Yes", "Her art teacher. A natural daily anchor."],
      ["Belonging", "Is there a club or program that could keep her connected?", "Yes", "She asked to stay after in the studio."],
      ["Wellbeing", "Has the family named specific barriers?", "Yes", "Mom named the bus and the shift change once asked."],
      ["Challenge & Engagement", "Are there barriers to studying at home?", "Ask", "A shared apartment and a little brother. Ask before you assign more homework."]
    ]
  },
  respond: {
    title: "Remove the barrier. Protect her dignity.",
    options: [
      { title: "Send the 10-day absence letter and refer to the attendance officer", tag: "Harmful", good: false, note: "It penalizes a family in crisis, ignores her legal rights and teaches the family to hide what’s happening." },
      { title: "Warm handoff to the McKinney-Vento liaison today: transportation from her aunt’s, meals, a Thursday childcare plan with the family, and the art teacher as her daily anchor", tag: "Strong fit", good: true, note: "It removes both barriers, uses rights she already has and keeps her at the school she wants to stay in." },
      { title: "Give Destiny bus tokens and encourage her to try harder", tag: "Partial", good: false, note: "Tokens help, but two buses and the Thursday childcare stay in place, and she misses the rights and supports she’s entitled to." },
      { title: "Move her to a virtual program", tag: "Mismatch", good: false, note: "It takes away the studio, her teacher and her peers, the very things pulling her in, and doesn’t solve Thursdays." }
    ],
    doit: { title: "Do it: the warm handoff", sub: "Same day, with the family, and private.",
      moves: [
        ["A private start", "“You’ve been carrying a lot. You’re not in trouble. There are supports you have a right to, and I want to help you get them.”"],
        ["Call together", "Call the district liaison with the family on the line, not just their number on a sticky note."],
        ["Transportation", "Request transportation from the aunt’s address to this school. Confirm the start date in writing."],
        ["Thursdays", "Problem-solve childcare with the family. Bring in community partners through the FACE team, Findhelp or the resource map."],
        ["A daily anchor", "The art teacher greets her each morning and keeps the after-school studio open to her."]
      ],
      avoid: "Asking for proof of homelessness, sharing her housing situation with staff who don’t need to know, mentioning court.",
      log: "Liaison contacted (date) · Transportation start date · Thursday plan · Meals enrolled · Day-10 check",
      note: "Update records only with the family’s consent. Keep housing details on a need-to-know basis." },
    roles: {
      leader: "Make sure your building cross-checks the McKinney-Vento list against attendance every month, and that transportation requests move within days, not weeks.",
      teacher: "Notice and tell. A changed pattern, headaches before lunch or a comment about moving is worth a same-day note to the Family Support Specialist. Then be the steady adult in the room.",
      support: "You own the warm handoff: the call to the liaison, the transportation request, the meals enrollment and the Thursday plan. Confirm each step happened."
    }
  },
  zoom: {
    title: "In GRPS high schools, 87% of scholars experiencing homelessness were chronically absent last year.",
    intro: "Most are only identified after they start missing school. You lead a high school with 41 of these scholars. What changes the pattern?",
    metric: "Chronic absence among your scholars experiencing homelessness, by June", base: 87, max: 100,
    options: [
      { title: "Handle each case as it comes up", detail: "The Family Support Specialist responds when absences pile up.", end: 82, good: false, why: "Each scholar gets help eventually, but only after weeks of lost school. The system keeps finding them late." },
      { title: "Build the system: monthly cross-check, liaison hours in the building, transportation within days, a community partner for basic needs", detail: "Pull the McKinney-Vento list into every attendance team meeting. Ask about housing at every re-enrollment.", end: 62, good: true, why: "Scholars are found before they fall behind, rights are used in days, and basic needs are met through partners. This is where a community school model pays off." },
      { title: "Attendance contracts for all 41", detail: "Scholars and families sign an attendance agreement.", end: 89, good: false, why: "A contract can’t fix a bus route or a lost apartment. Families who feel watched often stop sharing what’s happening." }
    ],
    extraTitle: "Build the community connection",
    extra: "<div class='grid3'><div class='tile'><strong>Community schools</strong><span>In New York City’s initiative, chronic absence fell 7.3 points in elementary and middle community schools compared with similar schools. Partners at the school make basic needs part of the school day.</span></div><div class='tile'><strong>GRPS FACE team</strong><span>Family and Community Engagement can connect families to partners and home visits.</span></div><div class='tile'><strong>Findhelp and the resource map</strong><span>Check fit before you refer: eligibility, hours, language, transportation and the family’s preference.</span></div></div>"
  },
  list: {
    title: "Find the scholars whose lives changed this year.",
    intro: "Cross-check your Synergy list with the McKinney-Vento list and recent address changes.",
    filters: ["Housing flag or address change", "Chronically absent", "Grades 9–12"],
    cols: ["Scholar", "Missed", "Housing", "Transportation", "Liaison contact"],
    rows: [["Scholar 8841 · Gr 10", "16.2%", "Doubled up", "None", "Not yet"], ["Scholar 9017 · Gr 9", "22.5%", "Motel", "Requested", "Nov 14"], ["Scholar 8702 · Gr 12", "12.8%", "Address changed twice", "Unknown", "Not yet"], ["Scholar 9255 · Gr 11", "19.0%", "Shelter", "Bus pass", "Oct 30"], ["Scholar 8930 · Gr 10", "11.4%", "Doubled up", "None", "Not yet"]],
    task: "Make sure every scholar on this list has a liaison contact and a transportation plan by Friday.",
    taskSub: "Bring back: how many weren’t flagged until they were already chronically absent?"
  },
  check: [
    { q: "A family says they’re “staying with friends for now” and asks you not to tell anyone. What do you do?",
      opts: ["Report it to the front office so records are accurate", "Explain their rights privately, connect them to the liaison with their permission, and share only what others need to know", "Say nothing, to respect their privacy"], right: 1,
      yes: "Yes. Privacy and rights both matter. The family decides, with full information, and staff learn only what they need.",
      no: "Silence costs them their rights, and broadcasting it costs their trust. Explain the rights privately and connect with permission." },
    { q: "Day 10: Destiny’s transportation started and Mondays are fixed, but she’s still missing Thursdays. Next?",
      opts: ["Intensify: refer to the attendance officer", "Adapt: keep transportation, and return to the family about the Thursday childcare plan with a partner", "Abandon the plan. It isn’t working"], right: 1,
      yes: "Right. Half the plan is working. Keep it, and fix the part that isn’t.",
      no: "Mondays improving means the plan is working where it was carried out. Adapt the Thursday part instead of starting over." }
  ]
},

/* ===== CASE 4: DISENGAGEMENT ===== */
{
  id: "andre", n: 4, cause: 2, cond: 2, sel: 3, selLine: "The shop teacher’s weekly 10 minutes, starting with what Andre is good at, is the relationship the plan rests on.",
  person: "Andre", grade: "Grade 11", lens: "Teacher + leader",
  title: "Andre, Grade 11. Gone most afternoons.",
  teaser: "Two classes failing, two credits behind, no adult who could name his strengths.",
  learn: {
    intro: "Disengagement: when school doesn’t feel worth the trip.",
    lessons: [
      { tag: "Absences and failures travel together", title: "In high school, look at attendance and course performance side by side.",
        body: "<p>Absences and course failures feed each other: missing class leads to failing, and failing makes class feel pointless. In one study, 9th graders’ academic behaviors, including showing up regularly, predicted graduation far better than survey measures of social-emotional skills. Check <strong>period attendance</strong>, <strong>course failures</strong> and <strong>credits</strong> together.</p><p>In GRPS last year, <strong>more than half of 10th, 11th and 12th graders</strong> were chronically absent (53%, 54% and 59%).</p><div class='meters'><div class='meter'><span>Morning periods</span><div><i style='width:93%' class='g'></i></div><b>93%</b></div><div class='meter'><span>Periods 5–6</span><div><i style='width:58%' class='r'></i></div><b>58%</b></div></div>",
        check: { q: "An 11th grader’s full-day rate is 9%, but he misses 40% of periods 5 and 6 and is failing both. What does the team look at first?",
          opts: ["Nothing yet. He’s under 10%", "What happens in those two classes, and whether he can still earn the credits", "His morning attendance, which is fine"], right: 1,
          yes: "Yes. The pattern points to two classes and a credit problem. That’s where the conversation starts.",
          no: "The full-day rate hides a pattern in two classes he’s failing. Start there, with his credit status." } },
      { tag: "Relevance and a named adult", title: "Disengaged scholars need a reason and a relationship.",
        body: "<p>GRPS’s Positive Conditions strategies for Academic Challenge and Engagement include project-based learning, mentors from school or the business community, internships, credit recovery and alternative scheduling. Pair a <strong>named adult</strong> with <strong>something worth working toward</strong>.</p><div class='grid4'><div class='tile'><strong>Name 3 strengths</strong><span>Can an adult name three strengths or interests?</span></div><div class='tile'><strong>Life outside</strong><span>Can they name three things about life outside school?</span></div><div class='tile'><strong>Trust</strong><span>Would the scholar bring them a problem?</span></div><div class='tile'><strong>This week</strong><span>Did they send a positive message this week?</span></div></div><p class='muted'>Relationship mapping. Recheck in 4–6 weeks: relationships take time.</p>",
        check: { q: "A mentor met Andre weekly for 4 weeks. Missing work dropped, but attendance hasn’t moved yet. What now?",
          opts: ["Abandon mentoring. It isn’t working", "Keep it. Relationships take 4–6 weeks, and missing work is an early sign. Add the next lever", "Switch to consequences"], right: 1,
          yes: "Right. Early signs are moving. Keep the relationship and add the next lever, like a credit plan or a schedule change.",
          no: "Relationships take 4–6 weeks, and less missing work is an early sign. Keep it and add the next lever." } },
      { tag: "Families in real time", title: "Most families don’t know about a skipped class until it’s too late.",
        body: "<p>Parents of high schoolers often underestimate missed classes and missing work. In a randomized trial in 22 middle and high schools, automated weekly texts to families about missed classes, missing assignments and low grades reduced course failures by 39% and increased class attendance by 17%.</p>",
        check: { q: "Andre’s mom works nights and thinks he goes all day. What helps most?",
          opts: ["A letter home at the end of the semester", "Weekly texts to mom with his period attendance and missing work, in her language", "Calling her in for a meeting during the day"], right: 1,
          yes: "Yes. Frequent, specific, easy-to-read information lets her act while there’s still time.",
          no: "By semester’s end it’s too late, and a daytime meeting doesn’t fit her schedule. Weekly, specific texts fit her life." } }
    ]
  },
  evidence: {
    note: "Open any 3 of the 5 files. Choose the ones that would change your mind.",
    calTitle: "Periods 5–6, Sept – Dec",
    cal: { n: 70, small: true, marks: { a: [12,17,21,22,26,27,31,32,36,37,41,42,46,47,51,52,56,57,61,62,66,67], d: [24,34,44,54,64,69] } },
    legend: [["a", "Missed periods 5–6"], ["d", "Absent all day (Fridays)"]],
    calNote: "Afternoons first, starting in late September. Fridays now too.",
    files: [
      { name: "Transcript", tag: "Credits", body: "2 credits behind. Failing English and U.S. History. An A in the automotive CTE course, his only hands-on class." },
      { name: "Andre, with a teacher", tag: "Scholar voice", body: "“Nobody notices if I’m there. What does any of this have to do with anything? I want to be an electrician.”" },
      { name: "Mom, by phone", tag: "Family voice", body: "Works nights. Thought he was going all day. Hasn’t logged into the parent portal this year." },
      { name: "Relationship map", tag: "Staff", body: "No adult could name three of his strengths. The auto shop teacher came closest: “Great with his hands. Helps the younger kids.”" },
      { name: "Work schedule", tag: "Outside school", body: "Works 20 hours a week at a warehouse, evenings. Says he’s “not tired, just bored.”" }
    ]
  },
  diagnose: {
    q: "What is most likely driving Andre’s pattern?",
    debrief: "Andre isn’t avoiding something painful, and nothing stops him from getting here. School has stopped feeling worth it: two classes he’s failing, no adult who knows him, and no visible line from school to the electrician job he wants. His one engaged class shows what works for him.",
    why: [
      "The job matters, but it’s in the evening, and he says he’s not tired. It’s a factor to plan around, not the cause.",
      "Nothing suggests fear or discomfort. He calls it boring, not hard to face.",
      "The scholar voice and relationship map are the tell: “Nobody notices,” “What does this have to do with anything?”, and no adult who knows him.",
      "His mom values school. She just doesn’t have the information. That’s worth fixing, but it’s not what’s keeping him away."
    ],
    pcYes: "Yes. Academic Challenge and Engagement is the gap: classes that feel unconnected to his goal, and no plan to recover credits. Belonging matters too, since no adult knows him well.",
    pcNo: "Look at his words: “What does any of this have to do with anything?” That’s Academic Challenge and Engagement. Belonging is a close second, since no adult knows him well.",
    worksheet: [
      ["Challenge & Engagement", "Is the scholar struggling academically? What did the absences cost?", "Yes", "Failing English and History, 2 credits behind."],
      ["Healthy relationships", "Is there at least one adult at school the scholar connects with?", "No", "No one could name three strengths. The shop teacher came closest."],
      ["Belonging", "Is there a club, program or pathway that could re-engage him?", "Yes", "Electrical or construction CTE, work-based learning."],
      ["Belonging", "Is the scholar part of a positive peer group at school?", "Ask", "Unknown. Ask Andre and the shop teacher."],
      ["Challenge & Engagement", "Are there barriers to studying at home?", "Ask", "Evening work shifts. Ask what time he has."]
    ]
  },
  respond: {
    title: "Give him a reason and a relationship.",
    options: [
      { title: "Attendance contract: lose parking and prom unless attendance improves", tag: "Punitive", good: false, note: "Taking away what little connects him to school makes school feel even less worth it. It treats the symptom." },
      { title: "The shop teacher becomes his named adult, plus a credit map, a link to an electrical pathway, an afternoon schedule rethink, and weekly texts to mom", tag: "Strong fit", good: true, note: "It builds the relationship, makes graduation visible and connects school to his goal. Every piece is on the GRPS list of engagement strategies." },
      { title: "Refer to an alternative high school", tag: "Too soon", good: false, note: "It might be right later, but it skips the cheaper fixes and ends the one connection he has: auto shop." },
      { title: "After-school tutoring in English and History", tag: "Partial", good: false, note: "Tutoring helps with the failing grades, but it adds hours to a school day he already finds pointless." }
    ],
    doit: { title: "Do it: Andre’s re-engagement plan", sub: "Build it with Andre in the room.",
      moves: [
        ["A named adult", "The shop teacher checks in for 10 minutes each week. Start with what Andre’s good at."],
        ["The credit map", "Exactly which credits, how and by when. Put it on one page he keeps."],
        ["Connect to the goal", "An electrical or construction pathway, a work-based learning conversation, and a tradesperson visit."],
        ["Make afternoons matter", "Move a hands-on class to the afternoon, or add a credit recovery block where he’s slipping."],
        ["Family in real time", "A weekly text to mom with period attendance and missing work, in her language."]
      ],
      avoid: "“You’ll never graduate at this rate,” losing privileges, a lecture about responsibility.",
      log: "Day 10: periods 5–6 attendance and missing assignments. Day 30: credit progress.",
      note: "Ask Andre: “What would make the afternoon worth showing up for?” Write his answer into the plan." },
    roles: {
      leader: "Protect the schedule change and the pathway access. A scholar like Andre needs the master schedule to bend a little.",
      teacher: "If you’re his English or History teacher, a two-line note about what he’s good at counts. If you’re the shop teacher, you’re the anchor.",
      support: "Build the credit map with Andre, set up the family texts, and connect him to the pathway or work-based learning coordinator."
    }
  },
  zoom: {
    title: "86 eleventh graders have 10%+ absence and at least one failing class.",
    intro: "Four in ten can’t name a single adult at school they’d go to. What do you change?",
    metric: "Grade 11 scholars on track to graduate by June", base: 58, max: 100, higherBetter: true,
    options: [
      { title: "Assign all 86 to the Family Support Specialist’s caseload", detail: "The Family Support Specialist meets each scholar monthly.", end: 61, good: false, why: "Monthly meetings with one overloaded staff member are too thin to build a relationship. Most scholars don’t notice a difference." },
      { title: "Relationship-map every 11th grader, give each one a named adult, send weekly texts to families, and open pathway exposure to all", detail: "A staff meeting matches every unconnected scholar to an adult. Texts run automatically.", end: 70, good: true, why: "Every scholar gets a relationship and a reason, at a scale the building can afford. The Family Support Specialist then focuses on the few who need more." },
      { title: "An attendance competition between advisories", detail: "The winning advisory gets a party.", end: 59, good: false, why: "Incentives are not interventions by themselves. Scholars who feel invisible don’t become visible through a contest." }
    ],
    extraTitle: "Run targeted relationship mapping",
    extra: "<div class='grid5'><div class='tile'><strong>1 · Pull the list</strong><span>Scholars with moderate chronic absence.</span></div><div class='tile'><strong>2 · Map</strong><span>Every staff member marks the scholars they know well.</span></div><div class='tile'><strong>3 · Look for patterns</strong><span>Which groups have no connections?</span></div><div class='tile'><strong>4 · Match</strong><span>Pair each unconnected scholar with the adult best placed to reach them.</span></div><div class='tile'><strong>5 · Recheck</strong><span>In 4–6 weeks. Relationships take time.</span></div></div>"
  },
  list: {
    title: "Find the scholars no adult has claimed.",
    intro: "Your building’s Synergy list, matched with relationship mapping.",
    filters: ["Grades 9–12", "10%+ absent", "1+ failing class", "No named adult"],
    cols: ["Scholar", "Missed", "Failing", "Credits", "Named adult"],
    rows: [["Scholar 7710 · Gr 11", "14.6%", "2", "−2", "None"], ["Scholar 7388 · Gr 10", "11.2%", "1", "−1", "None"], ["Scholar 7925 · Gr 11", "18.9%", "3", "−3", "None"], ["Scholar 7541 · Gr 9", "12.0%", "2", "On track", "Coach (unconfirmed)"], ["Scholar 7802 · Gr 12", "16.4%", "1", "−1", "None"]],
    task: "At the next staff meeting, run the dot activity: every adult marks the scholars they know. Match every unmarked scholar by Friday.",
    taskSub: "Bring back: how many scholars had no dots at all?",
    relmap: true
  },
  check: [
    { q: "A teacher says, “He’s chosen work over school.” What’s the strongest reframe?",
      opts: ["Agree, and focus on scholars who want to be here", "Ask what would make school worth choosing, and connect it to the work he wants", "Contact his employer to cut his hours"], right: 1,
      yes: "Yes. Treat the choice as information about what school isn’t offering him yet, then close that gap.",
      no: "Writing him off or going around him doesn’t re-engage him. Ask what would make school worth choosing." },
    { q: "Your building’s 11th-grade relationship map shows 40% of scholars with no named adult. First move?",
      opts: ["Hire another Family Support Specialist", "Match every unconnected scholar to an adult already in the building, and recheck in 4–6 weeks", "Survey scholars again next year"], right: 1,
      yes: "Right. Every adult can carry a few connections. Start this week, and recheck.",
      no: "Hiring and resurveying take months. The adults already in the building can close most of this gap now." }
  ]
}
];

/* ---------- Field Kit: worksheet (adapted, with credit) ---------- */
S5.worksheet = [
  { cond: "Healthy relationships", qs: ["Positive connection with at least one adult at school?", "Belongs to a club, program or activity?", "Part of a positive peer group?", "Showing worrying antisocial behavior?", "Have you met with the family about attendance?"] },
  { cond: "Academic Challenge and Engagement", qs: ["Struggling academically, including skills missed while absent?", "Needs accommodations to benefit from instruction?", "Language barriers to accessing class material?", "Possible unidentified disability?", "Barriers to studying at home?"] },
  { cond: "Belonging, Connection and Support", qs: ["Programs before or after school that might engage them?", "Cultural, language or other barriers that need extra effort with the family?", "Family recognizes and supports regular attendance?", "Exposed to race, disability, cultural or LGBTQ bias?", "IEP/504 team met recently to review the plan?"] },
  { cond: "Adult and Student Wellbeing and Emotional Competence", qs: ["Anxiety about separating from a parent or caregiver?", "Struggles with organization?", "Avoids hard social or academic situations by staying away?", "Has the scholar named the reasons for missing school?", "Has the family named specific barriers?"] },
  { cond: "Physical and Emotional Health and Safety", qs: ["Conditions at school affecting health or safety (asthma triggers, allergens)?", "Health or mental health treatment interfering with attendance?", "Problems at home (illness, homelessness, childcare, caregiver health)?", "Transitions are hard (entering the building, changing classes)?", "Any reports of bullying?"] }
];

/* ---------- GRPS resources ---------- */
S5.resources = [
  { group: "Data", items: [
    ["Synergy", "Attendance data reporting platform", "https://synergy.grps.org/"],
    ["Synergy Analytics user guide", "Run the reports for your building", "https://drive.google.com/file/d/16B3ayW7nUONMEoyouyjHr_aw_blj6RWd/view"],
    ["Panorama", "Scholar, parent and staff perception surveys", "https://secure.panoramaed.com/login"],
    ["Data Conversation Process", "Four steps for reviewing data as a team: focus, observe, explain, plan", "https://drive.google.com/file/d/1o941A4WZD3wOvovNl4LyHcch9-2iS5vb/view?usp=sharing"] ] },
  { group: "Tiered supports", items: [
    ["Strive for Less Than 5 Playbook", "GRPS strategies, tools and references", "https://drive.google.com/file/d/10cT8XsznFM8kPTnXKNYyBWXjjaahzbYj/view"],
    ["Positive Conditions for Learning", "Strategies and barriers for each condition", "https://drive.google.com/file/d/1sEFCsZSZtVnaiOrCDr1nMUK2ERnaKxQ4/view"],
    ["Examples of Tier 1 interventions", "Proactive supports for every scholar", "https://drive.google.com/file/d/12IDmotkcmGLI_UqezLZ--SJPakJrfLQk/view"],
    ["Tier 2 outreach and support", "For moderate chronic absence (10–19%)", "https://drive.google.com/file/d/1VapO7UsHWvMAiXt0H7xIuJZdBC1IL7pN/view"],
    ["Attendance Improvement Plan, elementary", "Tier 3 (20%+)", "https://docs.google.com/document/d/1nx6pp9V2jDstoGBr9qUhsFkFbZ2hvp0K/edit"],
    ["Attendance Improvement Plan, secondary", "Tier 3 (20%+)", "https://docs.google.com/document/d/14F8jXy_n4KxWHtCs0BC7TtF6zAF_tVDr/edit"],
    ["MTSS Guide", "Multi-Tiered System of Supports (PBIS+)", "https://sites.google.com/students.grps.org/mtss/home"] ] },
  { group: "Scholar and family voice", items: [
    ["Root Causes & Conditions worksheet", "Attendance Works, rev. 3/3/25", "https://drive.google.com/file/d/14VK9bObZ4IQh1p_d7iWyy1klcps7SL8m/view"],
    ["Relationship mapping", "Low lift, high impact", "https://drive.google.com/file/d/1Bw6aS5bMyvPcvg8nsp3ts_XXb17aAPCW/view"],
    ["Having caring conversations", "Talking with scholars and families", "https://drive.google.com/file/d/1wkCoq3KdPZRHt4spS3mmQtFBHXPraQ8V/view"],
    ["Home visits", "Guidance for home visits", "https://drive.google.com/file/d/1YJVzPZUaj14WdxBfuC6p1uAnLapiv7Wi/view"],
    ["GRPS FACE team", "Family and Community Engagement", "https://grps.org/departments/face/"],
    ["Health handouts for families", "Attendance Works", "https://www.attendanceworks.org/resources/health-handouts-for-families/"] ] },
  { group: "Team routines", items: [
    ["Functions of an attendance team", "Who does what", "https://drive.google.com/file/d/1n4hGdl2i-UggC0XS85_a1P_3_pJS5p2a/view"],
    ["Team self-assessment", "Attendance Works school practice tool", "https://www.attendanceworks.org/wp-content/uploads/2019/06/SCHOOL-PRACTICE-Self-Assessment-Tool-rev-4-10-25.pdf"],
    ["Year-long planning tool", "Summer through spring", "https://docs.google.com/presentation/d/12K3nfQFvMo_tP0FZ1xjsPyWpOyuzWXCC4-uAhuQxYjM/copy"],
    ["Attendance Resources (GRPS)", "The full GRPS resource hub", "https://docs.google.com/document/d/1DFRxREsO3FczEKPj01qz0aE-XYQhRK1ada02a4yh7yI/edit"] ] }
];

S5.sources = [
  ["Rogers & Feller (2018), Reducing student absences at scale by targeting parents’ misbeliefs", "https://www.hks.harvard.edu/publications/reducing-student-absences-scale-targeting-parents-misbeliefs"],
  ["Bergman & Chan, text alerts to parents (J-PAL summary)", "https://www.povertyactionlab.org/print/pdf/node/2353"],
  ["Check & Connect mentoring evaluation (J-PAL)", "https://www.povertyactionlab.org/evaluation/effect-mentoring-school-attendance-and-academic-outcomes-chicago-public-schools"],
  ["Attendance Works, root causes of absence", "https://www.attendanceworks.org/chronic-absence/addressing-chronic-absence/3-tiers-of-intervention/root-causes/"],
  ["Attendance Works, updated attendance bands (2025)", "https://www.attendanceworks.org/introducing-the-updated-datts-and-satts/"],
  ["AIR & Attendance Works, Using Chronic Absence Data to Improve Conditions for Learning", "https://air.org/resource/brief/using-chronic-absence-data-improve-conditions-learning"],
  ["Minnetonka attendance policy change (ASCD)", "https://ascd.org/el/articles/improving-student-attendance"],
  ["NCHE, McKinney-Vento 101", "https://nche.ed.gov/wp-content/uploads/2026/02/McKinney-Vento-101_Understanding_and_Implementing_the_Law_Aug_2024.pdf"],
  ["RAND, NYC Community Schools impact", "https://www.rand.org/pubs/research_briefs/RB10107.html"],
  ["NWEA, 9th-grade academic behaviors and graduation", "https://www.nwea.org/blog/?p=21889"],
  ["AAP, when to keep your child home from school", "https://healthychildren.org/English/ages-stages/gradeschool/school/pages/When-to-Keep-Your-Child-Home-from-School.aspx"],
  ["Emotionally based school avoidance guidance (Solihull)", "https://www.solihull.gov.uk/sites/default/files/2024-01/EBSN-Guidance-for-Schools-Autumn-23-new.pdf"]
];

/* ---------- Theory of change (GRPS Effective Practice Pathway) ---------- */
S5.toc = [
  { k: "Mindset", items: ["Absence is a signal about conditions, not a verdict on families"], ifs: "If adults see absence as a signal about conditions…" },
  { k: "Actionable data", items: ["Synergy Analytics", "Panorama"], ifs: "…and use data that shows who, when and why…" },
  { k: "Capacity", items: ["Community of practice", "Professional development", "Scholar and parent engagement"], ifs: "…and build the team’s capacity to act on it…" },
  { k: "Strategies", items: ["The 5 SEL skills", "Strengthening adult SEL", "Tiered supports matched to root cause"], ifs: "…with strategies that strengthen scholars’ and adults’ SEL…" },
  { k: "Outcome", items: ["Monitoring", "Evaluate impact"], ifs: "…then we can see what’s working, keep it, and attendance improves." }
];

/* ---------- Personal SEL reflection, tied to attendance moves (adapted from CASEL, 2021) ---------- */
S5.sel = [
  { c: "Self-awareness", where: "The stance, and every team meeting", hash: "foundation",
    why: "Absences can trigger frustration or judgment in us. Noticing that reaction is how you choose the conditions lens over the punitive one.",
    items: ["When a scholar arrives late, I notice my own frustration before I respond.", "I catch myself when I assume a family doesn’t value school.", "I know which attendance situations make me defensive."],
    move: "Before your next late arrival, name your reaction to yourself, then greet the scholar.", tool: ["kit-talk", "Caring conversations"],
    teamRole: "Open your team’s meetings with the inclusive welcome, and name the assumptions in the room." },
  { c: "Self-management", where: "Case 2 · Marcus at the door", hash: "case-marcus",
    why: "Marcus’s first 30 seconds decided whether he came back the next day. Staying calm and warm was the intervention.",
    items: ["I can stay calm and warm when a scholar walks in late.", "I follow through on attendance action items by their due date.", "I manage my energy so I can show up steady for scholars."],
    move: "For two weeks, greet every late arrival with the same calm line and a task card.", tool: ["kit-agenda", "Team meeting agenda"],
    teamRole: "Own follow-through: track the action items and their due dates." },
  { c: "Social awareness", where: "Case 1 · Jaylen’s mom", hash: "case-jaylen",
    why: "Jaylen’s mom wasn’t careless. She was protecting him. Reading what a family is trying to do turns blame into partnership.",
    items: ["I look for what a family is trying to protect before I judge an absence.", "I notice how my words about attendance land with families from different backgrounds.", "I see families’ strengths and treat them as partners."],
    move: "On your next family call, name one thing the family is doing right before you share the count.", tool: ["kit-letter", "Absence letter builder"],
    teamRole: "Lead scholar and family voice: what are families telling you?" },
  { c: "Relationship skills", where: "Case 4 · Andre’s named adult", hash: "case-andre",
    why: "“Nobody notices if I’m there.” For a disengaged scholar, a relationship is often the first intervention.",
    items: ["I can name three strengths of the scholars I’m most worried about.", "I listen fully before I respond to a scholar or family.", "I reach out with positive messages, not only when there’s a problem."],
    move: "Send one positive message this week to a scholar on your list.", tool: ["kit-map", "Relationship map"],
    teamRole: "Run relationship mapping and match unclaimed scholars to adults." },
  { c: "Responsible decision-making", where: "Case 3 · Destiny’s warm handoff", hash: "case-destiny",
    why: "The letter-and-court reflex would have hurt Destiny’s family. Good decisions start with the root cause and the people affected.",
    items: ["I look for the root cause before I choose a response.", "I involve scholars and families before deciding what will help.", "I check whether a plan actually happened before I judge it."],
    move: "Use the root cause worksheet before your next attendance referral.", tool: ["kit-ws", "Root cause worksheet"],
    teamRole: "Be the data coordinator: bring patterns and push for root causes before solutions." }
];
S5.selScale = ["Very difficult", "Difficult", "Easy", "Very easy"];

/* ---------- Attendance team ---------- */
S5.team = {
  steps: ["Why a team", "Who’s at the table", "Run the meeting"],
  functions: [
    ["Organize a tiered strategy", "Start with prevention and early intervention, not just the scholars with the most absences."],
    ["Examine the data", "Which groups of scholars have higher or lower absence?"],
    ["Find assets, barriers and strategies", "What helps scholars attend, and what gets in the way?"],
    ["Mobilize everyone", "Scholars and families, every staff member, and outside partners."],
    ["Know if it’s working", "Check implementation and impact, then keep, adapt or stop."]
  ],
  shift: [
    ["One person or department handles attendance", "Many people play different roles"],
    ["Each staff member works in isolation", "A school team coordinates the effort"],
    ["Administrators are expected to produce results alone", "Administrators get district resources, policy and guidance"],
    ["The school alone is accountable", "Collective impact with partner agencies"]
  ],
  pitfalls: ["A team that works in isolation", "Not rallying the whole school around prevention", "Focusing only on scholars with the most absences", "Case management as the only strategy", "Jumping to solutions before understanding why", "A team that doesn’t reflect the scholars it serves"],
  q1: { q: "In your building, everyone says the Family Support Specialist “owns attendance.” What’s the biggest risk?",
    opts: ["None. One owner keeps it simple", "Attendance becomes one person’s caseload, prevention gets skipped, and the rest of the staff stop seeing it as their work", "The Family Support Specialist will make too many home visits"], right: 1,
    yes: "Yes. The Family Support Specialist is an essential member of the attendance team, not the whole team. One person can manage cases, but only a team can change the conditions every scholar experiences.",
    no: "The Family Support Specialist is an essential member of the attendance team, not the whole team. One owner turns attendance into a caseload. Prevention, data review and whole-school conditions need everyone." },
  seats: [
    ["Principal", "Leads the team and protects time for the work", true],
    ["Teachers", "Bring classroom patterns and scholar relationships", true],
    ["Family Support Specialist", "Family outreach, home visits, removing barriers, connecting families to supports", true],
    ["Secretary", "Accurate attendance data, daily patterns and the first call from families", true],
    ["KSSN Coordinator (if applicable)", "Community partners, basic needs and resources beyond school", false]
  ],
  roles: [["Facilitator / leader", "Runs the agenda and keeps decisions moving"], ["Data coordinator", "Brings the Synergy reports, ready before the meeting"], ["Note taker", "Captures action items: task, owner, due date"]],
  q2: { q: "Who should lead the attendance team?",
    opts: ["Whoever has the most free time", "The principal", "The secretary"], right: 1,
    yes: "Right. GRPS attendance teams are led by the principal, who can move schedules, staff and policy.",
    no: "GRPS attendance teams are led by the principal. Only a leader can change the schedules, staffing and policies that shape attendance." },
  meeting: [
    { n: 1, t: "Inclusive welcome", p: "Open with a quick question so everyone is seen and heard.", ex: "“In one word, how did attendance feel in your corner of the building this month?”" },
    { n: 2, t: "Follow-up from last meeting", p: "Last month’s action items: 2 of 3 done. The K–2 absence letters didn’t go out.",
      q: { q: "The letters didn’t happen. What does the team do?", opts: ["Drop it. It wasn’t a priority", "Recommit with a named owner and a new date, and ask what got in the way", "Decide letters don’t work"], right: 1,
        yes: "Yes. You can’t judge a strategy that never happened. Fix the implementation first.", no: "It never happened, so you can’t judge it. Name an owner, set a date and remove what got in the way.",
        task: ["Mail K–2 absence-count letters", "Secretary", "Friday"] } },
    { n: 3, t: "Data share out", p: "The big picture by tier and attendance band. Is it getting better or worse? What patterns stand out, and what might explain positive outliers?", data: true,
      q: { q: "Which pattern belongs on today’s agenda?", opts: ["The school-wide rate dropped a point", "Kindergarten’s at-risk group grew by 9 scholars this month, mostly Mondays", "A list of every scholar over 10%"], right: 1,
        yes: "Yes. A group, a grade and a day: that’s a pattern a team can investigate and act on.", no: "Look for a group and a time. Kindergarten Mondays is a pattern the team can investigate. The others are too broad or too individual.",
        task: ["Ask 5 kindergarten families what makes Mondays hard", "Family Support Specialist", "Next Wednesday"] } },
    { n: 4, t: "“At-risk” scholars", p: "Scholars on the cusp of the next tier. Discuss why, pick an intervention and assign a person.",
      q: { q: "Six scholars are at 8–9% and climbing. What’s the move?", opts: ["Wait until they cross 10%", "Assign each one a named adult to follow up by a set date", "Send all six the standard letter"], right: 1,
        yes: "Right. This is the cheapest moment to act. A named person and a date make it happen.", no: "Waiting costs the cheapest moment to act, and a form letter is an action, not an intervention. Name a person and a date for each.",
        task: ["Follow up with the 6 scholars at 8–9%", "Assigned teachers", "Two weeks"] } },
    { n: 5, t: "Tier 2 intervention strategy", p: "Common causes across scholars, and systemic fixes.",
      q: { q: "Eleven scholars from one apartment complex miss school on rainy days. The walk is half a mile along a busy road.", opts: ["Call each family", "Start a walking school bus with a community partner", "Remind families that rain isn’t an excuse"], right: 1,
        yes: "Yes. One shared barrier gets one shared fix. That’s a systemic intervention.", no: "Eleven scholars, one barrier. A walking school bus fixes it once for everyone.",
        task: ["Plan a walking school bus with a community partner", "Principal + partner", "Month’s end"] } },
    { n: 6, t: "Tier 1 prevention strategy", p: "Status and impact of Tier 1, using the year-long calendar.",
      q: { q: "It’s early December. What does the year-long calendar call for next?", opts: ["Nothing until spring", "Holiday attendance messaging, then positive, personalized outreach in January", "An end-of-year perfect attendance party"], right: 1,
        yes: "Right. Absences spike around breaks, and January is the moment to reconnect with every family.", no: "The calendar is about timing: holiday messaging now, then positive, personalized outreach in January.",
        task: ["Send holiday attendance messages; plan January outreach", "Tier 1 lead", "Before break"] } },
    { n: 7, t: "Tier 2 & 3 case management", p: "Review individual scholars as a team. Who follows up, and what barriers have families named?",
      q: { q: "Who should follow up with a Tier 3 scholar?", opts: ["Whoever is free", "The adult with the strongest existing relationship, with the Family Support Specialist supporting", "Always the secretary"], right: 1,
        yes: "Yes. Relationship first. The person a family trusts gets the most honest answer.", no: "Start with relationship. The adult the family already trusts gets the most honest answer, with support behind them.",
        task: ["Home visit for Tier 3 scholar 4417", "Family Support Specialist + 2nd-grade teacher", "This week"] } },
    { n: 8, t: "Review assignments and next steps", p: "Read back every action item: task, owner, due date. Set the next meeting." }
  ],
  bands: [["Satisfactory", 48, "b0"], ["At risk", 22, "b1"], ["Moderate", 20, "b2"], ["Severe", 10, "b3"]]
};
S5.resources[3].items.unshift(["Sample attendance team agenda", "GRPS template, blank", "https://docs.google.com/document/d/1Lj5PQn7NOtlNpvXPDNYD_FQ0jGoF0FGdbzVRx7MP4pA/edit"], ["Sample agenda, with examples", "What happens in each section", "https://docs.google.com/document/d/1bXShZIjbKRPD9imbt7m8TajcIiYXZbq1nvYjtDh5QJg/edit"], ["What does an attendance team do?", "Roles, tips and pitfalls", "https://drive.google.com/file/d/1WasEGxEXrcZ8PWXKa1_H-BD4r7ZgLGXD/view"]);
S5.resources[1].items.unshift(["Theory of Change: Effective Practice Pathway", "GRPS Pathway for Change", "https://drive.google.com/file/d/1cR-EMfROYaj3dMbG2iRI0NcKHtwwirF1/view"], ["Personal SEL Reflection", "CASEL tool, for adults", "https://docs.google.com/document/d/1lpgTVwlBQwgdJTVYdF1eOJjg9B_zsCUj/edit"]);

/* ---------- Team plan sample (a sample K–5 building; not a real school) ---------- */
S5.planSample = {
  cause: 3, cond: 0,
  causeWhy: "Most K–2 absences are excused single days, and families undercount them. That points to misconceptions, confirmed by what families said.",
  f: {
    school: ["Sample K–5 building, 410 scholars", "Names the building and its size, so readers can judge scale."],
    team: ["Principal (lead), a kindergarten and a 3rd-grade teacher, Family Support Specialist, secretary (data coordinator), KSSN Coordinator. Meets the second Tuesday of every month.", "Principal-led, core seats filled, a data coordinator named, and a standing meeting date."],
    pattern: ["Chronic absence is 30%, down from 32% last month. Kindergarten’s at-risk group grew by 9 scholars, mostly single-day, excused absences on Mondays and Fridays. Families who speak Spanish at home are overrepresented in that group.", "Names a group, a grade, a time and a trend, not just a school-wide rate."],
    voice: ["Our Family Support Specialist talked with 5 kindergarten families. Most keep children home for mild colds, and most guessed their child had missed about half the days they actually had. Two didn’t know kindergarten attendance affects reading.", "Real words from the people affected, gathered before the team chose a strategy."],
    t1: ["Monthly absence-count letters to every K–2 family, signed by the teacher, in English and Spanish. The nurse’s “when to stay home” guide goes in the same envelope and is shared at family events.", "Reaches every family, targets the confirmed cause, and builds the Health & Safety condition."],
    t2: ["Teachers make the 3-minute call to each K–2 family at 10–19%, showing the real count and what was missed. The nurse follows up on any health questions. We relationship-map these 23 scholars.", "Matched to the root cause, delivered by someone the family trusts, with a named group."],
    t3: ["Each scholar at 20%+ gets an Attendance Improvement Plan and a home visit with the Family Support Specialist, and a partner referral through the FACE team when basic needs come up.", "Uses the GRPS Tier 3 tools and looks for barriers the earlier tiers can’t fix."],
    owner: ["Letters: secretary, mailed by the 5th of each month. Calls: K–2 teachers. Tier 3 plans: Family Support Specialist. First review at our January 13 meeting.", "Every move has one owner and a date. Nothing is owned by “the team.”"],
    measure: ["Day 10: letters mailed and 90% of calls made. Day 30: the K–2 at-risk group shrinks and Monday absences drop. Monthly: K–2 chronic absence in Synergy, by language group.", "Checks that the plan happened first, then whether attendance moved, for the group it targets."],
    adultsel: ["Everyone who calls families opens with one thing the family is doing well before sharing the count. We’ll practice it together at the January staff meeting.", "A specific adult skill (social awareness), tied to the plan’s main move, with a time to practice."]
  }
};
