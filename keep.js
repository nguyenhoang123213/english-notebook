'use strict';
/* keep.js (v114): giữ đúng chỗ đang học khi trang bị tải lại. Nạp SAU CÙNG (sau sync.js), dùng chung cho web Anh và web Trung.
   iPhone xoá trang khỏi bộ nhớ khi rời đi một lúc rồi tự tải lại, nên ta ghi lại: màn hình đang mở, bài đang làm, câu đã chọn, vị trí cuộn.
   Ghi sau mỗi lần chạm và khi rời trang. Mở lại trong cùng ngày (hoặc trong 6 giờ) thì về đúng chỗ đó.
   Chỉ nhớ trên máy này, không đồng bộ. Phiên thẻ tiếng Anh do App.js tự khôi phục (hocdi.resume.v1). */
(function () {
  var done = function () { document.documentElement.classList.remove('kp'); };
  if (typeof ui === 'undefined' || typeof S === 'undefined' || typeof render !== 'function') { done(); return; }
  var ZH = !document.getElementById('nav'), KEY = 'keep.' + (ZH ? 'zh' : 'en');
  var EN_K = ['tr', 'les', 'tid', 'rd', 'stid', 'gm', 'tp', 'jr', 'lc', 'enb', 'sfilter', 'nfilter'], ZH_K = ['tr', 'les', 'lid', 'own', 'rd', 'cs', 'ex', 'mt', 'mo', 'ln', 'wr', 'ti', 'tans', 'vm', 'grp', 'lf', 'lq', 'lo', 'vo', 'wo', 'py', 'vi', 'tpy', 'tvi', 'rpy', 'rvi'];
  var day = function () { var d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); };
  var cp = function (x) { return x === undefined ? undefined : JSON.parse(JSON.stringify(x)); };
  var word = function (tid, w) { var t = S.topics.find(function (x) { return x.id === tid; }), k = t && t.words.find(function (x) { return x.w === w; }); return k ? { t: t, w: k } : null; };
  function gmItems() { try { var g = S.grammar.find(function (x) { return x.id === ui.gm.id; }), s = g && window.gmAll && gmAll(g)[ui.gm.set]; return s ? s.items : []; } catch (e) { return []; } }

  function snap() {
    var o = { v: 1, day: day(), at: Date.now(), view: ui.view, y: Math.round(window.scrollY), k: {} };
    (ZH ? ZH_K : EN_K).forEach(function (k) { if (ui[k] !== undefined && ui[k] !== null) o.k[k] = cp(ui[k]); });
    if (!ZH) {
      if (ui.view !== 'tp') delete o.k.tp;
      if (ui.view !== 'gm') delete o.k.gm; else o.gt = gmItems().map(function (q) { return q._w || q._r ? { w: q._w, r: q._r } : 0; }); /* thứ tự ô từ đang hiện */
      if (o.k.tp) { if (o.k.tp.z && !o.k.tp.z.end) delete o.k.tp.z; if (o.k.tp.m && o.k.tp.m.rounds) o.k.tp.m.rounds.forEach(function (r) { r.bad = null; }); }
      if (ui.view === 'cards' && ui.pr) o.pr = { tl: ui.pr.tl, tid: ui.pr.tid, n: ui.pr.n, done: ui.pr.done, miss: ui.pr.miss, flip: ui.pr.flip, pool: ui.pr.pool.map(function (x) { return [x.t.id, x.w.w]; }) };
      o.cs = !!(ui.view === 'cards' && ui.cs);
      if (ui.lt) { var L = cp(ui.lt); if (L.ph !== 'list' && L.ph !== 'done') { L.ph = L.id ? 'ready' : 'list'; L.ans = {}; } o.k.lt = L; }
      if (ui.sh) o.k.sh = { pi: ui.sh.pi, li: ui.sh.li, res: null, rec: false, hide: ui.sh.hide };
      if (ui.dc) o.k.dc = Object.assign(cp(ui.dc), { res: null });
      if (window.IKS) { o.iks = cp(IKS); ['w', 's', 'r', 'l'].forEach(function (k) { if (o.iks[k]) { o.iks[k].busy = false; if (o.iks[k].rec) o.iks[k].rec = false; } }); }
      if (window.MT) o.mt = cp(MT);
    } else if (o.k.ex) { delete o.k.ex.deepBusy; }
    if (window.VX && VX.S) { o.vx = cp(VX.S); o.vx.ai = null; }
    return o;
  }
  var off = false, t = 0;
  function write() {
    if (off) return;
    try { localStorage.setItem(KEY, JSON.stringify(snap())); }
    catch (e) { try { localStorage.setItem(KEY, JSON.stringify({ v: 1, day: day(), at: Date.now(), view: ui.view, y: window.scrollY, k: ZH ? { lid: ui.lid } : { tid: ui.tid, tp: ui.view === 'tp' && ui.tp ? { id: ui.tp.id, sec: ui.tp.sec, n: 20, weak: true, mn: 3, an: 10, m: null } : undefined } })); } catch (x) { } }
  }
  var soon = function (ms) { clearTimeout(t); t = setTimeout(write, ms || 250); };

  function restore() {
    var o = null; try { o = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { }
    if (!o || o.v !== 1 || !o.view || !VIEWS[o.view] || (o.day !== day() && Date.now() - o.at > 216e5)) return false;
    var k = o.k || {}, was = { view: ui.view, cs: ui.cs };
    try {
      if (ZH) {
        if (k.lid && !S.lessons.some(function (l) { return l.id === k.lid; })) return false;
        var okW = function (a) { return (a || []).filter(function (id) { return findW(id); }); };
        if (k.cs) { k.cs.pool = okW(k.cs.pool); k.cs.ids = k.cs.ids && okW(k.cs.ids); if (k.cs.cur && !findW(k.cs.cur)) k.cs.cur = null; if (!k.cs.pool.length && !k.cs.cur && !k.cs.prac) k.cs = null; }
        if (k.wr) { k.wr.queue = okW(k.wr.queue); k.wr.ids = okW(k.wr.ids); }
        if (o.view === 'cards' && !k.cs) ui.cs = null;
        if (o.view === 'ex' && !k.ex) ui.ex = null;
      } else {
        if (k.tp && !S.topics.some(function (x) { return x.id === k.tp.id; })) return false;
        if (k.gm && k.gm.id && !S.grammar.some(function (x) { return x.id === k.gm.id; })) return false;
        if (o.view === 'cards') {
          if (!o.cs) ui.cs = null;
          if (o.pr) { var pool = o.pr.pool.map(function (x) { return word(x[0], x[1]); }).filter(Boolean); if (pool.length || !o.pr.pool.length) { o.pr.pool = pool; ui.pr = o.pr; ui.cs = null; } }
        }
      }
      Object.keys(k).forEach(function (n) { var a = ui[n], b = k[n]; if (b === null || b === undefined) return; ui[n] = a && typeof a === 'object' && typeof b === 'object' && !Array.isArray(b) ? Object.assign(a, b) : b; });
      if (o.gt) gmItems().forEach(function (q, i) {
        var g = o.gt[i]; if (!g) return;
        if (g.w && String(q.a && q.a[0]).split(/\s+/).concat(q.x || []).sort().join(' ') === g.w.map(function (x) { return x.t; }).sort().join(' ')) q._w = g.w;
        if (g.r && q.r && g.r.length === q.r.length) q._r = g.r;
      });
      if (o.iks && window.IKS) Object.keys(o.iks).forEach(function (n) { var a = IKS[n], b = o.iks[n]; if (a && typeof a === 'object' && b) Object.assign(a, b); else if (n === 'tab') IKS.tab = b; });
      if (o.mt && window.MT) Object.assign(MT, o.mt);
      ui.view = o.view; render();
      if (o.vx && o.vx.qs && o.vx.qs.length && window.VX && VX.resume) VX.resume(o.vx);
    } catch (e) { console.error(e.stack); ui.view = was.view; ui.cs = was.cs; try { render(); } catch (x) { } return false; }
    var y = o.y || 0, n = 0, go = function () { if (n < 0) return; window.scrollTo(0, y); if (++n < 6 && Math.abs(window.scrollY - y) > 4) setTimeout(go, 150); }; /* chờ chữ và ảnh tải xong mới đủ chiều cao */
    if (y) { go(); ['touchstart', 'wheel', 'keydown'].forEach(function (ev) { addEventListener(ev, function () { n = -1; }, { once: true, passive: true }); }); }
    return true;
  }
  try { restore(); } finally { done(); }
  ['click', 'change', 'input', 'keyup'].forEach(function (ev) { document.addEventListener(ev, function () { soon(); }, true); });
  addEventListener('scroll', function () { soon(600); }, { passive: true });
  document.addEventListener('visibilitychange', function () { if (document.hidden) write(); });
  addEventListener('pagehide', write);
  window.KEEP = { snap: snap, write: write, restore: restore, stop: function () { off = true; } };
})();
