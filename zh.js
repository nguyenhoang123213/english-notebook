'use strict';
/* Khu học tiếng Trung: thẻ từ vựng (7 mốc nhớ), ngữ pháp và bài tập theo buổi. Dữ liệu lưu riêng ở khóa zh.v1 */
const KEY = 'zh.v1', INT = [0, 60e3, 300e3, 600e3, 864e5, 3 * 864e5, 7 * 864e5, 30 * 864e5];
const LVN = ['', 'Khó', 'Khá khó', 'Nhẹ nhớ', 'Nhớ', 'Nhớ dai', 'Nhớ siêu dai', 'Khắc cốt ghi tâm'], LVT = ['', '1 phút', '5 phút', '10 phút', '1 ngày', '3 ngày', '7 ngày', '1 tháng'];
const SEED = ['zh_pack_hsk2_b1.json', 'zh_pack_hsk2_b2.json'];
const $ = (s, r = document) => r.querySelector(s), esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const today = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
const blank = () => ({ lessons: [], cards: {}, day: {}, res: {}, hw: {}, seeded: {}, settings: { newPerDay: 15, py: true, rate: 0.8 } });
let S = blank();
try { const j = JSON.parse(localStorage.getItem(KEY) || 'null'); if (j) { S = Object.assign(blank(), j); S.settings = Object.assign(blank().settings, j.settings || {}); } } catch (e) { }
Object.keys(S.cards).forEach(k => { const c = S.cards[k]; if (!c.st) { if (c.b >= 4) { c.st = 'R'; c.iv = [0, 0, 0, 0, 1, 3, 7, 30][c.b]; c.ease = 2.5; } else if (c.b > 0) { c.st = 'L'; c.iv = 0; c.ease = 2.5; } else c.st = 'N'; } });
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { } };
const dayRec = () => (S.day[today()] = S.day[today()] || { nw: 0, rv: 0 });
const ui = { view: 'home', lid: null, cs: null, ex: null, py: true, vi: true };

/* ---------- giọng đọc ---------- */
let tts = typeof speechSynthesis !== 'undefined';
const zhVoice = () => { try { const v = speechSynthesis.getVoices().filter(x => /^zh/i.test(x.lang)); return v.sort((a, b) => (/natural|online|google/i.test(b.name) ? 2 : 0) + (/zh[-_]CN/i.test(b.lang) ? 1 : 0) - (/natural|online|google/i.test(a.name) ? 2 : 0) - (/zh[-_]CN/i.test(a.lang) ? 1 : 0))[0] || null; } catch (e) { return null; } };
function say(t, r) { if (!tts) return; try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t), v = zhVoice(); u.lang = v ? v.lang : 'zh-CN'; if (v) u.voice = v; u.rate = r || S.settings.rate; speechSynthesis.speak(u); } catch (e) { } }
const stopSay = () => { try { speechSynthesis.cancel(); } catch (e) { } };

/* ---------- dữ liệu ---------- */
const L = () => S.lessons.slice().sort((a, b) => (a.course || '').localeCompare(b.course || '') || a.no - b.no);
const curL = () => S.lessons.find(l => l.id === ui.lid) || L()[0];
const cid = (l, w) => l.id + '|' + w.h, card = id => S.cards[id] || { b: 0, due: 0, st: 'N', iv: 0, ease: 2.5 };
const words = (lid, grp) => L().filter(l => !lid || lid === 'all' || l.id === lid).flatMap(l => l.vocab.filter(w => !grp || String(w.grp) === String(grp)).map(w => ({ l, w, id: cid(l, w) })));
const isDue = id => { const c = card(id); return c.b > 0 && c.due <= Date.now(); };
function importPack(j) {
  const ls = j && Array.isArray(j.lessons) ? j.lessons : []; let n = 0;
  ls.forEach(l => { if (!l.id || !Array.isArray(l.vocab)) return; const i = S.lessons.findIndex(x => x.id === l.id); if (i >= 0) S.lessons[i] = l; else S.lessons.push(l); n++; });
  return n;
}
async function seed() {
  if (!/^https?:/.test(location.protocol)) return; let ch = false;
  for (const f of SEED) { try { const r = await fetch(f + '?v=' + Date.now(), { cache: 'no-store' }); if (!r.ok) continue; const t = await r.text(), sig = String(t.length); if (S.seeded[f] === sig) continue; if (importPack(JSON.parse(t))) { S.seeded[f] = sig; ch = true; } } catch (e) { } }
  if (ch) { save(); render(); }
}

/* ---------- khung ---------- */
const TABS = [['home', '🏠 Tổng quan'], ['lesson', '📘 Buổi học'], ['cards', '🃏 Thẻ từ vựng'], ['text', '📖 Bài khóa'], ['grammar', '🧩 Ngữ pháp'], ['ex', '✏️ Bài tập'], ['vx', '🧩 Bài tập từ vựng'], ['ai', '🤖 Trợ lý AI']];
function go(v, lid) { stopSay(); ui.playing = false; if (lid) ui.lid = lid; ui.view = v; if (v === 'cards') ui.cs = null; if (v === 'ex') ui.ex = null; render(); window.scrollTo(0, 0); }
function render() {
  clearTimeout(ui.wt);
  $('#tabs').innerHTML = TABS.map(t => `<button class="${ui.view === t[0] ? 'on' : ''}" data-go="${t[0]}">${t[1]}</button>`).join('');
  const lessonBar = ui.view !== 'home' && S.lessons.length ? `<div class="row" style="margin-bottom:12px"><span class="muted small">Buổi học:</span><select data-act="pick">${L().map(l => `<option value="${esc(l.id)}" ${l.id === curL().id ? 'selected' : ''}>${esc(l.course)} · Buổi ${l.no} · ${esc(l.title)}</option>`).join('')}</select></div>` : '';
  $('#app').innerHTML = (VIEWS[ui.view] || VIEWS.home)(lessonBar);
}
const empty = () => '<div class="card"><b>Chưa có dữ liệu.</b><p class="muted">Đặt file <code>zh_pack_hsk2_b1.json</code> cạnh chinese.html rồi tải lại trang (Ctrl+F5), hoặc nhập gói dữ liệu ở trang Tổng quan.</p></div>';
const VIEWS = {};

/* ---------- tổng quan ---------- */
VIEWS.home = () => {
  const ws = words('all'), learned = ws.filter(x => card(x.id).b > 0).length, due = ws.filter(x => isDue(x.id)).length, mastered = ws.filter(x => card(x.id).st === 'R' && card(x.id).iv >= 3).length, left = Math.max(0, S.settings.newPerDay - dayRec().nw);
  const lessons = L().map(l => { const w = words(l.id), n = w.length, k = w.filter(x => card(x.id).b > 0).length, r = S.res[l.id]; return `<button class="card lcard" data-go="lesson" data-lid="${esc(l.id)}"><div class="row"><span class="tag">${esc(l.course)} · Buổi ${l.no}</span><span class="sp"></span>${r ? `<span class="small muted">Bài tập tốt nhất ${r.best}%</span>` : ''}</div><div class="hz cn" style="margin-top:8px">${esc(l.title)}</div><div class="muted">${esc(l.viTitle || '')}</div><div class="bar"><i style="width:${n ? Math.round(100 * k / n) : 0}%"></i></div><div class="small muted">${k}/${n} từ đã học · ${(l.grammar || []).length} điểm ngữ pháp · ${(l.exercises || []).length} câu bài tập</div></button>`; }).join('');
  return `<div class="hero"><div class="big cn">你好</div><div><h1>Chào mừng bạn quay lại!</h1><p>Hôm nay còn <b>${due}</b> từ cần ôn và <b>${left}</b> từ mới có thể học.</p></div></div>
  <h2>Tiến độ</h2><div class="grid"><div class="stat"><b>${learned}</b><small>Từ đã học / ${ws.length}</small></div><div class="stat"><b>${due}</b><small>Từ đến hạn ôn</small></div><div class="stat"><b>${mastered}</b><small>Từ nhớ dai (cách ôn từ 3 ngày)</small></div><div class="stat"><b>${S.lessons.length}</b><small>Buổi học</small></div></div>
  <div class="row" style="margin-top:14px"><button class="btn pri" data-go="cards" data-lid="${esc(curL() ? curL().id : '')}">🃏 Học thẻ ngay</button></div>
  <h2>Các buổi học</h2>${lessons || empty()}
  <h2>Cài đặt</h2><div class="card"><div class="row"><label>Số từ mới mỗi ngày <select data-act="npd">${[5, 10, 15, 20, 30].map(n => `<option ${n === S.settings.newPerDay ? 'selected' : ''}>${n}</option>`).join('')}</select></label><label>Tốc độ đọc <select data-act="rate">${[0.6, 0.7, 0.8, 0.9, 1].map(n => `<option value="${n}" ${n === S.settings.rate ? 'selected' : ''}>${n}x</option>`).join('')}</select></label><span class="sp"></span><label class="btn">📥 Nhập gói dữ liệu (.json)<input type="file" accept=".json" data-act="imp" hidden></label></div>${tts && !zhVoice() ? '<p class="small muted" style="margin:10px 0 0">Máy chưa có giọng tiếng Trung. Trên Edge hãy chọn giọng "Microsoft Xiaoxiao (Natural)", trên Chrome dùng giọng Google 普通话.</p>' : ''}</div>`;
};

/* ---------- buổi học ---------- */
VIEWS.lesson = bar => {
  const l = curL(); if (!l) return empty();
  const rows = l.vocab.map(w => { const c = card(cid(l, w)), st = c.b === 0 ? '<span class="tag">mới</span>' : `<span class="tag">${LVN[c.b]}</span>`; return `<tr><td class="hz cn">${esc(w.h)}</td><td class="py">${esc(w.p)}</td><td>${esc(w.m)}<div class="small muted">${esc(w.pos || '')}</div></td><td>${st}</td><td><button class="ico" data-say="${esc(w.h)}" title="Nghe">🔊</button></td></tr>`; }).join('');
  const hw = (l.homework || []).map((t, i) => `<label class="chk"><input type="checkbox" data-hw="${esc(l.id)}|${i}" ${S.hw[l.id + '|' + i] ? 'checked' : ''}><span>${esc(t)}</span></label>`).join('');
  const groups = Object.keys(l.groups || {}).map(g => `<button class="btn" data-go="cards" data-grp="${g}">${esc(l.groups[g])}</button>`).join('');
  return bar + `<h1 class="cn">${esc(l.title)}</h1><p class="muted" style="margin-top:-6px">${esc(l.course)} · Buổi ${l.no}${l.viTitle ? ' · ' + esc(l.viTitle) : ''}</p>
  <div class="row"><button class="btn pri" data-go="cards" data-grp="0">🃏 Học thẻ cả buổi</button>${groups}<button class="btn" data-go="text">📖 Bài khóa</button><button class="btn" data-go="grammar">🧩 Ngữ pháp</button><button class="btn" data-go="ex">✏️ Làm bài tập</button></div>
  <h2>Từ vựng (${l.vocab.length})</h2><div class="card" style="padding:6px 10px;overflow-x:auto"><table><tr><th>Hán tự</th><th>Pinyin</th><th>Nghĩa</th><th>Trạng thái</th><th></th></tr>${rows}</table></div>
  <h2>Câu mẫu trong bài</h2><div class="card">${(l.sentences || []).map(s => `<div class="ex1"><div class="row"><span class="hz cn">${esc(s.h)}</span><button class="ico" data-say="${esc(s.h)}">🔊</button></div><div class="py">${esc(s.p)}</div><div class="muted">${esc(s.vi)}</div></div>`).join('')}</div>
  <h2>Bài tập về nhà</h2><div class="card">${hw || '<span class="muted">Không có.</span>'}</div>`;
};

/* ---------- thẻ từ vựng: lập lịch kiểu Anki ---------- */
/* Lịch ôn do ts-fsrs tính (Learning steps 1m 10m, Relearning 10m, Review theo FSRS). Mỗi thẻ có 4 lịch tính trước, bấm nút nào chỉ lưu lịch của nút đó. */
const LRN_AHEAD = 20 * 60e3, D = 864e5, GN = { 1: 'Again', 2: 'Hard', 3: 'Good', 4: 'Easy' };
function pvOf(id) {
  if (!SRS.ok) return null; const C = ui.cs, c = S.cards[id] || card(id);
  if (!c.f && c.b >= 4 && c.iv) SRS.migrate(c, c.iv);
  if (!C.pv || C.pv.id !== id) C.pv = { id, p: SRS.preview(c, new Date()) }; return C.pv.p;
}
const scope = () => words(curL().id, ui.grp || 0);
const lrnCards = () => { const now = Date.now(); return scope().filter(x => { const c = card(x.id); return c.b > 0 && c.st === 'L' && c.due <= now + LRN_AHEAD; }).sort((a, b) => card(a.id).due - card(b.id).due); };
function buildSession() {
  const all = scope(), now = Date.now(), rev = shuffle(all.filter(x => { const c = card(x.id); return c.b > 0 && c.st !== 'L' && c.due <= now; })), left = Math.max(0, S.settings.newPerDay - dayRec().nw), fresh = all.filter(x => card(x.id).b === 0).slice(0, left);
  return { pool: rev.concat(fresh).map(x => x.id), info: { rev: rev.length, fresh: fresh.length, lrn: lrnCards().length, total: all.length, soon: all.filter(x => { const c = card(x.id); return c.b > 0 && c.st !== 'L' && c.due > now; }).length } };
}
const findW = id => { for (const l of S.lessons) for (const w of l.vocab) if (cid(l, w) === id) return { l, w }; return null; };
const mmss = ms => { const s = Math.max(0, Math.ceil(ms / 1000)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
VIEWS.cards = bar => {
  const l = curL(); if (!l) return empty();
  if (!ui.cs) { const b = buildSession(); ui.cs = { pool: b.pool, done: 0, flip: false, started: false, info: b.info, cur: null, force: null }; }
  const C = ui.cs, b = C.info, total = b.rev + b.fresh + b.lrn;
  if (!C.started) return bar + `<h1>Thẻ từ vựng</h1><div class="card"><p>Buổi <b>${l.no}</b>${ui.grp ? ' · ' + esc(l.groups[ui.grp]) : ''}: <b>${b.rev}</b> từ đến hạn ôn, <b>${b.fresh}</b> từ mới hôm nay, <b>${b.lrn}</b> từ đang học lại, <b>${b.soon}</b> từ chưa đến hạn (${b.total} từ tổng).</p><div class="row"><button class="btn pri" data-act="start" ${total ? '' : 'disabled'}>${total ? '▶ Bắt đầu (' + total + ' thẻ)' : 'Hôm nay đã xong'}</button><label class="small"><input type="checkbox" data-act="py" ${S.settings.py ? 'checked' : ''}> Hiện pinyin ở mặt trước</label></div></div>
  <div class="card"><b>Cách lặp lại (giống Anki)</b><ul class="muted small" style="margin:6px 0 0;padding-left:18px"><li><b>4 nút</b> Again, Hard, Good, Easy, phía trên mỗi nút là thời gian thẻ sẽ gặp lại.</li><li><b>Thẻ mới</b>: Learning steps <b>1m, 10m</b>. Again về bước đầu, Hard ở mức trung gian, Good sang bước kế, Easy tốt nghiệp ngay.</li><li><b>Review</b>: thuật toán <b>FSRS</b> (thư viện ts-fsrs) tính riêng cho từng thẻ. Bấm Again ở Review thì thẻ vào <b>Relearning 10m</b> rồi quay lại Review.</li><li>Thẻ chỉ hiện lại đúng giờ, không lặp theo số thẻ; ôn muộn thì tính theo thời điểm thực tế.</li></ul></div>`;
  const now = Date.now(), lr = lrnCards(), dueL = lr.filter(x => card(x.id).due <= now);
  let id = C.force || (dueL.length ? dueL[0].id : (C.pool[0] || null)); C.cur = id;
  const nNew = C.pool.filter(x => card(x).b === 0).length, nRev = C.pool.length - nNew, counts = `<span style="color:#2563eb">Mới ${nNew}</span> · <span style="color:#dc2626">Đang học ${lr.length}</span> · <span style="color:#16a34a">Ôn ${nRev}</span>`;
  if (!id) {
    if (lr.length) { const w = card(lr[0].id).due - now; ui.wt = setTimeout(() => { if (ui.view === 'cards') render(); }, Math.min(1000, Math.max(200, w))); return bar + `<div class="row small muted"><span>${counts}</span><span class="sp"></span><span>Đã làm ${C.done}</span></div><div class="card" style="text-align:center"><div class="score">⏳</div><h2>Thẻ tiếp theo sau ${mmss(w)}</h2><p class="muted">Bạn còn ${lr.length} thẻ đang học lại. App chờ đến đúng giờ để nhắc, giúp nhớ hiệu quả hơn là lặp lại ngay.</p><div class="row" style="justify-content:center"><button class="btn" data-act="early">Học sớm thẻ này</button><button class="btn" data-go="home">Nghỉ, về tổng quan</button></div></div>`; }
    return bar + `<div class="card" style="text-align:center"><div class="score">🎉</div><h2>Hoàn thành!</h2><p class="muted">Bạn đã hoàn tất ${C.done} thẻ. Các thẻ sẽ quay lại đúng lúc cần ôn.</p><div class="row" style="justify-content:center"><button class="btn pri" data-go="home">Về tổng quan</button><button class="btn" data-go="cards">Kiểm tra lại</button></div></div>`;
  }
  const f = findW(id), w = f.w, c = card(id);
  const front = `<div class="hanzi cn">${esc(w.h)}</div>${S.settings.py || C.flip ? `<div class="pinyin">${esc(w.p)}</div>` : ''}`;
  const back = C.flip ? `<div class="mean">${esc(w.m)}</div><div class="small muted">${esc(w.pos || '')}${w.note ? ' · ' + esc(w.note) : ''}</div>${w.ex ? `<div class="exbox"><div class="row"><span class="cn" style="font-size:19px">${esc(w.ex.h)}</span><button class="ico" data-say="${esc(w.ex.h)}">🔊</button></div><div class="py small">${esc(w.ex.p)}</div><div class="small muted">${esc(w.ex.vi)}</div></div>` : ''}` : '';
  const pv = C.flip ? pvOf(id) : null, grades = C.flip ? (pv ? `<div class="grades" style="grid-template-columns:repeat(4,1fr)">${[1, 2, 3, 4].map(g => `<button class="g${g}" data-grade="${g}"><small style="font-weight:800;color:inherit">${pv.rec[g].label}</small><b>${GN[g]}</b> (${g})</button>`).join('')}</div>` : `<p class="muted small">${SRS.err ? '⚠ ' + esc(SRS.err) : '⏳ Đang nạp thư viện FSRS...'}</p>`) : `<div class="row" style="justify-content:center;margin-top:12px"><button class="btn pri" data-act="flip">Hiện đáp án (Space)</button></div>`;
  return bar + `<div class="row small muted"><span>${counts}</span><span class="sp"></span><button class="btn sm" data-vx="word" data-id="${esc(id)}">✏️ Bài tập</button> <span>${c.b === 0 ? 'Từ mới' : c.st === 'L' ? 'Đang học lại' : 'Ôn tập'} · đã làm ${C.done}</span></div><div class="card fc">${front}<button class="ico" data-say="${esc(w.h)}" title="Nghe">🔊</button>${back}</div>${grades}`;
};
function grade(g) {
  const C = ui.cs; if (!C || !C.cur || !C.flip || !SRS.ok) return; const id = C.cur, c = S.cards[id] = S.cards[id] || { b: 0, due: 0, st: 'N', iv: 0, ease: 2.5, lapses: 0, n: 0 };
  let p = pvOf(id); if (Date.now() - p.now > 60000) p = SRS.preview(c, new Date()); /* ôn muộn: tính lại theo giờ thật */
  if (c.b === 0 && !c.f) dayRec().nw++; dayRec().rv++; if (C.pool[0] === id) C.pool.shift();
  SRS.apply(c, p, g); c.st = SRS.isLearning(c) ? 'L' : 'R'; c.iv = c.f.scheduled_days; c.n = (c.n || 0) + 1; if (g === 1) c.lapses = (c.lapses || 0) + 1;
  if (c.st === 'R') C.done++; C.force = null; C.flip = false; C.pv = null; save(); render();
}


/* ---------- bài khóa (hội thoại) ---------- */
function sayAll(lines) {
  if (!tts) return; try {
    speechSynthesis.cancel(); const v = zhVoice();
    lines.forEach(x => { const u = new SpeechSynthesisUtterance(x.h); u.lang = v ? v.lang : 'zh-CN'; try { if (v) u.voice = v; } catch (e) { } u.rate = S.settings.rate; u.pitch = x.s === 'A' ? 1 : 1.25; speechSynthesis.speak(u); });
  } catch (e) { }
}
VIEWS.text = bar => {
  const l = curL(); if (!l) return empty(); const T = l.texts || [];
  if (!T.length) return bar + `<h1>Bài khóa · Buổi ${l.no}</h1><div class="card"><p class="muted">Buổi này chưa có bài khóa.</p></div>`;
  const ti = Math.min(ui.ti || 0, T.length - 1), tx = T[ti], showPy = ui.tpy !== false, showVi = ui.tvi !== false, key = l.id + '|' + tx.id, ans = (ui.tans || {})[key] || {};
  const tabs = T.map((t, i) => `<button class="btn ${i === ti ? 'pri' : ''}" data-ti="${i}">${esc(t.title.split('：')[0])}</button>`).join('');
  const lines = tx.lines.map(x => `<div class="bub ${x.s === 'A' ? 'a' : 'b'}"><div class="who">${esc(x.s)}</div><div class="bd"><div class="row"><span class="cn" style="font-size:21px">${esc(x.h)}</span><button class="ico" data-say="${esc(x.h)}" title="Nghe câu này">🔊</button></div>${showPy ? `<div class="py small">${esc(x.p)}</div>` : ''}${showVi ? `<div class="small muted">${esc(x.vi)}</div>` : ''}</div></div>`).join('');
  const done = Object.keys(ans).length, ok = tx.quiz.filter((q, i) => ans[i] === q.a).length;
  const quiz = tx.quiz.map((q, qi) => `<div class="card"><b>Câu ${qi + 1}.</b> ${esc(q.q)}<div class="row" style="margin-top:8px">${q.o.map((o, oi) => { const sel = ans[qi] === oi, right = ans[qi] != null && oi === q.a; return `<button class="btn ${ans[qi] != null ? (right ? 'pri' : sel ? 'bad' : '') : ''}" data-tq="${qi}|${oi}" ${ans[qi] != null ? 'disabled' : ''}><span class="cn">${esc(o)}</span></button>`; }).join('')}</div>${ans[qi] != null ? `<p class="small ${ans[qi] === q.a ? '' : 'muted'}" style="margin:8px 0 0">${ans[qi] === q.a ? '✔ Đúng.' : '✘ Chưa đúng.'} Trong bài: <span class="cn">${esc(q.exp)}</span></p>` : ''}</div>`).join('');
  return bar + `<h1 class="cn">${esc(tx.title)}</h1><p class="muted" style="margin-top:-6px">${esc(tx.viTitle)} · ${esc(tx.scene)}</p><div class="row" style="margin-bottom:10px">${tabs}</div>
  <div class="row" style="margin-bottom:10px"><button class="btn pri" data-act="playall">▶ Nghe cả bài</button><button class="btn" data-act="stopall">⏹ Dừng</button><label class="small"><input type="checkbox" data-act="tpy2" ${showPy ? 'checked' : ''}> Pinyin</label><label class="small"><input type="checkbox" data-act="tvi2" ${showVi ? 'checked' : ''}> Nghĩa tiếng Việt</label></div>
  <p class="small muted" style="margin:0 0 10px">Mẹo luyện tập: tắt Pinyin và Nghĩa, nghe cả bài rồi tự đọc theo từng câu, sau đó bật lại để kiểm tra (đúng như bài tập về nhà "che pinyin và quay video"). Giọng A và B được đọc với âm điệu khác nhau.</p>
  <div class="dlg">${lines}</div><h2>Câu hỏi hiểu bài ${done ? `· ${ok}/${tx.quiz.length}` : ''}</h2>${quiz}${done === tx.quiz.length ? `<div class="row"><button class="btn" data-act="tredo">↻ Làm lại</button>${ti < T.length - 1 ? `<button class="btn pri" data-ti="${ti + 1}">Bài khóa tiếp theo →</button>` : ''}</div>` : ''}`;
};

/* ---------- ngữ pháp ---------- */
VIEWS.grammar = bar => {
  const l = curL(); if (!l) return empty();
  const g = (l.grammar || []).map((x, i) => `<div class="card"><span class="tag">Điểm ${i + 1}</span><h2 style="margin:8px 0 4px">${esc(x.title)}</h2><div class="formula cn">${esc(x.formula)}</div><ul>${(x.notes || []).map(n => `<li>${esc(n)}</li>`).join('')}</ul>${x.table ? `<div style="overflow-x:auto"><table><tr>${x.table.head.map(h => `<th>${esc(h)}</th>`).join('')}</tr>${x.table.rows.map(r => `<tr>${r.map((c, j) => `<td class="${j === 0 ? 'hz cn' : 'cn'}">${esc(c)}</td>`).join('')}</tr>`).join('')}</table></div>` : ''}<h3 style="margin:14px 0 4px">Ví dụ</h3>${x.examples.map(e => `<div class="ex1"><div class="row"><span class="hz cn">${esc(e.h)}</span><button class="ico" data-say="${esc(e.h)}">🔊</button></div>${ui.py ? `<div class="py">${esc(e.p)}</div>` : ''}${ui.vi ? `<div class="muted">${esc(e.vi)}</div>` : ''}</div>`).join('')}</div>`).join('');
  return bar + `<h1>Ngữ pháp · Buổi ${l.no}</h1><div class="row" style="margin-bottom:10px"><label class="small"><input type="checkbox" data-act="tpy" ${ui.py ? 'checked' : ''}> Hiện pinyin</label><label class="small"><input type="checkbox" data-act="tvi" ${ui.vi ? 'checked' : ''}> Hiện nghĩa</label><span class="sp"></span><button class="btn pri" data-go="ex">✏️ Làm bài tập</button></div>${g || '<div class="card muted">Buổi này chưa có ngữ pháp.</div>'}`;
};

/* ---------- bài tập ---------- */
function buildEx(l) {
  const V = l.vocab, pool = V.length >= 4 ? V : S.lessons.flatMap(x => x.vocab), qs = [];
  const pick = (w, key) => shuffle(pool.filter(x => x.h !== w.h && x[key] !== w[key])).slice(0, 3);
  shuffle(V).slice(0, 10).forEach((w, i) => {
    const t = ['m', 'h', 'p', 'l'][i % 4], d = pick(w, t === 'p' ? 'p' : t === 'h' ? 'h' : t === 'l' ? 'h' : 'm');
    if (t === 'm') qs.push({ k: 'v', p: 'Chọn nghĩa đúng của từ này', big: w.h, o: shuffle([w.m].concat(d.map(x => x.m))), a: w.m, say: w.h, exp: `${w.h} (${w.p}): ${w.m}` });
    else if (t === 'h') qs.push({ k: 'v', p: `Chọn chữ Hán cho nghĩa: “${w.m}”`, o: shuffle([w.h].concat(d.map(x => x.h))), a: w.h, han: 1, exp: `${w.h} (${w.p}): ${w.m}` });
    else if (t === 'p') qs.push({ k: 'v', p: 'Chọn pinyin đúng', big: w.h, o: shuffle([w.p].concat(d.map(x => x.p))), a: w.p, exp: `${w.h} đọc là ${w.p}` });
    else qs.push({ k: 'v', p: '🔊 Nghe và chọn chữ Hán', o: shuffle([w.h].concat(d.map(x => x.h))), a: w.h, han: 1, auto: w.h, exp: `${w.h} (${w.p}): ${w.m}` });
  });
  shuffle((l.exercises || []).filter(e => e.t === 'mcq')).forEach(e => { const ans = e.o[e.a]; qs.push({ k: 'g', p: e.q, o: shuffle(e.o), a: ans, han: 1, exp: e.exp || '' }); });
  shuffle((l.exercises || []).filter(e => e.t === 'order')).slice(0, 8).forEach(e => qs.push({ k: 'o', p: e.vi, tok: shuffle(e.tok.map((t, i) => ({ t, i }))), a: e.tok.join(''), exp: e.exp || '' }));
  return qs;
}
VIEWS.ex = bar => {
  const l = curL(); if (!l) return empty(); const E = ui.ex;
  if (!E) { const r = S.res[l.id], n = (l.exercises || []).length; return bar + `<h1>Bài tập · Buổi ${l.no}</h1><div class="card"><p>Bài tập gồm 3 phần: <b>từ vựng</b> (chọn nghĩa, pinyin, nghe chọn chữ), <b>ngữ pháp</b> (${(l.exercises || []).filter(e => e.t === 'mcq').length} câu điền từ) và <b>sắp xếp câu</b> (ghép các từ thành câu đúng). Mỗi câu có giải thích ngay sau khi trả lời.</p>${r ? `<p class="muted">Lần gần nhất ${r.last}%, tốt nhất ${r.best}% (${r.date}).</p>` : ''}<button class="btn pri" data-act="exstart" ${n || l.vocab.length ? '' : 'disabled'}>▶ Bắt đầu làm bài</button></div>`; }
  if (E.i >= E.qs.length) { const pct = Math.round(100 * E.score / E.qs.length); return bar + `<div class="card" style="text-align:center"><div class="score">${pct}%</div><h2>${E.score}/${E.qs.length} câu đúng</h2><p class="muted">${pct >= 85 ? 'Rất tốt!' : pct >= 60 ? 'Khá ổn, xem lại các câu sai.' : 'Hãy ôn lại thẻ từ vựng và ngữ pháp rồi làm lại nhé.'}</p><div class="row" style="justify-content:center"><button class="btn pri" data-act="exstart">↻ Làm lại</button>${E.wrong.length ? '<button class="btn" data-act="exwrong">Làm lại câu sai (' + E.wrong.length + ')</button>' : ''}<button class="btn" data-go="grammar">Xem ngữ pháp</button></div></div>${E.wrong.length ? `<div class="card"><b>Các câu sai</b>${E.wrong.map(q => `<div class="ex1"><div class="small muted">${esc(q.p)}</div><div class="cn"><b>${esc(q.a)}</b></div><div class="small muted">${esc(q.exp)}</div></div>`).join('')}</div>` : ''}`; }
  const q = E.qs[E.i], pg = `<div class="row small muted"><span>Câu ${E.i + 1}/${E.qs.length}</span><span class="sp"></span><span>Đúng ${E.score}</span></div><div class="bar"><i style="width:${Math.round(100 * E.i / E.qs.length)}%"></i></div>`;
  if (q.k === 'o') {
    const used = E.ord || [], shown = used.map(i => q.tok.find(x => x.i === i));
    return bar + pg + `<div class="card"><div class="muted small">Sắp xếp thành câu đúng</div><h2 style="margin:6px 0">${esc(q.p)}</h2><div class="ans cn">${shown.map(x => `<button class="tok" data-un="${x.i}" ${E.done ? 'disabled' : ''}>${esc(x.t)}</button>`).join('')}</div><div class="row">${q.tok.filter(x => !used.includes(x.i)).map(x => `<button class="tok cn" data-tk="${x.i}">${esc(x.t)}</button>`).join('')}</div>${E.done ? `<div class="fb ${E.ok ? 'ok' : 'no'}">${E.ok ? '✅ Chính xác!' : '❌ Chưa đúng. Đáp án: <b class="cn">' + esc(q.a) + '</b>'}<div class="py">${esc(pyOf(l, q.a))}</div>${q.exp ? `<div class="small">${esc(q.exp)}</div>` : ''}<div class="row" style="margin-top:8px"><button class="ico" data-say="${esc(q.a)}">🔊</button><button class="btn pri" data-act="exnext">Tiếp ▶</button></div></div>` : `<div class="row" style="margin-top:12px"><button class="btn pri" data-act="excheck" ${used.length ? '' : 'disabled'}>Kiểm tra</button><button class="btn" data-act="exclear">Xóa</button></div>`}</div>`;
  }
  return bar + pg + `<div class="card"><div class="muted small">${q.k === 'v' ? 'Từ vựng' : 'Ngữ pháp'}</div><h2 style="margin:6px 0" class="${q.big ? '' : ''}">${esc(q.p)}</h2>${q.big ? `<div class="hz cn" style="font-size:52px;text-align:center">${esc(q.big)}</div>` : ''}${q.auto || q.say ? `<div style="text-align:center"><button class="btn" data-say="${esc(q.auto || q.say)}">🔊 Nghe</button></div>` : ''}<div class="opts">${q.o.map((o, i) => `<button class="opt ${q.han ? 'cn' : ''} ${E.sel != null ? (o === q.a ? 'good' : i === E.sel ? 'bad' : '') : ''}" data-opt="${i}" ${E.sel != null ? 'disabled' : ''}>${esc(o)}</button>`).join('')}</div>${E.sel != null ? `<div class="fb ${q.o[E.sel] === q.a ? 'ok' : 'no'}">${q.o[E.sel] === q.a ? '✅ Đúng!' : '❌ Chưa đúng. Đáp án: <b class="cn">' + esc(q.a) + '</b>'}${q.exp ? `<div class="small" style="margin-top:4px">${esc(q.exp)}</div>` : ''}<div class="row" style="margin-top:8px"><button class="btn pri" data-act="exnext">Tiếp ▶</button></div></div>` : ''}</div>`;
};
const pyOf = (l, h) => { const s = (l.sentences || []).concat((l.grammar || []).flatMap(g => g.examples || [])).find(x => x.h.replace(/[，。？！、\s]/g, '') === h); return s ? s.p : ''; };
function exFinish() { const E = ui.ex, l = curL(), pct = Math.round(100 * E.score / E.qs.length), r = S.res[l.id] = S.res[l.id] || { best: 0 }; r.last = pct; r.best = Math.max(r.best || 0, pct); r.date = today(); save(); }
function exAnswered(ok, q) { const E = ui.ex; E.done = true; E.ok = ok; if (ok) E.score++; else E.wrong.push(q); }
function exStart(onlyWrong) { const l = curL(), old = ui.ex; ui.ex = { qs: onlyWrong && old ? old.wrong.map(q => Object.assign({}, q, { tok: q.tok ? shuffle(q.tok) : q.tok })) : buildEx(l), i: 0, score: 0, wrong: [], sel: null, ord: [], done: false }; render(); autoPlay(); }
function autoPlay() { const E = ui.ex; if (E && E.qs[E.i] && E.qs[E.i].auto) setTimeout(() => say(E.qs[E.i].auto, 0.8), 200); }

/* ---------- sự kiện ---------- */
document.addEventListener('click', e => {
  const t = e.target.closest('[data-go],[data-say],[data-grade],[data-tq],[data-ti],[data-opt],[data-tk],[data-un],[data-act]'); if (!t || t.tagName === 'SELECT' || t.tagName === 'INPUT') return; const d = t.dataset;
  if (d.go) { if (d.go === 'cards') { ui.grp = d.grp != null ? +d.grp || 0 : 0; } go(d.go, d.lid); return; }
  if (d.say) { say(d.say); return; }
  if (d.ti != null) { ui.ti = +d.ti; stopSay(); render(); return; }
  if (d.tq) { const [qi, oi] = d.tq.split('|').map(Number), l = curL(), tx = l.texts[ui.ti || 0], key = l.id + '|' + tx.id; ui.tans = ui.tans || {}; ui.tans[key] = ui.tans[key] || {}; if (ui.tans[key][qi] == null) { ui.tans[key][qi] = oi; const ok = tx.quiz[qi].a === oi, r = S.res[l.id] = S.res[l.id] || { best: 0 }; r.tx = r.tx || {}; r.tx[tx.id] = r.tx[tx.id] || { ok: 0, n: 0 }; r.tx[tx.id].n++; if (ok) r.tx[tx.id].ok++; save(); render(); } return; }
  if (d.grade) { grade(+d.grade); return; }
  if (d.opt != null) { const E = ui.ex, q = E.qs[E.i]; if (E.sel != null) return; E.sel = +d.opt; exAnswered(q.o[E.sel] === q.a, q); render(); return; }
  if (d.tk != null) { const E = ui.ex; if (E.done) return; E.ord.push(+d.tk); render(); return; }
  if (d.un != null) { const E = ui.ex; if (E.done) return; E.ord = E.ord.filter(i => i !== +d.un); render(); return; }
  const a = d.act, C = ui.cs, E = ui.ex;
  if (a === 'start') { C.started = true; render(); }
  else if (a === 'flip') { if (C && C.cur) { C.flip = true; render(); const f = findW(C.cur); if (f) say(f.w.h); } }
  else if (a === 'early') { const x = lrnCards()[0]; if (x) { C.force = x.id; render(); } }
  else if (a === 'playall') { const l = curL(), tx = l.texts[ui.ti || 0]; sayAll(tx.lines); }
  else if (a === 'stopall') { stopSay(); }
  else if (a === 'tredo') { const l = curL(), tx = l.texts[ui.ti || 0]; if (ui.tans) delete ui.tans[l.id + '|' + tx.id]; render(); }
  else if (a === 'exstart') exStart(false);
  else if (a === 'exwrong') exStart(true);
  else if (a === 'exnext') { E.i++; E.sel = null; E.ord = []; E.done = false; if (E.i >= E.qs.length) exFinish(); render(); autoPlay(); }
  else if (a === 'excheck') { const q = E.qs[E.i], got = E.ord.map(i => q.tok.find(x => x.i === i).t).join(''); exAnswered(got === q.a, q); render(); }
  else if (a === 'exclear') { E.ord = []; render(); }
});
document.addEventListener('change', e => {
  const t = e.target, a = t.dataset && t.dataset.act;
  if (a === 'pick') { ui.lid = t.value; ui.cs = null; ui.ex = null; ui.ti = 0; stopSay(); render(); }
  else if (a === 'tpy2') { ui.tpy = t.checked; render(); } else if (a === 'tvi2') { ui.tvi = t.checked; render(); }
  else if (a === 'npd') { S.settings.newPerDay = +t.value; save(); render(); }
  else if (a === 'rate') { S.settings.rate = +t.value; save(); say('你好，欢迎来到中文课。'); }
  else if (a === 'py') { S.settings.py = t.checked; save(); }
  else if (a === 'tpy') { ui.py = t.checked; render(); } else if (a === 'tvi') { ui.vi = t.checked; render(); }
  else if (a === 'imp') { const f = t.files[0]; if (!f) return; const r = new FileReader(); r.onload = () => { try { const n = importPack(JSON.parse(r.result)); save(); render(); alert(n ? 'Đã nhập ' + n + ' buổi học.' : 'File không đúng định dạng gói tiếng Trung.'); } catch (x) { alert('Không đọc được file JSON.'); } }; r.readAsText(f); }
  else if (t.dataset && t.dataset.hw) { S.hw[t.dataset.hw] = t.checked; save(); }
});
document.addEventListener('click', e => { const t = e.target.closest('#tabs [data-go]'); if (t) { /* xử lý bởi handler chung */ } });
document.addEventListener('keydown', e => {
  if (ui.view !== 'cards' || !ui.cs || !ui.cs.started || /INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return;
  if (e.key === ' ') { e.preventDefault(); if (!ui.cs.flip && ui.cs.cur) { ui.cs.flip = true; render(); const f = findW(ui.cs.cur); if (f) say(f.w.h); } }
  else if (/^[1-4]$/.test(e.key)) grade(+e.key);
});
$('#th').onclick = () => { const r = document.documentElement, cur = r.getAttribute('data-theme') || (matchMedia('(prefers-color-scheme:dark)').matches ? 'dark' : 'light'), n = cur === 'dark' ? 'light' : 'dark'; r.setAttribute('data-theme', n); try { localStorage.setItem('eco.theme', n); } catch (e) { } };
try { const t = localStorage.getItem('eco.theme'); if (t) document.documentElement.setAttribute('data-theme', t); } catch (e) { }
try { speechSynthesis.addEventListener('voiceschanged', () => { if (ui.view === 'home') render(); }); } catch (e) { }
ui.lid = L()[0] ? L()[0].id : null;
render(); seed();


/* ---------- Bài tập từ vựng tự sinh (vx.js) ---------- */
if (window.VX) {
  VX.init({ lang: 'zh', say: t => say(t), rerender: () => { if (ui.view === 'vx') render(); }, items: () => L().flatMap(l => l.vocab.map(w => ({ id: cid(l, w), grp: l.id, grpName: 'Buổi ' + l.no + ': ' + (l.viTitle || l.title), t: w.h, r: w.p, m: w.m, pos: w.pos || '', ex: w.ex ? w.ex.h : '', exR: w.ex ? w.ex.p : '', exM: w.ex ? w.ex.vi : '', note: w.note || '' }))) });
  VIEWS.vx = bar => VX.launcher();
}
if (window.AI) { AI.init({ lang: 'zh', rerender: () => { if (ui.view === 'ai') { const s = window.scrollY; render(); window.scrollTo(0, s); } } }); VIEWS.ai = bar => AI.view(); }
if (window.SRS) { SRS.onReady(() => { try { render(); } catch (e) { } }); SRS.onFail(() => { try { render(); } catch (e) { } }); }