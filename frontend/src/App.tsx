import { useEffect, useMemo, useRef, useState } from 'react';
import type { AvatarId } from './components/Avatars';
import { HomeView } from './components/HomeView';
import { LectureLibraryView } from './components/LectureLibraryView';
import { LecturePlayerView } from './components/LecturePlayerView';
import { ParentDashboard } from './components/ParentDashboard';
import {
  PracticeView,
  type ActiveSessionConfig,
  type CompletedSessionPayload,
} from './components/PracticeView';
import { ProfileModal } from './components/ProfileModal';
import { RewardsView } from './components/RewardsView';
import { TopNav, type MainTab } from './components/TopNav';
import {
  TopicDetailView,
  type PracticeLaunchOptions,
} from './components/TopicDetailView';
import { WorksheetView } from './components/WorksheetView';
import { getGradeInfo } from './engine/curriculum';
import {
  evaluateNewBadges,
  getTodayKey,
  updateDailyStreak,
} from './engine/gamification';
import {
  generateExamSet,
  generatePracticeSet,
  generateWeakTopicsReviewSet,
} from './engine/generator';
import { sound } from './engine/sound';
import {
  createDefaultProfile,
  createInitialState,
  desktopClose,
  desktopMinimize,
  desktopToggleMaximize,
  detectRuntime,
  loadAppState,
  resetAllAppState,
  saveAppState,
  type StorageRuntimeInfo,
} from './engine/storage';
import type { AppState, GradeLevel, StudentProfile, TopicDefinition } from './types/math';

export function App() {
  const [state, setState] = useState<AppState>(() => createInitialState());
  const [loaded, setLoaded] = useState(false);
  const [runtime, setRuntime] = useState<StorageRuntimeInfo>({
    isDesktopExe: false,
    hasWindowControls: false,
    maximized: false,
  });
  const [isMaximized, setIsMaximized] = useState(false);
  const [activeTab, setActiveTab] = useState<MainTab>('home');
  const [showProfiles, setShowProfiles] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState<TopicDefinition | null>(null);
  const [lectureTopic, setLectureTopic] = useState<TopicDefinition | null>(null);
  const [worksheetTopic, setWorksheetTopic] = useState<TopicDefinition | null>(null);
  const [activeSession, setActiveSession] = useState<ActiveSessionConfig | null>(null);
  const [sessionKey, setSessionKey] = useState(0);

  // Live active study timer seconds not yet flushed into persisted state
  const [liveUnsavedSec, setLiveUnsavedSec] = useState(0);
  const liveUnsavedRef = useRef(0);

  useEffect(() => {
    let mounted = true;
    void Promise.all([loadAppState(), detectRuntime()]).then(([saved, rt]) => {
      if (!mounted) return;
      setState(saved);
      sound.enabled = saved.soundEnabled;
      setRuntime(rt);
      setIsMaximized(rt.maximized);
      setLoaded(true);
    });
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    if (!loaded) return;
    sound.enabled = state.soundEnabled;
    saveAppState(state);
  }, [state, loaded]);

  // Apply user-selected UI zoom scale smoothly to root font-size
  useEffect(() => {
    const pct = state.uiScale || 100;
    document.documentElement.style.fontSize = `${(15 * pct) / 100}px`;
  }, [state.uiScale]);

  const activeProfile: StudentProfile = useMemo(() => {
    return state.profiles.find((p) => p.id === state.activeProfileId) ?? state.profiles[0];
  }, [state.profiles, state.activeProfileId]);

  const isActivelyStudying = Boolean(activeSession || selectedTopic || lectureTopic);

  function flushStudySeconds() {
    const secToAdd = liveUnsavedRef.current;
    if (secToAdd <= 0) return;
    liveUnsavedRef.current = 0;
    setLiveUnsavedSec(0);
    const today = getTodayKey();
    setState((prev) => ({
      ...prev,
      profiles: prev.profiles.map((p) =>
        p.id === prev.activeProfileId
          ? {
              ...p,
              studyTimeByDate: {
                ...p.studyTimeByDate,
                [today]: (p.studyTimeByDate[today] ?? 0) + secToAdd,
              },
            }
          : p,
      ),
    }));
  }

  // Track active study time every second while viewing a detailed lesson, lecture, or practicing
  useEffect(() => {
    if (!isActivelyStudying) {
      flushStudySeconds();
      return;
    }
    const tick = window.setInterval(() => {
      liveUnsavedRef.current += 1;
      setLiveUnsavedSec(liveUnsavedRef.current);
      if (liveUnsavedRef.current >= 15) {
        flushStudySeconds();
      }
    }, 1000);
    return () => {
      window.clearInterval(tick);
      flushStudySeconds();
    };
  }, [isActivelyStudying]);

  const todayKey = getTodayKey();
  const todayStudySec = (activeProfile.studyTimeByDate[todayKey] ?? 0) + liveUnsavedSec;

  function updateActiveProfile(updater: (profile: StudentProfile) => StudentProfile) {
    setState((prev) => ({
      ...prev,
      profiles: prev.profiles.map((p) => (p.id === activeProfile.id ? updater(p) : p)),
    }));
  }

  function handleCompleteLecture(topicId: string) {
    flushStudySeconds();
    updateActiveProfile((prof) => {
      const alreadyDone = prof.completedLectures.includes(topicId);
      const streakUpdate = updateDailyStreak(prof);
      const updated: StudentProfile = {
        ...prof,
        completedLectures: alreadyDone
          ? prof.completedLectures
          : [...prof.completedLectures, topicId],
        stars: prof.stars + (alreadyDone ? 0 : 5),
        xp: prof.xp + (alreadyDone ? 0 : 15),
        ...streakUpdate,
      };
      const unlocked = evaluateNewBadges(updated);
      if (unlocked.length > 0) {
        updated.unlockedBadges = [...updated.unlockedBadges, ...unlocked];
      }
      return updated;
    });
  }

  function handleSelectGrade(grade: GradeLevel) {
    sound.click();
    updateActiveProfile((p) => ({ ...p, grade }));
  }

  function handleOpenTopicDetail(topic: TopicDefinition) {
    sound.click();
    setSelectedTopic(topic);
  }

  function handleLaunchPractice(opts: PracticeLaunchOptions) {
    sound.click();
    setSelectedTopic(null);
    setActiveSession({
      mode: 'practice',
      grade: opts.topic.grade,
      difficulty: opts.difficulty,
      preferredAnswerMode: opts.preferredAnswerMode,
      topicId: opts.topic.id,
      title: `Luyện tập: ${opts.topic.title}`,
      questions: generatePracticeSet(opts.topic.id, opts.questionCount, opts.difficulty),
    });
    setSessionKey((k) => k + 1);
  }

  function handleQuickStartTopic(topic: TopicDefinition) {
    handleLaunchPractice({
      topic,
      difficulty: 'medium',
      questionCount: 10,
      preferredAnswerMode: topic.grade >= 3 ? 'type' : 'choice',
    });
  }

  function handleStartExam(grade: GradeLevel) {
    sound.click();
    setSelectedTopic(null);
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
    setSelectedTopic(null);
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
        questions: generatePracticeSet(
          activeSession.topicId,
          activeSession.questions.length,
          activeSession.difficulty ?? 'medium',
        ),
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
    flushStudySeconds();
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
          difficulty: payload.difficulty,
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

  function handleUpdateProfileInfo(updates: {
    name?: string;
    grade?: GradeLevel;
    avatar?: AvatarId;
    dailyStudyGoalMin?: number;
    studyReminderEnabled?: boolean;
  }) {
    sound.click();
    updateActiveProfile((p) => ({
      ...p,
      ...(updates.name !== undefined ? { name: updates.name } : {}),
      ...(updates.grade !== undefined ? { grade: updates.grade } : {}),
      ...(updates.avatar !== undefined ? { avatar: updates.avatar } : {}),
      ...(updates.dailyStudyGoalMin !== undefined
        ? { dailyStudyGoalMin: updates.dailyStudyGoalMin }
        : {}),
      ...(updates.studyReminderEnabled !== undefined
        ? { studyReminderEnabled: updates.studyReminderEnabled }
        : {}),
    }));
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

  async function handleMinimizeWindow() {
    sound.click();
    if (runtime.hasWindowControls) {
      await desktopMinimize();
    } else if (document.fullscreenElement) {
      await document.exitFullscreen().catch(() => {});
      setIsMaximized(false);
    }
  }

  async function handleToggleMaximizeWindow() {
    sound.click();
    if (runtime.hasWindowControls) {
      const next = await desktopToggleMaximize();
      if (next !== null) setIsMaximized(next);
      return;
    }
    // Web browser fallback: toggle Fullscreen
    if (!document.fullscreenElement) {
      await document.documentElement.requestFullscreen?.().catch(() => {});
      setIsMaximized(true);
    } else {
      await document.exitFullscreen?.().catch(() => {});
      setIsMaximized(false);
    }
  }

  async function handleCloseWindow() {
    flushStudySeconds();
    if (runtime.hasWindowControls) {
      await desktopClose();
    } else {
      window.close();
    }
  }

  return (
    <div className="app-shell">
      <TopNav
        activeTab={activeTab}
        onChangeTab={(tab) => {
          sound.click();
          setSelectedTopic(null);
          setLectureTopic(null);
          setWorksheetTopic(null);
          setActiveTab(tab);
        }}
        profile={activeProfile}
        todayStudySec={todayStudySec}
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
        uiScale={state.uiScale}
        onChangeUiScale={(nextScale) => {
          sound.click();
          setState((prev) => ({ ...prev, uiScale: nextScale }));
        }}
        isMaximized={isMaximized}
        onMinimizeWindow={() => void handleMinimizeWindow()}
        onToggleMaximizeWindow={() => void handleToggleMaximizeWindow()}
        onCloseWindow={() => void handleCloseWindow()}
        disabledNav={Boolean(activeSession)}
      />

      <main className="main-container">
        {activeSession ? (
          <PracticeView
            key={sessionKey}
            session={activeSession}
            todayStudySec={todayStudySec}
            dailyGoalMin={activeProfile.dailyStudyGoalMin}
            studyReminderEnabled={activeProfile.studyReminderEnabled}
            onExit={() => {
              sound.click();
              flushStudySeconds();
              setActiveSession(null);
            }}
            onComplete={handleCompleteSession}
            onReplay={handleReplaySession}
          />
        ) : worksheetTopic ? (
          <WorksheetView
            topic={worksheetTopic}
            profile={activeProfile}
            onBack={() => {
              sound.click();
              setWorksheetTopic(null);
            }}
          />
        ) : lectureTopic ? (
          <LecturePlayerView
            key={lectureTopic.id}
            topic={lectureTopic}
            alreadyCompleted={activeProfile.completedLectures.includes(lectureTopic.id)}
            onBack={() => {
              sound.click();
              flushStudySeconds();
              setLectureTopic(null);
            }}
            onCompleteLecture={handleCompleteLecture}
            onStartPractice={(topic) => {
              setLectureTopic(null);
              handleQuickStartTopic(topic);
            }}
            onOpenWorksheet={(topic) => {
              sound.click();
              setWorksheetTopic(topic);
            }}
          />
        ) : selectedTopic ? (
          <TopicDetailView
            topic={selectedTopic}
            profile={activeProfile}
            onBack={() => {
              sound.click();
              setSelectedTopic(null);
            }}
            onStartPractice={handleLaunchPractice}
            onStartLecture={(topic) => {
              sound.click();
              setLectureTopic(topic);
            }}
            onOpenWorksheet={(topic) => {
              sound.click();
              setWorksheetTopic(topic);
            }}
          />
        ) : activeTab === 'home' ? (
          <HomeView
            profile={activeProfile}
            todayStudySec={todayStudySec}
            selectedGrade={activeProfile.grade}
            onSelectGrade={handleSelectGrade}
            onOpenTopicDetail={handleOpenTopicDetail}
            onStartLecture={(topic) => {
              sound.click();
              setLectureTopic(topic);
            }}
            onOpenWorksheet={(topic) => {
              sound.click();
              setWorksheetTopic(topic);
            }}
            onStartExam={handleStartExam}
            onStartWeakReview={handleStartWeakReview}
          />
        ) : activeTab === 'lectures' ? (
          <LectureLibraryView
            profile={activeProfile}
            selectedGrade={activeProfile.grade}
            onSelectGrade={handleSelectGrade}
            onStartLecture={(topic) => {
              sound.click();
              setLectureTopic(topic);
            }}
            onOpenWorksheet={(topic) => {
              sound.click();
              setWorksheetTopic(topic);
            }}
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
            todayStudySec={todayStudySec}
            runtime={runtime}
            onUpdateProfileInfo={handleUpdateProfileInfo}
            onOpenProfiles={() => {
              sound.click();
              setShowProfiles(true);
            }}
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
                dailyStudyGoalMin: p.dailyStudyGoalMin,
                studyReminderEnabled: p.studyReminderEnabled,
              }))
            }
            onResetEntireApp={async () => {
              sound.click();
              const fresh = await resetAllAppState();
              setActiveSession(null);
              setSelectedTopic(null);
              setLectureTopic(null);
              setWorksheetTopic(null);
              setShowProfiles(false);
              liveUnsavedRef.current = 0;
              setLiveUnsavedSec(0);
              setState(fresh);
            }}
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
