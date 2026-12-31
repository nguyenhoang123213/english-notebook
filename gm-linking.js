/* gm-linking.js (v136): chủ điểm Liên kết ý (liên từ, trạng từ, giới từ; năm nhóm nghĩa; văn nói và văn viết): phần Hiểu sâu + bài tập đủ các dạng.
   Lý thuyết nằm ở pack_grammar_linking_lentrinh.json. Cần gmx2.js (window.GX).
   Câu bài tập viết mới, không lặp ví dụ của phần lý thuyết. */
(function () {
  window.GDEEP = window.GDEEP || {};
  window.GDEEP['gm-linking'] = {
    core: "Từ nối trả lời câu hỏi <b>“hai ý này liên quan thế nào?”</b>. Chọn từ nối gồm hai bước: chọn đúng <b>nghĩa</b> (thêm, trình tự, nguyên nhân, kết quả, tương phản, ví dụ), rồi chọn đúng <b>loại</b> theo phần đứng sau: <b>S + V</b> → liên từ, <b>câu mới có dấu phẩy</b> → trạng từ, <b>danh từ / V-ing</b> → giới từ.",
    memo: "<b>Nghĩa trước, đuôi sau.</b> Although + S + V. Despite + danh từ. However + dấu phẩy. Ba từ cùng nghĩa “mặc dù, tuy nhiên” nhưng ba cái đuôi khác nhau.",
    vn: [
      "Tiếng Việt dùng cặp “Mặc dù… nhưng…”. Tiếng Anh chỉ một từ: ✘ <i>Although it was dark, but we went on.</i> → ✔ <i><b>Although</b> it was dark, we went on.</i> (Mặc dù trời tối, chúng tôi vẫn đi tiếp.)",
      "Tiếng Việt dùng cặp “Vì… nên…”. Tiếng Anh cũng chỉ một từ: ✘ <i>Because I was hungry, so I ate.</i> → ✔ <i><b>Because</b> I was hungry, I ate.</i> (Vì đói nên tôi ăn.)",
      "Chữ “vì” trong tiếng Việt đi với gì cũng được: “vì mưa”, “vì trời mưa”. Tiếng Anh tách hai: <b>because of</b> the rain (vì mưa), <b>because</b> it rained (vì trời mưa).",
      "“Tuy nhiên” trong tiếng Việt hay đứng sau dấu phẩy. Tiếng Anh cần <b>dấu chấm</b> trước However: ✘ <i>It is old, however it works.</i> → ✔ <i>It is old. <b>However,</b> it works.</i> (Nó cũ. Tuy nhiên, nó vẫn chạy.)",
      "“Ngoài ra” → <b>In addition</b>, + câu. Còn “ngoài… ra” có danh từ theo sau → <b>In addition to</b> + danh từ / V-ing."
    ],
    steps: [
      "Hỏi trước: ý sau <b>thêm vào, trái ngược, là nguyên nhân, là kết quả</b> hay <b>là ví dụ</b> của ý trước?",
      "Nhìn ngay <b>sau chỗ trống</b>: có dấu phẩy rồi tới S + V → <b>trạng từ</b> (however, therefore, in addition).",
      "Có S + V liền, không có dấu phẩy → <b>liên từ</b> (because, although, so, but).",
      "Chỉ có danh từ hoặc V-ing → <b>giới từ</b> (because of, due to, despite, in spite of).",
      "Kiểm tra dấu trước từ nối: trước however, therefore phải là <b>dấu chấm</b> hoặc <b>chấm phẩy</b>.",
      "Đọc lại: có <b>hai từ nối cho cùng một ý</b> không (although… but, because… so)? Bỏ một từ.",
      "Viết bài luận? Đổi <b>So, And, But</b> ở đầu câu thành <b>Therefore, In addition, However</b>."
    ],
    pairs: [
      { a: ["Although it was foggy, the plane landed.", "Mặc dù trời có sương mù, máy bay vẫn hạ cánh."], b: ["Despite the fog, the plane landed.", "Bất chấp sương mù, máy bay vẫn hạ cánh."], why: "Cùng nghĩa. <b>Although</b> + S + V (it was foggy). <b>Despite</b> + danh từ (the fog)." },
      { a: ["He was tired, so he went home.", "Anh ấy mệt nên về nhà. (một câu)"], b: ["He was tired. Therefore, he went home.", "Anh ấy mệt. Vì vậy, anh ấy về nhà. (hai câu)"], why: "<b>so</b> là liên từ, nối trong một câu. <b>Therefore</b> là trạng từ, cần dấu chấm phía trước." },
      { a: ["The hill is steep. On the other hand, the view is lovely.", "Đồi dốc. Mặt khác, cảnh rất đẹp."], b: ["The hill is not steep. On the contrary, it is almost flat.", "Đồi không dốc. Trái lại, nó gần như bằng phẳng."], why: "<b>On the other hand</b> nêu mặt kia, cả hai ý đều đúng. <b>On the contrary</b> bác bỏ hẳn ý “dốc”." },
      { a: ["The café is popular because it is cheap.", "Quán đông khách vì rẻ."], b: ["The café is cheap, so it is popular.", "Quán rẻ nên đông khách."], why: "Sau <b>because</b> là nguyên nhân, sau <b>so</b> là kết quả. Đổi từ nối thì đổi chỗ hai ý." },
      { a: ["Bring warm clothes, e.g. a scarf.", "Mang đồ ấm, ví dụ khăn quàng."], b: ["Come at midday, i.e. 12 o’clock.", "Hãy đến vào giữa trưa, tức là 12 giờ."], why: "<b>e.g.</b> nêu một ví dụ trong nhiều thứ. <b>i.e.</b> nói lại đúng một ý." }
    ],
    errs: [
      ["Although he is rich, but he lives simply.", "Although he is rich, he lives simply.", "Đã có although thì <b>không thêm but</b>. (Mặc dù giàu, ông ấy sống giản dị.)"],
      ["Despite it rained, we had fun.", "Despite the rain, we had fun.", "despite + <b>danh từ / V-ing</b>. Muốn dùng S + V thì đổi sang although. (Dù trời mưa, chúng tôi vẫn vui.)"],
      ["I like the flat, however it is too small.", "I like the flat. However, it is too small.", "However cần <b>dấu chấm</b> (hoặc chấm phẩy) phía trước và <b>dấu phẩy</b> phía sau. (Tôi thích căn hộ. Tuy nhiên, nó quá nhỏ.)"],
      ["We were late because of the bus broke down.", "We were late because the bus broke down.", "Phía sau là S + V → <b>because</b>, không có of. (Chúng tôi trễ vì xe buýt hỏng.)"],
      ["Despite of the noise, she slept well.", "Despite the noise, she slept well.", "Không có despite of. Chỉ có <b>despite</b> hoặc <b>in spite of</b>. (Bất chấp tiếng ồn, cô ấy ngủ ngon.)"],
      ["The shop closed due to it lost money.", "The shop closed due to the fact that it lost money.", "due to + danh từ. Trước S + V phải chèn <b>the fact that</b>. (Cửa hàng đóng cửa do thua lỗ.)"],
      ["In addition to cook, he cleans the house.", "In addition to cooking, he cleans the house.", "in addition <b>to</b> là giới từ → V-ing. (Ngoài nấu ăn, anh ấy còn dọn nhà.)"],
      ["Tigers are strong. On the contrary, rabbits are weak.", "Tigers are strong. In contrast, rabbits are weak.", "So sánh hai đối tượng → <b>in contrast</b>. On the contrary dùng để bác bỏ. (Hổ khỏe. Ngược lại, thỏ yếu.)"]
    ],
    quiz: [
      { q: "___ the high ticket price, the concert sold out.", o: ["Although", "Despite", "However", "Because"], a: 1, why: "Phía sau là cụm danh từ, ý trái nhau → <b>Despite</b>. (Bất chấp giá vé cao, buổi hòa nhạc bán hết vé.)" },
      { q: "The road was flooded. ___, we had to turn back.", o: ["Because", "So that", "Although", "As a result"], a: 3, why: "Câu mới, có dấu phẩy, nêu kết quả → <b>As a result</b>. (Đường bị ngập. Kết quả là chúng tôi phải quay lại.)" },
      { q: "She got the job ___ she had no experience.", o: ["although", "despite", "however", "because of"], a: 0, why: "Phía sau là S + V, ý trái nhau → <b>although</b>. (Cô ấy được nhận việc mặc dù không có kinh nghiệm.)" },
      { q: "The flight was delayed ___ thick fog.", o: ["because", "so", "due to", "therefore"], a: 2, why: "Phía sau là cụm danh từ, nêu nguyên nhân → <b>due to</b>. (Chuyến bay bị hoãn do sương mù dày.)" },
      { q: "The exam wasn’t hard. ___, everyone finished early.", o: ["On the other hand", "On the contrary", "For example", "Alternatively"], a: 1, why: "Bác bỏ ý “khó” → <b>On the contrary</b>. (Bài thi không khó. Trái lại, ai cũng xong sớm.)" }
    ]
  };

  var G = window.GX; if (!G) return;
  var S = G.S, mcq = G.mcq, short = G.short, dict = G.dict, match = G.match;
  function fill(q, a, exp, op) { var o = G.fill(q, [].concat(a), exp); o.op = op; return o; }
  function fx(pre, bad, post, a, exp, op) { var o = G.fx(pre, bad, post, [].concat(a), exp); o.op = [bad].concat(op); return o; }
  function cz(tx, bl, exp, q) { var o = G.cz(tx, bl.map(function (b) { return [[].concat(b[0]), b[1]]; }), exp, q); o.b.forEach(function (b, j) { b.op = bl[j][2]; }); return o; }
  function rew(s, kw, a, exp) { return G.rew(s, kw, [].concat(a), exp); }
  function comb(w, src, a, exp) { var o = G.comb(src, [].concat(a), exp); o.q = 'Gộp thành MỘT câu, dùng “' + w + '”.'; return o; }
  function order(s, vi, exp) { return { t: 'order', q: 'Sắp xếp các từ thành câu hoàn chỉnh:', a: [].concat(s), vi: vi, exp: exp }; }
  function rd(passage, q, o, a, exp) { var m = mcq(q, o, a, exp); m.ctx = passage; m.rd = true; return m; }

  var P1 = 'When Quang opened his bike repair shop in 2019, almost nobody came. The shop was in a quiet street and, besides, there was already a large garage nearby. However, Quang had one advantage: he was willing to visit customers at home. At first, he offered this service only to elderly people. Then the pandemic began. Because people could not travel far, many of them bought bicycles for exercise. As a result, his phone rang all day. Despite working twelve hours a day, he could not answer every call. He therefore trained two young mechanics. Today the shop has six workers, and the large garage has closed.';
  var P2 = 'Many offices have replaced private rooms with one large open space. Supporters say that this design saves money. Furthermore, they believe that people share ideas more easily when there are no walls. The evidence, however, is mixed. In one study, employees who moved to an open office talked to each other less, not more. On the other hand, they sent far more emails. Researchers suggest that this happened because workers wanted to protect their privacy; in other words, they built walls of their own. Noise is another problem. Although some people enjoy a lively room, most need silence for difficult tasks. Some companies have consequently added small quiet rooms, thus giving staff a choice.';

  G.add('gm-linking', [
    /* ================= ĐIỀN TỪ ================= */
    S('Điền because hay because of, although hay despite', 1, 'Nhìn phần đứng sau: S + V hay danh từ? Điền because, because of, although hoặc despite (chú ý viết hoa đầu câu).', [
      fill('We cancelled the picnic ____ the heavy rain.', 'because of', 'the heavy rain là cụm danh từ → <b>because of</b>. (Chúng tôi hủy buổi dã ngoại vì mưa to.)', ['because', 'although', 'despite']),
      fill('I took a taxi ____ I had missed the last bus.', 'because', 'I had missed… là S + V, nêu nguyên nhân → <b>because</b>. (Tôi đi taxi vì đã lỡ chuyến xe buýt cuối.)', ['because of', 'although', 'despite']),
      fill('____ the soup was cold, he ate all of it.', 'Although', 'Phía sau là S + V, hai ý trái nhau → <b>Although</b>. (Mặc dù súp nguội, anh ấy ăn hết.)', ['Despite', 'Because', 'Because of']),
      fill('____ his age, Mr Hai still climbs mountains.', 'Despite', 'his age là cụm danh từ, ý trái nhau → <b>Despite</b>. (Bất chấp tuổi tác, ông Hải vẫn leo núi.)', ['Although', 'Because', 'Because of']),
      fill('The baby woke up ____ the loud music.', 'because of', 'the loud music là cụm danh từ, nguyên nhân → <b>because of</b>. (Em bé thức giấc vì nhạc to.)', ['because', 'although', 'despite']),
      fill('She smiled ____ she was nervous.', 'although', 'she was nervous là S + V, trái với cười → <b>although</b>. (Cô ấy mỉm cười mặc dù đang lo lắng.)', ['despite', 'because of', 'because']),
      fill('____ having a map, we got lost.', 'Despite', 'having là V-ing, ý trái nhau → <b>Despite</b>. (Dù có bản đồ, chúng tôi vẫn bị lạc.)', ['Although', 'Because', 'Because of']),
      fill('The plants died ____ nobody watered them.', 'because', 'nobody watered… là S + V, nguyên nhân → <b>because</b>. (Cây chết vì không ai tưới.)', ['because of', 'although', 'despite'])
    ]),
    S('Điền trạng từ nối hai câu', 2, 'Điền however, therefore, furthermore, similarly, nevertheless, alternatively hoặc otherwise phù hợp với nghĩa.', [
      fill('The old bridge is no longer safe. ____, it will be closed next month. (vì vậy)', ['Therefore', 'Consequently', 'Thus', 'As a result'], 'Câu sau là kết quả → <b>Therefore</b> (hoặc Consequently, Thus, As a result). (Cây cầu cũ không còn an toàn. Vì vậy, nó sẽ đóng cửa tháng tới.)', ['However', 'Similarly', 'Furthermore']),
      fill('The course is free. ____, students receive a certificate at the end. (hơn nữa)', ['Furthermore', 'Moreover', 'In addition', 'Besides'], 'Thêm một điểm tốt nữa → <b>Furthermore</b> (hoặc Moreover, In addition, Besides). (Khóa học miễn phí. Hơn nữa, học viên nhận chứng chỉ khi kết thúc.)', ['However', 'Therefore', 'Alternatively']),
      fill('Most guests liked the hotel. ____, a few complained about the noise. (tuy nhiên)', ['However', 'Nevertheless'], 'Ý sau trái ý trước → <b>However</b>. (Phần lớn khách thích khách sạn. Tuy nhiên, một vài người phàn nàn về tiếng ồn.)', ['Therefore', 'Similarly', 'Furthermore']),
      fill('Cats sleep most of the day. ____, lions rest for up to twenty hours. (tương tự)', ['Similarly', 'Likewise'], 'Ý sau giống ý trước → <b>Similarly</b> (hoặc Likewise). (Mèo ngủ gần cả ngày. Tương tự, sư tử nghỉ tới hai mươi tiếng.)', ['However', 'Consequently', 'Alternatively']),
      fill('You can pay by card. ____, you can send a bank transfer. (hoặc là)', ['Alternatively'], 'Đưa ra một lựa chọn khác → <b>Alternatively</b>. (Bạn có thể trả bằng thẻ. Hoặc bạn có thể chuyển khoản.)', ['Consequently', 'Nevertheless', 'Similarly']),
      fill('The doctors gave him little hope. ____, he made a full recovery. (dù vậy)', ['Nevertheless', 'However'], 'Ý trước là thật, nhưng kết quả vẫn ngược lại → <b>Nevertheless</b>. (Bác sĩ cho rằng ít hy vọng. Dù vậy, anh ấy bình phục hoàn toàn.)', ['Therefore', 'Similarly', 'Moreover']),
      fill('Fuel became more expensive. ____, bus fares went up. (hậu quả là)', ['Consequently', 'Therefore', 'As a result', 'Thus'], 'Kết quả của câu trước → <b>Consequently</b>. (Nhiên liệu đắt lên. Hậu quả là giá vé xe buýt tăng.)', ['Nevertheless', 'Similarly', 'Alternatively'])
    ]),
    S('Điền từ còn thiếu trong cụm từ nối', 2, 'Mỗi chỗ trống thiếu đúng MỘT từ để tạo thành cụm từ nối.', [
      fill('In ____ of the cold water, the children kept swimming.', 'spite', '<b>in spite of</b> + danh từ = bất chấp. (Bất chấp nước lạnh, bọn trẻ vẫn bơi tiếp.)', ['case', 'despite', 'front']),
      fill('The river froze. As a ____, boats could not reach the village.', ['result', 'consequence'], '<b>as a result</b> = kết quả là. (Sông đóng băng. Kết quả là thuyền không tới được làng.)', ['reason', 'cause', 'contrast']),
      fill('Living alone gives you freedom. On the other ____, it can cost a lot.', 'hand', '<b>on the other hand</b> = mặt khác. (Sống một mình cho bạn sự tự do. Mặt khác, nó có thể tốn kém.)', ['side', 'way', 'part']),
      fill('In ____ to English, Mai speaks Korean and Thai.', 'addition', '<b>in addition to</b> + danh từ = ngoài… còn. (Ngoài tiếng Anh, Mai còn nói tiếng Hàn và tiếng Thái.)', ['contrast', 'spite', 'other']),
      fill('He is a vegan. In other ____, he eats nothing that comes from animals.', 'words', '<b>in other words</b> = nói cách khác. (Anh ấy ăn thuần chay. Nói cách khác, anh ấy không ăn gì có nguồn gốc động vật.)', ['ways', 'hands', 'terms']),
      fill('The trip was cancelled ____ to a lack of money.', ['due', 'owing'], '<b>due to</b> (hoặc owing to) + danh từ = do. (Chuyến đi bị hủy do thiếu tiền.)', ['because', 'despite', 'thus']),
      fill('The talk was not dull. On the ____, people asked for more.', 'contrary', '<b>on the contrary</b> = trái lại, bác bỏ ý vừa nói. (Buổi nói chuyện không tẻ nhạt. Trái lại, mọi người muốn nghe thêm.)', ['contrast', 'opposite', 'hand']),
      fill('The lift was repaired on ____ of complaints from residents.', 'account', '<b>on account of</b> + danh từ = vì, do. (Thang máy được sửa vì cư dân phàn nàn.)', ['behalf', 'reason', 'result'])
    ]),

    /* ================= CHIA TỪ ================= */
    S('Chia động từ sau từ nối', 2, 'Chia dạng đúng của động từ trong ngoặc. Hỏi: từ nối là giới từ (→ V-ing) hay liên từ (→ chia thì)?', [
      fill('Despite ____ (study) hard, Nam failed the test.', ['studying', 'having studied'], 'despite là giới từ → <b>V-ing</b>. (Dù học chăm, Nam thi trượt.)', ['study', 'studied', 'to study']),
      fill('Although she ____ (live) next door now, we rarely meet.', 'lives', 'although + S + V, now → hiện tại đơn, she → <b>lives</b>. (Mặc dù giờ cô ấy sống ngay bên cạnh, chúng tôi ít khi gặp.)', ['living', 'live', 'to live']),
      fill('In addition to ____ (write) novels, she paints.', 'writing', 'in addition <b>to</b>: to là giới từ → V-ing. (Ngoài viết tiểu thuyết, cô ấy còn vẽ tranh.)', ['write', 'writes', 'written']),
      fill('In spite of ____ (be) very shy, he spoke clearly.', 'being', 'in spite of + <b>V-ing</b>. (Dù rất nhút nhát, anh ấy nói rõ ràng.)', ['be', 'was', 'is']),
      fill('The app checks each photo, thus ____ (help) users avoid mistakes.', 'helping', '…, thus + <b>V-ing</b>: nêu kết quả. (Ứng dụng kiểm tra từng bức ảnh, nhờ đó giúp người dùng tránh lỗi.)', ['help', 'helped', 'to help']),
      fill('He lost his job because he ____ (be) late every day last month.', ['was', 'had been'], 'because + S + V, last month → quá khứ đơn: <b>was</b>. (Anh ấy mất việc vì tháng trước ngày nào cũng đi muộn.)', ['being', 'is', 'been']),
      fill('As well as ____ (clean) the air, trees give us shade.', 'cleaning', 'as well as đầu câu + <b>V-ing</b>. (Ngoài làm sạch không khí, cây còn cho ta bóng mát.)', ['clean', 'cleans', 'cleaned']),
      fill('Besides ____ (cook) dinner, my father washed the dishes.', 'cooking', 'besides (ngoài… ra) là giới từ → <b>V-ing</b>. (Ngoài nấu bữa tối, bố tôi còn rửa bát.)', ['cook', 'cooked', 'to cook'])
    ]),
    S('Chia từ loại: biến câu thành cụm danh từ', 3, 'Sau giới từ cần DANH TỪ. Điền dạng danh từ của từ trong ngoặc.', [
      fill('She missed school because of ____ (ill).', ['illness', 'an illness'], 'because of + danh từ: ill → <b>illness</b>. (Cô ấy nghỉ học vì bệnh.)', ['ill', 'illy', 'being illness']),
      fill('Despite the ____ (difficult) of the task, they finished on time.', 'difficulty', 'the … of → danh từ: difficult → <b>difficulty</b>. (Bất chấp độ khó của nhiệm vụ, họ xong đúng hạn.)', ['difficult', 'difficultly', 'more difficult']),
      fill('The park closed early due to the ____ (dark).', 'darkness', 'due to + danh từ: dark → <b>darkness</b>. (Công viên đóng cửa sớm do trời tối.)', ['darkly', 'darken', 'darker']),
      fill('In spite of his ____ (poor), he never asked for help.', 'poverty', 'his + danh từ: poor → <b>poverty</b>. (Dù nghèo khó, ông ấy không bao giờ xin giúp đỡ.)', ['poor', 'poorly', 'poorer']),
      fill('Owing to the ____ (popular) of the show, more tickets were printed.', 'popularity', 'the … of → danh từ: popular → <b>popularity</b>. (Do chương trình được yêu thích, thêm vé được in.)', ['popular', 'popularly', 'popularize']),
      fill('Because of her ____ (kind), everybody trusts her.', 'kindness', 'her + danh từ: kind → <b>kindness</b>. (Vì lòng tốt của cô ấy, ai cũng tin cô ấy.)', ['kind', 'kindly', 'kinder']),
      fill('The flight left late on account of the ____ (arrive) of a storm.', 'arrival', 'the … of → danh từ: arrive → <b>arrival</b>. (Chuyến bay cất cánh muộn vì một cơn bão kéo đến.)', ['arrive', 'arriving', 'arrived'])
    ]),

    /* ================= ĐOẠN VĂN ================= */
    S('Đọc và điền: cách làm giấy tái chế', 2, 'Đoạn này mô tả một quy trình. Chọn từ nối đúng cho từng chỗ trống.', [
      cz('Making recycled paper is quite simple. {1}, old newspapers are torn into small pieces. {2}, the pieces are left in warm water overnight. {3} the paper becomes soft, it is easy to mix. The mixture is {4} poured onto a flat net. {5} this step, a heavy board is used to press the water out. {6}, the sheets are hung in the sun until they are dry.', [
        [['First', 'Firstly'], 'Bước đầu tiên của quy trình → <b>First</b>.', ['Finally', 'However', 'Therefore']],
        [['Next', 'Then', 'After that'], 'Bước tiếp theo → <b>Next</b> (hoặc Then, After that).', ['Finally', 'Although', 'For example']],
        [['Because', 'When', 'As', 'Since', 'Once', 'After'], 'Phía sau là S + V, nêu nguyên nhân làm giấy dễ trộn → <b>Because</b>.', ['Because of', 'Despite', 'However']],
        ['then', 'Đứng giữa be và VP2 → <b>then</b> poured (sau đó được đổ).', ['next to', 'because', 'although']],
        [['After', 'In', 'During', 'At'], 'Phía sau là danh từ this step → <b>After</b> this step.', ['After that', 'Then', 'Finally']],
        [['Finally', 'Lastly'], 'Bước cuối cùng → <b>Finally</b>.', ['At first', 'Similarly', 'Nevertheless']]
      ], 'Làm giấy tái chế khá đơn giản. Đầu tiên, báo cũ được xé thành mảnh nhỏ. Tiếp theo, các mảnh được ngâm nước ấm qua đêm. Vì giấy mềm ra nên dễ trộn. Hỗn hợp sau đó được đổ lên một tấm lưới phẳng. Sau bước này, người ta dùng một tấm ván nặng để ép nước ra. Cuối cùng, các tờ giấy được phơi nắng tới khi khô.', 'Cách làm giấy tái chế')
    ]),
    S('Đọc và điền: có nên cấm xe máy', 3, 'Đoạn này viết theo văn phong bài luận. Chọn từ nối đúng cho từng chỗ trống.', [
      cz('Some cities plan to ban motorbikes from the centre {1} air pollution. {2} this idea sounds attractive, it may cause new problems. {3}, many workers cannot afford any other vehicle. Delivery riders, {4}, could lose their income overnight. Secondly, buses in many cities are slow and crowded. {5}, people would still need a quick way to travel. A ban should {6} come only after public transport has improved.', [
        [['because of', 'due to', 'owing to', 'on account of'], 'air pollution là cụm danh từ, nêu lý do → <b>because of</b>.', ['because', 'although', 'despite']],
        [['Although', 'Though', 'While'], 'Phía sau là S + V, hai ý trái nhau → <b>Although</b>.', ['Despite', 'However', 'Because']],
        [['Firstly', 'First'], 'Phía dưới có Secondly → luận điểm đầu là <b>Firstly</b>.', ['Finally', 'Similarly', 'In contrast']],
        [['for example', 'for instance'], 'Delivery riders là một trường hợp cụ thể → <b>for example</b>, đứng giữa hai dấu phẩy.', ['in other words', 'as a result', 'in contrast']],
        [['Consequently', 'Therefore', 'As a result', 'Thus'], 'Xe buýt chậm và đông → kết quả → <b>Consequently</b>.', ['Similarly', 'On the contrary', 'For example']],
        [['therefore', 'thus', 'consequently'], 'Kết luận, đứng sau should và trước động từ → <b>therefore</b>.', ['because', 'so', 'however']]
      ], 'Một số thành phố dự định cấm xe máy vào trung tâm vì ô nhiễm không khí. Mặc dù ý tưởng này nghe hấp dẫn, nó có thể gây ra vấn đề mới. Thứ nhất, nhiều người lao động không đủ tiền mua phương tiện nào khác. Người giao hàng chẳng hạn có thể mất thu nhập sau một đêm. Thứ hai, xe buýt ở nhiều thành phố chậm và đông. Do đó, người dân vẫn cần một cách đi lại nhanh. Vì vậy, lệnh cấm chỉ nên có sau khi giao thông công cộng đã được cải thiện.', 'Có nên cấm xe máy')
    ]),

    /* ================= CHỌN ĐÁP ÁN ================= */
    S('Chọn đáp án: liên từ, trạng từ hay giới từ', 1, 'Chọn đáp án đúng. Nhìn phần sau chỗ trống và dấu câu.', [
      mcq('He speaks quietly, ___ everyone listens to him.', ['however', 'but', 'despite', 'although of'], 1, 'Nối hai mệnh đề trong một câu, sau dấu phẩy → liên từ <b>but</b>. (Ông ấy nói nhỏ nhưng ai cũng lắng nghe.)'),
      mcq('The library was full. ___, we studied in the garden.', ['Because', 'Due to', 'Therefore', 'Although'], 2, 'Câu mới, có dấu phẩy, nêu kết quả → <b>Therefore</b>. (Thư viện kín chỗ. Vì vậy, chúng tôi học ngoài vườn.)'),
      mcq('___ the traffic, we arrived on time.', ['In spite of', 'Although', 'Even', 'Nevertheless'], 0, 'the traffic là danh từ, ý trái nhau → <b>In spite of</b>. (Bất chấp xe cộ đông, chúng tôi đến đúng giờ.)'),
      mcq('The shop was closed, ___ we bought nothing.', ['because', 'therefore', 'due to', 'so'], 3, 'Sau dấu phẩy, nối hai mệnh đề, kết quả → liên từ <b>so</b>. (Cửa hàng đóng cửa nên chúng tôi không mua được gì.)'),
      mcq('I didn’t buy the coat ___ it was too long.', ['because', 'because of', 'so', 'despite'], 0, 'it was too long là S + V, lý do → <b>because</b>. (Tôi không mua áo khoác vì nó quá dài.)'),
      mcq('The delay was ___ a signal problem.', ['because', 'so', 'due to', 'therefore'], 2, 'Sau be + cụm danh từ → <b>due to</b>. (Sự chậm trễ là do lỗi tín hiệu.)'),
      mcq('___ I had an umbrella, I got wet.', ['Despite', 'Although', 'However', 'Because of'], 1, 'I had an umbrella là S + V, ý trái nhau → <b>Although</b>. (Mặc dù có ô, tôi vẫn bị ướt.)')
    ]),
    S('Chọn đáp án: từ nối đúng nghĩa', 2, 'Cả bốn từ đều đúng ngữ pháp. Chỉ một từ đúng nghĩa.', [
      mcq('In 2000, few homes in the village had electricity. ___, almost every home has it today.', ['Similarly', 'In contrast', 'For example', 'In other words'], 1, 'So sánh hai thời điểm khác hẳn nhau → <b>In contrast</b>. (Năm 2000, ít nhà trong làng có điện. Ngược lại, ngày nay hầu như nhà nào cũng có.)'),
      mcq('Some animals are active at night. ___, owls hunt after sunset.', ['However', 'Consequently', 'In contrast', 'For example'], 3, 'owls là một trường hợp cụ thể → <b>For example</b>. (Một số loài vật hoạt động về đêm. Ví dụ, cú săn mồi sau khi mặt trời lặn.)'),
      mcq('The medicine is not dangerous. ___, doctors recommend it for children.', ['On the contrary', 'On the other hand', 'Alternatively', 'For instance'], 0, 'Bác bỏ hẳn ý “nguy hiểm” → <b>On the contrary</b>. (Thuốc không nguy hiểm. Trái lại, bác sĩ còn khuyên dùng cho trẻ em.)'),
      mcq('Remote work saves time. ___, some employees feel lonely at home.', ['Similarly', 'In other words', 'On the other hand', 'As a result'], 2, 'Nêu mặt kia của cùng một vấn đề → <b>On the other hand</b>. (Làm việc từ xa tiết kiệm thời gian. Mặt khác, một số nhân viên thấy cô đơn khi ở nhà.)'),
      mcq('The two sisters are identical twins. ___, they look exactly the same.', ['In other words', 'However', 'In addition', 'Alternatively'], 0, 'Nói lại cùng ý bằng lời dễ hiểu hơn → <b>In other words</b>. (Hai chị em là sinh đôi cùng trứng. Nói cách khác, họ trông giống hệt nhau.)'),
      mcq('You could walk along the beach. ___, you could rent a bike.', ['Consequently', 'Nevertheless', 'Similarly', 'Alternatively'], 3, 'Đưa ra lựa chọn khác → <b>Alternatively</b>. (Bạn có thể đi bộ dọc bãi biển. Hoặc bạn có thể thuê xe đạp.)'),
      mcq('The tower was built on soft ground. ___, it began to lean.', ['Nevertheless', 'As a result', 'In addition', 'Likewise'], 1, 'Câu sau là kết quả → <b>As a result</b>. (Tòa tháp được xây trên nền đất yếu. Kết quả là nó bắt đầu nghiêng.)')
    ]),
    S('Chọn đáp án: dấu câu và vị trí', 2, 'Bốn câu chỉ khác nhau ở dấu câu hoặc vị trí từ nối. Chọn câu viết đúng.', [
      mcq('Câu nào dùng dấu câu đúng?', ['The room was dark, however we found the door.', 'The room was dark however, we found the door.', 'The room was dark. However, we found the door.', 'The room was dark, however, we found the door.'], 2, 'Trước However là <b>dấu chấm</b>, sau nó là <b>dấu phẩy</b>. (Căn phòng tối. Tuy nhiên, chúng tôi tìm thấy cửa.)'),
      mcq('Câu nào đúng?', ['Because it was Sunday, so the bank was closed.', 'Because it was Sunday, the bank was closed.', 'Because of it was Sunday, the bank was closed.', 'It was Sunday, because the bank was closed.'], 1, 'Chỉ dùng <b>một</b> từ nối: Because… , không thêm so. (Vì là Chủ nhật nên ngân hàng đóng cửa.)'),
      mcq('Câu nào đúng?', ['Prices rose; therefore, people bought less.', 'Prices rose, therefore people bought less.', 'Prices rose therefore, people bought less.', 'Therefore prices rose, people bought less.'], 0, 'Câu 1<b>; therefore,</b> câu 2. (Giá tăng; vì vậy, người ta mua ít đi.)'),
      mcq('Câu nào đặt also đúng chỗ?', ['The museum has also a café.', 'The museum has a also café.', 'Also the museum has, a café.', 'The museum also has a café.'], 3, 'has ở đây là động từ thường → also đứng <b>trước</b>. (Bảo tàng còn có một quán cà phê.)'),
      mcq('Câu nào đặt therefore đúng chỗ?', ['The results therefore, are unclear.', 'The results are unclear, therefore because.', 'The results are therefore unclear.', 'The therefore results are unclear.'], 2, 'therefore đứng sau <b>be</b>, không cần dấu phẩy. (Vì vậy, kết quả chưa rõ ràng.)'),
      mcq('Câu nào đúng?', ['Although the test was long, but nobody complained.', 'Although the test was long, nobody complained.', 'Although the test was long. Nobody complained.', 'The test was long, although nobody complained but.'], 1, 'Although đứng đầu, <b>dấu phẩy</b> ở giữa, không thêm but, không tách làm hai câu. (Mặc dù bài kiểm tra dài, không ai phàn nàn.)')
    ]),
    S('Chọn đáp án: văn nói hay văn viết', 2, 'Chọn cách viết hợp với tình huống.', [
      mcq('Câu nào hợp với bài luận IELTS nhất?', ['So kids don’t read much now.', 'Anyway, children read less.', 'Consequently, many children read less than before.', 'And then kids stop reading, you know.'], 2, '<b>Consequently</b> trang trọng. So, Anyway, And then ở đầu câu là văn nói. (Do đó, nhiều trẻ em đọc ít hơn trước.)'),
      mcq('Bạn thân kể chuyện. Câu nào nghe tự nhiên nhất?', ['I missed the bus, so I walked.', 'I missed the bus; hence, I walked.', 'Owing to my missing the bus, I walked.', 'I missed the bus. Consequently, walking was necessary.'], 0, 'Khi nói chuyện dùng <b>so</b>. Hence, owing to, consequently nghe quá cứng. (Tớ lỡ xe buýt nên đi bộ.)'),
      mcq('Từ nào thay được “And also” trong bài viết trang trọng?', ['Anyway', 'Plus', 'So', 'Moreover'], 3, '<b>Moreover</b> = hơn nữa, trang trọng. (Plus và Anyway là văn nói.)'),
      mcq('“___, what did you do last night?” (đổi chủ đề khi trò chuyện)', ['Hence', 'Anyway', 'Furthermore', 'Thus'], 1, '<b>Anyway</b> = mà thôi, dùng để đổi chủ đề khi nói. (Mà thôi, tối qua cậu làm gì?)'),
      mcq('Viết lại “But there are some problems” cho trang trọng hơn:', ['However, there are several problems.', 'Though, there are problems, anyway.', 'So there are some problems.', 'Then there are some problems.'], 0, 'But đầu câu → <b>However,</b>. (Tuy nhiên, có một vài vấn đề.)'),
      mcq('Hai luận điểm trong bài luận nên mở đầu bằng:', ['Then… And then…', 'So… So…', 'Firstly… Secondly…', 'Anyway… Plus…'], 2, 'Liệt kê luận điểm → <b>Firstly, Secondly</b>. (Thứ nhất…, Thứ hai…)')
    ]),

    /* ================= NỐI ================= */
    S('Nối từ nối với ý nghĩa', 1, 'Chọn ở cột phải ý khớp với từng từ bên trái.', [
      match('Từ nối này báo điều gì?', ['furthermore', 'consequently', 'nevertheless', 'for instance', 'secondly'], ['thêm một ý nữa', 'nêu kết quả', 'nêu ý trái ngược', 'đưa ví dụ', 'nêu luận điểm thứ hai'], 'furthermore = hơn nữa, consequently = do đó, nevertheless = dù vậy, for instance = ví dụ, secondly = thứ hai.'),
      match('Nối từ nói với từ viết cùng nghĩa:', ['so', 'but', 'also', 'like (ví dụ)'], ['therefore', 'however', 'in addition', 'such as'], 'Khi viết bài luận, đổi từ bên trái thành từ bên phải. (so = vì vậy, but = nhưng, also = cũng, like = như là)'),
      match('Phía sau từ nối là gì?', ['although', 'despite', 'however'], ['S + V', 'danh từ hoặc V-ing', 'dấu phẩy rồi tới một câu'], 'Cùng ý tương phản nhưng ba loại từ khác nhau: <b>liên từ, giới từ, trạng từ</b>. (although, despite = mặc dù; however = tuy nhiên)')
    ]),
    S('Nối hai nửa câu', 2, 'Chọn nửa sau phù hợp cả về nghĩa lẫn ngữ pháp.', [
      match('Nối hai nửa câu:', ['Although the tent was cheap,', 'Because of the cheap tent,', 'The tent was cheap because'], ['it survived the storm.', 'we got wet all night.', 'it was second-hand.'], 'Mặc dù lều rẻ, nó chịu được cơn bão. / Vì cái lều rẻ tiền, chúng tôi bị ướt cả đêm. / Lều rẻ vì là đồ cũ.'),
      match('Nối hai nửa câu:', ['The lake is polluted; therefore,', 'The lake is polluted because', 'Despite the pollution,', 'The lake is polluted by waste such as'], ['swimming is not allowed.', 'factories pour waste into it.', 'some fish still live in the lake.', 'oil and plastic.'], 'Hồ bị ô nhiễm; vì vậy, không được bơi. / Hồ bị ô nhiễm vì các nhà máy đổ chất thải vào. / Bất chấp ô nhiễm, vài loài cá vẫn sống trong hồ. / Hồ bị ô nhiễm bởi chất thải như dầu và nhựa.'),
      match('Nối câu trước với câu sau:', ['Lan is good at maths.', 'The oven broke.', 'He isn’t lazy.', 'Take the stairs.'], ['Likewise, her brother loves numbers.', 'As a result, we ordered pizza.', 'On the contrary, he works every weekend.', 'Alternatively, use the lift.'], 'Lan giỏi toán. Tương tự, em trai cô ấy mê các con số. / Lò nướng hỏng. Kết quả là chúng tôi gọi pizza. / Anh ấy không lười. Trái lại, cuối tuần nào anh ấy cũng làm việc. / Hãy đi cầu thang bộ. Hoặc dùng thang máy.')
    ]),

    /* ================= SẮP XẾP ================= */
    S('Sắp xếp thành câu với liên từ và giới từ', 1, 'Sắp xếp các từ đã cho thành câu hoàn chỉnh.', [
      order('We stayed at home because the storm was dangerous.', 'Chúng tôi ở nhà vì cơn bão nguy hiểm.', '<b>because</b> + S + V.'),
      order(['Although the box was heavy, she carried it alone.'], 'Mặc dù cái hộp nặng, cô ấy tự bê một mình.', '<b>Although</b> + S + V, dấu phẩy, mệnh đề chính.'),
      order(['Despite the cold weather, many people swam in the sea.', 'Many people swam in the sea despite the cold weather.'], 'Bất chấp thời tiết lạnh, nhiều người bơi ở biển.', '<b>Despite</b> + cụm danh từ.'),
      order('The train was late due to a broken rail.', 'Tàu đến muộn do đường ray bị hỏng.', '<b>due to</b> + cụm danh từ.'),
      order('He forgot his key, so he waited outside.', 'Anh ấy quên chìa khóa nên phải chờ bên ngoài.', 'Mệnh đề 1, <b>so</b> + kết quả.'),
      order(['In spite of feeling tired, they danced all night.', 'They danced all night in spite of feeling tired.'], 'Dù thấy mệt, họ nhảy suốt đêm.', '<b>In spite of</b> + V-ing.'),
      order(['The road was closed because of a fallen tree.', 'Because of a fallen tree, the road was closed.'], 'Con đường bị đóng vì một cây đổ.', '<b>because of</b> + cụm danh từ.')
    ]),
    S('Sắp xếp thành câu với trạng từ nối', 2, 'Sắp xếp các từ đã cho thành câu hoàn chỉnh. Để ý vị trí của trạng từ.', [
      order('However, the second experiment was successful.', 'Tuy nhiên, thí nghiệm thứ hai đã thành công.', '<b>However,</b> + S + V.'),
      order('Many families are therefore leaving the area.', 'Vì vậy, nhiều gia đình đang rời khu vực này.', 'therefore đứng giữa <b>are</b> và <b>leaving</b>.'),
      order('The new system also saves water.', 'Hệ thống mới còn tiết kiệm nước.', 'also đứng trước động từ thường <b>saves</b>.'),
      order('As a result, the number of accidents has fallen.', 'Kết quả là số vụ tai nạn đã giảm.', '<b>As a result,</b> + S + V.'),
      order('In other words, nobody knows the answer.', 'Nói cách khác, không ai biết câu trả lời.', '<b>In other words,</b> + S + V.'),
      order('The beans are then dried in the sun.', 'Hạt sau đó được phơi khô dưới nắng.', 'then đứng giữa <b>be</b> và <b>VP2</b>.'),
      order('On the other hand, public transport can be slow.', 'Mặt khác, giao thông công cộng có thể chậm.', '<b>On the other hand,</b> + S + V.')
    ]),

    /* ================= SỬA LỖI ================= */
    S('Sửa lỗi sai: chọn nhầm loại từ nối', 1, 'Mỗi câu có một phần gạch chân bị sai. Sửa lại phần đó cho đúng.', [
      fx('', 'Despite', 'the car is old, it runs well.', ['Although', 'Though'], 'the car is old là S + V → <b>Although</b>. (Mặc dù xe cũ, nó chạy tốt.)', ['However', 'Because of']),
      fx('School was cancelled', 'because', 'the flood.', ['because of', 'due to', 'owing to'], 'the flood là danh từ → <b>because of</b>. (Trường cho nghỉ học vì lũ lụt.)', ['so', 'although']),
      fx('', 'Although', 'the noise, the baby slept.', ['Despite', 'In spite of'], 'the noise là danh từ → <b>Despite</b>. (Bất chấp tiếng ồn, em bé vẫn ngủ.)', ['However', 'Because']),
      fx('', 'Despite of', 'his injury, he finished the race.', ['Despite', 'In spite of'], 'Không có despite of → <b>Despite</b> hoặc In spite of. (Bất chấp chấn thương, anh ấy chạy hết cuộc đua.)', ['Although', 'In spite']),
      fx('She was hungry', 'because of', 'she had skipped lunch.', 'because', 'she had skipped… là S + V → <b>because</b>. (Cô ấy đói vì đã bỏ bữa trưa.)', ['due to', 'so']),
      fx('The bus was full,', 'therefore', 'we took a taxi.', 'so', 'Sau dấu phẩy, nối hai mệnh đề cần liên từ → <b>so</b>. (Xe buýt kín chỗ nên chúng tôi đi taxi.)', ['because', 'however']),
      fx('He eats a lot of fruit', 'such like', 'mangoes and grapes.', ['such as', 'like'], '<b>such as</b> + danh từ = như là. (Anh ấy ăn nhiều trái cây như xoài và nho.)', ['as such', 'for such'])
    ]),
    S('Sửa lỗi sai: động từ sau từ nối', 2, 'Mỗi câu có một phần gạch chân bị sai. Sửa lại phần đó cho đúng.', [
      fx('Despite', 'be', 'the youngest, Vy won the game.', 'being', 'despite + <b>V-ing</b>. (Dù nhỏ tuổi nhất, Vy thắng trò chơi.)', ['was', 'to be']),
      fx('In addition to', 'teach', ', she runs a small café.', 'teaching', 'in addition <b>to</b> + V-ing. (Ngoài dạy học, cô ấy còn mở một quán cà phê nhỏ.)', ['teaches', 'taught']),
      fx('The tunnel is shorter, thus', 'saves', 'drivers an hour.', 'saving', '…, thus + <b>V-ing</b>. (Đường hầm ngắn hơn, nhờ đó giúp tài xế tiết kiệm một tiếng.)', ['save', 'saved']),
      fx('Although he', 'working', 'late, he looked fresh.', ['worked', 'had worked', 'was working'], 'although + S + động từ <b>đã chia</b>. (Mặc dù làm việc muộn, trông anh ấy vẫn tỉnh táo.)', ['to work', 'work']),
      fx('In spite of', 'lose', 'the match, the team was proud.', ['losing', 'having lost'], 'in spite of + <b>V-ing</b>. (Dù thua trận, cả đội vẫn tự hào.)', ['lost', 'to lose']),
      fx('As well as', 'to sing', ', Tuan plays the drums.', 'singing', 'as well as ở đầu câu + <b>V-ing</b>. (Ngoài hát, Tuấn còn chơi trống.)', ['sings', 'sang']),
      fx('Sales fell because the shop', 'being', 'too far from the station.', 'was', 'because + S + động từ <b>đã chia</b> → was. (Doanh số giảm vì cửa hàng quá xa ga.)', ['be', 'been'])
    ]),
    S('Sửa lỗi sai: nghĩa và cụm từ nối', 2, 'Mỗi câu có một phần gạch chân bị sai. Sửa lại phần đó cho đúng.', [
      fx('City air is dirty.', 'In', 'the other hand, city hospitals are better.', 'On', '<b>On</b> the other hand. (Không khí thành phố bẩn. Mặt khác, bệnh viện thành phố tốt hơn.)', ['At', 'By']),
      fx('Dogs are friendly.', 'On the contrary', ', cats prefer to be alone.', ['In contrast', 'By contrast', 'On the other hand'], 'So sánh hai con vật → <b>In contrast</b>. (Chó thân thiện. Ngược lại, mèo thích ở một mình.)', ['Similarly', 'As a result']),
      fx('She trained every day.', 'Nevertheless', ', she became much stronger.', ['As a result', 'Therefore', 'Consequently', 'Thus'], 'Khỏe hơn là kết quả của tập luyện → <b>As a result</b>. (Cô ấy tập mỗi ngày. Kết quả là cô ấy khỏe hơn nhiều.)', ['However', 'For example']),
      fx('The shop shut', 'due the fact', 'that rents were high.', 'due to the fact', '<b>due to</b> the fact that + S + V. (Cửa hàng đóng cửa do giá thuê cao.)', ['due of the fact', 'due to fact']),
      fx('Gold is expensive.', 'In contrast', ', silver costs a lot these days.', ['Similarly', 'Likewise'], 'Cả hai đều đắt → giống nhau → <b>Similarly</b>. (Vàng đắt. Tương tự, bạc dạo này cũng tốn nhiều tiền.)', ['However', 'For example']),
      fx('He never drinks coffee.', 'In others words', ', he only drinks water and tea.', 'In other words', '<b>In other words</b>: other không thêm s. (Anh ấy không bao giờ uống cà phê. Nói cách khác, anh ấy chỉ uống nước và trà.)', ['In another words', 'On other words']),
      fx('Some fruits,', 'for examples', ', bananas, travel badly.', ['for example', 'for instance'], '<b>for example</b>: example không thêm s. (Một số loại quả, ví dụ chuối, khó vận chuyển.)', ['for an example', 'such as'])
    ]),

    /* ================= VIẾT LẠI ================= */
    S('Viết lại câu: although, despite, in spite of', 2, 'Viết lại câu sao cho nghĩa không đổi, bắt đầu bằng từ cho sẵn.', [
      rew('Although the weather was bad, the match went ahead.', 'Despite', ['Despite the bad weather, the match went ahead.'], 'the weather was bad → <b>the bad weather</b>. (Bất chấp thời tiết xấu, trận đấu vẫn diễn ra.)'),
      rew('Although he has a car, he walks to work.', 'Despite', ['Despite having a car, he walks to work.'], 'he has a car → <b>having</b> a car. (Dù có ô tô, anh ấy đi bộ đi làm.)'),
      rew('Despite the danger, she jumped into the river.', 'Although it', ['Although it was dangerous, she jumped into the river.'], 'the danger → <b>it was dangerous</b>. (Mặc dù nguy hiểm, cô ấy nhảy xuống sông.)'),
      rew('Although she was afraid, she opened the door.', 'In spite of', ['In spite of being afraid, she opened the door.', 'In spite of her fear, she opened the door.'], 'she was afraid → <b>being afraid</b> (hoặc her fear). (Dù sợ, cô ấy vẫn mở cửa.)'),
      rew('The film is long, but it is never boring.', 'Although', ['Although the film is long, it is never boring.', 'Although it is long, the film is never boring.'], 'Có Although thì <b>bỏ but</b>. (Mặc dù phim dài, nó không hề chán.)'),
      rew('Although the prices are high, the shop is busy.', 'In spite of', ['In spite of the high prices, the shop is busy.', 'In spite of high prices, the shop is busy.'], 'the prices are high → <b>the high prices</b>. (Bất chấp giá cao, cửa hàng vẫn đông.)')
    ]),
    S('Viết lại câu: nguyên nhân và kết quả', 2, 'Viết lại câu sao cho nghĩa không đổi, dùng từ cho sẵn.', [
      rew('We were late because the traffic was heavy.', 'because of', ['We were late because of the heavy traffic.', 'We were late because of heavy traffic.', 'Because of the heavy traffic, we were late.', 'Because of heavy traffic, we were late.'], 'the traffic was heavy → <b>the heavy traffic</b>. (Chúng tôi trễ vì xe cộ đông đúc.)'),
      rew('The baby was sick, so they stayed at home.', 'because', ['They stayed at home because the baby was sick.', 'Because the baby was sick, they stayed at home.'], 'Sau because là <b>nguyên nhân</b>, bỏ so. (Họ ở nhà vì em bé ốm.)'),
      rew('The lake froze because the winter was very cold.', 'so', ['The winter was very cold, so the lake froze.'], 'Sau so là <b>kết quả</b>. (Mùa đông rất lạnh nên hồ đóng băng.)'),
      rew('The concert was cancelled because the singer was ill.', 'due to the fact that', ['The concert was cancelled due to the fact that the singer was ill.', 'Due to the fact that the singer was ill, the concert was cancelled.'], 'due to <b>the fact that</b> + S + V. (Buổi hòa nhạc bị hủy do ca sĩ bị ốm.)'),
      rew('It rained heavily, so the river rose.', 'As a result', ['It rained heavily. As a result, the river rose.', 'It rained heavily; as a result, the river rose.'], 'Tách hai câu: dấu chấm + <b>As a result,</b>. (Trời mưa to. Kết quả là nước sông dâng lên.)'),
      rew('The road was icy, so they drove slowly.', 'Therefore', ['The road was icy. Therefore, they drove slowly.', 'The road was icy; therefore, they drove slowly.'], 'Tách hai câu: dấu chấm + <b>Therefore,</b>. (Đường đóng băng. Vì vậy, họ lái chậm.)'),
      rew('He resigned because his health was poor.', 'on account of', ['He resigned on account of his poor health.', 'On account of his poor health, he resigned.'], 'his health was poor → <b>his poor health</b>. (Ông ấy từ chức vì sức khỏe kém.)')
    ]),
    S('Viết lại câu: đổi văn nói sang văn viết', 3, 'Viết lại hai câu, thay từ nối thân mật bằng từ cho sẵn. Giữ nguyên các từ khác.', [
      rew('Rice is cheap. And it is easy to cook.', 'Moreover', ['Rice is cheap. Moreover, it is easy to cook.', 'Rice is cheap; moreover, it is easy to cook.'], 'And đầu câu → <b>Moreover,</b>. (Gạo rẻ. Hơn nữa, nó dễ nấu.)'),
      rew('The plan is clear. But it will cost a lot.', 'However', ['The plan is clear. However, it will cost a lot.', 'The plan is clear; however, it will cost a lot.'], 'But đầu câu → <b>However,</b>. (Kế hoạch rõ ràng. Tuy nhiên, nó sẽ tốn nhiều tiền.)'),
      rew('Few people came. So the event lost money.', 'Consequently', ['Few people came. Consequently, the event lost money.', 'Few people came; consequently, the event lost money.'], 'So đầu câu → <b>Consequently,</b>. (Ít người đến. Do đó, sự kiện bị lỗ.)'),
      rew('The island has no airport. Still, tourists love it.', 'Nevertheless', ['The island has no airport. Nevertheless, tourists love it.', 'The island has no airport; nevertheless, tourists love it.'], 'Still → <b>Nevertheless,</b>. (Đảo không có sân bay. Dù vậy, du khách vẫn thích.)'),
      rew('The new road is wider, so it reduces accidents.', 'thus', ['The new road is wider, thus reducing accidents.'], 'so it reduces → <b>thus reducing</b>. (Con đường mới rộng hơn, nhờ đó giảm tai nạn.)'),
      rew('She is a nurse. And she works as a translator.', 'In addition', ['She is a nurse. In addition, she works as a translator.', 'She is a nurse; in addition, she works as a translator.'], 'And đầu câu → <b>In addition,</b>. (Cô ấy là y tá. Thêm vào đó, cô ấy làm phiên dịch.)')
    ]),

    /* ================= GỘP CÂU ================= */
    S('Gộp hai câu bằng từ nối cho sẵn', 2, 'Gộp hai câu ngắn thành một câu hoàn chỉnh, dùng từ trong ngoặc kép.', [
      comb('although', ['The house is old.', 'It is very comfortable.'], ['Although the house is old, it is very comfortable.', 'The house is very comfortable although it is old.', 'Although it is old, the house is very comfortable.', 'The house is old although it is very comfortable.'], '<b>Although</b> + S + V, + mệnh đề chính. (Mặc dù ngôi nhà cũ, nó rất thoải mái.)'),
      comb('because', ['The children were excited.', 'It was snowing.'], ['The children were excited because it was snowing.', 'Because it was snowing, the children were excited.'], 'Sau because là <b>nguyên nhân</b>. (Bọn trẻ háo hức vì tuyết đang rơi.)'),
      comb('so', ['The milk smelled bad.', 'I threw it away.'], ['The milk smelled bad, so I threw it away.'], 'Sau so là <b>kết quả</b>. (Sữa có mùi khó chịu nên tôi vứt đi.)'),
      comb('despite', ['He has a broken arm.', 'He still plays the piano.'], ['Despite having a broken arm, he still plays the piano.', 'He still plays the piano despite having a broken arm.', 'Despite his broken arm, he still plays the piano.', 'He still plays the piano despite his broken arm.', 'Despite a broken arm, he still plays the piano.'], '<b>Despite</b> + V-ing hoặc cụm danh từ. (Dù bị gãy tay, anh ấy vẫn chơi piano.)'),
      comb('but', ['I knocked three times.', 'Nobody answered.'], ['I knocked three times, but nobody answered.'], 'Mệnh đề 1, <b>but</b> + mệnh đề 2. (Tôi gõ cửa ba lần nhưng không ai trả lời.)'),
      comb('as well as', ['She sells flowers.', 'She sells fresh fruit.'], ['She sells flowers as well as fresh fruit.', 'She sells fresh fruit as well as flowers.', 'As well as flowers, she sells fresh fruit.', 'As well as selling flowers, she sells fresh fruit.'], 'A <b>as well as</b> B: cả A lẫn B. (Cô ấy bán hoa cũng như trái cây tươi.)'),
      comb('because of', ['The ship could not leave.', 'There were high waves.'], ['The ship could not leave because of high waves.', 'The ship could not leave because of the high waves.', 'Because of high waves, the ship could not leave.', 'Because of the high waves, the ship could not leave.'], '<b>because of</b> + cụm danh từ → bỏ there were. (Tàu không thể rời bến vì sóng cao.)')
    ]),

    /* ================= VIẾT CÂU ================= */
    S('Viết câu tiếng Anh theo nghĩa tiếng Việt', 3, 'Viết câu tiếng Anh, bắt đầu bằng từ trong ngoặc.', [
      short('Mặc dù mệt, cô ấy vẫn làm việc. (Although)', ['Although she was tired, she kept working.', 'Although she was tired, she still worked.', 'Although she is tired, she still works.', 'Although she was tired, she worked.', 'Although she was tired, she continued working.', 'Although she was tired, she continued to work.', 'Although she is tired, she keeps working.'], '<b>Although</b> + S + V, không thêm but.'),
      short('Bất chấp trời mưa, họ chơi bóng đá. (Despite)', ['Despite the rain, they played football.', 'Despite the rain, they play football.', 'Despite the rain, they played soccer.'], '<b>Despite</b> + the rain (danh từ).'),
      short('Tuy nhiên, vấn đề này không mới. (However)', ['However, this problem is not new.', 'However, this problem isn’t new.', 'However, this issue is not new.', 'However, this issue isn’t new.', 'However, the problem is not new.'], '<b>However,</b> + S + V.'),
      short('Vì tắc đường, tôi đến muộn. (Because of)', ['Because of the traffic jam, I was late.', 'Because of a traffic jam, I was late.', 'Because of the traffic, I was late.', 'Because of traffic, I was late.', 'Because of the traffic jam, I arrived late.', 'Because of the traffic, I arrived late.', 'Because of heavy traffic, I was late.', 'Because of traffic jams, I was late.'], '<b>Because of</b> + danh từ (the traffic jam).'),
      short('Kết quả là nhiều người mất việc. (As a result)', ['As a result, many people lost their jobs.', 'As a result, many people have lost their jobs.', 'As a result, many people lose their jobs.', 'As a result, a lot of people lost their jobs.'], '<b>As a result,</b> + S + V.'),
      short('Ngoài tiếng Anh, anh ấy còn nói tiếng Pháp. (In addition to)', ['In addition to English, he speaks French.', 'In addition to English, he also speaks French.', 'In addition to English, he can speak French.', 'In addition to English, he can also speak French.'], '<b>In addition to</b> + danh từ.')
    ]),

    /* ================= ĐỌC HIỂU ================= */
    S('Đọc hiểu: tiệm sửa xe đạp của Quang', 2, 'Đọc đoạn văn rồi chọn đáp án đúng.', [
      rd(P1, 'In the second sentence, “besides” introduces:', ['a second reason why nobody came', 'an example of a quiet street', 'the result of opening the shop', 'the opposite of the first reason'], 0, '<b>besides</b> = hơn nữa: lý do 1 là phố vắng, lý do 2 là đã có một gara lớn gần đó.'),
      rd(P1, 'What was Quang’s advantage?', ['His shop was larger.', 'His prices were lower.', 'He went to customers’ homes.', 'He had six workers.'], 2, '<b>However</b>, Quang had one advantage: he was willing to <b>visit customers at home</b>. (Sẵn sàng đến tận nhà khách.)'),
      rd(P1, 'Why did many people buy bicycles?', ['Because the garage closed', 'Because they could not travel far', 'Because Quang trained them', 'Because bikes became cheap'], 1, '<b>Because people could not travel far</b>, many of them bought bicycles for exercise.'),
      rd(P1, '“Despite working twelve hours a day” means the same as:', ['because he worked twelve hours a day', 'if he worked twelve hours a day', 'when he wanted to work twelve hours', 'although he worked twelve hours a day'], 3, '<b>Despite</b> + V-ing = <b>although</b> + S + V. (Dù làm việc mười hai tiếng một ngày.)'),
      rd(P1, 'Why did he train two mechanics?', ['He could not answer every call.', 'He wanted to close the shop.', 'The garage asked him to.', 'He was elderly.'], 0, 'He <b>therefore</b> trained two young mechanics: kết quả của việc không trả lời hết các cuộc gọi.')
    ]),
    S('Đọc hiểu: văn phòng mở', 3, 'Đọc đoạn văn rồi chọn đáp án đúng.', [
      rd(P2, 'How many advantages do supporters mention?', ['One', 'Two', 'Three', 'None'], 1, 'Tiết kiệm tiền. <b>Furthermore</b>, chia sẻ ý tưởng dễ hơn → hai lợi ích.'),
      rd(P2, 'The word “however” in “The evidence, however, is mixed” shows that:', ['the study was cheap', 'the evidence supports the design fully', 'the writer gives an example', 'the facts do not fully agree with the supporters'], 3, '<b>however</b> báo ý trái: bằng chứng không hoàn toàn ủng hộ. (Bằng chứng thì lẫn lộn.)'),
      rd(P2, 'What happened after employees moved to an open office?', ['They talked less and emailed more.', 'They talked more and emailed less.', 'They stopped working.', 'They asked for more money.'], 0, 'talked to each other <b>less</b>. On the other hand, they sent <b>far more emails</b>.'),
      rd(P2, '“They built walls of their own” means workers:', ['repaired the office', 'moved to another company', 'found ways to keep their privacy', 'asked for private rooms'], 2, '<b>in other words</b> nói lại ý ngay trước: workers wanted to <b>protect their privacy</b>. (Tự tìm cách giữ sự riêng tư.)'),
      rd(P2, 'Why have some companies added quiet rooms?', ['Because rooms are cheap', 'Because most people need silence for hard tasks', 'Because staff send emails', 'Because supporters asked for them'], 1, 'most need silence for difficult tasks → companies have <b>consequently</b> added small quiet rooms.')
    ]),

    /* ================= NGHE ================= */
    S('Nghe và chép: câu có từ nối', 2, 'Bấm 🔊 Nghe (có thể nghe chậm), rồi chép lại nguyên câu.', [
      dict('Although it was late, we kept talking.', '<b>Although</b> + S + V. (Mặc dù đã muộn, chúng tôi vẫn nói chuyện tiếp.)'),
      dict('The game stopped because of the rain.', '<b>because of</b> + danh từ. (Trận đấu dừng lại vì mưa.)'),
      dict('However, nobody was hurt.', '<b>However,</b> + S + V. (Tuy nhiên, không ai bị thương.)'),
      dict('Despite the price, I bought it.', '<b>Despite</b> + danh từ. (Bất chấp giá tiền, tôi đã mua nó.)'),
      dict('As a result, the shop closed.', '<b>As a result,</b> + S + V. (Kết quả là cửa hàng đóng cửa.)'),
      dict('He was sick, so he went home.', 'Mệnh đề 1, <b>so</b> + kết quả. (Anh ấy ốm nên về nhà.)'),
      dict('In addition, the food is free.', '<b>In addition,</b> + S + V. (Thêm vào đó, đồ ăn miễn phí.)')
    ])
  ]);
})();
