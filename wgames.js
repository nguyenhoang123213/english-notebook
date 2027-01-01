'use strict';
/* wgames.js (v129): 6 trò chơi nhớ KỸ từ vựng cho mọi chủ đề tiếng Anh và mọi buổi tiếng Trung (chơi được theo từng Bài).
   - snow "Đắp người tuyết": nhìn nghĩa, tự ghép từ (Anh: chữ cái; Trung: các bộ phận của chữ Hán).
   - cave "Hang tối": từ hiện vài giây rồi tắt đèn, ghép lại theo trí nhớ, mỗi tầng nhiều từ hơn.
   - spy  "Thám tử từ vựng": mở từng manh mối, đoán càng sớm càng nhiều điểm.
   - fish "Câu cá trên băng": nghe từ, câu con cá mang nghĩa đúng, có cá mồi nhử là từ nhìn hoặc nghe na ná.
   - boss "Đấu trùm": mỗi từ phải đúng 3 kiểu (nghĩa, nghe, tự ghép). Thắng đủ từ thì chủ đề có vương miện: S.gmRes['gk-' + mã]['win'] = 1.
   - lad  "Leo thang trí nhớ": mỗi từ leo một bậc rồi nghỉ 1, 3, 7, 14, 30 ngày. Bậc lưu ở S.gmRes['gk-lad-' + chủ đề][mã từ]
          = (số phút * 10 + bậc). Đồng bộ giữ số lớn nhất, tức là lần chơi mới nhất. Không đụng lịch ôn thẻ.
   Mỗi trò (kể cả 6 trò cũ) có ô hướng dẫn GK.guides, games.js hiện ô này trước khi vào chơi.
   Dùng khung của games.js (GK.kit) và kiểu dáng của gmgames.js. Nạp SAU gmgames.js, TRƯỚC topic.js / trail.js. */
(function () {
  if (!window.GK || !GK.kit) return;
  const K = GK.kit, { H, shuf, fresh, seen, hash, sayIt, $, box, ZH, HERO } = K, D = document, st = K.st, cn = ZH ? 'cn' : '';
  const isH = c => /\p{Script=Han}/u.test(c), low = s => String(s).toLowerCase(), dot = s => H(String(s).replace(/[.\s]+$/, '')), rnd = n => Math.floor(Math.random() * n);

  /* ---------- chữ Hán tách thành bộ phận: chỉ ghi những chữ tách được rõ ràng ---------- */
  const HZ = {};
  if (ZH) ('什亻十 从人人 件亻牛 休亻木 但亻旦 体亻本 作亻乍 公八厶 写冖与 冰冫水 净冫争 准冫隹 分八刀 到至刂 动云力 医匚矢 去土厶 吃口乞 吧口巴 听口斤 员口贝 咖口加 啡口非 啤口卑 园囗元 因囗大 坐人人土 城土成 备夂田 外夕卜 多夕夕 奶女乃 好女子 始女台 姐女且 字宀子 它宀匕 室宀至 家宀豕 对又寸 就京尤 帮邦巾 床广木 店广占 张弓长 影景彡 很彳艮 忙忄亡 快忄夬 怎乍心 思田心 息自心 意音心 感咸心 慢忄曼 房户方 打扌丁 把扌巴 护扌户 抱扌包 拉扌立 接扌妾 教孝攵 新亲斤 早日十 时日寸 晚日免 晨日辰 最日取 机木几 李木子 条夂木 杯木不 椅木奇 椰木耶 次冫欠 汁氵十 汽氵气 沙氵少 泉白水 法氵去 泳氵永 海氵每 消氵肖 淇氵其 淋氵林 点占灬 照昭灬 物牛勿 猪犭者 猫犭苗 玩王元 球王求 甜舌甘 病疒丙 眼目艮 睛目青 知矢口 矿石广 码石马 科禾斗 程禾呈 箱⺮相 篮⺮监 粉米分 红纟工 纸纟氏 绍纟召 给纟合 药艹约 菜艹采 蔬艹疏 虽口虫 蛋疋虫 蛙虫圭 裙衤君 视礻见 计讠十 认讠人 设讠殳 识讠只 诉讠斥 试讠式 话讠舌 该讠亥 说讠兑 课讠果 起走己 跑足包 路足各 踢足易 边力辶 过寸辶 运云辶 近斤辶 还不辶 进井辶 远元辶 送关辶 道首辶 酒氵酉 钟钅中 错钅昔 问门口 间门日 防阝方 院阝完 音立日 颜彦页 饭饣反 馆饣官 鲜鱼羊 鸡又鸟 鸭甲鸟 让讠上 找扌戈 等⺮寺 停亻亭 穿穴牙 洗氵先 托扌乇 陪阝咅 情忄青 围囗韦 帽巾冒 裤衤库 背北月 跟足艮 凉冫京 鞋革圭 睡目垂 提扌是 钱钅戋').split(' ').forEach(s => { const a = [...s]; HZ[a[0]] = a.slice(1); });
  const BO = {};
  if (ZH) '亻người|人người|十mười|牛bò|木cây|旦sáng sớm|本gốc|八tám|冖mái che|冫băng|水nước|争tranh giành|隹chim|刀dao|至đến|刂dao|云mây|力sức|匚hộp|矢mũi tên|土đất|口miệng|乞xin|斤cái rìu|贝vỏ sò, tiền|加thêm|非không phải|囗vây quanh|大to|成thành|田ruộng|夕chiều tối|女phụ nữ|子con|台đài|宀mái nhà|豕lợn|又bàn tay|寸tấc|京kinh đô|巾khăn|广mái hiên|占chiếm|弓cung|长dài|景cảnh|彳bước đi|忄tim|心tim|亡mất|自tự mình|音âm thanh|户cánh cửa|方vuông, hướng|扌tay|包gói|立đứng|孝hiếu thảo|攵tay cầm roi|亲thân|日mặt trời|免miễn|取lấy|不không|奇lạ|欠thiếu|氵nước|气hơi|少ít|白trắng|去đi|永mãi mãi|每mỗi|林rừng|灬lửa|昭sáng rõ|犭thú|者người|苗mầm cây|王ngọc|求cầu xin|舌lưỡi|甘ngọt|疒bệnh|目mắt|青xanh|石đá|马ngựa|禾lúa|斗cái đấu|⺮tre|相lẫn nhau|监trông coi|米gạo|分chia|纟sợi tơ|工công việc|合hợp lại|艹cỏ|采hái|虫sâu bọ|衤áo|君vua|礻thờ cúng|见nhìn|讠lời nói|只chỉ|式kiểu|果quả|走đi|己mình|足chân|各mỗi|易dễ|辶đi đường|井giếng|关đóng|首đầu|酉bình rượu|钅kim loại|中giữa|昔ngày xưa|门cửa|阝gò đất|完xong|页đầu người|饣đồ ăn|反ngược|官quan|鱼cá|羊dê, cừu|鸟chim|上trên|戈cây giáo|寺chùa|亭đình, chòi|穴hang|牙răng|先trước|韦da thuộc|冒trùm lên|库kho|北phía bắc|月thịt|革da thú|垂rủ xuống|是là'.split('|').forEach(s => { const a = [...s]; BO[a[0]] = a.slice(1).join(''); });
  const tip = x => ZH ? [...new Set([...x.k])].filter(c => HZ[c]).map(c => `<span class="cn">${c}</span> = ` + HZ[c].map(p => `<span class="cn">${p}</span>${BO[p] ? ' (' + BO[p] + ')' : ''}`).join(' + ')).join('<br>') : '';

  /* ---------- từ loại, câu khuyết ---------- */
  const PV = { n: 'Danh từ', v: 'Động từ', adj: 'Tính từ', adv: 'Trạng từ', 'phr v': 'Cụm động từ', collocation: 'Cụm từ hay đi cùng nhau', idiom: 'Thành ngữ', prefix: 'Tiền tố' };
  function posOf(x) {
    try { if (ZH) { const f = findW(x.id); return (f && f.w.pos) || ''; } const i = x.id.indexOf('|'), t = S.topics.find(t => t.id === x.id.slice(0, i)), w = t && t.words.find(w => w.w === x.k); return w ? PV[w.pos] || w.pos || '' : ''; } catch (e) { return ''; }
  }
  const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const IRR = { get: 'got', go: 'went', break: 'broke', take: 'took(?!\w)|taken', give: 'gave|given', blow: 'blew|blown', leave: 'left', fall: 'fell|fallen', run: 'ran', wear: 'wore|worn', tell: 'told', pay: 'paid', come: 'came', lay: 'laid', be: "is|am|are|was|were|I'm", keep: 'kept', find: 'found', stand: 'stood', bring: 'brought', grow: 'grew|grown', hold: 'held', do: 'did|done', tear: 'tore|torn', eat: 'ate|eaten', see: 'saw|seen', drive: 'drove|driven', make: 'made', beat: 'beaten', oneself: 'yourself|myself|himself|herself|themselves' };
  function blank(x) {
    if (!x.ex) return ''; const gap = '_____';
    if (ZH) { const P = x.k.split(/[…\s]+/).filter(Boolean); let s = x.ex, i = 0; for (const p of P) { const j = s.indexOf(p, i); if (j < 0) return ''; s = s.slice(0, j) + '＿＿' + s.slice(j + p.length); i = j + 2; } return s; }
    const st0 = w => '(?:' + (IRR[low(w)] ? IRR[low(w)] + '|' : '') + esc(w.length > 3 ? w.replace(/(e|y)$/i, '') : w) + "[a-z]{0,4})", W = x.k.split(/\s+/); let r = new RegExp('\\b' + W.map(st0).join('\\s+') + '\\b', 'gi');
    if (!r.test(x.ex)) { if (W.length < 2) return ''; r = new RegExp('\\b' + st0(W[0]) + '((?:\\s+[a-z\']+){1,3}\\s+)' + W.slice(1).map(st0).join('\\s+') + '\\b', 'gi'); if (!r.test(x.ex)) return ''; r.lastIndex = 0; return x.ex.replace(r, gap + '$1' + gap); }
    r.lastIndex = 0; return x.ex.replace(r, gap);
  }

  /* ---------- phần chung ---------- */
  const frame = (k, body) => `<div class="gk-pl gk-gm gk-wg gk-${k}">${K.pills()}${body}<div class="gk-pn" role="status"></div></div>`;
  const busy = () => { const G = st(); return !G || G.ph !== 'play' || G.wait || G.hold > 0 || G.pause; };
  const see = x => { seen[x.id] = (seen[x.id] || 0) + 1; };
  const pick = n => { const a = fresh(st().P.it).slice(0, n); a.forEach(see); return shuf(a); };
  const setQ = (t, small) => { const q = $('.gk-q'); if (!q) return; q.innerHTML = t; q.style.fontSize = (small || K.pfs(q.textContent)) + 'px'; };
  const ins = t => { const e = $('.gk-ins'); if (e) e.innerHTML = t; };
  const ops = (h, c) => { const e = $('.gk-ops'); if (e) { e.className = 'gk-ops ' + (c || ''); e.innerHTML = h; } };
  /* bảng chữa bài: trò chơi đứng yên tới khi bấm Tiếp */
  function panel(ok, x, note, next) {
    const G = st(), e = $('.gk-pn'), t = tip(x); G.wait = true; G.next = next; if (!e) return;
    e.innerHTML = `<div class="gk-pb"><b class="gk-ph">${ok ? '✓ Đúng rồi!' : '✗ Chưa đúng'}</b>${note ? `<p>${note}</p>` : ''}<p class="gk-wd"><button type="button" class="gk-ib sm" data-gk="say" data-t="${H(x.k)}" aria-label="Nghe từ">🔊</button><span><b class="${cn}">${H(x.k)}</b> <i>${H(x.r)}</i><br>${H(x.m)}</span></p>${t ? `<p class="gk-tip">${t}</p>` : ''}${x.ex ? `<p class="gk-vi"><span class="${cn}">${H(x.ex)}</span>${x.exM ? '<br>' + H(x.exM) : ''}</p>` : ''}</div><button type="button" class="gk-go" data-gk="next">Tiếp →</button>`;
    e.className = 'gk-pn on ' + (ok ? 'ok' : 'no'); e.querySelector('.gk-go').focus({ preventScroll: true }); requestAnimationFrame(() => { const b = box(); if (b && b.firstElementChild) b.firstElementChild.style.paddingBottom = e.offsetHeight + 16 + 'px'; });
  }
  function clear() { const e = $('.gk-pn'); if (e) { e.className = 'gk-pn'; e.innerHTML = ''; } const b = box(); b.firstElementChild.style.paddingBottom = ''; b.scrollTop = 0; }
  const good = (x, base, el) => { const p = K.good(x, base); if (el) K.plus(el, '+' + p); };
  /* sai: ghi Sổ lỗi, trừ khiên, hiện lời giải; hết khiên thì bấm Tiếp sẽ sang màn kết quả */
  function lose(x, note, next, y, o) { K.bad(x, y, o); const dead = K.hurt(); sayIt(x.k); panel(false, x, note, dead ? () => K.end('Hết khiên!') : next); }
  const flash = (f, s) => K.wait(s || .9, f);

  /* ---------- bộ ghép từ, dùng chung cho 4 trò ---------- */
  function groups(x) {
    if (ZH) return [...x.k].map(c => isH(c) ? { t: c, p: HZ[c] ? HZ[c].slice() : [c], z: 1 } : { t: c, fix: 1 });
    const n = (x.k.match(/\p{L}/gu) || []).length, W = x.k.trim().split(/\s+/);
    if (W.length > 2 || (W.length === 2 && n > 12)) return W.map(w => ({ t: w, p: [w], w: 1 }));
    if (n > 12) { const out = []; let s = x.k; while (s.length) { const k = s.length === 4 ? 2 : Math.min(3, s.length); out.push({ t: s.slice(0, k), p: [s.slice(0, k)], c: 1 }); s = s.slice(k); } return out; }
    return [...x.k].map(c => /\p{L}/u.test(c) ? { t: c, p: [c] } : { t: c, fix: 1 });
  }
  const others = id => st().P.it.filter(y => y.id !== id).concat(K.others(st().P.id));
  function build(x, o) {
    const G = st(), g = groups(x), need = g.flatMap(q => q.fix ? [] : q.p), kind = ZH ? 'z' : g.some(q => q.w) ? 'w' : g.some(q => q.c) ? 'c' : 'l'; let ex = [];
    if (kind === 'l') ex = shuf([...'aeiourstnlcmpdh'].filter(c => !low(x.k).includes(c)));
    else ex = shuf([...new Set(others(x.id).slice(0, 30).flatMap(y => kind === 'z' ? groups(y).flatMap(q => q.p || []) : kind === 'w' ? y.k.split(/\s+/) : (y.k.match(/[a-z]{3}/gi) || [])))].filter(t => !need.some(u => low(u) === low(t))));
    const tiles = shuf(need.concat(ex.slice(0, kind === 'w' ? Math.max(3, o.extra) : o.extra)).map(t => ({ t }))); g.forEach(q => { q.got = []; });
    G.B = { x, g, tiles, kind, miss: 0, max: o.max || 3, done: o.done };
    if (o.first && need.length > 3) { const q = g.find(q => !q.fix), i = tiles.findIndex(t => low(t.t) === low(q.p[0])); q.got.push(q.p[0]); tiles[i].u = 1; }
    ops(tiles.map((t, i) => `<button type="button" class="gk-w ${cn} ${t.u ? 'used' : ''}" ${t.u ? 'disabled' : ''} data-gk="tile" data-i="${i}">${H(t.t)}</button>`).join('') + '<button type="button" class="gk-w gk-hn" data-gk="help">💡 Gợi ý</button>', 'gk-tk0 k-' + kind); slots();
  }
  const full = q => q.fix || q.got.length === q.p.length;
  function slots() {
    const B = st().B, e = $('.gk-wl'); if (!e) return; const cur = B.g.find(q => !full(q));
    e.className = 'gk-wl k-' + B.kind; let h = '<span>';
    B.g.forEach(q => { if (q.fix) { h += /\s/.test(q.t) ? '</span><span>' : `<em class="${cn}">${H(q.t)}</em>`; return; } const f = full(q), t = f ? q.t : q.got.length ? q.got.concat(Array(q.p.length - q.got.length).fill('□')).join('') : q.p.length > 1 ? '□'.repeat(q.p.length) : ''; h += `<i class="${f ? 'on' : ''} ${q === cur ? 'cur' : ''} ${!f && q.p.length > 1 ? 'pt' : ''} ${cn}">${H(t)}</i>`; });
    e.innerHTML = h + '</span>'; const m = $('.gk-ms1'); if (m) m.textContent = B.miss ? 'Chạm nhầm ' + B.miss + '/' + B.max : '';
  }
  function put(i, b) {
    const B = st().B, q = B && B.g.find(q => !full(q)), t = B && B.tiles[i]; if (!q || !t || t.u) return;
    const rest = q.p.slice(); q.got.forEach(u => rest.splice(rest.findIndex(v => v === u), 1)); const k = rest.findIndex(v => low(v) === low(t.t));
    if (k < 0) { slip(b); return; } q.got.push(rest[k]); t.u = 1; b.disabled = true; b.classList.add('used'); slots(); if (B.g.every(full)) { const f = B.done; st().B = null; f(true); }
  }
  function slip(b) { const G = st(), B = G.B; B.miss++; if (b) { b.classList.remove('sk'); void b.offsetWidth; b.classList.add('sk'); } slots(); if (B.miss >= B.max) { G.B = null; B.done(false); } }
  /* gợi ý: đặt giúp một ô, tính như một lần chạm nhầm */
  function help() {
    const G = st(), B = G.B; if (!B) return; const q = B.g.find(q => !full(q)), rest = q.p.slice(); q.got.forEach(u => rest.splice(rest.indexOf(u), 1)); const i = B.tiles.findIndex(t => !t.u && low(t.t) === low(rest[0])); B.miss++;
    if (B.miss >= B.max) { slots(); G.B = null; B.done(false); return; } const b = box().querySelector(`[data-gk=tile][data-i="${i}"]`); if (b) put(i, b);
  }
  const BUILD = '<div class="gk-wl"></div><p class="gk-ms1" role="status"></p><div class="gk-ops"></div>';
  const howB = () => ZH ? 'Chạm các mảnh để ghép từng chữ, từ trái sang phải.' : 'Chạm các ô theo đúng thứ tự.';

  /* ---------- câu chọn đáp án ---------- */
  function choose(x, kind, done) {
    const G = st(), o = shuf(K.fill([x], 4, G.P)); G.op = { x, o, done };
    ops(o.map((y, i) => kind === 'word' ? `<button type="button" class="gk-op ${cn}" data-gk="opt" data-i="${i}">${H(y.k)}${K.cap(y)}</button>` : `<button type="button" class="gk-op" data-gk="opt" data-i="${i}">${H(y.m)}</button>`).join(''));
  }
  function opt(i, b) { const G = st(), O = G.op; if (!O) return; G.op = null; box().querySelectorAll('.gk-op').forEach((e, k) => { e.disabled = true; if (O.o[k].id === O.x.id) e.classList.add('ok'); }); const y = O.o[i], ok = y.id === O.x.id; if (!ok) b.classList.add('no'); O.done(ok, y, b, O.o); }
  const hearBtn = x => `<button type="button" class="gk-hear" data-gk="say" data-t="${H(x.k)}">🔊 Nghe lại</button><button type="button" class="gk-hear s" data-gk="read">👁 Hiện phiên âm</button>`;

  /* ================= 1. ĐẮP NGƯỜI TUYẾT ================= */
  const MAN = `<svg class="gk-man" viewBox="0 0 200 210" aria-hidden="true"><ellipse cx="100" cy="196" rx="92" ry="12" class="gk-sn"/>
<g data-p="1"><circle cx="100" cy="158" r="42" fill="#fff" stroke="#9cc6e6" stroke-width="3"/></g><g data-p="2"><circle cx="100" cy="103" r="31" fill="#fff" stroke="#9cc6e6" stroke-width="3"/></g><g data-p="3"><circle cx="100" cy="60" r="24" fill="#fff" stroke="#9cc6e6" stroke-width="3"/></g>
<g data-p="4"><circle cx="91" cy="55" r="3.6" fill="#17395c"/><circle cx="109" cy="55" r="3.6" fill="#17395c"/></g><g data-p="5"><path d="M100 60l24 5-24 5z" fill="#f08a24"/></g><g data-p="6"><path d="M90 72q10 8 20 0" fill="none" stroke="#17395c" stroke-width="3" stroke-linecap="round"/></g>
<g data-p="7"><path d="M74 80q26 14 52 0v10q-26 14-52 0z" fill="#d8443c"/><path d="M112 88l12 30 11-5-11-28z" fill="#b8322a"/></g><g data-p="8"><path d="M71 100L36 76m10 7l-2-13M129 100l35-24m-10 7l2-13" stroke="#8a4a24" stroke-width="6" stroke-linecap="round" fill="none"/></g>
<g data-p="9"><circle cx="100" cy="108" r="3.6" fill="#17395c"/><circle cx="100" cy="122" r="3.6" fill="#17395c"/><circle cx="100" cy="148" r="4" fill="#17395c"/></g><g data-p="10"><path d="M72 42h56v7H72z" fill="#123d63"/><path d="M81 12h38v31H81z" fill="#1f5c8f"/><path d="M81 33h38v8H81z" fill="#f2a71b"/></g></svg>`;
  function man() { const G = st(), n = Math.max(0, Math.round(10 * G.ok / G.N) - G.melt); box().querySelectorAll('.gk-man [data-p]').forEach(g => g.classList.toggle('on', +g.dataset.p <= n)); }
  function snowStart() {
    const G = st(); G.L = pick(12); G.N = G.L.length; G.ok = 0; G.melt = 0; if (G.mode === 2) G.t = 40; G.onTime = () => { G.B = null; snowLost('Hết giờ mất rồi.'); };
    box().innerHTML = frame('snow', `<div class="gk-st0">${K.sky('')}${MAN}</div><div class="gk-qs"><div class="gk-q" aria-live="polite"></div></div><p class="gk-ins"></p>${BUILD}`); snowAsk();
  }
  function snowAsk() {
    const G = st(); if (!G.L.length) { K.end('Người tuyết xong rồi!'); return; } const x = G.cur = G.L.shift(); clear(); man(); if (G.mode === 2) G.t = 40; K.setT('gkN', '⛄ ' + G.ok + '/' + G.N); setQ(H(x.m)); ins(howB());
    build(x, { extra: G.mode ? 3 : 1, first: !G.mode, done: ok => { if (!ok) { snowLost('Chạm nhầm 3 lần, người tuyết tan bớt một phần.'); return; } G.ok++; G.melt = 0; K.setT('gkN', '⛄ ' + G.ok + '/' + G.N); good(x, G.mode ? 15 : 10, $('.gk-wl')); man(); sayIt(x.k); panel(true, x, '', snowAsk); } });
  }
  function snowLost(t) { const G = st(), x = G.cur; G.melt++; man(); G.L.splice(Math.min(3, G.L.length), 0, x); lose(x, t + ' Từ này sẽ quay lại.', snowAsk); }

  /* ================= 2. HANG TỐI ================= */
  function caveStart() {
    const G = st(), L = pick(12); G.F = []; let k = 1; while (L.length) { G.F.push(L.splice(0, k)); if (k < 3) k++; } G.fl = 0;
    box().innerHTML = frame('cave', `<div class="gk-dk"></div><p class="gk-ins"></p>${BUILD}`); floor();
  }
  function floor() {
    const G = st(); if (!G.F.length) { K.end('Ra khỏi hang rồi!'); return; } const F = G.F.shift(), s = [3.2, 2.2, 1.4][G.mode] * F.length + 1; G.fl++; clear(); K.setT('gkN', 'Tầng ' + G.fl);
    const d = $('.gk-dk'); d.className = 'gk-dk lit'; d.style.setProperty('--s', s + 's'); d.innerHTML = `${F.map(x => `<div><b class="${cn}">${H(x.k)}</b><small>${ZH ? H(x.r) + ' · ' : ''}${H(x.m)}</small></div>`).join('')}<i class="gk-tb"></i>`;
    ins(`Nhìn kỹ <b>${F.length} từ</b> trước khi đèn tắt.`); $('.gk-wl').innerHTML = ''; ops('<button type="button" class="gk-b2" data-gk="dark">Nhớ rồi, tắt đèn</button>', 'one'); sayIt(F[0].k); G.R = shuf(F); K.wait(s, caveAsk);
  }
  function caveAsk() {
    const G = st(); if (!G.R.length) { floor(); return; } const x = G.cur = G.R.shift(); clear(); const d = $('.gk-dk'); d.className = 'gk-dk'; d.innerHTML = `<img src="${HERO}" alt=""><p>${H(x.m)}</p>`; ins('Đèn tắt rồi! Từ này viết thế nào?');
    build(x, { extra: 2, done: ok => { if (ok) { good(x, [10, 13, 16][G.mode], $('.gk-wl')); sayIt(x.k); ins(`<b>✓ Đúng rồi!</b> ${ZH ? H(x.r) + ' · ' : ''}${H(x.m)}`); flash(caveAsk, 1.1); } else { const l = G.F[G.F.length - 1]; if (l && l.length < 3) l.push(x); else G.F.push([x]); lose(x, 'Từ này sẽ gặp lại ở tầng sau.', caveAsk); } } });
  }

  /* ================= 3. THÁM TỬ TỪ VỰNG ================= */
  function clues(x) {
    const p = posOf(x), n = ZH ? [...x.k].filter(isH).length + ' chữ Hán' : x.k.trim().includes(' ') ? 'cụm ' + x.k.trim().split(/\s+/).length + ' từ' : (x.k.match(/\p{L}/gu) || []).length + ' chữ cái', b = blank(x), C = [['🏷️', 'Loại từ', H((p ? p[0].toUpperCase() + p.slice(1) + ', ' : '') + n)]];
    if (b) { C.push(['📝', 'Trong câu', `<span class="${cn}">${H(b)}</span>`]); if (x.exM) C.push(['💬', 'Câu đó nghĩa là', H(x.exM)]); }
    C.push(['📖', 'Nghĩa của từ', H(x.m)]); C.push(['🔊', 'Cách đọc', `${H(x.r || x.k[0] + '…')} <button type="button" class="gk-hear s" data-gk="say" data-t="${H(x.k)}">🔊 Nghe</button>`]); return C;
  }
  function spyStart() {
    const G = st(); G.L = pick(10); G.N = G.L.length; G.n = 0; if (G.mode === 1) G.t = 45; G.onTime = () => { G.S = null; lose(G.cur, 'Hết giờ mất rồi.', spyAsk); };
    box().innerHTML = frame('spy', '<div class="gk-cf" aria-live="polite"></div><button type="button" class="gk-b2 gk-mo" data-gk="more"></button><p class="gk-ins"></p><div class="gk-ops"></div>'); spyAsk();
  }
  function spyAsk() {
    const G = st(); if (!G.L.length) { K.end('Phá án xong!'); return; } const x = G.cur = G.L.shift(); G.n++; clear(); if (G.mode === 1) G.t = 45; K.setT('gkN', 'Vụ ' + G.n + '/' + G.N);
    G.S = { x, C: clues(x), c: 1, o: shuf(K.fill([x], 6, G.P)), bad: 0 }; ins('Từ nào là <b>thủ phạm</b>? Đoán càng sớm càng nhiều điểm.'); spyC();
    ops(G.S.o.map((y, i) => `<button type="button" class="gk-op ${cn}" data-gk="sus" data-i="${i}">${H(y.k)}${K.cap(y)}</button>`).join(''), 'two');
  }
  const spyP = s => Math.max(1, 6 - s.c) * 4;
  function spyC() { const s = st().S, m = $('.gk-mo'); $('.gk-cf').innerHTML = s.C.slice(0, s.c).map((c, i) => `<div class="${i === s.c - 1 ? 'nw' : ''}"><i>${c[0]}</i><p><small>${c[1]}</small>${c[2]}</p></div>`).join(''); m.hidden = s.c >= s.C.length; m.textContent = `🔎 Mở manh mối ${s.c + 1}/${s.C.length} (điểm còn ${spyP({ c: s.c + 1 })})`; }
  function more() { const s = st().S; if (!s || s.c >= s.C.length) return; s.c++; spyC(); if (s.c === s.C.length) sayIt(s.x.k); }
  function sus(i, b) {
    const G = st(), s = G.S; if (!s || b.disabled) return; const y = s.o[i], x = s.x; b.disabled = true;
    if (y.id === x.id) { G.S = null; b.classList.add('ok'); good(x, spyP(s) + (G.mode ? 4 : 0), b); sayIt(x.k); panel(true, x, `Bạn phá án với ${s.c} manh mối.`, spyAsk); return; }
    b.classList.add('no'); if (!s.bad && G.mode !== 2) { s.bad = 1; ins(`<b>Không phải “<span class="${cn}">${H(y.k)}</span>”</b>: ${dot(y.m)}. Bạn còn một lần đoán.`); more(); return; }
    G.S = null; const e = box().querySelector(`[data-gk=sus][data-i="${s.o.findIndex(z => z.id === x.id)}"]`); if (e) e.classList.add('ok'); lose(x, `Bạn chọn “<span class="${cn}">${H(y.k)}</span>”: ${dot(y.m)}.`, spyAsk, y, s.o);
  }

  /* ================= 4. CÂU CÁ TRÊN BĂNG ================= */
  let ALL = null;
  const all = () => ALL && ALL.n === (ZH ? S.lessons : S.topics).length ? ALL.a : (ALL = { n: (ZH ? S.lessons : S.topics).length, a: (ZH ? S.lessons : S.topics).flatMap(t => (K.pool(t.id) || { it: [] }).it) }).a;
  const flat = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z]/gi, '').toLowerCase();
  function lev(a, b) { let p = [...Array(b.length + 1).keys()]; for (let i = 1; i <= a.length; i++) { const q = [i]; for (let j = 1; j <= b.length; j++) q[j] = Math.min(p[j] + 1, q[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); p = q; } return p[b.length]; }
  /* độ giống nhau 0..1: tiếng Anh theo mặt chữ, tiếng Trung theo pinyin bỏ dấu và chữ chung */
  function sim(x, y) { const a = ZH ? flat(x.r) : low(x.k), b = ZH ? flat(y.r) : low(y.k); let s = 1 - lev(a, b) / Math.max(a.length, b.length, 1); if (ZH && [...x.k].some(c => isH(c) && y.k.includes(c))) s += .25; return s; }
  function bait(x, n) { const out = []; all().map(y => [y, y.id === x.id || y.k === x.k || (ZH && y.r === x.r) ? 0 : sim(x, y)]).filter(a => a[1] >= .45).sort((a, b) => b[1] - a[1]).slice(0, 8).forEach(a => { if (out.length < n && !K.close(a[0], x) && !out.some(z => K.close(z, a[0]))) out.push(a[0]); }); return out; }
  function fishStart() {
    const G = st(); G.L = pick(12); G.N = G.L.length; G.n = 0; if (G.mode === 1) G.t = 15; G.onTime = () => { G.Q = null; again(G.cur); lose(G.cur, 'Cá bơi mất rồi. Từ này sẽ quay lại.', fishAsk); };
    box().innerHTML = frame('fish', `<div class="gk-ice0"><img src="${HERO}" alt=""><svg viewBox="0 0 120 60" aria-hidden="true"><path d="M6 54L84 8" stroke="#8a4a24" stroke-width="5" stroke-linecap="round"/><path d="M84 8v50" stroke="#46617d" stroke-width="1.6"/></svg><div class="gk-hr"></div></div><p class="gk-ins"></p><div class="gk-sea"></div>`); fishAsk();
  }
  const again = x => { const L = st().L; L.splice(Math.min(3, L.length), 0, x); };
  function fishAsk() {
    const G = st(); if (!G.L.length) { K.end('Đầy giỏ cá rồi!'); return; } const x = G.cur = G.L.shift(); G.n++; clear(); if (G.mode === 1) G.t = 15; K.setT('gkN', 'Còn ' + (G.L.length + 1) + ' từ');
    const n = G.mode ? 5 : 4, o = shuf(K.fill([x].concat(bait(x, 2)), n, G.P)); G.Q = { x, o }; $('.gk-hr').innerHTML = hearBtn(x); ins('Nghe từ, rồi câu con cá mang <b>nghĩa đúng</b>.');
    $('.gk-sea').innerHTML = o.map((y, i) => `<button type="button" class="gk-fi f${i}" data-gk="fish" data-i="${i}" style="--d:${-i * .8}s"><span>${H(y.m)}</span></button>`).join(''); sayIt(x.k);
  }
  function fish(i, b) {
    const G = st(), Q = G.Q; if (!Q) return; G.Q = null; const x = Q.x, y = Q.o[i];
    if (y.id === x.id) { b.classList.add('ok'); good(x, G.mode ? 15 : 10, b); ins(`<b>✓ <span class="${cn}">${H(x.k)}</span></b> ${H(x.r)}: ${H(x.m)}`); flash(fishAsk, 1.5); return; }
    b.classList.add('no'); const e = box().querySelectorAll('.gk-fi')[Q.o.findIndex(z => z.id === x.id)]; if (e) e.classList.add('ok'); again(x);
    lose(x, `Con cá bạn câu là <b class="${cn}">${H(y.k)}</b> ${H(y.r)}: ${dot(y.m)}. <button type="button" class="gk-hear s" data-gk="say" data-t="${H(y.k)}">🔊 So âm</button>`, fishAsk, y, Q.o);
  }

  /* ================= 5. ĐẤU TRÙM ================= */
  const YETI = `<svg viewBox="0 0 200 180" aria-hidden="true"><path d="M30 176q-22-70 14-112Q58 14 100 14t56 50q36 42 14 112z" fill="#eaf4fd" stroke="#8db8dc" stroke-width="4"/><path d="M52 52L30 18l34 16zM148 52l22-34-34 16z" fill="#7a5a9a"/><path d="M58 82q0-34 42-34t42 34q0 44-42 44T58 82z" fill="#a9cdec"/><circle cx="82" cy="78" r="10" fill="#fff"/><circle cx="118" cy="78" r="10" fill="#fff"/><circle cx="84" cy="80" r="5" fill="#17395c"/><circle cx="116" cy="80" r="5" fill="#17395c"/><path d="M68 64l22 7M132 64l-22 7" stroke="#17395c" stroke-width="5" stroke-linecap="round"/><path d="M78 100h44q-3 17-22 17t-22-17z" fill="#8f1f18"/><path d="M84 100l5 9 5-9zM106 100l5 9 5-9z" fill="#fff"/><path d="M34 120q-26 6-24 34 16 6 28-8zM166 120q26 6 24 34-16 6-28-8z" fill="#eaf4fd" stroke="#8db8dc" stroke-width="4"/></svg>`;
  const R3 = [['📖', 'Hiệp 1: nhớ nghĩa'], ['👂', 'Hiệp 2: nghe'], ['✍️', 'Hiệp 3: tự ghép từ']];
  function bossStart() {
    const G = st(), nb = shuf(G.P.it.filter(x => !beat(x))).slice(0, 12); nb.forEach(see); const L = shuf(nb.concat(nb.length < 12 ? K.fresh(G.P.it).filter(x => !nb.includes(x)).slice(0, 12 - nb.length) : [])); G.N = L.length; G.B0 = L; G.L = [0, 1, 2].flatMap(k => shuf(L).map(x => ({ x, k }))); G.hp = G.top = G.L.length; if (G.mode === 2) G.t = 25; G.onTime = () => { G.B = G.op = null; bossMiss('Hết giờ, trùm tung đòn!'); };
    box().innerHTML = frame('boss', `<div class="gk-ar0">${K.sky('')}<div class="gk-hp"><b>Trùm Tuyết</b><span><i></i></span><em></em></div><div class="gk-ye">${YETI}</div><img class="gk-hr0" src="${HERO}" alt=""></div><p class="gk-rd"></p><div class="gk-qs"><div class="gk-q" aria-live="polite"></div></div><p class="gk-ins"></p>${BUILD}`); hp(); bossAsk();
  }
  function hp() { const G = st(); $('.gk-hp i').style.width = 100 * G.hp / G.top + '%'; $('.gk-hp em').textContent = G.hp + '/' + G.top; }
  const jolt = s => { const e = $(s); if (e) { e.classList.remove('jo'); void e.offsetWidth; e.classList.add('jo'); } };
  function bossAsk() {
    const G = st(); if (!G.L.length) { bossWin(); return; } const c = G.C = G.L.shift(), x = G.cur = c.x; clear(); if (G.mode === 2) G.t = 25; $('.gk-rd').textContent = R3[c.k][0] + ' ' + R3[c.k][1]; $('.gk-wl').innerHTML = ''; $('.gk-ms1').textContent = '';
    if (c.k === 2) { setQ(H(x.m)); ins(howB()); build(x, { extra: 2, done: ok => ok ? bossHit($('.gk-wl')) : bossMiss('Chạm nhầm 3 lần.') }); return; }
    const w = c.k === 0 && Math.random() < .5; if (c.k === 1) { setQ(hearBtn(x), 17); ins('Từ bạn vừa nghe có nghĩa là gì?'); sayIt(x.k); } else if (w) { setQ(H(x.m)); ins('Từ nào có nghĩa này?'); } else { setQ(`<span class="${cn}">${H(x.k)}</span>`, ZH ? 34 : 24); ins('Từ này nghĩa là gì?'); }
    choose(x, w ? 'word' : 'mean', (ok, y, b, o) => ok ? bossHit(b) : bossMiss(`Bạn chọn “<span class="${w ? cn : ''}">${H(w ? y.k : y.m)}</span>”${w ? ': ' + dot(y.m) : ', đó là <b class="' + cn + '">' + H(y.k) + '</b>'}.`, y, o));
  }
  function bossHit(el) { const G = st(), x = G.cur; G.hp--; hp(); jolt('.gk-ye'); good(x, [10, 13, 16][G.mode], el); if (G.C.k !== 1) sayIt(x.k); ins(`<b>✓ <span class="${cn}">${H(x.k)}</span></b> ${H(x.r)}: ${H(x.m)}`); flash(bossAsk, 1.1); }
  function bossMiss(t, y, o) { const G = st(); G.L.splice(Math.min(3, G.L.length), 0, G.C); jolt('.gk-hr0'); lose(G.cur, t + ' Từ này sẽ quay lại.', bossAsk, y, o); }
  /* v139: trùm của cả chủ đề. Mỗi trận tối đa 12 từ, ưu tiên từ chưa thắng; thắng đủ mọi từ qua nhiều trận thì có vương miện. Vương miện cũ của từng Bài vẫn được tính. */
  const bkey = () => 'gk-boss-' + String(st().id).split('#')[0];
  const beat = x => { if (((S.gmRes || {})[bkey()] || {})[hash(x.id)]) return true; const id = String(st().id).split('#')[0], R = S.gmRes || {}; return !!window.LES && Object.keys(R).some(k => k.indexOf('gk-' + id + '#') === 0 && R[k].win && LES.keys(id, k.split('#')[1] - 1).includes(x.id)); };
  function bossWin() {
    const G = st(), RR = S.gmRes = S.gmRes || {}, bb = RR[bkey()] = RR[bkey()] || {}; G.B0.forEach(x => { bb[hash(x.id)] = 1; }); const nl = G.P.it.filter(x => !beat(x)).length; if (!nl) { const R = S.gmRes = S.gmRes || {}, r = R['gk-' + G.id] = R['gk-' + G.id] || {}; r.win = 1; G.endX = `<p class="gk-rec">👑 ${G.id.includes('#') ? 'Bài ' + G.id.split('#')[1] : ZH ? 'Buổi này' : 'Chủ đề này'} đã có vương miện!</p>`; }
    else G.endX = `<p class="gk-md">Đã thắng ${G.P.it.length - nl}/${G.P.it.length} từ. Đấu tiếp để thắng nốt ${nl} từ còn lại và nhận vương miện 👑.</p>`; K.end('Hạ trùm rồi!');
  }
  GK.won = id => !!((S.gmRes || {})['gk-' + id] || {}).win;

  /* ================= 6. LEO THANG TRÍ NHỚ ================= */
  const GAP = [0, 1, 3, 7, 14, 30], base = () => 'gk-lad-' + String(st().id).split('#')[0], day = ms => { const d = new Date(ms); return Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); };
  function lv(x) { const v = +((S.gmRes || {})[base()] || {})[hash(x.id)] || 0; return v ? { l: v % 10, at: Math.floor(v / 10) * 6e4 } : { l: 0, at: 0 }; }
  const left = x => { const v = lv(x); return v.at ? Math.max(0, GAP[v.l] - (day(Date.now()) - day(v.at))) : 0; };
  function setLv(x, l) { const R = S.gmRes = S.gmRes || {}, r = R[base()] = R[base()] || {}, k = hash(x.id); r[k] = Math.max(Math.floor(Date.now() / 6e4), Math.floor((+r[k] || 0) / 10) + 1) * 10 + l; }
  function ladStart() {
    const G = st(); G.free = 0; box().innerHTML = frame('lad', '<div class="gk-ld"></div><p class="gk-rd"></p><div class="gk-qs"><div class="gk-q" aria-live="polite"></div></div><p class="gk-ins"></p>' + BUILD); const D0 = G.P.it.filter(x => !left(x)); ladGo(D0);
  }
  function ladGo(L) {
    const G = st(); if (!L.length) { stairs(null); const n = Math.min(...G.P.it.map(left)); $('.gk-rd').textContent = ''; $('.gk-qs').hidden = true; ins(`<b>Các từ đang nghỉ chân.</b> ${n === 1 ? 'Ngày mai' : 'Sau ' + n + ' ngày nữa'} có từ leo tiếp. Nghỉ đúng ngày rồi nhớ lại sẽ lâu quên hơn.`); ops('<button type="button" class="gk-go" data-gk="free">Leo thử (không tính bậc)</button><button type="button" class="gk-b2" data-gk="quit">Đóng</button>', 'one'); return; }
    $('.gk-qs').hidden = false; G.L = shuf(L.sort((a, b) => lv(b).l - lv(a).l).slice(0, [6, 12, 24][G.mode])).map(x => ({ x, a: 0 })); G.L.forEach(c => see(c.x)); ladAsk();
  }
  function stairs(x, to) {
    const G = st(), c = GAP.map(() => 0); G.P.it.forEach(y => c[lv(y).l]++); const at = x ? (to == null ? lv(x).l : to) : -1;
    $('.gk-ld').innerHTML = GAP.map((g, i) => `<div class="${i === at ? 'on' : ''}">${i === at ? `<img src="${HERO}" alt="">` : ''}<b style="height:${22 + i * 15}px">${c[i]}</b><small>${i === 0 ? 'Chân' : i === 5 ? '🚩 Đỉnh' : 'Bậc ' + i}</small></div>`).join('');
  }
  function ladAsk() {
    const G = st(); if (!G.L.length) { K.end('Leo xong hôm nay!'); return; } const c = G.C = G.L.shift(), x = G.cur = c.x, l = lv(x).l; clear(); stairs(x); K.setT('gkN', 'Còn ' + (G.L.length + 1) + ' từ'); $('.gk-rd').textContent = c.a ? 'Thử lại' : l ? 'Từ ở bậc ' + l : 'Từ ở chân núi'; $('.gk-wl').innerHTML = ''; $('.gk-ms1').textContent = '';
    if (l >= 3) { setQ(H(x.m)); ins(howB()); build(x, { extra: l === 3 ? 1 : 3, max: l === 5 ? 2 : 3, done: ok => ladEnd(ok, 'Chạm nhầm quá số lần cho phép.', $('.gk-wl')) }); return; }
    if (l === 0) { setQ(`<span class="${cn}">${H(x.k)}</span>`, ZH ? 34 : 24); ins('Từ này nghĩa là gì?'); sayIt(x.k); } else if (l === 1) { setQ(H(x.m)); ins('Từ nào có nghĩa này?'); } else { setQ(hearBtn(x), 17); ins('Từ bạn vừa nghe có nghĩa là gì?'); sayIt(x.k); }
    choose(x, l === 1 ? 'word' : 'mean', (ok, y, b, o) => ladEnd(ok, `Bạn chọn “<span class="${l === 1 ? cn : ''}">${H(l === 1 ? y.k : y.m)}</span>”.`, b, y, o));
  }
  function ladEnd(ok, note, el, y, o) {
    const G = st(), c = G.C, x = c.x, l = lv(x).l, n = ok ? Math.min(5, l + 1) : Math.max(0, l - 1);
    if (ok) good(x, 10 + l * 3, el); else { K.bad(x, y, o); G.L.splice(Math.min(3, G.L.length), 0, { x, a: 1 }); }
    if (!c.a && !G.free) { setLv(x, n); save(); stairs(x); } sayIt(x.k);
    panel(ok, x, c.a ? (ok ? 'Nhớ lại được rồi. Bậc không đổi trong lần thử lại.' : note) : G.free ? (ok ? 'Leo thử nên bậc giữ nguyên.' : note) : ok ? (l === 5 ? 'Từ này vẫn ở đỉnh. Gặp lại sau 30 ngày.' : `Lên ${n === 5 ? 'đỉnh' : 'bậc ' + n}. Gặp lại sau ${GAP[n]} ngày.`) : note + (l ? ` Từ này tụt xuống ${n ? 'bậc ' + n : 'chân núi'}.` : ''), ladAsk);
  }

  /* ---------- nút bấm, phím ---------- */
  const act = (a, b) => {
    const G = st(), i = +b.dataset.i; if (a === 'next') { if (!G.wait || !G.next) return; const f = G.next; G.wait = false; G.next = null; f(); return; }
    if (a === 'dark') { if (G.hold > 0) G.hold = .001; return; } if (busy()) return;
    if (a === 'tile') put(i, b); else if (a === 'help') help(); else if (a === 'opt') opt(i, b); else if (a === 'more') more(); else if (a === 'sus') sus(i, b); else if (a === 'fish') fish(i, b);
    else if (a === 'free') { G.free = 1; ladGo(G.P.it.slice()); } else if (a === 'read') { b.textContent = G.cur.r || G.cur.k; b.disabled = true; }
  };
  const key = e => {
    const G = st(); if (e.ctrlKey || e.metaKey || e.altKey || busy()) return;
    if (G.B && !ZH && /^[a-z]$/i.test(e.key)) { const i = G.B.tiles.findIndex(t => !t.u && low(t.t) === low(e.key)); if (i >= 0) { const b = box().querySelector(`[data-gk=tile][data-i="${i}"]`); if (b) put(i, b); } return; }
    if (!G.B && /^[1-6]$/.test(e.key)) { const b = [...box().querySelectorAll('.gk-op,.gk-fi')][e.key - 1]; if (b && !b.disabled) b.click(); }
  };

  /* ---------- đăng ký: tên, mức, hình, ô hướng dẫn ---------- */
  const heroC = `<div class="gk-cm"><img src="${HERO}" alt=""></div>`, inner = s => s.replace(/^<svg[^>]*>|<\/svg>$/g, ''), art = (s, x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})">${inner(s)}</g>`;
  const fishS = (x, y, c, k) => `<g transform="translate(${x} ${y}) scale(${k || 1})"><path d="M44 0l22-15v30z" fill="${c}"/><ellipse rx="48" ry="23" fill="${c}"/><circle cx="-26" cy="-5" r="5" fill="#fff"/><circle cx="-27" cy="-5" r="2.5" fill="#17395c"/><path d="M-6-11q9 11 0 22" stroke="#fff" stroke-width="3" fill="none"/></g>`;
  const COV = {
    snow: K.sky(art(MAN, 18, 22, .84)) + heroC,
    cave: `<svg class="gk-bg" viewBox="0 0 360 200" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><rect width="360" height="200" fill="#1d2b44"/><path d="M0 0h360v60q-30 26-52-8-20 40-52 4-24 34-54-2-28 38-58 0-26 30-54-2-34 32-90 8z" fill="#33466a"/><path d="M0 200v-26q90-22 180-6t180-6v38z" fill="#33466a"/><path d="M262 118L30 62v104z" fill="#ffe9a8" opacity=".9"/><text x="98" y="${ZH ? 128 : 124}" text-anchor="middle" font-family="${ZH ? 'KaiTi,STKaiti,serif' : 'Baloo 2,Nunito,sans-serif'}" font-weight="800" font-size="${ZH ? 44 : 32}" fill="#17395c">${ZH ? '明' : 'word'}</text></svg>` + heroC,
    spy: K.sky('<rect x="22" y="44" width="130" height="126" rx="12" fill="#fff" stroke="#9cc6e6" stroke-width="3"/><g fill="#c3d9ec"><rect x="38" y="62" width="82" height="11" rx="5"/><rect x="38" y="84" width="98" height="11" rx="5"/><rect x="38" y="106" width="60" height="11" rx="5"/></g><g transform="translate(118 122)"><path d="M18 18l30 32" stroke="#8a4a24" stroke-width="11" stroke-linecap="round"/><circle r="27" fill="#dff1ff" fill-opacity=".85" stroke="#46617d" stroke-width="7"/><text y="11" text-anchor="middle" font-family="Baloo 2,Nunito,sans-serif" font-weight="800" font-size="32" fill="#d8443c">?</text></g>') + heroC,
    fish: K.sky('<path d="M0 104H360V200H0z" fill="#5fa8d8"/><path d="M0 104q30-10 60 0t60 0 60 0 60 0 60 0 60 0v12H0z" class="gk-sn"/>' + fishS(74, 142, '#f7a072', .9) + fishS(152, 178, '#f2c14e', .62) + fishS(40, 184, '#8fd3b4', .5)) + heroC,
    boss: K.sky(art(YETI, 16, 34, .9)) + heroC,
    lad: K.sky('<g fill="#fff" stroke="#9cc6e6" stroke-width="3"><rect x="14" y="156" width="42" height="50"/><rect x="56" y="132" width="42" height="74"/><rect x="98" y="106" width="42" height="100"/><rect x="140" y="80" width="42" height="126"/></g><path d="M161 80V36" stroke="#8a4a24" stroke-width="4"/><path d="M162 36l30 9-30 10z" fill="#d8443c"/>') + heroC
  };
  const W = { wg: 1, act, key }, eg = ZH ? ['<span class="cn">休</span> (nghỉ)', '<span class="cn">亻</span> (người) + <span class="cn">木</span> (cây)'] : ['“di sản”', '<b>h · e · r · i · t · a · g · e</b>'];
  const reg = (g, d) => GK.reg(g, Object.assign({ cover: COV[g] }, W, d));
  reg('snow', { t: 'Đắp người tuyết', d: ZH ? 'Ghép các mảnh thành chữ Hán' : 'Ghép chữ cái thành từ', start: snowStart, lives: [4, 3, 3], how: 'Đọc nghĩa rồi tự ghép ra từ. Mỗi từ đúng, người tuyết có thêm một phần.', m: [['Dễ', '4 khiên · cho sẵn ô đầu'], ['Vừa', '3 khiên · thêm ô gây nhiễu'], ['Khó', '3 khiên · 40 giây mỗi từ']] });
  reg('cave', { t: 'Hang tối', d: 'Nhìn nhanh, tắt đèn rồi ghép lại', start: caveStart, lives: [3, 3, 2], how: 'Từ hiện vài giây rồi đèn tắt. Ghép lại từ theo trí nhớ. Càng vào sâu càng nhiều từ.', m: [['Dễ', '3 khiên · khoảng 3 giây mỗi từ'], ['Vừa', '3 khiên · khoảng 2 giây mỗi từ'], ['Khó', '2 khiên · hơn 1 giây mỗi từ']] });
  reg('spy', { t: 'Thám tử từ vựng', d: 'Lần theo manh mối để tìm ra từ', start: spyStart, lives: [3, 3, 2], how: 'Mở từng manh mối rồi chọn đúng từ trong 6 từ nghi vấn. Đoán càng sớm càng nhiều điểm.', m: [['Dễ', '3 khiên · được đoán nhầm một lần mỗi vụ'], ['Vừa', '3 khiên · 45 giây mỗi vụ'], ['Khó', '2 khiên · đoán nhầm là mất khiên']] });
  reg('fish', { t: 'Câu cá trên băng', d: 'Nghe từ rồi câu đúng nghĩa', start: fishStart, lives: [3, 3, 1], how: 'Nghe từ rồi chạm con cá mang nghĩa đúng. Coi chừng cá mồi nhử: từ nghe hoặc nhìn na ná.', m: [['Dễ', '3 khiên · 4 con cá'], ['Vừa', '3 khiên · 5 con cá · 15 giây mỗi từ'], ['Khó', '1 khiên · 5 con cá']] });
  reg('boss', { t: 'Đấu trùm', d: 'Mỗi từ phải đúng 3 kiểu để thắng', start: bossStart, lives: [6, 4, 3], how: 'Ba hiệp: nhớ nghĩa, nghe, tự ghép từ. Thắng đủ mọi từ của chủ đề (có thể qua nhiều trận) thì được vương miện 👑.', m: [['Dễ', '6 khiên'], ['Vừa', '4 khiên'], ['Khó', '3 khiên · 25 giây mỗi câu']] });
  reg('lad', { t: 'Leo thang trí nhớ', d: 'Mỗi từ leo dần 5 bậc theo ngày', start: ladStart, nolife: 1, how: 'Đúng thì từ lên một bậc rồi nghỉ vài ngày mới leo tiếp. Sai thì tụt một bậc. Vào chơi mỗi ngày một chút.', m: [['Ít', 'Tối đa 6 từ một lần'], ['Vừa', 'Tối đa 12 từ một lần'], ['Nhiều', 'Tối đa 24 từ một lần']] });

  const word = ZH ? 'từ tiếng Trung' : 'từ tiếng Anh', sh = '🛡️ Khiên là số lần được sai. Hết khiên thì ván kết thúc.', qa = 'Từ sai sẽ vào Sổ lỗi để ôn lại.';
  Object.assign(GK.guides, {
    run: { s: [['👀', 'Đọc nghĩa tiếng Việt ở trên cùng.'], ['👆', 'Chạm vào làn, hoặc vuốt trái phải, để tới lều ghi đúng từ.'], ['⚡', 'Chắc chắn rồi thì chạm lại làn đang đứng để lao nhanh.']], n: sh },
    pop: { s: [['👀', 'Đọc nghĩa tiếng Việt ở trên cùng.'], ['🫧', 'Chạm bong bóng ghi đúng từ đó.'], ['🔥', 'Đúng liên tiếp thì mỗi câu được nhiều điểm hơn.']], n: sh },
    ice: { s: [['📋', 'Đọc 4 gợi ý ở trên: mỗi gợi ý là nghĩa của một từ cần tìm.'], ['👆', 'Kéo ngón tay qua các ô liền nhau, có thể đi chéo, để nối thành từ.'], ['💡', 'Bí thì bấm Gợi ý. Số lượt gợi ý có hạn.']], n: 'Tìm đủ 4 từ thì sang bảng mới.' },
    hunt: { s: [['🔍', 'Đọc câu, trong câu có đúng một chỗ sai.'], ['👆', 'Chạm vào chỗ sai đó.'], ['✏️', 'Chọn cách sửa đúng.']], n: 'Tìm nhầm lần đầu không mất khiên. ' + sh },
    train: { s: [['👀', 'Đọc nghĩa của câu ở trên.'], ['🚃', 'Chạm từng toa theo thứ tự các từ trong câu.'], ['🚂', 'Đủ toa thì tàu chạy.']], n: 'Chạm nhầm lần đầu không mất khiên. ' + sh },
    climb: { s: [['❓', 'Đọc câu hỏi và chọn đáp án.'], ['⬆️', 'Đúng thì leo lên một bậc.'], ['⬇️', 'Sai thì tụt một bậc và có lời giải.']], n: 'Lên đủ 10 bậc là tới đỉnh. ' + sh },
    snow: { s: [['👀', 'Đọc nghĩa tiếng Việt, tự nhớ ra ' + word + '.'], ['👆', ZH ? 'Chạm các mảnh để ghép từng chữ Hán, từ trái sang phải. Trong một chữ, mảnh nào trước cũng được.' : 'Chạm các chữ cái theo đúng thứ tự. Trên máy tính có thể gõ phím.'], ['⛄', 'Đúng một từ, người tuyết thêm một phần. Sai thì tan bớt.'], ['💡', 'Bí thì bấm Gợi ý, tính như một lần chạm nhầm.']], e: `Thấy ${eg[0]}, ghép ${eg[1]}`, n: 'Chạm nhầm 3 lần ở một từ thì mất một khiên, từ đó quay lại sau.' },
    cave: { s: [['🔦', 'Từ hiện ra vài giây. Nhìn thật kỹ cách viết.'], ['🌑', 'Đèn tắt. Đọc nghĩa rồi ghép lại đúng từ đó.'], ['⬇️', 'Mỗi tầng nhiều từ hơn: 1, 2, rồi 3 từ một lúc.']], e: `Thấy ${eg[0]}, ghép ${eg[1]}`, n: 'Chạm nhầm 3 lần ở một từ thì mất một khiên.' },
    spy: { s: [['🏷️', 'Đọc manh mối đầu tiên: loại từ và số ' + (ZH ? 'chữ' : 'chữ cái') + '.'], ['🕵️', 'Đoán được thì chạm ngay vào từ đó trong 6 từ nghi vấn.'], ['🔎', 'Chưa đoán được thì mở thêm manh mối: câu ví dụ, nghĩa, cách đọc.']], n: 'Mở càng ít manh mối càng nhiều điểm. ' + sh },
    fish: { s: [['👂', 'Nghe ' + word + ' được đọc lên. Bấm 🔊 để nghe lại.'], ['🎣', 'Chạm con cá mang nghĩa đúng.'], ['⚠️', 'Có cá mồi nhử: nghĩa của từ nghe hoặc nhìn na ná.']], e: ZH ? 'Nghe <b>mǎi</b> (<span class="cn">买</span>, mua), đừng câu nhầm <b>mài</b> (<span class="cn">卖</span>, bán)' : 'Nghe <b>adapt</b> (thích nghi), đừng câu nhầm <b>adopt</b> (nhận nuôi)', n: 'Không nghe được thì bấm 👁 Hiện phiên âm. ' + sh },
    boss: { s: [['📖', 'Hiệp 1: chọn đúng nghĩa hoặc đúng từ.'], ['👂', 'Hiệp 2: nghe từ rồi chọn nghĩa.'], ['✍️', 'Hiệp 3: tự ghép lại từ.'], ['👑', 'Trùm hết máu là thắng. Mỗi trận 12 từ. Thắng đủ mọi từ của chủ đề thì được vương miện.']], n: 'Mỗi lần sai mất một khiên và từ đó quay lại.' },
    lad: { s: [['🧗', 'Mỗi từ bắt đầu ở chân núi.'], ['⬆️', 'Đúng thì lên một bậc, rồi nghỉ 1, 3, 7 hoặc 14 ngày mới leo tiếp.'], ['⬇️', 'Sai thì tụt một bậc.'], ['📅', 'Càng lên cao càng khó: chọn nghĩa, chọn từ, nghe, rồi tự ghép.']], n: 'Trò này không mất khiên. Bậc của từng từ được lưu lại.' }
  });
  Object.keys(GK.guides).forEach(k => { if (k !== 'lad' && !/^(hunt|train|climb)$/.test(k)) GK.guides[k].q = qa; });

  const css = D.createElement('style'); css.textContent = `
.gk-st0{position:relative;height:clamp(150px,27vh,230px);margin-top:8px;overflow:hidden}.gk-man{position:absolute;left:50%;bottom:4px;height:96%;transform:translateX(-50%)}.gk-man [data-p]{opacity:0;transform:translateY(-14px);transition:opacity .35s,transform .35s}.gk-man [data-p].on{opacity:1;transform:none}.gk-cv .gk-man [data-p]{opacity:1}
.gk-wl{display:flex;flex-wrap:wrap;justify-content:center;gap:8px 18px;min-height:50px;margin:4px 12px 0}.gk-wl>span{display:flex;flex-wrap:wrap;justify-content:center;gap:5px;max-width:100%}.gk-wl.k-l>span{flex-wrap:nowrap}.gk-wl i{font-style:normal;font-weight:800;font-size:23px;line-height:1;display:grid;place-items:center;flex:0 1 38px;width:38px;min-width:0;height:48px;border-radius:11px;background:var(--gs);box-shadow:inset 0 0 0 2px var(--gl);color:var(--gt)}.gk-wl i.on{background:#d9f3d0;box-shadow:inset 0 0 0 2px #45a33a;color:#17395c}.gk-wl i.cur{box-shadow:inset 0 0 0 3px var(--gp)}
.gk-wl.k-w i,.gk-wl.k-c i{flex:0 1 auto;width:auto;min-width:58px;padding:0 12px;font-size:19px}.gk-wl.k-z i{flex:0 0 66px;width:66px;height:66px;border-radius:16px}.gk .gk-wl.k-z i.cn{font-size:40px}.gk .gk-wl.k-z i.pt{font-size:21px}.gk-wl em{align-self:center;font-style:normal;font-size:24px}
.gk-ms1{min-height:22px;margin:7px 0 0;text-align:center;font-size:15px;color:#b8322a}[data-theme=dark] .gk-ms1{color:#ffb0a8}.gk-wg .gk-ins{margin:8px 18px 10px}.gk-wg .gk-ops{margin-top:8px}.gk-wg .gk-ops.k-l .gk-w{min-width:50px;min-height:52px;font-size:23px;padding:6px 10px}.gk-wg .gk-ops.k-z .gk-w:not(.gk-hn){min-width:58px;min-height:58px;font-size:31px;padding:4px 10px}.gk .gk-w.gk-hn{font:800 16px/1.2 var(--font);background:#ffe9a8;box-shadow:inset 0 0 0 2px #e8a020;color:#4a3400}.gk-ops.one{justify-items:center}.gk-ops.one>*{width:min(100%,340px)}
.gk-dk{position:relative;min-height:clamp(170px,30vh,250px);margin:12px 14px 6px;border-radius:28px;background:#101b30;color:#fff;display:grid;align-content:center;justify-items:center;gap:10px;padding:18px 16px 24px;overflow:hidden;text-align:center;transition:background .3s}.gk-dk img{width:84px}.gk-dk p{margin:0;font:800 20px/1.35 var(--font)}.gk-dk.lit{background:radial-gradient(circle at 50% 42%,#fff6d4 0 42%,#ffe39a 66%,#7a6a45 100%);color:#2b2410}.gk-dk.lit b{display:block;font:800 29px/1.2 var(--serif);overflow-wrap:anywhere}.gk .gk-dk.lit b.cn{font:400 42px/1.2 var(--kai,KaiTi,STKaiti,serif)}.gk-dk.lit small{font-size:16px;font-weight:700}.gk-tb{position:absolute;left:0;bottom:0;height:9px;width:100%;background:#d8443c;transform-origin:0 50%;animation:gktb var(--s) linear forwards}
.gk-cf{display:grid;gap:9px;margin:14px 14px 10px}.gk-cf div{display:flex;gap:12px;align-items:flex-start;background:var(--gs);border-radius:18px;padding:11px 14px;box-shadow:0 3px 0 var(--gl)}.gk-cf .nw{animation:gkin .25s}.gk-cf i{font-style:normal;font-size:22px;line-height:1.3}.gk-cf p{margin:0;font-size:17px;line-height:1.45;min-width:0}.gk-cf small{display:block;font-size:14px;color:var(--gm)}.gk .gk-cf .cn{font-size:23px}.gk-mo{margin:0 14px}.gk-mo[hidden]{display:none}.gk-ops.two{grid-template-columns:1fr 1fr}.gk-ops.two .gk-op{text-align:center;padding:9px 8px;overflow-wrap:anywhere}.gk-op small{display:block;font:600 14px/1.3 var(--font);color:var(--gm)}.gk-op.ok small,.gk-op.no small{color:#46617d}
.gk-hear{min-height:48px;border:0;border-radius:99px;padding:8px 18px;background:var(--gp);color:#fff!important;font-weight:800;font-size:17px;cursor:pointer}.gk-hear.s{background:var(--gs);color:var(--gt)!important;box-shadow:inset 0 0 0 2px var(--gl);font-size:15px;padding:6px 14px;min-height:42px}.gk-q .gk-hear{margin:3px 4px}
.gk-ice0{display:flex;align-items:flex-end;gap:6px;padding:14px 14px 0;min-height:104px}.gk-ice0>img{width:86px;flex:none}.gk-ice0>svg{width:78px;flex:none;margin:0 0 8px -26px}.gk-hr{display:flex;flex-wrap:wrap;gap:8px;flex:1;justify-content:center;padding-bottom:10px}
.gk-sea{flex:1;display:grid;grid-template-columns:1fr 1fr;align-content:space-evenly;gap:16px 12px;padding:26px 14px 24px;background:linear-gradient(#5fa8d8,#2f78b4);border-top:12px solid #fff;margin-top:4px;min-height:300px;overflow:hidden}[data-theme=dark] .gk-sea{background:linear-gradient(#2a628f,#143f64);border-color:#b9cfe4}
.gk-fi{position:relative;min-height:84px;margin-right:22px;padding:10px 14px 10px 30px;border:0;border-radius:50px 42px 42px 50px;background:var(--fc);color:#17395c!important;font-weight:800;font-size:15.5px;line-height:1.25;cursor:pointer;animation:gksw 5s ease-in-out infinite;animation-delay:var(--d)}.gk-fi:before{content:"";position:absolute;left:13px;top:26px;width:11px;height:11px;border-radius:50%;background:radial-gradient(circle at 40% 50%,#17395c 0 3px,#fff 3.6px)}.gk-fi:after{content:"";position:absolute;right:-20px;top:50%;width:28px;height:44px;margin-top:-22px;background:var(--fc);clip-path:polygon(0 50%,100% 0,78% 50%,100% 100%)}.gk-fi span{display:-webkit-box;-webkit-line-clamp:4;-webkit-box-orient:vertical;overflow:hidden}.f0{--fc:#ffc3a6}.f1{--fc:#ffe08a}.f2{--fc:#b5e6cc}.f3{--fc:#d9cdf5}.f4{--fc:#ffd0e0}.f4:last-child{grid-column:1/3;justify-self:center;width:calc(50% - 6px)}.gk-fi.ok{--fc:#c9f2ba;outline:4px solid #2f8a45}.gk-fi.no{--fc:#ffb3aa;outline:4px solid #d8443c}
.gk-ar0{position:relative;height:clamp(150px,27vh,220px);margin-top:8px;overflow:hidden}.gk-ye{position:absolute;right:6%;bottom:0;height:78%}.gk-ye svg{height:100%;display:block}.gk-hr0{position:absolute;left:8%;bottom:2%;height:52%}.gk-hp{position:absolute;left:12px;right:12px;top:8px;z-index:2;display:flex;align-items:center;gap:10px;background:var(--gs);border-radius:99px;padding:6px 14px;font-size:15px}.gk-hp span{flex:1;height:13px;border-radius:9px;background:var(--gl);overflow:hidden}.gk-hp i{display:block;height:100%;background:#d8443c;border-radius:9px;transition:width .3s}.gk-hp em{font-style:normal;font-weight:800}.jo{animation:gksh .45s}
.gk-wl:empty,.gk-ms1:empty,#gkN:empty{display:none!important}.gk-rd{margin:12px 0 0;text-align:center;font:800 17px/1.3 var(--serif)}
.gk-ld{display:grid;grid-template-columns:repeat(6,1fr);align-items:end;gap:5px;margin:14px 14px 0;min-height:164px}.gk-ld div{display:grid;justify-items:center;gap:3px}.gk-ld b{display:grid;place-items:center;width:100%;border-radius:10px 10px 4px 4px;background:var(--gs);box-shadow:inset 0 0 0 2px var(--gl);font-size:15px}.gk-ld .on b{background:#ffe9a8;box-shadow:inset 0 0 0 2.5px #e8a020;color:#17395c}.gk-ld img{width:44px}.gk-ld small{font-size:13px;color:var(--gm);white-space:nowrap}
.gk-wd{display:flex;gap:12px;align-items:center}.gk-wd .gk-ib{background:var(--gb)}.gk-wd b{font-size:21px}.gk .gk-wd b.cn{font-size:32px}.gk-wd i{font-style:normal;color:var(--gm);font-size:15px}.gk-tip{background:#fff3cf;color:#4a3400;border-radius:14px;padding:8px 13px;font-size:15.5px!important}.gk .gk-tip .cn{font-size:22px}.gk .gk-pn .gk-vi .cn{font-size:20px}.gk-qs[hidden]{display:none}
@keyframes gktb{to{transform:scaleX(0)}}@keyframes gksw{50%{transform:translate(7px,-6px)}}
@media(max-width:380px){.gk-wg .gk-ps{gap:5px}.gk-wg .gk-ps span{padding:8px 9px;font-size:15px}.gk-wl i{font-size:19px;height:42px}.gk-wl{gap:8px 12px}.gk-wl>span{gap:3px}.gk-fi{font-size:14.5px}.gk-ice0>svg{display:none}}`; D.head.appendChild(css);
})();
