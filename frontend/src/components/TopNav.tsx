import {
  BookOpen,
  Flame,
  ShieldCheck,
  Star,
  Trophy,
  Volume2,
  VolumeX,
} from 'lucide-react';
import type { StudentProfile } from '../types/math';
import { AnimalAvatar } from './Avatars';

export type MainTab = 'home' | 'rewards' | 'parent';

interface TopNavProps {
  activeTab: MainTab;
  onChangeTab: (tab: MainTab) => void;
  profile: StudentProfile;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onOpenProfiles: () => void;
  disabledNav?: boolean;
}

export function TopNav({
  activeTab,
  onChangeTab,
  profile,
  soundEnabled,
  onToggleSound,
  onOpenProfiles,
  disabledNav = false,
}: TopNavProps) {
  return (
    <header className="top-nav">
      <div className="top-nav-inner">
        <button
          id="nav-brand"
          className="brand-btn"
          onClick={() => !disabledNav && onChangeTab('home')}
          title="Về trang chủ"
        >
          <div className="brand-logo" aria-hidden="true">
            <svg width="28" height="28" viewBox="0 0 64 64">
              <circle cx="32" cy="34" r="22" fill="#FEF3C7" />
              <circle cx="24" cy="31" r="6" fill="#FFF" stroke="#0F766E" strokeWidth="2.5" />
              <circle cx="40" cy="31" r="6" fill="#FFF" stroke="#0F766E" strokeWidth="2.5" />
              <circle cx="24.5" cy="31" r="2.8" fill="#1E293B" />
              <circle cx="39.5" cy="31" r="2.8" fill="#1E293B" />
              <polygon points="32,36 28,42 36,42" fill="#F97316" />
            </svg>
          </div>
          <div>
            <div className="brand-title">DuongLap Kid Studio</div>
            <div className="brand-sub">Toán Tiểu Học • Lớp 1 – 5</div>
          </div>
        </button>

        <nav className="nav-tabs" aria-label="Điều hướng chính">
          <button
            id="tab-home"
            className={`nav-tab ${activeTab === 'home' ? 'active' : ''}`}
            onClick={() => onChangeTab('home')}
            disabled={disabledNav}
          >
            <BookOpen size={17} />
            <span>Học tập</span>
          </button>
          <button
            id="tab-rewards"
            className={`nav-tab ${activeTab === 'rewards' ? 'active' : ''}`}
            onClick={() => onChangeTab('rewards')}
            disabled={disabledNav}
          >
            <Trophy size={17} />
            <span>Phần thưởng</span>
          </button>
          <button
            id="tab-parent"
            className={`nav-tab ${activeTab === 'parent' ? 'active' : ''}`}
            onClick={() => onChangeTab('parent')}
            disabled={disabledNav}
          >
            <ShieldCheck size={17} />
            <span>Phụ huynh</span>
          </button>
        </nav>

        <div className="nav-status">
          <div className="stat-pill stars" title="Tổng số sao thưởng">
            <Star size={17} fill="#F59E0B" color="#D97706" />
            <span>{profile.stars}</span>
          </div>
          <div className="stat-pill streak" title="Chuỗi ngày học liên tiếp">
            <Flame size={17} fill="#F97316" color="#EA580C" />
            <span>{profile.streakDays} ngày</span>
          </div>
          <button
            id="btn-toggle-sound"
            className="icon-circle-btn"
            onClick={onToggleSound}
            title={soundEnabled ? 'Tắt âm thanh' : 'Bật âm thanh'}
            aria-label={soundEnabled ? 'Tắt âm thanh' : 'Bật âm thanh'}
          >
            {soundEnabled ? <Volume2 size={18} /> : <VolumeX size={18} />}
          </button>
          <button
            id="btn-open-profiles"
            className="profile-chip"
            onClick={onOpenProfiles}
            disabled={disabledNav}
            title="Đổi hồ sơ học sinh"
          >
            <AnimalAvatar avatar={profile.avatar} size={32} />
            <span>{profile.name}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
