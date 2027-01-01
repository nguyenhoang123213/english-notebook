/* gm-linking2.js (v139): bài tập thêm cho chủ điểm Liên kết ý, để mỗi dạng có ít nhất 5 bài và phủ hết lý thuyết.
   Nạp SAU gm-linking.js. Cũng khai báo GX.H (hàm viết tắt) cho gm-stance2.js và gm-order2.js.
   Trong m() và rd(), đáp án đúng luôn viết ĐẦU TIÊN; GX.mcq tự đảo vị trí. */
(function () {
  var G = window.GX; if (!G) return;
  var H = G.H = {
    S: G.S, match: G.match, dict: G.dict,
    f: function (q, a, exp, op) { var o = G.fill(q, [].concat(a), exp); o.op = op; return o; },
    x: function (pre, bad, post, a, exp, op) { var o = G.fx(pre, bad, post, [].concat(a), exp); o.op = [bad].concat(op); return o; },
    m: function (q, o, exp) { return G.mcq(q, o, 0, exp); },
    cz: function (tx, bl, exp, q) { var o = G.cz(tx, bl.map(function (b) { return [[].concat(b[0]), b[1]]; }), exp, q); o.b.forEach(function (b, j) { b.op = bl[j][2]; }); return o; },
    r: function (s, kw, a, exp) { return G.rew(s, kw, [].concat(a), exp); },
    c: function (w, src, a, exp) { var o = G.comb(src, [].concat(a), exp); o.q = 'Gộp thành MỘT câu, dùng “' + w + '”.'; return o; },
    o: function (s, vi, exp) { return { t: 'order', q: 'Sắp xếp các từ thành câu hoàn chỉnh:', a: [].concat(s), vi: vi, exp: exp }; },
    s: function (q, a, exp) { return G.short(q, [].concat(a), exp); },
    rd: function (p, q, o, exp) { var m = G.mcq(q, o, 0, exp); m.ctx = p; m.rd = true; return m; }
  };
  var S = H.S, match = H.match, d = H.dict, f = H.f, x = H.x, m = H.m, cz = H.cz, r = H.r, c = H.c, o = H.o, s = H.s, rd = H.rd;
  var FX = 'Mỗi câu có một phần gạch chân bị sai. Sửa lại phần đó cho đúng.', ORD = 'Sắp xếp các từ đã cho thành câu hoàn chỉnh.', GOP = 'Gộp hai câu ngắn thành một câu hoàn chỉnh, dùng từ trong ngoặc kép.', VIET = 'Viết câu tiếng Anh theo nghĩa tiếng Việt, dùng các từ gợi ý trong ngoặc.', NGHE = 'Bấm 🔊 Nghe (có thể nghe chậm), rồi chép lại nguyên câu.', DOC = 'Đọc đoạn văn rồi chọn đáp án đúng.';

  var P1 = 'Mrs Lien has sold bread on the same corner for thirty years. She gets up at three every morning. First, she mixes the dough. Then she leaves it to rest while she cleans the oven. After that, she shapes the loaves, and finally she bakes them for twenty minutes. Her bread is a little more expensive than supermarket bread. Nevertheless, there is always a queue outside her door. Customers say that the taste is the reason; in addition, they enjoy talking to her. Last year her daughter wanted to open a second shop. Mrs Lien refused on account of her age. Besides, she said, one good shop is better than two bad ones.';
  var P2 = 'Two villages lie on either side of the same river. In the northern village, young people usually leave to work in the city. In contrast, most young people in the southern village stay. The southern village is not richer. On the contrary, its families earn slightly less. However, it has a good school as well as a small hospital, so parents feel safe there. Owing to these services, the population has grown by a fifth. The northern village, on the other hand, lost its school in 2010. Consequently, families with children moved away, thus leaving many houses empty.';
  var P3 = 'Plastic bags are cheap and light; therefore, shops like them. Yet they cause serious harm. Some animals, such as turtles, eat them because they look like jellyfish. In other words, a bag can kill. Several countries have introduced a small charge for each bag. Despite its low price, the charge works: in one country, the number of bags fell by 80 per cent. Paper bags are often suggested instead. They are not perfect, though, since making them uses a lot of water. Alternatively, shoppers can bring a cloth bag, i.e. one that lasts for years.';

  G.add('gm-linking', [
    /* ===== ĐIỀN TỪ ===== */
    S('Điền từ nối bổ sung ý', 2, 'Ôn mục 2.1: and, also, besides, in addition to, as well as, moreover, similarly.', [
      f('The hotel has a pool ____ a small gym.', ['and', 'as well as'], 'Nối hai danh từ cùng loại → <b>and</b>. (Khách sạn có hồ bơi và một phòng tập nhỏ.)', ['also', 'moreover', 'in addition']),
      f('She speaks French, and she can ____ read Arabic.', 'also', 'Sau can, trước động từ chính → <b>also</b>. (Cô ấy nói tiếng Pháp, và còn đọc được tiếng Ả Rập.)', ['besides', 'moreover', 'and']),
      f('____ to the main prize, there are ten smaller gifts.', 'In addition', 'Phía sau là to + danh từ → <b>In addition to</b>. (Ngoài giải chính, còn có mười món quà nhỏ hơn.)', ['Moreover', 'As well', 'Besides']),
      f('I don’t want to go out tonight. ____, I have no money.', ['Besides', 'Moreover', 'Furthermore', 'Also'], 'Câu mới, có dấu phẩy, thêm một lý do → <b>Besides</b>. (Tối nay tôi không muốn ra ngoài. Hơn nữa, tôi hết tiền.)', ['As well as', 'In addition to', 'Despite']),
      f('As ____ as running the farm, they sell cheese online.', 'well', '<b>as well as</b> + V-ing = ngoài việc. (Ngoài việc quản lý trang trại, họ còn bán phô mai trên mạng.)', ['good', 'much', 'also']),
      f('Bees are dying in Europe. ____, farmers in America report fewer bees.', ['Similarly', 'Likewise'], 'Ý sau giống ý trước, ở nơi khác → <b>Similarly</b>. (Ong đang chết ở châu Âu. Tương tự, nông dân Mỹ báo rằng có ít ong hơn.)', ['As a result of', 'In contrast', 'For example'])
    ]),
    S('Điền từ nối nguyên nhân và kết quả', 2, 'Ôn mục 2.3. Sau because là nguyên nhân, sau so là kết quả.', [
      f('The lift was broken, ____ we took the stairs.', 'so', 'Sau chỗ trống là kết quả, trong một câu → <b>so</b>. (Thang máy hỏng nên chúng tôi đi thang bộ.)', ['because', 'therefore of', 'due to']),
      f('We took the stairs ____ the lift was broken.', 'because', 'Sau chỗ trống là nguyên nhân, S + V → <b>because</b>. (Chúng tôi đi thang bộ vì thang máy hỏng.)', ['so', 'because of', 'owing to']),
      f('The match was stopped on ____ of the lightning.', 'account', '<b>on account of</b> + danh từ = do, vì. (Trận đấu bị dừng do sấm sét.)', ['reason', 'result', 'cause']),
      f('Two roads were closed. As a ____, the city centre was quiet.', ['result', 'consequence'], '<b>As a result</b> = kết quả là. (Hai con đường bị đóng. Kết quả là trung tâm thành phố yên ắng.)', ['reason', 'cause', 'addition']),
      f('The error was ____ to a loose wire.', 'due', 'Sau was dùng <b>due to</b>. (Lỗi là do một dây điện bị lỏng.)', ['because', 'thus', 'so']),
      f('The factory uses solar power, ____ cutting its costs.', ['thus', 'thereby'], 'Dấu phẩy + <b>thus</b> + V-ing = nhờ đó mà. (Nhà máy dùng điện mặt trời, nhờ đó giảm chi phí.)', ['so', 'because', 'therefore it']),
      f('Owing ____ the strike, no trains are running today.', 'to', '<b>owing to</b> + danh từ. (Do đình công, hôm nay không có tàu chạy.)', ['of', 'with', 'for'])
    ]),
    S('Điền từ nối tương phản, ví dụ và nói lại', 2, 'Ôn mục 2.4 và 2.5. Nhìn nghĩa của hai ý trước khi điền.', [
      f('He trained hard, ____ he lost the final.', ['but', 'yet'], 'Hai mệnh đề trái ý trong một câu → <b>but</b>. (Anh ấy tập chăm chỉ nhưng thua trận chung kết.)', ['despite', 'because', 'so']),
      f('In ____ of the cost, they repaired the old boat.', 'spite', '<b>in spite of</b> + danh từ = bất chấp. (Bất chấp chi phí, họ sửa con thuyền cũ.)', ['despite', 'case', 'addition']),
      f('The bus is slow. On the other ____, it is very cheap.', 'hand', '<b>On the other hand</b> = mặt khác. (Xe buýt chậm. Mặt khác, nó rất rẻ.)', ['side', 'way', 'face']),
      f('Spring is dry here. In ____, autumn brings heavy rain.', ['contrast', 'comparison'], 'So sánh hai mùa → <b>In contrast</b>. (Mùa xuân ở đây khô. Ngược lại, mùa thu có mưa to.)', ['contrary', 'addition', 'result']),
      f('Root vegetables, ____ as carrots, keep well in winter.', 'such', '<b>such as</b> + danh từ = như là. (Các loại củ, như cà rốt, để được lâu vào mùa đông.)', ['so', 'example', 'like']),
      f('Some jobs are disappearing. For ____, few shops now need a typist.', ['example', 'instance'], '<b>For example / For instance</b> = ví dụ. (Một số nghề đang biến mất. Ví dụ, ít cửa hàng còn cần người đánh máy.)', ['such', 'sample', 'contrast']),
      f('The ticket is non-refundable. That is to ____, you cannot get your money back.', 'say', '<b>That is to say</b> = nghĩa là. (Vé không hoàn tiền. Nghĩa là bạn không lấy lại được tiền.)', ['tell', 'speak', 'talk'])
    ]),

    /* ===== CHIA TỪ ===== */
    S('Chia dạng đúng của động từ: V-ing sau thus, as well as, besides', 2, 'Chia động từ trong ngoặc. Nhớ: giới từ + V-ing; dấu phẩy + thus + V-ing.', [
      f('The new app answers calls at night, thus ____ (save) staff time.', 'saving', ', thus + <b>V-ing</b>. (Ứng dụng mới trả lời cuộc gọi ban đêm, nhờ đó tiết kiệm thời gian của nhân viên.)', ['saves', 'saved', 'to save']),
      f('As well as ____ (write) novels, he paints portraits.', 'writing', 'As well as đầu câu + <b>V-ing</b>. (Ngoài viết tiểu thuyết, ông ấy còn vẽ chân dung.)', ['writes', 'wrote', 'write']),
      f('Besides ____ (be) noisy, the machine wastes power.', 'being', 'besides + <b>V-ing</b>. (Ngoài việc ồn, chiếc máy còn tốn điện.)', ['is', 'be', 'was']),
      f('In addition to ____ (win) the cup, the team broke a record.', 'winning', 'in addition <b>to</b> + V-ing. (Ngoài việc giành cúp, đội còn phá kỷ lục.)', ['win', 'won', 'wins']),
      f('The river changed its course, thus ____ (form) a small lake.', 'forming', ', thus + <b>V-ing</b>. (Dòng sông đổi hướng, từ đó tạo thành một hồ nhỏ.)', ['forms', 'formed', 'form'])
    ]),
    S('Chia dạng đúng của động từ: liên từ và the fact that', 2, 'Sau liên từ và the fact that là S + V, động từ phải chia thì. Nhìn mệnh đề còn lại để chọn thì.', [
      f('Although she ____ (live) next door, I rarely see her.', 'lives', 'Although + S + V, hiện tại đơn, she → <b>lives</b>. (Mặc dù cô ấy sống ngay bên cạnh, tôi hiếm khi gặp.)', ['living', 'live', 'to live']),
      f('We stayed inside because it ____ (snow) heavily all day.', ['was snowing', 'snowed'], 'because + S + V ở quá khứ → <b>was snowing</b> (hoặc snowed). (Chúng tôi ở trong nhà vì tuyết rơi dày cả ngày.)', ['snowing', 'snows', 'to snow']),
      f('The show was popular despite the fact that it ____ (receive) bad reviews.', ['received', 'had received'], 'the fact that + S + V, quá khứ → <b>received</b>. (Chương trình được yêu thích mặc dù nhận đánh giá xấu.)', ['receiving', 'receives', 'receive']),
      f('The tap was left open, so the water tank ____ (be) empty now.', 'is', 'so + S + V; có now → <b>is</b>. (Vòi bị để mở nên bồn nước giờ hết sạch.)', ['being', 'are', 'be']),
      f('Though he ____ (forget) her name, he remembered her voice.', ['forgot', 'had forgotten'], 'Though + S + V, quá khứ → <b>forgot</b>. (Dù quên tên cô ấy, anh ấy nhớ giọng nói.)', ['forgetting', 'forgets', 'forget'])
    ]),
    S('Chia dạng đúng của từ: danh từ sau due to, despite', 3, 'Sau giới từ là danh từ. Đổi từ trong ngoặc thành danh từ.', [
      f('The picnic was ruined by rain despite our careful ____ (plan).', 'planning', 'careful + danh từ → <b>planning</b>. (Buổi dã ngoại bị mưa phá hỏng dù chúng tôi lên kế hoạch kỹ.)', ['planned', 'planner', 'plannings']),
      f('The bridge collapsed due to the ____ (weak) of its base.', 'weakness', 'the … of → danh từ <b>weakness</b>. (Cây cầu sập do phần móng yếu.)', ['weakly', 'weaken', 'weaker']),
      f('In spite of her ____ (ill), she finished the book.', 'illness', 'her + danh từ → <b>illness</b>. (Dù bị bệnh, cô ấy vẫn hoàn thành cuốn sách.)', ['illy', 'illed', 'ills']),
      f('The flight was cancelled because of ____ (safe) concerns.', 'safety', 'danh từ ghép <b>safety concerns</b> = lo ngại về an toàn. (Chuyến bay bị hủy vì lo ngại an toàn.)', ['safely', 'save', 'safer']),
      f('On account of his ____ (absent), the vote was delayed.', 'absence', 'his + danh từ → <b>absence</b>. (Do anh ấy vắng mặt, cuộc bỏ phiếu bị hoãn.)', ['absently', 'absents', 'absented']),
      f('Owing to the ____ (grow) of the town, a new school is needed.', 'growth', 'the … of → danh từ <b>growth</b>. (Do thị trấn phát triển, cần có một trường mới.)', ['grown', 'grew', 'grower'])
    ]),

    /* ===== ĐIỀN ĐOẠN ===== */
    S('Đọc và điền: mật ong được làm thế nào', 2, 'Đoạn mô tả quy trình (Task 1). Chọn từ nối chỉ trình tự phù hợp.', [
      cz('Producing honey takes several steps. {1}, bees collect sweet liquid from flowers. They {2} carry it back to the hive. {3}, other bees place it in small wax cells. {4} the liquid contains a lot of water, the bees dry it with their wings. {5} that, the cells are closed with wax. {6}, the beekeeper removes the honey and puts it into jars.', [
        [['First', 'Firstly'], 'Bước đầu tiên → <b>First</b>.', ['Finally', 'Although', 'In contrast']],
        ['then', 'Đứng giữa chủ ngữ và động từ, bước tiếp theo → <b>then</b>.', ['after', 'because', 'despite']],
        [['Next', 'After that', 'Then'], 'Bước kế tiếp, có dấu phẩy → <b>Next</b>.', ['At last of', 'However', 'Because']],
        [['Because', 'As', 'Since'], 'Nhiều nước là lý do phải làm khô → <b>Because</b> + S + V.', ['Because of', 'Despite', 'So']],
        ['After', '<b>After that</b> = sau đó.', ['Next', 'Then', 'Finally']],
        [['Finally', 'Lastly'], 'Bước cuối → <b>Finally</b>.', ['Firstly', 'For example', 'Likewise']]
      ], 'Làm ra mật ong cần vài bước. Đầu tiên, ong lấy chất lỏng ngọt từ hoa. Rồi chúng mang về tổ. Tiếp theo, những con ong khác đặt nó vào các ô sáp nhỏ. Vì chất lỏng chứa nhiều nước, ong dùng cánh làm khô nó. Sau đó, các ô được bịt bằng sáp. Cuối cùng, người nuôi ong lấy mật và cho vào lọ.', 'Mật ong được làm thế nào')
    ]),
    S('Đọc và điền: so sánh hai thành phố', 3, 'Đoạn so sánh kiểu Task 1. Chú ý các từ nối tương phản và bổ sung.', [
      cz('The chart compares traffic in two cities. In Alba, most people drive to work. In {1}, residents of Corra usually take the tram. {2} Corra is larger, its streets are quieter. {3} the cheap tickets, the trams are full all day. Alba also has trams; {4}, few people use them. Parking there is free. {5}, petrol costs less than in Corra. Driving is {6} the easier choice.', [
        [['contrast', 'comparison'], 'So sánh hai thành phố → <b>In contrast</b>.', ['addition', 'contrary', 'result']],
        [['Although', 'Though', 'While'], 'Lớn hơn nhưng yên hơn, phía sau S + V → <b>Although</b>.', ['Despite', 'However', 'Because']],
        [['Because of', 'Due to', 'Owing to', 'Thanks to'], 'Vé rẻ (cụm danh từ) là nguyên nhân → <b>Because of</b>.', ['Because', 'Despite', 'So']],
        ['however', 'Dấu chấm phẩy trước, dấu phẩy sau, ý trái nhau → <b>however</b>.', ['although', 'but', 'therefore']],
        [['In addition', 'Moreover', 'Furthermore', 'Besides'], 'Thêm một lý do nữa → <b>In addition</b>.', ['In addition to', 'In contrast', 'On the contrary']],
        [['therefore', 'thus', 'consequently'], 'Đứng sau be, nêu kết luận → <b>therefore</b>.', ['because', 'however of', 'such as']]
      ], 'Biểu đồ so sánh giao thông ở hai thành phố. Ở Alba, phần lớn mọi người lái xe đi làm. Ngược lại, cư dân Corra thường đi tàu điện. Mặc dù Corra lớn hơn, đường phố ở đó yên tĩnh hơn. Nhờ vé rẻ, tàu điện đông cả ngày. Alba cũng có tàu điện; tuy nhiên, ít người dùng. Ở đó đỗ xe miễn phí. Thêm vào đó, xăng rẻ hơn ở Corra. Vì vậy, lái xe là lựa chọn dễ hơn.', 'So sánh hai thành phố')
    ]),
    S('Đọc và điền: làm việc tại nhà', 3, 'Đoạn bài luận. Mỗi chỗ trống thuộc một nhóm nghĩa khác nhau.', [
      cz('Working from home has clear benefits. {1}, employees do not spend hours in traffic. {2}, they can eat healthy meals in their own kitchen. Some people, {3}, feel lonely after a few months. {4} having more free time, they miss their colleagues. They may also work longer, {5} becoming more tired than before. Many companies now ask staff to come in twice a week. In {6} words, they mix the two styles.', [
        [['Firstly', 'First'], 'Liệt kê lợi ích thứ nhất, phía dưới có lợi ích thứ hai → <b>Firstly</b>.', ['However', 'Finally', 'Consequently']],
        [['Secondly', 'Second'], 'Lợi ích thứ hai → <b>Secondly</b>.', ['In contrast', 'On the contrary', 'As a result']],
        ['however', 'Chen giữa hai dấu phẩy, ý trái nhau → <b>however</b>.', ['although', 'therefore', 'because']],
        [['Despite', 'In spite of'], 'Phía sau là V-ing (having), ý trái nhau → <b>Despite</b>.', ['Although', 'Because of', 'However']],
        [['thus', 'thereby'], 'Dấu phẩy + … + V-ing nêu kết quả → <b>thus</b> becoming.', ['so', 'because', 'although']],
        ['other', '<b>In other words</b> = nói cách khác.', ['another', 'others', 'such']]
      ], 'Làm việc tại nhà có những lợi ích rõ ràng. Thứ nhất, nhân viên không mất hàng giờ trên đường. Thứ hai, họ có thể ăn uống lành mạnh trong bếp nhà mình. Tuy nhiên, một số người thấy cô đơn sau vài tháng. Dù có nhiều thời gian rảnh hơn, họ nhớ đồng nghiệp. Họ cũng có thể làm lâu hơn, từ đó mệt hơn trước. Nhiều công ty giờ yêu cầu nhân viên đến hai lần mỗi tuần. Nói cách khác, họ kết hợp hai kiểu.', 'Làm việc tại nhà')
    ]),

    /* ===== CHỌN ===== */
    S('Chọn đáp án: bốn trạng ngữ tương phản dễ nhầm', 3, 'Phân biệt nevertheless, in contrast, on the other hand, on the contrary.', [
      m('The soup isn’t too salty. ___, it needs more salt.', ['On the contrary', 'In addition', 'Similarly', 'As a result'], 'Bác bỏ ý “mặn” → <b>On the contrary</b>. (Súp không mặn quá. Trái lại, nó cần thêm muối.)'),
      m('Boys chose football. ___, most girls chose tennis.', ['In contrast', 'On the contrary', 'Nevertheless of', 'For instance'], 'So sánh hai nhóm → <b>In contrast</b>. (Con trai chọn bóng đá. Ngược lại, phần lớn con gái chọn quần vợt.)'),
      m('The path was icy. ___, she ran all the way.', ['Nevertheless', 'In contrast', 'Therefore', 'In other words'], 'Đường trơn là thật mà vẫn chạy → <b>Nevertheless</b>. (Đường đóng băng. Dù vậy, cô ấy vẫn chạy suốt chặng.)'),
      m('Living alone gives you freedom. ___, it can be expensive.', ['On the other hand', 'On the contrary', 'As a result', 'Likewise'], 'Mặt kia của cùng vấn đề → <b>On the other hand</b>. (Sống một mình cho bạn tự do. Mặt khác, nó có thể tốn kém.)'),
      m('You can pay by card. ___, you can use cash.', ['Alternatively', 'On the contrary', 'Nevertheless', 'Consequently'], 'Đưa ra lựa chọn khác → <b>Alternatively</b>. (Bạn có thể trả bằng thẻ. Hoặc bạn có thể dùng tiền mặt.)'),
      m('He isn’t shy. ___, he talks to everyone.', ['On the contrary', 'On the other hand', 'In spite of', 'Alternatively'], 'Bác bỏ ý “nhút nhát” → <b>On the contrary</b>. (Anh ấy không nhút nhát. Trái lại, anh ấy nói chuyện với tất cả mọi người.)')
    ]),
    S('Chọn đáp án: also, i.e., e.g., finally, such as', 2, 'Những từ nhỏ hay dùng sai trong phần lý thuyết.', [
      m('Câu nào đặt also đúng chỗ?', ['The garden is also open on Sundays.', 'The garden also is open on also Sundays.', 'The garden is open also on the.', 'The also garden is open on Sundays.'], 'also đứng <b>sau be</b>. (Khu vườn cũng mở cửa vào Chủ nhật.)'),
      m('The prize goes to the youngest player, ___ Tam, who is nine.', ['i.e.', 'e.g.', 'such as', 'for instance of'], 'Chỉ có đúng một người → <b>i.e.</b> (tức là). (Giải thưởng dành cho người chơi nhỏ tuổi nhất, tức là Tâm, chín tuổi.)'),
      m('Bring something to read, ___ a magazine or a novel.', ['e.g.', 'i.e.', 'that is to say', 'in other words'], 'Nêu vài ví dụ → <b>e.g.</b> (Mang theo thứ gì đó để đọc, ví dụ tạp chí hoặc tiểu thuyết.)'),
      m('We waited for two hours and ___ the bus came.', ['at last', 'firstly', 'lastly of', 'secondly'], 'Cuối cùng cũng đến sau khi chờ lâu → <b>at last</b>. (Chúng tôi chờ hai tiếng và cuối cùng xe buýt cũng đến.)'),
      m('Câu nào đúng?', ['She likes sour fruit such as lemons.', 'She likes sour fruit such as she eats lemons.', 'She likes sour fruit for example as lemons.', 'She likes such sour fruit lemons as.'], 'such as + <b>danh từ</b>, không phải cả câu. (Cô ấy thích trái cây chua như chanh.)'),
      m('Trong bài luận, từ nào KHÔNG nên dùng để thêm một luận điểm?', ['Anyway', 'Moreover', 'In addition', 'Furthermore'], '<b>Anyway</b> = dù sao thì, dùng để đổi chủ đề khi nói. Ba từ còn lại đều là “hơn nữa”.')
    ]),

    /* ===== NỐI ===== */
    S('Nối từ nối với nhóm nghĩa', 1, 'Xếp từng từ nối vào đúng nhóm trong bảng tổng kết.', [
      match('Từ nối này thuộc nhóm nào?', ['likewise', 'after that', 'owing to', 'hence', 'though'], ['bổ sung, giống nhau', 'trình tự', 'nguyên nhân', 'kết quả', 'tương phản'], 'likewise = tương tự, after that = sau đó, owing to = do, hence = vì thế, though = mặc dù.'),
      match('Nối từ với nghĩa:', ['besides', 'consequently', 'alternatively', 'that is to say', 'anyway'], ['hơn nữa', 'do đó', 'hoặc là', 'nghĩa là', 'dù sao thì'], 'besides = hơn nữa, consequently = do đó, alternatively = hoặc là, that is to say = nghĩa là, anyway = dù sao thì.'),
      match('Nối từ với loại từ:', ['yet', 'nevertheless', 'on account of'], ['liên từ', 'trạng từ', 'giới từ'], '<b>yet</b> + S + V, <b>nevertheless</b> + dấu phẩy, <b>on account of</b> + danh từ. (yet = vậy mà, nevertheless = dù vậy, on account of = do)')
    ]),
    S('Nối câu: nguyên nhân với kết quả', 2, 'Chọn nửa sau hợp nghĩa và đúng ngữ pháp.', [
      match('Nối hai nửa câu:', ['The shop was closed, so', 'The shop was closed because', 'The shop was closed due to', 'The shop was closed. As a result,'], ['I went home.', 'it was a holiday.', 'a power cut.', 'customers had to go elsewhere.'], 'Cửa hàng đóng cửa nên tôi về nhà. / …vì hôm đó là ngày lễ. / …do mất điện. / Cửa hàng đóng cửa. Kết quả là khách phải đi nơi khác.'),
      match('Nối hai nửa câu:', ['The team bought a faster printer,', 'The printer was slow;', 'The printer is slow because of'], ['thus saving an hour a day.', 'therefore, the team replaced it.', 'its age.'], 'Nhóm mua máy in nhanh hơn, nhờ đó tiết kiệm một giờ mỗi ngày. / Máy in chậm; vì vậy, nhóm đã thay nó. / Máy in chậm vì đã cũ.'),
      match('Nối câu trước với câu sau:', ['Nam missed every lesson.', 'The stairs are very steep.', 'The tea has no sugar.'], ['Consequently, he failed.', 'Nevertheless, Grandma climbs them daily.', 'In other words, it is healthy.'], 'Nam bỏ mọi buổi học. Hậu quả là trượt. / Cầu thang rất dốc. Dù vậy, bà leo mỗi ngày. / Trà không đường. Nói cách khác, nó tốt cho sức khỏe.')
    ]),
    S('Nối quy tắc dấu câu với ví dụ', 2, 'Chọn quy tắc giải thích đúng cho từng câu.', [
      match('Câu này theo quy tắc nào?', ['If it rains, we will stay.', 'We will stay if it rains.', 'It rained; however, we left.', 'It rained, but we left.'], ['mệnh đề phụ đứng đầu → có phẩy', 'mệnh đề phụ đứng sau → không phẩy', 'trạng từ nối sau dấu chấm phẩy', 'phẩy trước liên từ nối hai câu'], 'Nếu mưa, chúng tôi sẽ ở lại. / Chúng tôi sẽ ở lại nếu mưa. / Trời mưa; tuy nhiên, chúng tôi đã đi. / Trời mưa nhưng chúng tôi đã đi.'),
      match('Vị trí của trạng từ trong câu:', ['Therefore, costs are high.', 'Costs are therefore high.', 'Costs are high, however.'], ['đầu câu, có dấu phẩy', 'sau động từ be', 'cuối câu, có phẩy phía trước'], 'Hai câu đầu: Vì vậy, chi phí cao. Câu cuối: Tuy nhiên, chi phí cao.'),
      match('Nối từ khi nói với từ khi viết trang trọng:', ['plus', 'so', 'but', 'then (các bước)'], ['moreover', 'hence', 'nevertheless', 'after that'], 'plus = thêm nữa, so = vì vậy, but = nhưng, then = rồi.')
    ]),

    /* ===== SẮP XẾP ===== */
    S('Sắp xếp thành câu có từ nối bổ sung', 1, ORD, [
      o('The book is funny and it is useful.', 'Cuốn sách hài hước và hữu ích.', '<b>and</b> nối hai mệnh đề.'),
      o('The museum also offers free tours.', 'Bảo tàng còn có các tour miễn phí.', 'also đứng <b>trước động từ thường</b>.'),
      o('In addition, the staff were very kind.', 'Thêm vào đó, nhân viên rất tốt bụng.', '<b>In addition,</b> + S + V.'),
      o('Besides cooking, he enjoys gardening.', 'Ngoài nấu ăn, anh ấy thích làm vườn.', '<b>Besides</b> + V-ing.'),
      o('Similarly, sales fell in Italy.', 'Tương tự, doanh số giảm ở Ý.', '<b>Similarly,</b> + S + V.')
    ]),
    S('Sắp xếp thành câu có từ nối nguyên nhân, kết quả', 2, ORD, [
      o('The crops failed due to a long drought.', 'Mùa màng thất bát do hạn hán kéo dài.', '<b>due to</b> + cụm danh từ.'),
      o('As a result, many animals lost their homes.', 'Kết quả là nhiều động vật mất nơi ở.', '<b>As a result,</b> + S + V.'),
      o('The valve broke, thus flooding the kitchen.', 'Cái van hỏng, từ đó làm ngập bếp.', ', <b>thus</b> + V-ing.'),
      o(['She was ill, so she stayed in bed.'], 'Cô ấy ốm nên nằm trên giường.', '<b>so</b> + kết quả.'),
      o('The results are therefore not reliable.', 'Vì vậy, các kết quả không đáng tin cậy.', 'therefore đứng <b>sau be</b>.')
    ]),
    S('Sắp xếp thành câu có từ nối tương phản, ví dụ', 2, ORD, [
      o('Despite feeling nervous, Lan sang beautifully.', 'Dù thấy hồi hộp, Lan hát rất hay.', '<b>Despite</b> + V-ing.'),
      o('Nevertheless, the project was finished on time.', 'Dù vậy, dự án hoàn thành đúng hạn.', '<b>Nevertheless,</b> + S + V.'),
      o('For instance, bananas grow quickly in warm areas.', 'Ví dụ, chuối mọc nhanh ở vùng ấm.', '<b>For instance,</b> + S + V.'),
      o('He collects small things such as coins.', 'Anh ấy sưu tầm những thứ nhỏ như tiền xu.', '<b>such as</b> + danh từ.'),
      o('In other words, nobody knew the answer.', 'Nói cách khác, không ai biết câu trả lời.', '<b>In other words,</b> + S + V.')
    ]),

    /* ===== SỬA LỖI ===== */
    S('Sửa lỗi sai: thừa từ nối và sai dấu câu', 2, FX, [
      x('Because the shop was busy,', 'so we left', '.', 'we left', 'Đã có Because thì <b>bỏ so</b>. (Vì cửa hàng đông, chúng tôi đi về.)', ['therefore we left', 'and we left']),
      x('Although the film was long,', 'but I enjoyed', 'it.', 'I enjoyed', 'Đã có Although thì <b>bỏ but</b>. (Mặc dù phim dài, tôi thích nó.)', ['yet I enjoyed', 'however I enjoyed']),
      x('The tickets were cheap', ', however,', 'nobody came.', ['. However,', '; however,', ', but', ', yet'], 'Trước however cần <b>dấu chấm</b> hoặc <b>chấm phẩy</b>. (Vé rẻ. Tuy nhiên, không ai đến.)', ['however', ', despite']),
      x('It was dark', ', therefore,', 'we used a torch.', ['. Therefore,', '; therefore,', ', so'], 'Trước therefore cần <b>dấu chấm</b> hoặc <b>chấm phẩy</b>. (Trời tối. Vì vậy, chúng tôi dùng đèn pin.)', ['therefore', ', because']),
      x('Despite', 'of the heat', ', they kept digging.', 'the heat', 'Không có <b>despite of</b>. (Bất chấp cái nóng, họ vẫn đào.)', ['it was hot', 'to the heat'])
    ]),
    S('Sửa lỗi sai: chọn sai nghĩa của từ nối', 3, FX, [
      x('I forgot my key,', 'because', 'I had to wait outside.', 'so', 'Phải chờ bên ngoài là <b>kết quả</b> → so. (Tôi quên chìa khóa nên phải chờ bên ngoài.)', ['although', 'due to']),
      x('Some birds cannot fly,', 'i.e.', 'penguins and ostriches.', ['e.g.', 'for example', 'for example,', 'such as'], 'Chỉ nêu vài ví dụ → <b>e.g.</b> (Một số loài chim không biết bay, ví dụ chim cánh cụt và đà điểu.)', ['that is to say', 'in other words']),
      x('The water isn’t cold.', 'On the other hand', ', it is almost hot.', 'On the contrary', 'Bác bỏ ý “lạnh” → <b>On the contrary</b>. (Nước không lạnh. Trái lại, nó gần như nóng.)', ['In addition', 'As a result']),
      x('The essay has two weak points. Firstly, it is short.', 'At last', ', it has no examples.', ['Secondly', 'Second'], 'Liệt kê điểm thứ hai → <b>Secondly</b>. (Bài luận có hai điểm yếu. Thứ nhất, nó ngắn. Thứ hai, nó không có ví dụ.)', ['In contrast', 'For example']),
      x('You can email us.', 'Nevertheless', ', you can call this number.', 'Alternatively', 'Đưa lựa chọn khác → <b>Alternatively</b>. (Bạn có thể gửi thư điện tử. Hoặc gọi số này.)', ['Consequently', 'On the contrary'])
    ]),

    /* ===== VIẾT LẠI ===== */
    S('Viết lại câu: một ý, ba cách nối', 3, 'Ôn mục 1.4. Đổi loại từ nối nhưng giữ nguyên nghĩa.', [
      r('The room was small, but it felt comfortable.', 'Although', ['Although the room was small, it felt comfortable.'], 'S + V, but S + V → <b>Although</b> S + V, S + V. (Mặc dù phòng nhỏ, nó tạo cảm giác thoải mái.)'),
      r('Although the wind was strong, the boat left.', 'Despite', ['Despite the strong wind, the boat left.'], 'the wind was strong → <b>the strong wind</b>. (Bất chấp gió mạnh, con thuyền vẫn rời bến.)'),
      r('The price is high, but people buy it.', 'Nevertheless', ['The price is high. Nevertheless, people buy it.', 'The price is high; nevertheless, people buy it.'], 'Tách hai câu, <b>Nevertheless,</b>. (Giá cao. Dù vậy, người ta vẫn mua.)'),
      r('It was foggy, so the airport closed.', 'because of', ['The airport closed because of the fog.', 'The airport closed because of fog.', 'Because of the fog, the airport closed.', 'Because of fog, the airport closed.'], 'it was foggy → danh từ <b>the fog</b>. (Sân bay đóng cửa vì sương mù.)'),
      r('He was tired because he worked at night.', 'so', ['He worked at night, so he was tired.'], 'Sau so là kết quả → <b>đổi chỗ hai ý</b>. (Anh ấy làm đêm nên mệt.)')
    ]),
    S('Viết lại câu: the fact that, thus và in addition to', 3, 'Viết lại câu sao cho nghĩa không đổi, dùng từ cho sẵn.', [
      r('Although he was late, he got a seat.', 'Despite the fact that', ['Despite the fact that he was late, he got a seat.', 'He got a seat despite the fact that he was late.'], '<b>Despite the fact that</b> + S + V. (Mặc dù đến muộn, anh ấy vẫn có chỗ.)'),
      r('The trip ended early because the car broke down.', 'due to the fact that', ['The trip ended early due to the fact that the car broke down.', 'Due to the fact that the car broke down, the trip ended early.'], '<b>due to the fact that</b> + S + V. (Chuyến đi kết thúc sớm do xe hỏng.)'),
      r('The tree fell and blocked the road.', 'thus', ['The tree fell, thus blocking the road.'], ', thus + <b>V-ing</b>: blocked → blocking. (Cái cây đổ, từ đó chặn con đường.)'),
      r('She teaches yoga and she runs a shop.', 'In addition to', ['In addition to teaching yoga, she runs a shop.', 'In addition to running a shop, she teaches yoga.'], 'In addition to + <b>V-ing</b>. (Ngoài dạy yoga, cô ấy còn mở cửa hàng.)'),
      r('He plays the drums and he writes songs.', 'As well as', ['As well as playing the drums, he writes songs.', 'As well as writing songs, he plays the drums.'], 'As well as + <b>V-ing</b>. (Ngoài chơi trống, anh ấy còn viết nhạc.)')
    ]),

    /* ===== GỘP CÂU ===== */
    S('Gộp câu: nguyên nhân và kết quả', 2, GOP, [
      c('so', ['The battery was dead.', 'I couldn’t call you.'], 'The battery was dead, so I couldn’t call you.', '…, <b>so</b> + kết quả. (Hết pin nên tôi không gọi cho bạn được.)'),
      c('because', ['The cake fell apart.', 'I forgot the eggs.'], ['The cake fell apart because I forgot the eggs.', 'Because I forgot the eggs, the cake fell apart.'], 'Quên trứng là <b>nguyên nhân</b>. (Bánh bị vỡ vì tôi quên cho trứng.)'),
      c('because of', ['The concert was moved indoors.', 'There was a storm.'], ['The concert was moved indoors because of a storm.', 'The concert was moved indoors because of the storm.', 'Because of a storm, the concert was moved indoors.', 'Because of the storm, the concert was moved indoors.'], 'because of + <b>danh từ</b> (a storm). (Buổi hòa nhạc chuyển vào trong nhà vì có bão.)'),
      c('thus', ['The city planted trees.', 'This reduced the heat.'], ['The city planted trees, thus reducing the heat.'], ', thus + <b>V-ing</b>. (Thành phố trồng cây, nhờ đó giảm nóng.)'),
      c('due to', ['The game was delayed.', 'There was heavy snow.'], ['The game was delayed due to heavy snow.', 'The game was delayed due to the heavy snow.', 'Due to heavy snow, the game was delayed.', 'Due to the heavy snow, the game was delayed.'], 'due to + <b>cụm danh từ</b>. (Trận đấu bị hoãn do tuyết dày.)')
    ]),
    S('Gộp câu: tương phản', 2, GOP, [
      c('but', ['The shoes are beautiful.', 'They hurt my feet.'], 'The shoes are beautiful, but they hurt my feet.', '…, <b>but</b> + ý trái. (Đôi giày đẹp nhưng làm đau chân tôi.)'),
      c('despite', ['He has a broken arm.', 'He drives to work.'], ['Despite having a broken arm, he drives to work.', 'He drives to work despite having a broken arm.', 'Despite his broken arm, he drives to work.', 'He drives to work despite his broken arm.'], 'despite + <b>V-ing / danh từ</b>. (Dù bị gãy tay, anh ấy vẫn lái xe đi làm.)'),
      c('in spite of', ['The road was bad.', 'They arrived early.'], ['In spite of the bad road, they arrived early.', 'They arrived early in spite of the bad road.'], 'the road was bad → <b>the bad road</b>. (Bất chấp đường xấu, họ đến sớm.)'),
      c('although', ['The test was hard.', 'Everyone passed.'], ['Although the test was hard, everyone passed.', 'Everyone passed although the test was hard.'], '<b>Although</b> + S + V. (Mặc dù bài thi khó, ai cũng đậu.)'),
      c('yet', ['The house is a hundred years old.', 'It looks new.'], ['The house is a hundred years old, yet it looks new.', 'The house is a hundred years old yet it looks new.'], '…, <b>yet</b> + điều bất ngờ. (Ngôi nhà trăm tuổi vậy mà trông mới.)')
    ]),
    S('Gộp câu: bổ sung ý', 2, GOP, [
      c('as well as', ['The café sells tea.', 'It sells books.'], ['The café sells tea as well as books.', 'The café sells books as well as tea.', 'As well as selling tea, the café sells books.', 'As well as selling books, the café sells tea.', 'As well as tea, the café sells books.'], 'N + <b>as well as</b> + N. (Quán bán trà cũng như sách.)'),
      c('in addition to', ['She works full time.', 'She studies law at night.'], ['In addition to working full time, she studies law at night.', 'She studies law at night in addition to working full time.'], 'In addition to + <b>V-ing</b>. (Ngoài làm toàn thời gian, cô ấy học luật buổi tối.)'),
      c('and', ['The sun came out.', 'The birds began to sing.'], ['The sun came out, and the birds began to sing.', 'The sun came out and the birds began to sing.'], '<b>and</b> nối hai mệnh đề. (Mặt trời ló ra và chim bắt đầu hót.)'),
      c('besides', ['He repairs clocks.', 'He makes toys.'], ['Besides repairing clocks, he makes toys.', 'Besides making toys, he repairs clocks.', 'He makes toys besides repairing clocks.'], '<b>Besides</b> + V-ing. (Ngoài sửa đồng hồ, ông ấy còn làm đồ chơi.)')
    ]),
    S('Gộp câu: ví dụ và trình tự', 2, GOP, [
      c('such as', ['Some animals sleep all winter.', 'Bears are an example.'], ['Some animals, such as bears, sleep all winter.', 'Some animals such as bears sleep all winter.'], '<b>such as</b> + danh từ, đặt ngay sau animals. (Một số động vật, như gấu, ngủ suốt mùa đông.)'),
      c('such as', ['The shop sells warm clothes.', 'Scarves and gloves are examples.'], ['The shop sells warm clothes such as scarves and gloves.', 'The shop sells warm clothes, such as scarves and gloves.'], 'danh từ chung + <b>such as</b> + ví dụ. (Cửa hàng bán đồ ấm như khăn và găng tay.)'),
      c('and then', ['Wash the rice.', 'Cook it for fifteen minutes.'], ['Wash the rice and then cook it for fifteen minutes.', 'Wash the rice, and then cook it for fifteen minutes.'], '<b>and then</b> nối hai bước. (Vo gạo rồi nấu trong mười lăm phút.)'),
      c('if', ['You may miss the train.', 'In that case, call me.'], ['If you miss the train, call me.', 'Call me if you miss the train.'], '<b>If</b> + S + V, + mệnh đề chính. (Nếu lỡ tàu, hãy gọi cho tôi.)')
    ]),

    /* ===== VIẾT CÂU ===== */
    S('Viết câu với liên từ', 2, VIET, [
      s('Tôi ở nhà vì tôi bị ốm. (stay at home, because, ill)', ['I stayed at home because I was ill.', 'I stay at home because I am ill.', 'I am staying at home because I am ill.', 'I stayed home because I was ill.', 'I stayed at home because I was sick.'], '<b>because</b> + S + V.'),
      s('Căn phòng nhỏ nhưng sạch. (room, small, but, clean)', ['The room is small but clean.', 'The room is small, but it is clean.', 'The room is small but it is clean.', 'The room was small but clean.', 'The room was small, but it was clean.'], '<b>but</b> nối hai tính từ hoặc hai mệnh đề.'),
      s('Mặc dù anh ấy giàu, anh ấy không vui. (Although, rich, happy)', ['Although he is rich, he is not happy.', 'Although he was rich, he was not happy.'], '<b>Although</b> + S + V, không thêm but.'),
      s('Trời lạnh nên tôi mặc áo khoác. (cold, so, wear a coat)', ['It was cold, so I wore a coat.', 'It is cold, so I wear a coat.', 'It is cold, so I am wearing a coat.', 'It was cold, so I was wearing a coat.', "It's cold, so I'm wearing a coat."], '…, <b>so</b> + kết quả.')
    ]),
    S('Viết câu với giới từ', 2, VIET, [
      s('Chúng tôi đến muộn vì kẹt xe. (arrive late, because of, the traffic)', ['We arrived late because of the traffic.', 'Because of the traffic, we arrived late.', 'We arrived late because of traffic.'], '<b>because of</b> + danh từ.'),
      s('Bất chấp cơn mưa, cô ấy đi bộ về nhà. (Despite, rain, walk home)', ['Despite the rain, she walked home.', 'Despite the rain, she walks home.'], '<b>Despite</b> + danh từ.'),
      s('Ngoài tiếng Anh, anh ấy nói tiếng Nhật. (In addition to, English, Japanese)', ['In addition to English, he speaks Japanese.', 'In addition to English, he can speak Japanese.', 'In addition to English, he also speaks Japanese.'], '<b>In addition to</b> + danh từ.'),
      s('Chuyến bay bị hủy do sương mù. (flight, cancel, due to, fog)', ['The flight was cancelled due to fog.', 'The flight was cancelled due to the fog.', 'The flight was canceled due to fog.', 'The flight was canceled due to the fog.', 'The flight has been cancelled due to fog.'], 'was cancelled + <b>due to</b> + danh từ.')
    ]),
    S('Viết câu với trạng từ nối', 3, 'Viết câu thứ hai bằng tiếng Anh, bắt đầu bằng từ nối trong ngoặc.', [
      s('The bag is expensive. Tuy nhiên, nó nhẹ. (However, light)', ['However, it is light.', 'The bag is expensive. However, it is light.', 'However, it is very light.'], '<b>However,</b> + S + V.'),
      s('He lost his job. Vì vậy, anh ấy chuyển về nhà. (Therefore, move home)', ['Therefore, he moved home.', 'He lost his job. Therefore, he moved home.', 'Therefore, he moved back home.'], '<b>Therefore,</b> + S + V.'),
      s('The park is clean. Hơn nữa, nó miễn phí. (Moreover, free)', ['Moreover, it is free.', 'The park is clean. Moreover, it is free.'], '<b>Moreover,</b> + S + V.'),
      s('It didn’t rain. Kết quả là những bông hoa chết. (As a result, flowers, die)', ['As a result, the flowers died.', "It didn't rain. As a result, the flowers died."], '<b>As a result,</b> + S + V.')
    ]),
    S('Viết câu có ví dụ và trình tự', 3, VIET, [
      s('Tôi thích trái cây như xoài và chuối. (like, fruit, such as, mangoes, bananas)', ['I like fruit such as mangoes and bananas.', 'I like fruits such as mangoes and bananas.', 'I like fruit, such as mangoes and bananas.', 'I like fruit such as mangos and bananas.'], '<b>such as</b> + danh từ.'),
      s('Đầu tiên, rửa rau. (First, wash, the vegetables)', ['First, wash the vegetables.', 'First wash the vegetables.'], '<b>First,</b> + câu mệnh lệnh.'),
      s('Cuối cùng, thêm muối. (Finally, add, salt)', ['Finally, add salt.', 'Finally, add the salt.', 'Finally, add some salt.'], '<b>Finally,</b> + bước cuối.'),
      s('Nói cách khác, kế hoạch đã thất bại. (In other words, plan, fail)', ['In other words, the plan failed.', 'In other words, the plan has failed.'], '<b>In other words,</b> + S + V.')
    ]),

    /* ===== ĐỌC HIỂU ===== */
    S('Đọc hiểu: tiệm bánh của bà Liên', 2, DOC, [
      rd(P1, 'What does Mrs Lien do just after the dough has rested?', ['She shapes the loaves.', 'She mixes the dough.', 'She bakes the bread.', 'She opens the shop.'], '<b>After that</b>, she shapes the loaves. (Sau đó, bà tạo hình ổ bánh.)'),
      rd(P1, '“Nevertheless” in the passage shows that:', ['people buy the bread although it costs more', 'people stop buying because it costs more', 'the bread is cheaper than before', 'the queue is short'], 'Đắt hơn là thật, <b>dù vậy</b> vẫn luôn có người xếp hàng.'),
      rd(P1, 'How many reasons do customers give for coming?', ['Two', 'One', 'Three', 'None'], 'Hương vị; <b>in addition</b>, họ thích trò chuyện với bà → hai lý do.'),
      rd(P1, 'Why did Mrs Lien refuse to open a second shop?', ['She is too old, and she prefers one good shop.', 'She has no money for another shop.', 'Her daughter did not want it.', 'The corner is too small.'], '<b>on account of her age</b> (do tuổi tác). <b>Besides</b> thêm lý do thứ hai: một tiệm tốt hơn hai tiệm tệ.')
    ]),
    S('Đọc hiểu: hai ngôi làng bên sông', 3, DOC, [
      rd(P2, 'What is different about young people in the two villages?', ['Those in the north leave; those in the south stay.', 'Those in the south leave; those in the north stay.', 'Both groups leave for the city.', 'Both groups stay.'], '<b>In contrast</b> so sánh hai làng: phía bắc rời đi, phía nam ở lại.'),
      rd(P2, '“On the contrary” is used to reject the idea that:', ['the southern village is richer', 'the southern village has a school', 'the river is wide', 'parents feel safe'], 'Câu trước: không giàu hơn. <b>On the contrary</b>, thu nhập còn thấp hơn một chút.'),
      rd(P2, 'Why has the southern population grown?', ['Because of its school and hospital', 'Because its families earn more', 'Because the river is clean', 'Because houses are empty'], '<b>Owing to these services</b>: nhờ trường học và bệnh viện.'),
      rd(P2, 'What happened as a result of the northern school closing?', ['Families moved away and houses became empty.', 'A hospital was built.', 'Families earned more money.', 'Young people came back.'], '<b>Consequently</b>, các gia đình chuyển đi, <b>thus leaving</b> nhiều nhà bỏ trống.')
    ]),
    S('Đọc hiểu: túi ni-lông', 3, DOC, [
      rd(P3, 'Why do shops like plastic bags?', ['They are cheap and light.', 'They look like jellyfish.', 'They last for years.', 'They use little water.'], 'cheap and light; <b>therefore</b>, shops like them. (Rẻ và nhẹ nên cửa hàng thích.)'),
      rd(P3, '“Such as turtles” tells us that turtles are:', ['one example of animals that eat bags', 'the only animals that eat bags', 'animals that avoid bags', 'animals that eat paper'], '<b>such as</b> = như là: rùa chỉ là một ví dụ.'),
      rd(P3, 'What is surprising about the charge?', ['It is small, but it works well.', 'It is high, and it works well.', 'It is small, and it has no effect.', 'It is paid by turtles.'], '<b>Despite its low price</b>, the charge works. (Dù mức phí thấp, nó vẫn hiệu quả.)'),
      rd(P3, 'The word “though” introduces:', ['a disadvantage of paper bags', 'another advantage of paper bags', 'an example of a paper bag', 'the price of a paper bag'], 'They are not perfect, <b>though</b>: làm túi giấy tốn nhiều nước. (Tuy vậy, chúng không hoàn hảo.)'),
      rd(P3, 'What does “i.e.” do in the last sentence?', ['It explains exactly what kind of bag is meant.', 'It gives one of many examples.', 'It shows a result.', 'It shows a contrast.'], '<b>i.e.</b> = tức là: nói rõ loại túi vải dùng được nhiều năm.')
    ]),

    /* ===== NGHE CHÉP ===== */
    S('Nghe và chép: bổ sung và trình tự', 1, NGHE, [
      d('The room is bright, and it is also quiet.', '<b>and</b>, <b>also</b>. (Căn phòng sáng và cũng yên tĩnh.)'),
      d('Besides, the food was cold.', '<b>Besides,</b> + câu. (Hơn nữa, đồ ăn bị nguội.)'),
      d('First, boil the water. Then add the tea.', '<b>First, Then</b>. (Đầu tiên, đun nước. Rồi cho trà vào.)'),
      d('In addition, parking is free.', '<b>In addition,</b>. (Thêm vào đó, đỗ xe miễn phí.)'),
      d('Finally, they painted the door.', '<b>Finally,</b>. (Cuối cùng, họ sơn cửa.)')
    ]),
    S('Nghe và chép: nguyên nhân và kết quả', 2, NGHE, [
      d('I was hungry, so I made a sandwich.', '<b>so</b> + kết quả. (Tôi đói nên làm một cái bánh mì kẹp.)'),
      d('The delay was due to bad weather.', 'be + <b>due to</b>. (Sự chậm trễ là do thời tiết xấu.)'),
      d('As a result, the price went up.', '<b>As a result,</b>. (Kết quả là giá tăng.)'),
      d('She cried because the story was sad.', '<b>because</b> + S + V. (Cô ấy khóc vì câu chuyện buồn.)'),
      d('Therefore, we need a new plan.', '<b>Therefore,</b>. (Vì vậy, chúng ta cần kế hoạch mới.)')
    ]),
    S('Nghe và chép: tương phản', 2, NGHE, [
      d('However, the door was locked.', '<b>However,</b>. (Tuy nhiên, cửa bị khóa.)'),
      d('Despite the noise, the baby slept.', '<b>Despite</b> + danh từ. (Bất chấp tiếng ồn, em bé vẫn ngủ.)'),
      d('On the other hand, it saves time.', '<b>On the other hand,</b>. (Mặt khác, nó tiết kiệm thời gian.)'),
      d('He is young, but he is very wise.', '…, <b>but</b>. (Anh ấy trẻ nhưng rất khôn ngoan.)'),
      d('Nevertheless, they never gave up.', '<b>Nevertheless,</b>. (Dù vậy, họ không bao giờ bỏ cuộc.)')
    ]),
    S('Nghe và chép: ví dụ và nói lại', 2, NGHE, [
      d('For example, some birds sleep in the air.', '<b>For example,</b>. (Ví dụ, vài loài chim ngủ khi đang bay.)'),
      d('In other words, the answer is no.', '<b>In other words,</b>. (Nói cách khác, câu trả lời là không.)'),
      d('She loves quiet hobbies such as reading.', '<b>such as</b> + danh từ / V-ing. (Cô ấy thích những thú vui yên tĩnh như đọc sách.)'),
      d('For instance, this lamp uses very little power.', '<b>For instance,</b>. (Ví dụ, cái đèn này dùng rất ít điện.)'),
      d('Anyway, let’s talk about the trip.', '<b>Anyway,</b> dùng khi nói, để đổi chủ đề. (Thôi, nói về chuyến đi nào.)')
    ])
  ]);
})();
