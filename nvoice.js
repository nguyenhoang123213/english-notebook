'use strict';
/* nvoice.js (v116): giọng đọc tự nhiên (Azure) cho cả web tiếng Anh và tiếng Trung. Nạp TRƯỚC App.js / zh.js.
   Mọi chỗ trong web đều đọc bằng speechSynthesis.speak(...). File này đứng giữa: có mã bí mật và máy chủ có key thì phát giọng Azure,
   lỗi / mất mạng / hết lượt thì trả câu đó về giọng của máy. Câu đã nghe được lưu trên máy, nghe lại không tốn lượt.
   u.nvWho = 'M' | 'F': chỉ định giọng nam / nữ (hội thoại, bài nghe hai người). */
(function () {
  if (!('speechSynthesis' in window) || !window.SpeechSynthesisUtterance) return;
  const SS = window.speechSynthesis, nSpeak = SS.speak.bind(SS), nCancel = SS.cancel.bind(SS), CK = 'hocdi-tts', LS = 'nv.v1';
  const V = {
    en: [['en-US-AvaNeural', 'Ava · nữ, giọng Mỹ', 'F'], ['en-US-AndrewNeural', 'Andrew · nam, giọng Mỹ', 'M'], ['en-US-JennyNeural', 'Jenny · nữ, giọng Mỹ', 'F'], ['en-GB-SoniaNeural', 'Sonia · nữ, giọng Anh', 'F'], ['en-GB-RyanNeural', 'Ryan · nam, giọng Anh', 'M']],
    zh: [['zh-CN-XiaoxiaoNeural', 'Xiaoxiao 晓晓 · nữ', 'F'], ['zh-CN-XiaoyiNeural', 'Xiaoyi 晓伊 · nữ', 'F'], ['zh-CN-YunxiNeural', 'Yunxi 云希 · nam', 'M'], ['zh-CN-YunyangNeural', 'Yunyang 云扬 · nam', 'M']]
  };
  const rd = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } };
  const cfg = Object.assign({ on: true, en: V.en[0][0], zh: V.zh[0][0] }, rd(LS, {})), save = () => { try { localStorage.setItem(LS, JSON.stringify(cfg)); } catch (e) { } };
  const pass = () => (window.ACC && ACC.has() ? JSON.stringify(ACC.headers()) : '');
  /* st: '' chưa biết, 'on' chạy được, còn lại là mã lỗi; until: tạm nghỉ đến lúc nào */
  let st = '', until = 0, badPass = '';
  const blocked = () => (st === 'badpass' && badPass === pass()) || (st && st !== 'on' && st !== 'badpass' && Date.now() < until);
  const ready = () => !!(cfg.on && pass() && !blocked());
  const fail = code => { if (/^nosess$/.test(code)) code = 'badpass'; st = code; if (code === 'badpass') badPass = pass(); until = Date.now() + ({ busy: 2e4, net: 8e3, azure: 3e4 }[code] || 6e5); paint(); };
  const langOf = u => { const l = (u.lang || (u.voice && u.voice.lang) || '').toLowerCase(); return /^(zh|cmn)/.test(l) ? 'zh' : /^en/.test(l) ? 'en' : ''; };
  const voiceOf = (l, who) => { const cur = V[l].find(v => v[0] === cfg[l]) || V[l][0]; if (!who || cur[2] === who) return cur[0]; return (V[l].find(v => v[2] === who && v[0].slice(0, 5) === cur[0].slice(0, 5)) || V[l].find(v => v[2] === who))[0]; };
  const hash = s => { let h = 5381, g = 52711; for (let i = 0; i < s.length; i++) { const c = s.charCodeAt(i); h = (h * 33) ^ c; g = (g * 31) ^ c; } return (h >>> 0).toString(36) + (g >>> 0).toString(36) + s.length; };
  const post = async (body, ms) => {
    const ac = new AbortController(), tm = setTimeout(() => ac.abort(), ms);
    try {
      const r = await fetch('/api/tts', { method: 'POST', signal: ac.signal, headers: Object.assign({ 'content-type': 'application/json' }, ACC.headers()), body: JSON.stringify(body) });
      if (r.ok) return body.check ? r.json() : await r.blob();
      const j = await r.json().catch(() => ({})); throw Object.assign(new Error('tts'), { code: j.code || (r.status === 404 ? 'nokey' : 'azure') });
    } catch (e) { throw e.code && typeof e.code === 'string' ? e : Object.assign(new Error('net'), { code: 'net' }); } finally { clearTimeout(tm); }
  };
  /* lấy âm thanh: kho trên máy → máy chủ */
  const wait = new Map();
  function sound(l, voice, text) {
    const url = '/__tts/' + hash(voice + '|' + text); if (wait.has(url)) return wait.get(url);
    const p = (async () => {
      let c = null; try { c = await caches.open(CK); const m = await c.match(url); if (m) return await m.blob(); } catch (e) { }
      if (blocked()) throw Object.assign(new Error('off'), { code: '' });
      const b = await post({ lang: l, voice, text }, 9000); if (st !== 'on') { st = 'on'; paint(); }
      if (c) { try { await c.put(url, new Response(b, { headers: { 'content-type': 'audio/mpeg' } })); if (Math.random() < .04) { const ks = await c.keys(); if (ks.length > 2500) await Promise.all(ks.slice(0, 600).map(k => c.delete(k))); } } catch (e) { } }
      return b;
    })();
    wait.set(url, p); const off = () => wait.delete(url); p.then(off, off); return p;
  }
  /* iPhone chỉ cho phát tiếng sau khi người dùng chạm: mở khóa một thẻ audio duy nhất ở lần chạm đầu, rồi dùng lại thẻ đó */
  const au = new Audio(); au.preload = 'auto'; let open = false;
  const MUTE = 'data:audio/wav;base64,UklGRiwAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQgAAAAAAAAAAAAAAA==';
  const unlock = () => { if (open || !ready() || cur) return; au.src = MUTE; const p = au.play(); if (p) p.then(() => { open = true; }, () => { }); };
  ['touchend', 'click', 'keydown'].forEach(t => document.addEventListener(t, unlock, true));

  const parts = t => { if (t.length <= 900) return [t]; const o = []; (t.match(/[^.!?。！？\n]+[.!?。！？\n]*/g) || [t]).forEach(x => { while (x.length > 900) { o.push(x.slice(0, 900)); x = x.slice(900); } if (o.length && o[o.length - 1].length + x.length <= 900) o[o.length - 1] += x; else o.push(x); }); return o.filter(x => x.trim()); };
  const fire = (u, t) => { let e; try { e = new Event(t); } catch (x) { return; } try { u.dispatchEvent(e); } catch (x) { } };
  let Q = [], cur = null, gen = 0;
  const job = u => { const l = langOf(u), voice = voiceOf(l, u.nvWho); return { u, l, voice, ps: parts(String(u.text).trim()) }; };
  const play = (b, rate, my) => new Promise((ok, no) => {
    const url = URL.createObjectURL(b), done = f => () => { au.onended = au.onerror = null; URL.revokeObjectURL(url); f(); };
    stopCur = done(ok); au.onended = done(ok); au.onerror = done(no); au.src = url; au.defaultPlaybackRate = au.playbackRate = rate; try { au.preservesPitch = true; } catch (e) { }
    const p = au.play(); if (p) p.then(() => { open = true; }, () => { if (my === gen) done(no)(); });
  });
  let stopCur = null;
  function native(u, my) { return new Promise(ok => { const f = () => ok(); u.addEventListener('end', f, { once: true }); u.addEventListener('error', f, { once: true }); setTimeout(() => { if (my === gen) nSpeak(u); else ok(); }, 0); }); }
  async function run() {
    if (cur) return; const my = gen;
    while (Q.length && my === gen) {
      const j = cur = Q.shift(), u = j.u; j.started = false; j.nat = !j.l || !ready();
      if (!j.nat) {
        try {
          for (let i = 0; i < j.ps.length; i++) {
            const nx = j.ps[i + 1] ? [j.l, j.voice, j.ps[i + 1]] : Q[0] && Q[0].l ? [Q[0].l, Q[0].voice, Q[0].ps[0]] : null;
            const b = await sound(j.l, j.voice, j.ps[i]); if (my !== gen) return; if (nx) sound(...nx).catch(() => { });
            if (!j.started) { j.started = true; fire(u, 'start'); }
            await play(b, Math.max(.5, Math.min(2, u.rate || 1)), my); if (my !== gen) return;
          }
          cur = null; fire(u, 'end'); continue;
        } catch (e) { if (my !== gen) return; if (e && e.code) fail(e.code); if (j.started) { cur = null; fire(u, 'end'); continue; } }
      }
      j.nat = true; await native(u, my); if (my !== gen) return; cur = null;
    }
  }
  SS.speak = u => { if (!cur && !Q.length && (!ready() || !langOf(u) || !String(u.text).trim())) return nSpeak(u); Q.push(job(u)); run(); };
  SS.cancel = () => {
    const c = cur, q = Q; gen++; Q = []; cur = null; nCancel(); if (stopCur) { const f = stopCur; stopCur = null; f(); } try { au.pause(); } catch (e) { }
    const left = q.map(x => x.u); if (c && !c.nat) left.unshift(c.u); if (left.length) setTimeout(() => left.forEach(u => fire(u, 'error')), 0);
  };

  /* ---------- ô cài đặt ---------- */
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const msg = () => !cfg.on ? 'Đang tắt, web dùng giọng của máy.' : !pass() ? 'Máy này chưa có mã. Vào Trang cá nhân để nhập mã đồng bộ rồi dùng.' : {
    on: '✔ Đang dùng giọng tự nhiên. Câu đã nghe được lưu lại, nghe lại không tốn lượt.', badpass: 'Mã trên máy này chưa đúng. Vào Trang cá nhân để nhập lại mã đồng bộ.', nokey: 'Máy chủ chưa có key Azure, web đang dùng giọng của máy.', badkey: 'Key hoặc vùng (region) của Azure chưa đúng, web đang dùng giọng của máy.',
    quota: 'Azure từ chối: hết lượt miễn phí tháng này hoặc key không có quyền. Web đang dùng giọng của máy.', busy: 'Nghe hơi nhanh so với giới hạn mỗi phút của gói miễn phí. Web tạm dùng giọng của máy.', net: 'Không có mạng, web tạm dùng giọng của máy.', azure: 'Azure đang lỗi, web tạm dùng giọng của máy.' }[st] || 'Đang kiểm tra…';
  let asked = false; const check = () => { if (asked || !cfg.on || !pass()) return; asked = true; post({ check: 1 }, 9000).then(() => { if (st !== 'on') { st = 'on'; until = 0; paint(); } }, e => { asked = false; fail(e.code); }); };
  const inner = l => `<label class="nv-on"><input type="checkbox" data-nv="on" ${cfg.on ? 'checked' : ''}> <b>Giọng tự nhiên (AI)</b></label>${cfg.on ? `<select data-nv="${l}" aria-label="Chọn giọng tự nhiên">${V[l].map(v => `<option value="${v[0]}" ${v[0] === cfg[l] ? 'selected' : ''}>${esc(v[1])}</option>`).join('')}</select>` : ''}<p class="nv-m">${msg()}</p>`;
  function paint() { document.querySelectorAll('.nv-box').forEach(b => { b.innerHTML = inner(b.dataset.l); }); }
  const css = document.createElement('style'); css.textContent = '.nv-box{margin:0 0 12px}.nv-box .nv-on{display:flex;align-items:center;gap:8px}.nv-box select{width:100%;max-width:340px;margin:8px 0 0}.nv-box .nv-m{margin:6px 0 0;font-size:13px;line-height:1.5;opacity:.8}'; document.head.appendChild(css);
  document.addEventListener('change', e => { const k = e.target.dataset && e.target.dataset.nv; if (!k) return; e.stopPropagation(); if (k === 'on') cfg.on = e.target.checked; else cfg[k] = e.target.value; save(); if (k === 'on' && cfg.on) { st = ''; until = 0; asked = false; } paint(); check(); }, true);
  window.NV = { ready, box: l => { setTimeout(check, 0); return `<div class="nv-box" data-l="${l}">${inner(l)}</div>`; }, state: () => st };
  setTimeout(check, 1500);
})();
