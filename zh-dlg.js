'use strict';
/* zh-dlg.js (v105): bài nghe hội thoại hai người, tự soạn, chỉ dùng từ của buổi đó và các buổi trước. Nạp TRƯỚC zh.js.
   Mỗi hội thoại cách nhau một dòng trống. M / F = lời người nam / nữ (thêm * = câu chứa đáp án) · ? câu hỏi · = đáp án đúng · - đáp án sai|nghĩa|vì sao sai · ! giải thích */
window.ZH_DLG = (src => {
  const out = {}; let id = '';
  src.trim().split(/\n\s*\n/).forEach(b => {
    const d = { lines: [], o: [], w: [] };
    b.trim().split('\n').forEach(r => {
      const m = r.trim().match(/^([MF]\*?|[#?=!-])\s+(.*)$/); if (!m) return; const k = m[1], c = m[2].split('|').map(x => x.trim());
      if (k === '#') { id = c[0]; out[id] = out[id] || []; } else if (/^[MF]/.test(k)) d.lines.push({ s: k[0], h: c[0], vi: c[1], key: k.length > 1 });
      else if (k === '?') { d.q = c[0]; d.qvi = c[1]; } else if (k === '=') { d.a = c[0]; d.o.push(c); } else if (k === '-') { d.o.push(c); d.w.push([c[0], c[2]]); } else if (k === '!') d.exp = m[2];
    });
    if (d.lines.length) out[id].push(d);
  });
  return out;
})(`
# hsk2-b1
F 你想去哪儿旅游？|Bạn muốn đi du lịch ở đâu?
M* 我想去北京，你呢？|Tôi muốn đi Bắc Kinh, còn bạn?
F 我也想去，我们一起去吧。|Tôi cũng muốn đi, chúng ta cùng đi nhé.
? 他们想去哪儿？|Họ muốn đi đâu?
= 北京|Bắc Kinh
- 上海|Thượng Hải|Trong bài không ai nhắc đến Thượng Hải.
- 越南|Việt Nam|Trong bài không ai nhắc đến Việt Nam.
! Người nam nói 我想去北京 (tôi muốn đi Bắc Kinh). Người nữ nói 我也想去: 也 nghĩa là “cũng”, tức là muốn đi cùng một nơi. Vì vậy cả hai đều muốn đi 北京.

M 你喜欢什么运动？|Bạn thích môn thể thao nào?
F* 我最喜欢跑步，你呢？|Tôi thích nhất là chạy bộ, còn bạn?
M 我最喜欢踢足球。|Tôi thích nhất là đá bóng.
? 女的最喜欢什么运动？|Người nữ thích nhất môn nào?
= 跑步|Chạy bộ
- 踢足球|Đá bóng|Đây là môn người nam thích, câu hỏi lại hỏi người nữ (女的).
- 游泳|Bơi|Không ai nói đến bơi.
! Câu hỏi có 女的 (người nữ), nên chỉ nghe lời của người nữ: 我最喜欢跑步. 最喜欢 = thích nhất. Bẫy là 踢足球, đó là lời người nam.

F 你看见我的猫了吗？|Bạn có thấy con mèo của tôi không?
M 它不在椅子上吗？|Nó không ở trên ghế à?
F 不在。|Không có.
M* 你看，它在桌子旁边睡觉呢。|Bạn xem, nó đang ngủ bên cạnh bàn kìa.
? 猫在哪儿？|Con mèo ở đâu?
= 桌子旁边|Bên cạnh bàn
- 椅子上|Trên ghế|Người nam đoán là trên ghế, nhưng người nữ trả lời 不在 (không có ở đó).
- 桌子上|Trên bàn|Người nam nói 桌子旁边 (bên cạnh bàn), không phải 桌子上 (trên bàn).
! Câu cuối mới là chỗ thật của con mèo: 它在桌子旁边. Mẫu câu: 在 + đồ vật + 旁边 = ở bên cạnh cái gì. Bài nghe hay nêu một chỗ sai trước rồi mới nói chỗ đúng, nên cần nghe đến hết.

M 我觉得九月去北京最好。|Tôi thấy tháng 9 đi Bắc Kinh là đẹp nhất.
F 为什么？|Vì sao?
M* 因为九月天气不冷也不热。|Vì tháng 9 thời tiết không lạnh cũng không nóng.
? 为什么九月去北京最好？|Vì sao tháng 9 đi Bắc Kinh là đẹp nhất?
= 天气很好|Thời tiết đẹp
- 人很少|Ít người|Trong bài không nói gì về số người.
- 东西便宜|Đồ rẻ|Trong bài không nói gì về giá cả.
! Hỏi 为什么 thì tìm câu có 因为 (bởi vì). 不冷也不热 = không lạnh cũng không nóng, nghĩa là thời tiết dễ chịu, nên chọn 天气很好. Đáp án diễn đạt lại ý chứ không lặp đúng từng chữ.

F 这个椅子是新的吗？|Cái ghế này là đồ mới à?
M* 椅子不是新的，桌子是新的。|Ghế không phải đồ mới, bàn mới là đồ mới.
F 你的桌子很漂亮。|Bàn của bạn đẹp đấy.
? 什么是新的？|Cái gì là đồ mới?
= 桌子|Cái bàn
- 椅子|Cái ghế|Người nam nói 椅子不是新的 (ghế không phải đồ mới).
- 电脑|Máy tính|Trong bài không nhắc đến máy tính.
! Chú ý chữ 不 trong câu của người nam: 椅子不是新的 là phủ định, sau đó mới là 桌子是新的. 新的 = cái mới, đồ mới (的 thay cho danh từ đã biết).

M 你的猫真漂亮！|Con mèo của bạn đẹp thật!
F 是啊，它的眼睛很大。|Ừ, mắt nó to lắm.
M 它几岁了？|Nó mấy tuổi rồi?
F* 两岁了。|Hai tuổi rồi.
? 猫几岁了？|Con mèo mấy tuổi rồi?
= 两岁|Hai tuổi
- 一岁|Một tuổi|Người nữ nói 两岁 (hai tuổi).
- 三岁|Ba tuổi|Người nữ nói 两岁 (hai tuổi).
! 几岁了 = mấy tuổi rồi. Câu trả lời là 两岁了. Đứng trước 岁 phải dùng 两, không dùng 二.

F 星期六你想做什么？|Thứ Bảy bạn muốn làm gì?
M* 我要和朋友一起去踢足球。|Tôi sẽ đi đá bóng cùng bạn.
F 我也想去，可以吗？|Tôi cũng muốn đi, được không?
M 可以啊！|Được chứ!
? 男的星期六要做什么？|Thứ Bảy người nam sẽ làm gì?
= 去踢足球|Đi đá bóng
- 去看电影|Đi xem phim|Không ai nói đến xem phim.
- 去朋友家|Đến nhà bạn|Có từ 朋友 (bạn), nhưng là 和朋友一起 (cùng với bạn), không phải đến nhà bạn.
! 要 + động từ = sẽ làm, định làm. 和朋友一起去踢足球 = cùng bạn đi đá bóng. Nghe thấy chữ 朋友 chưa đủ, phải nghe cả cụm.

M 你想买这只猫吗？|Bạn muốn mua con mèo này à?
F 它很可爱，但是我不想买。|Nó rất đáng yêu, nhưng tôi không muốn mua.
M 为什么？|Vì sao?
F* 因为我家已经有两只猫了。|Vì nhà tôi đã có hai con mèo rồi.
? 女的为什么不买猫？|Vì sao người nữ không mua mèo?
= 她家有猫了|Nhà cô ấy có mèo rồi
- 猫不漂亮|Mèo không đẹp|Người nữ khen nó 很可爱 (rất đáng yêu).
- 猫太贵了|Mèo đắt quá|Trong bài không nói gì về giá.
! Lý do nằm sau 因为: 我家已经有两只猫了 = nhà tôi đã có hai con mèo rồi. 但是 (nhưng) báo hiệu ý chuyển hướng: khen đáng yêu nhưng không mua.

# hsk2-b2
F 你每天几点起床？|Mỗi ngày bạn dậy lúc mấy giờ?
M* 我每天六点半起床。|Mỗi ngày tôi dậy lúc 6 rưỡi.
F 我七点起床。|Tôi dậy lúc 7 giờ.
? 男的几点起床？|Người nam dậy lúc mấy giờ?
= 六点半|6 giờ rưỡi
- 六点|6 giờ|Còn chữ 半 (rưỡi) phía sau: 六点半.
- 七点|7 giờ|Đây là giờ người nữ dậy.
! Câu hỏi hỏi 男的 (người nam). Người nam nói 六点半, 半 = nửa, tức 6 giờ 30. Hai đáp án sai: một cái thiếu 半, một cái là giờ của người nữ.

M 起床以后你做什么？|Sau khi dậy bạn làm gì?
F* 我先刷牙，然后吃早饭。|Tôi đánh răng trước, sau đó ăn sáng.
M 我先去跑步。|Tôi thì đi chạy bộ trước.
? 女的起床以后先做什么？|Sau khi dậy người nữ làm gì trước?
= 刷牙|Đánh răng
- 吃早饭|Ăn sáng|Việc này đứng sau 然后 (sau đó), nên là việc thứ hai.
- 跑步|Chạy bộ|Đây là việc của người nam.
! Mẫu 先 A 然后 B = làm A trước, sau đó làm B. Câu hỏi có 先 (trước tiên) nên lấy phần ngay sau 先: 刷牙.

F 你怎么了？|Bạn sao vậy?
M* 我生病了，身体不舒服。|Tôi bị ốm rồi, trong người khó chịu.
F 你去医院了吗？|Bạn đi bệnh viện chưa?
M 去了，医生说要多休息。|Đi rồi, bác sĩ bảo phải nghỉ ngơi nhiều.
? 男的怎么了？|Người nam bị sao?
= 他生病了|Anh ấy bị ốm
- 他很忙|Anh ấy rất bận|Người nam không nói mình bận.
- 他没睡觉|Anh ấy không ngủ|Trong bài không nhắc chuyện ngủ.
! 怎么了 = bị sao vậy. Trả lời: 我生病了 (tôi bị ốm). 不舒服 (khó chịu), 医院 (bệnh viện), 医生 (bác sĩ) đều là từ gợi ý cùng chủ đề.

M 医生，这个药一天吃几次？|Bác sĩ ơi, thuốc này một ngày uống mấy lần?
F* 一天吃三次，每次吃两个。|Một ngày uống ba lần, mỗi lần hai viên.
M 好，谢谢医生。|Vâng, cảm ơn bác sĩ.
? 这个药一天吃几次？|Thuốc này một ngày uống mấy lần?
= 三次|Ba lần
- 两次|Hai lần|两 là số viên mỗi lần (每次吃两个), không phải số lần.
- 一次|Một lần|一 nằm trong 一天 (một ngày), không phải số lần.
! Câu có ba con số: 一天 (một ngày), 三次 (ba lần), 两个 (hai viên). Câu hỏi là 几次 nên chỉ lấy số đứng ngay trước 次 (lần).

F 你弟弟多高？|Em trai bạn cao bao nhiêu?
M* 他一米七，我一米八。|Nó 1 mét 7, tôi 1 mét 8.
F 你们都很高！|Anh em bạn đều cao nhỉ!
? 男的多高？|Người nam cao bao nhiêu?
= 一米八|1 mét 8
- 一米七|1 mét 7|Đó là chiều cao của em trai: 他一米七.
- 一米六|1 mét 6|Trong bài không có số này.
! Người nam nói hai số trong một câu: 他 (nó, em trai) 一米七, 我 (tôi) 一米八. Câu hỏi hỏi chính người nam, nên lấy số đi với 我.

M 你爸爸什么时候出院？|Khi nào bố bạn xuất viện?
F* 医生说他明天可以出院。|Bác sĩ nói ngày mai bố được xuất viện.
M 太好了！出院以后要多休息。|Tốt quá! Xuất viện rồi phải nghỉ ngơi nhiều nhé.
? 爸爸什么时候出院？|Khi nào bố xuất viện?
= 明天|Ngày mai
- 今天|Hôm nay|Bác sĩ nói 明天 (ngày mai).
- 星期天|Chủ nhật|Trong bài không nhắc đến Chủ nhật.
! Hỏi 什么时候 (khi nào) thì nghe từ chỉ thời gian. Từ chỉ thời gian đứng sau chủ ngữ, trước động từ: 他明天可以出院.

F 我们下午去公园，好吗？|Buổi chiều mình đi công viên nhé?
M* 对不起，我下午很忙，没有时间。|Xin lỗi, chiều tôi bận lắm, không có thời gian.
F 那我们明天去吧。|Vậy mai mình đi nhé.
? 男的下午为什么不去公园？|Vì sao chiều nay người nam không đi công viên?
= 他很忙|Anh ấy bận
- 他生病了|Anh ấy ốm|Người nam không nói mình ốm.
- 他很累|Anh ấy mệt|Người nam nói 忙 (bận), không nói 累 (mệt).
! 对不起 (xin lỗi) thường mở đầu lời từ chối, ngay sau đó là lý do: 我下午很忙，没有时间. Dễ nhầm 忙 máng (bận) với 累 lèi (mệt).

M 你每天早上都去跑步吗？|Sáng nào bạn cũng đi chạy bộ à?
F 是啊，我每天六点去公园跑步。|Ừ, ngày nào tôi cũng ra công viên chạy lúc 6 giờ.
M 你累不累？|Bạn có mệt không?
F* 不累，跑步以后我觉得身体很舒服。|Không mệt, chạy xong tôi thấy người rất thoải mái.
? 跑步以后，女的觉得怎么样？|Sau khi chạy bộ, người nữ thấy thế nào?
= 很舒服|Rất thoải mái
- 很累|Rất mệt|Người nữ trả lời 不累 (không mệt).
- 不高兴|Không vui|Trong bài không nói điều này.
! 以后 đứng sau động từ: 跑步以后 = sau khi chạy bộ. Phần sau nó là câu trả lời: 我觉得身体很舒服. Chữ 累 có trong bài nhưng đi với 不.

# hsk2-b3
M 哪件衣服是你的？|Cái áo nào là của bạn?
F* 左边那件红色的是我的。|Cái màu đỏ bên trái là của tôi.
M 右边那件黑色的呢？|Thế cái màu đen bên phải?
F 是我丈夫的。|Của chồng tôi.
? 她的衣服是什么颜色的？|Áo của người nữ màu gì?
= 红色|Màu đỏ
- 黑色|Màu đen|Áo màu đen là của chồng cô ấy.
- 粉色|Màu hồng|Trong bài không nhắc đến màu hồng.
! 左边那件红色的是我的 = cái màu đỏ bên trái là của tôi. 红色的 = cái màu đỏ (lược bỏ chữ 衣服), 我的 = của tôi. Mỗi màu gắn với một người, nhớ ghép đúng cặp.

F 这块手表真漂亮！多少钱？|Chiếc đồng hồ này đẹp thật! Bao nhiêu tiền?
M* 两千块。|Hai nghìn tệ.
F 太贵了！|Đắt quá!
? 手表多少钱？|Đồng hồ bao nhiêu tiền?
= 两千块|Hai nghìn tệ
- 三千块|Ba nghìn tệ|Người nam nói 两千 (hai nghìn).
- 两百块|Hai trăm tệ|千 là nghìn, 百 mới là trăm.
! 千 qiān = nghìn, 百 bǎi = trăm. Hai nghìn nói là 两千. Chữ 块 đầu tiên là lượng từ của đồng hồ (这块手表), chữ 块 sau là “tệ”.

M 早上你喝咖啡吗？|Buổi sáng bạn uống cà phê không?
F* 不喝，我每天早上喝一杯牛奶。|Không, sáng nào tôi cũng uống một cốc sữa.
M 我喜欢喝咖啡。|Tôi thích uống cà phê.
? 女的早上喝什么？|Buổi sáng người nữ uống gì?
= 牛奶|Sữa
- 咖啡|Cà phê|Người nữ nói 不喝. Người thích cà phê là người nam.
- 水|Nước|Trong bài không nhắc đến nước.
! Người nữ trả lời 不喝 (không uống cà phê), rồi nói tiếp 我每天早上喝一杯牛奶. Sau chữ 不 thường là phần đính chính, đó mới là đáp án.

F 你看见今天的报纸了吗？|Anh có thấy tờ báo hôm nay không?
M* 在椅子上，在手表旁边。|Ở trên ghế, cạnh cái đồng hồ.
F 看见了，谢谢！|Thấy rồi, cảm ơn anh!
? 报纸在哪儿？|Tờ báo ở đâu?
= 椅子上|Trên ghế
- 桌子上|Trên bàn|Người nam nói 椅子 yǐzi (ghế), không phải 桌子 zhuōzi (bàn).
- 房间外边|Ngoài phòng|Trong bài không nói điều này.
! 在 + đồ vật + 上 = ở trên cái gì. 椅子 yǐzi và 桌子 zhuōzi đều kết thúc bằng 子, nên phải nghe âm đầu để phân biệt.

M 这是谁的房间？|Đây là phòng của ai?
F* 这是我女儿的，她最喜欢粉色。|Đây là phòng con gái tôi, nó thích nhất màu hồng.
M 真漂亮！|Đẹp thật!
? 这是谁的房间？|Đây là phòng của ai?
= 女儿的|Của con gái
- 她自己的|Của chính cô ấy|Cô ấy nói 我女儿的 (của con gái tôi), không phải 我的 (của tôi).
- 儿子的|Của con trai|Người nữ nói 女儿 (con gái), không phải 儿子 (con trai).
! 谁的 = của ai. 我女儿的 = của con gái tôi, lược bỏ chữ 房间. Nghe hết cụm: 我 chưa phải là đáp án, vì phía sau còn 女儿的.

F 这个手表是你买的吗？|Chiếc đồng hồ này anh mua à?
M* 不是，是我妈妈送我的。|Không, mẹ tôi tặng tôi đấy.
F 你妈妈真好！|Mẹ anh tốt thật!
? 手表是谁送的？|Ai tặng chiếc đồng hồ?
= 他妈妈|Mẹ anh ấy
- 他自己买的|Anh ấy tự mua|Khi được hỏi có phải tự mua không, anh ấy trả lời 不是.
- 他朋友|Bạn anh ấy|Trong bài không nhắc đến bạn bè.
! 送 = tặng. 是我妈妈送我的 = là mẹ tôi tặng tôi. Cấu trúc 是……的 nhấn mạnh ai là người làm việc đó.

M 你丈夫几点上班？|Chồng bạn mấy giờ đi làm?
F* 他八点上班，但是七点就出去了。|Anh ấy 8 giờ vào làm, nhưng 7 giờ đã ra khỏi nhà rồi.
M 他真早！|Sớm thật!
? 丈夫几点上班？|Người chồng mấy giờ vào làm?
= 八点|8 giờ
- 七点|7 giờ|7 giờ là lúc ra khỏi nhà (出去), không phải giờ vào làm.
- 九点|9 giờ|Trong bài không có giờ này.
! Câu có hai mốc giờ, mỗi mốc gắn với một động từ: 八点上班 (8 giờ vào làm), 七点出去 (7 giờ ra ngoài). Câu hỏi có 上班 nên chọn 八点.

F 我想喝牛奶，牛奶在哪儿？|Tôi muốn uống sữa, sữa ở đâu?
M 在冰箱里，你看一下。|Trong tủ lạnh, bạn xem thử đi.
F* 冰箱里没有牛奶了。|Trong tủ lạnh hết sữa rồi.
M 那我去商店买。|Vậy để tôi ra cửa hàng mua.
? 男的要去哪儿？|Người nam sẽ đi đâu?
= 商店|Cửa hàng
- 公园|Công viên|Trong bài không nhắc đến công viên.
- 公司|Công ty|Trong bài không nhắc đến công ty.
! 没有……了 = hết rồi, không còn nữa. Vì hết sữa nên người nam nói 那我去商店买 (vậy để tôi ra cửa hàng mua). 那 ở đầu câu = “vậy thì”.

# hsk2-b4
M 生日快乐！这是送给你的。|Chúc mừng sinh nhật! Cái này tặng bạn.
F 谢谢！是什么？是手机吗？|Cảm ơn! Là gì vậy? Điện thoại à?
M* 不是，是一本书。|Không, là một quyển sách.
? 男的送了什么？|Người nam tặng gì?
= 一本书|Một quyển sách
- 一个手机|Một chiếc điện thoại|Người nữ đoán là điện thoại, người nam trả lời 不是.
- 一块手表|Một chiếc đồng hồ|Trong bài không nhắc đến đồng hồ.
! Người nữ đoán 是手机吗？ và người nam đáp 不是，是一本书. Lời đoán có 吗 chưa phải sự thật, hãy đợi câu trả lời. 本 là lượng từ của sách.

F 早上谁给我打电话了？|Buổi sáng ai gọi điện cho em vậy?
M* 是你妈妈打的，儿子接的电话。|Mẹ em gọi, con trai nghe máy.
F 好，我现在给她打。|Được, giờ em gọi cho mẹ.
? 电话是谁打的？|Ai gọi điện đến?
= 妈妈|Mẹ
- 儿子|Con trai|Con trai là người nghe máy (接), không phải người gọi (打).
- 女的|Người nữ|Người nữ là người được gọi, và bây giờ mới gọi lại.
! 打电话 = gọi điện, 接电话 = nghe máy. Câu hỏi là 谁打的 nên tìm người đứng trước 打: 你妈妈打的.

M 你在这儿工作多长时间了？|Bạn làm ở đây bao lâu rồi?
F* 已经三年了，你呢？|Đã ba năm rồi, còn bạn?
M 我是今年来的。|Tôi mới đến năm nay.
? 女的在这儿工作多长时间了？|Người nữ làm ở đây bao lâu rồi?
= 三年|Ba năm
- 三个月|Ba tháng|Người nữ nói 三年 (ba năm), không phải ba tháng.
- 一年|Một năm|Trong bài không nói một năm.
! 多长时间 hỏi khoảng thời gian (bao lâu). 已经三年了 = đã ba năm rồi. Nói năm thì dùng 三年, không cần 个; nói tháng thì phải là 三个月.

F 你是怎么认识小李的？|Anh quen Tiểu Lý thế nào?
M* 我们是大学同学。|Chúng tôi là bạn học đại học.
F 他现在做什么工作？|Giờ anh ấy làm nghề gì?
M 他是医生。|Anh ấy là bác sĩ.
? 男的和小李是什么关系？|Người nam và Tiểu Lý có quan hệ gì?
= 同学|Bạn học
- 老师和学生|Thầy và trò|Trong bài không nhắc đến thầy trò. 医生 (bác sĩ) chỉ là nghề của Tiểu Lý.
- 哥哥和弟弟|Anh em|Trong bài không nói họ là anh em.
! 是什么关系 = có quan hệ gì. Người nam nói 我们是大学同学 (chúng tôi là bạn học đại học). Chữ 医生 xuất hiện khi hỏi sang nghề nghiệp, là bẫy.

M 你是什么时候开始学汉语的？|Bạn bắt đầu học tiếng Trung khi nào?
F* 我二十岁的时候开始学的。|Tôi bắt đầu học lúc 20 tuổi.
M 你现在多大？|Giờ bạn bao nhiêu tuổi?
F 二十二岁。|22 tuổi.
? 女的是什么时候开始学汉语的？|Người nữ bắt đầu học tiếng Trung khi nào?
= 二十岁的时候|Lúc 20 tuổi
- 二十二岁的时候|Lúc 22 tuổi|22 là tuổi hiện nay của cô ấy.
- 十二岁的时候|Lúc 12 tuổi|Người nữ nói 二十岁, không phải 十二岁. Hai số này dễ nghe nhầm.
! ……的时候 = khi, lúc. 二十岁的时候开始学的 = bắt đầu học lúc 20 tuổi. Phân biệt 二十 èrshí (20) và 十二 shí’èr (12).

F 这个工作是你自己找的吗？|Công việc này anh tự tìm à?
M* 不是，是我姐姐帮我介绍的。|Không, chị gái tôi giới thiệu giúp.
F 你喜欢这个工作吗？|Anh có thích công việc này không?
M 非常喜欢。|Rất thích.
? 谁帮男的介绍的工作？|Ai giới thiệu việc cho người nam?
= 他姐姐|Chị gái anh ấy
- 他同学|Bạn học của anh ấy|Trong bài không nhắc đến bạn học.
- 他自己找的|Anh ấy tự tìm|Người nam trả lời 不是 khi được hỏi có phải tự tìm không.
! 帮 + người + động từ = làm giúp ai. 是我姐姐帮我介绍的 = là chị tôi giới thiệu giúp tôi. 是……的 nhấn mạnh người làm.

M 晚上一起去看电影，怎么样？|Tối nay cùng đi xem phim nhé?
F* 我晚上要工作，明天晚上可以吗？|Tối nay tôi phải làm việc, tối mai được không?
M 可以，明天七点吧。|Được, 7 giờ ngày mai nhé.
? 他们什么时候去看电影？|Khi nào họ đi xem phim?
= 明天晚上|Tối mai
- 今天晚上|Tối nay|Tối nay người nữ phải làm việc.
- 明天上午|Sáng mai|Người nữ nói 明天晚上 (tối mai).
! Lời rủ ban đầu là 晚上 (tối nay), nhưng người nữ đổi sang 明天晚上 và người nam đồng ý 可以. Trong bài nghe hẹn giờ, chọn phương án mà cả hai chốt cuối cùng.

F 照片上这个人是谁？真帅！|Người trong ảnh là ai vậy? Đẹp trai thật!
M 是我哥哥。|Anh trai tôi.
F 他是做什么工作的？|Anh ấy làm nghề gì?
M* 他是厨师，他做的菜非常好吃。|Anh ấy là đầu bếp, món anh ấy nấu ngon lắm.
? 哥哥做什么工作？|Anh trai làm nghề gì?
= 厨师|Đầu bếp
- 司机|Tài xế|Trong bài không nhắc đến tài xế.
- 护士|Y tá|Trong bài không nhắc đến y tá.
! 他是厨师 = anh ấy là đầu bếp. Nếu chưa nghe kịp từ 厨师, câu sau giúp bạn đoán: 他做的菜非常好吃 (món anh ấy nấu rất ngon).

# hsk2-b5
F 晚上我们去饭馆吃饭吧。|Tối nay mình đi ăn nhà hàng đi.
M* 外面太冷了，就在家吃吧。|Ngoài trời lạnh quá, ăn ở nhà thôi.
F 好，我准备做鱼。|Được, em định nấu cá.
? 他们晚上在哪儿吃饭？|Tối nay họ ăn ở đâu?
= 家里|Ở nhà
- 饭馆|Nhà hàng|Đây là đề nghị ban đầu, người nam không đồng ý.
- 公司|Công ty|Trong bài không nhắc đến công ty.
! 就……吧 = thôi thì cứ… đi, dùng để chốt một lựa chọn. Người nam nói 就在家吃吧, người nữ đáp 好 (đồng ý), nên họ ăn ở nhà.

M 这件衣服怎么样？|Cái áo này thế nào?
F* 颜色不错，但是有点儿小。|Màu được đấy, nhưng hơi nhỏ.
M 那我看一下大的。|Vậy tôi xem cái to.
? 女的觉得这件衣服怎么样？|Người nữ thấy cái áo này thế nào?
= 有点儿小|Hơi nhỏ
- 有点儿大|Hơi to|Người nữ nói 小 (nhỏ). Chữ 大 là cái áo người nam định xem tiếp.
- 颜色不好看|Màu không đẹp|Người nữ khen 颜色不错 (màu được đấy).
! 有点儿 + tính từ = hơi…, thường để chê nhẹ. Khen trước, chê sau: 颜色不错，但是有点儿小. Ý chính nằm sau 但是.

F 你还喝咖啡吗？|Anh uống cà phê nữa không?
M* 不喝了，我今天已经喝了三杯了。|Không uống nữa, hôm nay tôi uống ba cốc rồi.
F 是啊，喝多了对身体不好。|Đúng đấy, uống nhiều không tốt cho sức khỏe.
? 男的今天喝了几杯咖啡？|Hôm nay người nam uống mấy cốc cà phê?
= 三杯|Ba cốc
- 两杯|Hai cốc|Người nam nói 三杯 (ba cốc).
- 四杯|Bốn cốc|Anh ấy nói 不喝了 (không uống nữa), nên không có cốc thứ tư.
! 已经喝了三杯了 = đã uống ba cốc rồi. 不……了 = không… nữa. 对身体不好 = không tốt cho sức khỏe.

M 今天下午去不去打球？|Chiều nay đi đánh bóng không?
F* 不去了，明天有考试，我要准备一下。|Không đi, mai có bài thi, tôi phải chuẩn bị.
M 好，那考试以后再去吧。|Được, vậy thi xong rồi đi.
? 女的今天下午要做什么？|Chiều nay người nữ sẽ làm gì?
= 准备考试|Ôn thi
- 去打球|Đi đánh bóng|Người nữ nói 不去了 (không đi nữa).
- 去考试|Đi thi|Bài thi là ngày mai (明天), hôm nay chỉ chuẩn bị.
! Người nữ nói 明天有考试，我要准备一下: bài thi ở 明天 (ngày mai), còn chiều nay là 准备 (chuẩn bị, ôn). Phân biệt 准备考试 (ôn thi) với 去考试 (đi thi).

F 昨天的考试怎么样？|Bài thi hôm qua thế nào?
M* 听和说还可以，写不太好。|Nghe và nói thì tạm được, viết không tốt lắm.
F 为什么？|Vì sao?
M 很多字我都不会写。|Nhiều chữ tôi không biết viết.
? 男的什么不好？|Người nam kém phần nào?
= 写|Viết
- 听|Nghe|听和说还可以: nghe và nói tạm được.
- 说|Nói|听和说还可以: nghe và nói tạm được.
! 还可以 = tạm được, 不太好 = không tốt lắm. Câu cuối giải thích thêm: 很多字我都不会写 (nhiều chữ không biết viết).

M 你想吃什么？米粉还是包子？|Bạn muốn ăn gì? Bún hay bánh bao?
F* 我想吃包子，再喝一杯茶。|Tôi muốn ăn bánh bao, uống thêm một cốc trà.
M 好，我吃米粉。|Được, tôi ăn bún.
? 女的想吃什么？|Người nữ muốn ăn gì?
= 包子|Bánh bao
- 米粉|Bún|Đây là món của người nam.
- 面包|Bánh mì|Người nữ nói 包子 bāozi (bánh bao), không phải 面包 miànbāo (bánh mì).
! A 还是 B？ = A hay B? Người trả lời chọn một trong hai: 我想吃包子. Hai từ 包子 và 面包 cùng có chữ 包, nghe kỹ âm đứng cạnh nó.

F 这个字是什么意思？|Chữ này nghĩa là gì?
M* 我也不知道，我们问一下老师吧。|Tôi cũng không biết, mình hỏi cô giáo đi.
F 好，老师在教室里。|Được, cô đang ở trong lớp.
? 他们要做什么？|Họ sẽ làm gì?
= 问老师|Hỏi cô giáo
- 看电影|Xem phim|Trong bài không nhắc đến phim.
- 写作业|Làm bài tập|Họ hỏi nghĩa của chữ, không ai nói đến bài tập.
! 问一下 = hỏi một chút. 一下 làm lời nói nhẹ nhàng hơn. 我们……吧 = chúng ta… đi, là lời đề nghị, người nữ đáp 好 nên họ sẽ làm việc đó.

M 你买了什么水果？|Bạn mua hoa quả gì?
F 我买了苹果和西瓜。|Tôi mua táo và dưa hấu.
M 多少钱？|Bao nhiêu tiền?
F* 苹果十块，西瓜二十块。|Táo 10 tệ, dưa hấu 20 tệ.
? 西瓜多少钱？|Dưa hấu bao nhiêu tiền?
= 二十块|20 tệ
- 十块|10 tệ|Đây là tiền táo (苹果).
- 三十块|30 tệ|30 là tổng của cả hai, câu hỏi chỉ hỏi dưa hấu.
! Hai loại quả, hai giá: 苹果十块, 西瓜二十块. Đọc trước câu hỏi để biết cần nghe giá của 西瓜 xīguā (dưa hấu).

# hsk2-b6
F 我想去北京旅游，什么时候去最好？|Em muốn đi du lịch Bắc Kinh, đi lúc nào đẹp nhất?
M* 我觉得九月最好，八月太热了。|Anh thấy tháng 9 đẹp nhất, tháng 8 nóng quá.
F 好，那我就九月去吧。|Được, vậy em đi tháng 9.
? 女的几月去北京？|Người nữ đi Bắc Kinh tháng mấy?
= 九月|Tháng 9
- 八月|Tháng 8|Người nam nói tháng 8 太热了 (nóng quá).
- 六月|Tháng 6|Trong bài không nhắc đến tháng 6.
! Ôn Buổi 1 và 5: 最好 = tốt nhất; 就……吧 = chốt lựa chọn. Câu cuối của người nữ chốt lại: 那我就九月去吧.

M 你丈夫身体好了吗？|Chồng chị khỏe chưa?
F* 好多了，但是医生说下个星期才能出院。|Đỡ nhiều rồi, nhưng bác sĩ nói tuần sau mới được xuất viện.
M 让他多休息。|Bảo anh ấy nghỉ ngơi nhiều nhé.
? 她丈夫现在在哪儿？|Chồng của người nữ hiện ở đâu?
= 医院|Bệnh viện
- 家里|Ở nhà|Tuần sau mới xuất viện, nên bây giờ chưa ở nhà.
- 公司|Công ty|Trong bài không nhắc đến công ty.
! Câu này phải suy ra: 下个星期才能出院 = tuần sau mới được xuất viện, vậy hiện giờ vẫn ở bệnh viện. 才 = mãi đến lúc đó mới.

F 哪个手表是你的？|Đồng hồ nào là của anh?
M 右边那个黑色的。|Cái màu đen bên phải.
F 真漂亮！是你自己买的吗？|Đẹp thật! Anh tự mua à?
M* 不是，是生日的时候儿子送我的。|Không, con trai tặng tôi hôm sinh nhật.
? 手表是谁买的？|Ai mua chiếc đồng hồ?
= 他儿子|Con trai anh ấy
- 他自己|Chính anh ấy|Người nam trả lời 不是.
- 他妻子|Vợ anh ấy|Trong bài không nhắc đến vợ.
! Ôn Buổi 3 và 4: 右边那个黑色的 (cái màu đen bên phải), 是……的 nhấn mạnh người làm. Con trai tặng, nên người mua là con trai.

M 你为什么每天都跑步？|Vì sao ngày nào bạn cũng chạy bộ?
F* 因为跑步对身体好，我现在很少生病。|Vì chạy bộ tốt cho sức khỏe, giờ tôi ít khi ốm.
M 那我以后也和你一起跑步吧。|Vậy từ nay tôi cũng chạy cùng bạn.
? 女的为什么每天跑步？|Vì sao người nữ chạy bộ mỗi ngày?
= 对身体好|Tốt cho sức khỏe
- 她想认识朋友|Muốn làm quen bạn bè|Trong bài không nói điều này.
- 医生让她跑步|Bác sĩ bảo cô ấy chạy|Trong bài không nhắc đến bác sĩ.
! Ôn Buổi 2 và 5: 对……好 = tốt cho…; 很少 + động từ = ít khi. Lý do nằm ngay sau 因为.

F 你今天怎么没去上班？|Sao hôm nay anh không đi làm?
M* 今天是我女儿的生日，我要在家给她做饭。|Hôm nay sinh nhật con gái tôi, tôi ở nhà nấu cơm cho cháu.
F 祝她生日快乐！|Chúc cháu sinh nhật vui vẻ!
? 男的今天为什么没上班？|Vì sao hôm nay người nam không đi làm?
= 女儿过生日|Con gái có sinh nhật
- 他生病了|Anh ấy ốm|Người nam không nói mình ốm.
- 今天是星期天|Hôm nay là Chủ nhật|Trong bài không nói hôm nay thứ mấy.
! 怎么没…… = sao lại không…, dùng để hỏi lý do. 过生日 = đón sinh nhật. 给她做饭 = nấu cơm cho con.

M 这两件衣服，你喜欢哪件？|Hai cái áo này, bạn thích cái nào?
F 红色的有点儿贵，黑色的有点儿大。|Cái đỏ hơi đắt, cái đen hơi to.
M 那粉色的这件呢？|Thế cái màu hồng này?
F* 这件不错，就买这件吧。|Cái này được đấy, mua cái này đi.
? 女的买哪件衣服？|Người nữ mua cái áo nào?
= 粉色的|Cái màu hồng
- 红色的|Cái màu đỏ|Cái đỏ 有点儿贵 (hơi đắt).
- 黑色的|Cái màu đen|Cái đen 有点儿大 (hơi to).
! Cả hai cái đầu đều bị chê bằng 有点儿. Đến cái màu hồng thì cô ấy nói 不错 (được đấy) và chốt 就买这件吧. 这件 chính là cái vừa nhắc đến.

F 你是什么时候开始踢足球的？|Anh bắt đầu đá bóng khi nào?
M 我十岁开始踢的。|Tôi bắt đầu từ năm 10 tuổi.
F 你现在多大？|Giờ anh bao nhiêu tuổi?
M* 二十岁，已经踢了十年了。|20 tuổi, đá được mười năm rồi.
? 男的踢足球多长时间了？|Người nam đá bóng bao lâu rồi?
= 十年|Mười năm
- 二十年|Hai mươi năm|20 là tuổi của anh ấy, không phải số năm đá bóng.
- 两年|Hai năm|Trong bài không có số này.
! Ôn Buổi 4: 多长时间 hỏi bao lâu. 已经踢了十年了 = đã đá mười năm rồi. Có thể tự tính: 20 tuổi trừ 10 tuổi là 10 năm.

M 报纸在哪儿？|Báo ở đâu?
F 不在桌子上吗？|Không ở trên bàn à?
M 没有，桌子上只有一杯牛奶。|Không có, trên bàn chỉ có một cốc sữa.
F* 你看，在你旁边的椅子上呢。|Anh xem, ở trên cái ghế cạnh anh kìa.
? 桌子上有什么？|Trên bàn có gì?
= 牛奶|Sữa
- 报纸|Tờ báo|Báo ở trên ghế, không ở trên bàn.
- 手机|Điện thoại|Trong bài không nhắc đến điện thoại.
! Đọc kỹ câu hỏi: hỏi trên bàn có gì, không hỏi tờ báo ở đâu. 桌子上只有一杯牛奶 = trên bàn chỉ có một cốc sữa. 只有 = chỉ có.

F 你认识那个人吗？|Anh có quen người kia không?
M* 认识，他是我妹妹的老师。|Quen, thầy ấy là giáo viên của em gái tôi.
F 他真高！|Thầy ấy cao thật!
M 是啊，他一米九。|Ừ, thầy ấy cao 1 mét 9.
? 那个人是谁？|Người kia là ai?
= 妹妹的老师|Giáo viên của em gái
- 他的老师|Giáo viên của người nam|Người nam nói 我妹妹的老师 (giáo viên của em gái tôi).
- 妹妹的同学|Bạn học của em gái|Người nam nói 老师 (giáo viên), không phải 同学 (bạn học).
! Cụm có chữ 的 phải nghe từ đầu đến cuối: 我 / 妹妹 / 的 / 老师 = giáo viên của em gái tôi. Danh từ cuối cùng cho biết đó là ai.

M 晚上想吃什么？|Tối nay em muốn ăn gì?
F 我们去饭馆吃火锅吧。|Mình đi nhà hàng ăn lẩu đi.
M 我今天很累，不想出去。|Hôm nay anh mệt lắm, không muốn ra ngoài.
F* 那你休息一下，我在家给你做面条。|Vậy anh nghỉ một chút, em ở nhà nấu mì cho anh.
? 他们晚上吃什么？|Tối nay họ ăn gì?
= 面条|Mì
- 火锅|Lẩu|Đây là đề nghị ban đầu, nhưng người nam không muốn ra ngoài.
- 面包|Bánh mì|Người nữ nói 面条 miàntiáo (mì sợi), không phải 面包 miànbāo (bánh mì).
! Kế hoạch thay đổi giữa chừng: 火锅 bị từ chối, sau đó người nữ nói 那……我在家给你做面条. 给你做 = nấu cho anh. Phương án cuối cùng mới là đáp án.

# hsk2-b7
F 你怎么不吃了？羊肉不好吃吗？|Sao anh không ăn nữa? Thịt dê không ngon à?
M* 很好吃，但是我已经吃了很多了。|Ngon lắm, nhưng tôi ăn nhiều rồi.
F 那喝点儿茶吧。|Vậy uống chút trà đi.
? 男的为什么不吃了？|Vì sao người nam không ăn nữa?
= 吃了很多了|Đã ăn nhiều rồi
- 羊肉不好吃|Thịt dê không ngon|Anh ấy nói 很好吃 (rất ngon).
- 想喝茶|Muốn uống trà|Trà là lời mời của người nữ, không phải lý do.
! 怎么不……了？ = sao lại không … nữa? Lý do nằm sau 但是: 我已经吃了很多了 (tôi đã ăn nhiều rồi).

M 你姐姐在家吗？|Chị gái bạn có nhà không?
F* 不在，她去游泳了。|Không, chị ấy đi bơi rồi.
M 她经常去游泳吗？|Chị ấy hay đi bơi à?
F 是啊，每个星期去三次。|Ừ, mỗi tuần đi ba lần.
? 姐姐现在在做什么？|Bây giờ chị gái đang làm gì?
= 游泳|Bơi
- 打篮球|Chơi bóng rổ|Trong bài không nhắc đến bóng rổ.
- 在家休息|Nghỉ ở nhà|Người nữ nói 不在 (không có nhà).
! 去游泳了 = đã đi bơi rồi, chưa về. 每个星期去三次 (mỗi tuần ba lần) là thông tin thêm, câu hỏi hỏi việc đang làm.

F 苹果多少钱一斤？|Táo bao nhiêu tiền nửa cân (500 g)?
M 五块钱一斤。|5 tệ nửa cân.
F* 我要两公斤。|Tôi lấy 2 kg.
M 好，两公斤二十块。|Được, 2 kg là 20 tệ.
? 女的买了多少苹果？|Người nữ mua bao nhiêu táo?
= 两公斤|2 kg
- 两斤|1 kg (hai cân Trung Quốc)|两斤 chỉ là 1 kg. Người nữ nói 两公斤.
- 五斤|2,5 kg|五 là giá tiền: 五块钱一斤.
! Nghe kỹ 斤 (500 g) hay 公斤 (1 kg). 两公斤 = 四斤, mỗi 斤 5 tệ nên hết 20 tệ.

M 小王今天怎么没来上课？|Hôm nay sao Tiểu Vương không đi học?
F* 他告诉我他感冒了，要去医院。|Cậu ấy nói với tôi là bị cảm, phải đi bệnh viện.
M 那我下课以后去看他。|Vậy tan học tôi đi thăm cậu ấy.
? 小王怎么了？|Tiểu Vương bị sao?
= 感冒了|Bị cảm
- 去旅游了|Đi du lịch|Cậu ấy đi bệnh viện, không đi du lịch.
- 起晚了|Dậy muộn|Trong bài không nói cậu ấy dậy muộn.
! 告诉 + 我 + điều được báo: 他告诉我他感冒了. Sau 告诉我 chính là thông tin cần nghe.

F 昨天你去打篮球了吗？|Hôm qua anh có đi chơi bóng rổ không?
M* 没去，因为昨天一直下雨。|Không đi, vì hôm qua mưa suốt.
F 那你做什么了？|Vậy anh làm gì?
M 我在家看书。|Tôi ở nhà đọc sách.
? 男的昨天为什么没去打篮球？|Vì sao hôm qua người nam không đi chơi bóng rổ?
= 下雨了|Trời mưa
- 太累了|Mệt quá|Trong bài không nói anh ấy mệt.
- 要看书|Phải đọc sách|Đọc sách là việc anh ấy làm ở nhà vì mưa, không phải lý do.
! Sau 因为 là lý do: 昨天一直下雨 (hôm qua mưa suốt). 一直 + động từ = liên tục không ngừng.

M 门外的自行车是你的吗？|Xe đạp ngoài cửa là của bạn à?
F* 不是，是我姐姐的，我的是红色的。|Không, của chị gái tôi, xe của tôi màu đỏ.
M 你姐姐的自行车真漂亮！|Xe của chị bạn đẹp thật!
? 门外的自行车是谁的？|Xe đạp ngoài cửa là của ai?
= 姐姐|Chị gái của người nữ
- 女的|Người nữ|Người nữ nói 不是. Xe của cô ấy màu đỏ, là chiếc khác.
- 男的|Người nam|Người nam là người hỏi và khen xe.
! 是我姐姐的 = là của chị gái tôi (bỏ chữ 自行车 ở cuối). 我的是红色的 nói về chiếc xe khác, dùng để đánh lạc hướng.

F 你现在多少公斤？|Bây giờ anh bao nhiêu cân?
M* 七十公斤，我这个月天天都跑步。|70 kg, tháng này ngày nào tôi cũng chạy bộ.
F 我也想跑步，但是没有时间。|Tôi cũng muốn chạy bộ nhưng không có thời gian.
? 男的这个月天天做什么？|Tháng này ngày nào người nam cũng làm gì?
= 跑步|Chạy bộ
- 游泳|Bơi|Người nam nói 跑步 (chạy bộ).
- 打羽毛球|Đánh cầu lông|Trong bài không nhắc đến cầu lông.
! 天天都 + động từ = ngày nào cũng làm. Câu hỏi hỏi việc làm, không hỏi cân nặng 七十公斤.

M 服务员，有牛肉面吗？|Phục vụ ơi, có mì bò không?
F 对不起，今天没有牛肉了。|Xin lỗi, hôm nay hết thịt bò rồi.
M* 那来一碗鸡肉面条吧。|Vậy cho một bát mì gà đi.
? 男的要吃什么？|Người nam sẽ ăn gì?
= 鸡肉面条|Mì gà
- 牛肉面|Mì bò|Hôm nay 没有牛肉了 (hết thịt bò).
- 米饭|Cơm|Trong bài không nhắc đến cơm.
! 来 + món = gọi món. Món đầu tiên đã hết, 那来……吧 (vậy cho…) mới là món anh ấy chọn.

# hsk2-b8
F 大卫，你现在在哪儿呢？|David, bây giờ bạn đang ở đâu đấy?
M* 我还在教室呢，明天有考试。|Mình vẫn đang ở lớp, mai có bài thi.
F 已经九点多了，快回来吧。|Đã hơn 9 giờ rồi, mau về đi.
? 男的在哪儿？|Người nam đang ở đâu?
= 教室|Lớp học
- 家|Ở nhà|Người nữ bảo 快回来吧 (mau về đi), tức là anh ấy chưa về nhà.
- 公司|Công ty|Trong bài không nhắc đến công ty.
! 还在 + nơi + 呢 = vẫn đang ở đâu đó. 我还在教室呢 là câu trả lời thẳng cho 在哪儿.

M 你到机场了吗？|Bạn đến sân bay chưa?
F 还没，我还在路上，车太多了。|Chưa, mình vẫn đang trên đường, nhiều xe quá.
M 还要多长时间？|Còn bao lâu nữa?
F* 二十分钟就到。|Hai mươi phút nữa là đến.
? 女的还有多长时间到机场？|Bao lâu nữa người nữ đến sân bay?
= 二十分钟|20 phút
- 十二分钟|12 phút|十二 là 12. Người nữ nói 二十 (20).
- 两个小时|2 tiếng|Người nữ nói 分钟 (phút), không nói 小时 (tiếng).
! Số đứng trước 就到 là thời gian còn lại: 二十分钟就到. Chú ý 二十 (20) và 十二 (12) đảo nhau.

F 你家离公司远吗？|Nhà anh cách công ty có xa không?
M* 不远，我每天走路去上班。|Không xa, ngày nào tôi cũng đi bộ đi làm.
F 真好！我坐公共汽车要一个多小时呢。|Thích thật! Tôi đi xe buýt mất hơn một tiếng cơ.
? 男的怎么去上班？|Người nam đi làm bằng gì?
= 走路|Đi bộ
- 坐公共汽车|Đi xe buýt|Đây là cách người nữ đi làm.
- 开车|Lái xe|Trong bài không ai nói lái xe.
! Câu hỏi hỏi 男的 (người nam): 我每天走路去上班. Bẫy là 坐公共汽车, đó là lời người nữ.

M 今天天气很好，我们去公园吧。|Hôm nay thời tiết đẹp, chúng ta đi công viên đi.
F* 虽然我很想去，但是明天有考试，要准备。|Tuy mình rất muốn đi nhưng mai có bài thi, phải chuẩn bị.
M 好吧，那我们下个星期去。|Thôi được, vậy tuần sau chúng ta đi.
? 女的今天为什么不去公园？|Vì sao hôm nay người nữ không đi công viên?
= 要准备考试|Phải chuẩn bị thi
- 不想去|Không muốn đi|Cô ấy nói 我很想去 (rất muốn đi).
- 天气不好|Thời tiết xấu|Người nam nói 天气很好 (thời tiết đẹp).
! Ý chính nằm sau 但是: 明天有考试，要准备. Nghe thấy 虽然 thì hãy chờ vế 但是.

F 这家商店几点开门？|Cửa hàng này mấy giờ mở cửa?
M* 从早上九点到晚上八点。|Từ 9 giờ sáng đến 8 giờ tối.
F 现在八点半，我们还不能进去。|Bây giờ 8 rưỡi, chúng ta vẫn chưa vào được.
? 商店什么时候开门？|Cửa hàng mở cửa lúc nào?
= 早上九点|9 giờ sáng
- 早上八点半|8 rưỡi sáng|八点半 là giờ hiện tại.
- 晚上八点|8 giờ tối|晚上八点 là giờ đóng cửa, đứng sau 到.
! 从 + giờ mở + 到 + giờ đóng. Giờ mở cửa là số đứng ngay sau 从: 早上九点.

M 今天晚上一起吃饭吧，给你过生日。|Tối nay cùng ăn cơm nhé, mừng sinh nhật bạn.
F* 今天？离我的生日还有三天呢！|Hôm nay á? Còn ba ngày nữa mới đến sinh nhật mình cơ!
M 我明天要去上海，今天过吧。|Mai mình phải đi Thượng Hải, mừng hôm nay đi.
F 好吧，谢谢你！|Được thôi, cảm ơn bạn!
? 女的的生日是什么时候？|Sinh nhật người nữ là khi nào?
= 三天以后|Ba ngày nữa
- 今天|Hôm nay|Hôm nay chỉ là ngày tổ chức sớm.
- 明天|Ngày mai|Ngày mai là ngày người nam đi Thượng Hải.
! 离 + mốc + 还有 + bao lâu: 离我的生日还有三天 = còn ba ngày nữa mới tới sinh nhật.

F 明天早上的飞机，你的行李准备好了吗？|Sáng mai bay rồi, hành lý của anh chuẩn bị xong chưa?
M* 还没呢，我现在就去准备。|Vẫn chưa, tôi đi chuẩn bị ngay đây.
F 快点儿，今天应该早点儿睡觉。|Nhanh lên, hôm nay nên ngủ sớm một chút.
? 男的现在要做什么？|Bây giờ người nam sẽ làm gì?
= 准备行李|Chuẩn bị hành lý
- 睡觉|Đi ngủ|Ngủ sớm là lời khuyên cho tối nay, không phải việc làm ngay.
- 去机场|Ra sân bay|Máy bay là sáng mai.
! 现在就去 + động từ = đi làm ngay bây giờ. 准备 ở đây là chuẩn bị 行李 vừa được nhắc tới.

M 坐公共汽车太慢了，我们坐出租车吧。|Đi xe buýt chậm quá, chúng ta đi taxi đi.
F* 不用，离这儿不远，走几分钟就到了。|Không cần, cách đây không xa, đi bộ mấy phút là đến.
M 好，那走吧。|Được, vậy đi thôi.
? 他们怎么去？|Họ đi bằng cách nào?
= 走路|Đi bộ
- 坐出租车|Đi taxi|Người nữ nói 不用 (không cần).
- 坐公共汽车|Đi xe buýt|Người nam chê 太慢了 (chậm quá).
! 走几分钟就到了 = đi bộ mấy phút là đến. Người nam đồng ý: 好，那走吧.

F 昨天的电影怎么样？|Bộ phim hôm qua thế nào?
M* 虽然有点儿长，但是很好看。|Tuy hơi dài nhưng rất hay.
F 是吗？那我也想去看。|Thế à? Vậy mình cũng muốn đi xem.
? 男的觉得电影怎么样？|Người nam thấy bộ phim thế nào?
= 很好看|Rất hay
- 不好看|Không hay|Anh ấy nói 很好看 (rất hay).
- 太短了|Ngắn quá|Anh ấy nói 有点儿长 (hơi dài), ngược với ngắn.
! 虽然 nêu điểm chê (hơi dài), 但是 nêu điều muốn nhấn mạnh: 很好看.

# hsk2-b9
F 今天下午去看电影，好吗？|Chiều nay đi xem phim nhé, được không?
M* 今天我很忙，星期天再去吧。|Hôm nay mình bận lắm, Chủ nhật hẵng đi nhé.
F 好的，那我等你电话。|Được, vậy mình đợi điện thoại của bạn.
? 他们什么时候去看电影？|Khi nào họ đi xem phim?
= 星期天|Chủ nhật
- 今天下午|Chiều nay|Người nam nói 今天我很忙 (hôm nay bận lắm).
- 明天晚上|Tối mai|Trong bài không ai nhắc đến tối mai.
! Thời gian + 再 + động từ = lúc đó hẵng làm: 星期天再去吧.

M 你在找什么？|Bạn đang tìm gì thế?
F* 我的钱包，刚才还在桌子上呢。|Ví tiền của mình, vừa nãy còn ở trên bàn mà.
M 你看看，是不是在背包里？|Bạn xem xem, có phải ở trong ba lô không?
F 啊，在这儿！谢谢你！|A, ở đây rồi! Cảm ơn bạn!
? 女的在找什么？|Người nữ đang tìm gì?
= 钱包|Ví tiền
- 背包|Ba lô|背包 là chỗ tìm thấy ví, không phải thứ đang tìm.
- 桌子|Cái bàn|桌子上 là chỗ lúc nãy còn thấy ví.
! 找 = tìm. Câu trả lời đi ngay sau câu hỏi 你在找什么: 我的钱包.

F 服务员，这条裙子有白的吗？|Em ơi, cái váy này có màu trắng không?
M* 对不起，白的没有了，只有黑的和红的。|Xin lỗi chị, màu trắng hết rồi, chỉ có màu đen và màu đỏ.
F 那我看看红的吧。|Vậy tôi xem cái màu đỏ.
? 商店里没有什么颜色的裙子？|Cửa hàng không có váy màu gì?
= 白色|Màu trắng
- 黑色|Màu đen|Người nam nói 只有黑的和红的 (chỉ có đen và đỏ).
- 红色|Màu đỏ|Màu đỏ có, và người nữ muốn xem cái đó.
! 白的没有了 = cái màu trắng hết rồi. Câu hỏi hỏi 没有 (không có), nghe kỹ kẻo chọn nhầm màu còn hàng.

M 您好，您要托运行李吗？|Xin chào, chị có ký gửi hành lý không ạ?
F* 要，这个大箱子托运，小的我自己拿。|Có, cái va li to này ký gửi, cái nhỏ tôi tự cầm.
M 好的，请等一下。|Vâng, chị đợi một chút ạ.
? 他们可能在哪儿？|Có thể họ đang ở đâu?
= 机场|Sân bay
- 饭馆|Quán ăn|Ở quán ăn không ai hỏi 托运行李.
- 教室|Lớp học|Ở lớp học không ký gửi hành lý.
! 托运行李 = ký gửi hành lý, việc làm ở sân bay.

F 你看起来不高兴，怎么了？|Trông bạn không vui, sao thế?
M* 我妈妈病了，我想回家看看她。|Mẹ mình ốm rồi, mình muốn về nhà thăm mẹ.
F 那你快回去吧，工作我帮你做。|Vậy bạn mau về đi, việc để mình làm giúp.
? 男的为什么不高兴？|Vì sao người nam không vui?
= 妈妈病了|Mẹ ốm
- 工作太多|Nhiều việc quá|Người nữ nói sẽ làm giúp, nhưng đó không phải lý do anh ấy buồn.
- 他感冒了|Anh ấy bị cảm|Người ốm là mẹ, không phải anh ấy.
! 怎么了 hỏi lý do, câu đáp ngay sau là 我妈妈病了.

M 外面还在下雨吗？|Bên ngoài vẫn đang mưa à?
F* 雨已经停了，但是有点儿冷，你多穿点儿。|Mưa tạnh rồi, nhưng hơi lạnh, bạn mặc thêm vào.
M 好，我穿那件黑的。|Được, mình mặc cái màu đen kia.
? 现在外面天气怎么样？|Bây giờ thời tiết bên ngoài thế nào?
= 有点儿冷|Hơi lạnh
- 在下雨|Đang mưa|Người nữ nói 雨已经停了 (mưa tạnh rồi).
- 很热|Rất nóng|Ngược lại: 有点儿冷 và phải mặc thêm.
! 雨停了 = mưa tạnh. Ý chính nằm sau 但是: 有点儿冷.

F 喂，你好，我房间的门打不开了。|A lô, chào anh, cửa phòng tôi mở không được nữa.
M 您住哪个房间？|Chị ở phòng nào ạ?
F* 二零三。|Phòng 203.
M 好的，我现在就叫人去看看。|Vâng, tôi gọi người đến xem ngay.
? 女的住哪个房间？|Người nữ ở phòng nào?
= 二零三|Phòng 203
- 三零二|Phòng 302|Đảo số: người nữ nói 二零三.
- 二三零|Phòng 230|Người nữ nói 二零三: 零 nằm ở giữa.
! Số phòng đọc từng chữ số: 二零三 = 203. Riêng số 1 thường đọc là 幺 yāo.

M 小红，你陪我去商店，好吗？|Tiểu Hồng, bạn đi cửa hàng cùng mình nhé?
F 你想买什么？|Bạn muốn mua gì?
M* 天冷了，我想给妈妈买一条围巾。|Trời lạnh rồi, mình muốn mua cho mẹ một chiếc khăn quàng cổ.
? 男的想给妈妈买什么？|Người nam muốn mua gì cho mẹ?
= 围巾|Khăn quàng cổ
- 手套|Găng tay|Trong bài chỉ nói 一条围巾.
- 帽子|Mũ|Trong bài không nhắc đến mũ.
! 给 + người + 买 + đồ: 给妈妈买一条围巾. Lượng từ 条 cũng gợi ý đó là khăn.

F 王老师让你给他打个电话。|Thầy Vương bảo bạn gọi điện cho thầy đấy.
M 有什么事情吗？|Có chuyện gì à?
F* 他没告诉我，你打电话问问吧。|Thầy không nói cho mình, bạn gọi điện hỏi thử đi.
? 谁要打电话？|Ai phải gọi điện?
= 男的|Người nam
- 女的|Người nữ|Người nữ chỉ chuyển lời: 你打电话问问吧.
- 王老师|Thầy Vương|Thầy Vương là người nhận cuộc gọi.
! 王老师让你给他打个电话: 你 (người nam) là người gọi, 他 (thầy Vương) là người nhận.
`);
