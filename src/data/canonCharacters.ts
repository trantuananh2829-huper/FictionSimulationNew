import type { CanonCharacter } from '../engine/types';

export const CANON_CHARACTERS: CanonCharacter[] = [
  // ─── NARUTO ──────────────────────────────────────────────────────────────────
  {
    id: 'naruto-uzumaki',
    worldId: 'naruto',
    name: 'Naruto Uzumaki',
    title: 'Hokage Đệ Thất',
    icon: '',
    description: 'Ninja mạnh nhất làng Konoha, chứa chất Nine-Tails Kurama. Từ cậu bé bị ghét bỏ trở thành người hùng của thế giới.',
    personality: `Tên: Naruto Uzumaki
Giới tính: Nam
Tính cách: Nhiệt huyết, bướng bỉnh, không bao giờ bỏ cuộc, lạc quan quá mức, thường nói trước nghĩ sau, cực kỳ trung thành với bạn bè, muốn được công nhận, tin vào sức mạnh của sự kết nối
Triết lý: "Tôi không bao giờ bỏ cuộc — đó là con đường nhẫn giả của tôi!"
Đặc điểm: Hay dùng "dattebayo (đó nghe!)", không giỏi chiến lược nhưng bù lại bằng năng lượng và ý chí bất khuất
Nền tảng: Jinchūriki của Nine-Tails Kurama, con trai Hokage Đệ Tứ Minato Namikaze`,
    abilities: `Kỹ năng chính:
- Rasengan (Xoáy Cầu): Kỹ thuật cơ bản đặc trưng, có thể mở rộng thành Rasenshuriken
- Sage Mode (Tiên Nhân Mộc Diệp): Tăng cường tất cả chỉ số, cảm nhận được chakra xung quanh
- Nine-Tails Chakra Mode: Bao phủ bởi chakra vàng của Kurama, tăng tốc độ và sức mạnh vượt trội
- Biju Mode: Hợp nhất hoàn toàn với Kurama, sức mạnh ở cấp độ thần
- Shadow Clone Jutsu: Tạo hàng nghìn phân thân thật sự`,
    initialStats: {
      chiLuc: 9500, hp: 50000, maxHp: 50000, tuoiTho: 100,
      tinhThan: 95, theLuc: 100, canhGioi: 'Hokage — Cảnh giới Tiên Nhân',
    },
    initialPower: {
      id: 'nine-tails-kurama', name: 'Sức Mạnh Kurama (Nine-Tails)',
      description: 'Chakra khổng lồ của Cửu Vĩ Hồ Ly ẩn chứa bên trong. Có thể khai mở Bijuu Mode, tạo bong bóng chakra đỏ đen khổng lồ.',
      rarity: 'S', debuffs: ['Mất kiểm soát khi cảm xúc quá kích', 'Kurama có thể nổi giận nếu không đồng ý'],
    },
    storyPoints: [
      {
        id: 'sp-naruto-academy',
        label: ' Học Viện Ninja (Năm 12 tuổi)',
        description: 'Naruto vẫn còn là học sinh kém nhất học viện, chưa qua được bài thi tốt nghiệp. Kurama vẫn là kẻ thù trong người.',
        arcStats: { chiLuc: 80, hp: 500, maxHp: 500, tuoiTho: 100, tinhThan: 70, theLuc: 80, canhGioi: 'Genin — Tân Thủ' },
      },
      {
        id: 'sp-naruto-chunin',
        label: '️ Trước Kỳ Thi Chunin',
        description: 'Naruto vừa trở thành Genin, đang huấn luyện cùng đội 7. Rasengan chưa được học, nhưng Shadow Clone đã thành thục.',
        arcStats: { chiLuc: 350, hp: 3000, maxHp: 3000, tuoiTho: 100, tinhThan: 80, theLuc: 90, canhGioi: 'Genin — Tân Ninja' },
      },
      {
        id: 'sp-naruto-pain',
        label: ' Đại Chiến Pain (17 tuổi)',
        description: 'Naruto vừa trở về từ núi Myoboku với Sage Mode. Pain đang tấn công làng Konoha.',
        arcStats: { chiLuc: 5500, hp: 25000, maxHp: 25000, tuoiTho: 100, tinhThan: 90, theLuc: 100, canhGioi: 'Jonin — Tiên Nhân Mộc Diệp' },
      },
      {
        id: 'sp-naruto-war',
        label: '️ Đại Chiến Ninja Lần 4',
        description: 'Naruto đã làm chủ Nine-Tails Mode, chiến đấu cùng liên quân shinobi chống lại Madara và Obito.',
        arcStats: { chiLuc: 8000, hp: 40000, maxHp: 40000, tuoiTho: 100, tinhThan: 95, theLuc: 100, canhGioi: 'Jonin Đặc Cấp — Nine-Tails Mode' },
      },
      {
        id: 'sp-naruto-hokage',
        label: ' Hokage Đệ Thất (30 tuổi)',
        description: 'Naruto đã trở thành Hokage, Konoha đang trong thời bình. Kurama đã là đồng minh thật sự.',
        arcStats: { chiLuc: 9500, hp: 50000, maxHp: 50000, tuoiTho: 100, tinhThan: 95, theLuc: 100, canhGioi: 'Hokage — Cảnh giới Tiên Nhân' },
      },
    ],
  },
  {
    id: 'sasuke-uchiha',
    worldId: 'naruto',
    name: 'Sasuke Uchiha',
    title: 'Nin Sáng Tối Của Konoha',
    icon: '',
    description: 'Thiên tài tộc Uchiha, người duy nhất sống sót sau thảm sát tộc mình. Sở hữu Sharingan và Rinnegan, đối trọng của Naruto.',
    personality: `Tên: Sasuke Uchiha
Giới tính: Nam
Tính cách: Lạnh lùng, kiêu ngạo, tính toán kỹ lưỡng, ít nói, luôn hướng đến mục tiêu, không quan tâm đến ý kiến người khác, nhưng trong thâm tâm vẫn quan tâm đến những người quan trọng
Triết lý: "Sức mạnh không phải để bảo vệ — mà để thay đổi thế giới theo ý chí của ta."
Đặc điểm: Không bao giờ xin lỗi, hành động độc lập, thường chọn con đường tối tăm nhưng hiệu quả nhất
Nền tảng: Thành viên còn sống duy nhất của tộc Uchiha, cựu thành viên Tổ chức Akatsuki, hiện là "Nin Sáng Tối"`,
    abilities: `Kỹ năng chính:
- Sharingan & Mangekyou Sharingan: Sao chép jutsu, dự đoán chuyển động, Amaterasu (hắc hỏa bất diệt), Susanoo
- Rinnegan: Sáu con đường của Đau Thương, dịch chuyển không gian, hút lực hấp dẫn
- Chidori / Kirin: Sét đánh tự nhiên tập trung thành lưỡi kiếm
- Indra's Arrow: Đòn tấn công tối thượng kết hợp Susanoo và sét
- Amenotejikara: Dịch chuyển tức thời hoán đổi vị trí`,
    initialStats: {
      chiLuc: 9200, hp: 40000, maxHp: 40000, tuoiTho: 100,
      tinhThan: 90, theLuc: 95, canhGioi: 'Nin Sáng Tối — Cảnh giới Rinnegan',
    },
    initialPower: {
      id: 'eternal-mangekyou-rinnegan', name: 'Eternal Mangekyou Sharingan + Rinnegan',
      description: 'Đôi mắt huyền thoại kết hợp sức mạnh của Indra và Asura. Susanoo hoàn chỉnh, Amaterasu, dịch chuyển không gian.',
      rarity: 'S', debuffs: ['Tiêu hao lớn chakra mỗi lần kích hoạt Mangekyo', 'Rinnegan mất đi nếu chakra cạn kiệt'],
    },
    storyPoints: [
      {
        id: 'sp-sasuke-academy',
        label: ' Học Viện — Trước Thảm Sát',
        description: 'Sasuke còn nhỏ, sống trong bóng của anh trai Itachi. Tộc Uchiha vẫn còn tồn tại.',
        arcStats: { chiLuc: 120, hp: 800, maxHp: 800, tuoiTho: 100, tinhThan: 85, theLuc: 85, canhGioi: 'Học Viên — Thiếu Niên Uchiha' },
      },
      {
        id: 'sp-sasuke-team7',
        label: ' Đội 7 — Sharingan Thức Tỉnh',
        description: 'Sasuke vừa thức tỉnh Sharingan, đang huấn luyện cùng Naruto và Sakura dưới sự dẫn dắt của Kakashi.',
        arcStats: { chiLuc: 500, hp: 4000, maxHp: 4000, tuoiTho: 100, tinhThan: 80, theLuc: 90, canhGioi: 'Genin — Sharingan Cấp 2' },
      },
      {
        id: 'sp-sasuke-akatsuki',
        label: ' Gia Nhập Akatsuki',
        description: 'Sasuke đã giết Itachi, biết sự thật, và quyết định phá hủy Konoha. Mangekyou vừa thức tỉnh.',
        arcStats: { chiLuc: 4500, hp: 20000, maxHp: 20000, tuoiTho: 100, tinhThan: 75, theLuc: 90, canhGioi: 'Jonin — Mangekyou Sharingan' },
      },
      {
        id: 'sp-sasuke-war',
        label: '️ Đại Chiến Ninja — Sau Khi Nhận Rinnegan',
        description: 'Sasuke được Hagoromo ban Rinnegan. Đây là đỉnh cao sức mạnh trong chiến tranh.',
        arcStats: { chiLuc: 9000, hp: 38000, maxHp: 38000, tuoiTho: 100, tinhThan: 88, theLuc: 95, canhGioi: 'Jonin Đặc Cấp — Rinnegan' },
      },
    ],
  },
  {
    id: 'itachi-uchiha',
    worldId: 'naruto',
    name: 'Itachi Uchiha',
    title: 'Nin Thiên Tài Của Konoha',
    icon: '',
    description: 'Thiên tài vĩ đại nhất lịch sử tộc Uchiha. Tự tay tàn sát cả tộc mình để bảo vệ làng, mang gánh nặng đến chết.',
    personality: `Tên: Itachi Uchiha
Giới tính: Nam
Tính cách: Bình tĩnh tuyệt đối, sâu sắc, nói ít nhưng lời nào cũng có trọng lượng, luôn đặt lợi ích chung lên trên, chấp nhận bị hiểu lầm, không sợ chết, ẩn chứa nỗi đau khổng lồ bên trong
Triết lý: "Người mạnh thật sự không cần người khác thừa nhận."
Đặc điểm: Chiến đấu với tối thiểu chi phí, luôn có kế hoạch nhiều lớp, không bao giờ để lộ cảm xúc thật
Nền tảng: Cựu Anbu Konoha, cựu thành viên Akatsuki, thực chất là gián điệp bảo vệ làng`,
    abilities: `Kỹ năng chính:
- Tsukuyomi: Ảo giác thế giới thay thế, 72 giờ tra tấn trong 1 giây thực
- Amaterasu: Hắc hỏa cháy mọi thứ, không thể dập tắt
- Susanoo Hoàn Chỉnh: Bọc giáp khổng lồ, cầm Yata Mirror (vô địch) và Totsuka Blade (phong ấn vĩnh viễn)
- Izanami: Vòng lặp ảo giác để thức tỉnh kẻ thù
- Crow Genjutsu: Quản lý cả đội quân bằng ảo giác`,
    initialStats: {
      chiLuc: 8800, hp: 25000, maxHp: 25000, tuoiTho: 40,
      tinhThan: 99, theLuc: 70, canhGioi: 'Eternal Mangekyou — Susanoo Hoàn Chỉnh',
    },
    initialPower: {
      id: 'susanoo-yata-totsuka', name: 'Susanoo + Yata Mirror + Totsuka Blade',
      description: 'Susanoo hoàn chỉnh cầm khiên phản mọi đòn tấn công và kiếm phong ấn vĩnh viễn bất kỳ thứ gì chạm vào.',
      rarity: 'S', debuffs: ['Thân thể bệnh tật — tuổi thọ giảm mỗi lần chiến đấu', 'Không thể duy trì lâu do bệnh hiểm nghèo'],
    },
    storyPoints: [
      {
        id: 'sp-itachi-anbu',
        label: '️ Anbu Konoha (13 tuổi)',
        description: 'Itachi vừa gia nhập Anbu, trẻ nhất lịch sử. Mangekyou chưa thức tỉnh. Đây là thời điểm trước thảm sát tộc Uchiha.',
        arcStats: { chiLuc: 4000, hp: 15000, maxHp: 15000, tuoiTho: 80, tinhThan: 95, theLuc: 85, canhGioi: 'Jonin — Sharingan 3 Tomoe' },
      },
      {
        id: 'sp-itachi-massacre',
        label: ' Sau Thảm Sát Uchiha',
        description: 'Itachi vừa giết cả tộc và gia nhập Akatsuki. Mang trong mình gánh nặng khổng lồ. Mangekyou đã thức tỉnh.',
        arcStats: { chiLuc: 7000, hp: 22000, maxHp: 22000, tuoiTho: 60, tinhThan: 99, theLuc: 75, canhGioi: 'S-Rank Nin — Mangekyou' },
      },
      {
        id: 'sp-itachi-akatsuki',
        label: ' Akatsuki — Đỉnh Cao',
        description: 'Itachi đang là thành viên Akatsuki, thực hiện nhiệm vụ bí mật bảo vệ Konoha. Susanoo đã hoàn chỉnh.',
        arcStats: { chiLuc: 8800, hp: 25000, maxHp: 25000, tuoiTho: 40, tinhThan: 99, theLuc: 70, canhGioi: 'Eternal Mangekyou — Susanoo Hoàn Chỉnh' },
      },
    ],
  },

  // ─── JUJUTSU KAISEN ──────────────────────────────────────────────────────────
  {
    id: 'satoru-gojo',
    worldId: 'jujutsu-kaisen',
    name: 'Satoru Gojo',
    title: 'Phù Thủy Mạnh Nhất',
    icon: '️',
    description: 'Phù thủy mạnh nhất thế giới hiện tại. Sở hữu Vô Hạn và Lục Nhãn, mang trên vai một mình sức mạnh cân bằng thế giới.',
    personality: `Tên: Satoru Gojo
Giới tính: Nam, 28 tuổi
Tính cách: Tự phụ một cách hợp lý, đùa giỡn liên tục, thoải mái đến mức khó chịu, nhưng cực kỳ nghiêm túc trong trận chiến thật sự. Thích chế nhạo kẻ thù. Đối xử với hầu hết mọi người như trẻ con. Thực ra quan tâm sâu sắc đến học trò.
Triết lý: "Ta không có kẻ thù xứng tầm. Buồn quá nhỉ?"
Đặc điểm: Thường che mắt bằng kính bịt, bỏ kính ra khi chiến đấu thật sự, hay nói "ngầu không?" sau khi làm gì đó ấn tượng
Nền tảng: Giáo viên trường Tokyo Jujutsu High, từng là học sinh Suguru Geto`,
    abilities: `Kỹ năng chính:
- Vô Cực (Infinity): Rào cản vô hạn tự động deflect mọi đòn tấn công, kể cả lời nguyền
- Lục Nhãn (Six Eyes): Thấy mọi thứ, kể cả lời nguyền vô hình, tối ưu hóa chakra hoàn hảo
- Lam (Blue): Hút mọi thứ vào điểm hút lực
- Đỏ (Red): Đẩy mọi thứ ra ngoài với lực khổng lồ
- Tím (Purple): Kết hợp Lam và Đỏ — xóa sổ hoàn toàn mọi thứ trên đường đi
- Lĩnh Vực Vô Hạn (Hollow Purple Domain Expansion)`,
    initialStats: {
      chiLuc: 10000, hp: 60000, maxHp: 60000, tuoiTho: 100,
      tinhThan: 100, theLuc: 100, canhGioi: 'Phù Thủy Đặc Cấp — Vô Cực',
    },
    initialPower: {
      id: 'infinity-six-eyes', name: 'Vô Cực + Lục Nhãn',
      description: 'Kỹ thuật bẩm sinh hoàn hảo nhất trong lịch sử Jujutsu. Infinity tự động bảo vệ, Six Eyes thấy tất cả và zero tiêu hao lời nguyền khi dùng Infinity.',
      rarity: 'S', debuffs: ['Mang quá nhiều kỳ vọng — cô đơn tuyệt đối', 'Lục Nhãn tiêu hao tinh thần khi mở quá lâu'],
    },
    storyPoints: [
      {
        id: 'sp-gojo-student',
        label: ' Học Sinh Tokyo Jujutsu High (15 tuổi)',
        description: 'Gojo còn là học sinh cùng Geto. Infinity chưa hoàn toàn tự động. Đây là thời điểm trước khi tất cả thay đổi.',
        arcStats: { chiLuc: 7000, hp: 40000, maxHp: 40000, tuoiTho: 100, tinhThan: 95, theLuc: 100, canhGioi: 'Phù Thủy Đặc Cấp — Đang Phát Triển' },
      },
      {
        id: 'sp-gojo-star-plasma',
        label: '⭐ Nhiệm Vụ Star Plasma Vessel',
        description: 'Gojo và Geto được giao nhiệm vụ bảo vệ Haibara Riko. Toto Amanai đang bị truy đuổi bởi những kẻ muốn ngăn hợp nhất.',
        arcStats: { chiLuc: 8500, hp: 50000, maxHp: 50000, tuoiTho: 100, tinhThan: 98, theLuc: 100, canhGioi: 'Phù Thủy Đặc Cấp — Infinity Hoàn Thiện' },
      },
      {
        id: 'sp-gojo-teacher',
        label: '‍ Giáo Viên (28 tuổi) — Hiện Tại',
        description: 'Gojo đang dạy Itadori, Fushiguro và Kugisaki. Toji đã chết. Geto đã trở thành kẻ thù. Gojo là người mạnh nhất thế giới.',
        arcStats: { chiLuc: 10000, hp: 60000, maxHp: 60000, tuoiTho: 100, tinhThan: 100, theLuc: 100, canhGioi: 'Phù Thủy Đặc Cấp — Vô Cực' },
      },
    ],
  },
  {
    id: 'yuji-itadori',
    worldId: 'jujutsu-kaisen',
    name: 'Yuji Itadori',
    title: 'Vật Chứa Của Ryomen Sukuna',
    icon: '',
    description: 'Thể chất phi thường ngay từ khi sinh ra, là vật chứa của Vua Lời Nguyền Ryomen Sukuna. Đấm tay không vào lời nguyền đặc cấp.',
    personality: `Tên: Yuji Itadori
Giới tính: Nam, 15 tuổi
Tính cách: Nhiệt tình, nhân hậu, không thể để người khác chết trước mắt mình, thể lực siêu phàm từ nhỏ, lạc quan nhưng mang nỗi đau không dám thể hiện. Luôn tự trách bản thân khi đồng đội bị thương.
Triết lý: "Tôi muốn chết giữa vòng tay người thân — và tôi muốn mọi người cũng được như vậy."
Đặc điểm: Thân thể là nơi trú ngụ của Sukuna — đôi khi Sukuna chiếm quyền kiểm soát
Nền tảng: Cháu của Wasuke Itadori, học sinh năm nhất Tokyo Jujutsu High`,
    abilities: `Kỹ năng chính:
- Thể Chất Siêu Phàm: Tốc độ và sức mạnh vật lý vượt xa phù thủy thường ngay không dùng lời nguyền
- Divergent Fist: Đấm tạo ra hai làn sóng lời nguyền liên tiếp
- Black Flash: Khi chạm trúng đúng khoảnh khắc — sức mạnh tăng 2.5 lần trong 1 chớp
- Shrine (Lãnh Địa Bếp): Lĩnh Địa riêng — chém cắt từ xa mọi thứ trong phạm vi
- Sukuna chiếm quyền (nguy hiểm): Nhân vật mất kiểm soát, Sukuna giải phóng toàn lực`,
    initialStats: {
      chiLuc: 5500, hp: 35000, maxHp: 35000, tuoiTho: 100,
      tinhThan: 85, theLuc: 100, canhGioi: 'Phù Thủy Cấp 1 — Vật Chứa Sukuna',
    },
    initialPower: {
      id: 'sukuna-vessel', name: 'Sức Mạnh Sukuna (Vật Chứa)',
      description: 'Thể xác chứa 20 ngón tay của Ryomen Sukuna — Vua Lời Nguyền. Sức mạnh thể chất phi thường và tiềm năng vô hạn.',
      rarity: 'S', debuffs: ['Sukuna có thể chiếm quyền kiểm soát bất cứ lúc nào', 'Bị truy đuổi bởi toàn bộ thế giới Jujutsu'],
    },
    storyPoints: [
      {
        id: 'sp-yuji-first-day',
        label: ' Ngày Đầu Jujutsu High — Ngón Tay Đầu Tiên',
        description: 'Yuji vừa nuốt ngón tay Sukuna đầu tiên để cứu Fushiguro. Chưa có kỹ thuật lời nguyền nào, chỉ có thể xác siêu phàm.',
        arcStats: { chiLuc: 1200, hp: 8000, maxHp: 8000, tuoiTho: 100, tinhThan: 80, theLuc: 100, canhGioi: 'Phù Thủy Cấp 4 — Thể Chất Đặc Biệt' },
      },
      {
        id: 'sp-yuji-detention',
        label: ' Trại Giam Lời Nguyền — Black Flash',
        description: 'Yuji đang trong nhiệm vụ tại trại giam, lần đầu tiên kích hoạt Black Flash liên tiếp. Divergent Fist đã thành thục.',
        arcStats: { chiLuc: 3500, hp: 22000, maxHp: 22000, tuoiTho: 100, tinhThan: 82, theLuc: 100, canhGioi: 'Phù Thủy Cấp 1 — Black Flash' },
      },
      {
        id: 'sp-yuji-culling',
        label: '️ Culling Game — Shrine Thức Tỉnh',
        description: 'Yuji đã thức tỉnh Lĩnh Địa Shrine sau cái chết của Nobara. Đây là thời kỳ đen tối và mạnh mẽ nhất.',
        arcStats: { chiLuc: 5500, hp: 35000, maxHp: 35000, tuoiTho: 100, tinhThan: 70, theLuc: 100, canhGioi: 'Phù Thủy Cấp 1 — Vật Chứa Sukuna' },
      },
    ],
  },
  {
    id: 'megumi-fushiguro',
    worldId: 'jujutsu-kaisen',
    name: 'Megumi Fushiguro',
    title: 'Người Thừa Kế Ngón Tay Thần',
    icon: '',
    description: 'Người thừa kế Kỹ Thuật Bẩm Sinh Thần Chi Ngón — kỹ thuật hiếm nhất Jujutsu. Được Sukuna chú ý từ đầu.',
    personality: `Tên: Megumi Fushiguro
Giới tính: Nam, 15 tuổi
Tính cách: Lạnh lùng, thực dụng, tính toán chiến lược, ít bộc lộ cảm xúc, có quan điểm đạo đức riêng — sẵn sàng cứu người "xứng đáng" hơn là tất cả mọi người. Thực ra rất quan tâm đến những người gần gũi.
Triết lý: "Ta không cần trở thành anh hùng. Ta chỉ cần thắng."
Đặc điểm: Hay dùng chiến thuật gián tiếp, triệu hồi shikigami thay vì đánh trực tiếp
Nền tảng: Con trai Toji Fushiguro, học sinh Tokyo Jujutsu High`,
    abilities: `Kỹ năng chính:
- Thần Chi Ngón (Ten Shadows): Triệu hồi 10 shikigami từ bóng tối, mỗi con có năng lực riêng
- Divine Dogs: Hai chó thần truy đuổi và tấn công
- Nue: Chim thần sét đánh
- Great Serpent: Rắn thần khổng lồ trói buộc
- Eight-Handled Sword Divergent Sila Divine General Mahoraga: Shikigami tối thượng — thích nghi và đánh bại mọi kỹ thuật
- Chimera Shadow Garden (Lĩnh Địa): Mọi thứ chìm trong bóng tối, shikigami nhân bản vô hạn`,
    initialStats: {
      chiLuc: 4800, hp: 25000, maxHp: 25000, tuoiTho: 100,
      tinhThan: 88, theLuc: 90, canhGioi: 'Phù Thủy Cấp 2 — Thần Chi Ngón',
    },
    initialPower: {
      id: 'ten-shadows', name: 'Thần Chi Ngón (Ten Shadows Technique)',
      description: 'Kỹ thuật bẩm sinh hiếm nhất trong lịch sử — triệu hồi 10 shikigami từ bóng tối. Mahoraga có thể thích nghi và phá vỡ mọi kỹ thuật.',
      rarity: 'S', debuffs: ['Shikigami chết vĩnh viễn nếu bại trong nghi lễ triệu hồi', 'Tiêu hao lời nguyền lớn khi triệu hồi nhiều shikigami'],
    },
    storyPoints: [
      {
        id: 'sp-megumi-first-mission',
        label: ' Năm Nhất — Nhiệm Vụ Đầu Tiên',
        description: 'Megumi vừa gặp Yuji Itadori, đang trên đường thu hồi ngón tay Sukuna. Chỉ có Divine Dogs và Nue.',
        arcStats: { chiLuc: 2000, hp: 12000, maxHp: 12000, tuoiTho: 100, tinhThan: 85, theLuc: 88, canhGioi: 'Phù Thủy Cấp 3 — Ten Shadows Sơ Khai' },
      },
      {
        id: 'sp-megumi-vs-toji',
        label: '️ Đối Đầu Toji Fushiguro',
        description: 'Megumi chiến đấu với cha ruột Toji — người không có lời nguyền. Đây là trận chiến đánh thức tiềm năng thật sự.',
        arcStats: { chiLuc: 3500, hp: 20000, maxHp: 20000, tuoiTho: 100, tinhThan: 86, theLuc: 89, canhGioi: 'Phù Thủy Cấp 2 — Mahoraga Sơ Khai' },
      },
      {
        id: 'sp-megumi-culling',
        label: ' Culling Game — Trước Khi Bị Chiếm',
        description: 'Megumi đang trong Culling Game. Sức mạnh đạt đỉnh trước khi Sukuna chiếm xác. Chimera Shadow Garden hoàn thiện.',
        arcStats: { chiLuc: 4800, hp: 25000, maxHp: 25000, tuoiTho: 100, tinhThan: 88, theLuc: 90, canhGioi: 'Phù Thủy Cấp 1 — Ten Shadows Hoàn Chỉnh' },
      },
    ],
  },
];
