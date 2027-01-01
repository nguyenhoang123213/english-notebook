'use strict';
/* VX – Bài tập từ vựng tự sinh cho MỌI từ (dùng chung cho web tiếng Anh và tiếng Trung).
   Mỗi từ có ~12 dạng bài: trắc nghiệm, điền khuyết, nghe, gõ, xếp chữ/xếp câu, đúng/sai, chọn cách viết...
   Chấm ngay từng câu, chữa chi tiết, thống kê từ hay sai (lưu localStorage 'vx.v1'). */
(function () {
  const KEY = 'vx.v1';
  let ST = { w: {} }; try { const j = JSON.parse(localStorage.getItem(KEY) || 'null'); if (j && j.w) ST = j; } catch (e) { }
  /* v132: cửa sổ khác có thể vừa ghi thống kê mới hơn: lấy bản mới hơn của từng từ trước khi ghi đè */
  const fresh = () => { try { const w = (JSON.parse(localStorage.getItem(KEY) || 'null') || {}).w || {}; Object.keys(w).forEach(id => { const m = ST.w[id]; if (!m || (+w[id].last || 0) > (+m.last || 0)) ST.w[id] = w[id]; }); } catch (e) { } };
  const save = () => { fresh(); try { localStorage.setItem(KEY, JSON.stringify(ST)); if (window.SYNC) SYNC.poke(); } catch (e) { } };
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const uniq = a => [...new Set(a)];
  const V = { cfg: null, sel: { grp: 'all', size: '20', per: '3', weak: true }, S: null };
  window.VX = V;
  /* v132: cho sync.js đọc và ghi thống kê từng từ */
  V.stats = (k, v) => { fresh(); if (k === undefined) return ST.w; ST.w[k] = v; try { localStorage.setItem(KEY, JSON.stringify(ST)); } catch (e) { } };

  /* ---------- tiện ích ---------- */
  const lev = (a, b) => { const m = a.length, n = b.length, d = Array.from({ length: m + 1 }, (_, i) => [i]); for (let j = 1; j <= n; j++) d[0][j] = j; for (let i = 1; i <= m; i++)for (let j = 1; j <= n; j++)d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); return d[m][n]; };
  const reEsc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const TONES = { a: 'āáǎà', e: 'ēéěè', i: 'īíǐì', o: 'ōóǒò', u: 'ūúǔù', 'ü': 'ǖǘǚǜ' };
  const BASE = {}; Object.keys(TONES).forEach(b => TONES[b].split('').forEach(c => BASE[c] = b));
  const mark = (syl, t) => { syl = syl.toLowerCase().replace(/v/g, 'ü'); if (t === 5) return syl; let k = -1; if (syl.includes('a')) k = syl.indexOf('a'); else if (syl.includes('e')) k = syl.indexOf('e'); else if (syl.includes('ou')) k = syl.indexOf('o'); else { for (let i = syl.length - 1; i >= 0; i--)if ('aeiouü'.includes(syl[i])) { k = i; break; } } if (k < 0) return syl; return syl.slice(0, k) + TONES[syl[k]][t - 1] + syl.slice(k + 1); };
  const numToMark = s => String(s).replace(/([a-zA-Züv]+)([1-5])/g, (m, a, t) => mark(a, +t));
  const pyKeep = s => numToMark(String(s).toLowerCase()).replace(/[^a-züāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]/g, '');
  const strip = s => pyKeep(s).normalize('NFD').replace(/[̀-ͯ]/g, '');
  const toneVariants = py => { const out = new Set(), ch = py.split(''); ch.forEach((c, i) => { const b = BASE[c]; if (!b) return; TONES[b].split('').forEach(x => { if (x !== c) { const t = ch.slice(); t[i] = x; out.add(t.join('')); } }); const t = ch.slice(); t[i] = b; out.add(t.join('')); }); out.delete(py); return shuffle([...out]); };
  const POSV = { n: 'danh từ', v: 'động từ', adj: 'tính từ', adv: 'trạng từ', prep: 'giới từ', conj: 'liên từ', pron: 'đại từ', det: 'hạn định từ', exclam: 'thán từ' };
  const POSZ = ['danh từ', 'động từ', 'tính từ', 'phó từ', 'lượng từ', 'đại từ', 'giới từ', 'liên từ', 'trợ từ', 'số từ', 'trạng từ'];
  const posVi = (lang, p) => { p = String(p || '').toLowerCase().replace(/\./g, '').trim(); if (lang === 'zh') return POSZ.includes(p) ? p : ''; return POSV[p] || ''; };

  /* ---------- chọn đáp án nhiễu ---------- */
  function dis(it, field, n, pool, same) {
    const cor = it[field]; let c = pool.filter(x => x.id !== it.id && x[field] && x[field] !== cor);
    const pref = c.filter(x => same(x)); const rest = c.filter(x => !same(x));
    const vals = uniq([...shuffle(pref), ...shuffle(rest)].map(x => x[field])); return vals.slice(0, n);
  }
  function mcq(it, kind, p, big, field, pool, extra) {
    const cor = it[field], ds = dis(it, field, 3, pool, x => x.pos === it.pos || x.grp === it.grp); if (ds.length < 2) return null;
    const o = shuffle([cor, ...ds]); return Object.assign({ it, kind, type: 'mcq', p, big, o, a: o.indexOf(cor) }, extra || {});
  }
  const typo = w => { if (!/^[a-z]{4,14}$/i.test(w)) return []; const t = new Set(), L = w.split(''); const vow = { a: 'e', e: 'a', i: 'e', o: 'u', u: 'o' };
    for (let i = 0; i < L.length - 1; i++) { if (L[i] !== L[i + 1]) { const x = L.slice();[x[i], x[i + 1]] = [x[i + 1], x[i]]; t.add(x.join('')); } }
    for (let i = 1; i < L.length; i++) { const x = L.slice(); x.splice(i, 1); t.add(x.join('')); }
    for (let i = 1; i < L.length; i++) { const x = L.slice(); x.splice(i, 0, L[i]); t.add(x.join('')); }
    for (let i = 1; i < L.length; i++) if (vow[L[i]]) { const x = L.slice(); x[i] = vow[L[i]]; t.add(x.join('')); }
    t.delete(w); return shuffle([...t]); };

  /* ---------- thẻ thông tin (chữa bài) ---------- */
  const info = it => { const z = V.cfg.lang === 'zh'; return `<div class="vx-info"><div><b class="${z ? 'vx-cn' : ''}" style="font-size:${z ? 24 : 18}px">${esc(it.t)}</b> <span class="vx-mut">${it.r ? (z ? esc(it.r) : '/' + esc(it.r) + '/') : ''}</span> <button class="vx-ico" data-vx="say" data-t="${esc(it.t)}" aria-label="Nghe">🔊</button></div><div><b>${esc(it.m)}</b>${it.pos ? ` <span class="vx-mut">· ${esc(it.pos)}</span>` : ''}</div>${it.note ? `<div class="vx-mut vx-sm">${esc(it.note)}</div>` : ''}${it.ex ? `<div class="vx-ex ${z ? 'vx-cn' : ''}">${esc(it.ex)} <button class="vx-ico" data-vx="say" data-t="${esc(it.ex)}" aria-label="Nghe câu">🔊</button>${it.exR ? `<div class="vx-mut vx-sm">${esc(it.exR)}</div>` : ''}${it.exM ? `<div class="vx-mut vx-sm" style="font-family:inherit">${esc(it.exM)}</div>` : ''}</div>` : ''}</div>`; };

  /* ---------- bộ sinh câu hỏi ---------- */
  const T = { en: {}, zh: {} };
  const clozeEn = it => { if (!it.ex) return null; const re = new RegExp('\\b' + reEsc(it.t) + '(?:s|es|ed|d|ing)?\\b', 'i'), m = it.ex.match(re); return m ? { text: it.ex.replace(re, '_____'), ans: m[0] } : null; };
  const clozeZh = it => { if (!it.ex || !it.ex.includes(it.t)) return null; return { text: it.ex.replace(it.t, '＿＿＿'), ans: it.t }; };
  const tf = (it, kind, pool, mk) => { const ok = Math.random() < .5, o = dis(it, 'm', 1, pool, x => x.pos === it.pos); if (!o.length) return null; const shown = ok ? it.m : o[0]; return { it, kind, type: 'mcq', p: mk(shown), o: ['Đúng', 'Sai'], a: ok ? 0 : 1, why: ok ? 'Phát biểu này ĐÚNG.' : `Phát biểu này SAI: nghĩa đúng của “${it.t}” là “${it.m}”, còn “${shown}” là nghĩa của từ khác.` }; };
  T.en.mean = (it, pool) => mcq(it, 'Chọn nghĩa', 'Từ này nghĩa là gì?', it.t, 'm', pool, { audio: it.t, sub: it.r ? '/' + it.r + '/' : '' });
  T.en.word = (it, pool) => mcq(it, 'Từ từ nghĩa', 'Chọn từ tiếng Anh có nghĩa:', it.m, 't', pool);
  T.en.clozeMcq = (it, pool) => { const c = clozeEn(it); if (!c || c.ans.toLowerCase() !== it.t.toLowerCase()) return null; const q = mcq(it, 'Điền từ (chọn)', 'Chọn từ điền vào chỗ trống:', c.text, 't', pool); if (q) q.sub = it.exM; return q; };
  T.en.clozeType = it => { const c = clozeEn(it); if (!c) return null; return { it, kind: 'Điền từ (gõ)', type: 'type', p: 'Gõ từ còn thiếu (chia đúng dạng nếu cần):', big: c.text, sub: it.exM + ' · gợi ý nghĩa: ' + it.m, acc: [c.ans], why: c.ans.toLowerCase() === it.t.toLowerCase() ? '' : `Từ gốc là “${it.t}”, trong câu cần dạng “${c.ans}”.` }; };
  T.en.type = it => ({ it, kind: 'Gõ từ', type: 'type', p: 'Gõ từ tiếng Anh có nghĩa:', big: it.m, sub: `${it.pos ? it.pos + ' · ' : ''}${it.t.length} ký tự, bắt đầu bằng “${it.t[0]}”`, acc: [it.t] });
  T.en.listenMcq = (it, pool) => mcq(it, 'Nghe – chọn', 'Nghe và chọn từ bạn nghe được:', '🔊', 't', pool, { audio: it.t, auto: 1 });
  T.en.listenType = it => ({ it, kind: 'Nghe – gõ', type: 'type', p: 'Nghe rồi gõ lại từ:', big: '🔊', audio: it.t, auto: 1, sub: `${it.t.length} ký tự`, acc: [it.t] });
  T.en.scramble = it => { if (!/^[a-z]{4,14}$/i.test(it.t)) return null; let s = it.t; for (let k = 0; k < 8 && s === it.t; k++)s = shuffle(it.t.split('')).join(''); if (s === it.t) return null; return { it, kind: 'Xếp chữ', type: 'type', p: 'Sắp xếp các chữ cái thành từ đúng:', big: s.split('').join(' '), sub: `Nghĩa: ${it.m}`, acc: [it.t] }; };
  T.en.trans = (it, pool) => { if (!it.ex || !it.exM) return null; const ds = shuffle(pool.filter(x => x.id !== it.id && x.exM && x.exM !== it.exM)).slice(0, 3).map(x => x.exM); if (ds.length < 2) return null; const o = shuffle([it.exM, ...ds]); return { it, kind: 'Hiểu câu', type: 'mcq', p: 'Câu nào là bản dịch đúng?', big: it.ex, audio: it.ex, o, a: o.indexOf(it.exM) }; };
  const mkHas = (txt, w, zh) => { txt = String(txt).toLowerCase(); w = String(w).toLowerCase().replace(/\(.*?\)/g, '').trim(); if (!w) return true; if (zh) return txt.includes(w); return w.split(/[\s/]+/).filter(x => x.length > 1).every(p => { const st = p.length <= 3 ? p : p.slice(0, Math.max(3, p.length - 2)); return txt.split(/[^a-z'’-]+/).some(t => t.startsWith(st)); }); };
  V.mkOk = (q, v) => { v = v.trim(); const zh = V.cfg.lang === 'zh'; return (zh ? v.length >= 6 : v.split(/\s+/).filter(Boolean).length >= 4) && mkHas(v, q.it.t, zh); };
  T.en.make = it => ({ it, kind: 'Đặt câu', type: 'type', mk: 1, p: 'Đặt một câu tiếng Anh (từ 4 từ trở lên) có dùng từ / cụm từ này:', big: it.t, sub: `${it.pos ? it.pos + ' · ' : ''}${it.m}`, acc: [it.ex || it.t] });
  T.en.pos = it => { const v = posVi('en', it.pos); if (!v) return null; const o = shuffle([v, ...shuffle(Object.values(POSV).filter(x => x !== v)).slice(0, 3)]); return { it, kind: 'Từ loại', type: 'mcq', p: 'Từ này thuộc từ loại nào?', big: it.t, o, a: o.indexOf(v) }; };
  T.en.tf = (it, pool) => tf(it, 'Đúng / Sai', pool, s => `“${it.t}” có nghĩa là “${s}”.`);
  T.en.spell = it => { const ty = typo(it.t); if (ty.length < 2) return null; const o = shuffle([it.t, ...ty.slice(0, 3)]); return { it, kind: 'Chính tả', type: 'mcq', p: 'Chọn cách viết ĐÚNG:', big: it.m, o, a: o.indexOf(it.t) }; };

  T.zh.mean = (it, pool) => mcq(it, 'Chọn nghĩa', 'Từ này nghĩa là gì?', it.t, 'm', pool, { audio: it.t, sub: it.r });
  T.zh.han = (it, pool) => mcq(it, 'Chọn chữ Hán', 'Chọn chữ Hán có nghĩa:', it.m, 't', pool, { sub: it.r ? 'Pinyin: ' + it.r : '' });
  T.zh.py = (it, pool) => { const v = toneVariants(it.r || ''); let ds = v.slice(0, 3); if (ds.length < 3) ds = uniq([...ds, ...dis(it, 'r', 3, pool, x => true)]).slice(0, 3); if (ds.length < 2) return null; const o = shuffle([it.r, ...ds]); return { it, kind: 'Chọn pinyin', type: 'mcq', p: 'Pinyin (kèm thanh điệu) đúng của từ này:', big: it.t, audio: it.t, o, a: o.indexOf(it.r) }; };
  T.zh.fromPy = (it, pool) => mcq(it, 'Pinyin → chữ Hán', 'Chọn chữ Hán ứng với pinyin:', it.r, 't', pool, { audio: it.t });
  T.zh.clozeMcq = (it, pool) => { const c = clozeZh(it); if (!c) return null; const q = mcq(it, 'Điền từ (chọn)', 'Chọn từ điền vào chỗ trống:', c.text, 't', pool); if (q) q.sub = (it.exR ? it.exR + ' · ' : '') + (it.exM || ''); return q; };
  T.zh.hanType = it => ({ it, kind: 'Gõ chữ Hán', type: 'type', p: 'Gõ chữ Hán của từ:', big: it.m, sub: `Pinyin: ${it.r}`, acc: [it.t] });
  T.zh.listenMcq = (it, pool) => mcq(it, 'Nghe – chọn', 'Nghe và chọn chữ Hán bạn nghe được:', '🔊', 't', pool, { audio: it.t, auto: 1 });
  T.zh.listenHan = it => ({ it, kind: 'Nghe chính tả', type: 'type', p: 'Nghe rồi gõ chữ Hán:', big: '🔊', audio: it.t, auto: 1, sub: 'Gợi ý nghĩa: ' + it.m, acc: [it.t] });
  T.zh.build = it => { const ch = [...it.t]; if (ch.length < 2 || ch.length > 5) return null; const tok0 = ch.map((t, i) => ({ t, i })); let tok = tok0; for (let k = 0; k < 8 && tok.map(x => x.t).join('') === it.t; k++)tok = shuffle(tok0); return { it, kind: 'Xếp chữ thành từ', type: 'order', p: 'Chạm các chữ theo đúng thứ tự để tạo thành từ có nghĩa:', big: it.m, sub: 'Pinyin: ' + it.r, tok, ans: it.t, end: '' }; };
  T.zh.dictCloze = it => { const c = clozeZh(it); if (!c) return null; return { it, kind: 'Nghe câu – điền từ', type: 'type', p: 'Nghe cả câu rồi gõ chữ Hán còn thiếu:', big: c.text, audio: it.ex, auto: 1, sub: 'Nghĩa câu: ' + (it.exM || ''), acc: [it.t] }; };
  T.zh.dictOrder = it => { if (!it.ex) return null; const m = it.ex.match(/^(.*?)([，。？！、,.?!\s]*)$/), body = m[1].replace(/[，。？！、,.?!\s]/g, ''), end = m[2].replace(/\s/g, ''); if (body.length < 3 || body.length > 12) return null; const tok = shuffle(body.split('').map((t, i) => ({ t, i }))); return { it, kind: 'Nghe câu – xếp chữ', type: 'order', p: 'Nghe câu rồi chạm các chữ theo đúng thứ tự đã nghe:', big: '🔊', audio: it.ex, auto: 1, tok, ans: body, end, sub: '' }; };
  T.zh.tfCtx = (it, pool) => { if (!it.ex || !it.exM) return null; const ok = Math.random() < .5, o = shuffle(pool.filter(x => x.id !== it.id && x.exM && x.exM !== it.exM)); if (!o.length) return null; const shown = ok ? it.exM : o[0].exM; return { it, kind: 'Câu – nghĩa có khớp?', type: 'mcq', p: 'Bản dịch bên dưới có khớp với câu tiếng Trung không?\n“' + shown + '”', big: it.ex, sub: it.exR, audio: it.ex, o: ['Khớp', 'Không khớp'], a: ok ? 0 : 1, why: ok ? 'Bản dịch ĐÚNG.' : 'Bản dịch SAI. Nghĩa đúng của câu: “' + it.exM + '”.' }; };
  T.zh.trans = (it, pool) => { if (!it.ex || !it.exM) return null; const ds = shuffle(pool.filter(x => x.id !== it.id && x.exM && x.exM !== it.exM)).slice(0, 3).map(x => x.exM); if (ds.length < 2) return null; const o = shuffle([it.exM, ...ds]); return { it, kind: 'Hiểu câu', type: 'mcq', p: 'Câu nào là bản dịch đúng?', big: it.ex, sub: it.exR, audio: it.ex, o, a: o.indexOf(it.exM) }; };
  T.zh.pos = it => { const v = posVi('zh', it.pos); if (!v) return null; const o = shuffle([v, ...shuffle(POSZ.filter(x => x !== v)).slice(0, 3)]); return { it, kind: 'Từ loại', type: 'mcq', p: 'Từ này thuộc từ loại nào?', big: it.t, o, a: o.indexOf(v) }; };
  T.zh.tf = (it, pool) => tf(it, 'Đúng / Sai', pool, s => `“${it.t}” (${it.r}) có nghĩa là “${s}”.`);
  T.zh.make = it => ({ it, kind: 'Đặt câu', type: 'type', mk: 1, p: 'Đặt một câu tiếng Trung (từ 6 chữ trở lên) có dùng từ này:', big: it.t, sub: `${it.r ? it.r + ' · ' : ''}${it.m}`, acc: [it.ex || it.t] });
  T.zh.order = it => { if (!it.ex) return null; const m = it.ex.match(/^(.*?)([，。？！、,.?!\s]*)$/), body = m[1].replace(/[，。？！、,.?!\s]/g, ''), end = m[2].replace(/\s/g, ''); if (body.length < 3 || body.length > 12) return null; const tok = shuffle(body.split('').map((t, i) => ({ t, i }))); return { it, kind: 'Xếp câu', type: 'order', p: 'Chạm các chữ theo đúng thứ tự để tạo thành câu:', big: it.exM || '', tok, ans: body, end, sub: it.exR ? '(Pinyin gợi ý: ' + it.exR + ')' : '' }; };
  T.zh.listenTone = (it, pool) => { const v = toneVariants(it.r || ''); let ds = v.slice(0, 3); if (ds.length < 3) ds = uniq([...ds, ...dis(it, 'r', 3, pool, x => true)]).slice(0, 3); if (ds.length < 2) return null; const o = shuffle([it.r, ...ds]); return { it, kind: 'Nghe – chọn thanh điệu', type: 'mcq', p: 'Nghe và chọn pinyin đúng (chú ý thanh điệu):', big: '🔊', audio: it.t, auto: 1, o, a: o.indexOf(it.r) }; };
  T.zh.exListen = (it, pool) => { if (!it.ex || !it.exM) return null; const ds = shuffle(pool.filter(x => x.id !== it.id && x.exM && x.exM !== it.exM)).slice(0, 3).map(x => x.exM); if (ds.length < 2) return null; const o = shuffle([it.exM, ...ds]); return { it, kind: 'Nghe câu – chọn nghĩa', type: 'mcq', p: 'Nghe câu và chọn nghĩa đúng:', big: '🔊', audio: it.ex, auto: 1, o, a: o.indexOf(it.exM) }; };
  T.zh.clozeType = it => { const c = clozeZh(it); if (!c) return null; return { it, kind: 'Điền chữ Hán (gõ)', type: 'type', p: 'Gõ chữ Hán còn thiếu trong câu:', big: c.text, sub: (it.exR ? it.exR + ' · ' : '') + (it.exM || '') + ' · gợi ý nghĩa: ' + it.m, acc: [it.t] }; };
  T.en.exListen = (it, pool) => { if (!it.ex || !it.exM) return null; const ds = shuffle(pool.filter(x => x.id !== it.id && x.exM && x.exM !== it.exM)).slice(0, 3).map(x => x.exM); if (ds.length < 2) return null; const o = shuffle([it.exM, ...ds]); return { it, kind: 'Nghe câu – chọn nghĩa', type: 'mcq', p: 'Nghe câu và chọn nghĩa đúng:', big: '🔊', audio: it.ex, auto: 1, o, a: o.indexOf(it.exM) }; };

  /* v106: collocation. Khuyết một từ trong cụm, chọn từ đi đúng cụm; giải thích kèm lưu ý. */
  T.en.collo = it => { const c = (window.COLLO || {})[it.id]; if (!c) return null; const o = shuffle([c.a, ...c.d]); return { it, kind: 'Chọn từ đi đúng cụm', type: 'mcq', p: 'Chọn từ đi đúng với cụm này:', big: c.t, sub: 'Nghĩa: ' + it.m, o, a: o.indexOf(c.a), why: `Cụm đúng là “${it.t}”. Các từ ${c.d.map(x => '“' + x + '”').join(', ')} không ghép vào đây để tạo nghĩa này.${c.n.length ? ' Lưu ý: ' + c.n.join('; ') + '.' : ''}` }; };
  /* đáp án nhiễu của collocation: lấy trong cùng chủ đề, bỏ cụm gần nghĩa hoặc cùng tân ngữ để không có hai đáp án đúng */
  const segs = m => String(m).split(/[,;(]/).map(x => x.trim().toLowerCase()).filter(Boolean), tailW = t => String(t).split(' ').filter(x => !/^(to|for|on|of|in|with)$/.test(x)).pop();
  const coPool = (it, pool) => { const s = new Set(segs(it.m)), l = tailW(it.t); return pool.filter(x => x.id === it.id || (x.grp === it.grp && tailW(x.t) !== l && !segs(x.m).some(y => s.has(y)))); };
  const SENTK = new Set(['clozeMcq', 'clozeType', 'trans', 'exListen', 'dictCloze', 'dictOrder', 'tfCtx', 'order']);
  function genFor(it, pool, kinds, lang) { const out = []; if (/^co-/.test(it.grp || '')) pool = coPool(it, pool); if (window.LK && LK.of(it.t)) pool = pool.filter(x => x.id === it.id || !LK.same(x.t, it.t)); const G = T[lang]; (kinds || Object.keys(G)).forEach(k => { let q = null; try { q = G[k](it, pool); } catch (e) { q = null; } if (q) { q.gk = k; out.push(q); } }); return out; }
  const pri = id => { const w = ST.w[id]; if (!w || !w.n) return 2; return (w.ok / w.n < .7 ? 1.5 : 0) + (w.n < 3 ? .5 : 0); };

  /* ---------- phiên làm bài ---------- */
  V.init = cfg => { V.cfg = cfg; injectCss(); };
  V.items = () => V.cfg.items();
  V.open = (opt) => {
    const lang = V.cfg.lang, pool = V.items(), qs = [];
    /* Mỗi câu ví dụ chỉ xuất hiện MỘT lần trong một lượt; ở chế độ bộ đề, mỗi từ chỉ có MỘT câu hỏi. */
    const usedS = new Set();
    if (opt.mode === 'word') { const it = pool.find(x => x.id === opt.id); if (!it) return; shuffle(genFor(it, pool, null, lang)).forEach(q => { const s = SENTK.has(q.gk) ? q.it.ex : ''; if (s) { if (usedS.has(s)) return; usedS.add(s); } qs.push(q); }); }
    else {
      let items = pool.filter(x => opt.ids ? opt.ids.includes(x.id) : opt.grp === 'all' || x.grp === opt.grp); /* v128: opt.ids = chỉ các từ của một bài */
      items = items.map(x => ({ x, s: (opt.weak ? pri(x.id) : 0) + Math.random() })).sort((a, b) => b.s - a.s).map(o => o.x);
      if (opt.size !== 'all') items = items.slice(0, +opt.size);
      items.forEach(it => { const q = shuffle(genFor(it, pool, opt.kinds || null, lang)).find(q => { const s = SENTK.has(q.gk) ? q.it.ex : ''; return !s || !usedS.has(s); }); if (!q) return; if (SENTK.has(q.gk) && q.it.ex) usedS.add(q.it.ex); qs.push(q); });
      shuffle(qs);
    }
    if (!qs.length) { alert('Chưa có từ để luyện.'); return; }
    V.S = { qs, i: 0, score: 0, wrong: [], sel: null, val: '', ord: [], checked: false, ok: null, title: opt.title || 'Bài tập từ vựng', mode: opt.mode, opt };
    mount(); draw(); autoplay();
  };
  const autoplay = () => { const q = V.S && V.S.qs[V.S.i]; if (q && q.auto && q.audio) setTimeout(() => V.cfg.say(q.audio), 250); };
  function mount() { let o = document.getElementById('vxo'); if (!o) { o = document.createElement('div'); o.id = 'vxo'; document.body.appendChild(o); } o.className = 'vxo vx-' + V.cfg.lang; document.body.style.overflow = 'hidden'; }
  V.resume = s => { V.S = s; mount(); draw(); }; /* keep.js: mở lại bài đang làm dở */
  V.close = () => { const o = document.getElementById('vxo'); if (o) o.remove(); document.body.style.overflow = ''; try { speechSynthesis.cancel(); } catch (e) { } V.S = null; if (V.cfg.rerender) V.cfg.rerender(); };

  function judge(q, S) {
    if (q.type === 'mcq') return S.sel === q.a;
    if (q.type === 'order') return S.ord.map(i => q.tok.find(x => x.i === i).t).join('') === q.ans;
    if (q.mk) return V.mkOk(q, S.val);
    const v = S.val.trim(); if (q.py) return pyKeep(v) === pyKeep(q.acc[0]);
    const n = s => s.toLowerCase().replace(/[’‘]/g, "'").replace(/\s+/g, ' ').trim().replace(/[.!?。！？,，]+$/, '');
    return q.acc.some(a => n(a) === n(v));
  }
  function record(q, ok) { const w = ST.w[q.it.id] = ST.w[q.it.id] || { n: 0, ok: 0 }; w.n++; if (ok) w.ok++; w.last = Date.now(); save(); }
  function check() {
    const S = V.S, q = S.qs[S.i]; if (S.checked) return;
    if (q.type === 'mcq' && S.sel == null) return; if (q.type === 'type' && !S.val.trim()) return; if (q.type === 'order' && S.ord.length < q.tok.length) return;
    S.checked = true; S.ok = judge(q, S); if (S.ok) S.score++; else S.wrong.push(q); record(q, S.ok); try { if (V.cfg.onResult) V.cfg.onResult(q, S.ok, S); if (window.ZOO) ZOO.ans(q, S.ok); } catch (e) { } draw();
  }
  async function aiCheck() {
    const S = V.S, q = S.qs[S.i]; if (!q || !q.mk || (S.ai && S.ai.busy)) return; S.ai = { busy: true }; draw();
    try { const j = await AI.api({ task: 'ielts', mode: 'sent_chk', quality: 'fast', lang: V.cfg.lang, text: `Ngôn ngữ: ${V.cfg.lang === 'zh' ? 'tiếng Trung' : 'tiếng Anh'}\nTừ cần dùng: ${q.it.t} (${q.it.m})\nCâu của học viên: ${S.val.trim()}` }); const m = j.text.match(/\{[\s\S]*\}/); S.ai = { d: JSON.parse(m[0]) }; }
    catch (e) { S.ai = { err: e.message }; } draw();
  }
  function next() { const S = V.S; if (!S.checked) return; S.i++; S.sel = null; S.val = ''; S.ord = []; S.checked = false; S.ok = null; S.ai = null; draw(); if (S.i < S.qs.length) autoplay(); }

  const it_ex = q => q.it.ex ? `<div class="vx-sm" style="margin-top:6px">Câu mẫu: <b class="${V.cfg.lang === 'zh' ? 'vx-cn' : ''}">${esc(q.it.ex)}</b></div>` : '';
  /* v115: nghĩa của mọi lựa chọn là chữ Hán hoặc pinyin của từ khác, trong bài từ vựng tiếng Trung */
  const optM = q => { if (q.type !== 'mcq') return ''; const P = V.items(), r = q.o.map((o, i) => i === q.a ? null : P.find(x => x.t === o || x.m === o || x.exM === o)).map((x, i) => !x ? '' : x.exM === q.o[i] ? `<li>${esc(q.o[i])} = <b class="vx-cn">${esc(x.ex)}</b></li>` : `<li><b class="vx-cn">${esc(x.t)}</b> ${esc(x.r || '')} · ${esc(x.m)}</li>`).join(''); return r ? `<div class="vx-info"><b>Nghĩa các đáp án còn lại</b><ul style="margin:4px 0 0;padding-left:18px">${r}</ul></div>` : ''; };
  function qBody(q, S) {
    const z = V.cfg.lang === 'zh', ch = S.checked, T = s => V.cfg.rb ? V.cfg.rb(s, q) : esc(s);
    let h = `<div class="vx-kind">${esc(q.kind)}</div><div class="vx-p">${T(q.p)}</div>`;
    if (q.big) h += `<div class="vx-big ${z && q.type !== 'type' || (z && /[一-鿿]/.test(q.big)) ? 'vx-cn' : ''}">${T(q.big)}${q.audio ? ` <button class="vx-ico" data-vx="say" data-t="${esc(q.audio)}" aria-label="Nghe">🔊</button>` : ''}</div>`;
    else if (q.audio) h += `<div class="vx-big"><button class="vx-ico big" data-vx="say" data-t="${esc(q.audio)}">🔊</button></div>`;
    if (q.sub) h += `<div class="vx-mut vx-sm" style="margin-bottom:8px">${T(q.sub)}</div>`;
    if (q.type === 'mcq') h += `<div class="vx-opts">${q.o.map((o, i) => `<button class="vx-opt ${ch ? (i === q.a ? 'right' : (S.sel === i ? 'wrong' : '')) : (S.sel === i ? 'sel' : '')} ${z && /[一-鿿]/.test(o) ? 'vx-cn' : ''}" data-vx="opt" data-i="${i}" ${ch ? 'disabled' : ''}><kbd>${i + 1}</kbd> <span>${T(o)}</span></button>`).join('')}</div>`;
    else if (q.type === 'type') h += `<input class="vx-in" id="vxin" type="text" value="${esc(S.val)}" ${ch ? 'disabled' : ''} autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="Gõ đáp án rồi nhấn Enter">`;
    else { const used = S.ord.map(i => q.tok.find(x => x.i === i)); h += `<div class="vx-ordans vx-cn">${used.map(x => `<button class="vx-tok" data-vx="un" data-i="${x.i}" ${ch ? 'disabled' : ''}>${T(x.t)}</button>`).join('') || '<span class="vx-mut vx-sm">(chưa chọn chữ nào)</span>'}${esc(q.end)}</div><div class="vx-ordpool vx-cn">${q.tok.filter(x => !S.ord.includes(x.i)).map(x => `<button class="vx-tok" data-vx="tk" data-i="${x.i}" ${ch ? 'disabled' : ''}>${T(x.t)}</button>`).join('')}</div>${ch ? '' : '<button class="vx-btn sm" data-vx="clr">↺ Xóa chọn</button>'}`; }
    if (ch && q.mk) {
      const r = S.ai;
      h += `<div class="vx-fb ${S.ok ? 'ok' : 'bad'}"><b>${S.ok ? '✔ Câu có dùng đúng từ và đủ dài.' : '✘ Câu chưa dùng từ này hoặc còn quá ngắn.'}</b><div class="vx-sm">Máy chỉ kiểm tra có dùng từ và độ dài, <b>không chấm ngữ pháp</b>. Muốn biết câu đúng sai, bấm nút AI bên dưới.</div>${it_ex(q)}
      <div class="vx-row" style="margin-top:8px">${window.AI && AI.api ? `<button class="vx-btn pri sm" data-vx="aichk" ${r && r.busy ? 'disabled' : ''}>${r && r.busy ? '⏳ AI đang xem…' : '🤖 AI chấm câu này (~100đ)'}</button>` : ''}</div>
      ${r && r.err ? `<div class="vx-sm" style="color:var(--vr)">${esc(r.err)}</div>` : ''}${r && r.d ? `<div class="vx-info"><b>${r.d.ok ? '✔ Câu đúng' : '✘ Câu có lỗi'}</b>${r.d.fix ? `<div>Gợi ý sửa: <b>${esc(r.d.fix)}</b></div>` : ''}<div class="vx-sm">${esc(r.d.why || '')}</div></div>` : ''}${info(q.it)}</div>`;
      return h;
    }
    if (ch) {
      let ans; if (q.type === 'mcq') ans = q.o[q.a]; else if (q.type === 'order') ans = q.ans + q.end; else ans = q.acc[0];
      let note = ''; if (!S.ok && q.type === 'type') { const v = S.val.trim(); if (q.py) { note = strip(v) === strip(q.acc[0]) ? '⚠ Bạn gõ đúng âm nhưng sai/thiếu thanh điệu.' : ''; } else if (v && lev(v.toLowerCase(), q.acc[0].toLowerCase()) <= 2) note = '⚠ Gần đúng – sai chính tả.'; if (v) note += (note ? ' ' : '') + `Bạn gõ: “${v}”.`; }
      h += `<div class="vx-fb ${S.ok ? 'ok' : 'bad'}"><b>${S.ok ? '✔ Chính xác!' : '✘ Chưa đúng.'}</b> Đáp án: <b class="${z ? 'vx-cn' : ''}">${esc(ans)}</b>${note ? `<div class="vx-sm">${esc(note)}</div>` : ''}${q.why ? `<div class="vx-sm">${esc(q.why)}</div>` : ''}${info(q.it)}${z ? optM(q) : ''}</div>`;
    }
    return h;
  }
  /* v130: zoo.js vẽ thêm cảnh trò chơi phía trên câu hỏi, không đổi câu hỏi hay cách chấm */
  function draw() { draw0(); try { if (window.ZOO) ZOO.vx(V.S); } catch (e) { console.error(e); } }
  function draw0() {
    const o = document.getElementById('vxo'); if (!o || !V.S) return; const S = V.S;
    if (S.i >= S.qs.length) {
      const n = S.qs.length, pct = Math.round(100 * S.score / n), ws = uniq(S.wrong.map(q => q.it.id)).map(id => S.wrong.find(q => q.it.id === id).it);
      o.innerHTML = `<div class="vx-w"><div class="vx-top"><b>${esc(S.title)}</b><span class="vx-sp"></span><button class="vx-btn sm" data-vx="close">✕ Đóng</button></div><div class="vx-card" style="text-align:center"><div class="vx-score">${pct}%</div><h2>${S.score}/${n} câu đúng</h2><p class="vx-mut">${pct >= 85 ? 'Rất tốt! Các từ này đã khá chắc.' : pct >= 60 ? 'Khá ổn. Ôn lại các từ sai bên dưới.' : 'Cần ôn thêm. Hãy làm lại các câu sai.'}</p><div class="vx-row" style="justify-content:center">${S.wrong.length ? '<button class="vx-btn pri" data-vx="redo">↻ Làm lại ' + S.wrong.length + ' câu sai</button>' : ''}${S.mode === 'set' ? '<button class="vx-btn" data-vx="again">🎲 Bộ mới</button>' : ''}${S.mode === 'word' && V.cfg.lang === 'en' && S.qs[0] ? `<button class="vx-btn pri" data-aiex="word" data-id="${esc(S.qs[0].it.id)}" data-close="1">🤖 AI ra thêm bài cho từ này</button>` : ''}<button class="vx-btn" data-vx="close">Đóng</button></div></div>${ws.length ? `<div class="vx-card"><b>Từ cần ôn lại (${ws.length})</b>${ws.map(info).join('')}</div>` : ''}</div>`; o.scrollTop = 0; return;
    }
    const q = S.qs[S.i], pc = Math.round(100 * S.i / S.qs.length);
    o.innerHTML = `<div class="vx-w"><div class="vx-top"><b>${esc(S.title)}</b><span class="vx-mut vx-sm">Câu ${S.i + 1}/${S.qs.length} · đúng ${S.score}</span><span class="vx-sp"></span>${V.cfg.rbOn && V.cfg.rbOn(q) !== null ? `<button class="vx-btn sm" data-vx="rb">${V.cfg.rbOn(q) ? 'Ẩn pinyin' : 'Hiện pinyin'}</button>` : ''}<button class="vx-btn sm" data-vx="close">✕ Dừng</button></div><div class="vx-bar"><i style="width:${pc}%"></i></div><div class="vx-card">${qBody(q, S)}<div class="vx-row" style="margin-top:14px">${S.checked ? `<button class="vx-btn pri big" data-vx="next">${S.i + 1 >= S.qs.length ? 'Xem kết quả' : 'Câu tiếp theo →'} <kbd>Enter</kbd></button>` : `<button class="vx-btn pri big" data-vx="check">Kiểm tra <kbd>Enter</kbd></button>`}</div></div></div>`;
    const inp = document.getElementById('vxin'); if (inp && !S.checked) { inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length); }
  }

  /* ---------- trang mở đầu (nhúng vào view của app) ---------- */
  V.launcher = () => {
    const z = V.cfg.lang === 'zh', items = V.items(), grps = []; items.forEach(x => { if (!grps.find(g => g.id === x.grp)) grps.push({ id: x.grp, name: x.grpName }); });
    const st = id => ST.w[id] || null, prac = items.filter(x => st(x.id)).length, weak = items.filter(x => { const w = st(x.id); return w && w.n >= 2 && w.ok / w.n < .7; }).length;
    const kinds = Object.keys(T[V.cfg.lang]).length;
    if (!items.length) return `<h1>Bài tập từ vựng</h1><div class="vxp"><p>Chưa có từ vựng. Hãy nạp dữ liệu trước.</p></div>`;
    const sel = V.sel, rows = grps.map(g => { const its = items.filter(x => x.grp === g.id), p = its.filter(x => st(x.id)).length, tot = its.reduce((a, x) => a + (st(x.id) ? st(x.id).n : 0), 0), okk = its.reduce((a, x) => a + (st(x.id) ? st(x.id).ok : 0), 0); return `<tr><td>${esc(g.name)}</td><td>${its.length}</td><td>${p}/${its.length}</td><td>${tot ? Math.round(100 * okk / tot) + '%' : '–'}</td></tr>`; }).join('');
    return `<h1>Bài tập từ vựng</h1><div class="vxp vx-${V.cfg.lang}"><p class="vx-mut" style="margin-top:0">Mọi từ trong thẻ đều có bài tập tự sinh với <b>${kinds} dạng</b>: ${z ? 'chọn nghĩa, chọn chữ Hán, chọn pinyin, pinyin→chữ, điền từ vào câu, gõ pinyin, gõ chữ Hán, nghe–chọn, nghe–gõ, hiểu câu, từ loại, xếp câu, đúng/sai' : 'chọn nghĩa, từ từ nghĩa, điền từ (chọn/gõ), gõ từ, nghe–chọn, nghe–gõ, xếp chữ, hiểu câu, từ loại, đúng/sai, chính tả'}. Mỗi câu được chấm ngay kèm đáp án, ví dụ và nghĩa.</p>
    <div class="vx-grid"><div class="vx-stat"><b>${items.length}</b><span>từ</span></div><div class="vx-stat"><b>${prac}</b><span>đã luyện</span></div><div class="vx-stat"><b>${weak}</b><span>từ hay sai</span></div></div>
    <div class="vx-row" style="margin:12px 0"><label>${z ? 'Buổi' : 'Chủ đề'}: <select data-vxsel="grp"><option value="all">Tất cả (${items.length} từ)</option>${grps.map(g => `<option value="${esc(g.id)}" ${sel.grp === g.id ? 'selected' : ''}>${esc(g.name)}</option>`).join('')}</select></label>
    <label>Số từ: <select data-vxsel="size">${['10', '20', '40', 'all'].map(v => `<option value="${v}" ${sel.size === v ? 'selected' : ''}>${v === 'all' ? 'Tất cả' : v + ' từ'}</option>`).join('')}</select></label>
    <label><input type="checkbox" data-vxsel="weak" ${sel.weak ? 'checked' : ''}> Ưu tiên từ chưa luyện / hay sai</label></div>
    <button class="vx-btn pri big" data-vx="start">▶ Bắt đầu luyện</button>
    <p class="vx-mut vx-sm">Mẹo: trên mỗi thẻ từ vựng có nút <b>✏️ Bài tập</b> để luyện riêng từ đang xem với đủ các dạng.</p>
    <h3>Tiến độ theo ${z ? 'buổi' : 'chủ đề'}</h3><div style="overflow:auto"><table class="vx-tb"><tr><th>${z ? 'Buổi' : 'Chủ đề'}</th><th>Số từ</th><th>Đã luyện</th><th>Tỉ lệ đúng</th></tr>${rows}</table></div></div>`;
  };

  /* ---------- sự kiện ---------- */
  document.addEventListener('click', e => {
    const el = e.target.closest('[data-vx]'); if (!el || !V.cfg) return; const a = el.dataset.vx, S = V.S;
    if (a === 'say') { V.cfg.say(el.dataset.t); return; }
    if (a === 'word') { V.open({ mode: 'word', id: el.dataset.id, title: '✏️ Bài tập cho từ' }); return; }
    if (a === 'start') { V.open({ mode: 'set', grp: V.sel.grp, size: V.sel.size, per: V.sel.per, weak: V.sel.weak, title: 'Bài tập từ vựng' }); return; }
    if (!S) return;
    if (a === 'close') V.close();
    else if (a === 'opt') { if (!S.checked) { S.sel = +el.dataset.i; draw(); } }
    else if (a === 'check') check(); else if (a === 'next') next();
    else if (a === 'aichk') aiCheck();
    else if (a === 'tk') { if (!S.checked) { S.ord.push(+el.dataset.i); draw(); } }
    else if (a === 'un') { if (!S.checked) { S.ord = S.ord.filter(i => i !== +el.dataset.i); draw(); } }
    else if (a === 'rb') { if (V.cfg.rbTog) V.cfg.rbTog(); draw(); }
    else if (a === 'clr') { S.ord = []; draw(); }
    else if (a === 'redo') { const qs = S.wrong.map(q => Object.assign({}, q, { tok: q.tok ? shuffle(q.tok) : q.tok })); V.S = { qs, i: 0, score: 0, wrong: [], sel: null, val: '', ord: [], checked: false, ok: null, title: 'Làm lại câu sai', mode: 'redo', opt: S.opt }; draw(); autoplay(); }
    else if (a === 'again') { const op = S.opt; V.close(); setTimeout(() => V.open(op), 30); }
  });
  document.addEventListener('change', e => { const k = e.target.dataset && e.target.dataset.vxsel; if (!k) return; V.sel[k] = e.target.type === 'checkbox' ? e.target.checked : e.target.value; if (V.cfg.rerender) V.cfg.rerender(); });
  document.addEventListener('input', e => { if (e.target.id === 'vxin' && V.S) V.S.val = e.target.value; });
  window.addEventListener('keydown', e => {
    if (!V.S || !document.getElementById('vxo')) return; const S = V.S; e.stopPropagation();
    if (e.key === 'Escape') { V.close(); return; }
    if (S.i >= S.qs.length) return; const q = S.qs[S.i];
    if (e.key === 'Enter') { e.preventDefault(); S.checked ? next() : check(); return; }
    if (e.target.id === 'vxin') return;
    if (q.type === 'mcq' && !S.checked && /^[1-9]$/.test(e.key) && +e.key <= q.o.length) { S.sel = +e.key - 1; draw(); }
  }, true);

  function injectCss() {
    if (document.getElementById('vxcss')) return; const s = document.createElement('style'); s.id = 'vxcss';
    s.textContent = `.vxo,.vxp{--vb:#eef6ff;--vs:#fff;--vs2:#f4f9ff;--vt:#14284b;--vm:#5d7392;--vl:#dbe9f8;--vp:#2f8df5;--vg:#10b981;--vgs:#e7f8f1;--vr:#ef4444;--vrs:#fdecec}
.vx-zh.vxo,.vxp.vx-zh{--vb:#fff6f3;--vs:#fff;--vs2:#fff1ee;--vt:#4a1a1d;--vm:#8a5c5f;--vl:#f4d6d2;--vp:#e5484d;--vg:#16a34a;--vgs:#e7f7ec;--vr:#dc2626;--vrs:#fdeceb}
:root[data-theme=dark] .vxo,:root[data-theme=dark] .vxp{--vb:#0a1626;--vs:#122137;--vs2:#172a45;--vt:#e6f0fb;--vm:#92a9c6;--vl:#22395a;--vp:#5eb0ff;--vg:#34d399;--vgs:#13322a;--vr:#f87171;--vrs:#3b1b22}
:root[data-theme=dark] .vx-zh.vxo,:root[data-theme=dark] .vxp.vx-zh{--vb:#1d0f12;--vs:#2a1519;--vs2:#34191e;--vt:#ffe9e6;--vm:#d0a4a1;--vl:#4a2a2e;--vp:#ff7a7f;--vgs:#12301d;--vrs:#3d1518}
.vxo{position:fixed;inset:0;z-index:9999;background:var(--vb);color:var(--vt);overflow:auto;-webkit-overflow-scrolling:touch}
.vx-w{max-width:720px;margin:0 auto;padding:14px 14px 60px}.vx-top{display:flex;align-items:center;gap:10px;margin-bottom:8px}.vx-sp{flex:1}
.vx-bar{height:8px;border-radius:99px;background:var(--vs2);border:1px solid var(--vl);overflow:hidden;margin-bottom:12px}.vx-bar i{display:block;height:100%;background:var(--vp);transition:width .3s}
.vx-card,.vxp{background:var(--vs);border:1px solid var(--vl);border-radius:16px;padding:16px;margin-bottom:12px;color:var(--vt)}
.vxp{margin-top:8px}.vx-mut{color:var(--vm)}.vx-sm{font-size:13px}.vx-row{display:flex;flex-wrap:wrap;gap:10px;align-items:center}
.vx-kind{display:inline-block;font-size:12px;font-weight:700;color:var(--vp);background:var(--vs2);border:1px solid var(--vl);border-radius:99px;padding:2px 10px;margin-bottom:8px}
.vx-p{font-weight:600;margin-bottom:6px}.vx-big{font-size:26px;font-weight:700;margin:6px 0 10px;line-height:1.4;word-break:break-word}.vx-cn{font-family:"Noto Sans SC","PingFang SC","Microsoft YaHei",sans-serif}
.vx-opts{display:grid;gap:8px}.vx-opt{text-align:left;font:inherit;color:inherit;background:var(--vs2);border:2px solid var(--vl);border-radius:12px;padding:11px 13px;cursor:pointer}.vx-opt:hover:not(:disabled){border-color:var(--vp)}.vx-opt.sel{border-color:var(--vp)}.vx-opt.right{border-color:var(--vg);background:var(--vgs)}.vx-opt.wrong{border-color:var(--vr);background:var(--vrs)}
kbd{font:600 11px monospace;background:var(--vs);border:1px solid var(--vl);border-radius:5px;padding:0 5px;color:var(--vm);margin-right:4px}
.vx-in{width:100%;font:inherit;font-size:18px;padding:11px 13px;border:2px solid var(--vl);border-radius:12px;background:var(--vs2);color:var(--vt)}.vx-in:focus{outline:0;border-color:var(--vp)}
.vx-btn{font:inherit;font-weight:600;border:1px solid var(--vl);background:var(--vs);color:var(--vt);border-radius:12px;padding:9px 16px;cursor:pointer}.vx-btn.pri{background:var(--vp);border-color:var(--vp);color:#fff}.vx-btn.sm{padding:4px 11px;font-size:13px}.vx-btn.big{padding:12px 22px;font-size:16px}
.vx-ico{border:0;background:var(--vs2);color:var(--vp);width:30px;height:30px;border-radius:50%;cursor:pointer;vertical-align:middle}.vx-ico.big{width:56px;height:56px;font-size:26px}
.vx-fb{margin-top:14px;border-radius:12px;padding:12px 14px;border:1px solid}.vx-fb.ok{background:var(--vgs);border-color:var(--vg)}.vx-fb.bad{background:var(--vrs);border-color:var(--vr)}
.vx-info{background:var(--vs);border:1px solid var(--vl);border-radius:10px;padding:9px 12px;margin-top:9px;line-height:1.55}.vx-ex{margin-top:4px;padding-top:4px;border-top:1px dashed var(--vl)}
.vx-tok{font:inherit;font-size:22px;background:var(--vs2);border:2px solid var(--vl);border-radius:10px;padding:4px 12px;margin:3px;cursor:pointer;color:var(--vt)}
.vx-ordans{min-height:54px;border:2px dashed var(--vl);border-radius:12px;padding:6px;margin:8px 0;font-size:22px}.vx-ordpool{margin-bottom:8px}
.vx-score{font-size:54px;font-weight:800;color:var(--vp)}.vx-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:10px 0}.vx-stat{background:var(--vs2);border:1px solid var(--vl);border-radius:12px;padding:10px;text-align:center}.vx-stat b{display:block;font-size:24px;color:var(--vp)}.vx-stat span{font-size:12.5px;color:var(--vm)}
.vx-tb{border-collapse:collapse;width:100%;font-size:14px}.vx-tb th,.vx-tb td{border:1px solid var(--vl);padding:6px 9px;text-align:left}.vx-tb th{background:var(--vs2)}
.vxp select{font:inherit;padding:5px 8px;border-radius:8px;border:1px solid var(--vl);background:var(--vs2);color:var(--vt)}.vxp label{display:inline-flex;gap:6px;align-items:center}`;
    document.head.appendChild(s);
  }
})();
