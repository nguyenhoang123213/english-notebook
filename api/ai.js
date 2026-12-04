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
module.exports = async (req, res) => {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  if (req.method !== 'POST') return res.status(405).json({ error: 'Chỉ chấp nhận POST' });
  const { APP_PASSCODE, ANTHROPIC_API_KEY } = process.env;
  if (!ANTHROPIC_API_KEY || !APP_PASSCODE) return res.status(500).json({ error: 'Máy chủ chưa cấu hình ANTHROPIC_API_KEY / APP_PASSCODE trong Vercel.' });
  if (req.headers['x-passcode'] !== APP_PASSCODE) return res.status(401).json({ error: 'Sai mã bí mật. Vào Cài đặt AI để nhập lại.' });
  const ip = String(req.headers['x-forwarded-for'] || 'x').split(',')[0], now = Date.now(), arr = (hits.get(ip) || []).filter(t => now - t < 60000);
  if (arr.length >= 12) return res.status(429).json({ error: 'Bạn gọi quá nhanh, thử lại sau 1 phút.' }); arr.push(now); hits.set(ip, arr);
  let b = req.body; if (typeof b === 'string') { try { b = JSON.parse(b); } catch (e) { b = {}; } } b = b || {};
  const task = ['grade', 'explain', 'gen'].includes(b.task) ? b.task : 'explain', lang = b.lang === 'zh' ? 'zh' : 'en';
  const text = String(b.text || '').slice(0, task === 'grade' ? 5000 : 1500); if (!text.trim()) return res.status(400).json({ error: 'Thiếu nội dung.' });
  const n = Math.min(Math.max(+b.n || 10, 3), 15), level = String(b.level || 'trung cấp').slice(0, 40);
  const model = b.quality === 'fast' ? 'claude-haiku-5-5' : (task === 'explain' ? 'claude-haiku-5-5' : 'claude-sonnet-5-5');
  const system = task === 'grade' ? SYS.grade(lang, b.kind === 'ielts' ? 'ielts' : 'general') : task === 'gen' ? SYS.gen(lang, n, level) : SYS.explain(lang);
  const user = task === 'gen' ? `Chủ đề / yêu cầu: ${text}` : text;
  try {
    const r = await fetch('https://api.anthropic.com/v1/messages', { method: 'POST', headers: { 'content-type': 'application/json', 'x-api-key': ANTHROPIC_API_KEY, 'anthropic-version': '2023-06-01' }, body: JSON.stringify({ model, max_tokens: task === 'gen' ? 4500 : 1800, system, messages: [{ role: 'user', content: user }] }) });
    const j = await r.json(); if (!r.ok) return res.status(502).json({ error: 'API trả lỗi: ' + ((j.error && j.error.message) || r.status) });
    const out = (j.content || []).filter(x => x.type === 'text').map(x => x.text).join(''), u = j.usage || {}, p = PRICE[model];
    const usd = ((u.input_tokens || 0) * p[0] + (u.output_tokens || 0) * p[1]) / 1e6;
    return res.status(200).json({ text: out, model, usd, tokens: [u.input_tokens || 0, u.output_tokens || 0] });
  } catch (e) { return res.status(500).json({ error: 'Lỗi kết nối: ' + e.message }); }
};