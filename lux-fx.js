/* lux-fx.js — hiệu ứng & tiện ích nổi bật cho web Anh và web Trung (v58).
   1. Banner "Hôm nay" ở màn Tổng quan: lời chào theo giờ, vòng mục tiêu ngày, chuỗi ngày,
      Từ của ngày (lấy từ chính kho từ của bạn, có nút phát âm), nút đi nhanh.
   2. Thẻ ghi nhớ lật 3D khi hiện đáp án, trượt vào khi sang thẻ mới.
   3. Đúng → nháy sáng xanh + tia vàng; sai → rung nhẹ (kèm rung máy trên điện thoại).
   4. Pháo hoa khi hoàn thành một phiên có điểm số.
   5. Con số trong ô thống kê đếm dần lên khi mở màn.
   6. Gợn sóng khi bấm nút.
   Chỉ đọc dữ liệu học (S), không ghi gì vào đó. Mọi hiệu ứng dùng transform/opacity và tắt khi máy bật "giảm chuyển động". */
(function () {
  'use strict';
  var app = document.getElementById('app'); if (!app) return;
  var IS_ZH = !document.getElementById('nav');
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var D = document;

  function st() { try { return typeof S !== 'undefined' ? S : null; } catch (e) { return null; } }
  function view() { try { return typeof ui !== 'undefined' && ui ? ui.view : ''; } catch (e) { return ''; } }
  function todayKey() { var d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function hash(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }

  /* ---------- dữ liệu cho banner ---------- */
  function words() {
    var s = st(); if (!s) return [];
    try {
      if (IS_ZH) return [].concat.apply([], (s.lessons || []).map(function (l) { return l.vocab || []; })).filter(function (w) { return w && w.h; });
      return [].concat.apply([], (s.topics || []).map(function (t) { return t.words || []; })).filter(function (w) { return w && w.w && w.vi; });
    } catch (e) { return []; }
  }
  function todayDone() {
    var s = st(); if (!s || !s.day) return 0; var d = s.day[todayKey()] || {};
    return IS_ZH ? (d.nw || 0) + (d.rv || 0) : (d['new'] || 0) + (d.reviews || 0) + (d.sent || 0);
  }
  function streakN() {
    try { if (typeof streak === 'function') return streak(); } catch (e) { }
    var s = st(), log = s && (s.log || s.day); if (!log) return 0;
    var n = 0, t = new Date(); function k(x) { return x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0') + '-' + String(x.getDate()).padStart(2, '0'); }
    var did = function (d) { var v = log[k(d)]; return v > 0 || !!v && typeof v === "object" && (v.nw || 0) + (v.rv || 0) > 0; }; /* v121: chỉ mở web mà không học thì không tính */
    if (!did(t)) t.setDate(t.getDate() - 1); while (did(t)) { n++; t.setDate(t.getDate() - 1); } return n;
  }
  var wotdShift = 0;
  function wotd() { var W = words(); if (!W.length) return null; return W[(hash(todayKey()) + wotdShift) % W.length]; }
  function speakWord(t) {
    try { if (IS_ZH && typeof say === 'function') return say(t); if (!IS_ZH && typeof speak === 'function') return speak(t); } catch (e) { }
    try { var u = new SpeechSynthesisUtterance(t); u.lang = IS_ZH ? 'zh-CN' : 'en-US'; u.rate = .9; speechSynthesis.cancel(); speechSynthesis.speak(u); } catch (e) { }
  }
  var QUICK = IS_ZH
    ? [['cards', '📚', 'Học thẻ'], ['grammar', '🧩', 'Ngữ pháp'], ['text', '📖', 'Bài khóa'], ['talk', '💬', 'Nói với AI']]
    : [['cards', '🃏', 'Ôn thẻ'], ['gm', '📐', 'Ngữ pháp'], ['lt', '🎧', 'Nghe chép'], ['talk', '💬', 'Nói với AI']];
  function go(v) { var b = D.querySelector(IS_ZH ? '#tabs button[data-go="' + v + '"]' : '#nav button[data-v="' + v + '"]'); if (b) { b.click(); scrollTo(0, 0); } }

  function who() { try { return (JSON.parse(localStorage.getItem('eco.me') || '{}') || {}).n || 'Nguyên'; } catch (e) { return 'Nguyên'; } } /* v130: tên trong Trang cá nhân */
  function bannerHTML() {
    var h = new Date().getHours(), greet = h < 5 ? 'Khuya rồi' : h < 11 ? 'Chào buổi sáng' : h < 14 ? 'Chào buổi trưa' : h < 18 ? 'Chào buổi chiều' : 'Chào buổi tối';
    var date = new Date().toLocaleDateString('vi-VN', { weekday: 'long', day: 'numeric', month: 'long' });
    var done = todayDone(), goal = Math.max(20, done), pct = Math.min(1, done / goal), sk = streakN();
    var C = 2 * Math.PI * 34, w = wotd(), wh = '';
    if (w) {
      wh = IS_ZH
        ? '<div class="lxb-w"><div class="lxb-k">Từ của ngày</div><div class="lxb-word cn" lang="zh-Hans">' + esc(w.h) + '</div><div class="lxb-ph">' + esc(w.p) + '</div><div class="lxb-m">' + esc(w.m) + '</div>' + (w.ex && w.ex.h ? '<div class="lxb-ex"><span class="cn" lang="zh-Hans">' + esc(w.ex.h) + '</span><small>' + esc(w.ex.vi || '') + '</small></div>' : '') + '<div class="lxb-wa"><button type="button" data-lxb="say">🔊 Nghe</button><button type="button" data-lxb="next">↻ Từ khác</button></div></div>'
        : '<div class="lxb-w"><div class="lxb-k">Word of the day</div><div class="lxb-word">' + esc(w.w) + '</div><div class="lxb-ph">' + (w.ipa ? '/' + esc(w.ipa) + '/' : '') + (w.pos ? ' <i>' + esc(w.pos) + '</i>' : '') + '</div><div class="lxb-m">' + esc(w.vi) + '</div>' + (w.ex ? '<div class="lxb-ex"><span>' + esc(w.ex) + '</span>' + (w.exVi ? '<small>' + esc(w.exVi) + '</small>' : '') + '</div>' : '') + '<div class="lxb-wa"><button type="button" data-lxb="say">🔊 Nghe</button><button type="button" data-lxb="next">↻ Từ khác</button></div></div>';
    }
    return '<section class="lxb" aria-label="Hôm nay">' +
      '<div class="lxb-l"><div class="lxb-k">' + esc(date) + '</div><h2 class="lxb-h">' + greet + ', <em>' + esc(who()) + '</em></h2>' +
      '<div class="lxb-row"><div class="lxb-ring" role="img" aria-label="Đã học ' + done + ' trên ' + goal + ' lượt hôm nay"><svg viewBox="0 0 80 80"><circle cx="40" cy="40" r="34" class="bg"/><circle cx="40" cy="40" r="34" class="fg" style="stroke-dasharray:' + C.toFixed(1) + ';stroke-dashoffset:' + C.toFixed(1) + '" data-off="' + (C * (1 - pct)).toFixed(1) + '"/></svg><b>' + done + '</b><span>/' + goal + '</span></div>' +
      '<div class="lxb-meta"><div><b>' + (sk ? '🔥 ' + sk : '🌱 0') + '</b><span>' + (sk ? 'ngày liên tiếp' : 'học hôm nay để bắt đầu chuỗi') + '</span></div><div><b>' + (pct >= 1 ? 'Đạt mục tiêu ✨' : Math.round(pct * 100) + '%') + '</b><span>mục tiêu hôm nay</span></div></div></div>' +
      '<div class="lxb-q">' + QUICK.map(function (q) { return '<button type="button" data-lxgo="' + q[0] + '"><span>' + q[1] + '</span>' + q[2] + '</button>'; }).join('') + '</div></div>' +
      wh + '</section>';
  }
  function placeBanner() {
    var v = view(), want = IS_ZH ? v === 'home' : v === 'dash';
    var cur = app.querySelector(':scope > .lxb');
    if (!want) return;
    if (cur) return;
    var tmp = D.createElement('div'); tmp.innerHTML = bannerHTML(); var el = tmp.firstChild;
    var hero = app.querySelector(':scope > .hero');
    if (IS_ZH && hero) {                          /* web Trung: thay khung chào cũ, giữ dòng "còn X từ cần ôn" */
      var p = hero.querySelector('p'); if (p) { var sub = D.createElement('p'); sub.className = 'lxb-sub'; sub.innerHTML = p.innerHTML; el.querySelector('.lxb-h').after(sub); }
      hero.replaceWith(el);
    } else app.insertBefore(el, app.firstChild);
    var fg = el.querySelector('.fg');
    if (fg) { if (reduce) fg.style.strokeDashoffset = fg.dataset.off; else requestAnimationFrame(function () { requestAnimationFrame(function () { fg.style.strokeDashoffset = fg.dataset.off; }); }); }
  }
  app.addEventListener('click', function (e) {
    var b = e.target.closest('[data-lxgo]'); if (b) { go(b.dataset.lxgo); return; }
    var a = e.target.closest('[data-lxb]'); if (!a) return;
    if (a.dataset.lxb === 'say') { var w = wotd(); if (w) speakWord(IS_ZH ? w.h : w.w); }
    else { wotdShift++; var old = app.querySelector(':scope > .lxb .lxb-w'); var tmp = D.createElement('div'); tmp.innerHTML = bannerHTML(); var nw = tmp.querySelector('.lxb-w'); if (old && nw) { nw.classList.add('lxb-swap'); old.replaceWith(nw); } }
  });

  /* ---------- thẻ ghi nhớ: lật 3D & trượt vào ---------- */
  var lastCard = { k: '', n: 0 };
  function cardFx() {
    var c = app.querySelector(IS_ZH ? '.fc' : '.flash'); if (!c) { lastCard.k = ''; return; }
    var face = c.querySelector(IS_ZH ? '.hanzi' : '.word'), k = face ? face.textContent.trim() : '', n = c.querySelectorAll('*').length;
    if (!reduce) {
      if (k && k === lastCard.k && n > lastCard.n) { c.classList.remove('lx-deal'); c.classList.add('lx-flip'); }
      else if (k && k !== lastCard.k && lastCard.k) { c.classList.remove('lx-flip'); c.classList.add('lx-deal'); }
    }
    lastCard = { k: k, n: n };
  }

  /* ---------- đúng / sai ---------- */
  var seen = new WeakSet();
  var GOOD = '.res.yes,.fb.ok,.opt.good,.vx-fb.ok,.vx-opt.right,.mtt.ok';
  var BAD = '.res.no,.fb.no,.opt.bad,.vx-fb.bad,.vx-opt.wrong,.mtt.bad';
  function judge(root) {
    var hitGood = null, hitBad = null;
    root.querySelectorAll(GOOD).forEach(function (el) { if (!seen.has(el)) { seen.add(el); hitGood = hitGood || el; } });
    root.querySelectorAll(BAD).forEach(function (el) { if (!seen.has(el)) { seen.add(el); hitBad = hitBad || el; } });
    if (hitGood && !reduce) sparkle(hitGood);
    if (hitBad) { try { if (navigator.vibrate) navigator.vibrate(40); } catch (e) { } }
  }
  function sparkle(el) {
    var r = el.getBoundingClientRect(); if (!r.width || r.bottom < 0 || r.top > innerHeight) return;
    var box = D.createElement('div'); box.className = 'lx-spark'; box.style.left = (r.left + r.width / 2) + 'px'; box.style.top = (r.top + Math.min(r.height / 2, 40)) + 'px';
    for (var i = 0; i < 10; i++) { var s = D.createElement('i'), a = (i / 10) * Math.PI * 2, d = 38 + Math.random() * 26; s.style.setProperty('--x', (Math.cos(a) * d).toFixed(1) + 'px'); s.style.setProperty('--y', (Math.sin(a) * d).toFixed(1) + 'px'); s.style.animationDelay = (Math.random() * 60) + 'ms'; box.appendChild(s); }
    D.body.appendChild(box); setTimeout(function () { box.remove(); }, 900);
  }

  /* ---------- pháo hoa khi có điểm số ---------- */
  var lastScore = null;
  function scoreFx(root) {
    var sc = root.querySelector('.score,.vx-score'); if (!sc) { if (root === app) lastScore = null; return; }
    if (sc === lastScore || seen.has(sc)) return; seen.add(sc); lastScore = sc;
    if (!reduce) confetti();
  }
  function confetti() {
    var cv = D.createElement('canvas'); cv.className = 'lx-conf'; D.body.appendChild(cv);
    var dpr = Math.min(2, devicePixelRatio || 1), W = innerWidth, H = innerHeight; cv.width = W * dpr; cv.height = H * dpr;
    var x = cv.getContext('2d'); x.scale(dpr, dpr);
    var cols = IS_ZH ? ['#ff7466', '#f3dca4', '#d9b46a', '#c8372d', '#ffffff'] : ['#3fd6b8', '#f3dca4', '#d9b46a', '#74e6cf', '#ffffff'];
    var P = [], N = W < 600 ? 70 : 120;
    for (var i = 0; i < N; i++) { var side = i % 2 ? 1 : -1; P.push({ x: side > 0 ? W * .15 : W * .85, y: H * .7, vx: (Math.random() * 7 + 3) * side * (side > 0 ? 1 : 1), vy: -(Math.random() * 11 + 8), r: Math.random() * 5 + 3, rot: Math.random() * 6, vr: (Math.random() - .5) * .3, c: cols[i % cols.length], s: Math.random() < .5 }); }
    P.forEach(function (p) { if (p.x > W / 2) p.vx = -Math.abs(p.vx); else p.vx = Math.abs(p.vx); });
    var t0 = performance.now();
    (function f(t) {
      var el = t - t0; x.clearRect(0, 0, W, H);
      for (var i = 0; i < P.length; i++) { var p = P[i]; p.vy += .32; p.vx *= .985; p.x += p.vx; p.y += p.vy; p.rot += p.vr;
        x.save(); x.globalAlpha = Math.max(0, 1 - el / 2200); x.translate(p.x, p.y); x.rotate(p.rot); x.fillStyle = p.c;
        if (p.s) x.fillRect(-p.r, -p.r / 2, p.r * 2, p.r); else { x.beginPath(); x.arc(0, 0, p.r / 1.6, 0, 6.283); x.fill(); } x.restore(); }
      if (el < 2200) requestAnimationFrame(f); else cv.remove();
    })(t0);
  }

  /* ---------- đếm số ---------- */
  function countUp() {
    if (reduce) return;
    app.querySelectorAll('.stat b, .zst b').forEach(function (b) {
      var m = b.textContent.trim().match(/^(\d{1,6})(.*)$/); if (!m || b.dataset.lxc) return; var n = +m[1], tail = m[2]; if (n < 2) return; b.dataset.lxc = 1;
      var t0 = null; function f(t) { t0 = t0 || t; var p = Math.min(1, (t - t0) / 900); b.textContent = Math.round(n * (1 - Math.pow(1 - p, 3))) + tail; if (p < 1) requestAnimationFrame(f); }
      b.textContent = '0' + tail; requestAnimationFrame(f);
    });
  }

  /* ---------- theo dõi thay đổi ---------- */
  var lastView = null, pend = 0;
  function onRender() {
    pend = 0;
    var v = view(), changed = v !== lastView; lastView = v;
    placeBanner(); cardFx(); judge(app); scoreFx(app);
    if (changed) countUp();
  }
  new MutationObserver(function () { if (!pend) pend = requestAnimationFrame(onRender); }).observe(app, { childList: true, subtree: true });
  /* lớp phủ bài tập (vx) nằm ngoài #app */
  new MutationObserver(function (ms) {
    ms.forEach(function (m) { m.addedNodes.forEach(function (n) { if (n.nodeType === 1 && n.closest && (n.closest('.vxo') || (n.matches && n.matches('.vxo')))) { var o = n.closest('.vxo') || n; requestAnimationFrame(function () { judge(o); scoreFx(o); }); } }); });
  }).observe(D.body, { childList: true, subtree: true });
  requestAnimationFrame(onRender);

  /* ---------- gợn sóng khi bấm ---------- */
  if (!reduce) D.addEventListener('pointerdown', function (e) {
    var b = e.target.closest('.btn,.lxb-q button,nav#tabs button,#mbar button'); if (!b) return;
    var r = b.getBoundingClientRect(), s = D.createElement('span'), d = Math.max(r.width, r.height) * 2.2;
    s.className = 'lx-rip'; s.style.width = s.style.height = d + 'px'; s.style.left = (e.clientX - r.left - d / 2) + 'px'; s.style.top = (e.clientY - r.top - d / 2) + 'px';
    if (getComputedStyle(b).position === 'static') b.style.position = 'relative';
    b.style.overflow = 'hidden'; b.appendChild(s); setTimeout(function () { s.remove(); }, 600);
  }, { passive: true });

  /* ---------- CSS ---------- */
  var G = 'var(--gold,#d9b46a)';
  var css = D.createElement('style');
  css.textContent =
    /* banner */
    '.lxb{position:relative;display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);gap:22px;margin:0 0 22px;padding:28px 30px;border-radius:28px;overflow:hidden;isolation:isolate;color:#f6f1e7;border:1px solid rgba(217,180,106,.28);' +
    'background:radial-gradient(70% 120% at 100% 0%,rgba(217,180,106,.26),transparent 60%),' + (IS_ZH ? 'radial-gradient(60% 120% at 0% 100%,rgba(255,116,102,.25),transparent 60%),linear-gradient(130deg,#1a0b0d,#3d1214 55%,#6e2019)' : 'radial-gradient(60% 120% at 0% 100%,rgba(63,214,184,.22),transparent 60%),linear-gradient(130deg,#0f1729,#0a0e17 55%,#0f2c28)') + ';box-shadow:0 34px 70px -36px rgba(0,0,0,.85)}' +
    '.lxb::after{content:"' + (IS_ZH ? '学' : 'Aa') + '";position:absolute;right:-.04em;bottom:-.25em;font:600 240px/1 ' + (IS_ZH ? '"Noto Serif SC",serif' : 'var(--serif)') + ';color:transparent;-webkit-text-stroke:1px rgba(243,220,164,.13);z-index:-1;pointer-events:none}' +
    '.lxb-k{font-size:11.5px;font-weight:600;letter-spacing:.2em;text-transform:uppercase;color:#d9b46a;margin-bottom:8px}' +
    '.lxb-h{font-family:var(--serif);font-weight:400;font-size:clamp(26px,3.2vw,38px);line-height:1.1;margin:0 0 20px;color:#fbf6ea;letter-spacing:-.02em}' +
    '.lxb-h em{font-style:italic;background:linear-gradient(100deg,#f3dca4,#d9b46a);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent}' +
    '.lxb-sub{margin:-10px 0 18px;color:rgba(246,241,231,.78);font-size:14.5px}.lxb-sub b{color:#f3dca4}' +
    '.lxb-row{display:flex;align-items:center;gap:22px;margin-bottom:22px;flex-wrap:wrap}' +
    '.lxb-ring{position:relative;width:92px;height:92px;flex:none;display:grid;place-items:center;text-align:center}' +
    '.lxb-ring svg{position:absolute;inset:0;transform:rotate(-90deg)}.lxb-ring circle{fill:none;stroke-width:7}.lxb-ring .bg{stroke:rgba(255,255,255,.1)}' +
    '.lxb-ring .fg{stroke:#f3dca4;stroke-linecap:round;transition:stroke-dashoffset 1.3s cubic-bezier(.2,.7,.2,1)}' +
    '.lxb-ring b{font:500 26px/1 var(--serif);color:#fff}.lxb-ring span{position:absolute;bottom:22px;font-size:11px;color:rgba(255,255,255,.55)}' +
    '.lxb-meta{display:grid;gap:10px}.lxb-meta b{display:block;font:500 19px/1.2 var(--serif);color:#fbf6ea}.lxb-meta span{font-size:12.5px;color:rgba(246,241,231,.62)}' +
    '.lxb-q{display:flex;flex-wrap:wrap;gap:8px}' +
    '.lxb-q button{display:inline-flex;align-items:center;gap:8px;border:1px solid rgba(243,220,164,.25);background:rgba(255,255,255,.06);color:#f6f1e7;font:inherit;font-size:13.5px;font-weight:600;padding:8px 14px;border-radius:999px;cursor:pointer;transition:background .2s,border-color .2s,transform .15s}' +
    '.lxb-q button:hover{background:rgba(243,220,164,.14);border-color:rgba(243,220,164,.55);transform:translateY(-1px)}' +
    '.lxb-w{position:relative;padding:20px 22px;border-radius:20px;background:rgba(255,255,255,.055);border:1px solid rgba(243,220,164,.2);display:flex;flex-direction:column}' +
    '.lxb-word{font:500 clamp(30px,3.4vw,42px)/1.1 ' + (IS_ZH ? '"Noto Serif SC","Songti SC",serif;font-weight:700' : 'var(--serif)') + ';color:#fff;letter-spacing:-.01em;margin:2px 0 4px}' +
    '.lxb-ph{font-family:var(--serif);font-style:italic;color:#f3dca4;font-size:16px}.lxb-ph i{font-style:normal;font-family:inherit;opacity:.7;font-size:13px;margin-left:6px}' +
    '.lxb-m{font-weight:600;font-size:16px;margin:8px 0 10px;color:#fbf6ea}' +
    '.lxb-ex{font-size:14px;line-height:1.5;color:rgba(246,241,231,.85);border-left:2px solid #d9b46a;padding-left:10px;margin-bottom:14px}.lxb-ex small{display:block;color:rgba(246,241,231,.55);font-size:12.5px;margin-top:2px}' +
    '.lxb-wa{display:flex;gap:8px;margin-top:auto}' +
    '.lxb-wa button{border:0;border-radius:999px;padding:8px 14px;font:inherit;font-size:13px;font-weight:600;cursor:pointer;background:linear-gradient(135deg,#f3dca4,#c9a35a);color:#1b1405}' +
    '.lxb-wa button+button{background:rgba(255,255,255,.08);color:#f6f1e7;border:1px solid rgba(243,220,164,.25)}' +
    '.lxb-swap{animation:lxsw .45s cubic-bezier(.2,.7,.2,1)}@keyframes lxsw{from{opacity:0;transform:translateY(10px) scale(.98)}to{opacity:1;transform:none}}' +
    '@media(max-width:860px){.lxb{grid-template-columns:1fr;padding:22px 20px;border-radius:24px}.lxb::after{font-size:170px}}' +
    /* lật thẻ */
    '.lx-flip{animation:lxflip .5s cubic-bezier(.2,.7,.2,1)}@keyframes lxflip{0%{transform:perspective(1200px) rotateY(-75deg) scale(.96);opacity:.4}100%{transform:none;opacity:1}}' +
    '.lx-deal{animation:lxdeal .42s cubic-bezier(.2,.7,.2,1)}@keyframes lxdeal{0%{transform:translateX(46px) rotate(2.5deg);opacity:0}100%{transform:none;opacity:1}}' +
    /* đúng sai */
    '.res.yes,.fb.ok,.opt.good,.vx-fb.ok,.vx-opt.right{animation:lxok .6s cubic-bezier(.2,.7,.2,1)}' +
    '@keyframes lxok{0%{transform:scale(.96);box-shadow:0 0 0 0 rgba(63,214,130,.55)}45%{transform:scale(1.015)}100%{transform:none;box-shadow:0 0 0 14px rgba(63,214,130,0)}}' +
    '.res.no,.fb.no,.opt.bad,.vx-fb.bad,.vx-opt.wrong{animation:lxno .42s}' +
    '@keyframes lxno{20%{transform:translateX(-7px)}40%{transform:translateX(6px)}60%{transform:translateX(-4px)}80%{transform:translateX(2px)}}' +
    '.lx-spark{position:fixed;z-index:300;width:0;height:0;pointer-events:none}' +
    '.lx-spark i{position:absolute;left:-4px;top:-4px;width:8px;height:8px;border-radius:2px;background:' + G + ';transform:rotate(45deg);animation:lxsp .8s cubic-bezier(.2,.7,.2,1) forwards}' +
    '.lx-spark i:nth-child(3n){background:#4ade80;border-radius:50%}.lx-spark i:nth-child(3n+1){background:#fff}' +
    '@keyframes lxsp{0%{transform:translate(0,0) rotate(45deg) scale(.4);opacity:1}100%{transform:translate(var(--x),var(--y)) rotate(225deg) scale(1);opacity:0}}' +
    '.lx-conf{position:fixed;inset:0;width:100vw;height:100vh;z-index:310;pointer-events:none}' +
    /* gợn sóng */
    '.lx-rip{position:absolute;border-radius:50%;background:currentColor;opacity:.22;transform:scale(0);animation:lxrip .6s ease-out forwards;pointer-events:none}' +
    '@keyframes lxrip{to{transform:scale(1);opacity:0}}' +
    '@media(prefers-reduced-motion:reduce){.lx-flip,.lx-deal,.res.yes,.res.no,.fb.ok,.fb.no,.opt.good,.opt.bad,.vx-fb.ok,.vx-fb.bad,.vx-opt.right,.vx-opt.wrong,.lxb-swap{animation:none!important}}';
  D.head.appendChild(css);
})();
