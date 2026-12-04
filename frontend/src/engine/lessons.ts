import type { TopicLessonGuide } from '../types/math';
import { EXTRA_TOPIC_LESSONS } from './extraLessons';

export const TOPIC_LESSONS: Record<string, TopicLessonGuide> = {
  // ======================== LỚP 1 (12 CHUYÊN ĐỀ CHI TIẾT) ========================
  g1_1_shapes: {
    topicId: 'g1_1_shapes',
    objectives: [
      'Nhận biết và gọi đúng tên: hình vuông, hình tròn, hình tam giác (và hình chữ nhật).',
      'Liên hệ được các hình học với đồ vật quen thuộc xung quanh nhà và lớp học.',
      'Đếm được số cạnh, số góc nhọn của mỗi hình phẳng.',
    ],
    keyPoints: [
      {
        title: 'Đặc điểm của 3 hình cơ bản (và hình chữ nhật)',
        detail: '• Hình vuông: có 4 cạnh thẳng BẰNG NHAU và 4 góc vuông (như viên gạch hoa, mặt xúc xắc).\n• Hình tròn: đường cong khép kín, không có góc nhọn (như bánh xe, mặt đồng hồ, đồng xu).\n• Hình tam giác: có 3 cạnh thẳng và 3 đỉnh nhọn (như biển báo giao thông, thước ê-ke).\n• Hình chữ nhật: có 2 cạnh dài bằng nhau và 2 cạnh ngắn bằng nhau (như quyển vở, bảng lớp).',
        formula: 'Tam giác: 3 cạnh • Hình vuông: 4 cạnh bằng nhau • Hình tròn: 0 góc',
      },
    ],
    examples: [
      {
        problem: 'Cái bánh xe đạp và mặt đồng hồ treo tường có dạng hình gì?',
        steps: [
          'Quan sát viền ngoài: cong tròn đều, không có cạnh thẳng hay góc nhọn.',
          'Kết luận: đó là hình tròn.',
        ],
        answer: 'Hình tròn',
      },
      {
        problem: 'Biển báo giao thông hình 3 cạnh, 3 đỉnh nhọn là hình gì?',
        steps: [
          'Đếm số cạnh: có 3 cạnh thẳng khép kín.',
          'Hình có 3 cạnh là hình tam giác.',
        ],
        answer: 'Hình tam giác',
      },
    ],
    tips: [
      'Bé hãy quan sát các đồ vật trong phòng: quyển sách là hình chữ nhật, khăn tay vuông là hình vuông, nắp hộp tròn là hình tròn!',
      'Phân biệt kỹ hình vuông (4 cạnh đều nhau) và hình chữ nhật (2 cạnh dài, 2 cạnh ngắn).',
    ],
  },

  g1_2_compare_signs: {
    topicId: 'g1_2_compare_signs',
    objectives: [
      'Nhận biết và viết đúng 3 kí hiệu so sánh: lớn hơn (>), bé hơn (<), bằng nhau (=).',
      'So sánh chính xác hai số trong phạm vi 20 và so sánh phép tính với một số.',
    ],
    keyPoints: [
      {
        title: 'Cách nhớ dấu lớn hơn (>) và dấu bé hơn (<)',
        detail: 'Tưởng tượng dấu > và < như miệng chú cá sấu tham ăn: miệng mở rộng luôn quay về phía số LỚN HƠN, đầu nhọn chỉ về phía số BÉ HƠN!',
        formula: 'Số lớn > Số bé   •   Số bé < Số lớn   •   Hai số giống nhau dùng =',
      },
      {
        title: 'So sánh khi có phép tính',
        detail: 'Nếu một vế là phép cộng hoặc trừ (ví dụ 5 + 4 ⬜ 8), bé phải TÍNH kết quả phép tính trước rồi mới chọn dấu!',
        formula: '5 + 4 = 9; vì 9 > 8 nên 5 + 4 > 8',
      },
    ],
    examples: [
      {
        problem: 'Điền dấu thích hợp: 7 ⬜ 12',
        steps: [
          'Trên dãy số đếm, số 7 đứng trước số 12 nên 7 bé hơn 12.',
          'Đầu nhọn chỉ vào số 7 → chọn dấu <.',
        ],
        answer: '<',
      },
      {
        problem: 'Điền dấu thích hợp: 6 + 3 ⬜ 9',
        steps: [
          'Tính vế trái trước: 6 + 3 = 9.',
          'Hai vế cùng bằng 9 → chọn dấu =.',
        ],
        answer: '=',
      },
    ],
    tips: [
      'Đọc từ trái sang phải: "7 bé hơn 12" viết 7 < 12; "12 lớn hơn 7" viết 12 > 7.',
      'Luôn tính nhẩm vế có phép cộng/trừ ra kết quả rồi mới điền dấu nhé!',
    ],
  },

  g1_3_min_max: {
    topicId: 'g1_3_min_max',
    objectives: [
      'Tìm nhanh số bé nhất và số lớn nhất trong một nhóm số cho trước.',
      'Thuộc lòng 4 mốc số đặc biệt hay ra trong đề thi Lớp 1: số bé/lớn nhất có 1 chữ số và 2 chữ số.',
    ],
    keyPoints: [
      {
        title: '4 mốc số vàng Toán Lớp 1 cần nhớ',
        detail: '• Số có 1 chữ số gồm: 0, 1, 2, 3, 4, 5, 6, 7, 8, 9.\n• Số có 2 chữ số gồm: 10, 11, ..., 98, 99.',
        formula: '1 chữ số: bé nhất 0, lớn nhất 9   •   2 chữ số: bé nhất 10, lớn nhất 99',
      },
      {
        title: 'Cách tìm số lớn nhất / bé nhất trong dãy số',
        detail: 'Số có 2 chữ số luôn lớn hơn số có 1 chữ số. Nếu đều có 2 chữ số, so sánh chữ số hàng chục trước rồi mới đến hàng đơn vị.',
      },
    ],
    examples: [
      {
        problem: 'Tìm số lớn nhất trong các số: 14, 9, 32, 28.',
        steps: [
          'Loại số 9 vì chỉ có 1 chữ số.',
          'So sánh hàng chục của 14 (1 chục), 32 (3 chục), 28 (2 chục).',
          'Vì 3 chục lớn nhất nên số lớn nhất là 32.',
        ],
        answer: '32',
      },
      {
        problem: 'Số lớn nhất có 1 chữ số là số nào? Số bé nhất có 2 chữ số là số nào?',
        steps: [
          'Các số có 1 chữ số từ 0 đến 9 → số lớn nhất là 9.',
          'Các số có 2 chữ số từ 10 đến 99 → số bé nhất là 10.',
        ],
        answer: '9 và 10',
      },
    ],
    tips: [
      'Cẩn thận đọc kỹ đề hỏi "lớn nhất" hay "bé nhất" để không chọn ngược nhé!',
      'Đừng quên số 0 là số bé nhất có 1 chữ số!',
    ],
  },

  g1_4_points_in_out: {
    topicId: 'g1_4_points_in_out',
    objectives: [
      'Nhận biết điểm (dấu chấm nhỏ đặt tên bằng chữ cái in hoa A, B, C, D...).',
      'Phân biệt chính xác điểm nằm Ở TRONG hình và điểm nằm Ở NGOÀI hình.',
      'Đếm đúng số lượng điểm nằm bên trong hoặc bên ngoài một hình cho trước.',
    ],
    keyPoints: [
      {
        title: 'Thế nào là điểm ở trong và điểm ở ngoài hình?',
        detail: '• Điểm nằm trong vùng được tô màu (bên trong đường viền khép kín) gọi là ĐIỂM Ở TRONG HÌNH.\n• Điểm nằm bên ngoài đường viền (trên nền trắng) gọi là ĐIỂM Ở NGOÀI HÌNH.',
        formula: 'Trong vùng màu = Ở TRONG hình   •   Ngoài đường viền = Ở NGOÀI hình',
      },
    ],
    examples: [
      {
        problem: 'Cho hình tròn có điểm A, B nằm trong vùng màu xanh và điểm C nằm phía ngoài. Điểm nào ở ngoài hình tròn?',
        steps: [
          'Quan sát vị trí từng điểm so với đường viền hình tròn.',
          'Điểm A và B nằm bên trong đường tròn.',
          'Điểm C nằm hẳn bên ngoài đường tròn → đáp án là điểm C.',
        ],
        answer: 'Điểm C',
      },
      {
        problem: 'Trong hình vuông có 2 điểm M, N nằm bên trong và 2 điểm P, Q nằm bên ngoài. Có mấy điểm ở trong hình vuông?',
        steps: [
          'Đếm các điểm nằm bên trong đường viền hình vuông: điểm M (1), điểm N (2).',
          'Có tất cả 2 điểm nằm ở trong hình vuông.',
        ],
        answer: '2 điểm',
      },
    ],
    tips: [
      'Tên của điểm luôn được viết bằng chữ cái IN HOA (A, B, C, M, N...).',
      'Khi nhìn hình, hãy nhìn vào DẤU CHẤM TRÒN chứ không nhìn vào chữ cái đặt bên cạnh dấu chấm nhé!',
    ],
  },

  g1_5_segments_ruler: {
    topicId: 'g1_5_segments_ruler',
    objectives: [
      'Nhận biết đoạn thẳng nối giữa hai điểm (ví dụ đoạn thẳng AB, CD, MN).',
      'Biết dùng thước kẻ có vạch xăng-ti-mét (viết tắt là cm) để đo độ dài đoạn thẳng.',
      'Thực hiện cộng, trừ các số đo độ dài có đơn vị cm.',
    ],
    keyPoints: [
      {
        title: 'Cách đo độ dài đoạn thẳng bằng thước cm',
        detail: 'Bước 1: Đặt vạch số 0 của thước trùng đúng vào đầu bên trái (điểm A).\nBước 2: Mép thước nằm sát dọc theo đoạn thẳng.\nBước 3: Đọc số ở vạch trùng với đầu bên phải (điểm B) — đó là độ dài tính bằng cm!',
        formula: 'Xăng-ti-mét viết tắt là cm  •  Nếu đo từ vạch a đến b: Độ dài = b − a (cm)',
      },
      {
        title: 'Cộng, trừ độ dài có đơn vị cm',
        detail: 'Cộng hoặc trừ hai con số như bình thường rồi viết thêm đơn vị "cm" vào sau kết quả.',
        formula: '4 cm + 5 cm = 9 cm   •   12 cm − 4 cm = 8 cm',
      },
    ],
    examples: [
      {
        problem: 'Đoạn thẳng AB có điểm A ở vạch 0 cm và điểm B ở vạch 7 cm. Đoạn thẳng AB dài mấy cm?',
        steps: [
          'Điểm A trùng vạch số 0 trên thước.',
          'Điểm B trùng vạch số 7 trên thước → Đoạn thẳng AB dài 7 cm.',
        ],
        answer: '7 cm',
      },
      {
        problem: 'Đoạn thẳng AB dài 6 cm, đoạn thẳng BC dài 4 cm. Cả hai đoạn thẳng dài tất cả bao nhiêu cm?',
        steps: [
          'Thực hiện phép cộng: 6 + 4 = 10.',
          'Viết kèm đơn vị cm: 10 cm.',
        ],
        answer: '10 cm',
      },
    ],
    tips: [
      'Ở chế độ Nâng cao, điểm đầu có thể không đặt ở vạch 0 (ví dụ từ vạch 2 đến vạch 8) → lấy 8 − 2 = 6 cm!',
      'Luôn nhớ viết đầy đủ đơn vị cm khi làm bài tập trên vở nhé.',
    ],
  },

  g1_6_tens_numberline: {
    topicId: 'g1_6_tens_numberline',
    objectives: [
      'Hiểu rõ 1 chục = 10 đơn vị; đổi thành thạo giữa chục và đơn vị (2 chục = 20, 50 = 5 chục...).',
      'Nhận biết tia số (bắt đầu từ 0, càng sang phải số càng lớn hơn).',
      'Tìm nhanh số liền trước và số liền sau của một số trên tia số.',
    ],
    keyPoints: [
      {
        title: 'Mối quan hệ giữa Chục và Đơn vị',
        detail: 'Cứ 10 đồ vật gom lại thành 1 chục. Ví dụ: 20 quả cam = 2 chục quả cam; 40 cái kẹo = 4 chục cái kẹo.',
        formula: '1 chục = 10 đơn vị   •   n chục = n0 đơn vị',
      },
      {
        title: 'Tia số: Số liền trước & Số liền sau',
        detail: 'Trên tia số: muốn tìm số LIỀN SAU thì cộng thêm 1; muốn tìm số LIỀN TRƯỚC thì trừ đi 1.',
        formula: 'Số liền trước của a là (a − 1)   •   Số liền sau của a là (a + 1)',
      },
    ],
    examples: [
      {
        problem: 'Mẹ mua 3 chục quả trứng. Hỏi mẹ mua tất cả bao nhiêu quả trứng?',
        steps: [
          'Ta biết 1 chục = 10 đơn vị.',
          '3 chục = 30 đơn vị → Mẹ mua 30 quả trứng.',
        ],
        answer: '30 quả trứng',
      },
      {
        problem: 'Trên tia số, số liền trước của 15 là số nào? Số liền sau của 15 là số nào?',
        steps: [
          'Số liền trước đứng ngay bên trái 15: 15 − 1 = 14.',
          'Số liền sau đứng ngay bên phải 15: 15 + 1 = 16.',
        ],
        answer: 'Liền trước: 14; Liền sau: 16',
      },
    ],
    tips: [
      'Tia số bắt đầu từ số 0 ở ngoài cùng bên trái và có mũi tên chỉ sang phải.',
      'Chữ số 0 ở hàng đơn vị của số tròn chục (10, 20, 30...) cho biết có 0 đơn vị lẻ!',
    ],
  },

  g1_7_add_sub_ones: {
    topicId: 'g1_7_add_sub_ones',
    objectives: [
      'Tính nhẩm nhanh phép cộng thêm hàng đơn vị (dạng 14 + 3, 25 + 4).',
      'Tính nhẩm nhanh phép trừ bớt hàng đơn vị (dạng 18 − 5, 39 − 6).',
    ],
    keyPoints: [
      {
        title: 'Cộng thêm hàng đơn vị (không nhớ)',
        detail: 'Giữ nguyên hàng chục, chỉ cộng phần hàng đơn vị với nhau rồi ghép lại!',
        formula: '14 + 3 = (1 chục + 4 đv) + 3 đv = 1 chục + 7 đv = 17',
      },
      {
        title: 'Trừ bớt đi hàng đơn vị (không nhớ)',
        detail: 'Giữ nguyên hàng chục, lấy hàng đơn vị trừ đi phần bớt rồi ghép lại!',
        formula: '18 − 5 = (1 chục + 8 đv) − 5 đv = 1 chục + 3 đv = 13',
      },
    ],
    examples: [
      {
        problem: 'Tính: 14 + 3 = ?',
        steps: [
          '14 gồm 1 chục và 4 đơn vị.',
          'Cộng thêm 3 đơn vị: 4 + 3 = 7 đơn vị.',
          'Ghép với 1 chục → 17.',
        ],
        answer: '17',
      },
      {
        problem: 'Tính: 29 − 6 = ?',
        steps: [
          '29 gồm 2 chục và 9 đơn vị.',
          'Bớt đi 6 đơn vị: 9 − 6 = 3 đơn vị.',
          'Ghép với 2 chục → 23.',
        ],
        answer: '23',
      },
    ],
    tips: [
      'Hãy quan sát thanh chục và ô vuông đơn vị minh họa: thanh chục giữ nguyên, chỉ thêm hoặc bớt các ô vuông nhỏ!',
    ],
  },

  g1_8_compare_2digit: {
    topicId: 'g1_8_compare_2digit',
    objectives: [
      'So sánh thành thạo hai số có 2 chữ số (dạng ab và cd) trong phạm vi 100.',
      'Hiểu rõ quy tắc ưu tiên so sánh hàng chục trước, hàng đơn vị sau.',
    ],
    keyPoints: [
      {
        title: 'Quy tắc so sánh hai số ab và cd',
        detail: 'Bước 1: So sánh chữ số hàng chục (a và c). Số nào có hàng chục lớn hơn thì LỚN HƠN.\nBước 2: Nếu hàng chục bằng nhau (a = c) thì so sánh tiếp chữ số hàng đơn vị (b và d).',
        formula: 'a > c ⇒ ab > cd   •   Nếu a = c và b > d ⇒ ab > cd',
      },
    ],
    examples: [
      {
        problem: 'So sánh: 51 ⬜ 49',
        steps: [
          'So sánh hàng chục: 51 có 5 chục, 49 có 4 chục.',
          'Vì 5 > 4 nên 51 > 49 (không cần nhìn hàng đơn vị nữa!).',
        ],
        answer: '>',
      },
      {
        problem: 'So sánh: 64 ⬜ 68',
        steps: [
          'Cả hai số đều có hàng chục là 6 (bằng nhau).',
          'So sánh hàng đơn vị: 4 < 8 nên 64 < 68.',
        ],
        answer: '<',
      },
    ],
    tips: [
      'Sai lầm hay gặp: thấy chữ số 9 lớn hơn 1 rồi tưởng 49 > 51. Nhớ luôn nhìn HÀNG CHỤC đầu tiên nhé!',
    ],
  },

  g1_9_add_100: {
    topicId: 'g1_9_add_100',
    objectives: [
      'Đặt tính và tính đúng phép cộng không nhớ hai số có 2 chữ số trong phạm vi 100.',
      'Cộng đúng thứ tự: hàng đơn vị trước, hàng chục sau.',
    ],
    keyPoints: [
      {
        title: 'Quy tắc cộng hai số ab + cd (không nhớ)',
        detail: 'Đặt tính sao cho hàng đơn vị thẳng hàng đơn vị, hàng chục thẳng hàng chục:\n• Bước 1: Cộng hàng đơn vị (b + d).\n• Bước 2: Cộng hàng chục (a + c).',
        formula: 'ab + cd: tính (b + d) trước, rồi tính (a + c)',
      },
    ],
    examples: [
      {
        problem: 'Tính: 42 + 35 = ?',
        steps: [
          'Hàng đơn vị: 2 + 5 = 7.',
          'Hàng chục: 4 + 3 = 7.',
          'Ghép kết quả: 77.',
        ],
        answer: '77',
      },
      {
        problem: 'Tính: 50 + 28 = ?',
        steps: [
          'Hàng đơn vị: 0 + 8 = 8.',
          'Hàng chục: 5 + 2 = 7.',
          'Kết quả: 78.',
        ],
        answer: '78',
      },
    ],
    tips: [
      'Luôn cộng từ PHẢI sang TRÁI (đơn vị trước, chục sau) để chuẩn bị thật tốt cho phép cộng có nhớ ở Lớp 2!',
    ],
  },

  g1_10_sub_100: {
    topicId: 'g1_10_sub_100',
    objectives: [
      'Đặt tính và tính đúng phép trừ không nhớ trong phạm vi 100.',
      'Biết thử lại phép trừ bằng phép cộng để tự kiểm tra kết quả.',
    ],
    keyPoints: [
      {
        title: 'Quy tắc trừ hai số ab − cd (không nhớ)',
        detail: 'Đặt tính thẳng cột hàng đơn vị và hàng chục:\n• Bước 1: Trừ hàng đơn vị trước (b − d).\n• Bước 2: Trừ hàng chục sau (a − c).',
        formula: 'ab − cd: tính (b − d) trước, rồi tính (a − c)',
      },
    ],
    examples: [
      {
        problem: 'Tính: 78 − 24 = ?',
        steps: [
          'Hàng đơn vị: 8 − 4 = 4.',
          'Hàng chục: 7 − 2 = 5.',
          'Kết quả: 54. (Thử lại: 54 + 24 = 78 ✓)',
        ],
        answer: '54',
      },
      {
        problem: 'Tính: 65 − 30 = ?',
        steps: [
          'Hàng đơn vị: 5 − 0 = 5.',
          'Hàng chục: 6 − 3 = 3.',
          'Kết quả: 35.',
        ],
        answer: '35',
      },
    ],
    tips: [
      'Một số trừ đi 0 vẫn bằng chính số đó (5 − 0 = 5); hai chữ số giống nhau trừ nhau bằng 0 (4 − 4 = 0).',
      'Nếu kết quả hàng chục bằng 0 (ví dụ 48 − 42 = 6), ta chỉ viết số 6 chứ không viết 06.',
    ],
  },

  g1_11_time_weekdays: {
    topicId: 'g1_11_time_weekdays',
    objectives: [
      'Xem đúng giờ trên đồng hồ kim (12 số từ 1 đến 12, kim ngắn chỉ giờ, kim dài chỉ phút).',
      'Thuộc thứ tự 7 ngày trong một tuần lễ từ Thứ 2 đến Chủ Nhật.',
      'Biết xác định "hôm qua" và "ngày mai" dựa trên "hôm nay".',
    ],
    keyPoints: [
      {
        title: 'Xem giờ đúng trên đồng hồ kim',
        detail: 'Kim NGẮN (màu cam) chỉ giờ, kim DÀI (màu xanh) chỉ phút. Khi kim dài chỉ đúng số 12 và kim ngắn chỉ số nào thì đó là giờ đúng!',
        formula: 'Kim dài ở 12 + Kim ngắn ở số N → N giờ đúng',
      },
      {
        title: 'Các ngày trong tuần lễ',
        detail: '1 tuần lễ có đúng 7 ngày theo thứ tự: Thứ 2 → Thứ 3 → Thứ 4 → Thứ 5 → Thứ 6 → Thứ 7 → Chủ Nhật (sau Chủ Nhật lại quay về Thứ 2).',
        formula: 'Hôm qua ← Hôm nay → Ngày mai   •   1 tuần = 7 ngày',
      },
    ],
    examples: [
      {
        problem: 'Kim ngắn chỉ số 9, kim dài chỉ số 12. Đồng hồ chỉ mấy giờ?',
        steps: [
          'Kim dài ở số 12 là giờ đúng.',
          'Kim ngắn chỉ số 9 → 9 giờ đúng.',
        ],
        answer: '9 giờ',
      },
      {
        problem: 'Hôm nay là Thứ Năm. Hỏi ngày mai là thứ mấy? Hôm qua là thứ mấy?',
        steps: [
          'Nhìn dãy ngày: Thứ 4 ← Thứ 5 → Thứ 6.',
          'Ngày mai (sau Thứ 5) là Thứ 6; Hôm qua (trước Thứ 5) là Thứ 4.',
        ],
        answer: 'Ngày mai: Thứ 6; Hôm qua: Thứ 4',
      },
    ],
    tips: [
      'Đừng quên ngày đứng sau Thứ 7 là Chủ Nhật (không có "Thứ 8" nhé!), và ngày sau Chủ Nhật lại là Thứ 2!',
    ],
  },

  g1_12_word_problems: {
    topicId: 'g1_12_word_problems',
    objectives: [
      'Đọc hiểu đề toán có lời văn, nhận biết dữ kiện "thêm vào" (phép cộng) hay "bớt đi" (phép trừ).',
      'Biết cấu trúc trình bày chuẩn 3 bước: Câu lời giải → Phép tính kèm đơn vị → Đáp số.',
    ],
    keyPoints: [
      {
        title: 'Cách chọn phép tính đúng trong Toán có lời văn',
        detail: '• Gặp từ khóa "thêm", "mua thêm", "có tất cả", "cả hai bạn có": dùng PHÉP CỘNG (+).\n• Gặp từ khóa "cho bạn", "bay đi", "ăn hết", "bán đi", "còn lại": dùng PHÉP TRỪ (−).',
        formula: 'Thêm vào / Tất cả → (+)   •   Bớt đi / Còn lại → (−)',
      },
      {
        title: '3 bước trình bày bài giải chuẩn trên vở',
        detail: '1. Viết câu lời giải (dựa vào câu hỏi của đề).\n2. Viết phép tính và đơn vị trong ngoặc đơn.\n3. Viết Đáp số.',
      },
    ],
    examples: [
      {
        problem: 'Lan có 12 bông hoa, mẹ tặng thêm cho Lan 5 bông hoa nữa. Hỏi Lan có tất cả bao nhiêu bông hoa?',
        steps: [
          'Từ khóa "tặng thêm" và "có tất cả" → dùng phép cộng (+).',
          'Lời giải: Số bông hoa Lan có tất cả là:',
          'Phép tính: 12 + 5 = 17 (bông hoa). Đáp số: 17 bông hoa.',
        ],
        answer: '17 bông hoa',
      },
      {
        problem: 'Trên cành cây có 16 con chim, sau đó 4 con chim bay đi. Hỏi trên cành còn lại mấy con chim?',
        steps: [
          'Từ khóa "bay đi" và "còn lại" → dùng phép trừ (−).',
          'Lời giải: Số con chim còn lại trên cành là:',
          'Phép tính: 16 − 4 = 12 (con chim). Đáp số: 12 con chim.',
        ],
        answer: '12 con chim',
      },
    ],
    tips: [
      'Đọc kỹ câu cuối cùng bắt đầu bằng chữ "Hỏi..." để biết bài toán yêu cầu tìm gì và đơn vị là gì nhé!',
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
  ...EXTRA_TOPIC_LESSONS,
};

export function getLessonGuide(topicId: string): TopicLessonGuide | undefined {
  return TOPIC_LESSONS[topicId];
}
