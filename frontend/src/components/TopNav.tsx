import {
  BookOpen,
  Clock,
  Flame,
  GraduationCap,
  Maximize2,
  Minimize2,
  Minus,
  ShieldCheck,
  Star,
  Trophy,
  Volume2,
  VolumeX,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import type { StudentProfile } from '../types/math';
import { AnimalAvatar } from './Avatars';

export type MainTab = 'home' | 'lectures' | 'rewards' | 'parent';

interface TopNavProps {
  activeTab: MainTab;
  onChangeTab: (tab: MainTab) => void;
  profile: StudentProfile;
  todayStudySec: number;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onOpenProfiles: () => void;
  uiScale: number;
  onChangeUiScale: (next: number) => void;
  isMaximized: boolean;
  onMinimizeWindow: () => void;
  onToggleMaximizeWindow: () => void;
  onCloseWindow: () => void;
  disabledNav?: boolean;
}

export function TopNav({
  activeTab,
  onChangeTab,
  profile,
  todayStudySec,
  soundEnabled,
  onToggleSound,
  onOpenProfiles,
  uiScale,
  onChangeUiScale,
  isMaximized,
  onMinimizeWindow,
  onToggleMaximizeWindow,
  onCloseWindow,
  disabledNav = false,
}: TopNavProps) {
  const todayMin = Math.floor(todayStudySec / 60);
  const goalMin = profile.dailyStudyGoalMin || 20;
  const goalMet = todayMin >= goalMin;

  return (
    <header className="top-nav no-print">
      <div className="top-nav-inner">
        <button
          id="nav-brand"
          className="brand-btn"
          onClick={() => !disabledNav && onChangeTab('home')}
          title="Về trang chủ"
        >
          <div className="brand-logo" aria-hidden="true">
            <svg width="24" height="24" viewBox="0 0 64 64">
              <circle cx="32" cy="34" r="22" fill="#FEF3C7" />
              <circle cx="24" cy="31" r="6" fill="#FFF" stroke="#0F766E" strokeWidth="2.5" />
              <circle cx="40" cy="31" r="6" fill="#FFF" stroke="#0F766E" strokeWidth="2.5" />
              <circle cx="24.5" cy="31" r="2.8" fill="#1E293B" />
              <circle cx="39.5" cy="31" r="2.8" fill="#1E293B" />
              <polygon points="32,36 28,42 36,42" fill="#F97316" />
            </svg>
          </div>
          <div>
            <div className="brand-title">DuongLap Kid</div>
            <div className="brand-sub">Toán Lớp 1 – 5</div>
          </div>
        </button>

        <nav className="nav-tabs" aria-label="Điều hướng chính">
          <button
            id="tab-home"
            className={`nav-tab ${activeTab === 'home' ? 'active' : ''}`}
            onClick={() => onChangeTab('home')}
            disabled={disabledNav}
          >
            <BookOpen size={16} />
            <span>Học tập</span>
          </button>
          <button
            id="tab-lectures"
            className={`nav-tab ${activeTab === 'lectures' ? 'active' : ''}`}
            onClick={() => onChangeTab('lectures')}
            disabled={disabledNav}
          >
            <GraduationCap size={16} />
            <span>Bài giảng</span>
          </button>
          <button
            id="tab-rewards"
            className={`nav-tab ${activeTab === 'rewards' ? 'active' : ''}`}
            onClick={() => onChangeTab('rewards')}
            disabled={disabledNav}
          >
            <Trophy size={16} />
            <span>Phần thưởng</span>
          </button>
          <button
            id="tab-parent"
            className={`nav-tab ${activeTab === 'parent' ? 'active' : ''}`}
            onClick={() => onChangeTab('parent')}
            disabled={disabledNav}
          >
            <ShieldCheck size={16} />
            <span>Phụ huynh</span>
          </button>
        </nav>

        <div className="nav-status">
          <div
            className={`stat-pill study-time ${goalMet ? 'goal-met' : ''}`}
            title={`Thời gian học hôm nay: ${todayMin} phút / Mục tiêu ${goalMin} phút`}
          >
            <Clock size={15} />
            <span>
              {todayMin}/{goalMin}p
            </span>
          </div>
          <div className="stat-pill stars" title="Tổng số sao thưởng">
            <Star size={15} fill="#F59E0B" color="#D97706" />
            <span>{profile.stars}</span>
          </div>
          <div className="stat-pill streak" title="Chuỗi ngày học liên tiếp">
            <Flame size={15} fill="#F97316" color="#EA580C" />
            <span>{profile.streakDays}</span>
          </div>
          <button
            id="btn-open-profiles"
            className="profile-chip"
            onClick={onOpenProfiles}
            disabled={disabledNav}
            title="Đổi hồ sơ học sinh"
          >
            <AnimalAvatar avatar={profile.avatar} size={26} />
            <span>{profile.name}</span>
          </button>

          {/* Compact utility & native window controls */}
          <div className="window-controls-bar" aria-label="Điều khiển cửa sổ và hiển thị">
            <button
              id="btn-zoom-out"
              className="win-btn"
              onClick={() => onChangeUiScale(Math.max(85, uiScale - 5))}
              disabled={uiScale <= 85}
              title={`Thu nhỏ hiển thị (${uiScale}%)`}
              aria-label="Thu nhỏ cỡ hiển thị"
            >
              <ZoomOut size={15} />
            </button>
            <button
              id="btn-zoom-in"
              className="win-btn"
              onClick={() => onChangeUiScale(Math.min(110, uiScale + 5))}
              disabled={uiScale >= 110}
              title={`Phóng to hiển thị (${uiScale}%)`}
              aria-label="Phóng to cỡ hiển thị"
            >
              <ZoomIn size={15} />
            </button>
            <button
              id="btn-toggle-sound"
              className="win-btn"
              onClick={onToggleSound}
              title={soundEnabled ? 'Tắt âm thanh' : 'Bật âm thanh'}
              aria-label={soundEnabled ? 'Tắt âm thanh' : 'Bật âm thanh'}
            >
              {soundEnabled ? <Volume2 size={15} /> : <VolumeX size={15} />}
            </button>
            <span className="win-divider" aria-hidden="true" />
            <button
              id="btn-win-minimize"
              className="win-btn"
              onClick={onMinimizeWindow}
              title="Thu nhỏ cửa sổ"
              aria-label="Thu nhỏ cửa sổ"
            >
              <Minus size={15} />
            </button>
            <button
              id="btn-win-maximize"
              className="win-btn"
              onClick={onToggleMaximizeWindow}
              title={isMaximized ? 'Thu nhỏ lại kích thước vừa' : 'Phóng to toàn màn hình'}
              aria-label={isMaximized ? 'Khôi phục kích thước cửa sổ' : 'Phóng to cửa sổ'}
            >
              {isMaximized ? <Minimize2 size={15} /> : <Maximize2 size={15} />}
            </button>
            <button
              id="btn-win-close"
              className="win-btn win-btn-close"
              onClick={onCloseWindow}
              title="Tắt ứng dụng"
              aria-label="Tắt ứng dụng"
            >
              <X size={16} />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
