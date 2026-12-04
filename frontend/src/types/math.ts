export type GradeLevel = 1 | 2 | 3 | 4 | 5;

export type Difficulty = 'easy' | 'medium' | 'hard';

export type InputKind = 'choice' | 'number' | 'fraction' | 'compare';

export type VisualAid =
  | {
      type: 'counting';
      count: number;
      item: 'apple' | 'star' | 'balloon' | 'cookie';
      groupB?: number;
      operator?: '+' | '-';
    }
  | {
      type: 'number_line';
      min: number;
      max: number;
      start: number;
      delta: number;
      hideTarget?: boolean;
    }
  | {
      type: 'place_value';
      a: number;
      b: number;
      operator: '+' | '-';
    }
  | {
      type: 'balance_scale';
      left: string;
      right: string;
    }
  | {
      type: 'clock';
      hours: number;
      minutes: number;
    }
  | {
      type: 'shape_basic';
      shape: 'triangle' | 'square' | 'rectangle' | 'circle';
      color: string;
    }
  | {
      type: 'dot_array';
      rows: number;
      cols: number;
      highlightGroups?: boolean;
    }
  | {
      type: 'fraction_pie';
      numerator: number;
      denominator: number;
      second?: { numerator: number; denominator: number };
      operator?: '+' | '-' | 'compare';
    }
  | {
      type: 'geometry';
      shape: 'square' | 'rectangle' | 'triangle' | 'trapezoid' | 'circle';
      labels: Record<string, string>;
    }
  | {
      type: 'box_3d';
      length: number;
      width: number;
      height: number;
      unit: string;
    }
  | {
      type: 'bar_model';
      bars: { label: string; valueText: string; ratio: number; color: string }[];
      totalLabel?: string;
      diffLabel?: string;
    }
  | {
      type: 'percent_grid';
      percent: number;
    }
  | {
      type: 'motion';
      distanceText: string;
      speedText: string;
      timeText: string;
    }
  | {
      type: 'points_in_out';
      shape: 'circle' | 'square' | 'triangle';
      points: { label: string; x: number; y: number; inside: boolean }[];
    }
  | {
      type: 'ruler_segment';
      segmentName: string;
      startCm: number;
      endCm: number;
    }
  | {
      type: 'weekday_strip';
      highlightIndex: number; // 0 = Thứ 2 ... 6 = Chủ Nhật
      questionTag?: string;
    }
  | {
      type: 'number_cards';
      numbers: number[];
    }
  | {
      type: 'bar_chart_stats';
      title: string;
      unit: string;
      items: { label: string; value: number; color: string }[];
    }
  | {
      type: 'vn_money';
      bills: number[];
    }
  | {
      type: 'angle_diagram';
      kind: 'acute' | 'right' | 'obtuse' | 'straight';
    }
  | {
      type: 'quad_shape';
      shape: 'parallelogram' | 'rhombus';
      labels: Record<string, string>;
    }
  | {
      type: 'solid_3d';
      shape: 'cylinder' | 'sphere' | 'polyline';
      labels?: string[];
    };

export type TopicCategory = 'Số học' | 'Hình học' | 'Đại lượng' | 'Giải toán' | 'Thống kê';

export interface TopicDefinition {
  id: string;
  grade: GradeLevel;
  semester: 1 | 2;
  textbookUnit: string;
  category: TopicCategory;
  title: string;
  shortTitle: string;
  description: string;
  icon: string;
  accent: 'teal' | 'amber' | 'coral' | 'sky' | 'emerald';
  sampleFormula: string;
}

export interface WorkedExample {
  problem: string;
  steps: string[];
  answer: string;
}

export interface TopicLessonGuide {
  topicId: string;
  objectives: string[];
  keyPoints: { title: string; detail: string; formula?: string }[];
  examples: WorkedExample[];
  tips: string[];
}

export interface MathQuestion {
  id: string;
  grade: GradeLevel;
  topicId: string;
  topicTitle: string;
  difficulty?: Difficulty;
  prompt: string;
  subPrompt?: string;
  inputKind: InputKind;
  options?: string[];
  correctAnswer: string;
  /** Acceptable equivalent answers (e.g., "2,5" and "2.5") */
  acceptedAnswers: string[];
  unit?: string;
  hint: string;
  steps: string[];
  visualAid?: VisualAid;
}

export interface QuestionAttempt {
  questionId: string;
  topicId: string;
  topicTitle: string;
  prompt: string;
  userAnswer: string;
  correctAnswer: string;
  isCorrect: boolean;
  usedHint: boolean;
  steps: string[];
}

export interface StudySessionRecord {
  id: string;
  timestamp: string;
  mode: 'practice' | 'exam' | 'review';
  grade: GradeLevel;
  difficulty?: Difficulty;
  topicId?: string;
  topicTitle: string;
  totalQuestions: number;
  correctCount: number;
  starsEarned: number;
  durationSec: number;
  mistakes: QuestionAttempt[];
}

export interface TopicStats {
  attempted: number;
  correct: number;
  lastPracticed?: string;
}

export interface StudentProfile {
  id: string;
  name: string;
  avatar: 'owl' | 'fox' | 'panda' | 'rabbit' | 'bear' | 'cat';
  grade: GradeLevel;
  stars: number;
  xp: number;
  streakDays: number;
  lastStudyDate?: string; // YYYY-MM-DD
  studyDates: string[];   // Unique YYYY-MM-DD dates studied
  /** Daily study time in seconds keyed by YYYY-MM-DD */
  studyTimeByDate: Record<string, number>;
  /** Parent-configured daily study goal in minutes */
  dailyStudyGoalMin: number;
  /** Whether to show an eye-rest reminder when daily goal is reached */
  studyReminderEnabled: boolean;
  bestCombo: number;
  perfectSessions: number;
  examsCompleted: number;
  topicStats: Record<string, TopicStats>;
  completedLectures: string[];
  unlockedBadges: string[];
  sessions: StudySessionRecord[];
}

export interface AppState {
  version: number;
  activeProfileId: string;
  soundEnabled: boolean;
  parentGateEnabled: boolean;
  /** UI zoom percentage: 85, 95, 100, 110 */
  uiScale: number;
  profiles: StudentProfile[];
}

export interface BadgeDefinition {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
  check: (profile: StudentProfile) => boolean;
}
