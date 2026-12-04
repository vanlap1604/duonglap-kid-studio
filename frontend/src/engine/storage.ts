import type { AppState, GradeLevel, StudentProfile } from '../types/math';

const LOCAL_STORAGE_KEY = 'duonglap_kid_studio_state_v1';

export function createDefaultProfile(
  name = 'Bé Minh',
  grade: GradeLevel = 1,
  avatar: StudentProfile['avatar'] = 'owl',
): StudentProfile {
  return {
    id: `kid_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    name,
    avatar,
    grade,
    stars: 0,
    xp: 0,
    streakDays: 0,
    studyDates: [],
    studyTimeByDate: {},
    dailyStudyGoalMin: 20,
    studyReminderEnabled: true,
    bestCombo: 0,
    perfectSessions: 0,
    examsCompleted: 0,
    topicStats: {},
    completedLectures: [],
    unlockedBadges: [],
    sessions: [],
  };
}

export function createInitialState(): AppState {
  const starter = createDefaultProfile('Bé Minh', 1, 'owl');
  return {
    version: 2,
    activeProfileId: starter.id,
    soundEnabled: true,
    parentGateEnabled: true,
    uiScale: 100,
    profiles: [starter],
  };
}

function normalizeProfile(raw: Partial<StudentProfile>): StudentProfile {
  const fallback = createDefaultProfile(raw.name || 'Bé Minh', raw.grade || 1, raw.avatar || 'owl');
  const sessions = Array.isArray(raw.sessions) ? raw.sessions : [];
  const studyTimeByDate: Record<string, number> =
    raw.studyTimeByDate && typeof raw.studyTimeByDate === 'object'
      ? { ...raw.studyTimeByDate }
      : {};

  // Backfill studyTimeByDate from historical sessions if upgrading from v1
  if (Object.keys(studyTimeByDate).length === 0 && sessions.length > 0) {
    for (const s of sessions) {
      const dateKey = s.timestamp ? s.timestamp.slice(0, 10) : '';
      if (dateKey && Number.isFinite(s.durationSec)) {
        studyTimeByDate[dateKey] = (studyTimeByDate[dateKey] ?? 0) + Math.max(0, s.durationSec);
      }
    }
  }

  return {
    ...fallback,
    ...raw,
    sessions,
    studyDates: Array.isArray(raw.studyDates) ? raw.studyDates : [],
    completedLectures: Array.isArray(raw.completedLectures) ? raw.completedLectures : [],
    unlockedBadges: Array.isArray(raw.unlockedBadges) ? raw.unlockedBadges : [],
    topicStats: raw.topicStats && typeof raw.topicStats === 'object' ? raw.topicStats : {},
    studyTimeByDate,
    dailyStudyGoalMin:
      typeof raw.dailyStudyGoalMin === 'number' && raw.dailyStudyGoalMin >= 5
        ? raw.dailyStudyGoalMin
        : 20,
    studyReminderEnabled:
      typeof raw.studyReminderEnabled === 'boolean' ? raw.studyReminderEnabled : true,
  };
}

function normalizeState(data: unknown): AppState | null {
  if (!data || typeof data !== 'object') return null;
  const candidate = data as Partial<AppState>;
  if (!Array.isArray(candidate.profiles) || candidate.profiles.length === 0) return null;
  const profiles = candidate.profiles.map((p) => normalizeProfile(p));
  const activeProfileId =
    typeof candidate.activeProfileId === 'string' &&
    profiles.some((p) => p.id === candidate.activeProfileId)
      ? candidate.activeProfileId
      : profiles[0].id;

  return {
    version: 2,
    activeProfileId,
    soundEnabled: typeof candidate.soundEnabled === 'boolean' ? candidate.soundEnabled : true,
    parentGateEnabled:
      typeof candidate.parentGateEnabled === 'boolean' ? candidate.parentGateEnabled : true,
    uiScale:
      typeof candidate.uiScale === 'number' && candidate.uiScale >= 80 && candidate.uiScale <= 115
        ? candidate.uiScale
        : 100,
    profiles,
  };
}

export interface StorageRuntimeInfo {
  isDesktopExe: boolean;
  hasWindowControls: boolean;
  maximized: boolean;
  storageMode?: 'internal' | 'browser';
  hasTTS?: boolean;
}

export async function detectRuntime(): Promise<StorageRuntimeInfo> {
  try {
    const res = await fetch('/api/health', { cache: 'no-store' });
    if (res.ok) {
      const json = (await res.json()) as {
        ok?: boolean;
        mode?: string;
        storageMode?: string;
        hasTTS?: boolean;
        hasWindowControls?: boolean;
        maximized?: boolean;
      };
      if (json.ok && json.mode === 'desktop') {
        return {
          isDesktopExe: true,
          hasWindowControls: Boolean(json.hasWindowControls),
          maximized: Boolean(json.maximized),
          storageMode: 'internal',
          hasTTS: Boolean(json.hasTTS),
        };
      }
    }
  } catch {
    // Running as static web or Vite dev server
  }
  return {
    isDesktopExe: false,
    hasWindowControls: false,
    maximized: false,
    storageMode: 'browser',
    hasTTS: false,
  };
}

export async function desktopMinimize(): Promise<boolean> {
  try {
    const res = await fetch('/api/window/minimize', { method: 'POST' });
    return res.ok;
  } catch {
    return false;
  }
}

export async function desktopToggleMaximize(): Promise<boolean | null> {
  try {
    const res = await fetch('/api/window/toggle-maximize', { method: 'POST' });
    if (res.ok) {
      const json = (await res.json()) as { maximized?: boolean };
      return Boolean(json.maximized);
    }
  } catch {
    // ignore
  }
  return null;
}

export async function desktopClose(): Promise<boolean> {
  try {
    const res = await fetch('/api/window/close', { method: 'POST' });
    return res.ok;
  } catch {
    return false;
  }
}

export async function loadAppState(): Promise<AppState> {
  // 1. Try internal desktop storage API first
  try {
    const res = await fetch('/api/state', { cache: 'no-store' });
    if (res.ok) {
      const parsed = (await res.json()) as unknown;
      const normalized = normalizeState(parsed);
      if (normalized) {
        try {
          localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(normalized));
        } catch {
          // ignore quota error
        }
        return normalized;
      }
    }
  } catch {
    // fallback to localStorage
  }

  // 2. Fallback to browser/WebView2 internal localStorage
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as unknown;
      const normalized = normalizeState(parsed);
      if (normalized) {
        return normalized;
      }
    }
  } catch {
    // ignore corrupt storage
  }

  return createInitialState();
}

let pendingTimer: number | null = null;

export function saveAppState(state: AppState): void {
  const serialized = JSON.stringify(state);
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, serialized);
  } catch {
    // ignore
  }

  if (typeof window !== 'undefined') {
    if (pendingTimer !== null) {
      window.clearTimeout(pendingTimer);
    }
    pendingTimer = window.setTimeout(() => {
      pendingTimer = null;
      void fetch('/api/state', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: serialized,
        keepalive: true,
      }).catch(() => {
        // Not running in desktop Go host
      });
    }, 60);
  }
}

export async function resetAllAppState(): Promise<AppState> {
  if (typeof window !== 'undefined' && pendingTimer !== null) {
    window.clearTimeout(pendingTimer);
    pendingTimer = null;
  }
  try {
    localStorage.removeItem(LOCAL_STORAGE_KEY);
  } catch {
    // ignore
  }
  try {
    await fetch('/api/state', { method: 'DELETE', cache: 'no-store' });
  } catch {
    // Not running in desktop Go host
  }
  const fresh = createInitialState();
  saveAppState(fresh);
  return fresh;
}
