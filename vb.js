'use strict';
/* vb.js (v113): bài tập cho chủ đề từ vựng, chấm từng câu, chỉ cần chạm.
   - mem:   "Trắc nghiệm nhớ từ": mỗi bài 8 từ, mỗi từ gặp lại 3 lần theo 3 kiểu hỏi khác nhau (v114).
   - build: "Đặt câu": đọc nghĩa tiếng Việt, ghép các ô từ thành câu tiếng Anh (mọi chủ đề).
   - part:  "Chọn tiểu từ đúng": in, out, on, off, up… (chủ đề Cụm động từ).
   - fill:  "Điền từ vào câu" (các chủ đề từ vựng còn lại).
   Câu lấy từ kho câu luyện riêng (xsen.js, w.xs), sau đó tới câu trên thẻ. Chia thành bài 10 câu cố định.
   Điểm cao nhất nằm ở S.gmRes['vb-' + chủ đề]['b0' | 'p0' | 'f0'…] nên tự đồng bộ giữa các máy. Nạp TRƯỚC topic.js. */
(function () {
  if (typeof S === 'undefined' || typeof ACT === 'undefined') return;
  const N = 10, PV = /^pv-/, CO = /^co-/;
  const H = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const rx = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1));[a[i], a[j]] = [a[j], a[i]]; } return a; };
  const nz = s => String(s).toLowerCase().replace(/[’‘]/g, "'").replace(/\s+/g, ' ').trim();
  const hash = s => { let h = 7; for (const c of s) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; };

  /* ---------- tách được: "verb + tiểu từ + tân ngữ" = "verb + tân ngữ + tiểu từ" ----------
     Số = số từ của tân ngữ đứng sau cụm. Dấu * = câu trên thẻ. */
  const MOVE = { 'plug in': 2, 'fill in': 3, 'hand in': 2, 'cut out': 3, 'leave out': 3, 'cross out': 3, 'give out': 3, 'point out': 2, 'sort out': 3, 'try out': 2, 'turn off': 2, 'leave on': 3, 'try on': 2, 'call off': 2, 'put off': 2, 'take off': 2, 'rip off': 1, 'show off': 2, 'tell off': 2, 'lay off': 1, 'put up': 2, 'pick up': 2, 'bring up': 1, 'clear up': 2, 'give up': 1, 'blow up': 2, 'look up': 2, 'hold up': 1, 'mix up': 2, 'take down': 2, 'put down': 2, 'write down': 2, 'blow away': 2, 'give away': 3, 'put away': 2, 'put back': 2, 'pay back': 2, 'hold back': 2, 'set back': 2, 'tidy up': 3, 'check out': 3,
    'put on*': 2, 'set up*': 2, 'blow up*': 2, 'tear up*': 2, 'look up*': 2, 'turn down*': 2, 'give back*': 2, 'give out*': 2, 'back up*': 2, 'try out*': 3, 'sort out*': 2, 'tidy up*': 2, 'fix up*': 2, 'bring up*': 2, 'switch off*': 2, 'pick out*': 2 };
  /* câu gốc để tân ngữ ở giữa: cách xếp còn lại cũng đúng */
  const ALT = {
    'The old lady was kind enough to take the lost kitten in for the night.': 'The old lady was kind enough to take in the lost kitten for the night.',
    'Plug the charger in before the battery dies.': 'Plug in the charger before the battery dies.',
    "Can you let the cat out? It's scratching the door.": "Can you let out the cat? It's scratching the door.",
    'Who left the TV on all night?': 'Who left on the TV all night?',
    'Can I try this dress on?': 'Can I try on this dress?',
    'My dad took up running when he turned fifty.': 'My dad took running up when he turned fifty.',
    'The police took down his details.': 'The police took his details down.',
    'Put the phone down and listen to me.': 'Put down the phone and listen to me.',
    'The wind blew my umbrella away.': 'The wind blew away my umbrella.',
    'The waiter took away our plates.': 'The waiter took our plates away.',
    'Put your phone away and focus.': 'Put away your phone and focus.',
    'Put the milk back in the fridge.': 'Put back the milk in the fridge.',
    'The storm set the project back by two weeks.': 'The storm set back the project by two weeks.'
  };
  /* tiểu từ KHÔNG được làm đáp án nhiễu vì ghép vào vẫn đúng hoặc gần đúng */
  const PARTS = ['in', 'out', 'on', 'off', 'up', 'down', 'away', 'back', 'over', 'into', 'after', 'through'];
  const MORE = ['for', 'with', 'about', 'across', 'along', 'round', 'forward']; /* chỉ làm đáp án đúng */
  const NO = { 'look forward to': 'back up into down over', 'get along with': 'on away back in', 'bring about': 'back up in', 'come round': 'over in back up down out away on', 'deal with': 'in', 'come across': 'over through', 'get in': 'into out on back', 'dive in': 'into', 'move in': 'out into away back', 'check in': 'out', 'drop in': 'off over', 'join in': 'up', 'plug in': 'into', 'fill in': 'out up', 'take sb in': 'back away out up', 'hand in': 'out over back on', 'break in': 'out', 'stay in': 'up out over', 'walk out': 'off away over on back', 'lock out': 'in up', 'climb out': 'in through up over down back', 'look out': 'up', 'check out': 'in', 'move out': 'in away back', 'go out': 'off back up down over on', 'let sb out': 'in off down', 'eat out': 'in up', 'cut out': 'off down up', 'cross out': 'off through', 'put out': 'down in away', 'blow out': 'up off away over', 'work out': 'in', 'carry out': 'on', 'fall out': 'in down', 'give out': 'away back in up', 'sort out': 'through', 'try out': 'on', 'turn on': 'off up down', 'turn off': 'on down', 'leave on': 'in off out', 'put on': 'away in back', 'go on': 'back', 'carry on': 'off', 'drive on': 'back over off away into up down through', 'try on': 'out', 'get on': 'off in back over', 'hold on': 'back up', 'call off': 'up', 'put off': 'back', 'take off': 'away back down up over', 'be off': 'back away out in up', 'run off': 'away out over back up', 'set off': 'out', 'see off': 'out', 'doze off': '', 'finish off': 'up', 'go off': 'out on down up', 'show off': '', 'get off': 'on in away out down', 'switch off': 'on over', 'pay off': 'back down', 'put up': 'down in back out away', 'pick up': 'out over', 'turn up': 'down on off over back in', 'catch up': '', 'fix up': '', 'bring up': 'back in out over', 'come up': 'back in out down', 'tidy up': 'away', 'clear up': 'away out off', 'wash up': 'off down', 'use up': '', 'blow up': 'out away off', 'tear up': 'off down out away', 'break up': 'down off', 'do up': '', 'look up': 'into over', 'hold up': 'back', 'mix up': '', 'show up': 'off', 'go up': 'down back over', 'take down': 'away off back up out over in', 'put down': 'away back up out', 'lie down': 'back', 'turn down': 'up off on over back', 'knock down': 'over', 'burn down': 'up out', 'slow down': 'up', 'close down': 'up off', 'write down': 'out up in', 'settle down': 'in', 'go down': 'up back', 'drive away': 'off back out up', 'fly away': 'off back out up in', 'blow away': 'off over down up out', 'take away': 'back off out up down in', 'run away': 'off out', 'get away': 'out off back up in', 'keep away': 'off back out', 'give away': 'back out up', 'put away': 'back in down up', 'throw away': 'out off back', 'pass away': 'on', 'be back': 'in off out away up on down over', 'walk back': 'in up down over out on into off away through', 'give back': 'away up in out', 'put back': 'away in down up', 'wave back': '', 'call back': 'in out up off', 'pay back': 'off', 'hold back': 'in off', 'bring back': 'in up out down over', 'set back': '', 'look after': 'over through into', 'look into': 'over after through', 'take after': '', 'run into': 'over', 'get over': 'through', 'think over': 'through', 'turn into': '', 'run over': 'through', 'hang out': 'on up', 'hang on': 'up', 'get through': 'over', 'pick out': 'up off', 'keep up': 'on', 'back up': 'down', 'come up to': 'over back down', 'look up to': 'down', 'look down on': 'up back', 'cut down on': 'back', 'cut back on': 'down', 'look back on': '', 'get back to': '', 'keep up with': '', 'put up with': '', 'come up with': 'over back out in away down', 'get away with': 'back in', 'get out of': 'off', 'run out of': '', 'get on with': '', 'drop out': 'off in', 'leave out': 'off', 'rip off': '', 'tell off': '', 'lay off': '', 'beat up': '', 'cheer up': '', 'save up': '', 'grow up': '', 'end up': '', 'speak up': 'out', 'calm down': '', 'break down': 'up', 'let down': 'off in out', 'give in': 'up out', 'give up': 'in', 'let oneself in': 'out', 'point out': '', 'find out': '', 'figure out': '', 'break out': 'up in', 'stand out': 'up', 'turn out': 'up', 'set up': '', 'take up': 'on', 'make up': '', 'keep on': '', 'count on': '', 'rely on': 'in', 'go through': 'over', 'make out': '' };

  /* ---------- kho câu của một chủ đề ---------- */
  const xs = w => { if (w.xs && w.xs[0] && w.xs[0].vi) return w.xs[0]; const X = window.XSEN && XSEN[nz(w.w)]; return X ? { en: X[0], vi: X[1] } : w.xs && w.xs[0] && w.xs[0].vi ? w.xs[0] : null; };
  const clean = s => s && s.en && s.vi && /^["“A-Z0-9']/.test(s.en) && !/[()=\/]/.test(s.en) && /[.!?]["”']?$/.test(s.en);
  const cnt = s => s.trim().split(/\s+/).length;
  const pool = {};
  function items(t) {
    const key = (t.sid || t.id) + '|' + t.words.length; if (pool[key]) return pool[key];
    const a = [], b = [];
    t.words.forEach(w => { const x = xs(w), c = { en: w.ex, vi: w.exVi }; if (clean(x) && cnt(x.en) >= 4) a.push({ w, en: x.en, vi: x.vi, own: 1 }); if (clean(c) && cnt(c.en) >= 4 && cnt(c.en) <= 13) b.push({ w, en: c.en, vi: c.vi }); });
    const seen = {}; return pool[key] = a.concat(b).filter(q => { const k = nz(q.en); if (seen[k]) return false; seen[k] = 1; return true; });
  }
  /* động từ của cụm có thể đã chia: tìm "dạng của verb" rồi tiểu từ */
  const particle = q => { const ws = nz(q.w.w).split(' ').slice(1), p = ws.find(x => PARTS.includes(x) || MORE.includes(x)); if (!p) return null; const T = q.en.split(/\s+/), hits = T.map((x, i) => nz(x).replace(/[^a-z']/g, '') === p ? i : -1).filter(i => i > 0); return hits.length === 1 ? { p, i: hits[0] } : null; };
  function kindItems(t, k) {
    const all = items(t); if (k === 'build') return all;
    if (k === 'part') return all.filter(q => particle(q));
    return all.filter(q => new RegExp('(^|[^a-z-])' + rx(q.w.w) + '(?![a-z-])', 'i').test(q.en));
  }
  /* Trắc nghiệm nhớ từ: vòng 1 từ → nghĩa, vòng 2 nghĩa → từ, vòng 3 dùng trong câu (hoặc nghe). Vòng nào cũng xáo thứ tự. */
  const exact = q => !!q.en && new RegExp('(^|[^a-z-])' + rx(q.w.w) + '(?![a-z-])', 'i').test(q.en);
  function memLessons(t) {
    const W = t.words.filter(w => w.w && w.vi), out = [], M = 8; if (W.length < 4) return out;
    for (let i = 0; i < W.length; i += M) out.push(W.slice(i, i + M)); if (out.length > 1 && out[out.length - 1].length < 4) out[out.length - 2] = out[out.length - 2].concat(out.pop());
    return out.map(ws => [1, 2, 3].flatMap(r => ws.map(w => { const x = xs(w) || {}, s = [{ w, en: x.en || '', vi: x.vi || '' }, { w, en: w.ex || '', vi: w.exVi || '' }], q = s.find(exact) || (w.ex ? s[1] : s[0]); return { w, en: q.en, vi: q.vi, r }; })));
  }
  function lessons(t, k) { if (k === 'mem') return memLessons(t); const L = kindItems(t, k), out = []; for (let i = 0; i < L.length; i += N) out.push(L.slice(i, i + N)); if (out.length > 1 && out[out.length - 1].length < 4) out[out.length - 2] = out[out.length - 2].concat(out.pop()); return out; }
  const res = t => (S.gmRes && S.gmRes['vb-' + (t.sid || t.id)]) || {};
  const stat = (t, k) => { const n = lessons(t, k).length, r = res(t); let d = 0; for (let i = 0; i < n; i++) if (r[k[0] + i] != null) d++; return { n, d }; };

  /* ---------- tạo câu hỏi ---------- */
  const viClose = (a, b) => { const f = s => nz(s).replace(/\([^)]*\)/g, ' ').split(/[^\p{L}]+/u).filter(x => x.length > 1), A = f(a), B = f(b); if (!A.length || !B.length || A[0] === B[0]) return true; const g = A.slice(1).map((x, i) => A[i] + ' ' + x); return B.slice(1).some((x, i) => g.includes(B[i] + ' ' + x)); };
  const other = (t, q, n) => { const same = (t.all || t.words).filter(w => w !== q.w && !nz(q.en).includes(nz(w.w)) && !nz(w.w).includes(nz(q.w.w)) && !viClose(w.vi, q.w.vi) && !(window.LK && LK.same(w.w, q.w.w))), P = shuf(same.filter(w => w.pos === q.w.pos)), R = shuf(same.filter(w => w.pos !== q.w.pos)); return P.concat(R).slice(0, n); };
  const badParts = q => { const no = (NO[nz(q.w.w)] || '').split(' '), p = particle(q); return p ? PARTS.filter(x => x !== p.p && !no.includes(x)) : []; };
  function answers(q) {
    const T = q.en.trim().split(/\s+/), out = [T.join(' ')], n = MOVE[nz(q.w.w) + (q.own ? '' : '*')], p = n && particle(q);
    if (ALT[out[0]]) out.push(ALT[out[0]]);
    else if (p && p.i + n < T.length - 1 && !/[,;.!?]$/.test(T.slice(p.i, p.i + n + 1).join(' '))) { const U = T.slice(), x = U.splice(p.i, 1)[0]; U.splice(p.i + n, 0, x); out.push(U.join(' ')); }
    return out;
  }
  function make(t, q, k) {
    if (k === 'mem') {
      const ds = []; other(t, q, 12).forEach(w => { if (ds.length < 3 && !ds.some(d => nz(d.w) === nz(w.w) || viClose(d.vi, w.vi))) ds.push(w); });
      const W = shuf([q.w].concat(ds)), hear = q.r === 3 && !exact(q), sent = q.r === 3 && !hear;
      return { q, k, r: q.r, hear, W, o: W.map(w => q.r === 1 || hear ? w.vi : sent ? w.w.toLowerCase() : w.w), a: W.indexOf(q.w), txt: sent ? q.en.replace(new RegExp('(^|[^a-z-])' + rx(q.w.w) + '(?![a-z-])', 'i'), '$1_____') : '' };
    }
    if (k === 'build') {
      const T = q.en.trim().split(/\s+/); let x = '';
      if (PV.test(t.id)) x = shuf(badParts(q))[0] || '';
      else if (CO.test(t.id)) { const c = window.COLLO && COLLO[t.id + '|' + q.w.w]; x = c ? c.d[hash(q.en) % c.d.length] : ''; }
      else { const o = other(t, q, 1)[0]; x = o && !/\s/.test(o.w) ? o.w : ''; }
      if (x && T.some(y => nz(y).replace(/[^a-z']/g, '') === nz(x))) x = '';
      const base = T.concat(x ? [x] : []); let ix = base.map((_, i) => i); for (let i = 0; i < 9; i++) { ix = shuf(ix); if (ix.map(j => base[j]).join(' ') !== base.join(' ')) break; }
      return { q, k, tok: ix.map(j => base[j]), n: T.length, x, ans: answers(q) };
    }
    if (k === 'part') { const p = particle(q), T = q.en.trim().split(/\s+/); T[p.i] = T[p.i].replace(new RegExp(p.p, 'i'), '_____'); const o = shuf([p.p].concat(shuf(badParts(q)).slice(0, 3))); return { q, k, txt: T.join(' '), o, a: o.indexOf(p.p) }; }
    const ds = other(t, q, 3), W = shuf([q.w].concat(ds)); return { q, k, txt: q.en.replace(new RegExp('(^|[^a-z-])' + rx(q.w.w) + '(?![a-z-])', 'i'), '$1_____'), W, o: W.map(w => w.w.toLowerCase()), a: W.indexOf(q.w) };
  }

  /* ---------- màn hình ---------- */
  const NAME = { mem: ['🧠', 'Trắc nghiệm nhớ từ', 'Mỗi lượt 8 từ, mỗi từ gặp lại 3 lần: nhìn từ chọn nghĩa, nhìn nghĩa chọn từ, rồi chọn từ cho câu. Câu sai sẽ hỏi lại đến khi đúng.'], build: ['🧩', 'Đặt câu', 'Đọc nghĩa tiếng Việt, chạm các ô từ để ghép thành câu tiếng Anh. Mỗi câu có thể thừa một ô không dùng đến.'], part: ['🎯', 'Chọn tiểu từ đúng', 'Dựa vào nghĩa của câu, chọn in, out, on, off, up, down… cho đúng cụm động từ.'], fill: ['📝', 'Điền từ vào câu', 'Đọc câu và nghĩa, chọn từ đúng để điền vào chỗ trống.'] };
  const say = t => `<button type="button" class="btn sm ico" data-act="vbSay" data-t="${H(t)}" aria-label="Nghe câu">🔊</button>`;
  const V = () => ui.tp && ui.tp.vb;
  function mark(q, list) { let s = H(q.en); const c = nz(q.w.w); [q.w.w].forEach(p => { const m = q.en.match(new RegExp('(^|[^a-z-])(' + rx(p) + ')(?![a-z-])', 'i')); if (m) s = H(q.en.slice(0, m.index) + m[1]) + '<b class="vb-k">' + H(m[2]) + '</b>' + H(q.en.slice(m.index + m[0].length)); }); return s; }
  function explain(t, c, ok) {
    const q = c.q, w = q.w; const S1 = q.en ? `<div class="vb-ans">${mark(q)} ${say(q.en)}</div><div class="vb-vi">${H(q.vi)}</div>` : '', W1 = `<p><b>${H(w.w)}</b>${w.ipa ? ` <span class="ipa">/${H(w.ipa)}/</span>` : ''}: ${H(w.vi)}</p>`;
    let h = c.k === 'mem' && c.r < 3 ? W1 + S1 : S1 + W1;
    if (c.k === 'build') {
      if (!ok && !V().give) { const pn = s => H(s.replace(/[.,;:!?]+$/, '')), T = c.ans[0].split(' '), U = V().pk.map(i => c.tok[i]), i = T.findIndex((x, j) => x !== U[j]); h += `<p>${i > 0 ? `Bạn đúng ${i} từ đầu. ` : ''}Từ thứ ${i + 1} phải là <b>${pn(T[i])}</b>${U[i] ? `, không phải <b>${pn(U[i])}</b>` : ''}.</p>`; }
      if (c.x) { const cn = window.COLLO && COLLO[t.id + '|' + w.w]; h += `<p>Ô thừa là <b>${H(c.x)}</b>${PV.test(t.id) ? `: cụm này dùng <b>${H((particle(q) || {}).p || '')}</b>` : cn ? `: cụm này đi với <b>${H(cn.a)}</b>` : ''}.</p>`; }
      if (c.ans[1]) h += `<p>Tân ngữ là danh từ có thể đứng trước hoặc sau tiểu từ, nên câu này cũng đúng: <b>${H(c.ans.find(a => a !== c.ans[0]))}</b></p>`;
    }
    if (c.k === 'part') { const base = nz(w.w).split(' ')[0], all = S.topics.filter(x => PV.test(x.id)).flatMap(x => x.words), L = c.o.filter((_, i) => i !== c.a).map(p => { const f = all.find(x => nz(x.w) === base + ' ' + p); return f ? `<li><b>${H(f.w)}</b>: ${H(f.vi)}</li>` : ''; }).join(''); if (L) h += `<p>Các cụm khác nghĩa:</p><ul>${L}</ul>`; }
    if (c.k === 'fill' || c.k === 'mem') h += `<p>Nghĩa các từ còn lại:</p><ul>${c.W.filter(x => x.w !== w.w).map(x => `<li><b>${H(x.w)}</b>: ${H(x.vi)}</li>`).join('')}</ul>`;
    if ((w.coll || []).length) h += `<p class="vb-co">Hay gặp: ${w.coll.map(H).join(' · ')}</p>`;
    return h;
  }
  function body(t, k) {
    const M = NAME[k], v = V(), L = lessons(t, k), r = res(t);
    if (!v || v.k !== k || v.id !== (t.sid || t.id)) {
      if (!L.length) return `<h2 style="margin-top:0">${M[0]} ${M[1]}</h2><p>Chủ đề này chưa có câu phù hợp cho dạng bài này.</p>`;
      const nx = L.findIndex((_, i) => r[k[0] + i] == null);
      return `<h2 style="margin-top:0">${M[0]} ${M[1]}</h2><p>${t.sid ? M[2].replace("Mỗi lượt 8 từ, mỗi", "Mỗi") : M[2]}</p><div class="vb-l">${L.map((x, i) => { const p = r[k[0] + i]; return `<button type="button" data-act="vbOpen" data-k="${k}" data-i="${i}" class="${p != null ? 'done' : i === nx ? 'next' : ''}"><b>${"Lượt"} ${i + 1}</b><span>${p != null ? 'Cao nhất ' + p + '%' : (k === 'mem' ? x.length / 3 + ' từ, ' : '') + x.length + ' câu'}</span></button>`; }).join('')}</div>`;
    }
    const total = v.L.length;
    if (v.end) {
      const p = v.pct; return `<h2 style="margin-top:0">${M[0]} ${M[1]}, ${"lượt"} ${v.i + 1}</h2><div class="vb-end"><b>${p}%</b><span>đúng ngay lần đầu ${total - v.bad.length}/${total} câu</span></div>${v.bad.length ? k === 'mem' ? `<h3>Từ cần xem lại</h3>${[...new Map(v.bad.map(i => [v.L[i].w.w, v.L[i].w])).values()].map(w => `<div class="vb-r"><div><b>${H(w.w)}</b> ${say(w.w)}</div><small>${H(w.vi)}</small></div>`).join('')}` : `<h3>Câu cần xem lại</h3>${v.bad.map(i => `<div class="vb-r"><div>${mark(v.L[i])} ${say(v.L[i].en)}</div><small>${H(v.L[i].vi)}</small></div>`).join('')}` : ''}<div class="row" style="margin-top:14px">${v.i + 1 < L.length ? `<button class="btn pri" data-act="vbOpen" data-k="${k}" data-i="${v.i + 1}">${"Lượt"} tiếp theo</button>` : ''}<button class="btn" data-act="vbOpen" data-k="${k}" data-i="${v.i}">Làm lại</button><button class="btn" data-act="vbExit">Danh sách bài</button></div>`;
    }
    const c = v.c, q = c.q, chk = v.chk, left = v.Q.length, done = total - new Set(v.Q).size;
    let h = `<div class="vb-top"><button type="button" class="btn sm" data-act="vbExit">Thoát</button><span class="bar"><i style="width:${100 * done / total}%"></i></span><b>${done}/${total}</b></div>`;
    if (c.k === 'build') {
      const used = new Set(v.pk);
      h += `<div class="vb-q">${H(q.vi)}</div><p class="vb-h">Dùng: <b>${H(q.w.w)}</b></p><div class="gord-line ${chk ? (v.ok ? 'ok' : 'bad') : ''}">${v.pk.length ? v.pk.map((w, p) => `<button type="button" class="gchip on" data-act="vbUn" data-p="${p}" ${chk ? 'disabled' : ''}>${H(c.tok[w])}</button>`).join('') : '<span class="muted small">Chạm các ô từ bên dưới</span>'}</div>`;
      if (!chk) h += `<div class="gord-bank">${c.tok.map((w, i) => used.has(i) ? `<span class="gchip ghost">${H(w)}</span>` : `<button type="button" class="gchip" data-act="vbPick" data-i="${i}">${H(w)}</button>`).join('')}</div><div class="row vb-b"><button type="button" class="btn pri" data-act="vbCheck" ${v.pk.length < c.n ? 'disabled' : ''}>Kiểm tra</button>${v.pk.length ? '<button type="button" class="btn" data-act="vbClear">Xếp lại</button>' : ''}<button type="button" class="btn" data-act="vbGive">Xem đáp án</button></div>`;
    } else if (c.k === 'mem') {
      const big = c.hear ? `<button type="button" class="btn vb-hear" data-act="vbSay" data-t="${H(q.w.w)}">🔊 Nghe lại</button>` : c.r === 1 ? `${H(q.w.w)} ${say(q.w.w)}` : c.r === 2 ? H(q.w.vi) : H(c.txt);
      h += `<p class="vb-h">${['', 'Từ này nghĩa là gì?', 'Từ tiếng Anh nào có nghĩa này?', c.hear ? 'Nghe rồi chọn nghĩa đúng' : 'Chọn từ đúng cho câu'][c.r]}</p><div class="vb-q">${big}</div>${c.r === 1 && q.w.ipa ? `<p class="vb-h ipa">/${H(q.w.ipa)}/</p>` : c.txt ? `<p class="vb-h">${H(q.vi)}</p>` : ''}<div class="gopts vb-o ${c.r === 1 || c.hear ? 'one' : ''}">${c.o.map((o, i) => `<button type="button" class="gopt ${chk ? (i === c.a ? 'right' : i === v.sel ? 'wrong' : '') : ''}" data-act="vbSel" data-i="${i}" ${chk ? 'disabled' : ''}>${H(o)}</button>`).join('')}</div>`;
    } else h += `<div class="vb-q en">${H(c.txt)}</div><p class="vb-h">${H(q.vi)}</p><div class="gopts vb-o">${c.o.map((o, i) => `<button type="button" class="gopt ${chk ? (i === c.a ? 'right' : i === v.sel ? 'wrong' : '') : ''}" data-act="vbSel" data-i="${i}" ${chk ? 'disabled' : ''}>${H(o)}</button>`).join('')}</div>`;
    if (chk) h += `<div class="vb-fb ${v.ok ? 'ok' : 'bad'}"><b class="vb-v">${v.ok ? 'Đúng rồi!' : 'Chưa đúng'}</b>${explain(t, c, v.ok)}${v.ok ? '' : '<p class="vb-co">Câu này sẽ quay lại ở cuối bài.</p>'}</div><button type="button" class="btn pri big vb-n" data-act="vbNext">${v.ok && left === 1 ? 'Xem kết quả' : 'Câu tiếp theo'}</button>`;
    return h;
  }
  const topic = () => { const t = S.topics.find(t => t.id === (ui.tp && ui.tp.id)); return t && window.LES ? LES.topic(t) : t; };
  const load = v => { v.c = make(topic(), v.L[v.Q[0]], v.k); v.pk = []; v.sel = null; v.chk = false; v.ok = false; v.give = false; };
  /* v121: câu sai ghi vào Sổ lỗi; làm đúng lại thì Sổ lỗi tự tính. Đặt câu: ôn bằng cách chọn câu đúng giữa câu đúng và câu mình đã ghép. */
  function log(ok) {
    if (!window.IELTS || !IELTS.res) return; const v = V(), c = v.c, q = c.q, w = q.w, t = topic();
    const exp = `${w.w}${w.ipa ? ' /' + w.ipa + '/' : ''}: ${String(w.vi).replace(/[.\s]+$/, '')}.${q.en ? ' ' + q.en + (q.vi ? ' (' + q.vi + ')' : '') : ''}`;
    let it, user = v.sel;
    if (c.k === 'build') {
      const mine = v.pk.map(i => c.tok[i]).join(' ');
      if (!v.give && !ok) { const o = hash(q.en) % 2 ? [c.ans[0], mine] : [mine, c.ans[0]]; it = { t: 'mcq', q: 'Câu nào đúng với nghĩa: ' + q.vi, o, a: o.indexOf(c.ans[0]) }; user = o.indexOf(mine); }
      else if (exact(q)) { it = { t: 'fill', q: q.en.replace(new RegExp('(^|[^a-z-])' + rx(w.w) + '(?![a-z-])', 'i'), '$1_____') + ' (' + q.vi + ')', a: [w.w] }; user = ok ? w.w : '(xem đáp án)'; }
      else { it = { t: 'fill', q: 'Từ tiếng Anh có nghĩa: ' + w.vi, a: [w.w] }; user = ok ? w.w : '(xem đáp án)'; }
    } else {
      const s = c.k === 'mem' && c.r === 1 ? `“${w.w}” nghĩa là gì?` : c.k === 'mem' && (c.r === 2 || c.hear) ? 'Từ tiếng Anh nào có nghĩa: ' + w.vi : c.txt + ' (' + q.vi + ')';
      it = { t: 'mcq', q: s, o: c.hear ? c.W.map(x => x.w) : c.o, a: c.a };
    }
    it.exp = exp;
    IELTS.res({ id: 'vb' + hash([t.id, c.k, c.r || '', w.w, q.en].join('|')).toString(36), src: 'vx', ref: t.id + '|' + w.w, cat: { build: 'Đặt câu', part: 'Cụm động từ' }[c.k] || 'Từ vựng', skill: 'Từ vựng' }, it, user, ok); save();
  }
  const grade = ok => { const v = V(), i = v.Q[0]; v.chk = true; v.ok = ok; try { log(ok); } catch (e) { console.error(e); } if (!ok && !v.bad.includes(i)) v.bad.push(i); try { bump('skill'); } catch (e) { } keep(); if (ok) try { speak(v.k === 'mem' ? v.c.q.w.w : v.c.q.en); } catch (e) { } };
  const keep = () => { const y = window.scrollY; render(); window.scrollTo(0, y); };
  const top = () => { render(); const e = document.querySelector('.vb-top,.vb-end'); if (e) window.scrollTo(0, Math.max(0, e.getBoundingClientRect().top + window.scrollY - 90)); };
  /* vòng 1 và câu nghe: đọc từ ngay khi câu hiện ra */
  const cue = v => { if (v.k === 'mem' && (v.c.r === 1 || v.c.hear)) try { speak(v.c.q.w.w); } catch (e) { } };
  Object.assign(ACT, {
    vbOpen: el => { const t = topic(), k = el.dataset.k, i = +el.dataset.i, L = lessons(t, k)[i]; if (!L) return; const v = ui.tp.vb = { id: t.sid || t.id, k, i, L, Q: k === 'mem' ? [1, 2, 3].flatMap(r => shuf(L.map((_, j) => j).filter(j => L[j].r === r))) : shuf(L.map((_, j) => j)), bad: [] }; load(v); top(); cue(v); },
    vbExit: () => { ui.tp.vb = null; render(); },
    vbSay: el => { try { speak(el.dataset.t); } catch (e) { } },
    vbPick: el => { const v = V(), i = +el.dataset.i; if (!v || v.chk || v.pk.includes(i)) return; v.pk.push(i); keep(); },
    vbUn: el => { const v = V(); if (!v || v.chk) return; v.pk.splice(+el.dataset.p, 1); keep(); },
    vbClear: () => { V().pk = []; keep(); },
    vbCheck: () => { const v = V(); if (!v || v.chk) return; const s = nz(v.pk.map(i => v.c.tok[i]).join(' ')); grade(v.c.ans.some(a => nz(a) === s)); },
    vbGive: () => { const v = V(); if (v && !v.chk) { v.give = true; grade(false); } },
    vbSel: el => { const v = V(); if (!v || v.chk) return; v.sel = +el.dataset.i; grade(v.sel === v.c.a); },
    vbNext: () => {
      const v = V(); if (!v || !v.chk) return; const i = v.Q.shift(); if (!v.ok) v.Q.push(i);
      if (v.Q.length) { load(v); top(); return cue(v); }
      v.end = true; v.pct = Math.round(100 * (v.L.length - v.bad.length) / v.L.length); const id = 'vb-' + v.id, R = S.gmRes = S.gmRes || {}, r = R[id] = R[id] || {}, k = v.k[0] + v.i; r[k] = Math.max(r[k] || 0, v.pct); save(); top();
    }
  });
  const css = document.createElement('style');
  css.textContent = `.vb-l{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:12px;margin:14px 0}.vb-l button{display:grid;gap:2px;text-align:left;font:inherit;color:var(--text);background:var(--surface2);border:0;border-radius:20px;padding:13px 16px;cursor:pointer;box-shadow:0 4px 0 var(--line)}.vb-l b{font:700 17px/1.3 var(--serif)}.vb-l span{font-size:14px;color:var(--muted)}.vb-l .done{background:var(--go-soft)}.vb-l .done span{color:var(--go)}.vb-l .next{background:var(--t2)}.vb-l .next span{color:var(--text)}
.vb-top{display:flex;align-items:center;gap:12px;margin-bottom:16px}.vb-top .bar{flex:1;overflow:hidden}.vb-top .bar i{display:block;height:100%}.vb-q{font:700 21px/1.45 var(--serif);margin:0 0 6px}.vb-h{margin:0 0 14px;color:var(--muted)}.vb-h b{color:var(--text)}
.vb-b{margin-top:16px}.vb-o{display:grid;grid-template-columns:1fr 1fr;gap:12px}.vb-o .gopt{font:700 17px/1.3 var(--font);text-align:left;color:var(--text);margin:0}@media(max-width:480px){.vb-o:has(.gopt:nth-child(4)){gap:10px}}
.vb-o.one{grid-template-columns:1fr}.vb-hear{font-size:18px!important}.vb-fb{border-radius:22px;padding:15px 18px;margin:16px 0;line-height:1.6}.vb-fb.ok{background:var(--go-soft)}.vb-fb.bad{background:var(--bad-soft)}.vb-fb p,.vb-fb ul{margin:8px 0 0}.vb-fb ul{padding-left:20px}.vb-v{font:700 18px/1.3 var(--serif)}.vb-fb.ok .vb-v{color:var(--go)}.vb-fb.bad .vb-v{color:var(--bad)}.vb-ans{font-size:18.5px;margin-top:8px}.vb-k{text-decoration:underline;text-decoration-thickness:3px;text-underline-offset:4px;text-decoration-color:#58b447}.vb-ans .btn,.vb-r .btn{padding:2px 9px!important;min-height:32px;vertical-align:middle}.vb-n{width:100%;justify-content:center}
.vb-end{display:grid;justify-items:center;background:var(--t1);border-radius:24px;padding:20px;margin:12px 0}.vb-end b{font:800 44px/1.1 var(--serif)}.vb-r{padding:10px 0;border-top:2px dotted var(--line)}.vb-r small{color:var(--muted);font-size:15px}`;
  document.head.appendChild(css);
  window.VB = { body, stat, items, lessons, make, NAME, answers, particle, badParts };
})();
