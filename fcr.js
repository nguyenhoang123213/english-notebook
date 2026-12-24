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
      var b = (d ? '<button class="btn sm pri" data-fc="rev" data-tid="' + id + '">Ôn ' + d + ' từ</button>' : '') + (o.n ? '<button class="btn sm ' + (d ? '' : 'pri') + '" data-act="newW" data-tid="' + id + '">Học từ mới</button>' : '') + (!d && o.n < o.t ? '<button class="btn sm" data-fc="prac" data-tid="' + id + '" title="Không đổi lịch ôn">Ôn lại ' + (o.t - o.n) + ' từ</button>' : '');
      return '<div class="fqr"><div class="fqt"><b>' + esc(t.name) + '</b>' + line(o) + bar(o) + (!d && o.k && o.next ? '<small class="fqn">✓ Đã ôn hết · ôn tiếp ' + inDays(o.next) + '</small>' : '') + '</div><div class="fqa">' + b + '</div></div>';
    }).join('');
    return '<h1>Flashcards</h1>' +
      (due.n ? '<button class="fc-main" data-fc="rev" data-tid="all">🔁 Ôn tập ' + due.n + ' từ<small>Mọi chủ đề trộn lẫn, không có từ mới</small></button>'
        : '<div class="fc-done"><b>✓ ' + (A.k ? 'Đã ôn hết' : 'Chưa có từ nào để ôn') + '</b><span>' + (A.next ? 'Lần ôn tiếp theo: ' + inDays(A.next) + '.' : 'Chọn một chủ đề bên dưới để học từ mới.') + '</span>' + (A.k ? '<button class="btn sm" style="margin-top:10px" data-fc="prac" data-tid="all">Ôn lại từ đã học</button>' : '') + '</div>') +
      '<div class="fq4">' + KS.map(function (k) { return '<div><b class="' + k + '">' + A[k] + '</b><span>' + LAB[k] + '</span></div>'; }).join('') + '</div>' +
      (g ? '<p class="fqd">Hôm nay: thuộc ' + g.n + '/' + g.tgt + ' từ mới</p>' : '') +
      '<h2 class="fc-h">Các chủ đề</h2><div class="fql">' + rows + '</div>' +
      '<p class="fqd" style="text-align:left"><b>Mới</b>: chưa gặp lần nào. <b>Đang học</b>: đã gặp nhưng chưa thuộc, hoặc vừa bấm Again. <b>Cần ôn</b>: đã thuộc, nay đến ngày ôn. <b>Đã nhớ</b>: đã thuộc, chưa đến ngày ôn.</p>';
  };
  window.fcRev = function (tid) {
    var q = cardQueue(tid), queue = q.due.slice();
    if (!queue.length) { fcPrac(tid); return; }
    ui.pr = null; ui.tid = tid;
    ui.cs = { queue: queue, i: 0, flipped: false, res: null, val: '', n: 0, again: 0, fresh: 0, done: false, empty: false, q: q, rev: 1 };
    ui.view = 'cards'; render(); window.scrollTo(0, 0);
  };
  /* v108: ÔN LẠI TỰ DO. Hết từ đến hạn vẫn ôn lại được mọi từ đã học của chủ đề, bao nhiêu lần cũng được.
     Không chấm FSRS, không đổi lịch ôn, không tính từ mới. Chưa nhớ thì hỏi lại sau 3 từ. */
  window.fcPrac = function (tid) {
    var pool = []; topics().forEach(function (t) { if (tid && tid !== 'all' && t.id !== tid) return; t.words.forEach(function (w) { if (wSt(w) !== 'n') pool.push({ t: t, w: w }); }); });
    if (!pool.length) { toast('Chưa có từ nào đã học để ôn lại. Hãy học từ mới trước.'); return; }
    ui.cs = null; ui.pr = { tid: tid || 'all', pool: shuffle(pool), n: pool.length, done: 0, miss: 0, flip: false }; ui.view = 'cards'; render(); window.scrollTo(0, 0);
  };
  function pracHtml(p) {
    var t = S.topics.find(function (x) { return x.id === p.tid; }), k = p.pool[0];
    if (!k) return '<div class="panel" style="text-align:center"><h1 style="margin-top:0">🎉 Ôn lại xong ' + p.done + ' từ</h1><p class="muted">' + (p.miss ? 'Có ' + p.miss + ' lần chưa nhớ, các từ đó đã được hỏi lại đến khi nhớ.' : 'Bạn nhớ hết ngay lần đầu.') + '</p><div class="row" style="justify-content:center"><button class="btn pri" data-fc="prac" data-tid="' + esc(p.tid) + '">🔁 Ôn lại lần nữa</button><button class="btn" data-fc="stop">Về trang Flashcards</button></div></div>';
    var w = k.w;
    return '<div class="prog"><div class="row"><b class="small">🔁 Ôn lại' + (t ? ' · ' + esc(t.name) : '') + '</b><span class="sp"></span><span class="small muted">Đã nhớ ' + p.done + '/' + p.n + '</span><button class="btn sm" data-fc="stop">Dừng</button></div><div class="bar"><i style="width:' + Math.round(100 * p.done / p.n) + '%"></i></div></div>' +
      '<div class="panel flash"><div class="ctype">Ôn lại tự do · không đổi lịch ôn</div><div class="word">' + esc(w.w) + '</div>' + (w.ipa ? '<div class="ipa" style="font-size:20px">/' + esc(w.ipa) + '/</div>' : '') + '<div class="muted">' + esc(w.pos) + '</div><div style="margin-top:10px">' + spk(w.w) + '</div>' +
      (p.flip ? '<div class="ans"><div class="vi-big">' + esc(w.vi) + '</div>' + (w.ex ? '<div class="ex">' + esc(w.ex) + ' ' + spk(w.ex) + '<br><span class="muted">' + esc(w.exVi) + '</span></div>' : '') + '</div><div class="grades" style="grid-template-columns:1fr 1fr"><button class="btn ' + GCLS[1] + '" data-fc="no">Chưa nhớ (1)</button><button class="btn ' + GCLS[3] + '" data-fc="ok">Nhớ rồi (3)</button></div>'
        : '<div style="margin-top:18px"><button class="btn pri big" data-fc="flip">Hiện đáp án (Space)</button></div>') + '</div>';
  }
  var cardsV = VIEWS.cards; VIEWS.cards = function () { if (ui.cs) ui.pr = null; return ui.pr ? pracHtml(ui.pr) : cardsV.apply(this, arguments); };
  function pracAct(a) {
    var p = ui.pr; if (!p) return;
    if (a === 'stop') { ui.pr = null; ui.cs = null; } else if (a === 'flip') p.flip = true;
    else if (p.flip && p.pool.length) { var k = p.pool.shift(); if (a === 'ok') p.done++; else { p.miss++; p.pool.splice(Math.min(3, p.pool.length), 0, k); } p.flip = false; }
    render();
  }
  D.addEventListener('click', function (e) { var c = e.target.closest; if (c && ui.pr && e.target.closest('[data-act="go"]')) ui.pr = null; }, true);
  D.addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('[data-fc]'); if (!t) return; var a = t.dataset.fc;
    if (a === 'rev') fcRev(t.dataset.tid); else if (a === 'prac') fcPrac(t.dataset.tid); else pracAct(a);
  });
  D.addEventListener('keydown', function (e) {
    if (!ui.pr || ui.view !== 'cards' || e.ctrlKey || e.metaKey || e.altKey || e.repeat || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || !ui.pr.pool.length) return;
    var a = e.key === ' ' ? 'flip' : ui.pr.flip && e.key === '1' ? 'no' : ui.pr.flip && e.key === '3' ? 'ok' : ''; if (!a) return;
    e.preventDefault(); e.stopImmediatePropagation(); if (a !== 'flip' || !ui.pr.flip) pracAct(a);
  }, true);

  var css = D.createElement('style');
  css.textContent = [
    '.fc-main{all:unset;box-sizing:border-box;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:2px;width:100%;padding:16px;border-radius:16px;font-weight:700;font-size:18px;color:#fff;background:linear-gradient(135deg,var(--pri),var(--pri2));box-shadow:var(--shadow);text-align:center}.fc-main small{font-weight:500;font-size:13px;opacity:.9}.fc-main:hover{filter:brightness(1.06)}.fc-main:focus-visible{outline:3px solid var(--text);outline-offset:2px}',
    '.fc-done{padding:14px 18px;border-radius:16px;background:color-mix(in srgb,#16a34a 14%,var(--surface))}.fc-done b{display:block;font-size:16px}.fc-done span{font-size:13.5px;color:var(--muted)}',
    '.fqn{display:block;margin-top:6px;font-size:12.5px;color:var(--muted)}.fc-h{margin:22px 0 10px}.fc-ok{font-size:13.5px;font-weight:600;color:#16a34a}.fc-ok small{display:block;font-weight:500;color:var(--muted)}',
    '.fq{display:flex;flex-wrap:wrap;gap:2px 12px;margin-top:6px;font-size:13.5px;font-weight:600}.fq i{font-style:normal}.fq i.n,.fq4 b.n{color:#1d5fcc}.fq i.l,.fq4 b.l{color:#a65f00}.fq i.d,.fq4 b.d{color:#c0322a}.fq i.k,.fq4 b.k{color:#14763a}',
    ':root[data-theme=dark] :is(.fq i,.fq4 b).n{color:#6ea8ff}:root[data-theme=dark] :is(.fq i,.fq4 b).l{color:#f0a02e}:root[data-theme=dark] :is(.fq i,.fq4 b).d{color:#ff7f74}:root[data-theme=dark] :is(.fq i,.fq4 b).k{color:#3ecf7a}',
    '.fqb{display:flex;height:6px;margin-top:8px;border-radius:3px;overflow:hidden;background:color-mix(in srgb,var(--muted) 25%,transparent)}.fqb i.k{background:#2fb765}.fqb i.d{background:#f26d61}.fqb i.l{background:#f0a02e}',
    '.fq4{display:grid;grid-template-columns:repeat(4,1fr);text-align:center;margin:18px 0 4px}.fq4 b{display:block;font-size:28px;line-height:1.2}.fq4 span,.fqd{font-size:13px;color:var(--muted)}.fqd{text-align:center;margin:6px 0 0}',
    '.fql{border:1px solid var(--line);border-radius:18px;background:var(--surface);overflow:hidden}.fqr{display:flex;align-items:center;gap:16px;padding:14px 16px}.fqr+.fqr{border-top:1px solid var(--line)}.fqt{flex:1;min-width:0}.fqa{flex:none;display:flex;gap:8px;justify-content:flex-end}.fqa .btn{justify-content:center;min-height:40px}',
    '@media(max-width:640px){.fqr{gap:12px;padding:13px}.fqa{flex-direction:column;width:112px}.fqa .btn{width:100%;padding-left:6px;padding-right:6px}}'
  ].join('\n');
  D.head.appendChild(css);
})();
