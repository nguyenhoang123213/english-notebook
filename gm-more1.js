/* gm-more1.js (v88): thêm bài tập theo dạng (điền, sửa lỗi, sắp xếp, viết câu) cho 4 chủ điểm đang ít bài:
   Dạng thức động từ, Liên từ, Cụm động từ, Mệnh đề và câu. Mỗi câu có lời giải nói rõ quy tắc. Cần gmx2.js. */
(function () {
  var G = window.GX; if (!G) return;
  var S = G.S, fill = G.fill, fx = G.fx;
  function bx(box, items) { items.forEach(function (q) { q.bx = box; }); return items; }
  function W(q, src, a, exp) { return { t: 'comb', q: q, src: src, a: a, exp: exp }; }
  function order(s, vi, exp) { return { t: 'order', q: 'Sắp xếp các từ thành câu hoàn chỉnh:', a: [s], vi: vi, exp: exp }; }
  function K(set, k) { set.kind = k; return set; }

  /* ======================= DẠNG THỨC ĐỘNG TỪ ======================= */
  G.add('gm-verbforms', [
    K(S('Điền từ: chia động từ trong ngoặc (to V hay V-ing)', 1, 'Chia động từ trong ngoặc ở dạng to V hoặc V-ing.', [
      fill('My little brother enjoys ____ (draw) cartoons.', ['drawing'], '<b>enjoy + V-ing</b>. Nhóm động từ chỉ sở thích, thói quen (enjoy, mind, avoid, finish, practise, keep) luôn đi với V-ing.'),
      fill('We decided ____ (take) the night train to Sa Pa.', ['to take'], '<b>decide + to V</b>. Động từ chỉ dự định, quyết định hướng tới tương lai (decide, plan, hope, want, agree, refuse) đi với to V.'),
      fill('Would you mind ____ (close) the window?', ['closing'], '<b>mind + V-ing</b>: Would you mind + V-ing? = Bạn có phiền… không?'),
      fill('She promised ____ (call) me when she arrived.', ['to call'], '<b>promise + to V</b>: hứa sẽ làm gì (hành động ở tương lai so với lời hứa).'),
      fill('They finished ____ (paint) the classroom at 6 p.m.', ['painting'], '<b>finish + V-ing</b>: làm xong việc gì.'),
      fill('I can’t afford ____ (buy) a new laptop this year.', ['to buy'], '<b>afford + to V</b>: đủ khả năng (tiền, thời gian) để làm gì.'),
      fill('He kept ____ (ask) the same question.', ['asking'], '<b>keep + V-ing</b>: cứ liên tục làm gì.')
    ]), 'dien'),
    K(S('Điền từ: V-ing sau giới từ và cụm cố định', 2, 'Chia động từ trong ngoặc cho đúng. Gợi ý: sau giới từ luôn dùng V-ing.', [
      fill('Thanks for ____ (help) me with my homework.', ['helping'], 'Sau <b>giới từ for</b> → V-ing. Quy tắc: giới từ (for, of, about, in, at, without, before, after) + V-ing.'),
      fill('She is good at ____ (solve) maths problems.', ['solving'], '<b>be good at + V-ing</b>. at là giới từ.'),
      fill('I’m looking forward to ____ (see) you again.', ['seeing'], '<b>look forward to + V-ing</b>. Bẫy hay gặp: to ở đây là GIỚI TỪ, không phải to của nguyên mẫu.'),
      fill('He left without ____ (say) goodbye.', ['saying'], 'without là giới từ → V-ing.'),
      fill('It’s no use ____ (complain) about the weather.', ['complaining'], 'Cụm cố định <b>It’s no use + V-ing</b> = làm… cũng vô ích.'),
      fill('My dad is used to ____ (get) up at 5 a.m.', ['getting'], '<b>be used to + V-ing</b> = đã quen với việc gì (to là giới từ). Đừng nhầm với used to + V (đã từng).'),
      fill('Before ____ (go) to bed, I always brush my teeth.', ['going'], 'before là giới từ → V-ing.')
    ]), 'dien'),
    K(S('Điền từ: Vinf sau make, let, động từ khuyết thiếu', 2, 'Chia động từ trong ngoặc: Vinf (không to), to V hay V-ing?', bx(['Vinf', 'to V', 'V-ing'], [
      fill('My mum made me ____ (tidy) my room.', ['tidy'], '<b>make + O + Vinf</b> (bắt ai làm gì), không có to.'),
      fill('The teacher let us ____ (leave) early.', ['leave'], '<b>let + O + Vinf</b> (cho phép ai làm gì).'),
      fill('You should ____ (drink) more water.', ['drink'], 'Sau <b>động từ khuyết thiếu</b> (can, could, should, must, will, may, might) → Vinf.'),
      fill('I’d rather ____ (stay) at home tonight.', ['stay'], '<b>would rather + Vinf</b> = thích… hơn.'),
      fill('She asked me ____ (help) her carry the boxes.', ['to help'], '<b>ask + O + to V</b> (nhờ ai làm gì). Khác với make/let.'),
      fill('We were made ____ (wait) for two hours.', ['to wait'], 'Ở thể BỊ ĐỘNG, make đi với to V: <b>be made to V</b>.'),
      fill('You had better ____ (take) an umbrella.', ['take'], '<b>had better + Vinf</b> = tốt hơn hết là nên.')
    ])), 'dien'),
    K(S('Sửa lỗi sai: dạng động từ (gạch chân)', 2, 'Mỗi câu có một phần gạch chân bị sai. Gõ lại phần đó cho đúng.', [
      fx('I really enjoy', 'to listen', 'to podcasts on the bus.', ['listening'], 'enjoy + <b>V-ing</b>, không đi với to V.'),
      fx('She wants', 'travelling', 'around Asia next year.', ['to travel'], 'want + <b>to V</b>.'),
      fx('He made me', 'to wash', 'the dishes.', ['wash'], 'make + O + <b>Vinf</b> (không to) ở thể chủ động.'),
      fx('Thank you for', 'invite', 'me to your party.', ['inviting'], 'Sau giới từ for → <b>V-ing</b>.'),
      fx('I look forward to', 'meet', 'your family.', ['meeting'], 'look forward <b>to + V-ing</b> (to là giới từ).'),
      fx('You must', 'to wear', 'a helmet on a motorbike.', ['wear'], 'must + <b>Vinf</b>.'),
      fx('We avoided', 'to drive', 'in the rush hour.', ['driving'], 'avoid + <b>V-ing</b>.')
    ]), 'sua'),
    K(S('Sửa lỗi sai: nghĩa thay đổi theo dạng động từ', 3, 'Mỗi câu có một phần gạch chân dùng sai dạng so với nghĩa trong ngoặc. Gõ lại cho đúng.', [
      fx('I remember', 'to lock', 'the door, so I’m sure it’s locked. (nhớ là ĐÃ khoá)', ['locking'], '<b>remember + V-ing</b> = nhớ đã làm (việc trong quá khứ). remember + to V = nhớ phải làm (việc chưa làm).'),
      fx('Please remember', 'turning', 'off the lights when you leave. (nhớ PHẢI tắt)', ['to turn'], '<b>remember + to V</b> = nhớ phải làm việc chưa làm.'),
      fx('He stopped', 'smoking', 'a cigarette because he was tired. (dừng lại ĐỂ hút)', ['to smoke'], '<b>stop + to V</b> = dừng việc đang làm để làm việc khác. stop + V-ing = bỏ hẳn việc đó.'),
      fx('I regret', 'to tell', 'him the secret yesterday. (hối hận vì ĐÃ nói)', ['telling'], '<b>regret + V-ing</b> = hối hận vì đã làm. regret + to V = lấy làm tiếc phải báo tin (We regret to inform you…).'),
      fx('If the computer doesn’t work, try', 'to restart', 'it. (thử làm cách này xem)', ['restarting'], '<b>try + V-ing</b> = thử làm gì xem kết quả thế nào. try + to V = cố gắng làm (việc khó).'),
      fx('After school she went on', 'studying', 'medicine at university. (chuyển sang học)', ['to study'], '<b>go on + to V</b> = chuyển sang làm việc khác. go on + V-ing = tiếp tục làm việc đang làm.')
    ]), 'sua'),
    K(S('Sắp xếp thành câu: to V, V-ing và Vinf', 1, 'Sắp xếp các từ thành câu hoàn chỉnh.', [
      order('She is interested in learning Japanese.', 'Cô ấy thích học tiếng Nhật.', 'be interested <b>in + V-ing</b>.'),
      order('My parents let me go to the concert.', 'Bố mẹ cho tôi đi xem hoà nhạc.', '<b>let + O + Vinf</b>.'),
      order('We hope to visit Hue next summer.', 'Chúng tôi hy vọng đến Huế vào hè tới.', '<b>hope + to V</b>.'),
      order('He gave up playing computer games.', 'Anh ấy đã bỏ chơi điện tử.', '<b>give up + V-ing</b> = từ bỏ việc gì.'),
      order('It is important to sleep eight hours a day.', 'Ngủ tám tiếng mỗi ngày là điều quan trọng.', '<b>It is + adj + to V</b>.'),
      order('I saw a man climbing the wall.', 'Tôi thấy một người đàn ông đang trèo tường.', 'Động từ tri giác <b>see + O + V-ing</b> = thấy ai đang làm gì (thấy một phần hành động).')
    ]), 'xep'),
    K(S('Sắp xếp thành câu: tính từ đuôi -ing / -ed', 2, 'Sắp xếp các từ thành câu đúng. Chú ý: -ed tả cảm xúc của người, -ing tả tính chất của vật/việc.', [
      order('The film was boring, so we left early.', 'Bộ phim chán nên chúng tôi về sớm.', 'Vật (the film) gây ra cảm giác → <b>-ing</b> (boring).'),
      order('I was bored, so I went for a walk.', 'Tôi chán nên đi dạo.', 'Người cảm thấy → <b>-ed</b> (bored).'),
      order('The news was really surprising.', 'Tin tức thật sự đáng ngạc nhiên.', 'the news gây ngạc nhiên → surprising.'),
      order('She felt tired after the long journey.', 'Cô ấy thấy mệt sau chuyến đi dài.', 'Người cảm thấy → tired.'),
      order('The students were excited about the trip.', 'Học sinh háo hức về chuyến đi.', 'be excited about = háo hức về.'),
      order('This lesson is very confusing.', 'Bài học này rất khó hiểu.', 'lesson gây bối rối → confusing.')
    ]), 'xep'),
    K(S('Viết câu: hoàn thành câu thứ hai', 3, 'Viết lại câu thứ nhất thành câu có nghĩa không đổi, bắt đầu bằng phần cho sẵn.', [
      W('Viết lại câu:', ['It was difficult for me to find a parking space.', '→ I had difficulty …'], ['I had difficulty finding a parking space.', 'I had difficulty in finding a parking space.'], '<b>have difficulty (in) + V-ing</b> = gặp khó khăn khi làm gì.'),
      W('Viết lại câu:', ['“Let’s go to the beach,” said Lan.', '→ Lan suggested …'], ['Lan suggested going to the beach.', 'Lan suggested that we go to the beach.', 'Lan suggested that we should go to the beach.'], '<b>suggest + V-ing</b> (hoặc suggest that + S + (should) V). Không nói suggest to go.'),
      W('Viết lại câu:', ['I don’t usually get up early, but now I do it every day.', '→ I am getting used …'], ['I am getting used to getting up early.'], '<b>get used to + V-ing</b> = đang dần quen với việc gì.'),
      W('Viết lại câu:', ['He said he would not lend me his bike.', '→ He refused …'], ['He refused to lend me his bike.'], '<b>refuse + to V</b> = từ chối làm gì.'),
      W('Viết lại câu:', ['It’s a waste of time to argue with him.', '→ It’s no use …'], ['It’s no use arguing with him.', 'It is no use arguing with him.'], '<b>It’s no use + V-ing</b>.'),
      W('Viết lại câu:', ['The doctor told me to stop eating sweets.', '→ The doctor advised …'], ['The doctor advised me to stop eating sweets.'], '<b>advise + O + to V</b>; stop + V-ing = bỏ hẳn.')
    ]), 'viet')
  ]);

  /* ======================= LIÊN TỪ ======================= */
  G.add('gm-conj', [
    K(S('Điền từ: and, but, or, so, because', 1, 'Điền liên từ thích hợp trong khung.', bx(['and', 'but', 'or', 'so', 'because'], [
      fill('It was raining, ____ we stayed at home.', ['so'], '<b>so</b> nối KẾT QUẢ: trời mưa → (vì thế) ở nhà.'),
      fill('I like tea, ____ my sister prefers coffee.', ['but'], '<b>but</b> nối hai ý TƯƠNG PHẢN.'),
      fill('Do you want rice ____ noodles?', ['or'], '<b>or</b> đưa ra LỰA CHỌN.'),
      fill('She was late ____ she missed the bus.', ['because'], '<b>because</b> + mệnh đề chỉ NGUYÊN NHÂN.'),
      fill('He opened the door ____ walked in.', ['and'], '<b>and</b> nối hai hành động nối tiếp, cùng chiều.'),
      fill('Hurry up, ____ you’ll be late for school.', ['or'], 'Câu mệnh lệnh + <b>or</b> = nếu không thì… (cảnh báo).'),
      fill('The shop was closed, ____ we went to the market instead.', ['so'], 'so = vì vậy, nối kết quả.')
    ])), 'dien'),
    K(S('Điền từ: although, despite, because of, unless', 2, 'Điền although, despite, because, because of hoặc unless. Chú ý: sau despite / because of là danh từ hoặc V-ing; sau although / because / unless là mệnh đề.', bx(['although', 'despite', 'because', 'because of', 'unless'], [
      fill('____ the heavy rain, the match went on.', ['Despite', 'despite'], 'Sau chỗ trống là CỤM DANH TỪ (the heavy rain) + nghĩa tương phản → <b>despite</b>.'),
      fill('____ it was cold, she didn’t wear a coat.', ['Although', 'although'], 'Sau chỗ trống là MỆNH ĐỀ (it was cold) + tương phản → <b>although</b>.'),
      fill('The flight was cancelled ____ the storm.', ['because of'], 'Sau là danh từ (the storm) + nguyên nhân → <b>because of</b>.'),
      fill('We moved to Da Nang ____ my dad got a new job there.', ['because'], 'Sau là mệnh đề + nguyên nhân → <b>because</b>.'),
      fill('You won’t pass the exam ____ you study harder.', ['unless'], '<b>unless</b> = if … not: Bạn sẽ không đỗ NẾU KHÔNG học chăm hơn.'),
      fill('____ feeling tired, he finished the report.', ['Despite', 'despite'], 'Sau là <b>V-ing</b> (feeling) → despite.')
    ])), 'dien'),
    K(S('Điền từ: cặp liên từ tương quan', 2, 'Điền từ còn thiếu của cặp liên từ: both … and, either … or, neither … nor, not only … but also.', [
      fill('She speaks both English ____ French.', ['and'], '<b>both … and</b> = cả … lẫn.'),
      fill('You can either call me ____ send me a message.', ['or'], '<b>either … or</b> = hoặc … hoặc.'),
      fill('Neither my brother ____ my sister likes durian.', ['nor'], '<b>neither … nor</b> = không … cũng không. Động từ chia theo chủ ngữ GẦN NHẤT (my sister → likes).'),
      fill('He is not only clever ____ also very kind.', ['but'], '<b>not only … but also</b> = không những … mà còn.'),
      fill('____ Minh nor Lan came to the party.', ['Neither', 'neither'], 'Đi cặp với nor → <b>Neither</b>.'),
      fill('We can go ____ by bus or by train.', ['either'], 'Đi cặp với or → <b>either</b>.')
    ]), 'dien'),
    K(S('Sửa lỗi sai: liên từ (gạch chân)', 2, 'Mỗi câu có một phần gạch chân bị sai. Gõ lại phần đó cho đúng.', [
      fx('', 'Although', 'the traffic, we arrived on time.', ['Despite', 'In spite of'], 'Sau chỗ trống là danh từ (the traffic) → dùng <b>Despite / In spite of</b>, không dùng although (although cần mệnh đề).'),
      fx('She was absent', 'because of', 'she was ill.', ['because'], 'Sau là MỆNH ĐỀ (she was ill) → <b>because</b>.'),
      fx('Although it was late,', 'but', 'they kept working.', ['-'], 'Đã có although thì KHÔNG dùng but. Gõ  -  để bỏ. Câu đúng: Although it was late, they kept working.'),
      fx('Neither Tom', 'or', 'Jerry was at home.', ['nor'], 'neither đi với <b>nor</b>.'),
      fx('Both my parents', 'and also', 'my uncle are doctors.', ['and'], '<b>both … and</b>, không thêm also.'),
      fx('I’ll go out', 'unless it doesn’t', 'rain.', ['unless it', 'if it doesn’t', 'if it does not'], 'unless đã mang nghĩa phủ định (= if not) → không dùng thêm doesn’t.')
    ]), 'sua'),
    K(S('Sửa lỗi sai: trạng từ liên kết và dấu câu', 3, 'Mỗi câu có một phần gạch chân sai về however, therefore, so… Gõ lại phần đó cho đúng (chú ý dấu câu).', [
      fx('The hotel was expensive.', 'But however,', 'the room was tiny.', ['However,'], 'Chỉ dùng một từ nối: <b>However,</b> đứng đầu câu, sau nó có dấu phẩy.'),
      fx('He studied hard,', 'therefore', 'he passed the exam.', ['so', 'and so'], 'therefore là trạng từ, không nối hai mệnh đề bằng dấu phẩy. Dùng <b>so</b>, hoặc “; therefore,”.'),
      fx('It was a sunny day', 'so that', 'we went to the beach.', ['so', ', so'], '<b>so</b> = vì vậy (kết quả). so that = để mà (mục đích).'),
      fx('She saved money', 'so as', 'she could buy a bike.', ['so that'], '<b>so that + mệnh đề</b> (để mà). so as to + Vinf.'),
      fx('', 'Despite of', 'being tired, he went to work.', ['Despite', 'In spite of'], '<b>Despite</b> KHÔNG đi với of. Dùng Despite + V-ing, hoặc In spite of + V-ing.'),
      fx('I was hungry;', 'moreover', 'I ate a sandwich.', ['so', 'therefore,'], 'Ý sau là KẾT QUẢ, không phải ý bổ sung → <b>so / therefore</b>. moreover = hơn nữa.')
    ]), 'sua'),
    K(S('Sắp xếp thành câu: liên từ', 1, 'Sắp xếp các từ thành câu hoàn chỉnh. Chú ý dấu phẩy.', [
      order('Although she was tired, she finished her homework.', 'Mặc dù mệt, cô ấy vẫn làm xong bài tập.', 'Mệnh đề Although đứng đầu → có dấu phẩy ngăn cách.'),
      order('We stayed inside because it was too hot.', 'Chúng tôi ở trong nhà vì trời quá nóng.', 'because + mệnh đề nguyên nhân, đứng sau thì không cần dấu phẩy.'),
      order('You can have either tea or coffee.', 'Bạn có thể uống trà hoặc cà phê.', 'either … or.'),
      order('He was late, so he took a taxi.', 'Anh ấy muộn nên bắt taxi.', 'so nối kết quả, trước so có dấu phẩy.'),
      order('Despite the rain, we went fishing.', 'Dù mưa, chúng tôi vẫn đi câu.', 'Despite + danh từ.'),
      order('I will call you when I arrive.', 'Tôi sẽ gọi bạn khi tôi đến.', 'Mệnh đề thời gian (when) dùng hiện tại đơn để nói tương lai.')
    ]), 'xep'),
    K(S('Sắp xếp thành câu: liên từ tương quan', 2, 'Sắp xếp các từ thành câu hoàn chỉnh.', [
      order('She is not only smart but also hard-working.', 'Cô ấy không chỉ thông minh mà còn chăm chỉ.', 'not only … but also nối hai tính từ cùng loại.'),
      order('Neither my mother nor my father drinks coffee.', 'Cả bố lẫn mẹ tôi đều không uống cà phê.', 'Động từ chia theo chủ ngữ gần nhất (my father → drinks).'),
      order('Both Hanoi and Hue are worth visiting.', 'Cả Hà Nội và Huế đều đáng đến thăm.', 'both … and + động từ số nhiều (are).'),
      order('We will either walk or take a bus.', 'Chúng tôi sẽ hoặc đi bộ hoặc đi xe buýt.', 'either … or nối hai động từ.'),
      order('Whether you like it or not, you must go.', 'Dù bạn thích hay không, bạn cũng phải đi.', 'whether … or not = dù … hay không.')
    ]), 'xep'),
    K(S('Viết câu: nối câu bằng liên từ cho sẵn', 2, 'Nối hai câu thành một câu, dùng từ trong ngoặc.', [
      W('Nối câu (although):', ['It was expensive.', 'She bought the dress.'], ['Although it was expensive, she bought the dress.', 'She bought the dress although it was expensive.'], 'although + mệnh đề chỉ sự tương phản.'),
      W('Nối câu (despite):', ['It was expensive.', 'She bought the dress.'], ['Despite the high price, she bought the dress.', 'Despite it being expensive, she bought the dress.', 'She bought the dress despite the high price.', 'Despite the fact that it was expensive, she bought the dress.'], 'despite + cụm danh từ / V-ing / the fact that + mệnh đề.'),
      W('Nối câu (because of):', ['The road was icy.', 'There were many accidents.'], ['There were many accidents because of the icy road.', 'Because of the icy road, there were many accidents.'], 'because of + cụm danh từ (the icy road).'),
      W('Nối câu (unless):', ['You must hurry.', 'Otherwise you will miss the train.'], ['Unless you hurry, you will miss the train.', 'You will miss the train unless you hurry.'], 'unless = if … not.'),
      W('Nối câu (so that):', ['I wrote it down.', 'I wouldn’t forget it.'], ['I wrote it down so that I wouldn’t forget it.', 'I wrote it down so that I would not forget it.'], 'so that + mệnh đề chỉ mục đích.'),
      W('Nối câu (neither … nor):', ['Lan didn’t come.', 'Mai didn’t come either.'], ['Neither Lan nor Mai came.'], 'neither … nor mang nghĩa phủ định → động từ ở dạng khẳng định (came).')
    ]), 'viet')
  ]);

  /* ======================= CỤM ĐỘNG TỪ ======================= */
  G.add('gm-phrasal', [
    K(S('Điền từ: tiểu từ up, down, on, off', 1, 'Điền tiểu từ thích hợp.', bx(['up', 'down', 'on', 'off'], [
      fill('Please turn ____ the TV. I’m trying to sleep.', ['off'], '<b>turn off</b> = tắt (thiết bị). Ngược lại: turn on = bật.'),
      fill('It’s cold. Put ____ your jacket.', ['on'], '<b>put on</b> = mặc vào. Ngược lại: take off = cởi ra.'),
      fill('Could you turn ____ the music? It’s too loud.', ['down'], '<b>turn down</b> = vặn nhỏ (âm lượng). turn up = vặn to.'),
      fill('I usually get ____ at 6 a.m.', ['up'], '<b>get up</b> = thức dậy, ra khỏi giường.'),
      fill('The plane took ____ an hour late.', ['off'], '<b>take off</b> (máy bay) = cất cánh.'),
      fill('Sit ____ and relax.', ['down'], '<b>sit down</b> = ngồi xuống.'),
      fill('Don’t give ____! You can do it.', ['up'], '<b>give up</b> = bỏ cuộc.')
    ])), 'dien'),
    K(S('Điền từ: tiểu từ out, in, back, away', 2, 'Điền tiểu từ thích hợp.', bx(['out', 'in', 'back', 'away'], [
      fill('Please fill ____ this form.', ['in', 'out'], '<b>fill in / fill out</b> = điền (mẫu đơn). Cả hai đều đúng.'),
      fill('We ran ____ of milk, so I went to the shop.', ['out'], '<b>run out of</b> = hết sạch.'),
      fill('Can I give you the book ____ tomorrow?', ['back'], '<b>give back</b> = trả lại.'),
      fill('Don’t throw ____ that box. We can use it again.', ['away'], '<b>throw away</b> = vứt đi.'),
      fill('What time did you check ____ at the hotel?', ['in'], '<b>check in</b> = làm thủ tục nhận phòng. check out = trả phòng.'),
      fill('Watch ____! There’s a car coming.', ['out'], '<b>Watch out!</b> = Cẩn thận!'),
      fill('I’ll call you ____ later. I’m busy now.', ['back'], '<b>call back</b> = gọi lại.')
    ])), 'dien'),
    K(S('Điền từ: cụm động từ theo nghĩa', 2, 'Điền cụm động từ đúng (chia động từ nếu cần) với nghĩa trong ngoặc.', bx(['look after', 'look for', 'find out', 'set up', 'put off', 'get on with'], [
      fill('Who will ____ your cat when you’re away? (chăm sóc)', ['look after'], '<b>look after</b> = chăm sóc.'),
      fill('I’m ____ my keys. Have you seen them? (đang tìm)', ['looking for'], '<b>look for</b> = tìm; câu ở thì tiếp diễn → looking for.'),
      fill('We need to ____ what time the museum opens. (tìm hiểu)', ['find out'], '<b>find out</b> = tìm ra, tìm hiểu thông tin.'),
      fill('They ____ the meeting until next week. (hoãn)', ['put off'], '<b>put off</b> = hoãn. Câu quá khứ, put không đổi dạng.'),
      fill('My aunt ____ her own bakery in 2020. (thành lập)', ['set up'], '<b>set up</b> = thành lập; set quá khứ vẫn là set.'),
      fill('Do you ____ your classmates? (hoà hợp)', ['get on with', 'get along with'], '<b>get on with</b> = hoà hợp với ai.')
    ])), 'dien'),
    K(S('Sửa lỗi sai: vị trí tân ngữ trong cụm động từ', 2, 'Mỗi câu có một phần gạch chân sai. Gõ lại phần đó cho đúng.', [
      fx('My jacket is on the chair. Can you', 'pick up it', 'for me?', ['pick it up'], 'Tân ngữ là ĐẠI TỪ (it, them, him…) phải đứng GIỮA động từ và tiểu từ: <b>pick it up</b>.'),
      fx('The radio is too loud. Please', 'turn down it', '.', ['turn it down'], 'Đại từ đứng giữa: <b>turn it down</b>.'),
      fx('I can’t find my glasses. Can you help me', 'look them for', '?', ['look for them'], '<b>look for</b> là cụm KHÔNG TÁCH được: tân ngữ luôn đứng sau → look for them.'),
      fx('Here are your shoes.', 'Put on them', '.', ['Put them on'], 'put on tách được: <b>Put them on</b>.'),
      fx('She', 'looks her baby after', 'very well.', ['looks after her baby'], 'look after không tách được → looks after her baby.'),
      fx('These are old magazines. Let’s', 'throw away them', '.', ['throw them away'], 'Đại từ đứng giữa: <b>throw them away</b>.')
    ]), 'sua'),
    K(S('Sửa lỗi sai: nhầm tiểu từ', 2, 'Mỗi câu có một tiểu từ gạch chân bị sai. Gõ lại cụm động từ đúng.', [
      fx('We have run', 'off', 'of rice. Can you buy some?', ['out'], '<b>run out of</b> = hết.'),
      fx('Please', 'turn off', 'the light. It’s too dark in here.', ['turn on'], 'Trời tối thì phải BẬT → turn on.'),
      fx('The meeting was put', 'on', 'because the boss was ill.', ['off'], '<b>put off</b> = hoãn.'),
      fx('I grew', 'over', 'in a small village in Nghe An.', ['up'], '<b>grow up</b> = lớn lên.'),
      fx('Can you', 'take care about', 'my plants while I’m away?', ['take care of', 'look after'], '<b>take care of</b> = chăm sóc.'),
      fx('He came', 'over', 'a good idea for the project.', ['up with'], '<b>come up with</b> = nghĩ ra (ý tưởng).')
    ]), 'sua'),
    K(S('Sắp xếp thành câu: cụm động từ', 1, 'Sắp xếp các từ thành câu hoàn chỉnh.', [
      order('Please turn it off before you leave.', 'Làm ơn tắt nó đi trước khi bạn về.', 'Đại từ it đứng giữa turn và off.'),
      order('She is looking after her little brother.', 'Cô ấy đang trông em trai.', 'look after không tách.'),
      order('We have run out of sugar.', 'Chúng tôi hết đường rồi.', 'run out of + danh từ.'),
      order('He gave up smoking last year.', 'Anh ấy bỏ thuốc lá năm ngoái.', 'give up + V-ing.'),
      order('Can you pick me up at the station?', 'Bạn đón tôi ở ga được không?', 'pick sb up = đón ai; đại từ me đứng giữa.'),
      order('I am looking forward to the holiday.', 'Tôi đang mong kỳ nghỉ.', 'look forward to + danh từ / V-ing.')
    ]), 'xep'),
    K(S('Sắp xếp thành câu: cụm động từ ba từ', 3, 'Sắp xếp các từ thành câu hoàn chỉnh.', [
      order('I can’t put up with this noise any more.', 'Tôi không chịu nổi tiếng ồn này nữa.', '<b>put up with</b> = chịu đựng.'),
      order('She came up with a great idea.', 'Cô ấy nghĩ ra một ý tưởng tuyệt vời.', '<b>come up with</b> = nghĩ ra.'),
      order('We need to cut down on sugar.', 'Chúng ta cần cắt giảm đường.', '<b>cut down on</b> = cắt giảm.'),
      order('Do you get on with your neighbours?', 'Bạn có hoà hợp với hàng xóm không?', '<b>get on with</b> = hoà hợp.'),
      order('He dropped out of university after one year.', 'Anh ấy bỏ học đại học sau một năm.', '<b>drop out of</b> = bỏ học giữa chừng.')
    ]), 'xep'),
    K(S('Viết câu: thay động từ bằng cụm động từ', 2, 'Viết lại câu, thay từ in nghiêng trong ngoặc bằng cụm động từ có nghĩa tương đương.', [
      W('Viết lại câu:', ['The match was postponed because of the rain. (postponed)'], ['The match was put off because of the rain.'], 'postpone = <b>put off</b>.'),
      W('Viết lại câu:', ['Please extinguish your cigarettes. (extinguish)'], ['Please put out your cigarettes.', 'Please put your cigarettes out.'], 'extinguish = <b>put out</b> (dập tắt).'),
      W('Viết lại câu:', ['I will investigate the problem. (investigate)'], ['I will look into the problem.'], 'investigate = <b>look into</b>.'),
      W('Viết lại câu:', ['She tolerated his rude behaviour for years. (tolerated)'], ['She put up with his rude behaviour for years.'], 'tolerate = <b>put up with</b>.'),
      W('Viết lại câu:', ['They established the company in 2015. (established)'], ['They set up the company in 2015.', 'They set the company up in 2015.'], 'establish = <b>set up</b>.'),
      W('Viết lại câu:', ['We discovered the truth later. (discovered)'], ['We found out the truth later.', 'We found the truth out later.'], 'discover (thông tin) = <b>find out</b>.')
    ]), 'viet')
  ]);

  /* ======================= MỆNH ĐỀ VÀ CÂU ======================= */
  G.add('gm-clauses', [
    K(S('Điền từ: liên từ nối mệnh đề', 1, 'Điền từ trong khung để nối hai mệnh đề.', bx(['and', 'but', 'so', 'because', 'when', 'if'], [
      fill('I was tired, ____ I went to bed early.', ['so'], 'Mệnh đề sau là KẾT QUẢ → so. Đây là câu GHÉP (hai mệnh đề độc lập).'),
      fill('She smiled ____ she saw the present.', ['when'], 'when mở đầu mệnh đề PHỤ chỉ thời gian → câu PHỨC.'),
      fill('We will go to the beach ____ it’s sunny tomorrow.', ['if'], 'if mở đầu mệnh đề điều kiện (mệnh đề phụ).'),
      fill('He wanted to come, ____ he was too busy.', ['but'], 'Tương phản → but (câu ghép).'),
      fill('I stayed at home ____ I had a cold.', ['because'], 'Nguyên nhân → because (câu phức).'),
      fill('Mai sings ____ her brother plays the guitar.', ['and'], 'Hai ý ngang nhau, cùng chiều → and.')
    ])), 'dien'),
    K(S('Điền từ: câu hỏi, câu mệnh lệnh, câu cảm thán', 2, 'Điền MỘT từ để hoàn thành câu.', [
      fill('____ a beautiful day it is!', ['What', 'what'], 'Câu cảm thán với danh từ: <b>What + a/an + adj + N + S + V!</b>'),
      fill('____ fast he runs!', ['How', 'how'], 'Câu cảm thán với tính từ / trạng từ: <b>How + adj/adv + S + V!</b>'),
      fill('____ touch the oven. It’s hot!', ['Don’t', 'Do not', 'don’t'], 'Câu mệnh lệnh phủ định: <b>Don’t + Vinf</b>.'),
      fill('____ go to the cinema tonight, shall we?', ['Let’s', 'Let us', 'let’s'], 'Rủ rê: <b>Let’s + Vinf</b>, câu hỏi đuôi là shall we?'),
      fill('____ do you live? — In Da Nang.', ['Where', 'where'], 'Hỏi nơi chốn → Where.'),
      fill('____ interesting the book was!', ['How', 'how'], 'How + adj (interesting) + S + V!')
    ]), 'dien'),
    K(S('Điền từ: mệnh đề danh từ (that, what, whether)', 3, 'Điền that, what, whether hoặc where để mở đầu mệnh đề danh từ.', bx(['that', 'what', 'whether', 'where'], [
      fill('I think ____ she is right.', ['that', '-'], 'think + <b>that</b> + mệnh đề (có thể bỏ that).'),
      fill('I don’t know ____ he wants.', ['what'], 'Mệnh đề thiếu tân ngữ (he wants ___) → <b>what</b> = cái mà.'),
      fill('She asked me ____ I was free on Sunday.', ['whether', 'if'], 'Câu hỏi Yes/No gián tiếp → <b>whether / if</b>.'),
      fill('Do you know ____ the nearest bank is?', ['where'], 'Hỏi nơi chốn gián tiếp → where; trật tự S + V (the nearest bank is).'),
      fill('____ you said yesterday made me happy.', ['What', 'what'], 'Mệnh đề danh từ làm CHỦ NGỮ, thiếu tân ngữ của said → What.'),
      fill('The problem is ____ we don’t have enough time.', ['that'], 'be + <b>that</b> + mệnh đề đầy đủ.')
    ])), 'dien'),
    K(S('Sửa lỗi sai: câu thiếu thành phần, câu chạy dài', 2, 'Mỗi câu có một phần gạch chân sai. Gõ lại phần đó cho đúng.', [
      fx('', 'Because of it was raining', ', we stayed inside.', ['Because it was raining', 'As it was raining', 'Since it was raining'], 'Sau chỗ trống là MỆNH ĐỀ (it was raining) → <b>because</b>, không dùng because of (because of + danh từ).'),
      fx('My brother', 'very tall', 'and plays basketball.', ['is very tall'], 'Thiếu ĐỘNG TỪ: câu cần be → is very tall.'),
      fx('I love reading,', 'my sister', 'loves swimming.', ['but my sister', 'and my sister'], 'Hai mệnh đề độc lập không nối bằng dấu phẩy suông (lỗi comma splice) → thêm and/but.'),
      fx('', 'Is very hot', 'today.', ['It is very hot', 'It’s very hot'], 'Tiếng Anh luôn cần CHỦ NGỮ: dùng chủ ngữ giả It.'),
      fx('Although he was tired,', 'but he', 'kept working.', ['he'], 'Although và but không dùng cùng nhau.'),
      fx('Do you know where', 'does she live', '?', ['she lives'], 'Câu hỏi gián tiếp dùng trật tự câu kể: <b>where she lives</b>.')
    ]), 'sua'),
    K(S('Sửa lỗi sai: câu cảm thán và câu mệnh lệnh', 2, 'Mỗi câu có một phần gạch chân sai. Gõ lại phần đó cho đúng.', [
      fx('', 'How a nice', 'house you have!', ['What a nice'], 'Có danh từ (house) → <b>What a nice house…!</b>'),
      fx('What', 'a beautiful', 'flowers they are!', ['beautiful'], 'Danh từ SỐ NHIỀU (flowers) không dùng a → <b>What beautiful flowers</b> they are!'),
      fx('', 'Not touch', 'the wet paint!', ['Don’t touch', 'Do not touch'], 'Mệnh lệnh phủ định: <b>Don’t + Vinf</b>.'),
      fx('', 'Let’s to go', 'home now.', ['Let’s go'], 'Let’s + <b>Vinf</b>, không có to.'),
      fx('', 'What fast', 'he drives!', ['How fast'], 'Trạng từ (fast) không có danh từ → <b>How fast</b>.'),
      fx('', 'Be not', 'late again!', ['Don’t be'], 'Mệnh lệnh phủ định với be: <b>Don’t be</b> late!')
    ]), 'sua'),
    K(S('Sắp xếp thành câu: câu ghép và câu phức', 2, 'Sắp xếp các từ thành câu hoàn chỉnh. Chú ý dấu phẩy.', [
      order('When the bell rang, the students left the room.', 'Khi chuông reo, học sinh rời khỏi phòng.', 'Mệnh đề phụ (When…) đứng đầu → dấu phẩy trước mệnh đề chính.'),
      order('I wanted to buy it, but it was too expensive.', 'Tôi muốn mua nhưng nó quá đắt.', 'Câu ghép: dấu phẩy + but.'),
      order('If you need help, just call me.', 'Nếu cần giúp, cứ gọi tôi.', 'Mệnh đề if đứng đầu → dấu phẩy.'),
      order('She stayed at home because she was ill.', 'Cô ấy ở nhà vì bị ốm.', 'Mệnh đề because đứng sau → không cần phẩy.'),
      order('It was late, so we took a taxi.', 'Trời đã muộn nên chúng tôi đi taxi.', 'Câu ghép với so.'),
      order('The man who lives next door is a pilot.', 'Người đàn ông sống bên cạnh là phi công.', 'Mệnh đề quan hệ nằm trong câu phức.')
    ]), 'xep'),
    K(S('Sắp xếp thành câu: câu cảm thán, câu hỏi gián tiếp', 3, 'Sắp xếp các từ thành câu hoàn chỉnh.', [
      order('What a lovely garden you have!', 'Vườn nhà bạn đẹp quá!', 'What + a + adj + N + S + V!'),
      order('How quickly the time goes!', 'Thời gian trôi nhanh quá!', 'How + adv + S + V!'),
      order('Could you tell me where the station is?', 'Bạn chỉ giúp tôi ga ở đâu được không?', 'Câu hỏi gián tiếp: where + S + V (the station is).'),
      order('I wonder whether she will come.', 'Tôi tự hỏi liệu cô ấy có đến không.', 'whether + S + V.'),
      order('Do you know what time it is?', 'Bạn có biết mấy giờ rồi không?', 'what time + S + V (it is).')
    ]), 'xep'),
    K(S('Viết câu: đổi loại câu', 3, 'Viết lại câu theo yêu cầu trong ngoặc, giữ nguyên nghĩa.', [
      W('Viết lại câu (câu cảm thán với What):', ['It is a very interesting film.'], ['What an interesting film it is!', 'What an interesting film!'], 'interesting bắt đầu bằng nguyên âm → <b>an</b>: What an interesting film it is!'),
      W('Viết lại câu (câu cảm thán với How):', ['She sings very beautifully.'], ['How beautifully she sings!'], 'How + trạng từ + S + V!'),
      W('Viết lại câu (câu hỏi gián tiếp):', ['Where does Lan live?', '→ Do you know …'], ['Do you know where Lan lives?'], 'Câu hỏi gián tiếp bỏ trợ động từ does, động từ chia theo chủ ngữ: where Lan lives.'),
      W('Viết lại câu (câu phức với because):', ['The road was flooded. We couldn’t go to school.'], ['We couldn’t go to school because the road was flooded.', 'Because the road was flooded, we couldn’t go to school.', 'We could not go to school because the road was flooded.'], 'because + nguyên nhân.'),
      W('Viết lại câu (câu ghép với but):', ['Although he is rich, he isn’t happy.'], ['He is rich, but he isn’t happy.', 'He is rich, but he is not happy.', 'He’s rich, but he isn’t happy.'], 'Đổi although (câu phức) thành but (câu ghép): bỏ although, thêm “, but”.'),
      W('Viết lại câu (câu mệnh lệnh phủ định):', ['You mustn’t park here.'], ['Don’t park here.', 'Do not park here.'], 'Lệnh cấm → Don’t + Vinf.')
    ]), 'viet')
  ]);

})();
