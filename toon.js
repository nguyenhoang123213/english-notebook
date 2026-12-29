/* toon.js (v111): phong cách "Khu vườn": hình minh hoạ, cáo, thanh đầu trang.
   Chỉ đổi phần nhìn. Không đọc hay ghi dữ liệu học ngoài việc nhớ trang vào học gần nhất (eco.last). */
(function () {
  'use strict';
  var D = document;
  function q(b, x) { return '<svg viewBox="0 0 92 84" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="92" height="84" fill="' + b + '"/>' + x + '</svg>'; }
  function star(x, y, s, c) { return '<path transform="translate(' + x + ' ' + y + ') scale(' + s + ')" d="M0-10l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z" fill="' + (c || '#f7c64a') + '"/>'; }
  var hill = function (c) { return '<ellipse cx="20" cy="88" rx="46" ry="20" fill="' + c + '"/><ellipse cx="78" cy="90" rx="40" ry="18" fill="' + c + '"/>'; };
  var P = {
    en: q('#ffd9a0', hill('#f7bd70') + '<path d="M14 24q16-7 32 3 16-10 32-3v36q-16-6-32 3-16-9-32-3z" fill="#fff"/><path d="M46 27v36" stroke="#e58a4a" stroke-width="3"/><g font-family="Baloo 2,Nunito,sans-serif" font-weight="800" font-size="20" text-anchor="middle"><text x="30" y="51" fill="#e0603a">A</text><text x="62" y="51" fill="#3a86c8">b</text></g>'),
    zh: q('#ffb9ae', hill('#f59a8d') + '<path d="M46 4v10" stroke="#a8332c" stroke-width="3"/><ellipse cx="46" cy="41" rx="29" ry="25" fill="#e8483f"/><path d="M33 19q-10 22 0 44M59 19q10 22 0 44" stroke="#c93730" stroke-width="2.500" fill="none"/><rect x="33" y="12" width="26" height="8" rx="3" fill="#f7c64a"/><rect x="33" y="62" width="26" height="8" rx="3" fill="#f7c64a"/><path d="M46 70v11" stroke="#f7c64a" stroke-width="3"/><text x="46" y="51" text-anchor="middle" font-family="KaiTi,STKaiti,serif" font-size="28" fill="#ffe9ad">中</text>'),
    cards: q('#c9e6fb', hill('#9dd3a0') + '<rect x="18" y="18" width="32" height="44" rx="7" fill="#f28a86" transform="rotate(-16 34 40)"/><rect x="28" y="15" width="32" height="44" rx="7" fill="#5b9be8" transform="rotate(-3 44 38)"/><g transform="rotate(10 56 39)"><rect x="40" y="17" width="32" height="44" rx="7" fill="#fff"/>' + star(56, 41, 1) + '</g>'),
    gm: q('#ffe39a', hill('#f3cb5f') + '<rect x="20" y="16" width="42" height="50" rx="7" fill="#fff"/><path d="M28 30h26M28 40h26M28 50h15" stroke="#b9c8d6" stroke-width="4" stroke-linecap="round"/><g transform="rotate(38 62 44)"><rect x="56" y="16" width="12" height="40" fill="#ef7d3c"/><rect x="56" y="12" width="12" height="7" rx="3" fill="#f28a86"/><path d="M56 56h12l-6 13z" fill="#fff3df"/><path d="M60 64h4l-2 5z" fill="#4b2a1a"/></g>'),
    lt: q('#d9ccf5', hill('#b9a4e8') + '<path d="M24 50V42a22 22 0 0 1 44 0v8" fill="none" stroke="#5a478f" stroke-width="6"/><rect x="16" y="44" width="15" height="24" rx="7" fill="#ef7d3c"/><rect x="61" y="44" width="15" height="24" rx="7" fill="#ef7d3c"/><path d="M42 58V44l11-3v13" stroke="#fff" stroke-width="3" fill="none"/><circle cx="39" cy="58" r="4" fill="#fff"/><circle cx="50" cy="54" r="4" fill="#fff"/>'),
    talk: q('#bfe8d6', hill('#8fd0b4') + '<path d="M16 18h40a8 8 0 0 1 8 8v16a8 8 0 0 1-8 8H34L22 60V50h-6a8 8 0 0 1-8-8V26a8 8 0 0 1 8-8z" fill="#fff"/><circle cx="24" cy="34" r="3.500" fill="#ef7d3c"/><circle cx="36" cy="34" r="3.500" fill="#f7c64a"/><circle cx="48" cy="34" r="3.500" fill="#58b447"/><path d="M52 40h24a7 7 0 0 1 7 7v11a7 7 0 0 1-7 7h-3v8l-10-8H52a7 7 0 0 1-7-7V47a7 7 0 0 1 7-7z" fill="#5b9be8"/><path d="M54 50h20M54 57h12" stroke="#fff" stroke-width="3" stroke-linecap="round"/>'),
    text: q('#ffd3c2', hill('#f3ab90') + '<rect x="20" y="20" width="52" height="42" fill="#fff8e8"/><rect x="14" y="14" width="64" height="9" rx="4.500" fill="#b5552f"/><rect x="14" y="59" width="64" height="9" rx="4.500" fill="#b5552f"/><text x="46" y="50" text-anchor="middle" font-family="KaiTi,STKaiti,serif" font-size="26" fill="#4b2a1a">学</text>')
  };
  P.grammar = P.gm;
  /* biểu tượng thanh dưới */
  function ic(d) { return '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="' + d + '"/></svg>'; }
  var I = {
    dash: ic('M3 11l9-8 9 8v9a2 2 0 0 1-2 2h-4v-7H9v7H5a2 2 0 0 1-2-2z'),
    cards: ic('M12 2l3 6.300 7 1-5 4.800 1.200 6.900L12 17.700 5.800 21 7 14.100 2 9.300l7-1z'),
    home: ic('M6 3h11a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM8 8v2h7V8zM8 12v2h5v-2z'),
    ai: ic('M4 4h16a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-8l-6 5v-5H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z'),
    menu: ic('M4 5h16a1.500 1.500 0 0 1 0 3H4a1.500 1.500 0 0 1 0-3zM4 10.500h16a1.500 1.500 0 0 1 0 3H4a1.500 1.500 0 0 1 0-3zM4 16h16a1.500 1.500 0 0 1 0 3H4a1.500 1.500 0 0 1 0-3z')
  };
  var FIRE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1c1 5 7 7 7 13a7 7 0 0 1-14 0c0-3 2-5 3-7 1 2 2 3 3 3 1-3 0-6 1-9z" fill="#f8672f"/><path d="M12 12c1 2 3 3 3 5a3 3 0 0 1-6 0c0-2 2-3 3-5z" fill="#ffd257"/></svg>';
  window.TOON = { pic: P, icon: I, fire: FIRE };

  var app = D.getElementById('app'); if (!app) return;
  var ZH = !D.getElementById('nav'), MAS = ZH ? 'panda.svg' : 'fox.svg'; /* tiếng Anh: cáo, tiếng Trung: gấu trúc, trang chủ: lửng mật */
  try { localStorage.setItem('eco.last', ZH ? 'zh' : 'en'); } catch (e) { }

  /* ---- thanh đầu trang: cáo + chuỗi ngày ---- */
  var logo = D.querySelector('.brand .logo'); if (logo) logo.textContent = '';
  var top = D.createElement('div'); top.className = 'tn-top';
  top.innerHTML = '<a class="tn-b" href="index.html" title="Về trang chủ"><img src="' + MAS + '" alt="" width="42" height="42"><b>' + (ZH ? 'Tiếng Trung' : 'Nguyên ơi học đi') + '</b></a><button type="button" class="tn-s" aria-label="Tìm nhanh" title="Tìm từ, nghĩa, bài học"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/></svg></button><span class="tn-f" title="Số ngày học liên tiếp">' + FIRE + '<b>0</b></span>';
  if (ZH) { var hd = D.querySelector('header'), t = hd && hd.querySelector('b.cn'); if (t) { hd.insertBefore(top, hd.firstChild); t.remove(); } }
  else app.parentNode.insertBefore(top, app);
  top.querySelector('.tn-s').onclick = function () { if (window.LUXFIND) LUXFIND(); };
  function fire() {
    var n = 0; try { n = typeof streak === 'function' ? streak() : 0; } catch (e) { }
    if (ZH || !n) { var m = app.querySelector('.lxb-meta b'); if (m && /\d/.test(m.textContent)) n = parseInt(m.textContent.replace(/\D/g, ''), 10) || 0; else if (!n) return; }
    top.querySelector('.tn-f b').textContent = n;
  }

  /* ---- màn Tổng quan ---- */
  function home() {
    var x = app.querySelector(':scope>.lxb'); if (!x || x.dataset.tn) return; x.dataset.tn = '1';
    var row = x.querySelector('.lxb-row');
    if (row) row.insertAdjacentHTML('beforeend', '<img class="tn-fox" src="' + MAS + '" alt=""><button type="button" class="tn-go" data-lxgo="cards">Vào học thẻ</button>');
    x.querySelectorAll('.lxb-q [data-lxgo]').forEach(function (b) {
      var s = b.querySelector('span'), p = P[b.dataset.lxgo]; if (s && p) { s.className = 'tn-pic'; s.innerHTML = p; }
    });
    fire();
  }
  /* ---- biểu tượng thanh dưới ---- */
  function bar() {
    var m = D.getElementById('mbar'); if (!m) return;
    m.querySelectorAll('button').forEach(function (b) { var s = b.querySelector('span'), i = I[b.dataset.go || 'menu']; if (s && i && !s.firstElementChild) s.innerHTML = i; });
  }
  new MutationObserver(home).observe(app, { childList: true });
  var mb = D.getElementById('mbar'); if (mb) new MutationObserver(bar).observe(mb, { childList: true });
  home(); bar(); setTimeout(fire, 1500);
})();
