'use strict';
/* zh-ex.js (v109): bài tập ngữ pháp tự soạn cho từng buổi, chia theo dạng. Nạp TRƯỚC zh.js.
   Mỗi dòng một câu, số đầu tiên sau mã dạng = số thứ tự điểm ngữ pháp của buổi (để kiểm tra đã phủ hết ngữ pháp).
   vt|g|từ|câu có các chỗ _|vị trí đúng|nghĩa|giải thích            : đặt từ vào đúng vị trí
   su|g|câu sai|câu đúng|sai~vì sao|sai~vì sao|nghĩa|giải thích     : sửa câu sai
   do|g|yêu cầu|câu gốc|đúng|sai~vì sao|sai~vì sao|nghĩa|giải thích : đổi câu
   di|g|các từ|từ thừa|nghĩa|giải thích|cách nói khác;…             : dịch câu, có từ thừa
   no|g|vế đầu|vế sau đúng|sai~vì sao|sai~vì sao|nghĩa|giải thích   : nối hai vế
   da|g|câu A|câu B đúng|sai~vì sao|sai~vì sao|nghĩa|giải thích     : đáp lại hội thoại
   ng|g|câu nghe|nghĩa đúng|nghĩa sai|nghĩa sai|giải thích          : nghe chọn nghĩa
   P rồi p|g|câu có {đúng/sai/sai}|nghĩa|giải thích                 : điền từ vào đoạn văn
   D|đoạn|nghĩa rồi d|g|câu xét|1 hoặc 0|nghĩa|giải thích           : đọc đoạn, xét đúng sai */
window.ZH_EX = (src => {
  const out = {}; let L = null, P = null, D = null;
  const w = s => { const i = s.indexOf('~'); return [s.slice(0, i), s.slice(i + 1)]; };
  src.trim().split('\n').forEach(r => {
    r = r.trim(); if (!r) return;
    if (r[0] === '#') { L = out[r.slice(2)] = {}; return; }
    const c = r.split('|').map(x => x.trim()), k = c[0], put = (s, o) => (L[s] = L[s] || []).push(o), g = +c[1];
    if (k === 'P') { P = { s: [] }; return; }
    if (k === 'D') { D = { h: c[1], vi: c[2] }; return; }
    if (k === 'vt') { const a = c[3].split('_'); put('vt', { g, w: c[2], q: a.map((x, i) => x + (i < a.length - 1 ? ' ' + 'ⒶⒷⒸⒹ'[i] + ' ' : '')).join(''), n: a.length - 1, a: +c[4] - 1, h: a.map((x, i) => x + (i === +c[4] - 1 ? c[2] : '')).join(''), vi: c[5], exp: c[6] }); }
    else if (k === 'su') put('sua', { g, q: c[2], a: c[3], w: [w(c[4]), w(c[5])], h: c[3], vi: c[6], exp: c[7] });
    else if (k === 'do') put('doi', { g, p: c[2], q: c[3], a: c[4], w: [w(c[5]), w(c[6])], h: c[4], vi: c[7], exp: c[8] });
    else if (k === 'di') put('dich', { g, tok: c[2].split(/\s+/), add: c[3].split(/\s+/), vi: c[4], exp: c[5], alt: c[6] ? c[6].split(';') : undefined });
    else if (k === 'no') put('noi', { g, q: c[2], a: c[3], w: [w(c[4]), w(c[5])], h: c[2] + c[3], vi: c[6], exp: c[7] });
    else if (k === 'da') put('dap', { g, q: 'A：' + c[2], a: c[3], w: [w(c[4]), w(c[5])], h: 'A：' + c[2] + ' B：' + c[3], vi: c[6], exp: c[7] });
    else if (k === 'ng') put('nghe', { g, h: c[2], a: c[3], o: [c[3], c[4], c[5]], vi: c[3], exp: c[6] });
    else if (k === 'p') { const m = c[2].match(/\{(.+?)\}/), o = m ? m[1].split('/') : null, s = { t: c[2], vi: c[3] }; P.s.push(s); if (o) { s.n = P.s.filter(x => x.o).length + 1; s.o = o; put('doan', { g, P, n: s.n, o, a: o[0], h: c[2].replace(m[0], o[0]), vi: c[3], exp: c[4] }); } }
    else if (k === 'd') put('doc', { g, q: c[2], big: D.h, bvi: D.vi, a: c[3] === '1' ? 'Đúng' : 'Sai', vi: c[4], exp: c[5] });
  });
  return out;
})(`
# hsk2-b1
vt|1|要|她_买_一把新椅子_。|1|Cô ấy muốn mua một chiếc ghế mới.|要 (muốn) đứng ngay trước động từ 买. Trật tự giống tiếng Việt: cô ấy + muốn + mua.
vt|1|不想|今天太冷了，我_去_公园_跑步。|1|Hôm nay lạnh quá, tôi không muốn đi công viên chạy bộ.|不想 (không muốn) đứng trước động từ đầu tiên của chuỗi hành động 去公园跑步, để phủ định cả việc đi.
vt|2|最|这三个孩子，弟弟的_眼睛_大_。|2|Trong ba đứa trẻ này, mắt của em trai to nhất.|最 đứng ngay trước tính từ 大: 最大 = to nhất. Tiếng Việt nói “to nhất”, tiếng Trung đảo lại thành “nhất to”.
vt|2|最|你_觉得_哪个菜_好吃？|3|Bạn thấy món nào ngon nhất?|Phải so sánh độ ngon, nên 最 đứng trước 好吃. 觉得 (cảm thấy) không đi với 最.
vt|3|多|他们学校有_八十_个_学生。|2|Trường họ có hơn 80 học sinh.|“Hơn 80” = 八十多. 多 đứng sau con số và trước lượng từ 个.
vt|3|几|你家_有_只_猫？|2|Nhà bạn có mấy con mèo?|几 (mấy) đứng trước lượng từ: 几只猫. Trật tự: 几 + lượng từ + danh từ.
vt|4|又|我的新手机又_大_贵_。|2|Điện thoại mới của tôi vừa to vừa đắt.|Mỗi tính từ cần một chữ 又 đứng trước: 又大又贵. Đã có 又 trước 大, còn thiếu 又 trước 贵.
vt|4|又|那家饭馆的菜_贵_又不好吃_。|1|Món ăn của quán đó vừa đắt vừa không ngon.|Vế sau đã có 又不好吃, còn thiếu 又 trước 贵: 又贵又不好吃.
su|1|明天要不要你去旅游？|你明天要不要去旅游？|你明天要不要去旅游吗？~要不要 đã là dạng câu hỏi rồi, không thêm 吗.|你明天去要不要旅游？~要不要 phải đứng trước động từ đầu tiên là 去.|Ngày mai bạn có muốn đi du lịch không?|Trật tự đúng: chủ ngữ 你 + thời gian 明天 + 要不要 + động từ. Câu sai đặt 要不要 trước chủ ngữ.
su|2|我喜欢最这只猫。|我最喜欢这只猫。|我很最喜欢这只猫。~最 đã là mức cao nhất, không dùng thêm 很.|我喜欢这只最猫。~最 không đứng trước danh từ 猫.|Tôi thích con mèo này nhất.|最 đứng trước động từ 喜欢. Tiếng Việt để “nhất” ở cuối câu nên hay đặt nhầm.
su|3|他有二十本多书。|他有二十多本书。|他有多二十本书。~多 đứng sau con số, không đứng trước.|他有二十多书。~Thiếu lượng từ 本 trước 书.|Anh ấy có hơn 20 quyển sách.|Công thức: số tròn chục + 多 + lượng từ + danh từ → 二十 + 多 + 本 + 书.
su|3|这个学校有几学生？|这个学校有多少学生？|这个学校多少有学生？~多少 phải đứng ngay trước danh từ 学生.|这个学校有多学生？~Một mình 多 không dùng để hỏi số lượng. Phải nói 多少.|Trường này có bao nhiêu học sinh?|几 bắt buộc có lượng từ theo sau (几个) và chỉ hỏi số nhỏ, dưới 10. Trường học có nhiều người nên hỏi bằng 多少.
su|4|这个菜又很便宜又很好吃。|这个菜又便宜又好吃。|这个菜很又便宜又好吃。~Có 又……又…… thì không dùng 很 ở bất cứ chỗ nào.|这个菜又便宜好吃。~Thiếu chữ 又 thứ hai trước 好吃.|Món này vừa rẻ vừa ngon.|Sau 又 là tính từ trần, không kèm 很.
do|1|Đổi thành câu hỏi dùng 要不要|她要买新椅子。|她要不要买新椅子？|她要不要买新椅子吗？~Đã có 要不要 thì bỏ 吗.|她要买不要新椅子？~要 và 不要 phải đứng liền nhau: 要不要.|Cô ấy có muốn mua ghế mới không?|Lặp 要 theo mẫu “A不A”: 要 → 要不要. Các từ khác giữ nguyên chỗ.
do|1|Đổi sang nghĩa ngược lại: KHÔNG muốn|我要去踢足球。|我不想去踢足球。|我没要去踢足球。~Ý “không muốn” không dùng 没要.|我去不想踢足球。~不想 phải đứng trước động từ đầu tiên là 去.|Tôi không muốn đi đá bóng.|要 nghĩa là “muốn” thì phủ định bằng 不想. 不要 thường là lời cấm hoặc từ chối: đừng, không cần.
do|2|Thêm ý “nhất”|我爸爸喜欢跑步。|我爸爸最喜欢跑步。|我爸爸喜欢跑步最。~最 không đứng cuối câu như “nhất” của tiếng Việt.|我最爸爸喜欢跑步。~最 không đứng trước danh từ 爸爸.|Bố tôi thích chạy bộ nhất.|最 đứng ngay trước động từ chỉ cảm xúc 喜欢.
do|3|Đặt câu hỏi cho con số 五|他家有五口人。|他家有几口人？|他家有几人口？~Phải giữ nguyên thứ tự: số + lượng từ 口 + danh từ 人.|他家几有口人？~几 đứng đúng chỗ của con số, sau 有.|Nhà anh ấy có mấy người?|Muốn hỏi số nào thì thay 几 vào đúng chỗ số đó: 五口人 → 几口人. Số người trong nhà ít nên dùng 几.
do|3|Đổi “40 người” thành “hơn 40 người”|公司有四十个人。|公司有四十多个人。|公司有四十个多人。~多 phải đứng trước lượng từ 个.|公司有多四十个人。~多 đứng sau con số.|Công ty có hơn 40 người.|Chèn 多 vào giữa số 四十 và lượng từ 个.
do|4|Ghép hai câu thành một câu có 又……又……|这只狗很聪明。这只狗很可爱。|这只狗又聪明又可爱。|这只狗又很聪明又很可爱。~Sau 又 phải bỏ 很.|这只狗又聪明和可爱。~和 không nối hai tính từ. Phải dùng 又 thứ hai.|Con chó này vừa thông minh vừa đáng yêu.|Bỏ chủ ngữ lặp lại, bỏ 很, rồi đặt 又 trước từng tính từ.
di|1|你 要不要 一起 去 旅游|吗 没|Bạn có muốn cùng đi du lịch không?|要不要 đã là câu hỏi nên 吗 là từ thừa. 一起 (cùng nhau) đứng trước động từ 去.
di|1|他 生病了， 不想 吃饭|不要 没|Anh ấy bị ốm, không muốn ăn cơm.|“Không muốn” = 不想. 不要 là “đừng” hoặc “không cần”, 没 là “đã không”.
di|2|我 最 喜欢 的 运动 是 踢足球|很 也|Môn thể thao tôi thích nhất là đá bóng.|最喜欢的 (mà tôi thích nhất) đứng trước danh từ 运动, ngược với tiếng Việt.
di|2|哪 个 房间 最 大|很 吗|Phòng nào to nhất?|哪 là từ để hỏi nên câu không cần 吗. 最 đứng trước 大.
di|3|我们 班 有 三十 多 个 人|几 很|Lớp chúng tôi có hơn 30 người.|Số 三十 + 多 + lượng từ 个 + 人.
di|3|你 有 几 个 好朋友|多 吗|Bạn có mấy người bạn thân?|几 + 个 + danh từ. Đã có 几 để hỏi thì không thêm 吗.
di|4|她 的 眼睛 又 大 又 好看|很 和|Mắt cô ấy vừa to vừa đẹp.|又……又…… không đi với 很, và không dùng 和 để nối tính từ.|她的眼睛又好看又大
no|1|今天我太累了，|不想去踢足球。|要去踢足球。~Mệt quá thì không hợp với ý “muốn đi đá bóng”.|不想椅子。~不想 (không muốn) phải đi với động từ, không đi thẳng với danh từ.|Hôm nay tôi mệt quá, không muốn đi đá bóng.|Vế đầu nêu lý do là mệt, vế sau hợp nghĩa là không muốn vận động.
no|1|我的手机坏了，|我要买新手机。|我不想要新手机。~Điện thoại hỏng thì cần cái mới, câu này trái ý.|我要新买手机。~新 phải đứng trước danh từ 手机.|Điện thoại của tôi hỏng rồi, tôi cần mua điện thoại mới.|要 + 买 = cần mua, muốn mua. Đó là kết quả tự nhiên của việc điện thoại hỏng.
no|2|这几个菜都很好吃，|我最喜欢这个。|所以我不想吃。~Món ngon thì không phải lý do để không muốn ăn.|我喜欢最这个。~最 phải đứng trước 喜欢.|Mấy món này đều ngon, tôi thích món này nhất.|Có nhiều món để so sánh nên vế sau dùng 最 để chọn ra một món.
no|3|我们学校很大，|有两千多个学生。|有两千个多学生。~多 phải đứng trước lượng từ 个.|有几个学生。~几个 là vài người, không hợp với trường rất to.|Trường chúng tôi rất to, có hơn 2000 học sinh.|Trường to thì đông học sinh: 两千 + 多 + 个 + 学生.
no|4|大家都喜欢那只猫，|因为它又小又可爱。|因为它又不好看又不可爱。~Đây là lý do để không thích.|因为它又小又很可爱。~Sau 又 không dùng 很.|Mọi người đều thích con mèo đó vì nó vừa nhỏ vừa đáng yêu.|因为 nêu lý do được yêu thích, nên phải là hai điểm tốt nối bằng 又……又…….
da|1|你要喝什么？|我要一杯茶，谢谢。|我最喜欢春天。~Hỏi uống gì mà trả lời về mùa xuân.|我要去喝。~Chưa nói uống thứ gì.|Bạn muốn uống gì? / Cho tôi một cốc trà, cảm ơn.|Câu hỏi có 要……什么 nên câu trả lời giữ 要 và thay 什么 bằng tên đồ uống.
da|1|我们去看电影，你要不要去？|我不想去，我很累。|我要不要去。~Đây vẫn là câu hỏi, chưa phải câu trả lời.|是，我是电影。~Nghĩa là “tôi là phim”, vô lý.|Chúng tôi đi xem phim, bạn có muốn đi không? / Tôi không muốn đi, tôi mệt lắm.|Trả lời 要不要 bằng 要 (có) hoặc 不想 (không muốn), rồi nêu lý do.
da|2|你们三个人，谁最高？|我哥哥最高。|我哥哥很高兴。~高兴 là “vui”, không phải “cao”.|我最喜欢哥哥。~Hỏi ai cao nhất, không hỏi thích ai nhất.|Ba người các bạn ai cao nhất? / Anh trai tôi cao nhất.|Thay 谁 (ai) bằng người cụ thể, giữ nguyên 最高.
da|3|你们公司有多少人？|五十多个。|五十个多。~多 phải đứng trước 个.|多少人。~Đây là câu hỏi, chưa có con số.|Công ty bạn có bao nhiêu người? / Hơn 50 người.|多少 hỏi số lượng nên phải trả lời bằng con số: 五十 + 多 + 个.
da|4|你觉得那家饭馆怎么样？|菜又便宜又好吃。|我和姐姐一起去。~Hỏi quán thế nào, không hỏi đi với ai.|饭馆在学校旁边。~Hỏi quán thế nào, không hỏi quán ở đâu.|Bạn thấy quán đó thế nào? / Món ăn vừa rẻ vừa ngon.|怎么样 (thế nào) hỏi nhận xét, nên trả lời bằng tính từ.
ng|1|姐姐不想去旅游。|Chị gái không muốn đi du lịch.|Chị gái muốn đi du lịch.|Chị gái đang đi du lịch.|Từ khóa: 不想 = không muốn.
ng|1|你要不要喝牛奶？|Bạn có muốn uống sữa không?|Bạn đã uống sữa chưa?|Bạn đừng uống sữa.|要不要 = có muốn … không. Đây là câu hỏi, không phải lời cấm.
ng|2|我最不喜欢下雨。|Tôi ghét trời mưa nhất.|Tôi thích trời mưa nhất.|Tôi rất thích trời mưa.|最不喜欢 = không thích nhất, tức là ghét nhất. Chú ý chữ 不 ở giữa.
ng|3|这个房间有十多把椅子。|Phòng này có hơn 10 cái ghế.|Phòng này có đúng 10 cái ghế.|Phòng này có rất nhiều ghế.|十多 = hơn mười. 把 là lượng từ của 椅子 (ghế).
ng|3|你认识几个中国人？|Bạn quen mấy người Trung Quốc?|Bạn quen người Trung Quốc nào?|Bạn có quen người Trung Quốc không?|几个 hỏi số lượng: mấy người.
ng|4|今天又冷又下雨。|Hôm nay vừa lạnh vừa mưa.|Hôm nay lạnh nhưng không mưa.|Hôm nay lại lạnh hơn hôm qua.|又……又…… = vừa … vừa …
P
p|1|下个星期我们{要/最/几}去上海旅游。|Tuần sau chúng tôi sẽ đi Thượng Hải du lịch.|Trước động từ 去 cần từ chỉ dự định: 要 (sẽ, muốn).
p|3|我们一共二十{多/最/又}个人。|Chúng tôi có tổng cộng hơn 20 người.|Giữa số tròn chục và lượng từ 个 là chỗ của 多: hơn 20 người.
p|2|姐姐说她{最/几/多}喜欢上海的饭馆。|Chị gái nói chị thích nhất các quán ăn ở Thượng Hải.|最 + 喜欢 = thích nhất.
p|4|那儿的菜{又/要/多}便宜又好吃。|Món ăn ở đó vừa rẻ vừa ngon.|Phía sau có 又好吃 nên phía trước phải có 又 cho đủ cặp.
p|1|但是弟弟{不想/几/最}去，因为他有考试。|Nhưng em trai không muốn đi vì có bài thi.|但是 (nhưng) báo hiệu ý ngược lại, nên chọn 不想 (không muốn).
p|3|你知道我们要去{几/又/最}天吗？|Bạn có biết chúng tôi đi mấy ngày không?|Trước 天 (ngày) cần từ hỏi số lượng: 几天 = mấy ngày.
D|我家有一只小猫，它的眼睛又大又漂亮。它最喜欢坐在椅子上睡觉。今天我想和它一起玩儿，但是它不想玩儿，它要吃鱼。|Nhà tôi có một con mèo nhỏ, mắt nó vừa to vừa đẹp. Nó thích nhất là ngồi trên ghế ngủ. Hôm nay tôi muốn chơi cùng nó nhưng nó không muốn chơi, nó muốn ăn cá.
d|4|小猫的眼睛很漂亮。|1|Mắt con mèo rất đẹp.|Trong bài: 眼睛又大又漂亮 (mắt vừa to vừa đẹp).
d|2|小猫最喜欢看电视。|0|Con mèo thích xem tivi nhất.|Trong bài nó thích nhất là 坐在椅子上睡觉 (ngồi trên ghế ngủ), không nhắc đến tivi.
d|1|小猫想吃鱼。|1|Con mèo muốn ăn cá.|Trong bài: 它要吃鱼. 要 ở đây nghĩa là muốn, giống 想.
d|1|小猫今天想和我一起玩儿。|0|Hôm nay con mèo muốn chơi cùng tôi.|Trong bài: 它不想玩儿 (nó không muốn chơi). Người muốn chơi là 我.
D|我们班有四十多个学生，有五个老师。王老师最高，他又高又瘦。下午他要和我们一起踢足球，但是我不想去，因为我太累了。|Lớp chúng tôi có hơn 40 học sinh, có năm giáo viên. Thầy Vương cao nhất, thầy vừa cao vừa gầy. Buổi chiều thầy sẽ đá bóng cùng chúng tôi, nhưng tôi không muốn đi vì tôi mệt quá.
d|3|他们班有五十多个学生。|0|Lớp họ có hơn 50 học sinh.|Trong bài: 四十多个 (hơn 40).
d|3|他们班有五个老师。|1|Lớp họ có năm giáo viên.|Trong bài: 有五个老师.
d|2|王老师最高。|1|Thầy Vương cao nhất.|Trong bài: 王老师最高.
d|1|我下午要去踢足球。|0|Buổi chiều tôi sẽ đi đá bóng.|Trong bài: 我不想去 (tôi không muốn đi). Người sẽ đá bóng là thầy Vương.

# hsk2-b2
vt|1|以后|他_起床_喝_一杯水。|2|Sau khi thức dậy, anh ấy uống một cốc nước.|以后 đứng SAU động từ: 起床以后 = sau khi thức dậy. Tiếng Việt để “sau khi” ở trước, tiếng Trung ngược lại.
vt|2|先|你_休息_一下，_然后再工作。|1|Bạn nghỉ một chút trước đã, sau đó hãy làm việc.|先 (trước tiên) đứng trước động từ thứ nhất là 休息.
vt|2|然后|我先_洗手，_做_饭。|2|Tôi rửa tay trước, sau đó nấu cơm.|然后 (sau đó) mở đầu vế thứ hai, trước động từ 做.
vt|3|是不是|你_没_吃_药？|1|Có phải bạn chưa uống thuốc không?|是不是 đứng sau chủ ngữ, trước toàn bộ phần muốn hỏi lại là 没吃药.
vt|4|每|他_天_早上_都跑步。|1|Sáng nào anh ấy cũng chạy bộ.|每 đứng ngay trước 天: 每天早上 = mỗi buổi sáng.
vt|4|都|我妈妈_每个星期六_去_公园。|2|Thứ Bảy nào mẹ tôi cũng đi công viên.|每…… đi trước, 都 theo sau và đứng ngay trước động từ: 每个星期六都去.
vt|5|多|你弟弟_现在_大_了？|2|Em trai bạn bây giờ bao nhiêu tuổi rồi?|多 đứng ngay trước tính từ: 多大 = bao nhiêu tuổi.
vt|5|多|从你家_到公司_有_远？|3|Từ nhà bạn đến công ty bao xa?|有 + 多 + tính từ hỏi mức độ: 有多远 = xa bao nhiêu.
su|1|以后吃饭，我常常散步。|吃饭以后，我常常散步。|吃以后饭，我常常散步。~吃饭 là một cụm, không tách bằng 以后.|我常常散步，以后吃饭。~Thành “tôi hay đi dạo, sau này ăn cơm”, sai thứ tự hai việc.|Sau khi ăn cơm, tôi thường đi dạo.|“Sau khi + việc” của tiếng Việt đổi thành “việc + 以后”.
su|2|我然后吃饭，先洗手。|我先洗手，然后吃饭。|先我洗手，然后吃饭。~先 phải đứng sau chủ ngữ 我.|我洗手先，然后吃饭。~先 phải đứng trước động từ 洗手.|Tôi rửa tay trước, sau đó ăn cơm.|先 luôn ở vế trước (việc làm trước), 然后 ở vế sau (việc làm sau).
su|3|你是不是生病了吗？|你是不是生病了？|你是生病不是了？~是不是 phải viết liền nhau.|是不是你生病吗？~Vẫn thừa 吗, lại thiếu 了 (đã bị ốm).|Có phải bạn bị ốm rồi không?|是不是 đã tạo thành câu hỏi nên không thêm 吗 ở cuối.
su|4|每学生都有词典。|每个学生都有词典。|每个都学生有词典。~都 phải đứng sau danh từ 学生, trước động từ 有.|个每学生都有词典。~每 phải đứng trước lượng từ 个.|Học sinh nào cũng có từ điển.|每 + lượng từ + danh từ: 每个学生. Chỉ những từ như 天, 年, 次 mới đi thẳng sau 每.
su|5|你哥哥几高？|你哥哥多高？|你哥哥高多？~多 phải đứng trước tính từ 高.|你哥哥多少高？~多少 hỏi số lượng đồ vật, không đứng trước tính từ.|Anh trai bạn cao bao nhiêu?|Hỏi chiều cao, tuổi, độ dài đều dùng 多 + tính từ: 多高, 多大, 多长.
do|1|Ghép hai câu, dùng 以后 (sau khi)|他下班。他去买菜。|下班以后，他去买菜。|以后下班，他去买菜。~以后 phải đứng sau 下班.|下班，他去买菜以后。~以后 phải gắn với việc xảy ra trước là 下班.|Sau khi tan làm, anh ấy đi mua thức ăn.|Việc xảy ra trước + 以后, rồi đến việc xảy ra sau.
do|2|Ghép hai câu theo thứ tự trước sau, dùng 先……然后……|她看医生。她吃药。|她先看医生，然后吃药。|她先吃药，然后看医生。~Đảo ngược thứ tự hai việc.|她先看医生，先吃药。~Vế thứ hai phải dùng 然后.|Cô ấy đi khám trước, sau đó uống thuốc.|先 đặt trước việc thứ nhất 看医生, 然后 đặt trước việc thứ hai 吃药.
do|3|Đổi thành câu hỏi xác nhận “có phải … không”|你爸爸很忙。|你爸爸是不是很忙？|你爸爸是不是很忙吗？~Có 是不是 thì bỏ 吗.|你爸爸很是不是忙？~是不是 phải đứng trước cả cụm 很忙.|Có phải bố bạn rất bận không?|Đặt 是不是 ngay sau chủ ngữ, giữ nguyên phần còn lại.
do|4|Đổi “hôm nay” thành “ngày nào cũng”|我今天喝牛奶。|我每天都喝牛奶。|我都每天喝牛奶。~每天 phải đứng trước 都.|我每个天都喝牛奶。~天 đi thẳng sau 每, không cần 个.|Ngày nào tôi cũng uống sữa.|每天 thay vào chỗ 今天, thêm 都 trước động từ.
do|5|Đặt câu hỏi để được trả lời: “Một mét bảy.”|我姐姐一米七。|你姐姐多高？|你姐姐多大？~多大 hỏi tuổi.|你姐姐多长？~多长 hỏi độ dài của đồ vật hoặc thời gian, không hỏi người.|Chị gái bạn cao bao nhiêu?|一米七 là chiều cao nên hỏi bằng 多高. Người được hỏi đổi 我 thành 你.
do|5|Đặt câu hỏi để được trả lời: “25 tuổi.”|他二十五岁。|他多大？|他多高？~多高 hỏi chiều cao.|他几大？~Không nói 几大. Hỏi tuổi phải là 多大.|Anh ấy bao nhiêu tuổi?|岁 là tuổi nên hỏi bằng 多大.
di|1|起床 以后 他 先 刷牙|然后 每|Sau khi thức dậy, anh ấy đánh răng trước.|起床以后 đứng đầu câu làm mốc thời gian. 先 đứng trước động từ 刷牙.|他起床以后先刷牙
di|2|我们 先 去 公园， 然后 去 吃饭|以后 都|Chúng ta đi công viên trước, sau đó đi ăn cơm.|先 + việc 1, 然后 + việc 2. 以后 đứng sau động từ nên không dùng ở đây.
di|3|你 是不是 不 知道 时间|吗 没|Có phải bạn không biết thời gian không?|是不是 đứng trước phần muốn xác nhận 不知道. Động từ 知道 ở đây phủ định bằng 不.
di|4|她 每 个 月 都 去 看 奶奶|天 很|Tháng nào cô ấy cũng đi thăm bà nội.|月 cần lượng từ: 每个月. Sau đó là 都 + động từ.|每个月她都去看奶奶
di|4|他 每 次 运动 都 很 高兴|个 先|Lần nào vận động anh ấy cũng rất vui.|次 (lần) đi thẳng sau 每, không cần 个.|每次运动他都很高兴
di|5|你 的 房间 多 大|几 很|Phòng của bạn rộng bao nhiêu?|多大 với người là hỏi tuổi, với căn phòng là hỏi rộng bao nhiêu.
di|5|从 学校 到 医院 有 多 远|每 几|Từ trường đến bệnh viện bao xa?|从……到…… = từ … đến …, sau đó là 有多远 để hỏi khoảng cách.
no|1|下课以后，|我们去公园跑步吧。|我们在上课。~Đã tan học thì không còn đang học.|以后我们下课。~Lặp lại 以后 và 下课, không có việc mới.|Sau khi tan học, chúng ta đi công viên chạy bộ nhé.|Sau “việc + 以后” là việc xảy ra tiếp theo.
no|2|你先吃药，|然后休息一下。|先休息一下。~Vế sau phải dùng 然后, không lặp lại 先.|然后药。~Sau 然后 phải có động từ.|Bạn uống thuốc trước, sau đó nghỉ một chút.|先 ở vế trước luôn chờ 然后 ở vế sau.
no|3|你今天不说话，|是不是不高兴？|是不是不高兴吗？~Đã có 是不是 thì không thêm 吗.|是不是很高兴？~Không nói gì thì không phải dấu hiệu của vui.|Hôm nay bạn không nói gì, có phải không vui không?|Người nói đoán nguyên nhân rồi hỏi lại bằng 是不是.
no|4|他身体很好，|因为他每天都跑步。|因为他每天都生病。~Ngày nào cũng ốm thì không khỏe được.|因为他很少运动。~Ít vận động không phải lý do để khỏe.|Anh ấy rất khỏe vì ngày nào cũng chạy bộ.|因为 nêu lý do khỏe mạnh: 每天都跑步 là thói quen tốt.
no|5|我弟弟很高，|他一米八五。|他二十五岁。~Đây là tuổi, không phải chiều cao.|他多高？~Đây là câu hỏi, không nối tiếp được ý “rất cao”.|Em trai tôi rất cao, em ấy 1m85.|Vế đầu nói 高 nên vế sau nêu số đo chiều cao, đơn vị 米.
no|1|他出院以后，|每天在家休息。|还在医院里住。~Đã xuất viện thì không còn nằm viện.|以后先出院。~Lặp lại việc xuất viện, không có việc tiếp theo.|Sau khi xuất viện, ngày nào anh ấy cũng nghỉ ở nhà.|出院以后 mở ra việc xảy ra sau khi rời bệnh viện.
da|1|你什么时候做作业？|吃饭以后做。|在房间里做。~Đây là nơi chốn, câu hỏi hỏi thời gian.|以后吃饭。~Thành “sau này ăn cơm”, không trả lời lúc nào làm bài.|Khi nào bạn làm bài tập? / Ăn cơm xong thì làm.|什么时候 hỏi thời gian, trả lời bằng “việc + 以后”.
da|2|明天我们做什么？|先去买东西，然后看电影。|我们昨天看了电影。~Hỏi ngày mai mà trả lời hôm qua.|先看电影，先吃饭。~Việc thứ hai phải dùng 然后.|Ngày mai chúng ta làm gì? / Đi mua đồ trước, sau đó xem phim.|Kể kế hoạch theo thứ tự bằng 先……然后…….
da|3|你是不是很累？|是，我昨天睡得很晚。|不是，我很累。~不是 là không, nhưng sau đó lại nói rất mệt, mâu thuẫn.|我是医生。~Hỏi có mệt không, không hỏi nghề.|Có phải bạn mệt lắm không? / Ừ, hôm qua tôi ngủ rất muộn.|Trả lời 是不是 bằng 是 / 对 (đúng) hoặc 不是, rồi nêu lý do khớp với nó.
da|4|你常常运动吗？|对，我每个星期都踢足球。|对，我很少运动。~对 là đúng, nhưng 很少 là rất ít, mâu thuẫn.|我每星期个都踢足球。~个 phải đứng trước 星期.|Bạn có hay vận động không? / Có, tuần nào tôi cũng đá bóng.|每个星期都…… cho thấy thói quen đều đặn, hợp với 常常.
da|5|你女儿多大了？|她五岁了。|她一米一。~Đây là chiều cao.|我有两个女儿。~Đây là số con, không phải tuổi.|Con gái bạn bao nhiêu tuổi rồi? / Cháu năm tuổi rồi.|多大 hỏi tuổi nên trả lời bằng số + 岁.
ng|1|吃饭以后我们去看电影。|Ăn cơm xong chúng tôi đi xem phim.|Xem phim xong chúng tôi đi ăn cơm.|Chúng tôi vừa ăn cơm vừa xem phim.|以后 đứng sau 吃饭, nên ăn cơm là việc xảy ra trước.
ng|2|她先洗衣服，然后睡觉。|Cô ấy giặt quần áo trước, sau đó đi ngủ.|Cô ấy ngủ trước, sau đó giặt quần áo.|Cô ấy giặt quần áo cả đêm.|先 gắn với việc làm trước là 洗衣服.
ng|3|你是不是想回家？|Có phải bạn muốn về nhà không?|Khi nào bạn muốn về nhà?|Tại sao bạn muốn về nhà?|是不是 = có phải … không.
ng|4|他每个星期都去看爷爷。|Tuần nào anh ấy cũng đi thăm ông nội.|Tháng nào anh ấy cũng đi thăm ông nội.|Tuần này anh ấy đi thăm ông nội.|每个星期 = mỗi tuần. 都 nhấn mạnh tuần nào cũng vậy.
ng|5|你儿子多高？|Con trai bạn cao bao nhiêu?|Con trai bạn bao nhiêu tuổi?|Bạn có mấy con trai?|多高 = cao bao nhiêu. Hỏi tuổi thì phải là 多大.
P
p|4|{每/多/先}天早上六点我起床。|Mỗi sáng tôi dậy lúc 6 giờ.|Nói thói quen hằng ngày nên cần 每天 (mỗi ngày).
p|1|起床{以后/先/每}，我喝一杯水。|Sau khi thức dậy, tôi uống một cốc nước.|以后 đứng ngay sau động từ 起床: sau khi thức dậy.
p|2|我先听音乐，{然后/是不是/多}吃早饭。|Tôi nghe nhạc trước, sau đó ăn sáng.|Vế trước có 先 nên vế sau dùng 然后.
p|5|你问我公司有{多/每/先}远？走路十分钟。|Bạn hỏi tôi công ty cách bao xa à? Đi bộ 10 phút.|Trước tính từ 远 cần 多 để hỏi mức độ: 多远.
p|4|我每个星期六{都/多/先}去公园跑步。|Thứ Bảy nào tôi cũng đi công viên chạy bộ.|每…… thường đi với 都, đặt trước động từ 去.
p|3|你{是不是/每/然后}觉得我很忙？|Có phải bạn thấy tôi rất bận không?|Người nói đoán suy nghĩ của người nghe và hỏi lại bằng 是不是.
D|我同学大卫生病了，在医院住了三天。出院以后，他每天都吃两次药。他先吃饭，然后吃药，很少去外面。|Bạn học của tôi là David bị ốm, nằm viện ba ngày. Sau khi xuất viện, ngày nào anh ấy cũng uống thuốc hai lần. Anh ấy ăn cơm trước, sau đó uống thuốc, rất ít khi ra ngoài.
d|1|大卫现在在医院。|0|Bây giờ David đang ở bệnh viện.|Trong bài: 出院以后 (sau khi xuất viện), tức là anh ấy đã về rồi.
d|4|大卫每天吃两次药。|1|Mỗi ngày David uống thuốc hai lần.|Trong bài: 每天都吃两次药.
d|2|大卫先吃药，然后吃饭。|0|David uống thuốc trước, sau đó ăn cơm.|Trong bài ngược lại: 先吃饭，然后吃药 (ăn cơm trước, uống thuốc sau).
d|1|大卫在医院住了三天。|1|David nằm viện ba ngày.|Trong bài: 在医院住了三天.
D|我弟弟今年十五岁，一米七五。他每天下课以后都打篮球。昨天他八点睡觉，妈妈问他：“你是不是生病了？”他说：“不是，我太累了。”|Em trai tôi năm nay 15 tuổi, cao 1m75. Ngày nào tan học em cũng chơi bóng rổ. Hôm qua em ngủ lúc 8 giờ, mẹ hỏi: “Có phải con bị ốm không?” Em nói: “Không ạ, con mệt quá thôi.”
d|5|弟弟一米七五。|1|Em trai cao 1m75.|Trong bài: 一米七五. Muốn hỏi số này thì nói 弟弟多高.
d|5|弟弟十七岁。|0|Em trai 17 tuổi.|Trong bài: 十五岁 (15 tuổi).
d|3|弟弟昨天生病了。|0|Hôm qua em trai bị ốm.|Mẹ hỏi 是不是生病了, em trả lời 不是 (không phải), em chỉ mệt.
d|1|弟弟下课以后打篮球。|1|Tan học xong em trai chơi bóng rổ.|Trong bài: 每天下课以后都打篮球.

# hsk2-b3
vt|1|的|这个手机_是_我姐姐_。|3|Chiếc điện thoại này là của chị gái tôi.|“Của chị gái tôi” = 我姐姐的. Đã biết đang nói về điện thoại nên bỏ danh từ, 的 đứng cuối câu.
vt|1|的|昨天_买_在冰箱里_。|2|Đồ mua hôm qua ở trong tủ lạnh.|昨天买的 = thứ đã mua hôm qua. 的 đứng ngay sau động từ, thay cho đồ vật được nhắc đến.
vt|2|一下|你太累了，_休息_吧_。|2|Bạn mệt quá rồi, nghỉ một chút đi.|一下 đứng ngay sau động từ 休息, trước 吧.
vt|2|一下|我能_看_你的报纸_吗？|2|Tôi xem báo của bạn một chút được không?|Động từ + 一下 + tân ngữ: 看 + 一下 + 你的报纸.
vt|3|真|你丈夫做的菜_好吃_啊_！|1|Món chồng bạn nấu ngon thật đấy!|真 đứng trước tính từ 好吃 để khen với cảm xúc.
vt|4|一边|他一边喝咖啡，_看_报纸_。|1|Anh ấy vừa uống cà phê vừa đọc báo.|一边 đứng ngay trước mỗi động từ. Động từ thứ hai là 看.
vt|5|的|我想_买_那条黑色_裙子。|3|Tôi muốn mua chiếc váy màu đen đó.|Màu + 的 + danh từ: 黑色的裙子.
vt|5|件|我_买了一_红色的_衣服。|2|Tôi đã mua một chiếc áo màu đỏ.|Số + lượng từ + màu + 的 + danh từ. 件 đứng ngay sau số 一.
su|1|这块手表是我丈夫。|这块手表是我丈夫的。|这块手表的是我丈夫。~Thành “(người) của đồng hồ này là chồng tôi”, vô lý.|这块手表是的我丈夫。~的 phải đứng sau người sở hữu.|Chiếc đồng hồ này là của chồng tôi.|Thiếu 的 thì câu thành “đồng hồ này là chồng tôi”. Phải có 的 để mang nghĩa “của”.
su|2|你一下看这张照片。|你看一下这张照片。|你看这一下张照片。~一下 không chen vào giữa 这 và 张.|你一下这张照片看。~一下 phải đứng sau động từ, và động từ phải đứng trước tân ngữ.|Bạn xem tấm ảnh này một chút.|一下 luôn đứng SAU động từ: 看一下.
su|3|这个房间真很大！|这个房间真大！|这个房间大真！~真 phải đứng trước tính từ.|这个房间很真大！~Đã dùng 真 thì bỏ 很.|Căn phòng này to thật!|真 và 很 cùng là từ chỉ mức độ, chỉ chọn một. Câu cảm thán dùng 真.
su|4|她一边漂亮一边聪明。|她又漂亮又聪明。|她一边又漂亮又聪明。~Không dùng 一边 với tính từ.|她又漂亮一边聪明。~Không trộn hai cấu trúc với nhau.|Cô ấy vừa xinh vừa thông minh.|一边……一边…… chỉ nối hai HÀNH ĐỘNG. Hai tính từ thì dùng 又……又…… (Buổi 1).
su|5|我有一个红色衣服。|我有一件红色的衣服。|我有一红色的件衣服。~件 phải đứng ngay sau số 一.|我有一件衣服红色的。~Màu phải đứng trước danh từ.|Tôi có một chiếc áo màu đỏ.|衣服 dùng lượng từ 件, và giữa màu với danh từ cần 的.
do|1|Nói gọn lại, bỏ danh từ 手表|这是妈妈的手表。|这是妈妈的。|这是妈妈。~Thành “đây là mẹ”. Phải giữ 的.|这是的妈妈。~的 phải đứng sau 妈妈.|Đây là của mẹ.|Bỏ danh từ sau 的 nhưng phải giữ lại 的.
do|1|Nói gọn lại, bỏ danh từ 裙子|我喜欢红色的裙子。|我喜欢红色的。|我喜欢的红色。~Thành cụm “màu đỏ mà tôi thích”, chưa thành câu.|我喜欢的裙子。~Thành cụm “chiếc váy tôi thích”, mất ý màu đỏ.|Tôi thích cái màu đỏ.|红色的 = cái màu đỏ. 的 thay luôn cho danh từ 裙子.
do|2|Nói nhẹ nhàng, lịch sự hơn với 一下|请你介绍你的公司。|请你介绍一下你的公司。|请你一下介绍你的公司。~一下 không đứng trước động từ.|请你介绍你的一下公司。~一下 không chen vào giữa 你的 và 公司.|Mời bạn giới thiệu một chút về công ty của bạn.|Thêm 一下 ngay sau động từ 介绍 để lời nhờ mềm hơn.
do|3|Đổi thành câu cảm thán với 真|这张床很大。|这张床真大！|真这张床大！~真 phải đứng trước tính từ, không đứng đầu câu.|这张床真很大！~Thay 很 bằng 真, không dùng cả hai.|Chiếc giường này to thật!|Thay 很 (trung tính) bằng 真 (có cảm xúc).
do|4|Ghép hai câu, hai việc làm cùng lúc|姐姐听音乐。姐姐做饭。|姐姐一边听音乐一边做饭。|姐姐听一边音乐做一边饭。~一边 phải đứng trước động từ.|姐姐一边听音乐和做饭。~Không dùng 和, phải có 一边 thứ hai.|Chị gái vừa nghe nhạc vừa nấu cơm.|Một chủ ngữ, đặt 一边 trước từng động từ 听 và 做.
do|5|Đặt câu hỏi cho phần chỉ màu 粉色|她的裙子是粉色的。|她的裙子是什么颜色的？|她的裙子是颜色什么的？~什么 phải đứng trước 颜色.|她的裙子是谁的？~谁的 hỏi của ai, không hỏi màu.|Váy của cô ấy màu gì?|Thay 粉色 bằng 什么颜色, giữ nguyên 是……的.
di|1|左边 那 把 椅子 是 我 的|件 杯|Cái ghế bên trái kia là của tôi.|椅子 đi với lượng từ 把. Cuối câu 我的 = của tôi.
di|1|这 杯 牛奶 是 谁 的|吗 把|Cốc sữa này là của ai?|谁的 = của ai. Đã có 谁 nên không thêm 吗.
di|2|我 问 一下 医生|真 一边|Tôi hỏi bác sĩ một chút.|Động từ 问 + 一下 + tân ngữ 医生.
di|3|你 的 房子 真 漂亮|多 一下|Nhà của bạn đẹp thật!|真 đứng ngay trước tính từ 漂亮.
di|4|他们 一边 喝 咖啡 一边 说话|又 和|Họ vừa uống cà phê vừa nói chuyện.|喝咖啡 và 说话 là hai hành động nên dùng 一边……一边…….|他们一边说话一边喝咖啡
di|5|床 上 有 一 件 白色 的 衣服|张 把|Trên giường có một chiếc áo màu trắng.|一 + 件 + 白色 + 的 + 衣服. 张 dùng cho giường, bàn; 把 dùng cho ghế.
di|5|我 丈夫 喜欢 黑色 的 手表|件 张|Chồng tôi thích đồng hồ màu đen.|Màu 黑色 + 的 đứng trước danh từ 手表, ngược với tiếng Việt.
no|1|这把椅子不是我的，|是我同学的。|是我同学。~Thiếu 的 nên thành “là bạn học tôi”.|是我的。~Trái với vế trước “không phải của tôi”.|Cái ghế này không phải của tôi, là của bạn học tôi.|Vế trước có 我的 thì vế sau cũng cần 的 để giữ nghĩa “của”.
no|2|这个字我不认识，|我问一下老师。|我一下问老师。~一下 phải đứng sau 问.|我是一下老师。~是 không đi với 一下.|Chữ này tôi không biết, để tôi hỏi cô giáo một chút.|Không biết chữ nên hỏi thầy cô. 问一下 = hỏi một chút.
no|3|外面真冷啊！|我们回家吧。|我们去外面坐吧。~Ngoài trời lạnh thì không rủ ra ngoài ngồi.|我们真回家。~真 đứng trước tính từ, câu này dùng sai.|Bên ngoài lạnh thật! Chúng ta về nhà đi.|真冷 cho thấy người nói khó chịu vì lạnh, nên muốn về nhà.
no|4|他一边走路，|一边听音乐。|一边很高。~很高 là tính từ, không phải hành động.|又听音乐。~一边 phải đi với 一边.|Anh ấy vừa đi bộ vừa nghe nhạc.|Vế sau cần 一边 + một hành động khác.
no|5|我不喜欢红色，|我要买黑色的。|我要买红色的。~Không thích màu đỏ thì không mua cái màu đỏ.|我要买颜色的。~Chưa nói màu nào.|Tôi không thích màu đỏ, tôi muốn mua cái màu đen.|黑色的 = cái màu đen, bỏ danh từ sau 的.
da|1|这些报纸是谁的？|是我爸爸的。|是我爸爸。~Thiếu 的 nên thành “là bố tôi”.|在桌子上。~Hỏi của ai, không hỏi ở đâu.|Những tờ báo này của ai? / Của bố tôi.|谁的 hỏi chủ sở hữu, trả lời bằng người + 的.
da|2|我能看一下你的手机吗？|可以，你看吧。|我一下看。~Người trả lời không phải người muốn xem, trật tự cũng sai.|手机两千块。~Hỏi xin xem, không hỏi giá.|Tôi xem điện thoại của bạn một chút được không? / Được, bạn xem đi.|能……吗 xin phép, trả lời bằng 可以 (được).
da|3|你看，这是我的新手表。|真好看！|真手表！~真 đứng trước tính từ, không đứng trước danh từ như thế này.|现在八点。~Bạn khoe đồng hồ mới, không hỏi giờ.|Nhìn này, đồng hồ mới của tôi. / Đẹp thật!|Được khoe đồ mới thì khen bằng 真 + tính từ.
da|4|你做饭的时候做什么？|我一边做饭一边听音乐。|我一边做饭一边好吃。~好吃 là tính từ, không phải hành động.|我做的饭很好吃。~Hỏi làm gì lúc nấu, không hỏi món ăn thế nào.|Lúc nấu cơm bạn làm gì? / Tôi vừa nấu vừa nghe nhạc.|Hai việc cùng lúc dùng 一边……一边…….
da|5|你想买什么颜色的杯子？|粉色的。|一件。~Đây là số lượng, lại sai lượng từ của cốc.|两百块。~Đây là giá tiền.|Bạn muốn mua cốc màu gì? / Màu hồng.|什么颜色 hỏi màu. Trả lời gọn bằng màu + 的.
ng|1|红色的是我的，黑色的是她的。|Cái màu đỏ là của tôi, cái màu đen là của cô ấy.|Cái màu đen là của tôi, cái màu đỏ là của cô ấy.|Tôi thích màu đỏ, cô ấy thích màu đen.|红色的……我的: cái màu đỏ của tôi. Nghe kỹ màu nào đi với người nào.
ng|2|请你等一下，我接电话。|Bạn đợi một chút, tôi nghe điện thoại.|Bạn đừng đợi, tôi đang gọi điện.|Bạn gọi điện cho tôi một chút.|等一下 = đợi một chút. 接电话 = nghe máy.
ng|3|今天真热啊！|Hôm nay nóng thật!|Hôm nay không nóng.|Hôm nay có nóng không?|真热 = nóng thật, câu cảm thán.
ng|4|弟弟一边吃饭一边看电视。|Em trai vừa ăn cơm vừa xem tivi.|Em trai ăn cơm xong mới xem tivi.|Em trai không ăn cơm, chỉ xem tivi.|一边……一边…… = hai việc cùng lúc.
ng|5|桌子上有一杯咖啡和两张报纸。|Trên bàn có một cốc cà phê và hai tờ báo.|Trên bàn có hai cốc cà phê và một tờ báo.|Trên ghế có một cốc cà phê và hai tờ báo.|一杯 = một cốc, 两张 = hai tờ, 桌子 = bàn.
P
p|5|今天是我的生日，丈夫送我一{件/张/把}红色的衣服。|Hôm nay là sinh nhật tôi, chồng tặng tôi một chiếc áo màu đỏ.|衣服 (quần áo) dùng lượng từ 件. 张 cho giường, bàn; 把 cho ghế.
p|3|这件衣服{真/一下/一边}漂亮！|Chiếc áo này đẹp thật!|Trước tính từ 漂亮 trong câu cảm thán cần 真.
p|1|黑色的手表是姐姐{的/真/件}，不是我的。|Chiếc đồng hồ màu đen là của chị gái, không phải của tôi.|姐姐的 = của chị gái. Vế sau có 我的 để so sánh.
p|2|妈妈说：“你们等{一下/一边/的}，我去厨房。”|Mẹ nói: “Các con đợi một chút, mẹ vào bếp.”|Sau động từ 等 cần 一下: đợi một chút.
p|4|我们一边喝茶{一边/一下/真}说话。|Chúng tôi vừa uống trà vừa nói chuyện.|Đã có 一边喝茶 thì trước động từ 说话 cũng cần 一边.
p|5|我家里有很多白色{的/件/张}花。|Nhà tôi có rất nhiều hoa màu trắng.|Màu + 的 + danh từ: 白色的花.
D|这是我的房间，前边有一个小公园。房间里边有一张白色的床，床旁边有两把椅子，黑色的是我的，粉色的是妹妹的。妹妹每天都一边喝牛奶一边看书。|Đây là phòng của tôi, phía trước có một công viên nhỏ. Trong phòng có một chiếc giường màu trắng, cạnh giường có hai cái ghế, cái màu đen là của tôi, cái màu hồng là của em gái. Ngày nào em gái cũng vừa uống sữa vừa đọc sách.
d|5|床是白色的。|1|Giường màu trắng.|Trong bài: 一张白色的床.
d|1|黑色的椅子是妹妹的。|0|Cái ghế màu đen là của em gái.|Trong bài: 黑色的是我的 (cái màu đen là của tôi). Của em gái là cái màu hồng.
d|4|妹妹喝牛奶的时候也看书。|1|Lúc uống sữa em gái cũng đọc sách.|一边喝牛奶一边看书 = hai việc làm cùng lúc.
d|5|房间里有两张床。|0|Trong phòng có hai chiếc giường.|Trong bài là 一张床 (một giường) và 两把椅子 (hai ghế). Lượng từ 张 / 把 giúp phân biệt.
D|姐姐在商店看见一条黑色的裙子，她说：“真漂亮！我能看一下吗？”服务员说：“可以，这条两千块。”姐姐说：“真贵啊！我不买了，谢谢。”|Chị gái thấy một chiếc váy màu đen ở cửa hàng, chị nói: “Đẹp thật! Tôi xem một chút được không?” Nhân viên nói: “Được ạ, chiếc này 2000 tệ.” Chị nói: “Đắt thật! Tôi không mua nữa, cảm ơn.”
d|5|那条裙子是黑色的。|1|Chiếc váy đó màu đen.|Trong bài: 一条黑色的裙子.
d|3|姐姐觉得裙子不好看。|0|Chị gái thấy chiếc váy không đẹp.|Trong bài chị khen 真漂亮 (đẹp thật).
d|2|姐姐想看一下裙子。|1|Chị gái muốn xem chiếc váy một chút.|Trong bài: 我能看一下吗？
d|3|姐姐买了这条裙子。|0|Chị gái đã mua chiếc váy này.|Trong bài: 真贵啊！我不买了 (đắt thật, tôi không mua nữa).

# hsk2-b4
vt|1|是|我们_昨天晚上_到北京_的。|1|Chúng tôi đến Bắc Kinh vào tối hôm qua.|是 đứng ngay trước phần được nhấn mạnh, ở đây là thời gian 昨天晚上.
vt|1|的|这些照片是我朋友_照_，很漂亮_。|2|Những bức ảnh này do bạn tôi chụp, rất đẹp.|是 + người làm + động từ + 的: 是我朋友照的. 的 đứng sau động từ 照.
vt|2|不是|我_一个人_来_的，是和同学一起来的。|1|Tôi không đến một mình, mà đến cùng bạn học.|不是 đứng trước phần bị phủ định 一个人 (một mình).
vt|3|的时候|我_睡觉_不_喜欢听音乐。|2|Lúc ngủ tôi không thích nghe nhạc.|Động từ + 的时候: 睡觉的时候 = lúc ngủ. Tiếng Việt để “lúc” ở trước, tiếng Trung để ở sau.
vt|4|已经|电影_开始_半个小时_了。|1|Phim đã bắt đầu được nửa tiếng rồi.|已经 (đã) đứng trước động từ 开始, cuối câu có 了.
vt|4|了|他儿子_已经_上大学_。|3|Con trai anh ấy đã học đại học rồi.|已经……了: 了 đứng cuối câu.
vt|5|多长时间|你_学汉语_学了_？|3|Bạn học tiếng Trung bao lâu rồi?|Thời lượng đứng sau động từ + 了, nên câu hỏi 多长时间 cũng đứng ở đó: 学了多长时间.
vt|6|一边|爸爸一边开车_听_音乐_。|1|Bố vừa lái xe vừa nghe nhạc.|一边 thứ hai đứng trước động từ thứ hai là 听.
su|1|他是坐火车来。|他是坐火车来的。|他坐是火车来的。~是 phải đứng trước cả cụm 坐火车.|他是来的坐火车。~Cách đi 坐火车 phải đứng trước động từ 来.|Anh ấy đến bằng tàu hỏa.|Nhấn mạnh cách thức của việc đã xảy ra thì phải đủ cặp 是……的. Câu sai thiếu 的.
su|2|这个礼物没是我买的。|这个礼物不是我买的。|这个礼物是不我买的。~Phải nói 不是.|这个礼物是我不买的。~不 phải đứng trước 是, không đứng trước động từ.|Món quà này không phải do tôi mua.|是 luôn phủ định bằng 不, không bao giờ dùng 没.
su|3|时候我五岁，开始学游泳。|我五岁的时候，开始学游泳。|我的五岁时候，开始学游泳。~的 phải đứng trước 时候: 五岁的时候.|我五岁时候的，开始学游泳。~Đúng thứ tự là 的 + 时候.|Lúc năm tuổi, tôi bắt đầu học bơi.|的时候 đứng sau mốc thời gian: 五岁 + 的时候.
su|4|我已经没吃饭。|我还没吃饭。|我没已经吃饭了。~没 và 已经 không đi cùng nhau.|我还没吃饭了。~Có 没 (chưa) thì không dùng 了 ở cuối.|Tôi vẫn chưa ăn cơm.|已经 (đã rồi) trái nghĩa với “chưa”. Nói “vẫn chưa” dùng 还没 + động từ.
su|5|我买了二本书。|我买了两本书。|我买了两书。~Thiếu lượng từ 本.|我买了本两书。~Số phải đứng trước lượng từ.|Tôi đã mua hai quyển sách.|Trước lượng từ dùng 两, không dùng 二. 二 dùng khi đếm số và thứ tự: 二月, 第二.
su|5|你在上海住了几时间？|你在上海住了多长时间？|你在上海多长时间住了？~Thời lượng phải đứng sau động từ 住了.|你在上海住了时间多长？~Phải nói liền 多长时间.|Bạn đã ở Thượng Hải bao lâu?|“Bao lâu” = 多长时间. 几 phải có đơn vị cụ thể: 几年, 几天.
su|6|妹妹一边唱歌一边漂亮。|妹妹一边唱歌一边跳舞。|妹妹一边唱歌一边很高兴。~很高兴 là trạng thái, không phải hành động.|妹妹唱一边歌跳一边舞。~一边 phải đứng trước động từ.|Em gái vừa hát vừa nhảy.|Sau 一边 phải là động từ. 漂亮 là tính từ nên sai.
do|1|Nhấn mạnh thời gian 上个月 bằng 是……的|他上个月结婚了。|他是上个月结婚的。|他上个月是结婚的。~是 phải đứng trước phần nhấn mạnh là 上个月.|他是上个月结婚了。~Phải thay 了 bằng 的.|Anh ấy kết hôn vào tháng trước.|Đặt 是 trước 上个月, đổi 了 thành 的 ở cuối.
do|1|Đặt câu hỏi cho phần chỉ cách đi|她是坐出租车来的。|她是怎么来的？|她是什么时候来的？~Hỏi thời gian, không hỏi cách đi.|她是怎么来了？~Đi với 是 phải là 的, không phải 了.|Cô ấy đến bằng cách nào?|Thay 坐出租车 bằng 怎么 (bằng cách nào), giữ 是……的.
do|2|Đổi thành câu phủ định|这张照片是在学校照的。|这张照片不是在学校照的。|这张照片没是在学校照的。~是 không phủ định bằng 没.|这张照片是在学校不照的。~不 phải đứng trước 是.|Bức ảnh này không phải chụp ở trường.|Thêm 不 trước 是. Bức ảnh vẫn được chụp, chỉ là không ở trường.
do|3|Ghép hai câu, dùng 的时候 (lúc)|我到公司。同事在打电话。|我到公司的时候，同事在打电话。|的时候我到公司，同事在打电话。~的时候 phải đứng sau 到公司.|我到的时候公司，同事在打电话。~Không tách 到 và 公司.|Lúc tôi đến công ty, đồng nghiệp đang gọi điện.|Mốc thời gian 我到公司 + 的时候, rồi đến việc chính.
do|4|Đổi “chưa” thành “đã … rồi”|他还没起床。|他已经起床了。|他已经没起床了。~Vẫn còn 没 (chưa).|他起床已经了。~已经 phải đứng trước động từ.|Anh ấy đã dậy rồi.|Thay 还没 bằng 已经 và thêm 了 ở cuối câu.
do|5|Đặt câu hỏi cho phần 两个小时|我看了两个小时电视。|你看了多长时间电视？|你几点看了电视？~几点 hỏi mấy giờ, không hỏi bao lâu.|你看了几个电视？~Thành hỏi mấy cái tivi.|Bạn đã xem tivi bao lâu?|两个小时 là khoảng thời gian, thay bằng 多长时间 đúng chỗ đó.
do|6|Ghép hai việc làm cùng lúc|老师说话。老师写字。|老师一边说话一边写字。|老师说话一边，写字一边。~一边 phải đứng trước động từ.|老师一边说话的时候写字。~Không trộn 一边 với 的时候 như vậy.|Thầy giáo vừa nói vừa viết chữ.|Đặt 一边 trước 说话 và trước 写字.
di|1|我们 是 在 大学 认识 的|了 没|Chúng tôi quen nhau ở trường đại học.|Nhấn mạnh nơi chốn: 是 + 在大学 + động từ + 的.
di|2|这 个 电话 不是 我 打 的|了 没|Cuộc điện thoại này không phải do tôi gọi.|Phủ định: 不是 + người + động từ + 的.
di|3|她 不 高兴 的 时候 不 说话|已经 没|Lúc không vui, cô ấy không nói chuyện.|不高兴 + 的时候 = lúc không vui. Nói thói quen nên phủ định bằng 不.|不高兴的时候她不说话
di|4|我 已经 认识 他 两 年 了|二 还|Tôi đã quen anh ấy hai năm rồi.|两年 = hai năm, dùng 两 vì là số lượng. Cuối câu có 了.
di|5|你 在 这儿 工作 了 多长时间|几 吗|Bạn đã làm việc ở đây bao lâu?|Nơi chốn 在这儿 đứng trước động từ, thời lượng 多长时间 đứng sau động từ + 了. Có từ để hỏi nên bỏ 吗.
di|5|她 有 两 个 儿子|二 的|Cô ấy có hai con trai.|Trước lượng từ 个 dùng 两.
di|6|司机 一边 开车 一边 听 音乐|又 和|Tài xế vừa lái xe vừa nghe nhạc.|Hai hành động cùng lúc của một người: 一边……一边…….|司机一边听音乐一边开车
no|1|这个菜真好吃，|是谁做的？|是谁做了？~Đi với 是 phải là 的.|谁是做的菜？~谁 phải đứng sau 是, trước động từ.|Món này ngon thật, ai nấu thế?|Món ăn đã nấu xong, muốn hỏi người làm thì dùng 是谁……的.
no|2|我不是坐飞机来的，|我是坐火车来的。|我是坐飞机来的。~Trái với vế trước.|我没坐火车来的。~Không nêu được cách đi đúng.|Tôi không đến bằng máy bay, tôi đến bằng tàu hỏa.|不是……的 phủ định ý sai, 是……的 nói lại ý đúng.
no|3|下雨的时候，|我不喜欢出去。|天气非常好，没有雨。~Đang mưa thì không thể không có mưa.|我时候在家。~时候 không đứng một mình như thế.|Lúc trời mưa, tôi không thích ra ngoài.|Vế trước cho hoàn cảnh, vế sau nói việc hợp với hoàn cảnh đó.
no|4|你不用给他打电话了，|他已经来了。|他已经没来。~已经 không đi với 没.|他还没到，你快打吧。~Trái với ý “không cần gọi”.|Bạn không cần gọi cho anh ấy nữa, anh ấy đến rồi.|Lý do không cần gọi là người ấy đã đến: 已经来了.
no|5|我学汉语的时间不长，|只学了两个月。|只学了二个月。~Trước lượng từ 个 phải dùng 两.|已经学了二十年了。~20 năm thì không phải là thời gian ngắn.|Tôi học tiếng Trung chưa lâu, mới học hai tháng.|不长 (không dài) hợp với 两个月. Hai tháng = 两个月.
no|6|他不会一边开车，|一边打电话。|一边很忙。~很忙 không phải hành động.|又打电话。~一边 phải đi với 一边.|Anh ấy sẽ không vừa lái xe vừa gọi điện.|Vế sau cần 一边 + hành động thứ hai.
da|1|你是什么时候来中国的？|去年九月来的。|坐飞机来的。~Đây là cách đi, không phải thời gian.|我来中国学习。~Đây là mục đích.|Bạn đến Trung Quốc khi nào? / Tháng 9 năm ngoái.|Hỏi 什么时候 trong câu 是……的, trả lời thời gian + động từ + 的.
da|2|这个字是你写的吗？|不是，是我弟弟写的。|不是，是我写的。~Nói “không phải” rồi lại nói là mình viết.|没是，是我弟弟写的。~Phải nói 不是.|Chữ này do bạn viết à? / Không, em trai tôi viết.|Phủ định rồi nói lại người làm đúng bằng 是……的.
da|3|你什么时候开始学汉语的？|上大学的时候。|两年。~Đây là khoảng thời gian, không phải thời điểm.|在大学里。~Đây là nơi chốn.|Bạn bắt đầu học tiếng Trung khi nào? / Lúc học đại học.|什么时候 hỏi thời điểm, trả lời bằng …… 的时候.
da|4|孩子睡觉了吗？|已经睡了。|已经没睡。~已经 không đi với 没.|睡觉非常好。~Không trả lời đã ngủ hay chưa.|Con ngủ chưa? / Ngủ rồi.|……了吗 hỏi việc đã xong chưa. Trả lời: 已经……了 hoặc 还没…….
da|5|你昨天看书看了多长时间？|看了两个小时。|看了两本书。~Đây là số sách, không phải thời gian.|晚上八点看的。~Đây là thời điểm.|Hôm qua bạn đọc sách bao lâu? / Đọc hai tiếng.|多长时间 hỏi bao lâu, trả lời bằng khoảng thời gian: 两个小时.
da|5|你的生日是几月几号？|十二月二号。|十两月两号。~Ngày tháng dùng 二, không dùng 两.|两个月。~Đây là khoảng thời gian “hai tháng”.|Sinh nhật bạn ngày mấy tháng mấy? / Ngày 2 tháng 12.|Ngày tháng là số thứ tự nên dùng 二: 十二月二号.
ng|1|我是和朋友一起去的。|Tôi đi cùng với bạn.|Tôi đi một mình.|Tôi sẽ đi cùng với bạn.|是……的 nói về việc đã xảy ra, nhấn mạnh đi cùng ai.
ng|2|这个蛋糕不是我妈妈做的。|Cái bánh này không phải do mẹ tôi làm.|Cái bánh này là mẹ tôi làm.|Mẹ tôi không biết làm bánh.|不是……的 phủ định người làm, bánh vẫn đã được làm.
ng|3|他打电话的时候我在睡觉。|Lúc anh ấy gọi điện thì tôi đang ngủ.|Tôi gọi điện lúc anh ấy đang ngủ.|Anh ấy gọi điện xong thì tôi đi ngủ.|他打电话 + 的时候: anh ấy là người gọi, tôi là người ngủ.
ng|4|我们已经吃饭了。|Chúng tôi ăn cơm rồi.|Chúng tôi vẫn chưa ăn cơm.|Chúng tôi đang ăn cơm.|已经……了 = đã … rồi.
ng|5|他工作了两个小时。|Anh ấy đã làm việc hai tiếng.|Anh ấy làm việc lúc hai giờ.|Anh ấy đã làm việc hai ngày.|两个小时 = hai tiếng (khoảng thời gian). 两点 mới là hai giờ.
ng|6|她一边写字一边说话。|Cô ấy vừa viết chữ vừa nói chuyện.|Cô ấy viết chữ xong mới nói chuyện.|Cô ấy thích viết chữ hơn nói chuyện.|一边……一边…… = hai việc cùng lúc.
P
p|1|我和我的同学小王是在大学认识{的/了/吗}。|Tôi và bạn học Tiểu Vương quen nhau ở trường đại học.|Đã có 是 nhấn mạnh nơi chốn 在大学 thì cuối câu phải là 的.
p|3|第一次看见她的{时候/时间/小时}，她在看书。|Lần đầu nhìn thấy cô ấy, cô ấy đang đọc sách.|……的时候 = lúc. 时间 là thời gian nói chung, 小时 là tiếng đồng hồ.
p|6|她一边看书一边{听音乐/漂亮/很高}。|Cô ấy vừa đọc sách vừa nghe nhạc.|Sau 一边 phải là hành động. 漂亮 và 很高 chỉ là tính chất.
p|2|我们{不是/没/已经}朋友介绍认识的，是我自己去问她名字的。|Chúng tôi không phải do bạn bè giới thiệu mà quen, chính tôi đến hỏi tên cô ấy.|Vế sau có 是……的 nêu ý đúng nên vế trước là 不是……的. Không nói 没……的.
p|4|现在我们{已经/还没/不是}认识五年了。|Bây giờ chúng tôi đã quen nhau 5 năm rồi.|Câu có thời lượng và kết thúc bằng 了 nên cần 已经.
p|5|我们每个月都一起吃{两/二/第二}次饭。|Tháng nào chúng tôi cũng ăn cùng nhau hai bữa.|Trước lượng từ 次 (lần) dùng 两 để nói số lượng hai.
D|昨天是我儿子的生日，他已经八岁了。桌子上有一个大蛋糕，不是买的，是他妈妈做的。我送了他两本书。我们唱歌的时候，他非常高兴。|Hôm qua là sinh nhật con trai tôi, cháu đã tám tuổi rồi. Trên bàn có một chiếc bánh to, không phải mua mà do mẹ cháu làm. Tôi tặng cháu hai quyển sách. Lúc chúng tôi hát, cháu rất vui.
d|4|儿子八岁了。|1|Con trai tám tuổi rồi.|Trong bài: 他已经八岁了.
d|2|蛋糕是在商店买的。|0|Bánh được mua ở cửa hàng.|Trong bài: 不是买的 (không phải mua).
d|1|蛋糕是妈妈做的。|1|Bánh do mẹ làm.|Trong bài: 是他妈妈做的.
d|3|唱歌的时候，儿子不高兴。|0|Lúc hát, con trai không vui.|Trong bài: 我们唱歌的时候，他非常高兴 (rất vui).
d|5|爸爸送了儿子一本书。|0|Bố tặng con trai một quyển sách.|Trong bài là 两本书 (hai quyển).
da|6|你是怎么学汉语的？|一边看电视一边学的。|一边汉语一边电视。~Sau 一边 phải là động từ, không phải danh từ.|学了两年了。~Đây là học bao lâu, không phải học bằng cách nào.|Bạn học tiếng Trung bằng cách nào? / Vừa xem tivi vừa học.|怎么 hỏi cách làm. Hai việc cùng lúc: 一边看电视一边学.
D|上大学的时候，我一边学习一边工作。我和我丈夫是在公司认识的，那时候他已经工作三年了。我们是去年二月结婚的。|Lúc học đại học, tôi vừa học vừa làm. Tôi và chồng quen nhau ở công ty, lúc đó anh ấy đã đi làm được ba năm rồi. Chúng tôi kết hôn vào tháng 2 năm ngoái.
d|6|她上大学的时候也工作。|1|Lúc học đại học cô ấy cũng đi làm.|Trong bài: 一边学习一边工作 (vừa học vừa làm).
d|1|他们是在大学认识的。|0|Họ quen nhau ở trường đại học.|Trong bài: 是在公司认识的 (quen ở công ty).
d|4|那时候她丈夫还没工作。|0|Lúc đó chồng cô ấy chưa đi làm.|Trong bài: 他已经工作三年了 (đã đi làm ba năm rồi).
d|1|他们是二月结婚的。|1|Họ kết hôn vào tháng 2.|Trong bài: 是去年二月结婚的.

# hsk2-b5
vt|1|就|你喜欢这件衣服，_买_这件_吧。|1|Bạn thích chiếc áo này thì mua luôn chiếc này đi.|就 (thì) đứng ở vế sau, ngay trước động từ 买.
vt|1|就|外面下雨了，我们_在家_吃饭_吧。|1|Bên ngoài mưa rồi, vậy chúng ta ăn ở nhà đi.|就 đứng sau chủ ngữ 我们, trước 在家吃饭 để đưa ra quyết định.
vt|2|还|我的汉语_不错_，就是_写字不好。|1|Tiếng Trung của tôi cũng khá, chỉ là viết chữ chưa đẹp.|还 + 不错 = cũng khá. 还 đứng trước 不错.
vt|3|有点儿|我_觉得_这条裙子_长。|3|Tôi thấy chiếc váy này hơi dài.|有点儿 đứng ngay trước tính từ 长.
vt|3|有点儿|他今天_不_高兴_。|1|Hôm nay anh ấy hơi không vui.|有点儿 đứng trước cả cụm phủ định 不高兴.
vt|4|吧|时间不早了，我们_回家_休息_。|3|Không còn sớm nữa, chúng ta về nhà nghỉ đi.|吧 đứng cuối câu để rủ, đề nghị.
vt|4|吧|你_还没_吃饭_？|3|Chắc bạn chưa ăn cơm nhỉ?|吧 đứng cuối câu để đoán và chờ người nghe xác nhận.
vt|5|少|你要_喝_一点儿_啤酒。|1|Bạn nên uống ít bia thôi.|少 đứng TRƯỚC động từ 喝: 少喝一点儿. Tiếng Việt nói “uống ít”, tiếng Trung nói “ít uống”.
vt|5|多了|肉吃_，_对身体_不好。|1|Ăn nhiều thịt quá không tốt cho sức khỏe.|Động từ + 多了 = làm quá nhiều: 吃多了.
su|1|就你不想去，别去了。|你不想去，就别去了。|你不想去，别就去了。~就 phải đứng trước 别.|你不想去，别去就了。~就 không đứng sau động từ.|Bạn không muốn đi thì đừng đi nữa.|Vế đầu nêu tình huống, 就 mở đầu phần kết luận ở vế sau.
su|2|这个菜可以还，也不贵。|这个菜还可以，也不贵。|这个菜很还可以，也不贵。~还可以 đã chỉ mức độ, không thêm 很.|这个菜可以，还不贵也。~也 phải đứng trước 不贵.|Món này cũng được, cũng không đắt.|Nói “cũng tạm được” luôn là 还可以, 还 đứng trước.
su|3|这个杯子一点儿小。|这个杯子有点儿小。|这个杯子小有点儿。~有点儿 phải đứng trước tính từ.|这个杯子有点儿很小。~Đã “hơi” thì không “rất”, bỏ 很.|Cái cốc này hơi nhỏ.|有点儿 + tính từ = hơi. 一点儿 đứng SAU tính từ hoặc động từ: 大一点儿, 少喝一点儿.
su|4|吧我们去吃火锅！|我们去吃火锅吧！|我们吧去吃火锅！~吧 không đứng sau chủ ngữ khi rủ rê.|我们去吧吃火锅！~吧 phải đứng cuối cả câu.|Chúng ta đi ăn lẩu đi!|吧 luôn đứng cuối câu.
su|5|冰淇淋吃多了身体对不好。|冰淇淋吃多了对身体不好。|冰淇淋吃多了不好对身体。~对身体 phải đứng trước 不好.|冰淇淋多了吃对身体不好。~多了 phải đứng sau động từ 吃.|Ăn nhiều kem không tốt cho sức khỏe.|对 + 身体 + 不好: 对 đứng trước danh từ chịu ảnh hưởng. Tiếng Việt nói “không tốt cho sức khỏe”, tiếng Trung đảo lại.
su|5|你要喝一点儿少咖啡。|你要少喝一点儿咖啡。|你要喝少一点儿咖啡。~少 phải đứng trước động từ 喝.|你少要喝一点儿咖啡。~少 đứng ngay trước 喝, không đứng trước 要.|Bạn nên uống bớt cà phê.|少 + động từ + 一点儿: 少喝一点儿.
do|1|Ghép hai câu, thêm 就 để ra quyết định|外面太冷了。我们在家吃吧。|外面太冷了，我们就在家吃吧。|外面太冷了，就我们在家吃吧。~就 phải đứng sau chủ ngữ 我们.|外面太冷了，我们在家吃就吧。~就 phải đứng trước động từ.|Bên ngoài lạnh quá, vậy chúng ta ăn ở nhà đi.|就 đứng sau chủ ngữ của vế thứ hai, trước phần quyết định.
do|2|Đổi từ “rất ngon” thành “cũng tạm được”|这条鱼很好吃。|这条鱼还可以。|这条鱼非常好吃。~非常 còn mạnh hơn 很.|这条鱼可以还。~还 phải đứng trước 可以.|Món cá này cũng tạm được.|还可以 là khen vừa phải, thấp hơn 很好吃.
do|3|Đổi “rất nhỏ” thành “hơi nhỏ”|这个房间很小。|这个房间有点儿小。|这个房间一点儿小。~一点儿 không đứng trước tính từ.|这个房间小有点儿。~有点儿 phải đứng trước 小.|Căn phòng này hơi nhỏ.|Thay 很 bằng 有点儿, đúng vị trí trước tính từ.
do|4|Đổi thành lời rủ|我们去打球。|我们去打球吧！|我们去打球吗？~吗 là câu hỏi có hay không, không phải lời rủ.|我们吧去打球！~吧 phải ở cuối câu.|Chúng ta đi đánh bóng đi!|Thêm 吧 ở cuối câu.
do|4|Đổi thành câu đoán “chắc là … nhỉ”|他是你哥哥。|他是你哥哥吧？|他是你吧哥哥？~吧 không chen vào giữa câu.|他就是你哥哥。~Đây là câu khẳng định chắc chắn, không phải đoán.|Anh ấy là anh trai bạn nhỉ?|吧 ở cuối câu hỏi cho thấy người nói đã đoán được phần nào.
do|5|Đổi thành lời khuyên “bớt … đi”|你每天喝很多奶茶。|你少喝一点儿奶茶吧。|你多喝一点儿奶茶吧。~多 là khuyên uống nhiều lên, ngược ý.|你喝少奶茶一点儿吧。~少 phải trước 喝, 一点儿 phải ngay sau 喝.|Bạn uống bớt trà sữa đi.|少 + 喝 + 一点儿 + đồ uống + 吧.
do|5|Nói lại bằng 对身体不好|他常常吃很多甜品。|甜品吃多了对身体不好。|甜品吃多了对不好身体。~不好 phải đứng sau 身体.|甜品多了吃对身体不好。~多了 phải đứng sau 吃.|Ăn nhiều đồ ngọt không tốt cho sức khỏe.|Món ăn + động từ + 多了 + 对身体不好.
di|1|你 喜欢 就 买 吧|还 吗|Bạn thích thì mua đi.|Tình huống 你喜欢 + 就 + hành động 买 + 吧.
di|2|这 家 饭馆 的 海鲜 还 不错|就 一点儿|Hải sản của quán này cũng khá ngon.|还不错 = cũng khá. 家 là lượng từ của 饭馆.
di|3|我 觉得 这 杯 茶 有点儿 热|一点儿 吧|Tôi thấy cốc trà này hơi nóng.|有点儿 đứng trước tính từ 热. 一点儿 không đứng ở vị trí đó.
di|4|你 是 他 的 同学 吧|就 多|Chắc bạn là bạn học của anh ấy nhỉ?|吧 ở cuối câu để đoán và chờ xác nhận.
di|5|你 多 吃 一点儿 蔬菜 吧|少 有点儿|Bạn ăn nhiều rau lên một chút đi.|多 đứng trước động từ: 多吃一点儿 = ăn nhiều thêm một chút.
di|5|水果 吃 多 了 也 不 好|有点儿 就|Ăn nhiều hoa quả quá cũng không tốt.|吃多了 = ăn quá nhiều. 也 đứng trước 不好.
no|1|家里没有菜了，|我们就去外面吃吧。|我们就在家做菜吧。~Hết thức ăn thì không nấu ở nhà được.|就我们去外面吃吧。~就 phải đứng sau chủ ngữ 我们.|Nhà hết thức ăn rồi, vậy chúng ta ra ngoài ăn đi.|Vế đầu là lý do, 就 dẫn ra cách giải quyết.
no|2|那个电影还可以，|就是有点儿长。|是最不好看的。~还可以 là tạm được, không phải tệ nhất.|就是一点儿长。~Trước tính từ phải dùng 有点儿.|Bộ phim đó cũng được, chỉ là hơi dài.|Khen vừa phải bằng 还可以, rồi thêm một điểm chưa vừa ý với 就是有点儿…….
no|3|今天我有点儿累，|不去打球了。|想去跑步和打球。~Đang mệt thì không hợp với việc chơi thể thao.|也一点儿累。~一点儿 không đứng trước tính từ.|Hôm nay tôi hơi mệt, không đi đánh bóng nữa.|有点儿累 là lý do để không đi.
no|4|已经晚上十二点了，|快睡觉吧！|快去上课吧！~Nửa đêm không có giờ học.|快吧睡觉！~吧 phải đứng cuối câu.|Đã 12 giờ đêm rồi, mau ngủ đi!|吧 cuối câu để khuyên, giục.
no|5|你少吃一点儿甜品，|吃多了对身体不好。|多吃对身体很好。~Trái với lời khuyên ăn ít.|吃多了身体对不好。~对 phải đứng trước 身体.|Bạn ăn bớt đồ ngọt đi, ăn nhiều không tốt cho sức khỏe.|Lời khuyên 少吃 đi với lý do 吃多了……不好.
da|1|妈妈，我想吃面条。|好，今天就吃面条吧。|面条是中国菜。~Con muốn ăn mì, không hỏi mì là gì.|今天吃面条就吧。~就 phải đứng trước động từ 吃.|Mẹ ơi, con muốn ăn mì. / Được, vậy hôm nay ăn mì nhé.|Nghe ý muốn rồi quyết định theo: 就……吧.
da|2|你觉得这家饭馆的菜怎么样？|还可以。|可以吃。~Nghĩa là “ăn được”, không phải nhận xét ngon hay không.|我是和朋友来的。~Không hỏi đi với ai.|Bạn thấy món ăn quán này thế nào? / Cũng tạm được.|怎么样 hỏi nhận xét. 还可以 là câu trả lời quen thuộc.
da|3|你怎么不买这件衣服？|有点儿贵。|一点儿贵。~Phải nói 有点儿 + tính từ.|贵有点儿。~有点儿 phải đứng trước 贵.|Sao bạn không mua chiếc áo này? / Hơi đắt.|Nêu lý do chưa vừa ý bằng 有点儿 + tính từ.
da|4|我们喝什么？|喝茶吧。|喝茶吗。~吗 chỉ dùng để hỏi, không dùng để đề nghị.|茶喝吧我们。~Trật tự lộn xộn, phải là động từ + tân ngữ + 吧.|Chúng ta uống gì? / Uống trà đi.|Đưa ra đề nghị bằng câu ngắn + 吧.
da|5|我现在有点儿胖。|那你少吃一点儿，多运动吧。|那你多吃一点儿，少运动吧。~Làm vậy sẽ béo hơn.|那你吃少一点儿运动。~少 phải trước động từ, câu cũng thiếu ý.|Dạo này tôi hơi béo. / Vậy bạn ăn ít thôi, vận động nhiều vào.|少 + động từ = bớt làm, 多 + động từ = làm nhiều lên.
ng|1|你忙就别来了。|Bạn bận thì đừng đến nữa.|Bạn bận nhưng vẫn phải đến.|Bạn không bận thì đến đi.|就 nối tình huống “bận” với kết luận 别来了 (đừng đến nữa).
ng|2|这个房间还不错。|Căn phòng này cũng khá ổn.|Căn phòng này rất tệ.|Căn phòng này đẹp nhất.|还不错 = cũng khá, khen vừa phải.
ng|3|今天的汤有点儿咸。|Canh hôm nay hơi mặn.|Canh hôm nay không mặn.|Canh hôm nay mặn hơn hôm qua.|有点儿 + tính từ = hơi …
ng|4|你是学生吧？|Bạn là học sinh nhỉ?|Bạn không phải học sinh.|Bạn học trường nào?|吧 cuối câu hỏi: người nói đã đoán và chờ xác nhận.
ng|5|你少看一点儿电视吧。|Bạn xem tivi ít thôi.|Bạn xem tivi nhiều lên.|Bạn có hay xem tivi không?|少 + 看 + 一点儿 = xem bớt đi.
P
p|4|昨天下班以后，朋友说：“我们去吃火锅{吧/就/还}！”|Hôm qua tan làm, bạn tôi nói: “Chúng ta đi ăn lẩu đi!”|Lời rủ kết thúc bằng 吧.
p|1|我说：“好，你想吃火锅，我们{就/吧/多}去吃火锅。”|Tôi nói: “Được, bạn muốn ăn lẩu thì mình đi ăn lẩu.”|Vế trước nêu ý muốn, vế sau kết luận bằng 就.
p|2|那家饭馆的菜{还/吧/少}可以，也不贵。|Món của quán đó cũng tạm được, lại không đắt.|还可以 = cũng tạm được.
p|3|但是人很多，我们等了一个小时，我{有点儿/一点儿/多了}不高兴。|Nhưng đông người, chúng tôi đợi một tiếng, tôi hơi không vui.|Trước cụm 不高兴 cần 有点儿 (hơi). 一点儿 không đứng ở đây.
p|5|朋友喝了四杯啤酒，我说：“你{少/就/还}喝一点儿吧。”|Bạn tôi uống bốn cốc bia, tôi nói: “Bạn uống ít thôi.”|少 + động từ + 一点儿 là lời khuyên bớt làm.
p|5|啤酒喝{多了/一点儿/有点儿}对身体不好。|Uống nhiều bia không tốt cho sức khỏe.|Động từ + 多了 = làm quá nhiều, đi với 对身体不好.
D|我想给妈妈买一件衣服。第一件颜色不错，但是有点儿贵。第二件还可以，也不贵，就是有点儿小。服务员说有大一点儿的，我就买了第二件。|Tôi muốn mua cho mẹ một chiếc áo. Chiếc thứ nhất màu đẹp nhưng hơi đắt. Chiếc thứ hai cũng được, không đắt, chỉ là hơi nhỏ. Nhân viên nói có cỡ to hơn một chút nên tôi mua luôn chiếc thứ hai.
d|3|第一件衣服很便宜。|0|Chiếc áo thứ nhất rất rẻ.|Trong bài: 有点儿贵 (hơi đắt).
d|2|他觉得第二件衣服还可以。|1|Anh ấy thấy chiếc áo thứ hai cũng được.|Trong bài: 第二件还可以.
d|1|他买了第一件衣服。|0|Anh ấy đã mua chiếc thứ nhất.|Trong bài: 我就买了第二件 (tôi mua luôn chiếc thứ hai).
d|3|第二件衣服有点儿小。|1|Chiếc áo thứ hai hơi nhỏ.|Trong bài: 就是有点儿小 (chỉ là hơi nhỏ).
D|爸爸每天喝很多咖啡，晚上很晚睡觉。医生对他说：“咖啡喝多了对身体不好，你少喝一点儿吧。”爸爸问妈妈：“不喝咖啡，我喝什么呢？”妈妈说：“就喝牛奶吧。”|Ngày nào bố cũng uống nhiều cà phê, tối ngủ rất muộn. Bác sĩ nói với bố: “Uống nhiều cà phê không tốt cho sức khỏe, anh uống bớt đi.” Bố hỏi mẹ: “Không uống cà phê thì anh uống gì?” Mẹ nói: “Vậy uống sữa đi.”
d|5|医生让爸爸多喝咖啡。|0|Bác sĩ bảo bố uống nhiều cà phê.|Trong bài: 你少喝一点儿吧 (uống bớt đi). 少 trái nghĩa với 多.
d|5|咖啡喝多了对身体不好。|1|Uống nhiều cà phê không tốt cho sức khỏe.|Đúng lời bác sĩ nói trong bài.
d|4|妈妈让爸爸喝牛奶。|1|Mẹ bảo bố uống sữa.|Trong bài mẹ đề nghị: 就喝牛奶吧.
d|1|爸爸不喝咖啡，就喝茶。|0|Bố không uống cà phê thì uống trà.|Trong bài mẹ bảo uống 牛奶 (sữa), không nhắc đến trà.

# hsk2-b7
vt|1|怎么|这个房间_这么_热_？|1|Sao căn phòng này nóng thế?|怎么 (sao lại) đứng sau chủ ngữ, trước 这么 + tính từ.
vt|2|都|他家的孩子个个_会_游泳_。|1|Con nhà anh ấy đứa nào cũng biết bơi.|个个 (ai cũng) đi trước, 都 theo ngay sau và đứng trước động từ 会.
vt|3|所以|因为门外很冷，_他_不想_出去。|1|Vì ngoài cửa rất lạnh nên anh ấy không muốn ra ngoài.|所以 (nên) mở đầu vế kết quả, đứng trước chủ ngữ 他.
vt|4|一直|他_没_告诉我_这件事。|1|Anh ấy mãi vẫn không nói cho tôi biết chuyện này.|一直 đứng trước 没: 一直没 = mãi vẫn chưa, suốt không.
vt|5|告诉|请你_他_明天八点_上课。|1|Nhờ bạn báo cho anh ấy biết mai 8 giờ học.|告诉 đứng trước người nghe 他, rồi mới đến nội dung.
vt|6|斤|我买了_两_羊肉_。|2|Tôi đã mua hai cân (1 kg) thịt cừu.|斤 là đơn vị nên đứng sau số và trước danh từ: 两斤羊肉.
vt|7|两次|我姐姐每个星期游_泳_。|1|Chị gái tôi mỗi tuần bơi hai lần.|游泳 là động từ tách được: 游 + 两次 + 泳. Số lần chen vào giữa.
su|1|他怎么不来吗？|他怎么不来？|他不怎么来？~不怎么来 nghĩa là “không hay đến”, khác hẳn.|怎么不他来？~不 phải đứng trước động từ 来.|Sao anh ấy không đến?|怎么 đã là từ để hỏi, không thêm 吗.
su|2|天天他去都跑步。|他天天都去跑步。|他天天去都跑步。~都 phải đứng trước 去.|他天都天去跑步。~天天 là một khối, không tách ra.|Ngày nào anh ấy cũng đi chạy bộ.|Chủ ngữ + 天天 + 都 + động từ.
su|3|所以我感冒了，因为没去上班。|因为我感冒了，所以没去上班。|因为我没去上班，所以感冒了。~Đảo ngược nguyên nhân và kết quả.|因为我感冒了，但是没去上班。~因为 đi với 所以, không đi với 但是.|Vì tôi bị cảm nên không đi làm.|因为 đứng trước nguyên nhân (bị cảm), 所以 đứng trước kết quả (nghỉ làm).
su|4|他看一直报纸。|他一直看报纸。|他看报纸一直。~一直 không đứng cuối câu.|一直他看报纸。~一直 phải đứng sau chủ ngữ.|Anh ấy cứ đọc báo suốt.|一直 đứng sau chủ ngữ và trước động từ.
su|5|妈妈告诉晚上吃鱼。|妈妈告诉我们晚上吃鱼。|妈妈告诉晚上吃鱼我们。~Người nghe phải đứng ngay sau 告诉.|妈妈对我们告诉晚上吃鱼。~对 + người đi với 说, không đi với 告诉.|Mẹ bảo chúng tôi là tối nay ăn cá.|Sau 告诉 bắt buộc phải có người nghe: 告诉 + 我们 + nội dung.
su|6|三斤是六公斤。|三公斤是六斤。|三公斤是六公斤。~Cùng đơn vị mà khác số thì vô lý.|六斤是十二公斤。~6 斤 = 3 kg.|Ba ki-lô-gam là sáu cân Trung Quốc.|1 公斤 = 2 斤. Số 斤 luôn gấp đôi số 公斤.
su|7|我每天三次吃药。|我每天吃三次药。|我每天吃次三药。~Số phải đứng trước 次.|我三次每天吃药。~Số lần không đứng trước 每天.|Mỗi ngày tôi uống thuốc ba lần.|Động từ + số + 次 + tân ngữ: 吃 + 三次 + 药.
do|1|Hỏi lại với vẻ ngạc nhiên “sao lại”|你今天没吃早饭。|你今天怎么没吃早饭？|你今天没怎么吃早饭？~没怎么吃 nghĩa là “gần như không ăn mấy”.|你今天怎么没吃早饭吗？~Có 怎么 thì bỏ 吗.|Sao hôm nay bạn không ăn sáng?|怎么 đứng trước phần gây ngạc nhiên: 没吃早饭.
do|2|Nói lại bằng 个个|每个同学都很高。|同学们个个都很高。|同学们个都个很高。~个个 không tách ra.|同学们每个个都很高。~Đã có 个个 thì không dùng 每.|Các bạn học ai cũng cao.|每个 → 个个, đặt sau danh từ 同学们, giữ 都.
do|3|Ghép hai câu thành nguyên nhân và kết quả|他生病了。他没来上课。|因为他生病了，所以没来上课。|因为他没来上课，所以生病了。~Đảo ngược nguyên nhân và kết quả.|所以他生病了，因为没来上课。~所以 phải đứng trước kết quả.|Vì anh ấy bị ốm nên không đến lớp.|Tìm việc xảy ra trước (ốm) làm nguyên nhân, đặt sau 因为.
do|4|Thêm ý “suốt, liên tục”|我在等你。|我一直在等你。|我在等一直你。~一直 phải đứng trước động từ.|我在等你一直。~一直 không đứng cuối câu.|Tôi vẫn luôn đợi bạn.|一直 + 在 + động từ: việc kéo dài không ngừng.
do|5|Nói lại bằng 告诉|老师对我们说：“明天考试。”|老师告诉我们明天考试。|老师告诉明天考试。~Thiếu người nghe sau 告诉.|老师对我们告诉明天考试。~告诉 không dùng 对.|Cô giáo báo cho chúng tôi biết ngày mai thi.|对 + người + 说 → 告诉 + người. Bỏ dấu ngoặc kép, chuyển thành lời kể.
do|6|Đổi 公斤 thành 斤, giữ nguyên cân nặng|我买了五公斤牛肉。|我买了十斤牛肉。|我买了五斤牛肉。~5 斤 chỉ bằng 2,5 kg.|我买了二十斤牛肉。~20 斤 = 10 kg, nhiều gấp đôi.|Tôi đã mua 10 cân Trung Quốc (5 kg) thịt bò.|1 公斤 = 2 斤 nên 5 公斤 = 10 斤.
do|7|Thêm ý “ba lần”|我这个月去了医院。|我这个月去了三次医院。|我三次这个月去了医院。~三次 phải đứng sau động từ.|我这个月去了三医院次。~三次 không tách ra.|Tháng này tôi đã đi bệnh viện ba lần.|Động từ 去了 + 三次 + tân ngữ 医院.
di|1|你 的 自行车 怎么 在 外面|一直 吗|Sao xe đạp của bạn lại ở bên ngoài?|怎么 đứng sau chủ ngữ, trước 在外面. Không thêm 吗.|怎么你的自行车在外面
di|2|这些 衣服 件件 都 很 贵|每 次|Những bộ quần áo này bộ nào cũng đắt.|Lượng từ của 衣服 là 件, lặp lại thành 件件 rồi thêm 都.
di|3|因为 学校 太 远， 所以 我 坐车 去|就是 怎么|Vì trường quá xa nên tôi đi xe.|因为 + nguyên nhân, 所以 + kết quả.
di|4|姐姐 一直 在 学 游泳|次 了|Chị gái vẫn luôn học bơi.|一直 + 在 + động từ. Việc đang kéo dài nên không dùng 了.
di|5|请 告诉 我 你 的 电话 号码|说 对|Hãy cho tôi biết số điện thoại của bạn.|告诉 + người nghe 我 + nội dung 你的电话号码.
di|6|我 要 买 两 斤 鸡肉|二 次|Tôi muốn mua hai cân (1 kg) thịt gà.|Trước đơn vị 斤 dùng 两. 斤 đứng trước danh từ.
di|7|他 每 个 月 打 四 次 篮球|斤 一直|Mỗi tháng anh ấy chơi bóng rổ bốn lần.|打 + 四次 + 篮球: số lần chen giữa động từ và tân ngữ.|每个月他打四次篮球
no|1|已经八点了，|你怎么还不起床？|你怎么起床？~Thành hỏi “bạn thức dậy bằng cách nào”.|你怎么还不起床吗？~Có 怎么 thì bỏ 吗.|Đã 8 giờ rồi, sao bạn vẫn chưa dậy?|Muộn rồi mà chưa dậy là điều lạ, nên hỏi 怎么还不…….
no|2|我非常喜欢这家饭馆，|天天都来吃饭。|天天都不来。~Rất thích thì không phải ngày nào cũng không đến.|天都天来吃饭。~天天 không tách ra.|Tôi rất thích quán này, ngày nào cũng đến ăn.|天天都 = ngày nào cũng, hợp với 非常喜欢.
no|3|因为今天下大雨，|所以我们没去踢足球。|因为我们没去踢足球。~Vế kết quả phải dùng 所以.|所以今天天气很好。~Mưa to thì thời tiết không đẹp.|Vì hôm nay mưa to nên chúng tôi không đi đá bóng.|因为 (vì) đi với 所以 (nên).
no|4|他从早上到现在，|一直没吃东西。|没一直吃东西。~Thành “không ăn liên tục”, sai ý.|经常没吃东西。~经常 là “thường xuyên”, không hợp với một khoảng liền từ sáng đến giờ.|Từ sáng đến giờ anh ấy vẫn chưa ăn gì.|从……到…… là khoảng thời gian liền mạch nên dùng 一直. Phủ định: 一直 + 没.
no|5|这件事我不想让他知道，|你别告诉他。|你别告诉。~Sau 告诉 phải có người nghe.|你快告诉他吧。~Trái với ý không muốn cho biết.|Chuyện này tôi không muốn anh ấy biết, bạn đừng nói với anh ấy.|别 + 告诉 + người = đừng cho ai biết.
no|6|苹果五块钱一斤，|一公斤十块钱。|一公斤五块钱。~1 kg = 2 斤 nên phải gấp đôi.|一公斤两块钱。~1 kg nặng hơn 1 斤 thì không thể rẻ hơn.|Táo 5 tệ một cân (500 g), 1 kg là 10 tệ.|1 公斤 = 2 斤 → 5 × 2 = 10 tệ.
no|7|我很喜欢那个电影，|已经看了三次了。|一次也没看。~Chưa xem lần nào thì không thể nói rất thích phim đó.|已经三次看了。~三次 phải đứng sau động từ 看.|Tôi rất thích bộ phim đó, đã xem ba lần rồi.|看了 + 三次. Xem nhiều lần chứng tỏ rất thích.
da|1|你昨天怎么没来打羽毛球？|我感冒了。|我坐车来的。~Hỏi vì sao không đến, không hỏi đến bằng gì.|羽毛球很便宜。~Không trả lời lý do.|Hôm qua sao bạn không đến đánh cầu lông? / Tôi bị cảm.|怎么没…… hỏi nguyên nhân nên trả lời bằng lý do.
da|2|你经常吃面条吗？|对，我天天都吃。|对，我很少吃。~对 là đúng, nhưng 很少 là hiếm khi, mâu thuẫn.|对，我天都吃。~Phải lặp lại 天天.|Bạn có hay ăn mì không? / Có, ngày nào tôi cũng ăn.|天天都 = ngày nào cũng, hợp với 经常 (thường xuyên).
da|3|你为什么不吃羊肉？|因为我不喜欢。|所以我不喜欢。~所以 dẫn kết quả, câu hỏi cần nguyên nhân.|羊肉四十块一斤，我买了。~Đã mua thì không phải lý do không ăn.|Sao bạn không ăn thịt cừu? / Vì tôi không thích.|为什么 (tại sao) → trả lời bằng 因为 (vì).
da|4|你给他打电话了吗？|打了，他一直没接。|打了，他没一直接。~Phải nói 一直没 = mãi không.|没打，他说他很好。~Chưa gọi thì sao biết anh ấy nói gì.|Bạn gọi cho anh ấy chưa? / Gọi rồi, anh ấy mãi không nghe máy.|一直没接 = suốt không nghe máy.
da|5|老师说什么了？|他说明天不上课。|他告诉明天不上课。~告诉 thiếu người nghe.|他对说明天不上课。~对 phải có người theo sau: 对我们说.|Thầy giáo nói gì thế? / Thầy nói ngày mai nghỉ học.|Chỉ thuật lại lời nói, không nêu người nghe thì dùng 说.
da|6|你弟弟现在多少公斤？|六十公斤。|一米六。~Đây là chiều cao.|六十岁。~Đây là tuổi.|Em trai bạn bây giờ bao nhiêu cân? / 60 kg.|公斤 là đơn vị cân nặng nên trả lời bằng số + 公斤.
da|7|你一个星期打几次篮球？|三次。|三公斤。~Đây là cân nặng.|三点。~Đây là giờ.|Một tuần bạn chơi bóng rổ mấy lần? / Ba lần.|几次 hỏi số lần nên trả lời số + 次.
ng|1|你怎么不说话？|Sao bạn không nói gì?|Bạn nói như thế nào?|Bạn đừng nói nữa.|怎么 + 不 + động từ = sao lại không …
ng|2|他的朋友个个都很高。|Bạn của anh ấy ai cũng cao.|Bạn của anh ấy có một người rất cao.|Bạn của anh ấy không cao lắm.|个个都 = ai cũng.
ng|3|因为太累了，所以她没去游泳。|Vì mệt quá nên cô ấy không đi bơi.|Vì đi bơi nên cô ấy mệt quá.|Cô ấy mệt nhưng vẫn đi bơi.|因为 + nguyên nhân (mệt), 所以 + kết quả (không bơi).
ng|4|昨天晚上一直在下雨。|Tối qua trời mưa suốt.|Tối qua trời không mưa.|Tối qua trời mưa một chút.|一直在 = liên tục, không ngừng.
ng|5|别告诉妈妈我感冒了。|Đừng nói với mẹ là tôi bị cảm.|Mẹ nói với tôi là mẹ bị cảm.|Mau báo cho mẹ là tôi bị cảm.|别 = đừng. Người nghe là 妈妈, người bị cảm là 我.
ng|6|牛肉一斤三十块钱。|Thịt bò 30 tệ một cân 500 g.|Thịt bò 30 tệ một ki-lô-gam.|Thịt bò 13 tệ một cân 500 g.|斤 = 500 g. 三十 = 30, 十三 mới là 13.
ng|7|我每个星期游两次泳。|Mỗi tuần tôi bơi hai lần.|Mỗi tháng tôi bơi hai lần.|Mỗi tuần tôi bơi hai tiếng.|两次 = hai lần. 每个星期 = mỗi tuần.
P
p|4|小王以前{一直/所以/怎么}不运动。|Tiểu Vương trước đây suốt không vận động.|一直 + 不 + động từ: suốt một thời gian không làm.
p|2|他天天{都/次/就}吃很多牛肉和面条。|Ngày nào anh ấy cũng ăn rất nhiều thịt bò và mì.|Sau 天天 cần 都: ngày nào cũng.
p|5|医生{告诉/所以/经常}他，他要多运动。|Bác sĩ bảo anh ấy rằng anh ấy cần vận động nhiều hơn.|Theo sau là người nghe 他 rồi đến nội dung, đúng mẫu của 告诉.
p|3|{因为/所以/怎么}身体不好，所以他开始跑步。|Vì sức khỏe không tốt nên anh ấy bắt đầu chạy bộ.|Vế sau có 所以 nên vế trước là 因为.
p|7|现在他每个星期打三{次/斤/件}羽毛球。|Bây giờ mỗi tuần anh ấy đánh cầu lông ba lần.|Đếm số lần làm một việc dùng 次.
p|6|他以前八十公斤，就是一百六十{斤/公斤/次}。|Trước đây anh ấy nặng 80 kg, tức là 160 cân Trung Quốc.|80 公斤 × 2 = 160 斤.
p|1|今天同学们问他：“你{怎么/一直/因为}瘦了？”|Hôm nay các bạn hỏi anh ấy: “Sao cậu gầy đi thế?”|Hỏi nguyên nhân với vẻ ngạc nhiên dùng 怎么.
D|昨天我和姐姐去买东西。牛肉四十块钱一斤，我们买了一公斤。苹果个个都很大，我们也买了三斤。因为外面一直下雨，所以我们坐出租车回家。到家以后，妈妈问：“你们怎么没买面条？”|Hôm qua tôi và chị gái đi mua đồ. Thịt bò 40 tệ một cân (500 g), chúng tôi mua 1 kg. Táo quả nào cũng to, chúng tôi cũng mua ba cân. Vì bên ngoài mưa suốt nên chúng tôi đi taxi về. Về đến nhà, mẹ hỏi: “Sao các con không mua mì?”
d|6|他们买的牛肉八十块钱。|1|Thịt bò họ mua hết 80 tệ.|40 tệ một 斤, mua 1 公斤 = 2 斤 → 40 × 2 = 80 tệ.
d|2|苹果都很小。|0|Táo đều rất nhỏ.|Trong bài: 苹果个个都很大 (quả nào cũng to).
d|3|因为下雨，他们坐出租车回家。|1|Vì trời mưa nên họ đi taxi về nhà.|Trong bài: 因为外面一直下雨，所以我们坐出租车回家.
d|1|他们买了面条。|0|Họ đã mua mì.|Mẹ hỏi 你们怎么没买面条 (sao các con không mua mì), tức là họ không mua.
D|姐姐每个星期游两次泳，身体一直很好。昨天她怎么没去呢？因为她感冒了。她对我说：“你别告诉妈妈。”|Mỗi tuần chị gái đi bơi hai lần, sức khỏe luôn rất tốt. Hôm qua sao chị không đi nhỉ? Vì chị bị cảm. Chị nói với tôi: “Em đừng nói với mẹ nhé.”
d|7|姐姐每个星期游三次泳。|0|Mỗi tuần chị gái bơi ba lần.|Trong bài: 两次 (hai lần).
d|4|姐姐的身体一直不好。|0|Sức khỏe của chị gái lúc nào cũng kém.|Trong bài: 身体一直很好 (luôn rất tốt).
d|5|姐姐不想告诉妈妈她感冒了。|1|Chị gái không muốn nói với mẹ là chị bị cảm.|Chị dặn 你别告诉妈妈 (đừng nói với mẹ).
d|3|因为感冒了，姐姐昨天没去游泳。|1|Vì bị cảm nên hôm qua chị gái không đi bơi.|Trong bài: 因为她感冒了.
# hsk2-b8
vt|1|还|他_在_公司_工作呢_。|1|Anh ấy vẫn đang làm việc ở công ty.|还 đứng sau chủ ngữ, trước 在: 还在 = vẫn đang.
vt|2|就|我_走路_十分钟_到学校了_。|3|Tôi đi bộ mười phút là đến trường rồi.|就 đứng sau thời lượng 十分钟 và trước động từ 到.
vt|3|离|商店_我家_很_近_。|1|Cửa hàng rất gần nhà tôi.|离 đứng giữa hai nơi: 商店 + 离 + 我家.
vt|4|但是|虽然_汉语很难，_我_很喜欢_。|2|Tuy tiếng Trung rất khó nhưng tôi rất thích.|但是 mở đầu vế thứ hai, đứng trước chủ ngữ 我.
vt|5|从|我们_星期一_到_星期五_上课。|1|Chúng tôi đi học từ thứ Hai đến thứ Sáu.|从 đứng trước mốc bắt đầu 星期一, 到 đứng trước mốc kết thúc.
vt|6|进去|老师来了，_我们_快_吧_。|3|Thầy giáo đến rồi, chúng ta mau vào thôi.|快 + động từ + 吧: 进去 đứng ngay sau 快.
vt|7|应该|你_生病了，_现在_在家_休息。|3|Bạn ốm rồi, bây giờ nên ở nhà nghỉ ngơi.|应该 đứng sau từ chỉ thời gian 现在 và trước 在家休息.
vt|8|多|他每天工作八_个_小时_。|2|Mỗi ngày anh ấy làm việc hơn tám tiếng.|Số dưới 10: 多 đứng sau 个 và trước 小时.
su|1|她还没到公司了。|她还没到公司。|她没还到公司。~还 phải đứng trước 没.|她到公司还没。~还没 phải đứng trước động từ.|Cô ấy vẫn chưa đến công ty.|Việc chưa xảy ra nên bỏ 了 ở cuối.
su|2|他就六点起床了。|他六点就起床了。|他六点起床就了。~就 phải đứng trước động từ.|就他六点起床了。~就 không đứng đầu câu theo nghĩa “sớm”.|Mới 6 giờ anh ấy đã dậy rồi.|Giờ đứng trước 就, động từ đứng sau 就.
su|3|我家很远机场。|我家离机场很远。|我家离很远机场。~Nơi thứ hai phải đứng ngay sau 离.|我家机场离很远。~离 phải đứng giữa hai nơi.|Nhà tôi cách sân bay rất xa.|Tiếng Việt nói “xa sân bay”, tiếng Trung phải nói “A cách B rất xa”: A 离 B 很远.
su|4|虽然下雨了，所以他去跑步了。|虽然下雨了，但是他去跑步了。|因为下雨了，但是他去跑步了。~因为 đi với 所以, không đi với 但是.|但是下雨了，虽然他去跑步了。~虽然 đứng vế trước, 但是 đứng vế sau.|Tuy trời mưa nhưng anh ấy vẫn đi chạy bộ.|Mưa mà vẫn chạy là hai điều trái nhau: 虽然……但是…….
su|5|我工作从八点到五点。|我从八点到五点工作。|我从八点工作到五点从。~Thừa 从 ở cuối.|我八点从五点到工作。~从 và 到 phải đứng trước thời gian.|Tôi làm việc từ 8 giờ đến 5 giờ.|Cụm 从……到…… là thời gian nên đứng trước động từ 工作.
su|6|他进去教室了。|他进教室去了。|他去教室进了。~进 đứng trước nơi chốn, 去 đứng sau.|他教室进去了。~Nơi chốn phải nằm giữa 进 và 去.|Anh ấy vào lớp học rồi.|Có nơi chốn thì đặt giữa: 进 + 教室 + 去.
su|7|你应该不喝酒。|你不应该喝酒。|你不喝酒应该。~应该 phải đứng trước động từ.|你应该喝不酒。~不 không đứng giữa động từ và tân ngữ.|Bạn không nên uống rượu.|Khuyên ai đừng làm gì: 不应该 + động từ. 不 đứng trước 应该.
su|8|我等了他三十个分钟。|我等了他三十分钟。|我等了他三十点。~点 là giờ trên đồng hồ, không phải thời lượng.|我等了三十分钟他。~他 phải đứng trước thời lượng.|Tôi đã đợi anh ấy ba mươi phút.|分钟 đứng ngay sau số, không có 个.
do|1|Đổi thành “vẫn chưa”|他已经起床了。|他还没起床。|他还没起床了。~Có 还没 thì bỏ 了.|他已经没起床。~已经 không ghép với 没 để nói “vẫn chưa”.|Anh ấy vẫn chưa dậy.|已经……了 (đã … rồi) trái với 还没…… (vẫn chưa …).
do|2|Thêm ý “sớm”|我爸爸五点半起床。|我爸爸五点半就起床。|我爸爸就五点半起床。~就 phải đứng sau thời gian.|我爸爸五点半还没起床。~Thành “5 rưỡi vẫn chưa dậy”, trái nghĩa.|Bố tôi mới 5 rưỡi đã dậy.|Giờ + 就 + động từ: nhấn mạnh sớm.
do|3|Nói lại bằng 离|从我家到医院很远。|我家离医院很远。|我家从医院很远。~从 không đi với 很远 theo mẫu này.|我家离医院要很远。~要 đi với thời lượng, không đi với 很远.|Nhà tôi cách bệnh viện rất xa.|Nói khoảng cách giữa hai nơi: A 离 B 很远.
do|4|Ghép hai câu trái ngược nhau|房间很小。房间很干净。|虽然房间很小，但是很干净。|因为房间很小，所以很干净。~Nhỏ không phải là nguyên nhân của sạch.|虽然房间很干净，所以很小。~虽然 không ghép với 所以.|Tuy phòng nhỏ nhưng rất sạch.|Nhỏ (chê) và sạch (khen) trái nhau → 虽然……但是…….
do|5|Ghép hai câu bằng 从……到……|我们八点上课。我们十一点下课。|我们从八点到十一点上课。|我们上课从八点到十一点。~Cụm thời gian phải đứng trước động từ.|我们离八点到十一点上课。~离 không đi với 到.|Chúng tôi học từ 8 giờ đến 11 giờ.|Giờ bắt đầu đứng sau 从, giờ kết thúc đứng sau 到.
do|6|Người nói đang ở TRONG phòng|你快进去吧！|你快进来吧！|你快出去吧！~出去 là đi ra ngoài.|你快回去吧！~回去 là đi về.|Bạn mau vào đây đi!|Người nói ở trong, người nghe đi về phía mình → 来.
do|7|Đổi thành lời khuyên “không nên”|你别喝咖啡了。|你不应该喝咖啡。|你应该多喝咖啡。~Thành khuyên uống nhiều, trái nghĩa.|你喝咖啡不应该。~不应该 phải đứng trước động từ.|Bạn không nên uống cà phê.|别 = đừng, 不应该 = không nên. 不应该 đứng trước động từ 喝.
do|8|Thêm ý “hơn”|坐火车要两个小时。|坐火车要两个多小时。|坐火车要两多个小时。~多 phải đứng sau 个.|坐火车要两个小时多。~多 không đứng cuối.|Đi tàu hỏa mất hơn hai tiếng.|Số dưới 10: số + 个 + 多 + 小时.
di|1|妈妈 还 没 回家|了 就|Mẹ vẫn chưa về nhà.|还没 + động từ = vẫn chưa. Không thêm 了.
di|2|我们 八点 就 到 机场 了|还 离|Mới 8 giờ chúng tôi đã đến sân bay rồi.|Giờ + 就 + động từ + 了: nhấn mạnh sớm.|八点我们就到机场了
di|3|医院 离 这儿 有 三 公里|从 公斤|Bệnh viện cách đây ba ki-lô-mét.|A 离 B 有 + số + 公里. 公斤 là đơn vị cân nặng.
di|4|虽然 她 很 忙， 但是 天天 做饭|所以 因为|Tuy cô ấy rất bận nhưng ngày nào cũng nấu ăn.|Bận mà vẫn nấu ăn là hai điều trái nhau: 虽然……但是…….|她虽然很忙但是天天做饭
di|5|从 教室 到 商店 不 远|离 就|Từ lớp học đến cửa hàng không xa.|从 + nơi đi + 到 + nơi đến.
di|6|我们 进去 喝 咖啡 吧|进来 在|Chúng ta vào uống cà phê đi (đang đứng ngoài).|Người nói ở ngoài nên dùng 进去, sau đó là việc sẽ làm.
di|7|你 应该 早 点儿 睡觉|从 小时|Bạn nên ngủ sớm một chút.|应该 + 早点儿 + động từ = nên làm gì sớm hơn.
di|8|我 每天 学习 一 个 半 小时|点 二|Mỗi ngày tôi học một tiếng rưỡi.|Một tiếng rưỡi = 一个半小时. 半 đứng sau 个.|每天我学习一个半小时
no|1|已经十二点了，|他还没睡觉。|他还没睡觉了。~Có 还没 thì bỏ 了.|他还在早上。~Vô nghĩa: 12 giờ đêm không phải buổi sáng.|Đã 12 giờ rồi mà anh ấy vẫn chưa ngủ.|Muộn rồi mà việc chưa xảy ra → 还没.
no|2|公司很近，|走五分钟就到。|走五分钟还没到。~Rất gần thì 5 phút phải tới rồi.|五分钟走就到。~Động từ 走 phải đứng trước thời lượng.|Công ty rất gần, đi bộ năm phút là đến.|Gần nên nhanh: thời lượng ngắn + 就到.
no|3|离考试还有两天，|我要好好准备。|我已经考完了。~Còn hai ngày nữa mới thi.|我昨天考试了。~Thi chưa diễn ra nên không thể là hôm qua.|Còn hai ngày nữa là thi, tôi phải chuẩn bị thật tốt.|离 + mốc + 还有 + bao lâu: việc chưa tới.
no|4|虽然这件衣服有点儿贵，|但是我很喜欢。|所以我很喜欢。~虽然 phải đi với 但是.|但是我不喜欢它。~Đắt và không thích thì không trái nhau, không hợp với 但是.|Tuy bộ quần áo này hơi đắt nhưng tôi rất thích.|Đắt nhưng vẫn thích: hai ý trái nhau.
no|5|这家商店|从早上八点到晚上十点开门。|离早上八点到晚上十点开门。~离 không đi với 到.|开门从早上八点到晚上十点。~Cụm thời gian phải đứng trước 开门.|Cửa hàng này mở cửa từ 8 giờ sáng đến 10 giờ tối.|从 + giờ mở + 到 + giờ đóng, đứng trước động từ.
no|6|商店开门了，|我们进去吧。|我们进商店来吧。~Người nói đang ở ngoài nên không dùng 来.|我们进去商店吧。~Nơi chốn phải nằm giữa: 进商店去.|Cửa hàng mở cửa rồi, chúng ta vào đi.|Đang đứng ngoài và đi vào trong → 进去.
no|7|明天早上七点的飞机，|你今天应该早点儿睡觉。|你今天不应该睡觉。~Mai bay sớm thì càng cần ngủ.|你应该今天起晚了。~起晚 là dậy muộn, trái với việc phải đi sớm.|Sáng mai 7 giờ bay, hôm nay bạn nên ngủ sớm một chút.|应该 + 早点儿睡觉: lời khuyên hợp lẽ.
no|8|机场离这儿有五十多公里，|开车要一个多小时。|开车要一点多。~一点多 là hơn 1 giờ (giờ trên đồng hồ).|走路五分钟就到。~Hơn 50 km không thể đi bộ 5 phút.|Sân bay cách đây hơn 50 km, lái xe mất hơn một tiếng.|Hỏi mất bao lâu dùng 小时: 一个多小时.
da|1|你作业写完了吗？|还没，我还在写呢。|还没，我已经写完了。~还没 (vẫn chưa) và 已经写完了 (đã viết xong) mâu thuẫn.|写了，我还没写。~Hai vế mâu thuẫn nhau.|Bạn làm xong bài tập chưa? / Vẫn chưa, mình vẫn đang làm.|还没 = vẫn chưa, 还在……呢 = vẫn đang.
da|2|你还有多长时间能到？|十分钟就到。|十点钟的飞机。~Hỏi còn bao lâu, không hỏi giờ bay.|我离你很高兴。~离 là cách, câu này vô nghĩa.|Bao lâu nữa bạn đến được? / Mười phút nữa là đến.|多长时间 hỏi bao lâu → trả lời thời lượng + 就到.
da|3|你家离学校远吗？|不远，走路十分钟就到。|不远，坐车要三个小时。~Ba tiếng xe thì phải là rất xa.|我家很大。~Hỏi xa gần, không hỏi to nhỏ.|Nhà bạn cách trường có xa không? / Không xa, đi bộ mười phút là đến.|不远 đi với thời gian ngắn mới hợp.
da|4|你不是感冒了吗？怎么还来上班？|虽然感冒了，但是今天工作很多。|虽然感冒了，所以来上班了。~虽然 không đi với 所以.|因为我没感冒，但是来了。~因为 không đi với 但是.|Không phải bạn bị cảm à? Sao vẫn đi làm? / Tuy bị cảm nhưng hôm nay nhiều việc.|Bị cảm mà vẫn đi làm: dùng 虽然……但是…… để giải thích.
da|5|你们几点上课，几点下课？|从八点到十点。|从学校到公司。~Đây là nơi chốn, câu hỏi hỏi giờ.|两个小时以前。~Nghĩa là “hai tiếng trước”, không trả lời đúng câu hỏi.|Mấy giờ các bạn vào học, mấy giờ tan? / Từ 8 giờ đến 10 giờ.|Hỏi giờ bắt đầu và kết thúc → 从 + giờ + 到 + giờ.
da|6|外面太冷了，我可以进去吗？|可以，快进来吧！|可以，快进去吧！~Người trả lời ở trong phòng nên phải nói 进来.|可以，快出去吧！~出去 là đi ra.|Ngoài này lạnh quá, tôi vào được không? / Được, mau vào đây!|Người hỏi ở ngoài nói 进去, người đáp ở trong nói 进来.
da|7|我一直很累，怎么办？|你应该多休息。|你应该多工作。~Đang mệt mà khuyên làm nhiều thì trái lẽ.|你不应该休息。~Đang mệt thì cần nghỉ.|Tôi cứ mệt suốt, làm sao đây? / Bạn nên nghỉ ngơi nhiều hơn.|应该 + 多 + động từ = nên làm gì nhiều hơn.
da|8|你昨天学习了几个小时？|三个多小时。|三点多。~三点多 là hơn 3 giờ, chỉ thời điểm.|三多个小时。~多 phải đứng sau 个.|Hôm qua bạn học mấy tiếng? / Hơn ba tiếng.|几个小时 hỏi thời lượng → số + 个 + 多 + 小时.
ng|1|你怎么还没起床？|Sao bạn vẫn chưa dậy?|Bạn dậy lúc mấy giờ?|Sao bạn dậy sớm thế?|怎么 (sao lại) + 还没 (vẫn chưa) + động từ.
ng|2|我七点就到公司了。|Mới 7 giờ tôi đã đến công ty rồi.|7 giờ tôi vẫn chưa đến công ty.|7 giờ tôi rời công ty.|Giờ + 就……了: việc xảy ra sớm.
ng|3|离我姐姐的生日还有十天。|Còn mười ngày nữa là sinh nhật chị gái tôi.|Sinh nhật chị gái tôi qua mười ngày rồi.|Sinh nhật chị gái tôi là ngày mười.|离 + mốc + 还有 + bao lâu = còn bao lâu nữa.
ng|4|虽然很远，但是我想走路去。|Tuy rất xa nhưng tôi muốn đi bộ đến.|Vì rất xa nên tôi không muốn đi bộ.|Vì rất gần nên tôi muốn đi bộ.|虽然 (tuy) + 远 (xa), 但是 (nhưng) + 走路去 (đi bộ đến).
ng|5|从这儿到机场要四十分钟。|Từ đây đến sân bay mất bốn mươi phút.|Từ đây đến sân bay mất mười bốn phút.|Từ sân bay đến đây có bốn mươi ki-lô-mét.|四十 = 40, 十四 mới là 14. 分钟 = phút.
ng|6|她已经进教室去了。|Cô ấy đã vào lớp rồi.|Cô ấy vừa ra khỏi lớp.|Cô ấy vẫn chưa vào lớp.|进……去 = đi vào, 已经……了 = đã … rồi.
ng|7|你不应该一直看手机。|Bạn không nên xem điện thoại suốt.|Bạn nên mua điện thoại mới.|Bạn đừng gọi điện thoại cho tôi.|不应该 = không nên. 一直 = suốt.
ng|8|我们坐了两个半小时的公共汽车。|Chúng tôi đi xe buýt hai tiếng rưỡi.|2 rưỡi chúng tôi đi xe buýt.|Chúng tôi đi xe buýt nửa tiếng.|两个半小时 = 2,5 tiếng. 两点半 mới là 2 giờ rưỡi.
P
p|3|小张的家{离/从/到}公司很远。|Nhà Tiểu Trương cách công ty rất xa.|Có 很远 ở cuối → A 离 B 很远.
p|5|{从/离/就}他家到公司要一个多小时。|Từ nhà anh ấy đến công ty mất hơn một tiếng.|Có 到 và 要 + thời lượng → 从 A 到 B.
p|2|所以他每天六点{就/还/离}起床了。|Vì vậy ngày nào anh ấy cũng mới 6 giờ đã dậy.|Giờ + 就 + động từ: nhấn mạnh dậy sớm.
p|8|他坐四十多{分钟/点/个}的公共汽车，再走十分钟。|Anh ấy đi xe buýt hơn 40 phút, rồi đi bộ thêm 10 phút.|四十多 + 分钟 = hơn 40 phút. 点 là giờ trên đồng hồ.
p|4|{虽然/因为/所以}有点儿累，但是他很喜欢这个工作。|Tuy hơi mệt nhưng anh ấy rất thích công việc này.|Vế sau có 但是 nên vế trước là 虽然.
p|1|今天已经九点了，他{还/就/离}没来上班。|Hôm nay đã 9 giờ rồi mà anh ấy vẫn chưa đến làm.|还没 + động từ = vẫn chưa.
p|7|同事说：“他感冒了，{应该/虽然/已经}在家休息。”|Đồng nghiệp nói: “Anh ấy bị cảm rồi, nên ở nhà nghỉ ngơi.”|应该 + động từ: việc nên làm.
p|6|大家在公司外面说完话，就{进去/进来/回来}工作了。|Mọi người nói chuyện xong ở ngoài công ty thì đi vào làm việc.|Đang ở ngoài mà vào trong → 进去.
D|今天小红要去北京旅游。飞机是下午两点的，但是她十点就准备好行李了。从她家到机场，坐出租车要一个多小时。她十一点半坐车，一点就到机场了。虽然路上车很多，但是没有晚。|Hôm nay Tiểu Hồng đi du lịch Bắc Kinh. Máy bay lúc 2 giờ chiều nhưng mới 10 giờ cô ấy đã chuẩn bị xong hành lý. Từ nhà cô ấy đến sân bay đi taxi mất hơn một tiếng. 11 rưỡi cô ấy lên xe, 1 giờ đã đến sân bay rồi. Tuy trên đường nhiều xe nhưng không bị muộn.
d|2|小红一点到机场，飞机还没起飞。|1|Tiểu Hồng đến sân bay lúc 1 giờ, máy bay vẫn chưa cất cánh.|Trong bài: 一点就到机场了, còn 飞机是下午两点的. 1 giờ thì chưa đến 2 giờ.
d|5|从她家到机场坐出租车要十分钟。|0|Từ nhà cô ấy đến sân bay đi taxi mất mười phút.|Trong bài: 要一个多小时 (mất hơn một tiếng).
d|4|路上车不多，所以她没有晚。|0|Trên đường ít xe nên cô ấy không bị muộn.|Trong bài: 虽然路上车很多，但是没有晚 (tuy nhiều xe nhưng không muộn).
d|8|她坐了一个半小时的车。|1|Cô ấy ngồi xe một tiếng rưỡi.|Lên xe 11 rưỡi, đến lúc 1 giờ: vừa đúng một tiếng rưỡi.
D|学校离我家不远，走路十五分钟就到。昨天我七点半就到教室了，但是门还没开，我不能进去。老师说：“教室八点开门，你应该八点来。”|Trường cách nhà tôi không xa, đi bộ mười lăm phút là đến. Hôm qua mới 7 rưỡi tôi đã đến lớp, nhưng cửa vẫn chưa mở, tôi không vào được. Thầy giáo nói: “Lớp 8 giờ mở cửa, em nên đến lúc 8 giờ.”
d|3|他家离学校很远。|0|Nhà bạn ấy cách trường rất xa.|Trong bài: 学校离我家不远 (không xa).
d|1|七点半的时候，教室还没开门。|1|Lúc 7 rưỡi, lớp học vẫn chưa mở cửa.|Trong bài: 门还没开 (cửa vẫn chưa mở).
d|6|他七点半进教室去了。|0|7 rưỡi bạn ấy đã vào lớp.|Trong bài: 我不能进去 (tôi không vào được).
d|7|老师说他应该八点来。|1|Thầy giáo nói bạn ấy nên đến lúc 8 giờ.|Trong bài: 你应该八点来.
# hsk2-b9
vt|1|好吗|我们_明天_一起_吃饭，_？|4|Mai chúng ta cùng ăn cơm nhé, được không?|好吗 đứng ở cuối câu, sau dấu phẩy.
vt|2|再|你_明天_给我_打电话_吧。|2|Mai bạn hẵng gọi điện cho tôi nhé.|再 đứng sau thời gian 明天 và trước 给我打电话.
vt|3|让|王老师_我_给大卫_打_电话。|1|Thầy Vương bảo tôi gọi điện cho David.|S + 让 + người + động từ: 让 đứng ngay trước 我.
vt|4|一|你_看_看_这件_衣服。|2|Bạn xem thử bộ đồ này đi.|Mẫu A一A: 一 nằm giữa hai chữ 看.
vt|5|运动运动|我们_周末_一起_出去_吧。|4|Cuối tuần chúng ta cùng ra ngoài vận động một chút đi.|出去 + động từ lặp lại + 吧.
vt|6|的|这件_白_有点儿_长_。|2|Cái màu trắng này hơi dài.|Tính từ + 的 = cái …. 的 đứng ngay sau 白.
vt|7|不|房间_的_门_打_开了。|4|Cửa phòng mở không được nữa rồi.|不 nằm giữa 打 và 开: 打不开.
vt|8|看起来|这个_菜_很_好吃_。|2|Món này trông rất ngon.|看起来 đứng trước 很 + tính từ.
su|1|好吗我们一起去吃饭？|我们一起去吃饭，好吗？|我们好吗一起去吃饭？~好吗 không chen vào giữa câu.|我们一起好吗去吃饭？~好吗 không chen vào giữa câu.|Chúng ta cùng đi ăn cơm nhé, được không?|好吗 luôn đứng ở cuối.
su|2|你再明天来吧。|你明天再来吧。|你明天来再吧。~再 phải đứng trước động từ 来.|再你明天来吧。~再 không đứng đầu câu.|Mai bạn hẵng đến nhé.|Thời gian + 再 + động từ.
su|3|妈妈让给我早点儿回家。|妈妈让我早点儿回家。|妈妈我让早点儿回家。~我 phải đứng sau 让.|妈妈让早点儿我回家。~Người phải đứng ngay sau 让.|Mẹ bảo tôi về nhà sớm một chút.|Sau 让 là người, không thêm 给.
su|4|我在看看书呢。|我在看书呢。|我在看一看书呢。~Đang làm thì không lặp động từ.|我看看在书呢。~在 phải đứng trước động từ.|Tôi đang đọc sách.|Có 在 (đang) thì không dùng động từ lặp lại.
su|5|我们学学习习吧。|我们学习学习吧。|我们学习一学习吧。~Không chen 一 vào động từ hai chữ.|我们学一学习习吧。~Phải giữ nguyên cả từ 学习.|Chúng ta học một chút đi.|Động từ hai chữ lặp theo mẫu ABAB.
su|6|我要那个黑。|我要那个黑的。|我要那个的黑。~的 phải đứng sau 黑.|我要黑那个。~那个 phải đứng trước.|Tôi lấy cái màu đen kia.|Đã bỏ danh từ thì phải giữ 的.
su|7|这个箱子打开不了。|这个箱子打不开了。|这个箱子不打开得。~得 không đứng cuối như vậy.|这个箱子开不打了。~打 phải đứng trước, 开 đứng sau.|Cái va li này mở không được nữa.|Chen 不 vào giữa: 打 + 不 + 开.
su|8|这个菜不看起来好吃。|这个菜看起来不好吃。|这个菜看不起来好吃。~不 không chen vào giữa 看起来.|这个菜好吃看起来不。~看起来 phải đứng trước tính từ.|Món này trông không ngon.|不 đứng trước tính từ, sau 看起来.
do|1|Đổi thành câu hỏi ý kiến|我们去看电影吧。|我们去看电影，好吗？|我们去好吗看电影？~好吗 phải đứng cuối câu.|我们去看电影怎么？~怎么 không đứng cuối để hỏi ý kiến.|Chúng ta đi xem phim nhé, được không?|Bỏ 吧, thêm ，好吗？ vào cuối câu.
do|2|Thêm ý “mai hẵng làm”|我们今天去超市。|我们明天再去超市。|我们再明天去超市。~再 phải đứng sau 明天.|我们明天又去超市。~又 dùng cho việc đã lặp lại.|Mai chúng ta hẵng đi siêu thị.|明天 + 再 + động từ = mai hẵng làm.
do|3|Thêm ý “mẹ bảo”|我去买水果。|妈妈让我去买水果。|妈妈让去我买水果。~我 phải đứng ngay sau 让.|我让妈妈去买水果。~Nghĩa đảo ngược: tôi bảo mẹ đi mua.|Mẹ bảo tôi đi mua hoa quả.|Người bảo + 让 + người làm + việc.
do|4|Nói nhẹ nhàng: “xem một chút”|你看这本书。|你看看这本书。|你看这本书看。~Hai chữ 看 phải đứng liền nhau.|你看看一下这本书。~Đã lặp thì không thêm 一下.|Bạn xem quyển sách này một chút đi.|看 → 看看, tân ngữ đứng sau.
do|5|Nói nhẹ nhàng: “chuẩn bị một chút”|我要准备行李。|我要准备准备行李。|我要准准备备行李。~Phải lặp cả từ, không lặp từng chữ.|我要准备一准备行李。~Không chen 一 vào động từ hai chữ.|Tôi phải chuẩn bị hành lý một chút.|准备 → 准备准备.
do|6|Bỏ từ “quần áo” mà vẫn rõ nghĩa|我喜欢红的衣服。|我喜欢红的。|我喜欢红。~Thiếu 的, chưa rõ là cái gì.|我喜欢的红。~的 phải đứng sau 红.|Tôi thích cái màu đỏ.|Bỏ danh từ, giữ lại tính từ + 的.
do|7|Đổi thành “mở không được”|我打开门了。|我打不开门。|我不打开门。~Nghĩa là tôi không mở cửa (vì không muốn).|我打开不门。~不 phải nằm giữa 打 và 开.|Tôi mở cửa không được.|打开 → 打不开: muốn mở mà không được.
do|8|Thêm ý “trông có vẻ”|她很高兴。|她看起来很高兴。|看她起来很高兴。~看起来 là một cụm, không tách ra.|她很看起来高兴。~很 phải đứng sau 看起来.|Cô ấy trông rất vui.|S + 看起来 + 很 + tính từ.
di|1|你 等等 我 好吗|什么 再|Bạn đợi mình một chút nhé?|Câu nhờ + 好吗 ở cuối.
di|2|我 明天 再 告诉 你|又 在|Mai tôi hẵng nói cho bạn.|Thời gian + 再 + động từ + người.|明天我再告诉你
di|3|我 陪 你 去 医院|让给 洗|Tôi đi bệnh viện cùng bạn.|陪 + người + 去 + nơi.
di|4|让 我 想一想|一下 在|Để tôi nghĩ một chút.|让我 + động từ lặp lại.
di|5|我们 休息 休息 吧|一 的|Chúng ta nghỉ một chút đi.|休息 → 休息休息.
di|6|这件 白的 有点儿 长|白 吗|Cái màu trắng này hơi dài.|这件 + màu + 的 + 有点儿 + tính từ.
di|7|我 房间的 门 打不开 了|不打开 再|Cửa phòng tôi mở không được nữa rồi.|打不开 + 了: giờ không mở được nữa.
di|8|你 今天 看起来 很 累|看见 看看|Hôm nay trông bạn rất mệt.|看起来 + 很 + tính từ.|今天你看起来很累
no|1|外面下雨了，|你等等我，好吗？|你好吗等等我？~好吗 phải ở cuối câu.|天气真好。~Đang mưa thì không nói trời đẹp.|Ngoài trời mưa rồi, bạn đợi mình một chút nhé?|Câu nhờ lịch sự kết bằng 好吗.
no|2|今天太晚了，|我们明天再去吧。|我们明天又去吧。~Việc chưa xảy ra thì dùng 再.|我们再昨天去吧。~昨天 đã qua, và 再 phải đứng sau thời gian.|Hôm nay muộn quá rồi, mai chúng ta hẵng đi nhé.|Dời việc sang lúc sau → thời gian + 再.
no|3|服务员，灯坏了，|请叫人来看看。|请人叫来看看。~Người phải đứng sau 叫.|请叫来人看看我。~Sai trật tự và sai ý.|Em ơi, đèn hỏng rồi, làm ơn gọi người đến xem.|叫 + 人 + 来 + động từ.
no|4|这个菜很好吃，|你尝尝吧。|你尝一下尝吧。~Hai chữ 尝 phải liền nhau hoặc dùng 尝一下.|你在尝尝吧。~Có 在 thì không lặp động từ.|Món này ngon lắm, bạn nếm thử đi.|尝 → 尝尝 = nếm thử một chút.
no|5|明天有考试，|我要学习学习。|我要学学习习。~Phải lặp cả từ 学习.|我要去玩儿玩儿。~Trái lẽ: mai thi mà lại đi chơi.|Mai có bài thi, tôi phải học một chút.|Động từ hai chữ lặp ABAB.
no|6|这个黑手提包太贵了，|我要那个白的。|我要那个白。~Thiếu 的.|我要那个贵的。~Đang chê đắt thì không chọn cái đắt.|Cái túi xách đen này đắt quá, tôi lấy cái trắng kia.|那个 + 白的 = cái màu trắng kia.
no|7|他说得太快，|我听不懂。|我不听懂。~不 phải nằm giữa 听 và 懂.|我听得懂。~Nghe hiểu được thì trái với ý nói quá nhanh.|Anh ấy nói nhanh quá, tôi nghe không hiểu.|V + 不 + kết quả = làm không được.
no|8|你看起来很累，|早点儿睡觉吧。|去跑步吧。~Đang mệt mà bảo đi chạy thì trái lẽ.|你很看起来。~Câu này thiếu tính từ, vô nghĩa.|Trông bạn rất mệt, ngủ sớm đi.|看起来 nêu nhận xét, vế sau là lời khuyên hợp lẽ.
da|1|我们周末去游泳，好吗？|好啊，几点去？|好吗，几点去？~Trả lời đồng ý thì nói 好, không hỏi lại 好吗.|我去年游泳了。~Người ta rủ cuối tuần này, không hỏi năm ngoái.|Cuối tuần mình đi bơi nhé? / Được, mấy giờ đi?|Đồng ý với 好吗 → 好啊, 好的, 可以.
da|2|你什么时候告诉我？|我想想再告诉你。|我想想又告诉你。~Việc chưa xảy ra thì dùng 再.|我告诉你再想想。~Sai trật tự: nghĩ trước, nói sau.|Khi nào bạn nói cho tôi? / Để tôi nghĩ rồi nói cho bạn.|Việc trước + 再 + việc sau.
da|3|你怎么不喝咖啡？|医生不让我喝。|医生让我喝。~Bác sĩ bảo uống thì không giải thích được vì sao không uống.|医生我不让喝。~我 phải đứng sau 让.|Sao bạn không uống cà phê? / Bác sĩ không cho tôi uống.|不让 + người + động từ = không cho ai làm gì.
da|4|这件衣服怎么样？|很漂亮，我可以穿穿吗？|很漂亮，我可以穿一下穿吗？~Hai chữ 穿 phải liền nhau.|很漂亮，我在穿穿。~Đang làm thì không lặp động từ.|Cái áo này thế nào? / Rất đẹp, tôi mặc thử được không?|穿穿 = mặc thử một chút.
da|5|你在家做什么？|我想休息休息。|我想休休息息。~Phải lặp cả từ 休息.|我想休息一休息。~Không chen 一 vào động từ hai chữ.|Bạn làm gì ở nhà? / Tôi muốn nghỉ một chút.|休息 → 休息休息.
da|6|你要哪条裙子？|我要红的。|我要红。~Thiếu 的.|我要的红。~的 phải đứng sau 红.|Bạn lấy cái váy nào? / Tôi lấy cái màu đỏ.|Đã biết là nói về váy thì bỏ danh từ, giữ 的.
da|7|你怎么不进去？|门打不开了。|我不打开门。~Nghe như bạn cố tình không mở.|门打得开。~Mở được thì đã vào rồi.|Sao bạn không vào? / Cửa mở không được nữa.|Muốn mở mà không được → 打不开.
da|8|大卫怎么了？|他看起来不舒服。|他不看起来舒服。~不 phải đứng trước tính từ.|他看看舒服。~看看 là xem một chút, không phải nhận xét.|David sao thế? / Trông cậu ấy không khỏe.|看起来 + 不 + tính từ.
ng|1|你陪我去买手套，好吗？|Bạn đi mua găng tay cùng mình nhé?|Bạn mua găng tay cho mình nhé?|Bạn đã mua găng tay chưa?|陪我去 = đi cùng tôi, 好吗 = được không.
ng|2|我们吃完饭再去吧。|Chúng ta ăn cơm xong hẵng đi.|Chúng ta đi rồi hẵng ăn cơm.|Chúng ta lại ăn cơm nữa đi.|Việc trước (吃完饭) + 再 + việc sau (去).
ng|3|姐姐让我洗衣服。|Chị bảo tôi giặt quần áo.|Tôi bảo chị giặt quần áo.|Chị giặt quần áo cho tôi.|Người đứng trước 让 là người bảo, người đứng sau 让 là người làm.
ng|4|你听听这是谁的声音。|Bạn nghe thử xem đây là giọng của ai.|Bạn đang nghe nhạc của ai?|Bạn nói thử xem đây là ai.|听听 = nghe thử một chút.
ng|5|我们出去运动运动吧。|Chúng ta ra ngoài vận động một chút đi.|Chúng ta vừa vận động về.|Chúng ta đi ký gửi hành lý đi.|运动运动 = vận động một chút. 托运 mới là ký gửi.
ng|6|我要那个大的，不要小的。|Tôi lấy cái to kia, không lấy cái nhỏ.|Tôi lấy cái nhỏ kia, không lấy cái to.|Tôi lấy cả cái to và cái nhỏ.|大的 = cái to, 小的 = cái nhỏ. 要 = lấy, 不要 = không lấy.
ng|7|我的手机打不开了。|Điện thoại của tôi mở không lên nữa.|Tôi không muốn mở điện thoại.|Tôi mở được điện thoại rồi.|打不开 = mở không được.
ng|8|这个房间看起来很干净。|Căn phòng này trông rất sạch.|Tôi đang nhìn căn phòng sạch.|Căn phòng này không sạch lắm.|看起来 + 很 + tính từ = trông rất ….
P
p|8|小红今天穿了一条白裙子，{看起来/看看/看见}很漂亮。|Hôm nay Tiểu Hồng mặc một chiếc váy trắng, trông rất đẹp.|Trước 很漂亮 là lời nhận xét → 看起来.
p|1|她问小月：“你陪我去买鞋，{好吗/怎么/什么}？”|Cô ấy hỏi Tiểu Nguyệt: “Bạn đi mua giày cùng mình, được không?”|Rủ rê lịch sự → 好吗 ở cuối câu.
p|2|小月说：“现在下雨呢，雨停了{再/又/还}去吧。”|Tiểu Nguyệt nói: “Bây giờ đang mưa, mưa tạnh hẵng đi.”|Việc trước (雨停了) + 再 + việc sau.
p|4|在商店里，小红说：“让我{看看/在看/看看一下}这几双鞋。”|Trong cửa hàng, Tiểu Hồng nói: “Để tôi xem mấy đôi giày này.”|让我 + động từ lặp lại. Đã lặp thì không thêm 一下.
p|6|服务员说：“这双黑{的/了/吗}是今天新来的。”|Nhân viên nói: “Đôi màu đen này là hàng mới về hôm nay.”|Màu + 的 = cái / đôi màu ….
p|3|小红说：“我想想。妈妈不{让/找/等}我买太贵的鞋。”|Tiểu Hồng nói: “Để tôi nghĩ đã. Mẹ không cho tôi mua giày đắt quá.”|不让 + người + động từ = không cho ai làm gì.
p|7|她想买，但是她的手提包{打不开/不打开/打开不}了。|Cô ấy muốn mua nhưng túi xách của cô ấy mở không được nữa.|Muốn mở mà không được → 打不开.
p|5|小月说：“你别买了，我们去喝咖啡，{休息休息/休休息息/休息一休息}吧。”|Tiểu Nguyệt nói: “Bạn đừng mua nữa, chúng ta đi uống cà phê, nghỉ một chút đi.”|Động từ hai chữ lặp ABAB.
D|星期六下午，小王想请小李去看电影。小李说：“我妈妈病了，我要陪她去医院，明天再看吧。”小王说：“你去吧，我等你电话。”晚上小李给他打电话：“妈妈好多了，明天下午看电影，好吗？”|Chiều thứ Bảy, Tiểu Vương muốn mời Tiểu Lý đi xem phim. Tiểu Lý nói: “Mẹ mình ốm rồi, mình phải đưa mẹ đi bệnh viện, mai hẵng xem nhé.” Tiểu Vương nói: “Bạn đi đi, mình đợi điện thoại của bạn.” Buổi tối Tiểu Lý gọi điện cho cậu ấy: “Mẹ mình đỡ nhiều rồi, chiều mai xem phim nhé?”
d|3|小李请小王去看电影。|0|Tiểu Lý mời Tiểu Vương đi xem phim.|Trong bài: 小王想请小李 (Tiểu Vương muốn mời Tiểu Lý), ngược lại.
d|2|他们星期六没去看电影。|1|Thứ Bảy họ không đi xem phim.|Trong bài: 明天再看吧 (mai hẵng xem).
d|1|小李想星期天下午看电影。|1|Tiểu Lý muốn xem phim vào chiều Chủ nhật.|Hôm nay là thứ Bảy, 明天下午看电影，好吗 → chiều Chủ nhật.
D|我在商店看到两件衣服。白的很漂亮，但是有点儿长。黑的不长，看起来也很好，但是太贵了。服务员说：“您穿穿看看吧。”我说：“谢谢，让我再想想。”|Tôi nhìn thấy hai bộ quần áo ở cửa hàng. Cái trắng rất đẹp nhưng hơi dài. Cái đen không dài, trông cũng rất được nhưng đắt quá. Nhân viên nói: “Chị mặc thử xem đi.” Tôi nói: “Cảm ơn, để tôi nghĩ thêm đã.”
d|6|白的有点儿长。|1|Cái màu trắng hơi dài.|Trong bài: 白的很漂亮，但是有点儿长.
d|8|黑的看起来不好。|0|Cái màu đen trông không đẹp.|Trong bài: 看起来也很好 (trông cũng rất được).
d|4|服务员让“我”穿穿那两件衣服。|1|Nhân viên bảo “tôi” mặc thử hai bộ đồ đó.|Trong bài: 您穿穿看看吧 (chị mặc thử xem đi).
D|早上八点，我要去机场，但是我的行李箱打不开了。爸爸看了看，说：“别怕，让我想想。”五分钟以后，他打开了。爸爸说：“你休息休息，我开车送你去。”到了机场，我托运了行李，跟爸爸说再见。|8 giờ sáng, tôi phải ra sân bay nhưng va li của tôi mở không được. Bố xem một chút rồi nói: “Đừng sợ, để bố nghĩ xem.” Năm phút sau bố mở được. Bố nói: “Con nghỉ một chút đi, bố lái xe đưa con đi.” Đến sân bay, tôi ký gửi hành lý, tạm biệt bố.
d|7|爸爸也打不开行李箱。|0|Bố cũng không mở được va li.|Trong bài: 五分钟以后，他打开了 (năm phút sau bố mở được).
d|5|爸爸让“我”休息休息。|1|Bố bảo “tôi” nghỉ một chút.|Trong bài: 你休息休息，我开车送你去.
`);
