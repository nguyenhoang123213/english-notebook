'use strict';
/* ielts-guide.js – LÝ THUYẾT CHI TIẾT + BÀI MẪU Writing Task 1 (nhập cứng từ bài giảng của người dùng).
   Nạp SAU ielts-data.js. Thêm các mục vào IGUIDE.w1.sections và thêm đề/bài mẫu vào IDATA.writing. */
(function () {
  const G = window.IGUIDE = window.IGUIDE || {}; G.w1 = G.w1 || { title: 'Lý thuyết Writing Task 1', sections: [] };
  const D = window.IDATA = window.IDATA || {}; D.writing = D.writing || [];

  /* ================= LÝ THUYẾT ================= */
  const add = [
    { h: '11. Quy trình làm bài chung (Pre-writing → Writing → Check)', p: [
      'Đừng viết ngay. Viết ngay không tiết kiệm thời gian mà dễ lạc đề. Ví dụ đề nói về lượng khí thải carbon từ ga, than, dầu nhưng bài lại viết về khối lượng dầu, than, ga được sản xuất: đối tượng so sánh sai hoàn toàn nên không quá band 3.0 ở TA.',
      'Bước 1 – Noticing details (phân tích đề). Từ tên biểu đồ xác định: Topic (chủ đề), Place (địa điểm), Time (thời gian). Từ biểu đồ xác định: Categories (đối tượng nào được đo/đếm), Number of categories (có mấy nhóm) và Type of measurement (đơn vị đo).',
      'Bước 2 – Identifying key features (chọn ý chính). Đề Task 1 luôn yêu cầu: summarise the information (tóm tắt), select and report the main features (chọn và nêu đặc điểm chính), make comparisons where relevant (so sánh nếu cần). Hãy tìm: thay đổi lớn, mốc cao nhất/thấp nhất, điểm tương đồng, thứ không đổi.',
      'Bước 3 – Organising information (chia đoạn). Không có cách chia nào sai, miễn là rõ ràng, logic (tăng CC) và tạo điều kiện so sánh số liệu (tăng TR). Nếu có 3 đối tượng thì mỗi đối tượng một Body; nếu nhiều đối tượng thì gom thành cặp theo điểm chung (cao nhất – thấp nhất, giống – khác).',
      'Cấu trúc bài: Introduction (1 câu) → Overview (1–2 câu) → Body 1 → Body 2 (có thể Body 3). Tối thiểu 150 từ, nên viết 170–200 từ.',
      'Khi nháp, dùng ký hiệu và viết tắt (S = Sydney, ↑ tăng, → giữ nguyên, >< đối lập, 1/2/3 = thứ hạng). Thi máy: ghi chú vào bài rồi nhớ xoá đi, hoặc ghi vào giấy nháp.']},
    { h: '12. Ví dụ nháp và chia đoạn: bar chart cà phê & trà ở 5 thành phố Úc', p: [
      'Đề: khảo sát thói quen mua và uống trà, cà phê ở 5 thành phố nước Úc (Sydney, Melbourne, Brisbane, Adelaide, Hobart) trong 4 tuần gần nhất, 3 nhóm: fresh coffee, instant coffee, went to a café.',
      'Nháp theo từng nhóm:']
      , l: ['Fresh coffee – thấp nhất. Hạng 1: S, M; hạng 2: H; hạng 3: B = A.', 'Instant coffee – cao thứ nhì, trừ Adelaide. Hạng 1: H, B; hạng 2: A (ở Adelaide instant > café); hạng 3: M, S.', 'Café – cao nhất, trừ Adelaide. Hạng 1: S, M, H; hạng 2: B, A.', 'Trend (xu hướng chung): café = phổ biến nhất, trừ Adelaide.', 'Chia đoạn: 3 đối tượng nên mỗi đối tượng một Body (BP1: café, BP2: instant coffee, BP3: fresh coffee).']},
    { h: '13. Introduction – cách paraphrase', p: [
      'Intro trả lời 4 câu hỏi: What (chủ đề gì), Who (của ai), Where (ở đâu), When (khi nào). Đề luôn có what/who, nhưng không phải lúc nào cũng có where/when. Nếu thiếu when, coi là thời điểm hiện tại.',
      'Phải paraphrase 3 thành phần: (1) “The chart below” → nói rõ loại biểu đồ (line graph, bar chart, pie chart, table); với map/process thì chỉ cần lặp lại chữ map/process. Không cần dịch từ “below”. (2) Động từ “show” → cứ dùng “show”. Đừng đổi sang demonstrate, display, provide vì dễ sai nghĩa (demonstrate = giải thích cách làm). “Illustrate”, “give information on” vẫn chấp nhận được. (3) Nội dung biểu đồ → diễn đạt theo ý hiểu.',
      'Không cần thay từng từ. Chỉ bị trừ GRA và LR nếu chép nguyên (~90%) câu đề; ngược lại over-paraphrase thì dễ sai từ và sai diễn đạt.']},
    { h: '14. Intro cho biểu đồ số liệu (line/bar/pie/table)', p: [
      'Cách 1 – how many/much: … how many + N đếm được + V; how much + N không đếm được + V. Ví dụ: “The graph below shows the number of tourists visiting a Caribbean island between 2010 and 2017” → “The line graph shows how many tourists visited a particular Caribbean island from 2010 to 2017.”',
      'Cách 2 – the number/amount of: the number of + N đếm được; the amount of + N không đếm được; theo sau là mệnh đề quan hệ (chủ động hoặc bị động) hoặc mệnh đề rút gọn (V-ing / V-pII). Ví dụ: “The line graph shows the amount of money (which was) spent in the UK by overseas visitors from 1980 to 2010.”',
      'Số liệu là %: dùng the proportion/percentage of. Ví dụ: “The bar chart shows the proportion of households who owned and rented accommodation in England and Wales between 1918 and 2011.”',
      'Chọn cấu trúc bằng 3 câu hỏi: chủ đề đếm được hay không? chủ động hay bị động? bạn có muốn/khả năng dùng đại từ quan hệ không?',
      'Quy tắc đại từ quan hệ: bổ nghĩa cho danh từ đứng ngay trước; không dùng dấu phẩy với mệnh đề xác định; bỏ được nếu làm tân ngữ, phải giữ nếu làm chủ ngữ; rút gọn bằng V-ing / V-pII.']
      },
    { h: '15. Paraphrase thời gian và địa điểm', p: [
      'Thời gian/địa điểm thường nằm cuối đề: “In + khoảng thời gian + in + nơi chốn”, “In + nơi chốn + between + khoảng thời gian”, “In + nơi chốn, from + khoảng thời gian”.',
      'Cách 1 – đổi giới từ: in + năm/vùng/quốc gia; from … to / between … and + khoảng thời gian; over / during + hành động diễn ra trong bao lâu; for + kéo dài bao lâu.',
      'Cách 2 – đổi dạng từ / từ đồng nghĩa: “over 4 months between January and April” → “over a 4-month period from January to April”; “five countries in Europe” → “five European countries”.',
      'Cách 3 – gộp thành thuật ngữ chung (umbrella term): “the United Kingdom, Sweden, Italy and Portugal” → “four European countries”. Dùng “namely” (sau dấu phẩy) để liệt kê lại cụ thể.',
      'Ví dụ hoàn chỉnh: “The graph shows average CO2 emissions per person in the UK, Sweden, Italy and Portugal between 1967 and 2007.” → “The line graph shows the amount of CO2 emissions emitted per person in four European countries, namely the United Kingdom, Sweden, Italy and Portugal, over a 40-year period from 1967 to 2007.”']},
    { h: '16. Overview – cách viết', p: [
      'Band 7+ ở TA cần “a clear overview”. Overview phải ngắn gọn, không liệt kê chi tiết, chỉ tóm lược các key features đã chọn ở bước 2 (xu hướng chính, điểm khác biệt, các giai đoạn…). Bắt đầu bằng Overall, / In general, / Generally,.',
      'Không nêu ý kiến cá nhân: không dùng tính từ như worrying, exciting; không suy đoán kiểu “this pattern suggests significant gender differences…”. Đó là “irrelevant detail” và làm giảm TA.',
      'Cấu trúc gợi ý: “There was an increase/decrease in [các đối tượng chung xu hướng] (with … witnessing the most dramatic rise/fall), while [các đối tượng khác xu hướng]. In addition, [đặc điểm nổi bật].”',
      'Ví dụ line graph (khách tham quan đảo Caribbean): “Overall, there was an increase in total visitors and this trend was mirrored by both the number of visitors staying on the island and on cruise liners.”',
      'Ví dụ bar chart (thu nhập hộ gia đình): “Overall, there was an increase in most income brackets, with those earning in the middle being the exception. In addition, the greatest increase and the highest proportion consistently belonged to those earning the most.”',
      'Ví dụ bar chart cà phê: “Overall, visiting a café for coffee or tea was the most popular choice, except in Adelaide. Notably, instant coffee was favoured over fresh coffee in all 5 metropolitan areas.”',
      'Dùng từ hạn định để nói rõ phạm vi xu hướng: all of, none of, some of, several of, only one of, not all of, every, each, both, neither. Dùng từ nối đối lập: However, although, while, despite, in spite of.']},
    { h: '17. Trend graph – từ vựng xu hướng (line graph, bar có thời gian)', p: [
      'Nói xu hướng chung: experience / see / witness + a rising / falling / upward / downward / clear / global / the opposite trend. “A rising trend” chỉ có nghĩa là số cuối lớn hơn số đầu, không có nghĩa là tăng liên tục.',
      'Chọn từ hợp chủ đề: gains / losses chỉ hợp với buôn bán; không dùng cho biểu đồ năng lượng.',
      'Phân loại xu hướng: tăng, tăng mạnh, tăng giảm bất thường, giảm, giảm mạnh, ổn định.']
      , l: ['Tăng: go up, grow, increase, rise.', 'Giảm: decline, decrease, go down, fall, drop.', 'Ổn định: stabilise, remain unchanged / stable, stay unchanged, level off, plateau.', 'Tăng mạnh: double, jump, rocket, shoot up, soar, surge.', 'Giảm mạnh: plummet, plunge, halve.', 'Dao động: fluctuate.', 'Điểm cao nhất: reach a peak, peak, reach / hit its highest point.', 'Điểm thấp nhất: reach its bottom, reach / hit its lowest point, hit a trough.', 'Trạng từ mức mạnh: dramatically, significantly, considerably. Mức nhẹ: marginally, negligibly. Tốc độ: rapidly, sharply, gradually, steadily.', 'Ước lượng số (line/bar thường không ghi số): about, almost, approximately, around, close to, just under, just over, nearly, roughly.']},
    { h: '18. Trend graph – giới từ, từ nối và cấu trúc câu Body', p: [
      'Giới từ: to = tăng/giảm đến mốc nào; by = mức độ thay đổi; between = dao động trong khoảng nào; at = số liệu đầu kỳ, số liệu không đổi, mức cao nhất/thấp nhất.',
      'Từ nối thêm thông tin: in addition, additionally, besides, apart from, moreover, furthermore, regarding, with regard to. Tương phản: but, although, even though, despite, however, in contrast, by contrast, while, whereas. Tương đồng: likewise, similarly, also, equally. So sánh: compared with / to.',
      'Mỗi Body nên mở bằng cụm báo hiệu nội dung đoạn, ví dụ “Turning to instant coffee, …”, “Looking at consumers of tea or coffee at cafés, …” và nội dung đoạn phải bám đúng chủ đề đó.',
      'Không liệt kê máy móc mọi số liệu (recounts data mechanically làm giảm TR). Chỉ nêu số liệu minh hoạ cho đặc điểm chính; chi tiết không nổi bật thì bỏ.']
      , l: ['The number/proportion/amount of + N started at [số], after which it experienced a rise/growth/decline to [số] in [năm], before ending the period at [số].', '…, with a subsequent [xu hướng], and a final [xu hướng].', 'The figure for + N was at [số], followed by a slow/significant increase/decrease to [số].', 'The figure for + N + V, and/but + V.', 'Ví dụ: “The number of visitors staying on cruise ships started at around 0.25 million, after which it experienced a slight rise to 0.5 million in 2013, before ending the period at 2 million.”']},
    { h: '19. Comparative graph (pie, bar, table cùng một thời điểm)', p: [
      'Dữ liệu không đổi theo thời gian nên KHÔNG dùng từ xu hướng; dùng cấu trúc so sánh: so sánh bằng (as + adj/adv + as), so sánh hơn (adj-er / more / less + than), so sánh nhất (the + adj-est / the most). Nếu pie/bar có yếu tố thời gian thì đó là Graph with a Trend.',
      'Gấp bội: twice / three times as + much / many / adj + as … (ví dụ: grew three times as rapidly as …).',
      'Cách nói %: less than a fifth = 15%, a fifth = 20%, just under a third = 30%, just over a third = 35%, two fifths = 40%, just over a half = trên 50%, three quarters = 75%, four fifths = 80%.',
      '“Respectively” liệt kê 2 số liệu trong một câu: nêu tên các đối tượng trước, số liệu sau, “respectively” ở cuối câu. Ví dụ: “The salt and saturated fat from dinner accounted for 37% and 42% respectively.”',
      '“Account for” chỉ dùng cho pie chart khi nêu tỉ lệ.',
      'Ví dụ pie chart natri / chất béo / đường: nháp xếp hạng từng biểu đồ rồi gom theo điểm chung. Trend: max fat và sodium = dinner; max sugar = snacks; sodium và fat cùng xu hướng, sugar đối lập. Chia BP1: sodium & saturated fat; BP2: added sugar.',
      'Intro mẫu: “The pie graphs show the proportion of three types of potentially unhealthy ingredients included in different meals.” (cụm “may be unhealthy if eaten too much” được paraphrase thành tính từ potentially unhealthy.)',
      'Overview mẫu: “Overall, the highest levels of salt and saturated fat were observed in dinner, whereas snacks accounted for the highest levels of added sugar.”',
      'BP1 mẫu: “Starting with salt and saturated fat, these two nutrients followed similar consumption patterns. Particularly, dinner experienced the highest levels, accounting for 43% and 37% respectively. This was followed by lunch with 29% sodium and 26% fat. Notably, levels of sodium were the same for breakfast and snacks at 14%, while fat was significantly higher for snacks than it was for breakfast, at 21% compared to 16%.”',
      'BP2 mẫu: “Moving to added sugar, it had roughly opposite consumption patterns. Snacks accounted for the highest levels of sugar at 42%. The next highest was dinner at 23%, followed by lunch at 19%. In contrast, breakfast accounted for the lowest percentage at only 16%.”',
      'Từ nối đã dùng: whereas, in contrast, while (đối lập); particularly (giải thích); notably (nhấn mạnh); followed by (thứ tự). Từ so sánh: similar, opposite, the same.']},
    { h: '20. Mixed charts (hai biểu đồ)', p: [
      'Các cặp thường gặp: table + line, table + bar, table + pie, pie + line, pie + bar, line + bar. Cần kết hợp cả ngôn ngữ xu hướng (Trend graph) và ngôn ngữ so sánh (Comparative graph).',
      'Chia thông tin: hai biểu đồ về chủ đề khác nhau thì mỗi biểu đồ một đoạn Body. Cũng có thể chia theo thời gian hoặc theo cặp tương đồng; điều quan trọng là mạch phát triển rõ ràng. Mở mỗi đoạn bằng từ báo hiệu: “Starting with [biểu đồ 1], …”, “Turning to [biểu đồ 2], …”.',
      'Ví dụ: bảng và pie chart về ngân sách cảnh sát 2017–2018 (bảng = nguồn tiền; pie = phân bổ chi tiêu). Trend: nguồn tiền cao nhất = chính phủ; lương = chi lớn nhất nhưng giảm.',
      'Intro mẫu: “The table shows how a police force in a British region was financed between 2017 and 2018, while the pie charts show the distribution of those funds during the same period.”',
      'Overview mẫu: “Overall, the police received the most funding from the government in both years; meanwhile, police officer and staff wages, albeit the highest in both years, decreased.”']},
    { h: '21. Man-made process (quy trình nhân tạo)', p: [
      'Mô tả quá trình sản xuất một sản phẩm. Pre-writing: nhìn tên (topic) và biểu đồ (thời lượng, tên các thành phần, mũi tên, thông tin thêm). Key features trả lời 5 câu: loại quy trình gì? có mấy bước? diễn ra ở đâu? sản phẩm thay đổi thế nào? có gộp bước thành giai đoạn chính (main stages) được không?',
      'Gọi tên giai đoạn bằng thuật ngữ chung (umbrella terms): crushing, drying, evaporating, farming, growing, harvesting, processing, purifying, juicing, heating, producing, transporting, condensing. Ví dụ nhà máy địa nhiệt: bước 1–3 gộp thành “below ground”, bước 4–5 gộp thành “above ground”; sản phẩm: cold water → hot water → steam → electricity.',
      'Intro – 3 cách (S = sản phẩm): (1) how + S + is/are + V-pII + from …; (2) how to + V + O + from …; (3) the steps involved in + V-ing + O + from …. Ví dụ: “The process shows how electricity is produced from geothermal energy / how to produce electricity from geothermal energy / the steps involved in producing electricity from geothermal energy.”',
      'Overview: nhóm các bước thành main stages với comprise / consist of / involve (comprise + N; consist of / involve + N hoặc V-ing). Không chỉ nêu điểm đầu và điểm cuối vì examiner sẽ nhận xét “could be improved by a more detailed overview”. Từ hay dùng: raw material, ingredients (nguyên liệu là đồ ăn), remove, extract, allow.',
      'Overview mẫu (địa nhiệt): “Overall, there are five main stages in the process, from cold water being pumped down a well deep underground, through the use of injection and production wells, to electricity being produced by a generator to provide electrical power for the grid.”']
      , l: ['Từ nối bước: đầu – First, / First of all, / To begin with, / Initially, / The first step is that; giữa – Subsequently, / After that, / At this point, / Following this, / The next step is that, / And then, / After which; cuối – Finally, / The last step is. Band 7+ cần thay đổi vị trí từ nối trong câu.', 'Dùng thể bị động cho các bước (đảo chủ ngữ – tân ngữ, động từ to be + V-pII), vì tập trung vào hành động chứ không vào người làm. Không bị động hoá: hiện tượng tự nhiên và nội động từ (appear, arrive, become, come, disappear, go, jump).', 'Mục đích: to V, in order to, so as to, so that (S + V + so that + S + modal + V). Ví dụ: “Steam is channelled to a turbine to create electricity.”', 'Tránh lặp: mệnh đề quan hệ (“…to a turbine, which creates electricity” / “which allows electricity to be created”) và cấu trúc Once / After / When + S + have/has + V-pII, S + V (không dùng modal trong mệnh đề có once/after/when).', 'Hình ảnh lạ không biết từ: (1) bắt đầu bằng một danh từ gần giống (tower); (2) thêm 1–2 tính từ (tall tower); (3) nói chức năng (that distributes electricity to other areas). → “A tall tower that distributes electricity to other areas.”']},
    { h: '22. Natural process (vòng đời tự nhiên)', p: [
      'Vòng đời / quá trình phát triển của sinh vật; còn gọi là cyclical process (vòng lặp). Dùng thể CHỦ ĐỘNG vì không có chủ thể thực hiện hành động. Vẫn dùng cấu trúc mục đích, mệnh đề quan hệ, after/once/when như man-made process.',
      'Intro – 3 cách: (1) The process shows the stages in the life cycle of + [tên]; (2) The process shows how a/an/the + [tên] + grows during its lifespan; (3) The process shows the growth of + [tên].',
      'Key features: có bao nhiêu giai đoạn, mỗi giai đoạn kéo dài bao lâu, diễn ra ở đâu, hình dạng/kích thước thay đổi ra sao. Với vòng đời bướm Monarch: thay đổi về thời gian, môi trường sống và kích thước/tên gọi; chia thành 2 key stages (trứng → sâu → nhộng; bướm trưởng thành → quay lại đẻ trứng).',
      'Thời gian: takes, lasts, spends, during this phase/period, at/during this stage/time. Mô tả một khoảng thời gian thì ưu tiên period/stage/time, đừng viết “takes 4–7 days to break out of eggs” vì sai nghĩa; nên viết “During a period of 4 to 7 days, the eggs hatch into caterpillars”.',
      'Thay đổi thể chất: become, change, develop, grow, turn into. “Evolve” = tiến hoá lâu dài để thích nghi môi trường; “transform” = biến thành dạng hoàn toàn mới. Không dùng tính từ/trạng từ cảm xúc (huge, beautiful…) vì là ý kiến cá nhân.',
      'Kích thước: between … and …, grow to …, reach up to … (ví dụ “The adult butterfly can reach up to 10 centimetres in size”). Số có thể viết bằng chữ hoặc chữ số.',
      'Thiếu từ (dưới 150) là lỗi phổ biến: tự hỏi có bỏ sót key feature nào không, ngôn ngữ có quá ngắn gọn không, đã đa dạng cấu trúc câu chưa.']
      , l: ['Overview mẫu: “Overall, the life cycle of this insect comprises four main stages, transforming from an egg to a caterpillar and ultimately into an adult Monarch butterfly within approximately 6 to 10 weeks.”', 'Cohesive devices trong bài mẫu: Overall; ultimately; after; at this point; finally; once (mệnh đề thời gian).', 'Từ chỉ thời gian: within approximately 6 to 10 weeks, around 4–7 days, for up to 15 days.', 'Cuối bài: “restarting the cycle again” nhấn mạnh vòng lặp.']},
    { h: '23. Map (bản đồ)', p: [
      'So sánh 2 bản đồ của cùng một khu vực ở hai thời điểm (năm cụ thể, trước/sau, hiện tại/kế hoạch). Hai loại: bản đồ khu vực và sơ đồ địa điểm; cách làm giống nhau, nhưng la bàn (to the north/east…) chỉ hợp để tả khu vực lớn, không hợp với địa điểm nhỏ trong một toà nhà.',
      'Noticing details: Topic, Place, Time + Key (chú thích), Scale (tỉ lệ), Compass (la bàn). Bản đồ không có la bàn vẫn được dùng các hướng; chỉ cần tự nháp la bàn.',
      'Key features: thay đổi chính; thứ được mở rộng; thu nhỏ; được cải thiện/thay đổi; bị phá bỏ; bị thay thế; mới thêm; giữ nguyên (similarities). Gom bằng umbrella terms để tránh liệt kê quá dài.']
      , l: ['Umbrella terms: natural features, types of buildings or structures, parts of a building, indoor spaces, outdoor spaces, facilities, transport, furniture, building materials, amenities, accommodation, access.', 'Ví dụ gom: bus station + dual carriageway = transport; housing + new housing = accommodation; shopping centre + car park + park = facilities.', 'Chia đoạn: 2 bản đồ → mỗi bản đồ một Body (theo thời gian); band thấp không nên chia theo địa lý vì dễ thành liệt kê. Không sai nếu chia theo xu hướng thay đổi hoặc địa lý, miễn là logic.', 'Intro: dùng prior to / following + N. “The maps below show the centre of a small town called Islip as it is now, and plans for its development.” → “The maps show Islip town centre prior to and following its planned development.”', 'Overview: nhấn mạnh thay đổi chính bằng umbrella terms, dùng bị động và đa dạng thì (hiện tại đơn + tương lai); dùng expect to / be set to / be planned to cho tương lai. Mẫu: “Overall, significant changes are expected in the layout of this town centre, with the addition of facilities and accommodation. Moreover, the transport system is set to undergo upgrades.”', 'Vị trí: at the front of, at the back of, behind, between, in front of, opposite, next to, on the right/left of; hướng: in the + [hướng] + of the map; to the + [hướng] + of + [địa điểm]. Không cần nêu vị trí chính xác của mọi thứ, chỉ khi giúp nhấn mạnh thay đổi chính.', 'Mạo từ: a/an cho đối tượng chưa xác định; the khi đã xác định. “There is a school at the southern boundary. The school has remained unchanged.”', 'Tăng kích thước: enlarge, expand, extend. Phá bỏ: cut down (cây), demolish, knock down, pull down, remove. Xây mới: build, construct, erect, introduce. Thay thế: convert, make into, transform, turn into, redevelop. Xu hướng chung: industrialise, modernise, urbanise.', 'Từ nối bản đồ 1: Prior to development / construction, In/at + [năm]; In its current state. Bản đồ 2: As part of the development programme, Following construction, In the proposed changes. Chuyển ý: In terms of + [umbrella term], Regarding facilities, Finally.', 'Ví dụ câu: “The old bridge was demolished and replaced.” “The land will be used to construct a hotel.” “The train station has been redeveloped into a pub.” “The garden is planned to be expanded.”']},
    { h: '24. Check bài (editing → proofreading)', p: [
      'Vì đã lập dàn ý nên chỉ cần tập trung sửa ngữ pháp và dùng từ, theo 2 bước: Editing & correcting, rồi Proofreading.',
      'Editing: nhẩm lại bài, chỗ nào đọc ấp úng thì sửa. Thi giấy: chữ phải dễ đọc, khoảng 11–15 chữ một dòng để tránh dính chữ. Thi máy: kiểm tra lỗi gõ sai phím.',
      'Proofreading: lỗi nhỏ như dấu câu, dùng từ; cuối cùng đếm từ, tối thiểu 150 từ.',
      'Các loại lỗi hay gặp (theo bài mẫu cà phê): danh từ số ít / nhiều (café → cafés, figure → figures); hoà hợp chủ – vị (was → were); dùng từ chính xác hơn (“the most” → “the highest share of consumers”); sắp xếp thông tin cho đúng thứ tự từ cao xuống thấp.']}
  ];
  G.w1.sections = G.w1.sections.concat(add);

  /* ================= BÀI MẪU + ĐỀ MỚI ================= */
  // Bài mẫu cho đề đã có (Yemen / Italy)
  const yem = D.writing.find(x => /Yemen/.test(x.title || ''));
  if (yem) yem.sample = { note: 'Bài mẫu 213 từ, dạng pie chart có xu hướng (mixed chart).', text:
`The pie graphs compare the proportions of Italian and Yemeni citizens in three age groups in 2000 and provide predictions for 2050.

Overall, both nations are predicted to have aging populations within the 50-year period. Notably, Yemen had a higher young population in 2000, a trend expected to continue in 2050.

In Yemen, the population was relatively young in 2000, with just over half under 14. The 15-59 age group followed closely at 46.3%, while only 3.6% of Yemeni citizens were 60 or over. In 50 years, the youngest category is expected to fall by around 13%, while the other two groups are set to rise. Notably, it is anticipated that the majority of inhabitants will be aged 15 to 59 (57.3%).

Turning to Italy, the largest percentage in 2000 was 15-59-year-olds, making up two-thirds of the total (61.6%). Conversely, remaining age groups were much lower with 14.3% under 14 and 24.1% 60 or above. By 2050, it is forecast that both the youngest and middle categories will have declined to 11.5% and 46.2% respectively, while the oldest age group is predicted to increase twofold to 42.3%. This directly contrasts with Yemen, where less than 6% of the population will be 60 or older.` };

  const S = 'Summarise the information by selecting and reporting the main features, and make comparisons where relevant.\n\nWrite at least 150 words.';
  const NOIMG = ' (Chưa có ảnh đề gốc: số liệu dưới đây được suy ra từ bài mẫu của bài giảng, có thể lệch nhẹ so với biểu đồ thật.)';

  D.writing.push(
    { title: 'Line graph – Lý do người dân chuyển đến thủ đô (2000–2015)', type: 'Line graph (xu hướng)', kind: 'w1', img: 'img/w1-capital-line.png',
      prompt: 'The line chart below shows the results of a survey giving the reasons why people moved to the capital city of a particular country.\n\n' + S,
      data: 'Biểu đồ đường, 2000–2015, 4 lý do chuyển đến thủ đô: employment (việc làm), study (học tập), family and friends (gia đình và bạn bè), adventure (trải nghiệm phiêu lưu). Đơn vị: số người. Employment luôn cao nhất trong 10 năm đầu: tăng vọt lên khoảng 85.000 năm 2005, đạt đỉnh 92.000 năm 2010, rồi giảm nhẹ còn dưới 90.000 năm 2015. Study: khoảng 25.000 năm 2000, khoảng 55.000 năm 2010 (gần như song song xu hướng tăng của employment), rồi tăng thêm khoảng 35.000 lên gần 90.000 năm 2015 (ngang hạng cao nhất với employment). Family and friends: tăng gấp đôi lên 22.000 năm 2010 rồi đi ngang đến 2015; điểm xuất phát bằng adventure. Adventure: tăng đều nhất, lên 15.000 năm 2015 và luôn thấp nhất.' + NOIMG,
      sample: { note: 'Bài mẫu 225 từ.', text:
`The line graph shows the key motivations for people relocating to the capital of a specific country between 2000 and 2015.

Overall, except for 'employment', there was an increase in each of the four reasons for moving over the period in question. Additionally, while relocating for work was consistently the most popular reason, adventurous experiences were the least cited motivation.

In the first decade, the figure of people relocating for work was significantly higher than for the other reasons listed. After surging to around 85,000 in 2005, it slowly reached its peak of 92,000 in 2010. Notably, the number of people moving for the purpose of study almost exactly mirrored the upward trend of 'employment' during this period, rising from 25,000 initially to approximately 55,000 ten years later. For the last five years, while the former had jumped by approximately 35,000, the latter had slowly decreased to the joint-highest of just under 90,000.

Turning to 'family and friends', this category saw a two-fold increase to reach 22,000 in 2010, before leveling off until the end of the period. Meanwhile, starting at the same point as 'family and friends', the number of people relocating for 'adventure' reasons had the steadiest rise of all four categories (to 15,000 in 2015). However, it remained the lowest throughout the fifteen-year period.` } },

    { title: 'Bar chart – Top 10 nước sản xuất và tiêu thụ điện (2015)', type: 'Bar chart (so sánh)', kind: 'w1', img: 'img/w1-electricity-bar.png',
      prompt: 'The bar chart below shows the top ten countries for the production and consumption of electricity in 2015.\n\n' + S,
      data: 'Biểu đồ cột ghép, đơn vị: tỉ kWh (billion kWh), năm 2015, 10 nước, mỗi nước 2 cột: sản xuất (production) và tiêu thụ (consumption). China: 5.398 / 5.322. United States: 4.099 / 3.866. Russia: sản xuất 1.057, tiêu thụ khoảng 1.040 (là nước đứng thứ ba, duy nhất vượt 1.000). Republic of Korea thấp nhất: 485,1 / 449,5. Germany là nước duy nhất tiêu thụ nhiều hơn sản xuất: tiêu thụ 582,5, cao hơn sản xuất khoảng 56 tỉ kWh (sản xuất khoảng 526). Brazil, France, Canada, India, Japan, (Germany): sản xuất khoảng 526 đến 937; tiêu thụ khoảng 455 đến 857.' + NOIMG,
      sample: { note: 'Có 2 bài mẫu cùng đề (mỗi bài 200 từ), chia đoạn khác nhau: Option 1 chia theo nhóm nước (top 2 / còn lại), Option 2 chia theo chỉ số (sản xuất / tiêu thụ). Cả hai đều hợp lý.', text:
`OPTION 1
The bar graph illustrates the ten countries that produced and consumed the most electricity in 2015.

Overall, energy production was consistently higher than energy consumption in most countries, except Germany. Additionally, China and the United States were by far the leading producers and consumers of electricity.

Focusing on the top two countries, China produced and consumed the most energy among all the nations, with a production of 5,398 billion kWh and a consumption of 5,322 billion kWh. The United States followed closely, recording an output of 4,099 billion kWh and a usage of 3,866 billion kWh.

The remaining countries had significantly lower electricity figures, with Russia topping the list, generating and using about 1,040 billion kWh. In contrast, the Republic of Korea had the lowest electricity production and consumption at 485.1 and 449.5 billion kWh, respectively. For Brazil, France, Canada, India, and Japan, their electricity generation ranged from around 526 to 937 billion kWh, while their usage varied between approximately 455 and 857 billion kWh. Notably, Germany was the only country where demand exceeded supply, consuming 582.5 billion kWh, almost 56 billion kWh higher than its production.

OPTION 2
The bar graph illustrates the ten countries that produced and consumed the most electricity in 2015.

Overall, energy production was consistently higher than energy consumption in most countries, except Germany. Additionally, China and the United States were by far the leading producers and consumers of electricity.

Regarding electricity generation, China produced the most electricity at 5,398 billion kWh, followed by the US with 4,099 billion kWh. Among the other eight countries, only Russia had an output surpassing 1,000 billion kWh, at 1,057 billion kWh. In contrast, the Republic of Korea had the lowest production at 485.1 billion kWh. Finally, the electricity outputs of Germany, Brazil, France, Canada, India and Japan ranged from roughly 526 to 937 billion kWh.

Turning to electricity consumption, China had the highest usage at 5,322 billion kWh, surpassing the US by about 1,459 billion kWh. Conversely, the Republic of Korea again had the lowest at 449.5 billion kWh. Considering the remaining nations, a variation of around 455 to 857 billion kWh was observed in Brazil, France, Canada, Germany, India and Japan. Notably, Germany was unique in that its energy consumption exceeded its production by approximately 56 billion kWh.` } },

    { title: 'Table + Pie chart – Lương theo ngành (2004) và phân bố sinh viên tốt nghiệp', type: 'Mixed chart (table + pie)', kind: 'w1', img: 'img/w1-income-table-pie.png',
      prompt: 'The table shows the average annual income of people working in different sectors in 2004, and the change from 2003. The pie chart shows the distribution of graduates in the different sectors.\n\n' + S,
      data: 'Bảng (2004, thu nhập trung bình năm và % thay đổi so với 2003): Public services 92.000 (+3,7%); Finance 83.000 (+2,9%); Transportation 81.000 (khoảng +4%); Wholesale and retail trade 77.000 (+8,4%, tăng nhiều nhất); Manufacturing 52.000 (khoảng +4%); Agriculture 40.000 (+2,31%, thấp nhất). Biểu đồ tròn (phân bố sinh viên tốt nghiệp): Public services khoảng 30% (khoảng một phần ba, nhiều nhất); Agriculture 25%; Manufacturing 20%; Transportation 10%; Wholesale and retail trade 10%; Finance 5% (ít nhất).' + NOIMG,
      sample: { note: 'Bài mẫu 198 từ, mixed chart (table + pie): mỗi biểu đồ một Body. Lưu ý trong bài mẫu có vài chỗ chưa chuẩn (ví dụ dùng dấu chấm phân cách hàng nghìn kiểu 92.000), bạn có thể dùng làm bài tập tìm lỗi.', text:
`The table shows the average yearly salary in 2004 among employees in six different sectors and the percentage change compared to 2003. The pie graph illustrates how graduates have been distributed across these six industries.

Overall, all sectors saw salary increases, with public services workers earning the most and wholesale and retail trade experiencing the highest increase. Additionally, the largest share of graduates worked in public services, whereas finance was the least chosen sector.

Starting with the table, public services workers were the highest earners at 92.000, an increase of 3.7%, Conversely, the lowest earners were in agriculture with 40.000, only increasing by 2.31%. Meanwhile, wholesale and retail trade saw the largest change at 8.4%, with annual income reaching 77.000. For those in transportation and manufacturing, salaries were 81.000 and 52.000 respectively, both rising by around 4%. Notably, although finance workers were well-paid at 83.000, their pay only grew by 2.9%.

Turning to the pie graph, roughly one-third of all graduates entered public services. Similarly, agriculture and manufacturing combined attracted nearly half of the graduates, at 25% and 20% respectively. Transportation and wholesale and retail trade had the same proportion of 10%, twice as high as in finance.` } },

    { title: 'Process (nhân tạo) – Trồng và chế biến dứa', type: 'Man-made process', kind: 'w1', img: 'img/w1-pineapple-process.png',
      prompt: 'The diagram below shows the process of growing and preparing pineapples and pineapple products.\n\n' + S,
      data: 'Sơ đồ quy trình nhân tạo gồm 2 giai đoạn chính: (1) Trồng dứa: trồng ở nhiệt độ 23–30°C, mỗi cây giống (crown) cách nhau 26 cm; sau 7 tháng quả lớn và được phun ethaline; thêm 5 tháng nữa để chín hoàn toàn; thu hoạch khi quả nặng khoảng 2 kg và cao khoảng 30 cm. (2) Chế biến: rửa, phân loại thành 3 nhóm theo kích cỡ; quả nhỏ và vừa bị cắt ngọn và gọt vỏ; quả nhỏ đi qua máy ép lấy nước dứa (juice); quả vừa được cắt lát để đóng hộp (canned pineapples); quả lớn nhất được phủ sáp, đóng thùng và vận chuyển bằng tàu hàng ra nước ngoài (whole fruits for export). Ba sản phẩm: juice, canned pineapples, whole fruits for export.' + NOIMG,
      sample: { note: 'Bài mẫu 180 từ. Chú ý overview chia 2 giai đoạn + 3 sản phẩm (dùng “namely”), thể bị động xuyên suốt.', text:
`The diagram illustrates the stages of cultivating pineapples then producing different pineapple goods.

Overall, the process can be divided into two stages: the growing of the pineapples and the processing of the fruit into three different products, namely juice, canned pineapples, and whole fruits for export.

In the cultivation stage, pineapples are planted in temperatures ranging from 23°C to 30°C, with each crown ideally spaced at 26 cm intervals. After seven months, the fruits have grown in size and are sprayed with ethaline. Five additional months are then needed for them to reach full maturity. The pineapples are finally harvested when they reach around 2 kg and 30 cm in height.

Regarding the production process, the pineapples are washed and sorted into three groups based on size. The smaller and medium-sized pineapples have their tops cut off and their rinds peeled. The former then proceed through extractors to produce pineapple juice, while the latter are sliced and prepared for canning. As for the largest pineapples, they are coated with wax before being packed into crates and shipped via freighter overseas.` } },

    { title: 'Map – Khu công nghiệp chuyển thành khu dân cư', type: 'Map', kind: 'w1', img: 'img/w1-industrial-map.png',
      prompt: 'The maps below show how the industrial area will change into a housing area in the future.\n\n' + S,
      data: 'Hai bản đồ: hiện tại và kế hoạch tương lai. HIỆN TẠI: đường chính bao quanh khu đất; lối vào và nhà tiếp tân (entrance and reception) ở ranh giới phía bắc; nhà máy (factory) ở phía đông; các công trình đóng gói và kho (packing and storage) ở phía tây; các khối văn phòng lớn (office blocks) và căng tin (canteen) ở phía nam. TƯƠNG LAI: lối vào và tiếp tân được thay bằng công trình lớn hơn gồm ba căn nhà 2 phòng ngủ và vườn chung (communal gardens); khu đóng gói và kho được thay bằng một căn nhà 3 phòng ngủ và một căn nhà 4 phòng ngủ; nhà máy phía đông được chuyển thành căn hộ (apartments), có bãi đỗ xe mới xây ở phía bắc; văn phòng và căng tin được thay bằng nhà để xe (parking garages); đường chính bao quanh được giữ nguyên.' + NOIMG,
      sample: { note: 'Bài mẫu 184 từ, chia theo thời gian (hiện tại / sau phát triển). Chú ý thì hiện tại cho bản đồ 1 và tương lai (will) cho bản đồ 2.', text:
`The two maps illustrate the proposed plans for the transformation of an industrial site into a residential area.

Overall, the industrial area will completely change, with the renovation and addition of accommodation and amenities designed for residential use.

At present, a main road goes around the site whereas an entrance and reception building is located on the northern boundary of the site. Meanwhile, a factory currently sits on the eastern side of the map, with structures for packing and storage situated on the western side. Finally, large office blocks and a canteen are placed in the south.

Following development, the entrance and reception will be replaced by a larger structure, housing three 2-bedroom houses and communal gardens. Similarly, the plan includes the construction of a 3-bedroom house and a 4-bedroom house where the packing and storage buildings currently stand. In the east, the factory will be turned into apartments, with a new parking area being built to the north. Additionally, the proposal also suggests the substitution of the offices and canteen for parking garages. Notably, the main road surrounding the area will be retained.` } }
  );

  /* Bài mẫu cho các đề có ảnh chỉ có ở bài giảng (bar chart cà phê, pie dinh dưỡng, bảng+pie ngân sách cảnh sát, vòng đời Monarch, địa nhiệt, Islip)
     được đưa vào dạng “Bài mẫu trong bài giảng” để xem. */
  D.writing.push(
    { title: 'Bài mẫu bài giảng – Bar chart cà phê & trà ở 5 thành phố Úc', type: 'Bài mẫu bài giảng', kind: 'w1', img: 'img/w1-coffee-bar.png',
      prompt: 'The chart below shows the results of a survey about people\'s coffee and tea buying and drinking habits in five Australian cities.\n\n' + S,
      data: 'Biểu đồ cột (%), 5 thành phố, 3 nhóm, thời gian: 4 tuần gần nhất. Café (went to a café): Sydney, Melbourne, Hobart khoảng trên 60%; Brisbane khoảng 55%; Adelaide khoảng 50%. Instant coffee: Brisbane và Hobart khoảng dưới 55%; Adelaide khoảng 50% (cao hơn tỉ lệ đi café ở Adelaide, nên là lựa chọn phổ biến nhất ở Adelaide); Melbourne và Sydney khoảng 45%. Fresh coffee: Sydney và Melbourne khoảng 45%; Hobart khoảng 40%; Brisbane và Adelaide gần 35%.' + NOIMG,
      sample: { note: 'Bài mẫu đã sửa lỗi trong bài giảng (cafe → cafés, figure → figures, was → were, sắp xếp thứ tự cao → thấp).', text:
`The bar graph shows the percentage of residents' coffee and tea purchasing and consuming habits in five Australian cities in the last 4 weeks.

Overall, visiting a café for coffee or tea was the most popular choice, except in Adelaide. Notably, instant coffee was favored over fresh coffee in all 5 metropolitan areas.

Looking at consumers of tea or coffee at cafés, the highest proportions were recorded in Melbourne, Hobart and Sydney at just over 60%. Brisbane and Adelaide followed closely, standing at close to 55% and 50% respectively.

Turning to instant coffee, Hobart and Brisbane had the highest proportion at just under 55%. Notably, though about 5% lower than those cities, buying instant coffee was the most popular type of purchase in Adelaide. In contrast, Sydney and Melbourne witnessed the lowest percentages of purchasers at approximately 45%, each.

Finally, fresh coffee had the highest share of consumers in Sydney and Melbourne as roughly 45% of citizens were noted to have purchased the product, around 5% higher than in Hobart. Conversely, the figures for Brisbane and Adelaide were the lowest at nearly 35%, each.` } },

    { title: 'Bài mẫu bài giảng – Table + Pie chart: ngân sách cảnh sát 2017–2018', type: 'Bài mẫu bài giảng', kind: 'w1', img: 'img/w1-police-table-pie.png',
      prompt: 'The table and charts below give information on the police budget for 2017 and 2018 in one area of Britain. The table shows where the money came from and the charts show how it was distributed.\n\n' + S,
      data: 'Bảng nguồn tiền (triệu bảng): 2017: tổng 304,7; chính phủ quốc gia (National government) 175,5; thuế địa phương (Local taxes) 91,2; nguồn khác (Others) 38. 2018: tổng 318,6; chính phủ 177,8; thuế địa phương 102,3; nguồn khác 38,5. Biểu đồ tròn phân bổ chi tiêu: 2017: Salaries (lương cảnh sát và nhân viên) 75%, Buildings and transport 17%, Technology 8%. 2018: Salaries 69%, Buildings and transport 17%, Technology 14%.' + NOIMG,
      sample: { note: 'Bài sửa hoàn chỉnh trong bài giảng, mỗi biểu đồ một Body.', text:
`The table illustrates how a police force in a British region was financed between 2017 and 2018, while the pie charts depict the distribution of those funds during the same period.

Overall, the police received the most funding from the government in both years; meanwhile, police officer and staff wages, albeit the highest in both years, decreased.

Starting with funding, in 2017 the total funds received was £304.7 million. Over half of which was from the national government, at £175.5 million while the remaining came from local taxes and other sources, with £91.2 million and £38 million respectively. By 2018, the total budget had grown to £318.6 million. Specifically, the amount from the national government rose slightly to £177.8 million and local taxes contributed £102.3 million. The figure for other sources increased marginally to £38.5 million.

Turning to the expenditure, salaries for officers and staff were the highest in both years, with 75% in 2017 and it fell to 69% in 2018. Technology received 8% initially but the proportion almost doubled to 14% in 2018. Buildings and transport had the same proportion of 17% in each year.` } },

    { title: 'Bài mẫu bài giảng – Natural process: vòng đời bướm Monarch', type: 'Bài mẫu bài giảng', kind: 'w1', img: 'img/w1-monarch-process.png',
      prompt: 'The diagram shows the life cycle of the Monarch butterfly.\n\n' + S,
      data: 'Vòng đời 4 giai đoạn, quay vòng: egg (trứng, đẻ trên cây milkweed, 4–7 ngày) → caterpillar (sâu bướm, ăn lá cây, 2–3 tuần, dài khoảng 2 cm) → chrysalis (nhộng, khoảng 8–15 ngày) → adult butterfly (bướm trưởng thành, kích thước 7–10 cm, tìm hoa hút mật, sống 2–4 tuần, rồi tìm cây milkweed để đẻ trứng, lặp lại chu kỳ). Toàn bộ vòng đời khoảng 6 đến 10 tuần.' + NOIMG,
      sample: { note: 'Bài mẫu bài giảng. Chú ý: thể chủ động, mệnh đề rút gọn (transforming, remaining, reaching, restarting), once / after.', text:
`The process shows the stages in the life cycle of a Monarch butterfly.

Overall, the life cycle of this insect comprises four main stages, transforming from an egg to a caterpillar and ultimately into an adult Monarch butterfly within approximately 6 to 10 weeks.

The Monarch butterfly starts life as an egg, which is laid on milkweed plants. After around four to seven days, the eggs hatch into small caterpillars. These caterpillars continue to feed on the leaves of the plant for 2 to 3 weeks, gradually growing bigger in size. Once the caterpillar has reached approximately 2 centimeters in length, it turns into a chrysalis, remaining in this state for up to 15 days.

By the end of the chrysalis phase, the chrysalis has transformed into an adult Monarch butterfly, reaching a size of roughly 7 to 10 centimeters. At this point, it searches for flowers to feed on nectar. Finally, as the lifespan of these insects is only 2 to 4 weeks, the butterfly eventually flies in search of a milkweed plant to lay its eggs, restarting the cycle again.` } },

    { title: 'Bài mẫu bài giảng – Man-made process: nhà máy điện địa nhiệt', type: 'Bài mẫu bài giảng', kind: 'w1', img: 'img/w1-geothermal-process.png',
      prompt: 'The diagram below shows how geothermal energy is used to produce electricity.\n\n' + S,
      data: 'Quy trình 5 bước: (1) nước lạnh được bơm xuống giếng bơm (injection well) sâu khoảng 4,5 km; (2) đi qua vùng địa nhiệt (geothermal zone), nhiệt từ đá nóng truyền vào nước; (3) nước nóng được bơm lên mặt đất qua giếng thứ hai (production well); (4) trên mặt đất nước nóng vào bình ngưng (condenser) thành hơi nước (steam), hơi nước làm tua-bin (turbine) quay; (5) tua-bin làm máy phát điện (generator) hoạt động, điện được chuyển tới cột điện cao thế (lưới điện quốc gia). Gộp: below ground (bước 1–3) và above ground (bước 4–5).' + NOIMG,
      sample: { note: 'Bài mẫu bài giảng (có Intro, Overview, 2 Body). Chú ý overview nhóm thành main stages.', text:
`The diagram gives information about the steps and equipment used to generate electricity from geothermal energy.

Overall, there are five main stages in the process, from cold water being pumped down a well deep underground, through the use of injection and production wells, to electricity being produced by a generator to provide electrical power for the grid.

The first three stages of this process are largely underground, and begins with cold water at the surface being pumped down the injection well to a depth of about 4.5 kilometers into a geothermal zone, at which point, heat gets transferred from hot rocks to the water. The hot water is then pumped back to the surface through a second well, known as the production well.

Above ground, the hot water reaches a condenser, where it is condensed into steam. At this point, the steam passes into the turbine, which the power of the steam causes to rotate. Finally, this rotating turbine powers the generator, thereby producing electricity for the national grid.` } },

    { title: 'Bài mẫu bài giảng – Map: trung tâm thị trấn Islip', type: 'Bài mẫu bài giảng', kind: 'w1', img: 'img/w1-islip-map.png',
      prompt: 'The maps below show the centre of a small town called Islip as it is now, and plans for its development.\n\n' + S,
      data: 'Hai bản đồ, có la bàn, không có tỉ lệ. HIỆN TẠI: đường chính chạy thẳng qua trung tâm thị trấn, cửa hàng (shops) hai bên đường; phía nam đường chính có các đường nhỏ dẫn tới công viên (park) một bên và trường học (school) bên kia, nhà ở (housing) ở giữa; phía bắc đường chính và cửa hàng có vùng nông thôn (countryside). KẾ HOẠCH: đường hai làn vòng (dual carriageway ring road) đưa xe quanh trung tâm đi bộ, thay thế một phần nông thôn; bến xe buýt (bus station) xây ở phía tây bắc; trung tâm mua sắm (shopping centre) kèm bãi đỗ xe (car park) xây cạnh bến xe buýt, thay cửa hàng cũ; công viên bị thu nhỏ; một khu nhà ở nhỏ mới có đường ngắn dẫn vào; nhà ở phía nam cửa hàng được mở rộng; trường học, nhà ở phía nam đường hai làn và cửa hàng ở trung tâm giữ nguyên.' + NOIMG,
      sample: { note: 'Bài mẫu bài giảng: BP1 = hiện tại, BP2 = kế hoạch. Chú ý dùng will / is expected to / set to.', text:
`The maps show Islip town centre prior to and following its planned development.

Overall, significant changes are expected in the layout of this town centre, with the addition of facilities and accommodation. Moreover, the transport system is set to undergo upgrades.

In its current state, the main road, which has shops on both sides, goes straight through the centre of the town. To the south of the main road, small streets lead to a park on one side and a school on the other, with housing in between, and there is some countryside north of the main road and shops.

In the proposed changes, a dual carriageway ring road will take traffic around the pedestrianized town centre, replacing some countryside. Meanwhile, a bus station will be built in the northwestern side of the map. Regarding facilities, a shopping centre with a car park is expected to be constructed next to the bus station, while the park will witness a reduction in size. In terms of accommodation, there will be a small area of housing fed by a short road and the housing to the south of the shops will be further developed. Finally, the school and housing to the south of the proposed dual carriageway and the shop in the town centre are expected to remain unchanged.` } }
  );
})();
