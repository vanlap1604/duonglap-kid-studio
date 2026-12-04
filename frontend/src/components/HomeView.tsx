import { useState, type CSSProperties } from 'react';
import {
  AlertCircle,
  BarChart3,
  BookOpen,
  Box,
  Calculator,
  Clock,
  Divide,
  Gauge,
  GraduationCap,
  Grid2x2,
  Percent,
  PieChart,
  Printer,
  Ruler,
  Scale,
  Search,
  Sparkles,
  Square,
  Timer,
  Triangle,
} from 'lucide-react';
import { GRADES, getGradeInfo, getTopicsByGrade } from '../engine/curriculum';
import { getLevelInfo } from '../engine/gamification';
import type { GradeLevel, StudentProfile, TopicCategory, TopicDefinition } from '../types/math';
import { MascotOwl } from './Avatars';

interface HomeViewProps {
  profile: StudentProfile;
  todayStudySec: number;
  selectedGrade: GradeLevel;
  onSelectGrade: (grade: GradeLevel) => void;
  onOpenTopicDetail: (topic: TopicDefinition) => void;
  onStartLecture: (topic: TopicDefinition) => void;
  onOpenWorksheet: (topic: TopicDefinition) => void;
  onStartExam: (grade: GradeLevel) => void;
  onStartWeakReview: (topicIds: string[]) => void;
}

function TopicIcon({ name }: { name: string }) {
  const props = { size: 22, strokeWidth: 2.2 };
  switch (name) {
    case 'scale':
      return <Scale {...props} />;
    case 'clock':
      return <Clock {...props} />;
    case 'calculator':
      return <Calculator {...props} />;
    case 'search':
      return <Search {...props} />;
    case 'grid':
      return <Grid2x2 {...props} />;
    case 'ruler':
      return <Ruler {...props} />;
    case 'book':
      return <BookOpen {...props} />;
    case 'square':
      return <Square {...props} />;
    case 'sparkles':
      return <Sparkles {...props} />;
    case 'bar-chart':
      return <BarChart3 {...props} />;
    case 'pie':
      return <PieChart {...props} />;
    case 'divide':
      return <Divide {...props} />;
    case 'percent':
      return <Percent {...props} />;
    case 'triangle':
      return <Triangle {...props} />;
    case 'box':
      return <Box {...props} />;
    case 'gauge':
      return <Gauge {...props} />;
    default:
      return <Calculator {...props} />;
  }
}

export function HomeView({
  profile,
  todayStudySec,
  selectedGrade,
  onSelectGrade,
  onOpenTopicDetail,
  onStartLecture,
  onOpenWorksheet,
  onStartExam,
  onStartWeakReview,
}: HomeViewProps) {
  const [semesterFilter, setSemesterFilter] = useState<'all' | 1 | 2>('all');
  const [categoryFilter, setCategoryFilter] = useState<'all' | TopicCategory>('all');
  const level = getLevelInfo(profile.xp);
  const gradeInfo = getGradeInfo(selectedGrade);
  const topics = getTopicsByGrade(selectedGrade);

  const semesterTopics =
    semesterFilter === 'all' ? topics : topics.filter((t) => t.semester === semesterFilter);

  const availableCategories = Array.from(new Set(semesterTopics.map((t) => t.category)));
  const effectiveCategory =
    categoryFilter === 'all' || availableCategories.includes(categoryFilter)
      ? categoryFilter
      : 'all';
  const visibleTopics =
    effectiveCategory === 'all'
      ? semesterTopics
      : semesterTopics.filter((t) => t.category === effectiveCategory);

  const hk1Count = topics.filter((t) => t.semester === 1).length;
  const hk2Count = topics.filter((t) => t.semester === 2).length;

  const todayMin = Math.floor(todayStudySec / 60);
  const todayRemSec = todayStudySec % 60;
  const goalMin = profile.dailyStudyGoalMin || 20;
  const studyGoalPct = Math.min(100, Math.round((todayStudySec / (goalMin * 60)) * 100));

  const weakTopics = topics.filter((t) => {
    const st = profile.topicStats[t.id];
    return st && st.attempted >= 3 && st.correct / st.attempted < 0.75;
  });

  return (
    <div>
      {/* Compact Hero Banner */}
      <section className="hero-grid">
        <div className="card hero-welcome">
          <MascotOwl mood="happy" size={72} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <h1>Chào {profile.name}! Hôm nay con muốn học gì?</h1>
            <p>
              <strong>Cấp {level.level} — {level.title}</strong> ({profile.xp}/{level.nextXp} XP)
            </p>
            <div className="hero-bars-grid">
              <div className="level-bar-wrap">
                <div className="level-bar-meta">
                  <span>Kinh nghiệm (XP)</span>
                  <span>{level.progressPercent}%</span>
                </div>
                <div className="progress-track" style={{ height: 9 }}>
                  <div className="progress-fill" style={{ width: `${level.progressPercent}%` }} />
                </div>
              </div>
              <div className="level-bar-wrap">
                <div className="level-bar-meta" style={{ color: studyGoalPct >= 100 ? 'var(--emerald-600)' : 'var(--sky-600)' }}>
                  <span>
                    ⏱ Hôm nay: {todayMin}p {todayRemSec < 10 ? `0${todayRemSec}` : todayRemSec}s
                  </span>
                  <span>Mục tiêu {goalMin}p</span>
                </div>
                <div className="progress-track" style={{ height: 9 }}>
                  <div
                    className={`progress-fill ${studyGoalPct >= 100 ? 'emerald' : 'sky'}`}
                    style={{ width: `${studyGoalPct}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="card exam-cta-card">
          <div>
            <h2>Thi thử tính giờ — {gradeInfo.title}</h2>
            <p>
              Tổng hợp <strong>{gradeInfo.examQuestions} câu hỏi</strong> các chủ đề {gradeInfo.title} trong{' '}
              <strong>{gradeInfo.examMinutes} phút</strong>.
            </p>
          </div>
          <button
            id="btn-start-exam"
            className="btn btn-coral"
            onClick={() => onStartExam(selectedGrade)}
          >
            <Timer size={18} />
            <span>Bắt đầu thi thử {gradeInfo.title}</span>
          </button>
        </div>
      </section>

      {/* Weak Topics Gentle Reminder */}
      {weakTopics.length > 0 && (
        <div className="weak-alert-banner">
          <div className="weak-alert-text">
            <AlertCircle size={20} color="#D97706" />
            <span>
              Cú Mèo gợi ý ôn lại {weakTopics.length} chủ đề cần củng cố:{' '}
              <strong>{weakTopics.map((t) => t.shortTitle).join(', ')}</strong>
            </span>
          </div>
          <button
            id="btn-start-weak-review"
            className="btn btn-amber btn-sm"
            onClick={() => onStartWeakReview(weakTopics.map((t) => t.id))}
          >
            Ôn tập ngay (10 câu)
          </button>
        </div>
      )}

      {/* Grade Selector */}
      <section aria-label="Chọn khối lớp">
        <div className="section-header">
          <div>
            <h2 className="section-title">
              Chương trình SGK Toán mới nhất — Kết nối tri thức ({topics.length} chuyên đề {gradeInfo.title})
            </h2>
            <p className="section-sub">{gradeInfo.subtitle}</p>
          </div>
        </div>

        <div className="grade-selector" role="tablist" aria-label="Khối lớp">
          {GRADES.map((g) => (
            <button
              key={g.grade}
              id={`grade-tab-${g.grade}`}
              role="tab"
              aria-selected={selectedGrade === g.grade}
              className={`grade-tab ${selectedGrade === g.grade ? 'active' : ''}`}
              style={{ '--grade-color': g.color } as CSSProperties}
              onClick={() => {
                setSemesterFilter('all');
                setCategoryFilter('all');
                onSelectGrade(g.grade);
              }}
            >
              <span className="grade-tab-title">{g.title}</span>
              <span className="grade-tab-age">{g.ageRange}</span>
            </button>
          ))}
        </div>

        {/* Semester + Category Filter Pills */}
        <div className="category-filter-row" aria-label="Lọc theo học kì và mảng kiến thức">
          <div className="semester-filter-group" role="group" aria-label="Lọc theo học kì">
            <button
              type="button"
              id="btn-sem-all"
              className={`semester-pill ${semesterFilter === 'all' ? 'active' : ''}`}
              onClick={() => setSemesterFilter('all')}
            >
              Cả năm ({topics.length})
            </button>
            <button
              type="button"
              id="btn-sem-1"
              className={`semester-pill hk1 ${semesterFilter === 1 ? 'active' : ''}`}
              onClick={() => setSemesterFilter(1)}
            >
              Học kì 1 ({hk1Count})
            </button>
            <button
              type="button"
              id="btn-sem-2"
              className={`semester-pill hk2 ${semesterFilter === 2 ? 'active' : ''}`}
              onClick={() => setSemesterFilter(2)}
            >
              Học kì 2 ({hk2Count})
            </button>
          </div>

          <button
            type="button"
            className={`cat-pill ${effectiveCategory === 'all' ? 'active' : ''}`}
            onClick={() => setCategoryFilter('all')}
          >
            Tất cả ({semesterTopics.length})
          </button>
          {availableCategories.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`cat-pill ${effectiveCategory === cat ? 'active' : ''}`}
              onClick={() => setCategoryFilter(cat)}
            >
              {cat} ({semesterTopics.filter((t) => t.category === cat).length})
            </button>
          ))}
        </div>
      </section>

      {/* Topics Grid */}
      <section aria-label={`Danh sách chủ đề ${gradeInfo.title}`}>
        <div className="topic-grid">
          {visibleTopics.map((topic) => {
            const stat = profile.topicStats[topic.id];
            const attempted = stat?.attempted ?? 0;
            const accuracy = attempted > 0 ? Math.round((stat.correct / attempted) * 100) : 0;

            let statusClass = 'fresh';
            let statusText = 'Chưa học';
            if (attempted > 0) {
              if (attempted >= 8 && accuracy >= 85) {
                statusClass = 'mastered';
                statusText = `Thành thạo (${accuracy}%)`;
              } else if (accuracy < 70) {
                statusClass = 'weak';
                statusText = `Cần ôn thêm (${accuracy}%)`;
              } else {
                statusClass = 'learning';
                statusText = `Đang luyện (${accuracy}%)`;
              }
            }

            return (
              <article key={topic.id} className="card topic-card">
                <div>
                  <div className="topic-card-top">
                    <div className={`topic-icon-box accent-${topic.accent}`}>
                      <TopicIcon name={topic.icon} />
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 5, flexWrap: 'wrap', marginBottom: 4 }}>
                        <span className={`semester-badge hk${topic.semester}`}>
                          {topic.textbookUnit}
                        </span>
                        <span className="topic-cat-badge" style={{ marginBottom: 0 }}>
                          {topic.category}
                        </span>
                      </div>
                      <h3>{topic.title}</h3>
                      <p>{topic.description}</p>
                    </div>
                  </div>
                  <div style={{ marginTop: 10 }}>
                    <span className="topic-formula-chip">{topic.sampleFormula}</span>
                  </div>
                </div>

                <div className="topic-card-footer">
                  <div className="topic-mastery-row">
                    <span>{attempted > 0 ? `Đã làm ${attempted} câu` : 'Bài giảng + 20 bài in giấy'}</span>
                    <span className={`badge-pill ${statusClass}`}>{statusText}</span>
                  </div>
                  <div className="progress-track" style={{ height: 7 }}>
                    <div
                      className={`progress-fill ${statusClass === 'mastered' ? 'emerald' : statusClass === 'weak' ? 'amber' : ''}`}
                      style={{ width: `${attempted === 0 ? 0 : Math.max(10, accuracy)}%` }}
                    />
                  </div>
                  <div className="topic-btn-row">
                    <button
                      id={`btn-home-lecture-${topic.id}`}
                      className="btn btn-secondary btn-sm"
                      title="Mở bài giảng tương tác 5 trang"
                      onClick={() => onStartLecture(topic)}
                    >
                      <GraduationCap size={15} />
                      <span>Bài giảng</span>
                    </button>
                    <button
                      id={`btn-topic-${topic.id}`}
                      className="btn btn-primary btn-sm"
                      style={{ flex: 1 }}
                      onClick={() => onOpenTopicDetail(topic)}
                    >
                      <BookOpen size={15} />
                      <span>Luyện tập</span>
                    </button>
                    <button
                      id={`btn-print-${topic.id}`}
                      className="btn btn-amber btn-sm"
                      title="Mở phiếu 20 bài tập để in ra giấy A4"
                      onClick={() => onOpenWorksheet(topic)}
                    >
                      <Printer size={15} />
                      <span>In 20</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
