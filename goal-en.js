'use strict';
/* goal-en.js (v70): nhiệm vụ học từ mới mỗi ngày cho tiếng Anh (mặc định 20 từ).
   - Nút "Học từ mới" ở mỗi thẻ chủ đề: học từ mới của chủ đề đó trước, hết thì lấy tiếp từ chủ đề khác cho đủ 20.
   - Còn ít hơn 20 từ chưa học thì học hết số đó là hoàn thành.
   - Ô nhiệm vụ nhỏ ở Dashboard, Chủ đề, Thẻ; xong thì hiện dấu ✓ và thông báo.
   Nạp SAU App.js, ielts.js và grammar-plus.js. */
(function () {
  if (typeof S === 'undefined' || typeof VIEWS === 'undefined' || typeof ACT === 'undefined') return;
  if (!S.settings.ng20) { S.settings.ng20 = 1; if (!(S.settings.newPerDay >= 20)) S.settings.newPerDay = 20; }
  const GOAL = () => S.settings.newPerDay || 20;
  const isFresh = notYet;
  const newWords = tid => (tid && tid !== 'all' ? S.topics.filter(t => t.id === tid) : S.topics).flatMap(t => t.words.filter(isFresh).map(w => ({ t, w })));
  /* v102: đếm từ mới từ chính các thẻ (s.nd = ngày thuộc từ mới): ôn lại từ học dở hôm trước không tính, hai máy đồng bộ không đếm trùng. */
  const nwToday = () => { const d = today(); let n = 0; S.topics.forEach(t => t.words.forEach(w => { if (((w.srs || {}).r || {}).nd === d) n++; })); return n; };
  const st = () => { const n = nwToday(), g = GOAL(), left = newWords().length, tgt = Math.min(g, n + left); return { n, g, tgt, left, done: n >= g || left === 0 }; };
  const H = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  window.msnBoxEn = function (tid) {
    const m = st(), pct = m.tgt ? Math.min(100, Math.round(100 * m.n / m.tgt)) : 100;
    return `<div class="msn ${m.done ? 'ok' : ''}"><span class="msn-i">${m.done ? '✓' : '🎯'}</span><div class="msn-t"><b>${m.done ? 'Đã hoàn thành nhiệm vụ hôm nay' : 'Nhiệm vụ hôm nay: học ' + m.tgt + ' từ mới'}</b><small>${m.n}/${m.tgt} từ mới${m.tgt < m.g ? ' · chỉ còn ' + m.tgt + ' từ chưa học nên học hết là xong' : ''}</small><div class="msn-bar"><i style="width:${pct}%"></i></div></div>${m.done ? '' : `<button class="btn pri" data-act="newW" data-tid="">Chọn chủ đề</button>`}</div>`;
  };
  /* Số từ đã học / tổng số từ của một chủ đề (hiện ở góc thẻ chủ đề). */
  window.learnedOf = t => { const n = (t.words || []).length; return { n, k: n - (t.words || []).filter(isFresh).length, mid: (t.words || []).filter(w => midW((w.srs || {}).r)).length }; };

  window.goalEn = st;
  /* Học từ mới: chỉ lấy từ của chủ đề được bấm. Không có chủ đề cụ thể thì mở trang Flashcards để chọn. */
  function start(tid, ws) { /* v124: có ws thì chỉ lấy từ trong danh sách đó (một bài của con đường) */
    const t = S.topics.find(x => x.id === tid);
    if (!t) { ui.view = 'cards'; ui.cs = null; render(); const h = document.querySelector('.fc-h'); if (h) h.scrollIntoView({ block: 'start' }); return; }
    /* từ đang học dở (chưa nhớ) luôn ra trước, còn chỗ mới lấy từ mới */
    const nw = newWords(tid).filter(x => !ws || ws.includes(x.w)), mid = x => midW((x.w.srs || {}).r), pick = nw.filter(mid).concat(nw.filter(x => !mid(x))).slice(0, GOAL()); if (!pick.length) { toast('Chủ đề này đã học hết từ mới rồi.'); return; }
    const queue = pick.map(x => cardsOf(x.t).find(c => c.w === x.w)).filter(Boolean);
    ui.tid = tid;
    ui.cs = { queue, i: 0, flipped: false, res: null, val: '', n: 0, again: 0, fresh: queue.length, done: !queue.length, empty: !queue.length, q: { due: [], fresh: queue, totalNew: queue.length }, msn: 1 };
    ui.view = 'cards'; render(); window.scrollTo(0, 0);
  }
  ACT.newW = el => start(el.dataset.tid);
  window.enNew = start;

  /* Đếm từ mới: chỉ tính khi từ đã qua hết các bước học (nhớ rồi), không tính ở lần chấm đầu. */
  const adv = window.advance;
  if (typeof adv === 'function') window.advance = function (c, g, kind) {
    const k = c && c.queue && c.queue[c.i], f = kind !== 'sent' && k && isFresh(k.w) && typeof SRS !== 'undefined' && SRS.ok;
    if (f && !(k.s.b > 0) && !k.s.f) k.s.d0 = today();
    adv.apply(this, arguments);
    if (f && !isFresh(k.w) && (c.msn || k.s.d0 === today())) { const r = dayRec(); k.s.nd = today(); save(); if (!r.msnW && st().done) { r.msnW = 1; save(); toast('✅ Hoàn thành nhiệm vụ: đã học ' + nwToday() + ' từ mới hôm nay!'); render(); } }
  };

  /* Chèn ô nhiệm vụ vào các trang. */
  const after = (h, mark, box) => { const i = h.indexOf(mark); return i < 0 ? box + h : h.slice(0, i + mark.length) + box + h.slice(i + mark.length); };
  const wrap = (v, fn) => { const b = VIEWS[v]; if (b) VIEWS[v] = function () { return fn(b.apply(this, arguments)); }; };
  wrap('home', h => { const i = h.indexOf('<div class="grid g4"'); return i < 0 ? msnBoxEn() + h : h.slice(0, i) + msnBoxEn() + h.slice(i); });
  wrap('dash', h => after(h, '</p>', msnBoxEn()));

  const css = document.createElement('style');
  css.textContent = [
    '.msn{display:flex;align-items:center;gap:12px;margin:0 0 16px;padding:12px 16px;border-radius:16px;border:1px solid var(--line);background:color-mix(in srgb,var(--sky,#4a8cff) 8%,var(--surface,transparent))}',
    '.msn.ok{background:color-mix(in srgb,#16a34a 12%,var(--surface,transparent));border-color:color-mix(in srgb,#16a34a 45%,var(--line))}',
    '.msn-i{flex:none;width:38px;height:38px;border-radius:50%;display:grid;place-items:center;font-size:18px;font-weight:800;background:var(--bg);border:1px solid var(--line)}.msn.ok .msn-i{background:#16a34a;color:#fff;border-color:#16a34a}',
    '.msn-t{flex:1;min-width:0}.msn-t b{display:block;font-size:15px}.msn-t small{display:block;font-size:12.5px;color:var(--muted)}',
    '.msn-bar{height:6px;border-radius:3px;background:var(--line);margin-top:6px;overflow:hidden}.msn-bar i{display:block;height:100%;background:var(--sky,#4a8cff);border-radius:3px}.msn.ok .msn-bar i{background:#16a34a}',
    '.lc-cnt{font-size:12px;font-weight:700;padding:2px 9px;border-radius:999px;background:color-mix(in srgb,var(--sky,#4a8cff) 15%,transparent);color:var(--sky,#4a8cff);white-space:nowrap}',
    '@media(max-width:520px){.msn{flex-wrap:wrap}.msn .btn{width:100%}}'
  ].join('\n');
  document.head.appendChild(css);
})();
