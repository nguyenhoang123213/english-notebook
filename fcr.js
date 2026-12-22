'use strict';
/* fcr.js (v95): trang Flashcards chỉ có 2 việc:
   1) Ôn tập: mọi từ đến hạn của mọi chủ đề, xáo ngẫu nhiên, KHÔNG lẫn từ mới.
   2) Học từ mới: vào chủ đề nào thì chỉ học từ của chủ đề đó (goal-en.js lo phần này). */
(function () {
  var D = document;
  function topics() { return S.topics.filter(function (t) { return t.words && t.words.length; }); }
  /* Số từ cần ôn của từng chủ đề, lấy đúng từ hàng đợi ôn để con số trên nút khớp với phiên học. */
  function dueMap() { var m = {}, q = cardQueue('all').due; q.forEach(function (c) { m[c.tp.id] = (m[c.tp.id] || 0) + 1; }); return { m: m, n: q.length }; }
  window.fcDue = function (tid) { return cardQueue(tid).due.length; };
  function cell(w) {
    var s = wSt(w); if (s !== 'k') return s;
    var r = (w.srs || {}).r, days = r && typeof r.due === 'number' ? (r.due - Date.now()) / 864e5 : 0;
    return days >= 21 ? 'k3' : days >= 5 ? 'k2' : 'k1';
  }
  var LAB = { n: 'chưa học', l: 'đang học', d: 'cần ôn', k1: 'đã nhớ', k2: 'đã nhớ (ôn lại sau 5+ ngày)', k3: 'nhớ chắc (ôn lại sau 3+ tuần)' };

  window.fcHome = function () {
    var due = dueMap(), learned = 0, mem = 0, cells = [], g = window.goalEn ? goalEn() : null;
    var cards = topics().map(function (t) {
      var lo = learnedOf(t), k = lo.k, n = t.words.length, left = n - k, d = due.m[t.id] || 0, id = esc(t.id); learned += k;
      t.words.forEach(function (w) { var c = cell(w); if (c[0] === 'k') mem++; cells.push('<i class="' + c + '" title="' + esc(w.w) + ' · ' + LAB[c] + '"></i>'); });
      return '<article class="fc-tp"><b class="fc-nm">' + esc(t.name) + '</b><span class="fc-wc">Đã học ' + k + '/' + n + ' từ' + (lo.mid ? ' · <em>' + lo.mid + ' từ chưa nhớ</em>' : '') + '</span>' +
        '<div class="fc-bar"><i class="k" style="width:' + (n ? Math.round(100 * k / n) : 0) + '%"></i></div>' +
        '<div class="fc-btns">' + (left ? '<button class="btn sm pri" data-act="newW" data-tid="' + id + '">' + (lo.mid ? 'Học tiếp' : 'Học từ mới') + '</button>' : '<span class="fc-ok">✓ Đã học hết</span>') +
        (d ? '<button class="btn sm" data-fc="rev" data-tid="' + id + '">Ôn ' + d + ' từ</button>' : '') + '</div></article>';
    }).join('');
    return '<h1>Flashcards</h1>' +
      (due.n ? '<button class="fc-main" data-fc="rev" data-tid="all">🔁 Ôn tập ' + due.n + ' từ<small>Từ đến hạn và từ chưa nhớ, trộn mọi chủ đề</small></button>'
        : '<div class="fc-done"><b>✓ ' + (learned ? 'Không còn từ nào cần ôn lúc này' : 'Chưa có từ nào để ôn') + '</b><span>Chọn một chủ đề bên dưới để học từ mới.</span></div>') +
      '<div class="fc-big"><div><b>' + learned + '</b><span>Đã học</span></div><div><b class="g">' + mem + '</b><span>Đã nhớ</span></div><div><b>' + (g ? g.n + '/' + g.tgt : 0) + '</b><span>Từ mới hôm nay</span></div></div>' +
      '<h2 class="fc-h">Học từ mới theo chủ đề</h2><div class="fc-tps">' + cards + '</div>' +
      '<details class="fc-more"><summary>Xem trạng thái từng từ</summary><div class="fc-grid" aria-label="Mỗi ô là một từ">' + cells.join('') + '</div>' +
      '<div class="fc-leg"><span><i class="n"></i>Chưa học</span><span><i class="l"></i>Đang học</span><span><i class="d"></i>Cần ôn</span><span><i class="k1"></i><i class="k2"></i><i class="k3"></i>Đã nhớ (đậm = nhớ lâu)</span></div></details>';
  };

  window.fcRev = function (tid) {
    var q = cardQueue(tid), queue = q.due.slice();
    if (!queue.length) { toast('Không còn từ nào cần ôn lúc này.'); return; }
    ui.tid = tid;
    ui.cs = { queue: queue, i: 0, flipped: false, res: null, val: '', n: 0, again: 0, fresh: 0, done: false, empty: false, q: q, rev: 1 };
    ui.view = 'cards'; render(); window.scrollTo(0, 0);
  };
  D.addEventListener('click', function (e) { var t = e.target.closest && e.target.closest('[data-fc="rev"]'); if (t) fcRev(t.dataset.tid); });

  var css = D.createElement('style');
  css.textContent = [
    '.fc-main{all:unset;box-sizing:border-box;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:2px;width:100%;padding:16px;border-radius:16px;font-weight:700;font-size:18px;color:#fff;background:linear-gradient(135deg,var(--pri),var(--pri2));box-shadow:var(--shadow);text-align:center}.fc-main small{font-weight:500;font-size:13px;opacity:.9}.fc-main:hover{filter:brightness(1.06)}.fc-main:focus-visible{outline:3px solid var(--text);outline-offset:2px}',
    '.fc-done{padding:14px 18px;border-radius:16px;background:color-mix(in srgb,#16a34a 14%,var(--surface))}.fc-done b{display:block;font-size:16px}.fc-done span{font-size:13.5px;color:var(--muted)}',
    '.fc-big{display:grid;grid-template-columns:repeat(3,1fr);text-align:center;margin:18px 0}.fc-big b{display:block;font-size:26px;line-height:1.2;color:var(--text)}.fc-big b.g{color:#16a34a}.fc-big span{font-size:13px;color:var(--muted)}',
    '.fc-h{margin:6px 0 10px}.fc-tps{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:12px}',
    '.fc-tp{display:flex;flex-direction:column;gap:6px;padding:14px;border-radius:16px;border:1px solid var(--line);background:var(--surface)}.fc-nm{font-size:15px;line-height:1.35}.fc-wc{font-size:13px;color:var(--muted);margin-top:auto}.fc-wc em{font-style:normal;font-weight:600;color:#d97706}',
    '.fc-bar{height:6px;border-radius:3px;background:var(--surface2);overflow:hidden}.fc-bar i{display:block;height:100%;border-radius:3px;background:#16a34a}',
    '.fc-btns{display:flex;gap:6px;align-items:center;margin-top:4px}.fc-btns .btn{flex:1}.fc-ok{flex:1;font-size:13.5px;font-weight:600;color:#16a34a}',
    '.fc-more{margin:18px 0}.fc-more summary{cursor:pointer;font-size:14px;color:var(--muted);padding:8px 0}',
    '.fc-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(13px,1fr));gap:2px}.fc-grid i{aspect-ratio:1;border-radius:2px;background:var(--surface2);border:1px solid var(--line)}',
    '.fc-grid i.l,.fc-leg i.l{background:#f59e0b;border-color:#f59e0b}.fc-grid i.d,.fc-leg i.d{background:#ef4444;border-color:#ef4444}.fc-grid i.k1,.fc-leg i.k1{background:#86efac;border-color:#86efac}.fc-grid i.k2,.fc-leg i.k2{background:#22c55e;border-color:#22c55e}.fc-grid i.k3,.fc-leg i.k3{background:#15803d;border-color:#15803d}',
    '.fc-leg{display:flex;flex-wrap:wrap;gap:4px 16px;justify-content:center;margin-top:10px;font-size:12.5px;color:var(--muted)}.fc-leg span{display:inline-flex;align-items:center;gap:3px}.fc-leg i{display:inline-block;width:11px;height:11px;border-radius:2px;background:var(--surface2);border:1px solid var(--line)}'
  ].join('\n');
  D.head.appendChild(css);
})();
