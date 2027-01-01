'use strict';
/* autosay.js (v139): thẻ flashcard tự đọc từ khi sang thẻ mới (Anh và Trung). Nút 🔊 chỉ dùng khi muốn nghe lại.
   - Mỗi lượt thẻ chỉ đọc MỘT lần: lật thẻ hay vẽ lại trang không đọc lại.
   - Thẻ bắt gõ đáp án (Gõ từ, Điền từ vào câu) không đọc trước vì sẽ lộ đáp án; App.js đọc ngay sau khi kiểm tra.
   Nạp SAU App.js/zh.js và fcr.js. */
(function () {
  if (typeof render !== 'function' || typeof ui !== 'object') return;
  var ZH = typeof zhVoices === 'function', last = '';
  window.ASAY = true;
  /* trả về [khóa của lượt thẻ, chữ cần đọc] hoặc null nếu không có thẻ nào đang mở */
  function cur() {
    if (ui.view !== 'cards') return null; var o = window.SWP && SWP.peek(); if (o) return o;
    if (ZH) {
      var C = ui.cs; if (!C || !C.started) return null;
      var id = C.prac ? C.pool[0] : C.cur, f = id && findW(id); if (!f) return null;
      return [id + '|' + (C.prac ? C.done + C.miss : (C.seen || {})[id] || 0), f.w.h];
    }
    if (ui.pr) { var p = ui.pr.pool[0]; return p ? ['p' + (ui.pr.done + ui.pr.miss) + '|' + p.w.w, p.w.w] : null; }
    var c = ui.cs, k = c && !c.done && !c.wait && !c.empty && c.queue[c.i]; if (!k || !k.w) return null;
    return [c.n + '|' + c.i + '|' + k.w.w, k.ty === 'r' ? k.w.w : ''];
  }
  function check() {
    var x = cur(); if (!x) { last = ''; return; }
    if (x[0] === last) return; last = x[0];
    /* mới mở trang, chưa chạm gì: trình duyệt chặn âm thanh, để dành lượt đọc cho thẻ sau */
    if (!x[1] || (navigator.userActivation && !navigator.userActivation.hasBeenActive)) return;
    try { if (ZH) say(x[1]); else { if (window.speechSynthesis) speechSynthesis.cancel(); speak(x[1]); } } catch (e) { }
  }
  var r0 = render; render = function () { var v = r0.apply(this, arguments); check(); return v; };
})();
