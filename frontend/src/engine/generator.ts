import type { Difficulty, GradeLevel, MathQuestion } from '../types/math';
import { getTopicById, getTopicsByGrade } from './curriculum';

// ==================== HELPERS ====================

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

function lcm(a: number, b: number): number {
  return Math.abs(a * b) / gcd(a, b);
}

export function formatVnDecimal(num: number, maxDecimals = 3): string {
  const rounded = Number(num.toFixed(maxDecimals));
  return String(rounded).replace('.', ',');
}

function formatFraction(num: number, den: number): string {
  const g = gcd(num, den);
  const rn = num / g;
  const rd = den / g;
  if (rd === 1) return String(rn);
  return `${rn}/${rd}`;
}

function numericDistractors(correct: number, spread = 5, allowZero = false): string[] {
  const set = new Set<number>([correct]);
  const offsets = shuffle([
    -1,
    1,
    -2,
    2,
    -3,
    3,
    -10,
    10,
    -spread,
    spread,
    Math.max(1, Math.round(spread / 2)),
    -Math.max(1, Math.round(spread / 2)),
  ]);
  for (const off of offsets) {
    if (set.size >= 4) break;
    const candidate = correct + off;
    if (candidate > 0 || (allowZero && candidate >= 0)) {
      set.add(candidate);
    }
  }
  let fallback = 1;
  while (set.size < 4) {
    if (correct + fallback > 0) set.add(correct + fallback);
    fallback += 1;
  }
  return shuffle(Array.from(set).map(String));
}

function decimalDistractors(correct: number, step = 0.5): string[] {
  const rounded = Number(correct.toFixed(2));
  const set = new Set<string>([formatVnDecimal(rounded)]);
  const offsets = shuffle([step, -step, step * 2, -step * 2, 1, -1, 0.1, -0.1, 10]);
  for (const off of offsets) {
    if (set.size >= 4) break;
    const cand = Number((rounded + off).toFixed(2));
    if (cand > 0) {
      set.add(formatVnDecimal(cand));
    }
  }
  let extra = 1;
  while (set.size < 4) {
    set.add(formatVnDecimal(Number((rounded + extra).toFixed(2))));
    extra += 1;
  }
  return shuffle(Array.from(set));
}

function fractionDistractors(num: number, den: number): string[] {
  const correctStr = formatFraction(num, den);
  const set = new Set<string>([correctStr]);
  const candidates: [number, number][] = [
    [num + 1, den],
    [Math.max(1, num - 1), den],
    [num, den + 1],
    [num + 1, den + 1],
    [num + 2, den],
    [num, Math.max(2, den - 1)],
  ];
  for (const [n, d] of shuffle(candidates)) {
    if (set.size >= 4) break;
    if (n > 0 && d > 0) {
      set.add(formatFraction(n, d));
    }
  }
  let k = 1;
  while (set.size < 4) {
    set.add(formatFraction(num + k, den + 2));
    k += 1;
  }
  return shuffle(Array.from(set));
}

function makeId(topicId: string): string {
  return `${topicId}_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
}

const KID_NAMES = ['An', 'Bình', 'Chi', 'Dũng', 'Hoa', 'Lan', 'Minh', 'Nam', 'Mai', 'Phúc'] as const;

function pickTwoNames(): [string, string] {
  const first = pick(KID_NAMES);
  let second = pick(KID_NAMES);
  while (second === first) second = pick(KID_NAMES);
  return [first, second];
}

// ==================== ANSWER CHECKER ====================

export function normalizeAnswer(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '')
    .replace(/,/g, '.')
    .replace(/%/g, '');
}

export function checkAnswer(question: MathQuestion, userInput: string): boolean {
  const normUser = normalizeAnswer(userInput);
  if (!normUser) return false;

  for (const acc of question.acceptedAnswers) {
    if (normalizeAnswer(acc) === normUser) return true;
  }

  // Also check equivalent fraction input like 2/4 == 1/2
  if (question.inputKind === 'fraction' && normUser.includes('/')) {
    const [un, ud] = normUser.split('/').map(Number);
    if (Number.isFinite(un) && Number.isFinite(ud) && ud !== 0) {
      const targetNorm = normalizeAnswer(question.correctAnswer);
      if (targetNorm.includes('/')) {
        const [tn, td] = targetNorm.split('/').map(Number);
        if (un * td === tn * ud) return true;
      } else {
        const tv = Number(targetNorm);
        if (Number.isFinite(tv) && Math.abs(un / ud - tv) < 1e-6) return true;
      }
    }
  }

  // Numeric equality check (e.g. "3.50" == "3.5")
  const userNum = Number(normUser);
  const targetNum = Number(normalizeAnswer(question.correctAnswer));
  if (Number.isFinite(userNum) && Number.isFinite(targetNum) && Math.abs(userNum - targetNum) < 1e-6) {
    return true;
  }

  return false;
}

// ==================== GRADE 1 GENERATORS ====================

function genG1Count(): MathQuestion {
  const items: { key: 'apple' | 'star' | 'balloon' | 'cookie'; label: string }[] = [
    { key: 'apple', label: 'quả táo' },
    { key: 'star', label: 'ngôi sao' },
    { key: 'balloon', label: 'quả bóng bay' },
    { key: 'cookie', label: 'chiếc bánh quy' },
  ];
  const item = pick(items);
  const variant = randInt(0, 1);

  if (variant === 0) {
    const count = randInt(5, 18);
    return {
      id: makeId('g1_count'),
      grade: 1,
      topicId: 'g1_count',
      topicTitle: 'Đếm số trong phạm vi 20',
      prompt: `Trong hình có tất cả bao nhiêu ${item.label}?`,
      inputKind: 'choice',
      options: numericDistractors(count, 3),
      correctAnswer: String(count),
      acceptedAnswers: [String(count)],
      unit: item.label,
      hint: 'Con hãy đếm từng hàng từ trái sang phải, mỗi hàng tối đa 5 hình để khỏi bị nhầm nhé!',
      steps: [
        `Đếm theo từng nhóm 5 hình rồi cộng phần còn lại.`,
        count > 10
          ? `Có 1 nhóm 10 và thêm ${count - 10} ${item.label}, nên tất cả có ${count} ${item.label}.`
          : `Đếm lần lượt từ 1 đến ${count}: có tất cả ${count} ${item.label}.`,
      ],
      visualAid: { type: 'counting', count, item: item.key },
    };
  }

  const a = randInt(3, 9);
  const b = randInt(2, 8);
  const total = a + b;
  return {
    id: makeId('g1_count'),
    grade: 1,
    topicId: 'g1_count',
    topicTitle: 'Đếm số trong phạm vi 20',
    prompt: `Nhóm thứ nhất có ${a} ${item.label}, nhóm thứ hai có ${b} ${item.label}. Hỏi cả hai nhóm có tất cả bao nhiêu ${item.label}?`,
    inputKind: 'choice',
    options: numericDistractors(total, 3),
    correctAnswer: String(total),
    acceptedAnswers: [String(total)],
    unit: item.label,
    hint: `Con lấy số ${item.label} ở nhóm 1 cộng với số ${item.label} ở nhóm 2 nhé!`,
    steps: [
      `Nhóm thứ nhất có ${a} ${item.label}, nhóm thứ hai có ${b} ${item.label}.`,
      `Ta thực hiện phép cộng: ${a} + ${b} = ${total}.`,
      `Đáp số: ${total} ${item.label}.`,
    ],
    visualAid: { type: 'counting', count: a, groupB: b, operator: '+', item: item.key },
  };
}

function genG1Compare(): MathQuestion {
  const variant = randInt(0, 1);
  let leftText: string;
  let rightText: string;
  let leftVal: number;
  let rightVal: number;

  if (variant === 0) {
    leftVal = randInt(5, 95);
    rightVal = randInt(0, 3) === 0 ? leftVal : randInt(5, 95);
    leftText = String(leftVal);
    rightText = String(rightVal);
  } else {
    const a = randInt(1, 9);
    const b = randInt(1, 9 - a + 5);
    leftVal = a + b;
    rightVal = randInt(0, 2) === 0 ? leftVal : Math.max(2, leftVal + randInt(-3, 3));
    leftText = `${a} + ${b}`;
    rightText = String(rightVal);
  }

  const symbol = leftVal > rightVal ? '>' : leftVal < rightVal ? '<' : '=';
  return {
    id: makeId('g1_compare'),
    grade: 1,
    topicId: 'g1_compare',
    topicTitle: 'So sánh số (>, <, =)',
    prompt: `Chọn dấu thích hợp điền vào ô trống: ${leftText}  ⬜  ${rightText}`,
    inputKind: 'compare',
    options: ['>', '<', '='],
    correctAnswer: symbol,
    acceptedAnswers: [symbol],
    hint: variant === 1
      ? `Trước tiên con hãy tính kết quả vế trái (${leftText}) rồi so sánh với ${rightText} nhé!`
      : 'So sánh chữ số hàng chục trước; nếu hàng chục bằng nhau thì so sánh hàng đơn vị.',
    steps: [
      ...(variant === 1 ? [`Tính vế trái: ${leftText} = ${leftVal}.`] : []),
      `So sánh ${leftVal} và ${rightVal}: ${leftVal} ${symbol} ${rightVal}.`,
      `Vậy dấu cần điền là "${symbol}".`,
    ],
    visualAid: { type: 'balance_scale', left: leftText, right: rightText },
  };
}

function genG1AddSub10(): MathQuestion {
  const isAdd = randInt(0, 1) === 0;
  if (isAdd) {
    const a = randInt(1, 8);
    const b = randInt(1, 10 - a);
    const ans = a + b;
    return {
      id: makeId('g1_add_sub_10'),
      grade: 1,
      topicId: 'g1_add_sub_10',
      topicTitle: 'Cộng, trừ trong phạm vi 10',
      prompt: `Tính: ${a} + ${b} = ?`,
      inputKind: 'choice',
      options: numericDistractors(ans, 2, true),
      correctAnswer: String(ans),
      acceptedAnswers: [String(ans)],
      hint: `Bắt đầu từ số ${a} trên tia số, con nhảy tiến thêm ${b} bước sang phải nhé!`,
      steps: [
        `Xuất phát từ số ${a} trên tia số.`,
        `Đếm thêm ${b} đơn vị: ${Array.from({ length: b }, (_, i) => a + i + 1).join(', ')}.`,
        `Vậy ${a} + ${b} = ${ans}.`,
      ],
      visualAid: { type: 'number_line', min: 0, max: 10, start: a, delta: b, hideTarget: true },
    };
  }

  const a = randInt(3, 10);
  const b = randInt(1, a - 1);
  const ans = a - b;
  return {
    id: makeId('g1_add_sub_10'),
    grade: 1,
    topicId: 'g1_add_sub_10',
    topicTitle: 'Cộng, trừ trong phạm vi 10',
    prompt: `Tính: ${a} − ${b} = ?`,
    inputKind: 'choice',
    options: numericDistractors(ans, 2, true),
    correctAnswer: String(ans),
    acceptedAnswers: [String(ans)],
    hint: `Bắt đầu từ số ${a} trên tia số, con lùi lại ${b} bước sang trái nhé!`,
    steps: [
      `Xuất phát từ số ${a} trên tia số.`,
      `Đếm lùi ${b} đơn vị: ${Array.from({ length: b }, (_, i) => a - i - 1).join(', ')}.`,
      `Vậy ${a} − ${b} = ${ans}.`,
    ],
    visualAid: { type: 'number_line', min: 0, max: 10, start: a, delta: -b, hideTarget: true },
  };
}

function genG1AddSub100(): MathQuestion {
  const isAdd = randInt(0, 1) === 0;
  if (isAdd) {
    // No carrying: tens sum <= 9, ones sum <= 9
    const t1 = randInt(1, 6);
    const t2 = randInt(1, 9 - t1);
    const o1 = randInt(0, 6);
    const o2 = randInt(0, 9 - o1);
    const a = t1 * 10 + o1;
    const b = t2 * 10 + o2;
    const ans = a + b;
    return {
      id: makeId('g1_add_sub_100'),
      grade: 1,
      topicId: 'g1_add_sub_100',
      topicTitle: 'Cộng, trừ không nhớ phạm vi 100',
      prompt: `Tính: ${a} + ${b} = ?`,
      inputKind: 'number',
      options: numericDistractors(ans, 10),
      correctAnswer: String(ans),
      acceptedAnswers: [String(ans)],
      hint: 'Cộng hàng đơn vị với hàng đơn vị, cộng hàng chục với hàng chục rồi ghép kết quả!',
      steps: [
        `Hàng đơn vị: ${o1} + ${o2} = ${o1 + o2}.`,
        `Hàng chục: ${t1} chục + ${t2} chục = ${t1 + t2} chục (${(t1 + t2) * 10}).`,
        `Ghép lại ta được: ${a} + ${b} = ${ans}.`,
      ],
      visualAid: { type: 'place_value', a, b, operator: '+' },
    };
  }

  // No borrowing: t1 >= t2, o1 >= o2
  const t1 = randInt(3, 9);
  const t2 = randInt(1, t1 - 1);
  const o1 = randInt(2, 9);
  const o2 = randInt(0, o1);
  const a = t1 * 10 + o1;
  const b = t2 * 10 + o2;
  const ans = a - b;
  return {
    id: makeId('g1_add_sub_100'),
    grade: 1,
    topicId: 'g1_add_sub_100',
    topicTitle: 'Cộng, trừ không nhớ phạm vi 100',
    prompt: `Tính: ${a} − ${b} = ?`,
    inputKind: 'number',
    options: numericDistractors(ans, 10),
    correctAnswer: String(ans),
    acceptedAnswers: [String(ans)],
    hint: 'Trừ hàng đơn vị trước, sau đó trừ hàng chục!',
    steps: [
      `Hàng đơn vị: ${o1} − ${o2} = ${o1 - o2}.`,
      `Hàng chục: ${t1} chục − ${t2} chục = ${t1 - t2} chục (${(t1 - t2) * 10}).`,
      `Vậy ${a} − ${b} = ${ans}.`,
    ],
    visualAid: { type: 'place_value', a, b, operator: '-' },
  };
}

function genG1ShapesClock(): MathQuestion {
  const isClock = randInt(0, 1) === 0;
  if (isClock) {
    const hour = randInt(1, 12);
    const wrongHours = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].filter((h) => h !== hour)).slice(0, 3);
    const options = shuffle([hour, ...wrongHours].map((h) => `${h} giờ`));
    return {
      id: makeId('g1_shapes_clock'),
      grade: 1,
      topicId: 'g1_shapes_clock',
      topicTitle: 'Hình phẳng & Xem giờ đúng',
      prompt: 'Quan sát chiếc đồng hồ bên dưới. Đồng hồ đang chỉ mấy giờ?',
      inputKind: 'choice',
      options,
      correctAnswer: `${hour} giờ`,
      acceptedAnswers: [`${hour} giờ`, `${hour}g`, `${hour}:00`, String(hour)],
      hint: 'Kim ngắn chỉ giờ, kim dài chỉ số 12 nghĩa là giờ đúng!',
      steps: [
        'Kim dài (kim phút) đang chỉ đúng số 12.',
        `Kim ngắn (kim giờ) đang chỉ đúng số ${hour}.`,
        `Vậy đồng hồ đang chỉ ${hour} giờ đúng.`,
      ],
      visualAid: { type: 'clock', hours: hour, minutes: 0 },
    };
  }

  const shapes: {
    key: 'triangle' | 'square' | 'rectangle' | 'circle';
    name: string;
    hint: string;
    explain: string;
    color: string;
  }[] = [
    {
      key: 'triangle',
      name: 'Hình tam giác',
      hint: 'Hãy đếm xem hình có mấy cạnh và mấy đỉnh nhọn nhé!',
      explain: 'Hình có 3 cạnh và 3 đỉnh là hình tam giác.',
      color: '#F97316',
    },
    {
      key: 'square',
      name: 'Hình vuông',
      hint: 'Hình có 4 cạnh bằng nhau và 4 góc vuông.',
      explain: 'Hình có 4 cạnh dài bằng nhau và 4 góc vuông là hình vuông.',
      color: '#0D9488',
    },
    {
      key: 'rectangle',
      name: 'Hình chữ nhật',
      hint: 'Hình có 2 cạnh dài bằng nhau và 2 cạnh ngắn bằng nhau.',
      explain: 'Hình có 4 góc vuông, 2 cạnh dài và 2 cạnh ngắn là hình chữ nhật.',
      color: '#0284C7',
    },
    {
      key: 'circle',
      name: 'Hình tròn',
      hint: 'Hình cong khép kín, không có góc nhọn nào giống mặt đồng hồ hoặc bánh xe.',
      explain: 'Hình tròn được bao quanh bởi đường cong tròn đều và không có cạnh thẳng.',
      color: '#EAB308',
    },
  ];
  const target = pick(shapes);
  return {
    id: makeId('g1_shapes_clock'),
    grade: 1,
    topicId: 'g1_shapes_clock',
    topicTitle: 'Hình phẳng & Xem giờ đúng',
    prompt: 'Hình vẽ dưới đây là hình gì?',
    inputKind: 'choice',
    options: shuffle(shapes.map((s) => s.name)),
    correctAnswer: target.name,
    acceptedAnswers: [target.name],
    hint: target.hint,
    steps: [target.explain, `Đáp án đúng là: ${target.name}.`],
    visualAid: { type: 'shape_basic', shape: target.key, color: target.color },
  };
}

// ==================== GRADE 2 GENERATORS ====================

function genG2AddSubCarry(): MathQuestion {
  const isAdd = randInt(0, 1) === 0;
  if (isAdd) {
    const o1 = randInt(4, 9);
    const o2 = randInt(10 - o1, 9); // guaranteed carry
    const t1 = randInt(1, 5);
    const t2 = randInt(1, 8 - t1);
    const a = t1 * 10 + o1;
    const b = t2 * 10 + o2;
    const ans = a + b;
    const onesSum = o1 + o2;
    return {
      id: makeId('g2_add_sub_carry'),
      grade: 2,
      topicId: 'g2_add_sub_carry',
      topicTitle: 'Cộng, trừ có nhớ phạm vi 100',
      prompt: `Đặt tính rồi tính: ${a} + ${b} = ?`,
      inputKind: 'number',
      options: numericDistractors(ans, 10),
      correctAnswer: String(ans),
      acceptedAnswers: [String(ans)],
      hint: `Cộng hàng đơn vị ${o1} + ${o2} = ${onesSum}, viết ${onesSum % 10} nhớ 1 sang hàng chục!`,
      steps: [
        `Hàng đơn vị: ${o1} + ${o2} = ${onesSum}, viết ${onesSum % 10} nhớ 1.`,
        `Hàng chục: ${t1} + ${t2} = ${t1 + t2}, thêm 1 (nhớ) bằng ${t1 + t2 + 1}.`,
        `Vậy ${a} + ${b} = ${ans}.`,
      ],
      visualAid: { type: 'place_value', a, b, operator: '+' },
    };
  }

  // Guaranteed borrow
  const o1 = randInt(0, 6);
  const o2 = randInt(o1 + 1, 9);
  const t1 = randInt(4, 9);
  const t2 = randInt(1, t1 - 2);
  const a = t1 * 10 + o1;
  const b = t2 * 10 + o2;
  const ans = a - b;
  return {
    id: makeId('g2_add_sub_carry'),
    grade: 2,
    topicId: 'g2_add_sub_carry',
    topicTitle: 'Cộng, trừ có nhớ phạm vi 100',
    prompt: `Đặt tính rồi tính: ${a} − ${b} = ?`,
    inputKind: 'number',
    options: numericDistractors(ans, 10),
    correctAnswer: String(ans),
    acceptedAnswers: [String(ans)],
    hint: `${o1} không trừ được ${o2}, con mượn 1 chục thành ${10 + o1} − ${o2}, rồi nhớ trừ trả 1 ở hàng chục!`,
    steps: [
      `Hàng đơn vị: ${o1} không trừ được ${o2}, lấy ${10 + o1} − ${o2} = ${10 + o1 - o2}, viết ${10 + o1 - o2} nhớ 1.`,
      `Hàng chục: ${t2} thêm 1 bằng ${t2 + 1}; lấy ${t1} − ${t2 + 1} = ${t1 - t2 - 1}.`,
      `Vậy ${a} − ${b} = ${ans}.`,
    ],
    visualAid: { type: 'place_value', a, b, operator: '-' },
  };
}

function genG2AddSub1000(): MathQuestion {
  const variant = randInt(0, 2);
  if (variant === 0) {
    // x + a = b
    const a = randInt(15, 48);
    const x = randInt(12, 49);
    const b = x + a;
    return {
      id: makeId('g2_add_sub_1000'),
      grade: 2,
      topicId: 'g2_add_sub_1000',
      topicTitle: 'Cộng trừ phạm vi 1000 & Tìm x',
      prompt: `Tìm x biết: x + ${a} = ${b}`,
      inputKind: 'number',
      options: numericDistractors(x, 8),
      correctAnswer: String(x),
      acceptedAnswers: [String(x)],
      hint: 'Muốn tìm một số hạng chưa biết, ta lấy tổng trừ đi số hạng kia.',
      steps: [
        `x là số hạng chưa biết trong phép cộng.`,
        `x = ${b} − ${a}`,
        `x = ${x}. (Kiểm tra lại: ${x} + ${a} = ${b} ✓)`,
      ],
    };
  }
  if (variant === 1) {
    // x - a = b
    const a = randInt(14, 45);
    const b = randInt(18, 52);
    const x = a + b;
    return {
      id: makeId('g2_add_sub_1000'),
      grade: 2,
      topicId: 'g2_add_sub_1000',
      topicTitle: 'Cộng trừ phạm vi 1000 & Tìm x',
      prompt: `Tìm x biết: x − ${a} = ${b}`,
      inputKind: 'number',
      options: numericDistractors(x, 8),
      correctAnswer: String(x),
      acceptedAnswers: [String(x)],
      hint: 'Muốn tìm số bị trừ, ta lấy hiệu cộng với số trừ.',
      steps: [
        `x là số bị trừ trong phép trừ.`,
        `x = ${b} + ${a}`,
        `x = ${x}. (Kiểm tra lại: ${x} − ${a} = ${b} ✓)`,
      ],
    };
  }

  // 3-digit add/sub
  const isAdd = randInt(0, 1) === 0;
  if (isAdd) {
    const a = randInt(120, 540);
    const b = randInt(110, 420);
    const ans = a + b;
    return {
      id: makeId('g2_add_sub_1000'),
      grade: 2,
      topicId: 'g2_add_sub_1000',
      topicTitle: 'Cộng trừ phạm vi 1000 & Tìm x',
      prompt: `Tính: ${a} + ${b} = ?`,
      inputKind: 'number',
      options: numericDistractors(ans, 20),
      correctAnswer: String(ans),
      acceptedAnswers: [String(ans)],
      hint: 'Đặt tính thẳng cột hàng trăm, hàng chục, hàng đơn vị rồi cộng từ phải sang trái.',
      steps: [
        `Cộng hàng đơn vị: ${a % 10} + ${b % 10} = ${(a % 10) + (b % 10)}.`,
        `Cộng lần lượt hàng chục và hàng trăm (nhớ nếu tổng ≥ 10).`,
        `Kết quả: ${a} + ${b} = ${ans}.`,
      ],
    };
  }
  const a = randInt(450, 950);
  const b = randInt(120, a - 110);
  const ans = a - b;
  return {
    id: makeId('g2_add_sub_1000'),
    grade: 2,
    topicId: 'g2_add_sub_1000',
    topicTitle: 'Cộng trừ phạm vi 1000 & Tìm x',
    prompt: `Tính: ${a} − ${b} = ?`,
    inputKind: 'number',
    options: numericDistractors(ans, 20),
    correctAnswer: String(ans),
    acceptedAnswers: [String(ans)],
    hint: 'Đặt tính thẳng cột rồi trừ lần lượt từ hàng đơn vị sang hàng chục, hàng trăm.',
    steps: [
      `Thực hiện trừ từ phải sang trái (mượn 1 nếu chữ số bị trừ nhỏ hơn chữ số trừ).`,
      `Kết quả: ${a} − ${b} = ${ans}.`,
      `Thử lại: ${ans} + ${b} = ${a} ✓`,
    ],
  };
}

function genG2MulDiv25(): MathQuestion {
  const base = pick([2, 5]);
  const factor = randInt(2, 9);
  const product = base * factor;
  const isMul = randInt(0, 1) === 0;

  if (isMul) {
    return {
      id: makeId('g2_mul_div_2_5'),
      grade: 2,
      topicId: 'g2_mul_div_2_5',
      topicTitle: 'Bảng nhân, chia 2 và 5',
      prompt: `Tính nhẩm: ${base} × ${factor} = ?`,
      inputKind: 'choice',
      options: numericDistractors(product, base),
      correctAnswer: String(product),
      acceptedAnswers: [String(product)],
      hint: `${base} × ${factor} nghĩa là ${factor} hàng, mỗi hàng có ${base} chấm tròn!`,
      steps: [
        `Nhẩm bảng nhân ${base}: ${base} được lấy ${factor} lần.`,
        `${Array(factor).fill(base).join(' + ')} = ${product}.`,
        `Vậy ${base} × ${factor} = ${product}.`,
      ],
      visualAid: { type: 'dot_array', rows: factor, cols: base, highlightGroups: true },
    };
  }

  return {
    id: makeId('g2_mul_div_2_5'),
    grade: 2,
    topicId: 'g2_mul_div_2_5',
    topicTitle: 'Bảng nhân, chia 2 và 5',
    prompt: `Tính nhẩm: ${product} : ${base} = ?`,
    inputKind: 'choice',
    options: numericDistractors(factor, 2),
    correctAnswer: String(factor),
    acceptedAnswers: [String(factor)],
    hint: `Con hãy nghĩ ngược lại từ bảng nhân ${base}: ${base} nhân mấy thì bằng ${product}?`,
    steps: [
      `Chia ${product} chấm tròn thành các nhóm, mỗi nhóm có ${base} chấm tròn.`,
      `Vì ${base} × ${factor} = ${product} nên ${product} : ${base} = ${factor}.`,
    ],
    visualAid: { type: 'dot_array', rows: factor, cols: base, highlightGroups: true },
  };
}

function genG2UnitsTime(): MathQuestion {
  const isClock = randInt(0, 1) === 0;
  if (isClock) {
    const hour = randInt(1, 11);
    const minutes = pick([15, 30]);
    const label = minutes === 30 ? `${hour} giờ 30 phút` : `${hour} giờ 15 phút`;
    const otherMin = minutes === 30 ? 15 : 30;
    const wrong1 = `${hour} giờ ${otherMin} phút`;
    const wrong2 = `${hour + 1} giờ ${minutes} phút`;
    const wrong3 = `${hour} giờ đúng`;
    return {
      id: makeId('g2_units_time'),
      grade: 2,
      topicId: 'g2_units_time',
      topicTitle: 'Xem đồng hồ & Đơn vị đo',
      prompt: 'Đồng hồ bên dưới đang chỉ mấy giờ?',
      inputKind: 'choice',
      options: shuffle([label, wrong1, wrong2, wrong3]),
      correctAnswer: label,
      acceptedAnswers: [label, `${hour}:${minutes}`, `${hour} giờ rưỡi`].filter(
        (x) => minutes === 30 || !x.includes('rưỡi'),
      ),
      hint: 'Kim dài chỉ số 3 là 15 phút, chỉ số 6 là 30 phút (giờ rưỡi)!',
      steps: [
        `Kim ngắn đã đi qua số ${hour} một chút → ${hour} giờ.`,
        minutes === 15
          ? 'Kim dài chỉ đúng số 3 → 15 phút.'
          : 'Kim dài chỉ đúng số 6 → 30 phút (còn gọi là giờ rưỡi).',
        `Vậy đồng hồ chỉ ${label}.`,
      ],
      visualAid: { type: 'clock', hours: hour, minutes },
    };
  }

  const conversions = [
    { from: 'dm', to: 'cm', factor: 10, val: randInt(2, 9) },
    { from: 'm', to: 'dm', factor: 10, val: randInt(2, 9) },
    { from: 'm', to: 'cm', factor: 100, val: randInt(2, 8) },
    { from: 'km', to: 'm', factor: 1000, val: randInt(1, 5) },
  ];
  const conv = pick(conversions);
  const ans = conv.val * conv.factor;
  return {
    id: makeId('g2_units_time'),
    grade: 2,
    topicId: 'g2_units_time',
    topicTitle: 'Xem đồng hồ & Đơn vị đo',
    prompt: `Đổi đơn vị đo: ${conv.val} ${conv.from} = ? ${conv.to}`,
    inputKind: 'number',
    options: numericDistractors(ans, conv.factor),
    correctAnswer: String(ans),
    acceptedAnswers: [String(ans)],
    unit: conv.to,
    hint: `Nhớ quy tắc: 1 ${conv.from} = ${conv.factor} ${conv.to}.`,
    steps: [
      `Ta có: 1 ${conv.from} = ${conv.factor} ${conv.to}.`,
      `Vậy ${conv.val} ${conv.from} = ${conv.val} × ${conv.factor} = ${ans} ${conv.to}.`,
    ],
  };
}

function genG2WordProblems(): MathQuestion {
  const [n1, n2] = pickTwoNames();
  const isMore = randInt(0, 1) === 0;
  const item = pick(['viên bi', 'quyển vở', 'bông hoa', 'chiếc kẹo']);

  if (isMore) {
    const base = randInt(14, 38);
    const diff = randInt(5, 19);
    const ans = base + diff;
    return {
      id: makeId('g2_word_problems'),
      grade: 2,
      topicId: 'g2_word_problems',
      topicTitle: 'Giải toán có lời văn (Nhiều hơn, ít hơn)',
      prompt: `${n1} có ${base} ${item}. ${n2} có nhiều hơn ${n1} ${diff} ${item}. Hỏi ${n2} có bao nhiêu ${item}?`,
      inputKind: 'number',
      options: numericDistractors(ans, 5),
      correctAnswer: String(ans),
      acceptedAnswers: [String(ans)],
      unit: item,
      hint: 'Từ khóa "nhiều hơn" cho biết ta dùng phép tính cộng!',
      steps: [
        `Số ${item} của ${n1}: ${base} ${item}.`,
        `${n2} có nhiều hơn ${n1} là ${diff} ${item}, nên ta làm phép cộng.`,
        `Số ${item} của ${n2} là: ${base} + ${diff} = ${ans} (${item}).`,
      ],
      visualAid: {
        type: 'bar_model',
        bars: [
          { label: n1, valueText: `${base}`, ratio: base / ans, color: '#0D9488' },
          { label: n2, valueText: `? (nhiều hơn ${diff})`, ratio: 1, color: '#F97316' },
        ],
      },
    };
  }

  const base = randInt(28, 65);
  const diff = randInt(6, 18);
  const ans = base - diff;
  return {
    id: makeId('g2_word_problems'),
    grade: 2,
    topicId: 'g2_word_problems',
    topicTitle: 'Giải toán có lời văn (Nhiều hơn, ít hơn)',
    prompt: `${n1} gấp được ${base} ${item}. ${n2} gấp được ít hơn ${n1} ${diff} ${item}. Hỏi ${n2} gấp được bao nhiêu ${item}?`,
    inputKind: 'number',
    options: numericDistractors(ans, 5),
    correctAnswer: String(ans),
    acceptedAnswers: [String(ans)],
    unit: item,
    hint: 'Từ khóa "ít hơn" cho biết ta lấy số lớn trừ đi phần ít hơn!',
    steps: [
      `Số ${item} của ${n1}: ${base} ${item}.`,
      `${n2} có ít hơn ${n1} là ${diff} ${item}, nên ta làm phép trừ.`,
      `Số ${item} của ${n2} là: ${base} − ${diff} = ${ans} (${item}).`,
    ],
    visualAid: {
      type: 'bar_model',
      bars: [
        { label: n1, valueText: `${base}`, ratio: 1, color: '#0D9488' },
        { label: n2, valueText: `? (ít hơn ${diff})`, ratio: ans / base, color: '#F59E0B' },
      ],
    },
  };
}

// ==================== GRADE 3 GENERATORS ====================

function genG3MulDivTable(): MathQuestion {
  const a = randInt(3, 9);
  const b = randInt(2, 9);
  const prod = a * b;
  const isMul = randInt(0, 1) === 0;

  if (isMul) {
    return {
      id: makeId('g3_mul_div_table'),
      grade: 3,
      topicId: 'g3_mul_div_table',
      topicTitle: 'Bảng nhân, chia từ 3 đến 9',
      prompt: `Tính nhẩm: ${a} × ${b} = ?`,
      inputKind: 'number',
      options: numericDistractors(prod, a),
      correctAnswer: String(prod),
      acceptedAnswers: [String(prod)],
      hint: `Nhẩm lại bảng nhân ${a}: ${a} × ${b - 1} = ${a * (b - 1)}, cộng thêm ${a} nữa nhé!`,
      steps: [
        `Theo bảng nhân ${a}: ${a} × ${b} = ${prod}.`,
        a <= 7 && b <= 7 ? `Minh họa: ${a} hàng × ${b} cột = ${prod} chấm tròn.` : `Kiểm tra: ${a} × ${b - 1} + ${a} = ${a * (b - 1)} + ${a} = ${prod}.`,
      ],
      visualAid: a <= 8 && b <= 8 ? { type: 'dot_array', rows: a, cols: b } : undefined,
    };
  }

  return {
    id: makeId('g3_mul_div_table'),
    grade: 3,
    topicId: 'g3_mul_div_table',
    topicTitle: 'Bảng nhân, chia từ 3 đến 9',
    prompt: `Tính nhẩm: ${prod} : ${a} = ?`,
    inputKind: 'number',
    options: numericDistractors(b, 2),
    correctAnswer: String(b),
    acceptedAnswers: [String(b)],
    hint: `Dựa vào bảng nhân ${a}: ${a} nhân số nào thì được ${prod}?`,
    steps: [
      `Ta biết trong bảng nhân ${a}: ${a} × ${b} = ${prod}.`,
      `Suy ra: ${prod} : ${a} = ${b}.`,
    ],
  };
}

function genG3MulDivMulti(): MathQuestion {
  const variant = randInt(0, 2);
  if (variant === 0) {
    const a = randInt(23, 245);
    const b = randInt(2, 6);
    const ans = a * b;
    return {
      id: makeId('g3_mul_div_multi'),
      grade: 3,
      topicId: 'g3_mul_div_multi',
      topicTitle: 'Nhân, chia số có 2–3 chữ số',
      prompt: `Tính: ${a} × ${b} = ?`,
      inputKind: 'number',
      options: numericDistractors(ans, 15),
      correctAnswer: String(ans),
      acceptedAnswers: [String(ans)],
      hint: `Nhân lần lượt từng chữ số của ${a} với ${b} từ phải sang trái (nhớ nếu ≥ 10).`,
      steps: [
        `Tách ${a} = ${Math.floor(a / 100) * 100 > 0 ? `${Math.floor(a / 100) * 100} + ` : ''}${Math.floor((a % 100) / 10) * 10} + ${a % 10}.`,
        `Nhân từng phần với ${b} rồi cộng lại:`,
        `${a} × ${b} = ${ans}.`,
      ],
    };
  }
  if (variant === 1) {
    const divisor = randInt(2, 8);
    const quotient = randInt(12, 85);
    const dividend = divisor * quotient;
    return {
      id: makeId('g3_mul_div_multi'),
      grade: 3,
      topicId: 'g3_mul_div_multi',
      topicTitle: 'Nhân, chia số có 2–3 chữ số',
      prompt: `Tính: ${dividend} : ${divisor} = ?`,
      inputKind: 'number',
      options: numericDistractors(quotient, 6),
      correctAnswer: String(quotient),
      acceptedAnswers: [String(quotient)],
      hint: `Chia lần lượt từng chữ số của ${dividend} cho ${divisor} từ trái sang phải.`,
      steps: [
        `Đặt phép chia ${dividend} cho ${divisor} từ hàng cao nhất xuống hàng đơn vị.`,
        `Thương tìm được là ${quotient} (dư 0).`,
        `Thử lại: ${quotient} × ${divisor} = ${dividend} ✓`,
      ],
    };
  }

  // Division with remainder -> ask for remainder
  const divisor = randInt(3, 8);
  const quotient = randInt(5, 18);
  const remainder = randInt(1, divisor - 1);
  const dividend = divisor * quotient + remainder;
  return {
    id: makeId('g3_mul_div_multi'),
    grade: 3,
    topicId: 'g3_mul_div_multi',
    topicTitle: 'Nhân, chia số có 2–3 chữ số',
    prompt: `Tìm số dư trong phép chia: ${dividend} : ${divisor}`,
    inputKind: 'choice',
    options: numericDistractors(remainder, 2, true),
    correctAnswer: String(remainder),
    acceptedAnswers: [String(remainder)],
    hint: `Lưu ý quan trọng: Số dư bao giờ cũng bé hơn số chia (${divisor})!`,
    steps: [
      `Thực hiện chia: ${divisor} × ${quotient} = ${divisor * quotient}.`,
      `Lấy ${dividend} − ${divisor * quotient} = ${remainder}.`,
      `Vậy ${dividend} : ${divisor} = ${quotient} (dư ${remainder}). Số dư là ${remainder}.`,
    ],
  };
}

function genG3Expressions(): MathQuestion {
  const variant = randInt(0, 1);
  if (variant === 0) {
    const a = randInt(15, 65);
    const b = randInt(4, 12);
    const c = randInt(2, 7);
    const mul = b * c;
    const isPlus = randInt(0, 1) === 0 || a < mul;
    const ans = isPlus ? a + mul : a - mul;
    const op = isPlus ? '+' : '−';
    return {
      id: makeId('g3_expressions'),
      grade: 3,
      topicId: 'g3_expressions',
      topicTitle: 'Tính giá trị biểu thức',
      prompt: `Tính giá trị biểu thức: ${a} ${op} ${b} × ${c}`,
      inputKind: 'number',
      options: numericDistractors(ans, 10),
      correctAnswer: String(ans),
      acceptedAnswers: [String(ans)],
      hint: 'Quy tắc vàng: Nhân chia trước, cộng trừ sau!',
      steps: [
        `Thực hiện phép nhân trước: ${b} × ${c} = ${mul}.`,
        `Tiếp theo thực hiện phép ${isPlus ? 'cộng' : 'trừ'}: ${a} ${op} ${mul} = ${ans}.`,
        `Giá trị biểu thức là ${ans}.`,
      ],
    };
  }

  const a = randInt(12, 35);
  const b = randInt(8, 25);
  const c = randInt(2, 6);
  const sum = a + b;
  const ans = sum * c;
  return {
    id: makeId('g3_expressions'),
    grade: 3,
    topicId: 'g3_expressions',
    topicTitle: 'Tính giá trị biểu thức',
    prompt: `Tính giá trị biểu thức: (${a} + ${b}) × ${c}`,
    inputKind: 'number',
    options: numericDistractors(ans, 15),
    correctAnswer: String(ans),
    acceptedAnswers: [String(ans)],
    hint: 'Khi biểu thức có dấu ngoặc ( ), ta luôn tính trong ngoặc trước!',
    steps: [
      `Tính trong ngoặc trước: ${a} + ${b} = ${sum}.`,
      `Nhân kết quả với ${c}: ${sum} × ${c} = ${ans}.`,
      `Giá trị biểu thức là ${ans}.`,
    ],
  };
}

function genG3Geometry(): MathQuestion {
  const variant = randInt(0, 3);
  if (variant === 0) {
    // Square perimeter
    const a = randInt(4, 15);
    const p = a * 4;
    return {
      id: makeId('g3_geometry'),
      grade: 3,
      topicId: 'g3_geometry',
      topicTitle: 'Chu vi & Diện tích hình vuông, HCN',
      prompt: `Tính chu vi hình vuông có cạnh dài ${a} cm.`,
      inputKind: 'number',
      options: numericDistractors(p, 4),
      correctAnswer: String(p),
      acceptedAnswers: [String(p)],
      unit: 'cm',
      hint: 'Chu vi hình vuông = độ dài 1 cạnh × 4.',
      steps: [
        `Áp dụng công thức chu vi hình vuông: P = a × 4.`,
        `Thay số: P = ${a} × 4 = ${p} (cm).`,
      ],
      visualAid: { type: 'geometry', shape: 'square', labels: { side: `${a} cm` } },
    };
  }
  if (variant === 1) {
    // Square area
    const a = randInt(3, 12);
    const s = a * a;
    return {
      id: makeId('g3_geometry'),
      grade: 3,
      topicId: 'g3_geometry',
      topicTitle: 'Chu vi & Diện tích hình vuông, HCN',
      prompt: `Tính diện tích hình vuông có cạnh dài ${a} cm.`,
      inputKind: 'number',
      options: numericDistractors(s, 8),
      correctAnswer: String(s),
      acceptedAnswers: [String(s)],
      unit: 'cm²',
      hint: 'Diện tích hình vuông = độ dài 1 cạnh × chính nó.',
      steps: [
        `Áp dụng công thức diện tích hình vuông: S = a × a.`,
        `Thay số: S = ${a} × ${a} = ${s} (cm²).`,
      ],
      visualAid: { type: 'geometry', shape: 'square', labels: { side: `${a} cm` } },
    };
  }
  if (variant === 2) {
    // Rectangle perimeter
    const w = randInt(4, 12);
    const l = w + randInt(3, 10);
    const p = (l + w) * 2;
    return {
      id: makeId('g3_geometry'),
      grade: 3,
      topicId: 'g3_geometry',
      topicTitle: 'Chu vi & Diện tích hình vuông, HCN',
      prompt: `Tính chu vi hình chữ nhật có chiều dài ${l} cm và chiều rộng ${w} cm.`,
      inputKind: 'number',
      options: numericDistractors(p, 6),
      correctAnswer: String(p),
      acceptedAnswers: [String(p)],
      unit: 'cm',
      hint: 'Chu vi hình chữ nhật = (chiều dài + chiều rộng) × 2 (cùng đơn vị đo).',
      steps: [
        `Tổng chiều dài và chiều rộng: ${l} + ${w} = ${l + w} (cm).`,
        `Chu vi hình chữ nhật: ${l + w} × 2 = ${p} (cm).`,
      ],
      visualAid: {
        type: 'geometry',
        shape: 'rectangle',
        labels: { length: `${l} cm`, width: `${w} cm` },
      },
    };
  }

  // Rectangle area
  const w = randInt(3, 9);
  const l = w + randInt(3, 9);
  const s = l * w;
  return {
    id: makeId('g3_geometry'),
    grade: 3,
    topicId: 'g3_geometry',
    topicTitle: 'Chu vi & Diện tích hình vuông, HCN',
    prompt: `Tính diện tích hình chữ nhật có chiều dài ${l} cm và chiều rộng ${w} cm.`,
    inputKind: 'number',
    options: numericDistractors(s, 8),
    correctAnswer: String(s),
    acceptedAnswers: [String(s)],
    unit: 'cm²',
    hint: 'Diện tích hình chữ nhật = chiều dài × chiều rộng.',
    steps: [
      `Áp dụng công thức: S = a × b.`,
      `Diện tích hình chữ nhật: ${l} × ${w} = ${s} (cm²).`,
    ],
    visualAid: {
      type: 'geometry',
      shape: 'rectangle',
      labels: { length: `${l} cm`, width: `${w} cm` },
    },
  };
}

function genG3WordProblems(): MathQuestion {
  const variant = randInt(0, 1);
  if (variant === 0) {
    // Rút về đơn vị
    const unitVal = randInt(4, 12);
    const boxes1 = randInt(3, 6);
    let boxes2 = randInt(4, 9);
    while (boxes2 === boxes1) boxes2 = randInt(4, 9);
    const total1 = unitVal * boxes1;
    const ans = unitVal * boxes2;
    const obj = pick([
      { box: 'hộp', item: 'cây bút chì' },
      { box: 'túi', item: 'quả cam' },
      { box: 'thùng', item: 'quyển truyện' },
    ]);
    return {
      id: makeId('g3_word_problems'),
      grade: 3,
      topicId: 'g3_word_problems',
      topicTitle: 'Gấp, giảm nhiều lần & Rút về đơn vị',
      prompt: `Có ${total1} ${obj.item} xếp đều vào ${boxes1} ${obj.box}. Hỏi ${boxes2} ${obj.box} như thế có bao nhiêu ${obj.item}?`,
      inputKind: 'number',
      options: numericDistractors(ans, unitVal),
      correctAnswer: String(ans),
      acceptedAnswers: [String(ans)],
      unit: obj.item,
      hint: `Bước 1 (rút về đơn vị): Tìm số ${obj.item} trong 1 ${obj.box} trước nhé!`,
      steps: [
        `Số ${obj.item} trong mỗi ${obj.box} là: ${total1} : ${boxes1} = ${unitVal} (${obj.item}).`,
        `Số ${obj.item} trong ${boxes2} ${obj.box} là: ${unitVal} × ${boxes2} = ${ans} (${obj.item}).`,
      ],
      visualAid: {
        type: 'bar_model',
        bars: [
          { label: `${boxes1} ${obj.box}`, valueText: `${total1}`, ratio: boxes1 / Math.max(boxes1, boxes2), color: '#0284C7' },
          { label: `${boxes2} ${obj.box}`, valueText: `?`, ratio: boxes2 / Math.max(boxes1, boxes2), color: '#F97316' },
        ],
      },
    };
  }

  // Gấp lên nhiều lần
  const [n1, n2] = pickTwoNames();
  const base = randInt(6, 15);
  const mult = randInt(3, 6);
  const ans = base * mult;
  return {
    id: makeId('g3_word_problems'),
    grade: 3,
    topicId: 'g3_word_problems',
    topicTitle: 'Gấp, giảm nhiều lần & Rút về đơn vị',
    prompt: `${n1} hái được ${base} bông hoa. Số hoa ${n2} hái được gấp ${mult} lần số hoa của ${n1}. Hỏi ${n2} hái được bao nhiêu bông hoa?`,
    inputKind: 'number',
    options: numericDistractors(ans, base),
    correctAnswer: String(ans),
    acceptedAnswers: [String(ans)],
    unit: 'bông hoa',
    hint: `Muốn gấp một số lên ${mult} lần, ta lấy số đó nhân với ${mult}.`,
    steps: [
      `${n1} có ${base} bông hoa.`,
      `${n2} có số hoa gấp ${mult} lần ${n1}: ${base} × ${mult} = ${ans} (bông hoa).`,
    ],
    visualAid: {
      type: 'bar_model',
      bars: [
        { label: n1, valueText: `${base}`, ratio: 1 / mult, color: '#0D9488' },
        { label: n2, valueText: `? (gấp ${mult} lần)`, ratio: 1, color: '#F59E0B' },
      ],
    },
  };
}

// ==================== GRADE 4 GENERATORS ====================

function genG4LargeOps(): MathQuestion {
  const variant = randInt(0, 1);
  if (variant === 0) {
    // Tính thuận tiện: 25 * k * 4 or 125 * k * 8 or 2 * k * 50
    const pairs: [number, number, number][] = [
      [25, 4, 100],
      [2, 50, 100],
      [20, 5, 100],
      [125, 8, 1000],
    ];
    const [p1, p2, prod] = pick(pairs);
    const k = randInt(3, 19);
    const ans = prod * k;
    return {
      id: makeId('g4_large_ops'),
      grade: 4,
      topicId: 'g4_large_ops',
      topicTitle: 'Số tự nhiên lớn & Tính thuận tiện',
      prompt: `Tính bằng cách thuận tiện nhất: ${p1} × ${k} × ${p2} = ?`,
      inputKind: 'number',
      options: numericDistractors(ans, prod),
      correctAnswer: String(ans),
      acceptedAnswers: [String(ans)],
      hint: `Áp dụng tính chất giao hoán và kết hợp: ghép ${p1} với ${p2} thành số tròn trăm/nghìn trước!`,
      steps: [
        `Ghép hai thừa số tạo thành số tròn: (${p1} × ${p2}) × ${k}.`,
        `Ta có: ${p1} × ${p2} = ${prod}.`,
        `Nhẩm nhanh: ${prod} × ${k} = ${ans}.`,
      ],
    };
  }

  // Distributive property: a * b + a * c where b + c = 10 or 100
  const a = randInt(12, 68);
  const b = randInt(15, 75);
  const c = 100 - b;
  const ans = a * 100;
  return {
    id: makeId('g4_large_ops'),
    grade: 4,
    topicId: 'g4_large_ops',
    topicTitle: 'Số tự nhiên lớn & Tính thuận tiện',
    prompt: `Tính nhanh: ${a} × ${b} + ${a} × ${c} = ?`,
    inputKind: 'number',
    options: numericDistractors(ans, 100),
    correctAnswer: String(ans),
    acceptedAnswers: [String(ans)],
    hint: `Cả hai tích đều có chung thừa số ${a}. Hãy đặt ${a} ra ngoài dấu ngoặc nhé!`,
    steps: [
      `Áp dụng tính chất nhân một số với một tổng: ${a} × (${b} + ${c}).`,
      `Tính trong ngoặc: ${b} + ${c} = 100.`,
      `Nhẩm kết quả: ${a} × 100 = ${ans}.`,
    ],
  };
}

function genG4Average(): MathQuestion {
  const count = pick([3, 4]);
  const avg = randInt(12, 45);
  const nums: number[] = [];
  let sum = 0;
  for (let i = 0; i < count - 1; i++) {
    const val = Math.max(4, avg + randInt(-10, 10));
    nums.push(val);
    sum += val;
  }
  const last = avg * count - sum;
  if (last <= 0) {
    // Clean fallback
    const clean = count === 3 ? [avg - 4, avg, avg + 4] : [avg - 6, avg - 2, avg + 2, avg + 6];
    const total = avg * count;
    return {
      id: makeId('g4_average'),
      grade: 4,
      topicId: 'g4_average',
      topicTitle: 'Tìm số trung bình cộng',
      prompt: `Tìm số trung bình cộng của các số sau: ${clean.join('; ')}.`,
      inputKind: 'number',
      options: numericDistractors(avg, 4),
      correctAnswer: String(avg),
      acceptedAnswers: [String(avg)],
      hint: `Muốn tìm trung bình cộng, ta tính tổng của ${count} số rồi chia cho ${count}.`,
      steps: [
        `Tính tổng các số: ${clean.join(' + ')} = ${total}.`,
        `Chia tổng cho số các số hạng (${count}): ${total} : ${count} = ${avg}.`,
      ],
    };
  }
  nums.push(last);
  const total = avg * count;
  return {
    id: makeId('g4_average'),
    grade: 4,
    topicId: 'g4_average',
    topicTitle: 'Tìm số trung bình cộng',
    prompt: `Tìm số trung bình cộng của các số: ${nums.join('; ')}.`,
    inputKind: 'number',
    options: numericDistractors(avg, 4),
    correctAnswer: String(avg),
    acceptedAnswers: [String(avg)],
    hint: `Tính tổng của ${count} số rồi chia cho ${count} nhé!`,
    steps: [
      `Tổng của ${count} số là: ${nums.join(' + ')} = ${total}.`,
      `Số trung bình cộng là: ${total} : ${count} = ${avg}.`,
    ],
  };
}

function genG4FractionsIntro(): MathQuestion {
  const variant = randInt(0, 2);
  if (variant === 0) {
    // Read fraction from pie
    const den = pick([3, 4, 5, 6, 8]);
    const num = randInt(1, den - 1);
    const reduced = formatFraction(num, den);
    const rawStr = `${num}/${den}`;
    return {
      id: makeId('g4_fractions_intro'),
      grade: 4,
      topicId: 'g4_fractions_intro',
      topicTitle: 'Nhận biết, rút gọn & So sánh phân số',
      prompt: 'Phân số chỉ phần đã tô màu trong hình tròn dưới đây là gì?',
      inputKind: 'choice',
      options: shuffle(
        Array.from(
          new Set([
            rawStr,
            `${den - num}/${den}`,
            `${num}/${den + 1}`,
            `${Math.min(den - 1, num + 1)}/${den}`,
            `1/${den}`,
          ]),
        ).slice(0, 4),
      ),
      correctAnswer: rawStr,
      acceptedAnswers: [rawStr, reduced],
      hint: 'Tử số là số phần đã tô màu, mẫu số là tổng số phần bằng nhau của hình tròn.',
      steps: [
        `Hình tròn được chia thành ${den} phần bằng nhau → mẫu số là ${den}.`,
        `Có ${num} phần đã được tô màu → tử số là ${num}.`,
        `Vậy phân số cần tìm là ${rawStr}${reduced !== rawStr ? ` (rút gọn thành ${reduced})` : ''}.`,
      ],
      visualAid: { type: 'fraction_pie', numerator: num, denominator: den },
    };
  }

  if (variant === 1) {
    // Simplify fraction
    const basePairs: [number, number][] = [
      [1, 2],
      [1, 3],
      [2, 3],
      [1, 4],
      [3, 4],
      [2, 5],
      [3, 5],
      [4, 5],
    ];
    const [rn, rd] = pick(basePairs);
    const k = randInt(2, 6);
    const num = rn * k;
    const den = rd * k;
    const ans = `${rn}/${rd}`;
    return {
      id: makeId('g4_fractions_intro'),
      grade: 4,
      topicId: 'g4_fractions_intro',
      topicTitle: 'Nhận biết, rút gọn & So sánh phân số',
      prompt: `Rút gọn phân số ${num}/${den} về phân số tối giản:`,
      inputKind: 'choice',
      options: fractionDistractors(rn, rd),
      correctAnswer: ans,
      acceptedAnswers: [ans],
      hint: `Tìm số lớn nhất mà cả ${num} và ${den} cùng chia hết (gợi ý: chia cả tử và mẫu cho ${k})!`,
      steps: [
        `Cả tử số (${num}) và mẫu số (${den}) đều chia hết cho ${k}.`,
        `Chia cả tử và mẫu cho ${k}: (${num} : ${k}) / (${den} : ${k}) = ${ans}.`,
        `Phân số ${ans} là phân số tối giản.`,
      ],
      visualAid: { type: 'fraction_pie', numerator: rn, denominator: rd },
    };
  }

  // Compare two fractions
  const d1 = pick([2, 3, 4, 5, 6]);
  const d2 = pick([3, 4, 5, 6, 8]);
  const n1 = randInt(1, d1 - 1);
  const n2 = randInt(1, d2 - 1);
  const lhs = n1 * d2;
  const rhs = n2 * d1;
  const sym = lhs > rhs ? '>' : lhs < rhs ? '<' : '=';
  const commonD = lcm(d1, d2);
  return {
    id: makeId('g4_fractions_intro'),
    grade: 4,
    topicId: 'g4_fractions_intro',
    topicTitle: 'Nhận biết, rút gọn & So sánh phân số',
    prompt: `So sánh hai phân số: ${n1}/${d1}  ⬜  ${n2}/${d2}`,
    inputKind: 'compare',
    options: ['>', '<', '='],
    correctAnswer: sym,
    acceptedAnswers: [sym],
    hint: `Quy đồng hai phân số về cùng mẫu số chung là ${commonD} rồi so sánh tử số!`,
    steps: [
      `Quy đồng mẫu số chung là ${commonD}:`,
      `${n1}/${d1} = ${(n1 * commonD) / d1}/${commonD} và ${n2}/${d2} = ${(n2 * commonD) / d2}/${commonD}.`,
      `So sánh tử số: ${(n1 * commonD) / d1} ${sym} ${(n2 * commonD) / d2} → ${n1}/${d1} ${sym} ${n2}/${d2}.`,
    ],
    visualAid: {
      type: 'fraction_pie',
      numerator: n1,
      denominator: d1,
      second: { numerator: n2, denominator: d2 },
      operator: 'compare',
    },
  };
}

function genG4FractionsOps(): MathQuestion {
  const op = pick(['+', '-', '×', ':'] as const);
  const d1 = pick([2, 3, 4, 5, 6]);
  const d2 = pick([2, 3, 4, 6]);
  let n1 = randInt(1, d1 - 1);
  let n2 = randInt(1, d2 - 1);

  if (op === '+') {
    const cd = lcm(d1, d2);
    const m1 = (n1 * cd) / d1;
    const m2 = (n2 * cd) / d2;
    const resNum = m1 + m2;
    const ans = formatFraction(resNum, cd);
    return {
      id: makeId('g4_fractions_ops'),
      grade: 4,
      topicId: 'g4_fractions_ops',
      topicTitle: 'Cộng, trừ, nhân, chia phân số',
      prompt: `Tính (rút gọn nếu có thể): ${n1}/${d1} + ${n2}/${d2} = ?`,
      inputKind: 'fraction',
      options: fractionDistractors(resNum, cd),
      correctAnswer: ans,
      acceptedAnswers: [ans, `${resNum}/${cd}`],
      hint: `Quy đồng mẫu số chung là ${cd}, sau đó cộng hai tử số với nhau.`,
      steps: [
        `Mẫu số chung là ${cd}.`,
        `${n1}/${d1} + ${n2}/${d2} = ${m1}/${cd} + ${m2}/${cd} = ${resNum}/${cd}.`,
        ...(ans !== `${resNum}/${cd}` ? [`Rút gọn phân số: ${resNum}/${cd} = ${ans}.`] : []),
      ],
      visualAid: {
        type: 'fraction_pie',
        numerator: n1,
        denominator: d1,
        second: { numerator: n2, denominator: d2 },
        operator: '+',
      },
    };
  }

  if (op === '-') {
    // Ensure n1/d1 > n2/d2
    if (n1 * d2 <= n2 * d1) {
      [n1, n2] = [d1 - 1, 1];
      if (n1 * d2 <= n2 * d1) {
        n1 = 3;
        n2 = 1;
      }
    }
    const cd = lcm(d1, d2);
    const m1 = (n1 * cd) / d1;
    const m2 = (n2 * cd) / d2;
    if (m1 <= m2) {
      return genG4FractionsOps();
    }
    const resNum = m1 - m2;
    const ans = formatFraction(resNum, cd);
    return {
      id: makeId('g4_fractions_ops'),
      grade: 4,
      topicId: 'g4_fractions_ops',
      topicTitle: 'Cộng, trừ, nhân, chia phân số',
      prompt: `Tính (rút gọn nếu có thể): ${n1}/${d1} − ${n2}/${d2} = ?`,
      inputKind: 'fraction',
      options: fractionDistractors(resNum, cd),
      correctAnswer: ans,
      acceptedAnswers: [ans, `${resNum}/${cd}`],
      hint: `Quy đồng về cùng mẫu số ${cd}, rồi lấy tử số thứ nhất trừ tử số thứ hai.`,
      steps: [
        `Mẫu số chung là ${cd}.`,
        `${n1}/${d1} − ${n2}/${d2} = ${m1}/${cd} − ${m2}/${cd} = ${resNum}/${cd}.`,
        ...(ans !== `${resNum}/${cd}` ? [`Rút gọn phân số: ${resNum}/${cd} = ${ans}.`] : []),
      ],
      visualAid: {
        type: 'fraction_pie',
        numerator: n1,
        denominator: d1,
        second: { numerator: n2, denominator: d2 },
        operator: '-',
      },
    };
  }

  if (op === '×') {
    const resNum = n1 * n2;
    const resDen = d1 * d2;
    const ans = formatFraction(resNum, resDen);
    return {
      id: makeId('g4_fractions_ops'),
      grade: 4,
      topicId: 'g4_fractions_ops',
      topicTitle: 'Cộng, trừ, nhân, chia phân số',
      prompt: `Tính (rút gọn nếu có thể): ${n1}/${d1} × ${n2}/${d2} = ?`,
      inputKind: 'fraction',
      options: fractionDistractors(resNum, resDen),
      correctAnswer: ans,
      acceptedAnswers: [ans, `${resNum}/${resDen}`],
      hint: 'Nhân phân số: lấy tử số nhân tử số, mẫu số nhân mẫu số!',
      steps: [
        `Tử nhân tử: ${n1} × ${n2} = ${resNum}.`,
        `Mẫu nhân mẫu: ${d1} × ${d2} = ${resDen}.`,
        `Kết quả: ${resNum}/${resDen}${ans !== `${resNum}/${resDen}` ? ` = ${ans}` : ''}.`,
      ],
    };
  }

  // Division
  const resNum = n1 * d2;
  const resDen = d1 * n2;
  const ans = formatFraction(resNum, resDen);
  return {
    id: makeId('g4_fractions_ops'),
    grade: 4,
    topicId: 'g4_fractions_ops',
    topicTitle: 'Cộng, trừ, nhân, chia phân số',
    prompt: `Tính (rút gọn nếu có thể): ${n1}/${d1} : ${n2}/${d2} = ?`,
    inputKind: 'fraction',
    options: fractionDistractors(resNum, resDen),
    correctAnswer: ans,
    acceptedAnswers: [ans, `${resNum}/${resDen}`],
    hint: `Muốn chia hai phân số, ta lấy phân số thứ nhất nhân với phân số thứ hai đảo ngược (${d2}/${n2})!`,
    steps: [
      `Đảo ngược phân số thứ hai: ${n2}/${d2} → ${d2}/${n2}.`,
      `Đổi thành phép nhân: ${n1}/${d1} × ${d2}/${n2} = ${resNum}/${resDen}.`,
      ...(ans !== `${resNum}/${resDen}` ? [`Rút gọn phân số: ${resNum}/${resDen} = ${ans}.`] : []),
    ],
  };
}

function genG4SumDiff(): MathQuestion {
  const small = randInt(12, 42);
  const diff = randInt(6, 26);
  const large = small + diff;
  const sum = large + small;
  const askLarge = randInt(0, 1) === 0;
  const ans = askLarge ? large : small;

  return {
    id: makeId('g4_sum_diff'),
    grade: 4,
    topicId: 'g4_sum_diff',
    topicTitle: 'Tìm hai số khi biết Tổng và Hiệu',
    prompt: `Tổng của hai số là ${sum}, hiệu của hai số đó là ${diff}. Tìm ${askLarge ? 'số lớn' : 'số bé'}.`,
    inputKind: 'number',
    options: numericDistractors(ans, 6),
    correctAnswer: String(ans),
    acceptedAnswers: [String(ans)],
    hint: askLarge
      ? 'Công thức: Số lớn = (Tổng + Hiệu) : 2.'
      : 'Công thức: Số bé = (Tổng − Hiệu) : 2.',
    steps: [
      `Ta có Tổng = ${sum}, Hiệu = ${diff}.`,
      askLarge
        ? `Số lớn = (${sum} + ${diff}) : 2 = ${sum + diff} : 2 = ${large}.`
        : `Số bé = (${sum} − ${diff}) : 2 = ${sum - diff} : 2 = ${small}.`,
      `Kiểm tra lại: ${large} + ${small} = ${sum} và ${large} − ${small} = ${diff} ✓`,
    ],
    visualAid: {
      type: 'bar_model',
      bars: [
        { label: 'Số lớn', valueText: askLarge ? '?' : `${large}`, ratio: 1, color: '#0D9488' },
        { label: 'Số bé', valueText: askLarge ? `${small}` : '?', ratio: small / large, color: '#F59E0B' },
      ],
      totalLabel: `Tổng = ${sum}`,
      diffLabel: `Hiệu = ${diff}`,
    },
  };
}

// ==================== GRADE 5 GENERATORS ====================

function genG5DecimalsOps(): MathQuestion {
  const op = pick(['+', '-', '×', ':'] as const);

  if (op === '+') {
    const a = randInt(12, 95) / 10;
    const b = randInt(11, 89) / 10;
    const ans = Number((a + b).toFixed(2));
    const ansStr = formatVnDecimal(ans);
    return {
      id: makeId('g5_decimals_ops'),
      grade: 5,
      topicId: 'g5_decimals_ops',
      topicTitle: 'Phép tính với số thập phân',
      prompt: `Tính: ${formatVnDecimal(a)} + ${formatVnDecimal(b)} = ?`,
      inputKind: 'number',
      options: decimalDistractors(ans, 0.5),
      correctAnswer: ansStr,
      acceptedAnswers: [ansStr, String(ans)],
      hint: 'Đặt tính sao cho hai dấu phẩy thẳng cột nhau rồi cộng như số tự nhiên!',
      steps: [
        `Viết ${formatVnDecimal(a)} và ${formatVnDecimal(b)} thẳng cột dấu phẩy.`,
        `Cộng phần thập phân trước, rồi cộng phần nguyên (nhớ sang phần nguyên nếu ≥ 10).`,
        `Kết quả: ${formatVnDecimal(a)} + ${formatVnDecimal(b)} = ${ansStr}.`,
      ],
    };
  }

  if (op === '-') {
    const b = randInt(12, 65) / 10;
    const diff = randInt(11, 75) / 10;
    const a = Number((b + diff).toFixed(2));
    const ansStr = formatVnDecimal(diff);
    return {
      id: makeId('g5_decimals_ops'),
      grade: 5,
      topicId: 'g5_decimals_ops',
      topicTitle: 'Phép tính với số thập phân',
      prompt: `Tính: ${formatVnDecimal(a)} − ${formatVnDecimal(b)} = ?`,
      inputKind: 'number',
      options: decimalDistractors(diff, 0.5),
      correctAnswer: ansStr,
      acceptedAnswers: [ansStr, String(diff)],
      hint: 'Đặt dấu phẩy thẳng cột rồi trừ lần lượt từ phải sang trái.',
      steps: [
        `Đặt tính ${formatVnDecimal(a)} − ${formatVnDecimal(b)} thẳng cột dấu phẩy.`,
        `Thực hiện trừ như số tự nhiên rồi đặt dấu phẩy thẳng cột ở hiệu.`,
        `Kết quả: ${ansStr}.`,
      ],
    };
  }

  if (op === '×') {
    const a = randInt(12, 65) / 10;
    const b = pick([2, 3, 4, 5, 10]);
    const ans = Number((a * b).toFixed(2));
    const ansStr = formatVnDecimal(ans);
    return {
      id: makeId('g5_decimals_ops'),
      grade: 5,
      topicId: 'g5_decimals_ops',
      topicTitle: 'Phép tính với số thập phân',
      prompt: `Tính: ${formatVnDecimal(a)} × ${b} = ?`,
      inputKind: 'number',
      options: decimalDistractors(ans, 1),
      correctAnswer: ansStr,
      acceptedAnswers: [ansStr, String(ans)],
      hint: b === 10
        ? 'Khi nhân một số thập phân với 10, chỉ cần dịch dấu phẩy sang phải 1 chữ số!'
        : 'Nhân như hai số tự nhiên, sau đó đếm số chữ số phần thập phân để đặt dấu phẩy.',
      steps: [
        b === 10
          ? `Dịch dấu phẩy của ${formatVnDecimal(a)} sang phải 1 chữ số.`
          : `Nhân ${Math.round(a * 10)} × ${b} = ${Math.round(a * 10) * b}, tách 1 chữ số ở phần thập phân.`,
        `Kết quả: ${formatVnDecimal(a)} × ${b} = ${ansStr}.`,
      ],
    };
  }

  // Exact decimal division
  const divisor = pick([2, 4, 5]);
  const quotient = randInt(12, 65) / 10;
  const dividend = Number((quotient * divisor).toFixed(2));
  const ansStr = formatVnDecimal(quotient);
  return {
    id: makeId('g5_decimals_ops'),
    grade: 5,
    topicId: 'g5_decimals_ops',
    topicTitle: 'Phép tính với số thập phân',
    prompt: `Tính: ${formatVnDecimal(dividend)} : ${divisor} = ?`,
    inputKind: 'number',
    options: decimalDistractors(quotient, 0.5),
    correctAnswer: ansStr,
    acceptedAnswers: [ansStr, String(quotient)],
    hint: 'Chia phần nguyên trước, viết dấu phẩy vào thương rồi tiếp tục chia phần thập phân.',
    steps: [
      `Thực hiện chia ${formatVnDecimal(dividend)} cho ${divisor}.`,
      `Kết quả: ${ansStr}.`,
      `Thử lại: ${ansStr} × ${divisor} = ${formatVnDecimal(dividend)} ✓`,
    ],
  };
}

function genG5Percent(): MathQuestion {
  const variant = randInt(0, 1);
  if (variant === 0) {
    const pct = pick([10, 15, 20, 25, 30, 40, 50, 75]);
    const base = pick([40, 60, 80, 100, 120, 200, 400]);
    const ans = (base * pct) / 100;
    const ansStr = formatVnDecimal(ans);
    return {
      id: makeId('g5_percent'),
      grade: 5,
      topicId: 'g5_percent',
      topicTitle: 'Tỉ số phần trăm',
      prompt: `Tìm ${pct}% của ${base}.`,
      inputKind: 'number',
      options: decimalDistractors(ans, 5),
      correctAnswer: ansStr,
      acceptedAnswers: [ansStr, String(ans)],
      hint: `Muốn tìm ${pct}% của ${base}, ta lấy ${base} : 100 × ${pct} (hoặc ${base} × ${pct} : 100).`,
      steps: [
        `Tính 1% của ${base}: ${base} : 100 = ${formatVnDecimal(base / 100)}.`,
        `Nhân với ${pct}: ${formatVnDecimal(base / 100)} × ${pct} = ${ansStr}.`,
        `Vậy ${pct}% của ${base} là ${ansStr}.`,
      ],
      visualAid: { type: 'percent_grid', percent: pct },
    };
  }

  // Find percentage ratio of part / whole
  const whole = pick([20, 25, 40, 50, 80, 100]);
  const pct = pick([10, 20, 25, 30, 40, 50, 60, 75, 80].filter((p) => (whole * p) % 100 === 0));
  const part = (whole * pct) / 100;
  return {
    id: makeId('g5_percent'),
    grade: 5,
    topicId: 'g5_percent',
    topicTitle: 'Tỉ số phần trăm',
    prompt: `Lớp 5A có ${whole} học sinh, trong đó có ${part} học sinh giỏi Toán. Hỏi số học sinh giỏi Toán chiếm bao nhiêu phần trăm số học sinh cả lớp?`,
    inputKind: 'number',
    options: numericDistractors(pct, 5).map((v) => `${v}%`),
    correctAnswer: String(pct),
    acceptedAnswers: [String(pct), `${pct}%`],
    unit: '%',
    hint: `Tìm thương ${part} : ${whole}, sau đó nhân nhẩm với 100 và viết thêm kí hiệu %.`,
    steps: [
      `Tính tỉ số giữa số học sinh giỏi và cả lớp: ${part} : ${whole} = ${formatVnDecimal(part / whole)}.`,
      `Đổi sang phần trăm: ${formatVnDecimal(part / whole)} × 100% = ${pct}%.`,
    ],
    visualAid: { type: 'percent_grid', percent: pct },
  };
}

function genG5GeometryArea(): MathQuestion {
  const variant = randInt(0, 2);
  if (variant === 0) {
    // Triangle area
    const base = randInt(4, 16) * 2; // even for clean integer area
    const h = randInt(5, 14);
    const area = (base * h) / 2;
    return {
      id: makeId('g5_geometry_area'),
      grade: 5,
      topicId: 'g5_geometry_area',
      topicTitle: 'Diện tích tam giác, hình thang, hình tròn',
      prompt: `Tính diện tích hình tam giác có độ dài đáy ${base} cm và chiều cao ${h} cm.`,
      inputKind: 'number',
      options: numericDistractors(area, 8),
      correctAnswer: String(area),
      acceptedAnswers: [String(area)],
      unit: 'cm²',
      hint: 'Diện tích tam giác = (độ dài đáy × chiều cao) : 2.',
      steps: [
        `Áp dụng công thức: S = (a × h) : 2.`,
        `Thay số: S = (${base} × ${h}) : 2 = ${base * h} : 2 = ${area} (cm²).`,
      ],
      visualAid: {
        type: 'geometry',
        shape: 'triangle',
        labels: { base: `${base} cm`, height: `${h} cm` },
      },
    };
  }

  if (variant === 1) {
    // Trapezoid area
    const a = randInt(8, 16);
    const b = randInt(4, a - 2);
    const h = randInt(3, 8) * 2; // even for clean area
    const area = ((a + b) * h) / 2;
    return {
      id: makeId('g5_geometry_area'),
      grade: 5,
      topicId: 'g5_geometry_area',
      topicTitle: 'Diện tích tam giác, hình thang, hình tròn',
      prompt: `Tính diện tích hình thang có đáy lớn ${a} cm, đáy bé ${b} cm và chiều cao ${h} cm.`,
      inputKind: 'number',
      options: numericDistractors(area, 10),
      correctAnswer: String(area),
      acceptedAnswers: [String(area)],
      unit: 'cm²',
      hint: 'Diện tích hình thang = (đáy lớn + đáy bé) × chiều cao : 2.',
      steps: [
        `Tổng hai đáy: ${a} + ${b} = ${a + b} (cm).`,
        `Diện tích hình thang: (${a + b} × ${h}) : 2 = ${area} (cm²).`,
      ],
      visualAid: {
        type: 'geometry',
        shape: 'trapezoid',
        labels: { top: `${b} cm`, bottom: `${a} cm`, height: `${h} cm` },
      },
    };
  }

  // Circle perimeter (C = r * 2 * 3.14)
  const r = pick([2, 3, 4, 5, 10]);
  const isArea = randInt(0, 1) === 0;
  if (!isArea) {
    const c = Number((r * 2 * 3.14).toFixed(2));
    const cStr = formatVnDecimal(c);
    return {
      id: makeId('g5_geometry_area'),
      grade: 5,
      topicId: 'g5_geometry_area',
      topicTitle: 'Diện tích tam giác, hình thang, hình tròn',
      prompt: `Tính chu vi hình tròn có bán kính r = ${r} cm (lấy π = 3,14).`,
      inputKind: 'number',
      options: decimalDistractors(c, 3.14),
      correctAnswer: cStr,
      acceptedAnswers: [cStr, String(c)],
      unit: 'cm',
      hint: 'Chu vi hình tròn: C = r × 2 × 3,14.',
      steps: [
        `Đường kính hình tròn là: ${r} × 2 = ${r * 2} (cm).`,
        `Chu vi hình tròn: C = ${r * 2} × 3,14 = ${cStr} (cm).`,
      ],
      visualAid: { type: 'geometry', shape: 'circle', labels: { radius: `r = ${r} cm` } },
    };
  }

  const s = Number((r * r * 3.14).toFixed(2));
  const sStr = formatVnDecimal(s);
  return {
    id: makeId('g5_geometry_area'),
    grade: 5,
    topicId: 'g5_geometry_area',
    topicTitle: 'Diện tích tam giác, hình thang, hình tròn',
    prompt: `Tính diện tích hình tròn có bán kính r = ${r} cm (lấy π = 3,14).`,
    inputKind: 'number',
    options: decimalDistractors(s, 3.14),
    correctAnswer: sStr,
    acceptedAnswers: [sStr, String(s)],
    unit: 'cm²',
    hint: 'Diện tích hình tròn: S = r × r × 3,14.',
    steps: [
      `Áp dụng công thức: S = r × r × 3,14.`,
      `Thay số: S = ${r} × ${r} × 3,14 = ${r * r} × 3,14 = ${sStr} (cm²).`,
    ],
    visualAid: { type: 'geometry', shape: 'circle', labels: { radius: `r = ${r} cm` } },
  };
}

function genG5Volume(): MathQuestion {
  const isCube = randInt(0, 1) === 0;
  if (isCube) {
    const a = randInt(2, 9);
    const v = a * a * a;
    return {
      id: makeId('g5_volume'),
      grade: 5,
      topicId: 'g5_volume',
      topicTitle: 'Thể tích hình hộp & hình lập phương',
      prompt: `Tính thể tích hình lập phương có cạnh dài ${a} cm.`,
      inputKind: 'number',
      options: numericDistractors(v, 10),
      correctAnswer: String(v),
      acceptedAnswers: [String(v)],
      unit: 'cm³',
      hint: 'Thể tích hình lập phương = cạnh × cạnh × cạnh.',
      steps: [
        `Áp dụng công thức: V = a × a × a.`,
        `Thay số: V = ${a} × ${a} × ${a} = ${a * a} × ${a} = ${v} (cm³).`,
      ],
      visualAid: { type: 'box_3d', length: a, width: a, height: a, unit: 'cm' },
    };
  }

  const l = randInt(5, 12);
  const w = randInt(3, l - 1);
  const h = randInt(2, 8);
  const v = l * w * h;
  return {
    id: makeId('g5_volume'),
    grade: 5,
    topicId: 'g5_volume',
    topicTitle: 'Thể tích hình hộp & hình lập phương',
    prompt: `Tính thể tích hình hộp chữ nhật có chiều dài ${l} dm, chiều rộng ${w} dm và chiều cao ${h} dm.`,
    inputKind: 'number',
    options: numericDistractors(v, 15),
    correctAnswer: String(v),
    acceptedAnswers: [String(v)],
    unit: 'dm³',
    hint: 'Thể tích hình hộp chữ nhật = chiều dài × chiều rộng × chiều cao (cùng đơn vị đo).',
    steps: [
      `Áp dụng công thức: V = a × b × c.`,
      `Thay số: V = ${l} × ${w} × ${h} = ${l * w} × ${h} = ${v} (dm³).`,
    ],
    visualAid: { type: 'box_3d', length: l, width: w, height: h, unit: 'dm' },
  };
}

function genG5Motion(): MathQuestion {
  const variant = randInt(0, 2);
  const speed = pick([30, 36, 40, 45, 50, 54, 60]);
  const time = pick([2, 3, 4, 5, 2.5, 1.5]);
  const distance = Number((speed * time).toFixed(1));
  const vehicle = pick(['Một ô tô', 'Một xe máy', 'Một tàu hỏa']);

  if (variant === 0) {
    // Find distance s = v * t
    const ansStr = formatVnDecimal(distance);
    return {
      id: makeId('g5_motion'),
      grade: 5,
      topicId: 'g5_motion',
      topicTitle: 'Toán chuyển động đều (v, s, t)',
      prompt: `${vehicle} đi với vận tốc ${speed} km/giờ trong thời gian ${formatVnDecimal(time)} giờ. Tính quãng đường xe đã đi được.`,
      inputKind: 'number',
      options: decimalDistractors(distance, 10),
      correctAnswer: ansStr,
      acceptedAnswers: [ansStr, String(distance)],
      unit: 'km',
      hint: 'Muốn tính quãng đường, ta lấy vận tốc nhân với thời gian: s = v × t.',
      steps: [
        `Tóm tắt: v = ${speed} km/giờ; t = ${formatVnDecimal(time)} giờ.`,
        `Áp dụng công thức: s = v × t = ${speed} × ${formatVnDecimal(time)} = ${ansStr} (km).`,
      ],
      visualAid: {
        type: 'motion',
        speedText: `${speed} km/giờ`,
        timeText: `${formatVnDecimal(time)} giờ`,
        distanceText: '? km',
      },
    };
  }

  if (variant === 1) {
    // Find speed v = s : t
    const intTime = pick([2, 3, 4, 5]);
    const distInt = speed * intTime;
    return {
      id: makeId('g5_motion'),
      grade: 5,
      topicId: 'g5_motion',
      topicTitle: 'Toán chuyển động đều (v, s, t)',
      prompt: `${vehicle} đi được quãng đường ${distInt} km trong ${intTime} giờ. Tính vận tốc của xe (km/giờ).`,
      inputKind: 'number',
      options: numericDistractors(speed, 5),
      correctAnswer: String(speed),
      acceptedAnswers: [String(speed)],
      unit: 'km/giờ',
      hint: 'Muốn tính vận tốc, ta lấy quãng đường chia cho thời gian: v = s : t.',
      steps: [
        `Tóm tắt: s = ${distInt} km; t = ${intTime} giờ.`,
        `Áp dụng công thức: v = s : t = ${distInt} : ${intTime} = ${speed} (km/giờ).`,
      ],
      visualAid: {
        type: 'motion',
        speedText: '? km/giờ',
        timeText: `${intTime} giờ`,
        distanceText: `${distInt} km`,
      },
    };
  }

  // Find time t = s : v
  const ansStr = formatVnDecimal(time);
  return {
    id: makeId('g5_motion'),
    grade: 5,
    topicId: 'g5_motion',
    topicTitle: 'Toán chuyển động đều (v, s, t)',
    prompt: `${vehicle} đi quãng đường ${formatVnDecimal(distance)} km với vận tốc ${speed} km/giờ. Hỏi thời gian xe đi hết quãng đường đó là bao nhiêu giờ?`,
    inputKind: 'number',
    options: decimalDistractors(time, 0.5),
    correctAnswer: ansStr,
    acceptedAnswers: [ansStr, String(time)],
    unit: 'giờ',
    hint: 'Muốn tính thời gian, ta lấy quãng đường chia cho vận tốc: t = s : v.',
    steps: [
      `Tóm tắt: s = ${formatVnDecimal(distance)} km; v = ${speed} km/giờ.`,
      `Áp dụng công thức: t = s : v = ${formatVnDecimal(distance)} : ${speed} = ${ansStr} (giờ).`,
    ],
    visualAid: {
      type: 'motion',
      speedText: `${speed} km/giờ`,
      timeText: '? giờ',
      distanceText: `${formatVnDecimal(distance)} km`,
    },
  };
}

// ==================== HARD-MODE BONUS CHALLENGES ====================

function genHardBonusForTopic(topicId: string): MathQuestion | null {
  if (topicId === 'g1_add_sub_10' || topicId === 'g1_add_sub_100') {
    const a = randInt(4, 9);
    const b = randInt(2, 8);
    const c = randInt(2, Math.min(8, a + b - 1));
    const ans = a + b - c;
    return {
      id: makeId(topicId),
      grade: 1,
      topicId,
      topicTitle: topicId === 'g1_add_sub_10' ? 'Cộng, trừ trong phạm vi 10' : 'Cộng, trừ không nhớ phạm vi 100',
      difficulty: 'hard',
      prompt: `Thử thách 2 bước: ${a} + ${b} − ${c} = ?`,
      inputKind: 'number',
      options: numericDistractors(ans, 3, true),
      correctAnswer: String(ans),
      acceptedAnswers: [String(ans)],
      hint: `Thực hiện từ trái sang phải: tính ${a} + ${b} trước, rồi trừ đi ${c}!`,
      steps: [
        `Bước 1: ${a} + ${b} = ${a + b}.`,
        `Bước 2: ${a + b} − ${c} = ${ans}.`,
      ],
    };
  }

  if (topicId === 'g2_add_sub_1000' || topicId === 'g2_add_sub_carry') {
    const a = randInt(55, 95);
    const x = randInt(16, 39);
    const b = a - x;
    return {
      id: makeId(topicId),
      grade: 2,
      topicId,
      topicTitle: topicId === 'g2_add_sub_carry' ? 'Cộng, trừ có nhớ phạm vi 100' : 'Cộng trừ phạm vi 1000 & Tìm x',
      difficulty: 'hard',
      prompt: `Thử thách tìm số trừ: ${a} − x = ${b}. Tìm x.`,
      inputKind: 'number',
      options: numericDistractors(x, 6),
      correctAnswer: String(x),
      acceptedAnswers: [String(x)],
      hint: 'Muốn tìm SỐ TRỪ chưa biết, ta lấy Số bị trừ trừ đi Hiệu!',
      steps: [
        `x là số trừ trong phép trừ ${a} − x = ${b}.`,
        `x = ${a} − ${b} = ${x}.`,
        `Thử lại: ${a} − ${x} = ${b} ✓`,
      ],
    };
  }

  if (topicId === 'g3_geometry') {
    const side = randInt(5, 16);
    const perimeter = side * 4;
    const area = side * side;
    return {
      id: makeId('g3_geometry'),
      grade: 3,
      topicId: 'g3_geometry',
      topicTitle: 'Chu vi & Diện tích hình vuông, HCN',
      difficulty: 'hard',
      prompt: `Thử thách nâng cao: Một hình vuông có chu vi là ${perimeter} cm. Tính diện tích hình vuông đó.`,
      inputKind: 'number',
      options: numericDistractors(area, 12),
      correctAnswer: String(area),
      acceptedAnswers: [String(area)],
      unit: 'cm²',
      hint: 'Bước 1: Tìm độ dài 1 cạnh bằng cách lấy Chu vi chia 4. Bước 2: Tính diện tích = cạnh × cạnh!',
      steps: [
        `Độ dài một cạnh hình vuông: ${perimeter} : 4 = ${side} (cm).`,
        `Diện tích hình vuông: ${side} × ${side} = ${area} (cm²).`,
      ],
      visualAid: { type: 'geometry', shape: 'square', labels: { side: `? (P = ${perimeter} cm)` } },
    };
  }

  if (topicId === 'g4_sum_diff') {
    const w = randInt(8, 20);
    const diff = randInt(4, 14);
    const l = w + diff;
    const perimeter = (l + w) * 2;
    return {
      id: makeId('g4_sum_diff'),
      grade: 4,
      topicId: 'g4_sum_diff',
      topicTitle: 'Tìm hai số khi biết Tổng và Hiệu',
      difficulty: 'hard',
      prompt: `Thử thách nâng cao: Một mảnh vườn hình chữ nhật có chu vi ${perimeter} m, chiều dài hơn chiều rộng ${diff} m. Tính chiều dài mảnh vườn.`,
      inputKind: 'number',
      options: numericDistractors(l, 5),
      correctAnswer: String(l),
      acceptedAnswers: [String(l)],
      unit: 'm',
      hint: 'Nhớ tính NỬA CHU VI (= tổng chiều dài và chiều rộng) bằng Chu vi : 2 trước khi áp dụng công thức Tổng – Hiệu!',
      steps: [
        `Nửa chu vi (tổng chiều dài và chiều rộng): ${perimeter} : 2 = ${l + w} (m).`,
        `Chiều dài là số lớn: (${l + w} + ${diff}) : 2 = ${l} (m).`,
      ],
      visualAid: {
        type: 'bar_model',
        bars: [
          { label: 'Chiều dài', valueText: '?', ratio: 1, color: '#0D9488' },
          { label: 'Chiều rộng', valueText: `kém ${diff} m`, ratio: w / l, color: '#F59E0B' },
        ],
        totalLabel: `Nửa chu vi = ${l + w} m`,
        diffLabel: `Hiệu = ${diff} m`,
      },
    };
  }

  if (topicId === 'g5_percent') {
    const pct = pick([20, 25, 40, 50]);
    const whole = pick([60, 80, 100, 120, 200]);
    const part = (whole * pct) / 100;
    return {
      id: makeId('g5_percent'),
      grade: 5,
      topicId: 'g5_percent',
      topicTitle: 'Tỉ số phần trăm',
      difficulty: 'hard',
      prompt: `Thử thách nâng cao: Biết ${pct}% của một số là ${part}. Tìm số đó.`,
      inputKind: 'number',
      options: numericDistractors(whole, 20),
      correctAnswer: String(whole),
      acceptedAnswers: [String(whole)],
      hint: `Muốn tìm một số khi biết ${pct}% của nó là ${part}, ta lấy ${part} : ${pct} × 100!`,
      steps: [
        `Tính 1% của số đó: ${part} : ${pct} = ${formatVnDecimal(part / pct)}.`,
        `Số cần tìm (100%): ${formatVnDecimal(part / pct)} × 100 = ${whole}.`,
      ],
      visualAid: { type: 'percent_grid', percent: pct },
    };
  }

  return null;
}

// ==================== DISPATCHER ====================

const TOPIC_GENERATORS: Record<string, () => MathQuestion> = {
  // Grade 1
  g1_count: genG1Count,
  g1_compare: genG1Compare,
  g1_add_sub_10: genG1AddSub10,
  g1_add_sub_100: genG1AddSub100,
  g1_shapes_clock: genG1ShapesClock,
  // Grade 2
  g2_add_sub_carry: genG2AddSubCarry,
  g2_add_sub_1000: genG2AddSub1000,
  g2_mul_div_2_5: genG2MulDiv25,
  g2_units_time: genG2UnitsTime,
  g2_word_problems: genG2WordProblems,
  // Grade 3
  g3_mul_div_table: genG3MulDivTable,
  g3_mul_div_multi: genG3MulDivMulti,
  g3_expressions: genG3Expressions,
  g3_geometry: genG3Geometry,
  g3_word_problems: genG3WordProblems,
  // Grade 4
  g4_large_ops: genG4LargeOps,
  g4_average: genG4Average,
  g4_fractions_intro: genG4FractionsIntro,
  g4_fractions_ops: genG4FractionsOps,
  g4_sum_diff: genG4SumDiff,
  // Grade 5
  g5_decimals_ops: genG5DecimalsOps,
  g5_percent: genG5Percent,
  g5_geometry_area: genG5GeometryArea,
  g5_volume: genG5Volume,
  g5_motion: genG5Motion,
};

export function generateQuestionForTopic(
  topicId: string,
  difficulty: Difficulty = 'medium',
): MathQuestion {
  const gen = TOPIC_GENERATORS[topicId];
  if (!gen) {
    throw new Error(`Không tìm thấy bộ sinh câu hỏi cho chủ đề: ${topicId}`);
  }
  if (difficulty === 'hard' && randInt(0, 2) === 0) {
    const bonus = genHardBonusForTopic(topicId);
    if (bonus) return bonus;
  }
  const q = gen();
  if (difficulty === 'easy' && q.options && q.inputKind === 'number') {
    return { ...q, difficulty, inputKind: 'choice' };
  }
  return { ...q, difficulty };
}

export function generatePracticeSet(
  topicId: string,
  count = 10,
  difficulty: Difficulty = 'medium',
): MathQuestion[] {
  const results: MathQuestion[] = [];
  const seenPrompts = new Set<string>();
  let guard = 0;

  while (results.length < count && guard < count * 8) {
    guard += 1;
    const q = generateQuestionForTopic(topicId, difficulty);
    if (!seenPrompts.has(q.prompt) || guard > count * 4) {
      seenPrompts.add(q.prompt);
      results.push(q);
    }
  }
  return results;
}

export function generateExamSet(grade: GradeLevel, count = 12): MathQuestion[] {
  const topics = getTopicsByGrade(grade);
  const results: MathQuestion[] = [];
  const seenPrompts = new Set<string>();

  for (let i = 0; i < count; i++) {
    const topic = topics[i % topics.length];
    let q = generateQuestionForTopic(topic.id, 'medium');
    let tries = 0;
    while (seenPrompts.has(q.prompt) && tries < 6) {
      q = generateQuestionForTopic(topic.id, 'medium');
      tries += 1;
    }
    seenPrompts.add(q.prompt);
    results.push(q);
  }
  return shuffle(results);
}

export function generateWeakTopicsReviewSet(topicIds: string[], count = 10): MathQuestion[] {
  const validIds = topicIds.filter((id) => Boolean(getTopicById(id)));
  if (validIds.length === 0) return [];
  const results: MathQuestion[] = [];
  for (let i = 0; i < count; i++) {
    results.push(generateQuestionForTopic(validIds[i % validIds.length], 'medium'));
  }
  return shuffle(results);
}

