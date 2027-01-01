'use strict';
/* swipe.js (v139): vuốt ngang (điện thoại) hoặc giữ chuột kéo (máy tính) để đổi thẻ flashcard. Dùng chung web Anh và web Trung.
   - Kéo sang trái: thẻ kế tiếp. Kéo sang phải: lùi về thẻ vừa xem. Phím ← → cũng được.
   - Vuốt KHÔNG chấm điểm: thẻ chưa chấm được đưa xuống cuối lượt học và sẽ gặp lại. Lịch ôn chỉ đổi khi bấm nút chấm.
   - Thẻ cũ mở ở chế độ xem lại (không chấm lần hai), nên không làm sai lịch ôn.
   Nạp SAU App.js/zh.js, fcr.js, trail.js và TRƯỚC autosay.js. */
(function () {
  if (typeof render !== 'function' || typeof VIEWS === 'undefined' || !VIEWS.cards) return;
  const D = document, ZH = D.documentElement.dataset.app === 'zh', app = D.getElementById('app'), M = new WeakMap();
  const H = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const sess = () => ui.view !== 'cards' ? null : ZH ? (ui.cs && ui.cs.started ? ui.cs : null) : ui.cs || ui.pr || null;
  const mem = s => { let m = M.get(s); if (!m) M.set(s, m = { old: [], at: -1, live: null, n: 0 }); return m; };
  /* thẻ đang học: { k: khóa, w: từ, f: đã lật } */
  function live() {
    const s = sess(); if (!s) return null;
    if (ZH) { const id = s.prac ? s.pool[0] : s.cur, f = id && findW(id); return f ? { k: id, w: f.w, f: !!s.flip } : null; }
    if (s === ui.pr) { const p = s.pool[0]; return p ? { k: p.w, w: p.w, f: !!s.flip } : null; }
    const c = !s.done && !s.wait && !s.empty && s.queue[s.i]; return c && c.w ? { k: c.w, w: c.w, f: !!(s.flipped || s.res) } : null;
  }
  const peek = () => { const s = sess(), m = s && M.get(s); return m && m.at >= 0 && m.old[m.at] ? m.old[m.at] : null; };
  function track() {
    const s = sess(); if (!s) return; const m = mem(s), x = live();
    if (m.live && (!x || x.k !== m.live.k)) { m.old.push(m.live); if (m.old.length > 200) m.old.shift(); m.at = -1; }
    m.live = x;
  }

  /* ---------- sang thẻ kế tiếp mà không chấm ---------- */
  function skip() {
    const s = sess(), x = live(); if (!x) return false;
    if (ZH) {
      if (s.prac) { if (s.pool.length < 2) return false; s.pool.push(s.pool.shift()); s.flip = false; return true; }
      const ids = [...new Set(s.pool.concat(lrnCards().map(y => y.id)))].filter(id => id !== x.k && findW(id)); if (!ids.length) return false;
      const k = s.skp = s.skp || {}; k[x.k] = ++mem(s).n; const nx = ids.sort((a, b) => (k[a] || 0) - (k[b] || 0))[0], had = s.pool.includes(x.k), rest = s.pool.filter(id => id !== x.k && id !== nx);
      s.pool = (s.pool.includes(nx) ? [nx] : []).concat(rest, had ? [x.k] : []); s.cur = nx; s.force = null; s.flip = false; s.pv = null; return true;
    }
    if (s === ui.pr) { if (s.pool.length < 2) return false; s.pool.push(s.pool.shift()); s.flip = false; return true; }
    if (s.queue.length - s.i < 2 && !(s.lrn || []).length) return false;
    s.queue.push(s.queue.splice(s.i, 1)[0]); if (s.queue.length - s.i < 2) pull(s, true); s.flipped = false; s.res = null; s.val = ''; s.pv = null; return true;
  }
  const can = d => { const s = sess(), x = live(); if (!s || !x) return false; const m = mem(s); if (d < 0) return m.at > 0 || (m.at < 0 && m.old.length > 0); return m.at >= 0 || (ZH ? s.prac ? s.pool.length > 1 : s.pool.concat(lrnCards().map(y => y.id)).some(id => id !== x.k) : s === ui.pr ? s.pool.length > 1 : s.queue.length - s.i > 1 || (s.lrn || []).length > 0); };
  function move(d) {
    const s = sess(); if (!s || !can(d)) return false; const m = mem(s);
    if (d < 0) { m.at = m.at < 0 ? m.old.length - 1 : m.at - 1; m.pf = m.old[m.at].f; }
    else if (m.at >= 0) { m.at = m.at + 1 < m.old.length ? m.at + 1 : -1; if (m.at >= 0) m.pf = m.old[m.at].f; }
    else if (!skip()) return false;
    render(); return true;
  }

  /* ---------- thẻ cũ: chỉ xem ---------- */
  function old(o) {
    const s = sess(), m = mem(s), w = o.w, f = m.pf, left = m.old.length - m.at;
    const top = `<div class="row small muted"><span>👀 Xem lại thẻ cũ, lùi <b>${left}</b> thẻ</span><span class="sp"></span><button type="button" class="btn sm" data-sw="now">Về thẻ đang học</button></div>`, bt = f ? '' : `<button type="button" class="btn pri big" data-sw="flip">${ZH ? 'Lật thẻ' : 'Hiện đáp án'}</button>`;
    if (ZH) return top + `<div class="card fc">${hzPair(w.h)}${S.settings.py || f ? `<div class="pinyin">${H(w.p)}</div>` : ''}<button class="ico" data-say="${H(w.h)}" title="Nghe">🔊</button>${f ? `<div class="mean">${H(w.m)}</div><div class="small muted">${H(w.pos)}</div>${w.ex ? `<div class="exbox"><div class="row"><span class="kai" style="font-size:22px">${H(w.ex.h)}</span><button class="ico" data-say="${H(w.ex.h)}">🔊</button></div><div class="py small">${H(w.ex.p)}</div><div class="small muted">${H(w.ex.vi)}</div></div>` : ''}` : ''}</div>${bt ? `<div class="zbar2">${bt}</div>` : ''}`;
    return `<div class="prog">${top}</div><div class="panel flash"><div class="word">${H(w.w)}</div>${w.ipa ? `<div class="ipa" style="font-size:20px">/${H(w.ipa)}/</div>` : ''}<div class="muted">${H(w.pos)}</div><div style="margin-top:10px">${spk(w.w)}</div>${f ? `<div class="ans"><div class="vi-big">${H(w.vi)}</div>${w.ex ? `<div class="ex">${H(w.ex)} ${spk(w.ex)}<br><span class="muted">${H(w.exVi)}</span></div>` : ''}</div>` : `<div style="margin-top:18px">${bt}</div>`}</div>`;
  }
  const v0 = VIEWS.cards; VIEWS.cards = function () {
    let h = v0.apply(this, arguments); track(); if (!live()) return h; const o = peek(); if (o) h = old(o);
    return h + `<div class="sw-b"><button type="button" class="btn sm" data-sw="-1" ${can(-1) ? '' : 'disabled'}>‹ Thẻ trước</button><small>Vuốt hoặc kéo ngang để đổi thẻ.${o ? '' : ' Muốn lưu mức nhớ thì bấm nút chấm.'}</small><button type="button" class="btn sm" data-sw="1" ${can(1) ? '' : 'disabled'}>Thẻ sau ›</button></div>`;
  };

  /* ---------- kéo, vuốt ---------- */
  const card = () => app.querySelector('.flash,.fc'), still = () => matchMedia('(prefers-reduced-motion:reduce)').matches;
  let g = null, busy = false, hush = 0;
  const put = (e, x, t) => { e.style.transition = t ? `transform ${t}ms ease-out,opacity ${t}ms ease-out` : 'none'; e.style.transform = x ? `translateX(${x}px) rotate(${x / 40}deg)` : ''; e.style.opacity = x ? Math.max(.25, 1 - Math.abs(x) / 700) : ''; };
  function slide(d) {
    const e = card(); if (!e || busy) return; if (!can(d)) { put(e, 0, 180); return; } if (still()) { put(e, 0, 0); move(d); return; }
    busy = true; put(e, -d * Math.min(innerWidth, 520), 150);
    setTimeout(() => { busy = false; if (ui.view !== 'cards') return; move(d); const n = card(); if (!n) return; app.querySelectorAll(':scope>*,:scope>*>*').forEach(y => { y.style.animation = 'none'; }); n.style.animation = 'none'; put(n, d * 90, 0); void n.offsetWidth; put(n, 0, 170); }, 150);
  }
  D.addEventListener('pointerdown', e => {
    g = null; if (busy || !e.isPrimary || e.button || !sess() || !live() || !app.contains(e.target) || e.target.closest('input,textarea,select,.zvnav,.seg')) return;
    /* chuột: chỉ kéo trên thẻ. Ngón tay: vuốt ở đâu trong phần học cũng được, chừa mép trái và phải cho cử chỉ của máy */
    if (e.pointerType === 'mouse' ? !e.target.closest('.flash,.fc') : e.clientX < 18 || e.clientX > innerWidth - 18) return;
    g = { id: e.pointerId, x: e.clientX, y: e.clientY, t: Date.now(), on: false };
  });
  addEventListener('pointermove', e => {
    if (!g || e.pointerId !== g.id) return; const x = e.clientX - g.x, y = e.clientY - g.y;
    if (!g.on) { if (Math.abs(y) > 12 && Math.abs(y) > Math.abs(x)) { g = null; return; } if (Math.abs(x) < 10 || Math.abs(x) < Math.abs(y) * 1.3) return; g.on = true; D.body.classList.add('sw-on'); }
    const s = getSelection(); if (s && s.rangeCount) s.removeAllRanges(); const c = card(); if (c) put(c, can(x < 0 ? 1 : -1) ? x : x / 4, 0);
  });
  const end = (e, ok) => {
    if (!g || e.pointerId !== g.id) return; const q = g; g = null; if (!q.on) return; D.body.classList.remove('sw-on'); hush = Date.now();
    const x = e.clientX - q.x, c = card(), far = Math.abs(x) > 70 || Math.abs(x) > 30 && Date.now() - q.t < 260; if (ok && far) slide(x < 0 ? 1 : -1); else if (c) put(c, 0, 180);
  };
  addEventListener('pointerup', e => end(e, true)); addEventListener('pointercancel', e => end(e, false));
  D.addEventListener('dragstart', e => { if (sess() && e.target.closest && e.target.closest('.flash,.fc')) e.preventDefault(); });
  /* kéo xong trình duyệt vẫn gửi một cú bấm: bỏ đi để không lật hay chấm nhầm */
  addEventListener('click', e => { if (hush && Date.now() - hush < 350 && e.detail) { hush = 0; e.preventDefault(); e.stopImmediatePropagation(); } }, true);
  D.addEventListener('click', e => {
    const b = e.target.closest && e.target.closest('[data-sw]'), s = sess(); if (!b || !s) return; const a = b.dataset.sw, m = mem(s);
    if (a === 'flip') { m.pf = true; render(); } else if (a === 'now') { m.at = -1; render(); } else slide(+a);
  });
  addEventListener('keydown', e => {
    if (e.ctrlKey || e.metaKey || e.altKey || !sess() || !live() || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || D.querySelector('#vxo,#gko,#zom,.tgx')) return;
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); e.stopImmediatePropagation(); slide(e.key === 'ArrowRight' ? 1 : -1); return; }
    /* đang xem thẻ cũ thì phím chấm không được tính cho thẻ đang học */
    if (peek() && /^[ 1-4]$/.test(e.key)) { e.preventDefault(); e.stopImmediatePropagation(); if (e.key === ' ') { mem(sess()).pf = true; render(); } }
  }, true);

  window.SWP = { move, slide, peek: () => { const o = live() && peek(), m = o && mem(sess()); return o ? ['cũ' + m.at + '|' + m.old.length, ZH ? o.w.h : o.w.w] : null; } };
  const css = D.createElement('style'); css.textContent = `#app :is(.flash,.fc){touch-action:pan-y;cursor:grab}body.sw-on,body.sw-on *{cursor:grabbing!important;user-select:none!important;-webkit-user-select:none!important}
#app:has(.sw-b){touch-action:pan-y}#app:has(.sw-b) main,main:has(.sw-b){overflow-x:clip}
.sw-b{display:flex;align-items:center;justify-content:center;gap:12px;margin:16px 0 8px}.sw-b small{flex:0 1 330px;text-align:center;color:var(--muted);font-size:14px;line-height:1.4}.sw-b .btn{flex:none;min-height:44px}.sw-b .btn:disabled{opacity:.4}`; D.head.appendChild(css);
})();
