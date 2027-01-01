'use strict';
/* games.js (v122): 3 trò chơi nhớ từ cho mọi chủ đề tiếng Anh và mọi buổi tiếng Trung.
   - run: "Đường trượt tuyết": đọc nghĩa, đổi làn để chui qua lều tuyết ghi đúng từ.
   - pop: "Bong bóng tuyết": đọc nghĩa, chạm bong bóng có từ khớp.
   - ice: "Vườn chữ băng": nối các ô liền nhau thành 4 từ theo gợi ý (từ đơn: nối chữ cái; cụm từ: nối từng từ; tiếng Trung: nối chữ Hán).
   Từ sai ghi vào Sổ lỗi như các bài tập khác. Điểm cao nhất ở S.gmRes['gk-' + mã chủ đề][trò + mức] nên tự đồng bộ.
   Không đụng tới lịch ôn thẻ. Nạp SAU vb.js / zh-err.js, TRƯỚC topic.js. */
(function () {
  if (typeof S === 'undefined' || typeof ui === 'undefined') return;
  const D = document, ZH = D.documentElement.dataset.app === 'zh', HERO = 'winter/' + (ZH ? 'panda' : 'fox') + '.svg';
  const H = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const rnd = n => Math.floor(Math.random() * n);
  const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1);[a[i], a[j]] = [a[j], a[i]]; } return a; };
  const nz = s => String(s || '').toLowerCase().replace(/[’‘]/g, "'").replace(/\s+/g, ' ').trim();
  const hash = s => { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0; return (h >>> 0).toString(36); };
  const sayIt = t => { try { if (ZH) say(t); else speak(t); } catch (e) { } };
  const buzz = n => { try { if (navigator.vibrate) navigator.vibrate(n); } catch (e) { } };

  /* ---------- từ của một chủ đề / buổi học ---------- */
  const enIt = (t, w) => ({ id: t.id + '|' + w.w, k: w.w, m: w.vi, r: w.ipa ? '/' + w.ipa + '/' : '', ex: w.ex || '', exM: w.exVi || '' });
  const zhIt = x => ({ id: x.id, k: x.w.h, m: x.w.m, r: x.w.p, ex: (x.w.ex || {}).h || '', exM: (x.w.ex || {}).vi || '' });
  const uniq = a => { const seen = new Set(); return a.filter(x => { const k = nz(x.k); if (!x.k || !x.m || seen.has(k)) return false; seen.add(k); return true; }); };
  /* v128: id có thể là 'mã chủ đề#số bài' để chỉ chơi với từ của bài đó */
  function pool(id) {
    const cut = String(id).split('#'); if (cut[1] && window.LES) { const P = pool(cut[0]), ks = LES.keys(cut[0], cut[1] - 1); if (!P) return null; return { id, name: 'Bài ' + cut[1] + ' · ' + P.name, it: P.it.filter(x => ks.includes(x.id)) }; }
    if (ZH) { const l = S.lessons.find(x => x.id === id); return l ? { id, name: 'Buổi ' + l.no + (l.viTitle ? ': ' + l.viTitle : ''), it: uniq(words(id).map(zhIt)) } : null; }
    const t = S.topics.find(x => x.id === id); return t ? { id, name: t.name, it: uniq(t.words.map(w => enIt(t, w))) } : null;
  }
  const others = id => shuf(ZH ? words('all').filter(x => x.l.id !== id).map(zhIt) : S.topics.filter(t => t.id !== id).flatMap(t => t.words.map(w => enIt(t, w)))).slice(0, 60);
  /* hai nghĩa gần nhau thì không đặt cạnh nhau, tránh câu có hai đáp án đúng */
  const close = (a, b) => { if (nz(a.k) === nz(b.k) || nz(a.m) === nz(b.m) || window.LK && LK.same(a.k, b.k)) return true; const f = s => nz(s).replace(/\([^)]*\)/g, ' ').split(/[^\p{L}]+/u).filter(x => x.length > 1), A = f(a.m), B = f(b.m); if (!A.length || !B.length || A[0] === B[0]) return true; const g = A.slice(1).map((x, i) => A[i] + ' ' + x); return B.slice(1).some((x, i) => g.includes(B[i] + ' ' + x)); };
  /* thêm n từ vào nhóm sao cho không từ nào gần nghĩa nhau; thiếu thì lấy từ chủ đề khác */
  function fill(base, n, P) {
    const out = base.slice(); shuf(P.it).concat(P.it.length < n * 2 ? others(P.id) : []).forEach(x => { if (out.length < n && !out.some(y => close(x, y))) out.push(x); });
    if (out.length < n) others(P.id).forEach(x => { if (out.length < n && !out.some(y => close(x, y))) out.push(x); }); return out;
  }
  /* từ ít gặp trong trò chơi ra trước, để chơi lại thì gặp từ khác */
  const seen = {}, fresh = a => shuf(a).sort((x, y) => (seen[x.id] || 0) - (seen[y.id] || 0));

  /* ---------- tên trò, mức độ ---------- */
  const GAMES = {
    run: { t: 'Đường trượt tuyết', d: 'Đổi làn để chui qua lều có từ đúng', how: 'Đọc nghĩa ở trên, chạm vào làn hoặc vuốt sang hai bên để chui qua lều tuyết ghi đúng từ. Chạm lại làn đang đứng để lao nhanh hơn.', m: [['Tiêu chuẩn', '3 khiên · 15 cổng · tốc độ vừa'], ['Tăng tốc', '3 khiên · 20 cổng · tốc độ nhanh'], ['Sinh tồn', '1 khiên · không giới hạn cổng · nhanh dần']] },
    pop: { t: 'Bong bóng tuyết', d: 'Chạm bong bóng có từ khớp nghĩa', how: 'Đọc nghĩa ở trên rồi chạm bong bóng có từ khớp. Đúng liên tiếp thì điểm tăng, chọn sai mất một khiên.', m: [['Tiêu chuẩn', '3 khiên · 90 giây'], ['Tăng tốc', '3 khiên · 60 giây, điểm cao hơn'], ['Sinh tồn', '1 khiên · 20 giây, mỗi câu đúng thêm 3 giây']] },
    ice: { t: 'Vườn chữ băng', d: 'Nối các ô thành 4 từ theo gợi ý', how: '', m: [['Tiêu chuẩn', '3 bảng · 4 phút 30 giây · 3 lượt gợi ý'], ['Tăng tốc', '3 bảng · 2 phút 45 giây · 3 lượt gợi ý'], ['Sinh tồn', '75 giây, mỗi từ tìm được thêm 10 giây · 1 lượt gợi ý']] }
  };
  const phrase = P => !ZH && P.it.filter(x => /\s/.test(x.k)).length > P.it.length / 2;
  const howIce = P => `Nối các ô liền nhau, có thể nối chéo, để ${ZH ? 'ghép các chữ Hán thành 4 từ' : phrase(P) ? 'ghép các từ thành 4 cụm từ' : 'ghép chữ cái thành 4 từ'} theo gợi ý. Kéo ngón tay qua các ô, hoặc chạm từng ô.`;
  const bests = id => (S.gmRes && S.gmRes['gk-' + id]) || {};
  const best = (id, g, m) => m === undefined ? Math.max(0, ...[0, 1, 2].map(i => +bests(id)[g + i] || 0)) : +bests(id)[g + m] || 0;

  /* ---------- hình ---------- */
  const pine = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-5 0h10v10H-5z" class="gk-tr"/><path d="M0-62L-20-32h40zM0-44L-27-12h54zM0-24L-34 4h68z" class="gk-pi"/><path d="M0-62L-11-45q5 5 11 0 6 5 11 0zM0-24L-34 4q9-9 16-3 8-9 18-2 10-7 18 2 7-6 16 3z" class="gk-sn"/></g>`;
  const IGLOO = '<svg viewBox="0 0 120 92" aria-hidden="true"><path d="M6 90V62a54 54 0 0 1 108 0v28z" fill="#cfe6f8"/><path d="M8 60h104M14 40h92M32 21h56M34 40V60M60 21V40M86 40V60M20 60v30M100 60v30" stroke="#a4cbe8" stroke-width="2.5" fill="none"/><path d="M12 44Q22 6 60 6t48 38q-9 6-16-2-8 9-18 0-7 8-15 1-9 7-17-1-9 8-15 0-7 7-15 2z" fill="#fff"/><path d="M34 90V70a26 26 0 0 1 52 0v20z" fill="#eaf5fd"/><path d="M41 90V71a19 19 0 0 1 38 0v19z" fill="#1b3a5c"/></svg>';
  const SLED = '<svg class="gk-sl" viewBox="0 0 120 40" aria-hidden="true"><path d="M8 12h96q12 0 12 10" fill="none" stroke="#8a4a24" stroke-width="7" stroke-linecap="round"/><path d="M28 14v16M88 14v16" stroke="#8a4a24" stroke-width="5"/><path d="M10 32h94q14 0 14-14" fill="none" stroke="#d8443c" stroke-width="6" stroke-linecap="round"/></svg>';
  const sky = x => `<svg class="gk-bg" viewBox="0 0 360 200" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><rect width="360" height="200" class="gk-s1"/><circle cx="292" cy="46" r="38" class="gk-ha"/><circle cx="292" cy="46" r="24" fill="#ffe08a"/><path d="M0 132Q80 90 170 122T360 108V200H0z" class="gk-h1"/>${pine(34, 146, .62)}${pine(70, 150, .45)}${pine(330, 146, .6)}<path d="M-10 158Q90 134 190 152T370 146V200H-10z" class="gk-sn"/>${x}</svg>`;
  const tileS = (x, y, r, c, on) => `<g transform="translate(${x} ${y}) rotate(${r})"><rect width="34" height="34" rx="8" fill="${on ? '#ffe9a8' : '#fff'}" stroke="${on ? '#e8a020' : '#9cc6e6'}" stroke-width="2.5"/><text x="17" y="${ZH ? 25 : 24}" text-anchor="middle" font-family="${ZH ? 'KaiTi,STKaiti,serif' : 'Baloo 2,Nunito,sans-serif'}" font-weight="800" font-size="20" fill="#17395c">${c}</text></g>`;
  const bub = (x, y, r) => `<g transform="translate(${x} ${y})"><circle r="${r}" fill="#fff" fill-opacity=".65" stroke="#4a8fd0" stroke-width="2.5"/><path d="M${-r * .55} ${-r * .3}q${r * .15}-${r * .35} ${r * .5}-${r * .38}" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/></g>`;
  const COVER = {
    run: sky('<path d="M150 200Q170 164 220 150h26Q216 170 214 200z" fill="#bfdcf2"/><g transform="translate(24 104) scale(.62)">' + IGLOO.replace(/^<svg[^>]*>|<\/svg>$/g, '') + '</g>') + `<div class="gk-cm sled"><img src="${HERO}" alt="">${SLED}</div>`,
    pop: sky(bub(56, 60, 26) + bub(118, 104, 20) + bub(130, 36, 14) + bub(34, 126, 13)) + `<div class="gk-cm"><img src="${HERO}" alt=""></div>`,
    ice: sky((ZH ? ['学', '习', '朋', '友'] : ['S', 'N', 'O', 'W']).map((c, i) => tileS(24 + i % 2 * 44, 74 + (i >> 1) * 42, [-7, 5, 4, -5][i], c, i < 2)).join('')) + `<div class="gk-cm"><img src="${HERO}" alt=""></div>`
  };

  /* ---------- trang chọn trò (nằm trong trang chủ đề / buổi học) ---------- */
  const WG = []; /* v129: các trò trong wgames.js */
  const cardG = (id, g) => { const b = best(id, g); return `<button type="button" class="gk-c" data-gk="open" data-g="${g}" data-id="${H(id)}"><span class="gk-cv">${COVER[g]}</span><span class="gk-ct"><b>${GAMES[g].t}</b><small>${GAMES[g].d}</small><em>${b ? '🏆 ' + b + ' điểm' : 'Chưa chơi'}</em></span></button>`; };
  const hub = (id, ex) => { /* v139: trang Luyện tập gộp bài tập (ex = [[nhóm, [[thuộc tính, biểu tượng, tên, ghi chú]]]]) và trò chơi, dùng từ của cả chủ đề */
    const P = pool(id), nm = ZH ? 'buổi' : 'chủ đề', g = window.LES && LES.prog ? LES.prog(id) : null;
    const E = (ex || []).filter(x => x[1].length).map(x => `<h4>${x[0]}</h4><div class="pr-g">${x[1].map(b => `<button type="button" ${b[0]}><i>${b[1]}</i><span><b>${b[2]}</b>${b[3] ? `<small>${b[3]}</small>` : ''}</span></button>`).join('')}</div>`).join('');
    return `<h2 style="margin-top:0">🎯 Luyện tập cả ${nm}</h2><p>Bài tập và trò chơi đều dùng ${g ? g.n + ' từ' : 'các từ'} của ${nm} này. Từ làm sai tự vào Sổ lỗi để ôn lại.</p>${g && g.k < g.n ? `<p class="pr-n">📚 Bạn đã học ${g.k}/${g.n} từ. Học hết thẻ từ rồi luyện sẽ dễ nhớ hơn.</p>` : ''}${E ? '<h3 class="gk-h3">✏️ Bài tập</h3>' + E : ''}${P ? '<h3 class="gk-h3">🎮 Trò chơi</h3>' + games(id) : ''}`; };
  const games = id => { return `${WG.length ? '<h4>🧠 Nhớ kỹ: tự nhớ ra từ</h4><div class="gk-hub">' + WG.map(g => cardG(id, g)).join('') + '</div><h4>⚡ Phản xạ nhanh</h4>' : ''}<div class="gk-hub">${['run', 'pop', 'ice'].map(g => cardG(id, g)).join('')}</div>`; };

  /* ---------- khung trò chơi ---------- */
  let G = null, raf = 0, last = 0;
  const box = () => D.getElementById('gko'), $ = s => { const b = box(); return b && b.querySelector(s); };
  function open(id, g) {
    const P = (GAMES[g].pool || pool)(id); if (!P || !P.it.length) { quit(true); return; } if (window.TG && TG.close) TG.close(); quit(true);
    try { if (ZH) stopSay(); else stopSpeak(); } catch (e) { }
    G = { id, g, P, ph: 'intro', mode: +(sessionStorage.getItem('gk.mode') || 0) };
    const o = D.createElement('div'); o.id = 'gko'; o.className = 'gk'; o.setAttribute('role', 'dialog'); o.setAttribute('aria-modal', 'true'); o.setAttribute('aria-label', GAMES[g].t); D.body.appendChild(o); D.body.style.overflow = 'hidden';
    if (window.WINTER) WINTER.snow(); intro();
  }
  function quit(silent) {
    cancelAnimationFrame(raf); raf = 0; const o = box(); if (o) o.remove(); if (!o) return; D.body.style.overflow = ''; if (G && G.ph === 'play' && G.right + G.wrong) settle(); G = null;
    try { if (ZH) stopSay(); else stopSpeak(); } catch (e) { } if (window.WINTER) WINTER.snow(); if (!silent) { const y = scrollY; render(); scrollTo(0, y); }
  }
  function intro() {
    cancelAnimationFrame(raf); G.ph = 'intro'; const g = GAMES[G.g], b = best(G.id, G.g, G.mode);
    box().innerHTML = `<div class="gk-in"><div class="gk-hd"><button type="button" class="gk-ib" data-gk="quit" aria-label="Quay lại">←</button><h1>${g.t}</h1></div><div class="gk-cv big">${COVER[G.g]}</div>
    <p class="gk-tp">${H(G.P.name)} · ${G.P.it.length} ${g.unit || 'từ'}</p><div class="gk-how"><b>Cách chơi</b><p>${G.g === 'ice' ? howIce(G.P) : g.how}</p></div>
    <h2>Chọn độ khó</h2><div class="gk-ms" role="radiogroup" aria-label="Độ khó">${g.m.map((m, i) => `<button type="button" role="radio" aria-checked="${i === G.mode}" data-gk="mode" data-m="${i}">${m[0]}</button>`).join('')}</div><p class="gk-md">${g.m[G.mode][1]}</p>
    <button type="button" class="gk-go" data-gk="play">▶ Chơi</button><p class="gk-md">${b ? 'Điểm cao nhất ở mức này: <b>' + b + '</b>' : 'Bạn chưa chơi mức này.'}</p></div>`;
  }
  /* v129: ô hướng dẫn, luôn hiện trước khi vào chơi; lúc tạm dừng cũng mở lại được */
  const GUIDES = {};
  function guide(re) {
    const g = GUIDES[G.g]; if (!g) { if (!re) play(); return; } shut(); const e = D.createElement('div'); e.className = 'gk-pa gk-gd0'; e.setAttribute('role', 'dialog'); e.setAttribute('aria-label', 'Hướng dẫn chơi');
    e.innerHTML = `<div><button type="button" class="gk-ib sm gk-gx" data-gk="shut" aria-label="Đóng hướng dẫn">✕</button><h2>📖 Hướng dẫn chơi</h2><p class="gk-gt0">${GAMES[G.g].t}</p><ol>${g.s.map((s, i) => `<li><i aria-hidden="true">${s[0]}</i><span><b>Bước ${i + 1}.</b> ${s[1]}</span></li>`).join('')}</ol>${g.e ? `<p class="gk-ge"><b>Ví dụ:</b> ${g.e}</p>` : ''}<p class="gk-gn">${g.n}${g.q ? ' ' + g.q : ''}</p><button type="button" class="gk-go" data-gk="${re ? 'shut' : 'go'}">${re ? 'Đã hiểu' : 'Đã hiểu, bắt đầu!'}</button></div>`;
    box().appendChild(e); e.querySelector('.gk-go').focus({ preventScroll: true });
  }
  const shut = () => { const e = $('.gk-gd0'); if (e) e.remove(); return !!e; };
  function play() {
    Object.assign(G, { ph: 'play', score: 0, lives: (GAMES[G.g].lives || [3, 3, 1])[G.mode], combo: 0, right: 0, wrong: 0, miss: new Map(), okd: new Set(), pause: false, hold: 0, t: null, settled: false, endX: '', B: null, op: null, next: null, after: null, wait: false, onTime: null, redo: null });
    (GAMES[G.g].start || ({ run: runStart, pop: popStart, ice: iceStart })[G.g])(); last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(tick);
  }
  const pills = () => `<div class="gk-top"><button type="button" class="gk-ib" data-gk="quit" aria-label="Thoát">←</button><div class="gk-ps"><span>⭐ <b id="gkS">${G.score}</b></span>${GAMES[G.g].nolife ? '' : `<span title="${G.g === 'ice' ? 'Lượt gợi ý' : 'Khiên'}">${G.g === 'ice' ? '💡' : '🛡️'} <b id="gkL">${G.g === 'ice' ? G.hints : G.lives}</b></span>`}${G.t !== null ? `<span>⏱ <b id="gkT">${mm(G.t)}</b></span>` : `<span id="gkN"></span>`}</div><button type="button" class="gk-ib" data-gk="pause" aria-label="Tạm dừng">❚❚</button></div>`;
  const mm = s => { s = Math.max(0, Math.ceil(s)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
  const setT = (id, v) => { const e = D.getElementById(id); if (e && e.textContent !== String(v)) e.textContent = v; };
  function tick(t) {
    if (!G || G.ph !== 'play') return; raf = requestAnimationFrame(tick); const dt = Math.min(.1, (t - last) / 1000); last = t; if (G.pause || G.wait) return;
    if (G.hold > 0) { G.hold -= dt; if (G.hold <= 0 && G.after) { const f = G.after; G.after = null; f(); } return; }
    if (G.t !== null) { G.t -= dt; setT('gkT', mm(G.t)); const e = D.getElementById('gkT'); if (e) e.parentNode.classList.toggle('low', G.t < 10); if (G.t <= 0) { if (G.onTime) G.onTime(); else end('Hết giờ!'); return; } }
    if (G.g === 'run') runTick(dt);
  }
  const wait = (s, f) => { G.hold = s; G.after = f; };
  function pause(on) {
    if (!G || G.ph !== 'play') return; G.pause = on; box().classList.toggle('gk-pz', on); let p = $('.gk-pa');
    if (on && !p) { p = D.createElement('div'); p.className = 'gk-pa'; p.innerHTML = '<div><h2>Tạm dừng</h2><button type="button" class="gk-go" data-gk="resume">▶ Chơi tiếp</button><button type="button" class="gk-b2" data-gk="guide">📖 Xem hướng dẫn</button><button type="button" class="gk-b2" data-gk="again">Chơi lại từ đầu</button><button type="button" class="gk-b2" data-gk="quit">Thoát</button></div>'; box().appendChild(p); p.querySelector('button').focus(); }
    if (!on && p) p.remove();
  }
  /* cộng điểm, trừ khiên, ghi Sổ lỗi */
  function good(x, base) { G.combo++; G.right++; if (!G.miss.has(x.id)) G.okd.add(x.id); const p = base * Math.min(5, G.combo); G.score += p; setT('gkS', G.score); log(x, true); return p; }
  function bad(x, pick, opts) { G.combo = 0; G.wrong++; G.okd.delete(x.id); G.miss.set(x.id, x); buzz(60); log(x, false, pick, opts); }
  function hurt() { G.lives--; setT('gkL', G.lives); const e = D.getElementById('gkL'); if (e) { e.parentNode.classList.remove('hit'); void e.offsetWidth; e.parentNode.classList.add('hit'); } return G.lives <= 0; }
  function log(x, ok, pick, opts) {
    if (GAMES[G.g].log) { GAMES[G.g].log(x, ok, pick); return; }
    try {
      if (ZH) { errWord({ it: { id: x.id } }, ok); return; }
      if (!window.IELTS || !IELTS.res) return; const meta = { id: 'gk' + hash(x.id), src: 'vx', ref: x.id, cat: 'Từ vựng', skill: 'Từ vựng' }, exp = `${x.k}${x.r ? ' ' + x.r : ''}: ${String(x.m).replace(/[.\s]+$/, '')}.${x.ex ? ' ' + x.ex + (x.exM ? ' (' + x.exM + ')' : '') : ''}`;
      const q = 'Từ tiếng Anh nào có nghĩa: ' + x.m;
      if (opts && pick) { const o = opts.map(y => y.k); IELTS.res(meta, { t: 'mcq', q, o, a: o.indexOf(x.k), exp }, o.indexOf(pick.k), ok); } else IELTS.res(meta, { t: 'fill', q, a: [x.k], exp }, ok ? x.k : '(chưa tìm ra)', ok);
      if (!ok) save();
    } catch (e) { console.error(e); }
  }
  /* ghi điểm cao nhất và lượt học trong ngày, mỗi ván một lần */
  function settle() {
    if (G.settled) return false; G.settled = true; const R = S.gmRes = S.gmRes || {}, id = 'gk-' + G.id, r = R[id] = R[id] || {}, k = G.g + G.mode, was = +r[k] || 0, rec = G.score > was; if (rec) r[k] = G.score;
    if (G.right > 0) try { if (ZH) markDone(GAMES[G.g].gm ? 'ggame' : 'game', G.id); else bump('skill'); } catch (e) { } save(); return rec;
  }
  function end(title) {
    if (!G || G.ph !== 'play') return; if (G.g === 'ice') G.W.forEach(w => { if (!w.ok && !G.miss.has(w.x.id)) bad(w.x); });
    G.ph = 'end'; cancelAnimationFrame(raf); const rec = settle(), n = G.right + G.wrong, pc = n ? Math.round(100 * G.right / n) : 0, st = !G.right ? 0 : pc >= 90 ? 3 : pc >= 70 ? 2 : 1, M = [...G.miss.values()];
    box().innerHTML = `<div class="gk-in gk-end"><div class="gk-cv">${COVER[G.g]}</div><h1>${title}</h1><div class="gk-st" role="img" aria-label="${st} trên 3 sao">${[0, 1, 2].map(i => `<i class="${i < st ? 'on' : ''}">★</i>`).join('')}</div><div class="gk-sc">${G.score}<small>điểm</small></div>${rec && G.score ? '<p class="gk-rec">🏆 Kỷ lục mới!</p>' : `<p class="gk-md">Cao nhất: ${best(G.id, G.g, G.mode)}</p>`}<p class="gk-md">Đúng ${G.right} · Sai ${G.wrong} · Chính xác ${pc}%</p>${G.endX || ''}
    <button type="button" class="gk-go" data-gk="play">↻ Chơi lại</button><div class="gk-2"><button type="button" class="gk-b2" data-gk="intro">Đổi độ khó</button><button type="button" class="gk-b2" data-gk="quit">Đóng</button></div>
    ${M.length ? `<h2>${GAMES[G.g].unit ? 'Câu' : 'Từ'} cần xem lại</h2><div class="gk-ml">${M.map(GAMES[G.g].miss || (x => `<div><button type="button" class="gk-ib sm" data-gk="say" data-t="${H(x.k)}" aria-label="Nghe">🔊</button><p><b class="${ZH ? 'cn' : ''}">${H(x.k)}</b> <span>${H(x.r)}</span><br>${H(x.m)}${x.ex ? `<small class="${ZH ? 'cn' : ''}">${H(x.ex)}</small>` : ''}${x.exM ? `<small>${H(x.exM)}</small>` : ''}</p></div>`)).join('')}</div>` : G.right ? '<p class="gk-md">Không sai ' + (GAMES[G.g].unit || 'từ') + ' nào, giỏi lắm!</p>' : ''}</div>`; box().scrollTop = 0;
  }
  /* thanh chữa bài hiện vài giây khi chọn sai */
  function fix(x, pick) { const e = $('.gk-fx'); if (!e) return; e.innerHTML = `<b class="${ZH ? 'cn' : ''}">${H(x.k)}</b> ${H(ZH ? x.r + ' · ' : '')}${H(x.m)}${pick ? `<small>Bạn chọn <b class="${ZH ? 'cn' : ''}">${H(pick.k)}</b>: ${H(pick.m)}</small>` : ''}`; e.classList.add('on'); }
  const unfix = () => { const e = $('.gk-fx'); if (e) e.classList.remove('on'); };
  function plus(el, t) { if (!el) return; const r = el.getBoundingClientRect(), i = D.createElement('i'); i.className = 'gk-plus'; i.textContent = t; i.style.left = r.left + r.width / 2 + 'px'; i.style.top = r.top + 'px'; box().appendChild(i); setTimeout(() => i.remove(), 900); }
  /* chữ dài thì nhỏ lại cho vừa ô */
  const fs = (s, w, max) => { const n = Math.max(...String(s).split(/[\s-]+/).map(x => x.length)), k = ZH ? 1.05 : .57; return Math.max(11, Math.min(max, Math.floor(w / (n * k)))); };
  const pfs = s => s.length > 70 ? 15 : s.length > 40 ? 17 : 20;
  const cap = x => ZH && S.settings.epy !== false ? `<small>${H(x.r)}</small>` : '';
  function nextWord() { if (!G.q || !G.q.length) G.q = fresh(G.P.it); let i = 0; if (G.redo && G.redo.length && G.redo[0].at <= G.right + G.wrong) return G.redo.shift().x; if (G.cur && G.q[0].id === G.cur.id && G.q.length > 1) i = 1; const x = G.q.splice(i, 1)[0]; seen[x.id] = (seen[x.id] || 0) + 1; return x; }
  const again = x => { (G.redo = G.redo || []).push({ x, at: G.right + G.wrong + 3 }); };

  /* ================= 1. ĐƯỜNG TRƯỢT TUYẾT ================= */
  function runStart() {
    G.lane = 1; G.n = 0; G.N = G.mode === 2 ? Infinity : G.mode ? 20 : 15; G.q = null; G.redo = [];
    box().innerHTML = `<div class="gk-pl gk-run">${pills()}<div class="gk-qs"><div class="gk-q" aria-live="polite"></div></div><div class="gk-sc0"><svg class="gk-bg" viewBox="0 0 360 200" preserveAspectRatio="none" aria-hidden="true"><rect width="360" height="200" class="gk-s1"/><path d="M0 42Q80 22 170 38T360 30V200H0z" class="gk-h1"/><path d="M0 50H360V200H0z" class="gk-sn"/><path d="M52 50H308L372 200H-12z" class="gk-tk"/><path d="M135 50h6L122 200h-9zM219 50h6L247 200h-9z" class="gk-sn"/></svg><svg class="gk-fr" viewBox="0 0 360 90" preserveAspectRatio="xMidYMax meet" aria-hidden="true"><circle cx="300" cy="30" r="26" class="gk-ha"/><circle cx="300" cy="30" r="17" fill="#ffe08a"/>${[[20, .8], [52, .6], [84, .72], [116, .5], [146, .62], [176, .48], [206, .66], [238, .5], [268, .74], [304, .58], [338, .82]].map(a => pine(a[0], 84, a[1])).join('')}</svg><div class="gk-ts">${[0, 1, 2, 3, 4, 5].map(i => `<svg class="${i % 2 ? 'r' : 'l'}" style="animation-delay:${-i * .75}s" viewBox="-36 -64 72 78" aria-hidden="true">${pine(0, 0, 1)}</svg>`).join('')}</div>${[0, 1, 2].map(i => `<div class="gk-gt" data-l="${i}">${IGLOO}<span></span></div>`).join('')}<div class="gk-me"><img src="${HERO}" alt="">${SLED}</div><div class="gk-ar"><button type="button" data-gk="left" aria-label="Sang trái">‹</button><button type="button" data-gk="right" aria-label="Sang phải">›</button></div></div><div class="gk-fx" role="status"></div></div>`;
    const sc = $('.gk-sc0'); let x0 = null, y0 = 0;
    sc.addEventListener('pointerdown', e => { if (e.target.closest('button')) return; x0 = e.clientX; y0 = e.clientY; });
    sc.addEventListener('pointerup', e => {
      if (x0 === null || !G || G.ph !== 'play') return; const dx = e.clientX - x0, dy = e.clientY - y0; x0 = null; if (G.hold > 0 && G.skip) { G.hold = .001; return; }
      if (Math.abs(dx) > 26) { move(G.lane + (dx > 0 ? 1 : -1)); return; } if (dy < -30) { G.rush = true; return; }
      const r = sc.getBoundingClientRect(), l = Math.min(2, Math.max(0, Math.floor((e.clientX - r.left) / r.width * 3))); if (l === G.lane) G.rush = true; else move(l);
    });
    sc.addEventListener('pointercancel', () => { x0 = null; });
    move(1); gate();
  }
  function move(l) { if (!G || G.g !== 'run' || G.pause) return; G.lane = Math.min(2, Math.max(0, l)); const e = $('.gk-me'); if (e) e.style.left = (G.lane * 2 + 1) / 6 * 100 + '%'; box().querySelectorAll('.gk-gt').forEach((x, i) => x.classList.toggle('on', i === G.lane)); }
  function gate() {
    if (G.n >= G.N) { end('Về đích!'); return; } G.n++; const x = G.cur = nextWord(), o = G.o = shuf(fill([x], 3, G.P)); G.p = 0; G.rush = false; G.skip = false; unfix();
    const w = $('.gk-sc0').clientWidth / 3 - 26, q = $('.gk-q'); q.textContent = x.m; q.style.fontSize = pfs(x.m) + 'px'; setT('gkN', 'Cổng ' + G.n + (G.N < 99 ? '/' + G.N : ''));
    box().querySelectorAll('.gk-gt').forEach((e, i) => { e.className = 'gk-gt' + (i === G.lane ? ' on' : ''); const s = e.querySelector('span'); s.innerHTML = `<b class="${ZH ? 'cn' : ''}" style="font-size:${fs(o[i].k, w, ZH ? 25 : 18)}px">${H(o[i].k)}</b>${cap(o[i])}`; }); lay();
  }
  function lay() {
    const sc = $('.gk-sc0'); if (!sc) return; const W = sc.clientWidth, h = sc.clientHeight, p = G.p, y = Math.min(h * (.33 + .36 * p), .33 * h + (h * .93 - 178 - .33 * h) * p), sp = W / 3 * (.93 + .07 * p);
    box().querySelectorAll('.gk-gt').forEach((e, i) => { e.style.transform = `translate(${W / 2 + (i - 1) * sp}px,${y}px)`; e.style.opacity = p < .06 ? p / .06 : 1; e.firstElementChild.style.transform = `scale(${.66 + .42 * p})`; });
  }
  function runTick(dt) {
    const sec = G.mode === 1 ? 4 : G.mode === 2 ? Math.max(2.6, 5.4 - G.n * .12) : 6.2; G.p += dt / sec * (G.rush ? 4 : 1); lay(); if (G.p < 1) return;
    const x = G.cur, pick = G.o[G.lane], E = box().querySelectorAll('.gk-gt'), me = $('.gk-me');
    if (pick.id === x.id) { const p = good(x, G.mode ? 15 : 10); E[G.lane].classList.add('ok'); plus(me, '+' + p); sayIt(x.k); wait(.45, gate); }
    else { bad(x, pick, G.o); again(x); E[G.lane].classList.add('no'); E[G.o.findIndex(y => y.id === x.id)].classList.add('ok'); me.classList.remove('hit'); void me.offsetWidth; me.classList.add('hit'); fix(x, pick); const dead = hurt(); G.skip = true; wait(2.8, dead ? () => end('Hết khiên!') : gate); }
  }

  /* ================= 2. BONG BÓNG TUYẾT ================= */
  function popStart() {
    G.t = [90, 60, 20][G.mode]; G.q = null; G.redo = []; G.bd = [];
    box().innerHTML = `<div class="gk-pl gk-pop">${sky('')}${pills()}<div class="gk-qs"><div class="gk-q" aria-live="polite"></div></div><div class="gk-bs"></div><div class="gk-ft"><img src="${HERO}" alt=""></div><div class="gk-fx" role="status"></div></div>`; ask(true);
  }
  /* giữ lại các bong bóng chưa vỡ, chỉ thay bong bóng vừa đúng */
  function ask() {
    const x = G.cur = nextWord(); unfix(); let keep = G.bd.filter(b => b && !b.gone && b.x.id !== x.id && !close(b.x, x)).map(b => b.x).slice(0, 5); const set = fill([x].concat(keep), 6, G.P), old = G.bd.map(b => b && !b.gone && set.includes(b.x) ? b.x : null), add = shuf(set.filter(y => !old.includes(y)));
    G.bd = [0, 1, 2, 3, 4, 5].map(i => old[i] ? { x: old[i] } : { x: add.pop(), nw: true }).filter(b => b.x); const q = $('.gk-q'); q.textContent = x.m; q.style.fontSize = pfs(x.m) + 'px';
    const W = Math.min(150, box().firstElementChild.clientWidth / 3 - 18) - 12;
    $('.gk-bs').innerHTML = G.bd.map((b, i) => `<button type="button" class="gk-bb ${b.nw ? 'nw' : ''}" data-gk="pop" data-i="${i}" style="--d:${-i * .7}s"><span><b class="${ZH ? 'cn' : ''}" style="font-size:${fs(b.x.k, W, ZH ? 30 : 19)}px">${H(b.x.k)}</b>${cap(b.x)}</span></button>`).join('');
  }
  function pop(i, el) {
    if (G.hold > 0 || G.pause) return; const b = G.bd[i], x = G.cur; if (!b || el.classList.contains('no')) return;
    if (b.x.id === x.id) { const p = good(x, G.mode ? 15 : 10); b.gone = true; el.classList.add('ok'); plus(el, '+' + p); sayIt(x.k); if (G.mode === 2) G.t = Math.min(40, G.t + 3); wait(.4, ask); }
    else { bad(x, b.x, G.bd.map(y => y.x)); again(x); el.classList.add('no'); const r = box().querySelector(`[data-i="${G.bd.findIndex(y => y.x.id === x.id)}"]`); if (r) r.classList.add('tip'); fix(x, b.x); const dead = hurt(); G.bd.find(y => y.x.id === x.id).gone = true; wait(2.6, dead ? () => end('Hết khiên!') : ask); }
  }

  /* ================= 3. VƯỜN CHỮ BĂNG ================= */
  const units = (k, ph) => ZH ? [...k].filter(c => /\p{Script=Han}/u.test(c)) : ph ? k.toLowerCase().split(/\s+/) : k.toUpperCase().replace(/[^A-Z]/g, '').split('');
  function icePool(P, ph) {
    const ok = x => { const u = units(x.k, ph); return ZH ? u.length >= 2 && u.length <= 4 && u.length === [...x.k].length : ph ? !/[()\/,;…]/.test(x.k) && u.length >= 2 && u.length <= 4 : /^[a-z][a-z '’-]*$/i.test(x.k) && u.length >= 3 && u.length <= 10; };
    let a = P.it.filter(ok); if (a.length < 4) a = a.concat(others(P.id).filter(ok).slice(0, 8 - a.length)); return a.map(x => ({ x, u: units(x.k, ph) }));
  }
  /* xếp các từ thành những đường đi liền nhau, không chồng ô */
  function lay4(W, R, C) {
    const near = c => { const r = Math.floor(c / C), k = c % C, o = []; for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) { const y = r + a, z = k + b; if ((a || b) && y >= 0 && y < R && z >= 0 && z < C) o.push(y * C + z); } return o; };
    for (let tr = 0; tr < 400; tr++) {
      const used = new Set(), out = []; let ok = true;
      for (const w of W.slice().sort((a, b) => b.u.length - a.u.length)) {
        let path = null; for (let k = 0; k < 14 && !path; k++) { const free = shuf([...Array(R * C).keys()].filter(c => !used.has(c))); if (!free.length) break; const p = [free[0]]; while (p.length < w.u.length) { const n = shuf(near(p[p.length - 1]).filter(c => !used.has(c) && !p.includes(c))); if (!n.length) break; p.push(n[0]); } if (p.length === w.u.length) path = p; }
        if (!path) { ok = false; break; } path.forEach(c => used.add(c)); out.push([w, path]);
      }
      if (ok) return out;
    } return null;
  }
  function board() {
    const ph = G.ph2, key = w => w.u.join('|') + '|';
    for (let tr = 0; tr < 40; tr++) {
      const L = (tr < 8 ? fresh : shuf)(G.ip.map(w => Object.assign({ id: w.x.id }, w))), W = [], cap0 = ZH ? 12 : ph ? 12 : tr < 20 ? 22 : 28; let tot = 0;
      L.forEach(w => { if (W.length < 4 && tot + w.u.length <= cap0 && !W.some(v => close(v.x, w.x) || key(v).startsWith(key(w)) || key(w).startsWith(key(v)))) { W.push(w); tot += w.u.length; } }); if (W.length < Math.min(4, 2 + (tr < 30 ? 2 : 0))) continue;
      const long = ph && W.some(w => w.u.some(u => u.length > 8)), C = ZH ? 4 : ph ? (long ? 3 : 4) : tot > 20 ? 6 : 5, R = ZH ? 4 : ph ? (long ? 5 : 4) : C, pl = lay4(W, R, C); if (!pl) continue;
      const cell = Array(R * C).fill(''); pl.forEach(([w, p]) => p.forEach((c, i) => { cell[c] = w.u[i]; })); const fl = ph || ZH ? shuf(G.ip.concat(ph ? [] : others(G.id).map(x => ({ u: units(x.k) }))).flatMap(w => w.u).filter(u => !cell.includes(u) && (!long || u.length < 15))) : [];
      for (let i = 0; i < cell.length; i++) if (!cell[i]) cell[i] = ph || ZH ? fl.pop() || (ZH ? '人' : 'the') : 'EEAAIIOORTNSLCUDPMHGBY'[rnd(22)];
      W.forEach(w => { seen[w.x.id] = (seen[w.x.id] || 0) + 1; }); return { R, C, cell, W: pl.map(([w, p]) => ({ x: w.x, u: w.u, p, ok: false, h: 0 })) };
    } return null;
  }
  function iceStart() { G.ph2 = phrase(G.P); G.ip = icePool(G.P, G.ph2); G.t = [270, 165, 75][G.mode]; G.hints = G.mode === 2 ? 1 : 3; G.bn = 0; G.W = []; iceBoard(); }
  function iceBoard() {
    if (G.mode !== 2 && G.bn >= 3) { end('Vườn đã nở hoa!'); return; } const B = board(); if (!B) { end('Chưa đủ từ để xếp bảng'); return; } G.bn++; G.B = B; G.W = B.W; G.path = []; const f = Math.max(...B.cell.map(c => c.length));
    box().innerHTML = `<div class="gk-pl gk-ice">${sky('')}${pills()}<p class="gk-bn">Bảng ${G.bn}${G.mode === 2 ? '' : '/3'}</p><div class="gk-hs">${G.W.map((w, i) => `<div class="gk-h" data-w="${i}"></div>`).join('')}</div><div class="gk-gd" style="--c:${B.C}"><svg aria-hidden="true"><polyline/></svg>${B.cell.map((c, i) => `<div class="gk-cl ${ZH ? 'cn' : ''} ${G.ph2 ? 'w' : ''}" data-c="${i}" role="button" tabindex="0" aria-label="${H(c)}">${H(c)}</div>`).join('')}</div><div class="gk-cu" aria-live="polite"></div><div class="gk-2"><button type="button" class="gk-b2" data-gk="clear">⌫ Bỏ chọn</button><button type="button" class="gk-b2" data-gk="hint">💡 Gợi ý</button></div><div class="gk-fx" role="status"></div></div>`;
    const g = $('.gk-gd'), cw = g.clientWidth / B.C - 12; if (G.ph2) g.style.setProperty('--f', Math.max(11, Math.min(19, Math.floor(cw / (f * .6)))) + 'px'); hintsUI(); pathUI();
    let down = false, moved = false; const at = e => { const t = D.elementFromPoint(e.clientX, e.clientY), c = t && t.closest && t.closest('.gk-cl'); if (!c || !g.contains(c)) return -1; const r = c.getBoundingClientRect(); return !down || Math.hypot(e.clientX - r.left - r.width / 2, e.clientY - r.top - r.height / 2) < Math.min(r.width, r.height) * .44 ? +c.dataset.c : -1; };
    g.addEventListener('pointerdown', e => { if (G.hold > 0 || G.pause) return; const c = at(e); if (c < 0) return; e.preventDefault(); try { e.target.releasePointerCapture(e.pointerId); } catch (x) { } down = true; moved = false; step(c, true); });
    g.addEventListener('pointermove', e => { if (!down || G.hold > 0) return; const c = at(e), P = G.path; if (c < 0 || c === P[P.length - 1]) return; if (c === P[P.length - 2]) { P.pop(); pathUI(); return; } if (adj(P[P.length - 1], c) && !P.includes(c)) { moved = true; step(c); } });
    const up = () => { if (!down) return; down = false; if (moved && G.path.length > 1 && !(G.hold > 0)) { g.classList.remove('sh'); void g.offsetWidth; g.classList.add('sh'); G.path = []; pathUI(); } }; g.addEventListener('pointerup', up); g.addEventListener('pointerleave', up); g.addEventListener('pointercancel', up);
    g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { const c = e.target.closest('.gk-cl'); if (c && !(G.hold > 0)) { e.preventDefault(); step(+c.dataset.c, true); } } });
  }
  const adj = (a, b) => { const C = G.B.C; return a !== undefined && a !== b && Math.abs(Math.floor(a / C) - Math.floor(b / C)) < 2 && Math.abs(a % C - b % C) < 2; };
  function step(c, tap) {
    const P = G.path; if (tap && P[P.length - 1] === c) P.pop(); else if (P.length && !P.includes(c) && adj(P[P.length - 1], c)) P.push(c); else G.path = [c];
    pathUI(); const s = G.path.map(i => G.B.cell[i]).join('|'), w = G.W.find(v => !v.ok && v.u.join('|') === s); if (!w) return;
    w.ok = true; w.at = G.path.slice(); const p = w.miss ? 5 : good(w.x, G.mode ? 30 : 20); if (w.miss) { G.score += 5; setT('gkS', G.score); } plus(box().querySelector(`[data-c="${c}"]`), '+' + p); sayIt(w.x.k); if (G.mode === 2) G.t += 10; hintsUI(); $('.gk-gd').classList.add('good');
    wait(.55, () => { G.path = []; const g = $('.gk-gd'); if (g) g.classList.remove('good'); pathUI(); if (G.W.every(v => v.ok)) wait(.7, iceBoard); });
  }
  function pathUI() {
    const g = $('.gk-gd'); if (!g) return; const P = G.path, C = G.B.C, R = G.B.R;
    g.querySelectorAll('.gk-cl').forEach((e, i) => { e.classList.toggle('on', P.includes(i)); e.classList.toggle('dn', G.W.some(w => w.ok && w.at && w.at.includes(i))); e.classList.toggle('hi', G.W.some(w => !w.ok && w.p.slice(0, w.h).includes(i))); });
    const s = g.querySelector('svg'); s.setAttribute('viewBox', `0 0 ${C * 10} ${R * 10}`); s.setAttribute('preserveAspectRatio', 'none'); s.firstElementChild.setAttribute('points', P.map(c => (c % C * 10 + 5) + ',' + (Math.floor(c / C) * 10 + 5)).join(' '));
    const u = $('.gk-cu'); u.className = 'gk-cu' + (ZH ? ' cn' : '') + (P.length ? ' on' : ''); u.textContent = P.length ? P.map(c => G.B.cell[c]).join(G.ph2 ? ' ' : '') : ZH ? 'Nối các chữ Hán' : G.ph2 ? 'Nối các từ' : 'Nối các chữ cái';
  }
  const mask = w => { if (w.ok) return H(w.x.k); const dot = n => '•'.repeat(n); if (ZH) return H(w.x.r) + ' · ' + w.u.map((c, i) => i < w.h ? c : '□').join(''); if (G.ph2) return w.u.map((t, i) => i < w.h ? H(t) : H(t[0]) + dot(t.length - 1)).join(' '); let n = 0; return [...w.x.k].map(c => /[a-z]/i.test(c) ? (n++ < Math.max(1, w.h) ? H(c) : '•') : H(c)).join(''); };
  function hintsUI() { box().querySelectorAll('.gk-h').forEach((e, i) => { const w = G.W[i]; e.className = 'gk-h' + (w.ok ? ' ok' : ''); e.innerHTML = `<b>${H(w.x.m)}</b><span class="${ZH && w.ok ? 'cn' : ''}">${w.ok ? '❄ ' : ''}${mask(w)}</span>`; }); setT('gkL', G.hints); }
  function hint() { if (!G || G.g !== 'ice' || G.hold > 0 || G.pause) return; const w = G.W.find(v => !v.ok && !v.h) || G.W.find(v => !v.ok); if (!w) return; if (G.hints < 1) { const e = $('.gk-cu'); if (e) e.textContent = 'Đã hết lượt gợi ý'; return; } G.hints--; w.h = Math.min(w.u.length, w.h + 2); G.path = []; hintsUI(); pathUI(); }

  /* ---------- bấm nút, phím ---------- */
  D.addEventListener('click', e => {
    const b = e.target.closest && e.target.closest('[data-gk]'); if (!b) return; const a = b.dataset.gk;
    if (a === 'open') { open(b.dataset.id, b.dataset.g); return; } if (!G) return;
    if (a === 'quit') quit(); else if (a === 'mode') { G.mode = +b.dataset.m; try { sessionStorage.setItem('gk.mode', G.mode); } catch (x) { } const y = box().scrollTop; intro(); box().scrollTop = y; }
    else if (a === 'play' && G.ph === 'intro') guide(); else if (a === 'guide') guide(true); else if (a === 'shut') shut(); else if (a === 'go') { shut(); play(); }
    else if (a === 'play' || a === 'again') { if (a === 'again') { pause(false); if (G.right + G.wrong) settle(); } play(); } else if (a === 'intro') intro(); else if (a === 'pause') pause(true); else if (a === 'resume') pause(false); else if (a === 'say') sayIt(b.dataset.t);
    else if (GAMES[G.g].act) { if (G.ph === 'play' && !G.pause) GAMES[G.g].act(a, b); }
    else if (a === 'left') move(G.lane - 1); else if (a === 'right') move(G.lane + 1); else if (a === 'pop') pop(+b.dataset.i, b); else if (a === 'clear') { G.path = []; pathUI(); } else if (a === 'hint') hint();
  });
  D.addEventListener('keydown', e => {
    if (!G) return; if (e.key === 'Escape') { e.preventDefault(); if (shut()) return; if (G.ph === 'play' && !G.pause) pause(true); else quit(); return; } if (G.ph !== 'play') return;
    if (GAMES[G.g].key) { if (!G.pause) GAMES[G.g].key(e); return; }
    if (G.g === 'run') { if (e.key === 'ArrowLeft') move(G.lane - 1); else if (e.key === 'ArrowRight') move(G.lane + 1); else if (e.key === 'ArrowUp') { if (G.skip) G.hold = .001; else G.rush = true; } else return; e.preventDefault(); }
    else if (G.g === 'pop' && /^[1-6]$/.test(e.key)) { const b = box().querySelector(`[data-gk="pop"][data-i="${e.key - 1}"]`); if (b) pop(e.key - 1, b); }
  });
  D.addEventListener('visibilitychange', () => { if (D.hidden && G && G.ph === 'play' && !G.pause) pause(true); });
  addEventListener('resize', () => { if (G && G.ph === 'play' && G.g === 'run') lay(); });

  const css = D.createElement('style'); css.textContent = `
.gk-s1{fill:#c4e3fb}.gk-ha{fill:#fff1c4;opacity:.7}.gk-h1{fill:#a9cfee}.gk-sn{fill:#fff}.gk-pi{fill:#3f7ea6}.gk-tr{fill:#6b7f95}.gk-tk{fill:#d3e8f8}
[data-theme=dark] .gk-s1{fill:#17335a}[data-theme=dark] .gk-ha{fill:#ffe9a8;opacity:.25}[data-theme=dark] .gk-h1{fill:#2b5078}[data-theme=dark] .gk-sn{fill:#b9cfe4}[data-theme=dark] .gk-pi{fill:#2c587c}[data-theme=dark] .gk-tk{fill:#55789c}
.gk-bg{position:absolute;inset:0;width:100%;height:100%;display:block}
.gk-hub{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr));gap:16px;margin:14px 0 4px}
.gk-c{display:flex;flex-direction:column;padding:0;border:0;border-radius:26px;overflow:hidden;text-align:left;font:inherit;color:var(--text);background:var(--surface2);box-shadow:0 5px 0 var(--line);cursor:pointer;transition:transform .12s,box-shadow .12s}.gk-c:active{transform:translateY(3px);box-shadow:0 2px 0 var(--line)}
.gk-cv{position:relative;display:block;width:100%;aspect-ratio:9/5;overflow:hidden}.gk-cm{position:absolute;right:9%;bottom:4%;width:42%;max-width:190px}.gk-cm img{display:block;width:100%}.gk-cm.sled{right:7%;bottom:5%}.gk-cm.sled img{margin-bottom:-9%}.gk-sl{display:block;width:100%}
.pr-n{background:var(--pri-soft);border-radius:16px;padding:11px 15px;font-weight:600}.pr-g{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:10px}.pr-g button{display:flex;align-items:center;gap:12px;min-height:58px;padding:11px 15px;border:0;border-radius:18px;background:var(--surface2,var(--card));color:var(--text);font:inherit;text-align:left;cursor:pointer;box-shadow:0 4px 0 var(--line)}.pr-g i{font-style:normal;font-size:22px}.pr-g span{min-width:0}.pr-g b{display:block;font-size:16.5px;line-height:1.3}.pr-g small{display:block;color:var(--muted);font-size:14px;line-height:1.35}
.gk-ct{display:grid;gap:3px;padding:12px 16px 15px}.gk-ct b{font:800 19px/1.25 var(--serif)}.gk-ct small{font-size:14.5px;font-weight:600;color:var(--muted)}.gk-ct em{font-style:normal;font-weight:700;font-size:14px;color:var(--pri)}
@media(max-width:560px){.gk-hub{gap:12px}.gk-hub .gk-c{flex-direction:row;align-items:stretch}.gk-hub .gk-cv{width:42%;flex:none;aspect-ratio:auto;min-height:104px}.gk-hub .gk-cm{width:58%;right:3%}.gk-hub .gk-ct{align-content:center;min-width:0}}
.gk{--gb:#e4f0fb;--gs:#fff;--gt:#17395c;--gm:#46617d;--gl:#bcd8ee;--gp:#1f5c8f;--gd:#123d63;position:fixed;inset:0;z-index:9995;background:var(--gb);color:var(--gt);overflow:auto;overscroll-behavior:contain;font-family:var(--font,'Nunito',system-ui,sans-serif);font-weight:600;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent}
[data-theme=dark] .gk{--gb:#0f2036;--gs:#1f3b5b;--gt:#eef5fc;--gm:#aac3da;--gl:#41658a;--gp:#2f78b4;--gd:#143f64}
.gk button{font-family:inherit;color:inherit}.gk h1,.gk h2{font-family:var(--serif,'Baloo 2',sans-serif);font-weight:800;color:var(--gt);margin:0}.gk .cn{font-family:var(--kai,KaiTi,STKaiti,serif);font-weight:400}
.gk-in{max-width:560px;margin:0 auto;padding:max(14px,env(safe-area-inset-top)) 18px calc(28px + env(safe-area-inset-bottom))}.gk-hd{display:flex;align-items:center;gap:12px;margin-bottom:14px}.gk-in h1{font-size:25px}.gk-in h2{font-size:19px;margin:20px 0 10px}.gk-cv.big,.gk-end .gk-cv{border-radius:28px}
.gk-ib{flex:none;width:48px;height:48px;border:0;border-radius:50%;background:var(--gs);font-weight:800;font-size:19px;display:grid;place-items:center;cursor:pointer;box-shadow:0 3px 0 var(--gl);padding:0}.gk-ib.sm{width:42px;height:42px;font-size:16px}
.gk-tp{margin:12px 2px;color:var(--gm);font-size:15px}.gk-how{background:var(--gs);border-radius:24px;padding:15px 18px}.gk-how b{font:800 18px/1.3 var(--serif)}.gk-how p{margin:5px 0 0;font-size:16px;line-height:1.5}
.gk-ms{display:grid;grid-template-columns:repeat(3,1fr);gap:9px}.gk-ms button{min-height:48px;padding:8px 4px;border:0;border-radius:16px;background:var(--gs);box-shadow:inset 0 0 0 2px var(--gl);font-weight:800;font-size:15px;cursor:pointer}.gk-ms [aria-checked=true]{background:var(--gp);color:#fff;box-shadow:none}
.gk-md{color:var(--gm);font-size:15px;margin:10px 2px}.gk-go{display:block;width:100%;min-height:58px;border:0;border-radius:99px;background:url(winter/cap.svg) left top/112px 14px repeat-x,var(--gp);color:#fff!important;font:800 19px/1.2 var(--serif)!important;padding:18px 16px 12px;box-shadow:0 5px 0 var(--gd);cursor:pointer;margin-top:16px}.gk-go:active{transform:translateY(4px);box-shadow:0 1px 0 var(--gd)}
.gk-2{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px}.gk-b2{min-height:48px;border:0;border-radius:99px;background:var(--gs);box-shadow:inset 0 0 0 2px var(--gl),0 3px 0 var(--gl);font-weight:800;font-size:16px;cursor:pointer;padding:8px 12px}
.gk-end{text-align:center}.gk-end h1{margin-top:14px}.gk-end h2{text-align:left}.gk-st{font-size:42px;line-height:1.1;color:var(--gl)}.gk-st i{font-style:normal}.gk-st .on{color:#f2a71b}.gk-sc{font:800 52px/1 var(--serif)}.gk-sc small{font-size:18px;margin-left:8px}.gk-rec{font:800 18px/1.3 var(--serif);margin:8px 0}
.gk-ml{display:grid;gap:10px;text-align:left}.gk-ml>div{display:flex;gap:12px;background:var(--gs);border-radius:20px;padding:12px 14px}.gk-ml p{margin:0;font-size:16px;line-height:1.45}.gk-ml p>b{font-size:19px}.gk-ml b.cn{font-size:25px}.gk-ml span{color:var(--gm);font-size:15px}.gk-ml small{display:block;color:var(--gm);font-size:14.5px;margin-top:3px}.gk-ml small.cn{font-size:19px}
.gk-pl{position:relative;isolation:isolate;max-width:620px;height:100%;min-height:520px;margin:0 auto;display:flex;flex-direction:column;overflow:hidden;padding-top:max(12px,env(safe-area-inset-top))}.gk-pl>.gk-bg{z-index:-1}.gk-run{background:#c4e3fb}[data-theme=dark] .gk-run{background:#17335a}
.gk-top{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:0 12px;position:relative;z-index:3}.gk-ps{display:flex;gap:7px;min-width:0}.gk-ps span{background:var(--gs);border-radius:99px;padding:8px 12px;font-size:15.5px;font-weight:700;white-space:nowrap;box-shadow:0 3px 0 var(--gl)}.gk-ps .low{background:#ffd9d4;color:#8f1f18}.gk-ps .hit{animation:gksh .4s}
.gk-qs{display:flex;justify-content:center;padding:12px 16px 6px;position:relative;z-index:3}.gk-q{background:var(--gs);border:3px solid var(--gp);border-radius:26px;padding:9px 20px;font-weight:800;line-height:1.3;text-align:center;max-width:100%;min-height:50px;display:grid;place-items:center}
.gk-sc0{position:relative;flex:1;overflow:hidden;touch-action:none;cursor:pointer}
.gk-gt{position:absolute;left:0;top:0;width:0;height:0;will-change:transform}.gk-gt>svg{position:absolute;width:112px;left:-56px;bottom:0;transform-origin:50% 100%}.gk-gt span{position:absolute;top:-6px;left:0;width:min(calc(100vw / 3 - 10px),196px);transform:translateX(-50%);background:var(--gs);border:3px solid var(--gl);border-radius:17px;padding:7px 5px;text-align:center;line-height:1.2;box-shadow:0 4px 0 rgba(30,80,130,.18)}.gk-gt span b{font-weight:800;overflow-wrap:anywhere}.gk-gt span b.cn{font-weight:400}.gk-gt small,.gk-bb small{display:block;font-size:13px;color:var(--gm);line-height:1.2}
.gk-gt.on span{border-color:var(--gp)}.gk-gt.ok span{background:#d9f3d0;border-color:#45a33a;color:#17395c}.gk-gt.no span{background:#ffe0dc;border-color:#d8443c;color:#17395c}.gk-gt.ok small,.gk-gt.no small,.gk-bb.tip small,.gk-bb.no small{color:#46617d}
.gk-me{position:absolute;left:50%;bottom:7%;width:104px;margin-left:-52px;transition:left .2s cubic-bezier(.3,.8,.4,1);z-index:2;pointer-events:none}.gk-me img{display:block;width:92px;margin:0 auto -9px;animation:gkb .5s ease-in-out infinite alternate}.gk-me.hit{animation:gksh .45s}
.gk-ar{position:absolute;left:0;right:0;bottom:calc(8px + env(safe-area-inset-bottom));display:flex;justify-content:space-between;padding:0 10px;z-index:3;pointer-events:none}.gk-ar button{pointer-events:auto;width:52px;height:52px;border:0;border-radius:50%;background:var(--gs);font:800 30px/1 var(--serif);opacity:.92;box-shadow:0 3px 0 var(--gl);cursor:pointer;padding:0 0 5px}
.gk-fr{position:absolute;left:0;width:100%;bottom:74.5%;height:auto}.gk-ts svg{position:absolute;width:64px;top:26%;animation:4.5s linear infinite}.gk-ts .l{left:12%;animation-name:gkl}.gk-ts .r{right:12%;animation-name:gkr}
@keyframes gkl{from{transform:translate(0,-60%) scale(.3)}to{transform:translate(-34vw,62vh) scale(1.9)}}@keyframes gkr{from{transform:translate(0,-60%) scale(.3)}to{transform:translate(34vw,62vh) scale(1.9)}}
.gk-bs{flex:1;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));align-content:center;justify-items:center;gap:26px 12px;padding:10px 12px;z-index:1}
.gk-bb{width:100%;max-width:150px;aspect-ratio:1;border:0;background:none;padding:0;cursor:pointer;animation:gkf 3.6s ease-in-out infinite;animation-delay:var(--d)}.gk-bb span{display:grid;align-content:center;justify-items:center;width:100%;height:100%;border-radius:50%;border:4px solid #3f86cc;padding:2px;text-align:center;line-height:1.15;color:var(--gt);background:radial-gradient(circle at 30% 24%,#fff 0 7%,transparent 8%),var(--gs);box-shadow:0 8px 18px -8px rgba(30,80,150,.5);transition:transform .25s,opacity .25s}.gk-bb b{font-weight:800;overflow-wrap:anywhere}.gk-bb b.cn{font-weight:400}
[data-theme=dark] .gk-bb span{background:radial-gradient(circle at 30% 22%,rgba(255,255,255,.28) 0 5%,transparent 6%),var(--gs)}.gk-bb.nw span{animation:gkin .3s}.gk-bb.ok span{transform:scale(1.45);opacity:0}.gk .gk-bb.no span{border-color:#d8443c;background:#ffe0dc;color:#17395c;animation:gksh .4s}.gk .gk-bb.tip span{border-color:#45a33a;background:#d9f3d0;color:#17395c}
.gk-ft{height:22%;max-height:170px;display:flex;justify-content:center;align-items:flex-end;padding-bottom:calc(14px + env(safe-area-inset-bottom))}.gk-ft img{height:100%}
.gk-fx{position:absolute;left:14px;right:14px;bottom:calc(16px + env(safe-area-inset-bottom));z-index:6;background:#17395c;color:#fff;border-radius:22px;padding:13px 18px;font-size:16px;line-height:1.4;transform:translateY(150%);visibility:hidden;transition:transform .2s;pointer-events:none}.gk-fx.on{transform:none;visibility:visible}.gk-fx b{font-size:19px}.gk-fx b.cn{font-size:25px}.gk-fx small{display:block;font-size:14.5px;color:#ffd3cd;margin-top:3px}.gk-fx small b{font-size:15.5px}.gk-fx small b.cn{font-size:20px}
.gk-ice{height:auto;min-height:100%;padding-bottom:calc(16px + env(safe-area-inset-bottom))}.gk-bn{text-align:center;margin:8px 0 6px;font-size:14.5px;color:var(--gt)}.gk-hs{display:grid;grid-template-columns:1fr 1fr;gap:8px;padding:0 14px}.gk-h{background:var(--gs);border-radius:18px;padding:9px 13px;border:2px solid var(--gl);display:flex;flex-direction:column;justify-content:space-between;gap:4px;min-width:0}.gk-h b{font-size:15px;line-height:1.3;font-weight:800;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}.gk-h span{font-size:15px;color:var(--gm);overflow-wrap:anywhere;letter-spacing:.03em}.gk-h.ok{background:#d9f3d0;border-color:#45a33a}.gk-h.ok b,.gk-h.ok span{color:#17395c}.gk-h.ok span{font-weight:800}.gk-h span.cn{font-size:21px}
.gk-gd{position:relative;display:grid;grid-template-columns:repeat(var(--c),1fr);width:min(calc(100% - 28px),430px);margin:12px auto 0;background:var(--gs);border-radius:26px;padding:0;overflow:hidden;touch-action:none;box-shadow:0 5px 0 var(--gl)}.gk-gd svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:1}.gk-gd polyline{fill:none;stroke:#f2a71b;stroke-width:9px;stroke-linecap:round;stroke-linejoin:round;opacity:.55;vector-effect:non-scaling-stroke}
.gk-cl{aspect-ratio:1;margin:4px;border-radius:16px;border:2.5px solid var(--gl);background:var(--gb);display:grid;place-items:center;font:800 23px/1 var(--serif);cursor:pointer;min-width:0}.gk-cl.cn{font-size:33px;font-weight:400}.gk-cl.w{font:800 var(--f,15px)/1.1 var(--font);aspect-ratio:auto;min-height:58px}.gk-cl.dn{background:#cfe9fb;border-color:#6fb3e2;color:#17395c}.gk-cl.hi{background:#fff3cf;border-color:#e8a020;border-style:dashed;color:#17395c}.gk-cl.on{background:#ffe9a8;border-color:#e8a020;color:#17395c}.gk-gd.good .gk-cl.on{background:#bfeab2;border-color:#45a33a}.gk-gd.sh{animation:gksh .4s}
.gk-cu{margin:12px 14px 0;min-height:46px;border-radius:99px;background:var(--gs);display:grid;place-items:center;font-size:16px;color:var(--gm)}.gk-cu.on{color:var(--gt);font-weight:800;font-size:20px}.gk-cu.cn{font-family:var(--font)!important}.gk-cu.cn.on{font-family:var(--kai,KaiTi,STKaiti,serif)!important;font-size:27px;font-weight:400}.gk-ice .gk-2{margin:12px 14px 0}
.gk-pa{position:fixed;inset:0;z-index:20;background:rgba(15,35,60,.6);display:grid;place-items:center;padding:20px}.gk-pa>div{background:var(--gb);border-radius:28px;padding:24px;width:min(100%,340px);display:grid;gap:12px;text-align:center}.gk-pa h2{font-size:24px}.gk-pa .gk-go{margin:0}
.gk-plus{position:fixed;z-index:12;transform:translate(-50%,0);font:800 26px/1 var(--serif);font-style:normal;color:#1d7a2c;text-shadow:0 0 6px #fff,0 0 6px #fff;pointer-events:none;animation:gkp .9s ease-out forwards}
.gk-h3{font:800 18px/1.3 var(--serif);margin:20px 0 0}.gk-gd0{z-index:21;overflow:auto;padding:16px 14px}.gk .gk-gd0>div{position:relative;max-width:460px;width:100%;margin:auto;text-align:left}.gk-gx{position:absolute;right:12px;top:12px;background:var(--gb)}.gk-gt0{margin:2px 0 10px;color:var(--gm);font-size:16px}.gk-gd0 ol{list-style:none;margin:0;padding:0;display:grid;gap:9px}.gk-gd0 li{display:flex;gap:12px;align-items:center;background:var(--gs);border-radius:18px;padding:10px 13px;font-size:16px;line-height:1.4}.gk-gd0 li i{font-style:normal;font-size:25px;flex:none;width:32px;text-align:center}.gk-ge{margin:11px 0 0;padding:10px 14px;border-radius:16px;background:#fff3cf;color:#4a3400;font-size:16px;line-height:1.45}.gk .gk-ge .cn{font-size:23px}.gk-gn{margin:11px 2px 0;font-size:15px;line-height:1.45;color:var(--gm)}.gk .gk-gd0 .gk-go{margin-top:14px}
.gk-pz *{animation-play-state:paused!important}
@keyframes gkp{from{opacity:1}to{opacity:0;transform:translate(-50%,-60px)}}@keyframes gkb{to{transform:translateY(-4px)}}@keyframes gkf{50%{transform:translateY(-10px)}}@keyframes gkin{from{transform:scale(.3);opacity:0}}@keyframes gksh{20%{transform:translateX(-7px)}40%{transform:translateX(6px)}60%{transform:translateX(-4px)}80%{transform:translateX(3px)}}
@media(max-height:700px){.gk-ft{display:none}.gk-bs{padding-bottom:30px}.gk-gd:not(:has(.w)){width:min(calc(100% - 28px),52vh)}}
@media(min-width:640px){.gk-gd:not(:has(.w)){width:clamp(270px,calc(100vh - 420px),430px)}}
@media(prefers-reduced-motion:reduce){.gk *{animation:none!important}.gk-ts{display:none}}`;
  D.head.appendChild(css);
  /* v123: gmgames.js dùng chung khung này để thêm trò ngữ pháp */
  const kit = { H, shuf, fresh, seen, hash, sayIt, $, box, ZH, HERO, st: () => G, pills, setT, good, bad, hurt, end, plus, sky, pfs, cap, close, fill, others, pool, wait };
  window.GK = { kit, reg: (g, d) => { GAMES[g] = d; COVER[g] = d.cover; if (d.wg) WG.push(g); }, guides: GUIDES, card: cardG, hub, open, close: quit, best, on: () => !!G, _: { st: () => G, tick: dt => { last = performance.now(); if (G.g === 'run' && !(G.hold > 0)) runTick(dt); }, board, pool, icePool, start: play } };
  if (ZH && typeof VIEWS !== 'undefined') VIEWS.game = () => hub(curL().id, window.ZPR ? ZPR() : []);
})();
