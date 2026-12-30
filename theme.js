'use strict';
/* theme.js – thanh điều hướng dưới và ngăn kéo menu cho điện thoại (màn ≤ 860px). Máy tính vẫn dùng thanh bên. */
(function () {
  const nav = document.getElementById('nav'); if (!nav) return;
  const PRI = [['dash', '🏠', 'Tổng quan'], ['cards', '🃏', 'Flashcards'], ['home', '🏠', 'Chủ đề'], ['ai', '🤖', 'Trợ lý AI']];
  const bar = document.createElement('nav'); bar.id = 'mbar'; bar.setAttribute('aria-label', 'Điều hướng nhanh');
  const scrim = document.createElement('div'); scrim.id = 'scrim';
  document.body.appendChild(scrim); document.body.appendChild(bar);
  const open = on => document.body.classList.toggle('navopen', on);
  function build() {
    const on = nav.querySelector('button.on'), cur = on ? on.dataset.v : '';
    bar.innerHTML = PRI.map(p => { const b = nav.querySelector(`[data-v="${p[0]}"]`), n = b && b.querySelector('.badge'); return `<button data-go="${p[0]}" class="${cur === p[0] ? 'on' : ''}" aria-label="${p[2]}"><span>${p[1]}</span>${p[2]}${n ? `<i class="mb-n">${n.textContent}</i>` : ''}</button>`; }).join('') +
      `<button data-menu="1" class="${document.body.classList.contains('navopen') ? 'on' : ''}" aria-label="Mở menu"><span>☰</span>Menu</button>`;
  }
  new MutationObserver(build).observe(nav, { childList: true });
  bar.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.menu) { open(!document.body.classList.contains('navopen')); build(); return; }
    open(false); const t = nav.querySelector(`[data-v="${b.dataset.go}"]`); if (t) t.click(); window.scrollTo(0, 0);
  });
  scrim.addEventListener('click', () => { open(false); build(); });
  nav.addEventListener('click', e => { if (e.target.closest('button')) { open(false); build(); } });
  window.addEventListener('keydown', e => { if (e.key === 'Escape') { open(false); build(); } });
  window.addEventListener('resize', () => { if (innerWidth > 860) open(false); });
  build();
})();
