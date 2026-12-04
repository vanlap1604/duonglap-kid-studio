import { useState } from 'react';
import { Check, Plus, Trash2, X } from 'lucide-react';
import { GRADES } from '../engine/curriculum';
import type { GradeLevel, StudentProfile } from '../types/math';
import { AVATAR_OPTIONS, AnimalAvatar, type AvatarId } from './Avatars';

interface ProfileModalProps {
  profiles: StudentProfile[];
  activeProfileId: string;
  onSelectProfile: (id: string) => void;
  onCreateProfile: (name: string, grade: GradeLevel, avatar: AvatarId) => void;
  onDeleteProfile: (id: string) => void;
  onClose: () => void;
}

export function ProfileModal({
  profiles,
  activeProfileId,
  onSelectProfile,
  onCreateProfile,
  onDeleteProfile,
  onClose,
}: ProfileModalProps) {
  const [creating, setCreating] = useState(false);
  const [name, setName] = useState('');
  const [grade, setGrade] = useState<GradeLevel>(1);
  const [avatar, setAvatar] = useState<AvatarId>('fox');

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="card modal-box" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
          <h2 style={{ margin: 0, fontSize: '1.25rem' }}>Hồ sơ học sinh</h2>
          <button className="icon-circle-btn" onClick={onClose} aria-label="Đóng">
            <X size={18} />
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 18 }}>
          {profiles.map((p) => {
            const isActive = p.id === activeProfileId;
            return (
              <div
                key={p.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '12px 14px',
                  borderRadius: 16,
                  border: `2px solid ${isActive ? 'var(--teal-500)' : 'var(--border-warm)'}`,
                  background: isActive ? 'var(--teal-50)' : 'var(--bg-paper)',
                }}
              >
                <button
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 12,
                    background: 'none',
                    border: 'none',
                    textAlign: 'left',
                    flex: 1,
                    padding: 0,
                  }}
                  onClick={() => {
                    onSelectProfile(p.id);
                    onClose();
                  }}
                >
                  <AnimalAvatar avatar={p.avatar} size={46} />
                  <div>
                    <div style={{ fontWeight: 800, fontSize: '1rem', color: 'var(--ink-primary)' }}>
                      {p.name}
                    </div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--ink-secondary)', fontWeight: 600 }}>
                      Lớp {p.grade} • {p.stars} ★ • {p.sessions.length} bài đã làm
                    </div>
                  </div>
                </button>

                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  {isActive && (
                    <span className="badge-pill mastered">
                      <Check size={13} /> Đang chọn
                    </span>
                  )}
                  {profiles.length > 1 && (
                    <button
                      className="btn btn-danger btn-sm"
                      title="Xóa hồ sơ"
                      onClick={() => onDeleteProfile(p.id)}
                    >
                      <Trash2 size={15} />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {!creating ? (
          <button className="btn btn-primary" style={{ width: '100%' }} onClick={() => setCreating(true)}>
            <Plus size={18} />
            <span>Thêm hồ sơ học sinh mới</span>
          </button>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!name.trim()) return;
              onCreateProfile(name.trim(), grade, avatar);
              setName('');
              setCreating(false);
              onClose();
            }}
            style={{
              background: 'var(--bg-paper)',
              border: '2px solid var(--border-warm)',
              borderRadius: 16,
              padding: 16,
              display: 'flex',
              flexDirection: 'column',
              gap: 12,
            }}
          >
            <div style={{ fontWeight: 800 }}>Tạo hồ sơ mới</div>
            <input
              className="math-input"
              style={{ fontSize: '1rem', padding: '10px 14px' }}
              placeholder="Tên của bé (ví dụ: Bé Na, Gia Huy...)"
              value={name}
              onChange={(e) => setName(e.target.value)}
              maxLength={24}
              autoFocus
            />
            <div>
              <div style={{ fontSize: '0.84rem', fontWeight: 700, marginBottom: 6 }}>Chọn khối lớp:</div>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                {GRADES.map((g) => (
                  <button
                    key={g.grade}
                    type="button"
                    className={`btn btn-sm ${grade === g.grade ? 'btn-primary' : 'btn-secondary'}`}
                    onClick={() => setGrade(g.grade)}
                  >
                    {g.title}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <div style={{ fontSize: '0.84rem', fontWeight: 700, marginBottom: 6 }}>Chọn hình đại diện:</div>
              <div className="avatar-picker-grid">
                {AVATAR_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    className={`avatar-option ${avatar === opt.id ? 'active' : ''}`}
                    onClick={() => setAvatar(opt.id)}
                  >
                    <AnimalAvatar avatar={opt.id} size={36} />
                  </button>
                ))}
              </div>
            </div>
            <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
              <button type="button" className="btn btn-secondary btn-sm" onClick={() => setCreating(false)}>
                Hủy
              </button>
              <button type="submit" className="btn btn-primary btn-sm" disabled={!name.trim()}>
                Tạo hồ sơ
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
