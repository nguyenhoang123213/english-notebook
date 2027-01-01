'use strict';
/* gmgames.js (v123): 3 trò chơi ngữ pháp cho mọi chủ điểm tiếng Anh và mọi buổi tiếng Trung.
   - hunt "Săn lỗi": chạm vào chỗ sai trong câu, rồi chọn cách sửa đúng.
   - train "Xếp toa tàu": chạm các toa theo thứ tự để thành câu đúng.
   - climb "Leo núi tuyết": chọn đáp án, đúng lên một bậc, sai tụt một bậc; câu dễ ở chân núi, câu khó gần đỉnh.
   Câu lấy từ kho bài tập có sẵn, không sửa kho đó. Sai thì dừng lại, hiện lời giải tới khi bấm Tiếp, và ghi vào Sổ lỗi.
   Dùng khung trò chơi của games.js (GK.kit). Nạp SAU games.js và gmgames-data.js, TRƯỚC grammar-plus.js. */
(function () {
  if (!window.GK || !GK.kit) return;
  const K = GK.kit, { H, shuf, fresh, seen, hash, sayIt, $, box, ZH, HERO } = K, D = document, st = K.st;
  const rich = s => H(s).replace(/&lt;(\/?)(b|i|em)&gt;/g, '<$1$2>');
  const nw = w => String(w).toLowerCase().replace(/[’‘`]/g, "'").replace(/[.,!?;:"“”]/g, '');
  const nrm = s => ZH ? String(s).replace(/[^\p{L}\p{N}]/gu, '') : String(s).split(/\s+/).map(nw).filter(Boolean).join(' ');
  const tk = s => String(s).trim().split(/\s+/), cn = ZH ? 'cn' : '';
  const zt = (s, q) => ZH ? pyT(s, q) : H(s);

  /* ---------- lấy câu từ kho bài tập ---------- */
  const cache = {};
  const raw = g => gmAll(g).flatMap(s => ((s._orig || s).items || []).map((q, i) => ({ q, lv: +s.lv || 1, c: s.items[i] })));
  const plain = q => !q.ctx && !q.rd && !q.ls && !q.au;
  /* đoạn khác nhau giữa câu sai và câu đúng */
  function diff(x, y, eq) {
    let i = 0, j = 0; while (i < x.length && i < y.length && eq(x[i], y[i])) i++; while (j < x.length - i && j < y.length - i && eq(x[x.length - 1 - j], y[y.length - 1 - j])) j++;
    let A = i, B = x.length - j, E = y.length - j; if (A === B || A === E) { if (B < x.length) { B++; E++; } else A--; } return { A, B, E };
  }
  const trimP = s => s.replace(/[.,!?;:]+$/, ''), cap = (s, like) => /^[A-Z]/.test(like) ? s[0].toUpperCase() + s.slice(1) : s;
  /* câu gốc có thêm một lỗi khác nên không dùng cho trò này */
  const SKIP = /^They live in a wooden old|he had gone out\.$/;
  function huntEn(g) {
    const out = [];
    raw(g).forEach(({ q, c }) => {
      if (!plain(q)) return; let w, A, B, good, full;
      if (q.t === 'fix') {
        w = tk(q.s); const L = q.a.map(a => { const y = tk(a), d = diff(w, y, (p, r) => nw(p) === nw(r)); return Object.assign(d, { good: y.slice(d.A, d.E).join(' '), full: a }); }).sort((p, r) => p.B - p.A - r.B + r.A), d = L[0]; A = d.A; B = d.B; good = d.good; full = d.full;
      } else if (q.t === 'fx' && q.a[0] !== '-') { const p = q.pre ? tk(q.pre) : [], b = tk(q.bad); w = p.concat(b, q.post ? tk(q.post) : []); A = p.length; B = A + b.length; good = q.a[0]; full = w.slice(0, A).concat(good, w.slice(B)).join(' ').replace(/\s+([,.?!])/g, '$1'); } else return;
      if (!good || B - A > 5 || w.length < 4 || B - A >= w.length) return; good = trimP(good); const bad = trimP(w.slice(A, B).join(' ')), key = nw(bad) + '>' + nw(good).toLowerCase(), near = window.GM_NEAR[key];
      let o = near ? near.map(s => cap(s, good)) : c && c.t === 'mcq' && /reported|passive|conditionals|gm-order|gm-linking|gm-stance/.test(g.id) ? c.o.filter((s, i) => i !== c.a && nw(s) !== nw(bad)).slice(0, 2) : []; o = o.filter(s => nw(s) !== nw(good)); if (o.length < 2) return;
      if (SKIP.test(w.join(' '))) return; w = w.map((s, i) => s === '.' ? '' : s).filter(Boolean); out.push({ id: 'h' + hash(q.s || w.join(' ')), w, A, B, bad, good, o, full, s: w.join(' '), exp: q.exp, vi: q.vi });
    }); return out;
  }
  function trainEn(g) {
    const R = raw(g).filter(x => plain(x.q)), ok = a => { const n = tk(a).length; return n >= 4 && n <= 15 && !/\b[AB]:|[\/()]/.test(a); }, mk = q => ({ id: 't' + hash(q.a[0]), a: q.a, vi: q.vi || '', exp: q.exp, full: q.a[0] });
    let L = R.filter(x => x.q.t === 'order' && ok(x.q.a[0])).map(x => mk(x.q)); if (L.length < 20) L = L.concat(R.filter(x => (x.q.t === 'rew' || x.q.t === 'fix') && ok(x.q.a[0])).map(x => mk(x.q)).slice(0, 24 - L.length)); return L;
  }
  const climbEn = g => raw(g).filter(x => x.q.t === 'mcq' && plain(x.q) && x.q.o.length > 1).map(({ q, lv }) => ({ id: 'c' + hash(q.q + q.o[q.a]), lv, p: q.q, o: q.o, a: q.a, exp: q.exp, full: /_{2,}/.test(q.q) && (q.q.match(/_{2,}/g).length === 1) ? q.q.replace(/_{2,}/, q.o[q.a]).replace(/\s*\([^()]*[^\x00-\x7F][^()]*\)\s*$/, '') : '', q }));
  /* tiếng Trung */
  const zx = l => (window.ZH_EX || {})[l.id] || {};
  const huntZh = l => (zx(l).sua || []).map(e => {
    const seg = zhPy(e.q).map(x => x[0]), x = [...e.q], d = diff(x, [...e.a], (p, r) => p === r); let n = 0, A = -1, B = 0; seg.forEach((s, i) => { const a = n; n += [...s].length; if (/[\p{L}\p{N}]/u.test(s) && a < d.B && n > d.A) { if (A < 0) A = i; B = i + 1; } }); if (A < 0) return null;
    return { id: 'h' + hash(l.id + e.q), w: seg, A, B, s: e.q, good: e.a, o: e.w.map(y => y[0]), why: e.w, full: e.a, vi: e.vi, exp: e.exp, l, q: zxQ(l, 'sua', e) };
  }).filter(Boolean);
  /* buổi ôn tập chưa có câu sửa lỗi riêng thì lấy của các buổi trước */
  const huntZ = l => { const a = huntZh(l); return a.length ? a : S.lessons.slice(0, S.lessons.indexOf(l)).flatMap(huntZh); };
  const trainZh = l => (l.exercises || []).filter(e => e.t === 'order' && e.tok && e.tok.length > 2).map(e => ({ id: 't' + hash(l.id + e.tok.join('')), tok: e.tok, a: [e.tok.join('')].concat(e.alt || []), vi: e.vi || '', p: e.p, exp: e.exp, full: e.tok.join(''), l, q: qOf(l, e) }));
  const climbZh = l => {
    const mk = lv => q => { const o = q.o.slice(), a = o.indexOf(q.a); return a < 0 ? null : { id: 'c' + hash(l.id + q.p + (q.big || '') + q.a), lv, p: q.big || q.p, sub: q.big ? q.p : '', o, a, exp: q.exp, why: q.w, vi: q.x ? q.x[2] : '', full: q.x ? q.x[0] : '', l, q }; };
    return (l.exercises || []).filter(e => e.t === 'mcq').map(e => qOf(l, e)).map(mk(1)).concat(['noi', 'dap', 'doi'].flatMap((k, i) => (zx(l)[k] || []).map(e => zxQ(l, k, e)).map(mk(i < 1 ? 2 : 3)))).filter(Boolean);
  };
  const SRC = { hunt: ZH ? huntZ : huntEn, train: ZH ? trainZh : trainEn, climb: ZH ? climbZh : climbEn };
  function pool(k, id) {
    const ck = k + id; if (cache[ck]) return cache[ck]; const g = (ZH ? S.lessons : S.grammar).find(x => x.id === id); if (!g) return null; const s = new Set(), it = SRC[k](g).filter(x => !s.has(x.id) && s.add(x.id));
    const P = { id, name: ZH ? 'Ngữ pháp buổi ' + g.no : g.vi || g.title, title: g.title, it }; if (it.length) cache[ck] = P; return P;
  }

  /* ---------- ghi Sổ lỗi: cùng chỗ với bài tập ngữ pháp ---------- */
  function log(x, ok, pick) {
    try {
      const G = st(); if (ZH) { errPut(errId([x.l.id, x.q.kd, x.q.p, x.q.big || '', x.q.a].join('|')), ok, () => ({ lid: x.l.id, cat: x.q.lab || 'Ngữ pháp', q: Object.assign({}, x.q), user: pick || '' })); return; }
      const meta = { src: 'gm', ref: G.id, title: G.P.title };
      if (G.g === 'climb') IELTS.res(meta, x.q, ok ? x.a : pick === undefined ? (x.a + 1) % x.o.length : pick, ok);
      else if (G.g === 'hunt') { meta.id = 'gk' + x.id; const o = shuf([x.good].concat(x.o)), i = pick ? o.indexOf(pick) : -1; IELTS.res(meta, { t: 'mcq', q: 'Sửa chỗ sai “' + x.bad + '” trong câu: ' + x.s, o, a: o.indexOf(x.good), exp: x.exp }, i < 0 ? 0 : i, ok); if (!ok && i < 0 && S.enb[meta.id]) S.enb[meta.id].user = '(chưa tìm ra chỗ sai)'; }
      else { meta.id = 'gk' + x.id; IELTS.res(meta, { t: 'fill', q: 'Viết thành câu đúng: ' + (x.vi ? x.vi + ' ' : '') + '(' + shuf(tk(x.full)).join(' / ') + ')', a: x.a, exp: x.exp }, ok ? x.full : pick || '(xếp sai)', ok); }
      if (!ok) save();
    } catch (e) { console.error(e); }
  }

  /* ---------- phần chung ---------- */
  const total = G => G.mode === 2 ? Infinity : Math.min(G.P.it.length, ({ hunt: 10, train: 8 })[G.g] || 10);
  function pull(L) { const G = st(), id = G.cur && G.cur.id; let a = fresh(L.filter(x => x.id !== id && !G.used.has(x.id))); if (!a.length) a = fresh(L.filter(x => x.id !== id)); const x = a[0] || L[0]; G.used.add(x.id); seen[x.id] = (seen[x.id] || 0) + 1; G.cur = x; return x; }
  const frame = (k, body) => `<div class="gk-pl gk-gm gk-${k}">${K.pills()}${body}<div class="gk-pn" role="status"></div></div>`;
  /* bảng lời giải: trò chơi đứng yên tới khi bấm Tiếp */
  function panel(ok, x, note, next) {
    const G = st(), e = $('.gk-pn'); G.wait = true; G.next = next; if (!e) return;
    e.innerHTML = `<div class="gk-pb"><b class="gk-ph">${ok ? '✓ Đúng rồi!' : '✗ Chưa đúng'}</b>${note ? `<p>${note}</p>` : ''}${x.full ? `<p class="gk-fl ${cn}">${zt(x.full)}</p>` : ''}${x.vi ? `<p class="gk-vi">${H(x.vi)}</p>` : ''}${x.exp ? `<p>${rich(x.exp)}</p>` : ''}</div><button type="button" class="gk-go" data-gk="next">Tiếp →</button>`;
    e.className = 'gk-pn on ' + (ok ? 'ok' : 'no'); e.querySelector('button').focus({ preventScroll: true }); const b = box(); requestAnimationFrame(() => { b.firstElementChild.style.paddingBottom = e.offsetHeight + 16 + 'px'; });
  }
  function clear() { const e = $('.gk-pn'); if (e) { e.className = 'gk-pn'; e.innerHTML = ''; } const b = box(); if (b.firstElementChild) b.firstElementChild.style.paddingBottom = ''; b.scrollTop = 0; }
  const optT = (o, q) => o.map((t, i) => `<button type="button" class="gk-op ${ZH && isHan(t) ? 'cn' : ''}" data-gk="opt" data-i="${i}">${zt(t, q)}</button>`).join('');
  const mark = (i, c) => { const b = box().querySelector(`[data-gk=opt][data-i="${i}"]`); if (b) b.classList.add(c); };
  const lock = () => box().querySelectorAll('.gk-op').forEach(b => { b.disabled = true; });
  const setSec = s => { const G = st(); if (G.mode === 1) G.t = s; };
  const reset = () => { const G = st(); G.wait = false; G.used = new Set(); G.cur = null; G.n = 0; if (G.mode === 1) G.t = 1; G.N = total(G); };
  function goodQ(x, el) { const G = st(), p = K.good(x, G.mode ? 15 : 10); if (el) K.plus(el, '+' + p); }
  /* sai: trừ khiên, hiện lời giải; hết khiên thì bấm Tiếp sẽ sang màn kết quả */
  function badQ(x, pick, note, next) { const G = st(); K.bad(x, pick); const dead = K.hurt(); panel(false, x, note, dead ? () => K.end('Hết khiên!') : next || G.step); }

  /* ================= 1. SĂN LỖI ================= */
  function huntStart() { const G = st(); reset(); G.step = huntAsk; G.onTime = () => { found(); badQ(G.cur, '', 'Hết giờ mất rồi.'); };
    box().innerHTML = frame('hunt', `<p class="gk-ins"></p><div class="gk-bd"></div><div class="gk-ops"></div><div class="gk-gf"><img src="${HERO}" alt=""><svg viewBox="0 0 60 70" aria-hidden="true"><path d="M36 40l16 24" stroke="#8a4a24" stroke-width="9" stroke-linecap="round"/><circle cx="26" cy="25" r="20" fill="#dff1ff" fill-opacity=".75" stroke="#46617d" stroke-width="6"/><path d="M14 22q4-9 12-9" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/></svg></div>`); huntAsk(); }
  function huntAsk() {
    const G = st(); if (G.n >= G.N) { K.end('Đã săn hết lỗi!'); return; } G.n++; const x = pull(G.P.it); G.ph2 = 0; G.miss1 = 0; clear(); setSec(35); K.setT('gkN', count(G));
    $('.gk-ins').innerHTML = '<b>Câu này có một chỗ sai.</b> Chạm vào chỗ đó.' + (ZH && x.vi ? '<br>Ý muốn nói: ' + H(x.vi) : ''); $('.gk-ops').innerHTML = '';
    $('.gk-bd').innerHTML = x.w.map((w, i) => ZH && !/[\p{L}\p{N}]/u.test(w) ? `<span class="cn">${H(w)}</span>` : `<button type="button" class="gk-w ${cn}" data-gk="word" data-i="${i}">${zt(w)}</button>`).join('');
  }
  const count = G => 'Câu ' + G.n + (G.N < 999 ? '/' + G.N : '');
  function found() { const G = st(), x = G.cur; box().querySelectorAll('.gk-w').forEach(b => { b.classList.toggle('hit', +b.dataset.i >= x.A && +b.dataset.i < x.B); b.disabled = true; }); }
  function word(i, b) {
    const G = st(), x = G.cur; if (G.wait || G.ph2) return;
    if (i >= x.A && i < x.B) { found(); G.ph2 = 1; G.op = shuf([x.good].concat(x.o)); $('.gk-ins').innerHTML = '<b>Tìm ra rồi!</b> Giờ chọn cách sửa đúng.'; $('.gk-ops').innerHTML = optT(G.op); return; }
    b.classList.add('miss'); b.disabled = true;
    if (!G.miss1) { G.miss1 = 1; $('.gk-ins').innerHTML = `<b>Chỗ “${zt(b.textContent && x.w[i])}” không sai.</b> Bạn còn một lần tìm nữa.`; return; }
    found(); badQ(x, '', ZH ? 'Chỗ sai là phần tô vàng.' : `Chỗ sai là <s>${H(x.bad)}</s>, sửa thành <b>${H(x.good)}</b>.`);
  }
  function huntPick(i, b) {
    const G = st(), x = G.cur, t = G.op[i]; lock(); mark(G.op.indexOf(x.good), 'ok');
    if (t === x.good) { goodQ(x, b); sayIt(x.full); panel(true, x, ZH ? '' : `<s>${H(x.bad)}</s> → <b>${H(x.good)}</b>`, G.step); }
    else { mark(i, 'no'); const w = ZH && x.why.find(y => y[0] === t); badQ(x, t, w ? 'Câu bạn chọn: ' + H(w[1]) : `Bạn chọn “${H(t)}”, đáp án là <b>${H(x.good)}</b>.`); }
  }

  /* ================= 2. XẾP TOA TÀU ================= */
  const LOCO = `<div class="gk-lo"><svg viewBox="0 0 150 110" aria-hidden="true"><path d="M60 26h78v64H60z" fill="#d8443c"/><path d="M54 18h90v11H54z" fill="#8f1f18"/><path d="M72 36h54v32H72z" fill="#dff1ff"/><path d="M14 50h50v40H20q-10 0-10-14V64q0-14 4-14z" fill="#1f5c8f"/><path d="M22 26h16v26H22z" fill="#123d63"/><path d="M18 20h24v9H18z" fill="#f2a71b"/><path d="M4 90h140v8H4z" fill="#123d63"/><circle cx="30" cy="96" r="13" fill="#39485c"/><circle cx="66" cy="96" r="13" fill="#39485c"/><circle cx="120" cy="96" r="13" fill="#39485c"/><g fill="#c3d3e2"><circle cx="30" cy="96" r="5"/><circle cx="66" cy="96" r="5"/><circle cx="120" cy="96" r="5"/></g><path d="M52 18q6-9 16-5 6-9 18-5 10-8 20 0 12-4 18 4 14-2 22 8z" fill="#fff"/></svg><img src="${HERO}" alt=""><i class="gk-sm"></i><i class="gk-sm b"></i></div>`;
  function trainStart() { const G = st(); reset(); G.step = trainAsk; G.onTime = () => badQ(G.cur, '', 'Hết giờ mất rồi.');
    box().innerHTML = frame('train', `<div class="gk-qs"><div class="gk-q"></div></div><div class="gk-tr0">${K.sky('')}<div class="gk-rl"><div class="gk-tn">${LOCO}<div class="gk-cs"></div></div></div></div><p class="gk-ins"></p><div class="gk-ops gk-tk0"></div>`); trainAsk(); }
  /* câu dài thì gộp vài từ thành một toa, tối đa 7 toa */
  function cars(x) { if (x.tok) return x.tok.slice(); const c = tk(x.a[0]); while (c.length > 7) { let b = 0, m = 99; for (let i = 0; i + 1 < c.length; i++) { const n = c[i].length + c[i + 1].length + Math.random() * 3; if (n < m) { m = n; b = i; } } c.splice(b, 2, c[b] + ' ' + c[b + 1]); } return c; }
  function trainAsk() {
    const G = st(); if (G.n >= G.N) { K.end('Tàu về ga!'); return; } G.n++; const x = pull(G.P.it), c = cars(x); G.put = []; G.miss1 = 0; clear(); setSec(45); K.setT('gkN', count(G));
    G.car = c; G.left = shuf(c.map((_, i) => i)); if (G.left.every((v, i) => v === i)) G.left.reverse(); const q = $('.gk-q'); q.textContent = x.vi || 'Xếp các toa thành câu đúng'; q.style.fontSize = K.pfs(q.textContent) + 'px';
    $('.gk-ins').innerHTML = 'Chạm từng toa theo thứ tự của câu.'; $('.gk-cs').innerHTML = ''; const t = $('.gk-tn'); t.className = 'gk-tn'; $('.gk-rl').scrollLeft = 0;
    $('.gk-ops').innerHTML = G.left.map(i => `<button type="button" class="gk-w ${cn}" data-gk="car" data-i="${i}">${zt(c[i])}</button>`).join('');
  }
  const join = a => ZH ? a.join('') : a.join(' ');
  function car(i, b) {
    const G = st(), x = G.cur; if (G.wait || b.disabled) return; const cur = nrm(join(G.put.concat(i).map(k => G.car[k]))), sp = ZH ? '' : ' ', A = x.a.map(nrm);
    if (!A.some(a => a === cur || a.startsWith(cur + sp))) {
      b.classList.remove('sk'); void b.offsetWidth; b.classList.add('sk'); if (!G.miss1) { G.miss1 = 1; $('.gk-ins').innerHTML = `<b>“${zt(G.car[i])}” chưa tới lượt.</b> Bạn được thử lại một lần.`; return; }
      b.classList.add('miss'); badQ(x, join(G.put.concat(i).map(k => G.car[k])) + ' …', `Toa “${zt(G.car[i])}” chưa đúng chỗ.`); return;
    }
    G.put.push(i); b.disabled = true; b.classList.add('used'); $('.gk-cs').insertAdjacentHTML('beforeend', `<span class="gk-ca ${cn}">${zt(G.car[i])}</span>`); const r = $('.gk-rl'); r.scrollTo({ left: r.scrollWidth, behavior: 'smooth' });
    if (A.includes(cur) && G.put.length === G.car.length) { goodQ(x, r); sayIt(x.full); $('.gk-tn').classList.add('go'); G.wait = true; const n = G.n; setTimeout(() => { if (st() === G && G.ph === 'play' && G.n === n && G.wait) panel(true, x, '', G.step); }, 900); }
  }

  /* ================= 3. LEO NÚI TUYẾT ================= */
  const PT = [60, 110, 165, 225, 262, 232, 188, 148, 165, 194, 180].map((x, i) => [x, 214 - i * 17.5]);
  const MOUNT = `<svg viewBox="0 0 360 240" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><rect width="360" height="240" class="gk-s1"/><circle cx="312" cy="40" r="26" class="gk-ha"/><circle cx="312" cy="40" r="17" fill="#ffe08a"/><path d="M-20 240L70 120 150 240zM220 240L310 110 400 240z" class="gk-h1"/><path d="M180 26L-14 240H374z" fill="#6f9fc4"/><path d="M180 26L374 240H214L196 130z" fill="#5b8ab0"/><path d="M180 26L116 97q14 10 26-2 12 14 26 2 14 14 28 0 12 12 24 2 12 8 24-2z" class="gk-sn"/><path d="M0 240V222Q90 204 180 220T360 216V240z" class="gk-sn"/><polyline points="${PT.map(p => p.join()).join(' ')}" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="2 7" stroke-linecap="round"/><path d="M180 38V6" stroke="#8a4a24" stroke-width="3"/><path d="M181 6l24 7-24 8z" fill="#d8443c"/><g class="gk-dt">${PT.slice(1).map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="6"/>`).join('')}</g></svg>`;
  function climbStart() { const G = st(); reset(); G.pos = 0; G.top = 0; G.N = Infinity; G.step = climbAsk; G.onTime = () => { lock(); mark(G.cur.a, 'ok'); slip(); badQ(G.cur, undefined, 'Hết giờ mất rồi.'); };
    box().innerHTML = frame('climb', `<div class="gk-mt"><div class="gk-mi">${MOUNT}<img src="${HERO}" alt=""></div></div><div class="gk-qb"></div><div class="gk-ops"></div>`); at(); climbAsk(); }
  function at() { const G = st(), p = PT[G.pos], i = $('.gk-mi img'); i.style.left = p[0] / 3.6 + '%'; i.style.top = p[1] / 2.4 + '%'; box().querySelectorAll('.gk-dt circle').forEach((c, k) => c.classList.toggle('on', k < G.pos)); K.setT('gkN', G.top ? 'Bậc ' + G.pos + ' · 🚩' + G.top : 'Bậc ' + G.pos + '/10'); }
  const slip = () => { const G = st(); if (G.pos) G.pos--; at(); };
  function climbAsk() {
    const G = st(); if (G.pos >= 10) { if (G.mode !== 2) { K.end('Lên tới đỉnh!'); return; } G.top++; G.pos = 0; at(); }
    G.n++; const lv = G.pos < 4 ? 1 : G.pos < 7 ? 2 : 3; let L = G.P.it.filter(x => x.lv === lv && !G.used.has(x.id)); if (!L.length) L = G.P.it.filter(x => !G.used.has(x.id)); const x = pull(L.length ? L : G.P.it); clear(); setSec(25);
    $('.gk-qb').innerHTML = (x.sub ? `<small>${H(x.sub)}</small>` : '') + `<div class="${ZH && isHan(x.p) ? 'cn' : ''}">${zt(x.p, x.q)}</div>`; $('.gk-ops').innerHTML = optT(x.o, x.q);
  }
  function climbPick(i, b) {
    const G = st(), x = G.cur; lock(); mark(x.a, 'ok');
    if (i === x.a) { goodQ(x, b); G.pos++; at(); if (ZH ? isHan(x.full) : x.full) sayIt(x.full); panel(true, x, '', G.step); }
    else { mark(i, 'no'); slip(); const w = ZH && x.why && x.why.find(y => y[0] === x.o[i]); badQ(x, ZH ? x.o[i] : i, w && w[1] ? 'Đáp án bạn chọn: ' + H(w[1]) : ''); }
  }

  /* ---------- đăng ký với khung trò chơi ---------- */
  const act = (a, b) => { const G = st(); if (a === 'next') { if (!G.wait || !G.next) return; const f = G.next; G.wait = false; G.next = null; f(); } else if (a === 'word') word(+b.dataset.i, b); else if (a === 'car') car(+b.dataset.i, b); else if (a === 'opt' && !G.wait && !b.disabled) (G.g === 'hunt' ? huntPick : climbPick)(+b.dataset.i, b); };
  const key = e => { if (/^[1-9]$/.test(e.key)) { const L = [...box().querySelectorAll('.gk-ops button')], b = L[e.key - 1]; if (b && !b.disabled) b.click(); } };
  const miss = x => `<div><button type="button" class="gk-ib sm" data-gk="say" data-t="${H(x.full || x.p)}" aria-label="Nghe">🔊</button><p>${x.s ? `<small class="${cn}"><s>${H(x.s)}</s></small>` : ''}<b class="${cn}">${H(x.full || x.p + ' → ' + x.o[x.a])}</b>${x.vi ? `<br>${H(x.vi)}` : ''}${x.exp ? `<small>${rich(x.exp)}</small>` : ''}</p></div>`;
  const n10 = ZH ? 'Tối đa 10 câu' : '10 câu';
  const N = { unit: 'câu', gm: 1, log, miss, act, key };
  const M = { hunt: `<div class="gk-cm"><img src="${HERO}" alt=""></div>`, train: '', climb: '' };
  const chip = (x, y, w, t, c) => `<g transform="translate(${x} ${y})"><rect width="${w}" height="30" rx="9" fill="${c || '#fff'}" stroke="${c ? '#e8a020' : '#9cc6e6'}" stroke-width="2.5"/><text x="${w / 2}" y="21" text-anchor="middle" font-family="Baloo 2,Nunito,sans-serif" font-weight="800" font-size="16" fill="#17395c">${t}</text></g>`;
  GK.reg('hunt', Object.assign({ t: 'Săn lỗi', d: 'Tìm chỗ sai trong câu rồi sửa lại', how: 'Mỗi câu có một chỗ sai. Chạm vào chỗ đó, rồi chọn cách sửa đúng. Tìm nhầm lần đầu không mất khiên.', m: [['Tiêu chuẩn', n10 + ' · 3 khiên · không tính giờ'], ['Tính giờ', n10 + ' · 3 khiên · 35 giây mỗi câu'], ['Sinh tồn', '1 khiên · không giới hạn số câu']], cover: K.sky(ZH ? chip(50, 52, 44, '我') + chip(100, 52, 44, '是', '#ffe9a8') : chip(46, 52, 50, 'She') + chip(102, 52, 44, 'go', '#ffe9a8')) + M.hunt, start: huntStart, pool: id => pool('hunt', id) }, N));
  GK.reg('train', Object.assign({ t: 'Xếp toa tàu', d: 'Nối các toa thành câu đúng', how: 'Đọc nghĩa ở trên, chạm từng toa theo thứ tự để thành câu đúng. Đủ toa thì tàu chạy. Chạm nhầm lần đầu không mất khiên.', m: [['Tiêu chuẩn', '8 câu · 3 khiên · không tính giờ'], ['Tính giờ', '8 câu · 3 khiên · 45 giây mỗi câu'], ['Sinh tồn', '1 khiên · không giới hạn số câu']], cover: K.sky('') + `<div class="gk-ctn">${LOCO}<span></span><span></span></div>`, start: trainStart, pool: id => pool('train', id) }, N));
  GK.reg('climb', Object.assign({ t: 'Leo núi tuyết', d: 'Đúng lên một bậc, sai tụt một bậc', how: 'Chọn đáp án đúng để leo lên. Sai thì tụt một bậc và có lời giải. Câu dễ ở chân núi, câu khó ở gần đỉnh. Lên bậc 10 là tới đỉnh.', lives: [5, 3, 1], m: [['Tiêu chuẩn', '10 bậc · 5 khiên · không tính giờ'], ['Tính giờ', '10 bậc · 3 khiên · 25 giây mỗi câu'], ['Sinh tồn', '1 khiên · hết đỉnh này leo đỉnh khác']], cover: MOUNT.replace('<svg', '<svg class="gk-bg"') + `<div class="gk-cm mt"><img src="${HERO}" alt=""></div>`, start: climbStart, pool: id => pool('climb', id) }, N));

  const list = id => ['hunt', 'train', 'climb'].filter(k => { const P = pool(k, id); return P && P.it.length >= 4; });
  GK.gmHas = id => list(id).length > 0;
  GK.gmHub = id => { const L = list(id); return L.length ? `<h2 style="margin-top:0">🎮 Trò chơi</h2><p>Câu hỏi lấy từ bài tập của ${ZH ? 'buổi' : 'chủ điểm'} này. Mỗi câu đều có lời giải, câu sai tự vào Sổ lỗi.</p><div class="gk-hub">${L.map(k => GK.card(id, k)).join('')}</div>` : '<p class="muted">Phần này chưa đủ câu để chơi.</p>'; };
  if (ZH) VIEWS.ggame = bar => (typeof bar === 'string' ? bar : '') + `<div class="card">${GK.gmHub(curL().id)}</div>`;

  const css = D.createElement('style'); css.textContent = `
.gk-gm{height:auto;min-height:100%;overflow:visible;padding-bottom:calc(20px + env(safe-area-inset-bottom))}.gk-gm s{text-decoration-thickness:2px}
.gk-ins{margin:16px 18px 10px;text-align:center;font-size:16px;line-height:1.45;color:var(--gm)}.gk-ins b{color:var(--gt)}
.gk-bd{margin:0 14px;padding:22px 14px;background:var(--gs);border-radius:28px;box-shadow:0 5px 0 var(--gl);display:flex;flex-wrap:wrap;gap:9px 7px;justify-content:center;align-items:center}.gk-bd span{font-size:26px}
.gk-w{min-height:46px;padding:7px 13px;border:0;border-radius:15px;background:var(--gb);box-shadow:inset 0 0 0 2px var(--gl),0 3px 0 var(--gl);font-weight:800;font-size:18px;line-height:1.25;cursor:pointer}.gk .gk-w.cn{font-size:25px;font-weight:400;line-height:1.45}.gk-w ruby rt,.gk-op ruby rt,.gk-ca ruby rt,.gk-qb ruby rt,.gk-pn ruby rt{font:600 12px/1.2 var(--font);color:inherit;opacity:.85}
.gk .gk-w.hit{background:#ffe9a8;box-shadow:inset 0 0 0 2.5px #e8a020;color:#17395c}.gk .gk-w.miss{background:#ffe0dc;box-shadow:inset 0 0 0 2px #d8443c;color:#17395c}.gk-w.used{opacity:.28}.gk-w.sk{animation:gksh .4s}
.gk-ops{display:grid;gap:10px;margin:16px 14px 0}.gk-op{min-height:52px;padding:10px 18px;border:0;border-radius:18px;background:var(--gs);box-shadow:inset 0 0 0 2px var(--gl),0 3px 0 var(--gl);font-weight:700;font-size:17px;line-height:1.35;text-align:left;cursor:pointer}.gk .gk-op.cn{font-size:23px;font-weight:400;line-height:1.6}.gk .gk-op.ok{background:#d9f3d0;box-shadow:inset 0 0 0 2.5px #45a33a;color:#17395c}.gk .gk-op.no{background:#ffe0dc;box-shadow:inset 0 0 0 2.5px #d8443c;color:#17395c}
.gk-gf{position:relative;width:132px;margin:auto auto 0;padding-top:20px}.gk-gf img{width:100%;display:block}.gk-gf svg{position:absolute;width:52px;right:-14px;bottom:4px}
.gk-pn{position:fixed;left:50%;bottom:0;width:min(100%,620px);transform:translate(-50%,105%);visibility:hidden;transition:transform .2s;z-index:8;background:var(--gs);border-radius:28px 28px 0 0;box-shadow:0 -8px 30px rgba(20,50,90,.25);padding:16px 18px calc(16px + env(safe-area-inset-bottom));max-height:62vh;display:flex;flex-direction:column}.gk-pn.on{transform:translate(-50%,0);visibility:visible}.gk-pb{overflow:auto;min-height:0}.gk-pn p{margin:6px 0 0;font-size:16px;line-height:1.45}.gk-ph{font:800 19px/1.3 var(--serif)}.gk-pn.ok .gk-ph{color:#23772c}.gk-pn.no .gk-ph{color:#b8322a}[data-theme=dark] .gk-pn.ok .gk-ph{color:#9be08f}[data-theme=dark] .gk-pn.no .gk-ph{color:#ffb0a8}.gk-fl{font-weight:800;font-size:18px!important}.gk-fl.cn{font-weight:400;font-size:24px!important}.gk-vi{color:var(--gm)}.gk-pn .gk-go{flex:none;margin-top:14px;min-height:54px}
.gk-tr0{position:relative;height:230px;overflow:hidden;margin-top:6px}.gk-tr0>.gk-bg{z-index:0}.gk-rl{position:absolute;left:0;right:0;bottom:22px;overflow-x:auto;overflow-y:hidden;padding:44px 16px 0;scrollbar-width:none}.gk-rl::-webkit-scrollbar{display:none}.gk-tr0:after{content:"";position:absolute;left:0;right:0;bottom:10px;height:14px;background:repeating-linear-gradient(90deg,#8a4a24 0 10px,transparent 10px 24px) 0 6px/100% 8px no-repeat,linear-gradient(#5f7288,#5f7288) 0 2px/100% 4px no-repeat}
.gk-tn{display:flex;align-items:flex-end;width:max-content;position:relative;z-index:1}.gk-tn.go{animation:gktr 1.1s ease-in forwards}.gk-lo{position:relative;width:132px;flex:none}.gk-lo svg{display:block;width:100%}.gk-lo img{position:absolute;width:38%;left:51%;bottom:29%;clip-path:inset(0 0 26% 0)}.gk-sm{position:absolute;left:15%;top:-6px;width:20px;height:20px;border-radius:50%;background:#fff;opacity:0;animation:gksm 1.8s infinite}.gk-sm.b{animation-delay:.9s}
.gk-cs{display:flex;align-items:flex-end}.gk-ca{position:relative;margin:0 0 9px 9px;min-width:58px;min-height:46px;padding:10px 13px;border-radius:11px 11px 5px 5px;background:#fff;border:3px solid #1f5c8f;color:#17395c;font-weight:800;font-size:18px;line-height:1.2;text-align:center;white-space:nowrap;animation:gkin .25s}.gk-ca.cn{font-size:25px;font-weight:400}.gk-ca:before{content:"";position:absolute;left:-13px;bottom:4px;width:11px;height:4px;background:#39485c}.gk-ca:after{content:"";position:absolute;left:9px;right:9px;bottom:-12px;height:14px;background:radial-gradient(circle at 7px 7px,#c3d3e2 0 2.5px,#39485c 3px 7px,transparent 7.5px) left/14px 14px no-repeat,radial-gradient(circle at 7px 7px,#c3d3e2 0 2.5px,#39485c 3px 7px,transparent 7.5px) right/14px 14px no-repeat}
.gk-tk0{display:flex;flex-wrap:wrap;justify-content:center;gap:11px 9px}.gk-tk0 .gk-w{background:var(--gs)}
.gk-mt{margin:10px 14px 0;border-radius:26px;overflow:hidden}.gk-mi{position:relative;aspect-ratio:3/2;max-width:400px;margin:auto}.gk-mt{background:#c4e3fb}[data-theme=dark] .gk-mt{background:#17335a}.gk-mi svg{display:block;width:100%;height:100%}.gk-mi img{position:absolute;width:15%;transform:translate(-50%,-92%);transition:left .5s,top .5s}.gk-dt circle{fill:#fff;stroke:#2f6690;stroke-width:2}.gk-dt circle.on{fill:#f2a71b;stroke:#8a5a00}
.gk-qb{margin:14px 14px 0;font-size:19px;font-weight:800;line-height:1.45;white-space:pre-line;text-align:center}.gk-qb small{display:block;font-size:15px;font-weight:600;color:var(--gm);margin-bottom:3px}.gk-qb .cn{font-size:26px;line-height:1.6}
.gk-ctn{position:absolute;left:12%;bottom:9%;display:flex;align-items:flex-end;width:80%}.gk-ctn .gk-lo{width:46%}.gk-ctn>span{width:21%;aspect-ratio:1.5;margin:0 0 5% 3%;border:3px solid #1f5c8f;border-radius:7px;background:#fff}.gk-cm.mt{width:20%;right:27%;bottom:33%}.gk-hub .gk-cm.mt{width:26%;right:22%}
@keyframes gktr{to{transform:translateX(-130%)}}@keyframes gksm{0%{opacity:.9;transform:scale(.4)}100%{opacity:0;transform:translate(26px,-34px) scale(1.5)}}
@media(max-width:560px){.gk-hub .gk-ctn{left:4%;width:112%}}@media(min-width:640px) and (max-height:820px){.gk-mi{max-width:300px}}
@media(prefers-reduced-motion:reduce){.gk-sm{display:none}}`; D.head.appendChild(css);
})();
