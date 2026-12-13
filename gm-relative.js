/* gm-relative.js: chủ điểm Mệnh đề quan hệ (v83): phần Hiểu sâu + bài tập đủ các dạng.
   Lý thuyết nằm ở pack_grammar_relative_lentrinh.json. Cần gmx2.js (window.GX) nạp trước.
   Câu bài tập viết mới, không chép lại ví dụ của phần lý thuyết. */
(function () {
  window.GDEEP = window.GDEEP || {};
  window.GDEEP['gm-relative'] = {
    core: "Mệnh đề quan hệ là cách <b>gắn thêm thông tin vào một danh từ</b> mà không phải viết thêm câu: <i>The man <b>who called you</b> is my uncle.</i> Chỉ cần trả lời hai câu hỏi: danh từ phía trước là <b>người, vật, nơi chốn, thời gian hay lý do</b>? và đại từ quan hệ làm <b>chủ ngữ, tân ngữ hay sở hữu</b> trong mệnh đề? Thêm một quyết định nữa: thông tin là <b>cần thiết</b> (không phẩy) hay <b>thêm vào</b> (có phẩy).",
    vn: [
      "Tiếng Việt đặt “mà” hoặc không cần gì: “người (mà) tôi gặp”. Tiếng Anh <b>bắt buộc</b> có đại từ quan hệ khi nó làm chủ ngữ: ✘ <i>The man lives next door is a pilot.</i> → ✔ <i>The man <b>who</b> lives next door…</i>",
      "Người Việt hay lặp lại đại từ: “người mà <b>cô ấy</b> giúp tôi”. Tiếng Anh không lặp: ✘ <i>the girl who <b>she</b> helped me</i> → ✔ <i>the girl who helped me</i>.",
      "“Nơi mà” không phải lúc nào cũng là <b>where</b>: nếu động từ sau còn thiếu tân ngữ thì dùng <b>which</b>: <i>the city <b>which</b> we visited</i> nhưng <i>the city <b>where</b> we live</i>.",
      "Tiếng Việt không có dấu phẩy phân biệt nghĩa. Tiếng Anh thì có: <i>My sister who lives in Hue</i> (tôi có nhiều chị) khác <i>My sister, who lives in Hue,</i> (tôi chỉ có một chị).",
      "“Điều này / việc đó” nối theo cả câu trước → <b>, which</b>, không phải <b>that</b> hay <b>what</b>: ✔ <i>He passed the exam, <b>which</b> surprised us.</i>"
    ],
    steps: [
      "Tìm <b>danh từ</b> mà mệnh đề bổ nghĩa: người → who / whom / that; vật → which / that; nơi chốn → where; thời gian → when; lý do → why; sở hữu → whose.",
      "Xem chỗ trống đứng trước gì: trước <b>động từ</b> → đại từ làm chủ ngữ (who / which / that); trước <b>chủ ngữ + động từ</b> mà động từ thiếu tân ngữ → đại từ làm tân ngữ (who / whom / which / that, có thể bỏ); trước <b>danh từ</b> → whose.",
      "Mệnh đề sau đã <b>đủ</b> chủ ngữ, động từ, tân ngữ? → where / when / why (= giới từ + which).",
      "Danh từ đã <b>cụ thể</b> (tên riêng, my father, the Eiffel Tower…) hoặc có dấu phẩy → mệnh đề không xác định: không dùng that, không bỏ đại từ.",
      "Có <b>giới từ</b> đứng trước chỗ trống → chỉ whom (người) hoặc which (vật).",
      "Muốn rút gọn: chủ động → V-ing; bị động → V3; sau the first / last / only / so sánh nhất → to V."
    ],
    pairs: [
      { a: ["My brother who lives in Da Nang is a chef.", "Không phẩy: tôi có nhiều anh trai, đây là người ở Đà Nẵng."], b: ["My brother, who lives in Da Nang, is a chef.", "Có phẩy: tôi chỉ có một anh trai, Đà Nẵng là thông tin thêm."], why: "Dấu phẩy biến mệnh đề <b>xác định</b> thành <b>không xác định</b> và đổi nghĩa của câu." },
      { a: ["This is the village where my grandparents live.", "where + mệnh đề đầy đủ (live không cần tân ngữ)."], b: ["This is the village which we visited last year.", "which làm tân ngữ cho visited."], why: "Cùng là nơi chốn, nhưng mệnh đề sau thiếu tân ngữ thì dùng <b>which / that</b>, đủ rồi thì dùng <b>where</b>." },
      { a: ["The student who won the prize is from Hanoi.", "who = chủ ngữ (người thắng giải)."], b: ["The student whose essay won the prize is from Hanoi.", "whose + danh từ = sở hữu (bài luận của bạn ấy)."], why: "<b>who</b> thay cho người; <b>whose</b> thay cho his / her / their và luôn đi kèm một danh từ." },
      { a: ["She failed the test, which upset her parents.", "which thay cho cả mệnh đề “cô ấy trượt”."], b: ["She failed the test which she had prepared for.", "which chỉ thay cho “the test”."], why: "Có phẩy trước <b>which</b> và không có danh từ phù hợp → which nói về <b>cả sự việc</b>." },
      { a: ["The man standing at the door is my teacher.", "V-ing: chủ động (người đang đứng)."], b: ["The letter sent yesterday has arrived.", "V3: bị động (lá thư được gửi)."], why: "Rút gọn: danh từ <b>tự làm</b> hành động → V-ing; danh từ <b>bị / được</b> làm → V3." }
    ],
    errs: [
      ["The man lives next door is a pilot.", "The man who lives next door is a pilot.", "Đại từ quan hệ làm chủ ngữ không được bỏ."],
      ["This is the book which I bought it yesterday.", "This is the book which I bought yesterday.", "which đã là tân ngữ, không thêm it."],
      ["My father, that is a doctor, works very hard.", "My father, who is a doctor, works very hard.", "Mệnh đề không xác định (có phẩy) không dùng that."],
      ["The girl who her bike was stolen called the police.", "The girl whose bike was stolen called the police.", "Sở hữu → whose + danh từ."],
      ["This is the house where I bought last year.", "This is the house which I bought last year.", "bought thiếu tân ngữ → which / that, không dùng where."],
      ["The woman to who I spoke was very helpful.", "The woman to whom I spoke was very helpful.", "Sau giới từ chỉ dùng whom."],
      ["He passed the exam, that surprised everyone.", "He passed the exam, which surprised everyone.", "Thay cho cả mệnh đề → , which."]
    ],
    ielts: {
      x: "<b>Writing</b>: mệnh đề quan hệ là cách nhanh nhất để có câu phức đúng, tăng điểm Grammatical Range. Hay dùng: <i>people who…</i>, <i>countries where…</i>, <i>, which means that…</i>, <i>a factor that…</i>. Task 1 hay dùng rút gọn: <i>the figure <b>shown</b> in the chart</i>, <i>the number of people <b>living</b> in cities</i>. <b>Reading / Listening</b>: nhận ra mệnh đề quan hệ giúp tìm đúng danh từ mà thông tin nói tới, nhất là trong câu dài.",
      ex: [
        ["Young people who spend too much time online may suffer from poor sleep.", "Người trẻ dành quá nhiều thời gian trên mạng có thể bị ngủ kém. (Writing Task 2)"],
        ["The number of tourists visiting the city doubled, which put pressure on local services.", "Lượng khách tới thành phố tăng gấp đôi, điều này gây áp lực lên dịch vụ địa phương. (Writing, rút gọn V-ing + , which)"],
        ["My hometown is a small coastal town where most people work in fishing.", "Quê tôi là một thị trấn ven biển nhỏ, nơi hầu hết mọi người làm nghề đánh cá. (Speaking Part 1)"]
      ]
    },
    memo: "Người: who (whom sau giới từ) · Vật: which · Cả hai, chỉ khi không phẩy: that · Sở hữu: whose + N · Nơi / lúc / lý do + mệnh đề đầy đủ: where / when / why. Có phẩy: không that, không bỏ đại từ. Rút gọn: chủ động V-ing, bị động V3, sau first / last / only: to V.",
    quiz: [
      { q: "The girl ___ phone was stolen went to the police.", o: ["who", "whose", "which"], a: 1, why: "Có danh từ phone ngay sau, nghĩa sở hữu → whose." },
      { q: "Câu nào đúng?", o: ["My mother, that is a nurse, works at night.", "My mother, who is a nurse, works at night.", "My mother who is a nurse, works at night."], a: 1, why: "Mệnh đề không xác định: hai dấu phẩy và who, không dùng that." },
      { q: "This is the café ___ we first met.", o: ["which", "where", "whom"], a: 1, why: "we first met đã đủ nghĩa (không thiếu tân ngữ), chỉ nơi chốn → where." },
      { q: "He was the last person ___ the building.", o: ["leaving", "to leave", "left"], a: 1, why: "Sau the last → rút gọn bằng to V." },
      { q: "She has three brothers, all of ___ are engineers.", o: ["them", "who", "whom"], a: 2, why: "Lượng từ + of + whom trong mệnh đề không xác định." }
    ]
  };

  var G = window.GX; if (!G) return;
  var S = G.S, mcq = G.mcq, fill = G.fill, short = G.short, fix = G.fix, fx = G.fx, rew = G.rew, comb = G.comb, dict = G.dict, match = G.match, cz = G.cz;
  function order(s, vi, exp) { return { t: 'order', q: 'Sắp xếp các từ thành câu hoàn chỉnh:', a: [s], vi: vi, exp: exp }; }
  var MCI = 'Chọn đáp án đúng nhất.';
  var FLI = 'Gõ MỘT đại từ quan hệ (hoặc cụm từ) đúng vào chỗ trống. Nếu có thể bỏ trống, vẫn gõ một đại từ đúng.';
  var SHI = 'Gõ câu trả lời ngắn vào ô (một từ hoặc một cụm ngắn).';
  var ORI = 'Kéo hoặc bấm các từ theo đúng thứ tự để tạo thành câu đúng.';
  var MTI = 'Chọn ở cột phải ý khớp với từng dòng bên trái.';
  var FXI = 'Mỗi câu có một phần gạch chân bị sai. Gõ lại đúng phần gạch chân (không gõ cả câu).';
  var FIX = 'Mỗi câu có MỘT lỗi về mệnh đề quan hệ. Viết lại cả câu cho đúng.';
  var CZI = 'Đọc cả đoạn trước, rồi chọn hoặc gõ từ đúng cho từng chỗ trống.';
  var RWI = 'Viết lại câu sao cho nghĩa không đổi, bắt buộc dùng từ cho sẵn.';
  var CBI = 'Nối các câu thành MỘT câu có mệnh đề quan hệ, dùng từ trong ngoặc (nếu có), đúng dấu phẩy.';
  var DCI = 'Bấm 🔊 Nghe (có thể nghe chậm), rồi gõ lại nguyên câu, chú ý dấu phẩy và dấu câu cuối câu.';

  G.add('gm-relative', [
    /* ---------- Chọn đáp án ---------- */
    S('Chọn đáp án: who, which, whose, where…', 1, MCI, [
      mcq('The nurse ___ looked after my grandmother was very kind.', ['who', 'which', 'whose', 'where'], 0, 'Người (the nurse), làm chủ ngữ của looked after → who.'),
      mcq('I lost the umbrella ___ my aunt gave me.', ['which', 'who', 'whose', 'where'], 0, 'Vật (the umbrella), làm tân ngữ của gave → which.'),
      mcq('That’s the boy ___ dog bit the postman.', ['whose', 'who', 'which', 'whom'], 0, 'Sau chỗ trống là danh từ dog, nghĩa “con chó của cậu bé” → whose.'),
      mcq('This is the market ___ my mum buys fresh fish.', ['where', 'which', 'who', 'when'], 0, 'my mum buys fresh fish đã đủ tân ngữ, chỉ nơi chốn → where.'),
      mcq('I still remember the summer ___ we went camping by the lake.', ['when', 'where', 'which', 'why'], 0, 'Thời gian (the summer) + mệnh đề đầy đủ → when.'),
      mcq('Nobody knows the reason ___ she quit her job.', ['why', 'which', 'when', 'where'], 0, 'the reason + mệnh đề đầy đủ → why (= for which).'),
      mcq('The laptop ___ is on the desk belongs to Minh.', ['that', 'who', 'whose', 'where'], 0, 'Vật làm chủ ngữ, mệnh đề xác định → that (hoặc which).'),
      mcq('Is this the song ___ you were talking about?', ['which', 'who', 'where', 'whose'], 0, 'Vật, giới từ about đứng cuối mệnh đề → which / that.'),
      mcq('My cousin Lan, ___ studies in Japan, is coming home next week.', ['who', 'that', 'which', 'whose'], 0, 'Tên riêng + dấu phẩy → mệnh đề không xác định, người → who (không dùng that).'),
      mcq('There was nothing ___ we could do to save the plant.', ['that', 'what', 'who', 'where'], 0, 'Sau nothing dùng that.')
    ]),
    S('Chọn đáp án: dấu phẩy, giới từ, lượng từ', 2, MCI, [
      mcq('Which sentence is correct?', ['Mount Fansipan, which is in Lao Cai, is the highest mountain in Vietnam.', 'Mount Fansipan, that is in Lao Cai, is the highest mountain in Vietnam.', 'Mount Fansipan which is in Lao Cai is the highest mountain in Vietnam.', 'Mount Fansipan, is in Lao Cai, is the highest mountain in Vietnam.'], 0, 'Tên riêng → mệnh đề không xác định: hai dấu phẩy + which.'),
      mcq('The manager to ___ I sent the email never replied.', ['whom', 'who', 'that', 'which'], 0, 'Sau giới từ to, chỉ người → whom.'),
      mcq('The drawer in ___ I keep my passport is locked.', ['which', 'that', 'where', 'whom'], 0, 'Sau giới từ in, chỉ vật → which (không dùng that).'),
      mcq('Our team has twelve players, most of ___ are under 20.', ['whom', 'them', 'who', 'that'], 0, 'Lượng từ + of + whom (người).'),
      mcq('I bought two dresses, neither of ___ fits me now.', ['which', 'them', 'that', 'what'], 0, 'Lượng từ + of + which (vật).'),
      mcq('He forgot his wife’s birthday, ___ made her very upset.', ['which', 'that', 'what', 'who'], 0, 'Thay cho cả mệnh đề trước → , which.'),
      mcq('In which sentence can the relative pronoun be left out?', ['The cake that she baked was delicious.', 'The man who fixed my car was friendly.', 'My dad, who is 50, runs every day.', 'The bus which goes to the airport is late.'], 0, 'Chỉ bỏ được đại từ làm tân ngữ trong mệnh đề xác định: the cake (that) she baked.'),
      mcq('“My aunt who lives in Hue is a teacher.” (no commas) suggests that…', ['I have more than one aunt.', 'I have only one aunt.', 'my aunt is not a teacher.', 'the sentence is wrong.'], 0, 'Không phẩy = mệnh đề xác định → cần chỉ rõ dì nào, nghĩa là có nhiều dì.'),
      mcq('The film ___ we watched last night was too long.', ['that', 'who', 'whose', 'where'], 0, 'Vật, làm tân ngữ trong mệnh đề xác định → that / which (hoặc bỏ hẳn).'),
      mcq('The hotel ___ we stayed at was near the beach.', ['which', 'where', 'in which', 'at where'], 0, 'Giới từ at ở cuối mệnh đề → which (where đã bao gồm giới từ nên không đi với at).')
    ]),
    S('Chọn đáp án: rút gọn mệnh đề quan hệ', 3, MCI, [
      mcq('The girl ___ next to me in class is very funny.', ['sitting', 'sat', 'to sit', 'sits'], 0, 'Chủ động (the girl is sitting) → V-ing.'),
      mcq('Most of the coffee ___ in this shop comes from Dak Lak.', ['sold', 'selling', 'to sell', 'sells'], 0, 'Bị động (coffee is sold) → V3.'),
      mcq('Lan was the first student ___ the answer.', ['to find', 'finding', 'found', 'finds'], 0, 'Sau the first → to V.'),
      mcq('He is the oldest man ___ the marathon this year.', ['to complete', 'completing', 'completed', 'complete'], 0, 'Sau so sánh nhất → to V.'),
      mcq('Children ___ near the river must be careful.', ['playing', 'played', 'to playing', 'are playing'], 0, 'Chủ động (children who play) → V-ing.'),
      mcq('The bridge ___ in 1902 is still in use.', ['built', 'building', 'to build', 'was built'], 0, 'Bị động (the bridge was built) → V3.'),
      mcq('I need a quiet room ___ in.', ['to study', 'studying', 'studied', 'study'], 0, 'Chỉ mục đích (phòng để học) → to V.'),
      mcq('Mr Nam, ___, gave a short speech.', ['our new headteacher', 'who our new headteacher', 'is our new headteacher', 'that is our new headteacher'], 0, 'Rút gọn cụm danh từ: bỏ who + is → our new headteacher.')
    ]),
    /* ---------- Điền từ ---------- */
    S('Điền từ: đại từ quan hệ', 1, FLI, [
      fill('The doctor ____ treated me was very patient.', ['who', 'that'], 'Người, làm chủ ngữ → who / that.'),
      fill('I can’t find the keys ____ I put on the table.', ['which', 'that'], 'Vật, làm tân ngữ → which / that (có thể bỏ).'),
      fill('Hoa, ____ father is a pilot, has travelled to many countries.', ['whose'], 'Sở hữu (bố của Hoa) → whose.'),
      fill('Da Lat is the city ____ I spent my childhood.', ['where', 'in which'], 'Nơi chốn + mệnh đề đầy đủ → where.'),
      fill('Monday is the day ____ I feel most tired.', ['when', 'on which'], 'Thời gian → when.'),
      fill('That’s the reason ____ I moved to Saigon.', ['why', 'for which'], 'Lý do → why.'),
      fill('He forgot to call his mother, ____ annoyed her a lot.', ['which'], 'Thay cho cả mệnh đề → , which.'),
      fill('All ____ I want is a good night’s sleep.', ['that'], 'Sau all dùng that.'),
      fill('The phone ____ battery lasts two days is quite expensive.', ['whose'], 'Sở hữu (pin của điện thoại) → whose.')
    ]),
    S('Điền từ: giới từ, lượng từ và rút gọn', 2, 'Gõ MỘT từ (hoặc dạng đúng của động từ trong ngoặc) vào chỗ trống.', [
      fill('The colleague with ____ I share an office is on holiday.', ['whom'], 'Sau giới từ with, chỉ người → whom.'),
      fill('The town in ____ she was born is very small.', ['which'], 'Sau giới từ in, chỉ vật → which.'),
      fill('I have two sisters, both of ____ are nurses.', ['whom'], 'both of + whom.'),
      fill('We visited three museums, none of ____ was open on Monday.', ['which'], 'none of + which.'),
      fill('The man ____ (wear) a red hat is my uncle.', ['wearing'], 'Chủ động → V-ing.'),
      fill('The cakes ____ (make) by my grandmother are always delicious.', ['made'], 'Bị động → V3.'),
      fill('Nam was the only player ____ (score) in the final.', ['to score'], 'Sau the only → to V.', 'Gõ 2 từ'),
      fill('The documents ____ (send) yesterday have not arrived.', ['sent'], 'Bị động → V3.')
    ]),
    /* ---------- Viết ngắn ---------- */
    S('Viết ngắn: nhận diện mệnh đề quan hệ', 2, SHI, [
      short('Gõ mệnh đề quan hệ trong câu: “The bag that I bought yesterday is broken.”', ['that i bought yesterday'], 'Mệnh đề bắt đầu bằng that, bổ nghĩa cho the bag.'),
      short('Gõ danh từ mà mệnh đề quan hệ bổ nghĩa: “I met a man whose son plays for the national team.”', ['a man', 'man'], 'whose son… bổ nghĩa cho a man.'),
      short('“My grandfather, who is 85, still rides a bike.” là mệnh đề xác định hay không xác định? (gõ: xác định / không xác định)', ['không xác định', 'non-defining'], 'Có dấu phẩy, danh từ đã cụ thể → không xác định.'),
      short('“The students who failed the test must take it again.” là mệnh đề xác định hay không xác định?', ['xác định', 'defining'], 'Không phẩy, cần để chỉ rõ học sinh nào → xác định.'),
      short('Trong “The pizza that we ordered was cold”, đại từ that làm chủ ngữ hay tân ngữ? (gõ: chủ ngữ / tân ngữ)', ['tân ngữ', 'object'], 'We ordered the pizza → the pizza là tân ngữ.'),
      short('Trong “The pizza that arrived was cold”, đại từ that làm chủ ngữ hay tân ngữ?', ['chủ ngữ', 'subject'], 'The pizza arrived → the pizza là chủ ngữ.'),
      short('where trong “the village where I was born” tương đương với giới từ nào + which? (gõ cụm)', ['in which'], 'where = in which (sinh ra ở làng).'),
      short('Rút gọn phần in hoa: “The woman WHO IS SINGING on stage is my teacher.” (gõ phần thay thế)', ['singing'], 'Chủ động → V-ing: The woman singing on stage…')
    ]),
    /* ---------- Sắp xếp câu ---------- */
    S('Sắp xếp câu: mệnh đề quan hệ', 1, ORI, [
      order('The teacher who taught us English has retired.', 'Cô giáo đã dạy chúng tôi tiếng Anh đã nghỉ hưu.', 'Mệnh đề quan hệ đứng ngay sau danh từ the teacher, trước động từ chính has retired.'),
      order('I like the jacket that you are wearing.', 'Tôi thích cái áo khoác bạn đang mặc.', 'that làm tân ngữ của wearing.'),
      order('This is the restaurant where we had our first date.', 'Đây là nhà hàng nơi chúng tôi hẹn hò lần đầu.', 'where + mệnh đề đầy đủ.'),
      order('She is the woman whose car was stolen.', 'Cô ấy là người phụ nữ bị mất trộm xe.', 'whose + danh từ car.'),
      order('My father, who is a farmer, gets up at five.', 'Bố tôi, một nông dân, dậy lúc năm giờ.', 'Mệnh đề không xác định nằm giữa hai dấu phẩy.'),
      order('He was the first person to arrive at the party.', 'Anh ấy là người đầu tiên đến bữa tiệc.', 'the first + to V.'),
      order('The road leading to the village is very narrow.', 'Con đường dẫn vào làng rất hẹp.', 'Rút gọn chủ động bằng V-ing.'),
      order('The house in which they live is very old.', 'Ngôi nhà họ đang sống rất cũ.', 'Giới từ + which (trang trọng).')
    ]),
    /* ---------- Nối cột ---------- */
    S('Nối cột: đại từ quan hệ và cách dùng', 1, MTI, [
      match('Nối đại từ quan hệ với cách dùng:', ['who', 'which', 'whose', 'where', 'when'], ['người, làm chủ ngữ / tân ngữ', 'vật, sự việc', 'sở hữu, + danh từ', 'nơi chốn (= in/at which)', 'thời gian (= on/in which)'], 'Năm đại từ quan hệ thường gặp.'),
      match('Nối nửa đầu với nửa sau phù hợp:', ['The shop where', 'The girl whose', 'The film which', 'The day when'], ['I buy my bread is closed.', 'bag was stolen is crying.', 'we saw was boring.', 'we met was rainy.'], 'where / when + mệnh đề đầy đủ; whose + danh từ; which làm tân ngữ.'),
      match('Nối câu đầy đủ với câu rút gọn:', ['the man who is waiting outside', 'the letters which were written by him', 'the first person who arrived', 'Mr Ba, who is our neighbour,'], ['the man waiting outside', 'the letters written by him', 'the first person to arrive', 'Mr Ba, our neighbour,'], 'Chủ động → V-ing · bị động → V3 · the first → to V · cụm danh từ.'),
      match('Nối câu với loại mệnh đề quan hệ:', ['The book I lent you is mine.', 'Ha Long Bay, which is in Quang Ninh, is famous.', 'She won the prize, which surprised us.', 'I met two boys, both of whom were tall.'], ['xác định, bỏ đại từ tân ngữ', 'không xác định, bổ nghĩa cho danh từ', 'which thay cho cả mệnh đề', 'lượng từ + of + whom'], 'Các dạng mệnh đề quan hệ chính.')
    ]),
    /* ---------- Sửa lỗi cả câu ---------- */
    S('Sửa lỗi sai: mệnh đề quan hệ', 3, FIX, [
      fix('The boy broke the window has run away.', ['The boy who broke the window has run away.', 'The boy that broke the window has run away.'], 'Đại từ quan hệ làm chủ ngữ không được bỏ.'),
      fix('The bike which I borrowed it from Nam is broken.', ['The bike which I borrowed from Nam is broken.', 'The bike that I borrowed from Nam is broken.', 'The bike I borrowed from Nam is broken.'], 'which đã là tân ngữ → bỏ it.'),
      fix('My best friend, that lives in Hanoi, is visiting me.', ['My best friend, who lives in Hanoi, is visiting me.'], 'Mệnh đề không xác định không dùng that.'),
      fix('The singer who her songs are popular is coming to Vietnam.', ['The singer whose songs are popular is coming to Vietnam.'], 'Sở hữu → whose + danh từ, không dùng who her.'),
      fix('This is the park where we visited last Sunday.', ['This is the park which we visited last Sunday.', 'This is the park that we visited last Sunday.', 'This is the park we visited last Sunday.'], 'visited thiếu tân ngữ → which / that.'),
      fix('The teacher about who we talked is very strict.', ['The teacher about whom we talked is very strict.', 'The teacher who we talked about is very strict.', 'The teacher whom we talked about is very strict.'], 'Sau giới từ dùng whom.'),
      fix('She lost her passport, that made the trip difficult.', ['She lost her passport, which made the trip difficult.'], 'Thay cho cả mệnh đề → , which.'),
      fix('I have three cousins, all of them live abroad.', ['I have three cousins, all of whom live abroad.'], 'Nối hai mệnh đề bằng lượng từ + of + whom, không dùng them.'),
      fix('The man standing at the bus stop he is my uncle.', ['The man standing at the bus stop is my uncle.'], 'Chủ ngữ là the man… → không lặp he.'),
      fix('The houses building last year are already for sale.', ['The houses built last year are already for sale.'], 'Nhà được xây → bị động → V3 built.')
    ]),
    /* ---------- Sửa phần gạch chân ---------- */
    S('Sửa phần gạch chân: đại từ và rút gọn', 2, FXI, [
      fx('The waiter', 'which', 'served us was very polite.', ['who', 'that'], 'Người → who / that.'),
      fx('I lost the ring', 'who', 'my grandmother gave me.', ['which', 'that'], 'Vật → which / that.'),
      fx('The man', 'who', 'wallet was found is very happy.', ['whose'], 'Sau là danh từ wallet → whose.'),
      fx('This is the hospital', 'which', 'I was born.', ['where', 'in which'], 'I was born đã đủ nghĩa → where.'),
      fx('Hanoi,', 'that', 'is the capital of Vietnam, has a long history.', ['which'], 'Tên riêng + phẩy → which, không dùng that.'),
      fx('The woman to', 'who', 'I gave the money has disappeared.', ['whom'], 'Sau giới từ → whom.'),
      fx('Visitors', 'enter', 'the museum must buy a ticket.', ['entering', 'who enter'], 'Rút gọn chủ động → entering.'),
      fx('The bags', 'leaving', 'at the station were taken away.', ['left'], 'Túi bị bỏ lại → bị động → left.'),
      fx('She was the last person', 'leaving', 'the office.', ['to leave'], 'Sau the last → to leave.'),
      fx('I invited ten friends, half of', 'them', 'came.', ['whom'], 'Lượng từ + of + whom trong mệnh đề quan hệ.')
    ]),
    /* ---------- Điền đoạn văn ---------- */
    S('Điền đoạn văn: mệnh đề quan hệ', 2, CZI, [
      cz('Last summer I visited Hoi An, {1} is one of the most beautiful towns in Vietnam. I stayed with a family {2} house was right next to the river. The woman {3} owned the house cooked for us every evening. She showed me the shop {4} she buys her silk, and told me about the year {5} the town was badly flooded. On my last day, I bought a lantern {6} by a local artist. It was the best trip {7} I have ever had.', [
        [['which', 'that', 'where'], 0, 'Tên riêng + phẩy → which (không that). Hoi An là chủ ngữ của is → không dùng where.'],
        [['whose', 'who', 'which'], 0, 'Sau là danh từ house → whose.'],
        [['who', 'which', 'whose'], 0, 'Người, làm chủ ngữ → who.'],
        [['where', 'which', 'when'], 0, 'she buys her silk đã đủ tân ngữ → where.'],
        [['when', 'where', 'which'], 0, 'Thời gian + mệnh đề đầy đủ → when.'],
        [['made', 'making', 'to make'], 0, 'Đèn lồng được làm → bị động → made.'],
        [['that', 'what', 'where'], 0, 'Sau so sánh nhất (the best trip) dùng that.']
      ], 'Đoạn văn dùng which, whose, who, where, when, rút gọn V3 và that sau so sánh nhất.'),
      cz('Our school has a new library {1} opens at 7 a.m. The librarian, {2} name is Ms Thu, is very friendly. There are many books {3} for teenagers, most of {4} are in English. Students {5} want to borrow books must show their cards. The reason {6} the library is so popular is its quiet reading room.', [
        [['that', 'who', 'where'], 0, 'Vật làm chủ ngữ, mệnh đề xác định → that / which.'],
        [['whose', 'who', 'that'], 0, 'Sau là danh từ name → whose.'],
        [['written', 'writing', 'wrote'], 0, 'Sách được viết → bị động → written.'],
        [['which', 'them', 'that'], 0, 'most of + which (vật).'],
        [['who', 'which', 'whose'], 0, 'Người, làm chủ ngữ → who.'],
        [['why'], 'the reason + mệnh đề đầy đủ → why.']
      ], 'Đoạn văn kết hợp đại từ quan hệ, lượng từ + which và rút gọn V3.')
    ]),
    /* ---------- Viết lại câu ---------- */
    S('Viết lại câu: rút gọn và nối câu', 3, RWI, [
      rew('The girl who is talking to Mai is my sister.', 'talking', ['The girl talking to Mai is my sister.'], 'Chủ động → rút gọn V-ing: bỏ who is.'),
      rew('The novels which were written by Nam Cao are still popular.', 'written', ['The novels written by Nam Cao are still popular.'], 'Bị động → rút gọn V3: bỏ which were.'),
      rew('Minh was the first student who solved the problem.', 'to', ['Minh was the first student to solve the problem.'], 'Sau the first → to V.'),
      rew('This is the house in which my grandparents lived.', 'where', ['This is the house where my grandparents lived.'], 'in which = where.'),
      rew('That’s the man. I told you about him.', 'whom', ['That’s the man about whom I told you.', 'That’s the man whom I told you about.'], 'Giới từ + whom hoặc whom … about.'),
      rew('He didn’t say sorry. This made me angry.', 'which', ['He didn’t say sorry, which made me angry.'], ', which thay cho cả mệnh đề trước.'),
      rew('I know a woman. Her son is a famous singer.', 'whose', ['I know a woman whose son is a famous singer.'], 'Her son → whose son.'),
      rew('Mr Long, who is our football coach, used to play for Viettel.', 'coach', ['Mr Long, our football coach, used to play for Viettel.'], 'Rút gọn cụm danh từ: bỏ who is.')
    ]),
    /* ---------- Gộp câu ---------- */
    S('Gộp câu: dùng đại từ quan hệ', 2, CBI, [
      comb(['The man is a famous chef.', 'He lives next door to me. (who)'], ['The man who lives next door to me is a famous chef.', 'The man that lives next door to me is a famous chef.'], 'Mệnh đề quan hệ đứng ngay sau the man.'),
      comb(['I lost the watch.', 'My father gave it to me. (which)'], ['I lost the watch which my father gave to me.', 'I lost the watch which my father gave me.', 'I lost the watch that my father gave me.', 'I lost the watch that my father gave to me.', 'I lost the watch my father gave me.', 'I lost the watch my father gave to me.'], 'which thay cho it, không giữ lại it.'),
      comb(['That is the student.', 'His bike was stolen. (whose)'], ['That is the student whose bike was stolen.'], 'His bike → whose bike.'),
      comb(['We stayed at a hotel.', 'The hotel was near the beach. (which)'], ['The hotel which we stayed at was near the beach.', 'The hotel at which we stayed was near the beach.', 'The hotel that we stayed at was near the beach.', 'The hotel where we stayed was near the beach.', 'The hotel we stayed at was near the beach.', 'We stayed at a hotel which was near the beach.', 'We stayed at a hotel that was near the beach.'], 'Có thể bỏ at khi dùng where.'),
      comb(['My mother is a doctor.', 'She works at Bach Mai Hospital. (who)'], ['My mother, who works at Bach Mai Hospital, is a doctor.', 'My mother, who is a doctor, works at Bach Mai Hospital.'], 'My mother đã cụ thể → mệnh đề không xác định, hai dấu phẩy.'),
      comb(['I will never forget the day.', 'I graduated on that day. (when)'], ['I will never forget the day when I graduated.', 'I will never forget the day on which I graduated.', 'I will never forget the day I graduated.'], 'on that day → when.'),
      comb(['He passed his driving test.', 'This surprised everyone. (which)'], ['He passed his driving test, which surprised everyone.'], ', which thay cho cả mệnh đề.'),
      comb(['I have two brothers.', 'Both of them are teachers. (whom)'], ['I have two brothers, both of whom are teachers.'], 'Lượng từ + of + whom.')
    ]),
    /* ---------- Nghe chép ---------- */
    S('Nghe chép: mệnh đề quan hệ', 1, DCI, [
      dict('The woman who sold me this bag was very kind.', 'who làm chủ ngữ.'),
      dict('This is the cafe where I usually work.', 'where + mệnh đề đầy đủ.'),
      dict('I have a friend whose mother is a singer.', 'whose + danh từ.'),
      dict('My phone, which I bought last year, is already slow.', 'Mệnh đề không xác định có hai dấu phẩy.'),
      dict('He was the only person to say sorry.', 'Rút gọn bằng to V.'),
      dict('The boy sitting next to me is from Hue.', 'Rút gọn bằng V-ing.'),
      dict('She missed the bus, which made her late.', ', which thay cho cả mệnh đề.'),
      dict('These are the photos taken in Sapa.', 'Rút gọn bằng V3.')
    ])
  ]);
})();
