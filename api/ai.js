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
Đúng 8 câu: 4 mcq (3 lựa chọn), 4 fill. Đáp án phải xuất hiện đúng trong kịch bản, mỗi câu chỉ một đáp án đúng. Câu hỏi theo thứ tự xuất hiện trong bài.`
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
  const task = ['grade', 'explain', 'gen', 'ielts'].includes(b.task) ? b.task : 'explain', mode = task === 'ielts' && IELTS[b.mode] ? b.mode : null; if (task === 'ielts' && !mode) return res.status(400).json({ error: 'Chế độ IELTS không hợp lệ.' }), lang = b.lang === 'zh' ? 'zh' : 'en';
  const text = String(b.text || '').slice(0, task === 'grade' || task === 'ielts' ? 5000 : 1500); if (!text.trim()) return res.status(400).json({ error: 'Thiếu nội dung.' });
  const n = Math.min(Math.max(+b.n || 10, 3), 15), level = String(b.level || 'trung cấp').slice(0, 40);
  const model = task === 'ielts' ? (b.quality === 'fast' ? 'claude-haiku-5-5' : 'claude-sonnet-5-5') : b.quality === 'fast' ? 'claude-haiku-5-5' : (task === 'explain' ? 'claude-haiku-5-5' : 'claude-sonnet-5-5');
  const system = task === 'ielts' ? IELTS[mode] : task === 'grade' ? SYS.grade(lang, b.kind === 'ielts' ? 'ielts' : 'general') : task === 'gen' ? SYS.gen(lang, n, level) : SYS.explain(lang);
  const user = task === 'ielts' ? text : task === 'gen' ? `Chủ đề / yêu cầu: ${text}` : text;
  try {
    const r = await fetch('https://api.anthropic.com/v1/messages', { method: 'POST', headers: { 'content-type': 'application/json', 'x-api-key': ANTHROPIC_API_KEY, 'anthropic-version': '2023-06-01' }, body: JSON.stringify({ model, max_tokens: task === 'ielts' ? (mode === 'r_gen' || mode === 'l_gen' ? 5000 : 2500) : task === 'gen' ? 4500 : 1800, system, messages: [{ role: 'user', content: user }] }) });
    const j = await r.json(); if (!r.ok) return res.status(502).json({ error: 'API trả lỗi: ' + ((j.error && j.error.message) || r.status) });
    const out = (j.content || []).filter(x => x.type === 'text').map(x => x.text).join(''), u = j.usage || {}, p = PRICE[model];
    const usd = ((u.input_tokens || 0) * p[0] + (u.output_tokens || 0) * p[1]) / 1e6;
    return res.status(200).json({ text: out, model, usd, tokens: [u.input_tokens || 0, u.output_tokens || 0] });
  } catch (e) { return res.status(500).json({ error: 'Lỗi kết nối: ' + e.message }); }
};