'use strict';
/* ielts-listen-para.js (v74): Bài 2 "Listening skill: Identifying paraphrase", nằm trong mục
   "Hướng dẫn làm các dạng câu hỏi trong IELTS Listening" (nạp SAU ielts-listen-guide.js). */
(function () {
  var C = window.ILCATS; if (!C || !C[0]) return;
  var D = document, KEY = 'ilg2.open';
  function E(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  /* [[...]] trong câu = phần được paraphrase (tô màu). {{A|...}} = chỗ nhắc tới phương án (bẫy hoặc đáp án). */
  function M(s) { return E(s).replace(/\[\[(.+?)\]\]/g, '<mark class="pp">$1</mark>').replace(/\{\{([A-C])\|(.+?)\}\}/g, '<mark class="po po-$1">$2<sup>$1</sup></mark>'); }

  /* ---------- Ví dụ trong bài ---------- */
  var EX = {
    intro: [
      { q: 'The hostel in La Vega de Liebana has', o: ['good [[washing facilities]].', 'a games room.', 'a number of single bedrooms.'], t: 'But the [[bathrooms and showers]] are [[of a high standard]].', a: 0, why: '<b>washing facilities</b> ↔ <b>bathrooms and showers</b>; <b>good</b> ↔ <b>of a high standard</b>. Không một từ khoá nào của đáp án được nhắc lại nguyên văn.' },
      { q: 'Mainly [[enter a new environment]] with the help of birds and (32) _____', t: 'These species are often [[brought out of their native range]] by humans or birds.', ans: 'humans', why: '<b>enter a new environment</b> ↔ <b>brought out of their native range</b>. Chú ý câu hỏi ở dạng chủ động, bài nghe ở dạng bị động.' }
    ],
    syn: [
      { q: 'It is [[potentially dangerous]] if we cannot [[detect]] the (36) _____ of a smell', t: 'Unfortunately, with the covering up of these scents, humans nowadays often cannot [[pinpoint]] the source of the smell, [[potentially exposing ourselves to harm]].', ans: 'source', why: '<b>detect</b> ↔ <b>pinpoint</b>; <b>potentially dangerous</b> ↔ <b>potentially exposing ourselves to harm</b>.' },
      { q: 'Signboard: the (2) _____ [[needs to be bigger]]', t: 'First, the address on our signboard in the front of the hotel is [[not big enough]]. We would like to have it [[enlarged]].', ans: 'address', why: '<b>needs to be bigger</b> ↔ <b>not big enough</b> / <b>have it enlarged</b>.' }
    ],
    pas: [
      { q: 'How were the presentations in the research project marked?', o: ['[[Students and lecturers marked]] all the presentations.', 'Students chose which presentations they wanted to mark.', 'Lecturers marked a selection of presentations.'], t: 'Each student gave a short presentation on a project of their choice. Each of these presentations [[was assessed]] individually [[by all the participants, both students and lecturers]].', a: 0, why: 'Câu chủ động <b>Students and lecturers marked…</b> ↔ câu bị động <b>was assessed by all the participants, both students and lecturers</b>; <b>mark</b> ↔ <b>assess</b>. Phương án B dùng lại từ “choice” trong bài nhưng nói sai đối tượng được chọn.' }
    ],
    exp: [
      { q: 'What do they think of the course <b>Energy Economy</b>?', o: ['became more engaging', 'Professor’s note was detailed', '[[involved a lot of practical work]]', 'Professor’s explanation was clear'], t: 'Another course that I think was really [[practical]] is Energy Economy. — Oh, yes, there was [[a lot of practical work]] in the course. What we learned can come in handy in our future jobs.', a: 2, why: 'Ý “thực hành nhiều” được nói theo hai cách: <b>really practical</b> và <b>a lot of practical work</b>.' },
      { q: 'Why is rock music used as background music at music festivals?', o: ['[[It makes the event more memorable.]]', 'It suits the style.', 'It is easy to have an identity.'], t: 'For example, some music festivals use rock music as background music even though it may [[not suit the overall style]], but it can [[make people memorize the festival better]].', a: 0, why: '<b>more memorable</b> ↔ <b>make people memorize the festival better</b>. Phương án B là bẫy: “suit the style” có trong bài nhưng bị phủ định (<b>may not suit</b>).' }
    ]
  };

  function exBox(x, i) {
    var L = 'ABCD', opts = x.o ? '<ol class="pp-o">' + x.o.map(function (o, j) { return '<li class="' + (j === x.a ? 'ok' : '') + '"><b>' + L[j] + '.</b> ' + M(o) + '</li>'; }).join('') + '</ol>' : '';
    return '<div class="pp-ex"><div class="pp-row"><span class="pp-lab">Câu hỏi</span><div>' + M(x.q).replace(/&lt;b&gt;(.+?)&lt;\/b&gt;/g, '<b>$1</b>') + opts + '</div></div>' +
      '<div class="pp-row"><span class="pp-lab t">Bài nghe</span><div><i>' + M(x.t) + '</i> <button class="pp-say" data-pps="' + E(x.t.replace(/\[\[|\]\]/g, '')) + '" title="Nghe câu này">🔊</button></div></div>' +
      '<div class="pp-row"><span class="pp-lab k">Đáp án</span><div><b class="pp-key">' + (x.ans ? E(x.ans) : L[x.a]) + '</b> · ' + x.why + '</div></div></div>';
  }

  /* ---------- Bảng từ khoá mẫu ---------- */
  var KT = [['2', 'synthetic', 'replicate', 'làm từ chất nhân tạo, thường để bắt chước một sản phẩm tự nhiên'], ['4', 'atmospheric condition', 'the air', 'hỗn hợp khí bao quanh Trái Đất mà chúng ta hít thở'], ['7', 'produce', 'manufacture', 'làm ra, sản xuất ra một thứ gì đó']];

  /* ---------- Practice 1: nối từ đồng nghĩa ---------- */
  var P1 = [['accommodation', 'housing'], ['to reduce', 'to cut'], ['compulsory', 'required'], ['a deadline', 'a due date'], ['to increase', 'to go up'], ['a benefit', 'an advantage'], ['a schedule', 'a timetable'], ['an employee', 'a member of staff']];
  var P1R = ['a timetable', 'required', 'housing', 'a member of staff', 'to cut', 'an advantage', 'to go up', 'a due date'];

  /* ---------- Practice 2 + 3: 4 đoạn nghe ---------- */
  var P2 = [
    { q: 'While working in the museum, students are encouraged to wear', o: ['smart business wear', 'a hat showing the museum’s emblem', 'their usual informal clothes'], a: 2,
      t: ['Well, you may have noticed that we’re not exactly a formal institution, so you’d really be out of place if you wear {{A|smart attire like a suit}}.', 'If you go out on a trip with us, then we’d like you to wear {{B|a museum cap, it has our logo on}} and we feel it helps people recognise you.', 'But, on a day-to-day basis in the museum itself, we say put on {{C|your own casual clothing}} because you’ll be doing lots of dusty, messy work!'],
      vi: 'Khi làm việc trong bảo tàng, sinh viên được khuyến khích mặc…',
      para: [['working in the museum', 'on a day-to-day basis in the museum itself'], ['their usual informal clothes', 'your own casual clothing'], ['smart business wear', 'smart attire like a suit'], ['a hat showing the museum’s emblem', 'a museum cap, it has our logo on']],
      wrong: ['<b>A sai:</b> trang phục công sở có được nhắc nhưng bị gạt đi: mặc vậy sẽ <i>out of place</i> (lạc lõng) vì bảo tàng không trang trọng.', '<b>B sai:</b> mũ có logo chỉ dùng khi <i>đi tham quan bên ngoài</i> (“If you go out on a trip with us”), không phải khi làm việc trong bảo tàng.'] },
    { q: 'What does Kate still need to obtain before the course begins?', o: ['confirmation of when lessons start', 'a grant to pay for her studies', 'a list of all the subjects available'], a: 2,
      t: ['The problem is that the course is very expensive, as you have to buy materials yourself, and they don’t offer {{B|any scholarships to cover expenses}}.', 'I need to order {{C|a catalogue of the courses on offer}}, so I can see if there are any other modules that might perhaps be cheaper to study.', 'Luckily, {{A|the courses don’t start until September}}, so at least you have plenty of time to get organized.'],
      vi: 'Kate vẫn cần có được thứ gì trước khi khoá học bắt đầu?',
      para: [['still need to obtain', 'I need to order'], ['a list of all the subjects available', 'a catalogue of the courses on offer'], ['a grant to pay for her studies', 'scholarships to cover expenses'], ['when lessons start', 'the courses don’t start until September']],
      wrong: ['<b>A sai:</b> Kate đã biết khi nào khoá học bắt đầu (tháng 9), không cần xác nhận nữa.', '<b>B sai:</b> trường <i>không cấp</i> học bổng nào (“they don’t offer any scholarships”), nên đây không phải thứ cô ấy định xin.'] },
    { q: 'Students may fail the exam if they', o: ['rely on second-hand information', 'use another student’s answers', 'disregard the guidelines given'], a: 1,
      t: ['For our assessment last term, we were all required to {{A|collect raw data}} in order to achieve a pass. However, this term, the tutor has said that it won’t be necessary for us to do this.', 'I read through the notes, and they said that we are all going to be given a set of instructions that we can choose to follow if we wish, but {{C|it’s not mandatory}}, and we can complete the exam as we wish.', 'I don’t think that the rules will be too strict. As long as we {{B|don’t copy the answers from anyone else’s exam paper}}, I think we’ll be sure to pass. — Yes, I agree.'],
      vi: 'Sinh viên có thể trượt kỳ thi nếu họ…',
      para: [['fail the exam if…', 'as long as we don’t… we’ll be sure to pass'], ['use another student’s answers', 'copy the answers from anyone else’s exam paper'], ['the guidelines given', 'a set of instructions'], ['second-hand information', '(trái nghĩa với) raw data']],
      wrong: ['<b>A sai:</b> tự thu thập dữ liệu gốc chỉ bắt buộc ở <i>kỳ trước</i>; kỳ này “it won’t be necessary”, nên dùng thông tin gián tiếp không làm trượt.', '<b>C sai:</b> bộ hướng dẫn <i>không bắt buộc</i> (“it’s not mandatory”), nên bỏ qua nó cũng không bị trượt.'] },
    { q: 'What kind of changes is the station making?', o: ['moving to another site', 'rebuilding the existing structure', 'enlarging the current site'], a: 2,
      t: ['Though we did {{B|the reconstruction work that occurred last year}}, from the data collected this year, we have learnt that our station is too small to cope with the large number of visitors passing through it on a daily basis.', 'However, {{A|relocation is unnecessary}} which means you, our staff, will be unaffected and can continue with your work as normal.', 'We have decided that our only option is to {{C|make the area bigger}} by building new platforms and new facilities such as cafes and lounge areas.'],
      vi: 'Nhà ga đang thực hiện loại thay đổi nào?',
      para: [['enlarging the current site', 'make the area bigger'], ['moving to another site', 'relocation'], ['rebuilding the existing structure', 'the reconstruction work']],
      wrong: ['<b>A sai:</b> việc chuyển địa điểm bị phủ định thẳng: “relocation is unnecessary”.', '<b>B sai:</b> việc xây lại đã diễn ra <i>năm ngoái</i> (“occurred last year”), là thay đổi trong quá khứ, không phải việc đang làm.'] }
  ];
  var plain = function (s) { return s.replace(/\{\{[A-C]\|(.+?)\}\}/g, '$1').replace(/ — /g, ' '); };

  function p1Html() {
    return '<div class="pp-p1">' + P1.map(function (p, i) {
      return '<label class="pp-m" data-p1="' + i + '"><span><b>' + (i + 1) + '.</b> ' + E(p[0]) + '</span><select data-p1s="' + i + '" aria-label="Từ đồng nghĩa của ' + E(p[0]) + '"><option value="">— chọn —</option>' + P1R.map(function (r, j) { return '<option value="' + E(r) + '">' + 'abcdefgh'[j] + '. ' + E(r) + '</option>'; }).join('') + '</select><i class="pp-mk"></i></label>';
    }).join('') + '</div><div class="pp-act"><button class="btn pri" data-ppa="p1">Kiểm tra</button><button class="btn" data-ppa="p1show">Xem đáp án</button><span class="pp-sc" id="pp1sc"></span></div>';
  }
  function p2Html() {
    return P2.map(function (x, i) {
      return '<div class="pp-q" data-p2="' + i + '"><div class="pp-qh"><b>' + (i + 1) + '.</b> ' + E(x.q) + '<button class="pp-say" data-pp2="' + i + '" title="Nghe đoạn băng (giọng đọc máy)">🔊 Nghe</button></div><p class="pp-vi">' + E(x.vi) + '</p>' +
        '<div class="pp-ch">' + x.o.map(function (o, j) { return '<label><input type="radio" name="pp2-' + i + '" value="' + j + '"> <b>' + 'ABC'[j] + '.</b> ' + E(o) + '</label>'; }).join('') + '</div><div class="pp-fb"></div></div>';
    }).join('') + '<div class="pp-act"><button class="btn pri" data-ppa="p2">Kiểm tra</button><span class="pp-sc" id="pp2sc"></span></div>';
  }
  function p3Html() {
    return P2.map(function (x, i) {
      return '<div class="pp-q3" data-p3="' + i + '"><div class="pp-qh"><b>' + (i + 1) + '.</b> ' + E(x.q) + '<button class="pp-say" data-pp2="' + i + '">🔊 Nghe lại</button></div>' +
        '<ol class="pp-o">' + x.o.map(function (o, j) { return '<li class="' + (j === x.a ? 'ok3' : '') + '"><b>' + 'ABC'[j] + '.</b> ' + E(o) + '</li>'; }).join('') + '</ol>' +
        '<div class="pp-in"><label>Paraphrase bạn nghe được cho đáp án đúng<input type="text" data-p3i="' + i + '" placeholder="Gõ cụm từ trong bài nghe…" autocomplete="off"></label><label>Vì sao hai phương án còn lại sai?<textarea rows="2" data-p3w="' + i + '" placeholder="Ghi ngắn gọn bằng tiếng Việt…"></textarea></label></div>' +
        '<button class="btn sm" data-ppa="p3" data-i="' + i + '">Hiện đáp án</button><div class="pp-key3" hidden>' +
        '<div class="pp-tr">' + x.t.map(function (l) { return '<p>' + M(l) + '</p>'; }).join('') + '</div>' +
        '<table class="pp-tb"><tr><th>Trong câu hỏi</th><th>Trong bài nghe</th></tr>' + x.para.map(function (p) { return '<tr><td>' + E(p[0]) + '</td><td><b>' + E(p[1]) + '</b></td></tr>'; }).join('') + '</table>' +
        '<ul class="pp-wr">' + x.wrong.map(function (w) { return '<li>' + w + '</li>'; }).join('') + '</ul></div></div>';
    }).join('');
  }

  function lesson2() {
    var open = false; try { open = localStorage.getItem(KEY) === '1'; } catch (e) { }
    return '<details class="ilg" data-k="' + KEY + '"' + (open ? ' open' : '') + '><summary><span class="ilg-k">Bài 2 · Kỹ năng</span><b>Listening skill: Identifying paraphrase</b><span class="ilg-s">Nhận diện cách đề diễn đạt lại thông tin trong bài nghe, kèm 3 bài luyện</span><i class="ilg-ch">⌄</i></summary><div class="ilg-in">' +
      '<p class="ilg-p" style="margin-top:12px">Trong IELTS Listening, thông tin trong câu hỏi hầu như <b>không bao giờ</b> được nhắc lại nguyên văn trong bài nghe. Nếu chỉ chờ nghe đúng từ khoá trong đề, bạn sẽ lỡ đáp án. Bài này giúp bạn nhận ra những cách đề “đổi lời” và luyện phản xạ bắt ý.</p>' +

      '<h3 class="ilg-h"><span>1</span>Paraphrase là gì?</h3>' +
      '<div class="pp-def"><b>Paraphrase</b> là diễn đạt lại một câu hoặc đoạn bằng <b>từ ngữ hay cấu trúc khác</b> nhưng <b>giữ nguyên ý nghĩa</b>.</div>' +
      '<p class="ilg-p">Trong bài nghe, từ khoá của câu hỏi và các phương án phần lớn đều được paraphrase. Đề làm vậy để kiểm tra bạn có <b>hiểu</b> nội dung hay không, chứ không chỉ nghe và bắt từ. Vì thế đừng phụ thuộc hoàn toàn vào từ khoá đã gạch: hãy nghĩ trước các cách nói tương đương.</p>' +
      '<p class="pp-legend"><mark class="pp">tô xanh</mark> = cặp từ, cụm từ được paraphrase giữa câu hỏi và bài nghe.</p>' +
      EX.intro.map(exBox).join('') +

      '<h3 class="ilg-h"><span>2</span>Các cách paraphrase thường gặp</h3>' +
      '<div class="pp-ways"><div><b>① Từ đồng nghĩa / gần nghĩa</b><p>Thay một từ bằng từ khác cùng nghĩa: <i>detect → pinpoint</i>, <i>bigger → enlarged</i>.</p></div><div><b>② Đổi cấu trúc câu</b><p>Chủ động ↔ bị động, danh từ ↔ động từ, khẳng định ↔ phủ định của từ trái nghĩa (<i>needs to be bigger → not big enough</i>).</p></div><div><b>③ Cách diễn đạt khác</b><p>Nói cùng một ý bằng cả một câu khác hẳn: <i>more memorable → make people memorize it better</i>.</p></div></div>' +
      '<h4 class="pp-h4">2.1. Dùng từ đồng nghĩa, gần nghĩa</h4>' + EX.syn.map(exBox).join('') +
      '<h4 class="pp-h4">2.2. Thay đổi cấu trúc câu: chủ động ↔ bị động</h4>' + EX.pas.map(exBox).join('') +
      '<h4 class="pp-h4">2.3. Sử dụng cách diễn đạt khác</h4>' + EX.exp.map(exBox).join('') +
      '<div class="ilg-note">⚠️ <b>Bẫy hay gặp:</b> phương án sai thường <b>dùng lại đúng từ trong bài nghe</b> nhưng ý đã bị thay đổi: bị <b>phủ định</b> (<i>may not suit the style</i>), thuộc <b>thời điểm khác</b> (<i>last year</i>), hoặc chỉ đúng trong <b>điều kiện khác</b> (<i>if you go out on a trip</i>). Nghe thấy từ quen trong phương án chưa chắc là đáp án.</div>' +

      '<h3 class="ilg-h"><span>3</span>Keyword table: bảng ghi paraphrase</h3>' +
      '<p class="ilg-p">Làm đề xong mà chỉ đếm số câu đúng thì rất khó tiến bộ. Sau mỗi đề, hãy kẻ một bảng gồm: <b>từ khoá trong câu hỏi</b>, <b>cách nói trong bài nghe</b> và <b>nghĩa</b>. Bảng này vừa giúp bạn quen với cách đề paraphrase, vừa là kho từ đồng nghĩa rất hiệu quả.</p>' +
      '<table class="pp-tb pp-kt"><tr><th>Câu</th><th>Trong câu hỏi</th><th>Trong bài nghe</th><th>Nghĩa</th></tr>' + KT.map(function (r) { return '<tr><td>' + r[0] + '</td><td>' + E(r[1]) + '</td><td><b>' + E(r[2]) + '</b></td><td>' + E(r[3]) + '</td></tr>'; }).join('') + '<tr><td>…</td><td>…</td><td>…</td><td>…</td></tr></table>' +

      '<h3 class="ilg-h"><span>4</span>Vận dụng</h3>' +
      '<div class="pp-pr"><div class="pp-prh"><b>Practice 1</b> · Nối từ 1–8 với từ đồng nghĩa a–h</div>' + p1Html() + '</div>' +
      '<div class="pp-pr"><div class="pp-prh"><b>Practice 2</b> · Nghe từng đoạn và chọn đáp án đúng</div><p class="pp-vi">Bấm 🔊 để nghe (giọng đọc của máy). Thử trả lời trước khi xem lời thoại.</p>' + p2Html() + '</div>' +
      '<div class="pp-pr"><div class="pp-prh"><b>Practice 3</b> · Nghe lại, ghi paraphrase của đáp án và giải thích vì sao các phương án khác sai</div>' + p3Html() + '</div>' +
      '</div></details>';
  }

  var orig = C[0][4]; C[0][4] = function () { return (orig ? orig() : '') + lesson2(); };

  /* ---------- Tương tác ---------- */
  function say(t) { try { speechSynthesis.cancel(); } catch (e) { } if (typeof speak === 'function') speak(t); }
  D.addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('[data-pps],[data-pp2],[data-ppa]'); if (!t) return;
    if (t.dataset.pps) { say(t.dataset.pps); return; }
    if (t.dataset.pp2 != null) { say(P2[+t.dataset.pp2].t.map(plain).join(' ')); return; }
    var a = t.dataset.ppa;
    if (a === 'p1' || a === 'p1show') {
      var ok = 0; P1.forEach(function (p, i) {
        var s = D.querySelector('[data-p1s="' + i + '"]'), row = D.querySelector('[data-p1="' + i + '"]'); if (!s || !row) return;
        if (a === 'p1show') s.value = p[1];
        var good = s.value === p[1]; if (good) ok++; row.classList.toggle('ok', good); row.classList.toggle('bad', !good && !!s.value);
        row.querySelector('.pp-mk').textContent = good ? '✓' : s.value ? '✗ ' + p[1] : '';
      });
      var sc = D.getElementById('pp1sc'); if (sc) sc.textContent = ok + '/' + P1.length + ' đúng';
    } else if (a === 'p2') {
      var n = 0; P2.forEach(function (x, i) {
        var box = D.querySelector('[data-p2="' + i + '"]'); if (!box) return; var c = box.querySelector('input:checked'), v = c ? +c.value : -1; if (v === x.a) n++;
        box.querySelectorAll('.pp-ch label').forEach(function (l, j) { l.classList.toggle('ok', j === x.a); l.classList.toggle('bad', j === v && v !== x.a); });
        box.querySelector('.pp-fb').innerHTML = '<div class="' + (v === x.a ? 'good' : 'no') + '">' + (v === x.a ? '✔ Đúng' : v < 0 ? 'Chưa chọn' : '✘ Chưa đúng') + ' · Đáp án <b>' + 'ABC'[x.a] + '</b></div><div class="pp-tr">' + x.t.map(function (l) { return '<p>' + M(l) + '</p>'; }).join('') + '</div>';
      });
      var s2 = D.getElementById('pp2sc'); if (s2) s2.textContent = n + '/' + P2.length + ' đúng';
    } else if (a === 'p3') {
      var k = D.querySelector('[data-p3="' + t.dataset.i + '"] .pp-key3'); if (k) { k.hidden = !k.hidden; k.parentNode.classList.toggle('rev', !k.hidden); t.textContent = k.hidden ? 'Hiện đáp án' : 'Ẩn đáp án'; }
    }
  });

  var css = D.createElement('style');
  css.textContent = [
    '.pp-def{margin:4px 0 10px;padding:12px 16px;border-radius:14px;background:color-mix(in srgb,var(--sky,#4a8cff) 12%,var(--surface2));border-left:3px solid var(--sky,#4a8cff);font-size:15px;line-height:1.6}',
    'mark.pp{background:color-mix(in srgb,#22c3a6 26%,transparent);color:inherit;padding:0 3px;border-radius:4px}',
    'mark.po{background:color-mix(in srgb,#e2a33b 22%,transparent);color:inherit;padding:0 3px;border-radius:4px}mark.po sup{font-size:10px;font-weight:800;margin-left:2px;color:#c98a1c}',
    '.pp-legend{font-size:13px;color:var(--muted);margin:0 0 8px}',
    '.pp-ex{margin:10px 0;padding:12px 14px;border-radius:16px;border:1px solid var(--line);background:var(--surface2);display:grid;gap:8px}',
    '.pp-row{display:grid;grid-template-columns:86px 1fr;gap:10px;align-items:start;font-size:14.5px;line-height:1.6}.pp-lab{font-size:11.5px;font-weight:700;text-transform:uppercase;letter-spacing:.06em;padding:3px 8px;border-radius:8px;text-align:center;background:color-mix(in srgb,var(--sky,#4a8cff) 16%,transparent);color:var(--sky,#4a8cff)}.pp-lab.t{background:color-mix(in srgb,#22c3a6 18%,transparent);color:#15a08a}.pp-lab.k{background:color-mix(in srgb,#16a34a 18%,transparent);color:#16a34a}',
    '.pp-key{color:#16a34a}.pp-o{margin:6px 0 0;padding:0;list-style:none;display:grid;gap:3px}.pp-o li{padding:3px 8px;border-radius:8px}.pp-ex .pp-o li.ok{background:color-mix(in srgb,#16a34a 12%,transparent)}',
    '.pp-say{all:unset;cursor:pointer;font-size:13px;padding:2px 8px;border-radius:999px;border:1px solid var(--line);background:var(--surface);margin-left:6px;white-space:nowrap}.pp-say:hover{border-color:var(--sky,#4a8cff)}',
    '.pp-ways{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px;margin:6px 0 4px}.pp-ways>div{padding:12px 14px;border-radius:14px;border:1px solid var(--line);background:var(--surface2)}.pp-ways b{font-size:15px}.pp-ways p{margin:4px 0 0;font-size:14px;line-height:1.55;color:var(--muted)}',
    '.pp-h4{margin:18px 0 4px;font-size:16px}',
    '.pp-tb{width:100%;border-collapse:collapse;margin:8px 0;font-size:14px}.pp-tb th,.pp-tb td{border:1px solid var(--line);padding:7px 10px;text-align:left;vertical-align:top}.pp-tb th{background:var(--surface2);font-size:12.5px;text-transform:uppercase;letter-spacing:.04em;color:var(--muted)}',
    '.pp-pr{margin:14px 0;padding:14px 16px;border-radius:18px;border:1px solid var(--line);background:var(--surface)}.pp-prh{font-size:15px;margin-bottom:8px}.pp-prh b{color:var(--sky,#4a8cff)}',
    '.pp-p1{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:8px}.pp-m{display:grid;grid-template-columns:1fr 1fr auto;gap:8px;align-items:center;padding:6px 10px;border-radius:12px;border:1px solid var(--line);font-size:14px}.pp-m select{min-height:34px}.pp-m.ok{border-color:#16a34a;background:color-mix(in srgb,#16a34a 8%,transparent)}.pp-m.bad{border-color:#dc2626;background:color-mix(in srgb,#dc2626 7%,transparent)}.pp-mk{font-style:normal;font-size:12.5px;font-weight:700;color:#16a34a}.pp-m.bad .pp-mk{color:#dc2626}',
    '.pp-act{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-top:10px}.pp-sc{font-weight:700;color:var(--sky,#4a8cff)}',
    '.pp-q,.pp-q3{padding:12px 0;border-top:1px dashed var(--line)}.pp-qh{font-size:15px;font-weight:600;line-height:1.5}.pp-vi{margin:2px 0 6px;font-size:13px;color:var(--muted)}',
    '.pp-ch{display:grid;gap:4px}.pp-ch label{display:flex;gap:6px;align-items:center;padding:6px 10px;border-radius:10px;border:1px solid var(--line);cursor:pointer;font-size:14px}.pp-ch label.ok{border-color:#16a34a;background:color-mix(in srgb,#16a34a 10%,transparent)}.pp-ch label.bad{border-color:#dc2626;background:color-mix(in srgb,#dc2626 8%,transparent)}',
    '.pp-fb .good{color:#16a34a;font-weight:700;margin-top:6px}.pp-fb .no{color:#dc2626;font-weight:700;margin-top:6px}',
    '.pp-tr{margin:8px 0 0;padding:8px 12px;border-radius:12px;background:var(--surface2);font-size:14px;line-height:1.6;font-style:italic}.pp-tr p{margin:4px 0}',
    '.pp-q3.rev .pp-o li.ok3{font-weight:700;color:#16a34a}.pp-in{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:8px 0}.pp-in label{display:grid;gap:4px;font-size:13px;color:var(--muted)}.pp-in input,.pp-in textarea{font:inherit;font-size:14px}',
    '.pp-key3{margin-top:8px}.pp-wr{margin:6px 0 0;padding-left:18px;font-size:14px;line-height:1.6}',
    '@media(max-width:640px){.pp-row{grid-template-columns:1fr;gap:4px}.pp-lab{justify-self:start}.pp-in{grid-template-columns:1fr}.pp-m{grid-template-columns:1fr auto}.pp-m select{grid-column:1/-1;grid-row:2}}'
  ].join('\n');
  D.head.appendChild(css);
})();
