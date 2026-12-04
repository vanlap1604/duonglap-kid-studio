import type { StudentProfile } from '../types/math';

export type AvatarId = StudentProfile['avatar'];

export const AVATAR_OPTIONS: { id: AvatarId; label: string; bg: string }[] = [
  { id: 'owl', label: 'Cú Mèo', bg: '#CCFBF1' },
  { id: 'fox', label: 'Cáo Đỏ', bg: '#FFEDD5' },
  { id: 'panda', label: 'Gấu Trúc', bg: '#E2E8F0' },
  { id: 'rabbit', label: 'Thỏ Trắng', bg: '#FFE4E6' },
  { id: 'bear', label: 'Gấu Nâu', bg: '#FEF3C7' },
  { id: 'cat', label: 'Mèo Mướp', bg: '#E0F2FE' },
];

export function AnimalAvatar({
  avatar,
  size = 44,
}: {
  avatar: AvatarId;
  size?: number;
}) {
  const meta = AVATAR_OPTIONS.find((a) => a.id === avatar) ?? AVATAR_OPTIONS[0];
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      aria-label={meta.label}
      style={{ flexShrink: 0, display: 'block' }}
    >
      <circle cx="32" cy="32" r="30" fill={meta.bg} />
      {avatar === 'owl' && (
        <g>
          <path d="M16 20 L23 14 L26 24 Z" fill="#F59E0B" />
          <path d="M48 20 L41 14 L38 24 Z" fill="#F59E0B" />
          <circle cx="32" cy="36" r="18" fill="#0D9488" />
          <ellipse cx="32" cy="43" rx="11" ry="9" fill="#FEF3C7" />
          <circle cx="25" cy="32" r="6" fill="#FFF" stroke="#0F766E" strokeWidth="2" />
          <circle cx="39" cy="32" r="6" fill="#FFF" stroke="#0F766E" strokeWidth="2" />
          <circle cx="25.5" cy="32" r="2.8" fill="#1E293B" />
          <circle cx="38.5" cy="32" r="2.8" fill="#1E293B" />
          <polygon points="32,36 28.5,41 35.5,41" fill="#F97316" />
        </g>
      )}
      {avatar === 'fox' && (
        <g>
          <polygon points="15,16 26,24 18,32" fill="#EA580C" />
          <polygon points="49,16 38,24 46,32" fill="#EA580C" />
          <circle cx="32" cy="36" r="17" fill="#F97316" />
          <path d="M18 39 Q32 54 46 39 L40 48 L24 48 Z" fill="#FFF7ED" />
          <circle cx="25" cy="33" r="3" fill="#1E293B" />
          <circle cx="39" cy="33" r="3" fill="#1E293B" />
          <circle cx="32" cy="41" r="3" fill="#1E293B" />
        </g>
      )}
      {avatar === 'panda' && (
        <g>
          <circle cx="18" cy="21" r="7" fill="#1E293B" />
          <circle cx="46" cy="21" r="7" fill="#1E293B" />
          <circle cx="32" cy="36" r="17" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
          <ellipse cx="24" cy="34" rx="5.5" ry="6.5" fill="#1E293B" transform="rotate(-15 24 34)" />
          <ellipse cx="40" cy="34" rx="5.5" ry="6.5" fill="#1E293B" transform="rotate(15 40 34)" />
          <circle cx="24.5" cy="33" r="2" fill="#FFF" />
          <circle cx="39.5" cy="33" r="2" fill="#FFF" />
          <ellipse cx="32" cy="41" rx="3.5" ry="2.2" fill="#1E293B" />
        </g>
      )}
      {avatar === 'rabbit' && (
        <g>
          <ellipse cx="24" cy="18" rx="5" ry="13" fill="#FFFFFF" stroke="#FDA4AF" strokeWidth="2" />
          <ellipse cx="40" cy="18" rx="5" ry="13" fill="#FFFFFF" stroke="#FDA4AF" strokeWidth="2" />
          <ellipse cx="24" cy="18" rx="2.5" ry="8" fill="#FECDD3" />
          <ellipse cx="40" cy="18" rx="2.5" ry="8" fill="#FECDD3" />
          <circle cx="32" cy="39" r="15" fill="#FFFFFF" stroke="#FDA4AF" strokeWidth="1.5" />
          <circle cx="26" cy="36" r="2.7" fill="#1E293B" />
          <circle cx="38" cy="36" r="2.7" fill="#1E293B" />
          <polygon points="32,40 29,43 35,43" fill="#FB7185" />
        </g>
      )}
      {avatar === 'bear' && (
        <g>
          <circle cx="18" cy="22" r="7" fill="#B45309" />
          <circle cx="46" cy="22" r="7" fill="#B45309" />
          <circle cx="18" cy="22" r="3.5" fill="#FDE68A" />
          <circle cx="46" cy="22" r="3.5" fill="#FDE68A" />
          <circle cx="32" cy="36" r="17" fill="#D97706" />
          <ellipse cx="32" cy="42" rx="8" ry="6.5" fill="#FEF3C7" />
          <circle cx="25" cy="33" r="2.8" fill="#1E293B" />
          <circle cx="39" cy="33" r="2.8" fill="#1E293B" />
          <ellipse cx="32" cy="39.5" rx="3.5" ry="2.4" fill="#451A03" />
        </g>
      )}
      {avatar === 'cat' && (
        <g>
          <polygon points="16,18 27,25 18,33" fill="#0284C7" />
          <polygon points="48,18 37,25 46,33" fill="#0284C7" />
          <circle cx="32" cy="37" r="16" fill="#38BDF8" />
          <ellipse cx="32" cy="43" rx="9" ry="7" fill="#F0F9FF" />
          <circle cx="25.5" cy="34" r="2.8" fill="#1E293B" />
          <circle cx="38.5" cy="34" r="2.8" fill="#1E293B" />
          <polygon points="32,38.5 29.5,41.5 34.5,41.5" fill="#F43F5E" />
          <path d="M16 40 L23 41 M16 44 L23 43.5 M48 40 L41 41 M48 44 L41 43.5" stroke="#0369A1" strokeWidth="1.6" strokeLinecap="round" />
        </g>
      )}
    </svg>
  );
}

export function MascotOwl({
  mood = 'happy',
  size = 76,
}: {
  mood?: 'happy' | 'thinking' | 'cheering' | 'encouraging';
  size?: number;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 96 96"
      aria-label="Cú Mèo Toán Học"
      style={{ flexShrink: 0, display: 'block' }}
    >
      {/* Soft warm halo */}
      <circle
        cx="48"
        cy="50"
        r="42"
        fill={
          mood === 'cheering'
            ? '#DCFCE7'
            : mood === 'encouraging'
              ? '#FEF3C7'
              : '#CCFBF1'
        }
      />
      {/* Graduation cap / math ribbon */}
      <polygon points="48,8 22,19 48,28 74,19" fill="#0F766E" />
      <rect x="36" y="21" width="24" height="7" rx="3" fill="#115E59" />
      <line x1="70" y1="20" x2="73" y2="33" stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="73" cy="35" r="3" fill="#F59E0B" />

      {/* Owl body */}
      <ellipse cx="48" cy="56" rx="28" ry="26" fill="#0D9488" />
      {/* Wings */}
      <ellipse
        cx="21"
        cy={mood === 'cheering' ? 46 : 58}
        rx="8"
        ry="14"
        fill="#0F766E"
        transform={mood === 'cheering' ? 'rotate(-35 21 46)' : 'rotate(12 21 58)'}
      />
      <ellipse
        cx="75"
        cy={mood === 'cheering' ? 46 : 58}
        rx="8"
        ry="14"
        fill="#0F766E"
        transform={mood === 'cheering' ? 'rotate(35 75 46)' : 'rotate(-12 75 58)'}
      />
      {/* Belly */}
      <ellipse cx="48" cy="65" rx="17" ry="13" fill="#FEF3C7" />
      {/* Eyes */}
      <circle cx="37" cy="47" r="10" fill="#FFFFFF" stroke="#0F766E" strokeWidth="2.5" />
      <circle cx="59" cy="47" r="10" fill="#FFFFFF" stroke="#0F766E" strokeWidth="2.5" />

      {mood === 'cheering' ? (
        <>
          <path d="M32 47 Q37 41 42 47" fill="none" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
          <path d="M54 47 Q59 41 64 47" fill="none" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
        </>
      ) : (
        <>
          <circle cx={mood === 'thinking' ? 39 : 37.5} cy={mood === 'thinking' ? 45 : 47} r="4.5" fill="#1E293B" />
          <circle cx={mood === 'thinking' ? 61 : 58.5} cy={mood === 'thinking' ? 45 : 47} r="4.5" fill="#1E293B" />
          <circle cx={mood === 'thinking' ? 40.5 : 39} cy={mood === 'thinking' ? 43.5 : 45.5} r="1.6" fill="#FFFFFF" />
          <circle cx={mood === 'thinking' ? 62.5 : 60} cy={mood === 'thinking' ? 43.5 : 45.5} r="1.6" fill="#FFFFFF" />
        </>
      )}

      {/* Beak */}
      <polygon points="48,52 43,60 53,60" fill="#F97316" />

      {/* Cheeks */}
      <circle cx="28" cy="56" r="3.5" fill="#FDA4AF" opacity="0.65" />
      <circle cx="68" cy="56" r="3.5" fill="#FDA4AF" opacity="0.65" />

      {/* Sparkle stars if cheering */}
      {mood === 'cheering' && (
        <g fill="#F59E0B">
          <circle cx="14" cy="24" r="3.5" />
          <circle cx="82" cy="26" r="3" />
          <circle cx="84" cy="42" r="2.2" />
        </g>
      )}
    </svg>
  );
}
