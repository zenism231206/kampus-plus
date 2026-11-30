(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const bar = $('#reading-progress');
  addEventListener('scroll', () => {
    const d = document.documentElement, h = d.scrollHeight - d.clientHeight;
    if (bar) bar.style.transform = 'scaleX(' + (h > 0 ? d.scrollTop / h : 0) + ')';
  }, { passive: true });

  const mb = $('#menu-toggle'), mp = $('#mobile-menu');
  if (mb && mp) mb.addEventListener('click', () => {
    const hidden = mp.classList.toggle('hidden');
    mb.setAttribute('aria-expanded', String(!hidden));
  });

  const sc = $('#buzz-scroller');
  [['#buzz-prev', -320], ['#buzz-next', 320]].forEach(([s, x]) => {
    const b = $(s); if (b && sc) b.addEventListener('click', () => sc.scrollBy({ left: x, behavior: 'smooth' }));
  });

  const ON = 'bg-on-surface text-surface', OFF = 'text-on-surface-variant hover:text-on-surface';
  $$('.learn-tab-btn').forEach(t => t.addEventListener('click', () => {
    $$('.learn-tab-btn').forEach(x => { x.classList.remove(...ON.split(' ')); x.classList.add(...OFF.split(' ')); });
    t.classList.add(...ON.split(' ')); t.classList.remove(...OFF.split(' '));
    $$('#learn-grid article').forEach(a => {
      a.style.display = (t.dataset.cat === 'all' || (a.dataset.cats || '').split(' ').includes(t.dataset.cat)) ? '' : 'none';
    });
  }));

  $$('[data-copy]').forEach(b => b.addEventListener('click', () => {
    navigator.clipboard && navigator.clipboard.writeText(location.href).then(() => { b.textContent = 'Tautan disalin ✓'; });
  }));
})();
