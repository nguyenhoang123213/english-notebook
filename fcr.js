'use strict';
/* fcr.js (v78): trang "Ôn tập Flashcards" (màn bắt đầu của mục Thẻ).
   Thống kê chung + lưới từng từ, danh sách chủ đề (Học tiếp / Ôn), và hộp "Luyện tập flashcards":
   chọn nhiều chủ đề, các thẻ đến hạn được trộn chung và xáo ngẫu nhiên. Lựa chọn được nhớ cho lần sau. */
(function () {
  var D = document, SKEY = 'fc.sel';
  var open = false;
  function topics() { return S.topics.filter(function (t) { return t.words && t.words.length; }); }
  function stOf(t) {
    var r = { n: t.words.length, learned: 0, mem: 0, due: 0, lrn: 0 };
    t.words.forEach(function (w) { var s = wSt(w); if (s !== 'n') r.learned++; if (s === 'k') r.mem++; else if (s === 'd') r.due++; else if (s === 'l') r.lrn++; });
    return r;
  }
  function dueCards(ids) { var q = cardQueue('mix:' + ids.join(',')); return q.due.length; }
  function getSel() {
    var all = topics().map(function (t) { return t.id; }), s = null;
    try { s = JSON.parse(localStorage.getItem(SKEY) || 'null'); } catch (e) { }
    if (!Array.isArray(s)) s = topics().filter(function (t) { return stOf(t).learned > 0; }).map(function (t) { return t.id; });
    return s.filter(function (id) { return all.indexOf(id) >= 0; });
  }
  function setSel(a) { try { localStorage.setItem(SKEY, JSON.stringify(a)); } catch (e) { } }
  /* Màu ô của từng từ: chưa học / đang học / cần ôn / đã nhớ (đậm dần theo khoảng cách ôn). */
  function cell(w) {
    var s = wSt(w); if (s !== 'k') return s;
    var r = (w.srs || {}).r, days = r && typeof r.due === 'number' ? (r.due - Date.now()) / 864e5 : 0;
    return days >= 21 ? 'k3' : days >= 5 ? 'k2' : 'k1';
  }
  var LAB = { n: 'chưa học', l: 'đang học', d: 'cần ôn', k1: 'đã nhớ (ôn lại trong vài ngày)', k2: 'đã nhớ (ôn lại sau 5+ ngày)', k3: 'nhớ chắc (ôn lại sau 3+ tuần)' };

  function modal() {
    var sel = getSel(), list = topics();
    var items = list.map(function (t) {
      var st = stOf(t), on = sel.indexOf(t.id) >= 0;
      return '<label class="fc-ck"><input type="checkbox" data-fcsel="' + esc(t.id) + '"' + (on ? ' checked' : '') + (st.learned ? '' : ' disabled') + '><span><b>' + esc(t.name) + '</b> <small>(Cần ôn tập: <em class="r">' + st.due + '</em>; Đã nhớ: <em class="g">' + st.mem + '</em>' + (st.learned ? '' : '; chưa học từ nào') + ')</small></span></label>';
    }).join('');
    var n = sel.length ? dueCards(sel) : 0;
    return '<div class="fc-ov" data-fc="close"><div class="fc-md" role="dialog" aria-modal="true" aria-labelledby="fcmdT"><button class="fc-x" data-fc="close" aria-label="Đóng">×</button>' +
      '<h2 id="fcmdT">Luyện tập flashcards</h2><p class="muted">Chọn những chủ đề bạn muốn ôn. Các thẻ đến hạn sẽ được <b>trộn chung và xáo ngẫu nhiên</b>. Hệ thống nhớ lựa chọn cho lần sau.</p>' +
      '<div class="fc-tools"><button class="btn sm" data-fc="all">Chọn tất cả</button><button class="btn sm" data-fc="none">Bỏ chọn</button></div>' +
      '<div class="fc-cks">' + items + '</div>' +
      '<div class="fc-go"><button class="btn pri big" data-fc="go"' + (n ? '' : ' disabled') + '>🔀 Bắt đầu ôn tập (' + n + ' thẻ)</button>' + (sel.length && !n ? '<span class="muted small">Các chủ đề đã chọn chưa có thẻ nào đến hạn.</span>' : '') + '</div></div></div>';
  }

  window.fcHome = function () {
    var list = topics(), tot = { learned: 0, mem: 0, due: 0 }, cells = [];
    var cards = list.map(function (t) {
      var st = stOf(t); tot.learned += st.learned; tot.mem += st.mem; tot.due += st.due;
      t.words.forEach(function (w) { cells.push('<i class="' + cell(w) + '" title="' + esc(w.w) + ' · ' + LAB[cell(w)] + '"></i>'); });
      var pct = st.n ? Math.round(100 * st.mem / st.n) : 0, pl = st.n ? Math.round(100 * st.learned / st.n) : 0;
      return '<article class="fc-tp"><b class="fc-nm">' + esc(t.name) + '</b><span class="fc-wc">🗂 ' + st.n + ' từ</span>' +
        '<div class="fc-bar" title="Đã nhớ ' + st.mem + ' / đã học ' + st.learned + ' / tổng ' + st.n + '"><i class="l" style="width:' + pl + '%"></i><i class="k" style="width:' + pct + '%"></i></div>' +
        '<div class="fc-nums"><span>Cần ôn tập: <em class="r">' + st.due + '</em></span><span>Đã nhớ: <em class="g">' + st.mem + '</em></span><span>Đã học: ' + st.learned + '/' + st.n + '</span></div>' +
        '<div class="fc-btns"><button class="btn sm pri" data-act="startCards" data-tid="' + esc(t.id) + '">Học tiếp</button>' + (st.due ? '<button class="btn sm" data-fc="one" data-tid="' + esc(t.id) + '">Ôn ' + st.due + ' từ</button>' : '') + '</div></article>';
    }).join('');
    return '<h1>Ôn tập Flashcards</h1>' +
      '<div class="fc-note">Mục này dùng để <b>ôn lại</b> các từ bạn đang học. Học thêm từ mới: bấm <b>Học tiếp</b> ở từng chủ đề hoặc dùng nhiệm vụ 20 từ mới mỗi ngày.</div>' +
      '<button class="fc-main" data-fc="open">🔀 Luyện tập flashcards <small>chọn nhiều chủ đề, trộn và xáo ngẫu nhiên</small></button>' +
      '<div class="fc-ovw"><div class="fc-big"><div><b>' + tot.learned + '</b><span>Đã học</span></div><div><b class="g">' + tot.mem + '</b><span>Đã nhớ</span></div><div><b class="r">' + tot.due + '</b><span>Cần ôn tập</span></div></div>' +
      '<div class="fc-grid" aria-label="Mỗi ô là một từ">' + cells.join('') + '</div>' +
      '<div class="fc-leg"><span><i class="n"></i>Chưa học</span><span><i class="l"></i>Đang học</span><span><i class="d"></i>Cần ôn</span><span><i class="k1"></i><i class="k2"></i><i class="k3"></i>Đã nhớ (đậm = nhớ lâu)</span></div></div>' +
      '<h2 class="fc-h">Danh sách các chủ đề bạn đang học</h2><div class="fc-tps">' + cards + '</div>' +
      (open ? modal() : '');
  };

  function startMix(ids) {
    if (!ids.length) return toast('Hãy chọn ít nhất một chủ đề.');
    var tid = ids.length === 1 ? ids[0] : 'mix:' + ids.join(','), q = cardQueue(tid), queue = shuffle(q.due.slice());
    if (!queue.length) return toast('Chưa có thẻ nào đến hạn ôn trong các chủ đề đã chọn.');
    ui.tid = tid; open = false;
    ui.cs = { queue: queue, i: 0, flipped: false, res: null, val: '', n: 0, again: 0, fresh: 0, done: false, empty: false, q: q, rev: 1 };
    ui.view = 'cards'; render(); window.scrollTo(0, 0);
  }
  function refreshModal() { var o = D.querySelector('.fc-ov'); if (!o) return; var y = (o.querySelector('.fc-cks') || {}).scrollTop || 0; o.outerHTML = modal(); var c = D.querySelector('.fc-cks'); if (c) c.scrollTop = y; }

  D.addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('[data-fc]'); if (!t) return;
    var a = t.dataset.fc;
    if (a === 'close') { if (t.classList.contains('fc-ov') && e.target !== t) return; open = false; render(); return; }
    if (a === 'open') { open = true; render(); var f = D.querySelector('.fc-md input:not([disabled])'); if (f) f.focus(); return; }
    if (a === 'all') { setSel(topics().filter(function (x) { return stOf(x).learned; }).map(function (x) { return x.id; })); refreshModal(); return; }
    if (a === 'none') { setSel([]); refreshModal(); return; }
    if (a === 'go') { startMix(getSel()); return; }
    if (a === 'one') { startMix([t.dataset.tid]); return; }
  });
  D.addEventListener('change', function (e) {
    var id = e.target.dataset && e.target.dataset.fcsel; if (!id) return;
    var s = getSel().filter(function (x) { return x !== id; }); if (e.target.checked) s.push(id); setSel(s); refreshModal();
  });
  D.addEventListener('keydown', function (e) { if (e.key === 'Escape' && open) { open = false; render(); } });

  var css = D.createElement('style');
  css.textContent = [
    '.fc-note{margin:0 0 12px;padding:10px 14px;border-radius:12px;font-size:14px;background:color-mix(in srgb,#e2a33b 14%,var(--surface2));border-left:3px solid #e2a33b}',
    '.fc-main{all:unset;box-sizing:border-box;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:2px;width:100%;padding:14px;border-radius:16px;font-weight:700;font-size:16.5px;color:#fff;background:linear-gradient(135deg,var(--pri),var(--pri2));box-shadow:var(--shadow);text-align:center}.fc-main small{font-weight:500;font-size:12.5px;opacity:.85}.fc-main:hover{filter:brightness(1.06)}',
    '.fc-ovw{margin:14px 0 18px;padding:16px 18px;border-radius:18px;border:1px solid var(--line);background:var(--surface);box-shadow:var(--shadow)}',
    '.fc-big{display:grid;grid-template-columns:repeat(3,1fr);text-align:center;margin-bottom:12px}.fc-big b{display:block;font-size:30px;line-height:1.1;color:var(--text)}.fc-big b.g{color:#16a34a}.fc-big b.r{color:#dc2626}.fc-big span{font-size:13px;color:var(--muted)}',
    '.fc-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(13px,1fr));gap:2px}.fc-grid i{aspect-ratio:1;border-radius:2px;background:var(--surface2);border:1px solid var(--line)}',
    '.fc-grid i.l,.fc-leg i.l{background:#f59e0b;border-color:#f59e0b}.fc-grid i.d,.fc-leg i.d{background:#ef4444;border-color:#ef4444}.fc-grid i.k1,.fc-leg i.k1{background:#86efac;border-color:#86efac}.fc-grid i.k2,.fc-leg i.k2{background:#22c55e;border-color:#22c55e}.fc-grid i.k3,.fc-leg i.k3{background:#15803d;border-color:#15803d}',
    '.fc-leg{display:flex;flex-wrap:wrap;gap:4px 16px;justify-content:center;margin-top:10px;font-size:12.5px;color:var(--muted)}.fc-leg span{display:inline-flex;align-items:center;gap:3px}.fc-leg i{display:inline-block;width:11px;height:11px;border-radius:2px;background:var(--surface2);border:1px solid var(--line)}',
    '.fc-h{margin:6px 0 10px}.fc-tps{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:12px}',
    '.fc-tp{display:flex;flex-direction:column;gap:6px;padding:14px;border-radius:16px;border:1px solid var(--line);background:var(--surface);box-shadow:var(--shadow)}.fc-nm{font-size:15px;line-height:1.35}.fc-wc{font-size:12.5px;color:var(--muted)}',
    '.fc-bar{position:relative;height:6px;border-radius:3px;background:var(--surface2);overflow:hidden}.fc-bar i{position:absolute;left:0;top:0;bottom:0;border-radius:3px}.fc-bar i.l{background:color-mix(in srgb,#22c55e 35%,transparent)}.fc-bar i.k{background:#16a34a}',
    '.fc-nums{display:grid;gap:1px;font-size:13px;color:var(--muted);margin-top:auto}.fc-nums em,.fc-ck em{font-style:normal;font-weight:700}.fc-nums em.r,.fc-ck em.r{color:#dc2626}.fc-nums em.g,.fc-ck em.g{color:#16a34a}.fc-btns{display:flex;gap:6px}.fc-btns .btn{flex:1}',
    '.fc-ov{position:fixed;inset:0;z-index:9000;background:rgba(10,14,25,.55);display:grid;place-items:center;padding:16px}.fc-md{position:relative;width:min(760px,100%);max-height:90vh;display:flex;flex-direction:column;padding:22px 24px;border-radius:18px;background:var(--surface);border:1px solid var(--line);box-shadow:0 20px 60px rgba(0,0,0,.35)}',
    '.fc-md h2{margin:0 0 6px}.fc-md p{margin:0 0 10px;font-size:14px}.fc-x{all:unset;cursor:pointer;position:absolute;right:14px;top:10px;font-size:26px;line-height:1;color:var(--muted)}.fc-tools{display:flex;gap:6px;margin-bottom:8px}',
    '.fc-cks{display:grid;grid-template-columns:1fr 1fr;gap:6px 18px;overflow:auto;padding:2px}.fc-ck{display:flex;gap:8px;align-items:flex-start;font-size:14px;line-height:1.45;cursor:pointer}.fc-ck input{margin-top:3px;flex:none}.fc-ck small{color:var(--muted)}.fc-ck:has(input:disabled){opacity:.55;cursor:default}',
    '.fc-go{display:flex;flex-wrap:wrap;align-items:center;gap:10px;margin-top:14px}',
    '@media(max-width:640px){.fc-cks{grid-template-columns:1fr}.fc-big b{font-size:24px}.fc-md{padding:18px 16px}}'
  ].join('\n');
  D.head.appendChild(css);
})();
