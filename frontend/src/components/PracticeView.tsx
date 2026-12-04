import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  Delete,
  Flame,
  HelpCircle,
  Keyboard,
  LayoutGrid,
  RotateCcw,
  Star,
  Timer,
  XCircle,
} from 'lucide-react';
import {
  BADGES,
  ENCOURAGE_MESSAGES,
  PRAISE_MESSAGES,
  pickRandomMessage,
} from '../engine/gamification';
import { checkAnswer } from '../engine/generator';
import { sound } from '../engine/sound';
import type { GradeLevel, MathQuestion, QuestionAttempt } from '../types/math';
import { MascotOwl } from './Avatars';
import { VisualAid } from './VisualAid';

export interface ActiveSessionConfig {
  mode: 'practice' | 'exam' | 'review';
  grade: GradeLevel;
  topicId?: string;
  title: string;
  questions: MathQuestion[];
  timeLimitSec?: number;
}

export interface CompletedSessionPayload {
  mode: 'practice' | 'exam' | 'review';
  grade: GradeLevel;
  topicId?: string;
  topicTitle: string;
  attempts: QuestionAttempt[];
  starsEarned: number;
  xpEarned: number;
  bestCombo: number;
  durationSec: number;
}

interface PracticeViewProps {
  session: ActiveSessionConfig;
  onExit: () => void;
  onComplete: (payload: CompletedSessionPayload) => string[]; // returns newly unlocked badge IDs
  onReplay: () => void;
}

const CHOICE_LETTERS = ['A', 'B', 'C', 'D'];

export function PracticeView({
  session,
  onExit,
  onComplete,
  onReplay,
}: PracticeViewProps) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answerModeOverride, setAnswerModeOverride] = useState<'choice' | 'type' | null>(null);
  const [typedValue, setTypedValue] = useState('');
  const [selectedChoice, setSelectedChoice] = useState<string | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [isCurrentCorrect, setIsCurrentCorrect] = useState(false);
  const [feedbackMsg, setFeedbackMsg] = useState('');
  const [showStepsWhenRight, setShowStepsWhenRight] = useState(false);

  const [combo, setCombo] = useState(0);
  const [bestCombo, setBestCombo] = useState(0);
  const [starsEarned, setStarsEarned] = useState(0);
  const [attempts, setAttempts] = useState<QuestionAttempt[]>([]);
  const [finished, setFinished] = useState(false);
  const [newBadges, setNewBadges] = useState<string[]>([]);

  const [startTimeMs] = useState(() => Date.now());
  const [elapsedSec, setElapsedSec] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const question = session.questions[currentIdx];
  const canTypeAnswer = question && (question.inputKind === 'number' || question.inputKind === 'fraction');

  const defaultAnswerMode: 'choice' | 'type' = !question
    ? 'choice'
    : question.inputKind === 'choice' || question.inputKind === 'compare' || !question.options
      ? question.options
        ? 'choice'
        : 'type'
      : session.grade >= 3 && session.mode !== 'exam'
        ? 'type'
        : 'choice';

  const answerMode = canTypeAnswer && question.options ? (answerModeOverride ?? defaultAnswerMode) : defaultAnswerMode;

  useEffect(() => {
    if (answerMode === 'type' && !submitted && !finished) {
      inputRef.current?.focus();
    }
  }, [answerMode, currentIdx, submitted, finished]);

  // Timer tick
  useEffect(() => {
    if (finished) return;
    const id = window.setInterval(() => {
      const sec = Math.floor((Date.now() - startTimeMs) / 1000);
      setElapsedSec(sec);
    }, 500);
    return () => window.clearInterval(id);
  }, [finished, startTimeMs]);

  const remainingSec = useMemo(() => {
    if (!session.timeLimitSec) return null;
    return Math.max(0, session.timeLimitSec - elapsedSec);
  }, [session.timeLimitSec, elapsedSec]);

  // Auto-finish if timed exam hits 0
  useEffect(() => {
    if (remainingSec === 0 && !finished && session.mode === 'exam') {
      finishSession(attempts, starsEarned, bestCombo);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [remainingSec]);

  function finishSession(finalAttempts: QuestionAttempt[], finalStars: number, finalBestCombo: number) {
    if (finished) return;
    const durationSec = Math.max(1, Math.floor((Date.now() - startTimeMs) / 1000));
    const correctCount = finalAttempts.filter((a) => a.isCorrect).length;
    const bonusStars =
      session.mode === 'exam' && correctCount >= Math.ceil(session.questions.length * 0.8)
        ? 10
        : correctCount === session.questions.length
          ? 5
          : 0;
    const totalStars = finalStars + bonusStars;
    const xpEarned = correctCount * 12 + finalBestCombo * 3 + (session.mode === 'exam' ? 20 : 10);

    setStarsEarned(totalStars);
    setFinished(true);
    sound.victory();

    const unlocked = onComplete({
      mode: session.mode,
      grade: session.grade,
      topicId: session.topicId,
      topicTitle: session.title,
      attempts: finalAttempts,
      starsEarned: totalStars,
      xpEarned,
      bestCombo: finalBestCombo,
      durationSec,
    });
    setNewBadges(unlocked);
  }

  function submitAnswer(rawAnswer: string) {
    if (submitted || !question) return;
    const trimmed = rawAnswer.trim();
    if (!trimmed) return;

    const correct = checkAnswer(question, trimmed);
    setSubmitted(true);
    setIsCurrentCorrect(correct);

    let nextCombo = combo;
    let nextBest = bestCombo;
    let gainedStars = 0;

    if (correct) {
      nextCombo = combo + 1;
      nextBest = Math.max(bestCombo, nextCombo);
      gainedStars = session.mode === 'exam' ? 3 : showHint ? 1 : 2;
      if (nextCombo >= 3) {
        gainedStars += 1;
        sound.combo();
      } else {
        sound.correct();
      }
      setFeedbackMsg(pickRandomMessage(PRAISE_MESSAGES));
    } else {
      nextCombo = 0;
      sound.wrong();
      setFeedbackMsg(pickRandomMessage(ENCOURAGE_MESSAGES));
    }

    setCombo(nextCombo);
    setBestCombo(nextBest);
    setStarsEarned((s) => s + gainedStars);

    const record: QuestionAttempt = {
      questionId: question.id,
      topicId: question.topicId,
      topicTitle: question.topicTitle,
      prompt: question.prompt,
      userAnswer: trimmed,
      correctAnswer: question.correctAnswer,
      isCorrect: correct,
      usedHint: showHint,
      steps: question.steps,
    };
    setAttempts((prev) => [...prev, record]);
  }

  function handleNext() {
    sound.click();
    if (currentIdx + 1 >= session.questions.length) {
      finishSession(attempts, starsEarned, bestCombo);
      return;
    }
    setCurrentIdx((i) => i + 1);
    setTypedValue('');
    setSelectedChoice(null);
    setShowHint(false);
    setSubmitted(false);
    setShowStepsWhenRight(false);
  }

  // Keyboard shortcuts (Enter for submit/next)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (finished) return;
      if (e.key === 'Enter') {
        if (submitted) {
          e.preventDefault();
          handleNext();
        } else if (answerMode === 'type' && typedValue.trim()) {
          e.preventDefault();
          submitAnswer(typedValue);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  function formatClock(sec: number): string {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  // ==================== SUMMARY VIEW ====================
  if (finished) {
    const correctCount = attempts.filter((a) => a.isCorrect).length;
    const total = session.questions.length;
    const accuracy = Math.round((correctCount / total) * 100);
    const mistakes = attempts.filter((a) => !a.isCorrect);
    const unlockedBadgeObjects = BADGES.filter((b) => newBadges.includes(b.id));

    return (
      <div className="practice-shell">
        <div className="card summary-card">
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 12 }}>
            <MascotOwl mood={accuracy >= 70 ? 'cheering' : 'encouraging'} size={104} />
          </div>
          <h1 style={{ margin: '0 0 6px', fontSize: '1.8rem' }}>
            {accuracy === 100
              ? 'Xuất sắc! Điểm 10 trọn vẹn!'
              : accuracy >= 80
                ? 'Tuyệt vời! Con làm rất tốt!'
                : accuracy >= 50
                  ? 'Cố gắng tốt lắm! Sắp thành thạo rồi!'
                  : 'Hoàn thành bài học! Cùng xem lại lỗi sai nhé!'}
          </h1>
          <p style={{ margin: 0, color: 'var(--ink-secondary)', fontWeight: 600 }}>
            {session.title}
          </p>

          <div className="summary-stats">
            <div className="summary-stat-box">
              <span className="summary-stat-val">
                {correctCount}/{total}
              </span>
              <span className="summary-stat-lbl">Câu đúng ({accuracy}%)</span>
            </div>
            <div className="summary-stat-box">
              <span className="summary-stat-val" style={{ color: '#D97706' }}>
                +{starsEarned} ★
              </span>
              <span className="summary-stat-lbl">Sao thưởng</span>
            </div>
            <div className="summary-stat-box">
              <span className="summary-stat-val" style={{ color: '#EA580C' }}>
                {bestCombo}
              </span>
              <span className="summary-stat-lbl">Chuỗi đúng dài nhất</span>
            </div>
            <div className="summary-stat-box">
              <span className="summary-stat-val" style={{ color: '#0284C7' }}>
                {formatClock(elapsedSec)}
              </span>
              <span className="summary-stat-lbl">Thời gian làm bài</span>
            </div>
          </div>

          {unlockedBadgeObjects.length > 0 && (
            <div
              style={{
                background: 'var(--amber-50)',
                border: '2px solid #FCD34D',
                borderRadius: 18,
                padding: '16px 20px',
                marginBottom: 20,
              }}
            >
              <div style={{ fontWeight: 800, color: '#92400E', marginBottom: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
                <Award size={20} />
                <span>Mở khóa huy hiệu mới!</span>
              </div>
              <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
                {unlockedBadgeObjects.map((b) => (
                  <span
                    key={b.id}
                    style={{
                      background: '#FFFFFF',
                      border: '2px solid #F59E0B',
                      borderRadius: 999,
                      padding: '6px 14px',
                      fontWeight: 800,
                      color: '#78350F',
                      fontSize: '0.9rem',
                    }}
                  >
                    🏅 {b.title}
                  </span>
                ))}
              </div>
            </div>
          )}

          {mistakes.length > 0 && (
            <div className="mistake-review-list">
              <h3 style={{ margin: '0 0 4px', fontSize: '1.05rem' }}>
                Xem lại {mistakes.length} câu cần lưu ý:
              </h3>
              {mistakes.map((m, i) => (
                <div key={i} className="mistake-item">
                  <div style={{ fontWeight: 800, marginBottom: 6 }}>{m.prompt}</div>
                  <div style={{ fontSize: '0.9rem', display: 'flex', gap: 16, flexWrap: 'wrap', marginBottom: 8 }}>
                    <span style={{ color: 'var(--rose-600)', fontWeight: 700 }}>
                      Con trả lời: {m.userAnswer}
                    </span>
                    <span style={{ color: 'var(--emerald-600)', fontWeight: 800 }}>
                      Đáp án đúng: {m.correctAnswer}
                    </span>
                  </div>
                  <ol className="steps-list" style={{ color: 'var(--ink-secondary)' }}>
                    {m.steps.map((st, idx) => (
                      <li key={idx}>{st}</li>
                    ))}
                  </ol>
                </div>
              ))}
            </div>
          )}

          <div style={{ display: 'flex', justifyContent: 'center', gap: 14, flexWrap: 'wrap', marginTop: 20 }}>
            <button id="btn-replay-session" className="btn btn-primary btn-lg" onClick={onReplay}>
              <RotateCcw size={18} />
              <span>Làm bộ đề mới</span>
            </button>
            <button id="btn-back-home-summary" className="btn btn-secondary btn-lg" onClick={onExit}>
              <ArrowLeft size={18} />
              <span>Về trang chủ</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ==================== ACTIVE QUESTION VIEW ====================
  const progressPct = Math.round(((currentIdx + (submitted ? 1 : 0)) / session.questions.length) * 100);
  const mascotMood = !submitted
    ? showHint
      ? 'thinking'
      : 'happy'
    : isCurrentCorrect
      ? 'cheering'
      : 'encouraging';

  const numpadKeys =
    question.inputKind === 'fraction'
      ? ['1', '2', '3', '4', '5', '/', '6', '7', '8', '9', '0', '⌫']
      : ['1', '2', '3', '4', '5', ',', '6', '7', '8', '9', '0', '⌫'];

  return (
    <div className="practice-shell">
      {/* Header Bar */}
      <div className="practice-header">
        <button id="btn-exit-practice" className="btn btn-secondary btn-sm" onClick={onExit}>
          <ArrowLeft size={16} />
          <span>Thoát</span>
        </button>

        <div className="practice-meta-group">
          {combo >= 2 && (
            <span className="combo-pill">
              <Flame size={16} fill="#F97316" color="#EA580C" />
              Chuỗi {combo}
            </span>
          )}
          {remainingSec !== null ? (
            <span className={`timer-pill ${remainingSec <= 60 ? 'urgent' : ''}`}>
              <Timer size={16} />
              {formatClock(remainingSec)}
            </span>
          ) : (
            <span className="timer-pill">
              <Timer size={16} />
              {formatClock(elapsedSec)}
            </span>
          )}
          <span className="stat-pill stars">
            <Star size={16} fill="#F59E0B" color="#D97706" />
            +{starsEarned}
          </span>
        </div>
      </div>

      {/* Progress Track */}
      <div style={{ marginBottom: 18 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.86rem', fontWeight: 800, color: 'var(--ink-secondary)', marginBottom: 6 }}>
          <span>{session.title}</span>
          <span>
            Câu {currentIdx + 1} / {session.questions.length}
          </span>
        </div>
        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${progressPct}%` }} />
        </div>
      </div>

      {/* Main Question Card */}
      <div className="card question-card" key={question.id}>
        <div className="question-top-row">
          <span className="topic-tag">
            Lớp {question.grade} • {question.topicTitle}
          </span>
          {canTypeAnswer && question.options && !submitted && (
            <button
              id="btn-toggle-input-mode"
              className="btn btn-secondary btn-sm"
              onClick={() => {
                sound.click();
                setAnswerModeOverride(answerMode === 'choice' ? 'type' : 'choice');
              }}
            >
              {answerMode === 'choice' ? (
                <>
                  <Keyboard size={15} />
                  <span>Tự nhập đáp án</span>
                </>
              ) : (
                <>
                  <LayoutGrid size={15} />
                  <span>Chọn trắc nghiệm</span>
                </>
              )}
            </button>
          )}
        </div>

        <div className="question-prompt-wrap">
          <MascotOwl mood={mascotMood} size={74} />
          <h2 className="question-prompt">{question.prompt}</h2>
        </div>

        {question.visualAid && (
          <div className="visual-aid-stage">
            <VisualAid aid={question.visualAid} revealed={submitted} />
          </div>
        )}

        {/* Hint Box */}
        {showHint && !submitted && (
          <div className="hint-box">
            <HelpCircle size={20} style={{ flexShrink: 0, marginTop: 2 }} />
            <div>
              <strong>Gợi ý từ Cú Mèo:</strong> {question.hint}
            </div>
          </div>
        )}

        {/* Answer Input Area */}
        {answerMode === 'choice' && question.options ? (
          <div className={`choices-grid ${question.inputKind === 'compare' ? 'compare-grid' : ''}`}>
            {question.options.map((opt, idx) => {
              const isSelected = selectedChoice === opt;
              const isCorrectOpt = checkAnswer(question, opt);
              let stateClass = '';
              if (submitted) {
                if (isCorrectOpt) stateClass = 'correct';
                else if (isSelected && !isCorrectOpt) stateClass = 'wrong';
              } else if (isSelected) {
                stateClass = 'selected';
              }

              return (
                <button
                  key={opt}
                  id={`choice-opt-${idx}`}
                  className={`choice-btn ${question.inputKind === 'compare' ? 'compare-btn' : ''} ${stateClass}`}
                  disabled={submitted}
                  onClick={() => {
                    setSelectedChoice(opt);
                    submitAnswer(opt);
                  }}
                >
                  {question.inputKind !== 'compare' && (
                    <span className="choice-letter">{CHOICE_LETTERS[idx]}</span>
                  )}
                  <span>
                    {opt}
                    {question.unit && !opt.includes(question.unit) && question.inputKind !== 'compare'
                      ? ` ${question.unit}`
                      : ''}
                  </span>
                </button>
              );
            })}
          </div>
        ) : (
          <div>
            <div className="number-input-box">
              <input
                ref={inputRef}
                id="math-answer-input"
                className="math-input"
                type="text"
                inputMode="decimal"
                placeholder={question.inputKind === 'fraction' ? 'Ví dụ: 3/4' : 'Nhập đáp số...'}
                value={typedValue}
                disabled={submitted}
                onChange={(e) => setTypedValue(e.target.value)}
              />
              {question.unit && <span className="unit-label">{question.unit}</span>}
              {!submitted && (
                <button
                  id="btn-submit-typed"
                  className="btn btn-primary btn-lg"
                  disabled={!typedValue.trim()}
                  onClick={() => submitAnswer(typedValue)}
                >
                  Trả lời
                </button>
              )}
            </div>

            {!submitted && (
              <div className="numpad-grid" aria-label="Bàn phím số hỗ trợ">
                {numpadKeys.map((k) => (
                  <button
                    key={k}
                    type="button"
                    className="numpad-key"
                    onClick={() => {
                      sound.click();
                      if (k === '⌫') {
                        setTypedValue((v) => v.slice(0, -1));
                      } else {
                        setTypedValue((v) => v + k);
                      }
                      inputRef.current?.focus();
                    }}
                  >
                    {k === '⌫' ? <Delete size={18} style={{ verticalAlign: 'middle' }} /> : k}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Feedback & Step-by-step Solution */}
        {submitted && (
          <div className={`feedback-panel ${isCurrentCorrect ? 'correct' : 'wrong'}`}>
            <div className="feedback-title">
              {isCurrentCorrect ? (
                <>
                  <CheckCircle2 size={22} />
                  <span>{feedbackMsg}</span>
                </>
              ) : (
                <>
                  <XCircle size={22} />
                  <span>
                    {feedbackMsg} Đáp án đúng là:{' '}
                    <strong>
                      {question.correctAnswer}
                      {question.unit && !question.correctAnswer.includes(question.unit)
                        ? ` ${question.unit}`
                        : ''}
                    </strong>
                  </span>
                </>
              )}
            </div>

            {isCurrentCorrect && !showStepsWhenRight && (
              <button
                className="btn btn-secondary btn-sm"
                style={{ marginTop: 8 }}
                onClick={() => setShowStepsWhenRight(true)}
              >
                Xem cách giải chi tiết
              </button>
            )}

            {(!isCurrentCorrect || showStepsWhenRight) && (
              <div className="steps-box">
                <h4>Giải thích từng bước:</h4>
                <ol className="steps-list">
                  {question.steps.map((step, i) => (
                    <li key={i}>{step}</li>
                  ))}
                </ol>
              </div>
            )}
          </div>
        )}

        {/* Footer Controls */}
        <div className="practice-actions">
          <div>
            {!submitted && session.mode !== 'exam' && !showHint && (
              <button
                id="btn-show-hint"
                className="btn btn-amber btn-sm"
                onClick={() => {
                  sound.click();
                  setShowHint(true);
                }}
              >
                <HelpCircle size={16} />
                <span>Xem gợi ý</span>
              </button>
            )}
          </div>

          {submitted && (
            <button id="btn-next-question" className="btn btn-primary btn-lg" onClick={handleNext}>
              <span>
                {currentIdx + 1 >= session.questions.length ? 'Xem kết quả' : 'Câu tiếp theo'}
              </span>
              <ArrowRight size={18} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
