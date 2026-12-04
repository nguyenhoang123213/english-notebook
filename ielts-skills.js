'use strict';
/* IELTS Master – Phase 2: luyện 4 kỹ năng với AI (Writing, Speaking, Reading, Listening).
   Dùng AI.api() (ai.js) → /api/ai. Mọi điểm band là ƯỚC TÍNH của AI, không phải điểm chính thức. */
(function () {
  if (!window.AI || !window.IELTS) return;
  const K = window.IKS = { tab: 'w', w: { kind: 'w2', title: '', prompt: '', text: '', t0: 0, busy: false, err: '', res: null }, s: { kind: 's1', set: null, i: 0, ans: [], busy: false, err: '', res: null, rec: false, prep: 0 }, r: { busy: false, err: '' }, l: { busy: false, err: '', plays: 0 }, hv: null };
  const H = () => { const h = S.iskill = S.iskill || {}; ['w', 's', 'r', 'l'].forEach(k => h[k] = h[k] || []); return h; };
  const bar = p => `<div class="bar" style="margin:6px 0"><i style="width:${Math.round(100 * Math.max(0, Math.min(1, p)))}%"></i></div>`;
  const half = x => Math.round(x * 2) / 2;
  const avg = a => { const v = a.filter(x => typeof x === 'number' && x >= 0); return v.length ? half(v.reduce((p, c) => p + c, 0) / v.length) : null; };
  const wc = t => (String(t).trim().match(/[A-Za-z0-9'’-]+/g) || []).length;
  const clamp = x => Math.max(0, Math.min(9, half(+x)));
  const RD = [[39, 9], [37, 8.5], [35, 8], [33, 7.5], [30, 7], [27, 6.5], [23, 6], [19, 5.5], [15, 5], [13, 4.5], [10, 4]];
  const LS = [[39, 9], [37, 8.5], [35, 8], [32, 7.5], [30, 7], [26, 6.5], [23, 6], [18, 5.5], [16, 5], [13, 4.5], [10, 4]];
  const toBand = (pct, tb) => { const r = Math.round(pct * 40 / 100); const m = tb.find(x => r >= x[0]); return m ? m[1] : 3.5; };
  const parse = t => { const m = String(t).match(/\{[\s\S]*\}/); if (!m) throw new Error('AI không trả về JSON hợp lệ, hãy thử lại.'); return AI.parse ? AI.parse(m[0]) : JSON.parse(m[0]); };
  const fixQ = it => (it.t === 'mcq' && Array.isArray(it.o) && it.o.length >= 2 && Number.isInteger(it.a) && it.a >= 0 && it.a < it.o.length && it.q && it.exp) || (it.t === 'fill' && Array.isArray(it.a) && it.a.length && it.q && it.exp);
  const RS = () => S.settings.aiResearch !== false;
  const LV = [['b5', 'Band 4.5–5.5 (nền tảng)', 'Mục tiêu IELTS band 5.0: từ vựng thông dụng, câu hỏi trực tiếp, tốc độ vừa phải, ít từ gây nhiễu.'], ['b6', 'Band 6.0–6.5 (trung cấp)', 'Mục tiêu IELTS band 6.5: từ vựng học thuật cơ bản, diễn đạt đổi cách nói (paraphrase), có chi tiết gây nhiễu.'], ['b7', 'Band 7.0+ (nâng cao)', 'Mục tiêu IELTS band 7.5: từ vựng học thuật nâng cao, ý ẩn, paraphrase mạnh, câu hỏi suy luận, bẫy tinh vi.']];
  const lvId = () => { const v = (S.settings || {}).iksLv; return LV.some(x => x[0] === v) ? v : 'b6'; };
  const lvTxt = () => LV.find(x => x[0] === lvId())[2];
  const lvBox = () => `<label class="small">Trình độ <select data-ik="lv">${LV.map(x => `<option value="${x[0]}" ${lvId() === x[0] ? 'selected' : ''}>${x[1]}</option>`).join('')}</select></label>`;
  const ask = async (mode, text, extra) => { const gradeM = /_grade$/.test(mode); const j = await AI.api(Object.assign({ task: 'ielts', mode, text: String((gradeM ? '' : lvTxt() + '\n') + text).slice(0, 4800) }, extra || {})); const o = parse(j.text); o._refs = j.refs || []; return o; };
  const resBox = () => `<label class="genp-chk"><input type="checkbox" data-aires="1" ${RS() ? 'checked' : ''}> Tham khảo tài liệu IELTS trên mạng rồi biến tấu thành đề mới <span class="muted">(chậm hơn 10–20 giây, tốn thêm khoảng 500–1.500đ)</span></label>`;
  const refs = r => window.AIX ? AIX.refLine(r) : '';
  const VW = ['iw', 'is', 'ir', 'il'], rerender = () => { if (VW.includes(ui.view)) render(); };
  const mdl = () => '';
  const bandCls = b => b >= 7 ? 'go' : b >= 6 ? 'pri' : 'bad';
  const bandBox = (lab, v) => `<div class="stat"><b>${v === null || v === undefined ? '—' : v.toFixed(1)}</b><span>${lab}</span></div>`;

  function resultHtml(r, labs) {
    const b = r.bands || {}; return `<div class="grid g4">${Object.keys(labs).map(k => bandBox(labs[k], b[k] === null ? null : clamp(b[k]))).join('')}<div class="stat" style="border-color:var(--go,#16a34a)"><b>${r.overall === null ? '—' : r.overall.toFixed(1)}</b><span>Band tổng (ước tính)</span></div></div>
    ${r.note ? `<p class="small muted">⚠️ ${esc(r.note)}</p>` : ''}
    ${(r.strengths || []).length ? `<div class="panel"><h3 style="margin-top:0">👍 Điểm tốt</h3><ul>${r.strengths.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>` : ''}
    ${(r.errors || []).length ? `<div class="panel"><h3 style="margin-top:0">✏️ Lỗi cần sửa</h3>${r.errors.map(e => `<div style="padding:7px 0;border-top:1px solid var(--line)"><div class="small" style="color:var(--bad)">✘ ${esc(e.orig)}</div><div class="small" style="color:var(--go)">✔ ${esc(e.fix)}</div><div class="small muted">${esc(e.why)}</div></div>`).join('')}</div>` : ''}
    ${r.improved ? `<div class="panel"><h3 style="margin-top:0">⬆️ Bản nâng cấp</h3><p style="white-space:pre-wrap">${esc(r.improved)}</p></div>` : ''}
    ${(r.next || []).length ? `<div class="panel"><h3 style="margin-top:0">🎯 Nên luyện tiếp</h3><ul>${r.next.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>` : ''}`;
  }
  const normRes = (r, keys) => { r.bands = r.bands || {}; keys.forEach(k => { r.bands[k] = r.bands[k] === null || r.bands[k] === undefined ? null : clamp(r.bands[k]); }); r.overall = avg(keys.map(k => r.bands[k])); return r; };
  const record = (k, o) => { const h = H(); h[k].unshift(Object.assign({ ts: Date.now() }, o)); h[k] = h[k].slice(0, 20); bump('skill'); save(); };
  const hist = (k, labs) => { const h = H()[k]; if (!h.length) return ''; return `<div class="panel"><h3 style="margin-top:0">🕘 Lịch sử gần đây</h3>${h.slice(0, 6).map((x, i) => `<div class="row small" style="padding:6px 0;border-top:1px solid var(--line)"><span class="muted" style="width:54px">${new Date(x.ts).getDate()}/${new Date(x.ts).getMonth() + 1}</span><span style="flex:1">${esc(x.title || '')}</span><b>${x.overall === null || x.overall === undefined ? (x.pct !== undefined ? x.pct + '%' : '—') : x.overall.toFixed(1)}</b>${x.res ? `<button class="btn sm" data-act="iksHv" data-k="${k}" data-i="${i}">${K.hv && K.hv.k === k && K.hv.i === i ? 'Ẩn' : 'Xem'}</button>` : ''}</div>`).join('')}${K.hv && K.hv.k === k && h[K.hv.i] && h[K.hv.i].res ? `<div style="margin-top:10px">${resultHtml(h[K.hv.i].res, labs)}</div>` : ''}</div>`; };

  /* ---------------- WRITING ---------------- */
  const WL = { TR: 'Task Response', CC: 'Coherence', LR: 'Lexical', GRA: 'Grammar' };
  const wTimer = () => { const w = K.w, el = document.getElementById('iksT'); if (!el) return; if (!w.t0) { el.textContent = '⏱ chưa bắt đầu'; return; } const s = Math.floor((Date.now() - w.t0) / 1000), lim = (w.kind === 'w1' ? 20 : 40) * 60; el.textContent = '⏱ ' + String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0') + ' / ' + lim / 60 + ':00'; el.style.color = s > lim ? 'var(--bad)' : ''; };
  setInterval(wTimer, 1000);
  function writingView() {
    const w = K.w, min = w.kind === 'w1' ? 150 : 250, n = wc(w.text), own = (S.writingTasks || []).filter(t => (t.task === 1) === (w.kind === 'w1'));
    let h = `<div class="panel"><div class="row">${lvBox()}<label>Loại bài <select data-ik="w.kind"><option value="w2" ${w.kind === 'w2' ? 'selected' : ''}>Task 2 – Essay (40 phút, ≥250 từ)</option><option value="w1" ${w.kind === 'w1' ? 'selected' : ''}>Task 1 – Mô tả số liệu (20 phút, ≥150 từ)</option></select></label>${w.kind === 'w1' ? `<label class="small">Hình thức <select data-ik="w.gt"><option value="" ${w.gt ? '' : 'selected'}>Academic (biểu đồ)</option><option value="1" ${w.gt ? 'selected' : ''}>General (thư)</option></select></label>` : ''}<button class="btn pri" data-act="iksWgen" ${w.busy ? 'disabled' : ''}>${w.busy && !w.text ? '⏳ AI đang soạn…' : '🤖 AI ra đề mới'}</button></div>${resBox()}${refs(w.refs)}
    <label class="small muted" style="display:block;margin-top:8px">Đề bài (bạn có thể sửa hoặc tự dán đề khác)</label><textarea data-ik="w.prompt" rows="5" style="width:100%" placeholder="Bấm “AI ra đề mới” hoặc dán đề bài vào đây">${esc(w.prompt)}</textarea></div>
    <div class="panel"><div class="row"><b>Bài làm</b><span class="sp"></span><span id="iksT" class="small"></span><span id="iksW" class="chip ${n >= min ? 't' : 'y'}">${n}/${min} từ</span></div><textarea id="iksTx" data-ik="w.text" rows="16" style="width:100%;margin-top:8px" placeholder="Viết bài của bạn ở đây. Đồng hồ tự chạy khi bạn gõ ký tự đầu tiên." ${w.busy ? 'disabled' : ''}>${esc(w.text)}</textarea>
    <div class="row" style="margin-top:8px"><button class="btn pri big" data-act="iksWgrade" ${w.busy ? 'disabled' : ''}>${w.busy ? '⏳ AI đang chấm…' : '📝 Nộp bài cho AI chấm'}</button><button class="btn" data-act="iksWclear">Làm lại bài mới</button></div>${w.err ? `<p class="ai-err" style="color:var(--bad)">${esc(w.err)}</p>` : ''}<p class="small muted">Mỗi lần chấm tốn khoảng 1.000–2.000đ. Điểm band là ước tính của AI theo 4 tiêu chí, nên coi là tham khảo, không phải điểm thi thật.</p></div>`;
    if (w.res) h += `<h2>Kết quả chấm</h2>` + resultHtml(w.res, WL);
    return h + hist('w', WL);
  }
  async function wGrade() {
    const w = K.w, min = w.kind === 'w1' ? 150 : 250; if (w.prompt.trim().length < 20) { w.err = 'Hãy nhập hoặc tạo đề bài trước.'; return rerender(); } if (wc(w.text) < 40) { w.err = 'Bài quá ngắn (cần ít nhất 40 từ để chấm).'; return rerender(); }
    w.busy = true; w.err = ''; rerender();
    try {
      const r = normRes(await ask('w_grade', `Loại bài: IELTS Writing ${w.kind === 'w1' ? (w.gt ? 'Task 1 (General Training – viết thư)' : 'Task 1 (Academic)') : 'Task 2'} (tối thiểu ${min} từ; bài có ${wc(w.text)} từ; thời gian làm: ${w.t0 ? Math.round((Date.now() - w.t0) / 60000) : '?'} phút).\n\nĐỀ BÀI:\n${w.prompt}${w.data ? '\n\nDỮ LIỆU CỦA BIỂU ĐỒ/BẢNG (thí sinh nhìn thấy hình; dùng để kiểm tra độ chính xác số liệu và việc chọn ý chính):\n' + w.data : ''}\n\nBÀI LÀM:\n${w.text}`), ['TR', 'CC', 'LR', 'GRA']);
      w.res = r; record('w', { title: (w.title || (w.kind === 'w1' ? 'Task 1' : 'Task 2')), overall: r.overall, bands: r.bands, words: wc(w.text), res: r });
    } catch (e) { w.err = e.message; } finally { w.busy = false; rerender(); }
  }

  /* ---------------- SPEAKING ---------------- */
  const SL = { FC: 'Fluency', LR: 'Lexical', GRA: 'Grammar', PR: 'Pronunciation' };
  const FALL = { s1: { title: 'Part 1 – Chủ đề quen thuộc', questions: ['Do you work or are you a student?', 'What do you like most about your job or studies?', 'Do you prefer to study or work in the morning or at night? Why?', 'How do you usually spend your weekends?', 'Is there any place in your hometown you would recommend to visitors?', 'Do you enjoy cooking? Why or why not?'] }, s2: { title: 'Part 2 + 3 – Describe a useful skill', cue: 'Describe a skill you learned that has been useful to you.\nYou should say:\n- what the skill is\n- when and how you learned it\n- why you learned it\n- and explain how it has been useful to you.', followups: ['Which skills are most important for young people today?', 'Do you think schools should teach practical skills?', 'How might the skills people need change in the future?'] } };
  const S_ = () => K.s;
  const sItems = s => s.kind === 's1' ? s.set.questions.map(q => ({ q, part: 'Part 1' })) : [{ q: s.set.cue, part: 'Part 2', cue: 1 }].concat(s.set.followups.map(q => ({ q, part: 'Part 3' })));
  let recog = null;
  const stopRec = () => { const s = K.s; s.rec = false; if (recog) { try { recog.onend = null; recog.stop(); } catch (e) { } recog = null; } };
  function startRec() {
    const s = K.s, SRC = window.SpeechRecognition || window.webkitSpeechRecognition; if (!SRC) { toast('Trình duyệt này không có nhận dạng giọng nói. Hãy dùng Chrome/Edge hoặc gõ câu trả lời.'); return; }
    stopRec(); const r = recog = new SRC(); r.lang = 'en-US'; r.continuous = true; r.interimResults = true; let base = (s.ans[s.i] || '') + ((s.ans[s.i] || '') ? ' ' : '');
    r.onresult = e => { let fin = '', tmp = ''; for (let i = e.resultIndex; i < e.results.length; i++) { const t = e.results[i][0].transcript; if (e.results[i].isFinal) fin += t + ' '; else tmp += t; } if (fin) base += fin; s.ans[s.i] = (base + tmp).trim(); const ta = document.getElementById('iksSa'); if (ta) ta.value = s.ans[s.i]; };
    r.onerror = e => { if (e.error !== 'no-speech' && e.error !== 'aborted') toast('Lỗi micro: ' + e.error + '. Kiểm tra quyền micro của trình duyệt.'); stopRec(); rerender(); };
    r.onend = () => { if (s.rec) { try { r.start(); } catch (e) { stopRec(); rerender(); } } };
    s.rec = true; try { r.start(); } catch (e) { s.rec = false; } rerender();
  }
  let prepT = null;
  function speakingView() {
    const s = K.s; let h = `<div class="panel"><div class="row">${lvBox()}<label>Phần thi <select data-ik="s.kind"><option value="s1" ${s.kind === 's1' ? 'selected' : ''}>Part 1 (6 câu hỏi ngắn)</option><option value="s2" ${s.kind === 's2' ? 'selected' : ''}>Part 2 + 3 (cue card + 3 câu thảo luận)</option></select></label><button class="btn pri" data-act="iksSgen" ${s.busy ? 'disabled' : ''}>🤖 AI ra bộ câu hỏi</button></div>${resBox()}${refs(s.refs)}
    <p class="small muted">Nói vào micro (Chrome/Edge). Bản ghi chữ có thể sai chút do nhận dạng giọng, bạn được sửa lại trước khi nộp. <b>AI chấm từ bản ghi chữ nên không chấm được Phát âm</b>, chỉ chấm Fluency, Lexical, Grammar.</p></div>`;
    if (!s.set) return h + `<div class="panel"><p class="muted" style="margin:0">Bấm “AI ra bộ câu hỏi” để bắt đầu. Mỗi lần AI soạn một bộ mới.</p></div>` + hist('s', SL);
    const it = sItems(s), cur = it[s.i];
    if (s.res) { h += `<h2>Kết quả chấm</h2>` + resultHtml(s.res, SL) + `<button class="btn" data-act="iksSreset">Làm bộ khác</button>`; return h + hist('s', SL); }
    const tot = it.length;
    h += `<div class="panel"><div class="row"><b>${esc(s.set.title || '')}</b><span class="sp"></span><span class="chip">Câu ${s.i + 1}/${tot} · ${cur.part}</span></div>${bar((s.i) / tot)}<p style="font-size:18px;white-space:pre-wrap;margin:12px 0"><b>${esc(cur.q)}</b></p>
    <div class="row"><button class="btn sm" data-act="iksSsay">🔊 Nghe câu hỏi</button>${cur.cue ? `<button class="btn sm" data-act="iksSprep">⏳ Chuẩn bị 1 phút${s.prep ? ' (' + s.prep + 's)' : ''}</button>` : ''}<button class="btn ${s.rec ? 'bad' : 'pri'}" data-act="iksSrec">${s.rec ? '⏹ Dừng ghi âm' : '🎤 Bắt đầu nói'}</button></div>
    <textarea id="iksSa" data-ik="s.ans" rows="${cur.cue ? 9 : 6}" style="width:100%;margin-top:10px" placeholder="Bản ghi chữ câu trả lời sẽ hiện ở đây (có thể gõ/sửa tay)">${esc(s.ans[s.i] || '')}</textarea><div class="small muted" id="iksSw">${wc(s.ans[s.i] || '')} từ${cur.cue ? ' · Part 2 nên nói khoảng 1,5–2 phút (≈ 150–220 từ)' : ' · Part 1 nên trả lời 2–3 câu (≈ 25–50 từ)'}</div>
    <div class="row" style="margin-top:10px">${s.i > 0 ? `<button class="btn" data-act="iksSprev">← Trước</button>` : ''}${s.i + 1 < tot ? `<button class="btn pri" data-act="iksSnext">Câu tiếp →</button>` : `<button class="btn pri big" data-act="iksSgrade" ${s.busy ? 'disabled' : ''}>${s.busy ? '⏳ AI đang chấm…' : '📝 Nộp bài cho AI chấm'}</button>`}</div>${s.err ? `<p style="color:var(--bad)">${esc(s.err)}</p>` : ''}</div>`;
    return h + hist('s', SL);
  }
  async function sGrade() {
    const s = K.s; stopRec(); const it = sItems(s), got = it.map((x, i) => ({ x, a: (s.ans[i] || '').trim() })).filter(z => z.a);
    const total = got.reduce((a, z) => a + wc(z.a), 0); if (total < 40) { s.err = 'Bạn mới nói/gõ ' + total + ' từ, cần ít nhất 40 từ để chấm.'; return rerender(); }
    s.busy = true; s.err = ''; rerender();
    try {
      const txt = got.map((z, i) => `[${z.x.part}] Q: ${z.x.q.replace(/\n/g, ' ')}\nA: ${z.a}`).join('\n\n');
      const r = normRes(await ask('s_grade', 'Transcript thí sinh (nhận dạng giọng nói, có thể sai chính tả nhẹ):\n\n' + txt), ['FC', 'LR', 'GRA']); r.bands.PR = null; s.res = r;
      record('s', { title: s.set.title, overall: r.overall, bands: r.bands, words: total, res: r });
    } catch (e) { s.err = e.message; } finally { s.busy = false; rerender(); }
  }

  /* ---------------- READING / LISTENING ---------------- */
  const secSel = (k, n, lab) => `<label class="small">${lab} <select data-ik="${k}.n">${[1, 2, 3, 4].slice(0, k === 'r' ? 3 : 4).map(i => `<option value="${i}" ${(K[k].n || 1) == i ? 'selected' : ''}>${lab} ${i}</option>`).join('')}</select></label>`;
  const readingView = () => { const r = K.r; return `<div class="panel"><h3 style="margin-top:0">📖 IELTS Academic Reading</h3><p class="small muted">Thi thật: 60 phút, 3 passage, 40 câu (Passage 1 dễ nhất, Passage 3 khó nhất). Dạng câu hỏi: Matching Headings, True/False/Not Given, Multiple Choice, Sentence/Summary Completion. Mỗi lần luyện = 1 passage 13 câu, bạn tự bấm giờ 20 phút.</p><p>AI soạn <b>một passage</b> (550–700 từ, đoạn có nhãn A, B, C…) kèm <b>13 câu</b> theo đúng dạng đề thật. Bài được <b>chấm tự động ngay trên máy</b> (không tốn thêm tiền); câu sai tự vào Sổ lỗi, nhóm “Reading”.</p><div class="row">${lvBox()}${secSel('r', 3, 'Passage')}<label>Chủ đề (tùy chọn) <input data-ik="r.topic" value="${esc(r.topic || '')}" placeholder="vd: urban farming, sleep, renewable energy"></label><button class="btn pri big" data-act="iksRgen" ${r.busy ? 'disabled' : ''}>${r.busy ? '⏳ AI đang soạn đề…' : '📖 Tạo bài Reading'}</button></div>${r.err ? `<p style="color:var(--bad)">${esc(r.err)}</p>` : ''}${resBox()}<p class="small muted">Điểm band quy đổi từ 10 câu sang thang 40 câu rồi tra bảng Academic Reading: chỉ là ước lượng thô. Đề do AI soạn nên có thể có câu chưa chuẩn; nếu thấy đáp án sai, hãy bỏ qua và báo em.</p></div>${hist('r', {})}`; };
  const listeningView = () => { const l = K.l; return `<div class="panel"><h3 style="margin-top:0">🎧 IELTS Listening</h3><p class="small muted">Thi thật: ~30 phút nghe + 10 phút chép đáp án, 4 section, 40 câu (Section 1 hội thoại đời sống → Section 4 bài giảng học thuật), chỉ nghe MỘT lần. Mỗi lần luyện = 1 section 10 câu.</p><p>AI soạn <b>một section</b> kèm <b>10 câu</b> đúng dạng đề thật (form completion, multiple choice, matching, note completion). Máy đọc to bằng giọng tiếng Anh của trình duyệt, kịch bản bị ẩn cho đến khi bạn nộp bài. Chấm tự động trên máy, câu sai vào Sổ lỗi nhóm “Listening”.</p><div class="row">${lvBox()}${secSel('l', 4, 'Section')}<label>Chủ đề (tùy chọn) <input data-ik="l.topic" value="${esc(l.topic || '')}" placeholder="vd: booking a hotel, a university lecture"></label><button class="btn pri big" data-act="iksLgen" ${l.busy ? 'disabled' : ''}>${l.busy ? '⏳ AI đang soạn đề…' : '🎧 Tạo bài Listening'}</button></div>${l.err ? `<p style="color:var(--bad)">${esc(l.err)}</p>` : ''}<p class="small muted">Giọng đọc phụ thuộc trình duyệt (Chrome/Edge trên máy tính nghe tự nhiên nhất). Khác thi thật: không có nhiều giọng/âm vùng miền. Band quy đổi chỉ là ước lượng thô.</p></div>${hist('l', {})}`; };
  /* ---------- KHO ĐỀ NHẬP CỨNG (ielts-data.js): AI chỉ chữa bài ---------- */
  const GO = () => !!(window.AIM && AIM.gradeOnly), DATA = () => window.IDATA || {};
  const KEYS = { il: 'listening', ir: 'reading', iw: 'writing', is: 'speaking' };
  function bank(v) {
    const arr = DATA()[KEYS[v]] || [], tab = { il: 'l', ir: 'r', iw: 'w', is: 's' }[v];
    const rows = arr.map((x, i) => { const n = tab === 'r' || tab === 'l' ? (x.items || []).length + ' câu' : tab === 'w' ? (x.kind === 'w1' ? 'Task 1' + (x.gt ? ' (thư)' : '') : 'Task 2') : (x.kind === 's1' ? 'Part 1' : 'Part 2 + 3'); return `<button class="btn" data-act="iksPick" data-v="${v}" data-i="${i}" style="display:flex;width:100%;text-align:left;gap:8px;margin:6px 0;align-items:center"><span style="flex:1"><b>${esc(x.title || ('Đề ' + (i + 1)))}</b><br><span class="small muted">${n}${x.section ? ' · Section ' + esc(x.section) : ''}${x.passage_no ? ' · Passage ' + esc(x.passage_no) : ''}</span></span>${x.type ? `<span class="chip t">${esc(x.type)}</span>` : ''}${x.band ? `<span class="chip">Band ${esc(x.band)}</span>` : ''}<span>▶</span></button>`; }).join('');
    return `<div class="panel"><h3 style="margin-top:0">📚 Kho đề (${arr.length})</h3>${arr.length ? `<p class="small muted" style="margin-top:0">Chọn một đề để làm. ${tab === 'w' || tab === 's' ? 'Làm xong bấm nút chấm, AI sẽ chữa bài.' : 'Bài được chấm tự động; câu sai vào Sổ lỗi.'}</p>${rows}` : '<p class="muted">Chưa có đề nào. Gửi đề cho Claude (dán chữ, ảnh hoặc file), Claude sẽ nhập cứng vào file <b>ielts-data.js</b>.</p>'}</div>`;
  }
  const guide = () => { const g = (window.IGUIDE || {})[K.w.kind === 'w1' ? 'w1' : 'w2']; if (!g) return ''; return `<details class="panel" style="padding:0"><summary style="cursor:pointer;padding:16px 20px;font-weight:700;font-size:16px">📘 ${esc(g.title)} (${g.sections.length} mục, bấm để xem / ẩn)</summary><div style="padding:0 20px 18px">${g.sections.map(s => `<details style="border-top:1px solid var(--border,#ddd);padding:8px 0"><summary style="cursor:pointer;font-weight:600;padding:4px 0">${esc(s.h)}</summary>${(s.p || []).map(t => `<p style="margin:6px 0">${esc(t)}</p>`).join('')}${s.l ? `<ul style="margin:6px 0 6px 20px">${s.l.map(t => `<li>${esc(t)}</li>`).join('')}</ul>` : ''}</details>`).join('')}</div></details>`; };
  const wImg = () => (K.w.img ? `<div class="panel" style="text-align:center"><div class="small muted" style="margin-bottom:6px">Biểu đồ / bảng của đề bài</div><img src="${esc(K.w.img)}" alt="Biểu đồ của đề bài" style="max-width:100%;height:auto;border-radius:8px"></div>` : (K.w.data ? `<div class="panel"><div class="small muted" style="margin-bottom:6px">📋 Mô tả dữ liệu của đề (chưa có ảnh gốc; AI cũng chấm dựa trên phần này)</div><p style="margin:0;white-space:pre-wrap">${esc(K.w.data)}</p></div>` : '')) + (K.w.sample ? `<details class="panel" style="padding:0"><summary style="cursor:pointer;padding:14px 20px;font-weight:700">✍️ Bài mẫu (nên tự viết trước rồi mới xem)</summary><div style="padding:0 20px 16px">${K.w.sample.note ? `<p class="small muted">${esc(K.w.sample.note)}</p>` : ''}<div style="white-space:pre-wrap;line-height:1.6">${esc(K.w.sample.text)}</div></div></details>` : '');
  function launch(k, j, fixed) {
    const items = (j.items || []).map(q => Object.assign({}, q, { exp: q.exp || 'Xem lại ' + (k === 'r' ? 'đoạn văn' : 'bài nghe') + ' để tìm căn cứ cho đáp án.' })).filter(fixQ); if (items.length < (fixed ? 1 : 8) || !(j.passage || j.script)) throw new Error('Đề chưa đủ câu hỏi hợp lệ.');
    const cat = k === 'r' ? 'Reading' : 'Listening', title = j.title || cat;
    items.forEach(q => q._meta = { src: 'iks' + k, ref: title, cat, skill: cat });
    IELTS.quiz({ title: (k === 'r' ? 'Reading: ' : 'Listening: ') + title, items, passage: k === 'r' ? j.passage : null, audio: k === 'l' ? j.script : null, script: k === 'l' ? j.script : null, onDone: pct => { const b = toBand(pct, k === 'r' ? RD : LS); record(k, { title, pct, overall: b }); S.iskill[k][0].note = 'ước lượng'; save(); } });
  }
  async function genSkill(k) {
    const o = K[k]; o.busy = true; o.err = ''; rerender();
    try {
      const j = await ask(k === 'r' ? 'r_gen' : 'l_gen', (k === 'r' ? 'Passage số ' : 'Section số ') + (o.n || 1) + '. ' + (o.topic ? 'Chủ đề: ' + o.topic : 'Chọn một chủ đề ngẫu nhiên phù hợp IELTS (khác nhau mỗi lần).'), { quality: 'best', research: RS() });
      o.busy = false; launch(k, j, false);
    } catch (e) { o.err = e.message; } finally { o.busy = false; rerender(); }
  }

  /* ---------------- VIEW + EVENTS ---------------- */
  const HEAD = { il: ['Listening', 'Nghe một section, làm 10 câu, chấm tự động; câu sai vào Sổ lỗi.'], ir: ['Reading', 'Đọc một passage học thuật, làm 13 câu đúng dạng đề thật; chấm tự động.'], iw: ['Writing', 'Task 1 và Task 2 có đếm giờ, đếm từ; AI chấm 4 tiêu chí và sửa lỗi.'], is: ['Speaking', 'Part 1, Part 2 (cue card + 1 phút chuẩn bị) và Part 3; AI chấm từ bản ghi lời nói.'] };
  const strip = h => h.replace(/<button[^>]*data-act="(?:iksWgen|iksSgen|iksSfall)"[\s\S]*?<\/button>/g, '').replace(/<label class="genp-chk">[\s\S]*?<\/label>/g, '').replace(/<label class="small">Trình độ <select data-ik="lv">[\s\S]*?<\/select><\/label>/g, '');
  const mk = (v, tab, fn) => { VIEWS[v] = () => { K.tab = tab; const sub = GO() && (v === 'iw' || v === 'is') ? 'Chọn đề trong kho (hoặc tự dán đề) rồi làm bài; AI chấm và chữa bài.' : HEAD[v][1]; const pre = `<h1>${HEAD[v][0]}</h1><p class="muted" style="margin-top:0">${sub} Cần nhập mã bí mật ở “Trợ lý AI → Cài đặt” (làm một lần).</p>`; if (!GO()) return pre + fn(); if (v === 'il' || v === 'ir') return pre + bank(v); return pre + (v === 'iw' ? guide() : '') + bank(v) + (v === 'iw' ? wImg() : '') + strip(fn()); }; };
  mk('il', 'l', listeningView); mk('ir', 'r', readingView); mk('iw', 'w', writingView); mk('is', 's', speakingView);
  VIEWS.skills = VIEWS.iw;
  const setPath = (path, v) => { const [a, b] = path.split('.'); if (K[a]) K[a][b] = v; };
  document.addEventListener('input', e => {
    const d = e.target.dataset || {}; if (!d.ik) return; const p = d.ik;
    if (p === 'w.text') { const w = K.w; if (!w.t0 && e.target.value.trim()) w.t0 = Date.now(); w.text = e.target.value; const n = wc(w.text), min = w.kind === 'w1' ? 150 : 250, el = document.getElementById('iksW'); if (el) { el.textContent = n + '/' + min + ' từ'; el.className = 'chip ' + (n >= min ? 't' : 'y'); } }
    else if (p === 's.ans') { K.s.ans[K.s.i] = e.target.value; const el = document.getElementById('iksSw'); if (el) el.firstChild.textContent = wc(e.target.value) + ' từ'; }
    else if (p === 'lv') { S.settings.iksLv = e.target.value; save(); }
    else setPath(p, e.target.value);
  });
  document.addEventListener('change', e => {
    const d = e.target.dataset || {}; if (!d.ik) return;
    if (d.ik === 'w.kind') { K.w.kind = e.target.value; K.w.img = ''; K.w.data = ''; K.w.sample = null; render(); } else if (d.ik === 's.kind') { stopRec(); Object.assign(K.s, { kind: e.target.value, set: null, i: 0, ans: [], res: null }); render(); }
    else if (d.ik === 'w.own') { const t = (S.writingTasks || []).find(x => x.id === e.target.value); if (t) { K.w.prompt = t.prompt; K.w.title = t.title; K.w.img = ''; K.w.data = ''; K.w.sample = null; render(); } }
  });
  Object.assign(ACT, {
    iksTab: el => { stopRec(); render(); },
    iksHv: el => { const k = el.dataset.k, i = +el.dataset.i; K.hv = K.hv && K.hv.k === k && K.hv.i === i ? null : { k, i }; render(); },
    iksWclear: () => { Object.assign(K.w, { text: '', t0: 0, res: null, err: '' }); render(); },
    iksWgen: async () => { const w = K.w; w.busy = true; w.err = ''; render(); try { const j = await ask('prompt', 'kind=' + (w.kind === 'w1' && w.gt ? 'w1g' : w.kind) + '. Soạn một đề mới, khác các lần trước. Chủ đề gợi ý ngẫu nhiên: ' + ['giáo dục', 'công nghệ', 'môi trường', 'sức khỏe', 'đô thị', 'công việc', 'văn hóa', 'du lịch', 'truyền thông', 'gia đình'][Math.floor(Math.random() * 10)], { research: RS() }); w.prompt = j.prompt || ''; w.title = j.title || ''; w.refs = j._refs; w.text = ''; w.t0 = 0; w.res = null; } catch (e) { w.err = e.message; } finally { w.busy = false; render(); } },
    iksWgrade: () => wGrade(),
    iksSgen: async () => { const s = K.s; s.busy = true; s.err = ''; render(); try { const j = await ask('prompt', 'kind=' + s.kind + '. Soạn bộ câu hỏi mới, chủ đề ngẫu nhiên khác các lần trước.', { research: RS() }); const ok = s.kind === 's1' ? Array.isArray(j.questions) && j.questions.length >= 3 : j.cue && Array.isArray(j.followups) && j.followups.length >= 2; if (!ok) throw new Error('AI trả về bộ câu hỏi chưa đúng, thử lại.'); Object.assign(s, { set: j, i: 0, ans: [], res: null, refs: j._refs }); } catch (e) { s.err = e.message; } finally { s.busy = false; render(); } },
    iksSfall: () => { stopRec(); Object.assign(K.s, { set: FALL[K.s.kind], i: 0, ans: [], res: null, err: '' }); render(); },
    iksSreset: () => { Object.assign(K.s, { set: null, i: 0, ans: [], res: null }); render(); },
    iksSsay: () => { const c = sItems(K.s)[K.s.i]; speak(c.q.replace(/\n/g, '. ')); },
    iksSrec: () => { if (K.s.rec) { stopRec(); render(); } else startRec(); },
    iksSprep: () => { clearInterval(prepT); const s = K.s; s.prep = 60; render(); prepT = setInterval(() => { s.prep--; if (s.prep <= 0) { clearInterval(prepT); s.prep = 0; toast('Hết 1 phút chuẩn bị, bắt đầu nói!'); } rerender(); }, 1000); },
    iksSnext: () => { stopRec(); clearInterval(prepT); K.s.prep = 0; K.s.i++; render(); window.scrollTo(0, 0); },
    iksSprev: () => { stopRec(); K.s.i--; render(); },
    iksSgrade: () => sGrade(),
    iksRgen: () => genSkill('r'), iksLgen: () => genSkill('l'),
    iksPick: el => {
      const v = el.dataset.v, x = (DATA()[KEYS[v]] || [])[+el.dataset.i]; if (!x) return;
      try {
        if (v === 'ir') launch('r', x, true); else if (v === 'il') launch('l', x, true);
        else if (v === 'iw') { Object.assign(K.w, { kind: x.kind === 'w1' ? 'w1' : 'w2', gt: !!x.gt, title: x.title || '', prompt: x.prompt || '', img: x.img || '', data: x.data || '', sample: x.sample || null, text: '', t0: 0, res: null, err: '' }); render(); window.scrollTo(0, 0); }
        else { stopRec(); const set = x.kind === 's1' ? { title: x.title, questions: x.questions || [] } : { title: x.title, cue: x.cue, followups: x.followups || [] }; Object.assign(K.s, { kind: x.kind === 's1' ? 's1' : 's2', set, i: 0, ans: [], res: null, err: '' }); render(); window.scrollTo(0, 0); }
      } catch (e) { toast(e.message); }
    }
  });
  window.IKSX = { resultHtml, WL, hist, wc, H };
})();
