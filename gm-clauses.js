/* gm-clauses.js: chủ điểm Mệnh đề và câu (v65): phần Hiểu sâu + bài tập đủ 11 dạng.
   Lý thuyết nằm ở pack_grammar_clauses_lentrinh.json. Cần gmx2.js (window.GX) nạp trước. */
(function () {
  window.GDEEP = window.GDEEP || {};
  window.GDEEP['gm-clauses'] = {
    core: "Mọi câu tiếng Anh đều xây quanh <b>mệnh đề</b>: một cặp <b>chủ ngữ + động từ đã chia</b>. Biết đếm mệnh đề và nhận ra mệnh đề nào <b>chính</b>, mệnh đề nào <b>phụ</b> là chìa khoá để viết câu dài mà không sai: không thiếu động từ, không thừa liên từ, không nối sai dấu câu.",
    vn: [
      "Tiếng Việt cho phép <b>bỏ chủ ngữ</b> (“Đi chưa?”, “Mệt quá!”). Tiếng Anh gần như luôn cần chủ ngữ, kể cả chủ ngữ giả: <b>It</b> is raining. <b>There</b> is a problem.",
      "Tiếng Việt nói “Cô ấy rất xinh” không cần động từ. Tiếng Anh bắt buộc có động từ: She <b>is</b> very pretty. Thiếu <b>be</b> là lỗi số 1 của người Việt.",
      "Tiếng Việt dùng cặp “<b>Vì… nên…</b>”, “<b>Tuy… nhưng…</b>”. Tiếng Anh chỉ dùng MỘT liên từ: ✘ <i>Because it rained, so we stayed.</i> → ✔ <i>Because it rained, we stayed.</i>",
      "Tiếng Việt nối nhiều vế bằng dấu phẩy thoải mái. Tiếng Anh không cho nối hai mệnh đề độc lập chỉ bằng dấu phẩy (lỗi <b>comma splice</b>).",
      "Câu hỏi gián tiếp trong tiếng Việt giữ nguyên trật tự (“Tôi biết anh ấy ở đâu”), tiếng Anh cũng vậy: I know where he <b>lives</b>, không đảo như câu hỏi."
    ],
    steps: [
      "Gạch chân <b>mọi động từ đã chia</b> (có thì): mỗi động từ chia là một mệnh đề.",
      "Mệnh đề nào mở đầu bằng <b>because, if, although, when, who, which, that, what…</b>? → mệnh đề <b>phụ thuộc</b>.",
      "Mệnh đề không có từ mở đầu đó → mệnh đề <b>độc lập</b>. Câu phải có ít nhất một mệnh đề độc lập.",
      "Đếm: 1 độc lập = <b>câu đơn</b>; từ 2 độc lập = <b>câu ghép</b>; 1 độc lập + phụ thuộc = <b>câu phức</b>; từ 2 độc lập + phụ thuộc = <b>câu ghép phức</b>.",
      "Kiểm tra cách nối: hai mệnh đề độc lập cần <b>, + FANBOYS</b> hoặc <b>;</b>. Mệnh đề trạng ngữ đứng đầu câu → thêm dấu phẩy sau nó.",
      "Mỗi chỗ nối chỉ dùng <b>một</b> liên từ (không although… but, because… so)."
    ],
    pairs: [
      { a: ["It was late, so we went home.", "Câu ghép: hai vế ngang hàng."], b: ["Because it was late, we went home.", "Câu phức: vế đầu là mệnh đề phụ."], why: "Cùng nghĩa, khác cấu trúc: <b>so</b> nối hai mệnh đề độc lập; <b>because</b> biến vế đầu thành mệnh đề phụ thuộc." },
      { a: ["I know where they went.", "Mệnh đề danh ngữ: trật tự S + V."], b: ["Where did they go?", "Câu hỏi trực tiếp: đảo trợ động từ."], why: "Chỉ câu hỏi trực tiếp mới đảo; khi nằm trong câu khác (mệnh đề danh ngữ) thì giữ trật tự câu thường." },
      { a: ["What a kind man he is!", "What + a + adj + N."], b: ["How kind he is!", "How + adj."], why: "<b>What</b> nhấn mạnh cả cụm danh từ; <b>How</b> nhấn mạnh tính từ/trạng từ." },
      { a: ["Let’s go.", "Mình cùng đi nào (rủ cả người nói)."], b: ["Let me go.", "Để tôi đi / thả tôi ra."], why: "<b>Let’s</b> = gợi ý cùng làm; <b>Let + tân ngữ</b> = để ai đó làm gì." },
      { a: ["He is a doctor.", "S + V + C: bổ ngữ cho chủ ngữ."], b: ["They made him a doctor.", "S + V + O + C: bổ ngữ cho tân ngữ."], why: "Bổ ngữ có thể bổ nghĩa cho <b>chủ ngữ</b> (sau be, seem) hoặc cho <b>tân ngữ</b> (sau make, call, elect)." }
    ],
    errs: [
      ["Because I was tired.", "I went to bed early because I was tired.", "Mệnh đề phụ thuộc không đứng một mình được (câu cụt)."],
      ["It was raining, we stayed at home.", "It was raining, so we stayed at home.", "Hai mệnh đề độc lập không nối bằng dấu phẩy đơn thuần."],
      ["Although it was cold, but we swam.", "Although it was cold, we swam.", "Không dùng cặp although… but."],
      ["My sister very beautiful.", "My sister is very beautiful.", "Mệnh đề bắt buộc có động từ (ở đây là be)."],
      ["I don’t know where does she live.", "I don’t know where she lives.", "Mệnh đề danh ngữ dùng trật tự S + V."],
      ["What beautiful the house is!", "How beautiful the house is!", "Chỉ có tính từ, không có danh từ → How."],
      ["Who did break the window?", "Who broke the window?", "Who là chủ ngữ → không dùng trợ động từ did."]
    ],
    ielts: {
      x: "<b>Writing</b>: tiêu chí Grammatical Range & Accuracy chấm cả <b>độ đa dạng</b> (câu đơn, ghép, phức) lẫn <b>độ chính xác</b>. Muốn 6.5+ cần nhiều câu phức đúng, nhưng câu ngắn rõ ràng vẫn có chỗ đứng. Tránh câu cụt và comma splice: giám khảo trừ điểm rất nhanh. <b>Speaking</b>: dùng mệnh đề phụ (because, which, although, when) để kéo dài câu trả lời tự nhiên.",
      ex: [
        ["Although online learning is convenient, it cannot fully replace classroom teaching.", "Dù học trực tuyến tiện lợi, nó không thể thay thế hoàn toàn việc dạy trên lớp. (Writing, câu phức)"],
        ["Many people who live in big cities suffer from stress, which affects their health.", "Nhiều người sống ở thành phố lớn bị căng thẳng, điều này ảnh hưởng tới sức khoẻ của họ. (Writing, 2 mệnh đề quan hệ)"],
        ["I love my hometown because it’s quiet, but there aren’t many jobs there.", "Tôi yêu quê mình vì nó yên bình, nhưng ở đó không có nhiều việc làm. (Speaking, câu ghép phức)"]
      ]
    },
    memo: "Một động từ chia = một mệnh đề. FANBOYS nối hai bên bằng nhau; because / if / although biến một bên thành phụ. Mỗi chỗ nối chỉ MỘT liên từ. What + danh từ, How + tính từ.",
    quiz: [
      { q: "“When the film ended, we went home.” là câu gì?", o: ["Câu đơn", "Câu ghép", "Câu phức"], a: 2, why: "1 mệnh đề phụ (When…) + 1 mệnh đề chính → câu phức." },
      { q: "Câu nào đúng?", o: ["I was hungry, I ate a sandwich.", "I was hungry, so I ate a sandwich.", "Because I was hungry, so I ate a sandwich."], a: 1, why: "Hai mệnh đề độc lập nối bằng dấu phẩy + so." },
      { q: "___ a beautiful day it is!", o: ["How", "What", "So"], a: 1, why: "Có cụm danh từ (a beautiful day) → What." },
      { q: "Trong “I know what you mean”, phần “what you mean” là…", o: ["mệnh đề quan hệ", "mệnh đề danh ngữ", "mệnh đề trạng ngữ"], a: 1, why: "Nó làm tân ngữ cho know → mệnh đề danh ngữ." },
      { q: "Trong “He made me sad”, “sad” là…", o: ["tân ngữ", "bổ ngữ", "sung ngữ"], a: 1, why: "sad bổ nghĩa cho tân ngữ me, bỏ đi câu mất nghĩa → bổ ngữ." }
    ]
  };

  var G = window.GX; if (!G) return;
  var S = G.S, mcq = G.mcq, fill = G.fill, short = G.short, fix = G.fix, fx = G.fx, rew = G.rew, comb = G.comb, dict = G.dict, match = G.match, cz = G.cz;
  function order(s, vi, exp) { return { t: 'order', q: 'Sắp xếp các từ thành câu hoàn chỉnh:', a: [s], vi: vi, exp: exp }; }
  var MCI = 'Chọn đáp án đúng nhất.';
  var FLI = 'Gõ một từ (hoặc cụm từ) đúng vào chỗ trống.';
  var SHI = 'Gõ câu trả lời ngắn vào ô (một từ hoặc một cụm ngắn).';
  var ORI = 'Kéo hoặc bấm các từ theo đúng thứ tự để tạo thành câu đúng.';
  var MTI = 'Chọn ở cột phải ý khớp với từng dòng bên trái.';
  var FXI = 'Mỗi câu có một phần gạch chân bị sai. Gõ lại đúng phần gạch chân (không gõ cả câu).';
  var FIX = 'Mỗi câu có MỘT lỗi về cấu trúc câu (thiếu động từ, thừa liên từ, nối sai, sai trật tự…). Viết lại cả câu cho đúng.';
  var CZI = 'Đọc cả đoạn trước, rồi chọn hoặc gõ từ đúng cho từng chỗ trống.';
  var RWI = 'Viết lại câu sao cho nghĩa không đổi, bắt buộc dùng từ cho sẵn.';
  var CBI = 'Nối các câu ngắn thành MỘT câu hoàn chỉnh, đúng dấu câu và từ nối.';
  var DCI = 'Bấm 🔊 Nghe (có thể nghe chậm), rồi gõ lại nguyên câu, chú ý dấu câu cuối câu.';

  G.add('gm-clauses', [
    /* ---------- Chọn đáp án ---------- */
    S('Chọn đáp án: thành phần của mệnh đề', 1, MCI, [
      mcq('In “The baby is sleeping”, “is sleeping” is the…', ['verb (V)', 'object (O)', 'complement (C)', 'adjunct (A)'], 0, '“is sleeping” diễn tả hành động của chủ ngữ → động từ.'),
      mcq('In “I can’t find my key”, “my key” is the…', ['object (O)', 'subject (S)', 'complement (C)', 'adjunct (A)'], 0, 'Đối tượng chịu tác động của find → tân ngữ.'),
      mcq('In “Jack is a doctor”, “a doctor” is the…', ['complement (C)', 'object (O)', 'adjunct (A)', 'verb (V)'], 0, 'Đứng sau be, bổ nghĩa cho chủ ngữ Jack → bổ ngữ.'),
      mcq('In “They waited outside for ages”, “for ages” is the…', ['adjunct (A)', 'object (O)', 'complement (C)', 'subject (S)'], 0, 'Bỏ đi câu vẫn đủ nghĩa → sung ngữ.'),
      mcq('In “He made me sad”, “sad” is a complement for…', ['the object “me”', 'the subject “he”', 'the verb “made”', 'nothing'], 0, 'sad mô tả trạng thái của me → bổ ngữ cho tân ngữ.'),
      mcq('In “She bought me a gift”, how many objects are there?', ['two', 'one', 'three', 'none'], 0, 'me (tân ngữ gián tiếp) + a gift (tân ngữ trực tiếp).'),
      mcq('Which word can be the subject of a clause?', ['Swimming', 'Swim to', 'Quickly', 'Very'], 0, 'Danh động từ (V-ing) làm được chủ ngữ: Swimming is fun.'),
      mcq('Which sentence has an intransitive verb (no object)?', ['The guests arrived late.', 'She needs a new phone.', 'I found my wallet.', 'They bought a house.'], 0, 'arrive là nội động từ, không cần tân ngữ.')
    ]),
    S('Chọn đáp án: câu đơn, ghép, phức', 2, MCI, [
      mcq('“We’re going on holiday tomorrow.” is a…', ['simple sentence', 'compound sentence', 'complex sentence', 'compound-complex sentence'], 0, 'Một mệnh đề độc lập → câu đơn.'),
      mcq('“I phoned her, but she wasn’t there.” is a…', ['compound sentence', 'simple sentence', 'complex sentence', 'fragment'], 0, 'Hai mệnh đề độc lập nối bằng but → câu ghép.'),
      mcq('“Although she was smart, she failed all her exams.” is a…', ['complex sentence', 'compound sentence', 'simple sentence', 'compound-complex sentence'], 0, '1 mệnh đề phụ (Although…) + 1 mệnh đề chính → câu phức.'),
      mcq('“My brother and I cooked and ate dinner.” is a…', ['simple sentence', 'compound sentence', 'complex sentence', 'compound-complex sentence'], 0, 'Chủ ngữ ghép, động từ ghép nhưng chỉ một mệnh đề → câu đơn.'),
      mcq('“When the bell rang, the students left, but the teacher stayed.” is a…', ['compound-complex sentence', 'complex sentence', 'compound sentence', 'simple sentence'], 0, '2 mệnh đề độc lập + 1 mệnh đề phụ → câu ghép phức.'),
      mcq('“Because I missed the bus.” is…', ['a fragment (incomplete)', 'a simple sentence', 'a compound sentence', 'a complex sentence'], 0, 'Chỉ có mệnh đề phụ thuộc → câu cụt, chưa hoàn chỉnh.'),
      mcq('“The book that I borrowed is interesting.” contains a…', ['relative clause', 'noun clause', 'adverb clause', 'no subordinate clause'], 0, '“that I borrowed” bổ nghĩa cho danh từ the book → mệnh đề quan hệ.'),
      mcq('In “I know where they went”, “where they went” is a…', ['noun clause', 'relative clause', 'adverb clause', 'main clause'], 0, 'Làm tân ngữ cho know → mệnh đề danh ngữ.'),
      mcq('In “I will go if it stops raining”, “if it stops raining” is a…', ['adverb clause', 'noun clause', 'relative clause', 'main clause'], 0, 'Chỉ điều kiện cho hành động go → mệnh đề trạng ngữ.'),
      mcq('Which sentence is correctly joined?', ['It started to rain, so we went inside.', 'It started to rain, we went inside.', 'Because it started to rain, so we went inside.', 'It started to rain so, we went inside.'], 0, 'Hai mệnh đề độc lập: dấu phẩy + so.')
    ]),
    S('Chọn đáp án: câu hỏi, mệnh lệnh, cảm thán', 2, MCI, [
      mcq('___ a lovely friend you are!', ['What', 'How', 'So', 'Such'], 0, 'Có cụm danh từ (a lovely friend) → What.'),
      mcq('___ beautiful that house was!', ['How', 'What', 'What a', 'Such'], 0, 'Chỉ có tính từ beautiful → How.'),
      mcq('___ awful weather we’re having!', ['What', 'What an', 'How', 'How an'], 0, 'weather không đếm được → What + adj + N, không có a/an.'),
      mcq('___ late again, please!', ['Don’t be', 'Don’t', 'Not be', 'Be not'], 0, 'Phủ định với tính từ/trạng thái → Don’t be.'),
      mcq('“___ go to the cinema tonight.” “Good idea!”', ['Let’s', 'Let', 'Lets us', 'Let we'], 0, 'Rủ rê, gợi ý cùng làm → Let’s + V.'),
      mcq('Who ___ the window?', ['broke', 'did break', 'did broke', 'breaks did'], 0, 'Who là chủ ngữ → không dùng trợ động từ: Who broke…?'),
      mcq('___ she play tennis well?', ['Does', 'Is', 'Do', 'Has'], 0, 'Câu hỏi Yes/No, chủ ngữ she, động từ thường → Does.'),
      mcq('Why ___ he tell me?', ['didn’t', 'not', 'he didn’t', 'wasn’t'], 0, 'Câu hỏi phủ định: Why + didn’t + S + V.'),
      mcq('Which is an imperative sentence?', ['Put it in the microwave for 2 minutes.', 'She put it in the microwave.', 'Did you put it in the microwave?', 'How hot the microwave is!'], 0, 'Bắt đầu bằng V nguyên mẫu, không chủ ngữ → câu mệnh lệnh.'),
      mcq('Which is a declarative sentence?', ['Some courses don’t begin until March.', 'Don’t begin yet!', 'When do the courses begin?', 'What a long course it is!'], 0, 'Nêu thông tin, dạng phủ định → câu trần thuật.')
    ]),
    /* ---------- Điền từ ---------- */
    S('Điền từ: What, How, Let’s, Don’t…', 1, FLI, [
      fill('____ a beautiful day it is!', ['What'], 'Cụm danh từ a beautiful day → What.'),
      fill('____ fast he runs!', ['How'], 'Trạng từ fast → How.'),
      fill('____ go for a walk. It’s sunny!', ['Let’s', 'Let us'], 'Rủ rê → Let’s.'),
      fill('____ touch that! It’s hot.', ['Don’t', 'Do not'], 'Mệnh lệnh phủ định → Don’t + V.'),
      fill('____ careful! The floor is wet.', ['Be'], 'Trước tính từ cần be: Be careful!'),
      fill('Let ____ show you how it works. (tôi)', ['me'], 'Let + tân ngữ: Let me…'),
      fill('____ you hungry? You haven’t eaten all day.', ['Aren’t', 'Are'], 'Câu hỏi với be, chủ ngữ you → Are / Aren’t (phủ định để tỏ ý ngạc nhiên).'),
      fill('____ did you go last weekend? – To the beach.', ['Where'], 'Câu trả lời là nơi chốn → Where.')
    ]),
    S('Điền từ: nối mệnh đề', 2, 'Gõ MỘT từ nối phù hợp (liên từ, đại từ quan hệ hoặc từ mở đầu mệnh đề danh ngữ).', [
      fill('It started to rain, ____ we went inside.', ['so'], 'Kết quả → so.'),
      fill('I phoned her, ____ she wasn’t there.', ['but', 'yet'], 'Đối lập → but.'),
      fill('____ she was considered smart, she failed all her exams.', ['Although', 'Though', 'Even though'], 'Tương phản trong câu phức → Although.'),
      fill('The book ____ I borrowed is interesting.', ['that', 'which'], 'Mệnh đề quan hệ chỉ vật → that / which.'),
      fill('I don’t know ____ they went. (đi đâu)', ['where'], 'Mệnh đề danh ngữ hỏi nơi chốn → where.'),
      fill('I didn’t go to work ____ I wasn’t feeling well.', ['because', 'as', 'since'], 'Nguyên nhân → because.'),
      fill('____ you said is my command.', ['What'], 'Mệnh đề danh ngữ làm chủ ngữ: What you said…'),
      fill('The man ____ lives next door is a pilot.', ['who', 'that'], 'Mệnh đề quan hệ chỉ người làm chủ ngữ → who / that.'),
      fill('I’m not sure ____ he will come or not.', ['whether', 'if'], 'Mệnh đề danh ngữ Yes/No → whether / if.')
    ]),
    /* ---------- Viết ngắn ---------- */
    S('Viết ngắn: gọi tên loại câu và thành phần', 2, SHI, [
      short('“It started to rain, so we went inside.” là câu đơn, ghép hay phức? (gõ: đơn / ghép / phức)', ['ghép', 'câu ghép', 'compound', 'compound sentence'], 'Hai mệnh đề độc lập nối bằng so → câu ghép.'),
      short('“I will go if it stops raining.” là câu đơn, ghép hay phức?', ['phức', 'câu phức', 'complex', 'complex sentence'], 'Có mệnh đề phụ if… → câu phức.'),
      short('“Nothing grows in these arid regions.” là câu đơn, ghép hay phức?', ['đơn', 'câu đơn', 'simple', 'simple sentence'], 'Một mệnh đề độc lập → câu đơn.'),
      short('Gõ tân ngữ trong câu: “She quickly realised her mistakes.”', ['her mistakes'], 'Đối tượng của realised → her mistakes.'),
      short('Gõ bổ ngữ trong câu: “All of them seemed surprised.”', ['surprised'], 'Sau động từ nối seem → bổ ngữ surprised.'),
      short('Gõ sung ngữ (trạng ngữ) trong câu: “Suddenly, it started to rain.”', ['suddenly'], 'Bỏ Suddenly câu vẫn đủ nghĩa → sung ngữ.'),
      short('Gõ mệnh đề phụ thuộc trong câu: “If I tell him, will he be angry?”', ['if i tell him'], 'Mở đầu bằng If → mệnh đề phụ thuộc.'),
      short('“Let’s go!” thuộc loại câu nào theo mục đích? (trần thuật / nghi vấn / mệnh lệnh / cảm thán)', ['mệnh lệnh', 'câu mệnh lệnh', 'imperative'], 'Let’s + V: câu mệnh lệnh dạng rủ rê.'),
      short('Gõ từ để hỏi phù hợp: “___ are you doing?” (bạn đang làm gì)', ['what'], 'Hỏi về việc → What.')
    ]),
    /* ---------- Sắp xếp câu ---------- */
    S('Sắp xếp câu: đủ các loại câu', 1, ORI, [
      order('She bought me a gift.', 'Cô ấy mua cho tôi một món quà.', 'S + V + O1 + O2: tân ngữ gián tiếp (me) đứng trước tân ngữ trực tiếp.'),
      order('Sam put an apple on the table.', 'Sam đặt một quả táo lên bàn.', 'S + V + O + C.'),
      order('All of them seemed surprised.', 'Tất cả bọn họ có vẻ ngạc nhiên.', 'S + V (seem) + C.'),
      order('What a lovely friend you are!', 'Bạn quả là một người bạn đáng yêu!', 'What + a + adj + N + S + V!'),
      order('How beautiful that house was!', 'Ngôi nhà kia mới đẹp làm sao!', 'How + adj + S + V!'),
      order('Why didn’t he tell me?', 'Tại sao anh ta không nói với tôi?', 'Từ để hỏi + trợ động từ phủ định + S + V?'),
      order('I know where they went.', 'Tôi biết họ đã đi đâu.', 'Mệnh đề danh ngữ giữ trật tự S + V: where they went.'),
      order('The book that I borrowed is interesting.', 'Cuốn sách mà tôi mượn rất thú vị.', 'Mệnh đề quan hệ đứng ngay sau danh từ nó bổ nghĩa.'),
      order('Don’t be late for the meeting.', 'Đừng đến họp muộn nhé.', 'Mệnh lệnh phủ định: Don’t be + adj.')
    ]),
    /* ---------- Nối cột ---------- */
    S('Nối cột: thành phần, mệnh đề và loại câu', 1, MTI, [
      match('Nối phần in hoa với vai trò của nó:', ['THE BABY is sleeping.', 'I can’t find MY KEY.', 'Jack is A DOCTOR.', 'They waited OUTSIDE.', 'She SMILED.'], ['chủ ngữ (S)', 'tân ngữ (O)', 'bổ ngữ (C)', 'sung ngữ (A)', 'động từ (V)'], 'Năm thành phần của mệnh đề.'),
      match('Nối câu với loại câu theo cấu trúc:', ['I enjoy reading books.', 'I was tired, so I went to bed.', 'I went to bed because I was tired.', 'When it rained, we stayed in, but Tom went out.'], ['câu đơn', 'câu ghép', 'câu phức', 'câu ghép phức'], 'Đếm số mệnh đề độc lập và phụ thuộc.'),
      match('Nối câu với loại câu theo mục đích:', ['I didn’t see them.', 'Are you hungry?', 'Hurry up!', 'How kind you are!'], ['trần thuật', 'nghi vấn', 'mệnh lệnh', 'cảm thán'], 'Bốn loại câu theo mục đích.'),
      match('Nối mệnh đề in hoa với loại của nó:', ['The man WHO CALLED is my uncle.', 'WHEN I ARRIVED, they left.', 'I believe THAT HE IS RIGHT.', 'I LIKE TEA, but he likes coffee.'], ['mệnh đề quan hệ (tính ngữ)', 'mệnh đề trạng ngữ', 'mệnh đề danh ngữ', 'mệnh đề độc lập'], 'Mệnh đề phụ thuộc làm tính từ, trạng từ hoặc danh từ.')
    ]),
    /* ---------- Sửa lỗi cả câu ---------- */
    S('Sửa lỗi sai: cấu trúc câu', 3, FIX, [
      fix('Although it was cold, but we went swimming.', ['Although it was cold, we went swimming.', 'It was cold, but we went swimming.'], 'Không dùng cặp although… but; giữ một liên từ.'),
      fix('Because it rained, so we stayed at home.', ['Because it rained, we stayed at home.', 'It rained, so we stayed at home.'], 'Không dùng cặp because… so.'),
      fix('My sister very beautiful.', ['My sister is very beautiful.'], 'Thiếu động từ be.'),
      fix('I don’t know where does she live.', ['I don’t know where she lives.'], 'Mệnh đề danh ngữ: trật tự S + V, không đảo.'),
      fix('What beautiful the house is!', ['How beautiful the house is!'], 'Chỉ có tính từ → How.'),
      fix('Who did call you last night?', ['Who called you last night?'], 'Who là chủ ngữ → không dùng did.'),
      fix('Don’t noisy, please!', ['Don’t be noisy, please!', 'Don’t be noisy please!'], 'Mệnh lệnh với tính từ cần be.'),
      fix('What an awful weather we’re having!', ['What awful weather we’re having!'], 'weather không đếm được → không có an.'),
      fix('The accident happened me last year.', ['The accident happened to me last year.'], 'happen là nội động từ → cần giới từ to.'),
      fix('Let’s to go to the cinema.', ['Let’s go to the cinema.'], 'Let’s + V nguyên mẫu, không có to.')
    ]),
    /* ---------- Sửa phần gạch chân ---------- */
    S('Sửa phần gạch chân: câu và mệnh đề', 2, FXI, [
      fx('It was late,', 'we', 'went home.', ['so we', 'and we'], 'Hai mệnh đề độc lập cần liên từ sau dấu phẩy → so we.'),
      fx('I didn’t go to work', 'so', 'I wasn’t feeling well.', ['because', 'as', 'since'], 'Vế sau là nguyên nhân, không phải kết quả → because.'),
      fx('', 'Although she was smart, but', 'she failed the exam.', ['Although she was smart,', 'Although she was smart'], 'Không dùng cặp although… but: bỏ but.'),
      fx('I wonder', 'what time is it', '.', ['what time it is'], 'Mệnh đề danh ngữ: S + V → what time it is.'),
      fx('', 'What', 'kind you are!', ['How'], 'Chỉ có tính từ → How.'),
      fx('', 'How', 'a lovely garden you have!', ['What'], 'Có a + adj + N → What.'),
      fx('', 'Not', 'be sad!', ['Don’t', 'Do not'], 'Mệnh lệnh phủ định → Don’t be…'),
      fx('Who', 'did send', 'you these flowers?', ['sent'], 'Who là chủ ngữ → Who sent…?'),
      fx('He made', 'sad me', '.', ['me sad'], 'S + V + O + C: tân ngữ me trước bổ ngữ sad.'),
      fx('Can you tell me where', 'is the station', '?', ['the station is'], 'Câu hỏi gián tiếp: S + V → where the station is.')
    ]),
    /* ---------- Điền đoạn văn ---------- */
    S('Điền đoạn văn: một chuyến dã ngoại', 2, CZI, [
      cz('We wanted to have a picnic, {1} the weather was terrible. {2} it was raining, we decided to stay at home. My brother, {3} loves cooking, made pizza. "{4} delicious it smells!" Mum said. "{5} eat now!" shouted my little sister. "{6} touch the oven," Dad warned her, "it’s still hot." In the end, I think {7} we had more fun at home than in the park.', [
        [['but', 'so', 'because'], 0, 'Đối lập: muốn đi nhưng thời tiết xấu → but.'],
        [['Because', 'So', 'But'], 0, 'Mệnh đề phụ chỉ nguyên nhân đứng đầu câu → Because.'],
        [['who', 'which', 'what'], 0, 'Mệnh đề quan hệ chỉ người (my brother) → who.'],
        [['How', 'What', 'What a'], 0, 'Chỉ có tính từ delicious → How.'],
        [['Let’s', 'Let', 'Lets to'], 0, 'Rủ rê → Let’s + V.'],
        [['Don’t', 'Not', 'No'], 0, 'Mệnh lệnh phủ định → Don’t.'],
        [['that', 'what', 'which'], 0, 'Mệnh đề danh ngữ làm tân ngữ cho think → that.']
      ], 'Đoạn văn dùng đủ câu ghép, câu phức, mệnh đề quan hệ, câu cảm thán và câu mệnh lệnh.'),
      cz('A: {1} you see the news last night?\nB: No, I didn’t. {2} happened?\nA: A big storm hit the coast. I don’t know {3} many people were hurt, {4} the roads are closed.\nB: {5} terrible news! {6} call our friends there and check {7} they are OK.', [
        [['Did', 'Do', 'Were'], 0, 'Câu hỏi Yes/No quá khứ, động từ thường → Did.'],
        [['What'], 'What là chủ ngữ → What happened? (không dùng did).'],
        [['how', 'what', 'which'], 0, 'Mệnh đề danh ngữ hỏi số lượng → how many.'],
        [['but', 'because', 'although'], 0, 'Hai mệnh đề độc lập, ý đối lập nhẹ → but.'],
        [['What', 'How', 'What a'], 0, 'news không đếm được → What + adj + N.'],
        [['Let’s', 'Let', 'Don’t'], 0, 'Gợi ý cùng làm → Let’s.'],
        [['if', 'what', 'who'], 0, 'Mệnh đề danh ngữ Yes/No → if / whether.']
      ], 'Hội thoại dùng câu hỏi, câu cảm thán, câu mệnh lệnh và mệnh đề danh ngữ.')
    ]),
    /* ---------- Viết lại câu ---------- */
    S('Viết lại câu: đổi loại câu', 3, RWI, [
      rew('It was raining, but we went for a walk.', 'although', ['Although it was raining, we went for a walk.', 'We went for a walk although it was raining.'], 'Câu ghép (but) → câu phức (although); bỏ but.'),
      rew('I was tired, so I went to bed early.', 'because', ['Because I was tired, I went to bed early.', 'I went to bed early because I was tired.'], 'so → because; nguyên nhân đi sau because.'),
      rew('The house is very beautiful.', 'how', ['How beautiful the house is!'], 'Câu cảm thán với tính từ: How + adj + S + V!'),
      rew('She is a very kind teacher.', 'what', ['What a kind teacher she is!'], 'Câu cảm thán với danh từ: What + a + adj + N + S + V!'),
      rew('Where does he live? I don’t know.', 'where', ['I don’t know where he lives.'], 'Ghép câu hỏi vào câu → mệnh đề danh ngữ, trật tự S + V.'),
      rew('Shall we go to the beach?', 'let’s', ['Let’s go to the beach.', 'Let’s go to the beach!'], 'Gợi ý → Let’s + V.'),
      rew('You must not open the door.', 'don’t', ['Don’t open the door.', 'Don’t open the door!'], 'Cấm → câu mệnh lệnh phủ định.'),
      rew('He said something. It surprised everyone.', 'what', ['What he said surprised everyone.'], 'Mệnh đề danh ngữ làm chủ ngữ: What he said…')
    ]),
    /* ---------- Gộp câu ---------- */
    S('Gộp câu: câu ghép và câu phức', 2, CBI, [
      comb(['I phoned her.', 'She wasn’t there. (but)'], ['I phoned her, but she wasn’t there.', 'I phoned her but she wasn’t there.'], 'Câu ghép: , + but.'),
      comb(['It started to rain.', 'We went inside. (so)'], ['It started to rain, so we went inside.'], 'Câu ghép chỉ kết quả: , + so.'),
      comb(['I borrowed a book.', 'The book is interesting. (that)'], ['The book that I borrowed is interesting.', 'The book which I borrowed is interesting.', 'The book I borrowed is interesting.'], 'Mệnh đề quan hệ bổ nghĩa cho the book.'),
      comb(['She was considered smart.', 'She failed all her exams. (although)'], ['Although she was considered smart, she failed all her exams.', 'She failed all her exams although she was considered smart.'], 'Câu phức chỉ tương phản.'),
      comb(['I gave him a blue jacket for Christmas.', 'It cost over $100. (which)'], ['The blue jacket which I gave him for Christmas cost over $100.', 'The blue jacket, which I gave him for Christmas, cost over $100.', 'The blue jacket that I gave him for Christmas cost over $100.'], 'Mệnh đề quan hệ chen giữa chủ ngữ và động từ.'),
      comb(['It stops raining.', 'I will go out. (if)'], ['If it stops raining, I will go out.', 'I will go out if it stops raining.', 'If it stops raining, I’ll go out.', 'I’ll go out if it stops raining.'], 'Mệnh đề điều kiện đứng đầu → dấu phẩy.'),
      comb(['Where did they go?', 'I know.'], ['I know where they went.'], 'Câu hỏi thành mệnh đề danh ngữ: bỏ did, động từ chia quá khứ.'),
      comb(['The bell rang.', 'The students left.', 'The teacher stayed. (when, but)'], ['When the bell rang, the students left, but the teacher stayed.', 'The students left when the bell rang, but the teacher stayed.'], 'Câu ghép phức: 1 mệnh đề phụ + 2 mệnh đề độc lập.')
    ]),
    /* ---------- Nghe chép ---------- */
    S('Nghe chép: các loại câu', 1, DCI, [
      dict('The decision was made while I was away.', 'Câu phức: mệnh đề phụ while I was away.'),
      dict('I phoned her, but she wasn’t there.', 'Câu ghép với but.'),
      dict('What are you doing?', 'Câu hỏi với từ để hỏi.'),
      dict('Don’t be sad!', 'Câu mệnh lệnh phủ định.'),
      dict('Let me show you how it works.', 'Let + tân ngữ + V; how it works là mệnh đề danh ngữ.'),
      dict('How beautiful that house was!', 'Câu cảm thán với How.'),
      dict('What a lovely friend you are!', 'Câu cảm thán với What a.'),
      dict('Although she was considered smart, she failed all her exams.', 'Câu phức với although.'),
      dict('Aren’t you hungry?', 'Câu hỏi phủ định.', ['Are not you hungry?'])
    ])
  ]);
})();
