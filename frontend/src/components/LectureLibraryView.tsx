import { useState, type CSSProperties } from 'react';
import {
  CheckCircle2,
  GraduationCap,
  Play,
  Printer,
} from 'lucide-react';
import { GRADES, TOPICS, getGradeInfo, getTopicsByGrade } from '../engine/curriculum';
import { LECTURE_EXTRAS } from '../engine/lectureExtras';
import type { GradeLevel, StudentProfile, TopicCategory, TopicDefinition } from '../types/math';
import { MascotOwl } from './Avatars';

interface LectureLibraryViewProps {
  profile: StudentProfile;
  selectedGrade: GradeLevel;
  onSelectGrade: (grade: GradeLevel) => void;
  onStartLecture: (topic: TopicDefinition) => void;
  onOpenWorksheet: (topic: TopicDefinition) => void;
}

export function LectureLibraryView({
  profile,
  selectedGrade,
  onSelectGrade,
  onStartLecture,
  onOpenWorksheet,
}: LectureLibraryViewProps) {
  const [semesterFilter, setSemesterFilter] = useState<'all' | 1 | 2>('all');
  const [categoryFilter, setCategoryFilter] = useState<'all' | TopicCategory>('all');
  const gradeInfo = getGradeInfo(selectedGrade);
  const topics = getTopicsByGrade(selectedGrade);
  const completedSet = new Set(profile.completedLectures);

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

  const totalCompletedAll = profile.completedLectures.length;
  const gradeCompleted = topics.filter((t) => completedSet.has(t.id)).length;
  const gradePct = Math.round((gradeCompleted / Math.max(1, topics.length)) * 100);

  return (
    <div>
      {/* Lecture Library Hero */}
      <section className="card lecture-library-hero">
        <MascotOwl mood="happy" size={76} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <h1 style={{ margin: '0 0 4px', fontSize: '1.46rem', fontWeight: 800 }}>
            Thư viện 45 Bài giảng — Theo đúng thứ tự SGK Toán mới nhất
          </h1>
          <p style={{ margin: '0 0 10px', color: 'var(--ink-secondary)', fontSize: '0.9rem' }}>
            Sắp xếp chuẩn từ <strong>Học kì 1 → Học kì 2</strong> (SGK Kết nối tri thức • GDPT 2018). Mỗi bài gồm <strong>5 trang tương tác</strong> kèm giọng đọc nữ miền Bắc (+5 ★ thưởng).
          </p>
          <div className="hero-bars-grid">
            <div className="level-bar-wrap">
              <div className="level-bar-meta">
                <span>Tiến độ bài giảng {gradeInfo.title}</span>
                <span>
                  {gradeCompleted}/{topics.length} bài ({gradePct}%)
                </span>
              </div>
              <div className="progress-track" style={{ height: 9 }}>
                <div className="progress-fill emerald" style={{ width: `${gradePct}%` }} />
              </div>
            </div>
            <div className="level-bar-wrap">
              <div className="level-bar-meta" style={{ color: 'var(--sky-600)' }}>
                <span>Tổng bài giảng toàn cấp (Lớp 1–5)</span>
                <span>
                  {totalCompletedAll}/{TOPICS.length} bài
                </span>
              </div>
              <div className="progress-track" style={{ height: 9 }}>
                <div
                  className="progress-fill sky"
                  style={{ width: `${Math.round((totalCompletedAll / TOPICS.length) * 100)}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Grade Tabs */}
      <div className="grade-selector" role="tablist" aria-label="Chọn lớp học bài giảng">
        {GRADES.map((g) => (
          <button
            key={g.grade}
            id={`lecture-grade-${g.grade}`}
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
            <span className="grade-tab-age">
              {getTopicsByGrade(g.grade).length} bài giảng
            </span>
          </button>
        ))}
      </div>

      {/* Semester + Category Filter */}
      <div className="category-filter-row">
        <div className="semester-filter-group" role="group" aria-label="Lọc theo học kì">
          <button
            type="button"
            className={`semester-pill ${semesterFilter === 'all' ? 'active' : ''}`}
            onClick={() => setSemesterFilter('all')}
          >
            Cả năm ({topics.length})
          </button>
          <button
            type="button"
            className={`semester-pill hk1 ${semesterFilter === 1 ? 'active' : ''}`}
            onClick={() => setSemesterFilter(1)}
          >
            Học kì 1 ({hk1Count})
          </button>
          <button
            type="button"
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

      {/* Lecture Cards */}
      <div className="topic-grid">
        {visibleTopics.map((topic) => {
          const isDone = completedSet.has(topic.id);
          const extra = LECTURE_EXTRAS[topic.id];
          return (
            <article key={topic.id} className="card topic-card">
              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 6, marginBottom: 6, flexWrap: 'wrap' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 5, flexWrap: 'wrap' }}>
                    <span className={`semester-badge hk${topic.semester}`}>
                      {topic.textbookUnit}
                    </span>
                    <span className="topic-cat-badge" style={{ marginBottom: 0 }}>
                      {topic.category}
                    </span>
                  </div>
                  {isDone ? (
                    <span className="badge-pill mastered">
                      <CheckCircle2 size={13} /> Đã học
                    </span>
                  ) : (
                    <span className="badge-pill fresh">5 trang</span>
                  )}
                </div>
                <h3 style={{ margin: '0 0 6px', fontSize: '1rem' }}>{topic.title}</h3>
                <p style={{ margin: '0 0 10px', fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>
                  {extra?.introStory ?? topic.description}
                </p>
                <span className="topic-formula-chip">{topic.sampleFormula}</span>
              </div>

              <div className="topic-btn-row" style={{ marginTop: 6 }}>
                <button
                  id={`btn-lecture-${topic.id}`}
                  className="btn btn-primary btn-sm"
                  style={{ flex: 1 }}
                  onClick={() => onStartLecture(topic)}
                >
                  <GraduationCap size={16} />
                  <span>{isDone ? 'Xem lại bài giảng' : 'Bắt đầu nghe giảng'}</span>
                </button>
                <button
                  className="btn btn-amber btn-sm"
                  title="In phiếu 20 bài tập A4"
                  onClick={() => onOpenWorksheet(topic)}
                >
                  <Printer size={15} />
                </button>
              </div>
            </article>
          );
        })}
      </div>

      {visibleTopics.length === 0 && (
        <div className="card" style={{ textAlign: 'center', padding: 28 }}>
          <Play size={24} />
          <p>Không có bài giảng phù hợp bộ lọc này.</p>
        </div>
      )}
    </div>
  );
}
