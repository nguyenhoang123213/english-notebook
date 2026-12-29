/* lux.js — tiện ích dùng chung cho web Anh và web Trung (v57).
   1. Đồng bộ giao diện sáng/tối giữa trang chủ, web Anh, web Trung và các tab đang mở.
   2. Hiệu ứng chuyển màn chỉ chạy khi thật sự đổi màn (không giật mỗi lần bấm).
   3. Bảng lệnh nhanh: Ctrl+K (hoặc phím /) để tìm và nhảy tới mục bất kỳ.
   4. Nút lên đầu trang, báo mất mạng / có mạng lại.
   Nạp SAU cùng (sau App.js hoặc zh.js). Không thay đổi dữ liệu học. */
(function () {
  'use strict';
  var R = document.documentElement, KEYS = ['eco.theme', 'nguyen.theme'];
  var IS_ZH = !!document.getElementById('tabs') && !document.getElementById('nav');

  /* ---------- 1. Giao diện sáng/tối ---------- */
  function store(t) { try { KEYS.forEach(function (k) { if (localStorage.getItem(k) !== t) localStorage.setItem(k, t); }); } catch (e) { } }
  function meta(t) { var m = document.querySelector('meta[name=theme-color]'); if (m) m.setAttribute('content', window.WINTER && WINTER.on() ? (t === 'light' ? '#e4f0fb' : '#0f2036') : t === 'light' ? (IS_ZH ? '#fbf9ea' : '#fbf9ea') : (IS_ZH ? '#13271c' : '#13271c')); }
  var cur = R.getAttribute('data-theme') || 'light'; R.setAttribute('data-theme', cur); meta(cur);
  new MutationObserver(function () { var t = R.getAttribute('data-theme'); if (t) { store(t); meta(t); } }).observe(R, { attributes: true, attributeFilter: ['data-theme'] });
  addEventListener('storage', function (e) { if (KEYS.indexOf(e.key) >= 0 && e.newValue && e.newValue !== R.getAttribute('data-theme')) R.setAttribute('data-theme', e.newValue); });

  /* ---------- 2. Chuyển màn mượt ---------- */
  var app = document.getElementById('app');
  function viewKey() { try { return (typeof ui !== 'undefined' && ui) ? String(ui.view) + '|' + (ui.lid || '') + '|' + (ui.tid || '') : ''; } catch (e) { return ''; } }
  if (app) {
    var last = viewKey(), raf = 0;
    new MutationObserver(function () {
      var k = viewKey(); if (k === last) return; last = k;
      cancelAnimationFrame(raf);
      app.classList.remove('lx-in');
      raf = requestAnimationFrame(function () { app.classList.add('lx-in'); });
    }).observe(app, { childList: true });
  }

  /* ---------- 3. Bảng lệnh nhanh ---------- */
  function norm(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/\s+/g, ' ').trim(); }
  function items() {
    var out = [], sel = IS_ZH ? '#tabs button[data-go]' : '#nav button[data-v]', group = '';
    var root = document.querySelector(IS_ZH ? '#tabs' : '#nav'); if (!root) return out;
    Array.prototype.forEach.call(root.children, function (el) {
      if (el.classList.contains('navgroup')) { group = el.textContent.trim(); return; }
      if (!el.matches(sel)) return;
      var c = el.cloneNode(true), b = c.querySelector('.badge'), ic = c.querySelector('.ni');
      var badge = b ? b.textContent : ''; if (b) b.remove();
      var icon = ic ? ic.textContent : ''; if (ic) ic.remove();
      var label = c.textContent.trim();
      out.push({ el: el, label: label, icon: icon, group: group, badge: badge, on: el.classList.contains('on'), key: norm(label + ' ' + group) });
    });
    out.push({ act: 'theme', label: 'Đổi giao diện sáng / tối', icon: '🌓', group: 'Hệ thống', key: norm('doi giao dien sang toi theme dark light') });
    out.push({ href: 'index.html', label: 'Về trang chủ hệ sinh thái', icon: '🏠', group: 'Hệ thống', key: norm('trang chu he sinh thai home') });
    out.push({ href: IS_ZH ? 'english.html' : 'chinese.html', label: IS_ZH ? 'Chuyển sang Tiếng Anh' : 'Chuyển sang Tiếng Trung', icon: IS_ZH ? '🇬🇧' : '🇨🇳', group: 'Hệ thống', key: norm(IS_ZH ? 'tieng anh english' : 'tieng trung chinese zhongwen') });
    return out;
  }
  /* v121: tìm cả từ vựng, chủ đề, bài ngữ pháp, buổi học. Gõ tiếng Anh, chữ Hán, pinyin không dấu hoặc nghĩa tiếng Việt đều được. */
  function hits(raw, loose) {
    var q = norm(raw), low = String(raw).toLowerCase().trim(), out = [], W = []; if (!q || typeof S === 'undefined') return out;
    var tight = q.replace(/ /g, ''), marks = !loose && low !== q; /* gõ có dấu: “xương” không lẫn với “xuống” */
    /* điểm càng nhỏ càng đứng trước; gõ có dấu thì từ khớp đúng dấu lên trước */
    function rank(word, mean, sound) {
      var w = norm(word), m = norm(mean), s = sound ? norm(sound).replace(/[^a-z]/g, '') : '';
      if (w === q || (s && s === tight)) return 0; if (w.indexOf(q) === 0 || (s && tight.length > 1 && s.indexOf(tight) === 0)) return 1;
      var i = (' ' + m.replace(/[^\p{L}\p{N}]+/gu, ' ') + ' ').indexOf(' ' + q + ' '), exact = String(mean || '').toLowerCase().indexOf(low) >= 0;
      if (marks && !exact) return 99; if (i >= 0) return (exact ? 2 : 5) + Math.min(i, 90) / 100; if (w.indexOf(q) > 0) return 4; return exact && low.length > 2 ? 6 : 99;
    }
    if (IS_ZH) S.lessons.forEach(function (l) {
      (l.vocab || []).forEach(function (w) { var k = rank(w.h, w.m, w.p); if (k < 99) W.push({ k: k, label: w.h, sub: w.p + ' · ' + w.m, icon: '📚', group: 'Từ vựng', word: { t: w.h, r: w.p, m: w.m, ex: w.ex && w.ex.h, exVi: w.ex && w.ex.vi, from: 'Buổi ' + l.no, btn: 'Mở buổi ' + l.no }, go: function () { go('lesson', l.id); } }); });
      if (norm(l.title + ' ' + l.viTitle + ' buoi ' + l.no).indexOf(q) >= 0) out.push({ label: 'Buổi ' + l.no + ': ' + (l.viTitle || l.title), icon: '📘', group: 'Buổi học', go: function () { go('lesson', l.id); } });
      (l.grammar || []).forEach(function (g) { if (norm(g.title).indexOf(q) >= 0) out.push({ label: g.title, sub: 'Buổi ' + l.no, icon: '🧩', group: 'Ngữ pháp', go: function () { go('grammar', l.id); } }); });
    });
    else {
      S.topics.forEach(function (t) {
        (t.words || []).forEach(function (w) { var k = rank(w.w, w.vi); if (k < 99) W.push({ k: k, label: w.w, sub: w.vi, icon: '📚', group: 'Từ vựng', word: { t: w.w, r: w.ipa ? '/' + w.ipa + '/' : '', m: w.vi, ex: w.ex, exVi: w.exVi, from: t.name, btn: 'Mở chủ đề' }, go: function () { ACT.openTp({ dataset: { tid: t.id } }); } }); });
        if ((t.words || []).length && norm(t.name).indexOf(q) >= 0) out.push({ label: t.name, sub: t.words.length + ' từ', icon: '🗂', group: 'Chủ đề', go: function () { ACT.openTp({ dataset: { tid: t.id } }); } });
      });
      S.grammar.forEach(function (g) { if (norm(g.title + ' ' + (g.vi || '')).indexOf(q) >= 0) out.push({ label: g.title, sub: g.vi, icon: '📐', group: 'Ngữ pháp', go: function () { ui.view = 'gm'; ACT.gmOpen({ dataset: { id: g.id } }); } }); });
    }
    W.sort(function (a, b) { return a.k - b.k || a.label.length - b.label.length; });
    if (marks && !W.length && !out.length) return hits(raw, true);
    return W.slice(0, 30).concat(out);
  }
  /* chạm vào một từ: xem nghĩa và câu ví dụ ngay tại đây */
  function card(x) {
    var w = x.word, cn = IS_ZH ? ' class="cn" lang="zh-Hans"' : '';
    list.innerHTML = '<div class="lx-w"><div class="lx-wt"><b' + cn + '>' + esc(w.t) + '</b><button type="button" class="btn sm" data-lw="say">🔊 Nghe</button></div>' + (w.r ? '<i>' + esc(w.r) + '</i>' : '') + '<p>' + esc(w.m) + '</p>' + (w.ex ? '<p' + cn + '>' + esc(w.ex) + '</p>' + (w.exVi ? '<small>' + esc(w.exVi) + '</small>' : '') : '') + '<small>' + esc(w.from) + '</small><div class="row" style="margin-top:12px"><button type="button" class="btn" data-lw="back">← Kết quả</button><button type="button" class="btn pri" data-lw="go">' + esc(w.btn) + '</button></div></div>';
    list.scrollTop = 0;
    list.querySelector('[data-lw=say]').onclick = function () { try { IS_ZH ? say(w.t) : speak(w.t); } catch (e) { } };
    list.querySelector('[data-lw=back]').onclick = function (e) { e.stopPropagation(); draw(); };
    list.querySelector('[data-lw=go]').onclick = function () { close(); x.go(); scrollTo(0, 0); };
  }
  var dlg, inp, list, data = [], idx = 0;

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function build() {
    if (dlg) return;
    dlg = document.createElement('div'); dlg.className = 'lx-pal'; dlg.setAttribute('role', 'dialog'); dlg.setAttribute('aria-modal', 'true'); dlg.setAttribute('aria-label', 'Tìm nhanh');
    dlg.innerHTML = '<div class="lx-box"><div class="lx-row"><span aria-hidden="true">⌕</span><input type="text" placeholder="Tìm từ, nghĩa, bài học…" autocomplete="off" spellcheck="false" aria-label="Tìm từ vựng, nghĩa, bài học"><kbd>Esc</kbd></div><div class="lx-list" role="listbox"></div><div class="lx-foot"><span><kbd>↑</kbd><kbd>↓</kbd> chọn</span><span><kbd>Enter</kbd> mở</span><span><kbd>Ctrl</kbd>+<kbd>K</kbd> bật/tắt</span></div></div>';
    document.body.appendChild(dlg);
    inp = dlg.querySelector('input'); list = dlg.querySelector('.lx-list');
    dlg.addEventListener('mousedown', function (e) { if (e.target === dlg) close(); });
    inp.addEventListener('input', function () { idx = 0; draw(); });
    inp.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown') { e.preventDefault(); idx = Math.min(data.length - 1, idx + 1); mark(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); idx = Math.max(0, idx - 1); mark(); }
      else if (e.key === 'Enter') { e.preventDefault(); run(data[idx]); }
      else if (e.key === 'Escape') { e.preventDefault(); close(); }
    });
    list.addEventListener('click', function (e) { var b = e.target.closest('[data-i]'); if (b) run(data[+b.dataset.i]); });
    list.addEventListener('mousemove', function (e) { var b = e.target.closest('[data-i]'); if (b && +b.dataset.i !== idx) { idx = +b.dataset.i; mark(); } });
  }
  function draw() {
    var q = norm(inp.value), all = items();
    data = q ? all.filter(function (x) { return q.split(' ').every(function (w) { return x.key.indexOf(w) >= 0; }); }).concat(hits(inp.value)) : all;
    if (!data.length) { list.innerHTML = '<div class="lx-none">Không tìm thấy. Thử gõ từ khác hoặc ngắn hơn.</div>'; return; }
    var g = null, h = '';
    data.forEach(function (x, i) {
      if (x.group !== g) { g = x.group; if (g) h += '<div class="lx-g">' + esc(g) + '</div>'; }
      h += '<button type="button" role="option" data-i="' + i + '" class="' + (x.on ? 'cur ' : '') + '"><span class="lx-ic">' + esc(x.icon || '•') + '</span><span class="lx-l">' + esc(x.label) + (x.sub ? '<small>' + esc(x.sub) + '</small>' : '') + '</span>' + (x.badge ? '<span class="lx-b">' + esc(x.badge) + '</span>' : '') + (x.on ? '<span class="lx-now">đang mở</span>' : '') + '</button>';
    });
    list.innerHTML = h; mark();
  }
  function mark() { var bs = list.querySelectorAll('[data-i]'); bs.forEach(function (b) { var on = +b.dataset.i === idx; b.classList.toggle('sel', on); b.setAttribute('aria-selected', on); if (on) b.scrollIntoView({ block: 'nearest' }); }); }
  function run(x) {
    if (!x) return; if (x.word) { card(x); return; } close(); if (x.go) { x.go(); scrollTo(0, 0); return; }
    if (x.href) { location.href = x.href; return; }
    if (x.act === 'theme') { var n = R.getAttribute('data-theme') === 'dark' ? 'light' : 'dark'; R.setAttribute('data-theme', n); return; }
    var el = x.el && x.el.isConnected ? x.el : null;
    if (!el) { var s = IS_ZH ? '#tabs button[data-go]' : '#nav button[data-v]'; el = Array.prototype.find.call(document.querySelectorAll(s), function (b) { return b.textContent.indexOf(x.label) >= 0; }); }
    if (el) { el.click(); scrollTo(0, 0); }
  }
  var prevFocus = null;
  function open() { build(); prevFocus = document.activeElement; inp.value = ''; idx = 0; draw(); dlg.classList.add('on'); document.body.classList.add('lx-lock'); setTimeout(function () { inp.focus(); }, 10); }
  function close() { if (!dlg) return; dlg.classList.remove('on'); document.body.classList.remove('lx-lock'); if (prevFocus && prevFocus.focus && prevFocus.isConnected) try { prevFocus.focus({ preventScroll: true }); } catch (e) { } }
  addEventListener('keydown', function (e) {
    var typing = /^(INPUT|TEXTAREA|SELECT)$/.test((e.target || {}).tagName) || (e.target && e.target.isContentEditable);
    if ((e.ctrlKey || e.metaKey) && !e.altKey && (e.key === 'k' || e.key === 'K')) { e.preventDefault(); if (dlg && dlg.classList.contains('on')) close(); else open(); return; }
    if (e.key === '/' && !typing && !e.ctrlKey && !e.metaKey && !e.altKey && !document.querySelector('.vxo')) { e.preventDefault(); open(); }
  });
  /* nút mở bảng lệnh */
  function addBtn() {
    var b = document.createElement('button'); b.type = 'button'; b.className = 'lx-k'; b.setAttribute('aria-label', 'Tìm nhanh (Ctrl+K)');
    b.innerHTML = '<span aria-hidden="true">⌕</span><span>Tìm nhanh</span><kbd>Ctrl K</kbd>'; b.onclick = open;
    if (IS_ZH) { var th = document.getElementById('th'); if (th && th.parentNode) th.parentNode.insertBefore(b, th); }
    else { var nv = document.getElementById('nav'); if (nv && nv.parentNode) nv.parentNode.insertBefore(b, nv); }
  }
  addBtn(); window.LUXFIND = open; LUXFIND.close = close;

  /* ---------- 4. Lên đầu trang & trạng thái mạng ---------- */
  var up = document.createElement('button'); up.type = 'button'; up.className = 'lx-up'; up.setAttribute('aria-label', 'Lên đầu trang'); up.textContent = '↑';
  up.onclick = function () { scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); };
  document.body.appendChild(up);
  var ticking = false;
  /* v121: đang kéo xuống để đọc thì cất hai nút nổi (giọng đọc, chat) cho khỏi che chữ; kéo lên là hiện lại */
  var y0 = scrollY;
  addEventListener('scroll', function () { if (ticking) return; ticking = true; requestAnimationFrame(function () { var y = scrollY; up.classList.toggle('on', y > 700); if (Math.abs(y - y0) > 12) { document.body.classList.toggle('lx-dn', y > y0 && y > 80); y0 = y; } ticking = false; }); }, { passive: true });


  var net = document.createElement('div'); net.className = 'lx-net'; net.setAttribute('role', 'status'); document.body.appendChild(net);
  var nt = 0;
  function netMsg(t, ok) { net.textContent = t; net.classList.toggle('ok', !!ok); net.classList.add('on'); clearTimeout(nt); nt = setTimeout(function () { net.classList.remove('on'); }, ok ? 2600 : 5000); }
  addEventListener('offline', function () { netMsg('Mất mạng · vẫn học được bằng bản đã lưu', false); });
  addEventListener('online', function () { netMsg('Đã có mạng lại', true); });

  /* ---------- CSS của các tiện ích ---------- */
  var css = document.createElement('style');
  css.textContent =
    '.lx-l small{display:block;opacity:.75;font-size:13.5px;font-weight:500;white-space:normal}.lx-w{padding:16px 18px;line-height:1.55}.lx-wt{display:flex;align-items:center;justify-content:space-between;gap:12px}.lx-wt b{font-size:26px;line-height:1.3}.lx-w p{margin:8px 0 0}.lx-w small{display:block;opacity:.8;margin-top:4px}' +
    '@media(max-width:860px){#cbub,#vbub{transition:transform .22s,opacity .22s}body.lx-dn #cbub,body.lx-dn #vbub{transform:translateX(90px);opacity:0;pointer-events:none}.lx-foot{display:none!important}}' +
    '.lx-pal{position:fixed;inset:0;z-index:200;display:none;align-items:flex-start;justify-content:center;padding:12vh 16px 16px;background:rgba(6,9,15,.55)}' +
    '.lx-pal.on{display:flex;animation:lxf .16s ease-out}' +
    '@keyframes lxf{from{opacity:0}to{opacity:1}}' +
    '.lx-box{width:min(620px,100%);max-height:70vh;display:flex;flex-direction:column;border-radius:20px;overflow:hidden;background:var(--surface,var(--card,#fff));color:var(--text,var(--ink,#111));border:1px solid color-mix(in srgb,var(--gold,#c9a35a) 35%,transparent);box-shadow:0 40px 100px -30px rgba(0,0,0,.7);animation:lxp .2s cubic-bezier(.2,.7,.2,1)}' +
    '@keyframes lxp{from{transform:translateY(-8px) scale(.98);opacity:0}to{transform:none;opacity:1}}' +
    '.lx-row{display:flex;align-items:center;gap:12px;padding:14px 18px;border-bottom:1px solid var(--line,#ddd)}' +
    '.lx-row>span{font-size:20px;color:var(--gold,#c9a35a)}' +
    '.lx-row input{flex:1;border:0!important;outline:0!important;box-shadow:none!important;background:transparent!important;padding:6px 0!important;min-height:0!important;font:inherit;font-size:17px;color:inherit}' +
    '.lx-list{overflow-y:auto;padding:6px 8px 8px;overscroll-behavior:contain}' +
    '.lx-g{font-size:11px;font-weight:600;letter-spacing:.16em;text-transform:uppercase;color:var(--gold,#a8823c);padding:12px 12px 6px}' +
    '.lx-list button{display:flex;align-items:center;gap:12px;width:100%;border:0;background:transparent;color:inherit;font:inherit;font-size:15px;text-align:left;padding:10px 12px;border-radius:12px;cursor:pointer}' +
    '.lx-list button.sel{background:color-mix(in srgb,var(--gold,#c9a35a) 15%,transparent)}' +
    '.lx-ic{width:30px;height:30px;display:grid;place-items:center;border-radius:9px;background:color-mix(in srgb,var(--line,#ddd) 70%,transparent);font-size:15px;flex:none}' +
    '.lx-l{flex:1;min-width:0}' +
    '.lx-b{font-size:12px;font-weight:700;border-radius:99px;padding:1px 8px;background:var(--gold,#c9a35a);color:#1b1405}' +
    '.lx-now{font-size:12px;color:var(--muted,#888)}' +
    '.lx-none{padding:28px;text-align:center;color:var(--muted,#888)}' +
    '.lx-foot{display:flex;gap:18px;padding:10px 18px;border-top:1px solid var(--line,#ddd);font-size:12.5px;color:var(--muted,#888)}' +
    '.lx-pal kbd,.lx-k kbd{font:600 11px/1 "Be Vietnam Pro",system-ui,sans-serif;padding:3px 6px;border-radius:6px;border:1px solid var(--line,#ccc);color:var(--muted,#888);background:transparent;margin:0 2px}' +
    '.lx-k kbd{border-color:rgba(217,180,106,.3)}' +
    'body.lx-lock{overflow:hidden}' +
    '.lx-up{position:fixed;left:18px;bottom:22px;z-index:55;width:44px;height:44px;border-radius:50%;border:1px solid color-mix(in srgb,var(--gold,#c9a35a) 45%,transparent);background:var(--surface,var(--card,#fff));color:var(--gold,#a8823c);font-size:18px;font-weight:700;cursor:pointer;box-shadow:0 12px 30px -12px rgba(0,0,0,.5);opacity:0;transform:translateY(12px);pointer-events:none;transition:opacity .25s,transform .25s}' +
    '.lx-up.on{opacity:1;transform:none;pointer-events:auto}' +
    (IS_ZH ? '' : '@media(max-width:860px){.lx-up{left:14px;bottom:calc(84px + env(safe-area-inset-bottom));width:40px;height:40px}}') +
    '.lx-net{position:fixed;left:50%;top:14px;z-index:210;transform:translate(-50%,-80px);padding:9px 16px;border-radius:999px;background:#2a1405;color:#f3dca4;border:1px solid rgba(217,180,106,.4);font-size:13.5px;font-weight:600;box-shadow:0 14px 30px -12px rgba(0,0,0,.5);transition:transform .35s cubic-bezier(.2,.7,.2,1);pointer-events:none}' +
    '.lx-net.ok{background:#0d2b25;color:#a7f3e0;border-color:rgba(63,214,184,.4)}' +
    '.lx-net.on{transform:translate(-50%,0)}' +
    '@media(prefers-reduced-motion:reduce){.lx-pal.on,.lx-box{animation:none}.lx-up,.lx-net{transition:none}}';
  document.head.appendChild(css);
})();
