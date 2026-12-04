import type { TopicLessonGuide } from '../types/math';

export const TOPIC_LESSONS: Record<string, TopicLessonGuide> = {
  // ======================== LỚP 1 ========================
  g1_count: {
    topicId: 'g1_count',
    objectives: [
      'Đếm chính xác số lượng đồ vật trong phạm vi 20 không bị sót hay đếm trùng.',
      'Biết tách và gộp nhóm 5, nhóm 10 để đếm nhanh hơn.',
      'Hiểu ý nghĩa của phép cộng khi gộp hai nhóm đồ vật lại với nhau.',
    ],
    keyPoints: [
      {
        title: 'Đếm theo nhóm 5 và nhóm 10',
        detail: 'Thay vì đếm từng cái một từ đầu, bé hãy gom đủ 10 vật thành 1 chục rồi đếm tiếp phần dư.',
        formula: '1 chục + 4 đơn vị = 14',
      },
      {
        title: 'Gộp hai nhóm bằng phép cộng',
        detail: 'Khi hỏi "cả hai nhóm có tất cả bao nhiêu", ta lấy số lượng nhóm 1 cộng với số lượng nhóm 2.',
        formula: 'Tổng = Nhóm 1 + Nhóm 2',
      },
    ],
    examples: [
      {
        problem: 'Trên đĩa có 10 quả táo đỏ và 6 quả táo xanh. Hỏi có tất cả bao nhiêu quả táo?',
        steps: [
          'Đếm nhóm táo đỏ: có đúng 1 chục (10 quả).',
          'Đếm tiếp nhóm táo xanh: 11, 12, 13, 14, 15, 16.',
          'Gộp lại: 10 + 6 = 16 quả táo.',
        ],
        answer: '16 quả táo',
      },
      {
        problem: 'Nhóm 1 có 7 ngôi sao, nhóm 2 có 5 ngôi sao. Cả hai nhóm có mấy ngôi sao?',
        steps: [
          'Tách 5 = 3 + 2 để ghép 7 + 3 = 10 cho tròn chục.',
          'Cộng thêm 2 còn lại: 10 + 2 = 12.',
        ],
        answer: '12 ngôi sao',
      },
    ],
    tips: [
      'Khi đếm hình nhiều, hãy chỉ tay từ trái sang phải, từ hàng trên xuống hàng dưới.',
      'Mỗi hàng trên màn hình có tối đa 5 hình — 2 hàng đầy luôn bằng 10!',
    ],
  },

  g1_compare: {
    topicId: 'g1_compare',
    objectives: [
      'Hiểu và dùng đúng 3 dấu so sánh: lớn hơn (>), bé hơn (<) và bằng nhau (=).',
      'So sánh nhanh các số có 2 chữ số trong phạm vi 100.',
      'Biết tính kết quả phép tính ở một vế rồi mới so sánh với vế kia.',
    ],
    keyPoints: [
      {
        title: 'Quy tắc miệng cá sấu (> và <)',
        detail: 'Đầu mở rộng luôn quay về phía số LỚN HƠN, đầu nhọn chỉ về phía số BÉ HƠN.',
        formula: 'Số lớn > Số bé   •   Số bé < Số lớn',
      },
      {
        title: 'So sánh số có 2 chữ số',
        detail: 'So sánh chữ số hàng chục trước. Số nào có hàng chục lớn hơn thì lớn hơn. Nếu hàng chục bằng nhau mới so sánh hàng đơn vị.',
        formula: '47 > 39 (vì 4 chục > 3 chục)',
      },
    ],
    examples: [
      {
        problem: 'Điền dấu thích hợp: 52 ⬜ 48',
        steps: [
          'So sánh hàng chục: 52 có 5 chục, 48 có 4 chục.',
          'Vì 5 > 4 nên 52 lớn hơn 48.',
        ],
        answer: '>',
      },
      {
        problem: 'Điền dấu thích hợp: 6 + 7 ⬜ 14',
        steps: [
          'Tính vế trái trước: 6 + 7 = 13.',
          'So sánh 13 và 14: cùng có 1 chục, hàng đơn vị 3 < 4 nên 13 < 14.',
        ],
        answer: '<',
      },
    ],
    tips: [
      'Đừng vội nhìn hàng đơn vị trước! Ví dụ 31 vẫn lớn hơn 29 vì 3 chục > 2 chục.',
      'Nếu một bên là phép tính (ví dụ 8 + 5), luôn tính ra con số trước khi chọn dấu.',
    ],
  },

  g1_add_sub_10: {
    topicId: 'g1_add_sub_10',
    objectives: [
      'Tính nhẩm thành thạo phép cộng và phép trừ trong phạm vi 10.',
      'Biết dùng tia số: cộng thì nhảy sang phải, trừ thì lùi sang trái.',
      'Ghi nhớ các cặp số cộng lại bằng 10 (bạn thân của 10).',
    ],
    keyPoints: [
      {
        title: 'Cộng tiến – Trừ lùi trên tia số',
        detail: 'Xuất phát từ số thứ nhất: phép cộng đi thêm sang phải, phép trừ đếm lùi sang trái.',
        formula: 'a + b (tiến b bước)  •  a − b (lùi b bước)',
      },
      {
        title: 'Các cặp số "bạn thân" tạo thành 10',
        detail: 'Ghi nhớ nhanh để tính nhẩm siêu tốc: 1+9, 2+8, 3+7, 4+6, 5+5 đều bằng 10.',
        formula: '1+9 = 2+8 = 3+7 = 4+6 = 5+5 = 10',
      },
    ],
    examples: [
      {
        problem: 'Tính: 6 + 3 = ?',
        steps: [
          'Đứng ở số 6 trên tia số.',
          'Đếm tiến thêm 3 bước: 7, 8, 9.',
        ],
        answer: '9',
      },
      {
        problem: 'Tính: 9 − 4 = ?',
        steps: [
          'Đứng ở số 9 trên tia số.',
          'Đếm lùi lại 4 bước: 8, 7, 6, 5.',
        ],
        answer: '5',
      },
    ],
    tips: [
      'Với phép cộng, đổi chỗ hai số không làm đổi kết quả: 2 + 7 cũng bằng 7 + 2 (đếm từ số lớn sẽ nhanh hơn!).',
      'Kiểm tra lại phép trừ bằng phép cộng: 9 − 4 = 5 vì 5 + 4 = 9.',
    ],
  },

  g1_add_sub_100: {
    topicId: 'g1_add_sub_100',
    objectives: [
      'Hiểu cấu tạo số có 2 chữ số gồm hàng chục và hàng đơn vị.',
      'Thực hiện thành thạo phép cộng, trừ không nhớ trong phạm vi 100.',
    ],
    keyPoints: [
      {
        title: 'Cộng, trừ thẳng hàng (từ phải sang trái)',
        detail: 'Lấy hàng đơn vị cộng/trừ hàng đơn vị, sau đó lấy hàng chục cộng/trừ hàng chục.',
        formula: '(chục ± chục) ghép với (đơn vị ± đơn vị)',
      },
      {
        title: 'Số tròn chục',
        detail: '10 = 1 chục, 20 = 2 chục... Cộng 30 + 40 chính là 3 chục + 4 chục = 7 chục = 70.',
        formula: '30 + 40 = 70',
      },
    ],
    examples: [
      {
        problem: 'Tính: 42 + 25 = ?',
        steps: [
          'Cộng hàng đơn vị: 2 + 5 = 7.',
          'Cộng hàng chục: 4 + 2 = 6 (tức 60).',
          'Ghép lại: 6 chục và 7 đơn vị là 67.',
        ],
        answer: '67',
      },
      {
        problem: 'Tính: 78 − 34 = ?',
        steps: [
          'Trừ hàng đơn vị: 8 − 4 = 4.',
          'Trừ hàng chục: 7 − 3 = 4.',
          'Ghép lại ta được 44.',
        ],
        answer: '44',
      },
    ],
    tips: [
      'Luôn tính hàng đơn vị trước để hình thành thói quen tốt cho phép tính có nhớ ở Lớp 2.',
      'Khi trừ, không bao giờ lấy số nhỏ trừ số lớn!',
    ],
  },

  g1_shapes_clock: {
    topicId: 'g1_shapes_clock',
    objectives: [
      'Phân biệt chính xác 4 hình phẳng cơ bản: hình tròn, tam giác, hình vuông, hình chữ nhật.',
      'Đọc đúng giờ đúng trên đồng hồ kim.',
    ],
    keyPoints: [
      {
        title: 'Nhận biết 4 hình phẳng',
        detail: 'Tam giác có 3 cạnh; Hình vuông có 4 cạnh bằng nhau; Hình chữ nhật có 2 cạnh dài & 2 cạnh ngắn; Hình tròn không có góc nhọn.',
      },
      {
        title: 'Cách xem giờ đúng',
        detail: 'Đồng hồ có 2 kim: kim NGẮN (màu cam) chỉ giờ, kim DÀI (màu xanh) chỉ phút. Khi kim dài chỉ số 12 là giờ đúng!',
        formula: 'Kim dài ở 12 + Kim ngắn ở số N → N giờ đúng',
      },
    ],
    examples: [
      {
        problem: 'Kim ngắn chỉ số 8, kim dài chỉ số 12. Đồng hồ chỉ mấy giờ?',
        steps: [
          'Kim dài ở số 12 → giờ đúng.',
          'Kim ngắn chỉ đúng số 8 → 8 giờ.',
        ],
        answer: '8 giờ',
      },
      {
        problem: 'Hình có 4 góc vuông và 4 cạnh dài bằng nhau là hình gì?',
        steps: [
          'Đếm số cạnh: có 4 cạnh (loại hình tròn và tam giác).',
          'Cả 4 cạnh bằng nhau → đó là hình vuông.',
        ],
        answer: 'Hình vuông',
      },
    ],
    tips: [
      'Đừng nhầm kim ngắn và kim dài! Nhớ câu: "Ngắn chỉ giờ, Dài chỉ phút".',
      'Hình vuông là trường hợp đặc biệt có 4 cạnh đều bằng nhau, còn hình chữ nhật có cạnh dài hơn cạnh rộng.',
    ],
  },

  // ======================== LỚP 2 ========================
  g2_add_sub_carry: {
    topicId: 'g2_add_sub_carry',
    objectives: [
      'Thực hiện thành thạo phép cộng có nhớ và phép trừ có nhớ trong phạm vi 100.',
      'Tránh lỗi quên cộng/trừ số nhớ ở hàng chục.',
    ],
    keyPoints: [
      {
        title: 'Cộng có nhớ qua 10',
        detail: 'Khi tổng hàng đơn vị từ 10 trở lên, viết chữ số hàng đơn vị và NHỚ 1 sang hàng chục.',
        formula: '48 + 27: 8+7=15 (viết 5 nhớ 1) → 4+2+1=7 → 75',
      },
      {
        title: 'Trừ có nhớ (mượn 1 chục)',
        detail: 'Khi chữ số đơn vị trên bé hơn dưới, mượn 1 chục (cộng thêm 10) để trừ, rồi trả 1 vào hàng chục của số trừ.',
        formula: '62 − 27: 12−7=5 (nhớ 1) → 6−(2+1)=3 → 35',
      },
    ],
    examples: [
      {
        problem: 'Tính: 37 + 46 = ?',
        steps: [
          'Hàng đơn vị: 7 + 6 = 13, viết 3 nhớ 1.',
          'Hàng chục: 3 + 4 = 7, thêm 1 nhớ bằng 8.',
          'Kết quả: 83.',
        ],
        answer: '83',
      },
      {
        problem: 'Tính: 71 − 28 = ?',
        steps: [
          'Hàng đơn vị: 1 không trừ được 8, lấy 11 − 8 = 3, viết 3 nhớ 1.',
          'Hàng chục: 2 thêm 1 bằng 3; lấy 7 − 3 = 4.',
          'Kết quả: 43.',
        ],
        answer: '43',
      },
    ],
    tips: [
      'Mẹo nhẩm cộng nhanh: 37 + 46 = (37 + 3) + 43 = 40 + 43 = 83.',
      'Mỗi khi làm xong phép trừ, thử cộng ngược lại (43 + 28 = 71) để chắc chắn đúng 100%!',
    ],
  },

  g2_add_sub_1000: {
    topicId: 'g2_add_sub_1000',
    objectives: [
      'Cộng trừ chính xác các số có 3 chữ số trong phạm vi 1000.',
      'Vận dụng thành thạo quy tắc tìm thành phần chưa biết (tìm x).',
    ],
    keyPoints: [
      {
        title: 'Tìm số hạng chưa biết (x + a = b)',
        detail: 'Muốn tìm một số hạng, ta lấy TỔNG trừ đi số hạng đã biết.',
        formula: 'x + a = b  ⇒  x = b − a',
      },
      {
        title: 'Tìm số bị trừ (x − a = b) & số trừ (a − x = b)',
        detail: 'Tìm số bị trừ: lấy Hiệu + Số trừ. Tìm số trừ: lấy Số bị trừ − Hiệu.',
        formula: 'x − a = b ⇒ x = b + a   •   a − x = b ⇒ x = a − b',
      },
    ],
    examples: [
      {
        problem: 'Tìm x biết: x + 38 = 85',
        steps: [
          'x là số hạng chưa biết.',
          'x = 85 − 38 = 47.',
          'Thử lại: 47 + 38 = 85 (Đúng!).',
        ],
        answer: '47',
      },
      {
        problem: 'Tính: 345 + 278 = ?',
        steps: [
          'Đơn vị: 5 + 8 = 13, viết 3 nhớ 1.',
          'Chục: 4 + 7 + 1 = 12, viết 2 nhớ 1.',
          'Trăm: 3 + 2 + 1 = 6 → Kết quả 623.',
        ],
        answer: '623',
      },
    ],
    tips: [
      'Với bài tìm x, bước quan trọng nhất là xác định tên gọi của x (số hạng, số bị trừ hay số trừ).',
      'Luôn thay giá trị x vừa tìm được vào đề bài để kiểm tra lại!',
    ],
  },

  g2_mul_div_2_5: {
    topicId: 'g2_mul_div_2_5',
    objectives: [
      'Hiểu phép nhân là tổng của nhiều số hạng bằng nhau.',
      'Thuộc lòng bảng nhân 2, bảng nhân 5, bảng chia 2 và bảng chia 5.',
    ],
    keyPoints: [
      {
        title: 'Bản chất phép nhân',
        detail: '2 × 4 nghĩa là lấy số 2 cộng với nhau 4 lần: 2 + 2 + 2 + 2 = 8.',
        formula: 'a × n = a + a + ... + a (n lần)',
      },
      {
        title: 'Mối quan hệ giữa nhân và chia',
        detail: 'Biết 1 phép nhân, ta suy ra ngay phép chia tương ứng!',
        formula: '5 × 6 = 30  ⇒  30 : 5 = 6 và 30 : 6 = 5',
      },
    ],
    examples: [
      {
        problem: 'Tính: 5 × 7 = ?',
        steps: [
          'Đếm cách 5 bảy lần: 5, 10, 15, 20, 25, 30, 35.',
          'Vậy 5 × 7 = 35.',
        ],
        answer: '35',
      },
      {
        problem: 'Tính: 18 : 2 = ?',
        steps: [
          'Nhớ bảng nhân 2: 2 × 9 = 18.',
          'Suy ra 18 : 2 = 9.',
        ],
        answer: '9',
      },
    ],
    tips: [
      'Tích trong bảng nhân 2 luôn là số chẵn (tận cùng 0, 2, 4, 6, 8).',
      'Tích trong bảng nhân 5 luôn tận cùng là 0 hoặc 5!',
    ],
  },

  g2_units_time: {
    topicId: 'g2_units_time',
    objectives: [
      'Xem thành thạo đồng hồ khi kim phút chỉ số 3 (15 phút) và số 6 (30 phút / giờ rưỡi).',
      'Đổi nhanh các đơn vị đo độ dài (cm, dm, m, km) và dung tích/khối lượng.',
    ],
    keyPoints: [
      {
        title: 'Xem giờ hơn 15 phút và 30 phút',
        detail: 'Kim dài chỉ số 3 là 15 phút; chỉ số 6 là 30 phút (giờ rưỡi). Lúc này kim ngắn nằm giữa hai số — luôn đọc số NHỎ hơn mà kim ngắn vừa đi qua.',
        formula: 'Số 3 = 15 phút  •  Số 6 = 30 phút',
      },
      {
        title: 'Bảng đổi đơn vị đo độ dài',
        detail: 'Mỗi đơn vị liền kề nhau gấp kém nhau 10 lần (riêng km và m gấp nhau 1000 lần).',
        formula: '1 dm = 10 cm  •  1 m = 10 dm = 100 cm  •  1 km = 1000 m',
      },
    ],
    examples: [
      {
        problem: 'Kim ngắn ở giữa số 4 và số 5, kim dài chỉ số 6. Mấy giờ?',
        steps: [
          'Kim ngắn vừa đi qua số 4 → 4 giờ.',
          'Kim dài chỉ số 6 → 30 phút.',
        ],
        answer: '4 giờ 30 phút',
      },
      {
        problem: 'Đổi đơn vị: 6 m = ? cm',
        steps: [
          'Ta biết 1 m = 100 cm.',
          '6 m = 6 × 100 = 600 cm.',
        ],
        answer: '600 cm',
      },
    ],
    tips: [
      'Khi đổi từ đơn vị LỚN sang đơn vị BÉ, ta nhân (thêm chữ số 0 vào bên phải).',
      'Nhớ đọc số giờ mà kim ngắn ĐÃ đi qua, không đọc số sắp tới!',
    ],
  },

  g2_word_problems: {
    topicId: 'g2_word_problems',
    objectives: [
      'Đọc hiểu đề toán có lời văn, phân biệt rõ dạng "nhiều hơn" và "ít hơn".',
      'Biết dùng sơ đồ đoạn thẳng để không bao giờ chọn nhầm phép tính.',
    ],
    keyPoints: [
      {
        title: 'Bài toán "Nhiều hơn"',
        detail: 'Biết số bé và phần nhiều hơn, muốn tìm số lớn ta làm phép CỘNG.',
        formula: 'Số lớn = Số bé + Phần nhiều hơn',
      },
      {
        title: 'Bài toán "Ít hơn"',
        detail: 'Biết số lớn và phần ít hơn, muốn tìm số bé ta làm phép TRỪ.',
        formula: 'Số bé = Số lớn − Phần ít hơn',
      },
    ],
    examples: [
      {
        problem: 'An có 18 viên bi. Bình có nhiều hơn An 7 viên bi. Hỏi Bình có bao nhiêu viên bi?',
        steps: [
          'Nhìn sơ đồ: đoạn của Bình dài hơn đoạn của An 7 đơn vị.',
          'Số viên bi của Bình là: 18 + 7 = 25 (viên bi).',
        ],
        answer: '25 viên bi',
      },
      {
        problem: 'Lan gấp được 34 bông hoa. Mai gấp ít hơn Lan 9 bông hoa. Hỏi Mai gấp được bao nhiêu bông hoa?',
        steps: [
          'Đoạn của Mai ngắn hơn đoạn của Lan 9 đơn vị.',
          'Số bông hoa của Mai là: 34 − 9 = 25 (bông hoa).',
        ],
        answer: '25 bông hoa',
      },
    ],
    tips: [
      'Đọc kỹ câu hỏi xem đề hỏi ai nhiều hơn, ai ít hơn để không bị bẫy câu chữ!',
      'Quan sát sơ đồ đoạn thẳng minh họa: đoạn dài hơn thì cộng, đoạn ngắn hơn thì trừ.',
    ],
  },

  // ======================== LỚP 3 ========================
  g3_mul_div_table: {
    topicId: 'g3_mul_div_table',
    objectives: [
      'Thuộc và phản xạ nhanh bảng nhân, bảng chia từ 3 đến 9.',
      'Vận dụng tính chất giao hoán của phép nhân để nhớ nhanh gấp đôi.',
    ],
    keyPoints: [
      {
        title: 'Tính chất giao hoán',
        detail: 'Đổi chỗ hai thừa số thì tích không đổi: nếu quên 8 × 7, hãy nghĩ 7 × 8 = 56!',
        formula: 'a × b = b × a',
      },
      {
        title: 'Mẹo bảng nhân 9 bằng ngón tay / tổng chữ số',
        detail: 'Trong bảng nhân 9, tổng hai chữ số của tích luôn bằng 9 (18, 27, 36, 45, 54, 63, 72, 81)!',
        formula: '9 × n = 10 × n − n',
      },
    ],
    examples: [
      {
        problem: 'Tính nhẩm: 7 × 8 = ?',
        steps: [
          'Có thể tách 7 × 8 = 7 × 5 + 7 × 3 = 35 + 21 = 56.',
          'Hoặc nhớ câu vui: "5, 6, 7, 8 → 56 = 7 × 8"!',
        ],
        answer: '56',
      },
      {
        problem: 'Tính nhẩm: 63 : 9 = ?',
        steps: [
          'Dựa vào bảng nhân 9: 9 × 7 = 63.',
          'Suy ra 63 : 9 = 7.',
        ],
        answer: '7',
      },
    ],
    tips: [
      'Quên một phép nhân? Hãy lấy phép nhân liền trước cộng thêm một lần nữa (ví dụ 6 × 7 = 6 × 6 + 6 = 42).',
      'Luyện đều mỗi ngày 5 phút sẽ giúp con tính nhẩm cực nhanh cho cả Lớp 4 và Lớp 5!',
    ],
  },

  g3_mul_div_multi: {
    topicId: 'g3_mul_div_multi',
    objectives: [
      'Nhân thành thạo số có 2–3 chữ số với số có 1 chữ số.',
      'Chia số có 2–3 chữ số cho số có 1 chữ số (chia hết và chia có dư).',
    ],
    keyPoints: [
      {
        title: 'Quy tắc nhân với số có 1 chữ số',
        detail: 'Nhân lần lượt từ phải sang trái (đơn vị → chục → trăm), nhớ sang hàng kế tiếp nếu tích ≥ 10.',
        formula: '124 × 3 = 300 + 60 + 12 = 372',
      },
      {
        title: 'Quy tắc phép chia có dư',
        detail: 'Số bị chia = Thương × Số chia + Số dư. Số dư LUÔN BÉ HƠN số chia!',
        formula: '0 < Số dư < Số chia',
      },
    ],
    examples: [
      {
        problem: 'Tính: 136 × 4 = ?',
        steps: [
          '4 × 6 = 24, viết 4 nhớ 2.',
          '4 × 3 = 12, thêm 2 = 14, viết 4 nhớ 1.',
          '4 × 1 = 4, thêm 1 = 5 → Kết quả 544.',
        ],
        answer: '544',
      },
      {
        problem: 'Tìm số dư của phép chia 47 : 5',
        steps: [
          'Tìm số lớn nhất chia hết cho 5 mà nhỏ hơn 47: đó là 45 (vì 5 × 9 = 45).',
          'Số dư = 47 − 45 = 2 (nhỏ hơn 5 → hợp lệ).',
        ],
        answer: '2',
      },
    ],
    tips: [
      'Với phép chia có dư, số dư lớn nhất có thể luôn bằng (Số chia − 1).',
      'Khi nhân nhẩm, bé có thể tách hàng trăm, chục, đơn vị rồi cộng lại rất dễ kiểm tra.',
    ],
  },

  g3_expressions: {
    topicId: 'g3_expressions',
    objectives: [
      'Thực hiện chính xác thứ tự các phép tính trong biểu thức số.',
      'Tránh lỗi phổ biến là tính từ trái sang phải bất chấp dấu nhân/chia hay dấu ngoặc.',
    ],
    keyPoints: [
      {
        title: '3 Quy tắc vàng về thứ tự phép tính',
        detail: '1) Có dấu ngoặc ( ) → tính TRONG NGOẶC trước.\n2) Không có ngoặc → NHÂN, CHIA trước; CỘNG, TRỪ sau.\n3) Chỉ có cộng/trừ hoặc chỉ có nhân/chia → tính từ trái sang phải.',
        formula: '( )  →  ×, :  →  +, −',
      },
    ],
    examples: [
      {
        problem: 'Tính giá trị biểu thức: 45 + 12 × 3',
        steps: [
          'Không có ngoặc, có phép nhân → làm 12 × 3 trước = 36.',
          'Tiếp theo làm phép cộng: 45 + 36 = 81.',
        ],
        answer: '81',
      },
      {
        problem: 'Tính giá trị biểu thức: (18 + 12) × 4',
        steps: [
          'Có ngoặc → tính trong ngoặc trước: 18 + 12 = 30.',
          'Nhân kết quả với 4: 30 × 4 = 120.',
        ],
        answer: '120',
      },
    ],
    tips: [
      'Hãy gạch chân phép tính cần làm đầu tiên trước khi đặt bút tính!',
      'Lỗi hay gặp nhất: tính 45 + 12 = 57 rồi mới nhân 3 là SAI.',
    ],
  },

  g3_geometry: {
    topicId: 'g3_geometry',
    objectives: [
      'Ghi nhớ và phân biệt rõ công thức Chu vi (P) và Diện tích (S) của hình vuông, hình chữ nhật.',
      'Dùng đúng đơn vị đo độ dài (cm) cho chu vi và đơn vị diện tích (cm²) cho diện tích.',
    ],
    keyPoints: [
      {
        title: 'Hình vuông (cạnh a)',
        detail: 'Chu vi là tổng 4 cạnh; Diện tích là cạnh nhân chính nó.',
        formula: 'P = a × 4    •    S = a × a',
      },
      {
        title: 'Hình chữ nhật (dài a, rộng b — cùng đơn vị)',
        detail: 'Chu vi bằng tổng dài + rộng rồi nhân 2; Diện tích bằng dài nhân rộng.',
        formula: 'P = (a + b) × 2    •    S = a × b',
      },
    ],
    examples: [
      {
        problem: 'Tính chu vi hình chữ nhật có chiều dài 12 cm, chiều rộng 7 cm.',
        steps: [
          'Tổng chiều dài và chiều rộng: 12 + 7 = 19 (cm).',
          'Chu vi hình chữ nhật: 19 × 2 = 38 (cm).',
        ],
        answer: '38 cm',
      },
      {
        problem: 'Tính diện tích hình vuông có cạnh 8 cm.',
        steps: [
          'Áp dụng công thức S = a × a.',
          'Diện tích: 8 × 8 = 64 (cm²).',
        ],
        answer: '64 cm²',
      },
    ],
    tips: [
      'Chu vi là "đường viền xung quanh" (đơn vị cm, m). Diện tích là "phần bề mặt bên trong" (đơn vị cm², m²).',
      'Khi tính chu vi HCN, đừng quên đóng mở ngoặc (dài + rộng) trước khi nhân 2!',
    ],
  },

  g3_word_problems: {
    topicId: 'g3_word_problems',
    objectives: [
      'Giải thành thạo bài toán gấp một số lên nhiều lần và giảm một số đi nhiều lần.',
      'Nắm vững 2 bước giải bài toán Rút về đơn vị.',
    ],
    keyPoints: [
      {
        title: 'Gấp lên / Giảm đi nhiều lần',
        detail: 'Gấp lên n lần → nhân với n. Giảm đi n lần → chia cho n.',
        formula: 'Gấp n lần: a × n   •   Giảm n lần: a : n',
      },
      {
        title: 'Phương pháp Rút về đơn vị (2 bước)',
        detail: 'Bước 1: Tìm giá trị của 1 phần (dùng phép chia).\nBước 2: Tìm giá trị của nhiều phần (dùng phép nhân).',
        formula: 'Giá trị 1 phần = Tổng : Số phần  →  Kết quả = Giá trị 1 phần × Số phần cần tìm',
      },
    ],
    examples: [
      {
        problem: 'Có 24 chiếc bánh xếp đều vào 4 hộp. Hỏi 7 hộp như thế có bao nhiêu chiếc bánh?',
        steps: [
          'Bước 1 (Rút về 1 hộp): Mỗi hộp có 24 : 4 = 6 (chiếc bánh).',
          'Bước 2 (Tính 7 hộp): 7 hộp có 6 × 7 = 42 (chiếc bánh).',
        ],
        answer: '42 chiếc bánh',
      },
      {
        problem: 'An có 9 viên bi, số bi của Bình gấp 4 lần số bi của An. Hỏi Bình có mấy viên bi?',
        steps: [
          'Gấp 4 lần nghĩa là nhân 4.',
          'Số bi của Bình là: 9 × 4 = 36 (viên bi).',
        ],
        answer: '36 viên bi',
      },
    ],
    tips: [
      'Phân biệt: "nhiều hơn 4" là cộng 4 (+4), còn "gấp 4 lần" là nhân 4 (×4)!',
    ],
  },

  // ======================== LỚP 4 ========================
  g4_large_ops: {
    topicId: 'g4_large_ops',
    objectives: [
      'Vận dụng tính chất giao hoán, kết hợp và phân phối để tính bằng cách thuận tiện nhất.',
      'Ghi nhớ các "cặp số vàng" nhân nhau ra tròn trăm, tròn nghìn.',
    ],
    keyPoints: [
      {
        title: 'Các cặp số tròn trăm, tròn nghìn',
        detail: 'Gặp các cặp này trong tích nhiều thừa số, hãy ghép chúng lại với nhau trước!',
        formula: '2 × 5 = 10  •  25 × 4 = 100  •  20 × 5 = 100  •  125 × 8 = 1000',
      },
      {
        title: 'Tính chất nhân một số với một tổng (Phân phối)',
        detail: 'Khi hai tích có chung một thừa số, ta đặt thừa số chung ra ngoài dấu ngoặc.',
        formula: 'a × b + a × c = a × (b + c)',
      },
    ],
    examples: [
      {
        problem: 'Tính thuận tiện: 25 × 17 × 4',
        steps: [
          'Ghép cặp vàng 25 và 4: (25 × 4) × 17.',
          '25 × 4 = 100.',
          '100 × 17 = 1700.',
        ],
        answer: '1700',
      },
      {
        problem: 'Tính nhanh: 36 × 42 + 36 × 58',
        steps: [
          'Đặt thừa số chung 36 ra ngoài: 36 × (42 + 58).',
          'Tính trong ngoặc: 42 + 58 = 100.',
          '36 × 100 = 3600.',
        ],
        answer: '3600',
      },
    ],
    tips: [
      'Nhân một số tự nhiên với 10, 100, 1000 chỉ cần viết thêm 1, 2, 3 chữ số 0 vào bên phải!',
    ],
  },

  g4_average: {
    topicId: 'g4_average',
    objectives: [
      'Hiểu ý nghĩa số trung bình cộng và tính đúng TBC của 2, 3, 4 hoặc nhiều số.',
      'Biết tìm tổng các số khi biết trung bình cộng và số các số hạng.',
    ],
    keyPoints: [
      {
        title: 'Công thức tìm số trung bình cộng',
        detail: 'Muốn tìm trung bình cộng của nhiều số, ta tính TỔNG của các số đó rồi chia cho SỐ CÁC SỐ HẠNG.',
        formula: 'TBC = (Tổng các số) : (Số các số hạng)',
      },
      {
        title: 'Công thức ngược tìm Tổng',
        detail: 'Biết TBC của n số là m thì Tổng của n số đó là m × n.',
        formula: 'Tổng = TBC × Số các số hạng',
      },
    ],
    examples: [
      {
        problem: 'Tìm số trung bình cộng của 14; 22 và 27.',
        steps: [
          'Tính tổng 3 số: 14 + 22 + 27 = 63.',
          'Chia cho 3 (vì có 3 số hạng): 63 : 3 = 21.',
        ],
        answer: '21',
      },
      {
        problem: 'Tìm số trung bình cộng của 12; 16; 20; 24.',
        steps: [
          'Tính tổng 4 số: (12 + 24) + (16 + 20) = 36 + 36 = 72.',
          'Chia cho 4: 72 : 4 = 18.',
        ],
        answer: '18',
      },
    ],
    tips: [
      'Số trung bình cộng bao giờ cũng nằm giữa số bé nhất và số lớn nhất trong dãy!',
      'Đếm thật kỹ xem có bao nhiêu số hạng để không chia nhầm mẫu.',
    ],
  },

  g4_fractions_intro: {
    topicId: 'g4_fractions_intro',
    objectives: [
      'Đọc và viết đúng phân số (tử số trên, mẫu số dưới).',
      'Rút gọn phân số về phân số tối giản và so sánh hai phân số khác mẫu.',
    ],
    keyPoints: [
      {
        title: 'Rút gọn phân số',
        detail: 'Chia cả tử số và mẫu số cho cùng một số tự nhiên lớn hơn 1 cho đến khi không còn chia chung được nữa.',
        formula: '12/18 = (12 : 6) / (18 : 6) = 2/3',
      },
      {
        title: 'So sánh phân số',
        detail: 'Cùng mẫu: tử lớn hơn thì lớn hơn. Khác mẫu: quy đồng mẫu số chung rồi so sánh tử số (hoặc nhân chéo!).',
        formula: 'a/b vs c/d  ⇔  (a × d) vs (c × b)',
      },
    ],
    examples: [
      {
        problem: 'Rút gọn phân số 15/20 về tối giản.',
        steps: [
          'Cả 15 và 20 đều chia hết cho 5.',
          '15 : 5 = 3 và 20 : 5 = 4 → 3/4 (tối giản).',
        ],
        answer: '3/4',
      },
      {
        problem: 'So sánh 2/3 và 3/5',
        steps: [
          'Quy đồng mẫu chung 15: 2/3 = 10/15 và 3/5 = 9/15.',
          'Vì 10 > 9 nên 2/3 > 3/5.',
        ],
        answer: '>',
      },
    ],
    tips: [
      'Dấu hiệu chia hết giúp rút gọn nhanh: tận cùng chẵn chia hết 2; tận cùng 0 hoặc 5 chia hết 5; tổng chữ số chia hết 3 thì chia hết 3.',
      'Nếu hai phân số cùng tử số: mẫu số nào BÉ hơn thì phân số đó LỚN hơn (ví dụ 1/2 > 1/4)!',
    ],
  },

  g4_fractions_ops: {
    topicId: 'g4_fractions_ops',
    objectives: [
      'Thực hiện chính xác 4 phép tính cộng, trừ, nhân, chia phân số.',
      'Luôn rút gọn kết quả về phân số tối giản.',
    ],
    keyPoints: [
      {
        title: 'Cộng & Trừ phân số',
        detail: 'Phải quy đồng về CÙNG MẪU SỐ trước, sau đó cộng/trừ tử số và giữ nguyên mẫu số.',
        formula: 'a/m ± b/m = (a ± b)/m',
      },
      {
        title: 'Nhân & Chia phân số',
        detail: 'Nhân: tử nhân tử, mẫu nhân mẫu. Chia: nhân phân số thứ nhất với phân số thứ hai ĐẢO NGƯỢC.',
        formula: 'a/b × c/d = (a×c)/(b×d)   •   a/b : c/d = a/b × d/c',
      },
    ],
    examples: [
      {
        problem: 'Tính: 2/3 + 1/6',
        steps: [
          'Chọn mẫu số chung là 6: 2/3 = 4/6.',
          'Cộng tử số: 4/6 + 1/6 = 5/6.',
        ],
        answer: '5/6',
      },
      {
        problem: 'Tính: 3/4 : 1/2',
        steps: [
          'Đảo ngược 1/2 thành 2/1.',
          'Nhân: 3/4 × 2/1 = 6/4 = 3/2.',
        ],
        answer: '3/2',
      },
    ],
    tips: [
      'Tuyệt đối KHÔNG cộng mẫu số với mẫu số khi cộng phân số!',
      'Khi chia phân số, chỉ đảo ngược phân số thứ HAI (số chia), giữ nguyên phân số thứ nhất.',
    ],
  },

  g4_sum_diff: {
    topicId: 'g4_sum_diff',
    objectives: [
      'Nhận diện đúng bài toán Tìm hai số khi biết Tổng và Hiệu.',
      'Thuộc và áp dụng nhanh 2 công thức tìm Số lớn và Số bé.',
    ],
    keyPoints: [
      {
        title: 'Công thức bài toán Tổng – Hiệu',
        detail: 'Biết Tổng và Hiệu của hai số, ta tính thẳng số lớn hoặc số bé rồi suy ra số còn lại.',
        formula: 'Số lớn = (Tổng + Hiệu) : 2   •   Số bé = (Tổng − Hiệu) : 2',
      },
    ],
    examples: [
      {
        problem: 'Tổng của hai số là 46, hiệu của chúng là 12. Tìm số lớn và số bé.',
        steps: [
          'Số lớn = (46 + 12) : 2 = 58 : 2 = 29.',
          'Số bé = 29 − 12 = 17 (hoặc (46 − 12) : 2 = 17).',
          'Thử lại: 29 + 17 = 46 và 29 − 17 = 12 ✓',
        ],
        answer: 'Số lớn: 29, Số bé: 17',
      },
      {
        problem: 'Lớp 4A có 36 học sinh, số nữ nhiều hơn số nam 4 bạn. Tìm số học sinh nam.',
        steps: [
          'Tổng = 36, Hiệu = 4. Số bạn nam là số bé.',
          'Số bạn nam = (36 − 4) : 2 = 32 : 2 = 16 (bạn).',
        ],
        answer: '16 bạn nam',
      },
    ],
    tips: [
      'Mẹo nhớ: Tìm số LỚN thì dùng dấu CỘNG (+), tìm số BÉ thì dùng dấu TRỪ (−), rồi chia 2!',
      'Đừng quên bước chia cho 2 ở cuối cùng nhé!',
    ],
  },

  // ======================== LỚP 5 ========================
  g5_decimals_ops: {
    topicId: 'g5_decimals_ops',
    objectives: [
      'Cộng, trừ, nhân, chia thành thạo số thập phân.',
      'Biết quy tắc dịch dấu phẩy khi nhân/chia nhẩm với 10, 100, 1000.',
    ],
    keyPoints: [
      {
        title: 'Cộng & Trừ số thập phân',
        detail: 'Đặt tính sao cho DẤU PHẨY THẲNG CỘT NHAU, thực hiện như số tự nhiên rồi hạ dấu phẩy thẳng cột xuống kết quả.',
        formula: '3,5 + 2,75 = 3,50 + 2,75 = 6,25',
      },
      {
        title: 'Nhân & Chia số thập phân',
        detail: 'Nhân: nhân như số tự nhiên rồi đếm tổng số chữ số sau dấu phẩy để tách từ phải sang trái. Nhân với 10 → dịch phẩy sang phải 1 chữ số.',
        formula: '2,4 × 10 = 24   •   2,4 × 3 = 7,2',
      },
    ],
    examples: [
      {
        problem: 'Tính: 4,8 + 2,5 = ?',
        steps: [
          'Phần thập phân: 8 + 5 = 13, viết 3 nhớ 1.',
          'Phần nguyên: 4 + 2 + 1 = 7.',
          'Đặt dấu phẩy thẳng cột → 7,3.',
        ],
        answer: '7,3',
      },
      {
        problem: 'Tính: 12,6 : 3 = ?',
        steps: [
          'Chia phần nguyên: 12 : 3 = 4, viết 4 rồi viết dấu phẩy.',
          'Hạ 6: 6 : 3 = 2 → Kết quả 4,2.',
        ],
        answer: '4,2',
      },
    ],
    tips: [
      'Trong chương trình Việt Nam, số thập phân viết bằng dấu phẩy (ví dụ 3,5), phần mềm chấp nhận cả dấu phẩy (,) và dấu chấm (.).',
      'Khi trừ số thập phân, có thể viết thêm số 0 ở tận cùng bên phải phần thập phân (ví dụ 5 = 5,0) để dễ trừ!',
    ],
  },

  g5_percent: {
    topicId: 'g5_percent',
    objectives: [
      'Hiểu bản chất tỉ số phần trăm (phần trên 100).',
      'Giải thành thạo 2 dạng cơ bản: Tìm tỉ số phần trăm của 2 số và Tìm a% của một số.',
    ],
    keyPoints: [
      {
        title: 'Dạng 1: Tìm tỉ số phần trăm của a và b',
        detail: 'Tìm thương a : b dưới dạng số thập phân, rồi nhân nhẩm với 100 và viết thêm kí hiệu %.',
        formula: '(a : b) × 100%',
      },
      {
        title: 'Dạng 2: Tìm p% của số A',
        detail: 'Lấy A chia cho 100 (để ra 1%) rồi nhân với p (hoặc A × p : 100).',
        formula: 'p% của A = (A : 100) × p',
      },
    ],
    examples: [
      {
        problem: 'Tìm 25% của 120.',
        steps: [
          '1% của 120 là: 120 : 100 = 1,2.',
          '25% của 120 là: 1,2 × 25 = 30 (hoặc mẹo: 25% = 1/4, nên 120 : 4 = 30).',
        ],
        answer: '30',
      },
      {
        problem: 'Lớp có 40 học sinh, trong đó có 12 học sinh giỏi. Tỉ số phần trăm học sinh giỏi là bao nhiêu?',
        steps: [
          'Tìm thương: 12 : 40 = 0,3.',
          'Đổi sang phần trăm: 0,3 × 100% = 30%.',
        ],
        answer: '30%',
      },
    ],
    tips: [
      'Mẹo tính siêu nhanh: 50% = chia 2; 25% = chia 4; 20% = chia 5; 10% = chia 10!',
    ],
  },

  g5_geometry_area: {
    topicId: 'g5_geometry_area',
    objectives: [
      'Ghi nhớ chính xác bộ 4 công thức hình học phẳng Lớp 5: Tam giác, Hình thang, Chu vi & Diện tích Hình tròn.',
      'Chú ý luôn đổi các kích thước về cùng một đơn vị đo trước khi tính.',
    ],
    keyPoints: [
      {
        title: 'Tam giác & Hình thang',
        detail: 'Tam giác lấy đáy nhân cao chia 2; Hình thang lấy tổng hai đáy nhân cao chia 2.',
        formula: 'S_tam_giác = (a × h) : 2   •   S_hình_thang = (a + b) × h : 2',
      },
      {
        title: 'Hình tròn (bán kính r, đường kính d = r × 2, π = 3,14)',
        detail: 'Phân biệt kỹ chu vi (nhân 2) với diện tích (r nhân r).',
        formula: 'C = r × 2 × 3,14   •   S = r × r × 3,14',
      },
    ],
    examples: [
      {
        problem: 'Tính diện tích hình tam giác có đáy 12 cm, chiều cao 7 cm.',
        steps: [
          'Áp dụng công thức S = (a × h) : 2.',
          'S = (12 × 7) : 2 = 84 : 2 = 42 (cm²).',
        ],
        answer: '42 cm²',
      },
      {
        problem: 'Tính diện tích hình tròn bán kính r = 5 cm.',
        steps: [
          'Áp dụng công thức S = r × r × 3,14.',
          'S = 5 × 5 × 3,14 = 25 × 3,14 = 78,5 (cm²).',
        ],
        answer: '78,5 cm²',
      },
    ],
    tips: [
      'Lỗi hay quên nhất ở tam giác và hình thang là QUÊN CHIA 2!',
      'Ở hình tròn: đề cho đường kính d thì phải chia 2 ra bán kính r trước khi tính diện tích.',
    ],
  },

  g5_volume: {
    topicId: 'g5_volume',
    objectives: [
      'Tính chính xác thể tích hình hộp chữ nhật và hình lập phương.',
      'Sử dụng đúng đơn vị đo thể tích: cm³, dm³, m³.',
    ],
    keyPoints: [
      {
        title: 'Thể tích hình hộp chữ nhật',
        detail: 'Lấy chiều dài nhân chiều rộng rồi nhân chiều cao (cùng một đơn vị đo).',
        formula: 'V = a × b × c',
      },
      {
        title: 'Thể tích hình lập phương',
        detail: 'Hình lập phương có 3 kích thước bằng nhau đều bằng cạnh a.',
        formula: 'V = a × a × a',
      },
    ],
    examples: [
      {
        problem: 'Tính thể tích hình hộp chữ nhật dài 8 dm, rộng 5 dm, cao 4 dm.',
        steps: [
          'Áp dụng V = a × b × c.',
          'V = 8 × 5 × 4 = 40 × 4 = 160 (dm³).',
        ],
        answer: '160 dm³',
      },
      {
        problem: 'Tính thể tích hình lập phương cạnh 5 cm.',
        steps: [
          'Áp dụng V = a × a × a.',
          'V = 5 × 5 × 5 = 25 × 5 = 125 (cm³).',
        ],
        answer: '125 cm³',
      },
    ],
    tips: [
      'Đừng nhầm thể tích hình lập phương a × a × a với a × 3 nhé! Ví dụ cạnh 4 thì V = 4 × 4 × 4 = 64.',
      'Nhớ: 1 dm³ = 1 lít và 1 dm³ = 1000 cm³.',
    ],
  },

  g5_motion: {
    topicId: 'g5_motion',
    objectives: [
      'Thuộc tam giác công thức chuyển động đều (vận tốc v, quãng đường s, thời gian t).',
      'Đảm bảo thống nhất đơn vị giữa v (km/giờ), s (km) và t (giờ).',
    ],
    keyPoints: [
      {
        title: 'Bộ 3 công thức Chuyển động đều',
        detail: 'Quãng đường là đại lượng lớn nhất nằm trên đỉnh tam giác (bằng tích v × t).',
        formula: 's = v × t   •   v = s : t   •   t = s : v',
      },
    ],
    examples: [
      {
        problem: 'Một ô tô chạy với vận tốc 50 km/giờ trong 2,5 giờ. Tính quãng đường ô tô đi được.',
        steps: [
          'Tóm tắt: v = 50 km/giờ; t = 2,5 giờ.',
          'Quãng đường s = v × t = 50 × 2,5 = 125 (km).',
        ],
        answer: '125 km',
      },
      {
        problem: 'Một xe máy đi quãng đường 120 km hết 3 giờ. Tính vận tốc của xe máy.',
        steps: [
          'Tóm tắt: s = 120 km; t = 3 giờ.',
          'Vận tốc v = s : t = 120 : 3 = 40 (km/giờ).',
        ],
        answer: '40 km/giờ',
      },
    ],
    tips: [
      'Cách nhớ cực dễ: Quãng đường s dài nhất nên phải NHÂN (v × t); còn tìm v hoặc t đều lấy s CHIA cho đại lượng kia!',
      'Đổi phút sang giờ: 30 phút = 0,5 giờ; 15 phút = 0,25 giờ; 45 phút = 0,75 giờ.',
    ],
  },
};

export function getLessonGuide(topicId: string): TopicLessonGuide | undefined {
  return TOPIC_LESSONS[topicId];
}
