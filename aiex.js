'use strict';
/* aiex.js – AI ra bài tập RIÊNG cho từng thẻ từ vựng và từng chủ điểm ngữ pháp.
   Nguyên tắc: nội dung từ vựng / ngữ pháp là dữ liệu của bạn (nguồn sự thật). AI chỉ viết câu hỏi dựa trên dữ liệu đó,
   không bịa nghĩa, IPA hay quy tắc, và nhắm vào các lỗi bạn từng sai (Sổ lỗi + kết quả bài tập). */
(function () {
  if (!window.AI || !AI.api || !window.IELTS || !IELTS.quiz) return;
  let busy = false;
  const parse = t => { const m = String(t).match(/\{[\s\S]*\}/); if (!m) throw new Error('AI không trả về dữ liệu hợp lệ, hãy thử lại.'); return AI.parse ? AI.parse(m[0]) : JSON.parse(m[0]); };
  const isS = x => typeof x === 'string' && x.trim();
  const vnd = u => Math.max(1, Math.round(u * 25000)).toLocaleString('vi-VN') + 'đ';
  const cut = (s, n) => String(s || '').replace(/\s+/g, ' ').slice(0, n);

  function loading(on, msg) {
    let el = document.getElementById('aiexb');
    if (!on) { if (el) el.remove(); return; }
    if (!el) { el = document.createElement('div'); el.id = 'aiexb'; el.style.cssText = 'position:fixed;left:50%;top:18px;transform:translateX(-50%);z-index:20000;background:var(--ink,#101826);color:#fff;padding:11px 20px;border-radius:12px;font-weight:600;box-shadow:0 12px 32px rgba(0,0,0,.3)'; document.body.appendChild(el); }
    el.textContent = msg;
  }

  function clean(items, meta, kinds) {
    return (items || []).map(q => {
      if (!q || !isS(q.q) || !isS(q.exp)) return null;
      const base = { kind: isS(q.kind) ? q.kind : (kinds || 'Bài tập'), q: q.q.trim(), exp: q.exp.trim(), diff: isS(q.diff) ? q.diff : '', obj: isS(q.obj) ? q.obj : '', _meta: Object.assign({}, meta, meta.deck && isS(q.w) ? { ref: meta.deck + '|' + q.w.trim() } : {}) };
      if (q.t === 'mcq' && Array.isArray(q.o) && q.o.length >= 2 && Number.isInteger(q.a) && q.a >= 0 && q.a < q.o.length && new Set(q.o.map(x => String(x).trim().toLowerCase())).size === q.o.length) return Object.assign(base, { t: 'mcq', o: q.o.map(String), a: q.a });
      if (q.t === 'fill' && Array.isArray(q.a) && q.a.length && /_{2,}|\.\.\.|…/.test(q.q) || (q.t === 'fill' && Array.isArray(q.a) && q.a.length && q.kind === 'Biến đổi câu')) return Object.assign(base, { t: 'fill', a: q.a.map(String) });
      return null;
    }).filter(Boolean);
  }

  async function go(title, mode, payload, meta, n) {
    if (busy) return; busy = true; loading(true, '🤖 AI đang soạn bài tập riêng cho bạn… (khoảng 10–25 giây)');
    try {
      const j = await AI.api({ task: 'ielts', mode, text: payload, quality: 'best' });
      const items = clean(parse(j.text).items, meta);
      if (items.length < Math.min(4, n)) throw new Error('AI soạn chưa đủ câu hỏi hợp lệ, hãy bấm thử lại.');
      loading(false); busy = false; if (typeof toast === 'function') toast('Đã soạn ' + items.length + ' câu (chi phí khoảng ' + vnd(j.usd || 0) + ').');
      IELTS.quiz({ title, items, onDone: pct => { try { bump('skill'); } catch (e) { } } });
    } catch (e) { loading(false); busy = false; if (typeof toast === 'function') toast(e.message); }
  }

  /* ---------- TỪ VỰNG ---------- */
  function vocabWeak(it) {
    const out = [], st = (() => { try { return (JSON.parse(localStorage.getItem('vx.v1') || '{}').w || {})[it.id]; } catch (e) { return null; } })();
    if (st && st.n) out.push(`Đã làm ${st.n} câu bài tập từ này, đúng ${st.ok} câu (${Math.round(100 * st.ok / st.n)}%).`);
    Object.values(S.enb || {}).filter(e => (e.src === 'vx' || e.src === 'aiw') && e.ref === it.id && !e.mastered).slice(0, 5).forEach(e => out.push(`Từng sai (${e.n} lần) câu: "${cut(e.q, 140)}" — chọn/gõ: "${cut(e.user, 50)}", đáp án đúng: "${cut(e.aTxt, 50)}".`));
    const tp = S.topics.find(t => t.id === String(it.id).split('|')[0]), w = tp && tp.words.find(x => x.w === it.t), s = w && w.srs && w.srs.r;
    if (s && s.lapses) out.push(`Thẻ ghi nhớ của từ này đã bị quên ${s.lapses} lần.`);
    return out.length ? out.join('\n') : 'Chưa có dữ liệu lỗi (người học mới học từ này).';
  }
  function word(id) {
    const it = (VX.items() || []).find(x => x.id === id); if (!it) return typeof toast === 'function' && toast('Không tìm thấy từ này.');
    const topic = (S.topics.find(t => t.id === String(id).split('|')[0]) || {}).name || '';
    const data = [`Từ: ${it.t}`, it.r ? `IPA (đã cho): /${it.r}/` : '', it.pos ? `Loại từ (đã cho): ${it.pos}` : '', `Nghĩa tiếng Việt (đã cho): ${it.m}`, it.note ? `Ghi chú / cách dùng (đã cho): ${cut(it.note, 400)}` : 'Ghi chú collocation: KHÔNG có', it.ex ? `Ví dụ (đã cho): ${it.ex}${it.exM ? ' — ' + it.exM : ''}` : '', topic ? `Chủ đề: ${topic}` : ''].filter(Boolean).join('\n');
    const n = 7;
    go('AI ra bài: ' + it.t, 'vocab_ex', `Số câu: ${n}\n\nDỮ LIỆU TỪ VỰNG (nguồn sự thật):\n${data}\n\nLỖI / ĐIỂM YẾU CỦA NGƯỜI HỌC:\n${vocabWeak(it)}\n\nMã ngẫu nhiên để câu hỏi khác lần trước: ${Math.random().toString(36).slice(2, 8)}`, { src: 'aiw', ref: it.id, cat: 'Từ vựng', skill: 'Từ vựng' }, n);
  }

  /* ---------- NGỮ PHÁP ---------- */
  function gramWeak(g) {
    const out = [], R = (S.gmRes || {})[g.id] || {}, ks = Object.keys(R);
    if (ks.length) out.push(`Đã làm ${ks.length}/${g.sets.length} bộ bài tập, điểm trung bình ${Math.round(ks.reduce((a, k) => a + R[k], 0) / ks.length)}%.`);
    Object.values(S.enb || {}).filter(e => (e.src === 'gm' || e.src === 'aig') && e.ref === g.id && !e.mastered).sort((a, b) => b.n - a.n).slice(0, 8).forEach(e => out.push(`Sai ${e.n} lần: "${cut(e.q, 160)}" — chọn/gõ: "${cut(e.user, 60)}", đáp án đúng: "${cut(e.aTxt, 60)}". Giải thích: ${cut(e.exp, 160)}`));
    return out.length ? out.join('\n') : 'Chưa có dữ liệu lỗi.';
  }
  function gram(id, n) {
    const g = (S.grammar || []).find(x => x.id === id); if (!g) return;
    const theory = cut(JSON.stringify(g.theory), 4200), sum = cut(JSON.stringify(g.summary || ''), 800);
    go('AI ra bài: ' + g.title, 'gram_ex', `Số câu: ${n}\nChủ điểm: ${g.title} (${g.vi || ''}), band ${g.band || ''}\nGiới thiệu: ${cut(g.intro, 300)}\n\nLÝ THUYẾT CỦA NGƯỜI HỌC (nguồn sự thật, JSON rút gọn):\n${theory}\n\nBẢNG TÓM TẮT: ${sum}\n\nLỖI CỦA NGƯỜI HỌC:\n${gramWeak(g)}\n\nMã ngẫu nhiên: ${Math.random().toString(36).slice(2, 8)}`, { src: 'aig', ref: g.id, cat: g.title, skill: 'Ngữ pháp' }, n);
  }

  window.AIEX = { go, vocabWeak, clean, loading };
  document.addEventListener('click', e => {
    const el = e.target.closest('[data-aiex]'); if (!el) return; e.preventDefault(); e.stopPropagation();
    const k = el.dataset.aiex;
    if (k === 'word') { if (el.dataset.close && window.VX) VX.close(); word(el.dataset.id); }
    else if (k === 'gram') { const sel = document.getElementById('aiexN'); gram(el.dataset.id, sel ? +sel.value : 8); }
  }, true);

  /* khung ở trang chủ điểm ngữ pháp */
  const _gm = VIEWS.gm;
  VIEWS.gm = () => {
    const h = _gm(); if (window.AIM && AIM.gradeOnly) return h; const g = ui.gm && ui.gm.id && (S.grammar || []).find(x => x.id === ui.gm.id); if (!g) return h;
    const nErr = Object.values(S.enb || {}).filter(e => (e.src === 'gm' || e.src === 'aig') && e.ref === g.id && !e.mastered).length;
    const box = `<div class="genp" style="margin:10px 0 14px"><div class="genp-h"><span class="genp-ic">🤖</span><div><b>AI ra bài tập riêng cho chủ điểm này</b><div class="small muted">AI viết câu mới dựa trên lý thuyết của bạn ở bài này (không tự thêm quy tắc), nhắm vào các lỗi bạn từng sai${nErr ? ' (hiện có ' + nErr + ' lỗi chưa thuộc)' : ''}. Mỗi câu có đáp án, giải thích tiếng Việt, độ khó và mục tiêu học.</div></div></div><div class="row" style="margin-top:10px"><label class="small">Số câu <select id="aiexN"><option>6</option><option selected>8</option><option>12</option></select></label><button class="btn pri" data-aiex="gram" data-id="${esc(g.id)}">🤖 Soạn bài tập</button></div></div>`;
    const i = h.indexOf('</p>', h.indexOf('<h1')); return i > 0 ? h.slice(0, i + 4) + box + h.slice(i + 4) : box + h;
  };
})();
