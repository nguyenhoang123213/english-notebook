'use strict';
/* tidy.js (v131): sắp xếp lại cho gọn, dùng chung web Anh và web Trung. Chỉ đổi chỗ và cách bày, không bỏ chức năng nào.
   1. Thẻ từ của chủ đề nào thì linh vật của chủ đề đó đứng trên thẻ.
   2. Điện thoại: đầu trang có nút quay về và tên màn đang mở (BACK.up trong back.js quyết định về đâu).
   3. Tổng quan và Chủ đề: chia khối "Hôm nay", "Số liệu", "Cài đặt"; hai khối sau gập lại.
   4. Web Trung có thanh dưới và menu ô vuông giống web Anh.
   Nạp SAU CÙNG, sau back.js. Phần nhìn nằm trong tidy.css. */
(function () {
  if (typeof ui === 'undefined' || typeof render !== 'function') return;
  const D = document, app = D.getElementById('app'), B = D.body, ZH = !D.getElementById('nav'), HOME = ZH ? 'home' : 'dash'; if (!app) return;
  const $ = (s, r) => (r || app).querySelector(s), top = $('.tn-top', D);
  const el = (t, c, h) => { const x = D.createElement(t); x.className = c; if (h) x.innerHTML = h; return x; };

  /* ---------- 1. linh vật trên thẻ ---------- */
  function cardTopic() {
    if (ui.view !== 'cards') return '';
    if (ZH) { const c = ui.cs; return c ? String(c.cur || '').split('|')[0] || c.lid || c.plid || '' : ''; }
    const c = ui.cs, k = c && c.queue && c.queue[c.i], p = ui.pr && ui.pr.pool && ui.pr.pool[0], t = k && (k.tp || k.t) || !c && p && p.t;
    return t ? t.id : ui.tid || '';
  }
  function mascot() {
    const f = $('.flash,.fc'); if (!f || !window.ZART || f.querySelector('.td-m')) return;
    const id = cardTopic(); if (!id || !ZART.info(id).tp) return;
    f.classList.add('td-has'); const m = el('div', 'td-m', ZART.svg(id)); m.setAttribute('aria-hidden', 'true'); m.dataset.id = id; f.insertBefore(m, f.firstChild);
  }

  /* ---------- 2. nút quay về ---------- */
  let bk, ttl;
  if (top) {
    bk = el('button', 'td-bk', '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>'); bk.type = 'button'; bk.setAttribute('aria-label', 'Quay về');
    ttl = el('b', 'td-tt'); top.insertBefore(ttl, top.firstChild); top.insertBefore(bk, ttl);
    bk.onclick = () => { if (window.BACK && BACK.up) BACK.up(); };
  }
  const NM = ZH ? { trail: 'Con đường bài học', vx: 'Bài tập từ vựng', match: 'Tìm cặp', listen: 'Nghe nhanh', read: 'Bài đọc', game: 'Trò chơi', list: 'Danh sách từ', write: 'Viết chữ Hán', ex: 'Bài tập ngữ pháp', ggame: 'Trò chơi ngữ pháp', cards: 'Flashcards', me: 'Trang cá nhân' } : { trail: 'Con đường bài học', me: 'Trang cá nhân' };
  const SEC = { cards: 'Bài tập', read: 'Bài đọc', game: 'Trò chơi' };
  function title() {
    if (ui.view === 'trail' && ui.tr && ui.tr.i != null) return 'Bài ' + (ui.tr.i + 1);
    if (ui.view === 'tp' && ui.tp) return SEC[ui.tp.sec] || 'Luyện tập';
    if (ui.view === 'cards' && (ZH ? ui.cs && ui.cs.started : ui.cs || ui.pr)) return 'Học thẻ';
    if (NM[ui.view]) return NM[ui.view];
    const b = D.querySelector(ZH ? '#tabs [data-go="' + ui.view + '"]' : '#nav [data-v="' + ui.view + '"]'); if (!b) return '';
    const c = b.cloneNode(true); c.querySelectorAll('.ni,.badge').forEach(x => x.remove()); return c.textContent.replace(/^[^\p{L}\d]+/u, '').trim();
  }
  function head() { const sub = ui.view !== HOME; B.classList.toggle('td-sub', sub); B.classList.toggle('td-list', ui.view === 'cards' && !(ui.cs && ui.cs.started)); if (ttl) { const t = sub ? title() : ''; if (ttl.textContent !== t) ttl.textContent = t; } }

  /* ---------- 2b. v137: bấm một chức năng trên menu thì luôn về trang chính của chức năng đó ----------
     Chỉ đóng màn con đang mở, không xóa tiến độ đã lưu. Bài Writing, Speaking đang làm dở thì giữ nguyên bài. Thanh dưới trên điện thoại bấm hộ nút menu nên cũng theo luật này. */
  const quiet = a => { if (typeof ACT !== 'undefined' && ACT[a]) ACT[a](); };
  const ROOT = {
    gm: () => { if (ui.gm) Object.assign(ui.gm, { id: null, tab: 'theory', set: -1, ans: {}, chk: false, mix: null, pk: {}, hn: {}, aiX: {} }); },
    cards: () => { ui.cs = null; ui.pr = null; },
    news: () => { if (ui.nw) { ui.nw.id = null; ui.nw.paste = false; } },
    lt: () => { if (ui.lt && ui.lt.id) quiet('ltBack'); },
    shadow: () => { if (ui.sp && ui.sp.id) quiet('spBack'); },
    talk: () => { if (window.TALK && TALK.home) TALK.home(); },
    journal: () => { if (ui.jr) ui.jr.open = null; },
    mt: () => { const m = window.MT; if (m && m.sess && m.sess.done) m.sess = null; },
    iw: () => { const w = window.WUI, k = window.IKS && IKS.w, on = window.MT && MT.sess && !MT.sess.done; if (w) { w.tab = 'do'; w.pane = 'main'; w.side = false; } if (k && !on && !k.busy && (k.res || !String(k.text || '').trim())) Object.assign(k, { title: '', prompt: '', img: '', data: '', sample: null, text: '', t0: 0, res: null, err: '' }); },
    is: () => { const s = window.IKS && IKS.s; if (s && !s.busy && !s.rec && (s.res || !(s.ans || []).some(x => String(x || '').trim()))) Object.assign(s, { set: null, i: 0, ans: [], res: null, err: '' }); }
  };
  D.addEventListener('click', e => { const b = e.target.closest && e.target.closest(ZH ? '#tabs [data-go]' : '#nav [data-act="go"]'); if (!b) return; const f = ROOT[b.dataset.go || b.dataset.v]; if (f && !(ZH && /^(gm|news|lt|shadow|iw|is|mt|journal)$/.test(b.dataset.go))) try { f(); } catch (x) { console.error(x); } }, true);

  /* ---------- 3. chia khối ---------- */
  const op = ui.tdo = ui.tdo || {};
  const fold = (k, t, note) => { const d = el('details', 'td-f', '<summary><b>' + t + '</b><small>' + note + '</small></summary>'); d.dataset.k = k; d.open = !!op[k]; d.addEventListener('toggle', () => { op[k] = d.open; }); return d; };
  const put = (box, list) => list.forEach(x => { if (x && x.parentNode !== box) box.appendChild(x); });
  const kids = s => [...app.children].filter(x => x.matches(s));
  function lay() {
    const v = ui.view;
    if (!ZH && v === 'dash') {
      const h = kids('h1')[0]; if (!h && !$('.td-day')) return;
      if (h) {
        const P = kids('.panel'), G = kids('.grid'), goal = P.find(x => x.querySelector('[data-ipg]')), rec = P.find(x => x.querySelector('[data-act="ipRec"]:not([data-to=path])') || /Hôm nay nên làm gì/.test(x.textContent));
        const day = el('section', 'td-day', '<h2>Hôm nay</h2>'), st = fold('st', '📊 Số liệu học tập', 'Từ đã học, ngữ pháp, 14 ngày gần đây'), se = fold('se', '⚙️ Cài đặt', 'Đồng bộ hai máy, giao diện, mục tiêu IELTS');
        const sy = kids('.sybox'), up = window.SYNC && SYNC.need(); /* chưa nhập mã hoặc đang lỗi thì đưa lên cho dễ thấy */
        put(day, (up ? sy : []).concat(kids('.msn'), rec)); put(se, (up ? [] : sy).concat(goal)); put(st, [h].concat(kids('p'), G, P.filter(x => x !== goal && x !== rec)));
        app.append(day, st, se);
      }
    } else if (ZH && v === 'home') {
      const f = kids('details.fold')[0];
      if (f && !$('.td-day')) {
        const day = el('section', 'td-day', '<h2>Hôm nay</h2>'), st = fold('st', '📊 Tiến độ', 'Số từ mới, đang học, cần ôn, đã nhớ'), h = kids('h2')[0];
        put(day, kids('.msn')); put(st, kids('.grid').slice(0, 1).concat(kids('.row').slice(0, 1))); if (h && /Tiến độ/.test(h.textContent)) h.remove();
        const s = f.querySelector('summary'); s.innerHTML = '<b>⚙️ Cài đặt</b><small>Đồng bộ hai máy, giao diện, giọng đọc, sao lưu</small>'; f.classList.add('td-f'); f.dataset.k = 'se'; f.open = !!op.se; f.addEventListener('toggle', () => { op.se = f.open; });
        const sy = kids('.sybox')[0]; if (sy) { if (window.SYNC && SYNC.need()) day.querySelector('h2').after(sy); else s.after(sy); }
        const l = kids('h2')[0]; app.insertBefore(day, l || f); app.insertBefore(st, f);
      }
    } else if (!ZH && v === 'home') {
      const g = kids('h2.fc-h'); if (!g.length || $('.td-hd')) return;
      const hd = el('div', 'td-hd', '<h1>Chủ đề từ vựng</h1><p>Chạm một chủ đề để xem các bài, học từ và làm bài tập.</p><div class="td-ch">' + g.map((x, i) => '<button type="button" data-td="to" data-i="' + i + '"></button>').join('') + '</div>');
      g.forEach((x, i) => { hd.querySelector('[data-i="' + i + '"]').textContent = x.textContent.trim(); });
      const st = fold('hs', '📊 Hôm nay của bạn', 'Nhiệm vụ, thẻ đến hạn, chuỗi ngày'), se = fold('hi', '⚙️ Nhập từ và sao lưu', 'Thêm từ của riêng bạn, giọng đọc, sao lưu');
      put(st, kids('.hero,.msn,.grid')); put(se, kids('.panel')); g[0].before(hd); app.append(st, se);
    }
    /* phần do tệp khác chèn vào sau một nhịp */
    const day = $('.td-day'), z = kids('.zhc')[0], w = $('.lxb .wn-sw'), se = $('.td-f[data-k=se]');
    if (day && z) day.appendChild(z);
    if (se && w) se.querySelector('summary').after(w);
  }

  /* ---------- 4. thanh dưới và menu của web Trung ---------- */
  if (ZH) {
    const I = (window.TOON || {}).icon || {}, pen = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4 16.500L15.500 5l3.500 3.500L7.500 20H4zM17 3.500l1.200-1.200a1.500 1.500 0 0 1 2.100 0l1.400 1.400a1.500 1.500 0 0 1 0 2.100L20.500 7z"/></svg>';
    const PRI = [['home', I.dash, 'Tổng quan'], ['lesson', I.home, 'Buổi học'], ['cards', I.cards, 'Từ vựng'], ['grammar', pen, 'Ngữ pháp']];
    const GR = [['Học', [['home', '🏠', 'Tổng quan'], ['lesson', '📘', 'Buổi học'], ['cards', '📚', 'Từ vựng'], ['text', '📖', 'Bài khóa'], ['grammar', '🧩', 'Ngữ pháp']]], ['Luyện tập', [['talk', '💬', 'Nói với AI'], ['ai', '🤖', 'Trợ lý AI'], ['enb', '📒', 'Sổ lỗi']]], ['Của tôi', [...(window.ACC && ACC.ui() ? [['@acc', '👤', 'Tài khoản']] : []), ['zoo', '🦁', 'Vườn thú'], ['me', '🙂', 'Trang cá nhân']]], ['Công cụ', [['@sc', '🎨', 'Đổi cảnh'], ['@th', '🌓', 'Sáng / tối'], ['@eco', '🏡', 'Trang chủ chung']]]];
    const bar = el('nav', 'td-bar'), sc = el('div', ''), dr = el('div', 'td-dr'); bar.id = 'mbar'; sc.id = 'scrim'; dr.id = 'tdmenu'; bar.setAttribute('aria-label', 'Điều hướng nhanh'); dr.setAttribute('aria-label', 'Menu'); B.append(sc, dr, bar);
    const tabs = D.getElementById('tabs'), open = on => { B.classList.toggle('navopen', on); draw(); };
    const draw = () => {
      const b = tabs.querySelector('button.on'), cur = b ? b.dataset.go : '', on = B.classList.contains('navopen');
      bar.innerHTML = PRI.map(p => `<button type="button" data-b="${p[0]}" class="${!on && cur === p[0] ? 'on' : ''}"><span>${p[1] || ''}</span>${p[2]}</button>`).join('') + `<button type="button" data-b="" class="${on ? 'on' : ''}" aria-expanded="${on}"><span>${I.menu || '☰'}</span>Menu</button>`;
      dr.innerHTML = GR.map(g => `<div class="navgroup">${g[0]}</div>` + g[1].map(x => `<button type="button" data-b="${x[0]}" class="${cur === x[0] ? 'on' : ''}"><span class="ni">${x[1]}</span>${x[2]}</button>`).join('')).join('');
    };
    const pick = e => {
      const b = e.target.closest('button'); if (!b) return; const k = b.dataset.b;
      if (!k) return open(!B.classList.contains('navopen'));
      open(false); if (k === '@th') D.getElementById('th').click(); else if (k === '@sc') WINTER.pick(); else if (k === '@acc') ACC.open(); else if (k === '@eco') location.href = 'index.html'; else { const t = tabs.querySelector('[data-go="' + k + '"]'); if (t) t.click(); scrollTo(0, 0); }
    };
    bar.addEventListener('click', pick); dr.addEventListener('click', pick); sc.addEventListener('click', () => open(false));
    addEventListener('keydown', e => { if (e.key === 'Escape' && B.classList.contains('navopen')) open(false); });
    new MutationObserver(draw).observe(tabs, { childList: true }); draw();
  }

  D.addEventListener('click', e => {
    const b = e.target.closest && e.target.closest('[data-td]'); if (!b) return; const a = b.dataset.td;
    if (a === 'to') { const h = app.querySelectorAll('h2.fc-h')[+b.dataset.i]; if (h) h.scrollIntoView({ block: 'start', behavior: 'smooth' }); }
    else if (a === 'voice' || a === 'chat') { const x = D.getElementById(a === 'voice' ? 'vbub' : 'cbub'); if (x) setTimeout(() => x.click(), 30); }
    else if (a === 'sc') { const s = D.getElementById('scrim'); if (B.classList.contains('navopen') && s) s.click(); WINTER.pick(); }
    else if (a === 'acc') ACC.open();
    else if (a === 'eco') location.href = 'index.html';
  });

  let raf = 0; const all = () => { head(); lay(); mascot(); if (!raf) raf = requestAnimationFrame(() => { raf = 0; lay(); }); };
  new MutationObserver(all).observe(app, { childList: true }); all();
})();
