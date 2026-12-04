'use strict';
/* chat.js – bong bóng chat AI nổi ở mọi màn hình: hỏi ngữ pháp/từ vựng/IELTS, sửa câu, luyện hội thoại. */
(function () {
  if (!window.AI || !AI.api) return;
  window.CHAT = true;
  const KEY = 'chat.v1';
  let H = []; try { H = JSON.parse(localStorage.getItem(KEY) || '[]') || []; } catch (e) { }
  let open = false, busy = false, best = false, usd = 0;
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(H.slice(-40))); } catch (e) { } };
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const md = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/`([^`]+)`/g, '<code>$1</code>').replace(/^\s*[-•*]\s+(.*)$/gm, '<li>$1</li>').replace(/(<li>.*<\/li>\n?)+/g, m => '<ul>' + m.replace(/\n/g, '') + '</ul>').replace(/\n/g, '<br>');
  const css = document.createElement('style');
  css.textContent = `#cbub{position:fixed;right:18px;bottom:18px;z-index:8000;width:58px;height:58px;border-radius:50%;border:0;cursor:pointer;background:var(--jade,#0a7f6e);color:#fff;font-size:26px;box-shadow:0 10px 28px rgba(10,127,110,.45);display:flex;align-items:center;justify-content:center}
#cbub:hover{transform:scale(1.06)}#cbub:focus-visible{outline:3px solid var(--brass,#b8893b);outline-offset:3px}
#cpan{position:fixed;right:18px;bottom:88px;z-index:8001;width:390px;max-width:calc(100vw - 24px);height:min(600px,calc(100vh - 110px));background:var(--card,#fff);color:var(--ink,#101826);border:1px solid var(--line,#dde1e8);border-radius:18px;box-shadow:0 24px 60px rgba(16,24,38,.28);display:none;flex-direction:column;overflow:hidden}
#cpan.on{display:flex}
.chd{display:flex;align-items:center;gap:8px;padding:12px 14px;background:var(--ink,#101826);color:#fff}.chd b{flex:1;font-size:15px}.chd button{background:rgba(255,255,255,.14);color:#fff;border:0;border-radius:8px;padding:5px 9px;cursor:pointer;font-size:12px}
.cmsgs{flex:1;overflow:auto;padding:12px;display:flex;flex-direction:column;gap:10px;background:var(--bg,#f4f5f7)}
.cm{max-width:88%;padding:9px 12px;border-radius:14px;font-size:14px;line-height:1.5;word-wrap:break-word}.cm.u{align-self:flex-end;background:var(--jade,#0a7f6e);color:#fff;border-bottom-right-radius:4px}.cm.a{align-self:flex-start;background:var(--card,#fff);border:1px solid var(--line,#dde1e8);border-bottom-left-radius:4px}
.cm ul{margin:4px 0 4px 18px;padding:0}.cm code{background:rgba(127,127,127,.18);padding:0 4px;border-radius:4px}
.cchips{display:flex;gap:6px;flex-wrap:wrap;padding:8px 12px 0}.cchips button{border:1px solid var(--line,#dde1e8);background:var(--card,#fff);color:inherit;border-radius:999px;padding:5px 10px;font-size:12px;cursor:pointer}
.cin{display:flex;gap:8px;padding:10px 12px;border-top:1px solid var(--line,#dde1e8)}.cin textarea{flex:1;resize:none;border:1px solid var(--line,#dde1e8);border-radius:10px;padding:8px 10px;font:inherit;font-size:14px;height:42px;background:var(--card,#fff);color:inherit}.cin button{border:0;border-radius:10px;background:var(--jade,#0a7f6e);color:#fff;padding:0 16px;font-weight:700;cursor:pointer}.cin button:disabled{opacity:.5}
.cft{font-size:11px;color:var(--muted,#6b7280);padding:0 14px 8px}
@media(max-width:860px){#cbub{bottom:84px;right:14px;width:54px;height:54px}#cpan{right:8px;left:8px;width:auto;max-width:none;bottom:146px;height:min(560px,calc(100vh - 170px))}}`;
  document.head.appendChild(css);
  const bub = document.createElement('button'); bub.id = 'cbub'; bub.setAttribute('aria-label', 'Mở chat với AI'); bub.title = 'Chat với AI'; bub.textContent = '💬';
  const pan = document.createElement('div'); pan.id = 'cpan'; pan.setAttribute('role', 'dialog'); pan.setAttribute('aria-label', 'Chat với gia sư AI');
  document.body.appendChild(bub); document.body.appendChild(pan);
  const SUG = ['Giải thích thì hiện tại hoàn thành', 'Sửa câu giúp mình: I am agree with this opinion', 'Cách làm dạng True/False/Not Given', 'Luyện hội thoại IELTS Speaking Part 1 với mình'];
  const ctx = () => { const v = window.ui && ui.view; const nm = { dash: 'Dashboard', path: 'Lộ trình', il: 'Listening', ir: 'Reading', iw: 'Writing', is: 'Speaking', enb: 'Sổ lỗi', home: 'Chủ đề từ vựng', cards: 'Thẻ ghi nhớ', gm: 'Ngữ pháp', ai: 'Trợ lý AI', lt: 'Nghe chép', shadow: 'Shadowing', news: 'Đọc báo' }[v]; return nm ? 'Đang ở mục: ' + nm : ''; };
  function draw() {
    pan.innerHTML = `<div class="chd"><span>🤖</span><b>Gia sư AI</b><button data-c="mode" title="Nhanh = rẻ hơn; Thông minh = trả lời kỹ hơn">${best ? '🧠 Thông minh' : '⚡ Nhanh'}</button><button data-c="clear" title="Xóa cuộc trò chuyện">🗑</button><button data-c="close" aria-label="Đóng">✕</button></div>
<div class="cmsgs" id="cmsgs">${H.length ? H.map(m => `<div class="cm ${m.r === 'u' ? 'u' : 'a'}">${m.r === 'u' ? esc(m.t).replace(/\n/g, '<br>') : md(m.t)}</div>`).join('') : '<div class="cm a">Chào Nguyên! Mình là gia sư AI. Hỏi mình về <b>ngữ pháp, từ vựng, cách làm bài IELTS</b>, nhờ <b>sửa câu</b> tiếng Anh, hoặc luyện <b>hội thoại</b>. Mình trả lời bằng tiếng Việt.</div>'}${busy ? '<div class="cm a">⏳ Đang suy nghĩ…</div>' : ''}</div>
${H.length ? '' : `<div class="cchips">${SUG.map((x, i) => `<button data-c="sug" data-i="${i}">${esc(x)}</button>`).join('')}</div>`}
<div class="cin"><textarea id="cin" rows="1" placeholder="Nhập câu hỏi, Enter để gửi"></textarea><button data-c="send" ${busy ? 'disabled' : ''}>Gửi</button></div><div class="cft">AI có thể sai; không chắc thì kiểm tra lại. ${usd ? 'Phiên này ≈ ' + Math.max(1, Math.round(usd * 25000)).toLocaleString('vi-VN') + 'đ.' : 'Mỗi câu hỏi khoảng 50–300đ.'}</div>`;
    const m = document.getElementById('cmsgs'); if (m) m.scrollTop = m.scrollHeight;
  }
  async function send(t) {
    t = String(t || '').trim(); if (!t || busy) return;
    H.push({ r: 'u', t }); busy = true; save(); draw();
    try {
      const msgs = H.slice(-12).map(m => ({ role: m.r === 'u' ? 'user' : 'assistant', content: m.t }));
      const j = await AI.api({ task: 'chat', messages: msgs, ctx: ctx(), quality: best ? 'best' : 'fast' });
      usd += j.usd || 0; H.push({ r: 'a', t: j.text || '(AI không trả lời)' });
    } catch (e) { H.push({ r: 'a', t: '⚠️ ' + e.message }); }
    busy = false; save(); draw(); const i = document.getElementById('cin'); if (i) i.focus();
  }
  const toggle = on => { open = on === undefined ? !open : on; pan.classList.toggle('on', open); bub.textContent = open ? '✕' : '💬'; if (open) { draw(); const i = document.getElementById('cin'); if (i) i.focus(); } };
  bub.addEventListener('click', () => toggle());
  pan.addEventListener('click', e => {
    const b = e.target.closest('[data-c]'); if (!b) return; const c = b.dataset.c;
    if (c === 'close') toggle(false); else if (c === 'clear') { H = []; save(); draw(); } else if (c === 'mode') { best = !best; draw(); }
    else if (c === 'sug') send(SUG[+b.dataset.i]); else if (c === 'send') { const i = document.getElementById('cin'); send(i && i.value); }
  });
  pan.addEventListener('keydown', e => { if (e.target.id === 'cin' && e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(e.target.value); } });
  window.addEventListener('keydown', e => { if (e.key === 'Escape' && open) toggle(false); });
})();
