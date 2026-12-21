/* grammar-plus.js — giao diện mới cho mục Ngữ pháp (v59).
   - Danh sách chủ điểm: chia nhóm, thanh tiến độ, tìm kiếm, lọc theo cấp độ, "Tiếp tục học".
   - Trang chủ điểm: tab mới "🧠 Hiểu sâu" (dữ liệu ở grammar-deep.js), mục lục dính trên cùng,
     tự tô sáng mục đang đọc, lý thuyết trình bày thoáng, dễ đọc.
   Bọc ngoài VIEWS.gm có sẵn (App.js + aiex.js), không đổi dữ liệu và bài tập. Nạp sau aiex.js. */
(function () {
  'use strict';
  if (typeof VIEWS === 'undefined' || !VIEWS.gm || typeof ui === 'undefined') return;
  var D = document, prev = VIEWS.gm, DEEP = window.GDEEP || {};
  var LKEY = 'gp.last';

  var CATS = [
    ['Thì hiện tại', '⏱', 'Thói quen, sự thật, điều đang diễn ra và kết quả đến nay', ['gm-present-simple', 'gm-present-continuous', 'gm-present-perfect', 'gm-present-perfect-continuous'], 'tense'],
    ['Thì quá khứ', '⏪', 'Kể chuyện và sắp xếp thứ tự các sự việc đã qua', ['gm-past-simple', 'gm-past-continuous', 'gm-past-perfect', 'gm-past-perfect-continuous'], 'tense'],
    ['Tương lai', '⏩', 'Dự định, dự đoán, kế hoạch và lịch trình', ['gm-future'], 'tense'],
    ['Động từ', '⚙️', 'Động từ khuyết thiếu, dạng của động từ (to V, V-ing) và cụm động từ', ['gm-modals', 'gm-verbforms', 'gm-phrasal'], 'pos'],
    ['Danh từ & từ đi kèm', '🧱', 'Danh từ đếm được, mạo từ, từ hạn định, đại từ', ['gm-nouns', 'gm-determiners', 'gm-pronouns'], 'pos'],
    ['Mô tả & so sánh', '🎨', 'Tính từ và các cấu trúc so sánh', ['gm-adjectives', 'gm-comparison'], 'pos'],
    ['Giới từ & liên từ', '🔗', 'Giới từ chỉ thời gian, nơi chốn và liên từ nối ý', ['gm-prepositions', 'gm-conj'], 'pos'],
    ['Mệnh đề & câu', '🧬', 'Thành phần câu, mệnh đề độc lập và phụ thuộc, câu đơn, ghép, phức, 4 loại câu theo mục đích, mệnh đề quan hệ và câu điều kiện', ['gm-clauses', 'gm-relative', 'gm-conditionals'], 'clause']
  ];
  var LV = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

  function H(s) { return esc(String(s == null ? '' : s)); }
  function rich(s) { return H(s).replace(/&lt;(\/?)(b|i|em)&gt;/g, '<$1$2>'); }
  function setsOf(g) { return ((g.sets || []).length) + (((window.GMX && window.GMX[g.id]) || []).length); }
  function res(g) { var r = (S.gmRes || {})[g.id] || {}, v = Object.keys(r).map(function (k) { return +r[k] || 0; }); return { done: v.length, avg: v.length ? Math.round(v.reduce(function (a, b) { return a + b; }, 0) / v.length) : 0 }; }
  function lvRange(b) { var m = String(b || '').toUpperCase().match(/[ABC][12]/g) || []; if (!m.length) return [0, 5]; var a = LV.indexOf(m[0]), z = LV.indexOf(m[m.length - 1]); return [Math.max(0, a), Math.max(a, z)]; }

  /* ---------- danh sách chủ điểm ---------- */
  function card(g) {
    var r = res(g), tot = setsOf(g), pct = tot ? Math.round(100 * r.done / tot) : 0, lr = lvRange(g.band), deep = !!DEEP[g.id];
    return '<button class="gpc" data-act="gmOpen" data-id="' + H(g.id) + '" data-lv="' + lr[0] + '-' + lr[1] + '" data-q="' + H((g.title + ' ' + (g.vi || '') + ' ' + (g.intro || '')).toLowerCase()) + '">' +
      '<div class="gpc-t"><span class="gpc-band">' + H(g.band || '') + '</span>' + '</div>' +
      '<b class="gpc-n">' + H(g.title) + '</b><div class="gpc-vi">' + H(g.vi || '') + '</div>' +
      '<div class="gpc-in">' + H(g.intro || '') + '</div>' +
      '<div class="gpc-p"><div class="gpc-bar"><i style="width:' + pct + '%"></i></div><span>' + (tot && r.done >= tot ? '✓ ' : '') + 'Đã làm ' + r.done + '/' + tot + ' bài · ' + pct + '%' + (r.done ? ' · điểm TB ' + r.avg + '%' : '') + '</span></div></button>';
  }
  function listView() {
    var all = S.grammar || [], by = {}; all.forEach(function (g) { by[g.id] = g; });
    var used = {}, html = {}, cnt = {}, cur = curCat();
    PANES.forEach(function (p) { html[p[0]] = ''; cnt[p[0]] = 0; });
    CATS.forEach(function (c) {
      var items = c[3].map(function (id) { used[id] = 1; return by[id]; }).filter(Boolean); if (!items.length) return;
      cnt[c[4]] += items.length;
      html[c[4]] += sec(c[1], c[0], c[2], items.map(card).join(''));
    });
    var rest = all.filter(function (g) { return !used[g.id]; });
    if (rest.length) { cnt.pos += rest.length; html.pos += sec('📚', 'Chủ điểm khác', 'Các bài bạn đã nhập thêm', rest.map(card).join('')); }
    var vt = vocabGroups(); html.vocab = vt.html; cnt.vocab = vt.n;
    var nav = '<nav class="gp-cats" aria-label="Danh mục">' + PANES.map(function (p) {
      return '<button class="gp-cat' + (p[0] === cur ? ' on' : '') + '" data-gpcat="' + p[0] + '"><span class="gp-cat-ic">' + p[3] + '</span><span class="gp-cat-t"><i>[' + p[1] + ']</i> ' + H(p[2]) + '</span><span class="gp-cat-n">' + cnt[p[0]] + '</span></button>';
    }).join('') + '</nav>';
    var groups = '<div class="gp-body">' + nav + '<div class="gp-main">' + PANES.map(function (p) {
      return '<div class="gp-pane" data-pane="' + p[0] + '"' + (p[0] === cur ? '' : ' hidden') + '><div class="gp-pane-h"><span>[' + p[1] + ']</span><h2>' + H(p[2]) + '</h2><p>' + H(p[4]) + '</p></div>' +
        (html[p[0]] || '<p class="muted">Chưa có chủ điểm nào trong mục này.</p>') + '</div>';
    }).join('');
    var started = all.filter(function (g) { return res(g).done; }).length, totSets = all.reduce(function (s, g) { return s + setsOf(g); }, 0), doneSets = all.reduce(function (s, g) { return s + res(g).done; }, 0);
    var last = null; try { last = by[localStorage.getItem(LKEY)]; } catch (e) { }
    var cont = last ? '<button class="gp-cont" data-act="gmOpen" data-id="' + H(last.id) + '"><span class="gp-cont-k">Tiếp tục học</span><b>' + H(last.title) + '</b><span class="gp-cont-vi">' + H(last.vi || '') + '</span><span class="gp-cont-go">→</span></button>' : '';
    return '<div class="gpx gpx-list">' +
      '<div class="gp-hero"><div><div class="gp-k">Ngữ pháp tiếng Anh</div><h1>Hiểu bản chất, dùng tự nhiên</h1><p>Mỗi chủ điểm có <b>lý thuyết</b> chi tiết, <b>bảng tóm tắt</b> để ôn nhanh và <b>bài tập</b> đủ dạng, có giải thích.</p></div>' +
      '<div class="gp-stats"><div><b>' + all.length + '</b><span>chủ điểm</span></div><div><b>' + started + '</b><span>đã bắt đầu</span></div><div><b>' + (totSets ? Math.round(100 * doneSets / totSets) : 0) + '%</b><span>bài tập đã làm</span></div></div></div>' +
      cont +
      '<div class="gp-tools"><div class="gp-search"><span>⌕</span><input id="gpq" type="search" placeholder="Tìm chủ điểm: thì, mạo từ, so sánh…" autocomplete="off"></div>' +
      '<div class="gp-lv" role="group" aria-label="Lọc theo cấp độ"><button class="on" data-gplv="">Tất cả</button>' + LV.slice(0, 5).map(function (l, i) { return '<button data-gplv="' + i + '">' + l + '</button>'; }).join('') + '</div></div>' +
      groups + '<div class="gp-empty" hidden>Không tìm thấy chủ điểm phù hợp.</div></div></div></div>';
  }
  /* ---------- danh mục lớn: Từ vựng · Từ loại · Thì · Mệnh đề ---------- */
  var PANES = [
    ['vocab', 'Vocabulary', 'Từ vựng theo chủ đề', '📖', 'Thẻ từ vựng chia theo từng chủ đề: IELTS Reading, sinh học & môi trường, cụm động từ… Bấm “Thẻ” để ôn ngay.'],
    ['pos', 'Grammar', 'Parts of speech - Từ loại', '🧩', 'Động từ, danh từ và từ hạn định, đại từ, tính từ, so sánh, giới từ, liên từ.'],
    ['tense', 'Grammar', 'Tenses - Thì', '⏳', 'Các thì hiện tại, quá khứ và tương lai: cách dùng, dấu hiệu và cách chọn thì.'],
    ['clause', 'Grammar', 'Clauses - Mệnh đề', '🔗', 'Thành phần câu, mệnh đề độc lập và phụ thuộc, các loại câu và cách nối câu.']
  ];
  var CKEY = 'gp.cat';
  function curCat() { var c = ''; try { c = localStorage.getItem(CKEY) || ''; } catch (e) { } return PANES.some(function (p) { return p[0] === c; }) ? c : 'tense'; }
  function sec(ic, t, sub, body) { return '<section class="gpg" data-g><div class="gpg-h"><span class="gpg-ic">' + ic + '</span><div><h2>' + H(t) + '</h2><p>' + H(sub) + '</p></div></div><div class="gpg-grid">' + body + '</div></section>'; }
  function vocabGroups() {
    var VG = [
      [function (id) { return /^rd-bio/.test(id); }, '🌿', 'IELTS · Sinh học & môi trường', 'Động vật, thực vật, nông nghiệp, bảo tồn và từ học thuật'],
      [function (id) { return /^rd-/.test(id); }, '📰', 'IELTS Reading', 'Từ vựng hay gặp trong bài đọc IELTS'],
      [function (id) { return /^pv-/.test(id); }, '🔀', 'Cụm động từ', 'Phrasal verbs chia theo tiểu từ'],
      [function () { return true; }, '📚', 'Chủ đề của bạn', 'Các chủ đề bạn tự nhập']
    ], buck = VG.map(function () { return []; }), n = 0;
    (S.topics || []).forEach(function (t) { for (var i = 0; i < VG.length; i++) if (VG[i][0](String(t.id || ''))) { buck[i].push(t); n++; break; } });
    var html = VG.map(function (g, i) {
      if (!buck[i].length) return '';
      return sec(g[1], g[2], g[3], buck[i].map(function (t) {
        var w = (t.words || []).length, p = (t.passages || []).length;
        return '<div class="gpc gpv" data-lv="0-5" data-q="' + H(String(t.name || '').toLowerCase() + ' ' + (t.words || []).map(function (x) { return x.w; }).join(' ').toLowerCase()) + '">' +
          '<div class="gpc-t"><span class="gpc-band">' + w + ' từ</span>' + (p ? '<span class="gpc-deep">' + p + ' đoạn văn</span>' : '') + (window.learnedOf ? '<span class="lc-cnt" style="margin-left:auto" title="Số từ đã học / tổng số từ">' + learnedOf(t).k + '/' + w + '</span>' : '') + '</div>' +
          '<b class="gpc-n">' + H(t.name) + '</b><div class="gpc-in">' + H((t.words || []).slice(0, 6).map(function (x) { return x.w; }).join(' · ')) + (w > 6 ? ' …' : '') + '</div>' +
          '<div class="gpv-b">' + (window.learnedOf ? '<button class="btn sm go" data-act="newW" data-tid="' + H(t.id) + '"' + (learnedOf(t).k < w ? '' : ' disabled') + '>➕ Học từ mới</button>' : '') + '<button class="btn sm pri" data-act="startCards" data-tid="' + H(t.id) + '">🃏 Thẻ</button><button class="btn sm" data-act="openTp" data-tid="' + H(t.id) + '">📚 Học chủ đề</button></div></div>';
      }).join(''));
    }).join('');
    return { html: html, n: n };
  }
  var flt = { q: '', lv: '' };
  function applyFilter() {
    var q = flt.q.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd'), any = false, cur = curCat();
    D.querySelectorAll('.gpx-list .gpg').forEach(function (sec) {
      var vis = 0;
      sec.querySelectorAll('.gpc').forEach(function (c) {
        var hay = c.dataset.q.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd'), r = c.dataset.lv.split('-').map(Number);
        var ok = (!q || hay.indexOf(q) >= 0) && (flt.lv === '' || (+flt.lv >= r[0] && +flt.lv <= r[1]));
        c.hidden = !ok; if (ok) vis++;
      });
      sec.hidden = !vis;
    });
    /* có từ khoá → tìm trong mọi danh mục; không có → chỉ hiện danh mục đang chọn */
    D.querySelectorAll('.gpx-list .gp-pane').forEach(function (p) {
      var has = !!p.querySelector('.gpg:not([hidden])'), show = q ? has : p.dataset.pane === cur;
      p.hidden = !show; p.classList.toggle('srch', !!q); if (show && has) any = true;
    });
    var e = D.querySelector('.gpx-list .gp-empty'); if (e) e.hidden = any;
  }
  D.addEventListener('input', function (e) { if (e.target.id === 'gpq') { flt.q = e.target.value; applyFilter(); } });
  D.addEventListener('click', function (e) {
    var c = e.target.closest('[data-gpcat]');
    if (c) {
      try { localStorage.setItem(CKEY, c.dataset.gpcat); } catch (x) { }
      D.querySelectorAll('.gp-cat').forEach(function (x) { x.classList.toggle('on', x === c); });
      flt.q = ''; var i = D.getElementById('gpq'); if (i) i.value = '';
      applyFilter(); var m = D.querySelector('.gp-main'); if (m && m.getBoundingClientRect().top < 0) m.scrollIntoView({ block: 'start' });
      return;
    }
    var b = e.target.closest('[data-gplv]'); if (!b) return;
    flt.lv = b.dataset.gplv; b.parentNode.querySelectorAll('button').forEach(function (x) { x.classList.toggle('on', x === b); }); applyFilter();
  });

  /* ---------- tab Hiểu sâu ---------- */
  function timeline(tl) {
    if (!tl || !tl.length) return '';
    var NOW = 62, marks = tl.map(function (m) {
      var a = m.a * 100, b = (m.b == null ? m.a : m.b) * 100, mid = (a + b) / 2, lab = '<span class="gtl-l' + (m.up ? ' dn' : '') + '" style="left:' + mid + '%">' + H(m.l || '') + '</span>';
      if (m.k === 'dot') return '<i class="gtl-dot" style="left:' + a + '%"></i>' + lab;
      if (m.k === 'dots') { var s = ''; for (var x = a; x <= b; x += 6) s += '<i class="gtl-sm" style="left:' + x + '%"></i>'; return s + lab; }
      return '<i class="gtl-' + (m.k === 'wave' ? 'wave' : 'span') + '" style="left:' + a + '%;width:' + (b - a) + '%"></i>' + lab;
    }).join('');
    return '<div class="gtl" role="img" aria-label="Trục thời gian"><div class="gtl-axis"></div><i class="gtl-now" style="left:' + NOW + '%"><span>Bây giờ</span></i>' + marks +
      '<div class="gtl-ends"><span>← Quá khứ</span><span>Tương lai →</span></div></div>';
  }
  function deepView(g) {
    var d = DEEP[g.id];
    if (!d) return '<div class="panel"><p>Chủ điểm này chưa có phần Hiểu sâu. Hãy xem tab Lý thuyết.</p></div>';
    var sec = [], toc = [];
    function add(id, ic, title, body) { toc.push('<a href="#gpd-' + id + '" data-gpj="' + id + '">' + ic + ' ' + title + '</a>'); sec.push('<section class="gpd-s" id="gpd-' + id + '"><h2><span>' + ic + '</span>' + title + '</h2>' + body + '</section>'); }
    add('core', '💡', 'Bản chất', '<p class="gpd-core">' + rich(d.core) + '</p>' + timeline(d.tl));
    if (d.vn && d.vn.length) add('vn', '🇻🇳', 'Khác tiếng Việt ở đâu?', '<ul class="gpd-vn">' + d.vn.map(function (x) { return '<li>' + rich(x) + '</li>'; }).join('') + '</ul>');
    if (d.steps && d.steps.length) add('steps', '🧭', 'Cách chọn nhanh', '<ol class="gpd-steps">' + d.steps.map(function (x) { return '<li>' + rich(x) + '</li>'; }).join('') + '</ol>');
    if (d.pairs && d.pairs.length) add('pairs', '⚖️', 'Đặt cạnh nhau để thấy khác biệt', d.pairs.map(function (p) {
      return '<div class="gpd-pair"><div class="gpd-pa"><span class="gpd-tag">A</span><div class="gpd-en">' + H(p.a[0]) + ' ' + spk(p.a[0]) + '</div><div class="gpd-vi">' + H(p.a[1]) + '</div></div>' +
        '<div class="gpd-pb"><span class="gpd-tag">B</span><div class="gpd-en">' + H(p.b[0]) + ' ' + (/✘/.test(p.b[0]) ? '' : spk(p.b[0])) + '</div><div class="gpd-vi">' + H(p.b[1]) + '</div></div>' +
        '<div class="gpd-why">→ ' + rich(p.why) + '</div></div>';
    }).join(''));
    if (d.errs && d.errs.length) add('errs', '🚫', 'Lỗi người Việt hay mắc', '<div class="gpd-errs">' + d.errs.map(function (e) {
      return '<div class="gpd-err"><div class="gpd-bad"><span>✘</span>' + H(e[0]) + '</div><div class="gpd-good"><span>✔</span>' + H(e[1]) + ' ' + spk(e[1].replace(/\s*\(.*\)$/, '')) + '</div><div class="gpd-ew">' + rich(e[2]) + '</div></div>';
    }).join('') + '</div>');
    if (d.memo) add('memo', '🔑', 'Mẹo nhớ', '<div class="gpd-memo">' + rich(d.memo) + '</div>');
    if (d.ielts) add('ielts', '🎯', 'Dùng trong IELTS', '<p class="gpd-core">' + rich(d.ielts.x) + '</p>' + (d.ielts.ex || []).map(function (x) { return '<div class="gpd-ex"><div class="gpd-en">' + H(x[0]) + ' ' + (/→/.test(x[0]) ? '' : spk(x[0])) + '</div><div class="gpd-vi">' + H(x[1]) + '</div></div>'; }).join(''));
    if (d.quiz && d.quiz.length) add('quiz', '⚡', 'Tự kiểm tra 30 giây', '<div class="gpd-quiz" data-n="' + d.quiz.length + '">' + d.quiz.map(function (q, i) {
      return '<div class="gpd-q" data-a="' + q.a + '"><div class="gpd-qq"><b>' + (i + 1) + '.</b> ' + H(q.q) + '</div><div class="gpd-qo">' + q.o.map(function (o, j) { return '<button type="button" data-gpq="' + j + '">' + H(o) + '</button>'; }).join('') + '</div><div class="gpd-qw" hidden>' + rich(q.why) + '</div></div>';
    }).join('') + '<div class="gpd-score" hidden></div></div>');
    return '<nav class="gpd-toc" aria-label="Mục lục">' + toc.join('') + '</nav>' + sec.join('') +
      '<div class="gpd-next"><button class="btn" data-act="gmTab" data-t="theory">📖 Đọc lý thuyết đầy đủ</button><button class="btn pri" data-act="gmTab" data-t="ex">✏️ Làm bài tập</button></div>';
  }
  /* ---------- tab Tóm tắt (v85): học để NHỚ SÂU ----------
     Thứ tự theo cách bộ nhớ hoạt động: hiểu bản chất → một câu mẹo để móc vào trí nhớ → công thức → cách chọn →
     đặt cạnh nhau cái dễ nhầm → lỗi của chính người Việt → tự kiểm tra (nhớ lại chủ động). Dùng nội dung "Hiểu sâu" có sẵn. */
  /* v90: SƠ ĐỒ TƯ DUY toàn bộ lý thuyết của chủ điểm: mỗi mục lớn là một nhánh, mục nhỏ là nhánh con,
     nội dung tách thành gạch đầu dòng ngắn, mỗi ý kèm ví dụ (tiếng Anh · nghĩa · nghe). Dựng tự động từ phần Lý thuyết nên luôn đầy đủ. */
  function sents(x) { return String(x || '').split(/(?<=[.!?:;])\s+(?=[A-ZÀ-Ỹ<“(])/).map(function (s) { return s.trim(); }).filter(Boolean); }
  function exL(e) { if (!e) return ''; var en = e[0] || e.en, vi = e[1] || e.vi; return '<li class="gmm-ex"><span class="gmm-vd">VD</span><span class="gmm-en">' + rich(en) + '</span> ' + (/✘|→|…/.test(en) ? '' : spk(String(en).replace(/<[^>]+>/g, ''))) + (vi ? '<span class="gmm-vi">' + rich(vi) + '</span>' : '') + (e.no ? '<span class="gmm-no">✘ ' + rich(e.no) + '</span>' : '') + '</li>'; }
  function node(b) {
    switch (b.t) {
      case 'p': return sents(b.x).map(function (s) { return '<li>' + rich(s) + '</li>'; }).join('');
      case 'note': return '<li class="gmm-note ' + (b.k || '') + '">' + (b.k === 'warn' ? '⚠️ ' : '💡 ') + rich(b.x) + '</li>';
      case 'group': return '<li class="gmm-grp">' + rich(b.x) + '</li>';
      case 'rule': return '<li class="gmm-rule"><span class="gmm-tag">' + rich(b.tag || '') + '</span> ' + rich(b.x || '') + ((b.ex || []).length ? '<ul>' + b.ex.map(exL).join('') + '</ul>' : '') + '</li>';
      case 'form': return '<li class="gmm-form"><div class="gmm-f">' + (b.lines || []).map(function (l) { return '<div>' + rich(l) + '</div>'; }).join('') + '</div>' + ((b.ex || []).length ? '<ul>' + b.ex.map(exL).join('') + '</ul>' : '') + '</li>';
      case 'ex': return exL(b);
      case 'list': return '<li class="gmm-chips">' + (b.items || []).map(function (x) { return '<span>' + rich(x) + '</span>'; }).join('') + '</li>';
      case 'tbl': return '<li class="gmm-tw"><table class="gmm-t">' + (b.head ? '<tr>' + b.head.map(function (h) { return '<th>' + rich(h) + '</th>'; }).join('') + '</tr>' : '') + (b.rows || []).map(function (r) { return '<tr>' + r.map(function (c) { return '<td>' + rich(c) + '</td>'; }).join('') + '</tr>'; }).join('') + '</table></li>';
      case 'cmp': return (b.rows || []).map(function (r) {
        return '<li class="gmm-rule"><span class="gmm-tag">' + rich(r[0]) + '</span><ul>' + r.slice(1).map(function (c, k) { if (!Array.isArray(c) || !c[0]) return ''; return '<li><b>' + rich((b.head || [])[k + 1] || '') + ':</b> ' + rich(c[0]) + (c[1] ? '<ul>' + exL([c[1], c[2]]) + '</ul>' : '') + '</li>'; }).join('') + '</ul></li>';
      }).join('');
      default: return b.x ? '<li>' + rich(b.x) + '</li>' : '';
    }
  }
  function mindMap(g) {
    var br = [], cur = null, sub = null;
    (g.theory || []).forEach(function (b) {
      if (b.t === 'h') { cur = { h: b.x, items: [], subs: [] }; sub = null; br.push(cur); return; }
      if (!cur) { cur = { h: g.vi || g.title, items: [], subs: [] }; br.push(cur); }
      if (b.t === 'h3') { sub = { h: b.x, items: [] }; cur.subs.push(sub); return; }
      (sub || cur).items.push(node(b));
    });
    var d = DEEP[g.id] || {};
    if (d.errs && d.errs.length) br.push({ h: '🚫 Lỗi người Việt hay mắc', items: d.errs.map(function (e) { return '<li class="gmm-err"><div class="gmm-bad">✘ ' + rich(e[0]) + '</div><div class="gmm-good">✔ ' + rich(e[1]) + ' ' + spk(String(e[1]).replace(/\s*\(.*\)$/, '').replace(/<[^>]+>/g, '')) + '</div><div class="gmm-why">→ ' + rich(e[2]) + '</div></li>'; }), subs: [] });
    var C = ['#2563eb', '#16a34a', '#d97706', '#db2777', '#7c3aed', '#0891b2', '#dc2626', '#65a30d'];
    return '<div class="gmm"><div class="gmm-root"><b>' + H(g.title) + '</b><span>' + H(g.vi || '') + '</span></div>' +
      '<div class="gmm-tools"><button class="btn sm" data-gmm="1">⊕ Mở hết</button><button class="btn sm" data-gmm="0">⊖ Gập hết</button></div>' +
      br.map(function (b, i) {
        var c = C[i % C.length];
        return '<details class="gmm-b" style="--c:' + c + '" ' + (i < 2 ? 'open' : '') + '><summary><span class="gmm-dot"></span>' + rich(b.h) + '</summary><div class="gmm-in">' +
          (b.items.length ? '<ul class="gmm-ul">' + b.items.join('') + '</ul>' : '') +
          b.subs.map(function (s) { return '<details class="gmm-s" open><summary>' + rich(s.h) + '</summary><ul class="gmm-ul">' + s.items.join('') + '</ul></details>'; }).join('') + '</div></details>';
      }).join('') + '</div>';
  }
  D.addEventListener('click', function (e) { var t = e.target.closest('[data-gmm]'); if (!t) return; D.querySelectorAll('.gmm details').forEach(function (x) { x.open = t.dataset.gmm === '1'; }); });
  function sumView(g) {
    var d = DEEP[g.id] || {}, sec = [], toc = [];
    function add(id, ic, title, body, sub) { toc.push('<a href="#gpd-' + id + '" data-gpj="' + id + '">' + ic + ' ' + title + '</a>'); sec.push('<section class="gpd-s" id="gpd-' + id + '"><h2><span>' + ic + '</span>' + title + '</h2>' + (sub ? '<p class="gsum-sub">' + sub + '</p>' : '') + body + '</section>'); }
    add('map', '🗺', 'Sơ đồ tư duy: toàn bộ kiến thức', mindMap(g), 'Mỗi nhánh là một mục lớn; chạm để mở/gập. Ý nào cũng có ví dụ (bấm 🔊 để nghe).');
    if (d.core) add('core', '💡', 'Hiểu bản chất', '<ul class="gmm-ul gpd-cl">' + sents(d.core).map(function (s) { return '<li>' + rich(s) + '</li>'; }).join('') + '</ul>' + timeline(d.tl), 'Đọc chậm đoạn này trước. Hiểu “vì sao” thì công thức tự nhớ.');
    if (d.memo) add('memo', '🔑', 'Câu thần chú', '<div class="gpd-memo">' + rich(d.memo) + '</div>', 'Đọc to 3 lần, rồi che lại và thử nói lại bằng lời của bạn.');
    var rows = g.summary || [];
    if (rows.length) add('sum', '🗂', 'Bảng công thức', '<div class="gsum">' + rows.map(function (r) {
      return '<div class="gsum-r"><div class="gsum-n">' + H(r[0]) + '</div><div class="gsum-f">' + H(r[1]) + '</div>' + (r[2] ? '<div class="gsum-e">' + H(r[2]) + ' ' + (/✘|→/.test(r[2]) ? '' : spk(r[2])) + '</div>' : '') + '</div>';
    }).join('') + '</div>', 'Mỗi dòng: tên mục · cách dùng / công thức · câu ví dụ (bấm 🔊 để nghe và nói theo).');
    if (d.steps && d.steps.length) add('steps', '🧭', 'Gặp câu hỏi thì nghĩ theo thứ tự này', '<ol class="gpd-steps">' + d.steps.map(function (x) { return '<li>' + rich(x) + '</li>'; }).join('') + '</ol>');
    if (d.pairs && d.pairs.length) add('pairs', '⚖️', 'Đặt cạnh nhau cho khỏi nhầm', d.pairs.map(function (p) {
      return '<div class="gpd-pair"><div class="gpd-pa"><span class="gpd-tag">A</span><div class="gpd-en">' + H(p.a[0]) + ' ' + spk(p.a[0]) + '</div><div class="gpd-vi">' + H(p.a[1]) + '</div></div>' +
        '<div class="gpd-pb"><span class="gpd-tag">B</span><div class="gpd-en">' + H(p.b[0]) + ' ' + (/✘/.test(p.b[0]) ? '' : spk(p.b[0])) + '</div><div class="gpd-vi">' + H(p.b[1]) + '</div></div>' +
        '<div class="gpd-why">→ ' + rich(p.why) + '</div></div>';
    }).join(''), 'Đọc câu A và B, tự đoán khác nhau ở đâu trước khi đọc dòng giải thích.');
    if (d.vn && d.vn.length) add('vn', '🇻🇳', 'Vì sao người Việt hay sai', '<ul class="gpd-vn">' + d.vn.map(function (x) { return '<li>' + rich(x) + '</li>'; }).join('') + '</ul>');
    if (d.errs && d.errs.length) add('errs', '🚫', 'Lỗi hay gặp, sửa thế nào', '<div class="gpd-errs">' + d.errs.map(function (e) {
      return '<div class="gpd-err"><div class="gpd-bad"><span>✘</span>' + H(e[0]) + '</div><div class="gpd-good"><span>✔</span>' + H(e[1]) + ' ' + spk(e[1].replace(/\s*\(.*\)$/, '')) + '</div><div class="gpd-ew">' + rich(e[2]) + '</div></div>';
    }).join('') + '</div>');
    if (d.quiz && d.quiz.length) add('quiz', '⚡', 'Tự kiểm tra 30 giây', '<div class="gpd-quiz" data-n="' + d.quiz.length + '">' + d.quiz.map(function (q, i) {
      return '<div class="gpd-q" data-a="' + q.a + '"><div class="gpd-qq"><b>' + (i + 1) + '.</b> ' + H(q.q) + '</div><div class="gpd-qo">' + q.o.map(function (o, j) { return '<button type="button" data-gpq="' + j + '">' + H(o) + '</button>'; }).join('') + '</div><div class="gpd-qw" hidden>' + rich(q.why || '') + '</div></div>';
    }).join('') + '<div class="gpd-score" hidden></div></div>', 'Nhớ lại chủ động là cách ghi nhớ mạnh nhất: trả lời trước, xem giải thích sau.');
    if (d.ielts) add('ielts', '🎯', 'Dùng trong IELTS', '<p class="gpd-core">' + rich(d.ielts.x) + '</p>' + (d.ielts.ex || []).map(function (x) { return '<div class="gpd-ex"><div class="gpd-en">' + H(x[0]) + ' ' + (/→/.test(x[0]) ? '' : spk(x[0])) + '</div><div class="gpd-vi">' + H(x[1] || '') + '</div></div>'; }).join(''));
    return '<nav class="gpd-toc" aria-label="Mục lục">' + toc.join('') + '</nav>' + sec.join('') +
      '<div class="gpd-next"><button class="btn" data-act="gmTab" data-t="theory">📖 Đọc lý thuyết đầy đủ</button><button class="btn pri" data-act="gmTab" data-t="ex">✏️ Làm bài tập</button></div>';
  }
  D.addEventListener('click', function (e) {
    var b = e.target.closest('[data-gpq]'); if (b) {
      var q = b.closest('.gpd-q'); if (q.classList.contains('done')) return; q.classList.add('done');
      var a = +q.dataset.a, j = +b.dataset.gpq, ok = a === j;
      q.querySelectorAll('[data-gpq]').forEach(function (x) { var k = +x.dataset.gpq; x.disabled = true; if (k === a) x.classList.add('right'); else if (k === j) x.classList.add('wrong'); });
      q.classList.add(ok ? 'ok' : 'no'); q.querySelector('.gpd-qw').hidden = false;
      var box = q.closest('.gpd-quiz'), all = box.querySelectorAll('.gpd-q'), dn = box.querySelectorAll('.gpd-q.done').length;
      if (dn === all.length) { var good = box.querySelectorAll('.gpd-q.ok').length, sc = box.querySelector('.gpd-score'); sc.hidden = false; sc.innerHTML = '<b>' + good + '/' + all.length + '</b> ' + (good === all.length ? 'Tuyệt vời! Bạn đã nắm được bản chất. 🎉' : good ? 'Khá rồi. Đọc lại phần “Cách chọn nhanh” rồi làm bài tập nhé.' : 'Chưa sao. Đọc lại phần “Bản chất” và “Lỗi hay mắc” nhé.') + ' <button type="button" class="btn sm" data-gpre>↻ Làm lại</button>'; if (good === all.length) sc.classList.add('score'); }
      return;
    }
    if (e.target.closest('[data-gpre]')) { var bx = e.target.closest('.gpd-quiz'); bx.querySelectorAll('.gpd-q').forEach(function (q) { q.className = 'gpd-q'; q.querySelector('.gpd-qw').hidden = true; q.querySelectorAll('[data-gpq]').forEach(function (x) { x.disabled = false; x.className = ''; }); }); var s = bx.querySelector('.gpd-score'); s.hidden = true; s.className = 'gpd-score'; return; }
    var j = e.target.closest('[data-gpj]'); if (j) { e.preventDefault(); var t = D.getElementById('gpd-' + j.dataset.gpj); if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  });

  /* ---------- bọc VIEWS.gm ---------- */
  var TABS = [['theory', '📖 Lý thuyết'], ['sum', '🗺 Tóm tắt sơ đồ'], ['ex', '✏️ Bài tập']];
  function tabBar(g, cur) { return '<div class="bt gp-tabs">' + TABS.map(function (t) { return '<button class="' + (cur === t[0] ? 'on' : '') + '" data-act="gmTab" data-t="' + t[0] + '">' + t[1] + '</button>'; }).join('') + '</div>'; }
  function topHead(g) {
    var r = res(g), tot = setsOf(g);
    return '<div class="gp-top"><button class="btn sm" data-act="gmBack">← Tất cả chủ điểm</button><span class="gp-top-p">' + r.done + '/' + tot + ' bài tập' + (r.done ? ' · TB ' + r.avg + '%' : '') + '</span></div>' +
      '<div class="gp-th"><span class="gpc-band">' + H(g.band || '') + '</span><h1>' + H(g.title) + '</h1><p>' + H(g.vi || '') + '</p></div>';
  }
  VIEWS.gm = function () {
    var G = ui.gm || {}, g = G.id && (S.grammar || []).find(function (x) { return x.id === G.id; });
    if (!(S.grammar || []).length) return prev();
    if (!g) return listView();
    try { localStorage.setItem(LKEY, g.id); } catch (e) { }
    if (G.tab !== 'sum' && G.tab !== 'ex') G.tab = 'theory';
    var h = prev();
    /* thay phần đầu cũ (nút quay lại + h1 + mô tả + thanh tab) bằng phần đầu mới */
    h = h.replace(/<div class="row" style="margin-bottom:8px"><button class="btn sm" data-act="gmBack">[\s\S]*?<\/button><\/div><h1[^>]*>[\s\S]*?<\/h1><p class="muted"[^>]*>[\s\S]*?<\/p>/, topHead(g));
    h = h.replace(/<div class="bt" style="margin-bottom:14px">[\s\S]*?<\/div>/, tabBar(g, G.tab));
    if (G.tab === 'sum') h = h.replace(/<div class="panel"><div class="gtab"><table><tr><th>Mục<\/th>[\s\S]*?<\/table><\/div><\/div>/, function () { return sumView(g); });
    return '<div class="gpx gpx-' + H(G.tab || 'theory') + '">' + h + '</div>';
  };
  /* mở chủ điểm có phần Hiểu sâu thì vào thẳng tab đó lần đầu */
  var openPrev = ACT.gmOpen;
  if (false && openPrev) ACT.gmOpen = function (el) { openPrev(el); var id = el && el.dataset && el.dataset.id, seen = {}; try { seen = JSON.parse(localStorage.getItem('gp.seen') || '{}'); } catch (e) { } if (id && DEEP[id] && !seen[id]) { seen[id] = 1; try { localStorage.setItem('gp.seen', JSON.stringify(seen)); } catch (e) { } ui.gm.tab = 'deep'; render(); scrollTo(0, 0); } };

  /* tô sáng mục đang đọc trong mục lục (Lý thuyết và Hiểu sâu) */
  var io = null;
  function spy() {
    if (io) { io.disconnect(); io = null; }
    var app = D.getElementById('app'); if (!app || !('IntersectionObserver' in window)) return;
    var heads = app.querySelectorAll('.gpx-theory .gh, .gpx-deep .gpd-s'); if (!heads.length) return;
    var links = app.querySelectorAll('.gpx-theory .panel:not(.gth) [data-act="gmJump"], .gpx-deep .gpd-toc a');
    function mark(id) { links.forEach(function (l) { var on = (l.dataset.i && 'gmh' + l.dataset.i === id) || (l.dataset.gpj && 'gpd-' + l.dataset.gpj === id); l.classList.toggle('cur', !!on); if (on && l.scrollIntoView) { var p = l.parentNode; if (p.scrollWidth > p.clientWidth) p.scrollTo({ left: l.offsetLeft - 20, behavior: 'smooth' }); } }); }
    io = new IntersectionObserver(function (es) { es.forEach(function (x) { if (x.isIntersecting) mark(x.target.id); }); }, { rootMargin: '-80px 0px -65% 0px' });
    heads.forEach(function (h) { io.observe(h); });
  }
  var appEl = D.getElementById('app'), pend = 0;
  if (appEl) new MutationObserver(function () { if (pend) return; pend = requestAnimationFrame(function () { pend = 0; if (D.querySelector('.gpx-theory, .gpx-deep')) spy(); else if (io) { io.disconnect(); io = null; } if (D.querySelector('.gpx-list') && (flt.q || flt.lv !== '')) { var i = D.getElementById('gpq'); if (i && !i.value) i.value = flt.q; D.querySelectorAll('[data-gplv]').forEach(function (x) { x.classList.toggle('on', x.dataset.gplv === flt.lv); }); applyFilter(); } }); }).observe(appEl, { childList: true });

  /* ---------- CSS ---------- */
  var css = D.createElement('style');
  css.textContent = [
    /* danh sách */
    '.gp-hero{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:24px;align-items:end;padding:28px 30px;border-radius:26px;margin-bottom:18px;color:#f6f1e7;border:1px solid rgba(217,180,106,.25);background:radial-gradient(60% 130% at 100% 0%,rgba(217,180,106,.25),transparent 60%),radial-gradient(50% 120% at 0% 100%,rgba(63,214,184,.2),transparent 60%),linear-gradient(130deg,#111a2b,#0a0e17 60%,#102a27)}',
    '.gp-k{font-size:11.5px;font-weight:600;letter-spacing:.2em;text-transform:uppercase;color:#d9b46a;margin-bottom:8px}',
    '.gp-hero h1{color:#fbf6ea;margin:0 0 8px;font-size:clamp(26px,3.4vw,36px)}.gp-hero p{margin:0;color:rgba(246,241,231,.78);max-width:58ch}.gp-hero p b{color:#f3dca4}',
    '.gp-stats{display:flex;gap:10px}.gp-stats div{min-width:92px;padding:12px 14px;border-radius:16px;background:rgba(255,255,255,.06);border:1px solid rgba(243,220,164,.18);text-align:center}.gp-stats b{display:block;font:500 26px/1.1 Fraunces,Georgia,serif;color:#fff}.gp-stats span{font-size:12px;color:rgba(246,241,231,.62)}',
    '.gp-cont{display:grid;grid-template-columns:auto 1fr auto;grid-template-rows:auto auto;column-gap:14px;align-items:center;width:100%;text-align:left;font:inherit;color:var(--text);background:var(--surface);border:1px solid color-mix(in srgb,var(--gold) 40%,var(--line));border-radius:18px;padding:14px 18px;margin-bottom:18px;cursor:pointer;box-shadow:var(--shadow)}',
    '.gp-cont-k{grid-row:1/3;font-size:11px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:var(--gold);border-right:1px solid var(--line);padding-right:14px}.gp-cont b{font-family:var(--serif);font-size:18px;font-weight:600}.gp-cont-vi{grid-column:2;color:var(--muted);font-size:13.5px}.gp-cont-go{grid-row:1/3;grid-column:3;width:36px;height:36px;border-radius:50%;display:grid;place-items:center;background:var(--pri);color:#fff;font-weight:700}',
    ':root[data-theme=dark] .gp-cont-go{color:#04201b}.gp-cont:hover{border-color:var(--gold)}',
    '.gp-tools{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin-bottom:8px;position:sticky;top:0;z-index:6;padding:10px 0;background:var(--bg)}',
    '.gp-search{flex:1;min-width:220px;display:flex;align-items:center;gap:8px;background:var(--surface);border:1px solid var(--line);border-radius:999px;padding:0 6px 0 16px}.gp-search span{color:var(--gold);font-size:18px}.gp-search input{flex:1;border:0!important;box-shadow:none!important;background:transparent!important;min-height:42px!important;padding:0!important;font:inherit}',
    '.gp-lv{display:flex;gap:4px;background:var(--surface);border:1px solid var(--line);border-radius:999px;padding:4px}.gp-lv button{border:0;background:transparent;color:var(--muted);font:inherit;font-size:13px;font-weight:600;padding:6px 12px;border-radius:999px;cursor:pointer}.gp-lv button.on{background:var(--pri);color:#fff}:root[data-theme=dark] .gp-lv button.on{color:#04201b}',
    '.gpg{margin:22px 0 8px}.gpg-h{display:flex;gap:12px;align-items:center;margin-bottom:12px}.gpg-ic{width:42px;height:42px;border-radius:13px;display:grid;place-items:center;font-size:20px;background:color-mix(in srgb,var(--gold) 14%,var(--surface));border:1px solid color-mix(in srgb,var(--gold) 25%,var(--line))}',
    '.gpg-h h2{margin:0;font-size:20px}.gpg-h p{margin:0;color:var(--muted);font-size:13.5px}',
    '.gpg-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:12px}',
'.gp-body{display:grid;grid-template-columns:260px minmax(0,1fr);gap:22px;align-items:start;margin-top:6px}',    '.gp-cats{position:sticky;top:72px;display:flex;flex-direction:column;gap:4px;background:var(--surface);border:1px solid var(--line);border-radius:18px;padding:8px;box-shadow:var(--shadow)}',    '.gp-cat{display:grid;grid-template-columns:28px 1fr auto;align-items:center;gap:8px;width:100%;text-align:left;font:inherit;font-size:14px;color:var(--text);background:transparent;border:0;border-radius:12px;padding:12px 12px;cursor:pointer;transition:background .15s}',    '.gp-cat:hover{background:color-mix(in srgb,var(--pri) 7%,transparent)}.gp-cat.on{background:color-mix(in srgb,#4a8cff 16%,var(--surface));color:var(--text);font-weight:600}',    '.gp-cat-ic{font-size:18px;text-align:center}.gp-cat-t{line-height:1.35}.gp-cat-t i{font-style:normal;color:var(--muted);font-weight:500}.gp-cat.on .gp-cat-t i{color:#4a8cff}',    '.gp-cat-n{font-size:12px;font-weight:700;min-width:26px;text-align:center;padding:2px 7px;border-radius:999px;background:var(--bg);color:var(--muted)}.gp-cat.on .gp-cat-n{background:#4a8cff;color:#fff}',    '.gp-pane-h{padding:4px 2px 2px}.gp-pane-h span{font-size:12px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#4a8cff}.gp-pane-h h2{margin:2px 0 4px;font-size:clamp(22px,2.6vw,28px)}.gp-pane-h p{margin:0;color:var(--muted);font-size:14px}',    '.gp-pane + .gp-pane.srch{margin-top:26px;padding-top:18px;border-top:1px dashed var(--line)}.gp-pane .gpg:first-of-type{margin-top:14px}',    '.gpv{cursor:default}.gpv-b{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}',    '@media(max-width:860px){.gp-body{grid-template-columns:1fr;gap:12px}.gp-cats{position:static;display:grid;grid-template-columns:1fr 1fr;padding:6px}.gp-cat{grid-template-columns:22px 1fr auto;gap:6px;font-size:13px;padding:10px 8px}.gp-cat-ic{font-size:16px}}',
    '.gpc{display:flex;flex-direction:column;gap:2px;text-align:left;font:inherit;color:var(--text);background:var(--surface);border:1px solid var(--line);border-radius:18px;padding:16px 16px 14px;cursor:pointer;box-shadow:var(--shadow);transition:transform .2s,border-color .2s}',
    '@media(hover:hover){.gpc:hover{transform:translateY(-3px);border-color:color-mix(in srgb,var(--gold) 55%,var(--line))}}',
    '.gpc-t{display:flex;justify-content:space-between;gap:8px;margin-bottom:6px}.gpc-band{display:inline-block;font-size:11.5px;font-weight:700;padding:2px 9px;border-radius:999px;background:var(--pri-soft);color:var(--pri)}.gpc-deep{font-size:11.5px;font-weight:600;padding:2px 9px;border-radius:999px;background:var(--brass-soft);color:var(--gold)}',
    '.gpc-n{font-family:var(--serif);font-size:19px;font-weight:600;line-height:1.2}.gpc-vi{color:var(--muted);font-size:13.5px}',
    '.gpc-in{font-size:13px;color:var(--muted);margin:8px 0 10px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;opacity:.85}',
    '.gpc-p{margin-top:auto;display:flex;align-items:center;gap:10px;font-size:12px;color:var(--muted)}.gpc-bar{flex:1;height:6px;border-radius:99px;background:var(--surface2);overflow:hidden}.gpc-bar i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,var(--pri),var(--gold2))}',
    '.gp-empty{padding:30px;text-align:center;color:var(--muted)}',
    /* đầu trang chủ điểm */
    '.gp-top{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:12px}.gp-top-p{font-size:13px;color:var(--muted)}',
    '.gp-th{margin-bottom:12px}.gp-th h1{margin:6px 0 2px}.gp-th p{margin:0;color:var(--muted)}',
    '.gp-tabs{display:flex!important;gap:4px;flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;background:var(--surface);border:1px solid var(--line);border-radius:999px;padding:4px;margin:14px 0 18px!important;width:max-content;max-width:100%}',
    '.gp-tabs::-webkit-scrollbar{display:none}.gp-tabs button{border:0!important;background:transparent!important;color:var(--muted)!important;border-radius:999px!important;padding:8px 16px!important;font-weight:600;white-space:nowrap}',
    '.gp-tabs button.on{background:var(--ink)!important;color:#f6f1e7!important;box-shadow:0 6px 16px -8px rgba(0,0,0,.5)}:root[data-theme=dark] .gp-tabs button.on{background:linear-gradient(135deg,#f3dca4,#c9a35a)!important;color:#1b1405!important}',
    /* lý thuyết dễ đọc */
    '.gpx-theory .panel:not(.gth){position:sticky;top:0;z-index:6;padding:10px 12px!important;border-radius:16px;margin-bottom:12px}',
    '.gpx-theory .panel:not(.gth)>.small{display:none}.gpx-theory .panel:not(.gth) .row{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;gap:6px}.gpx-theory .panel:not(.gth) .row::-webkit-scrollbar{display:none}',
    '.gpx-theory [data-act="gmJump"]{white-space:nowrap;border-radius:999px!important;flex:none}.gpx-theory [data-act="gmJump"].cur,.gpd-toc a.cur{background:var(--ink)!important;color:#f6f1e7!important;border-color:var(--ink)!important}',
    ':root[data-theme=dark] .gpx-theory [data-act="gmJump"].cur,:root[data-theme=dark] .gpd-toc a.cur{background:var(--gold)!important;color:#1b1405!important;border-color:var(--gold)!important}',
    '.gth{font-size:16px;line-height:1.75;padding:26px clamp(18px,3vw,36px)!important}',
    '.gth .gh{font-family:var(--serif);font-weight:600;font-size:24px;border:0;padding:0 0 0 16px;margin:34px 0 12px;position:relative;scroll-margin-top:80px}.gth .gh:first-child{margin-top:4px}',
    '.gth .gh::before{content:"";position:absolute;left:0;top:.2em;bottom:.2em;width:4px;border-radius:4px;background:linear-gradient(180deg,var(--gold2),var(--gold))}',
    '.gth .gh3{font-size:17.5px;color:var(--pri);margin:24px 0 8px}',
    '.gth .gp{max-width:72ch}',
    '.gth .gex{background:var(--surface2);border-left:3px solid var(--pri);border-radius:0 12px 12px 0;padding:8px 14px;margin:8px 0}',
    '.gth .gen{font-size:16px}.gth .gvi{font-size:14px}.gth .gno{margin-top:2px}',
    '.gth .grule{display:grid;grid-template-columns:150px 1fr;gap:14px;border-radius:16px;padding:14px 16px;background:var(--surface);border:1px solid var(--line)}',
    '.gth .gtag{max-width:none;min-width:0;background:var(--brass-soft);color:var(--text);border-radius:10px;font-size:13.5px;line-height:1.4;align-self:start}',
    '.gth .gnote{border-radius:12px;border-left-width:4px;padding:12px 16px;max-width:76ch}',
    '.gth .gform{background:#0a0e17;color:#f3dca4;border:1px solid rgba(217,180,106,.3);border-radius:14px;padding:14px 18px}.gth .gform .gf{font-size:15px}.gth .gform .gex{background:rgba(255,255,255,.06);border-left-color:#d9b46a}.gth .gform .gen{color:#fff}.gth .gform .gvi{color:rgba(246,241,231,.65)}',
    '.gth .gtab{border-radius:14px;border:1px solid var(--line);overflow:auto}.gth .gtab table{border-collapse:separate;border-spacing:0;min-width:520px}',
    '.gth .gtab th{position:sticky;top:0;background:var(--surface2);font-size:13.5px;color:var(--muted);font-weight:600}.gth .gtab th,.gth .gtab td{border:0;border-bottom:1px solid var(--line);padding:10px 12px}',
    '.gth .gtab tr:nth-child(even) td{background:color-mix(in srgb,var(--surface2) 45%,transparent)}.gth .gtab tr:last-child td{border-bottom:0}',
'.gcards{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:12px;margin:12px 0 16px}.gcard{min-width:0;background:var(--surface2);border:1px solid var(--line);border-radius:16px;padding:14px 16px}.gcard-h{display:flex;flex-wrap:wrap;align-items:baseline;gap:6px 10px;margin-bottom:8px}.gcard-h b{font-size:16px;color:var(--text)}.gcard-k{font-size:13px;font-weight:600;padding:3px 10px;border-radius:10px;max-width:100%;white-space:normal;overflow-wrap:anywhere;line-height:1.4;background:var(--pri-soft);color:var(--pri)}.gcard-b+.gcard-b{margin-top:8px}.gcard .gp{color:var(--muted);font-size:14.5px}.gcard .gex{margin:6px 0 0}',
    '.gth .ggroup{color:var(--gold);letter-spacing:.14em}',
    '@media(max-width:860px){.gth .grule{grid-template-columns:1fr}.gp-hero{grid-template-columns:1fr;padding:22px 20px}.gp-stats div{flex:1;min-width:0}.gp-cont-k{display:none}.gp-cont{grid-template-columns:1fr auto}.gp-cont-vi{grid-column:1}.gp-cont-go{grid-column:2}}',
    /* hiểu sâu */
    '.gpd-toc{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;position:sticky;top:0;z-index:6;background:var(--bg);padding:8px 0 10px;margin-bottom:6px}.gpd-toc::-webkit-scrollbar{display:none}',
    '.gpd-toc a{flex:none;white-space:nowrap;text-decoration:none;color:var(--text);font-size:13.5px;font-weight:600;padding:7px 13px;border-radius:999px;border:1px solid var(--line);background:var(--surface)}',
    '.gpd-s{background:var(--surface);border:1px solid var(--line);border-radius:22px;padding:22px clamp(18px,3vw,30px);margin-bottom:14px;box-shadow:var(--shadow);scroll-margin-top:70px}',
    '.gpd-s>h2{display:flex;align-items:center;gap:10px;margin:0 0 14px;font-size:21px}.gpd-s>h2 span{width:36px;height:36px;border-radius:11px;display:grid;place-items:center;font-size:18px;background:color-mix(in srgb,var(--gold) 14%,var(--surface2))}',
    '.gpd-core{font-size:16.5px;line-height:1.75;margin:0 0 6px;max-width:74ch}.gpd-core b{color:var(--pri)}',
    '.gpd-vn{margin:0;padding:0;list-style:none;display:grid;gap:10px}.gpd-vn li{position:relative;padding:12px 16px 12px 44px;background:var(--surface2);border-radius:14px;line-height:1.65}.gpd-vn li::before{content:"VN";position:absolute;left:12px;top:13px;font-size:10px;font-weight:800;color:#fff;background:#c8372d;border-radius:5px;padding:1px 4px}',
    '.gpd-steps{counter-reset:s;list-style:none;margin:0;padding:0;display:grid;gap:8px}.gpd-steps li{counter-increment:s;position:relative;padding:12px 16px 12px 56px;border:1px solid var(--line);border-radius:14px;line-height:1.6}',
    '.gpd-steps li::before{content:counter(s);position:absolute;left:14px;top:50%;margin-top:-15px;width:30px;height:30px;border-radius:50%;display:grid;place-items:center;font:600 15px/1 Fraunces,Georgia,serif;background:var(--pri);color:#fff}:root[data-theme=dark] .gpd-steps li::before{color:#04201b}',
    '.gpd-steps li:not(:last-child)::after{content:"";position:absolute;left:28px;bottom:-9px;width:2px;height:10px;background:var(--line)}',
    '.gpd-pair{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:14px}.gpd-pa,.gpd-pb{position:relative;padding:14px 16px 12px;border-radius:16px;background:var(--surface2)}.gpd-pa{border-top:3px solid var(--pri)}.gpd-pb{border-top:3px solid var(--gold)}',
    '.gpd-tag{position:absolute;top:10px;right:12px;font:600 12px/1 Fraunces,serif;color:var(--muted)}.gpd-en{font-weight:650;font-size:16px;padding-right:18px}.gpd-vi{color:var(--muted);font-size:14px;margin-top:2px}',
    '.gpd-why{grid-column:1/-1;font-size:14.5px;padding:8px 14px;border-radius:12px;background:color-mix(in srgb,var(--pri) 8%,transparent);color:var(--text)}',
    '.gpd-errs{display:grid;gap:10px}.gpd-err{display:grid;grid-template-columns:1fr 1fr;gap:4px 14px;padding:12px 16px;border:1px solid var(--line);border-radius:14px}',
    '.gpd-bad,.gpd-good{display:flex;gap:8px;align-items:baseline;font-weight:600}.gpd-bad{color:var(--bad);text-decoration:line-through;text-decoration-thickness:1px}.gpd-bad span,.gpd-good span{text-decoration:none;display:inline-block;font-weight:800}.gpd-good{color:var(--go)}',
    '.gpd-ew{grid-column:1/-1;font-size:13.5px;color:var(--muted)}',
    '.gpd-memo{font:500 20px/1.45 Fraunces,Georgia,serif;padding:18px 22px;border-radius:16px;color:#1b1405;background:linear-gradient(135deg,#f6e4b4,#e0c07a)}',
    '.gpd-ex{padding:10px 14px;border-left:3px solid var(--gold);background:var(--surface2);border-radius:0 12px 12px 0;margin-top:8px}',
    '.gpd-q{padding:14px 0;border-bottom:1px dashed var(--line)}.gpd-q:last-of-type{border-bottom:0}.gpd-qq{font-size:16.5px;margin-bottom:10px}',
    '.gpd-qo{display:flex;flex-wrap:wrap;gap:8px}.gpd-qo button{font:inherit;font-weight:600;padding:9px 16px;border-radius:12px;border:1.5px solid var(--line);background:var(--surface2);color:var(--text);cursor:pointer;transition:border-color .15s,transform .1s}',
    '.gpd-qo button:hover:not(:disabled){border-color:var(--pri)}.gpd-qo button:active{transform:scale(.97)}.gpd-qo button:disabled{cursor:default}',
    '.gpd-qo button.right{border-color:var(--go);background:var(--go-soft);color:var(--go)}.gpd-qo button.wrong{border-color:var(--bad);background:var(--bad-soft);color:var(--bad)}',
    '.gsum{display:grid;gap:8px}.gsum-r{display:grid;grid-template-columns:minmax(140px,1fr) 2fr;gap:4px 14px;padding:12px 14px;border:1px solid var(--line);border-radius:14px;background:var(--surface)}.gsum-n{font-weight:800;color:var(--pri);grid-row:span 2}.gsum-f{line-height:1.55}.gsum-e{font-style:italic;color:var(--muted)}.gsum-sub{margin:-4px 0 10px;font-size:13px;color:var(--muted)}@media(max-width:640px){.gsum-r{grid-template-columns:1fr}.gsum-n{grid-row:auto}}',
    '.gpd-q.ok .gpd-qo button.right{animation:lxok .6s}.gpd-q.no .gpd-qo button.wrong{animation:lxno .42s}',
    '.gpd-qw{margin-top:10px;font-size:14.5px;padding:9px 14px;border-radius:12px;background:var(--surface2)}',
    '.gpd-score{margin-top:12px;padding:14px 16px;border-radius:14px;background:color-mix(in srgb,var(--gold) 14%,var(--surface2));display:flex;flex-wrap:wrap;gap:10px;align-items:center}.gpd-score b{font:500 24px/1 Fraunces,serif;color:var(--gold)}',
    '.gpd-next{display:flex;gap:10px;flex-wrap:wrap;justify-content:center;margin:20px 0 8px}',
    /* trục thời gian */
    '.gtl{position:relative;height:112px;margin:18px 4px 4px;user-select:none}',
    '.gtl-axis{position:absolute;left:0;right:0;top:56px;height:2px;background:linear-gradient(90deg,transparent,var(--line) 6%,var(--line) 94%,transparent)}',
    '.gtl-axis::after{content:"";position:absolute;right:0;top:-4px;border:5px solid transparent;border-left-color:var(--muted);opacity:.6}',
    '.gtl-now{position:absolute;top:30px;width:2px;height:54px;margin-left:-1px;background:var(--gold)}.gtl-now span{position:absolute;bottom:-22px;left:50%;transform:translateX(-50%);font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--gold);white-space:nowrap}',
    '.gtl-dot{position:absolute;top:49px;width:16px;height:16px;margin-left:-8px;border-radius:50%;background:var(--pri);box-shadow:0 0 0 5px color-mix(in srgb,var(--pri) 22%,transparent)}',
    '.gtl-sm{position:absolute;top:52px;width:10px;height:10px;margin-left:-5px;border-radius:50%;background:var(--pri);opacity:.85}',
    '.gtl-span{position:absolute;top:50px;height:14px;border-radius:99px;background:linear-gradient(90deg,color-mix(in srgb,var(--pri) 30%,transparent),var(--pri))}',
    '.gtl-wave{position:absolute;top:49px;height:16px;border-radius:99px;background:repeating-linear-gradient(115deg,var(--pri) 0 8px,color-mix(in srgb,var(--pri) 45%,transparent) 8px 16px);background-size:34px 100%;animation:gtlw 1.4s linear infinite}',
    '@keyframes gtlw{to{background-position:34px 0}}',
    '.gtl-l{position:absolute;top:8px;transform:translateX(-50%);font-size:12.5px;font-weight:600;color:var(--text);white-space:nowrap;background:var(--surface);padding:2px 8px;border-radius:8px;border:1px solid var(--line)}.gtl-l.dn{top:80px}',
    '.gtl-ends{position:absolute;left:0;right:0;bottom:-4px;display:flex;justify-content:space-between;font-size:11.5px;color:var(--muted)}',
    '@media(max-width:600px){.gpd-pair,.gpd-err{grid-template-columns:1fr}.gtl-l{font-size:11px;white-space:normal;width:max-content;max-width:46vw;text-align:center}}',
    '.gtip{display:inline-grid;place-items:center;width:26px;height:26px;margin-left:4px;padding:0;border-radius:50%;border:1px solid var(--line);background:var(--surface2);font-size:13px;line-height:1;cursor:pointer;vertical-align:middle;opacity:.75;transition:opacity .15s,border-color .15s}.gtip:hover{opacity:1;border-color:var(--gold)}',
    '.gtip-t{display:inline-block;margin-left:6px;font-size:13px;font-weight:500;color:var(--muted);background:var(--surface2);border-radius:8px;padding:1px 8px;vertical-align:middle}',
    '@media(prefers-reduced-motion:reduce){.gtl-wave{animation:none}}'
  ].join('\n');
  D.head.appendChild(css);
  if (ui.view === 'gm') try { render(); } catch (e) { }
})();
