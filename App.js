'use strict';
/* Nguyên ơi học đi: học từ vựng theo chủ đề (Thẻ, Đoạn văn, Đặt câu, Nghe chép, Shadowing, Đọc báo, Nhật ký, Báo cáo tuần).
   Dữ liệu lưu trong localStorage (khóa len-trinh.v3). Không cần mạng, trừ nút "Bổ sung IPA tự động". */
const KEY = 'len-trinh.v3', MIN = 60e3, DAY = 864e5, INT = [0, MIN, 5 * MIN, 10 * MIN, DAY, 3 * DAY, 7 * DAY, 30 * DAY], LVN = ['Mới', 'Khó', 'Khá khó', 'Nhẹ nhớ', 'Nhớ', 'Nhớ dai', 'Nhớ siêu dai', 'Khắc cốt ghi tâm'];
const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const p2 = n => String(n).padStart(2, '0');
const fmt = d => d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate());
const today = () => fmt(new Date());
const addDays = (s, n) => { const d = new Date(s + 'T00:00:00'); d.setDate(d.getDate() + n); return fmt(d); };
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const ns = () => ({ b: 0, due: null, lapses: 0, reps: 0 });
const reEsc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const slug = s => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'chu-de';

/* ---------- Dữ liệu ---------- */
const blank = () => ({ enb: {}, ipath: {}, grammar: [], gmRes: {}, topics: [], noted: [], articles: [], artRead: {}, journal: {}, dict: {}, placed: {}, writingTasks: [], lessons: [], lcRes: {}, listenTests: [], speaking: [], ltRes: {}, spRes: {}, writingSubs: {}, wDraft: {}, log: {}, day: {}, shadow: {}, settings: { newPerDay: 15, newSent: 8, sentGoal: 20, rate: 0.85, voice: '', goalDays: 5 } });
function load() { try { const j = JSON.parse(localStorage.getItem(KEY)); if (j && Array.isArray(j.topics)) { const b = blank(); const r = Object.assign(b, j, { settings: Object.assign(b.settings, j.settings || {}) }); migrate(r); return r; } } catch (e) { } return blank(); }
function migrate(st) {
  if (st.srsV2) return; const MP = { 1: 4, 2: 5, 3: 6, 4: 6, 5: 7, 6: 7 }, fix = x => { if (!x || !x.b) return; x.b = MP[x.b] || 4; x.due = typeof x.due === 'string' ? new Date(x.due + 'T00:00:00').getTime() : (x.due || Date.now()); };
  st.topics.forEach(t => { t.words.forEach(w => Object.values(w.srs || {}).forEach(fix)); t.sentences.forEach(q => fix(q.srs)); }); st.srsV2 = 1; st.settings.sentGoal = st.settings.sentGoal || 20;
}
let S = load();
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { toast('Không lưu được: bộ nhớ trình duyệt bị chặn hoặc đầy. Hãy xuất sao lưu.'); } }
const dayRec = () => (S.day[today()] = S.day[today()] || { new: 0, reviews: 0, sent: 0, shadow: 0, ok: 0, hard: 0, miss: 0, dict: 0, journal: 0 });
const ui = { view: 'home', tid: 'all', cs: null, ss: null, pv: { pi: 0, ipa: true, vi: true, hide: false }, sh: { pi: 0, li: 0, res: null, rec: false, hide: false }, tok: 0, msg: null, open: {}, pick: new Set(), sfilter: '', ipa: { text: '', acc: 'uk', res: null }, nfilter: '', lk: {}, dc: { src: 'p', pi: 0, aid: '', i: 0, res: null, val: '', hint: 0, done: false }, hlTok: 0, hidePlaced: false, onlyNew: false, jr: { mood: '', text: '', open: null }, rp: { off: 0 }, nw: { id: null, mode: 'all', open: {}, paste: false } };
const selTopics = tid => tid === 'all' ? S.topics : /^mix:/.test(tid || '') ? (ids => S.topics.filter(t => ids.indexOf(t.id) >= 0))(tid.slice(4).split(',')) : S.topics.filter(t => t.id === tid);

/* ---------- Tiện ích: so khớp, khoảng cách, diff ---------- */
const nz = s => String(s).toLowerCase().replace(/[’‘]/g, "'").replace(/[^a-z0-9' ]+/g, ' ').replace(/\s+/g, ' ').trim();
const CONTR = [[/won't/g, 'will not'], [/can't/g, 'can not'], [/cannot/g, 'can not'], [/n't/g, ' not'], [/'m\b/g, ' am'], [/'re\b/g, ' are'], [/'ve\b/g, ' have'], [/'ll\b/g, ' will'], [/\bit's\b/g, 'it is'], [/\bhe's\b/g, 'he is'], [/\bshe's\b/g, 'she is'], [/\bthat's\b/g, 'that is'], [/\bthere's\b/g, 'there is'], [/\bwhat's\b/g, 'what is'], [/\blet's\b/g, 'let us']];
const nzs = s => { let x = String(s).toLowerCase().replace(/[’‘]/g, "'"); CONTR.forEach(([a, b]) => x = x.replace(a, b)); return x.replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim(); };
function lev(a, b) { const m = a.length, n = b.length; if (!m) return n; if (!n) return m; let prev = Array.from({ length: n + 1 }, (_, j) => j); for (let i = 1; i <= m; i++) { const cur = [i]; for (let j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); prev = cur; } return prev[n]; }
function judgeWord(input, answers) { const x = nz(input); if (!x) return 'no'; if (answers.some(a => nz(a) === x)) return 'yes'; if (x.length > 3 && answers.some(a => lev(nz(a), x) <= 1)) return 'near'; return 'no'; }
function lcsDiff(a, b) {
  const n = a.length, m = b.length, dp = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) dp[i][j] = a[i] === b[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
  const ops = []; let i = 0, j = 0;
  while (i < n && j < m) { if (a[i] === b[j]) { ops.push({ w: a[i], t: 'ok' }); i++; j++; } else if (dp[i + 1][j] >= dp[i][j + 1]) ops.push({ w: a[i++], t: 'miss' }); else ops.push({ w: b[j++], t: 'extra' }); }
  while (i < n) ops.push({ w: a[i++], t: 'miss' }); while (j < m) ops.push({ w: b[j++], t: 'extra' });
  return { ops, ratio: (n + m) ? 2 * dp[0][0] / (n + m) : 1, hit: dp[0][0] };
}
const diffHtml = ops => ops.map(o => o.t === 'ok' ? esc(o.w) : o.t === 'miss' ? `<span class="miss" title="thiếu hoặc sai">${esc(o.w)}</span>` : `<del class="extra" title="thừa">${esc(o.w)}</del>`).join(' ');
function clozeOf(w) {
  if (!w.ex) return null;
  const re = new RegExp('\\b' + reEsc(w.w) + '(?:s|es|ed|d|ing)?\\b', 'i'), m = w.ex.match(re);
  return m ? { text: w.ex.replace(new RegExp(re.source, 'gi'), '_____'), ans: m[0] } : null;
}

/* ---------- SRS: 7 mốc nhớ (1 phút, 5 phút, 10 phút, 1 ngày, 3 ngày, 7 ngày, 1 tháng) ---------- */
const isDue = s => (typeof s.due === 'number' ? s.due : 0) <= Date.now();
const GN = { 1: 'Again', 2: 'Hard', 3: 'Good', 4: 'Easy' }, GCLS = { 1: 'bad', 2: 'warn', 3: 'pri', 4: 'go' };
/* Tính trước 4 lịch bằng ts-fsrs (không ghi vào dữ liệu). Giữ trong c.pv để bấm nút chỉ áp dụng đúng lịch đã hiển thị. */
function pvOf(c, k) { if (!SRS.ok) return null; if (!c.pv || c.pv.k !== k) c.pv = { k, p: SRS.preview(k.s, new Date()) }; return c.pv.p; }
function applyGrade(s, g, kind, p) {
  const wasNew = !s.f && !s.b; s.reps = (s.reps || 0) + 1; if (g === 1) s.lapses = (s.lapses || 0) + 1;
  SRS.apply(s, p, g);
  const r = dayRec(); if (wasNew) r[kind === 'sent' ? 'sentNew' : 'new'] = (r[kind === 'sent' ? 'sentNew' : 'new'] || 0) + 1;
  if (kind === 'sent') { r.sent++; if (g >= 2) { r.sentOk = (r.sentOk || 0) + 1; s.pd = today(); } } else r.reviews++;
  if (g >= 3) r.ok = (r.ok || 0) + 1; else if (g === 2) r.hard = (r.hard || 0) + 1; else r.miss = (r.miss || 0) + 1;
  S.log[today()] = (S.log[today()] || 0) + 1; save();
}
const shortTense = t => { const [a, b] = String(t).split(' · '); return b && /^(Động từ khuyết thiếu|Cấu trúc bắt buộc|Nghĩa vụ|Lời rủ rê|Động từ tri giác)$/.test(a) ? b.replace(/\s*\(.*?\)/g, '').trim() : a; };
const dueTxt = ms => ms < 36e5 ? Math.round(ms / MIN) + ' phút' : ms < 30 * DAY ? Math.round(ms / DAY) + ' ngày' : '1 tháng';
function streak() { let n = 0, d = today(); if (!S.log[d]) d = addDays(d, -1); while (S.log[d] > 0) { n++; d = addDays(d, -1); } return n; }

/* Mỗi từ chỉ có MỘT lịch ôn (w.srs.r). Mỗi lần hiện, chọn ngẫu nhiên 1 kiểu: nhận biết, gõ từ, hoặc điền từ vào câu (nếu có câu). Từ mới luôn bắt đầu bằng nhận biết. */
/* Kiểu thẻ: phải lật đúng thẻ nhận biết (Hard/Good/Easy) đủ OKR lần thì mới xáo sang gõ từ / điền câu, để không phải điền một từ mới chỉ nhớ mang máng. */
const OKR = 5, okR = s => (s && s.okR) || 0;
const pickTy = (w, s) => { if (!s || s.b === 0 || okR(s) < OKR) return 'r'; const ty = ['r', 'p']; if (clozeOf(w)) ty.push('c'); return ty[Math.floor(Math.random() * ty.length)]; };
function cardsOf(tp) { return tp.words.map(w => { w.srs = w.srs || {}; const s = w.srs.r || (w.srs.r = ns()); return { tp, w, ty: pickTy(w, s), s }; }); }
/* Ô đếm từ (giống web tiếng Trung): mỗi từ một trạng thái, gộp từ các thẻ của từ đó. */
const ST_EN = { n: 'Mới', l: 'Đang học', d: 'Cần ôn', k: 'Đã nhớ' };
const wSt = w => { const s = (w.srs || {}).r; if (!s || !(s.b > 0)) return 'n'; if (SRS.isLearning && SRS.isLearning(s)) return 'l'; if (isDue(s)) return 'd'; return 'k'; }; /* Thẻ đang ở bước học lại luôn tính là Đang học (kể cả khi đã tới giờ), chỉ thẻ ôn dài hạn tới hạn mới là Cần ôn. */
function enStats(tid) {
  const ws = selTopics(tid || 'all').flatMap(t => t.words); if (!ws.length) return ''; const st = ws.map(w => ({ w, s: wSt(w) })), n = k => st.filter(x => x.s === k).length;
  return `<div class="zst"><div><b>${ws.length}</b><span>Tổng số từ</span></div><div><b>${ws.length - n('n')}</b><span>Đã học</span></div><div><b class="g">${n('k')}</b><span>Đã nhớ</span></div><div><b class="r">${n('d')}</b><span>Cần ôn tập</span></div><div class="zbar${ws.length > 150 ? ' sm' : ''}" aria-label="Tiến độ từng từ">${st.map(x => `<i class="${x.s}" title="${esc(x.w.w)} · ${ST_EN[x.s]}"></i>`).join('')}</div><div class="zleg"><span><i class="n"></i>Mới ${n('n')}</span><span><i class="l"></i>Đang học ${n('l')}</span><span><i class="d"></i>Cần ôn ${n('d')}</span><span><i class="k"></i>Đã nhớ ${n('k')}</span></div>${(() => { const ids = new Set(selTopics(tid || 'all').map(t => t.id)), wm = new Map(selTopics(tid || 'all').flatMap(t => t.words.map(w => [t.id + '|' + w.w, w]))), m = (dayRec().memW || []).filter(x => ids.has(x.split('|')[0]) && wm.get(x) && wSt(wm.get(x)) === 'k').length; return `<div class="zday">🧠 Hôm nay đã nhớ <b>${m}</b> từ${m ? '' : ' · bấm Good/Easy khi đã thuộc để tính vào đây'}</div>`; })()}</div>`;
}
function cardQueue(tid, extra = 0) {
  /* Mỗi từ có nhiều thẻ (nhận biết, gõ từ, điền câu). Giống Anki "bury siblings": mỗi phiên chỉ lấy MỘT thẻ cho mỗi từ,
     và từ nào đã chấm hôm nay thì các thẻ còn lại của nó để sang hôm sau (trừ thẻ đang ở bước học lại). */
  const due = [], newR = [], newO = [], ans = new Set(dayRec().ansW || []), lrn = s => !!(SRS.isLearning && SRS.isLearning(s)), wk = c => c.tp.id + '|' + c.w.w;
  selTopics(tid).forEach(tp => cardsOf(tp).forEach(c => { const busy = ans.has(wk(c)) && !lrn(c.s); if (busy) return; if (c.s.b > 0) { if (isDue(c.s)) due.push(c); } else if (c.ty === 'r') newR.push(c); else if (c.w.srs.r.b > 0) newO.push(c); }));
  const budget = Math.max(0, S.settings.newPerDay - (dayRec().new || 0)) + extra, seen = new Set();
  const one = c => { const k = wk(c), L = lrn(c.s); if (!L && seen.has(k)) return false; seen.add(k); return true; };
  const d = shuffle(due).sort((a, b) => lrn(b.s) - lrn(a.s)).filter(one), f = [...newO, ...newR].filter(one);
  return { due: d, fresh: f.slice(0, budget), totalNew: f.length };
}
const sentsOf = tp => tp.sentences.map(s => (s.srs = s.srs || ns(), { tp, q: s, s: s.srs }));
function sentQueue(tid, extra = 0) {
  /* Mỗi ngày: 20 câu MỚI ngẫu nhiên (đều các chủ đề) + 20 câu CŨ ngẫu nhiên để ôn = 40 câu. Kế hoạch được chốt một lần/ngày. */
  const NEWN = S.settings.sentGoal || 20, REVN = S.settings.revSent == null ? 20 : S.settings.revSent, td = today(), r = dayRec();
  const TPS = tid === 'all' || !S.topics.some(t => t.id === tid) ? S.topics : S.topics.filter(t => t.id === tid), PK = TPS === S.topics ? 'all' : tid;
  if (r.plan && !r.plans) { r.plans = { all: r.plan }; } r.plans = r.plans || {};
  const all = TPS.flatMap(sentsOf), key = c => c.tp.id + '|' + c.q.vi, byKey = {}; all.forEach(c => { byKey[key(c)] = c; });
  const pickNew = (n, skip) => {
    const per = TPS.map(tp => shuffle(sentsOf(tp).filter(c => c.s.b === 0 && !skip.has(key(c))))), out = []; let i = 0;
    while (out.length < n && per.some(l => l.length > i)) { shuffle(per.filter(l => l.length > i)).forEach(l => { if (out.length < n) out.push(l[i]); }); i++; }
    return out;
  };
  if (r.plans[PK] && !r.sentOk && !r.sent && (r.plans[PK].n.length < NEWN || r.plans[PK].r.length < REVN) && all.length) r.plans[PK] = null; /* dữ liệu nạp thêm trong ngày, chưa học thì lập lại */
  if (!r.plans[PK]) {
    const nw = pickNew(NEWN, new Set()), used = new Set(nw.map(key));
    const rv = shuffle(all.filter(c => c.s.b > 0 && c.s.pd !== td && !used.has(key(c)))).slice(0, REVN);
    r.plans[PK] = { n: nw.map(key), r: rv.map(key) }; save();
  }
  if (extra) { const have = new Set(r.plans[PK].n.concat(r.plans[PK].r)); r.plans[PK].n = r.plans[PK].n.concat(pickNew(extra, have).map(key)); save(); }
  const items = r.plans[PK].n.concat(r.plans[PK].r).map(k => byKey[k]).filter(Boolean), pending = items.filter(c => c.s.pd !== td);
  const order = shuffle(pending.slice()), totalNew = all.filter(c => c.s.b === 0).length;
  return { order, due: order.filter(c => c.s.b > 0), fresh: order.filter(c => c.s.b === 0), totalNew, goal: items.length, done: items.length - pending.length };
}
function counts() { const c = cardQueue('all'), s = sentQueue('all'); return { cards: c.due.length + c.fresh.length, sents: s.due.length + s.fresh.length }; }

/* ---------- Giọng nói ---------- */
const tts = 'speechSynthesis' in window;
const voiceScore = v => (/natural|neural|online/i.test(v.name) ? 100 : 0) + (/premium|enhanced|siri/i.test(v.name) ? 60 : 0) + (/google/i.test(v.name) ? 40 : 0) + (/aria|jenny|guy|sonia|libby|ryan|samantha|ava|allison|serena|daniel/i.test(v.name) ? 20 : 0) + (/en-US|en-GB/i.test(v.lang) ? 10 : 0) - (/zira|david|mark|hazel|george/i.test(v.name) && !/natural|online/i.test(v.name) ? 30 : 0);
function pickVoice() { if (!tts) return null; const vs = speechSynthesis.getVoices().filter(v => /^en/i.test(v.lang)); if (S.settings.voice) { const v = vs.find(v => v.name === S.settings.voice); if (v) return v; } return [...vs].sort((a, b) => voiceScore(b) - voiceScore(a))[0] || null; }
function speak(text, rate) {
  return new Promise(res => {
    if (!tts) { toast('Trình duyệt này không hỗ trợ đọc tiếng Anh. Hãy dùng Chrome hoặc Edge.'); return res(); }
    const u = new SpeechSynthesisUtterance(text), v = pickVoice(); u.lang = v ? v.lang : 'en-US'; u.rate = rate || S.settings.rate; if (v) u.voice = v;
    u.onend = u.onerror = () => res(); speechSynthesis.speak(u);
  });
}
const stopSpeak = () => { ui.tok++; if (tts) speechSynthesis.cancel(); if (ui.rec) { try { ui.rec.abort(); } catch (e) { } } document.querySelectorAll('.line.playing').forEach(x => x.classList.remove('playing')); const b = $('#echo'); if (b) b.textContent = ''; };
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
function listen() {
  return new Promise((res, rej) => {
    if (!SR) return rej('unsupported');
    const r = new SR(); r.lang = 'en-US'; r.interimResults = false; r.maxAlternatives = 1; let got = false;
    r.onresult = e => { got = true; res(e.results[0][0].transcript); };
    r.onerror = e => rej(e.error || 'error'); r.onend = () => { if (!got) rej('no-speech'); };
    ui.rec = r; try { r.start(); } catch (e) { rej('error'); }
  });
}
function toast(t) { const el = $('#toast'); el.textContent = t; el.classList.add('show'); clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove('show'), 3200); }

/* ---------- Nhập dữ liệu ---------- */
function importText(txt) {
  txt = (txt || '').replace(/^\uFEFF/, '').trim(); if (!txt) return { err: 'Chưa có nội dung để nhập.' };
  txt = txt.replace(/^```(?:json)?\s*/i, '').replace(/```\s*$/, '').trim();
  if (txt[0] === '{' || txt[0] === '[') { try { return importPack(JSON.parse(txt)); } catch (e) { return { err: 'File JSON bị lỗi cú pháp: ' + e.message + '. Hãy nhờ Claude gửi lại file.' }; } }
  return importRaw(txt);
}
function importPack(j) {
  let list = Array.isArray(j) ? j : j.topics ? j.topics : (j.words ? [j] : null);
  const lss = !Array.isArray(j) && Array.isArray(j.lessons) ? j.lessons : [];
  lss.forEach(t => { if (!t.id || !Array.isArray(t.paras)) return; S.lessons = S.lessons || []; const i = S.lessons.findIndex(x => x.id === t.id); if (i >= 0) S.lessons[i] = t; else S.lessons.push(t); });
  const gms = !Array.isArray(j) && Array.isArray(j.grammar) ? j.grammar : [];
  gms.forEach(g => { if (!g.id || !Array.isArray(g.theory)) return; S.grammar = S.grammar || []; const i = S.grammar.findIndex(x => x.id === g.id); if (i >= 0) S.grammar[i] = g; else S.grammar.push(g); });
  const lts = !Array.isArray(j) && Array.isArray(j.listenTests) ? j.listenTests : [], sps = !Array.isArray(j) && Array.isArray(j.speaking) ? j.speaking : [];
  lts.forEach(t => { if (!t.id || !Array.isArray(t.qs) || !Array.isArray(t.script)) return; S.listenTests = S.listenTests || []; const i = S.listenTests.findIndex(x => x.id === t.id); if (i >= 0) S.listenTests[i] = t; else S.listenTests.push(t); });
  sps.forEach(t => { if (!t.id || !Array.isArray(t.lines)) return; S.speaking = S.speaking || []; const i = S.speaking.findIndex(x => x.id === t.id); if (i >= 0) S.speaking[i] = t; else S.speaking.push(t); });
  const arts = !Array.isArray(j) && Array.isArray(j.articles) ? j.articles : [], wts = !Array.isArray(j) && Array.isArray(j.writingTasks) ? j.writingTasks : [];
  if ((!list || !list.length) && !arts.length && !wts.length && !lts.length && !sps.length && !lss.length && !gms.length) return { err: 'Không thấy chủ đề hay bài báo nào. File cần có mục "topics" (hoặc "words") hoặc "articles".' };
  list = list || [];
  const rep = { topics: 0, wNew: 0, wUp: 0, pas: 0, sen: 0, wr: 0, art: 0, warn: [] };
  wts.forEach(w => { if (!w.id || !w.prompt || !w.title) { return; } const o = Object.assign({ task: 1, kind: '', minWords: 80, minutes: 20, promptVi: '', tips: [], vocab: [], outline: [], model: '' }, w); const i = S.writingTasks.findIndex(x => x.id === o.id); if (i >= 0) S.writingTasks[i] = o; else S.writingTasks.push(o); rep.wt = (rep.wt || 0) + 1; });
  arts.forEach(a => {
    const paragraphs = (Array.isArray(a.paragraphs) ? a.paragraphs : []).map(par => (Array.isArray(par) ? par : []).map(s => ({ en: String(s.en || '').trim(), vi: String(s.vi || '').trim() })).filter(s => s.en)).filter(par => par.length);
    if (!a.title || !paragraphs.length) { rep.warn.push('Bỏ qua một bài báo thiếu tiêu đề hoặc nội dung.'); return; }
    const id = a.id ? slug(a.id) : slug(a.title), o = { id, title: String(a.title), source: a.source || '', level: a.level || '', summary: a.summary || '', tags: Array.isArray(a.tags) ? a.tags : [], paragraphs }, i = S.articles.findIndex(x => x.id === id);
    if (i >= 0) S.articles[i] = o; else S.articles.push(o); rep.art++;
  });
  list.forEach(t => {
    if (!t || !Array.isArray(t.words) || (!t.words.length && !(t.passages || []).length)) { rep.warn.push('Bỏ qua một chủ đề vì không có "words".'); return; }
    const name = String(t.name || 'Chủ đề').trim(), id = t.id ? slug(t.id) : slug(name);
    let tp = S.topics.find(x => x.id === id || x.name.toLowerCase() === name.toLowerCase());
    if (!tp) { tp = { id, name, created: today(), words: [], passages: [], sentences: [], writings: [] }; S.topics.push(tp); } else tp.name = name;
    tp.writings = tp.writings || []; rep.topics++;
    (t.writings || []).forEach(w => { const ss = (w.sentences || []).map(x => ({ vi: String(x.vi || '').trim(), en: String(x.en || '').trim(), alt: Array.isArray(x.alt) ? x.alt : [] })).filter(x => x.vi && x.en); if (!w.title || !ss.length) return; const i = tp.writings.findIndex(x => x.title === w.title); if (i >= 0) tp.writings[i] = { title: w.title, sentences: ss }; else tp.writings.push({ title: w.title, sentences: ss }); rep.wr++; });
    t.words.forEach(w => {
      const word = String(w.w || w.word || '').trim(); if (!word) return;
      const o = { w: word, ipa: String(w.ipa || '').replace(/^\/|\/$/g, '').trim(), pos: w.pos || '', vi: w.vi || w.meaning || '', ex: w.ex || '', exVi: w.exVi || '', coll: Array.isArray(w.coll) ? w.coll : [] }; if (w.def) o.def = String(w.def); if (Array.isArray(w.xs)) o.xs = w.xs.filter(x => x && x.en).map(x => ({ en: String(x.en), vi: String(x.vi || "") }));
      const old = tp.words.find(x => x.w.toLowerCase() === word.toLowerCase());
      if (old) { Object.assign(old, o); rep.wUp++; } else { o.srs = { r: ns(), p: ns() }; tp.words.push(o); rep.wNew++; }
      if (!o.vi) rep.warn.push(`Từ "${word}" chưa có nghĩa tiếng Việt.`);
    });
    (t.passages || []).forEach(p => {
      const lines = (p.lines || []).map(l => ({ en: String(l.en || '').trim(), vi: l.vi || '', ipa: String(l.ipa || '').replace(/^\/|\/$/g, '').trim() })).filter(l => l.en);
      if (!lines.length) return; const title = p.title || 'Đoạn văn';
      const i = tp.passages.findIndex(x => x.title === title); const o = { title, lines }; if (Array.isArray(p.form) && p.form.length) o.form = p.form.map(f => ({ q: String(f.q || ''), a: String(f.a || ''), alt: f.alt || [] })); if (p.level) o.level = p.level; if (i >= 0) tp.passages[i] = o; else tp.passages.push(o); rep.pas++;
    });
    (t.sentences || []).forEach(s => {
      const en = (Array.isArray(s.en) ? s.en : [s.en]).filter(Boolean); if (!s.vi || !en.length) { rep.warn.push('Bỏ qua một câu đặt câu thiếu "vi" hoặc "en".'); return; }
      const old = tp.sentences.find(x => x.vi === s.vi), o = { vi: s.vi, en, uses: s.uses || [], note: s.note || '', tense: s.tense || '', alts: (Array.isArray(s.alts) ? s.alts : []).map(x => ({ vi: String(x.vi || '').trim(), en: (Array.isArray(x.en) ? x.en : [x.en]).filter(Boolean), tense: x.tense || '' })).filter(x => x.vi && x.en.length) };
      if (old) Object.assign(old, o); else { o.srs = ns(); tp.sentences.push(o); } rep.sen++;
    });
    if (tp.words.length && tp.passages.length) { const all = tp.passages.flatMap(p => p.lines.map(l => l.en)).join(' ').toLowerCase(), miss = tp.words.filter(w => !new RegExp('\\b' + reEsc(w.w.toLowerCase()) + '(s|es|ed|d|ing)?\\b').test(all)); if (miss.length) rep.warn.push(`Các đoạn văn chưa dùng: ${miss.map(w => w.w).join(', ')}.`); }
    if (!tp.passages.length && tp.words.length) rep.warn.push(`Chủ đề "${name}" chưa có đoạn văn.`);
  });
  save(); return { rep };
}
function importRaw(txt) {
  let name = '', tp = null; const rep = { topics: 0, wNew: 0, wUp: 0, pas: 0, sen: 0, warn: [], raw: true }, made = [];
  const ensure = () => { if (tp) return tp; const nm = name || ('Chủ đề ' + today()); tp = S.topics.find(x => x.name.toLowerCase() === nm.toLowerCase()); if (!tp) { tp = { id: slug(nm) + '-' + Math.random().toString(36).slice(2, 5), name: nm, created: today(), words: [], passages: [], sentences: [] }; S.topics.push(tp); } if (!made.includes(tp)) { made.push(tp); rep.topics++; } return tp; };
  txt.split(/\r?\n/).forEach(raw => {
    const l = raw.trim(); if (!l) return;
    if (/^#+\s*/.test(l)) { name = l.replace(/^#+\s*/, '').trim(); tp = null; return; }
    let w, ipa = '', pos = '', vi = '';
    const parts = l.split('|').map(x => x.trim());
    if (parts.length >= 4) [w, ipa, pos, vi] = parts; else { const m = l.match(/^(.+?)\s*(?:\t|\s[-–—:=]\s|\s?[:=]\s|\s*\|\s*)\s*(.+)$/); if (m) { w = m[1].trim(); vi = m[2].trim(); } else { w = l; } }
    if (!w) return; const t = ensure(); const old = t.words.find(x => x.w.toLowerCase() === w.toLowerCase());
    if (old) { if (vi) old.vi = vi; if (ipa) old.ipa = ipa.replace(/^\/|\/$/g, ''); if (pos) old.pos = pos; rep.wUp++; } else { t.words.push({ w, ipa: ipa.replace(/^\/|\/$/g, ''), pos, vi, ex: '', exVi: '', coll: [], srs: { r: ns(), p: ns() } }); rep.wNew++; }
    if (!vi && !old) rep.warn.push(`Từ "${w}" chưa có nghĩa. Thẻ vẫn tạo được nhưng bạn nên bổ sung.`);
  });
  if (!rep.wNew && !rep.wUp) return { err: 'Không đọc được từ nào. Mỗi dòng viết dạng "word - nghĩa tiếng Việt", chủ đề bắt đầu bằng "# Tên chủ đề".' };
  save(); return { rep };
}
const REP_FMT = '{"format":"lentrinh-pack","version":1,"topics":[{"id":"ten-ngan-gon","name":"Tên chủ đề","words":[{"w":"router","ipa":"ˈruːtər","pos":"n","vi":"bộ định tuyến","ex":"The router is in the server room.","exVi":"Bộ định tuyến nằm trong phòng máy chủ.","coll":["configure a router"]}],"passages":[{"title":"Tiêu đề","lines":[{"en":"Câu tiếng Anh.","vi":"Bản dịch.","ipa":"IPA cả câu"}]}],"sentences":[{"vi":"Câu tiếng Việt để dịch","en":["Đáp án 1","Đáp án 2"],"uses":["từ cần dùng"],"tense":"Quá khứ đơn · S + V2/V-ed","note":"Giải thích ngắn"}]}]}';
function claudePrompt(listText) {
  return `Hãy soạn gói bài cho web học từ vựng của tôi từ danh sách bên dưới. Trả về DUY NHẤT một khối JSON (không thêm lời dẫn) theo đúng mẫu:\n${REP_FMT}\n\nYêu cầu:\n- Tự phân nhóm từ thành các chủ đề hợp lý (6 đến 15 từ mỗi chủ đề); mỗi từ có IPA (kiểu Anh-Mỹ, không có dấu gạch chéo), từ loại, nghĩa, 1 câu ví dụ có từ đó và bản dịch.\n- Mỗi chủ đề có 1 đoạn văn 6 đến 10 câu, trình độ A2 đến B1, dùng ĐỦ mọi từ của chủ đề, mỗi câu kèm bản dịch tiếng Việt tự nhiên và IPA cả câu.\n- Mỗi chủ đề có 8 đến 10 câu tiếng Việt để dịch sang tiếng Anh, mỗi câu dùng 1 đến 2 từ của chủ đề, có 1 đến 3 đáp án chấp nhận được, "tense" gợi ý thì hoặc cấu trúc cần dùng (ghi tên thì và công thức ngắn, ví dụ "Quá khứ đơn · S + V2/V-ed"), và "note" giải thích điểm ngữ pháp.\n- Chỉ dùng từ trong danh sách làm từ mục tiêu, không bịa nghĩa.\n\nDanh sách từ:\n${listText}`;
}
async function fillIpa() {
  const words = S.topics.flatMap(t => t.words).filter(w => !w.ipa && !/\s/.test(w.w)); if (!words.length) return toast('Mọi từ đã có IPA.');
  toast(`Đang tra IPA cho ${words.length} từ…`); let n = 0;
  for (const w of words) {
    try { const r = await fetch('https://api.dictionaryapi.dev/v2/entries/en/' + encodeURIComponent(w.w.toLowerCase())); if (!r.ok) continue; const j = await r.json(), e = j[0], ph = (e.phonetic || (e.phonetics || []).map(p => p.text).find(Boolean) || ''); if (ph) { w.ipa = ph.replace(/^\/|\/$/g, ''); n++; } if (!w.pos && e.meanings && e.meanings[0]) w.pos = e.meanings[0].partOfSpeech.slice(0, 4); } catch (e) { break; }
  }
  save(); ui.msg = { text: n ? `Đã bổ sung IPA cho ${n}/${words.length} từ.` : 'Không tra được IPA (cần có mạng). Bạn có thể nhờ Claude soạn IPA.', kind: n ? '' : 'warn' }; render();
}

/* ---------- Giao diện chung ---------- */
const VIEWS = {};
function nav() {
  const c = counts(), G = [['IELTS Master', [['dash', '🏠', 'Dashboard', 0], ['path', '🧭', 'Lộ trình', 0], ['mt', '🧪', 'Luyện đề tổng hợp', 0], ['enb', '📒', 'Sổ lỗi', Object.values(S.enb || {}).filter(e => !e.mastered).length]]], ['4 kỹ năng IELTS', [['il', '🎧', 'Listening', 0], ['ir', '📖', 'Reading', 0], ['iw', '✍️', 'Writing', 0], ['is', '🎤', 'Speaking', 0]]], ['Học', [['home', '🏠', 'Chủ đề', 0], ['cards', '🃏', 'Ôn tập Flashcards', c.cards], ['gm', '📐', 'Ngữ pháp', 0], ['ai', '🤖', 'Trợ lý AI', 0]]], ['Luyện kỹ năng', [['lt', '🎧', 'Nghe chép', 0], ['talk', '💬', 'Nói với AI', 0], ['shadow', '🗣️', 'Shadowing', 0], ['news', '📰', 'Đọc báo', 0], ['journal', '📔', 'Nhật ký', 0]]], ['Công cụ', [['ipa', '🔤', 'Tra IPA', 0], ['noted', '📒', 'Đã note', S.noted.length], ['report', '📊', 'Báo cáo tuần', 0]]]];
  $('#nav').innerHTML = G.map(g => `<div class="navgroup">${g[0]}</div>` + g[1].map(i => `<button data-act="go" data-v="${i[0]}" class="${ui.view === i[0] ? 'on' : ''}" ${ui.view === i[0] ? 'aria-current="page"' : ''}><span class="ni">${i[1]}</span>${i[2]}${i[3] ? `<span class="badge">${i[3]}</span>` : ''}</button>`).join('')).join('');
  const sf = $('#sidefoot'); if (sf) { const st = streak(); sf.innerHTML = `<div class="streakcard"><span class="fl">${st ? '🔥' : '🌱'}</span><div><b>${st}</b><span>${st ? 'ngày học liên tiếp' : 'Học hôm nay để bắt đầu chuỗi'}</span></div></div><button class="themebtn" data-act="theme">🌓 Đổi giao diện sáng / tối</button>`; }
}
const VIEW_ALIAS = { skills: 'iw', write: 'iw' };
function render() { if (VIEW_ALIAS[ui.view]) ui.view = VIEW_ALIAS[ui.view]; if (!VIEWS[ui.view]) ui.view = VIEWS.dash ? 'dash' : 'home'; try { $('#app').innerHTML = VIEWS[ui.view](); } catch (e) { console.error(e.stack); $('#app').innerHTML = '<div class="panel"><h2>⚠️ Màn hình này bị lỗi</h2><p>' + esc(e.message) + '</p><p class="small muted">Chụp màn hình dòng này gửi Claude. Có thể do thiếu file hoặc file cũ: thử Ctrl+F5.</p><button class="btn pri" data-act="go" data-v="home">Về trang Chủ đề</button></div>'; } nav(); const f = $('#ans') || $('#sans') || $('#dans') || $('#jtx'); if (f && !ui.noFocus) f.focus(); if (ui.view === 'journal') jRender(); try { saveResume(); } catch (e) { } }
function topicSelect(only) {
  const list = only ? S.topics.filter(only) : S.topics.filter(t => t.words.length);
  return `<label class="small muted" for="tsel">Chủ đề</label> <select id="tsel" data-chg="tsel">${only ? '' : '<option value="all">Tất cả chủ đề</option>'}${list.map(t => `<option value="${t.id}" ${ui.tid === t.id ? 'selected' : ''}>${esc(t.name)}</option>`).join('')}</select>`;
}
function empty(msg) { return `<div class="panel"><h2>Chưa có dữ liệu</h2><p>${msg}</p><button class="btn pri" data-act="go" data-v="home">Về trang Chủ đề để nhập từ vựng</button></div>`; }
const spk = (t, extra = '') => `<button class="ico" data-act="say" data-t="${esc(t)}" aria-label="Nghe" title="Nghe">🔊</button>${extra}`;

/* ---------- Trang Chủ đề ---------- */
const greet = () => { const h = new Date().getHours(); return h < 11 ? 'Chào buổi sáng' : h < 14 ? 'Chào buổi trưa' : h < 18 ? 'Chào buổi chiều' : 'Chào buổi tối'; };
function hero(c) {
  const done = S.log[today()] || 0, left = c.cards + c.sents, pct = done + left ? Math.round(100 * done / (done + left)) : (done ? 100 : 0), st = streak();
  const go = c.cards ? ['cards', '🃏 Học ' + c.cards + ' thẻ ngay'] : (S.journal[today()] ? ['report', '📊 Xem báo cáo tuần'] : ['journal', '📔 Viết nhật ký hôm nay']);
  const msg = !S.topics.length ? 'Nhập chủ đề đầu tiên để bắt đầu nhé.' : left ? `Hôm nay còn ${c.cards} thẻ và ${c.sents} câu đang chờ. Mỗi ngày một chút, đừng bỏ chuỗi ${st} ngày nhé.` : 'Bạn đã hoàn thành phần ôn hôm nay. Thử nghe chép hoặc viết nhật ký để luyện thêm.';
  return `<section class="hero"><div class="grow"><h1>${greet()}, Nguyên ơi! 👋</h1><p>${msg}</p><div class="row" style="margin-top:14px"><button class="btn big" data-act="go" data-v="${go[0]}">${go[1]}</button></div></div><div class="ring" style="--p:${pct}"><div><b>${pct}%</b><small>hôm nay</small></div></div></section>`;
}
VIEWS.home = () => {
  const c = counts(), r = dayRec(), nW = S.topics.reduce((a, t) => a + t.words.length, 0), mastered = S.topics.reduce((a, t) => a + t.words.filter(w => w.srs && w.srs.r && w.srs.r.b >= 6).length, 0);
  const m = ui.msg; ui.msg = null;
  const msgHtml = !m ? '' : `<div class="msg ${m.kind || ''}" role="status">${m.html || esc(m.text)}</div>`;
  const stats = `<div class="grid g4" style="margin-bottom:18px"><div class="stat"><b>${c.cards}</b><span>thẻ cần học hôm nay</span></div><div class="stat"><b>${c.sents}</b><span>câu cần đặt hôm nay</span></div><div class="stat"><b>${streak()}</b><span>ngày liên tiếp</span></div><div class="stat"><b>${mastered}/${nW}</b><span>từ đã nhớ dài hạn (từ 7 ngày)</span></div></div>`;
  const imp = `<div class="panel"><h2>Nhập từ vựng</h2><p class="muted small" style="margin-top:0">Cách nhanh nhất: gửi danh sách từ cho Claude, nhận lại một file <b>.json</b> đã có đoạn văn, IPA, bản dịch và câu đặt câu, rồi kéo thả vào ô dưới. Cũng có thể dán thẳng danh sách thô, mỗi dòng "word - nghĩa", chủ đề bắt đầu bằng "# Tên chủ đề" (chỉ tạo thẻ).</p>
    <div class="drop" id="drop"><p style="margin:0 0 8px"><b>Kéo thả file .json hoặc .txt vào đây</b>, hoặc</p><input type="file" id="file" accept=".json,.txt,.csv,.md" aria-label="Chọn file"></div>
    <label class="small muted" for="paste" style="display:block;margin-top:12px">Hoặc dán nội dung</label><textarea id="paste" placeholder="# Thiết bị mạng&#10;router - bộ định tuyến&#10;switch - bộ chuyển mạch"></textarea>
    <div class="row" style="margin-top:10px"><button class="btn pri" data-act="doImport">Nhập</button><button class="btn" data-act="copyPrompt">Sao chép lời nhắn gửi Claude</button><button class="btn" data-act="fillIpa">Bổ sung IPA tự động</button></div></div>`;
  const tcs = S.topics.filter(t => t.words.length || t.sentences.length).map(t => {
    const n = t.words.length, mst = t.words.filter(w => w.srs && w.srs.r && w.srs.r.b >= 6).length, leech = t.words.filter(w => Object.values(w.srs || {}).some(s => s.lapses >= 4)).length;
    const open = ui.open[t.id], rows = open ? `<table class="wl" style="margin-top:10px"><tr><th>Từ</th><th>IPA</th><th>Nghĩa</th><th>Hộp</th></tr>${t.words.map(w => { const b = (w.srs && w.srs.r) ? w.srs.r.b : 0, lc = Object.values(w.srs || {}).some(s => s.lapses >= 4); return `<tr><td><b>${esc(w.w)}</b> <small class="muted">${esc(w.pos)}</small></td><td class="ipa">${w.ipa ? '/' + esc(w.ipa) + '/' : ''}</td><td>${esc(w.vi)}</td><td><span class="box b${b}">${b}</span>${lc ? ' <span title="Hay quên: nên đọc lại ví dụ và đặt câu thêm">⚠</span>' : ''}</td></tr>`; }).join('')}</table>` : '';
    return `<article class="panel tcard"><div class="row"><h3 style="margin:0">${esc(t.name)}</h3><span class="sp"></span><span class="lc-cnt" title="Số từ đã học / tổng số từ">${n - t.words.filter(w => !(w.srs && w.srs.r && (w.srs.r.b > 0 || w.srs.r.f))).length}/${n}</span><button class="btn sm" data-act="toggleOpen" data-tid="${t.id}">${open ? 'Ẩn từ' : 'Xem từ'}</button><button class="btn sm bad" data-act="delTopic" data-tid="${t.id}" aria-label="Xoá chủ đề ${esc(t.name)}">Xoá</button></div>
      <div style="margin:6px 0"><span class="chip">${n} từ</span><span class="chip ${t.passages.length ? 't' : 'r'}">${t.passages.length} đoạn văn</span><span class="chip ${t.sentences.length ? 't' : 'r'}">${t.sentences.length} câu đặt câu</span>${leech ? `<span class="chip y">⚠ ${leech} từ hay quên</span>` : ''}</div>
      <div class="bar" role="progressbar" aria-valuenow="${mst}" aria-valuemin="0" aria-valuemax="${n}"><i style="width:${n ? Math.round(100 * mst / n) : 0}%"></i></div><p class="small muted" style="margin:4px 0 10px">${mst}/${n} từ đã thuộc</p>
      <div class="row"><button class="btn sm go" data-act="newW" data-tid="${t.id}" ${t.words.some(w => !(w.srs && w.srs.r && (w.srs.r.b > 0 || w.srs.r.f))) ? "" : "disabled"}>➕ Học từ mới</button><button class="btn sm pri" data-act="openTp" data-tid="${t.id}">📚 Học chủ đề</button><button class="btn sm" data-act="startCards" data-tid="${t.id}">🃏 Thẻ</button><button class="btn sm" data-act="goT" data-v="shadow" data-tid="${t.id}" ${t.passages.length ? '' : 'disabled'}>🗣️ Shadowing</button></div>${rows}</article>`;
  }).join('');
  const voices = tts ? speechSynthesis.getVoices().filter(v => /^en/i.test(v.lang)).sort((a, b) => voiceScore(b) - voiceScore(a)) : [];
  const set = `<div class="panel"><h2>Cài đặt và sao lưu</h2><div class="row"><label class="small" for="npd">Từ mới mỗi ngày</label><input id="npd" type="number" min="0" max="100" value="${S.settings.newPerDay}" data-chg="npd" style="width:80px"><label class="small" for="nsd">Mục tiêu đặt câu mỗi ngày</label><input id="nsd" type="number" min="1" max="200" value="${S.settings.sentGoal || 20}" data-chg="nsd" style="width:80px"></div>
    <div class="row" style="margin-top:10px"><label class="small" for="rate">Tốc độ đọc</label><select id="rate" data-chg="rate">${[0.5, 0.6, 0.75, 0.85, 1, 1.15, 1.3].map(v => `<option value="${v}" ${S.settings.rate === v ? 'selected' : ''}>${v}x</option>`).join('')}</select>${voices.length ? `<label class="small" for="voice">Giọng</label><select id="voice" data-chg="voice"><option value="">Tự chọn (ưu tiên giọng tự nhiên nhất)</option>${voices.map(v => `<option value="${esc(v.name)}" ${S.settings.voice === v.name ? 'selected' : ''}>${voiceScore(v) >= 100 ? '★ ' : ''}${esc(v.name)}</option>`).join('')}</select><button class="btn sm" data-act="testVoice">🔊 Nghe thử</button>` : ''}</div>
    <div class="row" style="margin-top:12px"><button class="btn" data-act="export">⬇ Xuất sao lưu</button><label class="btn" style="cursor:pointer">⬆ Nhập sao lưu<input type="file" id="bk" accept=".json" hidden></label><button class="btn bad" data-act="reset">Xoá toàn bộ</button></div><p class="small muted" style="margin-bottom:0">Dữ liệu chỉ nằm trong trình duyệt này. Hãy xuất sao lưu thỉnh thoảng, nhất là trước khi xoá lịch sử duyệt web.</p></div>`;
  return `${msgHtml}${hero(c)}${stats}${S.topics.length ? `<div class="grid g2">${tcs}</div>` : `<div class="panel"><h2>Bắt đầu</h2><p>Chưa có chủ đề nào. Hãy nhập từ vựng bên dưới, hoặc bấm nút này để thử với một gói mẫu.</p><button class="btn go big" data-act="sample">Nạp gói mẫu "Thiết bị mạng"</button></div>`}${imp}${set}`;
};

/* ---------- Phần 1: Thẻ ---------- */
function startCards(tid, extra) {
  ui.tid = tid || ui.tid; const q = cardQueue(ui.tid, extra || 0), queue = [...q.due, ...q.fresh];
  ui.cs = { queue, i: 0, flipped: false, res: null, val: '', n: 0, again: 0, fresh: q.fresh.length, done: !queue.length, empty: !queue.length, q }; ui.view = 'cards'; render();
}
VIEWS.cards = () => {
  if (!S.topics.length) return empty('Hãy nhập từ vựng trước khi học thẻ.');
  const c = ui.cs; if (ui.tid !== 'all' && !/^mix:/.test(ui.tid || '') && !S.topics.some(t => t.id === ui.tid && t.words.length)) ui.tid = 'all';
  if (!c || c.empty && !c.show) {
    if (window.fcHome) return fcHome();
    const q = cardQueue(ui.tid), nd = q.due.length, nf = q.fresh.length;
    return `<h1>Thẻ từ vựng</h1><p class="muted" style="margin-top:0">Học ngắt quãng: thẻ nhớ tốt sẽ xuất hiện thưa dần do thuật toán FSRS (ts-fsrs) tính riêng cho từng thẻ. Thẻ mới đi qua các bước 1m, 10m; mỗi thẻ có 4 nút Again, Hard, Good, Easy kèm thời gian gặp lại dự kiến. Mỗi từ có thẻ nhận biết (Anh sang Việt), thẻ gõ từ (Việt sang Anh) và thẻ điền từ vào câu.</p>
    ${enStats(ui.tid)}<div class="panel"><div class="row">${topicSelect()}</div><div class="grid g4" style="margin:14px 0"><div class="stat"><b>${nd}</b><span>thẻ đến hạn ôn</span></div><div class="stat"><b>${nf}</b><span>thẻ mới hôm nay</span></div><div class="stat"><b>${q.totalNew - nf}</b><span>thẻ mới còn lại</span></div></div>
    ${nd + nf ? `<button class="btn pri big" data-act="startCards" data-tid="${ui.tid}">▶ Bắt đầu (${nd + nf} thẻ)</button>` : `<p>🎉 Hôm nay bạn đã xong phần ôn của chủ đề này.</p>`}${q.totalNew > nf ? ` <button class="btn big" data-act="more">+10 thẻ mới</button>` : ''}</div>`;
  }
  if (c.wait) return waitHtml(c);
  if (c.done) return summaryHtml('Thẻ từ vựng', c, 'startCards');
  const k = c.queue[c.i], w = k.w, ct = ctr(c), pct = Math.round(100 * ct.done / (ct.total || 1)), isNew = k.s.b === 0;
  const rest = c.queue.slice(c.i), nLrn = (c.lrn || []).length + rest.filter(x => SRS.isLearning(x.s)).length, nNew = rest.filter(x => x.s.b === 0).length, nRev = rest.length - nNew - rest.filter(x => SRS.isLearning(x.s)).length;
  const head = `<div class="cnt3"><span class="cnt3-l"><b class="cn">Mới ${nNew}</b> · <b class="cl">Đang học ${nLrn}</b> · <b class="cr">Ôn ${nRev}</b></span><span class="memt" title="Số từ nhớ thêm trong phiên này (bấm Good hoặc Easy và thẻ đã qua hết các bước học lại)">🧠 Phiên này nhớ thêm <b>${(c.memS || []).length}</b> từ</span></div><div class="prog"><div class="row"><span class="small muted" title="Số thẻ đã thuộc xong trong phiên / tổng số thẻ của phiên. Thẻ bấm Again sẽ quay lại nên chưa tính là xong.">Xong ${ct.done}/${ct.total} thẻ · còn ${ct.rem}${isNew ? ' · thẻ mới' : ''}</span><span class="sp"></span><button class="btn sm" data-aiex="word" data-id="${esc(k.tp.id + '|' + w.w)}" title="AI soạn thêm bài tập riêng cho từ này, dựa trên dữ liệu của bạn và các lỗi bạn từng sai">🤖 AI ra bài</button><button class="btn sm" data-vx="word" data-id="${esc(k.tp.id + '|' + w.w)}">✏️ Bài tập</button> <button class="btn sm" data-act="endSess">Dừng</button></div><div class="bar"><i style="width:${pct}%"></i></div></div>`;
  let body = '', typed = k.ty !== 'r';
  if (k.ty === 'r') {
    body = `<div class="ctype">Nhận biết · nhớ nghĩa</div><div class="word">${esc(w.w)}</div>${w.ipa ? `<div class="ipa" style="font-size:20px">/${esc(w.ipa)}/</div>` : ''}<div class="muted">${esc(w.pos)}</div><div style="margin-top:10px">${spk(w.w)}</div>`;
    if (c.flipped) body += `<div class="ans"><div class="vi-big">${esc(w.vi)}</div>${w.def ? `<div class="small muted" style="margin:4px 0 8px;font-style:italic">${esc(w.def)}</div>` : ''}${w.ex ? `<div class="ex">${esc(w.ex)} ${spk(w.ex)}<br><span class="muted">${esc(w.exVi)}</span></div>` : ''}${w.coll && w.coll.length ? `<p class="small" style="margin:8px 0 0"><b>Cụm hay gặp:</b> ${w.coll.map(esc).join(' · ')}</p>` : ''}</div>`;
  } else if (k.ty === 'p') {
    body = `<div class="ctype">Gõ từ tiếng Anh</div><div class="vi-big">${esc(w.vi)}</div><p class="muted">${esc(w.pos)} · ${w.w.length} ký tự, bắt đầu bằng “${esc(w.w[0])}”</p>${typedForm(c)}`;
    if (c.res) body += resultHtml(c, w.w, w);
  } else {
    const cz = clozeOf(w); body = `<div class="ctype">Điền từ vào câu</div><div class="vi-big" style="font-size:24px">${esc(cz.text)}</div><p class="muted">${esc(w.exVi)}</p><p class="small muted">Gợi ý nghĩa: ${esc(w.vi)}</p>${typedForm(c)}`;
    if (c.res) body += resultHtml(c, cz.ans, w);
  }
  let btns = '';
  if (!typed) btns = c.flipped ? gradeBtns(c, k, optsOf(), true) : `<div style="margin-top:18px"><button class="btn pri big" data-act="flip">Hiện đáp án (Space)</button></div>`;
  else if (c.res) btns = gradeBtns(c, k, optsOf(), true);
  return `${head}${enStats(k.tp.id && ui.tid !== 'all' ? ui.tid : 'all')}<div class="panel flash">${body}${btns}</div><p class="small muted" style="text-align:center">Phím tắt: Space hoặc Enter để lật hoặc kiểm tra, 1 đến 4 để chấm.</p>`;
};
const typedForm = c => c.res ? `<input type="text" id="ans" value="${esc(c.val)}" disabled aria-label="Câu trả lời">` : `<div class="row" style="justify-content:center"><input type="text" id="ans" autocomplete="off" autocapitalize="off" spellcheck="false" style="max-width:360px" aria-label="Gõ đáp án"><button class="btn pri" data-act="check">Kiểm tra (Enter)</button></div>`;
const resultHtml = (c, ans, w) => `<div class="res ${c.res}"><b>${c.res === 'yes' ? '✔ Chính xác' : c.res === 'near' ? '≈ Gần đúng, sai chính tả' : '✘ Chưa đúng'}</b><br>Đáp án: <b>${esc(ans)}</b> ${w.ipa ? `<span class="ipa">/${esc(w.ipa)}/</span>` : ''} ${spk(w.w)}<br><span class="muted">${esc(w.vi)}</span>${w.ex ? `<br><span class="small">${esc(w.ex)}</span>` : ''}</div>`;
const gradeBtns = (c, k, levels, keys) => {
  if (!SRS.ok) return `<p class="muted" style="margin-top:16px">${SRS.err ? '⚠ ' + esc(SRS.err) : '⏳ Đang nạp thư viện FSRS...'}</p>`;
  const p = pvOf(c, k); return `<div class="grades">${levels.map((L, i) => `<button class="btn ${GCLS[L]}" data-act="grade" data-g="${L}"><small class="gt" style="font-size:13px;font-weight:700;opacity:1">${p.rec[L].label}</small><span>${GN[L]}${keys ? ' (' + L + ')' : ''}</span></button>`).join('')}</div>`;
};
const optsOf = () => [1, 2, 3, 4];
const defOf = (res, sent) => { const v = sent ? res.v : res; return v === 'yes' ? 3 : v === 'near' ? 2 : 1; };
/* Hàng đợi học lại (Learning/Relearning): thẻ quay lại khi đến giờ; hết thẻ khác thì đẩy luôn thẻ sớm nhất ra, không bắt chờ. */
const ctr = c => { const rem = Math.max(0, c.queue.length - c.i) + (c.lrn || []).length; if (c.total == null || c.total < rem) c.total = rem + (c.gone || 0); return { rem, total: c.total, done: c.total - rem }; };
function pull(c, force) {
  c.wait = null; const L = c.lrn || []; if (!L.length) return; L.sort((a, b) => a.due - b.due);
  if (L[0].due <= Date.now() || force || c.i >= c.queue.length) { const dueNow = L[0].due <= Date.now(), pi = dueNow ? 0 : L.indexOf(L.slice().sort((a, b) => (a.at || 0) - (b.at || 0))[0]); const k = L.splice(pi, 1)[0].k; /* chưa đến giờ: thẻ chờ lâu nhất ra trước (xoay vòng), không lặp lại thẻ vừa học */ if (k.ty && k.w) k.ty = pickTy(k.w, k.s); c.queue.splice(c.i, 0, k); c.done = false; }
}
const waitHtml = c => `<div class="prog"><div class="row"><span class="small muted">${c.n} lượt đã chấm</span><span class="sp"></span><button class="btn sm" data-act="endSess">Dừng</button></div></div><div class="panel flash"><div class="ctype">Đang chờ thẻ học lại</div><div class="word" style="font-size:44px" id="wt">${Math.max(0, Math.ceil((c.wait.due - Date.now()) / 1000))}s</div><p class="muted">${c.lrn.length} thẻ sẽ quay lại khi đến giờ (theo Learning steps 1m 10m).</p><button class="btn big" data-act="early">Học sớm</button></div>`;
setInterval(() => { const c = ui.view === 'cards' ? ui.cs : ui.view === 'sent' ? ui.ss : null; if (!c || !c.wait) return; if (Date.now() >= c.wait.due) { pull(c); render(); } else { const e = $('#wt'); if (e) e.textContent = Math.max(0, Math.ceil((c.wait.due - Date.now()) / 1000)) + 's'; } }, 1000);
function summaryHtml(title, c, again) {
  const ok = c.n - c.again; return `<h1>${title}: xong phiên</h1><div class="panel"><div class="grid g4"><div class="stat"><b>${c.n}</b><span>lượt chấm</span></div><div class="stat"><b>${c.n ? Math.round(100 * ok / c.n) : 0}%</b><span>nhớ ngay lần đầu</span></div><div class="stat"><b>${c.fresh}</b><span>mục mới học</span></div></div><div class="row" style="margin-top:16px"><button class="btn pri" data-act="endSess">Quay lại</button><button class="btn" data-act="${again === 'startCards' ? 'more' : 'moreS'}">+10 mục mới</button></div></div>`;
}

/* ---------- Phần 2: Đoạn văn ---------- */
const pasTopics = t => t.passages.length > 0;
function curTopic(only) { const list = S.topics.filter(only); return list.find(t => t.id === ui.tid) || list[0]; }
function hlWords(text, words) {
  const alts = words.map(w => reEsc(w.w)).sort((a, b) => b.length - a.length); if (!alts.length) return esc(text);
  const re = new RegExp('\\b(' + alts.join('|') + ')(s|es|ed|d|ing)?\\b', 'gi'); let out = '', last = 0, m;
  while ((m = re.exec(text))) { out += esc(text.slice(last, m.index)) + `<mark data-act="tip" data-w="${esc(m[1].toLowerCase())}" tabindex="0">${esc(m[0])}</mark>`; last = m.index + m[0].length; }
  return out + esc(text.slice(last));
}
VIEWS.passage = () => {
  const tp = curTopic(pasTopics); if (!tp) return empty('Chưa có đoạn văn nào. Gói bài do Claude soạn sẽ có sẵn đoạn văn cho mỗi chủ đề.');
  ui.tid = tp.id; const pv = ui.pv; pv.pi = Math.min(pv.pi, tp.passages.length - 1); const p = tp.passages[pv.pi];
  const lines = p.lines.map((l, i) => `<div class="line ${pv.hide ? 'blur' : ''}" data-i="${i}">${spk(l.en)}<div style="flex:1"><div class="en" ${pv.hide ? 'data-act="unblur"' : ''}>${hlWords(l.en, tp.words)}</div>${pv.ipa && l.ipa ? `<span class="ipa">/${esc(l.ipa)}/</span>` : ''}${pv.vi && l.vi ? `<div class="vi">${esc(l.vi)}</div>` : ''}</div></div>`).join('');
  return `<h1>Đoạn văn</h1><div class="panel"><div class="row">${topicSelect(pasTopics)}${tp.passages.length > 1 ? `<select data-chg="pi" aria-label="Chọn đoạn">${tp.passages.map((x, i) => `<option value="${i}" ${i === pv.pi ? 'selected' : ''}>${esc(x.title)}</option>`).join('')}</select>` : ''}</div>
    <div class="row toggles" style="margin-top:12px"><button class="btn pri" data-act="playAll">▶ Nghe cả đoạn</button><button class="btn" data-act="stop">⏹ Dừng</button><label><input type="checkbox" data-chg="tg" data-k="ipa" ${pv.ipa ? 'checked' : ''}> IPA</label><label><input type="checkbox" data-chg="tg" data-k="vi" ${pv.vi ? 'checked' : ''}> Tiếng Việt</label><label><input type="checkbox" data-chg="tg" data-k="hide" ${pv.hide ? 'checked' : ''}> Giấu chữ (luyện nghe)</label></div></div>
    <div class="panel"><h2>${esc(p.title)}</h2><p class="small muted" style="margin-top:0">Từ tô vàng là từ vựng của chủ đề, bấm vào để xem nghĩa.</p>${lines}</div>
    <div class="panel"><h3>Từ vựng trong chủ đề</h3>${tp.words.map(w => `<span class="chip y">${esc(w.w)} · ${esc(w.vi)}</span>`).join('')}</div>`;
};

/* ---------- Đổi câu ngẫu nhiên cho mỗi từ ---------- */
function variantPool(tp, q) {
  const out = [{ vi: q.vi, en: q.en, uses: q.uses, note: q.note, tense: q.tense, base: true }], seen = new Set(q.en.map(e => e.toLowerCase()));
  const add = (vi, en, u, extra) => { if (!vi || !en) return; const k = en.toLowerCase(); if (seen.has(k)) return; seen.add(k); out.push(Object.assign({ vi, en: [en], uses: [u], note: '', tense: '' }, extra || {})); };
  (q.alts || []).forEach(a => add(a.vi, (Array.isArray(a.en) ? a.en[0] : a.en), (q.uses && q.uses[0]) || '', { en: Array.isArray(a.en) ? a.en : [a.en], tense: a.tense || '' }));
  (q.uses || []).forEach(u => {
    const w = tp.words.find(x => x.w.toLowerCase() === u.toLowerCase()); if (w && w.ex && w.exVi) add(w.exVi, w.ex, u);
  });
  return out;
}
function vary(k, force) {
  const base = k.base || k.q, pool = variantPool(k.tp, base);
  let cand = pool.filter(v => v.en[0] !== base.lastEn); if (!cand.length) cand = pool;
  if (force && k.q) cand = cand.filter(v => v.en[0] !== k.q.en[0]); if (!cand.length) cand = pool;
  const v = cand[Math.floor(Math.random() * cand.length)]; base.lastEn = v.en[0]; save();
  return { tp: k.tp, s: k.s, q: v, base, n: pool.length };
}

/* ---------- Giải thích vì sao dùng thì đó ---------- */
const TW = {
  cd0: ['Câu điều kiện loại 0', 'If + hiện tại đơn, hiện tại đơn', 'Nói về sự thật hiển nhiên, quy luật: hễ điều kiện xảy ra thì kết quả luôn xảy ra.', 'if, when, whenever'],
  cd1: ['Câu điều kiện loại 1', 'If + hiện tại đơn, will + V', 'Điều kiện CÓ THỂ xảy ra ở hiện tại hoặc tương lai. Mệnh đề if dùng hiện tại đơn (không dùng will), mệnh đề chính dùng will.', 'if, unless'],
  cd2: ['Câu điều kiện loại 2', 'If + quá khứ đơn, would + V', 'Điều kiện KHÔNG có thật hoặc khó xảy ra ở hiện tại (giả sử, tưởng tượng).', 'if I were / if I had…'],
  cd3: ['Câu điều kiện loại 3', 'If + quá khứ hoàn thành, would have + V3', 'Điều kiện đã KHÔNG xảy ra trong quá khứ, nói về sự tiếc nuối hoặc kết quả đã khác.', 'if … had …, would have …'],
  hthtt: ['Hiện tại hoàn thành tiếp diễn', 'S + have/has been + V-ing', 'Hành động bắt đầu trong quá khứ, kéo dài đến hiện tại và nhấn mạnh quá trình hoặc sự liên tục.', 'for, since, all day, recently'],
  qkht: ['Quá khứ hoàn thành', 'S + had + V3/V-ed', 'Hành động xảy ra TRƯỚC một hành động hoặc mốc khác trong quá khứ.', 'before, after, by the time, already'],
  htht: ['Hiện tại hoàn thành', 'S + have/has + V3/V-ed', 'Hành động đã xảy ra nhưng còn liên quan đến hiện tại (kết quả, kinh nghiệm), hoặc kéo dài đến nay. Không nêu rõ thời điểm quá khứ.', 'already, yet, just, ever, never, since, for, so far'],
  qktd: ['Quá khứ tiếp diễn', 'S + was/were + V-ing', 'Hành động đang diễn ra tại một thời điểm trong quá khứ, hoặc đang diễn ra thì bị hành động khác xen vào.', 'while, when, at 8 pm yesterday'],
  httd: ['Hiện tại tiếp diễn', 'S + am/is/are + V-ing', 'Hành động đang xảy ra ngay lúc nói, hoặc kế hoạch chắc chắn sắp tới.', 'now, at the moment, today, these days'],
  tlg: ['Tương lai gần', 'S + am/is/are going to + V', 'Dự định đã có từ trước hoặc dự đoán dựa trên dấu hiệu ở hiện tại.', 'tomorrow, next week, look at the clouds'],
  tl: ['Tương lai đơn', 'S + will + V', 'Quyết định tại lúc nói, lời hứa, dự đoán, đề nghị về tương lai.', 'tomorrow, next …, soon, I think'],
  qk: ['Quá khứ đơn', 'S + V2/V-ed (phủ định: did not + V)', 'Hành động đã xảy ra và kết thúc hoàn toàn trong quá khứ, thường có mốc thời gian rõ ràng.', 'yesterday, last …, … ago, in 2020'],
  ht: ['Hiện tại đơn', 'S + V(s/es) (phủ định: do/does not + V; to be: am/is/are)', 'Sự thật, trạng thái, thói quen lặp lại. Chủ ngữ ngôi thứ ba số ít (he, she, it) thì động từ thêm s/es.', 'always, usually, often, every day, never'],
  mdkt: ['Động từ khuyết thiếu', 'S + can/could/should/must/may + V (nguyên mẫu)', 'Diễn tả khả năng, lời khuyên, bắt buộc, sự cho phép. Sau động từ khuyết thiếu luôn là động từ nguyên mẫu, không thêm s hay to.', 'can, should, must, may'],
  hl: ['Lời khuyên', 'S + should (not) + V', 'Khuyên ai nên hoặc không nên làm gì.', 'should, ought to'],
  sosanh: ['So sánh', 'adj-er + than / the + adj-est / more + adj + than', 'So sánh hơn dùng than; so sánh nhất dùng the + tính từ ngắn thêm -est, hoặc the most + tính từ dài.', 'than, the most, the -est'],
  mlenh: ['Câu mệnh lệnh', 'V (nguyên mẫu) / Don\'t + V', 'Ra lệnh, nhắc nhở hoặc hướng dẫn trực tiếp. Không có chủ ngữ, dùng động từ nguyên mẫu.', 'please, don\'t'],
  tqk: ['Thói quen trong quá khứ', 'S + used to + V', 'Việc từng làm thường xuyên hoặc trạng thái đã có trong quá khứ nhưng nay không còn.', 'used to, when I was young'],
  ph: ['Phủ định', '', '', ''],
};
const TW_PASSIVE = ['Bị động', 'S + be + V3/V-ed (+ by …)', 'Chủ ngữ là đối tượng chịu tác động của hành động, hoặc không cần/không biết ai làm. Thì của câu thể hiện ở động từ "be".', 'by …, was/were + V3'];
function twDetect(tense, en) {
  const t = String(tense || '').toLowerCase(), e = ' ' + String(en || '').toLowerCase() + ' ';
  let pass = /bị động/.test(t), key = null;
  const has = x => t.includes(x);
  if (has('điều kiện loại 0')) key = 'cd0'; else if (has('điều kiện loại 1')) key = 'cd1'; else if (has('điều kiện loại 2')) key = 'cd2'; else if (has('điều kiện loại 3')) key = 'cd3';
  else if (has('hoàn thành tiếp diễn')) key = 'hthtt'; else if (has('quá khứ hoàn thành')) key = 'qkht'; else if (has('hoàn thành')) key = 'htht';
  else if (has('quá khứ tiếp diễn')) key = 'qktd'; else if (has('hiện tại tiếp diễn') || has('tương lai tiếp diễn')) key = 'httd'; else if (has('tương lai gần')) key = 'tlg'; else if (has('tương lai')) key = 'tl';
  else if (has('thói quen quá khứ') || has('used to')) key = 'tqk'; else if (has('quá khứ')) key = 'qk'; else if (has('lời khuyên') || has('nên')) key = 'hl';
  else if (has('khuyết thiếu') || has('khả năng') || has('can') || has('had to')) key = 'mdkt'; else if (has('so sánh')) key = 'sosanh'; else if (has('mệnh lệnh')) key = 'mlenh'; else if (has('hiện tại')) key = 'ht';
  if (!key && !pass) {
    if (/ if .*(will|won't)/.test(e) || /^ will| will /.test(e) && / if /.test(e)) key = 'cd1';
    else if (/ (has|have|hasn't|haven't) (been )?\w+/.test(e) && / (already|yet|just|ever|never|since|for) /.test(e)) key = 'htht';
    else if (/ (was|were) \w+ing /.test(e)) key = 'qktd'; else if (/ (am|is|are) \w+ing /.test(e)) key = 'httd'; else if (/ (will|won't) /.test(e)) key = 'tl';
    else if (/ (yesterday|ago|last (week|year|month|night)) /.test(e) || / \w+ed /.test(e)) key = 'qk'; else key = 'ht';
  }
  return { key, pass };
}
function twMarker(key, pass, en) {
  const s = String(en); let m;
  const pick = re => (m = s.match(re)) ? m[0] : '';
  const out = [];
  if (pass) { const x = pick(/\b(is|are|was|were|be|been|being|has been|have been|will be|can be|must be)\s+(\w+ly\s+)?\w+(ed|en|t|n)\b/i); if (x) out.push(x); }
  const by = { htht: /\b(has|have|hasn't|haven't)\s+(not |never |already |just |ever |been )*\w+/i, hthtt: /\b(has|have)\s+been\s+\w+ing/i, qkht: /\bhad\s+(not |already |never )?\w+/i, qktd: /\b(was|were)(n't| not)?\s+\w+ing/i, httd: /\b(am|is|are)(n't| not)?\s+\w+ing/i, tlg: /\b(am|is|are)\s+going to\s+\w+/i, tl: /\b(will|won't|'ll|shall)\s+\w+/i, cd1: /\bif\b[^,]*/i, cd0: /\bif\b[^,]*/i, cd2: /\bif\b[^,]*/i, cd3: /\bif\b[^,]*/i, tqk: /\bused to\s+\w+/i, mdkt: /\b(can't|cannot|can|could|should|shouldn't|must|mustn't|may|might|has to|have to|had to|ought to)\s+\w+/i, hl: /\b(should|shouldn't|ought to)\s+\w+/i, sosanh: /\b(\w+er than|more \w+ than|the \w+est|the most \w+|as \w+ as)\b/i };
  if (by[key]) { const x = pick(by[key]); if (x && !out.includes(x)) out.push(x); }
  if (key === 'qk') { const x = pick(/\b(yesterday|last \w+|\w+ ago|in (19|20)\d\d|did not \w+|didn't \w+|\w+ed)\b/i); if (x) out.push(x); }
  if (key === 'ht') { const x = pick(/\b(always|usually|often|sometimes|never|every \w+|each \w+|\w+s)\b/i); if (x && !/^(is|was|has|his|this|us|as|yes)$/i.test(x)) out.push(x); }
  return out;
}
const rateBar = q => `<div class="row small" style="margin-top:10px"><button class="btn sm pri" data-act="sayAns">🔊 Nghe cả câu</button><label for="srate" class="muted">Tốc độ</label><select id="srate" data-chg="sayRate" aria-label="Tốc độ đọc">${[0.5, 0.6, 0.75, 0.85, 1, 1.15, 1.3].map(v => `<option value="${v}" ${Math.abs(S.settings.rate - v) < 0.01 ? 'selected' : ''}>${v}x${v === 0.5 ? ' (rất chậm)' : v === 1 ? ' (bình thường)' : ''}</option>`).join('')}</select>${q.en.length > 1 ? '<span class="muted">(đọc đáp án đầu tiên)</span>' : ''}</div>`;
function whyTense(q) {
  const en = (q.en && q.en[0]) || '', d = twDetect(q.tense, en); if (!d.key && !d.pass) return '';
  const rows = []; if (d.pass) rows.push(TW_PASSIVE); if (d.key) rows.push(TW[d.key]);
  const mk = twMarker(d.key, d.pass, en);
  return `<div class="why"><b>💡 Vì sao dùng ${rows.map(r => esc(r[0])).join(' + ')}?</b>${rows.map(r => `<p style="margin:6px 0 0"><span class="chip t">${esc(r[0])}</span> <code>${esc(r[1])}</code><br>${esc(r[2])}${r[3] ? `<br><span class="small muted">Dấu hiệu thường gặp: ${esc(r[3])}</span>` : ''}</p>`).join('')}${mk.length ? `<p style="margin:8px 0 0">👉 <b>Trong câu này:</b> ${mk.map(x => `<mark>${esc(x)}</mark>`).join(' ')}</p>` : ''}</div>`;
}

/* ---------- Phần 3: Đặt câu ---------- */
const isPlaced = (tid, w) => !!(S.placed && S.placed[tid + '|' + w.toLowerCase()]);
function placedList() {
  const rows = selTopics("all").filter(senTopics).map(tp => { const set = new Set(); tp.sentences.forEach(q => (q.uses || []).forEach(u => set.add(u.toLowerCase()))); const ws = tp.words.filter(w => set.has(w.w.toLowerCase())); return { tp, ws, done: ws.filter(w => isPlaced(tp.id, w.w)).length }; });
  const tot = rows.reduce((a, r) => a + r.ws.length, 0), dn = rows.reduce((a, r) => a + r.done, 0); if (!tot) return '';
  const many = rows.length > 1;
  return `<div class="panel"><div class="row"><h2 style="margin:0">Từ đã đặt câu</h2><span class="sp"></span><label class="small"><input type="checkbox" data-chg="hidePl" ${ui.hidePlaced ? 'checked' : ''}> Ẩn từ đã đặt</label><label class="small"><input type="checkbox" data-chg="onlyNew" ${ui.onlyNew ? 'checked' : ''}> Chỉ luyện từ chưa đặt</label><button class="btn sm bad" data-act="resetPlaced">↻ Reset danh sách đã đặt</button></div>
  <div class="bar" style="margin:10px 0 4px"><i style="width:${Math.round(100 * dn / tot)}%"></i></div><p class="small muted" style="margin:0 0 6px"><b>${dn}/${tot}</b> từ đã đặt câu đúng hoặc gần đúng ít nhất một lần, còn <b>${tot - dn}</b> từ chưa đặt.${dn === tot ? ' 🎉 Bạn đã đặt hết! Bấm “Reset” để bắt đầu vòng mới (tiến độ ôn thưa dần vẫn được giữ).' : ''}</p>
  ${rows.map(r => `${many ? `<p class="small" style="margin:10px 0 2px"><b>${esc(r.tp.name)}</b> · ${r.done}/${r.ws.length}</p>` : ''}<div>${r.ws.filter(w => !ui.hidePlaced || !isPlaced(r.tp.id, w.w)).map(w => isPlaced(r.tp.id, w.w) ? `<span class="chip t" title="Đã đặt câu">✔ ${esc(w.w)}</span>` : `<span class="chip" style="background:var(--surface2);color:var(--muted);border:1px dashed var(--line)" title="Chưa đặt câu">○ ${esc(w.w)}</span>`).join('') || '<span class="muted small">Đã đặt hết, không còn từ nào để hiện.</span>'}</div>`).join('')}</div>`;
}
const resetPlaced = () => { if (!confirm('Reset trạng thái "đã đặt" của các từ đang chọn? Tiến độ ôn thưa dần (SRS) vẫn được giữ.')) return; selTopics("all").forEach(tp => Object.keys(S.placed || {}).forEach(k => { if (k.startsWith(tp.id + '|')) delete S.placed[k]; })); save(); render(); toast('Đã reset danh sách từ đã đặt.'); };
document.addEventListener('change', e => { const k = e.target.dataset && e.target.dataset.chg; if (k === 'hidePl') { ui.hidePlaced = e.target.checked; render(); } else if (k === 'onlyNew') { ui.onlyNew = e.target.checked; render(); } });
const senTopics = t => t.sentences.length > 0;
function startSent(tid, extra) {
  const q = sentQueue(ui.stid || 'all', extra || 0), queue = q.order.filter(k => !ui.onlyNew || (k.q.uses || []).some(u => !isPlaced(k.tp.id, u))).map(k => vary(k));
  ui.ss = { queue, i: 0, res: null, n: 0, again: 0, fresh: q.fresh.length, done: !queue.length, empty: !queue.length }; ui.view = 'sent'; render();
}
VIEWS.sent = () => {
  if (!S.topics.some(senTopics)) return empty('Chưa có câu đặt câu nào. Gói bài do Claude soạn sẽ có sẵn câu cho mỗi chủ đề.');
  const c = ui.ss;
  if (!c || c.empty) {
    const stid = ui.stid || 'all', q = sentQueue(stid), nd = q.due.length, nf = q.fresh.length, sopts = S.topics.filter(t => t.sentences.length).map(t => `<option value="${esc(t.id)}" ${stid === t.id ? 'selected' : ''}>${esc(t.name)}</option>`).join('');
    return `<h1>Đặt câu</h1><p class="muted" style="margin-top:0">Đọc câu tiếng Việt, tự viết lại bằng tiếng Anh, dùng đúng từ vựng được nhắc. Câu viết đúng sẽ lùi lại ôn thưa dần, câu sai quay lại sớm.</p><div class="panel"><div class="grid g4" style="margin:0 0 14px"><div class="stat"><b>${q.done}/${q.goal}</b><span>câu đã đặt hôm nay</span></div><div class="stat"><b>${nd}</b><span>câu đến hạn ôn</span></div><div class="stat"><b>${nf}</b><span>câu mới</span></div></div><div class="row" style="margin-bottom:10px"><label class="small muted" for="stid">Chủ đề</label> <select id="stid" data-chg="stid"><option value="all" ${stid === 'all' ? 'selected' : ''}>🔀 Xáo trộn ngẫu nhiên tất cả chủ đề</option>${sopts}</select></div><p class="small muted" style="margin:-4px 0 12px">${stid === 'all' ? 'Trộn lẫn câu của <b>tất cả chủ đề</b>, mỗi chủ đề xuất hiện với tần suất như nhau.' : 'Chỉ luyện các câu của chủ đề đã chọn.'} Mỗi ngày gồm 20 câu mới và 20 câu cũ để ôn.</p>${nd + nf ? `<button class="btn pri big" data-act="startSent" data-tid="${ui.tid}">▶ Bắt đầu (${nd + nf} câu)</button>` : '<p>🎉 Hôm nay bạn đã xong phần này.</p>'}${q.totalNew > nf ? ' <button class="btn big" data-act="moreS">+10 câu mới</button>' : ''}</div>${placedList()}<div class="panel">${lkBox('s')}</div>${sentList()}`;
  }
  if (c.wait) return waitHtml(c);
  if (c.done) return summaryHtml('Đặt câu', c, 'startSent');
  const k = c.queue[c.i], q = k.q, ct = ctr(c), pct = Math.round(100 * ct.done / (ct.total || 1));
  let res = '';
  if (c.res) {
    const r = c.res; res = `<div class="res ${r.v}"><b>${r.v === 'yes' ? '✔ Chính xác' : r.v === 'near' ? '≈ Gần đúng' : '✘ Chưa đúng'}</b> · khớp ${Math.round(r.ratio * 100)}%<p style="margin:6px 0">Câu của bạn so với đáp án (từ <span class="miss">xanh</span> là thiếu hoặc sai, <del class="extra">gạch đỏ</del> là thừa):</p><p style="margin:0">${diffHtml(r.ops)}</p>${r.unused.length ? `<p style="margin:8px 0 0">⚠ Bạn chưa dùng: <b>${r.unused.map(esc).join(', ')}</b></p>` : ''}${r.tips && r.tips.length ? `<p style="margin:8px 0 0"><b>Lỗi có thể gặp:</b></p><ul style="margin:4px 0 0 18px">${r.tips.map(t => `<li>${esc(t)}</li>`).join('')}</ul><p class="small muted" style="margin:4px 0 0">Gợi ý tự động so với đáp án mẫu, có thể chưa đúng nếu bạn diễn đạt theo cách khác. Muốn chắc chắn thì bấm nút nhờ Claude bên dưới.</p>` : ''}<p style="margin:8px 0 0"><b>Đáp án:</b> ${q.en.map((e, i) => `<span class="ansen" data-i="${i}">${rwHtml(e)}</span> <button class="ico" data-act="sayHl" data-i="${i}" aria-label="Nghe" title="Nghe và tô từ đang đọc">🔊</button>`).join('<br>')}</p>${rateBar(q)}${whyTense(q)}${q.note ? `<p class="small" style="margin:8px 0 0">💡 ${esc(q.note)}</p>` : ''}${r.v !== 'yes' ? '<p style="margin:10px 0 0"><button class="btn sm" data-act="askClaude">📋 Nhờ Claude chấm chi tiết</button></p>' : ''}</div>`;
  }
  const btns = c.res ? gradeBtns(c, k, optsOf(), true) : '';
  return `<div class="prog"><div class="row"><span class="small muted">Xong ${ct.done}/${ct.total} câu · còn ${ct.rem}${k.s.b === 0 ? ' · câu mới' : ''}</span><span class="sp"></span><button class="btn sm" data-act="endSess">Dừng</button></div><div class="bar"><i style="width:${pct}%"></i></div></div>
  <div class="panel"><div class="ctype">Dịch sang tiếng Anh</div><div class="vi-big" style="font-size:24px">${esc(q.vi)}</div>${q.tense ? `<p style="margin:8px 0">Dùng thì: <span class="chip t">${esc(shortTense(q.tense))}</span></p>` : ''}${q.uses.length ? `<p style="margin:8px 0">Dùng từ <span class="small muted">(bấm vào từ để note)</span>: ${q.uses.map(u => noteChip(u, k.tp.id)).join('')}</p>` : ''}
  <textarea id="sans" rows="2" placeholder="Viết câu tiếng Anh ở đây" ${c.res ? 'disabled' : ''} aria-label="Câu tiếng Anh của bạn">${esc(c.val || '')}</textarea>${c.res ? '' : `<div class="row" style="margin-top:10px"><button class="btn pri" data-act="checkS">Kiểm tra (Enter)</button><button class="btn" data-act="giveUp">Chưa biết, xem đáp án</button>${k.n > 1 ? `<button class="btn" data-act="reVary">🔀 Đổi câu khác (${k.n - 1})</button>` : ''}</div>`}${res}${btns}</div><div class="panel">${lkBox('s')}</div>`;
};
/* Danh sách chọn câu bất kỳ để luyện */
function sentList() {
  const f = (ui.sfilter || '').toLowerCase().trim(), many = selTopics("all").length > 1;
  const rows = selTopics("all").flatMap(tp => sentsOf(tp)).map(k => {
    const id = k.tp.id + '|' + k.q.vi, txt = (k.q.uses.join(' ') + ' ' + k.q.vi + ' ' + k.q.en.join(' ')).toLowerCase(), show = !f || txt.includes(f);
    const st = k.s.b === 0 ? 'mới' : LVN[k.s.b] + (isDue(k.s) ? ' · đến hạn' : '');
    return `<div class="srow" data-t="${esc(txt)}" style="display:${show ? 'flex' : 'none'};gap:10px;align-items:flex-start;padding:8px 4px;border-bottom:1px solid rgba(128,128,128,.25)"><input type="checkbox" class="spick" data-chg="spick" data-id="${esc(id)}" aria-label="Chọn câu" ${ui.pick.has(id) ? 'checked' : ''} style="margin-top:5px"><div style="flex:1"><div>${k.q.uses.map(u => noteChip(u, k.tp.id)).join('')}${many ? ` <span class="small muted">${esc(k.tp.name)}</span>` : ''}</div><div style="margin-top:4px">${esc(k.q.vi)}</div></div><div style="text-align:right"><div class="small muted">${st}</div><button class="btn sm" data-act="pickOne" data-id="${esc(id)}">▶ Làm</button></div></div>`;
  }).join('');
  return `<div class="panel"><h2>Chọn câu để luyện</h2><p class="muted small" style="margin-top:0">Tìm theo từ vựng hoặc nội dung câu, tích chọn các câu muốn làm, hoặc bấm "Làm" ở từng câu. Câu nào làm cũng được tính vào lịch ôn.</p><div class="row"><input type="text" id="sfilter" placeholder="Tìm từ vựng hoặc câu..." value="${esc(ui.sfilter || '')}" style="max-width:280px" aria-label="Tìm câu" autocomplete="off"><button class="btn sm" data-act="pickAll">Chọn tất cả</button><button class="btn sm" data-act="pickNone">Bỏ chọn</button><span class="sp"></span><span class="small muted">Đã chọn <b id="pickN">${ui.pick.size}</b></span><button class="btn pri sm" data-act="pickStart">▶ Làm các câu đã chọn</button></div><div style="max-height:440px;overflow:auto;margin-top:8px">${rows || '<p class="muted">Chưa có câu nào.</p>'}</div></div>`;
}
function sentById(id) { const i = id.indexOf('|'), tp = S.topics.find(t => t.id === id.slice(0, i)), q = tp && tp.sentences.find(x => x.vi === id.slice(i + 1)); return q ? { tp, q, s: (q.srs = q.srs || ns()) } : null; }
function startPick(ids) {
  const queue = ids.map(sentById).filter(Boolean).map(k => vary(k)); if (!queue.length) return toast('Hãy chọn ít nhất một câu.');
  ui.ss = { queue, i: 0, res: null, n: 0, again: 0, fresh: queue.filter(k => k.s.b === 0).length, done: false, empty: false }; ui.view = 'sent'; render();
}
/* Phân tích lỗi sai bằng quy tắc (không cần mạng) */
const ART = new Set(['a', 'an', 'the']), BE = new Set(['am', 'is', 'are', 'was', 'were', 'be', 'been', 'being']);
const AUX = new Set(['do', 'does', 'did', 'have', 'has', 'had', 'will', 'would', 'can', 'could', 'should', 'must', 'may', 'might', 'shall']);
const PRON = new Set(['i', 'me', 'my', 'mine', 'we', 'us', 'our', 'you', 'your', 'he', 'him', 'his', 'she', 'her', 'they', 'them', 'their', 'it', 'its']);
const PREP = new Set(['in', 'on', 'at', 'to', 'for', 'of', 'with', 'by', 'from', 'about', 'into', 'over', 'under', 'between', 'during', 'after', 'before', 'through', 'along', 'across', 'against', 'up', 'down', 'out', 'off']);
const IRR = { went: 'go', gone: 'go', took: 'take', taken: 'take', made: 'make', bought: 'buy', was: 'be', were: 'be', been: 'be', had: 'have', did: 'do', done: 'do', saw: 'see', seen: 'see', came: 'come', got: 'get', gave: 'give', given: 'give', found: 'find', knew: 'know', known: 'know', thought: 'think', told: 'tell', became: 'become', left: 'leave', felt: 'feel', kept: 'keep', began: 'begin', begun: 'begin', brought: 'bring', wrote: 'write', written: 'write', ran: 'run', ate: 'eat', eaten: 'eat', drank: 'drink', drove: 'drive', driven: 'drive', grew: 'grow', grown: 'grow', threw: 'throw', thrown: 'throw', broke: 'break', broken: 'break', spoke: 'speak', spoken: 'speak', chose: 'choose', chosen: 'choose', sat: 'sit', stood: 'stand', heard: 'hear', met: 'meet', paid: 'pay', said: 'say', sold: 'sell', taught: 'teach', won: 'win', lost: 'lose', built: 'build', sent: 'send', spent: 'spend', fell: 'fall', fallen: 'fall', rose: 'rise', risen: 'rise', swam: 'swim', sang: 'sing', wore: 'wear', worn: 'wear', slept: 'sleep', burst: 'burst' };
const skey = w => { let x = IRR[w] || w; x = x.replace(/(ing|ed|es|s|d)$/, '').replace(/e$/, '').replace(/y$/, 'i'); return x.replace(/([b-df-hj-np-tv-z])\1$/, '$1'); };
const fdesc = w => IRR[w] ? 'quá khứ/phân từ bất quy tắc' : /ing$/.test(w) ? 'V-ing' : /ed$/.test(w) ? 'V-ed' : /(es|s)$/.test(w) ? 'có s/es' : 'nguyên mẫu hoặc số ít';
function explainSentence(u, best, q) {
  if (!u.length) return ['Bạn chưa viết câu trả lời, hãy xem đáp án bên dưới.'];
  const ref = nzs(best.e).split(' ').filter(Boolean), ten = q.tense ? shortTense(q.tense) : '', out = [];
  if (u.length === ref.length && [...u].sort().join(' ') === [...ref].sort().join(' ')) return ['Đủ các từ nhưng sai trật tự từ. Hãy xem lại thứ tự: chủ ngữ, động từ, tân ngữ, trạng ngữ.'];
  const mAll = best.ops.filter(o => o.t === 'miss').map(o => o.w), xAll = best.ops.filter(o => o.t === 'extra').map(o => o.w), moved = new Set(mAll.filter(w => xAll.includes(w)));
  const pair = (m, x) => {
    if (moved.has(m) || moved.has(x)) return null;
    if (ART.has(m) && ART.has(x)) return `Sai mạo từ: bạn dùng "${x}", đáp án dùng "${m}". "a/an" cho danh từ đếm được số ít chưa xác định (an đứng trước âm nguyên âm), "the" cho vật đã xác định.`;
    if (BE.has(m) && BE.has(x)) return `Sai dạng to be: bạn dùng "${x}", đáp án dùng "${m}". Xem lại chủ ngữ (số ít hay số nhiều) và thì${ten ? ' (' + ten + ')' : ''}.`;
    if (AUX.has(m) && AUX.has(x)) return `Sai trợ động từ hoặc thì: bạn dùng "${x}", đáp án dùng "${m}"${ten ? '. Câu này cần: ' + ten : ''}.`;
    if (PRON.has(m) && PRON.has(x)) return `Sai đại từ: bạn dùng "${x}", đáp án dùng "${m}". Xem lại vai trò chủ ngữ, tân ngữ hay sở hữu.`;
    if (PREP.has(m) && PREP.has(x)) return `Sai giới từ: bạn dùng "${x}", đáp án dùng "${m}". Giới từ đi theo cụm cố định nên hãy học cả cụm.`;
    if (m.length >= 2 && x.length >= 2 && skey(m) === skey(x) && fdesc(m) !== fdesc(x)) {
      const vf = IRR[m] || IRR[x] || /(ed|ing)$/.test(m) || /(ed|ing)$/.test(x);
      return `Sai dạng từ: bạn viết "${x}" (${fdesc(x)}), đáp án dùng "${m}" (${fdesc(m)}).` + (vf ? (ten ? ' Thì yêu cầu: ' + ten + '.' : '') : ' Hiện tại đơn: chủ ngữ số ít thì động từ thêm s/es, chủ ngữ số nhiều thì không; danh từ số nhiều cũng thêm s/es.');
    }
    if (m.length >= 4 && x.length >= 4 && lev(m, x) <= 2) return `Sai chính tả: "${x}" nên viết "${m}".`;
    return `Từ "${x}" chưa đúng, đáp án dùng "${m}". Hãy kiểm tra lại nghĩa và cách dùng của từ này.`;
  };
  const miss = w => moved.has(w) ? null : ART.has(w) ? `Thiếu mạo từ "${w}". Danh từ đếm được số ít cần a/an/the.` : PREP.has(w) ? `Thiếu giới từ "${w}".` : (BE.has(w) || AUX.has(w)) ? `Thiếu "${w}" (to be hoặc trợ động từ), có thể bạn chưa chia đúng thì${ten ? '. Câu này cần: ' + ten : ''}.` : w === 'not' ? 'Thiếu từ phủ định "not".' : `Thiếu từ "${w}".`;
  const extra = w => moved.has(w) ? null : ART.has(w) ? `Thừa mạo từ "${w}", câu này không cần.` : PREP.has(w) ? `Thừa giới từ "${w}".` : `Thừa từ "${w}".`;
  let M = [], X = [];
  const flush = () => { const n = Math.min(M.length, X.length); for (let i = 0; i < n; i++) out.push(pair(M[i], X[i])); M.slice(n).forEach(w => out.push(miss(w))); X.slice(n).forEach(w => out.push(extra(w))); M = []; X = []; };
  best.ops.forEach(o => { if (o.t === 'ok') flush(); else if (o.t === 'miss') M.push(o.w); else X.push(o.w); });
  flush(); if (moved.size) out.push(`Từ ${[...moved].map(w => '"' + w + '"').join(', ')} có trong câu nhưng đặt sai vị trí hoặc sai cấu trúc câu so với đáp án.`);
  return [...new Set(out.filter(Boolean))].slice(0, 6);
}
function judgeSentence(val, q) {
  const u = nzs(val).split(' ').filter(Boolean); let best = null;
  q.en.forEach(e => { const d = lcsDiff(nzs(e).split(' '), u); if (!best || d.ratio > best.ratio) best = Object.assign(d, { e }); });
  const unused = (q.uses || []).filter(w => !new RegExp('\\b' + reEsc(nzs(w)) + '(s|es|ed|d|ing)?\\b').test(nzs(val)));
  const exact = q.en.some(e => nzs(e) === u.join(' ')); const v = exact ? 'yes' : best.ratio >= 0.85 && !unused.length ? 'near' : 'no';
  return { v, ratio: best.ratio, ops: best.ops, unused, tips: v === 'yes' ? [] : explainSentence(u, best, q) };
}

/* ---------- Phần 4: Shadowing ---------- */
VIEWS.shadow = () => {
  const tp = curTopic(pasTopics); if (!tp) return empty('Chưa có đoạn văn để shadowing.');
  ui.tid = tp.id; const sh = ui.sh; sh.pi = Math.min(sh.pi, tp.passages.length - 1); const p = tp.passages[sh.pi]; sh.li = Math.min(sh.li, p.lines.length - 1); const l = p.lines[sh.li];
  const key = (i) => tp.id + '|' + sh.pi + '|' + i;
  const list = p.lines.map((x, i) => { const b = S.shadow[key(i)]; return `<div class="sline ${i === sh.li ? 'on' : ''}" data-act="pickLine" data-i="${i}" tabindex="0" role="button"><b>${i + 1}</b><span style="flex:1" class="en-t">${esc(x.en)}</span>${b != null ? `<span class="chip ${b >= 80 ? 't' : b >= 50 ? 'y' : 'r'}">${b}%</span>` : ''}</div>`; }).join('');
  let res = '';
  if (sh.res) { const r = sh.res; res = `<div class="res ${r.score >= 80 ? 'yes' : r.score >= 50 ? 'near' : 'no'}"><div class="row"><span class="score">${r.score}%</span><div><b>${r.score >= 80 ? 'Rất tốt' : r.score >= 50 ? 'Khá, thử lại để rõ hơn' : 'Cần luyện thêm'}</b><br><span class="small">Máy nghe thấy: “${esc(r.said)}”</span></div></div><p style="margin:8px 0 0">${diffHtml(r.ops)}</p><p class="small muted" style="margin:6px 0 0">Từ <span class="miss">xanh</span> là từ máy không nghe ra hoặc bạn nói khác, <del class="extra">gạch đỏ</del> là từ thừa. Điểm do trình nhận dạng giọng nói của trình duyệt chấm, chỉ để tham khảo.</p></div>`; }
  if (sh.err) res = `<div class="msg warn">${esc(sh.err)}</div>`;
  return `<h1>Shadowing</h1><p class="muted" style="margin-top:0">Nghe một câu, nhại lại ngay theo nhịp và ngữ điệu, rồi thu âm để so với bản gốc. Bắt đầu chậm, sau đó tăng dần tốc độ.</p>
  <div class="panel"><div class="row">${topicSelect(pasTopics)}${tp.passages.length > 1 ? `<select data-chg="spi" aria-label="Chọn đoạn">${tp.passages.map((x, i) => `<option value="${i}" ${i === sh.pi ? 'selected' : ''}>${esc(x.title)}</option>`).join('')}</select>` : ''}<span class="sp"></span><button class="btn go" data-act="echo">▶ Nhại tự động cả đoạn</button><button class="btn" data-act="stop">⏹ Dừng</button></div><p id="echo" class="small" style="margin:8px 0 0" aria-live="polite"></p></div>
  <div class="grid g2" style="align-items:start"><div class="panel" style="padding:8px">${list}</div>
  <div class="panel ${sh.hide ? 'hide-en' : ''}"><div class="ctype">Câu ${sh.li + 1}/${p.lines.length}</div><div class="en-t" style="font-size:22px;font-weight:800">${hlWords(l.en, tp.words)}</div>${l.ipa ? `<div class="ipa">/${esc(l.ipa)}/</div>` : ''}<p class="muted">${esc(l.vi)}</p>
  <div class="row"><button class="btn pri" data-act="sayLine" data-r="1">🔊 Nghe</button><button class="btn" data-act="sayLine" data-r="0.6">🐢 Nghe chậm</button><button class="btn warn" data-act="rec" ${SR ? '' : 'disabled title="Cần Chrome hoặc Edge"'}>🎙 ${sh.rec ? 'Đang nghe…' : 'Thu âm và chấm'}</button></div>
  <label class="small" style="display:block;margin-top:10px"><input type="checkbox" data-chg="shHide" ${sh.hide ? 'checked' : ''}> Giấu chữ, chỉ nghe</label>${res}${SR ? '' : '<p class="small muted">Trình duyệt này không có nhận dạng giọng nói, bạn vẫn nghe và nhại được nhưng không có điểm. Dùng Chrome hoặc Edge để chấm.</p>'}</div></div>`;
};

/* ---------- Tra IPA cho cả câu ---------- */
const IPAK = 'len-trinh.ipa'; let IPAC = {}; try { IPAC = JSON.parse(localStorage.getItem(IPAK)) || {}; } catch (e) { }
const saveIpa = () => { try { localStorage.setItem(IPAK, JSON.stringify(IPAC)); } catch (e) { } };
const ipaTokens = t => String(t).match(/[A-Za-z]+(?:['’][A-Za-z]+)*(?:-[A-Za-z]+)*/g) || [];
const ipaMemo = {};
const ARPA = { AA: 'ɑː', AE: 'æ', AH: 'ʌ', AO: 'ɔː', AW: 'aʊ', AY: 'aɪ', B: 'b', CH: 'tʃ', D: 'd', DH: 'ð', EH: 'e', ER: 'ɜːr', EY: 'eɪ', F: 'f', G: 'ɡ', HH: 'h', IH: 'ɪ', IY: 'iː', JH: 'dʒ', K: 'k', L: 'l', M: 'm', N: 'n', NG: 'ŋ', OW: 'oʊ', OY: 'ɔɪ', P: 'p', R: 'r', S: 's', SH: 'ʃ', T: 't', TH: 'θ', UH: 'ʊ', UW: 'uː', V: 'v', W: 'w', Y: 'j', Z: 'z', ZH: 'ʒ' };
const ARVOW = new Set(['AA', 'AE', 'AH', 'AO', 'AW', 'AY', 'EH', 'ER', 'EY', 'IH', 'IY', 'OW', 'OY', 'UH', 'UW']);
function arpaToIpa(str) {
  const ph = String(str).trim().split(/\s+/).filter(Boolean).map(t => { const m = t.match(/^([A-Z]+)(\d)?$/); return m ? { b: m[1], st: m[2] || '' } : null; });
  if (!ph.length || ph.some(x => !x || !ARPA[x.b])) return '';
  const legal = c => c.length === 1 ? c[0] !== 'NG' : c.length === 2 ? ((c[0] === 'S' && ['P', 'T', 'K', 'M', 'N', 'L', 'W', 'F'].includes(c[1])) || (['P', 'B', 'T', 'D', 'K', 'G', 'F', 'TH', 'SH'].includes(c[0]) && ['L', 'R', 'W', 'Y'].includes(c[1]))) : (c[0] === 'S' && ['P', 'T', 'K'].includes(c[1]) && ['L', 'R', 'W', 'Y'].includes(c[2]));
  const nv = ph.filter(x => ARVOW.has(x.b)).length, marks = {};
  if (nv > 1) ph.forEach((x, i) => {
    if (x.st !== '1' && x.st !== '2') return; const cl = []; let j = i;
    while (j > 0 && !ARVOW.has(ph[j - 1].b) && cl.length < 3) { cl.unshift(ph[j - 1].b); j--; }
    let start = i - cl.length; while (cl.length && !legal(cl)) { cl.shift(); start++; }
    marks[start] = x.st === '1' ? 'ˈ' : 'ˌ';
  });
  return ph.map((x, i) => (marks[i] || '') + (x.b === 'AH' && x.st === '0' ? 'ə' : x.b === 'ER' && x.st === '0' ? 'ər' : x.b === 'IY' && x.st === '0' ? 'i' : ARPA[x.b])).join('');
}
async function ipaLookup(w) {
  const lw = w.toLowerCase().replace(/’/g, "'");
  for (const t of S.topics) { const x = t.words.find(v => v.w.toLowerCase() === lw && v.ipa); if (x) return { r: { uk: x.ipa, us: x.ipa }, src: 'vocab' }; }
  if (IPAC[lw]) return { r: IPAC[lw], src: IPAC[lw].src || 'dict' };
  if (lw in ipaMemo) return ipaMemo[lw];
  const why = []; let net = false; const cl = x => String(x || '').replace(/^\/|\/$/g, '').trim();
  try {
    const res = await fetch('https://api.dictionaryapi.dev/v2/entries/en/' + encodeURIComponent(lw));
    if (res.ok) {
      const j = await res.json(), ph = (Array.isArray(j) ? j : []).flatMap(e => e.phonetics || []).filter(p => p.text), any = (ph[0] && ph[0].text) || (Array.isArray(j) && j[0] && j[0].phonetic) || '';
      const by = re => { const p = ph.find(p => p.audio && re.test(p.audio)); return p ? p.text : ''; };
      const r = { uk: cl(by(/-uk\.|_gb_|-gb\./i) || any), us: cl(by(/-us\.|_us_/i) || any) };
      if (r.uk || r.us) { IPAC[lw] = r; saveIpa(); return { r, src: 'dict' }; }
      why.push('từ điển: không có IPA');
    } else why.push('từ điển: HTTP ' + res.status);
  } catch (e) { net = true; why.push('từ điển: ' + (e.message || 'lỗi mạng')); }
  try {
    const res = await fetch('https://api.datamuse.com/words?sp=' + encodeURIComponent(lw) + '&qe=sp&md=r&max=1');
    if (res.ok) {
      const j = await res.json(), tag = (j[0] && j[0].word === lw && (j[0].tags || []).find(t => /^pron:/.test(t))) || '', ip = tag ? arpaToIpa(tag.replace(/^pron:/, '')) : '';
      if (ip) { const r = { uk: ip, us: ip, src: 'dm' }; IPAC[lw] = r; saveIpa(); return { r, src: 'dm' }; }
      why.push('Datamuse: không có từ này');
    } else why.push('Datamuse: HTTP ' + res.status);
  } catch (e) { net = true; why.push('Datamuse: ' + (e.message || 'lỗi mạng')); }
  const out = { r: null, net, diag: why.join('; ') }; if (!net) ipaMemo[lw] = out; return out;
}
function ipaNotes(res) {
  const bad = res.items.filter(i => !i.r), dm = res.items.some(i => i.r && i.src === 'dm'), diag = [...new Set(bad.map(i => i.w.toLowerCase() + ' → ' + (i.diag || '?')))].slice(0, 4);
  return (dm ? '<p class="small muted" style="margin:10px 0 0">Dấu ≈ là IPA lấy từ từ điển phát âm (kiểu Mỹ), mang tính gần đúng.</p>' : '') + (bad.length ? `<p class="small muted" style="margin:10px 0 0">Không tra được ${bad.length} từ (hiện —).${res.net ? ' Có vẻ không kết nối được từ điển, hãy kiểm tra mạng.' : ' Có thể là tên riêng hoặc từ không có trong từ điển.'}</p><ul class="small muted" style="margin:4px 0 0 18px">${diag.map(d => `<li>${esc(d)}</li>`).join('')}</ul>` : '');
}
const ipaOf = (i, acc) => i.r ? (i.r[acc] || i.r.uk || i.r.us) : '';
VIEWS.ipa = () => {
  const s = ui.ipa, res = s.res; let out = '';
  if (res && res.busy) out = '<div class="panel"><p>Đang tra IPA…</p></div>';
  else if (res) {
    const acc = s.acc, line = res.items.map(i => ipaOf(i, acc) || '?').join(' ');
    out = `<div class="panel"><div class="row"><b>IPA cả câu</b><span class="sp"></span><button class="btn sm" data-act="ipaCopy">Sao chép</button></div><p class="ipa" style="font-size:20px;margin:8px 0">/${esc(line)}/</p><div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:10px">${res.items.map(i => `<div style="border:1px solid rgba(128,128,128,.35);border-radius:10px;padding:6px 10px;text-align:center"><div><b>${esc(i.w)}</b> ${spk(i.w)}</div><div class="ipa">${i.r ? (i.src === 'dm' ? '≈ ' : '') + '/' + esc(ipaOf(i, acc)) + '/' : '—'}</div></div>`).join('')}</div>${ipaNotes(res)}</div>`;
  }
  return `<h1>Tra IPA</h1><p class="muted" style="margin-top:0">Dán một câu hoặc cả đoạn tiếng Anh, web sẽ hiện IPA của từng từ. Từ nào có trong từ vựng của bạn thì dùng IPA trong tài liệu của bạn. Các từ khác tra từ điển trực tuyến (cần mạng) và được lưu lại để lần sau không phải tra lại.</p>
  <div class="panel"><textarea id="ipaText" rows="3" placeholder="Dán câu tiếng Anh vào đây, ví dụ: Our hotel room overlooked the harbour." aria-label="Câu tiếng Anh">${esc(s.text)}</textarea>
  <div class="row" style="margin-top:10px"><button class="btn pri" data-act="ipaRun">Tra IPA (Ctrl+Enter)</button><button class="btn" data-act="ipaClear">Xóa</button><span class="sp"></span><label class="small" for="ipaAcc">Giọng</label><select id="ipaAcc" data-chg="ipaAcc"><option value="uk" ${s.acc === 'uk' ? 'selected' : ''}>Anh (UK)</option><option value="us" ${s.acc === 'us' ? 'selected' : ''}>Mỹ (US)</option></select></div></div>${out}`;
};

/* ---------- Từ vựng đã note ---------- */
const isNoted = w => S.noted.some(x => x.w.toLowerCase() === String(w).toLowerCase());
const noteChip = (u, tid) => `<span class="chip y" data-act="noteWord" data-w="${esc(u)}" data-tid="${esc(tid)}" title="Bấm để note hoặc bỏ note từ này" style="cursor:pointer">${isNoted(u) ? '📌 ' : '＋ '}${esc(u)}</span>`;
async function copyText(t) {
  let ok = false; try { await Promise.race([navigator.clipboard.writeText(t), new Promise((_, no) => setTimeout(no, 1000))]); ok = true; } catch (e) { }
  if (!ok) { const a = document.createElement('textarea'); a.value = t; document.body.appendChild(a); a.select(); document.execCommand('copy'); a.remove(); }
}
VIEWS.noted = () => {
  const f = (ui.nfilter || '').toLowerCase().trim();
  const rows = S.noted.map(x => { const t = (x.w + ' ' + x.vi).toLowerCase(); return `<div class="nrow" data-t="${esc(t)}" style="display:${!f || t.includes(f) ? 'block' : 'none'};padding:10px 6px;border-bottom:1px solid rgba(128,128,128,.25)"><div class="row"><b style="font-size:18px">${esc(x.w)}</b>${x.pos ? ` <span class="muted small">${esc(x.pos)}</span>` : ''}${x.ipa ? ` <span class="ipa">/${esc(x.ipa)}/</span>` : ''} ${spk(x.w)}<span class="sp"></span><button class="btn sm" data-act="noteEdit" data-w="${esc(x.w)}">✏️ Sửa nghĩa</button><button class="btn sm bad" data-act="noteDel" data-w="${esc(x.w)}" aria-label="Bỏ note ${esc(x.w)}">✕</button></div><div style="margin-top:4px">${x.vi ? esc(x.vi) : '<span class="muted">(chưa có nghĩa, bấm Sửa nghĩa để thêm)</span>'}</div>${x.ex ? `<div class="small" style="margin-top:4px">${esc(x.ex)} ${spk(x.ex)}${x.exVi ? `<br><span class="muted">${esc(x.exVi)}</span>` : ''}</div>` : ''}${x.ctx ? `<div class="small muted" style="margin-top:4px">Note khi làm câu: ${esc(x.ctx)}</div>` : ''}<div class="small muted" style="margin-top:4px">Đã note ngày ${esc(x.added)}</div></div>`; }).join('');
  return `<h1>Từ vựng đã note</h1><p class="muted" style="margin-top:0">Ở phần Đọc báo, bấm vào từ vựng (nhãn vàng có dấu ＋) để note. Từ đã note được gom về đây để xem lại, nghe và ôn thẻ.</p>
  <div class="panel"><div class="row"><input type="text" id="nfilter" placeholder="Tìm trong từ đã note..." value="${esc(ui.nfilter || '')}" style="max-width:260px" autocomplete="off" aria-label="Tìm từ đã note"><span class="sp"></span><span class="small muted">${S.noted.length} từ</span><button class="btn pri sm" data-act="noteReview" ${S.noted.length ? '' : 'disabled'}>🃏 Ôn thẻ các từ đã note</button><button class="btn sm" data-act="noteCopy" ${S.noted.length ? '' : 'disabled'}>📋 Sao chép danh sách</button></div>
  <div class="row" style="margin-top:10px"><input type="text" id="nw" placeholder="Thêm từ thủ công" style="max-width:200px" autocomplete="off" aria-label="Từ"><input type="text" id="nvi" placeholder="Nghĩa (không bắt buộc)" style="max-width:260px" autocomplete="off" aria-label="Nghĩa"><button class="btn sm" data-act="noteAdd">＋ Thêm</button></div></div>
  <div class="panel">${rows || '<p class="muted">Chưa có từ nào. Vào phần Đọc báo và bấm vào từ vựng để note.</p>'}</div>`;
};

/* ---------- Sự kiện ---------- */
const wordLookup = (tid, lw) => { const tp = S.topics.find(t => t.id === tid); return tp && tp.words.find(w => w.w.toLowerCase() === lw); };
function advance(c, g, kind) {
  if (!SRS.ok) return toast('Thư viện FSRS chưa nạp xong, hãy chờ giây lát hoặc kiểm tra mạng.');
  const k = c.queue[c.i]; let p = c.pv && c.pv.k === k ? c.pv.p : null;
  if (!p || Date.now() - p.now > 60000) p = SRS.preview(k.s, new Date()); /* ôn muộn/để lâu: tính lại theo giờ thật lúc bấm */
  applyGrade(k.s, g, kind, p); if (kind === 'sent' && g >= 2) { S.placed = S.placed || {}; (k.q.uses || []).forEach(u => { S.placed[k.tp.id + '|' + u.toLowerCase()] = today(); }); save(); }
  if (kind === 'card') { if (k.ty === 'r' && g >= 2) k.s.okR = okR(k.s) + 1; const d = dayRec(), wk = k.tp.id + '|' + k.w.w; d.memW = d.memW || []; d.ansW = d.ansW || []; if (d.ansW.indexOf(wk) < 0) d.ansW.push(wk); { let rm = 0; for (let j = c.queue.length - 1; j > c.i; j--) { const x = c.queue[j]; if (x !== k && x.w === k.w && !SRS.isLearning(x.s)) { c.queue.splice(j, 1); rm++; } } if (rm && c.total != null) c.total -= rm; } { const j = d.memW.indexOf(wk), ms = c.memS = c.memS || [], q = ms.indexOf(wk); if (wSt(k.w) === 'k' && g >= 2) { if (j < 0) d.memW.push(wk); if (q < 0) ms.push(wk); } else { if (j >= 0) d.memW.splice(j, 1); if (q >= 0) ms.splice(q, 1); } } save(); }
  c.n++; if (g === 1) c.again++; c.lrn = c.lrn || []; if (SRS.isLearning(k.s)) c.lrn.push({ k, due: k.s.due, at: Date.now() });
  c.i++; c.res = null; c.val = ''; c.flipped = false; c.pv = null; pull(c); if (c.i >= c.queue.length && !c.wait) c.done = true; render();
}
function checkTyped() {
  const c = ui.cs, k = c.queue[c.i], v = ($('#ans') || {}).value || ''; c.val = v;
  const ans = k.ty === 'p' ? [k.w.w] : [clozeOf(k.w).ans, k.w.w]; c.res = judgeWord(v, ans); render(); speak(k.w.w);
}
const ACT = {
  go: el => { stopSpeak(); if (ui.view !== el.dataset.v) { ui.jr.init = false; ui.dc.res = null; ui.dc.val = ''; ui.dc.hint = 0; } ui.view = el.dataset.v; if (ui.view === 'cards') ui.cs = null; if (ui.view === 'sent') ui.ss = null; ui.sh.res = null; ui.sh.err = ''; render(); },
  goT: el => { ui.tid = el.dataset.tid; ACT.go(el); },
  say: el => speak(el.dataset.t),
  sample: async () => { try { const r = await fetch('sample-pack.json'); const j = await r.json(); ui.msg = repMsg(importPack(j)); } catch (e) { ui.msg = { text: 'Không nạp được gói mẫu (cần mở bằng Live Server, không mở trực tiếp file). Bạn có thể kéo thả file sample-pack.json vào ô nhập.', kind: 'warn' }; } render(); },
  doImport: () => { ui.msg = repMsg(importText($('#paste').value)); render(); },
  copyPrompt: async () => {
    let list = ($('#paste') || {}).value.trim(); if (!list || list[0] === '{') list = S.topics.filter(t => !t.passages.length).flatMap(t => t.words.map(w => w.w + (w.vi ? ' - ' + w.vi : ''))).join('\n');
    if (!list) return toast('Hãy dán danh sách từ vào ô nhập trước.');
    const t = claudePrompt(list); try { await navigator.clipboard.writeText(t); toast('Đã sao chép. Dán vào Claude.'); } catch (e) { const a = document.createElement('textarea'); a.value = t; document.body.appendChild(a); a.select(); document.execCommand('copy'); a.remove(); toast('Đã sao chép. Dán vào Claude.'); }
  },
  fillIpa, toggleOpen: el => { ui.open[el.dataset.tid] = !ui.open[el.dataset.tid]; render(); },
  delTopic: el => { const t = S.topics.find(x => x.id === el.dataset.tid); if (t && confirm(`Xoá chủ đề "${t.name}" cùng toàn bộ tiến độ học của nó?`)) { S.topics = S.topics.filter(x => x !== t); save(); render(); } },
  export: () => { const b = new Blob([JSON.stringify(S)], { type: 'application/json' }), a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'len-trinh-sao-luu-' + today() + '.json'; a.click(); URL.revokeObjectURL(a.href); },
  reset: () => { if (confirm('Xoá TOÀN BỘ chủ đề và tiến độ? Không thể hoàn tác.')) { S = blank(); save(); ui.cs = ui.ss = null; render(); } },
  /* thẻ */
  startCards: el => startCards(el.dataset.tid), more: () => startCards(ui.tid, 10),
  early: () => { const c = ui.view === 'sent' ? ui.ss : ui.cs; if (c) { pull(c, true); render(); } },
  flip: () => { ui.cs.flipped = true; ui.noFocus = false; render(); },
  check: checkTyped, grade: el => { const sent = ui.view === 'sent'; advance(sent ? ui.ss : ui.cs, +el.dataset.g, sent ? 'sent' : 'card'); },
  endSess: () => { ui.cs = null; ui.ss = null; render(); },
  /* đoạn văn */
  tip: (el, e) => {
    const w = wordLookup(ui.tid, el.dataset.w); const old = $('#tip'); if (old) old.remove(); if (!w) return;
    const d = document.createElement('div'); d.id = 'tip'; d.innerHTML = `<b>${esc(w.w)}</b> <span class="muted small">${esc(w.pos)}</span> ${w.ipa ? `<span class="ipa">/${esc(w.ipa)}/</span>` : ''}<br>${esc(w.vi)}<br><button class="btn sm" data-act="say" data-t="${esc(w.w)}">🔊 Nghe</button>`;
    document.body.appendChild(d); const r = el.getBoundingClientRect(); d.style.left = Math.max(8, Math.min(window.innerWidth - 300, r.left + scrollX)) + 'px'; d.style.top = (r.bottom + scrollY + 6) + 'px'; e.stopPropagation();
  },
  unblur: el => el.parentElement.parentElement.classList.remove('blur'),
  playAll: async () => {
    stopSpeak(); const tok = ++ui.tok, tp = S.topics.find(t => t.id === ui.tid), p = tp.passages[ui.pv.pi];
    for (let i = 0; i < p.lines.length; i++) { if (tok !== ui.tok) return; const row = $(`.line[data-i="${i}"]`); document.querySelectorAll('.line.playing').forEach(x => x.classList.remove('playing')); if (row) { row.classList.add('playing'); row.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } await speak(p.lines[i].en); await new Promise(r => setTimeout(r, 350)); }
    document.querySelectorAll('.line.playing').forEach(x => x.classList.remove('playing'));
  },
  stop: stopSpeak,
  /* đặt câu */
  startSent: el => startSent(el.dataset.tid), moreS: () => startSent(ui.tid, 10),
  pickAll: () => { document.querySelectorAll('.srow').forEach(r => { if (r.style.display === 'none') return; const c = r.querySelector('.spick'); c.checked = true; ui.pick.add(c.dataset.id); }); const n = $('#pickN'); if (n) n.textContent = ui.pick.size; },
  pickNone: () => { ui.pick.clear(); document.querySelectorAll('.spick').forEach(c => { c.checked = false; }); const n = $('#pickN'); if (n) n.textContent = 0; },
  ipaRun: async () => {
    const s = ui.ipa; s.text = ($('#ipaText') || {}).value || s.text; const toks = ipaTokens(s.text);
    if (!toks.length) return toast('Hãy dán một câu tiếng Anh trước.');
    if (toks.length > 150) return toast('Văn bản dài quá, hãy dán tối đa khoảng 150 từ mỗi lần.');
    s.res = { busy: true }; render(); const uniq = [...new Set(toks.map(w => w.toLowerCase()))], map = {}; let net = false;
    for (let i = 0; i < uniq.length; i += 5) await Promise.all(uniq.slice(i, i + 5).map(async w => { const x = await ipaLookup(w); map[w] = x; if (x.net) net = true; }));
    s.res = { items: toks.map(w => { const x = map[w.toLowerCase()] || {}; return { w, r: x.r || null, src: x.src, diag: x.diag }; }), net }; render();
  },
  ipaClear: () => { ui.ipa.text = ''; ui.ipa.res = null; render(); },
  ipaCopy: async () => {
    const s = ui.ipa; if (!s.res || !s.res.items) return; const t = '/' + s.res.items.map(i => ipaOf(i, s.acc) || '?').join(' ') + '/'; let ok = false;
    try { await Promise.race([navigator.clipboard.writeText(t), new Promise((_, no) => setTimeout(no, 1000))]); ok = true; } catch (e) { }
    if (!ok) { const a = document.createElement('textarea'); a.value = t; document.body.appendChild(a); a.select(); document.execCommand('copy'); a.remove(); }
    toast('Đã sao chép IPA cả câu.');
  },
  reVary: () => { const c = ui.ss; if (!c || c.res) return; const el = $('#sans'); c.val = el ? el.value : ''; c.queue[c.i] = vary(c.queue[c.i], true); render(); },
  noteWord: el => {
    const w = el.dataset.w, i = S.noted.findIndex(x => x.w.toLowerCase() === w.toLowerCase());
    if (i >= 0) { S.noted.splice(i, 1); toast('Đã bỏ note: ' + w); }
    else {
      const tp = S.topics.find(t => t.id === el.dataset.tid), v = (tp && tp.words.find(x => x.w.toLowerCase() === w.toLowerCase())) || findVocab(w), c = ui.view === 'sent' && ui.ss && ui.ss.queue[ui.ss.i];
      S.noted.unshift({ w: v ? v.w : w, ipa: v ? v.ipa : '', pos: v ? v.pos : '', vi: v ? v.vi : (el.dataset.vi || ''), ex: v ? v.ex : (el.dataset.ex || ''), exVi: v ? v.exVi : (el.dataset.exvi || ''), tid: el.dataset.tid || '', added: today(), ctx: c ? c.q.vi : '' });
      toast('Đã note: ' + w + '. Xem ở mục Đã note.');
    }
    save(); el.textContent = (isNoted(w) ? '📌 ' : '＋ ') + w; nav();
  },
  noteAdd: () => {
    const w = (($('#nw') || {}).value || '').trim(), vi = (($('#nvi') || {}).value || '').trim(); if (!w) return toast('Hãy nhập từ cần note.');
    const old = S.noted.find(x => x.w.toLowerCase() === w.toLowerCase());
    if (old) { if (vi) old.vi = vi; save(); render(); return toast('Từ này đã có trong danh sách' + (vi ? ', đã cập nhật nghĩa.' : '.')); }
    let v = null; S.topics.some(t => (v = t.words.find(x => x.w.toLowerCase() === w.toLowerCase())));
    const e = { w, ipa: v ? v.ipa : '', pos: v ? v.pos : '', vi: vi || (v ? v.vi : ''), ex: v ? v.ex : '', exVi: v ? v.exVi : '', tid: '', added: today(), ctx: '' };
    S.noted.unshift(e); save(); render();
    if (!e.ipa && /^[A-Za-z'’-]+$/.test(w)) ipaLookup(w).then(x => { if (x.r && S.noted.includes(e)) { e.ipa = x.r.uk || x.r.us; save(); if (ui.view === 'noted') render(); } });
  },
  noteEdit: el => { const x = S.noted.find(n => n.w === el.dataset.w); if (!x) return; const v = prompt('Nghĩa tiếng Việt của "' + x.w + '":', x.vi); if (v !== null) { x.vi = v.trim(); save(); render(); } },
  noteDel: el => { S.noted = S.noted.filter(x => x.w !== el.dataset.w); save(); render(); },
  noteCopy: async () => { await copyText(S.noted.map(x => x.w + (x.ipa ? ' /' + x.ipa + '/' : '') + (x.vi ? ' - ' + x.vi : '')).join('\n')); toast('Đã sao chép danh sách từ đã note.'); },
  noteReview: () => {
    const keys = new Set(S.noted.map(x => x.w.toLowerCase())), queue = [];
    S.topics.forEach(tp => cardsOf(tp).forEach(c => { if (keys.has(c.w.w.toLowerCase())) queue.push(c); }));
    if (!queue.length) return toast('Các từ đã note chưa nằm trong chủ đề nào nên chưa có thẻ để ôn.');
    shuffle(queue); ui.cs = { queue, i: 0, flipped: false, res: null, val: '', n: 0, again: 0, fresh: queue.filter(c => c.s.b === 0).length, done: false, empty: false, q: { due: [], fresh: [], totalNew: 0 } }; ui.view = 'cards'; render();
  },
  testVoice: () => { stopSpeak(); speak('Hello! This is how I sound. Let us practice English together, one sentence at a time.'); },
  askClaude: async () => {
    const c = ui.ss, k = c && c.queue[c.i]; if (!k) return; const q = k.q;
    const t = `Hãy chấm câu dịch Việt sang Anh của tôi. Giải thích bằng tiếng Việt, ngắn gọn, từng lỗi một (ngữ pháp, thì, giới từ, mạo từ, từ vựng, chính tả): nói rõ vì sao sai và quy tắc đúng, rồi viết lại câu đúng và cho 1 ví dụ tương tự.\n\nCâu tiếng Việt: ${q.vi}\nTừ cần dùng: ${(q.uses || []).join(', ')}\nGợi ý thì: ${q.tense || 'không có'}\nCâu của tôi: ${c.val || '(chưa viết)'}\nĐáp án tham khảo: ${q.en.join(' / ')}`;
    let ok = false; try { await Promise.race([navigator.clipboard.writeText(t), new Promise((_, no) => setTimeout(no, 1000))]); ok = true; } catch (e) { }
    if (!ok) { const a = document.createElement('textarea'); a.value = t; document.body.appendChild(a); a.select(); document.execCommand('copy'); a.remove(); }
    toast('Đã sao chép câu hỏi. Dán vào Claude để được chấm chi tiết.');
  },
  pickOne: el => startPick([el.dataset.id]), pickStart: () => startPick([...ui.pick]),
  checkS: () => { const c = ui.ss, k = c.queue[c.i]; c.val = ($('#sans') || {}).value || ''; if (!c.val.trim()) return toast('Hãy viết câu trả lời trước.'); c.res = judgeSentence(c.val, k.q); ui.noFocus = true; render(); ui.noFocus = false; },
  giveUp: () => { const c = ui.ss, k = c.queue[c.i]; c.val = ($('#sans') || {}).value || ''; c.res = judgeSentence(c.val, k.q); c.res.v = 'no'; render(); },
  /* shadowing */
  pickLine: el => { stopSpeak(); ui.sh.li = +el.dataset.i; ui.sh.res = null; ui.sh.err = ''; render(); },
  sayLine: el => { const tp = S.topics.find(t => t.id === ui.tid); speak(tp.passages[ui.sh.pi].lines[ui.sh.li].en, +el.dataset.r); },
  rec: async () => {
    const sh = ui.sh, tp = S.topics.find(t => t.id === ui.tid), l = tp.passages[sh.pi].lines[sh.li]; if (sh.rec) return; if (tts) speechSynthesis.cancel();
    sh.rec = true; sh.err = ''; sh.res = null; render();
    try { const said = await listen(), d = lcsDiff(nzs(l.en).split(' '), nzs(said).split(' ').filter(Boolean)), hit = d.ops.filter(o => o.t === 'ok').length, tot = d.ops.filter(o => o.t !== 'extra').length, score = tot ? Math.round(100 * hit / tot) : 0; sh.res = { said, ops: d.ops, score }; const key = tp.id + '|' + sh.pi + '|' + sh.li; if ((S.shadow[key] || 0) < score) S.shadow[key] = score; dayRec().shadow++; S.log[today()] = (S.log[today()] || 0) + 1; save(); }
    catch (e) { sh.err = e === 'not-allowed' || e === 'service-not-allowed' ? 'Trình duyệt chưa được cấp quyền micro. Hãy cho phép micro rồi thử lại.' : e === 'no-speech' ? 'Không nghe thấy tiếng. Hãy nói gần micro hơn và thử lại.' : e === 'unsupported' ? 'Trình duyệt này không hỗ trợ nhận dạng giọng nói.' : 'Không thu âm được (' + e + '). Cần mạng và Chrome hoặc Edge.'; }
    sh.rec = false; render();
  },
  echo: async () => {
    stopSpeak(); const tok = ++ui.tok, tp = S.topics.find(t => t.id === ui.tid), p = tp.passages[ui.sh.pi], st = $('#echo');
    for (let i = 0; i < p.lines.length; i++) {
      if (tok !== ui.tok) return; ui.sh.li = i; document.querySelectorAll('.sline').forEach((x, j) => x.classList.toggle('on', j === i));
      st.textContent = `Câu ${i + 1}/${p.lines.length}: nghe…`; await speak(p.lines[i].en); if (tok !== ui.tok) return;
      st.textContent = `Câu ${i + 1}/${p.lines.length}: nhại lại theo (“${p.lines[i].en}”)`; await new Promise(r => setTimeout(r, 900 + p.lines[i].en.split(' ').length * 450));
    }
    if (tok === ui.tok) { st.textContent = 'Xong cả đoạn. Hãy thử thu âm từng câu để lấy điểm.'; }
  }
};
/* ---------- Tra từ nhanh (nội bộ + dịch online) ---------- */
(function () { const st = document.createElement('style'); st.textContent = '.aw{cursor:pointer;border-bottom:1px dotted rgba(128,128,128,.6)}.aw:hover{background:rgba(255,200,0,.25)}.aw.n{background:rgba(255,200,0,.35)}.avi{opacity:.75;font-style:italic;font-size:.92em}.art-p{line-height:2;font-size:18px;margin:0 0 16px}.asn.playing{background:rgba(80,140,255,.15)}#wpop{position:sticky;bottom:8px;z-index:5}.wrow{padding:10px 4px;border-bottom:1px solid rgba(128,128,128,.25)}.wrow textarea{width:100%;box-sizing:border-box}'; document.head.appendChild(st); })();
const fold = s => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase().replace(/\s+/g, ' ').trim();
const HASVI = /[àáảãạâầấẩẫậăằắẳẵặèéẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵđ]/i;
const MMC = {};
async function mmTranslate(q, from, to) {
  const key = from + '|' + to + '|' + q.toLowerCase(); if (MMC[key]) return MMC[key];
  const ctl = new AbortController(), tm = setTimeout(() => ctl.abort(), 7000);
  try {
    const r = await fetch('https://api.mymemory.translated.net/get?q=' + encodeURIComponent(q) + '&langpair=' + from + '|' + to, { signal: ctl.signal });
    if (!r.ok) throw new Error('HTTP ' + r.status); const j = await r.json(), out = [], add = x => { x = String(x || '').trim(); if (x && !/MYMEMORY|INVALID|QUERY LENGTH/i.test(x) && !out.some(o => o.toLowerCase() === x.toLowerCase()) && out.length < 5) out.push(x); };
    add(j.responseData && j.responseData.translatedText); (j.matches || []).forEach(m => add(m.translation));
    return (MMC[key] = { ok: true, list: out });
  } catch (e) { return { ok: false, err: e.name === 'AbortError' ? 'quá thời gian chờ (mạng chậm hoặc bị chặn)' : String(e.message || e) }; } finally { clearTimeout(tm); }
}
function findVocab(w) {
  const x = String(w).toLowerCase(); let hit = null;
  S.topics.some(t => t.words.some(v => { if (new RegExp('^' + reEsc(v.w.toLowerCase()) + '(s|es|ed|d|ing)?$').test(x)) { hit = v; return true; } }));
  return hit;
}
function localSearch(q) {
  const f = fold(q); if (!f) return []; const out = [], seen = new Set();
  const push = v => { const k = v.w.toLowerCase(); if (!seen.has(k) && out.length < 8) { seen.add(k); out.push(v); } };
  S.topics.forEach(t => t.words.forEach(v => { if (fold(v.vi).includes(f) || fold(v.w) === f || fold(v.w).startsWith(f)) push(v); }));
  S.noted.forEach(v => { if (fold(v.vi || '').includes(f) || fold(v.w).startsWith(f)) push(v); });
  return out;
}
const lookupRow = v => `<div style="padding:6px 0;border-bottom:1px solid rgba(128,128,128,.2)"><b>${esc(v.w)}</b>${v.pos ? ` <span class="muted small">${esc(v.pos)}</span>` : ''}${v.ipa ? ` <span class="ipa">/${esc(v.ipa)}/</span>` : ''} ${spk(v.w)} ${noteChip(v.w, '')}<br>${esc(v.vi || '')}</div>`;
async function lookupInto(box, q) {
  q = q.trim(); if (!q) { box.innerHTML = ''; return; }
  const loc = localSearch(q); box.innerHTML = (loc.length ? `<p class="small muted" style="margin:8px 0 2px">Trong từ vựng của bạn:</p>${loc.map(lookupRow).join('')}` : '<p class="small muted" style="margin:8px 0 2px">Chưa thấy trong từ vựng của bạn.</p>') + '<p class="small muted" id="lkon" style="margin:8px 0 0">Đang tra online…</p>';
  const isVi = HASVI.test(q) || /\s/.test(q), r = await mmTranslate(q, isVi ? 'vi' : 'en', isVi ? 'en' : 'vi'), on = box.querySelector('#lkon'); if (!on) return;
  on.outerHTML = r.ok ? (r.list.length ? `<p class="small muted" style="margin:8px 0 2px">Gợi ý dịch online (${isVi ? 'Việt → Anh' : 'Anh → Việt'}), chỉ để tham khảo:</p><ul style="margin:2px 0 0 18px">${r.list.map(x => `<li>${esc(x)} ${isVi ? spk(x) : ''}</li>`).join('')}</ul>` : '<p class="small muted">Không có gợi ý online.</p>') : `<p class="small muted">Tra online không được: ${esc(r.err)}. Phần tra trong từ vựng của bạn vẫn dùng được.</p>`;
}

/* ---------- Đọc báo: bài tiếng Anh, dịch từng câu trong ngoặc ---------- */
const artSents = a => a.paragraphs.flat();
VIEWS.news = () => {
  const N = ui.nw;
  if (N.paste) return `<h1>Dán bài báo</h1><div class="panel"><p class="muted" style="margin-top:0">Dán một bài tiếng Anh bạn muốn đọc. Web tự tách câu. Bản dịch từng câu sẽ lấy online khi bạn bấm nút 💬 (chất lượng chỉ ở mức tham khảo). Muốn bản dịch chuẩn hơn, hãy nhờ Claude soạn gói bài.</p><input type="text" id="apt" placeholder="Tiêu đề bài" style="width:100%;box-sizing:border-box;margin-bottom:8px" autocomplete="off" aria-label="Tiêu đề"><textarea id="apx" rows="12" style="width:100%;box-sizing:border-box" placeholder="Dán nội dung bài báo tiếng Anh vào đây. Cách đoạn bằng một dòng trống." aria-label="Nội dung"></textarea><div class="row" style="margin-top:10px"><button class="btn pri" data-act="aPasteSave">Lưu bài</button><button class="btn" data-act="aBack">Hủy</button></div></div>`;
  const a = N.id && S.articles.find(x => x.id === N.id);
  if (!a) {
    const items = S.articles.map(x => `<div class="panel" style="margin:8px 0"><div class="row"><div style="flex:1"><b style="font-size:18px">${esc(x.title)}</b>${S.artRead[x.id] ? ' <span class="chip t">✓ đã đọc</span>' : ''}<br><span class="small muted">${esc(x.source || '')}${x.level ? ' · ' + esc(x.level) : ''} · ${artSents(x).length} câu${x.tags ? ' · ' + esc(x.tags.join(', ')) : ''}</span>${x.summary ? `<br><span class="small">${esc(x.summary)}</span>` : ''}</div><button class="btn pri sm" data-act="aOpen" data-id="${esc(x.id)}">Đọc ▶</button>${String(x.id).startsWith('u-') ? `<button class="btn sm bad" data-act="aDel" data-id="${esc(x.id)}" aria-label="Xóa bài">✕</button>` : ''}</div></div>`).join('');
    return `<h1>Đọc báo</h1><p class="muted" style="margin-top:0">Các bài ngắn tuyển chọn để học. Mỗi câu tiếng Anh có bản dịch tiếng Việt đặt trong ngoặc. Bấm vào bất kỳ từ nào để xem IPA, nghĩa và note từ đó.</p><div class="row"><button class="btn" data-act="aPaste">📥 Dán bài báo của bạn</button></div>${items || '<div class="panel"><p class="muted">Chưa có bài nào. Nhập gói bài có mục "articles" hoặc dán bài tiếng Anh bạn muốn đọc.</p></div>'}`;
  }
  let gi = -1; const mode = N.mode, notedSet = new Set(S.noted.map(x => x.w.toLowerCase()));
  const word = t => t.replace(/([A-Za-z][A-Za-z'’-]*)|([^A-Za-z]+)/g, (m, w, o) => w ? `<span class="aw${notedSet.has(w.toLowerCase()) ? ' n' : ''}" data-act="aWord" data-w="${esc(w)}">${esc(w)}</span>` : esc(o));
  const body = a.paragraphs.map(par => `<p class="art-p">${par.map(s => { gi++; const open = mode === 'all' || (mode === 'tap' && N.open[gi]); return `<span class="asn" data-gi="${gi}">${word(s.en)} <button class="ico" data-act="say" data-t="${esc(s.en)}" aria-label="Nghe câu" title="Nghe câu">🔊</button>${mode !== 'hide' ? `<button class="ico" data-act="aTr" data-gi="${gi}" aria-label="Dịch câu" title="Dịch">💬</button>` : ''}${open ? ` <span class="avi">(${s.vi ? esc(s.vi) : 'chưa có bản dịch, bấm 💬 để dịch tự động'})</span>` : ''} </span>`; }).join('')}</p>`).join('');
  return `<div class="row"><button class="btn sm" data-act="aBack">◀ Danh sách bài</button><span class="sp"></span><select data-chg="amode" aria-label="Hiện bản dịch"><option value="all" ${mode === 'all' ? 'selected' : ''}>Hiện dịch trong ngoặc</option><option value="tap" ${mode === 'tap' ? 'selected' : ''}>Chỉ hiện khi bấm 💬</option><option value="hide" ${mode === 'hide' ? 'selected' : ''}>Ẩn bản dịch</option></select></div>
  <h1 style="margin-bottom:4px">${esc(a.title)}</h1><p class="small muted" style="margin-top:0">${esc(a.source || '')}${a.level ? ' · ' + esc(a.level) : ''}</p>
  <div class="row" style="margin-bottom:10px"><button class="btn go" data-act="aRead">▶ Nghe cả bài</button><button class="btn" data-act="stop">⏹ Dừng</button><button class="btn ${S.artRead[a.id] ? '' : 'pri'}" data-act="aDone">${S.artRead[a.id] ? '↺ Bỏ đánh dấu đã đọc' : '✓ Đánh dấu đã đọc'}</button></div>
  <div class="panel">${body}</div><div id="wpop"></div>`;
};
Object.assign(ACT, {
  aOpen: el => { ui.nw.id = el.dataset.id; ui.nw.open = {}; render(); window.scrollTo(0, 0); },
  aBack: () => { stopSpeak(); ui.nw.id = null; ui.nw.paste = false; render(); },
  aPaste: () => { ui.nw.paste = true; render(); },
  aPasteSave: () => {
    const title = ($('#apt').value || '').trim() || 'Bài tự dán', txt = ($('#apx').value || '').trim(); if (!txt) return toast('Hãy dán nội dung bài tiếng Anh.');
    const paragraphs = txt.split(/\n\s*\n/).map(p => p.replace(/\s+/g, ' ').trim()).filter(Boolean).map(p => p.split(/(?<=[.!?]["”’']?)\s+(?=["“‘']?[A-Z0-9])/).map(en => ({ en: en.trim(), vi: '' })).filter(s => s.en));
    const id = 'u-' + Date.now(); S.articles.unshift({ id, title, source: 'Bài do bạn dán', level: '', paragraphs }); save(); ui.nw.paste = false; ui.nw.id = id; ui.nw.mode = 'tap'; ui.nw.open = {}; render(); toast('Đã lưu bài. Bấm 💬 ở từng câu để dịch.');
  },
  aDel: el => { if (!confirm('Xóa bài này?')) return; S.articles = S.articles.filter(x => x.id !== el.dataset.id); save(); render(); },
  aDone: () => { const id = ui.nw.id; if (S.artRead[id]) delete S.artRead[id]; else S.artRead[id] = today(); save(); render(); },
  aTr: async el => {
    const N = ui.nw, gi = +el.dataset.gi, a = S.articles.find(x => x.id === N.id), s = artSents(a)[gi]; if (!s) return;
    if (N.mode === 'tap') { N.open[gi] = !N.open[gi]; }
    if (!s.vi && N.open[gi] !== false) {
      toast('Đang dịch câu…'); const r = await mmTranslate(s.en, 'en', 'vi');
      if (r.ok && r.list[0]) { s.vi = r.list[0]; save(); } else toast('Không dịch được: ' + (r.err || 'không có kết quả') + '.');
    }
    if (N.mode === 'hide') N.mode = 'tap', N.open[gi] = true; const y = window.scrollY; render(); window.scrollTo(0, y);
  },
  aWord: async el => {
    const w = el.dataset.w, box = $('#wpop'); if (!box) return; const lw = w.toLowerCase();
    const sent = (el.closest('.asn') || {}).dataset ? artSents(S.articles.find(x => x.id === ui.nw.id))[+el.closest('.asn').dataset.gi] : null;
    const voc = findVocab(lw), nt = S.noted.find(x => x.w.toLowerCase() === lw);
    const draw = (vi, ipa, extra) => { box.innerHTML = `<div class="panel" style="box-shadow:0 2px 12px rgba(0,0,0,.25)"><div class="row"><b style="font-size:20px">${esc(w)}</b>${ipa ? `<span class="ipa">/${esc(ipa)}/</span>` : ''} ${spk(w)}<span class="sp"></span><button class="btn sm" data-act="aPopClose" aria-label="Đóng">✕</button></div><div style="margin:6px 0">${vi ? esc(vi) : '<span class="muted">Đang tra…</span>'}${voc && voc.w.toLowerCase() !== lw ? ` <span class="small muted">(từ gốc: ${esc(voc.w)})</span>` : ''}</div>${extra || ''}<button class="chip y" style="cursor:pointer" data-act="noteWord" data-w="${esc(voc ? voc.w : lw)}" data-tid="" data-vi="${esc(vi || '')}" data-ex="${esc(sent ? sent.en : '')}" data-exvi="${esc(sent ? sent.vi : '')}">${isNoted(voc ? voc.w : lw) ? '📌 ' : '＋ '}${esc(voc ? voc.w : lw)}</button> <span class="small muted">bấm để note hoặc bỏ note</span></div>`; };
    draw(voc ? voc.vi : (nt ? nt.vi : ''), voc ? voc.ipa : (nt ? nt.ipa : ''));
    const need = !(voc || (nt && nt.vi)), [i, m] = await Promise.all([voc && voc.ipa || (nt && nt.ipa) ? null : ipaLookup(lw).catch(() => null), need ? mmTranslate(lw, 'en', 'vi') : null]);
    if (!$('#wpop') || $('#wpop .row b') && $('#wpop .row b').textContent !== w) return;
    const ipa = (voc && voc.ipa) || (nt && nt.ipa) || (i && i.r && (i.r.uk || i.r.us)) || '', vi = voc ? voc.vi : (nt && nt.vi) || (m && m.ok && m.list.length ? m.list.slice(0, 3).join('; ') : '');
    draw(vi || (m && !m.ok ? '' : 'Không có nghĩa gợi ý.'), ipa, m && !m.ok ? `<p class="small muted" style="margin:0 0 6px">Tra nghĩa online không được: ${esc(m.err)}.</p>` : (need && vi ? '<p class="small muted" style="margin:0 0 6px">Nghĩa gợi ý online, chỉ để tham khảo.</p>' : ''));
  },
  aPopClose: () => { const b = $('#wpop'); if (b) b.innerHTML = ''; },
  aRead: async () => {
    const a = S.articles.find(x => x.id === ui.nw.id); if (!a) return; stopSpeak(); const tok = ++ui.tok, ss = artSents(a);
    for (let i = 0; i < ss.length; i++) {
      if (tok !== ui.tok) break; const el = document.querySelector(`.asn[data-gi="${i}"]`); document.querySelectorAll('.asn.playing').forEach(x => x.classList.remove('playing')); if (el) { el.classList.add('playing'); el.scrollIntoView({ block: 'center', behavior: 'smooth' }); }
      await speak(ss[i].en);
    }
    document.querySelectorAll('.asn.playing').forEach(x => x.classList.remove('playing'));
  },
});
document.addEventListener('change', e => { if (e.target.dataset && e.target.dataset.chg === 'amode') { ui.nw.mode = e.target.value; render(); } });

/* ---------- Giao diện sáng/tối ---------- */
ACT.resetPlaced = resetPlaced;
const rwHtml = t => String(t).replace(/\S+|\s+/g, (m, off) => /^\s/.test(m) ? m : `<span class="rw" data-s="${off}" data-l="${m.length}">${esc(m)}</span>`);
function sayHl(text, box) {
  if (!tts) return speak(text); const my = ++ui.hlTok, rate = S.settings.rate; speechSynthesis.cancel();
  const spans = box ? [...box.querySelectorAll('.rw')] : [], clear = () => document.querySelectorAll('.rw.hl').forEach(x => x.classList.remove('hl'));
  const mark = i => { if (my !== ui.hlTok) return; clear(); if (spans[i]) spans[i].classList.add('hl'); }, at = idx => { let j = spans.findIndex(x => +x.dataset.s <= idx && idx < +x.dataset.s + +x.dataset.l); if (j < 0) j = spans.findIndex(x => +x.dataset.s >= idx); return j; };
  const u = new SpeechSynthesisUtterance(text), v = pickVoice(); u.lang = v ? v.lang : 'en-US'; u.rate = rate; if (v) u.voice = v;
  let got = false, timers = [];
  u.onboundary = ev => { if (ev.name && ev.name !== 'word') return; got = true; timers.forEach(clearTimeout); timers = []; mark(at(ev.charIndex)); };
  const eff = x => +x.dataset.l + 1 + (/[.!?]$/.test(x.textContent) ? 5 : /[,;:]$/.test(x.textContent) ? 3 : 0), total = spans.reduce((a, x) => a + eff(x), 0);
  let t0 = 0;
  u.onstart = () => { t0 = performance.now(); mark(0); const per = (S.settings.msChar || 48) / rate; let t = 0; spans.forEach((x, i) => { timers.push(setTimeout(() => mark(i), t)); t += eff(x) * per; }); };
  const end = ok => { timers.forEach(clearTimeout); if (ok === true && !got && t0 && total) { const el = performance.now() - t0; if (el > 300) S.settings.msChar = Math.round(el / total * rate * 10) / 10; save(); } if (my === ui.hlTok) clear(); }; u.onend = () => end(true); u.onerror = () => end(false); speechSynthesis.speak(u);
}
ACT.sayAns = () => { const k = ui.ss && ui.ss.queue[ui.ss.i]; if (k) sayHl(k.q.en[0], $('.ansen[data-i="0"]')); };
ACT.sayHl = el => { const k = ui.ss && ui.ss.queue[ui.ss.i]; if (k) sayHl(k.q.en[+el.dataset.i], $('.ansen[data-i="' + el.dataset.i + '"]')); };
document.addEventListener('change', e => { if (e.target.dataset && e.target.dataset.chg === 'sayRate') { S.settings.rate = +e.target.value; save(); ACT.sayAns(); } });
ACT.theme = () => {
  const cur = document.documentElement.getAttribute('data-theme') || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'), n = cur === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', n); try { localStorage.setItem('nguyen.theme', n); } catch (e) { }
};
const bump = k => { const r = dayRec(); r[k] = (r[k] || 0) + 1; S.log[today()] = (S.log[today()] || 0) + 1; save(); };

/* ---------- Ô tra từ dùng chung (Đặt câu, Nhật ký) ---------- */
const lkBox = id => { const st = ui.lk[id] || { q: '', html: '' }; return `<div class="lkbox"><div class="row"><b>🔎 Tra từ</b><input type="text" id="lk-${id}" data-lk="${id}" value="${esc(st.q)}" placeholder="Gõ tiếng Việt hoặc tiếng Anh, ví dụ: ganh đua" style="flex:1;min-width:180px;max-width:380px" autocomplete="off" aria-label="Tra từ"><button class="btn sm" data-act="lk" data-id="${id}">Tra</button></div><div id="lkres-${id}">${st.html}</div></div>`; };
ACT.lk = async el => {
  const id = el.dataset.id, inp = $('#lk-' + id), box = $('#lkres-' + id); if (!inp || !box) return;
  const q = inp.value; ui.lk[id] = { q, html: '' }; await lookupInto(box, q); if (ui.lk[id] && ui.lk[id].q === q) ui.lk[id].html = box.innerHTML.replace(/Đang tra online…/, '');
};
document.addEventListener('keydown', e => { const id = e.target.dataset && e.target.dataset.lk; if (e.key === 'Enter' && id) { e.preventDefault(); ACT.lk({ dataset: { id } }); } });

/* ---------- Nghe chép: nghe từng câu, gõ lại ---------- */
let _pool = null;
function sentPool() {
  if (_pool && _pool.n === S.topics.length) return _pool.set; const set = new Set(), add = e => { if (e) set.add(nzs(String(e))); };
  S.topics.forEach(tp => { tp.sentences.forEach(q => { (q.en || []).forEach(add); (q.alts || []).forEach(a => (Array.isArray(a.en) ? a.en : [a.en]).forEach(add)); }); tp.words.forEach(w => add(w.ex)); });
  _pool = { n: S.topics.length, set }; return set;
}
const dcFilter = lines => { const P = sentPool(), all = lines.map((l, oi) => Object.assign({}, l, { oi })), keep = all.filter(l => !P.has(nzs(l.en))); return { lines: keep, cut: all.length - keep.length }; };
const LVL = { A: 'A1–A2', B: 'B1–B2', C: 'C1–C2' }, LVO = { A: 0, B: 1, C: 2 };
const lvScore = lines => { const ws = lines.join(' ').split(/\s+/).filter(Boolean), aw = ws.length / Math.max(1, lines.length), lw = ws.filter(w => w.replace(/[^A-Za-z]/g, '').length >= 8).length / Math.max(1, ws.length); return aw * 0.6 + lw * 40; };
const lvPick = (x, lines) => { const m = String(x.level || '').toUpperCase().match(/[ABC]/), sc = lvScore(lines); return { lv: m ? m[0] : (sc < 10 ? 'A' : sc < 15 ? 'B' : 'C'), sc }; };
/* danh sách đoạn chép chính tả, lọc theo band, xếp từ dễ đến khó (A, B, C) */
function dcPassList() {
  const band = ui.dc.band || 'all', out = [];
  pasTopics ? S.topics.filter(pasTopics).forEach(tp => tp.passages.forEach((p, pi) => { const r = lvPick(p, p.lines.map(l => l.en)); if (band === 'all' || r.lv === band) out.push({ tp, pi, p, lv: r.lv, sc: r.sc }); })) : 0;
  return out.sort((a, b) => LVO[a.lv] - LVO[b.lv] || a.sc - b.sc);
}
function dcArtList() {
  const band = ui.dc.band || 'all';
  return S.articles.map(a => { const r = lvPick(a, artSents(a).map(x => x.en)); return { a, lv: r.lv, sc: r.sc }; }).filter(x => band === 'all' || x.lv === band).sort((a, b) => LVO[a.lv] - LVO[b.lv] || a.sc - b.sc);
}
function dcSrc() {
  const D = ui.dc;
  if (D.src === 'a') { const lst = dcArtList(); if (!lst.length) return null; const cur = lst.find(x => x.a.id === D.aid) || lst[0], a = cur.a; D.aid = a.id; const f = dcFilter(artSents(a).map(x => ({ en: x.en, vi: x.vi || '', ipa: '' }))); return { key: 'a|' + a.id, title: a.title, lines: f.lines, cut: f.cut, tp: null, lv: cur.lv, alist: lst }; }
  const lst = dcPassList(); if (!lst.length) return null; const cur = lst.find(x => x.tp.id === ui.tid && x.pi === D.pi) || lst[0];
  ui.tid = cur.tp.id; D.pi = cur.pi; const f = dcFilter(cur.p.lines); return { key: 'p|' + cur.tp.id + '|' + cur.pi, title: cur.p.title, lines: f.lines, cut: f.cut, tp: cur.tp, lv: cur.lv, plist: lst };
}
const dcMask = (en, lv) => en.split(/\s+/).map(w => w.replace(/[A-Za-z0-9]/g, (ch, i) => i < lv - 1 ? ch : '•')).join(' ');
const dcBest = (src, i) => S.dict[src.key + '|' + src.lines[i].oi];
VIEWS.dict = () => {
  const D = ui.dc, src = dcSrc(), head = '<h1>Chép chính tả</h1><p class="muted" style="margin-top:0">Nghe từng câu rồi gõ lại đúng những gì bạn nghe được. Không hiện chữ trước, chỉ gợi ý khi bạn cần. Đây là cách luyện tai và chính tả hiệu quả nhất.</p>';
  const bandTabs = '<div class="bt" style="margin:0">' + [['all', 'Tất cả'], ['A', 'A1–A2'], ['B', 'B1–B2'], ['C', 'C1–C2']].map(t => `<button class="${(D.band || 'all') === t[0] ? 'on' : ''}" data-act="dcBand" data-b="${t[0]}">${t[1]}</button>`).join('') + '</div>';
  const srcSel = `<select data-chg="dsrc" aria-label="Nguồn"><option value="p" ${D.src === 'p' ? 'selected' : ''}>Đoạn văn trong chủ đề</option><option value="a" ${D.src === 'a' ? 'selected' : ''}>Bài báo</option></select>${bandTabs}`;
  if (!src) return head + `<div class="panel"><div class="row">${srcSel}</div></div>` + empty(D.src === 'a' ? 'Chưa có bài báo. Hãy nhập gói bài báo hoặc dán bài ở mục Đọc báo.' : 'Chưa có đoạn văn nào để nghe chép.');
  if (!src.lines.length) return head + `<div class="panel"><div class="row">${srcSel}</div></div>` + empty('Mọi câu của đoạn này đã xuất hiện ở phần Đặt câu nên được loại khỏi Nghe chép. Hãy chọn đoạn hoặc bài khác.');
  D.i = Math.min(D.i, src.lines.length - 1); const l = src.lines[D.i], n = src.lines.length;
  const sel2 = D.src === 'a' ? `<select data-chg="daid" aria-label="Bài báo">${src.alist.map(x => `<option value="${esc(x.a.id)}" ${x.a.id === D.aid ? 'selected' : ''}>${LVL[x.lv]} · ${esc(x.a.title)}</option>`).join('')}</select>` : `<select data-chg="dpk" aria-label="Đoạn">${src.plist.map(x => `<option value="${esc(x.tp.id)}|${x.pi}" ${x.tp.id === ui.tid && x.pi === D.pi ? 'selected' : ''}>${LVL[x.lv]} · ${esc(x.p.title)}${x.tp.words.length || x.tp.sentences.length ? ' — ' + esc(x.tp.name) : ''}</option>`).join('')}</select>`;
  const scores = src.lines.map((_, i) => dcBest(src, i)), done = scores.filter(x => x != null), avg = done.length ? Math.round(done.reduce((a, b) => a + b, 0) / done.length) : 0;
  const top = `<div class="panel"><div class="row">${srcSel}${sel2}<span class="sp"></span><span class="chip">${LVL[src.lv]}</span><span class="chip t">${done.length}/${n} câu đã chép</span>${src.cut ? `<span class="chip" title="Các câu này đã có trong phần Đặt câu">đã loại ${src.cut} câu trùng</span>` : ''}${done.length ? `<span class="chip">TB ${avg}%</span>` : ''}</div></div>`;
  if (D.done) return head + top + `<div class="panel" style="text-align:center"><div class="score">${avg}%</div><h2 style="margin-top:12px">Hoàn thành “${esc(src.title)}”</h2><p class="muted">Điểm trung bình ${avg}% trên ${done.length}/${n} câu. ${avg >= 85 ? 'Tai nghe rất tốt!' : avg >= 60 ? 'Khá ổn, luyện lại các câu điểm thấp nhé.' : 'Nghe chậm hơn và dùng gợi ý, đừng vội.'}</p><div class="row" style="justify-content:center"><button class="btn pri" data-act="dcRestart">↻ Làm lại từ câu 1</button></div></div>`;
  const list = src.lines.map((x, i) => { const b = scores[i]; return `<div class="sline ${i === D.i ? 'on' : ''}" data-act="dcPick" data-i="${i}" tabindex="0" role="button"><b>${i + 1}</b><span style="flex:1" class="en-t ${b == null ? 'muted' : ''}">${b == null ? '••• chưa chép •••' : esc(x.en)}</span>${b != null ? `<span class="chip ${b >= 80 ? 't' : b >= 50 ? 'y' : 'r'}">${b}%</span>` : ''}</div>`; }).join('');
  let res = '';
  if (D.res) { const r = D.res; res = `<div class="res ${r.score >= 80 ? 'yes' : r.score >= 50 ? 'near' : 'no'}"><div class="row"><span class="score">${r.score}%</span><div><b>${r.score === 100 ? 'Chính xác hoàn toàn!' : r.score >= 80 ? 'Rất tốt, gần đúng hết' : r.score >= 50 ? 'Khá, còn sót vài từ' : 'Cần nghe lại kỹ hơn'}</b><br><span class="small muted">Không phân biệt hoa thường và dấu câu.</span></div></div>${r.ops ? `<p style="margin:10px 0 0">${diffHtml(r.ops)}</p><p class="small muted" style="margin:6px 0 0">Từ <span class="miss">xanh</span> là từ bạn thiếu hoặc gõ sai, <del class="extra">gạch đỏ</del> là từ thừa.</p>` : ''}<p style="margin:10px 0 0"><b>Câu đúng:</b> <span style="font-size:18px">${esc(l.en)}</span> ${spk(l.en)}</p>${l.ipa ? `<div class="ipa">/${esc(l.ipa)}/</div>` : ''}${l.vi ? `<p class="muted" style="margin:6px 0 0">${esc(l.vi)}</p>` : ''}</div>`; }
  const hintTxt = D.hint && !D.res ? `<div class="dline"><div class="small muted">💡 Gợi ý cấp ${D.hint}/3 (${D.hint === 1 ? 'số từ và độ dài' : D.hint === 2 ? 'chữ cái đầu mỗi từ' : '2 chữ cái đầu mỗi từ'})</div><div class="dtext">${esc(dcMask(l.en, D.hint))}</div></div>` : '';
  return head + top + `<div class="grid g2" style="align-items:start"><div class="panel" style="padding:8px;max-height:560px;overflow:auto">${list}</div>
  <div class="panel"><div class="ctype">Câu ${D.i + 1}/${n}</div><div class="row"><button class="btn pri" data-act="dcSay" data-r="1">🔊 Nghe</button><button class="btn" data-act="dcSay" data-r="0.6">🐢 Nghe chậm</button>${D.res ? '' : `<button class="btn warn" data-act="dcHint" ${D.hint >= 3 ? 'disabled' : ''}>💡 Gợi ý</button>`}</div>${hintTxt}
  <textarea id="dans" rows="3" style="margin-top:12px" placeholder="Gõ lại câu bạn vừa nghe…" ${D.res ? 'disabled' : ''} aria-label="Câu bạn nghe được" autocomplete="off" spellcheck="false">${esc(D.val || '')}</textarea>
  <div class="row" style="margin-top:10px">${D.res ? `<button class="btn pri" data-act="dcNext">${D.i < n - 1 ? 'Câu tiếp ▶ (Enter)' : 'Hoàn thành ✔'}</button><button class="btn" data-act="dcRetry">↻ Chép lại câu này</button>` : '<button class="btn pri" data-act="dcCheck">Kiểm tra (Enter)</button><button class="btn" data-act="dcGive">Bỏ qua, xem đáp án</button>'}</div>${res}</div></div>`;
};
function dcCheck(giveUp) {
  const D = ui.dc, src = dcSrc(), l = src.lines[D.i], val = giveUp ? '' : (($('#dans') || {}).value || ''); D.val = val;
  if (!giveUp && !val.trim()) return toast('Hãy gõ câu bạn nghe được trước, hoặc bấm "Bỏ qua, xem đáp án".');
  const r = judgeSentence(val, { en: [l.en], uses: [] }), score = giveUp ? 0 : r.v === 'yes' ? 100 : Math.round(r.ratio * 100);
  D.res = { score, ops: giveUp ? null : r.ops, gave: giveUp };
  const k = src.key + '|' + l.oi; if (S.dict[k] == null || score > S.dict[k]) S.dict[k] = score;
  const d = dayRec(); d.dictSum = (d.dictSum || 0) + score; d.dictN = (d.dictN || 0) + 1; bump('dict'); render();
}
Object.assign(ACT, {
  dcSay: el => { const src = dcSrc(); speak(src.lines[ui.dc.i].en, +el.dataset.r); },
  dcHint: () => { const D = ui.dc; D.hint = Math.min(3, D.hint + 1); ui.noFocus = true; const v = ($('#dans') || {}).value; D.val = v || ''; render(); ui.noFocus = false; const t = $('#dans'); if (t) t.focus(); },
  dcCheck: () => dcCheck(false), dcGive: () => dcCheck(true),
  dcRetry: () => { const D = ui.dc; D.res = null; D.val = ''; render(); ACT.dcSay({ dataset: { r: 1 } }); },
  dcNext: () => { const D = ui.dc, src = dcSrc(); if (D.i >= src.lines.length - 1) { D.done = true; D.res = null; render(); window.scrollTo(0, 0); return; } D.i++; D.res = null; D.val = ''; D.hint = 0; render(); speak(src.lines[D.i].en, 1); },
  dcPick: el => { const D = ui.dc; D.i = +el.dataset.i; D.res = null; D.val = ''; D.hint = 0; D.done = false; render(); ACT.dcSay({ dataset: { r: 1 } }); },
  dcRestart: () => { const D = ui.dc; D.i = 0; D.res = null; D.val = ''; D.hint = 0; D.done = false; render(); ACT.dcSay({ dataset: { r: 1 } }); },
});
document.addEventListener('keydown', e => { if (ui.view === 'dict' && e.target.id === 'dans' && e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); if (!ui.dc.res) dcCheck(false); } else if (ui.view === 'dict' && ui.dc.res && !ui.dc.done && e.key === 'Enter' && !(e.target.tagName === 'BUTTON' || e.target.tagName === 'SELECT' || e.target.tagName === 'INPUT')) { e.preventDefault(); ACT.dcNext(); } });
document.addEventListener('change', e => {
  const k = e.target.dataset && e.target.dataset.chg, D = ui.dc, reset = () => { D.i = 0; D.res = null; D.val = ''; D.hint = 0; D.done = false; };
  if (k === 'dsrc') { D.src = e.target.value; reset(); render(); } else if (k === 'daid') { D.aid = e.target.value; reset(); render(); } else if (k === 'dpi') { D.pi = +e.target.value; reset(); render(); }
  else if (k === 'goal') { S.settings.goalDays = Math.min(7, Math.max(1, +e.target.value || 5)); save(); render(); }
});

/* ---------- Nhật ký: Hôm nay bạn thế nào? ---------- */
const MOODS = [['great', '😄', 'Tuyệt vời'], ['good', '🙂', 'Ổn'], ['meh', '😐', 'Bình thường'], ['tired', '😴', 'Mệt'], ['worry', '😟', 'Lo lắng'], ['sad', '😢', 'Buồn']];
const moodIc = k => (MOODS.find(m => m[0] === k) || [0, '📝'])[1];
const STARTERS = ['Today I feel … because …', 'The best part of my day was …', 'Today I learned that …', 'At work, I …', 'Tomorrow I want to …', 'Something that made me smile today was …', 'I am a little worried about … because …'];
const hashS = s => { let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return h; };
const allVocab = () => { const seen = new Set(), out = []; S.topics.forEach(t => t.words.forEach(w => { const k = w.w.toLowerCase(); if (!seen.has(k)) { seen.add(k); out.push(w); } })); return out; };
const dailyWords = () => allVocab().map(w => [hashS(today() + w.w), w]).sort((a, b) => a[0] - b[0]).slice(0, 3).map(x => x[1]);
const usedVocab = text => { const x = text.toLowerCase(); return allVocab().filter(w => new RegExp('\\b' + reEsc(w.w.toLowerCase()) + '(s|es|ed|d|ing)?\\b').test(x)); };
const wc = t => (t.match(/[A-Za-z]+(?:['’-][A-Za-z]+)*/g) || []).length;
function quickCheck(t) {
  const out = [];
  if (/(^|[\s(])i([\s,.!?]|$)/.test(t)) out.push('Chữ “I” (tôi) luôn viết hoa.');
  if (/\b(dont|cant|im|ive|didnt|doesnt|isnt|wasnt|wont|couldnt|shouldnt)\b/i.test(t)) out.push('Thiếu dấu nháy: don’t, can’t, I’m, I’ve, didn’t…');
  if (/\b(\w+)\s+\1\b/i.test(t.replace(/\b(had|that)\s+\1\b/gi, ''))) out.push('Có từ bị lặp liền nhau (ví dụ “the the”).');
  if (/\b(he|she|it)\s+(don't|do|have)\b/i.test(t)) out.push('Với he/she/it: dùng doesn’t / does / has.');
  if (/\b(i|you|we|they)\s+(doesn't|does|has)\b/i.test(t)) out.push('Với I/you/we/they: dùng don’t / do / have.');
  const ss = t.split(/(?<=[.!?])\s+|\n+/).map(x => x.trim()).filter(Boolean);
  if (ss.some(x => /^[a-z]/.test(x))) out.push('Đầu câu phải viết hoa.');
  if (t.trim() && !/[.!?…"”]$/.test(t.trim())) out.push('Cuối câu cuối cùng chưa có dấu chấm.');
  return out;
}
function jRender() {
  const t = ($('#jtx') || {}).value || '', n = wc(t), used = usedVocab(t), qc = quickCheck(t), box = $('#jlive'); if (!box) return;
  ui.jr.text = t; box.innerHTML = `<div class="row small"><span class="chip">${n} từ</span><span class="chip t">${used.length} từ vựng đã dùng</span></div>${used.length ? `<div style="margin:4px 0">${used.map(w => `<span class="chip t">${esc(w.w)}</span>`).join('')}</div>` : ''}${qc.length ? `<div class="msg warn" style="margin:8px 0 0"><b>Kiểm tra nhanh:</b><ul>${qc.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>` : (n > 3 ? '<p class="small" style="color:var(--go);margin:6px 0 0">✔ Chưa phát hiện lỗi cơ bản. Muốn kiểm tra kỹ hơn, bấm “Nhờ Claude sửa”.</p>' : '')}`;
}
function jStreak() { let n = 0, d = today(); if (!S.journal[d]) d = addDays(d, -1); while (S.journal[d]) { n++; d = addDays(d, -1); } return n; }
VIEWS.journal = () => {
  const J = ui.jr; if (!J.init) { J.date = today(); const e = S.journal[J.date]; J.mood = e ? e.mood : ''; J.text = e ? e.text : ''; J.init = true; }
  const isToday = J.date === today(), dw = dailyWords(), st = STARTERS[hashS(J.date) % STARTERS.length], js = jStreak();
  const hist = Object.keys(S.journal).sort().reverse().slice(0, 12).map(d => { const e = S.journal[d], open = ui.jr.open === d; return `<div class="hist"><div class="row"><b>${moodIc(e.mood)} ${d.split('-').reverse().join('/')}</b><span class="chip">${e.words} từ</span>${e.used && e.used.length ? `<span class="chip t">${e.used.length} từ vựng</span>` : ''}<span class="sp"></span><button class="btn sm" data-act="jOpen" data-d="${d}">${open ? 'Thu gọn' : 'Xem'}</button><button class="btn sm" data-act="jEdit" data-d="${d}">Sửa</button><button class="btn sm bad" data-act="jDel" data-d="${d}">Xoá</button></div><p class="ht ${open ? '' : 'muted'}">${open ? esc(e.text) + ' ' + spk(e.text) : esc(e.text.length > 140 ? e.text.slice(0, 140) + '…' : e.text)}</p></div>`; }).join('');
  return `<h1>Hôm nay bạn thế nào?</h1><p class="muted" style="margin-top:0">${isToday ? greet() + ', Nguyên! ' : 'Đang sửa nhật ký ngày ' + J.date.split('-').reverse().join('/') + '. '}Viết vài câu tiếng Anh về ngày của bạn. Viết sai cũng không sao, quan trọng là viết đều mỗi ngày.${js ? ` <span class="chip y">🔥 ${js} ngày viết liên tiếp</span>` : ''}</p>
  <div class="panel"><h3>Bạn cảm thấy thế nào?</h3><div class="mood">${MOODS.map(m => `<button class="${J.mood === m[0] ? 'on' : ''}" data-act="jMood" data-m="${m[0]}"><span>${m[1]}</span>${m[2]}</button>`).join('')}</div></div>
  <div class="panel"><div class="row" style="margin-bottom:8px"><h3 style="margin:0">Viết bằng tiếng Anh</h3><span class="sp"></span><button class="btn sm" data-act="jStart" data-s="${esc(st)}">✨ Gợi ý mở đầu</button></div>
  ${dw.length ? `<p class="small" style="margin:0 0 8px">Thử dùng từ hôm nay (bấm để chèn): ${dw.map(w => `<span class="chip y" data-act="jIns" data-w="${esc(w.w)}" style="cursor:pointer" title="${esc(w.vi)}">＋ ${esc(w.w)}</span>`).join('')}</p>` : ''}
  <textarea id="jtx" rows="8" placeholder="Today I feel … Hôm nay mình thấy … (viết bằng tiếng Anh)" aria-label="Nhật ký">${esc(J.text)}</textarea><div id="jlive" style="margin-top:8px"></div>
  <div class="row" style="margin-top:12px"><button class="btn go" data-act="jSave">💾 Lưu nhật ký</button><button class="btn" data-act="jClaude">📋 Nhờ Claude sửa</button><button class="btn" data-act="jSay">🔊 Nghe lại</button>${isToday ? '' : '<button class="btn" data-act="jToday">Về hôm nay</button>'}</div></div>
  <div class="panel">${lkBox('j')}</div>
  <div class="panel"><h3>Nhật ký đã viết</h3>${hist || '<p class="empty">Chưa có bài nào. Hãy viết bài đầu tiên nhé!</p>'}</div>`;
};
Object.assign(ACT, {
  jMood: el => { ui.jr.text = ($('#jtx') || {}).value || ui.jr.text; ui.jr.mood = el.dataset.m; ui.noFocus = true; render(); ui.noFocus = false; jRender(); },
  jStart: el => { const t = $('#jtx'); if (!t) return; t.value = (t.value ? t.value.replace(/\s*$/, '\n') : '') + el.dataset.s.replace(/…/g, '...') + ' '; t.focus(); jRender(); },
  jIns: el => { const t = $('#jtx'); if (!t) return; t.value += (t.value && !/\s$/.test(t.value) ? ' ' : '') + el.dataset.w + ' '; t.focus(); jRender(); },
  jSave: () => {
    const J = ui.jr, text = (($('#jtx') || {}).value || '').trim(); if (!text) return toast('Bạn chưa viết gì. Thử bấm “Gợi ý mở đầu” nhé.');
    const isNew = !S.journal[J.date]; S.journal[J.date] = { mood: J.mood, text, words: wc(text), used: usedVocab(text).map(w => w.w), ts: Date.now() };
    if (isNew && J.date === today()) bump('journal'); else save(); J.text = text; toast('Đã lưu nhật ký. Làm tốt lắm!'); ui.noFocus = true; render(); ui.noFocus = false; jRender();
  },
  jOpen: el => { ui.jr.open = ui.jr.open === el.dataset.d ? null : el.dataset.d; ui.jr.text = ($('#jtx') || {}).value || ui.jr.text; ui.noFocus = true; render(); ui.noFocus = false; jRender(); },
  jEdit: el => { const e = S.journal[el.dataset.d]; Object.assign(ui.jr, { date: el.dataset.d, mood: e.mood, text: e.text, init: true }); render(); window.scrollTo(0, 0); },
  jToday: () => { ui.jr.init = false; render(); },
  jDel: el => { if (confirm('Xoá bài nhật ký ngày ' + el.dataset.d + '?')) { delete S.journal[el.dataset.d]; save(); ui.jr.init = false; render(); } },
  jSay: () => { const t = ($('#jtx') || {}).value.trim(); if (t) speak(t); },
  jClaude: async () => {
    const t = ($('#jtx') || {}).value.trim(); if (!t) return toast('Hãy viết nhật ký trước.');
    const p = `Hãy sửa nhật ký tiếng Anh dưới đây của mình (trình độ đang học, mình là người Việt). Yêu cầu: 1) đưa bản đã sửa hoàn chỉnh; 2) liệt kê từng lỗi bằng tiếng Việt, giải thích ngắn gọn vì sao sai; 3) gợi ý 3 cách diễn đạt tự nhiên hơn; 4) chấm điểm trên 10.\n\n"""\n${t}\n"""`;
    try { await navigator.clipboard.writeText(p); } catch (e) { const a = document.createElement('textarea'); a.value = p; document.body.appendChild(a); a.select(); document.execCommand('copy'); a.remove(); } toast('Đã sao chép. Dán vào Claude để được sửa chi tiết.');
  },
});
document.addEventListener('input', e => { if (e.target.id === 'jtx') jRender(); });

/* ---------- Báo cáo tuần ---------- */
const DOW = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];
const weekStart = off => { const d = new Date(today() + 'T00:00:00'); return addDays(today(), -((d.getDay() + 6) % 7) + off * 7); };
function weekData(off) {
  const st = weekStart(off), days = DOW.map((nm, i) => { const d = addDays(st, i), r = S.day[d] || {}; return { d, nm, rev: r.reviews || 0, sent: r.sent || 0, sh: r.shadow || 0, dc: r.dict || 0, jn: S.journal[d] ? 1 : 0, tot: S.log[d] || 0, future: d > today(), now: d === today() }; });
  const sum = k => days.reduce((a, x) => a + x[k], 0), R = d => S.day[d.d] || {}, sr = k => days.reduce((a, x) => a + (R(x)[k] || 0), 0);
  const ok = sr('ok'), hard = sr('hard'), miss = sr('miss'), dN = sr('dictN');
  return { st, end: addDays(st, 6), days, rev: sum('rev'), sent: sum('sent'), sh: sum('sh'), dc: sum('dc'), jn: sum('jn'), tot: sum('tot'), active: days.filter(x => x.tot > 0).length, ok, hard, miss, acc: ok + hard + miss ? Math.round(100 * ok / (ok + hard + miss)) : null, newW: sr('new') + sr('sentNew'), dAvg: dN ? Math.round(sr('dictSum') / dN) : null, jWords: days.reduce((a, x) => a + (S.journal[x.d] ? S.journal[x.d].words : 0), 0) };
}
const delta = (a, b, suf = '') => { if (b == null || a == null) return ''; const d = a - b; return d === 0 ? '' : `<span class="dl ${d > 0 ? 'up' : 'dn'}">${d > 0 ? '▲' : '▼'} ${Math.abs(d)}${suf}</span>`; };
const dmy = d => d.slice(8) + '/' + d.slice(5, 7);
function insights(w, p, off) {
  const g = S.settings.goalDays, out = [], add = (e, t) => out.push(`<div class="insight"><span class="ie">${e}</span><div>${t}</div></div>`);
  if (!w.tot) { add('🌱', off === 0 ? 'Tuần này bạn chưa học buổi nào. Chỉ cần <b>10 phút</b> hôm nay là chuỗi ngày bắt đầu rồi!' : 'Tuần này bạn không có hoạt động nào.'); return out; }
  add(w.active >= g ? '🎯' : '📅', w.active >= g ? `Đạt mục tiêu: học <b>${w.active}/${g}</b> ngày trong tuần. Giữ nhịp này nhé!` : `Bạn đã học <b>${w.active}/${g}</b> ngày${off === 0 ? `, còn cần thêm <b>${g - w.active}</b> ngày để đạt mục tiêu` : ''}.`);
  if (p.tot) add(w.tot >= p.tot ? '📈' : '📉', `Tổng hoạt động <b>${w.tot}</b> so với <b>${p.tot}</b> tuần trước (${w.tot >= p.tot ? 'tăng' : 'giảm'} ${Math.abs(w.tot - p.tot)}).`);
  if (w.acc != null) add(w.acc >= 80 ? '🧠' : w.acc >= 60 ? '💪' : '⚠️', w.acc >= 80 ? `Ghi nhớ rất tốt: đúng <b>${w.acc}%</b> các lượt ôn.` : w.acc >= 60 ? `Độ chính xác <b>${w.acc}%</b>. Còn quên khá nhiều, hãy đọc lại ví dụ của các từ hay sai.` : `Độ chính xác chỉ <b>${w.acc}%</b>. Giảm số từ mới mỗi ngày (Cài đặt) để ôn kỹ hơn.`);
  if (!w.dc) add('🎧', 'Chưa có buổi <b>Nghe chép</b> nào. Mỗi ngày 5 câu sẽ cải thiện tai nghe rất nhanh.'); else if (w.dAvg != null) add('🎧', `Nghe chép: điểm trung bình <b>${w.dAvg}%</b> qua ${w.dc} câu.`);
  if (!w.jn) add('📔', 'Tuần này chưa viết <b>nhật ký</b>. Chỉ 3 câu “Hôm nay bạn thế nào?” là đủ.'); else add('📔', `Đã viết <b>${w.jn}</b> bài nhật ký, tổng <b>${w.jWords}</b> từ tiếng Anh.`);
  const best = [...w.days].sort((a, b) => b.tot - a.tot)[0]; if (best.tot) add('⭐', `Ngày học tốt nhất: <b>${best.nm} ${dmy(best.d)}</b> với ${best.tot} hoạt động.`);
  if (off === 0 && streak() >= 3) add('🔥', `Chuỗi học hiện tại: <b>${streak()}</b> ngày liên tiếp.`);
  return out;
}
VIEWS.report = () => {
  const off = ui.rp.off, w = weekData(off), p = weekData(off - 1), max = Math.max(1, ...w.days.map(x => x.rev + x.sent + x.sh + x.dc + x.jn));
  const cols = w.days.map(x => { const t = x.rev + x.sent + x.sh + x.dc + x.jn, H = 130, h = v => Math.round(H * v / max); return `<div class="col ${x.now ? 'today' : ''}" title="${x.nm} ${dmy(x.d)}: ${t} hoạt động"><em>${t || ''}</em><div class="stack" style="height:${t ? Math.max(6, h(t)) : 4}px">${[['c1', x.rev], ['c2', x.sent], ['c3', x.sh], ['c4', x.dc], ['c5', x.jn]].map(([c, v]) => v ? `<i class="${c}" style="height:${100 * v / t}%"></i>` : '').join('')}</div><span>${x.nm}</span></div>`; }).join('');
  const words = allVocab(), grp = [[0, 0, '#cbd5e1', 'Mới / chưa học'], [1, 3, '#f59e0b', 'Mới nhớ (1–10 phút)'], [4, 5, '#38bdf8', 'Nhớ (1–3 ngày)'], [6, 7, '#10b981', 'Nhớ dài hạn (7 ngày+)']];
  const bx = x => (x.srs && x.srs.r ? x.srs.r.b : 0), cnt = grp.map(g => words.filter(x => bx(x) >= g[0] && bx(x) <= g[1]).length), tot = words.length || 1; let acc = 0;
  const conic = tot && words.length ? cnt.map((c, i) => { const a = acc, b = acc += 100 * c / tot; return `${grp[i][2]} ${a}% ${b}%`; }).join(',') : '#e5e7eb 0 100%';
  const leech = words.map(x => [Math.max(0, ...Object.values(x.srs || {}).map(s => s.lapses || 0)), x]).filter(a => a[0] >= 3).sort((a, b) => b[0] - a[0]).slice(0, 10);
  const trows = S.topics.map(t => { const n = t.words.length, m = t.words.filter(x => bx(x) >= 6).length, pc = n ? Math.round(100 * m / n) : 0; return `<tr><td><b>${esc(t.name)}</b></td><td>${n}</td><td style="min-width:140px"><div class="bar"><i style="width:${pc}%"></i></div></td><td>${pc}%</td></tr>`; }).join('');
  const mood = Object.keys(S.journal).filter(d => d >= w.st && d <= w.end).map(d => moodIc(S.journal[d].mood)).join(' ');
  return `<h1>Báo cáo tuần</h1><div class="row" style="margin-bottom:16px"><button class="btn sm" data-act="rpPrev">◀ Tuần trước</button><b>${dmy(w.st)} – ${dmy(w.end)}${off === 0 ? ' (tuần này)' : ''}</b><button class="btn sm" data-act="rpNext" ${off >= 0 ? 'disabled' : ''}>Tuần sau ▶</button><span class="sp"></span><label class="small" for="goal">Mục tiêu</label><input id="goal" type="number" min="1" max="7" value="${S.settings.goalDays}" data-chg="goal" style="width:64px"><span class="small muted">ngày/tuần</span><button class="btn sm" data-act="rpCopy">📋 Sao chép báo cáo</button></div>
  <div class="grid g4" style="margin-bottom:18px"><div class="stat"><b>${w.tot}</b><span>hoạt động ${delta(w.tot, p.tot)}</span></div><div class="stat"><b>${w.active}/${S.settings.goalDays}</b><span>ngày đã học ${delta(w.active, p.active)}</span></div><div class="stat"><b>${w.acc == null ? '–' : w.acc + '%'}</b><span>độ chính xác ${delta(w.acc, p.acc, '%')}</span></div><div class="stat"><b>${w.newW}</b><span>mục mới học ${delta(w.newW, p.newW)}</span></div></div>
  <div class="panel"><h2>Hoạt động theo ngày</h2><div class="chart">${cols}</div><div class="legend"><span><i class="c1"></i>Thẻ ${w.rev}</span><span><i class="c2"></i>Đặt câu ${w.sent}</span><span><i class="c3"></i>Shadowing ${w.sh}</span><span><i class="c4"></i>Nghe chép ${w.dc}</span><span><i class="c5"></i>Nhật ký ${w.jn}</span></div>${mood ? `<p class="small muted" style="margin:12px 0 0">Tâm trạng trong tuần: <span style="font-size:20px">${mood}</span></p>` : ''}</div>
  <div class="panel"><h2>Nhận xét của tuần</h2>${insights(w, p, off).join('')}</div>
  <div class="grid g2" style="align-items:start"><div class="panel"><h2>Mức độ nhớ từ vựng</h2>${words.length ? `<div class="row" style="gap:20px;align-items:center"><div class="donut" style="background:conic-gradient(${conic})"><div><b>${words.length}</b><small>từ</small></div></div><div class="legend" style="flex-direction:column;gap:6px;margin:0">${grp.map((g, i) => `<span><i style="background:${g[2]}"></i>${g[3]}: <b>${cnt[i]}</b></span>`).join('')}</div></div>` : '<p class="empty">Chưa có từ vựng.</p>'}</div>
  <div class="panel"><h2>Từ hay quên</h2>${leech.length ? leech.map(a => `<span class="chip r" title="Quên ${a[0]} lần">${esc(a[1].w)} · ${a[0]}</span>`).join('') + '<p class="small muted" style="margin:8px 0 0">Đọc lại ví dụ và đặt thêm câu với những từ này.</p>' : '<p class="muted">Chưa có từ nào bị quên nhiều lần. Tốt lắm!</p>'}</div></div>
  <div class="panel"><h2>Tiến độ theo chủ đề</h2>${trows ? `<table class="wl"><tr><th>Chủ đề</th><th>Số từ</th><th>Đã thuộc</th><th></th></tr>${trows}</table>` : '<p class="empty">Chưa có chủ đề.</p>'}</div>`;
};
function reportText(off) {
  const w = weekData(off), p = weekData(off - 1);
  return `BÁO CÁO TUẦN ${dmy(w.st)} – ${dmy(w.end)} (Nguyên ơi học đi)\n- Tổng hoạt động: ${w.tot} (tuần trước ${p.tot})\n- Ngày đã học: ${w.active}/${S.settings.goalDays}\n- Thẻ: ${w.rev} · Đặt câu: ${w.sent} · Shadowing: ${w.sh} · Nghe chép: ${w.dc}${w.dAvg != null ? ' (TB ' + w.dAvg + '%)' : ''} · Nhật ký: ${w.jn} bài (${w.jWords} từ)\n- Độ chính xác ôn tập: ${w.acc == null ? 'chưa có' : w.acc + '%'}\n- Mục mới học: ${w.newW}`;
}
Object.assign(ACT, {
  rpPrev: () => { ui.rp.off--; render(); }, rpNext: () => { ui.rp.off = Math.min(0, ui.rp.off + 1); render(); },
  rpCopy: async () => { const t = reportText(ui.rp.off); try { await navigator.clipboard.writeText(t); } catch (e) { const a = document.createElement('textarea'); a.value = t; document.body.appendChild(a); a.select(); document.execCommand('copy'); a.remove(); } toast('Đã sao chép báo cáo.'); },
});

/* ---------- Đọc báo theo cấp độ ---------- */
const lvOf = x => { const m = String(x.level || '').toUpperCase().match(/[ABC]/); return m ? m[0] : '?'; };
const LVT = [['all', 'Tất cả'], ['A', 'A1–A2'], ['B', 'B1–B2'], ['C', 'C1–C2']];
ACT.aLv = el => { ui.nw.lv = el.dataset.v; render(); };
const _newsView = VIEWS.news;
VIEWS.news = () => {
  const N = ui.nw; if (N.paste || N.id) return _newsView(); const lv = N.lv || 'all', keep = S.articles; let html = _newsView();
  const tabs = `<div class="row" style="margin:6px 0 10px">${LVT.map(t => `<button class="btn sm ${lv === t[0] ? 'pri' : ''}" data-act="aLv" data-v="${t[0]}">${t[1]}${t[0] === 'all' ? '' : ' (' + keep.filter(x => lvOf(x) === t[0]).length + ')'}</button>`).join('')}</div>`;
  if (lv !== 'all') { S.articles = keep.filter(x => lvOf(x) === lv); try { html = _newsView(); } finally { S.articles = keep; } }
  return html.replace('<div class="row"><button class="btn" data-act="aPaste">', tabs + '<div class="row"><button class="btn" data-act="aPaste">');
};

/* ---------- Điền form kiểu IELTS Listening (trong Nghe chép) ---------- */
ui.fm = { vals: {}, res: null };
function dcForm(src) {
  if (!src || !src.tp || D_NOFORM()) return ''; const p = src.tp.passages[ui.dc.pi]; if (!p || !p.form || !p.form.length) return '';
  const F = ui.fm, r = F.res;
  return `<div class="panel"><div class="row"><h2 style="margin:0">📝 Bài điền chỗ trống kiểu IELTS Listening</h2><span class="sp"></span><button class="btn pri" data-act="fmPlay">🔊 Nghe cả bài (1 lần)</button><button class="btn" data-act="fmPlay" data-r="0.75">🐢 Nghe chậm</button></div><p class="small muted">Nghe toàn bộ đoạn, rồi điền vào chỗ trống. Điền một đến ba từ hoặc số, đúng như nghe được. Không phân biệt hoa thường.</p>
  ${p.form.map((f, i) => { const ok = r ? r[i] : null; return `<div class="row" style="margin:6px 0"><span style="min-width:34px" class="chip">${i + 1}</span><span>${esc(f.q).replace('____', `</span><input type="text" data-fm="${i}" value="${esc(F.vals[i] || '')}" style="width:170px" ${r ? 'disabled' : ''} autocomplete="off" spellcheck="false" aria-label="Chỗ trống ${i + 1}"><span>`)}</span>${r ? (ok ? '<span class="chip t">✔ đúng</span>' : `<span class="chip r">✘ đáp án: ${esc(f.a)}</span>`) : ''}</div>`; }).join('')}
  <div class="row" style="margin-top:12px">${r ? `<span class="score" style="min-width:64px;height:64px;font-size:18px">${r.filter(Boolean).length}/${p.form.length}</span><button class="btn" data-act="fmReset">↻ Làm lại</button>` : '<button class="btn go" data-act="fmCheck">Chấm bài</button>'}</div></div>`;
}
const D_NOFORM = () => ui.dc.src !== 'p';
Object.assign(ACT, {
  fmPlay: el => { const src = dcSrc(), p = src.tp.passages[ui.dc.pi]; speak(p.lines.map(l => l.en).join(' '), +(el.dataset.r || 1)); },
  fmReset: () => { ui.fm = { vals: {}, res: null }; render(); },
  fmCheck: () => {
    const src = dcSrc(), p = src.tp.passages[ui.dc.pi]; document.querySelectorAll('[data-fm]').forEach(i => { ui.fm.vals[+i.dataset.fm] = i.value; });
    ui.fm.res = p.form.map((f, i) => nzs(ui.fm.vals[i] || '') === nzs(f.a) || (f.alt || []).some(a => nzs(a) === nzs(ui.fm.vals[i] || ''))); const sc = Math.round(100 * ui.fm.res.filter(Boolean).length / p.form.length);
    S.dict['f|' + src.key] = Math.max(S.dict['f|' + src.key] || 0, sc); const d = dayRec(); d.dictSum = (d.dictSum || 0) + sc; d.dictN = (d.dictN || 0) + 1; bump('dict'); render();
  },
});
ACT.dcBand = el => { stopSpeak(); Object.assign(ui.dc, { band: el.dataset.b, i: 0, res: null, val: '', hint: 0, done: false }); ui.fm = { vals: {}, res: null }; render(); };
document.addEventListener('change', e => { if (!(e.target.dataset && e.target.dataset.chg === 'dpk')) return; const [tid, pi] = e.target.value.split('|'); ui.tid = tid; Object.assign(ui.dc, { pi: +pi, i: 0, res: null, val: '', hint: 0, done: false }); ui.fm = { vals: {}, res: null }; render(); });
const _dictView = VIEWS.dict; VIEWS.dict = () => { const h = _dictView(), src = dcSrc(); return h + dcForm(src); };
const _dcReset = ACT.dcRestart; document.addEventListener('change', e => { const k = e.target.dataset && e.target.dataset.chg; if (k === 'dpi' || k === 'tsel') ui.fm = { vals: {}, res: null }; });
document.addEventListener('input', e => { if (e.target.dataset && e.target.dataset.fm != null) ui.fm.vals[+e.target.dataset.fm] = e.target.value; });

/* ---------- Writing kiểu IELTS (band 4.0) ---------- */
ui.wt = { id: '', filter: 'all', tab: 'tips', t0: 0, text: '', sub: null };
const wtWords = t => (String(t).match(/[A-Za-z]+(?:['’-][A-Za-z]+)*/g) || []).length;
const LINKERS = ['and', 'but', 'because', 'so', 'also', 'however', 'first', 'firstly', 'second', 'secondly', 'finally', 'in conclusion', 'for example', 'for instance', 'in addition', 'on the other hand', 'although', 'then', 'after that', 'to sum up', 'in my opinion', 'i think', 'overall', 'while', 'whereas', 'next'];
function chartSvg(c) {
  if (!c) return ''; const W = 420, H = 220, L = 38, B = 36, T = 16, R = 8, max = Math.max(...c.series.flatMap(s => s.values)) * 1.15, step = Math.pow(10, Math.floor(Math.log10(max))), top = Math.ceil(max / step) * step;
  const cols = ['#3b82f6', '#f59e0b', '#10b981', '#ec4899'], n = c.labels.length, gw = (W - L - R) / n, bw = Math.min(26, (gw - 8) / c.series.length);
  const y = v => T + (H - T - B) * (1 - v / top), ticks = [0, .25, .5, .75, 1].map(f => Math.round(top * f));
  return `<svg viewBox="0 0 ${W} ${H}" style="width:100%;max-width:460px;background:var(--surface);border:1px solid var(--line);border-radius:12px" role="img" aria-label="${esc(c.title)}">${ticks.map(t => `<line x1="${L}" x2="${W - R}" y1="${y(t)}" y2="${y(t)}" stroke="#cfe0f3" stroke-width="1"/><text x="${L - 6}" y="${y(t) + 4}" font-size="10" text-anchor="end" fill="#6b84a3">${t}</text>`).join('')}${c.labels.map((lb, i) => { const x0 = L + i * gw + (gw - bw * c.series.length) / 2; return c.series.map((s, j) => `<rect x="${x0 + j * bw}" y="${y(s.values[i])}" width="${bw - 2}" height="${y(0) - y(s.values[i])}" rx="3" fill="${cols[j % 4]}"/>`).join('') + `<text x="${L + i * gw + gw / 2}" y="${H - B + 16}" font-size="11" text-anchor="middle" fill="#43607f">${esc(lb)}</text>`; }).join('')}<text x="${W / 2}" y="${H - 6}" font-size="10" text-anchor="middle" fill="#6b84a3">${esc(c.unit || '')}</text></svg><div class="legend">${c.series.map((s, j) => `<span><i style="background:${cols[j % 4]}"></i>${esc(s.name)}</span>`).join('')}</div>`;
}
function tableHtml(c) { return c && c.table ? `<table class="wl"><tr>${c.table[0].map(h => `<th>${esc(h)}</th>`).join('')}</tr>${c.table.slice(1).map(r => `<tr>${r.map((x, i) => i ? `<td>${esc(x)}</td>` : `<td><b>${esc(x)}</b></td>`).join('')}</tr>`).join('')}</table>` : ''; }
function wtCheck(t, task) {
  const low = ' ' + t.toLowerCase().replace(/[^a-z' ]/g, ' ') + ' ', n = wtWords(t), paras = t.split(/\n\s*\n/).filter(x => x.trim()).length, link = LINKERS.filter(l => low.includes(' ' + l + ' ')), sents = t.split(/(?<=[.!?])\s+/).filter(Boolean);
  const avg = sents.length ? Math.round(n / sents.length) : 0, items = [];
  items.push([n >= task.minWords, `Số từ: ${n}/${task.minWords} (tối thiểu)`]);
  items.push([paras >= (task.task === 1 ? 2 : 3), `Chia đoạn: ${paras} đoạn (nên có ${task.task === 1 ? '2–3' : '3–4'} đoạn, cách nhau một dòng trống)`]);
  items.push([link.length >= 3, `Từ nối: ${link.length ? link.slice(0, 6).join(', ') : 'chưa có'} (nên dùng ít nhất 3 loại)`]);
  items.push([avg >= 8 && avg <= 22, `Độ dài câu trung bình: ${avg} từ (hợp lý 8–22)`]);
  const q = quickCheck(t); items.push([!q.length, q.length ? 'Lỗi cơ bản: ' + q.join(' ') : 'Chưa phát hiện lỗi cơ bản (viết hoa, dấu nháy, lặp từ)']);
  const uniq = new Set(low.trim().split(/\s+/)).size, total = low.trim().split(/\s+/).length; items.push([total ? uniq / total > .45 : false, `Đa dạng từ: ${uniq} từ khác nhau trên ${total} từ`]);
  return items;
}
VIEWS.write = () => {
  const W = ui.wt, tasks = S.writingTasks || [];
  if (!tasks.length) return `<h1>Writing</h1>` + empty('Chưa có đề Writing. Hãy nhập gói “writing-band4” (file JSON) ở trang Chủ đề.');
  const t = tasks.find(x => x.id === W.id);
  if (!t) {
    const f = W.filter, list = tasks.filter(x => f === 'all' || String(x.task) === f);
    return `<h1>Writing kiểu IELTS</h1><p class="muted" style="margin-top:0">Đề soạn cho trình độ <b>band 4.0 (A2)</b>, theo đúng cấu trúc IELTS: Task 1 (mô tả biểu đồ, bảng hoặc viết thư) và Task 2 (bài luận ngắn). Bài tự lưu trên máy này.</p><div class="row" style="margin-bottom:12px">${[['all', 'Tất cả'], ['1', 'Task 1'], ['2', 'Task 2']].map(x => `<button class="btn sm ${f === x[0] ? 'pri' : ''}" data-act="wtFilter" data-v="${x[0]}">${x[1]}</button>`).join('')}</div>
    <div class="grid g2">${list.map(x => { const subs = (S.writingSubs || {})[x.id] || [], dr = (S.wDraft || {})[x.id]; return `<div class="panel tcard" style="margin:0"><div class="row"><span class="chip">Task ${x.task}</span><span class="chip t">${esc(x.kind)}</span><span class="chip y">${x.minWords}+ từ · ${x.minutes} phút</span></div><h3 style="margin:10px 0 4px">${esc(x.title)}</h3><p class="small muted" style="margin:0 0 10px">${esc(x.prompt.slice(0, 120))}…</p><div class="row"><button class="btn pri sm" data-act="wtOpen" data-id="${x.id}">${dr ? '✏️ Viết tiếp' : '▶ Làm đề này'}</button>${subs.length ? `<span class="chip t">Đã nộp ${subs.length} lần</span>` : ''}</div></div>`; }).join('')}</div>`;
  }
  if (!W.text && !W.started) { W.text = (S.wDraft || {})[t.id] || ''; W.started = true; }
  const wn = wtWords(W.text), subs = (S.writingSubs || {})[t.id] || [], sub = W.sub;
  const tips = `<h3>Gợi ý cho band 4.0</h3><ul style="margin:0 0 10px 18px">${t.tips.map(x => `<li>${esc(x)}</li>`).join('')}</ul><h3>Từ vựng nên dùng <span class="small muted">(bấm để chèn)</span></h3><div>${t.vocab.map(v => `<span class="chip" data-act="wtIns" data-w="${esc(v[0])}" style="cursor:pointer" title="${esc(v[1])}">${esc(v[0])} <small class="muted">${esc(v[1])}</small></span>`).join('')}</div>`;
  const steps = `<ol style="margin:0 0 0 18px;padding:0">${t.outline.map(o => `<li style="margin-bottom:10px"><b>${esc(o.h)}</b><br><span class="small muted">${esc(o.d)}</span>${o.frames.map(f => `<div class="dline" style="margin:4px 0;cursor:pointer" data-act="wtIns" data-w="${esc(f)}">${esc(f)}</div>`).join('')}</li>`).join('')}</ol>`;
  const chk = sub ? `<div class="panel" style="margin-top:12px"><h3>Kết quả kiểm tra nhanh</h3>${sub.items.map(i => `<div class="insight" style="margin:4px 0"><span class="ie">${i[0] ? '✅' : '⚠️'}</span><div>${esc(i[1])}</div></div>`).join('')}<div class="row" style="margin-top:10px"><button class="btn pri" data-act="wtClaude">📋 Sao chép bài để Claude chấm (4 tiêu chí IELTS)</button><button class="btn" data-act="wtModel">${W.model ? 'Ẩn' : 'Xem'} bài mẫu</button></div>${W.model ? `<div class="dline" style="white-space:pre-wrap;margin-top:10px"><b>Bài mẫu (khoảng band 4.5–5.0):</b>\n\n${esc(t.model)}</div>` : ''}</div>` : '';
  return `<div class="row" style="margin-bottom:10px"><button class="btn sm" data-act="wtBack">◀ Danh sách đề</button><h2 style="margin:0">Task ${t.task} · ${esc(t.title)}</h2><span class="sp"></span><span class="chip" id="wtimer">⏱ ${W.t0 ? '' : '00:00'}</span><span class="chip ${wn >= t.minWords ? 't' : 'y'}" id="wcount">${wn} / ${t.minWords} từ</span></div>
  <div class="grid" style="grid-template-columns:minmax(0,1fr) minmax(0,1.25fr) minmax(0,1fr);align-items:start">
  <div class="panel"><div class="row"><span class="chip">Task ${t.task} · ${esc(t.kind)}</span><span class="chip y">~${t.minutes} phút</span></div><p style="margin:10px 0 6px"><b>${esc(t.prompt.split('\n')[0])}</b></p>${t.prompt.split('\n').slice(1).map(x => `<p style="margin:0 0 8px">${esc(x)}</p>`).join('')}<p class="small muted" style="margin:6px 0">${esc(t.promptVi)}</p>${t.chart ? (t.chart.table ? tableHtml(t.chart) : chartSvg(t.chart)) : ''}</div>
  <div class="panel"><textarea id="wtx" rows="18" placeholder="Viết bài của bạn ở đây. Mỗi đoạn cách nhau một dòng trống." style="font-size:16.5px;line-height:1.7" spellcheck="false">${esc(W.text)}</textarea><div class="row" style="margin-top:10px"><span class="small muted">Bài nháp tự lưu trên máy này.</span><span class="sp"></span><button class="btn go" data-act="wtSubmit">Nộp bài và chấm</button></div>${chk}</div>
  <div class="panel"><div class="row" style="margin-bottom:10px"><button class="btn sm ${W.tab === 'tips' ? 'pri' : ''}" data-act="wtTab" data-v="tips">✨ Gợi ý</button><button class="btn sm ${W.tab === 'steps' ? 'pri' : ''}" data-act="wtTab" data-v="steps">👣 Từng bước</button></div>${W.tab === 'tips' ? tips : steps}${subs.length ? `<hr><h3>Lịch sử nộp</h3>${subs.slice().reverse().slice(0, 5).map(s => `<p class="small" style="margin:2px 0">${new Date(s.ts).toLocaleDateString('vi-VN')} · ${s.words} từ · ${Math.floor(s.secs / 60)} phút</p>`).join('')}` : ''}</div></div>`;
};
let wtTimer = null;
function wtTick() { const W = ui.wt, el = $('#wtimer'); if (!el || !W.t0) { clearInterval(wtTimer); wtTimer = null; return; } const s = Math.floor((Date.now() - W.t0) / 1000); el.textContent = '⏱ ' + String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); }
const wtSecs = () => ui.wt.t0 ? Math.floor((Date.now() - ui.wt.t0) / 1000) : 0;
Object.assign(ACT, {
  wtFilter: el => { ui.wt.filter = el.dataset.v; render(); },
  wtOpen: el => { Object.assign(ui.wt, { id: el.dataset.id, text: '', started: false, sub: null, model: false, t0: 0, tab: 'tips' }); render(); },
  wtBack: () => { clearInterval(wtTimer); wtTimer = null; Object.assign(ui.wt, { id: '', t0: 0, started: false }); render(); },
  wtTab: el => { ui.wt.tab = el.dataset.v; ui.wt.text = ($('#wtx') || {}).value || ui.wt.text; ui.noFocus = true; render(); ui.noFocus = false; wtTick(); },
  wtIns: el => { const t = $('#wtx'); if (!t) return; t.value += (t.value && !/[\s]$/.test(t.value) ? ' ' : '') + el.dataset.w + ' '; t.focus(); t.dispatchEvent(new Event('input', { bubbles: true })); },
  wtModel: () => { ui.wt.model = !ui.wt.model; ui.wt.text = ($('#wtx') || {}).value || ui.wt.text; ui.noFocus = true; render(); ui.noFocus = false; },
  wtSubmit: () => {
    const t = S.writingTasks.find(x => x.id === ui.wt.id), text = (($('#wtx') || {}).value || '').trim(); if (wtWords(text) < 15) return toast('Bài còn quá ngắn. Hãy viết thêm rồi nộp.');
    ui.wt.sub = { items: wtCheck(text, t) }; ui.wt.text = text; S.writingSubs = S.writingSubs || {}; (S.writingSubs[t.id] = S.writingSubs[t.id] || []).push({ ts: Date.now(), words: wtWords(text), secs: wtSecs(), text });
    bump('write'); ui.noFocus = true; render(); ui.noFocus = false;
  },
  wtClaude: async () => {
    const t = S.writingTasks.find(x => x.id === ui.wt.id), text = ui.wt.text, p = `Bạn là giám khảo IELTS Writing. Hãy chấm bài của mình (mục tiêu band 4.0, mình là người Việt đang học).\n\nĐỀ BÀI (Task ${t.task}):\n${t.prompt}\n\nBÀI LÀM (${wtWords(text)} từ):\n"""\n${text}\n"""\n\nYêu cầu bằng tiếng Việt: 1) Chấm điểm band cho 4 tiêu chí: Task Achievement/Response, Coherence & Cohesion, Lexical Resource, Grammatical Range & Accuracy; 2) Liệt kê từng lỗi và giải thích; 3) Viết lại bản đã sửa; 4) Cho 3 việc cần làm để lên band tiếp theo.`;
    try { await navigator.clipboard.writeText(p); } catch (e) { const a = document.createElement('textarea'); a.value = p; document.body.appendChild(a); a.select(); document.execCommand('copy'); a.remove(); } toast('Đã sao chép. Dán vào Claude để được chấm chi tiết.');
  },
});
document.addEventListener('input', e => {
  if (e.target.id !== 'wtx') return; const W = ui.wt, t = (S.writingTasks || []).find(x => x.id === W.id); if (!t) return; W.text = e.target.value;
  if (!W.t0) { W.t0 = Date.now(); wtTimer = setInterval(wtTick, 1000); } const n = wtWords(W.text), c = $('#wcount'); if (c) { c.textContent = n + ' / ' + t.minWords + ' từ'; c.className = 'chip ' + (n >= t.minWords ? 't' : 'y'); }
  S.wDraft = S.wDraft || {}; S.wDraft[t.id] = W.text; clearTimeout(W.sv); W.sv = setTimeout(save, 600);
});

function repMsg(r) {
  if (r.err) return { text: r.err, kind: 'err' }; const x = r.rep;
  const html = `<b>Đã nhập:</b> ${x.topics} chủ đề · ${x.wNew} từ mới${x.wUp ? `, ${x.wUp} từ cập nhật` : ''}${x.pas ? ` · ${x.pas} đoạn văn` : ''}${x.sen ? ` · ${x.sen} câu đặt câu` : ''}${x.wt ? ` · ${x.wt} đề Writing` : ''}${x.art ? ` · ${x.art} bài báo` : ''}.${x.raw ? '<br>Danh sách thô chỉ tạo thẻ. Để có đoạn văn, IPA và câu đặt câu, bấm “Sao chép lời nhắn gửi Claude” rồi dán vào Claude.' : ''}${x.warn.length ? `<ul>${x.warn.slice(0, 8).map(w => `<li>${esc(w)}</li>`).join('')}${x.warn.length > 8 ? `<li>và ${x.warn.length - 8} cảnh báo khác</li>` : ''}</ul>` : ''}`;
  return { html, kind: x.warn.length ? 'warn' : '' };
}
document.addEventListener('click', e => {
  const t = $('#tip'); if (t && !e.target.closest('#tip') && !e.target.closest('mark')) t.remove();
  const el = e.target.closest('[data-act]'); if (!el || el.disabled) return; const f = ACT[el.dataset.act]; if (f) f(el, e);
});
document.addEventListener('change', async e => {
  const el = e.target; const k = el.dataset && el.dataset.chg;
  if (el.id === 'file' || el.id === 'bk') { const f = el.files[0]; if (!f) return; const txt = await f.text(); if (el.id === 'bk') { try { const j = JSON.parse(txt); if (!Array.isArray(j.topics)) throw 0; S = Object.assign(blank(), j); save(); ui.msg = { text: 'Đã khôi phục từ file sao lưu.' }; } catch (x) { ui.msg = { text: 'File sao lưu không hợp lệ.', kind: 'err' }; } } else ui.msg = repMsg(importText(txt)); render(); return; }
  if (!k) return;
  if (k === 'stid') { ui.stid = el.value; ui.ss = null; render(); } else if (k === 'tsel') { ui.tid = el.value; ui.cs = null; ui.ss = null; ui.sh.li = 0; ui.sh.res = null; ui.pv.pi = 0; ui.sh.pi = 0; Object.assign(ui.dc, { i: 0, pi: 0, res: null, val: '', hint: 0, done: false }); render(); }
  else if (k === 'pi') { ui.pv.pi = +el.value; render(); } else if (k === 'spi') { ui.sh.pi = +el.value; ui.sh.li = 0; ui.sh.res = null; render(); }
  else if (k === 'tg') { ui.pv[el.dataset.k] = el.checked; render(); } else if (k === 'shHide') { ui.sh.hide = el.checked; render(); }
  else if (k === 'npd') { S.settings.newPerDay = Math.max(0, +el.value || 0); save(); nav(); } else if (k === 'nsd') { S.settings.sentGoal = Math.max(1, +el.value || 20); save(); nav(); }
  else if (k === 'ipaAcc') { ui.ipa.acc = el.value; render(); }
  else if (k === 'spick') { if (el.checked) ui.pick.add(el.dataset.id); else ui.pick.delete(el.dataset.id); const n = $('#pickN'); if (n) n.textContent = ui.pick.size; }
  else if (k === 'rate') { S.settings.rate = +el.value; save(); } else if (k === 'voice') { S.settings.voice = el.value; save(); }
});
document.addEventListener('keydown', e => {
  const tag = e.target.tagName, inField = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';
  if (e.key === 'Enter' && e.target.classList && e.target.classList.contains('sline')) return e.target.dataset.act === 'dcPick' ? ACT.dcPick(e.target) : ACT.pickLine(e.target);
  if (e.key === 'Enter' && e.target.matches && e.target.matches('mark')) return ACT.tip(e.target, e);
  if (ui.view === 'cards' && ui.cs && !ui.cs.done && !ui.cs.empty) {
    const c = ui.cs, k = c.queue[c.i], typed = k.ty !== 'r';
    if (typed) { if (e.key === 'Enter') { e.preventDefault(); if (!c.res) checkTyped(); else advance(c, defOf(c.res, false), 'card'); } else if (c.res && /^[1-4]$/.test(e.key) && !inField) advance(c, +e.key, 'card'); return; }
    if (inField) return;
    if (!c.flipped && (e.key === ' ' || e.key === 'Enter')) { e.preventDefault(); ACT.flip(); } else if (c.flipped && /^[1-4]$/.test(e.key)) advance(c, +e.key, 'card');
  } else if (ui.view === 'sent' && ui.ss && !ui.ss.done && !ui.ss.empty) {
    const c = ui.ss; if (e.target.dataset && e.target.dataset.lk) return; if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); if (!c.res) ACT.checkS(); else advance(c, defOf(c.res, true), 'sent'); }
  }
});
['dragover', 'dragleave', 'drop'].forEach(ev => document.addEventListener(ev, async e => {
  const d = e.target.closest && e.target.closest('#drop'); if (!d) return; e.preventDefault();
  if (ev === 'dragover') d.classList.add('over'); else d.classList.remove('over');
  if (ev === 'drop' && e.dataTransfer.files[0]) { ui.msg = repMsg(importText(await e.dataTransfer.files[0].text())); render(); }
}));
document.addEventListener('input', e => { if (e.target.id !== 'sfilter') return; ui.sfilter = e.target.value; const f = ui.sfilter.toLowerCase().trim(); document.querySelectorAll('.srow').forEach(r => { r.style.display = !f || r.dataset.t.includes(f) ? 'flex' : 'none'; }); });
document.addEventListener('input', e => { if (e.target.id === 'ipaText') ui.ipa.text = e.target.value; if (e.target.id === 'nfilter') { ui.nfilter = e.target.value; const f = ui.nfilter.toLowerCase().trim(); document.querySelectorAll('.nrow').forEach(r => { r.style.display = !f || r.dataset.t.includes(f) ? 'block' : 'none'; }); } });
document.addEventListener('keydown', e => { if (e.key === 'Enter' && (e.target.id === 'nw' || e.target.id === 'nvi')) { e.preventDefault(); ACT.noteAdd(); } });
document.addEventListener('keydown', e => { if (ui.view === 'ipa' && e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); ACT.ipaRun(); } });
document.addEventListener('keydown', e => { if (e.key === 'Escape') { const t = $('#tip'); if (t) t.remove(); } });
if (tts) speechSynthesis.onvoiceschanged = () => { if (ui.view === 'home') render(); };
/* ===== Nghe chép kiểu IELTS Listening + Shadowing theo band (dữ liệu riêng) ===== */
(function () {
  const st = document.createElement('style'); st.textContent = `
.bt{display:flex;gap:8px;flex-wrap:wrap;margin:6px 0 14px}.bt button{border:1px solid var(--line,#cfe3fb);background:var(--card,#fff);color:inherit;border-radius:999px;padding:7px 16px;font-weight:700;cursor:pointer}.bt button.on{background:var(--pri,#2f8df5);border-color:transparent;color:#fff}
.ltg{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:12px}.ltcard{text-align:left;border:1px solid var(--line,#cfe3fb);background:var(--card,#fff);color:inherit;border-radius:16px;padding:14px 16px;cursor:pointer;display:block;width:100%}.ltcard:hover{border-color:var(--pri,#2f8df5);transform:translateY(-1px)}.ltcard b{display:block;font-size:16px;margin:6px 0 4px}.ltcard .small{display:block}
.secb{display:inline-block;background:rgba(47,141,245,.14);color:var(--pri,#2f8df5);border-radius:8px;padding:2px 9px;font-weight:800;font-size:12px}
.clock{font-size:34px;font-weight:800;font-variant-numeric:tabular-nums;color:var(--pri,#2f8df5)}
.phase{display:flex;align-items:center;gap:14px;flex-wrap:wrap}
.qrow{display:flex;gap:10px;align-items:flex-start;padding:10px 0;border-bottom:1px dashed var(--line,#d6e6fb)}.qrow:last-child{border-bottom:0}.qn{min-width:28px;height:28px;border-radius:50%;background:var(--pri,#2f8df5);color:#fff;font-weight:800;display:flex;align-items:center;justify-content:center;font-size:13px;flex:none}
.qrow input[type=text]{width:150px;max-width:100%;border:0;border-bottom:2px solid var(--pri,#2f8df5);background:transparent;color:inherit;font:inherit;font-weight:700;text-align:center;padding:2px 4px;outline:none}
.qrow label.opt{display:block;padding:3px 0;cursor:pointer}
.qrow.good{background:rgba(34,197,94,.08)}.qrow.bad{background:rgba(239,68,68,.08)}
.bandbig{font-size:46px;font-weight:800;color:var(--pri,#2f8df5);line-height:1}
.trs p{margin:6px 0}.trs .spk{font-weight:800;color:var(--pri,#2f8df5);margin-right:6px}
.stress{font-style:normal;color:var(--pri,#2f8df5);font-weight:800;text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:4px}
.cue{border:2px dashed var(--pri,#2f8df5);border-radius:14px;padding:12px 16px;margin:10px 0;background:rgba(47,141,245,.06)}
.kind{display:inline-block;border-radius:8px;padding:2px 9px;font-weight:800;font-size:12px;background:rgba(56,189,248,.18);color:var(--pri,#2f8df5)}
.tipbox{background:rgba(250,204,21,.16);border-radius:12px;padding:8px 12px;margin:8px 0;font-size:14px}`;
  document.head.appendChild(st);
  const BANDS = ['A1–A2', 'B1–B2', 'C1–C2'], SECN = { 1: 'Hội thoại đời thường (điền form)', 2: 'Độc thoại đời thường', 3: 'Thảo luận học thuật', 4: 'Bài giảng học thuật' };
  const KINDN = { monologue: 'Độc thoại', part2: 'Speaking Part 2', read: 'Đọc diễn cảm' };
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const qKey = s => String(s == null ? '' : s).toLowerCase().replace(/[£$%,]/g, '').replace(/[’]/g, "'").replace(/[\s\-.:]/g, '');
  const qOk = (q, v) => q.t === 'm' ? (v !== '' && v != null && +v === q.a) : (!!qKey(v) && [q.a].concat(q.alt || []).some(a => qKey(a) === qKey(v)));
  const bandOf = (c, n) => { const s = Math.round(c / n * 40), T = [[39, 9], [37, 8.5], [35, 8], [32, 7.5], [30, 7], [26, 6.5], [23, 6], [18, 5.5], [16, 5], [13, 4.5], [10, 4], [8, 3.5], [6, 3], [4, 2.5]]; for (const [m, b] of T) if (s >= m) return b; return 2; };
  ui.lt = { band: 'all', id: null, ph: 'list', ans: {}, left: 0, k: 0, seg: 0, done: null };
  ui.sp = { band: 'all', id: null, li: 0, res: null, rec: false, err: '', hide: false, full: null, fullRec: null };
  const tabs = (cur, act) => '<div class="bt">' + ['all'].concat(BANDS).map(b => `<button class="${cur === b ? 'on' : ''}" data-act="${act}" data-b="${b}">${b === 'all' ? 'Tất cả' : b}</button>`).join('') + '</div>';
  const ltT = () => (S.listenTests || []).find(x => x.id === ui.lt.id);

  /* ---------- NGHE CHÉP: đề IELTS Listening ---------- */
  VIEWS.lt = () => {
    const L = ui.lt, all = S.listenTests || [];
    if (!all.length) return '<h1>Nghe chép</h1>' + empty('Chưa có đề Listening. Hãy đặt file pack_ielts_lentrinh.json cạnh index.html rồi tải lại trang (Ctrl+F5).');
    const t = L.id && ltT(); if (!t) { L.id = null; L.ph = 'list'; return ltList(all); }
    return ltTest(t);
  };
  function ltList(all) {
    const L = ui.lt, list = all.filter(t => L.band === 'all' || t.band === L.band);
    return `<h1>Nghe chép · đề IELTS Listening</h1><p class="muted" style="margin-top:0">Làm như thi thật: chọn band và Section, có thời gian đọc câu hỏi, <b>audio chỉ phát một lần</b>, có thời gian kiểm tra đáp án rồi chấm điểm và quy ra band ước tính.</p>` + ltCtl() + tabs(L.band, 'ltBand') +
      `<div class="ltg">${list.map(t => { const r = (S.ltRes || {})[t.id]; return `<button class="ltcard" data-act="ltOpen" data-id="${t.id}"><span class="secb">Section ${t.sec}</span> <span class="small muted">${t.band}</span><b>${esc(t.title)}</b><span class="small muted">${SECN[t.sec]} · ${t.qs.length} câu · ${t.minutes} phút</span>${r ? `<span class="small" style="margin-top:6px">Tốt nhất: <b>${r.c}/${r.n}</b> · Band ${r.band.toFixed(1)}</span>` : ''}</button>`; }).join('')}</div>`;
  }
  function ltQs(t, mode) {
    const L = ui.lt, dis = mode === 'ready' || mode === 'done' ? 'disabled' : '';
    return t.qs.map((q, i) => {
      const v = L.ans[i], good = mode === 'done' ? qOk(q, v) : null; let body;
      if (q.t === 'm') body = `<div><div>${esc(q.q)}</div>${q.o.map((o, j) => `<label class="opt"><input type="radio" name="lq${i}" data-lq="${i}" value="${j}" ${+v === j && v !== undefined && v !== '' ? 'checked' : ''} ${dis}> ${'ABC'[j]}. ${esc(o)}</label>`).join('')}</div>`;
      else body = `<div>${esc(q.q).replace('____', `<input type="text" data-lq="${i}" value="${esc(v || '')}" ${dis} autocomplete="off" spellcheck="false">`)}</div>`;
      const fb = mode === 'done' ? `<div class="small" style="margin-top:4px">${good ? '✅ Đúng' : '❌ Sai'} · Đáp án: <b>${esc(q.t === 'm' ? 'ABC'[q.a] + '. ' + q.o[q.a] : q.a)}</b>${!good ? ` · Bạn chọn/gõ: <i>${esc(q.t === 'm' ? (v !== undefined && v !== '' ? 'ABC'[+v] : '—') : (v || '—'))}</i>` : ''}</div>` : '';
      return `<div class="qrow ${good === true ? 'good' : good === false ? 'bad' : ''}"><span class="qn">${i + 1}</span><div style="flex:1">${body}${fb}</div></div>`;
    }).join('');
  }
  function ltTest(t) {
    const L = ui.lt, ph = L.ph; let bar = '';
    if (ph === 'ready') bar = `<div class="phase"><button class="btn go" data-act="ltStart">▶ Bắt đầu làm bài</button><span class="small muted">Bạn có 20 giây đọc câu hỏi, sau đó audio phát <b>một lần duy nhất</b>, rồi 30 giây kiểm tra đáp án. Nên đeo tai nghe và bật loa.</span></div>`;
    else if (ph === 'prep') bar = `<div class="phase"><span class="clock" id="ltClk">${L.left}</span><b>Đọc nhanh các câu hỏi bên dưới. Audio sắp phát…</b><button class="btn" data-act="ltSkip">Phát luôn</button></div>`;
    else if (ph === 'play') bar = `<div class="phase"><span style="font-size:30px">🔊</span><b>Đang phát audio (chỉ một lần). Vừa nghe vừa điền đáp án.</b><span class="small muted" id="ltSeg">Đoạn ${L.seg + 1}/${t.script.length}</span></div>`;
    else if (ph === 'check') bar = `<div class="phase"><span class="clock" id="ltClk">${L.left}</span><b>Audio đã kết thúc. Kiểm tra lại đáp án.</b><button class="btn go" data-act="ltSubmit">Nộp bài và chấm</button></div>`;
    const head = `<div class="row"><button class="btn" data-act="ltBack">← Danh sách đề</button><span class="secb">Section ${t.sec}</span><span class="small muted">${t.band} · ${SECN[t.sec]}</span></div><h1 style="margin-top:10px">${esc(t.title)}</h1>`;
    if (ph === 'done') {
      const d = L.done; return head + `<div class="panel"><div class="row" style="gap:24px"><div><div class="small muted">Điểm</div><div class="bandbig">${d.c}/${d.n}</div></div><div><div class="small muted">Band ước tính</div><div class="bandbig">${d.band.toFixed(1)}</div></div><div style="flex:1"><b>${d.c / d.n >= .8 ? 'Rất tốt!' : d.c / d.n >= .5 ? 'Khá, nghe lại bản đầy đủ để rút kinh nghiệm.' : 'Cần luyện thêm, hãy đọc transcript bên dưới.'}</b><p class="small muted" style="margin:4px 0 0">Band quy đổi theo thang 40 câu của IELTS Listening (ví dụ: 30/40 ≈ 7.0), chỉ để tham khảo.</p></div></div>
      <div class="row" style="margin-top:10px"><button class="btn pri" data-act="ltFull">🔊 Nghe lại bản đầy đủ</button><button class="btn" data-act="ltOpen" data-id="${t.id}">↺ Làm lại</button><button class="btn" data-act="ltBack">Đề khác</button></div></div>
      <div class="panel"><h2>Kết quả từng câu</h2>${ltQs(t, 'done')}</div><div class="panel trs"><h2>Transcript</h2>${t.script.map(s => `<p><span class="spk">${esc(t.spk[s.s] || '')}:</span>${esc(s.t)}</p>`).join('')}</div>`;
    }
    return head + (ph === 'ready' ? ltCtl() : '') + `<div class="panel">${bar}</div><div class="panel"><p class="muted" style="margin-top:0">${esc(t.intro)}</p><h2>Questions 1–${t.qs.length}</h2>${ltQs(t, ph)}</div>`;
  }
  const vScore = v => (/natural|online|neural/i.test(v.name) ? 6 : 0) + (/google/i.test(v.name) ? 4 : 0) + (/microsoft/i.test(v.name) ? 3 : 0) + (/en[-_]US/i.test(v.lang) ? 2 : /en[-_]GB/i.test(v.lang) ? 1.5 : /en[-_](AU|CA|IN)/i.test(v.lang) ? 0.5 : 0) + (v.localService ? 0 : 0.5);
  const enVoices = () => { try { return speechSynthesis.getVoices().filter(v => /^en/i.test(v.lang)).sort((a, b) => vScore(b) - vScore(a)); } catch (e) { return []; } };
  const voiceFor = (s, vs) => { const nm = s % 2 ? S.settings.ltV2 : S.settings.ltV1; return vs.find(v => v.name === nm) || (s % 2 && vs.length > 1 ? (vs.find(v => v.lang !== vs[0].lang && /^en/i.test(v.lang)) || vs[1]) : vs[0]) || null; };
  function ltSay(text, s, band, vs) {
    return new Promise(res => {
      if (!tts) return res(); const v = voiceFor(s, vs), v0 = voiceFor(0, vs), v1 = voiceFor(1, vs), same = v0 && v1 && v0.name === v1.name, u = new SpeechSynthesisUtterance(text);
      u.lang = v ? v.lang : 'en-US'; if (v) { try { u.voice = v; } catch (e) { } } u.volume = 1; u.rate = Math.max(0.5, Math.min(1.3, (band === 'A1–A2' ? .85 : band === 'B1–B2' ? .93 : .98) * (S.settings.ltRate || 1))); u.pitch = same ? (s % 2 ? .92 : 1.05) : 1;
      let done = false; const fin = () => { if (!done) { done = true; clearTimeout(tm); res(); } }, tm = setTimeout(fin, text.length * 150 + 4000);
      u.onend = u.onerror = fin; speechSynthesis.speak(u);
    });
  }
  const ltCtl = () => { const vs = enVoices(), opt = cur => vs.map(v => `<option value="${esc(v.name)}" ${cur === v.name ? 'selected' : ''}>${esc(v.name)} (${v.lang})</option>`).join(''), sel = (s) => { const c = voiceFor(s, vs); return c ? c.name : ''; };
    return `<div class="panel"><b>🎚 Giọng đọc</b><div class="row" style="margin-top:8px"><label class="small muted">Người nói 1</label><select data-chg="ltv1" style="max-width:240px">${opt(sel(0))}</select><label class="small muted">Người nói 2</label><select data-chg="ltv2" style="max-width:240px">${opt(sel(1))}</select><label class="small muted">Tốc độ</label><select data-chg="ltrate">${[0.7, 0.8, 0.9, 1, 1.1, 1.2].map(x => `<option value="${x}" ${(S.settings.ltRate || 1) === x ? 'selected' : ''}>${x}x</option>`).join('')}</select><button class="btn sm" data-act="ltTry">🔊 Nghe thử</button></div><p class="small muted" style="margin:8px 0 0">${vs.length ? 'Nên chọn giọng có chữ <b>Natural</b>, <b>Online</b> hoặc <b>Google</b> (nghe tự nhiên nhất). Trên Edge có nhiều giọng Natural; trên Chrome có giọng Google.' : 'Chưa tìm thấy giọng tiếng Anh. Hãy dùng Chrome hoặc Edge.'}</p></div>`; };
  window.LTX = { ltSay, enVoices, ltCtl };
  try { speechSynthesis.addEventListener('voiceschanged', () => { if (ui.view === 'lt' && ['list', 'ready'].includes(ui.lt.ph)) render(); }); } catch (e) { }
  function ltClock(sec, then) {
    const L = ui.lt, k = ++L.k; L.left = sec;
    const iv = setInterval(() => { if (k !== L.k || ui.view !== 'lt') { clearInterval(iv); return; } L.left--; const el = $('#ltClk'); if (el) el.textContent = L.left; if (L.left <= 0) { clearInterval(iv); then(); } }, 1000);
  }
  async function ltPlay() {
    const L = ui.lt, t = ltT(); if (!t) return; if (tts) speechSynthesis.cancel(); const tok = ++ui.tok, k = ++L.k; L.ph = 'play'; L.seg = 0; render(); const vs = enVoices();
    for (let i = 0; i < t.script.length; i++) {
      if (tok !== ui.tok || k !== L.k || L.ph !== 'play') return; L.seg = i; const el = $('#ltSeg'); if (el) el.textContent = `Đoạn ${i + 1}/${t.script.length}`;
      await ltSay(t.script[i].t, t.script[i].s, t.band, vs); await sleep(500);
    }
    if (tok === ui.tok && k === L.k && L.ph === 'play') { L.ph = 'check'; render(); ltClock(30, () => ACT.ltSubmit()); }
  }
  Object.assign(ACT, {
    ltTry: async () => { stopSpeak(); const vs = enVoices(), tok = ++ui.tok; await ltSay('Good morning. Welcome to the listening test. Please listen carefully.', 0, 'B1–B2', vs); if (tok === ui.tok) await ltSay('Thank you. My name is Anna, and I will be your guide today.', 1, 'B1–B2', vs); },
    ltBand: el => { ui.lt.band = el.dataset.b; render(); },
    ltOpen: el => { stopSpeak(); const L = ui.lt; L.k++; L.id = el.dataset.id; L.ph = 'ready'; L.ans = {}; L.done = null; render(); },
    ltBack: () => { stopSpeak(); const L = ui.lt; L.k++; L.id = null; L.ph = 'list'; render(); },
    ltStart: () => { const L = ui.lt; L.ph = 'prep'; render(); ltClock(20, ltPlay); },
    ltSkip: () => { ui.lt.k++; ltPlay(); },
    ltSubmit: () => {
      const L = ui.lt, t = ltT(); if (!t || L.ph === 'done') return; stopSpeak(); L.k++;
      const c = t.qs.filter((q, i) => qOk(q, L.ans[i])).length, n = t.qs.length, band = bandOf(c, n); L.done = { c, n, band }; L.ph = 'done';
      S.ltRes = S.ltRes || {}; const o = S.ltRes[t.id]; if (!o || c > o.c) S.ltRes[t.id] = { c, n, band, date: today() };
      try { bump('dict'); } catch (e) { } save(); render(); window.scrollTo(0, 0);
    },
    ltFull: async () => { const t = ltT(); if (!t) return; stopSpeak(); const tok = ++ui.tok, vs = enVoices(); for (const s of t.script) { if (tok !== ui.tok) return; await ltSay(s.t, s.s, t.band, vs); await sleep(400); } },
  });
  document.addEventListener('change', e => { const k = e.target.dataset && e.target.dataset.chg; if (k === 'ltv1') S.settings.ltV1 = e.target.value; else if (k === 'ltv2') S.settings.ltV2 = e.target.value; else if (k === 'ltrate') S.settings.ltRate = +e.target.value; else return; save(); });
  document.addEventListener('input', e => { const i = e.target.dataset && e.target.dataset.lq; if (i == null) return; ui.lt.ans[i] = e.target.value; });
  const _go = ACT.go; ACT.go = el => { const L = ui.lt; if (['prep', 'play', 'check'].includes(L.ph)) { L.k++; L.ph = 'ready'; L.ans = {}; } _go(el); };

  /* ---------- SHADOWING: bài nói theo band ---------- */
  const spT = () => (S.speaking || []).find(x => x.id === ui.sp.id);
  const spPlain = s => String(s).replace(/\*/g, '');
  const spHtml = s => esc(s).replace(/\*([^*]+)\*/g, '<em class="stress">$1</em>');
  VIEWS.shadow = () => {
    const P = ui.sp, all = S.speaking || [];
    if (!all.length) return '<h1>Shadowing</h1>' + empty('Chưa có bài Shadowing. Hãy đặt file pack_ielts_lentrinh.json cạnh index.html rồi tải lại trang (Ctrl+F5).');
    const t = P.id && spT();
    if (!t) {
      P.id = null; const list = all.filter(x => P.band === 'all' || x.band === P.band);
      return `<h1>Shadowing · bài nói theo band</h1><p class="muted" style="margin-top:0">Bài nói chia theo trình độ: độc thoại, Speaking Part 2 và đọc diễn cảm. Mỗi bài có ghi chú <em class="stress">nhấn âm</em> và ngữ điệu. Nghe từng câu, nhại lại, thu âm để chấm, sau đó nói cả bài.</p>` + tabs(P.band, 'spBand') +
        `<div class="ltg">${list.map(x => { const n = x.lines.length, got = x.lines.filter((l, i) => (S.spRes || {})[x.id + '|' + i] >= 70).length, f = (S.spRes || {})[x.id + '|full']; return `<button class="ltcard" data-act="spOpen" data-id="${x.id}"><span class="kind">${KINDN[x.kind] || x.kind}</span> <span class="small muted">${x.band}</span><b>${esc(x.title)}</b><span class="small muted">${n} câu · đạt ${got}/${n}${f != null ? ' · cả bài ' + f + '%' : ''}</span></button>`; }).join('')}</div>`;
    }
    P.li = Math.min(P.li, t.lines.length - 1); const l = t.lines[P.li], key = i => t.id + '|' + i, R = S.spRes || {};
    const list = t.lines.map((x, i) => `<div class="sline ${i === P.li ? 'on' : ''}" data-act="spLine" data-i="${i}" tabindex="0" role="button"><b>${i + 1}</b><span style="flex:1" class="en-t">${P.hide ? '••••••' : spHtml(x.en)}</span>${R[key(i)] != null ? `<span class="chip ${R[key(i)] >= 80 ? 't' : R[key(i)] >= 50 ? 'y' : 'r'}">${R[key(i)]}%</span>` : ''}</div>`).join('');
    let res = ''; if (P.res) { const r = P.res; res = `<div class="res ${r.score >= 80 ? 'yes' : r.score >= 50 ? 'near' : 'no'}"><div class="row"><span class="score">${r.score}%</span><div><b>${r.score >= 80 ? 'Rất tốt' : r.score >= 50 ? 'Khá, thử lại để rõ hơn' : 'Cần luyện thêm'}</b><br><span class="small">Máy nghe thấy: “${esc(r.said)}”</span></div></div><p style="margin:8px 0 0">${diffHtml(r.ops)}</p></div>`; }
    if (P.err) res = `<div class="msg warn">${esc(P.err)}</div>`;
    let full = ''; if (P.full) { const f = P.full; full = `<div class="res ${f.score >= 80 ? 'yes' : f.score >= 50 ? 'near' : 'no'}"><div class="row"><span class="score">${f.score}%</span><div><b>Tốc độ nói: ${f.wpm} từ/phút</b> <span class="small muted">(tự nhiên khoảng 110–150)</span><br><span class="small">Thời lượng ${f.sec}s · máy nghe được ${f.words} từ</span></div></div><p style="margin:8px 0 0">${diffHtml(f.ops)}</p></div>`; }
    return `<div class="row"><button class="btn" data-act="spBack">← Danh sách bài</button><span class="kind">${KINDN[t.kind] || t.kind}</span><span class="small muted">${t.band}</span></div><h1 style="margin-top:10px">${esc(t.title)}</h1>
    <div class="tipbox">🎯 <b>Mục tiêu:</b> ${esc(t.goal)}</div>${t.cue ? `<div class="cue"><b>Cue card</b><br>${esc(t.cue)}<br><span class="small muted">Chuẩn bị 1 phút, nói 1–2 phút. Bài mẫu bên dưới để bạn nhại lại.</span></div>` : ''}
    <div class="grid g2" style="align-items:start"><div class="panel" style="padding:8px">${list}</div>
    <div class="panel"><div class="ctype">Câu ${P.li + 1}/${t.lines.length}</div><div class="en-t" style="font-size:22px;font-weight:800;line-height:1.6">${P.hide ? '••••••' : spHtml(l.en)}</div><p class="muted">${esc(l.vi)}</p>${l.tip ? `<div class="tipbox">🎵 ${esc(l.tip)}</div>` : ''}
    <div class="row"><button class="btn pri" data-act="spSay" data-r="1">🔊 Nghe</button><button class="btn" data-act="spSay" data-r="0.6">🐢 Chậm</button><button class="btn warn" data-act="spRec" ${SR ? '' : 'disabled title="Cần Chrome hoặc Edge"'}>🎙 ${P.rec ? 'Đang nghe…' : 'Thu âm và chấm'}</button></div>
    <label class="small" style="display:block;margin-top:10px"><input type="checkbox" data-chg="spHide" ${P.hide ? 'checked' : ''}> Giấu chữ, chỉ nghe rồi nói</label>${res}</div></div>
    <div class="panel"><h2>Nói cả bài</h2><p class="muted" style="margin-top:0">Nghe cả bài một lượt, sau đó tự nói liền mạch theo mẫu và bấm dừng để chấm độ chính xác và tốc độ.</p><div class="row"><button class="btn pri" data-act="spFullSay">🔊 Nghe cả bài</button>${P.fullRec ? '<button class="btn warn" data-act="spFullStop">⏹ Dừng và chấm</button><span class="small">🔴 Đang thu âm…</span>' : `<button class="btn go" data-act="spFullRec" ${SR ? '' : 'disabled'}>🎙 Bắt đầu nói cả bài</button>`}</div>${full}</div>`;
  };
  function listenLong() {
    if (!SR) return null; const r = new SR(); r.lang = 'en-US'; r.continuous = true; r.interimResults = false; let txt = ''; const t0 = Date.now();
    const p = new Promise((res, rej) => { r.onresult = e => { for (let i = e.resultIndex; i < e.results.length; i++) if (e.results[i].isFinal) txt += ' ' + e.results[i][0].transcript; }; r.onerror = e => { if (e.error !== 'no-speech' && e.error !== 'aborted') rej(e.error); }; r.onend = () => res({ txt: txt.trim(), sec: (Date.now() - t0) / 1000 }); });
    try { r.start(); } catch (e) { return null; } ui.rec = r; return { stop: () => { try { r.stop(); } catch (e) { } }, p };
  }
  const score = (target, said) => { const d = lcsDiff(nzs(target).split(' '), nzs(said).split(' ').filter(Boolean)), hit = d.ops.filter(o => o.t === 'ok').length, tot = d.ops.filter(o => o.t !== 'extra').length; return { ops: d.ops, score: tot ? Math.round(100 * hit / tot) : 0 }; };
  let longH = null;
  Object.assign(ACT, {
    spBand: el => { ui.sp.band = el.dataset.b; render(); },
    spOpen: el => { stopSpeak(); const P = ui.sp; P.id = el.dataset.id; P.li = 0; P.res = null; P.err = ''; P.full = null; P.fullRec = null; render(); window.scrollTo(0, 0); },
    spBack: () => { stopSpeak(); if (longH) { longH.stop(); longH = null; } ui.sp.id = null; ui.sp.fullRec = null; render(); },
    spLine: el => { stopSpeak(); const P = ui.sp; P.li = +el.dataset.i; P.res = null; P.err = ''; render(); },
    spSay: el => { const t = spT(); stopSpeak(); speak(spPlain(t.lines[ui.sp.li].en), +el.dataset.r); },
    spRec: async () => {
      const P = ui.sp, t = spT(), l = t.lines[P.li]; if (P.rec) return; if (tts) speechSynthesis.cancel(); P.rec = true; P.err = ''; P.res = null; render();
      try { const said = await listen(), r = score(spPlain(l.en), said); P.res = { said, ops: r.ops, score: r.score }; S.spRes = S.spRes || {}; const k = t.id + '|' + P.li; S.spRes[k] = Math.max(S.spRes[k] || 0, r.score); try { bump('shadow'); } catch (e) { } save(); }
      catch (e) { P.err = e === 'not-allowed' || e === 'service-not-allowed' ? 'Trình duyệt chưa được cấp quyền micro. Hãy cho phép micro rồi thử lại.' : e === 'no-speech' ? 'Không nghe thấy tiếng. Hãy nói gần micro hơn và thử lại.' : e === 'unsupported' ? 'Trình duyệt này không hỗ trợ nhận dạng giọng nói.' : 'Không thu âm được (' + e + '). Cần mạng và Chrome hoặc Edge.'; }
      P.rec = false; render();
    },
    spFullSay: async () => { const t = spT(); stopSpeak(); const tok = ++ui.tok; for (const l of t.lines) { if (tok !== ui.tok) return; await speak(spPlain(l.en), 0.95); await sleep(250); } },
    spFullRec: () => { const P = ui.sp; stopSpeak(); longH = listenLong(); if (!longH) { P.err = 'Không bật được micro. Cần Chrome hoặc Edge và quyền micro.'; render(); return; } P.fullRec = true; P.full = null; P.err = ''; render(); const t = spT(); longH.p.then(o => { P.fullRec = null; longH = null; const target = t.lines.map(l => spPlain(l.en)).join(' '), r = score(target, o.txt), words = nzs(o.txt).split(' ').filter(Boolean).length; P.full = { score: r.score, ops: r.ops, words, sec: Math.round(o.sec), wpm: o.sec > 2 ? Math.round(words / (o.sec / 60)) : 0 }; if (ui.view === 'shadow') { S.spRes = S.spRes || {}; S.spRes[t.id + '|full'] = Math.max(S.spRes[t.id + '|full'] || 0, r.score); save(); render(); } }).catch(e => { P.fullRec = null; longH = null; P.err = 'Không thu âm được (' + e + ').'; if (ui.view === 'shadow') render(); }); },
    spFullStop: () => { if (longH) longH.stop(); },
  });
  document.addEventListener('change', e => { if (e.target.dataset && e.target.dataset.chg === 'spHide') { ui.sp.hide = e.target.checked; render(); } });
})();


/* ===== Nghe hiểu: bài nghe kiểu video nói chuyện + Quiz / Vocab / Grammar ===== */
(function () {
  const st = document.createElement('style'); st.textContent = `
.lctabs{display:flex;gap:4px;border-bottom:2px solid var(--line,#cfe3fb);margin-bottom:12px;flex-wrap:wrap}.lctabs button{border:1px solid var(--line,#cfe3fb);border-bottom:0;background:var(--card,#fff);color:inherit;padding:9px 20px;border-radius:12px 12px 0 0;font-weight:700;cursor:pointer;margin-bottom:-2px}.lctabs button.on{background:var(--pri,#2f8df5);color:#fff;border-color:transparent}
.lcp{font-size:17px;line-height:2.1;margin:0 0 16px}.lcp select{font:inherit;font-size:15px;padding:3px 4px;border:1.5px solid var(--line,#cfe3fb);border-radius:6px;background:var(--card,#fff);color:inherit;min-width:64px;margin:0 2px}
.lcp select.good{border-color:#22c55e;background:rgba(34,197,94,.14)}.lcp select.bad{border-color:#ef4444;background:rgba(239,68,68,.12)}.fix{color:#16a34a;font-weight:800;font-size:13px}
.vrow{display:flex;gap:10px;align-items:center;flex-wrap:wrap;padding:8px 0;border-bottom:1px dashed var(--line,#d6e6fb)}.vrow b{min-width:110px}.vrow select{flex:1;min-width:200px;max-width:100%;padding:6px;border-radius:8px;border:1.5px solid var(--line,#cfe3fb);background:var(--card,#fff);color:inherit}.vrow.good{background:rgba(34,197,94,.08)}.vrow.bad{background:rgba(239,68,68,.08)}`;
  document.head.appendChild(st);
  const BANDS = ['A1–A2', 'B1–B2', 'C1–C2'], plain = p => p.replace(/\{\{([^|}]+)\|[^}]*\}\}/g, '$1');
  ui.lc = { band: 'all', id: null, tab: 'script', show: false, qa: {}, va: {}, ga: {}, chk: {}, k: 0 };
  const curL = () => (S.lessons || []).find(x => x.id === ui.lc.id);
  const hash = str => { let h = 7; for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) >>> 0; return h; };
  const shuf = (arr, seed) => arr.map((x, i) => [hash(x + seed + i), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
  const tabsB = () => '<div class="bt">' + ['all'].concat(BANDS).map(b => `<button class="${ui.lc.band === b ? 'on' : ''}" data-act="lcBand" data-b="${b}">${b === 'all' ? 'Tất cả' : b}</button>`).join('') + '</div>';
  VIEWS.lc = () => {
    const C = ui.lc, all = S.lessons || [];
    if (!all.length) return '<h1>Nghe hiểu</h1>' + empty('Chưa có bài nghe. Hãy đặt file pack_lessons_lentrinh.json cạnh index.html rồi tải lại trang (Ctrl+F5).');
    const t = C.id && curL();
    if (!t) {
      C.id = null; const list = all.filter(x => C.band === 'all' || x.band === C.band), R = S.lcRes || {};
      return `<h1>Nghe hiểu</h1><p class="muted" style="margin-top:0">Bài nói tự nhiên như video: nghe audio, đọc script, rồi làm 3 bài tập <b>Quiz</b> (hiểu nội dung), <b>Vocab</b> (từ vựng) và <b>Grammar</b> (chọn từ đúng trong chỗ trống). Sau cùng nói hoặc viết câu trả lời về bản thân bạn.</p>` + tabsB() +
        `<div class="ltg">${list.map(x => { const r = R[x.id]; return `<button class="ltcard" data-act="lcOpen" data-id="${x.id}"><span class="secb">${x.band}</span><b>${esc(x.title)}</b><span class="small muted">${esc(x.topic)}</span>${r ? `<span class="small" style="margin-top:6px">Quiz ${r.quiz ?? '–'}% · Vocab ${r.vocab ?? '–'}% · Grammar ${r.gram ?? '–'}%</span>` : ''}</button>`; }).join('')}</div>`;
    }
    const tb = [['script', 'Script'], ['quiz', 'Quiz'], ['vocab', 'Vocab'], ['grammar', 'Grammar']].map(x => `<button class="${C.tab === x[0] ? 'on' : ''}" data-act="lcTab" data-t="${x[0]}">${x[1]}</button>`).join('');
    const audio = `<div class="panel"><div class="row"><button class="btn pri" data-act="lcPlay" data-m="n">🔊 Nghe</button><button class="btn" data-act="lcPlay" data-m="s">🐢 Nghe chậm</button><button class="btn" data-act="lcStop">⏹ Dừng</button><span class="sp"></span><span class="small muted">Giọng và tốc độ chỉnh ở mục Nghe chép.</span></div></div>`;
    return `<div class="row"><button class="btn" data-act="lcBack">← Danh sách bài</button><span class="secb">${t.band}</span></div><h1 style="margin-top:10px">${esc(t.title)}</h1>${audio}<div class="lctabs">${tb}</div><div class="panel">${lcBody(t)}</div>`;
  };
  function lcBody(t) {
    const C = ui.lc;
    if (C.tab === 'script') return `<p class="muted" style="margin-top:0">Nghe trước, đoán nội dung, rồi mới xem script nếu cần.</p><label class="small"><input type="checkbox" data-chg="lcShow" ${C.show ? 'checked' : ''}> Hiện script</label><div style="margin-top:12px">${C.show ? t.paras.map(p => `<p class="lcp">${esc(plain(p))} <button class="ico" data-act="say" data-t="${esc(plain(p))}" title="Nghe đoạn này">🔊</button></p>`).join('') : '<p class="muted">Script đang ẩn. Hãy nghe audio rồi làm Quiz.</p>'}</div><h2>Còn bạn thì sao?</h2><ul>${t.ask.map(a => `<li>${esc(a)}</li>`).join('')}</ul><p class="small muted">Hãy nói to hoặc viết 3 đến 5 câu trả lời cho các câu hỏi trên (có thể dán vào mục Nhật ký).</p>`;
    if (C.tab === 'quiz') {
      const ck = C.chk.quiz; let sc = 0; t.quiz.forEach((q, i) => { if (+C.qa[i] === q.a && C.qa[i] !== undefined) sc++; });
      return `<p style="margin-top:0"><b>What is the correct answer?</b> Nghe audio để tìm đáp án.</p>` + t.quiz.map((q, i) => { const v = C.qa[i], good = ck ? (v !== undefined && +v === q.a) : null; return `<div class="qrow ${good === true ? 'good' : good === false ? 'bad' : ''}"><span class="qn">${i + 1}</span><div style="flex:1"><div>${esc(q.q)}</div>${q.o.map((o, j) => `<label class="opt"><input type="radio" name="qz${i}" data-lqz="${i}" value="${j}" ${v !== undefined && +v === j ? 'checked' : ''} ${ck ? 'disabled' : ''}> ${'ABC'[j]}. ${esc(o)}${ck && j === q.a ? ' ✅' : ''}</label>`).join('')}</div></div>`; }).join('') +
        `<div class="row" style="margin-top:12px">${ck ? `<b>Kết quả: ${sc}/${t.quiz.length}</b><button class="btn" data-act="lcReset" data-k="quiz">↻ Làm lại</button>` : '<button class="btn pri" data-act="lcCheck" data-k="quiz">Kiểm tra</button>'}</div>`;
    }
    if (C.tab === 'vocab') {
      const ck = C.chk.vocab, defs = shuf(t.vocab.map(v => v.def), t.id); let sc = 0;
      const rows = t.vocab.map((v, i) => { const x = C.va[i], good = ck ? x === v.def : null; if (good) sc++; return `<div class="vrow ${good === true ? 'good' : good === false ? 'bad' : ''}"><b>${esc(v.w)} <button class="ico" data-act="say" data-t="${esc(v.w)}">🔊</button></b><select data-lv="${i}" ${ck ? 'disabled' : ''}><option value="">Chọn nghĩa…</option>${defs.map(d => `<option value="${esc(d)}" ${x === d ? 'selected' : ''}>${esc(d)}</option>`).join('')}</select>${ck ? `<span class="small">${good ? '✅' : '❌'} ${esc(v.vi)}</span>` : ''}</div>`; }).join('');
      return `<p style="margin-top:0"><b>Chọn nghĩa đúng cho từng từ.</b></p>${rows}<div class="row" style="margin-top:12px">${ck ? `<b>Kết quả: ${sc}/${t.vocab.length}</b><button class="btn" data-act="lcReset" data-k="vocab">↻ Làm lại</button>` : '<button class="btn pri" data-act="lcCheck" data-k="vocab">Kiểm tra</button>'}</div>`;
    }
    const ck = C.chk.gram; let bi = 0, sc = 0, tot = 0;
    const body = t.paras.map(p => `<p class="lcp">${p.split(/(\{\{[^}]+\}\})/).map(seg => { const m = seg.match(/^\{\{([^}]+)\}\}$/); if (!m) return esc(seg); const o = m[1].split('|'), i = bi++, v = C.ga[i]; tot++; const good = ck ? v === o[0] : null; if (good) sc++; return `<select data-lg="${i}" class="${good === true ? 'good' : good === false ? 'bad' : ''}" ${ck ? 'disabled' : ''}><option value=""></option>${shuf(o, t.id + i).map(x => `<option value="${esc(x)}" ${v === x ? 'selected' : ''}>${esc(x)}</option>`).join('')}</select>${ck && !good ? `<span class="fix">${esc(o[0])}</span>` : ''}`; }).join('')}</p>`).join('');
    return `<p style="margin-top:0"><b>What is the correct word?</b> Nghe audio để tìm đáp án.</p>${body}<div class="row">${ck ? `<b>Kết quả: ${sc}/${tot}</b><button class="btn" data-act="lcReset" data-k="gram">↻ Làm lại</button>` : '<button class="btn pri" data-act="lcCheck" data-k="gram">Kiểm tra</button>'}<button class="btn" data-act="lcPlay" data-m="n">🔊 Nghe để tìm đáp án</button></div>`;
  }
  const X = () => window.LTX;
  async function lcPlay(mode) {
    const t = curL(); if (!t || !X()) return; stopSpeak(); const tok = ++ui.tok, vs = X().enVoices();
    for (const p of t.paras) { if (tok !== ui.tok) return; await X().ltSay(plain(p), 0, mode === 's' ? 'A1–A2' : 'B1–B2', vs); await new Promise(r => setTimeout(r, 350)); }
  }
  const reset = k => { const C = ui.lc; C.chk[k] = false; if (k === 'quiz') C.qa = {}; else if (k === 'vocab') C.va = {}; else C.ga = {}; };
  Object.assign(ACT, {
    lcBand: el => { ui.lc.band = el.dataset.b; render(); },
    lcOpen: el => { stopSpeak(); Object.assign(ui.lc, { id: el.dataset.id, tab: 'script', show: false, qa: {}, va: {}, ga: {}, chk: {} }); render(); window.scrollTo(0, 0); },
    lcBack: () => { stopSpeak(); ui.lc.id = null; render(); },
    lcTab: el => { ui.lc.tab = el.dataset.t; render(); },
    lcPlay: el => lcPlay(el.dataset.m), lcStop: () => stopSpeak(),
    lcReset: el => { reset(el.dataset.k); render(); },
    lcCheck: el => {
      const C = ui.lc, t = curL(), k = el.dataset.k; C.chk[k] = true; let pct = 0;
      if (k === 'quiz') pct = Math.round(100 * t.quiz.filter((q, i) => C.qa[i] !== undefined && +C.qa[i] === q.a).length / t.quiz.length);
      else if (k === 'vocab') pct = Math.round(100 * t.vocab.filter((v, i) => C.va[i] === v.def).length / t.vocab.length);
      else { let i = 0, ok = 0, n = 0; t.paras.forEach(p => (p.match(/\{\{[^}]+\}\}/g) || []).forEach(m => { const o = m.slice(2, -2).split('|'); n++; if (C.ga[i++] === o[0]) ok++; })); pct = Math.round(100 * ok / n); }
      S.lcRes = S.lcRes || {}; const r = S.lcRes[t.id] = S.lcRes[t.id] || {}, key = k === 'gram' ? 'gram' : k; r[key] = Math.max(r[key] || 0, pct); try { bump('dict'); } catch (e) { } save(); render();
    },
  });
  document.addEventListener('change', e => { const d = e.target.dataset || {}; if (d.chg === 'lcShow') { ui.lc.show = e.target.checked; render(); } else if (d.lg != null) ui.lc.ga[d.lg] = e.target.value; else if (d.lv != null) ui.lc.va[d.lv] = e.target.value; else if (d.lqz != null) ui.lc.qa[d.lqz] = e.target.value; });
  const _go2 = ACT.go; ACT.go = el => { stopSpeak(); _go2(el); };
})();


/* Tự nạp sẵn các gói dữ liệu nằm cạnh index.html (không cần nhập tay; chạy cả trên Vercel/điện thoại) */

/* ---------- Ngữ pháp: lý thuyết + bài tập có giải thích ---------- */
(function () {
  ui.gm = { id: null, tab: 'theory', set: 0, ans: {}, chk: false, mix: null };
  const safe = t => esc(t).replace(/&lt;(\/?)(b|i)&gt;/g, '<$1$2>');
  const curG = () => (S.grammar || []).find(x => x.id === ui.gm.id);
  const exHtml = (en, vi, no) => `<div class="gex"><div><span class="gen">${esc(en)}</span> ${spk(en)}</div>${vi ? `<div class="gvi">${esc(vi)}</div>` : ''}${no ? `<div class="gno">✘ ${esc(no)}</div>` : ''}</div>`;
  const pairs = a => { let o = ''; for (let i = 0; i + 1 < a.length; i += 2) o += exHtml(a[i], a[i + 1]); return o; };
  const cell = c => typeof c === 'string' ? `<b>${esc(c)}</b>` : (c.length % 2 ? `<p class="gp" style="margin:0 0 6px">${safe(c[0])}</p>${pairs(c.slice(1))}` : pairs(c));
  const block = (b, i) => {
    switch (b.t) {
      case 'h': return `<h2 class="gh" id="gmh${i}">${esc(b.x)}</h2>`;
      case 'h3': return `<h3 class="gh3">${esc(b.x)}</h3>`;
      case 'p': return `<p class="gp">${safe(b.x)}</p>`;
      case 'group': return `<div class="ggroup">${esc(b.x)}</div>`;
      case 'list': return `<div class="row">${b.items.map(x => `<span class="chip t">${esc(x)}</span>`).join('')}</div>`;
      case 'note': return `<div class="gnote ${esc(b.k)}">${b.k === 'not' ? '✘ ' : b.k === 'tip' ? '💡 ' : '⚠ '}${safe(b.x)}</div>`;
      case 'rule': return `<div class="grule"><div class="gtag">${esc(b.tag)}</div><div class="gbody"><div class="gp" style="margin:0 0 4px">${safe(b.x)}</div>${b.ex.map(e => exHtml(e[0], e[1])).join('')}</div></div>`;
      case 'ex': return exHtml(b.en, b.vi, b.no);
      case 'form': return `<div class="gform">${b.lines.map(l => `<div class="gf">${esc(l)}</div>`).join('')}${b.ex.map(e => exHtml(e[0], e[1])).join('')}</div>`;
      case 'tbl': return `<div class="gtab" ${b.scroll ? 'style="max-height:440px;overflow:auto"' : ''}><table><tr>${b.head.map(h => `<th>${esc(h)}</th>`).join('')}</tr>${b.rows.map(r => `<tr>${r.map((c, ci) => `<td>${ci === 0 && b.head[0] === '' ? `<b>${safe(c)}</b>` : safe(c)}</td>`).join('')}</tr>`).join('')}</table></div>`;
      case 'cmp': return `<div class="gcards">${b.rows.map(r => { const s = r.filter(c => typeof c === 'string'), a = r.filter(c => typeof c !== 'string'); return `<div class="gcard"><div class="gcard-h">${s[0] ? `<b>${safe(s[0])}</b>` : ''}${s.slice(1).map(x => `<span class="gcard-k">${safe(x)}</span>`).join('')}</div>${a.map(c => `<div class="gcard-b">${cell(c)}</div>`).join('')}</div>`; }).join('')}</div>`;
    } return '';
  };
  const norm = t => String(t || '').toLowerCase().replace(/[’‘`]/g, "'").replace(/[.,!?;]+$/g, '').replace(/\s+/g, ' ').trim();
  /* So khớp câu gõ tay: không phân biệt hoa/thường, dấu câu; hiểu dạng viết tắt (isn't = is not, I'm = I am…) */
  const normT = t => { let s = String(t || '').toLowerCase().replace(/[’‘`]/g, "'"); s = s.replace(/\bcan't\b/g, 'can not').replace(/\bcannot\b/g, 'can not').replace(/\bwon't\b/g, 'will not').replace(/\bshan't\b/g, 'shall not').replace(/n't\b/g, ' not').replace(/'m\b/g, ' am').replace(/'re\b/g, ' are').replace(/'ve\b/g, ' have').replace(/'ll\b/g, ' will'); return s.replace(/[.,!?;:"“”]/g, ' ').replace(/\s+/g, ' ').trim(); };
  const GLV = [null, ['🟢', 'Cấp 1 · Cơ bản'], ['🟡', 'Cấp 2 · Trung bình'], ['🔴', 'Cấp 3 · Nâng cao']];
  const gSets = g => { const s = (g.sets || []).concat((window.GMX && window.GMX[g.id]) || []); return window.gmFixSets ? window.gmFixSets(g, s) : s; };
  const lvOf = (g, i) => { const s = gSets(g)[i] || {}; if (s.lv) return s.lv; const t = s.title || ''; if (/lỗi sai|viết lại|phân biệt|xác định|tổng hợp|nâng cao|thử thách/i.test(t)) return 3; if (/điền/i.test(t)) return 2; return i < (g.sets || []).length / 3 ? 1 : 2; };
  const lvOrder = g => gSets(g).map((s, i) => i).sort((x, y) => lvOf(g, x) - lvOf(g, y) || x - y);
  const itemsOf = g => ui.gm.tab === 'mix' ? (ui.gm.mix || []) : (gSets(g)[ui.gm.set] || { items: [] }).items;
  const shufNot = (arr, same) => { let r = arr.slice(); for (let k = 0; k < 12; k++) { r = shuffle(arr.slice()); if (!same(r)) break; } return r; };
  const ordWords = q => q._w || (q._w = (() => { const base = String(q.a[0]).split(/\s+/).map((t, k) => ({ t, k })).concat((q.x || []).map((t, k) => ({ t, k: 100 + k }))); return shufNot(base, r => r.length > 1 && r.map(x => x.k).join() === base.map(x => x.k).join()); })());
  const ordR = q => q._r || (q._r = shufNot(q.r.map((x, k) => k), r => r.length > 1 && r.every((x, k) => x === k)));
  const answered = (q, v) => q.t === 'cz' ? Array.isArray(v) && v.some(x => x !== '' && x !== undefined) : v !== undefined && v !== '' && (q.t !== 'match' || (Array.isArray(v) && v.every(x => x !== '')));
  const okOf = (q, i) => {
    const v = ui.gm.ans[i]; if (!answered(q, v)) return false;
    if (q.t === 'cz') return q.b.every((b, j) => czOk(q, i, j));
    if (q.t === 'match') return v.every((x, j) => q.r[+x] === q.r[j]);
    if (q.t === 'mcq') return +v === q.a;
    return q.a.some(a => normT(a) === normT(v));
  };
  const czOk = (q, i, j) => { const v = (ui.gm.ans[i] || [])[j], b = q.b[j]; if (v === undefined || v === '') return false; return b.o ? +v === b.a : b.a.some(a => normT(a) === normT(v)); };
  const bl = q => q.t === 'cz' ? q.b.length : 1;
  const sOf = (q, i) => q.t === 'cz' ? q.b.reduce((s, b, j) => s + (czOk(q, i, j) ? 1 : 0), 0) : (okOf(q, i) ? 1 : 0);
  const ansText = q => q.t === 'cz' ? q.b.map((b, j) => '(' + (j + 1) + ') ' + (b.o ? b.o[b.a] : b.a[0])).join('   ') : q.t === 'mcq' ? q.o[q.a] : q.t === 'match' ? q.l.map((l, j) => l + '  →  ' + q.r[j]).join('  |  ') : q.a[0];
  /* Nội dung gửi AI khi bấm "AI giải thích câu này": đủ đề bài thật của từng dạng câu, câu trả lời của người học, đáp án và lời giải sẵn có. */
  const aiPrompt = (g, q, i, v) => {
    const tx = s => String(s == null ? '' : s).replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').trim(), no = '(chưa trả lời)', has = x => x !== undefined && x !== '';
    const set = ui.gm.tab === 'ex' ? gSets(g)[ui.gm.set] : null, L = [];
    let task = tx(q.q), mine = no, full = '';
    if (q.t === 'cz') {
      task = (task ? task + '\n' : '') + 'Đoạn văn (mỗi chỗ trống đánh số {n}):\n' + tx(q.tx);
      q.b.forEach((b, j) => { if (b.o) task += `\nChỗ (${j + 1}) chọn trong: ${b.o.join(' / ')}`; });
      const V = Array.isArray(v) ? v : [];
      mine = q.b.map((b, j) => `(${j + 1}) ${has(V[j]) ? (b.o ? b.o[+V[j]] : V[j]) : '?'}`).join('; ');
      full = tx(q.tx).replace(/\{(\d+)\}/g, (m, n) => { const b = q.b[n - 1]; return b ? '[' + (b.o ? b.o[b.a] : b.a[0]) + ']' : m; });
    } else if (q.t === 'fx') {
      task += `\nCâu: ${tx(q.pre)} [${tx(q.bad)}] ${tx(q.post)}\n(Phần trong [ ] là phần gạch chân có lỗi.)`;
      mine = has(v) ? `${tx(q.pre)} [${v}] ${tx(q.post)}` : no;
      full = `${tx(q.pre)} ${q.a[0]} ${tx(q.post)}`;
    } else if (q.t === 'mcq') {
      task += '\nCác lựa chọn: ' + q.o.map((o, k) => String.fromCharCode(65 + k) + '. ' + o).join('   ');
      mine = has(v) ? q.o[+v] : no;
      if (/_{3,}/.test(q.q)) full = tx(q.q).replace(/_{3,}/, q.o[q.a]);
    } else if (q.t === 'match') {
      task += '\nCột trái: ' + q.l.join(' | ') + '\nCột phải: ' + q.r.join(' | ');
      mine = Array.isArray(v) ? q.l.map((l, j) => l + ' → ' + (has(v[j]) ? q.r[+v[j]] : '?')).join('; ') : no;
    } else {
      if (q.t === 'order') task += '\nCác từ cần xếp: ' + ordWords(q).map(w => w.t).join(' / ') + (q.vi ? '\nNghĩa: ' + q.vi : '');
      if (q.t === 'fix') task += '\nCâu sai cần sửa: ' + q.s;
      if (q.t === 'rew') task += '\nCâu gốc: ' + q.s;
      if (q.src) task += '\nCâu cần xử lý: ' + (Array.isArray(q.src) ? q.src.join(' | ') : q.src);
      if (q.kw) task += '\nTừ bắt buộc dùng: ' + q.kw;
      if (q.au) task += '\nCâu được đọc (bài nghe): ' + q.au;
      if (q.hint) task += '\nGợi ý: ' + q.hint;
      mine = has(v) ? String(v) : no;
      if (q.t === 'fill' && /_{3,}/.test(q.q)) full = tx(q.q).replace(/_{3,}/, q.a[0]);
    }
    L.push('Bạn đang chữa MỘT câu bài tập ngữ pháp. Chỉ dựa vào đúng đề bài, đáp án và lời giải dưới đây; không tự đổi đề, không nói về câu khác.');
    L.push('Chủ đề: ' + g.title + (g.vi ? ' (' + g.vi + ')' : '') + (set ? '\nBài: ' + tx(set.title) + (set.ins ? '\nHướng dẫn của bài: ' + tx(set.ins).slice(0, 300) : '') : ''));
    if (q.ctx) L.push((q.ls ? 'Bài nghe (bản ghi):\n' : 'Đoạn văn đi kèm:\n') + tx(q.ctx).slice(0, 700));
    L.push('ĐỀ BÀI:\n' + task.slice(0, 1400));
    L.push('ĐÁP ÁN ĐÚNG: ' + ansText(q) + (q.a && q.t !== 'mcq' && q.t !== 'cz' && q.t !== 'match' && q.a.length > 1 ? ' (cũng chấp nhận: ' + q.a.slice(1).join(' / ') + ')' : '') + (full ? '\nCâu hoàn chỉnh: ' + full.slice(0, 500) : ''));
    L.push('NGƯỜI HỌC TRẢ LỜI: ' + mine + (okOf(q, i) ? ' (đúng)' : (mine === no ? '' : ' (chưa khớp đáp án)')));
    if (q.exp) L.push('Lời giải sẵn có: ' + tx(q.exp).slice(0, 400));
    L.push(['Viết lời giải SIÊU CHI TIẾT, dễ hiểu như dạy người mới bắt đầu, theo đúng các mục sau (mỗi mục một tiêu đề **đậm**):',
      '**1. Dịch câu**: câu hoàn chỉnh và nghĩa tiếng Việt tự nhiên.',
      '**2. Phân tích câu**: chủ ngữ, động từ, tân ngữ; chỗ cần điền/sửa đóng vai trò gì trong câu. Giải thích thuật ngữ bằng lời đơn giản.',
      '**3. Dấu hiệu nhận biết**: chỉ ra chính xác từ/dấu hiệu trong câu quyết định đáp án.',
      '**4. Quy tắc**: công thức + giải thích như nói với người mới học, kèm 1 ví dụ.',
      '**5. Bạn trả lời thế nào**: câu trả lời của người học đúng hay sai, sai ở đâu; nếu khác đáp án nhưng vẫn đúng ngữ pháp thì nói rõ.',
      '**6. Vì sao các phương án khác sai** (từng phương án nếu có lựa chọn; nếu không, nêu 2 lỗi hay gặp).',
      '**7. Mẹo nhớ**: một câu ngắn dễ thuộc.',
      '**8. Ví dụ thêm**: 3 câu ngắn dùng đúng quy tắc này, mỗi câu kèm nghĩa tiếng Việt.'].join('\n'));
    return L.join('\n\n');
  };
  /* v89: lời giải AI siêu chi tiết lưu vĩnh viễn trên máy (mở lại không tốn tiền) + đoạn lý thuyết liên quan */
  let GDP = {}; try { GDP = JSON.parse(localStorage.getItem('gm.deep.v1') || '{}'); } catch (e) { }
  const deepK = (g, q) => { const s = g.id + '|' + JSON.stringify([q.q, q.s, q.src, q.pre, q.bad, q.a, q.tx]); let h = 0; for (const c of s) h = (h * 31 + c.charCodeAt(0)) | 0; return 'k' + (h >>> 0).toString(36); };
  const mdDeep = s => esc(s).replace(/^#{1,4}\s*(.+)$/gm, '<b class="gx-hd">$1</b>').replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/^\s*[-•*]\s+(.*)$/gm, '<li>$1</li>').replace(/(<li>.*<\/li>\n?)+/g, m => '<ul>' + m.replace(/\n/g, '') + '</ul>').replace(/\n/g, '<br>');
  const strip = s => String(s || '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
  const theoryHint = q => {
    const g = curG(); if (!g || !g.theory || !q.exp) return '';
    const terms = [...String(q.exp).matchAll(/<b>([^<]+)<\/b>/g)].map(m => m[1]).concat([strip(q.exp)]);
    const STOP = /^(the|and|that|this|with|for|not|are|was|câu|dùng|sau|trước|là|không|chủ|ngữ|động|từ|danh|mệnh|đề)$/i;
    for (const t of terms) {
      const w = (t.match(/[A-Za-z][A-Za-z’'-]{2,}/g) || []).filter(x => !STOP.test(x))[0]; if (!w) continue;
      const re = new RegExp('\\b' + w.replace(/[’']/g, '.') + '\\b', 'i'); let head = '';
      for (const b of g.theory) {
        if (b.t === 'h' || b.t === 'h3') { head = strip(b.x); continue; }
        const txt = strip(b.x || '') + ' ' + strip([].concat(b.lines || [], b.items || [], (b.rows || []).flat(), (b.ex || []).map(e => [].concat(e).join(' — '))).join(' · '));
        const m = txt.match(re); if (!m || !/^\d/.test(head)) continue;
        const st = Math.max(0, m.index - 110), snip = (st ? '…' : '') + txt.slice(st, m.index + 220) + (m.index + 220 < txt.length ? '…' : '');
        return `<div class="gx-th"><b>📖 Lý thuyết liên quan: ${esc(head)}</b><div>${esc(snip)}</div></div>`;
      }
    }
    return '';
  };
  /* v90: câu hoàn chỉnh của từng câu bài tập (để đọc, nghe và dịch nghĩa) */
  const fullOf = q => {
    const cut = s => String(s || '').replace(/\s*\([^()]*[^\x00-\x7F][^()]*\)\s*$/, '');
    const tidy = s => s.replace(/\s+([,.?!])/g, '$1').replace(/\s{2,}/g, ' ').trim();
    let f = '';
    if (q.full) f = q.full;
    else if (q.t === 'mcq') f = /_{3,}/.test(q.q) ? cut(q.q).replace(/_{3,}(\s*\([a-z]+(?: \/? ?[a-z]+){0,3}\))?/i, q.o[q.a] === '(bỏ trống)' ? '' : q.o[q.a]) : (String(q.o[q.a]).split(/\s+/).length >= 4 ? q.o[q.a] : '');
    else if (q.t === 'fill') f = /_{3,}/.test(q.q) ? cut(q.q).replace(/_{3,}(\s*\([a-z]+(?: \/? ?[a-z]+){0,3}\))?/i, q.a[0] === '-' ? '' : q.a[0]) : '';
    else if (q.t === 'fx') f = [q.pre, q.a[0] === '-' ? '' : q.a[0], q.post].join(' ');
    else if (q.t === 'cz') f = String(q.tx || '').replace(/\{(\d+)\}(\s*\([a-z]+(?: \/? ?[a-z]+){0,3}\))?/g, (m, n) => { const b = q.b[n - 1]; if (!b) return m; const a = b.o ? b.o[b.a] : b.a[0]; return a === '-' || a === '(bỏ trống)' ? '' : a; });
    else if (q.t !== 'match' && Array.isArray(q.a) && String(q.a[0]).split(/\s+/).length >= 3) f = q.a[0];
    return tidy(f).replace(/^[AB]: .*? — B: /, 'B: ');
  };
  /* dịch nghĩa câu sang tiếng Việt (Google Dịch, lưu lại trên máy; chỉ gửi câu bài tập, không gửi dữ liệu cá nhân) */
  let GVI = {}; try { GVI = JSON.parse(localStorage.getItem('gm.vi.v1') || '{}'); } catch (e) { }
  const viFetch = async list => {
    const need = [...new Set(list.filter(s => s && !GVI[s] && !/[^\x00-\x7F’‘“”–—…é]/.test(s)))].slice(0, 40); if (!need.length) return false;
    try {
      const r = await fetch('https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=vi&dt=t&q=' + encodeURIComponent(need.join('\n')));
      const j = await r.json(), out = (j[0] || []).map(x => x[0]).join('').split('\n');
      need.forEach((s, k) => { if (out[k]) GVI[s] = out[k].trim(); }); localStorage.setItem('gm.vi.v1', JSON.stringify(GVI)); return true;
    } catch (e) { return false; }
  };
  const expHtml = (q, i, v, ok, status, alts) => {
    const has = x => x !== undefined && x !== null && x !== '';
    const mine = q.t === 'mcq' ? (has(v) ? q.o[+v] : '') : q.t === 'cz' || q.t === 'match' ? '' : has(v) ? String(v) : '';
    const full = fullOf(q), vi = full ? GVI[full.replace(/^B: /, '')] || GVI[full] : '';
    const say = full && !/[^\x00-\x7F’‘“”–—…]/.test(full) ? ' ' + spk(full.replace(/^B: /, '')) : '';
    const ai = (ui.gm.aiX || {})[i];
    return `<div class="gexp gx-exp"><div class="gx-st ${ok ? 'ok' : 'no'}">${status}</div>` +
      (mine && !ok ? `<div class="gx-row"><span>Bạn chọn</span><s>${esc(mine)}</s></div>` : '') +
      (q.t !== 'cz' ? `<div class="gx-row"><span>Đáp án</span><b>${esc(ansText(q))}</b>${alts}</div>` : '') +
      (full ? `<div class="gx-row"><span>${q.t === 'cz' ? 'Đoạn đúng' : 'Câu đúng'}</span><i>${esc(full)}</i>${say}</div>` : '') +
      (full ? `<div class="gx-row"><span>Nghĩa</span><span class="gx-vi">${vi ? esc(vi) : '<span class="muted">⏳ đang dịch…</span>'}</span></div>` : (q.vi ? `<div class="gx-row"><span>Nghĩa</span><span class="gx-vi">${esc(q.vi)}</span></div>` : '')) +
      (q.exp ? `<div class="gx-why"><b>💡 Vì sao?</b> ${safe(q.exp)}</div>` : '') +
      (!ok && ai && ai.busy ? `<div class="gx-why muted">⏳ AI đang viết lời giải chi tiết cho câu sai này…</div>` : '') + `</div>`;
  };
  /* sau khi chấm: dịch mọi câu của bài, rồi tự nhờ AI giải thích chi tiết các câu sai (nếu đã nhập mã AI; lưu lại, không gọi lại) */
  const afterCheck = async () => {
    const g = curG(), qs = itemsOf(g); if (!g) return;
    if (await viFetch(qs.map(q => fullOf(q).replace(/^B: /, '')))) keep(() => { });
    let pass = ''; try { pass = (JSON.parse(localStorage.getItem('ai.v1') || '{}') || {}).pass || ''; } catch (e) { }
    if (!pass || !window.AI || !AI.api || localStorage.getItem('gm.autoai') === '0') return;
    const id = g.id, set = ui.gm.set, wrong = qs.map((q, i) => i).filter(i => !okOf(qs[i], i) && !GDP[deepK(g, qs[i])]).slice(0, 6);
    for (const i of wrong) {
      if (!ui.gm.chk || ui.gm.id !== id || ui.gm.set !== set) return;
      const X = ui.gm.aiX = ui.gm.aiX || {}; X[i] = { busy: true }; keep(() => { });
      try { const j = await AI.api({ task: 'explain', deep: true, text: aiPrompt(g, qs[i], i, ui.gm.ans[i]), quality: 'fast' }); X[i] = { text: j.text || '' }; if (j.text) { GDP[deepK(g, qs[i])] = j.text; try { localStorage.setItem('gm.deep.v1', JSON.stringify(GDP)); } catch (e) { } } } catch (e) { X[i] = { err: e.message }; }
      if (ui.gm.id === id && ui.gm.set === set) keep(() => { });
    }
  };
  const qHtml = (q, i, same) => {
    const chk = ui.gm.chk, v = ui.gm.ans[i], ok = chk && okOf(q, i); let body = '', pre = '';
    if (q.ctx && !same) pre += q.ls ? (chk ? `<div class="gctx"><div class="small muted">🎧 Bản ghi lời nghe:</div>${esc(q.ctx).replace(/\n/g, '<br>')}</div>` : `<div class="gctx gaud"><b>🎧 Bài nghe</b> <button class="btn sm" data-act="gmSay" data-i="${i}" data-m="ctx">🔊 Nghe</button> <button class="btn sm" data-act="gmSay" data-i="${i}" data-m="ctxs">🐢 Nghe chậm</button><div class="small muted">Nghe nhiều lần tùy ý. Bản ghi chỉ hiện sau khi bạn kiểm tra đáp án.</div></div>`) : `<div class="gctx">${q.rd ? '<div class="small muted">📖 Đọc đoạn văn rồi trả lời:</div>' : ''}${esc(q.ctx).replace(/\n/g, '<br>')}</div>`;
    if (q.au) pre += `<div class="gctx gaud"><button class="btn sm" data-act="gmSay" data-i="${i}" data-m="au">🔊 Nghe</button> <button class="btn sm" data-act="gmSay" data-i="${i}" data-m="aus">🐢 Nghe chậm</button>${chk ? ` <span class="small">Bản ghi: <b>${esc(q.au)}</b></span>` : ''}</div>`;
    const pv = i > 0 ? itemsOf(curG())[i - 1] : null;
    if (q.bx && !(pv && JSON.stringify(pv.bx) === JSON.stringify(q.bx))) pre += `<div class="gbox">${q.bx.map(w => `<span>${esc(w)}</span>`).join('')}<div class="small muted">Có thể dùng một từ/cụm nhiều lần.</div></div>`;
    if (q.src) pre += `<div class="gsrc">${(Array.isArray(q.src) ? q.src : [q.src]).map(s => (Array.isArray(q.src) && q.src.length > 1 ? '• ' : '') + esc(s)).join('<br>')}${q.kw ? `<div class="small muted" style="margin-top:4px">Từ cần dùng: <b>${esc(q.kw)}</b></div>` : ''}</div>`;
    if (q.t === 'rew') pre += `<div class="gsrc">➜ ${esc(q.s)}${q.kw ? `<div class="small muted" style="margin-top:4px">Từ cần dùng: <b>${esc(q.kw)}</b></div>` : ''}</div>`;
    let inl = '';
    const clsC = chk ? (ok ? 'right' : 'wrong') : '';
    if (q.t === 'mcq' && q.inl && /_{3,}/.test(q.q)) inl = `<select class="ginl ${clsC}" data-gq="${i}" ${chk ? 'disabled' : ''}><option value="">—</option>${q.o.map((o, oi) => `<option value="${oi}" ${v !== undefined && v !== '' && +v === oi ? 'selected' : ''}>${esc(o)}</option>`).join('')}</select>`;
    else if (q.t === 'fill' && /_{3,}/.test(q.q)) inl = `<input type="text" class="ginl ${clsC}" data-gf="${i}" value="${esc(v || '')}" autocomplete="off" autocapitalize="off" spellcheck="false" ${chk ? 'disabled' : ''} style="width:${Math.max(110, Math.min(300, 14 * (Math.max.apply(null, q.a.map(x => x.length)) + 2)))}px">`;
    if (q.t === 'mcq' && inl) body = '';
    else if (q.t === 'cz') {
      const Va = ui.gm.ans[i] || [];
      const txt = esc(q.tx).replace(/\n/g, '<br>').replace(/\{(\d+)\}/g, (m, n) => { const j = n - 1, b = q.b[j]; if (!b) return m; const cc = chk ? (czOk(q, i, j) ? 'right' : 'wrong') : ''; return b.o ? `<select class="ginl ${cc}" data-cz="${i}:${j}" ${chk ? 'disabled' : ''}><option value="">(${n})</option>${b.o.map((o, oi) => `<option value="${oi}" ${Va[j] !== undefined && Va[j] !== '' && +Va[j] === oi ? 'selected' : ''}>${esc(o)}</option>`).join('')}</select>` : `<input type="text" class="ginl ${cc}" data-cz="${i}:${j}" placeholder="(${n})" value="${esc(Va[j] || '')}" autocomplete="off" autocapitalize="off" spellcheck="false" ${chk ? 'disabled' : ''} style="width:${Math.max(90, Math.min(260, 13 * (Math.max.apply(null, b.a.map(x => x.length)) + 2)))}px">`; });
      body = `<div class="gcz">${txt}</div>`;
      if (chk) body += `<div class="gczx">${q.b.map((b, j) => `<div>(${j + 1}) <b>${esc(b.o ? b.o[b.a] : b.a[0])}</b>${b.x ? ' · ' + safe(b.x) : ''}</div>`).join('')}</div>`;
    }
    else if (q.t === 'fx') body = `<div class="gfxl">${esc(q.pre)} <u class="gbad">${esc(q.bad)}</u> <input type="text" class="ginl ${clsC}" data-gf="${i}" value="${esc(v || '')}" placeholder="viết lại phần gạch chân" autocomplete="off" autocapitalize="off" spellcheck="false" ${chk ? 'disabled' : ''} style="width:${Math.max(150, Math.min(320, 13 * (q.bad.length + 4)))}px"> ${esc(q.post)}</div>`;
    else if (q.t === 'mcq') body = `<div class="gopts">${q.o.map((o, oi) => `<label class="gopt ${chk ? (oi === q.a ? 'right' : (+v === oi ? 'wrong' : '')) : ''}"><input type="radio" name="gq${i}" data-gq="${i}" value="${oi}" ${v !== undefined && +v === oi ? 'checked' : ''} ${chk ? 'disabled' : ''}> <span>${esc(o)}</span></label>`).join('')}</div>`;
    else if (q.t === 'order') {
      const W = ordWords(q), pk = (ui.gm.pk || {})[i] || [], used = new Set(pk);
      body = `<div class="gord-line ${chk ? (ok ? 'ok' : 'bad') : ''}">${pk.length ? pk.map((w, p) => `<button class="gchip on" data-act="gmUnpick" data-i="${i}" data-p="${p}" ${chk ? 'disabled' : ''}>${esc(W[w].t)}</button>`).join('') : '<span class="muted small">Chạm các từ bên dưới để xếp câu…</span>'}</div><div class="gord-bank">${W.map((w, wi) => used.has(wi) ? `<span class="gchip ghost">${esc(w.t)}</span>` : `<button class="gchip" data-act="gmPick" data-i="${i}" data-w="${wi}" ${chk ? 'disabled' : ''}>${esc(w.t)}</button>`).join('')}</div>${chk || !pk.length ? '' : `<button class="btn sm" data-act="gmClear" data-i="${i}">↺ Xóa câu</button>`}`;
      if (q.vi) pre += `<div class="small muted" style="margin:-2px 0 8px">Nghĩa: ${esc(q.vi)}</div>`;
    }
    else if (q.t === 'match') {
      const R = ordR(q);
      body = `<div class="gmatch">${q.l.map((l, j) => { const sel = v && v[j] !== undefined && v[j] !== '' ? +v[j] : -1, good = chk && sel >= 0 && q.r[sel] === q.r[j]; return `<div class="gm-row ${chk ? (good ? 'right' : 'wrong') : ''}"><span class="gm-l">${esc(l)}</span><select data-gm="${i}:${j}" ${chk ? 'disabled' : ''}><option value="">— chọn —</option>${R.filter((ri, k) => R.findIndex(x => q.r[x] === q.r[ri]) === k).map(ri => `<option value="${ri}" ${sel >= 0 && q.r[sel] === q.r[ri] ? 'selected' : ''}>${esc(q.r[ri])}</option>`).join('')}</select></div>`; }).join('')}</div>`;
    }
    else {
      if (q.t === 'fix') pre += `<div class="gfixs">✘ ${esc(q.s)}</div>`;
      const long = q.t === 'comb' || q.t === 'rew' || q.t === 'dict';
      body = `${inl ? '' : `<div class="row">${long ? `<textarea class="gfill" data-gf="${i}" rows="3" placeholder="${q.t === 'dict' ? 'Gõ lại câu bạn nghe được' : 'Viết câu của bạn'}" autocomplete="off" autocapitalize="off" spellcheck="false" ${chk ? 'disabled' : ''} style="width:100%;max-width:700px">${esc(v || '')}</textarea>` : `<input type="text" class="gfill" data-gf="${i}" value="${esc(v || '')}" placeholder="${q.t === 'fix' ? 'Viết lại câu đúng' : q.t === 'short' ? 'Viết câu trả lời' : 'Gõ đáp án'}" autocomplete="off" autocapitalize="off" spellcheck="false" ${chk ? 'disabled' : ''} style="${q.t === 'fill' ? 'max-width:260px' : 'width:100%;max-width:640px'}">`}</div>`}${q.hint && !chk ? ((ui.gm.hn || {})[i] ? `<div class="small muted">💡 ${esc(q.hint)}</div>` : `<button class="btn sm" data-act="gmHint" data-i="${i}">💡 Gợi ý</button>`) : ''}`;
    }
    const kind = { order: '🧩 Sắp xếp câu', match: '🔗 Nối cột', fix: '🛠 Sửa lỗi sai', short: '✍️ Viết câu ngắn', comb: '🔀 Gộp câu', rew: '♻️ Viết lại câu', dict: '🎧 Nghe chép', cz: '📝 Điền đoạn', fx: '🛠 Sửa gạch chân' }[q.t];
    const open = q.t === 'comb' || q.t === 'rew', status = chk ? (ok ? '✔ Đúng.' : (!answered(q, v) ? '○ Bạn chưa trả lời.' : (open ? '✘ Chưa khớp đáp án mẫu (câu của bạn vẫn có thể đúng, hãy bấm nhờ AI chấm).' : '✘ Chưa đúng.'))) : '';
    const ax0 = (ui.gm.aiX || {})[i], cached = chk && !(ax0 && (ax0.text || ax0.busy)) ? GDP[deepK(curG(), q)] : '', ax = cached ? { text: cached } : ax0;
    const aib = chk ? `<div class="row" style="margin-top:8px"><button class="btn sm" data-act="gmAI" data-i="${i}" ${ax && ax.busy ? 'disabled' : ''}>${ax && ax.busy ? '⏳ AI đang viết lời giải từng bước…' : (ax && ax.text ? '🔍 Giải thích siêu chi tiết lại' : '🔍 Giải thích siêu chi tiết (AI)')}</button></div>${ax && ax.err ? `<div class="gaierr small">⚠ ${esc(ax.err)}</div>` : ''}${ax && ax.text ? `<div class="gx-ai">${mdDeep(ax.text)}</div>` : ''}` : '';
    const alts = q.t !== 'mcq' && q.t !== 'match' && q.t !== 'cz' && q.a.length > 1 ? ` <span class="muted small">(cũng chấp nhận: ${esc(q.a.slice(1).filter(x => !/^(no pronoun|none|x|0)$/i.test(x)).map(x => x === '-' ? 'bỏ trống' : x).join(' / '))})</span>` : '';
    /* gợi ý tiếng Việt trong ngoặc ở cuối câu: ẩn khỏi câu, chạm 💡 mới hiện (gợi ý từ gốc tiếng Anh như "(legal)" vẫn giữ) */
    const tipM = typeof q.q === 'string' && q.q.match(/\s*\(([^()]*[^\x00-\x7F][^()]*)\)\s*$/), qq = tipM ? q.q.slice(0, tipM.index) : q.q, tipOn = tipM && (chk || (ui.gm.hn || {})[i]);
    const tipB = !tipM ? '' : tipOn ? ` <span class="gtip-t">💡 ${esc(tipM[1])}</span>` : (q.hint ? '' : ` <button class="gtip" data-act="gmHint" data-i="${i}" title="Xem gợi ý" aria-label="Xem gợi ý">💡</button>`);
    return `<div class="gq ${chk ? (ok ? 'ok' : 'bad') : ''}"><div class="gqq"><b>${i + 1}.</b> ${kind ? `<span class="gkind">${kind}</span> ` : ''}${inl ? esc(qq).replace(/_{3,}/, () => inl) : esc(qq)}${tipB}</div>${pre}${body}${chk ? expHtml(q, i, v, ok, status, alts) + aib : ''}</div>`;
  };
  /* v87: tab Bài tập kiểu "theo dạng" — cột trái chọn dạng bài, mỗi bài một trang, Kiểm tra / Đáp án / Xoá hết,
     giải thích chi tiết gập lại, chuyển bài trước/sau, danh sách bài đánh số (màu theo điểm). */
  const KND = [['dien', '✏️', 'Điền từ chỗ trống'], ['chon', '🔘', 'Chọn đáp án đúng'], ['viet', '✍️', 'Viết câu'], ['sua', '🛠', 'Sửa lỗi sai'], ['xep', '🧩', 'Sắp xếp thành câu'], ['doc', '📖', 'Đọc hiểu'], ['nghe', '🎧', 'Nghe và chép']];
  const kindOf = s => {
    if (s._orig) s = s._orig; if (s.kind) return s.kind;
    const t = s.title || '';
    if (/^Điền/i.test(t)) return 'dien'; if (/^(Chọn|Nối cột)/i.test(t)) return 'chon'; if (/^(Sửa|Tìm lỗi)/i.test(t)) return 'sua';
    if (/^(Viết|Gộp|Kết hợp|Nối câu|Biến đổi|Rút gọn)/i.test(t)) return 'viet'; if (/^(Sắp xếp|Xếp)/i.test(t)) return 'xep'; if (/^Nghe/i.test(t)) return 'nghe'; if (/^Đọc/i.test(t)) return 'doc';
    const c = {}; (s.items || []).forEach(q => { const k = q.ls || q.au || q.t === 'dict' ? 'nghe' : q.rd ? 'doc' : q.t === 'mcq' || q.t === 'match' ? 'chon' : q.t === 'cz' ? (q.b.every(b => b.o) ? 'chon' : 'dien') : q.t === 'fx' || q.t === 'fix' ? 'sua' : q.t === 'order' ? 'xep' : q.t === 'comb' || q.t === 'rew' || q.t === 'short' ? 'viet' : 'dien'; c[k] = (c[k] || 0) + 1; });
    return Object.keys(c).sort((a, b) => c[b] - c[a])[0] || 'dien';
  };
  const byKind = (g, k) => gSets(g).map((s, i) => i).filter(i => kindOf(gSets(g)[i]) === k).sort((a, b) => lvOf(g, a) - lvOf(g, b) || a - b);
  const kindSeq = g => KND.flatMap(k => byKind(g, k[0]));
  const autoOn = () => { try { return localStorage.getItem('gm.auto') !== '0'; } catch (e) { return true; } };
  const exView = (g, head) => {
    const G = ui.gm, GS = gSets(g); if (!GS.length) return head + '<div class="panel"><p>Chủ điểm này chưa có bài tập.</p></div>';
    if (!GS[G.set]) G.set = kindSeq(g)[0];
    const cur = kindOf(GS[G.set]); G.kind = cur;
    const R = (S.gmRes || {})[g.id] || {}, ids = byKind(g, cur), pos = ids.indexOf(G.set), set = GS[G.set], qs = set.items;
    const nav = KND.map(k => { const L = byKind(g, k[0]); if (!L.length) return ''; const d = L.filter(i => R[i] != null).length, all = d === L.length; return `<button class="gx4-k ${k[0] === cur ? 'on' : ''}" data-act="gmKind" data-k="${k[0]}"><span class="gx4-ic ${all ? 'ok' : ''}">${all ? '✓' : k[1]}</span><span class="gx4-kt"><b>Luyện tập:</b> ${k[2]}</span><small>${d}/${L.length}</small></button>`; }).join('');
    const sc = qs.reduce((s, q, i) => s + sOf(q, i), 0), tot = qs.reduce((s, q) => s + bl(q), 0), pct = tot ? Math.round(100 * sc / tot) : 0;
    const lv = lvOf(g, G.set), done = Object.keys(G.ans).filter(k => G.ans[k] !== '' && G.ans[k] != null).length;
    const tools = `<div class="gx4-tools"><button class="gx4-t pri" data-act="gmCheck" ${G.chk ? 'disabled' : ''}>✓ Chấm bài</button><button class="gx4-t" data-act="gmShow" ${G.chk ? 'disabled' : ''}>⚑ Đáp án</button><button class="gx4-t" data-act="gmReset">⊗ Xoá hết</button><label class="gx4-type" title="Bật nếu muốn tự gõ đáp án thay vì chạm chọn"><input type="checkbox" data-act="gmType" ${localStorage.getItem('gm.type') === '1' ? 'checked' : ''}> ⌨️ Gõ tay</label><span class="gx4-lv glvb lv${lv}">${GLV[lv][0]} ${GLV[lv][1].replace(/^Cấp \d · /, '')}</span></div>`;
    const top = `<div class="gx4-h"><span class="gx4-no">${KND.find(k => k[0] === cur)[2]} · Bài ${pos + 1}/${ids.length}</span><h3>${esc(set.title.replace(/^[^:]+:\s*/, ''))}</h3>${set.ins ? `<p class="gx4-ins">${safe(set.ins)}</p>` : ''}</div>`;
    const res = G.chk ? `<div class="gx4-res ${pct >= 80 ? 'good' : pct >= 50 ? 'mid' : 'low'}"><b>${sc}/${tot} đúng · ${pct}%</b><span>${pct === 100 ? 'Tuyệt vời! 🎉' : pct >= 80 ? 'Rất tốt, xem lại câu sai nhé.' : 'Mở giải thích bên dưới để hiểu vì sao.'}</span></div><button class="gx4-exb" data-act="gmExp">${G.exOpen !== false ? '▴ Ẩn giải thích chi tiết' : '▾ Hiện giải thích chi tiết'}</button>` : `<div class="gx4-cnt"><button class="gx4-chk" data-act="gmCheck">✓ Chấm bài · đã làm ${done}/${qs.length} câu</button><div class="small muted">Chấm xong sẽ hiện đáp án, nghĩa câu và giải thích từng câu.</div></div>`;
    const box = ids.map((i, n) => { const r = R[i]; return `<button class="gx4-n ${i === G.set ? 'on' : ''} ${r == null ? '' : r >= 80 ? 'good' : r >= 50 ? 'mid' : 'low'}" data-act="gmSet" data-i="${i}" title="${esc(GS[i].title)}${r != null ? ' · ' + r + '%' : ''}">${r != null ? '<i>✓</i>' : ''}${n + 1}</button>`; }).join('');
    const seq = kindSeq(g), sp = seq.indexOf(G.set);
    const pager = `<div class="gx4-card gx4-pg"><div class="gx4-pgr"><button class="gx4-t" data-act="gmPrev" ${sp <= 0 ? 'disabled' : ''}>‹ Bài trước</button><label class="gx4-sw"><input type="checkbox" data-act="gmAuto" ${autoOn() ? 'checked' : ''}><span></span>Tự chuyển bài khi đúng hết</label><button class="gx4-t" data-act="gmNext" ${sp >= seq.length - 1 ? 'disabled' : ''}>Bài sau ›</button></div><div class="gx4-lbl">Danh sách bài tập:</div><div class="gx4-nums">${box}</div></div>`;
    const nAll = GS.length, nDone = GS.filter((s, i) => R[i] != null).length, pAll = nAll ? Math.round(100 * nDone / nAll) : 0;
    return head + `<div class="gx4"><aside class="gx4-nav"><div class="gx4-prog"><b>${nDone === nAll ? '✓ ' : ''}Đã làm ${nDone}/${nAll} bài · ${pAll}%</b><div class="gx4-pbar"><i style="width:${pAll}%"></i></div></div>${nav}</aside><div class="gx4-main"><div class="gx4-card">${tools}${top}<div class="gx4-body ${G.exOpen !== false ? '' : 'noexp'}">${qs.map((q, i) => qHtml(q, i, i > 0 && qs[i - 1].ctx === q.ctx)).join('')}</div>${res}</div>${pager}</div></div>`;
  };
  VIEWS.gm = () => {
    const all = S.grammar || [], G = ui.gm;
    if (!all.length) return `<h1>Ngữ pháp</h1><div class="panel"><p>Chưa có bài ngữ pháp. Gói <code>pack_grammar_modals_lentrinh.json</code> sẽ tự nạp khi bạn mở web qua mạng, hoặc nhập thủ công ở trang Chủ đề.</p></div>`;
    const g = curG();
    if (!g) {
      return `<h1>Ngữ pháp</h1><p class="muted" style="margin-top:0">Lý thuyết đầy đủ công thức kèm ví dụ, bảng so sánh và bài tập có giải thích từng đáp án.</p>${all.map(x => { const r = (S.gmRes || {})[x.id] || {}, done = Object.keys(r).length, tot = gSets(x).length; return `<button class="ltcard" data-act="gmOpen" data-id="${esc(x.id)}" style="text-align:left"><span class="secb">${esc(x.band || '')}</span><b style="font-size:18px">${esc(x.title)}</b><div class="muted">${esc(x.vi || '')}</div><div class="small muted" style="margin-top:6px">${esc(x.intro || '')}</div><div class="small" style="margin-top:6px">${tot} bài tập · đã làm ${done}/${tot}</div></button>`; }).join('')}`;
    }
    const tabs = [['theory', '📖 Lý thuyết'], ['sum', '🗂 Bảng tóm tắt'], ['ex', '✏️ Bài tập']].map(t => `<button class="${G.tab === t[0] ? 'on' : ''}" data-act="gmTab" data-t="${t[0]}">${t[1]}</button>`).join('');
    const head = `<div class="row" style="margin-bottom:8px"><button class="btn sm" data-act="gmBack">← Danh sách</button></div><h1 style="margin-bottom:2px">${esc(g.title)}</h1><p class="muted" style="margin-top:0">${esc(g.vi || '')}</p><div class="bt" style="margin-bottom:14px">${tabs}</div>`;
    if (G.tab === 'theory') {
      const toc = g.theory.map((b, i) => b.t === 'h' ? `<button class="btn sm" data-act="gmJump" data-i="${i}">${esc(b.x.replace(/^\d+\.\s*/, '').slice(0, 34))}</button>` : '').join('');
      return head + `<div class="panel"><div class="small muted" style="margin-bottom:6px">Nhảy tới mục:</div><div class="row">${toc}</div></div><div class="panel gth">${g.theory.map(block).join('')}</div>`;
    }
    if (G.tab === 'sum') return head + `<div class="panel"><div class="gtab"><table><tr><th>Mục</th><th>Cách dùng / công thức</th><th>Ví dụ</th></tr>${(g.summary || []).map(r => `<tr><td><b>${esc(r[0])}</b></td><td>${esc(r[1])}</td><td>${esc(r[2])} ${spk(r[2])}</td></tr>`).join('')}</table></div></div>`;
    if (G.tab === 'ex') return exView(g, head);
    let qs = itemsOf(g), setTabs = '';
    if (G.tab === 'ex') { const R = (S.gmRes || {})[g.id] || {}, GS = gSets(g), ord = lvOrder(g); setTabs = [1, 2, 3].map(lv => { const ids = ord.filter(i => lvOf(g, i) === lv); return ids.length ? `<div class="glv"><span class="glvb lv${lv}">${GLV[lv][0]} ${GLV[lv][1]}</span><div class="bt">${ids.map(i => `<button class="${G.set === i ? 'on' : ''}" data-act="gmSet" data-i="${i}" title="${esc(GS[i].title)}">${(f0 => f0 ? f0.ls ? '🎧' : f0.au ? '🎧' : f0.rd ? '📖' : f0.t === 'comb' ? '🔀' : f0.t === 'rew' ? '♻️' : '' : '')(GS[i].items[0])}${i + 1}${R[i] != null ? ' · ' + R[i] + '%' : ''}</button>`).join('')}</div></div>` : ''; }).join('') + `<p><b>${esc(GS[G.set].title)}</b> <span class="glvb lv${lvOf(g, G.set)}">${GLV[lvOf(g, G.set)][0]} ${GLV[lvOf(g, G.set)][1]}</span></p>${GS[G.set].ins ? `<div class="gins">${safe(GS[G.set].ins)}</div>` : ''}`; }
    else if (!qs.length) return head + `<div class="panel"><p>Ôn tổng hợp: 20 câu ngẫu nhiên trộn từ các bài tập. Chọn mức độ:</p><div class="row"><button class="btn" data-act="gmMix" data-lv="1">🟢 Cơ bản</button><button class="btn" data-act="gmMix" data-lv="2">🟡 Trung bình</button><button class="btn" data-act="gmMix" data-lv="3">🔴 Nâng cao</button><button class="btn pri" data-act="gmMix" data-lv="0">🎲 Tất cả</button></div></div>`;
    else setTabs = `<p><b>Ôn tổng hợp: 20 câu ngẫu nhiên</b></p>`;
    const sc = qs.reduce((s, q, i) => s + sOf(q, i), 0), tot = qs.reduce((s, q) => s + bl(q), 0), pct = tot ? Math.round(100 * sc / tot) : 0;
    return head + setTabs + qs.map((q, i) => qHtml(q, i, i > 0 && qs[i - 1].ctx === q.ctx)).join('') + `<div class="row" style="margin:14px 0">${G.chk ? `<b style="font-size:18px">Kết quả: ${sc}/${tot} (${pct}%)</b><button class="btn" data-act="gmReset">↻ Làm lại</button>${G.tab === 'ex' && lvOrder(g).indexOf(G.set) < gSets(g).length - 1 ? '<button class="btn pri" data-act="gmNext">Bài tiếp theo →</button>' : ''}${G.tab === 'mix' ? `<button class="btn pri" data-act="gmMix" data-lv="${G.mixLv || 0}">🎲 Bộ 20 câu mới</button><button class="btn" data-act="gmTab" data-t="mix">Đổi mức độ</button>` : ''}` : `<button class="btn pri big" data-act="gmCheck">Kiểm tra đáp án</button><button class="btn" data-act="gmShow">👁 Xem đáp án</button><span class="small muted">Đã trả lời ${Object.keys(G.ans).filter(k => G.ans[k] !== '').length}/${qs.length}</span>`}</div>`;
  };
  const reset = () => { ui.gm.ans = {}; ui.gm.chk = false; ui.gm.pk = {}; ui.gm.hn = {}; ui.gm.aiX = {}; };
  const keep = fn => { const y = window.scrollY; fn(); render(); window.scrollTo(0, y); };
  const setOrd = i => { const q = itemsOf(curG())[i], W = ordWords(q), pk = ui.gm.pk[i] || []; ui.gm.ans[i] = pk.map(w => W[w].t).join(' '); };
  Object.assign(ACT, {
    gmOpen: el => { Object.assign(ui.gm, { id: el.dataset.id, tab: 'theory', set: 0, mix: null }); reset(); render(); window.scrollTo(0, 0); },
    gmBack: () => { ui.gm.id = null; render(); },
    gmTab: el => { ui.gm.tab = el.dataset.t; reset(); ui.gm.mix = null; render(); window.scrollTo(0, 0); },
    gmSet: el => { ui.gm.set = +el.dataset.i; reset(); render(); },
    gmNext: () => { const o = kindSeq(curG()); ui.gm.set = o[Math.min(o.length - 1, o.indexOf(ui.gm.set) + 1)]; reset(); render(); window.scrollTo(0, 0); },
    gmPrev: () => { const o = kindSeq(curG()); ui.gm.set = o[Math.max(0, o.indexOf(ui.gm.set) - 1)]; reset(); render(); window.scrollTo(0, 0); },
    gmKind: el => { const g = curG(), L = byKind(g, el.dataset.k), R = (S.gmRes || {})[g.id] || {}; ui.gm.set = L.find(i => R[i] == null) ?? L[0]; reset(); render(); window.scrollTo(0, 0); },
    gmExp: () => keep(() => { ui.gm.exOpen = ui.gm.exOpen === false; }),
    gmAuto: el => { try { localStorage.setItem('gm.auto', el.checked ? '1' : '0'); } catch (e) { } },
    gmType: el => { try { localStorage.setItem('gm.type', el.checked ? '1' : '0'); } catch (e) { } keep(() => { ui.gm.ans = {}; ui.gm.chk = false; ui.gm.pk = {}; }); },
    gmReset: () => { reset(); if (ui.gm.tab === 'mix') { /* giữ bộ câu hiện tại */ } render(); window.scrollTo(0, 0); },
    gmMix: el => { const g = curG(), lv = +((el && el.dataset && el.dataset.lv) || 0); ui.gm.mixLv = lv; const pool = gSets(g).flatMap((s, i) => (!lv || lvOf(g, i) === lv) ? s.items.filter(it => !it.ls && !it.au && (!it.ctx || it.ctx.length < 260)) : []); ui.gm.mix = shuffle(pool).slice(0, 20); reset(); render(); window.scrollTo(0, 0); },
    gmShow: () => { ui.gm.chk = true; render(); viFetch(itemsOf(curG()).map(q => fullOf(q).replace(/^B: /, ''))).then(x => { if (x) keep(() => { }); }); },
    gmHint: el => keep(() => { (ui.gm.hn = ui.gm.hn || {})[+el.dataset.i] = 1; }),
    gmSay: el => { const q = itemsOf(curG())[+el.dataset.i]; if (!q) return; const m = el.dataset.m, t = String(m.slice(0, 2) === 'au' ? q.au : q.ctx).replace(/(^|\n)\s*[A-Z][A-Za-z ]{0,14}:\s*/g, '$1').replace(/\n+/g, '. '); if (tts) speechSynthesis.cancel(); speak(t, /s$/.test(m) ? 0.62 : 0.88); },
    gmAI: async el => {
      const i = +el.dataset.i, g = curG(), q = itemsOf(g)[i]; if (!q) return; const X = ui.gm.aiX = ui.gm.aiX || {}; if (X[i] && X[i].busy) return; const v = ui.gm.ans[i];
      const text = aiPrompt(g, q, i, v);
      X[i] = { busy: true }; keep(() => { });
      try { if (!window.AI || !AI.api) throw new Error('Trợ lý AI chưa sẵn sàng.'); const j = await AI.api({ task: 'explain', deep: true, text, quality: 'fast' }); X[i] = { text: j.text || 'AI không trả lời.' }; if (j.text) { GDP[deepK(g, q)] = j.text; try { localStorage.setItem('gm.deep.v1', JSON.stringify(GDP)); } catch (e) { } } } catch (e) { X[i] = { err: e.message }; }
      keep(() => { });
    },
    gmPick: el => keep(() => { const i = +el.dataset.i; ui.gm.pk = ui.gm.pk || {}; (ui.gm.pk[i] = ui.gm.pk[i] || []).push(+el.dataset.w); setOrd(i); }),
    gmUnpick: el => keep(() => { const i = +el.dataset.i; ui.gm.pk[i].splice(+el.dataset.p, 1); setOrd(i); }),
    gmClear: el => keep(() => { const i = +el.dataset.i; ui.gm.pk[i] = []; setOrd(i); }),
    gmJump: el => { const t = document.getElementById('gmh' + el.dataset.i); if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' }); },
    gmCheck: () => {
      const g = curG(), qs = itemsOf(g); ui.gm.chk = true; const pct = Math.round(100 * qs.reduce((s, q, i) => s + sOf(q, i), 0) / qs.reduce((s, q) => s + bl(q), 0));
      if (ui.gm.tab === 'ex') { S.gmRes = S.gmRes || {}; const r = S.gmRes[g.id] = S.gmRes[g.id] || {}; r[ui.gm.set] = Math.max(r[ui.gm.set] || 0, pct); }
      try { if (window.IELTS) qs.forEach((q, i) => IELTS.res({ src: 'gm', ref: g.id, title: g.title }, Object.assign({}, q, { q: (q.s ? q.s + ' — ' : '') + q.q, a: q.t === 'mcq' ? q.a : [ansText(q)], o: q.o || [] , t: q.t === 'mcq' ? 'mcq' : 'fill' }), q.t === 'mcq' ? ui.gm.ans[i] : String(Array.isArray(ui.gm.ans[i]) ? ui.gm.ans[i].join(',') : (ui.gm.ans[i] || '')), okOf(q, i))); } catch (e) { }
      try { bump('gm'); } catch (e) { } save(); render(); window.scrollTo(0, 0); afterCheck();
      if (ui.gm.tab === 'ex' && pct === 100 && autoOn()) { const s0 = ui.gm.set, o = kindSeq(g); if (o.indexOf(s0) < o.length - 1) setTimeout(() => { if (ui.view === 'gm' && ui.gm.set === s0 && ui.gm.chk) ACT.gmNext(); }, 1800); }
    },
  });
  document.addEventListener('change', e => { const d = e.target.dataset || {}; if (d.gq != null) ui.gm.ans[d.gq] = e.target.value; if (d.cz != null) { const [i, j] = d.cz.split(':').map(Number), q = itemsOf(curG())[i]; const arr = Array.isArray(ui.gm.ans[i]) ? ui.gm.ans[i].slice() : q.b.map(() => ''); arr[j] = e.target.value; ui.gm.ans[i] = arr; } if (d.gm != null) { const [i, j] = d.gm.split(':').map(Number), q = itemsOf(curG())[i]; const arr = Array.isArray(ui.gm.ans[i]) ? ui.gm.ans[i].slice() : q.l.map(() => ''); arr[j] = e.target.value; ui.gm.ans[i] = arr; } });
  document.addEventListener('input', e => { const d = e.target.dataset || {}; if (d.gf != null) ui.gm.ans[d.gf] = e.target.value; if (d.cz != null) { const [i, j] = d.cz.split(':').map(Number), q = itemsOf(curG())[i]; const arr = Array.isArray(ui.gm.ans[i]) ? ui.gm.ans[i].slice() : q.b.map(() => ''); arr[j] = e.target.value; ui.gm.ans[i] = arr; } });
})();

const SEED_PACKS = ['pack_vocab_ielts_reading_lentrinh.json', 'pack_vocab_ielts_bio_lentrinh.json', 'pack_vocab_ielts_space_lentrinh.json', 'pack_grammar_modals_lentrinh.json', 'pack_grammar_verbforms_lentrinh.json', 'pack_grammar_conj_lentrinh.json', 'pack_grammar_present_lentrinh.json', 'pack_grammar_past_lentrinh.json', 'pack_grammar_perfect_lentrinh.json', 'pack_grammar_future_lentrinh.json', 'pack_grammar_nouns_lentrinh.json', 'pack_grammar_determiners_lentrinh.json', 'pack_grammar_pronouns_lentrinh.json', 'pack_grammar_adjectives_lentrinh.json', 'pack_grammar_comparison_lentrinh.json', 'pack_grammar_prepositions_lentrinh.json', 'pack_grammar_phrasal_lentrinh.json', 'pack_grammar_clauses_lentrinh.json', 'pack_grammar_relative_lentrinh.json', 'pack_grammar_conditionals_lentrinh.json', 'pack_vocab_phrasal_lentrinh.json', 'pack_lessons_lentrinh.json', 'pack_ielts_lentrinh.json', 'pack_levels_lentrinh.json', 'pack_articles_lentrinh.json', 'pack_family_lentrinh.json', 'pack_child_development_lentrinh.json', 'pack_travel_lentrinh.json', 'pack_health_lentrinh.json'];
(async function seedPacks() {
  if (!/^https?:/.test(location.protocol)) return;
  S.seeded = S.seeded || {}; let changed = false;
  for (const f of SEED_PACKS) {
    try {
      const r = await fetch(f + '?v=' + Date.now(), { cache: 'no-store' }); if (!r.ok) continue;
      const txt = await r.text(), sig = String(txt.length); if (S.seeded[f] === sig) continue;
      const res = importPack(JSON.parse(txt)); if (res && !res.err) { S.seeded[f] = sig; changed = true; }
    } catch (e) { /* bỏ qua file thiếu */ }
  }
  if (changed) { save(); render(); }
})();

/* ---------- Khôi phục phiên học khi trang bị tải lại (trình duyệt tự thu hồi tab, mở lại PWA…) ----------
   Mỗi lần vẽ lại màn hình, ghi nhanh: đang ở màn nào + phần thẻ/câu còn lại của phiên. Cùng ngày thì mở lại sẽ học tiếp đúng chỗ. */
let RBOOT = false; const RKEY = 'hocdi.resume.v1', RVIEWS = ['cards', 'sent', 'gm', 'vx', 'tp', 'dc', 'shadow', 'noted', 'ipa'];
function saveResume() {
  if (!RBOOT) return;
  if (!ui.view || ui.view === 'home') { localStorage.removeItem(RKEY); return; }
  const r = { day: today(), at: Date.now(), view: ui.view, tid: ui.tid, stid: ui.stid };
  if (ui.view === 'cards' && ui.cs) { const c = ui.cs; if (c.done || c.empty) { localStorage.removeItem(RKEY); return; } r.cs = { keys: c.queue.slice(c.i).map(k => [k.tp.id, k.w.w, k.ty]), lrn: (c.lrn || []).map(l => ({ k: [l.k.tp.id, l.k.w.w, l.k.ty], due: l.due })), n: c.n, again: c.again, fresh: c.fresh, total: c.total }; }
  else if (ui.view === 'cards') return;
  if (ui.view === 'sent' && ui.ss) { const c = ui.ss; if (c.done || c.empty) { localStorage.removeItem(RKEY); return; } r.ss = { keys: c.queue.slice(c.i).map(k => [k.tp.id, (k.base || k.q).vi]), n: c.n, again: c.again, fresh: c.fresh, total: c.total }; }
  else if (ui.view === 'sent') return;
  if (ui.view === 'gm' && ui.gm) r.gm = { id: ui.gm.id, tab: ui.gm.tab, set: ui.gm.set };
  try { localStorage.setItem(RKEY, JSON.stringify(r)); } catch (e) { }
}
function restoreResume() {
  let r = null; try { r = JSON.parse(localStorage.getItem(RKEY) || 'null'); } catch (e) { }
  if (!r || r.day !== today() || RVIEWS.indexOf(r.view) < 0 || !VIEWS[r.view]) return false;
  try {
    if (r.tid) ui.tid = r.tid; if (r.stid) ui.stid = r.stid;
    if (r.view === 'cards') {
      if (!r.cs) return false; const queue = [], find = key => { const tp = S.topics.find(t => t.id === key[0]); const c = tp && cardsOf(tp).find(c => c.w.w === key[1]); if (c && c.s.b > 0 && okR(c.s) >= OKR && key[2] && (key[2] !== 'c' || clozeOf(c.w))) c.ty = key[2]; return c; };
      r.cs.keys.forEach(k => { const c = find(k); if (c) queue.push(c); });
      const lrn = (r.cs.lrn || []).map(l => { const c = find(l.k); return c && { k: c, due: l.due }; }).filter(Boolean);
      if (!queue.length && !lrn.length) return false;
      ui.cs = { queue, i: 0, flipped: false, res: null, val: '', n: r.cs.n || 0, again: r.cs.again || 0, fresh: r.cs.fresh || 0, total: r.cs.total, done: !queue.length && !lrn.length, empty: false, q: { due: [], fresh: [], totalNew: 0 }, lrn };
      pull(ui.cs); if (!queue.length) ui.cs.done = !ui.cs.wait && !lrn.length;
    } else if (r.view === 'sent') {
      if (!r.ss) return false; const queue = [];
      r.ss.keys.forEach(k => { const tp = S.topics.find(t => t.id === k[0]); const c = tp && sentsOf(tp).find(x => x.q.vi === k[1]); if (c) queue.push(vary(c)); });
      if (!queue.length) return false;
      ui.ss = { queue, i: 0, res: null, n: r.ss.n || 0, again: r.ss.again || 0, fresh: r.ss.fresh || 0, total: r.ss.total, done: false, empty: false };
    } else if (r.view === 'gm' && r.gm && r.gm.id) {
      ui.gm = { id: r.gm.id, tab: r.gm.tab || 'theory', set: r.gm.set || 0, ans: {}, chk: false, mix: null };
    }
    ui.view = r.view; setTimeout(() => toast('Đã khôi phục phiên học đang dở hôm nay. Tiếp tục nhé!'), 600);
    return true;
  } catch (e) { console.error(e.stack); return false; }
}
restoreResume();
render();
RBOOT = true; try { saveResume(); } catch (e) { }
/* ---------- Bài tập từ vựng tự sinh (vx.js) ---------- */
if (window.VX) {
  /* Bài tập dùng câu RIÊNG (w.xs hoặc câu đầy đủ trong "Cụm hay gặp"), không lặp câu ví dụ trên thẻ. */
  const xsEn = w => { const X = window.XSEN && window.XSEN[String(w.w).toLowerCase()]; if (X) return { en: X[0], vi: X[1] }; if (w.xs && w.xs[0]) return w.xs[0]; const c = (w.coll || []).find(c => c.trim().split(/\s+/).length >= 5 && /[.?!]$/.test(c.trim()) && c.trim() !== String(w.ex || '').trim()); return c ? { en: c.trim(), vi: '' } : null; };
  VX.init({ lang: 'en', say: t => speak(t), rerender: () => { if (ui.view === 'vx' || ui.view === 'tp') render(); }, items: () => S.topics.flatMap(tp => tp.words.map(w => ({ id: tp.id + '|' + w.w, grp: tp.id, grpName: tp.name, t: w.w, r: w.ipa || '', m: w.vi, pos: w.pos || '', ex: (xsEn(w) || {}).en || '', exR: '', exM: (xsEn(w) || {}).vi || '', note: '' }))) });
  VIEWS.vx = () => VX.launcher();
}
if (window.AI) { AI.init({ lang: 'en', rerender: () => { if (ui.view === 'ai') { const s = window.scrollY; render(); window.scrollTo(0, s); } } }); VIEWS.ai = () => AI.view(); }
if (window.SRS) { SRS.onReady(() => { try { render(); } catch (e) { } }); SRS.onFail(() => { try { render(); } catch (e) { } }); }

/* Đã gỡ khỏi menu: Đoạn văn, Đặt câu, Nghe hiểu, Chép chính tả (dữ liệu cũ vẫn được giữ nguyên trong máy). */
['passage', 'sent', 'lc', 'dict'].forEach(k => { VIEWS[k] = () => { ui.view = 'dash'; return VIEWS.dash ? VIEWS.dash() : VIEWS.home(); }; });
VIEWS.vx = () => { ui.view = 'home'; return VIEWS.home(); }; /* Bài tập từ vựng nằm trong từng thẻ, không còn mục riêng */
