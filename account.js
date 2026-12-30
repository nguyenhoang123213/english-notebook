'use strict';
/* account.js (v132): tài khoản học trên web (tạo, đăng nhập, đăng xuất, đổi mật khẩu). Dùng chung cho 3 trang, nạp TRƯỚC ai.js.
   Đăng nhập một lần thì đồng bộ, Trợ lý AI và giọng đọc đều dùng được. Máy đang dùng mã bí mật vẫn chạy như cũ.
   Khóa trên máy: sync.tok = { t: phiên, n: tên, o: 1 nếu là tài khoản chủ }; sync.gen đổi khi dữ liệu trên máy bị thay cả khối (đăng xuất). */
(function () {
  const D = document, L = localStorage, TK = 'sync.tok', APPS = { en: ['len-trinh.v3', 'english.html', 'Tiếng Anh'], zh: ['zh.v1', 'chinese.html', 'Tiếng Trung'] };
  const rd = (k, d) => { try { return JSON.parse(L.getItem(k)) || d; } catch (e) { return d; } }, H = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const sl = ms => new Promise(r => setTimeout(r, ms));
  /* v134: phần đăng nhập TẠM ẨN theo ý người dùng, đổi ON thành true để hiện lại. Hai máy đồng bộ bằng một mã dùng chung.
     sync.bad = mã mà máy chủ đã báo sai: coi như chưa có mã, không gửi lại nữa cho đến khi nhập mã khác. */
  const ON = false;
  const tok = () => rd(TK, null), kept = () => rd('sync.pass', '') || rd('ai.v1', {}).pass || '', pass = () => { const p = kept(); return p && p === rd('sync.bad', '') ? '' : p; };
  /* đầu thư gửi máy chủ: có phiên thì dùng phiên, không thì dùng mã bí mật */
  const headers = () => { const t = tok(); return t && t.t ? { 'x-session': t.t } : { 'x-passcode': pass() }; };
  const A = window.ACC = { headers, has: () => !!(tok() || pass()), name: () => (tok() || {}).n || '', open, logout, signedOut: false, ui: () => ON || !!tok(), pass, stale: () => !!kept() && !pass(), wrong: p => L.setItem('sync.bad', JSON.stringify(p)), setPass: v => { L.setItem('sync.pass', JSON.stringify(v)); L.removeItem('sync.bad'); } };
  async function api(body, hd) {
    let r, j = {}; try { r = await fetch('/api/account', { method: 'POST', headers: Object.assign({ 'content-type': 'application/json' }, hd || {}), body: JSON.stringify(body) }); } catch (e) { throw Object.assign(new Error('Không kết nối được máy chủ. Hãy kiểm tra mạng.'), { code: 'net' }); }
    try { j = await r.json(); } catch (e) { }
    if (!r.ok) throw Object.assign(new Error(j.error || (r.status === 404 ? 'Máy chủ chưa có phần tài khoản.' : 'Lỗi ' + r.status)), { code: j.code || String(r.status), owner: j.owner });
    return j;
  }

  /* ---------- dữ liệu trên máy ---------- */
  const MAPS = { zh: ['res', 'hw', 'mp', 'match', 'wr', 'rd', 'enb', 'me'], en: ['me', 'enb', 'artRead', 'journal', 'dict', 'placed', 'lcRes', 'ltRes', 'spRes', 'writingSubs', 'wDraft', 'shadow', 'ipath', 'iskill', 'rd'] };
  function used(app) { const s = rd(APPS[app][0], null); if (!s) return false; if (Object.keys(s.day || {}).length || Object.keys(s.gmRes || {}).length || MAPS[app].some(m => Object.keys(s[m] || {}).length)) return true; return app === 'zh' ? Object.keys(s.cards || {}).some(k => s.cards[k].b > 0) : (s.noted || []).length > 0 || (s.topics || []).some(t => (t.words || []).some(w => w.srs && w.srs.r && w.srs.r.b > 0)); }
  /* gửi hết phần chưa gửi. Trang đang mở thì gửi thẳng, web kia thì mở ngầm một khung ẩn để gửi. */
  async function flush(app) {
    if (window.SYNC && SYNC.app === app) return SYNC.flush();
    if (!used(app)) return true; /* luôn mở ngầm để gửi: phần vừa học có thể chưa kịp đánh dấu */
    const f = D.createElement('iframe'); f.style.cssText = 'position:fixed;left:-9999px;width:400px;height:600px;border:0'; f.setAttribute('aria-hidden', 'true'); f.tabIndex = -1; f.src = APPS[app][1] + '?flush'; D.body.appendChild(f);
    try { for (let i = 0; i < 100; i++) { await sl(200); const w = f.contentWindow; if (w && w.SYNC && w.SYNC.flush) return await w.SYNC.flush(); } return false; } catch (e) { return false; } finally { f.remove(); }
  }
  /* bỏ tiến độ khỏi máy, giữ nội dung bài học và cài đặt */
  function strip(app) {
    const K = APPS[app][0], s = rd(K, null); if (!s) return;
    MAPS[app].concat('gmRes', 'day', 'log').forEach(m => { if (s[m]) s[m] = {}; });
    if (app === 'zh') s.cards = {}; else { s.noted = []; (s.topics || []).forEach(t => { (t.words || []).forEach(w => { w.srs = {}; }); (t.sentences || []).forEach(q => { delete q.srs; }); }); }
    L.setItem(K, JSON.stringify(s));
  }
  function wipe() {
    ['en', 'zh'].forEach(strip);
    ['sync.en', 'sync.zh', 'sync.dev', 'sync.tok', 'sync.pass', 'sync.bad', 'keep.en', 'keep.zh', 'zh.resume', 'hocdi.resume.v1', 'zoo.sum.en', 'zoo.sum.zh', 'eco.me', 'vx.v1', 'gm.read', 'gp.last', 'talk.v1', 'chat.v1'].forEach(k => L.removeItem(k));
    const a = rd('ai.v1', null); if (a) { a.pass = ''; L.setItem('ai.v1', JSON.stringify(a)); }
    L.setItem('sync.gen', String(Date.now()));
  }
  /* dữ liệu đã thay cả khối: khóa ghi rồi tải lại, để trang đang mở không ghi đè dữ liệu cũ lên */
  function reload(home) { A.signedOut = true; Storage.prototype.setItem = function () { }; if (home) location.replace(location.pathname); else location.reload(); }
  addEventListener('storage', e => { if (e.key === 'sync.gen' && e.newValue) reload(true); });

  async function clear(say) {
    for (const a of ['en', 'zh']) { say('Đang gửi nốt phần ' + APPS[a][2] + '…'); if (!await flush(a)) return a; }
    return '';
  }
  async function logout(el) {
    const say = m => { if (el) el.textContent = m; }; const t = tok(), miss = await clear(say);
    if (miss && !confirm('Phần ' + APPS[miss][2] + ' chưa gửi hết lên tài khoản. Đăng xuất bây giờ thì phần chưa gửi sẽ mất.\n\nVẫn đăng xuất?')) { say('Chưa đăng xuất. Hãy kiểm tra mạng rồi thử lại.'); return false; }
    say('Đang đăng xuất…'); if (t) { try { await api({ do: 'logout' }, { 'x-session': t.t }); } catch (e) { } }
    wipe(); reload(true); return true;
  }
  async function entered(j, say) {
    /* máy đang giữ dữ liệu của kho khác (tài khoản khác, hoặc mã bí mật chung) thì gửi nốt rồi dọn máy, không trộn hai người vào nhau */
    const old = tok(), had = old ? (old.o ? '#' : old.n) : ['en', 'zh'].some(a => { const s = rd('sync.' + a, null); return s && s.rev >= 0; }) ? '#' : '', now = j.own ? '#' : j.name;
    if (had && had !== now) {
      const miss = await clear(say); if (miss && !confirm('Máy này còn phần ' + APPS[miss][2] + ' của người học trước chưa gửi lên. Đăng nhập bây giờ thì phần đó sẽ mất.\n\nVẫn tiếp tục?')) { try { await api({ do: 'logout' }, { 'x-session': j.token }); } catch (e) { } throw new Error('Chưa đăng nhập. Hãy kiểm tra mạng rồi thử lại.'); }
      wipe();
    }
    L.setItem(TK, JSON.stringify({ t: j.token, n: j.name, o: j.own ? 1 : 0 })); L.removeItem('sync.pass');
    if (had && had !== now) return reload(true);
    ['en', 'zh'].forEach(a => { const s = rd('sync.' + a, null); if (s && s.off) { s.off = 0; s.rev = -1; L.setItem('sync.' + a, JSON.stringify(s)); } });
    if (window.SYNC) SYNC.signedIn();
    say('Xong');
  }

  /* ---------- bảng tài khoản ---------- */
  let tab = '', last = null;
  A.MAPS = MAPS;
  const F = (n, lb, type, ac, x) => `<label>${lb}<input name="${n}" type="${type}" autocomplete="${ac}" ${x || ''}></label>`;
  const NM = () => F('name', 'Tên đăng nhập', 'text', 'username', 'autocapitalize="none" autocorrect="off" spellcheck="false" maxlength="20" required');
  function body() {
    const n = A.name(), st = window.SYNC ? SYNC.text() : '';
    if (n && tab === 'pw') return `<h2>Đổi mật khẩu</h2><form data-f="passwd"><input type="text" name="u" value="${H(n)}" autocomplete="username" hidden>${F('old', 'Mật khẩu đang dùng', 'password', 'current-password', 'required')}${F('pass', 'Mật khẩu mới (ít nhất 8 ký tự)', 'password', 'new-password', 'minlength="8" required')}<p class="ac-m" role="status"></p><button class="ac-b p">Đổi mật khẩu</button></form><p class="ac-s">Đổi xong, các máy khác sẽ phải đăng nhập lại.</p><button type="button" class="ac-l" data-ac="tab" data-t="">Quay lại</button>`;
    if (n && !/^(in|re)$/.test(tab)) return `<h2>👤 ${H(n)}</h2><p class="ac-s">${H(st || 'Đã đăng nhập trên máy này.')}</p><p class="ac-m" role="status"></p><button type="button" class="ac-b" data-ac="tab" data-t="pw">Đổi mật khẩu</button><button type="button" class="ac-b" data-ac="out">Đăng xuất</button><p class="ac-s">Đăng xuất sẽ gửi nốt tiến độ lên tài khoản rồi xóa tiến độ khỏi máy này. Đăng nhập lại là có đủ.</p>`;
    const T = [['in', 'Đăng nhập'], ['up', 'Tạo tài khoản']], t = tab || 'in', cd = pass();
    const head = `<h2>👤 Tài khoản học</h2><div class="ac-t">${T.map(x => `<button type="button" data-ac="tab" data-t="${x[0]}" aria-pressed="${t === x[0]}">${x[1]}</button>`).join('')}</div>`, code = F('code', 'Mã bí mật của web', 'password', 'off', 'required' + (cd ? ' data-have="1"' : ''));
    if (t === 're') return `<h2>Đặt lại mật khẩu</h2><form data-f="reset">${NM()}${code}${F('pass', 'Mật khẩu mới (ít nhất 8 ký tự)', 'password', 'new-password', 'minlength="8" required')}<p class="ac-m" role="status"></p><button class="ac-b p">Đặt lại và đăng nhập</button></form><button type="button" class="ac-l" data-ac="tab" data-t="in">Quay lại đăng nhập</button>`;
    if (t === 'up') return head + `<p class="ac-s">Tạo một lần, rồi đăng nhập cùng tài khoản đó trên điện thoại và máy tính.</p><form data-f="register">${NM()}${F('pass', 'Mật khẩu (ít nhất 8 ký tự)', 'password', 'new-password', 'minlength="8" required')}${cd ? '' : code}<p class="ac-m" role="status"></p><button class="ac-b p">Tạo tài khoản</button></form><p class="ac-s">${cd ? 'Máy này đã có mã bí mật nên không cần nhập lại.' : 'Mã bí mật là mã bạn đang dùng cho Trợ lý AI. Chỉ cần khi tạo tài khoản, để người lạ không tự tạo được.'}</p>`;
    return head + `<form data-f="login">${NM()}${F('pass', 'Mật khẩu', 'password', 'current-password', 'required')}<p class="ac-m" role="status"></p><button class="ac-b p">Đăng nhập</button></form><button type="button" class="ac-l" data-ac="tab" data-t="re">Quên mật khẩu?</button>`;
  }
  function draw() { const c = D.querySelector('#acc .ac-c'); if (!c) return; c.innerHTML = '<button type="button" class="ac-x" data-ac="x" aria-label="Đóng">✕</button>' + body(); const i = c.querySelector('input:not([hidden])') || c.querySelector('.ac-b'); if (i) i.focus({ preventScroll: true }); }
  function open(t) { if (!A.ui()) return; shut(); tab = typeof t === 'string' ? t : ''; last = D.activeElement; const e = D.createElement('div'); e.id = 'acc'; e.setAttribute('role', 'dialog'); e.setAttribute('aria-modal', 'true'); e.setAttribute('aria-label', 'Tài khoản học'); e.innerHTML = '<div class="ac-c"></div>'; D.body.appendChild(e); draw(); }
  let busy = false;
  function shut() { const e = D.getElementById('acc'); if (!e || busy) return; e.remove(); if (last && last.isConnected) last.focus({ preventScroll: true }); }
  A.shut = shut;
  D.addEventListener('click', async e => {
    if (e.target.id === 'acc') return shut();
    const b = e.target.closest && e.target.closest('[data-ac]'); if (!b || busy) return; const a = b.dataset.ac;
    if (a === 'open') open(b.dataset.t || ''); else if (a === 'x') shut(); else if (a === 'tab') { tab = b.dataset.t; draw(); }
    else if (a === 'out') { if (!confirm('Đăng xuất khỏi máy này?\n\nTiến độ vẫn còn trên tài khoản.')) return; busy = true; b.disabled = true; try { await logout(D.querySelector('#acc .ac-m')); } finally { busy = false; b.disabled = false; } }
  });
  D.addEventListener('keydown', e => {
    const o = D.getElementById('acc'); if (!o) return; if (e.key === 'Escape') { e.stopPropagation(); return shut(); }
    if (e.key === 'Tab') { const L2 = [...o.querySelectorAll('button,input:not([hidden])')].filter(x => !x.disabled), i = L2.indexOf(D.activeElement); if (e.shiftKey ? i <= 0 : i === L2.length - 1) { e.preventDefault(); L2[e.shiftKey ? L2.length - 1 : 0].focus(); } }
    e.stopPropagation(); /* phím 1, 2, 3, 4 không lọt xuống trang học phía sau */
  }, true);
  D.addEventListener('submit', async e => {
    const f = e.target; if (!f.dataset || !f.dataset.f || !f.closest('#acc')) return; e.preventDefault(); if (busy) return;
    const v = Object.fromEntries(new FormData(f)), m = f.querySelector('.ac-m'), b = f.querySelector('.ac-b'), say = (x, bad) => { m.textContent = x; m.classList.toggle('bad', !!bad); };
    const req = { do: f.dataset.f, name: v.name, pass: v.pass, old: v.old, code: String(v.code || '').trim() || pass() }, me = tok();
    if (req.do === 'login') delete req.code; busy = true; b.disabled = true; say('Đang kiểm tra…');
    try {
      let j; try { j = await api(req, req.do === 'passwd' && me ? { 'x-session': me.t } : null); }
      catch (x) { if (x.code !== 'more' || !confirm('Web này đã có tài khoản “' + x.owner + '”.\n\nNếu bạn muốn hai máy học chung thì bấm Hủy rồi đăng nhập “' + x.owner + '”.\nChỉ bấm OK nếu đây là NGƯỜI KHÁC học, tiến độ sẽ để riêng.')) throw x; j = await api(Object.assign(req, { more: 1 })); }
      await entered(j, say); busy = false; tab = ''; if (A.signedOut) return; draw(); const k = D.querySelector('#acc .ac-m'); if (k) k.textContent = req.do === 'passwd' ? 'Đã đổi mật khẩu.' : 'Đăng nhập xong. Từ giờ tiến độ tự đồng bộ.';
      if (window.onACC) onACC();
    } catch (x) {
      say(x.message, true);
      /* v133: mã bí mật lưu sẵn trên máy đã cũ: hiện ô để nhập mã đúng, giữ nguyên tên và mật khẩu vừa gõ */
      if (x.code === 'badpass') {
        if (!f.elements.code) { m.insertAdjacentHTML('beforebegin', F('code', 'Mã bí mật của web', 'password', 'off', 'required')); const n = f.nextElementSibling; if (n) n.textContent = 'Mã bí mật là giá trị APP_PASSCODE bạn đặt trong Vercel.'; say('Mã bí mật lưu trên máy này đã cũ. Hãy nhập mã đang dùng rồi bấm lại.', true); }
        f.elements.code.focus();
      }
    } finally { busy = false; b.disabled = false; }
  });

  const css = D.createElement('style');
  css.textContent = `#acc{position:fixed;inset:0;z-index:2147483000;display:grid;place-items:center;padding:14px;background:rgba(10,25,45,.55);overflow:auto}
.ac-c{position:relative;box-sizing:border-box;width:100%;max-width:420px;padding:22px 20px;border-radius:26px;background:var(--surface,var(--card,#fff));color:var(--text,var(--ink,#17324d));max-height:calc(100dvh - 28px);overflow:auto;font-size:16px}
.ac-c h2{margin:0 48px 12px 0;font-size:23px;line-height:1.25;overflow-wrap:anywhere}.ac-x{position:absolute;right:14px;top:14px;width:44px;height:44px;border:0;border-radius:50%;background:rgba(127,150,175,.22);color:inherit;font:700 16px/1 system-ui;cursor:pointer}
.ac-c form{display:grid;gap:12px;margin:0}.ac-c label{display:grid;gap:5px;font-weight:700;font-size:15px}.ac-c input:not([hidden]){box-sizing:border-box;width:100%;min-height:48px;padding:10px 14px;border-radius:14px;border:1.5px solid rgba(127,150,175,.6);background:transparent;color:inherit;font:500 16px/1.3 inherit;font-family:inherit}
.ac-t{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin:0 0 14px}.ac-t button,.ac-b{min-height:48px;padding:10px 14px;border-radius:16px;border:1.5px solid rgba(127,150,175,.45);background:transparent;color:inherit;font:700 16px/1.2 inherit;font-family:inherit;cursor:pointer}.ac-b{display:block;width:100%;margin:10px 0 0}
.ac-t [aria-pressed=true],.ac-b.p{background:#1f5f96;border-color:#1f5f96;color:#fff}.ac-b:disabled{opacity:.6;cursor:default}.ac-l{display:block;margin:8px auto 0;min-height:44px;padding:8px 14px;border:0;background:none;color:inherit;font:700 15px/1.2 inherit;font-family:inherit;text-decoration:underline;cursor:pointer}
.ac-s{margin:8px 0 10px;font-size:15px;line-height:1.5;opacity:.85}.ac-m{margin:0;font-size:15px;font-weight:700;line-height:1.4}.ac-m:empty{display:none}.ac-m.bad{color:#b3261e}[data-theme=dark] .ac-m.bad{color:#ff9d92}`;
  D.head.appendChild(css);
})();
