import { useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  GraduationCap,
  Lightbulb,
  Play,
  Printer,
  Sparkles,
  Target,
} from 'lucide-react';
import { getLessonGuide } from '../engine/lessons';
import type { Difficulty, StudentProfile, TopicDefinition } from '../types/math';
import { MascotOwl } from './Avatars';

export interface PracticeLaunchOptions {
  topic: TopicDefinition;
  difficulty: Difficulty;
  questionCount: number;
  preferredAnswerMode: 'choice' | 'type';
}

interface TopicDetailViewProps {
  topic: TopicDefinition;
  profile: StudentProfile;
  onBack: () => void;
  onStartPractice: (opts: PracticeLaunchOptions) => void;
  onStartLecture: (topic: TopicDefinition) => void;
  onOpenWorksheet: (topic: TopicDefinition) => void;
}

export function TopicDetailView({
  topic,
  profile,
  onBack,
  onStartPractice,
  onStartLecture,
  onOpenWorksheet,
}: TopicDetailViewProps) {
  const lesson = getLessonGuide(topic.id);
  const stat = profile.topicStats[topic.id];
  const attempted = stat?.attempted ?? 0;
  const accuracy = attempted > 0 ? Math.round((stat.correct / attempted) * 100) : 0;

  const [difficulty, setDifficulty] = useState<Difficulty>('medium');
  const [questionCount, setQuestionCount] = useState<number>(10);
  const [preferredAnswerMode, setPreferredAnswerMode] = useState<'choice' | 'type'>(
    topic.grade >= 3 ? 'type' : 'choice',
  );

  return (
    <div className="topic-detail-shell">
      <div className="practice-header">
        <button id="btn-back-from-detail" className="btn btn-secondary btn-sm" onClick={onBack}>
          <ArrowLeft size={16} />
          <span>Quay lại danh sách</span>
        </button>
        <div className="practice-meta-group">
          <span className="topic-tag">Lớp {topic.grade}</span>
          {attempted > 0 && (
            <span className={`badge-pill ${accuracy >= 85 ? 'mastered' : accuracy < 70 ? 'weak' : 'learning'}`}>
              Đã làm {attempted} câu • Đúng {accuracy}%
            </span>
          )}
        </div>
      </div>

      {/* Topic Title Banner */}
      <div className="card lesson-hero-card">
        <MascotOwl mood="happy" size={68} />
        <div style={{ flex: 1 }}>
          <h1 style={{ margin: '0 0 4px', fontSize: '1.42rem', fontWeight: 800 }}>
            {topic.title}
          </h1>
          <p style={{ margin: 0, color: 'var(--ink-secondary)', fontSize: '0.92rem' }}>
            {topic.description}
          </p>
        </div>
        <span className="topic-formula-chip">{topic.sampleFormula}</span>
      </div>

      <div className="lesson-two-col">
        {/* Left: Detailed Study Guide */}
        <div className="lesson-content-col">
          {lesson && (
            <>
              {/* Learning Objectives */}
              <div className="card compact-card">
                <h2 className="lesson-block-title">
                  <Target size={19} color="#0D9488" />
                  <span>Mục tiêu bài học</span>
                </h2>
                <ul className="lesson-checklist">
                  {lesson.objectives.map((obj, idx) => (
                    <li key={idx}>
                      <CheckCircle2 size={16} color="#16A34A" style={{ flexShrink: 0, marginTop: 3 }} />
                      <span>{obj}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Key Points & Formulas */}
              <div className="card compact-card">
                <h2 className="lesson-block-title">
                  <BookOpen size={19} color="#0284C7" />
                  <span>Kiến thức cần nhớ & Công thức</span>
                </h2>
                <div className="key-points-list">
                  {lesson.keyPoints.map((kp, idx) => (
                    <div key={idx} className="key-point-box">
                      <div className="key-point-title">{kp.title}</div>
                      <div className="key-point-detail">{kp.detail}</div>
                      {kp.formula && <div className="formula-highlight">{kp.formula}</div>}
                    </div>
                  ))}
                </div>
              </div>

              {/* Worked Examples */}
              <div className="card compact-card">
                <h2 className="lesson-block-title">
                  <Sparkles size={19} color="#EA580C" />
                  <span>Ví dụ minh họa từng bước</span>
                </h2>
                <div className="examples-list">
                  {lesson.examples.map((ex, idx) => (
                    <div key={idx} className="worked-example-card">
                      <div className="example-header">
                        <span className="example-badge">Ví dụ {idx + 1}</span>
                        <span className="example-problem">{ex.problem}</span>
                      </div>
                      <ol className="steps-list" style={{ marginTop: 8 }}>
                        {ex.steps.map((s, si) => (
                          <li key={si}>{s}</li>
                        ))}
                      </ol>
                      <div className="example-answer">
                        Đáp số: <strong>{ex.answer}</strong>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick Tips */}
              <div className="hint-box" style={{ marginBottom: 0 }}>
                <Lightbulb size={20} style={{ flexShrink: 0, marginTop: 2 }} />
                <div>
                  <strong>Mẹo tính nhanh & Lưu ý hay nhầm:</strong>
                  <ul style={{ margin: '6px 0 0', paddingLeft: 18 }}>
                    {lesson.tips.map((tip, idx) => (
                      <li key={idx} style={{ marginBottom: 4 }}>
                        {tip}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Right: Practice Setup Panel */}
        <aside className="lesson-setup-col">
          <div className="card compact-card setup-sticky-card">
            <h2 style={{ margin: '0 0 12px', fontSize: '1.1rem', fontWeight: 800 }}>
              Thiết lập bài luyện tập
            </h2>

            <div className="setup-group">
              <label className="setup-label">1. Chọn mức độ</label>
              <div className="setup-options-col">
                {(
                  [
                    { id: 'easy', label: 'Cơ bản (Dễ)', desc: 'Ưu tiên trắc nghiệm 4 đáp án trực quan' },
                    { id: 'medium', label: 'Tiêu chuẩn (Vừa)', desc: 'Đúng chuẩn sách giáo khoa Tiểu học' },
                    { id: 'hard', label: 'Nâng cao (Thử thách)', desc: 'Thêm câu hỏi 2 bước & suy luận' },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    id={`diff-${opt.id}`}
                    className={`setup-choice-card ${difficulty === opt.id ? 'active' : ''}`}
                    onClick={() => setDifficulty(opt.id)}
                  >
                    <span className="setup-choice-title">{opt.label}</span>
                    <span className="setup-choice-desc">{opt.desc}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="setup-group">
              <label className="setup-label">2. Số lượng câu hỏi</label>
              <div className="setup-pill-row">
                {[5, 10, 15, 20].map((cnt) => (
                  <button
                    key={cnt}
                    type="button"
                    className={`btn btn-sm ${questionCount === cnt ? 'btn-primary' : 'btn-secondary'}`}
                    style={{ flex: 1, padding: '8px 6px' }}
                    onClick={() => setQuestionCount(cnt)}
                  >
                    {cnt}
                  </button>
                ))}
              </div>
            </div>

            <div className="setup-group">
              <label className="setup-label">3. Cách trả lời mặc định</label>
              <div className="setup-pill-row">
                <button
                  type="button"
                  className={`btn btn-sm ${preferredAnswerMode === 'choice' ? 'btn-primary' : 'btn-secondary'}`}
                  style={{ flex: 1 }}
                  onClick={() => setPreferredAnswerMode('choice')}
                >
                  Trắc nghiệm
                </button>
                <button
                  type="button"
                  className={`btn btn-sm ${preferredAnswerMode === 'type' ? 'btn-primary' : 'btn-secondary'}`}
                  style={{ flex: 1 }}
                  onClick={() => setPreferredAnswerMode('type')}
                >
                  Tự nhập số
                </button>
              </div>
            </div>

            <button
              id="btn-launch-practice"
              className="btn btn-coral btn-lg"
              style={{ width: '100%', marginTop: 6 }}
              onClick={() =>
                onStartPractice({
                  topic,
                  difficulty,
                  questionCount,
                  preferredAnswerMode,
                })
              }
            >
              <Play size={18} fill="currentColor" />
              <span>Bắt đầu làm bài ({questionCount} câu)</span>
            </button>

            <button
              id="btn-open-lecture-detail"
              type="button"
              className="btn btn-primary"
              style={{ width: '100%', marginTop: 10 }}
              onClick={() => onStartLecture(topic)}
            >
              <GraduationCap size={17} />
              <span>Nghe bài giảng tương tác (5 trang)</span>
            </button>

            <button
              id="btn-open-worksheet-detail"
              type="button"
              className="btn btn-amber"
              style={{ width: '100%', marginTop: 10 }}
              onClick={() => onOpenWorksheet(topic)}
            >
              <Printer size={17} />
              <span>In phiếu 20 bài tập (Giấy A4)</span>
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}
