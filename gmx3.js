/* gmx3.js: bài tập bổ sung đủ dạng cho các chủ điểm không phải thì. Cần gmx2.js (window.GX) nạp trước. */
(function (G) {
  if (!G) return;
  var S = G.S, fx = G.fx, rew = G.rew, comb = G.comb, dict = G.dict, short = G.short, fill = G.fill, fix = G.fix, cz = G.cz;
  var FXI = 'Mỗi câu có một phần gạch chân bị sai. Gõ lại đúng phần gạch chân (không gõ cả câu).';
  var CZI = 'Đọc cả đoạn trước, rồi chọn hoặc gõ từ đúng cho từng chỗ trống.';
  var RWI = 'Viết lại câu sao cho nghĩa không đổi, bắt buộc dùng từ cho sẵn.';
  var CBI = 'Nối các câu ngắn thành một câu hoàn chỉnh, giữ đủ ý.';
  var DCI = 'Bấm 🔊 Nghe (có thể nghe chậm), rồi gõ lại nguyên câu.';
  var SHI = 'Gõ câu trả lời ngắn (một từ hoặc một cụm) vào ô.';
  var FLI = 'Gõ từ đúng vào chỗ trống.';

  /* ---------- Động từ khuyết thiếu ---------- */
  G.add('gm-modals', [
    S('Gộp câu (động từ khuyết thiếu)', 2, CBI, [
      comb(['It is necessary for you to wear a helmet.', 'It is the law.'], ['You must wear a helmet because it is the law.', 'You have to wear a helmet because it is the law.', 'You must wear a helmet because it’s the law.', 'You have to wear a helmet because it’s the law.'], 'Bắt buộc → must / have to.'),
      comb(['Maybe she is at home.', 'Her car is outside.'], ['She must be at home because her car is outside.', 'She must be at home; her car is outside.'], 'Suy luận chắc chắn có căn cứ → must be.'),
      comb(['It isn’t necessary to bring food.', 'Lunch is provided.'], ['You don’t have to bring food because lunch is provided.', 'You needn’t bring food because lunch is provided.', 'You don’t need to bring food because lunch is provided.'], 'Không cần thiết → don’t have to / needn’t.'),
      comb(['I advise you to see a doctor.', 'You have a high fever.'], ['You should see a doctor because you have a high fever.', 'You ought to see a doctor because you have a high fever.'], 'Lời khuyên → should / ought to.'),
      comb(['It was a mistake not to study.', 'You failed the test.'], ['You should have studied, so you wouldn’t have failed the test.', 'You failed the test because you didn’t study; you should have studied.', 'You should have studied because you failed the test.'], 'Tiếc nuối việc không làm trong quá khứ → should have + V3.')
    ]),
    S('Nghe chép (động từ khuyết thiếu)', 1, DCI, [
      dict('You must not use your phone during the exam.', 'must not = cấm.', ['You mustn’t use your phone during the exam.']),
      dict('Could you open the window, please?', 'Yêu cầu lịch sự.'),
      dict('She might be late because of the traffic.', 'might = có thể (không chắc).'),
      dict('You should have told me earlier.', 'should have + V3.', ['You should’ve told me earlier.']),
      dict('We don’t have to wear a uniform at work.', 'don’t have to = không cần.', ['We do not have to wear a uniform at work.'])
    ])
  ]);

  /* ---------- Dạng thức của động từ ---------- */
  G.add('gm-verbforms', [
    S('Sửa lỗi sai (dạng động từ)', 3, 'Mỗi câu có MỘT lỗi về dạng động từ (V, to V, V-ing). Viết lại cả câu cho đúng.', [
      fix('I enjoy to play tennis at weekends.', ['I enjoy playing tennis at weekends.'], 'enjoy + V-ing.'),
      fix('She decided going abroad.', ['She decided to go abroad.'], 'decide + to V.'),
      fix('My mother made me to clean my room.', ['My mother made me clean my room.'], 'make + O + V (không to).'),
      fix('I’m looking forward to see you.', ['I’m looking forward to seeing you.', 'I am looking forward to seeing you.'], 'look forward to + V-ing.'),
      fix('He avoided to answer the question.', ['He avoided answering the question.'], 'avoid + V-ing.'),
      fix('You had better to leave now.', ['You had better leave now.', 'You’d better leave now.'], 'had better + V.'),
      fix('They let us to go home early.', ['They let us go home early.'], 'let + O + V.'),
      fix('Would you mind to close the door?', ['Would you mind closing the door?'], 'mind + V-ing.')
    ]),
    S('Viết ngắn: dạng đúng của động từ', 1, SHI, [
      short('Gõ dạng đúng: I want ___ (travel) around the world.', ['to travel'], 'want + to V.'),
      short('Gõ dạng đúng: She is good at ___ (draw).', ['drawing'], 'Sau giới từ → V-ing.'),
      short('Gõ dạng đúng: You can ___ (swim) here.', ['swim'], 'Modal + V.'),
      short('Gõ dạng đúng: He keeps ___ (forget) my name.', ['forgetting'], 'keep + V-ing.'),
      short('Gõ dạng đúng: It’s too cold ___ (go) out.', ['to go'], 'too + adj + to V.'),
      short('Gõ dạng đúng: I saw him ___ (cross) the street and disappear.', ['cross'], 'Thấy trọn vẹn hành động → V.'),
      short('Gõ dạng đúng: Remember ___ (lock) the door when you leave.', ['to lock'], 'remember + to V = nhớ để làm (việc chưa làm).'),
      short('Gõ dạng đúng: I’ll never forget ___ (meet) you for the first time.', ['meeting'], 'forget + V-ing = quên việc đã làm.')
    ]),
    S('Nghe chép (dạng động từ)', 1, DCI, [
      dict('I can’t afford to buy a new car.', 'afford + to V.', ['I cannot afford to buy a new car.']),
      dict('She suggested going to the beach.', 'suggest + V-ing.'),
      dict('My parents let me stay out late.', 'let + O + V.'),
      dict('He stopped smoking last year.', 'stop + V-ing = bỏ hẳn.'),
      dict('We’re interested in learning Japanese.', 'Sau giới từ → V-ing.', ['We are interested in learning Japanese.'])
    ])
  ]);

  /* ---------- Liên từ ---------- */
  G.add('gm-conj', [
    S('Điền liên từ', 1, FLI, [
      fill('I was tired, ____ I went to bed early.', ['so'], 'Kết quả → so.', '1 từ'),
      fill('She is rich, ____ she isn’t happy.', ['but', 'yet'], 'Tương phản → but.', '1 từ'),
      fill('____ it was raining, we went for a walk.', ['Although', 'Though', 'Even though'], 'Mặc dù + mệnh đề.', '1–2 từ'),
      fill('You can have tea ____ coffee.', ['or'], 'Lựa chọn → or.', '1 từ'),
      fill('He didn’t come ____ he was ill.', ['because', 'as', 'since'], 'Nguyên nhân → because.', '1 từ'),
      fill('____ the heavy traffic, we arrived on time.', ['Despite', 'In spite of'], 'Despite + danh từ.', '1–3 từ'),
      fill('Wait here ____ I come back.', ['until', 'till'], 'Cho đến khi → until.', '1 từ'),
      fill('She speaks ____ English and French.', ['both'], 'both … and.', '1 từ'),
      fill('I’ll call you ____ I arrive.', ['when', 'as soon as', 'once'], 'Thời gian → when.', '1–3 từ'),
      fill('Take an umbrella ____ case it rains.', ['in'], 'in case = phòng khi.', '1 từ')
    ]),
    S('Viết ngắn: chọn liên từ phù hợp', 2, SHI, [
      short('Một từ chỉ kết quả: It was late, ___ we took a taxi.', ['so'], 'so = vì vậy.'),
      short('Một từ chỉ tương phản trang trọng đầu câu (sau dấu chấm): The plan was cheap. ___, it was risky.', ['However', 'Nevertheless'], 'However, … đứng đầu câu, có dấu phẩy.'),
      short('Gõ cặp liên từ còn thiếu: ___ Tom ___ Jerry likes cheese. (cả hai đều không)', ['Neither nor', 'neither nor', 'Neither…nor', 'neither…nor', 'Neither / nor'], 'neither … nor = cả hai đều không.'),
      short('Một từ: She went to bed early ___ she could get up early. (để)', ['so'], 'so (that) + mệnh đề = để.'),
      short('Một từ: I’ll help you ___ you help me. (với điều kiện, nếu)', ['if'], 'if = nếu.'),
      short('Một từ: ___ she was cooking, he was cleaning. (trong khi)', ['While', 'while'], 'While = trong khi.'),
      short('Một hoặc ba từ: He failed the test ___ studying hard. (mặc dù)', ['despite', 'in spite of'], 'despite + V-ing.')
    ])
  ]);

  /* ---------- Danh từ ---------- */
  G.add('gm-nouns', [
    S('Sửa phần gạch chân (danh từ)', 3, FXI, [
      fx('Can you give me some', 'advices', '?', ['advice'], 'advice không đếm được.'),
      fx('There are three', 'childs', 'in the garden.', ['children'], 'Số nhiều bất quy tắc.'),
      fx('I need two', 'knifes', 'for the cake.', ['knives'], 'f → ves.'),
      fx('The', 'informations are', 'wrong.', ['information is'], 'information không đếm được → is.'),
      fx('He bought a new', 'furnitures', 'for his flat.', ['piece of furniture'], 'furniture không đếm được → a piece of furniture.'),
      fx('Those', 'womans', 'are doctors.', ['women'], 'woman → women.'),
      fx('We saw many', 'sheeps', 'on the farm.', ['sheep'], 'sheep số nhiều không đổi.'),
      fx('The', 'news are', 'very good today.', ['news is'], 'news là danh từ không đếm được, động từ số ít.')
    ]),
    S('Điền đoạn văn: đi chợ', 2, CZI, [
      cz('My mum gave me some {1} and a list: two {2} of bread, a {3} of milk, six {4} and some {5}. At the market, the {6} were very fresh, so I also bought three {7}.', [
        [['money', 'moneys', 'monies'], 0, 'money không đếm được.'], [['loaves', 'loafs', 'loaf'], 0, 'loaf → loaves.'], [['carton', 'piece', 'slice'], 0, 'a carton of milk.'], [['eggs', 'egg', 'egges'], 0, 'Đếm được số nhiều.'], [['rice', 'rices', 'a rice'], 0, 'rice không đếm được.'], [['tomatoes'], 'tomato → tomatoes.'], [['potatoes'], 'potato → potatoes.']
      ], 'Danh từ đếm được, không đếm được và lượng từ.')
    ]),
    S('Viết lại câu (danh từ)', 3, RWI, [
      rew('The book belongs to my brother.', 'brother’s', ['It is my brother’s book.', 'It’s my brother’s book.', 'This is my brother’s book.'], 'Sở hữu cách ’s.'),
      rew('The meeting lasted two hours.', 'two-hour', ['It was a two-hour meeting.'], 'Tính từ ghép: số + danh từ số ít có gạch nối.'),
      rew('There isn’t much furniture in the room.', 'pieces', ['There aren’t many pieces of furniture in the room.'], 'pieces of + danh từ không đếm được.'),
      rew('The cars of my parents are both red.', 'parents’', ['My parents’ cars are both red.'], 'Danh từ số nhiều tận cùng s → chỉ thêm ’.'),
      rew('She gave me a lot of useful information.', 'pieces', ['She gave me several pieces of useful information.', 'She gave me many pieces of useful information.', 'She gave me a lot of pieces of useful information.'], 'pieces of information.')
    ]),
    S('Gộp câu (danh từ)', 2, CBI, [
      comb(['I have a friend.', 'The friend is a teacher.', 'Her name is Mai.'], ['My friend Mai is a teacher.', 'I have a friend called Mai who is a teacher.', 'I have a friend named Mai who is a teacher.', 'I have a friend, Mai, who is a teacher.'], 'Gộp danh từ và tên riêng.'),
      comb(['This is a car.', 'It belongs to Tom.'], ['This is Tom’s car.'], 'Sở hữu cách.'),
      comb(['We stayed in a hotel.', 'It had five stars.'], ['We stayed in a five-star hotel.'], 'five-star (số ít, có gạch nối).'),
      comb(['I bought some bread.', 'I bought two loaves.'], ['I bought two loaves of bread.'], 'loaves of bread.')
    ]),
    S('Nghe chép (danh từ)', 1, DCI, [
      dict('The children are playing with their toys.', 'children (số nhiều bất quy tắc).'),
      dict('Could you give me some advice?', 'advice không đếm được.'),
      dict('My sister’s friends are coming tonight.', 'Sở hữu cách ’s.'),
      dict('I need three pieces of paper.', 'pieces of paper.'),
      dict('The police are looking for the thieves.', 'police luôn số nhiều; thief → thieves.')
    ])
  ]);

  /* ---------- Từ hạn định ---------- */
  G.add('gm-determiners', [
    S('Sửa phần gạch chân (từ hạn định)', 3, FXI, [
      fx('She is', 'a', 'honest person.', ['an'], 'honest: h câm → an.'),
      fx('I don’t have', 'some', 'money.', ['any'], 'Câu phủ định → any.'),
      fx('There isn’t', 'many', 'milk left.', ['much'], 'milk không đếm được → much.'),
      fx('', 'The', 'life is beautiful.', ['Life'], 'Nói chung chung, không dùng the.'),
      fx('He plays', 'a', 'piano very well.', ['the'], 'play the + nhạc cụ.'),
      fx('I have', 'few', 'friends here, so I’m never lonely.', ['a few'], 'a few = vài (đủ); few = rất ít (tiêu cực).'),
      fx('', 'Every', 'students must wear a uniform.', ['All', 'All the'], 'Every + danh từ số ít; All + số nhiều.'),
      fx('Can I have', 'a', 'water, please?', ['some'], 'water không đếm được → some.')
    ]),
    S('Điền đoạn văn: mạo từ và lượng từ', 2, CZI, [
      cz('Yesterday I saw {1} interesting film. {2} film was about {3} old man who lived on {4} island. He didn’t have {5} friends, but he had {6} dog. {7} people in the cinema cried at {8} end.', [
        [['an', 'a', 'the'], 0, 'interesting bắt đầu bằng nguyên âm → an.'], [['The', 'A', 'An'], 0, 'Nhắc lại lần hai → The.'], [['an', 'a', 'the'], 0, 'old → an.'], [['an', 'a', 'the'], 0, 'island → an.'], [['any', 'some', 'no'], 0, 'Phủ định → any.'], [['a'], 'Lần đầu nhắc, đếm được số ít.'], [['Many', 'Much', 'A little'], 0, 'people đếm được → Many.'], [['the', 'a', 'an'], 0, 'at the end.']
      ], 'Mạo từ a/an/the và lượng từ.')
    ]),
    S('Viết lại câu (từ hạn định)', 3, RWI, [
      rew('There are not many students in the class.', 'few', ['There are few students in the class.', 'There are only a few students in the class.'], 'not many = few.'),
      rew('I have a small amount of time.', 'little', ['I have a little time.'], 'a little + không đếm được.'),
      rew('Not one of my friends came.', 'none', ['None of my friends came.'], 'none of = không ai.'),
      rew('Both of them didn’t come.', 'neither', ['Neither of them came.'], 'neither of = cả hai đều không.'),
      rew('Every student passed the exam.', 'all', ['All the students passed the exam.', 'All students passed the exam.', 'All of the students passed the exam.'], 'every + số ít = all + số nhiều.')
    ]),
    S('Gộp câu (từ hạn định)', 2, CBI, [
      comb(['I have two brothers.', 'Both are doctors.'], ['Both of my brothers are doctors.', 'My two brothers are both doctors.', 'Both my brothers are doctors.'], 'both of.'),
      comb(['I saw a cat.', 'The cat was black.'], ['I saw a black cat.'], 'Gộp tính từ, giữ a.'),
      comb(['We invited twenty people.', 'Only a few came.'], ['We invited twenty people, but only a few came.', 'Only a few of the twenty people we invited came.'], 'a few = một vài.'),
      comb(['She has some books.', 'Most of them are in English.'], ['Most of her books are in English.'], 'most of + her + danh từ.')
    ]),
    S('Nghe chép (từ hạn định)', 1, DCI, [
      dict('There is a little milk in the fridge.', 'a little + không đếm được.'),
      dict('Neither of my parents speaks English.', 'Neither of + động từ số ít.'),
      dict('I need an umbrella and a raincoat.', 'an umbrella / a raincoat.'),
      dict('Most of the students live near the school.', 'Most of the + danh từ.'),
      dict('Each child has a different book.', 'Each + số ít.')
    ])
  ]);

  /* ---------- Đại từ ---------- */
  G.add('gm-pronouns', [
    S('Sửa phần gạch chân (đại từ)', 3, FXI, [
      fx('', 'Me and Lan', 'went to the market.', ['Lan and I'], 'Chủ ngữ → I, và lịch sự đặt người khác trước.'),
      fx('This bag is', 'my', '.', ['mine'], 'Đại từ sở hữu đứng một mình → mine.'),
      fx('She taught', 'her', 'to swim when she was five.', ['herself'], 'Chủ ngữ và tân ngữ cùng một người → phản thân.'),
      fx('The dog wagged', 'it’s', 'tail.', ['its'], 'its = của nó; it’s = it is.'),
      fx('Between you and', 'I', ', this plan won’t work.', ['me'], 'Sau giới từ → tân ngữ me.'),
      fx('The woman', 'which', 'lives next door is a doctor.', ['who', 'that'], 'Người → who/that.'),
      fx('Is this pen', 'your', '?', ['yours'], 'Đứng một mình → yours.'),
      fx('They enjoyed', 'theirselves', 'at the party.', ['themselves'], 'Phản thân của they là themselves.')
    ]),
    S('Điền đoạn văn: đại từ', 2, CZI, [
      cz('My cousin and {1} went to the zoo last Sunday. {2} took lots of photos. One monkey stole my cousin’s hat and put it on {3} own head! My cousin laughed, but the hat was a gift from {4} mum, so {5} wanted it back. In the end the keeper got it back for {6}.', [
        [['I', 'me', 'my'], 0, 'Chủ ngữ → I.'], [['We', 'Us', 'Our'], 0, 'Chủ ngữ → We.'], [['its', 'it’s', 'it'], 0, 'its own = của chính nó.'], [['her', 'she', 'hers'], 0, 'Tính từ sở hữu trước danh từ → her (cô em họ là nữ).'], [['she', 'her', 'hers'], 0, 'Chủ ngữ → she.'], [['her'], 'Tân ngữ sau giới từ for.']
      ], 'Đại từ nhân xưng, sở hữu và its.')
    ]),
    S('Viết lại câu (đại từ)', 3, RWI, [
      rew('This car belongs to me.', 'mine', ['This car is mine.'], 'belong to me = mine.'),
      rew('Nobody helped her; she did it alone.', 'herself', ['She did it herself.', 'She did it by herself.'], 'by oneself = một mình.'),
      rew('I know a man. His son is a pilot.', 'whose', ['I know a man whose son is a pilot.'], 'whose = của người đó.'),
      rew('The book is on the table. I bought it yesterday.', 'which', ['The book which I bought yesterday is on the table.'], 'Mệnh đề quan hệ với which.'),
      rew('They blamed each other. He blamed her and she blamed him.', 'each', ['They blamed each other.'], 'each other = lẫn nhau.')
    ]),
    S('Gộp câu (đại từ quan hệ)', 2, CBI, [
      comb(['The girl is my sister.', 'She is wearing a red dress.'], ['The girl who is wearing a red dress is my sister.', 'The girl that is wearing a red dress is my sister.', 'The girl wearing a red dress is my sister.'], 'who/that thay cho người.'),
      comb(['I lost the watch.', 'My father gave it to me.'], ['I lost the watch which my father gave me.', 'I lost the watch that my father gave me.', 'I lost the watch my father gave me.', 'I lost the watch which my father gave to me.', 'I lost the watch that my father gave to me.'], 'which/that thay cho vật.'),
      comb(['That is the house.', 'I was born there.'], ['That is the house where I was born.', 'That’s the house where I was born.', 'That is the house in which I was born.'], 'where = nơi mà.'),
      comb(['I met a man.', 'His car was stolen.'], ['I met a man whose car was stolen.', 'I met a man whose car had been stolen.'], 'whose + danh từ.')
    ]),
    S('Nghe chép (đại từ)', 1, DCI, [
      dict('Is this phone yours or hers?', 'Đại từ sở hữu.'),
      dict('He hurt himself while he was cooking.', 'Phản thân himself.'),
      dict('The man who lives next door is very friendly.', 'who cho người.'),
      dict('We should help each other.', 'each other.'),
      dict('Someone left their umbrella here.', 'someone + their (trung tính).')
    ])
  ]);

  /* ---------- Tính từ ---------- */
  G.add('gm-adjectives', [
    S('Sửa phần gạch chân (tính từ)', 3, FXI, [
      fx('The film was very', 'bored', '.', ['boring'], 'Vật gây cảm giác → -ing.'),
      fx('I was', 'interesting', 'in the lesson.', ['interested'], 'Người cảm thấy → -ed.'),
      fx('She bought a', 'red beautiful', 'dress.', ['beautiful red'], 'Thứ tự: ý kiến → màu sắc.'),
      fx('He drives very', 'careful', '.', ['carefully'], 'Bổ nghĩa cho động từ → trạng từ.'),
      fx('This soup tastes', 'well', '.', ['good'], 'Sau động từ cảm giác (taste) → tính từ.'),
      fx('It was a', 'ten-years-old', 'car.', ['ten-year-old'], 'Tính từ ghép: danh từ số ít.'),
      fx('They live in a', 'wooden old', 'house.', ['old wooden'], 'Tuổi → chất liệu.'),
      fx('The children are', 'asleeps', '.', ['asleep'], 'Tính từ không có số nhiều.')
    ]),
    S('Điền đoạn văn: tính từ -ed / -ing và trật tự', 2, CZI, [
      cz('Last weekend we visited a {1} village in the mountains. The journey was long and {2}, so we were {3} when we arrived. But the view was {4} and we felt {5} again. We stayed in a {6} house and ate some {7} food.', [
        [['beautiful little', 'little beautiful', 'beautifully little'], 0, 'Ý kiến → kích thước.'], [['tiring', 'tired', 'tire'], 0, 'Chuyến đi gây mệt → tiring.'], [['exhausted', 'exhausting', 'exhaust'], 0, 'Người cảm thấy → -ed.'], [['amazing', 'amazed', 'amaze'], 0, 'Cảnh gây ngạc nhiên → -ing.'], [['relaxed', 'relaxing', 'relax'], 0, 'Người cảm thấy → -ed.'], [['lovely old wooden', 'wooden old lovely', 'old lovely wooden'], 0, 'Ý kiến → tuổi → chất liệu.'], [['delicious'], 'Tính từ đứng trước danh từ.']
      ], 'Tính từ -ed/-ing và trật tự tính từ (OSASCOMP).')
    ]),
    S('Viết lại câu (tính từ)', 3, RWI, [
      rew('The lecture bored me.', 'boring', ['The lecture was boring.', 'I found the lecture boring.'], 'Vật gây cảm giác → -ing.'),
      rew('The news surprised everyone.', 'surprised', ['Everyone was surprised by the news.', 'Everyone was surprised at the news.'], 'Người cảm thấy → -ed.'),
      rew('He is a careful driver.', 'carefully', ['He drives carefully.'], 'adj + noun → V + adv.'),
      rew('The trip took three days.', 'three-day', ['It was a three-day trip.'], 'Tính từ ghép số + danh từ số ít.'),
      rew('The box is too heavy for me to carry.', 'enough', ['The box isn’t light enough for me to carry.', 'The box is not light enough for me to carry.', 'I’m not strong enough to carry the box.', 'I am not strong enough to carry the box.'], 'too + adj = not + adj trái nghĩa + enough.')
    ]),
    S('Gộp câu (tính từ)', 2, CBI, [
      comb(['She has a car.', 'It is new.', 'It is Japanese.', 'It is small.'], ['She has a small new Japanese car.'], 'Kích thước → tuổi → nguồn gốc.'),
      comb(['The film was long.', 'I felt bored.'], ['The film was so long that I felt bored.', 'The film was long and boring.', 'I felt bored because the film was long.'], 'so + adj + that.'),
      comb(['The coffee is very hot.', 'I can’t drink it.'], ['The coffee is too hot to drink.', 'The coffee is too hot for me to drink.', 'The coffee is so hot that I can’t drink it.'], 'too + adj + to V.'),
      comb(['He is tall.', 'He can reach the shelf.'], ['He is tall enough to reach the shelf.'], 'adj + enough + to V.')
    ]),
    S('Nghe chép (tính từ)', 1, DCI, [
      dict('I was really surprised by the result.', 'Người cảm thấy → -ed.'),
      dict('It was an amazing experience.', 'Vật gây cảm giác → -ing.'),
      dict('She lives in a lovely old house.', 'Trật tự: ý kiến → tuổi.'),
      dict('The water is too cold to swim in.', 'too + adj + to V.'),
      dict('He isn’t old enough to drive.', 'adj + enough.', ['He is not old enough to drive.'])
    ])
  ]);

  /* ---------- So sánh ---------- */
  G.add('gm-comparison', [
    S('Sửa phần gạch chân (so sánh)', 3, FXI, [
      fx('This book is', 'more cheap', 'than that one.', ['cheaper'], 'Tính từ ngắn → -er.'),
      fx('She is the', 'most tall', 'girl in the class.', ['tallest'], 'Tính từ ngắn → the -est.'),
      fx('My house is', 'more bigger', 'than yours.', ['bigger'], 'Không dùng more với -er.'),
      fx('He is as tall', 'than', 'his father.', ['as'], 'as … as.'),
      fx('This is the', 'worse', 'day of my life.', ['worst'], 'bad → worse → worst.'),
      fx('The', 'more you practise, the good', 'you become.', ['more you practise, the better'], 'the + so sánh hơn, the + so sánh hơn.'),
      fx('Today is', 'hotter as', 'yesterday.', ['hotter than'], 'So sánh hơn → than.'),
      fx('He runs', 'more fast', 'than me.', ['faster'], 'fast → faster.')
    ]),
    S('Điền đoạn văn: so sánh hai thành phố', 2, CZI, [
      cz('Hanoi and Ho Chi Minh City are very different. Ho Chi Minh City is {1} (big) and {2} (busy) than Hanoi. Hanoi is {3} (old) of the two and many people think it is {4} (charming). The weather in Hanoi is {5} (cold) in winter, but the summer is just as hot {6} in the south. For me, Hanoi is the {7} (beautiful) city in Vietnam.', [
        [['bigger', 'more big', 'biggest'], 0, 'big → bigger (gấp đôi g).'], [['busier', 'more busy', 'busyer'], 0, 'busy → busier.'], [['the older', 'older', 'the oldest'], 0, 'So sánh giữa hai đối tượng → the older of the two.'], [['more charming', 'charminger', 'most charming'], 0, 'Tính từ dài → more.'], [['colder'], 'cold → colder.'], [['as', 'than', 'like'], 0, 'as … as.'], [['most beautiful'], 'the most + tính từ dài.']
      ], 'Hơn, nhất, ngang bằng.')
    ])
  ]);

  /* ---------- Giới từ ---------- */
  G.add('gm-prepositions', [
    S('Sửa phần gạch chân (giới từ)', 3, FXI, [
      fx('I was born', 'on', '1999.', ['in'], 'Năm → in.'),
      fx('See you', 'in', 'Monday.', ['on'], 'Thứ → on.'),
      fx('The meeting is', 'in', '3 p.m.', ['at'], 'Giờ → at.'),
      fx('She is good', 'in', 'maths.', ['at'], 'good at.'),
      fx('I’m interested', 'on', 'history.', ['in'], 'interested in.'),
      fx('We arrived', 'to', 'the airport late.', ['at'], 'arrive at (điểm) / in (thành phố).'),
      fx('It depends', 'of', 'the weather.', ['on'], 'depend on.'),
      fx('He is married', 'with', 'a doctor.', ['to'], 'be married to.')
    ]),
    S('Điền đoạn văn: giới từ', 2, CZI, [
      cz('I live {1} a small flat {2} the third floor. My office is {3} the city centre, so I go to work {4} bus. I usually arrive {5} 8:30. {6} the weekend I like to sit {7} the balcony and read. My birthday is {8} 15th May.', [
        [['in', 'on', 'at'], 0, 'in a flat.'], [['on', 'in', 'at'], 0, 'on the floor.'], [['in', 'on', 'at'], 0, 'in the city centre.'], [['by', 'on', 'with'], 0, 'by bus.'], [['at', 'in', 'on'], 0, 'Giờ → at.'], [['At', 'In', 'On'], 0, 'at the weekend (Anh-Anh).'], [['on', 'in', 'at'], 0, 'on the balcony.'], [['on'], 'Ngày → on.']
      ], 'Giới từ chỉ nơi chốn, thời gian và phương tiện.')
    ])
  ]);

  /* ---------- Cụm động từ ---------- */
  G.add('gm-phrasal', [
    S('Sửa phần gạch chân (cụm động từ)', 3, FXI, [
      fx('It’s too loud. Please', 'turn down it', '.', ['turn it down'], 'Đại từ đứng giữa.'),
      fx('I can’t', 'put up', 'this noise any more.', ['put up with'], 'Thiếu with.'),
      fx('We have', 'run out', 'milk.', ['run out of'], 'run out of + danh từ.'),
      fx('Who will', 'look the baby after', 'tonight?', ['look after the baby'], 'look after không tách.'),
      fx('I look forward to', 'meet', 'you.', ['meeting'], 'to là giới từ → V-ing.'),
      fx('The match was', 'called up', 'because of the rain.', ['called off'], 'call off = hủy.'),
      fx('She', 'took after', 'her coat because it was hot.', ['took off'], 'take off = cởi.'),
      fx('My car', 'was broken down', 'on the motorway.', ['broke down'], 'Nội động từ, không bị động.')
    ]),
    S('Viết lại câu bằng cụm động từ', 3, RWI, [
      rew('They cancelled the meeting.', 'off', ['They called off the meeting.', 'They called the meeting off.'], 'cancel = call off.'),
      rew('She postponed her trip until May.', 'put', ['She put off her trip until May.', 'She put her trip off until May.'], 'postpone = put off.'),
      rew('I discovered the truth yesterday.', 'found', ['I found out the truth yesterday.'], 'discover = find out.'),
      rew('He stopped smoking last year.', 'gave', ['He gave up smoking last year.'], 'stop (bỏ hẳn) = give up.'),
      rew('She resembles her father.', 'takes', ['She takes after her father.'], 'resemble = take after.'),
      rew('I can’t tolerate his rudeness.', 'put', ['I can’t put up with his rudeness.', 'I cannot put up with his rudeness.'], 'tolerate = put up with.')
    ]),
    S('Gộp câu (cụm động từ)', 2, CBI, [
      comb(['The lights were on.', 'I turned them off.'], ['I turned off the lights.', 'I turned the lights off.'], 'turn off.'),
      comb(['We had no petrol left.', 'We stopped at a petrol station.'], ['We ran out of petrol, so we stopped at a petrol station.', 'We stopped at a petrol station because we had run out of petrol.', 'We stopped at a petrol station because we ran out of petrol.'], 'run out of.'),
      comb(['I met an old friend.', 'It was by chance.', 'It was at the market.'], ['I ran into an old friend at the market.', 'I bumped into an old friend at the market.'], 'run into = gặp tình cờ.'),
      comb(['The plane left the ground.', 'It was 30 minutes late.'], ['The plane took off 30 minutes late.', 'The plane took off thirty minutes late.'], 'take off = cất cánh.')
    ]),
    S('Viết ngắn: tiểu từ còn thiếu', 1, SHI, [
      short('Gõ tiểu từ: Please fill ___ this form.', ['in', 'out'], 'fill in / fill out.'),
      short('Gõ tiểu từ: I grew ___ in Hue.', ['up'], 'grow up.'),
      short('Gõ tiểu từ: Don’t give ___! Keep trying.', ['up'], 'give up.'),
      short('Gõ tiểu từ: I’ll call you ___ in ten minutes.', ['back'], 'call back.'),
      short('Gõ tiểu từ: Put your coat ___, it’s cold.', ['on'], 'put on.'),
      short('Gõ tiểu từ: The bomb went ___ at midnight.', ['off'], 'go off = nổ.'),
      short('Gõ cụm hai từ: We’ve run ___ ___ sugar.', ['out of'], 'run out of.'),
      short('Gõ cụm hai từ: I’m looking ___ ___ the holiday.', ['forward to'], 'look forward to.')
    ]),
    S('Nghe chép (cụm động từ)', 1, DCI, [
      dict('Could you turn the music down, please?', 'turn sth down.'),
      dict('We set off early to avoid the traffic.', 'set off = khởi hành.'),
      dict('She takes after her grandmother.', 'take after = giống.'),
      dict('I ran into my teacher at the supermarket.', 'run into = gặp tình cờ.'),
      dict('They called off the match because of the rain.', 'call off = hủy.')
    ])
  ]);
})(window.GX);
