'use strict';
/* back.js (v121): nút Back của điện thoại và trình duyệt quay về màn trước, không thoát khỏi web.
   Theo dõi màn đang mở; đổi màn thì thêm một mốc vào lịch sử trình duyệt. Bấm Back thì mở lại màn ở mốc trước, đúng vị trí cuộn.
   Đang mở bài làm phủ kín màn hình hoặc menu thì Back chỉ đóng lớp đó. Không đọc hay ghi dữ liệu học. Nạp SAU keep.js. */
(function () {
  if (typeof ui === 'undefined' || typeof VIEWS === 'undefined' || typeof render !== 'function' || !history.pushState) return;
  var D = document, app = D.getElementById('app'), ZH = !D.getElementById('nav'); if (!app) return;
  var HOME = ZH ? 'home' : 'dash';

  /* ---------- màn đang mở, ghi gọn ---------- */
  function layer() { return D.getElementById('zom') ? 'zoo' : D.getElementById('gko') ? 'game' : D.getElementById('iqo') ? 'iqo' : D.getElementById('vxo') ? 'vxo' : D.body.classList.contains('lx-lock') ? 'find' : D.body.classList.contains('navopen') ? 'menu' : ''; }
  function where() {
    var s = { v: ui.view };
    if (s.v === 'trail' && ui.tr) { s.t = ui.tr.id; s.r = ui.tr.i == null ? 'road' : ui.tr.i; }
    if (ZH) {
      s.l = ui.lid;
      if (s.v === 'vx') s.m = ui.vm || '';
      if (s.v === 'ex' && ui.ex) s.r = ui.ex.sec || 'mix';
      if (s.v === 'cards' && ui.cs && ui.cs.started) s.r = 1;
      if (s.v === 'write' && ui.wr) s.r = 1;
      if (/^(vx|match|listen|game|write)$/.test(s.v) && ui.les && ui.les.id === ui.lid) s.b = ui.les.i; /* v128: đang luyện bài nào */
    } else {
      if (s.v === 'tp' && ui.tp) { s.t = ui.tp.id; s.s = ui.tp.sec; s.r = ui.tp.vb || ui.tp.m || ui.tp.c || ui.tp.z ? 1 : 0;  if (s.s !== 'cards' && s.s !== 'read' && ui.les && ui.les.id === s.t) s.b = ui.les.i; }
      if (s.v === 'gm' && ui.gm && ui.gm.id) { s.t = ui.gm.id; s.s = ui.gm.tab; if (s.s === 'ex') s.r = ui.gm.set >= 0 ? 1 : 0; }
      if (s.v === 'cards') s.r = ui.cs && !ui.cs.empty ? 1 : ui.pr ? 2 : 0;
      if (s.v === 'news' && ui.nw && ui.nw.id) s.t = ui.nw.id;
      if (s.v === 'lt' && ui.lt && ui.lt.ph !== 'list') s.r = 1;
    }
    return s;
  }
  function keyOf(s, l) { return JSON.stringify(s) + (l ? '+' + l : ''); }

  /* ---------- ghi mốc ---------- */
  var cur = null, pos = {}, quiet = false;
  function mark(st, push) { cur = st; try { history[push ? 'pushState' : 'replaceState'](st, ''); } catch (e) { } }
  function check() {
    if (quiet) return;
    var s = where(), l = layer(), k = keyOf(s, l); if (k === cur.k) return;
    var st = { hk: 1, i: cur.i, k: k, s: s, l: l, pk: cur.pk };
    if (cur.l) { /* vừa đóng bài làm hoặc menu */
      if (cur.pk === k) { quiet = true; history.back(); return; }
      mark(st, false); return;
    }
    st.i = cur.i + 1; st.pk = cur.k; mark(st, true);
  }

  /* ---------- quay về mốc ---------- */
  function closeLayer(l) {
    if (l === 'zoo') { if (window.ZOO) ZOO.shut(); }
    else if (l === 'game') { if (window.GK) GK.close(); }
    else if (l === 'iqo') { var b = D.querySelector('#iqo [data-iq="close"]'); if (b) b.click(); }
    else if (l === 'vxo') { if (window.VX) VX.close(); }
    else if (l === 'find') { if (window.LUXFIND) LUXFIND.close(); }
    else if (l === 'menu') { var c = D.getElementById('scrim'); if (c) c.click(); }
  }
  function open(s) {
    try { if (ZH) stopSay(); else stopSpeak(); } catch (e) { }
    if (s.v === 'trail') { ui.tr = { id: s.t, i: typeof s.r === 'number' ? s.r : null, hide: !!(ui.tr && ui.tr.hide) }; ui.cs = null; }
    if (window.LES && (s.v === 'tp' || /^(vx|match|listen|game|write)$/.test(s.v))) { var lid = ZH ? s.l : s.t; if ('b' in s) ui.les = { id: lid, i: s.b }; else if (ui.les && ui.les.id === lid && s.s !== 'cards' && s.s !== 'read') ui.les = null; }
    if (ZH) {
      if (s.l && S.lessons.some(function (x) { return x.id === s.l; })) ui.lid = s.l;
      if (s.v === 'vx') ui.vm = s.m;
      if (s.v === 'ex' && (!s.r || !ui.ex || ui.ex.sec !== s.r)) ui.ex = null;
      if (s.v === 'cards' && !s.r) ui.cs = null;
      if (s.v === 'write' && !ui.wr) s = { v: 'cards' };
    } else {
      if (s.v === 'tp') {
        if (!ui.tp || ui.tp.id !== s.t) ui.tp = { id: s.t, sec: s.s, n: 20, weak: true, mn: 3, an: 10, m: null };
        else if (ui.tp.sec !== s.s || !s.r) { ui.tp.sec = s.s; ui.tp.vb = ui.tp.m = ui.tp.c = ui.tp.z = null; }
      }
      if (s.v === 'gm') {
        var g = ui.gm, tab = s.s || 'theory', set = s.s === 'ex' && s.r && g.id === s.t ? g.set : -1;
        if (g.id !== (s.t || null) || g.tab !== tab || g.set !== set) Object.assign(g, { id: s.t || null, tab: tab, set: set, ans: {}, chk: false, mix: null, pk: {}, hn: {}, aiX: {} });
      }
      if (s.v === 'cards') { if (s.r !== 1) ui.cs = null; if (s.r !== 2) ui.pr = null; }
      if (s.v === 'news' && ui.nw) ui.nw.id = s.t || null;
      if (s.v === 'lt' && ui.lt && !s.r) { ui.lt.k++; ui.lt.id = null; ui.lt.ph = 'list'; }
    }
    ui.view = VIEWS[s.v] ? s.v : HOME; render();
  }
  addEventListener('popstate', function (e) {
    var st = e.state; if (!st || !st.hk) return;
    if (quiet) { quiet = false; cur = st; check(); return; }
    quiet = true;
    var l = layer(), y = pos[st.i] || 0, from = cur;
    if (l) closeLayer(l);
    var same = keyOf(where(), '') === keyOf(st.s, '');
    if (!same) open(st.s);
    /* màn không dựng lại được nguyên vẹn (vd. bài làm đã đóng) thì ghi lại đúng màn đang hiện */
    var s = where(); mark({ hk: 1, i: st.i, k: keyOf(s, ''), s: s, l: '', pk: st.pk }, false);
    if (!same) { scrollTo(0, y); requestAnimationFrame(function () { scrollTo(0, y); }); }
    /* mốc cũ dựng lại ra đúng màn vừa rời (vd. bài làm đã đóng thành danh sách) thì lùi thêm một mốc, để bấm Back không bị “đứng yên” */
    var dup = cur.k === from.k && st.i < from.i && st.i > 0;
    setTimeout(function () { quiet = false; if (dup) history.back(); else check(); }, 0);
  });

  /* ---------- khởi động ---------- */
  try { history.scrollRestoration = 'manual'; } catch (e) { }
  (function () {
    var s = where(), l = layer(), st = history.state, k = keyOf(s, l);
    if (st && st.hk) { mark({ hk: 1, i: st.i, k: k, s: s, l: l, pk: st.pk }, false); return; }
    var h = ZH ? { v: HOME, l: ui.lid } : { v: HOME }, hk = keyOf(h, '');
    mark({ hk: 1, i: 0, k: hk, s: h, l: '', pk: '' }, false);
    if (k !== hk) mark({ hk: 1, i: 1, k: k, s: s, l: l, pk: hk }, true);
  })();
  new MutationObserver(check).observe(app, { childList: true });
  new MutationObserver(check).observe(D.body, { childList: true, attributes: true, attributeFilter: ['class'] });
  addEventListener('scroll', function () { if (!quiet) pos[cur.i] = window.scrollY; }, { passive: true });
  /* v131: nút quay về trên đầu trang. Luôn về màn cha (bài làm → danh sách bài → chủ đề → tất cả chủ đề → Tổng quan).
     Nếu màn cha đúng là màn vừa rời thì lùi lịch sử, để nút Back của máy và nút này không lệch nhau. */
  function hit(sel, txt) { var b = Array.prototype.find.call(app.querySelectorAll(sel), function (x) { return x.offsetParent && (!txt || txt.test(x.textContent.trim())); }); if (b) b.click(); return !!b; }
  function prev() { try { return JSON.parse(cur.pk.replace(/\+[a-z]+$/, '')); } catch (e) { return null; } }
  function to(p) { var q = prev(), ks = ['v', 't', 'r', 's', 'l']; if (cur.i > 0 && q && ks.every(function (k) { return p[k] === undefined || (q[k] || 0) === (p[k] || 0); })) { history.back(); return; } open(p); scrollTo(0, 0); }
  function up() {
    var s = where(), v = s.v, q = prev();
    if (layer()) { closeLayer(layer()); return; }
    if (v === 'cards' && s.r) { if (hit('[data-act="endSess"],[data-act="pstop"],[data-fc="stop"]', /^Dừng$/) || hit('[data-tl="ret"]')) return; return to({ v: 'cards', l: s.l }); }
    if (v === 'trail') return to(typeof s.r === 'number' ? { v: 'trail', t: s.t, r: 'road' } : { v: ZH ? 'cards' : 'home' });
    if (ZH) {
      if (v === 'write' && s.r) return to({ v: 'lesson', l: s.l });
      if (v === 'ex' && s.r) return to({ v: 'ex', l: s.l });
      if (/^(vx|match|listen|read|game|list|write|ex|ggame|grammar|text)$/.test(v)) { if (q && q.v === 'trail' && q.t === s.l) return to(q); if (v !== 'grammar' && v !== 'text' || q && q.v === 'lesson') return to({ v: 'lesson', l: s.l }); }
      return to({ v: HOME });
    }
    if (v === 'tp') {
      if (s.r) { if (hit('[data-act="vbExit"],[data-act="tpMatchEnd"],[data-act="tpEnd"]')) return; if (ui.tp.z || ui.tp.c) { ACT.tpEnd(); return; } var n = {}; for (var k in s) n[k] = s[k]; n.r = 0; return to(n); }
      if (s.s !== 'cards') { if (q && q.v === 'trail' && q.t === s.t) return to(q); return to({ v: 'tp', t: s.t, s: 'cards' }); }
      return to(q && q.v === 'trail' && q.t === s.t ? q : { v: 'trail', t: s.t, r: 'road' });
    }
    if (v === 'gm' && s.t) return to(s.s === 'ex' && s.r ? { v: 'gm', t: s.t, s: 'ex' } : { v: 'gm' });
    if (v === 'news' && s.t) return to({ v: 'news' });
    if (v === 'lt' && s.r) return to({ v: 'lt' });
    if (hit('button', /^←(?!\s*Bài \d)/)) return;
    to({ v: HOME });
  }
  window.BACK = { where: where, up: up, cur: function () { return cur; } };

})();
