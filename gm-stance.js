/* gm-stance.js (v138): chủ điểm Thể hiện vị trí của người viết (đại từ, trạng từ, động từ, tính từ): phần Hiểu sâu + bài tập đủ các dạng.
   Lý thuyết nằm ở pack_grammar_stance_lentrinh.json. Cần gmx2.js (window.GX).
   Câu bài tập viết mới, không lặp ví dụ của phần lý thuyết. */
(function () {
  window.GDEEP = window.GDEEP || {};
  window.GDEEP['gm-stance'] = {
    core: "Khi viết, bạn luôn trả lời ngầm ba câu hỏi: <b>ý này của ai</b> (tôi, chúng ta, người khác), <b>chắc tới mức nào</b> (chắc chắn, có lẽ), và <b>tôi thấy thế nào</b> (đồng ý, ngạc nhiên, vui). Bốn công cụ để trả lời là <b>đại từ, trạng từ, động từ, tính từ</b>.",
    memo: "<b>Của ai? Chắc không? Cảm thấy sao?</b> In my opinion = của tôi. According to = của người khác. Perhaps, may = chưa chắc. Certainly, It is clear that = rất chắc.",
    vn: [
      "“Theo tôi” không dịch từng chữ: ✘ <i>According to me, it is useful.</i> → ✔ <i><b>In my opinion,</b> it is useful.</i> (Theo tôi, nó hữu ích.)",
      "“Tôi đồng ý”: agree đã là động từ, không thêm am. ✘ <i>I am agree with you.</i> → ✔ <i>I <b>agree</b> with you.</i> (Tôi đồng ý với bạn.)",
      "“Theo quan điểm của tôi, tôi nghĩ rằng…” nghe bình thường trong tiếng Việt, nhưng tiếng Anh coi là thừa. Chọn một: <b>In my opinion,</b> hoặc <b>I think</b>.",
      "“Rõ ràng là…” không có chủ ngữ. Tiếng Anh bắt buộc có <b>It</b>: ✘ <i>Is clear that he is wrong.</i> → ✔ <i><b>It is</b> clear that he is wrong.</i> (Rõ ràng là anh ta sai.)",
      "“Có lẽ” đặt ở đâu trong tiếng Việt cũng được. Tiếng Anh: <b>Perhaps</b> đứng đầu câu, còn <b>probably</b> thường đứng giữa: <i>She is <b>probably</b> right.</i> (Cô ấy có lẽ đúng.)"
    ],
    steps: [
      "Hỏi trước: câu này là <b>ý của mình</b>, <b>ý người khác</b> hay <b>số liệu</b>?",
      "Ý của mình → <b>In my opinion, / I believe that / Personally, I…</b> Chọn <b>một</b> thôi.",
      "Ý người khác, số liệu → <b>According to + nguồn,</b>",
      "Hỏi tiếp: <b>chắc bao nhiêu</b>? Rất chắc → certainly, it is clear that. Chưa chắc → perhaps, may, seem, it is possible that.",
      "Câu nói về “mọi người”? Thêm <b>in general, many, some, may</b> để khỏi nói quá.",
      "Kiểm tra vị trí: nhận xét cả câu → <b>đầu câu + dấu phẩy</b>. probably, certainly, definitely → <b>sau will / be</b>, <b>trước động từ thường</b>.",
      "Đọc lại mở bài và kết bài: hai chỗ có <b>cùng một quan điểm</b> không?"
    ],
    pairs: [
      { a: ["In my opinion, the tax is unfair.", "Theo tôi, khoản thuế này không công bằng."], b: ["According to the report, the tax is unfair.", "Theo báo cáo, khoản thuế này không công bằng."], why: "<b>In my opinion</b> = ý của người viết. <b>According to</b> = ý của nguồn khác." },
      { a: ["We should drive less.", "Chúng ta nên lái xe ít hơn."], b: ["Commuters should drive less.", "Người đi làm hằng ngày nên lái xe ít hơn."], why: "<b>We</b> đặt người viết vào trong nhóm, nghe chủ quan. <b>Commuters</b> đứng ngoài nhìn vào, nghe khách quan." },
      { a: ["Coffee causes headaches.", "Cà phê gây đau đầu. (luôn luôn, với mọi người)"], b: ["Coffee may cause headaches.", "Cà phê có thể gây đau đầu. (với một số người, đôi khi)"], why: "Thêm <b>may</b> thì câu thận trọng, khó bị bắt bẻ. Nhớ: may + <b>cause</b>, không có s." },
      { a: ["Maybe she is at home.", "Có lẽ cô ấy ở nhà."], b: ["She may be at home.", "Cô ấy có thể đang ở nhà."], why: "<b>Maybe</b> là trạng từ, đứng đầu câu. <b>may be</b> là động từ, đứng sau chủ ngữ." },
      { a: ["It is likely that the team will lose.", "Có khả năng là đội sẽ thua."], b: ["The team is likely to lose.", "Đội có khả năng sẽ thua."], why: "Cùng nghĩa. It is likely <b>that + S + V</b>, hoặc S + be likely <b>to V</b>." }
    ],
    errs: [
      ["According to me, sport is important.", "In my opinion, sport is important.", "According to chỉ dùng cho <b>nguồn khác</b>, không dùng với me. (Theo tôi, thể thao quan trọng.)"],
      ["I am agree with this idea.", "I agree with this idea.", "<b>agree</b> là động từ thường, không cần am. (Tôi đồng ý với ý tưởng này.)"],
      ["In my opinion, I think zoos are useful.", "In my opinion, zoos are useful.", "Hai dấu hiệu quan điểm cho một ý → <b>bỏ một</b>. (Theo tôi, vườn thú có ích.)"],
      ["Definitely the law will change.", "The law will definitely change.", "definitely thường <b>không đứng đầu câu</b>. (Luật chắc chắn sẽ thay đổi.)"],
      ["Is likely that it will rain.", "It is likely that it will rain.", "Thiếu chủ ngữ giả <b>It</b>. (Có khả năng trời sẽ mưa.)"],
      ["This may leads to more accidents.", "This may lead to more accidents.", "may + <b>động từ nguyên mẫu</b>. (Điều này có thể dẫn tới nhiều tai nạn hơn.)"],
      ["Parents should listen to our children.", "Parents should listen to their children.", "Parents → <b>their</b>. Đừng đổi ngôi giữa câu. (Cha mẹ nên lắng nghe con của họ.)"],
      ["People seems happier here.", "People seem happier here.", "People là <b>số nhiều</b> → seem, không có s. (Mọi người ở đây có vẻ vui hơn.)"]
    ],
    quiz: [
      { q: "___ the graph, sales doubled in June.", o: ["In my opinion", "According to", "Personally", "Perhaps"], a: 1, why: "Nguồn tin là biểu đồ, phía sau là danh từ → <b>According to</b>. (Theo biểu đồ, doanh số tăng gấp đôi vào tháng Sáu.)" },
      { q: "I completely ___ with this view.", o: ["am agree", "agreeing", "am disagree", "disagree"], a: 3, why: "disagree là động từ thường → I <b>disagree</b>. (Tôi hoàn toàn không đồng ý với quan điểm này.)" },
      { q: "Which sentence is the most careful?", o: ["Fast food makes people ill.", "Fast food may make some people ill.", "Fast food definitely makes people ill.", "Fast food always makes people ill."], a: 1, why: "<b>may</b> và <b>some</b> giúp câu không khái quát quá mức. (Đồ ăn nhanh có thể làm một số người bị bệnh.)" },
      { q: "___ is clear that the lake needs protection.", o: ["It", "That", "There", "This view"], a: 0, why: "<b>It</b> + is + tính từ + that. (Rõ ràng là hồ cần được bảo vệ.)" },
      { q: "The new airport ___ next year.", o: ["definitely will opens", "definitely opening", "will definitely open", "will open definitely to"], a: 2, why: "definitely đứng <b>sau will</b>, trước động từ chính. (Sân bay mới chắc chắn sẽ mở cửa vào năm sau.)" }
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

  var P1 = 'Some people say that every child should learn to play a musical instrument at school. I completely agree with this view. Firstly, music teaches patience. Nobody can play a song well after one day, so children learn that practice brings results. Secondly, playing in a group may help shy students make friends. Of course, instruments are expensive, and small schools probably cannot buy one for every pupil. However, schools could share them. According to my old music teacher, ten guitars are enough for a hundred students. In conclusion, I believe that music lessons are good for all children, and schools should find a way to offer them.';
  var P2 = 'It is often claimed that robots will take all our jobs. In my view, this fear is too simple. It is clear that machines have already replaced some workers, particularly in factories. Evidently, tasks that repeat all day are the easiest to hand over. Other kinds of work, however, seem to be much safer. A nurse, for example, does more than give medicine; patients also need kindness, and a machine is unlikely to offer that. On the whole, technology appears to change jobs more often than it destroys them. Perhaps the real question is not whether robots will replace us, but whether we are ready to learn new skills.';

  G.add('gm-stance', [
    /* ================= ĐIỀN TỪ ================= */
    S('Điền đại từ cho hợp với nhóm người', 1, 'Điền một đại từ hoặc tính từ sở hữu: I, we, us, our, their hoặc them. Nhìn xem câu đang nói về nhóm nào.', [
      fill('____ would argue that art lessons are as useful as maths.', 'I', 'Nêu ý kiến của người viết → <b>I</b> would argue that. (Tôi cho rằng học mỹ thuật cũng hữu ích như học toán.)', ['Us', 'Our', 'Them']),
      fill('We should look after ____ parents when they grow old.', 'our', 'We → <b>our</b>. (Chúng ta nên chăm sóc cha mẹ mình khi họ già.)', ['us', 'we', 'them']),
      fill('Drivers should check ____ tyres before a long trip.', 'their', 'Drivers (họ) → <b>their</b>, giọng khách quan. (Tài xế nên kiểm tra lốp xe của họ trước chuyến đi dài.)', ['our', 'them', 'us']),
      fill('Is it cheaper for ____ to cook at home, or should we eat out?', 'us', 'Phía sau có we, và sau giới từ for dùng tân ngữ → <b>us</b>. (Chúng ta nấu ăn ở nhà thì rẻ hơn, hay nên ăn ngoài?)', ['we', 'our', 'them']),
      fill('Teachers need support, and the government should help ____.', 'them', 'Teachers → tân ngữ <b>them</b>. (Giáo viên cần hỗ trợ, và chính phủ nên giúp họ.)', ['theirs', 'their', 'they']),
      fill('If ____ waste less water, our rivers will recover.', 'we', 'our rivers → cùng nhóm <b>we</b>. (Nếu chúng ta lãng phí ít nước hơn, các con sông của chúng ta sẽ hồi phục.)', ['us', 'them', 'our'])
    ]),
    S('Điền từ còn thiếu trong cụm nêu quan điểm', 2, 'Mỗi chỗ trống thiếu đúng MỘT từ để tạo thành cụm cố định.', [
      fill('In my ____, museums should open at night.', ['opinion', 'view'], '<b>In my opinion</b> (hoặc In my view) = theo tôi. (Theo tôi, bảo tàng nên mở cửa buổi tối.)', ['think', 'belief that', 'agree']),
      fill('By and ____, the festival was a success.', 'large', '<b>by and large</b> = nhìn chung. (Nhìn chung, lễ hội đã thành công.)', ['big', 'general', 'whole']),
      fill('On the ____, guests were happy with the hotel.', 'whole', '<b>on the whole</b> = nhìn chung. (Nhìn chung, khách hài lòng với khách sạn.)', ['large', 'general', 'all']),
      fill('Broadly ____, there are two kinds of readers.', 'speaking', '<b>broadly speaking</b> = nói một cách khái quát. (Nói một cách khái quát, có hai kiểu người đọc.)', ['speak', 'spoken', 'saying']),
      fill('I agree with this idea to a great ____.', 'extent', '<b>to a great extent</b> = ở mức độ lớn. (Tôi đồng ý phần lớn với ý tưởng này.)', ['level of', 'whole', 'general']),
      fill('According ____ the weather forecast, a storm is coming.', 'to', '<b>according to</b> + nguồn tin. (Theo dự báo thời tiết, một cơn bão đang tới.)', ['with', 'from', 'of']),
      fill('In ____, older houses have thicker walls.', 'general', '<b>in general</b> = nói chung. (Nói chung, nhà cũ có tường dày hơn.)', ['whole', 'large', 'generally'])
    ]),
    /* ================= CHIA TỪ ================= */
    S('Chia động từ trong câu nêu quan điểm', 2, 'Chia dạng đúng của động từ trong ngoặc. Để ý: sau may, might là nguyên mẫu; seem, appear chia theo chủ ngữ.', [
      fill('Too much sugar may ____ (damage) your teeth.', 'damage', 'may + nguyên mẫu → <b>damage</b>. (Quá nhiều đường có thể làm hỏng răng bạn.)', ['damages', 'damaging', 'to damage']),
      fill('The plan ____ (seem) to work well at the moment.', 'seems', 'The plan số ít → <b>seems</b>. (Hiện giờ kế hoạch có vẻ hiệu quả.)', ['seem', 'seeming', 'to seem']),
      fill('Many students appear ____ (sleep) less during exams.', 'to sleep', 'appear + <b>to V</b>. (Nhiều học sinh có vẻ ngủ ít hơn trong kỳ thi.)', ['sleeping', 'slept', 'sleeps']),
      fill('House prices are likely ____ (fall) next year.', 'to fall', 'be likely + <b>to V</b>. (Giá nhà có khả năng giảm vào năm tới.)', ['falling', 'fall', 'fell']),
      fill('She was delighted ____ (receive) the prize.', 'to receive', 'delighted + <b>to V</b>. (Cô ấy rất vui khi nhận được giải thưởng.)', ['receive', 'received', 'receives']),
      fill('My uncle ____ (believe) that hard work always pays.', 'believes', 'My uncle số ít, sự thật ở hiện tại → <b>believes</b>. (Chú tôi tin rằng chăm chỉ luôn được đền đáp.)', ['believe', 'believing', 'to believe'])
    ]),
    S('Chia từ loại: tính từ hay trạng từ', 2, 'Điền dạng đúng của từ trong ngoặc. Nhận xét cả câu → trạng từ. Sau be → tính từ.', [
      fill('____ (surprising), the smallest shop made the most money.', 'Surprisingly', 'Nhận xét cả câu → trạng từ <b>Surprisingly</b>. (Đáng ngạc nhiên là cửa hàng nhỏ nhất kiếm được nhiều tiền nhất.)', ['Surprise', 'Surprised', 'Surprising']),
      fill('____ (fortunate), the fire was put out quickly.', 'Fortunately', 'Nhận xét cả câu → <b>Fortunately</b>. (May thay, đám cháy được dập tắt nhanh.)', ['Fortune', 'Fortunate', 'Unfortunate']),
      fill('It is ____ (clearly) that the bridge is not safe.', 'clear', 'It is + <b>tính từ</b> + that. (Rõ ràng là cây cầu không an toàn.)', ['clearly', 'clears', 'clearness']),
      fill('____ (personal), I would choose the train.', 'Personally', 'Đầu câu, trước dấu phẩy → trạng từ <b>Personally</b>. (Cá nhân tôi sẽ chọn tàu hỏa.)', ['Person', 'Personal', 'Personality']),
      fill('It is ____ (probably) that the match will be cancelled.', 'probable', 'It is + tính từ + that → <b>probable</b>. (Nhiều khả năng trận đấu sẽ bị hủy.)', ['probably', 'probability', 'problem']),
      fill('The children were ____ (delight) with the puppet show.', 'delighted', 'Cảm xúc của người, sau be → tính từ <b>delighted</b>. (Bọn trẻ rất thích buổi múa rối.)', ['delight', 'delights', 'delightedly'])
    ]),
    /* ================= ĐIỀN ĐOẠN ================= */
    S('Đọc và điền: có nên học trực tuyến', 2, 'Đoạn này viết theo văn phong bài luận. Chọn từ đúng cho từng chỗ trống.', [
      cz('Some people think that online lessons are better than real classrooms. {1}, I disagree with this view. It is {2} that online lessons save time, because students do not need to travel. However, they may {3} some learners feel lonely. {4} a recent survey, half of online students miss talking to their classmates. Young children {5} to need a teacher in the same room even more. {6} conclusion, I believe that real classrooms are still the best choice.', [
        ['Personally', 'Đi với I, nêu ý riêng → <b>Personally,</b>.', ['According to', 'Evidently to', 'Perhaps to']],
        [['clear', 'true', 'obvious', 'certain'], 'It is + tính từ + that, nêu điều chắc chắn → <b>clear</b>.', ['clearly', 'surely', 'agree']],
        ['make', 'may + nguyên mẫu → <b>make</b>.', ['makes', 'making', 'to make']],
        ['According to', 'Nguồn tin là a recent survey → <b>According to</b>.', ['In my opinion', 'In general', 'Personally']],
        [['seem', 'appear'], 'Chủ ngữ số nhiều, sau đó là to need → <b>seem</b>.', ['seems', 'may', 'believe']],
        ['In', '<b>In conclusion</b> = kết luận lại.', ['On', 'At', 'By']]
      ], 'Một số người nghĩ rằng các buổi học trực tuyến tốt hơn lớp học thật. Cá nhân tôi không đồng ý với quan điểm này. Rõ ràng là học trực tuyến tiết kiệm thời gian vì học sinh không phải đi lại. Tuy nhiên, nó có thể làm một số người học thấy cô đơn. Theo một khảo sát gần đây, một nửa học viên trực tuyến nhớ việc trò chuyện với bạn cùng lớp. Trẻ nhỏ có vẻ còn cần giáo viên ở cùng phòng hơn nữa. Kết luận lại, tôi tin rằng lớp học thật vẫn là lựa chọn tốt nhất.', 'Học trực tuyến hay lớp học thật')
    ]),
    S('Đọc và điền: du lịch và người dân địa phương', 3, 'Mỗi chỗ trống là một từ cho biết người viết chắc chắn tới mức nào hoặc ý đến từ đâu.', [
      cz('Tourism brings money to small islands, but not everybody is happy about it. On the {1}, hotel owners welcome visitors. {2}, they earn more when more people come. Fishermen, on the other hand, {3} that the beaches are too crowded. {4} to one old fisherman, there are fewer fish than before. It is {5} that boats are the cause, although nobody has proved it yet. In my {6}, the island should limit the number of visitors each day.', [
        ['whole', '<b>On the whole</b> = nhìn chung.', ['large', 'general', 'great']],
        [['Naturally', 'Obviously', 'Clearly'], 'Điều dễ hiểu, ai cũng đoán được → <b>Naturally,</b> (đương nhiên).', ['Surprisingly', 'Unfortunately', 'Personally']],
        [['believe', 'think', 'feel', 'say'], 'Phía sau là that + S + V, nêu ý của người dân → <b>believe</b>.', ['agree with', 'seem', 'according']],
        ['According', '<b>According to</b> + người.', ['Apparently', 'Personally', 'Evidently']],
        ['possible', 'Chưa ai chứng minh → mới chỉ là <b>possible</b> (có thể).', ['clear', 'certain', 'possibly']],
        [['opinion', 'view'], '<b>In my opinion</b> (In my view) = theo tôi.', ['think', 'belief that', 'idea of']]
      ], 'Du lịch mang tiền tới các đảo nhỏ, nhưng không phải ai cũng vui. Nhìn chung, các chủ khách sạn chào đón du khách. Đương nhiên, họ kiếm được nhiều hơn khi có nhiều người đến hơn. Mặt khác, ngư dân tin rằng bãi biển quá đông. Theo một ngư dân già, cá ít hơn trước. Có thể tàu thuyền là nguyên nhân, dù chưa ai chứng minh được. Theo tôi, hòn đảo nên giới hạn số khách mỗi ngày.', 'Du lịch trên đảo nhỏ')
    ]),
    /* ================= TRẮC NGHIỆM ================= */
    S('Chọn đáp án: cụm từ nêu thái độ và quan điểm', 1, 'Chọn đáp án hợp nghĩa nhất với cả câu.', [
      mcq('The car hit a tree. ___, the driver was not hurt.', ['Unfortunately', 'Fortunately', 'According to', 'In my opinion'], 1, 'Tài xế không bị thương là điều may → <b>Fortunately</b>. (Chiếc xe đâm vào cây. May thay, tài xế không bị thương.)'),
      mcq('___ the map, the lake is two kilometres away.', ['In my view', 'Personally', 'According to', 'Apparently'], 2, 'Nguồn tin là the map (danh từ) → <b>According to</b>. (Theo bản đồ, hồ cách đây hai cây số.)'),
      mcq('___, I don’t like horror films.', ['Personally', 'Evidently to', 'According to', 'By and large of'], 0, 'Nêu sở thích riêng, đi với I → <b>Personally</b>. (Cá nhân tôi không thích phim kinh dị.)'),
      mcq('He trained for only a week. ___, he won the race.', ['Naturally', 'In general', 'By and large', 'Surprisingly'], 3, 'Tập có một tuần mà thắng là điều bất ngờ → <b>Surprisingly</b>. (Anh ấy chỉ tập một tuần. Đáng ngạc nhiên là anh ấy thắng cuộc đua.)'),
      mcq('“Your sister is a doctor, isn’t she?” “___, she’s a dentist.”', ['Luckily', 'Actually', 'Overall', 'Perhaps'], 1, 'Sửa lại điều người khác vừa nói → <b>Actually</b>. (“Chị bạn là bác sĩ nhỉ?” “Thật ra chị ấy là nha sĩ.”)'),
      mcq('There are a few problems, but ___ the new system works well.', ['according to', 'surprisingly that', 'on the whole', 'frankly of'], 2, 'Cân nhắc rồi khái quát lại → <b>on the whole</b>. (Có vài vấn đề, nhưng nhìn chung hệ thống mới hoạt động tốt.)')
    ]),
    S('Chọn đáp án: chắc chắn tới mức nào', 2, 'Đọc kỹ dấu hiệu trong câu rồi chọn mức chắc chắn phù hợp.', [
      mcq('I have no proof, but ___ the cat broke the vase.', ['certainly', 'perhaps', 'definitely', 'clearly'], 1, 'Không có bằng chứng → chưa chắc → <b>perhaps</b>. (Tôi không có bằng chứng, nhưng có lẽ con mèo làm vỡ lọ hoa.)'),
      mcq('She has won every match this year, so she will ___ be chosen for the team.', ['hardly', 'never', 'almost', 'certainly'], 3, 'Thắng mọi trận → rất chắc → <b>certainly</b>. (Cô ấy thắng mọi trận năm nay nên chắc chắn sẽ được chọn vào đội.)'),
      mcq('The windows are dark and the gate is locked. They ___ be away.', ['must', 'can to', 'seem', 'are likely'], 0, 'Suy ra từ dấu hiệu → <b>must</b> be. (Cửa sổ tối và cổng khóa. Chắc hẳn họ đi vắng.)'),
      mcq('Which one shows the LEAST certainty?', ['It is clear that he will win.', 'He will definitely win.', 'It is possible that he will win.', 'He will certainly win.'], 2, '<b>possible</b> chỉ là “có thể”. Ba câu còn lại đều rất chắc. (Có thể anh ấy sẽ thắng.)'),
      mcq('The sky is clear, so it is ___ that it will rain this afternoon.', ['likely', 'unlikely', 'clear', 'probable'], 1, 'Trời quang → ít khả năng mưa → <b>unlikely</b>. (Trời quang nên ít có khả năng chiều nay mưa.)'),
      mcq('He bought a ticket yesterday, so he is ___ going to the concert.', ['surprisingly', 'according to', 'presumably', 'maybe not to'], 2, 'Suy đoán có lý do → <b>presumably</b>. (Hôm qua anh ấy mua vé, vậy chắc là anh ấy sẽ đi xem hòa nhạc.)')
    ]),
    S('Chọn đáp án: vị trí của trạng từ', 2, 'Chọn câu đặt trạng từ đúng chỗ.', [
      mcq('Câu nào đúng?', ['Definitely this road needs more lights.', 'This road definitely needs more lights.', 'This road needs more definitely lights.', 'This definitely road needs more lights.'], 1, 'definitely đứng <b>trước động từ chính</b>, không đứng đầu câu. (Con đường này chắc chắn cần thêm đèn.)'),
      mcq('Câu nào đúng?', ['The shop will probably close soon.', 'The shop probably will closes soon.', 'The shop will close probably to soon.', 'The probably shop will close soon.'], 0, 'probably đứng <b>sau will</b>, trước close. (Cửa hàng có lẽ sẽ sớm đóng cửa.)'),
      mcq('Câu nào đúng?', ['It the best probably is answer.', 'It probably the best answer is.', 'It is the probably best of answer.', 'It is probably the best answer.'], 3, 'probably đứng <b>sau be</b>. (Đó có lẽ là câu trả lời tốt nhất.)'),
      mcq('Câu nào đúng?', ['They won’t come probably to.', 'They will come not probably.', 'They probably won’t come.', 'They won’t to probably come.'], 2, 'probably đứng <b>trước won’t</b>. (Họ có lẽ sẽ không đến.)'),
      mcq('Câu nào đúng?', ['Nobody noticed interestingly the mistake.', 'Nobody interestingly the mistake noticed.', 'Interestingly, nobody noticed the mistake.', 'Noticed nobody the mistake, interestingly.'], 2, 'Trạng từ nhận xét cả câu đứng <b>đầu câu</b>, có dấu phẩy, không chen giữa động từ và tân ngữ. (Thú vị là không ai nhận ra lỗi.)')
    ]),
    S('Chọn đáp án: câu nào hợp với bài luận', 2, 'Chọn cách viết hợp với IELTS Writing Task 2: rõ quan điểm, không thừa, không nói quá.', [
      mcq('Câu nào nêu quan điểm tốt nhất ở mở bài?', ['I would argue that public transport should be free.', 'According to me, public transport should be free.', 'In my opinion, I think public transport should be free.', 'Frankly, just make the buses free!'], 0, '<b>I would argue that</b> rõ ràng và trang trọng. According to me sai; In my opinion + I think bị thừa; câu cuối là văn nói. (Tôi cho rằng giao thông công cộng nên miễn phí.)'),
      mcq('Câu nào tránh được khái quát quá mức?', ['Teenagers are lazy.', 'All teenagers are lazy.', 'Some teenagers may seem lazy.', 'Teenagers are always lazy.'], 2, '<b>Some</b>, <b>may</b>, <b>seem</b> giúp nói giảm. (Một số thiếu niên có thể có vẻ lười.)'),
      mcq('Câu nào nghe khách quan nhất?', ['We should teach our kids to swim.', 'You should teach your kids to swim.', 'I want my kids to swim.', 'Parents should teach their children to swim.'], 3, 'Gọi tên nhóm <b>Parents… their</b>, người viết đứng ngoài. (Cha mẹ nên dạy con họ bơi.)'),
      mcq('Mở bài viết “I completely agree with this view.” Kết bài nào giữ đúng quan điểm?', ['In conclusion, both sides are equally right.', 'In conclusion, I strongly support this idea.', 'In conclusion, I am not sure about this.', 'In conclusion, this idea is wrong.'], 1, 'Hoàn toàn đồng ý → kết bài vẫn <b>ủng hộ</b>. (Kết luận lại, tôi rất ủng hộ ý tưởng này.)'),
      mcq('Câu nào thay “Maybe kids get bored” trong bài luận?', ['Kids get bored, I guess.', 'Maybe kids, like, get bored.', 'Perhaps children become bored.', 'Actually kids get bored, you know.'], 2, '<b>Perhaps</b> và <b>children</b> trang trọng hơn maybe và kids. (Có lẽ trẻ em thấy chán.)')
    ]),
    /* ================= NỐI ================= */
    S('Nối từ với ý nghĩa', 1, 'Chọn ở cột phải ý khớp với từng từ bên trái.', [
      match('Từ này cho biết điều gì?', ['personally', 'according to', 'on the whole', 'perhaps', 'certainly'], ['ý riêng của người viết', 'nguồn của thông tin', 'khái quát một vấn đề', 'chưa chắc chắn', 'rất chắc chắn'], 'personally = cá nhân tôi, according to = theo, on the whole = nhìn chung, perhaps = có lẽ, certainly = chắc chắn.'),
      match('Nối từ với nghĩa tiếng Việt:', ['frankly', 'naturally', 'fortunately', 'apparently', 'interestingly'], ['nói thẳng ra', 'đương nhiên', 'may thay', 'nghe nói là', 'điều thú vị là'], 'Năm từ này đều nhận xét cả câu, hay đứng đầu câu và có dấu phẩy.'),
      match('Nối từ với loại từ:', ['seem', 'likely', 'presumably', 'us'], ['động từ', 'tính từ', 'trạng từ', 'đại từ'], 'likely có đuôi -ly nhưng là <b>tính từ</b>. (seem = có vẻ, likely = có khả năng, presumably = chắc là, us = chúng ta)')
    ]),
    S('Nối hai nửa câu', 2, 'Chọn nửa sau phù hợp cả về nghĩa lẫn ngữ pháp.', [
      match('Nối hai nửa câu:', ['According to', 'In my opinion,', 'I completely agree', 'It is likely'], ['the radio, the road is closed.', 'the road should be closed.', 'with closing the road.', 'that the road will be closed.'], 'Theo đài phát thanh, đường bị đóng. / Theo tôi, nên đóng con đường. / Tôi hoàn toàn đồng ý với việc đóng đường. / Có khả năng là đường sẽ bị đóng.'),
      match('Nối hai nửa câu:', ['Our guests were delighted', 'The guide seems', 'The guests may', 'We can see'], ['with their rooms.', 'to know every street.', 'arrive late tonight.', 'that guests like the view.'], 'Khách của chúng tôi rất hài lòng với phòng. / Hướng dẫn viên có vẻ biết mọi con phố. / Khách có thể đến muộn tối nay. / Ta có thể thấy khách thích khung cảnh.'),
      match('Nối câu trước với câu sau:', ['The dog ran into the road.', 'He never studies.', '“It’s Monday today.”', 'I read both reports.'], ['Luckily, the bus stopped in time.', 'Naturally, his marks are low.', '“Actually, it’s Tuesday.”', 'In my view, the second is better.'], 'Con chó chạy ra đường. May mắn là xe buýt dừng kịp. / Nó không bao giờ học. Đương nhiên điểm của nó thấp. / “Hôm nay là thứ Hai.” “Thật ra là thứ Ba.” / Tôi đọc cả hai báo cáo. Theo tôi, bản thứ hai tốt hơn.')
    ]),
    /* ================= SẮP XẾP ================= */
    S('Sắp xếp thành câu nêu quan điểm', 1, 'Sắp xếp các từ đã cho thành câu hoàn chỉnh.', [
      order('I believe that every voice matters.', 'Tôi tin rằng tiếng nói nào cũng quan trọng.', '<b>I believe that</b> + S + V.'),
      order('In my view, this rule is unfair.', 'Theo tôi, quy định này không công bằng.', '<b>In my view,</b> + S + V.'),
      order('Personally, I prefer living in a village.', 'Cá nhân tôi thích sống ở làng quê hơn.', '<b>Personally, I</b> + V.'),
      order('I completely disagree with this statement.', 'Tôi hoàn toàn không đồng ý với nhận định này.', 'disagree <b>with</b> + ý kiến.'),
      order('According to the poster, entry is free.', 'Theo tấm áp phích, vào cửa miễn phí.', '<b>According to</b> + nguồn, + S + V.'),
      order('We can see that demand is growing.', 'Ta có thể thấy nhu cầu đang tăng.', '<b>We can see that</b> + S + V.')
    ]),
    S('Sắp xếp thành câu có mức độ chắc chắn', 2, 'Để ý vị trí của trạng từ và cấu trúc It is … that.', [
      order('It is likely that the factory will close.', 'Có khả năng là nhà máy sẽ đóng cửa.', '<b>It is likely that</b> + S + V.'),
      order('The weather will probably improve tomorrow.', 'Thời tiết ngày mai có lẽ sẽ khá hơn.', 'probably đứng giữa <b>will</b> và <b>improve</b>.'),
      order('Older people seem to sleep less.', 'Người lớn tuổi có vẻ ngủ ít hơn.', 'seem + <b>to V</b>.'),
      order('This is possibly her finest novel.', 'Đây có lẽ là cuốn tiểu thuyết hay nhất của cô ấy.', 'possibly đứng <b>sau is</b>.'),
      order('Small changes may have large effects.', 'Thay đổi nhỏ có thể tạo ra tác động lớn.', 'may + <b>nguyên mẫu</b>.'),
      order('It is clear that they need help.', 'Rõ ràng là họ cần giúp đỡ.', '<b>It is clear that</b> + S + V.')
    ]),
    /* ================= SỬA LỖI ================= */
    S('Sửa lỗi sai: cụm từ nêu quan điểm', 1, 'Mỗi câu có một phần gạch chân bị sai. Sửa lại phần đó cho đúng.', [
      fx('', 'According to me', ', children need more free time.', ['In my opinion', 'In my view'], 'Ý của mình → <b>In my opinion</b>. (Theo tôi, trẻ em cần nhiều thời gian rảnh hơn.)', ['According to my', 'In my think']),
      fx('I', 'am agree', 'with the second speaker.', 'agree', 'agree là động từ thường → <b>I agree</b>. (Tôi đồng ý với người nói thứ hai.)', ['agreeing', 'am agreed']),
      fx('I completely', 'disagree to', 'this opinion.', 'disagree with', 'disagree <b>with</b> + ý kiến. (Tôi hoàn toàn không đồng ý với ý kiến này.)', ['disagree on', 'disagree about']),
      fx('', 'In the whole', ', the trip was fun.', 'On the whole', '<b>On</b> the whole = nhìn chung. (Nhìn chung, chuyến đi vui.)', ['At the whole', 'By the whole']),
      fx('', 'According with', 'the teacher, the test is easy.', 'According to', 'According <b>to</b> + nguồn. (Theo thầy cô, bài kiểm tra dễ.)', ['According from', 'According by']),
      fx('', 'By and big', ', people like the new logo.', 'By and large', 'Cụm cố định <b>By and large</b>. (Nhìn chung, mọi người thích logo mới.)', ['By and general', 'By and whole'])
    ]),
    S('Sửa lỗi sai: động từ và tính từ', 2, 'Mỗi câu có một phần gạch chân bị sai. Sửa lại phần đó cho đúng.', [
      fx('This law may', 'helps', 'poor families.', 'help', 'may + <b>nguyên mẫu</b>. (Luật này có thể giúp các gia đình nghèo.)', ['helping', 'to help']),
      fx('City life', 'seem', 'to be stressful.', 'seems', 'City life số ít → <b>seems</b>. (Cuộc sống thành phố có vẻ căng thẳng.)', ['seeming', 'to seem']),
      fx('', 'Is clear', 'that the water is dirty.', ['It is clear', "It's clear"], 'Cần chủ ngữ giả <b>It</b>. (Rõ ràng là nước bẩn.)', ['That is clear', 'There is clear']),
      fx('It is', 'possibly', 'that she forgot.', 'possible', 'It is + <b>tính từ</b> + that. (Có thể cô ấy đã quên.)', ['possibility', 'possibles']),
      fx('More shops are likely', 'closing', 'this winter.', 'to close', 'be likely + <b>to V</b>. (Nhiều cửa hàng có khả năng sẽ đóng cửa mùa đông này.)', ['close', 'closed']),
      fx('We were', 'delight', 'with the service.', 'delighted', 'Sau be cần tính từ <b>delighted</b>. (Chúng tôi rất hài lòng với dịch vụ.)', ['delights', 'delightedly'])
    ]),
    S('Sửa lỗi sai: đại từ và trạng từ', 2, 'Mỗi câu có một phần gạch chân bị sai. Sửa lại phần đó cho đúng.', [
      fx('Workers should learn', 'our', 'rights so that they can protect themselves.', 'their', 'Workers, they → <b>their</b>. (Người lao động nên tìm hiểu quyền của họ để tự bảo vệ mình.)', ['them', 'us']),
      fx('We must protect', 'their', 'planet before it is too late for us.', 'our', 'We, us → <b>our</b>. (Chúng ta phải bảo vệ hành tinh của mình trước khi quá muộn.)', ['ours', 'them']),
      fx('', 'May be', 'the train is late again.', ['Maybe', 'Perhaps'], 'Trạng từ viết liền: <b>Maybe</b>. (Có lẽ tàu lại trễ.)', ['May to be', 'Mays be']),
      fx('', 'Unfortunate', ', the library has closed.', 'Unfortunately', 'Nhận xét cả câu → trạng từ <b>Unfortunately</b>. (Đáng tiếc là thư viện đã đóng cửa.)', ['Unfortune', 'Unfortunates']),
      fx('', 'Personal', ', I feel that the film is too long.', 'Personally', 'Đứng trước dấu phẩy, nhận xét cả câu → <b>Personally</b>. (Cá nhân tôi thấy phim quá dài.)', ['Person', 'Personality']),
      fx('The answer is', 'probable', 'in chapter two.', 'probably', 'Sau is, đứng giữa câu để nói mức chắc chắn → trạng từ <b>probably</b>. (Câu trả lời có lẽ nằm ở chương hai.)', ['probability', 'probables'])
    ]),
    /* ================= VIẾT LẠI ================= */
    S('Viết lại câu: dùng It is … that và be likely to', 2, 'Viết lại câu sao cho nghĩa không đổi, dùng từ cho sẵn.', [
      rew('Clearly, the team needs a new coach.', 'It is clear', ['It is clear that the team needs a new coach.', 'It is clear the team needs a new coach.'], 'Clearly → <b>It is clear that</b>. (Rõ ràng là đội cần huấn luyện viên mới.)'),
      rew('The concert will probably sell out.', 'It is likely', ['It is likely that the concert will sell out.', 'It is likely the concert will sell out.'], 'probably → <b>It is likely that</b>. (Có khả năng buổi hòa nhạc sẽ bán hết vé.)'),
      rew('It is likely that oil prices will rise.', 'Oil prices', ['Oil prices are likely to rise.', 'Oil prices will likely rise.', 'Oil prices will probably rise.'], 'S + <b>be likely to V</b>. (Giá dầu có khả năng sẽ tăng.)'),
      rew('Perhaps the figures are wrong.', 'It is possible', ['It is possible that the figures are wrong.', 'It is possible the figures are wrong.'], 'Perhaps → <b>It is possible that</b>. (Có thể các con số bị sai.)'),
      rew('It is likely that young people will leave the village.', 'Young people', ['Young people are likely to leave the village.', 'Young people will likely leave the village.', 'Young people will probably leave the village.'], 'S + <b>be likely to V</b>. (Người trẻ có khả năng sẽ rời làng.)')
    ]),
    S('Viết lại câu: nói giảm cho khỏi quá lời', 2, 'Thêm từ cho sẵn để câu thận trọng hơn. Giữ nguyên các từ khác.', [
      rew('Long meetings waste time.', 'may', ['Long meetings may waste time.'], 'may + <b>waste</b>. (Họp dài có thể lãng phí thời gian.)'),
      rew('This medicine causes sleepiness.', 'might', ['This medicine might cause sleepiness.'], 'might + <b>cause</b>, bỏ s. (Thuốc này có thể gây buồn ngủ.)'),
      rew('Young people are more creative.', 'seem', ['Young people seem to be more creative.', 'Young people seem more creative.'], 'are → <b>seem to be</b>. (Người trẻ có vẻ sáng tạo hơn.)'),
      rew('The new road reduces traffic.', 'appears', ['The new road appears to reduce traffic.', 'It appears that the new road reduces traffic.', 'It appears the new road reduces traffic.'], 'appears <b>to reduce</b>. (Con đường mới có vẻ làm giảm xe cộ.)'),
      rew('Stress makes people ill.', 'can', ['Stress can make people ill.'], 'can + <b>make</b>. (Căng thẳng có thể làm người ta bị bệnh.)')
    ]),
    S('Viết lại câu: nói rõ ý của ai', 3, 'Viết lại câu, bắt đầu bằng từ cho sẵn.', [
      rew('The doctor says that walking is enough.', 'According to', ['According to the doctor, walking is enough.'], 'X says that → <b>According to X,</b>. (Theo bác sĩ, đi bộ là đủ.)'),
      rew('The chart shows that exports fell in March.', 'According to', ['According to the chart, exports fell in March.'], 'The chart shows that → <b>According to the chart,</b>. (Theo biểu đồ, xuất khẩu giảm trong tháng Ba.)'),
      rew('I think that uniforms are useful.', 'In my opinion', ['In my opinion, uniforms are useful.'], 'Bỏ I think, chỉ giữ <b>một</b> dấu hiệu. (Theo tôi, đồng phục có ích.)'),
      rew('In my opinion, the fee is too high.', 'I believe', ['I believe that the fee is too high.', 'I believe the fee is too high.'], 'In my opinion, → <b>I believe that</b>. (Tôi tin rằng mức phí quá cao.)'),
      rew('We should respect our teachers.', 'Students', ['Students should respect their teachers.'], 'We → Students thì <b>our → their</b>, câu khách quan hơn. (Học sinh nên tôn trọng giáo viên của họ.)')
    ]),
    /* ================= GỘP CÂU ================= */
    S('Gộp hai câu thành một câu nêu quan điểm', 2, 'Gộp hai câu ngắn thành một câu hoàn chỉnh, dùng từ trong ngoặc kép.', [
      comb('It is clear that', ['The old roof is dangerous.', 'This is clear.'], ['It is clear that the old roof is dangerous.', 'It is clear the old roof is dangerous.'], '<b>It is clear that</b> + S + V. (Rõ ràng là mái nhà cũ nguy hiểm.)'),
      comb('I believe that', ['Libraries help poor students.', 'I believe this.'], ['I believe that libraries help poor students.', 'I believe libraries help poor students.'], '<b>I believe that</b> + S + V. (Tôi tin rằng thư viện giúp học sinh nghèo.)'),
      comb('According to', ['The roads are safer now.', 'The police say this.'], ['According to the police, the roads are safer now.', 'The roads are safer now, according to the police.', 'According to the police, the roads are now safer.'], '<b>According to</b> + nguồn tin. (Theo cảnh sát, đường sá giờ an toàn hơn.)'),
      comb('It is possible that', ['The letter was lost.', 'This is possible.'], ['It is possible that the letter was lost.', 'It is possible the letter was lost.'], '<b>It is possible that</b> + S + V. (Có thể lá thư đã bị thất lạc.)'),
      comb('Surprisingly', ['Nobody complained.', 'This was surprising.'], ['Surprisingly, nobody complained.', 'Nobody complained, surprisingly.'], 'surprising → <b>Surprisingly,</b> đứng đầu câu. (Đáng ngạc nhiên là không ai phàn nàn.)')
    ]),
    /* ================= TỰ VIẾT ================= */
    S('Viết câu tiếng Anh theo nghĩa tiếng Việt', 3, 'Viết câu tiếng Anh, bắt đầu bằng từ trong ngoặc.', [
      short('Theo tôi, tiếng Anh dễ. (In my opinion)', ['In my opinion, English is easy.'], '<b>In my opinion,</b> + S + V, không thêm I think.'),
      short('Cá nhân tôi thích cà phê. (Personally)', ['Personally, I like coffee.', 'Personally, I love coffee.', 'Personally, I prefer coffee.'], '<b>Personally, I</b> + V.'),
      short('Tôi hoàn toàn đồng ý với quan điểm này. (I)', ['I completely agree with this view.', 'I totally agree with this view.', 'I completely agree with this opinion.', 'I totally agree with this opinion.', 'I fully agree with this view.', 'I entirely agree with this view.', 'I completely agree with this point of view.', 'I strongly agree with this view.', 'I fully agree with this opinion.', 'I entirely agree with this opinion.'], 'agree <b>with</b> + ý kiến, không có am.'),
      short('Có khả năng là trời sẽ mưa. (It)', ['It is likely that it will rain.', "It's likely that it will rain.", 'It is likely to rain.', "It's likely to rain.", 'It is likely it will rain.', 'It is probable that it will rain.', 'It is possible that it will rain.', 'It will probably rain.'], '<b>It is likely that</b> + S + V.'),
      short('Rõ ràng là cô ấy đang mệt. (It)', ['It is clear that she is tired.', "It's clear that she is tired.", "It is clear that she's tired.", "It's clear that she's tired.", 'It is obvious that she is tired.', 'It is clear she is tired.'], '<b>It is clear that</b> + S + V, không bỏ It.')
    ]),
    /* ================= ĐỌC HIỂU ================= */
    S('Đọc hiểu: học nhạc ở trường', 2, 'Đọc đoạn văn rồi chọn đáp án đúng.', [
      rd(P1, 'What is the writer’s position?', ['Music lessons are a waste of time.', 'Every child should learn an instrument.', 'Only rich schools should teach music.', 'The writer does not give an opinion.'], 1, '<b>I completely agree with this view.</b> Quan điểm là mọi trẻ nên học một nhạc cụ.'),
      rd(P1, 'In “playing in a group may help shy students”, the word “may” shows that the writer:', ['is describing a rule', 'gives permission', 'disagrees with the idea', 'is careful not to claim too much'], 3, '<b>may</b> = có thể. Người viết nói giảm, không khẳng định với mọi học sinh. (Chơi trong nhóm có thể giúp học sinh nhút nhát.)'),
      rd(P1, 'Whose idea is it that ten guitars are enough?', ['The writer’s old music teacher’s', 'The government’s', 'A shy student’s', 'All schools’'], 0, '<b>According to my old music teacher</b> → ý của thầy cô dạy nhạc cũ.'),
      rd(P1, 'Which phrase repeats the writer’s opinion at the end?', ['Of course', 'According to', 'In conclusion, I believe that', 'Secondly'], 2, 'Kết bài nhắc lại vị trí: <b>In conclusion, I believe that…</b> (Kết luận lại, tôi tin rằng…)')
    ]),
    S('Đọc hiểu: robot và việc làm', 3, 'Đọc đoạn văn rồi chọn đáp án đúng.', [
      rd(P2, 'What does the writer think about the claim in the first sentence?', ['It is completely right.', 'It is too simple.', 'It is funny.', 'It is new.'], 1, '<b>In my view, this fear is too simple.</b> (Theo tôi, nỗi sợ này quá đơn giản.)'),
      rd(P2, 'Which statement is the writer most certain about?', ['Technology changes jobs more than it destroys them.', 'Other kinds of work are safer.', 'Machines have replaced some workers.', 'People are ready to learn new skills.'], 2, '<b>It is clear that</b> machines have already replaced some workers → mức chắc chắn cao nhất. Các ý khác dùng appears, seem, Perhaps.'),
      rd(P2, '“A machine is unlikely to offer that” means that a machine:', ['will certainly offer kindness', 'probably cannot offer kindness', 'has already offered kindness', 'must offer kindness'], 1, '<b>unlikely to</b> = ít có khả năng. (Máy móc ít có khả năng mang lại sự tử tế.)'),
      rd(P2, 'By writing “replace us” and “we are ready”, the writer:', ['puts himself or herself in the same group as the reader', 'talks only about nurses', 'quotes another writer', 'speaks about robots'], 0, '<b>us, we</b> đặt người viết cùng nhóm với người đọc. (chúng ta)')
    ]),
    /* ================= NGHE CHÉP ================= */
    S('Nghe và chép: câu nêu quan điểm', 2, 'Bấm 🔊 Nghe (có thể nghe chậm), rồi chép lại nguyên câu.', [
      dict('In my opinion, the price is fair.', '<b>In my opinion,</b> + S + V. (Theo tôi, giá đó hợp lý.)'),
      dict('Personally, I agree with the mayor.', '<b>Personally, I</b> agree with. (Cá nhân tôi đồng ý với thị trưởng.)'),
      dict('It is likely that they will win.', '<b>It is likely that</b> + S + V. (Có khả năng họ sẽ thắng.)', ['It is likely that they’ll win.']),
      dict('This will probably take a long time.', 'probably đứng <b>sau will</b>. (Việc này có lẽ sẽ mất nhiều thời gian.)'),
      dict('People seem to be happier here.', 'seem + <b>to be</b>. (Mọi người ở đây có vẻ vui hơn.)'),
      dict('According to the news, the storm is over.', '<b>According to</b> + nguồn. (Theo tin tức, cơn bão đã qua.)')
    ])
  ]);
})();
