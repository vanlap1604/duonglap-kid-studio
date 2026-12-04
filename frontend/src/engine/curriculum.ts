import type { GradeLevel, TopicDefinition } from '../types/math';

export interface GradeInfo {
  grade: GradeLevel;
  title: string;
  subtitle: string;
  ageRange: string;
  color: string;
  examMinutes: number;
  examQuestions: number;
}

export const GRADES: GradeInfo[] = [
  {
    grade: 1,
    title: 'Lớp 1',
    subtitle: 'Làm quen số đếm, cộng trừ & hình học cơ bản',
    ageRange: '6 – 7 tuổi',
    color: '#0D9488',
    examMinutes: 6,
    examQuestions: 10,
  },
  {
    grade: 2,
    title: 'Lớp 2',
    subtitle: 'Cộng trừ có nhớ, bảng nhân chia 2–5 & toán đố',
    ageRange: '7 – 8 tuổi',
    color: '#EA580C',
    examMinutes: 8,
    examQuestions: 10,
  },
  {
    grade: 3,
    title: 'Lớp 3',
    subtitle: 'Bảng nhân chia 3–9, biểu thức, chu vi & diện tích',
    ageRange: '8 – 9 tuổi',
    color: '#0284C7',
    examMinutes: 10,
    examQuestions: 12,
  },
  {
    grade: 4,
    title: 'Lớp 4',
    subtitle: 'Số tự nhiên lớn, trung bình cộng, phân số & Tổng – Hiệu',
    ageRange: '9 – 10 tuổi',
    color: '#D97706',
    examMinutes: 12,
    examQuestions: 12,
  },
  {
    grade: 5,
    title: 'Lớp 5',
    subtitle: 'Số thập phân, tỉ số phần trăm, thể tích & chuyển động đều',
    ageRange: '10 – 11 tuổi',
    color: '#16A34A',
    examMinutes: 15,
    examQuestions: 15,
  },
];

export const TOPICS: TopicDefinition[] = [
  // ======================== LỚP 1 ========================
  {
    id: 'g1_count',
    grade: 1,
    title: 'Đếm số trong phạm vi 20',
    shortTitle: 'Đếm số',
    description: 'Đếm hình minh họa trực quan, nhận biết số lượng và ghép nhóm đồ vật.',
    icon: 'apple',
    accent: 'coral',
    sampleFormula: '🍎🍎🍎 + 🍎🍎 = ?',
  },
  {
    id: 'g1_compare',
    grade: 1,
    title: 'So sánh số (>, <, =)',
    shortTitle: 'So sánh số',
    description: 'Điền dấu lớn hơn, bé hơn, bằng nhau với các số và phép tính trong phạm vi 100.',
    icon: 'scale',
    accent: 'amber',
    sampleFormula: '27 ⬜ 34',
  },
  {
    id: 'g1_add_sub_10',
    grade: 1,
    title: 'Cộng, trừ trong phạm vi 10',
    shortTitle: 'Cộng trừ ≤ 10',
    description: 'Tính nhẩm nhanh phép cộng và trừ trong phạm vi 10 kèm tia số minh họa.',
    icon: 'plus-minus',
    accent: 'teal',
    sampleFormula: '6 + 3 = ?',
  },
  {
    id: 'g1_add_sub_100',
    grade: 1,
    title: 'Cộng, trừ không nhớ phạm vi 100',
    shortTitle: 'Cộng trừ ≤ 100',
    description: 'Cộng trừ số tròn chục và số có hai chữ số không nhớ với khối chục – đơn vị.',
    icon: 'blocks',
    accent: 'sky',
    sampleFormula: '42 + 15 = ?',
  },
  {
    id: 'g1_shapes_clock',
    grade: 1,
    title: 'Hình phẳng & Xem giờ đúng',
    shortTitle: 'Hình & Đồng hồ',
    description: 'Nhận biết hình tròn, tam giác, hình vuông, hình chữ nhật và xem giờ đúng trên đồng hồ.',
    icon: 'clock',
    accent: 'emerald',
    sampleFormula: '🕒 Mấy giờ?',
  },

  // ======================== LỚP 2 ========================
  {
    id: 'g2_add_sub_carry',
    grade: 2,
    title: 'Cộng, trừ có nhớ phạm vi 100',
    shortTitle: 'Cộng trừ có nhớ',
    description: 'Thành thạo phép cộng, trừ qua 10 và có nhớ trong phạm vi 100.',
    icon: 'calculator',
    accent: 'coral',
    sampleFormula: '48 + 27 = ?',
  },
  {
    id: 'g2_add_sub_1000',
    grade: 2,
    title: 'Cộng trừ phạm vi 1000 & Tìm x',
    shortTitle: 'Phạm vi 1000 & Tìm x',
    description: 'Cộng trừ số có ba chữ số và tìm số hạng, số bị trừ chưa biết.',
    icon: 'search',
    accent: 'sky',
    sampleFormula: 'x + 25 = 63',
  },
  {
    id: 'g2_mul_div_2_5',
    grade: 2,
    title: 'Bảng nhân, chia 2 và 5',
    shortTitle: 'Nhân chia 2 & 5',
    description: 'Luyện thuộc bảng nhân 2, bảng nhân 5, bảng chia 2 và bảng chia 5 trực quan.',
    icon: 'grid',
    accent: 'teal',
    sampleFormula: '5 × 7 = ?',
  },
  {
    id: 'g2_units_time',
    grade: 2,
    title: 'Xem đồng hồ & Đơn vị đo',
    shortTitle: 'Giờ & Đơn vị đo',
    description: 'Xem giờ hơn 15 phút, 30 phút và đổi đơn vị cm, dm, m, km, kg, lít.',
    icon: 'ruler',
    accent: 'amber',
    sampleFormula: '3 dm = ? cm',
  },
  {
    id: 'g2_word_problems',
    grade: 2,
    title: 'Giải toán có lời văn (Nhiều hơn, ít hơn)',
    shortTitle: 'Toán có lời văn',
    description: 'Đọc hiểu bài toán nhiều hơn, ít hơn và giải theo sơ đồ đoạn thẳng.',
    icon: 'book',
    accent: 'emerald',
    sampleFormula: 'An có 18 bi, Bình nhiều hơn 7 bi...',
  },

  // ======================== LỚP 3 ========================
  {
    id: 'g3_mul_div_table',
    grade: 3,
    title: 'Bảng nhân, chia từ 3 đến 9',
    shortTitle: 'Bảng cửu chương',
    description: 'Ôn luyện toàn diện bảng nhân và bảng chia từ 3 đến 9 siêu tốc.',
    icon: 'grid',
    accent: 'teal',
    sampleFormula: '7 × 8 = ?',
  },
  {
    id: 'g3_mul_div_multi',
    grade: 3,
    title: 'Nhân, chia số có 2–3 chữ số',
    shortTitle: 'Nhân chia nhiều chữ số',
    description: 'Nhân số có 2–3 chữ số với số có 1 chữ số và phép chia hết, chia có dư.',
    icon: 'calculator',
    accent: 'coral',
    sampleFormula: '124 × 3 = ?',
  },
  {
    id: 'g3_expressions',
    grade: 3,
    title: 'Tính giá trị biểu thức',
    shortTitle: 'Biểu thức',
    description: 'Thực hiện đúng thứ tự phép tính: trong ngoặc trước, nhân chia trước cộng trừ sau.',
    icon: 'brackets',
    accent: 'sky',
    sampleFormula: '45 + 12 × 3 = ?',
  },
  {
    id: 'g3_geometry',
    grade: 3,
    title: 'Chu vi & Diện tích hình vuông, HCN',
    shortTitle: 'Chu vi & Diện tích',
    description: 'Tính chu vi, diện tích hình vuông và hình chữ nhật kèm hình vẽ kích thước rõ ràng.',
    icon: 'square',
    accent: 'amber',
    sampleFormula: 'S = a × b',
  },
  {
    id: 'g3_word_problems',
    grade: 3,
    title: 'Gấp, giảm nhiều lần & Rút về đơn vị',
    shortTitle: 'Rút về đơn vị',
    description: 'Giải bài toán gấp một số lên nhiều lần, giảm đi nhiều lần và bài toán rút về đơn vị.',
    icon: 'book',
    accent: 'emerald',
    sampleFormula: '4 hộp có 24 bút, 7 hộp có ?',
  },

  // ======================== LỚP 4 ========================
  {
    id: 'g4_large_ops',
    grade: 4,
    title: 'Số tự nhiên lớn & Tính thuận tiện',
    shortTitle: 'Số lớn & Tính nhanh',
    description: 'Tính toán với số hàng nghìn và áp dụng tính chất kết hợp, phân phối để tính nhanh.',
    icon: 'sparkles',
    accent: 'sky',
    sampleFormula: '25 × 7 × 4 = ?',
  },
  {
    id: 'g4_average',
    grade: 4,
    title: 'Tìm số trung bình cộng',
    shortTitle: 'Trung bình cộng',
    description: 'Tính số trung bình cộng của nhiều số và bài toán thực tế về trung bình cộng.',
    icon: 'bar-chart',
    accent: 'teal',
    sampleFormula: 'TBC(12, 18, 24) = ?',
  },
  {
    id: 'g4_fractions_intro',
    grade: 4,
    title: 'Nhận biết, rút gọn & So sánh phân số',
    shortTitle: 'Khái niệm phân số',
    description: 'Đọc phân số từ hình tròn minh họa, rút gọn về tối giản và so sánh hai phân số.',
    icon: 'pie',
    accent: 'coral',
    sampleFormula: '3/4 ⬜ 5/8',
  },
  {
    id: 'g4_fractions_ops',
    grade: 4,
    title: 'Cộng, trừ, nhân, chia phân số',
    shortTitle: 'Phép tính phân số',
    description: 'Thực hiện bốn phép tính với phân số cùng mẫu, khác mẫu và rút gọn kết quả.',
    icon: 'divide',
    accent: 'amber',
    sampleFormula: '2/3 + 1/6 = ?',
  },
  {
    id: 'g4_sum_diff',
    grade: 4,
    title: 'Tìm hai số khi biết Tổng và Hiệu',
    shortTitle: 'Toán Tổng – Hiệu',
    description: 'Vận dụng sơ đồ đoạn thẳng tìm số lớn, số bé khi biết tổng và hiệu.',
    icon: 'book',
    accent: 'emerald',
    sampleFormula: 'Tổng = 46, Hiệu = 12',
  },

  // ======================== LỚP 5 ========================
  {
    id: 'g5_decimals_ops',
    grade: 5,
    title: 'Phép tính với số thập phân',
    shortTitle: 'Số thập phân',
    description: 'Cộng, trừ, nhân, chia số thập phân và nhân nhẩm với 10, 100, 0,1.',
    icon: 'decimal',
    accent: 'teal',
    sampleFormula: '3,5 + 2,75 = ?',
  },
  {
    id: 'g5_percent',
    grade: 5,
    title: 'Tỉ số phần trăm',
    shortTitle: 'Phần trăm (%)',
    description: 'Tìm tỉ số phần trăm của hai số và tìm a% của một số cho trước.',
    icon: 'percent',
    accent: 'coral',
    sampleFormula: '25% của 120 = ?',
  },
  {
    id: 'g5_geometry_area',
    grade: 5,
    title: 'Diện tích tam giác, hình thang, hình tròn',
    shortTitle: 'Hình học phẳng',
    description: 'Vận dụng công thức tính diện tích tam giác, hình thang và chu vi, diện tích hình tròn.',
    icon: 'triangle',
    accent: 'amber',
    sampleFormula: 'S = (a × h) : 2',
  },
  {
    id: 'g5_volume',
    grade: 5,
    title: 'Thể tích hình hộp & hình lập phương',
    shortTitle: 'Thể tích hình khối',
    description: 'Tính diện tích toàn phần và thể tích hình hộp chữ nhật, hình lập phương trực quan 3D.',
    icon: 'box',
    accent: 'sky',
    sampleFormula: 'V = a × b × c',
  },
  {
    id: 'g5_motion',
    grade: 5,
    title: 'Toán chuyển động đều (v, s, t)',
    shortTitle: 'Chuyển động đều',
    description: 'Tính vận tốc, quãng đường, thời gian của chuyển động đều và bài toán Tổng – Tỉ.',
    icon: 'gauge',
    accent: 'emerald',
    sampleFormula: 's = v × t',
  },
];

export function getGradeInfo(grade: GradeLevel): GradeInfo {
  return GRADES.find((g) => g.grade === grade) ?? GRADES[0];
}

export function getTopicsByGrade(grade: GradeLevel): TopicDefinition[] {
  return TOPICS.filter((t) => t.grade === grade);
}

export function getTopicById(id: string): TopicDefinition | undefined {
  return TOPICS.find((t) => t.id === id);
}
