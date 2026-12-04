import { useEffect, useMemo, useState } from 'react';
import type { AvatarId } from './components/Avatars';
import { HomeView } from './components/HomeView';
import { ParentDashboard } from './components/ParentDashboard';
import {
  PracticeView,
  type ActiveSessionConfig,
  type CompletedSessionPayload,
} from './components/PracticeView';
import { ProfileModal } from './components/ProfileModal';
import { RewardsView } from './components/RewardsView';
import { TopNav, type MainTab } from './components/TopNav';
import { getGradeInfo } from './engine/curriculum';
import { evaluateNewBadges, updateDailyStreak } from './engine/gamification';
import {
  generateExamSet,
  generatePracticeSet,
  generateWeakTopicsReviewSet,
} from './engine/generator';
import { sound } from './engine/sound';
import {
  createDefaultProfile,
  createInitialState,
  detectRuntime,
  loadAppState,
  saveAppState,
  type StorageRuntimeInfo,
} from './engine/storage';
import type { AppState, GradeLevel, StudentProfile, TopicDefinition } from './types/math';

export function App() {
  const [state, setState] = useState<AppState>(() => createInitialState());
  const [loaded, setLoaded] = useState(false);
  const [runtime, setRuntime] = useState<StorageRuntimeInfo>({ isDesktopExe: false });
  const [activeTab, setActiveTab] = useState<MainTab>('home');
  const [showProfiles, setShowProfiles] = useState(false);
  const [activeSession, setActiveSession] = useState<ActiveSessionConfig | null>(null);
  const [sessionKey, setSessionKey] = useState(0);

  // Hydrate persisted state from Go portable JSON API or localStorage
  useEffect(() => {
    let mounted = true;
    void Promise.all([loadAppState(), detectRuntime()]).then(([saved, rt]) => {
      if (!mounted) return;
      setState(saved);
      sound.enabled = saved.soundEnabled;
      setRuntime(rt);
      setLoaded(true);
    });
    return () => {
      mounted = false;
    };
  }, []);

  // Persist every state change after initial load
  useEffect(() => {
    if (!loaded) return;
    sound.enabled = state.soundEnabled;
    saveAppState(state);
  }, [state, loaded]);

  const activeProfile: StudentProfile = useMemo(() => {
    return state.profiles.find((p) => p.id === state.activeProfileId) ?? state.profiles[0];
  }, [state.profiles, state.activeProfileId]);

  function updateActiveProfile(updater: (profile: StudentProfile) => StudentProfile) {
    setState((prev) => ({
      ...prev,
      profiles: prev.profiles.map((p) =>
        p.id === activeProfile.id ? updater(p) : p,
      ),
    }));
  }

  function handleSelectGrade(grade: GradeLevel) {
    sound.click();
    updateActiveProfile((p) => ({ ...p, grade }));
  }

  function handleStartTopic(topic: TopicDefinition) {
    sound.click();
    setActiveSession({
      mode: 'practice',
      grade: topic.grade,
      topicId: topic.id,
      title: `Luyện tập: ${topic.title}`,
      questions: generatePracticeSet(topic.id, 10),
    });
    setSessionKey((k) => k + 1);
  }

  function handleStartExam(grade: GradeLevel) {
    sound.click();
    const info = getGradeInfo(grade);
    setActiveSession({
      mode: 'exam',
      grade,
      title: `Thi thử ${info.title} (${info.examQuestions} câu)`,
      questions: generateExamSet(grade, info.examQuestions),
      timeLimitSec: info.examMinutes * 60,
    });
    setSessionKey((k) => k + 1);
  }

  function handleStartWeakReview(topicIds: string[]) {
    sound.click();
    const qs = generateWeakTopicsReviewSet(topicIds, 10);
    if (qs.length === 0) return;
    setActiveSession({
      mode: 'review',
      grade: activeProfile.grade,
      title: 'Ôn tập chủ đề cần củng cố',
      questions: qs,
    });
    setSessionKey((k) => k + 1);
    setActiveTab('home');
  }

  function handleReplaySession() {
    if (!activeSession) return;
    sound.click();
    if (activeSession.mode === 'practice' && activeSession.topicId) {
      setActiveSession({
        ...activeSession,
        questions: generatePracticeSet(activeSession.topicId, 10),
      });
    } else if (activeSession.mode === 'exam') {
      const info = getGradeInfo(activeSession.grade);
      setActiveSession({
        ...activeSession,
        questions: generateExamSet(activeSession.grade, info.examQuestions),
      });
    } else {
      const topicIds = Array.from(new Set(activeSession.questions.map((q) => q.topicId)));
      setActiveSession({
        ...activeSession,
        questions: generateWeakTopicsReviewSet(topicIds, 10),
      });
    }
    setSessionKey((k) => k + 1);
  }

  function handleCompleteSession(payload: CompletedSessionPayload): string[] {
    let newlyUnlocked: string[] = [];

    setState((prev) => {
      const nextProfiles = prev.profiles.map((prof) => {
        if (prof.id !== activeProfile.id) return prof;

        const nextTopicStats = { ...prof.topicStats };
        const nowIso = new Date().toISOString();

        for (const att of payload.attempts) {
          const cur = nextTopicStats[att.topicId] ?? { attempted: 0, correct: 0 };
          nextTopicStats[att.topicId] = {
            attempted: cur.attempted + 1,
            correct: cur.correct + (att.isCorrect ? 1 : 0),
            lastPracticed: nowIso,
          };
        }

        const correctCount = payload.attempts.filter((a) => a.isCorrect).length;
        const isPerfect =
          payload.attempts.length > 0 && correctCount === payload.attempts.length;
        const streakUpdate = updateDailyStreak(prof);

        const sessionRecord = {
          id: `sess_${Date.now()}`,
          timestamp: nowIso,
          mode: payload.mode,
          grade: payload.grade,
          topicId: payload.topicId,
          topicTitle: payload.topicTitle,
          totalQuestions: payload.attempts.length,
          correctCount,
          starsEarned: payload.starsEarned,
          durationSec: payload.durationSec,
          mistakes: payload.attempts.filter((a) => !a.isCorrect),
        };

        const updated: StudentProfile = {
          ...prof,
          stars: prof.stars + payload.starsEarned,
          xp: prof.xp + payload.xpEarned,
          bestCombo: Math.max(prof.bestCombo, payload.bestCombo),
          perfectSessions: prof.perfectSessions + (isPerfect ? 1 : 0),
          examsCompleted: prof.examsCompleted + (payload.mode === 'exam' ? 1 : 0),
          topicStats: nextTopicStats,
          ...streakUpdate,
          sessions: [sessionRecord, ...prof.sessions].slice(0, 60),
        };

        newlyUnlocked = evaluateNewBadges(updated);
        if (newlyUnlocked.length > 0) {
          updated.unlockedBadges = [...updated.unlockedBadges, ...newlyUnlocked];
        }
        return updated;
      });

      return { ...prev, profiles: nextProfiles };
    });

    return newlyUnlocked;
  }

  function handleCreateProfile(name: string, grade: GradeLevel, avatar: AvatarId) {
    sound.click();
    const created = createDefaultProfile(name, grade, avatar);
    setState((prev) => ({
      ...prev,
      activeProfileId: created.id,
      profiles: [...prev.profiles, created],
    }));
  }

  function handleDeleteProfile(id: string) {
    setState((prev) => {
      if (prev.profiles.length <= 1) return prev;
      const remaining = prev.profiles.filter((p) => p.id !== id);
      return {
        ...prev,
        activeProfileId:
          prev.activeProfileId === id ? remaining[0].id : prev.activeProfileId,
        profiles: remaining,
      };
    });
  }

  return (
    <div className="app-shell">
      <TopNav
        activeTab={activeTab}
        onChangeTab={(tab) => {
          sound.click();
          setActiveTab(tab);
        }}
        profile={activeProfile}
        soundEnabled={state.soundEnabled}
        onToggleSound={() => {
          setState((prev) => {
            const next = !prev.soundEnabled;
            sound.enabled = next;
            if (next) sound.click();
            return { ...prev, soundEnabled: next };
          });
        }}
        onOpenProfiles={() => {
          sound.click();
          setShowProfiles(true);
        }}
        disabledNav={Boolean(activeSession)}
      />

      <main className="main-container">
        {activeSession ? (
          <PracticeView
            key={sessionKey}
            session={activeSession}
            onExit={() => {
              sound.click();
              setActiveSession(null);
            }}
            onComplete={handleCompleteSession}
            onReplay={handleReplaySession}
          />
        ) : activeTab === 'home' ? (
          <HomeView
            profile={activeProfile}
            selectedGrade={activeProfile.grade}
            onSelectGrade={handleSelectGrade}
            onStartTopic={handleStartTopic}
            onStartExam={handleStartExam}
            onStartWeakReview={handleStartWeakReview}
          />
        ) : activeTab === 'rewards' ? (
          <RewardsView
            profile={activeProfile}
            onChangeAvatar={(avatar) => {
              sound.click();
              updateActiveProfile((p) => ({ ...p, avatar }));
            }}
          />
        ) : (
          <ParentDashboard
            state={state}
            profile={activeProfile}
            runtime={runtime}
            onStartWeakReview={handleStartWeakReview}
            onToggleParentGate={() =>
              setState((prev) => ({
                ...prev,
                parentGateEnabled: !prev.parentGateEnabled,
              }))
            }
            onResetProfileProgress={() =>
              updateActiveProfile((p) => ({
                ...createDefaultProfile(p.name, p.grade, p.avatar),
                id: p.id,
              }))
            }
            onImportState={(imported) => setState(imported)}
          />
        )}
      </main>

      {showProfiles && (
        <ProfileModal
          profiles={state.profiles}
          activeProfileId={activeProfile.id}
          onSelectProfile={(id) => {
            sound.click();
            setState((prev) => ({ ...prev, activeProfileId: id }));
          }}
          onCreateProfile={handleCreateProfile}
          onDeleteProfile={handleDeleteProfile}
          onClose={() => setShowProfiles(false)}
        />
      )}
    </div>
  );
}

export default App;
