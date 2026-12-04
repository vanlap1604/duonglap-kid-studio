import {
  Award,
  Calendar,
  Crown,
  Flame,
  Lock,
  Medal,
  Sparkles,
  Sprout,
  Star,
  Target,
  Timer,
  Trophy,
  Zap,
} from 'lucide-react';
import { BADGES, getLevelInfo, getTodayKey } from '../engine/gamification';
import type { StudentProfile } from '../types/math';
import { AVATAR_OPTIONS, AnimalAvatar, type AvatarId } from './Avatars';

interface RewardsViewProps {
  profile: StudentProfile;
  onChangeAvatar: (avatar: AvatarId) => void;
}

function BadgeIcon({ icon }: { icon: string }) {
  const props = { size: 24, strokeWidth: 2.2 };
  switch (icon) {
    case 'sprout':
      return <Sprout {...props} />;
    case 'zap':
      return <Zap {...props} />;
    case 'flame':
      return <Flame {...props} />;
    case 'award':
      return <Award {...props} />;
    case 'crown':
      return <Crown {...props} />;
    case 'star':
      return <Star {...props} />;
    case 'sparkles':
      return <Sparkles {...props} />;
    case 'calendar':
      return <Calendar {...props} />;
    case 'trophy':
      return <Trophy {...props} />;
    case 'timer':
      return <Timer {...props} />;
    case 'target':
      return <Target {...props} />;
    case 'medal':
      return <Medal {...props} />;
    default:
      return <Award {...props} />;
  }
}

const WEEKDAY_VN = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];

export function RewardsView({ profile, onChangeAvatar }: RewardsViewProps) {
  const level = getLevelInfo(profile.xp);
  const unlockedSet = new Set(profile.unlockedBadges);

  // Build last 7 days streak strip
  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    const key = getTodayKey(d);
    return {
      key,
      weekday: WEEKDAY_VN[d.getDay()],
      dayNum: d.getDate(),
      studied: profile.studyDates.includes(key),
    };
  });

  return (
    <div>
      <div className="section-header">
        <div>
          <h1 className="section-title" style={{ fontSize: '1.6rem' }}>
            Góc Phần Thưởng & Huy Hiệu
          </h1>
          <p className="section-sub">
            Tích lũy sao vàng, giữ vững chuỗi ngày học và sưu tầm đủ 12 huy hiệu toán học!
          </p>
        </div>
      </div>

      <div className="rewards-grid">
        {/* Level & Avatar customization */}
        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 16 }}>
            <AnimalAvatar avatar={profile.avatar} size={68} />
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: '0.84rem', fontWeight: 800, color: 'var(--teal-700)' }}>
                CẤP ĐỘ {level.level}
              </div>
              <h2 style={{ margin: '2px 0 6px', fontSize: '1.25rem' }}>{level.title}</h2>
              <div className="progress-track">
                <div className="progress-fill" style={{ width: `${level.progressPercent}%` }} />
              </div>
              <div style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--ink-muted)', marginTop: 4 }}>
                {profile.xp} / {level.nextXp} XP • {profile.stars} ★ sao thưởng
              </div>
            </div>
          </div>

          <div style={{ fontWeight: 800, fontSize: '0.92rem', color: 'var(--ink-secondary)' }}>
            Chọn nhân vật đồng hành của con:
          </div>
          <div className="avatar-picker-grid">
            {AVATAR_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                className={`avatar-option ${profile.avatar === opt.id ? 'active' : ''}`}
                onClick={() => onChangeAvatar(opt.id)}
              >
                <AnimalAvatar avatar={opt.id} size={42} />
                <span>{opt.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Streak Calendar */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div>
                <div style={{ fontSize: '0.84rem', fontWeight: 800, color: 'var(--coral-600)' }}>
                  CHUỖI NGÀY CHĂM CHỈ
                </div>
                <h2 style={{ margin: '2px 0 4px', fontSize: '1.35rem' }}>
                  🔥 {profile.streakDays} ngày liên tiếp
                </h2>
              </div>
              <div style={{ textAlign: 'right', fontSize: '0.86rem', fontWeight: 700, color: 'var(--ink-muted)' }}>
                <div>Kỷ lục chuỗi đúng: <strong>{profile.bestCombo} câu</strong></div>
                <div>Bài điểm 10: <strong>{profile.perfectSessions} bài</strong></div>
              </div>
            </div>
            <p style={{ margin: '6px 0 0', fontSize: '0.9rem', color: 'var(--ink-secondary)' }}>
              Mỗi ngày hoàn thành ít nhất 1 bài luyện tập hoặc thi thử để thắp sáng ngọn lửa chăm chỉ nhé!
            </p>
          </div>

          <div>
            <div style={{ fontWeight: 800, fontSize: '0.86rem', color: 'var(--ink-secondary)', marginTop: 14 }}>
              7 ngày gần nhất:
            </div>
            <div className="streak-days-row">
              {last7Days.map((day) => (
                <div
                  key={day.key}
                  className={`streak-day-cell ${day.studied ? 'studied' : ''}`}
                >
                  <div>{day.weekday}</div>
                  <div style={{ fontSize: '1rem', fontWeight: 900, margin: '4px 0' }}>
                    {day.studied ? '⭐' : day.dayNum}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Badges Gallery */}
      <section>
        <div className="section-header">
          <div>
            <h2 className="section-title">
              Bộ sưu tập huy hiệu ({profile.unlockedBadges.length}/{BADGES.length})
            </h2>
            <p className="section-sub">Hoàn thành các thử thách để mở khóa toàn bộ huy hiệu!</p>
          </div>
        </div>

        <div className="badges-grid">
          {BADGES.map((badge) => {
            const unlocked = unlockedSet.has(badge.id);
            return (
              <div key={badge.id} className={`badge-card ${unlocked ? '' : 'locked'}`}>
                <div
                  className="badge-icon-wrap"
                  style={{ background: unlocked ? badge.color : '#94A3B8' }}
                >
                  {unlocked ? <BadgeIcon icon={badge.icon} /> : <Lock size={22} />}
                </div>
                <div>
                  <div style={{ fontWeight: 800, fontSize: '0.96rem', color: 'var(--ink-primary)' }}>
                    {badge.title}
                  </div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--ink-secondary)', marginTop: 2 }}>
                    {badge.description}
                  </div>
                  <div style={{ fontSize: '0.75rem', fontWeight: 800, marginTop: 5, color: unlocked ? 'var(--emerald-600)' : 'var(--ink-muted)' }}>
                    {unlocked ? '✓ Đã đạt được' : 'Chưa mở khóa'}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
