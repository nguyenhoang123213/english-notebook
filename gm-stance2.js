/* gm-stance2.js (v139): bài tập thêm cho chủ điểm Thể hiện vị trí của người viết, để mỗi dạng có ít nhất 5 bài và phủ hết lý thuyết.
   Nạp SAU gm-stance.js và gm-linking2.js (cần GX.H). Trong m() và rd(), đáp án đúng luôn viết ĐẦU TIÊN. */
(function () {
  var G = window.GX; if (!G || !G.H) return; var H = G.H;
  var S = H.S, match = H.match, d = H.dict, f = H.f, x = H.x, m = H.m, cz = H.cz, r = H.r, c = H.c, o = H.o, s = H.s, rd = H.rd;
  var FX = 'Mỗi câu có một phần gạch chân bị sai. Sửa lại phần đó cho đúng.', ORD = 'Sắp xếp các từ đã cho thành câu hoàn chỉnh.', GOP = 'Gộp hai câu ngắn thành một câu hoàn chỉnh, dùng từ trong ngoặc kép.', VIET = 'Viết câu tiếng Anh theo nghĩa tiếng Việt, dùng các từ gợi ý trong ngoặc.', NGHE = 'Bấm 🔊 Nghe (có thể nghe chậm), rồi chép lại nguyên câu.', DOC = 'Đọc đoạn văn rồi chọn đáp án đúng.';

  var P1 = 'Should zoos be closed? Many people feel that keeping wild animals behind bars is cruel. I partly agree with them. Small zoos often seem dirty and crowded, and it is clear that the animals there suffer. However, I do not think that every zoo is the same. According to a recent report, twelve kinds of animal have been saved by large zoos since 1990. Without these places, some of them would probably have disappeared. Children may also learn to care about nature when they see a real elephant. On the whole, I would argue that bad zoos should close, but good ones deserve our support.';
  var P2 = 'The table shows how people in one town travelled to work in 2000 and 2020. Overall, we can see that cycling became much more popular. In 2000, only four per cent of workers cycled. Surprisingly, this figure reached thirty per cent twenty years later. Car use fell, presumably because parking became expensive. According to the table, the number of bus passengers hardly changed. It is possible that new bicycle lanes caused the change, although the table does not give any reasons.';
  var P3 = 'Dear Editor, I was delighted to read your article about our old cinema. Personally, I have loved that building since I was a boy. Unfortunately, the council seems to think that it is only a problem. Apparently, they want to replace it with a car park. Frankly, this is a terrible idea. We do not need more cars in the centre; we need places where people can meet. It is likely that many readers feel the same. Perhaps we should all go to the meeting on Friday and tell them.';

  G.add('gm-stance', [
    /* ===== ĐIỀN TỪ ===== */
    S('Điền trạng từ chỉ thái độ', 2, 'Ôn mục 3.1. Điền fortunately, unfortunately, surprisingly, naturally, frankly, actually, personally.', [
      f('The bag was left on the train. ____, somebody handed it in.', ['Fortunately', 'Luckily'], 'Có người trả lại là điều may → <b>Fortunately</b>. (Cái túi bị bỏ quên trên tàu. May thay, có người đem nộp.)', ['Unfortunately', 'Personally', 'Frankly']),
      f('We planned a picnic. ____, it rained all day.', 'Unfortunately', 'Mưa cả ngày là điều không may → <b>Unfortunately</b>. (Chúng tôi định đi dã ngoại. Đáng tiếc là trời mưa cả ngày.)', ['Fortunately', 'Luckily', 'Personally']),
      f('He is only six. ____, he can play the piano better than his teacher.', ['Surprisingly', 'Interestingly', 'Amazingly'], 'Điều không ngờ tới → <b>Surprisingly</b>. (Cậu bé mới sáu tuổi. Đáng ngạc nhiên là cậu chơi đàn hay hơn cô giáo.)', ['Naturally', 'Unfortunately', 'Personally']),
      f('She lived in Spain for ten years. ____, her Spanish is excellent.', 'Naturally', 'Điều dễ hiểu, hợp lẽ → <b>Naturally</b>. (Cô ấy sống ở Tây Ban Nha mười năm. Đương nhiên tiếng Tây Ban Nha của cô rất giỏi.)', ['Surprisingly', 'Unfortunately', 'Frankly']),
      f('“Are you from Hanoi?” “____, I’m from Hue.”', 'Actually', 'Sửa lại điều người kia nghĩ → <b>Actually</b>. (“Bạn là người Hà Nội à?” “Thật ra tôi là người Huế.”)', ['Naturally', 'Overall', 'Luckily']),
      f('____, I would never live on the twentieth floor.', 'Personally', 'Ý riêng, đi với I → <b>Personally</b>. (Cá nhân tôi sẽ không bao giờ sống ở tầng hai mươi.)', ['Evidently', 'Apparently', 'Surprisingly'])
    ]),
    S('Điền từ chỉ nguồn tin và mức chắc chắn', 2, 'Ôn mục 3.4 và 3.5. Một từ cho mỗi chỗ trống.', [
      f('____ to my doctor, I need more sleep.', 'According', '<b>According to</b> + người. (Theo bác sĩ của tôi, tôi cần ngủ nhiều hơn.)', ['Apparently', 'Evidently', 'Owing']),
      f('I haven’t seen it myself, but ____ the new bridge is beautiful.', 'apparently', 'Chỉ nghe nói → <b>apparently</b>. (Tôi chưa tự mình thấy, nhưng nghe nói cây cầu mới rất đẹp.)', ['personally', 'certainly', 'definitely']),
      f('The floor is wet, so somebody has ____ just cleaned it.', ['evidently', 'presumably', 'probably'], 'Nhìn dấu hiệu mà suy ra → <b>evidently</b>. (Sàn còn ướt, vậy rõ ràng vừa có người lau.)', ['surprisingly', 'personally', 'frankly']),
      f('I’m not sure yet. ____ I will take the later train.', ['Perhaps', 'Maybe', 'Possibly'], 'Chưa chắc → <b>Perhaps</b>. (Tôi chưa chắc. Có lẽ tôi sẽ đi chuyến tàu muộn hơn.)', ['Certainly', 'Definitely', 'Clearly']),
      f('You have studied every day, so you will ____ pass.', ['certainly', 'definitely', 'probably', 'surely'], 'Có lý do vững, sau will → <b>certainly</b>. (Bạn học mỗi ngày nên chắc chắn sẽ đậu.)', ['maybe', 'perhaps not', 'evident'])
    ]),
    S('Điền từ còn thiếu quanh động từ và tính từ', 2, 'Ôn mục 4 và 5. Điền một từ cho mỗi chỗ trống.', [
      f('I agree ____ the idea of a shorter school day.', 'with', '<b>agree with</b> + ý kiến. (Tôi đồng ý với ý tưởng rút ngắn ngày học.)', ['to', 'about', 'for']),
      f('From the graph, we can ____ that prices fell twice.', 'see', '<b>we can see that</b> + S + V. (Từ biểu đồ, ta có thể thấy giá giảm hai lần.)', ['look', 'watch', 'seem']),
      f('I ____ argue that failure teaches us more than success.', 'would', '<b>I would argue that</b> = tôi cho rằng. (Tôi cho rằng thất bại dạy ta nhiều hơn thành công.)', ['am', 'do to', 'will to']),
      f('____ is probable that the shop will move.', 'It', 'Chủ ngữ giả <b>It</b> + is + tính từ + that. (Nhiều khả năng cửa hàng sẽ chuyển đi.)', ['That', 'There', 'This']),
      f('New parents are often overwhelmed ____ advice.', 'by', '<b>overwhelmed by</b> + danh từ. (Cha mẹ mới sinh con thường bị choáng ngợp bởi lời khuyên.)', ['of', 'to', 'at']),
      f('The dog appears ____ be hungry.', 'to', '<b>appear to V</b>. (Con chó có vẻ đói.)', ['that', 'for', 'of'])
    ]),

    /* ===== CHIA TỪ ===== */
    S('Chia động từ: seem, appear và chủ ngữ giả It', 2, 'Chia dạng đúng của động từ trong ngoặc ở thì hiện tại.', [
      f('It ____ (appear) that the lake is getting smaller.', 'appears', 'It số ít → <b>appears</b>. (Có vẻ như hồ đang nhỏ lại.)', ['appear', 'appearing', 'to appear']),
      f('These shoes seem ____ (be) too small for me.', 'to be', 'seem + <b>to V</b>. (Đôi giày này có vẻ quá nhỏ với tôi.)', ['being', 'are', 'been']),
      f('Her parents ____ (seem) proud of her.', 'seem', 'Her parents số nhiều → <b>seem</b>. (Cha mẹ cô ấy có vẻ tự hào về cô.)', ['seems', 'seeming', 'to seem']),
      f('It is clear that the city ____ (need) more trees.', 'needs', 'Sau that là S + V, the city số ít → <b>needs</b>. (Rõ ràng là thành phố cần thêm cây.)', ['need', 'needing', 'to need']),
      f('My brother never ____ (agree) with me about music.', 'agrees', 'My brother số ít, hiện tại đơn → <b>agrees</b>. (Anh tôi không bao giờ đồng ý với tôi về âm nhạc.)', ['agree', 'is agree', 'agreeing'])
    ]),
    S('Chia động từ sau may, might, could, must', 1, 'Sau động từ khuyết thiếu là động từ nguyên mẫu không to.', [
      f('Loud music might ____ (wake) the neighbours.', 'wake', 'might + <b>nguyên mẫu</b>. (Nhạc to có thể làm hàng xóm thức giấc.)', ['wakes', 'waking', 'to wake']),
      f('A short walk could ____ (improve) your mood.', 'improve', 'could + <b>nguyên mẫu</b>. (Đi dạo một chút có thể làm tâm trạng bạn tốt hơn.)', ['improves', 'improved', 'improving']),
      f('She has worked all night. She must ____ (be) exhausted.', 'be', 'must + <b>be</b>, suy luận gần như chắc. (Cô ấy làm cả đêm. Chắc hẳn cô ấy kiệt sức.)', ['is', 'being', 'to be']),
      f('Working alone can ____ (feel) strange at first.', 'feel', 'can + <b>nguyên mẫu</b>. (Làm việc một mình lúc đầu có thể thấy lạ.)', ['feels', 'feeling', 'felt']),
      f('The rule may ____ (not / help) small farmers.', 'not help', 'may + <b>not</b> + nguyên mẫu. (Quy định này có thể không giúp được nông dân nhỏ.)', ['not helps', 'not helping', 'not to help'])
    ]),
    S('Chia dạng đúng của từ: từ nêu quan điểm', 3, 'Đổi từ trong ngoặc sang đúng loại từ: trạng từ, tính từ hoặc danh từ.', [
      f('____ (interest), the two sisters chose the same job.', 'Interestingly', 'Nhận xét cả câu → <b>Interestingly</b>. (Thú vị là hai chị em chọn cùng một nghề.)', ['Interested', 'Interesting', 'Interests']),
      f('I am in complete ____ (agree) with the headteacher.', 'agreement', 'Sau tính từ complete là danh từ → <b>agreement</b>. (Tôi hoàn toàn nhất trí với hiệu trưởng.)', ['agree', 'agreed', 'agreeing']),
      f('It is a common ____ (believe) that cats hate water.', 'belief', 'a common + danh từ → <b>belief</b>. (Người ta thường tin rằng mèo ghét nước.)', ['believe', 'believes', 'believing']),
      f('He was ____ (overwhelm) by the number of messages.', 'overwhelmed', 'Cảm xúc của người, sau be → <b>overwhelmed</b>. (Anh ấy bị choáng ngợp bởi số tin nhắn.)', ['overwhelm', 'overwhelms', 'overwhelmingly']),
      f('____ (general) speaking, exams are easier in the morning.', 'Generally', '<b>Generally speaking</b> = nói chung. (Nói chung, thi buổi sáng dễ hơn.)', ['General', 'Generals', 'Generalise']),
      f('The fox had ____ (evident) been there, as all the eggs were gone.', 'evidently', 'Đứng giữa had và been → trạng từ <b>evidently</b>. (Rõ ràng con cáo đã ở đó, vì trứng mất hết.)', ['evident', 'evidence', 'evidences'])
    ]),

    /* ===== ĐIỀN ĐOẠN ===== */
    S('Đọc và điền: mô tả biểu đồ (Task 1)', 2, 'Đoạn mô tả số liệu. Chọn từ cho biết nguồn tin, khái quát và suy đoán.', [
      cz('{1} to the chart, tea is the most popular drink in the office. {2}, hot drinks are chosen more often than cold ones. We can {3} that coffee is close behind tea. {4}, nobody chose hot chocolate, even in winter. Few people drink juice, {5} because it is more expensive. It is {6} that the results would be different in summer.', [
        ['According', '<b>According to</b> the chart = theo biểu đồ.', ['Personally', 'Apparently', 'Agree']],
        [['Overall', 'In general', 'On the whole'], 'Khái quát cả biểu đồ → <b>Overall</b>.', ['Frankly', 'Unfortunately', 'Personally']],
        ['see', '<b>We can see that</b> = ta có thể thấy.', ['look', 'agree', 'seem']],
        [['Surprisingly', 'Interestingly'], 'Ngay cả mùa đông cũng không ai chọn → bất ngờ → <b>Surprisingly</b>.', ['Naturally', 'According to', 'Luckily']],
        [['presumably', 'probably', 'perhaps', 'possibly'], 'Biểu đồ không nói lý do, đây là suy đoán → <b>presumably</b>.', ['personally', 'overall', 'frankly']],
        [['possible', 'likely', 'probable'], 'It is + tính từ + that → <b>possible</b>.', ['possibly', 'probably', 'perhaps']]
      ], 'Theo biểu đồ, trà là đồ uống được ưa thích nhất trong văn phòng. Nhìn chung, đồ uống nóng được chọn nhiều hơn đồ lạnh. Ta có thể thấy cà phê bám sát trà. Đáng ngạc nhiên là không ai chọn sô-cô-la nóng, ngay cả vào mùa đông. Ít người uống nước ép, chắc là vì nó đắt hơn. Có thể kết quả sẽ khác vào mùa hè.', 'Đồ uống trong văn phòng')
    ]),
    S('Đọc và điền: có nên bỏ bài tập về nhà', 3, 'Đoạn bài luận. Vị trí của người viết phải nhất quán từ đầu tới cuối.', [
      cz('Many students {1} that homework is a waste of time. I partly {2} with them. Long tasks may {3} children tired, and tired children learn little. In {4}, however, short homework is useful. It {5} to help students remember new words. {6}, I would give twenty minutes a day and no more.', [
        [['believe', 'think', 'feel'], 'Nêu ý của học sinh, + that → <b>believe</b>.', ['seem', 'agree with', 'disagree with']],
        ['agree', 'agree <b>with</b>, động từ thường → <b>agree</b>.', ['am agree', 'agreeing', 'agreement']],
        ['make', 'may + nguyên mẫu → <b>make</b>.', ['makes', 'making', 'to make']],
        ['general', '<b>In general</b> = nói chung.', ['whole', 'large', 'generally']],
        [['seems', 'appears'], 'It số ít, + to help → <b>seems</b>.', ['seem', 'believes', 'may']],
        ['Personally', 'Ý riêng, đi với I → <b>Personally</b>.', ['Apparently', 'According to', 'Evidently']]
      ], 'Nhiều học sinh tin rằng bài tập về nhà lãng phí thời gian. Tôi đồng ý một phần với họ. Bài dài có thể làm trẻ mệt, mà trẻ mệt thì học được ít. Tuy nhiên, nói chung, bài tập ngắn có ích. Nó có vẻ giúp học sinh nhớ từ mới. Cá nhân tôi sẽ cho hai mươi phút mỗi ngày, không hơn.', 'Có nên bỏ bài tập về nhà')
    ]),
    S('Đọc và điền: thư gửi bạn', 2, 'Đoạn này viết thân mật, nên dùng được maybe, actually, luckily.', [
      cz('Hi Trang, I’m {1} to hear about your new flat! You said it was far from the centre. {2}, I checked the map, and it’s only ten minutes by bus. {3}, the number 8 bus stops right outside. I {4} the rent is quite high, but it must {5} nice to have a balcony. {6} I can visit you next month.', [
        [['delighted', 'glad', 'happy', 'pleased'], 'Cảm xúc, be + tính từ + to V → <b>delighted</b>.', ['delight', 'gladly', 'overwhelm']],
        ['Actually', 'Sửa lại điều bạn đã nói → <b>Actually</b>.', ['According to', 'In conclusion', 'Overall']],
        [['Luckily', 'Fortunately'], 'Xe dừng ngay trước nhà là điều may → <b>Luckily</b>.', ['Unfortunately', 'Frankly', 'By and large']],
        [['suppose', 'guess', 'think'], 'Đoán, thân mật → <b>suppose</b>.', ['seem', 'disagree', 'appear']],
        ['be', 'must + <b>be</b>.', ['is', 'being', 'to be']],
        [['Maybe', 'Perhaps'], 'Chưa chắc, đầu câu → <b>Maybe</b> (viết liền).', ['May be', 'Definitely', 'Certainly']]
      ], 'Chào Trang, mình rất vui khi nghe về căn hộ mới của bạn! Bạn nói nó xa trung tâm. Thật ra mình đã xem bản đồ, chỉ mất mười phút xe buýt. May là xe số 8 dừng ngay bên ngoài. Mình đoán tiền thuê khá cao, nhưng có ban công chắc hẳn rất thích. Có lẽ tháng sau mình sẽ tới thăm bạn.', 'Thư gửi bạn')
    ]),

    /* ===== CHỌN ===== */
    S('Chọn đáp án: chủ quan hay khách quan', 2, 'Ôn mục 2. Để ý đại từ và danh từ chỉ nhóm người.', [
      m('Câu nào đặt người viết cùng nhóm với người đọc?', ['We need to eat less meat.', 'People need to eat less meat.', 'Consumers need to eat less meat.', 'Families need to eat less meat.'], '<b>We</b> = chúng ta, gồm cả người viết. (Chúng ta cần ăn ít thịt hơn.)'),
      m('Citizens should take care of ___ streets.', ['their', 'our', 'your', 'us'], 'Citizens (họ) → <b>their</b>. (Người dân nên giữ gìn đường phố của họ.)'),
      m('Câu nào đổi “You can save money by cooking” sang giọng bài luận tốt nhất?', ['People can save money by cooking.', 'You guys can save money by cooking.', 'I can save money by cooking.', 'Save money, cook!'], 'Tránh you, dùng <b>People</b>. (Mọi người có thể tiết kiệm tiền bằng cách nấu ăn.)'),
      m('Is it safer for ___ to keep our savings in a bank?', ['us', 'we', 'them', 'they'], 'our savings → cùng nhóm, sau for → <b>us</b>. (Chúng ta gửi tiền tiết kiệm ở ngân hàng có an toàn hơn không?)'),
      m('Câu nào nêu ý kiến riêng lịch sự, trang trọng nhất?', ['I would argue that the rule is unnecessary.', 'The rule is stupid, I guess.', 'You know the rule is unnecessary.', 'Me, I hate this rule.'], '<b>I would argue that</b> trang trọng, chín chắn. (Tôi cho rằng quy định này không cần thiết.)')
    ]),
    S('Chọn đáp án: từ dễ nhầm', 3, 'actually và currently, maybe và may be, likely và possible, believe và seem.', [
      m('He is ___ working in Da Nang, but he will move next year.', ['currently', 'actually that', 'evidently to', 'presumably of'], '“Hiện tại” = <b>currently</b>. (Hiện anh ấy đang làm ở Đà Nẵng, nhưng năm sau sẽ chuyển.)'),
      m('There ___ a problem with the engine.', ['may be', 'maybe', 'perhaps', 'possible'], 'Cần động từ sau There → <b>may be</b> (hai chữ). (Có thể động cơ bị trục trặc.)'),
      m('Wages are ___ to rise this year.', ['likely', 'possible', 'probable', 'probably'], 'S + be <b>likely to V</b>. possible, probable không dùng kiểu này. (Lương có khả năng tăng trong năm nay.)'),
      m('She was ___ delighted with the gift.', ['absolutely', 'very much of', 'a little bit of', 'mostly to'], 'delighted đã mạnh nghĩa → <b>absolutely</b> delighted. (Cô ấy vô cùng thích món quà.)'),
      m('Experts ___ that the volcano is safe.', ['believe', 'seem', 'appear', 'agree with'], '+ that + S + V, chủ ngữ là người có ý kiến → <b>believe</b>. (Các chuyên gia tin rằng núi lửa an toàn.)'),
      m('The manager ___ to be in a good mood today.', ['seems', 'believes', 'thinks', 'agrees'], '+ to be, nói về vẻ ngoài → <b>seems</b>. (Hôm nay quản lý có vẻ vui.)')
    ]),

    /* ===== NỐI ===== */
    S('Nối câu với công cụ đã dùng', 2, 'Câu thể hiện vị trí của người viết bằng đại từ, trạng từ, động từ hay tính từ?', [
      match('Công cụ nào được dùng?', ['Our forests need us.', 'Perhaps the price will fall.', 'This method seems slow.', 'It is unlikely that he knows.'], ['đại từ', 'trạng từ', 'động từ', 'tính từ'], 'Những khu rừng của chúng ta cần chúng ta. / Có lẽ giá sẽ giảm. / Cách này có vẻ chậm. / Ít có khả năng anh ấy biết.'),
      match('Người viết đang làm gì?', ['By and large, people are kind.', 'According to Nam, it is easy.', 'I completely disagree.', 'This might be dangerous.'], ['khái quát hóa', 'dẫn ý người khác', 'nêu rõ lập trường', 'nói giảm'], 'Nhìn chung, mọi người tốt bụng. / Theo Nam, nó dễ. / Tôi hoàn toàn không đồng ý. / Việc này có thể nguy hiểm.'),
      match('Nối câu với vị trí của trạng từ:', ['Luckily, we won.', 'We won, luckily.', 'We will probably win.', 'We probably won’t win.'], ['đầu mệnh đề', 'cuối mệnh đề', 'sau will', 'trước won’t'], 'May là chúng tôi thắng. (hai câu đầu) / Chúng tôi có lẽ sẽ thắng. / Chúng tôi có lẽ sẽ không thắng.')
    ]),
    S('Nối cụm từ với nghĩa', 1, 'Chọn nghĩa tiếng Việt đúng cho từng cụm.', [
      match('Cụm khái quát và quan điểm:', ['to a great extent', 'broadly speaking', 'from my point of view', 'in conclusion'], ['ở mức độ lớn', 'nói một cách khái quát', 'từ góc nhìn của tôi', 'kết luận lại'], 'Bốn cụm này rất hay dùng trong bài luận.'),
      match('Mức đồng ý:', ['I completely agree.', 'I agree to a great extent.', 'I partly agree.', 'I completely disagree.'], ['hoàn toàn đồng ý', 'đồng ý phần lớn', 'đồng ý một phần', 'hoàn toàn không đồng ý'], 'Mở bài Task 2 nên nói rõ mức đồng ý của bạn.'),
      match('Tính từ:', ['glad', 'overwhelmed', 'unlikely', 'disappointed'], ['vui mừng', 'choáng ngợp', 'ít có khả năng', 'thất vọng'], 'glad, overwhelmed, disappointed chỉ cảm xúc; unlikely chỉ khả năng.')
    ]),
    S('Nối hai nửa câu: cấu trúc đúng', 3, 'Nhìn phần đầu cần that, to V, with hay by.', [
      match('Nối hai nửa câu:', ['It appears', 'The plan appears', 'I disagree', 'We were overwhelmed'], ['that nobody is home.', 'to be working.', 'with your conclusion.', 'by their kindness.'], 'Có vẻ không có ai ở nhà. / Kế hoạch có vẻ đang hiệu quả. / Tôi không đồng ý với kết luận của bạn. / Chúng tôi choáng ngợp trước lòng tốt của họ.'),
      match('Nối hai nửa câu:', ['Rents are likely', 'It is likely', 'I would argue', 'Rents may'], ['to go up again.', 'that rents will go up.', 'that rents are too high.', 'go up in spring.'], 'Tiền thuê có khả năng lại tăng. / Có khả năng tiền thuê sẽ tăng. / Tôi cho rằng tiền thuê quá cao. / Tiền thuê có thể tăng vào mùa xuân.'),
      match('Nối câu hỏi với câu trả lời:', ['Is the museum open today?', 'You’re a teacher, right?', 'Will she come?'], ['Yes. According to the website, it closes at six.', 'Actually, I’m a nurse.', 'Probably not. She’s ill.'], 'Hôm nay bảo tàng có mở không? Có, theo trang web thì sáu giờ đóng. / Bạn là giáo viên nhỉ? Thật ra tôi là y tá. / Cô ấy có đến không? Chắc là không, cô ấy ốm.')
    ]),

    /* ===== SẮP XẾP ===== */
    S('Sắp xếp thành câu với đại từ và động từ nêu ý kiến', 1, ORD, [
      o('I would argue that travel changes people.', 'Tôi cho rằng đi xa làm con người thay đổi.', '<b>I would argue that</b> + S + V.'),
      o('We must protect our oceans.', 'Chúng ta phải bảo vệ đại dương của mình.', '<b>We… our</b> cùng nhóm.'),
      o('Some people feel that cities are unsafe.', 'Một số người thấy rằng thành phố không an toàn.', '<b>feel that</b> + S + V.'),
      o('I agree with the first opinion.', 'Tôi đồng ý với ý kiến thứ nhất.', 'agree <b>with</b>.'),
      o('Parents should trust their children.', 'Cha mẹ nên tin con của họ.', '<b>Parents… their</b>.')
    ]),
    S('Sắp xếp thành câu với trạng từ', 2, ORD, [
      o('Unfortunately, the library has no lift.', 'Đáng tiếc là thư viện không có thang máy.', '<b>Unfortunately,</b> + S + V.'),
      o('On the whole, the service was good.', 'Nhìn chung, dịch vụ tốt.', '<b>On the whole,</b> + S + V.'),
      o('She probably won’t accept the offer.', 'Cô ấy có lẽ sẽ không nhận lời đề nghị.', 'probably đứng <b>trước won’t</b>.'),
      o('These walls definitely need fresh paint.', 'Những bức tường này chắc chắn cần sơn mới.', 'definitely đứng <b>trước động từ chính</b>.'),
      o('He has evidently read the whole report.', 'Rõ ràng anh ấy đã đọc cả bản báo cáo.', 'evidently đứng <b>sau trợ động từ has</b>.')
    ]),
    S('Sắp xếp thành câu với tính từ và cách nói giảm', 2, ORD, [
      o('The staff were delighted with the results.', 'Nhân viên rất vui với kết quả.', 'delighted <b>with</b> + danh từ.'),
      o('It is unlikely that the shop will reopen.', 'Ít có khả năng cửa hàng sẽ mở lại.', '<b>It is unlikely that</b> + S + V.'),
      o('The new system appears to save energy.', 'Hệ thống mới có vẻ tiết kiệm năng lượng.', 'appears + <b>to V</b>.'),
      o('Cold weather can make some people sad.', 'Thời tiết lạnh có thể làm một số người buồn.', 'can + <b>nguyên mẫu</b>.'),
      o('Larger classes are likely to be noisier.', 'Lớp đông hơn có khả năng sẽ ồn hơn.', 'be likely + <b>to V</b>.')
    ]),

    /* ===== SỬA LỖI ===== */
    S('Sửa lỗi sai: vị trí trạng từ và dấu hiệu bị thừa', 2, FX, [
      x('', 'In my opinion, I think that', 'uniforms are boring.', ['In my opinion,', 'I think that', 'I think', 'In my view,'], 'Chỉ giữ <b>một</b> dấu hiệu quan điểm. (Theo tôi, đồng phục thật nhàm chán.)', ['In my opinion, I believe that', 'According to me,']),
      x('The road', 'will be probably', 'closed.', 'will probably be', 'probably đứng <b>sau will</b>. (Con đường có lẽ sẽ bị đóng.)', ['probably will to be', 'will be to probably']),
      x('He', 'won’t probably', 'phone tonight.', 'probably won’t', 'probably đứng <b>trước won’t</b>. (Tối nay có lẽ anh ấy sẽ không gọi.)', ['won’t to probably', 'will probably to not']),
      x('', 'Definitely we need', 'a bigger table.', 'We definitely need', 'definitely đứng <b>trước động từ chính</b>. (Chúng ta chắc chắn cần cái bàn lớn hơn.)', ['We need definitely of', 'Need we definitely']),
      x('From my', 'point of see', ', the idea is risky.', 'point of view', '<b>from my point of view</b> = từ góc nhìn của tôi. (Từ góc nhìn của tôi, ý tưởng này mạo hiểm.)', ['point of look', 'point of think'])
    ]),
    S('Sửa lỗi sai: động từ nêu ý kiến và cách nói giảm', 2, FX, [
      x('Many people', 'are believe', 'that the lake is haunted.', 'believe', 'believe là động từ thường, không đi với be. (Nhiều người tin rằng hồ có ma.)', ['are belief', 'believing']),
      x('It', 'seem', 'that he forgot.', ['seems', 'seemed'], 'It số ít → <b>seems</b>. (Có vẻ như anh ấy đã quên.)', ['seeming', 'is seem']),
      x('These results might', 'be surprised', 'some readers.', 'surprise', 'might + nguyên mẫu, chủ động → <b>surprise</b>. (Những kết quả này có thể làm vài người đọc ngạc nhiên.)', ['surprises', 'to surprise']),
      x('I', 'am disagree', 'with the author.', 'disagree', 'disagree là động từ thường. (Tôi không đồng ý với tác giả.)', ['disagreeing', 'am not disagree']),
      x('The prices are', 'possible to rise', 'soon.', 'likely to rise', 'Chỉ <b>likely</b> đi với to V kiểu này. (Giá có khả năng sắp tăng.)', ['probable to rise', 'maybe to rise'])
    ]),

    /* ===== VIẾT LẠI ===== */
    S('Viết lại câu: dùng trạng từ cho sẵn', 2, 'Thay phần nhận xét bằng trạng từ cho sẵn, đặt ở đầu câu.', [
      r('It is fortunate that the glass did not break.', 'Fortunately', ['Fortunately, the glass did not break.'], 'It is fortunate that → <b>Fortunately,</b>. (May là cái ly không vỡ.)'),
      r('It is surprising that the smallest dog won.', 'Surprisingly', ['Surprisingly, the smallest dog won.'], 'It is surprising that → <b>Surprisingly,</b>. (Đáng ngạc nhiên là con chó nhỏ nhất thắng.)'),
      r('It is possible that the key is in the car.', 'Perhaps', ['Perhaps the key is in the car.'], 'It is possible that → <b>Perhaps</b>. (Có lẽ chìa khóa ở trong xe.)'),
      r('I have heard that the café is closing.', 'Apparently', ['Apparently, the café is closing.'], 'Tin nghe được → <b>Apparently,</b>. (Nghe nói quán cà phê sắp đóng cửa.)'),
      r('It is unfortunate that the river is polluted.', 'Unfortunately', ['Unfortunately, the river is polluted.'], 'It is unfortunate that → <b>Unfortunately,</b>. (Đáng tiếc là dòng sông bị ô nhiễm.)')
    ]),
    S('Viết lại câu: seem, appear và khách quan hóa', 3, 'Viết lại câu sao cho nghĩa không đổi, dùng từ cho sẵn.', [
      r('It seems that the children are bored.', 'The children', ['The children seem to be bored.', 'The children seem bored.'], 'It seems that S + be → S + <b>seem to be</b>. (Bọn trẻ có vẻ chán.)'),
      r('The machine appears to be broken.', 'It appears', ['It appears that the machine is broken.', 'It appears the machine is broken.'], 'S + appear to be → <b>It appears that</b> S + is. (Có vẻ cái máy bị hỏng.)'),
      r('You should check your tickets before the trip.', 'Travellers', ['Travellers should check their tickets before the trip.'], 'you → Travellers thì your → <b>their</b>. (Khách đi xa nên kiểm tra vé của họ trước chuyến đi.)'),
      r('I don’t agree with this decision.', 'disagree', ['I disagree with this decision.'], 'don’t agree = <b>disagree</b>. (Tôi không đồng ý với quyết định này.)'),
      r('It is unlikely that the bus will wait.', 'The bus', ['The bus is unlikely to wait.'], 'S + be <b>unlikely to V</b>. (Xe buýt ít có khả năng sẽ đợi.)')
    ]),

    /* ===== GỘP CÂU ===== */
    S('Gộp câu: dẫn nguồn và nêu ý kiến', 2, GOP, [
      c('According to', ['The guide says something.', 'The cave is a mile long.'], ['According to the guide, the cave is a mile long.', 'The cave is a mile long, according to the guide.'], '<b>According to</b> + người. (Theo hướng dẫn viên, hang dài một dặm.)'),
      c('Some people think that', ['Some people have an opinion.', 'Exams are unfair.'], ['Some people think that exams are unfair.', 'Some people think exams are unfair.'], '<b>think that</b> + S + V. (Một số người nghĩ thi cử không công bằng.)'),
      c('I agree that', ['Sugar is harmful.', 'I agree.'], ['I agree that sugar is harmful.', 'I agree sugar is harmful.'], '<b>agree that</b> + S + V. (Tôi đồng ý rằng đường có hại.)'),
      c('We can see that', ['Look at the graph.', 'Sales dropped in May.'], ['We can see that sales dropped in May.', 'We can see sales dropped in May.', 'From the graph, we can see that sales dropped in May.', 'We can see from the graph that sales dropped in May.'], '<b>We can see that</b> + S + V. (Ta có thể thấy doanh số giảm vào tháng Năm.)')
    ]),
    S('Gộp câu: dùng trạng từ', 2, GOP, [
      c('Fortunately', ['The rain stopped.', 'This was fortunate.'], ['Fortunately, the rain stopped.', 'The rain stopped, fortunately.'], 'fortunate → <b>Fortunately,</b>. (May là mưa đã tạnh.)'),
      c('probably', ['The keys are in your pocket.', 'I am fairly sure.'], ['The keys are probably in your pocket.', 'Probably the keys are in your pocket.'], 'probably đứng <b>sau are</b>. (Chìa khóa có lẽ ở trong túi bạn.)'),
      c('certainly', ['She will win.', 'I am completely sure.'], ['She will certainly win.', 'She certainly will win.', 'Certainly, she will win.'], 'certainly đứng <b>sau will</b>. (Cô ấy chắc chắn sẽ thắng.)'),
      c('Apparently', ['The museum is free today.', 'Somebody told me this.'], ['Apparently, the museum is free today.', 'The museum is apparently free today.', 'The museum is free today, apparently.'], 'Tin nghe được → <b>Apparently</b>. (Nghe nói hôm nay bảo tàng miễn phí.)'),
      c('Interestingly', ['The twins chose different schools.', 'This is interesting.'], ['Interestingly, the twins chose different schools.', 'The twins chose different schools, interestingly.'], 'interesting → <b>Interestingly,</b>. (Thú vị là hai anh em sinh đôi chọn hai trường khác nhau.)')
    ]),
    S('Gộp câu: It is + tính từ + that', 2, GOP, [
      c('It is likely that', ['The price will drop.', 'This is likely.'], ['It is likely that the price will drop.', 'It is likely the price will drop.'], '<b>It is likely that</b> + S + V. (Có khả năng giá sẽ giảm.)'),
      c('It is unlikely that', ['He will apologise.', 'This is unlikely.'], ['It is unlikely that he will apologise.', 'It is unlikely he will apologise.'], '<b>It is unlikely that</b> + S + V. (Ít có khả năng anh ta sẽ xin lỗi.)'),
      c('It is clear that', ['The two boys are friends.', 'Anyone can see this.'], ['It is clear that the two boys are friends.', 'It is clear the two boys are friends.'], '<b>It is clear that</b> + S + V. (Rõ ràng là hai cậu bé là bạn.)'),
      c('likely to', ['The storm will reach the coast.', 'This is likely.'], ['The storm is likely to reach the coast.', 'It is likely that the storm will reach the coast.'], 'S + be <b>likely to V</b>. (Cơn bão có khả năng sẽ vào bờ.)')
    ]),
    S('Gộp câu: cảm xúc và cách nói giảm', 3, GOP, [
      c('delighted with', ['My aunt got a new kitchen.', 'It made her very happy.'], ['My aunt was delighted with her new kitchen.', 'My aunt is delighted with her new kitchen.'], 'be <b>delighted with</b> + danh từ. (Dì tôi rất thích căn bếp mới.)'),
      c('glad to', ['We are at home.', 'We are glad about it.'], ['We are glad to be at home.', 'We are glad to be home.'], 'glad + <b>to V</b>. (Chúng tôi vui vì được ở nhà.)'),
      c('seem to', ['The neighbours are on holiday.', 'That is how it looks.'], ['The neighbours seem to be on holiday.'], 'S + <b>seem to be</b>. (Hàng xóm có vẻ đang đi nghỉ.)'),
      c('may', ['The shop is open on Sunday.', 'I am not sure.'], ['The shop may be open on Sunday.'], '<b>may + be</b>, nói khi chưa chắc. (Cửa hàng có thể mở vào Chủ nhật.)')
    ]),

    /* ===== VIẾT CÂU ===== */
    S('Viết câu nêu ý kiến của mình', 2, VIET, [
      s('Tôi tin rằng nước nên miễn phí. (believe, water, should, free)', ['I believe that water should be free.', 'I believe water should be free.'], '<b>I believe that</b> + S + V.'),
      s('Theo tôi, bộ phim quá dài. (In my opinion, film, too long)', ['In my opinion, the film is too long.', 'In my opinion, the film was too long.', 'In my opinion, the movie is too long.', 'In my opinion, the movie was too long.'], '<b>In my opinion,</b> + S + V.'),
      s('Tôi hoàn toàn không đồng ý với ý tưởng này. (completely, disagree, idea)', ['I completely disagree with this idea.', 'I completely disagree with the idea.'], 'disagree <b>with</b>, không có am.'),
      s('Cá nhân tôi thích mùa đông hơn. (Personally, prefer, winter)', ['Personally, I prefer winter.', 'Personally, I prefer the winter.'], '<b>Personally, I</b> + V.')
    ]),
    S('Viết câu dẫn ý người khác', 2, VIET, [
      s('Theo biểu đồ, giá tăng vào tháng Sáu. (According to, chart, prices, rise, June)', ['According to the chart, prices rose in June.', 'According to the chart, the price rose in June.', 'According to the chart, the prices rose in June.', 'According to the chart, prices rise in June.'], '<b>According to</b> + nguồn, + S + V.'),
      s('Nhiều người nghĩ rằng mạng xã hội có hại. (Many people, think, social media, harmful)', ['Many people think that social media is harmful.', 'Many people think social media is harmful.', 'Many people think that social media are harmful.'], '<b>think that</b> + S + V.'),
      s('Nghe nói khách sạn đã kín phòng. (Apparently, hotel, full)', ['Apparently, the hotel is full.', 'Apparently, the hotel was full.', 'The hotel is apparently full.'], '<b>Apparently,</b> + S + V.'),
      s('Ta có thể thấy xuất khẩu giảm. (We, can see, exports, fall)', ['We can see that exports fell.', 'We can see exports fell.', 'We can see that exports are falling.', 'We can see that exports fall.', 'We can see that exports have fallen.'], '<b>We can see that</b> + S + V.')
    ]),
    S('Viết câu có mức độ chắc chắn', 3, VIET, [
      s('Cô ấy có lẽ sẽ đến muộn. (probably, be late)', ['She will probably be late.', 'She will probably come late.', 'She will probably arrive late.', 'She is probably going to be late.'], 'probably đứng <b>sau will</b>.'),
      s('Họ chắc chắn sẽ thắng. (certainly, win)', ['They will certainly win.', 'They are certainly going to win.', 'They certainly will win.'], 'certainly đứng <b>sau will</b>.'),
      s('Có thể anh ấy đúng. (It is possible that, right)', ['It is possible that he is right.', 'It is possible he is right.'], '<b>It is possible that</b> + S + V.'),
      s('Giá xăng có khả năng tăng. (Petrol prices, likely, rise)', ['Petrol prices are likely to rise.', 'Petrol prices are likely to go up.'], 'be <b>likely to V</b>.')
    ]),
    S('Viết câu nói giảm và nêu cảm xúc', 3, VIET, [
      s('Cà phê có thể gây đau đầu. (Coffee, may, cause, headaches)', ['Coffee may cause headaches.', 'Coffee may cause a headache.'], 'may + <b>nguyên mẫu</b>.'),
      s('Anh ấy có vẻ buồn. (seem, sad)', ['He seems sad.', 'He seems to be sad.', 'He seemed sad.'], 'he → <b>seems</b>.'),
      s('Chúng tôi rất vui với ngôi nhà mới. (delighted with, new house)', ['We are delighted with the new house.', 'We are delighted with our new house.', 'We were delighted with our new house.', 'We were delighted with the new house.'], 'delighted <b>with</b> + danh từ.'),
      s('Nói chung, người ở đây thân thiện. (In general, people here, friendly)', ['In general, people here are friendly.', 'In general, the people here are friendly.'], '<b>In general,</b> + S + V.')
    ]),

    /* ===== ĐỌC HIỂU ===== */
    S('Đọc hiểu: có nên đóng cửa sở thú', 3, DOC, [
      rd(P1, 'What is the writer’s position?', ['Bad zoos should close, but good ones should stay.', 'All zoos should close.', 'All zoos are good.', 'The writer has no opinion.'], '<b>I partly agree</b> và <b>I would argue that</b> bad zoos should close, but good ones deserve our support.'),
      rd(P1, 'Which idea belongs to other people, not the writer?', ['Keeping animals behind bars is cruel.', 'Not every zoo is the same.', 'Good zoos deserve support.', 'Animals in small zoos suffer.'], '<b>Many people feel that…</b> là ý của người khác. (Nhốt thú hoang sau song sắt là tàn nhẫn.)'),
      rd(P1, 'Where does the number twelve come from?', ['A recent report', 'The writer’s own count', 'A group of children', 'A small zoo'], '<b>According to a recent report</b> → số liệu từ một báo cáo.'),
      rd(P1, 'How certain is the writer that some animals would have disappeared?', ['Fairly certain, but not completely', 'Completely certain', 'Not certain at all', 'The writer says it is impossible'], '<b>probably</b> = khá chắc, chưa phải tuyệt đối.')
    ]),
    S('Đọc hiểu: bảng số liệu về đi làm', 2, DOC, [
      rd(P2, 'Which word tells us the writer did not expect the result?', ['Surprisingly', 'Overall', 'Presumably', 'According to'], '<b>Surprisingly</b> = đáng ngạc nhiên là: từ bốn phần trăm lên ba mươi phần trăm.'),
      rd(P2, '“Presumably because parking became expensive” means that the writer:', ['is making a reasonable guess', 'read this in the table', 'is completely certain', 'disagrees with the table'], '<b>presumably</b> = chắc là, suy đoán hợp lý. Bảng không nêu lý do.'),
      rd(P2, 'What is the main trend?', ['Cycling became much more popular.', 'Car use grew quickly.', 'Bus use doubled.', 'Nothing changed.'], '<b>Overall, we can see that</b> cycling became much more popular. (Nhìn chung, đi xe đạp phổ biến hơn nhiều.)'),
      rd(P2, 'Does the table prove that bicycle lanes caused the change?', ['No, the writer only says it is possible.', 'Yes, it gives clear reasons.', 'Yes, according to the table.', 'No, the writer says it is impossible.'], '<b>It is possible that</b>… although the table does not give any reasons. (Có thể, nhưng bảng không nêu lý do.)')
    ]),
    S('Đọc hiểu: thư gửi tòa soạn về rạp phim cũ', 2, DOC, [
      rd(P3, 'How did the writer feel about the article?', ['Very pleased', 'Bored', 'Angry', 'Confused'], 'I was <b>delighted</b> to read your article. (Tôi rất vui khi đọc bài báo.)'),
      rd(P3, 'Why does the writer use “Apparently”?', ['The plan is something he or she has heard.', 'The plan is his or her own idea.', 'The plan is completely certain.', 'The plan is good news.'], '<b>Apparently</b> = nghe nói là: thông tin từ nơi khác.'),
      rd(P3, 'Who does “we” refer to in “We do not need more cars”?', ['The writer and the people of the town', 'The council only', 'The cinema workers', 'The editor only'], '<b>We</b> đặt người viết cùng nhóm với người đọc, là dân trong thị trấn.'),
      rd(P3, 'Which word is too informal for an IELTS essay?', ['Frankly', 'Unfortunately', 'Perhaps', 'Personally'], '<b>Frankly</b> (nói thẳng ra) giống lời nói, nên hạn chế trong bài luận.')
    ]),

    /* ===== NGHE CHÉP ===== */
    S('Nghe và chép: trạng từ chỉ thái độ', 1, NGHE, [
      d('Luckily, nobody was hurt.', '<b>Luckily,</b>. (May là không ai bị thương.)'),
      d('Unfortunately, the shop is closed.', '<b>Unfortunately,</b>. (Đáng tiếc là cửa hàng đóng cửa.)'),
      d('Actually, I prefer the blue one.', '<b>Actually,</b>. (Thật ra tôi thích cái màu xanh hơn.)'),
      d('Naturally, she was very proud.', '<b>Naturally,</b>. (Đương nhiên cô ấy rất tự hào.)'),
      d('Surprisingly, the soup was cold.', '<b>Surprisingly,</b>. (Đáng ngạc nhiên là món súp lại nguội.)')
    ]),
    S('Nghe và chép: khái quát và quan điểm', 2, NGHE, [
      d('On the whole, it was a good year.', '<b>On the whole,</b>. (Nhìn chung, đó là một năm tốt.)'),
      d('I would argue that time is more valuable.', '<b>I would argue that</b>. (Tôi cho rằng thời gian quý hơn.)'),
      d('In general, people want to help.', '<b>In general,</b>. (Nói chung, mọi người muốn giúp đỡ.)'),
      d('I completely disagree with that rule.', 'disagree <b>with</b>. (Tôi hoàn toàn không đồng ý với quy định đó.)'),
      d('Many people believe that luck is real.', '<b>believe that</b>. (Nhiều người tin rằng vận may có thật.)')
    ]),
    S('Nghe và chép: mức độ chắc chắn', 2, NGHE, [
      d('Perhaps we should ask someone.', '<b>Perhaps</b>. (Có lẽ ta nên hỏi ai đó.)'),
      d('He will certainly remember you.', 'will <b>certainly</b>. (Anh ấy chắc chắn sẽ nhớ bạn.)'),
      d('The train is likely to be late.', 'be <b>likely to V</b>. (Tàu có khả năng sẽ trễ.)'),
      d('It is possible that we are wrong.', '<b>It is possible that</b>. (Có thể chúng ta sai.)'),
      d('They probably know the truth.', '<b>probably</b> trước động từ chính. (Họ có lẽ biết sự thật.)')
    ]),
    S('Nghe và chép: nói giảm và cảm xúc', 2, NGHE, [
      d('This may take a few days.', '<b>may</b> + nguyên mẫu. (Việc này có thể mất vài ngày.)'),
      d('She seems to enjoy her new job.', '<b>seems to V</b>. (Cô ấy có vẻ thích công việc mới.)'),
      d('We were delighted with the view.', 'delighted <b>with</b>. (Chúng tôi rất thích khung cảnh.)'),
      d('It is clear that the plan works.', '<b>It is clear that</b>. (Rõ ràng là kế hoạch hiệu quả.)'),
      d('I am glad to see you again.', 'glad <b>to V</b>. (Tôi vui vì gặp lại bạn.)')
    ])
  ]);
})();
