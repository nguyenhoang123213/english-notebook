/* gm-reported.js (v110): chủ điểm Câu gián tiếp: phần Hiểu sâu + bài tập đủ các dạng.
   Lý thuyết nằm ở pack_grammar_reported_lentrinh.json. Cần gmx2.js (window.GX).
   Câu bài tập viết mới, không lặp ví dụ của phần lý thuyết. */
(function () {
  window.GDEEP = window.GDEEP || {};
  window.GDEEP['gm-reported'] = {
    core: "Câu gián tiếp = <b>kể lại lời người khác từ góc nhìn của mình, ở thời điểm của mình</b>. Người kể khác người nói nên <b>đại từ</b> đổi. Lúc kể muộn hơn lúc nói nên <b>thì</b> lùi một bậc. Chỗ kể khác chỗ nói nên <b>here, now, tomorrow</b> đổi thành there, then, the next day. Hiểu ba lý do này thì không cần học thuộc bảng.",
    memo: "<b>Người – Thì – Mốc.</b> Đổi người (I → he / she), lùi thì (am → was, will → would, did → had done), đổi mốc (here → there, tomorrow → the next day). Câu hỏi thì thêm: <b>S đứng trước V, bỏ dấu hỏi</b>.",
    vn: [
      "Tiếng Việt nói “Cô ấy bảo cô ấy <b>mệt</b>”, động từ không đổi. Tiếng Anh phải lùi thì theo said: ✘ <i>She said she is tired</i> (khi kể chuyện đã qua) → ✔ <i>She said she <b>was</b> tired.</i>",
      "“Nói với tôi” làm nhiều bạn viết ✘ <i>He said me</i>. say cần <b>to</b> trước người nghe, tell thì đi thẳng: <i>He said <b>to me</b>… / He <b>told me</b>…</i>",
      "Câu hỏi gián tiếp giữ trật tự như tiếng Việt “hỏi tôi <b>sống ở đâu</b>”, không đảo: ✘ <i>He asked where did I live</i> → ✔ <i>He asked where I <b>lived</b>.</i>",
      "“Hỏi tôi có thích không”: chữ “có… không” chính là <b>if / whether</b>, không được bỏ: ✘ <i>She asked me I liked it</i> → ✔ <i>She asked me <b>if</b> I liked it.</i>",
      "“Bảo tôi đừng đi” không dùng don’t trong câu gián tiếp: ✘ <i>He told me don’t go</i> → ✔ <i>He told me <b>not to go</b>.</i>",
      "“Gợi ý tôi làm…” dễ viết thành ✘ <i>suggest me to do</i>. Đúng là <i>suggest <b>doing</b></i> hoặc <i>suggest <b>that I (should) do</b></i>."
    ],
    steps: [
      "Lời gốc là <b>loại câu gì</b>? Kể → say / tell. Hỏi → ask + if hoặc từ để hỏi. Ra lệnh, nhờ → tell / ask + người + to V.",
      "Ai nói, ai nghe? Đổi <b>I / my</b> theo người nói, <b>you / your</b> theo người nghe.",
      "Động từ tường thuật ở quá khứ (said) hay hiện tại (says)? Hiện tại → giữ nguyên thì.",
      "Quá khứ → <b>lùi một bậc</b> động từ đầu tiên. Bỏ qua bước này nếu có could, would, should, might, câu điều kiện loại 2 và 3, hoặc chân lý.",
      "Tìm here, this, now, today, yesterday, tomorrow, ago… rồi đổi theo bảng.",
      "Là câu hỏi? Kiểm tra lại: <b>S + V</b>, không còn do / does / did, kết thúc bằng dấu chấm."
    ],
    pairs: [
      { a: ["Nhi said she was leaving.", "Nhi nói cô ấy sắp đi."], b: ["Nhi told me she was leaving.", "Nhi nói với tôi cô ấy sắp đi."], why: "<b>say</b> không cần người nghe, <b>tell</b> bắt buộc có người nghe đứng ngay sau." },
      { a: ["He asked if I knew the way.", "Anh ấy hỏi tôi có biết đường không."], b: ["He asked how I knew the way.", "Anh ấy hỏi làm sao tôi biết đường."], why: "Lời gốc không có từ để hỏi (Do you know…?) → <b>if</b>. Lời gốc có từ để hỏi (How do you know…?) → giữ <b>how</b>." },
      { a: ["She asked me where I was going.", "Cô ấy hỏi tôi đang đi đâu. (hỏi thông tin)"], b: ["She asked me to go with her.", "Cô ấy nhờ tôi đi cùng. (yêu cầu)"], why: "ask = <b>hỏi</b> đi với if hoặc từ để hỏi. ask = <b>nhờ, yêu cầu</b> đi với người + to V." },
      { a: ["Bao says he is busy.", "Bảo nói là đang bận. (vừa nói, vẫn đúng)"], b: ["Bao said he was busy.", "Bảo đã nói là bận. (kể chuyện đã qua)"], why: "Động từ tường thuật ở <b>hiện tại</b> → giữ thì. Ở <b>quá khứ</b> → lùi thì." },
      { a: ["He remembered to call her.", "Anh ấy nhớ gọi cho cô ấy."], b: ["He reminded her to call.", "Anh ấy nhắc cô ấy gọi."], why: "<b>remember</b> = tự mình nhớ. <b>remind + người + to V</b> = nhắc người khác, đây mới là động từ tường thuật." }
    ],
    errs: [
      ["She said me that she was busy.", "She told me that she was busy.", "Có người nghe đứng ngay sau → dùng <b>tell</b>. Hoặc nói said <b>to</b> me."],
      ["He asked me where was the post office.", "He asked me where the post office was.", "Câu hỏi gián tiếp dùng trật tự câu kể: <b>S + V</b>."],
      ["They asked did I need a lift.", "They asked if I needed a lift.", "Câu hỏi Yes / No cần <b>if / whether</b>. Bỏ did, lùi need thành needed."],
      ["Mum told me don’t open the oven.", "Mum told me not to open the oven.", "Mệnh lệnh phủ định → <b>not to + V</b>."],
      ["He said he will help us the next day.", "He said he would help us the next day.", "said ở quá khứ → will lùi thành <b>would</b>."],
      ["She suggested me to buy a map.", "She suggested buying a map.", "suggest + <b>V-ing</b>, không đi với người + to V."],
      ["He accused me for breaking the vase.", "He accused me of breaking the vase.", "accuse Sb <b>of</b>. (blame Sb <b>for</b>)"],
      ["She asked me what did I want?", "She asked me what I wanted.", "Bỏ did, lùi thì, và kết thúc bằng <b>dấu chấm</b>."]
    ],
    quiz: [
      { q: "Trang said she ___ her keys.", o: ["loses", "has lost", "had lost", "will lose"], a: 2, why: "said (quá khứ) → lùi thì: have lost / lost → <b>had lost</b>." },
      { q: "The nurse ___ me to roll up my sleeve.", o: ["said", "told", "suggested", "explained"], a: 1, why: "tell + người + to V: bảo ai làm gì." },
      { q: "He asked me ___ I had eaten.", o: ["that", "do", "if", "what did"], a: 2, why: "Câu hỏi có / không → <b>if</b>." },
      { q: "She asked where ___.", o: ["did I park", "I had parked", "had I parked", "do I park"], a: 1, why: "Trật tự câu kể S + V, lùi thì: <b>I had parked</b>." },
      { q: "Nam apologised ___ late.", o: ["to be", "for being", "of being", "that being"], a: 1, why: "apologise <b>for</b> + V-ing." }
    ],
    ielts: {
      x: "Trong IELTS, câu gián tiếp dùng để <b>dẫn ý người khác</b>. Writing Task 2: thay say bằng <b>claim, argue, suggest, point out</b> để bài học thuật hơn; nêu quan điểm vẫn đúng thì dùng thì hiện tại (Some people argue that…). Speaking Part 2: kể lại lời khuyên hoặc cuộc trò chuyện bằng told me, asked me, advised me. Reading: chú ý động từ tường thuật, vì claim (cho là, chưa chắc đúng) khác hẳn admit (thừa nhận).",
      ex: [
        ["Some experts argue that homework does little to improve learning in primary schools.", "Một số chuyên gia lập luận rằng bài tập về nhà không giúp ích nhiều cho việc học ở tiểu học."],
        ["Opponents claim that such a policy would harm small businesses.", "Những người phản đối cho rằng chính sách như vậy sẽ gây hại cho doanh nghiệp nhỏ."],
        ["My uncle advised me to choose a job I would enjoy, and I have never forgotten it.", "Chú tôi khuyên tôi chọn công việc mình thích, và tôi chưa bao giờ quên. (Speaking)"],
        ["The interviewer asked me why I had left my previous job.", "Người phỏng vấn hỏi tôi vì sao tôi nghỉ công việc trước. (Speaking)"]
      ]
    }
  };

  var G = window.GX; if (!G) return;
  var S = G.S, mcq = G.mcq, short = G.short, dict = G.dict, match = G.match;
  /* (that) trong đáp án: chấp nhận cả câu có that và không có that */
  function T(a) { var o = []; [].concat(a).forEach(function (s) { o.push(s.replace('(that) ', '')); if (/\(that\) /.test(s)) o.push(s.replace('(that) ', 'that ')); }); return o; }
  function fill(q, a, exp, op) { var o = G.fill(q, [].concat(a), exp); o.op = op; return o; }
  function fx(pre, bad, post, a, exp, op) { var o = G.fx(pre, bad, post, [].concat(a), exp); o.op = [bad].concat(op); return o; }
  function cz(tx, bl, exp, q) { var o = G.cz(tx, bl.map(function (b) { return [[].concat(b[0]), b[1]]; }), exp, q); o.b.forEach(function (b, j) { b.op = bl[j][2]; }); return o; }
  function rew(s, kw, a, exp) { return G.rew(s, kw, T(a), exp); }
  function order(s, vi, exp) { return { t: 'order', q: 'Sắp xếp các từ thành câu hoàn chỉnh:', a: T(s), vi: vi, exp: exp }; }
  function rd(passage, q, o, a, exp) { var m = mcq(q, o, a, exp); m.ctx = passage; m.rd = true; return m; }

  var P1 = 'On Monday, a new student joined our class. She looked nervous, so I went over to say hello. She told me her name was Diep and that her family had moved to our town the week before. I asked her if she knew anyone at the school. She said she didn’t, so I invited her to have lunch with my friends. At lunch, Khang asked her what she liked doing in her free time. She replied that she could play the violin and that she was looking for a music club. “We need a violinist!” said Khang. He promised to introduce her to the music teacher after school. Before we went back to class, Diep thanked us for being so kind.';
  var P2 = 'Dear Sir or Madam,\nI am writing about my stay at your hotel last weekend. When I booked by phone, your receptionist assured me that my room would have a view of the sea. In fact, it looked out onto a car park. I complained to the man at the front desk, but he refused to change my room. He explained that the hotel was full and suggested that I should come back in the winter. When I asked him whether I could speak to the manager, he told me that she was on holiday. At breakfast the next day, a waiter accused me of taking food out of the restaurant, although I had only taken one apple. Nobody has apologised for this. I would like you to return half of my money.\nYours faithfully,\nPeter Lowe';

  G.add('gm-reported', [
    /* ================= CHIA ĐỘNG TỪ ================= */
    S('Chia động từ: lùi thì trong câu kể', 1, 'Chia động từ trong ngoặc theo quy tắc lùi thì. Lời nói gốc nằm ở đầu câu.', [
      fill('“I love this song.” → Yen said she ____ (love) that song.', 'loved', 'love là hiện tại đơn. said ở quá khứ nên lùi một bậc thành <b>quá khứ đơn</b>: loved.', ['loves', 'had loved', 'would love']),
      fill('“We are waiting for a taxi.” → They said they ____ (wait) for a taxi.', 'were waiting', 'are waiting là hiện tại tiếp diễn → <b>quá khứ tiếp diễn</b>. Chỉ đổi are thành were, waiting giữ nguyên.', ['are waiting', 'had waited', 'waited']),
      fill('“I broke the window.” → The boy said he ____ (break) the window.', 'had broken', 'broke là quá khứ đơn → <b>quá khứ hoàn thành</b> had + VP2: had broken.', ['broke', 'has broken', 'was breaking']),
      fill('“I have never flown before.” → Grandma said she ____ (never / fly) before.', 'had never flown', 'have flown là hiện tại hoàn thành → <b>quá khứ hoàn thành</b>. have đổi thành had, never đứng giữa.', ['has never flown', 'never flew', 'would never fly']),
      fill('“I was cooking dinner.” → Dad said he ____ (cook) dinner.', 'had been cooking', 'was cooking là quá khứ tiếp diễn → <b>quá khứ hoàn thành tiếp diễn</b>: had been + V-ing.', ['was being cooked', 'has been cooking', 'would cook']),
      fill('“My phone doesn’t work.” → Loc said his phone ____ (not / work).', ['didn’t work', 'did not work'], 'doesn’t work là hiện tại đơn phủ định → quá khứ đơn phủ định: <b>didn’t + V nguyên mẫu</b>.', ['doesn’t work', 'hadn’t worked', 'wouldn’t work']),
      fill('“The shop is closed.” → She said the shop ____ (be) closed.', 'was', 'is lùi thành <b>was</b>. closed ở đây là tính từ nên không đổi.', ['is', 'had been', 'would be']),
      fill('“We didn’t see anyone.” → They said they ____ (not / see) anyone.', ['hadn’t seen', 'had not seen'], 'didn’t see là quá khứ đơn → <b>hadn’t + VP2</b>: hadn’t seen.', ['didn’t see', 'haven’t seen', 'wouldn’t see'])
    ]),
    S('Chia động từ: will, can, may, must', 2, 'Viết dạng gián tiếp của cụm động từ trong ngoặc.', [
      fill('“I will send the photos.” → Ly said she ____ (will send) the photos.', 'would send', 'will → <b>would</b>, động từ sau nó giữ nguyên mẫu: would send.', ['will send', 'would sent', 'sent']),
      fill('“I can’t find my glasses.” → Grandpa said he ____ (can’t find) his glasses.', ['couldn’t find', 'could not find'], 'can’t → <b>couldn’t</b> + V nguyên mẫu.', ['can’t find', 'couldn’t found', 'hadn’t found']),
      fill('“It may snow tonight.” → The reporter said it ____ (may snow) that night.', 'might snow', 'may chỉ khả năng → <b>might</b>.', ['may snow', 'might snowed', 'must snow']),
      fill('“I must finish this report.” → Kien said he ____ (must finish) that report.', ['had to finish', 'must finish'], 'must chỉ sự bắt buộc → <b>had to</b>. Giữ must cũng được chấp nhận, nhưng had to rõ nghĩa hơn.', ['has to finish', 'had finish', 'would finish']),
      fill('“You should see a doctor.” → He said I ____ (should see) a doctor.', 'should see', 'should <b>không lùi được nữa</b> nên giữ nguyên.', ['should have seen', 'shall see', 'should saw']),
      fill('“We won’t be late.” → They said they ____ (won’t be) late.', ['wouldn’t be', 'would not be'], 'won’t = will not → <b>wouldn’t</b> + be.', ['won’t be', 'weren’t be', 'hadn’t been']),
      fill('“I could swim at the age of four.” → Uyen said she ____ (could swim) at the age of four.', 'could swim', 'could đã ở dạng quá khứ nên <b>giữ nguyên</b>.', ['can swim', 'would swim', 'could swam']),
      fill('“I will be staying with my aunt.” → Hieu said he ____ (will be staying) with his aunt.', 'would be staying', 'Chỉ đổi từ đầu tiên: will → would. <b>be staying</b> giữ nguyên.', ['will be staying', 'would staying', 'was being stayed'])
    ]),
    S('Chia động từ: to V hay V-ing sau động từ tường thuật', 2, 'Chia động từ trong ngoặc cho đúng cấu trúc của động từ tường thuật.', [
      fill('The mechanic promised ____ (repair) the car by Friday.', 'to repair', 'promise + <b>to V</b>: hứa sẽ làm gì.', ['repairing', 'repair', 'for repairing']),
      fill('Oanh suggested ____ (visit) the old market.', 'visiting', 'suggest + <b>V-ing</b>: gợi ý cùng làm gì. Không dùng to V.', ['to visit', 'visit', 'visited']),
      fill('The suspect denied ____ (steal) the painting.', ['stealing', 'having stolen'], 'deny + <b>V-ing</b>: chối đã làm gì.', ['to steal', 'steal', 'stole']),
      fill('My landlord refused ____ (lower) the rent.', 'to lower', 'refuse + <b>to V</b>: từ chối làm gì.', ['lowering', 'lower', 'of lowering']),
      fill('The trainer warned us ____ (not / touch) the snakes.', 'not to touch', 'warn + người + <b>not to V</b>: cảnh báo ai đừng làm gì.', ['don’t touch', 'to not touching', 'not touching']),
      fill('Hung admitted ____ (copy) his friend’s homework.', ['copying', 'having copied'], 'admit + <b>V-ing</b>: thừa nhận đã làm gì.', ['to copy', 'copy', 'copied']),
      fill('A stranger offered ____ (carry) my suitcase upstairs.', 'to carry', 'offer + <b>to V</b>: ngỏ ý làm giúp.', ['carrying', 'carry', 'me to carry']),
      fill('Our teacher encouraged us ____ (ask) questions.', 'to ask', 'encourage + người + <b>to V</b>: khuyến khích ai làm gì.', ['asking', 'ask', 'that ask']),
      fill('She insisted on ____ (pay) for the meal.', 'paying', 'insist on + <b>V-ing</b>. Sau giới từ on, động từ phải thêm -ing.', ['pay', 'to pay', 'paid'])
    ]),

    /* ================= ĐIỀN TỪ ================= */
    S('Điền đại từ và tính từ sở hữu', 1, 'Điền một từ chỉ người thích hợp vào chỗ trống.', [
      fill('Duc said, “I can’t find my bike.” → Duc said he couldn’t find ____ bike.', 'his', 'my là của người nói. Người nói là Duc và câu đã dùng he → <b>his</b>.', ['my', 'her', 'him']),
      fill('My sister said to me, “You look tired.” → My sister said ____ looked tired.', 'I', 'you là người nghe. Người nghe là “me” → làm chủ ngữ thì thành <b>I</b>.', ['you', 'she', 'me']),
      fill('The twins said, “We live with our uncle.” → The twins said they lived with ____ uncle.', 'their', 'our là của “we” (hai anh em sinh đôi) → they → <b>their</b>.', ['our', 'they', 'his']),
      fill('Lan told Tom, “I will wait for you.” → Lan told Tom she would wait for ____.', 'him', 'you là người nghe Tom (nam), đứng sau giới từ nên dùng tân ngữ <b>him</b>.', ['he', 'you', 'her']),
      fill('I said, “I have finished my drawing.” → I said I had finished ____ drawing.', 'my', 'Kể lại lời của <b>chính mình</b> thì giữ nguyên my.', ['his', 'your', 'mine']),
      fill('Mrs Hoa told us, “Your essays are excellent.” → Mrs Hoa told us that ____ essays were excellent.', 'our', 'your là của người nghe. Người nghe là “us” → <b>our</b>.', ['your', 'their', 'ours']),
      fill('Emma said, “That umbrella is mine.” → Emma said that umbrella was ____.', 'hers', 'mine là đại từ sở hữu của người nói. Emma là nữ → <b>hers</b>, không dùng her vì phía sau không có danh từ.', ['her', 'mine', 'his']),
      fill('The girls said, “Our coach trusts us.” → The girls said their coach trusted ____.', 'them', 'us là tân ngữ của “we” → <b>them</b>.', ['us', 'they', 'their'])
    ]),
    S('Điền từ chỉ thời gian và nơi chốn', 1, 'Người kể thuật lại ở một ngày khác và một nơi khác. Điền cụm từ thay cho từ in trong lời nói gốc.', [
      fill('“I’m flying to Seoul tomorrow.” → Thao said she was flying to Seoul ____.', ['the next day', 'the following day', 'the day after'], 'tomorrow → <b>the next day / the following day</b> (hôm sau).', ['the day before', 'that day', 'yesterday']),
      fill('“I met your cousin yesterday.” → Phuc said he had met my cousin ____.', ['the day before', 'the previous day'], 'yesterday → <b>the day before / the previous day</b> (hôm trước).', ['the next day', 'that day', 'a day ago']),
      fill('“You can leave your bags here.” → The guard said we could leave our bags ____.', 'there', 'here (ở đây) → <b>there</b> (ở đó) vì người kể đã ở chỗ khác.', ['here', 'then', 'that']),
      fill('“I’m not hungry now.” → Nam said he wasn’t hungry ____.', ['then', 'at that moment', 'at that time'], 'now → <b>then</b> (lúc đó).', ['now', 'there', 'already']),
      fill('“We got married ten years ago.” → They said they had got married ten years ____.', ['before', 'earlier'], 'ago tính từ bây giờ. Tính từ một mốc trong quá khứ phải dùng <b>before / earlier</b>.', ['ago', 'after', 'later']),
      fill('“I’m starting a new job next week.” → Son said he was starting a new job ____.', ['the following week', 'the next week', 'the week after'], 'next week → <b>the following week</b> (tuần sau đó).', ['the week before', 'last week', 'that week']),
      fill('“These cookies are burnt.” → Mum said ____ cookies were burnt.', 'those', 'these (những cái này) → <b>those</b> (những cái đó), vì cookies là số nhiều.', ['that', 'this', 'them']),
      fill('“There’s a concert tonight.” → He said there was a concert ____.', 'that night', 'tonight → <b>that night</b> (tối hôm đó).', ['tonight', 'last night', 'the night before'])
    ]),
    S('Điền say, tell hay ask', 1, 'Điền said, told hoặc asked vào chỗ trống.', [
      fill('The pilot ____ that we would land in ten minutes.', 'said', 'Không có người nghe ngay sau, và là câu kể → <b>said</b>.', ['told', 'asked', 'spoke']),
      fill('Nobody ____ me the meeting was cancelled.', 'told', 'Có người nghe me đứng ngay sau, là câu kể → <b>told</b>.', ['said', 'asked', 'spoke']),
      fill('The customer ____ if the shoes came in black.', 'asked', 'Phía sau có <b>if</b> → câu hỏi gián tiếp → asked.', ['said', 'told', 'answered']),
      fill('She ____ to me that the food was cold.', 'said', 'Có <b>to</b> trước người nghe → said to me. tell không đi với to me.', ['told', 'asked', 'informed']),
      fill('The officer ____ the crowd to move back.', 'told', 'Ra lệnh cho ai làm gì: <b>tell + người + to V</b>. say không có cấu trúc này.', ['said', 'explained', 'spoke']),
      fill('My little brother ____ why the sky was blue.', 'asked', 'Phía sau có từ để hỏi <b>why</b> và không có người nghe → asked.', ['said', 'told', 'answered']),
      fill('He politely ____ me to close the door.', 'asked', 'politely (một cách lịch sự) + người + to V → nhờ: <b>asked</b>.', ['said', 'suggested', 'explained']),
      fill('I ____ my parents that I had passed the test.', 'told', 'Người nghe my parents đứng ngay sau → <b>told</b>.', ['said', 'asked', 'explained'])
    ]),
    S('Điền if, whether hay từ để hỏi', 2, 'Dựa vào lời nói gốc, điền từ nối thích hợp.', [
      fill('“Do you have a map?” → The tourist asked me ____ I had a map.', ['if', 'whether'], 'Câu hỏi có / không (Do you…?) → <b>if / whether</b>.', ['that', 'what', 'do']),
      fill('“Why are you laughing?” → Mum asked me ____ I was laughing.', 'why', 'Đã có từ để hỏi thì <b>giữ nguyên</b>, không thêm if.', ['if why', 'that', 'whether']),
      fill('“How much does it cost?” → I asked the seller ____ it cost.', 'how much', 'Giữ nguyên cả cụm từ để hỏi <b>how much</b>.', ['how', 'if', 'what much']),
      fill('“Did you lock the door?” → He asked me ____ I had locked the door.', ['if', 'whether'], 'Did you…? là câu hỏi có / không → <b>if / whether</b>. Bỏ did.', ['did', 'that', 'when']),
      fill('“Whose coat is this?” → The cleaner asked ____ coat that was.', 'whose', 'Hỏi “của ai” → giữ <b>whose</b> trước danh từ coat.', ['who', 'who’s', 'if']),
      fill('“Will it rain at the weekend?” → She wondered ____ it would rain at the weekend.', ['if', 'whether'], 'wonder (tự hỏi) + <b>if / whether</b> cho câu hỏi có / không.', ['that', 'will', 'what']),
      fill('“When does the library open?” → A boy asked ____ the library opened.', 'when', 'Giữ <b>when</b>. does bị bỏ và open lùi thành opened.', ['when did', 'if', 'that']),
      fill('“Is the water safe to drink?” → We wanted to know ____ the water was safe to drink.', ['whether', 'if'], 'Is…? là câu hỏi có / không → <b>whether / if</b>.', ['that', 'which', 'is'])
    ]),
    S('Điền giới từ sau động từ tường thuật', 2, 'Điền giới từ đúng vào chỗ trống.', [
      fill('The police accused him ____ driving too fast.', 'of', 'accuse Sb <b>of</b> + V-ing: buộc tội ai làm gì.', ['for', 'on', 'about']),
      fill('Aunt Hien thanked me ____ looking after her cat.', 'for', 'thank Sb <b>for</b> + V-ing: cảm ơn ai vì đã làm gì.', ['of', 'about', 'on']),
      fill('Everyone congratulated Nhung ____ passing her driving test.', 'on', 'congratulate Sb <b>on</b> + V-ing: chúc mừng ai vì điều gì.', ['of', 'about', 'with']),
      fill('The neighbours complained ____ the barking dog.', 'about', 'complain <b>about</b> + điều gây khó chịu. complain to đi với người nghe.', ['to', 'of being', 'on']),
      fill('The company apologised ____ sending the wrong size.', 'for', 'apologise <b>for</b> + V-ing: xin lỗi vì đã làm gì. apologise to đi với người.', ['to', 'of', 'about to']),
      fill('Don’t blame me ____ your mistakes.', 'for', 'blame Sb <b>for</b> + việc: đổ lỗi cho ai vì điều gì. Đừng nhầm với accuse of.', ['of', 'on', 'to']),
      fill('My grandfather insisted ____ walking home alone.', 'on', 'insist <b>on</b> + V-ing: khăng khăng đòi làm gì.', ['in', 'to', 'for']),
      fill('A passenger complained ____ the driver about the heat.', 'to', 'the driver là <b>người nghe</b> lời phàn nàn → complain <b>to</b>. Điều phàn nàn đi sau about.', ['about', 'with', 'for'])
    ]),

    /* ================= ĐOẠN VĂN ================= */
    S('Đọc và điền: cuộc gọi của chị gái', 2, 'Lời chị gái nói qua điện thoại tuần trước được kể lại. Chọn từ đúng cho từng chỗ trống.', [
      cz('My sister called from Da Nang last Sunday. She said she {1} a wonderful time and that the weather {2} perfect all week. She told me she {3} a boat trip the day before and had seen dolphins. I asked her {4} she was going to bring me a present. She laughed and said she {5} already bought one. Then she asked me {6} our parents were. I told her they {7} in the garden. She promised {8} us again the next day.', [
        ['was having', '“I <b>am having</b> a wonderful time.” → hiện tại tiếp diễn lùi thành <b>was having</b>.', ['is having', 'will have', 'has']],
        ['had been', '“The weather <b>has been</b> perfect all week.” → has been lùi thành <b>had been</b>.', ['has been', 'is', 'will be']],
        ['had taken', '“I <b>took</b> a boat trip yesterday.” → quá khứ đơn lùi thành <b>had taken</b>. Có the day before và had seen đi cùng.', ['takes', 'has taken', 'would take']],
        [['if', 'whether'], 'Câu hỏi gốc: “Are you going to bring me a present?” là câu hỏi có / không → <b>if</b>.', ['that', 'what', 'when']],
        ['had', '“I <b>have</b> already bought one.” → have lùi thành <b>had</b>.', ['has', 'would', 'was']],
        ['how', '“How are our parents?” → giữ từ để hỏi <b>how</b>, rồi đến chủ ngữ our parents và động từ were.', ['if how', 'that', 'what']],
        ['were', '“They <b>are</b> in the garden.” → are lùi thành <b>were</b>.', ['are', 'have been', 'will be']],
        ['to call', 'promise + <b>to V</b>: hứa sẽ gọi.', ['calling', 'call', 'for calling']]
      ], 'Tất cả lời kể đều theo động từ quá khứ (said, told, asked) nên thì trong lời nói đều lùi một bậc.')
    ]),
    S('Đọc và điền: buổi phỏng vấn xin việc', 3, 'Đọc cả đoạn rồi chọn từ đúng cho từng chỗ trống.', [
      cz('Yesterday I had a job interview at a bookshop. First, the manager invited me {1} down. She asked me why I {2} to work there, and I explained that I {3} books since I was a child. Next, she asked whether I {4} work at weekends. I {5} her that Saturdays were fine but Sundays were difficult. She {6} me not to worry because the shop closed on Sundays. At the end, she thanked me {7} coming and said that she {8} me by email within three days.', [
        ['to sit', 'invite + người + <b>to V</b>: mời ai làm gì.', ['sitting', 'sit', 'that sit']],
        ['wanted', '“Why <b>do you want</b> to work here?” → bỏ do, lùi want thành <b>wanted</b>, chủ ngữ I đứng trước.', ['did want', 'want to', 'had want']],
        ['had loved', '“I <b>have loved</b> books since I was a child.” → have loved lùi thành <b>had loved</b>. Sau since giữ nguyên was.', ['have loved', 'would love', 'am loving']],
        ['could', '“<b>Can</b> you work at weekends?” → can lùi thành <b>could</b>.', ['can', 'may', 'must']],
        ['told', 'Người nghe her đứng ngay sau → <b>told</b>.', ['said', 'explained', 'replied']],
        ['told', 'Mệnh lệnh “Don’t worry” → <b>tell</b> + người + not to V.', ['said', 'suggested', 'explained']],
        ['for', 'thank Sb <b>for</b> + V-ing.', ['of', 'about', 'on']],
        ['would contact', '“I <b>will contact</b> you…” → will lùi thành <b>would</b>.', ['will contact', 'contacts', 'has contacted']]
      ], 'Đoạn này trộn đủ câu kể, câu hỏi, mệnh lệnh và động từ tường thuật riêng (invite, thank).')
    ]),

    /* ================= CHỌN ĐÁP ÁN ================= */
    S('Chọn đáp án: câu kể gián tiếp đúng', 1, 'Chọn câu gián tiếp đúng với lời nói gốc.', [
      mcq('Giang said, “I need a new bag.”', ['Giang said she needed a new bag.', 'Giang said I needed a new bag.', 'Giang said she need a new bag.', 'Giang told she needed a new bag.'], 0, 'I → she, need → <b>needed</b>. Câu cuối sai vì told phải có người nghe.'),
      mcq('They said, “We are moving house next month.”', ['They said we were moving house the next month.', 'They said they were moving house the following month.', 'They said they have moved house the following month.', 'They said they were moving house last month.'], 1, 'we → they, are moving → <b>were moving</b>, next month → <b>the following month</b>.'),
      mcq('Hai said to Lien, “I saw you at the cinema.”', ['Hai told Lien he saw you at the cinema.', 'Hai told Lien she had seen him at the cinema.', 'Hai told Lien he had seen her at the cinema.', 'Hai said Lien he had seen her at the cinema.'], 2, 'I là Hai → he, you là Lien → her, saw → <b>had seen</b>. Câu cuối sai vì said cần to trước Lien.'),
      mcq('“I’ll clean my room tomorrow,” Bin said.', ['Bin said he will clean his room the next day.', 'Bin said he would clean his room the next day.', 'Bin said he would clean my room tomorrow.', 'Bin said he cleaned his room the day before.'], 1, 'will → <b>would</b>, my → his, tomorrow → <b>the next day</b>.'),
      mcq('“This is my favourite place,” she told me.', ['She told me that was her favourite place.', 'She told me this is my favourite place.', 'She told that was her favourite place.', 'She told me that had been my favourite place.'], 0, 'this → that, is → <b>was</b>, my → her. Câu thứ ba thiếu người nghe sau told.'),
      mcq('“We haven’t eaten yet,” the children said.', ['The children said they didn’t eat yet.', 'The children said they hadn’t eaten yet.', 'The children said we hadn’t eaten yet.', 'The children said they wouldn’t eat yet.'], 1, 'haven’t eaten → <b>hadn’t eaten</b>. yet (vẫn chưa) giữ nguyên.'),
      mcq('“I was sleeping when the phone rang,” Tam said.', ['Tam said he had been sleeping when the phone rang.', 'Tam said he has been sleeping when the phone rang.', 'Tam said he would be sleeping when the phone rang.', 'Tam said he is sleeping when the phone rang.'], 0, 'was sleeping → <b>had been sleeping</b>. Động từ sau when (rang) thường giữ nguyên.')
    ]),
    S('Chọn đáp án: có lùi thì hay không', 2, 'Chọn đáp án đúng. Để ý động từ tường thuật và loại lời nói.', [
      mcq('Our science teacher said that water ___ at 100°C.', ['boils', 'had boiled', 'would boil', 'is boiling'], 0, 'Chân lý luôn đúng → <b>giữ hiện tại đơn</b>: boils.'),
      mcq('Dad always says that breakfast ___ the most important meal.', ['is', 'had been', 'would be', 'being'], 0, 'says ở <b>hiện tại</b> → giữ nguyên thì: is.'),
      mcq('Ngan said she ___ happier if she lived near the beach.', ['will be', 'would be', 'had been', 'is'], 1, 'Lời gốc: “I <b>would be</b> happier if I lived near the beach.” Câu điều kiện loại 2 giữ nguyên.'),
      mcq('The vet said the dog ___ go out for a week.', ['shouldn’t', 'shouldn’t to', 'shouldn’t have', 'shan’t to'], 0, 'should <b>không lùi</b>, và đi với V nguyên mẫu: shouldn’t go.'),
      mcq('Cuong said he wished he ___ play the guitar.', ['can', 'could', 'will', 'could have'], 1, 'Lời gốc: “I wish I <b>could</b> play the guitar.” Phần sau wish giữ nguyên.'),
      mcq('She said she had cut her finger while she ___ onions.', ['is chopping', 'was chopping', 'would chop', 'has chopped'], 1, 'Mệnh đề <b>while</b> ở quá khứ thường giữ nguyên: was chopping. Mệnh đề chính đã lùi: cut → had cut.'),
      mcq('“You had better leave early,” he said. → He said I ___ leave early.', ['have better', 'had better', 'would better', 'had had better'], 1, '<b>had better</b> (tốt hơn hết nên) không đổi.'),
      mcq('In his latest message, Vinh says he ___ home next Friday.', ['would come', 'is coming', 'had come', 'was coming'], 1, 'says ở hiện tại → giữ thì hiện tại tiếp diễn chỉ kế hoạch: <b>is coming</b>, và next Friday cũng giữ nguyên.')
    ]),
    S('Chọn đáp án: câu hỏi gián tiếp', 2, 'Chọn đáp án đúng để hoàn thành câu.', [
      mcq('The hairdresser asked me how short ___ my hair.', ['did I want', 'I wanted', 'do I want', 'I did wanted'], 1, 'Sau cụm từ để hỏi là <b>S + V</b>, bỏ do, lùi want → wanted.'),
      mcq('He asked ___ anyone had seen his cat.', ['that', 'if', 'did', 'what'], 1, 'Câu hỏi có / không “Has anyone seen my cat?” → <b>if</b>.'),
      mcq('She wanted to know what time ___.', ['did the show start', 'the show started', 'does the show start', 'started the show'], 1, 'Trật tự câu kể: <b>the show started</b>. Không dùng did.'),
      mcq('The teacher asked who ___ the window.', ['had opened', 'did open', 'had he opened', 'does open'], 0, 'who chính là <b>chủ ngữ</b> nên động từ đứng ngay sau, chỉ lùi thì: opened → had opened.'),
      mcq('I asked Trinh ___ to the meeting the day before.', ['why hadn’t she come', 'why she hadn’t come', 'if why she hadn’t come', 'why didn’t she come'], 1, 'why + <b>S + V</b>: she hadn’t come. Không đảo ngữ, không thêm if.'),
      mcq('“Can I try this on?” the girl asked. → The girl asked ___ that on.', ['if she could try', 'if could she try', 'can she try', 'if I can try'], 0, 'if + S + V: <b>she could try</b>. I là the girl → she, can → could.'),
      mcq('Which sentence is correct?', ['He asked me where did I work.', 'He asked me where I worked?', 'He asked me where I worked.', 'He asked to me where I worked.'], 2, 'Trật tự S + V, lùi thì, và kết thúc bằng <b>dấu chấm</b>. ask không đi với to trước người nghe.'),
      mcq('They asked us how many languages ___.', ['could we speak', 'we could speak', 'can we speak', 'we can spoke'], 1, 'how many languages là cụm từ để hỏi, sau đó là <b>we could speak</b>.')
    ]),
    S('Chọn đáp án: động từ tường thuật hợp nghĩa', 2, 'Đọc lời nói gốc rồi chọn động từ diễn tả đúng mục đích của lời nói.', [
      mcq('“I’m sorry I shouted at you.” → Thuy ___ for shouting at me.', ['apologised', 'thanked', 'complained', 'refused'], 0, 'I’m sorry = xin lỗi → <b>apologise for</b> + V-ing.'),
      mcq('“Shall I help you with the dishes?” → Phat ___ to help me with the dishes.', ['refused', 'offered', 'suggested', 'asked me'], 1, 'Shall I…? = ngỏ ý làm giúp → <b>offer to V</b>.'),
      mcq('“No, I won’t lend you my motorbike.” → He ___ to lend me his motorbike.', ['promised', 'agreed', 'refused', 'offered'], 2, 'No, I won’t = từ chối → <b>refuse to V</b>.'),
      mcq('“Let’s have a picnic.” → Quynh ___ having a picnic.', ['invited', 'suggested', 'promised', 'told'], 1, 'Let’s = rủ, gợi ý → <b>suggest V-ing</b>.'),
      mcq('“You took my pen!” → She ___ me of taking her pen.', ['blamed', 'accused', 'warned', 'reminded'], 1, 'Buộc tội ai làm gì, đi với <b>of</b> → accuse. blame đi với for.'),
      mcq('“Don’t forget to buy milk.” → Mum ___ me to buy milk.', ['reminded', 'remembered', 'forgot', 'explained'], 0, 'Don’t forget = nhắc → <b>remind + người + to V</b>. remember là tự mình nhớ.'),
      mcq('“If I were you, I’d book early.” → The agent ___ me to book early.', ['threatened', 'advised', 'promised', 'apologised'], 1, 'If I were you = lời khuyên → <b>advise + người + to V</b>.'),
      mcq('“The road is icy, so be careful!” → He ___ us that the road was icy.', ['warned', 'invited', 'congratulated', 'thanked'], 0, 'Báo trước mối nguy hiểm → <b>warn + người + that</b>.'),
      mcq('“Yes, it was me who ate the cake.” → Bao ___ eating the cake.', ['denied', 'admitted', 'offered', 'refused'], 1, 'Yes, it was me = thừa nhận → <b>admit V-ing</b>. deny là chối, ngược nghĩa.')
    ]),

    /* ================= NỐI ================= */
    S('Nối lời nói với động từ tường thuật', 1, 'Chọn động từ phù hợp với từng lời nói.', [
      match('Mỗi câu nói thể hiện mục đích gì?', ['“I will never lie to you again.”', '“Would you like to come to my party?”', '“Well done on your new job!”', '“This room is freezing and dirty!”', '“Give me the money or I’ll call your parents!”', '“I didn’t touch your computer!”'], ['promise (hứa)', 'invite (mời)', 'congratulate (chúc mừng)', 'complain (phàn nàn)', 'threaten (đe dọa)', 'deny (chối)'], 'I will never… = hứa. Would you like to…? = mời. Well done = chúc mừng. Chê phòng lạnh, bẩn = phàn nàn. …or I’ll… = đe dọa. I didn’t… = chối.')
    ]),
    S('Nối động từ tường thuật với cấu trúc', 2, 'Chọn phần theo sau đúng cấu trúc.', [
      match('Ghép mỗi vế đầu với vế sau đúng ngữ pháp và hợp nghĩa:', ['The witness denied', 'The hotel agreed', 'The shopper accused the cashier', 'The nurse advised my father', 'Our guide explained', 'The singer apologised'], ['knowing the thief.', 'to give us a refund.', 'of giving her the wrong change.', 'to eat less salt.', 'that the temple was closed for repairs.', 'for cancelling the concert.'], 'deny + V-ing · agree + to V · accuse Sb of + V-ing · advise Sb to V · explain that + mệnh đề · apologise for + V-ing.')
    ]),

    /* ================= SẮP XẾP ================= */
    S('Sắp xếp thành câu gián tiếp', 2, 'Sắp xếp các từ đã cho thành câu gián tiếp hoàn chỉnh.', [
      order('The driver said that the bridge was closed.', 'Người lái xe nói rằng cây cầu bị đóng.', 'said + that + S + V lùi thì: the bridge <b>was</b> closed.'),
      order('She asked me what my dog was called.', 'Cô ấy hỏi tôi con chó của tôi tên là gì.', 'what + <b>S (my dog) + V (was called)</b>. Không đảo was lên trước.'),
      order('The dentist told him not to eat sweets.', 'Nha sĩ bảo cậu ấy đừng ăn kẹo.', 'told + người + <b>not to V</b>. not đứng trước to.'),
      order('He wanted to know if we had enough chairs.', 'Anh ấy muốn biết chúng tôi có đủ ghế không.', 'wanted to know + <b>if + S + V</b>.'),
      order('The farmer told us he had sold all his strawberries.', 'Bác nông dân nói với chúng tôi là đã bán hết dâu.', 'told us + S + <b>had + VP2</b>.'),
      order('My aunt reminded me to water the orchids.', 'Dì nhắc tôi tưới hoa lan.', 'remind + người + <b>to V</b>.'),
      order('The librarian asked us to speak more quietly.', 'Cô thủ thư nhờ chúng tôi nói nhỏ hơn.', 'ask + người + <b>to V</b> cho lời nhờ lịch sự.'),
      order('They congratulated her on getting a scholarship.', 'Họ chúc mừng cô ấy đã giành được học bổng.', 'congratulate + người + <b>on + V-ing</b>.')
    ]),

    /* ================= SỬA LỖI ================= */
    S('Sửa lỗi sai: câu kể và câu mệnh lệnh', 1, 'Mỗi câu có một phần gạch chân bị sai. Gõ lại phần đó cho đúng.', [
      fx('Khoi', 'said me', 'that he was moving to Hanoi.', ['told me', 'said to me'], 'say không đi thẳng với người nghe → <b>told me</b> (hoặc said to me).', ['said I', 'told to me']),
      fx('The clerk said the train', 'has already left', '.', 'had already left', 'said ở quá khứ → has left lùi thành <b>had left</b>.', ['already leaves', 'would already left']),
      fx('Mum told me', 'to not play', 'near the road.', 'not to play', 'Phủ định của to V là <b>not to V</b>.', ['don’t play', 'not playing']),
      fx('Dung said he', 'can’t', 'come to the wedding the following Sunday.', ['couldn’t', 'could not'], 'can’t lùi thành <b>couldn’t</b>.', ['can’t to', 'hadn’t']),
      fx('Mr Smith', 'told that', 'he had lived in Africa.', ['said that', 'said'], 'told phải có người nghe. Ở đây không có nên dùng <b>said that</b>.', ['told to', 'asked that']),
      fx('She said she had left her purse at the cafe', 'yesterday', ', so she went back there to look for it.', ['the day before', 'the previous day'], 'Kể chuyện đã qua lâu → yesterday đổi thành <b>the day before</b>.', ['the next day', 'tomorrow']),
      fx('The coach told the players', 'drink', 'more water.', 'to drink', 'tell + người + <b>to V</b>.', ['drinking', 'that drink'])
    ]),
    S('Sửa lỗi sai: câu hỏi gián tiếp', 2, 'Mỗi câu có một phần gạch chân bị sai. Gõ lại phần đó cho đúng.', [
      fx('The policeman asked me where', 'was I going', '.', 'I was going', 'Trật tự câu kể: <b>S + V</b>, không đảo was lên trước.', ['am I going', 'I going']),
      fx('She asked me', 'did I like', 'jazz.', ['if I liked', 'whether I liked'], 'Câu hỏi có / không → <b>if / whether + S + V</b>, bỏ did, like → liked.', ['if did I like', 'that I liked']),
      fx('I asked the guide how old', 'was the castle', '.', 'the castle was', 'Sau how old là chủ ngữ <b>the castle</b> rồi mới đến was.', ['is the castle', 'did the castle be']),
      fx('He wondered', 'that', 'the shops would be open on Christmas Day.', ['if', 'whether'], 'wonder = tự hỏi liệu → <b>if / whether</b>, không dùng that.', ['what', 'do']),
      fx('Nhu asked us what', 'did we want', 'for dinner.', 'we wanted', 'Bỏ did, want lùi thành <b>wanted</b>, chủ ngữ we đứng trước.', ['we did wanted', 'do we want']),
      fx('They asked', 'to me', 'if I could drive.', 'me', 'ask đi thẳng với người nghe: ask <b>me</b>, không có to.', ['for me', 'with me']),
      fx('My boss asked why', 'hadn’t I', 'answered his email.', ['I hadn’t', 'I had not'], 'why + <b>S + V</b>: I hadn’t answered.', ['didn’t I', 'haven’t I'])
    ]),
    S('Sửa lỗi sai: cấu trúc của động từ tường thuật', 3, 'Mỗi câu có một phần gạch chân bị sai. Gõ lại phần đó cho đúng.', [
      fx('Chi suggested', 'to go', 'to the night market.', 'going', 'suggest + <b>V-ing</b>.', ['go to', 'us to go']),
      fx('The teacher accused Long', 'for cheating', 'in the exam.', 'of cheating', 'accuse Sb <b>of</b> + V-ing.', ['to cheat', 'about cheating']),
      fx('My uncle offered', 'teaching', 'me how to fish.', 'to teach', 'offer + <b>to V</b>.', ['teach', 'of teaching']),
      fx('They thanked the firefighters', 'to save', 'their home.', 'for saving', 'thank Sb <b>for + V-ing</b>.', ['of saving', 'about save']),
      fx('She denied', 'to know', 'anything about the letter.', 'knowing', 'deny + <b>V-ing</b>.', ['know', 'of knowing']),
      fx('The doctor advised him', 'stopping', 'smoking.', 'to stop', 'advise + người + <b>to V</b>.', ['stop', 'for stopping']),
      fx('The clerk explained', 'me', 'that the form was out of date.', 'to me', 'explain không đi thẳng với người: explain <b>to me</b> that…', ['for me', 'with me']),
      fx('He apologised', 'me', 'for losing my book.', 'to me', 'apologise <b>to</b> + người + <b>for</b> + việc.', ['for me', 'with me'])
    ]),

    /* ================= VIẾT LẠI ================= */
    S('Viết lại câu: tường thuật câu kể', 1, 'Viết lại thành câu gián tiếp, bắt đầu bằng từ cho sẵn.', [
      rew('“I don’t eat meat,” Tien said. (Tien là nữ)', 'Tien said', 'Tien said (that) she didn’t eat meat.', 'I → she, don’t eat → <b>didn’t eat</b>.'),
      rew('“We have painted our kitchen,” they told me.', 'They told me', 'They told me (that) they had painted their kitchen.', 'we → they, our → their, have painted → <b>had painted</b>.'),
      rew('“My train leaves at six,” Binh said. (Binh là nam)', 'Binh said', 'Binh said (that) his train left at six.', 'my → his, leaves → <b>left</b>.'),
      rew('“I’m reading your blog,” she told him.', 'She told him', 'She told him (that) she was reading his blog.', 'I → she, your là của người nghe (him) → <b>his</b>, am reading → was reading.'),
      rew('“I will buy these flowers,” the man said.', 'The man said', 'The man said (that) he would buy those flowers.', 'will → <b>would</b>, these → <b>those</b>.'),
      rew('“You must wear a helmet here,” the guide told us.', 'The guide told us', ['The guide told us (that) we had to wear a helmet there.', 'The guide told us (that) we must wear a helmet there.'], 'you → we, must → <b>had to</b>, here → <b>there</b>.'),
      rew('“I lost my passport two days ago,” Hana said. (Hana là nữ)', 'Hana said', ['Hana said (that) she had lost her passport two days before.', 'Hana said (that) she had lost her passport two days earlier.'], 'lost → <b>had lost</b>, my → her, two days ago → <b>two days before</b>.')
    ]),
    S('Viết lại câu: tường thuật câu hỏi', 2, 'Viết lại thành câu hỏi gián tiếp, bắt đầu bằng từ cho sẵn.', [
      rew('“Are you a tourist?” the man asked me.', 'The man asked me', ['The man asked me if I was a tourist.', 'The man asked me whether I was a tourist.'], 'Câu hỏi có / không → <b>if</b>. you → I, are → was.'),
      rew('“Where do you buy your clothes?” Ngoc asked me.', 'Ngoc asked me', 'Ngoc asked me where I bought my clothes.', 'Giữ where, bỏ do, buy → <b>bought</b>, your → my.'),
      rew('“Did the parcel arrive?” my mother asked.', 'My mother asked', ['My mother asked if the parcel had arrived.', 'My mother asked whether the parcel had arrived.'], 'Bỏ did, quá khứ đơn lùi thành <b>had arrived</b>.'),
      rew('“What are you hiding?” she asked him.', 'She asked him', 'She asked him what he was hiding.', 'what + S + V: <b>he was hiding</b>.'),
      rew('“Will the museum be open tomorrow?” we asked.', 'We asked', ['We asked if the museum would be open the next day.', 'We asked whether the museum would be open the next day.', 'We asked if the museum would be open the following day.', 'We asked whether the museum would be open the following day.'], 'if + S + <b>would be</b>, tomorrow → <b>the next day</b>.'),
      rew('“Who wrote this poem?” the professor asked.', 'The professor asked', 'The professor asked who had written that poem.', 'who là chủ ngữ nên trật tự giữ nguyên. wrote → <b>had written</b>, this → that.'),
      rew('“How often do you exercise?” the doctor asked me.', 'The doctor asked me', 'The doctor asked me how often I exercised.', 'Giữ cả cụm how often, bỏ do, exercise → <b>exercised</b>.')
    ]),
    S('Viết lại câu: tường thuật mệnh lệnh và lời nhờ', 2, 'Viết lại câu với tell hoặc ask, bắt đầu bằng từ cho sẵn.', [
      rew('“Wash your hands,” Grandma said to me.', 'Grandma told me', 'Grandma told me to wash my hands.', 'tell + người + <b>to V</b>, your → my.'),
      rew('“Don’t run in the corridor,” the teacher said to the pupils.', 'The teacher told the pupils', 'The teacher told the pupils not to run in the corridor.', 'Don’t + V → <b>not to V</b>.'),
      rew('“Please lend me your ruler,” Thinh said to Van. (Thinh là nam, Van là nữ)', 'Thinh asked Van', 'Thinh asked Van to lend him her ruler.', 'please → ask. me là Thinh → <b>him</b>, your là của Van → <b>her</b>.'),
      rew('“Could you take a photo of us?” they said to me.', 'They asked me', 'They asked me to take a photo of them.', 'Could you…? là lời nhờ → <b>ask + người + to V</b>, us → them.'),
      rew('“Please don’t tell anyone,” Hau said to me.', 'Hau asked me', 'Hau asked me not to tell anyone.', 'please don’t → ask + người + <b>not to V</b>.'),
      rew('“Put down that knife!” the officer said to him.', 'The officer told him', 'The officer told him to put down that knife.', 'Ra lệnh → <b>told him to put down</b>.')
    ]),
    S('Viết lại câu: dùng động từ tường thuật riêng', 3, 'Viết lại câu, bắt đầu bằng từ cho sẵn.', [
      rew('“I’ll give you back the money on Monday,” Dat told me.', 'Dat promised', ['Dat promised to give me back the money on Monday.', 'Dat promised to give me the money back on Monday.'], 'promise + <b>to V</b>, you → me.'),
      rew('“Why don’t we rent a boat?” said Tram.', 'Tram suggested', 'Tram suggested renting a boat.', 'Why don’t we…? = gợi ý → suggest + <b>V-ing</b>.'),
      rew('“I’m sorry I’m late,” the plumber said.', 'The plumber apologised', 'The plumber apologised for being late.', 'apologise <b>for + V-ing</b>: am late → being late.'),
      rew('“Would you like to join our band?” they said to Sang.', 'They invited Sang', 'They invited Sang to join their band.', 'invite + người + <b>to V</b>, our → their.'),
      rew('“You ate my yoghurt!” Tu said to his brother.', 'Tu accused his brother', ['Tu accused his brother of eating his yoghurt.', 'Tu accused his brother of having eaten his yoghurt.'], 'accuse Sb <b>of + V-ing</b>, my → his.'),
      rew('“It was kind of you to help me,” the old lady said to us.', 'The old lady thanked us', ['The old lady thanked us for helping her.', 'The old lady thanked us for having helped her.'], 'Lời cảm ơn → thank Sb <b>for + V-ing</b>, me → her.'),
      rew('“Don’t swim here. It’s dangerous!” the lifeguard said to them.', 'The lifeguard warned them', 'The lifeguard warned them not to swim there.', 'Cảnh báo → warn + người + <b>not to V</b>, here → there.')
    ]),

    /* ================= VIẾT CÂU ================= */
    S('Viết câu: tìm lại lời nói gốc', 2, 'Viết lời nói trực tiếp của nhân vật (chỉ viết phần trong ngoặc kép).', [
      short('Hoang said he was learning Spanish. → Hoang said, “…”', ['I am learning Spanish.', 'I’m learning Spanish.'], 'Làm ngược lại: he → I, was learning → <b>am learning</b>.'),
      short('Mrs Ha asked me if I lived nearby. → Mrs Ha asked me, “…”', ['Do you live nearby?'], 'if cho biết đây là câu hỏi có / không. I → you, lived → live, thêm <b>do</b> và đảo ngữ.'),
      short('The shop assistant asked her what size she wore. → The shop assistant asked her, “…”', ['What size do you wear?'], 'Có what size → câu hỏi có từ để hỏi. she wore → <b>do you wear</b>.'),
      short('Dad told us not to make any noise. → Dad told us, “…”', ['Don’t make any noise.', 'Do not make any noise.'], 'told us not to V → mệnh lệnh phủ định: <b>Don’t + V</b>.'),
      short('Tina said she would call her mother the next day. → Tina said, “…”', ['I will call my mother tomorrow.', 'I’ll call my mother tomorrow.'], 'would → <b>will</b>, her → my, the next day → <b>tomorrow</b>.'),
      short('The boys said they couldn’t open their lockers. → The boys said, “…”', ['We can’t open our lockers.', 'We cannot open our lockers.'], 'they → we, couldn’t → <b>can’t</b>, their → our.')
    ]),

    /* ================= ĐỌC HIỂU ================= */
    S('Đọc hiểu: bạn mới trong lớp', 2, 'Đọc đoạn văn rồi chọn đáp án đúng.', [
      rd(P1, 'When did Diep’s family move to the town?', ['On that Monday', 'The week before that Monday', 'A year earlier', 'They were going to move the next week'], 1, 'Trong bài: her family had moved to our town <b>the week before</b>, tức là tuần trước hôm thứ Hai đó.'),
      rd(P1, 'What were the writer’s exact words when inviting Diep?', ['“Would you like to have lunch with my friends?”', '“Did you have lunch with my friends?”', '“Don’t have lunch with my friends.”', '“I had lunch with my friends.”'], 0, 'invited her to have lunch → lời mời trực tiếp là <b>Would you like to…?</b>'),
      rd(P1, 'What did Khang ask Diep?', ['“Do you like doing sport?”', '“What do you like doing in your free time?”', '“What did you do in your free time?”', '“Can you play the violin?”'], 1, 'asked her what she liked doing → lùi ngược lại: <b>What do you like doing…?</b>'),
      rd(P1, 'Khang said to Diep: “___”', ['I introduced you to the music teacher.', 'You must introduce me to the music teacher.', 'I’ll introduce you to the music teacher after school.', 'Can you introduce me to the music teacher?'], 2, 'promised to introduce her → lời hứa: <b>I’ll introduce you…</b>')
    ]),
    S('Đọc hiểu: thư phàn nàn về khách sạn', 3, 'Đọc bức thư rồi chọn đáp án đúng.', [
      rd(P2, 'What did the receptionist say on the phone?', ['“Your room will have a view of the sea.”', '“Your room has a view of the car park.”', '“You would like a view of the sea.”', '“There are no rooms with a sea view.”'], 0, 'assured me that my room <b>would have</b> → lời gốc: Your room <b>will have</b>…'),
      rd(P2, 'What did the man at the front desk do when Peter complained?', ['He gave Peter another room.', 'He said no to a different room.', 'He called the manager.', 'He offered some money back.'], 1, '<b>refused to change</b> my room = từ chối đổi phòng.'),
      rd(P2, 'What did Peter ask the man?', ['“Where is the manager?”', '“Can I speak to the manager?”', '“Why is the manager on holiday?”', '“Did you speak to the manager?”'], 1, 'asked him <b>whether I could speak</b> → câu hỏi có / không: Can I speak…?'),
      rd(P2, 'What did the waiter think Peter had done?', ['Taken food out of the restaurant', 'Refused to pay for breakfast', 'Complained about the food', 'Arrived late for breakfast'], 0, '<b>accused me of taking</b> food out of the restaurant = buộc tội mang đồ ăn ra ngoài.'),
      rd(P2, 'What is Peter unhappy about at the end of the letter?', ['The hotel has apologised too many times.', 'Nobody has said sorry to him.', 'He has to return half of the money.', 'The manager accused him.'], 1, 'Nobody has <b>apologised for</b> this = chưa ai xin lỗi.')
    ]),

    /* ================= NGHE ================= */
    S('Nghe và chép: câu gián tiếp', 2, 'Bấm 🔊 Nghe (có thể nghe chậm), rồi chép lại nguyên câu.', [
      dict('He said he was feeling much better.', 'said + quá khứ tiếp diễn: <b>was feeling</b>.'),
      dict('She told me she had forgotten my name.', 'told me + <b>had forgotten</b>.'),
      dict('They asked if we needed any help.', 'asked <b>if</b> + S + V quá khứ đơn. Chú ý âm đuôi -ed của needed.'),
      dict('I asked him where he had parked the car.', 'where + S + V: <b>he had parked</b>.'),
      dict('The guard told us to wait outside.', 'told us + <b>to V</b>.'),
      dict('My teacher advised me not to give up.', 'advised me + <b>not to V</b>.'),
      dict('Everyone thanked her for organising the trip.', 'thanked her <b>for</b> + V-ing.')
    ])
  ]);
})();
