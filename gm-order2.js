/* gm-order2.js (v139): bài tập thêm cho chủ điểm Cách sắp xếp căn bản, để mỗi dạng có ít nhất 5 bài và phủ hết lý thuyết.
   Nạp SAU gm-order.js và gm-linking2.js (cần GX.H). Trong m() và rd(), đáp án đúng luôn viết ĐẦU TIÊN. */
(function () {
  var G = window.GX; if (!G || !G.H) return; var H = G.H;
  var S = H.S, match = H.match, d = H.dict, f = H.f, x = H.x, m = H.m, cz = H.cz, r = H.r, c = H.c, o = H.o, s = H.s, rd = H.rd;
  var FX = 'Mỗi câu có một phần gạch chân bị sai. Sửa lại phần đó cho đúng.', ORD = 'Sắp xếp các từ đã cho thành câu hoàn chỉnh.', VIET = 'Viết câu tiếng Anh theo nghĩa tiếng Việt, dùng các từ gợi ý trong ngoặc.', NGHE = 'Bấm 🔊 Nghe (có thể nghe chậm), rồi chép lại nguyên câu.', DOC = 'Đọc đoạn văn rồi chọn đáp án đúng.';

  var P1 = 'Salt was once worth a great deal of money. This mineral was used to keep meat fresh long before fridges existed. Because it was so useful, people carried it across deserts on camels. These long journeys made some towns rich. One such town was Taghaza, where even the houses were built from blocks of salt. What the town did not have was fresh water. It was this lack of water that made life there so hard. When compared to gold, salt seems ordinary today, yet traders sometimes paid for the former with the latter.';
  var P2 = 'Many adults tend to sleep less than they need. This habit may look harmless, but it can affect memory. In one study, students slept either eight hours or five. The former remembered most of a word list the next day; the latter forgot half of it. What surprised the researchers was the speed of the change: it took only three nights to see a difference. It is not the number of hours alone but also the time of going to bed that matters. If repeated every night, the same bedtime helps the body to rest.';
  var P3 = 'Last year our school stopped selling bottled drinks. Instead, it put in six water taps. These taps are free and are used by almost everyone. It was a group of twelve-year-olds who had the idea. While cleaning the school garden, they had found over two hundred empty bottles. They showed them to the head teacher and asked for a change. It took the school only a month to agree. Such a quick decision is rare. What the students want now is a ban on plastic plates.';

  G.add('gm-order', [
    /* ===== ĐIỀN TỪ ===== */
    S('Điền từ để tránh khái quát quá mức', 2, 'Ôn mục 1.2. Điền most, tend, may, can, number, likely, seems.', [
      f('Young drivers ____ to take more risks than older ones.', 'tend', '<b>tend to V</b> = có xu hướng. (Người lái xe trẻ có xu hướng liều hơn người lớn tuổi.)', ['can', 'may', 'most']),
      f('A large ____ of shops now open on Sundays.', 'number', '<b>a large number of</b> + danh từ số nhiều. (Một số lượng lớn cửa hàng nay mở cửa Chủ nhật.)', ['most', 'many', 'amount']),
      f('It is ____ that the meeting will be short.', ['likely', 'possible', 'probable'], '<b>It is likely that</b> + S + V. (Có khả năng cuộc họp sẽ ngắn.)', ['tend', 'can', 'seem']),
      f('Strong coffee ____ keep some people awake.', ['can', 'may', 'might', 'could'], 'Sau chỗ trống là nguyên mẫu keep → <b>can</b>. (Cà phê đậm có thể làm một số người mất ngủ.)', ['tends', 'seems', 'is']),
      f('It ____ that nobody has read the email.', ['seems', 'appears'], '<b>It seems that</b> + S + V. (Có vẻ như chưa ai đọc thư.)', ['tends', 'can', 'may'])
    ]),
    S('Điền từ trong câu với chủ ngữ giả It', 2, 'Ôn mục 1.3: for, of, to, that, takes, worth, no.', [
      f('It is important ____ nurses to stay calm.', 'for', 'It is + tính từ + <b>for</b> + người + to V. (Điều quan trọng là y tá phải giữ bình tĩnh.)', ['of', 'that', 'to']),
      f('It was kind ____ you to wait.', 'of', 'kind, rude, careless + <b>of</b> + người + to V. (Bạn thật tốt khi đã đợi.)', ['for', 'that', 'to']),
      f('It ____ me an hour to clean the oven.', ['took', 'takes'], '<b>It takes/took</b> + người + thời gian + to V. (Tôi mất một giờ để lau lò nướng.)', ['spent', 'was', 'needed for']),
      f('It is ____ use waiting for him.', 'no', '<b>It is no use + V-ing</b> = vô ích. (Chờ anh ta cũng vô ích.)', ['not', 'none', 'nothing']),
      f('It is obvious ____ the door has been painted.', 'that', 'It is obvious <b>that</b> + S + V. (Rõ ràng là cánh cửa đã được sơn.)', ['to', 'for', 'of']),
      f('The old castle is far away, but it is ____ visiting.', 'worth', '<b>worth + V-ing</b> = đáng. (Lâu đài cổ ở xa nhưng đáng tham quan.)', ['good', 'use', 'value'])
    ]),

    /* ===== CHIA TỪ ===== */
    S('Chia động từ sau tend to, can và It takes', 1, 'Ôn mục 1.2 và 1.3. Chia dạng đúng của động từ trong ngoặc.', [
      f('Cats tend ____ (hide) when they are ill.', 'to hide', 'tend + <b>to V</b>. (Mèo có xu hướng trốn khi bị ốm.)', ['hiding', 'hide', 'hides']),
      f('It took us two days ____ (reach) the village.', 'to reach', 'It took + người + thời gian + <b>to V</b>. (Chúng tôi mất hai ngày để tới làng.)', ['reaching', 'reached', 'reach']),
      f('Too much choice can ____ (confuse) customers.', 'confuse', 'can + <b>nguyên mẫu</b>. (Quá nhiều lựa chọn có thể làm khách bối rối.)', ['confuses', 'confusing', 'to confuse']),
      f('It is no good ____ (shout) at the computer.', 'shouting', 'It is no good + <b>V-ing</b>. (Quát cái máy tính cũng chẳng ích gì.)', ['to shouting', 'shouted', 'shouts']),
      f('It is rude ____ (point) at strangers.', 'to point', 'It is + tính từ + <b>to V</b>. (Chỉ tay vào người lạ là bất lịch sự.)', ['pointed', 'points', 'point'])
    ]),
    S('Chia động từ sau and, but, or khi đã bỏ từ lặp', 2, 'Ôn mục 2. Chủ ngữ và trợ động từ bị bỏ, nhưng động từ sau vẫn giữ đúng dạng.', [
      f('She has washed the car and ____ (clean) the windows.', 'cleaned', '(she has) + VP2 → <b>cleaned</b>. (Cô ấy đã rửa xe và lau cửa kính.)', ['cleans', 'cleaning', 'clean']),
      f('You can pay now or ____ (send) the money later.', 'send', '(you can) + nguyên mẫu → <b>send</b>. (Bạn có thể trả ngay hoặc gửi tiền sau.)', ['sending', 'sent', 'sends']),
      f('The twins are sitting on the floor and ____ (draw) a map.', 'drawing', '(they are) + V-ing → <b>drawing</b>. (Cặp song sinh đang ngồi trên sàn và vẽ bản đồ.)', ['draw', 'drawn', 'drew']),
      f('He opened the letter and ____ (read) it twice.', 'read', 'Hai hành động quá khứ, cùng chủ ngữ → <b>read</b> (quá khứ viết giống nguyên mẫu). (Anh ấy mở thư và đọc hai lần.)', ['reading', 'reads', 'to read']),
      f('The bread was baked at six and ____ (sell) by nine.', 'sold', '(it was) + VP2 → <b>sold</b>. (Bánh được nướng lúc sáu giờ và bán hết trước chín giờ.)', ['selling', 'sell', 'sells'])
    ]),

    /* ===== ĐIỀN ĐOẠN ===== */
    S('Đọc và điền: mô hình zigzag', 2, 'Đầu mỗi câu móc vào cuối câu trước. Chọn cụm nhắc lại đúng.', [
      cz('In 2010, our town built a small theatre. The {1} quickly became popular with teenagers. Many of {2} joined the evening drama club. This {3} now puts on four plays a year. {4} plays are free for older people. As a {5}, grandparents and grandchildren often go out together. In this {6}, one building has brought families closer.', [
        ['theatre', 'Nhắc lại a small theatre ở cuối câu trước → <b>The theatre</b>.', ['teenagers', 'play', 'evening']],
        ['them', 'teenagers, sau of → <b>them</b>.', ['they', 'it', 'its']],
        [['club', 'group'], 'Nhắc lại the evening drama club → <b>This club</b>.', ['theatre town', 'teenagers', 'plays']],
        [['These', 'Such', 'The'], 'four plays, số nhiều → <b>These</b> plays.', ['This', 'That', 'It']],
        ['result', '<b>As a result</b> = kết quả là.', ['way', 'cause', 'reason']],
        ['way', '<b>In this way</b> = bằng cách này.', ['result', 'road', 'case of']]
      ], 'Năm 2010, thị trấn xây một nhà hát nhỏ. Nhà hát nhanh chóng được thiếu niên yêu thích. Nhiều em tham gia câu lạc bộ kịch buổi tối. Câu lạc bộ này nay diễn bốn vở mỗi năm. Những vở đó miễn phí cho người lớn tuổi. Kết quả là ông bà và các cháu hay đi chơi cùng nhau. Bằng cách này, một tòa nhà đã đưa các gia đình lại gần nhau hơn.', 'Nhà hát nhỏ của thị trấn')
    ]),
    S('Đọc và điền: nhắc lại số liệu (Task 1)', 3, 'Đoạn mô tả số liệu. Chọn từ nhắc lại ý mà không lặp từ.', [
      cz('In 1990, 60 per cent of homes in the area had a garden. By 2020, this {1} had dropped to 35 per cent. The {2} was fastest in the city centre. Flats there are smaller than {3} in the suburbs. Houses with large gardens still exist, but new {4} are rare. {5} seems that people have less space, and {6} worries local doctors.', [
        [['figure', 'number', 'percentage'], 'Nhắc lại 60 per cent → <b>this figure</b>.', ['garden', 'home', 'amounts']],
        [['decline', 'drop', 'fall', 'decrease'], 'had dropped → <b>decline</b> (sự sụt giảm).', ['rise', 'increase', 'garden']],
        ['those', 'flats, số nhiều trong so sánh → <b>those</b>.', ['that', 'it', 'one']],
        ['ones', 'Thay cho houses (số nhiều) → <b>ones</b>.', ['one', 'them', 'it']],
        ['It', 'Chủ ngữ giả <b>It seems that</b>.', ['There', 'This', 'They']],
        [['this', 'that', 'it'], 'Nhắc lại cả ý vừa nói, động từ số ít worries → <b>this</b>.', ['these', 'they', 'those']]
      ], 'Năm 1990, 60 phần trăm số nhà trong khu vực có vườn. Tới năm 2020, con số này giảm còn 35 phần trăm. Sự sụt giảm nhanh nhất ở trung tâm. Căn hộ ở đó nhỏ hơn căn hộ ở ngoại ô. Nhà có vườn lớn vẫn còn, nhưng nhà mới như vậy rất hiếm. Có vẻ mọi người có ít không gian hơn, và điều này làm bác sĩ địa phương lo.', 'Vườn nhà ngày càng ít')
    ]),
    S('Đọc và điền: bữa sáng ở quán quen', 2, 'Đoạn có câu nhấn mạnh và câu đã bỏ từ lặp. Chọn từ đúng.', [
      cz('{1} I love about Sunday is breakfast at Mr Binh’s café. {2} is not the food but the company that brings me there. While {3} my noodles, I listen to the old men’s jokes. Mr Binh greets everyone and {4} their favourite drink. It was my grandfather {5} first took me there. When {6} with the new cafés in town, this place looks plain, but I would not change it.', [
        ['What', 'Mệnh đề nhấn mạnh <b>What</b> I love… is.', ['That', 'It', 'Which']],
        ['It', '<b>It is not A but B that…</b>', ['There', 'What', 'This food']],
        ['eating', 'While (I am) + <b>V-ing</b>.', ['eat', 'eaten', 'ate']],
        [['brings', 'remembers', 'makes', 'prepares'], '(he) + động từ hiện tại đơn, song song với greets → <b>brings</b>.', ['bringing', 'brought him', 'to bring']],
        [['who', 'that'], 'Nhấn mạnh người: It was … <b>who</b>.', ['which', 'what', 'whose']],
        ['compared', 'When (it is) + <b>VP2</b>: quán được so sánh.', ['comparing', 'compare', 'compares']]
      ], 'Điều tôi thích ở Chủ nhật là bữa sáng ở quán chú Bình. Không phải đồ ăn mà chính những người ở đó kéo tôi đến. Trong lúc ăn mì, tôi nghe các cụ kể chuyện cười. Chú Bình chào từng người và mang ra thức uống họ thích. Chính ông tôi là người đầu tiên đưa tôi tới đó. Khi so với các quán mới trong phố, nơi này trông giản dị, nhưng tôi không muốn đổi nó.', 'Bữa sáng ở quán quen')
    ]),

    /* ===== CHỌN ===== */
    S('Chọn đáp án: It hay There, for hay of', 1, 'Ôn mục 1.3. Chọn đáp án đúng.', [
      m('___ is a hole in my sock.', ['There', 'It', 'This', 'What'], 'Có cái gì tồn tại → <b>There is</b> + danh từ. (Tất của tôi có một cái lỗ.)'),
      m('___ is dangerous to swim here.', ['It', 'There', 'That', 'What'], 'Nhận xét một việc → <b>It is</b> + tính từ + to V. (Bơi ở đây nguy hiểm.)'),
      m('It was careless ___ him to leave the gas on.', ['of', 'for', 'to', 'that'], 'careless nhận xét tính cách → <b>of</b> + người. (Anh ta thật bất cẩn khi để bếp ga mở.)'),
      m('It is difficult ___ beginners to read this map.', ['for', 'of', 'that', 'with'], 'difficult → <b>for</b> + người + to V. (Người mới khó đọc bản đồ này.)'),
      m('___ that the shop has run out of milk.', ['It appears', 'There appears', 'Appears', 'What appears'], '<b>It appears that</b> + S + V. (Có vẻ cửa hàng hết sữa.)')
    ]),
    S('Chọn đáp án: nhắc lại ý bằng từ nào', 2, 'Ôn mục 5. Chọn từ hoặc cụm nhắc lại đúng ý.', [
      m('Prices rose by ten per cent. ___ surprised everyone.', ['This increase', 'This decline', 'These prices fall', 'Those rise'], 'rose → <b>this increase</b>. (Giá tăng mười phần trăm. Sự gia tăng này làm ai cũng bất ngờ.)'),
      m('The climate of Da Lat is cooler than ___ of Hue.', ['that', 'those', 'it', 'one'], 'the climate, số ít không đếm được → <b>that of</b>. (Khí hậu Đà Lạt mát hơn khí hậu Huế.)'),
      m('We visited Sapa and Hue. ___ is in the mountains; the latter is not.', ['The former', 'The latter', 'The first ones', 'Those'], 'Cái nhắc trước (Sapa) → <b>The former</b>. (Chúng tôi thăm Sa Pa và Huế. Nơi thứ nhất ở vùng núi; nơi thứ hai thì không.)'),
      m('These pears are hard. Have you got any softer ___?', ['ones', 'one', 'them', 'those of'], 'pears số nhiều → <b>ones</b>. (Mấy quả lê này cứng. Bạn có quả nào mềm hơn không?)'),
      m('Câu nào rõ nghĩa, không gây nhầm lẫn?', ['Ann told Kate that Kate had passed.', 'Ann told Kate that she had passed.', 'She told her that she had passed.', 'Ann told her that she had passed.'], 'she có thể là Ann hoặc Kate, nên <b>nhắc lại danh từ</b>. (Ann bảo Kate rằng Kate đã đậu.)')
    ]),

    /* ===== NỐI ===== */
    S('Nối câu thường với câu nhấn mạnh', 2, 'Ôn mục 4. Chọn câu nhấn mạnh có cùng ý.', [
      match('Phần nào được nhấn mạnh?', ['It was Lan who rang.', 'It was at noon that she rang.', 'It was from Hue that she rang.', 'What she did was ring.'], ['người', 'thời gian', 'nơi chốn', 'hành động'], 'Chính Lan đã gọi. / Chính buổi trưa cô ấy gọi. / Chính từ Huế cô ấy gọi. / Việc cô ấy làm là gọi điện.'),
      match('Nối câu thường với câu What:', ['I need a rest.', 'The heat bothers me.', 'He sold the house.'], ['What I need is a rest.', 'What bothers me is the heat.', 'What he did was sell the house.'], 'Tôi cần nghỉ. → Điều tôi cần là nghỉ. / Cái nóng làm tôi khó chịu. → Điều làm tôi khó chịu là cái nóng. / Ông ấy bán nhà. → Việc ông ấy làm là bán nhà.'),
      match('It ở đây là loại nào?', ['It was Ba who cooked.', 'It is hard to cook.', 'I love this pan. It is light.'], ['câu nhấn mạnh', 'chủ ngữ giả', 'đại từ thay cho một vật'], 'Chính Ba đã nấu. / Nấu ăn thật khó. / Tôi thích cái chảo này. Nó nhẹ.')
    ]),
    S('Nối hai câu liền mạch', 2, 'Câu sau mở đầu bằng thông tin đã nhắc ở câu trước.', [
      match('Chọn câu nối tiếp:', ['The school planted a garden.', 'Sales of bikes doubled.', 'Many people skip breakfast.', 'The river is full of waste.'], ['The garden now feeds fifty pupils.', 'This rise pleased the shops.', 'Such a habit can harm their health.', 'This pollution kills the fish.'], 'Trường trồng một khu vườn. Khu vườn nay nuôi năm mươi học sinh. / Doanh số xe đạp tăng gấp đôi. Sự gia tăng này làm cửa hàng vui. / Nhiều người bỏ bữa sáng. Thói quen như vậy có thể hại sức khỏe. / Con sông đầy rác. Sự ô nhiễm này giết chết cá.'),
      match('Câu trước nói gì, câu sau nhắc lại bằng gì?', ['cars and buses', 'sales fell', '40 per cent', 'doctors and nurses'], ['these vehicles', 'this drop', 'this figure', 'medical staff'], 'ô tô và xe buýt → các phương tiện này / doanh số giảm → sự sụt giảm này / 40 phần trăm → con số này / bác sĩ và y tá → nhân viên y tế.')
    ]),

    /* ===== SẮP XẾP ===== */
    S('Sắp xếp thành câu có chủ ngữ là cụm danh từ', 2, ORD, [
      o('The rapid growth of tourism has created new jobs.', 'Sự phát triển nhanh của du lịch đã tạo ra việc làm mới.', 'Cụm danh từ dài làm chủ ngữ, động từ <b>has created</b>.'),
      o('Most children tend to copy their parents.', 'Hầu hết trẻ em có xu hướng bắt chước cha mẹ.', '<b>tend to V</b>.'),
      o('A lack of sleep can damage your memory.', 'Thiếu ngủ có thể làm hại trí nhớ của bạn.', 'Chủ ngữ <b>A lack of sleep</b> + can + V.'),
      o('Many residents may oppose the new airport.', 'Nhiều cư dân có thể phản đối sân bay mới.', 'may + <b>nguyên mẫu</b>.'),
      o('The high cost of housing worries young people.', 'Giá nhà cao làm người trẻ lo lắng.', 'Chủ ngữ chính là <b>cost</b>, số ít → worries.')
    ]),
    S('Sắp xếp thành câu đã bỏ S + be', 2, ORD, [
      o('When heated, the metal becomes soft.', 'Khi bị làm nóng, kim loại mềm ra.', 'When (it is) + <b>VP2</b>.'),
      o('While travelling, she writes short poems.', 'Trong lúc đi đường, cô ấy viết những bài thơ ngắn.', 'While (she is) + <b>V-ing</b>.'),
      o('Although small, the lamp is very bright.', 'Tuy nhỏ, cái đèn rất sáng.', 'Although (it is) + <b>tính từ</b>.'),
      o('If washed gently, silk lasts for years.', 'Nếu giặt nhẹ tay, lụa bền nhiều năm.', 'If (it is) + <b>VP2</b>.'),
      o('He locked the door and went upstairs.', 'Anh ấy khóa cửa rồi lên lầu.', 'Bỏ <b>he</b> lặp lại sau and.')
    ]),
    S('Sắp xếp thành câu nhắc lại ý', 2, ORD, [
      o('This problem affects thousands of farmers.', 'Vấn đề này ảnh hưởng tới hàng nghìn nông dân.', '<b>This + danh từ tóm tắt</b>.'),
      o('Such mistakes are easy to avoid.', 'Những lỗi như vậy rất dễ tránh.', '<b>Such</b> + danh từ số nhiều.'),
      o('In this way, the town saved money.', 'Bằng cách này, thị trấn tiết kiệm được tiền.', '<b>In this way,</b> + S + V.'),
      o('My old phone broke, so I bought a new one.', 'Điện thoại cũ của tôi hỏng nên tôi mua cái mới.', '<b>one</b> thay cho phone.'),
      o('These figures show a clear change.', 'Những con số này cho thấy một thay đổi rõ ràng.', '<b>These</b> + danh từ số nhiều.')
    ]),

    /* ===== SỬA LỖI ===== */
    S('Sửa lỗi sai: chủ ngữ và cách nói quá', 2, FX, [
      x('The number of tourists', 'are', 'growing every year.', 'is', 'The <b>number</b> of… số ít → is. (Số du khách đang tăng mỗi năm.)', ['were', 'be']),
      x('Older phones tend', 'losing', 'power quickly.', 'to lose', 'tend + <b>to V</b>. (Điện thoại cũ có xu hướng hết pin nhanh.)', ['lose', 'lost']),
      x('The use of phones at meals', 'annoy', 'many parents.', 'annoys', 'Chủ ngữ là <b>The use</b>, số ít → annoys. (Việc dùng điện thoại trong bữa ăn làm nhiều cha mẹ khó chịu.)', ['annoying', 'are annoying']),
      x('A large number of', 'student', 'walk to school.', 'students', 'a large number of + <b>số nhiều</b>. (Nhiều học sinh đi bộ tới trường.)', ['studying', 'the student']),
      x('It took', 'for me a week', 'to paint the room.', ['me a week', 'a week for me'], 'It took + <b>người + thời gian</b> + to V. (Tôi mất một tuần để sơn phòng.)', ['to me a week', 'a week of me'])
    ]),
    S('Sửa lỗi sai: câu What, câu It và từ nhắc lại', 3, FX, [
      x('What the team needs', 'are', 'a new captain.', 'is', 'Mệnh đề What đi với động từ <b>số ít</b>. (Điều đội cần là đội trưởng mới.)', ['be', 'were']),
      x('', 'Who', 'I want is some peace.', ['What', 'All'], 'Vật, sự việc → <b>What</b>. (Điều tôi muốn là chút yên tĩnh.)', ['Which', 'That']),
      x('It was the nurse', 'which', 'found the ring.', ['who', 'that'], 'Nhấn mạnh người → <b>who</b> hoặc that. (Chính cô y tá tìm thấy chiếc nhẫn.)', ['what', 'whose']),
      x('They bought a boat.', 'These boat', 'cost a lot.', ['This boat', 'The boat', 'That boat', 'It'], 'a boat số ít → <b>This boat</b>. (Họ mua một con thuyền. Con thuyền này rất đắt.)', ['Those boat', 'Such boat']),
      x('The streets of Hoi An are narrower than', 'that', 'of Hanoi.', 'those', 'the streets số nhiều → <b>those of</b>. (Đường phố Hội An hẹp hơn đường phố Hà Nội.)', ['them', 'this'])
    ]),

    /* ===== VIẾT LẠI ===== */
    S('Viết lại câu: bỏ từ bị lặp', 2, 'Viết lại câu cho gọn, bắt đầu bằng từ cho sẵn. Bỏ chủ ngữ và be sau từ đó.', [
      r('When it is served cold, the soup tastes better.', 'When served', ['When served cold, the soup tastes better.'], 'When (it is) <b>served</b>. (Khi ăn lạnh, món súp ngon hơn.)'),
      r('While he was waiting for the bus, he read a comic.', 'While waiting', ['While waiting for the bus, he read a comic.'], 'While (he was) <b>waiting</b>. (Trong lúc chờ xe buýt, anh ấy đọc truyện tranh.)'),
      r('Although she was nervous, she spoke clearly.', 'Although nervous', ['Although nervous, she spoke clearly.'], 'Although (she was) <b>nervous</b>. (Tuy hồi hộp, cô ấy nói rõ ràng.)'),
      r('If it is kept dry, the rice lasts for months.', 'If kept', ['If kept dry, the rice lasts for months.'], 'If (it is) <b>kept</b>. (Nếu giữ khô, gạo để được nhiều tháng.)'),
      r('Once it is opened, the jar must stay in the fridge.', 'Once opened', ['Once opened, the jar must stay in the fridge.'], 'Once (it is) <b>opened</b>. (Một khi đã mở, lọ phải để trong tủ lạnh.)')
    ]),
    S('Viết lại câu: làm nhẹ câu nói quá', 2, 'Thêm từ cho sẵn để câu không khái quát quá mức. Giữ nguyên các từ khác.', [
      r('Teenagers sleep late at weekends.', 'tend to', ['Teenagers tend to sleep late at weekends.'], '<b>tend to</b> + V. (Thiếu niên có xu hướng ngủ dậy muộn cuối tuần.)'),
      r('Long flights cause back pain.', 'can', ['Long flights can cause back pain.'], 'can + <b>cause</b>. (Chuyến bay dài có thể gây đau lưng.)'),
      r('Tourists ignore the local rules.', 'Some', ['Some tourists ignore the local rules.'], '<b>Some</b> + danh từ số nhiều. (Một số du khách phớt lờ quy định địa phương.)'),
      r('The new law will create jobs.', 'It is likely that', ['It is likely that the new law will create jobs.'], '<b>It is likely that</b> + S + V. (Có khả năng luật mới sẽ tạo việc làm.)'),
      r('Small firms are more flexible.', 'tend to be', ['Small firms tend to be more flexible.'], 'are → <b>tend to be</b>. (Công ty nhỏ có xu hướng linh hoạt hơn.)')
    ]),

    /* ===== GỘP CÂU ===== */
    S('Gộp câu: bỏ chủ ngữ, trợ động từ lặp', 2, 'Gộp thành một câu với từ cho sẵn, bỏ những từ bị lặp.', [
      c('and', ['She has packed her bag.', 'She has called a taxi.'], ['She has packed her bag and called a taxi.', 'She has packed her bag and has called a taxi.'], 'Bỏ <b>she has</b> lần hai, giữ VP2. (Cô ấy đã xếp đồ và gọi taxi.)'),
      c('or', ['We can eat here.', 'We can take the food home.'], ['We can eat here or take the food home.', 'We can take the food home or eat here.'], 'Bỏ <b>we can</b>, giữ nguyên mẫu. (Ta có thể ăn ở đây hoặc mang đồ ăn về.)'),
      c('but', ['The chair is old.', 'The chair is strong.'], ['The chair is old but strong.', 'The chair is old, but strong.', 'The chair is strong but old.'], 'Bỏ <b>the chair is</b>. (Cái ghế cũ nhưng chắc.)'),
      c('and', ['The dog jumped up.', 'The dog ran to the gate.'], ['The dog jumped up and ran to the gate.'], 'Bỏ <b>the dog</b> lần hai. (Con chó nhảy lên rồi chạy ra cổng.)')
    ]),
    S('Gộp câu với It + tính từ', 2, 'Gộp hai câu thành một câu bắt đầu bằng It is / It was.', [
      c('It is … to', ['Learn to swim.', 'This is important.'], ['It is important to learn to swim.'], 'It is + tính từ + <b>to V</b>. (Học bơi rất quan trọng.)'),
      c('It is … for', ['Old people use this app.', 'This is hard.'], ['It is hard for old people to use this app.'], 'It is + tính từ + <b>for người + to V</b>. (Người già khó dùng ứng dụng này.)'),
      c('It was … of', ['You helped me.', 'This was kind.'], ['It was kind of you to help me.'], 'It was kind <b>of</b> + người + to V. (Bạn thật tốt khi giúp tôi.)'),
      c('It is … that', ['The roof leaks.', 'This is obvious.'], ['It is obvious that the roof leaks.', 'It is obvious the roof leaks.'], 'It is + tính từ + <b>that</b> + S + V. (Rõ ràng là mái nhà bị dột.)'),
      c('It took', ['I finished the puzzle.', 'I needed three hours.'], ['It took me three hours to finish the puzzle.', 'It took three hours for me to finish the puzzle.'], '<b>It took</b> + người + thời gian + to V. (Tôi mất ba giờ để ghép xong.)')
    ]),
    S('Gộp câu nhấn mạnh với It và What', 3, 'Gộp hai câu thành một câu nhấn mạnh.', [
      c('It was … who', ['Somebody broke the window.', 'That person was Tom.'], ['It was Tom who broke the window.', 'It was Tom that broke the window.'], 'Nhấn mạnh người: <b>It was … who</b>. (Chính Tom làm vỡ cửa sổ.)'),
      c('What', ['I like something about this town.', 'I like its quiet streets.'], ['What I like about this town is its quiet streets.', 'What I like about this town are its quiet streets.'], '<b>What</b> + S + V + is… (Điều tôi thích ở thị trấn này là những con phố yên tĩnh.)'),
      c('It was … that', ['They met for the first time.', 'This happened in Paris.'], ['It was in Paris that they met for the first time.', 'It was in Paris that they first met.'], 'Nhấn mạnh nơi chốn: <b>It was in … that</b>. (Chính ở Paris họ gặp nhau lần đầu.)'),
      c('All', ['I want only one thing.', 'I want a hot bath.'], ['All I want is a hot bath.', 'All that I want is a hot bath.'], '<b>All I want is</b> = tất cả những gì tôi muốn là. (Tất cả những gì tôi muốn là tắm nước nóng.)')
    ]),
    S('Gộp câu: dùng từ thay thế', 3, 'Gộp hai câu thành một, dùng từ cho sẵn để không lặp danh từ.', [
      c('because … it', ['I returned the lamp.', 'The lamp was broken.'], ['I returned the lamp because it was broken.'], 'the lamp → <b>it</b>. (Tôi trả lại cái đèn vì nó hỏng.)'),
      c('so … one', ['My umbrella is torn.', 'I need a new umbrella.'], ['My umbrella is torn, so I need a new one.', 'My umbrella is torn so I need a new one.'], 'umbrella → <b>one</b>. (Ô của tôi rách nên tôi cần cái mới.)'),
      c('than that of', ['The weight of gold is high.', 'The weight of silver is lower.'], ['The weight of gold is higher than that of silver.'], 'the weight → <b>that of</b>. (Trọng lượng của vàng cao hơn của bạc.)'),
      c('as … they', ['Many people avoid the market.', 'These people find it noisy.'], ['Many people avoid the market as they find it noisy.', 'As they find it noisy, many people avoid the market.'], 'many people → <b>they</b>. (Nhiều người tránh chợ vì họ thấy ồn.)')
    ]),

    /* ===== VIẾT CÂU ===== */
    S('Viết câu với chủ ngữ giả It', 2, VIET, [
      s('Thật khó để nói không. (It, hard, say no)', ['It is hard to say no.', 'It is difficult to say no.'], '<b>It is</b> + tính từ + to V.'),
      s('Học sinh cần ngủ đủ giấc là rất quan trọng. (It, important, for students, sleep enough)', ['It is important for students to sleep enough.'], 'It is important <b>for</b> + người + to V.'),
      s('Tôi mất hai giờ để nấu bữa tối. (It, take, two hours, cook dinner)', ['It took me two hours to cook dinner.', 'It takes me two hours to cook dinner.'], '<b>It takes/took</b> + người + thời gian + to V.'),
      s('Có vẻ như họ mệt. (It seems that, tired)', ['It seems that they are tired.', 'It seems they are tired.', 'It seems that they were tired.'], '<b>It seems that</b> + S + V.')
    ]),
    S('Viết câu nhấn mạnh với It và What', 3, VIET, [
      s('Chính mẹ tôi đã trồng cái cây này. (It, my mother, plant, this tree)', ['It was my mother who planted this tree.', 'It was my mother that planted this tree.'], '<b>It was</b> + người + <b>who</b>.'),
      s('Điều tôi cần là thời gian. (What, need, time)', ['What I need is time.'], '<b>What I need is</b>…'),
      s('Chính ở Huế họ đã gặp nhau. (It, in Hue, meet)', ['It was in Hue that they met.', 'It was in Hue that they met each other.'], '<b>It was in … that</b> + S + V.'),
      s('Điều cô ấy thích là sự yên tĩnh. (What, like, the silence)', ['What she likes is the silence.', 'What she likes is silence.'], '<b>What she likes is</b>…')
    ]),
    S('Viết câu gọn, bỏ từ bị lặp', 3, VIET, [
      s('Trong lúc nấu ăn, tôi nghe nhạc. (While, cook, listen to music)', ['While cooking, I listen to music.', 'While cooking, I listened to music.'], 'While (I am) + <b>V-ing</b>.'),
      s('Cô ấy đóng cửa và ngồi xuống. (close, the door, sit down)', ['She closed the door and sat down.', 'She closes the door and sits down.'], 'Bỏ <b>she</b> lần hai.'),
      s('Tuy đắt, chiếc xe rất nhỏ. (Although, expensive, car, very small)', ['Although expensive, the car is very small.', 'Although expensive, the car was very small.', 'Although it is expensive, the car is very small.'], 'Although (it is) + <b>tính từ</b>.'),
      s('Nếu được nấu chậm, thịt bò rất mềm. (If, cook slowly, beef, very soft)', ['If cooked slowly, beef is very soft.', 'If cooked slowly, the beef is very soft.', 'If cooked slowly, beef becomes very soft.', 'If it is cooked slowly, beef is very soft.'], 'If (it is) + <b>VP2</b>.')
    ]),
    S('Viết câu trang trọng và nhắc lại ý', 3, VIET, [
      s('Nhiều sinh viên có xu hướng thức khuya. (Many students, tend, stay up late)', ['Many students tend to stay up late.'], '<b>tend to V</b>.'),
      s('Vấn đề này rất nghiêm trọng. (This, problem, very serious)', ['This problem is very serious.'], '<b>This + danh từ</b>.'),
      s('Kết quả là ít người đi xe buýt hơn. (As a result, fewer people, take the bus)', ['As a result, fewer people take the bus.', 'As a result, fewer people took the bus.'], '<b>As a result,</b> + S + V.'),
      s('Giá gạo cao hơn giá ngô. (The price of rice, higher, that of, corn)', ['The price of rice is higher than that of corn.', 'The price of rice was higher than that of corn.'], 'the price → <b>that of</b>.')
    ]),

    /* ===== ĐỌC HIỂU ===== */
    S('Đọc hiểu: muối ngày xưa', 3, DOC, [
      rd(P1, '“This mineral” refers to:', ['salt', 'money', 'meat', 'gold'], '<b>This mineral</b> (khoáng chất này) nhắc lại salt ở câu trước.'),
      rd(P1, 'What made life in Taghaza hard?', ['The lack of fresh water', 'The price of salt', 'The houses of salt', 'The number of camels'], '<b>It was this lack of water that</b> made life there so hard. (Chính sự thiếu nước làm cuộc sống khó khăn.)'),
      rd(P1, 'Who or what is “compared to gold”?', ['Salt', 'The traders', 'The town', 'Water'], 'When (it is) compared to gold, <b>salt</b>… Chủ ngữ bị lược là salt.'),
      rd(P1, 'Traders sometimes paid for “the former” with “the latter” means they:', ['paid for gold with salt', 'paid for salt with gold', 'paid for water with salt', 'paid for camels with gold'], 'Câu nhắc gold trước, salt sau: <b>the former</b> = gold, <b>the latter</b> = salt.')
    ]),
    S('Đọc hiểu: ngủ đủ giấc', 3, DOC, [
      rd(P2, 'Why does the writer say “Many adults tend to” instead of “Adults”?', ['To avoid saying it is true of everyone', 'To show that he or she is angry', 'To talk about one adult', 'To give an exact number'], '<b>Many… tend to</b> tránh khái quát quá mức. (Nhiều người lớn có xu hướng…)'),
      rd(P2, 'Which students forgot half of the list?', ['Those who slept five hours', 'Those who slept eight hours', 'All the students', 'None of them'], '<b>the latter</b> = nhóm nhắc sau, ngủ năm tiếng.'),
      rd(P2, 'What surprised the researchers?', ['How quickly the change happened', 'How long the list was', 'How many students came', 'How late they went to bed'], '<b>What surprised the researchers was the speed of the change.</b> (Điều làm họ ngạc nhiên là tốc độ thay đổi.)'),
      rd(P2, 'According to the passage, what matters?', ['Both the hours and the bedtime', 'Only the number of hours', 'Only the bedtime', 'The word list'], '<b>not … alone but also</b>: cả số giờ lẫn giờ đi ngủ.')
    ]),
    S('Đọc hiểu: sáu vòi nước ở trường', 2, DOC, [
      rd(P3, 'Who had the idea?', ['Some twelve-year-old students', 'The head teacher', 'The garden workers', 'A drinks company'], '<b>It was a group of twelve-year-olds who</b> had the idea.'),
      rd(P3, 'Who was cleaning the garden when the bottles were found?', ['The students', 'The head teacher', 'The bottles', 'The water company'], 'While (they were) cleaning… <b>they</b> had found… → chính các học sinh.'),
      rd(P3, 'In “They showed them to the head teacher”, “them” means:', ['the empty bottles', 'the students', 'the taps', 'the plates'], 'They = học sinh, <b>them</b> = hơn hai trăm chai rỗng.'),
      rd(P3, 'How long did the school need to agree?', ['One month', 'One year', 'Twelve days', 'Six months'], '<b>It took the school only a month to agree.</b> (Trường chỉ mất một tháng để đồng ý.)')
    ]),

    /* ===== NGHE CHÉP ===== */
    S('Nghe và chép: chủ ngữ giả It', 1, NGHE, [
      d('It is easy to get lost here.', '<b>It is easy to V</b>. (Ở đây rất dễ lạc.)'),
      d('It took them a year to build it.', '<b>It took</b> + người + thời gian. (Họ mất một năm để xây nó.)'),
      d('It seems that the lift is broken.', '<b>It seems that</b>. (Có vẻ thang máy hỏng.)'),
      d('It was kind of her to call.', 'kind <b>of</b> + người. (Cô ấy thật tử tế khi gọi.)'),
      d('It is no use asking him.', '<b>It is no use + V-ing</b>. (Hỏi anh ta cũng vô ích.)')
    ]),
    S('Nghe và chép: câu What và câu nhấn mạnh', 2, NGHE, [
      d('What I need is a good map.', '<b>What … is</b>. (Điều tôi cần là một tấm bản đồ tốt.)'),
      d('It was my brother who found the key.', '<b>It was … who</b>. (Chính anh tôi tìm thấy chìa khóa.)'),
      d('What she said was very kind.', '<b>What</b> + động từ số ít. (Điều cô ấy nói rất tử tế.)'),
      d('It was last night that the storm came.', 'Nhấn mạnh thời gian: <b>that</b>. (Chính đêm qua cơn bão ập tới.)'),
      d('All I want is a cup of tea.', '<b>All I want is</b>. (Tất cả những gì tôi muốn là một tách trà.)')
    ]),
    S('Nghe và chép: câu đã bỏ từ lặp', 2, NGHE, [
      d('He sat down and opened the book.', 'Bỏ <b>he</b> lần hai. (Anh ấy ngồi xuống và mở sách.)'),
      d('When cooked, the fish turns white.', 'When (it is) + <b>VP2</b>. (Khi chín, cá chuyển sang màu trắng.)'),
      d('While walking, she talks to her dog.', 'While (she is) + <b>V-ing</b>. (Trong lúc đi bộ, cô ấy nói chuyện với chó.)'),
      d('The room is small but warm.', 'Bỏ <b>it is</b>. (Căn phòng nhỏ nhưng ấm.)'),
      d('You can stay here or come with us.', 'Bỏ <b>you can</b>. (Bạn có thể ở lại hoặc đi cùng chúng tôi.)')
    ]),
    S('Nghe và chép: câu nhắc lại ý', 2, NGHE, [
      d('This change helped many families.', '<b>This + danh từ</b>. (Thay đổi này giúp nhiều gia đình.)'),
      d('These problems are not new.', '<b>These</b> + số nhiều. (Những vấn đề này không mới.)'),
      d('I lost my pen, so I need another one.', '<b>one</b> thay cho pen. (Tôi mất bút nên cần cái khác.)'),
      d('As a result, the beach is cleaner.', '<b>As a result,</b>. (Kết quả là bãi biển sạch hơn.)'),
      d('Many people tend to eat too fast.', '<b>tend to V</b>. (Nhiều người có xu hướng ăn quá nhanh.)')
    ])
  ]);
})();
