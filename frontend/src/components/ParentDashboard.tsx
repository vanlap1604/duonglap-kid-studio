import { useRef, useState } from 'react';
import {
  AlertTriangle,
  ChevronDown,
  ChevronUp,
  Download,
  HardDrive,
  Lock,
  Play,
  RotateCcw,
  ShieldCheck,
  Upload,
} from 'lucide-react';
import { GRADES, TOPICS, getTopicsByGrade } from '../engine/curriculum';
import { getOverallAccuracy, getTotalSolved } from '../engine/gamification';
import type { StorageRuntimeInfo } from '../engine/storage';
import type { AppState, GradeLevel, StudentProfile } from '../types/math';

interface ParentDashboardProps {
  state: AppState;
  profile: StudentProfile;
  runtime: StorageRuntimeInfo;
  onStartWeakReview: (topicIds: string[]) => void;
  onToggleParentGate: () => void;
  onResetProfileProgress: () => void;
  onImportState: (imported: AppState) => void;
}

export function ParentDashboard({
  state,
  profile,
  runtime,
  onStartWeakReview,
  onToggleParentGate,
  onResetProfileProgress,
  onImportState,
}: ParentDashboardProps) {
  // Simple parental multiplication gate (so kids don't accidentally reset progress)
  const [gateChallenge] = useState(() => {
    const a = Math.floor(Math.random() * 5) + 6; // 6..10
    const b = Math.floor(Math.random() * 4) + 6; // 6..9
    return { a, b, answer: a * b };
  });

  const [unlocked, setUnlocked] = useState(!state.parentGateEnabled);
  const [gateInput, setGateInput] = useState('');
  const [gateError, setGateError] = useState(false);

  const [gradeFilter, setGradeFilter] = useState<GradeLevel>(profile.grade);
  const [expandedSessionId, setExpandedSessionId] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [importMsg, setImportMsg] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  if (!unlocked) {
    return (
      <div style={{ maxWidth: 480, margin: '32px auto' }}>
        <div className="card" style={{ textAlign: 'center', padding: 30 }}>
          <div
            style={{
              width: 58,
              height: 58,
              borderRadius: 18,
              background: 'var(--teal-100)',
              color: 'var(--teal-700)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: 14,
            }}
          >
            <Lock size={28} />
          </div>
          <h1 style={{ margin: '0 0 8px', fontSize: '1.4rem' }}>Xác nhận dành cho Phụ huynh</h1>
          <p style={{ margin: '0 0 18px', color: 'var(--ink-secondary)', fontSize: '0.94rem' }}>
            Vui lòng giải phép tính nhanh để mở Góc Phụ Huynh:
          </p>
          <div style={{ fontSize: '1.65rem', fontWeight: 900, color: 'var(--teal-700)', marginBottom: 16 }}>
            {gateChallenge.a} × {gateChallenge.b} = ?
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (Number(gateInput.trim()) === gateChallenge.answer) {
                setUnlocked(true);
                setGateError(false);
              } else {
                setGateError(true);
              }
            }}
            style={{ display: 'flex', gap: 10 }}
          >
            <input
              id="parent-gate-input"
              className="math-input"
              type="number"
              placeholder="Nhập kết quả"
              value={gateInput}
              onChange={(e) => setGateInput(e.target.value)}
              autoFocus
            />
            <button id="btn-unlock-parent" type="submit" className="btn btn-primary">
              Mở khóa
            </button>
          </form>
          {gateError && (
            <p style={{ color: 'var(--rose-600)', fontWeight: 700, fontSize: '0.88rem', marginTop: 10 }}>
              Chưa đúng rồi, phụ huynh thử nhập lại nhé!
            </p>
          )}
        </div>
      </div>
    );
  }

  const totalSolved = getTotalSolved(profile);
  const accuracy = getOverallAccuracy(profile);
  const totalMinutes = Math.round(
    profile.sessions.reduce((sum, s) => sum + s.durationSec, 0) / 60,
  );

  // Rank weak topics across ALL grades
  const weakTopics = TOPICS.map((t) => {
    const st = profile.topicStats[t.id];
    const acc = st && st.attempted > 0 ? Math.round((st.correct / st.attempted) * 100) : null;
    return { topic: t, attempted: st?.attempted ?? 0, accuracy: acc };
  })
    .filter((item) => item.attempted >= 2 && item.accuracy !== null && item.accuracy < 75)
    .sort((a, b) => (a.accuracy ?? 0) - (b.accuracy ?? 0));

  const gradeTopics = getTopicsByGrade(gradeFilter);

  function handleExport() {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `duonglap-math-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function handleFileImport(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result)) as AppState;
        if (parsed && Array.isArray(parsed.profiles) && parsed.profiles.length > 0) {
          onImportState(parsed);
          setImportMsg('Đã khôi phục dữ liệu học tập thành công!');
        } else {
          setImportMsg('Tệp sao lưu không đúng định dạng.');
        }
      } catch {
        setImportMsg('Không thể đọc tệp JSON.');
      }
    };
    reader.readAsText(file);
  }

  return (
    <div>
      <div className="section-header">
        <div>
          <h1 className="section-title" style={{ fontSize: '1.6rem' }}>
            Góc Phụ Huynh — Báo cáo của {profile.name}
          </h1>
          <p className="section-sub">
            Theo dõi tiến độ chi tiết, phát hiện kiến thức hổng và xem lại các câu con làm chưa đúng.
          </p>
        </div>
        {runtime.isDesktopExe && (
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              padding: '8px 14px',
              borderRadius: 12,
              background: 'var(--emerald-50)',
              border: '1.5px solid #86EFAC',
              color: 'var(--emerald-600)',
              fontSize: '0.82rem',
              fontWeight: 700,
            }}
            title={runtime.dataPath}
          >
            <HardDrive size={16} />
            <span>Chế độ Portable (.exe) — Tự động lưu tệp dữ liệu</span>
          </div>
        )}
      </div>

      {/* Overview KPIs */}
      <div className="kpi-grid">
        <div className="card kpi-card">
          <span className="kpi-label">Tổng số câu đã giải</span>
          <span className="kpi-val">{totalSolved}</span>
          <span style={{ fontSize: '0.8rem', color: 'var(--ink-muted)' }}>
            Qua {profile.sessions.length} lượt học & thi
          </span>
        </div>
        <div className="card kpi-card">
          <span className="kpi-label">Độ chính xác trung bình</span>
          <span className="kpi-val" style={{ color: accuracy >= 80 ? 'var(--emerald-600)' : accuracy >= 60 ? 'var(--amber-600)' : 'var(--ink-primary)' }}>
            {totalSolved > 0 ? `${accuracy}%` : '—'}
          </span>
          <span style={{ fontSize: '0.8rem', color: 'var(--ink-muted)' }}>
            Mục tiêu thành thạo: ≥ 85%
          </span>
        </div>
        <div className="card kpi-card">
          <span className="kpi-label">Tổng thời gian học</span>
          <span className="kpi-val" style={{ color: 'var(--sky-600)' }}>
            {totalMinutes} phút
          </span>
          <span style={{ fontSize: '0.8rem', color: 'var(--ink-muted)' }}>
            Chuỗi hiện tại: {profile.streakDays} ngày
          </span>
        </div>
        <div className="card kpi-card">
          <span className="kpi-label">Sao thưởng & Huy hiệu</span>
          <span className="kpi-val" style={{ color: 'var(--amber-600)' }}>
            {profile.stars} ★
          </span>
          <span style={{ fontSize: '0.8rem', color: 'var(--ink-muted)' }}>
            Đã đạt {profile.unlockedBadges.length}/12 huy hiệu
          </span>
        </div>
      </div>

      {/* Main 2-column insights */}
      <div className="parent-two-col">
        {/* Topic mastery per grade */}
        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, marginBottom: 14, flexWrap: 'wrap' }}>
            <h2 style={{ margin: 0, fontSize: '1.14rem' }}>Tiến độ theo chủ đề</h2>
            <div style={{ display: 'flex', gap: 6 }}>
              {GRADES.map((g) => (
                <button
                  key={g.grade}
                  className={`btn btn-sm ${gradeFilter === g.grade ? 'btn-primary' : 'btn-secondary'}`}
                  onClick={() => setGradeFilter(g.grade)}
                >
                  L{g.grade}
                </button>
              ))}
            </div>
          </div>

          <div className="topic-progress-table">
            {gradeTopics.map((topic) => {
              const st = profile.topicStats[topic.id];
              const att = st?.attempted ?? 0;
              const acc = att > 0 ? Math.round((st.correct / att) * 100) : 0;
              return (
                <div key={topic.id} className="topic-progress-item">
                  <div>
                    <div style={{ fontWeight: 800, fontSize: '0.9rem' }}>{topic.title}</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
                      {att > 0 ? `Đúng ${st.correct}/${att} câu` : 'Chưa luyện tập'}
                    </div>
                  </div>
                  <div className="progress-track" style={{ height: 10 }}>
                    <div
                      className={`progress-fill ${acc >= 85 ? 'emerald' : acc < 70 && att > 0 ? 'amber' : ''}`}
                      style={{ width: `${att === 0 ? 0 : acc}%` }}
                    />
                  </div>
                  <span style={{ fontWeight: 800, fontSize: '0.88rem', minWidth: 44, textAlign: 'right' }}>
                    {att > 0 ? `${acc}%` : '—'}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Weak topics & Action plan */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div>
            <h2 style={{ margin: '0 0 6px', fontSize: '1.14rem', display: 'flex', alignItems: 'center', gap: 8 }}>
              <AlertTriangle size={20} color="#D97706" />
              <span>Chủ đề cần ôn luyện thêm</span>
            </h2>
            <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--ink-secondary)' }}>
              Tự động tổng hợp các chủ đề bé có tỉ lệ chính xác dưới 75%.
            </p>
          </div>

          {weakTopics.length === 0 ? (
            <div
              style={{
                background: 'var(--emerald-50)',
                border: '1.5px solid #86EFAC',
                borderRadius: 14,
                padding: 16,
                color: '#14532D',
                fontWeight: 700,
                fontSize: '0.92rem',
              }}
            >
              Tuyệt vời! Hiện tại {profile.name} chưa có chủ đề nào dưới 75%. Hãy tiếp tục khám phá thêm các bài mới nhé!
            </div>
          ) : (
            <>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {weakTopics.map(({ topic, attempted, accuracy: acc }) => (
                  <div
                    key={topic.id}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '10px 14px',
                      borderRadius: 12,
                      background: 'var(--rose-50)',
                      border: '1.5px solid #FECDD3',
                    }}
                  >
                    <div>
                      <div style={{ fontWeight: 800, fontSize: '0.9rem', color: '#881337' }}>
                        Lớp {topic.grade}: {topic.shortTitle}
                      </div>
                      <div style={{ fontSize: '0.78rem', color: '#9F1239' }}>
                        Đã làm {attempted} câu
                      </div>
                    </div>
                    <span className="badge-pill weak">{acc}% đúng</span>
                  </div>
                ))}
              </div>
              <button
                className="btn btn-coral"
                onClick={() => onStartWeakReview(weakTopics.map((w) => w.topic.id))}
              >
                <Play size={17} fill="currentColor" />
                <span>Tạo ngay bài ôn tập các chủ đề yếu</span>
              </button>
            </>
          )}

          {/* Data Management & Parental Gate Settings */}
          <div style={{ borderTop: '2px solid var(--border-warm)', paddingTop: 14, marginTop: 'auto' }}>
            <h3 style={{ margin: '0 0 10px', fontSize: '0.98rem', display: 'flex', alignItems: 'center', gap: 6 }}>
              <ShieldCheck size={18} color="#0D9488" />
              <span>Cài đặt & Sao lưu dữ liệu</span>
            </h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              <button className="btn btn-secondary btn-sm" onClick={onToggleParentGate}>
                <Lock size={15} />
                <span>Khóa Phụ huynh: {state.parentGateEnabled ? 'Đang bật' : 'Đang tắt'}</span>
              </button>
              <button className="btn btn-secondary btn-sm" onClick={handleExport}>
                <Download size={15} />
                <span>Xuất sao lưu (.json)</span>
              </button>
              <button
                className="btn btn-secondary btn-sm"
                onClick={() => fileInputRef.current?.click()}
              >
                <Upload size={15} />
                <span>Nhập sao lưu</span>
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="application/json"
                style={{ display: 'none' }}
                onChange={handleFileImport}
              />
              {!confirmReset ? (
                <button className="btn btn-danger btn-sm" onClick={() => setConfirmReset(true)}>
                  <RotateCcw size={15} />
                  <span>Xóa tiến độ bé này</span>
                </button>
              ) : (
                <button
                  className="btn btn-coral btn-sm"
                  onClick={() => {
                    onResetProfileProgress();
                    setConfirmReset(false);
                  }}
                >
                  Xác nhận xóa toàn bộ điểm?
                </button>
              )}
            </div>
            {importMsg && (
              <div style={{ marginTop: 8, fontSize: '0.84rem', fontWeight: 700, color: 'var(--teal-700)' }}>
                {importMsg}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Session History */}
      <div className="card">
        <h2 style={{ margin: '0 0 14px', fontSize: '1.16rem' }}>
          Lịch sử làm bài gần đây ({profile.sessions.length} bài)
        </h2>

        {profile.sessions.length === 0 ? (
          <p style={{ margin: 0, color: 'var(--ink-muted)' }}>
            Bé chưa hoàn thành bài học nào. Khi bé làm bài xong, chi tiết điểm số và các lỗi sai sẽ hiển thị tại đây.
          </p>
        ) : (
          <div>
            {profile.sessions.slice(0, 15).map((sess) => {
              const acc = Math.round((sess.correctCount / Math.max(1, sess.totalQuestions)) * 100);
              const isOpen = expandedSessionId === sess.id;
              const dateStr = new Date(sess.timestamp).toLocaleString('vi-VN', {
                day: '2-digit',
                month: '2-digit',
                hour: '2-digit',
                minute: '2-digit',
              });
              return (
                <div key={sess.id} className="session-row">
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
                    <div>
                      <div style={{ fontWeight: 800, fontSize: '0.96rem' }}>
                        {sess.mode === 'exam' ? '⏱️ Thi thử: ' : sess.mode === 'review' ? '🎯 Ôn tập: ' : '📘 '}
                        {sess.topicTitle}
                      </div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--ink-muted)' }}>
                        {dateStr} • Lớp {sess.grade} • Thời gian: {Math.floor(sess.durationSec / 60)}p {sess.durationSec % 60}s
                      </div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <span className={`badge-pill ${acc >= 80 ? 'mastered' : acc < 60 ? 'weak' : 'learning'}`}>
                        {sess.correctCount}/{sess.totalQuestions} ({acc}%)
                      </span>
                      <span style={{ fontWeight: 800, color: '#D97706', fontSize: '0.88rem' }}>
                        +{sess.starsEarned} ★
                      </span>
                      {sess.mistakes.length > 0 && (
                        <button
                          className="btn btn-secondary btn-sm"
                          onClick={() => setExpandedSessionId(isOpen ? null : sess.id)}
                        >
                          <span>{sess.mistakes.length} câu sai</span>
                          {isOpen ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                        </button>
                      )}
                    </div>
                  </div>

                  {isOpen && sess.mistakes.length > 0 && (
                    <div style={{ marginTop: 12, paddingTop: 12, borderTop: '1.5px dashed var(--border-warm)', display: 'flex', flexDirection: 'column', gap: 10 }}>
                      {sess.mistakes.map((m, idx) => (
                        <div key={idx} style={{ background: '#FFFFFF', padding: '10px 14px', borderRadius: 12, border: '1px solid var(--border-warm)' }}>
                          <div style={{ fontWeight: 800, fontSize: '0.9rem' }}>{m.prompt}</div>
                          <div style={{ fontSize: '0.84rem', marginTop: 4, display: 'flex', gap: 14, flexWrap: 'wrap' }}>
                            <span style={{ color: 'var(--rose-600)', fontWeight: 700 }}>
                              Bé trả lời: {m.userAnswer}
                            </span>
                            <span style={{ color: 'var(--emerald-600)', fontWeight: 800 }}>
                              Đáp án đúng: {m.correctAnswer}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
