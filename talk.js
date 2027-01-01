'use strict';
/* talk.js – Luyện nói với AI (Anh + Trung): nhập vai theo tình huống, nói bằng micro hoặc gõ, AI trả lời bằng giọng đọc,
   sửa câu của bạn kèm giải thích tiếng Việt, kết thúc có bảng đánh giá. Gọi qua /api/ai (task "talk"), dùng mã bí mật như các tính năng AI khác. */
(function () {
  if (!window.AI || !AI.api) return;
  const T = window.TALK = {};
  const KEY = 'talk.v1';
  let cfg = null, P = { lv: 2, auto: true, auto2: true, slow: false, blind: false, vi: true, hist: [] };
  try { P = Object.assign(P, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(Object.assign({}, P, { hist: P.hist.slice(0, 8) }))); } catch (e) { } };
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const md = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/^\s*[-•*]\s+(.*)$/gm, '<li>$1</li>').replace(/(<li>.*<\/li>\n?)+/g, m => '<ul>' + m.replace(/\n/g, '') + '</ul>').replace(/\n/g, '<br>');
  const SRC = window.SpeechRecognition || window.webkitSpeechRecognition;

  const SC = {
    en: [
      { id: 'cafe', ic: '☕', t: 'Gọi đồ ở quán cà phê', lv: 1, d: 'Bạn là nhân viên pha chế thân thiện ở một quán cà phê nhỏ. Người học là khách đang gọi đồ uống và đồ ăn nhẹ; hỏi kích cỡ, loại sữa, mang đi hay dùng tại chỗ, rồi tính tiền.' },
      { id: 'hotel', ic: '🏨', t: 'Nhận phòng khách sạn', lv: 1, d: 'Bạn là lễ tân khách sạn. Người học đến nhận phòng đã đặt; hỏi tên, số đêm, loại phòng, giờ ăn sáng và wifi, giải quyết một vấn đề nhỏ (phòng ồn hoặc thiếu khăn).' },
      { id: 'dir', ic: '🧭', t: 'Hỏi đường & đi lại', lv: 1, d: 'Bạn là người địa phương ở một thành phố lạ. Người học là du khách hỏi đường đến ga tàu, bảo tàng và quán ăn; chỉ đường bằng từ chỉ hướng và thời gian đi bộ.' },
      { id: 'meet', ic: '🤝', t: 'Làm quen đồng nghiệp mới', lv: 2, d: 'Bạn là đồng nghiệp mới quen ở công ty công nghệ quốc tế. Hỏi người học về công việc, sở thích, cuối tuần, và hẹn đi ăn trưa.' },
      { id: 'helpdesk', ic: '🛠️', t: 'Báo lỗi mạng cho khách hàng', lv: 2, d: 'Bạn là khách hàng văn phòng nhỏ bị mất mạng Internet; người học đóng vai kỹ sư mạng. Mô tả triệu chứng mơ hồ, hỏi han lo lắng, để người học hỏi chẩn đoán và giải thích hướng xử lý bằng tiếng Anh đơn giản.' },
      { id: 'return', ic: '🛍️', t: 'Đổi trả hàng, khiếu nại', lv: 2, d: 'Bạn là nhân viên cửa hàng điện tử. Người học muốn đổi một chiếc tai nghe bị lỗi mà không còn hóa đơn; hỏi chi tiết, đưa ra lựa chọn (đổi, sửa, hoàn tiền), người học cần thương lượng lịch sự.' },
      { id: 'interview', ic: '💼', t: 'Phỏng vấn kỹ sư mạng', lv: 3, d: 'Bạn là người phỏng vấn cho vị trí kỹ sư mạng. Hỏi về kinh nghiệm, một sự cố khó đã xử lý, cách làm việc nhóm, điểm mạnh yếu, rồi để người học hỏi lại.' },
      { id: 'ielts1', ic: '🎤', t: 'IELTS Speaking – Part 1', lv: 2, d: 'Bạn là giám khảo IELTS Speaking Part 1. Hỏi lần lượt các câu ngắn về chủ đề đời sống (nhà ở, công việc, thói quen, thời tiết…), mỗi lần một câu, đổi chủ đề sau 3–4 câu. Không khen chê trong phần hội thoại.' },
      { id: 'ielts3', ic: '🗣️', t: 'IELTS Speaking – thảo luận (Part 3)', lv: 3, d: 'Bạn là giám khảo IELTS Part 3. Đưa ra câu hỏi thảo luận trừu tượng (công nghệ, giáo dục, môi trường), hỏi sâu "why/how", yêu cầu so sánh, dự đoán và nêu quan điểm.' },
      { id: 'phone', ic: '📞', t: 'Gọi điện đặt lịch hẹn', lv: 2, d: 'Bạn là lễ tân phòng khám nha khoa nghe điện thoại. Người học gọi đặt lịch hẹn; hỏi ngày, giờ, tên, số điện thoại, lý do đến khám và nhắc cần chuẩn bị gì.' }
    ],
    zh: [
      { id: 'meal', ic: '🍜', t: '点菜吃饭', lv: 1, d: 'Bạn là phục vụ nhà hàng Trung Quốc. Người học là khách gọi món; hỏi mấy người, uống gì, có kiêng món nào không, giới thiệu món, rồi thanh toán. Dùng từ HSK1–2.' },
      { id: 'self', ic: '🙋', t: 'Giới thiệu bản thân', lv: 1, d: 'Bạn là người bạn mới quen ở lớp học tiếng Trung. Hỏi tên, quốc tịch, nghề nghiệp, gia đình, sở thích. Câu ngắn, từ HSK1–2.' },
      { id: 'way', ic: '🧭', t: 'Hỏi đường', lv: 1, d: 'Bạn là người đi đường ở thành phố Trung Quốc. Người học hỏi đường đến ga tàu điện, ngân hàng, siêu thị; chỉ đường bằng 左/右/一直走 và thời gian đi. Từ HSK1–2.' },
      { id: 'shop', ic: '🛒', t: 'Mua sắm, mặc cả', lv: 2, d: 'Bạn là chủ sạp ở chợ. Người học hỏi giá, size, màu và mặc cả; bạn giảm giá từng chút và hỏi có mua thêm không.' },
      { id: 'hotel', ic: '🏨', t: 'Nhận phòng khách sạn', lv: 2, d: 'Bạn là lễ tân khách sạn. Người học nhận phòng đã đặt, hỏi giờ ăn sáng, wifi, trả phòng; có một vấn đề nhỏ trong phòng cần giải quyết.' },
      { id: 'fix', ic: '🛠️', t: 'Báo sự cố mạng với sếp', lv: 2, d: 'Bạn là sếp người Trung Quốc ở công ty, hỏi người học (kỹ sư mạng) về tình hình sự cố mạng sáng nay: nguyên nhân, đã xử lý chưa, còn mất bao lâu, cần hỗ trợ gì. Giọng lịch sự, công việc.' },
      { id: 'doc', ic: '🏥', t: 'Đi khám bệnh', lv: 2, d: 'Bạn là bác sĩ. Người học bị cảm hoặc đau đầu; hỏi triệu chứng, mấy ngày rồi, dặn uống thuốc và nghỉ ngơi. Từ HSK2–3.' },
      { id: 'interview', ic: '💼', t: 'Phỏng vấn xin việc', lv: 3, d: 'Bạn là người phỏng vấn công ty Trung Quốc tuyển kỹ sư mạng. Hỏi kinh nghiệm, điểm mạnh, vì sao muốn làm ở đây, thời gian có thể đi làm. Giọng lịch sự, từ HSK3–4.' },
      { id: 'phone', ic: '📞', t: 'Gọi điện hẹn gặp', lv: 2, d: 'Bạn là một người bạn nhận cuộc gọi. Người học gọi rủ đi xem phim cuối tuần; hai bên thương lượng ngày giờ, địa điểm.' }
    ]
  };
  const S = { scn: null, custom: '', msgs: [], busy: false, err: '', rec: false, draft: '', rep: null, repBusy: false, hOpen: false };
  const lang = () => (cfg && cfg.lang) || 'en';
  const root = () => document.getElementById('tk-root');
  const paint = keepScroll => { const r = root(); if (!r) return; const sc = r.querySelector('.tk-log'); const top = sc ? sc.scrollTop : 0; r.innerHTML = html(); const n = r.querySelector('.tk-log'); if (n) n.scrollTop = keepScroll ? top : n.scrollHeight; if (cfg && cfg.lang === 'zh') r.querySelectorAll('.cn').forEach(x => x.setAttribute('lang', 'zh-Hans')); };
  const say = (t, slow) => { try { if (cfg.stop) cfg.stop(); cfg.speak(t, slow ? 0.65 : undefined); } catch (e) { } };

  function parse(raw) {
    const o = {}, re = /\[(REPLY|FIX|WHY|VI|PY|SUG)\]/g; let m, last = null, idx = 0, parts = [];
    while ((m = re.exec(raw))) { parts.push([m[1], m.index + m[0].length, m.index]); }
    parts.forEach((p, i) => { o[p[0]] = raw.slice(p[1], i + 1 < parts.length ? parts[i + 1][2] : raw.length).trim(); });
    if (!o.REPLY) o.REPLY = raw.replace(/\[[A-Z]+\]/g, '').trim();
    return o;
  }
  const norm = s => String(s || '').toLowerCase().replace(/[’']/g, '').replace(/[^\p{L}\p{N}\s]/gu, ' ').replace(/\s+/g, ' ').trim();

  async function turn(userText) {
    if (S.busy) return; S.err = ''; S.busy = true;
    const first = userText === '[START]';
    if (!first) S.msgs.push({ r: 'u', t: userText });
    paint();
    const api = S.msgs.map(m => ({ role: m.r === 'u' ? 'user' : 'assistant', content: m.r === 'u' ? m.t : (m.raw || m.t) }));
    if (first) api.unshift({ role: 'user', content: '[START]' });
    try {
      const j = await AI.api({ task: 'talk', lang: lang(), level: P.lv, scn: S.scn.custom ? 'Chủ đề do người học chọn: ' + S.scn.d : S.scn.d, messages: api, quality: 'fast' });
      const o = parse(j.text || '');
      if (!first) { const u = S.msgs[S.msgs.length - 1]; const fx = o.FIX || ''; if (fx && !/^ok\.?$/i.test(fx)) { if (norm(fx) !== norm(u.t)) { u.fix = fx; u.why = o.WHY || ''; } else u.ok = 1; } else u.ok = 1; }
      const sug = (o.SUG || '').split('|').map(s => s.trim()).filter(Boolean).slice(0, 2);
      S.msgs.push({ r: 'a', t: o.REPLY, raw: j.text, vi: o.VI || '', py: o.PY || '', sug, show: P.vi && !P.blind });
      S.busy = false; paint();
      if (P.auto) say(o.REPLY, P.slow);
    } catch (e) { S.busy = false; if (!first) { S.msgs.pop(); S.draft = userText; } S.err = e.message || 'Lỗi không xác định'; paint(); }
  }

  function start(sc) {
    S.scn = sc; S.msgs = []; S.rep = null; S.err = ''; S.draft = ''; turn('[START]');
  }
  async function finish() {
    const us = S.msgs.filter(m => m.r === 'u').length;
    if (!us) { S.scn = null; S.msgs = []; paint(); return; }
    if (cfg.stop) cfg.stop(); stopRec();
    S.repBusy = true; S.rep = ''; S.err = ''; paint();
    const tr = S.msgs.map(m => (m.r === 'u' ? 'Bạn: ' : 'AI: ') + m.t).join('\n').slice(-2400);
    try {
      const j = await AI.api({ task: 'talk', lang: lang(), level: P.lv, scn: S.scn.d, end: true, messages: [{ role: 'user', content: tr }], quality: 'fast' });
      S.rep = j.text || ''; P.hist.unshift({ d: new Date().toISOString().slice(0, 10), s: S.scn.t, lg: lang(), n: us, r: S.rep.slice(0, 1200) }); save();
    } catch (e) { S.err = e.message; S.rep = null; }
    S.repBusy = false; paint(true);
  }

  let rec = null, base = '';
  function stopRec() { if (rec) { try { rec.stop(); } catch (e) { } } rec = null; S.rec = false; }
  function startRec() {
    if (S.busy) return;
    if (!SRC) { S.err = 'Trình duyệt này không hỗ trợ nhận giọng nói. Hãy dùng Chrome/Edge hoặc gõ câu trả lời vào ô bên dưới.'; paint(true); return; }
    if (S.rec) { try { rec.stop(); } catch (e) { } return; }
    if (cfg.stop) cfg.stop();
    const r = new SRC(); r.lang = lang() === 'zh' ? 'zh-CN' : 'en-US'; r.interimResults = true; r.continuous = false; r.maxAlternatives = 1;
    const ta = () => document.getElementById('tk-in'); base = S.draft ? S.draft.trim() + ' ' : '';
    r.onresult = e => { let f = '', i = ''; for (let k = 0; k < e.results.length; k++) { const x = e.results[k]; (x.isFinal ? (f += x[0].transcript) : (i += x[0].transcript)); } S.draft = (base + f + i).trim(); const t = ta(); if (t) t.value = S.draft; };
    r.onerror = e => { const m = { 'not-allowed': 'Bạn chưa cho phép dùng micro. Bấm biểu tượng ổ khóa cạnh thanh địa chỉ → cho phép Micro, rồi thử lại.', 'service-not-allowed': 'Trình duyệt chặn nhận giọng nói. Hãy gõ câu trả lời.', 'network': 'Dịch vụ nhận giọng nói của trình duyệt không kết nối được (một số trình duyệt như Cốc Cốc hay bị vậy). Hãy gõ câu trả lời hoặc thử Chrome/Edge.', 'no-speech': 'Không nghe thấy giọng nói. Hãy bấm 🎤 và nói lại gần micro hơn.', 'audio-capture': 'Không tìm thấy micro.' }[e.error]; if (e.error !== 'aborted') { S.err = m || ('Lỗi micro: ' + e.error); } };
    r.onend = () => { const was = S.rec; S.rec = false; rec = null; const hasText = S.draft.trim(); if (was && !S.err && hasText && P.auto2) { const t = S.draft.trim(); S.draft = ''; turn(t); } else paint(true); };
    S.rec = true; S.err = ''; rec = r; try { r.start(); } catch (e) { S.rec = false; rec = null; S.err = 'Không bật được micro: ' + e.message; } paint(true);
  }
  const micUI = () => paint(true);

  function bubble(m, i) {
    if (m.r === 'u') {
      let h = `<div class="tk-m u"><div class="tk-t ${lang() === 'zh' ? 'cn' : ''}">${esc(m.t)}</div>`;
      if (m.fix) h += `<div class="tk-fix"><b>✏️ Nói tự nhiên hơn:</b> <span class="${lang() === 'zh' ? 'cn' : ''}">${esc(m.fix)}</span> <button class="tk-ic" data-tk="say" data-i="${i}" data-w="fix" title="Nghe câu đã sửa">🔊</button>${m.why ? `<div class="tk-why">${esc(m.why)}</div>` : ''}</div>`;
      else if (m.ok) h += `<div class="tk-ok">✔ Đúng và tự nhiên</div>`;
      return h + '</div>';
    }
    const hide = P.blind && !m.show;
    let h = `<div class="tk-m a"><div class="tk-t ${lang() === 'zh' ? 'cn' : ''}">${hide ? '<i class="muted">🙈 Đã ẩn chữ để luyện nghe – bấm “Hiện chữ”</i>' : esc(m.t)}</div><div class="tk-bt"><button class="tk-ic" data-tk="say" data-i="${i}" title="Nghe lại">🔊</button><button class="tk-ic" data-tk="slow" data-i="${i}" title="Nghe chậm">🐢</button><button class="tk-ic" data-tk="tr" data-i="${i}">${m.show ? 'Ẩn chữ/dịch' : (P.blind ? 'Hiện chữ' : 'Dịch')}</button></div>`;
    if (m.show) h += `<div class="tk-vi">${m.py && lang() === 'zh' ? `<div class="muted">${esc(m.py)}</div>` : ''}${esc(m.vi)}</div>`;
    return h + '</div>';
  }

  function html() {
    const L = lang(), list = SC[L];
    if (S.scn && S.rep !== null) {
      return `<div class="tk-wrap"><h1>🗣️ Kết quả buổi nói</h1><div class="panel"><p class="muted">${esc(S.scn.ic || '')} ${esc(S.scn.t)} · ${S.msgs.filter(m => m.r === 'u').length} lượt bạn nói</p>${S.repBusy ? '<p>⏳ AI đang chấm buổi nói của bạn…</p>' : (S.rep ? `<div class="tk-rep">${md(S.rep)}</div>` : '')}${S.err ? `<p class="tk-err">${esc(S.err)}</p>` : ''}<div class="row" style="margin-top:12px"><button class="btn primary" data-tk="again">🔁 Nói lại tình huống này</button><button class="btn" data-tk="menu">📋 Chọn tình huống khác</button>${!S.repBusy && !S.rep ? '<button class="btn" data-tk="retry">↻ Chấm lại</button>' : ''}</div></div></div>`;
    }
    if (S.scn) {
      const last = S.msgs[S.msgs.length - 1];
      return `<div class="tk-wrap"><div class="tk-top"><b>${esc(S.scn.ic || '💬')} ${esc(S.scn.t)}</b><span class="muted small"> · Cấp ${P.lv}</span><span style="flex:1"></span><button class="btn sm" data-tk="end">🏁 Kết thúc & chấm</button></div>
<div class="tk-tg"><label><input type="checkbox" data-tkc="auto" ${P.auto ? 'checked' : ''}> Tự đọc lời AI</label><label><input type="checkbox" data-tkc="slow" ${P.slow ? 'checked' : ''}> Đọc chậm</label><label><input type="checkbox" data-tkc="blind" ${P.blind ? 'checked' : ''}> Ẩn chữ (luyện nghe)</label><label><input type="checkbox" data-tkc="vi" ${P.vi ? 'checked' : ''}> Hiện bản dịch</label><label><input type="checkbox" data-tkc="auto2" ${P.auto2 ? 'checked' : ''}> Nói xong tự gửi</label></div>
<div class="tk-log" aria-live="polite">${S.msgs.map(bubble).join('')}${S.busy ? '<div class="tk-m a"><div class="tk-t muted">⏳ Đang trả lời…</div></div>' : ''}</div>
${last && last.r === 'a' && last.sug && last.sug.length && !S.busy ? `<div class="tk-sug">${last.sug.map((s, k) => `<button class="tk-chip ${L === 'zh' ? 'cn' : ''}" data-tk="sug" data-k="${k}">${esc(s)}</button>`).join('')}</div>` : ''}
${S.err ? `<p class="tk-err">${esc(S.err)}</p>` : ''}
<div class="tk-in"><button class="tk-mic ${S.rec ? 'on' : ''}" data-tk="mic" title="Bấm để nói, bấm lại để dừng" aria-label="Nói bằng micro">${S.rec ? '⏹' : '🎤'}</button><textarea id="tk-in" rows="2" data-tkin="1" placeholder="${S.rec ? 'Đang nghe… hãy nói' : (L === 'zh' ? 'Nói hoặc gõ tiếng Trung…' : 'Speak or type in English…')}" ${S.busy ? 'disabled' : ''}>${esc(S.draft)}</textarea><button class="btn primary" data-tk="send" ${S.busy ? 'disabled' : ''}>Gửi</button></div>
<div class="small muted" style="margin-top:6px">Mẹo: bấm 🎤, nói một câu rồi bấm lại để dừng. Câu của bạn sẽ được sửa ngay bên dưới. Muốn nói không ngập ngừng, đọc to thật cả câu mẫu gợi ý.</div></div>`;
    }
    const lv = [[1, 'Cấp 1 – dễ'], [2, 'Cấp 2 – vừa'], [3, 'Cấp 3 – khó']];
    return `<div class="tk-wrap"><h1>🗣️ Nói chuyện với AI</h1>${S.kept ? `<button class="btn pri" data-tk="keep" style="margin-bottom:12px">▶ Nói tiếp: ${esc(S.kept.scn.t)}</button>` : ''}<div class="panel"><p>Chọn một tình huống, AI nhập vai và trò chuyện với bạn bằng ${L === 'zh' ? 'tiếng Trung' : 'tiếng Anh'}. Bạn có thể <b>nói bằng micro</b> hoặc gõ. Mỗi câu của bạn được sửa ngay (kèm giải thích tiếng Việt), kết thúc có bảng điểm và lỗi cần sửa.</p>
<div class="row" style="margin:8px 0"><b>Mức độ:</b> ${lv.map(x => `<button class="btn sm ${P.lv === x[0] ? 'primary tk-lvon' : ''}" data-tk="lv" data-v="${x[0]}">${x[1]}</button>`).join('')}</div></div>
<div class="tk-grid">${list.map((s, i) => `<button class="card tk-sc" data-tk="go" data-i="${i}"><span class="tk-ic2">${s.ic}</span><b>${esc(s.t)}</b><span class="small muted">Gợi ý cấp ${s.lv}</span></button>`).join('')}</div>
<div class="panel" style="margin-top:12px"><b>✍️ Chủ đề riêng</b><div class="row" style="margin-top:6px"><input id="tk-cus" type="text" data-tkcus="1" placeholder="${L === 'zh' ? 'Ví dụ: kể về chuyến đi chơi cuối tuần' : 'Ví dụ: bàn về việc làm việc từ xa'}" value="${esc(S.custom)}" style="flex:1;min-width:200px"><button class="btn primary" data-tk="cus">Bắt đầu</button></div></div>
${P.hist.filter(h => h.lg === L).length ? `<div class="panel" style="margin-top:12px"><button class="btn sm" data-tk="hist">${S.hOpen ? '▾' : '▸'} Các buổi gần đây (${P.hist.filter(h => h.lg === L).length})</button>${S.hOpen ? P.hist.filter(h => h.lg === L).map(h => `<details style="margin-top:8px"><summary>${esc(h.d)} · ${esc(h.s)} · ${h.n} lượt</summary><div class="tk-rep">${md(h.r)}</div></details>`).join('') : ''}</div>` : ''}
${S.err ? `<p class="tk-err">${esc(S.err)}</p>` : ''}</div>`;
  }

  document.addEventListener('click', e => {
    const b = e.target.closest && e.target.closest('[data-tk]'); if (!b || !root() || !root().contains(b)) return;
    const k = b.dataset.tk, i = +b.dataset.i;
    if (k === 'lv') { P.lv = +b.dataset.v; save(); paint(); }
    else if (k === 'go') start(SC[lang()][i]);
    else if (k === 'cus') { const v = (document.getElementById('tk-cus').value || '').trim(); if (!v) { S.err = 'Hãy nhập chủ đề muốn nói.'; paint(); return; } S.custom = v; start({ id: 'custom', ic: '✍️', t: v.slice(0, 40), lv: P.lv, custom: 1, d: v.slice(0, 300) }); }
    else if (k === 'menu') { S.scn = null; S.msgs = []; S.rep = null; S.err = ''; paint(); }
    else if (k === 'keep') { const o = S.kept; if (o) { S.kept = null; S.scn = o.scn; S.msgs = o.msgs; S.draft = o.draft; S.rep = null; S.err = ''; paint(); } }
    else if (k === 'again') start(S.scn);
    else if (k === 'retry') finish();
    else if (k === 'end') { if (confirm('Kết thúc và nhận đánh giá?')) finish(); }
    else if (k === 'send') { const t = (S.draft || '').trim(); if (!t || S.busy) return; if (S.rec) stopRec(); S.draft = ''; turn(t); }
    else if (k === 'mic') startRec();
    else if (k === 'say') { const m = S.msgs[i]; if (m) say(b.dataset.w === 'fix' ? m.fix : m.t, P.slow); }
    else if (k === 'slow') { const m = S.msgs[i]; if (m) say(m.t, true); }
    else if (k === 'tr') { const m = S.msgs[i]; if (m) { m.show = !m.show; paint(true); } }
    else if (k === 'sug') { const l = S.msgs[S.msgs.length - 1]; if (l && l.sug) { S.draft = l.sug[+b.dataset.k]; paint(true); const t = document.getElementById('tk-in'); if (t) t.focus(); } }
    else if (k === 'hist') { S.hOpen = !S.hOpen; paint(); }
  });
  document.addEventListener('change', e => { const k = e.target.dataset && e.target.dataset.tkc; if (!k || !root()) return; P[k] = e.target.checked; save(); paint(true); });
  document.addEventListener('input', e => { const d = e.target.dataset || {}; if (d.tkin) S.draft = e.target.value; if (d.tkcus) S.custom = e.target.value; });
  document.addEventListener('keydown', e => { if (e.target && e.target.id === 'tk-in' && e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); const t = (S.draft || '').trim(); if (t && !S.busy) { if (S.rec) stopRec(); S.draft = ''; turn(t); } } });

  const css = document.createElement('style');
  css.textContent = `.tk-wrap{max-width:820px}.tk-top{display:flex;align-items:center;gap:6px;margin-bottom:8px;flex-wrap:wrap}
.tk-tg{display:flex;flex-wrap:wrap;gap:6px 16px;font-size:13px;margin-bottom:8px}.tk-tg label{display:flex;align-items:center;gap:5px;cursor:pointer}
.tk-log{height:min(52vh,460px);overflow:auto;padding:12px;border:1px solid var(--line,#dde1e8);border-radius:12px;background:rgba(127,127,127,.05);display:flex;flex-direction:column;gap:10px}
.tk-m{max-width:86%;padding:9px 12px;border-radius:14px;line-height:1.55}.tk-m.a{align-self:flex-start;background:var(--card,#fff);border:1px solid var(--line,#dde1e8);border-bottom-left-radius:4px}
.tk-m.u{align-self:flex-end;background:var(--jade,#0a7f6e);color:#fff;border-bottom-right-radius:4px}.tk-t{font-size:16px}
.tk-bt{display:flex;gap:6px;margin-top:6px;flex-wrap:wrap}.tk-ic{border:1px solid var(--line,#dde1e8);background:transparent;color:inherit;border-radius:8px;padding:2px 9px;font-size:13px;cursor:pointer}
.tk-vi{margin-top:6px;padding-top:6px;border-top:1px dashed var(--line,#dde1e8);font-size:14px}
.tk-fix{margin-top:8px;padding:8px 10px;border-radius:10px;background:rgba(255,255,255,.96);color:#14213d;font-size:14px}.tk-fix .tk-ic{color:#14213d;border-color:#9aa4b2}.tk-why{margin-top:4px;color:#475467;font-size:13px}
.tk-ok{margin-top:6px;font-size:12.5px;opacity:.92}
.tk-sug{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}.tk-chip{border:1px solid var(--line,#dde1e8);background:var(--card,#fff);color:inherit;border-radius:999px;padding:6px 12px;font-size:14px;cursor:pointer;text-align:left}
.tk-in{display:flex;gap:8px;align-items:flex-end;margin-top:10px}.tk-in textarea{flex:1;resize:none;font:inherit;padding:9px 11px;border:1px solid var(--line,#dde1e8);border-radius:10px;background:transparent;color:inherit}
.tk-mic{width:52px;height:52px;border-radius:50%;border:0;font-size:22px;cursor:pointer;background:var(--jade,#0a7f6e);color:#fff;flex:none}.tk-mic.on{background:#dc2626;animation:tkp 1.1s infinite}
@keyframes tkp{50%{box-shadow:0 0 0 10px rgba(220,38,38,.18)}}@media(prefers-reduced-motion:reduce){.tk-mic.on{animation:none}}
.tk-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:10px;margin-top:12px}.tk-sc{display:flex;flex-direction:column;gap:4px;text-align:left;cursor:pointer;padding:14px}.tk-ic2{font-size:26px}
.tk-lvon{outline:2px solid currentColor;font-weight:800}#tk-cus{font:inherit;padding:9px 11px;border:1px solid var(--line,#dde1e8);border-radius:10px;background:transparent;color:inherit}.tk-err{color:#dc2626;margin:8px 0}.tk-rep{line-height:1.7}.tk-rep ul{margin:4px 0 4px 20px}`;
  document.head.appendChild(css);

  T.init = c => { cfg = c; };
  (function wire() {
    if (typeof VIEWS === 'undefined') return;
    const zh = typeof zhVoice === 'function';
    T.init({ lang: zh ? 'zh' : 'en', speak: (t, r) => zh ? say(t, r) : speak(t, r), stop: () => { try { zh ? stopSay() : stopSpeak(); } catch (e) { } } });
    VIEWS.talk = () => T.view();
  })();
  /* v137: bấm lại menu “Nói với AI” thì về trang chọn tình huống; cuộc trò chuyện dở được cất lại để mở tiếp */
  T.home = () => { if (!S.scn || S.busy || S.repBusy) return; stopRec(); if (S.rep === null && S.msgs.some(m => m.r === 'u')) S.kept = { scn: S.scn, msgs: S.msgs, draft: S.draft }; S.scn = null; S.msgs = []; S.rep = null; S.err = ''; S.draft = ''; };
  T.view = () => `<div id="tk-root">${html()}</div>`;
  T.stop = () => { stopRec(); };
})();
