'use strict';
/* zh-write.js (v100): chữ viết tay (kiểu Khải) và bài tập viết chữ Hán bằng ngón tay / chuột. Nạp SAU zh.js.
   Thứ tự nét và chấm nét: thư viện hanzi-writer 3.7.2 (MIT), dữ liệu nét hanzi-writer-data 2.0.1. Phông viết tay: LXGW WenKai (OFL) khi máy không có sẵn KaiTi. */
(function () {
  const CDN = 'https://cdn.jsdelivr.net/npm/', LIB = CDN + 'hanzi-writer@3.7.2/dist/hanzi-writer.min.js', SRI = 'sha384-4cRxvUqr4GOHwkg4ImHTfz/ui5g9iBzdXNLRmp+sFTsteWil2pQT2WZ7hQE66oYc', DATA = CDN + 'hanzi-writer-data@2.0.1/';
  const ff = document.createElement('link'); ff.rel = 'stylesheet'; ff.crossOrigin = 'anonymous'; ff.href = CDN + 'lxgw-wenkai-webfont@1.7.0/lxgwwenkai-regular.css'; document.head.appendChild(ff);
  let lib = null; const cache = {};
  const loadLib = () => window.HanziWriter ? Promise.resolve() : lib || (lib = new Promise((ok, no) => { const s = document.createElement('script'); s.src = LIB; s.integrity = SRI; s.crossOrigin = 'anonymous'; s.onload = ok; s.onerror = () => { lib = null; s.remove(); no(new Error('Chưa tải được bộ nét chữ. Kiểm tra mạng rồi thử lại.')); }; document.head.appendChild(s); }));
  const loadChar = c => cache[c] || (cache[c] = fetch(DATA + encodeURIComponent(c) + '.json').then(r => { if (!r.ok) throw new Error('Chưa có dữ liệu nét của chữ ' + c + '.'); return r.json(); }).catch(e => { delete cache[c]; throw /dữ liệu nét/.test(e.message) ? e : new Error('Chưa tải được nét chữ. Kiểm tra mạng rồi thử lại.'); }));
  const hanOf = h => [...h].filter(isHan), W = () => ui.wr, rec = id => (S.wr || {})[id], mem = id => !!(rec(id) && rec(id).ok);
  const opt = () => ui.wo = ui.wo || { scope: 'cur', n: 10, mode: 'trace' };
  let writer = null, tok = 0;

  GRP.write = 'cards'; VM.splice(1, 0, ['write', '', '🖌️', 'Viết chữ Hán', 'Vẽ từng nét bằng ngón tay, có chấm']);

  function start(ids, mode, back) { stopSay(); ui.wr = { ids, queue: ids.slice(), mode, back, i: 0, miss: 0, aid: false, done: 0, bad: {}, again: {}, res: null }; ui.view = 'write'; render(); window.scrollTo(0, 0); sayW(); }
  const cur = () => { const w = W(); return w && w.queue.length ? findW(w.queue[0]) : null; };
  const sayW = () => { const f = cur(); if (f) say(f.w.h); };
  function startSet() {
    const o = opt(), only = scL(curL()), ws = shuffle(words(o.scope === 'all' ? 'all' : curL().id).filter(x => (o.scope === 'all' || only.includes(x.w)) && hanOf(x.w.h).length)), rank = x => (card(x.id).b > 0 ? 0 : 2) + (mem(x.id) ? 1 : 0);
    start(ws.sort((a, b) => rank(a) - rank(b)).slice(0, o.n).map(x => x.id), o.mode);
  }

  function menu() {
    const o = opt(), l = curL(), cnt = k => { const ws = k === 'all' ? words(k) : words(k).filter(x => scL(l).includes(x.w)); return ws.filter(x => mem(x.id)).length + '/' + ws.length; }, seg = (k, a) => `<div class="wr-seg">${a.map(x => `<button class="${o[k] === x[0] ? 'on' : ''}" data-wr="opt" data-k="${k}" data-v="${x[0]}"><b>${x[1]}</b>${x[2] ? `<small>${x[2]}</small>` : ''}</button>`).join('')}</div>`;
    return `<h1>🖌️ Viết chữ Hán</h1><div class="card"><p class="muted" style="margin-top:0">Vẽ từng nét bằng ngón tay (hoặc chuột). Đúng nét thì nét hiện ra, sai thì vẽ lại.</p>
    <h3>Cách viết</h3>${seg('mode', [['trace', 'Tô theo mẫu', 'Có chữ mờ để tô theo'], ['mem', 'Tự nhớ', 'Chỉ có pinyin và nghĩa']])}
    <h3>Từ của</h3>${seg('scope', [['cur', scNm(l), 'Viết thuộc ' + cnt(l.id)], ['all', 'Tất cả các buổi', 'Viết thuộc ' + cnt('all')]])}
    <h3>Số từ</h3>${seg('n', [[5, '5'], [10, '10'], [20, '20']])}
    <button class="btn pri big" data-wr="go" style="margin-top:14px">▶ Bắt đầu viết</button><p class="muted small">Từ đã học được lấy trước. Viết đúng ở kiểu Tự nhớ thì tính là viết thuộc.</p></div>`;
  }
  function body() {
    const w = W(); if (!w) return menu();
    const f = cur();
    if (!f) {
      const bad = Object.keys(w.bad).map(findW).filter(Boolean);
      return `<div class="card" style="text-align:center"><div class="score">🎉</div><h2>Viết xong ${w.ids.length} từ</h2>${bad.length ? `<p class="muted">Các từ còn sai nhiều nét:</p><div class="row" style="justify-content:center">${bad.map(x => `<span class="tag kai" style="font-size:22px">${esc(x.w.h)}</span>`).join('')}</div>` : '<p class="muted">Bạn viết đúng gần hết các nét.</p>'}<div class="row" style="justify-content:center;margin-top:14px">${w.back ? '<button class="btn pri" data-wr="back">← Về thẻ đang học</button>' : ''}${w.mode === 'trace' ? `<button class="btn ${w.back ? '' : 'pri'}" data-wr="tomem">Viết lại, không nhìn mẫu</button>` : ''}${bad.length ? '<button class="btn" data-wr="bad">Luyện lại từ sai</button>' : ''}${w.back ? '' : '<button class="btn" data-wr="menu">Chọn bài khác</button>'}</div></div>`;
    }
    const cs = hanOf(f.w.h), r = w.res, hide = w.mode === 'mem' && !r;
    const strip = `<div class="wr-strip" aria-label="Các chữ trong từ">${cs.map((c, i) => `<span class="kai ${i === w.i && !r ? 'on' : ''}">${i < w.i || r || !hide ? esc(c) : '?'}</span>`).join('')}</div>`;
    return `<div class="row small muted"><span><b>🖌️ ${w.mode === 'mem' ? 'Tự nhớ' : 'Tô theo mẫu'}</b> · còn ${w.queue.length} từ</span><span class="sp"></span><button class="btn sm" data-wr="${w.back ? 'back' : 'menu'}">${w.back ? '← Về thẻ' : 'Dừng'}</button></div>
    <div class="card wr"><div class="wr-q"><div class="pinyin">${esc(f.w.p)} <button class="ico" data-say="${esc(f.w.h)}" aria-label="Nghe">🔊</button></div><div class="mean">${esc(f.w.m)}</div></div>${cs.length > 1 || r ? strip : ''}
    ${r ? `<div class="fb ${r.ok ? 'ok' : 'no'}" style="width:100%"><b>${r.ok ? '✅ Viết tốt!' : '✍️ Cần viết lại thêm'}</b><div class="small">${r.miss ? `Sai ${r.miss} lần trên ${r.tot} nét` : `Đúng cả ${r.tot} nét`}${r.aid ? ' · có xem gợi ý' : ''}${!r.ok && !w.back ? '. Từ này sẽ hỏi lại ở cuối lượt.' : ''}</div></div><button class="btn pri big" data-wr="next">${w.queue.length > 1 || (!r.ok && !w.back && !w.again[w.queue[0]]) ? 'Từ tiếp theo ▶' : 'Xem kết quả'}</button>`
      : `<div class="wr-pad" id="wrpad"><span class="muted small" id="wrmsg">⏳ Đang tải nét chữ…</span></div><div class="wr-n small muted" id="wrn" role="status">&nbsp;</div><div class="row" style="justify-content:center"><button class="btn sm" data-wr="show">▶ Xem cách viết</button><button class="btn sm" data-wr="hint">💡 Gợi ý nét</button><button class="btn sm" data-wr="redo">↻ Viết lại</button><button class="btn sm" data-wr="skip">Bỏ qua</button></div>`}</div>`;
  }
  const paint = () => { const b = document.getElementById('wrbox'); if (b) { b.innerHTML = body(); b.querySelectorAll('.cn,.kai').forEach(n => n.setAttribute('lang', 'zh-Hans')); mount(); } };
  const note = t => { const n = document.getElementById('wrn'); if (n) n.textContent = t; };

  async function mount() {
    const my = ++tok, w = W(), f = cur(); writer = null; if (!w || !f || w.res) return;
    const c = hanOf(f.w.h)[w.i];
    try { const d = (await Promise.all([loadChar(c), loadLib()]))[0]; if (my !== tok) return; w.tot = d.strokes.length; }
    catch (e) { const m = document.getElementById('wrmsg'); if (my === tok && m) m.textContent = '⚠ ' + e.message; return; }
    const pad = document.getElementById('wrpad'); if (!pad) return; pad.innerHTML = '';
    const sz = pad.clientWidth, dark = document.documentElement.getAttribute('data-theme') === 'dark';
    writer = HanziWriter.create(pad, c, { width: sz, height: sz, padding: sz * 0.06, showCharacter: false, showOutline: w.mode === 'trace', strokeColor: dark ? '#fbeee6' : '#2b1414', outlineColor: dark ? '#5a4444' : '#dccaca', radicalColor: null, highlightColor: '#f0a63a', drawingColor: dark ? '#ff8a7a' : '#c0392b', drawingWidth: 26, strokeAnimationSpeed: 1.2, delayBetweenStrokes: 180, charDataLoader: (ch, ok, no) => { loadChar(ch).then(ok, no); } });
    w.k = 0; w.m0 = w.miss; quiz();
  }
  function quiz() {
    const w = W(), my = tok, wr = writer; if (!wr) return; note(`Nét 1/${w.tot}`);
    wr.quiz({ leniency: 1.15, showHintAfterMisses: w.mode === 'trace' ? 2 : 3, markStrokeCorrectAfterMisses: false,
      onMistake: s => { if (my !== tok) return; w.miss++; note(s.mistakesOnStroke >= (w.mode === 'trace' ? 2 : 3) ? `Nét ${s.strokeNum + 1}/${w.tot}: vẽ theo nét vừa sáng lên` : `Nét ${s.strokeNum + 1}/${w.tot}: chưa đúng, vẽ lại`); },
      onCorrectStroke: s => { if (my !== tok) return; w.k = s.strokeNum + 1; if (s.strokesRemaining) note(`Nét ${w.k + 1}/${w.tot}`); },
      onComplete: () => { if (my !== tok) return; note('✓ Đúng rồi'); w.all = (w.all || 0) + w.tot; setTimeout(() => { if (my === tok && W() === w && ui.view === 'write') charDone(); }, 750); } });
  }
  function charDone() {
    const w = W(), f = cur(); if (w.i < hanOf(f.w.h).length - 1) { w.i++; paint(); return; }
    const id = w.queue[0], ok = !w.aid && w.miss <= Math.max(1, Math.floor(w.all * 0.2));
    w.res = { ok, miss: w.miss, tot: w.all, aid: w.aid }; S.wr = S.wr || {}; const r = S.wr[id] = Object.assign({ n: 0, ok: 0 }, S.wr[id]); r.n++; r.t = Date.now(); if (w.mode === 'mem') r.ok = ok ? 1 : 0;
    if (ok) delete w.bad[id]; else w.bad[id] = 1; save(); say(f.w.h); paint();
  }
  function nextW(skip) { const w = W(), id = w.queue.shift(); if (!skip && w.res && !w.res.ok && !w.back && !w.again[id]) { w.again[id] = 1; w.queue.push(id); } w.i = 0; w.miss = 0; w.all = 0; w.aid = false; w.res = null; if (!w.queue.length && !w.back) markDone('write', opt().scope === 'all' ? null : scId(curL())); paint(); sayW(); }

  VIEWS.write = () => { queueMicrotask(mount); return `<div id="wrbox">${body()}</div>`; };
  document.addEventListener('click', e => {
    const t = e.target.closest('[data-wr]'); if (!t) return; const d = t.dataset, w = W(), a = d.wr;
    if (a === 'word') { start([d.id], 'trace', true); return; }
    if (a === 'opt') { opt()[d.k] = d.k === 'n' ? +d.v : d.v; paint(); return; }
    if (a === 'go') { startSet(); return; }
    if (a === 'menu') { stopSay(); ui.wr = null; render(); return; }
    if (!w) return;
    if (a === 'back') { stopSay(); ui.wr = null; ui.view = 'cards'; render(); window.scrollTo(0, 0); return; }
    if (a === 'next') { nextW(); return; } if (a === 'skip') { nextW(true); return; }
    if (a === 'tomem') { start(w.ids.slice(), 'mem', w.back); return; } if (a === 'bad') { start(Object.keys(w.bad), w.mode, w.back); return; }
    if (!writer) { if (a === 'redo') paint(); return; }
    if (a === 'redo') { w.miss = w.m0 || 0; paint(); return; }
    if (a === 'hint') { w.aid = w.mode === 'mem'; writer.highlightStroke(w.k || 0); note(`Nét ${(w.k || 0) + 1}/${w.tot}: vẽ theo nét vừa sáng lên`); return; }
    if (a === 'show') { const my = ++tok, x = writer; if (w.mode === 'mem') w.aid = true; x.cancelQuiz(); note('Xem thứ tự nét, rồi tự viết lại'); x.animateCharacter({ onComplete: () => setTimeout(() => { if (my === tok && writer === x) paint(); }, 700) }); }
  });
  /* đổi trang thì bỏ bài viết đang mở, trừ khi quay về thẻ */
  const go0 = go; go = function (v, lid) { ui.wr = null; tok++; go0(v, lid); };
  if (ui.view !== 'home') render();
})();
