/* gm-conditionals.js (v91): chủ điểm Câu điều kiện: phần Hiểu sâu + bài tập đủ các dạng (điền, chọn, viết, sửa lỗi,
   sắp xếp, đọc hiểu, nghe chép). Lý thuyết nằm ở pack_grammar_conditionals_lentrinh.json. Cần gmx2.js (window.GX).
   Câu bài tập viết mới, không chép ví dụ của phần lý thuyết. */
(function () {
  window.GDEEP = window.GDEEP || {};
  window.GDEEP['gm-conditionals'] = {
    core: "Câu điều kiện = <b>NẾU (giả định)</b> + <b>THÌ (kết quả)</b>. Điều quyết định dùng thì nào là người nói thấy giả định đó <b>gần hay xa sự thật</b>. Có thể xảy ra → giữ thì hiện tại (loại 0, 1). Trái với hiện tại → lùi một bậc về quá khứ đơn (loại 2). Trái với quá khứ → lùi thêm một bậc về quá khứ hoàn thành (loại 3). Lùi thì ở đây là <b>tín hiệu “không có thật”</b>, không phải để nói về quá khứ: <i>If I <b>had</b> a car now…</i> vẫn là hiện tại.",
    memo: "<b>0 – 1 – 2 – 3 = Thật – Có thể – Tưởng tượng – Tiếc nuối.</b> Vế if lùi thì: hiện tại → quá khứ → quá khứ hoàn thành. Vế kết quả đi theo: will → would → would have.",
    vn: [
      "Tiếng Việt chỉ cần “nếu… thì…”, động từ không đổi. Tiếng Anh bắt buộc đổi thì để báo mức độ có thật: “Nếu tôi giàu…” phải là <i>If I <b>were</b> rich</i> (không phải <i>If I am rich</i>) khi thực tế bạn không giàu.",
      "Người Việt hay thêm will vào vế if vì nghĩ “nếu mai trời <b>sẽ</b> mưa”: ✘ <i>If it will rain</i> → ✔ <i>If it <b>rains</b></i>. Vế if đã ngầm chỉ tương lai.",
      "“Nếu… thì đã…” (tiếc nuối quá khứ) phải dùng loại 3 ở <b>cả hai vế</b>: ✘ <i>If I studied, I would pass</i> (nói về quá khứ) → ✔ <i>If I <b>had studied</b>, I <b>would have passed</b>.</i>",
      "“Trừ khi” = <b>unless</b>, mà unless đã là phủ định: ✘ <i>unless you don’t hurry</i> → ✔ <i>unless you hurry</i>.",
      "“Ước gì” tiếng Việt không đổi động từ, tiếng Anh phải lùi thì: ước hiện tại → quá khứ đơn; ước quá khứ → had + VP2: <i>I wish I <b>knew</b> / I wish I <b>had known</b>.</i>"
    ],
    steps: [
      "Giả định nói về <b>lúc nào</b>? (tương lai / hiện tại / quá khứ) và nó <b>có thể xảy ra</b> hay <b>trái sự thật</b>?",
      "Sự thật luôn đúng, thói quen → <b>loại 0</b>: If + HTĐ, HTĐ.",
      "Có thể xảy ra ở hiện tại / tương lai → <b>loại 1</b>: If + HTĐ, will / can / may + V.",
      "Trái sự thật ở hiện tại hoặc tương lai khó xảy ra → <b>loại 2</b>: If + QKĐ (were), would + V.",
      "Trái sự thật trong quá khứ → <b>loại 3</b>: If + had VP2, would have VP2.",
      "Hai vế khác thời gian (vd. hôm qua → bây giờ) → <b>kết hợp</b>: chọn dạng của từng vế theo thời gian của chính vế đó.",
      "Thấy Should / Were / Had đứng đầu câu không có if → <b>đảo ngữ</b> loại 1 / 2 / 3."
    ],
    pairs: [
      { a: ["If it rains, we will cancel the match.", "Nếu trời mưa, chúng tôi sẽ hủy trận đấu. (có thể mưa thật)"], b: ["If it rained, we would cancel the match.", "Nếu (lỡ) trời mưa, chúng tôi sẽ hủy trận. (người nói thấy khả năng mưa rất thấp)"], why: "Cùng nói về tương lai, nhưng <b>loại 1</b> = thấy có khả năng thật; <b>loại 2</b> = chỉ là tưởng tượng, khả năng thấp." },
      { a: ["If I had a car, I would drive you home.", "Nếu tôi có ô tô, tôi sẽ chở bạn về. (bây giờ tôi không có)"], b: ["If I had had a car, I would have driven you home.", "Nếu hồi đó tôi có ô tô, tôi đã chở bạn về rồi. (hôm đó tôi không có)"], why: "<b>Loại 2</b> trái với hiện tại; <b>loại 3</b> trái với quá khứ, cả hai vế đều lùi thêm một bậc." },
      { a: ["If I had slept more, I would have felt better yesterday.", "Nếu tôi ngủ nhiều hơn, hôm qua tôi đã thấy khỏe hơn."], b: ["If I had slept more, I would feel better now.", "Nếu tôi ngủ nhiều hơn (tối qua), bây giờ tôi đã thấy khỏe hơn."], why: "Câu A: kết quả ở quá khứ → would have VP2. Câu B: kết quả ở <b>hiện tại</b> (now) → would + V: đó là <b>câu điều kiện kết hợp</b>." },
      { a: ["Unless you call me, I’ll wait at the station.", "Trừ khi bạn gọi, tôi sẽ đợi ở ga."], b: ["If you don’t call me, I’ll wait at the station.", "Nếu bạn không gọi, tôi sẽ đợi ở ga."], why: "<b>Unless = if … not</b>, nên sau unless dùng khẳng định (call), sau if dùng phủ định (don’t call)." },
      { a: ["I wish I lived near the sea.", "Ước gì tôi sống gần biển. (bây giờ không sống gần biển)"], b: ["I wish I had lived near the sea.", "Ước gì hồi đó tôi đã sống gần biển. (quá khứ không sống)"], why: "Ước về hiện tại → <b>quá khứ đơn</b>; ước về quá khứ → <b>had + VP2</b>." }
    ],
    errs: [
      ["If it will rain tomorrow, we will stay home.", "If it rains tomorrow, we will stay home.", "Vế if của loại 1 dùng <b>hiện tại đơn</b>, không dùng will."],
      ["If I am you, I would apologise.", "If I were you, I would apologise.", "Lời khuyên “nếu tôi là bạn” là điều không thể → loại 2, to be dùng <b>were</b>."],
      ["If she studied harder last year, she would have passed.", "If she had studied harder last year, she would have passed.", "Có “last year” và vế sau would have → loại 3, vế if phải là <b>had + VP2</b>."],
      ["If I would have known, I would have told you.", "If I had known, I would have told you.", "Không dùng would trong vế if. Loại 3: <b>If + had VP2</b>."],
      ["Unless you don't hurry, you'll miss the bus.", "Unless you hurry, you'll miss the bus.", "Unless đã có nghĩa phủ định (= if … not)."],
      ["I wish I can speak Chinese.", "I wish I could speak Chinese.", "Ước về hiện tại → lùi thì: can → <b>could</b>."],
      ["Hadn't I seen the sign, I would have got lost.", "Had I not seen the sign, I would have got lost.", "Đảo ngữ phủ định không viết tắt: <b>Had I not</b> + VP2."],
      ["If I had eaten breakfast, I wouldn't have been hungry now.", "If I had eaten breakfast, I wouldn't be hungry now.", "Có “now” → kết quả ở hiện tại → would + V (câu kết hợp)."]
    ],
    quiz: [
      { q: "If you ___ water to 100°C, it boils.", o: ["heat", "will heat", "heated", "had heated"], a: 0, why: "Chân lý → loại 0: If + HTĐ, HTĐ." },
      { q: "If I ___ you, I would take the job.", o: ["am", "were", "will be", "had been"], a: 1, why: "Lời khuyên, không có thật → loại 2, dùng were." },
      { q: "We ___ the train if we had left five minutes earlier.", o: ["will catch", "would catch", "would have caught", "caught"], a: 2, why: "Vế if là had left (quá khứ) → loại 3: would have + VP2." },
      { q: "___ you need anything, just ring the bell.", o: ["Had", "Were", "Should", "Unless"], a: 2, why: "Đảo ngữ loại 1: Should + S + V." },
      { q: "I wish I ___ to the party last night. It sounds amazing.", o: ["went", "had gone", "would go", "go"], a: 1, why: "Tiếc về quá khứ (last night) → wish + had VP2." }
    ],
    ielts: {
      x: "Trong IELTS Writing Task 2 và Speaking, câu điều kiện giúp bạn <b>nêu hệ quả</b> và <b>đề xuất giải pháp</b>: loại 1 cho dự đoán thực tế, loại 2 cho giả định chính sách, đảo ngữ (Should / Were) để nâng độ trang trọng. Dùng đa dạng loại câu và từ nối (unless, provided that, as long as) là điểm cộng cho tiêu chí <b>Grammatical Range</b>.",
      ex: [
        ["If governments invested more in public transport, traffic congestion would ease considerably.", "Nếu chính phủ đầu tư nhiều hơn vào giao thông công cộng, ùn tắc sẽ giảm đáng kể."],
        ["Unless stricter laws are introduced, plastic waste will continue to rise.", "Nếu không ban hành luật nghiêm hơn, rác thải nhựa sẽ tiếp tục tăng."],
        ["Were cities to ban cars from their centres, air quality would improve dramatically.", "Nếu các thành phố cấm ô tô vào trung tâm, chất lượng không khí sẽ cải thiện rõ rệt."],
        ["If I had known about the course earlier, I would have signed up straight away.", "Nếu tôi biết về khóa học sớm hơn, tôi đã đăng ký ngay. (Speaking: kể chuyện quá khứ)"]
      ]
    }
  };

  var G = window.GX; if (!G) return;
  var S = G.S, mcq = G.mcq, rew = G.rew, comb = G.comb, dict = G.dict, fix = G.fix, match = G.match;
  /* op = 3 phương án nhiễu soạn tay (gm-tap.js dùng trước phương án tự sinh), nhắm đúng chỗ dễ nhầm: will / would / had / would have */
  function fill(q, a, exp, op) { var o = G.fill(q, a, exp); if (op) o.op = op; return o; }
  function fx(pre, bad, post, a, exp, op) { var o = G.fx(pre, bad, post, a, exp); if (op) o.op = [bad].concat(op); return o; }
  function cz(tx, bl, exp, q) { var o = G.cz(tx, bl.map(function (b) { return [b[0], b[1]]; }), exp, q); o.b.forEach(function (b, j) { if (bl[j][2]) b.op = bl[j][2]; }); return o; }
  function bx(box, items) { items.forEach(function (q) { q.bx = box; }); return items; }
  function order(s, vi, exp) { return { t: 'order', q: 'Sắp xếp các từ thành câu hoàn chỉnh (chú ý dấu phẩy):', a: [s], vi: vi, exp: exp }; }
  function K(set, k) { set.kind = k; return set; }
  function rd(passage, q, o, a, exp) { var m = mcq(q, o, a, exp); m.ctx = passage; m.rd = true; return m; }
  var D = 'dien', C = 'chon', V = 'viet', F = 'sua', X = 'xep', N = 'nghe', R = 'doc';
  var T1 = 'Loại 1: If + hiện tại đơn, will / can / may + V nguyên mẫu.';
  var T2 = 'Loại 2: If + quá khứ đơn (be → were), would / could / might + V nguyên mẫu.';
  var T3 = 'Loại 3: If + had + VP2, would / could / might + have + VP2.';

  G.add('gm-conditionals', [
    /* ================= ĐIỀN TỪ ================= */
    K(S('Điền từ: loại 0 và loại 1', 1, 'Chia động từ trong ngoặc cho đúng (loại 0 hoặc loại 1).', [
      fill('If you mix red and yellow, you ____ (get) orange.', ['get'], 'Đây là sự thật luôn đúng (pha màu) → <b>loại 0</b>: If + HTĐ, <b>HTĐ</b>. Chủ ngữ you → get (không thêm s).', ['will get', 'got', 'gets']),
      fill('If it ____ (rain) this afternoon, we will move the class indoors.', ['rains'], 'Vế kết quả có <b>will move</b> + “this afternoon” → <b>loại 1</b>. Vế if dùng HIỆN TẠI ĐƠN, chủ ngữ it → <b>rains</b>. Không viết will rain.', ['will rain', 'rained', 'would rain']),
      fill('If you ____ (not / water) these plants, they die within a week.', ['don’t water', 'do not water'], 'Kết quả là hiện tại đơn (die) và nói về điều luôn xảy ra → <b>loại 0</b>. Phủ định với you → <b>don’t water</b>.', ['won’t water', 'didn’t water', 'doesn’t water']),
      fill('My mum ____ (be) angry if I come home after midnight.', ['will be'], 'Vế if (come) là hiện tại đơn, nói về một tình huống có thể xảy ra → <b>loại 1</b>, kết quả will + V: <b>will be</b>.', ['is', 'would be', 'was']),
      fill('If Minh ____ (finish) his homework early, he can play football.', ['finishes'], 'Kết quả “can play” → loại 1. Vế if hiện tại đơn, chủ ngữ ngôi 3 số ít (Minh) → <b>finishes</b> (thêm -es vì tận cùng -sh).', ['will finish', 'finished', 'finish']),
      fill('If you press this button, the machine ____ (start).', ['starts'], 'Cách một chiếc máy luôn hoạt động → <b>loại 0</b>, HTĐ: the machine → <b>starts</b>.', ['will start', 'started', 'would start']),
      fill('We ____ (miss) the bus if we don’t leave now.', ['will miss'], 'Cảnh báo một việc có thể xảy ra ngay → <b>loại 1</b>: will + V → <b>will miss</b>.', ['would miss', 'miss', 'missed'])
    ]), D),
    K(S('Điền từ: loại 2 (không có thật ở hiện tại)', 2, 'Chia động từ trong ngoặc theo câu điều kiện loại 2.', [
      fill('If I ____ (have) more free time, I would learn to play the piano.', ['had'], 'Vế sau “would learn” → <b>loại 2</b> (thực tế tôi không có nhiều thời gian). Vế if dùng <b>quá khứ đơn</b>: have → <b>had</b>.', ['have', 'will have', 'would have']),
      fill('If my grandparents lived closer, we ____ (visit) them every weekend.', ['would visit'], 'Vế if “lived” là quá khứ đơn nói về hiện tại → <b>loại 2</b>. Kết quả: would + V → <b>would visit</b>.', ['will visit', 'visit', 'would have visited']),
      fill('If I ____ (be) you, I would talk to the teacher.', ['were', 'was'], '“If I were you” = lời khuyên, điều không thể → <b>loại 2</b>. Với mọi chủ ngữ nên dùng <b>were</b> (was cũng gặp trong văn nói).', ['am', 'will be', 'had been']),
      fill('She ____ (not / feel) so tired if she went to bed earlier.', ['wouldn’t feel', 'would not feel'], 'Vế if “went” quá khứ đơn → loại 2. Kết quả phủ định: <b>wouldn’t feel</b>.', ['won’t feel', 'didn’t feel', 'wouldn’t have felt']),
      fill('If they ____ (know) the answer, they would tell us.', ['knew'], 'Loại 2: vế if dùng quá khứ đơn. know là động từ bất quy tắc → <b>knew</b>.', ['know', 'will know', 'had known']),
      fill('What ____ you do if you won a million dollars?', ['would'], 'Vế if “won” là quá khứ đơn, chuyện tưởng tượng → <b>loại 2</b>. Câu hỏi ở vế kết quả: What + <b>would</b> + you + do…?', ['will', 'did', 'do']),
      fill('If the bus ____ (not / be) so crowded, I would take it every day.', ['weren’t', 'were not', 'wasn’t', 'was not'], 'Loại 2, to be phủ định → <b>weren’t</b> (hoặc wasn’t trong văn nói).', ['isn’t', 'won’t be', 'hadn’t been'])
    ]), D),
    K(S('Điền từ: loại 3 (tiếc nuối về quá khứ)', 2, 'Chia động từ trong ngoặc theo câu điều kiện loại 3.', [
      fill('If we ____ (leave) home earlier, we wouldn’t have missed the flight.', ['had left'], 'Vế sau “wouldn’t have missed” → <b>loại 3</b> (thực tế chúng tôi đã lỡ chuyến bay). Vế if: <b>had + VP2</b> → had left.', ['left', 'would leave', 'have left']),
      fill('If you had told me about the party, I ____ (come).', ['would have come'], 'Vế if “had told” → loại 3. Kết quả: would + have + VP2. come → VP2 là <b>come</b> → would have come.', ['would come', 'will come', 'had come']),
      fill('She ____ (not / fail) the test if she had studied harder.', ['wouldn’t have failed', 'would not have failed'], 'Loại 3, kết quả phủ định: <b>wouldn’t have failed</b>.', ['wouldn’t fail', 'won’t fail', 'hadn’t failed']),
      fill('If I ____ (not / forget) my umbrella, I wouldn’t have got wet.', ['hadn’t forgotten', 'had not forgotten'], 'Loại 3, vế if phủ định: hadn’t + VP2. forget → forgotten → <b>hadn’t forgotten</b>.', ['didn’t forget', 'wouldn’t forget', 'haven’t forgotten']),
      fill('If the referee had seen the foul, he ____ (give) a penalty.', ['would have given'], 'Loại 3: would have + VP2. give → given → <b>would have given</b>.', ['would give', 'will give', 'had given']),
      fill('We could have won the match if Lan ____ (score) that goal.', ['had scored'], 'Kết quả “could have won” → loại 3. Vế if: <b>had scored</b>.', ['scored', 'would score', 'has scored']),
      fill('If he ____ (check) the map, he wouldn’t have got lost.', ['had checked'], 'Loại 3: <b>had checked</b>. Thực tế anh ấy không xem bản đồ nên đã lạc.', ['checked', 'would check', 'has checked'])
    ]), D),
    K(S('Điền từ: hội thoại trộn loại 0, 1, 2, 3', 2, 'Đọc kỹ từng tình huống rồi chia động từ trong ngoặc. Hỏi: chuyện có thật, có thể xảy ra, tưởng tượng hay đã qua?', [
      fill('A: Is the pool open tomorrow? — B: Yes, but if it ____ (be) cold, nobody will swim.', ['is'], 'Ngày mai có thể lạnh thật → <b>loại 1</b>, vế if HTĐ: <b>is</b>.', ['will be', 'were', 'would be']),
      fill('A: Why didn’t you buy the jacket? — B: If it had been cheaper, I ____ (buy) it.', ['would have bought'], 'Chuyện đã qua (didn’t buy) → <b>loại 3</b>: would have + VP2 → <b>would have bought</b>.', ['would buy', 'will buy', 'had bought']),
      fill('A: Do you speak French? — B: No. If I ____ (speak) French, I would apply for that job in Paris.', ['spoke'], 'Thực tế không nói được tiếng Pháp → <b>loại 2</b>: vế if quá khứ đơn → <b>spoke</b>.', ['speak', 'will speak', 'had spoken']),
      fill('A: What happens if you don’t pay the bill? — B: They ____ (cut) off the electricity.', ['cut', 'will cut'], 'Quy định luôn xảy ra → loại 0 (<b>cut</b>); nói như dự đoán thì loại 1 (<b>will cut</b>) cũng đúng.', ['would cut', 'cutting', 'had cut']),
      fill('A: You look exhausted. — B: I know. If I ____ (not / stay) up so late, I would feel better now.', ['hadn’t stayed', 'had not stayed'], 'Thức khuya là chuyện <b>tối qua</b>, kết quả ở <b>bây giờ</b> (now) → câu <b>kết hợp</b>: vế if loại 3 → <b>hadn’t stayed</b>.', ['didn’t stay', 'wouldn’t stay', 'haven’t stayed']),
      fill('A: Can I borrow your bike? — B: Sure, if you ____ (bring) it back by six.', ['bring'], 'Điều kiện có thể xảy ra → loại 1, vế if HTĐ, chủ ngữ you → <b>bring</b>.', ['will bring', 'brought', 'would bring']),
      fill('A: Shall we walk? — B: If it ____ (not / be) so far, I’d say yes.', ['weren’t', 'wasn’t', 'were not', 'was not'], 'Thực tế quãng đường rất xa → <b>loại 2</b>, to be → <b>weren’t</b>.', ['isn’t', 'won’t be', 'hadn’t been'])
    ]), D),
    K(S('Điền từ: đoạn văn kế hoạch dã ngoại', 2, 'Đọc cả đoạn, rồi chia động từ trong ngoặc cho từng chỗ trống.', [
      cz('Our class is planning a picnic by the lake on Saturday. If the weather {1} (be) fine, we will leave school at 7 a.m. If anyone {2} (feel) carsick, they should sit at the front of the bus. If it rains, we {3} (go) to the science museum instead. Our teacher says that if everyone {4} (bring) their own water bottle, we won’t need to buy plastic bottles. Of course, if I {5} (have) a car, I would drive my friends there myself — but I’m only fifteen!', [
        [['is'], 'Có thể xảy ra (thứ Bảy trời đẹp) → loại 1, vế if HTĐ: <b>is</b>.', ['was', 'will be', 'would be']],
        [['feels'], 'Loại 1, chủ ngữ anyone (số ít) → <b>feels</b>.', ['will feel', 'feel', 'felt']],
        [['will go'], 'Kết quả của loại 1 → <b>will go</b>.', ['would go', 'go', 'went']],
        [['brings'], 'Vế if loại 1, everyone là số ít → <b>brings</b>.', ['will bring', 'bring', 'brought']],
        [['had'], 'Tôi mới 15 tuổi, không có ô tô → điều không có thật → <b>loại 2</b>: <b>had</b>.', ['have', 'will have', 'had had']]
      ], 'Đoạn văn chủ yếu là kế hoạch có thể xảy ra (loại 1), riêng câu cuối là tưởng tượng (loại 2).', 'Chia động từ trong ngoặc cho từng chỗ trống.')
    ]), D),
    K(S('Điền từ: đoạn văn một ngày xui xẻo', 3, 'Đọc cả đoạn, rồi chia động từ trong ngoặc. Chú ý câu nào nói về quá khứ, câu nào nối quá khứ với hiện tại.', [
      cz('Yesterday was a disaster. I forgot to set my alarm, so I woke up late. If I {1} (set) the alarm, I would have caught the early bus. Because I was late, I didn’t have breakfast, and if I {2} (eat) something, I wouldn’t have felt so dizzy in the exam. I also left my calculator at home. If I {3} (have) it with me, I could have finished the last question. Now I feel terrible — if I {4} (prepare) better yesterday, I wouldn’t be so worried about my results now. I wish I {5} (be) more organised!', [
        [['had set'], 'Chuyện hôm qua, kết quả “would have caught” → loại 3: <b>had set</b>.', ['set', 'would set', 'have set']],
        [['had eaten'], 'Loại 3: <b>had eaten</b>.', ['ate', 'would eat', 'have eaten']],
        [['had had'], 'Loại 3 với động từ have: had + had (VP2 của have) → <b>had had</b>.', ['had', 'would have', 'have had']],
        [['had prepared'], 'Giả định ở quá khứ (yesterday), kết quả ở hiện tại (now) → câu kết hợp: <b>had prepared</b>.', ['prepared', 'would prepare', 'have prepared']],
        [['were', 'was'], 'Ước về tính cách hiện tại → wish + quá khứ đơn: <b>were</b>.', ['am', 'will be', 'had been']]
      ], 'Ba câu đầu là loại 3. Câu thứ tư là câu kết hợp (quá khứ → hiện tại). Câu cuối là wish về hiện tại.', 'Chia động từ trong ngoặc cho từng chỗ trống.')
    ]), D),
    K(S('Điền từ: unless, as long as, even if, but for', 2, 'Điền từ thích hợp trong khung vào chỗ trống.', bx(['unless', 'as long as', 'even if', 'but for', 'supposing'], [
      fill('You can borrow my laptop ____ you don’t install any games.', ['as long as', 'so long as', 'provided', 'providing'], '“Được mượn <b>với điều kiện</b> không cài game” → <b>as long as</b> (miễn là).', ['unless', 'even if', 'but for']),
      fill('We’ll miss the start of the film ____ we hurry.', ['unless'], '“Sẽ lỡ đầu phim <b>trừ khi / nếu không</b> nhanh lên” → <b>unless</b> = if … not. Sau unless là khẳng định (hurry).', ['if', 'as long as', 'even if']),
      fill('____ it snows, the race will go ahead.', ['Even if', 'even if'], '“<b>Kể cả nếu</b> tuyết rơi, cuộc đua vẫn diễn ra” → kết quả không đổi → <b>even if</b>.', ['Unless', 'But for', 'As long as']),
      fill('____ your help, I would never have finished the project.', ['But for', 'but for'], 'Sau chỗ trống là CỤM DANH TỪ (your help) và nghĩa “nếu không có” → <b>But for</b> + N.', ['Unless', 'Even if', 'Supposing']),
      fill('____ you lost your passport abroad, what would you do?', ['Supposing', 'supposing'], '“<b>Giả sử</b> bạn mất hộ chiếu…” → <b>Supposing</b>.', ['Unless', 'But for', 'Even']),
      fill('I won’t tell anyone your secret ____ you want me to.', ['unless'], '“Tôi sẽ không nói <b>trừ khi</b> bạn muốn” → <b>unless</b>.', ['if', 'as long as', 'but for']),
      fill('He’ll be fine ____ he takes his medicine regularly.', ['as long as', 'so long as', 'provided', 'providing'], 'Điều kiện cần → <b>as long as</b> (miễn là).', ['unless', 'even if', 'but for'])
    ])), D),
    K(S('Điền từ: wish và if only', 2, 'Chia động từ trong ngoặc sau wish / if only.', [
      fill('I wish I ____ (live) closer to my school. It takes me an hour to get there.', ['lived'], 'Ước trái với <b>hiện tại</b> (bây giờ nhà xa) → wish + <b>quá khứ đơn</b>: lived.', ['live', 'will live', 'had lived']),
      fill('If only I ____ (not / eat) so much cake last night!', ['hadn’t eaten', 'had not eaten'], 'Tiếc về <b>quá khứ</b> (last night) → if only + <b>had + VP2</b>: hadn’t eaten.', ['didn’t eat', 'wouldn’t eat', 'don’t eat']),
      fill('I wish my brother ____ (stop) playing loud music at night.', ['would stop'], 'Muốn <b>người khác thay đổi</b> hành vi (phàn nàn) → wish + S + <b>would</b> + V: would stop.', ['stops', 'will stop', 'is stopping']),
      fill('She wishes she ____ (can) drive.', ['could'], 'Ước về khả năng ở hiện tại → can lùi thành <b>could</b>.', ['can', 'will', 'could have']),
      fill('I wish I ____ (be) taller.', ['were', 'was'], 'Ước trái hiện tại với to be → <b>were</b> (was cũng gặp).', ['am', 'will be', 'be']),
      fill('We wish we ____ (take) more photos on our holiday.', ['had taken'], 'Kỳ nghỉ đã qua → tiếc nuối quá khứ → <b>had taken</b>.', ['took', 'would take', 'have taken']),
      fill('If only it ____ (stop) raining! I want to go out.', ['would stop'], 'Mong thời tiết thay đổi trong tương lai gần → <b>would stop</b>.', ['stops', 'will stop', 'has stopped'])
    ]), D),
    K(S('Điền từ: câu điều kiện kết hợp', 3, 'Chia động từ trong ngoặc. Xác định giả định và kết quả nói về lúc nào.', [
      fill('If I had bought that house ten years ago, I ____ (be) rich now.', ['would be'], 'Giả định ở <b>quá khứ</b> (ten years ago), kết quả ở <b>hiện tại</b> (now) → would + V: <b>would be</b>.', ['would have been', 'will be', 'had been']),
      fill('If she ____ (not / move) to Canada, she would still be living here.', ['hadn’t moved', 'had not moved'], 'Việc chuyển đi đã xảy ra trong quá khứ → vế if loại 3: <b>hadn’t moved</b>; kết quả hiện tại “would still be living”.', ['didn’t move', 'wouldn’t move', 'won’t move']),
      fill('If I were more careful, I ____ (not / break) my phone yesterday.', ['wouldn’t have broken', 'would not have broken'], 'Giả định về <b>tính cách hiện tại</b> (were more careful), kết quả ở <b>quá khứ</b> (yesterday) → would have VP2: <b>wouldn’t have broken</b>.', ['won’t break', 'didn’t break', 'wouldn’t break']),
      fill('If he had passed his driving test last month, he ____ (drive) us to the beach tomorrow.', ['would be driving', 'would drive'], 'Giả định quá khứ, kết quả <b>tương lai</b> (tomorrow) → <b>would be driving</b>.', ['will drive', 'had driven', 'would have driven']),
      fill('If I ____ (speak) English well, I would have got that job last year.', ['spoke'], 'Khả năng tiếng Anh là sự thật <b>hiện tại, lâu dài</b> → vế if quá khứ đơn: <b>spoke</b>; kết quả quá khứ.', ['speak', 'will speak', 'would speak']),
      fill('If we had booked the tickets earlier, we ____ (sit) in the front row now.', ['would be sitting'], 'Kết quả đang diễn ra lúc này → <b>would be sitting</b>.', ['will sit', 'would have sat', 'sat'])
    ]), D),

    /* ================= CHỌN ĐÁP ÁN ================= */
    K(S('Chọn đáp án: câu này là loại mấy?', 1, 'Đọc câu và chọn đúng loại câu điều kiện.', [
      mcq('If you heat butter, it melts.', ['Loại 0', 'Loại 1', 'Loại 2', 'Loại 3'], 0, 'If + HTĐ (heat), HTĐ (melts), nói về sự thật → <b>loại 0</b>.'),
      mcq('If I see Mai at school, I’ll give her your message.', ['Loại 0', 'Loại 1', 'Loại 2', 'Loại 3'], 1, 'If + HTĐ (see), will + V → việc có thể xảy ra → <b>loại 1</b>.'),
      mcq('If we lived on the moon, we would weigh much less.', ['Loại 0', 'Loại 1', 'Loại 2', 'Loại 3'], 2, 'If + QKĐ (lived), would + V → tưởng tượng → <b>loại 2</b>.'),
      mcq('If the alarm had gone off, I wouldn’t have overslept.', ['Loại 0', 'Loại 1', 'Loại 2', 'Loại 3'], 3, 'If + had VP2, would have VP2 → <b>loại 3</b>.'),
      mcq('If I had saved money, I would have a new bike now.', ['Loại 2', 'Loại 3', 'Kết hợp (quá khứ → hiện tại)', 'Loại 1'], 2, 'Vế if loại 3 (had saved) nhưng kết quả would + V + “now” → <b>câu kết hợp</b>.'),
      mcq('Had I known the truth, I would have acted differently.', ['Đảo ngữ loại 1', 'Đảo ngữ loại 2', 'Đảo ngữ loại 3', 'Không phải câu điều kiện'], 2, 'Had + S + VP2 đứng đầu, không có if → <b>đảo ngữ loại 3</b> (= If I had known…).')
    ]), C),
    K(S('Chọn đáp án: loại 1 và loại 2', 1, 'Chọn đáp án đúng để hoàn thành câu.', [
      mcq('If it ___ sunny tomorrow, we’ll go to the beach.', ['is', 'will be', 'was', 'would be'], 0, 'Có “tomorrow” và we’ll → loại 1. Vế if dùng HTĐ: <b>is</b>. ✘ will be (không dùng will sau if).'),
      mcq('If I had wings, I ___ over the mountains.', ['will fly', 'fly', 'would fly', 'flew'], 2, 'had (QKĐ) + chuyện không thể → loại 2: <b>would fly</b>.'),
      mcq('If you ___ hungry, there’s some rice in the kitchen.', ['are', 'were', 'will be', 'had been'], 0, 'Lời mời thực tế ở hiện tại → loại 1 / 0 biến thể: <b>are</b>.'),
      mcq('He would buy a bigger flat if he ___ more money.', ['earns', 'earned', 'will earn', 'has earned'], 1, 'Vế chính would buy → loại 2: vế if quá khứ đơn <b>earned</b>.'),
      mcq('If I ___ the answer, I would tell you, but I really don’t know.', ['know', 'knew', 'had known', 'will know'], 1, '“I really don’t know” → trái với hiện tại → loại 2: <b>knew</b>.'),
      mcq('You ___ the bus if you don’t run.', ['would miss', 'will miss', 'miss', 'missed'], 1, 'Vế if HTĐ (don’t run), tình huống thật → loại 1: <b>will miss</b>.'),
      mcq('If she ___ here now, she would know what to do.', ['is', 'were', 'will be', 'has been'], 1, '“now” nhưng cô ấy không có ở đây → loại 2: <b>were</b>.')
    ]), C),
    K(S('Chọn đáp án: loại 3 và câu kết hợp', 2, 'Chọn đáp án đúng để hoàn thành câu.', [
      mcq('If they had played better, they ___ the final.', ['would win', 'will win', 'would have won', 'had won'], 2, 'had played → loại 3: <b>would have won</b>.'),
      mcq('If I ___ about the traffic, I would have taken the train.', ['knew', 'had known', 'would know', 'know'], 1, 'Kết quả would have taken → loại 3: <b>had known</b>.'),
      mcq('If she had taken the medicine, she ___ better now.', ['would feel', 'would have felt', 'will feel', 'felt'], 0, 'Có “now” → kết quả hiện tại → câu kết hợp: <b>would feel</b>.'),
      mcq('If I were braver, I ___ up for myself at the meeting yesterday.', ['would speak', 'would have spoken', 'will speak', 'had spoken'], 1, 'Tính cách hiện tại (were braver) + kết quả quá khứ (yesterday) → <b>would have spoken</b>.'),
      mcq('We ___ lost if we hadn’t had a map.', ['would get', 'would have got', 'will get', 'got'], 1, 'hadn’t had → loại 3: <b>would have got</b>.'),
      mcq('If you ___ me, I would have helped you.', ['asked', 'had asked', 'would ask', 'ask'], 1, 'would have helped → vế if loại 3: <b>had asked</b>.'),
      mcq('If he hadn’t missed the plane, he ___ in Da Nang right now.', ['would be', 'would have been', 'is', 'will be'], 0, 'right now → kết quả hiện tại: <b>would be</b>.')
    ]), C),
    K(S('Chọn đáp án: đảo ngữ câu điều kiện', 3, 'Chọn đáp án đúng. Gợi ý: Should (loại 1), Were (loại 2), Had (loại 3).', [
      mcq('___ you have any problems, please contact the front desk.', ['Should', 'Were', 'Had', 'If'], 0, 'Vế sau là mệnh lệnh / hiện tại → loại 1 → đảo ngữ <b>Should</b> + S + V.'),
      mcq('___ I in your position, I would accept the offer.', ['Should', 'Were', 'Had', 'Did'], 1, 'would accept → loại 2, to be → <b>Were</b> I…'),
      mcq('___ we left earlier, we would have avoided the storm.', ['Should', 'Were', 'Had', 'Did'], 2, 'would have avoided → loại 3 → <b>Had</b> we left…'),
      mcq('Had she ___ the instructions, she wouldn’t have broken the machine.', ['read', 'reads', 'reading', 'to read'], 0, 'Had + S + <b>VP2</b>: read (VP2 đọc /red/).'),
      mcq('Were the government ___ taxes, people would protest.', ['raise', 'to raise', 'raised', 'raising'], 1, 'Đảo ngữ loại 2 với động từ thường: Were + S + <b>to V</b>.'),
      mcq('___ I not seen the warning sign, I would have driven into the flood.', ['Hadn’t', 'Had', 'Should', 'Were'], 1, 'Phủ định trong đảo ngữ không viết tắt: <b>Had I not</b> seen…')
    ]), C),
    K(S('Chọn đáp án: if, unless, as long as, even if', 2, 'Chọn từ nối phù hợp với nghĩa của câu.', [
      mcq('You won’t get better ___ you rest.', ['if', 'unless', 'even if', 'as long as'], 1, '“Sẽ không khỏi <b>nếu không</b> nghỉ ngơi” → <b>unless</b>.'),
      mcq('I’ll lend you the money ___ you pay me back next week.', ['unless', 'even if', 'as long as', 'but for'], 2, 'Điều kiện để cho vay → <b>as long as</b> (miễn là).'),
      mcq('___ he apologises, I won’t forgive him.', ['Even if', 'As long as', 'Provided', 'Supposing that'], 0, '“Kể cả nếu anh ta xin lỗi, tôi cũng không tha thứ” → kết quả không đổi → <b>Even if</b>.'),
      mcq('What will you do ___ the shop is closed?', ['unless', 'if', 'but for', 'even'], 1, 'Trong <b>câu hỏi</b> dùng <b>if</b>, không dùng unless.'),
      mcq('___ the storm, the boats would have returned on time.', ['Unless', 'If', 'But for', 'Provided'], 2, 'Sau chỗ trống là danh từ (the storm) + nghĩa “nếu không vì” → <b>But for</b>.'),
      mcq('The museum lets children in free ___ they are with an adult.', ['provided that', 'unless', 'even if', 'but for'], 0, 'Điều kiện được miễn phí → <b>provided that</b>.'),
      mcq('___ you woke up and found yourself invisible, what would you do first?', ['Unless', 'Supposing', 'As long as', 'But for'], 1, '“Giả sử…” → <b>Supposing</b>.')
    ]), C),
    K(S('Chọn đáp án: wish và if only', 2, 'Chọn dạng động từ đúng sau wish / if only.', [
      mcq('I wish I ___ the answer to this question.', ['know', 'knew', 'will know', 'have known'], 1, 'Ước trái hiện tại → quá khứ đơn: <b>knew</b>.'),
      mcq('If only I ___ my keys at home this morning!', ['didn’t leave', 'hadn’t left', 'wouldn’t leave', 'don’t leave'], 1, 'Tiếc quá khứ (this morning, đã xảy ra) → <b>hadn’t left</b>.'),
      mcq('I wish you ___ interrupting me all the time.', ['stop', 'stopped', 'would stop', 'had stopped'], 2, 'Phàn nàn, muốn người khác thay đổi → <b>would stop</b>.'),
      mcq('She wishes she ___ more time to travel.', ['has', 'had', 'will have', 'would have had'], 1, 'Ước về hiện tại → <b>had</b>.'),
      mcq('I wish I ___ that email. It caused so many problems.', ['didn’t send', 'hadn’t sent', 'wouldn’t send', 'don’t send'], 1, 'Email đã gửi và gây rắc rối (quá khứ) → <b>hadn’t sent</b>.'),
      mcq('I wish I ___ swim. Everyone else is in the water.', ['can', 'could', 'would', 'will'], 1, 'Khả năng ở hiện tại → <b>could</b>.'),
      mcq('Which sentence is correct?', ['I wish I would be older.', 'I wish I were older.', 'I wish I am older.', 'I wish I will be older.'], 1, 'Cùng chủ ngữ I – I → không dùng would; ước hiện tại → <b>were</b>.')
    ]), C),
    K(S('Chọn đáp án: đoạn văn lời khuyên của cô giáo', 2, 'Đọc cả đoạn, chọn đáp án đúng cho mỗi chỗ trống.', [
      cz('Dear students, the final exam is next Friday. If you {1} a little every day, you will feel much more confident. If you {2} any questions, come and see me after class. Last year, some students said, “If I {3} earlier, I would have got a better mark.” Don’t make the same mistake! And remember: if I {4} you, I would get plenty of sleep the night before. {5} you feel unwell on the day, tell the exam supervisor immediately.', [
        [['revise', 'will revise', 'revised', 'had revised'], 0, 'Loại 1 (you will feel) → vế if HTĐ: <b>revise</b>.'],
        [['have', 'had', 'will have', 'would have'], 0, 'Tình huống thật ở hiện tại → <b>have</b>.'],
        [['had started', 'started', 'start', 'would start'], 0, 'would have got → loại 3: <b>had started</b>.'],
        [['were', 'am', 'will be', 'had been'], 0, 'Lời khuyên “if I were you” → <b>were</b>.'],
        [['Should', 'Were', 'Had', 'Unless'], 0, 'Đảo ngữ loại 1 (tell = mệnh lệnh) → <b>Should</b>.']
      ], 'Đoạn văn trộn loại 1, loại 3, lời khuyên loại 2 và đảo ngữ loại 1.', 'Chọn đáp án đúng cho mỗi chỗ trống.')
    ]), C),
    K(S('Chọn đáp án: nối hai vế câu', 1, 'Chọn vế sau phù hợp với từng vế đầu.', [
      match('Nối vế if với vế kết quả phù hợp:', ['If you heat ice,', 'If it rains tomorrow,', 'If I were a bird,', 'If she had left on time,', 'If I had studied medicine,', 'Unless you hurry,'], ['it melts.', 'we will stay at home.', 'I would fly to my hometown.', 'she wouldn’t have missed the train.', 'I would be a doctor now.', 'you will be late.'], 'Ghép theo cặp thì: HTĐ–HTĐ (loại 0) · HTĐ–will (loại 1) · QKĐ–would (loại 2) · had VP2–would have (loại 3) · had VP2–would V now (kết hợp) · unless + HTĐ–will.')
    ]), C),

    /* ================= VIẾT CÂU ================= */
    K(S('Viết câu: dùng unless thay if … not', 2, 'Viết lại câu với unless sao cho nghĩa không đổi.', [
      rew('If you don’t water the plants, they will die.', 'unless', ['Unless you water the plants, they will die.', 'The plants will die unless you water them.'], 'if … not = <b>unless</b> + khẳng định: Unless you water the plants…'),
      rew('If we don’t leave now, we’ll be late.', 'unless', ['Unless we leave now, we’ll be late.', 'We’ll be late unless we leave now.'], 'Bỏ don’t, thay if bằng unless.'),
      rew('You can’t enter the club if you aren’t a member.', 'unless', ['You can’t enter the club unless you are a member.', 'Unless you are a member, you can’t enter the club.'], 'aren’t → <b>are</b> sau unless.'),
      rew('If it doesn’t stop raining, the match will be cancelled.', 'unless', ['Unless it stops raining, the match will be cancelled.', 'The match will be cancelled unless it stops raining.'], 'doesn’t stop → <b>stops</b> (chủ ngữ it).'),
      rew('She won’t come if you don’t invite her.', 'unless', ['She won’t come unless you invite her.', 'Unless you invite her, she won’t come.'], 'Mệnh đề unless luôn khẳng định.'),
      rew('If you don’t practise, you won’t improve.', 'unless', ['Unless you practise, you won’t improve.', 'You won’t improve unless you practise.'], 'Unless you practise…')
    ]), V),
    K(S('Viết câu: từ sự thật hiện tại sang loại 2', 2, 'Viết một câu điều kiện loại 2 nói về điều trái với sự thật.', [
      comb(['I don’t have a car.', 'I can’t drive you to the airport.'], ['If I had a car, I could drive you to the airport.', 'If I had a car, I would drive you to the airport.'], 'Sự thật phủ định → câu loại 2 khẳng định: don’t have → <b>had</b>; can’t drive → <b>could drive</b>.'),
      comb(['She is very busy.', 'She doesn’t go out with us.'], ['If she weren’t very busy, she would go out with us.', 'If she wasn’t very busy, she would go out with us.', 'If she weren’t so busy, she would go out with us.'], 'is → <b>weren’t</b>; doesn’t go → <b>would go</b>. Đổi khẳng định ↔ phủ định.'),
      comb(['I don’t know her number.', 'I can’t call her.'], ['If I knew her number, I could call her.', 'If I knew her number, I would call her.'], 'don’t know → <b>knew</b>; can’t → <b>could</b>.'),
      comb(['It is so hot.', 'We don’t play outside.'], ['If it weren’t so hot, we would play outside.', 'If it wasn’t so hot, we would play outside.'], 'is so hot → <b>weren’t so hot</b>.'),
      comb(['He doesn’t study hard.', 'He gets bad marks.'], ['If he studied hard, he wouldn’t get bad marks.', 'If he studied harder, he wouldn’t get bad marks.'], 'doesn’t study → <b>studied</b>; gets → <b>wouldn’t get</b>.'),
      comb(['We live in a small flat.', 'We can’t have a dog.'], ['If we didn’t live in a small flat, we could have a dog.', 'If we lived in a bigger flat, we could have a dog.'], 'live → <b>didn’t live</b>; can’t → <b>could</b>.')
    ]), V),
    K(S('Viết câu: từ sự thật quá khứ sang loại 3', 2, 'Viết một câu điều kiện loại 3 nói về điều trái với quá khứ.', [
      comb(['I didn’t see you.', 'I didn’t say hello.'], ['If I had seen you, I would have said hello.'], 'didn’t see → <b>had seen</b>; didn’t say → <b>would have said</b>.'),
      comb(['He drove too fast.', 'He had an accident.'], ['If he hadn’t driven too fast, he wouldn’t have had an accident.', 'If he had not driven too fast, he would not have had an accident.'], 'drove → <b>hadn’t driven</b>; had → <b>wouldn’t have had</b>.'),
      comb(['We didn’t book a table.', 'We had to wait an hour.'], ['If we had booked a table, we wouldn’t have had to wait an hour.'], 'didn’t book → had booked; had to wait → wouldn’t have had to wait.'),
      comb(['She forgot her ticket.', 'She couldn’t get on the train.'], ['If she hadn’t forgotten her ticket, she could have got on the train.', 'If she hadn’t forgotten her ticket, she would have got on the train.'], 'forgot → <b>hadn’t forgotten</b>; couldn’t → <b>could have got</b>.'),
      comb(['I didn’t know it was your birthday.', 'I didn’t buy you a present.'], ['If I had known it was your birthday, I would have bought you a present.'], 'Loại 3: had known … would have bought.'),
      comb(['The road was icy.', 'The bus slid off the road.'], ['If the road hadn’t been icy, the bus wouldn’t have slid off the road.'], 'was icy → <b>hadn’t been</b> icy; slid → <b>wouldn’t have slid</b>.')
    ]), V),
    K(S('Viết câu: đảo ngữ câu điều kiện', 3, 'Viết lại câu bằng đảo ngữ (bỏ if).', [
      rew('If you need any help, please call me.', 'Should', ['Should you need any help, please call me.'], 'Loại 1 → <b>Should + S + V</b> (bỏ if).'),
      rew('If I were rich, I would buy a farm.', 'Were', ['Were I rich, I would buy a farm.'], 'Loại 2 với be → <b>Were + S</b>.'),
      rew('If they had trained harder, they would have won.', 'Had', ['Had they trained harder, they would have won.'], 'Loại 3 → <b>Had + S + VP2</b>.'),
      rew('If she moved to Hanoi, she would earn more.', 'Were', ['Were she to move to Hanoi, she would earn more.'], 'Loại 2 với động từ thường → <b>Were + S + to V</b>.'),
      rew('If I hadn’t seen the car, I would have been hit.', 'Had', ['Had I not seen the car, I would have been hit.'], 'Phủ định: <b>Had I not</b> + VP2 (không viết Hadn’t I).'),
      rew('If the parcel arrives late, we will refund your money.', 'Should', ['Should the parcel arrive late, we will refund your money.'], 'Sau Should là <b>V nguyên mẫu</b>: arrive (không phải arrives).')
    ]), V),
    K(S('Viết câu: wish và if only', 2, 'Viết câu với từ cho sẵn để diễn tả mong ước hoặc tiếc nuối.', [
      rew('I’m sorry I can’t come to your wedding.', 'wish', ['I wish I could come to your wedding.'], 'Tiếc ở hiện tại → wish + <b>could</b>.'),
      rew('It’s a pity I didn’t learn to swim as a child.', 'wish', ['I wish I had learnt to swim as a child.', 'I wish I had learned to swim as a child.'], 'Tiếc quá khứ → wish + <b>had + VP2</b>.'),
      rew('My neighbour’s dog keeps barking. I want it to stop.', 'wish', ['I wish my neighbour’s dog would stop barking.'], 'Muốn điều gì đó thay đổi → wish + S + <b>would</b> + V.'),
      rew('I don’t have a sister.', 'If only', ['If only I had a sister.'], 'Trái hiện tại → if only + <b>QKĐ</b>.'),
      rew('I regret telling him the secret.', 'wish', ['I wish I hadn’t told him the secret.', 'I wish I had not told him the secret.'], 'regret + V-ing (đã làm) → wish + <b>hadn’t + VP2</b>.'),
      rew('The bus is always late. I hate it.', 'If only', ['If only the bus weren’t always late.', 'If only the bus wasn’t always late.'], 'Trái hiện tại với be → <b>weren’t</b>.')
    ]), V),
    K(S('Viết câu: câu điều kiện kết hợp', 3, 'Nối thành một câu điều kiện kết hợp (chú ý thời gian của từng vế).', [
      comb(['I didn’t have breakfast this morning.', 'I’m hungry now.'], ['If I had had breakfast this morning, I wouldn’t be hungry now.'], 'Quá khứ (this morning) → <b>had had</b>; hiện tại (now) → <b>wouldn’t be</b>.'),
      comb(['She didn’t accept the job in Singapore.', 'She doesn’t live there now.'], ['If she had accepted the job in Singapore, she would live there now.', 'If she had accepted the job in Singapore, she would be living there now.'], 'had accepted (quá khứ) + would live (hiện tại).'),
      comb(['I am not good at maths.', 'I didn’t pass the entrance exam last year.'], ['If I were good at maths, I would have passed the entrance exam last year.', 'If I was good at maths, I would have passed the entrance exam last year.'], 'Sự thật lâu dài (am not good) → <b>were</b>; kết quả quá khứ → <b>would have passed</b>.'),
      comb(['He lost his passport.', 'He can’t fly home tomorrow.'], ['If he hadn’t lost his passport, he could fly home tomorrow.', 'If he hadn’t lost his passport, he would be flying home tomorrow.'], 'hadn’t lost (quá khứ) + could fly (tương lai).'),
      comb(['We didn’t plant trees years ago.', 'The garden has no shade now.'], ['If we had planted trees years ago, the garden would have shade now.'], 'had planted + would have (hiện tại).')
    ]), V),

    /* ================= SỬA LỖI SAI ================= */
    K(S('Sửa lỗi sai: loại 0, 1, 2', 2, 'Mỗi câu có một phần gạch chân bị sai. Gõ lại phần đó cho đúng.', [
      fx('If it', 'will snow', 'tomorrow, the schools will close.', ['snows'], 'Vế if loại 1 dùng <b>HTĐ</b>: snows. Không dùng will sau if.', ['would snow', 'snowed']),
      fx('If I', 'am', 'you, I would apologise to her.', ['were', 'was'], 'Lời khuyên “nếu tôi là bạn” → loại 2: <b>were</b>.', ['will be', 'had been']),
      fx('If you heat metal, it', 'will expand', '.', ['expands'], 'Kim loại nở ra khi bị nung là sự thật khoa học, luôn đúng → loại 0: <b>expands</b>.', ['expanded', 'would expand']),
      fx('If she had more money, she', 'will travel', 'around the world.', ['would travel'], 'had (QKĐ) → loại 2: <b>would travel</b>.', ['travels', 'would have travelled']),
      fx('If they', 'know', 'the truth, they would be shocked.', ['knew'], 'Kết quả would be → vế if quá khứ đơn: <b>knew</b>.', ['had known', 'will know']),
      fx('We will go to the zoo if the weather', 'will be', 'nice.', ['is'], 'Vế if loại 1: <b>is</b>.', ['would be', 'was']),
      fx('If I', 'would have', 'a garden, I would grow vegetables.', ['had'], 'Không dùng would trong vế if: <b>had</b>.', ['have', 'will have'])
    ]), F),
    K(S('Sửa lỗi sai: loại 3, kết hợp và đảo ngữ', 3, 'Mỗi câu có một phần gạch chân bị sai. Gõ lại phần đó cho đúng.', [
      fx('If he', 'studied', 'harder last term, he would have passed.', ['had studied'], 'last term + would have passed → loại 3: <b>had studied</b>.', ['would study', 'has studied']),
      fx('If you had asked me, I', 'would help', 'you.', ['would have helped'], 'Vế if had asked (loại 3), không có “now” → <b>would have helped</b>.', ['will help', 'had helped']),
      fx('If I had gone to bed earlier, I', 'wouldn’t have been', 'so sleepy now.', ['wouldn’t be', 'would not be'], 'Có “now” → kết quả hiện tại → <b>wouldn’t be</b> (câu kết hợp).', ['won’t be', 'hadn’t been']),
      fx('', 'Hadn’t I', 'seen the sign, I would have taken the wrong road.', ['Had I not'], 'Đảo ngữ phủ định: <b>Had I not</b>.', ['Had not I', 'Did I not']),
      fx('', 'Should you to need', 'more information, please email us.', ['Should you need'], 'Should + S + <b>V nguyên mẫu</b> (không có to).', ['Should you needs', 'Should you needed']),
      fx('If she', 'would have left', 'earlier, she would have caught the bus.', ['had left'], 'Không dùng would have trong vế if: <b>had left</b>.', ['would leave', 'has left']),
      fx('', 'Were I know', 'the answer, I would tell you.', ['If I knew', 'Were I to know'], 'Đảo ngữ loại 2 chỉ dùng <b>Were</b> với to be hoặc <b>Were + S + to V</b>, không dùng Were + S + V. Sửa thành câu thường <b>If I knew</b> (hoặc <b>Were I to know</b>).', ['Were I knew', 'If I know', 'If I would know'])
    ]), F),
    K(S('Sửa lỗi sai: unless, wish và từ nối', 2, 'Mỗi câu có MỘT lỗi sai. Viết lại cả câu cho đúng.', [
      fix('Unless you don’t hurry, you will miss the train.', ['Unless you hurry, you will miss the train.', 'If you don’t hurry, you will miss the train.'], 'Unless = if … not → sau unless dùng khẳng định: <b>Unless you hurry</b>.'),
      fix('I wish I can speak Korean.', ['I wish I could speak Korean.'], 'Ước hiện tại → can lùi thành <b>could</b>.'),
      fix('I wish I didn’t eat so much last night.', ['I wish I hadn’t eaten so much last night.', 'I wish I had not eaten so much last night.'], 'last night → tiếc quá khứ → <b>hadn’t eaten</b>.'),
      fix('What will you do unless she says no?', ['What will you do if she says no?'], 'Trong câu hỏi dùng <b>if</b>, không dùng unless.'),
      fix('But for he helped me, I would have failed.', ['But for his help, I would have failed.', 'If he hadn’t helped me, I would have failed.'], 'But for + <b>danh từ</b>: But for his help.'),
      fix('You can stay here as long as you will be quiet.', ['You can stay here as long as you are quiet.'], 'Sau as long as (giống if) dùng HTĐ: <b>are</b>.')
    ]), F),

    /* ================= SẮP XẾP ================= */
    K(S('Sắp xếp thành câu: loại 0, 1, 2', 1, 'Sắp xếp các từ thành câu hoàn chỉnh. Mệnh đề if đứng đầu thì có dấu phẩy.', [
      order('If you heat water, it boils.', 'Nếu bạn đun nước, nó sẽ sôi.', 'Loại 0: If + HTĐ, HTĐ.'),
      order('If it rains, we will stay at home.', 'Nếu trời mưa, chúng tôi sẽ ở nhà.', 'Loại 1: If + HTĐ, will + V.'),
      order('I will call you if I need help.', 'Tôi sẽ gọi bạn nếu tôi cần giúp.', 'Vế if đứng sau → không có dấu phẩy.'),
      order('If I were you, I would take the job.', 'Nếu tôi là bạn, tôi sẽ nhận công việc đó.', 'Lời khuyên loại 2: If I were you.'),
      order('If we had more time, we could visit Hue.', 'Nếu có nhiều thời gian hơn, chúng tôi có thể thăm Huế.', 'Loại 2: If + QKĐ, could + V.'),
      order('She would be happier if she lived by the sea.', 'Cô ấy sẽ vui hơn nếu sống gần biển.', 'Loại 2, vế if đứng sau.')
    ]), X),
    K(S('Sắp xếp thành câu: loại 3, đảo ngữ, wish', 3, 'Sắp xếp các từ thành câu hoàn chỉnh.', [
      order('If I had known, I would have told you.', 'Nếu tôi biết, tôi đã nói với bạn rồi.', 'Loại 3: had VP2 … would have VP2.'),
      order('Had she left earlier, she would have caught the bus.', 'Nếu cô ấy đi sớm hơn, cô ấy đã bắt kịp xe buýt.', 'Đảo ngữ loại 3: Had + S + VP2.'),
      order('Should you need anything, just ask.', 'Nếu bạn cần gì, cứ hỏi.', 'Đảo ngữ loại 1: Should + S + V.'),
      order('I wish I had studied harder at school.', 'Ước gì hồi đi học tôi chăm hơn.', 'Wish + had VP2 (tiếc quá khứ).'),
      order('If only I could fly.', 'Giá mà tôi có thể bay.', 'If only + could (hiện tại).'),
      order('If I had slept well, I would not be tired now.', 'Nếu tôi ngủ ngon, bây giờ tôi đã không mệt.', 'Câu kết hợp: quá khứ → hiện tại.')
    ]), X),

    /* ================= ĐỌC HIỂU ================= */
    K(S('Đọc hiểu: bức thư của Nam', 2, 'Đọc đoạn văn rồi chọn đáp án đúng.', [
      rd('Dear Grandma,\nI’m writing from the dormitory. University is harder than I expected. If I had known how much reading there would be, I would have started preparing in the summer. Still, I’m enjoying it. If I pass all my exams this term, I will come home for Tet. My roommate is from Da Lat, and he says if I visit him in spring, he will show me the flower gardens. I wish you lived nearer — then I could visit you every weekend. If you see Mum, tell her not to worry!\nLove, Nam',
        'Why didn’t Nam prepare in the summer?', ['He was too busy working.', 'He didn’t know how much reading there would be.', 'His roommate told him not to.', 'He was on holiday in Da Lat.'], 1, 'Câu loại 3 “If I had known how much reading there would be, I would have started preparing” → thực tế Nam <b>không biết</b> nên không chuẩn bị.'),
      rd('Dear Grandma,\nI’m writing from the dormitory. University is harder than I expected. If I had known how much reading there would be, I would have started preparing in the summer. Still, I’m enjoying it. If I pass all my exams this term, I will come home for Tet. My roommate is from Da Lat, and he says if I visit him in spring, he will show me the flower gardens. I wish you lived nearer — then I could visit you every weekend. If you see Mum, tell her not to worry!\nLove, Nam',
        'Will Nam definitely come home for Tet?', ['Yes, he has bought a ticket.', 'Only if he passes all his exams.', 'No, he will stay in Da Lat.', 'Only if his grandma visits him.'], 1, '“If I pass all my exams this term, I will come home for Tet” → loại 1, việc về Tết <b>phụ thuộc</b> vào kết quả thi.'),
      rd('Dear Grandma,\nI’m writing from the dormitory. University is harder than I expected. If I had known how much reading there would be, I would have started preparing in the summer. Still, I’m enjoying it. If I pass all my exams this term, I will come home for Tet. My roommate is from Da Lat, and he says if I visit him in spring, he will show me the flower gardens. I wish you lived nearer — then I could visit you every weekend. If you see Mum, tell her not to worry!\nLove, Nam',
        'What do we know about Grandma?', ['She lives near the university.', 'She does not live near Nam.', 'She is visiting Da Lat.', 'She works at the university.'], 1, '“I wish you lived nearer” → ước trái với hiện tại → thực tế bà <b>không sống gần</b> Nam.'),
      rd('Dear Grandma,\nI’m writing from the dormitory. University is harder than I expected. If I had known how much reading there would be, I would have started preparing in the summer. Still, I’m enjoying it. If I pass all my exams this term, I will come home for Tet. My roommate is from Da Lat, and he says if I visit him in spring, he will show me the flower gardens. I wish you lived nearer — then I could visit you every weekend. If you see Mum, tell her not to worry!\nLove, Nam',
        'Which sentence is a type 1 conditional?', ['If I had known how much reading there would be…', 'If I visit him in spring, he will show me the flower gardens.', 'I wish you lived nearer.', 'Then I could visit you every weekend.'], 1, 'If + HTĐ (visit), will + V (will show) → <b>loại 1</b>.')
    ]), R),

    /* ================= NGHE CHÉP ================= */
    K(S('Nghe và chép: câu điều kiện', 2, 'Bấm 🔊 Nghe (có thể nghe chậm), rồi chép lại nguyên câu.', [
      dict('If you freeze water, it turns into ice.', 'Loại 0: hai vế đều hiện tại đơn.'),
      dict('If it rains tomorrow, we will watch a film at home.', 'Loại 1: rains (không phải will rain).'),
      dict('If I were taller, I would play basketball.', 'Loại 2: If I were.'),
      dict('If she had called me, I would have picked her up.', 'Loại 3: had called … would have picked.'),
      dict('Unless you hurry, you will miss the bus.', 'Unless + khẳng định.'),
      dict('I wish I had brought my camera.', 'Wish + had VP2.')
    ]), N)
  ]);
})();
