'use strict';
/* sync.js (v94): đồng bộ tiến độ học giữa điện thoại và máy tính qua /api/sync. Nạp SAU App.js hoặc zh.js.
   Dữ liệu được chia nhỏ thành từng mục (một thẻ, một bài tập, một ngày…), mỗi mục có thời điểm sửa cuối; khi gộp thì mục mới hơn thắng.
   - Thẻ: theo lần ôn gần nhất.  - Điểm ngữ pháp: giữ điểm cao nhất.
   - Số lượt học mỗi ngày: mỗi thiết bị ghi phần của mình, tổng = cộng các thiết bị (nên không bị mất hay đếm trùng).
   Không đồng bộ nội dung bài học (đã có sẵn trên web), giọng đọc và giao diện (riêng từng máy). */
(function () {
  const APP = /chinese/.test(location.pathname) || typeof cid === 'function' ? 'zh' : 'en', LK = 'sync.' + APP, DEVK = 'sync.dev', PK = 'sync.pass';
  const rd = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } }, wr = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } };
  let dev = rd(DEVK, ''); if (!dev) { dev = Math.random().toString(36).slice(2, 10); wr(DEVK, dev); }
  /* sh: e = { mục: [mã băm, thời điểm, cần gửi] }, od = phần học của các thiết bị khác đã cộng vào từng ngày, pend = mục chưa có chỗ để ghi */
  const sh = Object.assign({ rev: -1, e: {}, od: {}, pend: {}, at: 0, off: 0 }, rd(LK, {})), keep = () => wr(LK, sh);
  /* v121: web Trung có thêm Sổ lỗi. Mục Sổ lỗi mà bản cũ từng tải về nhưng chưa biết ghi thì bỏ dấu, tải lại; không để bị hiểu nhầm là đã xoá. */
  if (APP === 'zh' && !sh.enb) { Object.keys(sh.e).forEach(k => { if (k.indexOf('M|enb|') === 0) { delete sh.e[k]; sh.rev = -1; } }); sh.enb = 1; }
  /* v130: thêm hồ sơ cá nhân (S.me), cùng lý do như trên */
  if (!sh.me1) { Object.keys(sh.e).forEach(k => { if (k.indexOf('M|me|') === 0) { delete sh.e[k]; sh.rev = -1; } }); sh.me1 = 1; }
  const st = { busy: false, err: '', code: '' };
  const hash = s => { let h = 5381, g = 52711; for (let i = 0; i < s.length; i++) { const c = s.charCodeAt(i); h = (h * 33) ^ c; g = (g * 31) ^ c; } return (h >>> 0).toString(36) + (g >>> 0).toString(36); };
  const pass = () => rd(PK, '') || (rd('ai.v1', {}).pass || '');
  const into = (o, v) => { Object.keys(o).forEach(k => { delete o[k]; }); Object.assign(o, v); };
  const used = s => !!(s && (s.b > 0 || s.f || s.reps)), when = s => (s && s.f && s.f.last_review) || 1;

  /* ---------- đọc / ghi từng mục trong dữ liệu app ---------- */
  const MAPS = APP === 'zh' ? ['res', 'hw', 'mp', 'match', 'wr', 'rd', 'enb', 'me'] : ['me', 'enb', 'artRead', 'journal', 'dict', 'placed', 'lcRes', 'ltRes', 'spRes', 'writingSubs', 'wDraft', 'shadow', 'ipath', 'iskill', 'rd'];
  const SETS = APP === 'zh' ? ['newPerDay', 'py'] : ['newPerDay', 'newSent', 'sentGoal', 'goalDays'];
  const SKIPD = { plans: 1, msn: 1 };
  /* phần của RIÊNG máy này trong một ngày = số đang hiện − phần máy khác đã cộng vào */
  const own = (cur, oth) => { const o = {}; Object.keys(cur || {}).forEach(k => { if (SKIPD[k]) return; const v = cur[k]; if (typeof v === 'number') { const n = v - ((oth || {})[k] || 0); if (n > 0) o[k] = n; } else if (v && typeof v === 'object' && Object.keys(v).length) o[k] = v; }); return o; };
  const cards = () => {
    const m = new Map(); if (APP === 'zh') return m;
    S.topics.forEach(t => { t.words.forEach(w => { w.srs = w.srs || {}; ['r', 'p'].concat(Object.keys(w.srs)).forEach(k => { m.set('c|' + t.id + '|' + w.w + '|' + k, [w.srs, k]); }); }); (t.sentences || []).forEach(q => { m.set('s|' + t.id + '|' + String(q.vi || q.en).slice(0, 160), [q, 'srs']); }); });
    return m;
  };
  function extract() {
    const o = {};
    if (APP === 'zh') Object.keys(S.cards).forEach(k => { const c = S.cards[k]; if (used(c)) o['c|' + k] = [when(c), c]; });
    else cards().forEach((p, k) => { const c = p[0][p[1]]; if (used(c)) o[k] = [when(c), c]; });
    Object.keys(S.gmRes || {}).forEach(t => Object.keys(S.gmRes[t] || {}).forEach(i => { o['G|' + t + '|' + i] = [1, S.gmRes[t][i]]; }));
    MAPS.forEach(m => Object.keys(S[m] || {}).forEach(k => { const v = S[m][k]; if (v !== undefined && v !== null) o['M|' + m + '|' + k] = [1, v]; }));
    (S.noted || []).forEach(x => { o['N|' + x.w] = [1, x]; });
    SETS.forEach(k => { if (S.settings[k] !== undefined) o['S|' + k] = [1, S.settings[k]]; });
    Object.keys(S.day || {}).forEach(d => { const v = own(S.day[d], sh.od['D|' + d]); if (Object.keys(v).length) o['D|' + d + '|' + dev] = [1, v]; });
    Object.keys(S.log || {}).forEach(d => { const v = own({ n: S.log[d] }, sh.od['L|' + d]); if (v.n) o['L|' + d + '|' + dev] = [1, v]; });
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
  const idle = () => { if (document.getElementById('gko') || document.getElementById('vxo') || document.getElementById('iqo')) return false; const a = document.activeElement; if (a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)) return false; return APP === 'zh' ? ui.view === 'home' || (ui.view === 'cards' && (!ui.cs || !ui.cs.started)) || ui.view === 'lesson' && !ui.ex : ['dash', 'home'].indexOf(ui.view) >= 0 || (ui.view === 'cards' && !ui.cs && !ui.pr); };
  function changed() { trimSession(); save(); if (idle()) { const y = window.scrollY; if (APP === 'zh' && ui.view === 'cards') ui.cs = null; render(); window.scrollTo(0, y); } }

  let t1 = 0, t2 = 0, again = false;
  const ready = () => typeof S !== 'undefined' && typeof ui !== 'undefined';
  async function sync(quit) {
    if (!ready() || sh.off || !pass() || !/^https?:/.test(location.protocol)) return paint();
    if (st.busy) { again = true; return; }
    if (navigator.onLine === false) { scan(); keep(); st.err = 'Đang mất mạng, sẽ tự đồng bộ khi có mạng.'; st.code = 'off'; return paint(); }
    st.busy = true; st.err = st.code = ''; paint(); clearTimeout(t2);
    try {
      if (pending()) changed();
      const cur = scan(), set = {}, sent = {}; let size = 0, more = false;
      Object.keys(sh.e).forEach(k => { const e = sh.e[k]; if (!e[2]) return; if (size > 500000) { more = true; return; } const v = e[0] === 'x' ? null : cur[k] && cur[k][1]; if (v === undefined) return; set[k] = [e[1], v]; sent[k] = e[0]; size += JSON.stringify(v).length + k.length; });
      keep();
      const body = JSON.stringify({ app: APP, rev: sh.rev, set }), ac = new AbortController(), tm = setTimeout(() => ac.abort(), 25000);
      let r, j = {}; try { r = await fetch('/api/sync', { method: 'POST', signal: ac.signal, keepalive: !!quit && body.length < 20000, headers: { 'content-type': 'application/json', 'x-passcode': pass() }, body }); } catch (e) { throw Object.assign(new Error('Không kết nối được máy chủ, sẽ tự thử lại.'), { code: 'net' }); } finally { clearTimeout(tm); }
      try { j = await r.json(); } catch (e) { }
      if (!r.ok) throw Object.assign(new Error(j.error || (r.status === 404 ? 'Máy chủ chưa có /api/sync.' : 'Lỗi ' + r.status)), { code: j.code || String(r.status) });
      Object.keys(sent).forEach(k => { const e = sh.e[k]; if (e && e[0] === sent[k]) e[2] = 0; });
      if (j.all && merge(j.all)) changed();
      sh.rev = j.rev; sh.at = Date.now(); scan(); keep();
      if (more || Object.keys(sh.e).some(k => sh.e[k][2])) again = true;
      st.n = 0;
    } catch (e) { st.err = e.message; st.code = e.code || 'x'; st.n = (st.n || 0) + 1; again = false; keep(); }
    st.busy = false; paint();
    if (again) { again = false; clearTimeout(t2); t2 = setTimeout(sync, 1500); }
  }
  /* save() của app gọi hàm này: ghi thời điểm sửa ngay (kể cả khi mất mạng), rồi gửi sau vài giây */
  function poke() { if (sh.off) return; clearTimeout(t1); t1 = setTimeout(() => { if (st.busy || !ready()) return; scan(); keep(); }, 800); if (!st.busy && pass() && st.code !== 'badpass' && st.code !== 'nostore') { clearTimeout(t2); t2 = setTimeout(sync, 6000); } }

  /* ---------- khung hiển thị ---------- */
  const esc2 = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const p2 = n => String(n).padStart(2, '0'), ago = t => { const d = new Date(t), n = new Date(); return p2(d.getHours()) + ':' + p2(d.getMinutes()) + (d.toDateString() === n.toDateString() ? '' : ' ngày ' + d.getDate() + '/' + (d.getMonth() + 1)); };
  function inner() {
    const ask = `<div class="sy-f"><input type="password" id="syPass" placeholder="Mã bí mật" aria-label="Mã bí mật" autocomplete="off"><button class="btn pri" data-sy="on">Bật đồng bộ</button></div>`;
    if (sh.off) return `<div><b>☁️ Đồng bộ đang tắt trên máy này</b><small>Bật lại thì dữ liệu của máy khác sẽ được tải về.</small></div><button class="btn" data-sy="resume">Bật lại</button>`;
    if (!pass()) return `<div><b>☁️ Đồng bộ điện thoại và máy tính</b><small>Nhập cùng một mã bí mật (mã của Trợ lý AI) trên cả hai máy.</small></div>${ask}`;
    if (st.code === 'badpass') return `<div><b>☁️ Mã bí mật chưa đúng</b><small>Nhập lại mã đang dùng cho Trợ lý AI.</small></div>${ask}`;
    if (st.code === 'nostore') return `<div><b>☁️ Chưa có kho lưu dữ liệu</b><small>Vào Vercel → Storage, tạo Upstash Redis, nối với trang này rồi Redeploy.</small></div><button class="btn" data-sy="now">Thử lại</button>`;
    return `<div><b>☁️ ${st.busy ? 'Đang đồng bộ…' : st.err ? 'Chưa đồng bộ được' : 'Đã đồng bộ'}</b><small>${st.err ? esc2(st.err) : sh.at ? 'Lần cuối lúc ' + ago(sh.at) : 'Đang chuẩn bị…'}</small></div><button class="btn" data-sy="now" ${st.busy ? 'disabled' : ''}>Đồng bộ ngay</button>`;
  }
  function paint() { document.querySelectorAll('.sybox').forEach(b => { if (b.contains(document.activeElement) && document.activeElement.id === 'syPass' && document.activeElement.value) return; b.innerHTML = inner(); }); }
  const css = document.createElement('style');
  css.textContent = '.sybox{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px 14px;margin:14px 0;padding:12px 16px;border-radius:16px;border:1px solid var(--line,#ddd);background:var(--card,var(--surface,transparent))}.sybox>div:first-child{flex:1;min-width:190px}.sybox b{display:block;font-size:15px}.sybox small{display:block;font-size:13px;opacity:.75;margin-top:2px}.sy-f{display:flex;gap:8px;flex-wrap:wrap}.sy-f input{width:150px;min-height:42px;padding:8px 12px;border-radius:10px;border:1px solid var(--line,#ccc);background:transparent;color:inherit;font:inherit}@media(max-width:520px){.sybox>.btn,.sy-f{width:100%}.sy-f input{flex:1;width:auto;min-width:0}}';
  document.head.appendChild(css);
  function turnOn() { const i = document.getElementById('syPass'), v = i && i.value.trim(); if (!v) { if (i) i.focus(); return; } wr(PK, v); i.value = ''; i.blur(); st.err = st.code = ''; sync(); }
  document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('[data-sy]'); if (!b) return; const a = b.dataset.sy; if (a === 'on') turnOn(); else if (a === 'resume') { sh.off = 0; sh.rev = -1; keep(); sync(); } else sync(); });
  document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.id === 'syPass') { e.preventDefault(); turnOn(); } });
  document.addEventListener('visibilitychange', () => { if (document.hidden) { if (!stale) sync(true); } else if (!fresh()) sync(); });
  window.addEventListener('online', () => sync());
  /* cùng app mở ở hai tab: tab kia vừa lưu thì tab này tải lại trước khi dùng tiếp, để không ghi đè bằng dữ liệu cũ */
  let stale = false; const fresh = () => { if (!stale || document.hidden) return false; if (!idle()) { stale = false; return false; } st.busy = true; location.reload(); return true; };
  window.addEventListener('storage', e => { if (e.key === (APP === 'zh' ? 'zh.v1' : 'len-trinh.v3')) stale = true; }); window.addEventListener('focus', fresh);
  setInterval(() => { if (!document.hidden && !stale && !st.busy && st.code !== 'badpass' && st.code !== 'nostore' && (st.n || 0) < 5) sync(); }, 120000);

  window.SYNC = { box: () => `<div class="sybox">${inner()}</div>`, poke, sync, stop: () => { sh.off = 1; sh.e = {}; sh.od = {}; sh.pend = {}; sh.rev = -1; keep(); }, _: { sh, scan, merge, extract, st } };
  if (ready() && idle()) { try { render(); } catch (e) { } }
  setTimeout(sync, 1200);
})();
