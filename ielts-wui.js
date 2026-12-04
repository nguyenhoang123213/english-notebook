'use strict';
/* ielts-wui.js – Giao diện Writing kiểu "khóa học": danh sách đề bên trái, vùng làm bài ở giữa, menu bên phải
   (Bài mẫu có tô màu, Điền từ, Chép câu, Sắp xếp câu, Lý thuyết). Tự sinh bài luyện từ bài mẫu nên kho đề càng nhiều thì bài luyện càng nhiều.
   Nạp SAU ielts-skills.js. Chỉ thay VIEWS.iw khi AIM.gradeOnly. */
(function () {
  if (typeof VIEWS === 'undefined' || !window.IKS || !window.IKSX) return;
  const K = window.IKS, X = window.IKSX, orig = VIEWS.iw;
  const W = window.WUI = { tab: 'do', pane: 'main', type: '', key: null, roles: true, links: true, cz: null, cp: { i: 0, text: '', res: null, hide: false }, od: null, side: false };
  const GO = () => !!(window.AIM && AIM.gradeOnly), DB = () => (window.IDATA || {}).writing || [];
  const typeOf = x => { const t = String(x.type || '').toLowerCase(); if (x.kind === 'w1') { if (/mixed/.test(t)) return 'Mixed charts'; if (/process/.test(t)) return 'Process'; if (/line/.test(t)) return 'Line graph'; if (/bar/.test(t)) return 'Bar chart'; if (/pie/.test(t)) return 'Pie chart'; if (/table/.test(t)) return 'Table'; if (/map/.test(t)) return 'Map'; return 'Bài mẫu bài giảng'; } return String(x.type || '').replace(/\s*\(.*\)\s*$/, '') || 'Task 2'; };
  const done = () => { const s = new Set(); X.H().w.forEach(h => s.add(h.title)); return s; };

  /* ---------- từ điển tô màu / điền từ ---------- */
  const LINK = ['In conclusion', 'To sum up', 'In summary', 'As a result', 'In contrast', 'By contrast', 'In addition', 'For example', 'For instance', 'In terms of', 'Looking at', 'Turning to', 'After that', 'On the other hand', 'On the one hand', 'Overall', 'Firstly', 'Secondly', 'Thirdly', 'Furthermore', 'Moreover', 'However', 'Meanwhile', 'Similarly', 'Therefore', 'Thus', 'Hence', 'Consequently', 'Finally', 'Whereas', 'While', 'Although', 'Despite', 'Next', 'Then', 'Indeed', 'Nevertheless', 'Admittedly', 'Specifically'];
  const TREND = ['compared with', 'compared to', 'followed by', 'accounted for', 'respectively', 'outnumbered', 'overtook', 'rose', 'risen', 'increased', 'climbed', 'grew', 'surged', 'fell', 'fallen', 'declined', 'dropped', 'plunged', 'peaked', 'fluctuated', 'remained', 'recovered', 'doubled', 'tripled', 'reached', 'edging', 'slightly', 'sharply', 'steadily', 'significantly', 'dramatically', 'gradually', 'highest', 'lowest', 'largest', 'smallest', 'dominant', 'balanced', 'widened', 'converted', 'replaced', 'extended', 'built', 'melted', 'crushed', 'sorted', 'cooled', 'shaped', 'collected', 'inspected'];
  const SET = { l: new Set(LINK.map(s => s.toLowerCase())), t: new Set(TREND.map(s => s.toLowerCase())) };
  const esc2 = s => String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const RE = () => new RegExp('\\b(' + LINK.concat(TREND).sort((a, b) => b.length - a.length).map(esc2).join('|') + ')\\b', 'gi');
  const paras = t => String(t || '').split(/\n\s*\n/).map(s => s.trim()).filter(Boolean);
  const sents = p => p.split(/(?<=[.!?])\s+(?=[A-Z“"(])/).filter(Boolean);
  const hl = (txt, on) => { if (!on) return esc(txt); let out = '', last = 0, m; const re = RE(); while ((m = re.exec(txt))) { out += esc(txt.slice(last, m.index)); const k = SET.l.has(m[0].toLowerCase()) ? 'l' : 't'; out += `<mark class="wu-${k}">${esc(m[0])}</mark>`; last = m.index + m[0].length; } return out + esc(txt.slice(last)); };
  const roles = (ps, kind) => ps.map((p, i) => { if (kind === 'w1') return i === 0 ? 'Opening statement' : (i === 1 && /^(Overall|It is clear|It can be seen|As can be seen)/i.test(p) ? 'Overview' : 'Body ' + (i - (/^(Overall|It is clear|It can be seen)/i.test(ps[1] || '') ? 1 : 0))); return i === 0 ? 'Introduction' : (i === ps.length - 1 && /^(In conclusion|To sum up|In summary|Overall|Therefore|In short)/i.test(p) ? 'Conclusion' : 'Body ' + i); });

  /* ---------- CSS ---------- */
  const st = document.createElement('style'); st.textContent = `
  .wu{display:grid;grid-template-columns:270px minmax(0,1fr) 190px;gap:16px;align-items:start}
  .wu-side,.wu-menu{position:sticky;top:12px}
  .wu-side{max-height:calc(100vh - 24px);overflow:auto;padding:14px}
  .wu-g{font-weight:700;font-size:13px;margin:12px 0 4px;color:var(--muted)}
  .wu-it{display:flex;gap:8px;align-items:flex-start;width:100%;text-align:left;border:0;background:none;padding:7px 8px;border-radius:10px;cursor:pointer;color:var(--text);font:inherit;font-size:13.5px;line-height:1.35}
  .wu-it:hover{background:var(--pri-soft)} .wu-it.on{background:var(--pri-soft);font-weight:700;box-shadow:inset 3px 0 0 var(--pri)}
  .wu-ck{flex:0 0 18px;height:18px;border-radius:50%;border:2px solid var(--line);margin-top:1px;font-size:11px;display:grid;place-items:center;color:#fff}
  .wu-ck.d{background:var(--go);border-color:var(--go)}
  .wu-menu{padding:8px} .wu-menu button{display:block;width:100%;text-align:left;border:0;background:none;padding:10px 12px;border-radius:10px;cursor:pointer;font:inherit;font-size:14px;color:var(--text)}
  .wu-menu button:hover{background:var(--pri-soft)} .wu-menu button.on{background:var(--pri-soft);color:var(--pri);font-weight:700}
  .wu-tabs{display:flex;gap:6px;justify-content:center;margin-bottom:14px}
  .wu-tabs button{border:1px solid var(--line);background:var(--surface);padding:8px 18px;border-radius:999px;cursor:pointer;font:inherit;font-weight:600;color:var(--muted)}
  .wu-tabs button.on{background:var(--pri);border-color:var(--pri);color:#fff}
  .wu-chips{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 10px}
  .wu-chips button{border:1px solid var(--line);background:var(--surface);border-radius:999px;padding:4px 11px;cursor:pointer;font:inherit;font-size:12.5px;color:var(--text)}
  .wu-chips button.on{background:var(--pri);color:#fff;border-color:var(--pri)}
  .wu-tag{display:inline-block;background:var(--go);color:#fff;font-size:11.5px;font-weight:700;padding:1px 8px;border-radius:5px;margin-bottom:4px}
  mark.wu-l{background:#fff2a8;color:inherit;padding:0 2px;border-radius:3px} mark.wu-t{background:#bdeefc;color:inherit;padding:0 2px;border-radius:3px}
  :root[data-theme=dark] mark.wu-l{background:#665c1c;color:#fff} :root[data-theme=dark] mark.wu-t{background:#1d5568;color:#fff}
  .wu-p{line-height:1.75;margin:0 0 14px;white-space:pre-wrap}
  .wu-in{border:0;border-bottom:2px solid var(--pri);background:var(--pri-soft);font:inherit;text-align:center;padding:0 4px;border-radius:4px 4px 0 0;color:var(--text)}
  .wu-in.ok{border-color:var(--go);background:var(--go-soft)} .wu-in.no{border-color:var(--bad);background:var(--bad-soft)}
  .wu-sn{display:block;width:100%;text-align:left;border:1px solid var(--line);background:var(--surface);border-radius:10px;padding:9px 12px;margin:6px 0;cursor:pointer;font:inherit;color:var(--text);line-height:1.5}
  .wu-sn.ok{background:var(--go-soft);border-color:var(--go)} .wu-sn.no{background:var(--bad-soft);border-color:var(--bad)}
  .wu-w{padding:0 2px;border-radius:3px} .wu-w.no{background:var(--bad-soft);text-decoration:line-through} .wu-w.ok{background:var(--go-soft)} .wu-w.miss{background:var(--warn-soft)}
  .wu-top{display:none}
  @media(max-width:1100px){.wu{grid-template-columns:230px minmax(0,1fr)}.wu-menu{grid-column:1 / -1;position:static;display:flex;flex-wrap:wrap;gap:4px}.wu-menu button{width:auto}}
  @media(max-width:760px){.wu{grid-template-columns:1fr}.wu-side{position:static;max-height:none;display:none}.wu-side.open{display:block}.wu-top{display:block;margin-bottom:10px}}`;
  document.head.appendChild(st);

  /* ---------- trạng thái luyện từ bài mẫu ---------- */
  const rng = n => { let s = 7 + n; return () => (s = (s * 9301 + 49297) % 233280) / 233280; };
  const shuffle = (a, seed) => { const r = rng(seed), b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  function reset() { W.key = K.w.title; W.cz = null; W.od = null; W.cp = { i: 0, text: '', res: null, hide: false }; }
  function mkCloze(text) {
    const ps = paras(text), all = []; ps.forEach((p, pi) => { const re = RE(); let m; while ((m = re.exec(p))) all.push({ pi, at: m.index, w: m[0] }); });
    const want = Math.min(14, all.length), pick = new Set(); if (want) for (let i = 0; i < want; i++) pick.add(Math.floor(i * all.length / want));
    return { ps, tg: all.filter((_, i) => pick.has(i)), shown: false };
  }
  const clozeHtml = () => {
    const sm = K.w.sample; if (!sm) return none(); const c = W.cz = W.cz || mkCloze(sm.text); if (!c.tg.length) return '<p class="muted">Bài mẫu này chưa có từ nối hoặc từ xu hướng để luyện.</p>';
    let n = 0; const body = c.ps.map((p, pi) => { const ts = c.tg.filter(t => t.pi === pi); let out = '', last = 0; ts.forEach(t => { out += esc(p.slice(last, t.at)) + `<input class="wu-in" data-cz="${n++}" data-a="${esc(t.w)}" size="${Math.max(4, t.w.length + 1)}" autocomplete="off" spellcheck="false">`; last = t.at + t.w.length; }); return `<p class="wu-p">${out + esc(p.slice(last))}</p>`; }).join('');
    const bank = shuffle(c.tg.map(t => t.w.toLowerCase()), 3);
    return `<div class="panel"><h3 style="margin-top:0">✏️ Điền từ nối và từ xu hướng</h3><p class="small muted">Điền các từ còn thiếu vào bài mẫu (không phân biệt hoa thường). Ô dài hơn đáp án chút để bạn không đoán theo độ dài.</p><div class="small" style="margin-bottom:10px"><b>Từ gợi ý:</b> ${bank.map(w => `<span class="chip">${esc(w)}</span>`).join(' ')}</div>${body}<div class="row"><button class="btn pri" data-act="wuCzCheck">Kiểm tra</button><button class="btn" data-act="wuCzShow">Hiện đáp án</button><button class="btn" data-act="wuCzClear">Xóa làm lại</button><span id="wuCzRes" class="small"></span></div></div>`;
  };
  const allSents = () => paras(K.w.sample.text).flatMap(sents).filter(s => s.split(/\s+/).length >= 6);
  const copyHtml = () => {
    if (!K.w.sample) return none(); const ss = allSents(), c = W.cp; if (c.i >= ss.length) c.i = 0; const s = ss[c.i];
    let res = ''; if (c.res) res = `<div class="panel" style="background:var(--surface2)"><b>${c.res.pct}% đúng</b> (${c.res.ok}/${c.res.total} từ)<div style="margin-top:6px;line-height:1.9">${c.res.html}</div><p class="small muted" style="margin:6px 0 0">Xanh: đúng. Đỏ gạch: thừa hoặc sai. Vàng: bạn thiếu từ này.</p></div>`;
    return `<div class="panel"><h3 style="margin-top:0">⌨️ Chép câu (${c.i + 1}/${ss.length})</h3><p class="small muted">Chép lại câu mẫu để quen cấu trúc, từ nối và cách đưa số liệu. Bấm “Che câu mẫu” rồi gõ theo trí nhớ để luyện khó hơn.</p><div class="panel" style="background:var(--pri-soft);margin-bottom:10px"><span id="wuCpS" style="${c.hide ? 'filter:blur(7px)' : ''}">${hl(s, true)}</span></div><textarea id="wuCpT" rows="3" style="width:100%" placeholder="Gõ lại câu ở đây">${esc(c.text)}</textarea><div class="row" style="margin-top:8px"><button class="btn pri" data-act="wuCpCheck">Kiểm tra</button><button class="btn" data-act="wuCpHide">${c.hide ? 'Hiện câu mẫu' : 'Che câu mẫu'}</button><button class="btn" data-act="wuCpGo" data-d="-1">◀ Câu trước</button><button class="btn" data-act="wuCpGo" data-d="1">Câu sau ▶</button></div>${res}</div>`;
  };
  const norm = w => w.toLowerCase().replace(/[“”"’']/g, "'").replace(/^[^\w']+|[^\w']+$/g, '');
  function diff(a, b) { // a = mẫu, b = bài gõ
    const A = a.split(/\s+/), B = b.split(/\s+/).filter(Boolean), n = A.length, m = B.length, L = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
    for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) L[i][j] = norm(A[i]) === norm(B[j]) ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
    let i = 0, j = 0, out = '', ok = 0; while (i < n || j < m) { if (i < n && j < m && norm(A[i]) === norm(B[j])) { out += `<span class="wu-w ok">${esc(B[j])}</span> `; ok++; i++; j++; } else if (j < m && (i >= n || L[i][j + 1] >= L[i + 1][j])) { out += `<span class="wu-w no">${esc(B[j])}</span> `; j++; } else { out += `<span class="wu-w miss">${esc(A[i])}</span> `; i++; } }
    return { html: out, ok, total: n, pct: Math.round(100 * ok / n) };
  }
  const ordHtml = () => {
    if (!K.w.sample) return none(); const ps = paras(K.w.sample.text).map(sents), cand = ps.map((s, i) => [s, i]).filter(x => x[0].length >= 3 && x[0].length <= 8);
    if (!cand.length) return '<p class="muted">Bài mẫu này không có đoạn đủ câu để luyện sắp xếp.</p>';
    if (!W.od || !cand.some(x => x[1] === W.od.p)) { const p = cand[Math.min(1, cand.length - 1)][1]; W.od = { p, order: shuffle(ps[p].map((_, i) => i), p + 11), pick: [], res: false }; }
    const o = W.od, S = ps[o.p], pool = o.order.filter(i => !o.pick.includes(i));
    const picked = o.pick.map((i, pos) => `<button class="wu-sn ${o.res ? (i === pos ? 'ok' : 'no') : ''}" data-act="wuOdDel" data-i="${i}">${pos + 1}. ${esc(S[i])}</button>`).join('');
    return `<div class="panel"><h3 style="margin-top:0">🧩 Sắp xếp câu thành đoạn</h3><p class="small muted">Bấm các câu theo đúng thứ tự logic (chú ý từ nối, đại từ, mốc thời gian). Bấm câu đã chọn để bỏ ra.</p>
    <div class="wu-chips">${cand.map(x => `<button class="${x[1] === o.p ? 'on' : ''}" data-act="wuOdPara" data-p="${x[1]}">Đoạn ${x[1] + 1}</button>`).join('')}</div>
    <div class="small muted">Câu chưa xếp (${pool.length}):</div>${pool.map(i => `<button class="wu-sn" data-act="wuOdAdd" data-i="${i}">${esc(S[i])}</button>`).join('') || '<p class="small">Đã dùng hết câu.</p>'}
    <div class="small muted" style="margin-top:10px">Thứ tự của bạn:</div>${picked || '<p class="small">Chưa chọn câu nào.</p>'}
    <div class="row" style="margin-top:8px"><button class="btn pri" data-act="wuOdCheck" ${o.pick.length === S.length ? '' : 'disabled'}>Kiểm tra</button><button class="btn" data-act="wuOdShuffle">Xáo lại</button><button class="btn" data-act="wuOdReset">Chọn lại từ đầu</button></div>
    ${o.res ? `<p><b>${o.pick.filter((i, p) => i === p).length}/${S.length}</b> câu đúng vị trí.</p>${o.pick.every((i, p) => i === p) ? '<p class="small" style="color:var(--go)">Chính xác!</p>' : `<details><summary>Xem thứ tự đúng</summary>${S.map((s, i) => `<p class="small">${i + 1}. ${hl(s, true)}</p>`).join('')}</details>`}` : ''}</div>`;
  };
  const none = () => '<div class="panel"><p class="muted" style="margin:0">Đề này chưa có bài mẫu nên chưa có bài luyện. Hãy chọn một đề có dấu ✓ xanh hoặc nhắn tôi soạn thêm.</p></div>';

  /* ---------- các khung chính ---------- */
  function sidebar() {
    const dn = done(), kind = K.w.kind, items = DB().map((x, i) => [x, i]).filter(x => (x[0].kind === 'w1') === (kind === 'w1')), groups = {};
    items.forEach(([x, i]) => { (groups[typeOf(x)] = groups[typeOf(x)] || []).push([x, i]); });
    const types = Object.keys(groups), total = items.length, dc = items.filter(([x]) => dn.has(x.title)).length;
    const list = types.filter(t => !W.type || W.type === t).map(t => `<div class="wu-g">${esc(t)} (${groups[t].length})</div>${groups[t].map(([x, i]) => `<button class="wu-it ${K.w.title === x.title ? 'on' : ''}" data-act="iksPick" data-v="iw" data-i="${i}"><span class="wu-ck ${dn.has(x.title) ? 'd' : ''}">${dn.has(x.title) ? '✓' : ''}</span><span>${esc(x.title.replace(/^[^–]+–\s*/, ''))}${x.sample ? '' : ' <span class="small muted">(chưa có mẫu)</span>'}</span></button>`).join('')}`).join('');
    return `<aside class="panel wu-side ${W.side ? 'open' : ''}"><div class="row"><b>${kind === 'w1' ? 'Task 1' : 'Task 2'}</b><span class="sp"></span><span class="small muted">${dc}/${total} đã làm</span></div>
      <div class="wu-chips" style="margin-top:8px"><button class="${!W.type ? 'on' : ''}" data-act="wuType" data-t="">Tất cả</button>${types.map(t => `<button class="${W.type === t ? 'on' : ''}" data-act="wuType" data-t="${esc(t)}">${esc(t)}</button>`).join('')}</div>${list || '<p class="muted small">Chưa có đề.</p>'}</aside>`;
  }
  function mainPane() {
    const w = K.w, min = w.kind === 'w1' ? 150 : 250, n = X.wc(w.text);
    const img = w.img ? `<div style="text-align:center;margin:10px 0"><img src="${esc(w.img)}" alt="Biểu đồ của đề bài" style="max-width:100%;height:auto;border-radius:8px"></div>` : (w.data ? `<div class="panel" style="background:var(--surface2)"><div class="small muted">📋 Mô tả dữ liệu (đề này chưa có ảnh gốc; AI chấm dựa trên phần này)</div><p style="margin:4px 0 0;white-space:pre-wrap">${esc(w.data)}</p></div>` : '');
    const dn = done(), nxt = DB().findIndex(x => (x.kind === 'w1') === (w.kind === 'w1') && !dn.has(x.title));
    const head = w.prompt ? `<div class="panel"><div class="row"><b>${esc(w.title || 'Đề tự dán')}</b><span class="sp"></span>${nxt >= 0 ? `<button class="btn sm" data-act="iksPick" data-v="iw" data-i="${nxt}">Đề chưa làm tiếp theo ▶</button>` : ''}</div><p style="white-space:pre-wrap;line-height:1.6;font-weight:600">${esc(w.prompt)}</p>${img}<details ${w.title ? '' : 'open'}><summary class="small muted" style="cursor:pointer">Dán hoặc sửa đề riêng</summary><textarea data-ik="w.prompt" rows="4" style="width:100%;margin-top:6px">${esc(w.prompt)}</textarea></details></div>`
      : `<div class="panel"><h3 style="margin-top:0">Chọn một đề ở danh sách bên trái</h3><p class="muted">Hoặc dán đề riêng của bạn vào ô dưới đây.${nxt >= 0 ? ` <button class="btn pri sm" data-act="iksPick" data-v="iw" data-i="${nxt}">Làm đề chưa làm đầu tiên ▶</button>` : ''}</p><textarea data-ik="w.prompt" rows="4" style="width:100%" placeholder="Dán đề bài (Task 1 hoặc Task 2) vào đây"></textarea></div>`;
    return head + `<div class="panel"><div class="row"><b>Bài làm</b><span class="sp"></span><span id="iksT" class="small"></span><span id="iksW" class="chip ${n >= min ? 't' : 'y'}">${n}/${min} từ</span></div><textarea id="iksTx" data-ik="w.text" rows="16" style="width:100%;margin-top:8px" placeholder="Viết bài của bạn ở đây. Đồng hồ tự chạy khi bạn gõ ký tự đầu tiên." ${w.busy ? 'disabled' : ''}>${esc(w.text)}</textarea><div class="row" style="margin-top:8px"><button class="btn pri big" data-act="iksWgrade" ${w.busy ? 'disabled' : ''}>${w.busy ? '⏳ AI đang chấm…' : '📝 Nộp bài cho AI chấm'}</button><button class="btn" data-act="iksWclear">Làm lại</button></div>${w.err ? `<p style="color:var(--bad)">${esc(w.err)}</p>` : ''}<p class="small muted">AI chỉ dùng để chấm và chữa bài. Điểm band là ước tính tham khảo.</p></div>` + (w.res ? `<h2>Kết quả chấm</h2>${X.resultHtml(w.res, X.WL)}` : '');
  }
  function samplePane() {
    const sm = K.w.sample; if (!sm) return none(); const ps = paras(sm.text), rl = roles(ps, K.w.kind);
    return `<div class="panel"><div class="row"><h3 style="margin:0">✍️ Bài mẫu</h3><span class="sp"></span><label class="small"><input type="checkbox" data-act="wuTog" data-k="roles" ${W.roles ? 'checked' : ''}> Vai trò đoạn</label><label class="small"><input type="checkbox" data-act="wuTog" data-k="links" ${W.links ? 'checked' : ''}> Tô từ nối / từ xu hướng</label></div>
      ${sm.note ? `<p class="small muted">${esc(sm.note)}</p>` : ''}<p class="small"><mark class="wu-l">Từ nối</mark> <mark class="wu-t">Từ xu hướng, so sánh, động từ quy trình</mark></p>
      ${ps.map((p, i) => `<div>${W.roles ? `<span class="wu-tag">${esc(rl[i])}</span>` : ''}<p class="wu-p">${hl(p, W.links)}</p></div>`).join('')}<p class="small muted">${X.wc(sm.text)} từ</p></div>`;
  }
  function minePane() {
    const dn = X.H().w; return `<div class="panel"><h3 style="margin-top:0">Bài làm của tôi</h3>${dn.length ? '' : '<p class="muted">Bạn chưa nộp bài nào. Làm một đề rồi bấm “Nộp bài cho AI chấm”.</p>'}</div>` + X.hist('w', X.WL);
  }
  function guidePane() { const g = (window.IGUIDE || {})[K.w.kind === 'w1' ? 'w1' : 'w2']; if (!g) return ''; return `<div class="panel"><h3 style="margin-top:0">📘 ${esc(g.title)}</h3>${g.sections.map(s => `<details style="border-top:1px solid var(--line);padding:8px 0"><summary style="cursor:pointer;font-weight:600">${esc(s.h)}</summary>${(s.p || []).map(t => `<p style="margin:6px 0">${esc(t)}</p>`).join('')}${s.l ? `<ul style="margin:6px 0 6px 20px">${s.l.map(t => `<li>${esc(t)}</li>`).join('')}</ul>` : ''}</details>`).join('')}</div>`; }

  function view() {
    if (W.key !== K.w.title) reset();
    const body = W.tab === 'mine' ? minePane() : ({ main: mainPane, sample: samplePane, cloze: clozeHtml, copy: copyHtml, order: ordHtml, guide: guidePane }[W.pane] || mainPane)();
    const mi = [['main', '✍️ Làm bài'], ['sample', '📄 Xem bài mẫu'], ['cloze', '✏️ Điền từ'], ['copy', '⌨️ Chép câu'], ['order', '🧩 Sắp xếp câu'], ['guide', '📘 Lý thuyết']];
    return `<h1>Writing</h1><div class="wu-chips" style="margin-bottom:10px"><button class="${K.w.kind === 'w1' ? 'on' : ''}" data-act="wuKind" data-k="w1">Task 1 – Biểu đồ, quy trình, bản đồ</button><button class="${K.w.kind !== 'w1' ? 'on' : ''}" data-act="wuKind" data-k="w2">Task 2 – Essay</button></div>
    <button class="btn wu-top" data-act="wuSide">☰ Danh sách đề</button>
    <div class="wu">${sidebar()}<section><div class="wu-tabs"><button class="${W.tab === 'do' ? 'on' : ''}" data-act="wuTab" data-t="do">Bài tập thực hành</button><button class="${W.tab === 'mine' ? 'on' : ''}" data-act="wuTab" data-t="mine">Bài làm của tôi</button></div>${body}</section>
    <nav class="panel wu-menu" aria-label="Công cụ luyện">${mi.map(([k, l]) => `<button class="${W.tab === 'do' && W.pane === k ? 'on' : ''}" data-act="wuPane" data-p="${k}">${l}</button>`).join('')}</nav></div>`;
  }
  VIEWS.iw = () => GO() ? view() : orig(); VIEWS.skills = VIEWS.iw;

  /* ---------- sự kiện ---------- */
  const q = (s, r) => (r || document).querySelector(s), qa = (s, r) => Array.from((r || document).querySelectorAll(s));
  Object.assign(ACT, {
    wuKind: el => { const k = el.dataset.k; Object.assign(K.w, { kind: k, gt: false, title: '', prompt: '', img: '', data: '', sample: null, text: '', t0: 0, res: null, err: '' }); W.type = ''; W.pane = 'main'; render(); },
    wuType: el => { W.type = el.dataset.t; render(); },
    wuTab: el => { W.tab = el.dataset.t; render(); },
    wuPane: el => { W.tab = 'do'; W.pane = el.dataset.p; render(); window.scrollTo(0, 0); },
    wuSide: () => { W.side = !W.side; render(); },
    wuTog: el => { W[el.dataset.k] = el.checked; render(); },
    wuCzCheck: () => { let ok = 0, tot = 0; qa('.wu-in').forEach(i => { tot++; const g = i.value.trim().toLowerCase() === i.dataset.a.toLowerCase(); ok += g ? 1 : 0; i.classList.toggle('ok', g); i.classList.toggle('no', !g && !!i.value.trim()); }); const r = q('#wuCzRes'); if (r) r.textContent = `${ok}/${tot} đúng`; },
    wuCzShow: () => { qa('.wu-in').forEach(i => { i.value = i.dataset.a; i.classList.add('ok'); i.classList.remove('no'); }); const r = q('#wuCzRes'); if (r) r.textContent = 'Đã hiện đáp án'; },
    wuCzClear: () => { qa('.wu-in').forEach(i => { i.value = ''; i.classList.remove('ok', 'no'); }); const r = q('#wuCzRes'); if (r) r.textContent = ''; },
    wuCpCheck: () => { const ss = allSents(), c = W.cp, t = q('#wuCpT'); c.text = t ? t.value : ''; c.res = diff(ss[c.i], c.text); render(); },
    wuCpHide: () => { const t = q('#wuCpT'); W.cp.text = t ? t.value : ''; W.cp.hide = !W.cp.hide; render(); },
    wuCpGo: el => { const ss = allSents(), c = W.cp; c.i = (c.i + +el.dataset.d + ss.length) % ss.length; c.text = ''; c.res = null; render(); },
    wuOdPara: el => { const p = +el.dataset.p, S = paras(K.w.sample.text).map(sents)[p]; W.od = { p, order: shuffle(S.map((_, i) => i), p + 11), pick: [], res: false }; render(); },
    wuOdAdd: el => { W.od.pick.push(+el.dataset.i); W.od.res = false; render(); },
    wuOdDel: el => { W.od.pick = W.od.pick.filter(i => i !== +el.dataset.i); W.od.res = false; render(); },
    wuOdCheck: () => { W.od.res = true; render(); },
    wuOdShuffle: () => { W.od.order = shuffle(W.od.order, Date.now() % 997); W.od.res = false; render(); },
    wuOdReset: () => { W.od.pick = []; W.od.res = false; render(); }
  });
})();
