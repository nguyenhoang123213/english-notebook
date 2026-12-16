/* gm-relative2.js (v87): thêm bài tập Mệnh đề quan hệ theo đủ các dạng (điền, chọn, viết, sửa lỗi, sắp xếp),
   mỗi bài 6–8 câu cùng một yêu cầu. Câu do Lên Trình tự soạn. Cần gmx2.js (window.GX). */
(function () {
  var G = window.GX; if (!G) return;
  var S = G.S, mcq = G.mcq, fill = G.fill, fx = G.fx, cz = G.cz;
  function bx(box, items) { items.forEach(function (q) { q.bx = box; }); return items; }
  function sel(q, o, a, exp) { var m = mcq(q, o, a, exp); m.inl = true; return m; }
  function W(q, src, a, exp) { return { t: 'comb', q: q, src: src, a: a, exp: exp }; }
  function order(s, vi, exp) { return { t: 'order', q: 'Sắp xếp các từ thành câu hoàn chỉnh (chú ý dấu phẩy):', a: [s], vi: vi, exp: exp }; }
  var NONE = ['-', 'no pronoun', 'none', 'x', '0'];
  function opt(list) { return list.concat(NONE); }
  var D = 'dien', C = 'chon', V = 'viet', F = 'sua', X = 'xep';
  function K(set, k) { set.kind = k; return set; }

  G.add('gm-relative', [
    /* ================= ĐIỀN TỪ ================= */
    K(S('Điền từ: who, which, where hay whose?', 1, 'Điền who, which, where hoặc whose vào chỗ trống.', bx(['who', 'which', 'where', 'whose'], [
      fill('This is the café ____ I first met my best friend.', ['where'], 'Nơi chốn + mệnh đề đầy đủ (I first met my best friend) → where.'),
      fill('She is the singer ____ voice everyone loves.', ['whose'], 'Sau chỗ trống là danh từ voice (giọng của cô ấy) → whose.'),
      fill('Do you know a shop ____ sells second-hand books?', ['which', 'that'], 'Vật (a shop), làm chủ ngữ của sells → which / that.'),
      fill('The poem ____ Lan wrote won first prize.', ['which', 'that'], 'Vật (the poem), làm tân ngữ của wrote → which / that.'),
      fill('The boy ____ lives next door plays the guitar every night.', ['who', 'that'], 'Người, làm chủ ngữ của lives → who / that.'),
      fill('I have a friend ____ father is a pilot.', ['whose'], 'friend ↔ father (bố của bạn ấy) → whose.'),
      fill('Hoi An is a town ____ you can see hundreds of lanterns.', ['where'], 'Nơi chốn + mệnh đề đủ chủ ngữ, tân ngữ → where.')
    ])), D),
    K(S('Điền từ: hội thoại, có thể bỏ đại từ', 2, 'Điền who, which, where hoặc whose. Nếu có thể BỎ đại từ quan hệ, gõ dấu  -  (gạch ngang).', [
      fill('A: Who was that on the phone? — B: The man ____ fixed our roof last week.', ['who', 'that'], 'who làm CHỦ NGỮ (who fixed) → không bỏ được.'),
      fill('A: What’s in that box? — B: It’s the camera ____ I ordered online.', opt(['which', 'that']), 'which/that làm TÂN NGỮ (I ordered it) → có thể bỏ: the camera I ordered online.'),
      fill('A: Which hotel are we staying at? — B: The one ____ we had our wedding party.', ['where'], 'where = at which; không bỏ được.'),
      fill('A: Who’s that girl? — B: She’s the girl ____ brother plays for the national team.', ['whose'], 'whose + danh từ → không bao giờ bỏ.'),
      fill('A: Where did you get those notes? — B: From the student ____ I sit next to.', opt(['who', 'that', 'whom']), 'Người làm tân ngữ của next to → có thể bỏ: the student I sit next to.'),
      fill('A: What’s that letter? — B: It’s from a company ____ might offer me an internship.', ['which', 'that'], 'which/that làm CHỦ NGỮ của might offer → không bỏ được.')
    ]), D),
    K(S('Điền từ: đoạn văn về chuyến đi Đà Lạt', 2, 'Đọc cả đoạn, điền who, which, where hoặc whose vào mỗi chỗ trống.', [
      cz('Last month I visited my aunt, {1} runs a small flower farm in Da Lat. The farm, {2} is about ten kilometres from the city centre, grows roses and lilies. She lives in a wooden house {3} she shares with her two cats. The room {4} I slept in had a view of the hills. Her neighbour, {5} son works as a tour guide, showed us a waterfall {6} few tourists know about. On the last evening we went to the night market, {7} we bought strawberries and hot soy milk. It was a trip {8} I will never forget.', [
        [['who'], 'Người (my aunt) + dấu phẩy → who.'],
        [['which'], 'Vật + dấu phẩy (mệnh đề không xác định) → which, không dùng that.'],
        [['which', 'that'], 'Vật, làm tân ngữ của shares → which / that.'],
        [['which', 'that'], 'Vật, giới từ in ở cuối mệnh đề → which / that.'],
        [['whose'], 'Neighbour ↔ son → whose.'],
        [['which', 'that'], 'Vật, giới từ about ở cuối → which / that.'],
        [['where'], 'Nơi chốn + mệnh đề đầy đủ → where.'],
        [['which', 'that'], 'Vật, làm tân ngữ của forget → which / that.']
      ], 'Nhớ: có dấu phẩy thì không dùng that.', 'Điền who / which / where / whose cho từng chỗ trống.')
    ]), D),
    K(S('Điền từ: mệnh đề không xác định (có dấu phẩy)', 2, 'Điền who, which, where hoặc whose. Câu nào cũng có dấu phẩy nên KHÔNG dùng that.', bx(['who', 'which', 'where', 'whose'], [
      fill('Our school library, ____ opened in 2015, has over 20,000 books.', ['which'], 'Vật + dấu phẩy → which.'),
      fill('Mr Hai, ____ daughter is my classmate, is a doctor.', ['whose'], 'Mr Hai ↔ daughter → whose.'),
      fill('We stopped in Hue, ____ my grandparents were born.', ['where'], 'Nơi chốn + mệnh đề đầy đủ → where.'),
      fill('My sister, ____ is two years older than me, studies law.', ['who'], 'Người + dấu phẩy → who.'),
      fill('The new bridge, ____ cost 50 million dollars, will open next week.', ['which'], 'Vật + dấu phẩy → which.'),
      fill('Ms Linh, ____ I met at the conference, sent me an email.', ['who', 'whom'], 'Người, làm tân ngữ của met → who / whom (có dấu phẩy nên không bỏ được).')
    ])), D),
    K(S('Điền từ: tên riêng + đại từ quan hệ', 2, 'Mỗi câu có 2 chỗ trống: (1) chọn một tên trong khung, (2) điền đại từ quan hệ đúng.', bx(['Nguyen Du', 'Ha Long Bay', 'Hoi An', 'Son Doong', 'Hanoi', 'Hue'], [
      cz('{1}, {2} wrote “The Tale of Kieu”, is Vietnam’s most famous poet.', [[['Nguyen Du'], 'Tác giả Truyện Kiều.'], [['who'], 'Người + dấu phẩy → who.']], 'Tên riêng luôn đi với mệnh đề không xác định (có dấu phẩy).', ' '),
      cz('{1}, {2} has more than 1,600 limestone islands, is in Quang Ninh province.', [[['Ha Long Bay'], 'Vịnh có hơn 1.600 đảo đá vôi.'], [['which'], 'Vật/địa danh làm chủ ngữ → which.']], 'Địa danh làm chủ ngữ của has → which (không phải where).', ' '),
      cz('{1}, {2} old town is a World Heritage Site, is famous for its lanterns.', [[['Hoi An'], 'Phố cổ, đèn lồng.'], [['whose'], 'Hoi An ↔ old town → whose.']], 'Sau chỗ trống là danh từ old town → whose.', ' '),
      cz('{1}, {2} explorers found in 2009, is the largest cave in the world.', [[['Son Doong'], 'Hang lớn nhất thế giới.'], [['which', 'that'], 'Vật làm tân ngữ của found → which.']], 'Có dấu phẩy nên chỉ which là chuẩn; đại từ làm tân ngữ nhưng vẫn không bỏ được.', ' '),
      cz('{1}, {2} the Nguyen kings lived for over 140 years, is in central Vietnam.', [[['Hue'], 'Kinh đô triều Nguyễn.'], [['where'], 'Nơi chốn + mệnh đề đầy đủ → where.']], 'the Nguyen kings lived … đã đủ ý → where.', ' '),
      cz('{1}, {2} is over 1,000 years old, is the capital of Vietnam.', [[['Hanoi'], 'Thủ đô nghìn năm tuổi.'], [['which'], 'Địa danh làm chủ ngữ của is → which.']], 'Chủ ngữ của is → which.', ' ')
    ])), D),
    K(S('Điền từ: chỉ thêm đại từ khi cần', 3, 'Điền đại từ quan hệ nếu BẮT BUỘC. Nếu câu vẫn đúng khi bỏ trống, gõ dấu  -  .', [
      fill('I can’t find the scarf ____ my grandmother knitted for me.', opt(['which', 'that']), 'Tân ngữ của knitted → có thể bỏ.'),
      fill('Ba Na Hills, ____ is near Da Nang, attracts millions of visitors.', ['which'], 'Có dấu phẩy → bắt buộc có which.'),
      fill('Trinh Cong Son, ____ songs are still loved today, was a great musician.', ['whose'], 'whose không bao giờ bỏ.'),
      fill('Ben Thanh Market, ____ you can buy almost anything, is in District 1.', ['where'], 'where không bỏ được.'),
      fill('The restaurant ____ we had dinner at last night has closed down.', opt(['which', 'that']), 'Tân ngữ của giới từ at (ở cuối) → có thể bỏ.'),
      fill('I’ll never forget the teacher ____ encouraged me to study abroad.', ['who', 'that'], 'Chủ ngữ của encouraged → bắt buộc có.')
    ]), D),
    K(S('Điền từ: đoạn văn có khung từ', 3, 'Điền that, when, where, which, who hoặc whose vào đoạn văn. Mỗi từ có thể dùng nhiều lần.', bx(['that', 'when', 'where', 'which', 'who', 'whose'], [
      cz('The Vietnam Robotics Club, {1} was set up in 2010, is a group {2} encourages young people to build robots. In the early years, {3} the club had only ten members, they met in a garage {4} one of the founders lived. Today the club is led by Ms Thu, {5} team won an international prize last year. The robot {6} they are building now will help farmers water their fields.', [
        [['which'], 'Có dấu phẩy, vật → which.'],
        [['that', 'which'], 'a group làm chủ ngữ của encourages, không phẩy → that / which.'],
        [['when'], 'Thời gian (in the early years) → when.'],
        [['where'], 'Nơi chốn + mệnh đề đầy đủ → where.'],
        [['whose'], 'Ms Thu ↔ team → whose.'],
        [['that', 'which'], 'Vật, tân ngữ của building → that / which.']
      ], 'Xem từ đứng ngay trước và sau chỗ trống để quyết định.', 'Điền từ trong khung.')
    ])), D),
    K(S('Điền từ: viết lại thành mệnh đề quan hệ đầy đủ', 3, 'Phần trong ngoặc là mệnh đề rút gọn. Viết nó thành mệnh đề quan hệ ĐẦY ĐỦ (ví dụ: who was…, which is…).', [
      fill('Police are questioning a driver ____ (stopped near the bridge).', ['who was stopped near the bridge', 'that was stopped near the bridge'], 'V3 = bị động → who was stopped…'),
      fill('They found a wallet ____ (belonging to my uncle).', ['which belonged to my uncle', 'that belonged to my uncle', 'which belongs to my uncle', 'that belongs to my uncle'], 'belong là động từ trạng thái → which belonged (không dùng was belonging).'),
      fill('We read a letter ____ (signed by the president).', ['which was signed by the president', 'that was signed by the president'], 'V3 → which was signed…'),
      fill('Students ____ (living far from school) can take the school bus.', ['who live far from school', 'that live far from school', 'who are living far from school'], 'V-ing = chủ động → who live…'),
      fill('The paintings, ____ (stolen last year), have been found.', ['which were stolen last year'], 'Có dấu phẩy → which; số nhiều → were.'),
      fill('I saw a girl ____ (holding a big red umbrella).', ['who was holding a big red umbrella', 'that was holding a big red umbrella'], 'Chủ động, quá khứ → who was holding…')
    ]), D),
    K(S('Điền từ: chia động từ ở dạng V-ing hoặc V3', 2, 'Chia động từ trong ngoặc ở dạng V-ing (chủ động) hoặc V3 (bị động) để tạo mệnh đề rút gọn.', [
      fill('The houses ____ (build) along the river are over 100 years old.', ['built'], 'Nhà ĐƯỢC xây → bị động → built.'),
      fill('The woman ____ (sell) bánh mì on the corner is very friendly.', ['selling'], 'Người phụ nữ bán (chủ động) → selling.'),
      fill('Most of the rice ____ (grow) in the Mekong Delta is exported.', ['grown'], 'Gạo ĐƯỢC trồng → grown.'),
      fill('Anyone ____ (want) to join the trip should sign up by Friday.', ['wanting'], 'Người muốn (chủ động) → wanting.'),
      fill('The photos ____ (take) at the wedding are beautiful.', ['taken'], 'Ảnh ĐƯỢC chụp → taken.'),
      fill('Look at those kids ____ (fly) kites on the beach!', ['flying'], 'Bọn trẻ thả diều (chủ động) → flying.')
    ]), D),

    /* ================= CHỌN ĐÁP ÁN ================= */
    K(S('Chọn đáp án: đoạn văn, chọn trong danh sách', 2, 'Đọc đoạn văn và chọn đại từ quan hệ đúng cho mỗi chỗ trống.', [
      cz('Mai is a 22-year-old designer {1} has just opened her first shop. The shop, {2} sells handmade bags, is in a street {3} there are many cafés. The bags {4} she makes are popular with tourists, {5} often buy two or three. Mai, {6} parents are both artists, learned to sew when she was ten. She says the hardest thing is finding staff {7} she can trust.', [
        [['who', 'which', 'whose'], 0, 'Người, chủ ngữ của has opened → who.'],
        [['which', 'that', 'where'], 0, 'Có dấu phẩy, vật → which (không dùng that).'],
        [['where', 'which', 'who'], 0, 'there are many cafés là mệnh đề đầy đủ → where.'],
        [['that', 'who', 'where'], 0, 'Vật, tân ngữ của makes → that.'],
        [['who', 'that', 'which'], 0, 'Người + dấu phẩy → who.'],
        [['whose', 'who', 'which'], 0, 'Mai ↔ parents → whose.'],
        [['who', 'which', 'whose'], 0, 'Người, tân ngữ của trust → who (hoặc bỏ).']
      ], 'Có dấu phẩy thì không chọn that.', 'Chọn đáp án cho từng chỗ trống.')
    ]), C),
    K(S('Chọn đáp án: định nghĩa nghề nghiệp, nơi chốn', 1, 'Chọn đại từ quan hệ đúng để hoàn thành định nghĩa.', [
      sel('A pharmacist is a person ___ prepares and sells medicine.', ['who', 'which', 'where'], 0, 'Người → who.'),
      sel('A library is a place ___ you can borrow books.', ['where', 'which', 'who'], 0, 'Nơi chốn + mệnh đề đầy đủ → where.'),
      sel('A salary is the money ___ you earn every month.', ['which', 'where', 'who'], 0, 'Vật, tân ngữ của earn → which.'),
      sel('An orphan is a child ___ parents have died.', ['whose', 'who', 'which'], 0, 'child ↔ parents → whose.'),
      sel('A dictionary is a book ___ explains the meaning of words.', ['that', 'who', 'where'], 0, 'Vật, chủ ngữ → that / which.'),
      sel('A farm is a place ___ crops are grown.', ['where', 'which', 'whose'], 0, 'crops are grown đã đủ → where.'),
      sel('A tour guide is someone ___ job is to show visitors around.', ['whose', 'who', 'which'], 0, 'someone ↔ job → whose.'),
      sel('A fridge is a machine ___ keeps food cold.', ['which', 'who', 'where'], 0, 'Vật, chủ ngữ của keeps → which.')
    ]), C),
    K(S('Chọn đáp án: V-ing hay V3?', 2, 'Chọn dạng V-ing (chủ động) hoặc V3 (bị động) để hoàn thành mệnh đề rút gọn.', [
      sel('My brother is a member of the band ___ at the festival tonight.', ['playing', 'played'], 0, 'Ban nhạc chơi (chủ động) → playing.'),
      sel('The money ___ at the charity run went to a local hospital.', ['raised', 'raising'], 0, 'Tiền ĐƯỢC quyên → raised.'),
      sel('The song ___ by the choir was very moving.', ['sung', 'singing'], 0, 'Bài hát ĐƯỢC hát → sung.'),
      sel('We received an email ___ us to the opening ceremony.', ['inviting', 'invited'], 0, 'Email mời (chủ động) → inviting.'),
      sel('The temple, ___ in the 11th century, is a national treasure.', ['built', 'building'], 0, 'Ngôi đền ĐƯỢC xây → built.'),
      sel('The man ___ the bus is my uncle.', ['driving', 'driven'], 0, 'Người lái (chủ động) → driving.'),
      sel('The cakes ___ by my mum sold out in an hour.', ['made', 'making'], 0, 'Bánh ĐƯỢC làm → made.')
    ]), C),
    K(S('Chọn đáp án: đoạn văn về Tết, mệnh đề rút gọn', 3, 'Chọn dạng đúng của động từ cho mỗi chỗ trống trong đoạn văn.', [
      cz('{1} the most important holiday of the year, Tết brings families together. Weeks before, streets {2} with peach blossoms and kumquat trees become very busy. Families {3} far from home buy train tickets months in advance. {4} their houses, people put up red decorations {5} to bring good luck. Children, {6} new clothes, wait for the lucky money {7} by their grandparents.', [
        [['Known as', 'Knowing as', 'Having known as'], 0, 'Tết ĐƯỢC biết đến như… → V3 (Known as).'],
        [['filled', 'filling', 'fill'], 0, 'Đường phố ĐƯỢC lấp đầy → filled.'],
        [['living', 'lived', 'live'], 0, 'Gia đình sống xa (chủ động) → living.'],
        [['Having cleaned', 'Cleaned', 'Being cleaned'], 0, 'Dọn xong nhà rồi mới trang trí → Having + V3 (hành động xảy ra trước).'],
        [['believed', 'believing', 'believe'], 0, 'Đồ trang trí ĐƯỢC tin là… → believed.'],
        [['wearing', 'worn', 'wore'], 0, 'Trẻ em mặc (chủ động) → wearing.'],
        [['given', 'giving', 'gave'], 0, 'Tiền mừng tuổi ĐƯỢC ông bà cho → given.']
      ], 'Chủ động → V-ing; bị động → V3; xảy ra trước → Having + V3.', 'Chọn đáp án cho từng chỗ trống.')
    ]), C),

    /* ================= VIẾT CÂU ================= */
    K(S('Viết câu: nối hai câu (who, which, where, whose)', 1, 'Nối hai câu thành một câu, dùng who, which, where hoặc whose.', [
      W('Nối hai câu:', ['I’ve lost the book.', 'You lent it to me.'], ['I’ve lost the book which you lent to me.', 'I’ve lost the book that you lent to me.', 'I’ve lost the book you lent to me.', 'I have lost the book which you lent to me.', 'I have lost the book that you lent to me.', 'I have lost the book you lent to me.', 'I’ve lost the book which you lent me.', 'I’ve lost the book that you lent me.', 'I’ve lost the book you lent me.'], 'it = the book, làm tân ngữ → which/that (hoặc bỏ). Bỏ it.'),
      W('Nối hai câu:', ['Minh has a new motorbike.', 'He keeps it in the garage.'], ['Minh has a new motorbike which he keeps in the garage.', 'Minh has a new motorbike that he keeps in the garage.', 'Minh has a new motorbike he keeps in the garage.'], 'Bỏ it, dùng which/that.'),
      W('Nối hai câu:', ['Who is that woman?', 'She is waving at us.'], ['Who is that woman who is waving at us?', 'Who is that woman that is waving at us?', 'Who’s that woman who is waving at us?', 'Who’s that woman who’s waving at us?'], 'She → who.'),
      W('Nối hai câu:', ['I opened the drawer.', 'We keep the keys there.'], ['I opened the drawer where we keep the keys.', 'I opened the drawer in which we keep the keys.'], 'there → where.'),
      W('Nối hai câu:', ['That’s the boy.', 'I borrowed his bike.'], ['That’s the boy whose bike I borrowed.', 'That is the boy whose bike I borrowed.'], 'his bike → whose bike, đưa lên ngay sau the boy.'),
      W('Nối hai câu:', ['Nurse is a job.', 'It needs a lot of patience.'], ['Nurse is a job which needs a lot of patience.', 'Nurse is a job that needs a lot of patience.'], 'It → which/that.'),
      W('Nối hai câu:', ['A museum is a place.', 'People can see old objects there.'], ['A museum is a place where people can see old objects.', 'A museum is a place in which people can see old objects.'], 'there → where.')
    ]), V),
    K(S('Viết câu: mệnh đề không xác định', 2, 'Nối hai câu thành một câu có mệnh đề quan hệ KHÔNG xác định (có dấu phẩy). Có thể có hai cách đúng.', [
      W('Nối hai câu:', ['My grandfather grew up in Nam Dinh.', 'He was a teacher.'], ['My grandfather, who was a teacher, grew up in Nam Dinh.', 'My grandfather, who grew up in Nam Dinh, was a teacher.'], 'Đặt mệnh đề ngay sau my grandfather, giữa hai dấu phẩy.'),
      W('Nối hai câu:', ['The old factory is closing down.', 'Two hundred people work there.'], ['The old factory, where two hundred people work, is closing down.', 'The old factory, in which two hundred people work, is closing down.'], 'there → where.'),
      W('Nối hai câu:', ['My cousin is studying in Australia.', 'Her major is marine biology.'], ['My cousin, whose major is marine biology, is studying in Australia.'], 'Her major → whose major.'),
      W('Nối hai câu:', ['Phu Quoc is popular with tourists.', 'It is an island in the south.'], ['Phu Quoc, which is an island in the south, is popular with tourists.'], 'It → which; tên riêng → có dấu phẩy.'),
      W('Nối hai câu:', ['I wrote a long email to Hung.', 'I forgot to send it.'], ['I wrote a long email to Hung, which I forgot to send.'], 'it = the email → , which (mệnh đề đặt cuối câu).'),
      W('Nối hai câu:', ['The concert was cancelled.', 'It was planned for Saturday.'], ['The concert, which was planned for Saturday, was cancelled.'], 'It → which.'),
      W('Nối hai câu:', ['My neighbour plays the piano every night.', 'I don’t know her name.'], ['My neighbour, whose name I don’t know, plays the piano every night.', 'My neighbour, whose name I do not know, plays the piano every night.'], 'her name → whose name, đưa lên đầu mệnh đề.')
    ]), V),
    K(S('Viết câu: đưa giới từ lên trước (văn trang trọng)', 3, 'Viết lại câu theo văn phong TRANG TRỌNG: đưa giới từ lên trước whom / which.', [
      W('Viết lại câu:', ['The man she fell in love with was a musician.'], ['The man with whom she fell in love was a musician.'], 'with ở cuối → with whom (người).'),
      W('Viết lại câu:', ['The subject most students complain about is maths.'], ['The subject about which most students complain is maths.'], 'about … → about which (vật).'),
      W('Viết lại câu:', ['The hall which we hold our meetings in is too small.'], ['The hall in which we hold our meetings is too small.'], 'in ở cuối → in which.'),
      W('Viết lại câu:', ['The officer who I spoke to was very helpful.'], ['The officer to whom I spoke was very helpful.'], 'to … who → to whom (sau giới từ dùng whom).'),
      W('Viết lại câu:', ['The company she works for is based in Singapore.'], ['The company for which she works is based in Singapore.'], 'for ở cuối → for which.'),
      W('Viết lại câu:', ['The bus we were travelling on broke down.'], ['The bus on which we were travelling broke down.'], 'on ở cuối → on which.')
    ]), V),
    K(S('Viết câu: rút gọn thành cụm V-ing / V3', 3, 'Viết lại câu, rút gọn mệnh đề quan hệ thành cụm V-ing hoặc V3.', [
      W('Rút gọn mệnh đề quan hệ:', ['The train that is arriving at platform 2 is going to Hai Phong.'], ['The train arriving at platform 2 is going to Hai Phong.'], 'Chủ động → bỏ that is, giữ V-ing.'),
      W('Rút gọn mệnh đề quan hệ:', ['My father owns an old car which was made in the 1980s.'], ['My father owns an old car made in the 1980s.'], 'Bị động → bỏ which was, giữ V3.'),
      W('Rút gọn mệnh đề quan hệ:', ['She left the bag which contained her passport in the taxi.'], ['She left the bag containing her passport in the taxi.'], 'Động từ thường chủ động → đổi thành V-ing.'),
      W('Rút gọn mệnh đề quan hệ:', ['Students who are taking the exam must arrive by 7 a.m.'], ['Students taking the exam must arrive by 7 a.m.'], 'Bỏ who are, giữ V-ing.'),
      W('Rút gọn mệnh đề quan hệ:', ['Tickets which are bought online are 10% cheaper.'], ['Tickets bought online are 10% cheaper.'], 'Bỏ which are, giữ V3.'),
      W('Rút gọn mệnh đề quan hệ:', ['The two boys who were hurt in the accident are now fine.'], ['The two boys hurt in the accident are now fine.'], 'Bị động → giữ V3.')
    ]), V),
    K(S('Viết câu: nối câu bằng cụm phân từ', 3, 'Nối hai câu bằng cụm V-ing hoặc V3 (không dùng who/which). Đôi khi cụm phân từ nằm giữa câu.', [
      W('Nối hai câu:', ['We visited a pagoda.', 'The pagoda was built 600 years ago.'], ['We visited a pagoda built 600 years ago.'], 'Bị động → built…'),
      W('Nối hai câu:', ['Fishermen get tired.', 'They spend weeks at sea.'], ['Fishermen spending weeks at sea get tired.'], 'Chủ động → spending… đặt ngay sau Fishermen.'),
      W('Nối hai câu:', ['I lost a ring.', 'It belonged to my grandmother.'], ['I lost a ring belonging to my grandmother.'], 'belonged → belonging.'),
      W('Nối hai câu:', ['A woman sat down beside me.', 'She smelled of jasmine.'], ['A woman smelling of jasmine sat down beside me.'], 'Cụm phân từ đứng ngay sau danh từ nó bổ nghĩa.'),
      W('Nối hai câu:', ['The football match will be exciting.', 'It will be shown live on VTV.'], ['The football match shown live on VTV will be exciting.'], 'Bị động → shown…'),
      W('Nối hai câu:', ['He handed me an envelope.', 'It contained two tickets.'], ['He handed me an envelope containing two tickets.'], 'contained → containing.')
    ]), V),

    /* ================= SỬA LỖI SAI ================= */
    K(S('Sửa lỗi sai: phần gạch chân', 3, 'Mỗi câu có một phần gạch chân. Gõ lại phần đó cho đúng. Nếu cần BỎ phần gạch chân, gõ dấu  -  .', [
      fx('This is one of the reasons', 'what', 'many young people move to big cities.', ['why', 'that', 'for which'], 'Sau the reason(s) dùng why / that, không dùng what.'),
      fx('The coach', 'trained', 'us last year has moved to Da Nang.', ['who trained', 'that trained'], 'Thiếu đại từ quan hệ làm chủ ngữ: The coach who trained us…'),
      fx('There are many students', 'they do not', 'enjoy speaking in public.', ['who do not', 'who don’t', 'that do not', 'that don’t'], 'Không giữ đại từ nhân xưng they trong mệnh đề quan hệ.'),
      fx('Hue,', 'that', 'was the capital for over a century, is in central Vietnam.', ['which'], 'Có dấu phẩy → không dùng that.'),
      fx('People', 'what', 'exercise regularly usually sleep better.', ['who', 'that'], 'what không phải đại từ quan hệ cho người → who.'),
      fx('I understand', 'that', 'you mean.', ['what'], 'Thiếu danh từ phía trước → what (= the thing that).'),
      fx('The chart', 'that is', 'below shows the number of tourists from 2010 to 2020.', ['-', 'none', 'x'], 'Rút gọn: The chart below shows… (bỏ that is).'),
      fx('The house', 'where we lived in', 'had a big garden.', ['where we lived', 'which we lived in', 'that we lived in', 'we lived in'], 'where đã chứa nghĩa “in” → bỏ in, hoặc dùng which … in.')
    ]), F),

    /* ================= SẮP XẾP THÀNH CÂU ================= */
    K(S('Sắp xếp thành câu: cụm phân từ', 3, 'Sắp xếp các từ thành câu có cụm phân từ. Chú ý vị trí dấu phẩy.', [
      order('Cooked slowly, this fish will taste delicious.', 'Được nấu chậm, món cá này sẽ rất ngon.', 'V3 đứng đầu câu (bị động), rồi dấu phẩy, rồi chủ ngữ.'),
      order('Having finished their exams, the students went to the beach.', 'Thi xong, các bạn học sinh đi biển.', 'Having + V3 = làm xong việc này rồi mới…'),
      order('Feeling tired, I decided to go to bed early.', 'Thấy mệt, tôi quyết định đi ngủ sớm.', 'V-ing đầu câu chỉ lý do.'),
      order('Holding the rope tightly, she climbed up the wall.', 'Nắm chặt dây, cô ấy leo lên tường.', 'V-ing đầu câu + dấu phẩy.'),
      order('There was a cool wind blowing through the window.', 'Có một làn gió mát thổi qua cửa sổ.', 'Cụm V-ing đứng ngay sau danh từ a cool wind.'),
      order('Born in Hanoi, my cousin moved to Hue last year.', 'Sinh ra ở Hà Nội, anh họ tôi chuyển vào Huế năm ngoái.', 'Born (V3) đứng đầu câu.')
    ]), X)
  ]);
})();
