/* Vercel Serverless Function: giọng đọc tự nhiên từ Azure AI Speech (v116).
   Biến môi trường: AZURE_SPEECH_KEY, AZURE_SPEECH_REGION (ví dụ southeastasia), APP_PASSCODE (dùng chung với /api/ai).
   Nhận { lang, voice, text } trả về mp3; { check: 1 } chỉ kiểm tra cấu hình, không tốn lượt. */
const VOICES = {
  en: ['en-US-AvaNeural', 'en-US-AndrewNeural', 'en-US-JennyNeural', 'en-US-GuyNeural', 'en-GB-SoniaNeural', 'en-GB-RyanNeural'],
  zh: ['zh-CN-XiaoxiaoNeural', 'zh-CN-XiaoyiNeural', 'zh-CN-YunxiNeural', 'zh-CN-YunyangNeural']
};
/* vùng nào chưa có giọng đang chọn thì dùng giọng cùng giới có ở mọi vùng */
const SAFE = { 'en-US-AvaNeural': 'en-US-JennyNeural', 'en-US-AndrewNeural': 'en-US-GuyNeural' };
const xml = s => s.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' }[c]));
module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  const bad = (n, code, error) => res.status(n).json({ code, error });
  if (req.method !== 'POST') return bad(405, 'method', 'Chỉ chấp nhận POST');
  const pass = process.env.APP_PASSCODE, key = (process.env.AZURE_SPEECH_KEY || '').trim(), region = (process.env.AZURE_SPEECH_REGION || '').trim().toLowerCase().replace(/\s+/g, '');
  if (!pass || req.headers['x-passcode'] !== pass) { await new Promise(r => setTimeout(r, 600)); return bad(401, 'badpass', 'Sai mã bí mật.'); }
  if (!key || !/^[a-z0-9]{3,30}$/.test(region)) return bad(501, 'nokey', 'Vercel chưa có AZURE_SPEECH_KEY hoặc AZURE_SPEECH_REGION.');
  let b = req.body; if (typeof b === 'string') { try { b = JSON.parse(b); } catch (e) { b = null; } } b = b || {};
  if (b.check) return res.status(200).json({ ok: true });
  const list = VOICES[b.lang], text = typeof b.text === 'string' ? b.text.trim() : '';
  if (!list || !text || text.length > 1200) return bad(400, 'input', 'Nội dung không hợp lệ.');
  const voice = list.includes(b.voice) ? b.voice : list[0];
  const call = v => fetch(`https://${region}.tts.speech.microsoft.com/cognitiveservices/v1`, {
    method: 'POST', signal: AbortSignal.timeout(12000),
    headers: { 'Ocp-Apim-Subscription-Key': key, 'Content-Type': 'application/ssml+xml', 'X-Microsoft-OutputFormat': 'audio-24khz-48kbitrate-mono-mp3', 'User-Agent': 'hocdi' },
    body: `<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="${v.slice(0, 5)}"><voice name="${v}">${xml(text)}</voice></speak>`
  });
  try {
    let r = await call(voice); if (r.status === 400 && SAFE[voice]) r = await call(SAFE[voice]);
    if (r.status === 429) return bad(429, 'busy', 'Azure đang giới hạn số lượt mỗi phút.');
    if (r.status === 403) return bad(403, 'quota', 'Azure từ chối: hết lượt miễn phí của tháng, hoặc key không có quyền.');
    if (r.status === 401) return bad(502, 'badkey', 'Key hoặc vùng (region) của Azure chưa đúng.');
    if (!r.ok) return bad(502, 'azure', 'Azure báo lỗi ' + r.status + '.');
    const buf = Buffer.from(await r.arrayBuffer()); if (!buf.length) return bad(502, 'azure', 'Azure trả về âm thanh rỗng.');
    res.setHeader('Content-Type', 'audio/mpeg'); return res.status(200).send(buf);
  } catch (e) { return bad(502, 'net', 'Không gọi được Azure.'); }
};
