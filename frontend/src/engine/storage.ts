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
    bestCombo: 0,
    perfectSessions: 0,
    examsCompleted: 0,
    topicStats: {},
    unlockedBadges: [],
    sessions: [],
  };
}

export function createInitialState(): AppState {
  const starter = createDefaultProfile('Bé Minh', 1, 'owl');
  return {
    version: 1,
    activeProfileId: starter.id,
    soundEnabled: true,
    parentGateEnabled: true,
    profiles: [starter],
  };
}

function isValidState(data: unknown): data is AppState {
  if (!data || typeof data !== 'object') return false;
  const candidate = data as Partial<AppState>;
  return (
    Array.isArray(candidate.profiles) &&
    candidate.profiles.length > 0 &&
    typeof candidate.activeProfileId === 'string'
  );
}

export interface StorageRuntimeInfo {
  isDesktopExe: boolean;
  dataPath?: string;
}

export async function detectRuntime(): Promise<StorageRuntimeInfo> {
  try {
    const res = await fetch('/api/health', { cache: 'no-store' });
    if (res.ok) {
      const json = (await res.json()) as { ok?: boolean; mode?: string; dataPath?: string };
      if (json.ok && json.mode === 'desktop') {
        return { isDesktopExe: true, dataPath: json.dataPath };
      }
    }
  } catch {
    // Running as static web or Vite dev server
  }
  return { isDesktopExe: false };
}

export async function loadAppState(): Promise<AppState> {
  // 1. Try portable desktop JSON API first
  try {
    const res = await fetch('/api/state', { cache: 'no-store' });
    if (res.ok) {
      const parsed = (await res.json()) as unknown;
      if (isValidState(parsed)) {
        try {
          localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(parsed));
        } catch {
          // ignore quota error
        }
        return parsed;
      }
    }
  } catch {
    // fallback to localStorage
  }

  // 2. Fallback to browser localStorage
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as unknown;
      if (isValidState(parsed)) {
        return parsed;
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

  // Debounce desktop disk write slightly so rapid state changes batch cleanly
  if (typeof window !== 'undefined') {
    if (pendingTimer !== null) {
      window.clearTimeout(pendingTimer);
    }
    pendingTimer = window.setTimeout(() => {
      void fetch('/api/state', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: serialized,
      }).catch(() => {
        // Not running in desktop Go host — localStorage already saved it
      });
    }, 150);
  }
}
