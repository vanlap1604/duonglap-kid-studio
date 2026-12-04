import { useState } from 'react';
import {
  AlertTriangle,
  Check,
  ChevronDown,
  ChevronUp,
  Clock,
  HardDrive,
  Lock,
  Play,
  RotateCcw,
  Save,
  ShieldCheck,
  Trash2,
  UserCog,
} from 'lucide-react';
import { GRADES, TOPICS, getTopicsByGrade } from '../engine/curriculum';
import { getOverallAccuracy, getTodayKey, getTotalSolved } from '../engine/gamification';
import type { StorageRuntimeInfo } from '../engine/storage';
import type { AppState, GradeLevel, StudentProfile } from '../types/math';
import { AVATAR_OPTIONS, AnimalAvatar, type AvatarId } from './Avatars';

interface ParentDashboardProps {
  state: AppState;
  profile: StudentProfile;
  todayStudySec: number;
  runtime: StorageRuntimeInfo;
  onUpdateProfileInfo: (updates: {
    name?: string;
    grade?: GradeLevel;
    avatar?: AvatarId;
    dailyStudyGoalMin?: number;
    studyReminderEnabled?: boolean;
  }) => void;
  onOpenProfiles: () => void;
  onStartWeakReview: (topicIds: string[]) => void;
  onToggleParentGate: () => void;
  onResetProfileProgress: () => void;
  onResetEntireApp: () => Promise<void>;
}

const WEEKDAY_VN = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
const DAILY_GOAL_PRESETS = [10, 15, 20, 30, 45, 60];

function formatDurationVn(totalSec: number): string {
  const m = Math.floor(totalSec / 60);
  const s = totalSec % 60;
  if (m === 0) return `${s} giây`;
  if (s === 0) return `${m} phút`;
  return `${m}p ${s}s`;
}

export function ParentDashboard({
  state,
  profile,
  todayStudySec,
  runtime,
  onUpdateProfileInfo,
  onOpenProfiles,
  onStartWeakReview,
  onToggleParentGate,
  onResetProfileProgress,
  onResetEntireApp,
}: ParentDashboardProps) {
  const [gateChallenge] = useState(() => {
    const a = Math.floor(Math.random() * 5) + 6;
    const b = Math.floor(Math.random() * 4) + 6;
    return { a, b, answer: a * b };
  });

  const [unlocked, setUnlocked] = useState(!state.parentGateEnabled);
  const [gateInput, setGateInput] = useState('');
  const [gateError, setGateError] = useState(false);

  // Editable child info state synced per profile
  const [editingProfileId, setEditingProfileId] = useState(profile.id);
  const [editName, setEditName] = useState(profile.name);
  const [savedNotice, setSavedNotice] = useState(false);

  if (editingProfileId !== profile.id) {
    setEditingProfileId(profile.id);
    setEditName(profile.name);
    setSavedNotice(false);
  }

  const [gradeFilter, setGradeFilter] = useState<GradeLevel>(profile.grade);
  const [expandedSessionId, setExpandedSessionId] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [confirmFullReset, setConfirmFullReset] = useState(false);
  const [resettingApp, setResettingApp] = useState(false);
  const [statusNotice, setStatusNotice] = useState<string | null>(null);

  if (!unlocked) {
    return (
      <div style={{ maxWidth: 460, margin: '24px auto' }}>
        <div className="card" style={{ textAlign: 'center', padding: 26 }}>
          <div
            style={{
              width: 54,
              height: 54,
              borderRadius: 16,
              background: 'var(--teal-100)',
              color: 'var(--teal-700)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: 12,
            }}
          >
            <Lock size={26} />
          </div>
          <h1 style={{ margin: '0 0 6px', fontSize: '1.35rem' }}>Xác nhận dành cho Phụ huynh</h1>
          <p style={{ margin: '0 0 14px', color: 'var(--ink-secondary)', fontSize: '0.92rem' }}>
            Vui lòng giải phép tính nhanh để mở Góc Phụ Huynh:
          </p>
          <div style={{ fontSize: '1.55rem', fontWeight: 900, color: 'var(--teal-700)', marginBottom: 14 }}>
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
            <p style={{ color: 'var(--rose-600)', fontWeight: 700, fontSize: '0.86rem', marginTop: 10 }}>
              Chưa đúng rồi, phụ huynh thử nhập lại nhé!
            </p>
          )}
        </div>
      </div>
    );
  }

  const totalSolved = getTotalSolved(profile);
  const accuracy = getOverallAccuracy(profile);
  const totalStudySec = Object.values(profile.studyTimeByDate).reduce((sum, sec) => sum + sec, 0);
  const totalMinutes = Math.round(totalStudySec / 60);
  const goalMin = profile.dailyStudyGoalMin || 20;
  const todayGoalPct = Math.min(100, Math.round((todayStudySec / (goalMin * 60)) * 100));

  // Build 7-day study time bar chart data
  const last7StudyDays = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    const key = getTodayKey(d);
    const sec = key === getTodayKey() ? todayStudySec : (profile.studyTimeByDate[key] ?? 0);
    return {
      key,
      label: WEEKDAY_VN[d.getDay()],
      dayNum: `${d.getDate()}/${d.getMonth() + 1}`,
      minutes: Math.round(sec / 60),
      sec,
    };
  });
  const maxDayMin = Math.max(goalMin, ...last7StudyDays.map((d) => d.minutes), 10);

  const weakTopics = TOPICS.map((t) => {
    const st = profile.topicStats[t.id];
    const acc = st && st.attempted > 0 ? Math.round((st.correct / st.attempted) * 100) : null;
    return { topic: t, attempted: st?.attempted ?? 0, accuracy: acc };
  })
    .filter((item) => item.attempted >= 2 && item.accuracy !== null && item.accuracy < 75)
    .sort((a, b) => (a.accuracy ?? 0) - (b.accuracy ?? 0));

  const gradeTopics = getTopicsByGrade(gradeFilter);

  function handleSaveName(e: React.FormEvent) {
    e.preventDefault();
    const cleaned = editName.trim();
    if (!cleaned) return;
    onUpdateProfileInfo({ name: cleaned });
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 2200);
  }

  async function handleConfirmFullAppReset() {
    setResettingApp(true);
    try {
      await onResetEntireApp();
      setConfirmFullReset(false);
      setConfirmReset(false);
      setStatusNotice('Đã khôi phục toàn bộ phần mềm về trạng thái ban đầu!');
      window.setTimeout(() => setStatusNotice(null), 4000);
    } finally {
      setResettingApp(false);
    }
  }

  return (
    <div>
      <div className="section-header">
        <div>
          <h1 className="section-title" style={{ fontSize: '1.48rem' }}>
            Góc Phụ Huynh — Báo cáo của {profile.name}
          </h1>
          <p className="section-sub">
            Chỉnh sửa thông tin của bé, theo dõi thời gian học bài hàng ngày và điểm mạnh/điểm yếu từng chủ đề.
          </p>
        </div>
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 7,
            padding: '6px 12px',
            borderRadius: 10,
            background: 'var(--emerald-50)',
            border: '1.5px solid #86EFAC',
            color: 'var(--emerald-600)',
            fontSize: '0.8rem',
            fontWeight: 700,
          }}
          title={
            runtime.isDesktopExe
              ? 'Mọi thay đổi được lưu trực tiếp trong bộ nhớ nội bộ của phần mềm'
              : 'Mọi thay đổi được lưu tự động ngay trên ứng dụng'
          }
        >
          <HardDrive size={15} />
          <span>Lưu tự động ngay trong phần mềm</span>
        </div>
      </div>

      {/* Top Row: Edit Child Info + Study Time Manager */}
      <div className="parent-two-col">
        {/* Editable Child Information Card */}
        <div className="card compact-card">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12, gap: 8 }}>
            <h2 style={{ margin: 0, fontSize: '1.08rem', display: 'flex', alignItems: 'center', gap: 8 }}>
              <UserCog size={19} color="#0D9488" />
              <span>Chỉnh sửa thông tin của bé</span>
            </h2>
            <button className="btn btn-secondary btn-sm" onClick={onOpenProfiles}>
              Đổi / Thêm bé ({state.profiles.length})
            </button>
          </div>

          <form onSubmit={handleSaveName} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div>
              <label htmlFor="parent-edit-kid-name" className="setup-label">
                Tên hiển thị của bé:
              </label>
              <div style={{ display: 'flex', gap: 8 }}>
                <input
                  id="parent-edit-kid-name"
                  className="math-input"
                  style={{ fontSize: '1rem', padding: '9px 14px' }}
                  type="text"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  maxLength={28}
                  placeholder="Nhập tên bé..."
                />
                <button
                  id="btn-save-kid-name"
                  type="submit"
                  className="btn btn-primary btn-sm"
                  disabled={!editName.trim()}
                >
                  {savedNotice ? <Check size={16} /> : <Save size={16} />}
                  <span>{savedNotice ? 'Đã lưu!' : 'Lưu tên'}</span>
                </button>
              </div>
            </div>

            <div>
              <span className="setup-label">Khối lớp hiện tại của bé:</span>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                {GRADES.map((g) => (
                  <button
                    key={g.grade}
                    type="button"
                    className={`btn btn-sm ${profile.grade === g.grade ? 'btn-primary' : 'btn-secondary'}`}
                    onClick={() => {
                      onUpdateProfileInfo({ grade: g.grade });
                      setGradeFilter(g.grade);
                    }}
                  >
                    {g.title}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="setup-label">Nhân vật đại diện:</span>
              <div className="avatar-picker-grid" style={{ marginTop: 4 }}>
                {AVATAR_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    className={`avatar-option ${profile.avatar === opt.id ? 'active' : ''}`}
                    style={{ padding: '6px 4px' }}
                    onClick={() => onUpdateProfileInfo({ avatar: opt.id })}
                  >
                    <AnimalAvatar avatar={opt.id} size={32} />
                    <span>{opt.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </form>
        </div>

        {/* Study Time Analytics & Daily Goal Config */}
        <div className="card compact-card">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
            <h2 style={{ margin: 0, fontSize: '1.08rem', display: 'flex', alignItems: 'center', gap: 8 }}>
              <Clock size={19} color="#0284C7" />
              <span>Thời gian học bài của bé</span>
            </h2>
            <span className={`badge-pill ${todayGoalPct >= 100 ? 'mastered' : 'learning'}`}>
              Hôm nay: {formatDurationVn(todayStudySec)}
            </span>
          </div>

          <div style={{ marginBottom: 12 }}>
            <div className="level-bar-meta" style={{ marginBottom: 5 }}>
              <span>Tiến độ mục tiêu hôm nay ({todayGoalPct}%)</span>
              <span>Mục tiêu: {goalMin} phút/ngày</span>
            </div>
            <div className="progress-track" style={{ height: 10 }}>
              <div
                className={`progress-fill ${todayGoalPct >= 100 ? 'emerald' : 'sky'}`}
                style={{ width: `${todayGoalPct}%` }}
              />
            </div>
          </div>

          {/* 7-day Study Time Bar Chart */}
          <div className="study-chart-box" aria-label="Biểu đồ thời gian học 7 ngày gần nhất">
            {last7StudyDays.map((day) => {
              const barPct = day.sec > 0 ? Math.max(10, Math.round((day.minutes / maxDayMin) * 100)) : 4;
              const metGoal = day.minutes >= goalMin;
              return (
                <div key={day.key} className="study-chart-col" title={`${day.dayNum}: ${formatDurationVn(day.sec)}`}>
                  <span className="study-chart-val">{day.minutes > 0 ? `${day.minutes}p` : ''}</span>
                  <div className="study-chart-bar-wrap">
                    <div
                      className={`study-chart-bar ${metGoal ? 'met' : day.sec > 0 ? 'active' : ''}`}
                      style={{ height: `${barPct}%` }}
                    />
                  </div>
                  <span className="study-chart-lbl">{day.label}</span>
                </div>
              );
            })}
          </div>

          {/* Daily Goal Presets */}
          <div style={{ marginTop: 12 }}>
            <span className="setup-label">Đặt thời gian học mục tiêu mỗi ngày:</span>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 10 }}>
              {DAILY_GOAL_PRESETS.map((min) => (
                <button
                  key={min}
                  type="button"
                  id={`btn-goal-${min}`}
                  className={`btn btn-sm ${goalMin === min ? 'btn-primary' : 'btn-secondary'}`}
                  onClick={() => onUpdateProfileInfo({ dailyStudyGoalMin: min })}
                >
                  {min} phút
                </button>
              ))}
            </div>
            <label style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: '0.86rem', fontWeight: 700, color: 'var(--ink-secondary)', cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={profile.studyReminderEnabled}
                onChange={(e) => onUpdateProfileInfo({ studyReminderEnabled: e.target.checked })}
              />
              <span>Nhắc bé nghỉ mắt khi hoàn thành thời gian học trong ngày</span>
            </label>
          </div>
        </div>
      </div>

      {/* Overview KPIs */}
      <div className="kpi-grid">
        <div className="card kpi-card">
          <span className="kpi-label">Tổng số câu đã giải</span>
          <span className="kpi-val">{totalSolved}</span>
          <span style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
            Qua {profile.sessions.length} lượt học & thi
          </span>
        </div>
        <div className="card kpi-card">
          <span className="kpi-label">Độ chính xác trung bình</span>
          <span
            className="kpi-val"
            style={{
              color:
                accuracy >= 80
                  ? 'var(--emerald-600)'
                  : accuracy >= 60
                    ? 'var(--amber-600)'
                    : 'var(--ink-primary)',
            }}
          >
            {totalSolved > 0 ? `${accuracy}%` : '—'}
          </span>
          <span style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
            Mục tiêu thành thạo: ≥ 85%
          </span>
        </div>
        <div className="card kpi-card">
          <span className="kpi-label">Tổng thời gian học</span>
          <span className="kpi-val" style={{ color: 'var(--sky-600)' }}>
            {totalMinutes > 0 ? `${totalMinutes} phút` : formatDurationVn(totalStudySec)}
          </span>
          <span style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
            Chuỗi chăm chỉ: {profile.streakDays} ngày
          </span>
        </div>
        <div className="card kpi-card">
          <span className="kpi-label">Sao thưởng, Bài giảng & Huy hiệu</span>
          <span className="kpi-val" style={{ color: 'var(--amber-600)' }}>
            {profile.stars} ★
          </span>
          <span style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
            Đã học {profile.completedLectures.length}/{TOPICS.length} bài giảng • {profile.unlockedBadges.length}/12 huy hiệu
          </span>
        </div>
      </div>

      {/* Main 2-column insights */}
      <div className="parent-two-col">
        <div className="card compact-card">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, marginBottom: 12, flexWrap: 'wrap' }}>
            <h2 style={{ margin: 0, fontSize: '1.08rem' }}>Tiến độ theo chủ đề</h2>
            <div style={{ display: 'flex', gap: 5 }}>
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
                    <div style={{ fontWeight: 800, fontSize: '0.88rem' }}>{topic.title}</div>
                    <div style={{ fontSize: '0.76rem', color: 'var(--ink-muted)' }}>
                      {att > 0 ? `Đúng ${st.correct}/${att} câu` : 'Chưa luyện tập'}
                    </div>
                  </div>
                  <div className="progress-track" style={{ height: 9 }}>
                    <div
                      className={`progress-fill ${acc >= 85 ? 'emerald' : acc < 70 && att > 0 ? 'amber' : ''}`}
                      style={{ width: `${att === 0 ? 0 : acc}%` }}
                    />
                  </div>
                  <span style={{ fontWeight: 800, fontSize: '0.86rem', minWidth: 42, textAlign: 'right' }}>
                    {att > 0 ? `${acc}%` : '—'}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Weak topics & Data Management */}
        <div className="card compact-card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div>
            <h2 style={{ margin: '0 0 4px', fontSize: '1.08rem', display: 'flex', alignItems: 'center', gap: 8 }}>
              <AlertTriangle size={19} color="#D97706" />
              <span>Chủ đề cần ôn luyện thêm</span>
            </h2>
            <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--ink-secondary)' }}>
              Tự động tổng hợp các chủ đề bé có tỉ lệ chính xác dưới 75%.
            </p>
          </div>

          {weakTopics.length === 0 ? (
            <div
              style={{
                background: 'var(--emerald-50)',
                border: '1.5px solid #86EFAC',
                borderRadius: 12,
                padding: 14,
                color: '#14532D',
                fontWeight: 700,
                fontSize: '0.88rem',
              }}
            >
              Tuyệt vời! Hiện tại {profile.name} chưa có chủ đề nào dưới 75%.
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
                      padding: '8px 12px',
                      borderRadius: 12,
                      background: 'var(--rose-50)',
                      border: '1.5px solid #FECDD3',
                    }}
                  >
                    <div>
                      <div style={{ fontWeight: 800, fontSize: '0.88rem', color: '#881337' }}>
                        Lớp {topic.grade}: {topic.shortTitle}
                      </div>
                      <div style={{ fontSize: '0.76rem', color: '#9F1239' }}>
                        Đã làm {attempted} câu
                      </div>
                    </div>
                    <span className="badge-pill weak">{acc}% đúng</span>
                  </div>
                ))}
              </div>
              <button
                className="btn btn-coral btn-sm"
                onClick={() => onStartWeakReview(weakTopics.map((w) => w.topic.id))}
              >
                <Play size={16} fill="currentColor" />
                <span>Tạo ngay bài ôn tập các chủ đề yếu</span>
              </button>
            </>
          )}

          <div style={{ borderTop: '2px solid var(--border-warm)', paddingTop: 12, marginTop: 'auto' }}>
            <h3 style={{ margin: '0 0 6px', fontSize: '0.94rem', display: 'flex', alignItems: 'center', gap: 6 }}>
              <ShieldCheck size={17} color="#0D9488" />
              <span>Cài đặt & Khôi phục phần mềm</span>
            </h3>
            <p style={{ margin: '0 0 10px', fontSize: '0.8rem', color: 'var(--ink-muted)' }}>
              Mọi thông tin và tiến độ học được lưu tự động ngay bên trong phần mềm, không tạo tệp JSON bên ngoài.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              <button className="btn btn-secondary btn-sm" onClick={onToggleParentGate}>
                <Lock size={14} />
                <span>Khóa Phụ huynh: {state.parentGateEnabled ? 'Bật' : 'Tắt'}</span>
              </button>
              {!confirmReset ? (
                <button
                  id="btn-reset-kid-progress"
                  className="btn btn-secondary btn-sm"
                  onClick={() => {
                    setConfirmReset(true);
                    setConfirmFullReset(false);
                  }}
                >
                  <RotateCcw size={14} />
                  <span>Xóa điểm bé này</span>
                </button>
              ) : (
                <button
                  id="btn-confirm-reset-kid"
                  className="btn btn-amber btn-sm"
                  onClick={() => {
                    onResetProfileProgress();
                    setConfirmReset(false);
                    setStatusNotice(`Đã xóa điểm số và lịch sử luyện tập của ${profile.name}.`);
                    window.setTimeout(() => setStatusNotice(null), 3500);
                  }}
                >
                  Xác nhận xóa điểm {profile.name}?
                </button>
              )}
              <button
                id="btn-reset-entire-app"
                className="btn btn-danger btn-sm"
                onClick={() => {
                  setConfirmFullReset((v) => !v);
                  setConfirmReset(false);
                }}
              >
                <Trash2 size={14} />
                <span>Reset phần mềm</span>
              </button>
            </div>

            {confirmFullReset && (
              <div className="reset-app-confirm-box" role="alert">
                <div style={{ fontWeight: 800, fontSize: '0.86rem', color: '#9F1239', marginBottom: 4 }}>
                  ⚠️ Khôi phục phần mềm về trạng thái ban đầu?
                </div>
                <div style={{ fontSize: '0.8rem', color: '#881337', marginBottom: 10 }}>
                  Thao tác này sẽ xóa toàn bộ hồ sơ học sinh, điểm số, thời gian học, bài giảng đã học và đặt lại cài đặt mặc định.
                </div>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  <button
                    id="btn-confirm-reset-app"
                    className="btn btn-coral btn-sm"
                    disabled={resettingApp}
                    onClick={() => void handleConfirmFullAppReset()}
                  >
                    <Trash2 size={14} />
                    <span>{resettingApp ? 'Đang reset...' : 'Xác nhận Reset toàn bộ'}</span>
                  </button>
                  <button
                    id="btn-cancel-reset-app"
                    className="btn btn-secondary btn-sm"
                    disabled={resettingApp}
                    onClick={() => setConfirmFullReset(false)}
                  >
                    Hủy
                  </button>
                </div>
              </div>
            )}

            {statusNotice && (
              <div style={{ marginTop: 8, fontSize: '0.82rem', fontWeight: 700, color: 'var(--teal-700)' }}>
                ✅ {statusNotice}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Session History */}
      <div className="card compact-card">
        <h2 style={{ margin: '0 0 12px', fontSize: '1.08rem' }}>
          Lịch sử làm bài gần đây ({profile.sessions.length} bài)
        </h2>

        {profile.sessions.length === 0 ? (
          <p style={{ margin: 0, color: 'var(--ink-muted)', fontSize: '0.9rem' }}>
            Bé chưa hoàn thành bài học nào. Khi bé làm bài xong, chi tiết điểm số, thời gian học và các lỗi sai sẽ hiển thị tại đây.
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
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap' }}>
                    <div>
                      <div style={{ fontWeight: 800, fontSize: '0.92rem' }}>
                        {sess.mode === 'exam' ? '⏱️ Thi thử: ' : sess.mode === 'review' ? '🎯 Ôn tập: ' : '📘 '}
                        {sess.topicTitle}
                      </div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
                        {dateStr} • Lớp {sess.grade} • Thời gian: {formatDurationVn(sess.durationSec)}
                      </div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span className={`badge-pill ${acc >= 80 ? 'mastered' : acc < 60 ? 'weak' : 'learning'}`}>
                        {sess.correctCount}/{sess.totalQuestions} ({acc}%)
                      </span>
                      <span style={{ fontWeight: 800, color: '#D97706', fontSize: '0.85rem' }}>
                        +{sess.starsEarned} ★
                      </span>
                      {sess.mistakes.length > 0 && (
                        <button
                          className="btn btn-secondary btn-sm"
                          onClick={() => setExpandedSessionId(isOpen ? null : sess.id)}
                        >
                          <span>{sess.mistakes.length} câu sai</span>
                          {isOpen ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                        </button>
                      )}
                    </div>
                  </div>

                  {isOpen && sess.mistakes.length > 0 && (
                    <div style={{ marginTop: 10, paddingTop: 10, borderTop: '1.5px dashed var(--border-warm)', display: 'flex', flexDirection: 'column', gap: 8 }}>
                      {sess.mistakes.map((m, idx) => (
                        <div key={idx} style={{ background: '#FFFFFF', padding: '8px 12px', borderRadius: 10, border: '1px solid var(--border-warm)' }}>
                          <div style={{ fontWeight: 800, fontSize: '0.88rem' }}>{m.prompt}</div>
                          <div style={{ fontSize: '0.82rem', marginTop: 4, display: 'flex', gap: 14, flexWrap: 'wrap' }}>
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
