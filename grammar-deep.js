/* grammar-deep.js — phần "Hiểu sâu" cho 18 chủ điểm ngữ pháp (v59).
   Mỗi chủ điểm: bản chất (core), trục thời gian (tl), khác tiếng Việt (vn), cách chọn nhanh (steps),
   cặp câu đối chiếu (pairs), lỗi người Việt hay mắc (errs: [sai, đúng, vì sao]), áp dụng IELTS (ielts),
   mẹo nhớ (memo), tự kiểm tra (quiz). Trục thời gian: 0 = xa trong quá khứ, NOW = 0.62, 1 = tương lai. */
window.GDEEP = Object.assign(window.GDEEP || {}, {
  "gm-present-simple": {
    core: "Hiện tại đơn nói về điều <b>luôn đúng</b> hoặc <b>lặp đi lặp lại</b>, không gắn với một khoảnh khắc cụ thể. Nó vẽ <b>bức tranh chung</b> (thói quen, sự thật, lịch trình, cảm xúc/trạng thái) chứ không phải điều đang xảy ra trước mắt.",
    tl: [{ k: "dots", a: .06, b: .96, l: "lặp lại đều đặn: every day, usually, always" }],
    vn: ["Tiếng Việt không chia động từ: “Anh ấy chơi bóng” dùng cho mọi thì. Tiếng Anh bắt buộc thêm <b>-s/-es</b> với he/she/it/danh từ số ít. Đây là lỗi số 1 của người Việt.", "Dù đã có always/usually (giống “thường, hay” trong tiếng Việt), động từ vẫn phải chia đúng: She <b>always gets</b> up early."],
    steps: ["Hành động có đang diễn ra ngay lúc nói không? Có → dùng <b>tiếp diễn</b>.", "Là thói quen, sự thật, lịch trình cố định hay cảm xúc/trạng thái? → <b>hiện tại đơn</b>.", "Chủ ngữ là he/she/it hoặc danh từ số ít/không đếm được? → <b>V-s/es</b>. Phủ định/nghi vấn: <b>does</b> + V nguyên mẫu (bỏ -s).", "Động từ chính là <b>be</b>? → am/is/are, không dùng do/does."],
    pairs: [
      { a: ["I drink coffee.", "Tôi (có thói quen) uống cà phê."], b: ["I'm drinking coffee.", "Tôi đang uống cà phê (ngay lúc này)."], why: "Hiện tại đơn = thói quen chung; tiếp diễn = khoảnh khắc đang xảy ra." },
      { a: ["The train leaves at 7.", "Tàu chạy lúc 7 giờ (theo lịch)."], b: ["I'm leaving at 7.", "Tôi sẽ đi lúc 7 giờ (kế hoạch riêng)."], why: "Lịch trình cố định của tàu, xe, lớp học dùng hiện tại đơn, kể cả khi nói về tương lai." }
    ],
    errs: [
      ["She don't like tea.", "She doesn't like tea.", "Chủ ngữ she → trợ động từ does."],
      ["Does he likes it?", "Does he like it?", "Does đã “mang” -s, động từ chính trở về nguyên mẫu."],
      ["He go to school by bus.", "He goes to school by bus.", "Động từ tận cùng -o, -s, -sh, -ch, -x thêm -es."],
      ["I am agree with you.", "I agree with you.", "Agree là động từ thường, không đi với be."],
      ["Water boil at 100°C.", "Water boils at 100°C.", "Danh từ không đếm được tính là số ít → boils."]
    ],
    ielts: { x: "Writing Task 2 dùng hiện tại đơn cho sự thật, xu hướng chung và quan điểm. Task 1 dạng quy trình (process) dùng hiện tại đơn, thường ở bị động.", ex: [["Many people believe that technology makes life easier.", "Nhiều người tin rằng công nghệ khiến cuộc sống dễ dàng hơn."], ["The leaves are collected and then dried in the sun.", "Lá được thu hái rồi phơi khô dưới nắng."]] },
    memo: "Ba anh em he – she – it đi đâu cũng mang theo chữ S.",
    quiz: [
      { q: "My brother ___ in a bank.", o: ["work", "works", "is work"], a: 1, why: "My brother = he → works. “is work” sai vì không ghép be với động từ thường." },
      { q: "___ your mother cook every day?", o: ["Do", "Does", "Is"], a: 1, why: "Your mother = she → Does + V nguyên mẫu." },
      { q: "Look! The baby ___.", o: ["sleeps", "is sleeping", "sleep"], a: 1, why: "“Look!” báo hiệu hành động đang diễn ra → tiếp diễn." }
    ]
  },

  "gm-present-continuous": {
    core: "Hiện tại tiếp diễn giống một <b>máy quay đang chạy</b> ở khoảnh khắc hiện tại: hành động đang dở dang, chưa xong, hoặc chỉ <b>tạm thời</b>. Nó còn dùng cho <b>kế hoạch đã sắp xếp</b> trong tương lai gần và <b>sự thay đổi đang diễn ra</b> (getting, becoming, increasing).",
    tl: [{ k: "wave", a: .52, b: .72, l: "đang diễn ra quanh lúc nói" }],
    vn: ["Tiếng Việt có “đang”, nhưng nhiều câu tiếng Việt có “đang” lại <b>không</b> dùng tiếp diễn trong tiếng Anh: “đang biết, đang cần, đang thích” → I know / I need / I like (động từ trạng thái).", "Tiếng Anh dùng tiếp diễn cho hẹn đã chốt: <b>I'm meeting him tomorrow.</b> Tiếng Việt chỉ nói “Mai tôi gặp anh ấy”."],
    steps: ["Có tín hiệu now, at the moment, currently, Look!, Listen!? → <b>tiếp diễn</b>.", "Hành động tạm thời (this week, these days), khác thói quen thường ngày? → tiếp diễn.", "Động từ chỉ trạng thái (know, like, want, need, believe, belong, seem, understand)? → giữ <b>hiện tại đơn</b>.", "Kế hoạch tương lai đã chốt với người/giờ cụ thể? → dùng tiếp diễn được."],
    pairs: [
      { a: ["He lives in Hanoi.", "Anh ấy sống ở Hà Nội (lâu dài)."], b: ["He's living in Hanoi this year.", "Năm nay anh ấy đang sống ở Hà Nội (tạm thời)."], why: "Đơn = lâu dài, cố định; tiếp diễn = tạm thời." },
      { a: ["I think it's a good idea.", "Tôi cho rằng đó là ý hay."], b: ["I'm thinking about moving.", "Tôi đang suy nghĩ về việc chuyển nhà."], why: "think = “cho rằng” là trạng thái (không tiếp diễn); think = “đang cân nhắc” là hành động (tiếp diễn được)." }
    ],
    errs: [
      ["I am knowing the answer.", "I know the answer.", "Know là động từ trạng thái."],
      ["She is study now.", "She is studying now.", "Thiếu -ing: phải có đủ be + V-ing."],
      ["They swimming in the pool.", "They are swimming in the pool.", "Thiếu be."],
      ["He is runing.", "He is running.", "Nguyên âm ngắn + một phụ âm cuối → nhân đôi phụ âm: run → running."],
      ["Are you wanting some tea?", "Do you want some tea?", "Want là động từ trạng thái."]
    ],
    ielts: { x: "Speaking Part 1 dùng để nói việc hiện tại tạm thời. Writing Task 2 dùng để tả xu hướng đang thay đổi.", ex: [["I'm currently studying for my IELTS exam.", "Hiện tôi đang ôn thi IELTS."], ["More and more people are working from home.", "Ngày càng nhiều người làm việc tại nhà."]] },
    memo: "“Đang làm” = be + V-ing. Thiếu một trong hai là sai.",
    quiz: [
      { q: "Please be quiet. I ___.", o: ["study", "am studying", "studying"], a: 1, why: "Đang diễn ra ngay lúc nói → am studying (cần cả be và -ing)." },
      { q: "She ___ the answer.", o: ["is knowing", "knows", "know"], a: 1, why: "Know là động từ trạng thái → hiện tại đơn." },
      { q: "I ___ my grandparents next Sunday. I've bought the tickets.", o: ["visit", "am visiting", "visits"], a: 1, why: "Kế hoạch đã sắp xếp (đã mua vé) → tiếp diễn." }
    ]
  },

  "gm-past-simple": {
    core: "Quá khứ đơn giống một <b>tấm ảnh đã chụp xong</b>: hành động bắt đầu và kết thúc trọn vẹn trong quá khứ, thường kèm <b>mốc thời gian xác định</b> (yesterday, in 2019, two days ago). Mốc đó đã “đóng lại”.",
    tl: [{ k: "dot", a: .24, l: "yesterday · in 2019 · … ago" }],
    vn: ["Tiếng Việt dùng “đã”, “hôm qua” và giữ nguyên động từ. Tiếng Anh phải đổi động từ sang V-ed hoặc cột 2, kể cả khi đã có “yesterday”.", "Tiếng Việt nói “đã” cả với việc vừa xong (“Tôi ăn rồi”). Nếu không có mốc thời gian, tiếng Anh thường dùng hiện tại hoàn thành: <b>I've already eaten.</b>"],
    steps: ["Có mốc thời gian đã qua (yesterday, last…, …ago, in 2010, when I was a child)? → <b>quá khứ đơn</b>.", "Câu khẳng định: <b>V-ed</b> hoặc <b>cột 2</b> (bất quy tắc: go → went, see → saw).", "Phủ định/nghi vấn: <b>did/didn't + V nguyên mẫu</b>.", "Với be: <b>was/were</b>, không dùng did."],
    pairs: [
      { a: ["I lost my keys.", "Tôi đã làm mất chìa khóa (kể lại chuyện)."], b: ["I've lost my keys.", "Tôi mất chìa khóa rồi (đến giờ vẫn chưa thấy)."], why: "Quá khứ đơn chỉ kể sự việc; hoàn thành nhấn mạnh kết quả còn ở hiện tại." },
      { a: ["She lived in Paris for 5 years.", "Cô ấy từng sống ở Paris 5 năm (giờ không còn)."], b: ["She has lived in Paris for 5 years.", "Cô ấy đã sống ở Paris được 5 năm (vẫn đang sống)."], why: "Cùng có for 5 years nhưng khoảng thời gian đã kết thúc hay chưa quyết định thì." }
    ],
    errs: [
      ["Did you went there?", "Did you go there?", "Có did thì động từ chính về nguyên mẫu."],
      ["I didn't saw him.", "I didn't see him.", "Didn't + V nguyên mẫu."],
      ["He goed home.", "He went home.", "Go là động từ bất quy tắc."],
      ["I have seen him yesterday.", "I saw him yesterday.", "Có mốc yesterday → quá khứ đơn."],
      ["She was go to school.", "She went to school.", "Không ghép was với động từ thường."]
    ],
    ielts: { x: "Writing Task 1 có năm trong quá khứ thì dùng quá khứ đơn. Speaking Part 2 kể lại trải nghiệm cũng vậy.", ex: [["In 2000, the figure stood at 20%.", "Năm 2000, con số ở mức 20%."], ["Sales rose sharply between 2005 and 2010.", "Doanh số tăng mạnh từ 2005 đến 2010."]] },
    memo: "Có did thì động từ “nghỉ hưu” về nguyên mẫu: quá khứ chỉ đánh dấu một lần.",
    quiz: [
      { q: "We ___ a great film last night.", o: ["watch", "watched", "have watched"], a: 1, why: "Last night là mốc quá khứ → watched." },
      { q: "___ she call you yesterday?", o: ["Did", "Does", "Was"], a: 0, why: "Câu hỏi quá khứ với động từ thường → Did + V." },
      { q: "I ___ him two days ago.", o: ["have met", "met", "meet"], a: 1, why: "“Ago” không đi với hoàn thành → met." }
    ]
  },

  "gm-past-continuous": {
    core: "Quá khứ tiếp diễn là <b>máy quay đặt ở một thời điểm trong quá khứ</b>: lúc đó hành động đang dở dang. Nó thường làm <b>nền</b> cho một hành động ngắn xen vào (hành động ngắn dùng quá khứ đơn).",
    tl: [{ k: "wave", a: .12, b: .42, l: "đang làm (was/were V-ing)" }, { k: "dot", a: .3, l: "việc ngắn xen vào (V2)", up: 1 }],
    vn: ["“Lúc 8 giờ tối qua tôi đang xem TV” → I <b>was watching</b> TV at 8 pm last night. Be phải ở quá khứ (was/were).", "Tiếng Việt nối bằng “thì”: “đang đi thì gặp”. Trong tiếng Anh, phần “đang đi” dùng tiếp diễn, phần “gặp” dùng quá khứ đơn, nối bằng when/while."],
    steps: ["Có thời điểm cụ thể trong quá khứ (at 8 pm yesterday, at that time) và câu hỏi “lúc đó đang làm gì”? → <b>was/were V-ing</b>.", "Hai hành động, một dài (nền) và một ngắn (xen vào)? → dài: was/were V-ing; ngắn: V2.", "Hai hành động dài song song? → while + tiếp diễn ở cả hai vế.", "Hai việc nối tiếp nhau (xong việc này mới đến việc kia)? → quá khứ đơn cả hai."],
    pairs: [
      { a: ["When he arrived, we were having dinner.", "Khi anh ấy đến, chúng tôi đang ăn tối dở."], b: ["When he arrived, we had dinner.", "Khi anh ấy đến (rồi) chúng tôi mới ăn tối."], why: "Tiếp diễn = đang dở; quá khứ đơn = xảy ra sau." }
    ],
    errs: [
      ["I was watch TV.", "I was watching TV.", "Thiếu -ing."],
      ["They was playing football.", "They were playing football.", "They → were."],
      ["When the phone was ringing, I had a shower.", "When the phone rang, I was having a shower.", "Việc ngắn (chuông reo) dùng V2, việc dài (đang tắm) dùng tiếp diễn."],
      ["I was knowing her well.", "I knew her well.", "Know là động từ trạng thái."]
    ],
    ielts: { x: "Speaking Part 2: tả bối cảnh bằng tiếp diễn rồi kể sự kiện bằng quá khứ đơn, câu chuyện sẽ sống động hơn.", ex: [["I was walking along the beach when I saw a turtle.", "Tôi đang đi dạo dọc bãi biển thì thấy một con rùa."], ["The sun was shining and people were swimming.", "Nắng đang chiếu và mọi người đang bơi."]] },
    memo: "Việc dài là đang (was/were V-ing), việc ngắn chen vào (V2).",
    quiz: [
      { q: "At 9 pm yesterday, I ___ my homework.", o: ["did", "was doing", "am doing"], a: 1, why: "Hỏi lúc 9 giờ đang làm gì → was doing." },
      { q: "She ___ when the teacher came in.", o: ["was talking", "talked", "talks"], a: 0, why: "Đang nói chuyện (dài) thì cô giáo vào (ngắn)." },
      { q: "While I ___, my brother was cooking.", o: ["was reading", "read", "reads"], a: 0, why: "Hai hành động dài song song → tiếp diễn cả hai." }
    ]
  },

  "gm-present-perfect": {
    core: "Hiện tại hoàn thành là <b>cây cầu nối quá khứ với hiện tại</b>: việc đã xảy ra nhưng <b>kết quả hoặc kinh nghiệm</b> vẫn còn đến bây giờ, hoặc khoảng thời gian kéo dài đến nay. Điều quan trọng là kết quả, <b>không phải thời điểm</b>.",
    tl: [{ k: "span", a: .18, b: .62, l: "từ trước đến bây giờ (since / for)" }],
    vn: ["Tiếng Việt không có thì này. Ta nói “đã… rồi”, “đã từng”, “được… năm”. Vì “đã” giống quá khứ nên người Việt hay dùng nhầm quá khứ đơn.", "“Tôi sống ở đây 5 năm rồi” → I <b>have lived</b> here for 5 years. Không nói “I live here for 5 years”."],
    steps: ["Có mốc thời gian đã kết thúc (yesterday, ago, in 2019, last week)? → <b>không</b> dùng hoàn thành, dùng quá khứ đơn.", "Có since/for (đến nay), ever/never, already/yet/just, so far, recently? → <b>have/has + V3</b>.", "Muốn nhấn mạnh kết quả bây giờ (mất chìa → giờ không có chìa)? → hoàn thành.", "Since + mốc (since 2015); for + khoảng thời gian (for 5 years)."],
    pairs: [
      { a: ["I've been to Japan.", "Tôi từng đến Nhật (kinh nghiệm)."], b: ["I went to Japan in 2019.", "Tôi đến Nhật năm 2019 (mốc cụ thể)."], why: "Kinh nghiệm không nêu thời điểm → hoàn thành; có mốc → quá khứ đơn." },
      { a: ["He has gone to Hanoi.", "Anh ấy đi Hà Nội rồi (chưa về)."], b: ["He has been to Hanoi.", "Anh ấy từng đến Hà Nội (đã về)."], why: "gone to = đi và còn ở đó; been to = đã đến và quay về." }
    ],
    errs: [
      ["I have finished it yesterday.", "I finished it yesterday.", "Có yesterday → quá khứ đơn."],
      ["I live here since 2015.", "I have lived here since 2015.", "Since + đến nay → hoàn thành."],
      ["She has went home.", "She has gone home.", "Sau have/has là V3 (gone), không phải V2."],
      ["Have you ever saw a ghost?", "Have you ever seen a ghost?", "V3 của see là seen."],
      ["I have studied English for 2010.", "I have studied English since 2010.", "Mốc năm → since."]
    ],
    ielts: { x: "Writing Task 2: nói về sự thay đổi đến nay. Speaking: nói kinh nghiệm và khoảng thời gian.", ex: [["Technology has transformed the way we work.", "Công nghệ đã thay đổi cách chúng ta làm việc."], ["I've lived in Hanoi all my life.", "Tôi sống ở Hà Nội cả đời."]] },
    memo: "Since + mốc, For + khoảng. Có “ago” là không dùng hoàn thành.",
    quiz: [
      { q: "I ___ this film three times.", o: ["saw", "have seen", "see"], a: 1, why: "Số lần tính đến nay, không có mốc → have seen." },
      { q: "She ___ to London last year.", o: ["has gone", "went", "goes"], a: 1, why: "Last year là mốc đã kết thúc → went." },
      { q: "We have known each other ___ 2018.", o: ["for", "since", "ago"], a: 1, why: "2018 là mốc → since." }
    ]
  },

  "gm-present-perfect-continuous": {
    core: "Hiện tại hoàn thành tiếp diễn nhấn mạnh <b>quá trình kéo dài liên tục</b> từ quá khứ đến bây giờ (có thể còn tiếp), thường trả lời câu hỏi <b>“bao lâu rồi?”</b>. Nó cũng giải thích một <b>dấu vết nhìn thấy được</b>: “Mắt đỏ thế, bạn khóc à?”",
    tl: [{ k: "wave", a: .2, b: .62, l: "liên tục đến giờ (how long?)" }],
    vn: ["“Tôi học tiếng Anh được 3 năm rồi (vẫn đang học)” → I <b>have been learning</b> English for 3 years.", "Tiếng Việt không phân biệt <b>kết quả</b> (hoàn thành đơn) với <b>quá trình</b> (hoàn thành tiếp diễn). Hãy để ý câu có số lượng/kết quả đếm được hay không."],
    steps: ["Hỏi “bao lâu” (How long…?) và hành động vẫn tiếp diễn? → <b>have/has been V-ing</b>.", "Nói “bao nhiêu/mấy lần” hoặc có kết quả đếm được (3 cups, 2 books)? → hoàn thành <b>đơn</b>.", "Động từ trạng thái (know, like, have = sở hữu)? → hoàn thành đơn: I've known him for years.", "Có dấu vết vừa xong (mệt, ướt, bẩn)? → tiếp diễn."],
    pairs: [
      { a: ["I've been reading this book.", "Tôi đang đọc dở cuốn này (quá trình)."], b: ["I've read this book.", "Tôi đọc xong cuốn này rồi."], why: "Tiếp diễn = chưa xong/quá trình; đơn = đã xong/kết quả." },
      { a: ["She's been writing emails all morning.", "Cả sáng cô ấy ngồi viết email."], b: ["She's written 10 emails.", "Cô ấy đã viết được 10 email."], why: "Có số lượng → hoàn thành đơn." }
    ],
    errs: [
      ["I've been knowing him for years.", "I've known him for years.", "Know là động từ trạng thái."],
      ["I am waiting here for 2 hours.", "I've been waiting here for 2 hours.", "Kéo dài từ trước đến giờ + for → hoàn thành tiếp diễn."],
      ["She has been wrote a lot.", "She has been writing a lot.", "Been + V-ing."],
      ["I've been drinking three cups of coffee.", "I've drunk three cups of coffee.", "Có số lượng → hoàn thành đơn."]
    ],
    ielts: { x: "Speaking Part 1/2: nói việc bạn làm đã lâu. Task 2: tả nỗ lực kéo dài.", ex: [["I've been learning English since I was 10.", "Tôi học tiếng Anh từ năm 10 tuổi."], ["Governments have been investing heavily in renewable energy.", "Các chính phủ đang đầu tư mạnh vào năng lượng tái tạo."]] },
    memo: "Hỏi bao lâu → been V-ing. Hỏi bao nhiêu → V3.",
    quiz: [
      { q: "How long ___ for the bus?", o: ["are you waiting", "have you been waiting", "did you wait"], a: 1, why: "Hỏi bao lâu, vẫn đang chờ → have been waiting." },
      { q: "I ___ five emails this morning.", o: ["have been writing", "have written", "write"], a: 1, why: "Có số lượng (five) → have written." },
      { q: "Your hands are dirty. What ___?", o: ["have you done", "have you been doing", "do you do"], a: 1, why: "Dấu vết của một quá trình vừa diễn ra → tiếp diễn." }
    ]
  },

  "gm-past-perfect": {
    core: "Quá khứ hoàn thành là <b>quá khứ của quá khứ</b>. Khi kể chuyện đã qua mà cần cho biết việc nào xảy ra <b>trước</b>, việc trước dùng <b>had + V3</b>, việc sau dùng quá khứ đơn.",
    tl: [{ k: "dot", a: .14, l: "việc 1: had + V3" }, { k: "dot", a: .36, l: "việc 2: V2", up: 1 }],
    vn: ["Tiếng Việt chỉ thêm “đã… trước đó/rồi”: “Khi tôi đến, tàu đã chạy rồi” → When I arrived, the train <b>had left</b>.", "Bỏ had là đổi nghĩa: “the train left” = tàu chạy đúng lúc/sau khi tôi đến."],
    steps: ["Câu có hai hành động trong quá khứ?", "Xác định việc nào xảy ra <b>trước</b> → had + V3.", "Nếu đã có before/after và kể đúng trình tự, có thể dùng quá khứ đơn cả hai.", "Sau “by the time + quá khứ đơn”, vế còn lại gần như luôn dùng had + V3."],
    pairs: [
      { a: ["When I got home, she cooked dinner.", "Khi tôi về (rồi) cô ấy mới nấu cơm."], b: ["When I got home, she had cooked dinner.", "Khi tôi về thì cơm đã nấu xong."], why: "Had + V3 đẩy việc nấu cơm về trước lúc tôi về." }
    ],
    errs: [
      ["I had went there before.", "I had gone there before.", "Had + V3 (gone)."],
      ["Before I came, he has left.", "Before I came, he had left.", "Mốc quá khứ → had, không phải has."],
      ["By the time we arrived, the film started.", "By the time we arrived, the film had started.", "By the time + quá khứ → vế kia dùng had V3."],
      ["I had visited Hue last year.", "I visited Hue last year.", "Chỉ có một hành động với mốc rõ → quá khứ đơn."]
    ],
    ielts: { x: "Task 1 khi số liệu đã thay đổi trước một năm trong quá khứ. Speaking khi kể kinh nghiệm trước một sự kiện.", ex: [["By 2010, the number of users had doubled.", "Đến năm 2010, số người dùng đã tăng gấp đôi."], ["I had never seen snow before I went to Japan.", "Trước khi sang Nhật tôi chưa từng thấy tuyết."]] },
    memo: "Hai việc trong quá khứ: việc trước lùi thêm một bước thành had + V3.",
    quiz: [
      { q: "When we arrived, the film ___.", o: ["already started", "had already started", "has already started"], a: 1, why: "Phim bắt đầu trước khi chúng tôi đến → had started." },
      { q: "She said she ___ the book before.", o: ["had read", "has read", "reads"], a: 0, why: "Đọc trước thời điểm “said” → had read." },
      { q: "By 2015, the population ___.", o: ["has doubled", "had doubled", "doubles"], a: 1, why: "By + mốc quá khứ → had doubled." }
    ]
  },

  "gm-past-perfect-continuous": {
    core: "Quá khứ hoàn thành tiếp diễn nhấn mạnh <b>một quá trình kéo dài liên tục trước một mốc trong quá khứ</b>, trả lời câu “đã làm <b>bao lâu</b> trước khi…”. Thì này hay dùng để giải thích nguyên nhân của một tình trạng trong quá khứ.",
    tl: [{ k: "wave", a: .08, b: .36, l: "had been V-ing (bao lâu)" }, { k: "dot", a: .36, l: "mốc quá khứ", up: 1 }],
    vn: ["“Anh ấy mệt vì đã chạy suốt 2 tiếng” → He was tired because he <b>had been running</b> for 2 hours.", "Đây là bản “quá khứ” của hiện tại hoàn thành tiếp diễn: chỉ lùi mốc từ “bây giờ” về “lúc đó”."],
    steps: ["Có mốc quá khứ (when/before/by the time + V2)?", "Hành động kéo dài liên tục đến mốc đó, có for/since/how long? → <b>had been V-ing</b>.", "Có kết quả đếm được hoặc động từ trạng thái? → <b>had + V3</b>."],
    pairs: [
      { a: ["She had been crying.", "Cô ấy đã khóc một lúc lâu (mắt còn đỏ)."], b: ["She had cried twice that week.", "Tuần đó cô ấy đã khóc hai lần."], why: "Quá trình → tiếp diễn; số lần → đơn." }
    ],
    errs: [
      ["I had been knowing her for years.", "I had known her for years.", "Know là động từ trạng thái."],
      ["He has been working there for 10 years when it closed.", "He had been working there for 10 years when it closed.", "Mốc quá khứ (when it closed) → had."],
      ["She had been wrote for hours.", "She had been writing for hours.", "Been + V-ing."]
    ],
    ielts: { x: "Speaking Part 2: kể quá trình chuẩn bị trước một sự kiện.", ex: [["I had been saving for months before I bought my first laptop.", "Tôi đã dành dụm nhiều tháng trước khi mua chiếc laptop đầu tiên."]] },
    memo: "Kéo dài trước mốc quá khứ, hỏi bao lâu → had been V-ing.",
    quiz: [
      { q: "He was exhausted because he ___ all day.", o: ["had been working", "has been working", "was work"], a: 0, why: "Quá trình kéo dài trước lúc mệt (quá khứ)." },
      { q: "They ___ for 2 hours when the rain stopped.", o: ["have been walking", "had been walking", "walk"], a: 1, why: "Mốc quá khứ “when the rain stopped” → had been." },
      { q: "I ___ him for 5 years before we got married.", o: ["had been knowing", "had known", "knew"], a: 1, why: "Know là động từ trạng thái → had known." }
    ]
  },

  "gm-future": {
    core: "Tiếng Anh không có một thì tương lai duy nhất mà có nhiều cách nói, tùy <b>mức độ chắc chắn</b> và <b>lúc ra quyết định</b>. Will dùng cho quyết định ngay hoặc ý kiến. Be going to dùng cho dự định có sẵn hoặc bằng chứng trước mắt. Hiện tại tiếp diễn dùng cho hẹn đã chốt. Hiện tại đơn dùng cho lịch trình.",
    tl: [{ k: "dot", a: .86, l: "tương lai: will / going to / V-ing / V(s)" }],
    vn: ["Tiếng Việt dùng “sẽ” cho mọi trường hợp nên người Việt hay lạm dụng will. “Tối nay tôi sẽ đi xem phim (đã mua vé)” → I'm <b>going to</b> the cinema tonight.", "Sau when, if, as soon as, before, after… (mệnh đề thời gian/điều kiện), tiếng Anh dùng <b>hiện tại đơn</b> cho tương lai, không dùng will."],
    steps: ["Lịch trình cố định (tàu, phim, lớp học)? → <b>hiện tại đơn</b>.", "Đã hẹn/sắp xếp với người khác, có giờ cụ thể? → <b>hiện tại tiếp diễn</b>.", "Dự định có từ trước, hoặc dự đoán có bằng chứng trước mắt? → <b>be going to</b>.", "Quyết định ngay lúc nói, lời hứa, đề nghị, dự đoán theo ý kiến (I think…)? → <b>will</b>.", "Trong mệnh đề when/if/as soon as → hiện tại đơn."],
    pairs: [
      { a: ["I'll answer the phone.", "Để tôi nghe máy (quyết định ngay)."], b: ["I'm going to visit my aunt this weekend.", "Cuối tuần tôi sẽ thăm dì (đã dự định)."], why: "Will = quyết định tức thì; going to = kế hoạch có trước." },
      { a: ["Look at those clouds! It's going to rain.", "Nhìn mây kìa, sắp mưa rồi."], b: ["I think it will rain tomorrow.", "Tôi nghĩ mai trời sẽ mưa."], why: "Có bằng chứng trước mắt → going to; chỉ là ý kiến → will." }
    ],
    errs: [
      ["I will call you when I will arrive.", "I will call you when I arrive.", "Sau when dùng hiện tại đơn."],
      ["If it will rain, we stay at home.", "If it rains, we will stay at home.", "Vế if dùng hiện tại đơn, vế kết quả dùng will."],
      ["She will to come.", "She will come.", "Will + V nguyên mẫu, không có to."],
      ["I will meet my dentist at 3 tomorrow. (đã đặt lịch)", "I'm meeting my dentist at 3 tomorrow.", "Hẹn đã chốt giờ → hiện tại tiếp diễn."]
    ],
    ielts: { x: "Task 2 dùng khi dự đoán và nói hệ quả. Task 1 dạng dự báo (projected data) có cách nói riêng.", ex: [["This trend is likely to continue in the future.", "Xu hướng này có khả năng sẽ tiếp tục."], ["The figure is projected to reach 50% by 2040.", "Con số được dự báo đạt 50% vào năm 2040."]] },
    memo: "Quyết định ngay → will. Đã tính trước → going to. Đã hẹn → V-ing. Có lịch → hiện tại đơn.",
    quiz: [
      { q: "The train ___ at 6:30 tomorrow morning.", o: ["will leave", "leaves", "is leaving"], a: 1, why: "Lịch trình tàu → hiện tại đơn." },
      { q: "Look at that car! It ___ crash!", o: ["will", "is going to", "crashes"], a: 1, why: "Có bằng chứng trước mắt → going to." },
      { q: "I'll phone you as soon as I ___.", o: ["will arrive", "arrive", "am going to arrive"], a: 1, why: "Sau as soon as dùng hiện tại đơn." }
    ]
  },

  "gm-modals": {
    core: "Động từ khuyết thiếu thêm <b>thái độ của người nói</b> vào câu: khả năng (can), xin phép (may/can), bắt buộc (must/have to), lời khuyên (should) và <b>mức độ chắc chắn</b> (must > may/might/could > can't). Cấu trúc luôn là <b>modal + V nguyên mẫu</b>, không chia theo ngôi.",
    vn: ["Tiếng Việt có “có thể, phải, nên” đứng trước động từ, giống tiếng Anh. Nhưng tiếng Anh <b>không thêm to hay -s</b>: “He can swims”, “She must to go” đều sai.", "“Không cần” khác “không được”: <b>don't have to</b> = không bắt buộc; <b>mustn't</b> = cấm."],
    steps: ["Xác định ý muốn nói: khả năng, xin phép, bắt buộc, khuyên hay đoán?", "Đoán gần như chắc chắn → <b>must</b>; khoảng 50% → <b>may/might/could</b>; chắc chắn không → <b>can't</b>.", "Đoán hoặc tiếc về quá khứ → <b>modal + have + V3</b> (must have done, might have done, should have done = lẽ ra nên).", "Sau modal luôn là V nguyên mẫu không to."],
    pairs: [
      { a: ["You mustn't smoke here.", "Bạn không được hút thuốc ở đây (cấm)."], b: ["You don't have to come.", "Bạn không cần đến (tùy bạn)."], why: "mustn't = cấm; don't have to = không bắt buộc." },
      { a: ["You should tell her.", "Bạn nên nói với cô ấy (khuyên)."], b: ["You should have told her.", "Lẽ ra bạn nên nói với cô ấy (nhưng đã không nói)."], why: "Should have + V3 = tiếc/trách về quá khứ." }
    ],
    errs: [
      ["She can speaks English.", "She can speak English.", "Modal + V nguyên mẫu."],
      ["You must to wear a helmet.", "You must wear a helmet.", "Không có to sau must."],
      ["He musts go now.", "He must go now.", "Modal không thêm -s."],
      ["He must be at home yesterday.", "He must have been at home yesterday.", "Đoán về quá khứ → must have + V3."]
    ],
    ielts: { x: "Task 2: dùng may/might/could để nói giảm nhẹ (hedging), giọng văn học thuật và thận trọng hơn. Should dùng khi đưa giải pháp.", ex: [["This may lead to serious health problems.", "Điều này có thể dẫn đến vấn đề sức khỏe nghiêm trọng."], ["Governments should invest more in public transport.", "Chính phủ nên đầu tư nhiều hơn cho giao thông công cộng."]] },
    memo: "Modal + V trần: không to, không -s, không -ed.",
    quiz: [
      { q: "You ___ wear a uniform; it's optional.", o: ["mustn't", "don't have to", "can't"], a: 1, why: "Optional = không bắt buộc → don't have to." },
      { q: "He's not answering. He ___ be asleep.", o: ["must", "should", "has"], a: 0, why: "Suy đoán gần chắc chắn → must." },
      { q: "I failed the test. I ___ harder.", o: ["should study", "should have studied", "must study"], a: 1, why: "Tiếc về quá khứ → should have + V3." }
    ]
  },

  "gm-verbforms": {
    core: "Khi một động từ đứng sau động từ khác hoặc sau giới từ, nó phải đổi dạng: <b>V nguyên mẫu, to V hay V-ing</b>, tùy từ đứng trước. Quy luật nghĩa giúp dễ nhớ: <b>to V</b> thường hướng tới tương lai/mục đích; <b>V-ing</b> thường chỉ việc đã có, đang có hoặc tính chất chung.",
    vn: ["Tiếng Việt đặt hai động từ cạnh nhau mà không đổi gì: “Tôi thích bơi”, “Tôi muốn đi”. Tiếng Anh phải chọn dạng: I like <b>swimming</b> / I want <b>to go</b>.", "Sau giới từ (in, of, about, for, without, before, after) <b>luôn</b> là V-ing: “Thank you for <b>helping</b> me”."],
    steps: ["Đứng sau giới từ? → <b>V-ing</b>.", "Sau modal, make/let (sai khiến), had better, would rather? → <b>V nguyên mẫu</b>.", "Sau want, hope, decide, plan, agree, refuse, afford, expect? → <b>to V</b>.", "Sau enjoy, avoid, finish, mind, suggest, keep, practise, consider? → <b>V-ing</b>.", "Sau remember, forget, stop, try, regret → <b>nghĩa đổi</b> theo dạng, phải xem ngữ cảnh."],
    pairs: [
      { a: ["I stopped smoking.", "Tôi bỏ thuốc lá."], b: ["I stopped to smoke.", "Tôi dừng lại để hút thuốc."], why: "stop + V-ing = dừng hẳn việc đó; stop + to V = dừng (việc khác) để làm việc này." },
      { a: ["Remember to lock the door.", "Nhớ khóa cửa nhé (việc sẽ làm)."], b: ["I remember locking the door.", "Tôi nhớ là đã khóa cửa (việc đã làm)."], why: "to V hướng tới tương lai; V-ing nhìn về việc đã xảy ra." }
    ],
    errs: [
      ["I enjoy to read.", "I enjoy reading.", "Enjoy + V-ing."],
      ["She wants going out.", "She wants to go out.", "Want + to V."],
      ["He made me to cry.", "He made me cry.", "Make + O + V nguyên mẫu."],
      ["I'm interested in learn Chinese.", "I'm interested in learning Chinese.", "Sau giới từ → V-ing."],
      ["I look forward to hear from you.", "I look forward to hearing from you.", "“to” ở đây là giới từ → V-ing."]
    ],
    ielts: { x: "Task 2 dùng nhiều cấu trúc It is + adj + to V và giới từ + V-ing. Thư General Training luôn kết bằng “look forward to + V-ing”.", ex: [["It is important to invest in education.", "Đầu tư cho giáo dục là điều quan trọng."], ["Instead of building more roads, governments should improve public transport.", "Thay vì xây thêm đường, chính phủ nên cải thiện giao thông công cộng."]] },
    memo: "Giới từ + V-ing. Muốn (want/hope/plan) + to V. Thích, tránh, xong (enjoy/avoid/finish) + V-ing.",
    quiz: [
      { q: "She avoided ___ the question.", o: ["to answer", "answering", "answer"], a: 1, why: "Avoid + V-ing." },
      { q: "They decided ___ a new car.", o: ["buying", "to buy", "buy"], a: 1, why: "Decide + to V." },
      { q: "My mum let me ___ up late.", o: ["stay", "to stay", "staying"], a: 0, why: "Let + O + V nguyên mẫu." }
    ]
  },

  "gm-conj": {
    core: "Liên từ là <b>keo dán ý</b>: and (thêm), but (đối lập), so (kết quả), because (nguyên nhân), although (nhượng bộ), if (điều kiện)... Chọn đúng liên từ là thể hiện đúng <b>quan hệ logic</b> giữa hai ý. Đây cũng là thứ giám khảo IELTS chấm ở tiêu chí Coherence & Cohesion.",
    vn: ["Tiếng Việt quen dùng cặp “Tuy… nhưng…”, “Vì… nên…”. Tiếng Anh <b>chỉ dùng một vế</b>: Although it rained, we went out (không thêm but). Because it rained, we stayed home (không thêm so).", "<b>Because/although + mệnh đề</b> (S + V). <b>Because of/despite + danh từ/V-ing</b>."],
    steps: ["Hai ý có quan hệ gì: thêm, đối lập, nguyên nhân, kết quả, điều kiện hay thời gian?", "Phía sau là mệnh đề (S + V) hay cụm danh từ? → although/because + mệnh đề; despite/because of + danh từ/V-ing.", "Nối hai câu độc lập: FANBOYS (for, and, nor, but, or, yet, so) có dấu phẩy, hoặc trạng từ liên kết (However, Therefore…) đầu câu mới, theo sau là dấu phẩy.", "Không ghép cặp although… but hay because… so."],
    pairs: [
      { a: ["Although he was tired, he kept working.", "Dù mệt, anh ấy vẫn làm tiếp."], b: ["Despite being tired, he kept working.", "Dù mệt, anh ấy vẫn làm tiếp."], why: "Although + mệnh đề; despite + V-ing/danh từ. Cùng nghĩa, khác cấu trúc." },
      { a: ["It was late, so we went home.", "Muộn rồi nên chúng tôi về."], b: ["We went home because it was late.", "Chúng tôi về vì đã muộn."], why: "So đứng trước kết quả; because đứng trước nguyên nhân." }
    ],
    errs: [
      ["Although it rained, but we went out.", "Although it rained, we went out.", "Bỏ but: tiếng Anh không dùng cặp although… but."],
      ["Because he was ill, so he stayed home.", "Because he was ill, he stayed home.", "Bỏ so."],
      ["Despite he was tired, he went to work.", "Although he was tired, he went to work.", "Despite không đi với mệnh đề."],
      ["I like tea, however I don't like coffee.", "I like tea; however, I don't like coffee.", "However là trạng từ liên kết, cần dấu chấm phẩy/chấm và dấu phẩy sau nó."],
      ["Because of it rained, we stayed in.", "Because it rained, we stayed in.", "Because of + danh từ; because + mệnh đề."]
    ],
    ielts: { x: "Writing Task 2 cần từ nối đa dạng, đặt đúng chỗ. Đừng mở mọi câu bằng and, but, so.", ex: [["Although technology has many benefits, it also creates new problems.", "Dù công nghệ có nhiều lợi ích, nó cũng tạo ra vấn đề mới."], ["Consequently, many young people move to big cities.", "Do đó, nhiều người trẻ chuyển lên thành phố lớn."]] },
    memo: "Tiếng Việt đi cặp, tiếng Anh đi lẻ: although không đi với but, because không đi với so.",
    quiz: [
      { q: "___ the heavy rain, the match continued.", o: ["Although", "Despite", "Because"], a: 1, why: "Phía sau là cụm danh từ (the heavy rain) → Despite." },
      { q: "She was hungry, ___ she made a sandwich.", o: ["but", "so", "because"], a: 1, why: "Vế sau là kết quả → so." },
      { q: "___ he studied hard, he failed the test.", o: ["Because", "Although", "So"], a: 1, why: "Hai ý trái ngược → Although." }
    ]
  },

  "gm-nouns": {
    core: "Điều quan trọng nhất về danh từ tiếng Anh là <b>đếm được hay không đếm được</b>. Nó quyết định dùng a/an hay không, có thêm -s không, dùng much hay many, và động từ đi kèm chia số ít hay số nhiều.",
    vn: ["Tiếng Việt không có số nhiều bằng -s mà dùng “những, các”, nên người Việt hay quên -s: “three book” → three <b>books</b>.", "Nhiều từ đếm được trong tiếng Việt lại <b>không đếm được</b> trong tiếng Anh: information, advice, furniture, luggage, news, homework, equipment. Các từ này không thêm -s và không dùng a."],
    steps: ["Có thể đếm one, two, three… được không?", "Đếm được số ít → phải có a/an/the/my/this… đứng trước.", "Đếm được số nhiều → thêm -s/-es. Chú ý từ bất quy tắc: children, people, men, women, teeth, feet.", "Không đếm được → không a/an, không -s, động từ số ít. Muốn đếm thì dùng a piece of, a cup of, a bottle of…"],
    pairs: [
      { a: ["a coffee", "một ly cà phê"], b: ["coffee", "cà phê (nói chung)"], why: "Một số danh từ đổi nghĩa khi dùng đếm được." },
      { a: ["a paper", "một tờ báo/một bài báo khoa học"], b: ["paper", "giấy"], why: "Đếm được = một vật cụ thể; không đếm được = chất liệu." }
    ],
    errs: [
      ["I have many homeworks.", "I have a lot of homework.", "Homework không đếm được."],
      ["She gave me an advice.", "She gave me some advice.", "Advice không đếm được; muốn đếm thì nói a piece of advice."],
      ["The news are good.", "The news is good.", "News không đếm được → động từ số ít."],
      ["There are three child.", "There are three children.", "Child → children (bất quy tắc)."],
      ["Thank you for the informations.", "Thank you for the information.", "Information không có số nhiều."]
    ],
    ielts: { x: "Writing hay gặp các danh từ không đếm được như research, evidence, pollution, traffic, equipment. Phân biệt the amount of (không đếm được) với the number of (đếm được).", ex: [["The amount of pollution has risen.", "Lượng ô nhiễm đã tăng."], ["The number of cars has doubled.", "Số lượng ô tô đã tăng gấp đôi."]] },
    memo: "Amount đi với không đếm được, Number đi với đếm được.",
    quiz: [
      { q: "Can you give me some ___?", o: ["advices", "advice", "an advice"], a: 1, why: "Advice không đếm được." },
      { q: "There are three ___ in the park.", o: ["child", "childs", "children"], a: 2, why: "Số nhiều bất quy tắc: children." },
      { q: "The ___ of students has increased.", o: ["amount", "number", "much"], a: 1, why: "Students đếm được → the number of." }
    ]
  },

  "gm-determiners": {
    core: "Từ hạn định đứng trước danh từ để cho biết <b>cái nào, của ai, bao nhiêu</b>: a/an/the, this/that, my/your, some/any/many/much… Danh từ đếm được số ít <b>gần như luôn cần</b> một từ hạn định.",
    vn: ["Tiếng Việt không có mạo từ a/the, nên đây là phần khó nhất với người Việt. “Tôi là sinh viên” → I am <b>a</b> student, không được bỏ a.", "“The” gần nghĩa với “cái đó, người đó mà ta đều biết”. Dùng the khi người nghe xác định được đối tượng."],
    steps: ["Danh từ đếm được số ít? → không được để “trơ”, phải có a/an/the/my/this…", "Lần đầu nhắc, người nghe chưa biết → <b>a/an</b>. Nhắc lại hoặc vật duy nhất → <b>the</b>.", "Nói chung về cả một loại (số nhiều hoặc không đếm được) → <b>không mạo từ</b>: Dogs are loyal. Life is short.", "Chọn a hay an theo <b>âm</b> đầu chứ không theo chữ: an hour, a university, an MBA."],
    pairs: [
      { a: ["I saw a dog.", "Tôi thấy một con chó (lần đầu nhắc)."], b: ["The dog was black.", "Con chó đó màu đen (nhắc lại)."], why: "Lần đầu → a; người nghe đã biết → the." },
      { a: ["I like music.", "Tôi thích âm nhạc (nói chung)."], b: ["I like the music in this café.", "Tôi thích nhạc ở quán này (cụ thể)."], why: "Nói chung → không mạo từ; cụ thể → the." }
    ],
    errs: [
      ["She is teacher.", "She is a teacher.", "Nghề nghiệp số ít cần a/an."],
      ["an university", "a university", "University bắt đầu bằng âm /j/ → a."],
      ["a hour", "an hour", "Chữ h câm, bắt đầu bằng nguyên âm → an."],
      ["The life is beautiful.", "Life is beautiful.", "Nói chung chung → không dùng the."],
      ["I have much friends.", "I have many friends.", "Friends đếm được → many."]
    ],
    ielts: { x: "Lỗi mạo từ là lỗi phổ biến nhất làm giảm điểm Grammatical Range & Accuracy. Hãy rà lại mọi danh từ số ít trong bài viết.", ex: [["The government should provide a better healthcare system.", "Chính phủ nên cung cấp một hệ thống y tế tốt hơn."], ["There was a significant increase in the number of tourists.", "Số lượng du khách đã tăng đáng kể."]] },
    memo: "Danh từ số ít không đứng một mình: luôn có “người đi kèm” phía trước.",
    quiz: [
      { q: "He is ___ engineer.", o: ["a", "an", "the"], a: 1, why: "Engineer bắt đầu bằng nguyên âm → an." },
      { q: "___ sun rises in the east.", o: ["A", "The", "(không có)"], a: 1, why: "Vật duy nhất → the." },
      { q: "I don't have ___ money.", o: ["many", "much", "a"], a: 1, why: "Money không đếm được → much." }
    ]
  },

  "gm-pronouns": {
    core: "Đại từ thay cho danh từ để khỏi lặp lại. Mấu chốt là chọn đúng <b>dạng theo vị trí</b> trong câu: chủ ngữ (I, he), tân ngữ (me, him), tính từ sở hữu + danh từ (my book), đại từ sở hữu đứng một mình (mine) và đại từ phản thân (myself).",
    vn: ["Tiếng Việt chỉ có một dạng: “anh ấy” làm chủ ngữ hay tân ngữ đều giống nhau. Tiếng Anh thì đổi dạng: <b>He</b> likes me / I like <b>him</b>.", "Tiếng Việt xưng hô theo quan hệ (anh, chị, em, cô, chú…). Tiếng Anh chỉ dùng I/you, bất kể tuổi tác."],
    steps: ["Đứng trước động từ (làm chủ ngữ)? → I, you, he, she, it, we, they.", "Đứng sau động từ hoặc giới từ? → me, you, him, her, it, us, them.", "Ngay sau có danh từ? → my, your, his, her, its, our, their.", "Đứng một mình thay cho “của ai + danh từ”? → mine, yours, his, hers, ours, theirs.", "Chủ ngữ và tân ngữ là cùng một người? → myself, yourself, himself…"],
    pairs: [
      { a: ["This is my book.", "Đây là sách của tôi."], b: ["This book is mine.", "Cuốn sách này là của tôi."], why: "my + danh từ; mine đứng một mình." },
      { a: ["They love each other.", "Họ yêu nhau."], b: ["They love themselves.", "Họ yêu bản thân mình."], why: "each other = lẫn nhau; themselves = chính mình." }
    ],
    errs: [
      ["Me and my friend went out.", "My friend and I went out.", "Chủ ngữ → I. Lịch sự thì đặt người khác trước."],
      ["between you and I", "between you and me", "Sau giới từ → tân ngữ me."],
      ["This pen is my.", "This pen is mine.", "Đứng một mình → mine."],
      ["He hurt him when he fell.", "He hurt himself when he fell.", "Cùng một người → himself."],
      ["The company changed it's logo.", "The company changed its logo.", "its = của nó; it's = it is."]
    ],
    ielts: { x: "Dùng đại từ để tránh lặp và tăng tính liên kết, nhưng phải rõ đại từ đó chỉ ai, cái gì.", ex: [["Many students work part-time. They do this to cover their living costs.", "Nhiều sinh viên làm thêm. Họ làm vậy để trang trải sinh hoạt phí."]] },
    memo: "It's = it is. Its = của nó (không có dấu nháy).",
    quiz: [
      { q: "She gave ___ a present.", o: ["I", "me", "my"], a: 1, why: "Sau động từ (tân ngữ) → me." },
      { q: "Is this bag ___?", o: ["your", "yours", "you"], a: 1, why: "Đứng một mình → yours." },
      { q: "He taught ___ to play the guitar.", o: ["him", "himself", "his"], a: 1, why: "Tự dạy chính mình → himself." }
    ]
  },

  "gm-adjectives": {
    core: "Tính từ mô tả danh từ và có hai vị trí: <b>trước danh từ</b> (a beautiful house) hoặc <b>sau động từ nối</b> như be, look, feel, seem, become (She looks happy). Tính từ tiếng Anh <b>không bao giờ thêm -s</b>.",
    vn: ["Tiếng Việt đặt tính từ <b>sau</b> danh từ (“ngôi nhà đẹp”), tiếng Anh thì ngược lại: a <b>beautiful house</b>.", "Tiếng Việt chỉ có một chữ “chán”, tiếng Anh có hai: <b>bored</b> (tôi cảm thấy chán) và <b>boring</b> (cái gì đó gây chán). Người Việt hay nói nhầm “I am boring”."],
    steps: ["Bổ nghĩa cho danh từ → đặt <b>trước</b> danh từ.", "Sau be, look, feel, seem, sound, taste, smell, become → dùng <b>tính từ</b>, không dùng trạng từ: She looks happy (không nói happily).", "Cảm xúc của người → <b>-ed</b>; thứ gây ra cảm xúc → <b>-ing</b>.", "Nhiều tính từ → theo thứ tự <b>OSASCOMP</b>: ý kiến, kích cỡ, tuổi, hình dạng, màu, nguồn gốc, chất liệu, mục đích."],
    pairs: [
      { a: ["I'm bored.", "Tôi thấy chán."], b: ["I'm boring.", "Tôi là người nhàm chán."], why: "-ed: người cảm thấy; -ing: tính chất gây ra cảm giác." },
      { a: ["She looks happy.", "Cô ấy trông vui."], b: ["She looked happily at me.", "Cô ấy nhìn tôi một cách vui vẻ."], why: "look = trông có vẻ → tính từ; look at = nhìn (hành động) → trạng từ." }
    ],
    errs: [
      ["a house beautiful", "a beautiful house", "Tính từ đứng trước danh từ."],
      ["differents ideas", "different ideas", "Tính từ không thêm -s."],
      ["I'm very interesting in music.", "I'm very interested in music.", "Cảm xúc của người → -ed."],
      ["The soup tastes well.", "The soup tastes good.", "Sau taste dùng tính từ."],
      ["a red big car", "a big red car", "Kích cỡ đứng trước màu sắc."]
    ],
    ielts: { x: "Dùng tính từ mạnh, chính xác thay cho very + tính từ để tăng điểm Lexical Resource.", ex: [["very important → crucial / vital", "rất quan trọng"], ["very big → enormous / substantial", "rất lớn"]] },
    memo: "Người cảm thấy thì -ED, vật gây ra thì -ING.",
    quiz: [
      { q: "The film was really ___.", o: ["bored", "boring", "bore"], a: 1, why: "Bộ phim gây chán → boring." },
      { q: "She has ___ hair.", o: ["long black beautiful", "beautiful long black", "black long beautiful"], a: 1, why: "Ý kiến → kích cỡ → màu." },
      { q: "This cake smells ___.", o: ["good", "well", "goodly"], a: 0, why: "Sau smell dùng tính từ." }
    ]
  },

  "gm-comparison": {
    core: "So sánh có ba mức: <b>bằng</b> (as … as), <b>hơn</b> (-er/more … than) và <b>nhất</b> (the -est/the most). Chọn -er hay more tùy <b>độ dài</b> tính từ: tính từ ngắn (1 âm tiết, hoặc 2 âm tiết tận cùng -y) thêm -er; tính từ dài dùng more.",
    vn: ["Tiếng Việt chỉ thêm “hơn/nhất” phía sau mà không đổi tính từ: “cao hơn”, “đẹp nhất”. Tiếng Anh phải đổi: <b>taller</b>, <b>the most beautiful</b>, và <b>không</b> dùng cả hai cách cùng lúc (“more taller” là sai).", "So sánh nhất luôn có <b>the</b>."],
    steps: ["Đếm âm tiết. 1 âm tiết → -er/-est (big → bigger: nhân đôi phụ âm cuối).", "2 âm tiết tận cùng -y → -ier/-iest (happy → happier).", "Từ 2 âm tiết trở lên còn lại → more/most.", "Bất quy tắc: good → better → best; bad → worse → worst; far → further; many/much → more → most.", "So sánh nhất: the + … + in/of (the tallest in the class)."],
    pairs: [
      { a: ["He is taller than me.", "Anh ấy cao hơn tôi."], b: ["He is the tallest in the class.", "Anh ấy cao nhất lớp."], why: "Hơn: -er + than; nhất: the + -est." },
      { a: ["This is much more expensive.", "Cái này đắt hơn nhiều."], b: ["This is very more expensive. ✘", "(sai)"], why: "Nhấn mạnh so sánh hơn dùng much/far/a lot, không dùng very." }
    ],
    errs: [
      ["more better", "better", "Better đã là dạng so sánh hơn."],
      ["more cheaper", "cheaper", "Không dùng cả more và -er."],
      ["the most tallest", "the tallest", "Không dùng cả most và -est."],
      ["She is beautifuller than her sister.", "She is more beautiful than her sister.", "Tính từ dài → more."],
      ["The more you practise, the best you get.", "The more you practise, the better you get.", "Cấu trúc càng… càng: the + so sánh hơn ở cả hai vế."]
    ],
    ielts: { x: "Writing Task 1 rất cần so sánh, nhất là khi kèm từ chỉ mức độ.", ex: [["Coffee consumption was significantly higher than tea consumption.", "Lượng tiêu thụ cà phê cao hơn hẳn trà."], ["Spending on food was twice as much as spending on transport.", "Chi tiêu cho ăn uống gấp đôi chi cho đi lại."]] },
    memo: "Ngắn thì thêm đuôi, dài thì thêm more, không bao giờ dùng cả hai.",
    quiz: [
      { q: "This test is ___ than the last one.", o: ["more easy", "easier", "easiest"], a: 1, why: "Easy là 2 âm tiết tận cùng -y → easier." },
      { q: "She is ___ student in the class.", o: ["the most intelligent", "most intelligent", "the more intelligent"], a: 0, why: "So sánh nhất của tính từ dài: the most." },
      { q: "His English is ___ than mine.", o: ["gooder", "better", "more good"], a: 1, why: "Good → better (bất quy tắc)." }
    ]
  },

  "gm-prepositions": {
    core: "Giới từ chỉ quan hệ về không gian, thời gian và phương hướng. Bộ ba in – on – at đi <b>từ rộng đến hẹp</b>: <b>in</b> cho khoảng lớn (năm, tháng, thành phố), <b>on</b> cho bề mặt hoặc ngày, <b>at</b> cho một điểm cụ thể (giờ, địa điểm chính xác).",
    vn: ["Tiếng Việt dùng “ở, vào, trên, trong” khá linh hoạt và hay lược bỏ. Tiếng Anh thì bắt buộc phải có, và có nhiều cụm cố định: interested <b>in</b>, good <b>at</b>, depend <b>on</b>, married <b>to</b>.", "Người Việt hay dịch “vào” thành into: “I go into school” → I go <b>to</b> school."],
    steps: ["Thời gian: giờ → <b>at</b>; ngày, thứ → <b>on</b>; tháng, năm, mùa, buổi → <b>in</b> (in the morning, riêng at night).", "Nơi chốn: một điểm → at (at the bus stop); bề mặt, đường phố → on; không gian bao quanh, thành phố, quốc gia → in.", "Không dùng giới từ trước next, last, this, every: next Monday, last year.", "Cụm tính từ/động từ + giới từ → học thuộc theo cụm."],
    pairs: [
      { a: ["in the car", "trong ô tô"], b: ["on the bus", "trên xe buýt"], why: "Xe nhỏ ngồi gọn bên trong → in; phương tiện công cộng có thể đứng, đi lại → on." },
      { a: ["at the end of the film", "ở đoạn cuối phim"], b: ["In the end, we agreed.", "Cuối cùng thì chúng tôi đồng ý."], why: "at the end = ở điểm cuối; in the end = rốt cuộc." }
    ],
    errs: [
      ["on 2020", "in 2020", "Năm → in."],
      ["in Monday", "on Monday", "Thứ → on."],
      ["at the morning", "in the morning", "Buổi trong ngày → in."],
      ["I met him on last week.", "I met him last week.", "Không dùng giới từ trước last."],
      ["It depends of the weather.", "It depends on the weather.", "Depend on là cụm cố định."]
    ],
    ielts: { x: "Writing Task 1: giới từ quyết định nghĩa của con số.", ex: [["The price increased by 10%.", "Giá tăng thêm 10%."], ["The price increased to 50 dollars.", "Giá tăng lên mức 50 đô."]] },
    memo: "Tam giác ngược: IN (rộng) → ON → AT (một điểm).",
    quiz: [
      { q: "I was born ___ 1999.", o: ["on", "in", "at"], a: 1, why: "Năm → in." },
      { q: "See you ___ Friday.", o: ["in", "on", "at"], a: 1, why: "Thứ → on." },
      { q: "The price rose ___ 10% (tăng thêm 10%).", o: ["by", "to", "of"], a: 0, why: "Tăng thêm một lượng → by." }
    ]
  },
  "gm-phrasal": {
    core: "Cụm động từ = <b>động từ + tiểu từ</b> (up, out, off…) hoạt động như <b>một động từ mới</b>. Tiểu từ không phải thứ trang trí: nó <b>đổi nghĩa</b> của động từ (give = đưa → <b>give up</b> = từ bỏ). Hai câu hỏi phải trả lời mỗi khi gặp một cụm: <b>nghĩa là gì</b> và <b>tân ngữ đứng ở đâu</b>.",
    vn: [
      "Tiếng Việt cũng có “động từ + từ chỉ hướng”: <b>đứng lên, ngồi xuống, đi ra, mang về</b>. Nghĩa đen của up/down/out/back giống hệt vậy, hãy dùng điều này để nhớ.",
      "Nhưng tiếng Việt <b>không có nghĩa thành ngữ</b> kiểu <i>put up with</i> (chịu đựng) hay <i>take after</i> (giống). Với những cụm này, đừng dịch từng chữ mà học như một từ mới.",
      "Tiếng Việt không có quy tắc “đại từ phải đứng giữa”. Người Việt hay nói ✘ <i>turn off it</i> vì dịch thẳng “tắt nó đi”. Tiếng Anh bắt buộc <b>turn it off</b>.",
      "Tiếng Việt dùng một từ cho nhiều tình huống (“hủy”, “hoãn”), tiếng Anh phân biệt rõ: <b>call off</b> = hủy hẳn, <b>put off</b> = lùi lại sau."
    ],
    steps: [
      "Có hướng chuyển động thật không (lên, xuống, ra, vào)? Có → <b>nghĩa đen</b>, đoán ngay.",
      "Không → xét <b>nghĩa của tiểu từ</b>: up = trọn vẹn/tăng, down = giảm/ghi lại, out = hết/tìm ra, off = tắt/hủy/rời đi, on = tiếp tục, back = trả lại/đáp lại.",
      "Vẫn không đoán được → <b>nghĩa thành ngữ</b>: tra từ điển, học kèm một câu ví dụ.",
      "Tân ngữ là <b>đại từ</b> (it, them, him)? Nếu cụm tách được → đặt <b>giữa</b>: turn <b>it</b> off.",
      "Cụm có giới từ (look after, run into) hoặc 3 thành phần (put up with) → <b>không tách</b>, tân ngữ luôn đứng cuối.",
      "Viết trang trọng (IELTS Writing, thư công việc)? Cân nhắc đổi sang động từ đơn: call off → cancel, find out → discover."
    ],
    pairs: [
      { a: ["The concert was called off.", "Buổi hòa nhạc bị hủy (không diễn ra nữa)."], b: ["The concert was put off until May.", "Buổi hòa nhạc bị hoãn đến tháng Năm."], why: "<b>call off</b> = hủy hẳn; <b>put off</b> = lùi sang thời điểm khác." },
      { a: ["She turned up late.", "Cô ấy đến muộn."], b: ["She turned down the job.", "Cô ấy từ chối công việc."], why: "Cùng động từ turn: <b>up</b> = xuất hiện, <b>down</b> = từ chối. Tiểu từ quyết định nghĩa." },
      { a: ["Turn it off.", "Tắt nó đi."], b: ["✘ Turn off it.", "Sai: đại từ đứng sau tiểu từ."], why: "Đại từ phải đứng <b>giữa</b> động từ và tiểu từ trong cụm tách được." },
      { a: ["I'm looking for my keys.", "Mình đang tìm chìa khóa."], b: ["Can you look after my keys?", "Bạn giữ hộ mình chìa khóa nhé?"], why: "<b>look for</b> = tìm; <b>look after</b> = trông nom, giữ hộ." }
    ],
    errs: [
      ["Please pick up me at 6.", "Please pick me up at 6.", "Đại từ me đứng giữa pick và up."],
      ["I can't put up this noise.", "I can't put up with this noise.", "Cụm ba thành phần: thiếu <b>with</b> là sai nghĩa (put up = treo, dựng)."],
      ["I look forward to see you.", "I look forward to seeing you.", "<b>to</b> ở đây là giới từ → V-ing."],
      ["My car was broken down.", "My car broke down.", "break down (máy hỏng) là nội động từ, không có bị động."],
      ["She looks her son after.", "She looks after her son.", "look after không tách được."]
    ],
    ielts: {
      x: "<b>Speaking</b>: dùng cụm động từ tự nhiên giúp tăng điểm Lexical Resource, nhất là khi kể chuyện (<i>grew up, took up, came across, ended up</i>). <b>Writing Task 2</b>: ưu tiên cụm trung tính (<i>carry out, set up, cut down on, bring about</i>) hoặc động từ đơn trang trọng; tránh cụm quá thân mật (<i>rip off, hang out</i>).",
      ex: [
        ["I grew up in a small town, so I took up fishing as a kid.", "Tôi lớn lên ở một thị trấn nhỏ nên từ nhỏ đã thích câu cá. (Speaking Part 1)"],
        ["Governments should set up more programmes to help people cut down on sugar.", "Chính phủ nên lập thêm chương trình giúp người dân giảm đường. (Writing)"],
        ["Technology has brought about major changes in the workplace.", "Công nghệ đã mang lại những thay đổi lớn ở nơi làm việc. (Writing)"]
      ]
    },
    memo: "Đại từ ngồi giữa: turn IT off, pick ME up, put THEM away. Giới từ thì không cho ngồi giữa: look after HIM.",
    quiz: [
      { q: "These shoes are too small. I'll take ___.", o: ["off them", "them off", "them of"], a: 1, why: "Đại từ them đứng giữa: take them off." },
      { q: "The match was ___ because of the storm (không đá nữa).", o: ["called off", "put off", "turned off"], a: 0, why: "Hủy hẳn → call off. (put off = hoãn)" },
      { q: "She ___ her grandmother: same eyes, same smile.", o: ["looks after", "takes after", "takes up"], a: 1, why: "take after = giống người lớn trong nhà." }
    ]
  }
});
