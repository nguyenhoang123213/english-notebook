'use strict';
/* read.js (v120): bài đọc theo chủ đề từ vựng, dùng chung cho web Anh và web Trung.
   Mỗi bài là một file reads/<mã chủ đề>.txt:  "# Tên chương || nghĩa" · "câu gốc || bản dịch" · dòng trống = sang đoạn · "@ từ = nghĩa" = chú thích từ khó.
   Bản tiếng Anh đánh dấu từ của chủ đề bằng {từ} hoặc {dạng trong câu|từ gốc}; bản tiếng Trung tự tách từ và tự tô.
   Chạm vào từ → nghĩa, phiên âm, câu dịch, nút tô màu. Từ đã tô và chương đã đọc nằm trong S.rd (đồng bộ giữa các máy). */
(function () {
  var D = document, ZH = D.documentElement.dataset.app === 'zh', READ = window.READ = {}, DATA = {}, ERR = {};
  /* Các bài đã soạn: mã chủ đề → [tên bài, nghĩa, số từ (Anh) hoặc số chữ (Trung)] */
  READ.LIST = {
    'rd-arch': ['The Inn at the Bend in the River', 'Quán trọ bên khúc sông', 5096, 'Khảo cổ, lịch sử & thời đại'],
    'rd-med': ['The Last Boat to Skerra', 'Chuyến tàu cuối ra đảo Skerra', 5043, 'Y học, sức khỏe & răng miệng'],
    'rd-nat': ['The Number Nine Bus to the Stars', 'Chuyến xe số chín đến những vì sao', 4915, 'Thiên nhiên, địa hình & vật dụng'],
    'rd-verb': ['The Bridge of Grass', 'Cây cầu bằng cỏ', 4849, 'Động từ học thuật thường gặp'],
    'rd-adj': ['The Clock That Lost Eleven Seconds', 'Chiếc đồng hồ chậm mười một giây', 4790, 'Tính từ, trạng từ & danh từ mở rộng'],
    'rd-bio-animal': ['The Elephant\'s Friend', 'Người bạn của voi', 4683, 'Động vật & đặc điểm sinh học'],
    'rd-bio-plant': ['Lights on the River', 'Những đốm sáng trên sông', 4656, 'Thực vật, rau củ & trái cây'],
    'rd-bio-env': ['The Bird That Was Not There', 'Loài chim không còn ở đó', 4490, 'Nông nghiệp, môi trường & bảo tồn'],
    'rd-bio-acad': ['The Tenth Person', 'Người thứ mười', 4253, 'Từ học thuật: suy luận, xã hội & hành vi'],
    'rd-space': ['The Bus Driver of the Sky', 'Người lái xe buýt trên bầu trời', 4504, 'Vũ trụ, không gian & khám phá'],
    'pv-in-out': ['The Light in 5B', 'Ánh đèn ở phòng 5B', 4255, 'Cụm động từ · In & Out'],
    'pv-on-off': ['One Night Only', 'Chỉ một đêm diễn', 4108, 'Cụm động từ · On & Off'],
    'pv-up-down': ['The Kingfisher Cafe', 'Quán cà phê Chim Bói Cá', 3953, 'Cụm động từ · Up & Down'],
    'pv-away-back': ['Fifty Years Late', 'Muộn năm mươi năm', 3926, 'Cụm động từ · Away & Back'],
    'pv-common': ['The Other Half', 'Nửa còn lại', 3840, 'Cụm động từ · Thông dụng khác'],
    'co-have-take': ['The Last Roll of Film', 'Cuộn phim cuối cùng', 3817, 'Collocation · Have & Take'],
    'co-make': ['The Boy Who Fell', 'Cậu trai chuyên ngã', 3692, 'Collocation · Make'],
    'co-do-get': ['Things to Fix', 'Những việc cần giải quyết', 3726, 'Collocation · Do & Get'],
    'co-give-pay-save': ['Number Forty-Seven', 'Xe số bốn mươi bảy', 3615, 'Collocation · Give, Pay & Save'],
    'co-break-catch-keep': ['The Ghost Who Liked Cheese', 'Con ma thích phô mai', 3903, 'Collocation · Break, Catch & Keep'],
    'co-come-go': ['The Lamp on Skerra', 'Ngọn đèn trên đảo Skerra', 3728, 'Collocation · Come & Go'],
    'co-run-set-hold': ['Table Number Seven', 'Bàn số bảy', 3427, 'Collocation · Run, Set & Hold'],
    'co-lose-gain-miss': ['The Swans of Harrow Hill', 'Đội Thiên Nga Đồi Harrow', 3116, 'Collocation · Lose, Gain & Miss'],
    'co-draw-raise-earn': ['A Seat in Row M', 'Một chỗ ở hàng ghế M', 3048, 'Collocation · Draw, Raise, Earn, Cause, Attract & Meet'],
    'co-play-bear-lay-commit': ['The Woman in Green', 'Người đàn bà áo xanh', 3329, 'Collocation · Play, Bear, Lay & Commit'],
    'co-ask-say-tell': ['The Boy Who Listened', 'Cậu bé lắng nghe', 3192, 'Collocation · Ask, Say, Tell & Turn'],
    'co-reach-pose-exert': ['The Old Lady of Santa Rosa', 'Bà Cụ của làng Santa Rosa', 3118, 'Collocation · Reach, Pose & Exert'],
    'hsk2-b1': ['坐火车的猫', 'Con mèo đi tàu hoả', 1726, 'Buổi 1'],
    'hsk2-b2': ['爸爸的新医生', 'Bác sĩ mới của bố', 1572, 'Buổi 2'],
    'co-big-great-large': ['The Biggest Loaf in the World', 'Ổ bánh mì to nhất thế giới', 3168, 'Collocation · Big, Great & Large'],
    'co-strong-deep-all-of': ['Night Line', 'Đường dây ban đêm', 3560, 'Collocation · Strong, Deep, All & Of'],
    'lk-linking': ['The Man Who Mended Letters', 'Người sửa thư', 2862, 'Từ liên kết câu'],
    'rd-home': ['The House That Waited for Rain', 'Ngôi nhà đợi mưa', 3179, 'Nhà cửa, kiến trúc & thiết kế'],
    'hsk2-b3': ['我们的新家', 'Ngôi nhà mới của chúng mình', 1426, 'Buổi 3'],
    'hsk2-b4': ['最好的礼物', 'Món quà đẹp nhất', 1967, 'Buổi 4'],
    'hsk2-b5': ['明天还来', 'Mai lại đến', 1630, 'Buổi 5'],
    'hsk2-b7': ['你怎么不吃了', 'Sao chị không ăn nữa?', 1361, 'Buổi 7'],
    'hsk2-b8': ['离家不远', 'Không xa nhà', 1629, 'Buổi 8'],
    'hsk2-b9': ['小月的洗衣店', 'Tiệm giặt của Tiểu Nguyệt', 1319, 'Buổi 9']
  };
  READ.has = function (id) { return !!READ.LIST[id]; };
  var H = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var css = D.createElement('style');
  css.textContent = '.tpw>*{min-width:0}.rdx{max-width:760px;min-width:0}.rdx h1{margin:0 0 2px;font-size:26px;line-height:1.25}.rdx .sub{color:var(--muted);margin:0 0 12px}' +
    '.rdt{display:flex;flex-wrap:wrap;gap:8px 16px;align-items:center;margin:0 0 14px}.rdt label{display:inline-flex;gap:8px;align-items:center;font-weight:700;font-size:15px;min-height:40px;cursor:pointer}.rdt input{width:20px;height:20px;accent-color:var(--jade)}' +
    '.rdc{display:flex;gap:8px;overflow-x:auto;padding:2px 2px 10px;margin-bottom:8px;scrollbar-width:thin}.rdc button{flex:none;min-width:44px;height:44px;border:0;border-radius:14px;background:var(--surface2,rgba(127,127,127,.15));color:inherit;font:inherit;font-weight:800;cursor:pointer}.rdc button.d{color:var(--jade)}.rdc button.on{background:var(--jade);color:var(--card)}' +
    '.rdh{font-family:var(--serif);font-size:21px;margin:6px 0 2px;line-height:1.3}.rdp{position:relative;margin:0 0 20px}.rdp p{margin:0;word-spacing:normal;letter-spacing:normal;text-align:left;font-size:18.5px;line-height:1.85;overflow-wrap:break-word}html[data-app=zh] .rdp p,.rdx h1.cn,.rdh.cn,.rdm .cn,#rpop .cn{font-family:"LXGW WenKai GB","LXGW WenKai","KaiTi","Kaiti SC",serif!important}html[data-app=zh] .rdp p{font-family:var(--kai,"LXGW WenKai","KaiTi","Kaiti SC",serif);font-size:23px;line-height:1.95}.rdx.pyn .rdp p{line-height:2.5}.rdp rt{font-size:.5em;font-family:var(--sans,system-ui,sans-serif);color:var(--muted)}' +
    '.rvi{display:none;margin-top:8px!important;padding:10px 13px;border-radius:14px;background:var(--surface2,rgba(127,127,127,.12));color:var(--muted);font-family:inherit!important;font-size:16px!important;line-height:1.65!important}html[data-app=zh] .rvi{font-family:var(--sans,system-ui,sans-serif)!important}.rdx.vi .rvi{display:block}' +
    '.rw{cursor:pointer;border-radius:5px;-webkit-tap-highlight-color:transparent}.rw.on{outline:2px solid var(--jade);outline-offset:1px}@media(hover:hover){.rw:hover{background:color-mix(in srgb,var(--jade) 18%,transparent)}}' +
    '.rdx.hl .rw.t{background:#ffe9a3;color:#4a3400;font-weight:700;padding:1px 3px}.rdx .rw.m,.rdx.hl .rw.m{background:#ffc9dc;color:#6b1236;padding:1px 3px}' +
    '.rs.say{background:color-mix(in srgb,var(--jade) 16%,transparent);border-radius:6px}' +
    '.rdb{display:inline-flex;align-items:center;justify-content:center;border:0;background:var(--surface2,rgba(127,127,127,.15));color:inherit;border-radius:99px;min-width:40px;height:34px;font-size:15px;cursor:pointer;margin-top:6px}' +
    '.rdn{display:flex;gap:10px;flex-wrap:wrap;margin:8px 0 18px}.rdn .btn{flex:1 1 140px;min-height:48px;justify-content:center}' +
    '.rdm{display:grid;gap:8px;margin-top:8px}.rdm div{display:flex;gap:10px;align-items:baseline;border-bottom:1px solid var(--line);padding-bottom:7px}.rdm span{flex:1;color:var(--muted)}.rdm button{border:0;background:none;color:var(--muted);font-size:16px;cursor:pointer;min-width:36px;min-height:32px}' +
    '#rpop{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(10px + env(safe-area-inset-bottom));z-index:9990;width:min(560px,calc(100vw - 20px));box-sizing:border-box;max-height:56vh;overflow:auto;background:var(--card);color:var(--text,var(--ink));border:2px solid var(--line);border-radius:22px;padding:14px 16px;box-shadow:0 10px 34px rgba(0,0,0,.28)}#rpop .h{display:flex;align-items:center;gap:10px;flex-wrap:wrap}#rpop .h b{font-size:23px;line-height:1.2}html[data-app=zh] #rpop .h b{font-size:31px;font-weight:500}#rpop .h i{font-style:normal;color:var(--muted)}#rpop .h{padding-right:48px}#rpop .x{position:absolute;right:12px;top:12px}#rpop .m{font-size:18px;font-weight:700;margin:8px 0 4px;line-height:1.4}#rpop .s{font-size:15px;line-height:1.55;color:var(--muted);margin:8px 0 0;padding-top:8px;border-top:1px solid var(--line)}#rpop .s b{color:var(--text,var(--ink));font-weight:600}#rpop .r{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}#rpop .r .btn{min-height:42px}';
  /* v128: bài đọc nằm trong một khung cửa sổ nền giấy vàng nhạt, không để chữ đè lên nền tuyết */
  css.textContent += '.rdx{--rdw:#fff8e6;--rdb:#ecdcb4;--rdt:#f8e7bd;position:relative;z-index:1;box-sizing:border-box;max-width:820px;padding:60px 28px 14px;border:2px solid var(--rdb);border-radius:26px;background:var(--rdw);box-shadow:0 6px 0 var(--rdb)}.rdx::before{content:"";position:absolute;inset:0 0 auto;height:40px;border-radius:23px 23px 0 0;border-bottom:2px solid var(--rdb);background:radial-gradient(circle at 26px 20px,#ef7d6c 6.5px,transparent 7.5px),radial-gradient(circle at 48px 20px,#f0b63f 6.5px,transparent 7.5px),radial-gradient(circle at 70px 20px,#5cb87a 6.5px,transparent 7.5px),var(--rdt)}.rdx .rdc button,.rdx .rdb,.rdx .rvi{background-color:var(--rdt)}.rdx .rdc button.on{background-color:var(--jade)}.rdx.hl .rw.t{background:#ffdc78}html[data-theme=dark] .rdx{--rdw:#2a2620;--rdb:#4a4234;--rdt:#3b3529}(max-width:700px){.rdx{padding:54px 16px 10px;border-radius:22px}.rdx::before{border-radius:19px 19px 0 0}html:not([data-app=zh]) .rdx{margin:0 -10px}}';
  D.head.appendChild(css);

  /* ---------- tuỳ chọn và dữ liệu đã lưu ---------- */
  var OP = { vi: false, hl: true, py: false }; try { Object.assign(OP, JSON.parse(localStorage.getItem('rd.v1') || '{}')); } catch (e) { }
  var GC = {}; try { GC = JSON.parse(localStorage.getItem('rd.g') || '{}'); } catch (e) { }
  var keepOp = function () { try { localStorage.setItem('rd.v1', JSON.stringify(OP)); } catch (e) { } };
  function rec(id) { S.rd = S.rd || {}; var r = S.rd[id]; return r && typeof r === 'object' ? r : { m: {}, d: [] }; }
  function put(id, f) { var r = JSON.parse(JSON.stringify(rec(id))); r.m = r.m || {}; r.d = r.d || []; f(r); S.rd = S.rd || {}; S.rd[id] = r; save(); }

  /* ---------- đọc file ---------- */
  READ.parse = function (txt) {
    var o = { ch: [], g: {} }, ch = null, p = null;
    txt.replace(/\r/g, '').split('\n').forEach(function (ln) {
      ln = ln.trim(); if (!ln) { p = null; return; }
      if (ln[0] === '@') { var k = ln.slice(1).split('='); if (k[1]) o.g[k[0].trim().toLowerCase()] = k.slice(1).join('=').trim(); return; }
      var a = ln.split('||').map(function (x) { return x.trim(); });
      if (ln[0] === '#') { ch = { t: a[0].slice(1).trim(), vi: a[1] || '', p: [] }; o.ch.push(ch); p = null; return; }
      if (!ch) return; if (!p) { p = []; ch.p.push(p); } p.push([a[0], a[1] || '']);
    });
    return o;
  };
  function load(id) {
    if (DATA[id] || DATA['_' + id]) return; DATA['_' + id] = 1; ERR[id] = 0; loadDict();
    fetch('reads/' + id + '.txt?v=' + (READ.V || 141)).then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); }).then(function (t) { DATA[id] = READ.parse(t); }).catch(function () { ERR[id] = 1; }).then(function () { DATA['_' + id] = 0; if (D.querySelector('.rd-wait')) render(); });
  }
  /* từ điển nhỏ Anh – Việt đi kèm (reads/en-vi.txt), dùng chung cho mọi bài: từ=nghĩa, cách nhau bằng dấu ; ngay trước từ kế tiếp */
  var EV = {};
  READ.dict = function (t) { var o = {}; t.trim().split(/;(?=[a-z][a-z' -]*=)/).forEach(function (x) { var i = x.indexOf('='); if (i > 0) o[x.slice(0, i)] = x.slice(i + 1); }); return o; };
  function loadDict() { if (ZH || EV._) return; EV = { _: 1 }; fetch('reads/en-vi.txt?v=' + (READ.V || 141)).then(function (r) { if (!r.ok) throw 0; return r.text(); }).then(function (t) { EV = READ.dict(t); EV._ = 1; }).catch(function () { EV = {}; }); }
  var plain = function (s) { return s.replace(/\{([^}|]+)(\|[^}]+)?\}/g, '$1'); };

  /* ---------- vẽ ---------- */
  function tokEn(s, id, R) {
    return s.split(/(\{[^}]+\}|\d+[a-z]+|[A-Za-z][A-Za-z’'-]*)/).map(function (x) {
      if (!x) return ''; if (x[0] === '{') { var a = x.slice(1, -1).split('|'), b = a[1] || a[0]; return '<span class="rw t' + (R.m[b.toLowerCase()] ? ' m' : '') + '" data-rw="' + H(b) + '" data-k="1">' + H(a[0]) + '</span>'; }
      return /^[A-Za-z]/.test(x) ? '<span class="rw' + (R.m[x.toLowerCase()] ? ' m' : '') + '" data-rw="' + H(x) + '">' + H(x) + '</span>' : H(x);
    }).join('');
  }
  function tokZh(s, id, R) {
    var v = voc(id); return zhPy(s).map(function (x) { if (!isHan(x[0])) return H(x[0]); return '<span class="rw' + (v[x[0]] ? ' t' : '') + (R.m[x[0]] ? ' m' : '') + '" data-rw="' + H(x[0]) + '" data-p="' + H(x[1]) + '">' + (OP.py && x[1] ? '<ruby>' + H(x[0]) + '<rt>' + H(x[1]) + '</rt></ruby>' : H(x[0])) + '</span>'; }).join('');
  }
  function voc(id) { var l = S.lessons.find(function (x) { return x.id === id; }), o = {}; (l ? l.vocab : []).forEach(function (w) { o[w.h] = w; }); return o; }
  var cb = function (k, t) { return '<label><input type="checkbox" data-rdo="' + k + '"' + (OP[k] ? ' checked' : '') + '> ' + t + '</label>'; };
  READ.html = function (id) {
    var I = READ.LIST[id];
    if (!I) return '<div class="rdx"><h1>📖 Bài đọc</h1><p>Chủ đề này chưa có bài đọc. Các bài đang được soạn dần. Đã có: ' + Object.keys(READ.LIST).filter(function (k) { return /^hsk/.test(k) === ZH; }).map(function (k) { return '<b>' + H(READ.LIST[k][0]) + '</b> (' + H(READ.LIST[k][3]) + ')'; }).join(', ') + '.</p></div>';
    var X = DATA[id];
    if (!X) { if (!ERR[id]) load(id); return '<div class="rdx"><h1>📖 ' + H(I[0]) + '</h1>' + (ERR[id] ? '<p>Không tải được bài đọc. Hãy kiểm tra mạng.</p><button class="btn pri" data-rd="retry" data-id="' + H(id) + '">Thử lại</button>' : '<p class="rd-wait muted">Đang mở bài đọc…</p>') + '</div>'; }
    if (!ui.rd || ui.rd.id !== id) { var r0 = rec(id), c0 = 0; while (c0 < X.ch.length - 1 && (r0.d || []).indexOf(c0) >= 0) c0++; ui.rd = { id: id, c: c0 }; }
    var R = rec(id); R = { m: R.m || {}, d: R.d || [] }; var c = Math.min(ui.rd.c, X.ch.length - 1), C = X.ch[c], tok = ZH ? tokZh : tokEn, last = c === X.ch.length - 1, ms = Object.keys(R.m);
    return '<div class="rdx' + (OP.vi ? ' vi' : '') + (OP.hl ? ' hl' : '') + (ZH && OP.py ? ' pyn' : '') + '" data-id="' + H(id) + '"><h1' + (ZH ? ' class="cn"' : '') + '>' + H(I[0]) + '</h1><p class="sub">' + H(I[1]) + ' · ' + I[2].toLocaleString('vi-VN') + (ZH ? ' chữ' : ' từ') + ' · ' + X.ch.length + ' chương</p>' +
      '<div class="rdt">' + cb('vi', 'Hiện bản dịch') + cb('hl', 'Tô từ của chủ đề') + (ZH ? cb('py', 'Hiện pinyin') : '') + '</div>' +
      '<div class="rdc" role="group" aria-label="Chọn chương">' + X.ch.map(function (x, i) { var d = R.d.indexOf(i) >= 0; return '<button type="button" data-rd="ch" data-i="' + i + '" class="' + (i === c ? 'on' : '') + (d ? ' d' : '') + '" aria-label="Chương ' + (i + 1) + (d ? ', đã đọc' : '') + '">' + (d ? '✓ ' : '') + (i + 1) + '</button>'; }).join('') + '</div>' +
      '<h2 class="rdh' + (ZH ? ' cn' : '') + '">' + (c + 1) + '. ' + H(C.t) + '</h2><p class="sub">' + H(C.vi) + '</p>' +
      '<p class="small muted" style="margin:0 0 12px">Chạm vào bất kỳ từ nào để xem nghĩa và tô màu. <button type="button" class="btn sm" data-rd="say" data-i="all">🔊 Nghe cả chương</button> <button type="button" class="btn sm" data-rd="stop">⏹ Dừng</button></p>' +
      C.p.map(function (p, i) { return '<div class="rdp" data-p="' + i + '"><p>' + p.map(function (s, j) { return '<span class="rs" data-s="' + i + '.' + j + '">' + tok(s[0], id, R) + '</span>'; }).join(ZH ? '' : ' ') + '</p><button type="button" class="rdb" data-rd="say" data-i="' + i + '" aria-label="Nghe đoạn này">🔊</button><p class="rvi">' + H(p.map(function (s) { return s[1]; }).join(' ')) + '</p></div>'; }).join('') +
      '<div class="rdn">' + (c ? '<button type="button" class="btn" data-rd="ch" data-i="' + (c - 1) + '">← Chương trước</button>' : '') + '<button type="button" class="btn pri" data-rd="done" data-i="' + c + '">' + (last ? '✓ Đọc xong bài' : '✓ Đọc xong, chương sau') + '</button></div>' +
      (ms.length ? '<details class="rd-mk"' + (ui.rd.mk ? ' open' : '') + '><summary><b>Từ bạn đã tô (' + ms.length + ')</b></summary><div class="rdm">' + ms.map(function (w) { return '<div><b' + (ZH ? ' class="cn"' : '') + '>' + H(w) + '</b><span>' + H(R.m[w] === 1 ? '' : R.m[w]) + '</span><button type="button" data-rd="un" data-w="' + H(w) + '" aria-label="Bỏ tô ' + H(w) + '">✕</button></div>'; }).join('') + '</div></details>' : '') + '</div>';
  };
  if (ZH && typeof VIEWS !== 'undefined') setView(); else D.addEventListener('DOMContentLoaded', setView);
  function setView() { if (ZH && typeof VIEWS !== 'undefined') VIEWS.read = function () { return READ.html(curL().id); }; }

  /* ---------- tra nghĩa ---------- */
  var stems = function (w) { var a = [w], x = w.replace(/['’]s?$/, ''); a.push(x); [[/ies$/, 'y'], [/ied$/, 'y'], [/ves$/, 'f'], [/es$/, ''], [/s$/, ''], [/ed$/, ''], [/ed$/, 'e'], [/ing$/, ''], [/ing$/, 'e'], [/r$/, ''], [/er$/, ''], [/est$/, ''], [/ly$/, '']].forEach(function (r) { if (r[0].test(x)) { var y = x.replace(r[0], r[1]); if (y.length > 2) { a.push(y); if (/(.)\1$/.test(y)) a.push(y.slice(0, -1)); } } }); return a; };
  function local(id, w) {
    if (ZH) { var x = zhDict().get(w); return x && x.m ? { vi: x.m, p: x.p, ex: x.ex && [x.ex.h, x.ex.vi] } : null; }
    var k = w.toLowerCase().replace(/’/g, "'"), t = S.topics.find(function (y) { return y.id === id; }), g = (DATA[id] || {}).g || {}, i, st = stems(k);
    var v = t && t.words.find(function (y) { return y.w.toLowerCase() === k; }); if (v) return { vi: v.vi, ipa: v.ipa, pos: v.pos, ex: v.ex && [v.ex, v.exVi] };
    for (i = 0; i < st.length; i++) if (g[st[i]]) return { vi: g[st[i]] };
    for (i = 0; i < st.length; i++) if (EV[st[i]] && st[i] !== '_') return { vi: EV[st[i]] };
    v = typeof findVocab === 'function' && findVocab(k); if (v) return { vi: v.vi, ipa: v.ipa, pos: v.pos };
    return GC[k] ? { vi: GC[k], on: 1 } : null;
  }
  async function online(w) {
    var k = w.toLowerCase(), sl = ZH ? 'zh-CN' : 'en', out = '';
    try { var r = await fetch('https://translate.googleapis.com/translate_a/single?client=gtx&sl=' + sl + '&tl=vi&dt=t&dt=bd&q=' + encodeURIComponent(k)), j = await r.json(), a = []; (j[1] || []).forEach(function (x) { a = a.concat((x[1] || []).slice(0, 2)); }); if (!a.length) a = (j[0] || []).map(function (x) { return x[0]; }); out = a.filter(function (x, i, z) { return x && z.indexOf(x) === i; }).slice(0, 5).join(', '); } catch (e) { }
    if (!out && !ZH && typeof mmTranslate === 'function') { var m = await mmTranslate(k, 'en', 'vi'); if (m.ok) out = m.list.slice(0, 3).join(', '); }
    if (out) { GC[k] = out; try { localStorage.setItem('rd.g', JSON.stringify(GC)); } catch (e) { } }
    return out;
  }
  var cur = null;
  function closeP() { var p = D.getElementById('rpop'); if (p) p.remove(); D.querySelectorAll('.rw.on').forEach(function (x) { x.classList.remove('on'); }); cur = null; }
  function sayW(w) { if (ZH) say(w); else speak(w); }
  function paint() {
    var c = cur; if (!c) return; var p = D.getElementById('rpop'); if (!p) { p = D.createElement('div'); p.id = 'rpop'; p.setAttribute('role', 'dialog'); p.setAttribute('aria-label', 'Nghĩa của từ'); D.body.appendChild(p); }
    var on = !!(rec(c.id).m || {})[c.w.toLowerCase()], i = c.i || {};
    p.innerHTML = '<div class="h"><b' + (ZH ? ' class="cn"' : '') + '>' + H(c.w) + '</b>' + (i.p || c.p ? '<i>' + H(i.p || c.p) + '</i>' : '') + (i.ipa ? '<i>/' + H(i.ipa) + '/</i>' : '') + (i.pos ? '<i>' + H(i.pos) + '</i>' : '') + '<button type="button" class="rdb" style="margin:0" data-rd="w" aria-label="Nghe từ">🔊</button><button type="button" class="rdb x" style="margin-top:0" data-rd="x" aria-label="Đóng">✕</button></div>' +
      '<div class="m">' + (i.vi ? H(i.vi) : c.wait ? '<span class="muted">Đang tra nghĩa…</span>' : 'Chưa tra được từ này (cần có mạng).') + '</div>' + (i.on ? '<small class="muted">Nghĩa tra tự động, hãy đối chiếu với câu dịch bên dưới.</small>' : '') +
      (c.k ? '<small class="muted">Từ của chủ đề' + (c.f && c.f.toLowerCase() !== c.w.toLowerCase() ? ', trong câu viết là “' + H(c.f) + '”' : '') + '</small>' : '') +
      '<p class="s"><b' + (ZH ? ' class="cn"' : '') + '>' + H(c.s[0]) + '</b><br>' + H(c.s[1]) + '</p>' +
      '<div class="r"><button type="button" class="btn ' + (on ? '' : 'pri') + '" data-rd="mk">' + (on ? 'Bỏ tô màu' : '🖍 Tô từ này') + '</button>' + (!ZH && typeof isNoted === 'function' ? '<button type="button" class="btn" data-rd="note">' + (isNoted(c.w) ? '📌 Đã lưu vào sổ từ' : '📌 Lưu vào sổ từ') + '</button>' : '') + '</div>';
    D.querySelectorAll('.rdx .rw').forEach(function (x) { if (x.dataset.rw.toLowerCase() === c.w.toLowerCase()) x.classList.toggle('m', on); });
  }
  function openW(el) {
    var box = el.closest('.rdx'), id = box.dataset.id, s = el.closest('.rs').dataset.s.split('.'), X = DATA[id], sen = X.ch[ui.rd.c].p[+s[0]][+s[1]]; closeP(); el.classList.add('on');
    cur = { id: id, w: el.dataset.rw, f: el.textContent, p: el.dataset.p || '', k: ZH ? el.classList.contains('t') : !!el.dataset.k, s: [plain(sen[0]), sen[1]] }; if (ZH) cur.f = cur.w;
    var me = cur; me.i = local(id, me.w); if (!me.i) { me.wait = 1; online(me.w).then(function (v) { me.wait = 0; if (v) me.i = { vi: v, on: 1 }; if (cur === me) paint(); }); }
    paint(); if (!ZH && !(me.i || {}).ipa && typeof ipaLookup === 'function' && /^[a-z’'-]+$/i.test(me.w)) ipaLookup(me.w).then(function (x) { if (x && x.r) { me.i = Object.assign(me.i || {}, { ipa: x.r.uk || x.r.us }); if (cur === me) paint(); } }).catch(function () { });
    var r = el.getBoundingClientRect(), pr = D.getElementById('rpop').getBoundingClientRect(); if (r.bottom > pr.top - 12) window.scrollBy({ top: r.bottom - pr.top + 60, behavior: 'smooth' });
  }

  /* ---------- nghe ---------- */
  var run = 0, playing = false;
  function stop() { run++; playing = false; D.querySelectorAll(".rs.say").forEach(function (x) { x.classList.remove("say"); }); if (ZH) stopSay(); else stopSpeak(); }
  async function play(id, i) {
    stop(); playing = true; var my = run, C = DATA[id].ch[ui.rd.c], list = []; C.p.forEach(function (p, a) { if (i === "all" || a === +i) p.forEach(function (s, b) { list.push([a + "." + b, plain(s[0])]); }); });
    if (ZH) { speakList(list.map(function (x) { return { t: x[1] }; })); return; }
    for (var n = 0; n < list.length && run === my; n++) { var e = D.querySelector(".rs[data-s=\"" + list[n][0] + "\"]"); if (!e) break; D.querySelectorAll(".rs.say").forEach(function (x) { x.classList.remove("say"); }); e.classList.add("say"); await speak(list[n][1]); }
    if (run === my) stop();
  }

  function toCh(i) { closeP(); if (playing) stop(); ui.rd.c = i; render(); var b = D.querySelector('.rdc'); if (b) { window.scrollTo(0, Math.max(0, b.getBoundingClientRect().top + window.scrollY - 80)); var o = b.querySelector('.on'); if (o) b.scrollLeft = o.offsetLeft - b.offsetLeft - 60; } }
  D.addEventListener('click', function (e) {
    var w = e.target.closest('.rdx .rw'); if (w) { openW(w); return; }
    var b = e.target.closest('[data-rd]'), id = (D.querySelector('.rdx') || { dataset: {} }).dataset.id, a = b && b.dataset.rd;
    if (!b) { if (!e.target.closest('#rpop')) closeP(); return; }
    if (a === 'x') closeP(); else if (a === 'w') sayW(cur.w);
    else if (a === 'mk') { var c = cur, k = c.w.toLowerCase(); put(c.id, function (r) { if (r.m[k]) delete r.m[k]; else r.m[k] = (c.i && c.i.vi) || 1; }); paint(); }
    else if (a === 'note') { ACT.noteWord({ dataset: { w: cur.w, tid: cur.id, vi: (cur.i || {}).vi || '', ex: cur.s[0], exvi: cur.s[1] } }); paint(); }
    else if (a === 'un') { put(id, function (r) { delete r.m[b.dataset.w]; }); ui.rd.mk = 1; var y = window.scrollY; render(); window.scrollTo(0, y); }
    else if (a === 'retry') { ERR[b.dataset.id] = 0; render(); }
    else if (a === "say") play(id, b.dataset.i); else if (a === "stop") stop();
    else if (a === 'ch') toCh(+b.dataset.i);
    else if (a === 'done') { var i = +b.dataset.i, n = DATA[id].ch.length; put(id, function (r) { if (r.d.indexOf(i) < 0) r.d.push(i); }); if (ZH) markDone('read', id); else try { bump('skill'); } catch (x) { } if (i + 1 < n) toCh(i + 1); else { var yy = window.scrollY; render(); window.scrollTo(0, yy); (ZH ? toastZ : toast)('🎉 Bạn đã đọc xong bài này!'); } }
  });
  D.addEventListener('change', function (e) {
    var k = e.target.dataset && e.target.dataset.rdo; if (!k) return; OP[k] = e.target.checked; keepOp();
    if (k === 'py') { var y = window.scrollY; render(); window.scrollTo(0, y); } else D.querySelector('.rdx').classList.toggle(k, OP[k]);
  });
  D.addEventListener('keydown', function (e) { if (e.key === 'Escape' && cur) closeP(); });
})();
