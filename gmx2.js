/* gmx2.js: bài tập bổ sung để MỖI chủ điểm ngữ pháp có đủ mọi dạng bài
   (chọn đáp án, điền từ, viết ngắn, sắp xếp, nối cột, sửa lỗi, sửa gạch chân, điền đoạn văn, viết lại câu, gộp câu, nghe chép).
   File này: các thì. Bài cho các chủ điểm khác ở gmx3.js. Nạp sau gmx.js. */
window.GX = (function () {
  var X = window.GMX = window.GMX || {};
  /* xáo vị trí đáp án đúng theo nội dung (ổn định giữa các lần mở, không phải lúc nào cũng là phương án đầu) */
  function mix(o, a) {
    var h = 0, s = o.join('|'); for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
    var p = h % o.length, right = o[a], rest = o.filter(function (x, k) { return k !== a; });
    rest.splice(p, 0, right); return { o: rest, a: p };
  }
  /* Chỗ trống gõ tay: [[đáp án…], 'giải thích'] (không có số thứ tự đáp án). Chỗ trống chọn: [[phương án…], số, 'giải thích']. */
  function blank(x) { if (!Array.isArray(x[0]) || typeof x[1] !== 'number') return { a: [].concat(x[0]), x: x[1] }; var m = mix(x[0], x[1]); return { o: m.o, a: m.a, x: x[2] }; }
  return {
    add: function (id, sets) { X[id] = (X[id] || []).concat(sets); },
    mcq: function (q, o, a, exp) { var m = mix(o, a); return { t: 'mcq', q: q, o: m.o, a: m.a, exp: exp }; },
    S: function (title, lv, ins, items) { return { title: title, lv: lv, ins: ins, items: items }; },
    fx: function (pre, bad, post, a, exp) { return { t: 'fx', q: 'Phần gạch chân có lỗi. Hãy gõ lại phần gạch chân cho đúng.', pre: pre, bad: bad, post: post, a: a, exp: exp }; },
    rew: function (s, kw, a, exp) { return { t: 'rew', q: 'Viết lại câu sao cho nghĩa không đổi, dùng từ cho sẵn.', s: s, kw: kw, a: a, exp: exp }; },
    comb: function (src, a, exp) { return { t: 'comb', q: 'Gộp các câu sau thành MỘT câu hoàn chỉnh, giữ đủ ý.', src: src, a: a, exp: exp }; },
    dict: function (s, exp, alt) { return { t: 'dict', q: 'Nghe rồi gõ lại đúng câu bạn nghe được.', au: s, a: [s].concat(alt || []), exp: exp }; },
    short: function (q, a, exp) { return { t: 'short', q: q, a: a, exp: exp }; },
    fill: function (q, a, exp, hint) { var o = { t: 'fill', q: q, a: a, exp: exp }; if (hint) o.hint = hint; return o; },
    fix: function (s, a, exp) { return { t: 'fix', q: 'Câu sau có MỘT lỗi sai. Hãy viết lại cho đúng:', s: s, a: a, exp: exp }; },
    match: function (q, l, r, exp) { return { t: 'match', q: q, l: l, r: r, exp: exp }; },
    cz: function (tx, b, exp, q) { return { t: 'cz', q: q || 'Chọn hoặc điền đáp án đúng cho mỗi chỗ trống.', tx: tx, b: b.map(blank), exp: exp }; }
  };
})();

(function (G) {
  var S = G.S, fx = G.fx, rew = G.rew, comb = G.comb, dict = G.dict, match = G.match, cz = G.cz;
  var FXI = 'Mỗi câu có một phần gạch chân bị sai. Gõ lại đúng phần gạch chân (không gõ cả câu).';
  var CZI = 'Đọc cả đoạn trước, rồi chọn hoặc gõ dạng đúng cho từng chỗ trống. Ngữ cảnh quyết định thì.';
  var MTI = 'Chọn ở cột phải ý khớp với từng dòng bên trái.';
  var RWI = 'Viết lại câu thứ hai sao cho nghĩa không đổi, bắt buộc dùng từ cho sẵn.';
  var CBI = 'Nối các câu ngắn thành một câu, dùng đúng thì và từ nối.';
  var DCI = 'Bấm 🔊 Nghe (có thể nghe chậm), rồi gõ lại nguyên câu. Chú ý đuôi -s, -ed và trợ động từ.';

  /* ---------- Hiện tại đơn ---------- */
  G.add('gm-present-simple', [
    S('Nối cột: cách dùng của hiện tại đơn', 1, MTI, [
      match('Nối câu với cách dùng:', ['Water boils at 100°C.', 'I usually walk to school.', 'The train leaves at 7:15 tonight.', 'Ronaldo shoots… and scores!', 'I promise I won’t tell anyone.'], ['sự thật hiển nhiên', 'thói quen', 'lịch trình cố định', 'bình luận trực tiếp', 'lời hứa, quyết định lúc nói'], 'Năm cách dùng chính của hiện tại đơn.'),
      match('Nối chủ ngữ với động từ đúng:', ['She', 'They', 'My brother', 'You', 'The shop'], ['watches TV', 'watch TV', 'fixes cars', 'study hard', 'opens at 8'], 'Ngôi thứ ba số ít (she, my brother, the shop) → V-s/es.')
    ]),
    S('Sửa phần gạch chân (hiện tại đơn)', 3, FXI, [
      fx('My father', 'go', 'to work by bus every day.', ['goes'], 'Chủ ngữ ngôi thứ ba số ít → goes.'),
      fx('She', 'don’t like', 'spicy food.', ['doesn’t like', 'does not like'], 'she → doesn’t + V.'),
      fx('', 'Do', 'your sister work in a bank?', ['Does'], 'your sister = ngôi thứ ba số ít → Does.'),
      fx('The sun', 'rise', 'in the east.', ['rises'], 'Sự thật hiển nhiên, chủ ngữ số ít → rises.'),
      fx('He never', 'watchs', 'horror films.', ['watches'], 'Tận cùng -ch → thêm -es: watches.'),
      fx('My parents', 'lives', 'in Da Nang.', ['live'], 'My parents là số nhiều → live.'),
      fx('How often', 'does he goes', 'swimming?', ['does he go'], 'Sau does dùng V nguyên mẫu.'),
      fx('The baby', 'cry', 'every night.', ['cries'], 'Phụ âm + y → ies.')
    ]),
    S('Điền đoạn văn: một ngày của Minh', 2, CZI, [
      cz('Minh {1} (be) a nurse. He {2} (get) up at 5 a.m. because his shift {3} (start) at six. He {4} (not / have) breakfast at home; he usually {5} (buy) a bánh mì on the way. His wife {6} (teach) at a primary school, so they rarely {7} (see) each other during the day.', [
        [['is', 'are', 'be'], 0, 'He → is.'], [['gets', 'get', 'getting'], 0, 'He + gets.'], [['starts', 'start', 'is starting'], 0, 'Lịch cố định, chủ ngữ số ít → starts.'], [['doesn’t have', 'don’t have', 'hasn’t'], 0, 'He → doesn’t + V.'], [['buys', 'buy', 'buying'], 0, 'usually + V-s.'], [['teaches', 'teach', 'teachs'], 0, '-ch → teaches.'], [['see', 'sees', 'seeing'], 0, 'they → see.']
      ], 'Thói quen hằng ngày → hiện tại đơn.'),
      cz('A: {1} you {2} (know) where Hoa lives?\nB: Yes, she {3} (live) near the river. But she {4} (not / be) at home now; she {5} (work) on Saturdays.', [
        [['Do', 'Does', 'Are'], 0, 'you → Do.'], [['know'], 'Sau Do dùng V nguyên mẫu.'], [['lives', 'live', 'living'], 0, 'she → lives.'], [['isn’t', 'doesn’t', 'not'], 0, 'be phủ định → isn’t.'], [['works'], 'Thói quen (on Saturdays), she → works.']
      ], 'Hội thoại dùng hiện tại đơn cho sự thật và thói quen.')
    ])
  ]);

  /* ---------- Hiện tại tiếp diễn ---------- */
  G.add('gm-present-continuous', [
    S('Nối cột: hiện tại tiếp diễn', 1, MTI, [
      match('Nối câu với cách dùng:', ['Look! It’s snowing.', 'I’m reading a great book these days.', 'We’re meeting Tom at 6 tomorrow.', 'He’s always losing his keys!', 'Prices are rising quickly.'], ['đang xảy ra ngay lúc nói', 'đang diễn ra trong giai đoạn này', 'kế hoạch đã sắp xếp', 'phàn nàn thói quen xấu', 'xu hướng đang thay đổi'], 'Năm cách dùng chính của hiện tại tiếp diễn.'),
      match('Nối động từ với dạng V-ing đúng:', ['swim', 'make', 'lie', 'travel', 'study'], ['swimming', 'making', 'lying', 'travelling', 'studying'], 'Gấp đôi phụ âm (swimming), bỏ e (making), ie → y (lying).')
    ]),
    S('Sửa phần gạch chân (hiện tại tiếp diễn)', 3, FXI, [
      fx('Be quiet! The baby', 'sleeps', 'now.', ['is sleeping', '’s sleeping'], 'now → hiện tại tiếp diễn.'),
      fx('They', 'is playing', 'football in the park.', ['are playing', '’re playing'], 'They → are.'),
      fx('I', 'am knowing', 'the answer.', ['know'], 'know là động từ trạng thái, không dùng tiếp diễn.'),
      fx('Look! The bus', 'come', '.', ['is coming', '’s coming'], 'Look! → đang xảy ra.'),
      fx('She is', 'writeing', 'an email.', ['writing'], 'Bỏ e trước -ing.'),
      fx('', 'Are', 'he working from home today?', ['Is'], 'he → Is.'),
      fx('We', 'are not go', 'to the party tonight.', ['are not going', 'aren’t going'], 'be + not + V-ing.'),
      fx('This soup', 'is tasting', 'delicious.', ['tastes'], 'taste (có vị) là động từ trạng thái.')
    ]),
    S('Điền đoạn văn: gọi điện từ bãi biển', 2, CZI, [
      cz('Hi Mum! I {1} (call) from Nha Trang. The weather is lovely and we {2} (have) a great time. Right now Dad {3} (swim) and Linh {4} (build) a sandcastle. I {5} (sit) under an umbrella. We {6} (fly) home on Sunday; the tickets are booked.', [
        [['am calling', 'call', 'calls'], 0, 'Ngay lúc nói.'], [['are having', 'have', 'has'], 0, 'have a time (trải qua) dùng tiếp diễn được.'], [['is swimming', 'swims', 'swiming'], 0, 'Right now.'], [['is building', 'builds', 'build'], 0, 'Right now.'], [['am sitting', 'sit', 'sitting'], 0, 'Đang diễn ra.'], [['are flying', 'fly', 'flies'], 0, 'Kế hoạch đã sắp xếp (tickets are booked).']
      ], 'Bưu thiếp/cuộc gọi kể việc đang diễn ra.'),
      cz('These days more people {1} (work) from home. Many companies {2} (change) their offices, and the number of cafés with Wi-Fi {3} (grow) fast. I {4} (not / like) working at home, though, so I {5} (look) for a co-working space.', [
        [['are working'], 'Xu hướng hiện nay.'], [['are changing'], 'Đang thay đổi.'], [['is growing'], 'the number of → số ít → is.'], [['don’t like', 'do not like'], 'like là động từ trạng thái → hiện tại đơn.'], [['am looking', '’m looking'], 'Đang diễn ra trong giai đoạn này.']
      ], 'Phân biệt tiếp diễn (xu hướng) với động từ trạng thái.')
    ])
  ]);

  /* ---------- Hiện tại hoàn thành ---------- */
  G.add('gm-present-perfect', [
    S('Nối cột: hiện tại hoàn thành', 1, MTI, [
      match('Nối động từ với V3:', ['go', 'see', 'write', 'buy', 'be'], ['gone', 'seen', 'written', 'bought', 'been'], 'Học thuộc V3 bất quy tắc.'),
      match('Nối từ tín hiệu với cách dùng:', ['for', 'since', 'already', 'yet', 'ever'], ['+ khoảng thời gian', '+ mốc thời gian', 'rồi (sớm hơn dự kiến)', 'chưa / chưa? (câu phủ định, nghi vấn)', 'đã từng (câu hỏi)'], 'Từ tín hiệu hay đi với hiện tại hoàn thành.')
    ]),
    S('Sửa phần gạch chân (hiện tại hoàn thành)', 3, FXI, [
      fx('I', 'have saw', 'that film twice.', ['have seen', '’ve seen'], 'have + V3: seen.'),
      fx('She has lived here', 'since', 'ten years.', ['for'], 'ten years là khoảng → for.'),
      fx('We', 'have finished', 'the project last week.', ['finished'], 'last week là mốc quá khứ → quá khứ đơn.'),
      fx('', 'Did you ever be', 'to Japan?', ['Have you ever been'], 'Kinh nghiệm → Have you ever been.'),
      fx('He', 'have', 'just arrived.', ['has'], 'He → has.'),
      fx('I haven’t finished my homework', 'already', '.', ['yet'], 'Câu phủ định → yet.'),
      fx('They', 'have went', 'home.', ['have gone', '’ve gone'], 'V3 của go là gone.'),
      fx('How long', 'do you know', 'Lan?', ['have you known'], 'Kéo dài từ quá khứ đến nay → have you known.')
    ]),
    S('Điền đoạn văn: email cho bạn', 2, CZI, [
      cz('Hi Nam,\nSorry I {1} (not / write) for so long. I {2} (be) really busy since I moved to Hanoi. I {3} (find) a new job and I {4} (already / make) some friends. I {5} (not / visit) the Old Quarter yet, but I {6} (try) lots of street food. {7} you ever {8} (eat) bún chả?', [
        [['haven’t written', 'didn’t write', 'don’t write'], 0, 'Chưa viết tính đến nay.'], [['have been', 'was', 'am'], 0, 'since → hiện tại hoàn thành.'], [['have found', 'found', 'find'], 0, 'Kết quả còn đến nay.'], [['have already made', 'already made', 'made already'], 0, 'already đứng giữa have và V3.'], [['haven’t visited', 'didn’t visit', 'don’t visit'], 0, 'yet → hiện tại hoàn thành.'], [['have tried', 'tried', 'try'], 0, 'Kinh nghiệm đến nay.'], [['Have', 'Did', 'Do'], 0, 'ever + hiện tại hoàn thành.'], [['eaten'], 'V3 của eat.']
      ], 'Email kể những gì đã làm được tính đến nay.'),
      cz('Our city {1} (change) a lot over the last ten years. The government {2} (build) three new bridges, and the population {3} (grow) by 20%. However, air pollution {4} (become) a serious problem.', [
        [['has changed'], 'over the last ten years → hiện tại hoàn thành.'], [['has built'], 'Kết quả đến nay.'], [['has grown'], 'V3 của grow là grown.'], [['has become'], 'V3 của become là become.']
      ], 'Mô tả thay đổi đến hiện tại (hay dùng trong IELTS).')
    ])
  ]);

  /* ---------- Hiện tại hoàn thành tiếp diễn ---------- */
  G.add('gm-present-perfect-continuous', [
    S('Sửa phần gạch chân (HTHT tiếp diễn)', 3, FXI, [
      fx('I', 'have waiting', 'for you for an hour!', ['have been waiting', '’ve been waiting'], 'have been + V-ing.'),
      fx('She', 'has been knowing', 'him for years.', ['has known', '’s known'], 'know là động từ trạng thái → hiện tại hoàn thành.'),
      fx('It', 'have been raining', 'since morning.', ['has been raining', '’s been raining'], 'It → has.'),
      fx('How long', 'are you learning', 'English?', ['have you been learning'], 'Kéo dài đến nay → have you been learning.'),
      fx('He’s tired because he', 'has been run', '.', ['has been running', '’s been running'], 'been + V-ing.'),
      fx('We have been living here', 'since', 'five years.', ['for'], 'Khoảng thời gian → for.')
    ]),
    S('Điền đoạn văn: vì sao bạn mệt?', 2, CZI, [
      cz('A: You look exhausted. What {1} you {2} (do)?\nB: I {3} (paint) the kitchen all morning. And my neighbours {4} (play) loud music since 8 a.m., so I can’t rest.\nA: How many walls {5} you {6} (paint) so far?\nB: Three. One more to go!', [
        [['have', 'has', 'did'], 0, 'Hỏi việc vừa làm có kết quả hiện tại.'], [['been doing'], 'have you been doing.'], [['have been painting', 'painted', 'paint'], 0, 'Hoạt động kéo dài, để lại dấu vết.'], [['have been playing', 'played', 'are play'], 0, 'since 8 a.m. → kéo dài đến nay.'], [['have', 'did', 'are'], 0, 'How many → nhấn kết quả → HTHT.'], [['painted'], 'Đếm số lượng xong → have painted (không tiếp diễn).']
      ], 'Tiếp diễn nhấn quá trình; hoàn thành nhấn kết quả, số lượng.')
    ]),
    S('Viết lại câu (HTHT tiếp diễn)', 3, RWI, [
      rew('I started learning the guitar two years ago. I am still learning it.', 'for', ['I have been learning the guitar for two years.', 'I’ve been learning the guitar for two years.'], 'started … ago + still → have been V-ing + for.'),
      rew('It started raining at 6 o’clock. It is still raining.', 'since', ['It has been raining since 6 o’clock.', 'It’s been raining since 6 o’clock.'], 'Mốc thời gian → since.'),
      rew('When did you start working here?', 'long', ['How long have you been working here?'], 'When did you start…? = How long have you been V-ing?'),
      rew('She began waiting for the bus 20 minutes ago.', 'been', ['She has been waiting for the bus for 20 minutes.', 'She’s been waiting for the bus for 20 minutes.'], 'ago → for + khoảng thời gian.'),
      rew('We moved to this flat in 2019 and we still live here.', 'living', ['We have been living in this flat since 2019.', 'We’ve been living in this flat since 2019.'], 'since 2019.')
    ]),
    S('Gộp câu (HTHT tiếp diễn)', 2, CBI, [
      comb(['Tom is out of breath.', 'He has been running.'], ['Tom is out of breath because he has been running.', 'Tom is out of breath because he’s been running.'], 'Nối nguyên nhân bằng because.'),
      comb(['My eyes hurt.', 'I have been staring at the screen all day.'], ['My eyes hurt because I have been staring at the screen all day.', 'My eyes hurt because I’ve been staring at the screen all day.'], 'Dấu vết hiện tại do hoạt động kéo dài.'),
      comb(['She started studying at 7.', 'It is 10 now.', 'She is still studying.'], ['She has been studying for three hours.', 'She’s been studying for three hours.', 'She has been studying since 7.', 'She’s been studying since 7.'], 'Từ 7 đến 10 giờ = 3 tiếng.'),
      comb(['The kids are dirty.', 'They have been playing in the garden.'], ['The kids are dirty because they have been playing in the garden.', 'The kids are dirty because they’ve been playing in the garden.'], 'because + HTHT tiếp diễn.')
    ]),
    S('Nghe chép (HTHT tiếp diễn)', 1, DCI, [
      dict('I have been waiting here for twenty minutes.', 'have been + V-ing + for.', ['I’ve been waiting here for twenty minutes.', 'I have been waiting here for 20 minutes.']),
      dict('She has been working on this report since Monday.', 'since + mốc.', ['She’s been working on this report since Monday.']),
      dict('How long have you been learning English?', 'Câu hỏi How long.'),
      dict('It has been raining all day.', 'all day = suốt cả ngày.', ['It’s been raining all day.']),
      dict('They have been living in Hue for ten years.', 'for + khoảng thời gian.', ['They’ve been living in Hue for ten years.', 'They have been living in Hue for 10 years.'])
    ])
  ]);

  /* ---------- Quá khứ đơn ---------- */
  G.add('gm-past-simple', [
    S('Nối cột: quá khứ đơn', 1, MTI, [
      match('Nối động từ với dạng quá khứ (V2):', ['go', 'buy', 'teach', 'catch', 'think'], ['went', 'bought', 'taught', 'caught', 'thought'], 'Động từ bất quy tắc phải học thuộc.'),
      match('Nối động từ với dạng -ed đúng chính tả:', ['stop', 'study', 'plan', 'play', 'live'], ['stopped', 'studied', 'planned', 'played', 'lived'], 'Gấp đôi phụ âm (stopped), y → ied (studied), nguyên âm + y giữ nguyên (played), tận cùng e chỉ thêm d.')
    ]),
    S('Sửa phần gạch chân (quá khứ đơn)', 3, FXI, [
      fx('I', 'goed', 'to the cinema last night.', ['went'], 'go → went.'),
      fx('She', 'didn’t went', 'to school yesterday.', ['didn’t go', 'did not go'], 'Sau did dùng V nguyên mẫu.'),
      fx('', 'Did you saw', 'the news this morning?', ['Did you see'], 'Did + V nguyên mẫu.'),
      fx('We', 'stoped', 'at a small café.', ['stopped'], 'Gấp đôi p: stopped.'),
      fx('They', 'was', 'very happy at the party.', ['were'], 'They → were.'),
      fx('He', 'has bought', 'a new car two days ago.', ['bought'], 'ago → quá khứ đơn.'),
      fx('I', 'studyed', 'until midnight.', ['studied'], 'Phụ âm + y → ied.'),
      fx('Where', 'you did go', 'last summer?', ['did you go'], 'Wh + did + S + V.')
    ]),
    S('Điền đoạn văn: chuyến đi Sa Pa', 2, CZI, [
      cz('Last month my friends and I {1} (go) to Sa Pa. We {2} (take) the night bus and {3} (arrive) early in the morning. It {4} (be) very cold, so we {5} (buy) some warm jackets. On the second day we {6} (climb) Fansipan. I {7} (not / reach) the top because I {8} (feel) sick, but my friends did.', [
        [['went', 'go', 'gone'], 0, 'Last month.'], [['took', 'taked', 'take'], 0, 'take → took.'], [['arrived', 'arrive', 'arrived at'], 0, 'Quy tắc + ed.'], [['was', 'were', 'is'], 0, 'It → was.'], [['bought', 'buyed', 'buy'], 0, 'buy → bought.'], [['climbed'], 'climb + ed.'], [['didn’t reach', 'did not reach'], 'Phủ định quá khứ.'], [['felt'], 'feel → felt.']
      ], 'Kể chuyện đã xong trong quá khứ.'),
      cz('A: {1} you {2} (enjoy) the concert yesterday?\nB: Not really. The singer {3} (come) on stage an hour late and the sound {4} (be) terrible. We {5} (leave) before the end.', [
        [['Did', 'Were', 'Have'], 0, 'Câu hỏi quá khứ đơn với động từ thường.'], [['enjoy'], 'Sau Did dùng V nguyên mẫu.'], [['came', 'come', 'comed'], 0, 'come → came.'], [['was', 'were', 'is'], 0, 'the sound → was.'], [['left'], 'leave → left.']
      ], 'Hội thoại về sự việc hôm qua.')
    ])
  ]);

  /* ---------- Quá khứ tiếp diễn ---------- */
  G.add('gm-past-continuous', [
    S('Nối cột: quá khứ tiếp diễn', 1, MTI, [
      match('Nối hai vế để thành câu đúng:', ['I was cooking dinner', 'While she was jogging,', 'At 9 p.m. yesterday', 'They were watching TV', 'He was always complaining'], ['when the phone rang.', 'she saw an accident.', 'I was doing my homework.', 'while I was reading.', 'about his job.'], 'Hành động đang diễn ra + hành động xen vào / hai hành động song song / thời điểm cụ thể.'),
      match('Nối câu với cách dùng:', ['At 8 a.m. I was driving to work.', 'I was sleeping when the alarm went off.', 'Mum was cooking while Dad was cleaning.', 'It was raining and the wind was blowing.', 'She was always losing her phone.'], ['đang làm gì ở một thời điểm', 'bị một hành động khác xen vào', 'hai việc song song', 'tả bối cảnh câu chuyện', 'phàn nàn thói quen trong quá khứ'], 'Năm cách dùng của quá khứ tiếp diễn.')
    ]),
    S('Sửa phần gạch chân (quá khứ tiếp diễn)', 3, FXI, [
      fx('I', 'watched', 'TV when the lights went out.', ['was watching'], 'Hành động đang diễn ra bị xen vào → was watching.'),
      fx('They', 'was playing', 'chess at 10 p.m.', ['were playing'], 'They → were.'),
      fx('While I', 'walked', 'home, I met an old friend.', ['was walking'], 'While + quá khứ tiếp diễn.'),
      fx('She was reading when somebody', 'was knocking', 'at the door.', ['knocked'], 'Hành động ngắn xen vào → quá khứ đơn.'),
      fx('What', 'did you do', 'at 9 o’clock last night?', ['were you doing'], 'Tại một thời điểm → were you doing.'),
      fx('I', 'was knowing', 'the answer.', ['knew'], 'know không dùng tiếp diễn.')
    ]),
    S('Điền đoạn văn: đêm mất điện', 2, CZI, [
      cz('It was a stormy night. The rain {1} (fall) heavily and the wind {2} (howl). My sister {3} (study) in her room and I {4} (cook) dinner when suddenly all the lights {5} (go) out. While we {6} (look) for candles, someone {7} (knock) at the door.', [
        [['was falling', 'fell', 'falls'], 0, 'Tả bối cảnh.'], [['was howling', 'howled', 'howls'], 0, 'Tả bối cảnh.'], [['was studying', 'studied', 'studying'], 0, 'Đang làm thì bị xen.'], [['was cooking', 'cooked', 'am cooking'], 0, 'Song song với chị gái.'], [['went', 'were going', 'go'], 0, 'Hành động ngắn xen vào.'], [['were looking'], 'While + tiếp diễn.'], [['knocked'], 'Hành động xen vào.']
      ], 'Bối cảnh dùng tiếp diễn, sự kiện chính dùng quá khứ đơn.')
    ])
  ]);

  /* ---------- Quá khứ hoàn thành ---------- */
  G.add('gm-past-perfect', [
    S('Sửa phần gạch chân (quá khứ hoàn thành)', 3, FXI, [
      fx('When we arrived, the film', 'already started', '.', ['had already started'], 'Xảy ra trước một hành động quá khứ → had + V3.'),
      fx('She told me she', 'has lost', 'her keys.', ['had lost'], 'Câu tường thuật lùi thì → had lost.'),
      fx('I', 'had never saw', 'snow before I went to Japan.', ['had never seen'], 'had + V3: seen.'),
      fx('After he', 'finished', 'his homework, he had gone out.', ['had finished'], 'Việc xảy ra trước → had finished; việc sau → went out.'),
      fx('By the time the police came, the thief', 'escaped', '.', ['had escaped'], 'By the time + quá khứ đơn → mệnh đề kia had + V3.'),
      fx('They', 'have', 'eaten everything before I got home.', ['had'], 'Trước một mốc quá khứ → had.')
    ]),
    S('Điền đoạn văn: một ngày tồi tệ', 2, CZI, [
      cz('Yesterday was a disaster. When I got to the station, the train {1} (leave). I took a taxi, but when I arrived at the office, the meeting {2} (finish). My boss was angry because I {3} (not / send) the report the day before. Then I realised I {4} (leave) my wallet in the taxi!', [
        [['had left', 'left', 'has left'], 0, 'Xảy ra trước khi tôi đến.'], [['had finished', 'finished', 'was finishing'], 0, 'Trước khi tôi đến.'], [['hadn’t sent', 'didn’t send', 'haven’t sent'], 0, 'Trước thời điểm sếp giận.'], [['had left'], 'Để quên trước khi nhận ra.']
      ], 'Quá khứ hoàn thành = “quá khứ của quá khứ”.')
    ]),
    S('Viết lại câu (quá khứ hoàn thành)', 3, RWI, [
      rew('I finished my work. Then I went home.', 'after', ['After I had finished my work, I went home.', 'I went home after I had finished my work.'], 'After + had V3.'),
      rew('The guests arrived. We had cooked dinner before that.', 'when', ['When the guests arrived, we had cooked dinner.', 'We had cooked dinner when the guests arrived.'], 'Việc trước dùng had + V3.'),
      rew('It was my first time on a plane.', 'never', ['I had never been on a plane before.', 'I had never flown before.', 'I’d never been on a plane before.'], 'Lần đầu = chưa từng trước đó.'),
      rew('She left the party, and then he arrived.', 'already', ['When he arrived, she had already left the party.', 'She had already left the party when he arrived.'], 'already + had V3.'),
      rew('I didn’t see the film until last night.', 'before', ['I had never seen the film before last night.', 'I hadn’t seen the film before last night.'], 'before last night → had + V3.')
    ]),
    S('Gộp câu (quá khứ hoàn thành)', 2, CBI, [
      comb(['The train left.', 'Then we reached the station.'], ['When we reached the station, the train had left.', 'The train had left when we reached the station.', 'By the time we reached the station, the train had left.'], 'Việc xảy ra trước → had left.'),
      comb(['She studied English for 5 years.', 'Then she moved to London.'], ['She had studied English for 5 years before she moved to London.', 'Before she moved to London, she had studied English for 5 years.'], 'before + quá khứ đơn; vế trước dùng had V3.'),
      comb(['I lost my ticket.', 'So I couldn’t get in.'], ['I couldn’t get in because I had lost my ticket.'], 'Nguyên nhân xảy ra trước → had lost.'),
      comb(['He ate.', 'Then he felt sick.'], ['He felt sick after he had eaten.', 'After he had eaten, he felt sick.'], 'after + had V3.')
    ]),
    S('Nghe chép (quá khứ hoàn thành)', 1, DCI, [
      dict('When I got home, everyone had gone to bed.', 'had gone.'),
      dict('She had never seen the sea before.', 'had never + V3.'),
      dict('By the time we arrived, the shop had closed.', 'By the time + quá khứ đơn.'),
      dict('I realised I had left my phone at the café.', 'realised + had left.'),
      dict('They had already eaten when I called.', 'already đứng giữa had và V3.')
    ])
  ]);

  /* ---------- Quá khứ hoàn thành tiếp diễn ---------- */
  G.add('gm-past-perfect-continuous', [
    S('Sửa phần gạch chân (QKHT tiếp diễn)', 3, FXI, [
      fx('She was tired because she', 'has been working', 'all day.', ['had been working'], 'Trước một thời điểm quá khứ → had been V-ing.'),
      fx('They had been', 'wait', 'for two hours when the bus came.', ['waiting'], 'had been + V-ing.'),
      fx('I', 'had been knowing', 'her for years.', ['had known'], 'know là động từ trạng thái.'),
      fx('The ground was wet. It', 'was raining', 'all night.', ['had been raining'], 'Dấu vết ở quá khứ của hành động kéo dài trước đó.'),
      fx('How long', 'have you been living', 'there before you moved?', ['had you been living'], 'Trước khi chuyển đi (quá khứ) → had.'),
      fx('He had been playing football', 'since', 'an hour when he got hurt.', ['for'], 'Khoảng thời gian → for.')
    ]),
    S('Điền đoạn văn: cuối cùng cũng đến', 2, CZI, [
      cz('When the plane finally landed, we {1} (wait) at the airport for six hours. The children {2} (cry) for the last hour and everyone was exhausted. My husband was angry because he {3} (try) to call the airline all afternoon. When we got home, we found that the neighbours {4} (look after) our cat the whole time.', [
        [['had been waiting', 'have been waiting', 'were waiting'], 0, 'Kéo dài đến lúc máy bay hạ cánh.'], [['had been crying', 'cried', 'have cried'], 0, 'Kéo dài, để lại kết quả mệt mỏi.'], [['had been trying'], 'all afternoon trước thời điểm đó.'], [['had been looking after'], 'Kéo dài cả thời gian.']
      ], 'QKHT tiếp diễn nhấn quá trình kéo dài trước một mốc quá khứ.')
    ]),
    S('Viết lại câu (QKHT tiếp diễn)', 3, RWI, [
      rew('I started waiting at 5. The bus came at 6.', 'for', ['I had been waiting for an hour when the bus came.', 'I had been waiting for one hour when the bus came.'], 'had been waiting + for + khoảng.'),
      rew('She was crying. Her eyes were red.', 'because', ['Her eyes were red because she had been crying.'], 'Nguyên nhân kéo dài trước → had been V-ing.'),
      rew('They started living in Hue in 2010. They moved to Hanoi in 2020.', 'had', ['They had been living in Hue for ten years when they moved to Hanoi.', 'They had been living in Hue for 10 years before they moved to Hanoi.', 'They had been living in Hue for ten years before they moved to Hanoi.'], '2010–2020 = 10 năm.'),
      rew('He ran for an hour. Then he stopped.', 'been', ['He had been running for an hour before he stopped.', 'He had been running for an hour when he stopped.'], 'had been running.')
    ]),
    S('Gộp câu (QKHT tiếp diễn)', 2, CBI, [
      comb(['The road was wet.', 'It had been raining.'], ['The road was wet because it had been raining.'], 'because + had been V-ing.'),
      comb(['He was out of breath.', 'He had been running.'], ['He was out of breath because he had been running.'], 'Dấu vết trong quá khứ.'),
      comb(['We had been driving for hours.', 'Then we found a hotel.'], ['We had been driving for hours before we found a hotel.', 'We had been driving for hours when we found a hotel.'], 'before/when + quá khứ đơn.'),
      comb(['She had been studying all night.', 'She failed the test.'], ['Although she had been studying all night, she failed the test.', 'She failed the test although she had been studying all night.', 'She had been studying all night, but she failed the test.'], 'Tương phản → although / but.')
    ]),
    S('Nghe chép (QKHT tiếp diễn)', 1, DCI, [
      dict('We had been walking for hours when it started to rain.', 'had been walking.'),
      dict('She was tired because she had been working all day.', 'Nguyên nhân kéo dài.'),
      dict('How long had you been waiting before the doctor came?', 'Câu hỏi How long + had.'),
      dict('They had been living there for years.', 'for years.'),
      dict('I had been trying to call you all morning.', 'all morning.')
    ])
  ]);

  /* ---------- Tương lai ---------- */
  G.add('gm-future', [
    S('Sửa phần gạch chân (tương lai)', 3, FXI, [
      fx('Look at those dark clouds! It', 'will rain', '.', ['is going to rain', '’s going to rain'], 'Có dấu hiệu rõ ràng → be going to.'),
      fx('I’ll call you when I', 'will get', 'home.', ['get'], 'Sau when (mệnh đề thời gian) dùng hiện tại đơn.'),
      fx('The train', 'will leave', 'at 6:30 according to the timetable.', ['leaves'], 'Lịch trình → hiện tại đơn.'),
      fx('A: The phone is ringing. B: I', 'am going to answer', 'it.', ['will answer', '’ll answer'], 'Quyết định ngay lúc nói → will.'),
      fx('This time tomorrow I', 'will lie', 'on the beach.', ['will be lying', '’ll be lying'], 'Đang làm tại một thời điểm tương lai → will be V-ing.'),
      fx('By 2030 they', 'will finish', 'the new airport.', ['will have finished'], 'By + mốc → tương lai hoàn thành.'),
      fx('We', 'meet', 'our clients tomorrow at 10; it’s in the diary.', ['are meeting', '’re meeting'], 'Lịch hẹn đã sắp xếp → hiện tại tiếp diễn.'),
      fx('If it', 'will rain', ', we’ll stay at home.', ['rains'], 'Câu điều kiện loại 1: if + hiện tại đơn.')
    ]),
    S('Điền đoạn văn: kế hoạch cuối tuần', 2, CZI, [
      cz('A: What {1} you {2} (do) this weekend?\nB: I {3} (visit) my grandparents; I’ve already bought the bus ticket. The bus {4} (leave) at 7 a.m. on Saturday.\nA: Sounds nice. Look at the sky though, I think it {5} (rain).\nB: Don’t worry, I {6} (take) an umbrella. I {7} (call) you when I {8} (get) back.', [
        [['are', 'will', 'do'], 0, 'Hỏi kế hoạch → are you doing.'], [['doing', 'do', 'going'], 0, 'are you doing.'], [['am going to visit', 'will visit', 'visit'], 0, 'Dự định đã quyết.'], [['leaves', 'will leave', 'is leaving'], 0, 'Lịch trình.'], [['is going to rain', 'rains', 'is raining'], 0, 'Dấu hiệu bầu trời.'], [['will take', '’ll take'], 'Quyết định ngay → will.'], [['will call', '’ll call'], 'Lời hứa.'], [['get'], 'Sau when dùng hiện tại đơn.']
      ], 'Chọn dạng tương lai theo ý nghĩa.')
    ]),
    S('Viết lại câu (tương lai)', 3, RWI, [
      rew('My plan is to study abroad next year.', 'going', ['I am going to study abroad next year.', 'I’m going to study abroad next year.'], 'Dự định → be going to.'),
      rew('I will finish the report before Friday.', 'have', ['I will have finished the report by Friday.', 'I’ll have finished the report by Friday.'], 'by + mốc → will have + V3.'),
      rew('Don’t call me between 8 and 9; I’ll be at the gym.', 'working', ['Don’t call me between 8 and 9; I’ll be working out.', 'Don’t call me between 8 and 9; I will be working out.', 'Don’t call me between 8 and 9; I’ll be working out at the gym.', 'Don’t call me between 8 and 9; I will be working out at the gym.'], 'Đang làm vào khoảng thời gian tương lai → will be V-ing.'),
      rew('We have arranged to meet Lan at 7 tonight.', 'meeting', ['We are meeting Lan at 7 tonight.', 'We’re meeting Lan at 7 tonight.'], 'Hẹn đã sắp xếp → hiện tại tiếp diễn.'),
      rew('There is a chance that prices will rise.', 'might', ['Prices might rise.'], 'Khả năng → might + V.')
    ]),
    S('Gộp câu (tương lai)', 2, CBI, [
      comb(['I will finish work.', 'Then I will call you.'], ['I will call you when I finish work.', 'I’ll call you when I finish work.', 'When I finish work, I will call you.', 'When I finish work, I’ll call you.', 'I will call you after I finish work.', 'I’ll call you after I finish work.'], 'Mệnh đề thời gian dùng hiện tại đơn.'),
      comb(['It may rain tomorrow.', 'In that case, the match will be cancelled.'], ['If it rains tomorrow, the match will be cancelled.', 'The match will be cancelled if it rains tomorrow.'], 'If + hiện tại đơn, will + V.'),
      comb(['You will save money.', 'You must cook at home.'], ['You will save money if you cook at home.', 'If you cook at home, you will save money.', 'If you cook at home, you’ll save money.'], 'Điều kiện loại 1.'),
      comb(['The film starts at 8.', 'We will arrive at 8:30.'], ['When we arrive, the film will have started.', 'The film will have started by the time we arrive.', 'By the time we arrive, the film will have started.'], 'Tương lai hoàn thành.')
    ]),
    S('Nghe chép (tương lai)', 1, DCI, [
      dict('I think it will be sunny tomorrow.', 'Dự đoán với think → will.', ['I think it’ll be sunny tomorrow.']),
      dict('We are going to buy a new house next year.', 'Dự định → be going to.', ['We’re going to buy a new house next year.']),
      dict('The meeting starts at nine o’clock.', 'Lịch trình → hiện tại đơn.', ['The meeting starts at 9 o’clock.', 'The meeting starts at nine.']),
      dict('This time next week I will be lying on the beach.', 'will be V-ing.', ['This time next week I’ll be lying on the beach.']),
      dict('By the end of the year, I will have saved enough money.', 'will have + V3.', ['By the end of the year, I’ll have saved enough money.'])
    ])
  ]);
})(window.GX);
