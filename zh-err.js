'use strict';
/* zh-err.js (v121): Sổ lỗi của web tiếng Trung.
   Ghi lại câu làm sai ở bài tập ngữ pháp và bài tập từ vựng, lưu ở S.enb nên tự đồng bộ giữa các máy.
   Ôn lại ngay trong màn bài tập có sẵn (có lời giải chi tiết). Làm đúng lại 2 lần liên tiếp thì tính là đã thuộc. Nạp SAU zh.js, TRƯỚC sync.js. */
const errId = s => { let h = 5381, g = 52711; for (const c of s) { h = (h * 33) ^ c.charCodeAt(0); g = (g * 31) ^ c.charCodeAt(0); } return (h >>> 0).toString(36) + (g >>> 0).toString(36); };
const ERRMAX = 400;
function errPut(id, ok, make) {
  const B = S.enb = S.enb || {}, e = B[id], now = Date.now();
  if (ok) { if (e) { e.streak = (e.streak || 0) + 1; e.mastered = e.streak >= 2; e.last = now; } }
  else if (e) { e.n++; e.last = now; e.streak = 0; e.mastered = false; const m = make(); if (m && m.user) e.user = m.user; }
  else { const m = make(); if (!m) return; B[id] = Object.assign({ id, n: 1, first: now, last: now, streak: 0, mastered: false }, m); }
  /* sổ quá dày thì bỏ bớt câu đã thuộc lâu nhất, mỗi lần một câu */
  const K = Object.keys(B); if (K.length > ERRMAX) { const old = K.filter(k => B[k].mastered).sort((a, b) => B[a].last - B[b].last)[0]; if (old) delete B[old]; }
  save();
}
/* bài tập ngữ pháp, bài nghe hội thoại… */
function errEx(q, ok) {
  const E = ui.ex, l = curL(); if (!q || !l) return;
  errPut(q._e || errId([l.id, q.kd, q.p, q.big || '', q.a].join('|')), ok, () => {
    const c = Object.assign({}, q); delete c._e; delete c._l;
    return { lid: q._l || l.id, cat: q.lab || KIND[q.kd] || 'Ngữ pháp', q: c, user: q.k === 'o' ? E.ord.map(i => q.tok.find(x => x.i === i).t).join('') : E.sel != null ? q.o[E.sel] : '' };
  });
}
/* bài tập từ vựng: ghi theo từ, mỗi từ một mục */
function errWord(q, ok) {
  const f = q && q.it && findW(q.it.id); if (!f || q.mk) return;
  errPut('w' + errId(q.it.id), ok, () => {
    const w = f.w, all = shuffle(words(f.l.id).concat(words('all')).map(x => x.w)), ds = [];
    all.forEach(x => { if (ds.length < 3 && x.h !== w.h && x.m !== w.m && !ds.some(y => y.h === x.h || y.m === x.m)) ds.push(x); }); if (ds.length < 3) return null;
    return { lid: f.l.id, cat: 'Từ vựng', user: '', q: { k: 'v', kd: 'word', lab: 'Từ vựng', p: 'Chữ Hán nào có nghĩa này?', big: w.m, sm: 1, han: 1, o: shuffle([w.h].concat(ds.map(x => x.h))), a: w.h, exp: `${w.h} (${w.p}): ${w.m}` } };
  });
}
const errOpen = () => Object.values(S.enb || {}).filter(e => !e.mastered && e.q && S.lessons.some(l => l.id === e.lid));
function errStart(id) {
  const L0 = errOpen().sort((a, b) => b.n - a.n || a.last - b.last), P = id ? L0.filter(e => e.id === id) : shuffle(L0.slice(0, 10)); if (!P.length) { ui.ex = null; ui.view = 'enb'; render(); return; }
  stopSay();
  ui.ex = { sec: 'err', re: true, qs: P.map(e => Object.assign({}, e.q, { _e: e.id, _l: e.lid, o: e.q.o ? shuffle(e.q.o) : e.q.o, tok: e.q.tok ? shuffle(e.q.tok) : e.q.tok })), i: 0, score: 0, wrong: [], sel: null, ord: [], done: false };
  ui.lid = P[0].lid; ui.view = 'ex'; render(); window.scrollTo(0, 0); autoPlay();
}
VIEWS.enb = () => {
  const B = Object.values(S.enb || {}), open = errOpen(), st = ui.est || 'open', G = {};
  if (!B.length) return '<h1>📒 Sổ lỗi</h1><div class="card"><p style="margin:0">Chưa có câu sai nào. Câu bạn làm sai ở <b>bài tập ngữ pháp</b> và <b>bài tập từ vựng</b> sẽ tự vào đây để ôn lại.</p></div>';
  B.forEach(e => { G[e.cat] = (G[e.cat] || 0) + e.n; });
  const list = (st === 'open' ? open : B.filter(e => e.mastered)).sort((a, b) => b.n - a.n || b.last - a.last), no = id => { const l = S.lessons.find(x => x.id === id); return l ? 'Buổi ' + l.no : ''; };
  const show = e => { const q = e.q, tr = qTr(q), big = q.kd === 'word' || q.dlg ? '' : q.big || ''; return `<div class="card"><div class="row small muted"><b>${esc(e.cat)}</b><span>${no(e.lid)} · sai ${e.n} lần${e.mastered ? ' · đã thuộc' : e.streak ? ' · đã đúng lại ' + e.streak + '/2' : ''}</span></div>
    <div style="margin:8px 0 4px;font-weight:700" class="${isHan(q.p) ? 'cn' : ''}">${esc(q.kd === 'word' ? q.big : q.p)}</div>${big ? `<div class="cn">${esc(big)}</div>` : ''}
    <div>Đáp án: <b class="${isHan(q.a) ? 'cn' : ''}">${esc(q.a)}</b>${q.kd === 'word' ? ` <span class="muted">${esc((q.exp.match(/\(([^)]*)\)/) || [])[1] || '')}</span>` : ''}</div>${tr[1] && tr[1] !== q.a && q.kd !== 'word' ? `<div class="muted">${esc(tr[1])}</div>` : ''}${e.user ? `<div class="small muted">Bạn đã chọn: ${esc(e.user)}</div>` : ''}${q.exp && q.kd !== 'word' ? `<div class="small muted">${esc(q.exp)}</div>` : ''}
    <div class="row" style="margin-top:10px">${e.mastered ? '' : `<button class="btn sm" data-err="one" data-id="${e.id}">Làm lại câu này</button>`}<button class="btn sm" data-err="set" data-id="${e.id}">${e.mastered ? 'Đưa về chưa thuộc' : 'Đánh dấu đã thuộc'}</button></div></div>`; };
  return `<h1>📒 Sổ lỗi</h1><p class="muted" style="margin-top:0">Câu làm sai tự vào đây. Làm đúng lại 2 lần liên tiếp thì tính là đã thuộc.</p>
  <div class="card"><div class="row"><span><b>${open.length}</b> câu chưa thuộc</span><span><b>${B.length - open.length}</b> đã thuộc</span></div><div class="small muted" style="margin:6px 0 12px">Hay sai nhất: ${Object.entries(G).sort((a, b) => b[1] - a[1]).slice(0, 3).map(x => esc(x[0]) + ' (' + x[1] + ' lần)').join(', ')}</div><button class="btn pri" data-err="go" ${open.length ? '' : 'disabled'}>▶ Ôn câu sai${open.length > 10 ? ' (10 câu)' : ''}</button></div>
  <div class="seg" role="tablist" style="margin:14px 0">${[['open', 'Chưa thuộc'], ['done', 'Đã thuộc']].map(x => `<button role="tab" aria-selected="${st === x[0]}" class="${st === x[0] ? 'on' : ''}" data-err="st" data-id="${x[0]}">${x[1]}</button>`).join('')}</div>
  ${list.slice(0, 60).map(show).join('') || '<div class="card"><p style="margin:0">Không có câu nào ở mục này.</p></div>'}${list.length > 60 ? `<p class="muted small">Đang hiện 60 trong ${list.length} câu, câu sai nhiều đứng trước.</p>` : ''}`;
};
document.addEventListener('click', e => {
  const b = e.target.closest && e.target.closest('[data-err]'); if (!b) return; const a = b.dataset.err, id = b.dataset.id;
  if (a === 'go') errStart(); else if (a === 'one') errStart(id); else if (a === 'st') { ui.est = id; render(); }
  else if (a === 'set') { const x = (S.enb || {})[id]; if (x) { x.mastered = !x.mastered; x.streak = x.mastered ? 2 : 0; save(); const y = scrollY; render(); scrollTo(0, y); } }
});
