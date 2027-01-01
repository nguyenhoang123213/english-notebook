/* winter.js (v122): giao diện mùa đông: tuyết rơi phía sau trang và hàng nút chọn giao diện ở màn Tổng quan.
   Tự bật từ tháng 12 đến hết tháng 2, ngoài mùa thì về "Khu vườn". Người dùng chọn tay thì theo lựa chọn đó (eco.season).
   Chỉ đổi phần nhìn, không đụng tới dữ liệu học. Nạp SAU toon.js. */
(function () {
  'use strict';
  var D = document, R = D.documentElement, reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var get = function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } };
  var put = function (k, v) { try { if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) { } };
  var auto = function () { var m = new Date().getMonth(); return m > 10 || m < 2 ? 'winter' : 'garden'; };
  var winter = function () { return R.getAttribute('data-season') === 'winter'; };
  if (!R.getAttribute('data-season')) R.setAttribute('data-season', get('eco.season') || auto());

  /* ---------- tuyết rơi ---------- */
  var cv = null, raf = 0, F = [], W = 0, H = 0, last = 0;
  function size() { if (!cv) return; var d = Math.min(2, devicePixelRatio || 1); W = innerWidth; H = innerHeight; cv.width = W * d; cv.height = H * d; cv.getContext('2d').setTransform(d, 0, 0, d, 0, 0); }
  function flake(y) { var r = Math.random(); return { x: Math.random() * W, y: y === undefined ? Math.random() * H : y, r: 1.4 + r * 3, v: 16 + r * 34, a: Math.random() * 6.3, s: .4 + Math.random() * .8, o: .55 + r * .4 }; }
  function frame(t) {
    raf = requestAnimationFrame(frame); if (t - last < 33) return; /* 30 hình mỗi giây là đủ mượt, đỡ hao pin */
    var dt = Math.min(.1, (t - last) / 1000), x = cv.getContext('2d'); last = t; x.clearRect(0, 0, W, H); x.fillStyle = '#fff';
    F.forEach(function (f, i) { f.y += f.v * dt; f.a += f.s * dt; f.x += Math.sin(f.a) * 12 * dt; if (f.y > H + 6) f = F[i] = flake(-6); x.globalAlpha = f.o; x.beginPath(); x.arc(f.x, f.y, f.r, 0, 6.283); x.fill(); });
  }
  function snow() {
    var on = winter() && get('eco.snow') !== '0' && !reduce;
    cancelAnimationFrame(raf); raf = 0;
    if (!on) { if (cv) { cv.remove(); cv = null; } }
    else {
      if (!cv) { cv = D.createElement('canvas'); cv.id = 'wnfall'; cv.setAttribute('aria-hidden', 'true'); D.body.appendChild(cv); size(); F = []; for (var i = 0; i < (W < 700 ? 34 : 70); i++) F.push(flake()); }
      if (!D.hidden && !D.getElementById('gko')) raf = requestAnimationFrame(frame);
    }
    D.querySelectorAll('.wn-in').forEach(function (e) { e.remove(); });
    if (on) D.querySelectorAll('.lxb-row,.big').forEach(function (e) { if (e.matches('.lxb-row') || e.querySelector('.go1')) { var i = D.createElement('i'); i.className = 'wn-in'; e.insertBefore(i, e.firstChild); } });
  }
  addEventListener('resize', size); D.addEventListener('visibilitychange', snow);

  /* ---------- màu thanh trạng thái của điện thoại ---------- */
  function meta() { var m = D.querySelector('meta[name=theme-color]'), dk = R.getAttribute('data-theme') === 'dark'; if (m) m.setAttribute('content', /^(spring|summer|autumn|night|sea)$/.test(R.getAttribute('data-season')) ? getComputedStyle(R).getPropertyValue('--bg').trim() : winter() ? (dk ? '#0f2036' : '#e4f0fb') : (dk ? '#13271c' : '#fbf9ea')); }

  /* ---------- hàng nút chọn giao diện ---------- */
  /* v137: thêm các cảnh xuân, hè, thu, bầu trời sao, đại dương. Phần nhìn ở scene.css, phần bay lượn ở scene.js */
  var SC = [['winter', '❄️', 'Mùa đông', 'winter/hero.svg'], ['garden', '🌿', 'Khu vườn', ''], ['spring', '🌸', 'Mùa xuân', 'scene/spring-h.svg'], ['summer', '🏖️', 'Mùa hè', 'scene/summer-h.svg'], ['autumn', '🍁', 'Mùa thu', 'scene/autumn-h.svg'], ['night', '🌌', 'Bầu trời sao', 'scene/night-h.svg'], ['sea', '🐠', 'Đại dương', 'scene/sea-h.svg']], open = false;
  var FX = { winter: 'tuyết rơi', spring: 'hoa rơi', summer: 'bướm bay', autumn: 'lá rơi', night: 'sao lấp lánh', sea: 'bong bóng' };
  function html() {
    var v = R.getAttribute('data-season'), c = SC.filter(function (x) { return x[0] === v; })[0] || SC[1], s = get('eco.snow') !== '0';
    return '<span>Giao diện</span><button type="button" data-wn="menu" aria-expanded="' + open + '">' + c[1] + ' ' + c[2] + ' ' + (open ? '▴' : '▾') + '</button>' + (FX[v] && !reduce ? '<button type="button" data-wn="snow">' + (s ? 'Tắt ' : 'Bật ') + FX[v] + '</button>' : '') +
      (open ? '<div class="sc-l" role="group" aria-label="Chọn cảnh">' + SC.map(function (x) { return '<button type="button" data-wn="' + x[0] + '" aria-pressed="' + (x[0] === c[0]) + '"><i style="' + (x[3] ? 'background-image:url(' + x[3] + ')' : 'background:linear-gradient(#a9dd8c 60%,#7fc764 60%)') + '"></i>' + x[1] + ' ' + x[2] + '</button>'; }).join('') + '</div>' : '');
  }
  function place() {
    var host = D.querySelector('#app>.lxb .lxb-l') || (D.getElementById('app') ? null : D.querySelector('main')); if (!host) return;
    var e = D.querySelector('.wn-sw'); if (!e) { e = D.createElement('div'); e.className = 'wn-sw'; host.appendChild(e); snow(); }
    e.innerHTML = html();
  }
  function set(s) { put('eco.season', s === auto() ? null : s); R.setAttribute('data-season', s); }
  D.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-wn]'); if (!b) return; var k = b.dataset.wn;
    if (k === 'menu') { open = !open; place(); var m = D.querySelector('[data-wn=menu]'); if (m) m.focus({ preventScroll: true }); return; }
    if (k === 'snow') { put('eco.snow', get('eco.snow') === '0' ? null : '0'); snow(); place(); } else set(k);
  });
  new MutationObserver(function () { meta(); snow(); place(); }).observe(R, { attributes: true, attributeFilter: ['data-season', 'data-theme'] });
  var app = D.getElementById('app'); if (app) new MutationObserver(function () { if (app.querySelector(':scope>.lxb') && !app.querySelector('.wn-sw')) place(); }).observe(app, { childList: true });
  addEventListener('storage', function (e) { if (e.key === 'eco.season') R.setAttribute('data-season', e.newValue || auto()); if (e.key === 'eco.snow') { snow(); place(); } });
  /* v137: mục "Đổi cảnh" trên menu: mở Tổng quan, mở sẵn bảng chọn cảnh */
  function pick() {
    if (typeof ui !== 'undefined' && typeof render === 'function') { ui.view = D.getElementById('nav') ? 'dash' : 'home'; render(); }
    open = true; var n = 0;
    /* khung chào được chèn vào sau một nhịp nên thử lại tới khi thấy bảng nằm đúng chỗ */
    (function find() { place(); var w = D.querySelector('.wn-sw'), d = w && w.closest('details'); if ((!w || !d) && n++ < 20) { setTimeout(find, 80); return; } if (d) d.open = true; if (w) w.scrollIntoView({ block: 'center' }); })();
  }
  window.WINTER = { pick: pick, set: set, snow: snow, on: winter };
  meta(); snow(); place();
})();
