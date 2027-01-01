'use strict';
/* trail.js (v124): con đường bài học của từng chủ đề từ vựng, dùng chung cho web Anh và web Trung.
   - Chạm vào chủ đề → con đường, mỗi chặng là một bài khoảng 10 từ (chia theo thứ tự sẵn có, không khóa bài nào).
   - Chạm vào bài → danh sách từ dạng thẻ: nghe, che nghĩa để tự kiểm tra, học từ mới hoặc ôn đúng các từ của bài đó.
   Chỉ đọc mức nhớ có sẵn (SRS), không lưu thêm dữ liệu học. Bảng chức năng cũ (TG.open) vẫn mở được bằng nút "Tất cả chức năng".
   Màn: ui.view = 'trail', ui.tr = { id: chủ đề, i: số bài hoặc null }. Nạp SAU tiles.js, fcr.js, goal-en.js, TRƯỚC keep.js và back.js. */
(function () {
  if (!window.TG || !window.TART || typeof VIEWS === 'undefined') return;
  const D = document, ZH = D.documentElement.dataset.app === 'zh', cn = ZH ? ' cn' : '';
  const H = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const LAB = { n: 'Mới', l: 'Đang học', d: 'Cần ôn', k: 'Đã nhớ' };
  const find = id => (ZH ? S.lessons : S.topics).find(x => x.id === id);
  const listOf = t => ZH ? t.vocab : t.words;
  const srs = (t, w) => ZH ? card(cid(t, w)) : (w.srs || {}).r;
  const stt = (t, w) => ZH ? stOf(srs(t, w)) : midW(srs(t, w)) ? 'l' : wSt(w);
  const fresh = (t, w) => ZH ? notYet(srs(t, w)) : notYet(w);
  const name = t => ZH ? 'Buổi ' + t.no + ' · ' + (t.viTitle || t.title) : String(t.name).replace(/^(Collocation|Cụm động từ) · /, '');
  const kind = t => ZH ? t.title : /^co-/.test(t.id) ? 'Collocation' : /^pv-/.test(t.id) ? 'Cụm động từ' : /^rd-/.test(t.id) ? 'Từ vựng IELTS' : 'Từ vựng';
  /* chia đều: 33 từ thành 3 bài 11 từ, không để bài cuối chỉ có 1, 2 từ */
  function parts(t) { const ws = listOf(t), n = TG.nl(ws.length), out = []; for (let i = 0; i < n; i++) out.push(ws.slice(Math.round(i * ws.length / n), Math.round((i + 1) * ws.length / n))); return out; }
  const dueOf = (t, ws) => { if (ZH) return ws.filter(w => needRev(srs(t, w)) && !fresh(t, w)); const q = cardQueue(t.id).due.map(c => c.w); return ws.filter(w => q.includes(w) && !fresh(t, w)); };
  const left = (t, ws) => ws.filter(w => fresh(t, w));
  const stop = () => { try { ZH ? stopSay() : stopSpeak(); } catch (e) { } };

  /* ---------- v128: phạm vi luyện tập theo bài ----------
     ui.les = { id: chủ đề, i: số bài, null = cả chủ đề }. Chưa chọn thì lấy bài xa nhất đã có từ học. */
  const objOf = x => typeof x === 'string' ? find(x) : x;
  const LES = window.LES = {
    at: () => null, /* v139: luyện tập luôn lấy từ của cả chủ đề, không chia theo bài nhỏ. Thẻ từ mới vẫn học theo từng bài. */
    words: x => { const t = objOf(x), i = LES.at(t); return i == null ? listOf(t) : parts(t)[i]; },
    sid: x => { const t = objOf(x), i = LES.at(t); return i == null ? t.id : t.id + '#' + (i + 1); },
    keys: (id, i) => { const t = find(id), ws = t && parts(t)[i]; return (ws || []).map(w => ZH ? cid(t, w) : t.id + '|' + w.w); },
    topic: t => { const i = LES.at(t); return i == null ? t : Object.assign({}, t, { words: parts(t)[i], all: t.words, sid: t.id + '#' + (i + 1) }); },
    set: (id, i) => { ui.les = { id, i }; },
    prog: x => { const t = objOf(x), n = listOf(t).length; return { n, k: n - left(t, listOf(t)).length }; }, bar: () => '', bar0: (x, none) => { const t = objOf(x), P = t ? parts(t) : []; if (P.length < 2) return ''; const a = LES.at(t), b = (i, s, n) => `<button type="button" data-les="${i == null ? 'all' : i}" data-id="${H(t.id)}" aria-pressed="${!none && a === i}">${s}<small>${n} từ</small></button>`; return `<div class="lesb" role="group" aria-label="Luyện từ của bài nào">${P.map((ws, i) => b(i, 'Bài ' + (i + 1), ws.length)).join('')}${b(null, ZH ? 'Cả buổi' : 'Cả chủ đề', listOf(t).length)}</div>`; }
  };
  D.addEventListener('click', e => {
    const b = e.target.closest && e.target.closest('[data-les]'); if (!b) return; stop(); LES.set(b.dataset.id, b.dataset.les === 'all' ? null : +b.dataset.les);
    if (ZH) { ui.mt = ui.ln = null; [ui.vo, ui.mo, ui.lo, ui.wo].forEach(o => { if (o) o.scope = 'cur'; }); } else if (ui.tp) ui.tp.m = ui.tp.c = ui.tp.z = ui.tp.vb = null;
    const y = window.scrollY; render(); window.scrollTo(0, y); const n = D.querySelector('.lesb [aria-pressed=true]'); if (n) n.focus({ preventScroll: true });
  });

  /* ---------- hình trang trí dọc đường (tự vẽ) ---------- */
  const tree = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-3 0h6v9h-6z" fill="#8a5a3c"/><path d="M0-46l17 26H-17z" fill="#2f7f86"/><path d="M0-34l22 34H-22z" fill="#25697a"/><path class="sn" d="M0-46l10 15q-5 4-10 0-5 4-10 0z" fill="#fff"/></g>`;
  const cloud = (x, y) => `<g fill="#fff" fill-opacity=".8"><circle cx="${x}" cy="${y}" r="13"/><circle cx="${x + 16}" cy="${y - 6}" r="16"/><circle cx="${x + 33}" cy="${y}" r="12"/></g>`;
  const wrap = s => `<svg viewBox="0 0 140 130" aria-hidden="true">${s}</svg>`;
  const ground = '<ellipse cx="70" cy="112" rx="66" ry="13" class="gr"/>';
  const DECO = [
    wrap(cloud(20, 26) + ground + tree(38, 106, 1) + tree(74, 110, 1.3) + tree(108, 107, .85)),
    wrap(cloud(76, 22) + ground + tree(112, 104, 1) + '<path d="M34 70h52v40H34z" fill="#f58f78"/><path d="M26 72l34-30 34 30z" fill="#1f5c8f"/><path class="sn" d="M26 72l34-30 34 30-9 0-25-20-25 20z" fill="#fff"/><path d="M52 86h16v24H52z" fill="#8a5a3c"/><path d="M72 80h9v10h-9z" fill="#ffe08a"/><path d="M39 80h9v10h-9z" fill="#ffe08a"/>'),
    wrap(ground + tree(116, 104, .8) + '<g class="sn"><circle cx="60" cy="92" r="21" fill="#fff"/><circle cx="60" cy="60" r="15" fill="#fff"/><path d="M47 48h26v5H47zM51 34h18v14H51z" fill="#1f5c8f"/><path d="M60 60l14 4-14 3z" fill="#f58f3c"/><circle cx="55" cy="57" r="2" fill="#22384e"/><circle cx="65" cy="57" r="2" fill="#22384e"/><path d="M46 71q14 8 28 0l1 6q-15 8-30 0z" fill="#d8443c"/></g><g class="fl"><path d="M44 106V80M64 108V70M84 106V84" stroke="#3f8f3a" stroke-width="4"/><circle cx="44" cy="76" r="10" fill="#f58f78"/><circle cx="64" cy="66" r="12" fill="#ffc94d"/><circle cx="84" cy="80" r="9" fill="#a585e0"/><circle cx="44" cy="76" r="4" fill="#fff"/><circle cx="64" cy="66" r="5" fill="#fff"/><circle cx="84" cy="80" r="3.5" fill="#fff"/></g>'),
    wrap(cloud(14, 30) + ground + '<path d="M56 42h28l6 68H50z" fill="#fff"/><path d="M55 56h30l1.500 14H53.500zM52 86h36l1.400 14H50.600z" fill="#f58f78"/><path d="M52 30h36v13H52z" fill="#ffe08a"/><path d="M48 31l22-18 22 18z" fill="#1f5c8f"/>' + tree(112, 107, .8))
  ];
  const hero = () => 'winter/' + (ZH ? 'panda' : 'fox') + '.svg';

  /* ---------- màn 1: con đường ---------- */
  const STEP = 206, TOP = 104, XL = 26, XR = 74;
  /* v129: hạ trùm ở một Bài thì Bài đó có vương miện */
  const gid = (t, i) => parts(t).length > 1 ? t.id + '#' + (i + 1) : t.id, won = (t, i) => !!(window.GK && GK.won && GK.won(gid(t, i)));
  function road(t) {
    const P = parts(t), L = P.map(ws => ({ ws, k: ws.length - left(t, ws).length })), cur = L.findIndex(x => x.k < x.ws.length), all = listOf(t), due = dueOf(t, all).length;
    const o = fcCnt(ZH ? t.id : t), n = L.length, hh = TOP + n * STEP + 96, X = i => i % 2 ? XR : XL, Y = i => TOP + i * STEP;
    let d = `M${XL} 0V${Y(0)}`; for (let i = 1; i < n; i++) d += `C${X(i - 1)} ${Y(i - 1) + 118} ${X(i)} ${Y(i) - 118} ${X(i)} ${Y(i)}`; d += `C${X(n - 1)} ${Y(n - 1) + 120} 50 ${hh - 190} 50 ${hh - 70}`;
    const nodes = L.map((x, i) => {
      const done = x.k === x.ws.length, on = i === cur, dn = done ? dueOf(t, x.ws).length : 0;
      return `<button type="button" class="tln ${done ? 'ok' : on ? 'on' : ''}" style="left:${X(i)}%;top:${Y(i)}px" data-tl="les" data-i="${i}">${won(t, i) ? '<i class="tlc" title="Đã hạ trùm">👑</i>' : ''}<i class="tli" aria-hidden="true">${done ? '✓' : on ? '▶' : i + 1}</i>${TART.svg(t.id)}<b>Bài ${i + 1}</b><small>${x.ws.length} từ${dn ? ' · <u>ôn ' + dn + '</u>' : ''}</small><span class="tlp">${done ? '★' : '☆'} ${x.k}/${x.ws.length}</span></button>` +
        `<div class="tld${on ? ' me' : ''}" style="left:${i % 2 ? XL : XR}%;top:${Y(i) + 22}px">${on ? `<span>${x.k ? 'Học tiếp ở đây nhé!' : i ? 'Tới bài này rồi!' : 'Bắt đầu từ đây nhé!'}</span>${window.ZART && ZART.info(t.id).tp ? ZART.svg(t.id) : `<img src="${hero()}" alt="">`}` : DECO[i % DECO.length]}</div>`;
    }).join('');
    const id = H(t.id), tid = (ZH ? 'data-lid="' : 'data-tid="') + id + '"';
    const go = cur >= 0 ? `<button type="button" class="btn pri big" data-tl="new" data-i="${cur}">▶ Học Bài ${cur + 1} (${L[cur].ws.length - L[cur].k} từ mới)</button>` : '';
    const rv = due ? `<button type="button" class="btn ${go ? '' : 'pri '}big" data-tl="rev">🔁 Ôn ${due} từ</button>` : '';
    const quick = ZH ? `<button type="button" class="btn sm" data-go="game" ${tid}>🎯 Luyện tập</button><button type="button" class="btn sm" data-go="read" ${tid}>📖 Bài đọc</button>`
      : `<button type="button" class="btn sm" data-tl="game">🎯 Luyện tập</button><button type="button" class="btn sm" data-tl="read">📖 Bài đọc</button>`;
    return `<div class="tl"><button type="button" class="btn sm tlb" data-tl="out">← Tất cả ${ZH ? 'các buổi' : 'chủ đề'}</button>
      <div class="tlh">${TART.svg(t.id)}<div><small class="${ZH ? 'cn' : ''}">${H(kind(t))}</small><h1>${H(name(t))}</h1><p><span>${all.length} từ</span><span>${n} bài</span>${window.GK && GK.won && GK.won(t.id) ? '<span>👑 Đã hạ trùm</span>' : ''}${TG.badge(TG.pct(all.map(w => srs(t, w))))}</p></div></div>
      ${fcLine(o)}<div class="tla">${go}${rv}</div><div class="tlq">${quick}<button type="button" class="btn sm" data-tl="sheet">☰ Tất cả chức năng</button></div>${window.ZOO ? ZOO.card(t.id) : ''}
      <div class="tlm" style="height:${hh}px"><svg class="tlr" viewBox="0 0 100 ${hh}" preserveAspectRatio="none" aria-hidden="true"><path class="h1" d="M0 ${hh * .3}Q30 ${hh * .3 - 70} 60 ${hh * .3}T100 ${hh * .3 - 20}V${hh}H0z"/><path class="h2" d="M0 ${hh * .66}Q40 ${hh * .66 - 80} 70 ${hh * .66}T100 ${hh * .66 - 30}V${hh}H0z"/><path class="r1" d="${d}"/><path class="r2" d="${d}"/></svg>${nodes}
        <div class="tle" style="top:${hh - 62}px">${cur < 0 ? '🎉 Đã học hết ' + all.length + ' từ' : '🏁 Đích: ' + all.length + ' từ'}</div></div></div>`;
  }

  /* ---------- màn 2: danh sách từ của một bài ---------- */
  function wordCard(t, w) {
    const s = stt(t, w), big = ZH ? w.h : w.w, ph = ZH ? w.p : w.ipa ? '/' + w.ipa + '/' : '', say = x => ZH ? `data-say="${H(x)}"` : `data-act="say" data-t="${H(x)}"`;
    const ex = (ZH ? [w.ex].concat(w.xs || []).filter(Boolean).map(e => [e.h, e.p, e.vi]) : (w.ex ? [[w.ex, '', w.exVi]] : []).concat((w.xs || []).map(e => [e.en, '', e.vi])));
    const more = ex.map(e => `<div class="tlx"><p class="${ZH ? 'cn' : ''}">${H(e[0])} <button type="button" class="ico" ${say(e[0])} aria-label="Nghe câu ví dụ">🔊</button></p>${e[1] ? `<small>${H(e[1])}</small>` : ''}<small>${H(e[2])}</small></div>`).join('') +
      (!ZH && w.def ? `<p class="tlc"><b>Định nghĩa:</b> ${H(w.def)}</p>` : '') + (!ZH && w.coll && w.coll.length ? `<p class="tlc"><b>${w.pos === 'cụm từ' ? 'Lưu ý' : 'Cụm hay gặp'}:</b> ${w.coll.map(H).join(' · ')}</p>` : '') + (ZH && w.note ? `<p class="tlc"><b>Lưu ý:</b> ${H(w.note)}</p>` : '');
    return `<div class="tlw ${s}"><div class="tl1"><div><b class="tlt${cn}">${H(big)}</b><span class="tls">${H(ph)}</span></div><button type="button" class="ico" ${say(big)} aria-label="Nghe từ ${H(big)}">🔊</button></div>
      <button type="button" class="tlv" data-tl="show">👀 Chạm để xem nghĩa</button><p class="tlg"><b>${H(ZH ? w.m : w.vi)}</b>${w.pos ? ` <i>${H(w.pos)}</i>` : ''}</p>
      <div class="tl2"><span class="tlk ${s}">${LAB[s]}</span>${more ? `<details><summary>Ví dụ</summary>${more}</details>` : ''}</div></div>`;
  }
  function lesson(t, i) {
    const P = parts(t), ws = P[i], nw = left(t, ws).length, due = dueOf(t, ws).length, kn = ws.length - nw;
    const nav = (j, s) => P[j] ? `<button type="button" class="btn sm" data-tl="les" data-i="${j}">${s}</button>` : '';
    return `<div class="tl"><button type="button" class="btn sm tlb" data-tl="road">← Con đường bài học</button>
      <div class="tlh sm">${TART.svg(t.id)}<div><small>${H(name(t))}</small><h1>Bài ${i + 1}<em>/${P.length}</em></h1><p><span>${ws.length} từ</span><span>★ Đã học ${kn}/${ws.length}</span></p></div></div>
      <div class="tla">${nw ? `<button type="button" class="btn pri big" data-tl="new" data-i="${i}">▶ Học ${nw} từ mới</button>` : ''}${due ? `<button type="button" class="btn ${nw ? '' : 'pri '}big" data-tl="rev" data-i="${i}">🔁 Ôn ${due} từ</button>` : kn ? `<button type="button" class="btn ${nw ? '' : 'pri '}big" data-tl="prac" data-i="${i}">🔁 Ôn lại ${kn} từ đã học</button>` : ''}</div>
      <div class="tlq"><button type="button" class="btn sm" data-tl="hide" aria-pressed="${!!ui.tr.hide}">${ui.tr.hide ? '👁 Hiện nghĩa' : '🙈 Che nghĩa'}</button>${nav(i - 1, '← Bài ' + i)}${nav(i + 1, 'Bài ' + (i + 2) + ' →')}</div>
      ${P.length > 1 && left(t, listOf(t)).length ? `<p class="tlz">Học hết ${P.length} bài rồi luyện tập một thể cho cả ${ZH ? 'buổi' : 'chủ đề'}.</p>` : `<button type="button" class="btn pri big tlz" data-tl="play">🎯 Luyện tập cả ${ZH ? 'buổi' : 'chủ đề'}</button>`}
      <div class="tll${ui.tr.hide ? ' cov' : ''}">${ws.map(w => wordCard(t, w)).join('')}</div></div>`;
  }
  const HOME = ZH ? 'cards' : 'home';
  VIEWS.trail = () => {
    const t = ui.tr && find(ui.tr.id); if (!t || !listOf(t).length) { ui.view = HOME; return VIEWS[HOME](''); }
    if (ZH) ui.lid = t.id; const i = ui.tr.i; return i != null && parts(t)[i] ? lesson(t, i) : road(t);
  };

  /* ---------- mở màn, bắt đầu học ---------- */
  function show(id, i, keep) { stop(); ui.tr = { id, i: i == null ? null : +i, hide: !!(ui.tr && ui.tr.hide) }; if (i != null) LES.set(id, +i); ui.cs = null; if (!ZH) ui.pr = null; ui.view = 'trail'; render(); if (!keep) window.scrollTo(0, 0); }
  function study(a, i) {
    const t = find(ui.tr.id), all = i == null, ws = all ? listOf(t) : parts(t)[i], tl = { id: t.id, i: all ? null : i };
    if (ZH) {
      const ids = x => x.map(w => cid(t, w)); ui.lid = t.id;
      if (a === 'new') { const f = left(t, ws), q = ids(f.filter(w => midC(srs(t, w))).concat(f.filter(w => !midC(srs(t, w))))); if (!q.length) return; openSess('new', q, q.slice(), t.id); }
      else if (a === 'rev') { const d = dueOf(t, ws); if (!d.length) return; openSess('rev', ids(d), shuffle(ids(d.filter(w => srs(t, w).st !== 'L'))), t.id); }
      else { stop(); ui.view = 'cards'; ui.cs = { prac: true, plid: t.id, pool: shuffle(ids(ws.filter(w => srs(t, w).b > 0))), done: 0, miss: 0, flip: false, started: true, cur: null, force: null }; render(); window.scrollTo(0, 0); }
      if (ui.cs) ui.cs.tl = tl; return;
    }
    if (a === 'new') enNew(t.id, ws);
    else if (a === 'rev') { const q = cardQueue(t.id), queue = q.due.filter(c => ws.includes(c.w)); if (!queue.length) return; ui.pr = null; ui.tid = t.id; ui.cs = { queue, i: 0, flipped: false, res: null, val: '', n: 0, again: 0, fresh: 0, done: false, empty: false, q, rev: 1 }; ui.view = 'cards'; render(); window.scrollTo(0, 0); }
    else { const pool = ws.filter(w => !fresh(t, w)).map(w => ({ t, w })); if (!pool.length) return; ui.cs = null; ui.pr = { tid: t.id, pool: shuffle(pool), n: pool.length, done: 0, miss: 0, flip: false }; ui.view = 'cards'; render(); window.scrollTo(0, 0); }
    if (ui.cs) ui.cs.tl = tl; else if (ui.pr) ui.pr.tl = tl;
  }
  const sess = () => ui.view === 'cards' && ((ui.cs && ui.cs.tl) || (ui.pr && ui.pr.tl)) || null;
  /* v139: học xong một bài thì sang bài kế; hết từ mới của chủ đề thì mời luyện tập một thể */
  const after = s => { const t = find(s.id); if (!t) return ''; const P = parts(t); let j = -1; for (let k = 1; k <= P.length; k++) { const x = ((s.i == null ? -1 : s.i) + k) % P.length; if (left(t, P[x]).length) { j = x; break; } } return j < 0 ? `<button type="button" class="btn pri" data-tl="play">🎯 Luyện tập cả ${ZH ? 'buổi' : 'chủ đề'}</button>` : j === s.i ? '' : `<button type="button" class="btn pri" data-tl="les" data-i="${j}">▶ Sang Bài ${j + 1}</button>`; };
  /* học xong thì có thêm nút quay về bài vừa học */
  const base = VIEWS.cards; VIEWS.cards = function () { const h = base.apply(this, arguments), s = sess(); return s && /🎉|🌟/.test(h) ? h + `<div class="row" style="justify-content:center;margin-top:14px">${after(s)}<button type="button" class="btn" data-tl="ret">🗺️ ${s.i == null ? 'Về con đường bài học' : 'Về Bài ' + (s.i + 1)}</button></div>` : h; };

  D.addEventListener('click', e => {
    const x = e.target.closest && e.target.closest('[data-act="endSess"],[data-act="pstop"],[data-fc="stop"]'), s = x && x.textContent.trim() === 'Dừng' && sess();
    if (s) { e.preventDefault(); e.stopImmediatePropagation(); show(s.id, s.i); }
  }, true);
  D.addEventListener('click', e => {
    const b = e.target.closest && e.target.closest('[data-tl]'); if (!b) return; const a = b.dataset.tl, i = b.dataset.i === undefined ? null : +b.dataset.i;
    if (a === 'ret') { const s = sess(); if (s) show(s.id, s.i); return; }
    if (!ui.tr) return; const id = ui.tr.id;
    if (a === 'les') show(id, i); else if (a === 'road') { show(id, null); near(); }
    else if (a === 'out') { stop(); ui.view = HOME; if (ZH) ui.cs = null; render(); window.scrollTo(0, 0); }
    else if (a === 'new' || a === 'rev' || a === 'prac') study(a, i);
    else if (a === 'ex' || a === 'play') { /* v139: mở trang Luyện tập của cả chủ đề */
      stop(); if (ZH) { [ui.vo, ui.mo, ui.lo, ui.wo].forEach(o => { if (o) o.scope = 'cur'; }); ui.cs = null; ui.mt = ui.ln = null; ui.lid = id; ui.vm = 'mc'; ui.view = 'game'; render(); }
      else { ui.cs = ui.pr = null; ACT.openTp({ dataset: { tid: id } }); ui.tp.sec = 'game'; render(); }
      window.scrollTo(0, 0);
    }
    else if (a === 'sheet') TG.open(id);
    else if (a === 'read' || a === 'game') { ACT.openTp({ dataset: { tid: id } }); ui.tp.sec = a; render(); }
    else if (a === 'show') b.closest('.tlw').classList.add('rev');
    else if (a === 'hide') { const h = ui.tr.hide = !ui.tr.hide, l = D.querySelector('.tll'); l.classList.toggle('cov', h); l.querySelectorAll('.rev').forEach(n => n.classList.remove('rev')); b.textContent = h ? '👁 Hiện nghĩa' : '🙈 Che nghĩa'; b.setAttribute('aria-pressed', h); }
  });
  /* chủ đề dài: đưa bài đang học vào giữa màn hình */
  function near() { const n = D.querySelector('.tln.on'); if (n && n.dataset.i > 1) n.scrollIntoView({ block: 'center' }); }
  window.TRAIL = { open: id => { const t = find(id); if (!t || !listOf(t).length) return false; show(id, null); near(); return true; }, parts };

  const css = D.createElement('style'); css.textContent = `
.lesb{display:flex;gap:9px;margin:0 0 14px;padding:2px 2px 6px;overflow-x:auto}.lesb button{flex:none;display:grid;justify-items:center;gap:1px;min-height:52px;padding:7px 18px;border:2px solid var(--line);border-radius:18px;background:var(--card);color:var(--text);font:700 16px/1.25 var(--serif);cursor:pointer}.lesb small{font:600 13px/1.2 var(--font);color:inherit;opacity:.85}.lesb button[aria-pressed=true]{background:var(--btn);border-color:var(--btn);color:#fff}
#drop input[type=file]{max-width:100%}
.tl{max-width:680px;margin:0 auto}.tl h1{margin:0;font-size:24px;line-height:1.2;overflow-wrap:anywhere}.tl h1 em{font-style:normal;font-size:.7em;color:var(--muted)}.tlb{margin-bottom:12px}
.tlh{display:flex;align-items:center;gap:16px;margin-bottom:10px}.tlh>.tart{width:92px;flex:none}.tlh.sm>.tart{width:72px}.tlh small{display:block;font-weight:700;color:var(--muted);font-size:14px;line-height:1.35}.tlh p{display:flex;flex-wrap:wrap;gap:7px;margin:8px 0 0}.tlh p span{background:var(--pri-soft);color:var(--text);border-radius:99px;padding:4px 12px;font-weight:700;font-size:14px}.tlh .tgp{position:static}
.tla{display:flex;flex-wrap:wrap;gap:10px;margin:14px 0 10px}.tla:empty{display:none}.tla .btn{flex:1 1 200px;justify-content:center}.tlq{display:flex;flex-wrap:wrap;gap:9px;margin-bottom:18px}.tlq .btn{min-height:44px}
.tlm{position:relative;border-radius:32px;overflow:hidden;background:var(--a1);--a1:#cfeaf9;--a2:#dff0cf;--a3:#fdeccb;--rr:#fff;--rl:#8fbfe2;--gd:#a9d690}.tlr{position:absolute;inset:0;width:100%;height:100%}.tlr .h1{fill:var(--a2)}.tlr .h2{fill:var(--a3)}.tlr .r1,.tlr .r2{fill:none;stroke:var(--rr);stroke-width:34px;vector-effect:non-scaling-stroke}.tlr .r2{stroke:var(--rl);stroke-width:3px;stroke-dasharray:12 12}
html[data-season=winter] .tlm{--a1:#cde6fa;--a2:#e4f1f6;--a3:#fdf1dc;--gd:#fff}:root[data-theme=dark] .tlm{--a1:#16314f!important;--a2:#1d4050!important;--a3:#33405a!important;--rr:#48617c;--rl:#a9cbe8;--gd:#5a7d88!important}
.tln{position:absolute;transform:translate(-50%,-50%);width:min(43%,190px);height:182px;z-index:2;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;padding:10px 8px;border:3px solid var(--line);border-radius:30px;background:var(--card);color:var(--text);font:inherit;cursor:pointer;box-shadow:0 6px 0 rgba(20,60,100,.16)}.tln:active{transform:translate(-50%,-47%)}.tln:focus-visible{outline:4px solid var(--pri);outline-offset:3px}.tln .tart{width:70px;margin-bottom:3px}.tln b{font:800 19px/1.2 var(--serif)}.tln small{font-size:14px;font-weight:600;color:var(--muted)}.tln u{text-decoration:none;font-weight:800;color:var(--pri)}
.tlp{margin-top:5px;padding:4px 16px;border-radius:99px;background:#fff0c9;color:#5e4300;font-weight:800;font-size:15px}.tln.ok .tlp{background:#cdeec0;color:#1d5a26}.tln.on{border:5px solid var(--btn)}.tln.ok{border-color:#58b25a}.tlc{position:absolute;left:8px;top:6px;font-size:25px;line-height:1.2;font-style:normal}.tli{position:absolute;right:9px;top:9px;width:32px;height:32px;border-radius:50%;display:grid;place-items:center;font:800 15px/1 var(--serif);background:var(--pri-soft);color:var(--text)}.tln.on .tli{background:var(--btn);color:#fff}.tln.ok .tli{background:#2f8a45;color:#fff}
.tld{position:absolute;transform:translate(-50%,-50%);width:min(36%,150px);z-index:1;pointer-events:none;text-align:center}.tld svg,.tld img{display:block;width:100%}.tld .gr{fill:var(--gd)}.tld .sn{display:none}html[data-season=winter] .tld .sn{display:inline}html[data-season=winter] .tld .fl{display:none}.tld.me img{width:82%;margin:10px auto 0}.tld.me span{display:inline-block;position:relative;background:var(--card);color:var(--text);border-radius:16px;padding:8px 12px;font-weight:800;font-size:14px;line-height:1.3}.tld.me span:after{content:"";position:absolute;left:50%;bottom:-6px;width:14px;height:14px;background:inherit;transform:translateX(-50%) rotate(45deg)}
.tle{position:absolute;left:50%;transform:translate(-50%,-50%);z-index:2;background:var(--card);color:var(--text);border-radius:99px;padding:12px 22px;font:800 17px/1.2 var(--serif);white-space:nowrap;box-shadow:0 5px 0 rgba(20,60,100,.16)}
p.tlz{margin:-4px 2px 16px;color:var(--muted);font-size:15.5px}.btn.tlz{width:100%;justify-content:center;margin:0 0 16px}.tll{display:grid;grid-template-columns:repeat(auto-fill,minmax(290px,1fr));gap:13px;align-items:start}.tlw{position:relative;overflow:hidden;background:var(--card);border-radius:24px;padding:15px 16px 14px 24px;box-shadow:0 4px 0 var(--edge)}.tlw:before{content:"";position:absolute;left:0;top:0;bottom:0;width:9px;background:#9db4c9}.tlw.l:before{background:#f0a02e}.tlw.d:before{background:#f26d61}.tlw.k:before{background:#3fae5a}
.tl1{display:flex;align-items:flex-start;gap:10px}.tl1>div{flex:1;min-width:0}.tl1 .ico{flex:none}.tlt{display:block;font:800 23px/1.2 var(--serif);overflow-wrap:anywhere}.tl .tlt.cn{font-family:var(--kai,'KaiTi','STKaiti',serif);font-weight:400;font-size:36px}.tls{display:block;color:var(--muted);font-size:16px;margin-top:2px}.tlg{margin:9px 0 0;font-size:17.5px;line-height:1.4}.tlg i{font-size:14px;color:var(--muted);font-weight:600;font-style:normal}
.tlv{display:none;width:100%;min-height:46px;margin-top:9px;border:2px dashed var(--line);border-radius:14px;background:var(--surface2);color:var(--muted);font:700 15px/1.2 var(--font);cursor:pointer}.cov .tlw:not(.rev) .tlv{display:block}.cov .tlw:not(.rev) :is(.tlg,details){display:none}
.tl2{display:flex;flex-wrap:wrap;align-items:flex-start;gap:4px 12px;margin-top:10px}.tlk{border-radius:99px;padding:5px 11px;font-weight:800;font-size:13px;line-height:1.2;background:#e3ebf3;color:#34495e}.tlk.l{background:#ffe9ae;color:#6e4a00}.tlk.d{background:#ffd9cf;color:#8f2f14}.tlk.k{background:#cdeec0;color:#1d5a26}.tl2 details{flex:1;min-width:0}.tl2 details[open]{flex-basis:100%}.tl2 summary{cursor:pointer;font-weight:700;font-size:15px;color:var(--pri);padding:3px 0}.tlx{border-top:1px solid var(--line);padding:9px 0 5px}.tlx p{margin:0;font-size:16.5px;line-height:1.45}.tlx p.cn{font-size:21px}.tlx small{display:block;font-size:14.5px;color:var(--muted);line-height:1.45}.tlc{font-size:15px;line-height:1.5;margin:8px 0 0}
@media(min-width:900px){.tl{max-width:760px}}`; D.head.appendChild(css);
})();
