/* gm-tap.js (v90): bài tập ngữ pháp kiểu "chạm để chọn", hạn chế gõ tay.
   - Điền từ (fill, short ngắn, ô trống gõ trong đoạn văn) → chọn 1 trong 4 đáp án.
   - Sửa phần gạch chân (fx) → chọn cách sửa đúng.
   - Viết câu (gộp câu, viết lại, sửa câu, viết ngắn dài, nghe chép) → xếp các ô từ thành câu.
   Đáp án nhiễu: ưu tiên danh sách soạn tay q.op / b.op (v91), rồi dạng khác của động từ gợi ý, hộp từ, đáp án các câu khác cùng bài, rồi cùng chủ điểm.
   Bật "⌨️ Gõ tay" trong trang bài tập để quay lại kiểu gõ. Kết quả xáo trộn cố định cho mỗi câu. */
(function () {
  var base = window.gmFixSets || function (g, s) { return s; };
  var cache = {};
  function on() { try { return localStorage.getItem('gm.type') !== '1'; } catch (e) { return true; } }
  function nt(t) { return String(t || '').toLowerCase().replace(/[’‘`]/g, "'").replace(/[.,!?;:"“”]/g, ' ').replace(/\s+/g, ' ').trim(); }
  function hsh(s) { var h = 2166136261 >>> 0; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; } return h; }
  function shuf(arr, seed) { var a = arr.slice(), x = seed || 1; for (var i = a.length - 1; i > 0; i--) { x = (Math.imul(x, 1103515245) + 12345) >>> 0; var j = x % (i + 1), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function wc(s) { return String(s).trim().split(/\s+/).length; }
  function ing(v) { if (/ie$/.test(v)) return v.slice(0, -2) + 'ying'; if (/[^e]e$/.test(v) && v !== 'be') return v.slice(0, -1) + 'ing'; if (/^(stop|run|swim|sit|get|put|shop|plan|begin|cut|set|travel)$/.test(v)) return v + v.slice(-1) + 'ing'; return v + 'ing'; }
  var IRR = { draw: 'drew', know: 'knew', take: 'took', go: 'went', see: 'saw', eat: 'ate', write: 'wrote', buy: 'bought', make: 'made', get: 'got', give: 'gave', come: 'came', run: 'ran', swim: 'swam', sing: 'sang', begin: 'began', speak: 'spoke', break: 'broke', choose: 'chose', drive: 'drove', fly: 'flew', find: 'found', think: 'thought', tell: 'told', say: 'said', leave: 'left', meet: 'met', pay: 'paid', read: 'read', sleep: 'slept', sit: 'sat', stand: 'stood', teach: 'taught', win: 'won', wear: 'wore', forget: 'forgot', lose: 'lost', send: 'sent', spend: 'spent', build: 'built', feel: 'felt', keep: 'kept', hear: 'heard', catch: 'caught', bring: 'brought', fall: 'fell', grow: 'grew', hold: 'held', do: 'did', have: 'had', be: 'was', put: 'put', cut: 'cut', let: 'let', set: 'set', shut: 'shut', hit: 'hit', cost: 'cost', ride: 'rode', rise: 'rose', wake: 'woke', steal: 'stole', throw: 'threw', understand: 'understood', sell: 'sold', lend: 'lent', lie: 'lay', become: 'became', fight: 'fought', feed: 'fed', hide: 'hid', shake: 'shook', forgive: 'forgave' };
  function ed(v) { if (IRR[v]) return IRR[v]; if (/e$/.test(v)) return v + 'd'; if (/[^aeiou]y$/.test(v)) return v.slice(0, -1) + 'ied'; return v + 'ed'; }
  function s3(v) { if (/(s|sh|ch|x|o)$/.test(v)) return v + 'es'; if (/[^aeiou]y$/.test(v)) return v.slice(0, -1) + 'ies'; return v + 's'; }
  function verbForms(q, ans) {
    var m = String(q.q || '').match(/\(([a-z]+(?: [a-z]+)?)\)\s*[.?!]?\s*$/i) || String(q.q || '').match(/\(([a-z]+)\)/i), out = [];
    if (m) { var v = m[1].toLowerCase(); if (!/\s/.test(v)) out.push(v, 'to ' + v, ing(v), ed(v), s3(v)); else out.push(v); }
    var a = String(ans).toLowerCase(), b;
    if (/^to [a-z]+$/.test(a)) { b = a.slice(3); out.push(b, ing(b)); }
    else if (/^[a-z]+ing$/.test(a) && a.length > 5) { b = a.slice(0, -3); out.push('to ' + b, b); }
    return out;
  }
  /* chọn 3 đáp án nhiễu, khác mọi đáp án đúng, ưu tiên độ dài gần giống */
  function pick(ans, accepted, pools, n) {
    var bad = {}, out = []; accepted.forEach(function (a) { bad[nt(a)] = 1; });
    pools.forEach(function (P, pi) {
      var list = pi === pools.length - 1 ? P.slice().sort(function (x, y) { return Math.abs(wc(x) - wc(ans)) - Math.abs(wc(y) - wc(ans)); }) : P;
      list.forEach(function (w) { w = String(w || '').trim(); if (!w || w === '-' || out.length >= n || bad[nt(w)]) return; if (Math.abs(wc(w) - wc(ans)) > 2) return; bad[nt(w)] = 1; out.push(w); });
    });
    return out;
  }
  /* biến thể sai của chính đáp án (đổi chỗ 2 từ, bỏ/ thêm to, đổi dạng động từ) để đáp án nhiễu sát câu */
  function mutate(a) {
    var w = String(a).split(/\s+/), out = [];
    if (w.length >= 2) { var s = w.slice(); var t = s[0]; s[0] = s[1]; s[1] = t; out.push(s.join(' ')); }
    if (w.length >= 3) { var s2 = w.slice(); var t2 = s2[w.length - 1]; s2[w.length - 1] = s2[w.length - 2]; s2[w.length - 2] = t2; out.push(s2.join(' ')); }
    if (w.length >= 2) out.push(w.slice(1).join(' '));
    if (/^to /i.test(a)) out.push(a.slice(3));
    return out;
  }
  function share(list, refs) { var R = {}; refs.forEach(function (r) { nt(r).split(' ').forEach(function (x) { if (x.length > 1) R[x] = 1; }); }); return list.filter(function (x) { return nt(x).split(' ').some(function (y) { return R[y]; }); }); }
  function show(a) { return a === '-' ? '(bỏ trống)' : a; }
  function toMcq(q, opts, extra) {
    var ans = q.a[0], seed = hsh((q.q || q.pre || '') + '|' + ans), o = shuf([show(ans)].concat(opts), seed);
    var n = { t: 'mcq', q: q.q, o: o, a: o.indexOf(show(ans)), exp: q.exp, _tap: 1 };
    ['ctx', 'ls', 'rd', 'au', 'hint', 'src', 'kw', 'vi'].forEach(function (k) { if (q[k] !== undefined) n[k] = q[k]; });
    return Object.assign(n, extra || {});
  }
  function toOrder(q, extra) {
    var n = { t: 'order', q: q.q || 'Sắp xếp các ô từ thành câu đúng:', a: q.a.slice(), exp: q.exp, _tap: 1, _from: q.t };
    ['ctx', 'ls', 'rd', 'au', 'kw', 'vi'].forEach(function (k) { if (q[k] !== undefined) n[k] = q[k]; });
    if (q.src) n.src = q.src;
    return Object.assign(n, extra || {});
  }
  function conv(g, sets) {
    var topic = [];
    sets.forEach(function (s) { (s.items || []).forEach(function (q) { if ((q.t === 'fill' || q.t === 'short' || q.t === 'fx') && q.a && q.a[0]) topic.push(q.a[0]); if (q.t === 'cz') q.b.forEach(function (b) { if (!b.o && b.a) topic.push(b.a[0]); }); }); });
    topic = topic.filter(function (w, i) { return topic.indexOf(w) === i; });
    return sets.map(function (s) {
      var items = s.items || [], same = [], ch = false;
      items.forEach(function (q) { if ((q.t === 'fill' || q.t === 'short' || q.t === 'fx') && q.a) same.push(q.a[0]); if (q.t === 'cz') q.b.forEach(function (b) { if (!b.o) same.push(b.a[0]); }); });
      var out = items.map(function (q) {
        var A = q.a && Array.isArray(q.a) ? q.a : null;
        if (q.t === 'fill' || (q.t === 'short' && A && wc(A[0]) <= 3)) {
          var op = pick(A[0], A, [q.op || [], verbForms(q, A[0]), q.bx || s.bx || [], same, topic], 3);
          if (op.length < 2) return q; ch = true; return toMcq(q, op);
        }
        if (q.t === 'fx') {
          var full = [q.pre, A[0] === '-' ? '' : A[0], q.post].join(' ').replace(/\s+([,.?!])/g, '$1').replace(/\s{2,}/g, ' ').trim();
          var op2 = pick(A[0], A, [q.op || [], [q.bad], verbForms({ q: '' }, A[0]), mutate(A[0]), share(same, [A[0], q.bad]), share(topic, [A[0], q.bad])], 3);
          if (op2.length < 2) return q; ch = true;
          return toMcq({ q: (q.pre ? q.pre + ' ' : '') + '[ ' + q.bad + ' ] ' + (q.post || ''), a: A, exp: q.exp, au: q.au, ctx: q.ctx }, op2, { full: full, under: q.bad });
        }
        if (q.t === 'cz') {
          var cz = false, nb = q.b.map(function (b, j) {
            if (b.o) return b; var others = q.b.filter(function (x, k) { return k !== j && !x.o; }).map(function (x) { return x.a[0]; });
            var op3 = pick(b.a[0], b.a, [b.op || [], verbForms({ q: '' }, b.a[0]), q.bx || s.bx || [], others, same, topic], 3); if (op3.length < 2) return b;
            cz = true; var o = shuf([show(b.a[0])].concat(op3), hsh(q.tx + '#' + j)); return Object.assign({}, b, { o: o, a: o.indexOf(show(b.a[0])) });
          });
          if (!cz) return q; ch = true; return Object.assign({}, q, { b: nb, _tap: 1 });
        }
        if ((q.t === 'comb' || q.t === 'rew' || q.t === 'fix' || q.t === 'dict' || q.t === 'short') && A && wc(A[0]) >= 3) {
          ch = true; var ex = {};
          if (q.t === 'rew') ex.src = [q.s];
          if (q.t === 'fix') { ex.src = ['✘ ' + q.s]; var good = {}; nt(A[0]).split(' ').forEach(function (w) { good[w] = 1; }); ex.x = String(q.s).split(/\s+/).filter(function (w) { return w && !good[nt(w)]; }).slice(0, 2); }
          if (q.t === 'dict') ex.q = 'Nghe rồi xếp các ô thành câu bạn nghe được:';
          return toOrder(q, ex);
        }
        return q;
      });
      if (!ch) return s;
      var ins = String(s.ins || '').replace(/G[õo] lại phần (đó|gạch chân)[^.]*\.?/i, 'Chọn cách sửa đúng cho phần trong [ ].').replace(/^(Viết|Gõ)\b/, 'Xếp các ô để viết');
      return Object.assign({}, s, { items: out, ins: ins, _orig: s });
    });
  }
  window.gmFixSets = function (g, sets) {
    var s = base(g, sets); if (!on()) return s;
    var c = cache[g.id]; if (c && c.gs === g.sets && c.n === s.length) return c.out;
    var out = conv(g, s); cache[g.id] = { gs: g.sets, n: s.length, out: out }; return out;
  };
})();
