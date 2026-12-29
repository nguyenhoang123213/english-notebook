'use strict';
/* IELTS Master – Phase 1: Dashboard, Lộ trình học, Sổ lỗi (Error Notebook).
   Chạy sau App.js, dùng dữ liệu thật trong S (gmRes, srs, log, ltRes, spRes, writingSubs, enb, ipath). Không có số liệu giả. */
(function () {
  const hash = s => { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0; return (h >>> 0).toString(36); };
  const norm = s => String(s || '').toLowerCase().replace(/[’‘]/g, "'").replace(/\s+/g, ' ').trim().replace(/[.!?,]+$/, '');
  const E = () => (S.enb = S.enb || {});
  const P = () => { const p = S.ipath = S.ipath || {}; p.goal = p.goal || { band: '6.5', date: '' }; p.done = p.done || {}; p.skip = p.skip || {}; return p; };
  const fmtD = ts => { const d = new Date(ts); return d.getDate() + '/' + (d.getMonth() + 1); };
  const bar = (p, c) => `<div class="bar" style="margin:6px 0"><i style="width:${Math.round(100 * Math.max(0, Math.min(1, p)))}%${c ? ';background:' + c : ''}"></i></div>`;

  /* ============ SỔ LỖI ============ */
  const IELTS = window.IELTS = {};
  IELTS.res = (meta, q, user, ok) => {
    if (user === undefined || user === null || user === '') return;
    const id = meta.id || hash((meta.src || '') + '|' + (meta.ref || '') + '|' + q.q), B = E(), e = B[id];
    if (!ok) {
      const aTxt = q.t === 'mcq' ? q.o[q.a] : q.a[0], uTxt = q.t === 'mcq' ? q.o[+user] : String(user);
      if (e) { e.n++; e.user = uTxt; e.last = Date.now(); e.streak = 0; e.mastered = false; }
      else B[id] = { id, src: meta.src, ref: meta.ref, cat: meta.cat || meta.title || 'Khác', skill: meta.skill || (meta.src === 'gm' ? 'Ngữ pháp' : meta.src === 'vx' ? 'Từ vựng' : 'AI'), q: q.q, t: q.t, o: q.o || null, a: q.a, aTxt, user: uTxt, exp: q.exp || '', n: 1, first: Date.now(), last: Date.now(), streak: 0, mastered: false };
    } else if (e) { e.streak = (e.streak || 0) + 1; if (e.streak >= 2) e.mastered = true; }
  };
  /* Bài tập từ vựng (vx.js) → sổ lỗi, chỉ các dạng ôn lại được bằng chữ */
  if (window.VX && VX.cfg) VX.cfg.onResult = (q, ok, S0) => {
    if (!q.it || q.mk || /^listen/.test(q.gk) || (q.type !== 'mcq' && q.type !== 'type') || (q.type === 'type' && !q.acc)) return;
    const it = q.it, exp = `${it.t}${it.r ? ' /' + it.r + '/' : ''} — ${it.m}.${it.ex ? ' Ví dụ: ' + it.ex + (it.exM ? ' (' + it.exM + ')' : '') : ''}`;
    const stem = (q.p + (q.big && q.big !== '🔊' ? ' ' + q.big : '') + (q.sub ? ' (' + q.sub + ')' : '')).trim();
    const item = q.type === 'mcq' ? { t: 'mcq', q: stem, o: q.o, a: q.a, exp: (q.why ? q.why + ' ' : '') + exp } : { t: 'fill', q: stem, a: q.acc, exp: (q.why ? q.why + ' ' : '') + exp };
    IELTS.res({ src: 'vx', ref: it.id, cat: q.gk === 'spell' ? 'Chính tả từ' : 'Từ vựng', skill: 'Từ vựng' }, item, q.type === 'mcq' ? S0.sel : S0.val, ok);
    save();
  };
  if (window.AI && AI.cfg) AI.cfg.onResult = (q, user, ok, title) => { IELTS.res({ src: 'ai', ref: title, cat: 'AI luyện thêm', skill: 'AI' }, q, user, ok); save(); };

  /* ---- bộ làm bài chung (overlay) ---- */
  let Q = null; IELTS.state = () => Q;
  IELTS.quiz = opt => {
    Q = { items: opt.items, i: 0, sc: 0, sel: null, val: '', chk: false, ok: null, title: opt.title, done: opt.onDone, pass: opt.pass, passage: opt.passage || null, audio: opt.audio || null, script: opt.script || null, plays: 0 };
    let o = document.getElementById('iqo'); if (!o) { o = document.createElement('div'); o.id = 'iqo'; document.body.appendChild(o); } o.className = 'vxo vx-en'; document.body.style.overflow = 'hidden'; qDraw();
  };
  const qClose = () => { const fin = Q && Q.fin; const o = document.getElementById('iqo'); if (o) o.remove(); document.body.style.overflow = ''; const cb = Q && Q.done; const r = Q && Q.i >= Q.items.length ? Math.round(100 * Q.sc / Q.items.length) : null; Q = null; if (cb && r !== null) cb(r); render(); };
  function qDraw() {
    const o = document.getElementById('iqo'); if (!o || !Q) return;
    if (Q.i >= Q.items.length) { const pct = Math.round(100 * Q.sc / Q.items.length), msg = Q.pass ? (pct >= Q.pass ? `✔ Đạt (≥ ${Q.pass}%). ${Q.passMsg || ''}` : `Chưa đạt ngưỡng ${Q.pass}%. Hãy học bài rồi thử lại.`) : (pct >= 85 ? 'Rất tốt!' : pct >= 60 ? 'Khá ổn, ôn lại các câu sai.' : 'Cần ôn thêm.'); o.innerHTML = `<div class="vx-w"><div class="vx-top"><b>${esc(Q.title)}</b><span class="vx-sp"></span></div><div class="vx-card" style="text-align:center"><div class="vx-score">${pct}%</div><h2>${Q.sc}/${Q.items.length} câu đúng</h2><p class="vx-mut">${esc(msg)}</p>${Q.script ? `<details style="text-align:left;margin:10px 0"><summary><b>Xem kịch bản bài nghe</b></summary><p class="vx-sm" style="white-space:pre-wrap">${esc(Q.script)}</p></details>` : ''}<button class="vx-btn pri big" data-iq="close">Đóng</button></div></div>`; return; }
    const q = Q.items[Q.i], ch = Q.chk;
    const qk = q.kind || (q.t === 'mcq' ? 'Trắc nghiệm' : 'Điền đáp án'), chips = (q.obj ? `<div class="vx-sm vx-mut" style="margin:-2px 0 8px">🎯 ${esc(q.obj)}</div>` : '');
    let h = (Q.passage ? `<details open style="margin-bottom:12px"><summary><b>Bài đọc</b> (bấm để thu/mở)</summary><div class="vx-sm" style="white-space:pre-wrap;max-height:34vh;overflow:auto;line-height:1.6;padding:8px;border:1px solid var(--line,#ddd);border-radius:8px">${esc(Q.passage)}</div></details>` : '') + (Q.audio ? `<div style="margin-bottom:12px"><button class="vx-btn pri" data-iq="audio">🔊 ${Q.plays ? 'Nghe lại' : 'Phát bài nghe'}</button> <span class="vx-sm vx-mut">đã nghe ${Q.plays} lần (thi thật chỉ nghe 1 lần)</span></div>` : '') + `<div><span class="vx-kind">${esc(qk)}</span>${q.diff ? `<span class="vx-kind" style="margin-left:6px">${esc(q.diff)}</span>` : ''}</div>${q.obj ? chips : ''}<div class="vx-p">${esc(q.q)}</div>`;
    h += q.t === 'mcq' ? `<div class="vx-opts">${q.o.map((x, i) => `<button class="vx-opt ${ch ? (i === q.a ? 'right' : (Q.sel === i ? 'wrong' : '')) : (Q.sel === i ? 'sel' : '')}" data-iq="opt" data-i="${i}" ${ch ? 'disabled' : ''}><kbd>${i + 1}</kbd> ${esc(x)}</button>`).join('')}</div>` : `<input class="vx-in" id="iqin" value="${esc(Q.val)}" ${ch ? 'disabled' : ''} autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Gõ đáp án rồi nhấn Enter">`;
    if (ch) h += `<div class="vx-fb ${Q.ok ? 'ok' : 'bad'}"><b>${Q.ok ? '✔ Chính xác!' : '✘ Chưa đúng.'}</b> Đáp án: <b>${esc(q.t === 'mcq' ? q.o[q.a] : q.a[0])}</b>${q.t === 'fill' && q.a.length > 1 ? `<div class="vx-sm">Cũng chấp nhận: ${esc(q.a.slice(1).join(' / '))}</div>` : ''}<div class="vx-sm" style="margin-top:6px">${esc(q.exp || '')}</div></div>`;
    o.innerHTML = `<div class="vx-w"><div class="vx-top"><b>${esc(Q.title)}</b><span class="vx-mut vx-sm">Câu ${Q.i + 1}/${Q.items.length} · đúng ${Q.sc}</span><span class="vx-sp"></span><button class="vx-btn sm" data-iq="close">✕ Dừng</button></div><div class="vx-bar"><i style="width:${Math.round(100 * Q.i / Q.items.length)}%"></i></div><div class="vx-card">${h}<div class="vx-row" style="margin-top:14px">${ch ? `<button class="vx-btn pri big" data-iq="next">${Q.i + 1 >= Q.items.length ? 'Xem kết quả' : 'Câu tiếp theo →'} <kbd>Enter</kbd></button>` : `<button class="vx-btn pri big" data-iq="check">Kiểm tra <kbd>Enter</kbd></button>`}</div></div></div>`;
    const inp = document.getElementById('iqin'); if (inp && !ch) inp.focus();
  }
  function qCheck() {
    const q = Q.items[Q.i]; if (Q.chk) return; if (q.t === 'mcq' && Q.sel == null) return; if (q.t === 'fill' && !Q.val.trim()) return;
    Q.chk = true; Q.ok = q.t === 'mcq' ? Q.sel === q.a : q.a.some(a => norm(a) === norm(Q.val)); if (Q.ok) Q.sc++;
    IELTS.res(q._meta || { src: 'gm', ref: 'quiz', title: 'Khác' }, q, q.t === 'mcq' ? Q.sel : Q.val, Q.ok); save(); qDraw();
  }
  document.addEventListener('click', e => {
    const el = e.target.closest('[data-iq]'); if (!el || !Q) return; const a = el.dataset.iq;
    if (a === 'close') qClose(); else if (a === 'opt') { if (!Q.chk) { Q.sel = +el.dataset.i; qDraw(); } } else if (a === 'check') qCheck(); else if (a === 'audio') { Q.plays++; speak(Q.audio.replace(/^\s*[AB]:\s*/gm, ''), 0.9); qDraw(); }
    else if (a === 'next') { if (!Q.chk) return; Q.i++; Q.sel = null; Q.val = ''; Q.chk = false; Q.ok = null; qDraw(); }
  });
  document.addEventListener('input', e => { if (e.target.id === 'iqin' && Q) Q.val = e.target.value; });
  window.addEventListener('keydown', e => {
    if (!Q || !document.getElementById('iqo')) return; e.stopPropagation(); if (e.key === 'Escape') return qClose();
    if (Q.i >= Q.items.length) return; const q = Q.items[Q.i];
    if (e.key === 'Enter') { e.preventDefault(); if (Q.chk) { Q.i++; Q.sel = null; Q.val = ''; Q.chk = false; Q.ok = null; qDraw(); } else qCheck(); return; }
    if (e.target.id === 'iqin') return; if (q.t === 'mcq' && !Q.chk && /^[1-9]$/.test(e.key) && +e.key <= q.o.length) { Q.sel = +e.key - 1; qDraw(); }
  }, true);

  /* ============ LỘ TRÌNH ============ */
  const PATH = [
    { id: 's1', name: 'Giai đoạn 1 · Foundation', sub: 'Nền tảng: phát âm, ngữ pháp cơ bản, từ vựng đầu tiên', L: [
      { k: 'man', id: 'ipa', t: 'Bảng IPA và phát âm cơ bản', v: 'ipa', hint: 'Dùng mục “Tra IPA”, tự tick khi bạn đọc được các âm chính.' },
      { k: 'gm', id: 'gm-present-simple' }, { k: 'gm', id: 'gm-present-continuous' }, { k: 'gm', id: 'gm-past-simple' }, { k: 'gm', id: 'gm-past-continuous' }, { k: 'gm', id: 'gm-modals' },
      { k: 'vocab', id: 'gia-dinh-giao-duc-som' }, { k: 'shadow', n: 5, t: 'Shadowing: 5 câu đạt ≥ 70%', v: 'shadow' }] },
    { id: 's2', name: 'Giai đoạn 2 · Pre-IELTS', sub: 'Ngữ pháp nâng cao, từ vựng học thuật, kỹ năng nghe nền tảng', L: [
      { k: 'gm', id: 'gm-present-perfect' }, { k: 'gm', id: 'gm-present-perfect-continuous' }, { k: 'gm', id: 'gm-past-perfect' }, { k: 'gm', id: 'gm-past-perfect-continuous' }, { k: 'gm', id: 'gm-future' },
      { k: 'vocab', id: 'phat-trien-tre-em' }, { k: 'lt', n: 3, t: 'Nghe chép: hoàn thành 3 bài', v: 'lt' }] },
    { id: 's3', name: 'Giai đoạn 3 · IELTS Intermediate', sub: 'Dạng bài IELTS, chiến thuật và luyện kỹ năng', L: [
      { k: 'vocab', id: 'du-lich-canh-quan' }, { k: 'vocab', id: 'che-do-dinh-duong-suc-khoe-tap-luyen' }, { k: 'lt', n: 8, t: 'Nghe chép: 8 bài', v: 'lt' }, 
      { k: 'write', n: 3, t: 'Writing: nộp 3 bài', v: 'write' }, { k: 'shadow', n: 15, t: 'Shadowing: 15 câu đạt ≥ 70%', v: 'shadow' }] },
    { id: 's4', name: 'Giai đoạn 4 · IELTS Advanced', sub: 'Nâng band: luyện đề, viết và nghe sâu', L: [
      { k: 'lt', n: 15, t: 'Nghe chép: 15 bài', v: 'lt' }, { k: 'write', n: 10, t: 'Writing: nộp 10 bài', v: 'write' },
      { k: 'gm', id: 'gm-relative' }, { k: 'gm', id: 'gm-conditionals' }, { k: 'gm', id: 'gm-passive' }, { k: 'gm', id: 'gm-reported' },
      { k: 'soon', t: 'Thi thử đầy đủ 4 kỹ năng (Mock Test)', hint: 'Thuộc Phase 3, chưa làm.' }] }
  ];
  const sum = o => Object.values(o || {}).reduce((a, b) => a + b, 0);
  function gmProg(id) { const g = (S.grammar || []).find(x => x.id === id); if (!g) return { miss: true }; const st = gmStat(g), n = Math.min(st.n, g.sets.length) || st.n, k = Math.min(n, st.done), avg = st.avg; const skip = P().skip[id]; return { g, n, k, avg, p: skip ? 1 : n ? Math.min(1, k / n) : 0, done: !!skip || (n > 0 && k >= Math.ceil(0.7 * n) && avg >= 70), skip: !!skip, label: skip ? 'Đã qua bài kiểm tra bỏ qua' : `${k}/${n} bộ · trung bình ${Math.round(avg)}%` }; }
  function vocProg(id) { const tp = S.topics.find(x => x.id === id); if (!tp) return { miss: true }; const n = tp.words.length, k = tp.words.filter(w => !notYet(w)).length; return { tp, n, k, p: n ? k / n : 0, done: n > 0 && k / n >= 0.8, label: `${k}/${n} từ đã học qua thẻ` }; }
  const cnt = {
    lt: () => Object.keys(S.ltRes || {}).length, lc: () => Object.keys(S.lcRes || {}).length, dict: () => Object.keys(S.dict || {}).length,
    write: () => Object.values(S.writingSubs || {}).reduce((a, b) => a + b.length, 0), shadow: () => Object.values(S.spRes || {}).filter(v => typeof v === 'number' && v >= 70).length
  };
  function lessonInfo(l) {
    if (l.k === 'gm') { const p = gmProg(l.id); return p.miss ? { title: l.id, miss: true, label: 'Chưa nạp bài này' } : Object.assign({ title: p.g.title + ' — ' + (p.g.vi || '') }, p); }
    if (l.k === 'vocab') { const p = vocProg(l.id); return p.miss ? { title: 'Từ vựng: ' + l.id, miss: true, label: 'Chủ đề chưa có trong máy' } : Object.assign({ title: 'Từ vựng: ' + p.tp.name }, p); }
    if (l.k === 'man') { const d = !!P().done[l.id]; return { title: l.t, p: d ? 1 : 0, done: d, label: d ? 'Đã tự đánh dấu' : 'Tự đánh dấu khi xong', man: true }; }
    if (l.k === 'soon') return { title: l.t, soon: true, p: 0, done: false, label: l.hint };
    let n = 0; try { n = cnt[l.k](); } catch (e) { } return { title: l.t, p: Math.min(1, n / l.n), done: n >= l.n, label: `${Math.min(n, l.n)}/${l.n}` };
  }
  const stageStat = st => { const inf = st.L.map(lessonInfo), real = inf.filter(x => !x.soon && !x.miss); return { inf, done: real.filter(x => x.done).length, tot: real.length, p: real.length ? real.reduce((a, x) => a + (x.done ? 1 : x.p || 0), 0) / real.length : 0 }; };
  function nextLesson() { for (const st of PATH) { for (let i = 0; i < st.L.length; i++) { const x = lessonInfo(st.L[i]); if (!x.done && !x.soon && !x.miss) return { st, i, l: st.L[i], x }; } } return null; }
  function openLesson(l) {
    if (l.k === 'gm') { ui.view = 'gm'; ACT.gmOpen({ dataset: { id: l.id } }); return; }
    if (l.k === 'vocab') { const t = S.topics.find(x => x.id === l.id); if (t && learnedOf(t).k < learnedOf(t).n) ACT.newW({ dataset: { tid: l.id } }); else startCards(l.id); return; }
    if (l.v) { ui.view = l.v; render(); window.scrollTo(0, 0); }
  }
  VIEWS.path = () => {
    const stats = PATH.map(stageStat);
    return `<h1>Lộ trình học</h1><p class="muted" style="margin-top:0">4 giai đoạn từ nền tảng đến IELTS nâng cao. Mỗi bài có <b>điều kiện hoàn thành tính từ dữ liệu thật</b> của bạn: bộ bài tập ngữ pháp (≥ 70% số bộ, trung bình ≥ 70%), từ vựng (≥ 80% từ đã qua thẻ), số bài kỹ năng đã làm. Có thể mở bất kỳ bài nào, lộ trình chỉ gợi ý thứ tự.</p>` + PATH.map((st, si) => {
      const s = stats[si], locked = si > 0 && stats[si - 1].p < 0.8 && s.p === 0;
      return `<div class="panel" style="${locked ? 'opacity:.85' : ''}"><div class="row"><h2 style="margin:0">${esc(st.name)}</h2><span class="sp"></span><span class="chip ${s.p >= 1 ? 't' : ''}">${s.done}/${s.tot} bài</span></div><div class="muted small">${esc(st.sub)}${locked ? ' · 🔒 nên hoàn thành ≥ 80% giai đoạn trước' : ''}</div>${bar(s.p)}` + st.L.map((l, i) => { const x = s.inf[i]; if (x.miss) return ''; return `<div class="row" style="padding:8px 0;border-top:1px solid var(--line);align-items:flex-start;gap:10px"><span style="font-size:20px">${x.soon ? '🕓' : x.miss ? '⚠️' : x.done ? '✅' : x.p > 0 ? '🔶' : '⬜'}</span><div style="flex:1;min-width:0"><b>${esc(x.title)}</b><div class="small muted">${esc(x.label)}${x.skip ? '' : ''}${l.hint && !x.soon ? ' · ' + esc(l.hint) : ''}</div>${!x.soon && !x.miss && !x.man ? bar(x.p) : ''}</div><div class="row" style="gap:6px">${x.soon || x.miss ? '' : `<button class="btn sm pri" data-act="ipOpen" data-s="${si}" data-i="${i}">${x.done ? 'Xem lại' : x.p > 0 ? 'Tiếp tục' : 'Bắt đầu'}</button>`}${l.k === 'gm' && !x.miss && !x.done ? `<button class="btn sm" data-act="ipSkip" data-s="${si}" data-i="${i}" title="Làm 10 câu, đạt ≥ 80% thì tính là đã thành thạo">⏭ Kiểm tra bỏ qua</button>` : ''}${x.man ? `<button class="btn sm" data-act="ipMan" data-s="${si}" data-i="${i}">${x.done ? '↺ Bỏ tick' : '✔ Đã xong'}</button>` : ''}</div></div>`; }).join('') + '</div>';
    }).join('');
  };

  /* ============ SỔ LỖI (giao diện) ============ */
  const eu = () => ui.enb = ui.enb || { cat: 'all', st: 'open', n: 30 };
  const enbList = () => { const f = eu(); return Object.values(E()).filter(e => (f.cat === 'all' || e.cat === f.cat) && (f.st === 'all' || (f.st === 'open' ? !e.mastered : e.mastered))).sort((a, b) => b.n - a.n || b.last - a.last); };
  VIEWS.enb = () => {
    const B = Object.values(E()), open = B.filter(e => !e.mastered), f = eu(), cats = {}; B.forEach(e => { const c = cats[e.cat] = cats[e.cat] || { n: 0, open: 0, times: 0 }; c.n++; c.times += e.n; if (!e.mastered) c.open++; });
    const list = enbList(), top = Object.entries(cats).sort((a, b) => b[1].times - a[1].times), max = top.length ? top[0][1].times : 1;
    if (!B.length) return `<h1>Sổ lỗi</h1><div class="panel"><p>Chưa có lỗi nào. Sổ lỗi tự động ghi lại mọi câu bạn làm sai ở <b>bài tập ngữ pháp</b>, <b>bài tập từ vựng</b> và <b>đề do AI soạn</b>. Hãy làm vài bài tập rồi quay lại đây.</p></div>`;
    return `<h1>Sổ lỗi</h1><p class="muted" style="margin-top:0">Mỗi câu sai được lưu kèm đáp án, giải thích, số lần sai. Một lỗi được tính là <b>đã thuộc</b> khi bạn làm đúng lại 2 lần liên tiếp; sai lại thì quay về chưa thuộc.</p>
    <div class="grid g4"><div class="stat"><b>${B.length}</b><span>lỗi đã ghi</span></div><div class="stat"><b>${open.length}</b><span>chưa thuộc</span></div><div class="stat"><b>${B.length - open.length}</b><span>đã thuộc</span></div><div class="stat"><b>${B.reduce((a, e) => a + e.n, 0)}</b><span>lượt sai</span></div></div>
    <div class="panel"><h2 style="margin-top:0">Nhóm lỗi hay gặp</h2>${top.slice(0, 8).map(([k, v]) => `<div class="row small" style="gap:8px"><span style="width:170px">${esc(k)}</span><div style="flex:1">${bar(v.times / max, '#ef4444')}</div><span class="muted" style="width:90px">${v.times} lượt · ${v.open} chưa thuộc</span></div>`).join('')}</div>
    <div class="row" style="margin:10px 0"><button class="btn pri big" data-act="enbReview" ${open.length ? '' : 'disabled'}>▶ Ôn lỗi chưa thuộc (tối đa 10 câu)</button>${window.AI ? `<button class="btn big" data-act="enbAI" ${open.length ? '' : 'disabled'}>🤖 Nhờ AI ra đề từ lỗi của tôi</button>` : ''}</div>
    <div class="row" style="margin:8px 0"><label>Nhóm: <select data-enf="cat"><option value="all">Tất cả</option>${Object.keys(cats).map(c => `<option value="${esc(c)}" ${f.cat === c ? 'selected' : ''}>${esc(c)}</option>`).join('')}</select></label><label>Trạng thái: <select data-enf="st"><option value="open" ${f.st === 'open' ? 'selected' : ''}>Chưa thuộc</option><option value="done" ${f.st === 'done' ? 'selected' : ''}>Đã thuộc</option><option value="all" ${f.st === 'all' ? 'selected' : ''}>Tất cả</option></select></label>${f.cat !== 'all' ? `<button class="btn sm" data-act="enbReview" data-cat="${esc(f.cat)}">▶ Ôn riêng nhóm này</button>` : ''}<span class="muted small">${list.length} mục</span></div>` +
      list.slice(0, f.n).map(e => `<div class="panel" style="margin:8px 0"><div class="row small"><span class="chip">${esc(e.cat)}</span><span class="muted">sai ${e.n} lần · gần nhất ${fmtD(e.last)}${e.mastered ? ' · ✅ đã thuộc' : ' · đang đúng liên tiếp ' + (e.streak || 0) + '/2'}</span><span class="sp"></span><button class="btn sm" data-act="enbMaster" data-id="${e.id}">${e.mastered ? '↺ Chưa thuộc' : '✔ Đã thuộc'}</button><button class="btn sm bad" data-act="enbDel" data-id="${e.id}">🗑</button></div><p style="margin:8px 0"><b>${esc(e.q)}</b></p><div class="small">Bạn chọn: <span style="color:var(--bad)">${esc(e.user)}</span> · Đáp án: <b style="color:var(--go)">${esc(e.aTxt)}</b></div><div class="small muted" style="margin-top:4px">${esc(e.exp)}</div></div>`).join('') + (list.length > f.n ? `<button class="btn" data-act="enbMore">Xem thêm</button>` : '');
  };

  /* ============ DASHBOARD ============ */
  function vocabStats() {
    let total = 0, fresh = 0, learned = 0, due = 0, reps = 0, laps = 0;
    S.topics.forEach(tp => tp.words.forEach(w => { total++; const r = w.srs && w.srs.r; if (!r || !r.b) fresh++; else { learned++; if (isDue(r)) due++; } Object.values(w.srs || {}).forEach(s => { reps += s.reps || 0; laps += s.lapses || 0; }); }));
    return { total, fresh, learned, due, ret: reps >= 10 ? Math.round(100 * (reps - laps) / reps) : null };
  }
  function listeningBand() { const v = Object.values(S.ltRes || {}).map(x => +x.band).filter(x => x > 0); return v.length ? { b: (Math.round(v.reduce((a, b) => a + b, 0) / v.length * 2) / 2).toFixed(1), n: v.length } : null; }
  function skillBands() {
    const lb = listeningBand(), h = S.iskill || {}, nm = { w: 'Viết', s: 'Nói', r: 'Đọc', l: 'Nghe' }, out = [], got = {};
    ['w', 's', 'r', 'l'].forEach(k => { const v = (h[k] || []).slice(0, 3).map(x => x.overall).filter(x => typeof x === 'number'); if (v.length) { got[k] = Math.round(v.reduce((a, b) => a + b, 0) / v.length * 2) / 2; out.push(`<b>${nm[k]} ≈ ${got[k].toFixed(1)}</b> (${v.length} bài gần nhất)`); } });
    if (lb && !got.l) { got.l = +lb.b; out.push(`<b>Nghe ≈ ${lb.b}</b> (${lb.n} bài Nghe chép)`); }
    const miss = ['w', 's', 'r', 'l'].filter(k => !got[k]).map(k => nm[k]);
    return 'Band ước tính theo bài đã làm: ' + (out.length ? out.join(' · ') : 'chưa có') + (miss.length ? '. Chưa có dữ liệu: ' + miss.join(', ') : '') + '. Đây là ước lượng của AI/quy đổi thô, không phải điểm thi thật.';
  }
  VIEWS.dash = () => {
    const c = counts(), vs = vocabStats(), st = streak(), g = P().goal, B = Object.values(E()), open = B.filter(e => !e.mastered), done = S.log[today()] || 0, nx = nextLesson();
    const gms = (S.grammar || []).map(x => gmProg(x.id)), gmDone = gms.filter(x => x.done).length, ex = (ui.dashShow = ui.dashShow || {});
    const recs = [];
    if (c.cards) recs.push(['🃏', `Ôn ${c.cards} từ vựng đến hạn`, 'cards']);
    if (open.length) recs.push(['📒', `Ôn ${Math.min(10, open.length)} lỗi chưa thuộc trong Sổ lỗi`, 'enb']);
    if (nx) recs.push(['🧭', `Học tiếp: ${nx.x.title} (${nx.st.name.split(' · ')[0]})`, 'next']);
    const days = []; for (let i = 13; i >= 0; i--) { const d = addDays(today(), -i); days.push({ d, n: S.log[d] || 0 }); } const mx = Math.max(5, ...days.map(x => x.n));
    const act14 = days.filter(x => x.n > 0).length, lb = listeningBand();
    const dleft = g.date ? Math.ceil((new Date(g.date + 'T00:00:00') - new Date(today() + 'T00:00:00')) / 864e5) : null;
    const wk = Object.entries(cnt).map(([k, f]) => [k, f()]);
    return `<h1>Tổng quan</h1><p class="muted" style="margin-top:0">Số liệu lấy từ dữ liệu học thật của bạn.</p>${window.SYNC ? SYNC.box() : ''}
    <div class="panel"><div class="row"><b>🎯 Mục tiêu IELTS:</b><label>Band <select data-ipg="band">${['5.0', '5.5', '6.0', '6.5', '7.0', '7.5', '8.0', '8.5'].map(b => `<option ${g.band === b ? 'selected' : ''}>${b}</option>`).join('')}</select></label><label>Ngày thi dự kiến <input type="date" data-ipg="date" value="${esc(g.date)}"></label>${dleft !== null ? `<span class="chip ${dleft < 30 ? 'y' : ''}">${dleft >= 0 ? 'Còn ' + dleft + ' ngày' : 'Đã qua ' + (-dleft) + ' ngày'}</span>` : ''}</div>
    <div class="small muted" style="margin-top:6px">${skillBands()}</div></div>
    <div class="panel"><h2 style="margin-top:0">📌 Hôm nay nên làm gì</h2>${recs.length ? recs.map((r, i) => `<div class="row" style="padding:7px 0;${i ? 'border-top:1px solid var(--line)' : ''}"><span style="font-size:20px">${r[0]}</span><span style="flex:1">${esc(r[1])}</span><button class="btn sm pri" data-act="ipRec" data-to="${r[2]}">Làm ngay</button></div>`).join('') : '<p>🎉 Hôm nay bạn đã xong mọi việc đến hạn. Có thể học thêm bài mới trong Lộ trình.</p>'}</div>
    <div class="grid g4"><div class="stat"><b>${st}</b><span>ngày học liên tiếp 🔥</span></div><div class="stat"><b>${done}</b><span>lượt học hôm nay</span></div><div class="stat"><b>${act14}/14</b><span>ngày có học (14 ngày)</span></div><div class="stat"><b>${open.length}</b><span>lỗi chưa thuộc</span></div></div>
    <div class="grid g2"><div class="panel" style="margin:0"><h2 style="margin-top:0">📚 Từ vựng</h2><div class="small">Tổng <b>${vs.total}</b> từ · đã học <b>${vs.learned}</b> · chưa học <b>${vs.fresh}</b> · đến hạn ôn <b>${vs.due}</b></div>${bar(vs.total ? vs.learned / vs.total : 0)}<div class="small muted">Tỉ lệ nhớ ước tính: ${vs.ret === null ? 'chưa đủ dữ liệu (cần ≥ 10 lượt chấm)' : '<b>' + vs.ret + '%</b> (lượt chấm không phải Again)'}</div></div>
    <div class="panel" style="margin:0"><h2 style="margin-top:0">📐 Ngữ pháp</h2><div class="small">Thành thạo <b>${gmDone}/${gms.length}</b> chủ điểm</div>${bar(gms.length ? gmDone / gms.length : 0)}<div class="small muted">${gms.filter(x => !x.done && x.k > 0).length} chủ điểm đang làm dở</div></div></div>
    <div class="panel"><h2 style="margin-top:0">📈 Hoạt động 14 ngày</h2><div style="display:flex;align-items:flex-end;gap:4px;height:90px">${days.map(x => `<div title="${x.d}: ${x.n}" style="flex:1;background:${x.n ? 'var(--pri,#2f8df5)' : 'var(--line)'};height:${Math.max(4, Math.round(100 * x.n / mx))}%;border-radius:4px 4px 0 0"></div>`).join('')}</div><div class="small muted" style="display:flex;justify-content:space-between"><span>${days[0].d.slice(5)}</span><span>${days[13].d.slice(5)}</span></div></div>
    <div class="panel"><h2 style="margin-top:0">🧭 Tiến độ lộ trình</h2>${PATH.map(s => { const x = stageStat(s); return `<div class="small"><b>${esc(s.name)}</b> · ${x.done}/${x.tot} bài</div>${bar(x.p)}`; }).join('')}<button class="btn sm" data-act="ipRec" data-to="path">Mở lộ trình</button></div>
    <div class="panel"><h2 style="margin-top:0">🎧✍️ Kỹ năng đã làm</h2><div class="small">Nghe chép <b>${cnt.lt()}</b> bài · Writing nộp <b>${cnt.write()}</b> · Shadowing đạt ≥ 70% <b>${cnt.shadow()}</b> câu</div></div>`;
  };

  /* ============ HÀNH ĐỘNG ============ */
  Object.assign(ACT, {
    ipRec: el => { const to = el.dataset.to; if (to === 'next') { const nx = nextLesson(); if (nx) openLesson(nx.l); return; } if (to === 'cards') { ACT.go({ dataset: { v: 'cards' } }); return; } ui.view = to; if (to === 'enb') ACT.enbReview({ dataset: {} }); else { render(); window.scrollTo(0, 0); } },
    ipOpen: el => openLesson(PATH[+el.dataset.s].L[+el.dataset.i]),
    ipMan: el => { const l = PATH[+el.dataset.s].L[+el.dataset.i], d = P().done; d[l.id] = !d[l.id]; save(); render(); },
    ipSkip: el => {
      const l = PATH[+el.dataset.s].L[+el.dataset.i], g = (S.grammar || []).find(x => x.id === l.id); if (!g) return;
      const pool = (g.sets.length || !window.gmAll ? g.sets : gmAll(g)).flatMap(s => s.items).filter(q => q.t === "mcq" || q.t === "fill"); if (!pool.length) { toast("Bài này chưa có câu kiểm tra bỏ qua."); return; } const items = shuffle(pool).slice(0, 10).map(q => Object.assign({}, q, { _meta: { src: 'gm', ref: g.id, title: g.title } }));
      IELTS.quiz({ title: 'Kiểm tra bỏ qua: ' + g.title, items, pass: 80, passMsg: 'Bài này được tính là đã thành thạo.', onDone: pct => { if (pct >= 80) { P().skip[g.id] = true; save(); } } });
    },
    enbReview: el => {
      const cat = el.dataset && el.dataset.cat, items = shuffle(Object.values(E()).filter(e => !e.mastered && (!cat || e.cat === cat))).sort((a, b) => b.n - a.n).slice(0, 10);
      if (!items.length) { toast('Không có lỗi chưa thuộc.'); return; }
      IELTS.quiz({ title: 'Ôn lỗi sai' + (cat ? ': ' + cat : ''), items: items.map(e => ({ t: e.t, q: e.q, o: e.o, a: e.a, exp: e.exp, _meta: { id: e.id, src: e.src, ref: e.ref, cat: e.cat } })), onDone: () => { save(); } });
    },
    enbMaster: el => { const e = E()[el.dataset.id]; if (e) { e.mastered = !e.mastered; e.streak = e.mastered ? 2 : 0; save(); render(); } },
    enbDel: el => { if (confirm('Xóa lỗi này khỏi sổ?')) { delete E()[el.dataset.id]; save(); render(); } },
    enbMore: () => { eu().n += 30; render(); },
    enbAI: () => {
      const items = Object.values(E()).filter(e => !e.mastered).sort((a, b) => b.n - a.n).slice(0, 5); if (!items.length || !window.AI) return;
      AI.f.topic = ('Ôn các lỗi tôi hay sai. ' + items.map(e => `[${e.cat}] "${e.q}" (đáp án đúng: ${e.aTxt})`).join('; ')).slice(0, 1400); AI.tab = 'gen'; ui.view = 'ai'; render(); window.scrollTo(0, 0);
    }
  });
  document.addEventListener('change', e => {
    const t = e.target, d = t.dataset || {};
    if (d.enf) { eu()[d.enf] = t.value; eu().n = 30; render(); }
    else if (d.ipg) { P().goal[d.ipg] = t.value; save(); render(); }
  });
  if (ui.view === 'home') ui.view = 'dash';
  try { render(); } catch (e) { }
})();
