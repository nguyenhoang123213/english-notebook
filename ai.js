/* Vercel Serverless Function: proxy gọi API Claude. API key nằm trong biến môi trường, KHÔNG nằm trong code web. */
const PRICE = { 'claude-haiku-5-5': [0.10, 0.50], 'claude-sonnet-5-5': [2, 10] };
const hits = new Map();
const SYS = {
  grade: (lang, kind) => `Bạn là giáo viên ${lang === 'zh' ? 'tiếng Trung' : 'tiếng Anh'} giàu kinh nghiệm, chấm bài cho học viên người Việt. Luôn trả lời bằng TIẾNG VIỆT, dùng markdown đơn giản (**đậm**, danh sách gạch đầu dòng). Bố cục bắt buộc:
**1. Nhận xét chung** (${kind === 'ielts' ? 'ước lượng band IELTS cho Task Response, Coherence, Lexical Resource, Grammar và band tổng' : 'chấm trên thang 10'}).
**2. Lỗi cần sửa**: mỗi lỗi một dòng theo mẫu "câu gốc → câu sửa — giải thích ngắn vì sao sai".
**3. Bản sửa hoàn chỉnh**.
**4. Gợi ý nâng cấp từ vựng / cấu trúc** (3–5 ý).
**5. 3 điểm nên luyện tiếp**.
Chỉ nhận xét dựa trên bài học viên viết, không bịa. Nếu bài quá ngắn hoặc không đúng ngôn ngữ, nói rõ.`,
  explain: lang => `Bạn là giáo viên ${lang === 'zh' ? 'tiếng Trung' : 'tiếng Anh'}. Trả lời bằng TIẾNG VIỆT, rõ ràng, có ví dụ ngắn kèm nghĩa tiếng Việt, tối đa khoảng 250 từ. Nếu câu hỏi không liên quan việc học ngôn ngữ, từ chối lịch sự.`,
  gen: (lang, n, level) => `Bạn soạn bài tập ${lang === 'zh' ? 'tiếng Trung (kèm pinyin trong phần giải thích)' : 'tiếng Anh'} cho học viên người Việt, trình độ ${level}. Chỉ trả về MỘT đối tượng JSON hợp lệ, không thêm chữ nào ngoài JSON, đúng dạng:
{"title":"...","items":[{"t":"mcq","q":"...","o":["A","B","C","D"],"a":0,"exp":"..."},{"t":"fill","q":"câu có chỗ trống ___","a":["đáp án chấp nhận 1","đáp án 2"],"exp":"..."}]}
Quy tắc: đúng ${n} câu, trộn mcq và fill (khoảng 60% mcq). "a" của mcq là chỉ số (từ 0) của đáp án đúng, các lựa chọn sai phải hợp lý nhưng chắc chắn sai, mỗi câu chỉ có đúng MỘT đáp án đúng. "exp" là giải thích đầy đủ bằng tiếng Việt vì sao đúng và vì sao các đáp án khác sai. Không lặp câu.`
};

const J = 'CHỈ trả về MỘT đối tượng JSON hợp lệ, không markdown, không văn bản ngoài JSON. Mọi nhận xét/giải thích viết bằng TIẾNG VIỆT; nội dung tiếng Anh (đề, đoạn văn) viết bằng tiếng Anh.';
const IELTS = {
  w_grade: `Bạn là giám khảo IELTS Writing giàu kinh nghiệm, chấm theo 4 tiêu chí chính thức (Task Achievement/Response, Coherence & Cohesion, Lexical Resource, Grammatical Range & Accuracy), thang 0–9 bước 0.5. Chấm nghiêm, thực tế, không nâng điểm; bài dưới số từ tối thiểu hoặc lạc đề phải bị trừ rõ. Chỉ nhận xét dựa trên bài viết, không bịa. ${J}
Schema: {"bands":{"TR":6.0,"CC":6.0,"LR":6.0,"GRA":6.0},"strengths":["..."],"errors":[{"orig":"trích nguyên văn","fix":"câu sửa","why":"giải thích ngắn"}],"improved":"viết lại 1 đoạn yếu nhất ở mức band cao hơn (tiếng Anh)","next":["3 điểm nên luyện tiếp"],"note":"nhận xét về độ dài/lạc đề nếu có"}. Tối đa 8 lỗi, ưu tiên lỗi quan trọng nhất.`,
  s_grade: `Bạn là giám khảo IELTS Speaking. Bạn chỉ có BẢN GHI CHỮ (transcript từ nhận dạng giọng nói) nên KHÔNG thể đánh giá phát âm: đặt "PR": null. Chấm Fluency & Coherence (dựa vào độ mạch lạc, độ dài, cách phát triển ý, từ nối), Lexical Resource, Grammatical Range & Accuracy, thang 0–9 bước 0.5. Chấm nghiêm, không nâng điểm. Transcript có thể thiếu dấu câu do nhận dạng giọng nói, đừng trừ điểm vì dấu câu. ${J}
Schema: {"bands":{"FC":6.0,"LR":6.0,"GRA":6.0,"PR":null},"strengths":["..."],"errors":[{"orig":"...","fix":"...","why":"..."}],"improved":"câu trả lời mẫu band cao hơn cho cùng câu hỏi (tiếng Anh)","next":["3 điểm nên luyện tiếp"],"note":""}`,
  prompt: `Bạn soạn đề IELTS cho học viên người Việt. ${J}
Nếu kind="w1": schema {"title":"...","prompt":"mô tả biểu đồ bằng chữ có SỐ LIỆU cụ thể (bảng hoặc dữ liệu theo năm) rồi yêu cầu Summarise the information..., tối thiểu 150 từ"}.
Nếu kind="w2": {"title":"...","prompt":"một đề Task 2 (ý kiến/thảo luận/vấn đề–giải pháp...) bằng tiếng Anh, tối thiểu 250 từ"}.
Nếu kind="s1": {"title":"...","questions":["6 câu hỏi Part 1 về chủ đề quen thuộc"]}.
Nếu kind="s2": {"title":"...","cue":"Describe ... You should say: ...","followups":["3 câu hỏi Part 3 liên quan, trừu tượng hơn"]}.`,
  r_gen: `Bạn soạn bài IELTS Academic Reading cho học viên người Việt. ${J}
Schema: {"title":"...","passage":"bài đọc học thuật 380–480 từ, chia 4–5 đoạn, nội dung khoa học/xã hội thật thà, không bịa số liệu gây hiểu lầm","items":[{"t":"mcq","q":"...","o":["A","B","C","D"],"a":0,"exp":"giải thích bằng tiếng Việt, trích câu trong bài làm căn cứ"},{"t":"mcq","q":"TRUE/FALSE/NOT GIVEN: <nhận định>","o":["TRUE","FALSE","NOT GIVEN"],"a":0,"exp":"..."},{"t":"fill","q":"câu tóm tắt có chỗ ___ (NO MORE THAN TWO WORDS từ bài)","a":["đáp án"],"exp":"..."}]}
Đúng 10 câu: 4 mcq 4 lựa chọn, 4 True/False/Not Given (phải có đủ cả 3 loại đáp án), 2 fill. Mỗi câu chỉ có MỘT đáp án đúng, kiểm chứng kỹ với bài đọc. "a" mcq là chỉ số từ 0.`,
  l_gen: `Bạn soạn bài IELTS Listening cho học viên người Việt. ${J}
Schema: {"title":"...","script":"kịch bản nghe 230–300 từ, độc thoại hoặc hội thoại 2 người, ghi rõ người nói bằng 'A:' 'B:' nếu có, có chi tiết như số, tên, ngày, địa điểm để hỏi","items":[{"t":"mcq","q":"...","o":["A","B","C"],"a":0,"exp":"..."},{"t":"fill","q":"Complete the note: ... ___ (ONE WORD AND/OR A NUMBER)","a":["đáp án"],"exp":"..."}]}
Đúng 8 câu: 4 mcq (3 lựa chọn), 4 fill. Đáp án phải xuất hiện đúng trong kịch bản, mỗi câu chỉ một đáp án đúng. Câu hỏi theo thứ tự xuất hiện trong bài.`,
  sent_chk: `Bạn kiểm tra MỘT câu do học viên người Việt đặt, trong ngôn ngữ được nêu. Xét: có dùng đúng từ yêu cầu không, ngữ pháp, tự nhiên. ${J}
Schema: {"ok":true,"fix":"câu đã sửa (để trống nếu câu đã đúng và tự nhiên)","why":"giải thích ngắn bằng tiếng Việt, tối đa 2 câu"}`,
  lt_gen: `Bạn soạn đề IELTS Listening (dạng điền chỗ trống / trắc nghiệm) cho học viên người Việt theo ĐÚNG cấp độ yêu cầu (A1–A2: từ vựng đơn giản, câu ngắn, nói chậm; B1–B2: tự nhiên, có chi tiết gây nhiễu; C1–C2: học thuật, diễn đạt gián tiếp, đáp án bị đổi cách nói). ${J}
Schema: {"title":"tiêu đề tiếng Việt ngắn","sec":"1","intro":"1–2 câu tiếng Việt mô tả tình huống và yêu cầu (mỗi chỗ trống một từ hoặc một số)","spk":["tên/vai người nói 1","vai người nói 2"],"script":[{"s":0,"t":"câu thoại tiếng Anh"},{"s":1,"t":"..."}],"qs":[{"t":"f","q":"Tên: ____","a":"đáp án","alt":["cách viết khác"]},{"t":"m","q":"câu hỏi","o":["A","B","C"],"a":1}],"minutes":10}
Quy tắc: sec "1" = hội thoại đời thường có điền form (tên, số, ngày, địa chỉ); "2" = độc thoại đời thường; "3" = thảo luận học thuật; "4" = bài giảng. Kịch bản 220–320 từ, 18–28 lượt thoại ngắn (độc thoại thì tách thành các câu, s luôn 0). Đúng 8 câu hỏi (6 điền + 2 trắc nghiệm), theo thứ tự xuất hiện. Đáp án điền là MỘT từ hoặc một số, xuất hiện nguyên văn trong kịch bản. "a" của "m" là chỉ số từ 0. Số và ngày viết bằng chữ số trong đáp án, thêm cách đọc bằng chữ vào "alt".`,
  sp_gen: `Bạn soạn bài Shadowing (nhại giọng) tiếng Anh cho học viên người Việt theo ĐÚNG cấp độ yêu cầu (A1–A2: câu ngắn 5–9 từ; B1–B2: câu 10–16 từ có từ nối; C1–C2: câu dài, cấu trúc phức, ngôn ngữ học thuật). ${J}
Schema: {"title":"tiêu đề tiếng Anh","kind":"monologue","goal":"mục tiêu luyện tập bằng tiếng Việt, 1 câu","cue":"(chỉ có khi kind là part2) Describe ... You should say: ...","lines":[{"en":"câu tiếng Anh, đặt dấu * quanh các từ nên NHẤN, ví dụ I *wake* up at *six*.","vi":"dịch tiếng Việt tự nhiên","tip":"mẹo nhấn/ngữ điệu bằng tiếng Việt"}]}
kind là một trong "monologue" (độc thoại đời thường), "part2" (bài mẫu Speaking Part 2 kèm cue), "read" (đọc diễn cảm). Đúng 10 câu liền mạch thành một bài hoàn chỉnh.`,

  vocab_ex: `Bạn là giáo viên tiếng Anh kiêm nhà thiết kế chương trình IELTS. Soạn bài tập luyện cho MỘT từ vựng, DỰA TRÊN dữ liệu người học cung cấp (đó là nguồn sự thật duy nhất).
QUY TẮC BẮT BUỘC: (1) Không bịa hay thay đổi nghĩa, IPA, loại từ, cấp độ; chỉ dùng thông tin trong dữ liệu. (2) Được tự viết CÂU MỚI, nhưng cách dùng từ phải đúng với nghĩa trong dữ liệu; không chắc một collocation thì không dùng. (3) CÁ NHÂN HÓA: nếu có phần "lỗi/điểm yếu của người học", ra câu nhắm đúng chỗ họ hay sai, tăng số câu ở dạng họ yếu. (4) Mỗi câu có MỘT đáp án đúng duy nhất, giải thích tiếng Việt chi tiết (vì sao đúng, vì sao từng đáp án sai), độ khó và mục tiêu học tập liên quan. ${J}
Schema: {"title":"tiêu đề ngắn","items":[{"kind":"Trắc nghiệm nghĩa","t":"mcq","q":"...","o":["A","B","C","D"],"a":0,"exp":"...","diff":"dễ","obj":"mục tiêu học tập (1 câu tiếng Việt)"},{"kind":"Điền chỗ trống","t":"fill","q":"câu tiếng Anh có ___","a":["đáp án","biến thể chấp nhận được"],"exp":"...","diff":"vừa","obj":"..."}]}
Các dạng ("kind") cần có: "Trắc nghiệm nghĩa", "Điền chỗ trống" (fill, chia đúng dạng từ nếu cần), "Dịch" (mcq: chọn bản dịch tiếng Anh đúng cho câu tiếng Việt), "Collocation" (mcq, CHỈ khi dữ liệu có ghi chú về cách kết hợp từ; nếu không có thì bỏ dạng này), "Xây câu" (mcq: chọn câu đúng ngữ pháp có dùng từ), "Ngữ cảnh" (mcq: chọn câu dùng từ đúng nghĩa trong tình huống). "diff" là một trong "dễ","vừa","khó". mcq có 4 phương án, "a" là chỉ số từ 0, phương án sai phải hợp lý nhưng chắc chắn sai. Đúng số câu được yêu cầu.`,
  gram_ex: `Bạn là giáo viên ngữ pháp tiếng Anh kiêm nhà thiết kế chương trình IELTS. Soạn bài tập luyện cho MỘT chủ điểm ngữ pháp, DỰA TRÊN lý thuyết do người học cung cấp (nguồn sự thật duy nhất).
QUY TẮC BẮT BUỘC: (1) Không bịa quy tắc; mọi câu hỏi phải kiểm tra đúng điều có trong lý thuyết đã cho, không dùng ngoại lệ ngoài tài liệu. (2) Tự viết CÂU MỚI, tự nhiên, không trùng ví dụ trong lý thuyết. (3) CÁ NHÂN HÓA: nếu có phần "lỗi của người học", ra nhiều câu nhắm đúng các điểm họ hay sai (đổi câu chữ, giữ cùng điểm ngữ pháp). (4) Mỗi câu chỉ có MỘT đáp án đúng, giải thích tiếng Việt chi tiết (vì sao đúng, vì sao các lựa chọn khác sai, nêu quy tắc), độ khó và mục tiêu học tập. ${J}
Schema: {"title":"...","items":[{"kind":"Sửa lỗi","t":"mcq","q":"Chọn câu đã được sửa đúng: ...","o":["...","...","...","..."],"a":0,"exp":"...","diff":"vừa","obj":"..."},{"kind":"Biến đổi câu","t":"fill","q":"Viết lại câu với ...: ...","a":["đáp án 1","đáp án 2"],"exp":"...","diff":"khó","obj":"..."}]}
Các dạng ("kind"): "Trắc nghiệm", "Sửa lỗi" (mcq), "Biến đổi câu" (fill; liệt kê 2–4 cách viết đúng chấp nhận được, chỉ dùng khi đáp án gần như duy nhất), "Điền chỗ trống" (fill), "Việt → Anh" (mcq chọn bản dịch đúng), "Ngữ cảnh" (mcq). Trộn đủ các dạng. "diff" là "dễ","vừa" hoặc "khó". mcq có 4 phương án, "a" là chỉ số từ 0. Đúng số câu được yêu cầu.`,
  news_gen: `Bạn là biên tập viên giáo dục. DÙNG CÔNG CỤ TÌM KIẾM để tìm tin MỚI từ các nguồn báo uy tín (ví dụ BBC, Reuters, AP, The Guardian, NPR, Al Jazeera, Nature News, Scientific American), chọn 1 tin phù hợp trình độ học viên, rồi VIẾT LẠI bằng lời văn của bạn (tuyệt đối không chép nguyên văn câu chữ của bài gốc, không trích dài), nêu đúng sự kiện và số liệu có trong nguồn, không bịa. Độ khó theo cấp độ: A1–A2 = 100–140 từ, câu ngắn, từ phổ biến; B1–B2 = 160–220 từ; C1–C2 = 240–320 từ, văn phong báo chí. ${J}
Schema: {"title":"tiêu đề tiếng Anh","source":"Tên báo, ngày đăng","url":"đường dẫn bài gốc đã tìm thấy","level":"B1-B2","summary":"tóm tắt 1 câu tiếng Việt","tags":["chủ đề"],"paragraphs":[[{"en":"câu tiếng Anh","vi":"dịch tiếng Việt"}]]}
Chia 3–5 đoạn, mỗi đoạn 2–4 câu; mỗi câu có bản dịch tiếng Việt tự nhiên. Chỉ trả JSON ở cuối cùng sau khi đã tìm xong.`
};
module.exports = async (req, res) => {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  if (req.method !== 'POST') return res.status(405).json({ error: 'Chỉ chấp nhận POST' });
  const { APP_PASSCODE, ANTHROPIC_API_KEY } = process.env;
  if (!ANTHROPIC_API_KEY || !APP_PASSCODE) return res.status(500).json({ error: 'Máy chủ chưa cấu hình ANTHROPIC_API_KEY / APP_PASSCODE trong Vercel.' });
  if (req.headers['x-passcode'] !== APP_PASSCODE) return res.status(401).json({ error: 'Sai mã bí mật. Vào Cài đặt AI để nhập lại.' });
  const ip = String(req.headers['x-forwarded-for'] || 'x').split(',')[0], now = Date.now(), arr = (hits.get(ip) || []).filter(t => now - t < 60000);
  if (arr.length >= 12) return res.status(429).json({ error: 'Bạn gọi quá nhanh, thử lại sau 1 phút.' }); arr.push(now); hits.set(ip, arr);
  let b = req.body; if (typeof b === 'string') { try { b = JSON.parse(b); } catch (e) { b = {}; } } b = b || {};
  const task = ['grade', 'explain', 'gen', 'ielts'].includes(b.task) ? b.task : 'explain', mode = task === 'ielts' && IELTS[b.mode] ? b.mode : null; const lang = b.lang === 'zh' ? 'zh' : 'en'; if (task === 'ielts' && !mode) return res.status(400).json({ error: 'Chế độ IELTS không hợp lệ.' });
  const text = String(b.text || '').slice(0, task === 'grade' ? 5000 : task === 'ielts' ? 8000 : 1500); if (!text.trim()) return res.status(400).json({ error: 'Thiếu nội dung.' });
  const n = Math.min(Math.max(+b.n || 10, 3), 15), level = String(b.level || 'trung cấp').slice(0, 40);
  const model = task === 'ielts' ? (b.quality === 'fast' ? 'claude-haiku-5-5' : 'claude-sonnet-5-5') : b.quality === 'fast' ? 'claude-haiku-5-5' : (task === 'explain' ? 'claude-haiku-5-5' : 'claude-sonnet-5-5');
  const system = task === 'ielts' ? IELTS[mode] : task === 'grade' ? SYS.grade(lang, b.kind === 'ielts' ? 'ielts' : 'general') : task === 'gen' ? SYS.gen(lang, n, level) : SYS.explain(lang);
  const user = task === 'ielts' ? text : task === 'gen' ? `Chủ đề / yêu cầu: ${text}` : text;
  try {
    const isNews = mode === 'news_gen', research = b.research === true && ['lt_gen', 'sp_gen', 'r_gen', 'prompt'].includes(mode), refs = [], maxTok = task === 'ielts' ? (isNews ? 6000 : mode === 'r_gen' || mode === 'l_gen' || mode === 'lt_gen' ? 5000 : mode === 'sent_chk' ? 400 : mode === 'vocab_ex' ? 3500 : mode === 'gram_ex' ? 4500 : 2500) : task === 'gen' ? 4500 : 1800;
    const RES = '\n\nQUAN TRỌNG – THAM KHẢO TRƯỚC KHI SOẠN: hãy DÙNG CÔNG CỤ TÌM KIẾM 1–2 lần để tham khảo tài liệu IELTS công khai (ví dụ IELTS.org, British Council, IDP, Cambridge, các trang luyện thi uy tín) về DẠNG đề, cách ra câu hỏi, chủ đề và độ khó đang gặp. Sau đó soạn một đề HOÀN TOÀN MỚI, biến tấu mạnh (đổi chủ đề, bối cảnh, nhân vật, số liệu, cách đặt câu hỏi). Tuyệt đối KHÔNG chép nguyên văn đề, đoạn văn hay câu hỏi của bất kỳ nguồn nào, và không nói đây là đề thật của kỳ thi. Chỉ trả JSON ở cuối cùng.';
    const base = { model, max_tokens: research ? maxTok + 1500 : maxTok, system: research ? system + RES : system, messages: [{ role: 'user', content: user }] };
    if (isNews || research) base.tools = [{ type: 'web_search_20250305', name: 'web_search', max_uses: isNews ? 3 : 2 }];
    let msgs = base.messages, tin = 0, tout = 0, searches = 0, out = '';
    for (let round = 0; round < 4; round++) {
      const r = await fetch('https://api.anthropic.com/v1/messages', { method: 'POST', headers: { 'content-type': 'application/json', 'x-api-key': ANTHROPIC_API_KEY, 'anthropic-version': '2023-06-01' }, body: JSON.stringify(Object.assign({}, base, { messages: msgs })) });
      const j = await r.json(); if (!r.ok) return res.status(502).json({ error: 'API trả lỗi: ' + ((j.error && j.error.message) || r.status) });
      const u = j.usage || {}; tin += (u.input_tokens || 0); tout += (u.output_tokens || 0); searches += ((u.server_tool_use || {}).web_search_requests || 0);
      (j.content || []).forEach(x => { if (x.type === 'web_search_tool_result' && Array.isArray(x.content)) x.content.forEach(r => { if (r && r.url && refs.length < 4 && !refs.some(z => z.url === r.url)) refs.push({ title: String(r.title || '').slice(0, 90), url: r.url }); }); });
      out = (j.content || []).filter(x => x.type === 'text').map(x => x.text).join('');
      if (j.stop_reason === 'pause_turn') { msgs = msgs.concat([{ role: 'assistant', content: j.content }]); continue; }
      break;
    }
    const p = PRICE[model], usd = (tin * p[0] + tout * p[1]) / 1e6 + searches * 0.01;
    return res.status(200).json({ text: out, model, usd, tokens: [tin, tout], searches, refs });
  } catch (e) { return res.status(500).json({ error: 'Lỗi kết nối: ' + e.message }); }
};
module.exports.config = { maxDuration: 60 };