import type { BadgeDefinition, StudentProfile } from '../types/math';

export interface LevelInfo {
  level: number;
  title: string;
  minXp: number;
  nextXp: number;
  progressPercent: number;
}

const LEVEL_TITLES = [
  'Hạt Mầm Toán Học',
  'Chồi Non Ham Học',
  'Ong Chăm Chỉ',
  'Thám Tử Số Học',
  'Hiệp Sĩ Tính Nhẩm',
  'Phù Thủy Phân Số',
  'Kỳ Tài Nhí',
  'Ngôi Sao Toán Học',
  'Nhà Toán Học Tí Hon',
  'Huyền Thoại Tiểu Học',
];

export function getLevelInfo(xp: number): LevelInfo {
  const safeXp = Math.max(0, xp);
  // Each level needs progressively more XP: 100, 220, 360, 520...
  let level = 1;
  let threshold = 0;
  let step = 100;
  while (safeXp >= threshold + step && level < LEVEL_TITLES.length) {
    threshold += step;
    level += 1;
    step += 40;
  }
  const nextXp = threshold + step;
  const progressPercent =
    level >= LEVEL_TITLES.length
      ? 100
      : Math.min(100, Math.round(((safeXp - threshold) / step) * 100));

  return {
    level,
    title: LEVEL_TITLES[level - 1] ?? LEVEL_TITLES[LEVEL_TITLES.length - 1],
    minXp: threshold,
    nextXp,
    progressPercent,
  };
}

export function getTotalSolved(profile: StudentProfile): number {
  return Object.values(profile.topicStats).reduce((acc, s) => acc + s.attempted, 0);
}

export function getTotalCorrect(profile: StudentProfile): number {
  return Object.values(profile.topicStats).reduce((acc, s) => acc + s.correct, 0);
}

export function getOverallAccuracy(profile: StudentProfile): number {
  const attempted = getTotalSolved(profile);
  if (attempted === 0) return 0;
  return Math.round((getTotalCorrect(profile) / attempted) * 100);
}

export function getMasteredTopicsCount(profile: StudentProfile): number {
  return Object.values(profile.topicStats).filter(
    (s) => s.attempted >= 8 && s.correct / s.attempted >= 0.85,
  ).length;
}

export const BADGES: BadgeDefinition[] = [
  {
    id: 'first_steps',
    title: 'Bước Chân Đầu Tiên',
    description: 'Hoàn thành bài luyện tập đầu tiên.',
    icon: 'sprout',
    color: '#16A34A',
    check: (p) => p.sessions.length >= 1,
  },
  {
    id: 'combo_5',
    title: 'Tia Chớp Nhí',
    description: 'Trả lời đúng 5 câu liên tiếp trong một lượt.',
    icon: 'zap',
    color: '#F59E0B',
    check: (p) => p.bestCombo >= 5,
  },
  {
    id: 'combo_10',
    title: 'Siêu Nhân Tính Nhẩm',
    description: 'Trả lời đúng 10 câu liên tiếp không sai câu nào.',
    icon: 'flame',
    color: '#EA580C',
    check: (p) => p.bestCombo >= 10,
  },
  {
    id: 'perfect_1',
    title: 'Điểm 10 Trọn Vẹn',
    description: 'Đạt 100% câu trả lời đúng trong một bài học.',
    icon: 'award',
    color: '#0D9488',
    check: (p) => p.perfectSessions >= 1,
  },
  {
    id: 'perfect_5',
    title: 'Học Sinh Xuất Sắc',
    description: 'Đạt 100% chính xác trong 5 bài học khác nhau.',
    icon: 'crown',
    color: '#D97706',
    check: (p) => p.perfectSessions >= 5,
  },
  {
    id: 'stars_50',
    title: 'Thợ Săn Sao Vàng',
    description: 'Tích lũy được 50 ngôi sao thưởng.',
    icon: 'star',
    color: '#EAB308',
    check: (p) => p.stars >= 50,
  },
  {
    id: 'stars_200',
    title: 'Bầu Trời Ngàn Sao',
    description: 'Tích lũy được 200 ngôi sao thưởng.',
    icon: 'sparkles',
    color: '#0284C7',
    check: (p) => p.stars >= 200,
  },
  {
    id: 'streak_3',
    title: 'Chăm Chỉ 3 Ngày',
    description: 'Duy trì chuỗi học toán 3 ngày liên tiếp.',
    icon: 'calendar',
    color: '#0D9488',
    check: (p) => p.streakDays >= 3,
  },
  {
    id: 'streak_7',
    title: 'Chiến Binh Tuần Lễ',
    description: 'Duy trì chuỗi học toán 7 ngày liên tiếp.',
    icon: 'trophy',
    color: '#EA580C',
    check: (p) => p.streakDays >= 7,
  },
  {
    id: 'exam_hero',
    title: 'Dũng Sĩ Phòng Thi',
    description: 'Hoàn thành ít nhất 1 bài thi thử tính giờ.',
    icon: 'timer',
    color: '#0284C7',
    check: (p) => p.examsCompleted >= 1,
  },
  {
    id: 'solved_100',
    title: 'Trăm Trận Trăm Thắng',
    description: 'Giải được tổng cộng 100 câu hỏi toán học.',
    icon: 'target',
    color: '#16A34A',
    check: (p) => getTotalSolved(p) >= 100,
  },
  {
    id: 'master_5',
    title: 'Bậc Thầy Chủ Đề',
    description: 'Thành thạo (≥85%) ít nhất 5 chủ đề toán.',
    icon: 'medal',
    color: '#D97706',
    check: (p) => getMasteredTopicsCount(p) >= 5,
  },
];

export function evaluateNewBadges(profile: StudentProfile): string[] {
  const existing = new Set(profile.unlockedBadges);
  const newlyUnlocked: string[] = [];
  for (const badge of BADGES) {
    if (!existing.has(badge.id) && badge.check(profile)) {
      newlyUnlocked.push(badge.id);
    }
  }
  return newlyUnlocked;
}

export function getTodayKey(date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function updateDailyStreak(profile: StudentProfile, now = new Date()): {
  streakDays: number;
  lastStudyDate: string;
  studyDates: string[];
} {
  const today = getTodayKey(now);
  const studyDates = profile.studyDates.includes(today)
    ? profile.studyDates
    : [...profile.studyDates, today].slice(-60);

  if (profile.lastStudyDate === today) {
    return {
      streakDays: Math.max(1, profile.streakDays),
      lastStudyDate: today,
      studyDates,
    };
  }

  const yesterdayDate = new Date(now);
  yesterdayDate.setDate(yesterdayDate.getDate() - 1);
  const yesterday = getTodayKey(yesterdayDate);

  const nextStreak = profile.lastStudyDate === yesterday ? profile.streakDays + 1 : 1;
  return {
    streakDays: nextStreak,
    lastStudyDate: today,
    studyDates,
  };
}

export const PRAISE_MESSAGES = [
  'Tuyệt vời quá! Con làm chuẩn xác rồi!',
  'Xuất sắc! Não bộ toán học đang bùng nổ!',
  'Chính xác 100%! Tiếp tục phát huy nhé!',
  'Giỏi lắm! Cú Mèo khen con một sao vàng!',
  'Siêu đỉnh! Con giải nhanh như chớp!',
  'Đúng rồi! Con đang tiến bộ từng ngày!',
];

export const ENCOURAGE_MESSAGES = [
  'Không sao đâu con! Cùng xem hướng dẫn từng bước nhé.',
  'Gần đúng rồi! Xem cách giải bên dưới để lần sau làm chuẩn hơn nha.',
  'Mỗi lần sai là một lần nhớ lâu hơn! Cố lên nào!',
  'Cú Mèo chỉ con bí kíp giải bài này ngay đây!',
];

export function pickRandomMessage(list: string[]): string {
  return list[Math.floor(Math.random() * list.length)];
}
