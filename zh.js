'use strict';
/* Khu học tiếng Trung: thẻ từ vựng (7 mốc nhớ), ngữ pháp và bài tập theo buổi. Dữ liệu lưu riêng ở khóa zh.v1 */
const KEY = 'zh.v1', INT = [0, 60e3, 300e3, 600e3, 864e5, 3 * 864e5, 7 * 864e5, 30 * 864e5];
const LVN = ['', 'Khó', 'Khá khó', 'Nhẹ nhớ', 'Nhớ', 'Nhớ dai', 'Nhớ siêu dai', 'Khắc cốt ghi tâm'], LVT = ['', '1 phút', '5 phút', '10 phút', '1 ngày', '3 ngày', '7 ngày', '1 tháng'];
const SEED = ['zh_pack_hsk2_b1.json', 'zh_pack_hsk2_b2.json', 'zh_pack_hsk2_b3.json', 'zh_pack_hsk2_b4.json', 'zh_pack_hsk2_b5.json', 'zh_pack_hsk2_b6.json', 'zh_pack_hsk2_b7.json', 'zh_pack_hsk2_b8.json', 'zh_pack_hsk2_b9.json'];
const $ = (s, r = document) => r.querySelector(s), esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const today = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
const blank = () => ({ gmRes: {}, lessons: [], cards: {}, day: {}, res: {}, hw: {}, enb: {}, seeded: {}, settings: { newPerDay: 20, py: true, rate: 0.9, voice: '', online: false } });
let S = blank();
try { const j = JSON.parse(localStorage.getItem(KEY) || 'null'); if (j) { S = Object.assign(blank(), j); S.settings = Object.assign(blank().settings, j.settings || {}); } } catch (e) { }
Object.keys(S.cards).forEach(k => { const c = S.cards[k]; if (!c.st) { if (c.b >= 4) { c.st = 'R'; c.iv = [0, 0, 0, 0, 1, 3, 7, 30][c.b]; c.ease = 2.5; } else if (c.b > 0) { c.st = 'L'; c.iv = 0; c.ease = 2.5; } else c.st = 'N'; } });
if (!S.settings.ng20) { S.settings.ng20 = 1; if (S.settings.newPerDay < 20) S.settings.newPerDay = 20; }
if (!S.settings.rv2) { S.settings.rv2 = 1; if (S.settings.rate === 0.8) S.settings.rate = 0.9; }
const save = () => { try { if (window.SYNC && !SYNC.pre()) return; const j = JSON.stringify(S); localStorage.setItem(KEY, j); if (window.SYNC) { SYNC.wrote(j); SYNC.poke(); } } catch (e) { toastZ('Không lưu được: bộ nhớ trình duyệt bị chặn hoặc đầy. Hãy xuất sao lưu ở phần Cài đặt.'); } };
const dayRec = () => (S.day[today()] = S.day[today()] || { nw: 0, rv: 0 });
const ui = { view: 'home', lid: null, cs: null, ex: null, py: true, vi: true };

/* ---------- giọng đọc ---------- */
/* Chọn giọng tốt nhất (Natural/Online > Google > giọng cũ Huihui/Kangkang), cho phép tự chọn, đọc từng câu ngắn để không bị cắt, có giọng online dự phòng. */
let tts = typeof speechSynthesis !== 'undefined', sayTok = 0, aud = null;
const zhVoices = () => { try { return speechSynthesis.getVoices().filter(x => /^(zh|cmn)|chinese|mandarin|中文|普通话/i.test(x.lang + ' ' + x.name)); } catch (e) { return []; } };
const vScore = v => (/natural|neural/i.test(v.name) ? 6 : 0) + (/online/i.test(v.name) ? 3 : 0) + (/xiaoxiao|xiaoyi|yunxi|yunyang|yunjian|yunxia|xiaochen|xiaohan|xiaomeng|xiaomo|xiaoxuan|xiaorui|xiaoshuang|xiaoyan|xiaoyou/i.test(v.name) ? 3 : 0) + (/google/i.test(v.name) ? 3 : 0) + (/tingting|ting-ting|meijia|lili|sinji/i.test(v.name) ? 1 : 0) + (/zh[-_]CN|cmn[-_]Hans|zh[-_]Hans/i.test(v.lang) ? 2 : 0) - (/zh[-_]HK|zh[-_]TW|yue|cantonese|hanhan|zhiwei|hsiao|yating/i.test(v.lang + ' ' + v.name) ? 4 : 0) - (/huihui|kangkang|yaoyao/i.test(v.name) && !/natural|online/i.test(v.name) ? 2 : 0);
const zhVoice = () => { const all = zhVoices(); if (!all.length) return null; return all.find(v => v.name === S.settings.voice) || all.slice().sort((a, b) => vScore(b) - vScore(a))[0]; };
const chunks = t => String(t).replace(/\s+/g, ' ').split(/(?<=[。！？!?；;，,、…])/).map(x => x.trim()).filter(Boolean).reduce((o, x) => { if (o.length && (o[o.length - 1].length + x.length) < 14 && !/[。！？!?]$/.test(o[o.length - 1])) o[o.length - 1] += x; else o.push(x); return o; }, []);
function mk(t, rate, pitch) { const u = new SpeechSynthesisUtterance(t), v = zhVoice(); u.lang = v ? v.lang : 'zh-CN'; if (v) u.voice = v; u.rate = rate || S.settings.rate; u.pitch = pitch || 1; u.volume = 1; return u; }
function onlineSay(t) { try { stopSay(); aud = new Audio('https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=zh-CN&q=' + encodeURIComponent(String(t).slice(0, 190))); aud.playbackRate = Math.min(1.1, Math.max(0.7, S.settings.rate + 0.1)); aud.play().catch(() => { toastZ('Không phát được giọng online (mạng chặn hoặc trình duyệt không cho).'); }); } catch (e) { } }
function toastZ(m) { let t = document.getElementById('ztoast'); if (!t) { t = document.createElement('div'); t.id = 'ztoast'; t.setAttribute('role', 'status'); document.body.appendChild(t); } t.textContent = m; t.className = 'on'; clearTimeout(toastZ.t); toastZ.t = setTimeout(() => { t.className = ''; }, 3200); }
function speakList(items, rate) { /* items: [{t, pitch}] đọc lần lượt, hủy được bằng stopSay */
  if (!tts) return; const my = ++sayTok; try { speechSynthesis.cancel(); if (speechSynthesis.paused) speechSynthesis.resume(); } catch (e) { }
  const q = []; items.forEach(it => (window.NV && NV.ready() ? [it.t] : chunks(it.t)).forEach(c => q.push({ t: c, p: it.pitch })));
  setTimeout(() => { if (my !== sayTok) return; q.forEach(x => { try { speechSynthesis.speak(mk(x.t, rate, x.p)); } catch (e) { } }); }, 90);
}
/* v105: đọc hội thoại bằng hai giọng (M nam, F nữ), người đang nói sáng lên. Máy chỉ có một giọng thì đổi độ cao để phân biệt. */
const MALE = /kangkang|yunxi|yunjian|yunyang|yunxia|yunfeng|yunhao|yunye|yunze|li-?mu|eddy|reed|rocko|grandpa|\bmale\b|(^|[^a-z])man([^a-z]|$)/i;
function dlgVoice(s) { const all = zhVoices().filter(v => !/HK|TW|yue|cantonese/i.test(v.lang + ' ' + v.name)), cur = zhVoice(), is = v => MALE.test(v.name) === (s === 'M'); const v = cur && is(cur) ? cur : all.filter(is).sort((a, b) => vScore(b) - vScore(a))[0]; return v ? { v, p: 1 } : { v: cur, p: s === 'M' ? 0.6 : 1.25 }; }
const dlgMark = i => { document.querySelectorAll('.dl-a').forEach(x => x.classList.toggle('on', i != null && x.dataset.who === i)); const q = document.querySelector('.dl-q'); if (q) q.classList.toggle('on', i === 'Q'); };
function dlgPlay(lines, ask, slow) {
  stopSay(); dlgMark(null); const my = sayTok, r = (S.settings.rate || 0.9) * (slow ? 0.7 : 1), it = lines.map(x => ({ t: x.h, s: x.s })).concat(ask ? [{ t: ask, s: 'Q' }] : []);
  if (!(window.NV && NV.ready()) && (S.settings.online || !tts || (!zhVoices().length && S.settings.online !== false && S.settings.autoOnline))) {
    const step = i => { if (my !== sayTok) return; if (i >= it.length) { dlgMark(null); return; } const x = it[i]; aud = new Audio('https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=zh-CN&q=' + encodeURIComponent(x.t)); try { aud.preservesPitch = false; } catch (e) { } aud.playbackRate = Math.max(0.55, (r + 0.1) * (x.s === 'M' ? 0.84 : 1.04)); aud.onended = () => setTimeout(step, 350, i + 1); dlgMark(x.s); aud.play().catch(() => { if (my !== sayTok) return; dlgMark(null); toastZ('Không phát được giọng online (mạng chặn hoặc trình duyệt không cho).'); }); };
    step(0); return;
  }
  setTimeout(() => {
    if (my !== sayTok) return; try { if (speechSynthesis.paused) speechSynthesis.resume(); } catch (e) { }
    dlgPlay.u = it.map((x, i) => { const c = x.s === 'Q' ? { v: zhVoice(), p: 1 } : dlgVoice(x.s), u = mk(x.t, r, c.p); if (c.v) { u.voice = c.v; u.lang = c.v.lang; } if (x.s !== 'Q') u.nvWho = x.s; u.onstart = () => { if (my === sayTok) dlgMark(x.s); }; u.onend = u.onerror = () => { if (my === sayTok && i === it.length - 1) dlgMark(null); }; return u; });
    dlgPlay.u.forEach(u => { try { speechSynthesis.speak(u); } catch (e) { } });
  }, 120);
}
function say(t, r) { if (!(window.NV && NV.ready()) && (S.settings.online || (tts && !zhVoices().length && S.settings.online !== false && S.settings.autoOnline))) { onlineSay(t); return; } speakList([{ t }], r); }
const stopSay = () => { sayTok++; try { speechSynthesis.cancel(); } catch (e) { } try { if (aud) { aud.pause(); aud = null; } } catch (e) { } };
function voiceBox() {
  const all = zhVoices().slice().sort((a, b) => vScore(b) - vScore(a)), cur = zhVoice();
  if (!tts) return '<p class="small muted">Trình duyệt này không hỗ trợ đọc giọng.</p>';
  const opts = all.map(v => `<option value="${esc(v.name)}" ${cur && v.name === cur.name ? 'selected' : ''}>${esc(v.name)} (${esc(v.lang)})${/natural|online|neural/i.test(v.name) ? ' ★' : ''}</option>`).join('');
  const bad = cur && /huihui|kangkang|yaoyao/i.test(cur.name) && !/natural|online/i.test(cur.name);
  return `<div class="vbox">${window.NV ? NV.box('zh') : ''}<div class="row"><label>${window.NV ? 'Giọng của máy (dự phòng)' : 'Giọng đọc'} <select data-act="voice">${opts || '<option value="">(máy chưa có giọng tiếng Trung)</option>'}</select></label><label>Tốc độ <select data-act="rate">${[0.6, 0.7, 0.8, 0.9, 1, 1.1].map(n => `<option value="${n}" ${n === S.settings.rate ? 'selected' : ''}>${n}x</option>`).join('')}</select></label><button class="btn" data-act="vtest">▶ Nghe thử</button><label class="small"><input type="checkbox" data-act="online" ${S.settings.online ? 'checked' : ''}> Dùng giọng online (Google)</label></div>
  ${!all.length ? '<p class="small muted" style="margin:8px 0 0">Máy chưa có giọng tiếng Trung. Cách nhanh: bật “Dùng giọng online” (cần mạng), hoặc cài giọng: Windows → Cài đặt → Thời gian &amp; ngôn ngữ → Giọng nói → Thêm giọng → Chinese (Simplified). Dùng Microsoft Edge sẽ có sẵn giọng “Xiaoxiao Online (Natural)” rất tự nhiên.</p>' : window.NV && NV.ready() ? '' : bad ? '<p class="small muted" style="margin:8px 0 0">Đang dùng giọng Microsoft cũ (nghe máy móc). Thử chọn giọng có dấu ★ nếu có, hoặc mở bằng Edge để có giọng Natural.</p>' : `<p class="small muted" style="margin:8px 0 0">Có ${all.length} giọng tiếng Trung trên máy; app tự chọn giọng tốt nhất, bạn đổi bằng danh sách trên.</p>`}</div>`;
}

/* ---------- dữ liệu ---------- */
const L = () => S.lessons.slice().sort((a, b) => (a.course || '').localeCompare(b.course || '') || a.no - b.no);
const curL = () => S.lessons.find(l => l.id === ui.lid) || L()[0];
const cid = (l, w) => l.id + '|' + w.h, card = id => S.cards[id] || { b: 0, due: 0, st: 'N', iv: 0, ease: 2.5 };
const words = (lid, grp) => L().filter(l => !lid || lid === 'all' || l.id === lid).flatMap(l => l.vocab.filter(w => !grp || String(w.grp) === String(grp)).map(w => ({ l, w, id: cid(l, w) })));
const isDue = id => { const c = card(id); return c.b > 0 && c.due <= Date.now(); };
/* v100: mặt thẻ có hai kiểu: chữ in và chữ viết tay (kiểu Khải như trong sách) */
const hzPair = h => { const n = Math.min(5, [...h].length); return `<div class="hzp" data-n="${n}"><div><div class="hanzi cn" data-n="${n}">${esc(h)}</div><small>Chữ in</small></div><div><div class="hanzi kai" data-n="${n}">${esc(h)}</div><small>Viết tay</small></div></div>`; };
const wrBtn = (id, h) => isHan(h) ? `<button class="btn sm" data-wr="word" data-id="${esc(id)}">🖌️ Tập viết</button>` : '';
function applyFix(l) {
  const F = (window.ZHFIX || {})[l && l.id]; if (!F) return l; const T = a => ({ h: a[0], p: a[1], vi: a[2] });
  (l.vocab || []).forEach(w => { if (F.vex && F.vex[w.h]) w.ex = T(F.vex[w.h]); if (F.xs && F.xs[w.h]) w.xs = [T(F.xs[w.h])]; });
  if (F.gx) (l.grammar || []).forEach(g => { g.examples = (g.examples || []).map(e => F.gx[e.h] ? T(F.gx[e.h]) : e); });
  if (F.sent) l.sentences = F.sent.map(T);
  if (F.ex) l.exercises = F.ex.map(e => e[0] === 'm' ? { t: 'mcq', q: e[1], o: e[2], a: e[3], exp: e[4] } : { t: 'order', p: e[1], vi: e[2], tok: e[3], exp: e[4] || '' });
  return l;
}
function importPack(j) {
  const ls = j && Array.isArray(j.lessons) ? j.lessons : []; let n = 0;
  ls.forEach(l => { if (!l.id || !Array.isArray(l.vocab)) return; applyFix(l); const i = S.lessons.findIndex(x => x.id === l.id); if (i >= 0) S.lessons[i] = l; else S.lessons.push(l); n++; });
  return n;
}
S.lessons.forEach(applyFix);
async function seed() {
  if (!/^https?:/.test(location.protocol)) return; let ch = false;
  for (const f of SEED) { try { const r = await fetch(f + '?v=' + Date.now(), { cache: 'no-store' }); if (!r.ok) continue; const t = await r.text(), sig = String(t.length); if (S.seeded[f] === sig) continue; if (importPack(JSON.parse(t))) { S.seeded[f] = sig; ch = true; } } catch (e) { } }
  if (ch) { save(); render(); }
}

/* ---------- khung ---------- */
const TABS = [['home', '🏠 Tổng quan'], ['lesson', '📘 Buổi học'], ['cards', '📚 Từ vựng'], ['text', '📖 Bài khóa'], ['grammar', '🧩 Ngữ pháp'], ['enb', '📒 Sổ lỗi'], ['talk', '💬 Nói với AI'], ['ai', '🤖 Trợ lý AI'], ['zoo', '🦁 Vườn thú'], ['me', '🙂 Cá nhân']], GRP = { cards: 'cards', vx: 'cards', list: 'cards', match: 'cards', listen: 'cards', read: 'cards', game: 'cards', grammar: 'grammar', ex: 'grammar', ggame: 'grammar' };
const subNav = v => { const A = GRP[v] === 'cards' ? [['cards', '🃏 Thẻ ghi nhớ'], ['vx', '✏️ Bài tập từ vựng']] : [['grammar', '📘 Bài giảng'], ['ex', '✏️ Bài tập ngữ pháp']].concat(window.GK && GK.gmHas && curL() && GK.gmHas(curL().id) ? [['ggame', '🎮 Trò chơi']] : []); return `<div class="seg" role="tablist">${A.map(x => `<button role="tab" aria-selected="${x[0] === v}" class="${x[0] === v ? 'on' : ''}" data-go="${x[0]}">${x[1]}</button>`).join('')}</div>`; };
function go(v, lid) { stopSay(); ui.playing = false; if (lid) ui.lid = lid; ui.view = v; if (v === 'cards') ui.cs = null; if (v === 'list') { /* chỉ xem */ } if (v === 'ex') ui.ex = null; render(); window.scrollTo(0, 0); }
function render() {
  clearTimeout(ui.wt); try { if (RZ) localStorage.setItem('zh.resume', JSON.stringify({ day: today(), view: ui.view, lid: ui.lid, cs: ui.view === 'cards' && ui.cs && ui.cs.started && !ui.cs.prac ? { kind: ui.cs.kind, lid: ui.cs.lid, ids: ui.cs.ids, pool: ui.cs.pool, n0: ui.cs.n0, done: ui.cs.done } : null })); } catch (e) { }
  document.body.classList.toggle('zkai', ['ex', 'vx', 'match', 'listen'].includes(ui.view)); /* v102: bài tập dùng chữ viết tay */
  $('#tabs').innerHTML = TABS.map(t => `<button class="${(GRP[ui.view] || (ui.view === 'trail' ? 'cards' : ui.view)) === t[0] ? 'on' : ''}" data-go="${t[0]}">${t[1]}</button>`).join('');
  /* buổi ôn tập không có từ mới: các trang từ vựng dùng buổi gần nhất có từ */
  if (GRP[ui.view] === 'cards' && curL() && !curL().vocab.length) { const v = L().filter(l => l.vocab.length && l.no < curL().no).pop() || L().find(l => l.vocab.length); if (v) ui.lid = v.id; }
  /* v117: đổi sang buổi khác thì bỏ trò chơi, bộ lọc, phạm vi của buổi cũ */
  const own = (curL() || {}).id; if (ui.own !== own) { if (ui.own) { ui.mt = ui.ln = ui.rd = null; ui.lf = 'all'; ui.lq = ''; [ui.vo, ui.mo, ui.lo].forEach(o => { if (o) o.scope = 'cur'; }); } ui.own = own; }
  const lessonBar = ui.view !== 'home' && S.lessons.length ? `<div class="row" style="margin-bottom:12px"><span class="muted small">Buổi học:</span><select data-act="pick">${L().filter(l => GRP[ui.view] !== 'cards' || l.vocab.length).map(l => `<option value="${esc(l.id)}" ${l.id === curL().id ? 'selected' : ''}>${esc(l.course)} · Buổi ${l.no} · ${esc(l.title)}</option>`).join('')}</select></div>` : '';
  const isHub = GRP[ui.view] === 'cards' && curL(), body = (VIEWS[ui.view] || VIEWS.home)(isHub ? '' : lessonBar);
  $('#app').innerHTML = isHub ? hub(body, ui.view === 'cards' ? '' : lessonBar) : (GRP[ui.view] ? subNav(ui.view) : '') + body;
  document.querySelectorAll('#app .cn').forEach(n => n.setAttribute('lang', 'zh-Hans'));
  try { const on = document.querySelector('#tabs button.on'); if (on && on.scrollIntoView) on.scrollIntoView({ inline: 'center', block: 'nearest' }); } catch (e) { }
}
const empty = () => '<div class="card"><b>Chưa có dữ liệu.</b><p class="muted">Đặt file <code>zh_pack_hsk2_b1.json</code> cạnh chinese.html rồi tải lại trang (Ctrl+F5), hoặc nhập gói dữ liệu ở trang Tổng quan.</p></div>';
const VIEWS = {};

/* ---------- nhiệm vụ hằng ngày: học đủ N từ mới (mặc định 20) ---------- */
const GOAL = () => S.settings.newPerDay || 20;
/* v96: từ CHƯA NHỚ = chưa học, hoặc đã gặp nhưng chưa qua hết các bước học (1 phút, 10 phút). Thoát giữa chừng thì từ vẫn là chưa nhớ. */
const midC = c => !!(c.b > 0 && c.f && c.f.state === 1), notYet = c => c.b === 0 || midC(c), needRev = c => c.b > 0 && (c.due <= Date.now() || c.st === 'L');
const newLeft = () => words('all').filter(x => notYet(card(x.id))).length;
/* v102: từ mới hôm nay đếm từ chính các thẻ (c.nd = ngày thuộc từ mới). Ôn lại từ học dở hôm trước KHÔNG tính là từ mới; hai máy đồng bộ cũng không đếm trùng vì mỗi từ chỉ có một thẻ. */
const nwToday = () => { const t = today(); return words('all').filter(x => card(x.id).nd === t).length; };
const msnState = () => { const n = nwToday(), g = GOAL(), left = newLeft(), tgt = Math.min(g, n + left); return { n, g, tgt, left, done: n >= g || left === 0 }; };
function msnBox() {
  const m = msnState(), pct = m.tgt ? Math.min(100, Math.round(100 * m.n / m.tgt)) : 100;
  return `<div class="msn ${m.done ? 'ok' : ''}"><span class="msn-i">${m.done ? '✓' : '🎯'}</span><div class="msn-t"><b>${m.done ? 'Đã hoàn thành nhiệm vụ hôm nay' : 'Nhiệm vụ hôm nay: học ' + m.tgt + ' từ mới'}</b><small>${m.n}/${m.tgt} từ mới${m.tgt < m.g ? ' · chỉ còn ' + m.tgt + ' từ chưa học nên học hết là xong' : ''}</small><div class="msn-bar"><i style="width:${pct}%"></i></div></div>${m.done ? '' : '<button class="btn pri" data-go="cards">Chọn buổi để học</button>'}</div>`;
}
function msnCheck() { const d = dayRec(); if (!d.msn && msnState().done) { d.msn = 1; save(); toastZ('✅ Hoàn thành nhiệm vụ: đã học ' + nwToday() + ' từ mới hôm nay!'); } }
/* v95: phiên thẻ chỉ có 2 loại, không trộn:  🔁 ÔN TẬP = từ đến hạn (mọi buổi hoặc một buổi)  ·  ➕ TỪ MỚI = chỉ từ của buổi được bấm. */
function openSess(kind, ids, pool, lid) {
  stopSay(); ui.view = 'cards'; ui.grp = 0;
  ui.cs = { kind, lid, ids, pool, n0: pool.length, done: 0, flip: false, started: true, cur: null, force: null };
  render(); window.scrollTo(0, 0);
}
function startNew(lid) {
  /* từ đang học dở (chưa nhớ) luôn ra trước, còn chỗ mới lấy từ mới */
  const ws = words(lid), ids = ws.filter(x => midC(card(x.id))).concat(ws.filter(x => card(x.id).b === 0)).slice(0, GOAL()).map(x => x.id);
  if (!ids.length) { toastZ('Buổi này đã học hết từ mới rồi.'); return; }
  ui.lid = lid; openSess('new', ids, ids.slice(), lid);
}
function startRev(lid) {
  const one = lid && lid !== 'all', due = words(one ? lid : 'all').filter(x => needRev(card(x.id)));
  if (!due.length) { startPrac(lid); return; }
  if (one) ui.lid = lid; openSess('rev', due.map(x => x.id), shuffle(due.filter(x => card(x.id).st !== 'L').map(x => x.id)), lid);
}
/* Ôn lại tự do (không đổi lịch ôn): mọi từ đã học của buổi (hoặc tất cả), xáo ngẫu nhiên. Chưa nhớ thì hỏi lại sau 3 từ. */
function startPrac(lid) {
  const ws = words(lid && lid !== 'all' ? lid : 'all').filter(x => card(x.id).b > 0);
  if (!ws.length) { toastZ('Chưa có từ nào đã học để ôn lại. Hãy học từ mới trước.'); return; }
  if (lid && lid !== 'all') ui.lid = lid;
  stopSay(); ui.view = 'cards'; ui.grp = 0;
  ui.cs = { prac: true, plid: lid || 'all', pool: shuffle(ws.map(x => x.id)), done: 0, miss: 0, flip: false, started: true, cur: null, force: null };
  render(); window.scrollTo(0, 0);
}
/* Trang Flashcards: nút Ôn tập → 3 con số → danh sách buổi để học từ mới → phần phụ gập lại. */
const heatDays = n => { const t = new Date(), out = []; for (let i = n - 1; i >= 0; i--) { const d = new Date(t.getFullYear(), t.getMonth(), t.getDate() - i), k = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); out.push({ k, d, n: (S.day[k] || {}).rv || 0 }); } return out; };
/* v101: đếm kiểu Anki. Mỗi từ luôn thuộc đúng MỘT nhóm: Mới · Đang học · Cần ôn · Đã nhớ (cộng lại = tổng số từ). Mọi trang dùng chung các hàm này. */
const fcCnt = lid => { const o = { n: 0, l: 0, d: 0, k: 0, t: 0, next: 0 }; words(lid || 'all').forEach(x => { const c = card(x.id), s = stOf(c); o[s]++; o.t++; if (s === 'k' && (!o.next || c.due < o.next)) o.next = c.due; }); return o; };
const fcLine = o => o.n === o.t ? `<span class="fq"><i class="n">Chưa học · ${o.t} từ</i></span>` : `<span class="fq">${['n', 'l', 'd', 'k'].filter(k => o[k]).map(k => `<i class="${k}">${ST_LAB[k]} ${o[k]}</i>`).join('')}</span>`;
const fcBar = o => `<span class="fqb" aria-hidden="true">${['k', 'd', 'l'].map(k => o[k] ? `<i class="${k}" style="width:${100 * o[k] / o.t}%"></i>` : '').join('')}</span>`;
const inDays = t => { const a = new Date(), b = new Date(t), d = Math.round((new Date(b.getFullYear(), b.getMonth(), b.getDate()) - new Date(a.getFullYear(), a.getMonth(), a.getDate())) / 864e5); return d <= 0 ? 'hôm nay lúc ' + b.getHours() + ':' + String(b.getMinutes()).padStart(2, '0') : d === 1 ? 'ngày mai' : 'sau ' + d + ' ngày'; };
/* nút của một buổi: có từ cần ôn thì Ôn là nút chính; còn từ mới thì có nút Học từ mới */
const fcBtns = (lid, o) => { const r = o.l + o.d, id = esc(lid); return (r ? `<button class="btn sm pri" data-act="revL" data-lid="${id}">Ôn ${r} từ</button>` : '') + (o.n ? `<button class="btn sm ${r ? '' : 'pri'}" data-act="newL" data-lid="${id}">Học từ mới</button>` : '') + (!r && o.k ? `<button class="btn sm" data-act="prac" data-lid="${id}" title="Không đổi lịch ôn">Ôn lại ${o.k} từ</button>` : ''); };
function cardsHome() {
  const A = fcCnt('all'), due = A.l + A.d, m = msnState(), rv = dayRec().rv || 0;
  const top = due ? `<button class="btn pri fh-go" data-act="revL" data-lid="all"><b>🔁 Ôn tập ${due} từ</b><small>Mọi buổi trộn lẫn, không có từ mới</small></button>`
    : `<div class="fh-done"><div class="fh-dt"><b>✓ ${A.k ? 'Đã ôn hết' : 'Chưa có từ nào để ôn'}</b><small>${A.k ? 'Lần ôn tiếp theo: ' + inDays(A.next) + '.' : 'Chọn một buổi bên dưới để học từ mới.'}</small></div>${A.k ? '<button class="btn" data-act="prac" data-lid="all">Ôn lại từ đã học</button>' : ''}</div>`;
  const heat = heatDays(120).map(x => `<i class="h${!x.n ? 0 : x.n < 15 ? 1 : x.n < 40 ? 2 : x.n < 80 ? 3 : 4}" title="${x.d.getDate()}/${x.d.getMonth() + 1}: ${x.n} lượt thẻ"></i>`).join('');
  return `<h1>Flashcards</h1>${top}
  <div class="fq4">${['n', 'l', 'd', 'k'].map(k => `<div><b class="${k}">${A[k]}</b><span>${ST_LAB[k]}</span></div>`).join('')}</div>
  <p class="muted small fqd">Hôm nay: thuộc ${m.n}/${m.tgt} từ mới · ${rv} lượt thẻ</p>
  <h2>Các buổi</h2><p class="muted small" style="margin-top:-4px">Số ở góc ô là mức độ nhớ. Chạm vào ô để học.</p>${TG.zhAll()}
  <details class="card zhow"><summary><b>Lịch học và cài đặt</b></summary>
    <div class="fh-heat" role="img" aria-label="Số lượt thẻ mỗi ngày trong 120 ngày qua">${heat}</div>
    <label class="small fh-o"><input type="checkbox" data-act="py" ${S.settings.py ? 'checked' : ''}> Hiện pinyin ở mặt trước thẻ</label>
    <p class="muted small"><b>Mới</b>: chưa gặp lần nào. <b>Đang học</b>: đã gặp nhưng chưa thuộc, hoặc vừa bấm Quên. <b>Cần ôn</b>: đã thuộc, nay đến ngày ôn. <b>Đã nhớ</b>: đã thuộc, chưa đến ngày ôn.</p>
    <p class="muted small">Từ mới gặp lại sau 1 phút và 10 phút. Nhớ rồi thì ôn sau 1, 2, 3, 5, 7, 13, 15 ngày, 1 tháng, 3 tháng. Bấm Quên thì học lại từ đó.</p></details>`;
}
/* Hết phiên: nói rõ nhớ bao nhiêu, bao giờ ôn tiếp, và buổi nào còn từ chưa học (ôn tập không bao giờ đụng tới từ mới). */
function cardsDone(C) {
  const nw = C.kind === 'new', F = Object.values(C.first || {}), bad = F.filter(g => g === 1).length, A = fcCnt('all'), nx = nw && fcCnt(C.lid).n ? S.lessons.find(l => l.id === C.lid) : L().find(l => l.vocab.length && fcCnt(l.id).n), nn = nx ? fcCnt(nx.id).n : 0;
  return `<div class="card" style="text-align:center"><div class="score">🎉</div><h2>${nw ? `Đã thuộc ${C.done} từ mới` : `Đã ôn xong ${F.length} từ`}</h2><p class="muted">${nw ? '' : bad ? `Nhớ ngay ${F.length - bad} từ, quên ${bad} từ (đã học lại đến khi nhớ).<br>` : 'Bạn nhớ hết ngay lần đầu.<br>'}${A.next ? 'Lần ôn tiếp theo: ' + inDays(A.next) + '.' : ''}</p>
  <div class="row" style="justify-content:center">${nx ? `<button class="btn pri" data-act="newL" data-lid="${esc(nx.id)}">Học từ mới Buổi ${nx.no} (còn ${nn})</button>` : ''}<button class="btn ${nx ? '' : 'pri'}" data-act="pstop">Về trang Flashcards</button></div></div>`;
}
/* ---------- tổng quan ---------- */
VIEWS.home = () => {
  const A = fcCnt('all'), due = A.l + A.d, left = Math.max(0, S.settings.newPerDay - nwToday());
  const lessons = L().map(l => { if (l.rev) return revCard(l); const o = fcCnt(l.id), xd = secDone(l); return `<div class="card lcard" role="button" tabindex="0" data-go="lesson" data-lid="${esc(l.id)}"><div class="row"><span class="tag">${esc(l.course)} · Buổi ${l.no}</span>${xd ? `<span class="small muted">Bài tập ${xd}/${partsOf(l).length} dạng</span>` : ''}</div><div class="hz cn" style="margin-top:8px">${esc(l.title)}</div><div class="muted">${esc(l.viTitle || '')}</div>${fcLine(o)}${fcBar(o)}<div class="row lc-foot"><span class="small muted">${(l.grammar || []).length} điểm ngữ pháp · ${(l.exercises || []).length} câu bài tập</span><span class="sp"></span>${fcBtns(l.id, o)}</div></div>`; }).join('');
  return `<div class="hero"><div class="big cn">你好</div><div><h1>Chào mừng bạn quay lại!</h1><p>Hôm nay còn <b>${due}</b> từ cần ôn và <b>${left}</b> từ mới có thể học.</p></div></div>
  ${msnBox()}${window.SYNC ? SYNC.box() : ''}
  <h2>Tiến độ</h2><div class="grid">${['n', 'l', 'd', 'k'].map(k => `<div class="stat"><b class="fqc ${k}">${A[k]}</b><small>${ST_LAB[k]}</small></div>`).join('')}</div>
  <div class="row" style="margin-top:14px"><button class="btn pri" data-go="cards" data-lid="${esc(curL() ? curL().id : '')}">🃏 Học thẻ ngay</button></div>
  <h2>Các buổi học</h2>${lessons || empty()}
  <details class="fold"><summary>⚙️ Cài đặt và giọng đọc</summary><div class="card"><div class="row"><label>Số từ mới mỗi ngày <select data-act="npd">${[5, 10, 15, 20, 30].map(n => `<option ${n === S.settings.newPerDay ? 'selected' : ''}>${n}</option>`).join('')}</select></label><span class="sp"></span><label class="btn">📥 Nhập gói dữ liệu (.json)<input type="file" accept=".json" data-act="imp" hidden></label></div><div class="row" style="margin-top:12px"><button class="btn" data-act="bkout">⬇ Xuất sao lưu</button><label class="btn">⬆ Nhập sao lưu<input type="file" accept=".json" data-act="bkin" hidden></label></div><p class="small muted" style="margin:8px 0 0">Sao lưu gồm thẻ đã học, điểm bài tập và Sổ lỗi của web tiếng Trung.</p></div><h3 style="margin:16px 0 6px">Giọng đọc</h3>${voiceBox()}</div></details>`;
};


/* ---------- Trung tâm Từ vựng (bố cục như Study4) ---------- */
const VXN = { build: 'Xếp chữ thành từ', dictCloze: 'Nghe câu – điền từ', dictOrder: 'Nghe câu – xếp chữ', tfCtx: 'Câu – nghĩa có khớp?', mean: 'Chọn nghĩa', han: 'Chọn chữ Hán', py: 'Chọn pinyin', fromPy: 'Pinyin → chữ Hán', listenMcq: 'Nghe – chọn chữ Hán', listenTone: 'Nghe – chọn thanh điệu', hanType: 'Gõ chữ Hán', pyType: 'Gõ pinyin', clozeMcq: 'Điền từ (chọn)', clozeType: 'Điền chữ Hán (gõ)', listenHan: 'Nghe – gõ chữ Hán', listenPy: 'Nghe – gõ pinyin', trans: 'Hiểu câu', exListen: 'Nghe câu – chọn nghĩa', order: 'Xếp câu', pos: 'Từ loại', tf: 'Đúng / Sai', make: 'Đặt câu' };
const VM = [
  ['cards', '', '🃏', 'Flashcards', 'Ôn tập và học từ mới'],
  ['vx', 'mc', '🔘', 'Trắc nghiệm từ vựng', 'Chọn đáp án: nghĩa, chữ Hán, pinyin', ['mean', 'han', 'py', 'fromPy']],
  ['match', '', '🔗', 'Tìm cặp', 'Nối từ với nghĩa, pinyin hoặc âm thanh'],
  ['listen', '', '🎧', 'Nghe nhanh', 'Bingo nghe, khớp hay không, nhớ thứ tự'],
  ['vx', 'tr', '✍️', 'Gõ và xếp chữ', 'Gõ chữ Hán, xếp chữ thành từ, điền câu', ['hanType', 'build', 'clozeType']],
  ['vx', 'dt', '⌨️', 'Nghe chính tả', 'Nghe từ hoặc cả câu rồi gõ, xếp lại', ['listenHan', 'dictCloze', 'dictOrder']],
  ['vx', 'cx', '💬', 'Câu và ngữ cảnh', 'Xếp câu, bản dịch đúng/sai, đặt câu', ['order', 'tfCtx', 'tf', 'make']],
];
/* v139: mục Luyện tập gộp bài tập và trò chơi; phần Từ vựng đứng trước, mọi bài luyện đứng sau */
VM.splice(1, 0, ['list', '', '📋', 'Danh sách từ', 'Toàn bộ từ, ví dụ và trạng thái'], ['read', '', '📖', 'Bài đọc', 'Truyện dùng đủ từ của buổi, chạm để tra'], ['game', '', '🎯', 'Tất cả bài luyện', 'Bài tập và 9 trò chơi của cả buổi']);
const VMH = { cards: 'Từ vựng', game: 'Luyện tập' }, MC = VM.find(x => x[1] === 'mc');
window.ZPR = () => { const l = curL(), b = k => VM.filter(m => k.includes(vmKey(m))).map(m => [`data-go="${m[0]}"${m[1] ? ` data-vm="${m[1]}"` : ''}`, m[2], m[3], m[4] + (doneToday(vmKey(m), l) ? ' · ✓ hôm nay' : '')]); return [['Nhớ nghĩa', b(['vx:mc', 'match'])], ['Nghe', b(['listen', 'vx:dt'])], ['Viết và dùng từ', b(['vx:tr', 'vx:cx'])]]; };
const vmKey = m => m[0] + (m[1] ? ':' + m[1] : ''), curKey = () => ui.view === 'vx' ? 'vx:' + (ui.vm || 'mc') : ui.view;
/* v117: dấu ✓ và số câu đã làm lưu RIÊNG từng buổi (khoá 'mục@mã buổi'; làm bài ở phạm vi tất cả các buổi thì là 'mục@all') */
const byL = (k, lid) => k.indexOf('@') > 0 ? k : k + '@' + (lid || (curL() || {}).id);
/* v128: phạm vi luyện tập theo từng bài của con đường bài học (LES nằm trong trail.js). Mã phạm vi: 'mã buổi' hoặc 'mã buổi#số bài'. */
const SCV = { vx: 1, match: 1, listen: 1, game: 1, write: 1 };
const scL = l => window.LES ? LES.words(l) : l.vocab, scId = l => window.LES ? LES.sid(l) : l.id, scNm = l => window.LES && LES.at(l) != null ? 'Bài ' + (LES.at(l) + 1) + ' của Buổi ' + l.no : 'Buổi ' + l.no;
const doneToday = (k, l) => { const m = (S.day[today()] || {}).modes || {}; if (l) return !!m[byL(k, SCV[k.split(':')[0]] ? scId(l) : l.id)]; const b = byL(k); return !!m[b] || Object.keys(m).some(x => x.indexOf(b + '#') === 0); };
function markDone(k, lid) { const d = dayRec(); d.modes = d.modes || {}; d.modes[byL(k, lid)] = 1; save(); }
const stOf = c => c.b === 0 ? 'n' : c.st === 'L' ? 'l' : c.due <= Date.now() ? 'd' : 'k';
const ST_LAB = { n: 'Mới', l: 'Đang học', d: 'Cần ôn', k: 'Đã nhớ' };
function zStats() {
  const l = curL(); if (!l) return ''; const cs = (SCV[ui.view] ? scL(l) : l.vocab).map(w => ({ w, c: card(cid(l, w)) })), n = k => cs.filter(x => stOf(x.c) === k).length;
  return `<div class="zst">${['n', 'l', 'd', 'k'].map(k => `<div><b class="fqc ${k}">${n(k)}</b><span>${ST_LAB[k]}</span></div>`).join('')}<div class="zbar" aria-label="Tiến độ từng từ">${cs.map(x => `<i class="${stOf(x.c)}" title="${esc(x.w.h)} · ${ST_LAB[stOf(x.c)]}"></i>`).join('')}</div></div>`;
}
function hub(inner, bar) {
  const l = curL(), key = curKey();
  const nav = VM.map(m => { const k = vmKey(m), dn = doneToday(k, l); return (VMH[m[0]] ? `<div class="zvg">${VMH[m[0]]}</div>` : '') + `<button class="${k === key ? 'on' : ''}" data-go="${m[0]}" ${m[1] ? `data-vm="${m[1]}"` : ''}><i class="zk ${dn ? 'ok' : ''}">${dn ? '✓' : m[2]}</i><span><b>${m[3]}</b><small>${m[4]}</small></span></button>`; }).join('');
  /* ôn tổng thì ghi là ôn mọi buổi, chỉ ghi tên buổi khi đang học hoặc ôn đúng buổi đó */
  const C = ui.view === 'cards' ? ui.cs : null, on = C && C.started, sl = on ? (C.prac ? C.plid : C.lid) : '', all = ui.view === 'cards' && (!on || !sl || sl === 'all'), hl = (sl && S.lessons.find(x => x.id === sl)) || l;
  const head = all ? (on ? 'Ôn tập tổng hợp' : 'Từ vựng') + '<small>Tất cả các buổi</small>' : `Buổi ${hl.no}<small>${esc(hl.viTitle || hl.title)}</small>`;
  return (ui.wr ? '' : bar) + `<div class="zv${ui.wr ? ' wr-on' : ''}"><aside class="zvnav"><div class="zvh">${head}</div>${nav}${all ? '' : `<button class="zvback" data-go="lesson" data-lid="${esc(hl.id)}">← Về buổi học</button>`}</aside><div class="zvmain">${window.LES && SCV[ui.view] && !ui.wr && !(ui.view === 'match' && ui.mt) && !(ui.view === 'listen' && ui.ln) ? LES.bar(l, ({ vx: ui.vo, match: ui.mo, listen: ui.lo, write: ui.wo }[ui.view] || {}).scope === 'all') : ''}${ui.view === 'cards' || ui.wr ? '' : zStats()}${inner}</div></div>`;
}
VIEWS.vx = bar => {
  const m = VM.find(x => x[1] === (ui.vm || 'mc')) || MC, o = ui.vo = ui.vo || { scope: 'cur', size: '20', weak: true }, l = curL(), pr = (S.mp || {})[byL(vmKey(m), o.scope === 'all' ? 'all' : scId(l))] || { n: 0, ok: 0 }, tot = o.scope === 'all' ? words('all').length : scL(l).length;
  return `<h1>${m[2]} ${m[3]}</h1><div class="card"><p class="muted" style="margin-top:0">${m[4]}. Mỗi từ được hỏi bằng nhiều dạng khác nhau, chấm ngay và kèm đáp án, ví dụ, nghĩa.</p><div class="zkinds">${m[5].map(k => `<span class="tag">${VXN[k]}</span>`).join('')}</div>
  <div class="row" style="margin:12px 0"><label class="small">Phạm vi <select data-zvo="scope"><option value="cur" ${o.scope === 'cur' ? 'selected' : ''}>${scNm(l)} (${scL(l).length} từ)</option><option value="all" ${o.scope === 'all' ? 'selected' : ''}>Tất cả các buổi (${words('all').length} từ)</option></select></label><label class="small">Số từ <select data-zvo="size">${['10', '20', '30', 'all'].map(v => `<option value="${v}" ${o.size === v ? 'selected' : ''}>${v === 'all' ? 'Tất cả (' + tot + ')' : v + ' từ'}</option>`).join('')}</select></label><label class="small"><input type="checkbox" data-zvo="weak" ${o.weak ? 'checked' : ''}> Ưu tiên từ chưa luyện / hay sai</label></div>
  <button class="btn pri" data-zv="vxgo">▶ Bắt đầu luyện</button>${pr.n ? `<p class="small muted" style="margin:12px 0 0">${o.scope === 'all' ? 'Tất cả các buổi' : scNm(l)}: đã làm ${pr.n} câu ở mục này · đúng ${Math.round(100 * pr.ok / pr.n)}%.</p>` : ''}</div>`;
};
/* Danh sách từ */
VIEWS.list = bar => {
  const l = curL(); if (!l) return empty(); const f = ui.lf || 'all', q = (ui.lq || '').toLowerCase().trim(), all = l.vocab.map(w => ({ w, c: card(cid(l, w)) })).map(x => (x.s = stOf(x.c), x)), cnt = k => k === 'all' ? all.length : all.filter(x => x.s === k).length;
  const rows = all.filter(x => (f === 'all' || x.s === f) && (!q || (x.w.h + ' ' + x.w.p + ' ' + x.w.m).toLowerCase().includes(q))).map(x => { const w = x.w; return `<div class="zw"><div class="zw1"><span class="hz cn">${esc(w.h)}</span><span class="py">${esc(w.p)}</span><button class="ico" data-say="${esc(w.h)}" title="Nghe" aria-label="Nghe">🔊</button><span class="zs ${x.s}">${ST_LAB[x.s]}</span></div><div class="zw2"><b>${esc(w.m)}</b>${w.pos || w.note ? ` <small class="muted">${esc(w.pos || '')}${w.note ? ' · ' + esc(w.note) : ''}</small>` : ''}</div>${w.ex ? `<div class="zw3"><div class="row"><span class="cn">${esc(w.ex.h)}</span><button class="ico" data-say="${esc(w.ex.h)}" aria-label="Nghe câu">🔊</button></div><div class="py small">${esc(w.ex.p)}</div><div class="small muted">${esc(w.ex.vi)}</div></div>` : ''}</div>`; }).join('') || '<p class="muted">Không có từ nào khớp bộ lọc.</p>';
  return `<h1>📋 Danh sách từ · Buổi ${l.no}</h1><div class="zfl">${[['all', 'Tất cả'], ['n', 'Mới'], ['l', 'Đang học'], ['d', 'Cần ôn'], ['k', 'Đã nhớ']].map(a => `<button class="${f === a[0] ? 'on' : ''}" data-zv="lf" data-v="${a[0]}">${a[1]} <small>${cnt(a[0])}</small></button>`).join('')}<input type="search" data-zvq placeholder="Tìm chữ Hán, pinyin, nghĩa…" value="${esc(ui.lq || '')}" aria-label="Tìm từ"></div><div class="zwl">${rows}</div>`;
};

/* ---------- Nghe nhanh: 3 trò chơi nghe, không phải trắc nghiệm ---------- */
const lnPool = () => { const base = (ui.lo && ui.lo.scope === 'all') ? words('all') : scL(curL()).map(w => ({ w, l: curL(), id: cid(curL(), w) })), seen = new Set(); return shuffle(base).filter(x => { if (seen.has(x.w.h)) return false; seen.add(x.w.h); return true; }); };
const LN_KINDS = [['bingo', '🎯', 'Bingo nghe', 'Nghe một từ rồi chạm đúng ô trong lưới 3×3. Xóa sạch 9 ô càng nhanh, càng ít lỗi càng tốt.'], ['tf', '⚖️', 'Khớp hay không', 'Nghe một từ, đọc nghĩa hiện trên màn hình rồi quyết định: khớp hay không khớp. 12 lượt.'], ['seq', '🧠', 'Nhớ thứ tự', 'Nghe một dãy từ (3 rồi 4, 5 từ…), sau đó chạm lại đúng thứ tự đã nghe. Có 3 mạng.']];
function lnSay() { const L = ui.ln; if (L && L.kind === 'bingo' && L.queue[0]) say(L.map[L.queue[0]].h); }
function lnStart(kind) {
  const pool = lnPool(), more = []; ui.lo = ui.lo || { scope: 'cur', py: false };
  if (pool.length < 6) { toastZ('Cần ít nhất 6 từ khác nhau để chơi.'); return; }
  if (kind === 'bingo') { if (pool.length < 9) curL().vocab.concat(words('all').map(x => x.w)).forEach(w => { const f = words('all').find(x => x.w === w); if (f && pool.length + more.length < 9 && !pool.concat(more).some(x => x.w.h === w.h)) more.push(f); }); if (pool.length + more.length < 9) { toastZ('Bingo cần ít nhất 9 từ: hãy chọn "Tất cả các buổi".'); return; } const own = pool.slice(0, 9), ws = shuffle(own.concat(more)); /* bài có ít hơn 9 từ: thêm từ khác làm ô nhiễu, chỉ hỏi từ của bài */ ui.ln = { kind, tiles: shuffle(ws.map(x => x.id)), map: Object.fromEntries(ws.map(x => [x.id, x.w])), queue: shuffle(own.map(x => x.id)), tot: own.length, ok: {}, err: 0, t0: Date.now(), bad: null, lock: false, hard: {}, done: false }; lnSay(); }
  else if (kind === 'tf') { const n = Math.min(12, pool.length), items = pool.slice(0, n).map(x => { const ok = Math.random() < .5, o = pool.filter(y => y.w.m !== x.w.m); return { id: x.id, w: x.w, ok, shown: ok ? x.w.m : o[Math.floor(Math.random() * o.length)].w.m }; }); ui.ln = { kind, items, i: 0, score: 0, ans: null, t0: Date.now(), done: false, hard: {} }; say(items[0].w.h); }
  else { ui.ln = { kind: 'seq', pool: pool.map(x => ({ id: x.id, w: x.w })), n: 3, round: 1, rounds: 6, lives: 3, score: 0, res: null, t0: Date.now(), done: false }; lnRound(); }
  ui.ln.sc = ui.lo.scope === 'all' ? 'all' : scId(curL()); render();
}
function lnRound() { const L = ui.ln, ps = shuffle(L.pool), seq = ps.slice(0, L.n), extra = ps.slice(L.n, Math.max(6, L.n + 3)); L.seq = seq.map(x => x.id); L.map = Object.fromEntries(seq.concat(extra).map(x => [x.id, x.w])); L.tiles = shuffle(seq.concat(extra).map(x => x.id)); L.pick = []; L.res = null; setTimeout(lnPlaySeq, 350); }
function lnPlaySeq() { const L = ui.ln; if (L && L.kind === 'seq' && !L.done && ui.view === 'listen') speakList(L.seq.map(id => ({ t: L.map[id].h, pitch: 1.1 }))); }
function lnFinish() { const L = ui.ln; L.done = true; L.time = Math.round((Date.now() - L.t0) / 1000); markDone('listen', L.sc); }
function lnTile(L, id) {
  const w = L.map[id], ok = L.ok && L.ok[id], bad = L.bad && L.bad === id, pk = L.pick ? L.pick.indexOf(id) : -1, right = L.res && L.seq.indexOf(id) >= 0;
  const cls = 'mtt lnt ' + (ok ? 'ok ' : '') + (bad ? 'bad ' : '') + (pk >= 0 ? 'sel ' : '') + (L.res && right ? 'ok ' : '');
  return `<button class="${cls}" data-ln="tile" data-id="${esc(id)}" ${ok || (L.res) ? 'disabled' : ''}><span class="cn hz">${esc(w.h)}</span>${ui.lo && ui.lo.py ? `<small class="py">${esc(w.p)}</small>` : ''}${pk >= 0 ? `<i class="lnb">${pk + 1}</i>` : ''}</button>`;
}
VIEWS.listen = bar => {
  const L = ui.ln; ui.lo = ui.lo || { scope: 'cur', py: false };
  if (!L) { const l = curL(); return `<h1>🎧 Nghe nhanh</h1><div class="card"><p class="muted" style="margin-top:0">Ba trò chơi nghe rèn phản xạ, không phải câu trắc nghiệm chọn A/B/C/D. Trò nào cũng có đồng hồ, số lỗi và danh sách từ hay nhầm.</p><div class="row" style="margin:6px 0 12px"><label class="small">Phạm vi <select data-lno="scope"><option value="cur" ${ui.lo.scope === 'cur' ? 'selected' : ''}>${scNm(l)}</option><option value="all" ${ui.lo.scope === 'all' ? 'selected' : ''}>Tất cả các buổi</option></select></label><label class="small"><input type="checkbox" data-lno="py" ${ui.lo.py ? 'checked' : ''}> Hiện pinyin trên ô chữ</label></div><div class="lnk">${LN_KINDS.map(k => `<div class="lnc"><b>${k[1]} ${k[2]}</b><p class="small muted">${k[3]}</p><button class="btn pri" data-ln="start" data-k="${k[0]}">▶ Chơi</button></div>`).join('')}</div></div>`; }
  if (L.done) { const sc = L.kind === 'bingo' ? (L.err <= 1 ? 3 : L.err <= 4 ? 2 : 1) : L.kind === 'tf' ? (L.score >= 11 ? 3 : L.score >= 8 ? 2 : 1) : (L.score >= 6 ? 3 : L.score >= 4 ? 2 : 1), hw = Object.keys(L.hard || {}).map(id => (L.map && L.map[id]) || (L.items && (L.items.find(x => x.id === id) || {}).w)).filter(Boolean).slice(0, 6);
    const head = L.kind === 'bingo' ? `${L.tot || 9} ô · ${L.time} giây · ${L.err} lỗi` : L.kind === 'tf' ? `${L.score}/${L.items.length} lượt đúng · ${L.time} giây` : `Qua ${L.score} vòng · dãy dài nhất: ${L.maxn} từ`;
    return `<h1>🎧 Nghe nhanh</h1><div class="card" style="text-align:center"><div class="score">${'⭐'.repeat(sc)}${'☆'.repeat(3 - sc)}</div><h2>${head}</h2>${hw.length ? `<p class="muted small" style="margin-bottom:6px">Từ hay nhầm:</p><div class="row" style="justify-content:center">${hw.map(w => `<span class="tag"><span class="cn">${esc(w.h)}</span> ${esc(w.p)} · ${esc(w.m)}</span>`).join('')}</div>` : ''}<div class="row" style="justify-content:center;margin-top:14px"><button class="btn pri" data-ln="start" data-k="${L.kind}">Chơi lại</button><button class="btn" data-ln="menu">Đổi trò chơi</button></div></div>`; }
  if (L.kind === 'bingo') { const t = L.queue[0]; return `<div class="row small muted" style="margin-bottom:8px"><b>Còn ${L.queue.length}/${L.tot || 9} từ</b><span>Lỗi ${L.err}</span><span class="sp"></span><span id="mtclock">⏱ 0:00</span><button class="btn sm" data-ln="menu">Thoát</button></div><div class="card" style="text-align:center;padding:12px"><button class="btn pri" data-ln="replay" style="font-size:18px">🔊 Nghe lại từ cần tìm</button><p class="small muted" style="margin:6px 0 0">Chạm vào ô chữ Hán bạn vừa nghe.</p></div><div class="lng">${L.tiles.map(id => lnTile(L, id)).join('')}</div>`; }
  if (L.kind === 'tf') { const it = L.items[L.i], a = L.ans; return `<div class="row small muted" style="margin-bottom:8px"><b>Lượt ${L.i + 1}/${L.items.length}</b><span>Đúng ${L.score}</span><span class="sp"></span><button class="btn sm" data-ln="menu">Thoát</button></div><div class="card" style="text-align:center"><button class="btn" data-ln="replay" style="font-size:18px">🔊 Nghe từ</button><p class="muted small" style="margin:12px 0 4px">Từ bạn vừa nghe có nghĩa là:</p><h2 style="margin:0 0 14px">“${esc(it.shown)}”</h2>${a == null ? `<div class="lntf"><button class="btn lny" data-ln="tfa" data-v="1">✔ Khớp</button><button class="btn lnn" data-ln="tfa" data-v="0">✘ Không khớp</button></div>` : `<div class="lnfb ${a === it.ok ? 'ok' : 'bad'}"><b>${a === it.ok ? '✔ Chính xác!' : '✘ Chưa đúng.'}</b> <span class="cn hz" style="font-size:26px">${esc(it.w.h)}</span> ${esc(it.w.p)} = <b>${esc(it.w.m)}</b></div><button class="btn pri" data-ln="tfnext" style="margin-top:12px">${L.i + 1 >= L.items.length ? 'Xem kết quả' : 'Tiếp ▶'}</button>`}</div>`; }
  return `<div class="row small muted" style="margin-bottom:8px"><b>Vòng ${L.round}/${L.rounds}</b><span>Dãy ${L.n} từ</span><span>${'❤️'.repeat(L.lives)}${'🖤'.repeat(3 - L.lives)}</span><span class="sp"></span><button class="btn sm" data-ln="menu">Thoát</button></div><div class="card" style="text-align:center;padding:12px"><button class="btn pri" data-ln="replay" style="font-size:18px">🔊 Nghe dãy ${L.n} từ</button><p class="small muted" style="margin:6px 0 0">Chạm các ô theo đúng thứ tự đã nghe (${L.pick.length}/${L.n}).</p></div><div class="lng">${L.tiles.map(id => lnTile(L, id)).join('')}</div>${L.res ? `<div class="lnfb ${L.res}" style="margin-top:12px"><b>${L.res === 'ok' ? '✔ Đúng thứ tự!' : '✘ Sai thứ tự.'}</b> Dãy đúng: ${L.seq.map(id => `<span class="tag"><span class="cn">${esc(L.map[id].h)}</span> ${esc(L.map[id].m)}</span>`).join(' ')}</div><button class="btn pri" data-ln="seqnext" style="margin-top:10px">${L.lives <= 0 || L.round >= L.rounds ? 'Xem kết quả' : 'Vòng tiếp ▶'}</button>` : ''}`;
};
document.addEventListener('click', e => {
  const t = e.target.closest('[data-ln]'); if (!t) return; const d = t.dataset, L = ui.ln;
  if (d.ln === 'start') { lnStart(d.k); return; } if (d.ln === 'menu') { stopSay(); ui.ln = null; render(); return; }
  if (!L) return;
  if (d.ln === 'replay') { if (L.kind === 'bingo') lnSay(); else if (L.kind === 'tf') say(L.items[L.i].w.h); else lnPlaySeq(); return; }
  if (d.ln === 'tile') {
    const id = d.id;
    if (L.kind === 'bingo') { if (L.lock || L.ok[id]) return; if (id === L.queue[0]) { L.ok[id] = 1; L.queue.shift(); if (!L.queue.length) { lnFinish(); render(); return; } render(); lnSay(); } else { L.err++; L.hard[L.queue[0]] = (L.hard[L.queue[0]] || 0) + 1; L.bad = id; L.lock = true; render(); setTimeout(() => { L.bad = null; L.lock = false; if (ui.view === 'listen') render(); }, 450); } return; }
    if (L.kind === 'seq') { if (L.res || L.pick.includes(id)) return; L.pick.push(id); if (L.pick.length === L.n) { const ok = L.pick.every((x, i) => x === L.seq[i]); L.res = ok ? 'ok' : 'bad'; L.maxn = Math.max(L.maxn || 0, ok ? L.n : L.maxn || 0); if (ok) L.score++; else { L.lives--; L.seq.forEach(s => { L.hard = L.hard || {}; L.hard[s] = (L.hard[s] || 0) + 1; }); } } render(); return; }
  }
  if (d.ln === 'tfa' && L.ans == null) { const it = L.items[L.i], v = d.v === '1'; L.ans = v; if (v === it.ok) L.score++; else L.hard[it.id] = 1; render(); return; }
  if (d.ln === 'tfnext') { L.i++; L.ans = null; if (L.i >= L.items.length) { L.map = Object.fromEntries(L.items.map(x => [x.id, x.w])); lnFinish(); } else say(L.items[L.i].w.h); render(); return; }
  if (d.ln === 'seqnext') { if (L.lives <= 0 || L.round >= L.rounds) { lnFinish(); L.maxn = L.maxn || 0; } else { L.round++; if (L.res === 'ok') L.n = Math.min(6, L.n + 1); lnRound(); } render(); return; }
});
document.addEventListener('change', e => { const d = e.target.dataset || {}; if (!d.lno) return; ui.lo = ui.lo || { scope: 'cur', py: false }; ui.lo[d.lno] = e.target.type === 'checkbox' ? e.target.checked : e.target.value; render(); });
setInterval(() => { const e = document.getElementById('mtclock'), L = ui.ln; if (e && L && !L.done && ui.view === 'listen') e.textContent = '⏱ ' + mmss(Date.now() - L.t0); }, 500);
/* Tìm cặp */
const MT_MODES = [['hm', 'Chữ Hán ↔ Nghĩa'], ['hp', 'Chữ Hán ↔ Pinyin'], ['ah', 'Âm thanh ↔ Chữ Hán']];
function mtStart() {
  const o = ui.mo = ui.mo || { mode: 'hm', n: '12', scope: 'cur' }, base = (o.scope === 'all' ? words('all') : scL(curL()).map(w => ({ w, l: curL(), id: cid(curL(), w) })));
  const key = o.mode === 'hp' ? x => x.w.p : x => x.w.m, seen = new Set(); let pool = shuffle(base).filter(x => { const k = key(x); if (seen.has(k)) return false; seen.add(k); return true; });
  const n = Math.min(+o.n, pool.length); if (n < 3) { toastZ('Cần ít nhất 3 từ khác nhau để chơi.'); return; }
  pool = pool.slice(0, n); const rounds = []; for (let i = 0; i < n; i += 6)rounds.push(pool.slice(i, i + 6)); if (rounds.length > 1 && rounds[rounds.length - 1].length < 3) { const last = rounds.pop(); rounds[rounds.length - 1].push(...last); }
  ui.mt = { mode: o.mode, rounds, r: 0, sel: null, ok: {}, err: 0, t0: Date.now(), bad: null, hard: {}, done: false, total: n, sc: o.scope === 'all' ? 'all' : scId(curL()) }; mtRound();
}
function mtRound() { const T = ui.mt, ws = T.rounds[T.r]; T.L = shuffle(ws.map(x => x.id)); T.R = shuffle(ws.map(x => x.id)); T.map = {}; ws.forEach(x => T.map[x.id] = x.w); T.sel = null; }
function mtTile(T, side, id, i) {
  const w = T.map[id], on = T.sel && T.sel.side === side && T.sel.id === id, ok = T.ok[id], bad = T.bad && T.bad.some(b => b.side === side && b.id === id), cls = 'mtt ' + (ok ? 'ok ' : '') + (on ? 'sel ' : '') + (bad ? 'bad ' : '');
  let inner; if (side === 'L') inner = T.mode === 'ah' ? '🔊' : `<span class="cn hz">${esc(w.h)}</span>`; else inner = T.mode === 'hm' ? esc(w.m) : T.mode === 'hp' ? esc(w.p) : `<span class="cn hz">${esc(w.h)}</span>`;
  return `<button class="${cls}" data-mt="tile" data-s="${side}" data-id="${esc(id)}" ${ok ? 'disabled' : ''}>${inner}</button>`;
}
function mtClick(side, id) {
  const T = ui.mt; if (!T || T.done || T.ok[id] || T.lock) return; if (side === 'L' && T.mode === 'ah') say(T.map[id].h);
  if (!T.sel || T.sel.side === side) { T.sel = (T.sel && T.sel.side === side && T.sel.id === id) ? null : { side, id }; render(); return; }
  const a = T.sel.id, b = id;
  if (a === b) { T.ok[id] = 1; T.sel = null; if (T.mode !== 'ah') say(T.map[id].h); if (T.L.every(x => T.ok[x])) { T.lock = true; render(); setTimeout(() => { T.lock = false; if (T.r + 1 < T.rounds.length) { T.r++; mtRound(); } else mtFinish(); render(); }, 650); } else render(); }
  else { T.err++; T.hard[a] = (T.hard[a] || 0) + 1; T.hard[b] = (T.hard[b] || 0) + 1; T.bad = [T.sel, { side, id }]; T.sel = null; T.lock = true; render(); setTimeout(() => { T.bad = null; T.lock = false; if (ui.view === 'match') render(); }, 450); }
}
function mtFinish() { const T = ui.mt; T.done = true; T.time = Math.round((Date.now() - T.t0) / 1000); S.match = S.match || { plays: 0 }; S.match.plays++; const k = T.mode + T.total; S.match.best = S.match.best || {}; const b = S.match.best[k]; T.rec = !b || T.err < b.err || (T.err === b.err && T.time < b.time); if (T.rec) S.match.best[k] = { err: T.err, time: T.time }; markDone('match', T.sc); }
VIEWS.match = bar => {
  const T = ui.mt;
  if (!T) { const o = ui.mo = ui.mo || { mode: 'hm', n: '12', scope: 'cur' }, l = curL(), bs = (S.match || {}).best || {}, b = bs[o.mode + o.n];
    return `<h1>🔗 Tìm cặp</h1><div class="card"><p class="muted" style="margin-top:0">Chạm một ô bên trái rồi chạm ô bên phải tương ứng. Ghép đúng hết một vòng (6 cặp) để sang vòng sau. Càng ít lỗi và càng nhanh thì càng tốt.</p><div class="row" style="margin:10px 0"><label class="small">Kiểu chơi <select data-mto="mode">${MT_MODES.map(m => `<option value="${m[0]}" ${o.mode === m[0] ? 'selected' : ''}>${m[1]}</option>`).join('')}</select></label><label class="small">Số cặp <select data-mto="n">${['6', '12', '18', '24'].map(v => `<option value="${v}" ${o.n === v ? 'selected' : ''}>${v} cặp</option>`).join('')}</select></label><label class="small">Phạm vi <select data-mto="scope"><option value="cur" ${o.scope === 'cur' ? 'selected' : ''}>${scNm(l)}</option><option value="all" ${o.scope === 'all' ? 'selected' : ''}>Tất cả các buổi</option></select></label></div><button class="btn pri" data-mt="start">▶ Bắt đầu</button>${b ? `<p class="small muted" style="margin:12px 0 0">Kỷ lục kiểu này: ${b.err} lỗi · ${b.time} giây.</p>` : ''}</div>`; }
  if (T.done) { const stars = T.err <= Math.floor(T.total / 8) ? 3 : T.err <= Math.floor(T.total / 3) ? 2 : 1, hard = Object.keys(T.hard).sort((a, b) => T.hard[b] - T.hard[a]).slice(0, 5);
    const hw = hard.map(id => { for (const r of T.rounds) { const x = r.find(y => y.id === id); if (x) return x.w; } return null; }).filter(Boolean);
    return `<h1>🔗 Tìm cặp</h1><div class="card" style="text-align:center"><div class="score">${'⭐'.repeat(stars)}${'☆'.repeat(3 - stars)}</div><h2>${T.total} cặp · ${T.time} giây · ${T.err} lỗi</h2>${T.rec ? '<p><b>🏆 Kỷ lục mới cho kiểu chơi này!</b></p>' : ''}${hw.length ? `<p class="muted small" style="margin-bottom:6px">Các từ hay nhầm:</p><div class="row" style="justify-content:center">${hw.map(w => `<span class="tag"><span class="cn">${esc(w.h)}</span> ${esc(w.p)} · ${esc(w.m)}</span>`).join('')}</div>` : ''}<div class="row" style="justify-content:center;margin-top:14px"><button class="btn pri" data-mt="again">Chơi lại</button><button class="btn" data-mt="menu">Đổi kiểu chơi</button></div></div>`; }
  const left = T.L.map((id, i) => mtTile(T, 'L', id, i)).join(''), right = T.R.map((id, i) => mtTile(T, 'R', id, i)).join(''), okN = Object.keys(T.ok).length;
  return `<div class="row small muted" style="margin-bottom:8px"><b>Vòng ${T.r + 1}/${T.rounds.length}</b><span>Đúng ${okN}/${T.total}</span><span>Lỗi ${T.err}</span><span class="sp"></span><span id="mtclock">⏱ 0:00</span><button class="btn sm" data-mt="menu">Thoát</button></div><div class="mtg"><div class="mtc">${left}</div><div class="mtc">${right}</div></div>`;
};
setInterval(() => { const e = document.getElementById('mtclock'), T = ui.mt; if (e && T && !T.done) e.textContent = '⏱ ' + mmss(Date.now() - T.t0); }, 500);
document.addEventListener('click', e => {
  const t = e.target.closest('[data-mt],[data-zv]'); if (!t) return; const d = t.dataset;
  if (d.mt === 'tile') { mtClick(d.s, d.id); return; }
  if (d.mt === 'start' || d.mt === 'again') { mtStart(); render(); return; }
  if (d.mt === 'menu') { ui.mt = null; render(); return; }
  if (d.zv === 'vxgo') { const m = VM.find(x => x[1] === (ui.vm || 'mc')) || MC, o = ui.vo, l = curL(), k = byL(vmKey(m), o.scope === 'all' ? 'all' : scId(l)); if (window.VX) VX.open({ mode: 'set', ids: o.scope !== 'all' && scId(l) !== l.id ? scL(l).map(w => cid(l, w)) : null, grp: o.scope === 'all' ? 'all' : l.id, size: o.size, per: '2', weak: o.weak, kinds: m[5], title: m[3] + (o.scope === 'all' ? '' : ' · ' + scNm(l)), zmode: k }); return; }
  if (d.zv === 'lf') { ui.lf = d.v; render(); }
});
document.addEventListener('change', e => { const d = e.target.dataset || {}; if (d.zvo) { ui.vo = ui.vo || { scope: 'cur', size: '20', weak: true }; ui.vo[d.zvo] = e.target.type === 'checkbox' ? e.target.checked : e.target.value; render(); } else if (d.mto) { ui.mo = ui.mo || { mode: 'hm', n: '12', scope: 'cur' }; ui.mo[d.mto] = e.target.value; render(); } });
/* Tìm từ: chờ người dùng ngừng gõ 150ms mới vẽ lại; không vẽ lại khi bộ gõ (Telex, pinyin) đang ghép chữ */
document.addEventListener('input', e => { if (e.target.dataset && e.target.dataset.zvq != null) { ui.lq = e.target.value; if (e.isComposing) return; clearTimeout(ui.zqT); ui.zqT = setTimeout(() => { const q0 = document.querySelector('[data-zvq]'), p = q0 ? q0.selectionStart : 0; render(); const q = document.querySelector('[data-zvq]'); if (q) { q.focus(); try { q.setSelectionRange(p, p); } catch (err) { } } }, 150); } });
document.addEventListener('compositionend', e => { if (e.target.dataset && e.target.dataset.zvq != null) e.target.dispatchEvent(new Event('input', { bubbles: true })); });


/* ---------- buổi học ---------- */
/* v98: buổi ôn tập (rev): không có từ mới, bài tập chia theo từng phần (parts), điểm lưu riêng từng phần: res['id#phần'] */
const HOI = ['hoi', '👂', 'Nghe hội thoại', 'Nghe hai người nói chuyện, chọn đáp án đúng'], hoiOf = l => (window.ZH_DLG || {})[l.id] || [];
/* v109: buổi thường cũng chia bài tập theo dạng (câu soạn thêm ở zh-ex.js). [mã, biểu tượng, tên, mô tả, nhóm] */
const XG = ['Điền và chọn', 'Viết câu', 'Đọc và đối thoại', 'Nghe'];
const XP = [
  ['dien', '✏️', 'Điền từ vào chỗ trống', 'Chọn từ hợp với câu', 0],
  ['vt', '📍', 'Đặt từ vào đúng vị trí', 'Cho một từ, chọn chỗ đứng của từ đó', 0],
  ['chon', '🔘', 'Chọn câu và nghĩa đúng', 'Hiểu nghĩa của từ và của câu', 0],
  ['sua', '🔧', 'Sửa câu sai', 'Tìm cách sửa đúng cho câu bị lỗi', 0],
  ['xep', '🧩', 'Sắp xếp thành câu', 'Ghép đủ các từ cho sẵn', 1],
  ['dich', '✍️', 'Dịch câu, có từ thừa', 'Ghép câu và tự bỏ những từ không cần', 1],
  ['doi', '🔄', 'Đổi câu theo yêu cầu', 'Đổi sang câu hỏi, phủ định, ghép hai câu', 1],
  ['noi', '🔗', 'Nối hai vế câu', 'Chọn vế sau hợp nghĩa', 2],
  ['dap', '💬', 'Đáp lại hội thoại', 'Chọn câu trả lời hợp với câu hỏi', 2],
  ['doan', '📄', 'Điền từ vào đoạn văn', 'Một đoạn ngắn có nhiều chỗ trống', 2],
  ['doc', '⚖️', 'Đọc đoạn, xét đúng sai', 'Đọc hiểu một đoạn ngắn', 2],
  ['nghe', '🎧', 'Nghe câu, chọn nghĩa', 'Phân biệt các câu dễ nghe nhầm', 3],
  [...HOI, 3]];
const MIX = ['mix', '🔀', 'Làm trộn các dạng', '20 câu bất kỳ, đủ mọi dạng'];
const zxOf = l => (window.ZH_EX || {})[l.id] || {}, isGap = e => /_{2,}/.test(e.q);
const exIn = (l, k) => k === 'dien' ? l.exercises.filter(e => e.t === 'mcq' && isGap(e)) : k === 'chon' ? l.exercises.filter(e => e.t === 'mcq' && !isGap(e)) : k === 'xep' ? l.exercises.filter(e => e.t === 'order') : zxOf(l)[k] || [];
const partsOf = l => l.parts ? l.parts.concat(hoiOf(l).length ? [HOI] : []) : XP.filter(p => secN(l, p[0]));
const secN = (l, k) => k === 'hoi' ? hoiOf(l).length : l.parts ? (k === 'nghe' ? Math.min(10, (l.sentences || []).length) : k === 'mix' ? Math.min(20, l.exercises.length) : l.exercises.filter(e => e.sec === k).length) : k === 'mix' ? 20 : exIn(l, k).length;
const secDone = l => partsOf(l).filter(p => secRes(l, p[0])).length;
const secRes = (l, k) => S.res[l.id + '#' + k];
const secList = (l, ps) => (ps || partsOf(l)).map(p => { const r = secRes(l, p[0]), ok = r && r.best >= 80; return `<button class="zsy-i" data-act="exsec" data-sec="${p[0]}" data-lid="${esc(l.id)}"><i class="zk ${ok ? 'ok' : ''}">${ok ? '✓' : p[1]}</i><span><b>${esc(p[2])}</b><small>${esc(p[3])}${r ? ` · tốt nhất ${r.best}%` : ''}</small></span><small class="zsy-n">${secN(l, p[0])} câu</small><em>›</em></button>`; }).join('');
const revCard = l => { const P = partsOf(l), n = P.length, k = P.filter(p => secRes(l, p[0])).length; return `<div class="card lcard" role="button" tabindex="0" data-go="lesson" data-lid="${esc(l.id)}"><span class="lc-cnt" title="Số phần đã làm / tổng số phần">${k}/${n}</span><div class="row"><span class="tag">${esc(l.course)} · Buổi ${l.no}</span></div><div class="hz cn" style="margin-top:8px">${esc(l.title)}</div><div class="muted">${esc(l.viTitle || '')}</div><div class="bar"><i style="width:${Math.round(100 * k / n)}%"></i></div><div class="row lc-foot"><span class="small muted">${l.texts.length} bài khóa · ${l.exercises.length} câu bài tập</span><span class="sp"></span><button class="btn sm pri" data-go="lesson" data-lid="${esc(l.id)}">Vào ôn tập</button></div></div>`; };
function revLesson(l, bar) {
  const it = (ic, lab, sub, attrs) => `<button class="zsy-i" ${attrs}><i class="zk">${ic}</i><span><b>${lab}</b>${sub ? `<small>${sub}</small>` : ''}</span><em>›</em></button>`;
  const done = partsOf(l).filter(p => secRes(l, p[0])).length;
  const hw = (l.homework || []).map((t, i) => `<label class="chk"><input type="checkbox" data-hw="${esc(l.id)}|${i}" ${S.hw[l.id + '|' + i] ? 'checked' : ''}><span>${esc(t)}</span></label>`).join('');
  return bar + `<h1 class="cn">${esc(l.title)}</h1><p class="muted" style="margin-top:-6px">${esc(l.course)} · Buổi ${l.no} · ${esc(l.viTitle)}. Buổi này không có từ mới.</p>
  <div class="zsy"><section class="card zsy-s"><h3>✏️ Bài tập <small>đã làm ${done}/${partsOf(l).length} phần</small></h3>${secList(l)}</section>
  <section class="card zsy-s"><h3>📖 Đọc lại bài khóa <small>${l.texts.length} bài</small></h3>${l.texts.map((t, i) => { const [a, b] = t.title.split('：'); return it(String(i + 1), esc(b) + ` <span class="muted small">${esc(a)}</span>`, esc(t.viTitle), `data-go="text" data-ti="${i}" data-lid="${esc(l.id)}"`); }).join('')}</section>
  <section class="card zsy-s"><h3>🧩 Ngữ pháp và từ vựng</h3>${it('📘', 'Tóm tắt ngữ pháp', `${l.grammar.length} điểm hay nhầm của Buổi 1 đến 5`, `data-go="grammar" data-lid="${esc(l.id)}"`)}${it('🃏', 'Ôn từ đã học', 'Mở Flashcards của các buổi trước', 'data-go="cards"')}
  <h3 style="margin-top:14px">📝 Bài về nhà</h3><div style="padding:0 8px">${hw}</div></section></div>`;
}
VIEWS.lesson = bar => {
  const l = curL(); if (!l) return empty(); if (l.rev) return revLesson(l, bar);
  const rows = l.vocab.map(w => { const c = card(cid(l, w)), st = c.b === 0 ? '<span class="tag">mới</span>' : `<span class="tag">${LVN[c.b]}</span>`; return `<tr><td class="hz cn">${esc(w.h)}</td><td class="py">${esc(w.p)}</td><td>${esc(w.m)}<div class="small muted">${esc(w.pos || '')}</div></td><td>${st}</td><td><button class="ico" data-say="${esc(w.h)}" title="Nghe">🔊</button></td></tr>`; }).join('');
  const hw = (l.homework || []).map((t, i) => `<label class="chk"><input type="checkbox" data-hw="${esc(l.id)}|${i}" ${S.hw[l.id + '|' + i] ? 'checked' : ''}><span>${esc(t)}</span></label>`).join('');
  
  const nT = (l.texts || []).length, nG = (l.grammar || []).length;
  /* v87: trang buổi học dạng "đề cương": mỗi mục một dòng, có dấu ✓ khi đã làm, bấm là vào thẳng */
  const ws = l.vocab.map(w => card(cid(l, w))), O = fcCnt(l.id), r = S.res[l.id];
  const it = (ok, ic, lab, sub, attrs) => `<button class="zsy-i" ${attrs}><i class="zk ${ok ? 'ok' : ''}">${ok ? '✓' : ic}</i><span><b>${lab}</b>${sub ? `<small>${sub}</small>` : ''}</span><em>›</em></button>`;
  const vocab = it(O.t > 0 && O.k === O.t, '🃏', 'Từ vựng: Flashcards', fcLine(O), `data-go="cards" data-lid="${esc(l.id)}"`) +
    VM.filter(m => m[0] !== 'cards' && m[0] !== 'list').map(m => it(doneToday(vmKey(m)), m[2], (m[0] === 'read' ? 'Từ vựng: ' : 'Luyện tập: ') + m[3], m[4] + (doneToday(vmKey(m)) ? ' · hôm nay đã làm' : ''), `data-go="${m[0]}" ${m[1] ? `data-vm="${m[1]}"` : ''} data-lid="${esc(l.id)}"`)).join('');
  const texts = (l.texts || []).map((t, i) => it(false, String(i + 1), esc(t.title), esc(t.viTitle || ''), `data-go="text" data-ti="${i}" data-lid="${esc(l.id)}"`)).join('');
  const gram = it(false, '📘', 'Ngữ pháp: Bài giảng', `${nG} điểm ngữ pháp`, `data-go="grammar" data-lid="${esc(l.id)}"`) + it(secDone(l) === partsOf(l).length, '✏️', 'Luyện tập: Bài tập ngữ pháp', `Đã làm ${secDone(l)}/${partsOf(l).length} dạng`, `data-go="ex" data-lid="${esc(l.id)}"`) + (hoiOf(l).length ? (h => it(h && h.best >= 80, '👂', 'Luyện nghe: Nghe hội thoại', h ? `Điểm tốt nhất ${h.best}%` : `${hoiOf(l).length} đoạn hai người nói chuyện`, `data-act="exsec" data-sec="hoi" data-lid="${esc(l.id)}"`))(secRes(l, 'hoi')) : '') + (window.GK && GK.gmHas && GK.gmHas(l.id) ? it(doneToday('ggame'), '🎮', 'Trò chơi: Ngữ pháp', '3 trò: săn lỗi, xếp toa tàu, leo núi', `data-go="ggame" data-lid="${esc(l.id)}"`) : '');
  return bar + `<h1 class="cn">${esc(l.title)}</h1><p class="muted" style="margin-top:-6px">${esc(l.course)} · Buổi ${l.no}${l.viTitle ? ' · ' + esc(l.viTitle) : ''}</p>
  <div class="zsy"><section class="card zsy-s"><h3>📚 Từ vựng <small>${ws.length} từ</small></h3>${vocab}</section>
  <section class="card zsy-s"><h3>📖 Bài khóa <small>${nT} bài</small></h3>${texts || '<p class="muted">Không có.</p>'}</section>
  <section class="card zsy-s"><h3>🧩 Ngữ pháp <small>${nG} điểm</small></h3>${gram}</section></div>
  <details class="fold"><summary>Bảng từ vựng (${l.vocab.length})</summary><div class="card" style="padding:6px 10px;overflow-x:auto"><table><tr><th>Hán tự</th><th>Pinyin</th><th>Nghĩa</th><th>Trạng thái</th><th></th></tr>${rows}</table></div></details>
  <details class="fold"><summary>Câu mẫu trong bài (${(l.sentences || []).length})</summary><div class="card">${(l.sentences || []).map(s => `<div class="ex1"><div class="row"><span class="hz cn">${esc(s.h)}</span><button class="ico" data-say="${esc(s.h)}">🔊</button></div><div class="py">${esc(s.p)}</div><div class="muted">${esc(s.vi)}</div></div>`).join('')}</div></details>
  <details class="fold"><summary>Bài tập về nhà (${(l.homework || []).length})</summary><div class="card">${hw || '<span class="muted">Không có.</span>'}</div></details>`;
};

/* ---------- thẻ từ vựng: lập lịch kiểu Anki ---------- */
/* Lịch ôn do ts-fsrs tính (Learning steps 1m 10m, Relearning 10m, Review theo FSRS). Mỗi thẻ có 4 lịch tính trước, bấm nút nào chỉ lưu lịch của nút đó. */
const LRN_AHEAD = 20 * 60e3, D = 864e5, GN = { 1: 'Again', 2: 'Hard', 3: 'Good', 4: 'Easy' };
function pvOf(id) {
  if (!SRS.ok) return null; const C = ui.cs, c = S.cards[id] || card(id);
  if (!c.f && c.b >= 4 && c.iv) SRS.migrate(c, c.iv);
  if (!C.pv || C.pv.id !== id) C.pv = { id, p: SRS.preview(c, new Date()) }; return C.pv.p;
}
const scope = () => { const s = new Set(ui.cs.ids || []); return words('all').filter(x => s.has(x.id)); };
/* thẻ đang học chưa đến giờ: xoay vòng theo lượt, thẻ lâu chưa gặp nhất ra trước, không lặp thẻ vừa học */
const rrPick = (lr, C) => { const sn = C.seen || {}, cand = lr.length > 1 ? lr.filter(x => x.id !== C.lastId) : lr; return cand.slice().sort((a, b) => (sn[a.id] || 0) - (sn[b.id] || 0) || card(a.id).due - card(b.id).due)[0].id; };
const lrnCards = () => { const now = Date.now(); return scope().filter(x => { const c = card(x.id); return c.b > 0 && c.st === 'L' && c.due <= now + LRN_AHEAD; }).sort((a, b) => card(a.id).due - card(b.id).due); };
const findW = id => { for (const l of S.lessons) for (const w of l.vocab) if (cid(l, w) === id) return { l, w }; return null; };
const mmss = ms => { const s = Math.max(0, Math.ceil(ms / 1000)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
VIEWS.cards = () => {
  const l = curL(); if (!l) return empty();
  const C = ui.cs; if (!C || !C.started) return cardsHome();
  if (C.prac) {
    const pid = C.pool[0];
    if (!pid) return `<div class="card" style="text-align:center"><div class="score">🌟</div><h2>Ôn lại xong ${C.done} từ</h2><p class="muted">${C.miss ? 'Có ' + C.miss + ' lần chưa nhớ, các từ đó đã được hỏi lại cho đến khi nhớ.' : 'Bạn nhớ hết ngay lần đầu, giỏi lắm!'}</p><div class="row" style="justify-content:center"><button class="btn pri" data-act="prac" data-lid="${esc(C.plid || '')}">🔁 Ôn lại lần nữa</button><button class="btn" data-act="pstop">Về trang Flashcards</button></div></div>`;
    const pf = findW(pid), pw = pf.w;
    const pfront = `${hzPair(pw.h)}${S.settings.py || C.flip ? `<div class="pinyin">${esc(pw.p)}</div>` : ''}`;
    const pback = C.flip ? `<div class="mean">${esc(pw.m)}</div>${pw.ex ? `<div class="exbox"><div class="row"><span class="kai" style="font-size:22px">${esc(pw.ex.h)}</span><button class="ico" data-say="${esc(pw.ex.h)}">🔊</button></div><div class="py small">${esc(pw.ex.p)}</div><div class="small muted">${esc(pw.ex.vi)}</div></div>` : ''}` : '';
    const pbtn = C.flip ? `<div class="grades zbar2" style="grid-template-columns:1fr 1fr"><button class="g1" data-act="pno"><b>✗ Chưa nhớ</b><small>hỏi lại sau</small></button><button class="g3" data-act="pok"><b>✓ Nhớ rồi</b><small>sang từ khác</small></button></div>` : `<div class="zbar2"><button class="btn pri big" data-act="flip">Lật thẻ</button></div>`;
    return `<div class="row small muted"><span title="Ôn lại tự do, không đổi lịch ôn">🔁 Ôn lại · còn <b>${C.pool.length}</b> từ</span><span class="sp"></span><span>Đã nhớ ${C.done}</span>${C.flip ? wrBtn(pid, pw.h) : ''}<button class="btn sm" data-act="pstop">Dừng</button></div><div class="card fc${C.flip ? '' : ' ztap'}"${C.flip ? '' : ' data-act="flip"'}>${pfront}<button class="ico" data-say="${esc(pw.h)}" title="Nghe">🔊</button>${pback}</div>${pbtn}`;
  }
  const now = Date.now(), lr = lrnCards(), dueL = lr.filter(x => card(x.id).due <= now);
  C.pool = C.pool.filter((x, i, a) => a.indexOf(x) === i && findW(x) && (card(x).b === 0 || card(x).st !== 'L'));
  let id = C.cur && findW(C.cur) ? C.cur : (C.force || (dueL.length ? (dueL.length > 1 && dueL[0].id === C.lastId ? dueL[1].id : dueL[0].id) : (C.pool[0] || (lr.length ? rrPick(lr, C) : null)))); if (id && !findW(id)) { C.pool = C.pool.filter(x => x !== id); C.force = null; id = C.pool[0] || null; } C.cur = id;
  const counts = `<b>${C.kind === 'new' ? '➕ Từ mới · Buổi ' + (findW(C.ids[0]) || { l: {} }).l.no : '🔁 Ôn tập'}</b> · còn ${C.pool.length + lr.length} từ`, stop = '<button class="btn sm" data-act="pstop">Dừng</button>';
  if (!id) {
    if (lr.length) { const w = card(lr[0].id).due - now; ui.wt = setTimeout(() => { if (ui.view === 'cards') render(); }, Math.min(1000, Math.max(200, w))); return `<div class="row small muted"><span>${counts}</span><span class="sp"></span>${stop}</div><div class="card" style="text-align:center"><div class="score">⏳</div><h2>Thẻ tiếp theo sau ${mmss(w)}</h2><p class="muted">Bạn còn ${lr.length} thẻ đang học lại. App chờ đến đúng giờ để nhắc, giúp nhớ hiệu quả hơn là lặp lại ngay.</p><div class="row" style="justify-content:center"><button class="btn" data-act="early">Học sớm thẻ này</button><button class="btn" data-act="pstop">Nghỉ</button></div></div>`; }
    return cardsDone(C);
  }
  const f = findW(id), w = f.w, c = card(id);
  const front = `${hzPair(w.h)}${S.settings.py || C.flip ? `<div class="pinyin">${esc(w.p)}</div>` : ''}`;
  const back = C.flip ? `<div class="mean">${esc(w.m)}</div><div class="small muted">${esc(w.pos || '')}${w.note ? ' · ' + esc(w.note) : ''}</div>${w.ex ? `<div class="exbox"><div class="row"><span class="kai" style="font-size:22px">${esc(w.ex.h)}</span><button class="ico" data-say="${esc(w.ex.h)}">🔊</button></div><div class="py small">${esc(w.ex.p)}</div><div class="small muted">${esc(w.ex.vi)}</div></div>` : ''}` : '';
  const GV = { 1: 'Quên', 2: 'Khó', 3: 'Nhớ', 4: 'Dễ' };
  const pv = C.flip ? pvOf(id) : null, grades = C.flip ? (pv ? `<div class="grades zbar2" style="grid-template-columns:repeat(4,1fr)">${[1, 2, 3, 4].map(g => `<button class="g${g}" data-grade="${g}" title="${GN[g]} (phím ${g})"><small style="font-weight:800;color:inherit">${pv.rec[g].label}</small><b>${GV[g]}</b></button>`).join('')}</div>` : `<p class="muted small">${SRS.err ? '⚠ ' + esc(SRS.err) : '⏳ Đang nạp thư viện FSRS...'}</p>`) : `<div class="zbar2"><button class="btn pri big" data-act="flip">Lật thẻ</button></div>`;
  return `<div class="row small muted"><span>${counts}</span><span class="sp"></span>${C.flip ? wrBtn(id, w.h) : ''}<button class="btn sm" data-vx="word" data-id="${esc(id)}">✏️</button>${stop}</div><div class="card fc${C.flip ? '' : ' ztap'}"${C.flip ? '' : ' data-act="flip"'}>${front}<button class="ico" data-say="${esc(w.h)}" title="Nghe">🔊</button>${back}</div>${grades}`;
};
function grade(g) {
  const C = ui.cs; if (!C || C.prac || !C.cur || !C.flip || !SRS.ok) return; const id = C.cur, c = S.cards[id] = S.cards[id] || { b: 0, due: 0, st: 'N', iv: 0, ease: 2.5, lapses: 0, n: 0 };
  let p = pvOf(id); if (Date.now() - p.now > 60000) p = SRS.preview(c, new Date()); /* ôn muộn: tính lại theo giờ thật */
  const was = notYet(c); if (c.b === 0) c.d0 = today(); dayRec().rv++; if (C.pool[0] === id) C.pool.shift();
  SRS.apply(c, p, g); c.st = SRS.isLearning(c) ? 'L' : 'R'; c.iv = c.f.scheduled_days; const fresh = was && !notYet(c); if (fresh && (C.kind === 'new' || c.d0 === today())) c.nd = today(); /* từ mới = thuộc trong phiên Học từ mới, hoặc gặp lần đầu ngay hôm nay */ c.n = (c.n || 0) + 1; if (g === 1) c.lapses = (c.lapses || 0) + 1;
  C.first = C.first || {}; if (!C.first[id]) C.first[id] = g; C.lastId = id; (C.seen = C.seen || {})[id] = Date.now();
  if (c.st === 'R') C.done++; C.force = null; C.cur = null; C.flip = false; C.pv = null; save(); if (c.nd === today()) msnCheck(); render();
}


/* ---------- bài khóa (hội thoại) ---------- */
function sayAll(lines) { speakList(lines.map(x => ({ t: x.h, pitch: x.s === 'A' ? 1 : 1.2 }))); }
VIEWS.text = bar => {
  const l = curL(); if (!l) return empty(); const T = l.texts || [];
  if (!T.length) return bar + `<h1>Bài khóa · Buổi ${l.no}</h1><div class="card"><p class="muted">Buổi này chưa có bài khóa.</p></div>`;
  const ti = Math.min(ui.ti || 0, T.length - 1), tx = T[ti], showPy = l.rev ? !!ui.rpy : ui.tpy !== false, showVi = l.rev ? !!ui.rvi : ui.tvi !== false, key = l.id + '|' + tx.id, ans = (ui.tans || {})[key] || {};
  ui.ti = ti;
  const tabs = l.rev ? `<button class="btn" data-ti="${Math.max(0, ti - 1)}" ${ti ? '' : 'disabled'} aria-label="Bài trước">←</button><select data-act="tsel" aria-label="Chọn bài khóa" style="flex:1;min-width:0;max-width:420px">${T.map((t, i) => `<option value="${i}" ${i === ti ? 'selected' : ''}>${esc(t.title)}</option>`).join('')}</select><button class="btn" data-ti="${Math.min(T.length - 1, ti + 1)}" ${ti < T.length - 1 ? '' : 'disabled'} aria-label="Bài sau">→</button>` : T.map((t, i) => `<button class="btn ${i === ti ? 'pri' : ''}" data-ti="${i}">${esc(t.title.split('：')[0])}</button>`).join('');
  const lines = tx.lines.map(x => `<div class="bub ${x.s === 'A' ? 'a' : 'b'}"><div class="who">${esc(x.s)}</div><div class="bd"><div class="row"><span class="${ui.kai ? 'kai' : 'cn'}" style="font-size:${ui.kai ? 24 : 21}px">${esc(x.h)}</span><button class="ico" data-say="${esc(x.h)}" title="Nghe câu này">🔊</button></div>${showPy ? `<div class="py small">${esc(x.p)}</div>` : ''}${showVi ? `<div class="small muted">${esc(x.vi)}</div>` : ''}</div></div>`).join('');
  const done = Object.keys(ans).length, ok = tx.quiz.filter((q, i) => ans[i] === q.a).length;
  const quiz = tx.quiz.map((q, qi) => `<div class="card"><b>Câu ${qi + 1}.</b> ${pyT(q.q)}<div class="row" style="margin-top:8px">${q.o.map((o, oi) => { const sel = ans[qi] === oi, right = ans[qi] != null && oi === q.a; return `<button class="btn ${ans[qi] != null ? (right ? 'pri' : sel ? 'bad' : '') : ''}" data-tq="${qi}|${oi}" ${ans[qi] != null ? 'disabled' : ''}><span class="cn">${pyT(o)}</span></button>`; }).join('')}</div>${ans[qi] != null ? `<p class="small ${ans[qi] === q.a ? '' : 'muted'}" style="margin:8px 0 0">${ans[qi] === q.a ? '✔ Đúng.' : '✘ Chưa đúng.'} Trong bài: <span class="cn">${pyT(q.exp)}</span></p>` : ''}</div>`).join('');
  return bar + `<h1 class="cn">${esc(l.rev ? tx.title.split('：')[1] : tx.title)}</h1><p class="muted" style="margin-top:-6px">${esc(tx.viTitle)} · ${esc(tx.scene)}</p><div class="row" style="margin-bottom:10px${l.rev ? ';flex-wrap:nowrap' : ''}">${tabs}</div>
  <div class="row" style="margin-bottom:10px"><button class="btn pri" data-act="playall">▶ Nghe cả bài</button><button class="btn" data-act="stopall">⏹ Dừng</button><label class="small"><input type="checkbox" data-act="tpy2" ${showPy ? 'checked' : ''}> Pinyin</label><label class="small"><input type="checkbox" data-act="tvi2" ${showVi ? 'checked' : ''}> Nghĩa tiếng Việt</label><label class="small"><input type="checkbox" data-act="kai" ${ui.kai ? 'checked' : ''}> Chữ viết tay</label></div>
  <details class="fold"><summary>Cách luyện hay nhất</summary><p class="small muted" style="margin:6px 0">Tắt Pinyin và Nghĩa, nghe cả bài rồi tự đọc theo từng câu, sau đó bật lại để kiểm tra. Có thể chỉnh giọng ở Tổng quan → Cài đặt.</p></details>
  <div class="dlg">${lines}</div><h2>Câu hỏi hiểu bài ${done ? `· ${ok}/${tx.quiz.length}` : ''}</h2><div class="row" style="margin-bottom:10px">${pyBtn()}</div><div class="kaiq">${quiz}</div>${done === tx.quiz.length ? `<div class="row"><button class="btn" data-act="tredo">↻ Làm lại</button>${ti < T.length - 1 ? `<button class="btn pri" data-ti="${ti + 1}">Bài khóa tiếp theo →</button>` : ''}</div>` : ''}`;
};

/* ---------- ngữ pháp ---------- */
VIEWS.grammar = bar => {
  const l = curL(); if (!l) return empty();
  const g0 = (l.grammar || []).map((x, i) => `<div class="card"><span class="tag">Điểm ${i + 1}</span><h2 style="margin:8px 0 4px">${esc(x.title)}</h2><div class="formula cn">${esc(x.formula)}</div><ul>${(x.notes || []).map(n => `<li>${esc(n)}</li>`).join('')}</ul>${x.table ? `<div style="overflow-x:auto"><table><tr>${x.table.head.map(h => `<th>${esc(h)}</th>`).join('')}</tr>${x.table.rows.map(r => `<tr>${r.map((c, j) => `<td class="${j === 0 ? (isHan(c) ? 'hz cn' : 'zt-l') : 'cn'}">${esc(c)}</td>`).join('')}</tr>`).join('')}</table></div>` : ''}<h3 style="margin:14px 0 4px">Ví dụ</h3>${x.examples.map(e => `<div class="ex1"><div class="row"><span class="hz cn">${esc(e.h)}</span><button class="ico" data-say="${esc(e.h)}">🔊</button></div>${ui.py ? `<div class="py">${esc(e.p)}</div>` : ''}${ui.vi ? `<div class="muted">${esc(e.vi)}</div>` : ''}</div>`).join('')}</div>`).join(''), g = g0 && window.GMR ? GMR.chinese(g0, l.id) : g0;
  return bar + `<h1>Ngữ pháp · Buổi ${l.no}</h1><div class="row" style="margin-bottom:10px"><label class="small"><input type="checkbox" data-act="tpy" ${ui.py ? 'checked' : ''}> Hiện pinyin</label><label class="small"><input type="checkbox" data-act="tvi" ${ui.vi ? 'checked' : ''}> Hiện nghĩa</label><span class="sp"></span><button class="btn pri" data-go="ex">✏️ Làm bài tập</button></div>${g || '<div class="card muted">Buổi này chưa có ngữ pháp.</div>'}`;
};

/* ---------- bài tập ---------- */
const KIND = { fill: 'Điền từ', order: 'Sắp xếp câu', tr: 'Chọn bản dịch', li: 'Nghe – chọn nghĩa', cz: 'Điền từ vựng vào câu', tf: 'Đúng hay sai', fx: 'Tìm câu đúng ngữ pháp' };
const sentsOf = l => { const seen = new Set(), out = []; (l.grammar || []).flatMap(g => g.examples || []).concat(l.sentences || []).forEach(x => { if (x && x.h && x.vi && !seen.has(x.h)) { seen.add(x.h); out.push(x); } }); return out; };
/* Câu dùng cho bài tập: chỉ lấy câu của chính bài tập (không lấy câu ví dụ trong lý thuyết). */
const drillOf = l => { const seen = new Set(); return (l.exercises || []).filter(e => e.t === 'order' && e.vi && e.tok).map(e => ({ h: e.tok.join(''), p: e.p || '', vi: e.vi })).filter(x => !seen.has(x.h) && seen.add(x.h)); };
const qOf = (l, e) => { const pt = (l.parts || []).find(p => p[0] === e.sec), lab = pt ? pt[2] : ''; return e.t === 'order'
  ? { lab, sk: e.tok.join(''), kd: 'order', k: 'o', p: e.vi, tok: shuffle(e.tok.map((t, i) => ({ t, i }))), a: e.tok.join(''), alt: e.alt, x: [e.tok.join(''), e.p, e.vi], exp: e.exp }
  : { lab, sk: e.q, kd: 'fill', k: 'g', p: e.q, big: e.big, sm: 1, o: e.sec === 'p3' ? e.o.slice() : shuffle(e.o), a: e.o[e.a], han: isHan(e.o[0]) ? 1 : 0, x: e.x, exp: e.exp, w: e.o.map((o, i) => [o, (e.w || [])[i]]).filter(y => y[1]) }; };
const pyLine = s => { const t = zhPy(s).map(x => x[1] ? ' ' + x[1] : ({ '，': ',', '。': '.', '？': '?', '！': '!', '、': ',', '：': ':', '；': ';' }[x[0]] || x[0])).join('').replace(/“ ?/g, ' “').replace(/([”)])(?=\p{L})/gu, '$1 ').replace(/ {2,}/g, ' ').trim(); return t.replace(/(?<=^|[.?!]”? |“|(?:^|\s)[AB]: )\p{L}/gu, m => m.toUpperCase()); };
/* v109: đổi một câu trong zh-ex.js thành câu hỏi của trang bài tập */
function zxQ(l, k, e) {
  const lab = XP.find(p => p[0] === k)[2], b = { lab, sk: k + e.h + e.q, kd: k, k: 'g', g: e.g, han: 1, exp: e.exp, x: [e.h, '', e.vi] }, W = e.w && typeof e.w !== 'string' ? { o: shuffle([e.a].concat(e.w.map(y => y[0]))), a: e.a, w: e.w } : {};
  if (k === 'vt') return Object.assign(b, { p: `Từ “${e.w}” đứng ở chỗ nào?`, big: e.q, sub: e.vi, o: [...'ABCD'].slice(0, e.n), a: 'ABCD'[e.a] });
  if (k === 'sua') return Object.assign(b, W, { p: 'Câu trên bị sai. Chọn cách sửa đúng.', big: '✘ ' + e.q, sub: 'Ý muốn nói: ' + e.vi });
  if (k === 'doi') return Object.assign(b, W, { p: e.p, big: e.q });
  if (k === 'noi') return Object.assign(b, W, { p: 'Chọn vế sau hợp với vế trên.', big: e.q + '……' });
  if (k === 'dap') return Object.assign(b, W, { p: 'Chọn câu trả lời của B.', big: e.q });
  if (k === 'dich') { const a = e.tok.join(''); return Object.assign(b, { sk: k + a, k: 'o', p: e.vi, tok: shuffle(e.tok.concat(e.add).map((t, i) => ({ t, i }))), a, alt: e.alt, x: [a, '', e.vi], add: e.add }); }
  if (k === 'doan') return Object.assign(b, { sk: k + e.P.s[0].t + e.n, p: `Chọn từ cho chỗ trống số ${e.n}.`, big: e.P.s.map(s => s.o ? s.t.replace(/\{.+?\}/, s.n === e.n ? `【${s.n}】` : `（${s.n}）`) : s.t).join(''), o: shuffle(e.o), a: e.a, ph: e.P.s.map(s => s.o ? s.t.replace(/\{.+?\}/, s.o[0]) : s.t).join(''), pv: e.P.s.map(s => s.vi).join(' ') });
  if (k === 'doc') return Object.assign(b, { p: '★ ' + e.q, big: e.big, o: ['Đúng', 'Sai'], a: e.a, han: 0, x: [e.big, '', e.bvi], exp: `Câu ★ nghĩa là “${e.vi}” ${e.exp}`, xl: 'Đoạn văn' });
  return Object.assign(b, { p: '🔊 Nghe câu và chọn nghĩa đúng', auto: e.h, o: shuffle(e.o), a: e.a, han: 0 });
}
const XNEW = ['vt', 'sua', 'dich', 'doi', 'noi', 'dap', 'doan', 'doc', 'nghe'];
function buildX(l, sec) {
  if (sec !== 'mix') return XNEW.includes(sec) ? (a => sec === 'doan' || sec === 'doc' ? a : shuffle(a))(exIn(l, sec)).map(e => zxQ(l, sec, e)) : shuffle(exIn(l, sec)).map(e => oldQ(l, e, sec));
  /* trộn: lần lượt mỗi dạng một câu cho đến khi đủ 20 */
  const P = shuffle(partsOf(l).filter(p => p[0] !== 'hoi').map(p => shuffle(buildX(l, p[0])))), out = []; for (let i = 0; out.length < 20 && P.some(a => a.length); i++) { const q = P[i % P.length].pop(); if (q) out.push(q); }
  return shuffle(out);
}
const oldQ = (l, e, sec) => Object.assign(qOf(l, e), { lab: XP.find(p => p[0] === sec)[2] });
function buildSec(l, sec) {
  if (sec === 'hoi') return hoiOf(l).map(d => ({ lab: 'Nghe hội thoại', sk: d.lines.map(x => x.h).join(''), kd: 'hoi', k: 'g', p: d.q, dlg: d, o: shuffle(d.o.map(x => x[0])), a: d.a, han: 1, x: [d.lines.map(x => x.h).join(''), '', d.qvi], exp: d.exp, w: d.w }));
  if (!l.parts) return buildX(l, sec);
  if (sec === 'nghe') { const ss = shuffle(l.sentences || []); return ss.slice(0, 10).map(s => ({ lab: 'Nghe câu, chọn nghĩa', sk: s.h, kd: 'li', k: 'g', p: '🔊 Nghe câu và chọn nghĩa đúng', auto: s.h, o: shuffle([s.vi].concat(shuffle(ss.filter(y => y !== s)).slice(0, 3).map(y => y.vi))), a: s.vi, x: [s.h, s.p, s.vi], exp: '' })); }
  return (sec === 'mix' ? shuffle(l.exercises).slice(0, 20) : l.exercises.filter(e => e.sec === sec)).map(e => qOf(l, e));
}
/* v89: lời giải siêu chi tiết cho bài tập tiếng Trung: câu đúng + pinyin + nghĩa, tách từng từ (Hán · pinyin · nghĩa),
   điểm ngữ pháp liên quan, và nút AI giải thích từng bước (lưu lại, mở lại không tốn tiền). */
const DEEP_K = 'zh.deep.v1'; let DEEP = {}; try { DEEP = JSON.parse(localStorage.getItem(DEEP_K) || '{}'); } catch (e) { }
const deepKey = s => { let h = 0; for (const c of s) h = (h * 31 + c.charCodeAt(0)) | 0; return 'k' + (h >>> 0).toString(36); };
const isHan = s => /[一-鿿]/.test(s || '');
const zhDict = () => { if (zhDict.m && zhDict.n === S.lessons.length) return zhDict.m; const m = new Map(); S.lessons.forEach(l => (l.vocab || []).forEach(w => { if (w.h && !m.has(w.h)) m.set(w.h, w); })); (window.ZH_DICT1 || []).forEach(([h, p, mm]) => { if (h && !m.has(h)) m.set(h, { h, p, m: mm }); }); zhDict.m = m; zhDict.n = S.lessons.length; return m; };
const zhSeg = s => { const m = zhDict(), out = []; let i = 0; const t = String(s || ''); while (i < t.length) { if (!isHan(t[i])) { i++; continue; } let hit = null; for (let n = Math.min(6, t.length - i); n >= 1; n--) { const w = m.get(t.slice(i, i + n)); if (w) { hit = w; break; } } if (hit) { if (!out.some(x => x.h === hit.h)) out.push(hit); i += hit.h.length; } else { if (!out.some(x => x.h === t[i])) out.push({ h: t[i], p: '', m: '' }); i++; } } return out; };
/* v103: pinyin đặt trên đầu từng từ trong bài tập (nút Hiện pinyin, nhớ lựa chọn). Câu hỏi về chính pinyin / thanh điệu thì không hiện vì sẽ lộ đáp án. */
const PYX = new Map((window.ZH_PY || '').split(';').filter(Boolean).map(x => x.split('|')));
/* tách câu thành [chữ, pinyin]; xử lý 只 (lượng từ zhī / chỉ zhǐ) và biến điệu của 一, 不 theo âm tiết sau */
function zhPy(s) {
  const m = zhDict(), t = String(s == null ? '' : s), a = []; let i = 0;
  while (i < t.length) {
    if (!isHan(t[i])) { a.push([t[i++], '']); continue; } let h = t[i], p = '';
    for (let n = Math.min(6, t.length - i); n >= 1; n--) { const k = t.slice(i, i + n), w = m.get(k), v = PYX.get(k) || (w && w.p); if (v) { h = k; p = v; break; } }
    a.push([h, p]); i += h.length;
  }
  const t4 = p => { const c = (String(p).match(/[āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]/) || [''])[0], v = String(p).match(/^[^aeiouüāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]*[aeiouü]*/i); return c && !/[aeiouü][^aeiouüāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]+[aeiouü]*$/i.test(v[0]) ? 'àèìòùǜ'.includes(c) : false; };
  a.forEach((x, j) => {
    const pr = a[j - 1] || ['', ''], nx = a[j + 1] || ['', ''], num = /[零一二三四五六七八九十百两几]$/;
    if (x[0] === '只') x[1] = num.test(pr[0]) || /[这那每哪]$/.test(pr[0]) ? 'zhī' : 'zhǐ';
    if (x[0] === '不' && nx[1]) x[1] = pr[0] && pr[0] === nx[0] ? 'bu' : t4(nx[1]) ? 'bú' : 'bù';
    if (x[0] === '一' && nx[1] && !num.test(nx[0]) && !/^[月号年]/.test(nx[0]) && !num.test(pr[0]) && !/[第期]$/.test(pr[0])) x[1] = nx[0][0] === '个' || t4(nx[1]) ? 'yí' : 'yì';
  });
  return a;
}
const zhRuby = s => zhPy(s).map(x => x[1] ? `<ruby>${esc(x[0])}<rt>${esc(x[1])}</rt></ruby>` : esc(x[0])).join('');
const askPy = q => /pinyin|phiên âm|thanh điệu|cách đọc/i.test([q.p, q.lab, q.kind, q.sub].join(' ')) || !!q.py || (q.o || []).some(o => !isHan(o) && /[āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]/.test(o) && /[ǎěǐǒǔāēīōūǖǘǚǜ]/.test((q.o || []).join('')));
const pyOn = () => !!S.settings.epy, pyT = (s, q) => pyOn() && !(q && askPy(q)) ? zhRuby(s) : esc(s);
const pyBtn = q => q && askPy(q) ? '' : `<button class="btn sm pyb ${pyOn() ? 'on' : ''}" data-act="epy" aria-pressed="${pyOn()}">${pyOn() ? 'Ẩn pinyin' : 'Hiện pinyin'}</button>`;
const zhSegAll = s => { const m = zhDict(), out = []; let i = 0; const t = String(s || ''); while (i < t.length) { if (!isHan(t[i])) { i++; continue; } let hit = null; for (let n = Math.min(6, t.length - i); n >= 1; n--) { const w = m.get(t.slice(i, i + n)); if (w) { hit = w; break; } } out.push(hit || { h: t[i], p: '' }); i += hit ? hit.h.length : 1; } return out; };
const zhFull = q => { if (q.g) return q.x[0]; if (q.kd === 'fill') return /_{2,}|＿/.test(q.p) ? q.p.replace(/\s*[(（][^()（）]*[)）]\s*$/, '').replace(/_{2,}|＿+/g, (n => () => { const c = String(q.a).split(/…+/).filter(Boolean); return c.length > 1 ? c[n++] || '' : q.a; })(0)) : (isHan(q.a) ? q.a : ''); if (q.kd === 'cz') return (q.big || '').replace(/＿+/, q.a); if (q.kd === 'li' || q.kd === 'tf') return q.auto || q.big || ''; return isHan(q.a) ? q.a : ''; };
const zhMeaning = (l, h) => { const k = h.replace(/^[AB][:：]\s*/, '').replace(/[，。？！、\s“”]/g, ''); const s = drillOf(l).concat(sentsOf(l)).find(x => x.h.replace(/[，。？！、\s“”]/g, '') === k); return s || null; };
function zhExp(l, q, mine, ok) {
  const full = q.x ? q.x[0] : zhFull(q), core = full.replace(/^[AB][:：]\s*/, '').replace(/\s*[AB][:：]\s*/g, ' '), sm = q.x ? { p: q.x[1], vi: q.x[2] } : core ? zhMeaning(l, core) : null;
  const py0 = sm && sm.p ? sm.p : (core ? pyOf(l, core.replace(/[，。？！、\s]/g, '')) : ''), sg = core && !py0 ? zhSegAll(core) : [], py = py0 || (q.g ? pyLine(full) : sg.length && sg.every(w => w.p) ? sg.map(w => w.p).join(' ') : '');
  const tr = window.ZHTR, vi = (sm && sm.vi) || (tr && !(q.sub && q.kd !== 'tf') && tr.s(core)) || (q.kd === 'tr' ? q.big : q.kd === 'li' ? q.a : q.sub && q.kd !== 'tf' ? q.sub : (q.kd === 'tf' && q.a === 'Khớp' ? q.sub : ''));
  const words = core ? zhSeg(core) : zhSeg(q.p + (isHan(q.a) ? q.a : ''));
  const key = isHan(q.a) && q.a.length <= 4 ? q.a : '', gp0 = q.g ? [l.grammar[q.g - 1]].filter(Boolean) : (l.grammar || []).filter(g => key && (g.title || '').includes(key)), gp = (gp0.length ? gp0 : (l.grammar || []).filter(g => key && (g.formula || '').startsWith(key))).slice(0, 2);
  const ak = deepKey(l.id + '|' + q.p + '|' + q.a), ai = DEEP[ak], E = ui.ex;
  return `<div class="zx">` +
    (!ok && mine ? `<div class="zx-r"><span>Bạn chọn</span><s class="cn">${esc(mine)}</s></div>` : '') +
    (full ? `<div class="zx-r"><span>${q.xl || (q.big && q.x && !q.g ? 'Đoạn văn' : 'Câu đúng')}</span><b class="cn" style="font-size:19px">${esc(full)}</b> <button class="ico" data-say="${esc(core)}">🔊</button></div>` : '') +
    (py ? `<div class="zx-r"><span>Pinyin</span><i>${esc(py)}</i></div>` : '') +
    (vi ? `<div class="zx-r"><span>Nghĩa</span><span class="zx-v">${esc(vi)}</span></div>` : '') +
    (q.kd === 'doi' && tr && tr.s(q.big) ? `<div class="zx-r"><span>Câu gốc</span><span><b class="cn">${esc(q.big)}</b><br>${esc(tr.s(q.big))}</span></div>` : '') +
    (q.pv ? `<div class="zx-g"><b>📄 Cả đoạn văn</b><div class="cn" style="font-size:18px">${esc(q.ph)}</div><div>${esc(q.pv)}</div></div>` : '') +
    (words.length ? `<div class="zx-h">🧩 Tách từng từ</div><div class="zx-w">${words.map(w => `<div class="zx-wi ${w.h === q.a || (key && w.h.includes(key)) ? 'on' : ''}"><b class="cn">${esc(w.h)}</b><i>${esc(w.p || '')}</i><span>${esc(w.m || '—')}</span></div>`).join('')}</div>` : '') +
    (q.exp && !/^[一-鿿].*\(.*\)/.test(q.exp) ? `<div class="zx-why"><b>💡 Vì sao?</b> ${esc(q.exp)}</div>` : '') +
    (q.w && q.w.length ? `<div class="zx-g"><b>✘ Vì sao các đáp án kia sai</b><ul>${q.w.map(y => `<li>${optTr(y[0])}<br>${esc(y[1])}</li>`).join('')}</ul></div>` : q.k !== 'o' && q.o && isHan(q.a) ? `<div class="zx-g"><b>📖 Nghĩa từng đáp án</b><ul>${q.o.map(o => `<li>${optTr(o)}${o === q.a ? ' ✔' : ''}</li>`).join('')}</ul></div>` : '') +
    (q.add ? `<div class="zx-r"><span>Từ thừa</span><span class="cn">${q.add.map(esc).join('、')}</span></div>` : '') +
    (q.alt ? `<div class="zx-g"><b>✔ Nói như sau cũng đúng</b><ul>${[q.x[0]].concat(q.alt).filter(y => y !== mine).map(y => `<li class="cn">${esc(y)}</li>`).join('')}</ul></div>` : '') +
    gp.map(g => `<div class="zx-g"><b>📘 ${esc(g.title)}</b>${g.formula ? `<div class="formula cn">${esc(g.formula)}</div>` : ''}${(g.notes || []).length ? `<ul>${g.notes.slice(0, 3).map(n => `<li>${esc(n)}</li>`).join('')}</ul>` : ''}</div>`).join('') +
    `<div class="row" style="margin-top:8px"><button class="btn sm" data-act="zdeep" ${E.deepBusy ? 'disabled' : ''}>${E.deepBusy ? '⏳ AI đang giải thích từng bước…' : ai ? '🔍 Giải thích siêu chi tiết lại' : '🔍 Giải thích siêu chi tiết (AI)'}</button></div>` +
    (E.deepErr ? `<div class="small" style="color:#dc2626">⚠ ${esc(E.deepErr)}</div>` : '') +
    (ai ? `<div class="zx-ai">${mdx(ai)}</div>` : '') + `</div>`;
}
/* v115: một lựa chọn kèm nghĩa. Từ, cụm từ: pinyin + nghĩa. Cả câu: nghĩa, hoặc ghi rõ là câu sai ngữ pháp. */
function optTr(o) {
  const t = window.ZHTR, b = `<b class="cn">${esc(o)}</b>`; if (!t || !isHan(o)) return b;
  const w = zhDict().get(o), m = t.O.get(o) || (w && w.m) || '';
  if (m) { const p = /^sai|^không có cách/.test(m) ? '' : zhPy(o).map(x => x[1]).filter(Boolean).join(' '); return b + (p ? ` <i>${esc(p)}</i>` : '') + ` · ${esc(m)}`; }
  const v = t.s(o); return b + (v ? ` · ${esc(v)}` : t.k(o).length > 4 || /[。？！]$/.test(o) ? ' · <i>sai ngữ pháp</i>' : '');
}
/* câu đầy đủ và nghĩa, cho danh sách câu sai cuối bài */
const qTr = q => { const h = q.x ? q.x[0] : zhFull(q); return [h, (q.x && q.x[2]) || (window.ZHTR && ZHTR.s(h)) || '']; };
const mdx = s => esc(s).replace(/^#{1,4}\s*(.+)$/gm, '<b class="zx-hd">$1</b>').replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/^\s*[-•]\s+(.*)$/gm, '<li>$1</li>').replace(/(<li>.*<\/li>\n?)+/g, m => '<ul>' + m.replace(/\n/g, '') + '</ul>').replace(/\n/g, '<br>');
async function zhDeep() {
  const l = curL(), E = ui.ex, q = E && E.qs[E.i]; if (!q || E.deepBusy) return;
  const mine = q.k === 'o' ? (E.ord || []).map(i => q.tok.find(x => x.i === i).t).join('') : E.sel != null ? q.o[E.sel] : '';
  const full = zhFull(q), ok = q.k === 'o' ? E.ok : q.o[E.sel] === q.a, ak = deepKey(l.id + '|' + q.p + '|' + q.a);
  const T = ['Bạn đang chữa MỘT câu bài tập tiếng Trung (HSK) cho người Việt mới học. Chỉ nói về đúng câu này.',
    'Bài: ' + (l.course || '') + ' Buổi ' + l.no + ' – ' + l.title + ' (' + (l.viTitle || '') + ')',
    'Dạng bài: ' + (KIND[q.kd] || q.kd) + '\nĐề: ' + q.p + (q.big ? '\nNội dung: ' + q.big : '') + (q.sub ? '\nNghĩa/ghi chú: ' + q.sub : '') + (q.o ? '\nCác lựa chọn: ' + q.o.join(' | ') : '') + (q.tok ? '\nCác mảnh: ' + q.tok.map(x => x.t).join(' / ') : ''),
    'ĐÁP ÁN ĐÚNG: ' + q.a + (full && full !== q.a ? '\nCâu hoàn chỉnh: ' + full : ''),
    'NGƯỜI HỌC TRẢ LỜI: ' + (mine || '(chưa trả lời)') + (ok ? ' (đúng)' : ' (sai)'),
    q.exp ? 'Ghi chú sẵn có: ' + q.exp : '',
    'Viết lời giải SIÊU CHI TIẾT, dễ hiểu như dạy người mới bắt đầu, theo đúng các mục sau (mỗi mục một tiêu đề **đậm**):',
    '**1. Câu hoàn chỉnh**: chữ Hán, pinyin có dấu, nghĩa tiếng Việt tự nhiên.',
    '**2. Tách từng từ**: mỗi từ một dòng: Hán – pinyin – từ loại – nghĩa trong câu này.',
    '**3. Cấu trúc câu**: chỉ ra chủ ngữ, vị ngữ, thành phần chính; viết công thức (ví dụ: S + 就 + V + 吧) và so sánh trật tự với tiếng Việt.',
    '**4. Vì sao đáp án đúng**: dấu hiệu nào trong câu quyết định đáp án.',
    '**5. Vì sao các lựa chọn khác sai** (từng lựa chọn, kèm nghĩa của nó) hoặc lỗi trong câu trả lời của người học.',
    '**6. Lỗi người Việt hay mắc** với điểm này.',
    '**7. Mẹo nhớ** một câu ngắn.',
    '**8. Ví dụ thêm**: 3 câu ngắn dùng đúng điểm này, mỗi câu có Hán, pinyin, nghĩa.'].filter(Boolean).join('\n\n');
  E.deepBusy = true; E.deepErr = ''; render();
  try { if (!window.AI || !AI.api) throw new Error('Trợ lý AI chưa sẵn sàng.'); const j = await AI.api({ task: 'explain', deep: true, lang: 'zh', text: T }); DEEP[ak] = j.text || 'AI không trả lời.'; try { localStorage.setItem(DEEP_K, JSON.stringify(DEEP)); } catch (e) { } } catch (e) { E.deepErr = e.message; }
  E.deepBusy = false; const y = scrollY; render(); scrollTo(0, y);
}
VIEWS.ex = bar => {
  const l = curL(); if (!l) return empty(); const E = ui.ex;
  if (!E && l.rev) return bar + `<h1>Bài tập · Buổi ${l.no}</h1><div class="card zsy-s">${secList(l)}</div>`;
  if (!E) { const P = partsOf(l), n = P.reduce((t, p) => t + secN(l, p[0]), 0); return bar + `<h1>Bài tập ngữ pháp · Buổi ${l.no}</h1><p class="muted" style="margin-top:-6px">${n} câu, ${P.length} dạng, có đủ ${(l.grammar || []).length} điểm ngữ pháp của buổi. Đã làm ${secDone(l)}/${P.length} dạng.</p><div class="card zsy-s">${secList(l, [MIX])}</div><div class="zsy xg">${XG.map((g, i) => { const ps = P.filter(p => p[4] === i); return ps.length ? `<section class="card zsy-s"><h3>${g}</h3>${secList(l, ps)}</section>` : ''; }).join('')}</div>`; }
  if (E.i >= E.qs.length) { const pct = Math.round(100 * E.score / E.qs.length); return bar + `<div class="card" style="text-align:center"><div class="score">${pct}%</div><h2>${E.score}/${E.qs.length} câu đúng</h2><p class="muted">${pct >= 85 ? 'Rất tốt!' : pct >= 60 ? 'Khá ổn, xem lại các câu sai.' : 'Hãy ôn lại thẻ từ vựng và ngữ pháp rồi làm lại nhé.'}</p><div class="row" style="justify-content:center"><button class="btn pri" data-act="exstart">↻ Làm lại</button>${E.wrong.length ? '<button class="btn" data-act="exwrong">Làm lại câu sai (' + E.wrong.length + ')</button>' : ''}${E.sec === 'err' ? '<button class="btn" data-go="enb">Về Sổ lỗi</button>' : l.rev ? '<button class="btn" data-go="lesson">Chọn phần khác</button>' : E.sec ? '<button class="btn" data-go="ex">Chọn bài khác</button>' : ''}<button class="btn" data-go="grammar">Xem ngữ pháp</button></div></div>${E.wrong.length ? `<div class="card"><b>Các câu sai</b>${E.wrong.map(q => `<div class="ex1"><div class="small muted">${esc(q.p)}</div><div class="cn"><b>${esc(q.a)}</b></div>${qTr(q)[0] && qTr(q)[0] !== q.a ? `<div class="cn">${esc(qTr(q)[0])}</div>` : ''}${qTr(q)[1] ? `<div>${esc(qTr(q)[1])}</div>` : ''}<div class="small muted">${esc(q.exp)}</div></div>`).join('')}</div>` : ''}`; }
  const q = E.qs[E.i], pg = `<div class="row small muted"><span>Câu ${E.i + 1}/${E.qs.length}</span><span>Đúng ${E.score}</span><span class="sp"></span>${pyBtn(q)}</div><div class="bar"><i style="width:${Math.round(100 * E.i / E.qs.length)}%"></i></div>`, T = s => pyT(s, q), pic = window.ZSCENE && ZSCENE.has(q); /* v104: lựa chọn là tranh; chú thích chỉ hiện sau khi trả lời */
  if (q.k === 'o') {
    const used = E.ord || [], shown = used.map(i => q.tok.find(x => x.i === i));
    return bar + pg + `<div class="card"><div class="muted small">${q.lab ? esc(q.lab) : 'Sắp xếp thành câu đúng'}${q.add ? ` · có ${q.add.length} từ thừa` : ''}</div><h2 style="margin:6px 0">${T(q.p)}</h2><div class="ans cn">${shown.map(x => `<button class="tok" data-un="${x.i}" ${E.done ? 'disabled' : ''}>${T(x.t)}</button>`).join('')}</div><div class="row">${q.tok.filter(x => !used.includes(x.i)).map(x => `<button class="tok cn" data-tk="${x.i}">${T(x.t)}</button>`).join('')}</div>${E.done ? `<div class="fb ${E.ok ? 'ok' : 'no'}">${E.ok ? '✅ Chính xác!' : '❌ Chưa đúng. Đáp án: <b class="cn">' + esc(q.a) + '</b>'}${zhExp(l, q, shown.map(x => x.t).join(''), E.ok)}<div class="row" style="margin-top:8px"><button class="btn pri" data-act="exnext">Tiếp ▶</button></div></div>` : `<div class="row" style="margin-top:12px"><button class="btn pri" data-act="excheck" ${used.length ? '' : 'disabled'}>Kiểm tra</button><button class="btn" data-act="exclear">Xóa</button></div>`}</div>`;
  }
  if (q.dlg) {
    const D = q.dlg, done = E.sel != null, ok = done && q.o[E.sel] === q.a, vi = o => (D.o.find(x => x[0] === o) || [])[1] || '', ws = zhSeg(D.lines.filter(x => x.key).map(x => x.h).join(''));
    return bar + pg + `<div class="card dl"><div class="dl-s"><div class="dl-a" data-who="M">${ZSCENE.ava('M')}<span>Nam</span></div><div class="dl-b"><button class="btn pri" data-act="dplay">▶ Nghe</button><button class="btn sm" data-act="dslow">Nghe chậm</button></div><div class="dl-a" data-who="F">${ZSCENE.ava('F')}<span>Nữ</span></div></div>` +
      `<h2 class="dl-q cn">${T(q.p)}</h2>${done ? `<div class="muted dl-v">${esc(D.qvi)}</div>` : ''}<div class="opts">${q.o.map((o, i) => `<button class="opt cn ${done ? (o === q.a ? 'good' : i === E.sel ? 'bad' : '') : ''}" data-opt="${i}" ${done ? 'disabled' : ''}><span>${T(o)}</span>${done ? `<small>${esc(vi(o))}</small>` : ''}</button>`).join('')}</div>` +
      (done ? `<div class="fb ${ok ? 'ok' : 'no'}">${ok ? '✅ Đúng!' : '❌ Chưa đúng. Đáp án: <b class="cn">' + esc(q.a) + '</b> (' + esc(vi(q.a)) + ')'}<div class="zx"><div class="zx-h">Lời hội thoại</div><div class="dl-t">${D.lines.map(x => `<div class="dl-l ${x.s} ${x.key ? 'key' : ''}"><div class="dl-h"><b class="cn">${esc(x.h)}</b><button class="ico" data-act="dline" data-i="${D.lines.indexOf(x)}" aria-label="Nghe câu này">🔊</button></div><i>${esc(pyLine(x.h))}</i><span>${esc(x.vi)}</span>${x.key ? '<em>Câu chứa đáp án</em>' : ''}</div>`).join('')}</div>` +
        `<div class="zx-why"><b>💡 Vì sao?</b> ${esc(q.exp)}</div><div class="zx-g"><b>✘ Vì sao các đáp án kia sai</b><ul>${q.w.map(y => `<li><b class="cn">${esc(y[0])}</b> (${esc(vi(y[0]))}): ${esc(y[1])}</li>`).join('')}</ul></div>` +
        `<div class="zx-h">Từ trong câu chứa đáp án</div><div class="zx-w">${ws.map(w => `<div class="zx-wi"><b class="cn">${esc(w.h)}</b><i>${esc(w.p || '')}</i><span>${esc(w.m || '—')}</span></div>`).join('')}</div></div><div class="row" style="margin-top:12px"><button class="btn pri" data-act="exnext">Tiếp ▶</button></div></div>` : '') + `</div>`;
  }
  return bar + pg + `<div class="card"><div class="muted small">${q.lab ? esc(q.lab) : KIND[q.kd] || (q.k === 'v' ? 'Từ vựng' : 'Ngữ pháp')}</div>${q.big && q.x ? `<div class="hz cn" style="font-size:24px;margin:8px 0">${T(q.big)}</div>` : ''}<h2 style="margin:6px 0">${T(q.p)}</h2>${q.big && !q.x ? `<div class="hz ${q.han || /[\u4e00-\u9fff]/.test(q.big) ? 'cn' : ''}" style="font-size:${q.sm ? 26 : 52}px;text-align:center">${T(q.big)}</div>` : ''}${q.sub ? `<div class="muted" style="text-align:center;margin-bottom:6px">${T(q.sub)}</div>` : ''}${q.auto || q.say ? `<div style="text-align:center"><button class="btn" data-say="${esc(q.auto || q.say)}">🔊 Nghe</button></div>` : ''}<div class="opts ${pic ? 'zsc' : ''}">${pic ? q.o.map((o, i) => `<button class="opt ${E.sel != null ? (o === q.a ? 'good' : i === E.sel ? 'bad' : '') : ''}" data-opt="${i}" ${E.sel != null ? 'disabled' : ''}>${ZSCENE.svg(o)}<b>${'ABCDEFGH'[i]}</b>${E.sel != null ? `<small>${esc(ZSCENE.cap(o))}</small>` : ''}</button>`).join('') : q.o.map((o, i) => `<button class="opt ${q.han ? 'cn' : ''} ${E.sel != null ? (o === q.a ? 'good' : i === E.sel ? 'bad' : '') : ''}" data-opt="${i}" ${E.sel != null ? 'disabled' : ''}>${T(o)}</button>`).join('')}</div>${E.sel != null ? `<div class="fb ${q.o[E.sel] === q.a ? 'ok' : 'no'}">${q.o[E.sel] === q.a ? '✅ Đúng!' : '❌ Chưa đúng. Đáp án: <b class="cn">' + esc(q.a) + '</b>'}${zhExp(l, q, q.o[E.sel], q.o[E.sel] === q.a)}<div class="row" style="margin-top:8px"><button class="btn pri" data-act="exnext">Tiếp ▶</button></div></div>` : ''}</div>`;
};
const pyOf = (l, h) => { const s = drillOf(l).concat(l.sentences || [], (l.grammar || []).flatMap(g => g.examples || [])).find(x => x.h.replace(/[，。？！、\s]/g, '') === h); return s ? s.p : ''; };
function exFinish() { const E = ui.ex, l = curL(), pct = Math.round(100 * E.score / E.qs.length), rk = l.id + (E.sec ? '#' + E.sec : ''); if (E.sec && E.re) return; const r = S.res[rk] = S.res[rk] || { best: 0 }; r.last = pct; r.best = Math.max(r.best || 0, pct); r.date = today(); save(); }
function exAnswered(ok, q) { const E = ui.ex; E.done = true; E.ok = ok; if (ok) E.score++; else E.wrong.push(q); try { errEx(q, ok); } catch (e) { console.error(e); } }
function exStart(onlyWrong, sec) { const l = curL(), old = ui.ex; sec = sec || (old && old.sec) || 'mix'; if (sec === 'err' && !onlyWrong) return errStart(); ui.ex = { sec, re: !!onlyWrong, qs: onlyWrong && old ? old.wrong.map(q => Object.assign({}, q, { tok: q.tok ? shuffle(q.tok) : q.tok })) : buildSec(l, sec), i: 0, score: 0, wrong: [], sel: null, ord: [], done: false }; render(); autoPlay(); }
function autoPlay() { const E = ui.ex, q = E && E.qs[E.i]; if (q && q.dlg) { setTimeout(() => { if (ui.ex === E && E.qs[E.i] === q && E.sel == null) dlgPlay(q.dlg.lines, q.p); }, 300); return; } if (q && q.auto) setTimeout(() => { if (ui.ex === E && E.qs[E.i] === q) say(q.auto); }, 200); }

/* ---------- v121: sao lưu ra file và khôi phục. Bài học luôn dùng bản mới trên web, file chỉ mang tiến độ và cài đặt. ---------- */
function zhExport() {
  const o = Object.assign({ app: 'zh', saved: new Date().toISOString() }, S); delete o.lessons; delete o.seeded;
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(o)], { type: 'application/json' })); a.download = 'tieng-trung-sao-luu-' + today() + '.json'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}
async function zhRestore(f) {
  let j = null; try { j = JSON.parse(await f.text()); } catch (e) { }
  const obj = x => x && typeof x === 'object' && !Array.isArray(x);
  if (!obj(j) || j.app !== 'zh' || !obj(j.cards) || !obj(j.day)) { alert('Đây không phải file sao lưu của web tiếng Trung.'); return; }
  if (!confirm('Thay tiến độ tiếng Trung trên máy này bằng bản sao lưu ngày ' + String(j.saved || '').slice(0, 10).split('-').reverse().join('/') + '?')) return;
  const set = Object.assign({}, S.settings, j.settings || {}), keepL = { lessons: S.lessons, seeded: S.seeded }; delete j.app; delete j.saved;
  S = Object.assign(blank(), j, keepL, { settings: set }); ui.cs = ui.ex = null; save(); render(); toastZ('Đã khôi phục từ file sao lưu.');
}

/* ---------- sự kiện ---------- */
document.addEventListener('click', e => {
  const t = e.target.closest('[data-go],[data-say],[data-grade],[data-tq],[data-ti],[data-opt],[data-tk],[data-un],[data-act]'); if (!t || t.tagName === 'SELECT' || t.tagName === 'INPUT') return; const d = t.dataset;
  if (d.go) { if (d.go === 'cards') { ui.grp = 0; } if (d.vm) ui.vm = d.vm; if (d.ti != null) ui.ti = +d.ti; go(d.go, d.lid); return; }
  if (d.say) { say(d.say); return; }
  if (d.ti != null) { ui.ti = +d.ti; stopSay(); render(); return; }
  if (d.tq) { const [qi, oi] = d.tq.split('|').map(Number), l = curL(), tx = l.texts[ui.ti || 0], key = l.id + '|' + tx.id; ui.tans = ui.tans || {}; ui.tans[key] = ui.tans[key] || {}; if (ui.tans[key][qi] == null) { ui.tans[key][qi] = oi; const ok = tx.quiz[qi].a === oi, r = S.res[l.id] = S.res[l.id] || { best: 0 }; r.tx = r.tx || {}; r.tx[tx.id] = r.tx[tx.id] || { ok: 0, n: 0 }; r.tx[tx.id].n++; if (ok) r.tx[tx.id].ok++; save(); render(); } return; }
  if (d.grade) { grade(+d.grade); return; }
  if (d.opt != null) { const E = ui.ex, q = E.qs[E.i]; if (E.sel != null) return; if (q.dlg) stopSay(); E.sel = +d.opt; exAnswered(q.o[E.sel] === q.a, q); render(); return; }
  if (d.tk != null) { const E = ui.ex; if (!E || ui.view !== 'ex' || E.done || isNaN(+d.tk)) return; E.ord.push(+d.tk); render(); return; }
  if (d.un != null) { const E = ui.ex; if (!E || E.done) return; E.ord = E.ord.filter(i => i !== +d.un); render(); return; }
  const a = d.act, C = ui.cs, E = ui.ex;
  if (a === 'newL') { startNew(d.lid); return; }
  if (a === 'revL') { startRev(d.lid); return; }
  if (a === 'prac') { startPrac(d.lid); return; }
  if (C && C.prac && (a === 'pok' || a === 'pno')) { const id = C.pool.shift(); if (a === 'pok') C.done++; else { C.miss++; C.pool.splice(Math.min(3, C.pool.length), 0, id); } C.flip = false; render(); const n = C.pool[0] && findW(C.pool[0]); if (n && !S.settings.py) { } return; }
  if (a === 'pstop') { ui.cs = null; render(); return; }
  if (a === 'start') { C.started = true; C.cur = null; render(); }
  else if (a === 'flip') { const fid = C && (C.prac ? C.pool[0] : C.cur); if (fid && !C.flip) { C.flip = true; render(); const f = findW(fid); if (f && !window.ASAY) say(f.w.h); } }
  else if (a === 'early') { const x = lrnCards()[0]; if (x) { C.force = x.id; render(); } }
  else if (a === 'playall') { const l = curL(), tx = l.texts[ui.ti || 0]; sayAll(tx.lines); }
  else if (a === 'stopall') { stopSay(); }
  else if (a === 'vtest') say('你好！今天我们学习新的词语。');
  else if (a === 'tredo') { const l = curL(), tx = l.texts[ui.ti || 0]; if (ui.tans) delete ui.tans[l.id + '|' + tx.id]; render(); }
  else if (a === 'exstart') exStart(false);
  else if (a === 'exwrong') exStart(true);
  else if (a === 'exsec') { stopSay(); ui.lid = d.lid; ui.view = 'ex'; ui.ex = null; exStart(false, d.sec); window.scrollTo(0, 0); }
  else if (a === 'bkout') { zhExport(); return; }
  else if (a === 'zdeep') { zhDeep(); return; }
  else if (a === 'dplay' || a === 'dslow') { const q = E.qs[E.i]; dlgPlay(q.dlg.lines, q.p, a === 'dslow'); }
  else if (a === 'dline') { dlgPlay([E.qs[E.i].dlg.lines[+d.i]]); }
  else if (a === 'exnext') { stopSay(); E.i++; if (E.qs[E.i] && E.qs[E.i]._l) ui.lid = E.qs[E.i]._l; E.sel = null; E.deepErr = ''; E.ord = []; E.done = false; if (E.i >= E.qs.length) exFinish(); render(); autoPlay(); }
  else if (a === 'excheck') { const q = E.qs[E.i], got = E.ord.map(i => q.tok.find(x => x.i === i).t).join(''); exAnswered(got === q.a || !!(q.alt && q.alt.includes(got)), q); render(); }
  else if (a === 'epy') { S.settings.epy = !pyOn(); save(); const y = window.scrollY; render(); window.scrollTo(0, y); }
  else if (a === 'exclear') { E.ord = []; render(); }
});
document.addEventListener('change', e => {
  const t = e.target, a = t.dataset && t.dataset.act;
  if (a === 'pick') { ui.lid = t.value; ui.cs = null; ui.ex = null; ui.ti = 0; stopSay(); render(); }
  else if (a === 'kai') { ui.kai = t.checked; render(); }
  else if (a === 'tsel') { ui.ti = +t.value; stopSay(); render(); }
  else if (a === 'tpy2') { ui[curL().rev ? 'rpy' : 'tpy'] = t.checked; render(); } else if (a === 'tvi2') { ui[curL().rev ? 'rvi' : 'tvi'] = t.checked; render(); }
  else if (a === 'npd') { S.settings.newPerDay = +t.value; save(); render(); }
  else if (a === 'rate') { S.settings.rate = +t.value; save(); say('你好，欢迎来到中文课。'); }
  else if (a === 'voice') { S.settings.voice = t.value; save(); say('你好，我是你的中文老师。'); }
  else if (a === 'online') { S.settings.online = t.checked; save(); say('你好，欢迎来到中文课。'); }
  else if (a === 'py') { S.settings.py = t.checked; save(); }
  else if (a === 'tpy') { ui.py = t.checked; render(); } else if (a === 'tvi') { ui.vi = t.checked; render(); }
  else if (a === 'imp') { const f = t.files[0]; if (!f) return; const r = new FileReader(); r.onload = () => { try { const n = importPack(JSON.parse(r.result)); save(); render(); alert(n ? 'Đã nhập ' + n + ' buổi học.' : 'File không đúng định dạng gói tiếng Trung.'); } catch (x) { alert('Không đọc được file JSON.'); } }; r.readAsText(f); }
  else if (a === 'bkin') { const f = t.files[0]; if (f) zhRestore(f); t.value = ''; }
  else if (t.dataset && t.dataset.hw) { S.hw[t.dataset.hw] = t.checked; save(); }
});
document.addEventListener('click', e => { const t = e.target.closest('#tabs [data-go]'); if (t) { /* xử lý bởi handler chung */ } });
document.addEventListener('keydown', e => {
  if (ui.view !== 'cards' || !ui.cs || !ui.cs.started || /INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return;
  if (e.key === ' ') { e.preventDefault(); const fid = ui.cs.prac ? ui.cs.pool[0] : ui.cs.cur; if (!ui.cs.flip && fid) { ui.cs.flip = true; render(); const f = findW(fid); if (f && !window.ASAY) say(f.w.h); } }
  else if (ui.cs.prac && ui.cs.flip && (e.key === '1' || e.key === '3')) { const b = document.querySelector(e.key === '1' ? '[data-act="pno"]' : '[data-act="pok"]'); if (b) b.click(); }
  else if (/^[1-4]$/.test(e.key)) grade(+e.key);
});
$('#th').onclick = () => { const r = document.documentElement, cur = r.getAttribute('data-theme') || (matchMedia('(prefers-color-scheme:dark)').matches ? 'dark' : 'light'), n = cur === 'dark' ? 'light' : 'dark'; r.setAttribute('data-theme', n); try { localStorage.setItem('eco.theme', n); } catch (e) { } };
try { const t = localStorage.getItem('eco.theme'); if (t) document.documentElement.setAttribute('data-theme', t); } catch (e) { }
try { speechSynthesis.addEventListener('voiceschanged', () => { if (ui.view === 'home') { const y = scrollY; render(); scrollTo(0, y); } }); } catch (e) { }
try { speechSynthesis.getVoices(); } catch (e) { }
ui.lid = L()[0] ? L()[0].id : null;
/* Khôi phục màn hình đang học nếu trang bị tải lại trong cùng ngày */
try { const r = JSON.parse(localStorage.getItem('zh.resume') || 'null'); if (r && r.day === today() && VIEWS[r.view] && ['home', 'talk'].indexOf(r.view) < 0) { ui.view = r.view; if (r.lid) ui.lid = r.lid;
  /* đang học thẻ thì mở lại đúng phiên đó, không bắt đầu phiên mới */
  if (r.view === 'cards' && r.cs && Array.isArray(r.cs.pool)) { const ok = a => (a || []).filter(id => findW(id)); ui.cs = Object.assign({}, r.cs, { ids: ok(r.cs.ids), pool: ok(r.cs.pool), flip: false, started: true, cur: null, force: null }); if (!ui.cs.pool.length && !lrnCards().length) ui.cs = null; } } } catch (e) { }
let RZ = true; render(); seed();


/* ---------- Bài tập từ vựng tự sinh (vx.js) ---------- */
if (window.VX) {
  VX.init({ lang: 'zh', say: t => say(t), rb: pyT, rbOn: q => askPy(q) ? null : pyOn(), rbTog: () => { S.settings.epy = !pyOn(); save(); }, rerender: () => { if (ui.view === 'vx') render(); }, onResult: (q, ok, SS) => { try { errWord(q, ok); } catch (e) { console.error(e); } const k = SS.opt && SS.opt.zmode; if (!k) return; S.mp = S.mp || {}; const m = S.mp[k] = S.mp[k] || { n: 0, ok: 0 }; m.n++; if (ok) m.ok++; if (SS.i + 1 >= Math.min(10, SS.qs.length)) markDone(k); else save(); }, items: () => L().flatMap(l => l.vocab.map(w => ({ id: cid(l, w), grp: l.id, grpName: 'Buổi ' + l.no + ': ' + (l.viTitle || l.title), t: w.h, r: w.p, m: w.m, pos: w.pos || '', ex: w.xs && w.xs[0] ? w.xs[0].h : '', exR: w.xs && w.xs[0] ? w.xs[0].p : '', exM: w.xs && w.xs[0] ? w.xs[0].vi : '', thEx: w.ex ? w.ex.h : '', note: w.note || '' }))) });
}
if (window.AI) { AI.init({ lang: 'zh', rerender: () => { if (ui.view === 'ai') { const s = window.scrollY; render(); window.scrollTo(0, s); } } }); VIEWS.ai = bar => AI.view(); }
if (window.SRS) { SRS.onReady(() => { try { render(); } catch (e) { } }); SRS.onFail(() => { try { render(); } catch (e) { } }); }
