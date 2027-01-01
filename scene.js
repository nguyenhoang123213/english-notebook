/* scene.js (v137): phần bay lượn của các cảnh: hoa rơi (xuân), bướm (hè), lá rơi (thu), sao lấp lánh (đêm), bong bóng (biển).
   Mùa đông vẫn dùng tuyết trong winter.js. Tắt bật chung một nút (eco.snow). Chỉ là hình nền, không đụng dữ liệu học. Nạp SAU winter.js. */
(function () {
  'use strict';
  var D = document, R = D.documentElement, reduce = matchMedia('(prefers-reduced-motion: reduce)').matches, cv = null, raf = 0, F = [], W = 0, H = 0, last = 0, kind = '', shot = null;
  var rnd = function (a, b) { return a + Math.random() * (b - a); }, pick = function (a) { return a[Math.floor(Math.random() * a.length)]; };
  var NUM = { spring: [18, 34], summer: [5, 9], autumn: [14, 26], night: [46, 100], sea: [16, 30] };
  var COL = { spring: ['#f9a8c4', '#fcc4d8', '#f58cb0'], summer: ['#f2893d', '#5aa9e6', '#e868a2', '#8f7be0'], autumn: ['#e8762c', '#f2a33a', '#c94f2b', '#d9a441'] };
  function make(first) {
    var up = kind === 'sea', y = first ? Math.random() * H : up ? H + 14 : -14;
    return { x: Math.random() * W, y: y, a: rnd(0, 6.3), r: rnd(0, 6.3), s: kind === 'sea' ? rnd(3, 10) : kind === 'night' ? rnd(.7, 2.1) : rnd(6, 11), v: kind === 'summer' ? rnd(22, 40) : rnd(18, 42), w: rnd(.5, 1.5), d: Math.random() < .5 ? -1 : 1, c: COL[kind] && pick(COL[kind]), o: rnd(.55, .95) };
  }
  function size() { if (!cv) return; var d = Math.min(2, devicePixelRatio || 1); W = innerWidth; H = innerHeight; cv.width = W * d; cv.height = H * d; cv.getContext('2d').setTransform(d, 0, 0, d, 0, 0); }
  var DRAW = {
    spring: function (x, f) { x.rotate(f.r); x.fillStyle = f.c; x.beginPath(); x.moveTo(0, -f.s); x.quadraticCurveTo(f.s, -f.s * .2, 0, f.s); x.quadraticCurveTo(-f.s, -f.s * .2, 0, -f.s); x.fill(); },
    autumn: function (x, f) { x.rotate(f.r); x.fillStyle = f.c; x.beginPath(); x.moveTo(0, -f.s * 1.2); x.quadraticCurveTo(f.s * 1.1, 0, 0, f.s); x.quadraticCurveTo(-f.s * 1.1, 0, 0, -f.s * 1.2); x.fill(); x.strokeStyle = 'rgba(90,45,15,.5)'; x.lineWidth = 1; x.beginPath(); x.moveTo(0, -f.s * .8); x.lineTo(0, f.s * 1.4); x.stroke(); },
    summer: function (x, f) { var k = .25 + .75 * Math.abs(Math.sin(f.r * 3)), s = f.s; x.rotate(f.d * .35); x.fillStyle = f.c; [-1, 1].forEach(function (m) { x.beginPath(); x.ellipse(m * s * .62 * k, -s * .35, s * .62 * k, s * .62, 0, 0, 6.3); x.ellipse(m * s * .5 * k, s * .5, s * .46 * k, s * .44, 0, 0, 6.3); x.fill(); }); x.fillStyle = '#4b3a2e'; x.beginPath(); x.ellipse(0, 0, 1.5, s * .75, 0, 0, 6.3); x.fill(); },
    sea: function (x, f) { x.strokeStyle = '#3fa9bd'; x.lineWidth = 1.5; x.fillStyle = 'rgba(255,255,255,.45)'; x.beginPath(); x.arc(0, 0, f.s, 0, 6.3); x.fill(); x.stroke(); x.fillStyle = '#fff'; x.beginPath(); x.arc(-f.s * .35, -f.s * .35, f.s * .22, 0, 6.3); x.fill(); },
    night: function (x, f) { x.fillStyle = R.getAttribute('data-theme') === 'dark' ? '#fff6d2' : '#8f88de'; x.beginPath(); x.arc(0, 0, f.s, 0, 6.3); x.fill(); }
  };
  function frame(t) {
    raf = requestAnimationFrame(frame); if (t - last < 33) return; var dt = Math.min(.1, (t - last) / 1000), x = cv.getContext('2d'); last = t; x.clearRect(0, 0, W, H);
    F.forEach(function (f, i) {
      f.a += f.w * dt; f.r += f.w * dt * (kind === 'summer' ? 3 : 1);
      if (kind === 'sea') { f.y -= f.v * dt; f.x += Math.sin(f.a * 2) * 10 * dt; if (f.y < -16) f = F[i] = make(); }
      else if (kind === 'summer') { f.x += f.d * f.v * dt; f.y += Math.sin(f.a * 1.7) * 26 * dt; if (f.x < -24) f.x = W + 20; if (f.x > W + 24) f.x = -20; if (f.y < 0) f.y = 10; if (f.y > H) f.y = H - 10; }
      else if (kind !== 'night') { f.y += f.v * dt; f.x += Math.sin(f.a) * 24 * dt; if (f.y > H + 16) f = F[i] = make(); }
      x.save(); x.translate(f.x, f.y); x.globalAlpha = kind === 'night' ? .25 + .7 * Math.abs(Math.sin(f.a)) : f.o; DRAW[kind](x, f); x.restore();
    });
    if (kind === 'night') { /* thỉnh thoảng có một ngôi sao băng */
      if (!shot && Math.random() < .004) shot = { x: rnd(W * .2, W * .9), y: rnd(0, H * .35), l: 1 };
      if (shot) { shot.x -= 420 * dt; shot.y += 190 * dt; shot.l -= dt * 1.1; if (shot.l <= 0) shot = null; else { x.globalAlpha = shot.l; x.strokeStyle = R.getAttribute('data-theme') === 'dark' ? '#fff6d2' : '#7d75d6'; x.lineWidth = 2.2; x.beginPath(); x.moveTo(shot.x, shot.y); x.lineTo(shot.x + 62, shot.y - 28); x.stroke(); x.globalAlpha = 1; } }
    }
  }
  function run() {
    var k = R.getAttribute('data-season'), off = true; try { off = localStorage.getItem('eco.snow') === '0'; } catch (e) { off = false; }
    cancelAnimationFrame(raf); raf = 0;
    if (!DRAW[k] || off || reduce) { if (cv) { cv.remove(); cv = null; } kind = ''; return; }
    if (!cv) { cv = D.createElement('canvas'); cv.id = 'scfall'; cv.setAttribute('aria-hidden', 'true'); D.body.appendChild(cv); size(); }
    if (kind !== k) { kind = k; shot = null; F = []; for (var i = 0; i < NUM[k][W < 700 ? 0 : 1]; i++) F.push(make(true)); }
    if (!D.hidden && !D.getElementById('gko')) raf = requestAnimationFrame(frame);
  }
  addEventListener('resize', size); D.addEventListener('visibilitychange', run);
  if (window.WINTER) { var base = WINTER.snow; WINTER.snow = function () { base(); run(); }; }
  D.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('[data-wn=snow]')) run(); });
  addEventListener('storage', function (e) { if (e.key === 'eco.snow') run(); });
  new MutationObserver(run).observe(R, { attributes: true, attributeFilter: ['data-season'] });
  run();
})();
