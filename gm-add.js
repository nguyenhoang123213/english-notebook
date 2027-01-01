'use strict';
/* gm-add.js (v140): bộ đọc bài tập ngữ pháp viết gọn bằng văn bản, dùng cho gm-add1.js, gm-add2.js…
   GXA(mã chủ điểm, văn bản). Mỗi bài mở đầu bằng "#dạng Tiêu đề", mỗi dòng sau là một câu, các phần cách nhau bằng " | ".
   $1 đoạn văn               khai báo đoạn đọc, dùng lại bằng "#doc Tiêu đề $1"
   #dien, #chia              câu có __ | đáp án/đáp án khác | giải thích (dịch) | nhiễu, nhiễu, nhiễu
   #chon                     câu có __ | ĐÚNG | sai | sai | sai | giải thích (dịch)
   #doan                     đoạn có {đáp án/khác~nhiễu,nhiễu,nhiễu}, dòng "= " là bản dịch
   #noi                      dòng "? " là yêu cầu, rồi "trái = phải", dòng "= " là giải thích
   #xep, #nghe               câu | dịch | giải thích         (câu khác cũng đúng: cách bằng " // ")
   #sua                      trước [sai] sau | sửa/sửa khác | giải thích (dịch) | nhiễu, nhiễu
   #lai                      câu gốc | từ cho sẵn | đáp án // khác | giải thích (dịch)
   #gop                      từ nối | câu 1 + câu 2 | đáp án // khác | giải thích (dịch)
   #viet                     nghĩa tiếng Việt (gợi ý) | đáp án // khác | giải thích
   #doc                      câu hỏi | ĐÚNG | sai | sai | sai | giải thích (dịch)
   *chữ* = in đậm. Nạp SAU gmx2.js, TRƯỚC gmfix.js. */
(function () {
  var G = window.GX; if (!G) return;
  var INS = { dien: 'Điền từ thích hợp vào chỗ trống.', chia: 'Chia dạng đúng của từ trong ngoặc.', chon: 'Chọn đáp án đúng cho mỗi câu.', doan: 'Đọc cả đoạn rồi điền từng chỗ trống.', noi: 'Nối mỗi mục bên trái với mục đúng bên phải.', xep: 'Sắp xếp các từ thành câu hoàn chỉnh.', sua: 'Mỗi câu có một phần gạch chân bị sai. Sửa lại phần đó cho đúng.', lai: 'Viết lại câu sao cho nghĩa không đổi, dùng từ cho sẵn.', gop: 'Gộp hai câu thành một câu, dùng từ cho sẵn.', viet: 'Viết câu tiếng Anh theo nghĩa tiếng Việt, dùng các từ gợi ý trong ngoặc.', doc: 'Đọc đoạn văn rồi chọn đáp án đúng.', nghe: 'Bấm 🔊 Nghe (có thể nghe chậm), rồi chép lại nguyên câu.' };
  var bad = window.GXA_BAD = [];
  function b(s) { return String(s || '').trim().replace(/\*([^*]+)\*/g, '<b>$1</b>'); }
  function sl(s) { return String(s || '').trim().split(/\s*\/\s*/); }
  function alt(s) { return String(s || '').trim().split(/\s*\/\/\s*/); }
  function cm(s) { return String(s || '').split(/\s*,\s*/).map(function (x) { return x.trim(); }).filter(Boolean); }
  function us(s) { return s.replace(/__+/g, '____').trim(); }
  function item(k, p, P) {
    var o;
    if (k === 'dien' || k === 'chia') { if (p.length !== 4) return null; o = G.fill(us(p[0]), sl(p[1]), b(p[2])); o.op = cm(p[3]); return o; }
    if (k === 'chon' || k === 'doc') { if (p.length !== 6) return null; o = G.mcq(us(p[0]), p.slice(1, 5), 0, b(p[5])); if (k === 'doc') { o.ctx = P; o.rd = true; } return o; }
    if (k === 'xep') return p.length !== 3 ? null : { t: 'order', q: 'Sắp xếp các từ thành câu hoàn chỉnh:', a: alt(p[0]), vi: p[1], exp: b(p[2]) };
    if (k === 'nghe') { if (p.length !== 3) return null; var a = alt(p[0]); return G.dict(a[0], b(p[1] + ' ' + p[2]), a.slice(1)); }
    if (k === 'sua') { var m = p[0].match(/^(.*?)\[(.+?)\](.*)$/); if (!m || p.length !== 4) return null; o = G.fx(m[1].trim(), m[2].trim(), m[3].trim(), sl(p[1]), b(p[2])); o.op = [m[2].trim()].concat(cm(p[3])); return o; }
    if (k === 'lai') return p.length !== 4 ? null : G.rew(p[0], p[1], alt(p[2]), b(p[3]));
    if (k === 'gop') { if (p.length !== 4) return null; o = G.comb(p[1].split(/\s+\+\s+/), alt(p[2]), b(p[3])); o.q = 'Gộp thành MỘT câu, dùng “' + p[0] + '”.'; return o; }
    if (k === 'viet') return p.length !== 3 ? null : G.short(p[0], alt(p[1]), b(p[2]));
    return null;
  }
  window.GXA = function (id, txt) {
    var out = [], P = {}, cur = null, ms = null;
    function end() { if (ms && ms.l.length) { cur.items.push(G.match(ms.q || INS.noi, ms.l, ms.r, b(ms.e))); } ms = null; }
    txt.split('\n').forEach(function (ln) {
      ln = ln.trim(); if (!ln) return; var m;
      if ((m = ln.match(/^\$(\d+)\s+(.*)$/))) { P[m[1]] = m[2]; return; }
      if ((m = ln.match(/^#(\w+)\s+(.*?)(?:\s+\$(\d+))?$/))) {
        end(); if (!INS[m[1]] || (m[1] === 'doc' && !P[m[3]])) { bad.push([id, ln]); return; }
        cur = { title: m[2], lv: 2, ins: INS[m[1]], items: [], kd: m[1], _p: P[m[3]] }; out.push(cur); if (m[1] === 'noi') ms = { l: [], r: [] }; return;
      }
      if (!cur) { bad.push([id, ln]); return; }
      if (cur.kd === 'noi') { if (ln[0] === '?') ms.q = ln.slice(1).trim(); else if (ln[0] === '=') ms.e = ln.slice(1); else { var i = ln.indexOf(' = '); if (i < 0) bad.push([id, ln]); else { ms.l.push(ln.slice(0, i).trim()); ms.r.push(ln.slice(i + 3).trim()); } } return; }
      if (cur.kd === 'doan') {
        if (ln[0] === '=') { cur.items[cur.items.length - 1].exp = b(ln.slice(1)); return; }
        var bl = [], tx = ln.replace(/\{([^}]+)\}/g, function (x, y) { bl.push(y.split('~')); return '{' + bl.length + '}'; });
        if (bl.some(function (y) { return y.length < 2; })) bad.push([id, ln.slice(0, 60)]);
        var o = G.cz(tx, bl.map(function (y) { return [sl(y[0]), b(y[2] || '')]; }), ''); o.b.forEach(function (z, j) { z.op = cm(bl[j][1]); }); cur.items.push(o); return;
      }
      var q = item(cur.kd, ln.split(/\s+\|\s+/), cur._p); if (q) cur.items.push(q); else bad.push([id, ln]);
    });
    end(); out.forEach(function (s) { delete s._p; }); G.add(id, out);
  };
})();
