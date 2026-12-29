/* gm-order.js (v125): chủ điểm Cách sắp xếp căn bản (chủ ngữ, It, tỉnh lược, thông tin cũ và mới, nhấn mạnh, nhắc lại ý): phần Hiểu sâu + bài tập đủ các dạng.
   Lý thuyết nằm ở pack_grammar_order_lentrinh.json. Cần gmx2.js (window.GX).
   Câu bài tập viết mới, không lặp ví dụ của phần lý thuyết. */
(function () {
  window.GDEEP = window.GDEEP || {};
  window.GDEEP['gm-order'] = {
    core: "Câu tiếng Anh đi từ <b>điều đã biết</b> tới <b>điều mới</b>. Đầu câu móc vào câu trước, cuối câu là chỗ đặt tin quan trọng. Muốn đổi chỗ được nhấn mạnh thì dùng <b>It is… that</b> hoặc <b>What… is</b>.",
    memo: "<b>Chọn – Bỏ – Nối – Nhấn – Nhắc.</b> Chọn chủ ngữ hợp văn phong, bỏ từ bị lặp, nối cuối câu trước với đầu câu sau, nhấn bằng It / What, nhắc lại ý bằng đại từ hoặc từ đồng nghĩa.",
    vn: [
      "Tiếng Việt nói “Rất khó để ngủ ở đây” không cần chủ ngữ. Tiếng Anh bắt buộc có It: ✘ <i>Is hard to sleep here</i> → ✔ <i><b>It</b> is hard to sleep here.</i>",
      "“Có” trong tiếng Việt vừa là There is vừa là It is: “Có một quán ăn” → <i><b>There is</b> a restaurant</i>, “Có vẻ như trời sắp mưa” → <i><b>It</b> seems that it is going to rain.</i>",
      "“Chính… là người…” tiếng Anh là <b>It is… who</b>, dù phía sau là số nhiều: ✘ <i>They are my parents who decide</i> → ✔ <i><b>It is</b> my parents who decide.</i> (Chính bố mẹ tôi là người quyết định.)",
      "“Điều tôi cần là…” → <b>What I need is…</b>, không phải ✘ <i>The thing what I need</i> hay ✘ <i>That I need is</i>.",
      "Tiếng Việt hay nhắc lại chủ ngữ: “Bố tôi ông ấy rất nghiêm”. Tiếng Anh chỉ một chủ ngữ: ✘ <i>My father he is strict</i> → ✔ <i>My father is strict.</i>"
    ],
    steps: [
      "Đang <b>nói</b> hay <b>viết bài luận</b>? Nói → I, you, we. Viết → danh từ, cụm danh từ.",
      "Chủ ngữ là cả một việc dài (to V, that…)? → đưa <b>It</b> lên đầu, chuyển phần dài xuống cuối.",
      "Có từ nào <b>lặp lại y hệt</b> không? Cùng chủ ngữ thì bỏ. Sau because thì giữ.",
      "Đầu câu này có <b>móc</b> với cuối câu trước không? Chưa → đổi chỗ, hoặc dùng This + danh từ.",
      "Muốn làm nổi một phần: người, nơi, lúc → <b>It is… who / that</b>. Vật, việc làm → <b>What… is</b>.",
      "Từ nào lặp quá nhiều → thay bằng <b>đại từ</b> hoặc <b>từ đồng nghĩa</b>, nhưng phải rõ nó chỉ cái gì."
    ],
    pairs: [
      { a: ["Linh cooked dinner.", "Linh nấu bữa tối. (kể bình thường)"], b: ["It was Linh who cooked dinner.", "Chính Linh nấu bữa tối. (không phải người khác)"], why: "<b>It was… who</b> làm nổi người làm." },
      { a: ["I like the colour.", "Tôi thích màu này."], b: ["What I like is the colour.", "Điều tôi thích là màu sắc. (hơn kiểu dáng, giá tiền…)"], why: "<b>What… is</b> ngầm so sánh với những điều khác." },
      { a: ["It is a map.", "Đó là một cái bản đồ. (It = cái đó)"], b: ["It is easy to read a map.", "Đọc bản đồ thì dễ. (It = chủ ngữ giả)"], why: "Câu đầu It chỉ một vật thật. Câu sau It chỉ <b>giữ chỗ</b> cho to read a map." },
      { a: ["When compared with tea, coffee is stronger.", "Khi được so với trà, cà phê đậm hơn."], b: ["When comparing the two drinks, I noticed the smell first.", "Khi so sánh hai loại đồ uống, tôi để ý mùi trước."], why: "Coffee <b>được</b> so sánh → VP2. I <b>tự</b> so sánh → V-ing." },
      { a: ["Children love sugar.", "Trẻ em thích đường. (nói như đúng với mọi trẻ)"], b: ["Many children tend to love sugar.", "Nhiều trẻ em có xu hướng thích đường."], why: "Thêm <b>many</b> và <b>tend to</b> để tránh khái quát hóa quá mức." }
    ],
    errs: [
      ["Is necessary to book a table.", "It is necessary to book a table.", "Câu tiếng Anh phải có chủ ngữ → thêm <b>It</b>. (Cần đặt bàn trước.)"],
      ["There is clear that he is right.", "It is clear that he is right.", "Trước tính từ + that dùng <b>It is</b>, không dùng There is. (Rõ ràng là anh ấy đúng.)"],
      ["They are my sisters who run the shop.", "It is my sisters who run the shop.", "Câu nhấn mạnh luôn mở đầu bằng <b>It is / It was</b>. (Chính các chị em tôi điều hành cửa hàng.)"],
      ["It was in Paris where that they met.", "It was in Paris that they met.", "Nơi chốn trong mệnh đề It → chỉ một chữ <b>that</b>. (Chính ở Paris, họ gặp nhau.)"],
      ["What I need are a holiday.", "What I need is a holiday.", "Mệnh đề What đi với động từ <b>số ít</b>. (Điều tôi cần là một kỳ nghỉ.)"],
      ["She was absent because was ill.", "She was absent because she was ill.", "Sau because <b>không được bỏ</b> chủ ngữ. (Cô ấy vắng mặt vì bị ốm.)"],
      ["When comparing to a car, a bus is slow.", "When compared to a car, a bus is slow.", "Xe buýt <b>được</b> so sánh → VP2: compared. (Khi so với ô tô, xe buýt chậm.)"],
      ["The weather here is better than Hue.", "The weather here is better than that of Hue.", "So sánh thời tiết với <b>thời tiết</b> của Huế → <b>that of</b> Hue. (Thời tiết ở đây đẹp hơn thời tiết ở Huế.)"]
    ],
    quiz: [
      { q: "___ is hard to find a taxi after midnight.", o: ["There", "It", "This", "What"], a: 1, why: "Chủ ngữ thật là to find a taxi → chủ ngữ giả <b>It</b>. (Tìm taxi sau nửa đêm rất khó.)" },
      { q: "It was the wind ___ closed the door.", o: ["what", "where", "that", "who"], a: 2, why: "the wind là vật → <b>that</b>. (Chính gió làm cửa đóng lại.)" },
      { q: "___ I remember best is her smile.", o: ["That", "It", "Which", "What"], a: 3, why: "“Điều tôi nhớ nhất” → <b>What</b> I remember best. (Điều tôi nhớ nhất là nụ cười của cô ấy.)" },
      { q: "If ___ in a dry place, rice lasts for years.", o: ["kept", "keeping", "keeps", "it kept"], a: 0, why: "Gạo <b>được</b> cất → bỏ it is, còn VP2: <b>kept</b>. (Nếu được cất nơi khô ráo, gạo để được nhiều năm.)" },
      { q: "Rents rose by 20%. ___ surprised everyone.", o: ["These increase", "This increase", "Those rise", "It increase"], a: 1, why: "increase số ít → <b>This</b> increase: nhắc lại ý “giá thuê tăng”. (Giá thuê tăng 20%. Mức tăng này làm mọi người bất ngờ.)" }
    ]
  };

  var G = window.GX; if (!G) return;
  var S = G.S, mcq = G.mcq, short = G.short, dict = G.dict, match = G.match;
  function fill(q, a, exp, op) { var o = G.fill(q, [].concat(a), exp); o.op = op; return o; }
  function fx(pre, bad, post, a, exp, op) { var o = G.fx(pre, bad, post, [].concat(a), exp); o.op = [bad].concat(op); return o; }
  function cz(tx, bl, exp, q) { var o = G.cz(tx, bl.map(function (b) { return [[].concat(b[0]), b[1]]; }), exp, q); o.b.forEach(function (b, j) { b.op = bl[j][2]; }); return o; }
  function rew(s, kw, a, exp) { return G.rew(s, kw, [].concat(a), exp); }
  function comb(w, src, a, exp) { var o = G.comb(src, [].concat(a), exp); o.q = 'Gộp thành MỘT câu, dùng “' + w + '” và bỏ những từ bị lặp.'; return o; }
  function order(s, vi, exp) { return { t: 'order', q: 'Sắp xếp các từ thành câu hoàn chỉnh:', a: [].concat(s), vi: vi, exp: exp }; }
  function rd(passage, q, o, a, exp) { var m = mcq(q, o, a, exp); m.ctx = passage; m.rd = true; return m; }

  var P1 = 'Ten years ago, Duong Lam village had only one bakery. The bakery was run by an old man called Mr Tam. What made his bread special was the oven: he burned dry leaves instead of gas. In 2016, Mr Tam became too ill to work, and the shop closed. It was his granddaughter Vy who opened it again a year later. She kept the old oven but changed the menu. This decision was a good one. Visitors from the city now queue for her pumpkin bread every weekend. When asked about her secret, Vy only smiles and points at the leaves.';
  var P2 = 'It is often said that people read less than they used to. This claim is only partly true. A recent survey asked 2,000 adults about their habits. The average adult read four printed books a year, compared with seven in 2005. However, the same adults spent about 50 minutes a day reading news and stories on their phones. This figure was close to zero in 2005. It seems, then, that reading has not disappeared but has moved to a new place. What worries some teachers is not the screen itself but the length of the texts. Short posts are easy to finish, while longer ones require patience. It is this skill that young readers may be losing.';

  G.add('gm-order', [
    /* ================= ĐIỀN TỪ ================= */
    S('Điền it, there hay they', 1, 'Điền It, There hoặc They (chú ý viết hoa đầu câu).', [
      fill('____ is important to drink enough water in summer.', 'It', 'Chủ ngữ thật là to drink enough water → chủ ngữ giả <b>It</b>. (Uống đủ nước vào mùa hè rất quan trọng.)', ['There', 'They', 'He']),
      fill('____ are many ways to learn a language.', 'There', 'Có tồn tại nhiều cách → <b>There are</b> + danh từ số nhiều. (Có nhiều cách để học một ngôn ngữ.)', ['It', 'This', 'What']),
      fill('____ seems that the shop has closed for good.', 'It', '<b>It seems that</b> + mệnh đề: có vẻ như. (Có vẻ như cửa hàng đã đóng cửa hẳn.)', ['There', 'They', 'What']),
      fill('____ is no milk in the fridge.', 'There', 'Nói có hay không có cái gì ở đâu → <b>There is</b>. (Không có sữa trong tủ lạnh.)', ['It', 'They', 'What']),
      fill('____ took us three hours to climb the hill.', 'It', '<b>It takes / took + người + thời gian + to V</b>. (Chúng tôi mất ba tiếng để leo lên đồi.)', ['There', 'They', 'What']),
      fill('I called my parents, but ____ didn’t answer.', 'they', 'Thay cho my parents (số nhiều) → <b>they</b>. (Tôi gọi cho bố mẹ nhưng họ không nghe máy.)', ['it', 'there', 'them']),
      fill('____ is clear that sales have fallen.', 'It', '<b>It is clear that</b> + mệnh đề. (Rõ ràng là doanh số đã giảm.)', ['There', 'They', 'What']),
      fill('____ were only two seats left.', 'There', 'Chỉ <b>còn</b> hai chỗ → There were. (Chỉ còn hai chỗ ngồi.)', ['It', 'This', 'What'])
    ]),
    S('Điền what, who hay that', 2, 'Điền What, who hoặc that để hoàn thành câu.', [
      fill('It was my uncle ____ taught me to swim.', ['who', 'that'], 'Nhấn mạnh người → <b>who</b> (hoặc that). (Chính chú tôi dạy tôi bơi.)', ['which', 'what', 'whose']),
      fill('____ I need is a long holiday.', 'What', '“Điều tôi cần” → <b>What</b> I need. (Điều tôi cần là một kỳ nghỉ dài.)', ['That', 'Which', 'It']),
      fill('It was in 2015 ____ the library opened.', 'that', 'Nhấn mạnh thời gian trong mệnh đề It → <b>that</b>. (Chính năm 2015 thư viện mở cửa.)', ['which', 'what', 'who']),
      fill('It is the noise ____ keeps me awake.', ['that', 'which'], 'the noise là vật → <b>that</b>. (Chính tiếng ồn làm tôi mất ngủ.)', ['who', 'what', 'where']),
      fill('____ surprised everyone was the price.', 'What', '“Điều làm mọi người ngạc nhiên” → <b>What</b> surprised everyone. (Điều làm ai cũng ngạc nhiên là giá tiền.)', ['That', 'It', 'Which']),
      fill('It was at this café ____ we first met.', 'that', 'Nơi chốn trong mệnh đề It → <b>that</b>. (Chính ở quán cà phê này, chúng tôi gặp nhau lần đầu.)', ['which', 'what', 'who']),
      fill('____ matters most is your health.', 'What', '“Điều quan trọng nhất” → <b>What</b> matters most. (Điều quan trọng nhất là sức khỏe của bạn.)', ['It', 'That', 'Who']),
      fill('It is obvious ____ the plan is not working.', 'that', 'It is + tính từ + <b>that</b> + mệnh đề. (Rõ ràng là kế hoạch không hiệu quả.)', ['what', 'which', 'who'])
    ]),
    S('Điền từ nhắc lại ý ở câu trước', 2, 'Điền một từ như it, this, these, that, those, one, latter… để nhắc lại điều đã nói.', [
      fill('Many shops now refuse plastic bags. ____ change has cut waste by half.', 'This', 'change số ít, nhắc lại cả ý câu trước → <b>This</b> change. (Nhiều cửa hàng nay từ chối túi nhựa. Thay đổi này đã giảm một nửa lượng rác.)', ['These', 'Those', 'They']),
      fill('My flat is small, but ____ is close to my office.', 'it', 'Thay cho my flat (một vật) → <b>it</b>. (Căn hộ của tôi nhỏ nhưng gần cơ quan.)', ['they', 'there', 'its']),
      fill('Cars and motorbikes fill the streets every morning. ____ vehicles make the air dirty.', 'These', 'vehicles số nhiều → <b>These</b>. (Ô tô và xe máy chật kín đường mỗi sáng. Các phương tiện này làm không khí bẩn.)', ['This', 'That', 'It']),
      fill('My phone is too old. I want a new ____.', 'one', 'a new + <b>one</b>: thay cho phone. (Điện thoại của tôi cũ quá rồi. Tôi muốn một cái mới.)', ['ones', 'it', 'that']),
      fill('The population of Hanoi is larger than ____ of Hue.', 'that', 'Thay cho the population (số ít) → <b>that of</b>. (Dân số Hà Nội đông hơn dân số Huế.)', ['those', 'it', 'one']),
      fill('The shoes in this shop are cheaper than ____ in the mall.', 'those', 'Thay cho the shoes (số nhiều) → <b>those</b>. (Giày ở cửa hàng này rẻ hơn giày trong trung tâm thương mại.)', ['that', 'them', 'this']),
      fill('Some people work all night and skip breakfast. ____ habits damage their health.', ['Such', 'These'], 'habits số nhiều → <b>Such</b> habits (những thói quen như vậy) hoặc These habits. (Một số người làm việc thâu đêm và bỏ bữa sáng. Những thói quen như vậy hại sức khỏe.)', ['This', 'That', 'It']),
      fill('Lan and Hoa are sisters. The former is a nurse, and the ____ is a pilot.', 'latter', 'the former: người thứ nhất, <b>the latter</b>: người thứ hai. (Lan và Hoa là chị em. Người thứ nhất là y tá, người thứ hai là phi công.)', ['later', 'late', 'lately'])
    ]),

    /* ================= CHIA TỪ ================= */
    S('Chia động từ: các câu bắt đầu bằng It', 1, 'Chia dạng đúng của động từ trong ngoặc.', [
      fill('It is difficult ____ (find) a parking space here.', 'to find', 'It is + tính từ + <b>to V</b>. (Tìm chỗ đỗ xe ở đây rất khó.)', ['find', 'finds', 'found']),
      fill('It takes two hours ____ (reach) the island by boat.', 'to reach', 'It takes + thời gian + <b>to V</b>. (Mất hai tiếng để tới đảo bằng thuyền.)', ['reach', 'reached', 'reaches']),
      fill('It is no use ____ (cry) about the past.', 'crying', 'It is no use + <b>V-ing</b>. (Khóc vì chuyện đã qua cũng vô ích.)', ['cry', 'cried', 'cries']),
      fill('It is worth ____ (visit) the old market.', 'visiting', 'It is worth + <b>V-ing</b>. (Chợ cổ đáng để ghé thăm.)', ['visit', 'to visiting', 'visited']),
      fill('It is vital for children ____ (sleep) at least nine hours.', 'to sleep', 'It is + tính từ + for + người + <b>to V</b>. (Trẻ em ngủ ít nhất chín tiếng là rất cần thiết.)', ['sleep', 'sleeping', 'slept']),
      fill('It is clear that the number of visitors ____ (rise) since 2020.', 'has risen', 'since 2020 → hiện tại hoàn thành. the number of… là số ít → <b>has</b> risen. (Rõ ràng là số khách đã tăng từ năm 2020.)', ['have risen', 'is rising', 'rise']),
      fill('It was kind of you ____ (help) my mother.', 'to help', 'It is kind <b>of</b> + người + <b>to V</b>. (Bạn thật tử tế khi giúp mẹ tôi.)', ['help', 'helped', 'helps']),
      fill('It seems that the baby ____ (sleep) now.', 'is sleeping', 'now → hiện tại tiếp diễn. Mệnh đề sau that chia thì bình thường. (Có vẻ như em bé đang ngủ.)', ['sleeping', 'are sleeping', 'to sleep'])
    ]),
    S('Chia động từ trong câu đã lược bớt từ', 2, 'Chủ ngữ đã bị lược. Tự hỏi: chủ ngữ làm (V-ing) hay được làm (VP2)?', [
      fill('When ____ (compare) with trains, planes are faster.', 'compared', 'Máy bay <b>được</b> so sánh: when (they are) compared. (Khi so với tàu hỏa, máy bay nhanh hơn.)', ['comparing', 'compare', 'to compare']),
      fill('While ____ (wait) for the bus, I read the news.', 'waiting', 'Tôi đang chờ: while (I was) <b>waiting</b>. (Trong lúc chờ xe buýt, tôi đọc tin tức.)', ['waited', 'wait', 'to wait']),
      fill('If ____ (cook) for too long, the fish becomes dry.', 'cooked', 'Cá <b>được</b> nấu: if (it is) cooked. (Nếu nấu quá lâu, cá bị khô.)', ['cooking', 'cook', 'cooks']),
      fill('Once ____ (open), the milk must be kept cold.', 'opened', 'Sữa <b>được</b> mở: once (it is) opened. (Một khi đã mở, sữa phải được giữ lạnh.)', ['opening', 'opens', 'to open']),
      fill('She picked up her bag and ____ (leave) the room.', 'left', 'and (she) + cùng thì quá khứ với picked up → <b>left</b>. (Cô ấy cầm túi lên rồi rời phòng.)', ['leaving', 'leaves', 'to leave']),
      fill('He can speak French and ____ (write) Chinese.', 'write', 'and (he can) + V nguyên mẫu → <b>write</b>. (Anh ấy có thể nói tiếng Pháp và viết tiếng Trung.)', ['writes', 'writing', 'wrote']),
      fill('They have sold the house and ____ (move) to Hue.', 'moved', 'and (they have) + VP2 → <b>moved</b>. (Họ đã bán nhà và chuyển tới Huế.)', ['move', 'moving', 'moves']),
      fill('Unless ____ (invite), you cannot enter this room.', 'invited', 'Bạn <b>được</b> mời: unless (you are) invited. (Trừ khi được mời, bạn không thể vào phòng này.)', ['inviting', 'invite', 'to invite'])
    ]),
    S('Chia động từ trong câu nhấn mạnh', 2, 'Chia dạng đúng của động từ trong ngoặc.', [
      fill('What I like most about the town ____ (be) its weather.', 'is', 'Mệnh đề What → động từ số ít: <b>is</b>. (Điều tôi thích nhất ở thị trấn là thời tiết.)', ['are', 'be', 'being']),
      fill('What she ____ (need) is a good rest.', 'needs', 'Trong mệnh đề What, she vẫn chia bình thường → <b>needs</b>. (Điều cô ấy cần là được nghỉ ngơi thật tốt.)', ['need', 'needing', 'to need']),
      fill('It ____ (be) last Sunday that we moved house.', 'was', 'last Sunday là quá khứ → <b>was</b>. (Chính Chủ nhật tuần trước chúng tôi chuyển nhà.)', ['were', 'be', 'are']),
      fill('It is the teachers who ____ (decide) the timetable.', 'decide', 'Động từ sau who chia theo the teachers (số nhiều). (Chính các giáo viên quyết định thời khóa biểu.)', ['decides', 'deciding', 'to decide']),
      fill('It is my brother who always ____ (cook) dinner.', 'cooks', 'Chia theo my brother (số ít) → <b>cooks</b>. (Chính anh trai tôi luôn nấu bữa tối.)', ['cook', 'cooking', 'to cook']),
      fill('What annoyed me yesterday ____ (be) his loud voice.', 'was', 'yesterday, quá khứ, số ít → <b>was</b>. (Điều làm tôi khó chịu hôm qua là giọng nói to của anh ấy.)', ['were', 'be', 'being']),
      fill('It is these trees that ____ (give) us shade.', 'give', 'Chia theo these trees (số nhiều) → <b>give</b>. (Chính những cây này cho chúng ta bóng mát.)', ['gives', 'giving', 'to give'])
    ]),

    /* ================= ĐOẠN VĂN ================= */
    S('Đọc và điền: khu vườn ở trường', 2, 'Đọc cả đoạn trước. Mỗi chỗ trống giúp câu sau móc vào câu trước.', [
      cz('Last spring, our school opened a small garden. {1} garden is looked after by thirty students. {2} grow tomatoes, beans and herbs. Some of the vegetables {3} sold at a Sunday market. {4} is at this market that the students learn to talk to customers. What they enjoy most {5} the moment when everything is sold out. {6} is clear that the project has been a success.', [
        [['This', 'The'], 'Nhắc lại a small garden ở câu trước, garden số ít → <b>This</b> (hoặc The).', ['These', 'Those', 'It']],
        ['They', 'Thay cho thirty students → <b>They</b>.', ['It', 'There', 'Them']],
        ['are', 'vegetables số nhiều → <b>are</b> sold.', ['is', 'be', 'being']],
        ['It', 'Mệnh đề nhấn mạnh nơi chốn: <b>It</b> is at this market that…', ['There', 'This', 'What']],
        ['is', 'Mệnh đề What đi với động từ số ít → <b>is</b>.', ['are', 'be', 'being']],
        ['It', '<b>It</b> is clear that: chủ ngữ giả.', ['There', 'What', 'They']]
      ], 'Mùa xuân năm ngoái, trường chúng tôi mở một khu vườn nhỏ. Khu vườn này do ba mươi học sinh chăm sóc. Các em trồng cà chua, đậu và rau thơm. Một số rau được bán ở phiên chợ Chủ nhật. Chính ở phiên chợ này, học sinh học cách nói chuyện với khách. Điều các em thích nhất là lúc mọi thứ bán hết. Rõ ràng là dự án đã thành công.', 'Khu vườn ở trường')
    ]),
    S('Đọc và điền: sống ở căn hộ', 3, 'Đoạn này viết theo văn phong bài luận. Chọn từ đúng cho từng chỗ trống.', [
      cz('Many people in large cities rent small flats. {1} tend to choose flats because houses are too expensive. When {2} with a house, a flat also takes less time to clean. This {3} gives residents more free time in the evening. However, {4} many of them complain about is the noise. It is noise from neighbours {5} causes most arguments. {6} arguments can last for years.', [
        ['They', 'Thay cho Many people → <b>They</b>.', ['It', 'There', 'Them']],
        ['compared', 'Căn hộ <b>được</b> so sánh: when (it is) <b>compared</b> with.', ['comparing', 'compare', 'compares']],
        ['advantage', 'Tốn ít thời gian dọn là một <b>lợi thế</b>: This + danh từ tóm tắt số ít.', ['advantages', 'disadvantage', 'problems']],
        ['what', '“điều nhiều người phàn nàn” → <b>what</b> many of them complain about.', ['that', 'which', 'it']],
        ['that', 'Mệnh đề It nhấn mạnh vật → <b>that</b>.', ['who', 'what', 'where']],
        [['These', 'Such'], 'arguments số nhiều → <b>These</b> (hoặc Such).', ['This', 'It', 'That']]
      ], 'Nhiều người ở thành phố lớn thuê căn hộ nhỏ. Họ có xu hướng chọn căn hộ vì nhà riêng quá đắt. Khi so với nhà riêng, căn hộ cũng tốn ít thời gian dọn hơn. Lợi thế này cho cư dân nhiều thời gian rảnh hơn vào buổi tối. Tuy nhiên, điều nhiều người phàn nàn là tiếng ồn. Chính tiếng ồn từ hàng xóm gây ra phần lớn các cuộc cãi vã. Những cuộc cãi vã này có thể kéo dài nhiều năm.', 'Sống ở căn hộ')
    ]),

    /* ================= CHỌN ĐÁP ÁN ================= */
    S('Chọn đáp án: văn nói hay văn viết', 1, 'Chọn câu hợp với tình huống. Để ý chủ ngữ.', [
      mcq('Câu nào hợp với bài luận IELTS nhất?', ['I think kids watch loads of TV.', 'You know, kids love TV.', 'We all watch TV too much, right?', 'Many children spend too much time watching television.'], 3, 'Chủ ngữ là cụm danh từ <b>Many children</b>, không có I, you, we. (Nhiều trẻ em dành quá nhiều thời gian xem ti vi.)'),
      mcq('Câu nào KHÔNG khái quát hóa quá mức?', ['Old people cannot use smartphones.', 'Some older people find smartphones difficult to use.', 'Smartphones confuse every old person.', 'No old people understand smartphones.'], 1, '<b>Some</b> giới hạn chủ ngữ nên không nói quá. (Một số người lớn tuổi thấy điện thoại thông minh khó dùng.)'),
      mcq('Bạn cùng lớp hỏi: “Do you cook?” Câu trả lời tự nhiên nhất là:', ['It is widely known that cooking is done by me.', 'The preparation of meals is my evening activity.', 'Yes, I cook most evenings.', 'Cooking tends to occur in the evening.'], 2, 'Nói chuyện hằng ngày → dùng <b>I</b>. (Có, hầu như tối nào tôi cũng nấu.)'),
      mcq('Câu nào viết lại “We can see that the price went up” cho trang trọng hơn?', ['It is clear that the price increased.', 'I see the price is up.', 'You can see the price going up.', 'The price, it went up.'], 0, 'Dùng <b>It is clear that</b> thay cho We can see. (Rõ ràng là giá đã tăng.)'),
      mcq('___ has changed the way many families eat.', ['They', 'It is food delivery', 'The growth of food delivery', 'There'], 2, 'Cần một cụm danh từ làm chủ ngữ. (Sự phát triển của dịch vụ giao đồ ăn đã thay đổi cách ăn uống của nhiều gia đình.)'),
      mcq('Câu nào nói về tập thể dục một cách thận trọng nhất?', ['Exercise always makes people happy.', 'Exercise makes everyone happy.', 'People who exercise are never sad.', 'Exercise can improve people’s mood.'], 3, '<b>can</b> làm nhẹ mức khẳng định. (Tập thể dục có thể cải thiện tâm trạng.)')
    ]),
    S('Chọn đáp án: lược bớt từ cho gọn', 2, 'Chọn đáp án đúng để hoàn thành câu.', [
      mcq('My sister plays the piano and ___ in a choir.', ['singing', 'sings', 'she sing', 'to sing'], 1, 'and (she) <b>sings</b>: cùng chủ ngữ, cùng thì. (Em gái tôi chơi piano và hát trong dàn hợp xướng.)'),
      mcq('Trong câu “She was tired but she was happy”, có thể bỏ phần nào?', ['tired', 'but', 'she was (lần thứ nhất)', 'she was (lần thứ hai)'], 3, 'Phần lặp lại ở vế sau bỏ được: She was tired but <b>happy</b>. (Cô ấy mệt nhưng vui.)'),
      mcq('If ___, the door will not open.', ['locked', 'it locked by', 'is locked', 'locking'], 0, 'If (it is) <b>locked</b>: cửa được khóa → VP2. (Nếu bị khóa, cửa sẽ không mở.)'),
      mcq('Câu nào đúng?', ['He stayed home because was ill.', 'He stayed home because ill.', 'He stayed home because he was ill.', 'He stayed home because being he ill.'], 2, 'Sau because phải có <b>đủ chủ ngữ và động từ</b>. (Anh ấy ở nhà vì bị ốm.)'),
      mcq('Lan ordered noodles, and Nam ___.', ['is rice', 'rice', 'ordering rice', 'does rice'], 1, 'Bỏ động từ lặp: Nam (ordered) <b>rice</b>. (Lan gọi mì, còn Nam gọi cơm.)'),
      mcq('I wanted to call you, but I forgot ___.', ['to', 'it to', 'to do call', 'calling to'], 0, 'forgot <b>to</b> (call you): chỉ giữ lại to. (Tôi định gọi cho bạn nhưng quên mất.)'),
      mcq('While ___ the stairs, he dropped his keys.', ['climbed', 'he climbing', 'climbing', 'climb'], 2, 'While (he was) <b>climbing</b>. (Khi đang leo cầu thang, anh ấy đánh rơi chìa khóa.)')
    ]),
    S('Chọn đáp án: câu nào nối tiếp tự nhiên nhất', 3, 'Câu sau nên bắt đầu bằng thông tin đã nhắc ở câu trước. Chọn câu nối tiếp mượt nhất.', [
      mcq('Our town has just built a new bridge. ___', ['A hospital is linked with the market by it.', 'The bridge links the market with the hospital.', 'Markets are popular in many towns.', 'What a hospital needs is doctors.'], 1, '<b>The bridge</b> móc với a new bridge ở cuối câu trước. (Thị trấn vừa xây một cây cầu mới. Cây cầu nối chợ với bệnh viện.)'),
      mcq('Many students work part-time in cafés. ___', ['This kind of work teaches them to deal with people.', 'People are often difficult to deal with.', 'Coffee is grown in the highlands.', 'A lesson about people is what cafés have.'], 0, '<b>This kind of work</b> nhắc lại work part-time. (Nhiều sinh viên làm thêm ở quán cà phê. Loại công việc này dạy họ cách giao tiếp với mọi người.)'),
      mcq('The city has banned cars from the old quarter. ___', ['Old quarters exist in many countries.', 'Noise is measured in decibels.', 'As a result, the streets there are much quieter.', 'It is cars that have four wheels.'], 2, '<b>As a result</b> và <b>there</b> móc với câu trước. (Thành phố cấm ô tô vào khu phố cổ. Nhờ vậy, đường ở đó yên tĩnh hơn nhiều.)'),
      mcq('Plastic bottles end up in the sea. ___', ['Fishing boats come in many sizes.', 'Sea water is salty.', 'A recycling factory was opened by a singer.', 'There, they slowly break into tiny pieces.'], 3, '<b>There</b> = in the sea, <b>they</b> = plastic bottles. (Chai nhựa trôi ra biển. Ở đó, chúng từ từ vỡ thành những mảnh nhỏ xíu.)'),
      mcq('In 2010, only 15 per cent of villagers had a car. ___', ['Cars are made in factories.', 'This figure had doubled by 2020.', 'Villagers grow rice.', '2020 was a year with many events.'], 1, '<b>This figure</b> = 15 per cent. (Năm 2010, chỉ 15 phần trăm dân làng có ô tô. Con số này đã tăng gấp đôi vào năm 2020.)')
    ]),
    S('Chọn đáp án: câu nào nhấn mạnh đúng ý', 2, 'Đọc ý cần nhấn mạnh rồi chọn câu phù hợp.', [
      mcq('Câu nào nhấn mạnh THỜI GIAN Mai mất nhẫn?', ['It was Mai who lost her ring yesterday.', 'It was her ring that Mai lost yesterday.', 'It was yesterday that Mai lost her ring.', 'Mai lost her ring yesterday.'], 2, 'Phần nhấn mạnh đứng ngay sau It was: <b>yesterday</b>. (Chính hôm qua Mai làm mất nhẫn.)'),
      mcq('Câu nào nhấn mạnh NGƯỜI trả tiền?', ['It was Khoa who paid the bill.', 'It was the bill that Khoa paid.', 'What Khoa paid was the bill.', 'Khoa paid the bill.'], 0, 'It was <b>Khoa</b> who… (Chính Khoa trả hóa đơn.)'),
      mcq('Câu nào nhấn mạnh LÝ DO?', ['It was the match that was cancelled.', 'It was because of the storm that the match was cancelled.', 'The match was cancelled because of the storm.', 'What was cancelled was the match.'], 1, 'It was <b>because of the storm</b> that… (Chính vì cơn bão mà trận đấu bị hủy.)'),
      mcq('“Điều tôi ghét nhất là tiếng ồn.”', ['That I hate most is the noise.', 'It I hate most is the noise.', 'What I hate most are the noise.', 'What I hate most is the noise.'], 3, '<b>What</b> + S + V + <b>is</b>.'),
      mcq('“Không phải tiền mà là thời gian mới quan trọng.”', ['It is not money but time that matters.', 'It is money not but time matters.', 'They are not money but time that matter.', 'What is not money but time matters.'], 0, '<b>It is not A but B that…</b>: không phải A mà là B.'),
      mcq('“Việc anh ấy làm là gọi cảnh sát.”', ['What did he was call the police.', 'It he did was call the police.', 'What he did was call the police.', 'That he did was calling to the police.'], 2, 'Nhấn mạnh cả hành động: <b>What he did was</b> (to) call…')
    ]),

    /* ================= NỐI ================= */
    S('Nối câu với cách sắp xếp đã dùng', 1, 'Chọn ở cột phải ý khớp với từng câu bên trái.', [
      match('Nối câu với cách sắp xếp:', ['It is rude to point at people.', 'It was Phuc who called.', 'What I miss is the sea.', 'If washed, it will shrink.', 'Prices fell. This drop was sudden.'], ['chủ ngữ giả It', 'nhấn mạnh người bằng It', 'nhấn mạnh bằng What', 'lược bỏ S + be', 'nhắc lại ý bằng từ đồng nghĩa'], 'Chỉ trỏ vào người khác là thô lỗ. / Chính Phúc đã gọi. / Điều tôi nhớ là biển. / Nếu giặt, nó sẽ co lại. / Giá giảm. Sự sụt giảm này rất đột ngột.'),
      match('Phần nào được nhấn mạnh?', ['It was in the kitchen that I found it.', 'It was at 5 a.m. that the baby was born.', 'It was my aunt who made this cake.', 'It was a snake that frightened the horse.'], ['nơi chốn', 'thời gian', 'người', 'con vật'], 'Phần nhấn mạnh luôn đứng ngay sau <b>It was</b>. (Chính trong bếp tôi tìm thấy nó. / Chính lúc 5 giờ sáng em bé chào đời. / Chính dì tôi làm chiếc bánh này. / Chính con rắn làm con ngựa hoảng sợ.)')
    ]),
    S('Nối hai nửa câu', 2, 'Chọn nửa sau phù hợp với từng nửa đầu.', [
      match('Nối hai nửa câu:', ['It is no use', 'It takes years', 'It is clear that', 'What I want', 'When compared to coffee,'], ['complaining now.', 'to become a surgeon.', 'the two graphs are different.', 'is a quiet room.', 'tea has less caffeine.'], 'Giờ phàn nàn cũng vô ích. / Mất nhiều năm để thành bác sĩ phẫu thuật. / Rõ ràng hai biểu đồ khác nhau. / Điều tôi muốn là một căn phòng yên tĩnh. / Khi so với cà phê, trà có ít caffeine hơn.'),
      match('Nối câu trước với cách mở đầu câu sau:', ['Sales rose by 10%.', 'Buses and trains are cheap.', 'Traffic jams last for hours.', 'He swims and runs every day.'], ['This increase…', 'These forms of transport…', 'This problem…', 'Such exercise…'], 'Doanh số tăng → <b>sự tăng này</b>. Xe buýt và tàu → <b>các phương tiện này</b>. Kẹt xe → <b>vấn đề này</b>. Bơi và chạy → <b>việc tập luyện như vậy</b>.')
    ]),
    S('Nối đại từ với thứ được nhắc lại', 2, 'Từ in trong ngoặc kép thay cho điều gì?', [
      match('Từ trong ngoặc kép thay cho:', ['Farmers sell fruit online as “they” earn more.', 'The soup is hot, so don’t touch “it”.', 'My shirts are old. I need new “ones”.', 'The climate of Dalat is cooler than “that” of Vinh.', 'We won. “This” surprised our coach.'], ['farmers', 'the soup', 'shirts', 'the climate', 'việc đội chúng tôi thắng'], '<b>that</b> thay cho danh từ trong câu so sánh, <b>This</b> thay cho cả ý câu trước. (Nông dân bán trái cây trên mạng vì họ kiếm được nhiều hơn. / Súp nóng nên đừng chạm vào nó. / Áo sơ mi của tôi cũ rồi, tôi cần áo mới. / Khí hậu Đà Lạt mát hơn khí hậu Vinh. / Chúng tôi thắng, điều này làm huấn luyện viên bất ngờ.)'),
      match('Nối từ với cách nói khác:', ['teenagers', 'beef and pork', 'a big rise', 'to buy', 'nowadays'], ['young people', 'these types of meat', 'a sharp increase', 'to purchase', 'in recent times'], 'Dùng cách nói khác để không lặp một từ nhiều lần. (thanh thiếu niên = người trẻ / thịt bò và thịt lợn = các loại thịt này / tăng nhiều = tăng mạnh / to purchase = mua / in recent times = thời gian gần đây)')
    ]),

    /* ================= SẮP XẾP ================= */
    S('Sắp xếp thành câu với It và câu đã lược bớt', 1, 'Sắp xếp các từ đã cho thành câu hoàn chỉnh.', [
      order('It is difficult to learn without a plan.', 'Học mà không có kế hoạch thì rất khó.', 'It is + tính từ + <b>to V</b>.'),
      order('It seems that nobody heard the bell.', 'Có vẻ như không ai nghe thấy chuông.', '<b>It seems that</b> + S + V.'),
      order('It takes ten minutes to boil these potatoes.', 'Mất mười phút để luộc chỗ khoai tây này.', 'It takes + thời gian + <b>to V</b>.'),
      order('It is likely that the match will be cancelled.', 'Có khả năng trận đấu sẽ bị hủy.', '<b>It is likely that</b> + mệnh đề.'),
      order(['She opened the window and looked outside.', 'She looked outside and opened the window.'], 'Cô ấy mở cửa sổ và nhìn ra ngoài.', 'Bỏ she trước <b>looked</b> vì cùng chủ ngữ.'),
      order(['If washed in hot water, this sweater will shrink.', 'This sweater will shrink if washed in hot water.'], 'Nếu giặt bằng nước nóng, chiếc áo len này sẽ co lại.', 'If (it is) <b>washed</b>: bỏ it is.'),
      order('It was brave of her to speak up.', 'Cô ấy thật dũng cảm khi lên tiếng.', 'It was + tính từ chỉ tính cách + <b>of</b> + người + to V.')
    ]),
    S('Sắp xếp thành câu nhấn mạnh', 2, 'Sắp xếp các từ đã cho thành câu hoàn chỉnh.', [
      order('It was my grandmother who planted this tree.', 'Chính bà tôi đã trồng cái cây này.', 'It was + người + <b>who</b> + V.'),
      order('What we need is more time.', 'Điều chúng ta cần là thêm thời gian.', '<b>What</b> + S + V + is + phần nhấn mạnh.'),
      order('It was in Hue that they got married.', 'Chính ở Huế, họ đã cưới nhau.', 'Nơi chốn → <b>that</b>.'),
      order('What makes this film special is the music.', 'Điều làm bộ phim này đặc biệt là phần nhạc.', '<b>What makes…</b>: What làm chủ ngữ của makes.'),
      order('It is the last question that confuses most people.', 'Chính câu hỏi cuối làm đa số mọi người bối rối.', 'Vật → <b>that</b>. confuses chia theo the last question.'),
      order(['What he did was turn off the light.', 'What he did was turn the light off.'], 'Việc anh ấy làm là tắt đèn.', '<b>What he did was</b> + V.'),
      order('All I want is a cup of tea.', 'Tất cả những gì tôi muốn là một tách trà.', '<b>All I want is…</b>: tất cả những gì tôi muốn.')
    ]),

    /* ================= SỬA LỖI ================= */
    S('Sửa lỗi sai: câu với chủ ngữ giả It', 1, 'Mỗi câu có một phần gạch chân bị sai. Sửa lại phần đó cho đúng.', [
      fx('', 'Is', 'important to check the date before you travel.', 'It is', 'Câu phải có chủ ngữ → <b>It is</b>. (Kiểm tra ngày trước khi đi là việc quan trọng.)', ['There is', 'They are']),
      fx('', 'There', 'is clear that the plan has failed.', 'It', 'Tính từ clear + that → <b>It</b> is clear that. (Rõ ràng là kế hoạch đã thất bại.)', ['They', 'What']),
      fx('It is necessary', 'check', 'the tickets twice.', 'to check', 'It is + tính từ + <b>to V</b>. (Cần kiểm tra vé hai lần.)', ['checks', 'checked']),
      fx('It is no use', 'to wait', 'for him any longer.', 'waiting', 'It is no use + <b>V-ing</b>. (Chờ anh ta thêm nữa cũng vô ích.)', ['wait', 'waited']),
      fx('It was careless', 'for', 'you to leave the door open.', 'of', 'Tính từ chỉ tính cách (careless) → <b>of</b> + người. (Bạn thật bất cẩn khi để cửa mở.)', ['with', 'to']),
      fx('It is hard', 'of', 'beginners to hear the difference.', 'for', 'hard nói về việc khó, không nói về tính cách → <b>for</b> + người. (Người mới học khó nghe ra sự khác biệt.)', ['with', 'by']),
      fx('It seems', 'what', 'the lift is broken again.', 'that', 'It seems <b>that</b> + mệnh đề. (Có vẻ như thang máy lại hỏng.)', ['which', 'who'])
    ]),
    S('Sửa lỗi sai: bỏ thừa hoặc bỏ thiếu từ', 2, 'Mỗi câu có một phần gạch chân bị sai. Sửa lại phần đó cho đúng.', [
      fx('When', 'comparing', 'to gold, silver is quite cheap.', 'compared', 'Bạc <b>được</b> so sánh → VP2. (Khi so với vàng, bạc khá rẻ.)', ['compare', 'compares']),
      fx('She went home and', 'cooking', 'dinner for her family.', 'cooked', 'and (she) + cùng thì với went → <b>cooked</b>. (Cô ấy về nhà và nấu bữa tối cho gia đình.)', ['cooks', 'to cook']),
      fx('He was late because', 'was', 'stuck in traffic.', 'he was', 'Sau because <b>không được bỏ chủ ngữ</b>. (Anh ấy đến muộn vì kẹt xe.)', ['he', 'being']),
      fx('While', 'he driving', 'home, he saw an accident.', ['driving', 'he was driving'], 'Bỏ cả he was, còn <b>driving</b>. Không bỏ nửa chừng. (Khi đang lái xe về nhà, anh ấy thấy một vụ tai nạn.)', ['drove', 'he drive']),
      fx('My parents', 'they live', 'in the countryside.', 'live', 'Đã có My parents làm chủ ngữ → <b>không thêm they</b>. (Bố mẹ tôi sống ở quê.)', ['lives', 'living']),
      fx('You can stay here or', 'to go', 'with us.', 'go', 'or (you can) + V nguyên mẫu → <b>go</b>. (Bạn có thể ở lại đây hoặc đi với chúng tôi.)', ['going', 'went']),
      fx('If', 'leave', 'in the sun, the butter will melt.', ['left', 'it is left'], 'Bơ <b>bị</b> để ngoài nắng: if (it is) left. (Nếu bị để ngoài nắng, bơ sẽ chảy.)', ['leaves', 'to leave'])
    ]),
    S('Sửa lỗi sai: câu nhấn mạnh và từ nhắc lại ý', 2, 'Mỗi câu có một phần gạch chân bị sai. Sửa lại phần đó cho đúng.', [
      fx('It', 'are', 'the farmers who suffer most.', 'is', 'Luôn là <b>It is</b>, dù the farmers số nhiều. (Chính nông dân là người chịu thiệt nhất.)', ['be', 'were']),
      fx('', 'That', 'I enjoy most is the silence.', 'What', '“Điều tôi thích nhất” → <b>What</b> I enjoy most. (Điều tôi thích nhất là sự yên lặng.)', ['Which', 'It']),
      fx('What she wants', 'are', 'a better job.', 'is', 'Mệnh đề What → động từ <b>số ít</b>. (Điều cô ấy muốn là một công việc tốt hơn.)', ['be', 'being']),
      fx('What I love', 'it is', 'the smell of fresh bread.', 'is', 'What I love đã là chủ ngữ → <b>không thêm it</b>. (Điều tôi thích là mùi bánh mì mới.)', ['it', 'are']),
      fx('It was Hoa', 'what', 'found the missing key.', ['who', 'that'], 'Nhấn mạnh người → <b>who</b> (hoặc that). (Chính Hoa tìm thấy chiếc chìa khóa bị mất.)', ['which', 'whose']),
      fx('It was at school', 'who', 'we first met.', 'that', 'Nơi chốn → <b>that</b>. (Chính ở trường, chúng tôi gặp nhau lần đầu.)', ['what', 'which']),
      fx('The price of rice is lower than', 'those', 'of meat.', 'that', 'Thay cho the price (số ít) → <b>that of</b>. (Giá gạo thấp hơn giá thịt.)', ['it', 'this']),
      fx('Students get free lunches.', 'This', 'lunches are cooked at school.', 'These', 'lunches số nhiều → <b>These</b>. (Học sinh được ăn trưa miễn phí. Những bữa trưa này được nấu tại trường.)', ['That', 'It'])
    ]),

    /* ================= VIẾT LẠI ================= */
    S('Viết lại câu: chuyển sang chủ ngữ giả It', 2, 'Viết lại câu sao cho nghĩa không đổi, bắt đầu bằng từ cho sẵn.', [
      rew('To swim in this river is dangerous.', 'It', 'It is dangerous to swim in this river.', 'Chuyển to V xuống cuối. (Bơi ở con sông này rất nguy hiểm.)'),
      rew('That he is lying is obvious.', 'It', 'It is obvious that he is lying.', 'Chuyển mệnh đề that xuống cuối. (Rõ ràng là anh ta đang nói dối.)'),
      rew('Learning to drive takes time.', 'It takes', 'It takes time to learn to drive.', 'It takes + thời gian + <b>to V</b>. (Học lái xe mất thời gian.)'),
      rew('The manager appears to be busy.', 'It appears', 'It appears that the manager is busy.', 'It appears <b>that</b> + S + V. (Có vẻ người quản lý đang bận.)'),
      rew('Parents need to listen to their children.', 'It is necessary', 'It is necessary for parents to listen to their children.', 'It is necessary <b>for</b> + người + to V. (Cha mẹ cần lắng nghe con cái.)'),
      rew('Worrying about the weather is no use.', 'It is no use', 'It is no use worrying about the weather.', 'It is no use + <b>V-ing</b>. (Lo lắng về thời tiết cũng vô ích.)'),
      rew('We will probably win the game.', 'It is likely', 'It is likely that we will win the game.', 'probably → <b>It is likely that</b>. (Có khả năng chúng tôi sẽ thắng trận.)')
    ]),
    S('Viết lại câu: nhấn mạnh bằng mệnh đề It', 2, 'Viết lại câu để nhấn mạnh phần được cho sẵn.', [
      rew('Khanh fixed the printer.', 'It was Khanh', ['It was Khanh who fixed the printer.', 'It was Khanh that fixed the printer.'], 'Người → <b>who</b> (hoặc that). (Chính Khánh sửa máy in.)'),
      rew('They signed the contract in Berlin.', 'It was in Berlin', 'It was in Berlin that they signed the contract.', 'Nơi chốn → <b>that</b>. (Chính ở Berlin, họ ký hợp đồng.)'),
      rew('The fire started at midnight.', 'It was at midnight', 'It was at midnight that the fire started.', 'Thời gian → <b>that</b>. (Chính lúc nửa đêm, đám cháy bùng lên.)'),
      rew('Local people protect the forest.', 'It is local people', ['It is local people who protect the forest.', 'It is local people that protect the forest.'], 'Số nhiều vẫn là <b>It is</b>, protect không thêm s. (Chính người dân địa phương bảo vệ khu rừng.)'),
      rew('The last chapter made me cry.', 'It was the last chapter', ['It was the last chapter that made me cry.', 'It was the last chapter which made me cry.'], 'Vật → <b>that</b>. (Chính chương cuối làm tôi khóc.)'),
      rew('He resigned because of his health.', 'It was because of his health', 'It was because of his health that he resigned.', 'Lý do → <b>that</b>. (Chính vì sức khỏe mà ông ấy từ chức.)')
    ]),
    S('Viết lại câu: nhấn mạnh bằng mệnh đề What', 3, 'Viết lại câu sao cho nghĩa không đổi, bắt đầu bằng từ cho sẵn.', [
      rew('I need some fresh air.', 'What I need', 'What I need is some fresh air.', 'What + S + V + <b>is</b>. (Điều tôi cần là chút không khí trong lành.)'),
      rew('His attitude upset me.', 'What upset me', 'What upset me was his attitude.', 'upset ở quá khứ → <b>was</b>. (Điều làm tôi buồn là thái độ của anh ấy.)'),
      rew('She wants to become a vet.', 'What she wants', 'What she wants is to become a vet.', 'Phần nhấn mạnh có thể là <b>to V</b>. (Điều cô ấy muốn là trở thành bác sĩ thú y.)'),
      rew('We checked the battery first.', 'What we did first', ['What we did first was check the battery.', 'What we did first was to check the battery.'], 'Nhấn mạnh hành động: What we did… was <b>(to) V</b>. (Việc đầu tiên chúng tôi làm là kiểm tra pin.)'),
      rew('The view makes this hotel famous.', 'What makes', 'What makes this hotel famous is the view.', 'What làm chủ ngữ của <b>makes</b>. (Điều làm khách sạn này nổi tiếng là cảnh đẹp.)'),
      rew('I don’t understand the second paragraph.', 'What I don’t understand', 'What I don’t understand is the second paragraph.', 'Phủ định vẫn giữ trong mệnh đề What. (Điều tôi không hiểu là đoạn thứ hai.)'),
      rew('I only want the truth.', 'All I want', 'All I want is the truth.', 'only → <b>All</b> I want is… (Tất cả những gì tôi muốn là sự thật.)')
    ]),

    /* ================= GỘP CÂU ================= */
    S('Gộp câu và bỏ từ bị lặp', 2, 'Gộp các câu ngắn thành một câu gọn, bỏ chủ ngữ và be bị lặp.', [
      comb('and', ['She locked the door.', 'She walked to the station.'], 'She locked the door and walked to the station.', 'Bỏ she thứ hai. (Cô ấy khóa cửa rồi đi bộ ra ga.)'),
      comb('when', ['The soup is delicious.', 'It is served cold.'], ['The soup is delicious when served cold.', 'When served cold, the soup is delicious.'], 'when (it is) <b>served</b> cold. (Món súp ngon khi được ăn lạnh.)'),
      comb('but', ['The room is small.', 'The room is very bright.'], 'The room is small but very bright.', 'Bỏ the room is thứ hai. (Căn phòng nhỏ nhưng rất sáng.)'),
      comb('while', ['Tom was cleaning the attic.', 'He found an old diary.'], ['While cleaning the attic, Tom found an old diary.', 'Tom found an old diary while cleaning the attic.'], 'While (he was) <b>cleaning</b>. (Khi dọn gác mái, Tom tìm thấy một cuốn nhật ký cũ.)'),
      comb('although', ['The car is old.', 'It runs well.'], ['Although old, the car runs well.', 'The car runs well although old.'], 'Although (it is) <b>old</b>. (Tuy cũ, chiếc xe chạy tốt.)'),
      comb('or', ['You can pay now.', 'You can pay after the course.'], 'You can pay now or after the course.', 'Bỏ you can pay thứ hai. (Bạn có thể trả ngay hoặc sau khóa học.)'),
      comb('if', ['The seeds are kept dry.', 'They last for years.'], ['If kept dry, the seeds last for years.', 'The seeds last for years if kept dry.'], 'If (they are) <b>kept</b> dry. (Nếu được giữ khô, hạt giống để được nhiều năm.)')
    ]),

    /* ================= VIẾT CÂU ================= */
    S('Viết câu tiếng Anh theo nghĩa tiếng Việt', 3, 'Viết câu tiếng Anh, bắt đầu bằng cụm trong ngoặc.', [
      short('Rõ ràng là giá đã tăng. (It is clear)', ['It is clear that prices have risen.', 'It is clear that prices have increased.', 'It is clear that the price has risen.'], '<b>It is clear that</b> + hiện tại hoàn thành.'),
      short('Điều làm tôi lo là kỳ thi. (What worries me)', ['What worries me is the exam.', 'What worries me is the test.'], 'What + V + O + <b>is</b>.'),
      short('Chính em trai tôi đã làm vỡ cái cốc. (It was)', ['It was my brother who broke the glass.', 'It was my younger brother who broke the glass.', 'It was my brother that broke the glass.', 'It was my brother who broke the cup.'], 'It was + người + <b>who</b>.'),
      short('Rất khó để dậy sớm vào mùa đông. (It is)', ['It is hard to get up early in winter.', 'It is difficult to get up early in winter.', 'It is very hard to get up early in winter.', 'It is very difficult to get up early in winter.'], 'It is + tính từ + <b>to V</b>.'),
      short('Khi so với ô tô, xe đạp rẻ hơn. (When compared)', ['When compared to cars, bicycles are cheaper.', 'When compared with cars, bicycles are cheaper.', 'When compared to cars, bikes are cheaper.'], 'When (they are) <b>compared</b> to / with.'),
      short('Nhiều người có xu hướng ăn ngoài vào cuối tuần. (Many people)', ['Many people tend to eat out at the weekend.', 'Many people tend to eat out at weekends.', 'Many people tend to eat out on weekends.'], '<b>tend to V</b>: có xu hướng làm gì.')
    ]),

    /* ================= ĐỌC HIỂU ================= */
    S('Đọc hiểu: tiệm bánh trong làng', 2, 'Đọc đoạn văn rồi chọn đáp án đúng.', [
      rd(P1, 'What made Mr Tam’s bread special?', ['The way the oven was heated', 'The price', 'The pumpkin in it', 'The help of his granddaughter'], 0, 'What made his bread special was <b>the oven</b>: he burned dry leaves instead of gas. (Lò nướng đốt bằng lá khô.)'),
      rd(P1, 'Who opened the bakery again?', ['Mr Tam', 'Visitors from the city', 'Mr Tam’s granddaughter', 'A gas company'], 2, 'It was <b>his granddaughter Vy</b> who opened it again. Câu nhấn mạnh người.'),
      rd(P1, 'In “This decision was a good one”, what does “This decision” refer to?', ['closing the shop', 'keeping the oven but changing the menu', 'burning gas', 'moving to the city'], 1, 'Nhắc lại câu ngay trước: She <b>kept the old oven but changed the menu</b>.'),
      rd(P1, 'Which words have been left out in “When asked about her secret”?', ['when they asked', 'when Vy asks', 'when it was', 'when she is'], 3, 'When (<b>she is</b>) asked: Vy được hỏi. Bỏ S + be.'),
      rd(P1, 'What is Vy’s answer about her secret?', ['She points at the leaves.', 'She tells visitors to come back.', 'She shows a recipe.', 'She talks about the city.'], 0, 'Vy only smiles and <b>points at the leaves</b>. (Bí mật là lá khô dùng để đốt lò.)')
    ]),
    S('Đọc hiểu: chúng ta có đọc ít đi không', 3, 'Đọc đoạn văn rồi chọn đáp án đúng.', [
      rd(P2, 'What does the writer think of the claim that people read less?', ['It is completely wrong.', 'It is true only in part.', 'It is true for teachers.', 'It cannot be checked.'], 1, 'This claim is <b>only partly true</b>.'),
      rd(P2, 'How many printed books did the average adult read a year in 2005?', ['Four', 'Fifty', 'Seven', 'Zero'], 2, 'four printed books a year, <b>compared with seven in 2005</b>. (Bốn là số của khảo sát gần đây.)'),
      rd(P2, 'What does “This figure” refer to?', ['50 minutes a day', '2,000 adults', 'four books', 'the year 2005'], 0, 'Nhắc lại câu trước: about <b>50 minutes a day</b> reading on their phones.'),
      rd(P2, 'What worries some teachers?', ['The screens', 'The price of phones', 'The news', 'The length of the texts'], 3, 'What worries some teachers is <b>not</b> the screen itself <b>but the length of the texts</b>. (Không phải màn hình mà là độ dài bài đọc.)'),
      rd(P2, 'In the last sentence, “this skill” means:', ['using a phone', 'patience with longer texts', 'writing short posts', 'answering surveys'], 1, 'Câu trước: longer ones <b>require patience</b>. It is this skill that… nhấn mạnh lại ý đó.')
    ]),

    /* ================= NGHE ================= */
    S('Nghe và chép: câu nhấn mạnh và câu với It', 2, 'Bấm 🔊 Nghe (có thể nghe chậm), rồi chép lại nguyên câu.', [
      dict('It is hard to say goodbye.', 'It is + tính từ + <b>to V</b>. (Nói lời tạm biệt thật khó.)'),
      dict('What I need is a map.', '<b>What I need is…</b> (Điều tôi cần là một tấm bản đồ.)'),
      dict('It was my sister who told me.', 'It was + người + <b>who</b>. (Chính chị tôi nói cho tôi biết.)'),
      dict('He sat down and opened the letter.', 'Bỏ he trước <b>opened</b>. (Anh ấy ngồi xuống và mở lá thư.)'),
      dict('It took me an hour to get home.', '<b>It took me</b> + thời gian + to V. (Tôi mất một tiếng để về nhà.)'),
      dict('When cooked, the shrimp turns pink.', 'When (it is) <b>cooked</b>. (Khi được nấu chín, tôm chuyển màu hồng.)'),
      dict('It was on Monday that we met.', 'Thời gian → <b>that</b>. (Chính hôm thứ Hai chúng tôi gặp nhau.)')
    ])
  ]);
})();
