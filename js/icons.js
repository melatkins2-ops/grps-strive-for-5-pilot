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
    cal: '<path d="M4 6h16v14H4zM4 10.500h16M8.500 3.500V8M15.500 3.500V8"/>'
  };
  window.ICON = (name, color) => `<i class="ic ic-${color}" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${P[name] || P.star}</svg></i>`;
  const BY = [['#team/1', 'people', 'orange'], ['#team/2', 'star', 'green'], ['#team/3', 'group', 'gold'], ['#team/4', 'layers', 'berry'], ['#messages', 'chat', 'teal'], ['#support', 'heart', 'berry'], ['#families', 'home', 'gold'], ['#cases', 'check', 'green'], ['#interventions', 'link', 'orange'], ['#ch/5', 'chart', 'gold'], ['#ch/', 'book', 'blue'], ['#tool/caring', 'heart', 'orange'], ['#tool/root-cause', 'search', 'gold']];
  window.ICON.forLink = (h) => { if (h === '#messages/improved') return ICON('star', 'green'); const m = BY.find((x) => h.startsWith(x[0])); return m ? ICON(m[1], m[2]) : ''; };
})();
