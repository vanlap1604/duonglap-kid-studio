import { describe, expect, it } from 'vitest';
import { GRADES, TOPICS } from './curriculum';
import {
  checkAnswer,
  generateExamSet,
  generatePracticeSet,
  generateQuestionForTopic,
  generateWorksheet20,
} from './generator';
import { LECTURE_EXTRAS } from './lectureExtras';
import { getLessonGuide } from './lessons';
import { evaluateNewBadges, getLevelInfo, updateDailyStreak } from './gamification';
import { formatVietnameseMathForSpeech } from './speech';
import { createDefaultProfile } from './storage';

describe('Detailed Lesson Guides & Interactive Lectures (Grades 1–5)', () => {
  it('provides complete lesson guide and interactive lecture extras for all 45 topics', () => {
    for (const topic of TOPICS) {
      const lesson = getLessonGuide(topic.id);
      expect(lesson).toBeDefined();
      expect(lesson!.objectives.length).toBeGreaterThanOrEqual(2);
      expect(lesson!.keyPoints.length).toBeGreaterThanOrEqual(1);
      expect(lesson!.examples.length).toBeGreaterThanOrEqual(2);
      expect(lesson!.tips.length).toBeGreaterThanOrEqual(1);

      const extra = LECTURE_EXTRAS[topic.id];
      expect(extra).toBeDefined();
      expect(extra.introStory.length).toBeGreaterThan(15);
      expect(extra.visualAid).toBeDefined();
      expect(extra.commonMistake.length).toBeGreaterThan(10);
    }
  });
});

describe('Math Question Generator (Grades 1–5)', () => {
  it('supports easy, medium, and hard difficulty levels cleanly', () => {
    for (const diff of ['easy', 'medium', 'hard'] as const) {
      const qs = generatePracticeSet('g3_geometry', 6, diff);
      expect(qs).toHaveLength(6);
      for (const q of qs) {
        expect(checkAnswer(q, q.correctAnswer)).toBe(true);
      }
    }
  });

  it('generates printable 20-exercise worksheets for all 45 topics', () => {
    expect(TOPICS).toHaveLength(45);
    for (const topic of TOPICS) {
      const sheet = generateWorksheet20(topic.id);
      expect(sheet).toHaveLength(20);
      for (const q of sheet) {
        expect(q.grade).toBe(topic.grade);
        expect(q.topicId).toBe(topic.id);
        expect(q.prompt).not.toContain('NaN');
        expect(q.prompt).not.toContain('undefined');
        expect(checkAnswer(q, q.correctAnswer)).toBe(true);
      }
    }
  });

  it('covers all 45 curriculum topics with valid questions, hints, steps, and answers', () => {
    expect(TOPICS).toHaveLength(45);

    for (const topic of TOPICS) {
      for (let i = 0; i < 15; i++) {
        const q = generateQuestionForTopic(topic.id);
        expect(q.grade).toBe(topic.grade);
        expect(q.topicId).toBe(topic.id);
        expect(q.prompt.length).toBeGreaterThan(5);
        expect(q.prompt).not.toContain('NaN');
        expect(q.prompt).not.toContain('undefined');
        expect(q.correctAnswer.length).toBeGreaterThan(0);
        expect(q.correctAnswer).not.toContain('NaN');
        expect(q.hint.length).toBeGreaterThan(5);
        expect(q.steps.length).toBeGreaterThanOrEqual(2);
        expect(checkAnswer(q, q.correctAnswer)).toBe(true);

        if (q.options) {
          expect(q.options.length).toBeGreaterThanOrEqual(3);
          // Options must have no duplicates
          expect(new Set(q.options).size).toBe(q.options.length);
          // At least one option matches the correct answer
          expect(q.options.some((opt) => checkAnswer(q, opt))).toBe(true);
        }
      }
    }
  });

  it('generates full practice and timed exam sets for every grade', () => {
    for (const gradeInfo of GRADES) {
      const exam = generateExamSet(gradeInfo.grade, gradeInfo.examQuestions);
      expect(exam).toHaveLength(gradeInfo.examQuestions);
      expect(exam.every((q) => q.grade === gradeInfo.grade)).toBe(true);
    }

    const practice = generatePracticeSet('g4_fractions_ops', 10);
    expect(practice).toHaveLength(10);
  });

  it('accepts equivalent Vietnamese decimals and equivalent fractions', () => {
    const decQuestion = {
      id: 'test-dec',
      grade: 5 as const,
      topicId: 'g5_decimals_ops',
      topicTitle: 'Test',
      prompt: '1,5 + 2 = ?',
      inputKind: 'number' as const,
      correctAnswer: '3,5',
      acceptedAnswers: ['3,5', '3.5'],
      hint: 'hint',
      steps: ['step 1', 'step 2'],
    };
    expect(checkAnswer(decQuestion, '3,5')).toBe(true);
    expect(checkAnswer(decQuestion, '3.5')).toBe(true);
    expect(checkAnswer(decQuestion, '3.50')).toBe(true);
    expect(checkAnswer(decQuestion, '3,6')).toBe(false);

    const fracQuestion = {
      id: 'test-frac',
      grade: 4 as const,
      topicId: 'g4_fractions_ops',
      topicTitle: 'Test',
      prompt: '1/4 + 1/4 = ?',
      inputKind: 'fraction' as const,
      correctAnswer: '1/2',
      acceptedAnswers: ['1/2', '2/4'],
      hint: 'hint',
      steps: ['step 1', 'step 2'],
    };
    expect(checkAnswer(fracQuestion, '1/2')).toBe(true);
    expect(checkAnswer(fracQuestion, '2/4')).toBe(true);
    expect(checkAnswer(fracQuestion, '3/6')).toBe(true);
    expect(checkAnswer(fracQuestion, '2/3')).toBe(false);
  });
});

describe('Gamification Engine', () => {
  it('computes XP levels, streaks, and badges cleanly', () => {
    const lv1 = getLevelInfo(0);
    expect(lv1.level).toBe(1);

    const lv3 = getLevelInfo(260);
    expect(lv3.level).toBeGreaterThanOrEqual(3);

    const profile = createDefaultProfile('Bé Na', 2, 'fox');
    const day1 = updateDailyStreak(profile, new Date('2026-05-10T10:00:00'));
    expect(day1.streakDays).toBe(1);

    const day2 = updateDailyStreak(
      { ...profile, ...day1 },
      new Date('2026-05-11T10:00:00'),
    );
    expect(day2.streakDays).toBe(2);

    const badges = evaluateNewBadges({
      ...profile,
      stars: 60,
      bestCombo: 5,
      perfectSessions: 1,
      sessions: [
        {
          id: 's1',
          timestamp: new Date().toISOString(),
          mode: 'practice',
          grade: 2,
          topicTitle: 'Test',
          totalQuestions: 10,
          correctCount: 10,
          starsEarned: 25,
          durationSec: 120,
          mistakes: [],
        },
      ],
    });
    expect(badges).toContain('first_steps');
    expect(badges).toContain('combo_5');
    expect(badges).toContain('perfect_1');
    expect(badges).toContain('stars_50');
  });

  it('normalizes math expressions and Vietnamese units cleanly for Northern Vietnamese speech', () => {
    const spoken = formatVietnameseMathForSpeech(
      '✅ Tính: 12 + 5 = 17, 3/4 < 1, diện tích 24 cm² và vận tốc 40 km/giờ (3,5%).',
    );
    expect(spoken).toContain('12 cộng 5 bằng 17');
    expect(spoken).toContain('3 phần 4 bé hơn 1');
    expect(spoken).toContain('24 xăng-ti-mét vuông');
    expect(spoken).toContain('40 ki-lô-mét trên giờ');
    expect(spoken).toContain('3 phẩy 5 phần trăm');
    expect(spoken).not.toContain('✅');
  });

  it('orders every grade strictly from Semester 1 (HK1) to Semester 2 (HK2) with sequential numbering', () => {
    for (const gradeInfo of GRADES) {
      const gradeTopics = TOPICS.filter((t) => t.grade === gradeInfo.grade);
      expect(gradeTopics.length).toBeGreaterThanOrEqual(7);
      let seenHk2 = false;
      gradeTopics.forEach((topic, idx) => {
        expect(topic.title.startsWith(`${gradeInfo.grade}.${idx + 1} `)).toBe(true);
        expect(topic.shortTitle.startsWith(`${gradeInfo.grade}.${idx + 1} `)).toBe(true);
        expect(topic.textbookUnit.startsWith(`HK${topic.semester}`)).toBe(true);
        if (topic.semester === 2) {
          seenHk2 = true;
        } else {
          expect(seenHk2).toBe(false);
        }
      });
    }
  });
});
