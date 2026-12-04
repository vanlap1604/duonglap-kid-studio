import { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Eye,
  GraduationCap,
  Lightbulb,
  Loader2,
  Play,
  Printer,
  Sparkles,
  Square,
  Star,
  Target,
  Volume2,
  XCircle,
} from 'lucide-react';
import { checkAnswer, generatePracticeSet } from '../engine/generator';
import { LECTURE_EXTRAS } from '../engine/lectureExtras';
import { getLessonGuide } from '../engine/lessons';
import { sound } from '../engine/sound';
import { VietnameseLectureSpeaker } from '../engine/speech';
import type { MathQuestion, TopicDefinition } from '../types/math';
import { MascotOwl } from './Avatars';
import { VisualAid } from './VisualAid';

interface LecturePlayerViewProps {
  topic: TopicDefinition;
  alreadyCompleted: boolean;
  onBack: () => void;
  onCompleteLecture: (topicId: string) => void;
  onStartPractice: (topic: TopicDefinition) => void;
  onOpenWorksheet: (topic: TopicDefinition) => void;
}

const SLIDE_TITLES = [
  '1. Khởi động',
  '2. Kiến thức',
  '3. Ví dụ mẫu',
  '4. Mẹo & Lưu ý',
  '5. Kiểm tra nhanh',
];

export function LecturePlayerView({
  topic,
  alreadyCompleted,
  onBack,
  onCompleteLecture,
  onStartPractice,
  onOpenWorksheet,
}: LecturePlayerViewProps) {
  const lesson = getLessonGuide(topic.id);
  const extra = LECTURE_EXTRAS[topic.id];

  const [slideIdx, setSlideIdx] = useState(0);
  const [revealedSteps, setRevealedSteps] = useState<Record<number, number>>({ 0: 1, 1: 0 });
  const [speechState, setSpeechState] = useState<'idle' | 'loading' | 'speaking'>('idle');
  const [voiceLabel, setVoiceLabel] = useState<string>('');
  const [speechError, setSpeechError] = useState<string | null>(null);
  const speakerRef = useRef<VietnameseLectureSpeaker | null>(null);

  // Slide 5 quick-check 2 warm-up questions
  const [checkQuestions] = useState<MathQuestion[]>(() => generatePracticeSet(topic.id, 2, 'easy'));
  const [checkAnswers, setCheckAnswers] = useState<Record<number, string>>({});
  const [lectureFinished, setLectureFinished] = useState(alreadyCompleted);

  function getSpeaker(): VietnameseLectureSpeaker {
    if (!speakerRef.current) {
      speakerRef.current = new VietnameseLectureSpeaker();
    }
    return speakerRef.current;
  }

  function stopSpeech() {
    speakerRef.current?.stop();
    setSpeechState('idle');
  }

  useEffect(() => {
    return () => {
      speakerRef.current?.stop();
    };
  }, []);

  function getSlideNarrationText(idx: number): string {
    if (!lesson) return `Xin chào con! Hôm nay cô trò mình cùng học bài ${topic.title}.`;
    if (idx === 0) {
      return `Xin chào con yêu quý! Hôm nay cô trò mình cùng tìm hiểu bài ${topic.title}. ${extra?.introStory ?? topic.description}. Sau bài học này, con sẽ nắm vững các mục tiêu sau: ${lesson.objectives.join('. ')}.`;
    }
    if (idx === 1) {
      return `Bây giờ chúng mình cùng nhìn lên bảng xanh để nhớ kiến thức trọng tâm nhé! ${lesson.keyPoints.map((kp, i) => `Ý thứ ${i + 1}: ${kp.title}. ${kp.detail}${kp.formula ? `. Công thức cần nhớ: ${kp.formula}` : ''}`).join('. ')}.`;
    }
    if (idx === 2) {
      return `Để hiểu thật rõ bài, cô mời con cùng xem ví dụ minh họa từng bước nhé! ${lesson.examples
        .map((ex, i) => `Ví dụ ${i + 1}: ${ex.problem}. Các bước giải như sau: ${ex.steps.join('. ')}. Đáp số là ${ex.answer}.`)
        .join(' ')}`;
    }
    if (idx === 3) {
      return `Cô chia sẻ với con một vài bí kíp tính nhanh thật hay nhé: ${lesson.tips.join('. ')}. Bên cạnh đó, con nhớ tránh lỗi hay nhầm này nhé: ${extra?.commonMistake ?? 'Hãy đọc thật kỹ đề bài và kiểm tra lại kết quả sau khi làm xong.'}`;
    }
    return 'Tuyệt vời lắm! Bây giờ là phần kiểm tra nhanh hiểu bài. Con hãy tự tin trả lời 2 câu hỏi nhỏ ở dưới đây để hoàn thành bài giảng và nhận 5 sao thưởng nhé!';
  }

  function handleToggleSpeak() {
    if (speechState !== 'idle') {
      stopSpeech();
      return;
    }
    setSpeechError(null);
    const text = getSlideNarrationText(slideIdx);
    void getSpeaker().speak(text, {
      onLoading: () => setSpeechState('loading'),
      onStart: (label) => {
        setVoiceLabel(label);
        setSpeechState('speaking');
      },
      onEnd: () => setSpeechState('idle'),
      onError: (msg) => {
        setSpeechState('idle');
        setSpeechError(msg);
      },
    });
  }

  function goToSlide(nextIdx: number) {
    stopSpeech();
    setSpeechError(null);
    sound.click();
    setSlideIdx(Math.max(0, Math.min(SLIDE_TITLES.length - 1, nextIdx)));
  }

  function handleSelectQuickCheck(qIndex: number, opt: string) {
    if (checkAnswers[qIndex]) return;
    const q = checkQuestions[qIndex];
    const ok = checkAnswer(q, opt);
    if (ok) sound.correct();
    else sound.wrong();

    const nextAnswers = { ...checkAnswers, [qIndex]: opt };
    setCheckAnswers(nextAnswers);

    if (Object.keys(nextAnswers).length === checkQuestions.length && !lectureFinished) {
      setLectureFinished(true);
      onCompleteLecture(topic.id);
      sound.victory();
    }
  }

  const allChecked = Object.keys(checkAnswers).length === checkQuestions.length;

  return (
    <div className="lecture-player-shell">
      {/* Top Action Header */}
      <div className="practice-header">
        <button
          id="btn-back-lecture"
          className="btn btn-secondary btn-sm"
          onClick={() => {
            stopSpeech();
            onBack();
          }}
        >
          <ArrowLeft size={16} />
          <span>Quay lại</span>
        </button>

        <div className="practice-meta-group">
          <span className="topic-tag">
            <GraduationCap size={14} /> Lớp {topic.grade} • {topic.textbookUnit} • {topic.category}
          </span>
          <button
            id="btn-speak-slide"
            className={`btn btn-sm ${speechState === 'speaking' ? 'btn-coral' : 'btn-amber'}`}
            onClick={handleToggleSpeak}
            title="Nghe cô giáo đọc bài giảng bằng giọng nữ miền Bắc truyền cảm"
          >
            {speechState === 'loading' ? (
              <Loader2 size={15} className="spin-icon" />
            ) : speechState === 'speaking' ? (
              <Square size={14} fill="currentColor" />
            ) : (
              <Volume2 size={15} />
            )}
            <span>
              {speechState === 'loading'
                ? 'Đang tải giọng cô giáo...'
                : speechState === 'speaking'
                  ? `Dừng đọc (${voiceLabel || 'Nữ miền Bắc'})`
                  : 'Cô giáo đọc bài (Nữ miền Bắc)'}
            </span>
          </button>
        </div>
      </div>

      {speechError && (
        <div className="speech-notice-banner" role="alert">
          <AlertTriangle size={17} color="#D97706" style={{ flexShrink: 0 }} />
          <span>{speechError}</span>
        </div>
      )}

      {/* 5-Step Classroom Slide Stepper */}
      <div className="lecture-stepper" role="tablist" aria-label="Các phần bài giảng">
        {SLIDE_TITLES.map((label, idx) => (
          <button
            key={label}
            id={`lecture-step-${idx + 1}`}
            type="button"
            role="tab"
            aria-selected={slideIdx === idx}
            className={`lecture-step-btn ${slideIdx === idx ? 'active' : idx < slideIdx ? 'done' : ''}`}
            onClick={() => goToSlide(idx)}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Slide Stage Card */}
      <div className="card lecture-stage-card" key={slideIdx}>
        {/* SLIDE 1: KHỞI ĐỘNG & MỤC TIÊU */}
        {slideIdx === 0 && (
          <div className="lecture-slide-body">
            <div className="teacher-bubble-row">
              <MascotOwl mood="happy" size={78} />
              <div className="teacher-speech-bubble">
                <div className="teacher-name-tag">Cú Mèo giảng bài • {topic.title}</div>
                <p style={{ margin: '4px 0 0', fontSize: '0.96rem' }}>
                  {extra?.introStory ?? topic.description}
                </p>
              </div>
            </div>

            {extra?.visualAid && (
              <div className="visual-aid-stage" style={{ marginBottom: 16 }}>
                <VisualAid aid={extra.visualAid} revealed />
              </div>
            )}

            {lesson && (
              <div className="lecture-subbox">
                <h2 className="lesson-block-title">
                  <Target size={19} color="#0D9488" />
                  <span>Sau bài giảng này, con sẽ nắm vững:</span>
                </h2>
                <ul className="lesson-checklist">
                  {lesson.objectives.map((obj, i) => (
                    <li key={i}>
                      <CheckCircle2 size={17} color="#16A34A" style={{ flexShrink: 0, marginTop: 2 }} />
                      <span>{obj}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        {/* SLIDE 2: BẢNG KIẾN THỨC TRỌNG TÂM & CÔNG THỨC */}
        {slideIdx === 1 && lesson && (
          <div className="lecture-slide-body">
            <div className="chalkboard-panel">
              <div className="chalkboard-title">
                <BookOpen size={19} />
                <span>BẢNG KIẾN THỨC TRỌNG TÂM — {topic.shortTitle.toUpperCase()}</span>
              </div>
              <div className="chalkboard-points">
                {lesson.keyPoints.map((kp, i) => (
                  <div key={i} className="chalkboard-item">
                    <div className="chalkboard-item-title">
                      {i + 1}. {kp.title}
                    </div>
                    <div className="chalkboard-item-detail">{kp.detail}</div>
                    {kp.formula && <div className="chalkboard-formula">{kp.formula}</div>}
                  </div>
                ))}
              </div>
            </div>

            {extra?.referenceTable && (
              <div className="lecture-subbox" style={{ marginTop: 14 }}>
                <h3 style={{ margin: '0 0 8px', fontSize: '0.96rem', color: 'var(--teal-700)' }}>
                  📋 {extra.referenceTable.title}
                </h3>
                <div style={{ overflowX: 'auto' }}>
                  <table className="lecture-ref-table">
                    <thead>
                      <tr>
                        {extra.referenceTable.headers.map((h) => (
                          <th key={h}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {extra.referenceTable.rows.map((row, ri) => (
                        <tr key={ri}>
                          {row.map((cell, ci) => (
                            <td key={ci}>{cell}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}

        {/* SLIDE 3: VÍ DỤ MINH HỌA GIẢI TỪNG BƯỚC TƯƠNG TÁC */}
        {slideIdx === 2 && lesson && (
          <div className="lecture-slide-body">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10, marginBottom: 12 }}>
              <h2 className="lesson-block-title" style={{ margin: 0 }}>
                <Sparkles size={19} color="#EA580C" />
                <span>Ví dụ minh họa giải từng bước</span>
              </h2>
              <button
                id="btn-reveal-all-examples"
                className="btn btn-secondary btn-sm"
                onClick={() => {
                  sound.click();
                  const full: Record<number, number> = {};
                  lesson.examples.forEach((ex, i) => {
                    full[i] = ex.steps.length;
                  });
                  setRevealedSteps(full);
                }}
              >
                <Eye size={15} />
                <span>Hiện toàn bộ lời giải</span>
              </button>
            </div>

            <div className="examples-list">
              {lesson.examples.map((ex, exIdx) => {
                const shown = revealedSteps[exIdx] ?? 0;
                const isComplete = shown >= ex.steps.length;
                return (
                  <div key={exIdx} className="worked-example-card" style={{ padding: '14px 16px' }}>
                    <div className="example-header" style={{ marginBottom: 10 }}>
                      <span className="example-badge">Ví dụ {exIdx + 1}</span>
                      <span className="example-problem" style={{ fontSize: '1rem' }}>
                        {ex.problem}
                      </span>
                    </div>

                    {shown > 0 && (
                      <ol className="steps-list" style={{ marginBottom: 10 }}>
                        {ex.steps.slice(0, shown).map((st, si) => (
                          <li key={si} className="step-reveal-item">
                            {st}
                          </li>
                        ))}
                      </ol>
                    )}

                    {isComplete ? (
                      <div className="example-answer">
                        ✅ Đáp số: <strong>{ex.answer}</strong>
                      </div>
                    ) : (
                      <button
                        type="button"
                        className="btn btn-primary btn-sm"
                        onClick={() => {
                          sound.click();
                          setRevealedSteps((prev) => ({
                            ...prev,
                            [exIdx]: (prev[exIdx] ?? 0) + 1,
                          }));
                        }}
                      >
                        <span>
                          {shown === 0
                            ? 'Xem bước 1'
                            : `Xem bước tiếp theo (${shown + 1}/${ex.steps.length})`}
                        </span>
                        <ArrowRight size={15} />
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* SLIDE 4: MẸO TÍNH NHANH & LỖI SAI HAY GẶP */}
        {slideIdx === 3 && lesson && (
          <div className="lecture-slide-body">
            <div className="tips-vs-trap-grid">
              <div className="tip-do-card">
                <h2 className="lesson-block-title" style={{ color: '#15803D' }}>
                  <Lightbulb size={20} color="#16A34A" />
                  <span>Bí kíp & Mẹo tính nhanh</span>
                </h2>
                <ul className="lesson-checklist" style={{ color: '#14532D' }}>
                  {lesson.tips.map((tip, i) => (
                    <li key={i}>
                      <CheckCircle2 size={17} color="#16A34A" style={{ flexShrink: 0, marginTop: 2 }} />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="tip-avoid-card">
                <h2 className="lesson-block-title" style={{ color: '#BE123C' }}>
                  <AlertTriangle size={20} color="#E11D48" />
                  <span>Lỗi hay nhầm cần tránh</span>
                </h2>
                <p style={{ margin: 0, fontSize: '0.94rem', color: '#881337', fontWeight: 600 }}>
                  {extra?.commonMistake ??
                    'Đọc thật kỹ yêu cầu đề bài, chú ý đơn vị đo và luôn kiểm tra lại kết quả sau khi tính xong!'}
                </p>
              </div>
            </div>

            <div className="teacher-bubble-row" style={{ marginTop: 16 }}>
              <MascotOwl mood="cheering" size={64} />
              <div className="teacher-speech-bubble">
                <strong>Sẵn sàng chưa con?</strong> Chuyển sang trang cuối để làm nhanh <strong>2 câu hỏi nhỏ</strong> kiểm tra hiểu bài và nhận thưởng <strong>+5 ★</strong> ngay nhé!
              </div>
            </div>
          </div>
        )}

        {/* SLIDE 5: KIỂM TRA NHANH 2 CÂU HIỂU BÀI */}
        {slideIdx === 4 && (
          <div className="lecture-slide-body">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10, marginBottom: 12 }}>
              <h2 className="lesson-block-title" style={{ margin: 0 }}>
                <Star size={19} fill="#F59E0B" color="#D97706" />
                <span>Kiểm tra nhanh hiểu bài (2 câu khởi động)</span>
              </h2>
              {lectureFinished && (
                <span className="badge-pill mastered">
                  <CheckCircle2 size={14} /> Đã hoàn thành bài giảng!
                </span>
              )}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {checkQuestions.map((q, qi) => {
                const picked = checkAnswers[qi];
                const isRight = picked ? checkAnswer(q, picked) : false;
                return (
                  <div key={q.id} className="quick-check-card">
                    <div style={{ fontWeight: 800, fontSize: '0.98rem', marginBottom: 8 }}>
                      <span style={{ color: 'var(--teal-700)' }}>Câu {qi + 1}:</span> {q.prompt}
                    </div>
                    {q.visualAid && (
                      <div className="visual-aid-stage" style={{ padding: 12, marginBottom: 10 }}>
                        <VisualAid aid={q.visualAid} revealed={Boolean(picked)} />
                      </div>
                    )}
                    <div className="quick-check-options">
                      {(q.options ?? [q.correctAnswer]).map((opt) => {
                        const isOptRight = checkAnswer(q, opt);
                        let cls = 'btn-secondary';
                        if (picked) {
                          if (isOptRight) cls = 'btn-primary';
                          else if (picked === opt) cls = 'btn-danger';
                        }
                        return (
                          <button
                            key={opt}
                            type="button"
                            id={`qc-${qi}-${opt}`}
                            className={`btn btn-sm ${cls}`}
                            disabled={Boolean(picked)}
                            onClick={() => handleSelectQuickCheck(qi, opt)}
                          >
                            {opt}
                            {q.unit && !opt.includes(q.unit) && q.inputKind !== 'compare' ? ` ${q.unit}` : ''}
                          </button>
                        );
                      })}
                    </div>
                    {picked && (
                      <div
                        style={{
                          marginTop: 8,
                          fontSize: '0.86rem',
                          fontWeight: 700,
                          color: isRight ? 'var(--emerald-600)' : 'var(--rose-600)',
                          display: 'flex',
                          alignItems: 'center',
                          gap: 6,
                        }}
                      >
                        {isRight ? <CheckCircle2 size={16} /> : <XCircle size={16} />}
                        <span>
                          {isRight
                            ? 'Chính xác! Con đã hiểu bài rất tốt!'
                            : `Đáp án đúng là ${q.correctAnswer}. ${q.steps[q.steps.length - 1] ?? ''}`}
                        </span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {(allChecked || lectureFinished) && (
              <div className="lecture-complete-cta">
                <div>
                  <div style={{ fontWeight: 900, fontSize: '1.05rem', color: '#0F766E' }}>
                    🎉 Chúc mừng con đã hoàn thành bài giảng!
                  </div>
                  <div style={{ fontSize: '0.86rem', color: 'var(--ink-secondary)' }}>
                    Bây giờ con có thể vào luyện tập trực tiếp hoặc in phiếu 20 bài tập ra giấy A4 nhé!
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                  <button
                    id="btn-lecture-to-practice"
                    className="btn btn-coral"
                    onClick={() => {
                      stopSpeech();
                      onStartPractice(topic);
                    }}
                  >
                    <Play size={17} fill="currentColor" />
                    <span>Luyện tập ngay (10 câu)</span>
                  </button>
                  <button
                    id="btn-lecture-to-worksheet"
                    className="btn btn-amber"
                    onClick={() => {
                      stopSpeech();
                      onOpenWorksheet(topic);
                    }}
                  >
                    <Printer size={17} />
                    <span>In phiếu 20 bài (A4)</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Bottom Prev / Next Navigation */}
        <div className="lecture-nav-footer">
          <button
            id="btn-slide-prev"
            className="btn btn-secondary"
            disabled={slideIdx === 0}
            onClick={() => goToSlide(slideIdx - 1)}
          >
            <ArrowLeft size={17} />
            <span>Trang trước</span>
          </button>

          <span style={{ fontWeight: 800, fontSize: '0.88rem', color: 'var(--ink-muted)' }}>
            Trang {slideIdx + 1} / {SLIDE_TITLES.length}
          </span>

          {slideIdx < SLIDE_TITLES.length - 1 ? (
            <button
              id="btn-slide-next"
              className="btn btn-primary"
              onClick={() => goToSlide(slideIdx + 1)}
            >
              <span>Trang tiếp theo</span>
              <ArrowRight size={17} />
            </button>
          ) : (
            <button
              id="btn-finish-lecture-practice"
              className="btn btn-coral"
              onClick={() => {
                stopSpeech();
                if (!lectureFinished) {
                  setLectureFinished(true);
                  onCompleteLecture(topic.id);
                }
                onStartPractice(topic);
              }}
            >
              <Play size={16} fill="currentColor" />
              <span>Vào luyện tập</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
