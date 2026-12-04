'use strict';
/* gen.js – AI soạn nội dung theo cấp độ: Nghe chép (đề Listening), Shadowing, Đọc báo (AI tìm nguồn trên mạng).
   Kết quả được lưu đúng định dạng cũ (S.listenTests / S.speaking / S.articles) nên mọi tính năng làm bài, chấm điểm cũ dùng được ngay. */
(function () {
  if (!window.AI || !AI.api) return;
  const LV = ['A1–A2', 'B1–B2', 'C1–C2'];
  const TOPICS = ['du lịch', 'sức khỏe', 'công nghệ', 'môi trường', 'giáo dục', 'công việc', 'ẩm thực', 'thể thao', 'văn hóa', 'khoa học', 'giao thông đô thị', 'mua sắm', 'thời tiết', 'nhà ở', 'nghệ thuật', 'kinh tế', 'tình nguyện', 'thư viện', 'âm nhạc', 'động vật hoang dã', 'năng lượng', 'mạng xã hội', 'gia đình', 'sở thích', 'bảo tàng', 'ngôn ngữ', 'giấc ngủ', 'làm vườn'];
  const rnd = a => a[Math.floor(Math.random() * a.length)];
  const G = ui.gen = { lt: { band: 'B1–B2', sec: '', topic: '' }, sp: { band: 'B1–B2', kind: 'monologue', topic: '' }, nw: { band: 'B1–B2', topic: '' }, busy: '', err: '', ok: '' };
  const vnd = u => Math.max(1, Math.round(u * 25000)).toLocaleString('vi-VN') + 'đ';
  const parse = t => { const m = String(t).match(/\{[\s\S]*\}/); if (!m) throw new Error('AI không trả về dữ liệu hợp lệ, hãy bấm soạn lại.'); return AI.parse ? AI.parse(m[0]) : JSON.parse(m[0]); };
  const isS = x => typeof x === 'string' && x.trim().length > 0;
  const opts = (arr, cur) => arr.map(a => { const v = Array.isArray(a) ? a[0] : a, l = Array.isArray(a) ? a[1] : a; return `<option value="${esc(v)}" ${cur === v ? 'selected' : ''}>${esc(l)}</option>`; }).join('');
  const RS = () => S.settings.aiResearch !== false;
  const refLine = refs => refs && refs.length ? `<div class="small muted">Đã tham khảo: ${refs.map(r => `<a href="${esc(r.url)}" target="_blank" rel="noopener noreferrer">${esc(r.title || r.url)}</a>`).join(' · ')}</div>` : '';
  window.AIX = { RS, refLine };
  const aiCount = k => (S[k] || []).filter(x => x.ai).length;

  function panel(k, title, blurb, fields, btn) {
    const busy = G.busy === k;
    return `<div class="genp"><div class="genp-h"><span class="genp-ic">✨</span><div><b>${title}</b><div class="small muted">${blurb}</div></div></div>
    <div class="genp-f">${fields}</div>
    ${k === 'nw' ? '' : `<label class="genp-chk"><input type="checkbox" data-aires="1" ${RS() ? 'checked' : ''}> Tham khảo tài liệu IELTS trên mạng rồi biến tấu thành đề mới <span class="muted">(chậm hơn 10–20 giây, tốn thêm khoảng 500–1.500đ)</span></label>`}
    <div class="row" style="margin-top:10px"><button class="btn pri big" data-act="gen_${k}" ${G.busy ? 'disabled' : ''}>${busy ? '⏳ AI đang soạn… (có thể mất 10–40 giây)' : btn}</button>${k !== 'nw' && aiCount(k === 'lt' ? 'listenTests' : 'speaking') ? `<button class="btn sm" data-act="genClear" data-k="${k}">🗑 Xóa các bài AI đã soạn</button>` : ''}${k === 'nw' && aiCount('articles') ? `<button class="btn sm" data-act="genClear" data-k="nw">🗑 Xóa các bài AI đã soạn</button>` : ''}</div>
    ${G.err && G.busy === '' && G.errK === k ? `<p class="genp-err">${esc(G.err)}</p>` : ''}${G.ok && G.okK === k ? `<p class="genp-ok">${esc(G.ok)}</p>` : ''}</div>`;
  }
  const topicIn = (k, ph) => `<label class="genp-l">Chủ đề (để trống = AI chọn ngẫu nhiên)<input data-gen="${k}.topic" value="${esc(G[k].topic)}" placeholder="${ph}"></label>`;
  const bandSel = k => `<label class="genp-l">Cấp độ<select data-gen="${k}.band">${opts(LV, G[k].band)}</select></label>`;

  const ltPanel = () => panel('lt', 'AI soạn đề Nghe chép mới', 'Mỗi lần AI viết một kịch bản và bộ 8 câu hỏi ngẫu nhiên theo cấp độ bạn chọn. Làm như thi thật, máy chấm và quy ra band.',
    bandSel('lt') + `<label class="genp-l">Dạng bài<select data-gen="lt.sec">${opts([['', 'Ngẫu nhiên'], ['1', 'Section 1 · Hội thoại điền form'], ['2', 'Section 2 · Độc thoại đời thường'], ['3', 'Section 3 · Thảo luận học thuật'], ['4', 'Section 4 · Bài giảng']], G.lt.sec)}</select></label>` + topicIn('lt', 'vd: đặt phòng khách sạn'), '🎧 Soạn đề Nghe chép');
  const spPanel = () => panel('sp', 'AI soạn bài Shadowing mới', 'AI viết bài 10 câu, có đánh dấu từ cần nhấn âm và mẹo ngữ điệu. Bạn nghe, nhại lại, máy chấm độ chính xác từng câu.',
    bandSel('sp') + `<label class="genp-l">Dạng bài<select data-gen="sp.kind">${opts([['monologue', 'Độc thoại đời thường'], ['part2', 'Speaking Part 2 (có cue card)'], ['read', 'Đọc diễn cảm']], G.sp.kind)}</select></label>` + topicIn('sp', 'vd: chuyến đi biển'), '🗣️ Soạn bài Shadowing');
  const nwPanel = () => panel('nw', 'AI lên mạng tìm tin và soạn bài đọc', 'AI tìm tin mới từ các báo uy tín (BBC, Reuters, AP, The Guardian, NPR…), viết lại theo cấp độ của bạn, dịch từng câu và gắn link bài gốc. Bài là bản viết lại, không phải bản gốc của báo.',
    bandSel('nw') + topicIn('nw', 'vd: khoa học, kinh tế, thể thao'), '📰 Tìm tin và soạn bài đọc');

  /* ---- bọc các view cũ: chỉ thêm khung soạn ở màn danh sách ---- */
  const recent = k => {
    const key = k === 'lt' ? 'listenTests' : k === 'sp' ? 'speaking' : 'articles', act = k === 'lt' ? 'ltOpen' : k === 'sp' ? 'spOpen' : 'aOpen', list = (S[key] || []).filter(x => x.ai).slice().reverse().slice(0, 8);
    if (!list.length) return '<p class="muted small" style="margin:8px 0 0">Chưa có bài AI soạn. Bấm nút phía trên, mỗi lần AI sẽ soạn một bài mới hoàn toàn.</p>';
    return `<h2 style="margin:18px 0 8px">Bài AI đã soạn cho bạn</h2><div class="ltg">${list.map(x => `<button class="ltcard" data-act="${act}" data-id="${esc(x.id)}"><span class="secb">${k === 'lt' ? 'Section ' + x.sec : k === 'sp' ? ({ monologue: 'Độc thoại', part2: 'Part 2', read: 'Đọc diễn cảm' }[x.kind] || x.kind) : 'Tin'}</span> <span class="small muted">${esc(x.band || x.level || '')}</span><b>${esc(x.title)}</b><span class="small muted">${k === 'nw' ? esc(x.source || '') : k === 'lt' ? x.qs.length + ' câu' : x.lines.length + ' câu'}</span></button>`).join('')}</div>`;
  };
  const wrap = (name, inList, pnl, k, key) => {
    const orig = VIEWS[name];
    VIEWS[name] = () => {
      if (!inList()) return orig();
      const all = S[key]; let h; S[key] = (all || []).filter(x => !x.ai); try { h = orig(); } finally { S[key] = all; }
      const i = h.indexOf('</p>'), head = i > 0 && h.indexOf('<h1') >= 0 && h.indexOf('<h1') < i ? h.slice(0, i + 4) : '', rest = head ? h.slice(i + 4) : h;
      return head + pnl() + recent(k) + `<details class="fixedset"><summary>Đề có sẵn trong gói (cố định, không do AI soạn)</summary>${rest}</details>`;
    };
  };
  if (!(window.AIM && AIM.gradeOnly)) {
  wrap('lt', () => !(ui.lt.id && (S.listenTests || []).some(x => x.id === ui.lt.id)), ltPanel, 'lt', 'listenTests');
  wrap('shadow', () => !(ui.sp.id && (S.speaking || []).some(x => x.id === ui.sp.id)), spPanel, 'sp', 'speaking');
  wrap('news', () => !ui.nw.paste && !(ui.nw.id && S.articles.some(x => x.id === ui.nw.id)), nwPanel, 'nw', 'articles');
  }
  /* link nguồn trong bài đọc báo */
  const _n = VIEWS.news; VIEWS.news = () => {
    const h = _n(), a = ui.nw.id && S.articles.find(x => x.id === ui.nw.id); if (!a || !a.url) return h;
    return h.replace(/(<h1[^>]*>[\s\S]*?<\/h1>)/, `$1<p class="small"><a href="${esc(a.url)}" target="_blank" rel="noopener noreferrer">🔗 Đọc bài gốc: ${esc(a.source || a.url)}</a><br><span class="muted">Bài trên đây do AI viết lại theo cấp độ của bạn dựa trên nguồn này, hãy mở link để đối chiếu.</span></p>`);
  };

  /* ---- gọi AI ---- */
  async function run(k, mode, text, build, after) {
    G.busy = k; G.err = ''; G.ok = ''; render();
    try {
      const j = await AI.api({ task: 'ielts', mode, text, quality: 'best', research: k !== 'nw' && RS() }), item = build(parse(j.text)); item.refs = j.refs || [];
      G.busy = ''; G.ok = 'Đã soạn xong (chi phí khoảng ' + vnd(j.usd || 0) + ')' + (j.refs && j.refs.length ? '. Đã tham khảo ' + j.refs.map(r => { try { return new URL(r.url).hostname.replace(/^www\./, ''); } catch (e) { return r.url; } }).join(', ') : '') + '.'; G.okK = k; save(); after(item); window.scrollTo(0, 0);
    } catch (e) {
      let m = e.message || String(e); if (/web search/i.test(m)) m += ' → Vào platform.claude.com/settings/capabilities và bật Web search cho tổ chức, rồi thử lại.';
      G.busy = ''; G.err = m; G.errK = k; render();
    }
  }
  const trim = (k, n) => { const ai = (S[k] || []).filter(x => x.ai); if (ai.length > n) { const drop = new Set(ai.slice(0, ai.length - n).map(x => x.id)); S[k] = S[k].filter(x => !drop.has(x.id)); } };

  function buildLt(j, band) {
    const spk = Array.isArray(j.spk) ? j.spk.filter(isS) : []; if (!spk.length) spk.push('Speaker');
    const script = (j.script || []).filter(x => x && isS(x.t)).map(x => ({ s: Number.isInteger(x.s) && x.s >= 0 && x.s < spk.length ? x.s : 0, t: x.t.trim() })); if (script.length < 6) throw new Error('Kịch bản AI soạn quá ngắn, hãy soạn lại.');
    const qs = (j.qs || []).map(q => { if (!q || !isS(q.q)) return null; if (q.t === 'm' && Array.isArray(q.o) && q.o.length >= 2 && Number.isInteger(q.a) && q.a >= 0 && q.a < q.o.length) return { t: 'm', q: q.q, o: q.o.map(String), a: q.a }; if (q.t === 'f' && isS(String(q.a)) && /_{2,}/.test(q.q)) return { t: 'f', q: q.q.replace(/_{2,}/, '____'), a: String(q.a), alt: Array.isArray(q.alt) ? q.alt.map(String) : [] }; return null; }).filter(Boolean);
    if (qs.length < 5) throw new Error('AI soạn chưa đủ câu hỏi hợp lệ, hãy soạn lại.');
    const text = script.map(x => x.t).join(' ').toLowerCase(); const bad = qs.filter(q => q.t === 'f' && !text.includes(String(q.a).toLowerCase()) && !(q.alt || []).some(a => text.includes(String(a).toLowerCase())));
    bad.forEach(q => { qs.splice(qs.indexOf(q), 1); }); if (qs.length < 5) throw new Error('Nhiều đáp án không có trong kịch bản, hãy soạn lại.');
    return { id: 'ai-lt-' + Date.now(), ai: true, band, sec: ['1', '2', '3', '4'].includes(String(j.sec)) ? String(j.sec) : '1', title: isS(j.title) ? j.title : 'Đề do AI soạn', intro: isS(j.intro) ? j.intro : 'Nghe và điền đáp án.', spk, script, qs, minutes: +j.minutes || 10 };
  }
  function buildSp(j, band, kind) {
    const lines = (j.lines || []).filter(x => x && isS(x.en)).map(x => ({ en: x.en.trim(), vi: isS(x.vi) ? x.vi : '', tip: isS(x.tip) ? x.tip : '' })); if (lines.length < 6) throw new Error('Bài AI soạn quá ngắn, hãy soạn lại.');
    const kd = ['monologue', 'part2', 'read'].includes(j.kind) ? j.kind : kind, o = { id: 'ai-sp-' + Date.now(), ai: true, band, kind: kd === 'part2' && !isS(j.cue) ? 'monologue' : kd, title: isS(j.title) ? j.title : 'Bài do AI soạn', goal: isS(j.goal) ? j.goal : 'Nói rõ ràng, nhấn đúng từ nội dung.', lines };
    if (o.kind === 'part2') o.cue = j.cue; return o;
  }
  function buildNw(j, band) {
    const paragraphs = (j.paragraphs || []).map(p => (Array.isArray(p) ? p : []).filter(s => s && isS(s.en)).map(s => ({ en: s.en.trim(), vi: isS(s.vi) ? s.vi.trim() : '' }))).filter(p => p.length);
    if (paragraphs.length < 2) throw new Error('Bài AI soạn quá ngắn, hãy soạn lại.'); if (!/^https?:\/\//.test(String(j.url || ''))) throw new Error('AI không đưa được link nguồn bài gốc nên em không lưu bài này. Hãy bấm soạn lại.');
    return { id: 'ai-news-' + Date.now(), ai: true, title: isS(j.title) ? j.title : 'Tin do AI soạn', source: isS(j.source) ? j.source : j.url, url: j.url, level: band.replace('–', '-'), summary: j.summary || '', tags: Array.isArray(j.tags) ? j.tags : [], paragraphs };
  }
  Object.assign(ACT, {
    gen_lt: () => { const g = G.lt, sec = g.sec || rnd(['1', '2', '3', '4']), t = g.topic.trim() || rnd(TOPICS); run('lt', 'lt_gen', `Cấp độ: ${g.band}\nSection: ${sec}\nChủ đề: ${t}\nMã ngẫu nhiên để tránh trùng đề: ${Math.random().toString(36).slice(2, 8)}`, j => buildLt(j, g.band), o => { S.listenTests = S.listenTests || []; S.listenTests.push(o); trim('listenTests', 20); save(); ACT.ltOpen({ dataset: { id: o.id } }); }); },
    gen_sp: () => { const g = G.sp, t = g.topic.trim() || rnd(TOPICS); run('sp', 'sp_gen', `Cấp độ: ${g.band}\nkind: ${g.kind}\nChủ đề: ${t}\nMã ngẫu nhiên: ${Math.random().toString(36).slice(2, 8)}`, j => buildSp(j, g.band, g.kind), o => { S.speaking = S.speaking || []; S.speaking.push(o); trim('speaking', 20); save(); ACT.spOpen({ dataset: { id: o.id } }); }); },
    gen_nw: () => { const g = G.nw, t = g.topic.trim() || rnd(['thế giới', 'khoa học', 'sức khỏe', 'công nghệ', 'môi trường', 'kinh tế', 'văn hóa', 'thể thao']); run('nw', 'news_gen', `Cấp độ: ${g.band}\nChủ đề ưu tiên: ${t}\nHôm nay là ${new Date().toISOString().slice(0, 10)}; chọn tin trong vài ngày gần đây.`, j => buildNw(j, g.band), o => { S.articles.unshift(o); trim('articles', 15); save(); ui.nw.id = o.id; ui.nw.open = {}; render(); }); },
    genClear: el => { const k = el.dataset.k, key = k === 'lt' ? 'listenTests' : k === 'sp' ? 'speaking' : 'articles'; if (!confirm('Xóa tất cả bài do AI soạn? (Bài có sẵn trong gói không bị ảnh hưởng)')) return; S[key] = (S[key] || []).filter(x => !x.ai); save(); render(); }
  });
  document.addEventListener('change', e => { if (e.target.dataset && e.target.dataset.aires) { S.settings.aiResearch = e.target.checked; save(); render(); } });
  document.addEventListener('input', e => { const d = e.target.dataset && e.target.dataset.gen; if (!d) return; const [k, f] = d.split('.'); if (G[k]) G[k][f] = e.target.value; });
  document.addEventListener('change', e => { const d = e.target.dataset && e.target.dataset.gen; if (!d) return; const [k, f] = d.split('.'); if (G[k]) { G[k][f] = e.target.value; } });

  const st = document.createElement('style'); st.textContent = `
.genp{border:1px solid var(--line);border-radius:var(--r,16px);padding:16px;margin:14px 0;background:linear-gradient(135deg,color-mix(in srgb,var(--pri,#2f8df5) 10%,var(--card,#fff)),var(--card,#fff));box-shadow:var(--sh1,0 1px 2px rgba(0,0,0,.05))}
.genp-h{display:flex;gap:12px;align-items:flex-start}.genp-ic{font-size:22px;line-height:1;background:var(--pri,#2f8df5);color:#fff;border-radius:12px;padding:9px}
.genp-f{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:10px;margin-top:12px}.genp-l{display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:700;color:var(--mut,#64748b)}
.genp-l input,.genp-l select{font:inherit;font-weight:500;font-size:14px}
.genp-err{color:var(--bad,#dc2626);background:rgba(220,38,38,.08);border-radius:10px;padding:9px 12px;margin:10px 0 0;font-size:14px}.genp-chk{display:flex;gap:8px;align-items:flex-start;margin-top:12px;font-size:13.5px;cursor:pointer}.genp-chk input{margin-top:3px}.fixedset{margin-top:22px;border:1px dashed var(--line);border-radius:14px;padding:4px 16px 8px}.fixedset>summary{cursor:pointer;padding:12px 0;font-weight:600;color:var(--muted)}.genp-ok{color:var(--go,#16a34a);font-size:13px;margin:8px 0 0}`;
  document.head.appendChild(st);
})();
