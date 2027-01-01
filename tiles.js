'use strict';
/* tiles.js (v124): danh sách chủ đề từ vựng dạng ô vuông, góc ô là phần trăm nhớ. Dùng chung cho web Anh và web Trung.
   Phần trăm nhớ = trung bình của từng từ trong chủ đề (SRS.mem trong fsrs-core.js): chưa học = 0, vừa ôn xong và nhớ = 100, để lâu thì giảm dần.
   v124: mỗi ô có hình riêng (topic-art.js), số bài và thanh tiến độ; bấm vào ô → con đường bài học (trail.js).
   Bảng nhỏ ở cuối màn hình với đủ các việc làm được với chủ đề vẫn còn: nút "Tất cả chức năng" trong con đường, hoặc bấm ô không có từ. */
(function () {
  var D = document, TG = window.TG = {}, ZH = !!D.documentElement.dataset.app && D.documentElement.dataset.app === 'zh';
  var H = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var css = D.createElement('style');
  css.textContent = '.tgg{display:grid;grid-template-columns:repeat(auto-fill,minmax(158px,1fr));gap:14px;margin:0 0 20px}' +
    '.tgt{position:relative;min-height:196px;display:flex;flex-direction:column;justify-content:flex-end;gap:3px;min-width:0;text-align:left;font:inherit;color:var(--text,var(--ink));background:var(--card);border:0;border-radius:24px;padding:14px;box-shadow:0 5px 0 var(--edge);cursor:pointer;transition:transform .16s,box-shadow .16s;overflow:hidden}' +
    '.tgt[hidden]{display:none!important}.tgt:active{transform:translateY(3px);box-shadow:0 2px 0 var(--edge)}@media(hover:hover){.tgt:hover{transform:translateY(-3px);box-shadow:0 8px 0 var(--edge)}}' +
    '.tgt:focus-visible{outline:3px solid var(--jade);outline-offset:2px}' +
    '.tgt .e{display:block;margin-bottom:auto;font-size:28px;line-height:1.1}.tart{display:block;width:100%;height:auto}.tgt .e .tart{width:74px;margin:-2px 0 6px -2px}.tgl{display:block;height:8px;border-radius:99px;background:var(--line);margin-top:6px;overflow:hidden}.tgl i{display:block;height:100%;border-radius:99px;background:#3fae5a}' +
    '.tgt b{font-family:var(--serif);font-size:16.5px;line-height:1.22;font-weight:700;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;overflow-wrap:anywhere}' +
    '.tgt small{font-size:12.5px;line-height:1.3;color:var(--muted);font-weight:600}.tgt small u{text-decoration:none;color:var(--jade);font-weight:800}' +
    '.tgp{position:absolute;right:10px;top:10px;font-style:normal;font-weight:800;font-size:13px;line-height:1;padding:6px 9px;border-radius:99px;background:var(--surface2,rgba(127,127,127,.15));color:var(--muted)}' +
    '.tgp.a{background:#ffd9cf;color:#8f2f14}.tgp.b{background:#ffe9ae;color:#6e4a00}.tgp.c{background:#cdeec0;color:#1d5a26}' +
    '.tgx{position:fixed;inset:0;z-index:9991;background:rgba(15,30,20,.45);display:flex;align-items:flex-end;justify-content:center}' +
    '.tgs{width:100%;max-width:560px;max-height:86vh;overflow:auto;background:var(--card);color:var(--text,var(--ink));border-radius:28px 28px 0 0;padding:20px 18px calc(20px + env(safe-area-inset-bottom))}@media(min-width:700px){.tgx{align-items:center}.tgs{border-radius:28px}}' +
    '.tgs h2{margin:0 44px 8px 0;font-size:21px;line-height:1.25}.tgs .x{position:absolute;right:0;top:0;width:40px;height:40px;border:0;border-radius:99px;background:var(--surface2,rgba(127,127,127,.15));color:inherit;font-size:17px;cursor:pointer}.tgs .hd{position:relative}' +
    '.tgm{display:flex;align-items:center;gap:12px;margin:10px 0 12px}.tgm>.tgp{position:static;font-size:18px;padding:10px 13px}.tgm span{font-size:14px;color:var(--muted);line-height:1.4}' +
    '.tgb{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:14px}.tgb .btn{width:100%;min-height:48px;justify-content:center;text-align:center;margin:0}.tgb .w{grid-column:1/-1}' +
    '.tgs details{margin-top:16px}.tgs summary{cursor:pointer;font-weight:700;padding:6px 0}.tgw{display:grid;gap:8px;margin-top:6px}.tgw div{display:flex;gap:10px;justify-content:space-between;align-items:baseline;font-size:15px;border-bottom:1px solid var(--line);padding-bottom:7px}.tgw span{color:var(--muted);text-align:right;font-size:14px}.tgw b{flex:none;max-width:52%}.tgw em{font-style:normal;font-weight:800;font-size:12px;min-width:38px;text-align:right;color:var(--jade)}.tgw span{flex:1}';
  D.head.appendChild(css);

  /* ---------- phần trăm nhớ ---------- */
  var mem = function (s) { return window.SRS && SRS.mem ? SRS.mem(s) : 0; };
  var pc = function (v, full) { return v <= 0 ? 0 : v >= .995 && full !== false ? 100 : Math.max(1, Math.min(99, Math.round(100 * v))); };
  TG.pct = function (list) { if (!list.length) return 0; var a = 0, full = true; list.forEach(function (s) { var m = mem(s); a += m; if (m < .985) full = false; }); return pc(a / list.length, full); };
  var srsEn = function (t) { return t.words.map(function (w) { return (w.srs || {}).r; }); }, srsZh = function (l) { return words(l.id).map(function (x) { return card(x.id); }); };
  TG.badge = function (p) { return '<i class="tgp ' + (p <= 0 ? '' : p < 50 ? 'a' : p < 80 ? 'b' : 'c') + '" title="Mức độ nhớ">' + p + '%</i>'; };
  /* số bài của một chủ đề n từ: khoảng 10 từ một bài, chia đều nên không có bài cuối chỉ 1, 2 từ */
  TG.nl = function (n) { return Math.max(1, Math.round(n / 10)); };
  var tile = function (id, ic, name, sub, p, q, k, n) { if (window.TART) ic = TART.svg(id); return '<button type="button" class="tgt" data-tg="' + H(id) + '"' + (q ? ' data-lv="0-5" data-q="' + H(q) + '"' : '') + '><span class="e" aria-hidden="true">' + ic + '</span>' + (p === null ? '' : TG.badge(p)) + '<b>' + name + '</b><small>' + sub + '</small>' + (n ? '<span class="tgl" title="Đã học ' + k + '/' + n + ' từ"><i style="width:' + Math.round(100 * k / n) + '%"></i></span>' : '') + '</button>'; };

  /* ---------- tiếng Anh ---------- */
  TG.VG = [
    [/^rd-bio/, '🌿', 'IELTS · Sinh học & môi trường', 'Động vật, thực vật, nông nghiệp, bảo tồn và từ học thuật'],
    [/^rd-/, '📰', 'IELTS Reading', 'Từ vựng hay gặp trong bài đọc IELTS'],
    [/^co-/, '🧲', 'Collocation', 'Các cụm từ luôn đi với nhau, chia theo từ chính'],
    [/^lk-/, '🔗', 'Từ liên kết câu', 'Từ nối ý: thêm ý, nguyên nhân, tương phản, ví dụ, kết luận'],
    [/^pv-/, '🔀', 'Cụm động từ', 'Phrasal verbs chia theo tiểu từ'],
    [/^band-/, '🎧', 'Bài nghe theo trình độ', 'Mỗi ô là một đoạn để nghe và nhại lại, không có thẻ từ'],
    [/./, '📚', 'Chủ đề của bạn', 'Các chủ đề bạn tự nhập']
  ];
  var ICO = { 'rd-arch': '🏛️', 'rd-med': '🩺', 'rd-nat': '⛰️', 'rd-verb': '⚙️', 'rd-adj': '🎨', 'rd-bio-animal': '🐾', 'rd-bio-plant': '🌱', 'rd-bio-env': '🌍', 'rd-bio-acad': '🧠', 'rd-space': '🚀' };
  TG.en = function (t) {
    var g = TG.VG.find(function (x) { return x[0].test(String(t.id || '-')); }), n = t.words.length, due = n && window.fcDue ? fcDue(t.id) : 0;
    var nm = String(t.name || '').replace(/^(Collocation|Cụm động từ) · /, '').replace(/^🎧\s*/, '');
    return tile(t.id, ICO[t.id] || g[1], H(nm), n ? n + ' từ · ' + TG.nl(n) + ' bài' + (due ? ' · <u>ôn ' + due + '</u>' : '') : (t.passages || []).length + ' đoạn văn', n ? TG.pct(srsEn(t)) : null, (t.name + ' ' + t.words.map(function (w) { return w.w; }).join(' ')).toLowerCase(), n && window.fcCnt ? n - fcCnt(t).n : 0, n);
  };
  TG.enGroups = function (topics, wrap) {
    var b = TG.VG.map(function () { return []; });
    topics.forEach(function (t) { b[TG.VG.findIndex(function (x) { return x[0].test(String(t.id || '-')); })].push(t); });
    return TG.VG.map(function (g, i) { return b[i].length ? wrap(g, '<div class="tgg">' + b[i].map(TG.en).join('') + '</div>') : ''; }).join('');
  };
  TG.enAll = function (topics) { return TG.enGroups(topics, function (g, body) { return '<h2 class="fc-h">' + g[1] + ' ' + H(g[2]) + '</h2>' + body; }); };
  var why = function (p) { return p <= 0 ? 'Bạn chưa học chủ đề này.' : 'Mức độ nhớ cả chủ đề. Ôn đúng hẹn thì lên gần 100%, để lâu không ôn thì giảm dần.'; };
  var wl = function (rows) { return '<details><summary>Xem danh sách từ</summary><div class="tgw">' + rows.map(function (r) { return '<div><b' + (ZH ? ' class="cn"' : '') + '>' + H(r[0]) + '</b><span>' + H(r[1]) + '</span><em>' + pc(mem(r[2])) + '%</em></div>'; }).join('') + '</div></details>'; };
  var B = function (cls, attr, t) { return '<button type="button" class="btn ' + cls + '" ' + attr + '>' + t + '</button>'; };
  function sheetEn(id) {
    var t = S.topics.find(function (x) { return x.id === id; }); if (!t) return '';
    var n = t.words.length, o = fcCnt(t), due = n ? fcDue(id) : 0, tid = 'data-tid="' + H(id) + '"', p = n ? TG.pct(srsEn(t)) : 0, k = n - o.n, lc = t.words.filter(function (w) { return Object.values(w.srs || {}).some(function (s) { return s && s.lapses >= 4; }); }).length, rd = window.READ && READ.has(id);
    return head(t.name) + (n ? '<div class="tgm">' + TG.badge(p) + '<span>' + why(p) + '</span></div>' + fcLine(o) + (lc ? '<p class="small muted" style="margin:8px 0 0">⚠ ' + lc + ' từ hay quên</p>' : '') : '') + '<div class="tgb">' +
      (n ? (due ? B('pri w', 'data-fc="rev" ' + tid, '🔁 Ôn ' + due + ' từ') : '') + (o.n || t.words.some(notYet) ? B((due ? '' : 'pri ') + 'w', 'data-act="newW" ' + tid, '➕ Học từ mới') : '') + (!due && k ? B('w', 'data-fc="prac" ' + tid, '🔁 Ôn lại ' + k + ' từ đã học') : '') +
        B('', 'data-act="openTp" ' + tid, '✏️ Bài tập') + B('', 'data-tgread="' + H(id) + '"', '📖 Bài đọc' + (rd ? '' : ' (chưa có)')) + (window.GK && n > 3 ? B('w', 'data-tggame="' + H(id) + '"', '🎮 Trò chơi nhớ từ') : '') : '') +
      ((t.passages || []).length ? B('w' + (n ? '' : ' pri'), 'data-act="goT" data-v="shadow" ' + tid, '🗣️ Shadowing') : '') + '</div>' +
      (n ? wl(t.words.map(function (w) { return [w.w, w.vi, (w.srs || {}).r]; })) : '') +
      '<p style="margin:14px 0 0;text-align:right">' + B('sm bad', 'data-act="delTopic" ' + tid, 'Xoá chủ đề') + '</p>';
  }

  /* ---------- tiếng Trung ---------- */
  var ZI = ['📗', '🐱', '⏰', '🏠', '🎂', '🍜', '🔁', '🏸'];
  TG.zh = function (l) { var o = fcCnt(l.id), r = o.l + o.d; return tile(l.id, ZI[l.no] || '📗', 'Buổi ' + l.no, H(l.viTitle || l.title) + '<br>' + o.t + ' từ · ' + TG.nl(o.t) + ' bài' + (r ? ' · <u>ôn ' + r + '</u>' : ''), TG.pct(srsZh(l)), '', o.t - o.n, o.t); };
  TG.zhAll = function () { return '<div class="tgg">' + L().filter(function (l) { return l.vocab.length; }).map(TG.zh).join('') + '</div>'; };
  function sheetZh(id) {
    var l = S.lessons.find(function (x) { return x.id === id; }); if (!l) return '';
    var o = fcCnt(id), r = o.l + o.d, lid = 'data-lid="' + H(id) + '"', p = TG.pct(srsZh(l)), rd = window.READ && READ.has(id);
    return head('Buổi ' + l.no + ' · ' + (l.viTitle || l.title)) + '<div class="tgm">' + TG.badge(p) + '<span>' + why(p) + '</span></div>' + fcLine(o) + '<div class="tgb">' +
      (r ? B('pri w', 'data-act="revL" ' + lid, '🔁 Ôn ' + r + ' từ') : '') + (o.n ? B((r ? '' : 'pri ') + 'w', 'data-act="newL" ' + lid, '➕ Học từ mới') : '') + (!r && o.k ? B('w', 'data-act="prac" ' + lid, '🔁 Ôn lại ' + o.k + ' từ') : '') +
      B('', 'data-go="vx" data-vm="mc" ' + lid, '✏️ Bài tập') + B('', 'data-go="read" ' + lid, '📖 Bài đọc' + (rd ? '' : ' (chưa có)')) + (window.GK ? B('w', 'data-go="game" ' + lid, '🎮 Trò chơi nhớ từ') : '') + '</div>' +
      wl(l.vocab.map(function (w) { return [w.h + ' ' + w.p, w.m, card(cid(l, w))]; }));
  }

  /* ---------- bảng chọn ---------- */
  function head(t) { return '<div class="hd"><h2>' + H(t) + '</h2><button type="button" class="x" data-tgx aria-label="Đóng">✕</button></div>'; }
  var last = null;
  TG.close = function () { var x = D.querySelector('.tgx'); if (x) { x.remove(); D.body.style.overflow = ''; if (last && D.contains(last)) last.focus({ preventScroll: true }); } };
  TG.open = function (id) {
    TG.close(); var h = ZH ? sheetZh(id) : sheetEn(id); if (!h) return;
    var x = D.createElement('div'); x.className = 'tgx'; x.innerHTML = '<div class="tgs" role="dialog" aria-modal="true" aria-label="Chủ đề từ vựng">' + h + '</div>'; D.body.appendChild(x); D.body.style.overflow = 'hidden'; x.querySelector('.x').focus({ preventScroll: true });
  };
  D.addEventListener('click', function (e) {
    var t = e.target.closest('[data-tg]'); if (t) { last = t; if (!(window.TRAIL && TRAIL.open(t.dataset.tg))) TG.open(t.dataset.tg); return; }
    var x = e.target.closest('.tgx'); if (!x) return;
    var b = e.target.closest('button'), rd = b && b.dataset.tgread, gm = b && b.dataset.tggame;
    if (e.target === x || b) { last = b && b.dataset.tgx === undefined ? null : last; setTimeout(TG.close, 0); }
    if (rd) { ACT.openTp({ dataset: { tid: rd } }); ui.tp.sec = 'read'; render(); }
    if (gm) { ACT.openTp({ dataset: { tid: gm } }); ui.tp.sec = 'game'; render(); }
  });
  D.addEventListener('keydown', function (e) { if (e.key === 'Escape') TG.close(); });
})();
