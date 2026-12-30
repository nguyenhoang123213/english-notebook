/* gm-read.js (v112): trình bày lý thuyết ngữ pháp thành danh sách ý gập mở (web Anh và web Trung).
   Nguyên tắc: chỉ CHUYỂN CHỖ các khối có sẵn, không xoá, không viết lại nội dung. Dấu "đã hiểu" nằm ở khoá gm.read trên máy này. */
(function () {
  'use strict';
  var D = document, KEY = 'gm.read', open = {}; /* open: ý đang mở, nhớ trong phiên để vẽ lại trang không bị gập */
  function load() { try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { return {}; } }
  function mark(id, k, v) { var r = load(), m = r[id] = r[id] || {}; if (v) m[k] = 1; else delete m[k]; try { localStorage.setItem(KEY, JSON.stringify(r)); if (window.SYNC) SYNC.poke(); } catch (e) { } }
  function el(t, c, x) { var e = D.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  function is(n, c) { return n.nodeType === 1 && n.classList.contains(c); }
  function clip(s, n) { s = s.replace(/\s+/g, ' ').trim(); if (s.length <= n) return s; s = s.slice(0, n); return s.slice(0, s.lastIndexOf(' ')) + '…'; }

  /* ---- làm từng khối dễ đọc hơn ---- */
  /* đoạn dài: mỗi câu một dòng; ✘ và ✔ luôn xuống dòng riêng. (Không dùng lookbehind vì iPhone cũ không hiểu.) */
  function up(c) { return c === '“' || (c.toUpperCase() === c && c.toLowerCase() !== c); }
  function cut(s, long) {
    s = s.replace(/(\s)(✘\s|→ ✔)/g, '$1\u0001$2').replace(/([^→\s]\s|^\s)(✔\s)/g, '$1\u0001$2');
    if (long) s = s.replace(/([^\s.][.!?…:;]\s)(\(\d\)\s)/g, '$1\u0001$2').replace(/([^\s.]{2}[.!?]\s)(\S)/g, function (m, x, c) { return up(c) ? x + '\u0001' + c : m; });
    return s.split('\u0001');
  }
  function lines(p) {
    var long = p.textContent.length >= 130, out = [[]], last = '';
    [].slice.call(p.childNodes).forEach(function (c) {
      var cur = out[out.length - 1], t = c.textContent;
      if (c.nodeType !== 3) { if (long && cur.length && /[^\s.]{2}[.!?]\s$/.test(last) && up(t.charAt(0))) out.push(cur = []); cur.push(c); last = t; return; }
      cut(t, long).forEach(function (s, i) { if (i) out.push([]); if (s) out[out.length - 1].push(D.createTextNode(s)); }); last = t;
    });
    if (out.length < 2) return;
    p.textContent = ''; p.classList.add('gr-ln');
    out.forEach(function (a) { var s = el('span', 'ln'); a.forEach(function (x) { s.appendChild(x); }); var m = s.textContent.charAt(0); if (m === '✘') s.classList.add('no'); else if (/^(→ )?✔/.test(s.textContent)) s.classList.add('yes'); p.appendChild(s); });
  }
  /* "câu gốc → câu đổi": tách thành hai dòng hai màu */
  function arrow(g) {
    if (g.children.length || !/^[^→]+ → [^→]+$/.test(g.textContent)) return;
    var a = g.textContent.split(' → '); g.textContent = ''; g.classList.add('gr-ab');
    g.appendChild(el('span', 'a', a[0] + ' ')); g.appendChild(el('span', 'b', '→ ' + a[1]));
  }
  function table(t) {
    var rows = t.querySelectorAll('tr'), hd = [].map.call(rows[0].children, function (c) { return c.textContent; });
    var ab = hd.length <= 3 && /said|trực tiếp|→/i.test(hd.join());
    /* bảng ngắn thì giữ dạng bảng (vừa màn hình điện thoại), bảng nhiều chữ thì trên điện thoại xếp thành từng khối */
    var nc = hd.length, wd = hd.map(function () { return 0; }), sum = 0, cells = 0;
    [].forEach.call(rows, function (r, ri) { [].forEach.call(r.children, function (c, i) { if (ri) { sum += c.textContent.length; cells++; } c.textContent.split(/\s+/).forEach(function (w) { wd[i] = Math.max(wd[i] || 0, w.length); }); }); });
    var short = sum / (cells || 1) <= (nc < 4 ? 22 : 13) && wd.reduce(function (a, b) { return a + b * 8.5 + 18; }, 0) <= 312;
    t.classList.add(hd.length > 2 && !short ? 'gr-stk' : 'gr-two'); if (hd.length > 2) t.classList.add('gr-3'); if (ab) t.classList.add('gr-col');
    if (ab) t.querySelectorAll('td').forEach(function (c) { var f = c.firstElementChild, n = f && f.nextSibling; if (f && f === c.firstChild && f.tagName === 'B' && n && n.nodeType === 3 && /^:\s/.test(n.nodeValue)) { f.textContent += ':'; n.nodeValue = n.nodeValue.slice(1); } });
    [].slice.call(rows, 1).forEach(function (r) { [].forEach.call(r.children, function (c, i) { if (hd[i]) c.setAttribute('data-l', hd[i]); }); });
  }
  /* các ví dụ đứng liền nhau gom vào một hộp */
  function group(box, cls) {
    var cur = null;
    [].slice.call(box.children).forEach(function (n) {
      if (!is(n, cls)) { cur = null; return; }
      if (!cur) { cur = el('div', 'gr-ex'); cur.setAttribute('data-l', 'Ví dụ'); box.insertBefore(cur, n); }
      cur.appendChild(n);
    });
  }
  function tidy(box) {
    box.querySelectorAll('.gp,.gnote').forEach(lines);
    box.querySelectorAll('.gen,.gvi').forEach(arrow);
    box.querySelectorAll('table').forEach(table);
    group(box, 'gex'); box.querySelectorAll('.gbody,.gform,.gcard-b').forEach(function (b) { group(b, 'gex'); });
    box.querySelectorAll('.gnote').forEach(function (n) { n.setAttribute('data-l', n.classList.contains('tip') ? 'Mẹo nhớ' : n.classList.contains('not') ? 'Lỗi sai cần tránh' : 'Chú ý'); });
  }
  /* một dòng tóm tắt cho ý đang gập, lấy từ chính nội dung bên trong */
  function gist(box) {
    var f = box.querySelector('.gf,.formula'), t = box.querySelectorAll('.gtag'), c = box.querySelectorAll('.gcard-h b'), p = box.querySelector('.gp,li,.gnote'), h = box.querySelectorAll('th');
    function join(l) { return [].map.call(l, function (x) { return x.textContent.trim(); }).filter(Boolean).join(' · '); }
    return clip(f ? f.textContent : t.length ? join(t) : c.length ? join(c) : p ? p.textContent : join(h), 72);
  }
  function item(id, k, title, nodes, headId) {
    var d = el('details', 'gr-i'), s = el('summary'), b = el('div', 'gr-b'), w = el('div', 'gr-t');
    d.dataset.g = id; d.dataset.k = k; if (headId) d.id = headId;
    nodes.forEach(function (n) { b.appendChild(n); }); var g = gist(b); tidy(b);
    if (typeof title === 'string') title = el('b', '', title);
    var no = '', f0 = title.firstChild; if (f0 && f0.nodeType === 3) f0.nodeValue = f0.nodeValue.replace(/^(\d+(?:\.\d+)*)\.\s+/, function (m, x) { no = x; return ''; }); /* số mục chuyển vào vòng tròn */
    s.appendChild(el('span', 'gr-n', no)); w.appendChild(title); if (g) { var sm = el('small', 'gr-g', g); sm.setAttribute('aria-hidden', 'true'); w.appendChild(sm); }
    s.appendChild(w); s.appendChild(el('i', 'gr-c')); d.appendChild(s);
    var nx = el('button', 'btn pri gr-ok', 'Đã hiểu, sang ý tiếp'); nx.type = 'button'; b.appendChild(nx); d.appendChild(b); return d;
  }
  /* đánh số, dấu đã hiểu, mở sẵn ý đầu tiên chưa đọc */
  function finish(root, id) {
    var it = [].slice.call(root.querySelectorAll('.gr-i')), r = load()[id] || {}, o = open[id], n = 0, has = it.some(function (d) { return d.querySelector('.gr-n').textContent; }) || root.querySelector('.gr-h');
    it.forEach(function (d, i) { var ok = !!r[d.dataset.k], b = d.querySelector('.gr-n'); if (ok) n++; d.classList.toggle('ok', ok); if (!b.textContent) b.textContent = has ? '•' : i + 1; });
    if (!o) { o = open[id] = {}; var f = it.filter(function (d) { return !d.classList.contains('ok'); })[0]; if (f && n < it.length) o[f.dataset.k] = 1; }
    it.forEach(function (d) { if (o[d.dataset.k]) d.setAttribute('open', ''); });
    if (it.length) it[it.length - 1].querySelector('.gr-ok').textContent = 'Đã hiểu, xong bài này';
    var h = el('div', 'gr-top'); h.dataset.g = id;
    h.innerHTML = '<div class="gr-p"><b></b><span class="bar"><i></i></span></div><button type="button" class="btn sm gr-all"></button>';
    root.insertBefore(h, root.firstChild); count(root);
  }
  function count(root) {
    var a = root.querySelectorAll('.gr-i').length, n = root.querySelectorAll('.gr-i.ok').length, o = root.querySelectorAll('.gr-i[open]').length, h = root.querySelector('.gr-top'); if (!h) return;
    h.querySelector('b').textContent = 'Đã hiểu ' + n + '/' + a + ' ý'; h.querySelector('.bar i').style.width = (a ? 100 * n / a : 0) + '%';
    var b = h.querySelector('.gr-all'); b.textContent = o === a ? 'Gập tất cả' : 'Mở tất cả'; b.dataset.o = o === a ? '' : '1';
  }

  /* ---- web Anh: đọc các khối theo thứ tự h > h3 / group ---- */
  function build(gth, id) {
    var secs = [], cur = null;
    [].slice.call(gth.childNodes).forEach(function (n) { if (is(n, 'gh') || !cur) { cur = { h: is(n, 'gh') ? n : null, n: [] }; secs.push(cur); if (cur.h) return; } cur.n.push(n); });
    var root = el('div', 'gr'), k = 0;
    secs.forEach(function (s) {
      var by = s.n.some(function (n) { return is(n, 'gh3'); }) ? 'gh3' : s.n.filter(function (n) { return is(n, 'ggroup'); }).length > 1 ? 'ggroup' : '';
      if (!s.h) { if (s.n.some(function (n) { return n.textContent.trim(); })) root.appendChild(item(id, 'k' + k++, 'Mở đầu', s.n)); return; }
      if (!by) { var hid = s.h.id; s.h.removeAttribute('id'); var tt = el('b'); while (s.h.firstChild) tt.appendChild(s.h.firstChild); root.appendChild(item(id, 'k' + k++, tt, s.n, hid)); return; }
      root.appendChild(s.h); s.h.classList.add('gr-h');
      var pre = [], sub = null, subs = [];
      s.n.forEach(function (n) { if (is(n, by)) { sub = { h: n, n: [] }; subs.push(sub); } else (sub ? sub.n : pre).push(n); });
      if (pre.length) root.appendChild(item(id, 'k' + k++, 'Tổng quan phần này', pre));
      subs.forEach(function (u) { var t = el('b'); while (u.h.firstChild) t.appendChild(u.h.firstChild); root.appendChild(item(id, 'k' + k++, t, u.n)); });
    });
    finish(root, id); return root;
  }
  function english(html, id) {
    var t = D.createElement('template'); t.innerHTML = html; var g = t.content.querySelector('.panel.gth'); if (!g) return html;
    var toc = t.content.querySelector('[data-act="gmJump"]'), r = build(g, id); g.replaceWith(r);
    if (toc) toc.closest('.panel').remove(); /* danh sách ý thay cho thanh "Nhảy tới mục" */
    return t.innerHTML;
  }
  /* ---- web Trung: mỗi điểm ngữ pháp là một thẻ .gr-src ---- */
  function chinese(html, id) {
    var t = D.createElement('template'); t.innerHTML = html; var root = el('div', 'gr');
    [].slice.call(t.content.children).forEach(function (c, i) { var h = c.querySelector('h2'), tt = el('b'); while (h.firstChild) tt.appendChild(h.firstChild); h.remove(); root.appendChild(item(id, 'k' + i, tt, [].slice.call(c.childNodes))); });
    if (!root.children.length) return html; finish(root, id); return root.outerHTML;
  }
  window.GMR = { english: english, chinese: chinese };

  /* ---- bấm ---- */
  D.addEventListener('toggle', function (e) { var d = e.target; if (!d.classList || !d.classList.contains('gr-i')) return; var o = open[d.dataset.g] = open[d.dataset.g] || {}; if (d.open) o[d.dataset.k] = 1; else delete o[d.dataset.k]; var r = d.closest('.gr'); if (r) count(r); }, true);
  D.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.gr-ok,.gr-all,.gr-i .gr-n'); if (!b) return; var r = b.closest('.gr'), it = [].slice.call(r.querySelectorAll('.gr-i'));
    if (b.classList.contains('gr-all')) { var on = !!b.dataset.o; it.forEach(function (d) { d.open = on; }); return; }
    var d = b.closest('.gr-i'), i = it.indexOf(d), ok = b.classList.contains('gr-ok') || !d.classList.contains('ok');
    if (b.classList.contains('gr-n')) { e.preventDefault(); if (!d.classList.contains('ok')) return void (d.open = !d.open); } /* bấm dấu ✓ để bỏ đánh dấu */
    mark(d.dataset.g, d.dataset.k, ok); d.classList.toggle('ok', ok); count(r);
    if (!b.classList.contains('gr-ok')) return;
    d.open = false; var nx = it[i + 1]; if (nx) nx.open = true;
    var go = nx || r; requestAnimationFrame(function () { window.scrollTo({ top: go.getBoundingClientRect().top + window.scrollY - 78 }); });
  });

  if (typeof VIEWS !== 'undefined' && VIEWS.gm && D.getElementById('nav')) {
    var prev = VIEWS.gm;
    VIEWS.gm = function () { var h = prev(), G = ui.gm || {}; return G.id && G.tab === 'theory' && !GMR.off ? english(h, G.id) : h; };
  }
})();
