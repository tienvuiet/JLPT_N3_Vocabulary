// Từ vựng theo thứ tự trong kanji.txt đến kanji4.txt.
// Phần 4 giữ đủ các từ ôn lại có chủ đích trong kanji4.txt.
// Mỗi thẻ ghi âm Hán-Việt và nghĩa từng chữ Kanji.
const vocabulary = [
  { kanji: "包みます", hiragana: "つつみます", hanViet: "BAO", kanjiMeaning: "包 (bao): gói, bọc", meaning: "Gói, bọc" },
  { kanji: "得意", hiragana: "とくい", hanViet: "ĐẮC Ý", kanjiMeaning: "得 (đắc): được, đạt được · 意 (ý): ý nghĩ, ý muốn", meaning: "Giỏi, sở trường" },
  { kanji: "表す", hiragana: "あらわす", hanViet: "BIỂU", kanjiMeaning: "表 (biểu): bề ngoài, biểu thị", meaning: "Thể hiện, biểu thị" },
  { kanji: "発見", hiragana: "はっけん", hanViet: "PHÁT KIẾN", kanjiMeaning: "発 (phát): phát ra, khởi phát · 見 (kiến): thấy, nhìn", meaning: "Sự phát hiện" },
  { kanji: "件", hiragana: "けん", hanViet: "KIỆN", kanjiMeaning: "件 (kiện): sự việc, vụ việc", meaning: "Việc, vấn đề. ～の件で nghĩa là “về việc…”" },
  { kanji: "通勤", hiragana: "つうきん", hanViet: "THÔNG CẦN", kanjiMeaning: "通 (thông): qua lại, đi lại · 勤 (cần): làm việc, siêng năng", meaning: "Đi làm, đi làm hằng ngày" },
  { kanji: "岩", hiragana: "いわ", hanViet: "NHAM", kanjiMeaning: "岩 (nham): đá lớn, vách đá", meaning: "Đá, tảng đá" },
  { kanji: "地球", hiragana: "ちきゅう", hanViet: "ĐỊA CẦU", kanjiMeaning: "地 (địa): đất, mặt đất · 球 (cầu): vật hình cầu, quả bóng", meaning: "Trái Đất" },
  { kanji: "首都", hiragana: "しゅと", hanViet: "THỦ ĐÔ", kanjiMeaning: "首 (thủ): đầu, đứng đầu · 都 (đô): thành phố, kinh đô", meaning: "Thủ đô" },
  { kanji: "協力", hiragana: "きょうりょく", hanViet: "HIỆP LỰC", kanjiMeaning: "協 (hiệp): cùng nhau, hợp sức · 力 (lực): sức, sức mạnh", meaning: "Hợp tác, phối hợp." },
  { kanji: "応募する", hiragana: "おうぼする", hanViet: "ỨNG MỘ", kanjiMeaning: "応 (ứng): đáp lại, hưởng ứng · 募 (mộ): chiêu mộ, tuyển", meaning: "Ứng tuyển, đăng ký tham gia." },
  { kanji: "疑問", hiragana: "ぎもん", hanViet: "NGHI VẤN", kanjiMeaning: "疑 (nghi): nghi ngờ · 問 (vấn): hỏi, câu hỏi", meaning: "Thắc mắc" },
  { kanji: "発表", hiragana: "はっぴょう", hanViet: "PHÁT BIỂU", kanjiMeaning: "発 (phát): phát ra, khởi phát · 表 (biểu): bề ngoài, biểu thị", meaning: "Thông báo" },
  { kanji: "単語", hiragana: "たんご", hanViet: "ĐƠN NGỮ", kanjiMeaning: "単 (đơn): một, riêng lẻ · 語 (ngữ): lời nói, từ ngữ", meaning: "Từ vựng" },
  { kanji: "過去", hiragana: "かこ", hanViet: "QUÁ KHỨ", kanjiMeaning: "過 (quá): qua, vượt qua · 去 (khứ): đi, rời đi", meaning: "Quá khứ" },
  { kanji: "到着", hiragana: "とうちゃく", hanViet: "ĐÁO TRƯỚC", kanjiMeaning: "到 (đáo): đến, tới · 着 (trước): đến nơi, bám vào", meaning: "Đến nơi" },
  { kanji: "折る", hiragana: "おる", hanViet: "CHIẾT", kanjiMeaning: "折 (chiết): bẻ, gấp", meaning: "Bẻ, gấp" },
  { kanji: "情報", hiragana: "じょうほう", hanViet: "TÌNH BÁO", kanjiMeaning: "情 (tình): tình cảm, tình hình · 報 (báo): báo tin, thông báo", meaning: "Thông tin" },
  { kanji: "値段", hiragana: "ねだん", hanViet: "TRỊ ĐOẠN", kanjiMeaning: "値 (trị): giá trị, giá tiền · 段 (đoạn): bậc, mức", meaning: "Giá tiền" },
  { kanji: "深い", hiragana: "ふかい", hanViet: "THÂM", kanjiMeaning: "深 (thâm): sâu", meaning: "Sâu, sâu sắc." },
  { kanji: "汗", hiragana: "あせ", hanViet: "HÃN", kanjiMeaning: "汗 (hãn): mồ hôi", meaning: "Mồ hôi." },
  { kanji: "表面", hiragana: "ひょうめん", hanViet: "BIỂU DIỆN", kanjiMeaning: "表 (biểu): bề ngoài, biểu thị · 面 (diện): mặt, bề mặt", meaning: "Bề mặt." },
  { kanji: "返す", hiragana: "かえす", hanViet: "PHẢN", kanjiMeaning: "返 (phản): quay lại, trả lại", meaning: "Trả lại." },
  { kanji: "配ります", hiragana: "くばります", hanViet: "PHỐI", kanjiMeaning: "配 (phối): phân phát, phân phối", meaning: "Phân phát." },
  { kanji: "完成", hiragana: "かんせい", hanViet: "HOÀN THÀNH", kanjiMeaning: "完 (hoàn): trọn vẹn, hoàn tất · 成 (thành): thành công, hoàn thành", meaning: "Hoàn thành." },
  { kanji: "島", hiragana: "しま", hanViet: "ĐẢO", kanjiMeaning: "島 (đảo): hòn đảo", meaning: "Đảo." },
  { kanji: "平日", hiragana: "へいじつ", hanViet: "BÌNH NHẬT", kanjiMeaning: "平 (bình): bằng, bình thường · 日 (nhật): ngày, mặt trời", meaning: "Ngày thường." },
  { kanji: "正常", hiragana: "せいじょう", hanViet: "CHÍNH THƯỜNG", kanjiMeaning: "正 (chính): đúng, ngay thẳng · 常 (thường): thường lệ, bình thường", meaning: "Bình thường" },
  { kanji: "血液", hiragana: "けつえき", hanViet: "HUYẾT DỊCH", kanjiMeaning: "血 (huyết): máu · 液 (dịch): chất lỏng", meaning: "Máu" },
  { kanji: "降りる", hiragana: "おりる", hanViet: "GIÁNG", kanjiMeaning: "降 (giáng): xuống, hạ xuống", meaning: "Xuống xe, xuống tàu" },
  { kanji: "身長", hiragana: "しんちょう", hanViet: "THÂN TRƯỜNG", kanjiMeaning: "身 (thân): thân thể, bản thân · 長 (trường): dài", meaning: "Chiều cao" },
  { kanji: "案内", hiragana: "あんない", hanViet: "ÁN NỘI", kanjiMeaning: "案 (án): xem xét, phương án · 内 (nội): bên trong", meaning: "Hướng dẫn" },
  { kanji: "健康", hiragana: "けんこう", hanViet: "KIỆN KHANG", kanjiMeaning: "健 (kiện): khỏe, mạnh · 康 (khang): khỏe mạnh, yên ổn", meaning: "Sức khỏe." },
  { kanji: "気温", hiragana: "きおん", hanViet: "KHÍ ÔN", kanjiMeaning: "気 (khí): khí, hơi · 温 (ôn): ấm, độ ấm", meaning: "Nhiệt độ không khí" },
  { kanji: "痛い", hiragana: "いたい", hanViet: "THỐNG", kanjiMeaning: "痛 (thống): đau, đau đớn", meaning: "Đau" },
  { kanji: "大量", hiragana: "たいりょう", hanViet: "ĐẠI LƯỢNG", kanjiMeaning: "大 (đại): lớn · 量 (lượng): số lượng, đo lường", meaning: "Số lượng lớn." },
  { kanji: "現在", hiragana: "げんざい", hanViet: "HIỆN TẠI", kanjiMeaning: "現 (hiện): hiện ra, đang có · 在 (tại): ở, tồn tại", meaning: "Hiện tại." },
  { kanji: "法律", hiragana: "ほうりつ", hanViet: "PHÁP LUẬT", kanjiMeaning: "法 (pháp): luật, phép tắc · 律 (luật): quy tắc, luật lệ", meaning: "Pháp luật." },
  { kanji: "自由", hiragana: "じゆう", hanViet: "TỰ DO", kanjiMeaning: "自 (tự): tự mình · 由 (do): do, nguyên do", meaning: "Tự do." },
  { kanji: "観光", hiragana: "かんこう", hanViet: "QUAN QUANG", kanjiMeaning: "観 (quan): nhìn, quan sát · 光 (quang): ánh sáng, vẻ đẹp", meaning: "Tham quan, du lịch." },
  { kanji: "この券", hiragana: "このけん", hanViet: "KHOÁN", kanjiMeaning: "券 (khoán): vé, giấy chứng nhận", meaning: "Vé này" },
  { kanji: "涙", hiragana: "なみだ", hanViet: "LỆ", kanjiMeaning: "涙 (lệ): nước mắt", meaning: "Nước mắt" },
  { kanji: "守る", hiragana: "まもる", hanViet: "THỦ", kanjiMeaning: "守 (thủ): giữ, bảo vệ", meaning: "Giữ, tuân thủ, bảo vệ." },
  { kanji: "週刊誌", hiragana: "しゅうかんし", hanViet: "CHU SAN CHÍ", kanjiMeaning: "週 (chu): chu kỳ, tuần · 刊 (san): in, xuất bản · 誌 (chí): ghi chép, tạp chí", meaning: "Tạp chí tuần." },
  { kanji: "自信", hiragana: "じしん", hanViet: "TỰ TÍN", kanjiMeaning: "自 (tự): tự mình · 信 (tín): tin tưởng, thư tín", meaning: "Tự tin." },
  { kanji: "原料", hiragana: "げんりょう", hanViet: "NGUYÊN LIỆU", kanjiMeaning: "原 (nguyên): gốc, ban đầu · 料 (liệu): vật liệu, nguyên liệu", meaning: "Nguyên liệu thô" },
  { kanji: "帰宅", hiragana: "きたく", hanViet: "QUY TRẠCH", kanjiMeaning: "帰 (quy): trở về · 宅 (trạch): nhà ở", meaning: "Về nhà." },
  { kanji: "記録", hiragana: "きろく", hanViet: "KÝ LỤC", kanjiMeaning: "記 (ký): ghi chép · 録 (lục): ghi lại, ghi chép", meaning: "Ghi chép, ghi lại." },
  { kanji: "結びます", hiragana: "むすびます", hanViet: "KẾT", kanjiMeaning: "結 (kết): buộc, kết nối", meaning: "Buộc, thắt, kết nối." },
  { kanji: "復習", hiragana: "ふくしゅう", hanViet: "PHỤC TẬP", kanjiMeaning: "復 (phục): trở lại, lặp lại · 習 (tập): luyện tập, học", meaning: "Ôn tập" },
  { kanji: "卒業", hiragana: "そつぎょう", hanViet: "TỐT NGHIỆP", kanjiMeaning: "卒 (tốt): kết thúc, hoàn tất · 業 (nghiệp): nghề, công việc", meaning: "Tốt nghiệp." },
  { kanji: "固く", hiragana: "かたく", hanViet: "CỐ", kanjiMeaning: "固 (cố): cứng, chắc", meaning: "Chặt, chắc chắn." },
  { kanji: "短い", hiragana: "みじかい", hanViet: "ĐOẢN", kanjiMeaning: "短 (đoản): ngắn", meaning: "Ngắn" },
  { kanji: "他人", hiragana: "たにん", hanViet: "THA NHÂN", kanjiMeaning: "他 (tha): khác · 人 (nhân): người", meaning: "Người khác, người ngoài" },
  { kanji: "示します", hiragana: "しめします", hanViet: "THỊ", kanjiMeaning: "示 (thị): chỉ ra, biểu thị", meaning: "Chỉ ra, thể hiện" },
  { kanji: "外科", hiragana: "げか", hanViet: "NGOẠI KHOA", kanjiMeaning: "外 (ngoại): bên ngoài · 科 (khoa): ngành, môn", meaning: "Ngoại khoa" },
  { kanji: "笑顔", hiragana: "えがお", hanViet: "TIẾU NHAN", kanjiMeaning: "笑 (tiếu): cười · 顔 (nhan): khuôn mặt", meaning: "Nụ cười, khuôn mặt tươi cười" },
  { kanji: "以降", hiragana: "いこう", hanViet: "DĨ GIÁNG", kanjiMeaning: "以 (dĩ): lấy, kể từ · 降 (giáng): xuống, hạ xuống", meaning: "Sau, kể từ" },
  { kanji: "横断", hiragana: "おうだん", hanViet: "HOÀNH ĐOẠN", kanjiMeaning: "横 (hoành): ngang · 断 (đoạn): cắt đứt, ngăn cách", meaning: "Băng qua, đi ngang qua" },
  { kanji: "合図", hiragana: "あいず", hanViet: "HỢP ĐỒ", kanjiMeaning: "合 (hợp): hợp lại, phù hợp · 図 (đồ): hình vẽ, sơ đồ", meaning: "Tín hiệu, ra hiệu" },
  { kanji: "苦しい", hiragana: "くるしい", hanViet: "KHỔ", kanjiMeaning: "苦 (khổ): đau khổ, khó nhọc", meaning: "Đau đớn, khó khăn" },
  { kanji: "出張", hiragana: "しゅっちょう", hanViet: "XUẤT TRƯƠNG", kanjiMeaning: "出 (xuất): ra, rời đi · 張 (trương): giương, căng ra", meaning: "Công tác" },
  { kanji: "根", hiragana: "ね", hanViet: "CĂN", kanjiMeaning: "根 (căn): rễ, gốc", meaning: "Rễ cây" },
  { kanji: "事情", hiragana: "じじょう", hanViet: "SỰ TÌNH", kanjiMeaning: "事 (sự): việc, sự việc · 情 (tình): tình cảm, tình hình", meaning: "Hoàn cảnh, lý do riêng" },
  { kanji: "通知", hiragana: "つうち", hanViet: "THÔNG TRI", kanjiMeaning: "通 (thông): qua lại, đi lại · 知 (tri): biết", meaning: "Thông báo" },
  { kanji: "選手", hiragana: "せんしゅ", hanViet: "TUYỂN THỦ", kanjiMeaning: "選 (tuyển): chọn, tuyển chọn · 手 (thủ): tay, người thực hiện", meaning: "Tuyển thủ, vận động viên" },
  { kanji: "実力", hiragana: "じつりょく", hanViet: "THỰC LỰC", kanjiMeaning: "実 (thực): thật, thực tế · 力 (lực): sức, sức mạnh", meaning: "Thực lực, năng lực thực sự" },
  { kanji: "生える", hiragana: "はえる", hanViet: "SINH", kanjiMeaning: "生 (sinh): sinh ra, mọc lên", meaning: "Mọc lên" },
  { kanji: "各地", hiragana: "かくち", hanViet: "CÁC ĐỊA", kanjiMeaning: "各 (các): mỗi, từng · 地 (địa): đất, mặt đất", meaning: "Các nơi, nhiều vùng" },
  { kanji: "留守", hiragana: "るす", hanViet: "LƯU THỦ", kanjiMeaning: "留 (lưu): giữ lại, ở lại · 守 (thủ): giữ, bảo vệ", meaning: "Vắng nhà." },
  { kanji: "浅い", hiragana: "あさい", hanViet: "THIỂN", kanjiMeaning: "浅 (thiển): nông, cạn", meaning: "Nông, cạn" },
  { kanji: "文章", hiragana: "ぶんしょう", hanViet: "VĂN CHƯƠNG", kanjiMeaning: "文 (văn): chữ viết, văn bản · 章 (chương): đoạn, chương", meaning: "Bài văn, đoạn văn, văn bản." },
  { kanji: "改札", hiragana: "かいさつ", hanViet: "CẢI TRÁT", kanjiMeaning: "改 (cải): sửa đổi · 札 (trát): thẻ, mảnh giấy", meaning: "Cổng soát vé ở nhà ga." },
  { kanji: "笑います", hiragana: "わらいます", hanViet: "TIẾU", kanjiMeaning: "笑 (tiếu): cười", meaning: "Cười" },
  { kanji: "商業", hiragana: "しょうぎょう", hanViet: "THƯƠNG NGHIỆP", kanjiMeaning: "商 (thương): buôn bán · 業 (nghiệp): nghề, công việc", meaning: "Thương mại" },
  { kanji: "覚える", hiragana: "おぼえる", hanViet: "GIÁC", kanjiMeaning: "覚 (giác): nhận biết, ghi nhớ", meaning: "Nhớ" },
  { kanji: "広告", hiragana: "こうこく", hanViet: "QUẢNG CÁO", kanjiMeaning: "広 (quảng): rộng · 告 (cáo): báo, thông báo", meaning: "Quảng cáo." },
  { kanji: "相手", hiragana: "あいて", hanViet: "TƯƠNG THỦ", kanjiMeaning: "相 (tương): lẫn nhau, đối nhau · 手 (thủ): tay, người thực hiện", meaning: "Đối thủ" },
  { kanji: "信じます", hiragana: "しんじます", hanViet: "TÍN", kanjiMeaning: "信 (tín): tin tưởng, thư tín", meaning: "Tin tưởng" },
  { kanji: "遅い", hiragana: "おそい", hanViet: "TRÌ", kanjiMeaning: "遅 (trì): chậm, muộn", meaning: "Muộn, trễ, chậm." },
  { kanji: "疲れる", hiragana: "つかれる", hanViet: "BÌ", kanjiMeaning: "疲 (bì): mệt mỏi", meaning: "Mệt mỏi, kiệt sức." },
  { kanji: "容器", hiragana: "ようき", hanViet: "DUNG KHÍ", kanjiMeaning: "容 (dung): chứa đựng, dung chứa · 器 (khí): đồ dùng, dụng cụ", meaning: "Đồ đựng" },
  { kanji: "重ねる", hiragana: "かさねる", hanViet: "TRỌNG", kanjiMeaning: "重 (trọng): nặng, chồng lên nhau", meaning: "Xếp chồng lên nhau." },
  { kanji: "残業", hiragana: "ざんぎょう", hanViet: "TÀN NGHIỆP", kanjiMeaning: "残 (tàn): còn lại · 業 (nghiệp): nghề, công việc", meaning: "Làm thêm giờ, tăng ca." },
  { kanji: "停電", hiragana: "ていでん", hanViet: "ĐÌNH ĐIỆN", kanjiMeaning: "停 (đình): dừng lại · 電 (điện): điện", meaning: "Mất điện" },
  { kanji: "倍", hiragana: "ばい", hanViet: "BỘI", kanjiMeaning: "倍 (bội): gấp nhiều lần", meaning: "Gấp ... lần" },
  { kanji: "独身", hiragana: "どくしん", hanViet: "ĐỘC THÂN", kanjiMeaning: "独 (độc): một mình, riêng lẻ · 身 (thân): thân thể, bản thân", meaning: "Độc thân" },
  { kanji: "逃げる", hiragana: "にげる", hanViet: "ĐÀO", kanjiMeaning: "逃 (đào): chạy trốn", meaning: "Bỏ chạy" },
  { kanji: "消して", hiragana: "けして", hanViet: "TIÊU", kanjiMeaning: "消 (tiêu): mất đi, xóa bỏ", meaning: "Xóa" },
  { kanji: "欠席", hiragana: "けっせき", hanViet: "KHIẾM TỊCH", kanjiMeaning: "欠 (khiếm): thiếu, vắng · 席 (tịch): chỗ ngồi", meaning: "Vắng mặt, nghỉ học." },
  { kanji: "細かい", hiragana: "こまかい", hanViet: "TẾ", kanjiMeaning: "細 (tế): nhỏ, mảnh, chi tiết", meaning: "Nhỏ, vụn, chi tiết." },
  { kanji: "若い", hiragana: "わかい", hanViet: "NHƯỢC", kanjiMeaning: "若 (nhược): trẻ", meaning: "Trẻ tuổi" },
  { kanji: "複数", hiragana: "ふくすう", hanViet: "PHỨC SỐ", kanjiMeaning: "複 (phức): lặp, nhiều lớp · 数 (số): số lượng, đếm", meaning: "Số lượng nhiều, nhiều cái, nhiều người." },
  { kanji: "減少", hiragana: "げんしょう", hanViet: "GIẢM THIỂU", kanjiMeaning: "減 (giảm): giảm bớt · 少 (thiểu): ít", meaning: "Giảm" },
  { kanji: "楽器", hiragana: "がっき", hanViet: "NHẠC KHÍ", kanjiMeaning: "楽 (nhạc): âm nhạc · 器 (khí): đồ dùng, dụng cụ", meaning: "Nhạc cụ" },
  { kanji: "欠点", hiragana: "けってん", hanViet: "KHIẾM ĐIỂM", kanjiMeaning: "欠 (khiếm): thiếu, vắng · 点 (điểm): điểm, dấu", meaning: "Khuyết điểm" },
  { kanji: "緑", hiragana: "みどり", hanViet: "LỤC", kanjiMeaning: "緑 (lục): màu xanh lá", meaning: "Xanh lá cây" },
  { kanji: "願います", hiragana: "ねがいます", hanViet: "NGUYỆN", kanjiMeaning: "願 (nguyện): mong muốn", meaning: "Mong muốn" },
  { kanji: "成績", hiragana: "せいせき", hanViet: "THÀNH TÍCH", kanjiMeaning: "成 (thành): thành công, hoàn thành · 績 (tích): thành quả, công trạng", meaning: "Thành tích" },
  { kanji: "焼きます", hiragana: "やきます", hanViet: "THIÊU", kanjiMeaning: "焼 (thiêu): đốt, nướng", meaning: "Nướng" },
  { kanji: "自然", hiragana: "しぜん", hanViet: "TỰ NHIÊN", kanjiMeaning: "自 (tự): tự mình · 然 (nhiên): như vậy, tự nhiên", meaning: "Tự nhiên, thiên nhiên" },
  { kanji: "秒", hiragana: "びょう", hanViet: "MIỂU", kanjiMeaning: "秒 (miểu): giây (đơn vị thời gian)", meaning: "Giây" },
  { kanji: "回します", hiragana: "まわします", hanViet: "HỒI", kanjiMeaning: "回 (hồi): quay, vòng", meaning: "Xoay" },
  { kanji: "残り", hiragana: "のこり", hanViet: "TÀN", kanjiMeaning: "残 (tàn): còn lại", meaning: "Còn lại" },
  { kanji: "増減", hiragana: "ぞうげん", hanViet: "TĂNG GIẢM", kanjiMeaning: "増 (tăng): tăng lên · 減 (giảm): giảm bớt", meaning: "Sự tăng giảm" },
  { kanji: "恋しい", hiragana: "こいしい", hanViet: "LUYẾN", kanjiMeaning: "恋 (luyến): yêu, lưu luyến", meaning: "Nhớ nhung" },
  { kanji: "郵送", hiragana: "ゆうそう", hanViet: "BƯU TỐNG", kanjiMeaning: "郵 (bưu): bưu chính · 送 (tống): gửi, đưa đi", meaning: "Gửi qua bưu điện" },
  { kanji: "予約", hiragana: "よやく", hanViet: "DỰ ƯỚC", kanjiMeaning: "予 (dự): trước, dự trước · 約 (ước): hẹn, cam kết", meaning: "Đặt trước, đặt lịch, đặt chỗ." },
  { kanji: "上品", hiragana: "じょうひん", hanViet: "THƯỢNG PHẨM", kanjiMeaning: "上 (thượng): trên, cao · 品 (phẩm): vật phẩm, phẩm chất", meaning: "Thanh lịch" },
  { kanji: "助ける", hiragana: "たすける", hanViet: "TRỢ", kanjiMeaning: "助 (trợ): giúp đỡ", meaning: "Giúp đỡ" },
  { kanji: "未来", hiragana: "みらい", hanViet: "VỊ LAI", kanjiMeaning: "未 (vị): chưa · 来 (lai): đến", meaning: "Tương lai" },
  { kanji: "印象", hiragana: "いんしょう", hanViet: "ẤN TƯỢNG", kanjiMeaning: "印 (ấn): dấu, in dấu · 象 (tượng): hình ảnh, hình tượng", meaning: "Ấn tượng" },
  { kanji: "勝ちます", hiragana: "かちます", hanViet: "THẮNG", kanjiMeaning: "勝 (thắng): thắng, vượt hơn", meaning: "Thắng" },
  { kanji: "汚い", hiragana: "きたない", hanViet: "Ô", kanjiMeaning: "汚 (ô): bẩn, làm bẩn", meaning: "Bẩn, dơ" },
  { kanji: "各駅", hiragana: "かくえき", hanViet: "CÁC DỊCH", kanjiMeaning: "各 (các): mỗi, từng · 駅 (dịch): trạm, nhà ga", meaning: "Mỗi ga, tất cả các ga" },
  { kanji: "商品", hiragana: "しょうひん", hanViet: "THƯƠNG PHẨM", kanjiMeaning: "商 (thương): buôn bán · 品 (phẩm): vật phẩm, phẩm chất", meaning: "Hàng hóa, sản phẩm" },
  { kanji: "確認します", hiragana: "かくにんします", hanViet: "XÁC NHẬN", kanjiMeaning: "確 (xác): chắc chắn, xác thực · 認 (nhận): nhận biết, công nhận", meaning: "Kiểm tra, xác nhận" },
  { kanji: "冷えました", hiragana: "ひえました", hanViet: "LÃNH", kanjiMeaning: "冷 (lãnh): lạnh", meaning: "Nguội đi, lạnh đi" },
  { kanji: "転びます", hiragana: "ころびます", hanViet: "CHUYỂN", kanjiMeaning: "転 (chuyển): xoay, chuyển động, ngã", meaning: "Ngã", startsPart: true },
  { kanji: "情報", hiragana: "じょうほう", hanViet: "TÌNH BÁO", kanjiMeaning: "情 (tình): tình cảm, tình hình · 報 (báo): báo tin, thông báo", meaning: "Thông tin", id: "情報|じょうほう|kanji4" },
  { kanji: "技術", hiragana: "ぎじゅつ", hanViet: "KỸ THUẬT", kanjiMeaning: "技 (kỹ): kỹ năng · 術 (thuật): kỹ thuật, phương pháp", meaning: "Kỹ thuật, công nghệ" },
  { kanji: "学びます", hiragana: "まなびます", hanViet: "HỌC", kanjiMeaning: "学 (học): học tập", meaning: "Học." },
  { kanji: "目指します", hiragana: "めざします", hanViet: "MỤC CHỈ", kanjiMeaning: "目 (mục): mắt, mục tiêu · 指 (chỉ): ngón tay, chỉ hướng", meaning: "Hướng tới, đặt mục tiêu." },
  { kanji: "中心", hiragana: "ちゅうしん", hanViet: "TRUNG TÂM", kanjiMeaning: "中 (trung): giữa, bên trong · 心 (tâm): tim, lòng", meaning: "Trung tâm, trọng tâm" },
  { kanji: "強み", hiragana: "つよみ", hanViet: "CƯỜNG", kanjiMeaning: "強 (cường): mạnh", meaning: "Điểm mạnh" },
  { kanji: "身につける", hiragana: "みにつける", hanViet: "THÂN", kanjiMeaning: "身 (thân): thân thể, bản thân", meaning: "Trang bị, tiếp thu, trau dồi" },
  { kanji: "主要な", hiragana: "しゅような", hanViet: "CHỦ YẾU", kanjiMeaning: "主 (chủ): chính, chủ yếu · 要 (yếu): quan trọng, cần thiết", meaning: "Chủ yếu, chính" },
  { kanji: "真面目", hiragana: "まじめ", hanViet: "CHÂN DIỆN MỤC", kanjiMeaning: "真 (chân): thật, chân thực · 面 (diện): mặt, bề mặt · 目 (mục): mắt, mục tiêu", meaning: "Nghiêm túc, chăm chỉ" },
  { kanji: "直接", hiragana: "ちょくせつ", hanViet: "TRỰC TIẾP", kanjiMeaning: "直 (trực): thẳng, trực tiếp · 接 (tiếp): tiếp xúc, nối tiếp", meaning: "Trực tiếp" },
  { kanji: "燃えます", hiragana: "もえます", hanViet: "NHIÊN", kanjiMeaning: "燃 (nhiên): cháy, đốt", meaning: "Bốc cháy, cháy" },
  { kanji: "位置", hiragana: "いち", hanViet: "VỊ TRÍ", kanjiMeaning: "位 (vị): vị trí, ngôi · 置 (trí): đặt, để", meaning: "Vị trí" },
  { kanji: "計算", hiragana: "けいさん", hanViet: "KẾ TOÁN", kanjiMeaning: "計 (kế): tính toán, kế hoạch · 算 (toán): tính toán", meaning: "Tính toán" },
  { kanji: "回します", hiragana: "まわします", hanViet: "HỒI", kanjiMeaning: "回 (hồi): quay, vòng", meaning: "Xoay", id: "回します|まわします|kanji4" },
  { kanji: "禁煙", hiragana: "きんえん", hanViet: "CẤM YÊN", kanjiMeaning: "禁 (cấm): ngăn cấm · 煙 (yên): khói", meaning: "Cấm hút thuốc" },
  { kanji: "理由", hiragana: "りゆう", hanViet: "LÝ DO", kanjiMeaning: "理 (lý): lý lẽ, lý do · 由 (do): do, nguyên do", meaning: "Lý do" },
  { kanji: "島", hiragana: "しま", hanViet: "ĐẢO", kanjiMeaning: "島 (đảo): hòn đảo", meaning: "Hòn đảo", id: "島|しま|kanji4" },
  { kanji: "記念", hiragana: "きねん", hanViet: "KÝ NIỆM", kanjiMeaning: "記 (ký): ghi chép · 念 (niệm): ý nghĩ, ghi nhớ", meaning: "Kỷ niệm" },
  { kanji: "一般的", hiragana: "いっぱんてき", hanViet: "NHẤT BAN ĐÍCH", kanjiMeaning: "一 (nhất): một · 般 (ban): loại, dạng · 的 (đích): mục tiêu, thuộc về", meaning: "Phổ biến" },
  { kanji: "必ず", hiragana: "かならず", hanViet: "TẤT", kanjiMeaning: "必 (tất): nhất định, tất yếu", meaning: "Nhất định, chắc chắn" },
  { kanji: "現れます", hiragana: "あらわれます", hanViet: "HIỆN", kanjiMeaning: "現 (hiện): hiện ra, đang có", meaning: "Xuất hiện" },
  { kanji: "困ります", hiragana: "こまります", hanViet: "KHỐN", kanjiMeaning: "困 (khốn): khó khăn, khốn khó", meaning: "Vất vả, khó khăn" },
  { kanji: "期待", hiragana: "きたい", hanViet: "KỲ ĐÃI", kanjiMeaning: "期 (kỳ): kỳ hạn, thời kỳ · 待 (đãi): chờ đợi", meaning: "Mong đợi" },
  { kanji: "頭痛", hiragana: "ずつう", hanViet: "ĐẦU THỐNG", kanjiMeaning: "頭 (đầu): đầu · 痛 (thống): đau, đau đớn", meaning: "Đau đầu" },
  { kanji: "葉", hiragana: "は", hanViet: "DIỆP", kanjiMeaning: "葉 (diệp): lá cây", meaning: "Lá cây" },
  { kanji: "預けます", hiragana: "あずけます", hanViet: "DỰ", kanjiMeaning: "預 (dự): gửi giữ, dự trước", meaning: "Gửi" },
  { kanji: "経由", hiragana: "けいゆ", hanViet: "KINH DO", kanjiMeaning: "経 (kinh): trải qua, đi qua · 由 (do): do, nguyên do", meaning: "Trung chuyển qua" },
  { kanji: "飛びます", hiragana: "とびます", hanViet: "PHI", kanjiMeaning: "飛 (phi): bay", meaning: "Bay" },
  { kanji: "坂道", hiragana: "さかみち", hanViet: "PHẢN ĐẠO", kanjiMeaning: "坂 (phản): dốc, sườn dốc · 道 (đạo): đường, lối", meaning: "Đường dốc" },
  { kanji: "違います", hiragana: "ちがいます", hanViet: "VI", kanjiMeaning: "違 (vi): khác, sai lệch", meaning: "Khác" },
  { kanji: "関係", hiragana: "かんけい", hanViet: "QUAN HỆ", kanjiMeaning: "関 (quan): cửa ải, liên quan · 係 (hệ): liên hệ, gắn kết", meaning: "Mối quan hệ" },
  { kanji: "教師", hiragana: "きょうし", hanViet: "GIÁO SƯ", kanjiMeaning: "教 (giáo): dạy · 師 (sư): thầy, người có chuyên môn", meaning: "Giáo viên" },
  { kanji: "逃げる", hiragana: "にげる", hanViet: "ĐÀO", kanjiMeaning: "逃 (đào): chạy trốn", meaning: "Bỏ chạy, chạy thoát", id: "逃げる|にげる|kanji4" },
  { kanji: "焼きます", hiragana: "やきます", hanViet: "THIÊU", kanjiMeaning: "焼 (thiêu): đốt, nướng", meaning: "Nướng", id: "焼きます|やきます|kanji4" },
  { kanji: "波", hiragana: "なみ", hanViet: "BA", kanjiMeaning: "波 (ba): sóng", meaning: "Sóng" },
  { kanji: "速い", hiragana: "はやい", hanViet: "TỐC", kanjiMeaning: "速 (tốc): nhanh, tốc độ", meaning: "Nhanh về tốc độ" },
  { kanji: "腕を組みます", hiragana: "うでをくみます", hanViet: "OẢN TỔ", kanjiMeaning: "腕 (oản): cánh tay, cổ tay · 組 (tổ): ghép, nhóm lại", meaning: "Khoanh tay" },
  { kanji: "眠ります", hiragana: "ねむります", hanViet: "MIÊN", kanjiMeaning: "眠 (miên): ngủ", meaning: "Ngủ." },
  { kanji: "輸出します", hiragana: "ゆしゅつします", hanViet: "THÂU XUẤT", kanjiMeaning: "輸 (thâu): chuyên chở, vận chuyển · 出 (xuất): ra, rời đi", meaning: "Xuất khẩu." }
];

const WORDS_PER_PART = 40;
const STORAGE_KEY = "kotoba-kanji-v1";
const parts = [];
for (const word of vocabulary) {
  const lastPart = parts.at(-1);
  if (!lastPart || lastPart.length === WORDS_PER_PART || word.startsPart) parts.push([]);
  parts.at(-1).push(word);
}

// Thẻ ôn lại có mã riêng để lưu tiến trình độc lập với từ ở phần trước.
function wordKey(word) { return word.id || word.kanji + "|" + word.hiragana; }
const wordsByKey = new Map(vocabulary.map(word => [wordKey(word), word]));
const $ = id => document.getElementById(id);
let storageAvailable = true;
let recoveredStorage = false;
let isFlipped = false;

function createSession(part) {
  const order = part.map(wordKey);
  return { order, cursor: 0, currentKey: order[0], history: [], filter: "missed" };
}

// Chỉ chấp nhận dữ liệu hợp lệ; vẫn chạy được nếu localStorage bị hỏng hoặc bị chặn.
function loadState() {
  const fresh = { version: 1, activePart: 0, statuses: {}, sessions: parts.map(createSession) };
  let saved;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return fresh;
    saved = JSON.parse(raw);
    if (!saved || saved.version !== 1 || typeof saved.statuses !== "object" || !saved.statuses || !Array.isArray(saved.sessions)) {
      throw new Error("Dữ liệu lưu không hợp lệ");
    }
  } catch (error) {
    if (error instanceof SyntaxError || error.message === "Dữ liệu lưu không hợp lệ") recoveredStorage = true;
    else storageAvailable = false;
    return fresh;
  }
  for (const key of wordsByKey.keys()) {
    if (["known", "missed"].includes(saved.statuses[key])) fresh.statuses[key] = saved.statuses[key];
  }
  if (Number.isInteger(saved.activePart) && saved.activePart >= 0 && saved.activePart < parts.length) fresh.activePart = saved.activePart;
  fresh.sessions = parts.map((part, index) => {
    const session = createSession(part);
    const old = saved.sessions[index];
    if (!old || typeof old !== "object") return session;
    // Bổ sung các từ mới, bỏ từ đã xóa, không giữ bản sao trùng lặp.
    const keys = new Set(session.order);
    const order = Array.isArray(old.order) ? [...new Set(old.order.filter(key => keys.has(key)))] : [];
    const originalOrder = session.order.filter(key => order.includes(key));
    // Chèn thẻ mới theo thứ tự nguồn nếu phần học chưa được xáo trộn.
    if (order.some((key, index) => key !== originalOrder[index])) {
      session.order = order.concat(session.order.filter(key => !order.includes(key)));
    }
    session.cursor = Number.isInteger(old.cursor) && old.cursor >= 0 && old.cursor < session.order.length ? old.cursor : 0;
    session.currentKey = keys.has(old.currentKey) ? old.currentKey : session.order[session.cursor];
    session.filter = old.filter === "known" ? "known" : "missed";
    if (Array.isArray(old.history)) {
      session.history = old.history.filter(item => item && keys.has(item.currentKey) && Number.isInteger(item.cursor) && item.cursor >= 0 && item.cursor < session.order.length).slice(-100).map(item => ({
        cursor: item.cursor,
        currentKey: item.currentKey
      }));
    }
    return session;
  });
  return fresh;
}

const state = loadState();
let expandedPart = state.activePart;
function currentSession() { return state.sessions[state.activePart]; }
function countKnown(part) { return part.filter(word => state.statuses[wordKey(word)] === "known").length; }
function groupLabel(filter) { return filter === "known" ? "Đã thuộc" : "Chưa thuộc"; }
function filteredOrder(session = currentSession()) {
  return session.order.filter(key => session.filter === "known"
    ? state.statuses[key] === "known"
    : state.statuses[key] !== "known");
}

// Giữ thẻ hiện tại nếu còn trong nhóm; nhóm trống không có thẻ để đánh giá.
function normalizeSession(session) {
  const order = filteredOrder(session);
  if (!order.includes(session.currentKey)) session.currentKey = order[0] || null;
  session.cursor = session.currentKey ? session.order.indexOf(session.currentKey) : 0;
  session.history = session.history.filter(item => order.includes(item.currentKey));
  return order;
}
state.sessions.forEach(normalizeSession);

function selectGroup(partIndex, filter) {
  state.activePart = partIndex;
  expandedPart = partIndex;
  const session = currentSession();
  if (session.filter !== filter) {
    session.filter = filter;
    session.history = [];
  }
  render();
  saveState();
  $("feedback").textContent = `Phần ${partIndex + 1} · ${groupLabel(filter)}: ${filteredOrder().length} từ để ôn tập.`;
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    storageAvailable = true;
  } catch {
    storageAvailable = false;
  }
  updateStorageMessage();
}

function updateStorageMessage() {
  $("storage-status").textContent = storageAvailable
    ? "Tiến trình lưu trên trình duyệt này"
    : "Không thể lưu tiến trình. Hãy cho phép lưu trữ trên trình duyệt.";
  document.body.classList.toggle("storage-unavailable", !storageAvailable);
}

// Tạo nút chọn phần từ dữ liệu, không cần sửa HTML khi thêm từ.
parts.forEach((part, index) => {
  const section = document.createElement("div");
  section.className = "part-section";
  const button = document.createElement("button");
  button.type = "button";
  button.className = "part-button";
  button.setAttribute("aria-controls", `part-groups-${index}`);
  button.innerHTML = `<span class="part-number">${String(index + 1).padStart(2, "0")}</span><span class="part-copy"><span class="part-title">Phần ${index + 1}</span><span class="part-detail"></span></span><span class="part-indicator" aria-hidden="true">›</span>`;
  button.addEventListener("click", () => {
    if (state.activePart !== index) {
      selectGroup(index, state.sessions[index].filter);
    } else {
      expandedPart = expandedPart === index ? null : index;
      renderSidebar();
    }
  });
  section.appendChild(button);
  const groups = document.createElement("div");
  groups.id = `part-groups-${index}`;
  groups.className = "part-groups";
  ["missed", "known"].forEach(filter => {
    const group = document.createElement("button");
    group.type = "button";
    group.className = "part-group";
    group.dataset.filter = filter;
    group.innerHTML = `<span>${groupLabel(filter)}</span><span class="group-count"></span>`;
    group.addEventListener("click", () => selectGroup(index, filter));
    groups.appendChild(group);
  });
  section.appendChild(groups);
  $("part-list").appendChild(section);
});

function setFlipped(value) {
  const word = wordsByKey.get(currentSession().currentKey);
  if (!word) value = false;
  const card = $("flashcard");
  if (value !== isFlipped) {
    const selection = window.getSelection();
    if (selection && !selection.isCollapsed && selection.containsNode(card, true)) selection.removeAllRanges();
  }
  isFlipped = value;
  card.classList.toggle("is-flipped", value);
  card.setAttribute("aria-pressed", String(value));
  $("card-front").setAttribute("aria-hidden", String(value));
  $("card-back").setAttribute("aria-hidden", String(!value));
  if (!word) return;
  card.setAttribute("aria-label", value
    ? `Hán-Việt: ${word.hanViet || "Chưa bổ sung"}. ${word.kanjiMeaning || ""}. ${word.hiragana}. ${word.meaning}. Lật thẻ để xem lại Kanji.`
    : `${word.kanji}. Lật thẻ để xem Hán-Việt, nghĩa từng chữ Kanji, Hiragana và nghĩa của từ.`);
  $("flip-hint").textContent = value
    ? "↻ Chạm vào thẻ hoặc nhấn Space để quay lại Kanji"
    : "↻ Chạm vào thẻ hoặc nhấn Space để xem đáp án";
}

function render() {
  const session = currentSession();
  const part = parts[state.activePart];
  const order = normalizeSession(session);
  const word = wordsByKey.get(session.currentKey);
  const empty = order.length === 0;
  $("study-cards").hidden = empty;
  $("empty-group").hidden = !empty;
  $("empty-title").textContent = session.filter === "known" ? "Chưa có từ đã thuộc" : "Bạn đã thuộc hết phần này!";
  $("empty-description").textContent = session.filter === "known"
    ? "Ôn nhóm Chưa thuộc và đánh dấu Đã thuộc để thêm từ vào đây."
    : "Chuyển sang Đã thuộc để ôn lại."
      + (state.activePart + 1 < parts.length ? " Chọn phần tiếp theo để học thêm." : "");
  $("switch-group").textContent = session.filter === "known" ? "Ôn từ chưa thuộc →" : "Ôn từ đã thuộc →";
  $("shuffle").disabled = order.length <= 1;
  $("known").disabled = empty;
  $("not-known").disabled = empty;
  // Tắt hiệu ứng khi đổi từ, tránh hiện đáp án trong lúc mặt sau đang xoay.
  $("flashcard").classList.add("no-animation");
  setFlipped(false);
  if (word) {
    $("kanji").textContent = word.kanji;
    $("kanji").classList.toggle("long-word", [...word.kanji].length >= 4);
    $("hiragana").textContent = word.hiragana;
    $("han-viet").textContent = word.hanViet || "Chưa bổ sung Hán-Việt";
    $("kanji-meaning").textContent = word.kanjiMeaning || "Chưa bổ sung nghĩa từng chữ Kanji.";
    $("meaning").textContent = word.meaning;
  }
  void $("flashcard").offsetWidth; // Yêu cầu trình duyệt áp dụng trạng thái mặt trước.
  $("flashcard").classList.remove("no-animation");

  const known = countKnown(part);
  const percent = Math.round(known / part.length * 100);
  $("counter").textContent = `${empty ? 0 : order.indexOf(session.currentKey) + 1} / ${order.length}`;
  $("known-count").textContent = `${known} / ${part.length} từ đã thuộc`;
  $("missed-count").textContent = part.length - known;
  $("review-known-count").textContent = known;
  ["missed", "known"].forEach(filter => {
    const button = $("review-" + filter);
    button.classList.toggle("active", session.filter === filter);
    button.setAttribute("aria-pressed", String(session.filter === filter));
  });
  $("progress-percent").textContent = `${percent}%`;
  $("part-progress").max = part.length;
  $("part-progress").value = known;
  $("part-label").textContent = `PHẦN ${String(state.activePart + 1).padStart(2, "0")}`;
  const start = parts.slice(0, state.activePart).reduce((total, part) => total + part.length, 1);
  $("part-range").textContent = `Từ ${String(start).padStart(2, "0")}–${start + part.length - 1}`;
  const status = state.statuses[session.currentKey];
  $("word-status").dataset.status = status || "new";
  $("word-status").textContent = status === "known" ? "✓ Đã thuộc" : status === "missed" ? "↺ Chưa thuộc" : "Từ mới · Chưa thuộc";
  $("known").setAttribute("aria-pressed", String(status === "known"));
  $("not-known").setAttribute("aria-pressed", String(status === "missed"));
  $("previous").disabled = order.length <= 1;
  $("next").disabled = order.length <= 1;

  const totalKnown = countKnown(vocabulary);
  $("unit-known").textContent = totalKnown;
  $("unit-total").textContent = ` / ${vocabulary.length} từ đã thuộc`;
  $("course-description").textContent = `${vocabulary.length} từ · ${parts.length} phần học`;
  $("unit-progress").max = vocabulary.length;
  $("unit-progress").value = totalKnown;
  renderSidebar();
  updateStorageMessage();
}

function renderSidebar() {
  const session = currentSession();
  [...$("part-list").children].forEach((section, index) => {
    const active = index === state.activePart;
    const button = section.querySelector(".part-button");
    section.classList.toggle("active", active);
    button.classList.toggle("active", active);
    button.setAttribute("aria-current", active ? "true" : "false");
    const expanded = index === expandedPart;
    button.setAttribute("aria-expanded", String(expanded));
    section.querySelector(".part-groups").hidden = !expanded;
    button.querySelector(".part-detail").textContent = `${parts[index].length} từ vựng`;
    const partKnown = countKnown(parts[index]);
    section.querySelectorAll(".part-group").forEach(group => {
      const selected = active && group.dataset.filter === session.filter;
      const count = group.dataset.filter === "known" ? partKnown : parts[index].length - partKnown;
      group.classList.toggle("active", selected);
      group.setAttribute("aria-pressed", String(selected));
      group.setAttribute("aria-label", `Phần ${index + 1} · ${groupLabel(group.dataset.filter)}: ${count} từ`);
      group.querySelector(".group-count").textContent = count;
    });
  });
}

function snapshot(session) {
  return { cursor: session.cursor, currentKey: session.currentKey };
}

// Chỉ chuyển giữa các từ thuộc nhóm đang chọn.
function nextWord() {
  const session = currentSession();
  const order = filteredOrder(session);
  if (order.length <= 1) return;
  session.history.push(snapshot(session));
  if (session.history.length > 100) session.history.shift();
  session.currentKey = order[(order.indexOf(session.currentKey) + 1) % order.length];
  render();
  saveState();
  $("feedback").textContent = `Đã chuyển sang từ tiếp theo trong nhóm ${groupLabel(session.filter)}.`;
}

function previousWord() {
  const session = currentSession();
  const order = filteredOrder(session);
  if (order.length <= 1) return;
  if (session.history.length) {
    Object.assign(session, session.history.pop());
  } else {
    session.currentKey = order[(order.indexOf(session.currentKey) - 1 + order.length) % order.length];
  }
  render();
  saveState();
  $("feedback").textContent = "Đã quay lại thẻ trước. Kết quả đánh dấu được giữ nguyên.";
}

function rateWord(status) {
  const session = currentSession();
  const word = wordsByKey.get(session.currentKey);
  if (!word) return;
  const order = filteredOrder(session);
  const currentIndex = order.indexOf(session.currentKey);
  const oldKey = session.currentKey;
  state.statuses[oldKey] = status;
  const remaining = filteredOrder(session);
  // Tìm thẻ liền sau trong nhóm cũ, kể cả khi thẻ vừa đánh giá đã chuyển nhóm.
  session.currentKey = order.slice(currentIndex + 1).concat(order.slice(0, currentIndex + 1))
    .find(key => remaining.includes(key)) || null;
  if (remaining.includes(oldKey)) session.history.push({ cursor: session.order.indexOf(oldKey), currentKey: oldKey });
  session.history = session.history.slice(-100);
  render();
  saveState();
  $("feedback").textContent = `“${word.kanji}” ${status === "known" ? "đã thuộc" : "chưa thuộc"}. `
    + (remaining.length ? `Tiếp tục ôn nhóm ${groupLabel(session.filter)}.` : `Nhóm ${groupLabel(session.filter)} hiện không còn từ nào.`);
}

// Fisher–Yates chỉ xáo trộn nhóm đang ôn, giữ nguyên thứ tự nhóm còn lại.
function shuffleWords() {
  const session = currentSession();
  const order = filteredOrder(session);
  if (order.length <= 1) return;
  const keys = new Set(order);
  for (let index = order.length - 1; index > 0; index--) {
    const random = Math.floor(Math.random() * (index + 1));
    [order[index], order[random]] = [order[random], order[index]];
  }
  let cursor = 0;
  session.order = session.order.map(key => keys.has(key) ? order[cursor++] : key);
  session.currentKey = order[0];
  session.history = [];
  render();
  saveState();
  $("feedback").textContent = `Đã xáo trộn nhóm ${groupLabel(session.filter)} của phần đang học.`;
}

function resetPart() {
  // Chỉ xóa dữ liệu của phần đang chọn, không dùng localStorage.clear().
  if (!window.confirm(`Học lại phần ${state.activePart + 1} từ đầu? Kết quả của phần này sẽ được đặt lại; các phần khác được giữ nguyên.`)) return;
  parts[state.activePart].forEach(word => delete state.statuses[wordKey(word)]);
  state.sessions[state.activePart] = createSession(parts[state.activePart]);
  render();
  saveState();
  $("feedback").textContent = "Bắt đầu lại phần này từ thẻ đầu tiên. Chúc bạn học vui!";
}

const flashcard = $("flashcard");
let selectionAtPress = null;
flashcard.addEventListener("pointerdown", () => {
  const selection = window.getSelection();
  selectionAtPress = selection && !selection.isCollapsed ? selection.getRangeAt(0) : null;
});
flashcard.addEventListener("click", event => {
  const selection = window.getSelection();
  // Nếu thao tác vừa tạo vùng chọn trên thẻ, giữ nguyên mặt đang đọc.
  if (event.detail > 0 && selection && !selection.isCollapsed &&
      selection.getRangeAt(0) !== selectionAtPress && selection.containsNode(flashcard, true)) return;
  setFlipped(!isFlipped);
});
$("previous").addEventListener("click", previousWord);
$("next").addEventListener("click", () => nextWord());
$("shuffle").addEventListener("click", shuffleWords);
$("known").addEventListener("click", () => rateWord("known"));
$("not-known").addEventListener("click", () => rateWord("missed"));
$("reset").addEventListener("click", resetPart);
$("review-missed").addEventListener("click", () => selectGroup(state.activePart, "missed"));
$("review-known").addEventListener("click", () => selectGroup(state.activePart, "known"));
$("switch-group").addEventListener("click", () => selectGroup(state.activePart, currentSession().filter === "known" ? "missed" : "known"));

document.addEventListener("keydown", event => {
  if (event.repeat || event.altKey || event.ctrlKey || event.metaKey) return;
  // Không cản nhập liệu nếu sau này bổ sung ô tìm kiếm hay form.
  if (event.target instanceof Element && event.target.closest("input, textarea, select, [contenteditable='true']")) return;
  if (event.code === "Space" || event.key === " " || (event.key === "Enter" && event.target === flashcard)) {
    // Để Space kích hoạt nút đang được focus.
    if (event.target instanceof Element && event.target.closest("button")) return;
    event.preventDefault();
    setFlipped(!isFlipped);
  } else if (event.key === "ArrowLeft") {
    event.preventDefault(); previousWord();
  } else if (event.key === "ArrowRight") {
    event.preventDefault(); nextWord();
  }
});

render();
$("feedback").textContent = `Phần ${state.activePart + 1} · ${groupLabel(currentSession().filter)}: ${filteredOrder().length} từ để ôn tập.`;
if (recoveredStorage) $("feedback").textContent = "Dữ liệu lưu trước đó bị hỏng. Website đã khởi tạo lại tiến trình để bạn tiếp tục học.";
