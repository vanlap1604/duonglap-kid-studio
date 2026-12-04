import type { VisualAid } from '../types/math';

export interface LectureExtra {
  introStory: string;
  visualAid: VisualAid;
  commonMistake: string;
  referenceTable?: {
    title: string;
    headers: string[];
    rows: string[][];
  };
}

export const LECTURE_EXTRAS: Record<string, LectureExtra> = {
  // ======================== LỚP 1 (12 CHUYÊN ĐỀ) ========================
  g1_1_shapes: {
    introStory: 'Xung quanh lớp học và ngôi nhà của con có biết bao nhiêu hình khối thú vị: chiếc đồng hồ hình tròn, viên gạch hoa hình vuông, biển báo hình tam giác! Hôm nay Cú Mèo sẽ giúp con gọi tên chuẩn xác từng hình nhé.',
    visualAid: { type: 'shape_basic', shape: 'triangle', color: '#F97316' },
    commonMistake: 'Hay nhầm giữa Hình vuông (4 cạnh dài BẰNG NHAU) và Hình chữ nhật (2 cạnh dài, 2 cạnh ngắn). Hãy quan sát thật kỹ độ dài các cạnh!',
    referenceTable: {
      title: 'Bảng so sánh 4 hình phẳng cơ bản',
      headers: ['Tên hình', 'Số cạnh', 'Đồ vật quen thuộc'],
      rows: [
        ['Hình tròn', '0 cạnh thẳng', 'Mặt đồng hồ, bánh xe, đồng xu'],
        ['Hình tam giác', '3 cạnh, 3 đỉnh', 'Biển báo giao thông, thước ê-ke'],
        ['Hình vuông', '4 cạnh bằng nhau', 'Viên gạch hoa, khăn tay vuông'],
        ['Hình chữ nhật', '2 cạnh dài, 2 cạnh ngắn', 'Quyển vở, mặt bàn, bảng lớp'],
      ],
    },
  },
  g1_2_compare_signs: {
    introStory: 'Bạn An có 7 viên bi, bạn Bình có 9 viên bi — ai có nhiều bi hơn? Để viết thật ngắn gọn trong toán học, chúng ta dùng 3 dấu cực kỳ lợi hại: lớn hơn (>), bé hơn (<) và bằng nhau (=)!',
    visualAid: { type: 'balance_scale', left: '4 + 5', right: '8' },
    commonMistake: 'Quên tính vế có phép cộng/trừ trước khi điền dấu, hoặc quay nhầm chiều miệng dấu > và <. Nhớ: miệng rộng luôn ăn số LỚN hơn!',
  },
  g1_3_min_max: {
    introStory: 'Trong trò chơi xếp hàng theo chiều cao, luôn có bạn cao nhất và bạn thấp nhất. Các con số cũng vậy! Cùng Cú Mèo học cách tìm nhanh số lớn nhất và số bé nhất nhé.',
    visualAid: { type: 'number_cards', numbers: [14, 7, 38, 25] },
    commonMistake: 'Quên rằng số 0 (không phải số 1) mới là số bé nhất có 1 chữ số, và 99 (không phải 100) là số lớn nhất có 2 chữ số!',
    referenceTable: {
      title: '4 mốc số vàng Toán Lớp 1',
      headers: ['Loại số', 'Số bé nhất', 'Số lớn nhất'],
      rows: [
        ['Số có 1 chữ số (0 → 9)', '0', '9'],
        ['Số có 2 chữ số (10 → 99)', '10', '99'],
      ],
    },
  },
  g1_4_points_in_out: {
    introStory: 'Tưởng tượng một chiếc sân tròn: bạn nào đứng bên trong vòng tròn là ở trong hình, bạn nào đứng ngoài hàng rào là ở ngoài hình! Hãy cùng tập quan sát vị trí các điểm A, B, C, D nhé.',
    visualAid: {
      type: 'points_in_out',
      shape: 'circle',
      points: [
        { label: 'A', x: 145, y: 78, inside: true },
        { label: 'B', x: 175, y: 105, inside: true },
        { label: 'C', x: 48, y: 52, inside: false },
        { label: 'D', x: 266, y: 132, inside: false },
      ],
    },
    commonMistake: 'Nhìn nhầm vị trí chữ cái A, B thay vì nhìn vào DẤU CHẤM TRÒN của điểm. Luôn xác định vị trí dựa vào dấu chấm tròn!',
  },
  g1_5_segments_ruler: {
    introStory: 'Làm thế nào để biết cây bút chì hay quyển vở của con dài bao nhiêu? Chỉ cần một chiếc thước kẻ chia vạch xăng-ti-mét (cm) là con có thể đo chính xác mọi đoạn thẳng!',
    visualAid: { type: 'ruler_segment', segmentName: 'AB', startCm: 0, endCm: 7 },
    commonMistake: 'Đặt đầu đoạn thẳng vào mép nhựa đầu thước hoặc vạch số 1 thay vì đặt đúng vào vạch số 0 cm!',
  },
  g1_6_tens_numberline: {
    introStory: 'Mẹ đi chợ mua 2 chục quả trứng — vậy là bao nhiêu quả nhỉ? Hôm nay con sẽ hiểu bí mật của "1 chục = 10 đơn vị" và cách đọc tia số siêu chuẩn!',
    visualAid: { type: 'number_line', min: 0, max: 10, start: 4, delta: 3 },
    commonMistake: 'Nhầm giữa "số liền trước" (lùi 1, trừ 1) và "số liền sau" (tiến 1, cộng 1). Trên tia số: bên trái là bé hơn, bên phải là lớn hơn!',
    referenceTable: {
      title: 'Bảng số tròn chục quen thuộc',
      headers: ['Số chục', 'Số đơn vị', 'Đọc là'],
      rows: [
        ['1 chục', '10', 'Mười'],
        ['2 chục', '20', 'Hai mươi'],
        ['5 chục', '50', 'Năm mươi'],
        ['9 chục', '90', 'Chín mươi'],
      ],
    },
  },
  g1_7_add_sub_ones: {
    introStory: 'Con đã có 14 que tính (1 bó chục và 4 que lẻ). Thêm 3 que lẻ nữa thì bó chục có đổi không? Không hề! Chỉ cần cộng phần que lẻ thôi — thật đơn giản phải không nào?',
    visualAid: { type: 'place_value', a: 14, b: 3, operator: '+' },
    commonMistake: 'Cộng nhầm số có 1 chữ số vào hàng chục (ví dụ 14 + 3 nhầm thành 44 thay vì 17). Nhớ số có 1 chữ số chỉ cộng/trừ với HÀNG ĐƠN VỊ!',
  },
  g1_8_compare_2digit: {
    introStory: 'Giữa 51 và 49, số nào lớn hơn? Nhiều bạn thấy số 9 to hơn số 1 nên chọn nhầm 49 đấy! Hãy học quy tắc so sánh số có 2 chữ số để không bao giờ bị đánh lừa nhé.',
    visualAid: { type: 'balance_scale', left: '51', right: '49' },
    commonMistake: 'Nhìn hàng đơn vị trước thay vì nhìn hàng chục trước. Luôn so sánh HÀNG CHỤC đầu tiên!',
  },
  g1_9_add_100: {
    introStory: 'Lớp 1A có 32 bạn, lớp 1B có 35 bạn. Muốn biết cả hai lớp có bao nhiêu bạn, chúng ta sẽ đặt tính phép cộng không nhớ trong phạm vi 100!',
    visualAid: { type: 'place_value', a: 32, b: 25, operator: '+' },
    commonMistake: 'Đặt tính lệch cột giữa hàng chục và hàng đơn vị, hoặc cộng từ trái sang phải thay vì từ phải sang trái.',
  },
  g1_10_sub_100: {
    introStory: 'Cửa hàng có 78 quả bóng bay, đã bán đi 24 quả. Để tìm số bóng còn lại thật chuẩn xác, con hãy nắm vững quy tắc đặt tính trừ không nhớ nhé!',
    visualAid: { type: 'place_value', a: 78, b: 24, operator: '-' },
    commonMistake: 'Viết số 0 thừa ở đầu kết quả (ví dụ 48 − 42 viết 06 thay vì 6) hoặc quên kiểm tra lại bằng phép cộng ngược.',
  },
  g1_11_time_weekdays: {
    introStory: 'Sáng 7 giờ con đi học, 11 giờ con ăn trưa, cuối tuần Thứ 7 và Chủ Nhật con được đi chơi công viên! Hôm nay mình cùng học xem đồng hồ và thuộc làu 7 ngày trong tuần nhé.',
    visualAid: { type: 'clock', hours: 7, minutes: 0 },
    commonMistake: 'Nhầm kim ngắn (chỉ giờ) với kim dài (chỉ phút), hoặc nhầm ngày liền sau Thứ 7 — đó là Chủ Nhật, không có "Thứ 8" đâu nhé!',
    referenceTable: {
      title: '7 ngày trong một tuần lễ',
      headers: ['STT', 'Ngày trong tuần', 'Ghi chú'],
      rows: [
        ['1 → 5', 'Thứ 2, Thứ 3, Thứ 4, Thứ 5, Thứ 6', 'Các ngày đi học chính'],
        ['6 → 7', 'Thứ 7, Chủ Nhật', 'Hai ngày cuối tuần (sau Chủ Nhật là Thứ 2)'],
      ],
    },
  },
  g1_12_word_problems: {
    introStory: 'Toán có lời văn giống như một câu chuyện ngắn có ẩn giấu phép tính bên trong! Con chỉ cần tìm đúng "từ khóa" để biết câu chuyện đang thêm vào (+) hay bớt đi (−).',
    visualAid: { type: 'counting', count: 8, groupB: 4, operator: '+', item: 'apple' },
    commonMistake: 'Chỉ đọc hai con số rồi cộng bừa mà quên đọc kỹ câu hỏi (đề hỏi "còn lại" nhưng lại làm phép cộng).',
  },

  // ======================== LỚP 2 (7 CHUYÊN ĐỀ) ========================
  g2_add_sub_carry: {
    introStory: 'Khi cộng 48 + 27, ở hàng đơn vị 8 + 7 = 15 (vượt qua 10 rồi!). Ta sẽ gom 10 đơn vị thành 1 chục để "nhớ 1" sang hàng chục — đây là kỹ năng nền tảng quan trọng nhất Toán Lớp 2!',
    visualAid: { type: 'place_value', a: 48, b: 27, operator: '+' },
    commonMistake: 'Quên cộng thêm 1 (khi cộng có nhớ) hoặc quên trừ trả 1 ở hàng chục (khi trừ có nhớ). Hãy đánh dấu chấm nhỏ khi nhớ nhé!',
  },
  g2_add_sub_1000: {
    introStory: 'Lên Lớp 2, con sẽ chinh phục những con số lớn đến 1000 và trở thành "thám tử tìm x" giải mã các con số bí ẩn trong phép cộng và phép trừ!',
    visualAid: { type: 'balance_scale', left: 'x + 25', right: '63' },
    commonMistake: 'Nhầm công thức tìm số bị trừ (x − a = b ⇒ x = b + a) với tìm số trừ (a − x = b ⇒ x = a − b). Luôn thay x vào thử lại!',
    referenceTable: {
      title: '3 công thức Tìm x Lớp 2',
      headers: ['Dạng toán', 'Tên gọi của x', 'Cách tìm x'],
      rows: [
        ['x + a = b', 'Số hạng chưa biết', 'x = b − a (Tổng − Số hạng kia)'],
        ['x − a = b', 'Số bị trừ', 'x = b + a (Hiệu + Số trừ)'],
        ['a − x = b', 'Số trừ', 'x = a − b (Số bị trừ − Hiệu)'],
      ],
    },
  },
  g2_mul_div_2_5: {
    introStory: 'Nếu có 6 đĩa bánh, mỗi đĩa có 5 chiếc bánh, thay vì cộng 5+5+5+5+5+5 mỏi tay, phép nhân 5 × 6 = 30 giúp con tính xong chỉ trong 1 giây!',
    visualAid: { type: 'dot_array', rows: 4, cols: 5, highlightGroups: true },
    commonMistake: 'Nhầm phép nhân với phép cộng (ví dụ 5 × 2 nhầm thành 5 + 2 = 7 thay vì 10).',
  },
  g2_units_time: {
    introStory: 'Khi kim dài không chỉ số 12 mà chỉ số 3 hay số 6 thì đọc giờ thế nào? Và 1 mét bằng bao nhiêu xăng-ti-mét? Cùng khám phá ngay trong bài giảng này nhé!',
    visualAid: { type: 'clock', hours: 4, minutes: 30 },
    commonMistake: 'Khi đồng hồ chỉ 4 giờ 30 phút, kim ngắn nằm giữa số 4 và số 5 — nhiều bạn đọc nhầm thành 5 giờ 30 phút!',
    referenceTable: {
      title: 'Đổi đơn vị đo độ dài & dung tích Lớp 2',
      headers: ['Đơn vị', 'Quy đổi'],
      rows: [
        ['dm → cm', '1 dm = 10 cm'],
        ['m → dm, cm', '1 m = 10 dm = 100 cm'],
        ['km → m', '1 km = 1000 m'],
      ],
    },
  },
  g2_money_polyline: {
    introStory: 'Chú kiến bò theo đường gấp khúc ABCD qua 3 đoạn thẳng sẽ đi hết quãng đường dài bao nhiêu? Bài học này còn giúp con nhận biết khối trụ, khối cầu và tập đếm tiền Việt Nam nữa đấy!',
    visualAid: { type: 'solid_3d', shape: 'polyline', labels: ['4 cm', '6 cm', '5 cm'] },
    commonMistake: 'Cộng thiếu một đoạn của đường gấp khúc hoặc cộng các đoạn chưa cùng đơn vị đo (cm và dm).',
  },
  g2_word_problems: {
    introStory: 'Sơ đồ đoạn thẳng là "siêu vũ khí" giúp con nhìn thấy ngay ai nhiều hơn, ai ít hơn chỉ trong nháy mắt!',
    visualAid: {
      type: 'bar_model',
      bars: [
        { label: 'An', valueText: '18 bi', ratio: 0.72, color: '#0D9488' },
        { label: 'Bình', valueText: '? (nhiều hơn 7)', ratio: 1, color: '#F97316' },
      ],
    },
    commonMistake: 'Thấy chữ "nhiều hơn" ở câu ngược (ví dụ: "An nhiều hơn Bình 5 bi, hỏi Bình có bao nhiêu") mà lại vội làm phép cộng. Luôn xác định người cần tìm là người ÍT hơn hay NHIỀU hơn!',
  },
  g2_logic_count: {
    introStory: 'Làm sao để cô giáo biết lớp mình có bao nhiêu bạn thích đọc truyện tranh, bao nhiêu bạn thích đá bóng? Nhờ bảng kiểm đếm và biểu đồ cột đấy!',
    visualAid: {
      type: 'bar_chart_stats',
      title: 'Số quyển truyện các bạn đọc',
      unit: 'quyển',
      items: [
        { label: 'An', value: 8, color: '#0D9488' },
        { label: 'Bình', value: 14, color: '#F97316' },
        { label: 'Chi', value: 6, color: '#0284C7' },
        { label: 'Minh', value: 11, color: '#EAB308' },
      ],
    },
    commonMistake: 'Nhìn nhầm cột cạnh nhau khi đọc số liệu, hoặc quên cộng đủ cả 4 cột khi đề hỏi tổng số.',
  },

  // ======================== LỚP 3 (8 CHUYÊN ĐỀ) ========================
  g3_mul_div_table: {
    introStory: 'Bảng cửu chương từ 3 đến 9 chính là "chìa khóa vạn năng" cho toàn bộ Toán tiểu học và trung học! Học thuộc mẹo giao hoán sẽ giúp con thuộc nhanh gấp đôi.',
    visualAid: { type: 'dot_array', rows: 6, cols: 7, highlightGroups: true },
    commonMistake: 'Hay nhầm các phép nhân lớn như 7 × 8 = 56, 6 × 8 = 48, 7 × 9 = 63. Mẹo vui: "5, 6, 7, 8 → 56 = 7 × 8"!',
  },
  g3_mul_div_multi: {
    introStory: 'Khi nhân số có 3 chữ số như 124 × 3 hay chia 47 : 5 có dư, chỉ cần nắm vững 2 nguyên tắc đặt tính là con giải chuẩn 100% mọi bài tập!',
    visualAid: { type: 'dot_array', rows: 5, cols: 6 },
    commonMistake: 'Trong phép chia có dư, để số dư lớn hơn hoặc bằng số chia! Luôn nhớ quy tắc thép: Số dư < Số chia.',
  },
  g3_expressions: {
    introStory: 'Một biểu thức có cả dấu cộng, dấu nhân và dấu ngoặc thì phải tính phép nào trước? Nếu tính sai thứ tự sẽ ra đáp số hoàn toàn khác đấy!',
    visualAid: { type: 'balance_scale', left: '10 + 4 × 3', right: '22' },
    commonMistake: 'Tính thẳng từ trái sang phải (10 + 4 = 14 rồi nhân 3 = 42 là SAI!). Đúng phải nhân chia trước: 4 × 3 = 12, rồi 10 + 12 = 22.',
    referenceTable: {
      title: 'Thứ tự ưu tiên tính giá trị biểu thức',
      headers: ['Ưu tiên', 'Quy tắc'],
      rows: [
        ['Số 1', 'Có dấu ngoặc ( ) → tính TRONG NGOẶC trước'],
        ['Số 2', 'NHÂN (×) và CHIA (:) làm trước CỘNG (+) và TRỪ (−)'],
        ['Số 3', 'Cùng cấp (chỉ +/− hoặc chỉ ×/:) → tính từ TRÁI sang PHẢI'],
      ],
    },
  },
  g3_geometry: {
    introStory: 'Muốn làm hàng rào quanh mảnh vườn cần tính Chu vi, còn muốn lát gạch kín nền sân cần tính Diện tích (đơn vị cm², m²)! Hãy ghi nhớ thật chắc bộ công thức Lớp 3 nhé.',
    visualAid: { type: 'geometry', shape: 'rectangle', labels: { length: '12 cm', width: '7 cm' } },
    commonMistake: 'Quên nhân 2 khi tính chu vi hình chữ nhật, hoặc nhầm đơn vị cm (chu vi) với cm² (diện tích).',
    referenceTable: {
      title: 'Công thức Chu vi & Diện tích Lớp 3',
      headers: ['Hình', 'Chu vi (P)', 'Diện tích (S)'],
      rows: [
        ['Hình vuông (cạnh a)', 'P = a × 4', 'S = a × a'],
        ['Hình chữ nhật (dài a, rộng b)', 'P = (a + b) × 2', 'S = a × b'],
      ],
    },
  },
  g3_word_problems: {
    introStory: 'Nếu 4 hộp có 24 cây bút thì 7 hộp có bao nhiêu cây bút? Bí quyết là "Rút về đơn vị": luôn tìm xem 1 hộp có mấy cây bút trước!',
    visualAid: {
      type: 'bar_model',
      bars: [
        { label: '4 hộp', valueText: '24 cây bút', ratio: 0.57, color: '#0284C7' },
        { label: '7 hộp', valueText: '? cây bút', ratio: 1, color: '#F97316' },
      ],
    },
    commonMistake: 'Nhầm giữa "gấp 3 lần" (nhân 3) với "nhiều hơn 3" (cộng 3), hoặc quên bước rút về 1 đơn vị trước khi nhân.',
  },
  g3_length_mass: {
    introStory: 'Từ những hạt gạo nặng vài gam (g) cho đến quãng đường dài hàng ki-lô-mét (km) — bảng đơn vị đo độ dài và khối lượng giúp con đo đạc mọi thứ trên đời!',
    visualAid: { type: 'ruler_segment', segmentName: 'AB', startCm: 0, endCm: 10 },
    commonMistake: 'Nhầm dam (đề-ca-mét = 10 m) với dm (đề-xi-mét = 10 cm), hoặc quên 1 kg = 1000 g (ba chữ số 0).',
    referenceTable: {
      title: 'Bảng đơn vị đo độ dài (theo sơ đồ Toán 3)',
      headers: ['Lớn hơn mét', 'Mét', 'Nhỏ hơn mét'],
      rows: [
        ['km (1000m) • hm (100m) • dam (10m)', 'm', 'dm • cm • mm'],
        ['1 km = 10 hm = 1000 m', '1 m = 10 dm = 100 cm', '1 cm = 10 mm • 1 kg = 1000 g'],
      ],
    },
  },
  g3_time_calendar: {
    introStory: 'Tháng 4 có 30 hay 31 ngày? Kim phút chỉ số 7 là bao nhiêu phút? Chỉ cần 2 phút học bài giảng này, con sẽ xem đồng hồ và lịch năm siêu chính xác!',
    visualAid: { type: 'clock', hours: 7, minutes: 25 },
    commonMistake: 'Quên nhân số kim dài chỉ với 5 khi đọc phút (ví dụ kim dài ở số 4 lại đọc là 4 phút thay vì 20 phút).',
    referenceTable: {
      title: 'Số ngày của 12 tháng trong năm',
      headers: ['Số ngày', 'Các tháng'],
      rows: [
        ['31 ngày (7 tháng)', 'Tháng 1, 3, 5, 7, 8, 10, 12'],
        ['30 ngày (4 tháng)', 'Tháng 4, 6, 9, 11'],
        ['28 hoặc 29 ngày', 'Tháng 2 (năm nhuận 29 ngày)'],
      ],
    },
  },
  g3_money_vn: {
    introStory: 'Khi đi hiệu sách mua vở cùng bố mẹ với các tờ tiền 10.000đ, 20.000đ, 50.000đ, 100.000đ, con sẽ tự tính được tổng tiền và kiểm tra tiền thừa cô bán hàng trả lại đấy!',
    visualAid: { type: 'vn_money', bills: [50000, 20000, 10000, 5000] },
    commonMistake: 'Đếm thiếu chữ số 0 khi cộng/trừ mệnh giá hàng chục nghìn (ví dụ 50.000 − 22.000 nhầm thành 2800 thay vì 28.000).',
  },

  // ======================== LỚP 4 (9 CHUYÊN ĐỀ) ========================
  g4_large_ops: {
    introStory: 'Làm sao tính nhẩm 25 × 17 × 4 trong 2 giây mà không cần đặt tính dài dòng? Đó chính là sức mạnh của các "cặp số vàng" và tính chất phép nhân!',
    visualAid: { type: 'number_cards', numbers: [25, 4, 125, 8] },
    commonMistake: 'Khi áp dụng tính chất phân phối a × b + a × c = a × (b + c), quên nhân a với cả tổng (b + c).',
    referenceTable: {
      title: 'Cặp số tròn & Dấu hiệu chia hết Lớp 4',
      headers: ['Kiến thức', 'Quy tắc nhớ nhanh'],
      rows: [
        ['Cặp số tròn', '25 × 4 = 100  •  20 × 5 = 100  •  125 × 8 = 1000'],
        ['Chia hết cho 2 & 5', 'Tận cùng chẵn (chia hết 2); tận cùng 0 hoặc 5 (chia hết 5)'],
        ['Chia hết cho 3 & 9', 'Tổng các chữ số chia hết cho 3 (hoặc cho 9)'],
      ],
    },
  },
  g4_fractions_intro: {
    introStory: 'Chia một chiếc bánh pizza thành 6 phần bằng nhau và lấy 4 phần — ta có phân số 4/6 (rút gọn bằng 2/3). Phân số mở ra cả thế giới toán học mới từ Lớp 4!',
    visualAid: {
      type: 'fraction_pie',
      numerator: 2,
      denominator: 3,
      second: { numerator: 3, denominator: 4 },
      operator: 'compare',
    },
    commonMistake: 'Nghĩ rằng mẫu số lớn hơn thì phân số lớn hơn! Thực ra nếu cùng tử số, mẫu số càng lớn thì mỗi miếng bánh càng NHỎ (1/4 < 1/2).',
  },
  g4_fractions_ops: {
    introStory: 'Cộng, trừ, nhân, chia phân số cực kỳ dễ nếu con phân biệt rõ: cộng/trừ cần quy đồng mẫu số, còn nhân/chia chỉ việc nhân thẳng hoặc nhân đảo ngược!',
    visualAid: {
      type: 'fraction_pie',
      numerator: 1,
      denominator: 3,
      second: { numerator: 1, denominator: 6 },
      operator: '+',
    },
    commonMistake: 'Cộng cả mẫu số với nhau (ví dụ 1/3 + 1/6 viết 2/9 là SAI!). Phải quy đồng về mẫu chung 6 rồi chỉ cộng tử số.',
    referenceTable: {
      title: 'Bảng 4 phép tính Phân số',
      headers: ['Phép tính', 'Công thức'],
      rows: [
        ['Cộng / Trừ cùng mẫu', 'a/m ± b/m = (a ± b) / m'],
        ['Nhân phân số', '(a/b) × (c/d) = (a × c) / (b × d)'],
        ['Chia phân số', '(a/b) : (c/d) = (a/b) × (d/c)'],
      ],
    },
  },
  g4_average: {
    introStory: 'Ba ngày An đọc lần lượt 14, 22 và 27 trang sách — vậy trung bình mỗi ngày An đọc mấy trang? Bài toán Trung bình cộng giúp chia đều tổng số thành các phần bằng nhau!',
    visualAid: {
      type: 'bar_chart_stats',
      title: 'Ví dụ Trung bình cộng',
      unit: 'trang',
      items: [
        { label: 'Ngày 1', value: 14, color: '#0D9488' },
        { label: 'Ngày 2', value: 22, color: '#0284C7' },
        { label: 'Ngày 3', value: 27, color: '#F97316' },
      ],
    },
    commonMistake: 'Tính đúng tổng các số nhưng chia nhầm số lượng số hạng (ví dụ có 4 số mà lại chia cho 3).',
  },
  g4_sum_diff: {
    introStory: 'Biết tổng hai số là 46 và hiệu là 12, chỉ cần thuộc 2 công thức ngắn gọn của bài toán Tổng – Hiệu là con tìm ra ngay cả hai số!',
    visualAid: {
      type: 'bar_model',
      bars: [
        { label: 'Số lớn', valueText: '(Tổng + Hiệu) : 2', ratio: 1, color: '#0D9488' },
        { label: 'Số bé', valueText: '(Tổng − Hiệu) : 2', ratio: 0.62, color: '#F59E0B' },
      ],
      totalLabel: 'Tổng = 46',
      diffLabel: 'Hiệu = 12',
    },
    commonMistake: 'Quên chia cho 2 ở cuối công thức, hoặc khi đề cho Chu vi HCN quên chia 2 để tìm Nửa chu vi (Tổng dài + rộng)!',
  },
  g4_sum_diff_ratio: {
    introStory: 'Tiếp nối Tổng – Hiệu, hai bài toán Tổng – Tỉ và Hiệu – Tỉ là trọng tâm lớn nhất trong sơ đồ tư duy Giải toán Lớp 4. Vẽ sơ đồ phần bằng nhau sẽ giúp con giải cực mượt!',
    visualAid: {
      type: 'bar_model',
      bars: [
        { label: 'Số bé', valueText: '2 phần', ratio: 0.66, color: '#F59E0B' },
        { label: 'Số lớn', valueText: '3 phần', ratio: 1, color: '#0D9488' },
      ],
      totalLabel: 'Tổng = 45 (5 phần)',
    },
    commonMistake: 'Nhầm Tổng số phần (cộng tử + mẫu) với Hiệu số phần (lấy phần lớn − phần bé).',
  },
  g4_measurements: {
    introStory: 'Từ những chú voi nặng hàng tấn cho tới năm 2026 thuộc thế kỉ thứ 21 — chuyên đề Đại lượng Lớp 4 kết nối đầy đủ Khối lượng, Độ dài, Diện tích và Thời gian!',
    visualAid: { type: 'vn_money', bills: [100000, 50000, 20000] },
    commonMistake: 'Đổi đơn vị diện tích m² → dm² lại chỉ nhân 10 thay vì nhân 100! Nhớ: có mũ 2 là mỗi bậc gấp 100 lần.',
    referenceTable: {
      title: 'Bảng quy đổi Đại lượng Lớp 4',
      headers: ['Nhóm', 'Quy đổi quan trọng'],
      rows: [
        ['Khối lượng', '1 tấn = 10 tạ = 100 yến = 1000 kg'],
        ['Diện tích', '1 m² = 100 dm² = 10.000 cm²  •  1 km² = 1.000.000 m²'],
        ['Thời gian', '1 giờ = 60 phút  •  1 phút = 60 giây  •  1 thế kỉ = 100 năm'],
      ],
    },
  },
  g4_geometry_adv: {
    introStory: 'Bên cạnh hình vuông và hình chữ nhật, Lớp 4 giới thiệu 4 loại góc (nhọn, vuông, tù, bẹt) cùng hai hình mới rất đẹp: Hình bình hành và Hình thoi!',
    visualAid: { type: 'quad_shape', shape: 'parallelogram', labels: { base: '14 cm', height: '8 cm' } },
    commonMistake: 'Nhầm công thức diện tích Hình bình hành (a × h, KHÔNG chia 2) với Hình thoi ((m × n) : 2, CÓ chia 2).',
    referenceTable: {
      title: 'Góc & Công thức Hình học Lớp 4',
      headers: ['Khái niệm / Hình', 'Đặc điểm / Công thức'],
      rows: [
        ['4 loại góc', 'Nhọn (<90°) • Vuông (90°) • Tù (>90°) • Bẹt (180°)'],
        ['Hình bình hành', 'S = a × h (đáy × chiều cao)'],
        ['Hình thoi', 'S = (m × n) : 2 (tích hai đường chéo : 2)'],
      ],
    },
  },
  g4_statistics: {
    introStory: 'Biểu đồ cột xuất hiện khắp nơi trên báo chí và TV! Biết cách đọc biểu đồ và tính nhanh trung bình cộng giúp con phân tích dữ liệu như một nhà khoa học nhí.',
    visualAid: {
      type: 'bar_chart_stats',
      title: 'Số cây xanh 4 lớp trồng được',
      unit: 'cây',
      items: [
        { label: '4A', value: 20, color: '#0D9488' },
        { label: '4B', value: 24, color: '#0284C7' },
        { label: '4C', value: 16, color: '#F59E0B' },
        { label: '4D', value: 28, color: '#F97316' },
      ],
    },
    commonMistake: 'Đọc sai câu hỏi giữa "Tổng số của cả 4 lớp" và "Trung bình mỗi lớp".',
  },

  // ======================== LỚP 5 (9 CHUYÊN ĐỀ) ========================
  g5_fractions_mixed: {
    introStory: '2 cái bánh nguyên và thêm 3/4 cái bánh nữa được viết gọn thành hỗn số 2 3/4! Bài giảng này giúp con đổi hỗn số sang phân số và tính toán nhanh không bao giờ sai.',
    visualAid: { type: 'fraction_pie', numerator: 3, denominator: 4 },
    commonMistake: 'Khi đổi hỗn số a b/c sang phân số lại lấy (a + b)/c thay vì (a × c + b)/c!',
  },
  g5_decimals_ops: {
    introStory: 'Số thập phân (như 3,5 kg hay 1,45 m) là kiến thức xương sống của Toán Lớp 5. Chỉ cần đặt dấu phẩy thẳng cột là cộng trừ dễ như số tự nhiên!',
    visualAid: { type: 'balance_scale', left: '3,5 + 2,75', right: '6,25' },
    commonMistake: 'Đặt tính cộng/trừ số thập phân bị lệch dấu phẩy, hoặc đếm thiếu chữ số sau dấu phẩy khi đặt dấu phẩy ở kết quả phép nhân.',
  },
  g5_percent: {
    introStory: '"Giảm giá 25%" hay "80% học sinh đạt điểm giỏi" nghĩa là gì? Lưới 100 ô vuông trực quan sẽ giúp con hiểu bản chất Tỉ số phần trăm ngay lập tức!',
    visualAid: { type: 'percent_grid', percent: 25 },
    commonMistake: 'Nhầm giữa bài toán "Tìm 25% của 120" (120 : 100 × 25) với bài toán ngược "Biết 25% của một số là 30, tìm số đó" (30 : 25 × 100)!',
    referenceTable: {
      title: '3 dạng bài Tỉ số phần trăm Lớp 5',
      headers: ['Dạng toán', 'Công thức tính'],
      rows: [
        ['1. Tỉ số % của a và b', '(a : b) × 100%'],
        ['2. Tìm p% của số A', '(A : 100) × p'],
        ['3. Biết p% của số đó là B', '(B : p) × 100'],
      ],
    },
  },
  g5_ratios_proportion: {
    introStory: 'Mua nhiều vở hơn thì trả nhiều tiền hơn (tỉ lệ thuận), nhưng nhiều công nhân cùng làm thì số ngày hoàn thành lại ÍT đi (tỉ lệ nghịch)! Phân biệt đúng 2 dạng này là con thắng chắc!',
    visualAid: {
      type: 'bar_model',
      bars: [
        { label: '6 người', valueText: '8 ngày (Tổng = 48 công)', ratio: 0.66, color: '#0284C7' },
        { label: '4 người', valueText: '12 ngày (Tổng = 48 công)', ratio: 1, color: '#EA580C' },
      ],
    },
    commonMistake: 'Giải bài toán Tỉ lệ nghịch (số người – số ngày) theo kiểu Tỉ lệ thuận khiến số ngày bị giảm đi vô lý khi ít người hơn!',
  },
  g5_motion: {
    introStory: 'Một chiếc ô tô đi từ Hà Nội về Hải Phòng với vận tốc 50 km/giờ trong 2 giờ sẽ đi được bao xa? Tam giác công thức v – s – t sẽ giúp con chinh phục mọi bài toán Chuyển động đều!',
    visualAid: { type: 'motion', speedText: '50 km/giờ', timeText: '2,5 giờ', distanceText: '125 km' },
    commonMistake: 'Quên đổi thời gian từ phút sang giờ (ví dụ 1 giờ 30 phút = 1,5 giờ, KHÔNG phải 1,3 giờ!) trước khi nhân với vận tốc km/giờ.',
    referenceTable: {
      title: 'Tam giác công thức Chuyển động đều',
      headers: ['Đại lượng cần tìm', 'Công thức', 'Đơn vị chuẩn'],
      rows: [
        ['Quãng đường (s)', 's = v × t', 'km (hoặc m)'],
        ['Vận tốc (v)', 'v = s : t', 'km/giờ (hoặc m/phút)'],
        ['Thời gian (t)', 't = s : v', 'giờ (hoặc phút, giây)'],
      ],
    },
  },
  g5_measurements: {
    introStory: 'Cánh đồng rộng 2,5 héc-ta (ha) bằng bao nhiêu mét vuông? Bể cá chứa 120 dm³ nước tương ứng bao nhiêu lít? Tất cả đều nằm gọn trong bài giảng Đại lượng Lớp 5!',
    visualAid: { type: 'box_3d', length: 10, width: 10, height: 10, unit: 'dm' },
    commonMistake: 'Khi cộng thời gian (ví dụ 2 giờ 45 phút + 1 giờ 30 phút = 3 giờ 75 phút), quên đổi 75 phút = 1 giờ 15 phút để ra 4 giờ 15 phút!',
    referenceTable: {
      title: 'Bảng quy đổi Đại lượng Lớp 5',
      headers: ['Đại lượng', 'Quy đổi trọng tâm'],
      rows: [
        ['Diện tích', '1 ha = 10.000 m²  •  1 km² = 100 ha'],
        ['Thể tích', '1 m³ = 1000 dm³  •  1 dm³ = 1000 cm³ = 1 lít'],
        ['Thời gian', '1 giờ = 60 phút  •  30 phút = 0,5 giờ  •  15 phút = 0,25 giờ'],
      ],
    },
  },
  g5_geometry_area: {
    introStory: 'Bộ 3 hình phẳng quan trọng nhất Toán 5: Hình tam giác, Hình thang và Hình tròn (với hằng số π = 3,14 kỳ diệu!). Cùng ôn thật chắc các công thức nhé!',
    visualAid: { type: 'geometry', shape: 'trapezoid', labels: { top: '6 cm', bottom: '12 cm', height: '5 cm' } },
    commonMistake: 'Quên chia 2 ở diện tích tam giác/hình thang, hoặc dùng đường kính d thay vì bán kính r trong công thức diện tích hình tròn!',
    referenceTable: {
      title: 'Tổng hợp công thức Hình phẳng Lớp 5',
      headers: ['Hình', 'Công thức'],
      rows: [
        ['Tam giác', 'S = (a × h) : 2'],
        ['Hình thang', 'S = (a + b) × h : 2'],
        ['Hình tròn', 'C = r × 2 × 3,14  •  S = r × r × 3,14'],
      ],
    },
  },
  g5_volume: {
    introStory: 'Để tính xem chiếc hộp đựng được bao nhiêu lít nước hay bao nhiêu khối lập phương 1 cm³, ta dùng công thức Thể tích V = a × b × c!',
    visualAid: { type: 'box_3d', length: 8, width: 5, height: 4, unit: 'dm' },
    commonMistake: 'Nhầm thể tích hình lập phương (a × a × a) với (a × 3). Ví dụ cạnh 4 cm thì V = 4 × 4 × 4 = 64 cm³, không phải 12!',
    referenceTable: {
      title: 'Công thức Hình hộp & Hình lập phương',
      headers: ['Hình khối', 'Sxq & Stp', 'Thể tích (V)'],
      rows: [
        ['Hình hộp CN (a, b, c)', 'Sxq = (a+b)×2×c  •  Stp = Sxq + 2×a×b', 'V = a × b × c'],
        ['Hình lập phương (cạnh a)', 'Sxq = a×a×4  •  Stp = a×a×6', 'V = a × a × a'],
      ],
    },
  },
  g5_cylinder_sphere: {
    introStory: 'Hộp sữa bò có dạng Hình trụ, quả địa cầu có dạng Hình cầu — mảnh ghép cuối cùng của sơ đồ tư duy Hình học Lớp 5 đã sẵn sàng cho con khám phá!',
    visualAid: { type: 'solid_3d', shape: 'cylinder' },
    commonMistake: 'Nhầm hình trụ (có 2 mặt đáy hình tròn phẳng) với hình cầu (mặt cong đều mọi phía, không có mặt đáy phẳng).',
  },
};
