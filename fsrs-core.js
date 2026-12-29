/* Bộ chuyển đổi FSRS dùng chung cho tiếng Anh và tiếng Trung.
   Toàn bộ việc tính lịch do thư viện ts-fsrs đảm nhiệm (fsrs().repeat). File này chỉ: nạp thư viện, lưu/đọc thẻ, tạo nhãn thời gian. */
(function () {
  'use strict';
  const VERSION = '5.4.1', CDN = 'https://cdn.jsdelivr.net/npm/ts-fsrs@' + VERSION + '/+esm', CDN2 = 'https://unpkg.com/ts-fsrs@' + VERSION + '/dist/index.mjs', DAY = 864e5;
  const SRS = window.SRS = {
    ok: false, err: '', lib: null, f: null, _ok: [], _fail: [],
    params: { request_retention: 0.9, maximum_interval: 36500, enable_fuzz: true, enable_short_term: true, learning_steps: ['1m', '10m'], relearning_steps: ['10m'] },
    onReady(fn) { this.ok ? fn() : this._ok.push(fn); }, onFail(fn) { this.err ? fn() : this._fail.push(fn); }
  };
  /* Lấy từ jsdelivr (sw.js lưu lại để dùng khi mất mạng); jsdelivr hỏng thì lấy bản y hệt ở unpkg. */
  function start(lib) {
    try { SRS.lib = lib; SRS.f = lib.fsrs(SRS.params); SRS.ok = true; SRS._ok.splice(0).forEach(fn => { try { fn(); } catch (e) { console.error(e); } }); }
    catch (e) { fail(e); }
  }
  function fail(e) { SRS.err = 'Không nạp được thư viện ts-fsrs (' + (e && e.message || e) + '). Hãy kiểm tra kết nối mạng rồi tải lại trang.'; SRS._fail.splice(0).forEach(fn => { try { fn(); } catch (x) { } }); }
  import(CDN).catch(() => import(CDN2)).then(start, fail);

  const ms = v => v instanceof Date ? v.getTime() : v;
  /* Lưu thẻ FSRS thành JSON thuần (Date thành mili giây) và đọc lại thành Card đúng kiểu. */
  SRS.ser = card => { const o = {}; Object.keys(card).forEach(k => { o[k] = ms(card[k]); }); return o; };
  SRS.des = o => { const c = Object.assign({}, o); c.due = new Date(o.due); if (o.last_review != null) c.last_review = new Date(o.last_review); else delete c.last_review; return c; };
  const BDAYS = [0, 0, 0, 0, 1, 3, 7, 30], LADDER = [1, 2, 3, 5, 7, 13, 15, 30, 90];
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
  /* v99: từ đang học dở (chưa qua đủ 1m, 10m) mà lần cuối bấm Khó hoặc Nhớ, nay quay lại sau 6 tiếng trở lên → coi như đã nhớ từ lần trước:
     xếp lịch theo ngày (Khó 1d, Nhớ 2d, Dễ 3d), không bắt học lại từ 1m, 6m, 10m. Lần cuối bấm Quên thì vẫn học lại từ đầu. */
  SRS.held = (c, now) => c.state === SRS.lib.State.Learning && !!c.last_review && ms(now) - ms(c.last_review) >= 6 * 36e5 && ms(c.due) - ms(c.last_review) >= 5 * 6e4;
  const promote = c => { const r = Object.assign({}, c); r.state = SRS.lib.State.Review; r.stability = Math.max(1, c.stability || 0); r.difficulty = c.difficulty || 5; r.learning_steps = 0; r.scheduled_days = 1; return r; };
  SRS.preview = (s, now) => {
    now = now || new Date(); const L = SRS.lib, src0 = SRS.cardOf(s, now), held = SRS.held(src0, now), src = held ? promote(src0) : src0, rec = SRS.f.repeat(src, now), R = L.Rating, out = {};
    if (held) rec[R.Again] = SRS.f.repeat(src0, now)[R.Again]; /* bấm Quên: vẫn là từ chưa nhớ */
    [R.Again, R.Hard, R.Good, R.Easy].forEach(r => { const x = rec[r]; out[r] = { card: x.card, log: x.log }; });
    /* Khoảng ôn theo bậc thang cố định (thay cho khoảng FSRS tăng quá nhanh): 1 → 2 → 3 → 5 → 7 → 13 → 15 ngày → 1 tháng → 3 tháng.
       Good lên 1 bậc, Easy lên 2 bậc, Hard lùi 1 bậc. Thẻ đang học (1m, 10m) vẫn theo các bước học. */
    const rv = c => c.state === L.State.Review, bump = (c, d) => { c.due = new Date(now.getTime() + d * DAY); c.scheduled_days = d; };
    const prev = src.state === L.State.Review ? (src.scheduled_days || 0) : 0;
    let cur = -1; LADDER.forEach((d, i) => { if (prev >= d) cur = i; });
    /* v92: thẻ chưa có dấu s.lv còn giữ khoảng cách phình to của thuật toán cũ → chỉ tính tối đa bậc 3 ngày, rồi leo dần từng bậc. */
    if (!s.lv) cur = Math.min(cur, 2);
    const step = k => LADDER[Math.min(LADDER.length - 1, Math.max(0, k))];
    if (rv(out[R.Hard].card)) bump(out[R.Hard].card, step(cur - 1));
    if (rv(out[R.Good].card)) bump(out[R.Good].card, step(cur + 1));
    if (rv(out[R.Easy].card)) bump(out[R.Easy].card, step(cur + 2));
    [R.Again, R.Hard, R.Good, R.Easy].forEach(r => { out[r].label = SRS.label(out[r].card, now); });
    return { now: now.getTime(), rec: out };
  };
  SRS.legacy = c => { const S = SRS.lib.State; return c.state === S.New ? 0 : c.state === S.Relearning ? 1 : c.state === S.Learning ? (c.learning_steps >= 1 ? 3 : 2) : (c.scheduled_days < 3 ? 4 : c.scheduled_days < 7 ? 5 : c.scheduled_days < 30 ? 6 : 7); };
  /* Áp dụng đúng lịch của nút đã bấm (lấy từ bản tính trước p), không tính lại. */
  SRS.apply = (s, p, rating) => { const c = p.rec[rating].card; s.lv = 1; s.f = SRS.ser(c); s.due = c.due.getTime(); s.b = SRS.legacy(c); return c; };
  /* v117: mức độ nhớ hiện tại của một từ (0 đến 1), theo đường cong quên của FSRS. Chưa học = 0. Vừa nhớ xong = 1, đến đúng ngày hẹn còn 0,9, để lâu thì giảm dần.
     Khoảng ôn càng dài (nhớ càng chắc) thì giảm càng chậm. Từ đang học dở, chưa thuộc thì chỉ tính một nửa. */
  SRS.mem = (s, now) => {
    if (!s) return 0; now = now || Date.now(); const f = s.f; let last, I, half = 1;
    if (f) { if (!f.state || !f.last_review) return 0; last = ms(f.last_review); I = f.scheduled_days || 1; if (f.state !== 2) { half = .5; I = 1; } }
    else { if (!(s.b > 0)) return 0; I = BDAYS[s.b] || 1; last = (s.due || now) - I * DAY; if (!BDAYS[s.b]) half = .5; }
    return half * Math.pow(1 + 19 / 81 * Math.max(0, now - last) / DAY / Math.max(1, I), -.5);
  };
  SRS.isLearning = s =>
 { if (!SRS.ok || !s.f) return false; const S = SRS.lib.State; return s.f.state === S.Learning || s.f.state === S.Relearning; };
  SRS.isReview = s => !!(SRS.ok && s.f && s.f.state === SRS.lib.State.Review);
})();