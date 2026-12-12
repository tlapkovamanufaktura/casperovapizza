(() => {
  'use strict';
  const nav = document.getElementById('nav');
  const toggle = document.querySelector('.nav-toggle');
  const mobile = window.matchMedia('(max-width: 760px)');
  function syncNav() {
    toggle.hidden = !mobile.matches;
    nav.dataset.collapsed = String(mobile.matches);
    toggle.setAttribute('aria-expanded', 'false');
  }
  syncNav();
  mobile.addEventListener('change', syncNav);
  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!open));
    nav.dataset.collapsed = String(open);
  });
  nav.addEventListener('click', e => {
    if (mobile.matches && e.target.closest('a')) syncNav();
  });
  const dialog = document.getElementById('lightbox');
  if (!dialog || typeof dialog.showModal !== 'function') return;
  const items = [...document.querySelectorAll('.gallery-item')];
  const photo = document.getElementById('large-photo');
  const caption = document.getElementById('photo-caption');
  const counter = document.getElementById('lightbox-count');
  let index = 0;
  let trigger = null;
  function show(next) {
    index = (next + items.length) % items.length;
    const item = items[index];
    const alt = item.querySelector('img').alt;
    photo.src = item.href;
    photo.alt = alt;
    caption.textContent = alt;
    counter.textContent = `${index + 1} / ${items.length}`;
  }
  items.forEach((item, i) => item.addEventListener('click', e => {
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    trigger = item;
    show(i);
    dialog.showModal();
    document.getElementById('close-lightbox').focus();
  }));
  document.getElementById('close-lightbox').addEventListener('click', () => dialog.close());
  document.getElementById('prev-photo').addEventListener('click', () => show(index - 1));
  document.getElementById('next-photo').addEventListener('click', () => show(index + 1));
  dialog.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') { e.preventDefault(); show(index - 1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); show(index + 1); }
  });
  dialog.addEventListener('click', e => { if (e.target === dialog) { const r = dialog.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialog.close(); } });
  dialog.addEventListener('close', () => { if (trigger) trigger.focus(); });
  let x = null;
  photo.addEventListener('touchstart', e => { x = e.changedTouches[0].clientX; }, {passive: true});
  photo.addEventListener('touchend', e => { if (x === null) return; const dx = e.changedTouches[0].clientX - x; if (Math.abs(dx) > 50) show(index + (dx < 0 ? 1 : -1)); x = null; }, {passive: true});
})();
