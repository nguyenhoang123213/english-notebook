/* gm-passive.js (v113): chủ điểm Câu bị động: phần Hiểu sâu + bài tập đủ các dạng.
   Lý thuyết nằm ở pack_grammar_passive_lentrinh.json. Cần gmx2.js (window.GX).
   Câu bài tập viết mới, không lặp ví dụ của phần lý thuyết. */
(function () {
  window.GDEEP = window.GDEEP || {};
  window.GDEEP['gm-passive'] = {
    core: "Câu bị động = <b>đưa người / vật nhận hành động lên làm chủ ngữ</b>. Động từ luôn gồm hai phần: <b>be</b> (cho biết thì) và <b>VP2</b> (cho biết hành động gì, không bao giờ đổi). Muốn đổi thì, chỉ cần đổi be.",
    memo: "<b>Đảo – Be – By.</b> Đảo tân ngữ lên đầu, chia be theo thì câu gốc rồi thêm VP2, đưa người làm xuống sau by (hoặc bỏ). Tiếp diễn có <b>being</b>, hoàn thành có <b>been</b>, sau will / can / to là <b>be</b>.",
    vn: [
      "Tiếng Việt có “được” (tốt) và “bị” (xấu), tiếng Anh chỉ có một dạng <b>be + VP2</b> cho cả hai: <i>She <b>was praised</b></i> (được khen), <i>She <b>was punished</b></i> (bị phạt).",
      "Tiếng Việt hay nói “Ngôi nhà này xây năm 1990” không có “được”. Tiếng Anh bắt buộc dùng bị động vì nhà không tự xây: ✘ <i>This house built in 1990</i> → ✔ <i>This house <b>was built</b> in 1990.</i>",
      "“Bị xảy ra”, “bị biến mất” làm nhiều bạn viết ✘ <i>was happened, was disappeared</i>. Hai động từ này không có tân ngữ nên chỉ có dạng chủ động: ✔ <i>It <b>happened</b>.</i>",
      "“Tôi đi cắt tóc” thật ra là thợ cắt cho mình: ✘ <i>I cut my hair at the salon</i> → ✔ <i>I <b>had my hair cut</b> at the salon.</i>",
      "“Cắt bằng dao” và “cắt bởi đầu bếp” đều là quan hệ với hành động, nhưng tiếng Anh tách rõ: dụng cụ dùng <b>with</b> a knife, người làm dùng <b>by</b> the chef."
    ],
    steps: [
      "Chủ ngữ <b>tự làm</b> hay <b>nhận</b> hành động? Nhận → bị động.",
      "Động từ có tân ngữ không? happen, arrive, die, disappear… không có → không dùng bị động.",
      "Tìm dấu hiệu thời gian để chọn thì, rồi chia <b>be</b> theo thì đó và theo chủ ngữ mới (số ít hay số nhiều).",
      "Thêm <b>VP2</b> (cột 3). Kiểm tra động từ bất quy tắc.",
      "Có cần nói ai làm không? Cần → <b>by</b>. Là dụng cụ, nguyên liệu → <b>with</b>. Không cần → bỏ.",
      "Người khác làm giúp mình → <b>have / get + vật + VP2</b>. “Cần được làm” → <b>need + V-ing</b>."
    ],
    pairs: [
      { a: ["The chef cooked the fish.", "Đầu bếp nấu món cá. (cá là món ăn)"], b: ["The fish was cooked by the chef.", "Món cá được đầu bếp nấu."], why: "Cùng một việc. Câu đầu nói về <b>đầu bếp</b>, câu sau nói về <b>món cá</b>." },
      { a: ["The road is repaired every year.", "Con đường được sửa hằng năm."], b: ["The road is being repaired.", "Con đường đang được sửa."], why: "Thêm <b>being</b> thì hành động đang diễn ra ngay lúc này." },
      { a: ["The window was broken by a boy.", "Cửa sổ bị một cậu bé làm vỡ."], b: ["The window was broken with a stone.", "Cửa sổ bị làm vỡ bằng một hòn đá."], why: "<b>by</b> + người làm, <b>with</b> + đồ vật được dùng." },
      { a: ["He painted his room.", "Anh ấy tự sơn phòng."], b: ["He had his room painted.", "Anh ấy thuê người sơn phòng."], why: "<b>have + vật + VP2</b>: người khác làm giúp." },
      { a: ["I need to iron this shirt.", "Tôi cần là cái áo này."], b: ["This shirt needs ironing.", "Cái áo này cần được là."], why: "Chủ ngữ là người → need <b>to V</b>. Chủ ngữ là vật nhận hành động → need <b>V-ing</b>." }
    ],
    errs: [
      ["This photo was took in Hue.", "This photo was taken in Hue.", "Sau be phải là <b>VP2</b> (taken), không phải V2 (took)."],
      ["The letters was sent yesterday.", "The letters were sent yesterday.", "Chủ ngữ mới là letters (số nhiều) → <b>were</b>."],
      ["English speaks in many countries.", "English is spoken in many countries.", "Tiếng Anh không tự nói → bị động: <b>is spoken</b>."],
      ["The accident was happened at noon.", "The accident happened at noon.", "happen không có tân ngữ → không có dạng bị động."],
      ["The cake is making now.", "The cake is being made now.", "Đang được làm → <b>is being + VP2</b>."],
      ["The work must finished today.", "The work must be finished today.", "Sau must phải có <b>be</b> + VP2."],
      ["The bread was cut by a knife.", "The bread was cut with a knife.", "Dụng cụ → <b>with</b>."],
      ["I had cut my hair at the barber’s.", "I had my hair cut at the barber’s.", "Thứ tự: have + <b>vật</b> + VP2."]
    ],
    quiz: [
      { q: "The rubbish ___ every morning.", o: ["collects", "is collected", "is collecting", "collected"], a: 1, why: "Rác được thu gom, thói quen hằng ngày → hiện tại đơn bị động: <b>is collected</b>." },
      { q: "Wait a moment. Your coffee ___.", o: ["is being made", "is making", "has making", "is made by"], a: 0, why: "Đang được pha → <b>is being made</b>." },
      { q: "The tickets ___ already been sold.", o: ["are", "were", "have", "has"], a: 2, why: "tickets số nhiều + already been → <b>have</b> been sold." },
      { q: "The hole was dug ___ a spade.", o: ["by", "with", "of", "from"], a: 1, why: "a spade (cái xẻng) là dụng cụ → <b>with</b>." },
      { q: "She is going to ___ tomorrow.", o: ["have her car fixed", "have fixed her car by", "have her car fix", "has her car fixed"], a: 0, why: "have + <b>vật + VP2</b>: nhờ người sửa xe." }
    ]
  };

  var G = window.GX; if (!G) return;
  var S = G.S, mcq = G.mcq, short = G.short, dict = G.dict, match = G.match;
  function fill(q, a, exp, op) { var o = G.fill(q, [].concat(a), exp); o.op = op; return o; }
  function fx(pre, bad, post, a, exp, op) { var o = G.fx(pre, bad, post, [].concat(a), exp); o.op = [bad].concat(op); return o; }
  function cz(tx, bl, exp, q) { var o = G.cz(tx, bl.map(function (b) { return [[].concat(b[0]), b[1]]; }), exp, q); o.b.forEach(function (b, j) { b.op = bl[j][2]; }); return o; }
  function rew(s, kw, a, exp) { return G.rew(s, kw, [].concat(a), exp); }
  function order(s, vi, exp) { return { t: 'order', q: 'Sắp xếp các từ thành câu hoàn chỉnh:', a: [].concat(s), vi: vi, exp: exp }; }
  function rd(passage, q, o, a, exp) { var m = mcq(q, o, a, exp); m.ctx = passage; m.rd = true; return m; }

  var P1 = 'Every year, millions of old phones are thrown away. In our city, however, many of them are given a second life. Old phones are collected from schools and offices and taken to a small factory by the river. There, they are sorted by hand. Phones that still work are cleaned, repaired and sold at low prices. The others are taken apart with special tools. Gold and copper are removed from them and sent to jewellery makers. Last year, more than 40,000 phones were recycled this way, and enough gold was found to make 300 rings. A second factory is being built this year, and it will be opened in October.';
  var P2 = 'The old theatre on King Street is said to be the most beautiful building in our town. It was designed by a young architect called Rose Hill and was opened in 1911. During the war, the building was used as a hospital, and the stage was covered with beds. In 1968 the roof was badly damaged by fire, and the theatre was closed for ten years. It is believed that the fire was started by a cigarette. The town finally had the roof rebuilt in 1978. Today the theatre needs painting, and some of the seats should be replaced, but tickets are always sold out. A new café is going to be added next spring.';

  G.add('gm-passive', [
    /* ================= CHIA ĐỘNG TỪ ================= */
    S('Chia động từ: hiện tại đơn và quá khứ đơn bị động', 1, 'Chia động từ trong ngoặc ở thể bị động, hiện tại đơn hoặc quá khứ đơn.', [
      fill('Rice ____ (grow) in the Mekong Delta.', 'is grown', 'Lúa <b>được trồng</b>, sự thật chung → hiện tại đơn. Rice không đếm được nên dùng is. grow → <b>grown</b>.', ['grows', 'is grew', 'are grown']),
      fill('These shoes ____ (make) in Italy.', 'are made', 'These shoes là số nhiều → <b>are</b> + VP2: made.', ['is made', 'are making', 'make']),
      fill('The telephone ____ (invent) in the 19th century.', 'was invented', 'in the 19th century là quá khứ → <b>was</b> + VP2.', ['is invented', 'invented', 'was inventing']),
      fill('Two windows ____ (break) in the storm last night.', 'were broken', 'last night → quá khứ đơn. Two windows số nhiều → <b>were</b>. break → broken.', ['was broken', 'were broke', 'are broken']),
      fill('Breakfast ____ (serve) from 6 to 9 every day.', 'is served', 'every day → hiện tại đơn. Bữa sáng <b>được phục vụ</b> → is served.', ['serves', 'was served', 'is serving']),
      fill('The dog ____ (not / feed) yesterday.', ['wasn’t fed', 'was not fed'], 'yesterday → was. Phủ định thêm not. feed → <b>fed</b>.', ['didn’t fed', 'isn’t fed', 'wasn’t feeded']),
      fill('Letters ____ (deliver) twice a week on this island.', 'are delivered', 'twice a week là thói quen → hiện tại đơn, Letters số nhiều → <b>are</b>.', ['is delivered', 'deliver', 'were deliver']),
      fill('The treasure ____ (hide) under a tree 200 years ago.', 'was hidden', '200 years ago → was. hide → <b>hidden</b>.', ['was hid', 'is hidden', 'hid'])
    ]),
    S('Chia động từ: tiếp diễn và hoàn thành bị động', 2, 'Chia động từ trong ngoặc ở thể bị động. Để ý dấu hiệu thời gian.', [
      fill('Please use the stairs. The lift ____ (repair) at the moment.', 'is being repaired', 'at the moment → đang được sửa: is <b>being</b> + VP2.', ['is repairing', 'is repaired', 'has being repaired']),
      fill('Three new schools ____ (build) since 2020.', 'have been built', 'since 2020 → hiện tại hoàn thành: have <b>been</b> + VP2. Three schools số nhiều → have.', ['has been built', 'were built', 'have built']),
      fill('When I got there, my room ____ (clean), so I waited outside.', 'was being cleaned', 'Lúc tôi đến thì phòng <b>đang được dọn</b> → was being + VP2.', ['was cleaning', 'has been cleaned', 'is being cleaned']),
      fill('The shop was empty because everything ____ (sell).', 'had been sold', 'Bán hết <b>trước</b> lúc cửa hàng trống → quá khứ hoàn thành: had been sold.', ['has been sold', 'had sold', 'was selling']),
      fill('Your parcel ____ (just / deliver).', 'has just been delivered', 'just → hiện tại hoàn thành. just đứng giữa has và been.', ['has just delivered', 'is just delivered', 'has just being delivered']),
      fill('Hurry up! The gates ____ (close).', 'are being closed', 'Hurry up! → việc đang xảy ra. gates số nhiều → <b>are being</b> closed.', ['are closing by', 'have being closed', 'is being closed']),
      fill('The bill ____ (not / pay) yet.', ['hasn’t been paid', 'has not been paid'], 'yet → hiện tại hoàn thành phủ định: hasn’t been + <b>paid</b>.', ['isn’t being paid', 'hasn’t paid', 'wasn’t been paid']),
      fill('The suspect ____ (question) by the police when his lawyer arrived.', 'was being questioned', 'Đang bị thẩm vấn thì luật sư đến → was being + VP2.', ['was questioning', 'has been questioned', 'had questioned'])
    ]),
    S('Chia động từ: tương lai và động từ khuyết thiếu bị động', 2, 'Chia động từ trong ngoặc ở thể bị động.', [
      fill('The results will ____ (announce) on Friday.', 'be announced', 'Sau will là <b>be + VP2</b>.', ['announce', 'been announced', 'being announced']),
      fill('Medicine must ____ (keep) away from children.', 'be kept', 'must + <b>be + VP2</b>. keep → kept.', ['keep', 'been kept', 'is kept']),
      fill('The meeting is going to ____ (hold) online.', 'be held', 'be going to + <b>be + VP2</b>. hold → held.', ['hold', 'being held', 'held']),
      fill('This form can ____ (fill) in at home.', 'be filled', 'can + <b>be + VP2</b>: có thể được điền.', ['fill', 'been filled', 'is filled']),
      fill('You should ____ (tell) about the change last week.', 'have been told', 'last week là quá khứ → should <b>have been</b> + VP2: đáng lẽ đã phải được báo.', ['be told', 'have told', 'been told']),
      fill('The new road will ____ (finish) by next June.', 'have been finished', 'by next June → tương lai hoàn thành: will <b>have been</b> + VP2.', ['have finished', 'being finished', 'has been finished']),
      fill('Dogs may not ____ (bring) into the museum.', 'be brought', 'may not + <b>be + VP2</b>. bring → brought.', ['bring', 'been brought', 'being brought']),
      fill('The keys could ____ (leave) in the taxi yesterday.', 'have been left', 'Đoán về việc hôm qua → could <b>have been</b> + VP2: có thể đã bị bỏ quên.', ['be leaving', 'have left', 'been left'])
    ]),
    S('Chia động từ: to be VP2 hay being VP2', 3, 'Điền to be + VP2 hoặc being + VP2.', [
      fill('Nobody likes ____ (laugh) at.', ['being laughed', 'to be laughed'], 'like + V-ing hoặc to V đều được. Bị cười → <b>being laughed</b> at.', ['laughing', 'be laughed', 'to laugh']),
      fill('The children want ____ (take) to the beach.', 'to be taken', 'want + to V → bị động là <b>to be + VP2</b>. take → taken.', ['being taken', 'to take', 'be taken']),
      fill('He left the room without ____ (see).', 'being seen', 'Sau giới từ without là V-ing → bị động: <b>being + VP2</b>.', ['to be seen', 'be seen', 'seeing']),
      fill('She hopes ____ (choose) for the national team.', 'to be chosen', 'hope + to V → <b>to be chosen</b>.', ['being chosen', 'to choose', 'be chosen']),
      fill('I’m tired of ____ (treat) like a child.', 'being treated', 'tired of + V-ing → <b>being treated</b>.', ['to be treated', 'treating', 'be treated']),
      fill('These files need ____ (send) today.', 'to be sent', 'need + <b>to be + VP2</b>. Có thể nói need sending.', ['being sent', 'to send', 'be sent']),
      fill('The cat enjoys ____ (brush).', 'being brushed', 'enjoy + V-ing → <b>being brushed</b> (được chải lông).', ['to be brushed', 'brushing', 'be brushed']),
      fill('We expect ____ (pay) at the end of the month.', 'to be paid', 'expect + to V → <b>to be paid</b>.', ['being paid', 'to pay', 'be paid'])
    ]),
    S('Chia động từ: VP2 của động từ bất quy tắc', 1, 'Điền dạng VP2 (cột 3) của động từ trong ngoặc.', [
      fill('The song was ____ (sing) in three languages.', 'sung', 'sing – sang – <b>sung</b>.', ['sang', 'singed', 'song']),
      fill('My wallet has been ____ (steal).', 'stolen', 'steal – stole – <b>stolen</b>.', ['stole', 'stealed', 'steal']),
      fill('The poem was ____ (write) by a ten-year-old girl.', 'written', 'write – wrote – <b>written</b>.', ['wrote', 'writed', 'writen']),
      fill('The river is ____ (freeze) in winter.', 'frozen', 'freeze – froze – <b>frozen</b>.', ['froze', 'freezed', 'freezing']),
      fill('Dinner was ____ (eat) in silence.', 'eaten', 'eat – ate – <b>eaten</b>.', ['ate', 'eated', 'eat']),
      fill('The tent was ____ (blow) away by the wind.', 'blown', 'blow – blew – <b>blown</b>.', ['blew', 'blowed', 'blow']),
      fill('The team was ____ (lead) by a woman.', 'led', 'lead – led – <b>led</b>. Đọc là /led/.', ['lead', 'leaded', 'laid']),
      fill('A big hole was ____ (dig) in the garden.', 'dug', 'dig – dug – <b>dug</b>.', ['digged', 'dag', 'dig']),
      fill('The dress was ____ (wear) by a famous singer.', 'worn', 'wear – wore – <b>worn</b>.', ['wore', 'weared', 'warn']),
      fill('The table was ____ (lay) for six people.', 'laid', 'lay – laid – <b>laid</b> (bày bàn ăn). Đừng nhầm với lie – lay – lain.', ['lain', 'layed', 'lay'])
    ]),

    /* ================= ĐIỀN TỪ ================= */
    S('Điền by hay with', 1, 'Điền by hoặc with vào chỗ trống.', [
      fill('The kitten was rescued ____ a firefighter.', 'by', 'Lính cứu hỏa là <b>người làm</b> → by.', ['with', 'from', 'of']),
      fill('The bottle was opened ____ a coin.', 'with', 'Đồng xu là <b>vật được dùng</b> để mở → with.', ['by', 'from', 'of']),
      fill('The village was destroyed ____ an earthquake.', 'by', 'Động đất <b>tự gây ra</b> việc phá hủy, không ai dùng nó → by.', ['with', 'of', 'for']),
      fill('The jar was filled ____ honey.', 'with', 'be filled <b>with</b>: được đổ đầy thứ gì.', ['by', 'of', 'from']),
      fill('This portrait was drawn ____ charcoal.', 'with', 'Than chì là nguyên liệu, dụng cụ vẽ → <b>with</b>.', ['by', 'from', 'to']),
      fill('The play was written ____ a group of students.', 'by', 'Nhóm học sinh là <b>người viết</b> → by.', ['with', 'from', 'of']),
      fill('The boy was bitten ____ a spider.', 'by', 'Con nhện là <b>con vật làm</b> hành động cắn → by.', ['with', 'from', 'to']),
      fill('The onions were chopped ____ a sharp knife.', 'with', 'Con dao là <b>dụng cụ</b> → with.', ['by', 'of', 'from'])
    ]),
    S('Điền be, being hay been', 2, 'Điền be, being hoặc been để hoàn thành câu.', [
      fill('The kitchen is ____ painted this week.', 'being', 'is + ___ + VP2, đang diễn ra trong tuần này → <b>being</b>.', ['be', 'been', 'to be']),
      fill('All the seats have ____ taken.', 'been', 'Sau have → <b>been</b> (hoàn thành).', ['be', 'being', 'were']),
      fill('The baby should ____ woken at seven.', 'be', 'Sau should → <b>be</b>.', ['been', 'being', 'is']),
      fill('We were ____ followed by a black car.', 'being', 'were + ___ + VP2 → <b>being</b>: đang bị theo dõi.', ['be', 'been', 'to be']),
      fill('Nothing had ____ stolen from the house.', 'been', 'Sau had → <b>been</b>.', ['be', 'being', 'was']),
      fill('The prize will ____ given to the best cook.', 'be', 'Sau will → <b>be</b>.', ['been', 'being', 'is']),
      fill('She hates ____ told what to do.', 'being', 'hate + V-ing → <b>being</b> told.', ['be', 'been', 'is']),
      fill('The door must have ____ left open.', 'been', 'must have + <b>been</b> + VP2: chắc hẳn đã bị để mở.', ['be', 'being', 'to be'])
    ]),
    S('Điền to hay for trong câu có hai tân ngữ', 2, 'Vật được đưa lên làm chủ ngữ. Điền to hoặc for trước người nhận.', [
      fill('The car keys were given ____ the new owner.', 'to', 'give sth <b>to</b> Sb.', ['for', 'by', 'with']),
      fill('A special meal was cooked ____ the guests.', 'for', 'cook sth <b>for</b> Sb: nấu cho ai.', ['to', 'at', 'with']),
      fill('The photos were shown ____ the police.', 'to', 'show sth <b>to</b> Sb.', ['for', 'with', 'at']),
      fill('A new coat was bought ____ the little boy.', 'for', 'buy sth <b>for</b> Sb: mua cho ai.', ['to', 'by', 'at']),
      fill('An invitation was sent ____ every family.', 'to', 'send sth <b>to</b> Sb.', ['for', 'by', 'with']),
      fill('A wooden bed was made ____ the dog.', 'for', 'make sth <b>for</b> Sb: làm cho ai.', ['to', 'of', 'at']),
      fill('Money was lent ____ small businesses.', 'to', 'lend sth <b>to</b> Sb: cho ai vay.', ['for', 'by', 'from'])
    ]),

    /* ================= ĐOẠN VĂN ================= */
    S('Đọc và điền: chocolate được làm như thế nào', 2, 'Đoạn văn miêu tả một quy trình. Chọn dạng đúng cho từng chỗ trống.', [
      cz('Chocolate comes from the seeds of the cacao tree. The fruit {1} from the trees by hand and {2} open. The seeds {3} out and covered with banana leaves for about a week. During this time their taste {4} stronger. They are then dried in the sun and {5} to factories in bags. At the factory the seeds are roasted and {6} into a thick paste. Sugar and milk can {7} at this stage. Finally, the warm chocolate is poured into moulds, cooled and {8} in paper.', [
        ['is cut', 'Quả <b>được cắt</b> xuống bằng tay, các bước của quy trình dùng hiện tại đơn bị động. The fruit số ít → is.', ['cuts', 'are cut', 'is cutting']],
        ['split', 'is cut … and (is) <b>split</b>: hai động từ bị động nối bằng and thì không cần nhắc lại is. split – split – split (bổ ra).', ['splitting', 'splits', 'to split']],
        ['are taken', 'seeds số nhiều → <b>are</b> + taken.', ['is taken', 'take', 'are took']],
        ['becomes', 'Vị <b>tự trở nên</b> đậm hơn, đây là quá trình tự nhiên nên dùng <b>chủ động</b>. become không có dạng bị động.', ['is become', 'is becoming by', 'are become']],
        ['sent', 'are dried … and (are) <b>sent</b>: được gửi đi.', ['sending', 'send', 'to send']],
        ['ground', 'are roasted and (are) <b>ground</b>: grind – ground – ground (xay).', ['grinded', 'grinding', 'grind']],
        ['be added', 'can + <b>be + VP2</b>.', ['add', 'been added', 'being added']],
        ['wrapped', 'is poured, (is) cooled and (is) <b>wrapped</b>: được gói lại.', ['wrap', 'wrapping', 'wraps']]
      ], 'Bài kiểu này giống IELTS Writing Task 1 (Process): các bước do người làm dùng bị động, thay đổi tự nhiên dùng chủ động.')
    ]),
    S('Đọc và điền: bản tin buổi sáng', 3, 'Mỗi tin dùng một thì khác nhau. Chọn dạng đúng cho từng chỗ trống.', [
      cz('Good morning. Here is the news. A famous painting {1} from the City Museum last night. The guard said the alarm {2} off before the thieves came in. Two men {3} by the police at this moment. In other news, Green Park {4} since Monday because of the floods. Visitors {5} to stay away until next week. The new airport {6} by the Queen next month. And finally, a parrot that {7} last year has been found. Its owner says it needs {8}!', [
        ['was stolen', 'last night → quá khứ đơn. Bức tranh <b>bị lấy trộm</b> → was stolen.', ['stole', 'has been stolen', 'was stole']],
        ['had been turned', 'Chuông <b>đã bị tắt trước</b> khi trộm vào → had been + VP2.', ['has been turned', 'had turned', 'is turned']],
        ['are being questioned', 'at this moment → are <b>being</b> + VP2.', ['are questioning', 'were questioned', 'have questioned']],
        ['has been closed', 'since Monday → has <b>been</b> + VP2.', ['is being closed', 'was closed', 'has closed']],
        ['are advised', 'Du khách <b>được khuyên</b> → bị động: are advised.', ['advise', 'are advising', 'is advised']],
        ['will be opened', 'next month + by the Queen → <b>will be</b> + VP2.', ['will open', 'was opened', 'will been opened']],
        ['disappeared', 'disappear không có tân ngữ → chỉ dùng <b>chủ động</b>.', ['was disappeared', 'is disappeared', 'has been disappeared']],
        ['feeding', 'need + <b>V-ing</b> = cần được cho ăn.', ['to feed', 'fed', 'be fed']]
      ], 'Tìm dấu hiệu thời gian trong từng câu trước, sau đó mới chọn dạng của be.')
    ]),

    /* ================= CHỌN ĐÁP ÁN ================= */
    S('Chọn đáp án: chủ động hay bị động', 1, 'Tự hỏi: chủ ngữ làm hay nhận hành động?', [
      mcq('The postman ___ our letters at eight.', ['brings', 'is brought', 'brought by', 'are brought'], 0, 'Người đưa thư <b>tự mang</b> thư → chủ động.'),
      mcq('Spanish ___ in Mexico.', ['speaks', 'is spoken', 'is speaking', 'spoke'], 1, 'Tiếng Tây Ban Nha <b>được nói</b> → bị động.'),
      mcq('The bus ___ ten minutes late.', ['was arrived', 'arrived', 'is arrived', 'was arriving by'], 1, 'arrive không có tân ngữ → <b>không có bị động</b>.'),
      mcq('The thief ___ over the wall and ran away.', ['was climbed', 'climbed', 'is climbed', 'has been climbed'], 1, 'Tên trộm <b>tự trèo</b> → chủ động.'),
      mcq('My phone ___ in the sea last summer.', ['was dropped', 'dropped by', 'is dropping', 'drops'], 0, 'Điện thoại <b>bị đánh rơi</b> → was dropped.'),
      mcq('A strange thing ___ to me this morning.', ['was happened', 'is happened', 'happened', 'has been happened'], 2, 'happen luôn ở <b>chủ động</b>.'),
      mcq('The students ___ a prize for their project.', ['gave', 'were given', 'were giving', 'have given by'], 1, 'Học sinh <b>nhận</b> giải → were given.'),
      mcq('Leaves ___ from the trees in autumn.', ['are fallen', 'fall', 'are falling by', 'were fallen'], 1, 'Lá tự rụng, quá trình tự nhiên → <b>chủ động</b>: fall.')
    ]),
    S('Chọn đáp án: đúng thì của câu bị động', 2, 'Chọn đáp án đúng. Tìm dấu hiệu thời gian trong câu.', [
      mcq('This castle ___ in 1450.', ['is built', 'was built', 'has been built', 'had built'], 1, 'in 1450 → quá khứ đơn: <b>was built</b>.'),
      mcq('Be quiet! The exam ___ in this room.', ['is being held', 'is holding', 'has held', 'was held'], 0, 'Be quiet! → đang diễn ra: <b>is being held</b>.'),
      mcq('So far, 500 trees ___ by volunteers.', ['were planted', 'are planted', 'have been planted', 'have planted'], 2, 'So far (đến nay) → <b>have been planted</b>.'),
      mcq('The museum ___ by thousands of people every year.', ['is visited', 'visits', 'is being visited', 'was visiting'], 0, 'every year → hiện tại đơn: <b>is visited</b>.'),
      mcq('By the time we came, all the food ___.', ['has been eaten', 'had been eaten', 'is eaten', 'had eaten'], 1, 'Ăn hết <b>trước</b> khi chúng tôi đến → had been eaten.'),
      mcq('Tomorrow the winners ___ to dinner with the mayor.', ['are inviting', 'will be invited', 'have been invited', 'were invited'], 1, 'Tomorrow → <b>will be invited</b>.'),
      mcq('While the car ___, I had a cup of tea.', ['was being washed', 'was washing', 'is being washed', 'has been washed'], 0, 'While + quá khứ, xe <b>đang được rửa</b> → was being washed.'),
      mcq('This door ___ be locked at night.', ['must', 'has', 'is', 'does'], 0, '___ + <b>be + VP2</b> → cần động từ khuyết thiếu: must.')
    ]),
    S('Chọn đáp án: câu hỏi và phủ định bị động', 2, 'Chọn đáp án đúng để hoàn thành câu.', [
      mcq('___ this photo taken in Sa Pa?', ['Did', 'Was', 'Has', 'Does'], 1, 'Câu hỏi bị động quá khứ đơn: <b>Was</b> + S + VP2?'),
      mcq('How often ___ the pool cleaned?', ['does', 'has', 'is', 'do'], 2, 'the pool số ít, thói quen → <b>is</b> + S + cleaned.'),
      mcq('Have the tickets ___ yet?', ['booked', 'been booked', 'being booked', 'be booked'], 1, 'Have + S + <b>been + VP2</b>?'),
      mcq('These clothes ___ in hot water.', ['mustn’t wash', 'mustn’t be washed', 'don’t be washed', 'mustn’t been washed'], 1, 'mustn’t + <b>be + VP2</b>.'),
      mcq('Who ___ this book written by?', ['did', 'was', 'has', 'does'], 1, 'Who <b>was</b> + S + VP2 + by? = Cuốn sách này được ai viết?'),
      mcq('The door ___ locked, so I just walked in.', ['didn’t', 'wasn’t', 'hasn’t', 'doesn’t'], 1, 'Phủ định của bị động quá khứ: <b>wasn’t</b> + VP2.'),
      mcq('Where ___ your suitcase ___?', ['did / found', 'was / found', 'was / find', 'has / found'], 1, 'Where + <b>was</b> + S + <b>VP2</b> (found)?')
    ]),
    S('Chọn đáp án: bị động với say, think, believe…', 3, 'Chọn đáp án đúng để hoàn thành câu.', [
      mcq('It ___ that the island was once a volcano.', ['thinks', 'is thought', 'is thinking', 'thought'], 1, 'It + <b>be + VP2</b> + that: người ta nghĩ rằng.'),
      mcq('Snakes are believed ___ bad luck in some places.', ['bring', 'bringing', 'to bring', 'that bring'], 2, 'S + be believed + <b>to V</b>.'),
      mcq('He is said ___ in a circus when he was young.', ['to work', 'to have worked', 'working', 'that he worked'], 1, 'Việc xảy ra trước (when he was young) → <b>to have + VP2</b>.'),
      mcq('It was ___ that all flights would be late.', ['announced', 'announcing', 'announce', 'to announce'], 0, 'It was + <b>VP2</b> + that.'),
      mcq('The singer is reported ___ in hospital now.', ['be', 'to be', 'being', 'is'], 1, 'be reported + <b>to be</b>.'),
      mcq('People expect that prices will rise. = Prices ___ rise.', ['are expected to', 'expect to', 'are expecting to', 'is expected to'], 0, 'Prices số nhiều → <b>are expected to</b> + V.'),
      mcq('She is known ___ three languages.', ['speak', 'speaking', 'to speak', 'that speaks'], 2, 'be known + <b>to V</b>: được biết là nói ba thứ tiếng.')
    ]),
    S('Chọn đáp án: have something done và need + V-ing', 2, 'Chọn đáp án đúng để hoàn thành câu.', [
      mcq('I can’t cut my own hair, so I ___ every month.', ['have it cut', 'have cut it', 'have it cutting', 'had cut it'], 0, 'Người khác cắt cho mình → have + <b>it + cut</b> (VP2).'),
      mcq('We’re going to have a new door ___.', ['fit', 'fitted', 'fitting', 'to fit'], 1, 'have + vật + <b>VP2</b>: lắp cửa mới.'),
      mcq('Your nails need ___.', ['cut', 'to cut', 'cutting', 'be cut'], 2, 'need + <b>V-ing</b> = cần được cắt.'),
      mcq('Did you ___ your photo taken for the passport?', ['had', 'have', 'having', 'has'], 1, 'Sau Did là động từ nguyên mẫu: <b>have</b>.'),
      mcq('She got her watch ___ at the market.', ['repair', 'repairing', 'repaired', 'to repair'], 2, 'get + vật + <b>VP2</b>.'),
      mcq('The grass is very long. It needs ___.', ['cutting', 'to cut', 'cut', 'to be cutting'], 0, 'need + V-ing: <b>cần được cắt</b>. It là vật nhận hành động.'),
      mcq('Which sentence means “thợ sơn nhà cho họ”?', ['They painted their house.', 'They had their house painted.', 'They had painted their house.', 'They were painting their house.'], 1, 'have + <b>vật + VP2</b>. Câu thứ ba (had painted) là quá khứ hoàn thành, họ tự sơn.')
    ]),

    /* ================= NỐI ================= */
    S('Nối câu với thì của câu bị động', 1, 'Nhìn vào be để nhận ra thì.', [
      match('Mỗi câu bị động dưới đây ở thì nào?', ['The dishes are washed after dinner.', 'The dishes are being washed.', 'The dishes have been washed.', 'The dishes were washed an hour ago.', 'The dishes will be washed later.', 'The dishes had been washed before Mum came home.'], ['hiện tại đơn', 'hiện tại tiếp diễn', 'hiện tại hoàn thành', 'quá khứ đơn', 'tương lai đơn', 'quá khứ hoàn thành'], 'are → hiện tại đơn, are <b>being</b> → tiếp diễn, have <b>been</b> → hoàn thành, were → quá khứ đơn, <b>will be</b> → tương lai, <b>had been</b> → quá khứ hoàn thành.')
    ]),
    S('Nối động từ với VP2 đúng', 1, 'Chọn dạng cột 3 của từng động từ.', [
      match('Nối V1 với VP2:', ['fly', 'flee', 'fall', 'feel', 'fight', 'find'], ['flown', 'fled', 'fallen', 'felt', 'fought', 'found'], 'fly – flew – flown, flee – fled – fled, fall – fell – fallen, feel – felt – felt, fight – fought – fought, find – found – found.'),
      match('Nối V1 với VP2:', ['think', 'take', 'teach', 'tell', 'tear', 'throw'], ['thought', 'taken', 'taught', 'told', 'torn', 'thrown'], 'think – thought, take – took – taken, teach – taught, tell – told, tear – tore – torn (xé), throw – threw – thrown (ném).'),
      match('Nối V1 với VP2:', ['begin', 'become', 'break', 'bring', 'build', 'bite'], ['begun', 'become', 'broken', 'brought', 'built', 'bitten'], 'become có VP2 giống hệt V1: become – became – <b>become</b>.'),
      match('Nối V1 với VP2:', ['see', 'sell', 'send', 'sew', 'shine', 'swim'], ['seen', 'sold', 'sent', 'sewn', 'shone', 'swum'], 'see – saw – seen, sell – sold, send – sent, sew – sewed – sewn, shine – shone, swim – swam – swum.')
    ]),
    S('Nối lý do dùng câu bị động', 2, 'Vì sao mỗi câu này dùng bị động?', [
      match('Nối câu với lý do:', ['Somebody’s car has been scratched.', 'The robber was sent to prison.', 'First, the clay is mixed with water.', 'You are kindly asked not to smoke.'], ['không biết ai làm', 'người làm quá rõ (tòa án)', 'miêu tả một bước của quy trình', 'thông báo trang trọng, lịch sự'], 'Bốn lý do thường gặp nhất để chọn câu bị động.')
    ]),

    /* ================= SẮP XẾP ================= */
    S('Sắp xếp thành câu bị động cơ bản', 1, 'Sắp xếp các từ đã cho thành câu bị động hoàn chỉnh.', [
      order('The windows are cleaned once a month.', 'Cửa sổ được lau mỗi tháng một lần.', 'S + <b>are + VP2</b> + tần suất ở cuối câu.'),
      order('This bridge was built by French engineers.', 'Cây cầu này được các kỹ sư Pháp xây.', 'was + VP2 + <b>by + người làm</b>.'),
      order('The old hospital is being pulled down.', 'Bệnh viện cũ đang bị phá bỏ.', 'is <b>being</b> + VP2. pull down (phá dỡ) giữ nguyên down sau động từ.'),
      order('Your application has been accepted.', 'Đơn của bạn đã được chấp nhận.', 'has <b>been</b> + VP2.'),
      order('The rooms will be ready after they are cleaned.', 'Các phòng sẽ sẵn sàng sau khi được dọn.', 'Sau after dùng <b>hiện tại đơn</b> bị động: are cleaned.'),
      order('Why was the flight cancelled?', 'Tại sao chuyến bay bị hủy?', 'Từ để hỏi + <b>was + S + VP2</b>?'),
      order('The soup should be eaten hot.', 'Món súp này nên ăn nóng.', 'should + <b>be + VP2</b>.'),
      order('My grandfather was named after a famous poet.', 'Ông tôi được đặt tên theo một nhà thơ nổi tiếng.', 'be named <b>after</b>: được đặt tên theo.')
    ]),
    S('Sắp xếp thành câu bị động đặc biệt', 3, 'Sắp xếp các từ đã cho thành câu hoàn chỉnh.', [
      order('We were offered a free dessert.', 'Chúng tôi được mời một món tráng miệng miễn phí.', '<b>Người nhận</b> làm chủ ngữ: IO + be + VP2 + DO.'),
      order('A job was offered to my cousin.', 'Một công việc được đề nghị cho anh họ tôi.', '<b>Vật</b> làm chủ ngữ: DO + be + VP2 + <b>to</b> + IO.'),
      order('It is said that cats have nine lives.', 'Người ta nói rằng mèo có chín mạng.', '<b>It is said that</b> + S + V.'),
      order('The lake is thought to be very deep.', 'Cái hồ này được cho là rất sâu.', 'S + be thought + <b>to V</b>.'),
      order('She has her teeth checked every six months.', 'Cô ấy đi khám răng sáu tháng một lần.', 'have + <b>vật (her teeth) + VP2 (checked)</b>.'),
      order('I need to get this document translated.', 'Tôi cần nhờ người dịch tài liệu này.', 'get + <b>vật + VP2</b>.'),
      order('The bathroom light needs changing again.', 'Bóng đèn phòng tắm lại cần được thay.', 'need + <b>V-ing</b>: cần được thay.'),
      order('He doesn’t like being kept waiting.', 'Anh ấy không thích bị bắt chờ đợi.', 'like + <b>being + VP2</b>. keep Sb waiting: bắt ai chờ.')
    ]),

    /* ================= SỬA LỖI ================= */
    S('Sửa lỗi sai: be và VP2', 1, 'Mỗi câu có một phần gạch chân bị sai. Sửa lại phần đó cho đúng.', [
      fx('My glasses were', 'broke', 'during the match.', 'broken', 'Sau be phải là VP2: break – broke – <b>broken</b>.', ['breaked', 'breaking']),
      fx('The vegetables', 'was washed', 'carefully.', 'were washed', 'vegetables số nhiều → <b>were</b>.', ['washed by', 'is washed']),
      fx('This temple', 'built', 'in the 11th century.', 'was built', 'Đền <b>được xây</b>, quá khứ → was built.', ['is build', 'has built']),
      fx('Coffee', 'is grow', 'in the Central Highlands.', 'is grown', 'be + <b>VP2</b>: grow – grew – grown.', ['is grew', 'grows by']),
      fx('The film', 'is showing', 'to the class yesterday.', 'was shown', 'yesterday → quá khứ. Phim <b>được chiếu</b> → was shown.', ['showed', 'was show']),
      fx('The money', 'has find', 'under the bed.', 'has been found', 'Hoàn thành bị động: has <b>been</b> + VP2 (found).', ['has been find', 'has being found']),
      fx('Our house is', 'been painted', 'this week.', 'being painted', 'is + ___ + VP2 → <b>being</b>. been chỉ đứng sau have / has / had.', ['be painted', 'painting by']),
      fx('The homework must', 'do', 'before Monday.', 'be done', 'must + <b>be + VP2</b>: do – did – done.', ['be do', 'been done'])
    ]),
    S('Sửa lỗi sai: động từ không có dạng bị động', 2, 'Mỗi câu có một phần gạch chân bị sai. Sửa lại phần đó cho đúng.', [
      fx('What', 'was happened', 'to your arm?', 'happened', 'happen <b>không có bị động</b>.', ['did happened', 'is happened']),
      fx('The sun', 'was disappeared', 'behind the clouds.', 'disappeared', 'disappear là nội động từ → <b>chủ động</b>.', ['is disappeared', 'has been disappeared']),
      fx('My grandmother', 'was died', 'in 2010.', 'died', 'die là động từ, chỉ dùng chủ động. (She was <b>dead</b>: tính từ)', ['is died', 'was dying by']),
      fx('This bag', 'is belonged', 'to my sister.', 'belongs', 'belong to (thuộc về) <b>không có bị động</b>.', ['is belong', 'belonging']),
      fx('The price', 'was risen', 'last month.', 'rose', 'rise (tự tăng) không có tân ngữ → chủ động: <b>rose</b>. Muốn bị động dùng raise: was raised.', ['was rose', 'is risen']),
      fx('An idea', 'was occurred', 'to me in the shower.', 'occurred', 'occur to Sb (nảy ra trong đầu ai) → <b>chủ động</b>.', ['is occurred', 'has been occurred'])
    ]),
    S('Sửa lỗi sai: by, with, to và các cấu trúc đặc biệt', 3, 'Mỗi câu có một phần gạch chân bị sai. Sửa lại phần đó cho đúng.', [
      fx('The nail was hit', 'by', 'a hammer.', 'with', 'Cái búa là dụng cụ → <b>with</b>.', ['from', 'of']),
      fx('This novel was written', 'from', 'Nam Cao.', 'by', 'Người viết → <b>by</b>.', ['with', 'of']),
      fx('The medal was given', 'for', 'the youngest runner.', 'to', 'give sth <b>to</b> Sb.', ['by', 'with']),
      fx('She', 'had cut her hair', 'by a famous stylist.', 'had her hair cut', 'have + <b>vật + VP2</b>.', ['had her hair cutting', 'cut her hair']),
      fx('It', 'says', 'that the lake has no bottom.', 'is said', 'Người ta nói rằng → <b>It is said</b> that.', ['is saying', 'said']),
      fx('Lions are known', 'sleeping', 'up to 20 hours a day.', 'to sleep', 'be known + <b>to V</b>.', ['sleep', 'that sleep']),
      fx('This wall needs', 'to paint', 'again.', ['painting', 'to be painted'], 'Tường cần <b>được sơn</b> → need painting / to be painted.', ['be painted', 'painted']),
      fx('We', 'were explained the rules', 'by the referee.', 'had the rules explained to us', 'explain không cho người nghe làm chủ ngữ. Dùng have + vật + VP2 hoặc The rules were explained to us.', ['were explained to the rules', 'explained the rules'])
    ]),

    /* ================= VIẾT LẠI ================= */
    S('Viết lại câu: chủ động sang bị động', 1, 'Viết lại câu ở thể bị động, bắt đầu bằng từ cho sẵn.', [
      rew('My uncle feeds the ducks every morning.', 'The ducks', 'The ducks are fed by my uncle every morning.', 'feeds → hiện tại đơn. The ducks số nhiều → <b>are fed</b>.'),
      rew('Someone stole Hoa’s bag on the bus.', 'Hoa’s bag', 'Hoa’s bag was stolen on the bus.', 'stole → <b>was stolen</b>. someone → bỏ by.'),
      rew('A tree damaged two cars.', 'Two cars', 'Two cars were damaged by a tree.', 'damaged → Two cars số nhiều → <b>were damaged</b>.'),
      rew('They don’t sell stamps here.', 'Stamps', 'Stamps aren’t sold here.', 'don’t sell → <b>aren’t sold</b>. they → bỏ by.'),
      rew('Did a robot make this cake?', 'Was', 'Was this cake made by a robot?', 'Did … make → <b>Was</b> + S + <b>made</b>?'),
      rew('The wind blew the door open.', 'The door', 'The door was blown open by the wind.', 'blew → <b>was blown</b>. open giữ ngay sau động từ.'),
      rew('My sister took these photos.', 'These photos', 'These photos were taken by my sister.', 'took → <b>were taken</b>.')
    ]),
    S('Viết lại câu: bị động ở các thì khác', 2, 'Viết lại câu ở thể bị động, bắt đầu bằng từ cho sẵn.', [
      rew('The chef is preparing your meal.', 'Your meal', 'Your meal is being prepared by the chef.', 'is preparing → <b>is being prepared</b>.'),
      rew('They have changed the password.', 'The password', 'The password has been changed.', 'have changed → password số ít → <b>has been changed</b>.'),
      rew('A nurse will check your blood pressure.', 'Your blood pressure', 'Your blood pressure will be checked by a nurse.', 'will check → <b>will be checked</b>.'),
      rew('You must wear a helmet on site.', 'A helmet', 'A helmet must be worn on site.', 'must wear → <b>must be worn</b>. you → bỏ by.'),
      rew('They were cleaning the pool at noon.', 'The pool', 'The pool was being cleaned at noon.', 'were cleaning → <b>was being cleaned</b>.'),
      rew('Somebody had locked the gate.', 'The gate', 'The gate had been locked.', 'had locked → <b>had been locked</b>.'),
      rew('We are going to sell the farm.', 'The farm', 'The farm is going to be sold.', 'are going to sell → <b>is going to be sold</b>.'),
      rew('You should have told the teacher.', 'The teacher', 'The teacher should have been told.', 'should have told → <b>should have been told</b>.')
    ]),
    S('Viết lại câu: câu có hai tân ngữ', 2, 'Viết lại câu ở thể bị động, bắt đầu bằng từ cho sẵn.', [
      rew('The company sent me a free sample.', 'I', 'I was sent a free sample by the company.', 'Người nhận me → <b>I was sent</b> + vật.'),
      rew('The company sent me a free sample.', 'A free sample', 'A free sample was sent to me by the company.', 'Vật lên đầu → cần <b>to</b> trước người nhận.'),
      rew('My aunt teaches the children English.', 'The children', 'The children are taught English by my aunt.', 'teaches → <b>are taught</b> + môn học.'),
      rew('Grandma made the baby a hat.', 'A hat', 'A hat was made for the baby by Grandma.', 'make sth <b>for</b> Sb.'),
      rew('They promised the workers a holiday.', 'The workers', 'The workers were promised a holiday.', 'IO + <b>were promised</b> + DO. they → bỏ by.'),
      rew('Someone showed us the way.', 'We', 'We were shown the way.', 'us → <b>We were shown</b>. show – showed – shown.')
    ]),
    S('Viết lại câu: It is said that… và S is said to…', 3, 'Viết lại câu sao cho nghĩa không đổi, bắt đầu bằng từ cho sẵn.', [
      rew('People believe that garlic keeps ghosts away.', 'It', 'It is believed that garlic keeps ghosts away.', 'People believe → <b>It is believed</b> that.'),
      rew('People believe that garlic keeps ghosts away.', 'Garlic', 'Garlic is believed to keep ghosts away.', 'S + is believed + <b>to V</b>: keeps → to keep.'),
      rew('Everyone knows that the mayor loves fishing.', 'The mayor', 'The mayor is known to love fishing.', 'is known + <b>to love</b>.'),
      rew('People say that the couple won the lottery.', 'The couple', 'The couple are said to have won the lottery.', 'won ở quá khứ, say ở hiện tại → <b>to have + VP2</b>.'),
      rew('They expect that the team will win.', 'The team', 'The team is expected to win.', 'will win → is expected <b>to win</b>.'),
      rew('People thought that the painting was fake.', 'It', 'It was thought that the painting was fake.', 'thought (quá khứ) → <b>It was thought</b> that.')
    ]),
    S('Viết lại câu: have something done và need + V-ing', 2, 'Viết lại câu sao cho nghĩa không đổi, bắt đầu bằng từ cho sẵn.', [
      rew('A man repaired our fridge yesterday.', 'We had', 'We had our fridge repaired yesterday.', 'have + <b>our fridge + repaired</b>.'),
      rew('Someone is going to cut Linh’s hair.', 'Linh is going to have', 'Linh is going to have her hair cut.', 'have + <b>her hair + cut</b>.'),
      rew('A tailor made his suit.', 'He got', 'He got his suit made by a tailor.', 'get + <b>vật + VP2</b>, có thể thêm by.'),
      rew('It is necessary to wash the curtains.', 'The curtains need', ['The curtains need washing.', 'The curtains need to be washed.'], 'need + <b>V-ing</b>: cần được giặt.'),
      rew('We must check these answers again.', 'These answers need', ['These answers need checking again.', 'These answers need to be checked again.'], 'need + <b>V-ing</b>.'),
      rew('The dentist whitens her teeth every year.', 'She has', 'She has her teeth whitened every year.', 'has + <b>her teeth + whitened</b>.')
    ]),

    /* ================= VIẾT CÂU ================= */
    S('Viết câu: từ bị động về chủ động', 2, 'Viết lại câu ở thể chủ động.', [
      short('The mouse was chased by our cat.', ['Our cat chased the mouse.'], 'Người / vật sau <b>by</b> lên làm chủ ngữ. was chased → chased.'),
      short('The classroom is cleaned by the students.', ['The students clean the classroom.'], 'is cleaned → hiện tại đơn. The students số nhiều → <b>clean</b>.'),
      short('The baby is being bathed by his father.', ['His father is bathing the baby.'], 'is being bathed → <b>is bathing</b>.'),
      short('All the biscuits have been eaten by the dog.', ['The dog has eaten all the biscuits.'], 'have been eaten → the dog số ít → <b>has eaten</b>.'),
      short('The speech will be given by a scientist.', ['A scientist will give the speech.'], 'will be given → <b>will give</b>.'),
      short('The boat was hit by a huge wave.', ['A huge wave hit the boat.'], 'was hit → <b>hit</b> (quá khứ, ba cột giống nhau).')
    ]),

    /* ================= ĐỌC HIỂU ================= */
    S('Đọc hiểu: cuộc đời thứ hai của điện thoại cũ', 2, 'Đọc đoạn văn rồi chọn đáp án đúng.', [
      rd(P1, 'Where are the old phones collected from?', ['From shops and hospitals', 'From schools and offices', 'From people’s rubbish bins', 'From jewellery makers'], 1, 'Trong bài: Old phones <b>are collected from schools and offices</b>.'),
      rd(P1, 'What happens to phones that still work?', ['They are thrown away.', 'They are taken apart.', 'They are repaired and sold cheaply.', 'They are given to schools.'], 2, 'are cleaned, <b>repaired and sold at low prices</b> (giá thấp = cheaply).'),
      rd(P1, 'What are the special tools used for?', ['Sorting the phones', 'Taking broken phones apart', 'Making rings', 'Cleaning the river'], 1, 'The others <b>are taken apart with special tools</b>. with + dụng cụ.'),
      rd(P1, 'Which sentence about the second factory is true?', ['It has already been opened.', 'It was built last year.', 'It is under construction now.', 'It will be built in October.'], 2, 'A second factory <b>is being built</b> = đang được xây. Tháng 10 mới khai trương.')
    ]),
    S('Đọc hiểu: nhà hát cũ', 3, 'Đọc đoạn văn rồi chọn đáp án đúng.', [
      rd(P2, 'Who was Rose Hill?', ['A famous actress', 'The person who designed the theatre', 'A nurse in the war', 'The owner of the café'], 1, 'It <b>was designed by</b> a young architect called Rose Hill.'),
      rd(P2, 'Why were there beds on the stage?', ['Because a play needed them', 'Because the building was used as a hospital', 'Because the roof was damaged', 'Because tickets were sold out'], 1, 'the building <b>was used as a hospital</b>, and the stage was covered with beds.'),
      rd(P2, 'What do people think caused the fire?', ['A cigarette', 'Lightning', 'The war', 'A candle'], 0, '<b>It is believed that</b> the fire was started by a cigarette.'),
      rd(P2, '“The town had the roof rebuilt” means that ___.', ['people in the town rebuilt it themselves', 'the town paid builders to rebuild it', 'the roof was never rebuilt', 'the town had already rebuilt it before the fire'], 1, '<b>have something done</b>: thuê người khác làm.'),
      rd(P2, 'What does the theatre need now?', ['A new stage', 'A new roof', 'Fresh paint', 'More visitors'], 2, 'the theatre <b>needs painting</b> = cần được sơn lại.')
    ]),

    /* ================= NGHE ================= */
    S('Nghe và chép: câu bị động', 2, 'Bấm 🔊 Nghe (có thể nghe chậm), rồi chép lại nguyên câu.', [
      dict('The road is closed for repairs.', 'is <b>closed</b>: đuôi -ed đọc là /d/.'),
      dict('My bag was left on the train.', 'was + <b>left</b> (leave).'),
      dict('Dinner is being cooked right now.', 'is <b>being</b> + VP2: chú ý âm being đọc lướt.'),
      dict('The tickets have been sold out.', 'have <b>been</b>: been thường đọc nhẹ thành /bɪn/.'),
      dict('He was given a second chance.', 'He <b>was given</b> + vật: người nhận làm chủ ngữ.'),
      dict('This jacket needs washing.', 'need + <b>V-ing</b>.'),
      dict('We had our kitchen painted last week.', 'had + <b>our kitchen + painted</b>.')
    ])
  ]);

  /* ---------- Bổ sung bài ghép câu cho Giới từ và Cụm động từ ---------- */
  function o2(s, vi, exp) { return order(s, vi, exp); }
  G.add('gm-prepositions', [
    S('Ghép câu theo nghĩa: giới từ chỉ nơi chốn', 1, 'Đọc nghĩa tiếng Việt rồi ghép các ô từ thành câu.', [
      o2('The cat is sleeping under the table.', 'Con mèo đang ngủ dưới gầm bàn.', '<b>under</b>: ở dưới.'),
      o2('There is a bank opposite the station.', 'Có một ngân hàng đối diện nhà ga.', '<b>opposite</b>: đối diện, không thêm to.'),
      o2('She was standing between her two brothers.', 'Cô ấy đang đứng giữa hai anh trai.', '<b>between</b>: ở giữa hai người / vật.'),
      o2('Your coat is hanging behind the door.', 'Áo khoác của bạn đang treo sau cánh cửa.', '<b>behind</b>: ở phía sau.'),
      o2('We live on the third floor.', 'Chúng tôi sống ở tầng ba.', '<b>on</b> the … floor.'),
      o2('He is waiting for you at the bus stop.', 'Anh ấy đang đợi bạn ở trạm xe buýt.', 'wait <b>for</b> Sb, <b>at</b> + một điểm cụ thể.'),
      o2('I found an old map among his books.', 'Tôi tìm thấy một tấm bản đồ cũ giữa đống sách của ông.', '<b>among</b>: ở giữa nhiều thứ.'),
      o2('Plants grow quickly in warm countries.', 'Cây cối lớn nhanh ở các nước ấm.', '<b>in</b> + nước, vùng.')
    ]),
    S('Ghép câu theo nghĩa: giới từ chỉ thời gian', 1, 'Đọc nghĩa tiếng Việt rồi ghép các ô từ thành câu.', [
      o2('The shop closes at six on Sundays.', 'Cửa hàng đóng cửa lúc sáu giờ vào Chủ nhật.', '<b>at</b> + giờ, <b>on</b> + ngày.'),
      o2('My parents got married in 1995.', 'Bố mẹ tôi cưới năm 1995.', '<b>in</b> + năm.'),
      o2('He has worked here for ten years.', 'Anh ấy đã làm ở đây mười năm.', '<b>for</b> + khoảng thời gian.'),
      o2('I haven’t eaten anything since breakfast.', 'Từ bữa sáng đến giờ tôi chưa ăn gì.', '<b>since</b> + mốc bắt đầu.'),
      o2('Please send me the file by Friday.', 'Làm ơn gửi tôi tệp trước hoặc trong thứ Sáu.', '<b>by</b>: chậm nhất là.'),
      o2('We stayed at the party until midnight.', 'Chúng tôi ở lại bữa tiệc đến nửa đêm.', '<b>until</b>: cho đến khi.'),
      o2('Someone called you during the meeting.', 'Có người gọi bạn trong lúc họp.', '<b>during</b> + danh từ.'),
      o2('The train will leave in five minutes.', 'Năm phút nữa tàu sẽ chạy.', '<b>in</b> + khoảng thời gian: … nữa.')
    ]),
    S('Ghép câu theo nghĩa: giới từ chỉ sự chuyển động', 2, 'Đọc nghĩa tiếng Việt rồi ghép các ô từ thành câu.', [
      o2('The children ran across the field.', 'Bọn trẻ chạy băng qua cánh đồng.', '<b>across</b>: băng qua một bề mặt.'),
      o2('The train went through a long tunnel.', 'Tàu đi xuyên qua một đường hầm dài.', '<b>through</b>: xuyên qua không gian kín.'),
      o2('A frog jumped into the pond.', 'Một con ếch nhảy vào trong ao.', '<b>into</b>: vào bên trong.'),
      o2('She took a coin out of her pocket.', 'Cô ấy lấy một đồng xu ra khỏi túi.', '<b>out of</b>: ra khỏi.'),
      o2('We walked along the river after dinner.', 'Sau bữa tối chúng tôi đi dọc bờ sông.', '<b>along</b>: dọc theo.'),
      o2('The dog is running towards us.', 'Con chó đang chạy về phía chúng ta.', '<b>towards</b>: về phía.'),
      o2('He climbed over the wall to get his ball.', 'Cậu bé trèo qua tường để lấy bóng.', '<b>over</b>: vượt lên qua phía trên.')
    ]),
    S('Ghép câu theo nghĩa: tính từ + giới từ', 2, 'Đọc nghĩa tiếng Việt rồi ghép các ô từ thành câu.', [
      o2('My brother is afraid of the dark.', 'Em trai tôi sợ bóng tối.', 'afraid <b>of</b>.'),
      o2('She is very good at drawing animals.', 'Cô ấy vẽ động vật rất giỏi.', 'good <b>at</b> + V-ing.'),
      o2('This town is famous for its bridges.', 'Thị trấn này nổi tiếng với những cây cầu.', 'famous <b>for</b>.'),
      o2('Are you interested in old coins?', 'Bạn có hứng thú với tiền xu cổ không?', 'interested <b>in</b>.'),
      o2('The teacher was angry with the noisy students.', 'Giáo viên giận những học sinh ồn ào.', 'angry <b>with</b> + người.'),
      o2('Your answer is different from mine.', 'Câu trả lời của bạn khác của tôi.', 'different <b>from</b>.'),
      o2('Who is responsible for locking the office?', 'Ai chịu trách nhiệm khóa văn phòng?', 'responsible <b>for</b> + V-ing.'),
      o2('I am proud of what you have done.', 'Tôi tự hào về những gì bạn đã làm.', 'proud <b>of</b>.')
    ]),
    S('Ghép câu theo nghĩa: động từ + giới từ', 2, 'Đọc nghĩa tiếng Việt rồi ghép các ô từ thành câu.', [
      o2('It depends on the weather.', 'Điều đó phụ thuộc vào thời tiết.', 'depend <b>on</b>.'),
      o2('This bicycle belongs to my neighbour.', 'Chiếc xe đạp này là của hàng xóm tôi.', 'belong <b>to</b>.'),
      o2('She spends too much money on shoes.', 'Cô ấy tiêu quá nhiều tiền vào giày.', 'spend money <b>on</b> sth.'),
      o2('The class consists of twenty students.', 'Lớp học gồm hai mươi học sinh.', 'consist <b>of</b>: bao gồm.'),
      o2('He applied for a job at the airport.', 'Anh ấy nộp đơn xin việc ở sân bay.', 'apply <b>for</b> a job.'),
      o2('They are talking about their next trip.', 'Họ đang nói về chuyến đi sắp tới.', 'talk <b>about</b>.'),
      o2('Have you ever heard of this singer?', 'Bạn đã từng nghe nói đến ca sĩ này chưa?', 'hear <b>of</b>: nghe nói đến.'),
      o2('I agree with you about the price.', 'Tôi đồng ý với bạn về giá cả.', 'agree <b>with</b> Sb <b>about</b> sth.')
    ])
  ]);
  G.add('gm-phrasal', [
    S('Ghép câu theo nghĩa: cụm động từ hằng ngày', 1, 'Đọc nghĩa tiếng Việt rồi ghép các ô từ thành câu.', [
      o2('What time do you usually get up?', 'Bạn thường dậy lúc mấy giờ?', '<b>get up</b>: thức dậy, ra khỏi giường.'),
      o2(['Take off your wet socks right now.', 'Take your wet socks off right now.'], 'Cởi tất ướt ra ngay đi.', '<b>take off</b>: cởi ra.'),
      o2('We ran out of milk this morning.', 'Sáng nay nhà tôi hết sữa.', '<b>run out of</b>: hết, cạn.'),
      o2('My car broke down on the motorway.', 'Xe tôi bị hỏng trên đường cao tốc.', '<b>break down</b>: hỏng máy.'),
      o2('She grew up in a small fishing village.', 'Cô ấy lớn lên ở một làng chài nhỏ.', '<b>grow up</b>: lớn lên.'),
      o2(['Can you turn the volume down a bit?', 'Can you turn down the volume a bit?'], 'Bạn vặn nhỏ tiếng một chút được không?', '<b>turn … down</b>: vặn nhỏ, tân ngữ đứng giữa.'),
      o2('He looks after his little sister on Saturdays.', 'Cậu ấy trông em gái vào các thứ Bảy.', '<b>look after</b>: chăm sóc, không tách.')
    ]),
    S('Ghép câu theo nghĩa: đại từ đứng giữa cụm động từ', 2, 'Tân ngữ là đại từ (it, them, him…) thì phải đứng giữa động từ và tiểu từ.', [
      o2('The music is too loud, so turn it down.', 'Nhạc to quá, vặn nhỏ nó lại đi.', 'turn <b>it</b> down, không nói turn down it.'),
      o2('These boots look nice. Try them on.', 'Đôi ủng này đẹp đấy. Đi thử xem.', 'try <b>them</b> on.'),
      o2(['I wrote your number down but lost it.', 'I wrote down your number but lost it.'], 'Tôi đã ghi số của bạn nhưng làm mất rồi.', 'write + tân ngữ + <b>down</b>. it đứng sau lost.'),
      o2('Your room is a mess. Tidy it up!', 'Phòng con bừa quá. Dọn đi!', 'tidy <b>it</b> up.'),
      o2('My friends came to see me off.', 'Bạn bè đến tiễn tôi.', 'see <b>me</b> off: tiễn tôi.'),
      o2('The job was boring, so I gave it up.', 'Công việc chán quá nên tôi bỏ.', 'give <b>it</b> up.'),
      o2('If you don’t know the word, look it up.', 'Nếu không biết từ đó thì tra đi.', 'look <b>it</b> up: tra cứu nó.')
    ])
  ]);
})();
