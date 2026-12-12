// Đọc hiểu cho Bài 1–11 — 3 bài đọc per lesson, written for this
// review site so that together the 3 readings use every grammar
// pattern of the lesson, together with as much of the lesson's
// vocabulary and verbs as fits. Each reading carries practice
// questions with an answer key and a Vietnamese explanation.
// `grammarTitles` are the lesson's grammar entry titles (see
// REVIEW_DATA.grammar); `vocabIds` / `verbIds` list the lesson
// words and verbs that actually appear in the paragraphs,
// computed against REVIEW_DATA at build time (conjugation-aware)
// by tools/gen_readings.py from tools/readings/b*.json.
// Audio: no pre-recorded clips — the page reads the text aloud
// with the device Japanese voices (the repo's voice picking).

export interface ReadingParagraph { jp: string; vi: string }

export interface ReadingQuestion {
  qJp: string;
  qVi: string;
  options: { jp: string; vi: string }[];
  answer: number;
  explain: string;
}

export interface LessonReading {
  id: string;
  lesson: number;
  titleJp: string;
  titleVi: string;
  intro: string;
  paragraphs: ReadingParagraph[];
  questions: ReadingQuestion[];
  grammarTitles: string[];
  vocabIds: string[];
  verbIds: string[];
}

export const READINGS: LessonReading[] = [
  {
    id: "r1-1", lesson: 1,
    titleJp: "私の自己紹介", titleVi: "Bài tự giới thiệu của tôi",
    intro: "Đoạn văn tự giới thiệu của một du học sinh mới đến Nhật: tên, quê quán, tuổi, trường học và sở thích.",
    grammarTitles: ["Câu danh từ: N は N です", "は và が", "Từ để hỏi", "Trợ từ cuối câu: か · ね · よ"],
    vocabIds: ["w1", "w2", "w46", "w47", "w49", "w54", "w67", "w76", "w80", "w81", "w89", "w106", "w108", "w109", "w110", "w135", "w137", "w278", "w436", "w437", "w438", "w439", "w440", "w441", "w442"],
    verbIds: ["v1"],
    paragraphs: [
      { jp: "はじめまして。私はリンです。ベトナム人です。ベトナムから来ました。20歳です。私の誕生日は5月12日です。どうぞよろしくお願いします。", vi: "Rất vui được gặp mọi người. Tôi là Linh. Tôi là người Việt Nam. Tôi đến từ Việt Nam. Tôi 20 tuổi. Sinh nhật của tôi là ngày 12 tháng 5. Rất mong được mọi người giúp đỡ." },
      { jp: "私は日本語学校の学生です。仕事は学生です。先生は日本人です。先生の名前は山田先生です。山田先生は日本語の教師です。", vi: "Tôi là sinh viên của trường tiếng Nhật. Công việc của tôi là sinh viên. Thầy giáo là người Nhật. Tên của thầy là thầy Yamada. Thầy Yamada là giáo viên tiếng Nhật." },
      { jp: "私の趣味は料理と音楽です。映画も好きです。スポーツはサッカーやテニスです。読書も好きです。日本語の勉強は大変ですが、楽しいです。皆さん、これからよろしくお願いしますね。", vi: "Sở thích của tôi là nấu ăn và âm nhạc. Tôi cũng thích phim. Thể thao là bóng đá, quần vợt này nọ. Tôi cũng thích đọc sách. Việc học tiếng Nhật vất vả nhưng vui. Mọi người, từ nay mong được giúp đỡ nhé." },
    ],
    questions: [
      { qJp: "リンさんは何人ですか。", qVi: "Bạn Linh là người nước nào?", options: [{ jp: "ベトナム人です", vi: "Người Việt Nam" }, { jp: "日本人です", vi: "Người Nhật" }, { jp: "韓国人です", vi: "Người Hàn Quốc" }, { jp: "アメリカ人です", vi: "Người Mỹ" }], answer: 0, explain: "Đoạn 1 nói rõ: リンさんはベトナム人で、ベトナムから来ました。" },
      { qJp: "リンさんの誕生日はいつですか。", qVi: "Sinh nhật của bạn Linh là khi nào?", options: [{ jp: "5月20日です", vi: "Ngày 20 tháng 5" }, { jp: "5月12日です", vi: "Ngày 12 tháng 5" }, { jp: "12月5日です", vi: "Ngày 5 tháng 12" }, { jp: "20歳です", vi: "20 tuổi" }], answer: 1, explain: "Đoạn 1: 私の誕生日は5月12日です. Còn 20歳 là tuổi, không phải sinh nhật." },
      { qJp: "山田先生は何の教師ですか。", qVi: "Thầy Yamada là giáo viên môn gì?", options: [{ jp: "英語の教師です", vi: "Giáo viên tiếng Anh" }, { jp: "スポーツの教師です", vi: "Giáo viên thể thao" }, { jp: "日本語の教師です", vi: "Giáo viên tiếng Nhật" }, { jp: "音楽の教師です", vi: "Giáo viên âm nhạc" }], answer: 2, explain: "Đoạn 2: 山田先生は日本語の教師です." },
      { qJp: "リンさんの趣味は何ですか。", qVi: "Sở thích của bạn Linh là gì?", options: [{ jp: "旅行と水泳です", vi: "Du lịch và bơi lội" }, { jp: "料理と音楽です", vi: "Nấu ăn và âm nhạc" }, { jp: "仕事と勉強です", vi: "Công việc và học tập" }, { jp: "サッカーだけです", vi: "Chỉ bóng đá" }], answer: 1, explain: "Đoạn 3 mở đầu: 私の趣味は料理と音楽です. Mẫu N は N です dùng để giới thiệu thông tin như thế này." },
    ],
  },
  {
    id: "r1-2", lesson: 1,
    titleJp: "私のクラス", titleVi: "Lớp học của tôi",
    intro: "Đoạn văn giới thiệu các bạn trong lớp tiếng Nhật: mỗi người đến từ một nước, làm một nghề khác nhau.",
    grammarTitles: ["Câu danh từ: N は N です", "と · も · や · の", "Từ để hỏi", "Bảng so sánh nhanh: 3 loại từ ở 4 dạng"],
    vocabIds: ["w8", "w12", "w46", "w49", "w67", "w68", "w69", "w70", "w71", "w72", "w73", "w74", "w77", "w78", "w80", "w88", "w89", "w108", "w109", "w111", "w112", "w436", "w438", "w439", "w441", "w443"],
    verbIds: ["v1"],
    paragraphs: [
      { jp: "私のクラスは日本語学校のクラスです。学生は10人です。学生はみんな外国人です。中国人と韓国人とタイ人がいます。ドイツ人やフランス人もいます。イタリア人とロシア人もいます。", vi: "Lớp của tôi là lớp của trường tiếng Nhật. Sinh viên có 10 người. Sinh viên đều là người nước ngoài. Có người Trung Quốc, người Hàn Quốc và người Thái. Cũng có người Đức, người Pháp này nọ. Cũng có người Ý và người Nga." },
      { jp: "ケンさんはアメリカ人です。ケンさんも学生です。エマさんはオーストラリア人です。エマさんは会社員です。ミンさんは韓国人です。ミンさんは大学の学生です。先生は日本人です。", vi: "Bạn Ken là người Mỹ. Bạn Ken cũng là sinh viên. Bạn Emma là người Úc. Bạn Emma là nhân viên công ty. Bạn Min là người Hàn Quốc. Bạn Min là sinh viên đại học. Thầy giáo là người Nhật." },
      { jp: "皆さんの趣味はいろいろです。ケンさんの趣味はスポーツです。エマさんの趣味は旅行と読書です。ミンさんの趣味は音楽です。私の趣味も音楽です。同じですね。", vi: "Sở thích của mọi người rất đa dạng. Sở thích của bạn Ken là thể thao. Sở thích của bạn Emma là du lịch và đọc sách. Sở thích của bạn Min là âm nhạc. Sở thích của tôi cũng là âm nhạc. Giống nhau nhỉ." },
    ],
    questions: [
      { qJp: "クラスに学生は何人いますか。", qVi: "Lớp có bao nhiêu sinh viên?", options: [{ jp: "5人です", vi: "5 người" }, { jp: "20人です", vi: "20 người" }, { jp: "10人です", vi: "10 người" }, { jp: "12人です", vi: "12 người" }], answer: 2, explain: "Đoạn 1: 学生は10人です." },
      { qJp: "エマさんは何人ですか。", qVi: "Bạn Emma là người nước nào?", options: [{ jp: "オーストラリア人です", vi: "Người Úc" }, { jp: "アメリカ人です", vi: "Người Mỹ" }, { jp: "スイス人です", vi: "Người Thụy Sĩ" }, { jp: "インド人です", vi: "Người Ấn Độ" }], answer: 0, explain: "Đoạn 2: エマさんはオーストラリア人です. Tên nước + 人 = người nước đó." },
      { qJp: "「ケンさん（　）学生です」に入る言葉はどれですか。", qVi: "Từ nào điền vào câu “Bạn Ken ( ) cũng là sinh viên”?", options: [{ jp: "は", vi: "trợ từ は (chủ đề)" }, { jp: "も", vi: "trợ từ も (cũng)" }, { jp: "の", vi: "trợ từ の (của)" }, { jp: "か", vi: "trợ từ か (hỏi)" }], answer: 1, explain: "Vì người trước cũng là sinh viên nên dùng も với nghĩa “cũng”: ケンさんも学生です." },
      { qJp: "趣味がリンさんと同じ人は誰ですか。", qVi: "Người có cùng sở thích với bạn Linh là ai?", options: [{ jp: "ケンさんです", vi: "Bạn Ken" }, { jp: "エマさんです", vi: "Bạn Emma" }, { jp: "先生です", vi: "Thầy giáo" }, { jp: "ミンさんです", vi: "Bạn Min" }], answer: 3, explain: "Đoạn 3: sở thích của Min là 音楽, và 私の趣味も音楽です — giống nhau." },
    ],
  },
  {
    id: "r1-3", lesson: 1,
    titleJp: "友達の紹介", titleVi: "Giới thiệu một người bạn",
    intro: "Một đoạn giới thiệu ngắn về người bạn cùng lớp, kèm các thông tin về tuổi, sinh nhật và giá cả đồ vật — ôn lại số đếm và từ để hỏi của Bài 1.",
    grammarTitles: ["Giờ, ngày, giá và số đếm", "Trợ từ cuối câu: か · ね · よ", "は và が", "Từ để hỏi"],
    vocabIds: ["w8", "w10", "w12", "w46", "w47", "w49", "w54", "w55", "w65", "w67", "w68", "w80", "w81", "w82", "w87", "w88", "w106", "w107", "w108", "w135", "w137", "w659"],
    verbIds: ["v1"],
    paragraphs: [
      { jp: "あの人は私の友達です。名前はケンさんです。ケンさんは何歳ですか。ケンさんは20歳です。私も20歳です。同じですね。ケンさんの誕生日は5月20日です。", vi: "Người kia là bạn của tôi. Tên là bạn Ken. Bạn Ken bao nhiêu tuổi? Bạn Ken 20 tuổi. Tôi cũng 20 tuổi. Giống nhau nhỉ. Sinh nhật của bạn Ken là ngày 20 tháng 5." },
      { jp: "ケンさんは高校の学生ではありません。大学の学生です。お仕事は何ですかと聞きました。ケンさんは「学生です」と言いました。ケンさんの国はアメリカです。ケンさんは英語と日本語が上手です。", vi: "Bạn Ken không phải là học sinh cấp 3. Bạn ấy là sinh viên đại học. Tôi hỏi “Công việc của bạn là gì?”. Bạn Ken nói “Tôi là sinh viên”. Nước của bạn Ken là Mỹ. Bạn Ken giỏi tiếng Anh và tiếng Nhật." },
      { jp: "ケンさんの辞書は新しいです。その辞書はいくらですか。3,000円です。私の辞書も3,000円です。高いですね。でも、いい辞書ですよ。", vi: "Từ điển của bạn Ken thì mới. Cuốn từ điển đó bao nhiêu tiền? 3.000 yên. Từ điển của tôi cũng 3.000 yên. Đắt nhỉ. Nhưng là từ điển tốt đấy." },
    ],
    questions: [
      { qJp: "ケンさんは高校の学生ですか。", qVi: "Bạn Ken có phải học sinh cấp 3 không?", options: [{ jp: "はい、高校の学生です", vi: "Vâng, là học sinh cấp 3" }, { jp: "いいえ、大学の学生です", vi: "Không, là sinh viên đại học" }, { jp: "いいえ、会社員です", vi: "Không, là nhân viên công ty" }, { jp: "はい、教師です", vi: "Vâng, là giáo viên" }], answer: 1, explain: "Đoạn 2 phủ định rõ: 高校の学生ではありません。大学の学生です. Đây là dạng phủ định của câu danh từ." },
      { qJp: "ケンさんの辞書はいくらですか。", qVi: "Từ điển của bạn Ken bao nhiêu tiền?", options: [{ jp: "300円です", vi: "300 yên" }, { jp: "3,000円です", vi: "3.000 yên" }, { jp: "30,000円です", vi: "30.000 yên" }, { jp: "5,200円です", vi: "5.200 yên" }], answer: 1, explain: "Đoạn 3: その辞書はいくらですか。3,000円です. Hỏi giá dùng いくらですか." },
      { qJp: "ケンさんが上手な言葉は何ですか。", qVi: "Bạn Ken giỏi những ngôn ngữ nào?", options: [{ jp: "英語と日本語です", vi: "Tiếng Anh và tiếng Nhật" }, { jp: "ベトナム語と中国語です", vi: "Tiếng Việt và tiếng Trung" }, { jp: "フランス語とドイツ語です", vi: "Tiếng Pháp và tiếng Đức" }, { jp: "日本語だけです", vi: "Chỉ tiếng Nhật" }], answer: 0, explain: "Đoạn 2: 英語と日本語が上手です. Chủ thể của tính từ/năng lực thường đi với が." },
      { qJp: "「おいくつ」は何を聞く言葉ですか。", qVi: "Từ おいくつ dùng để hỏi điều gì?", options: [{ jp: "名前", vi: "Tên" }, { jp: "国", vi: "Đất nước" }, { jp: "年齢", vi: "Tuổi (cách nói lịch sự của 何歳)" }, { jp: "値段", vi: "Giá tiền" }], answer: 2, explain: "おいくつ là cách hỏi tuổi lịch sự, tương đương 何歳ですか — đều thuộc nhóm từ để hỏi của Bài 1." },
    ],
  },
  {
    id: "r2-1", lesson: 2,
    titleJp: "デパートの案内", titleVi: "Hướng dẫn trong trung tâm thương mại",
    intro: "Đoạn văn mô tả các tầng của một trung tâm thương mại: mỗi tầng bán gì, quầy thông tin và nhà vệ sinh ở đâu.",
    grammarTitles: ["こ・そ・あ・ど", "Giờ, ngày, giá và số đếm", "と · も · や · の"],
    vocabIds: ["w154", "w155", "w168", "w171", "w172", "w173", "w187", "w190", "w191", "w200", "w201", "w280", "w285", "w287", "w290", "w291", "w295", "w358", "w363", "w365", "w366", "w367", "w368", "w377", "w378", "w379"],
    verbIds: [],
    paragraphs: [
      { jp: "このデパートは大きいデパートです。1階は食料品の階です。野菜と果物と魚と肉があります。卵やパンや牛乳もあります。2階は服の階です。Tシャツとズボンと靴があります。", vi: "Trung tâm thương mại này là một trung tâm thương mại lớn. Tầng 1 là tầng thực phẩm. Có rau, hoa quả, cá và thịt. Cũng có trứng, bánh mì, sữa này nọ. Tầng 2 là tầng quần áo. Có áo phông, quần dài và giày." },
      { jp: "3階はかばんと時計とカメラの階です。そのかばんは5,800円です。あのかばんは7,500円です。この時計は10,000円です。財布やペンや消しゴムも3階です。", vi: "Tầng 3 là tầng túi xách, đồng hồ và máy ảnh. Cái túi đó 5.800 yên. Cái túi kia 7.500 yên. Cái đồng hồ này 10.000 yên. Ví, bút, tẩy này nọ cũng ở tầng 3." },
      { jp: "インフォメーションは1階です。トイレはあちらです。レジの隣です。エスカレーターはあそこです。エレベーターもあそこです。地下はレストランと喫茶店と食堂の階です。", vi: "Quầy thông tin ở tầng 1. Nhà vệ sinh ở đằng kia. Bên cạnh quầy thu ngân. Thang cuốn ở đằng kia. Thang máy cũng ở đằng kia. Tầng hầm là tầng có nhà hàng, quán cà phê và quán ăn." },
    ],
    questions: [
      { qJp: "かばんは何階ですか。", qVi: "Túi xách ở tầng mấy?", options: [{ jp: "1階です", vi: "Tầng 1" }, { jp: "2階です", vi: "Tầng 2" }, { jp: "3階です", vi: "Tầng 3" }, { jp: "地下です", vi: "Tầng hầm" }], answer: 2, explain: "Đoạn 2: 3階はかばんと時計とカメラの階です." },
      { qJp: "この時計はいくらですか。", qVi: "Cái đồng hồ này bao nhiêu tiền?", options: [{ jp: "5,800円です", vi: "5.800 yên" }, { jp: "7,500円です", vi: "7.500 yên" }, { jp: "10,000円です", vi: "10.000 yên" }, { jp: "1,000円です", vi: "1.000 yên" }], answer: 2, explain: "Đoạn 2: この時計は10,000円です. この chỉ vật ở gần người nói." },
      { qJp: "トイレはどこですか。", qVi: "Nhà vệ sinh ở đâu?", options: [{ jp: "エスカレーターの隣です", vi: "Bên cạnh thang cuốn" }, { jp: "レジの隣です", vi: "Bên cạnh quầy thu ngân" }, { jp: "地下です", vi: "Ở tầng hầm" }, { jp: "2階です", vi: "Ở tầng 2" }], answer: 1, explain: "Đoạn 3: トイレはあちらです。レジの隣です." },
      { qJp: "1階に何がありますか。", qVi: "Ở tầng 1 có những gì?", options: [{ jp: "かばんと時計です", vi: "Túi xách và đồng hồ" }, { jp: "服と靴です", vi: "Quần áo và giày" }, { jp: "野菜と果物と魚と肉です", vi: "Rau, hoa quả, cá và thịt" }, { jp: "レストランと喫茶店です", vi: "Nhà hàng và quán cà phê" }], answer: 2, explain: "Đoạn 1 liệt kê thực phẩm ở tầng 1 bằng trợ từ と để nối danh từ." },
    ],
  },
  {
    id: "r2-2", lesson: 2,
    titleJp: "レストランで食事", titleVi: "Bữa ăn ở nhà hàng",
    intro: "Đoạn văn kể về một bữa ăn ở nhà hàng: xem thực đơn, gọi món và tính tiền.",
    grammarTitles: ["Mua sắm, gọi món: いくら · を ください · に します", "こ・そ・あ・ど", "と · も · や · の"],
    vocabIds: ["w13", "w14", "w16", "w17", "w113", "w155", "w156", "w165", "w190", "w278", "w280", "w281", "w282", "w284", "w286", "w288", "w290", "w291", "w295", "w296", "w317", "w318", "w327"],
    verbIds: ["v2"],
    paragraphs: [
      { jp: "今日は友達とレストランで食事です。店員さんは「いらっしゃいませ。こちらへどうぞ」と言いました。私たちはメニューを見ました。このレストランのおすすめはとんかつとハンバーグです。", vi: "Hôm nay tôi ăn ở nhà hàng với bạn. Anh nhân viên nói “Xin kính chào quý khách. Xin mời đi lối này”. Chúng tôi xem thực đơn. Món gợi ý của nhà hàng này là tonkatsu và thịt băm viên." },
      { jp: "私はとんかつにしました。ご飯とスープもお願いしました。友達はカレーにしました。飲み物は水とジュースをくださいと言いました。それから、イチゴのケーキも2つくださいと言いました。", vi: "Tôi chọn tonkatsu. Tôi cũng gọi thêm cơm và súp. Bạn tôi chọn cà-ri. Đồ uống, chúng tôi nói “Cho tôi nước và nước hoa quả”. Sau đó, chúng tôi cũng nói “Cho tôi 2 cái bánh dâu tây nữa”." },
      { jp: "全部でいくらですか。店員さんは「2,150円です」と言いました。料理はとてもおいしかったです。魚も肉も野菜も新鮮でした。どうもありがとうございます。", vi: "Tổng cộng bao nhiêu tiền? Anh nhân viên nói “2.150 yên ạ”. Món ăn rất ngon. Cá, thịt và rau đều tươi. Cảm ơn rất nhiều." },
    ],
    questions: [
      { qJp: "リンさんは何にしましたか。", qVi: "Bạn Linh đã chọn món gì?", options: [{ jp: "カレーにしました", vi: "Chọn cà-ri" }, { jp: "とんかつにしました", vi: "Chọn tonkatsu" }, { jp: "ハンバーグにしました", vi: "Chọn thịt băm viên" }, { jp: "ケーキにしました", vi: "Chọn bánh ngọt" }], answer: 1, explain: "Đoạn 2: 私はとんかつにしました. Mẫu 〜にします dùng khi quyết định chọn một món." },
      { qJp: "ケーキをいくつ注文しましたか。", qVi: "Họ đã gọi mấy cái bánh?", options: [{ jp: "1つです", vi: "1 cái" }, { jp: "3つです", vi: "3 cái" }, { jp: "2つです", vi: "2 cái" }, { jp: "5つです", vi: "5 cái" }], answer: 2, explain: "Đoạn 2: イチゴのケーキも2つください. Số lượng vật nói chung đếm bằng 〜つ." },
      { qJp: "全部でいくらでしたか。", qVi: "Tổng cộng hết bao nhiêu tiền?", options: [{ jp: "2,150円でした", vi: "2.150 yên" }, { jp: "1,240円でした", vi: "1.240 yên" }, { jp: "5,800円でした", vi: "5.800 yên" }, { jp: "450円でした", vi: "450 yên" }], answer: 0, explain: "Đoạn 3: 全部で2,150円です." },
      { qJp: "注文する時、何と言いますか。", qVi: "Khi gọi món, ta nói câu nào?", options: [{ jp: "いらっしゃいませ", vi: "Xin kính chào quý khách (lời của nhân viên)" }, { jp: "注文をお願いします", vi: "Cho tôi gọi món" }, { jp: "少々お待ちください", vi: "Xin đợi một chút (lời của nhân viên)" }, { jp: "こちらへどうぞ", vi: "Mời đi lối này (lời của nhân viên)" }], answer: 1, explain: "注文をお願いします là câu khách nói khi muốn gọi món; ba câu còn lại đều là lời của 店員." },
    ],
  },
  {
    id: "r2-3", lesson: 2,
    titleJp: "スーパーで買い物", titleVi: "Mua sắm ở siêu thị",
    intro: "Nhật ký một buổi đi siêu thị: mua nguyên liệu cho bữa tối và ghé các cửa hàng xung quanh.",
    grammarTitles: ["Mua sắm, gọi món: いくら · を ください · に します", "Giờ, ngày, giá và số đếm", "こ・そ・あ・ど", "と · も · や · の"],
    vocabIds: ["w154", "w155", "w171", "w173", "w187", "w188", "w189", "w191", "w193", "w195", "w281", "w283", "w285", "w287", "w288", "w290", "w291", "w292", "w293", "w294", "w297", "w319", "w320", "w321", "w322", "w323", "w359", "w360", "w617"],
    verbIds: [],
    paragraphs: [
      { jp: "今日はスーパーへ買い物に行きました。晩ご飯の材料を買いました。卵と米とパンを買いました。魚と牛肉も買いました。鶏肉と豚肉も見ました。リンゴを3つ買いました。", vi: "Hôm nay tôi đi mua sắm ở siêu thị. Tôi mua nguyên liệu cho bữa tối. Tôi mua trứng, gạo và bánh mì. Tôi cũng mua cá và thịt bò. Tôi cũng xem thịt gà và thịt lợn. Tôi mua 3 quả táo." },
      { jp: "お茶と紅茶は2階でした。ビールとワインは地下1階でした。私はコーヒーを買いました。紅茶も買いました。全部で1,240円でした。100円ショップでトイレットペーパーと携帯電話のケースも買いました。", vi: "Trà xanh và hồng trà ở tầng 2. Bia và rượu vang ở tầng hầm 1. Tôi mua cà phê. Tôi cũng mua hồng trà. Tổng cộng là 1.240 yên. Ở cửa hàng 100 yên, tôi cũng mua giấy vệ sinh và ốp điện thoại." },
      { jp: "スーパーの隣は本屋と喫茶店と食堂です。あの本屋は父の店です。その喫茶店のコーヒーはおいしいです。帰りにカフェでケーキを食べました。このケーキは450円でした。", vi: "Bên cạnh siêu thị là hiệu sách, quán cà phê và quán ăn. Hiệu sách kia là cửa hàng của bố tôi. Cà phê của quán cà phê đó ngon. Trên đường về, tôi ăn bánh ở quán cà phê. Cái bánh này là 450 yên." },
    ],
    questions: [
      { qJp: "リンゴをいくつ買いましたか。", qVi: "Bạn ấy đã mua mấy quả táo?", options: [{ jp: "2つです", vi: "2 quả" }, { jp: "3つです", vi: "3 quả" }, { jp: "10つです", vi: "10 quả" }, { jp: "1つです", vi: "1 quả" }], answer: 1, explain: "Đoạn 1: リンゴを3つ買いました." },
      { qJp: "ビールとワインはどこでしたか。", qVi: "Bia và rượu vang ở đâu?", options: [{ jp: "2階でした", vi: "Ở tầng 2" }, { jp: "1階でした", vi: "Ở tầng 1" }, { jp: "地下1階でした", vi: "Ở tầng hầm 1" }, { jp: "本屋でした", vi: "Ở hiệu sách" }], answer: 2, explain: "Đoạn 2: ビールとワインは地下1階でした. Còn お茶と紅茶 mới ở tầng 2." },
      { qJp: "あの本屋は誰の店ですか。", qVi: "Hiệu sách kia là cửa hàng của ai?", options: [{ jp: "友達の店です", vi: "Của bạn" }, { jp: "父の店です", vi: "Của bố" }, { jp: "店員さんの店です", vi: "Của nhân viên" }, { jp: "私の店です", vi: "Của tôi" }], answer: 1, explain: "Đoạn 3: あの本屋は父の店です. あの dùng cho vật ở xa cả hai người." },
      { qJp: "全部でいくらでしたか（スーパーで）。", qVi: "Ở siêu thị, tổng cộng hết bao nhiêu?", options: [{ jp: "450円でした", vi: "450 yên (đó là giá bánh ở quán cà phê)" }, { jp: "100円でした", vi: "100 yên" }, { jp: "2,150円でした", vi: "2.150 yên" }, { jp: "1,240円でした", vi: "1.240 yên" }], answer: 3, explain: "Đoạn 2: 全部で1,240円でした. 450円 là giá ケーキ ở đoạn 3, không phải tổng tiền siêu thị." },
    ],
  },
  {
    id: "r3-1", lesson: 3,
    titleJp: "私の一日", titleVi: "Một ngày của tôi",
    intro: "Đoạn văn kể lịch sinh hoạt hằng ngày của một du học sinh: học ở trường, làm thêm ở cửa hàng tiện lợi và sinh hoạt buổi tối.",
    grammarTitles: ["Động từ thể ます: 4 dạng", "を — đối tượng của động từ", "に — thời điểm, đích đến, nơi tồn tại, người nhận", "で — nơi diễn ra hành động, phương tiện, dụng cụ", "へ · から · まで"],
    vocabIds: ["w90", "w114", "w119", "w120", "w121", "w127", "w138", "w140", "w177", "w181", "w196", "w214", "w300", "w324", "w328", "w329", "w330", "w331", "w335", "w370", "w497", "w499", "w516", "w517", "w518", "w519", "w533", "w534", "w535", "w549", "w569", "w570"],
    verbIds: ["v3", "v5", "v6", "v7", "v9", "v11", "v12", "v14", "v15", "v16"],
    paragraphs: [
      { jp: "私は毎朝6時半に起きます。朝ご飯を食べます。パンとチーズを食べます。牛乳も飲みます。それから、バスで学校へ行きます。授業は午前9時から午後3時までです。", vi: "Tôi thức dậy lúc 6 giờ rưỡi mỗi sáng. Tôi ăn sáng. Tôi ăn bánh mì và phô mai. Tôi cũng uống sữa. Sau đó, tôi đi xe buýt đến trường. Giờ học từ 9 giờ sáng đến 3 giờ chiều." },
      { jp: "昼ご飯は学校の食堂で食べます。時々お弁当を買います。午後は図書館で勉強します。新聞や本を読みます。宿題もします。", vi: "Bữa trưa tôi ăn ở nhà ăn của trường. Thỉnh thoảng tôi mua cơm hộp. Buổi chiều tôi học ở thư viện. Tôi đọc báo và sách. Tôi cũng làm bài tập." },
      { jp: "夜はコンビニでアルバイトをします。週に3回働きます。7時から10時までです。10時半に家へ帰ります。晩ご飯を食べて、テレビを見て、11時半に寝ます。", vi: "Buổi tối tôi làm thêm ở cửa hàng tiện lợi. Mỗi tuần tôi làm 3 lần. Từ 7 giờ đến 10 giờ. 10 giờ rưỡi tôi về nhà. Ăn tối, xem ti-vi, rồi 11 giờ rưỡi đi ngủ." },
    ],
    questions: [
      { qJp: "毎朝何時に起きますか。", qVi: "Mỗi sáng bạn ấy dậy lúc mấy giờ?", options: [{ jp: "6時です", vi: "6 giờ" }, { jp: "6時半です", vi: "6 giờ rưỡi" }, { jp: "9時です", vi: "9 giờ" }, { jp: "7時です", vi: "7 giờ" }], answer: 1, explain: "Đoạn 1: 毎朝6時半に起きます. Thời điểm cụ thể đi với trợ từ に." },
      { qJp: "学校へは何で行きますか。", qVi: "Bạn ấy đi đến trường bằng gì?", options: [{ jp: "電車です", vi: "Tàu điện" }, { jp: "自転車です", vi: "Xe đạp" }, { jp: "バスです", vi: "Xe buýt" }, { jp: "歩いてです", vi: "Đi bộ" }], answer: 2, explain: "Đoạn 1: バスで学校へ行きます. Phương tiện đi lại dùng trợ từ で." },
      { qJp: "アルバイトは週に何回ですか。", qVi: "Việc làm thêm mấy lần một tuần?", options: [{ jp: "週に2回です", vi: "2 lần/tuần" }, { jp: "週に3回です", vi: "3 lần/tuần" }, { jp: "週に5回です", vi: "5 lần/tuần" }, { jp: "毎晩です", vi: "Mỗi tối" }], answer: 1, explain: "Đoạn 3: 週に3回働きます. Mẫu tần suất 〜に〜回." },
      { qJp: "午後はどこで勉強しますか。", qVi: "Buổi chiều bạn ấy học ở đâu?", options: [{ jp: "食堂で勉強します", vi: "Học ở nhà ăn" }, { jp: "図書館で勉強します", vi: "Học ở thư viện" }, { jp: "コンビニで勉強します", vi: "Học ở cửa hàng tiện lợi" }, { jp: "家で勉強します", vi: "Học ở nhà" }], answer: 1, explain: "Đoạn 2: 午後は図書館で勉強します. Nơi diễn ra hành động dùng で." },
    ],
  },
  {
    id: "r3-2", lesson: 3,
    titleJp: "季節のイベント", titleVi: "Các sự kiện theo mùa trong năm",
    intro: "Đoạn văn giới thiệu các sự kiện của trường theo bốn mùa: ngắm hoa, lễ hội, lễ hội văn hóa và chuyến đi trượt tuyết.",
    grammarTitles: ["Động từ thể ます: 4 dạng", "と · も · や · の", "Tần suất: いつも → 全然 · 〜に 〜回", "へ · から · まで", "Một động từ, 5 thể"],
    vocabIds: ["w86", "w91", "w92", "w124", "w126", "w141", "w148", "w149", "w150", "w151", "w176", "w181", "w252", "w253", "w445", "w476", "w477", "w481", "w483", "w497", "w534", "w535"],
    verbIds: ["v3", "v15", "v16"],
    paragraphs: [
      { jp: "私の学校はイベントが多い学校です。春は公園でお花見をします。桜がとてもきれいです。夏はお祭りと花火があります。海へも行きます。海で泳ぎます。", vi: "Trường của tôi là trường có nhiều sự kiện. Mùa xuân, chúng tôi ngắm hoa anh đào ở công viên. Hoa anh đào rất đẹp. Mùa hè có lễ hội và pháo hoa. Chúng tôi cũng đi biển. Chúng tôi bơi ở biển." },
      { jp: "秋は文化祭があります。学生は歌を歌ったり、料理を作ったりします。冬はスキー旅行があります。北海道へ行きます。とても寒いですが、楽しいです。", vi: "Mùa thu có lễ hội văn hóa. Sinh viên hát hò, nấu ăn này nọ. Mùa đông có chuyến đi trượt tuyết. Chúng tôi đi Hokkaido. Rất lạnh nhưng vui." },
      { jp: "毎週金曜日は留学生のパーティーがあります。私は時々パーティーへ行きます。でも、テストの週は全然行きません。勉強します。週末はいつも忙しいです。", vi: "Mỗi tuần thứ sáu có bữa tiệc của du học sinh. Tôi thỉnh thoảng đến bữa tiệc. Nhưng tuần có bài kiểm tra thì tôi hoàn toàn không đi. Tôi học bài. Cuối tuần lúc nào tôi cũng bận." },
    ],
    questions: [
      { qJp: "冬は何がありますか。", qVi: "Mùa đông có sự kiện gì?", options: [{ jp: "お花見があります", vi: "Ngắm hoa anh đào" }, { jp: "文化祭があります", vi: "Lễ hội văn hóa" }, { jp: "スキー旅行があります", vi: "Chuyến đi trượt tuyết" }, { jp: "花火があります", vi: "Pháo hoa" }], answer: 2, explain: "Đoạn 2: 冬はスキー旅行があります. お花見 là mùa xuân, 文化祭 là mùa thu." },
      { qJp: "秋の文化祭で学生は何をしますか。", qVi: "Ở lễ hội văn hóa mùa thu, sinh viên làm gì?", options: [{ jp: "歌を歌ったり、料理を作ったりします", vi: "Hát hò, nấu ăn này nọ" }, { jp: "海で泳ぎます", vi: "Bơi ở biển" }, { jp: "スキーをします", vi: "Trượt tuyết" }, { jp: "テストを受けます", vi: "Làm bài kiểm tra" }], answer: 0, explain: "Đoạn 2 nói rõ hoạt động ở 文化祭. Mẫu 〜たり〜たりします liệt kê hành động tiêu biểu." },
      { qJp: "テストの週、パーティーへ行きますか。", qVi: "Tuần có kiểm tra, bạn ấy có đi tiệc không?", options: [{ jp: "はい、いつも行きます", vi: "Có, lúc nào cũng đi" }, { jp: "いいえ、全然行きません", vi: "Không, hoàn toàn không đi" }, { jp: "時々行きます", vi: "Thỉnh thoảng đi" }, { jp: "週に3回行きます", vi: "Đi 3 lần một tuần" }], answer: 1, explain: "Đoạn 3: テストの週は全然行きません. 全然 luôn đi với dạng phủ định, nghĩa là “hoàn toàn không”." },
      { qJp: "パーティーはいつですか。", qVi: "Bữa tiệc diễn ra khi nào?", options: [{ jp: "毎週金曜日です", vi: "Thứ sáu hàng tuần" }, { jp: "毎週土曜日です", vi: "Thứ bảy hàng tuần" }, { jp: "週末だけです", vi: "Chỉ cuối tuần" }, { jp: "夏だけです", vi: "Chỉ mùa hè" }], answer: 0, explain: "Đoạn 3: 毎週金曜日は留学生のパーティーがあります." },
    ],
  },
  {
    id: "r3-3", lesson: 3,
    titleJp: "週末の手紙", titleVi: "Bức thư kể về cuối tuần",
    intro: "Một bức thư ngắn kể kế hoạch cuối tuần và kỳ nghỉ hè: đi công viên, xem DVD ở nhà và đi du lịch.",
    grammarTitles: ["を — đối tượng của động từ", "に — thời điểm, đích đến, nơi tồn tại, người nhận", "で — nơi diễn ra hành động, phương tiện, dụng cụ", "Giờ, ngày, giá và số đếm", "Tần suất: いつも → 全然 · 〜に 〜回"],
    vocabIds: ["w86", "w91", "w119", "w126", "w127", "w138", "w141", "w176", "w252", "w298", "w331", "w370", "w372", "w373", "w475", "w478", "w479", "w480", "w497", "w519", "w520", "w534", "w569", "w570", "w659", "w667"],
    verbIds: ["v3", "v11", "v15"],
    paragraphs: [
      { jp: "ケンさん、元気ですか。私は今週とても忙しいです。でも、週末は休みます。土曜日は公園へ行きます。午前10時に友達に会います。お弁当と果物を持って行きます。", vi: "Bạn Ken, bạn khỏe không? Tuần này tôi rất bận. Nhưng cuối tuần tôi sẽ nghỉ. Thứ bảy tôi đi công viên. 10 giờ sáng tôi gặp bạn. Tôi mang theo cơm hộp và hoa quả." },
      { jp: "日曜日は家でDVDを見ます。映画を2回見ます。それから、本を読みます。新聞も読みます。夜は早く寝ます。月曜日にテストがありますから。", vi: "Chủ nhật tôi xem DVD ở nhà. Tôi xem phim 2 lần. Sau đó, tôi đọc sách. Tôi cũng đọc báo. Buổi tối tôi đi ngủ sớm. Vì thứ hai có bài kiểm tra." },
      { jp: "夏休みは北海道へ旅行します。海で泳ぎます。ホームステイもします。写真をたくさん撮ります。ゴールデンウィークは家で休みます。何もしません。", vi: "Kỳ nghỉ hè tôi sẽ đi du lịch Hokkaido. Tôi sẽ bơi ở biển. Tôi cũng sẽ ở homestay. Tôi sẽ chụp nhiều ảnh. Tuần lễ Vàng tôi nghỉ ở nhà. Tôi không làm gì cả." },
    ],
    questions: [
      { qJp: "土曜日は何をしますか。", qVi: "Thứ bảy bạn ấy làm gì?", options: [{ jp: "家でDVDを見ます", vi: "Xem DVD ở nhà (đó là chủ nhật)" }, { jp: "公園へ行きます", vi: "Đi công viên" }, { jp: "テストを受けます", vi: "Làm bài kiểm tra" }, { jp: "北海道へ行きます", vi: "Đi Hokkaido (đó là nghỉ hè)" }], answer: 1, explain: "Đoạn 1: 土曜日は公園へ行きます. Đích đến dùng trợ từ へ." },
      { qJp: "映画を何回見ますか。", qVi: "Bạn ấy xem phim mấy lần?", options: [{ jp: "1回です", vi: "1 lần" }, { jp: "3回です", vi: "3 lần" }, { jp: "2回です", vi: "2 lần" }, { jp: "毎週です", vi: "Mỗi tuần" }], answer: 2, explain: "Đoạn 2: 映画を2回見ます." },
      { qJp: "どうして日曜日の夜は早く寝ますか。", qVi: "Vì sao tối chủ nhật bạn ấy ngủ sớm?", options: [{ jp: "忙しいからです", vi: "Vì bận" }, { jp: "月曜日にテストがあるからです", vi: "Vì thứ hai có bài kiểm tra" }, { jp: "夏休みだからです", vi: "Vì là kỳ nghỉ hè" }, { jp: "映画を見るからです", vi: "Vì xem phim" }], answer: 1, explain: "Đoạn 2 kết bằng lý do: 月曜日にテストがありますから." },
      { qJp: "ゴールデンウィークは何をしますか。", qVi: "Tuần lễ Vàng bạn ấy làm gì?", options: [{ jp: "旅行します", vi: "Đi du lịch" }, { jp: "泳ぎます", vi: "Đi bơi" }, { jp: "家で休みます。何もしません", vi: "Nghỉ ở nhà, không làm gì cả" }, { jp: "働きます", vi: "Đi làm" }], answer: 2, explain: "Đoạn 3: ゴールデンウィークは家で休みます。何もしません. 何も + phủ định = không (làm) gì cả." },
    ],
  },
  {
    id: "r4-1", lesson: 4,
    titleJp: "私の町", titleVi: "Thành phố của tôi",
    intro: "Đoạn văn giới thiệu quê hương của người viết: cảnh vật, thời tiết và những nơi nổi tiếng trong thành phố.",
    grammarTitles: ["Tính từ い và tính từ な: 4 dạng", "Tính từ bổ nghĩa cho danh từ · どんな · どうですか", "あります / います — có, ở", "は và が", "Nối và đối lập: そして · それから · が · でも · は〜が"],
    vocabIds: ["w23", "w153", "w202", "w205", "w206", "w207", "w254", "w255", "w256", "w257", "w258", "w259", "w594", "w602", "w603", "w606", "w617", "w618", "w620", "w628", "w629", "w643", "w644", "w646", "w662", "w670", "w672"],
    verbIds: ["v17"],
    paragraphs: [
      { jp: "私の町は静かな町です。大きい町ではありません。山と川があります。緑が多くて、空気がきれいです。古いお寺と大きい神社があります。お城もあります。", vi: "Thành phố của tôi là một thành phố yên tĩnh. Không phải là thành phố lớn. Có núi và sông. Có nhiều cây xanh, không khí trong lành. Có ngôi chùa cổ và ngôi đền thần đạo lớn. Cũng có lâu đài nữa." },
      { jp: "天気はどうですか。今は暑いです。でも、冬は涼しくて、とても気持ちがいいです。雨はあまり降りません。雪も降りません。一年中暖かい町です。", vi: "Thời tiết thế nào? Bây giờ thì nóng. Nhưng mùa đông mát mẻ, rất dễ chịu. Mưa không rơi nhiều lắm. Tuyết cũng không rơi. Là thành phố ấm áp quanh năm." },
      { jp: "町の食べ物はおいしいです。甘い果物が有名です。辛い料理もあります。私はこの町が好きです。静かで、人が親切です。ぜひ来てください。", vi: "Đồ ăn của thành phố rất ngon. Hoa quả ngọt rất nổi tiếng. Cũng có món ăn cay. Tôi thích thành phố này. Yên tĩnh và con người thân thiện. Nhất định hãy đến chơi nhé." },
    ],
    questions: [
      { qJp: "リンさんの町はどんな町ですか。", qVi: "Thành phố của bạn Linh là thành phố như thế nào?", options: [{ jp: "にぎやかな町です", vi: "Thành phố nhộn nhịp" }, { jp: "静かな町です", vi: "Thành phố yên tĩnh" }, { jp: "大きい町です", vi: "Thành phố lớn" }, { jp: "新しい町です", vi: "Thành phố mới" }], answer: 1, explain: "Đoạn 1: 私の町は静かな町です. 静か là tính từ な nên ghép với danh từ bằng な: 静かな町." },
      { qJp: "町に何がありますか。", qVi: "Trong thành phố có những gì?", options: [{ jp: "海と温泉です", vi: "Biển và suối nước nóng" }, { jp: "山と川です", vi: "Núi và sông" }, { jp: "ビルと美術館です", vi: "Tòa nhà và bảo tàng mỹ thuật" }, { jp: "教会と駅です", vi: "Nhà thờ và nhà ga" }], answer: 1, explain: "Đoạn 1: 山と川があります. Sự tồn tại của vật/cảnh vật dùng あります." },
      { qJp: "冬の天気はどうですか。", qVi: "Thời tiết mùa đông thế nào?", options: [{ jp: "寒くて、雪が降ります", vi: "Lạnh và có tuyết rơi" }, { jp: "暑いです", vi: "Nóng" }, { jp: "涼しくて、気持ちがいいです", vi: "Mát mẻ và dễ chịu" }, { jp: "雨が多いです", vi: "Nhiều mưa" }], answer: 2, explain: "Đoạn 2: 冬は涼しくて、とても気持ちがいいです. Tính từ い nối câu bằng dạng くて." },
      { qJp: "有名な食べ物は何ですか。", qVi: "Món ăn nổi tiếng là gì?", options: [{ jp: "辛い料理だけです", vi: "Chỉ món cay" }, { jp: "甘い果物です", vi: "Hoa quả ngọt" }, { jp: "チョコレートです", vi: "Sô-cô-la" }, { jp: "メロンです", vi: "Dưa lưới" }], answer: 1, explain: "Đoạn 3: 甘い果物が有名です. Chủ thể được nhấn mạnh dùng が." },
    ],
  },
  {
    id: "r4-2", lesson: 4,
    titleJp: "東京はどんなところ", titleVi: "Tokyo là nơi như thế nào",
    intro: "Đoạn văn giới thiệu Tokyo: vị trí, phương tiện đi lại và cảm nhận về bốn mùa ở thủ đô.",
    grammarTitles: ["Tính từ bổ nghĩa cho danh từ · どんな · どうですか", "で — nơi diễn ra hành động, phương tiện, dụng cụ", "へ · から · まで", "Trợ từ cuối câu: か · ね · よ", "あります / います — có, ở"],
    vocabIds: ["w144", "w152", "w202", "w203", "w204", "w208", "w209", "w214", "w215", "w217", "w219", "w220", "w221", "w223", "w236", "w238", "w258", "w259", "w594", "w601", "w603", "w604", "w606", "w620", "w622", "w643", "w645", "w662", "w669", "w670", "w672"],
    verbIds: ["v17"],
    paragraphs: [
      { jp: "東京は日本の真ん中の東にある大きい町です。新しいビルが多くて、とてもにぎやかです。美術館や教会や温泉はありますが、海はあまりありません。", vi: "Tokyo là thành phố lớn nằm ở phía đông, ở giữa nước Nhật. Có nhiều tòa nhà mới, rất nhộn nhịp. Có bảo tàng mỹ thuật, nhà thờ, suối nước nóng này nọ, nhưng biển thì không nhiều lắm." },
      { jp: "駅から美術館までどうやって行きますか。バスか電車で行きます。歩いても行けます。15分くらいです。車も自転車もバイクも多いです。でも、電車が一番便利です。", vi: "Từ ga đến bảo tàng mỹ thuật đi bằng cách nào? Đi bằng xe buýt hoặc tàu điện. Đi bộ cũng đến được. Khoảng 15 phút. Ô tô, xe đạp và xe máy đều nhiều. Nhưng tàu điện là tiện nhất." },
      { jp: "東京の冬は寒くて、雪が降ります。夏は暑いですが、秋は涼しくて天気がいい日が多いです。季節の中で春が一番いいです。桜が本当にきれいですよ。", vi: "Mùa đông ở Tokyo lạnh và có tuyết rơi. Mùa hè thì nóng, nhưng mùa thu mát mẻ và nhiều ngày đẹp trời. Trong các mùa, mùa xuân là đẹp nhất. Hoa anh đào thật sự rất đẹp đấy." },
    ],
    questions: [
      { qJp: "東京はどんなところですか。", qVi: "Tokyo là nơi như thế nào?", options: [{ jp: "静かで小さい町です", vi: "Thành phố yên tĩnh và nhỏ" }, { jp: "大きくてにぎやかな町です", vi: "Thành phố lớn và nhộn nhịp" }, { jp: "古くて静かな町です", vi: "Thành phố cổ và yên tĩnh" }, { jp: "寒い町です", vi: "Thành phố lạnh" }], answer: 1, explain: "Đoạn 1: 大きい町で、新しいビルが多くて、とてもにぎやかです." },
      { qJp: "駅から美術館までどのくらいですか。", qVi: "Từ ga đến bảo tàng mỹ thuật khoảng bao xa/lâu?", options: [{ jp: "1時間くらいです", vi: "Khoảng 1 tiếng" }, { jp: "30分くらいです", vi: "Khoảng 30 phút" }, { jp: "15分くらいです", vi: "Khoảng 15 phút" }, { jp: "2時間半くらいです", vi: "Khoảng 2 tiếng rưỡi" }], answer: 2, explain: "Đoạn 2: 15分くらいです. 〜くらい/ぐらい diễn tả mức độ “khoảng chừng”." },
      { qJp: "一番便利な交通は何ですか。", qVi: "Phương tiện tiện lợi nhất là gì?", options: [{ jp: "車です", vi: "Ô tô" }, { jp: "電車です", vi: "Tàu điện" }, { jp: "飛行機です", vi: "Máy bay" }, { jp: "新幹線です", vi: "Tàu Shinkansen" }], answer: 1, explain: "Đoạn 2: 電車が一番便利です. Phương tiện đi lại dùng trợ từ で." },
      { qJp: "季節の中でいつが一番いいですか。", qVi: "Trong các mùa, mùa nào đẹp nhất?", options: [{ jp: "夏です", vi: "Mùa hè" }, { jp: "秋です", vi: "Mùa thu" }, { jp: "冬です", vi: "Mùa đông" }, { jp: "春です", vi: "Mùa xuân" }], answer: 3, explain: "Đoạn 3: 季節の中で春が一番いいです." },
    ],
  },
  {
    id: "r4-3", lesson: 4,
    titleJp: "天気と味の話", titleVi: "Câu chuyện về thời tiết và mùi vị",
    intro: "Đoạn văn ngắn về thời tiết các vùng và mùi vị các món ăn, thức uống — ôn tập hệ thống tính từ của Bài 4.",
    grammarTitles: ["Tính từ い và tính từ な: 4 dạng", "に — thời điểm, đích đến, nơi tồn tại, người nhận", "Trợ từ cuối câu: か · ね · よ", "Nối và đối lập: そして · それから · が · でも · は〜が", "は và が"],
    vocabIds: ["w144", "w202", "w234", "w235", "w236", "w237", "w256", "w258", "w259", "w605", "w607", "w608", "w617", "w618", "w620", "w623", "w625", "w630", "w631", "w646", "w670", "w671", "w698"],
    verbIds: ["v17"],
    paragraphs: [
      { jp: "今日は天気が悪いです。雨が降っています。昨日は雪でした。とても寒かったです。北の町は寒くて、南の町は暖かいです。西の町は涼しくて、東の町は暑いです。", vi: "Hôm nay thời tiết xấu. Đang mưa. Hôm qua có tuyết. Rất lạnh. Thị trấn phía bắc lạnh, thị trấn phía nam ấm áp. Thị trấn phía tây mát mẻ, thị trấn phía đông nóng." },
      { jp: "このスープは熱いです。少し熱いですが、おいしいです。私のジュースは冷たくて、少しすっぱいです。友達のコーヒーは苦いです。砂糖が少ないですから。", vi: "Món súp này nóng bỏng. Hơi nóng nhưng ngon. Nước ép của tôi lạnh và hơi chua. Cà phê của bạn tôi đắng. Vì ít đường." },
      { jp: "あの小さい店のケーキは安くて有名です。でも、この店の料理は高いです。高いですが、まずくありません。とてもおいしいです。そして、店の人は親切です。", vi: "Bánh của tiệm nhỏ kia rẻ và nổi tiếng. Nhưng món ăn của quán này đắt. Đắt nhưng không dở. Rất ngon. Và người của quán rất thân thiện." },
    ],
    questions: [
      { qJp: "昨日の天気はどうでしたか。", qVi: "Thời tiết hôm qua thế nào?", options: [{ jp: "雨で、暑かったです", vi: "Mưa và nóng" }, { jp: "雪で、寒かったです", vi: "Có tuyết và lạnh" }, { jp: "天気がよかったです", vi: "Thời tiết đẹp" }, { jp: "暖かかったです", vi: "Ấm áp" }], answer: 1, explain: "Đoạn 1: 昨日は雪でした。とても寒かったです. Quá khứ của tính từ い là 〜かったです." },
      { qJp: "ジュースはどんな味ですか。", qVi: "Nước ép có vị thế nào?", options: [{ jp: "甘くて、温かいです", vi: "Ngọt và ấm" }, { jp: "苦くて、熱いです", vi: "Đắng và nóng bỏng" }, { jp: "冷たくて、少しすっぱいです", vi: "Lạnh và hơi chua" }, { jp: "辛いです", vi: "Cay" }], answer: 2, explain: "Đoạn 2: ジュースは冷たくて、少しすっぱいです." },
      { qJp: "コーヒーはどうして苦いですか。", qVi: "Vì sao cà phê đắng?", options: [{ jp: "砂糖が多いからです", vi: "Vì nhiều đường" }, { jp: "砂糖が少ないからです", vi: "Vì ít đường" }, { jp: "冷たいからです", vi: "Vì lạnh" }, { jp: "安いからです", vi: "Vì rẻ" }], answer: 1, explain: "Đoạn 2: 砂糖が少ないですから. 〜から ở cuối câu nêu lý do." },
      { qJp: "この店の料理はどうですか。", qVi: "Món ăn của quán này thế nào?", options: [{ jp: "安くて、まずいです", vi: "Rẻ và dở" }, { jp: "高いですが、おいしいです", vi: "Đắt nhưng ngon" }, { jp: "安くて、有名です", vi: "Rẻ và nổi tiếng (đó là bánh của tiệm nhỏ)" }, { jp: "小さいです", vi: "Nhỏ" }], answer: 1, explain: "Đoạn 3: 高いですが、まずくありません。とてもおいしいです. が ở giữa câu mang nghĩa đối lập “nhưng”." },
    ],
  },
  {
    id: "r5-1", lesson: 5,
    titleJp: "先週の休み", titleVi: "Ngày nghỉ tuần trước",
    intro: "Đoạn văn kể lại ngày nghỉ tuần trước bằng thì quá khứ: đi bảo tàng với bạn, leo núi với gia đình và dọn dẹp phòng.",
    grammarTitles: ["Động từ thể ます: 4 dạng", "Tính từ い và tính từ な: 4 dạng", "Bảng so sánh nhanh: 3 loại từ ở 4 dạng", "Lý do: から · どうして · それで", "Mẫu câu theo từng thể"],
    vocabIds: ["w57", "w59", "w209", "w241", "w259", "w260", "w304", "w337", "w447", "w500", "w521", "w523", "w572", "w664", "w701"],
    verbIds: ["v20", "v22", "v25", "v26", "v27"],
    paragraphs: [
      { jp: "先週の休みはとても楽しかったです。私は友達と美術館へ行きました。絵がきれいで、景色の絵が一番おもしろかったです。人はあまり多くなかったです。それはよかったです。", vi: "Ngày nghỉ tuần trước rất vui. Tôi đã đi bảo tàng mỹ thuật với bạn. Tranh đẹp, tranh phong cảnh là hay nhất. Người thì không đông lắm. Thế thì tốt quá." },
      { jp: "昼ご飯は近くの食堂で食事しました。食べ物は安くて、おいしかったです。午後は家族と山へ行きました。山に登って、写真を撮りました。天気がとてもよかったです。でも、少し暑かったです。", vi: "Bữa trưa tôi dùng bữa ở quán ăn gần đó. Đồ ăn rẻ và ngon. Buổi chiều tôi đi núi với gia đình. Leo núi và chụp ảnh. Thời tiết rất đẹp. Nhưng hơi nóng một chút." },
      { jp: "日曜日は部屋を掃除しました。洗濯もしました。どうして掃除しましたか。部屋が汚かったからです。それで、掃除しました。忙しかったですが、いい休みでした。", vi: "Chủ nhật tôi dọn phòng. Tôi cũng giặt đồ. Vì sao tôi dọn dẹp? Vì phòng bẩn. Vì thế, tôi đã dọn dẹp. Bận rộn nhưng là một kỳ nghỉ tốt." },
    ],
    questions: [
      { qJp: "先週の休みはどうでしたか。", qVi: "Ngày nghỉ tuần trước thế nào?", options: [{ jp: "暇でした", vi: "Rảnh rỗi" }, { jp: "とても楽しかったです", vi: "Rất vui" }, { jp: "大変でした", vi: "Vất vả" }, { jp: "難しかったです", vi: "Khó" }], answer: 1, explain: "Đoạn 1 mở đầu: 先週の休みはとても楽しかったです. Quá khứ của 楽しい là 楽しかったです." },
      { qJp: "美術館で一番おもしろかった物は何ですか。", qVi: "Ở bảo tàng, thứ hay nhất là gì?", options: [{ jp: "景色の絵です", vi: "Tranh phong cảnh" }, { jp: "食べ物です", vi: "Đồ ăn" }, { jp: "写真です", vi: "Ảnh" }, { jp: "山です", vi: "Núi" }], answer: 0, explain: "Đoạn 1: 景色の絵が一番おもしろかったです." },
      { qJp: "日曜日に何をしましたか。", qVi: "Chủ nhật bạn ấy đã làm gì?", options: [{ jp: "美術館へ行きました", vi: "Đi bảo tàng" }, { jp: "山に登りました", vi: "Leo núi" }, { jp: "部屋を掃除しました", vi: "Dọn phòng" }, { jp: "買い物しました", vi: "Đi mua sắm" }], answer: 2, explain: "Đoạn 3: 日曜日は部屋を掃除しました。洗濯もしました. Hai việc đầu thuộc các ngày/buổi khác." },
      { qJp: "どうして掃除しましたか。", qVi: "Vì sao bạn ấy dọn dẹp?", options: [{ jp: "暇だったからです", vi: "Vì rảnh" }, { jp: "部屋が汚かったからです", vi: "Vì phòng bẩn" }, { jp: "天気がよかったからです", vi: "Vì thời tiết đẹp" }, { jp: "忙しかったからです", vi: "Vì bận" }], answer: 1, explain: "Đoạn 3: 部屋が汚かったからです. Hỏi lý do dùng どうして, trả lời bằng 〜からです." },
    ],
  },
  {
    id: "r5-2", lesson: 5,
    titleJp: "ほしい物・したいこと", titleVi: "Thứ muốn có, việc muốn làm",
    intro: "Đoạn văn về mong muốn: những món đồ muốn mua ở trung tâm thương mại và những việc muốn làm trong kỳ nghỉ tới.",
    grammarTitles: ["Muốn có: N が ほしいです", "Muốn làm: V-ます bỏ ます ＋ たいです", "Đi đâu để làm gì: N へ V-ます bỏ ます ／ N に 行きます", "Lý do: から · どうして · それで", "は và が"],
    vocabIds: ["w57", "w59", "w166", "w197", "w219", "w260", "w374", "w447", "w500", "w501", "w572", "w610", "w611", "w649", "w699", "w701"],
    verbIds: ["v20", "v21", "v22", "v24"],
    paragraphs: [
      { jp: "私は新しい自転車がほしいです。今の自転車は古いですから。それから、新しいかばんもほしいです。切手の本もほしいです。切手の絵がきれいだからです。", vi: "Tôi muốn có một chiếc xe đạp mới. Vì xe đạp bây giờ cũ rồi. Và tôi cũng muốn có túi xách mới. Tôi cũng muốn có cuốn sách về tem. Vì tranh trên tem đẹp." },
      { jp: "休みの日は温泉に入りたいです。それから、家族に会いにベトナムへ帰りたいです。友達は富士山に登りたいです。景色の写真を撮りたいですから。", vi: "Ngày nghỉ tôi muốn ngâm suối nước nóng. Và tôi muốn về Việt Nam để gặp gia đình. Bạn tôi muốn leo núi Phú Sĩ. Vì muốn chụp ảnh phong cảnh." },
      { jp: "今度の休みは一緒にデパートへ買い物に行きましょう。買い物をして、それからおいしい物を食べましょう。お金があまりありませんが、簡単で安いプレゼントがほしいです。", vi: "Kỳ nghỉ tới, cùng đi trung tâm thương mại mua sắm nhé. Mua sắm xong, rồi ăn món ngon nhé. Tôi không có nhiều tiền, nhưng tôi muốn một món quà đơn giản và rẻ." },
    ],
    questions: [
      { qJp: "どうして新しい自転車がほしいですか。", qVi: "Vì sao bạn ấy muốn xe đạp mới?", options: [{ jp: "今の自転車が速いからです", vi: "Vì xe bây giờ nhanh" }, { jp: "今の自転車が古いからです", vi: "Vì xe bây giờ cũ" }, { jp: "自転車が安いからです", vi: "Vì xe đạp rẻ" }, { jp: "友達がほしいからです", vi: "Vì bạn muốn" }], answer: 1, explain: "Đoạn 1: 今の自転車は古いですから. Mong muốn sở hữu dùng mẫu N が ほしいです." },
      { qJp: "休みの日に何をしたいですか。", qVi: "Ngày nghỉ bạn ấy muốn làm gì?", options: [{ jp: "温泉に入りたいです", vi: "Muốn ngâm suối nước nóng" }, { jp: "富士山に登りたいです", vi: "Muốn leo núi Phú Sĩ (đó là bạn của người viết)" }, { jp: "掃除したいです", vi: "Muốn dọn dẹp" }, { jp: "洗濯したいです", vi: "Muốn giặt đồ" }], answer: 0, explain: "Đoạn 2: 休みの日は温泉に入りたいです. Mong muốn làm việc dùng V-たいです." },
      { qJp: "ベトナムへ何をしに帰りたいですか。", qVi: "Bạn ấy muốn về Việt Nam để làm gì?", options: [{ jp: "買い物をしに帰りたいです", vi: "Về để mua sắm" }, { jp: "家族に会いに帰りたいです", vi: "Về để gặp gia đình" }, { jp: "写真を撮りに帰りたいです", vi: "Về để chụp ảnh" }, { jp: "食事をしに帰りたいです", vi: "Về để ăn uống" }], answer: 1, explain: "Đoạn 2: 家族に会いにベトナムへ帰りたいです. Mẫu 〜に 行きます/帰ります chỉ mục đích di chuyển." },
      { qJp: "どんなプレゼントがほしいですか。", qVi: "Bạn ấy muốn món quà như thế nào?", options: [{ jp: "高くて難しいプレゼントです", vi: "Món quà đắt và khó" }, { jp: "簡単で安いプレゼントです", vi: "Món quà đơn giản và rẻ" }, { jp: "大きくて重いプレゼントです", vi: "Món quà to và nặng" }, { jp: "新しい自転車です", vi: "Xe đạp mới" }], answer: 1, explain: "Đoạn 3: 簡単で安いプレゼントがほしいです. Tính từ な nối bằng で, tính từ い nối bằng くて." },
    ],
  },
  {
    id: "r5-3", lesson: 5,
    titleJp: "私の週末の記録", titleVi: "Ghi chép cuối tuần của tôi",
    intro: "Một đoạn ghi chép liệt kê đầy đủ các hoạt động cuối tuần trước bằng các động từ của Bài 5 ở thì quá khứ.",
    grammarTitles: ["Câu danh từ: N は N です", "Động từ thể ます: 4 dạng", "Tính từ い và tính từ な: 4 dạng", "Tính từ bổ nghĩa cho danh từ · どんな · どうですか", "Mẫu câu theo từng thể", "は và が"],
    vocabIds: ["w59", "w166", "w211", "w260", "w330", "w336", "w337", "w380", "w447", "w500", "w501", "w521", "w522", "w551", "w552", "w553", "w571", "w572", "w632", "w634", "w648", "w651", "w699", "w701"],
    verbIds: ["v18", "v19", "v20", "v21", "v22", "v23", "v24", "v25", "v26", "v27"],
    paragraphs: [
      { jp: "先週の日曜日、私は友達に会いました。それから、一緒に買い物しました。新しい服を買いました。寮の部屋の絵も作りました。景色がきれいでしたから、写真も撮りました。", vi: "Chủ nhật tuần trước, tôi đã gặp bạn. Sau đó, chúng tôi cùng đi mua sắm. Tôi đã mua quần áo mới. Tôi cũng vẽ tranh cho phòng ký túc xá. Vì phong cảnh đẹp nên tôi cũng chụp ảnh." },
      { jp: "午後は本を借りました。それから、山に登りました。お風呂に入りました。気持ちがよかったです。晩ご飯は家で食事しました。", vi: "Buổi chiều tôi mượn sách. Sau đó, tôi leo núi. Tôi tắm bồn. Rất dễ chịu. Bữa tối tôi dùng bữa ở nhà." },
      { jp: "私は洗濯しました。掃除もしました。とても忙しい一日でした。でも、楽しい一日でした。暇な日は好きではありません。忙しい日が好きです。", vi: "Tôi đã giặt đồ. Tôi cũng đã dọn dẹp. Là một ngày rất bận rộn. Nhưng là một ngày vui. Tôi không thích ngày rảnh rỗi. Tôi thích ngày bận rộn." },
    ],
    questions: [
      { qJp: "日曜日の午前中、何をしましたか。", qVi: "Sáng chủ nhật bạn ấy đã làm gì?", options: [{ jp: "本を借りました", vi: "Mượn sách (đó là buổi chiều)" }, { jp: "友達に会って、買い物しました", vi: "Gặp bạn và đi mua sắm" }, { jp: "山に登りました", vi: "Leo núi (đó là buổi chiều)" }, { jp: "洗濯しました", vi: "Giặt đồ" }], answer: 1, explain: "Đoạn 1 kể các việc đầu ngày: 友達に会いました → 一緒に買い物しました." },
      { qJp: "お風呂に入って、どうでしたか。", qVi: "Tắm bồn xong, cảm giác thế nào?", options: [{ jp: "忙しかったです", vi: "Bận rộn" }, { jp: "気持ちがよかったです", vi: "Rất dễ chịu" }, { jp: "大変でした", vi: "Vất vả" }, { jp: "難しかったです", vi: "Khó" }], answer: 1, explain: "Đoạn 2: お風呂に入りました。気持ちがよかったです." },
      { qJp: "どんな日が好きですか。", qVi: "Bạn ấy thích ngày như thế nào?", options: [{ jp: "暇な日が好きです", vi: "Thích ngày rảnh" }, { jp: "忙しい日が好きです", vi: "Thích ngày bận rộn" }, { jp: "安い日が好きです", vi: "Thích ngày rẻ" }, { jp: "簡単な日が好きです", vi: "Thích ngày đơn giản" }], answer: 1, explain: "Đoạn 3: 暇な日は好きではありません。忙しい日が好きです. Sở thích dùng は cho chủ đề, が cho đối tượng được thích." },
      { qJp: "「作りました」は何の過去形ですか。", qVi: "作りました là dạng quá khứ của động từ nào?", options: [{ jp: "作ります（作る）", vi: "作る — làm, chế tạo" }, { jp: "撮ります（撮る）", vi: "撮る — chụp ảnh" }, { jp: "借ります（借りる）", vi: "借りる — mượn" }, { jp: "会います（会う）", vi: "会う — gặp" }], answer: 0, explain: "作りました là quá khứ khẳng định của 作ります. Ba động từ còn lại xuất hiện trong bài với dạng 撮りました・借りました・会いました." },
    ],
  },
  {
    id: "r6-1", lesson: 6,
    titleJp: "週末の映画の案内", titleVi: "Thông tin phim cuối tuần",
    intro: "Đoạn văn giới thiệu hai bộ phim chiếu cuối tuần ở rạp và rủ bạn cùng đi xem — ôn mẫu rủ rê và so sánh của Bài 6.",
    grammarTitles: ["Rủ rê, đề nghị: ませんか · ましょう · ましょうか · ちょっと…", "So sánh 2 thứ: より · ほうが · どちら", "So sánh nhất: いちばん", "Trợ từ cuối câu: か · ね · よ"],
    vocabIds: ["w26", "w30", "w130", "w192", "w198", "w222", "w455", "w486", "w488", "w594", "w612", "w613", "w658", "w675", "w679", "w680"],
    verbIds: [],
    paragraphs: [
      { jp: "今週の土曜日、一緒に映画を見ませんか。映画館でコメディーとアクションの映画があります。コメディーとアクションと、どちらが好きですか。私はコメディーのほうが好きです。笑う映画が一番おもしろいです。", vi: "Thứ bảy tuần này, cùng đi xem phim không? Ở rạp có phim hài và phim hành động. Phim hài và phim hành động, bạn thích loại nào hơn? Tôi thích phim hài hơn. Phim gây cười là hay nhất." },
      { jp: "チケットはもう買いましたか。私はまだ買っていません。これから買います。映画館は家から遠いですか。いいえ、近いです。地下鉄で10分くらいです。", vi: "Bạn đã mua vé chưa? Tôi vẫn chưa mua. Giờ tôi sẽ mua. Rạp chiếu phim có xa nhà không? Không, gần. Đi tàu điện ngầm khoảng 10 phút." },
      { jp: "土曜日はちょっと用事がありますが、午後は大丈夫です。3時の映画を見ましょう。楽しみですね。映画のあとで、居酒屋で食事をしましょう。そうしましょう。", vi: "Thứ bảy tôi hơi có việc bận một chút, nhưng buổi chiều thì ổn. Xem suất phim 3 giờ nhé. Mong quá nhỉ. Sau bộ phim, ăn ở quán nhậu nhé. Chốt vậy nhé." },
    ],
    questions: [
      { qJp: "リンさんはどちらの映画が好きですか。", qVi: "Bạn Linh thích loại phim nào hơn?", options: [{ jp: "アクションのほうが好きです", vi: "Thích phim hành động hơn" }, { jp: "コメディーのほうが好きです", vi: "Thích phim hài hơn" }, { jp: "どちらも好きではありません", vi: "Không thích cả hai" }, { jp: "ホラーのほうが好きです", vi: "Thích phim kinh dị hơn" }], answer: 1, explain: "Đoạn 1: コメディーのほうが好きです. So sánh hai thứ dùng mẫu A より B のほうが〜, hoặc hỏi どちらが好きですか." },
      { qJp: "チケットはもう買いましたか。", qVi: "Vé đã mua chưa?", options: [{ jp: "はい、もう買いました", vi: "Rồi, đã mua rồi" }, { jp: "いいえ、まだ買っていません", vi: "Chưa, vẫn chưa mua" }, { jp: "買いたくありません", vi: "Không muốn mua" }, { jp: "明日買います", vi: "Mai sẽ mua" }], answer: 1, explain: "Đoạn 2: まだ買っていません. “Vẫn chưa làm” là まだ V-ていません, khác với もう V-ました (đã làm rồi)." },
      { qJp: "映画館は家から遠いですか。", qVi: "Rạp phim có xa nhà không?", options: [{ jp: "はい、とても遠いです", vi: "Có, rất xa" }, { jp: "いいえ、近いです", vi: "Không, gần" }, { jp: "分かりません", vi: "Không biết" }, { jp: "広いです", vi: "Rộng" }], answer: 1, explain: "Đoạn 2: いいえ、近いです。地下鉄で10分くらいです." },
      { qJp: "何時の映画を見ますか。", qVi: "Họ sẽ xem suất phim mấy giờ?", options: [{ jp: "10時です", vi: "10 giờ (đó là thời gian đi tàu)" }, { jp: "3時です", vi: "3 giờ" }, { jp: "午後です", vi: "Buổi chiều" }, { jp: "土曜日です", vi: "Thứ bảy" }], answer: 1, explain: "Đoạn 3: 3時の映画を見ましょう. Lời rủ rê dùng 〜ましょう." },
    ],
  },
  {
    id: "r6-2", lesson: 6,
    titleJp: "食べ物とスポーツの比べ", titleVi: "So sánh món ăn và thể thao",
    intro: "Đoạn văn so sánh các món ăn và các môn thể thao: món nào ngon hơn, môn nào vui nhất, kèm giá cả và địa điểm.",
    grammarTitles: ["So sánh 2 thứ: より · ほうが · どちら", "So sánh nhất: いちばん", "で — nơi diễn ra hành động, phương tiện, dụng cụ", "あります / います — có, ở"],
    vocabIds: ["w50", "w304", "w305", "w306", "w307", "w309", "w310", "w332", "w333", "w381", "w385", "w449", "w450", "w451", "w452", "w454", "w457", "w594", "w612", "w658", "w675"],
    verbIds: ["v28"],
    paragraphs: [
      { jp: "日本の食べ物は色々あります。ラーメンとお好み焼きと、どちらがおいしいですか。私はラーメンよりお好み焼きのほうが好きです。すき焼きも焼き肉もおいしいです。ピザは食べ放題のコースが一番安いです。", vi: "Món ăn Nhật có nhiều loại. Ramen và bánh xèo Nhật, món nào ngon hơn? Tôi thích bánh xèo Nhật hơn ramen. Sukiyaki và thịt nướng đều ngon. Pizza thì suất ăn thỏa thích là rẻ nhất." },
      { jp: "スポーツも色々あります。野球とサッカーと、どちらがおもしろいですか。私は野球の試合が一番おもしろいです。コンサートもカラオケも楽しいです。歌手の歌を聞きましょう。", vi: "Thể thao cũng có nhiều loại. Bóng chày và bóng đá, môn nào hay hơn? Tôi thấy trận bóng chày là hay nhất. Buổi hòa nhạc và karaoke đều vui. Cùng nghe ca sĩ hát nhé." },
      { jp: "週末は友達とドライブをします。地図を見て、海へ行きます。水着を持って行きます。海は山より近いです。皆さんも一緒に遊びませんか。", vi: "Cuối tuần tôi lái xe đi dạo với bạn. Xem bản đồ rồi đi biển. Mang theo đồ bơi. Biển gần hơn núi. Mọi người cũng đi chơi cùng không?" },
    ],
    questions: [
      { qJp: "リンさんは何が好きですか。", qVi: "Bạn Linh thích món nào (hơn)?", options: [{ jp: "ラーメンのほうが好きです", vi: "Thích ramen hơn" }, { jp: "お好み焼きのほうが好きです", vi: "Thích bánh xèo Nhật hơn" }, { jp: "ピザのほうが好きです", vi: "Thích pizza hơn" }, { jp: "すき焼きのほうが好きです", vi: "Thích sukiyaki hơn" }], answer: 1, explain: "Đoạn 1: ラーメンよりお好み焼きのほうが好きです. Thứ được so sánh kém hơn đi với より." },
      { qJp: "一番おもしろいスポーツは何ですか。", qVi: "Môn thể thao hay nhất (theo người viết) là gì?", options: [{ jp: "サッカーです", vi: "Bóng đá" }, { jp: "野球です", vi: "Bóng chày" }, { jp: "カラオケです", vi: "Karaoke (không phải thể thao)" }, { jp: "ドライブです", vi: "Lái xe đi dạo" }], answer: 1, explain: "Đoạn 2: 野球の試合が一番おもしろいです. So sánh nhất dùng いちばん." },
      { qJp: "週末は何をしますか。", qVi: "Cuối tuần bạn ấy làm gì?", options: [{ jp: "友達とドライブをします", vi: "Lái xe đi dạo với bạn" }, { jp: "家で休みます", vi: "Nghỉ ở nhà" }, { jp: "試合を見ます", vi: "Xem trận đấu" }, { jp: "買い物します", vi: "Đi mua sắm" }], answer: 0, explain: "Đoạn 3: 週末は友達とドライブをします。地図を見て、海へ行きます." },
      { qJp: "ピザの一番安い食べ方は何ですか。", qVi: "Cách ăn pizza rẻ nhất là gì?", options: [{ jp: "セールで買います", vi: "Mua lúc giảm giá" }, { jp: "食べ放題のコースです", vi: "Suất ăn thỏa thích (buffet)" }, { jp: "家で作ります", vi: "Tự làm ở nhà" }, { jp: "友達と半分にします", vi: "Chia đôi với bạn" }], answer: 1, explain: "Đoạn 1: ピザは食べ放題のコースが一番安いです." },
    ],
  },
  {
    id: "r6-3", lesson: 6,
    titleJp: "パーティーの準備", titleVi: "Chuẩn bị cho bữa tiệc",
    intro: "Đoạn nhật ký chuẩn bị tiệc sinh nhật: việc gì đã xong, việc gì vẫn chưa, và kế hoạch cho ngày mai.",
    grammarTitles: ["Vẫn chưa làm: まだ V-て いません · もう V-ました", "Phó từ diễn biến: もう · まだ · なかなか · だんだん", "で — nơi diễn ra hành động, phương tiện, dụng cụ", "あります / います — có, ở", "Trợ từ cuối câu: か · ね · よ"],
    vocabIds: ["w28", "w50", "w131", "w326", "w486", "w487", "w488", "w653", "w675", "w679", "w680"],
    verbIds: [],
    paragraphs: [
      { jp: "明日は友達の誕生日パーティーです。私はもう部屋を掃除しました。料理の材料ももう買いました。でも、ケーキはまだ買っていません。プレゼントもまだ選んでいません。", vi: "Ngày mai là bữa tiệc sinh nhật của bạn tôi. Tôi đã dọn phòng rồi. Nguyên liệu nấu ăn tôi cũng đã mua rồi. Nhưng bánh thì tôi vẫn chưa mua. Quà tôi cũng vẫn chưa chọn." },
      { jp: "パーティーは私の家でします。友達は5人来ます。皆さんはもう約束の時間を知っていますか。チケットは要りません。でも、飲み物はまだ足りません。だんだん忙しくなります。", vi: "Bữa tiệc tổ chức ở nhà tôi. Có 5 người bạn đến. Mọi người đã biết giờ hẹn chưa? Vé thì không cần. Nhưng đồ uống vẫn chưa đủ. Dần dần (mọi việc) trở nên bận rộn." },
      { jp: "今日は用事があって、なかなか準備ができません。でも、大丈夫です。明日、友達と一緒に作りましょう。パーティーは楽しいですね。残念ですが、来週のパーティーはちょっと……。また今度にしましょう。", vi: "Hôm nay tôi có việc bận nên mãi mà không chuẩn bị được. Nhưng không sao. Ngày mai, cùng làm với bạn nhé. Bữa tiệc vui nhỉ. Tiếc là bữa tiệc tuần sau thì hơi… Hẹn dịp khác nhé." },
    ],
    questions: [
      { qJp: "もうしたことは何ですか。", qVi: "Việc nào đã làm xong rồi?", options: [{ jp: "ケーキを買いました", vi: "Đã mua bánh (chưa mua)" }, { jp: "部屋を掃除しました", vi: "Đã dọn phòng" }, { jp: "プレゼントを選びました", vi: "Đã chọn quà (chưa chọn)" }, { jp: "飲み物を買いました", vi: "Đã mua đồ uống" }], answer: 1, explain: "Đoạn 1: もう部屋を掃除しました. Ngược lại, ケーキはまだ買っていません." },
      { qJp: "まだ買っていない物は何ですか。", qVi: "Thứ vẫn chưa mua là gì?", options: [{ jp: "料理の材料です", vi: "Nguyên liệu nấu ăn (đã mua)" }, { jp: "ケーキです", vi: "Bánh ngọt" }, { jp: "部屋です", vi: "Căn phòng" }, { jp: "チケットです", vi: "Vé (không cần vé)" }], answer: 1, explain: "Đoạn 1: ケーキはまだ買っていません. Mẫu まだ〜ていません = vẫn chưa làm." },
      { qJp: "パーティーはどこでしますか。", qVi: "Bữa tiệc tổ chức ở đâu?", options: [{ jp: "居酒屋でします", vi: "Ở quán nhậu" }, { jp: "映画館でします", vi: "Ở rạp phim" }, { jp: "私の家でします", vi: "Ở nhà tôi" }, { jp: "店でします", vi: "Ở cửa hàng" }], answer: 2, explain: "Đoạn 2: パーティーは私の家でします. Nơi diễn ra hành động dùng で." },
      { qJp: "「なかなか準備ができません」はどういう意味ですか。", qVi: "Câu “mãi mà không chuẩn bị được” có nghĩa là gì?", options: [{ jp: "すぐ準備ができます", vi: "Chuẩn bị được ngay" }, { jp: "忙しくて、準備の時間がありません", vi: "Bận nên không có thời gian chuẩn bị" }, { jp: "準備はもう終わりました", vi: "Đã chuẩn bị xong" }, { jp: "準備したくありません", vi: "Không muốn chuẩn bị" }], answer: 1, explain: "なかなか + phủ định nghĩa là “mãi mà không…”. Đoạn 3 nói nguyên nhân là 用事がある (có việc bận)." },
    ],
  },
  {
    id: "r7-1", lesson: 7,
    titleJp: "友達の家の案内", titleVi: "Giới thiệu nhà của bạn",
    intro: "Đoạn văn mô tả nhà của một người bạn: vị trí các phòng, đồ vật ở đâu và có những ai/con gì trong nhà.",
    grammarTitles: ["あります / います — có, ở", "に — thời điểm, đích đến, nơi tồn tại, người nhận", "で — nơi diễn ra hành động, phương tiện, dụng cụ"],
    vocabIds: ["w94", "w239", "w241", "w242", "w243", "w246", "w248", "w249", "w261", "w262", "w263", "w266", "w267", "w338", "w339", "w340", "w341", "w342", "w343", "w344", "w345", "w346", "w352", "w353", "w356", "w357", "w459", "w576", "w595"],
    verbIds: ["v29"],
    paragraphs: [
      { jp: "友達の家は駅の近くにあります。アパートの3階です。玄関の右に台所があります。台所に冷蔵庫と電子レンジとテーブルがあります。テーブルの上にコップとお皿とフォークとナイフがあります。", vi: "Nhà của bạn tôi ở gần nhà ga. Ở tầng 3 của khu căn hộ. Bên phải cửa ra vào là nhà bếp. Trong bếp có tủ lạnh, lò vi sóng và bàn ăn. Trên bàn có cốc, đĩa, dĩa và dao ăn." },
      { jp: "部屋の真ん中に机といすがあります。机の上に辞書と本があります。本棚は窓の隣にあります。窓の下にギターがあります。友達はギターを弾いています。", vi: "Ở giữa phòng có bàn học và ghế. Trên bàn học có từ điển và sách. Giá sách ở bên cạnh cửa sổ. Dưới cửa sổ có cây đàn ghi-ta. Bạn tôi đang chơi ghi-ta." },
      { jp: "庭に木と花があります。犬と猫もいます。犬は木の下にいます。猫は花の横にいます。友達の家族は4人います。みんな親切です。", vi: "Trong vườn có cây và hoa. Cũng có chó và mèo. Con chó ở dưới gốc cây. Con mèo ở bên cạnh bông hoa. Gia đình bạn tôi có 4 người. Mọi người đều thân thiện." },
    ],
    questions: [
      { qJp: "友達の家はどこにありますか。", qVi: "Nhà của bạn ở đâu?", options: [{ jp: "駅の近くです", vi: "Gần nhà ga" }, { jp: "バス停の前です", vi: "Trước trạm xe buýt" }, { jp: "交番の隣です", vi: "Bên cạnh đồn cảnh sát" }, { jp: "階段の下です", vi: "Dưới cầu thang" }], answer: 0, explain: "Đoạn 1: 友達の家は駅の近くにあります. Nơi tồn tại của vật dùng に + あります." },
      { qJp: "テーブルの上に何がありますか。", qVi: "Trên bàn ăn có những gì?", options: [{ jp: "辞書と本です", vi: "Từ điển và sách (đó là trên bàn học)" }, { jp: "コップとお皿とフォークとナイフです", vi: "Cốc, đĩa, dĩa và dao ăn" }, { jp: "ギターです", vi: "Đàn ghi-ta (ở dưới cửa sổ)" }, { jp: "冷蔵庫です", vi: "Tủ lạnh (ở trong bếp)" }], answer: 1, explain: "Đoạn 1: テーブルの上にコップとお皿とフォークとナイフがあります." },
      { qJp: "犬はどこにいますか。", qVi: "Con chó ở đâu?", options: [{ jp: "花の横にいます", vi: "Bên cạnh bông hoa (đó là mèo)" }, { jp: "木の下にいます", vi: "Dưới gốc cây" }, { jp: "窓の下にいます", vi: "Dưới cửa sổ (đó là ghi-ta)" }, { jp: "部屋の中にいます", vi: "Trong phòng" }], answer: 1, explain: "Đoạn 3: 犬は木の下にいます. Động vật dùng います, không dùng あります." },
      { qJp: "友達は何をしていますか。", qVi: "Người bạn đang làm gì?", options: [{ jp: "歌を歌っています", vi: "Đang hát" }, { jp: "ギターを弾いています", vi: "Đang chơi ghi-ta" }, { jp: "料理を作っています", vi: "Đang nấu ăn" }, { jp: "本を読んでいます", vi: "Đang đọc sách" }], answer: 1, explain: "Đoạn 2: 友達はギターを弾いています. Mẫu V-ています diễn tả hành động đang diễn ra." },
    ],
  },
  {
    id: "r7-2", lesson: 7,
    titleJp: "家で手伝う日", titleVi: "Một ngày phụ giúp việc nhà",
    intro: "Đoạn nhật ký kể một ngày phụ giúp bạn chuẩn bị bữa ăn: đi đón bạn, rửa rau, cắt thịt và nấu ăn theo trình tự thể て.",
    grammarTitles: ["Cách chia thể て", "Nhờ / yêu cầu: V-て ください", "Làm A rồi làm B: V1-て から V2", "V-て います: 4 cách dùng", "を ＋ động từ di chuyển · に 入れます / から 出します", "Nối và đối lập: そして · それから · が · でも · は〜が"],
    vocabIds: ["w278", "w291", "w295", "w310", "w311", "w312", "w313", "w458", "w459", "w502", "w524", "w555", "w575", "w576", "w583", "w587", "w595", "w702"],
    verbIds: ["v29", "v31", "v35", "v37", "v44", "v46"],
    paragraphs: [
      { jp: "今日は友達の家で料理を手伝いました。まず、駅へ友達を迎えに行きました。それから、一緒に家へ帰りました。家で手を洗ってから、料理を始めました。", vi: "Hôm nay tôi phụ nấu ăn ở nhà bạn. Đầu tiên, tôi ra ga đón bạn. Sau đó, chúng tôi cùng về nhà. Về nhà, rửa tay xong rồi mới bắt đầu nấu ăn." },
      { jp: "友達は「野菜を洗ってください。肉を切ってください」と言いました。私は野菜を洗って、肉を切りました。それから、砂糖と塩としょうゆを入れました。ピザも作りました。", vi: "Bạn tôi nói “Rửa rau giúp mình nhé. Cắt thịt giúp mình nhé”. Tôi rửa rau và cắt thịt. Sau đó, tôi cho đường, muối và nước tương vào. Tôi cũng làm pizza." },
      { jp: "今、料理ができて、みんなで食べています。友達は歌を歌っています。私はギターを弾いています。とても楽しいです。料理の作り方も分かりました。", vi: "Bây giờ, món ăn đã xong, mọi người đang cùng ăn. Bạn tôi đang hát. Tôi đang chơi ghi-ta. Rất vui. Tôi cũng đã hiểu cách làm món ăn rồi." },
    ],
    questions: [
      { qJp: "まず、何をしましたか。", qVi: "Đầu tiên, bạn ấy đã làm gì?", options: [{ jp: "野菜を洗いました", vi: "Rửa rau" }, { jp: "駅へ友達を迎えに行きました", vi: "Ra ga đón bạn" }, { jp: "手を洗いました", vi: "Rửa tay" }, { jp: "ピザを作りました", vi: "Làm pizza" }], answer: 1, explain: "Đoạn 1: まず、駅へ友達を迎えに行きました. 迎えに行く là động từ riêng của Bài 7." },
      { qJp: "手を洗ってから、何をしましたか。", qVi: "Rửa tay xong rồi làm gì?", options: [{ jp: "料理を始めました", vi: "Bắt đầu nấu ăn" }, { jp: "家へ帰りました", vi: "Về nhà" }, { jp: "歌を歌いました", vi: "Hát" }, { jp: "肉を切りました", vi: "Cắt thịt" }], answer: 0, explain: "Đoạn 1: 手を洗ってから、料理を始めました. Mẫu V-てから = làm A xong rồi mới làm B." },
      { qJp: "友達は何を頼みましたか。", qVi: "Người bạn đã nhờ những việc gì?", options: [{ jp: "歌ってくださいと頼みました", vi: "Nhờ hát" }, { jp: "野菜を洗って、肉を切ってくださいと頼みました", vi: "Nhờ rửa rau và cắt thịt" }, { jp: "ギターを弾いてくださいと頼みました", vi: "Nhờ chơi ghi-ta" }, { jp: "辞書を貸してくださいと頼みました", vi: "Nhờ cho mượn từ điển" }], answer: 1, explain: "Đoạn 2 ghi lại lời nhờ vả bằng mẫu V-てください: 野菜を洗ってください。肉を切ってください." },
      { qJp: "今、みんなは何をしていますか。", qVi: "Bây giờ mọi người đang làm gì?", options: [{ jp: "料理を作っています", vi: "Đang nấu ăn" }, { jp: "食べています", vi: "Đang ăn" }, { jp: "迎えに行っています", vi: "Đang đi đón" }, { jp: "手伝っています", vi: "Đang phụ giúp" }], answer: 1, explain: "Đoạn 3: みんなで食べています. V-ています ở đây chỉ hành động đang tiến hành." },
    ],
  },
  {
    id: "r7-3", lesson: 7,
    titleJp: "料理の作り方とお願い", titleVi: "Cách nấu ăn và những lời nhờ vả",
    intro: "Đoạn văn hướng dẫn cách nấu một món ăn đơn giản, kèm các câu xin phép và nhờ vả thường dùng trong bếp.",
    grammarTitles: ["Xin phép: V-て も いいですか", "Cách làm: V-ます bỏ ます ＋ 方", "Vẫn chưa làm: まだ V-て いません · もう V-ました", "Rủ rê, đề nghị: ませんか · ましょう · ましょうか · ちょっと…", "Nhờ / yêu cầu: V-て ください", "Cách chia thể て"],
    vocabIds: ["w35", "w278", "w291", "w295", "w341", "w345", "w347", "w386", "w458", "w459", "w524", "w525", "w537", "w550", "w556", "w558", "w575", "w576", "w583", "w588", "w595", "w679", "w680", "w702"],
    verbIds: ["v29", "v31", "v35", "v43", "v45", "v46", "v47", "v49", "v51"],
    paragraphs: [
      { jp: "今日は友達に料理の作り方を教えます。まず、冷蔵庫から野菜と肉を出します。野菜の洗い方は簡単です。水でよく洗ってください。それから、小さく切ってください。", vi: "Hôm nay tôi dạy bạn cách nấu ăn. Đầu tiên, lấy rau và thịt từ tủ lạnh ra. Cách rửa rau rất đơn giản. Hãy rửa kỹ bằng nước. Sau đó, hãy cắt nhỏ." },
      { jp: "「たばこを吸ってもいいですか」と友達が聞きました。「いいえ、ここでは吸わないでください」と私は言いました。「窓を開けてもいいですか」「いいですよ。開けてください」。", vi: "Bạn tôi hỏi “Hút thuốc có được không?”. Tôi nói “Không, ở đây xin đừng hút”. “Mở cửa sổ có được không?” “Được chứ. Cứ mở đi”." },
      { jp: "料理はもうできましたか。いいえ、まだできていません。あと10分くらいです。一緒に歌を歌いませんか。ギターも弾きましょう。電話をかけてもいいですか。友達を呼びましょう。", vi: "Món ăn đã xong chưa? Chưa, vẫn chưa xong. Khoảng 10 phút nữa. Cùng hát một bài không? Cũng chơi ghi-ta nhé. Gọi điện thoại có được không? Gọi bạn đến nhé." },
    ],
    questions: [
      { qJp: "まず、冷蔵庫から何を出しますか。", qVi: "Đầu tiên, lấy gì từ tủ lạnh ra?", options: [{ jp: "野菜と肉です", vi: "Rau và thịt" }, { jp: "砂糖と塩です", vi: "Đường và muối" }, { jp: "コップとお皿です", vi: "Cốc và đĩa" }, { jp: "辞書と本です", vi: "Từ điển và sách" }], answer: 0, explain: "Đoạn 1: 冷蔵庫から野菜と肉を出します. Lấy ra khỏi nơi chứa dùng から + 出します." },
      { qJp: "ここでたばこを吸ってもいいですか。", qVi: "Ở đây hút thuốc có được không?", options: [{ jp: "はい、いいですよ", vi: "Được chứ" }, { jp: "いいえ、吸わないでください", vi: "Không, xin đừng hút" }, { jp: "少々お待ちください", vi: "Xin đợi một chút" }, { jp: "分かりません", vi: "Không biết" }], answer: 1, explain: "Đoạn 2 từ chối phép: ここでは吸わないでください. Xin phép dùng V-てもいいですか." },
      { qJp: "料理はもうできましたか。", qVi: "Món ăn đã xong chưa?", options: [{ jp: "はい、もうできました", vi: "Rồi, đã xong" }, { jp: "いいえ、まだできていません", vi: "Chưa, vẫn chưa xong" }, { jp: "あと10分で食べます", vi: "10 phút nữa sẽ ăn" }, { jp: "作り方は簡単です", vi: "Cách làm đơn giản" }], answer: 1, explain: "Đoạn 3: まだできていません。あと10分くらいです." },
      { qJp: "「洗い方」の「方」はどういう意味ですか。", qVi: "Chữ 方 trong 洗い方 có nghĩa là gì?", options: [{ jp: " người", vi: "Người" }, { jp: " cách (làm)", vi: "Cách làm (V bỏ ます + 方 = cách ~)" }, { jp: " hướng", vi: "Hướng, phía" }, { jp: " nơi", vi: "Nơi chốn" }], answer: 1, explain: "V-ます bỏ ます + 方 tạo danh từ chỉ cách làm: 洗い方 = cách rửa, 作り方 = cách làm/nấu." },
    ],
  },
  {
    id: "r8-1", lesson: 8,
    titleJp: "私の家族", titleVi: "Gia đình của tôi",
    intro: "Đoạn văn giới thiệu gia đình: nơi ở, nghề nghiệp của bố mẹ, anh chị em và chú chó cưng của gia đình.",
    grammarTitles: ["V-て います: 4 cách dùng", "は và が", "に — thời điểm, đích đến, nơi tồn tại, người nhận", "で — nơi diễn ra hành động, phương tiện, dụng cụ"],
    vocabIds: ["w61", "w62", "w95", "w96", "w97", "w98", "w115", "w269", "w417", "w425", "w533", "w537", "w538"],
    verbIds: ["v52"],
    paragraphs: [
      { jp: "私はベトナムに住んでいます。今、家族と一緒に住んでいます。家族は5人です。父と母と兄と妹と私です。父は会社で働いています。母は病院で働いています。医者です。", vi: "Tôi sống ở Việt Nam. Hiện tôi đang sống cùng gia đình. Gia đình có 5 người: bố, mẹ, anh trai, em gái và tôi. Bố làm việc ở công ty. Mẹ làm việc ở bệnh viện. Mẹ là bác sĩ." },
      { jp: "兄は大学生です。経済を勉強しています。妹は高校生です。妹は毎日ノートに日記を書いています。私は日本語学校で日本語を教えています。先輩も後輩もいます。", vi: "Anh trai là sinh viên đại học. Anh đang học kinh tế. Em gái là học sinh cấp 3. Em gái mỗi ngày viết nhật ký vào vở. Tôi dạy tiếng Nhật ở trường tiếng Nhật. Cũng có đàn anh và đàn em." },
      { jp: "家に犬がいます。犬の名前はポチです。ポチは小さいですが、元気です。家族はみんなポチが好きです。週末は家族で公園へ行きます。ポチも一緒です。", vi: "Ở nhà có một chú chó. Tên của chó là Pochi. Pochi nhỏ nhưng khỏe mạnh, năng động. Mọi người trong gia đình đều thích Pochi. Cuối tuần, cả gia đình đi công viên. Pochi cũng đi cùng." },
    ],
    questions: [
      { qJp: "家族は何人ですか。", qVi: "Gia đình có mấy người?", options: [{ jp: "4人です", vi: "4 người" }, { jp: "5人です", vi: "5 người" }, { jp: "6人です", vi: "6 người" }, { jp: "3人です", vi: "3 người" }], answer: 1, explain: "Đoạn 1: 家族は5人です — bố, mẹ, anh trai, em gái và người viết." },
      { qJp: "母の仕事は何ですか。", qVi: "Mẹ làm nghề gì?", options: [{ jp: "教師です", vi: "Giáo viên" }, { jp: "会社員です", vi: "Nhân viên công ty" }, { jp: "医者です", vi: "Bác sĩ" }, { jp: "大学生です", vi: "Sinh viên đại học" }], answer: 2, explain: "Đoạn 1: 母は病院で働いています。医者です." },
      { qJp: "兄は何を勉強していますか。", qVi: "Anh trai đang học gì?", options: [{ jp: "日本語を勉強しています", vi: "Học tiếng Nhật" }, { jp: "経済を勉強しています", vi: "Học kinh tế" }, { jp: "英語を勉強しています", vi: "Học tiếng Anh" }, { jp: "歴史を勉強しています", vi: "Học lịch sử" }], answer: 1, explain: "Đoạn 2: 兄は大学生です。経済を勉強しています. V-ています diễn tả việc đang học (trạng thái tiếp diễn)." },
      { qJp: "ポチはどんな犬ですか。", qVi: "Pochi là chú chó như thế nào?", options: [{ jp: "大きくて、静かです", vi: "To và trầm lặng" }, { jp: "小さいですが、元気です", vi: "Nhỏ nhưng khỏe mạnh, năng động" }, { jp: "白くて、長いです", vi: "Trắng và dài" }, { jp: "茶色くて、短いです", vi: "Nâu và ngắn" }], answer: 1, explain: "Đoạn 3: ポチは小さいですが、元気です. が nối hai vế đối lập nhẹ “nhưng”." },
    ],
  },
  {
    id: "r8-2", lesson: 8,
    titleJp: "友達の紹介：外見と性格", titleVi: "Giới thiệu bạn: ngoại hình và tính cách",
    intro: "Đoạn văn miêu tả ngoại hình và tính cách của hai người bạn cùng phòng, dùng mẫu nối tính từ của Bài 8.",
    grammarTitles: ["Nối tính từ / danh từ: A-くて · A な ／ N で", "Nối và đối lập: そして · それから · が · でも · は〜が", "は và が", "Giờ, ngày, giá và số đếm"],
    vocabIds: ["w60", "w400", "w401", "w403", "w405", "w407", "w410", "w418", "w419", "w421", "w422", "w424", "w426", "w427", "w428", "w430", "w431", "w432", "w433", "w435", "w460", "w489"],
    verbIds: [],
    paragraphs: [
      { jp: "私のルームメイトは2人います。1人はケンさんです。ケンさんは背が高くて、ハンサムです。髪は短くて、黒いです。目は大きくて、顔は明るいです。性格は親切で、優しいです。", vi: "Bạn cùng phòng của tôi có 2 người. Một người là bạn Ken. Bạn Ken cao và đẹp trai. Tóc ngắn và đen. Mắt to và gương mặt tươi tắn. Tính cách tốt bụng và hiền lành." },
      { jp: "もう1人はミンさんです。ミンさんは背が低くて、かわいいです。髪は長くて、茶色いです。ミンさんはまじめで、頭がいいです。日本語が上手です。ピアノも上手です。", vi: "Người còn lại là bạn Min. Bạn Min thấp và dễ thương. Tóc dài và màu nâu. Bạn Min chăm chỉ, nghiêm túc và thông minh. Giỏi tiếng Nhật. Chơi piano cũng giỏi." },
      { jp: "ケンさんはおもしろくて、素敵な人です。でも、時々うるさいです。ミンさんは静かで、きれい好きです。2人とも私の大切な友達です。誕生日はケンさんが5月、ミンさんが12月です。", vi: "Bạn Ken thú vị, là người tuyệt vời. Nhưng thỉnh thoảng hơi ồn ào. Bạn Min trầm lặng và thích sạch sẽ. Cả hai đều là bạn quan trọng của tôi. Sinh nhật của Ken là tháng 5, của Min là tháng 12." },
    ],
    questions: [
      { qJp: "ケンさんはどんな人ですか。", qVi: "Bạn Ken là người như thế nào?", options: [{ jp: "背が低くて、静かです", vi: "Thấp và trầm lặng (đó là Min)" }, { jp: "背が高くて、ハンサムです", vi: "Cao và đẹp trai" }, { jp: "髪が長くて、茶色いです", vi: "Tóc dài và nâu (đó là Min)" }, { jp: "まじめで、頭がいいです", vi: "Chăm chỉ và thông minh (đó là Min)" }], answer: 1, explain: "Đoạn 1 miêu tả Ken: 背が高くて、ハンサムです. Tính từ い nối bằng くて." },
      { qJp: "ミンさんの性格はどうですか。", qVi: "Tính cách của bạn Min thế nào?", options: [{ jp: "おもしろくて、うるさいです", vi: "Thú vị và ồn ào (đó là Ken)" }, { jp: "まじめで、頭がいいです", vi: "Chăm chỉ, nghiêm túc và thông minh" }, { jp: "親切で、優しいです", vi: "Tốt bụng và hiền (đó là Ken)" }, { jp: "元気で、明るいです", vi: "Khỏe mạnh và tươi tắn" }], answer: 1, explain: "Đoạn 2: ミンさんはまじめで、頭がいいです. Tính từ な nối câu bằng で." },
      { qJp: "ミンさんが上手なことは何ですか。", qVi: "Bạn Min giỏi những gì?", options: [{ jp: "日本語とピアノです", vi: "Tiếng Nhật và piano" }, { jp: "経済と英語です", vi: "Kinh tế và tiếng Anh" }, { jp: "料理と歌です", vi: "Nấu ăn và hát" }, { jp: "スポーツです", vi: "Thể thao" }], answer: 0, explain: "Đoạn 2: 日本語が上手です。ピアノも上手です. Năng lực thường đi với trợ từ が." },
      { qJp: "ケンさんの誕生日はいつですか。", qVi: "Sinh nhật của bạn Ken là khi nào?", options: [{ jp: "12月です", vi: "Tháng 12 (đó là Min)" }, { jp: "5月です", vi: "Tháng 5" }, { jp: "今日です", vi: "Hôm nay" }, { jp: "分かりません", vi: "Không biết" }], answer: 1, explain: "Đoạn 3 đối chiếu: 誕生日はケンさんが5月、ミンさんが12月です — đây là mẫu đối chiếu 〜は…が、〜は… bằng cách đổi trợ từ thành は." },
    ],
  },
  {
    id: "r8-3", lesson: 8,
    titleJp: "誕生日のプレゼント", titleVi: "Quà sinh nhật",
    intro: "Đoạn văn kể chuyện tặng và nhận quà sinh nhật: ai tặng gì cho ai, ai nhận được gì — trọng tâm là あげます・もらいます・くれます.",
    grammarTitles: ["あげます · もらいます · くれます", "Cách chia thể て", "V-て います: 4 cách dùng", "Nối tính từ / danh từ: A-くて · A な ／ N で", "に — thời điểm, đích đến, nơi tồn tại, người nhận"],
    vocabIds: ["w263", "w303", "w384", "w387", "w388", "w389", "w416", "w421", "w430", "w431", "w489", "w490", "w559", "w560", "w561", "w563", "w683"],
    verbIds: ["v54", "v55", "v56", "v58"],
    paragraphs: [
      { jp: "今日は妹の誕生日です。私は妹に花をあげました。花はピンクで、きれいです。兄は妹にチョコレートをあげました。母は妹にネックレスをくれました。妹はとても喜んでいます。", vi: "Hôm nay là sinh nhật của em gái tôi. Tôi tặng hoa cho em gái. Hoa màu hồng và đẹp. Anh trai tặng sô-cô-la cho em gái. Mẹ tặng vòng cổ cho em gái (của tôi). Em gái đang rất vui." },
      { jp: "妹は友達からプレゼントをもらいました。友達は妹にカードと手紙をくれました。妹は「ありがとう」と言いました。私は妹から手紙をもらいました。手紙は短いですが、優しい言葉です。", vi: "Em gái nhận được quà từ bạn. Người bạn tặng thiệp và thư cho em gái (của tôi). Em gái nói “Cảm ơn”. Tôi nhận được thư từ em gái. Bức thư ngắn nhưng là những lời hiền dịu." },
      { jp: "夜は家族で食事をしました。私は妹に電話しました。妹は「今日は素敵な日でした」と言いました。もうすぐクリスマスです。次は私がプレゼントをあげます。妹は何をくれますか。楽しみです。", vi: "Buổi tối, cả gia đình cùng ăn. Tôi gọi điện cho em gái. Em gái nói “Hôm nay là một ngày tuyệt vời”. Sắp đến Giáng sinh rồi. Lần tới tôi sẽ tặng quà. Em gái sẽ tặng tôi cái gì nhỉ? Thật mong chờ." },
    ],
    questions: [
      { qJp: "リンさんは妹に何をあげましたか。", qVi: "Bạn Linh đã tặng em gái cái gì?", options: [{ jp: "チョコレートです", vi: "Sô-cô-la (đó là anh trai tặng)" }, { jp: "花です", vi: "Hoa" }, { jp: "ネックレスです", vi: "Vòng cổ (đó là mẹ tặng)" }, { jp: "カードです", vi: "Thiệp (đó là bạn tặng)" }], answer: 1, explain: "Đoạn 1: 私は妹に花をあげました. Mình cho người khác dùng あげます, người nhận đi với に." },
      { qJp: "妹は友達から何をもらいましたか。", qVi: "Em gái đã nhận được gì từ bạn?", options: [{ jp: "プレゼントです", vi: "Quà (nói chung)" }, { jp: "花とチョコレートです", vi: "Hoa và sô-cô-la" }, { jp: "電話です", vi: "Cuộc điện thoại" }, { jp: "ネックレスです", vi: "Vòng cổ" }], answer: 0, explain: "Đoạn 2: 妹は友達からプレゼントをもらいました. Nhận từ ai đó dùng から + もらいます; câu hỏi hỏi vật nhận được nói chung trong đoạn này là プレゼント (thiệp và thư là chi tiết của món quà đó)." },
      { qJp: "「母は妹にネックレスをくれました」の「くれました」はなぜ使いますか。", qVi: "Vì sao câu “Mẹ tặng vòng cổ cho em gái” dùng くれました?", options: [{ jp: "妹は家族の外の人だからです", vi: "Vì em gái là người ngoài gia đình" }, { jp: "妹は「私」の家族（身内）だからです", vi: "Vì em gái là người nhà của “tôi” — người khác cho người thuộc phía mình thì dùng くれます" }, { jp: "ネックレスが高いからです", vi: "Vì vòng cổ đắt" }, { jp: "誕生日だからです", vi: "Vì là sinh nhật" }], answer: 1, explain: "くれます dùng khi người ngoài cho tôi hoặc cho người nhà của tôi. Em gái là 身内 của người nói nên mẹ → em gái vẫn dùng くれました." },
      { qJp: "妹からもらった手紙はどうですか。", qVi: "Bức thư nhận từ em gái thế nào?", options: [{ jp: "長くて、難しいです", vi: "Dài và khó" }, { jp: "短いですが、優しい言葉です", vi: "Ngắn nhưng là lời hiền dịu" }, { jp: "ピンクで、きれいです", vi: "Hồng và đẹp (đó là hoa)" }, { jp: "素敵な日です", vi: "Là một ngày tuyệt vời" }], answer: 1, explain: "Đoạn 2: 手紙は短いですが、優しい言葉です. Tính từ い 短い giữ nguyên khi nối bằng が." },
    ],
  },
  {
    id: "r9-1", lesson: 9,
    titleJp: "私の趣味", titleVi: "Sở thích của tôi",
    intro: "Đoạn văn giới thiệu các sở thích của người viết bằng mẫu 趣味は V-ることです: vẽ tranh, bơi lội, sưu tầm tem và xem phim.",
    grammarTitles: ["Sở thích: 趣味は V-る こと です", "Có thể làm: N が できます · V-る こと が できます", "Cách chia thể từ điển", "Từ để hỏi"],
    vocabIds: ["w436", "w447", "w461", "w464", "w466", "w468", "w471", "w564", "w577", "w578", "w596", "w637", "w686"],
    verbIds: ["v59", "v60", "v61", "v66", "v68"],
    paragraphs: [
      { jp: "私の趣味は絵を描くことです。週末はいつも絵を描きます。海の絵や山の絵を描きます。絵を描くことが大好きです。友達は私の絵を見て、「すごい」と言います。", vi: "Sở thích của tôi là vẽ tranh. Cuối tuần tôi luôn vẽ tranh. Tôi vẽ tranh biển và tranh núi. Tôi rất thích vẽ tranh. Bạn tôi xem tranh của tôi và nói “Tuyệt vời”." },
      { jp: "もう一つの趣味は泳ぐことです。私は泳ぐことができます。プールで週に3回泳ぎます。ダイビングもできます。海で泳ぐことはとても楽しいです。", vi: "Một sở thích nữa là bơi lội. Tôi biết bơi. Tôi bơi ở bể bơi 3 lần một tuần. Tôi cũng biết lặn biển. Bơi ở biển rất vui." },
      { jp: "切手を集めることも好きです。色々な国の切手があります。漫画を読むことも好きです。小説も読みます。ドラマを見ることも好きです。趣味は色々あります。", vi: "Tôi cũng thích sưu tầm tem. Tôi có tem của nhiều nước. Tôi cũng thích đọc truyện tranh. Tôi cũng đọc tiểu thuyết. Tôi cũng thích xem phim truyền hình. Sở thích của tôi có nhiều loại." },
    ],
    questions: [
      { qJp: "リンさんの趣味は何ですか。", qVi: "Sở thích của bạn Linh là gì?", options: [{ jp: "絵を描くことです", vi: "Vẽ tranh" }, { jp: "歌を歌うことです", vi: "Hát" }, { jp: "釣りをすることです", vi: "Câu cá" }, { jp: "書道をすることです", vi: "Thư pháp" }], answer: 0, explain: "Đoạn 1: 私の趣味は絵を描くことです. Sở thích là hành động thì dùng thể từ điển + ことです." },
      { qJp: "プールで週に何回泳ぎますか。", qVi: "Bạn ấy bơi ở bể bơi mấy lần một tuần?", options: [{ jp: "週に2回です", vi: "2 lần/tuần" }, { jp: "週に3回です", vi: "3 lần/tuần" }, { jp: "毎日です", vi: "Mỗi ngày" }, { jp: "週に1回です", vi: "1 lần/tuần" }], answer: 1, explain: "Đoạn 2: プールで週に3回泳ぎます." },
      { qJp: "リンさんができることは何ですか。", qVi: "Bạn Linh biết/có thể làm những gì?", options: [{ jp: "運転することです", vi: "Lái xe" }, { jp: "泳ぐこととダイビングです", vi: "Bơi và lặn biển" }, { jp: "ダンスです", vi: "Khiêu vũ" }, { jp: "釣りです", vi: "Câu cá" }], answer: 1, explain: "Đoạn 2: 泳ぐことができます。ダイビングもできます. Khả năng dùng V-ることができます." },
      { qJp: "切手はどこの国の物がありますか。", qVi: "Tem có của những nước nào?", options: [{ jp: "日本の物だけです", vi: "Chỉ của Nhật" }, { jp: "色々な国の物があります", vi: "Có của nhiều nước" }, { jp: "ベトナムの物だけです", vi: "Chỉ của Việt Nam" }, { jp: "ありません", vi: "Không có" }], answer: 1, explain: "Đoạn 3: 色々な国の切手があります." },
    ],
  },
  {
    id: "r9-2", lesson: 9,
    titleJp: "クラブの案内", titleVi: "Thông tin câu lạc bộ ở trường",
    intro: "Đoạn thông báo về các câu lạc bộ và lớp học ở trường: cách đăng ký, địa điểm quầy tiếp nhận và các hoạt động có thể tham gia.",
    grammarTitles: ["Nối câu bằng thể て: V-て, V-て, …", "Có thể làm: N が できます · V-る こと が できます", "Giờ, ngày, giá và số đếm", "Từ để hỏi"],
    vocabIds: ["w99", "w137", "w160", "w186", "w315", "w375", "w388", "w391", "w392", "w393", "w469", "w470", "w493", "w494", "w495", "w496", "w541", "w542", "w596", "w666"],
    verbIds: ["v65", "v66", "v67"],
    paragraphs: [
      { jp: "学校には色々なクラブがあります。ダンスクラブ、書道教室、料理クラブがあります。学生は好きなクラブに参加することができます。申し込みは受付でします。", vi: "Ở trường có nhiều câu lạc bộ. Có câu lạc bộ khiêu vũ, lớp thư pháp, câu lạc bộ nấu ăn. Sinh viên có thể tham gia câu lạc bộ mình thích. Việc đăng ký làm ở quầy tiếp nhận." },
      { jp: "申し込みの仕方は簡単です。受付へ行って、名前と住所と電話番号を書いて、カードをもらいます。それから、パンフレットを読んで、好きな日を選びます。宿題ではありませんから、安心してください。", vi: "Cách đăng ký rất đơn giản. Đến quầy tiếp nhận, viết tên, địa chỉ và số điện thoại, rồi nhận thẻ. Sau đó, đọc tờ rơi và chọn ngày mình thích. Không phải bài tập về nhà đâu nên cứ yên tâm." },
      { jp: "クラブは週に2回あります。1回は2時間です。イベントやコンテストもあります。外国人登録証とカードを持って来てください。分からないことは受付の人に聞いてください。どうやって申し込みますか。受付で聞くことができます。", vi: "Câu lạc bộ sinh hoạt 2 lần một tuần. Mỗi lần 2 tiếng. Cũng có sự kiện và cuộc thi. Hãy mang theo thẻ đăng ký người nước ngoài và thẻ (câu lạc bộ). Điều gì không hiểu, hãy hỏi người ở quầy tiếp nhận. Đăng ký bằng cách nào? Bạn có thể hỏi ở quầy tiếp nhận." },
    ],
    questions: [
      { qJp: "申し込みはどこでしますか。", qVi: "Đăng ký ở đâu?", options: [{ jp: "食堂でします", vi: "Ở nhà ăn" }, { jp: "受付でします", vi: "Ở quầy tiếp nhận" }, { jp: "教室でします", vi: "Ở lớp học" }, { jp: "家でします", vi: "Ở nhà" }], answer: 1, explain: "Đoạn 1: 申し込みは受付でします." },
      { qJp: "受付で何を書きますか。", qVi: "Ở quầy tiếp nhận, phải viết những gì?", options: [{ jp: "名前と住所と電話番号です", vi: "Tên, địa chỉ và số điện thoại" }, { jp: "宿題です", vi: "Bài tập về nhà" }, { jp: "趣味です", vi: "Sở thích" }, { jp: "パンフレットです", vi: "Tờ rơi" }], answer: 0, explain: "Đoạn 2 liệt kê bằng thể て nối tiếp: 名前と住所と電話番号を書いて、カードをもらいます." },
      { qJp: "クラブは週に何回ありますか。", qVi: "Câu lạc bộ sinh hoạt mấy lần một tuần?", options: [{ jp: "週に3回です", vi: "3 lần/tuần" }, { jp: "週に2回です", vi: "2 lần/tuần" }, { jp: "週に1回です", vi: "1 lần/tuần" }, { jp: "毎日です", vi: "Mỗi ngày" }], answer: 1, explain: "Đoạn 3: クラブは週に2回あります。1回は2時間です." },
      { qJp: "持って来る物は何ですか。", qVi: "Cần mang theo những gì?", options: [{ jp: "宿題と本です", vi: "Bài tập và sách" }, { jp: "外国人登録証とカードです", vi: "Thẻ đăng ký người nước ngoài và thẻ câu lạc bộ" }, { jp: "パンフレットとお菓子です", vi: "Tờ rơi và bánh kẹo" }, { jp: "住所と電話番号です", vi: "Địa chỉ và số điện thoại (đó là thứ phải viết, không phải mang theo)" }], answer: 1, explain: "Đoạn 3: 外国人登録証とカードを持って来てください." },
    ],
  },
  {
    id: "r9-3", lesson: 9,
    titleJp: "週末の過ごし方", titleVi: "Cách trải qua cuối tuần",
    intro: "Đoạn văn kể cách trải qua cuối tuần của người viết với các phó từ tần suất: luôn đi bơi, thường xem phim, thỉnh thoảng câu cá, hoàn toàn không chơi game.",
    grammarTitles: ["Tần suất: いつも → 全然 · 〜に 〜回", "Sở thích: 趣味は V-る こと です", "Nối câu bằng thể て: V-て, V-て, …", "Giờ, ngày, giá và số đếm"],
    vocabIds: ["w99", "w137", "w160", "w163", "w436", "w461", "w462", "w463", "w464", "w467", "w468", "w470", "w540", "w577", "w684", "w686", "w687", "w689", "w703"],
    verbIds: ["v59", "v63"],
    paragraphs: [
      { jp: "私の趣味は映画を見ることです。週末はいつも映画を見ます。アクション映画が好きです。クラシック音楽を聞いて、漫画を読んで、夜はドラマを見ます。", vi: "Sở thích của tôi là xem phim. Cuối tuần tôi luôn xem phim. Tôi thích phim hành động. Tôi nghe nhạc cổ điển, đọc truyện tranh, và buổi tối xem phim truyền hình." },
      { jp: "土曜日はよくプールへ行きます。週に2回泳ぎます。時々友達と釣りをします。釣りは月に1回くらいです。最近はダンスを習っています。ダンスは週に1回です。", vi: "Thứ bảy tôi thường đi bể bơi. Tôi bơi 2 lần một tuần. Thỉnh thoảng tôi câu cá với bạn. Câu cá khoảng 1 lần một tháng. Gần đây tôi đang học khiêu vũ. Khiêu vũ 1 lần một tuần." },
      { jp: "ゲームは全然しません。宿題は時々忘れます。でも、日本語の勉強は毎日します。本を3冊読んで、単語を覚えて、早く寝ます。それが私の週末です。", vi: "Tôi hoàn toàn không chơi game. Bài tập thì thỉnh thoảng tôi quên. Nhưng việc học tiếng Nhật thì ngày nào tôi cũng làm. Tôi đọc 3 cuốn sách, học thuộc từ vựng, rồi đi ngủ sớm. Đó là cuối tuần của tôi." },
    ],
    questions: [
      { qJp: "週末はいつも何をしますか。", qVi: "Cuối tuần bạn ấy luôn làm gì?", options: [{ jp: "映画を見ます", vi: "Xem phim" }, { jp: "釣りをします", vi: "Câu cá (chỉ thỉnh thoảng)" }, { jp: "ゲームをします", vi: "Chơi game (hoàn toàn không)" }, { jp: "ダンスを習います", vi: "Học khiêu vũ (1 lần/tuần)" }], answer: 0, explain: "Đoạn 1: 週末はいつも映画を見ます. いつも = 100%, mức tần suất cao nhất." },
      { qJp: "釣りはどのくらいしますか。", qVi: "Câu cá với tần suất thế nào?", options: [{ jp: "週に2回です", vi: "2 lần/tuần (đó là bơi)" }, { jp: "月に1回くらいです", vi: "Khoảng 1 lần/tháng" }, { jp: "毎日です", vi: "Mỗi ngày" }, { jp: "全然しません", vi: "Hoàn toàn không (đó là game)" }], answer: 1, explain: "Đoạn 2: 時々友達と釣りをします。釣りは月に1回くらいです." },
      { qJp: "全然しないことは何ですか。", qVi: "Việc hoàn toàn không làm là gì?", options: [{ jp: "宿題です", vi: "Bài tập (thỉnh thoảng quên, không phải không làm)" }, { jp: "日本語の勉強です", vi: "Học tiếng Nhật (làm mỗi ngày)" }, { jp: "ゲームです", vi: "Chơi game" }, { jp: "読書です", vi: "Đọc sách" }], answer: 2, explain: "Đoạn 3: ゲームは全然しません. 全然 đi với phủ định, chỉ mức 0%." },
      { qJp: "本を何冊読みますか。", qVi: "Bạn ấy đọc mấy cuốn sách?", options: [{ jp: "2冊です", vi: "2 cuốn" }, { jp: "3冊です", vi: "3 cuốn" }, { jp: "1冊です", vi: "1 cuốn" }, { jp: "10冊です", vi: "10 cuốn" }], answer: 1, explain: "Đoạn 3: 本を3冊読んで… Sách đếm bằng đơn vị 冊." },
    ],
  },
  {
    id: "r10-1", lesson: 10,
    titleJp: "動物園の歩き方", titleVi: "Cách đi tham quan vườn bách thú",
    intro: "Đoạn hướng dẫn tham quan vườn bách thú bằng xe buýt: tập trung ở cổng, đi thẳng, rẽ ở góc và những con vật nhìn thấy được.",
    grammarTitles: ["を ＋ động từ di chuyển · に 入れます / から 出します", "Nhìn thấy, nghe thấy: N が 見えます / 聞こえます", "V-て います: 4 cách dùng", "Đi làm gì rồi quay lại: V-て 来ます"],
    vocabIds: ["w50", "w52", "w164", "w212", "w213", "w226", "w227", "w228", "w232", "w233", "w239", "w265", "w270", "w271", "w272", "w273", "w275", "w316", "w376", "w396", "w411", "w507", "w508", "w509", "w510", "w528", "w529", "w597", "w598"],
    verbIds: ["v73", "v74", "v75", "v77", "v78", "v79", "v85", "v89", "v90"],
    paragraphs: [
      { jp: "皆さん、入り口に集合してください。9時に入り口の前に集まります。バスツアーのお客さんは30人います。まず、動物園の中を歩きます。道をまっすぐ行って、2つ目の角を右に曲がります。", vi: "Mọi người, xin hãy tập trung ở cửa vào. 9 giờ chúng ta tập trung trước cửa vào. Khách của chuyến du lịch xe buýt có 30 người. Đầu tiên, chúng ta đi bộ trong vườn bách thú. Đi thẳng theo con đường, rồi rẽ phải ở góc thứ hai." },
      { jp: "橋を渡ると、パンダが見えます。パンダはバナナを食べています。ゾウも見えます。サルは木の上にいます。鳥の声が聞こえます。ペンギンのプールも見えます。", vi: "Qua cầu thì sẽ nhìn thấy gấu trúc. Gấu trúc đang ăn chuối. Cũng nhìn thấy voi. Khỉ ở trên cây. Nghe thấy tiếng chim hót. Cũng nhìn thấy hồ của chim cánh cụt." },
      { jp: "観覧車の近くに食堂があります。おなかがすきましたか。のどがかわきましたか。食堂で昼ご飯を食べて来ます。荷物はバスの中に入れてください。ごみは捨てないでください。", vi: "Gần vòng đu quay có nhà ăn. Mọi người đói bụng chưa? Khát nước chưa? Chúng ta sẽ đi ăn trưa ở nhà ăn rồi quay lại. Hành lý xin hãy cho vào trong xe buýt. Rác xin đừng vứt bừa." },
    ],
    questions: [
      { qJp: "何時に入り口に集まりますか。", qVi: "Mấy giờ tập trung ở cửa vào?", options: [{ jp: "9時です", vi: "9 giờ" }, { jp: "10時です", vi: "10 giờ" }, { jp: "2時です", vi: "2 giờ" }, { jp: "30分です", vi: "30 phút" }], answer: 0, explain: "Đoạn 1: 9時に入り口の前に集まります. 30 là số khách, không phải giờ." },
      { qJp: "橋を渡ると、何が見えますか。", qVi: "Qua cầu thì nhìn thấy gì?", options: [{ jp: "観覧車です", vi: "Vòng đu quay" }, { jp: "パンダです", vi: "Gấu trúc" }, { jp: "食堂です", vi: "Nhà ăn" }, { jp: "コアラです", vi: "Gấu Koala" }], answer: 1, explain: "Đoạn 2: 橋を渡ると、パンダが見えます. Thứ tự nhiên lọt vào mắt dùng が見えます." },
      { qJp: "鳥の声はどうですか。", qVi: "Tiếng chim thì thế nào?", options: [{ jp: "見えます", vi: "Nhìn thấy" }, { jp: "聞こえます", vi: "Nghe thấy" }, { jp: "食べています", vi: "Đang ăn" }, { jp: "集まります", vi: "Tập trung" }], answer: 1, explain: "Đoạn 2: 鳥の声が聞こえます. Âm thanh tự lọt vào tai dùng が聞こえます, khác với 声が見えます (sai)." },
      { qJp: "荷物はどうしますか。", qVi: "Hành lý phải làm thế nào?", options: [{ jp: "バスの中に入れます", vi: "Cho vào trong xe buýt" }, { jp: "捨てます", vi: "Vứt đi" }, { jp: "橋の下に置きます", vi: "Để dưới cầu" }, { jp: "持って帰ります", vi: "Mang về" }], answer: 0, explain: "Đoạn 3: 荷物はバスの中に入れてください. Cho vào nơi chứa dùng に + 入れます." },
    ],
  },
  {
    id: "r10-2", lesson: 10,
    titleJp: "動物園のお願いと注意", titleVi: "Lời nhắn và lưu ý ở vườn bách thú",
    intro: "Đoạn thông báo các quy định ở vườn bách thú: việc được làm, việc xin đừng làm và những thay đổi khi trời tối dần.",
    grammarTitles: ["Xin phép: V-て も いいですか", "Xin đừng: V-ない で ください", "Cách chia thể ない", "Trở nên: A-く / A な・N に なります", "Phó từ diễn biến: もう · まだ · なかなか · だんだん"],
    vocabIds: ["w53", "w212", "w230", "w265", "w271", "w274", "w276", "w396", "w411", "w528", "w593", "w600", "w638", "w655", "w656", "w692", "w705"],
    verbIds: ["v85", "v87", "v88", "v89"],
    paragraphs: [
      { jp: "動物園では色々なことができます。写真を撮ってもいいです。動物にえさをやってもいいですか。いいえ、えさをやらないでください。危ないです。ごみを捨てないでください。大切な動物園です。", vi: "Ở vườn bách thú có thể làm nhiều việc. Chụp ảnh thì được. Cho động vật ăn có được không? Không, xin đừng cho ăn. Nguy hiểm đấy. Xin đừng vứt rác. Đây là vườn bách thú quan trọng." },
      { jp: "子供たちはまだ遊んでいます。もうすぐ5時になります。だんだん暗くなります。そろそろ出口へ行きましょう。おなかがすいた人は食堂へ行ってください。", vi: "Các em nhỏ vẫn đang chơi. Sắp đến 5 giờ rồi. Trời dần dần tối. Đến lúc đi ra cửa ra rồi. Ai đói bụng thì hãy đến nhà ăn." },
      { jp: "クマはもう寝ていますか。いいえ、まだ寝ていません。パンダはなかなか出て来ません。他の動物は元気です。迷惑ですから、大きい声を出さないでください。静かに見てください。", vi: "Gấu đã ngủ chưa? Chưa, vẫn chưa ngủ. Gấu trúc mãi mà không chịu ra. Các con vật khác thì khỏe. Vì sẽ làm phiền nên xin đừng nói to. Hãy xem một cách yên lặng." },
    ],
    questions: [
      { qJp: "動物にえさをやってもいいですか。", qVi: "Cho động vật ăn có được không?", options: [{ jp: "はい、いいですよ", vi: "Được chứ" }, { jp: "いいえ、やらないでください", vi: "Không, xin đừng cho ăn" }, { jp: "少々お待ちください", vi: "Xin đợi một chút" }, { jp: "大丈夫です", vi: "Không sao" }], answer: 1, explain: "Đoạn 1 từ chối: えさをやらないでください。危ないです. Mẫu xin đừng là V-ないでください." },
      { qJp: "5時になると、どうなりますか。", qVi: "Đến 5 giờ thì sẽ thế nào?", options: [{ jp: "明るくなります", vi: "Trời sáng lên" }, { jp: "だんだん暗くなります", vi: "Trời dần dần tối" }, { jp: "静かになります", vi: "Trở nên yên tĩnh" }, { jp: "暑くなります", vi: "Trở nên nóng" }], answer: 1, explain: "Đoạn 2: だんだん暗くなります. Tính từ い đổi trạng thái: A-くなります." },
      { qJp: "クマはもう寝ていますか。", qVi: "Gấu đã ngủ chưa?", options: [{ jp: "はい、もう寝ています", vi: "Rồi, đã ngủ" }, { jp: "いいえ、まだ寝ていません", vi: "Chưa, vẫn chưa ngủ" }, { jp: "なかなか寝ません", vi: "Mãi không ngủ" }, { jp: "もうすぐ寝ます", vi: "Sắp ngủ" }], answer: 1, explain: "Đoạn 3: まだ寝ていません — mẫu “vẫn chưa” của Bài 10." },
      { qJp: "どうして大きい声を出してはいけませんか。", qVi: "Vì sao không được nói to?", options: [{ jp: "暗いからです", vi: "Vì tối" }, { jp: "迷惑だからです", vi: "Vì sẽ làm phiền" }, { jp: "疲れるからです", vi: "Vì sẽ mệt" }, { jp: "大切だからです", vi: "Vì quan trọng" }], answer: 1, explain: "Đoạn 3: 迷惑ですから、大きい声を出さないでください." },
    ],
  },
  {
    id: "r10-3", lesson: 10,
    titleJp: "バスツアーの一日", titleVi: "Một ngày của chuyến du lịch xe buýt",
    intro: "Đoạn nhật ký kể một ngày đi tour xe buýt: đến muộn, tìm đồ thất lạc, ngắm cảnh trên đường và trở về khi mệt.",
    grammarTitles: ["を — đối tượng của động từ", "V-て います: 4 cách dùng", "Có thể làm: N が できます · V-る こと が できます", "Vẫn chưa làm: まだ V-て いません · もう V-ました", "Đi làm gì rồi quay lại: V-て 来ます", "Trở nên: A-く / A な・N に なります"],
    vocabIds: ["w50", "w212", "w265", "w271", "w272", "w394", "w510", "w529", "w530", "w590", "w597", "w598", "w599", "w600"],
    verbIds: ["v74", "v75", "v76", "v79", "v84", "v87", "v90", "v91"],
    paragraphs: [
      { jp: "今日はバスツアーの日です。私は少し遅れました。皆さんはもう集まっています。私は急いでバスに乗りました。友達はまだ来ていません。心配です。", vi: "Hôm nay là ngày đi tour xe buýt. Tôi đến muộn một chút. Mọi người đã tập trung rồi. Tôi vội lên xe buýt. Bạn tôi vẫn chưa đến. Thật lo lắng." },
      { jp: "バスの中で友達の傘を探しました。傘は席の下にありました。よかったです。窓から海が見えます。鳥の声も聞こえます。写真を撮ることができます。", vi: "Trong xe buýt, tôi tìm cái ô của bạn. Cái ô ở dưới ghế. May quá. Từ cửa sổ nhìn thấy biển. Cũng nghe thấy tiếng chim. Có thể chụp ảnh." },
      { jp: "午後は動物園を歩きました。パンダを見て来ました。お土産を買って来ました。みんな疲れました。のどがかわきました。だんだん静かになりました。いい一日でした。", vi: "Buổi chiều chúng tôi đi bộ trong vườn bách thú. Chúng tôi đi xem gấu trúc rồi quay lại. Chúng tôi đi mua quà lưu niệm rồi quay lại. Mọi người đều mệt. Khát nước. (Xe) dần dần trở nên yên lặng. Là một ngày tốt đẹp." },
    ],
    questions: [
      { qJp: "友達はもう来ていますか。", qVi: "Người bạn đã đến chưa?", options: [{ jp: "はい、もう来ています", vi: "Rồi, đã đến" }, { jp: "いいえ、まだ来ていません", vi: "Chưa, vẫn chưa đến" }, { jp: "遅れました", vi: "Đã đến muộn" }, { jp: "集まっています", vi: "Đang tập trung" }], answer: 1, explain: "Đoạn 1: 友達はまだ来ていません. Phân biệt もう〜ました (đã) và まだ〜ていません (vẫn chưa)." },
      { qJp: "傘はどこにありましたか。", qVi: "Cái ô ở đâu?", options: [{ jp: "窓の横です", vi: "Bên cạnh cửa sổ" }, { jp: "席の下です", vi: "Dưới ghế" }, { jp: "入り口です", vi: "Ở cửa vào" }, { jp: "食堂です", vi: "Ở nhà ăn" }], answer: 1, explain: "Đoạn 2: 傘は席の下にありました. Việc tìm kiếm dùng động từ 探します." },
      { qJp: "窓から何が見えますか。", qVi: "Từ cửa sổ nhìn thấy gì?", options: [{ jp: "海が見えます", vi: "Nhìn thấy biển" }, { jp: "山が見えます", vi: "Nhìn thấy núi" }, { jp: "観覧車が見えます", vi: "Nhìn thấy vòng đu quay" }, { jp: "橋が見えます", vi: "Nhìn thấy cầu" }], answer: 0, explain: "Đoạn 2: 窓から海が見えます。鳥の声も聞こえます." },
      { qJp: "午後は何をして来ましたか。", qVi: "Buổi chiều họ đã đi làm gì rồi quay lại?", options: [{ jp: "昼ご飯を食べて来ました", vi: "Đi ăn trưa rồi về" }, { jp: "パンダを見て、お土産を買って来ました", vi: "Đi xem gấu trúc và mua quà lưu niệm rồi về" }, { jp: "傘を探して来ました", vi: "Đi tìm ô rồi về" }, { jp: "集合して来ました", vi: "Đi tập trung rồi về" }], answer: 1, explain: "Đoạn 3: パンダを見て来ました。お土産を買って来ました. Mẫu V-て来ます = đi làm gì đó rồi quay lại." },
    ],
  },
  {
    id: "r11-1", lesson: 11,
    titleJp: "私の生活（日記）", titleVi: "Cuộc sống của tôi (nhật ký)",
    intro: "Một trang nhật ký viết bằng thể thường về cuộc sống một mình hiện tại: đi học mỗi ngày, đi dạo, xem tin tức và dần quen với cuộc sống mới.",
    grammarTitles: ["Bảng thể thường (普通形)", "V-て います: 4 cách dùng", "Khi …: とき", "Phó từ diễn biến: もう · まだ · なかなか · だんだん", "Một động từ, 5 thể"],
    vocabIds: ["w100", "w134", "w349", "w350", "w351", "w397", "w398", "w472", "w473", "w474", "w513", "w514", "w532", "w543", "w544", "w642", "w694", "w695", "w706"],
    verbIds: ["v92", "v93", "v96", "v98", "v104"],
    paragraphs: [
      { jp: "私は今、一人暮らしをしている。平日は大学に通っている。朝は7時に起きる。エアコンをつけて、ニュースを見る。それから、大学へ行く。授業が終わると、図書館で勉強する。", vi: "Bây giờ tôi đang sống một mình. Ngày thường tôi đi học ở trường đại học. Buổi sáng tôi dậy lúc 7 giờ. Bật điều hòa, xem tin tức. Sau đó đi đến trường đại học. Khi giờ học kết thúc, tôi học ở thư viện." },
      { jp: "夕方は公園を散歩する。ジョギングもする。オリンピックの選手のニュースを読むとき、元気が出る。夜は雑誌を読んだり、日記を書いたりする。", vi: "Buổi chiều tôi đi dạo ở công viên. Tôi cũng chạy bộ. Khi đọc tin tức về các tuyển thủ Olympic, tôi thấy có thêm năng lượng. Buổi tối tôi khi thì đọc tạp chí, khi thì viết nhật ký." },
      { jp: "初めは生活に慣れなかった。でも、だんだん慣れた。今はもう大丈夫だ。眠いときは早く寝る。なかなか寝られないときもある。でも、この生活が好きだ。", vi: "Ban đầu tôi không quen với cuộc sống (mới). Nhưng dần dần tôi đã quen. Bây giờ thì ổn rồi. Khi buồn ngủ tôi đi ngủ sớm. Cũng có lúc mãi không ngủ được. Nhưng tôi thích cuộc sống này." },
    ],
    questions: [
      { qJp: "今、リンさんはどんな生活をしていますか。", qVi: "Hiện tại bạn Linh sống cuộc sống thế nào?", options: [{ jp: "家族と住んでいます", vi: "Sống với gia đình" }, { jp: "一人暮らしをしています", vi: "Sống một mình" }, { jp: "友達と住んでいます", vi: "Sống với bạn" }, { jp: "寮に住んでいます", vi: "Sống ở ký túc xá" }], answer: 1, explain: "Đoạn 1 viết bằng thể thường: 一人暮らしをしている。平日は大学に通っている." },
      { qJp: "授業が終わると、何をしますか。", qVi: "Khi giờ học kết thúc, bạn ấy làm gì?", options: [{ jp: "散歩します", vi: "Đi dạo (đó là buổi chiều muộn)" }, { jp: "図書館で勉強します", vi: "Học ở thư viện" }, { jp: "日記を書きます", vi: "Viết nhật ký (đó là buổi tối)" }, { jp: "寝ます", vi: "Đi ngủ" }], answer: 1, explain: "Đoạn 1 dùng mẫu とき dạng rút gọn: 授業が終わると、図書館で勉強する." },
      { qJp: "夕方は何をしますか。", qVi: "Buổi chiều tối bạn ấy làm gì?", options: [{ jp: "公園を散歩したり、ジョギングしたりします", vi: "Đi dạo ở công viên, chạy bộ này nọ" }, { jp: "大学へ行きます", vi: "Đi đến trường" }, { jp: "ニュースを見ます", vi: "Xem tin tức (đó là buổi sáng)" }, { jp: "雑誌を読みます", vi: "Đọc tạp chí (đó là buổi tối)" }], answer: 0, explain: "Đoạn 2: 公園を散歩する。ジョギングもする." },
      { qJp: "初めの生活はどうでしたか。", qVi: "Cuộc sống ban đầu thế nào?", options: [{ jp: "すぐ慣れました", vi: "Quen ngay" }, { jp: "なかなか慣れませんでした", vi: "Mãi không quen được — về sau mới だんだん慣れた (dần dần quen)" }, { jp: "大好きでした", vi: "Rất thích" }, { jp: "厳しかったです", vi: "Nghiêm khắc" }], answer: 1, explain: "Đoạn 3: 初めは生活に慣れなかった。でも、だんだん慣れた. だんだん chỉ sự thay đổi dần dần." },
    ],
  },
  {
    id: "r11-2", lesson: 11,
    titleJp: "友達への手紙：前と今", titleVi: "Thư gửi bạn: trước đây và bây giờ",
    intro: "Một bức thư kể cho bạn nghe sự thay đổi từ khi nhập học đến nay: ngày xưa hay quên bài, bây giờ đã quen và bắt đầu cuộc sống mới sau khi chuyển nhà.",
    grammarTitles: ["Cách chia thể た", "Liệt kê hành động: V1-たり V2-たり します", "Khi …: とき", "Lý do: から · どうして · それで", "Nối và đối lập: そして · それから · が · でも · は〜が", "Mẫu câu theo từng thể"],
    vocabIds: ["w63", "w64", "w101", "w102", "w103", "w104", "w116", "w350", "w515", "w544", "w545", "w546", "w547", "w548", "w706", "w707"],
    verbIds: ["v96", "v97", "v99", "v101", "v102", "v105"],
    paragraphs: [
      { jp: "ケンさん、元気ですか。私は大学に入学したとき、とても心配でした。初めは宿題を忘れたり、授業に遅れたりしました。先生は厳しかったです。それで、毎日早く起きました。", vi: "Bạn Ken, bạn khỏe không? Khi tôi nhập học vào trường đại học, tôi rất lo lắng. Ban đầu tôi khi thì quên bài tập, khi thì đến lớp muộn. Thầy giáo rất nghiêm khắc. Vì thế, mỗi ngày tôi dậy sớm." },
      { jp: "今はもう慣れました。クラスメイトと話したり、作文を書いたりします。ひらがなはもう大丈夫です。会話も上手になりました。祖父に手紙を書きました。", vi: "Bây giờ tôi đã quen rồi. Tôi khi thì nói chuyện với bạn cùng lớp, khi thì viết tập làm văn. Chữ Hiragana thì giờ ổn rồi. Hội thoại cũng giỏi lên rồi. Tôi đã viết thư cho ông." },
      { jp: "先週、引越ししました。新しい部屋は店長の店の近くです。小学生のとき、私は店で働くことが夢でした。今は店でアルバイトを始めました。卒業したら、国へ帰ります。でも、今はこの生活を楽しみます。", vi: "Tuần trước, tôi đã chuyển nhà. Phòng mới ở gần cửa hàng của quản lý. Khi còn là học sinh tiểu học, ước mơ của tôi là làm việc ở cửa hàng. Bây giờ tôi đã bắt đầu làm thêm ở cửa hàng. Khi tốt nghiệp, tôi sẽ về nước. Nhưng bây giờ tôi tận hưởng cuộc sống này." },
    ],
    questions: [
      { qJp: "大学に入学したとき、どうでしたか。", qVi: "Khi nhập học, bạn ấy cảm thấy thế nào?", options: [{ jp: "とても心配でした", vi: "Rất lo lắng" }, { jp: "とても楽しかったです", vi: "Rất vui" }, { jp: "暇でした", vi: "Rảnh rỗi" }, { jp: "眠かったです", vi: "Buồn ngủ" }], answer: 0, explain: "Đoạn 1: 大学に入学したとき、とても心配でした. Sau とき, động từ ở thể た chỉ việc đã xảy ra trước." },
      { qJp: "初めはどんなことがありましたか。", qVi: "Ban đầu đã có những chuyện gì?", options: [{ jp: "宿題を忘れたり、授業に遅れたりしました", vi: "Khi thì quên bài tập, khi thì đến lớp muộn" }, { jp: "引越ししたり、卒業したりしました", vi: "Khi thì chuyển nhà, khi thì tốt nghiệp" }, { jp: "散歩したり、ジョギングしたりしました", vi: "Khi thì đi dạo, khi thì chạy bộ" }, { jp: "手紙を書いたり、電話したりしました", vi: "Khi thì viết thư, khi thì gọi điện" }], answer: 0, explain: "Đoạn 1 dùng mẫu liệt kê 〜たり〜たり: 宿題を忘れたり、授業に遅れたりしました." },
      { qJp: "どうして毎日早く起きましたか。", qVi: "Vì sao bạn ấy dậy sớm mỗi ngày?", options: [{ jp: "先生が厳しかったからです", vi: "Vì thầy giáo nghiêm khắc" }, { jp: "引越ししたからです", vi: "Vì đã chuyển nhà" }, { jp: "卒業したからです", vi: "Vì đã tốt nghiệp" }, { jp: "眠かったからです", vi: "Vì buồn ngủ" }], answer: 0, explain: "Đoạn 1: 先生は厳しかったです。それで、毎日早く起きました. それで nối kết quả của lý do phía trước." },
      { qJp: "小学生のときの夢は何でしたか。", qVi: "Ước mơ khi còn học tiểu học là gì?", options: [{ jp: "店で働くことです", vi: "Làm việc ở cửa hàng" }, { jp: "大学に入学することです", vi: "Nhập học đại học" }, { jp: "国へ帰ることです", vi: "Về nước" }, { jp: "選手になることです", vi: "Trở thành tuyển thủ" }], answer: 0, explain: "Đoạn 3: 小学生のとき、私は店で働くことが夢でした." },
    ],
  },
  {
    id: "r11-3", lesson: 11,
    titleJp: "友達との会話（記録）", titleVi: "Cuộc trò chuyện với bạn (bản ghi)",
    intro: "Một đoạn ghi lại cuộc trò chuyện thân mật giữa hai người bạn bằng lời bạn bè (友達言葉): rủ đi dạo, kể chuyện quên đồ và tắt/bật điều hòa.",
    grammarTitles: ["Câu nói với bạn bè (友達言葉)", "Bảng thể thường (普通形)", "V-て います: 4 cách dùng", "Cách chia thể た", "Liệt kê hành động: V1-たり V2-たり します", "Lý do: から · どうして · それで"],
    vocabIds: ["w40", "w41", "w42", "w43", "w351", "w397", "w398", "w472", "w531", "w545", "w547", "w568", "w641", "w642", "w694", "w700", "w707"],
    verbIds: ["v97", "v98", "v100", "v101", "v103"],
    paragraphs: [
      { jp: "「うん、今日は暇だ。公園を散歩しない？」「いいよ。ジョギングもする？」「ううん、今日は散歩だけ。暑いから。」「そっか。エアコン、消した？」「うん、消した。窓も開けたよ。」", vi: "“Ừ, hôm nay tớ rảnh. Đi dạo công viên không?” “Được đấy. Chạy bộ nữa không?” “Không, hôm nay chỉ đi dạo thôi. Vì nóng.” “Thế à. Cậu tắt điều hòa chưa?” “Ừ, tắt rồi. Tớ cũng mở cửa sổ rồi đấy.”" },
      { jp: "「ごめん、宿題、忘れた。」「えっ、本当？先生、厳しいよ。」「うん、知ってる。でも、昨日は店の仕事が終わらなくて…。」「そっか。それで、眠いんだ。」「うん、なかなか寝られなかった。」", vi: "“Xin lỗi, tớ quên bài tập rồi.” “Hả, thật á? Thầy nghiêm lắm đấy.” “Ừ, tớ biết. Nhưng hôm qua công việc ở cửa hàng mãi không xong…” “Thế à. Vì thế mà cậu buồn ngủ à.” “Ừ, mãi tớ không ngủ được.”" },
      { jp: "「週末、何する？」「友達と別れたあと、雑誌を読んだり、ニュースを見たりする。」「卒業のことは考えた？」「うん、考えた。卒業したら、また会おうね。」「うん、約束だよ。」", vi: "“Cuối tuần cậu làm gì?” “Sau khi chia tay bạn, tớ khi thì đọc tạp chí, khi thì xem tin tức.” “Cậu nghĩ về chuyện tốt nghiệp chưa?” “Ừ, nghĩ rồi. Khi tốt nghiệp, lại gặp nhau nhé.” “Ừ, hứa đấy nhé.”" },
    ],
    questions: [
      { qJp: "今日はどうして散歩だけですか。", qVi: "Vì sao hôm nay chỉ đi dạo?", options: [{ jp: "暇だからです", vi: "Vì rảnh" }, { jp: "暑いからです", vi: "Vì nóng" }, { jp: "眠いからです", vi: "Vì buồn ngủ" }, { jp: "仕事があるからです", vi: "Vì có việc" }], answer: 1, explain: "Đoạn 1 ở thể thường thân mật: 「ううん、今日は散歩だけ。暑いから。」— lý do nói gọn bằng 〜から ở cuối câu." },
      { qJp: "宿題はどうしましたか。", qVi: "Bài tập thì sao rồi?", options: [{ jp: "終わりました", vi: "Đã xong" }, { jp: "忘れました", vi: "Đã quên (mang theo/làm)" }, { jp: "始めました", vi: "Đã bắt đầu" }, { jp: "消しました", vi: "Đã xóa" }], answer: 1, explain: "Đoạn 2: 「ごめん、宿題、忘れた。」— thể た thân mật của 忘れました." },
      { qJp: "どうして眠いですか。", qVi: "Vì sao bạn ấy buồn ngủ?", options: [{ jp: "なかなか寝られなかったからです", vi: "Vì mãi không ngủ được" }, { jp: "ジョギングしたからです", vi: "Vì đã chạy bộ" }, { jp: "散歩したからです", vi: "Vì đã đi dạo" }, { jp: "エアコンをつけたからです", vi: "Vì đã bật điều hòa" }], answer: 0, explain: "Đoạn 2: 仕事が終わらなくて、それで眠い。なかなか寝られなかった — chuỗi lý do bằng thể thường." },
      { qJp: "「ううん」は丁寧な言葉ですか。", qVi: "Từ ううん có phải là lời lịch sự không?", options: [{ jp: "はい、丁寧です", vi: "Vâng, lịch sự" }, { jp: "いいえ、友達言葉（ thân mật）です", vi: "Không, đó là lời bạn bè thân mật — dạng thân mật của いいえ" }, { jp: "先生に使う言葉です", vi: "Là lời dùng với thầy cô" }, { jp: "店で使う言葉です", vi: "Là lời dùng ở cửa hàng" }], answer: 1, explain: "うん／ううん／ごめん／そっか đều là 友達言葉 của Bài 11, chỉ dùng với bạn bè thân thiết, không dùng với thầy cô hay người trên." },
    ],
  },
];

export function readingsForLesson(n: number): LessonReading[] {
  return READINGS.filter((r) => r.lesson === n);
}
