'use strict';

(() => {
  const header = document.querySelector('.site-navigation');
  if (!header) return;
  const rows = [...header.querySelectorAll('nav')];
  let lastWidth = 0;

  function showLink(row, link) {
    if (!link || row.scrollWidth <= row.clientWidth) return;
    const bounds = row.getBoundingClientRect(), target = link.getBoundingClientRect();
    const home = row.classList.contains('site-tool-nav') ? row.querySelector('a') : null;
    const inset = home && home !== link ? home.getBoundingClientRect().width + 10 : 0;
    if (target.left < bounds.left + inset || target.right > bounds.right) {
      row.scrollLeft += target.left - bounds.left - inset;
    }
  }
  function updateLayout() {
    document.documentElement.style.setProperty('--site-navigation-height', `${Math.ceil(header.getBoundingClientRect().height)}px`);
    if (header.clientWidth === lastWidth) return;
    lastWidth = header.clientWidth;
    for (const row of rows) showLink(row, row.querySelector('[aria-current="page"]'));
  }
  for (const row of rows) row.addEventListener('focusin', event => showLink(row, event.target.closest('a')));
  updateLayout();
  new ResizeObserver(updateLayout).observe(header);
})();
