'use strict';
/* fcr.js (v101): trang Flashcards chỉ có 2 việc:
   1) Ôn tập: mọi từ đến hạn của mọi chủ đề, xáo ngẫu nhiên, KHÔNG lẫn từ mới.
   2) Học từ mới: vào chủ đề nào thì chỉ học từ của chủ đề đó (goal-en.js lo phần này). */
(function () {
  var D = document;
  function topics() { return S.topics.filter(function (t) { return t.words && t.words.length; }); }
  /* Số từ cần ôn của từng chủ đề, lấy đúng từ hàng đợi ôn để con số trên nút khớp với phiên học. */
  function dueMap() { var m = {}, q = cardQueue('all').due; q.forEach(function (c) { m[c.tp.id] = (m[c.tp.id] || 0) + 1; }); return { m: m, n: q.length }; }
  window.fcDue = function (tid) { return cardQueue(tid).due.length; };
  /* v101: đếm kiểu Anki. Mỗi từ luôn thuộc đúng MỘT nhóm: Mới · Đang học · Cần ôn · Đã nhớ (cộng lại = tổng số từ). */
  var LAB = { n: 'Mới', l: 'Đang học', d: 'Cần ôn', k: 'Đã nhớ' }, KS = ['n', 'l', 'd', 'k'];
  function cnt(ts) { var o = { n: 0, l: 0, d: 0, k: 0, t: 0, next: 0 }; ts.forEach(function (t) { t.words.forEach(function (w) { var s = wSt(w), due = ((w.srs || {}).r || {}).due; o[s]++; o.t++; if (s === 'k' && due && (!o.next || due < o.next)) o.next = due; }); }); return o; }
  function line(o) { return '<span class="fq">' + (o.n === o.t ? '<i class="n">Chưa học · ' + o.t + ' từ</i>' : KS.filter(function (k) { return o[k]; }).map(function (k) { return '<i class="' + k + '">' + LAB[k] + ' ' + o[k] + '</i>'; }).join('')) + '</span>'; }
  function bar(o) { return '<span class="fqb" aria-hidden="true">' + ['k', 'd', 'l'].map(function (k) { return o[k] ? '<i class="' + k + '" style="width:' + (100 * o[k] / o.t) + '%"></i>' : ''; }).join('') + '</span>'; }
  function inDays(t) { var a = new Date(), b = new Date(t), d = Math.round((new Date(b.getFullYear(), b.getMonth(), b.getDate()) - new Date(a.getFullYear(), a.getMonth(), a.getDate())) / 864e5); return d <= 0 ? 'hôm nay lúc ' + b.getHours() + ':' + String(b.getMinutes()).padStart(2, '0') : d === 1 ? 'ngày mai' : 'sau ' + d + ' ngày'; }
  window.fcCnt = function (t) { return cnt(t ? [t] : topics()); }; window.fcLine = line; window.fcIn = inDays;

  window.fcHome = function () {
    var due = dueMap(), A = cnt(topics()), g = window.goalEn ? goalEn() : null;
    var rows = topics().map(function (t) {
      var o = cnt([t]), d = due.m[t.id] || 0, id = esc(t.id);
      var b = (d ? '<button class="btn sm pri" data-fc="rev" data-tid="' + id + '">Ôn ' + d + ' từ</button>' : '') + (o.n ? '<button class="btn sm ' + (d ? '' : 'pri') + '" data-act="newW" data-tid="' + id + '">Học từ mới</button>' : '');
      return '<div class="fqr"><div class="fqt"><b>' + esc(t.name) + '</b>' + line(o) + bar(o) + '</div><div class="fqa">' + (b || '<span class="fc-ok">✓ Xong' + (o.next ? '<small>ôn tiếp ' + inDays(o.next) + '</small>' : '') + '</span>') + '</div></div>';
    }).join('');
    return '<h1>Flashcards</h1>' +
      (due.n ? '<button class="fc-main" data-fc="rev" data-tid="all">🔁 Ôn tập ' + due.n + ' từ<small>Mọi chủ đề trộn lẫn, không có từ mới</small></button>'
        : '<div class="fc-done"><b>✓ ' + (A.k ? 'Đã ôn hết' : 'Chưa có từ nào để ôn') + '</b><span>' + (A.next ? 'Lần ôn tiếp theo: ' + inDays(A.next) + '.' : 'Chọn một chủ đề bên dưới để học từ mới.') + '</span></div>') +
      '<div class="fq4">' + KS.map(function (k) { return '<div><b class="' + k + '">' + A[k] + '</b><span>' + LAB[k] + '</span></div>'; }).join('') + '</div>' +
      (g ? '<p class="fqd">Hôm nay: thuộc ' + g.n + '/' + g.tgt + ' từ mới</p>' : '') +
      '<h2 class="fc-h">Các chủ đề</h2><div class="fql">' + rows + '</div>' +
      '<p class="fqd" style="text-align:left"><b>Mới</b>: chưa gặp lần nào. <b>Đang học</b>: đã gặp nhưng chưa thuộc, hoặc vừa bấm Again. <b>Cần ôn</b>: đã thuộc, nay đến ngày ôn. <b>Đã nhớ</b>: đã thuộc, chưa đến ngày ôn.</p>';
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
    '.fc-h{margin:22px 0 10px}.fc-ok{font-size:13.5px;font-weight:600;color:#16a34a}.fc-ok small{display:block;font-weight:500;color:var(--muted)}',
    '.fq{display:flex;flex-wrap:wrap;gap:2px 12px;margin-top:6px;font-size:13.5px;font-weight:600}.fq i{font-style:normal}.fq i.n,.fq4 b.n{color:#1d5fcc}.fq i.l,.fq4 b.l{color:#a65f00}.fq i.d,.fq4 b.d{color:#c0322a}.fq i.k,.fq4 b.k{color:#14763a}',
    ':root[data-theme=dark] :is(.fq i,.fq4 b).n{color:#6ea8ff}:root[data-theme=dark] :is(.fq i,.fq4 b).l{color:#f0a02e}:root[data-theme=dark] :is(.fq i,.fq4 b).d{color:#ff7f74}:root[data-theme=dark] :is(.fq i,.fq4 b).k{color:#3ecf7a}',
    '.fqb{display:flex;height:6px;margin-top:8px;border-radius:3px;overflow:hidden;background:color-mix(in srgb,var(--muted) 25%,transparent)}.fqb i.k{background:#2fb765}.fqb i.d{background:#f26d61}.fqb i.l{background:#f0a02e}',
    '.fq4{display:grid;grid-template-columns:repeat(4,1fr);text-align:center;margin:18px 0 4px}.fq4 b{display:block;font-size:28px;line-height:1.2}.fq4 span,.fqd{font-size:13px;color:var(--muted)}.fqd{text-align:center;margin:6px 0 0}',
    '.fql{border:1px solid var(--line);border-radius:18px;background:var(--surface);overflow:hidden}.fqr{display:flex;align-items:center;gap:16px;padding:14px 16px}.fqr+.fqr{border-top:1px solid var(--line)}.fqt{flex:1;min-width:0}.fqa{flex:none;display:flex;gap:8px;justify-content:flex-end}.fqa .btn{justify-content:center;min-height:40px}',
    '@media(max-width:640px){.fqr{gap:12px;padding:13px}.fqa{flex-direction:column;width:112px}.fqa .btn{width:100%;padding-left:6px;padding-right:6px}}'
  ].join('\n');
  D.head.appendChild(css);
})();
