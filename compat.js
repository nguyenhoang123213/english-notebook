'use strict';
/* compat.js – đặt NGAY SAU ai.js. Bảo đảm AI.api luôn tồn tại (kể cả khi ai.js trên web là bản cũ),
   và có bảng chẩn đoán nếu thiếu file. */
(function () {
  const KEY = 'ai.v1';
  window.AI = window.AI || {};
  if (!AI.api) {
    AI.api = async body => {
      let D = {}; try { D = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { }
      if (!ACC.has()) throw new Error('Máy này chưa có mã. Vào Trang cá nhân để nhập mã đồng bộ.');
      let r; try { r = await fetch('/api/ai', { method: 'POST', headers: Object.assign({ 'content-type': 'application/json' }, ACC.headers(D.pass)), body: JSON.stringify(Object.assign({ lang: 'en' }, body)) }); } catch (e) { throw new Error('Không kết nối được máy chủ. Kiểm tra mạng.'); }
      let j = {}; try { j = await r.json(); } catch (e) { }
      if (r.status === 404 || r.status === 405) throw new Error('Máy chủ chưa có /api/ai (lỗi ' + r.status + '). File api/ai.js phải nằm trong thư mục api/ rồi push lại.');
      if (!r.ok) throw new Error(j.error || 'Lỗi máy chủ ' + r.status);
      const m = new Date().toISOString().slice(0, 7); if (D.month !== m) { D.month = m; D.usd = 0; D.n = 0; }
      D.usd = (D.usd || 0) + (j.usd || 0); D.n = (D.n || 0) + 1; try { localStorage.setItem(KEY, JSON.stringify(D)); } catch (e) { }
      return j;
    };
  }
  /* AI.parse: đọc JSON do AI trả về, tự sửa lỗi hay gặp (nháy kép chưa thoát trong chuỗi, xuống dòng thô, dấu phẩy thừa). */
  AI.parse = txt => {
    const a = String(txt); try { return JSON.parse(a); } catch (e) { }
    let s = a.slice(a.indexOf('{')); const end = s.lastIndexOf('}'); if (end > 0) s = s.slice(0, end + 1);
    try { return JSON.parse(s); } catch (e) { }
    let out = '', inS = false;
    for (let i = 0; i < s.length; i++) {
      const c = s[i];
      if (!inS) { out += c; if (c === '"') inS = true; continue; }
      if (c === '\\') { out += c + (s[i + 1] || ''); i++; continue; }
      if (c === '\n') { out += '\\n'; continue; } if (c === '\r') continue; if (c === '\t') { out += ' '; continue; }
      if (c === '"') { let j = i + 1; while (j < s.length && /\s/.test(s[j])) j++; const n = s[j]; if (n === ',' || n === ':' || n === '}' || n === ']' || j >= s.length) { out += c; inS = false; } else out += '\\"'; continue; }
      out += c;
    }
    out = out.replace(/,\s*([}\]])/g, '$1');
    try { return JSON.parse(out); } catch (e) { const m = /position (\d+)/.exec(e.message), p = m ? +m[1] : 0; throw new Error('AI trả về dữ liệu lỗi, hãy bấm tạo lại. (' + e.message.slice(0, 60) + ' … ' + out.slice(Math.max(0, p - 40), p + 40).replace(/\s+/g, ' ') + ')'); }
  };
  /* Chế độ "AI chỉ chữa bài": nội dung (đề, bài học) do bạn nhập cứng; AI chỉ chấm và sửa bài. Đổi true → false để bật lại các nút AI soạn đề. */
  window.AIM = { gradeOnly: true };
  document.documentElement.classList.toggle('aimg', AIM.gradeOnly);
  const st = document.createElement('style'); st.textContent = '.aimg [data-aiex],.aimg .genp{display:none!important}'; document.head.appendChild(st);
  window.MODS = { need: ['IELTS', 'IKS', 'AIX', 'CHAT'] };
  window.addEventListener('load', () => {
    const miss = MODS.need.filter(k => !window[k]);
    if (!miss.length) return;
    const d = document.createElement('div');
    d.style.cssText = 'position:fixed;left:12px;bottom:76px;z-index:9000;max-width:min(340px,calc(100vw - 90px));background:#fff7e0;border:1px solid #e0b84a;color:#5a4300;border-radius:12px;padding:10px 12px;font:13px/1.45 system-ui;box-shadow:0 8px 24px rgba(0,0,0,.18)';
    d.innerHTML = '⚠️ Web đang thiếu file: <b>' + miss.join(', ') + '</b>.<br>Có thể chưa copy/push đủ file (ielts.js, ielts-skills.js, gen.js, aiex.js, chat.js, compat.js) hoặc cần bấm Ctrl+F5 / mở lại ứng dụng 2 lần.<br><button style="margin-top:6px" onclick="this.parentNode.remove()">Đóng</button>';
    document.body.appendChild(d);
  });
})();
