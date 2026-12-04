import type { MathQuestion } from '../types/math';

function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pick<T>(arr: readonly T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function gcd(a: number, b: number): number {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

function formatFrac(n: number, d: number): string {
  const g = gcd(n, d);
  const rn = n / g;
  const rd = d / g;
  return rd === 1 ? String(rn) : `${rn}/${rd}`;
}

function formatVnDec(num: number): string {
  return String(Number(num.toFixed(3))).replace('.', ',');
}

function numOpts(correct: number, spread = 5, allowZero = false): string[] {
  const set = new Set<number>([correct]);
  const offsets = shuffle([-1, 1, -2, 2, -spread, spread, -10, 10, spread * 2, -spread * 2]);
  for (const off of offsets) {
    if (set.size >= 4) break;
    const c = correct + off;
    if (c > 0 || (allowZero && c >= 0)) set.add(c);
  }
  let k = 1;
  while (set.size < 4) {
    set.add(correct + k * Math.max(1, spread));
    k += 1;
  }
  return shuffle(Array.from(set).map(String));
}

function makeId(topicId: string): string {
  return `${topicId}_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
}

// ==================== LỚP 2 MỚI ====================

export function genG2MoneyPolyline(): MathQuestion {
  const variant = randInt(0, 2);

  if (variant === 0) {
    const ab = randInt(3, 12);
    const bc = randInt(4, 15);
    const cd = randInt(3, 12);
    const ans = ab + bc + cd;
    return {
      id: makeId('g2_money_polyline'),
      grade: 2,
      topicId: 'g2_money_polyline',
      topicTitle: '2.5 Đường gấp khúc, Khối trụ – Khối cầu & Tiền VN',
      prompt: `Tính độ dài đường gấp khúc ABCD biết AB = ${ab} cm, BC = ${bc} cm và CD = ${cd} cm.`,
      inputKind: 'number',
      options: numOpts(ans, 3),
      correctAnswer: String(ans),
      acceptedAnswers: [String(ans)],
      unit: 'cm',
      hint: 'Độ dài đường gấp khúc ABCD bằng tổng độ dài 3 đoạn thẳng AB + BC + CD!',
      steps: [
        `Cộng độ dài ba đoạn thẳng: ${ab} + ${bc} + ${cd} = ${ans} (cm).`,
        `Đáp số: ${ans} cm.`,
      ],
      visualAid: { type: 'solid_3d', shape: 'polyline', labels: [`${ab} cm`, `${bc} cm`, `${cd} cm`] },
    };
  }

  if (variant === 1) {
    const isCylinder = randInt(0, 1) === 0;
    const name = isCylinder ? 'Khối trụ' : 'Khối cầu';
    return {
      id: makeId('g2_money_polyline'),
      grade: 2,
      topicId: 'g2_money_polyline',
      topicTitle: '2.5 Đường gấp khúc, Khối trụ – Khối cầu & Tiền VN',
      prompt: 'Quan sát hình khối bên dưới. Đây là hình khối gì?',
      inputKind: 'choice',
      options: shuffle(['Khối trụ', 'Khối cầu', 'Khối lập phương', 'Khối hộp chữ nhật']),
      correctAnswer: name,
      acceptedAnswers: [name],
      hint: isCylinder
        ? 'Hình có 2 mặt đáy tròn phẳng giống lon sữa bò.'
        : 'Hình tròn đều mọi hướng giống quả bóng đá.',
      steps: [
        isCylinder
          ? 'Hình có 2 đáy hình tròn bằng nhau và thân tròn cong → Khối trụ.'
          : 'Hình tròn đều không có cạnh hay mặt phẳng → Khối cầu.',
        `Đáp án đúng là: ${name}.`,
      ],
      visualAid: { type: 'solid_3d', shape: isCylinder ? 'cylinder' : 'sphere' },
    };
  }

  const bills = [pick([2000, 5000]), pick([1000, 2000, 5000]), pick([1000, 2000])];
  const total = bills.reduce((a, b) => a + b, 0);
  return {
    id: makeId('g2_money_polyline'),
    grade: 2,
    topicId: 'g2_money_polyline',
    topicTitle: '2.5 Đường gấp khúc, Khối trụ – Khối cầu & Tiền VN',
    prompt: 'Tính tổng số tiền có trong hình bên dưới (đơn vị: đồng):',
    inputKind: 'number',
    options: numOpts(total, 1000),
    correctAnswer: String(total),
    acceptedAnswers: [String(total), total.toLocaleString('vi-VN')],
    unit: 'đồng',
    hint: 'Cộng lần lượt mệnh giá của tất cả các tờ tiền trong hình nhé!',
    steps: [
      `Cộng các tờ tiền: ${bills.map((b) => b.toLocaleString('vi-VN')).join(' + ')} = ${total.toLocaleString('vi-VN')} đồng.`,
      `Đáp số: ${total} đồng.`,
    ],
    visualAid: { type: 'vn_money', bills },
  };
}

export function genG2LogicCount(): MathQuestion {
  const names = ['An', 'Bình', 'Chi', 'Minh'];
  const colors = ['#0D9488', '#F97316', '#0284C7', '#EAB308'];
  const vals = [randInt(5, 14), randInt(6, 18), randInt(4, 13), randInt(7, 17)];
  // Ensure distinct max and min
  vals[1] = Math.max(...vals) + 2;
  vals[2] = Math.min(...vals) - 1;
  const items = names.map((label, i) => ({ label, value: vals[i], color: colors[i] }));
  const variant = randInt(0, 2);

  if (variant === 0) {
    const total = vals.reduce((a, b) => a + b, 0);
    return {
      id: makeId('g2_logic_count'),
      grade: 2,
      topicId: 'g2_logic_count',
      topicTitle: '2.7 Làm quen Thống kê & Biểu đồ tranh',
      prompt: 'Quan sát biểu đồ. Hỏi cả 4 bạn đọc được tất cả bao nhiêu quyển truyện?',
      inputKind: 'number',
      options: numOpts(total, 3),
      correctAnswer: String(total),
      acceptedAnswers: [String(total)],
      unit: 'quyển',
      hint: 'Cộng số quyển truyện trên đỉnh cả 4 cột lại với nhau!',
      steps: [
        `Số truyện của từng bạn: ${items.map((it) => `${it.label} (${it.value})`).join(', ')}.`,
        `Tổng số truyện: ${vals.join(' + ')} = ${total} (quyển).`,
      ],
      visualAid: { type: 'bar_chart_stats', title: 'Số quyển truyện các bạn đọc', unit: 'quyển', items },
    };
  }

  if (variant === 1) {
    const diff = vals[1] - vals[2];
    return {
      id: makeId('g2_logic_count'),
      grade: 2,
      topicId: 'g2_logic_count',
      topicTitle: '2.7 Làm quen Thống kê & Biểu đồ tranh',
      prompt: `Bạn ${names[1]} đọc nhiều hơn bạn ${names[2]} bao nhiêu quyển truyện?`,
      inputKind: 'number',
      options: numOpts(diff, 2),
      correctAnswer: String(diff),
      acceptedAnswers: [String(diff)],
      unit: 'quyển',
      hint: `Lấy số truyện của ${names[1]} trừ đi số truyện của ${names[2]}!`,
      steps: [
        `${names[1]} có ${vals[1]} quyển, ${names[2]} có ${vals[2]} quyển.`,
        `Hiệu số: ${vals[1]} − ${vals[2]} = ${diff} (quyển).`,
      ],
      visualAid: { type: 'bar_chart_stats', title: 'Số quyển truyện các bạn đọc', unit: 'quyển', items },
    };
  }

  return {
    id: makeId('g2_logic_count'),
    grade: 2,
    topicId: 'g2_logic_count',
    topicTitle: '2.7 Làm quen Thống kê & Biểu đồ tranh',
    prompt: 'Quan sát biểu đồ, bạn nào đọc được NHIỀU quyển truyện nhất?',
    inputKind: 'choice',
    options: shuffle([...names]),
    correctAnswer: names[1],
    acceptedAnswers: [names[1]],
    hint: 'Tìm cột CAO NHẤT trên biểu đồ và đọc tên ở dưới chân cột đó!',
    steps: [
      `So sánh 4 cột: ${items.map((it) => `${it.label}: ${it.value}`).join('; ')}.`,
      `Cột cao nhất là ${names[1]} với ${vals[1]} quyển.`,
    ],
    visualAid: { type: 'bar_chart_stats', title: 'Số quyển truyện các bạn đọc', unit: 'quyển', items },
  };
}

// ==================== LỚP 3 MỚI (ẢNH 1) ====================

export function genG3LengthMass(): MathQuestion {
  const variant = randInt(0, 3);
  if (variant === 0) {
    const convs = [
      { from: 'km', to: 'm', factor: 1000, v: randInt(2, 8) },
      { from: 'km', to: 'hm', factor: 10, v: randInt(2, 9) },
      { from: 'hm', to: 'm', factor: 100, v: randInt(2, 9) },
      { from: 'dam', to: 'm', factor: 10, v: randInt(3, 15) },
      { from: 'm', to: 'mm', factor: 1000, v: randInt(2, 6) },
      { from: 'cm', to: 'mm', factor: 10, v: randInt(4, 25) },
    ];
    const c = pick(convs);
    const ans = c.v * c.factor;
    return {
      id: makeId('g3_length_mass'),
      grade: 3,
      topicId: 'g3_length_mass',
      topicTitle: '3.6 Bảng đơn vị đo độ dài (km–mm) & Khối lượng (g, kg)',
      prompt: `Đổi đơn vị đo độ dài: ${c.v} ${c.from} = ? ${c.to}`,
      inputKind: 'number',
      options: numOpts(ans, c.factor),
      correctAnswer: String(ans),
      acceptedAnswers: [String(ans)],
      unit: c.to,
      hint: `Nhớ bảng đơn vị đo độ dài (km, hm, dam, m, dm, cm, mm): 1 ${c.from} = ${c.factor} ${c.to}.`,
      steps: [
        `Ta có: 1 ${c.from} = ${c.factor} ${c.to}.`,
        `Vậy ${c.v} ${c.from} = ${c.v} × ${c.factor} = ${ans} ${c.to}.`,
      ],
    };
  }

  if (variant === 1) {
    const a = randInt(2, 7);
    const b = randInt(5, 85);
    const ans = a * 100 + b;
    return {
      id: makeId('g3_length_mass'),
      grade: 3,
      topicId: 'g3_length_mass',
      topicTitle: '3.6 Bảng đơn vị đo độ dài (km–mm) & Khối lượng (g, kg)',
      prompt: `Đổi đơn vị: ${a} hm ${b} m = ? m`,
      inputKind: 'number',
      options: numOpts(ans, 10),
      correctAnswer: String(ans),
      acceptedAnswers: [String(ans)],
      unit: 'm',
      hint: '1 hm = 100 m. Đổi hm sang m rồi cộng thêm phần m lẻ!',
      steps: [
        `${a} hm = ${a * 100} m.`,
        `Cộng thêm ${b} m: ${a * 100} + ${b} = ${ans} m.`,
      ],
    };
  }

  if (variant === 2) {
    const kg = randInt(1, 7);
    const g = pick([0, 150, 250, 400, 500, 750]);
    const ans = kg * 1000 + g;
    return {
      id: makeId('g3_length_mass'),
      grade: 3,
      topicId: 'g3_length_mass',
      topicTitle: '3.6 Bảng đơn vị đo độ dài (km–mm) & Khối lượng (g, kg)',
      prompt: g === 0 ? `Đổi đơn vị khối lượng: ${kg} kg = ? g` : `Đổi đơn vị khối lượng: ${kg} kg ${g} g = ? g`,
      inputKind: 'number',
      options: numOpts(ans, 100),
      correctAnswer: String(ans),
      acceptedAnswers: [String(ans)],
      unit: 'g',
      hint: 'Nhớ quy tắc: 1 kg = 1000 g!',
      steps: [
        `${kg} kg = ${kg * 1000} g.`,
        ...(g > 0 ? [`Cộng thêm ${g} g: ${kg * 1000} + ${g} = ${ans} g.`] : [`Vậy ${kg} kg = ${ans} g.`]),
      ],
    };
  }

  const g1 = randInt(250, 650);
  const g2 = randInt(150, 450);
  const ans = g1 + g2;
  return {
    id: makeId('g3_length_mass'),
    grade: 3,
    topicId: 'g3_length_mass',
    topicTitle: '3.6 Bảng đơn vị đo độ dài (km–mm) & Khối lượng (g, kg)',
    prompt: `Một túi táo nặng ${g1} g và một túi lê nặng ${g2} g. Hỏi cả hai túi nặng bao nhiêu gam?`,
    inputKind: 'number',
    options: numOpts(ans, 50),
    correctAnswer: String(ans),
    acceptedAnswers: [String(ans)],
    unit: 'g',
    hint: 'Cộng khối lượng hai túi lại với nhau!',
    steps: [`Tổng khối lượng: ${g1} + ${g2} = ${ans} (g).`, `Đáp số: ${ans} g.`],
  };
}

export function genG3TimeCalendar(): MathQuestion {
  const variant = randInt(0, 2);
  if (variant === 0) {
    const h = randInt(1, 11);
    const m = pick([5, 10, 20, 25, 35, 40, 45, 50]);
    const ans = `${h} giờ ${m} phút`;
    const wrongs = shuffle([5, 10, 15, 20, 25, 30, 35, 40, 45, 50].filter((x) => x !== m))
      .slice(0, 3)
      .map((wm) => `${h} giờ ${wm} phút`);
    return {
      id: makeId('g3_time_calendar'),
      grade: 3,
      topicId: 'g3_time_calendar',
      topicTitle: '3.7 Xem đồng hồ (chính xác phút) & Tháng – Năm',
      prompt: 'Quan sát đồng hồ bên dưới. Đồng hồ đang chỉ mấy giờ mấy phút?',
      inputKind: 'choice',
      options: shuffle([ans, ...wrongs]),
      correctAnswer: ans,
      acceptedAnswers: [ans, `${h}:${String(m).padStart(2, '0')}`],
      hint: `Mỗi vạch số trên đồng hồ là 5 phút. Kim dài đang chỉ số ${m / 5} → ${m / 5} × 5 = ? phút!`,
      steps: [
        `Kim ngắn đã đi qua số ${h} → ${h} giờ.`,
        `Kim dài chỉ số ${m / 5}: ${m / 5} × 5 = ${m} phút.`,
        `Vậy đồng hồ chỉ ${ans}.`,
      ],
      visualAid: { type: 'clock', hours: h, minutes: m },
    };
  }

  if (variant === 1) {
    const months31 = [1, 3, 5, 7, 8, 10, 12];
    const months30 = [4, 6, 9, 11];
    const month = pick([...months31, ...months30]);
    const days = months31.includes(month) ? 31 : 30;
    return {
      id: makeId('g3_time_calendar'),
      grade: 3,
      topicId: 'g3_time_calendar',
      topicTitle: '3.7 Xem đồng hồ (chính xác phút) & Tháng – Năm',
      prompt: `Tháng ${month} có bao nhiêu ngày?`,
      inputKind: 'choice',
      options: shuffle(['28', '29', '30', '31']),
      correctAnswer: String(days),
      acceptedAnswers: [String(days), `${days} ngày`],
      unit: 'ngày',
      hint: 'Nhớ 4 tháng có 30 ngày là tháng 4, 6, 9, 11; tháng 2 có 28/29 ngày; các tháng còn lại có 31 ngày!',
      steps: [
        'Các tháng có 30 ngày: Tháng 4, 6, 9, 11.',
        `Tháng ${month} có ${days} ngày.`,
      ],
    };
  }

  const hours = randInt(2, 6);
  const extraMin = pick([10, 15, 20, 30, 45]);
  const ans = hours * 60 + extraMin;
  return {
    id: makeId('g3_time_calendar'),
    grade: 3,
    topicId: 'g3_time_calendar',
    topicTitle: '3.7 Xem đồng hồ (chính xác phút) & Tháng – Năm',
    prompt: `Đổi đơn vị thời gian: ${hours} giờ ${extraMin} phút = ? phút`,
    inputKind: 'number',
    options: numOpts(ans, 15),
    correctAnswer: String(ans),
    acceptedAnswers: [String(ans)],
    unit: 'phút',
    hint: '1 giờ = 60 phút. Nhân số giờ với 60 rồi cộng thêm số phút lẻ!',
    steps: [
      `${hours} giờ = ${hours} × 60 = ${hours * 60} phút.`,
      `Cộng thêm ${extraMin} phút: ${hours * 60} + ${extraMin} = ${ans} phút.`,
    ],
  };
}

export function genG3MoneyVn(): MathQuestion {
  const variant = randInt(0, 1);
  if (variant === 0) {
    const bills = [pick([20000, 50000, 100000]), pick([10000, 20000]), pick([2000, 5000])];
    const total = bills.reduce((a, b) => a + b, 0);
    return {
      id: makeId('g3_money_vn'),
      grade: 3,
      topicId: 'g3_money_vn',
      topicTitle: '3.8 Tiền Việt Nam (2.000đ – 100.000đ)',
      prompt: 'Tính tổng số tiền có trong hình bên dưới (đơn vị: đồng):',
      inputKind: 'number',
      options: numOpts(total, 5000),
      correctAnswer: String(total),
      acceptedAnswers: [String(total), total.toLocaleString('vi-VN')],
      unit: 'đồng',
      hint: 'Cộng các tờ tiền từ mệnh giá lớn đến mệnh giá nhỏ!',
      steps: [
        `Tổng số tiền: ${bills.map((b) => b.toLocaleString('vi-VN')).join(' + ')} = ${total.toLocaleString('vi-VN')} đồng.`,
        `Đáp số: ${total} đồng.`,
      ],
      visualAid: { type: 'vn_money', bills },
    };
  }

  const paid = pick([50000, 100000]);
  const cost = pick([15000, 22000, 28000, 35000, 42000]);
  const change = paid - cost;
  return {
    id: makeId('g3_money_vn'),
    grade: 3,
    topicId: 'g3_money_vn',
    topicTitle: '3.8 Tiền Việt Nam (2.000đ – 100.000đ)',
    prompt: `Mẹ đưa tờ ${paid.toLocaleString('vi-VN')} đồng để mua bộ đồ dùng học tập giá ${cost.toLocaleString('vi-VN')} đồng. Hỏi cô bán hàng phải trả lại mẹ bao nhiêu đồng?`,
    inputKind: 'number',
    options: numOpts(change, 2000),
    correctAnswer: String(change),
    acceptedAnswers: [String(change), change.toLocaleString('vi-VN')],
    unit: 'đồng',
    hint: 'Tiền trả lại = Số tiền đã đưa − Giá tiền món hàng!',
    steps: [
      `Số tiền cô bán hàng trả lại: ${paid.toLocaleString('vi-VN')} − ${cost.toLocaleString('vi-VN')} = ${change.toLocaleString('vi-VN')} (đồng).`,
      `Đáp số: ${change} đồng.`,
    ],
    visualAid: { type: 'vn_money', bills: [paid] },
  };
}

// ==================== LỚP 4 MỚI (ẢNH 2) ====================

export function genG4SumDiffRatio(): MathQuestion {
  const isSum = randInt(0, 1) === 0;
  const pairs: [number, number][] = [
    [1, 3],
    [2, 3],
    [2, 5],
    [3, 4],
    [3, 5],
    [1, 4],
  ];
  const [pSmall, pLarge] = pick(pairs);
  const unitVal = randInt(4, 14);
  const small = unitVal * pSmall;
  const large = unitVal * pLarge;
  const askLarge = randInt(0, 1) === 0;
  const ans = askLarge ? large : small;

  if (isSum) {
    const sum = small + large;
    return {
      id: makeId('g4_sum_diff_ratio'),
      grade: 4,
      topicId: 'g4_sum_diff_ratio',
      topicTitle: '4.6 Toán Tổng – Tỉ và Hiệu – Tỉ',
      prompt: `Tổng của hai số là ${sum}. Tỉ số của hai số đó là ${pSmall}/${pLarge}. Tìm ${askLarge ? 'số lớn' : 'số bé'}.`,
      inputKind: 'number',
      options: numOpts(ans, unitVal),
      correctAnswer: String(ans),
      acceptedAnswers: [String(ans)],
      hint: `Dạng Tổng – Tỉ: Tổng số phần bằng nhau là ${pSmall} + ${pLarge} = ${pSmall + pLarge} phần!`,
      steps: [
        `Tổng số phần bằng nhau: ${pSmall} + ${pLarge} = ${pSmall + pLarge} (phần).`,
        `Giá trị 1 phần: ${sum} : ${pSmall + pLarge} = ${unitVal}.`,
        askLarge
          ? `Số lớn (${pLarge} phần): ${unitVal} × ${pLarge} = ${large}.`
          : `Số bé (${pSmall} phần): ${unitVal} × ${pSmall} = ${small}.`,
      ],
      visualAid: {
        type: 'bar_model',
        bars: [
          { label: 'Số bé', valueText: `${pSmall} phần`, ratio: pSmall / pLarge, color: '#F59E0B' },
          { label: 'Số lớn', valueText: `${pLarge} phần`, ratio: 1, color: '#0D9488' },
        ],
        totalLabel: `Tổng = ${sum}`,
      },
    };
  }

  const diff = large - small;
  return {
    id: makeId('g4_sum_diff_ratio'),
    grade: 4,
    topicId: 'g4_sum_diff_ratio',
    topicTitle: '4.6 Toán Tổng – Tỉ và Hiệu – Tỉ',
    prompt: `Hiệu của hai số là ${diff}. Số bé bằng ${pSmall}/${pLarge} số lớn. Tìm ${askLarge ? 'số lớn' : 'số bé'}.`,
    inputKind: 'number',
    options: numOpts(ans, unitVal),
    correctAnswer: String(ans),
    acceptedAnswers: [String(ans)],
    hint: `Dạng Hiệu – Tỉ: Hiệu số phần bằng nhau là ${pLarge} − ${pSmall} = ${pLarge - pSmall} phần!`,
    steps: [
      `Hiệu số phần bằng nhau: ${pLarge} − ${pSmall} = ${pLarge - pSmall} (phần).`,
      `Giá trị 1 phần: ${diff} : ${pLarge - pSmall} = ${unitVal}.`,
      askLarge
        ? `Số lớn (${pLarge} phần): ${unitVal} × ${pLarge} = ${large}.`
        : `Số bé (${pSmall} phần): ${unitVal} × ${pSmall} = ${small}.`,
    ],
    visualAid: {
      type: 'bar_model',
      bars: [
        { label: 'Số lớn', valueText: `${pLarge} phần`, ratio: 1, color: '#0D9488' },
        { label: 'Số bé', valueText: `${pSmall} phần`, ratio: pSmall / pLarge, color: '#F59E0B' },
      ],
      diffLabel: `Hiệu = ${diff}`,
    },
  };
}

export function genG4Measurements(): MathQuestion {
  const variant = randInt(0, 2);
  if (variant === 0) {
    const t = randInt(1, 6);
    const ta = randInt(1, 8);
    const ans = t * 1000 + ta * 100;
    return {
      id: makeId('g4_measurements'),
      grade: 4,
      topicId: 'g4_measurements',
      topicTitle: '4.7 Đại lượng: Tấn–Tạ–Yến–kg, m²–dm²–cm², Thế kỉ & Tiền',
      prompt: `Đổi đơn vị khối lượng: ${t} tấn ${ta} tạ = ? kg`,
      inputKind: 'number',
      options: numOpts(ans, 100),
      correctAnswer: String(ans),
      acceptedAnswers: [String(ans)],
      unit: 'kg',
      hint: '1 tấn = 1000 kg và 1 tạ = 100 kg!',
      steps: [
        `${t} tấn = ${t * 1000} kg; ${ta} tạ = ${ta * 100} kg.`,
        `Tổng cộng: ${t * 1000} + ${ta * 100} = ${ans} kg.`,
      ],
    };
  }

  if (variant === 1) {
    const m2 = randInt(2, 9);
    const dm2 = randInt(5, 85);
    const ans = m2 * 100 + dm2;
    return {
      id: makeId('g4_measurements'),
      grade: 4,
      topicId: 'g4_measurements',
      topicTitle: '4.7 Đại lượng: Tấn–Tạ–Yến–kg, m²–dm²–cm², Thế kỉ & Tiền',
      prompt: `Đổi đơn vị diện tích: ${m2} m² ${dm2} dm² = ? dm²`,
      inputKind: 'number',
      options: numOpts(ans, 20),
      correctAnswer: String(ans),
      acceptedAnswers: [String(ans)],
      unit: 'dm²',
      hint: 'Đơn vị diện tích: 1 m² = 100 dm² (nhân với 100)!',
      steps: [
        `${m2} m² = ${m2 * 100} dm².`,
        `Cộng thêm ${dm2} dm²: ${m2 * 100} + ${dm2} = ${ans} dm².`,
      ],
    };
  }

  const year = pick([1010, 1288, 1789, 1945, 1975, 2010, 2026]);
  const century = Math.ceil(year / 100);
  return {
    id: makeId('g4_measurements'),
    grade: 4,
    topicId: 'g4_measurements',
    topicTitle: '4.7 Đại lượng: Tấn–Tạ–Yến–kg, m²–dm²–cm², Thế kỉ & Tiền',
    prompt: `Năm ${year} thuộc thế kỉ thứ mấy?`,
    inputKind: 'choice',
    options: numOpts(century, 1),
    correctAnswer: String(century),
    acceptedAnswers: [String(century), `thế kỉ ${century}`],
    hint: 'Từ năm 1901–2000 là thế kỉ 20; năm 2001–2100 là thế kỉ 21!',
    steps: [
      `Lấy hai chữ số đầu của năm ${year} là ${Math.floor(year / 100)}, vì hai chữ số cuối khác 00 nên cộng thêm 1.`,
      `Vậy năm ${year} thuộc thế kỉ ${century}.`,
    ],
  };
}

export function genG4GeometryAdv(): MathQuestion {
  const variant = randInt(0, 2);
  if (variant === 0) {
    const angles: { kind: 'acute' | 'right' | 'obtuse' | 'straight'; name: string; explain: string }[] = [
      { kind: 'acute', name: 'Góc nhọn', explain: 'Góc bé hơn góc vuông là góc nhọn.' },
      { kind: 'right', name: 'Góc vuông', explain: 'Góc bằng 90° (đánh dấu ô vuông ở đỉnh) là góc vuông.' },
      { kind: 'obtuse', name: 'Góc tù', explain: 'Góc lớn hơn góc vuông và bé hơn góc bẹt là góc tù.' },
      { kind: 'straight', name: 'Góc bẹt', explain: 'Góc bằng hai góc vuông (tạo thành đường thẳng) là góc bẹt.' },
    ];
    const target = pick(angles);
    return {
      id: makeId('g4_geometry_adv'),
      grade: 4,
      topicId: 'g4_geometry_adv',
      topicTitle: '4.8 Góc (nhọn, vuông, tù, bẹt), Hình bình hành & Hình thoi',
      prompt: 'Quan sát hình vẽ dưới đây. Đây là loại góc gì?',
      inputKind: 'choice',
      options: shuffle(angles.map((a) => a.name)),
      correctAnswer: target.name,
      acceptedAnswers: [target.name],
      hint: 'So sánh độ mở của góc với góc vuông (90°) nhé!',
      steps: [target.explain, `Đáp án đúng là: ${target.name}.`],
      visualAid: { type: 'angle_diagram', kind: target.kind },
    };
  }

  if (variant === 1) {
    const base = randInt(7, 18);
    const h = randInt(4, 12);
    const area = base * h;
    return {
      id: makeId('g4_geometry_adv'),
      grade: 4,
      topicId: 'g4_geometry_adv',
      topicTitle: '4.8 Góc (nhọn, vuông, tù, bẹt), Hình bình hành & Hình thoi',
      prompt: `Tính diện tích hình bình hành có độ dài đáy ${base} cm và chiều cao ${h} cm.`,
      inputKind: 'number',
      options: numOpts(area, 8),
      correctAnswer: String(area),
      acceptedAnswers: [String(area)],
      unit: 'cm²',
      hint: 'Diện tích hình bình hành = độ dài đáy × chiều cao (cùng đơn vị đo).',
      steps: [`Áp dụng công thức S = a × h.`, `S = ${base} × ${h} = ${area} (cm²).`],
      visualAid: { type: 'quad_shape', shape: 'parallelogram', labels: { base: `${base} cm`, height: `${h} cm` } },
    };
  }

  const m = randInt(4, 12) * 2; // even
  const n = randInt(5, 13);
  const area = (m * n) / 2;
  return {
    id: makeId('g4_geometry_adv'),
    grade: 4,
    topicId: 'g4_geometry_adv',
    topicTitle: '4.8 Góc (nhọn, vuông, tù, bẹt), Hình bình hành & Hình thoi',
    prompt: `Tính diện tích hình thoi có độ dài hai đường chéo là ${m} cm và ${n} cm.`,
    inputKind: 'number',
    options: numOpts(area, 8),
    correctAnswer: String(area),
    acceptedAnswers: [String(area)],
    unit: 'cm²',
    hint: 'Diện tích hình thoi = tích độ dài hai đường chéo chia cho 2: S = (m × n) : 2.',
    steps: [
      `Áp dụng công thức S = (m × n) : 2.`,
      `S = (${m} × ${n}) : 2 = ${m * n} : 2 = ${area} (cm²).`,
    ],
    visualAid: { type: 'quad_shape', shape: 'rhombus', labels: { m: `${m} cm`, n: `${n} cm` } },
  };
}

export function genG4Statistics(): MathQuestion {
  const classes = ['4A', '4B', '4C', '4D'];
  const colors = ['#0D9488', '#0284C7', '#F59E0B', '#F97316'];
  const avg = randInt(16, 32);
  const vals = [avg - 4, avg + 2, avg - 2, avg + 4];
  const items = classes.map((label, i) => ({ label, value: vals[i], color: colors[i] }));
  const total = vals.reduce((a, b) => a + b, 0);
  const askAvg = randInt(0, 1) === 0;

  if (askAvg) {
    return {
      id: makeId('g4_statistics'),
      grade: 4,
      topicId: 'g4_statistics',
      topicTitle: '4.9 Thống kê: Đọc biểu đồ cột & Bảng số liệu',
      prompt: 'Quan sát biểu đồ số cây trồng được của 4 lớp. Hỏi trung bình mỗi lớp trồng được bao nhiêu cây?',
      inputKind: 'number',
      options: numOpts(avg, 3),
      correctAnswer: String(avg),
      acceptedAnswers: [String(avg)],
      unit: 'cây',
      hint: 'Tính tổng số cây của cả 4 lớp rồi chia cho 4!',
      steps: [
        `Tổng số cây 4 lớp trồng được: ${vals.join(' + ')} = ${total} (cây).`,
        `Trung bình mỗi lớp: ${total} : 4 = ${avg} (cây).`,
      ],
      visualAid: { type: 'bar_chart_stats', title: 'Số cây xanh 4 lớp trồng được', unit: 'cây', items },
    };
  }

  return {
    id: makeId('g4_statistics'),
    grade: 4,
    topicId: 'g4_statistics',
    topicTitle: '4.9 Thống kê: Đọc biểu đồ cột & Bảng số liệu',
    prompt: 'Quan sát biểu đồ. Hỏi cả 4 lớp trồng được tất cả bao nhiêu cây xanh?',
    inputKind: 'number',
    options: numOpts(total, 6),
    correctAnswer: String(total),
    acceptedAnswers: [String(total)],
    unit: 'cây',
    hint: 'Cộng số cây của 4 lớp 4A, 4B, 4C, 4D lại với nhau!',
    steps: [`Tổng số cây: ${vals.join(' + ')} = ${total} (cây).`, `Đáp số: ${total} cây.`],
    visualAid: { type: 'bar_chart_stats', title: 'Số cây xanh 4 lớp trồng được', unit: 'cây', items },
  };
}

// ==================== LỚP 5 MỚI (ẢNH 3 & 4) ====================

export function genG5FractionsMixed(): MathQuestion {
  const variant = randInt(0, 1);
  if (variant === 0) {
    const whole = randInt(1, 6);
    const den = pick([2, 3, 4, 5, 6, 8]);
    const num = randInt(1, den - 1);
    const resNum = whole * den + num;
    const ans = formatFrac(resNum, den);
    const distractors = shuffle(
      Array.from(
        new Set([
          ans,
          formatFrac(resNum + 1, den),
          formatFrac(Math.max(1, resNum - 1), den),
          formatFrac(whole + num, den),
          formatFrac(resNum + 2, den),
        ]),
      ).slice(0, 4),
    );
    return {
      id: makeId('g5_fractions_mixed'),
      grade: 5,
      topicId: 'g5_fractions_mixed',
      topicTitle: '5.1 Phân số, Hỗn số & Phép tính hỗn số',
      prompt: `Chuyển hỗn số ${whole} ${num}/${den} thành phân số (rút gọn nếu có thể):`,
      inputKind: 'fraction',
      options: distractors,
      correctAnswer: ans,
      acceptedAnswers: [ans, `${resNum}/${den}`],
      hint: `Lấy phần nguyên (${whole}) nhân mẫu số (${den}) rồi cộng tử số (${num}), giữ nguyên mẫu số ${den}!`,
      steps: [
        `Tử số mới: ${whole} × ${den} + ${num} = ${resNum}.`,
        `Phân số là: ${resNum}/${den}${ans !== `${resNum}/${den}` ? ` = ${ans}` : ''}.`,
      ],
    };
  }

  // Add two mixed numbers with same denominator
  const den = pick([2, 3, 4, 5]);
  const w1 = randInt(1, 3);
  const w2 = randInt(1, 3);
  const n1 = randInt(1, den - 1);
  const n2 = randInt(1, den - 1);
  const totalNum = (w1 * den + n1) + (w2 * den + n2);
  const ans = formatFrac(totalNum, den);
  const distractors = shuffle(
    Array.from(
      new Set([
        ans,
        formatFrac(totalNum + 1, den),
        formatFrac(Math.max(1, totalNum - 1), den),
        formatFrac(totalNum + 2, den),
        formatFrac(totalNum + den, den),
      ]),
    ).slice(0, 4),
  );
  return {
    id: makeId('g5_fractions_mixed'),
    grade: 5,
    topicId: 'g5_fractions_mixed',
    topicTitle: '5.1 Phân số, Hỗn số & Phép tính hỗn số',
    prompt: `Tính (viết kết quả dưới dạng phân số tối giản hoặc số tự nhiên): ${w1} ${n1}/${den} + ${w2} ${n2}/${den} = ?`,
    inputKind: 'fraction',
    options: distractors,
    correctAnswer: ans,
    acceptedAnswers: [ans, `${totalNum}/${den}`],
    hint: 'Đổi cả hai hỗn số thành phân số rồi cộng hai tử số với nhau!',
    steps: [
      `Đổi hỗn số sang phân số: ${w1} ${n1}/${den} = ${w1 * den + n1}/${den} và ${w2} ${n2}/${den} = ${w2 * den + n2}/${den}.`,
      `Cộng hai phân số: (${w1 * den + n1} + ${w2 * den + n2})/${den} = ${totalNum}/${den}${ans !== `${totalNum}/${den}` ? ` = ${ans}` : ''}.`,
    ],
  };
}

export function genG5RatiosProportion(): MathQuestion {
  const isInverse = randInt(0, 1) === 0;
  if (isInverse) {
    // Inverse proportion: w1 * d1 = w2 * d2
    const pairs: [number, number, number][] = [
      [6, 8, 4],
      [4, 9, 6],
      [8, 6, 12],
      [5, 12, 10],
      [9, 4, 6],
      [6, 10, 15],
    ];
    const [w1, d1, w2] = pick(pairs);
    const totalWork = w1 * d1;
    const ans = totalWork / w2;
    return {
      id: makeId('g5_ratios_proportion'),
      grade: 5,
      topicId: 'g5_ratios_proportion',
      topicTitle: '5.4 Tỉ lệ thuận, Tỉ lệ nghịch & Tổng/Hiệu – Tỉ',
      prompt: `${w1} công nhân làm xong một công việc trong ${d1} ngày. Hỏi ${w2} công nhân (mức làm như nhau) làm xong công việc đó trong mấy ngày?`,
      inputKind: 'number',
      options: numOpts(ans, 2),
      correctAnswer: String(ans),
      acceptedAnswers: [String(ans)],
      unit: 'ngày',
      hint: 'Đây là bài toán TỈ LỆ NGHỊCH: tìm xem 1 người làm hết bao nhiêu ngày (lấy số người × số ngày), rồi chia cho số người mới!',
      steps: [
        `1 công nhân làm xong công việc trong: ${w1} × ${d1} = ${totalWork} (ngày).`,
        `${w2} công nhân làm xong công việc trong: ${totalWork} : ${w2} = ${ans} (ngày).`,
      ],
    };
  }

  // Direct proportion
  const unitPrice = pick([6000, 8000, 9000, 12000, 15000]);
  const q1 = randInt(3, 6);
  let q2 = randInt(4, 9);
  while (q2 === q1) q2 = randInt(4, 9);
  const cost1 = unitPrice * q1;
  const ans = unitPrice * q2;
  return {
    id: makeId('g5_ratios_proportion'),
    grade: 5,
    topicId: 'g5_ratios_proportion',
    topicTitle: '5.4 Tỉ lệ thuận, Tỉ lệ nghịch & Tổng/Hiệu – Tỉ',
    prompt: `Mua ${q1} quyển vở hết ${cost1.toLocaleString('vi-VN')} đồng. Hỏi mua ${q2} quyển vở như thế hết bao nhiêu đồng?`,
    inputKind: 'number',
    options: numOpts(ans, unitPrice),
    correctAnswer: String(ans),
    acceptedAnswers: [String(ans), ans.toLocaleString('vi-VN')],
    unit: 'đồng',
    hint: 'Đây là bài toán TỈ LỆ THUẬN: tìm giá tiền 1 quyển vở trước, rồi nhân với số quyển cần mua!',
    steps: [
      `Giá tiền 1 quyển vở: ${cost1.toLocaleString('vi-VN')} : ${q1} = ${unitPrice.toLocaleString('vi-VN')} (đồng).`,
      `Giá tiền ${q2} quyển vở: ${unitPrice.toLocaleString('vi-VN')} × ${q2} = ${ans.toLocaleString('vi-VN')} (đồng).`,
    ],
  };
}

export function genG5Measurements(): MathQuestion {
  const variant = randInt(0, 2);
  if (variant === 0) {
    const ha = pick([0.5, 1.2, 1.5, 2.5, 3.4, 4.5]);
    const ans = Math.round(ha * 10000);
    return {
      id: makeId('g5_measurements'),
      grade: 5,
      topicId: 'g5_measurements',
      topicTitle: '5.6 Đại lượng: Thể tích, Diện tích (ha), Khối lượng & Thời gian',
      prompt: `Đổi đơn vị diện tích: ${formatVnDec(ha)} ha = ? m²`,
      inputKind: 'number',
      options: numOpts(ans, 1000),
      correctAnswer: String(ans),
      acceptedAnswers: [String(ans)],
      unit: 'm²',
      hint: 'Nhớ công thức quan trọng: 1 ha = 10.000 m²!',
      steps: [
        `Ta có 1 ha = 10.000 m².`,
        `Vậy ${formatVnDec(ha)} ha = ${formatVnDec(ha)} × 10.000 = ${ans} m².`,
      ],
    };
  }

  if (variant === 1) {
    const m3 = randInt(1, 6);
    const dm3 = pick([150, 250, 400, 500, 750]);
    const ans = m3 * 1000 + dm3;
    return {
      id: makeId('g5_measurements'),
      grade: 5,
      topicId: 'g5_measurements',
      topicTitle: '5.6 Đại lượng: Thể tích, Diện tích (ha), Khối lượng & Thời gian',
      prompt: `Đổi đơn vị thể tích: ${m3} m³ ${dm3} dm³ = ? dm³`,
      inputKind: 'number',
      options: numOpts(ans, 100),
      correctAnswer: String(ans),
      acceptedAnswers: [String(ans)],
      unit: 'dm³',
      hint: 'Đơn vị thể tích gấp kém nhau 1000 lần: 1 m³ = 1000 dm³!',
      steps: [
        `${m3} m³ = ${m3 * 1000} dm³.`,
        `Cộng thêm ${dm3} dm³: ${m3 * 1000} + ${dm3} = ${ans} dm³.`,
      ],
    };
  }

  // Time addition with minute rollover
  const h1 = randInt(1, 4);
  const m1 = pick([35, 40, 45, 50]);
  const h2 = randInt(1, 3);
  const m2 = pick([25, 30, 35, 40]);
  const totalMin = m1 + m2;
  const finalH = h1 + h2 + Math.floor(totalMin / 60);
  const finalM = totalMin % 60;
  const ans = `${finalH} giờ ${finalM} phút`;
  const wrongs = [
    `${h1 + h2} giờ ${finalM} phút`,
    `${finalH + 1} giờ ${finalM} phút`,
    `${finalH} giờ ${(finalM + 10) % 60} phút`,
  ];
  return {
    id: makeId('g5_measurements'),
    grade: 5,
    topicId: 'g5_measurements',
    topicTitle: '5.6 Đại lượng: Thể tích, Diện tích (ha), Khối lượng & Thời gian',
    prompt: `Tính thời gian: ${h1} giờ ${m1} phút + ${h2} giờ ${m2} phút = ?`,
    inputKind: 'choice',
    options: shuffle([ans, ...wrongs]),
    correctAnswer: ans,
    acceptedAnswers: [ans],
    hint: 'Cộng giờ với giờ, phút với phút; nếu tổng số phút ≥ 60 thì đổi 60 phút = 1 giờ cộng sang cột giờ!',
    steps: [
      `Cộng thẳng cột: ${h1 + h2} giờ ${totalMin} phút.`,
      `Đổi ${totalMin} phút = 1 giờ ${finalM} phút → Kết quả: ${ans}.`,
    ],
  };
}

export function genG5CylinderSphere(): MathQuestion {
  const variant = randInt(0, 2);
  if (variant === 0) {
    const isCylinder = randInt(0, 1) === 0;
    const ans = isCylinder ? 'Hình trụ' : 'Hình cầu';
    return {
      id: makeId('g5_cylinder_sphere'),
      grade: 5,
      topicId: 'g5_cylinder_sphere',
      topicTitle: '5.9 Hình trụ, Hình cầu & Tổng hợp hình khối',
      prompt: 'Quan sát hình vẽ 3D bên dưới. Đây là hình khối gì?',
      inputKind: 'choice',
      options: shuffle(['Hình trụ', 'Hình cầu', 'Hình hộp chữ nhật', 'Hình lập phương']),
      correctAnswer: ans,
      acceptedAnswers: [ans],
      hint: isCylinder
        ? 'Hình có 2 mặt đáy hình tròn bằng nhau và mặt xung quanh cong.'
        : 'Hình tròn đều mọi hướng như quả địa cầu hoặc trái bóng.',
      steps: [
        isCylinder
          ? 'Hình có 2 mặt đáy là hai hình tròn bằng nhau → Hình trụ.'
          : 'Hình có bề mặt cong tròn đều mọi hướng → Hình cầu.',
        `Đáp án đúng là: ${ans}.`,
      ],
      visualAid: { type: 'solid_3d', shape: isCylinder ? 'cylinder' : 'sphere' },
    };
  }

  // Cube total surface area Stp = a * a * 6 or lateral area Sxq = a * a * 4
  const a = randInt(3, 9);
  const isTotal = variant === 1;
  const ans = a * a * (isTotal ? 6 : 4);
  return {
    id: makeId('g5_cylinder_sphere'),
    grade: 5,
    topicId: 'g5_cylinder_sphere',
    topicTitle: '5.9 Hình trụ, Hình cầu & Tổng hợp hình khối',
    prompt: isTotal
      ? `Tính diện tích toàn phần của hình lập phương có cạnh ${a} cm.`
      : `Tính diện tích xung quanh của hình lập phương có cạnh ${a} cm.`,
    inputKind: 'number',
    options: numOpts(ans, 12),
    correctAnswer: String(ans),
    acceptedAnswers: [String(ans)],
    unit: 'cm²',
    hint: isTotal
      ? 'Hình lập phương có 6 mặt vuông bằng nhau: Stp = cạnh × cạnh × 6.'
      : 'Diện tích xung quanh hình lập phương gồm 4 mặt bên: Sxq = cạnh × cạnh × 4.',
    steps: [
      `Diện tích 1 mặt hình lập phương: ${a} × ${a} = ${a * a} (cm²).`,
      isTotal
        ? `Diện tích toàn phần (6 mặt): ${a * a} × 6 = ${ans} (cm²).`
        : `Diện tích xung quanh (4 mặt): ${a * a} × 4 = ${ans} (cm²).`,
    ],
    visualAid: { type: 'box_3d', length: a, width: a, height: a, unit: 'cm' },
  };
}
