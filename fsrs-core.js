/* Bộ chuyển đổi FSRS dùng chung cho tiếng Anh và tiếng Trung.
   Toàn bộ việc tính lịch do thư viện ts-fsrs đảm nhiệm (fsrs().repeat). File này chỉ: nạp thư viện, lưu/đọc thẻ, tạo nhãn thời gian. */
(function () {
  'use strict';
  const VERSION = '5.4.1', CDN = 'https://cdn.jsdelivr.net/npm/ts-fsrs@' + VERSION + '/+esm', DAY = 864e5;
  const SRS = window.SRS = {
    ok: false, err: '', lib: null, f: null, _ok: [], _fail: [],
    params: { request_retention: 0.9, maximum_interval: 36500, enable_fuzz: true, enable_short_term: true, learning_steps: ['1m', '10m'], relearning_steps: ['10m'] },
    onReady(fn) { this.ok ? fn() : this._ok.push(fn); }, onFail(fn) { this.err ? fn() : this._fail.push(fn); }
  };
  /* Ưu tiên file cục bộ ts-fsrs.mjs (dùng offline), nếu không có thì lấy từ CDN. */
  function start(lib) {
    try { SRS.lib = lib; SRS.f = lib.fsrs(SRS.params); SRS.ok = true; SRS._ok.splice(0).forEach(fn => { try { fn(); } catch (e) { console.error(e); } }); }
    catch (e) { fail(e); }
  }
  function fail(e) { SRS.err = 'Không nạp được thư viện ts-fsrs (' + (e && e.message || e) + '). Hãy kiểm tra kết nối mạng rồi tải lại trang.'; SRS._fail.splice(0).forEach(fn => { try { fn(); } catch (x) { } }); }
  import('./ts-fsrs.mjs').catch(() => import(CDN)).then(start, fail);

  const ms = v => v instanceof Date ? v.getTime() : v;
  /* Lưu thẻ FSRS thành JSON thuần (Date thành mili giây) và đọc lại thành Card đúng kiểu. */
  SRS.ser = card => { const o = {}; Object.keys(card).forEach(k => { o[k] = ms(card[k]); }); return o; };
  SRS.des = o => { const c = Object.assign({}, o); c.due = new Date(o.due); if (o.last_review != null) c.last_review = new Date(o.last_review); else delete c.last_review; return c; };
  const BDAYS = [0, 0, 0, 0, 1, 3, 7, 30];
  /* Chuyển thẻ cũ (hệ 7 mốc) sang FSRS: thẻ đã tốt nghiệp thành Review với stability bằng khoảng cách ôn cũ; thẻ đang học cũ thành thẻ mới. */
  SRS.migrate = (s, days) => {
    if (!SRS.ok || s.f || !s.b) return false; const L = SRS.lib; days = days || BDAYS[s.b] || 0;
    if (days >= 1) {
      const due = typeof s.due === 'number' && s.due ? s.due : Date.now(), c = L.createEmptyCard(new Date(due - days * DAY));
      c.state = L.State.Review; c.stability = days; c.difficulty = 5; c.reps = s.reps || 1; c.lapses = s.lapses || 0; c.scheduled_days = days; c.elapsed_days = 0; c.learning_steps = 0; c.last_review = new Date(due - days * DAY); c.due = new Date(due);
      s.f = SRS.ser(c); s.b = SRS.legacy(c); s.due = due;
    } else { s.b = 0; s.due = null; }
    return true;
  };
  SRS.cardOf = (s, now) => { if (!s.f && s.b > 0) SRS.migrate(s); return s.f ? SRS.des(s.f) : SRS.lib.createEmptyCard(now); };
  /* Nhãn thời gian: <1m, <6m, 10m, 6h, 1d, 5d, 30d, 3.5mo... (có dấu < cho thẻ đang học vì giờ chính xác phụ thuộc lúc học). */
  SRS.label = (card, now) => {
    const t = ms(card.due) - ms(now), m = t / 60000, S = SRS.lib.State, learning = card.state === S.Learning || card.state === S.Relearning;
    if (learning && m < 60) return '<' + Math.max(1, Math.ceil(m - 1e-9)) + 'm';
    if (m < 60) return Math.max(1, Math.round(m)) + 'm';
    if (m < 1440) return Math.round(m / 60) + 'h';
    const d = t / DAY; if (d < 100) return Math.round(d) + 'd';
    if (d < 365) return (Math.round(d / 3) / 10) + 'mo';
    return (Math.round(d / 36.5) / 10) + 'y';
  };
  /* Tính trước cả 4 lịch (Again, Hard, Good, Easy) từ MỘT bản sao của thẻ; không động vào dữ liệu đã lưu. */
  SRS.preview = (s, now) => {
    now = now || new Date(); const L = SRS.lib, rec = SRS.f.repeat(SRS.cardOf(s, now), now), R = L.Rating, out = {};
    [R.Again, R.Hard, R.Good, R.Easy].forEach(r => { const x = rec[r]; out[r] = { card: x.card, log: x.log }; });
    /* Giống Anki: với các lịch tính theo ngày, luôn có Hard < Good < Easy (FSRS có thể làm tròn Good và Easy ra cùng 1d khi thẻ còn mới). */
    const rv = c => c.state === L.State.Review, dOf = c => Math.max(1, Math.round((ms(c.due) - now.getTime()) / DAY)), bump = (c, d) => { c.due = new Date(now.getTime() + d * DAY); c.scheduled_days = d; };
    const H = out[R.Hard].card, G = out[R.Good].card, E = out[R.Easy].card;
    if (rv(H) && rv(G) && dOf(G) <= dOf(H)) bump(G, dOf(H) + 1);
    if (rv(G) && rv(E) && dOf(E) <= dOf(G)) bump(E, dOf(G) + 1);
    [R.Again, R.Hard, R.Good, R.Easy].forEach(r => { out[r].label = SRS.label(out[r].card, now); });
    return { now: now.getTime(), rec: out };
  };
  SRS.legacy = c => { const S = SRS.lib.State; return c.state === S.New ? 0 : c.state === S.Relearning ? 1 : c.state === S.Learning ? (c.learning_steps >= 1 ? 3 : 2) : (c.scheduled_days < 3 ? 4 : c.scheduled_days < 7 ? 5 : c.scheduled_days < 30 ? 6 : 7); };
  /* Áp dụng đúng lịch của nút đã bấm (lấy từ bản tính trước p), không tính lại. */
  SRS.apply = (s, p, rating) => { const c = p.rec[rating].card; s.f = SRS.ser(c); s.due = c.due.getTime(); s.b = SRS.legacy(c); return c; };
  SRS.isLearning = s => { if (!SRS.ok || !s.f) return false; const S = SRS.lib.State; return s.f.state === S.Learning || s.f.state === S.Relearning; };
  SRS.isReview = s => !!(SRS.ok && s.f && s.f.state === SRS.lib.State.Review);
})();