'use strict';
/* ielts-listen-guide.js (v68): bài giảng "Tổng quan IELTS Listening" hiển thị ở đầu trang Listening.
   Nạp SAU ielts-skills.js (bọc VIEWS.il). Mở/đóng được, nhớ trạng thái. */
(function () {
  if (typeof VIEWS === 'undefined' || !VIEWS.il) return;
  var D = document, KEY = 'ilg.open';
  function E(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }

  var STATS = [['⏱', '30 phút', 'thời gian nghe'], ['🧩', '4 phần', 'mỗi phần 10 câu'], ['❓', '40 câu', 'mỗi câu 1 điểm'], ['🔂', '1 lần', 'chỉ được nghe một lần'], ['✅', '2 phút', 'kiểm tra cuối bài (thi máy)']];
  var FACTS = [
    'Đánh giá khả năng <b>nắm ý chính</b>, <b>lọc thông tin thực tế</b>, nhận ra <b>quan điểm, thái độ</b> và hiểu vấn đề người nói đề cập.',
    'Đề <b>giống nhau</b> cho cả Academic và General Training.',
    'Câu hỏi đi <b>theo đúng thứ tự</b> của bài nghe: nghe đến đâu trả lời đến đó.',
    'Mỗi phần một chủ đề khác nhau; bài nghe có thể là <b>độc thoại</b> (1 người nói) hoặc <b>hội thoại</b> (từ 2 người).',
    'Từ 1/4/2025 thi Listening, Reading, Writing <b>trên máy tính</b>. Listening thi <b>đầu tiên</b>, trước Reading và Writing.'
  ];
  var SECS = [
    { n: 1, k: 'Hội thoại · 2 người', t: 'Đời sống hằng ngày', d: 'Cuộc trò chuyện giữa hai người về tình huống thường ngày.', ex: 'Đặt phòng khách sạn, đăng ký khoá học, thuê nhà, hỏi thông tin dịch vụ…', lv: 1 },
    { n: 2, k: 'Độc thoại · 1 người', t: 'Tình huống xã hội', d: 'Một người nói về chủ đề gần gũi trong đời sống xã hội.', ex: 'Giới thiệu dịch vụ của trường cho sinh viên, quy định nơi làm việc, hướng dẫn viên giới thiệu một địa danh…', lv: 2 },
    { n: 3, k: 'Hội thoại · 2–3 người', t: 'Bối cảnh học thuật', d: 'Thảo luận về chủ đề học tập, nghiên cứu.', ex: 'Sinh viên bàn bài tập nhóm, giáo sư và sinh viên thảo luận đề tài nghiên cứu…', lv: 3 },
    { n: 4, k: 'Độc thoại · bài giảng', t: 'Bài giảng học thuật', d: 'Bài giảng hoặc thuyết trình. <b>Không có khoảng nghỉ</b> giữa bài như các phần khác; người nói chỉ dừng vài nhịp.', ex: 'Ảnh hưởng của biến đổi khí hậu lên động vật, lịch sử ngành dệt may, quản trị kinh doanh…', lv: 4 }
  ];
  var BANDS = [['39–40', '9'], ['37–38', '8.5'], ['35–36', '8'], ['32–34', '7.5'], ['30–31', '7'], ['26–29', '6.5'], ['23–25', '6'], ['18–22', '5.5'], ['16–17', '5'], ['13–15', '4.5'], ['10–12', '4']];
  var TYPES = [
    ['✍️', 'Viết', 'Form / Note / Table / Flow-chart / Summary Completion', 'Điền từ vào tờ đơn, ghi chú, bảng, sơ đồ quy trình hoặc bản tóm tắt, đúng <b>giới hạn số từ</b> đề cho.'],
    ['✍️', 'Viết', 'Sentence Completion', 'Điền từ để hoàn thành câu, đúng giới hạn số từ.'],
    ['✍️', 'Viết', 'Short-answer Questions', 'Trả lời câu hỏi ngắn, đúng giới hạn số từ.'],
    ['🗺', 'Chọn', 'Map / Plan / Diagram Labelling', 'Chọn nhãn đúng cho các vị trí còn thiếu trên bản đồ, sơ đồ mặt bằng hoặc hình vẽ.'],
    ['🔘', 'Chọn', 'Multiple Choice', 'Chọn <b>1</b> đáp án trong A–C, hoặc chọn <b>2–3</b> đáp án trong A–E.'],
    ['🔗', 'Chọn', 'Matching', 'Nối đặc điểm, quan điểm… với đối tượng tương ứng.']
  ];
  var FLOW = [
    ['Phần mở đầu + hướng dẫn Part 1', 'Đọc trước câu hỏi, xác định dạng câu hỏi, áp dụng kỹ năng trước khi nghe cho dạng đó (gạch từ khoá, đoán loại từ cần điền).'],
    ['Khi audio Part 1 bắt đầu', 'Tập trung nghe. <b>Nghe đến đâu trả lời đến đó.</b> Câu nào lỡ thì bỏ qua ngay, chuyển sang câu tiếp theo.'],
    ['Part 1 kết thúc, sang hướng dẫn Part 2', 'Đọc ngay câu hỏi Part 2. <b>Không</b> quay lại kiểm tra Part 1.'],
    ['Part 2 → Part 3 → Part 4', 'Lặp lại đúng chu trình trên cho từng phần.'],
    ['2 phút cuối (sau khi audio kết thúc)', 'Điền nốt câu còn trống, kiểm tra chính tả, số ít/số nhiều và chắc chắn không điền lệch câu.']
  ];
  var PREP = [
    ['🎯', 'Học kỹ năng nghe', 'Không chỉ bật băng rồi làm đề. Học cách xác định bối cảnh, <b>dự đoán đáp án</b>, nghe hội thoại nhiều người, nhận ra <b>từ đồng nghĩa (paraphrase)</b>, phân biệt thái độ và nhận biết <b>bẫy gây nhiễu</b>.'],
    ['📝', 'Nghe – viết đúng chính tả', 'Cần vốn từ, nghe đúng phát âm, âm đuôi, nối âm và nhiều giọng (Anh, Mỹ, Úc, Canada, New Zealand). Luyện <b>nghe chép chính tả</b> từ dễ đến khó.'],
    ['🧩', 'Nắm chắc 6 dạng bài', 'Hiểu yêu cầu và cách làm từng dạng, rồi luyện riêng theo dạng trước khi làm full test.'],
    ['🔁', 'Luyện thứ tự làm bài', 'Vì chỉ nghe một lần, hãy dùng <b>cùng một quy trình</b> mỗi lần luyện để không bị rối và không thiếu thời gian.'],
    ['📈', 'Luyện có chiến lược', 'Tối đa điểm ở <b>Part 1–2</b> (dễ hơn) rồi mới tới Part 3–4. Luôn chữa bài: làm lại câu sai, hiểu vì sao sai, ghi lại từ mới. <b>Chất lượng hơn số lượng.</b>'],
    ['🖥', 'Thành thạo thi trên máy', 'Làm quen giao diện và thao tác. Nếu thi lần đầu, nên đăng ký <b>thi thử</b> tại IDP hoặc British Council.']
  ];
  var EXAM = [
    ['🧘', 'Bình tĩnh, tập trung', 'Listening là bài thi đầu tiên nên tâm lý rất quan trọng. Hít thở sâu; nếu dễ run, hãy luyện nhiều lần trong điều kiện như thi thật.'],
    ['⏭', 'Không dừng lại ở câu lỡ', 'Lỡ câu nào thì bỏ qua hoặc chọn tạm, đánh dấu để 2 phút cuối quay lại. Dừng lại nghĩ sẽ làm lỡ tiếp nhiều câu sau.'],
    ['🔍', 'Đọc kỹ yêu cầu', 'Đặc biệt là <b>giới hạn số từ</b> (NO MORE THAN TWO WORDS…). “Cẩn tắc vô áy náy”.'],
    ['🔠', 'Viết IN HOA', 'Bật <b>Caps Lock</b> khi điền đáp án để không mất điểm vì quên viết hoa tên riêng.'],
    ['🔢', 'Viết số bằng chữ số', 'Viết <b>100</b> thay vì ONE HUNDRED để tránh sai chính tả.'],
    ['✏️', 'Không để trống', 'Sai không bị trừ điểm, nên 2 phút cuối hãy đoán cho đủ 40 câu.'],
    ['✅', 'Kiểm tra lại', 'Soát chính tả, số ít/số nhiều và vị trí đáp án (không lệch câu), kể cả khi bạn rất tự tin.']
  ];

  function lesson() {
    var open = true; try { open = localStorage.getItem(KEY) !== '0'; } catch (e) { }
    return '<details class="ilg"' + (open ? ' open' : '') + '><summary><span class="ilg-k">Bài 1 · Lý thuyết</span><b>Tổng quan IELTS Listening</b><span class="ilg-s">Cấu trúc đề, thang điểm, 6 dạng câu hỏi, quy trình làm bài và mẹo tăng điểm</span><i class="ilg-ch">⌄</i></summary><div class="ilg-in">' +
      '<div class="ilg-stats">' + STATS.map(function (s) { return '<div><span>' + s[0] + '</span><b>' + s[1] + '</b><small>' + s[2] + '</small></div>'; }).join('') + '</div>' +
      '<ul class="ilg-facts">' + FACTS.map(function (f) { return '<li>' + f + '</li>'; }).join('') + '</ul>' +

      '<h3 class="ilg-h"><span>1</span>Cấu trúc 4 phần</h3><p class="ilg-p">Độ khó tăng dần từ Part 1 đến Part 4. Mỗi phần 10 câu.</p>' +
      '<div class="ilg-secs">' + SECS.map(function (s) {
        return '<div class="ilg-sec"><div class="ilg-sec-t"><span class="ilg-no">Part ' + s.n + '</span><span class="ilg-tag">' + s.k + '</span></div><b>' + s.t + '</b><p>' + s.d + '</p><p class="ilg-ex"><i>Ví dụ:</i> ' + s.ex + '</p><div class="ilg-lv" title="Độ khó">' + [1, 2, 3, 4].map(function (i) { return '<i' + (i <= s.lv ? ' class="on"' : '') + '></i>'; }).join('') + '<span>độ khó</span></div></div>';
      }).join('') + '</div>' +

      '<h3 class="ilg-h"><span>2</span>Thang điểm</h3><p class="ilg-p">Số câu đúng (trên 40) quy ra band. Thang này <b>có thể điều chỉnh nhẹ</b> theo độ khó của từng đề để công bằng giữa các ngày thi.</p>' +
      '<div class="ilg-bands">' + BANDS.map(function (b) { return '<div><b>' + b[1] + '</b><span>' + b[0] + ' câu</span></div>'; }).join('') + '</div>' +
      '<div class="ilg-calc"><label>Bạn đúng bao nhiêu câu? <input type="number" min="0" max="40" inputmode="numeric" data-ilg="calc" placeholder="0–40"></label><span class="ilg-out" id="ilgOut">→ Band ước tính: …</span></div>' +

      '<h3 class="ilg-h"><span>3</span>6 dạng câu hỏi</h3><p class="ilg-p">Mỗi phần có 1–3 dạng. Không đề nào có đủ cả 6 dạng, nhưng phải nắm chắc tất cả vì không biết trước sẽ gặp dạng nào. Có dạng phải <b>tự viết</b> đáp án, có dạng chỉ cần <b>chọn</b>.</p>' +
      '<div class="ilg-types">' + TYPES.map(function (t) { return '<div class="ilg-type"><div class="ilg-type-h"><span>' + t[0] + '</span><b>' + t[2] + '</b><em class="' + (t[1] === 'Viết' ? 'w' : 'c') + '">' + t[1] + '</em></div><p>' + t[3] + '</p></div>'; }).join('') + '</div>' +

      '<h3 class="ilg-h"><span>4</span>Quy trình làm bài</h3><p class="ilg-p">Chỉ được nghe một lần, nên hãy luyện thuộc quy trình này và dùng nó ở mọi lần luyện đề.</p>' +
      '<ol class="ilg-flow">' + FLOW.map(function (f) { return '<li><b>' + f[0] + '</b><p>' + f[1] + '</p></li>'; }).join('') + '</ol>' +
      '<div class="ilg-note">💡 Một số người chọn cách ghi chú (take note) khi nghe rồi mới chọn đáp án sau. Quy trình ở trên là <b>trả lời ngay khi nghe</b>, phù hợp với đa số người học.</div>' +

      '<h3 class="ilg-h"><span>5</span>Trong giai đoạn ôn luyện</h3>' +
      '<div class="ilg-tips">' + PREP.map(tip).join('') + '</div>' +
      '<div class="ilg-note">🎧 Nghe không chỉ khó ở tiếng Anh mà còn ở <b>sự tập trung</b>: với Reading lỡ mất tập trung còn đọc lại được, với Listening thì không. Hãy luyện nghe chủ động, mắt luôn theo câu hỏi.</div>' +

      '<h3 class="ilg-h"><span>6</span>Trong phòng thi</h3>' +
      '<div class="ilg-tips">' + EXAM.map(tip).join('') + '</div>' +
      '<p class="ilg-p" style="margin-top:14px">Xem thêm: <a href="https://www.youtube.com/watch?v=chs_XU3OBOA" target="_blank" rel="noopener">video hướng dẫn quy trình thi Listening trên máy của IDP</a>.</p>' +
      '</div></details>';
  }
  function tip(t) { return '<div class="ilg-tip"><span>' + t[0] + '</span><div><b>' + t[1] + '</b><p>' + t[2] + '</p></div></div>'; }
  function band(n) { var lo = [39, 37, 35, 32, 30, 26, 23, 18, 16, 13, 10], b = ['9', '8.5', '8', '7.5', '7', '6.5', '6', '5.5', '5', '4.5', '4']; for (var i = 0; i < lo.length; i++) if (n >= lo[i]) return b[i]; return 'dưới 4'; }

  var base = VIEWS.il;
  /* Trang Listening chỉ gồm bài giảng và đề do người dùng gửi (không còn đề mẫu, không còn ô AI soạn đề). */
  /* Danh mục của trang Listening. Mỗi mục: [id, biểu tượng, tên, mô tả, hàm trả về nội dung (rỗng = chưa có bài)]. */
  function bankHtml() { var arr = ((window.IDATA || {}).listening) || []; if (!arr.length) return ''; var h = base(), i = h.indexOf('📚 Kho đề'); return i >= 0 ? h.slice(h.lastIndexOf('<div class="panel">', i)) : ''; }
  var LCATS = window.ILCATS = [
    ['guide', '🧭', 'Hướng dẫn làm các dạng câu hỏi trong IELTS Listening', 'Tổng quan bài thi và cách làm từng dạng câu hỏi', lesson],
    ['dict-word', '🔤', 'Luyện nghe chính tả từ vựng', 'Nghe và viết đúng từng từ', null],
    ['dict-topic', '🗂', 'Luyện nghe chính tả theo chủ đề (cơ bản - nâng cao)', 'Chép chính tả đoạn ngắn theo chủ đề', null],
    ['dict-ielts', '📝', 'Luyện nghe chính tả đề IELTS', 'Chép chính tả từ audio đề thi thật', null],
    ['practice', '🎯', 'PRACTICE ZONE', 'Luyện theo dạng bài, theo part và full test', bankHtml],
    ['review', '🔎', 'Chữa đề IELTS chi tiết', 'Phân tích đáp án, bẫy và paraphrase', null],
    ['vocab', '📚', 'Tổng hợp từ vựng theo chủ đề', 'Từ vựng hay gặp trong Listening', null],
    ['flash', '🃏', 'Ôn tập Flashcards', 'Ôn lại từ vựng Listening bằng thẻ', null]
  ];
  function curCat() { var c = 'guide'; try { c = localStorage.getItem('il.cat') || 'guide'; } catch (e) { } return LCATS.some(function (x) { return x[0] === c; }) ? c : 'guide'; }
  function empty(c) { return '<div class="ilc-empty"><div>' + c[1] + '</div><b>Chưa có bài trong mục này</b><p>Gửi nội dung bài học hoặc đề cho Claude, bài sẽ được soạn vào đây.</p></div>'; }
  VIEWS.il = function () {
    var cur = curCat(), c = LCATS.filter(function (x) { return x[0] === cur; })[0], body = c[4] ? c[4]() : '';
    return '<h1>Listening</h1><p class="muted" style="margin-top:0">Bài giảng và đề luyện IELTS Listening.</p>' +
      '<div class="ilc"><nav class="ilc-nav">' + LCATS.map(function (x, i) { var has = x[4] && x[4](); return '<button class="ilc-it' + (x[0] === cur ? ' on' : '') + '" data-ilcat="' + x[0] + '"><span class="ilc-ic">' + x[1] + '</span><span class="ilc-nm">' + E(x[2]) + '</span>' + (has ? '' : '<span class="ilc-soon">trống</span>') + '</button>'; }).join('') + '</nav>' +
      '<div class="ilc-pane"><div class="ilc-h"><span>' + c[1] + '</span><div><b>' + E(c[2]) + '</b><small>' + E(c[3]) + '</small></div></div>' + (body || empty(c)) + '</div></div>';
  };
  D.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-ilcat]'); if (!b) return;
    try { localStorage.setItem('il.cat', b.dataset.ilcat); } catch (x) { }
    render(); var p = D.querySelector('.ilc-pane'); if (p && innerWidth < 900) p.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  D.addEventListener('toggle', function (e) { if (e.target.classList && e.target.classList.contains('ilg')) { try { localStorage.setItem(e.target.dataset.k || KEY, e.target.open ? '1' : '0'); } catch (x) { } } }, true);
  D.addEventListener('input', function (e) {
    if (!e.target.dataset || e.target.dataset.ilg !== 'calc') return;
    var v = e.target.value.trim(), o = D.getElementById('ilgOut'), n = Math.round(+v); if (!o) return;
    o.textContent = v === '' || isNaN(n) ? '→ Band ước tính: …' : n < 0 || n > 40 ? '→ Nhập từ 0 đến 40' : '→ Band ước tính: ' + band(n);
  });

  var css = D.createElement('style');
  css.textContent = [
    '.ilg{margin:0 0 18px;border:1px solid var(--line);border-radius:22px;background:var(--surface);box-shadow:var(--shadow);overflow:hidden}',
    '.ilg>summary{list-style:none;cursor:pointer;display:grid;grid-template-columns:1fr auto;gap:2px 12px;padding:20px 22px;background:radial-gradient(60% 140% at 100% 0%,rgba(74,140,255,.18),transparent 60%),linear-gradient(130deg,color-mix(in srgb,var(--sky,#4a8cff) 10%,var(--surface)),var(--surface))}',
    '.ilg>summary::-webkit-details-marker{display:none}.ilg-k{grid-column:1;font-size:11.5px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:var(--sky,#4a8cff)}',
    '.ilg>summary b{grid-column:1;font-family:var(--serif,Georgia,serif);font-size:clamp(21px,2.6vw,27px);font-weight:600;line-height:1.2}.ilg-s{grid-column:1;color:var(--muted);font-size:14px}',
    '.ilg-ch{grid-column:2;grid-row:1/4;align-self:center;font-style:normal;font-size:22px;width:38px;height:38px;border-radius:50%;display:grid;place-items:center;background:var(--bg);border:1px solid var(--line);transition:transform .2s}.ilg[open] .ilg-ch{transform:rotate(180deg)}',
    '.ilg-in{padding:6px 22px 22px}',
    '.ilg-stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(118px,1fr));gap:10px;margin:14px 0}.ilg-stats div{display:flex;flex-direction:column;align-items:center;text-align:center;padding:12px 8px;border-radius:16px;background:var(--surface2);border:1px solid var(--line)}.ilg-stats span{font-size:20px}.ilg-stats b{font-size:21px;line-height:1.3}.ilg-stats small{color:var(--muted);font-size:12px}',
    '.ilg-facts{margin:6px 0 4px;padding:0;list-style:none;display:grid;gap:6px}.ilg-facts li{position:relative;padding:8px 12px 8px 32px;border-radius:12px;background:color-mix(in srgb,var(--surface2) 60%,transparent);font-size:14.5px;line-height:1.55}.ilg-facts li:before{content:"✓";position:absolute;left:12px;top:8px;color:var(--sky,#4a8cff);font-weight:700}',
    '.ilg-h{display:flex;align-items:center;gap:10px;margin:26px 0 6px;font-size:19px}.ilg-h span{width:28px;height:28px;flex:none;border-radius:9px;display:grid;place-items:center;font-size:14px;background:var(--sky,#4a8cff);color:#fff}',
    '.ilg-p{margin:0 0 10px;color:var(--muted);font-size:14.5px;line-height:1.6}.ilg-p b{color:var(--text)}',
    '.ilg-secs{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:12px}.ilg-sec{padding:14px 16px;border-radius:16px;background:var(--surface2);border:1px solid var(--line);display:flex;flex-direction:column;gap:4px}',
    '.ilg-sec-t{display:flex;justify-content:space-between;align-items:center;gap:8px}.ilg-no{font-weight:800;color:var(--sky,#4a8cff)}.ilg-tag{font-size:12px;font-weight:600;padding:2px 9px;border-radius:999px;background:var(--bg);color:var(--muted)}',
    '.ilg-sec b{font-size:16.5px}.ilg-sec p{margin:0;font-size:14px;line-height:1.55}.ilg-ex{color:var(--muted)}.ilg-lv{display:flex;align-items:center;gap:4px;margin-top:auto;padding-top:6px}.ilg-lv i{width:18px;height:6px;border-radius:3px;background:var(--line)}.ilg-lv i.on{background:var(--sky,#4a8cff)}.ilg-lv span{font-size:11.5px;color:var(--muted);margin-left:4px}',
    '.ilg-bands{display:grid;grid-template-columns:repeat(auto-fill,minmax(84px,1fr));gap:8px}.ilg-bands div{text-align:center;padding:10px 4px;border-radius:14px;border:1px solid var(--line);background:var(--surface2)}.ilg-bands b{display:block;font-size:20px;color:var(--sky,#4a8cff)}.ilg-bands span{font-size:12px;color:var(--muted)}',
    '.ilg-calc{display:flex;flex-wrap:wrap;align-items:center;gap:10px 14px;margin-top:10px;padding:10px 14px;border-radius:14px;border:1px dashed var(--line)}.ilg-calc label{display:flex;align-items:center;gap:8px;font-size:14px}.ilg-calc input{width:80px!important;min-height:36px!important}.ilg-out{font-weight:700;color:var(--sky,#4a8cff)}',
    '.ilg-types{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:10px}.ilg-type{padding:12px 14px;border-radius:14px;border:1px solid var(--line);background:var(--surface2)}.ilg-type-h{display:flex;align-items:center;gap:8px}.ilg-type-h b{flex:1;font-size:14.5px}.ilg-type-h em{font-style:normal;font-size:11.5px;font-weight:700;padding:2px 9px;border-radius:999px}.ilg-type-h em.w{background:color-mix(in srgb,#e2a33b 22%,transparent);color:#c98a1c}.ilg-type-h em.c{background:color-mix(in srgb,var(--sky,#4a8cff) 18%,transparent);color:var(--sky,#4a8cff)}.ilg-type p{margin:6px 0 0;font-size:14px;line-height:1.55;color:var(--muted)}',
    '.ilg-flow{list-style:none;counter-reset:f;margin:0;padding:0;display:grid;gap:0}.ilg-flow li{counter-increment:f;position:relative;padding:4px 0 14px 46px}.ilg-flow li:before{content:counter(f);position:absolute;left:0;top:2px;width:30px;height:30px;border-radius:50%;display:grid;place-items:center;font-weight:700;font-size:14px;background:color-mix(in srgb,var(--sky,#4a8cff) 16%,var(--surface));color:var(--sky,#4a8cff);border:1px solid color-mix(in srgb,var(--sky,#4a8cff) 40%,var(--line))}.ilg-flow li:not(:last-child):after{content:"";position:absolute;left:15px;top:34px;bottom:0;width:2px;background:var(--line)}.ilg-flow b{font-size:15px}.ilg-flow p{margin:2px 0 0;font-size:14px;line-height:1.55;color:var(--muted)}',
    '.ilg-note{margin:12px 0 0;padding:11px 14px;border-radius:14px;font-size:14px;line-height:1.55;background:color-mix(in srgb,#e2a33b 12%,var(--surface2));border-left:3px solid #e2a33b}',
    '.ilg-tips{display:grid;grid-template-columns:repeat(auto-fit,minmax(270px,1fr));gap:10px}.ilg-tip{display:flex;gap:12px;padding:12px 14px;border-radius:14px;border:1px solid var(--line);background:var(--surface2)}.ilg-tip>span{font-size:20px;line-height:1.2}.ilg-tip b{font-size:15px}.ilg-tip p{margin:3px 0 0;font-size:14px;line-height:1.55;color:var(--muted)}.ilg-tip p b,.ilg-type p b,.ilg-sec p b,.ilg-flow p b{color:var(--text);font-size:inherit}',
    '.ilc{display:grid;grid-template-columns:290px minmax(0,1fr);gap:18px;align-items:start}',
    '.ilc-nav{position:sticky;top:12px;display:flex;flex-direction:column;padding:6px;border-radius:18px;border:1px solid var(--line);background:var(--surface);box-shadow:var(--shadow)}',
    '.ilc-it{all:unset;box-sizing:border-box;cursor:pointer;display:flex;align-items:center;gap:10px;padding:12px 12px;border-radius:12px;font-size:14.5px;line-height:1.4;color:var(--text)}.ilc-it+.ilc-it{margin-top:2px}.ilc-it:hover{background:var(--surface2)}',
    '.ilc-it.on{background:color-mix(in srgb,var(--sky,#4a8cff) 16%,var(--surface));box-shadow:inset 3px 0 0 var(--sky,#4a8cff);font-weight:600}.ilc-ic{font-size:17px;flex:none}.ilc-nm{flex:1;min-width:0}.ilc-soon{flex:none;font-size:10.5px;padding:1px 7px;border-radius:999px;background:var(--surface2);color:var(--muted)}',
    '.ilc-pane{min-width:0}.ilc-h{display:flex;align-items:center;gap:12px;margin:0 0 12px}.ilc-h>span{font-size:26px}.ilc-h b{display:block;font-size:19px;line-height:1.3}.ilc-h small{color:var(--muted);font-size:13.5px}',
    '.ilc-empty{text-align:center;padding:44px 20px;border-radius:20px;border:1px dashed var(--line);background:var(--surface)}.ilc-empty div{font-size:38px}.ilc-empty b{display:block;margin:6px 0 4px;font-size:16px}.ilc-empty p{margin:0;color:var(--muted);font-size:14px}',
    '@media(max-width:900px){.ilc{grid-template-columns:1fr}.ilc-nav{position:static;display:grid;grid-template-columns:1fr 1fr;gap:4px}.ilc-it+.ilc-it{margin-top:0}.ilc-it{padding:10px;font-size:13px;align-items:flex-start}.ilc-soon{display:none}.ilc-it.on{box-shadow:inset 0 0 0 1.5px var(--sky,#4a8cff)}}',
    '@media(max-width:600px){.ilg>summary{padding:16px}.ilg-in{padding:4px 14px 16px}.ilg-stats{grid-template-columns:repeat(3,1fr)}.ilg-stats div{padding:10px 4px}.ilg-stats b{font-size:18px}}'
  ].join('\n');
  D.head.appendChild(css);
})();
