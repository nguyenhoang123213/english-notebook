'use strict';
/* zh-tr.js (v115): bản dịch bổ sung cho phần chữa bài tập tiếng Trung. Nạp SAU zh-dict1.js, TRƯỚC zh.js.
   S: nghĩa cả câu (câu bài tập, câu gốc của dạng Đổi câu, đáp án sai nhưng vẫn là câu đúng ngữ pháp)
   O: nghĩa của cụm từ dùng làm lựa chọn
   Câu đáp án sai không có trong S là câu sai ngữ pháp nên không dịch. */
window.ZHTR = (() => {
  const k = s => String(s || '').replace(/[^一-鿿]/g, ''), M = t => new Map(t.trim().split('\n').map(r => r.split('|')).filter(r => r[1]).map(r => [r[0].trim(), r[1].trim()]));
  const S = new Map([...M(`
他五点就起床了|Mới 5 giờ anh ấy đã dậy rồi.
他五点还没起床|5 giờ anh ấy vẫn chưa dậy.
他五点在睡觉|Lúc 5 giờ anh ấy đang ngủ.
我家离学校不远|Nhà tôi cách trường không xa.
我们进去吧|Chúng ta vào đi (người nói đang ở ngoài).
我们进来吧|Chúng ta vào đây đi (người nói đã ở bên trong).
我们出去吧|Chúng ta ra ngoài đi.
请进来吧|Mời vào đây!
请进去吧|Mời vào trong đó (người nói đang ở ngoài).
请出去吧|Mời ra ngoài!
老师进教室去了|Thầy giáo vào lớp rồi.
我等了两个小时|Tôi đã đợi hai tiếng.
我两点等你|2 giờ tôi đợi bạn.
我等了两分钟|Tôi đã đợi hai phút.
就他六点起床了|Chỉ có mình anh ấy dậy lúc 6 giờ.
我爸爸五点半还没起床|5 rưỡi bố tôi vẫn chưa dậy.
因为房间很小所以很干净|Vì phòng nhỏ nên rất sạch.
你快出去吧|Bạn mau ra ngoài đi!
你快回去吧|Bạn mau về đi!
你快进去吧|Bạn mau vào trong đó đi! (người nói đang ở ngoài)
你应该多喝咖啡|Bạn nên uống nhiều cà phê.
走五分钟还没到|Đi bộ năm phút vẫn chưa đến.
我已经考完了|Tôi đã thi xong rồi.
我昨天考试了|Hôm qua tôi đã thi.
所以我很喜欢|Vì vậy tôi rất thích.
但是我不喜欢它|Nhưng tôi không thích nó.
我们进商店来吧|Chúng ta vào cửa hàng này đi (người nói đã ở trong cửa hàng).
你今天不应该睡觉|Hôm nay bạn không nên ngủ.
走路五分钟就到|Đi bộ năm phút là đến.
还没我已经写完了|Chưa, tôi đã viết xong rồi (hai vế mâu thuẫn).
写了我还没写|Viết rồi, tôi vẫn chưa viết (hai vế mâu thuẫn).
十点钟的飞机|Chuyến bay lúc 10 giờ.
不远坐车要三个小时|Không xa, đi xe mất ba tiếng.
我家很大|Nhà tôi rất to.
从学校到公司|Từ trường đến công ty.
两个小时以前|Hai tiếng trước.
可以快进去吧|Được, mau vào trong đó đi! (người nói đang ở ngoài)
可以快出去吧|Được, mau ra ngoài đi!
你应该多工作|Bạn nên làm việc nhiều hơn.
你不应该休息|Bạn không nên nghỉ ngơi.
三点多|Hơn 3 giờ (giờ trên đồng hồ).
他已经起床了|Anh ấy đã dậy rồi.
我爸爸五点半起床|Bố tôi dậy lúc 5 rưỡi.
从我家到医院很远|Từ nhà tôi đến bệnh viện rất xa.
房间很小房间很干净|Phòng nhỏ. Phòng rất sạch.
我们八点上课我们十一点下课|Chúng tôi vào học lúc 8 giờ. Chúng tôi tan học lúc 11 giờ.
你别喝咖啡了|Bạn đừng uống cà phê nữa.
坐火车要两个小时|Đi tàu hỏa mất hai tiếng.
那个小孩儿又胖又可爱|Đứa bé đó vừa mập vừa đáng yêu.
我觉得这个菜有点儿贵|Tôi thấy món này hơi đắt.
你要喝咖啡吗|Bạn có muốn uống cà phê không?
姐姐喜欢唱歌我也喜欢唱歌|Chị gái thích hát, tôi cũng thích hát.
我家的狗很聪明它会开门|Con chó nhà tôi rất thông minh, nó biết mở cửa.
她买了二十多个苹果|Cô ấy đã mua hơn hai mươi quả táo.
下午我们去学校踢足球吧|Buổi chiều chúng ta đến trường đá bóng đi.
你们宿舍住几个人|Phòng ký túc xá của các bạn có mấy người ở?
我的小狗坐在床上|Chú chó nhỏ của tôi ngồi trên giường.
这个西瓜多少钱|Quả dưa hấu này bao nhiêu tiền?
明天下雨我不想去公园|Ngày mai trời mưa, tôi không muốn đi công viên.
这三个苹果这个最大|Trong ba quả táo này, quả này to nhất.
你为什么不去学校|Tại sao bạn không đến trường?
我们一起去超市吧|Chúng ta cùng đi siêu thị nhé.
我们学校有三百多个老师|Trường chúng tôi có hơn 300 giáo viên.
医院在银行旁边|Bệnh viện ở bên cạnh ngân hàng.
你要不要买书|Bạn có cần mua sách không?
这个房间又干净又大|Căn phòng này vừa sạch vừa rộng.
我最喜欢秋天|Tôi thích mùa thu nhất.
他生病了在医院住了三天|Anh ấy bị ốm, đã nằm viện ba ngày.
对不起我今天没有时间明天去吧|Xin lỗi, hôm nay tôi không có thời gian, để ngày mai đi nhé.
我姐姐一米六二|Chị gái tôi cao 1 mét 62.
我们明天八点出发是不是|Ngày mai 8 giờ chúng ta xuất phát, đúng không?
医生说她明天可以出院了|Bác sĩ nói ngày mai cô ấy có thể xuất viện rồi.
你知道明天考试吗|Bạn có biết ngày mai thi không?
医生说这个药饭后吃|Bác sĩ nói thuốc này uống sau khi ăn.
你今天没吃饭是不是不舒服|Hôm nay bạn không ăn cơm, có phải thấy không khỏe không?
我们每个月都去一次超市|Tháng nào chúng tôi cũng đi siêu thị một lần.
下课以后我先去图书馆然后回家|Sau khi tan học, tôi đến thư viện trước, sau đó về nhà.
他每天都喝牛奶|Ngày nào anh ấy cũng uống sữa.
你女儿多大了她八岁了|Con gái bạn mấy tuổi rồi? / Cháu 8 tuổi rồi.
我工作了一天很累|Tôi làm việc cả ngày, rất mệt.
周末我常常去看电影|Cuối tuần tôi thường đi xem phim.
他很少喝酒|Anh ấy rất ít khi uống rượu.
吃饭以后|Sau khi ăn cơm.
洗澡以后我去睡觉|Tắm xong tôi đi ngủ.
早上|Buổi sáng.
这座桥多长|Cây cầu này dài bao nhiêu?
右边那个蓝色的是我的|Cái màu xanh ở bên phải là của tôi.
这本书不是我的是我同学的|Quyển sách này không phải của tôi, là của bạn học tôi.
我丈夫八点去上班晚上六点回家|Chồng tôi 8 giờ đi làm, 6 giờ tối về nhà.
这是我妈妈送我的生日礼物|Đây là quà sinh nhật mẹ tặng tôi.
门口有一把雨伞|Ở cửa có một chiếc ô.
鸡蛋在冰箱里你自己拿吧|Trứng gà ở trong tủ lạnh, bạn tự lấy nhé.
请给我一杯咖啡|Cho tôi một cốc cà phê.
他一边走路一边打电话|Anh ấy vừa đi bộ vừa gọi điện thoại.
这个手机两千块|Chiếc điện thoại này hai nghìn tệ.
你听一下这首歌很好听|Bạn nghe thử đi, bài hát này rất hay.
我的手机是粉色的|Điện thoại của tôi màu hồng.
这个书包是去年买的|Chiếc cặp sách này mua năm ngoái.
我买了一件白色的衣服|Tôi đã mua một chiếc áo màu trắng.
我们家的房子有四个房间|Nhà của chúng tôi có bốn phòng.
我想买一张新桌子|Tôi muốn mua một chiếc bàn mới.
这个公园真大|Công viên này to thật!
你的手机是什么颜色的白色的|Điện thoại của bạn màu gì? / Màu trắng.
我们等一下|Chúng ta đợi một chút.
左边|Bên trái.
这个菜真好吃|Món này ngon thật!
这个公园非常好玩我们下次再来吧|Công viên này vô cùng vui, lần sau chúng ta lại đến nhé.
我们是坐火车来的|Chúng tôi đến bằng tàu hỏa.
我的电脑坏了你能帮我看一下吗|Máy tính của tôi hỏng rồi, bạn có thể xem giúp tôi một chút không?
弟弟一边吃饭一边看手机|Em trai vừa ăn cơm vừa xem điện thoại.
我想介绍一下我的朋友他叫大卫|Tôi muốn giới thiệu một chút về bạn tôi, anh ấy tên là David.
你的手机号码是多少|Số điện thoại của bạn là bao nhiêu?
我们已经吃饭了你呢|Chúng tôi ăn cơm rồi, còn bạn?
这封信不是我写的是我姐姐写的|Bức thư này không phải tôi viết, là chị gái tôi viết.
老师我能问您一个问题吗|Thưa thầy (cô), em hỏi một câu được không ạ?
我买了两张电影票|Tôi đã mua hai vé xem phim.
祝你生日快乐|Chúc bạn sinh nhật vui vẻ!
学校九月一号开始上课|Trường bắt đầu học từ ngày 1 tháng 9.
妈妈去火车站接奶奶了|Mẹ ra ga tàu đón bà rồi.
你学游泳学了多长时间三个月|Bạn học bơi bao lâu rồi? / Ba tháng.
这件衣服是妈妈给我买的|Chiếc áo này là mẹ mua cho tôi.
这个菜是谁做的|Món này là ai nấu?
他二十岁的时候去了美国|Năm 20 tuổi, anh ấy đã sang Mỹ.
我到家的时候爸爸在看报纸|Lúc tôi về đến nhà, bố đang đọc báo.
他是上个月来的|Anh ấy đến từ tháng trước.
我还没吃饭|Tôi chưa ăn cơm.
电影已经开始了|Phim đã bắt đầu rồi.
这家饭馆的鱼不错我们常来|Món cá của quán này khá ngon, chúng tôi hay đến.
已经十点了他还在睡觉|Đã 10 giờ rồi, anh ấy vẫn đang ngủ.
这件衣服有点儿大有小一点儿的吗|Chiếc áo này hơi rộng, có chiếc nào nhỏ hơn một chút không?
这个字是什么意思|Chữ này nghĩa là gì?
明天考试你准备好了吗|Ngày mai thi, bạn chuẩn bị xong chưa?
你是越南人吧|Bạn là người Việt Nam phải không?
你的汉语怎么样还可以|Tiếng Trung của bạn thế nào? / Cũng tạm được.
我想买一件衣服|Tôi muốn mua một chiếc áo.
外面下雨了我们别去了吧|Bên ngoài mưa rồi, chúng ta đừng đi nữa nhé.
以后我少喝一点儿咖啡|Sau này tôi sẽ uống ít cà phê đi một chút.
我已经喝了两杯咖啡了|Tôi đã uống hai cốc cà phê rồi.
你不想去饭馆就在家吃吧|Bạn không muốn ra quán thì ăn ở nhà đi.
今天去不去打球我有点儿累不去了|Hôm nay có đi chơi bóng không? / Tôi hơi mệt, không đi nữa.
包子|Bánh bao.
今天有点儿冷|Hôm nay hơi lạnh.
这件便宜一点儿吧|Chiếc này bớt một chút đi.
`), ...M(`
她要买新椅子|Cô ấy muốn mua ghế mới.
我要去踢足球|Tôi muốn đi đá bóng.
我爸爸喜欢跑步|Bố tôi thích chạy bộ.
他家有五口人|Nhà anh ấy có năm người.
公司有四十个人|Công ty có 40 người.
这只狗很聪明这只狗很可爱|Con chó này rất thông minh. Con chó này rất đáng yêu.
他下班他去买菜|Anh ấy tan làm. Anh ấy đi mua thức ăn.
她看医生她吃药|Cô ấy đi khám bác sĩ. Cô ấy uống thuốc.
你爸爸很忙|Bố bạn rất bận.
我今天喝牛奶|Hôm nay tôi uống sữa.
我姐姐一米七|Chị gái tôi cao 1 mét 7.
他二十五岁|Anh ấy 25 tuổi.
这是妈妈的手表|Đây là đồng hồ của mẹ.
我喜欢红色的裙子|Tôi thích chiếc váy màu đỏ.
请你介绍你的公司|Mời bạn giới thiệu công ty của bạn.
这张床很大|Chiếc giường này rất to.
姐姐听音乐姐姐做饭|Chị gái nghe nhạc. Chị gái nấu cơm.
她的裙子是粉色的|Váy của cô ấy màu hồng.
他上个月结婚了|Tháng trước anh ấy đã kết hôn.
她是坐出租车来的|Cô ấy đến bằng taxi.
这张照片是在学校照的|Bức ảnh này chụp ở trường.
我到公司同事在打电话|Tôi đến công ty. Đồng nghiệp đang gọi điện.
他还没起床|Anh ấy vẫn chưa dậy.
我看了两个小时电视|Tôi đã xem tivi hai tiếng.
老师说话老师写字|Thầy giáo nói. Thầy giáo viết chữ.
外面太冷了我们在家吃吧|Bên ngoài lạnh quá. Chúng ta ăn ở nhà đi.
这条鱼很好吃|Món cá này rất ngon.
这个房间很小|Căn phòng này rất nhỏ.
我们去打球|Chúng ta đi chơi bóng.
他是你哥哥|Anh ấy là anh trai bạn.
你每天喝很多奶茶|Ngày nào bạn cũng uống rất nhiều trà sữa.
他常常吃很多甜品|Anh ấy thường ăn rất nhiều đồ ngọt.
你今天没吃早饭|Hôm nay bạn không ăn sáng.
每个同学都很高|Bạn học nào cũng cao.
他生病了他没来上课|Anh ấy bị ốm. Anh ấy không đến lớp.
我在等你|Tôi đang đợi bạn.
老师对我们说明天考试|Cô giáo nói với chúng tôi: “Ngày mai thi.”
我买了五公斤牛肉|Tôi đã mua 5 kg thịt bò.
我这个月去了医院|Tháng này tôi đã đi bệnh viện.
`), ...M(`
所以我不想吃|nên tôi không muốn ăn.
要去踢足球|muốn đi đá bóng.
我不想要新手机|tôi không muốn có điện thoại mới.
有几个学生|có vài học sinh.
因为它又不好看又不可爱|vì nó vừa không đẹp vừa không đáng yêu.
我和姐姐一起去|Tôi đi cùng chị gái.
饭馆在学校旁边|Quán ăn ở bên cạnh trường học.
我最喜欢春天|Tôi thích mùa xuân nhất.
我要去喝|Tôi muốn đi uống.
我要不要去|Tôi có nên đi không?
是我是电影|Phải, tôi là phim.
多少人|Bao nhiêu người?
我哥哥很高兴|Anh trai tôi rất vui.
我最喜欢哥哥|Tôi quý anh trai nhất.
因为他每天都生病|vì ngày nào anh ấy cũng ốm.
因为他很少运动|vì anh ấy rất ít vận động.
还在医院里住|vẫn còn nằm trong bệnh viện.
以后先出院|sau này xuất viện trước.
他多高|Anh ấy cao bao nhiêu?
先休息一下|nghỉ một chút trước đã.
是不是很高兴|có phải rất vui không?
我们在上课|chúng tôi đang trong giờ học.
以后我们下课|sau này chúng tôi tan học.
在房间里做|Làm ở trong phòng.
以后吃饭|Sau này ăn cơm.
她一米一|Cháu cao 1 mét 1.
我有两个女儿|Tôi có hai con gái.
对我很少运动|Đúng, tôi rất ít vận động.
我们昨天看了电影|Hôm qua chúng tôi đã xem phim.
先看电影先吃饭|Xem phim trước, ăn cơm trước.
不是我很累|Không phải, tôi rất mệt.
我是医生|Tôi là bác sĩ.
我们去外面坐吧|chúng ta ra ngoài ngồi đi.
是我同学|là bạn học tôi.
是我的|là của tôi.
我要买红色的|tôi muốn mua cái màu đỏ.
是我爸爸|Là bố tôi.
在桌子上|Ở trên bàn.
手机两千块|Điện thoại hai nghìn tệ.
现在八点|Bây giờ là 8 giờ.
我做的饭很好吃|Cơm tôi nấu rất ngon.
一件|Một chiếc (áo, quần áo).
两百块|Hai trăm tệ.
已经学了二十年了|đã học 20 năm rồi.
他还没到你快打吧|anh ấy vẫn chưa đến, bạn mau gọi đi.
我是坐飞机来的|tôi đến bằng máy bay.
天气非常好没有雨|thời tiết vô cùng đẹp, không có mưa.
睡觉非常好|Ngủ rất tốt.
坐飞机来的|Đến bằng máy bay.
我来中国学习|Tôi đến Trung Quốc để học.
不是是我写的|Không phải, là tôi viết.
学了两年了|Học được hai năm rồi.
两个月|Hai tháng.
看了两本书|Đã đọc hai quyển sách.
晚上八点看的|Đọc lúc 8 giờ tối.
两年|Hai năm.
在大学里|Ở trong trường đại học.
我们就在家做菜吧|vậy chúng ta nấu ăn ở nhà đi.
快去上课吧|mau đi học đi!
是最不好看的|là cái xấu nhất.
多吃对身体很好|ăn nhiều rất tốt cho sức khỏe.
想去跑步和打球|muốn đi chạy bộ và chơi bóng.
面条是中国菜|Mì là món ăn Trung Quốc.
那你多吃一点儿少运动吧|Vậy bạn ăn nhiều lên, vận động ít đi.
可以吃|Ăn được.
我是和朋友来的|Tôi đến cùng bạn bè.
你怎么起床|bạn thức dậy bằng cách nào?
没一直吃东西|không ăn liên tục.
经常没吃东西|thường xuyên không ăn gì.
你快告诉他吧|bạn mau nói với anh ấy đi.
因为我们没去踢足球|vì chúng tôi không đi đá bóng.
所以今天天气很好|nên hôm nay thời tiết rất đẹp.
天天都不来|ngày nào cũng không đến.
一公斤五块钱|1 kg là 5 tệ.
一公斤两块钱|1 kg là 2 tệ.
一次也没看|chưa xem lần nào.
对我很少吃|Đúng, tôi hiếm khi ăn.
所以我不喜欢|Cho nên tôi không thích.
羊肉四十块一斤我买了|Thịt cừu 40 tệ một cân (500 g), tôi mua rồi.
一米六|1 mét 6.
六十岁|60 tuổi.
我坐车来的|Tôi đi xe đến.
羽毛球很便宜|Cầu lông rất rẻ.
三公斤|3 kg.
三点|3 giờ.
打了他没一直接|Gọi rồi, anh ấy không nghe máy liên tục.
没打他说他很好|Chưa gọi, anh ấy nói anh ấy rất khỏe.
你姐姐多大|Chị gái bạn bao nhiêu tuổi?
他多高|Anh ấy cao bao nhiêu?
她先吃药然后看医生|Cô ấy uống thuốc trước, sau đó đi khám bác sĩ.
这是妈妈|Đây là mẹ.
她的裙子是谁的|Váy của cô ấy là của ai?
我喜欢的红色|Màu đỏ mà tôi thích.
我喜欢的裙子|Chiếc váy mà tôi thích.
你几点看了电视|Bạn đã xem tivi lúc mấy giờ?
你看了几个电视|Bạn đã xem mấy cái tivi?
她是什么时候来的|Cô ấy đến khi nào?
你多喝一点儿奶茶吧|Bạn uống thêm trà sữa đi.
他就是你哥哥|Anh ấy chính là anh trai bạn.
我们去打球吗|Chúng ta có đi chơi bóng không?
这条鱼非常好吃|Món cá này vô cùng ngon.
我买了五斤牛肉|Tôi đã mua 5 cân Trung Quốc (2,5 kg) thịt bò.
我买了二十斤牛肉|Tôi đã mua 20 cân Trung Quốc (10 kg) thịt bò.
你今天没怎么吃早饭|Hôm nay bạn gần như không ăn sáng mấy.
因为他没来上课所以生病了|Vì anh ấy không đến lớp nên bị ốm.
我要一斤苹果|Tôi muốn mua một cân (500 g) táo.
我要半斤苹果|Tôi muốn mua nửa cân (250 g) táo.
我常常散步以后吃饭|Tôi thường đi dạo, sau này ăn cơm.
这块手表的是我丈夫|(Người) của chiếc đồng hồ này là chồng tôi.
他不怎么来|Anh ấy không hay đến.
因为我没去上班所以感冒了|Vì tôi không đi làm nên bị cảm.
三公斤是六公斤|3 kg là 6 kg.
六斤是十二公斤|6 cân Trung Quốc là 12 kg.
你等等我好吗|Bạn đợi mình một chút được không?
你等我了吗|Bạn đã đợi mình chưa?
她看起来不高兴|Trông cô ấy không vui.
妈妈让我喝酒|Mẹ bảo tôi uống rượu.
妈妈不让我喝酒|Mẹ không cho tôi uống rượu.
吃饭以前要洗洗手|Trước khi ăn cơm phải rửa tay một chút.
你明天再给我打电话吧|Mai bạn hẵng gọi điện cho tôi nhé.
我在看书呢|Tôi đang đọc sách.
我要那个黑的|Tôi lấy cái màu đen kia.
你明天再来吧|Mai bạn hẵng đến nhé.
我们一起去吃饭好吗|Chúng ta cùng đi ăn cơm nhé, được không?
妈妈让我早点儿回家|Mẹ bảo tôi về nhà sớm một chút.
这个菜看起来不好吃|Món này trông không ngon.
我们学习学习吧|Chúng ta học một chút đi.
这个箱子打不开了|Cái va li này mở không được nữa.
我要准备准备行李|Tôi phải chuẩn bị hành lý một chút.
我打不开门|Tôi mở cửa không được.
我不打开门|Tôi không mở cửa (vì không muốn mở).
妈妈让我去买水果|Mẹ bảo tôi đi mua hoa quả.
我让妈妈去买水果|Tôi bảo mẹ đi mua hoa quả.
我喜欢红的|Tôi thích cái màu đỏ.
我们明天再去超市|Mai chúng ta hẵng đi siêu thị.
她看起来很高兴|Cô ấy trông rất vui.
你看看这本书|Bạn xem quyển sách này một chút đi.
我们去看电影好吗|Chúng ta đi xem phim nhé, được không?
我们明天再去吧|Mai chúng ta hẵng đi nhé.
我听不懂|Tôi nghe không hiểu.
我听得懂|Tôi nghe hiểu được.
请叫人来看看|Làm ơn gọi người đến xem.
我要那个白的|Tôi lấy cái màu trắng kia.
我要那个贵的|Tôi lấy cái đắt kia.
早点儿睡觉吧|Ngủ sớm đi.
去跑步吧|Đi chạy bộ đi.
天气真好|Thời tiết đẹp thật.
你尝尝吧|Bạn nếm thử đi.
我要去玩儿玩儿|Tôi phải đi chơi một chút.
我要学习学习|Tôi phải học một chút.
我要红的|Tôi lấy cái màu đỏ.
很漂亮我可以穿穿吗|Rất đẹp, tôi mặc thử được không?
我想休息休息|Tôi muốn nghỉ một chút.
我想想再告诉你|Để tôi nghĩ một chút rồi nói cho bạn.
门打得开|Cửa mở được.
门打不开了|Cửa mở không được nữa.
医生让我喝|Bác sĩ bảo tôi uống.
医生不让我喝|Bác sĩ không cho tôi uống.
他看起来不舒服|Trông anh ấy không khỏe.
好啊几点去|Được, mấy giờ đi?
我去年游泳了|Năm ngoái tôi đã đi bơi.
`)]);
  const O = M(`
坐在|ngồi ở (đâu)
在坐|sai trật tự, phải nói 坐在
坐椅子|ngồi ghế
看眼睛|nhìn mắt, khám mắt
不要|đừng; không cần
不想|không muốn
没想|không nghĩ tới, chưa nghĩ
几个|mấy cái, vài cái
又……又……|vừa … vừa … (hai đặc điểm)
也……也……|cũng … cũng …
最……最……|nhất … nhất …
先……然后……|trước tiên … sau đó …
一边……一边……|vừa … vừa … (hai hành động cùng lúc)
是……的|nhấn mạnh thời gian, nơi chốn, cách làm
后|sau
前|trước
一样|giống nhau
一定|nhất định
喝了|đã uống
早|sớm
很少不|hiếm khi không
好不好|được không, có tốt không
有没有|có hay không
好不是|không có cách nói này
对不对了|sai, chỉ nói 对不对 (đúng không)
吃饭以前|trước khi ăn cơm
吃饭以后|sau khi ăn cơm
以后吃饭|sau này ăn cơm
借|mượn, cho mượn
一点|một chút; 1 giờ
一些|một ít, một vài
粉|hồng (màu)
黑|đen
一张|một tấm, một chiếc (giấy, bàn, giường)
一把|một chiếc (ghế, ô, dao)
一件|một chiếc (áo), một việc
一杯|một cốc
很不|rất không
一边|vừa (làm việc này, làm việc kia)
第二|thứ hai
坐火车|đi tàu hỏa
火车坐|sai trật tự, phải nói 坐火车
坐火车了|đã đi tàu hỏa
俩|hai người, hai cái (không dùng thêm lượng từ)
以后的|của sau này
的时候|lúc, khi (đứng sau sự việc)
以前的|của trước đây
时候的|sai trật tự, phải nói 的时候
没是|sai, phải nói 不是
不是|không phải
几点|mấy giờ
很高|rất cao
还没|vẫn chưa
还是|vẫn là; hay là
多了|nhiều quá, nhiều hơn rồi
多久|bao lâu
多大|bao nhiêu tuổi; to bao nhiêu
本多|sai trật tự, phải nói 多本
多本|hơn … quyển (đứng sau số)
我爸|bố tôi
我爸爸|bố tôi
我爸爸的|của bố tôi
门外|ngoài cửa
杯杯|cốc nào cũng
二十块|20 tệ
十块|10 tệ
五块|5 tệ
一天|một ngày
一次|một lần
几|mấy (thường dưới 10)
两|hai (đứng trước lượng từ)
二|số hai (khi đếm, số thứ tự)
多|nhiều; hơn (sau con số)
吃|ăn; uống (thuốc)
还在|vẫn đang, vẫn còn ở
离……从|cách … / từ …
从……离|từ … / cách …
离……离|cách … / cách …
不应该|không nên
就应该|đúng ra là phải
路上|trên đường
进来|vào đây (người nói ở trong)
回来|về đây
二十多分钟|hơn 20 phút
二十分钟多|sai trật tự, phải nói 二十多分钟
二十个分钟|sai, 分钟 không dùng 个
好吗|được không?
想想|nghĩ một chút
想一想一下|sai, đã lặp thì không thêm 一下
在想想|sai, đang làm thì không lặp động từ
听一听|nghe thử một chút
听听一|sai trật tự, phải nói 听一听
一听听|sai trật tự, phải nói 听一听
看看一下|sai, đã lặp thì không thêm 一下
在看|đang xem
听不懂|nghe không hiểu
不听懂|sai trật tự, phải nói 听不懂
听懂不|sai trật tự, phải nói 听不懂
打不开|mở không được
不打开|không mở (vì không muốn)
打开不|sai trật tự, phải nói 打不开
白的|cái màu trắng
的白|sai trật tự, phải nói 白的
黑的|cái màu đen
很黑|rất đen
休息休息|nghỉ một chút
休休息息|sai, phải lặp cả từ: 休息休息
休息一休息|sai, không chen 一 vào động từ hai chữ
运动运动|vận động một chút
运运动动|sai, phải lặp cả từ: 运动运动
运动一运动|sai, không chen 一 vào động từ hai chữ
今天下午|chiều nay
明天晚上|tối mai
他感冒了|anh ấy bị cảm
妈妈病了|mẹ ốm
工作太多|nhiều việc quá
在下雨|đang mưa
有点儿冷|hơi lạnh
很热|rất nóng
二零三|phòng 203
三零二|phòng 302
二三零|phòng 230
`);
  /* thêm từ còn thiếu vào từ điển tách từ (từ vựng của buổi học vẫn được ưu tiên) */
  if (window.ZH_DICT1) `小孩儿|xiǎoháir|trẻ con, đứa bé;胖|pàng|béo, mập;可爱|kě'ài|đáng yêu;宿舍|sùshè|ký túc xá;银行|yínháng|ngân hàng;秋天|qiūtiān|mùa thu;春天|chūntiān|mùa xuân;坏|huài|hỏng, xấu;一共|yígòng|tổng cộng;王老师|Wáng lǎoshī|thầy (cô) Vương;图书馆|túshūguǎn|thư viện;后|hòu|sau;饭后|fàn hòu|sau bữa ăn;洗|xǐ|rửa, giặt;洗澡|xǐzǎo|tắm;座|zuò|lượng từ (cầu, núi, tòa nhà);桥|qiáo|cây cầu;酒|jiǔ|rượu;奶奶|nǎinai|bà nội;牛奶|niúnǎi|sữa bò;晚|wǎn|muộn, tối;路|lù|đường;走路|zǒulù|đi bộ;大卫|Dàwèi|David (tên người);今年|jīnnián|năm nay;自己|zìjǐ|tự mình;拿|ná|cầm, lấy;蓝色|lánsè|màu xanh lam;黑色|hēisè|màu đen;首|shǒu|bài (lượng từ của bài hát);歌|gē|bài hát;条|tiáo|lượng từ (cá, váy, quần, đường);杯子|bēizi|cái cốc;封|fēng|lượng từ của thư;信|xìn|thư;祝|zhù|chúc;票|piào|vé;电影票|diànyǐngpiào|vé xem phim;问题|wèntí|câu hỏi, vấn đề;美国|Měiguó|nước Mỹ;照|zhào|chụp (ảnh);车|chē|xe;开车|kāichē|lái xe;坐车|zuò chē|đi xe;出租车|chūzūchē|taxi;钢琴|gāngqín|đàn piano;蛋糕|dàngāo|bánh kem;同事|tóngshì|đồng nghiệp;飞机|fēijī|máy bay;第一|dì yī|thứ nhất;第|dì|thứ (đứng trước số thứ tự);常|cháng|thường, hay;早|zǎo|sớm;以前|yǐqián|trước đây, trước khi;过生日|guò shēngrì|mừng sinh nhật;二十|èrshí|hai mươi, 20;十二|shí'èr|mười hai, 12;三十|sānshí|ba mươi, 30;四十|sìshí|bốn mươi, 40;五十|wǔshí|năm mươi, 50;跑|pǎo|chạy;还是|háishi|hay là, vẫn là;喝酒|hē jiǔ|uống rượu;进|jìn|vào;考|kǎo|thi;难|nán|khó;完|wán|xong, hết;怎么办|zěnme bàn|làm thế nào đây;话|huà|lời nói;小红|Xiǎo Hóng|Tiểu Hồng (tên người);上海|Shànghǎi|Thượng Hải;短|duǎn|ngắn;起飞|qǐfēi|cất cánh;容易|róngyì|dễ, dễ dàng;幺|yāo|số 1 (khi đọc số phòng, số điện thoại);灯|dēng|đèn;双|shuāng|đôi (lượng từ của giày, găng tay);尝|cháng|nếm;刚才|gāngcái|vừa nãy;人们|rénmen|mọi người;听懂|tīngdǒng|nghe hiểu;休|xiū|nghỉ (休息 tách ra);息|xi|nghỉ (休息 tách ra);运|yùn|vận động (运动 tách ra);习|xí|học (学习 tách ra);准|zhǔn|chuẩn bị (准备 tách ra);备|bèi|chuẩn bị (准备 tách ra);打不开|dǎ bu kāi|mở không được;打得开|dǎ de kāi|mở được;听不懂|tīng bu dǒng|nghe không hiểu;听得懂|tīng de dǒng|nghe hiểu được;想想|xiǎngxiang|nghĩ một chút;想一想|xiǎng yi xiǎng|nghĩ một chút;等等|děngdeng|đợi một chút;听听|tīngting|nghe thử;听一听|tīng yi tīng|nghe thử;看一看|kàn yi kàn|xem một chút;找找|zhǎozhao|tìm thử;洗洗|xǐxi|rửa, giặt một chút;穿穿|chuānchuan|mặc thử;问问|wènwen|hỏi thử;洗衣店|xǐyīdiàn|tiệm giặt;高兴地|gāoxìng de|(làm gì) một cách vui vẻ`.split(';').forEach(r => { const x = r.split('|'); if (!ZH_DICT1.some(y => y[0] === x[0])) ZH_DICT1.push(x); });
  return { S, O, s: h => S.get(k(h)) || '', k };
})();
