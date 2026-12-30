'use strict';
/* sync.js (v94, v132): đồng bộ tiến độ học giữa điện thoại và máy tính qua /api/sync. Cần account.js (window.ACC). Nạp SAU App.js hoặc zh.js.
   Dữ liệu được chia nhỏ thành từng mục (một thẻ, một bài tập, một ngày…), mỗi mục có thời điểm sửa cuối; khi gộp thì mục mới hơn thắng.
   - Thẻ: theo lần ôn gần nhất.  - Điểm ngữ pháp: giữ điểm cao nhất.
   - Số lượt học mỗi ngày: mỗi thiết bị ghi phần của mình, tổng = cộng các thiết bị (nên không bị mất hay đếm trùng).
   Không đồng bộ nội dung bài học (đã có sẵn trên web), giọng đọc và giao diện (riêng từng máy). */
(function () {
  const APP = /chinese/.test(location.pathname) || typeof cid === 'function' ? 'zh' : 'en', LK = 'sync.' + APP, DEVK = 'sync.dev', PK = 'sync.pass', DK = APP === 'zh' ? 'zh.v1' : 'len-trinh.v3', WK = 'sync.w.' + APP;
  const rd = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } }, wr = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } };
  let dev = rd(DEVK, ''); if (!dev) { dev = Math.random().toString(36).slice(2, 10); wr(DEVK, dev); }
  /* sh: e = { mục: [mã băm, thời điểm, cần gửi] }, od = phần học của các thiết bị khác đã cộng vào từng ngày, pend = mục chưa có chỗ để ghi */
  const sh = Object.assign({ rev: -1, e: {}, od: {}, pend: {}, at: 0, off: 0 }, rd(LK, {})), keep = () => wr(LK, sh);
  /* v121: web Trung có thêm Sổ lỗi. Mục Sổ lỗi mà bản cũ từng tải về nhưng chưa biết ghi thì bỏ dấu, tải lại; không để bị hiểu nhầm là đã xoá. */
  if (APP === 'zh' && !sh.enb) { Object.keys(sh.e).forEach(k => { if (k.indexOf('M|enb|') === 0) { delete sh.e[k]; sh.rev = -1; } }); sh.enb = 1; }
  /* v130: thêm hồ sơ cá nhân (S.me), cùng lý do như trên */
  if (!sh.me1) { Object.keys(sh.e).forEach(k => { if (k.indexOf('M|me|') === 0) { delete sh.e[k]; sh.rev = -1; } }); sh.me1 = 1; }
  /* v132: thêm dấu “đã hiểu” ở ngữ pháp và thống kê từ hay sai, lưu ở hai khoá riêng trên máy */
  if (!sh.x1) { Object.keys(sh.e).forEach(k => { if (k.slice(0, 2) === 'X|') { delete sh.e[k]; sh.rev = -1; } }); sh.x1 = 1; }
  const XS = { gm: { get: () => rd('gm.read', {}), set: (k, v) => { const o = rd('gm.read', {}); o[k] = v; wr('gm.read', o); } }, vx: { get: () => (window.VX && VX.stats ? VX.stats() : {}), set: (k, v) => { if (window.VX && VX.stats) VX.stats(k, v); } } };
  const st = { busy: false, err: '', code: '' };
  const hash = s => { let h = 5381, g = 52711; for (let i = 0; i < s.length; i++) { const c = s.charCodeAt(i); h = (h * 33) ^ c; g = (g * 31) ^ c; } return (h >>> 0).toString(36) + (g >>> 0).toString(36); };
  const pass = () => !!(window.ACC && ACC.has());
  const into = (o, v) => { Object.keys(o).forEach(k => { delete o[k]; }); Object.assign(o, v); };
  const used = s => !!(s && (s.b > 0 || s.f || s.reps)), when = s => (s && s.f && s.f.last_review) || 1;

  /* ---------- đọc / ghi từng mục trong dữ liệu app ---------- */
  const MAPS = window.ACC ? ACC.MAPS[APP] : [];
  const SETS = APP === 'zh' ? ['newPerDay', 'py'] : ['newPerDay', 'newSent', 'sentGoal', 'goalDays'];
  const SKIPD = { plans: 1, msn: 1 };
  /* phần của RIÊNG máy này trong một ngày = số đang hiện − phần máy khác đã cộng vào */
  const own = (cur, oth) => { const o = {}; Object.keys(cur || {}).forEach(k => { if (SKIPD[k]) return; const v = cur[k]; if (typeof v === 'number') { const n = v - ((oth || {})[k] || 0); if (n > 0) o[k] = n; } else if (v && typeof v === 'object' && Object.keys(v).length) o[k] = v; }); return o; };
  const cards = (X = S) => {
    const m = new Map(); if (APP === 'zh') return m;
    X.topics.forEach(t => { t.words.forEach(w => { w.srs = w.srs || {}; ['r', 'p'].concat(Object.keys(w.srs)).forEach(k => { m.set('c|' + t.id + '|' + w.w + '|' + k, [w.srs, k]); }); }); (t.sentences || []).forEach(q => { m.set('s|' + t.id + '|' + String(q.vi || q.en).slice(0, 160), [q, 'srs']); }); });
    return m;
  };
  function extract(X = S, od = sh.od) {
    const o = {};
    if (APP === 'zh') Object.keys(X.cards).forEach(k => { const c = X.cards[k]; if (used(c)) o['c|' + k] = [when(c), c]; });
    else cards(X).forEach((p, k) => { const c = p[0][p[1]]; if (used(c)) o[k] = [when(c), c]; });
    Object.keys(X.gmRes || {}).forEach(t => Object.keys(X.gmRes[t] || {}).forEach(i => { o['G|' + t + '|' + i] = [1, X.gmRes[t][i]]; }));
    MAPS.forEach(m => Object.keys(X[m] || {}).forEach(k => { const v = X[m][k]; if (v !== undefined && v !== null) o['M|' + m + '|' + k] = [1, v]; }));
    (X.noted || []).forEach(x => { o['N|' + x.w] = [1, x]; });
    SETS.forEach(k => { if (X.settings[k] !== undefined) o['S|' + k] = [1, X.settings[k]]; });
    Object.keys(X.day || {}).forEach(d => { const v = own(X.day[d], od['D|' + d]); if (Object.keys(v).length) o['D|' + d + '|' + dev] = [1, v]; });
    Object.keys(X.log || {}).forEach(d => { const v = own({ n: X.log[d] }, od['L|' + d]); if (v.n) o['L|' + d + '|' + dev] = [1, v]; });
    if (X === S) Object.keys(XS).forEach(x => { const m = XS[x].get(); Object.keys(m).forEach(k => { o['X|' + x + '|' + k] = [1, m[k]]; }); });
    return o;
  }
  /* Trả về false nếu chưa có chỗ để ghi (vd. từ của chủ đề chưa tải xong) → giữ lại, thử sau. */
  function put(k, v, cm) {
    const p = k.split('|'), rest = k.slice(p[0].length + 1);
    if (p[0] === 'c' || p[0] === 's') {
      if (!v) return true;
      if (APP === 'zh') { if (S.cards[rest]) into(S.cards[rest], v); else S.cards[rest] = v; return true; }
      const h = cm.get(k); if (!h) { const w = p[0] === 'c' && cm.get(p.slice(0, -1).concat('r').join('|')); if (!w) return false; w[0][p[p.length - 1]] = v; return true; }
      if (h[0][h[1]]) into(h[0][h[1]], v); else h[0][h[1]] = v; return true;
    }
    if (p[0] === 'G') { S.gmRes = S.gmRes || {}; const i = p[p.length - 1], t = p.slice(1, -1).join('|'), r = S.gmRes[t] = S.gmRes[t] || {}; r[i] = Math.max(+r[i] || 0, +v || 0); return true; }
    if (p[0] === 'M') { const m = p[1], id = p.slice(2).join('|'); if (MAPS.indexOf(m) < 0) return true; S[m] = S[m] || {}; if (v === null) delete S[m][id]; else S[m][id] = v; return true; }
    if (p[0] === 'N') { const i = S.noted.findIndex(x => x.w === rest); if (v === null) { if (i >= 0) S.noted.splice(i, 1); } else if (i >= 0) S.noted[i] = v; else S.noted.push(v); return true; }
    if (p[0] === 'X') { if (XS[p[1]] && v !== null) XS[p[1]].set(p.slice(2).join('|'), v); return true; }
    if (p[0] === 'S') { if (v !== null && SETS.indexOf(rest) >= 0) S.settings[rest] = v; return true; }
    return true;
  }

  /* ---------- tìm mục vừa thay đổi trên máy này ---------- */
  function scan() {
    /* ngày bị mất dữ liệu (ít hơn cả phần máy khác đã cộng vào) → tính lại từ đầu cho ngày đó */
    Object.keys(sh.od).forEach(k => { const d = k.slice(2), rec = k[0] === 'L' ? { n: (S.log || {})[d] } : (S.day || {})[d] || {}, w = sh.od[k]; if (Object.keys(w).some(f => (rec[f] || 0) < w[f])) { delete sh.od[k]; sh.rev = -1; } });
    const cur = extract(), now = Date.now(), first = sh.rev < 0;
    Object.keys(cur).forEach(k => {
      const h = hash(JSON.stringify(cur[k][1])), e = sh.e[k]; if (e && e[0] === h) return;
      const card = k[1] === '|' && (k[0] === 'c' || k[0] === 's'), t = card && cur[k][0] > 1 ? cur[k][0] : (first && !e && k[0] !== 'D' && k[0] !== 'L' ? 1 : now);
      if (card && e && t < e[1]) sh.rev = -1; /* thẻ cũ hơn bản đã biết (vd. tab khác) → tải lại */
      sh.e[k] = [h, e ? Math.max(t, card ? 0 : e[1] + 1) : t, 1];
    });
    /* mục bị xoá: chỉ tính với ghi chú và danh sách chung. Mất quá nhiều một lúc là mất dữ liệu, không phải người dùng xoá → lấy lại từ máy chủ. */
    const gone = Object.keys(sh.e).filter(k => (k[0] === 'N' || k[0] === 'M') && !cur[k] && sh.e[k][0] !== 'x'), lost = Object.keys(sh.e).filter(k => 'csG'.indexOf(k[0]) >= 0 && !cur[k] && !sh.pend[k]);
    if (gone.length > 20 || lost.length) { lost.concat(gone).forEach(k => { delete sh.e[k]; }); sh.rev = -1; }
    else gone.forEach(k => { sh.e[k] = ['x', Math.max(now, sh.e[k][1] + 1), 1]; });
    return cur;
  }

  /* ---------- gộp dữ liệu lấy từ máy chủ ---------- */
  function merge(all) {
    scan(); const cm = cards(), oth = {}; let n = 0;
    Object.keys(all).forEach(k => {
      const r = all[k]; if (!Array.isArray(r)) return; const p = k.split('|');
      if (p[0] === 'D' || p[0] === 'L') {
        if (p[2] !== dev) { (oth[p[0] + '|' + p[1]] = oth[p[0] + '|' + p[1]] || []).push(r[1] || {}); return; }
        /* phần của chính máy này mà máy đã mất (bị xoá dữ liệu) → lấy lại */
        const isL = p[0] === 'L', src = isL ? (S.log = S.log || {}) : (S.day = S.day || {}), rec = isL ? { n: src[p[1]] || 0 } : (src[p[1]] || (src[p[1]] = {})), o = own(rec, sh.od[p[0] + '|' + p[1]]);
        Object.keys(r[1] || {}).forEach(f => { const v = r[1][f]; if (typeof v === 'number') { const d = v - (o[f] || 0); if (d > 0) { rec[f] = (rec[f] || 0) + d; n++; } } else if (rec[f] === undefined) { rec[f] = v; n++; } });
        if (isL) src[p[1]] = rec.n; return;
      }
      const h = r[1] === null ? 'x' : hash(JSON.stringify(r[1])), e = sh.e[k];
      if (p[0] === 'G') { const mine = ((S.gmRes || {})[p.slice(1, -1).join('|')] || {})[p[p.length - 1]]; if (mine > r[1]) { sh.e[k][2] = 1; return; } }
      if (e && e[0] === h) { e[1] = Math.max(e[1], r[0]); e[2] = 0; return; }
      if (p[0] !== 'G' && e && e[1] > r[0]) { e[2] = 1; return; }
      if (put(k, r[1], cm)) { sh.e[k] = [h, r[0], 0]; delete sh.pend[k]; n++; } else { sh.pend[k] = r; }
    });
    /* số lượt học theo ngày: bỏ phần cũ của máy khác, cộng phần mới */
    Object.keys(oth).forEach(dk => {
      const isL = dk[0] === 'L', d = dk.slice(2), src = isL ? (S.log = S.log || {}) : (S.day = S.day || {}), sum = {}, rec = isL ? { n: src[d] || 0 } : (src[d] || (src[d] = {})), was = sh.od[dk] || {};
      oth[dk].forEach(x => Object.keys(x).forEach(f => { const v = x[f]; if (typeof v === 'number') sum[f] = (sum[f] || 0) + v; else if (Array.isArray(v)) rec[f] = [...new Set((rec[f] || []).concat(v))]; else if (v && typeof v === 'object') rec[f] = Object.assign({}, v, rec[f]); }));
      Object.keys(sum).concat(Object.keys(was)).filter((f, i, a) => a.indexOf(f) === i).forEach(f => { const v = Math.max(0, (rec[f] || 0) - (was[f] || 0)) + (sum[f] || 0); if (v !== (rec[f] || 0)) n++; rec[f] = v; });
      if (isL) src[d] = rec.n; sh.od[dk] = sum;
    });
    Object.keys(sh.e).forEach(k => { if (!all[k] && sh.e[k][0] !== 'x') sh.e[k][2] = 1; });
    return n;
  }
  /* mục chờ: chủ đề vừa tải xong thì ghi vào */
  function pending() { const ks = Object.keys(sh.pend); if (!ks.length) return 0; const cm = cards(); let n = 0; ks.forEach(k => { const r = sh.pend[k], h = cm.get(k), c = h && h[0][h[1]]; if (used(c) && when(c) >= r[0]) { delete sh.pend[k]; return; } if (put(k, r[1], cm)) { sh.e[k] = [hash(JSON.stringify(r[1])), r[0], 0]; delete sh.pend[k]; n++; } }); return n; }

  /* Phiên thẻ đang mở: bỏ các thẻ phía sau mà máy kia vừa ôn xong (chưa đến hạn nữa). */
  function trimSession() {
    const c = ui.cs, now = Date.now(); if (!c) return;
    if (APP === 'zh') { if (!c.prac && c.pool) c.pool = c.pool.filter(id => { const x = card(id); return id === c.cur || x.b === 0 || x.due <= now + 12e5; }); }
    else if (c.queue) c.queue = c.queue.filter((k, i) => i <= c.i || !used(k.s) || !(k.s.due > now + 12e5)); /* từ đang học dở (hẹn vài phút) vẫn giữ lại */
  }
  /* màn đang xem (không phải đang làm bài hay gõ dở) thì được vẽ lại ngay khi có dữ liệu mới */
  const idle = () => {
    if (['gko', 'vxo', 'iqo', 'zom'].some(i => document.getElementById(i))) return false; const a = document.activeElement; if (a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName) && !a.closest('#acc')) return false;
    const v = ui.view; if (v === 'trail' || v === 'zoo') return true;
    if (APP === 'zh') return v === 'home' || (v === 'cards' && (!ui.cs || !ui.cs.started)) || v === 'lesson' && !ui.ex;
    const w = window.BACK ? BACK.where() : { r: 1, t: 1 }; return v === 'dash' || v === 'home' || v === 'report' || (v === 'cards' && !ui.cs && !ui.pr) || (v === 'tp' && !w.r) || (v === 'gm' && !w.t);
  };
  let late = false, eye = false;
  function redraw() { if (!idle()) { late = true; return; } late = false; const y = window.scrollY; if (APP === 'zh' && ui.view === 'cards') ui.cs = null; render(); window.scrollTo({ top: y, behavior: 'instant' }); }
  function changed() { trimSession(); save(); redraw(); }

  /* ---------- hai cửa sổ cùng mở (v132) ----------
     Trước mỗi lần lưu, nếu cửa sổ khác vừa lưu thì gộp phần nó đã đổi vào đây trước, từng mục một: mục nào chỉ một bên đổi thì lấy bên đó;
     cả hai cùng đổi thì thẻ lấy lần ôn mới hơn, điểm lấy cao hơn, số lượt trong ngày thì cộng cả hai. base = lần cuối bộ nhớ và cửa sổ này giống nhau. */
  let mark = localStorage.getItem(WK), base = localStorage.getItem(DK), baseOd = JSON.stringify(sh.od), dead = false; const gen = localStorage.getItem('sync.gen');
  const J = x => (x === undefined ? undefined : JSON.stringify(x));
  function adopt() {
    const m = localStorage.getItem(WK); if (m === mark) return false; const raw = localStorage.getItem(DK); mark = m; if (!raw || raw === base) return false;
    let O, B; try { O = JSON.parse(raw); B = JSON.parse(base || 'null'); } catch (e) { return false; }
    if (!O || typeof O !== 'object') return false; const full = o => Object.assign(APP === 'zh' ? { cards: {}, settings: {}, lessons: [] } : { topics: [], settings: {} }, o); O = full(O); B = full(B);
    const dsh = rd(LK, {}), oOd = dsh.od || {}, bOd = JSON.parse(baseOd || '{}');
    ['topics', 'lessons', 'grammar', 'articles', 'listenTests', 'speaking', 'writingTasks'].forEach(k => { if (!Array.isArray(O[k])) return; S[k] = S[k] || []; const has = (l, id) => (l || []).some(x => x.id === id); O[k].forEach(x => { if (x && x.id && !has(S[k], x.id) && !has(B[k], x.id)) S[k].push(x); }); });
    const a = extract(O, oOd), b = extract(B, bOd), c = extract(S, sh.od), cm = cards();
    new Set(Object.keys(a).concat(Object.keys(b))).forEach(k => {
      if (k[0] === 'D' || k[0] === 'L') return; const x = a[k] && a[k][1], ja = J(x), jb = J(b[k] && b[k][1]), jc = J(c[k] && c[k][1]);
      if (ja === jb || ja === jc) return;
      if (k[0] === 'G') { if (x !== undefined) put(k, x, cm); return; }
      if (jc !== jb && !(k[1] === '|' && k[0] === 'c' && a[k] && c[k] && a[k][0] > c[k][0])) return;
      if (x !== undefined) put(k, x, cm); else if (k[0] === 'N' || k[0] === 'M') put(k, null, cm);
    });
    const mix = (va, vb, vc) => { const o = {}; new Set(Object.keys(va).concat(Object.keys(vc))).forEach(f => { const x = va[f], y = vc[f], z = vb[f]; if (typeof x === 'number' || typeof y === 'number') o[f] = Math.max(0, (+y || 0) + (+x || 0) - (+z || 0)); else if (Array.isArray(x) || Array.isArray(y)) o[f] = [...new Set((y || []).concat(x || []))]; else o[f] = Object.assign({}, x, y); }); return o; };
    [['D', 'day'], ['L', 'log']].forEach(q => {
      const O1 = O[q[1]] || {}, M = S[q[1]] = S[q[1]] || {}, get = (e, d) => (e[q[0] + '|' + d + '|' + dev] || [0, {}])[1];
      new Set(Object.keys(O1).concat(Object.keys(M))).forEach(d => {
        const dk = q[0] + '|' + d, va = get(a, d), vb = get(b, d), vc = get(c, d); if (J(va) === J(vb) && J(oOd[dk]) === J(sh.od[dk])) return;
        const r = mix(va, vb, vc), w = oOd[dk] || {}; Object.keys(w).forEach(f => { if (typeof w[f] === 'number') r[f] = (r[f] || 0) + w[f]; });
        if (q[0] === 'L') M[d] = r.n || 0; else M[d] = Object.assign({}, O1[d], M[d], r);
      });
    });
    Object.keys(dsh).forEach(k => { sh[k] = dsh[k]; }); base = raw; baseOd = JSON.stringify(sh.od); dirt = true; return true;
  }
  /* App.js, zh.js gọi trước khi lưu; trả về false thì không được ghi (máy vừa đăng xuất hoặc đổi tài khoản) */
  function pre() { if (dead) return false; if (localStorage.getItem('sync.gen') !== gen) { dead = true; setTimeout(() => location.reload(), 0); return false; } try { if (adopt()) setTimeout(redraw, 0); } catch (e) { console.error(e); } return true; }
  function wrote(j) { base = j; baseOd = JSON.stringify(sh.od); mark = Date.now().toString(36) + Math.random().toString(36).slice(2, 8); try { localStorage.setItem(WK, mark); } catch (e) { } }
  window.addEventListener('storage', e => { if (e.key === WK && !dead) { try { if (adopt()) { save(); redraw(); } } catch (x) { console.error(x); } } if (/^sync\.(tok|pass|bad)$/.test(e.key)) { st.err = st.code = ''; sync(); } });

  let t1 = 0, t2 = 0, again = false, dirt = true, last = 0, seen = Date.now();
  const ready = () => typeof S !== 'undefined' && typeof ui !== 'undefined';
  async function sync(quit, quiet) {
    if (!ready() || dead || sh.off || !pass() || !/^https?:/.test(location.protocol)) return paint();
    if (st.busy) { again = true; return; }
    if (navigator.onLine === false) { scan(); keep(); st.err = 'Đang mất mạng, sẽ tự đồng bộ khi có mạng.'; st.code = 'off'; return paint(); }
    st.busy = true; last = Date.now(); if (!quiet) { st.err = st.code = ''; paint(); } clearTimeout(t2); t2 = 0;
    let used1 = '';
    try {
      pre(); if (dead) return; if (pending()) changed();
      const cur = dirt || sh.rev < 0 || Object.keys(sh.e).some(k => sh.e[k][2]) ? scan() : {}; dirt = false; const  set = {}, sent = {}; let size = 0, more = false;
      Object.keys(sh.e).forEach(k => { const e = sh.e[k]; if (!e[2]) return; if (size > 500000) { more = true; return; } const v = e[0] === 'x' ? null : cur[k] && cur[k][1]; if (v === undefined) return; set[k] = [e[1], v]; sent[k] = e[0]; size += JSON.stringify(v).length + k.length; });
      keep();
      const body = JSON.stringify({ app: APP, rev: sh.rev, set }), ac = new AbortController(), hd = ACC.headers(), tm = setTimeout(() => ac.abort(), 25000);
      used1 = hd['x-passcode'] || '';
      let r, j = {}; try { r = await fetch('/api/sync', { method: 'POST', signal: ac.signal, keepalive: !!quit && new Blob([body]).size < 60000, headers: Object.assign({ 'content-type': 'application/json' }, hd), body }); } catch (e) { throw Object.assign(new Error('Không kết nối được máy chủ, sẽ tự thử lại.'), { code: 'net' }); } finally { clearTimeout(tm); }
      try { j = await r.json(); } catch (e) { }
      if (!r.ok) throw Object.assign(new Error(j.error || (r.status === 404 ? 'Máy chủ chưa có /api/sync.' : 'Lỗi ' + r.status)), { code: j.code || String(r.status) });
      if (ACC.signedOut || dead || J(hd) !== J(ACC.headers())) return; /* vừa đổi tài khoản trong lúc chờ */
      pre(); if (dead) return; Object.keys(sent).forEach(k => { const e = sh.e[k]; if (e && e[0] === sent[k]) e[2] = 0; });
      if (j.all && merge(j.all)) changed();
      sh.rev = j.rev; sh.at = Date.now(); if (j.all) scan(); keep(); st.err = st.code = '';
      if (more || Object.keys(sh.e).some(k => sh.e[k][2])) again = true;
      st.n = 0;
    } catch (e) { st.err = e.message; st.code = e.code || 'x'; st.n = (st.n || 0) + 1; again = false; if (st.code === 'badpass' && used1) ACC.wrong(used1); keep(); } finally { st.busy = false; }
    paint(); if (again) { again = false; later(400); }
  }
  const stopped = () => /^(badpass|nostore|nosess)$/.test(st.code);
  const later = ms => { if (!t2) t2 = setTimeout(() => { t2 = 0; sync(); }, ms); };
  /* save() của app gọi hàm này: ghi thời điểm sửa ngay (kể cả khi mất mạng), rồi gửi sau hơn một giây */
  function poke() { dirt = true; if (sh.off || dead) return; clearTimeout(t1); t1 = setTimeout(() => { if (st.busy || !ready() || dead) return; scan(); keep(); }, 800); if (pass() && !stopped()) { if (st.busy) again = true; else later(1200); } }
  /* gửi cho hết, dùng trước khi đăng xuất */
  async function flush() { if (!pass()) return !dirty(); const end = Date.now() + 25000; dirt = true; again = false; while (Date.now() < end) { if (st.busy) { await new Promise(r => setTimeout(r, 120)); continue; } if (sh.off) return false; await sync(); if (st.err) return false; if (!st.busy && !dirt && sh.rev >= 0 && !dirty()) return true; } return false; }
  const dirty = () => Object.keys(sh.e).some(k => sh.e[k][2]);

  /* ---------- khung hiển thị ---------- */
  const esc2 = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const p2 = n => String(n).padStart(2, '0'), ago = t => { const d = new Date(t), n = new Date(); return p2(d.getHours()) + ':' + p2(d.getMinutes()) + (d.toDateString() === n.toDateString() ? '' : ' ngày ' + d.getDate() + '/' + (d.getMonth() + 1)); };
  const line = () => (st.code === 'nosess' ? 'Phiên đăng nhập đã hết, hãy đăng nhập lại.' : st.err ? st.err : sh.at ? 'Đã đồng bộ, lần cuối lúc ' + ago(sh.at) + '.' : 'Đang chuẩn bị…');
  function inner() {
    const acc = window.ACC && ACC.ui(), enter = `<div class="sy-f"><input type="password" id="syPass" placeholder="Mã đồng bộ" aria-label="Mã đồng bộ" autocomplete="off"><button class="btn pri" data-sy="on">Bật đồng bộ</button></div>`, ask = acc ? `<details class="sy-d"><summary>Dùng mã bí mật thay cho tài khoản</summary>${enter}</details>` : enter;
    const inn = acc ? '<button class="btn pri" data-ac="open" data-t="in">Đăng nhập</button>' : '', now = `<button class="btn" data-sy="now" ${st.busy ? 'disabled' : ''}>Đồng bộ ngay</button>`, n = window.ACC ? ACC.name() : '';
    if (sh.off) return `<div><b>☁️ Đồng bộ đang tắt trên máy này</b><small>Bật lại thì dữ liệu của máy khác sẽ được tải về.</small></div><button class="btn" data-sy="resume">Bật lại</button>`;
    if (!pass()) return `<div><b>☁️ ${window.ACC && ACC.stale() ? 'Mã trên máy này không còn đúng' : 'Máy này chưa đồng bộ'}</b><small>Nhập mã một lần là hai máy tự đồng bộ. Trên máy đang đồng bộ được, mở Trang cá nhân rồi bấm “Xem mã” để lấy mã.</small></div>${inn}${ask}`;
    if (st.code === 'nosess') return `<div><b>☁️ Cần đăng nhập lại</b><small>Phiên đăng nhập đã hết. Tiến độ trên máy vẫn còn.</small></div>${inn}`;
    if (st.code === 'nostore') return `<div><b>☁️ Chưa có kho lưu dữ liệu</b><small>Vào Vercel → Storage, tạo Upstash Redis, nối với trang này rồi Redeploy.</small></div><button class="btn" data-sy="now">Thử lại</button>`;
    return `<div><b>${n ? '👤 ' + esc2(n) : '☁️ Đồng bộ hai máy'}</b><small>${st.busy ? 'Đang đồng bộ…' : esc2(line())}</small>${eye && !n ? `<small>Mã đồng bộ: <code class="sy-c">${esc2(ACC.pass())}</code></small>` : ''}</div>${now}${n ? '<button class="btn" data-ac="open">Tài khoản</button>' : `<button class="btn" data-sy="eye" aria-pressed="${eye}">${eye ? 'Ẩn mã' : 'Xem mã'}</button>`}`;
  }
  const need = () => !sh.off && (!pass() || /^(nostore|nosess)$/.test(st.code) || !!st.err && (st.n || 0) > 2);
  function paint() { document.body.classList.toggle('sy-need', need()); document.querySelectorAll('.sybox').forEach(b => { if (b.contains(document.activeElement) && document.activeElement.id === 'syPass' && document.activeElement.value || b.querySelector('details[open]')) return; const h = inner(); if (b._h !== h) { b._h = h; b.innerHTML = h; } }); }
  const css = document.createElement('style');
  css.textContent = '.sybox{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px 14px;margin:14px 0;padding:12px 16px;border-radius:16px;border:1px solid var(--line,#ddd);background:var(--card,var(--surface,transparent))}.sybox>div:first-child{flex:1;min-width:190px}.sy-c{font:700 16px/1.4 ui-monospace,Consolas,monospace;user-select:all;-webkit-user-select:all;overflow-wrap:anywhere}.sy-d{flex-basis:100%;font-size:14px}.sy-d summary{cursor:pointer;padding:8px 0;min-height:28px}.sy-need .zav{position:relative;overflow:visible}.sy-need .zav::after{content:"!";position:absolute;right:-3px;top:-3px;width:19px;height:19px;border-radius:50%;background:#c8443f;color:#fff;font:800 13px/19px system-ui;text-align:center}.sybox b{display:block;font-size:15px}.sybox small{display:block;font-size:13px;opacity:.75;margin-top:2px}.sy-f{display:flex;gap:8px;flex-wrap:wrap}.sy-f input{width:150px;min-height:42px;padding:8px 12px;border-radius:10px;border:1px solid var(--line,#ccc);background:transparent;color:inherit;font:inherit}@media(max-width:520px){.sybox>.btn,.sy-f{width:100%}.sy-f input{flex:1;width:auto;min-width:0}}';
  document.head.appendChild(css);
  function turnOn() { const i = document.getElementById('syPass'), v = i && i.value.trim(); if (!v) { if (i) i.focus(); return; } if (window.ACC && ACC.name()) return; ACC.setPass(v); st.n = 0; i.value = ''; i.blur(); st.err = st.code = ''; sync(); }
  document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('[data-sy]'); if (!b) return; const a = b.dataset.sy; if (a === 'on') turnOn(); else if (a === 'eye') { eye = !eye; paint(); } else if (a === 'resume') { sh.off = 0; sh.rev = -1; keep(); sync(); } else sync(); });
  document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.id === 'syPass') { e.preventDefault(); turnOn(); } });
  /* rời trang: ghi dấu phần chưa gửi rồi gửi ngay; quay lại trang: hỏi máy chủ ngay */
  const leave = () => { if (!ready() || dead || sh.off) return; clearTimeout(t1); if (dirt && !st.busy) { scan(); keep(); } if (dirt || dirty()) { dirt = true; sync(true); } }, back = () => { seen = Date.now(); if (Date.now() - last > 1500) sync(false, true); };
  document.addEventListener('visibilitychange', () => { if (document.hidden) leave(); else back(); });
  window.addEventListener('pagehide', leave); window.addEventListener('pageshow', e => { if (e.persisted) back(); }); window.addEventListener('focus', back);
  window.addEventListener('online', () => { st.n = 0; sync(); });
  ['pointerdown', 'keydown', 'scroll'].forEach(t => window.addEventListener(t, () => { seen = Date.now(); }, { passive: true, capture: true }));
  /* đang mở trang: đang dùng thì 8 giây hỏi máy chủ một lần, để yên hơn 3 phút thì 1 phút một lần; lỗi thì giãn dần, tối đa 5 phút */
  setInterval(() => {
    if (document.hidden || dead) return; if (late) redraw(); if (st.busy || stopped() || !pass() || navigator.onLine === false) return;
    const gap = st.n ? Math.min(3e5, 8e3 * Math.pow(2, st.n)) : Date.now() - seen < 18e4 ? 8e3 : 6e4; if (Date.now() - last >= gap) sync(false, true);
  }, 2000);

  window.SYNC = { app: APP, pre, wrote, flush, need, text: () => (pass() ? line() : ''), signedIn: () => { Object.assign(sh, { off: 0, rev: -1 }); st.err = st.code = ''; st.n = 0; keep(); dirt = true; sync(); }, box: () => `<div class="sybox">${inner()}</div>`, poke, sync, stop: () => { clearTimeout(t1); sh.off = 1; sh.e = {}; sh.od = {}; sh.pend = {}; sh.rev = -1; keep(); }, _: { sh, scan, merge, extract, st, adopt } };
  if (ready() && idle()) { try { render(); } catch (e) { } }
  sync();
})();
