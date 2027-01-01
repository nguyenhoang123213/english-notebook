'use strict';
/* gm-kind.js (v97): chia bài tập ngữ pháp theo DẠNG BÀI, không theo độ khó. Nạp SAU gmfix.js, TRƯỚC gm-tap.js.
   - Mỗi câu được xếp dạng theo kiểu câu gốc (điền, chia từ, sửa lỗi…). Bài trộn nhiều dạng được tách: câu lẻ gom thành bài cùng dạng.
   - Bài gốc giữ nguyên số thứ tự nên điểm cũ còn nguyên; bài gom thêm có khoá riêng (key) và thừa hưởng điểm bài gốc. */
(function () {
  var KIND = window.GM_KIND = [
    ['dien', '✏️', 'Điền từ vào câu'], ['chia', '🔤', 'Chia dạng đúng của từ'], ['doan', '📄', 'Điền vào đoạn văn'], ['chon', '🔘', 'Chọn đáp án đúng'], ['noi', '🔗', 'Nối cột'],
    ['xep', '🧩', 'Sắp xếp thành câu'], ['sua', '🛠', 'Sửa lỗi sai'], ['lai', '♻️', 'Viết lại câu'], ['gop', '🔀', 'Gộp câu'], ['viet', '✍️', 'Viết câu ngắn'], ['doc', '📖', 'Đọc hiểu'], ['nghe', '🎧', 'Nghe và chép']];
  var INS = { dien: 'Điền từ thích hợp vào chỗ trống.', chia: 'Điền dạng đúng của từ vào chỗ trống.', chon: 'Chọn đáp án đúng cho mỗi câu.', xep: 'Sắp xếp các từ thành câu hoàn chỉnh.', sua: 'Mỗi câu có một lỗi sai. Tìm và sửa lại cho đúng.', lai: 'Viết lại câu sao cho nghĩa không đổi.', viet: 'Viết câu theo yêu cầu.' };
  var bare = function (t) { return String(t || '').replace(/^(Bài|Bộ)\s*\d+\s*[:–-]\s*/i, ''); };
  function clean(t) {
    t = bare(t).replace(/\s*\((cơ bản|bổ sung|tự gõ đáp án|tự gõ|gõ|nâng cao)\)/gi, '').replace(/^(Thử thách|Vận dụng)( nâng cao| cao)?:\s*/i, '')
      .replace(/\s*:\s*nâng cao$/i, '').replace(/^Gộp câu (cơ bản|nâng dần|dài|theo cấp độ)\s*:/i, 'Gộp câu:').trim();
    return t.charAt(0).toUpperCase() + t.slice(1);
  }
  function kindOf(q, s) {
    if (s.kd) return s.kd; /* v140: bài soạn trong gm-add*.js ghi sẵn dạng */
    var t = bare(s.title), many = (s.items || []).length;
    if (q.ls || q.au || q.t === 'dict') return 'nghe';
    if (/^Đọc và điền/i.test(t)) return 'doan';
    if (q.t === 'fix' || q.t === 'fx') return 'sua';
    if (/^(Sửa|Tìm lỗi|Tìm và sửa|Vận dụng)/i.test(t) && (q.t === 'mcq' || q.t === 'fill')) return 'sua';
    if (q.rd) return 'doc'; if (q.t === 'match') return 'noi'; if (q.t === 'order') return 'xep'; if (q.t === 'comb') return 'gop'; if (q.t === 'rew') return 'lai';
    if (q.t === 'cz') return many >= 4 ? 'dien' : 'doan';
    if (q.t === 'short') return /viết lại|thử thách|rút gọn/i.test(t) ? 'lai' : 'viet';
    if (q.ctx) return 'doan';
    if (q.t === 'mcq') return 'chon';
    if (/^(Viết lại|Hoàn thành câu thứ hai|Thay từ)/i.test(t)) return 'lai'; if (/^Viết/i.test(t)) return 'viet';
    if (/dạng đúng|chia (động )?từ|chia động|chia dạng|dạng động từ|điền động từ|điền thì/i.test(t)) return 'chia';
    var br = s.items.filter(function (x) { return x.t === 'fill'; }), n = br.filter(function (x) { return /_\s*\(\s*(not |also |just |already |never |ever )?[a-z][a-z' /,-]*\)/i.test(x.q || ''); }).length;
    return n > br.length / 2 ? 'chia' : 'dien';
  }
  function split(g, sets) {
    var pool = {}, out = sets.map(function (s, i) {
      var c = {}, ks = (s.items || []).map(function (q) { var k = kindOf(q, s); c[k] = (c[k] || 0) + 1; return k; });
      var L = Object.keys(c).sort(function (a, b) { return c[b] - c[a]; }), main = L[0], mixed = L.length > 1;
      /* dạng chính phải chiếm từ 60% số câu; ít hơn thì tách hết */
      if (mixed && c[main] < 0.6 * ks.length) main = '';
      if (mixed) s.items.forEach(function (q, j) { if (ks[j] !== main) (pool[ks[j]] = pool[ks[j]] || []).push({ q: q, from: i, bx: s.bx }); });
      return Object.assign({}, s, { title: mixed ? clean(s.title).replace(/^Sửa lỗi và viết lại/, 'Sửa lỗi sai') : clean(s.title), kind: main || '-', items: mixed ? s.items.filter(function (q, j) { return ks[j] === main; }) : s.items || [], ins: mixed && INS[main] ? INS[main] : s.ins });
    });
    KIND.forEach(function (K) {
      var P = pool[K[0]]; if (!P) return;
      if (P.length < 3) { /* lẻ 1-2 câu: gộp vào bài cùng dạng gần nhất, khỏi thành một bài riêng quá ngắn */
        var same = out.filter(function (s) { return s.kind === K[0] && !s.key && s.items.length > 3 && s.items.length < 11 && !s.items[0].ctx; }), to = same.filter(function (s) { return s.items[0].t === P[0].q.t; }).pop() || same.pop();
        if (to) { to.items = to.items.concat(P.map(function (x) { return x.q; })); return; }
      }
      var n = Math.max(1, Math.round(P.length / 8)), sz = Math.ceil(P.length / n);
      for (var a = 0, p = 0; a < P.length; a += sz, p++) {
        var part = P.slice(a, a + sz), from = part.map(function (x) { return x.from; }).filter(function (x, i, A) { return A.indexOf(x) === i; });
        out.push({ title: 'Luyện tổng hợp', kind: K[0], key: K[0] + p, from: from, ins: INS[K[0]] || '', items: part.map(function (x) { return x.bx && !x.q.bx ? Object.assign({}, x.q, { bx: x.bx }) : x.q; }) });
      }
    });
    return out;
  }
  var base = window.gmFixSets || function (g, s) { return s; }, cache = {};
  window.gmFixSets = function (g, sets) {
    var s = base(g, sets), c = cache[g.id]; if (c && c.src === g.sets && c.n === s.length) return c.out;
    var out = split(g, s), cnt = {}, no = {}; /* v128: bài trùng tên thì đánh số để dễ nhớ đã làm bài nào */
    out.forEach(function (x) { if (x.items && x.items.length) cnt[x.title] = (cnt[x.title] || 0) + 1; });
    out = out.map(function (x) { if (!(cnt[x.title] > 1) || !x.items.length) return x; no[x.title] = (no[x.title] || 0) + 1; return Object.assign({}, x, { title: x.title + ' ' + no[x.title] }); }); cache[g.id] = { src: g.sets, n: s.length, out: out }; return out;
  };
  window.gmAll = function (g) { return window.gmFixSets(g, (g.sets || []).concat((window.GMX && window.GMX[g.id]) || [])); };
  window.gmKey = function (s, i) { return s.key || i; };
  /* Điểm từng bài. Lần đầu sau khi chia lại: bài gom nhận điểm trung bình của các bài gốc nếu đã làm hết các bài đó. */
  window.gmRes = function (g) {
    var A = gmAll(g), all = S.gmRes = S.gmRes || {}, mark = S.gmKd = S.gmKd || {}, R = all[g.id];
    if (R && !mark[g.id]) {
      mark[g.id] = 1;
      A.forEach(function (s) { if (s.key && R[s.key] == null && s.from.every(function (i) { return R[i] != null; })) R[s.key] = Math.round(s.from.reduce(function (a, i) { return a + R[i]; }, 0) / s.from.length); });
    }
    return R || {};
  };
  window.gmStat = function (g) {
    var R = gmRes(g), v = [], n = 0; gmAll(g).forEach(function (s, i) { if (!s.items.length) return; n++; var r = R[gmKey(s, i)]; if (r != null) v.push(+r || 0); });
    return { n: n, done: v.length, avg: v.length ? Math.round(v.reduce(function (a, b) { return a + b; }, 0) / v.length) : 0 };
  };
})();
