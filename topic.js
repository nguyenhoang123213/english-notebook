'use strict';
/* topic.js – Trang học theo BỘ THẺ (chủ đề): menu bên trái gồm Flashcards + các bài luyện tập cho cả bộ thẻ,
   giống cách trang Ngữ pháp có phần lý thuyết và bài tập riêng. Bài tập tính theo cả chủ đề, không theo từng từ. */
(function () {
  if (typeof VIEWS === 'undefined' || !window.VX) return;
  const css = document.createElement('style');
  css.textContent = `.tpw{display:grid;grid-template-columns:270px 1fr;gap:18px;align-items:start}
.tpnav{position:sticky;top:12px;background:var(--card,#fff);border:1px solid var(--line,#dde1e8);border-radius:16px;overflow:hidden}
.tpnav h2{font-size:16px;margin:0;padding:16px;line-height:1.3;border-bottom:1px solid var(--line,#dde1e8)}.tpnav small{display:block;font-weight:500;color:var(--muted,#6b7280);margin-top:4px;font-size:12px}
.tpnav .g{padding:10px 16px 2px;font-size:12px;color:var(--muted,#6b7280);font-weight:700}
.tpnav button{display:flex;gap:8px;align-items:center;width:100%;text-align:left;border:0;background:none;color:inherit;font:inherit;font-size:14px;padding:11px 16px;cursor:pointer;border-left:3px solid transparent}
.tpnav button:hover{background:rgba(127,127,127,.08)}.tpnav button.on{background:rgba(10,127,110,.1);border-left-color:var(--jade,#0a7f6e);font-weight:700}
.tpnav .back{border-top:1px solid var(--line,#dde1e8);color:var(--muted,#6b7280)}
.tpm{display:grid;grid-template-columns:1fr 1fr;gap:10px 18px;margin:14px 0}.tpm button{border:1px solid var(--line,#dde1e8);background:var(--card,#fff);color:inherit;border-radius:12px;padding:12px;font:inherit;font-size:15px;cursor:pointer;text-align:left;min-height:48px}
.tpm button.sel{border-color:var(--jade,#0a7f6e);box-shadow:0 0 0 2px rgba(10,127,110,.25)}.tpm button.ok{background:rgba(22,163,74,.14);border-color:#16a34a;opacity:.75;cursor:default}.tpm button.no{background:rgba(220,38,38,.14);border-color:#dc2626}
@media(max-width:860px){.tpw{grid-template-columns:1fr}.tpnav{position:static}.tpnav .items{display:flex;overflow-x:auto}.tpnav .items button{white-space:nowrap;width:auto;border-left:0;border-bottom:3px solid transparent}.tpnav .items button.on{border-bottom-color:var(--jade,#0a7f6e)}.tpnav .g,.tpnav .back{display:none}.tpm{gap:8px}}`;
  document.head.appendChild(css);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const SECS = [
    { id: 'cards', g: 'Từ vựng', ic: '🃏', t: 'Flashcards' },
    { id: 'quiz', g: 'Luyện tập', ic: '✏️', t: 'Trắc nghiệm từ vựng', kinds: ['mean', 'word', 'clozeMcq', 'tf', 'pos', 'trans'], per: 2, d: 'Chọn nghĩa, chọn từ theo nghĩa, điền từ vào câu (chọn), đúng/sai, từ loại, hiểu câu. Câu hỏi lấy từ cả bộ thẻ, trộn ngẫu nhiên.' },
    { id: 'match', ic: '✏️', t: 'Tìm cặp' },
    { id: 'listen', ic: '✏️', t: 'Nghe từ vựng', kinds: ['listenMcq', 'listenType'], per: 1, d: 'Nghe phát âm rồi chọn từ hoặc gõ lại từ nghe được. Dùng giọng đọc bạn chọn ở nút 🔊.' },
    { id: 'write', ic: '✏️', t: 'Dịch nghĩa / Điền từ', kinds: ['type', 'clozeType', 'scramble'], per: 1, d: 'Nhìn nghĩa tiếng Việt gõ lại từ tiếng Anh, điền từ vào câu (gõ), xếp lại chữ cái bị xáo trộn.' },
    { id: 'make', ic: '✏️', t: 'Đặt câu', kinds: ['make'], per: 1, d: 'Tự đặt câu có dùng từ. Máy kiểm tra có dùng từ chưa; bấm nút AI để được sửa ngữ pháp và độ tự nhiên.' },
    { id: 'ai', ic: '🤖', t: 'AI ra bài cho bộ thẻ' }
  ];
  const T = () => S.topics.find(t => t.id === (ui.tp && ui.tp.id));
  const stat = () => { try { return (JSON.parse(localStorage.getItem('vx.v1') || '{}').w) || {}; } catch (e) { return {}; } };
  const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1));[a[i], a[j]] = [a[j], a[i]]; } return a; };
  const weakWords = (t, n) => { const st = stat(); return t.words.map(w => { const x = st[t.id + '|' + w.w]; return { w, s: (!x || !x.n ? 1.5 : (x.ok / x.n < .7 ? 2 : 0)) + Math.random() }; }).sort((a, b) => b.s - a.s).slice(0, n).map(o => o.w); };
  const sel = (id, v, arr, lab) => `<label class="small">${lab} <select data-tpsel="${id}">${arr.map(x => `<option value="${x[0]}" ${String(v) === String(x[0]) ? 'selected' : ''}>${x[1]}</option>`).join('')}</select></label>`;

  function head(t) {
    const st = stat(), n = t.words.length, prac = t.words.filter(w => st[t.id + '|' + w.w]).length, tot = t.words.reduce((a, w) => a + ((st[t.id + '|' + w.w] || {}).n || 0), 0), ok = t.words.reduce((a, w) => a + ((st[t.id + '|' + w.w] || {}).ok || 0), 0), mst = t.words.filter(w => w.srs && w.srs.r && w.srs.r.b >= 6).length;
    return `<div class="grid g4" style="margin-bottom:14px"><div class="stat"><b>${n}</b><span>từ trong bộ thẻ</span></div><div class="stat"><b>${mst}</b><span>đã thuộc lâu dài</span></div><div class="stat"><b>${prac}/${n}</b><span>từ đã luyện</span></div><div class="stat"><b>${tot ? Math.round(100 * ok / tot) + '%' : '–'}</b><span>tỉ lệ đúng</span></div></div>`;
  }
  function body(t, s) {
    const P = ui.tp;
    if (s.id === 'cards') { const q = (typeof cardQueue === 'function') ? cardQueue(t.id) : null, due = q ? q.due.length : 0, fresh = q ? q.fresh.length : 0; return `<h2 style="margin-top:0">🃏 Flashcards: ${esc(t.name)}</h2><p>Ôn bằng thẻ ghi nhớ giãn cách (FSRS): từ nào bạn quên sẽ quay lại sớm, từ nhớ tốt sẽ lùi xa hơn.</p>${head(t)}<p class="small muted">Hôm nay: <b>${due}</b> thẻ đến hạn ôn, <b>${fresh}</b> thẻ mới.</p><button class="btn pri big" data-act="startCards" data-tid="${t.id}">▶ Bắt đầu học thẻ</button>`; }
    if (s.id === 'match') {
      const M = P.m;
      if (!M) return `<h2 style="margin-top:0">🧩 Tìm cặp</h2><p>Nối đúng từ tiếng Anh với nghĩa tiếng Việt. Mỗi vòng 6 từ, bấm từ bên trái rồi bấm nghĩa bên phải.</p>${head(t)}<div class="row">${sel('mn', P.mn || 3, [[2, '2 vòng (12 từ)'], [3, '3 vòng (18 từ)'], [5, '5 vòng (30 từ)']], 'Số vòng')}<button class="btn pri big" data-act="tpMatch" ${t.words.length < 4 ? 'disabled' : ''}>▶ Bắt đầu</button></div>`;
      if (M.end) return `<h2 style="margin-top:0">🎉 Xong ${M.rounds.length} vòng</h2><p>Bạn nối sai <b>${M.miss}</b> lần trên tổng ${M.total} cặp (chính xác ${Math.max(0, Math.round(100 * M.total / (M.total + M.miss)))}%).</p><div class="row"><button class="btn pri" data-act="tpMatch">Chơi lại</button><button class="btn" data-act="tpMatchEnd">Thoát</button></div>`;
      const R = M.rounds[M.r], ws = R.ws;
      return `<h2 style="margin-top:0">🧩 Tìm cặp – vòng ${M.r + 1}/${M.rounds.length}</h2><p class="small muted">Đã nối ${R.ok.length}/${ws.length} · sai ${M.miss} lần</p><div class="tpm"><div style="display:grid;gap:10px">${R.L.map(i => `<button data-act="tpPick" data-side="L" data-i="${i}" class="${R.ok.includes(i) ? 'ok' : R.sl === i ? 'sel' : ''} ${R.bad && R.bad[0] === i ? 'no' : ''}" ${R.ok.includes(i) ? 'disabled' : ''}><b>${esc(ws[i].w)}</b></button>`).join('')}</div><div style="display:grid;gap:10px">${R.R.map(i => `<button data-act="tpPick" data-side="R" data-i="${i}" class="${R.ok.includes(i) ? 'ok' : ''} ${R.bad && R.bad[1] === i ? 'no' : ''}" ${R.ok.includes(i) ? 'disabled' : ''}>${esc(ws[i].vi)}</button>`).join('')}</div></div><button class="btn sm" data-act="tpMatchEnd">Thoát</button>`;
    }
    if (s.id === 'ai') {
      const n = +P.an || 10; return `<h2 style="margin-top:0">🤖 AI ra bài cho bộ thẻ “${esc(t.name)}”</h2><p>AI soạn một bộ bài tập mới cho <b>cả bộ thẻ</b>, chỉ dựa trên từ vựng bạn đã nhập (không tự thêm nghĩa/IPA), ưu tiên các từ bạn hay sai hoặc chưa luyện. Gồm trắc nghiệm nghĩa, điền chỗ trống, dịch, xây câu, ngữ cảnh; mỗi câu có đáp án, giải thích tiếng Việt, độ khó và mục tiêu học.</p>${head(t)}<div class="row">${sel('an', n, [[8, '8 câu'], [10, '10 câu'], [14, '14 câu']], 'Số câu')}<button class="btn pri big" data-act="tpAI" ${window.AIEX ? '' : 'disabled'}>🤖 Soạn bài tập</button></div><p class="small muted">${window.AIEX ? 'Mỗi lần soạn tốn khoảng 1.000–3.000đ, cần mã bí mật ở “Trợ lý AI → Cài đặt”. Câu sai tự vào Sổ lỗi.' : '⚠️ Thiếu file aiex.js trên web.'}</p>`;
    }
    const nOpt = [[10, '10 từ'], [20, '20 từ'], [40, '40 từ'], ['all', 'Cả bộ thẻ']];
    return `<h2 style="margin-top:0">${s.ic} ${s.t}</h2><p>${s.d}</p>${head(t)}<div class="row">${sel('n', P.n || 20, nOpt, 'Số từ')}<label class="small"><input type="checkbox" data-tpsel="weak" ${P.weak !== false ? 'checked' : ''}> Ưu tiên từ chưa luyện / hay sai</label><button class="btn pri big" data-act="tpStart" ${t.words.length ? '' : 'disabled'}>▶ Bắt đầu</button></div>`;
  }
  VIEWS.tp = () => {
    const t = T(); if (!t) { ui.view = 'home'; return VIEWS.home(); }
    const cur = SECS.find(x => x.id === ui.tp.sec) || SECS[0]; let lastG = '';
    const items = SECS.map(x => { const g = x.g && x.g !== lastG ? `<div class="g">${x.g}</div>` : ''; if (x.g) lastG = x.g; return g + `<button data-act="tpSec" data-s="${x.id}" class="${x.id === cur.id ? 'on' : ''}"><span>${x.ic}</span><span><b>${x.g === 'Từ vựng' ? 'Từ vựng:' : x.id === 'ai' ? '' : 'Luyện tập:'}</b> ${x.t}</span></button>`; }).join('');
    return `<div class="tpw"><aside class="tpnav"><h2>${esc(t.name)}<small>${t.words.length} từ</small></h2><div class="items">${items}</div><button class="back" data-act="go" data-v="home">← Quay lại các chủ đề</button></aside><section class="panel" style="margin:0">${body(t, cur)}</section></div>`;
  };
  document.addEventListener('change', e => {
    const k = e.target.dataset && e.target.dataset.tpsel; if (!k || !ui.tp) return;
    if (k === 'weak') ui.tp.weak = e.target.checked; else ui.tp[k] = e.target.value;
  });
  Object.assign(ACT, {
    openTp: el => { ui.tp = { id: el.dataset.tid, sec: 'cards', n: 20, weak: true, mn: 3, an: 10, m: null }; ui.view = 'tp'; render(); window.scrollTo(0, 0); },
    tpSec: el => { ui.tp.sec = el.dataset.s; ui.tp.m = null; render(); },
    tpStart: () => { const t = T(), s = SECS.find(x => x.id === ui.tp.sec); if (!t || !s) return; VX.open({ mode: 'set', grp: t.id, size: String(ui.tp.n || 20), per: s.per, weak: ui.tp.weak !== false, kinds: s.kinds, title: s.t + ': ' + t.name }); },
    tpMatch: () => {
      const t = T(), pool = shuf(t.words.filter(w => w.w && w.vi)), per = 6, nr = Math.min(+ui.tp.mn || 3, Math.ceil(pool.length / 4)), rounds = []; if (pool.length < 4) return;
      for (let r = 0; r < nr; r++) { const ws = pool.slice((r * per) % pool.length, (r * per) % pool.length + per); const w2 = ws.length >= 4 ? ws : pool.slice(0, per); const ix = w2.map((_, i) => i); rounds.push({ ws: w2, L: shuf(ix), R: shuf(ix), ok: [], sl: null, bad: null }); }
      ui.tp.m = { rounds, r: 0, miss: 0, total: rounds.reduce((a, x) => a + x.ws.length, 0), end: false }; render();
    },
    tpMatchEnd: () => { ui.tp.m = null; render(); },
    tpPick: el => {
      const M = ui.tp.m; if (!M || M.end) return; const R = M.rounds[M.r], i = +el.dataset.i; if (R.bad) return;
      if (el.dataset.side === 'L') { R.sl = i; try { speak(R.ws[i].w); } catch (e) { } return render(); }
      if (R.sl === null) return;
      if (R.sl === i) { R.ok.push(i); R.sl = null; if (R.ok.length === R.ws.length) { if (M.r + 1 < M.rounds.length) { M.r++; } else { M.end = true; try { bump('skill'); } catch (e) { } } } render(); }
      else { M.miss++; R.bad = [R.sl, i]; render(); setTimeout(() => { R.bad = null; R.sl = null; if (ui.view === 'tp') render(); }, 550); }
    },
    tpAI: () => {
      const t = T(), n = +ui.tp.an || 10, ws = weakWords(t, 12), st = stat(); if (!t || !window.AIEX) return;
      const data = ws.map(w => `- ${w.w}${w.ipa ? ' /' + w.ipa + '/' : ''}${w.pos ? ' (' + w.pos + ')' : ''}: ${w.vi}${w.ex ? ' | ví dụ: ' + w.ex : ''}`).join('\n');
      const weak = ws.map(w => AIEX.vocabWeak({ id: t.id + '|' + w.w, t: w.w })).map((x, i) => /^Chưa có/.test(x) ? '' : `[${ws[i].w}] ${x}`).filter(Boolean).join('\n') || 'Chưa có dữ liệu lỗi.';
      AIEX.go('AI ra bài: ' + t.name, 'deck_ex', `Số câu: ${n}\nChủ đề (bộ thẻ): ${t.name}\n\nDỮ LIỆU TỪ VỰNG (nguồn sự thật):\n${data}\n\nLỖI / ĐIỂM YẾU CỦA NGƯỜI HỌC:\n${weak}\n\nMã ngẫu nhiên: ${Math.random().toString(36).slice(2, 8)}`, { src: 'aiw', deck: t.id, ref: t.id, cat: 'Từ vựng', skill: 'Từ vựng' }, n);
    }
  });
})();
