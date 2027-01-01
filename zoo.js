'use strict';
/* zoo.js (v130): bài tập kiểu trò chơi, linh vật của từng chủ đề, vườn thú và trang cá nhân. Dùng chung cho web Anh và web Trung.
   - Không đổi câu hỏi hay cách chấm: chỉ vẽ thêm cảnh trò chơi phía trên câu hỏi và hiện ô hướng dẫn trước khi bắt đầu.
   - Học hết từ + làm đủ các dạng bài (mỗi dạng một lần cho cả chủ đề) = nhốt được linh vật. Để 7 ngày không học tới (và có từ 3 từ đến hạn), hoặc sai đủ số khóa thì nó xổng.
   Dữ liệu nằm trong S.gmRes nên tự đồng bộ. Kho này luôn giữ số LỚN hơn, nên mọi trạng thái được ghi là phút*10 + trạng thái:
     zoo[chủ đề] 1 nhốt, 2 xổng vì trả lời sai, 3 xổng vì bỏ lâu · zb-<chủ đề>[từ] 1 đang bẻ khóa, 0 đã sửa · zq-<chủ đề>[dạng@bài] = 1 đã làm · zt[chủ đề] phút học gần nhất
   Hồ sơ cá nhân: localStorage 'eco.me' (chung hai web) và S.me.p (để đồng bộ). Nạp SAU trail.js, TRƯỚC sync.js và keep.js. */
(function () {
  if (typeof S === 'undefined' || typeof VIEWS === 'undefined' || !window.ZART || !window.TRAIL) return;
  const D = document, ZH = !D.getElementById('nav'), app = D.getElementById('app'), APP = ZH ? 'zh' : 'en', IDLE = 7, DUE = 3;
  const H = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const rd = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } }, wr = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } };
  const min = () => Math.floor(Date.now() / 6e4), rec = t => { const g = S.gmRes = S.gmRes || {}; return g[t] = g[t] || {}; }, peek = t => (S.gmRes || {})[t] || {};
  const stamp = (t, k, s) => { const r = rec(t), old = +r[k] || 0; let v = min() * 10 + s; if (v <= old) v = (Math.floor(old / 10) + 1) * 10 + s; r[k] = v; };

  /* ---------- hồ sơ ---------- */
  const ME0 = { n: '', av: ZH ? 'panda' : 'fox', m: '', g: '', ex: '', lock: 3, skin: 1, at: 0 };
  function me() { const a = rd('eco.me', null), b = S.me && S.me.p; if (b && (!a || (b.at || 0) > (a.at || 0))) { wr('eco.me', b); return Object.assign({}, ME0, b); } if (a && a.at && (!b || a.at > (b.at || 0))) { S.me = S.me || {}; S.me.p = a; } return Object.assign({}, ME0, a || {}); }
  function setMe(o) { const m = Object.assign(me(), o, { at: Date.now() }); wr('eco.me', m); S.me = S.me || {}; S.me.p = m; save(); }
  const locks = () => +me().lock || 3, skin = () => !!me().skin;
  const FILE = { fox: 'fox.svg', panda: 'panda.svg', badger: 'badger.svg' }, face = id => FILE[id] ? `<img src="${FILE[id]}" alt="">` : ZART.svg(id);
  const hero = () => (window.WINTER || D.documentElement.dataset.season === 'winter') && D.documentElement.dataset.season === 'winter' ? 'winter/' + (ZH ? 'panda' : 'fox') + '.svg' : ZH ? 'panda.svg' : 'fox.svg';

  /* ---------- chủ đề, từ, bài ---------- */
  const listOf = t => (ZH ? t.vocab : t.words) || [], all = () => (ZH ? S.lessons.slice().sort((a, b) => a.no - b.no) : S.topics).filter(t => listOf(t).length), find = id => (ZH ? S.lessons : S.topics).find(t => t.id === id);
  const key = w => String(ZH ? w.h : w.w).replace(/\|/g, '/'), srs = (t, w) => ZH ? card(cid(t, w)) : (w.srs || {}).r, fresh = (t, w) => ZH ? notYet(srs(t, w)) : notYet(w);
  const nameT = t => ZH ? 'Buổi ' + t.no + ' · ' + (t.viTitle || t.title) : t.name, Info = id => ZART.info(id), full = id => { const z = Info(id); return z.sp + ' ' + z.nm; };

  /* ---------- các dạng bài phải làm ---------- */
  const SC = { arena: ['⚔️', 'Đấu trường tuyết'], net: ['🕸️', 'Giăng lưới'], track: ['👣', 'Lần theo dấu chân'], wall: ['🧱', 'Xây tường vây'], bridge: ['🌉', 'Bắc cầu qua suối'], bait: ['🥕', 'Nhử vào bẫy'] };
  const KD = ZH ? { 'vx:mc': ['arena', '🔘', 'Trắc nghiệm từ vựng'], match: ['net', '🔗', 'Tìm cặp'], listen: ['track', '🎧', 'Nghe nhanh'], 'vx:tr': ['wall', '✍️', 'Gõ và xếp chữ'], 'vx:dt': ['bridge', '⌨️', 'Nghe chính tả'], 'vx:cx': ['bait', '💬', 'Câu và ngữ cảnh'] }
    : { mem: ['arena', '🧠', 'Trắc nghiệm nhớ từ', 1], build: ['wall', '🧩', 'Đặt câu', 1], part: ['net', '🎯', 'Chọn tiểu từ đúng', 1], fill: ['bait', '✏️', 'Điền từ vào câu', 1], quiz: ['arena', '✏️', 'Trắc nghiệm trộn'], collo: ['bridge', '🧲', 'Chọn từ đi đúng cụm'], match: ['net', '🔗', 'Tìm cặp'], listen: ['track', '🎧', 'Nghe từ vựng'], write: ['wall', '✍️', 'Dịch nghĩa / Điền từ'], cloze: ['bait', '🧩', 'Điền đoạn văn', 2], speed: ['track', '⚡', 'Nước rút 60 giây', 2] };
  const kindsOf = id => Object.keys(KD).filter(k => KD[k][3] !== 2 && (ZH || !(k === 'collo' && !/^co-/.test(id)) && !(k === 'part' && !/^pv-/.test(id)) && !(k === 'fill' && /^(pv|co)-/.test(id))));
  let memo = {}; const forget = () => { memo = {}; };
  function units(t) {
    const P = TRAIL.parts(t), n = P.length, q = peek('zq-' + t.id), out = [];
    kindsOf(t.id).forEach(k => {
      const vb = !ZH && KD[k][3] === 1; let whole = !!q[k + '@a'];
      if (vb) { if (!window.VB) return; const s = VB.stat(t, k); if (!s.n) return; whole = s.d >= s.n; }
      /* v139: mỗi dạng chỉ cần làm một lần cho cả chủ đề. Ai đã làm đủ dạng đó ở mọi bài nhỏ (bản cũ) vẫn được tính. */
      let d = whole, part = null;
      if (!d && n > 1) d = P.every((ws, i) => { if (q[k + '@' + (i + 1)]) return true; if (!vb) return false; const s = VB.stat(Object.assign({}, t, { words: ws, all: t.words, sid: t.id + '#' + (i + 1) }), k); return !s.n || s.d >= s.n; });
      if (vb && !d) part = VB.stat(t, k);
      out.push({ k, i: null, d, part });
    });
    return out;
  }
  function prog(id) {
    if (memo[id]) return memo[id]; const t = find(id), ws = listOf(t), w = ws.filter(x => !fresh(t, x)).length, U = units(t), u = U.filter(x => x.d).length;
    return memo[id] = { w, wn: ws.length, u, un: U.length, U, full: w === ws.length && u === U.length, p: Math.min(w === ws.length && u === U.length ? 100 : 99, Math.round(50 * w / ws.length + 50 * (U.length ? u / U.length : 1))) };
  }

  /* ---------- trạng thái của linh vật ---------- */
  const st = id => { const v = +peek('zoo')[id] || 0; return { s: v % 10, at: Math.floor(v / 10) }; };
  const broken = id => { const b = peek('zb-' + id), a = st(id).at; return Object.keys(b).filter(k => b[k] % 10 === 1 && Math.floor(b[k] / 10) >= a); };
  const dueW = t => { const now = Date.now(); return listOf(t).filter(w => { const c = srs(t, w); return c && !fresh(t, w) && +c.due <= now; }); };
  function lastAct(t) { let m = Math.max(st(t.id).at, +peek('zt')[t.id] || 0) * 6e4; listOf(t).forEach(w => { const c = srs(t, w), r = c && c.f && +new Date(c.f.last_review || 0); if (r > m) m = r; }); return m; }
  const idle = t => Math.floor((Date.now() - lastAct(t)) / 864e5);
  /* có bật đồng bộ thì chỉ cho xổng vì bỏ lâu khi vừa lấy xong dữ liệu của máy kia */
  const synced = () => { try { const x = SYNC._, pass = window.ACC && ACC.has(); return !pass || x.sh.off || Date.now() - x.sh.at < 9e5 || !!x.st.err; } catch (e) { return true; } };
  function neglect() { if (!synced()) return []; const out = []; all().forEach(t => { if (st(t.id).s === 1 && idle(t) >= IDLE && dueW(t).length >= DUE) { stamp('zoo', t.id, 3); out.push(t.id); } }); if (out.length) { save(); sum(); } return out; }
  const touch = id => { if (min() - (+peek('zt')[id] || 0) > 30) rec('zt')[id] = min(); };
  const sum = () => { const o = {}; let k = 0, n = 0; all().forEach(t => { const p = prog(t.id); o[t.id] = [st(t.id).s, p.p]; k += p.w; n += p.wn; }); wr('zoo.sum.' + APP, { at: Date.now(), z: o, k, n }); };
  const other = () => rd('zoo.sum.' + (ZH ? 'en' : 'zh'), null);
  const escN = () => { const z = peek('zoo'); return Object.keys(z).filter(k => z[k] % 10 > 1 && find(k)).length; };

  function ans(id, w, ok) {
    const t = find(id); if (!t || !w) return; touch(id); if (st(id).s !== 1) return; w = String(w).replace(/\|/g, '/');
    const B = broken(id), had = B.includes(w);
    if (ok) { if (had) { stamp('zb-' + id, w, 0); save(); tip(`🔒 Trả lời đúng “${w}”: đã gắn lại 1 khóa cho ${full(id)}.`); } return; }
    if (had) return; stamp('zb-' + id, w, 1); const n = locks() - B.length - 1;
    if (n > 0) tip(`⚠️ ${full(id)} vừa bẻ 1 khóa vì bạn sai “${w}”. Còn ${n} khóa. Trả lời đúng lại từ này để gắn khóa.`);
    else { stamp('zoo', id, 2); tip(`🚨 ${full(id)} đã xổng chuồng! Vào Vườn thú để bắt lại.`, 1); sum(); }
    save();
  }
  function unit(k, sid) {
    if (!KD[k] || !sid || sid === 'all') return; const [id, i] = sid.split('#'); if (!find(id)) return; touch(id); const q = rec('zq-' + id), f = k + '@' + (i || 'a'); if (!q[f]) { q[f] = 1; save(); } check(id);
  }
  let ct = 0; const wait = new Set();
  function check(id) { wait.add(id); clearTimeout(ct); ct = setTimeout(() => { forget(); wait.forEach(x => { if (find(x) && !st(x).s && prog(x).full) { stamp('zoo', x, 1); save(); win(x); } }); wait.clear(); sum(); }, 350); }

  /* ---------- nối vào các chỗ chấm điểm có sẵn ---------- */
  if (ZH) {
    const md = markDone; markDone = function (k, l) { md(k, l); try { const f = byL(k, l).split('@'); unit(f[0], f[1]); } catch (e) { console.error(e); } };
    const gr = grade; grade = function (g) { const C = ui.cs, id = C && !C.prac && C.flip && C.cur; gr(g); const f = id && findW(id); if (f) { ans(f.l.id, f.w.h, g > 1); check(f.l.id); } };
    if (typeof errWord === 'function') { const ew = errWord; errWord = function (q, ok) { ew(q, ok); const f = q && q.it && !q.mk && findW(q.it.id); if (f) ans(f.l.id, f.w.h, ok); }; }
  } else {
    const ag = applyGrade; applyGrade = function (s, g, kind, p) { ag(s, g, kind, p); if (kind === 'sent') return; for (const t of S.topics) { const w = t.words.find(w => w.srs && (w.srs.r === s || w.srs.p === s)); if (w) { ans(t.id, w.w, g > 1); check(t.id); break; } } };
    if (window.IELTS && IELTS.res) { const ir = IELTS.res; IELTS.res = function (m, q, u, ok) { const r = ir.apply(this, arguments), f = m && String(m.ref || ''), i = f ? f.indexOf('|') : -1; if (m && m.src === 'vx' && i > 0) ans(f.slice(0, i), f.slice(i + 1), ok); return r; }; }
  }

  /* ---------- cảnh trò chơi trên đầu câu hỏi ---------- */
  const SAY = {
    arena: ['Ném trúng!', x => x + ' né được rồi!'], net: ['Thêm một mắt lưới!', x => x + ' giật tuột một mắt lưới!'], track: ['Tới gần hơn một đoạn!', x => 'Mất dấu, ' + x + ' lẩn đi mất!'],
    wall: ['Thêm một viên gạch!', x => x + ' húc bay viên gạch!'], bridge: ['Thêm một tấm ván!', () => 'Ván trôi mất rồi!'], bait: ['Nó đang tiến tới bẫy!', x => x + ' nghi ngờ, đứng lại!']
  };
  const BRICK = 10, wood = (n, on, last) => Array.from({ length: n }, (_, i) => `<i class="${i < on ? 'y' : ''}${last && i === on - 1 ? ' nw' : ''}"></i>`).join('');
  function stage(kind, id, o) {
    const sc = kind, z = Info(id), r = Math.max(0, Math.min(1, o.r || 0)), a = Math.max(0, Math.min(1, o.pr == null ? r : o.pr)), last = o.last, X = (f, t) => `--a:${(f + (t - f) * a).toFixed(1)}%;--b:${(f + (t - f) * r).toFixed(1)}%`;
    const hx = sc === 'track' ? X(2, 50) : sc === 'bridge' ? X(2, 58) : X(3, 3), mx = sc === 'bait' ? X(4, 48) : X(4, 4), on = Math.round(r * (sc === 'wall' ? BRICK : 8));
    const mid = sc === 'arena' ? (last ? '<b class="zs-ball"></b>' : '') : sc === 'net' ? '' : sc === 'track' ? `<span class="zs-foot">${wood(8, on)}</span>` : sc === 'wall' ? `<span class="zs-wall">${wood(BRICK, on, last)}</span>` : sc === 'bridge' ? `<span class="zs-river"></span><span class="zs-plk">${wood(8, on, last)}</span>` : '<span class="zs-trap"></span>';
    const msg = o.msg || (last === true ? SAY[sc][0] : last === false ? SAY[sc][1](z.sp) : o.idle || 'Đối thủ: ' + z.sp + ' ' + z.nm);
    return `<div class="zsg zg-${sc}${last === true ? ' hit' : last === false ? ' mis' : ''}${o.end ? ' fin' : ''}" aria-hidden="${o.end || o.idle ? 'false' : 'true'}"><div class="zs-sc"><svg class="zs-bg" viewBox="0 0 400 110" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path class="h1" d="M0 74Q70 40 160 70T330 58 400 66V110H0z"/><path class="tr" d="M40 72l10-26 10 26zM350 66l9-24 9 24zM322 70l7-18 7 18z"/><path class="h2" d="M0 88Q110 72 220 84T400 82V110H0z"/></svg>
      ${mid}<img class="zs-h" style="${hx}" src="${hero()}" alt=""><span class="zs-m" style="${mx}">${ZART.svg(id)}${sc === 'net' ? `<svg class="zs-net" viewBox="0 0 60 60" style="clip-path:inset(0 0 ${Math.round(100 - r * 100)}% 0)" aria-hidden="true"><path d="M0 0L60 60M15 0l45 45M30 0l30 30M45 0l15 15M0 15l45 45M0 30l30 30M0 45l15 15M60 0L0 60M45 0L0 45M30 0L0 30M15 0L0 15M60 15L15 60M60 30L30 60M60 45L45 60"/></svg>` : ''}</span></div>
      <div class="zs-b"><b>${SC[sc][0]} ${SC[sc][1]}</b>${o.combo > 1 ? `<em>🔥 ${o.combo} câu liền</em>` : ''}<span class="zs-t">${H(msg)}</span><span class="zs-hp" title="Sức còn lại trong lượt này"><i style="--a:${Math.round(100 - a * 100)}%;--b:${Math.round(100 - r * 100)}%"></i></span></div></div>`;
  }
  const endMsg = (id, r) => { const s = st(id).s, z = Info(id); if (s === 1) return `Xong lượt. ${z.sp} vẫn ở yên trong chuồng.`; forget(); const p = find(id) ? prog(id).p : 0; return (r >= .6 ? 'Thắng lượt này! ' : 'Xong lượt này. ') + (s > 1 ? z.sp + ' đang xổng, vào Vườn thú để bắt lại.' : p === 100 ? z.sp + ' đã kiệt sức!' : z.sp + ' còn ' + (100 - p) + '% sức.'); };

  /* bài tập mở phủ màn hình (vx.js gọi sau mỗi lần vẽ) */
  const vxK = O => O.zhunt ? 'arena' : O.zsec ? (KD[O.zsec] || [])[0] : O.zmode ? (KD[O.zmode.split('@')[0]] || [])[0] : '';
  function vx(V) {
    if (!V || !V.opt) return; const O = V.opt, sc = V._zk || vxK(O); if (!sc) return; const n = V.qs.length, q = V.qs[V.i], end = !q, id = O.zhunt || (q || V.qs[0]).it.grp;
    if (V.checked && V._zi !== V.i) { V._zi = V.i; V._zc = V.ok ? (V._zc || 0) + 1 : 0; }
    let msg = ''; if (end && !V._zd) {
      V._zd = 1; if (O.zhunt) { const bad = new Set(V.wrong.map(x => x.it.id)).size, ok = bad < locks(); V._zm = ok ? `Bắt được rồi! ${full(id)} về lại chuồng.` : `Sai ${bad} từ nên nó chạy thoát. Cần sai ít hơn ${locks()} từ.`; delete O.zhunt; O.zmode = O.zmode || ''; O.zsec = '_'; V._zk = 'arena'; if (ok) { catchBack(id); } }
      else if (!ZH && O.zsec) unit(O.zsec, O.zsid);
    }
    if (!skin() && !V._zm) return; const box = D.querySelector('#vxo .vx-w'), at = box && (box.querySelector('.vx-bar') || box.querySelector('.vx-top')); if (!at) return;
    const last = V.checked ? V.ok : null, r = V.score / n; at.insertAdjacentHTML('afterend', stage(V._zk || sc, id, { r, pr: last ? (V.score - 1) / n : r, last, combo: V.checked ? V._zc : 0, end, msg: end ? V._zm || endMsg(id, r) : '', idle: O.zhunt ? 'Bắt lại ' + full(id) + ': sai ít hơn ' + locks() + ' từ' : '' }));
  }
  function catchBack(id) { broken(id).forEach(w => stamp('zb-' + id, w, 0)); stamp('zoo', id, 1); rec('zt')[id] = min(); save(); forget(); sum(); setTimeout(() => win(id, 1), 500); }

  /* bài tập nằm trong trang: chèn cảnh sau mỗi lần vẽ lại */
  const $ = s => app.querySelector(s); let prev = { k: '', r: 0, ok: 0, bad: 0, c: 0 };
  function live() { /* đang ở dạng nào, tiến độ ra sao */
    if (ZH) {
      const l = curL(); if (!l) return null; const v = ui.view, k = v === 'vx' ? 'vx:' + (ui.vm || 'mc') : v; if (!KD[k]) return null; const o = { k, id: l.id, at: $('.zvmain h1') };
      if (v === 'match' && ui.mt) { const T = ui.mt, ok = Object.keys(T.ok).length; return Object.assign(o, { run: !T.done, end: T.done, r: T.done ? 1 : ok / T.total, ok, bad: T.err, at: T.done ? o.at : $('.zvmain .row.small.muted') }); }
      if (v === 'listen' && ui.ln) { const L = ui.ln, tot = L.kind === 'bingo' ? L.tot || 9 : L.kind === 'tf' ? L.items.length : L.rounds, ok = L.kind === 'bingo' ? tot - L.queue.length : L.score, bad = L.kind === 'bingo' ? L.err : L.kind === 'tf' ? L.i + (L.ans == null ? 0 : 1) - L.score : 3 - L.lives; return Object.assign(o, { run: !L.done, end: L.done, r: ok / tot, ok, bad, at: L.done ? o.at : $('.zvmain .row.small.muted') }); }
      return o;
    }
    const P = ui.tp; if (ui.view !== 'tp' || !P || !KD[P.sec]) return null; const o = { k: P.sec, id: P.id, at: $('section.panel h2') };
    if (P.sec === 'match' && P.m) { const M = P.m, ok = M.rounds.reduce((a, x) => a + x.ok.length, 0); return Object.assign(o, { run: !M.end, end: M.end, r: ok / M.total, ok, bad: M.miss }); }
    if (P.sec === 'cloze' && P.c) { const C = P.c, n = C.items.length, f = Object.keys(C.fill).length, ok = C.done ? C.items.filter((x, k) => C.fill[k] !== undefined && C.bank[C.fill[k]].toLowerCase() === x.ans.toLowerCase()).length : f; return Object.assign(o, { run: !C.done, end: C.done, r: ok / n, ok, bad: 0 }); }
    if (P.sec === 'speed' && P.z) { const Z = P.z; return Object.assign(o, { run: !Z.end, end: Z.end, r: Math.min(1, Z.ok / 15), ok: Z.ok, bad: Z.bad.length }); }
    if (P.vb && KD[P.sec][3] === 1) { const v = P.vb, n = v.L.length, dn = v.end ? n : n - new Set(v.Q).size + (v.chk && v.ok ? 1 : 0), top = $('.vb-top'); return Object.assign(o, { run: !v.end, end: !!v.end, r: dn / n, ok: dn, bad: 0, last: v.chk ? !!v.ok : null, at: top || o.at }); }
    return o;
  }
  const doneOnce = new WeakSet();
  function ended() { /* web Anh: báo đã làm xong một dạng */
    const P = ui.tp; if (ZH || ui.view !== 'tp' || !P) return; const M = P.m, v = P.vb; if (M && !M.end && !M._sid) M._sid = LES.sid(P.id);
    if (M && M.end && !doneOnce.has(M)) { doneOnce.add(M); unit('match', M._sid || LES.sid(P.id)); } if (v && v.end && !doneOnce.has(v)) { doneOnce.add(v); touch(P.id); check(P.id); }
  }
  function after() {
    ended(); homeCard(); chip(); if (!skin()) return;
    app.querySelectorAll(ZH ? '.zvnav button[data-go],.pr-g button[data-go]' : '.tpnav button[data-s],.pr-g button[data-s]').forEach(b => {
      const k = ZH ? b.dataset.go + (b.dataset.vm ? ':' + b.dataset.vm : '') : b.dataset.s, x = KD[k]; if (!x || b.querySelector('.zq-t')) return; const p = ZH ? b.querySelector('span') : b.querySelector('span + span') || b.querySelector('b'); if (p) p.insertAdjacentHTML('beforeend', `<em class="zq-t">${SC[x[0]][0]} ${SC[x[0]][1]}</em>`);
    });
    const c = live(); if (!c || !c.at || $('.zsg')) return; const sc = KD[c.k][0]; let o;
    if (!c.run && !c.end) { prev = { k: '', r: 0, ok: 0, bad: 0, c: 0 }; const s = st(c.id).s; o = { r: 0, idle: s === 1 ? full(c.id) + ' đang ở trong chuồng. Ôn để giữ khóa.' : s > 1 ? full(c.id) + ' đang xổng chuồng!' : 'Đối thủ: ' + full(c.id) + ', còn ' + (100 - prog(c.id).p) + '% sức' }; }
    else {
      if (prev.k !== c.k) prev = { k: c.k, r: c.r, ok: c.ok, bad: c.bad, c: 0 }; let last = c.last !== undefined ? c.last : c.ok > prev.ok ? true : c.bad > prev.bad ? false : null; if (c.end) last = null;
      if (c.ok > prev.ok) prev.c++; else if (last === false) prev.c = 0;
      o = { r: c.r, pr: prev.r, last, combo: last ? prev.c : 0, end: c.end, msg: c.end ? endMsg(c.id, c.r) : '' }; prev.r = c.r; prev.ok = c.ok; prev.bad = c.bad;
    }
    c.at.insertAdjacentHTML(c.at.matches('.row') ? 'beforebegin' : 'afterend', stage(sc, c.id, o));
  }

  /* ---------- ô hướng dẫn, luôn hiện trước khi bắt đầu ---------- */
  const HOW = {
    'vx:mc': 'Đọc từ rồi chạm vào đáp án đúng: nghĩa, chữ Hán hoặc pinyin.', match: ZH ? 'Chạm một ô bên trái, rồi chạm ô bên phải khớp với nó.' : 'Chạm một từ bên trái, rồi chạm nghĩa đúng ở bên phải.', listen: ZH ? 'Nghe rồi chạm ô đúng. Bấm nút loa để nghe lại.' : 'Nghe phát âm rồi chọn hoặc gõ lại từ nghe được.',
    'vx:tr': 'Gõ chữ Hán theo nghĩa, hoặc chạm các chữ theo đúng thứ tự.', 'vx:dt': 'Nghe rồi gõ hoặc xếp lại đúng điều vừa nghe.', 'vx:cx': 'Xếp câu, xem bản dịch đúng hay sai, và tự đặt câu.',
    mem: 'Mỗi từ gặp lại 3 lần theo 3 kiểu hỏi. Chạm vào đáp án đúng.', build: 'Đọc nghĩa tiếng Việt, chạm các ô từ để ghép thành câu tiếng Anh.', part: 'Chọn tiểu từ đúng (in, out, on, off…) cho cụm động từ.', fill: 'Đọc câu và chọn từ hợp với chỗ trống.',
    quiz: 'Trả lời câu hỏi trộn nhiều dạng: chọn nghĩa, điền từ, đúng/sai.', collo: 'Chọn từ đi đúng với cụm đang khuyết.', write: 'Nhìn nghĩa gõ lại từ, điền từ vào câu, xếp lại chữ cái.', cloze: 'Chạm một từ trong ngân hàng, rồi chạm chỗ trống hợp với nó. Xong thì bấm kiểm tra.', speed: 'Hiện nghĩa, bạn gõ từ tiếng Anh rồi Enter. Làm được càng nhiều trong 60 giây càng tốt.'
  };
  const RULE = {
    arena: ['Đúng thì bạn ném trúng tuyết, thanh sức của đối thủ tụt xuống.', 'Sai thì đối thủ né được, thanh sức giữ nguyên.'], net: ['Đúng thì tấm lưới phủ xuống thêm một đoạn.', 'Sai thì con vật giằng lưới ra, lưới không phủ thêm.'], track: ['Đúng thì bạn tiến thêm một bước trên dấu chân.', 'Sai thì mất dấu, bạn đứng yên tại chỗ.'],
    wall: ['Đúng thì tường vây có thêm gạch.', 'Sai thì gạch bị húc bay, tường không cao thêm.'], bridge: ['Đúng thì cầu có thêm ván và bạn bước tới.', 'Sai thì ván trôi mất, bạn phải chờ câu sau.'], bait: ['Đúng thì con vật tiến gần tới bẫy.', 'Sai thì nó nghi ngờ và đứng lại.']
  };
  const dlg = (h, cls) => { shut(); const e = D.createElement('div'); e.id = 'zom'; e.className = 'zm ' + (cls || ''); e.setAttribute('role', 'dialog'); e.setAttribute('aria-modal', 'true'); e.innerHTML = `<div class="zm-c">${h}</div>`; D.body.appendChild(e); const b = e.querySelector('.zb.p') || e.querySelector('button'); if (b) b.focus({ preventScroll: true }); return e; };
  let onGo = null; const shut = () => { const e = D.getElementById('zom'); if (e) e.remove(); onGo = null; };
  const X = '<button type="button" class="zm-x" data-zo="shut" aria-label="Đóng">✕</button>';
  function guide(k, id, go, hunt) {
    const sc = hunt ? 'arena' : KD[k][0], s = st(id).s, z = Info(id);
    dlg(`${X}<h2>📖 Hướng dẫn chơi</h2><p class="zm-s">${hunt ? '🎯 Bắt lại ' + H(full(id)) : SC[sc][0] + ' ' + SC[sc][1] + ' · ' + KD[k][2]}</p>${stage(sc, id, { r: .5, idle: 'Đối thủ: ' + full(id) })}<ol class="zm-l"><li><i>1</i><span><b>Việc cần làm.</b> ${hunt ? 'Trả lời các câu hỏi về những từ bạn đã quên hoặc sai.' : HOW[k]}</span></li><li><i>2</i><span><b>Trả lời đúng.</b> ${RULE[sc][0]}</span></li><li><i>3</i><span><b>Trả lời sai.</b> ${RULE[sc][1]}</span></li></ol><p class="zm-n">${hunt ? `Sai ít hơn <b>${locks()} từ</b> thì ${z.sp} về lại chuồng.` : s === 1 ? `${z.sp} đang bị nhốt: mỗi từ sai làm hỏng 1 khóa, hỏng đủ ${locks()} khóa thì nó xổng.` : s > 1 ? `${z.sp} đang xổng. Muốn bắt lại thì vào Vườn thú, bấm “Bắt lại”.` : `Học hết từ và làm đủ các dạng bài thì nhốt được ${z.sp}.`}</p><button type="button" class="zb p" data-zo="start">Đã hiểu, bắt đầu!</button>`, 'gd'); onGo = go;
  }
  let pass = false;
  D.addEventListener('click', e => {
    if (pass || !skin() || !e.target.closest) return; let k = '', id = '';
    if (ZH) { const b = e.target.closest('[data-zv="vxgo"],[data-mt="start"],[data-ln="start"]'); if (!b || ui.ln && b.dataset.ln) return; k = b.dataset.zv ? 'vx:' + (ui.vm || 'mc') : b.dataset.mt ? 'match' : 'listen'; id = (curL() || {}).id; }
    else { const b = e.target.closest('[data-act]'), a = b && b.dataset.act, P = ui.tp; if (!P || !/^(tpStart|tpMatch|tpCloze|tpSpeed|vbOpen)$/.test(a || '') || a === 'tpMatch' && P.m || a === 'tpCloze' && P.c || a === 'tpSpeed' && P.z || a === 'vbOpen' && P.vb) return; k = a === 'vbOpen' ? b.dataset.k : P.sec; id = P.id; }
    if (!KD[k] || !find(id)) return; const b = e.target.closest('button'); if (!b || b.disabled) return; e.preventDefault(); e.stopImmediatePropagation();
    guide(k, id, () => { pass = true; try { b.click(); } finally { pass = false; } });
  }, true);

  /* ---------- bắt lại ---------- */
  function hunt(id) {
    const t = find(id); if (!t || !window.VX) return; const cidOf = w => ZH ? cid(t, w) : t.id + '|' + w.w, B = broken(id), ws = listOf(t), first = ws.filter(w => B.includes(key(w))), due = dueW(t).filter(w => !first.includes(w)), rest = ws.filter(w => !first.includes(w) && !due.includes(w)).sort(() => Math.random() - .5);
    const pick = first.concat(due.sort(() => Math.random() - .5), rest).slice(0, Math.max(10, Math.min(15, first.length)));
    guide('', id, () => { VX.open({ mode: 'set', ids: pick.map(cidOf), grp: id, size: 'all', per: 1, weak: false, kinds: ZH ? ['mean', 'han', 'fromPy', 'clozeMcq'] : ['mean', 'word', 'clozeMcq', 'tf'], title: 'Bắt lại ' + full(id), zhunt: id }); }, 1);
  }

  /* ---------- thắng ---------- */
  function win(id, again) {
    const z = Info(id), conf = Array.from({ length: 26 }, (_, i) => `<i style="left:${(i * 37) % 100}%;background:${['#ffc94d', '#e2473f', '#3f8ee0', '#58b447', '#a585e0'][i % 5]};animation-delay:${(i % 9) * .12}s"></i>`).join('');
    dlg(`<div class="zw-f" aria-hidden="true">${conf}</div><h2>${again ? '🎯 Bắt lại được rồi!' : '🏆 Chiến thắng!'}</h2><div class="zwn">${cage(id, 1)}</div><p class="zw-n"><b>${H(z.sp)} ${H(z.nm)}</b> đã vào chuồng.</p><p class="zm-n">${again ? 'Các khóa đã được gắn lại đầy đủ.' : `Bạn đã học hết từ và làm đủ bài tập của “${H(nameT(find(id)))}”.`} Nhớ ôn đều: để quá ${IDLE} ngày hoặc sai ${locks()} từ là nó xổng ra đấy.</p><button type="button" class="zb p" data-zo="zoo">🦁 Xem vườn thú</button><button type="button" class="zb" data-zo="shut">Học tiếp</button>`, 'wn');
  }
  let tq = [], tt = 0;
  function tip(s, hot) { if (hot) { tq = []; clearTimeout(tt); tt = 0; } else if (tq.length > 2) tq.shift(); tq.push([s, hot]); if (!tt) nextTip(); }
  function nextTip() { const x = tq.shift(), o = D.getElementById('zot'); if (o) o.remove(); if (!x) { tt = 0; return; } const e = D.createElement('div'); e.id = 'zot'; e.className = x[1] ? 'hot' : ''; e.setAttribute('role', 'status'); e.textContent = x[0]; D.body.appendChild(e); tt = setTimeout(nextTip, x[1] ? 5200 : 3800); }

  /* ---------- vườn thú ---------- */
  const cage = (id, drop) => `<span class="zc${drop ? ' drop' : ''}">${ZART.svg(id)}<i class="zc-b"></i><i class="zc-t"></i></span>`, lockS = id => { const n = locks(), b = Math.min(n, broken(id).length); return `<span class="zk0" aria-label="Còn ${n - b} trên ${n} khóa">${'🔒'.repeat(n - b)}${'<s>🔓</s>'.repeat(b)}</span>`; };
  const hp = p => `<span class="zhb" role="img" aria-label="Còn ${100 - p}% sức"><i style="width:${100 - p}%"></i></span>`;
  function tile(id, s, p, mine) {
    const z = Info(id), t = mine && find(id), tn = mine && t && !z.tp ? nameT(t) : z.tp || '';
    const foot = s === 1 ? (mine ? lockS(id) + (() => { const i = idle(t), d = dueW(t).length; return d >= DUE && i >= 4 ? `<small class="wa">⏰ Còn ${Math.max(1, IDLE - i)} ngày nữa là xổng</small>` : ''; })() : '<small>Đã nhốt</small>') : s > 1 ? `<small class="wa">${s === 3 ? 'Xổng vì lâu không ôn' : 'Xổng vì trả lời sai'}</small>` : hp(p) + `<small>Còn ${100 - p}% sức</small>`;
    return `<button type="button" class="zt ${s === 1 ? 'in' : s > 1 ? 'es' : 'fr'}" data-zo="see" data-id="${H(id)}">${s === 1 ? cage(id) : `<span class="zf">${ZART.svg(id)}</span>`}<b>${H(z.sp)} ${H(z.nm)}</b><small>${H(tn)}</small>${foot}</button>`;
  }
  const flt = () => ui.zf || 'all';
  function yard(rows, mine) {
    const f = flt(), G = { es: rows.filter(x => x[1] > 1), in: rows.filter(x => x[1] === 1), fr: rows.filter(x => !x[1]).sort((a, b) => b[2] - a[2]) };
    const sec = (k, t, e) => f !== 'all' && f !== k || k === 'es' && !G.es.length && f !== 'es' ? '' : `<h3 class="zy-h">${t} <span>${G[k].length}</span></h3>${G[k].length ? `<div class="zy ${k}">${G[k].map(x => tile(x[0], x[1], x[2], mine)).join('')}</div>` : `<p class="zy-e">${e}</p>`}`;
    return sec('es', '🚨 Đã xổng chuồng', 'Không có con nào xổng.') + sec('in', '🔒 Trong chuồng', 'Chuồng còn trống. Học hết từ và làm đủ bài tập của một ' + (ZH === mine ? 'buổi' : 'chủ đề') + ' để nhốt con đầu tiên.') + sec('fr', '🌿 Đang ở ngoài', 'Không còn con nào ở ngoài. Giỏi quá!');
  }
  VIEWS.zoo = () => {
    forget(); const esc = neglect(); sum(); const mine = all().map(t => [t.id, st(t.id).s, prog(t.id).p]), o = other(), oth = o ? Object.keys(o.z).map(k => [k, o.z[k][0], o.z[k][1]]) : null, A = mine.concat(oth || []), n = s => A.filter(s).length, f = flt();
    const seg = [['all', 'Tất cả', A.length], ['in', 'Trong chuồng', n(x => x[1] === 1)], ['fr', 'Ở ngoài', n(x => !x[1])], ['es', 'Đã xổng', n(x => x[1] > 1)]];
    return `<div class="zoo"><div class="zo-h"><div><h1>🦁 Vườn thú</h1><p>Mỗi chủ đề từ vựng có một linh vật. Đã nhốt <b>${seg[1][2]}</b> trên ${A.length} con.</p></div><button type="button" class="btn sm" data-zo="rule">📖 Luật chơi</button></div>${esc.length ? `<p class="zo-al">🚨 Vì lâu không ôn, ${esc.map(x => H(full(x))).join(', ')} vừa xổng ra. Bấm vào con vật để bắt lại.</p>` : ''}
    <div class="zo-s" role="group" aria-label="Lọc">${seg.map(x => `<button type="button" data-zo="flt" data-f="${x[0]}" aria-pressed="${f === x[0]}">${x[1]} <span>${x[2]}</span></button>`).join('')}</div>
    <h2>${ZH ? 'Tiếng Trung' : 'Tiếng Anh'}</h2>${yard(mine, true)}<h2>${ZH ? 'Tiếng Anh' : 'Tiếng Trung'}</h2>${oth ? yard(oth, false) : `<p class="zy-e">Mở web ${ZH ? 'tiếng Anh' : 'tiếng Trung'} một lần trên máy này để thấy các con vật bên đó. <a href="${ZH ? 'english' : 'chinese'}.html#zoo">Mở ngay</a></p>`}</div>`;
  };
  function rules() {
    dlg(`${X}<h2>📖 Luật vườn thú</h2><ol class="zm-l"><li><i>1</i><span><b>Nhốt.</b> Học hết từ của chủ đề và làm đủ các dạng bài tập trong mục Luyện tập.</span></li><li><i>2</i><span><b>Giữ khóa.</b> Chuồng có ${locks()} khóa. Khi ôn thẻ, làm bài hay chơi trò chơi, mỗi từ sai làm hỏng 1 khóa. Trả lời đúng lại từ đó thì khóa được gắn lại.</span></li><li><i>3</i><span><b>Xổng chuồng.</b> Hỏng hết khóa, hoặc ${IDLE} ngày không học tới chủ đề trong khi có từ ${DUE} từ đến hạn ôn.</span></li><li><i>4</i><span><b>Bắt lại.</b> Bấm vào con vật rồi bấm “Bắt lại”. Làm 10 đến 15 câu, sai ít hơn ${locks()} từ là được.</span></li></ol><p class="zm-n">${ZH ? 'Chọn nhầm ở “Tìm cặp” và “Nghe nhanh” không làm hỏng khóa.' : 'Nối nhầm ở “Tìm cặp” và bỏ qua ở “Nước rút” không làm hỏng khóa. “Điền đoạn văn” và “Nước rút” không bắt buộc.'} Số khóa đổi được ở Trang cá nhân.</p><button type="button" class="zb p" data-zo="shut">Đã hiểu</button>`);
  }
  const chk = (id, p) => { const K = kindsOf(id), t = find(id), _ = 0; return `<ul class="zd-l"><li><span>📚 Học từ</span><span class="zd-c"><b class="${p.w === p.wn ? 'y' : ''}">${p.w === p.wn ? '✓ ' : ''}${p.w}/${p.wn} từ</b></span></li>${K.map(k => { const U = p.U.filter(u => u.k === k); return U.length ? `<li><span>${KD[k][1]} ${KD[k][2]}</span><span class="zd-c">${U.map(u => `<button type="button" class="${u.d ? 'y' : ''}" data-zo="go" data-id="${H(id)}" data-k="${k}" data-i="0">${u.d ? '✓ ' : ''}${u.d ? 'Đã xong' : 'Làm bài'}${u.part && u.part.d && !u.d ? ` ${u.part.d}/${u.part.n}` : ''}</button>`).join('')}</span></li>` : ''; }).join('')}</ul>`; };
  function see(id) {
    const t = find(id), z = Info(id); if (!t) { const o = other(), x = o && o.z[id] || [0, 0]; dlg(`${X}<div class="zd-p">${x[0] === 1 ? cage(id) : ZART.svg(id)}</div><h2>${H(full(id))}</h2><p class="zm-s">${H(z.tp)}</p><p class="zm-n">${x[0] === 1 ? 'Đang ở trong chuồng.' : x[0] > 1 ? 'Đang xổng chuồng.' : 'Còn ' + (100 - x[1]) + '% sức.'}</p><a class="zb p" href="${ZH ? 'english' : 'chinese'}.html#zoo=${encodeURIComponent(id)}">Mở web ${ZH ? 'tiếng Anh' : 'tiếng Trung'}</a>`); return; }
    forget(); const s = st(id).s, p = prog(id), B = broken(id), d = dueW(t).length;
    dlg(`${X}<div class="zd-p">${s === 1 ? cage(id) : ZART.svg(id)}</div><h2>${H(full(id))}</h2><p class="zm-s">${H(nameT(t))}</p>${s === 1 ? `<p class="zm-n">${lockS(id)}<br>${B.length ? 'Từ đang làm hỏng khóa: <b>' + B.map(H).join(', ') + '</b>. Trả lời đúng lại để gắn khóa.' : 'Chuồng còn nguyên khóa.'}${d ? ` Có ${d} từ đến hạn ôn.` : ''}</p>` : s > 1 ? `<p class="zm-n wa">${s === 3 ? 'Nó xổng ra vì chủ đề này bị bỏ lâu không ôn.' : 'Nó xổng ra vì bạn trả lời sai: <b>' + B.map(H).join(', ') + '</b>.'}</p>` : `<div class="zd-h">${hp(p.p)}<small>Còn ${100 - p.p}% sức. Làm hết các ô dưới đây để nhốt nó.</small></div>`}${s > 1 ? `<button type="button" class="zb p" data-zo="hunt" data-id="${H(id)}">🎯 Bắt lại</button>` : ''}<button type="button" class="zb${s > 1 ? '' : ' p'}" data-zo="road" data-id="${H(id)}">🗺️ ${s === 1 ? 'Vào ôn' : 'Vào học'}</button>${s ? '' : chk(id, p)}`, 'dt');
  }
  function goUnit(id, k, i) {
    shut(); if (ZH) stopSay(); else stopSpeak(); ui.cs = null;
    if (ZH) { [ui.vo, ui.mo, ui.lo].forEach(o => { if (o) o.scope = 'cur'; }); ui.lid = id; ui.mt = ui.ln = null; const x = k.split(':'); if (x[1]) ui.vm = x[1]; ui.view = x[0]; } else { ui.pr = null; ACT.openTp({ dataset: { tid: id } }); ui.tp.sec = k; }
    render(); scrollTo(0, 0);
  }

  /* thẻ linh vật ở đầu con đường bài học */
  const cardT = id => { if (!find(id)) return ''; const s = st(id).s, p = prog(id), z = Info(id); return `<button type="button" class="zr ${s === 1 ? 'in' : s > 1 ? 'es' : ''}" data-zo="see" data-id="${H(id)}"><span class="zr-p">${s === 1 ? cage(id) : ZART.svg(id)}</span><span class="zr-t"><b>${H(z.sp)} ${H(z.nm)}</b>${s === 1 ? `<small>Đã bị nhốt ${lockS(id)}</small>` : s > 1 ? '<small class="wa">Đang xổng chuồng, bấm để bắt lại</small>' : `${hp(p.p)}<small>Còn ${100 - p.p}% sức · ${p.w}/${p.wn} từ · ${p.u}/${p.un} bài tập</small>`}</span><i aria-hidden="true">›</i></button>`; };

  /* ---------- trang cá nhân ---------- */
  const RANK = [[0, 'Người mới vào vườn'], [1, 'Người gác chuồng'], [5, 'Người thuần thú'], [12, 'Thợ săn từ vựng'], [24, 'Quản lý vườn thú'], [36, 'Chủ vườn thú']];
  VIEWS.me = () => {
    forget(); sum(); const m = me(), o = other(), a = rd('zoo.sum.' + APP, { z: {}, k: 0, n: 0 }), Z = Object.assign({}, a.z, o ? o.z : {}), got = Object.keys(Z).filter(k => Z[k][0] === 1), had = Object.keys(Z).filter(k => Z[k][0]), rk = RANK.filter(r => got.length >= r[0]).pop()[1], sk = (D.querySelector('.tn-f b') || {}).textContent || '0';
    const en = ZH ? o : a, zh = ZH ? a : o, days = m.ex ? Math.ceil((new Date(m.ex + 'T00:00') - Date.now()) / 864e5) : null, av = ui.zav || m.av;
    const avs = ['fox', 'panda', 'badger'].concat(had), lk = Object.keys(ZART.list).filter(k => !had.includes(k)).slice(0, 5);
    return `<div class="zoo zme"><h1>🙂 Trang cá nhân</h1>${window.SYNC ? SYNC.box() : ''}<div class="zp"><span class="zp-a">${face(m.av)}</span><div><b>${H(m.n || 'Bạn học')}</b><small>${rk}</small>${m.m ? `<p>“${H(m.m)}”</p>` : ''}</div></div>
    <div class="zp-s"><div><b>${H(sk)}</b><span>ngày học liền</span></div><div><b>${en ? en.k : '–'}</b><span>từ tiếng Anh đã học</span></div><div><b>${zh ? zh.k : '–'}</b><span>từ tiếng Trung đã học</span></div><div><b>${got.length}</b><span>con đã nhốt</span></div></div>
    ${m.g || days !== null ? `<div class="zp-g">${m.g ? `<p>🎯 <b>Mục tiêu:</b> ${H(m.g)}</p>` : ''}${days !== null ? `<p>📅 ${days > 0 ? `Còn <b>${days}</b> ngày tới ngày thi.` : days === 0 ? '<b>Hôm nay là ngày thi!</b>' : 'Ngày thi đã qua. Đặt mục tiêu mới nhé.'}</p>` : ''}</div>` : ''}
    <button type="button" class="zp-z" data-zo="zoo"><span>${(got.length ? got : ['hsk2-b8', 'rd-bio-animal', 'pv-up-down']).slice(0, 4).map(k => got.length ? cage(k) : ZART.svg(k)).join('')}</span><b>🦁 Vào vườn thú</b><small>${got.length ? 'Đã nhốt ' + got.length + ' con' : 'Chưa nhốt con nào'}</small></button>
    <h2>Sửa thông tin</h2><form class="zp-f" id="zpf"><label>Tên gọi<input name="n" maxlength="30" value="${H(m.n)}" autocomplete="off" placeholder="Bạn muốn web gọi bạn là gì?"></label><label>Câu nhắc bản thân<input name="m" maxlength="80" value="${H(m.m)}" autocomplete="off" placeholder="Ví dụ: Mỗi ngày 10 từ"></label><label>Mục tiêu<input name="g" maxlength="80" value="${H(m.g)}" autocomplete="off" placeholder="Ví dụ: IELTS 6.5, HSK 2"></label><label>Ngày thi (nếu có)<input name="ex" type="date" value="${H(m.ex)}"></label>
    <fieldset><legend>Ảnh đại diện</legend><div class="zp-v">${avs.map(k => `<button type="button" data-zo="av" data-id="${H(k)}" aria-pressed="${av === k}" aria-label="${FILE[k] ? { fox: 'Cáo', panda: 'Gấu trúc', badger: 'Lửng mật' }[k] : H(full(k))}">${face(k)}</button>`).join('')}${lk.map(k => `<span class="lk" title="Nhốt được ${H(full(k))} để mở">${ZART.svg(k)}<i>🔒</i></span>`).join('')}</div><small>Nhốt được con nào thì dùng được hình con đó.</small></fieldset>
    <label>Số khóa của mỗi chuồng<select name="lock">${[[5, '5 khóa: dễ'], [3, '3 khóa: vừa'], [1, '1 khóa: khó, sai 1 từ là xổng']].map(x => `<option value="${x[0]}" ${+m.lock === x[0] ? 'selected' : ''}>${x[1]}</option>`).join('')}</select></label><label class="ck"><input type="checkbox" name="skin" ${m.skin ? 'checked' : ''}> Hiện cảnh trò chơi và ô hướng dẫn khi làm bài tập</label>
    <button type="submit" class="btn pri big">Lưu thông tin</button><small>Đã bật đồng bộ thì máy kia cũng có thông tin này.</small></form></div>`;
  };
  D.addEventListener('submit', e => { if (e.target.id !== 'zpf') return; e.preventDefault(); const f = new FormData(e.target), v = k => String(f.get(k) || '').trim(); setMe({ n: v('n'), m: v('m'), g: v('g'), ex: v('ex'), lock: +v('lock') || 3, skin: f.get('skin') ? 1 : 0, av: ui.zav || me().av }); ui.zav = null; render(); scrollTo(0, 0); chip(); tip('✓ Đã lưu thông tin.'); });

  /* ---------- lối vào ---------- */
  const open = v => { shut(); if (window.VX && VX.S) VX.close(); try { ZH ? stopSay() : stopSpeak(); } catch (e) { } ui.view = v; render(); scrollTo(0, 0); };
  function homeCard() { if (ui.view !== (ZH ? 'home' : 'dash') || $('.zhc')) return; const at = app.querySelector(':scope>.lxb') || app.querySelector(':scope>.hero'); if (!at) return; const A = all(), n = A.filter(t => st(t.id).s === 1).length, x = escN(), pk = A.filter(t => st(t.id).s > 1).concat(A.filter(t => st(t.id).s === 1), A.filter(t => !st(t.id).s)).slice(0, 3); if (!A.length) return; at.insertAdjacentHTML('afterend', `<button type="button" class="zhc${x ? ' es' : ''}" data-zo="zoo"><span class="zhc-p">${pk.map(t => st(t.id).s === 1 ? cage(t.id) : ZART.svg(t.id)).join('')}</span><span class="zhc-t"><b>🦁 Vườn thú</b><small>${x ? `🚨 ${x} con đang xổng, vào bắt lại` : `Đã nhốt ${n} trên ${A.length} con`}</small></span><i aria-hidden="true">›</i></button>`); }
  function chip() { const top = D.querySelector('.tn-top'); if (!top) return; let b = top.querySelector('.zav'); const m = me(); if (!b) { b = D.createElement('button'); b.type = 'button'; b.className = 'zav'; b.dataset.zo = 'me'; b.title = 'Trang cá nhân'; b.setAttribute('aria-label', 'Trang cá nhân'); top.appendChild(b); } if (b.dataset.a !== m.av) { b.dataset.a = m.av; b.innerHTML = face(m.av); } }
  D.addEventListener('click', e => {
    const b = e.target.closest && e.target.closest('[data-zo]'); if (!b) { if (e.target.id === 'zom' && !e.target.classList.contains('wn')) shut(); return; } const a = b.dataset.zo, id = b.dataset.id;
    if (a === 'shut') shut(); else if (a === 'start') { const f = onGo; shut(); if (f) f(); } else if (a === 'zoo' || a === 'me') open(a); else if (a === 'rule') rules(); else if (a === 'see') see(id); else if (a === 'hunt') hunt(id);
    else if (a === 'road') { shut(); TRAIL.open(id); } else if (a === 'go') goUnit(id, b.dataset.k, +b.dataset.i); else if (a === 'flt') { ui.zf = b.dataset.f; const y = scrollY; render(); scrollTo(0, y); }
    else if (a === 'av') { ui.zav = id; app.querySelectorAll('[data-zo=av]').forEach(x => x.setAttribute('aria-pressed', x === b)); }
  });
  D.addEventListener('keydown', e => { const m = D.getElementById('zom'); if (!m) return; if (e.key === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); shut(); } else if (e.key === 'Tab') { const F = [...m.querySelectorAll('button,a')], i = F.indexOf(D.activeElement); if (i < 0 || e.shiftKey && i === 0 || !e.shiftKey && i === F.length - 1) { e.preventDefault(); (e.shiftKey ? F[F.length - 1] : F[0]).focus(); } } else if (!/^(Enter| |Shift)$/.test(e.key)) e.stopImmediatePropagation(); }, true);

  /* ---------- khởi động ---------- */
  const hs = location.hash; if (/^#(zoo|me)\b/.test(hs)) { try { history.replaceState(null, '', location.pathname); } catch (e) { } D.addEventListener('DOMContentLoaded', () => { open(hs.slice(1).split('=')[0]); const id = decodeURIComponent(hs.split('=')[1] || ''); if (id && find(id)) see(id); }); }
  if (ZH) { /* bài đã làm từ trước v130 vẫn được tính */
    const put = f => { const p = f.split('@'), k = p[0], q = (p[1] || '').split('#'); if (KD[k] && q[0] && q[0] !== 'all' && !peek('zq-' + q[0])[k + '@' + (q[1] || 'a')] && find(q[0])) { rec('zq-' + q[0])[k + '@' + (q[1] || 'a')] = 1; return 1; } return 0; };
    let n = 0; Object.keys(S.day || {}).forEach(d => Object.keys(S.day[d].modes || {}).forEach(f => { n += put(f); })); Object.keys(S.mp || {}).forEach(f => { if (S.mp[f].n >= 10) n += put(f); }); if (n) save();
  }
  new MutationObserver(after).observe(app, { childList: true }); setTimeout(after, 0);
  setTimeout(() => {
    forget(); const won = all().filter(t => !st(t.id).s && listOf(t).every(w => !fresh(t, w)) && prog(t.id).full); won.forEach(t => stamp('zoo', t.id, 1)); if (won.length) { save(); tip(`🏆 Bạn đã học xong từ trước nên ${won.map(t => full(t.id)).join(', ')} vào chuồng luôn.`); }
    const x = neglect(); if (x.length) { tip(`🚨 Lâu không ôn, ${x.map(full).join(', ')} đã xổng chuồng!`, 1); if (/^(home|dash|trail)$/.test(ui.view)) render(); } sum();
  }, 5000);
  window.ZOO = { vx, ans: (q, ok) => { if (!ZH && q && q.it && !q.mk) ans(q.it.grp, q.it.t, ok); }, card: cardT, escN, shut, see, hunt, prog: id => { forget(); return prog(id); }, st, unit, check, me, setMe, stage, broken, neglect };

  const css = D.createElement('style'); css.textContent = `
.zoa{display:block;width:100%;height:auto;overflow:visible}.ze{transform-box:fill-box;transform-origin:center;animation:zeb 5s infinite}@keyframes zeb{0%,95%,100%{transform:none}97.5%{transform:scaleY(.1)}}
.zsg{border-radius:22px;overflow:hidden;margin:0 0 14px;background:var(--surface2,#eef4f8);color:var(--text,var(--vt,#222));font-family:var(--font,'Nunito',system-ui,sans-serif);--sk:#cfe8fb;--h1:#a9d2ee;--h2:#fff;--tr:#5f9b7c}
[data-theme=dark] .zsg{--sk:#1b3a5e;--h1:#2c5278;--h2:#b7cde2;--tr:#2f6b5a}
.zs-sc{position:relative;height:104px;background:var(--sk);overflow:hidden}.zs-bg{position:absolute;inset:0;width:100%;height:100%}.zs-bg .h1{fill:var(--h1)}.zs-bg .h2{fill:var(--h2)}.zs-bg .tr{fill:var(--tr)}
.zs-h{position:absolute;bottom:5px;left:var(--b);width:74px;height:auto;z-index:2;animation:zsl .7s ease-out}.zs-m{position:absolute;bottom:5px;right:var(--b);width:80px;z-index:2;animation:zsr .7s ease-out}
@keyframes zsl{from{left:var(--a)}}@keyframes zsr{from{right:var(--a)}}
.zs-m .zoa{animation:zid 2.6s ease-in-out infinite;transform-origin:50% 100%}@keyframes zid{50%{transform:scale(1.02,.97)}}
.zsg.hit .zs-m .zoa{animation:zht .6s .28s}@keyframes zht{30%{transform:translateX(7px) rotate(9deg)}60%{transform:translateX(-4px) rotate(-6deg)}}.zsg.mis .zs-m .zoa{animation:zmi .6s}@keyframes zmi{40%{transform:translate(-22px,-9px) scale(1.08)}}.zsg.mis .zs-h{animation:zsk .5s}@keyframes zsk{20%,60%{transform:translateX(-6px)}40%,80%{transform:translateX(5px)}}.zsg.fin .zs-h{animation:zjp .7s 3}@keyframes zjp{50%{transform:translateY(-12px)}}
.zs-ball{position:absolute;left:24%;bottom:42px;width:17px;height:17px;border-radius:50%;background:#fff;box-shadow:inset -3px -3px 0 #c4dcef;z-index:3;opacity:0;animation:zba .42s linear}@keyframes zba{0%{left:20%;bottom:38px;opacity:1}50%{bottom:78px}100%{left:calc(100% - 66px);bottom:44px;opacity:1}}
.zs-net{position:absolute;inset:4% 2% 0;width:96%;height:96%;border:2.5px solid #8a5a3c;border-radius:12px;box-sizing:border-box;transition:clip-path .5s}.zs-net path{stroke:#8a5a3c;stroke-width:1.6;fill:none}[data-theme=dark] .zs-net,[data-theme=dark] .zs-net path{border-color:#f0c890;stroke:#f0c890}
.zs-foot,.zs-plk{position:absolute;left:21%;right:23%;bottom:9px;display:flex;justify-content:space-between}.zs-foot i{width:11px;height:7px;border-radius:50%;background:#7fa6c4;opacity:.45}.zs-foot i:nth-child(odd){transform:translateY(-7px)}.zs-foot i.y{background:#c0602a;opacity:1}
.zs-wall{position:absolute;right:92px;bottom:7px;width:58px;display:grid;grid-template-columns:1fr 1fr;grid-auto-rows:13px;gap:2px;direction:ltr;transform:scaleY(-1);z-index:1}.zs-wall i{border-radius:3px;border:1.5px dashed #7fa6c4;box-sizing:border-box}.zs-wall i.y{background:#cf6b43;border:0;box-shadow:inset 0 3px 0 #a84f2c}.zsg i.nw{animation:znw .5s}@keyframes znw{0%{transform:translateY(46px);opacity:0}}
.zs-river{position:absolute;left:23%;right:26%;bottom:0;height:24px;background:#4a9ad8;border-radius:10px 10px 0 0}.zs-plk{left:23%;right:26%;gap:2px;bottom:17px;z-index:1}.zs-plk i{flex:1;height:9px;border-radius:3px;border:1.5px dashed rgba(255,255,255,.75);box-sizing:border-box}.zs-plk i.y{background:#a8714a;border:0;box-shadow:inset 0 -3px 0 #7b4f31}.zg-bridge .zs-h{bottom:20px}
.zs-trap{position:absolute;right:46%;bottom:6px;width:86px;height:84px;margin-right:-4px;border:3px solid #7d6a55;border-bottom-width:6px;border-radius:12px 12px 4px 4px;background:repeating-linear-gradient(90deg,transparent 0 11px,rgba(125,106,85,.75) 11px 14px);box-sizing:border-box;z-index:1}
.zs-b{display:flex;flex-wrap:wrap;align-items:center;gap:3px 10px;padding:9px 14px 11px;font-size:14.5px;line-height:1.3}.zs-b b{font:800 15.5px/1.2 var(--serif,'Baloo 2',sans-serif)}.zs-b em{font-style:normal;font-weight:800;color:#b0460c}[data-theme=dark] .zs-b em{color:#ffb27d}.zs-t{flex:1;min-width:130px;text-align:right;font-weight:700}.zsg.hit .zs-t{color:var(--go,#2b7d38)}.zsg.mis .zs-t{color:var(--bad,#b3261e)}
.zs-hp,.zhb{display:block;flex-basis:100%;height:9px;border-radius:99px;background:rgba(127,127,127,.25);overflow:hidden}.zs-hp i{display:block;height:100%;border-radius:99px;background:#e2553f;width:var(--b);animation:zhp .7s}@keyframes zhp{from{width:var(--a)}}.zhb{width:100%;flex:none}.zhb i{display:block;height:100%;border-radius:99px;background:#e2553f}
.zq-t{display:block;font-style:normal;font-weight:700;font-size:12.5px;line-height:1.35;color:var(--pri,#b0460c);margin-top:2px}.tp-all .zq-t{font-family:var(--font)}
@media(max-width:560px){.zs-sc{height:90px}.zs-h{width:62px}.zs-m{width:68px}.zs-wall{right:76px;width:46px;grid-auto-rows:11px}.zs-trap{width:74px;height:74px}.zs-t{text-align:left;flex-basis:100%}.zs-b em{margin-left:auto}.zs-b{padding:8px 12px 10px}}
.zm{position:fixed;inset:0;z-index:10000;background:rgba(12,28,40,.55);display:grid;place-items:center;padding:14px;overflow:auto;font-family:var(--font,'Nunito',system-ui,sans-serif);font-weight:600}
.zm-c{position:relative;width:100%;max-width:470px;background:var(--card,#fff);color:var(--text,var(--ink,#222));border-radius:30px;padding:22px 20px 20px;max-height:calc(100dvh - 28px);overflow:auto;box-sizing:border-box}.zm h2{font:800 25px/1.2 var(--serif,'Baloo 2',sans-serif);margin:0 44px 4px 0;color:inherit}.zm-s{margin:0 0 12px;color:var(--muted);font-size:16px;font-weight:700}
.zm-x{position:absolute;right:14px;top:14px;width:44px;height:44px;border:0;border-radius:50%;background:var(--surface2,#eee);color:inherit;font:800 17px/1 system-ui;cursor:pointer;z-index:4}
.zm-l{list-style:none;margin:0;padding:0;display:grid;gap:9px}.zm-l li{display:flex;gap:11px;font-size:16px;line-height:1.45;margin:0}.zm-l i{flex:none;width:30px;height:30px;border-radius:50%;display:grid;place-items:center;font:800 16px/1 var(--serif);background:var(--pri-soft,#ffeadb);color:var(--pri,#b0460c)}
.zm-n{font-size:15.5px;line-height:1.5;margin:13px 0 0}.wa{color:var(--bad,#b3261e)!important}[data-theme=dark] .wa{color:#ff9d92!important}
.zb{display:block;width:100%;box-sizing:border-box;min-height:52px;margin-top:11px;border:0;border-radius:99px;padding:13px 16px;text-align:center;text-decoration:none;font:800 17px/1.3 var(--serif,'Baloo 2',sans-serif);background:var(--surface2,#eee);color:var(--text,inherit);cursor:pointer}.zb.p{background:#b0460c;color:#fff;box-shadow:0 4px 0 #7d3006}.zb.p:active{transform:translateY(3px);box-shadow:0 1px 0 #7d3006}
.zb:focus-visible,.zt:focus-visible,.zr:focus-visible,.zhc:focus-visible,.zm-x:focus-visible{outline:3px solid #3f8ee0;outline-offset:2px}
.zm.wn .zm-c{text-align:center;overflow:hidden auto}.zm.wn h2{margin:4px 0}.zwn{width:210px;margin:8px auto}.zw-n{font-size:19px;margin:6px 0 0}.zw-f i{position:absolute;top:-14px;width:9px;height:15px;border-radius:3px;animation:zcf 2.6s linear infinite}@keyframes zcf{to{transform:translateY(560px) rotate(520deg)}}
.zc{position:relative;display:block;padding:7% 7% 4%;border-radius:20px;background:#d9e3c4;overflow:hidden}[data-theme=dark] .zc{background:#42523a}.zc-b{position:absolute;inset:0;background:repeating-linear-gradient(90deg,transparent 0 13.500%,#6b5a48 13.500% 16.500%);opacity:.85}.zc-t{position:absolute;inset:0;border:solid #6b5a48;border-width:9px 5px 9px;border-radius:20px}.zc.drop .zc-b,.zc.drop .zc-t{animation:zdr .7s .35s cubic-bezier(.5,1.6,.6,1) backwards}@keyframes zdr{from{transform:translateY(-110%)}}
.zoo{max-width:1080px}.zo-h{display:flex;gap:12px;justify-content:space-between;align-items:flex-start;flex-wrap:wrap}.zo-h h1{margin:0}.zo-h p{margin:4px 0 14px}.zo-al{background:var(--bad-soft,#ffe0da);border-radius:18px;padding:12px 16px;font-weight:700}
.zo-s{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:6px}.zo-s button{min-height:44px;border:0;border-radius:99px;padding:8px 15px;font:700 15px/1.2 var(--font,inherit);background:var(--surface2,#eee);color:inherit;cursor:pointer}.zo-s [aria-pressed=true]{background:#2b7d38;color:#fff}.zo-s span,.zy-h span{opacity:.8;font-weight:800}
.zy-h{font:800 19px/1.3 var(--serif,inherit);margin:18px 0 10px}.zy{display:grid;grid-template-columns:repeat(auto-fill,minmax(148px,1fr));gap:13px;border-radius:28px;padding:14px}.zy.in{background:var(--t2,#ffe7a8)}.zy.fr{background:var(--t1,#e3f3cf)}.zy.es{background:var(--bad-soft,#ffe0da)}.zy-e{color:var(--muted);margin:0}
.zt{display:flex;flex-direction:column;gap:3px;min-width:0;border:0;border-radius:22px;background:var(--card,#fff);color:var(--text,var(--ink));padding:12px;text-align:center;font:600 14px/1.3 var(--font,inherit);cursor:pointer;box-shadow:0 4px 0 var(--edge,rgba(0,0,0,.08))}.zt:active{transform:translateY(3px);box-shadow:none}.zt>b{font:800 16px/1.2 var(--serif,inherit);margin-top:5px}.zt small{font-size:13px;color:var(--muted);overflow-wrap:anywhere}.zt .zhb{margin-top:auto}.zf,.zt .zc{width:82%;max-width:150px;margin:0 auto}.zf .zoa{animation:zid 2.8s ease-in-out infinite;transform-origin:50% 100%}.zt.es .zf .zoa{animation:zjp 1.1s infinite}.zk0{font-size:15px;letter-spacing:1px}.zk0 s{text-decoration:none;opacity:.5}
@media(max-width:560px){.zy{grid-template-columns:1fr 1fr;gap:10px;padding:10px;border-radius:24px}.zt{padding:10px 8px}}
.zr,.zhc{display:flex;align-items:center;gap:13px;width:100%;box-sizing:border-box;border:0;border-radius:24px;background:var(--t1,#e3f3cf);color:var(--text,var(--ink));padding:11px 16px;text-align:left;font:600 15px/1.35 var(--font,inherit);cursor:pointer;margin:14px 0}.zr.in,.zhc{background:var(--t2,#ffe7a8)}.zr.es,.zhc.es{background:var(--bad-soft,#ffe0da)}.zr-p{flex:none;width:76px}.zr-t,.zhc-t{flex:1;min-width:0;display:grid;gap:4px}.zr-t b,.zhc-t b{font:800 18px/1.2 var(--serif,inherit)}.zr small,.zhc small{font-size:14.5px;color:var(--text,inherit)}.zr>i,.zhc>i{font:800 26px/1 var(--serif)}.zr .zc-t{border-width:5px 3px}.zr .zc,.zhc .zc,.zp-z .zc{border-radius:14px}
.zhc-p{display:flex;flex:none}.zhc-p>*{width:54px!important;margin-left:-10px;flex:none}.zhc-p>:first-child{margin-left:0}.zhc .zc-t,.zp-z .zc-t{border-width:4px 3px}@media(max-width:380px){.zhc-p>:nth-child(3){display:none}}
.zd-p{width:150px;margin:0 auto 8px}.zm.dt h2,.zm.dt .zm-s,.zm.dt .zm-n{text-align:center;margin-right:0}.zd-h{display:grid;gap:6px;text-align:center}.zd-h small{font-size:14.5px}.zd-l{list-style:none;margin:16px 0 0;padding:0;display:grid;gap:11px}.zd-l li{display:grid;gap:6px;margin:0;font-size:15.5px;font-weight:700}.zd-c{display:flex;flex-wrap:wrap;gap:7px}.zd-c button,.zd-c>b{min-height:40px;box-sizing:border-box;border:0;border-radius:99px;padding:8px 14px;background:var(--surface2,#eee);color:inherit;font:700 14.5px/1.5 var(--font,inherit)}.zd-c button{cursor:pointer}.zd-c .y{background:var(--go-soft,#e2f5d8);color:var(--go,#2b7d38)}
.zav{flex:none;width:44px;height:44px;border:0;border-radius:50%;background:var(--t2,#ffe7a8);padding:4px;cursor:pointer;overflow:hidden;display:grid;place-items:center;box-sizing:border-box;margin:0}@media(max-width:700px){header #th{font-size:0;width:42px;height:42px;min-width:0;padding:0;flex:none;display:grid;place-items:center}header #th::before{content:"🌓";font-size:19px}.tn-top{gap:8px}}@media(max-width:400px){.tn-top{gap:6px}.tn-b{gap:5px}.tn-b b{font-size:16px!important}.tn-b img{width:36px;height:36px}}@media(max-width:350px){.tn-b b{display:none}}
.zav>*{width:100%;height:auto;display:block}
.zp{display:flex;gap:16px;align-items:center;background:var(--t1,#e3f3cf);border-radius:28px;padding:16px 18px}.zp-a{flex:none;width:96px;height:96px;border-radius:50%;background:var(--card,#fff);padding:10px;box-sizing:border-box;display:grid;place-items:center}.zp-a>*{width:100%;height:auto}.zp b{font:800 24px/1.2 var(--serif,inherit);display:block;overflow-wrap:anywhere}.zp small{font-size:15.5px;font-weight:700}.zp p{margin:5px 0 0}
.zp-s{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:10px;margin:12px 0}.zp-s div{background:var(--card,#fff);border-radius:20px;padding:12px;text-align:center}.zp-s b{display:block;font:800 26px/1.1 var(--serif,inherit)}.zp-s span{font-size:14px;color:var(--muted);font-weight:600}.zp-g{background:var(--card,#fff);border-radius:20px;padding:12px 18px;margin-bottom:12px}.zp-g p{margin:4px 0}
.zp-z{display:grid;justify-items:center;gap:3px;width:100%;border:0;border-radius:26px;background:var(--t2,#ffe7a8);color:var(--text,var(--ink));padding:14px;cursor:pointer;font:inherit}.zp-z>span{display:flex;gap:8px;justify-content:center}.zp-z>span>*{width:64px}.zp-z b{font:800 19px/1.3 var(--serif,inherit)}
.zp-f{display:grid;gap:14px;background:var(--card,#fff);border-radius:26px;padding:18px;max-width:620px;box-sizing:border-box}.zp-f>label{display:grid;gap:5px;font-weight:700;min-width:0}.zp-f input:not([type=checkbox]),.zp-f select{width:100%;box-sizing:border-box;min-height:48px;font-size:16px;margin:0}.zp-f .ck{display:flex;gap:10px;align-items:center}.zp-f .ck input{width:22px;height:22px;flex:none}.zp-f fieldset{border:0;padding:0;margin:0;min-width:0}.zp-f legend{font-weight:700;padding:0;margin-bottom:6px}
.zp-v{display:grid;grid-template-columns:repeat(auto-fill,minmax(62px,1fr));gap:9px;margin-bottom:6px}.zp-v>*{position:relative;aspect-ratio:1;border:3px solid transparent;border-radius:20px;background:var(--surface2,#eee);padding:6px;display:grid;place-items:center;box-sizing:border-box;min-width:0}.zp-v button{cursor:pointer}.zp-v img,.zp-v svg{width:100%;height:auto}.zp-v [aria-pressed=true]{border-color:#2b7d38;background:var(--t1,#e3f3cf)}.zp-v .lk svg{filter:grayscale(1);opacity:.35}.zp-v .lk i{position:absolute;right:3px;bottom:1px;font-style:normal;font-size:15px}
#zot{position:fixed;left:50%;top:calc(14px + env(safe-area-inset-top));transform:translateX(-50%);z-index:10001;width:max-content;max-width:min(460px,calc(100vw - 28px));box-sizing:border-box;background:#17395c;color:#fff;border-radius:20px;padding:12px 18px;font:700 15.5px/1.4 var(--font,'Nunito',system-ui,sans-serif);animation:zti .3s}#zot.hot{background:#a3261b}@keyframes zti{from{transform:translate(-50%,-30px);opacity:0}}
@media(prefers-reduced-motion:reduce){.zsg *,.zoa,.ze,.zf .zoa,.zc *,.zw-f i,#zot{animation:none!important}.zw-f{display:none}}
`; D.head.appendChild(css);
})();
