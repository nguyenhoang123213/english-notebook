'use strict';
/* ielts-listen-pred.js (v75): Bài 3 "Listening skill: Predicting", trong mục Hướng dẫn của trang Listening.
   Nạp SAU ielts-listen-para.js (dùng lại CSS .pp-* của bài 2). */
(function () {
  var C = window.ILCATS; if (!C || !C[0]) return;
  var D = document, KEY = 'ilg3.open';
  function E(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function sel(id, opts, ph) { return '<select data-pd="' + id + '"><option value="">' + (ph || '— chọn —') + '</option>' + opts.map(function (o) { return '<option value="' + E(o[0]) + '">' + E(o[1]) + '</option>'; }).join('') + '</select>'; }

  /* ---------- Activity 1 + 2: phần giới thiệu của 4 section ---------- */
  var A1C = [['A', 'A. buying a new household appliance'], ['B', 'B. discussing an assignment'], ['C', 'C. returning a faulty product'], ['D', 'D. describing an environmental project'], ['E', 'E. giving information about a place'], ['F', 'F. describing the history of a region']];
  var A1 = [
    { q: '<b>Original Purchase</b><br>Date of purchase: _____<br>Problem with the _____ and the buttons on it.', a: 'C', intro: 'You will hear a woman phoning a home appliance seller to return her vacuum cleaner.', n: 2, who: 'một người phụ nữ (khách hàng) và người bán đồ gia dụng / nhân viên chăm sóc khách hàng', clue: '<i>Original Purchase</i>, <i>date of purchase</i>, <i>problem with…</i> → hàng đã mua và đang bị lỗi.' },
    { q: 'An _____ is needed to go into the dormitory.', a: 'E', intro: 'You will hear a man talking to a new group of students about the campus.', n: 1, who: 'một người đàn ông (cán bộ trường, ví dụ cố vấn sinh viên hoặc hướng dẫn viên) nói với sinh viên mới', clue: '<i>dormitory</i> (ký túc xá) và quy định ra vào → giới thiệu thông tin về một địa điểm.' },
    { q: 'What does Susan think of her reference book?<br>A. Few people know this textbook.<br>B. The content is practical.<br>C. It is outdated.', a: 'B', intro: 'You will hear two students named Susan and Chris, discussing their report related to music with their tutor.', n: 3, who: 'hai sinh viên Susan, Chris và giảng viên hướng dẫn (tutor)', clue: '<i>reference book</i>, <i>textbook</i> → bối cảnh học thuật, đang làm bài tập.' },
    { q: 'Problems:<br>mangroves had been used by farmers as _____', a: 'D', intro: 'You will hear a part of a student presentation about a conservation project on the Florida coast of the United States.', n: 1, who: 'một sinh viên đang thuyết trình', clue: '<i>mangroves</i> (rừng ngập mặn), <i>problems</i> → một dự án môi trường.' }
  ];

  /* ---------- Activity 3: đoán loại thông tin (dựng lại theo đáp án của bài gốc) ---------- */
  var A3C = [['A', 'A. a city name'], ['B', 'B. a number'], ['C', 'C. a surname'], ['D', 'D. a media type'], ['E', 'E. a phone number'], ['F', 'F. a street name'], ['G', 'G. a first name'], ['H', 'H. a company name']];
  var A3 = [
    ['Customer: Mr Daniel (1) _____', 'C', 'Đã có tên <i>Daniel</i> → chỗ trống là <b>họ</b>.'],
    ['Works for: (2) _____ Ltd', 'H', '<i>Ltd</i> (công ty TNHH) đứng sau → <b>tên công ty</b>.'],
    ['Office address: 14 (3) _____ Road', 'F', 'Giữa số nhà và <i>Road</i> → <b>tên đường</b>.'],
    ['Found the advert in: a local (4) _____', 'D', '<i>found the advert in a local…</i> → kênh truyền thông (newspaper, radio…).'],
    ['Number of staff to train: (5) _____', 'B', '<i>Number of…</i> → <b>một con số</b>.']
  ];

  /* ---------- Practice 1 + 2: Greenway Cycling Club ---------- */
  function formHtml() {
    var g = function (n) { return '<span class="pd-gap">' + n + '</span>'; };
    return '<div class="pd-form"><div class="pd-ins"><b>Questions 1–6</b> · Complete the form below. Write <b>ONE WORD AND/OR A NUMBER</b> for each answer.</div>' +
      '<table class="pp-tb pd-ft"><caption>Greenway Cycling Club – membership form</caption>' +
      '<tr><th>Name:</th><td>Tom ' + g(1) + '</td></tr><tr><th>Email address:</th><td>tom_b22@quickmail.com</td></tr><tr><th>Home address:</th><td>86 ' + g(2) + ' Avenue, Bradfield</td></tr><tr><th>Phone number:</th><td>' + g(3) + '</td></tr><tr><th>Heard about us:</th><td>from a ' + g(4) + '</td></tr><tr><th>Reasons for joining:</th><td>• to keep fit<br>• to ' + g(5) + '</td></tr><tr><th>Type of membership:</th><td>' + g(6) + ' membership (£45)</td></tr></table>' +
      '<div class="pd-ins"><b>Questions 7–10</b> · Complete the table below. Write <b>NO MORE THAN TWO WORDS</b> for each answer.</div>' +
      '<table class="pp-tb pd-ft"><caption>Club rides</caption><tr><th>Name of ride</th><th>Description</th><th>Advice for Tom</th></tr><tr><td>‘' + g(7) + '’</td><td>A ride along the coast</td><td>Bring plenty of ' + g(8) + ' .</td></tr><tr><td>‘Hill Challenge’</td><td>Starts at the ' + g(9) + '</td><td>The route is very ' + g(10) + ' .</td></tr></table></div>';
  }
  var WT = [['sur', 'Danh từ riêng – họ (surname)'], ['st', 'Danh từ riêng – tên đường'], ['num', 'Số (dãy số)'], ['cn', 'Danh từ đếm được số ít'], ['v', 'Động từ nguyên mẫu'], ['mod', 'Tính từ / danh từ bổ nghĩa cho danh từ sau'], ['ride', 'Danh từ riêng – tên chuyến đi (1–2 từ)'], ['un', 'Danh từ không đếm được / số nhiều'], ['pl', 'Danh từ chỉ địa điểm'], ['adj', 'Tính từ']];
  var P1 = [
    ['Name: Tom ___', 'sur', 'Mục Name đã có tên <i>Tom</i> → chỗ trống là họ. Tên riêng trong bài nghe thường được <b>đánh vần</b> từng chữ cái.'],
    ['86 ___ Avenue', 'st', 'Nằm giữa số nhà <i>86</i> và <i>Avenue</i> → tên đường, viết hoa, có thể được đánh vần.'],
    ['Phone number: ___', 'num', 'Mục Phone number chỉ có thể là số điện thoại.'],
    ['from a ___', 'cn', 'Sau mạo từ <i>a</i> là danh từ số ít bắt đầu bằng <b>phụ âm</b> (nếu bắt đầu bằng nguyên âm, đề đã dùng <i>an</i>).'],
    ['to keep fit / to ___', 'v', 'Song song với <i>to keep fit</i> → sau <i>to</i> là động từ nguyên mẫu. Chỉ ONE WORD nên là một động từ đơn.'],
    ['___ membership (£45)', 'mod', 'Đứng trước danh từ <i>membership</i> → tính từ hoặc danh từ phân loại.'],
    ['‘___’ (cột Name of ride)', 'ride', 'Dấu ngoặc và cột Name of ride, giống <i>‘Hill Challenge’</i> ở dòng dưới → tên riêng, tối đa 2 từ.'],
    ['Bring plenty of ___', 'un', '<i>plenty of</i> + danh từ không đếm được (water, food, sun cream) hoặc danh từ số nhiều (snacks, drinks).'],
    ['Starts at the ___', 'pl', 'Mô tả một chuyến đi (<i>a ride along the coast</i>) → điểm xuất phát. <i>Starts at the</i> + danh từ chỉ nơi chốn.'],
    ['The route is very ___', 'adj', '<i>is very</i> + tính từ mô tả tuyến đường.']
  ];
  var P2O = [['A', 'A. steep'], ['B', 'B. Saturday'], ['C', 'C. car park'], ['D', 'D. Orchard'], ['E', 'E. socialise'], ['F', 'F. friends'], ['G', 'G. 07700 900 452'], ['H', 'H. water'], ['I', 'I. Sea Breeze'], ['J', 'J. tired'], ['K', 'K. annual'], ['L', 'L. Brooks'], ['M', 'M. 45 pounds'], ['N', 'N. colleague'], ['O', 'O. VIT613UL']];
  var P2 = [
    ['LD', 'L hoặc D', 'Hai tên riêng <i>Brooks / Orchard</i> đều có thể là họ của Tom; đúng giới hạn ONE WORD.'],
    ['LD', 'L hoặc D', 'Hai tên riêng <i>Brooks / Orchard</i> đều có thể là tên đường; đúng giới hạn ONE WORD.'],
    ['G', 'G. 07700 900 452', 'Số điện thoại – đáp án duy nhất là một dãy số.'],
    ['N', 'N. colleague', '<i>from a colleague</i> – danh từ đếm được số ít, bắt đầu bằng phụ âm, hợp với <i>a</i>. (<i>friends</i> là số nhiều nên không hợp.)'],
    ['E', 'E. socialise', '<i>to socialise</i> – động từ nguyên mẫu, song song với <i>to keep fit</i>.'],
    ['K', 'K. annual', '<i>annual membership (£45)</i> – từ phân loại đứng trước <i>membership</i>. (<i>45 pounds</i> đã có trong ngoặc.)'],
    ['I', 'I. Sea Breeze', 'Tên riêng trong ngoặc, 2 từ, hợp nghĩa với <i>a ride along the coast</i>.'],
    ['H', 'H. water', '<i>plenty of water</i> – danh từ không đếm được, hợp lý cho chuyến đạp xe.'],
    ['C', 'C. car park', '<i>starts at the car park</i> – địa điểm, 2 từ, đúng giới hạn NO MORE THAN TWO WORDS.'],
    ['A', 'A. steep', '<i>The route is very steep</i> – tính từ mô tả tuyến đường đồi núi. (<i>tired</i> tả người, không tả đường.)']
  ];

  function act(id, extra) { return '<div class="pp-act"><button class="btn pri" data-pda="' + id + '">Kiểm tra</button><button class="btn" data-pda="' + id + '" data-show="1">Xem đáp án</button>' + (extra || '') + '<span class="pp-sc" id="pdsc-' + id + '"></span></div>'; }
  function lesson3() {
    var open = false; try { open = localStorage.getItem(KEY) === '1'; } catch (e) { }
    var i;
    return '<details class="ilg" data-k="' + KEY + '"' + (open ? ' open' : '') + '><summary><span class="ilg-k">Bài 3 · Kỹ năng</span><b>Listening skill: Predicting</b><span class="ilg-s">Dự đoán bối cảnh và đáp án trước khi nghe, kèm 5 bài luyện</span><i class="ilg-ch">⌄</i></summary><div class="ilg-in">' +

      '<h3 class="ilg-h"><span>1</span>Vì sao phải dự đoán?</h3>' +
      '<p class="ilg-p">Trước mỗi phần, bạn có khoảng <b>30 giây</b> để đọc câu hỏi. Đây là lúc dùng kỹ năng <b>Predicting</b> (dự đoán).</p>' +
      '<div class="ilg-tips"><div class="ilg-tip"><span>🗺</span><div><b>Hình dung bối cảnh</b><p>Biết trước ai nói, nói ở đâu, nói về gì thì nghe dễ nắm ý chính hơn rất nhiều.</p></div></div><div class="ilg-tip"><span>⚡</span><div><b>Tập trung và phản xạ nhanh hơn</b><p>Có sẵn từ khoá và loại thông tin cần nghe, bạn nhận ra đáp án ngay, không bị bất ngờ hay lúng túng khi giọng đọc bắt đầu.</p></div></div></div>' +

      '<h3 class="ilg-h"><span>2</span>Dự đoán bối cảnh</h3>' +
      '<p class="ilg-p">Trước mỗi section, người đọc giới thiệu ngắn, ví dụ: <i>“You’re going to listen to a telephone conversation about libraries.”</i> rồi cho thời gian đọc câu hỏi: <i>“First, you have some time to look at questions 1 to 5.”</i> Dựa vào lời giới thiệu, yêu cầu đề và câu hỏi, hãy tự hỏi:</p>' +
      '<div class="pd-4q"><div><span>👤</span><b>Ai nói?</b><small>Mấy người, quan hệ gì?</small></div><div><span>📍</span><b>Ở đâu?</b><small>Trường học, cửa hàng, điện thoại…</small></div><div><span>🎯</span><b>Vì sao nói?</b><small>Hỏi thông tin, khiếu nại, thuyết trình…</small></div><div><span>💬</span><b>Nói về gì?</b><small>Chủ đề và từ vựng có thể gặp</small></div></div>' +

      '<div class="pp-pr"><div class="pp-prh"><b>Activity 1</b> · Đọc câu hỏi của 4 section và đoán bối cảnh. Chọn 4 bối cảnh trong A–F (thừa 2).</div>' +
      A1.map(function (x, i) { return '<div class="pd-row" data-pr="a1-' + i + '"><span class="pd-no">' + (i + 1) + '</span><div class="pd-q">' + x.q + '</div><div class="pd-s">' + sel('a1-' + i, A1C) + '<div class="pd-fb"></div></div></div>'; }).join('') +
      act('a1') + '</div>' +

      '<div class="pp-pr"><div class="pp-prh"><b>Activity 2</b> · Nghe phần giới thiệu, đoán có mấy người nói và họ là ai.</div><p class="pp-vi">Bấm 🔊 để nghe lời giới thiệu (giọng đọc của máy).</p>' +
      A1.map(function (x, i) { return '<div class="pd-row" data-pr="a2-' + i + '"><span class="pd-no">' + (i + 1) + '</span><div class="pd-q"><button class="pp-say" data-pdsay="' + i + '">🔊 Section ' + (i + 1) + '</button></div><div class="pd-s">' + sel('a2-' + i, [['1', '1 người'], ['2', '2 người'], ['3', '3 người'], ['4', '4 người']], 'Số người') + '<input type="text" placeholder="Họ là ai?" aria-label="Người nói ở section ' + (i + 1) + '" autocomplete="off"><div class="pd-fb"></div></div></div>'; }).join('') +
      act('a2') + '</div>' +

      '<h3 class="ilg-h"><span>3</span>Dự đoán câu trả lời</h3>' +
      '<p class="ilg-p">Với dạng điền từ, nhìn vào <b>những từ quanh chỗ trống</b>. Bạn không đoán được chính xác từ cần điền, nhưng đoán được <b>đặc điểm</b> của nó:</p>' +
      '<div class="pp-ways"><div><b>① Từ loại</b><p>Danh từ, động từ, tính từ hay trạng từ?</p></div><div><b>② Số ít / số nhiều</b><p>Nếu là danh từ: có <i>a/an</i>, <i>many</i>, <i>plenty of</i>… không?</p></div><div><b>③ Nội dung</b><p>Tích cực hay tiêu cực? Chỉ người, nơi chốn, con số, sự kiện…?</p></div></div>' +

      '<div class="pp-pr"><div class="pp-prh"><b>Activity 3</b> · Đoán loại thông tin cho mỗi chỗ trống (A–H, thừa 3).</div><p class="pp-vi">Phiếu ghi chú dưới đây được dựng lại theo đáp án của bài gốc.</p>' +
      A3.map(function (x, i) { return '<div class="pd-row" data-pr="a3-' + i + '"><span class="pd-no">' + (i + 1) + '</span><div class="pd-q">' + E(x[0]).replace(/\((\d)\) _____/, '<span class="pd-gap">$1</span>') + '</div><div class="pd-s">' + sel('a3-' + i, A3C) + '<div class="pd-fb"></div></div></div>'; }).join('') +
      act('a3') + '</div>' +

      '<h3 class="ilg-h"><span>4</span>Vận dụng</h3>' +
      '<div class="pp-pr"><div class="pp-prh"><b>Practice 1</b> · Nhìn từ ngay trước và sau mỗi chỗ trống, đoán từ loại cần điền.</div>' + formHtml() +
      P1.map(function (x, i) { return '<div class="pd-row" data-pr="p1-' + i + '"><span class="pd-no">' + (i + 1) + '</span><div class="pd-q"><code>' + E(x[0]) + '</code></div><div class="pd-s">' + sel('p1-' + i, WT) + '<div class="pd-fb"></div></div></div>'; }).join('') +
      act('p1') + '</div>' +

      '<div class="pp-pr"><div class="pp-prh"><b>Practice 2</b> · Chọn đáp án phù hợp nhất cho mỗi chỗ trống 1–10 (A–O, có 5 đáp án thừa).</div><p class="pp-vi">Dựa vào từ loại, ngữ pháp, nghĩa và giới hạn số từ. Xem lại phiếu ở Practice 1.</p>' +
      '<div class="pd-bank">' + P2O.map(function (o) { return '<span>' + E(o[1]) + '</span>'; }).join('') + '</div>' +
      P2.map(function (x, i) { return '<div class="pd-row" data-pr="p2-' + i + '"><span class="pd-no">' + (i + 1) + '</span><div class="pd-q"><code>' + E(P1[i][0]) + '</code></div><div class="pd-s">' + sel('p2-' + i, P2O) + '<div class="pd-fb"></div></div></div>'; }).join('') +
      act('p2') + '</div>' +
      '<div class="ilg-note">💡 Thói quen nên tập: trong 30 giây đọc đề, <b>ghi nhanh loại từ</b> cạnh mỗi chỗ trống (n, v, adj, số, tên…). Khi nghe, tai bạn sẽ tự “bắt” đúng loại thông tin đó.</div>' +
      '</div></details>';
  }

  var orig = C[0][4]; C[0][4] = function () { return (orig ? orig() : '') + lesson3(); };

  /* ---------- Chấm điểm ---------- */
  var KEYS = {
    a1: A1.map(function (x) { return [x.a, A1C.filter(function (c) { return c[0] === x.a; })[0][1], x.clue]; }),
    a2: A1.map(function (x) { return [String(x.n), x.n + ' người', 'Người nói: ' + x.who + '.<br><i>' + E(x.intro) + '</i>']; }),
    a3: A3.map(function (x) { return [x[1], A3C.filter(function (c) { return c[0] === x[1]; })[0][1], x[2]]; }),
    p1: P1.map(function (x) { return [x[1], WT.filter(function (w) { return w[0] === x[1]; })[0][1], x[2]]; }),
    p2: P2.map(function (x) { return [x[0], x[1], x[2]]; })
  };
  D.addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('[data-pdsay],[data-pda]'); if (!t) return;
    if (t.dataset.pdsay != null) { try { speechSynthesis.cancel(); } catch (x) { } if (typeof speak === 'function') speak(A1[+t.dataset.pdsay].intro); return; }
    var id = t.dataset.pda, show = !!t.dataset.show, K = KEYS[id], ok = 0;
    K.forEach(function (k, i) {
      var row = D.querySelector('[data-pr="' + id + '-' + i + '"]'); if (!row) return; var s = row.querySelector('select');
      if (show) s.value = k[0] === 'LD' ? (i === 0 ? 'L' : 'D') : k[0];
      var v = s.value, good = !!v && (k[0] === 'LD' ? (v === 'L' || v === 'D') : v === k[0]); if (good) ok++;
      row.classList.toggle('ok', good); row.classList.toggle('bad', !good);
      row.querySelector('.pd-fb').innerHTML = '<b>' + (good ? '✔ ' : v ? '✘ Đáp án: ' : 'Đáp án: ') + (good ? '' : E(k[1])) + '</b>' + (good ? E(k[1]) : '') + '<br>' + k[2];
    });
    var sc = D.getElementById('pdsc-' + id); if (sc) sc.textContent = show ? '' : ok + '/' + K.length + ' đúng';
  });

  var css = D.createElement('style');
  css.textContent = [
    '.pd-4q{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;margin:8px 0 6px}.pd-4q div{display:flex;flex-direction:column;align-items:center;text-align:center;gap:2px;padding:12px 8px;border-radius:16px;border:1px solid var(--line);background:var(--surface2)}.pd-4q span{font-size:22px}.pd-4q b{font-size:15px}.pd-4q small{color:var(--muted);font-size:12.5px}',
    '.pd-row{display:grid;grid-template-columns:30px minmax(0,1fr) minmax(0,1.1fr);gap:10px;align-items:start;padding:10px 0;border-top:1px dashed var(--line);font-size:14.5px;line-height:1.55}',
    '.pd-no{width:26px;height:26px;border-radius:8px;display:grid;place-items:center;font-weight:700;font-size:13px;background:color-mix(in srgb,var(--sky,#4a8cff) 16%,transparent);color:var(--sky,#4a8cff)}',
    '.pd-s{display:grid;gap:6px}.pd-s select,.pd-s input{min-height:36px;font-size:14px}.pd-fb{font-size:13.5px;line-height:1.55;color:var(--muted)}.pd-fb:empty{display:none}.pd-fb b{color:var(--text)}',
    '.pd-row.ok .pd-fb b{color:#16a34a}.pd-row.bad .pd-fb b{color:#dc2626}.pd-row.ok select{border-color:#16a34a}.pd-row.bad select{border-color:#dc2626}',
    '.pd-gap{display:inline-grid;place-items:center;min-width:56px;height:22px;padding:0 6px;border-radius:6px;border-bottom:2px solid var(--sky,#4a8cff);background:color-mix(in srgb,var(--sky,#4a8cff) 10%,transparent);font-weight:700;font-size:12.5px;color:var(--sky,#4a8cff)}',
    '.pd-form{margin:4px 0 10px}.pd-ins{font-size:13.5px;color:var(--muted);margin:10px 0 4px}.pd-ins b{color:var(--text)}.pd-ft caption{text-align:left;font-weight:700;padding:4px 0;font-size:14.5px}.pd-ft th{text-transform:none!important;letter-spacing:0!important;font-size:13.5px!important;color:var(--text)!important;width:auto}',
    '.pd-row code{font-family:inherit;font-weight:600;padding:2px 6px;border-radius:6px;background:var(--surface2)}',
    '.pd-bank{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0 4px}.pd-bank span{font-size:13px;padding:3px 10px;border-radius:999px;border:1px solid var(--line);background:var(--surface2)}',
    '@media(max-width:640px){.pd-row{grid-template-columns:30px 1fr}.pd-s{grid-column:2}}'
  ].join('\n');
  D.head.appendChild(css);
})();
