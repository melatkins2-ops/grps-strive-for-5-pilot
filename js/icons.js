/* Strive for Less Than 5: small colored icons used beside lists (Dec 2026). Decorative only; text carries the meaning. */
(function () {
  'use strict';
  const P = {
    heart: '<path d="M12 20s-7.5-4.6-7.5-10A4.2 4.2 0 0 1 12 7.4 4.2 4.2 0 0 1 19.5 10c0 5.400-7.500 10-7.500 10z"/>',
    star: '<path d="m12 4 2.500 5.100 5.600.8-4 4 .9 5.600-5-2.700-5 2.700.9-5.600-4-4 5.600-.8z"/>',
    chat: '<path d="M4 5h16v11H11l-4.500 4v-4H4z"/><path d="M8 9h8M8 12h5"/>',
    chart: '<path d="M4 20h16M7 16v-4M12 16V6M17 16V9"/>',
    phone: '<path d="M6 4h3l1.500 4.500-2 1.500a11 11 0 0 0 5.500 5.500l1.500-2L20 15v3a2 2 0 0 1-2 2A14 14 0 0 1 4 6a2 2 0 0 1 2-2z"/>',
    people: '<circle cx="9" cy="8.500" r="3"/><path d="M3.500 19c0-3.300 2.400-5.500 5.500-5.500s5.500 2.200 5.500 5.500M15.500 5.800a3 3 0 0 1 0 5.400M17 14c2.200.6 3.500 2.500 3.500 5"/>',
    group: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3.500"/>',
    layers: '<path d="M4 18h16M7 12.500h10M10 7h4"/>',
    check: '<path d="M6 4h12v16H6z"/><path d="m9 12 2.200 2.200L15.500 10"/>',
    search: '<circle cx="10.500" cy="10.500" r="5.500"/><path d="m15 15 5 5"/>',
    link: '<path d="M10 14 14 10M8.500 11 6 13.500a3.200 3.200 0 0 0 4.500 4.500L13 15.500M11 8.500 13.500 6a3.200 3.200 0 0 1 4.500 4.500L15.500 13"/>',
    home: '<path d="m4 11.500 8-7 8 7M6.500 10v9.500h11V10M10.500 19.500V15h3v4.500"/>',
    book: '<path d="M12 7c-2-1.500-4.500-2-8-2v13c3.500 0 6 .5 8 2 2-1.500 4.500-2 8-2V5c-3.500 0-6 .5-8 2zM12 7v13"/>',
    mail: '<path d="M4 6h16v12H4z"/><path d="m4 7 8 6 8-6"/>',
    play: '<path d="M8 5.500v13l10.500-6.500z"/>',
    arrow: '<path d="M5 17V7h11l3 4v6z"/><circle cx="8.500" cy="17.500" r="1.800"/><circle cx="15.500" cy="17.500" r="1.800"/><path d="M5 11.500h14"/>',
    clock: '<circle cx="12" cy="12" r="8"/><path d="M12 7.500V12l3 2"/>',
    shield: '<path d="M12 4 5.500 6.500V12c0 4 2.700 6.600 6.500 8 3.800-1.400 6.500-4 6.500-8V6.500z"/>',
    family: '<circle cx="7" cy="7" r="2.600"/><circle cx="17" cy="7" r="2.600"/><circle cx="12" cy="13" r="2"/><path d="M2.500 19v-3.500A3.500 3.500 0 0 1 6 12h1.500M21.500 19v-3.500A3.500 3.500 0 0 0 18 12h-1.500M8.500 20c0-2 1.500-3.200 3.500-3.200s3.500 1.200 3.500 3.200"/>',
    cal: '<path d="M4 6h16v14H4zM4 10.500h16M8.500 3.500V8M15.500 3.500V8"/>'
  };
  window.ICON = (name, color) => `<i class="ic ic-${color}" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${P[name] || P.star}</svg></i>`;
  document.querySelectorAll('[data-ico]').forEach((e) => { e.innerHTML = ICON(e.dataset.ico, 'nav'); });
  /* resource types: icon and color */
  const TYPE = { Script: ['chat', 'teal'], Letter: ['mail', 'orange'], Handout: ['home', 'gold'], Template: ['check', 'green'], Checklist: ['check', 'green'], Form: ['check', 'green'], Report: ['chart', 'gold'], Guide: ['book', 'blue'], Toolkit: ['layers', 'blue'], Tool: ['link', 'blue'], Website: ['link', 'blue'], Slides: ['play', 'orange'], Video: ['play', 'orange'], Training: ['play', 'orange'], Lesson: ['book', 'green'], Intervention: ['link', 'berry'] };
  window.ICON.type = (t) => { const x = TYPE[t] || ['book', 'blue']; return `<span class="res-ic">${ICON(...x)}</span><span class="res-type tx-${x[1]}">${t}</span>`; };
  /* root causes and specific needs */
  window.ICON.root = { Barrier: 'orange', Aversion: 'berry', Disengagement: 'teal', Misconception: 'gold' };
  const NEED = { 'Transportation': 'arrow', 'Health / wellness': 'heart', 'Basic needs / housing': 'home', 'Family routines / caregiving': 'people', 'Tardiness / partial-day': 'clock', 'Anxiety / worry': 'heart', 'Academic / class avoidance': 'book', 'Safety / peer conflict': 'shield', 'School climate / discipline': 'home', 'Weak adult connection': 'people', 'Low motivation / boredom': 'star', 'Credit / course failure': 'chart', 'Work-school conflict': 'clock', 'Excused absences misunderstood': 'mail', 'Two days per month underestimated': 'cal', 'Illness guidance confusion': 'heart', 'Attendance importance misunderstood': 'chat' };
  window.ICON.need = (n, root) => ICON(NEED[n] || 'link', ICON.root[root] || 'berry');
  const BY = [['#team/1', 'people', 'orange'], ['#team/2', 'star', 'green'], ['#team/3', 'group', 'gold'], ['#team/4', 'layers', 'berry'], ['#messages', 'chat', 'teal'], ['#support', 'heart', 'berry'], ['#families', 'home', 'gold'], ['#cases', 'check', 'green'], ['#interventions', 'link', 'orange'], ['#ch/5', 'chart', 'gold'], ['#ch/', 'book', 'blue'], ['#tool/caring', 'heart', 'orange'], ['#tool/root-cause', 'search', 'gold']];
  window.ICON.forLink = (h) => { if (h === '#messages/improved') return ICON('star', 'green'); const m = BY.find((x) => h.startsWith(x[0])); return m ? ICON(m[1], m[2]) : ''; };
})();
