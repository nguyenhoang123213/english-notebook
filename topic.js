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
@media(max-width:860px){.tpw{grid-template-columns:minmax(0,1fr)}.tpnav{position:static}.tpnav .items{display:flex;overflow-x:auto}.tpnav .items button{white-space:nowrap;width:auto;border-left:0;border-bottom:3px solid transparent}.tpnav .items button.on{border-bottom-color:var(--jade,#0a7f6e)}.tpnav .g,.tpnav .back{display:none}.tpm{gap:8px}}
.tp-all{display:none}@media(max-width:860px){.tp-first .tpnav .items{display:none}.tp-all{display:grid;gap:10px;margin-top:22px}.tp-all h3{margin:0}.tp-all button{display:flex;align-items:center;gap:10px;text-align:left;font:inherit;font-size:16px;color:var(--text);background:var(--surface2);border:0;border-radius:18px;padding:13px 15px;box-shadow:0 4px 0 var(--line);cursor:pointer}.tp-all b{flex:1}.tp-all small{white-space:nowrap}}`;
  document.head.appendChild(css);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const SECS = [
    { id: 'cards', g: 'Từ vựng', ic: '🃏', t: 'Flashcards' },
    { id: 'read', ic: '📖', t: 'Bài đọc dùng đủ từ' },
    { id: 'game', gk: 1, g: 'Luyện tập', ic: '🎯', t: 'Tất cả bài tập và trò chơi' }, /* v139: gộp trò chơi và bài tập thành một mục */
    { id: 'mem', vb: 1, ic: '🧠', t: 'Trắc nghiệm nhớ từ' },
    { id: 'build', vb: 1, ic: '🧩', t: 'Đặt câu (ghép ô từ)' },
    { id: 'part', vb: 1, on: /^pv-/, ic: '🎯', t: 'Chọn tiểu từ đúng' },
    { id: 'fill', vb: 1, on: /^(?!pv-|co-)/, ic: '📝', t: 'Điền từ vào câu' },
    { id: 'quiz', ic: '✏️', t: 'Trắc nghiệm trộn cả chủ đề', kinds: ['mean', 'word', 'clozeMcq', 'tf', 'pos', 'trans'], per: 2, d: 'Chọn nghĩa, chọn từ theo nghĩa, điền từ vào câu (chọn), đúng/sai, từ loại, hiểu câu. Câu hỏi lấy từ cả bộ thẻ, trộn ngẫu nhiên.' },
    { id: 'collo', co: 1, ic: '🧲', t: 'Chọn từ đi đúng cụm', kinds: ['collo'], per: 1, d: 'Mỗi câu khuyết một từ trong cụm, ví dụ “_____ a decision”. Chọn từ đi đúng cụm, rồi đọc giải thích và lưu ý.' },
    { id: 'match', ic: '✏️', t: 'Tìm cặp' },
    { id: 'listen', ic: '✏️', t: 'Nghe từ vựng', kinds: ['listenMcq', 'listenType'], per: 1, d: 'Nghe phát âm rồi chọn từ hoặc gõ lại từ nghe được. Dùng giọng đọc bạn chọn ở nút 🔊.' },
    { id: 'write', ic: '✏️', t: 'Dịch nghĩa / Điền từ', kinds: ['type', 'clozeType', 'scramble'], per: 1, d: 'Nhìn nghĩa tiếng Việt gõ lại từ tiếng Anh, điền từ vào câu (gõ), xếp lại chữ cái bị xáo trộn.' },
    { id: 'cloze', ic: '✏️', t: 'Điền đoạn văn (ngân hàng từ)' },
    { id: 'speed', ic: '⚡', t: 'Nước rút 60 giây' },
    { id: 'ai', ic: '🤖', t: 'AI ra bài cho bộ thẻ' },
    { id: 'story', ic: '📖', t: 'AI: Đọc đoạn văn có từ vựng' }
  ];
  if (window.AIM && AIM.gradeOnly) for (let i = SECS.length - 1; i >= 0; i--) if (SECS[i].id === 'ai' || SECS[i].id === 'story') SECS.splice(i, 1);
  const T0 = () => S.topics.find(t => t.id === (ui.tp && ui.tp.id)), T = () => { const t = T0(); return t && window.LES ? LES.topic(t) : t; }; /* v128: T = chỉ các từ của bài đang chọn */
  const stat = () => { try { return (JSON.parse(localStorage.getItem('vx.v1') || '{}').w) || {}; } catch (e) { return {}; } };
  const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1));[a[i], a[j]] = [a[j], a[i]]; } return a; };
  const weakWords = (t, n) => { const st = stat(); return t.words.map(w => { const x = st[t.id + '|' + w.w]; return { w, s: (!x || !x.n ? 1.5 : (x.ok / x.n < .7 ? 2 : 0)) + Math.random() }; }).sort((a, b) => b.s - a.s).slice(0, n).map(o => o.w); };
  const sel = (id, v, arr, lab) => `<label class="small">${lab} <select data-tpsel="${id}">${arr.map(x => `<option value="${x[0]}" ${String(v) === String(x[0]) ? 'selected' : ''}>${x[1]}</option>`).join('')}</select></label>`;

  const clozeItems = (t, max) => {
    const out = []; shuf(t.words).forEach(w => { if (out.length >= max || !w.ex || !w.w || out.some(x => x.vi === w.vi)) return; const re = new RegExp('\\b' + w.w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?:s|es|ed|d|ing)?\\b', 'i'), m = w.ex.match(re); if (!m) return; const i = m.index; out.push({ pre: w.ex.slice(0, i), post: w.ex.slice(i + m[0].length), ans: m[0], w: w.w, vi: w.vi }); }); return out;
  };
  let spT = null;
  function head(t) {
    const st = stat(), n = t.words.length, prac = t.words.filter(w => st[t.id + '|' + w.w]).length, tot = t.words.reduce((a, w) => a + ((st[t.id + '|' + w.w] || {}).n || 0), 0), ok = t.words.reduce((a, w) => a + ((st[t.id + '|' + w.w] || {}).ok || 0), 0), mst = t.words.filter(w => w.srs && w.srs.r && w.srs.r.b >= 6).length;
    return `<div class="grid g4" style="margin-bottom:14px"><div class="stat"><b>${n}</b><span>từ trong bộ thẻ</span></div><div class="stat"><b>${mst}</b><span>đã thuộc lâu dài</span></div><div class="stat"><b>${prac}/${n}</b><span>từ đã luyện</span></div><div class="stat"><b>${tot ? Math.round(100 * ok / tot) + '%' : '–'}</b><span>tỉ lệ đúng</span></div></div>`;
  }
  function body(t, s) {
    const P = ui.tp;
    if (s.id === 'read') return window.READ ? READ.html(t.id) : '';
    if (s.gk) return window.GK ? GK.hub(t.id, GRPS.map(g => [g[0], secsOf(t).filter(x => g[1].includes(x.id)).map(x => [`data-act="tpSec" data-s="${x.id}"`, x.ic, tn(t, x), x.vb ? vbN(t, x.id).replace(/<[^>]+>/g, '').trim() : ''])])) : '';
    if (s.vb && window.VB) return VB.body(t, s.id);
    if (s.id === 'cards') { const q = (typeof cardQueue === 'function') ? cardQueue(t.id) : null, due = q ? q.due.length : 0; const left = learnedOf(t).n - learnedOf(t).k; return `<h2 style="margin-top:0">🃏 Flashcards: ${esc(t.name)}</h2><div class="row">${left ? `<button class="btn pri big" data-act="newW" data-tid="${t.id}">Học từ mới (còn ${left})</button>` : '<p>✓ Đã học hết từ mới.</p>'}${due ? `<button class="btn big" data-fc="rev" data-tid="${t.id}">🔁 Ôn ${due} từ</button>` : learnedOf(t).k ? `<button class="btn big" data-fc="prac" data-tid="${t.id}">🔁 Ôn lại ${learnedOf(t).k} từ đã học</button>` : ''}</div>${!due && learnedOf(t).k ? '<p class="small muted">Hôm nay đã ôn hết. Ôn lại bao nhiêu lần cũng được, không ảnh hưởng lịch ôn.</p>' : ''}`; }
    if (s.id === 'match') {
      const M = P.m;
      if (!M) return `<h2 style="margin-top:0">🧩 Tìm cặp</h2><p>Nối đúng từ tiếng Anh với nghĩa tiếng Việt. Mỗi vòng 6 từ, bấm từ bên trái rồi bấm nghĩa bên phải.</p>${head(t)}<div class="row">${sel('mn', P.mn || 3, [[2, '2 vòng (12 từ)'], [3, '3 vòng (18 từ)'], [5, '5 vòng (30 từ)']], 'Số vòng')}<button class="btn pri big" data-act="tpMatch" ${t.words.length < 4 ? 'disabled' : ''}>▶ Bắt đầu</button></div>`;
      if (M.end) return `<h2 style="margin-top:0">🎉 Xong ${M.rounds.length} vòng</h2><p>Bạn nối sai <b>${M.miss}</b> lần trên tổng ${M.total} cặp (chính xác ${Math.max(0, Math.round(100 * M.total / (M.total + M.miss)))}%).</p><div class="row"><button class="btn pri" data-act="tpMatch">Chơi lại</button><button class="btn" data-act="tpMatchEnd">Thoát</button></div>`;
      const R = M.rounds[M.r], ws = R.ws;
      return `<h2 style="margin-top:0">🧩 Tìm cặp – vòng ${M.r + 1}/${M.rounds.length}</h2><p class="small muted">Đã nối ${R.ok.length}/${ws.length} · sai ${M.miss} lần</p><div class="tpm"><div style="display:grid;gap:10px">${R.L.map(i => `<button data-act="tpPick" data-side="L" data-i="${i}" class="${R.ok.includes(i) ? 'ok' : R.sl === i ? 'sel' : ''} ${R.bad && R.bad[0] === i ? 'no' : ''}" ${R.ok.includes(i) ? 'disabled' : ''}><b>${esc(ws[i].w)}</b></button>`).join('')}</div><div style="display:grid;gap:10px">${R.R.map(i => `<button data-act="tpPick" data-side="R" data-i="${i}" class="${R.ok.includes(i) ? 'ok' : ''} ${R.bad && R.bad[1] === i ? 'no' : ''}" ${R.ok.includes(i) ? 'disabled' : ''}>${esc(ws[i].vi)}</button>`).join('')}</div></div><button class="btn sm" data-act="tpMatchEnd">Thoát</button>`;
    }
    if (s.id === 'cloze') {
      const C = P.c; if (!C) return `<h2 style="margin-top:0">🧩 Điền đoạn văn</h2><p>Có một ngân hàng từ và 6 câu bị khuyết từ (lấy từ ví dụ của chính bộ thẻ). Chọn từ trong ngân hàng rồi bấm vào chỗ trống phù hợp. Từ có thể cần chia dạng, nên đọc kỹ cả câu.</p>${head(t)}<button class="btn pri big" data-act="tpCloze" ${clozeItems(t, 3).length < 3 ? 'disabled' : ''}>▶ Bắt đầu</button>${clozeItems(t, 3).length < 3 ? '<p class="small muted">Cần ít nhất 3 từ có câu ví dụ chứa chính từ đó.</p>' : ''}`;
      const left = C.bank.map((b, i) => ({ b, i })).filter(o => !Object.values(C.fill).includes(o.i));
      return `<h2 style="margin-top:0">🧩 Điền đoạn văn</h2><div class="tpm" style="grid-template-columns:1fr">${C.items.map((it, k) => { const f = C.fill[k], ok = C.done && f !== undefined && C.bank[f].toLowerCase() === it.ans.toLowerCase(); return `<div style="padding:10px 12px;border:1px solid var(--line,#dde1e8);border-radius:12px;line-height:2">${k + 1}. ${esc(it.pre)}<button data-act="tpSlot" data-k="${k}" class="${C.done ? (ok ? 'ok' : 'no') : ''}" style="display:inline-block;min-width:96px;min-height:34px;padding:2px 10px;margin:0 4px;border-style:dashed">${f !== undefined ? esc(C.bank[f]) : '＿＿＿'}</button>${esc(it.post)}${C.done ? `<div class="small" style="margin-top:2px;color:${ok ? '#16a34a' : '#dc2626'}">${ok ? '✔ Đúng' : '✘ Đáp án: <b>' + esc(it.ans) + '</b>'} · ${esc(it.w)} = ${esc(it.vi)}</div>` : ''}</div>`; }).join('')}</div>
      ${C.done ? `<p><b>${C.items.filter((it, k) => C.fill[k] !== undefined && C.bank[C.fill[k]].toLowerCase() === it.ans.toLowerCase()).length}/${C.items.length}</b> câu đúng.</p><div class="row"><button class="btn pri" data-act="tpCloze">Bộ khác</button><button class="btn" data-act="tpEnd">Thoát</button></div>` : `<div style="margin:8px 0"><b class="small">Ngân hàng từ</b><div class="row" style="margin-top:6px">${left.map(o => `<button class="btn ${C.sel === o.i ? 'pri' : ''}" data-act="tpBank" data-i="${o.i}">${esc(o.b)}</button>`).join('') || '<span class="small muted">Đã dùng hết từ</span>'}</div></div><div class="row"><button class="btn pri" data-act="tpCheck" ${Object.keys(C.fill).length < C.items.length ? 'disabled' : ''}>Kiểm tra</button><button class="btn" data-act="tpEnd">Thoát</button></div>`}`;
    }
    if (s.id === 'speed') {
      const Z = P.z; if (!Z) return `<h2 style="margin-top:0">⚡ Nước rút 60 giây</h2><p>Hiện nghĩa tiếng Việt, bạn gõ từ tiếng Anh rồi bấm Enter. Trong 60 giây làm được bao nhiêu từ? Sai thì tính là bỏ qua và từ đó được ghi lại để ôn.</p>${head(t)}<button class="btn pri big" data-act="tpSpeed" ${t.words.length < 4 ? 'disabled' : ''}>▶ Bắt đầu</button>`;
      if (Z.end) return `<h2 style="margin-top:0">⏱ Hết giờ!</h2><p><b>${Z.ok}</b> từ đúng, <b>${Z.bad.length}</b> sai/bỏ qua (chính xác ${Z.ok + Z.bad.length ? Math.round(100 * Z.ok / (Z.ok + Z.bad.length)) : 0}%).</p>${Z.bad.length ? `<div class="panel" style="margin:0 0 10px"><b>Ôn lại những từ này</b>${Z.bad.map(w => `<div class="small" style="padding:5px 0;border-top:1px solid var(--line,#dde1e8)"><b>${esc(w.w)}</b> ${w.ipa ? '/' + esc(w.ipa) + '/' : ''} — ${esc(w.vi)}</div>`).join('')}</div>` : ''}<div class="row"><button class="btn pri" data-act="tpSpeed">Chơi lại</button><button class="btn" data-act="tpEnd">Thoát</button></div>`;
      const w = Z.q[Z.i % Z.q.length]; return `<h2 style="margin-top:0">⚡ Nước rút <span id="tpTm" class="chip y" style="font-size:16px">60s</span> <span class="chip t">✔ ${Z.ok}</span></h2><p style="font-size:22px;margin:18px 0 6px"><b>${esc(w.vi)}</b></p><p class="small muted">${w.pos ? esc(w.pos) + ' · ' : ''}${w.w.length} ký tự, bắt đầu bằng “${esc(w.w[0])}”</p><div class="row"><input id="tpSpIn" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Gõ từ tiếng Anh rồi Enter" style="flex:1;font-size:18px;padding:10px"><button class="btn" data-act="tpSpSkip">Bỏ qua</button></div>`;
    }
    if (s.id === 'story') {
      return `<h2 style="margin-top:0">📖 AI: Đọc đoạn văn có từ vựng</h2><p>AI viết một đoạn văn ngắn tự nhiên, dùng 8 từ trong bộ thẻ (ưu tiên từ bạn chưa chắc), rồi hỏi hiểu bài và cách dùng từ trong ngữ cảnh. Học từ qua ngữ cảnh nhớ lâu hơn học từ rời.</p>${head(t)}<div class="row"><button class="btn pri big" data-act="tpStory" ${window.AIEX ? '' : 'disabled'}>📖 Soạn đoạn văn</button></div><p class="small muted">Mỗi lần soạn tốn khoảng 1.000–3.000đ.</p>`;
    }
    if (s.id === 'ai') {
      const n = +P.an || 10; return `<h2 style="margin-top:0">🤖 AI ra bài cho bộ thẻ “${esc(t.name)}”</h2><p>AI soạn một bộ bài tập mới cho <b>cả bộ thẻ</b>, chỉ dựa trên từ vựng bạn đã nhập (không tự thêm nghĩa/IPA), ưu tiên các từ bạn hay sai hoặc chưa luyện. Gồm trắc nghiệm nghĩa, điền chỗ trống, dịch, xây câu, ngữ cảnh; mỗi câu có đáp án, giải thích tiếng Việt, độ khó và mục tiêu học.</p>${head(t)}<div class="row">${sel('an', n, [[8, '8 câu'], [10, '10 câu'], [14, '14 câu']], 'Số câu')}<button class="btn pri big" data-act="tpAI" ${window.AIEX ? '' : 'disabled'}>🤖 Soạn bài tập</button></div><p class="small muted">${window.AIEX ? 'Mỗi lần soạn tốn khoảng 1.000–3.000đ, cần mã bí mật ở “Trợ lý AI → Cài đặt”. Câu sai tự vào Sổ lỗi.' : '⚠️ Thiếu file aiex.js trên web.'}</p>`;
    }
    const nOpt = [[10, '10 từ'], [20, '20 từ'], [40, '40 từ'], ['all', t.sid ? 'Cả bài' : 'Cả bộ thẻ']];
    return `<h2 style="margin-top:0">${s.ic} ${tn(t, s)}</h2><p>${s.d}</p>${head(t)}<div class="row">${sel('n', P.n || 20, nOpt, 'Số từ')}<label class="small"><input type="checkbox" data-tpsel="weak" ${P.weak !== false ? 'checked' : ''}> Ưu tiên từ chưa luyện / hay sai</label><button class="btn pri big" data-act="tpStart" ${t.words.length ? '' : 'disabled'}>▶ Bắt đầu</button></div>`;
  }
  const tn = (t, x) => t.sid ? x.t.replace('cả chủ đề', 'nhiều dạng') : x.t;
  const vbN = (t, k) => { const x = VB.stat(t, k); return ' <small style="display:inline;font-weight:600;color:var(--muted)">' + x.d + '/' + x.n + ' lượt' + '</small>'; };
  const secsOf = t => SECS.filter(x => (!x.co || /^co-/.test(t.id)) && (!x.vb || window.VB) && (!x.gk || window.GK) && (!x.on || x.on.test(t.id)));
  /* điện thoại: thanh mục nằm ngang bị khuất, nên bày sẵn mọi bài tập dưới phần Flashcards */
  const GRPS = [['Nhớ nghĩa', ['mem', 'quiz', 'match']], ['Dùng từ trong câu', ['build', 'part', 'fill', 'collo', 'write', 'cloze']], ['Nghe', ['listen']], ['Tốc độ', ['speed']], ['AI', ['ai', 'story']]]; /* v131 */
  const allSecs = t => `<div class="tp-all">${[['game', '🎯', 'Luyện tập: bài tập và trò chơi'], ['read', '📖', 'Bài đọc dùng đủ từ']].map(x => `<button type="button" data-act="tpSec" data-s="${x[0]}"><span>${x[1]}</span><b>${x[2]}</b></button>`).join('')}</div>`;
  VIEWS.tp = () => {
    const t = T(), t0 = T0(), P = ui.tp; if (!t) { ui.view = 'home'; return VIEWS.home(); }
    const cur = SECS.find(x => x.id === ui.tp.sec) || SECS[0]; let lastG = '';
    const items = secsOf(t).map(x => { const g = x.g && x.g !== lastG ? `<div class="g">${x.g}</div>` : ''; if (x.g) lastG = x.g; return g + `<button data-act="tpSec" data-s="${x.id}" class="${x.id === cur.id ? 'on' : ''}"><span>${x.ic}</span><span><b>${x.g === 'Từ vựng' ? 'Từ vựng:' : x.id === 'ai' || x.id === 'story' || x.id === 'read' || x.gk ? '' : 'Luyện tập:'}</b> ${tn(t, x)}${x.vb ? vbN(t, x.id) : ''}</span></button>`; }).join('');
    return `<div class="tpw${cur.id === "cards" ? " tp-first" : ""}"><aside class="tpnav"><h2>${esc(t.name)}<small>${t.sid ? 'Bài ' + t.sid.split('#')[1] + ' · ' : ''}${t.words.length} từ</small></h2><div class="items">${items}</div><button class="back" data-act="go" data-v="home">← Quay lại các chủ đề</button></aside><section class="panel" style="margin:0">${window.LES && cur.id !== 'cards' && cur.id !== 'read' && !P.vb && !P.m && !P.c && !P.z ? LES.bar(t0) : ''}${window.enStats && !cur.vb && !cur.gk && cur.id !== 'read' && (!t.sid || cur.id === 'cards') ? `<div class="td-st">${enStats(t.id)}</div>` : ''}${body(cur.id === 'cards' || cur.id === 'read' ? t0 : t, cur)}${cur.id === 'cards' ? allSecs(t) : ''}</section></div>`;
  };
  document.addEventListener('keydown', e => {
    if (e.key !== 'Enter' || !e.target || e.target.id !== 'tpSpIn') return; const Z = ui.tp && ui.tp.z; if (!Z || Z.end) return;
    const w = Z.q[Z.i % Z.q.length], v = e.target.value.trim().toLowerCase(); if (!v) return; if (v === w.w.toLowerCase()) Z.ok++; else Z.bad.push(w); Z.i++; render(); const f = document.getElementById('tpSpIn'); if (f) f.focus();
  });
  document.addEventListener('change', e => {
    const k = e.target.dataset && e.target.dataset.tpsel; if (!k || !ui.tp) return;
    if (k === 'weak') ui.tp.weak = e.target.checked; else ui.tp[k] = e.target.value;
  });
  Object.assign(ACT, {
    openTp: el => { ui.tp = { id: el.dataset.tid, sec: 'cards', n: 20, weak: true, mn: 3, an: 10, m: null }; ui.view = 'tp'; render(); window.scrollTo(0, 0); },
    tpSec: el => { ui.tp.sec = el.dataset.s; ui.tp.m = null; ui.tp.vb = null; render(); if (innerWidth <= 860) { const b = document.querySelector('.tpnav button.on'); if (b) b.parentNode.scrollLeft = b.offsetLeft - 20; window.scrollTo(0, 0); } },
    tpStart: () => { const t = T(), s = SECS.find(x => x.id === ui.tp.sec); if (!t || !s) return; VX.open({ mode: 'set', ids: t.sid ? t.words.map(w => t.id + '|' + w.w) : null, grp: t.id, size: String(ui.tp.n || 20), per: s.per, weak: ui.tp.weak !== false, kinds: s.kinds, zsec: s.id, zsid: t.sid || t.id, title: tn(t, s) + ': ' + (t.sid ? 'Bài ' + t.sid.split('#')[1] + ' · ' : '') + t.name }); },
    tpMatch: () => {
      const t = T(), pool = shuf(t.words.filter(w => w.w && w.vi)).filter((w, i, a) => a.findIndex(x => x.vi === w.vi) === i), per = 6, nr = Math.min(+ui.tp.mn || 3, Math.ceil(pool.length / 4)), rounds = []; if (pool.length < 4) return;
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
    tpCloze: () => { const t = T(), items = clozeItems(t, 6); if (items.length < 3) return; ui.tp.c = { items, bank: shuf(items.map(x => x.ans)), fill: {}, sel: null, done: false }; render(); },
    tpBank: el => { const C = ui.tp.c; if (!C || C.done) return; C.sel = C.sel === +el.dataset.i ? null : +el.dataset.i; render(); },
    tpSlot: el => { const C = ui.tp.c; if (!C || C.done) return; const k = +el.dataset.k; if (C.fill[k] !== undefined) { delete C.fill[k]; C.sel = null; } else if (C.sel !== null) { C.fill[k] = C.sel; C.sel = null; } render(); },
    tpCheck: () => { const C = ui.tp.c; if (!C) return; C.done = true; try { const t = T(); C.items.forEach((it, k) => { const got = C.fill[k] === undefined ? "" : C.bank[C.fill[k]], ok = got.toLowerCase() === it.ans.toLowerCase(); if (window.IELTS && IELTS.res) IELTS.res({ src: "vx", ref: t.id + "|" + it.w, cat: "Từ vựng", skill: "Từ vựng" }, { t: "fill", q: it.pre + "_____" + it.post, a: [it.ans], exp: it.w + ": " + it.vi }, got || "(bỏ trống)", ok); }); save(); } catch (e) { console.error(e); } try { bump('skill'); } catch (e) { } render(); },
    tpEnd: () => { ui.tp.c = null; ui.tp.z = null; clearInterval(spT); render(); },
    tpSpeed: () => { const t = T(); clearInterval(spT); const q = shuf(t.words.filter(w => w.w && w.vi)); if (q.length < 4) return; const Z = ui.tp.z = { q, i: 0, ok: 0, bad: [], end: false, t0: Date.now() }; render(); const f = document.getElementById('tpSpIn'); if (f) f.focus(); spT = setInterval(() => { const left = 60 - Math.floor((Date.now() - Z.t0) / 1000), el = document.getElementById('tpTm'); if (left <= 0) { clearInterval(spT); Z.end = true; try { bump('skill'); } catch (e) { } if (ui.view === 'tp') render(); } else if (el) el.textContent = left + 's'; }, 250); },
    tpSpSkip: () => { const Z = ui.tp.z; if (!Z || Z.end) return; Z.bad.push(Z.q[Z.i % Z.q.length]); Z.i++; render(); const f = document.getElementById('tpSpIn'); if (f) f.focus(); },
    tpStory: async () => {
      const t = T(); if (!t || !window.AIEX || !window.AI) return; const ws = weakWords(t, 8);
      const data = ws.map(w => `- ${w.w}${w.pos ? ' (' + w.pos + ')' : ''}: ${w.vi}${w.ex ? ' | ví dụ: ' + w.ex : ''}`).join('\n');
      AIEX.loading(true, '🤖 AI đang viết đoạn văn… (khoảng 15–30 giây)');
      try {
        const j = await AI.api({ task: 'ielts', mode: 'deck_story', text: `Số câu: 8\nChủ đề: ${t.name}\n\nTỪ VỰNG PHẢI DÙNG (nguồn sự thật):\n${data}\n\nMã ngẫu nhiên: ${Math.random().toString(36).slice(2, 8)}`, quality: 'best' });
        const m = String(j.text).match(/\{[\s\S]*\}/); if (!m) throw new Error('AI không trả về dữ liệu hợp lệ, hãy thử lại.'); const o = AI.parse(m[0]);
        const items = AIEX.clean(o.items, { src: 'aiw', deck: t.id, ref: t.id, cat: 'Từ vựng', skill: 'Từ vựng' }); if (items.length < 4 || !o.passage) throw new Error('AI soạn chưa đủ câu hỏi hợp lệ, hãy thử lại.');
        AIEX.loading(false); IELTS.quiz({ title: o.title || ('Đọc: ' + t.name), items, passage: o.passage, onDone: () => { try { bump('skill'); } catch (e) { } } });
      } catch (e) { AIEX.loading(false); if (typeof toast === 'function') toast(e.message); }
    },
    tpAI: () => {
      const t = T(), n = +ui.tp.an || 10, ws = weakWords(t, 12), st = stat(); if (!t || !window.AIEX) return;
      const data = ws.map(w => `- ${w.w}${w.ipa ? ' /' + w.ipa + '/' : ''}${w.pos ? ' (' + w.pos + ')' : ''}: ${w.vi}${w.ex ? ' | ví dụ: ' + w.ex : ''}`).join('\n');
      const weak = ws.map(w => AIEX.vocabWeak({ id: t.id + '|' + w.w, t: w.w })).map((x, i) => /^Chưa có/.test(x) ? '' : `[${ws[i].w}] ${x}`).filter(Boolean).join('\n') || 'Chưa có dữ liệu lỗi.';
      AIEX.go('AI ra bài: ' + t.name, 'deck_ex', `Số câu: ${n}\nChủ đề (bộ thẻ): ${t.name}\n\nDỮ LIỆU TỪ VỰNG (nguồn sự thật):\n${data}\n\nLỖI / ĐIỂM YẾU CỦA NGƯỜI HỌC:\n${weak}\n\nMã ngẫu nhiên: ${Math.random().toString(36).slice(2, 8)}`, { src: 'aiw', deck: t.id, ref: t.id, cat: 'Từ vựng', skill: 'Từ vựng' }, n);
    }
  });
})();
