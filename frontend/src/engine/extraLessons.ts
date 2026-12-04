import type { TopicLessonGuide } from '../types/math';

export const EXTRA_TOPIC_LESSONS: Record<string, TopicLessonGuide> = {
  // ======================== LỚP 2 MỚI ========================
  g2_money_polyline: {
    topicId: 'g2_money_polyline',
    objectives: [
      'Tính thành thạo độ dài đường gấp khúc gồm 3 đoạn thẳng (ABCD).',
      'Nhận biết khối trụ, khối cầu qua hình vẽ và đồ vật quen thuộc.',
      'Tính tổng giá trị các tờ tiền Việt Nam mệnh giá 1.000đ, 2.000đ, 5.000đ, 10.000đ.',
    ],
    keyPoints: [
      {
        title: 'Độ dài đường gấp khúc',
        detail: 'Muốn tính độ dài đường gấp khúc, ta tính TỔNG độ dài của tất cả các đoạn thẳng tạo nên đường gấp khúc đó (cùng đơn vị đo).',
        formula: 'Độ dài ABCD = AB + BC + CD',
      },
      {
        title: 'Khối trụ và Khối cầu',
        detail: 'Khối trụ có 2 mặt đáy hình tròn phẳng (như lon sữa, hộp bút tròn). Khối cầu tròn đều mọi hướng, lăn được mọi phía (như quả bóng đá, viên bi).',
      },
    ],
    examples: [
      {
        problem: 'Tính độ dài đường gấp khúc ABCD biết AB = 4 cm, BC = 6 cm, CD = 5 cm.',
        steps: [
          'Cộng độ dài 3 đoạn thẳng: 4 + 6 + 5 = 15 (cm).',
          'Đáp số: 15 cm.',
        ],
        answer: '15 cm',
      },
      {
        problem: 'Lan có 1 tờ 5.000đ và 2 tờ 2.000đ. Hỏi Lan có tất cả bao nhiêu đồng?',
        steps: [
          'Giá trị 2 tờ 2.000đ là: 2.000 + 2.000 = 4.000 đồng.',
          'Tổng số tiền: 5.000 + 4.000 = 9.000 đồng.',
        ],
        answer: '9.000 đồng',
      },
    ],
    tips: [
      'Luôn kiểm tra xem các đoạn thẳng đã cùng đơn vị đo (cm hay dm) chưa trước khi cộng!',
    ],
  },

  g2_logic_count: {
    topicId: 'g2_logic_count',
    objectives: [
      'Đọc và phân tích số liệu trên biểu đồ cột đơn giản.',
      'Tìm nhanh nhóm nhiều nhất, ít nhất, tổng số lượng và phần hơn kém giữa hai nhóm.',
    ],
    keyPoints: [
      {
        title: 'Cách đọc biểu đồ cột thống kê',
        detail: 'Mỗi cột biểu diễn số lượng của một nhóm (nhìn con số ghi trên đỉnh cột). Cột cao nhất là nhiều nhất, cột thấp nhất là ít nhất!',
        formula: 'Tổng = Cộng các cột   •   Nhiều hơn = Cột lớn − Cột bé',
      },
    ],
    examples: [
      {
        problem: 'Biểu đồ ghi số quyển truyện: An 8 quyển, Bình 12 quyển, Chi 6 quyển. Hỏi Bình có nhiều hơn Chi mấy quyển?',
        steps: [
          'Đọc số liệu từ biểu đồ: Bình có 12 quyển, Chi có 6 quyển.',
          'Phần nhiều hơn: 12 − 6 = 6 (quyển).',
        ],
        answer: '6 quyển',
      },
      {
        problem: 'Cả ba bạn An (8), Bình (12), Chi (6) có tất cả bao nhiêu quyển truyện?',
        steps: [
          'Tính tổng 3 cột: 8 + 12 + 6 = 26 (quyển).',
        ],
        answer: '26 quyển',
      },
    ],
    tips: [
      'Đọc kỹ tên của từng cột ở phía dưới biểu đồ để không lấy nhầm số liệu của bạn khác nhé!',
    ],
  },

  // ======================== LỚP 3 MỚI (ẢNH 1) ========================
  g3_length_mass: {
    topicId: 'g3_length_mass',
    objectives: [
      'Thuộc bảng đơn vị đo độ dài từ lớn đến bé: km, hm, dam, m, dm, cm, mm.',
      'Nhớ mối quan hệ giữa gam (g) và ki-lô-gam (kg): 1 kg = 1000 g.',
      'Đổi đơn vị chính xác và tính toán với đơn vị đo độ dài, khối lượng.',
    ],
    keyPoints: [
      {
        title: 'Bảng đơn vị đo độ dài (mỗi bậc liền kề gấp 10 lần)',
        detail: 'Thứ tự từ lớn đến bé: km → hm (héc-tô-mét) → dam (đề-ca-mét) → m → dm → cm → mm.',
        formula: '1 km = 10 hm = 1000 m  •  1 hm = 100 m  •  1 dam = 10 m  •  1 m = 100 cm = 1000 mm',
      },
      {
        title: 'Đo khối lượng: gam (g) và ki-lô-gam (kg)',
        detail: 'Gam (viết tắt là g) dùng để cân vật nhẹ. 1 ki-lô-gam bằng 1000 gam.',
        formula: '1 kg = 1000 g',
      },
    ],
    examples: [
      {
        problem: 'Đổi đơn vị: 4 hm 5 m = ? m',
        steps: [
          'Ta biết 1 hm = 100 m nên 4 hm = 400 m.',
          'Cộng thêm 5 m: 400 + 5 = 405 m.',
        ],
        answer: '405 m',
      },
      {
        problem: 'Đổi đơn vị: 2 kg 350 g = ? g',
        steps: [
          '1 kg = 1000 g nên 2 kg = 2000 g.',
          '2000 g + 350 g = 2350 g.',
        ],
        answer: '2350 g',
      },
    ],
    tips: [
      'Đổi từ đơn vị LỚN sang đơn vị BÉ: cứ nhảy qua 1 bậc trên bảng thì thêm 1 chữ số 0!',
      'Đừng nhầm dam (đề-ca-mét = 10 m) với dm (đề-xi-mét = 1/10 m) nhé!',
    ],
  },

  g3_time_calendar: {
    topicId: 'g3_time_calendar',
    objectives: [
      'Xem đồng hồ chính xác đến từng phút (giờ hơn và giờ kém).',
      'Thuộc số ngày của 12 tháng trong năm (tháng 31 ngày, tháng 30 ngày và tháng 2).',
    ],
    keyPoints: [
      {
        title: 'Xem đồng hồ chính xác từng 5 phút / phút',
        detail: 'Mỗi khoảng số trên mặt đồng hồ bằng 5 phút (kim phút ở số 4 là 20 phút, ở số 9 là 45 phút hay còn gọi là kém 15 phút).',
        formula: '1 giờ = 60 phút  •  Số phút = Số kim dài chỉ × 5',
      },
      {
        title: 'Quy tắc nắm tay nhớ số ngày trong tháng',
        detail: '• 7 tháng có 31 ngày: Tháng 1, 3, 5, 7, 8, 10, 12.\n• 4 tháng có 30 ngày: Tháng 4, 6, 9, 11.\n• Tháng 2 có 28 ngày (năm nhuận có 29 ngày).',
        formula: '1 năm = 12 tháng (365 ngày, năm nhuận 366 ngày)',
      },
    ],
    examples: [
      {
        problem: 'Kim ngắn qua số 7, kim dài chỉ số 5. Đồng hồ chỉ mấy giờ mấy phút?',
        steps: [
          'Kim ngắn đã đi qua số 7 → 7 giờ.',
          'Kim dài ở số 5: 5 × 5 = 25 phút → 7 giờ 25 phút.',
        ],
        answer: '7 giờ 25 phút',
      },
      {
        problem: 'Tháng 9 có bao nhiêu ngày?',
        steps: [
          'Nhớ 4 tháng có 30 ngày là tháng 4, 6, 9, 11.',
          'Vậy tháng 9 có 30 ngày.',
        ],
        answer: '30 ngày',
      },
    ],
    tips: [
      'Mẹo nhớ nhanh 4 tháng có 30 ngày: "Tháng Tư, Tháng Sáu, Tháng Chín, Mười Một"!',
    ],
  },

  g3_money_vn: {
    topicId: 'g3_money_vn',
    objectives: [
      'Nhận biết và quy đổi các tờ tiền Việt Nam: 2.000đ, 5.000đ, 10.000đ, 20.000đ, 50.000đ, 100.000đ.',
      'Giải bài toán tính tổng tiền mua hàng và tiền cô bán hàng trả lại.',
    ],
    keyPoints: [
      {
        title: 'Tính tiền mua hàng & tiền thừa',
        detail: '• Tổng tiền phải trả = cộng giá tiền các món hàng.\n• Tiền thừa trả lại = Tiền đưa cho người bán − Tổng tiền mua hàng.',
        formula: 'Tiền trả lại = Tiền đã đưa − Tiền mua hàng',
      },
    ],
    examples: [
      {
        problem: 'An có 1 tờ 20.000đ, 1 tờ 10.000đ và 1 tờ 5.000đ. An có tất cả bao nhiêu đồng?',
        steps: [
          'Cộng lần lượt các mệnh giá: 20.000 + 10.000 = 30.000 đồng.',
          '30.000 + 5.000 = 35.000 đồng.',
        ],
        answer: '35.000 đồng',
      },
      {
        problem: 'Mẹ đưa 50.000đ mua một quyển sách giá 32.000đ. Cô bán hàng trả lại mẹ bao nhiêu đồng?',
        steps: [
          'Tiền trả lại = 50.000 − 32.000 = 18.000 (đồng).',
        ],
        answer: '18.000 đồng',
      },
    ],
    tips: [
      'Khi tính tiền tròn nghìn, bé có thể nhẩm phần nghìn trước (50 − 32 = 18) rồi thêm ba số 0 thành 18.000đ cho cực nhanh!',
    ],
  },

  // ======================== LỚP 4 MỚI (ẢNH 2) ========================
  g4_sum_diff_ratio: {
    topicId: 'g4_sum_diff_ratio',
    objectives: [
      'Giải thành thạo 2 dạng toán kinh điển Lớp 4: Tìm hai số khi biết Tổng – Tỉ và Hiệu – Tỉ.',
      'Biết vẽ sơ đồ đoạn thẳng chia thành các phần bằng nhau để không nhầm lẫn.',
    ],
    keyPoints: [
      {
        title: '4 bước giải bài toán Tổng – Tỉ',
        detail: '1) Tính tổng số phần bằng nhau (a + b).\n2) Giá trị 1 phần = Tổng : Tổng số phần.\n3) Số bé = Giá trị 1 phần × số phần số bé.\n4) Số lớn = Tổng − Số bé.',
        formula: 'Giá trị 1 phần = Tổng : (Tử + Mẫu)',
      },
      {
        title: '4 bước giải bài toán Hiệu – Tỉ',
        detail: '1) Tính hiệu số phần bằng nhau (lớn − bé).\n2) Giá trị 1 phần = Hiệu : Hiệu số phần.\n3) Số bé = Giá trị 1 phần × số phần số bé.\n4) Số lớn = Số bé + Hiệu.',
        formula: 'Giá trị 1 phần = Hiệu : (Phần lớn − Phần bé)',
      },
    ],
    examples: [
      {
        problem: 'Tổng hai số là 45, tỉ số của chúng là 2/3. Tìm số bé.',
        steps: [
          'Tổng số phần bằng nhau: 2 + 3 = 5 (phần).',
          'Giá trị 1 phần: 45 : 5 = 9.',
          'Số bé (2 phần): 9 × 2 = 18.',
        ],
        answer: '18',
      },
      {
        problem: 'Hiệu hai số là 24, số bé bằng 2/5 số lớn. Tìm số lớn.',
        steps: [
          'Hiệu số phần bằng nhau: 5 − 2 = 3 (phần).',
          'Giá trị 1 phần: 24 : 3 = 8.',
          'Số lớn (5 phần): 8 × 5 = 40.',
        ],
        answer: '40',
      },
    ],
    tips: [
      'Tổng – Tỉ thì CỘNG số phần; Hiệu – Tỉ thì TRỪ số phần!',
    ],
  },

  g4_measurements: {
    topicId: 'g4_measurements',
    objectives: [
      'Đổi thành thạo bảng đơn vị khối lượng (tấn, tạ, yến, kg, g) và diện tích (m², dm², cm²).',
      'Đổi đơn vị thời gian (giờ, phút, giây) và xác định đúng Thế kỉ của một năm.',
    ],
    keyPoints: [
      {
        title: 'Khối lượng & Diện tích Lớp 4',
        detail: '• Khối lượng (mỗi bậc gấp 10): 1 tấn = 10 tạ = 100 yến = 1000 kg.\n• Diện tích (mỗi bậc gấp 100): 1 m² = 100 dm² = 10.000 cm².',
        formula: '1 tấn = 1000 kg  •  1 tạ = 100 kg  •  1 yến = 10 kg  •  1 m² = 100 dm²',
      },
      {
        title: 'Thời gian & Cách tính Thế kỉ',
        detail: '1 phút = 60 giây; 1 thế kỉ = 100 năm. Từ năm 1901–2000 là thế kỉ 20; từ năm 2001–2100 là thế kỉ 21.',
        formula: '1 phút = 60 giây  •  Năm abcd (cd > 00) thuộc thế kỉ (ab + 1)',
      },
    ],
    examples: [
      {
        problem: 'Đổi đơn vị: 3 tấn 4 tạ = ? kg',
        steps: [
          '3 tấn = 3000 kg; 4 tạ = 400 kg.',
          'Tổng: 3000 + 400 = 3400 kg.',
        ],
        answer: '3400 kg',
      },
      {
        problem: 'Năm 1945 thuộc thế kỉ thứ mấy?',
        steps: [
          'Hai chữ số đầu là 19, phần đuôi 45 > 00.',
          'Thế kỉ = 19 + 1 = 20 (thế kỉ XX).',
        ],
        answer: '20',
      },
    ],
    tips: [
      'Với đơn vị DIỆN TÍCH (có mũ 2 như m², dm², cm²), mỗi lần nhảy 1 bậc phải nhân hoặc chia cho 100 (thêm/bớt 2 chữ số 0)!',
    ],
  },

  g4_geometry_adv: {
    topicId: 'g4_geometry_adv',
    objectives: [
      'Phân biệt chính xác 4 loại góc: góc nhọn, góc vuông, góc tù, góc bẹt.',
      'Tính thành thạo diện tích Hình bình hành và Hình thoi.',
    ],
    keyPoints: [
      {
        title: 'Phân loại 4 góc',
        detail: '• Góc nhọn: bé hơn góc vuông.\n• Góc vuông: đúng 90° (bằng góc ê-ke).\n• Góc tù: lớn hơn góc vuông nhưng bé hơn góc bẹt.\n• Góc bẹt: bằng 2 góc vuông (180°, tạo thành đường thẳng).',
      },
      {
        title: 'Công thức diện tích Hình bình hành & Hình thoi',
        detail: '• Hình bình hành: đáy nhân chiều cao.\n• Hình thoi: tích độ dài hai đường chéo chia cho 2.',
        formula: 'S_hình_bình_hành = a × h   •   S_hình_thoi = (m × n) : 2',
      },
    ],
    examples: [
      {
        problem: 'Tính diện tích hình bình hành có độ dài đáy 14 cm, chiều cao 8 cm.',
        steps: [
          'Áp dụng công thức S = a × h.',
          'S = 14 × 8 = 112 (cm²).',
        ],
        answer: '112 cm²',
      },
      {
        problem: 'Tính diện tích hình thoi có độ dài hai đường chéo là 12 cm và 9 cm.',
        steps: [
          'Áp dụng công thức S = (m × n) : 2.',
          'S = (12 × 9) : 2 = 108 : 2 = 54 (cm²).',
        ],
        answer: '54 cm²',
      },
    ],
    tips: [
      'Hình bình hành KHÔNG chia 2 (S = a × h), còn Hình thoi PHẢI chia 2 (S = m × n : 2)!',
    ],
  },

  g4_statistics: {
    topicId: 'g4_statistics',
    objectives: [
      'Đọc và phân tích chính xác biểu đồ cột thống kê.',
      'Vận dụng tính tổng, hiệu và số trung bình cộng trực tiếp từ dữ liệu trên biểu đồ.',
    ],
    keyPoints: [
      {
        title: 'Kỹ năng xử lý biểu đồ cột',
        detail: '1) Đọc tên biểu đồ và đơn vị tính.\n2) Ghi ra giá trị từng cột.\n3) Tính tổng, so sánh hơn kém hoặc tìm trung bình cộng = Tổng : số cột.',
        formula: 'Trung bình mỗi cột = (Tổng các cột) : (Số cột)',
      },
    ],
    examples: [
      {
        problem: 'Biểu đồ số cây trồng được của 4 lớp: 4A (20), 4B (24), 4C (16), 4D (28). Trung bình mỗi lớp trồng được bao nhiêu cây?',
        steps: [
          'Tổng số cây cả 4 lớp: 20 + 24 + 16 + 28 = 88 (cây).',
          'Trung bình mỗi lớp: 88 : 4 = 22 (cây).',
        ],
        answer: '22 cây',
      },
      {
        problem: 'Lớp nào trồng nhiều cây nhất và nhiều hơn lớp trồng ít nhất mấy cây?',
        steps: [
          'Nhiều nhất là lớp 4D (28 cây), ít nhất là lớp 4C (16 cây).',
          'Hơn kém nhau: 28 − 16 = 12 (cây).',
        ],
        answer: '12 cây',
      },
    ],
    tips: [
      'Khi tính trung bình cộng từ biểu đồ, nhớ đếm đúng số lượng cột để chia không bị sót!',
    ],
  },

  // ======================== LỚP 5 MỚI (ẢNH 3 & 4) ========================
  g5_fractions_mixed: {
    topicId: 'g5_fractions_mixed',
    objectives: [
      'Hiểu cấu tạo hỗn số gồm Phần nguyên và Phần phân số.',
      'Chuyển đổi thành thạo hỗn số sang phân số và thực hiện phép tính với hỗn số.',
    ],
    keyPoints: [
      {
        title: 'Cách chuyển Hỗn số thành Phân số',
        detail: 'Tử số mới = Phần nguyên × Mẫu số + Tử số cũ; giữ nguyên Mẫu số!',
        formula: 'a b/c = (a × c + b) / c',
      },
      {
        title: 'Phép tính với hỗn số',
        detail: 'Cách an toàn và chính xác nhất: đổi các hỗn số về phân số rồi thực hiện cộng, trừ, nhân, chia phân số như bình thường!',
      },
    ],
    examples: [
      {
        problem: 'Chuyển hỗn số 2 3/4 thành phân số.',
        steps: [
          'Tử số mới: 2 × 4 + 3 = 11.',
          'Giữ nguyên mẫu số 4 → 11/4.',
        ],
        answer: '11/4',
      },
      {
        problem: 'Tính: 1 1/2 + 2 1/4 = ?',
        steps: [
          'Đổi sang phân số: 1 1/2 = 3/2 và 2 1/4 = 9/4.',
          'Quy đồng mẫu 4: 6/4 + 9/4 = 15/4.',
        ],
        answer: '15/4',
      },
    ],
    tips: [
      'Phần phân số của một hỗn số bao giờ cũng BÉ HƠN 1 (tử số < mẫu số)!',
    ],
  },

  g5_ratios_proportion: {
    topicId: 'g5_ratios_proportion',
    objectives: [
      'Phân biệt rõ bài toán Tỉ lệ thuận và Tỉ lệ nghịch.',
      'Giải nhanh bài toán bằng phương pháp Rút về đơn vị hoặc Tìm tỉ số.',
    ],
    keyPoints: [
      {
        title: 'Quan hệ Tỉ lệ thuận (cùng tăng hoặc cùng giảm)',
        detail: 'Mua số lượng gấp bao nhiêu lần thì số tiền cũng gấp lên bấy nhiêu lần.',
        formula: 'Bước 1: Tìm giá trị 1 đơn vị (chia) → Bước 2: Nhân số lượng mới',
      },
      {
        title: 'Quan hệ Tỉ lệ nghịch (tăng cái này thì giảm cái kia)',
        detail: 'Số người làm tăng gấp đôi thì thời gian hoàn thành giảm đi một nửa! Tổng công việc (Số người × Số ngày) KHÔNG ĐỔI.',
        formula: 'Tổng công việc = Người_1 × Ngày_1  ⇒  Ngày_2 = Tổng công việc : Người_2',
      },
    ],
    examples: [
      {
        problem: '6 công nhân làm xong công việc trong 8 ngày. Hỏi 4 công nhân (năng suất như nhau) làm xong trong mấy ngày?',
        steps: [
          'Đây là bài toán TỈ LỆ NGHỊCH (ít người hơn → cần nhiều ngày hơn).',
          '1 công nhân làm xong trong: 6 × 8 = 48 (ngày).',
          '4 công nhân làm xong trong: 48 : 4 = 12 (ngày).',
        ],
        answer: '12 ngày',
      },
      {
        problem: 'Mua 5 quyển vở hết 45.000 đồng. Mua 8 quyển vở như thế hết bao nhiêu đồng?',
        steps: [
          'Đây là bài toán TỈ LỆ THUẬN.',
          'Giá 1 quyển vở: 45.000 : 5 = 9.000 (đồng).',
          'Giá 8 quyển vở: 9.000 × 8 = 72.000 (đồng).',
        ],
        answer: '72.000 đồng',
      },
    ],
    tips: [
      'Luôn tự hỏi trước khi tính: "Đại lượng kia tăng thì kết quả sẽ TĂNG (tỉ lệ thuận) hay GIẢM (tỉ lệ nghịch)?"',
    ],
  },

  g5_measurements: {
    topicId: 'g5_measurements',
    objectives: [
      'Đổi đơn vị diện tích (ha, m²), thể tích (m³, dm³, cm³, lít) viết dưới dạng số thập phân.',
      'Thực hiện chính xác phép cộng, trừ số đo thời gian (giờ – phút).',
    ],
    keyPoints: [
      {
        title: 'Bảng đổi đơn vị Lớp 5 hay thi nhất',
        detail: '• Diện tích: 1 ha = 10.000 m²; 1 km² = 100 ha.\n• Thể tích: 1 m³ = 1000 dm³; 1 dm³ = 1000 cm³ = 1 lít.',
        formula: '1 ha = 10.000 m²  •  1 m³ = 1000 dm³  •  1 dm³ = 1 lít',
      },
      {
        title: 'Cộng, trừ số đo thời gian (1 giờ = 60 phút)',
        detail: 'Cộng/trừ thẳng cột theo từng đơn vị. Nếu tổng số phút ≥ 60 thì đổi 60 phút = 1 giờ cộng sang cột giờ!',
        formula: '2 giờ 45 phút + 1 giờ 30 phút = 3 giờ 75 phút = 4 giờ 15 phút',
      },
    ],
    examples: [
      {
        problem: 'Đổi: 2,5 ha = ? m²',
        steps: [
          'Ta biết 1 ha = 10.000 m².',
          '2,5 × 10.000 = 25.000 m².',
        ],
        answer: '25000 m²',
      },
      {
        problem: 'Đổi: 3 m³ 450 dm³ = ? dm³',
        steps: [
          '3 m³ = 3000 dm³.',
          '3000 + 450 = 3450 dm³.',
        ],
        answer: '3450 dm³',
      },
    ],
    tips: [
      'Đơn vị THỂ TÍCH (có mũ 3) mỗi bậc liền kề gấp nhau 1000 lần (dịch dấu phẩy 3 chữ số)!',
    ],
  },

  g5_cylinder_sphere: {
    topicId: 'g5_cylinder_sphere',
    objectives: [
      'Nhận biết đặc điểm hình học của Hình trụ và Hình cầu.',
      'Liên hệ hình trụ, hình cầu với đồ vật thực tế và phân biệt với hình hộp chữ nhật, hình lập phương.',
    ],
    keyPoints: [
      {
        title: 'Đặc điểm Hình trụ & Hình cầu',
        detail: '• Hình trụ: có 2 mặt đáy là hai hình tròn bằng nhau và 1 mặt xung quanh cong (như hộp sữa bò, ống nước, trống trường).\n• Hình cầu: có mặt ngoài cong tròn khép kín đều về mọi hướng (như quả địa cầu, quả bóng đá, viên bi).',
        formula: 'Hình trụ: 2 đáy tròn bằng nhau  •  Hình cầu: không có đáy phẳng',
      },
      {
        title: 'Ôn nhanh công thức Hình hộp & Hình lập phương',
        detail: 'Hình lập phương cạnh a có 6 mặt vuông bằng nhau: Sxq = a × a × 4; Stp = a × a × 6.',
        formula: 'Hình lập phương: Sxq = a×a×4  •  Stp = a×a×6',
      },
    ],
    examples: [
      {
        problem: 'Hộp sữa đặc và ống tre có dạng hình khối gì?',
        steps: [
          'Có 2 mặt đáy phẳng hình tròn bằng nhau và thân tròn cong.',
          'Đó là hình trụ.',
        ],
        answer: 'Hình trụ',
      },
      {
        problem: 'Tính diện tích toàn phần hình lập phương có cạnh 5 cm.',
        steps: [
          'Diện tích 1 mặt: 5 × 5 = 25 (cm²).',
          'Diện tích toàn phần (6 mặt): 25 × 6 = 150 (cm²).',
        ],
        answer: '150 cm²',
      },
    ],
    tips: [
      'Hình lập phương có 6 mặt bằng nhau, 8 đỉnh và 12 cạnh bằng nhau!',
    ],
  },
};
