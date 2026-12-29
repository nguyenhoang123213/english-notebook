'use strict';
/* voice.js – nút 🔊 nổi: chọn giọng đọc tiếng Anh, tốc độ và nghe thử, dùng cho mọi nơi trong web. */
(function () {
  if (!('speechSynthesis' in window) || typeof S === 'undefined' || typeof speak !== 'function') return;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const css = document.createElement('style');
  css.textContent = `#vbub{position:fixed;right:26px;bottom:88px;z-index:7999;width:42px;height:42px;border-radius:50%;border:1px solid var(--line,#dde1e8);background:var(--card,#fff);color:var(--ink,#101826);font-size:19px;cursor:pointer;box-shadow:0 6px 18px rgba(16,24,38,.2)}
#vpan{position:fixed;right:18px;bottom:140px;z-index:8002;width:330px;max-width:calc(100vw - 24px);background:var(--card,#fff);color:var(--ink,#101826);border:1px solid var(--line,#dde1e8);border-radius:16px;box-shadow:0 20px 50px rgba(16,24,38,.28);padding:14px;display:none}#vpan.on{display:block}
#vpan select{width:100%;margin:4px 0 10px;padding:7px;border-radius:8px;border:1px solid var(--line,#dde1e8);background:var(--card,#fff);color:inherit;font:inherit;font-size:14px}#vpan .vr{display:flex;gap:8px}#vpan button.t{border:0;border-radius:10px;background:var(--jade,#0a7f6e);color:#fff;padding:9px 14px;font-weight:700;cursor:pointer}#vpan p{font-size:12px;color:var(--muted,#6b7280);margin:10px 0 0;line-height:1.5}
@media(max-width:860px){#vbub{right:20px;bottom:148px}#vpan{right:8px;left:8px;width:auto;bottom:196px}}`;
  document.head.appendChild(css);
  const b = document.createElement('button'); b.id = 'vbub'; b.textContent = '🔊'; b.title = 'Chọn giọng đọc'; b.setAttribute('aria-label', 'Chọn giọng đọc');
  const p = document.createElement('div'); p.id = 'vpan'; document.body.appendChild(b); document.body.appendChild(p);
  const list = () => speechSynthesis.getVoices().filter(v => /^en/i.test(v.lang)).sort((a, c) => voiceScore(c) - voiceScore(a));
  function draw() {
    const vs = list(), cur = pickVoice();
    p.innerHTML = `<b>🔊 Giọng đọc tiếng Anh</b><div style="margin-top:8px">${window.NV ? NV.box('en') : ''}${vs.length ? `<label class="small">Giọng của máy (dự phòng)</label><select id="vsel"><option value="">Tự chọn giọng hay nhất</option>${vs.map(v => `<option value="${esc(v.name)}" ${S.settings.voice === v.name ? 'selected' : ''}>${voiceScore(v) >= 100 ? '★ ' : ''}${esc(v.name)} (${esc(v.lang)})</option>`).join('')}</select>` : '<p>Trình duyệt chưa có giọng tiếng Anh. Thử tải lại trang.</p>'}
<label class="small">Tốc độ</label><select id="vrate">${[0.6, 0.75, 0.85, 1, 1.15, 1.3].map(v => `<option value="${v}" ${(+S.settings.rate || 1) === v ? 'selected' : ''}>${v}x</option>`).join('')}</select>
<div class="vr"><button class="t" id="vtest">▶ Nghe thử</button></div></div>
<p>Giọng của máy: <b>${cur ? esc(cur.name) : 'mặc định'}</b>. ★ là giọng neural, nghe tự nhiên nhất. Danh sách giọng phụ thuộc trình duyệt: <b>Microsoft Edge</b> có nhiều giọng “Natural” hay nhất; Cốc Cốc/Chrome thường chỉ có giọng Windows cơ bản. Giọng riêng cho Nghe chép chọn ngay trong mục Nghe chép.</p>`;
  }
  b.addEventListener('click', () => { p.classList.toggle('on'); if (p.classList.contains('on')) draw(); });
  p.addEventListener('change', e => { if (e.target.id === 'vsel') S.settings.voice = e.target.value; else if (e.target.id === 'vrate') S.settings.rate = +e.target.value; else return; save(); draw(); speak('This is how I sound. Nice to meet you!'); });
  p.addEventListener('click', e => { if (e.target.id === 'vtest') speak('This is how I sound. Nice to meet you!'); });
  window.addEventListener('keydown', e => { if (e.key === 'Escape') p.classList.remove('on'); });
  try { speechSynthesis.addEventListener('voiceschanged', () => { if (p.classList.contains('on')) draw(); }); } catch (e) { }
})();
