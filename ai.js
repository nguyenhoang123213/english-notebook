'use strict';
/* AI.js – Trợ lý AI: chấm bài, ra đề, hỏi đáp. Gọi /api/ai (Vercel) nên API key không bao giờ nằm trên trình duyệt. */
(function () {
  const KEY = 'ai.v1', RATE = 25000;
  let D = { pass: '', month: '', usd: 0, n: 0, saved: [] }; try { const j = JSON.parse(localStorage.getItem(KEY) || 'null'); if (j) D = Object.assign(D, j); } catch (e) { }
  const mo = () => new Date().toISOString().slice(0, 7); if (D.month !== mo()) { D.month = mo(); D.usd = 0; D.n = 0; }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(D)); } catch (e) { } };
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const md = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/^\s*[-•]\s+(.*)$/gm, '<li>$1</li>').replace(/(<li>.*<\/li>\n?)+/g, m => '<ul>' + m.replace(/\n/g, '') + '</ul>').replace(/\n/g, '<br>');
  const A = window.AI = { cfg: null, tab: 'grade', busy: false, err: '', out: '', qz: null, f: { text: '', kind: 'general', quality: 'best', topic: '', n: '10', level: 'trung cấp', ask: '' } };
  A.init = cfg => { A.cfg = cfg; css(); };
  const vnd = u => Math.round(u * RATE).toLocaleString('vi-VN') + 'đ';
  async function call(body) {
    if (!ACC.has()) { A.err = 'Hãy nhập mã bí mật ở tab “Cài đặt” trước.'; A.tab = 'set'; A.cfg.rerender(); return null; }
    A.busy = true; A.err = ''; A.cfg.rerender();
    try {
      const r = await fetch('/api/ai', { method: 'POST', headers: Object.assign({ 'content-type': 'application/json' }, ACC.headers(D.pass)), body: JSON.stringify(Object.assign({ lang: A.cfg.lang }, body)) });
      let j = {}; try { j = await r.json(); } catch (e) { }
      if (!r.ok) throw new Error(j.error || ('Lỗi ' + r.status + (r.status === 404 ? ' – chưa có /api/ai (chưa deploy lên Vercel hoặc đang mở file cục bộ).' : '')));
      D.usd += j.usd || 0; D.n++; save(); return j;
    } catch (e) { A.err = e.message; return null; } finally { A.busy = false; }
  }
  A.api = async body => {
    if (!ACC.has()) throw new Error('Máy này chưa có mã. Vào Trang cá nhân để nhập mã đồng bộ.');
    const r = await fetch('/api/ai', { method: 'POST', headers: Object.assign({ 'content-type': 'application/json' }, ACC.headers(D.pass)), body: JSON.stringify(Object.assign({ lang: 'en' }, body)) });
    let j = {}; try { j = await r.json(); } catch (e) { }
    if (!r.ok) throw new Error(j.error || ('Lỗi ' + r.status + (r.status === 404 ? ' – chưa có /api/ai (chưa deploy lên Vercel hoặc đang mở file cục bộ).' : '')));
    D.usd += j.usd || 0; D.n++; save(); return j;
  };
  function parseQuiz(t) {
    const m = t.match(/\{[\s\S]*\}/); if (!m) throw new Error('AI không trả về JSON hợp lệ.'); const j = JSON.parse(m[0]); const items = (j.items || []).filter(q => q && q.q && q.exp && ((q.t === 'mcq' && Array.isArray(q.o) && q.o.length >= 2 && Number.isInteger(q.a) && q.a >= 0 && q.a < q.o.length) || (q.t === 'fill' && Array.isArray(q.a) && q.a.length)));
    if (!items.length) throw new Error('Đề AI sinh ra không đúng định dạng, hãy thử lại.'); return { title: j.title || 'Đề do AI soạn', items, ans: {}, chk: false };
  }
  const norm = s => String(s || '').toLowerCase().replace(/[’‘]/g, "'").replace(/\s+/g, ' ').trim().replace(/[.!?。！？,，]+$/, '');
  const okOf = (q, v) => q.t === 'mcq' ? +v === q.a : q.a.some(a => norm(a) === norm(v));
  A.view = () => {
    const z = A.cfg.lang === 'zh', f = A.f, tabs = [['grade', '📝 Chấm bài'], ['gen', '🎲 Ra đề'], ['ask', '💬 Hỏi đáp'], ['set', '⚙️ Cài đặt']];
    let h = `<h1>Trợ lý AI</h1><div class="ai-w ${z ? 'ai-zh' : ''}"><div class="ai-tabs">${tabs.map(t => `<button class="${A.tab === t[0] ? 'on' : ''}" data-ai="tab" data-t="${t[0]}">${t[1]}</button>`).join('')}</div>`;
    if (A.err) h += `<div class="ai-err">⚠ ${esc(A.err)}</div>`;
    const qual = `<label>Chất lượng: <select data-ain="quality"><option value="best" ${f.quality === 'best' ? 'selected' : ''}>Tốt nhất (Sonnet)</option><option value="fast" ${f.quality === 'fast' ? 'selected' : ''}>Nhanh, rẻ (Haiku)</option></select></label>`;
    const btn = (act, label) => `<button class="ai-btn pri" data-ai="${act}" ${A.busy ? 'disabled' : ''}>${A.busy ? '⏳ AI đang xử lý…' : label}</button>`;
    if (A.tab === 'grade') h += `<p class="ai-m">Dán bài viết (${z ? 'tiếng Trung' : 'tiếng Anh'}) hoặc câu bạn đã làm. AI chỉ ra lỗi, sửa, giải thích và gợi ý bằng tiếng Việt.</p><textarea class="ai-ta" data-ain="text" rows="9" placeholder="${z ? '我每天六点起床……' : 'Dán bài viết của bạn vào đây…'}">${esc(f.text)}</textarea><div class="ai-row"><label>Loại bài: <select data-ain="kind"><option value="general" ${f.kind === 'general' ? 'selected' : ''}>Chung (thang 10)</option>${z ? '' : `<option value="ielts" ${f.kind === 'ielts' ? 'selected' : ''}>IELTS Writing (band)</option>`}</select></label>${qual}</div>${btn('grade', '🤖 Chấm bài')}<span class="ai-m"> ${f.text.length}/5000 ký tự</span>${A.out ? `<div class="ai-out">${md(A.out)}</div>` : ''}`;
    else if (A.tab === 'ask') h += `<p class="ai-m">Hỏi bất cứ điều gì về ${z ? 'tiếng Trung' : 'tiếng Anh'}: phân biệt từ, giải thích ngữ pháp, vì sao câu này sai…</p><textarea class="ai-ta" data-ain="ask" rows="4" placeholder="Ví dụ: ${z ? 'Phân biệt 了 và 过 trong 我去过北京' : 'Phân biệt “since” và “for” khi dùng Present Perfect'}">${esc(f.ask)}</textarea>${btn('ask', '🤖 Hỏi AI')}${A.out ? `<div class="ai-out">${md(A.out)}</div>` : ''}`;
    else if (A.tab === 'gen') {
      h += `<p class="ai-m">Nhập chủ đề hoặc điểm ngữ pháp/từ vựng cần luyện. AI sẽ soạn đề trắc nghiệm + điền từ, có giải thích chi tiết từng câu.</p><input class="ai-in" data-ain="topic" value="${esc(f.topic)}" placeholder="${z ? 'Ví dụ: 把字句, từ vựng chủ đề mua sắm HSK 2' : 'Ví dụ: Present Perfect vs Past Simple, từ vựng chủ đề du lịch'}"><div class="ai-row"><label>Số câu: <select data-ain="n">${['5', '10', '15'].map(v => `<option ${f.n === v ? 'selected' : ''}>${v}</option>`).join('')}</select></label><label>Trình độ: <select data-ain="level">${(z ? ['HSK 1', 'HSK 2', 'HSK 3', 'HSK 4'] : ['sơ cấp (A2)', 'trung cấp (B1)', 'khá (B2)', 'nâng cao (C1)']).map(v => `<option ${f.level === v ? 'selected' : ''}>${v}</option>`).join('')}</select></label>${qual}</div>${btn('gen', '🎲 Soạn đề')}`;
      const Q = A.qz; if (Q) h += `<div class="ai-out"><b>${esc(Q.title)}</b>${Q.items.map((q, i) => { const v = Q.ans[i], ok = Q.chk && okOf(q, v); return `<div class="ai-q ${Q.chk ? (ok ? 'ok' : 'bad') : ''}"><div><b>${i + 1}.</b> ${esc(q.q)}</div>${q.t === 'mcq' ? q.o.map((o, oi) => `<label class="ai-o ${Q.chk ? (oi === q.a ? 'right' : (+v === oi ? 'wrong' : '')) : ''}"><input type="radio" name="aq${i}" data-aq="${i}" value="${oi}" ${v !== undefined && +v === oi ? 'checked' : ''} ${Q.chk ? 'disabled' : ''}> ${esc(o)}</label>`).join('') : `<input class="ai-in" data-aq="${i}" value="${esc(v || '')}" ${Q.chk ? 'disabled' : ''} placeholder="Gõ đáp án" autocomplete="off" autocapitalize="off" spellcheck="false">`}${Q.chk ? `<div class="ai-exp"><b>${ok ? '✔ Đúng.' : (v === undefined || v === '' ? '○ Bạn chưa trả lời.' : '✘ Chưa đúng.')}</b> Đáp án: <b>${esc(q.t === 'mcq' ? q.o[q.a] : q.a[0])}</b><br>${esc(q.exp)}</div>` : ''}</div>`; }).join('')}<div class="ai-row">${Q.chk ? `<b>Kết quả: ${Q.items.filter((q, i) => okOf(q, Q.ans[i])).length}/${Q.items.length}</b><button class="ai-btn" data-ai="redo">↻ Làm lại</button>` : '<button class="ai-btn pri" data-ai="chk">Kiểm tra đáp án</button>'}<button class="ai-btn" data-ai="gen" ${A.busy ? 'disabled' : ''}>🎲 Đề mới</button></div><p class="ai-m">Đề do AI soạn có thể sai sót; nếu thấy đáp án lạ, hãy hỏi lại ở tab “Hỏi đáp”.</p></div>`;
    } else h += (ACC.name() ? `<p class="ai-ok">✔ Đã đăng nhập tài khoản, không cần nhập mã bí mật.</p>` : ``) + `<p class="ai-m">Trợ lý AI gọi qua máy chủ Vercel của bạn (<code>/api/ai</code>) nên API key không lộ trên web. Nhập <b>mã bí mật</b> bạn đặt ở biến môi trường <code>APP_PASSCODE</code>:</p><div class="ai-row"><input class="ai-in" type="password" data-ain="pass" value="${esc(D.pass)}" placeholder="Mã bí mật" style="max-width:260px"><button class="ai-btn pri" data-ai="savepass">Lưu</button><button class="ai-btn" data-ai="test">Thử kết nối</button></div><div class="ai-out"><b>Chi phí tháng ${esc(D.month)}</b><br>${D.n} lượt gọi · ≈ $${D.usd.toFixed(4)} ≈ <b>${vnd(D.usd)}</b> (tỉ giá ước tính ${RATE.toLocaleString('vi-VN')}đ/USD)<br><span class="ai-m">Số liệu tính ngay trên máy này theo lượng token API báo về; số chính thức xem tại trang Billing của Anthropic Console.</span></div>`;
    return h + '</div>';
  };
  document.addEventListener('click', async e => {
    const el = e.target.closest('[data-ai]'); if (!el || !A.cfg) return; const a = el.dataset.ai, f = A.f;
    if (a === 'tab') { A.tab = el.dataset.t; A.err = ''; A.out = ''; A.cfg.rerender(); }
    else if (a === 'savepass') { D.pass = (document.querySelector('[data-ain=pass]') || {}).value || ''; if (D.pass.trim()) ACC.setPass(D.pass.trim()); save(); A.err = ''; A.cfg.rerender(); }
    else if (a === 'test') { const j = await call({ task: 'explain', text: 'Reply with the single word OK.', quality: 'fast' }); A.err = j ? '' : A.err; if (j) alert('Kết nối thành công ✔'); A.cfg.rerender(); }
    else if (a === 'grade') { if (f.text.trim().length < 10) { A.err = 'Bài quá ngắn.'; return A.cfg.rerender(); } A.out = ''; const j = await call({ task: 'grade', text: f.text, kind: f.kind, quality: f.quality }); if (j) A.out = j.text; A.cfg.rerender(); }
    else if (a === 'ask') { if (!f.ask.trim()) return; A.out = ''; const j = await call({ task: 'explain', text: f.ask, quality: 'fast' }); if (j) A.out = j.text; A.cfg.rerender(); }
    else if (a === 'gen') { if (!f.topic.trim()) { A.err = 'Hãy nhập chủ đề.'; return A.cfg.rerender(); } A.qz = null; const j = await call({ task: 'gen', text: f.topic, n: +f.n, level: f.level, quality: f.quality }); if (j) { try { A.qz = parseQuiz(j.text); } catch (er) { A.err = er.message; } } A.cfg.rerender(); }
    else if (a === 'chk') { A.qz.chk = true; try { if (A.cfg.onResult) A.qz.items.forEach((q, i) => A.cfg.onResult(q, A.qz.ans[i], okOf(q, A.qz.ans[i]), A.qz.title)); } catch (e) { } A.cfg.rerender(); } else if (a === 'redo') { A.qz.chk = false; A.qz.ans = {}; A.cfg.rerender(); }
  });
  const upd = e => { const t = e.target, k = t.dataset && t.dataset.ain; if (k && k !== 'pass') A.f[k] = t.value; if (t.dataset && t.dataset.aq != null && A.qz && !A.qz.chk) A.qz.ans[t.dataset.aq] = t.value; };
  document.addEventListener('input', upd); document.addEventListener('change', e => { upd(e); const k = e.target.dataset && e.target.dataset.ain; if (k === 'quality' || k === 'kind') A.cfg.rerender(); });
  function css() {
    if (document.getElementById('aicss')) return; const s = document.createElement('style'); s.id = 'aicss';
    s.textContent = `.ai-w{--ab:#fff;--as:#f4f9ff;--at:#14284b;--am:#5d7392;--al:#dbe9f8;--ap:#2f8df5;--ag:#10b981;--ags:#e7f8f1;--ar:#ef4444;--ars:#fdecec;color:var(--at)}.ai-w.ai-zh{--as:#fff1ee;--at:#4a1a1d;--am:#8a5c5f;--al:#f4d6d2;--ap:#e5484d;--ag:#16a34a;--ags:#e7f7ec;--ar:#dc2626;--ars:#fdeceb}
:root[data-theme=dark] .ai-w{--ab:#122137;--as:#172a45;--at:#e6f0fb;--am:#92a9c6;--al:#22395a;--ap:#5eb0ff;--ags:#13322a;--ars:#3b1b22}:root[data-theme=dark] .ai-w.ai-zh{--ab:#2a1519;--as:#34191e;--at:#ffe9e6;--am:#d0a4a1;--al:#4a2a2e;--ap:#ff7a7f;--ags:#12301d;--ars:#3d1518}
.ai-tabs{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:12px}.ai-tabs button{font:inherit;font-weight:600;border:1px solid var(--al);background:var(--as);color:var(--at);border-radius:99px;padding:6px 14px;cursor:pointer}.ai-tabs button.on{background:var(--ap);border-color:var(--ap);color:#fff}
.ai-ta,.ai-in{width:100%;font:inherit;padding:10px 12px;border:2px solid var(--al);border-radius:12px;background:var(--as);color:var(--at);margin:6px 0}.ai-ta:focus,.ai-in:focus{outline:0;border-color:var(--ap)}.ai-w select{font:inherit;padding:5px 8px;border-radius:8px;border:1px solid var(--al);background:var(--as);color:var(--at)}
.ai-row{display:flex;flex-wrap:wrap;gap:12px;align-items:center;margin:8px 0}.ai-m{color:var(--am);font-size:13.5px}.ai-btn{font:inherit;font-weight:600;border:1px solid var(--al);background:var(--ab);color:var(--at);border-radius:12px;padding:9px 16px;cursor:pointer}.ai-btn.pri{background:var(--ap);border-color:var(--ap);color:#fff}.ai-btn:disabled{opacity:.6;cursor:wait}
.ai-out{background:var(--ab);border:1px solid var(--al);border-radius:14px;padding:14px;margin-top:14px;line-height:1.65}.ai-err{background:var(--ars);border:1px solid var(--ar);border-radius:10px;padding:9px 12px;margin-bottom:10px}
.ai-q{border:1px solid var(--al);border-radius:12px;padding:10px 12px;margin:10px 0;background:var(--as)}.ai-q.ok{border-color:var(--ag);background:var(--ags)}.ai-q.bad{border-color:var(--ar);background:var(--ars)}.ai-o{display:block;padding:6px 8px;margin:4px 0;border-radius:8px;border:1px solid var(--al);background:var(--ab);cursor:pointer}.ai-o.right{border-color:var(--ag);background:var(--ags)}.ai-o.wrong{border-color:var(--ar);background:var(--ars)}.ai-exp{margin-top:8px;font-size:14.5px}`;
    document.head.appendChild(s);
  }
})();
