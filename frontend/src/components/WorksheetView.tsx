import { useRef, useState } from 'react';
import {
  ArrowLeft,
  Download,
  Printer,
  RefreshCw,
} from 'lucide-react';
import { generateWorksheet20 } from '../engine/generator';
import { getLessonGuide } from '../engine/lessons';
import type { MathQuestion, StudentProfile, TopicDefinition } from '../types/math';
import { VisualAid } from './VisualAid';

interface WorksheetViewProps {
  topic: TopicDefinition;
  profile: StudentProfile;
  onBack: () => void;
}

const CHOICE_LETTERS = ['A', 'B', 'C', 'D'];

export function WorksheetView({ topic, profile, onBack }: WorksheetViewProps) {
  const [questions, setQuestions] = useState<MathQuestion[]>(() => generateWorksheet20(topic.id));
  const [showVisuals, setShowVisuals] = useState(true);
  const [showSummaryBox, setShowSummaryBox] = useState(true);
  const [includeAnswerKey, setIncludeAnswerKey] = useState(true);
  const paperRef = useRef<HTMLDivElement | null>(null);

  const lesson = getLessonGuide(topic.id);

  function handleRegenerate() {
    setQuestions(generateWorksheet20(topic.id));
  }

  function handlePrint() {
    window.print();
  }

  function handleDownloadHtml() {
    if (!paperRef.current) return;
    const htmlContent = `<!doctype html>
<html lang="vi">
<head>
<meta charset="UTF-8" />
<title>Phiếu 20 bài tập — ${topic.title}</title>
<style>
  @page { size: A4; margin: 12mm 14mm; }
  * { box-sizing: border-box; }
  body { font-family: 'Segoe UI', Arial, sans-serif; color: #0f172a; margin: 0; padding: 14px; background: #fff; font-size: 13px; line-height: 1.45; }
  .worksheet-header { border: 2px solid #0f766e; border-radius: 10px; padding: 12px 16px; margin-bottom: 12px; }
  .worksheet-brand { font-size: 11px; font-weight: 800; color: #0f766e; text-transform: uppercase; letter-spacing: 0.04em; }
  .worksheet-title { font-size: 18px; font-weight: 900; margin: 4px 0 6px; text-align: center; }
  .worksheet-meta-row { display: flex; justify-content: space-between; flex-wrap: wrap; gap: 10px; font-size: 12.5px; border-top: 1px dashed #94a3b8; padding-top: 8px; margin-top: 6px; }
  .worksheet-formula-box { background: #f8fafc; border: 1.5px dashed #0d9488; border-radius: 8px; padding: 8px 12px; margin-bottom: 12px; font-size: 12px; }
  .worksheet-section-heading { font-size: 13.5px; font-weight: 900; color: #0f766e; border-bottom: 1.5px solid #cbd5e1; padding-bottom: 3px; margin: 14px 0 10px; }
  .worksheet-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
  .ws-q-card { border: 1px solid #cbd5e1; border-radius: 8px; padding: 9px 11px; break-inside: avoid; page-break-inside: avoid; }
  .ws-q-prompt { font-weight: 700; margin-bottom: 6px; font-size: 12.5px; }
  .ws-q-visual { margin: 6px 0; display: flex; justify-content: center; transform-origin: top center; }
  .ws-q-visual svg { max-width: 100%; max-height: 105px; height: auto; }
  .ws-options { display: grid; grid-template-columns: 1fr 1fr; gap: 4px 10px; font-size: 12px; margin-top: 4px; }
  .ws-write-lines { margin-top: 8px; border-bottom: 1px dotted #64748b; height: 22px; font-size: 11.5px; color: #475569; }
  .ws-answer-page { page-break-before: always; break-before: page; padding-top: 6px; }
  .ws-answer-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
  .ws-answer-item { border: 1px solid #e2e8f0; border-radius: 6px; padding: 6px 9px; font-size: 11.5px; break-inside: avoid; }
</style>
</head>
<body>${paperRef.current.innerHTML}</body>
</html>`;
    const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `phieu-20-bai-lop${topic.grade}-${topic.id}.html`;
    a.click();
    URL.revokeObjectURL(url);
  }

  const sections = [
    { title: 'PHẦN I: CƠ BẢN (Bài 1 – Bài 6)', start: 0, end: 6 },
    { title: 'PHẦN II: TIÊU CHUẨN (Bài 7 – Bài 15)', start: 6, end: 15 },
    { title: 'PHẦN III: NÂNG CAO – THỬ THÁCH (Bài 16 – Bài 20)', start: 15, end: 20 },
  ];

  return (
    <div className="worksheet-shell">
      {/* Screen-only toolbar */}
      <div className="card compact-card worksheet-toolbar no-print">
        <div className="worksheet-toolbar-top">
          <button id="btn-back-worksheet" className="btn btn-secondary btn-sm" onClick={onBack}>
            <ArrowLeft size={16} />
            <span>Quay lại</span>
          </button>

          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <button id="btn-regen-worksheet" className="btn btn-secondary btn-sm" onClick={handleRegenerate}>
              <RefreshCw size={15} />
              <span>Đổi bộ 20 bài mới</span>
            </button>
            <button id="btn-download-worksheet" className="btn btn-amber btn-sm" onClick={handleDownloadHtml}>
              <Download size={15} />
              <span>Tải phiếu (.html)</span>
            </button>
            <button id="btn-print-worksheet" className="btn btn-primary btn-sm" onClick={handlePrint}>
              <Printer size={16} />
              <span>In phiếu / Lưu PDF (A4)</span>
            </button>
          </div>
        </div>

        <div className="worksheet-toolbar-options">
          <label className="ws-toggle">
            <input
              type="checkbox"
              checked={showSummaryBox}
              onChange={(e) => setShowSummaryBox(e.target.checked)}
            />
            <span>Kèm tóm tắt công thức</span>
          </label>
          <label className="ws-toggle">
            <input
              type="checkbox"
              checked={showVisuals}
              onChange={(e) => setShowVisuals(e.target.checked)}
            />
            <span>Kèm hình minh họa SVG</span>
          </label>
          <label className="ws-toggle">
            <input
              type="checkbox"
              checked={includeAnswerKey}
              onChange={(e) => setIncludeAnswerKey(e.target.checked)}
            />
            <span>Kèm trang Đáp án & Cách giải cho Phụ huynh</span>
          </label>
        </div>
      </div>

      {/* Printable A4 Sheet */}
      <div className="worksheet-paper" ref={paperRef}>
        <div className="worksheet-header">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 6 }}>
            <span className="worksheet-brand">DUONGLAP KID STUDIO • TOÁN TIỂU HỌC HÀ NỘI</span>
            <span className="worksheet-brand">
              LỚP {topic.grade} • {topic.category.toUpperCase()}
            </span>
          </div>
          <h1 className="worksheet-title">PHIẾU 20 BÀI TẬP: {topic.title.toUpperCase()}</h1>
          <div className="worksheet-meta-row">
            <span>
              <strong>Họ và tên:</strong> {profile.name}
            </span>
            <span>
              <strong>Lớp:</strong> {topic.grade}___
            </span>
            <span>
              <strong>Ngày làm:</strong> ___/___/20___
            </span>
            <span>
              <strong>Thời gian:</strong> ___ phút
            </span>
            <span>
              <strong>Điểm:</strong> _____ / 20
            </span>
          </div>
        </div>

        {showSummaryBox && lesson && (
          <div className="worksheet-formula-box">
            <strong>📌 Kiến thức cần nhớ nhanh:</strong>{' '}
            {lesson.keyPoints
              .map((kp) => (kp.formula ? `${kp.title}: ${kp.formula}` : kp.title))
              .join('  |  ')}
          </div>
        )}

        {sections.map((sec) => (
          <div key={sec.title}>
            <div className="worksheet-section-heading">{sec.title}</div>
            <div className="worksheet-grid">
              {questions.slice(sec.start, sec.end).map((q, localIdx) => {
                const num = sec.start + localIdx + 1;
                return (
                  <div key={q.id} className="ws-q-card">
                    <div className="ws-q-prompt">
                      <span style={{ color: '#0F766E' }}>Bài {num}.</span> {q.prompt}
                    </div>
                    {showVisuals && q.visualAid && (
                      <div className="ws-q-visual">
                        <VisualAid aid={q.visualAid} />
                      </div>
                    )}
                    {q.options && (q.inputKind === 'choice' || q.inputKind === 'compare') ? (
                      <div className="ws-options">
                        {q.options.map((opt, oi) => (
                          <div key={opt}>
                            <strong>
                              {q.inputKind === 'compare' ? '☐' : `${CHOICE_LETTERS[oi]}.`}
                            </strong>{' '}
                            {opt}
                            {q.unit && !opt.includes(q.unit) && q.inputKind !== 'compare'
                              ? ` ${q.unit}`
                              : ''}
                          </div>
                        ))}
                      </div>
                    ) : (
                      <>
                        <div className="ws-write-lines">
                          Bài làm / Đáp số:{' '}
                          {q.unit ? `............................................ (${q.unit})` : ''}
                        </div>
                        <div className="ws-write-lines" />
                      </>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ))}

        {includeAnswerKey && (
          <div className="ws-answer-page">
            <div className="worksheet-header" style={{ borderColor: '#EA580C' }}>
              <div className="worksheet-brand" style={{ color: '#EA580C' }}>
                DÀNH CHO PHỤ HUYNH CHẤM BÀI
              </div>
              <h2 className="worksheet-title" style={{ fontSize: '1.15rem', marginBottom: 0 }}>
                ĐÁP ÁN & HƯỚNG DẪN GIẢI — {topic.title.toUpperCase()}
              </h2>
            </div>

            <div className="ws-answer-grid">
              {questions.map((q, idx) => (
                <div key={`ans_${q.id}`} className="ws-answer-item">
                  <div>
                    <strong style={{ color: '#0F766E' }}>Bài {idx + 1}:</strong>{' '}
                    <strong style={{ color: '#15803D' }}>
                      {q.correctAnswer}
                      {q.unit && !q.correctAnswer.includes(q.unit) ? ` ${q.unit}` : ''}
                    </strong>
                  </div>
                  <div style={{ color: '#475569', marginTop: 2 }}>
                    {q.steps[q.steps.length - 1] ?? q.steps[0]}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
