import type { VisualAid as VisualAidType } from '../types/math';

function CountingIcon({ kind }: { kind: 'apple' | 'star' | 'balloon' | 'cookie' }) {
  if (kind === 'apple') {
    return (
      <svg width="34" height="34" viewBox="0 0 36 36" aria-hidden="true">
        <path d="M18 9 C18 6 20 4 22 4" stroke="#78350F" strokeWidth="2.2" fill="none" strokeLinecap="round" />
        <ellipse cx="22.5" cy="7.5" rx="4" ry="2.2" fill="#22C55E" transform="rotate(-25 22.5 7.5)" />
        <path
          d="M18 11 C12 9 7 14 8 21 C9 28 14 32 18 30 C22 32 27 28 28 21 C29 14 24 9 18 11 Z"
          fill="#EF4444"
        />
        <ellipse cx="13.5" cy="17" rx="2.2" ry="4" fill="#FCA5A5" opacity="0.6" transform="rotate(-15 13.5 17)" />
      </svg>
    );
  }
  if (kind === 'star') {
    return (
      <svg width="34" height="34" viewBox="0 0 36 36" aria-hidden="true">
        <polygon
          points="18,3 22.4,12.2 32.5,13.5 25,20.5 26.9,30.5 18,25.6 9.1,30.5 11,20.5 3.5,13.5 13.6,12.2"
          fill="#FBBF24"
          stroke="#D97706"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (kind === 'balloon') {
    return (
      <svg width="34" height="38" viewBox="0 0 36 42" aria-hidden="true">
        <ellipse cx="18" cy="15" rx="11" ry="13" fill="#0EA5E9" stroke="#0369A1" strokeWidth="1.6" />
        <ellipse cx="14" cy="11" rx="2.5" ry="4.5" fill="#BAE6FD" opacity="0.7" transform="rotate(-20 14 11)" />
        <polygon points="18,28 15,31 21,31" fill="#0369A1" />
        <path d="M18 31 Q15 35 19 39" fill="none" stroke="#64748B" strokeWidth="1.6" />
      </svg>
    );
  }
  return (
    <svg width="34" height="34" viewBox="0 0 36 36" aria-hidden="true">
      <circle cx="18" cy="18" r="13" fill="#F59E0B" stroke="#B45309" strokeWidth="1.8" />
      <circle cx="13" cy="14" r="2" fill="#78350F" />
      <circle cx="22" cy="13" r="1.8" fill="#78350F" />
      <circle cx="19" cy="21" r="2.2" fill="#78350F" />
      <circle cx="13" cy="23" r="1.6" fill="#78350F" />
      <circle cx="24" cy="21" r="1.7" fill="#78350F" />
    </svg>
  );
}

function FractionPieSVG({
  numerator,
  denominator,
  size = 124,
  fill = '#0D9488',
}: {
  numerator: number;
  denominator: number;
  size?: number;
  fill?: string;
}) {
  const cx = 60;
  const cy = 60;
  const r = 50;

  const slices = Array.from({ length: denominator }, (_, i) => {
    const startAngle = (i * 2 * Math.PI) / denominator - Math.PI / 2;
    const endAngle = ((i + 1) * 2 * Math.PI) / denominator - Math.PI / 2;
    const x1 = cx + r * Math.cos(startAngle);
    const y1 = cy + r * Math.sin(startAngle);
    const x2 = cx + r * Math.cos(endAngle);
    const y2 = cy + r * Math.sin(endAngle);
    const largeArc = endAngle - startAngle > Math.PI ? 1 : 0;
    const d = `M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${largeArc} 1 ${x2} ${y2} Z`;
    const isShaded = i < numerator;
    return (
      <path
        key={i}
        d={d}
        fill={isShaded ? fill : '#FFFBF2'}
        stroke="#1E293B"
        strokeWidth="2"
      />
    );
  });

  return (
    <svg width={size} height={size} viewBox="0 0 120 120" aria-label={`Phân số ${numerator}/${denominator}`}>
      {slices}
    </svg>
  );
}

export function VisualAid({ aid, revealed = false }: { aid: VisualAidType; revealed?: boolean }) {
  switch (aid.type) {
    case 'counting': {
      const renderGroup = (n: number, prefix: string) => (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(5, auto)',
            gap: 8,
            padding: '10px 14px',
            background: '#FFFFFF',
            borderRadius: 16,
            border: '2px solid #E8DEC8',
          }}
        >
          {Array.from({ length: n }, (_, i) => (
            <CountingIcon key={`${prefix}_${i}`} kind={aid.item} />
          ))}
        </div>
      );
      return (
        <div style={{ display: 'flex', alignItems: 'center', gap: 18, flexWrap: 'wrap', justifyContent: 'center' }}>
          {renderGroup(aid.count, 'a')}
          {aid.groupB !== undefined && (
            <>
              <span style={{ fontSize: '2rem', fontWeight: 900, color: '#0D9488' }}>
                {aid.operator ?? '+'}
              </span>
              {renderGroup(aid.groupB, 'b')}
            </>
          )}
        </div>
      );
    }

    case 'number_line': {
      const span = aid.max - aid.min;
      const width = 520;
      const pad = 34;
      const xOf = (val: number) => pad + ((val - aid.min) / span) * (width - pad * 2);
      const target = aid.start + aid.delta;
      const stepDir = aid.delta >= 0 ? 1 : -1;
      const hops = Math.abs(aid.delta);

      return (
        <svg width="100%" viewBox="0 0 520 120" style={{ maxWidth: 520 }} aria-label="Tia số minh họa">
          {/* Axis */}
          <line x1={pad - 12} y1={84} x2={width - pad + 18} y2={84} stroke="#334155" strokeWidth="3" strokeLinecap="round" />
          <polygon points={`${width - pad + 22},84 ${width - pad + 12},78 ${width - pad + 12},90`} fill="#334155" />

          {/* Ticks */}
          {Array.from({ length: span + 1 }, (_, i) => {
            const val = aid.min + i;
            const x = xOf(val);
            const isStart = val === aid.start;
            const isTarget = val === target && revealed;
            return (
              <g key={val}>
                <line x1={x} y1={76} x2={x} y2={92} stroke="#334155" strokeWidth="2.5" />
                {isStart && <circle cx={x} cy={84} r={7} fill="#0D9488" />}
                {isTarget && <circle cx={x} cy={84} r={7} fill="#F97316" />}
                <text
                  x={x}
                  y={112}
                  textAnchor="middle"
                  fontSize="14"
                  fontWeight={isStart || isTarget ? '800' : '700'}
                  fill={isStart ? '#0F766E' : isTarget ? '#EA580C' : '#334155'}
                >
                  {val}
                </text>
              </g>
            );
          })}

          {/* Jump arcs */}
          {Array.from({ length: hops }, (_, i) => {
            const from = aid.start + i * stepDir;
            const to = from + stepDir;
            const x1 = xOf(from);
            const x2 = xOf(to);
            const midX = (x1 + x2) / 2;
            const color = stepDir > 0 ? '#0D9488' : '#EA580C';
            return (
              <g key={i}>
                <path
                  d={`M ${x1} 74 Q ${midX} 36 ${x2} 74`}
                  fill="none"
                  stroke={color}
                  strokeWidth="2.5"
                  strokeDasharray="5 4"
                />
                {i === 0 && (
                  <text x={midX} y={34} textAnchor="middle" fontSize="12" fontWeight="800" fill={color}>
                    {stepDir > 0 ? `+${hops}` : `−${hops}`}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
      );
    }

    case 'place_value': {
      const renderBlocks = (num: number, colorTen: string, colorOne: string) => {
        const tens = Math.floor(num / 10);
        const ones = num % 10;
        return (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: 8, padding: '8px 12px', background: '#fff', borderRadius: 12, border: '1.5px solid #E8DEC8' }}>
              <div style={{ display: 'flex', gap: 3 }}>
                {Array.from({ length: tens }, (_, i) => (
                  <div
                    key={i}
                    style={{
                      width: 11,
                      height: 54,
                      borderRadius: 4,
                      background: colorTen,
                      border: '1px solid rgba(15,23,42,0.18)',
                    }}
                    title="1 chục (10)"
                  />
                ))}
              </div>
              {ones > 0 && (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 10px)', gap: 3 }}>
                  {Array.from({ length: ones }, (_, i) => (
                    <div
                      key={i}
                      style={{
                        width: 10,
                        height: 10,
                        borderRadius: 3,
                        background: colorOne,
                        border: '1px solid rgba(15,23,42,0.18)',
                      }}
                      title="1 đơn vị"
                    />
                  ))}
                </div>
              )}
            </div>
            <span style={{ fontSize: '0.84rem', fontWeight: 800, color: '#475569' }}>
              {num} ({tens} chục, {ones} đv)
            </span>
          </div>
        );
      };

      return (
        <div style={{ display: 'flex', alignItems: 'center', gap: 18, flexWrap: 'wrap', justifyContent: 'center' }}>
          {renderBlocks(aid.a, '#0D9488', '#F59E0B')}
          <span style={{ fontSize: '1.8rem', fontWeight: 900, color: '#1E293B' }}>
            {aid.operator === '-' ? '−' : '+'}
          </span>
          {renderBlocks(aid.b, '#0284C7', '#F97316')}
        </div>
      );
    }

    case 'balance_scale': {
      return (
        <svg width="340" height="135" viewBox="0 0 340 135" aria-label="Cân so sánh">
          {/* Base & pillar */}
          <rect x="130" y="114" width="80" height="12" rx="6" fill="#B45309" />
          <rect x="164" y="42" width="12" height="74" rx="4" fill="#D97706" />
          {/* Beam */}
          <rect x="46" y="44" width="248" height="10" rx="5" fill="#F59E0B" />
          {/* Center badge */}
          <circle cx="170" cy="49" r="18" fill="#FFFBEB" stroke="#D97706" strokeWidth="3" />
          <text x="170" y="55" textAnchor="middle" fontSize="18" fontWeight="900" fill="#B45309">
            ?
          </text>
          {/* Left pan */}
          <line x1="76" y1="54" x2="76" y2="86" stroke="#92400E" strokeWidth="2.5" />
          <rect x="28" y="84" width="96" height="32" rx="12" fill="#CCFBF1" stroke="#0D9488" strokeWidth="2.5" />
          <text x="76" y="106" textAnchor="middle" fontSize="18" fontWeight="900" fill="#0F766E">
            {aid.left}
          </text>
          {/* Right pan */}
          <line x1="264" y1="54" x2="264" y2="86" stroke="#92400E" strokeWidth="2.5" />
          <rect x="216" y="84" width="96" height="32" rx="12" fill="#FFEDD5" stroke="#EA580C" strokeWidth="2.5" />
          <text x="264" y="106" textAnchor="middle" fontSize="18" fontWeight="900" fill="#9A3412">
            {aid.right}
          </text>
        </svg>
      );
    }

    case 'clock': {
      const hourAngle = ((aid.hours % 12) + aid.minutes / 60) * 30 - 90;
      const minAngle = aid.minutes * 6 - 90;
      const toRad = (deg: number) => (deg * Math.PI) / 180;
      const hx = 90 + 38 * Math.cos(toRad(hourAngle));
      const hy = 90 + 38 * Math.sin(toRad(hourAngle));
      const mx = 90 + 56 * Math.cos(toRad(minAngle));
      const my = 90 + 56 * Math.sin(toRad(minAngle));

      return (
        <svg width="176" height="176" viewBox="0 0 180 180" aria-label={`Đồng hồ chỉ ${aid.hours} giờ ${aid.minutes} phút`}>
          <circle cx="90" cy="90" r="82" fill="#0D9488" />
          <circle cx="90" cy="90" r="74" fill="#FFFFFF" stroke="#0F766E" strokeWidth="3" />
          {Array.from({ length: 12 }, (_, i) => {
            const num = i + 1;
            const ang = toRad(num * 30 - 90);
            const tx = 90 + 58 * Math.cos(ang);
            const ty = 90 + 58 * Math.sin(ang) + 5;
            const t1x = 90 + 68 * Math.cos(ang);
            const t1y = 90 + 68 * Math.sin(ang);
            const t2x = 90 + 73 * Math.cos(ang);
            const t2y = 90 + 73 * Math.sin(ang);
            return (
              <g key={num}>
                <line x1={t1x} y1={t1y} x2={t2x} y2={t2y} stroke="#94A3B8" strokeWidth="2" />
                <text x={tx} y={ty} textAnchor="middle" fontSize="14" fontWeight="800" fill="#1E293B">
                  {num}
                </text>
              </g>
            );
          })}
          {/* Minute hand (teal, longer) */}
          <line x1="90" y1="90" x2={mx} y2={my} stroke="#0D9488" strokeWidth="4.5" strokeLinecap="round" />
          {/* Hour hand (coral, shorter) */}
          <line x1="90" y1="90" x2={hx} y2={hy} stroke="#EA580C" strokeWidth="6.5" strokeLinecap="round" />
          <circle cx="90" cy="90" r="6" fill="#1E293B" />
        </svg>
      );
    }

    case 'shape_basic': {
      return (
        <svg width="190" height="130" viewBox="0 0 190 130" aria-label="Hình phẳng cơ bản">
          {aid.shape === 'triangle' && (
            <polygon points="95,14 25,114 165,114" fill={aid.color} opacity="0.9" stroke="#1E293B" strokeWidth="3" strokeLinejoin="round" />
          )}
          {aid.shape === 'square' && (
            <rect x="47" y="17" width="96" height="96" rx="4" fill={aid.color} opacity="0.9" stroke="#1E293B" strokeWidth="3" />
          )}
          {aid.shape === 'rectangle' && (
            <rect x="20" y="25" width="150" height="80" rx="4" fill={aid.color} opacity="0.9" stroke="#1E293B" strokeWidth="3" />
          )}
          {aid.shape === 'circle' && (
            <circle cx="95" cy="65" r="50" fill={aid.color} opacity="0.9" stroke="#1E293B" strokeWidth="3" />
          )}
        </svg>
      );
    }

    case 'dot_array': {
      const palette = ['#0D9488', '#F97316', '#0284C7', '#EAB308', '#16A34A'];
      return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 7, alignItems: 'center' }}>
          {Array.from({ length: aid.rows }, (_, r) => (
            <div
              key={r}
              style={{
                display: 'flex',
                gap: 8,
                padding: '4px 10px',
                borderRadius: 999,
                background: aid.highlightGroups ? 'rgba(13, 148, 136, 0.08)' : 'transparent',
              }}
            >
              {Array.from({ length: aid.cols }, (_, c) => (
                <span
                  key={c}
                  style={{
                    width: 16,
                    height: 16,
                    borderRadius: '50%',
                    background: palette[r % palette.length],
                    display: 'inline-block',
                  }}
                />
              ))}
            </div>
          ))}
        </div>
      );
    }

    case 'fraction_pie': {
      return (
        <div style={{ display: 'flex', alignItems: 'center', gap: 22, flexWrap: 'wrap', justifyContent: 'center' }}>
          <div style={{ textAlign: 'center' }}>
            <FractionPieSVG numerator={aid.numerator} denominator={aid.denominator} fill="#0D9488" />
            {aid.second && (
              <div style={{ fontWeight: 800, color: '#0F766E', marginTop: 4 }}>
                {aid.numerator}/{aid.denominator}
              </div>
            )}
          </div>
          {aid.second && (
            <>
              <span style={{ fontSize: '1.8rem', fontWeight: 900, color: '#475569' }}>
                {aid.operator === 'compare' ? '⬜' : aid.operator === '-' ? '−' : '+'}
              </span>
              <div style={{ textAlign: 'center' }}>
                <FractionPieSVG
                  numerator={aid.second.numerator}
                  denominator={aid.second.denominator}
                  fill="#F97316"
                />
                <div style={{ fontWeight: 800, color: '#C2410C', marginTop: 4 }}>
                  {aid.second.numerator}/{aid.second.denominator}
                </div>
              </div>
            </>
          )}
        </div>
      );
    }

    case 'geometry': {
      return (
        <svg width="290" height="165" viewBox="0 0 290 165" aria-label="Hình học minh họa">
          {aid.shape === 'square' && (
            <g>
              <rect x="92" y="24" width="106" height="106" fill="#CCFBF1" stroke="#0D9488" strokeWidth="3" />
              <text x="145" y="152" textAnchor="middle" fontSize="15" fontWeight="800" fill="#0F766E">
                {aid.labels.side}
              </text>
              <text x="210" y="82" fontSize="15" fontWeight="800" fill="#0F766E">
                {aid.labels.side}
              </text>
            </g>
          )}
          {aid.shape === 'rectangle' && (
            <g>
              <rect x="52" y="30" width="184" height="96" fill="#E0F2FE" stroke="#0284C7" strokeWidth="3" />
              <text x="144" y="148" textAnchor="middle" fontSize="15" fontWeight="800" fill="#0369A1">
                Dài: {aid.labels.length}
              </text>
              <text x="244" y="83" fontSize="14" fontWeight="800" fill="#0369A1">
                {aid.labels.width}
              </text>
            </g>
          )}
          {aid.shape === 'triangle' && (
            <g>
              <polygon points="145,20 45,132 245,132" fill="#FEF3C7" stroke="#D97706" strokeWidth="3" strokeLinejoin="round" />
              <line x1="145" y1="20" x2="145" y2="132" stroke="#EA580C" strokeWidth="2.5" strokeDasharray="6 4" />
              <rect x="145" y="120" width="12" height="12" fill="none" stroke="#EA580C" strokeWidth="2" />
              <text x="156" y="84" fontSize="14" fontWeight="800" fill="#C2410C">
                h = {aid.labels.height}
              </text>
              <text x="145" y="154" textAnchor="middle" fontSize="15" fontWeight="800" fill="#92400E">
                Đáy = {aid.labels.base}
              </text>
            </g>
          )}
          {aid.shape === 'trapezoid' && (
            <g>
              <polygon points="90,32 200,32 248,128 42,128" fill="#DCFCE7" stroke="#16A34A" strokeWidth="3" strokeLinejoin="round" />
              <line x1="115" y1="32" x2="115" y2="128" stroke="#0F766E" strokeWidth="2.5" strokeDasharray="6 4" />
              <text x="145" y="22" textAnchor="middle" fontSize="14" fontWeight="800" fill="#15803D">
                Đáy bé = {aid.labels.top}
              </text>
              <text x="145" y="150" textAnchor="middle" fontSize="14" fontWeight="800" fill="#15803D">
                Đáy lớn = {aid.labels.bottom}
              </text>
              <text x="124" y="86" fontSize="13" fontWeight="800" fill="#0F766E">
                h = {aid.labels.height}
              </text>
            </g>
          )}
          {aid.shape === 'circle' && (
            <g>
              <circle cx="145" cy="82" r="60" fill="#FFEDD5" stroke="#EA580C" strokeWidth="3" />
              <circle cx="145" cy="82" r="4" fill="#9A3412" />
              <line x1="145" y1="82" x2="205" y2="82" stroke="#9A3412" strokeWidth="2.5" />
              <text x="175" y="74" textAnchor="middle" fontSize="13" fontWeight="800" fill="#9A3412">
                {aid.labels.radius}
              </text>
            </g>
          )}
        </svg>
      );
    }

    case 'box_3d': {
      return (
        <svg width="260" height="165" viewBox="0 0 260 165" aria-label="Hình hộp 3D">
          {/* Top face */}
          <polygon points="62,48 164,48 206,24 104,24" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2.5" />
          {/* Front face */}
          <rect x="62" y="48" width="102" height="82" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2.5" />
          {/* Right face */}
          <polygon points="164,48 206,24 206,106 164,130" fill="#7DD3FC" stroke="#0284C7" strokeWidth="2.5" />
          {/* Labels */}
          <text x="113" y="150" textAnchor="middle" fontSize="14" fontWeight="800" fill="#0369A1">
            {aid.length} {aid.unit}
          </text>
          <text x="200" y="128" fontSize="13" fontWeight="800" fill="#0369A1">
            {aid.width} {aid.unit}
          </text>
          <text x="20" y="94" fontSize="14" fontWeight="800" fill="#0369A1">
            {aid.height} {aid.unit}
          </text>
        </svg>
      );
    }

    case 'bar_model': {
      return (
        <div style={{ width: '100%', maxWidth: 460, display: 'flex', flexDirection: 'column', gap: 10 }}>
          {aid.totalLabel && (
            <div style={{ textAlign: 'right', fontSize: '0.86rem', fontWeight: 800, color: '#0F766E' }}>
              {aid.totalLabel} {aid.diffLabel ? `  •  ${aid.diffLabel}` : ''}
            </div>
          )}
          {aid.bars.map((bar, idx) => (
            <div key={idx} style={{ display: 'grid', gridTemplateColumns: '88px 1fr', alignItems: 'center', gap: 10 }}>
              <span style={{ fontWeight: 800, fontSize: '0.9rem', color: '#334155', textAlign: 'right' }}>
                {bar.label}:
              </span>
              <div style={{ background: '#EFE7D6', borderRadius: 10, padding: 3 }}>
                <div
                  style={{
                    width: `${Math.max(24, Math.min(100, Math.round(bar.ratio * 100)))}%`,
                    background: bar.color,
                    color: '#FFFFFF',
                    fontWeight: 800,
                    fontSize: '0.84rem',
                    padding: '6px 12px',
                    borderRadius: 8,
                    whiteSpace: 'nowrap',
                  }}
                >
                  {bar.valueText}
                </div>
              </div>
            </div>
          ))}
        </div>
      );
    }

    case 'percent_grid': {
      return (
        <div style={{ display: 'flex', alignItems: 'center', gap: 18, flexWrap: 'wrap', justifyContent: 'center' }}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(10, 14px)',
              gap: 2,
              padding: 6,
              background: '#FFFFFF',
              border: '2px solid #D6C7A9',
              borderRadius: 10,
            }}
            aria-label={`Lưới 100 ô minh họa ${aid.percent}%`}
          >
            {Array.from({ length: 100 }, (_, i) => (
              <div
                key={i}
                style={{
                  width: 14,
                  height: 14,
                  borderRadius: 2,
                  background: i < aid.percent ? '#0D9488' : '#F1F5F9',
                }}
              />
            ))}
          </div>
          <div style={{ fontSize: '0.92rem', fontWeight: 800, color: '#0F766E' }}>
            {aid.percent} / 100 ô = {aid.percent}%
          </div>
        </div>
      );
    }

    case 'motion': {
      return (
        <svg width="100%" viewBox="0 0 460 110" style={{ maxWidth: 460 }} aria-label="Sơ đồ chuyển động đều">
          {/* Road */}
          <line x1="30" y1="74" x2="430" y2="74" stroke="#475569" strokeWidth="4" strokeLinecap="round" />
          <circle cx="36" cy="74" r="6" fill="#0D9488" />
          <circle cx="424" cy="74" r="6" fill="#EA580C" />
          <text x="36" y="96" textAnchor="middle" fontSize="13" fontWeight="800" fill="#0F766E">A</text>
          <text x="424" y="96" textAnchor="middle" fontSize="13" fontWeight="800" fill="#C2410C">B</text>
          {/* Distance label */}
          <text x="230" y="98" textAnchor="middle" fontSize="14" fontWeight="800" fill="#1E293B">
            Quãng đường s = {aid.distanceText}
          </text>
          {/* Simple cute car */}
          <g transform="translate(86, 36)">
            <rect x="0" y="12" width="60" height="20" rx="6" fill="#0D9488" />
            <path d="M10 12 L18 2 L42 2 L50 12 Z" fill="#14B8A6" />
            <circle cx="14" cy="34" r="6" fill="#1E293B" />
            <circle cx="46" cy="34" r="6" fill="#1E293B" />
          </g>
          {/* Speed & Time pills */}
          <rect x="172" y="18" width="120" height="28" rx="14" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="2" />
          <text x="232" y="37" textAnchor="middle" fontSize="13" fontWeight="800" fill="#92400E">
            v = {aid.speedText}
          </text>
          <rect x="304" y="18" width="112" height="28" rx="14" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2" />
          <text x="360" y="37" textAnchor="middle" fontSize="13" fontWeight="800" fill="#0369A1">
            t = {aid.timeText}
          </text>
        </svg>
      );
    }

    case 'points_in_out': {
      return (
        <svg width="320" height="175" viewBox="0 0 320 175" aria-label="Điểm ở trong và ở ngoài hình">
          {aid.shape === 'circle' && (
            <circle cx="160" cy="88" r="60" fill="#CCFBF1" stroke="#0D9488" strokeWidth="3.2" />
          )}
          {aid.shape === 'square' && (
            <rect x="102" y="30" width="116" height="116" rx="4" fill="#E0F2FE" stroke="#0284C7" strokeWidth="3.2" />
          )}
          {aid.shape === 'triangle' && (
            <polygon points="160,18 82,152 238,152" fill="#FEF3C7" stroke="#D97706" strokeWidth="3.2" strokeLinejoin="round" />
          )}
          {aid.points.map((pt) => (
            <g key={pt.label}>
              <circle
                cx={pt.x}
                cy={pt.y}
                r="6"
                fill={revealed ? (pt.inside ? '#16A34A' : '#EA580C') : '#1E293B'}
                stroke="#FFFFFF"
                strokeWidth="2"
              />
              <text
                x={pt.x + 11}
                y={pt.y - 6}
                fontSize="15"
                fontWeight="900"
                fill="#1E293B"
              >
                {pt.label}
              </text>
            </g>
          ))}
        </svg>
      );
    }

    case 'ruler_segment': {
      const maxCm = 12;
      const startX = 28;
      const pxPerCm = 34;
      const segX1 = startX + aid.startCm * pxPerCm;
      const segX2 = startX + aid.endCm * pxPerCm;
      const leftLabel = aid.segmentName[0] ?? 'A';
      const rightLabel = aid.segmentName[1] ?? 'B';

      return (
        <svg width="100%" viewBox="0 0 470 132" style={{ maxWidth: 470 }} aria-label={`Đo đoạn thẳng ${aid.segmentName} bằng thước cm`}>
          {/* Dashed alignment guides */}
          <line x1={segX1} y1={36} x2={segX1} y2={62} stroke="#0D9488" strokeWidth="1.8" strokeDasharray="4 3" />
          <line x1={segX2} y1={36} x2={segX2} y2={62} stroke="#0D9488" strokeWidth="1.8" strokeDasharray="4 3" />

          {/* Line segment AB */}
          <line x1={segX1} y1={34} x2={segX2} y2={34} stroke="#0D9488" strokeWidth="5" strokeLinecap="round" />
          <circle cx={segX1} cy={34} r="5.5" fill="#EA580C" />
          <circle cx={segX2} cy={34} r="5.5" fill="#EA580C" />
          <text x={segX1} y={19} textAnchor="middle" fontSize="15" fontWeight="900" fill="#0F766E">
            {leftLabel}
          </text>
          <text x={segX2} y={19} textAnchor="middle" fontSize="15" fontWeight="900" fill="#0F766E">
            {rightLabel}
          </text>

          {/* Yellow classroom ruler */}
          <rect x="14" y="62" width={maxCm * pxPerCm + 32} height="54" rx="8" fill="#FEF08A" stroke="#CA8A04" strokeWidth="2.5" />
          {Array.from({ length: maxCm * 2 + 1 }, (_, i) => {
            const isWhole = i % 2 === 0;
            const cm = i / 2;
            const x = startX + cm * pxPerCm;
            return (
              <g key={i}>
                <line
                  x1={x}
                  y1={62}
                  x2={x}
                  y2={isWhole ? 84 : 74}
                  stroke="#713F12"
                  strokeWidth={isWhole ? '2.2' : '1.4'}
                />
                {isWhole && (
                  <text x={x} y={104} textAnchor="middle" fontSize="13" fontWeight="800" fill="#713F12">
                    {cm}
                  </text>
                )}
              </g>
            );
          })}
          <text x={startX + maxCm * pxPerCm + 16} y={104} fontSize="11" fontWeight="800" fill="#854D0E">
            cm
          </text>
        </svg>
      );
    }

    case 'weekday_strip': {
      const days = ['Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6', 'Thứ 7', 'Chủ Nhật'];
      return (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, width: '100%' }}>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', justifyContent: 'center' }}>
            {days.map((d, idx) => {
              const isToday = idx === aid.highlightIndex;
              return (
                <div
                  key={d}
                  style={{
                    padding: '8px 11px',
                    borderRadius: 12,
                    border: `2px solid ${isToday ? '#0D9488' : '#E8DEC8'}`,
                    background: isToday ? '#CCFBF1' : '#FFFFFF',
                    color: isToday ? '#0F766E' : '#334155',
                    fontWeight: 800,
                    fontSize: '0.84rem',
                    textAlign: 'center',
                    minWidth: 62,
                  }}
                >
                  <div>{d}</div>
                  {isToday && (
                    <div style={{ fontSize: '0.7rem', color: '#0D9488', marginTop: 2 }}>
                      {aid.questionTag ?? 'Hôm nay'}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
          <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#64748B' }}>
            1 tuần lễ có 7 ngày (từ Thứ 2 đến Chủ Nhật)
          </div>
        </div>
      );
    }

    case 'number_cards': {
      const colors = ['#CCFBF1', '#FEF3C7', '#E0F2FE', '#FFEDD5', '#DCFCE7'];
      const borders = ['#0D9488', '#D97706', '#0284C7', '#EA580C', '#16A34A'];
      return (
        <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', justifyContent: 'center' }}>
          {aid.numbers.map((n, idx) => (
            <div
              key={`${n}_${idx}`}
              style={{
                minWidth: 66,
                height: 66,
                padding: '0 14px',
                borderRadius: 16,
                background: colors[idx % colors.length],
                border: `3px solid ${borders[idx % borders.length]}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.65rem',
                fontWeight: 900,
                color: '#1E293B',
                boxShadow: '0 3px 0 rgba(15,23,42,0.12)',
              }}
            >
              {n}
            </div>
          ))}
        </div>
      );
    }

    case 'bar_chart_stats': {
      const maxVal = Math.max(...aid.items.map((it) => it.value), 1);
      return (
        <div style={{ width: '100%', maxWidth: 420 }}>
          <div style={{ textAlign: 'center', fontWeight: 800, fontSize: '0.88rem', color: '#0F766E', marginBottom: 8 }}>
            {aid.title} (Đơn vị: {aid.unit})
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: `repeat(${aid.items.length}, 1fr)`,
              gap: 12,
              alignItems: 'end',
              height: 135,
              padding: '12px 14px 8px',
              background: '#FFFFFF',
              borderRadius: 14,
              border: '2px solid #E8DEC8',
            }}
          >
            {aid.items.map((it) => {
              const hPct = Math.max(16, Math.round((it.value / maxVal) * 100));
              return (
                <div key={it.label} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', height: '100%', justifyContent: 'flex-end', gap: 4 }}>
                  <span style={{ fontSize: '0.82rem', fontWeight: 900, color: '#1E293B' }}>{it.value}</span>
                  <div
                    style={{
                      width: '72%',
                      maxWidth: 42,
                      height: `${hPct * 0.72}%`,
                      background: it.color,
                      borderRadius: '8px 8px 3px 3px',
                    }}
                  />
                  <span style={{ fontSize: '0.78rem', fontWeight: 800, color: '#475569', textAlign: 'center' }}>
                    {it.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      );
    }

    case 'vn_money': {
      const billColors: Record<number, { bg: string; border: string; text: string }> = {
        1000: { bg: '#FEF3C7', border: '#D97706', text: '#92400E' },
        2000: { bg: '#E2E8F0', border: '#64748B', text: '#334155' },
        5000: { bg: '#E0F2FE', border: '#0284C7', text: '#0369A1' },
        10000: { bg: '#FEF9C3', border: '#CA8A04', text: '#854D0E' },
        20000: { bg: '#DBEAFE', border: '#2563EB', text: '#1D4ED8' },
        50000: { bg: '#FCE7F3', border: '#DB2777', text: '#9D174D' },
        100000: { bg: '#DCFCE7', border: '#16A34A', text: '#15803D' },
      };
      return (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, justifyContent: 'center' }}>
          {aid.bills.map((b, i) => {
            const st = billColors[b] ?? { bg: '#CCFBF1', border: '#0D9488', text: '#0F766E' };
            return (
              <div
                key={`${b}_${i}`}
                style={{
                  minWidth: 104,
                  padding: '10px 12px',
                  borderRadius: 10,
                  background: st.bg,
                  border: `2.5px solid ${st.border}`,
                  color: st.text,
                  textAlign: 'center',
                  boxShadow: '0 2px 0 rgba(15,23,42,0.1)',
                }}
              >
                <div style={{ fontSize: '0.68rem', fontWeight: 700, opacity: 0.85 }}>TIỀN VIỆT NAM</div>
                <div style={{ fontSize: '1.05rem', fontWeight: 900, marginTop: 2 }}>
                  {b.toLocaleString('vi-VN')} đ
                </div>
              </div>
            );
          })}
        </div>
      );
    }

    case 'angle_diagram': {
      return (
        <svg width="240" height="140" viewBox="0 0 240 140" aria-label="Hình minh họa các loại góc">
          {aid.kind === 'acute' && (
            <g>
              <path d="M 105 110 A 35 35 0 0 0 92 80" fill="none" stroke="#EA580C" strokeWidth="2.5" />
              <line x1="70" y1="110" x2="195" y2="110" stroke="#0D9488" strokeWidth="4" strokeLinecap="round" />
              <line x1="70" y1="110" x2="145" y2="30" stroke="#0D9488" strokeWidth="4" strokeLinecap="round" />
              <circle cx="70" cy="110" r="5" fill="#EA580C" />
            </g>
          )}
          {aid.kind === 'right' && (
            <g>
              <rect x="70" y="90" width="20" height="20" fill="none" stroke="#EA580C" strokeWidth="2.5" />
              <line x1="70" y1="110" x2="195" y2="110" stroke="#0284C7" strokeWidth="4" strokeLinecap="round" />
              <line x1="70" y1="110" x2="70" y2="24" stroke="#0284C7" strokeWidth="4" strokeLinecap="round" />
              <circle cx="70" cy="110" r="5" fill="#EA580C" />
            </g>
          )}
          {aid.kind === 'obtuse' && (
            <g>
              <path d="M 155 110 A 35 35 0 0 0 92 92" fill="none" stroke="#EA580C" strokeWidth="2.5" />
              <line x1="120" y1="110" x2="212" y2="110" stroke="#D97706" strokeWidth="4" strokeLinecap="round" />
              <line x1="120" y1="110" x2="46" y2="38" stroke="#D97706" strokeWidth="4" strokeLinecap="round" />
              <circle cx="120" cy="110" r="5" fill="#EA580C" />
            </g>
          )}
          {aid.kind === 'straight' && (
            <g>
              <path d="M 155 88 A 35 35 0 0 0 85 88" fill="none" stroke="#EA580C" strokeWidth="2.5" />
              <line x1="25" y1="88" x2="215" y2="88" stroke="#16A34A" strokeWidth="4" strokeLinecap="round" />
              <circle cx="120" cy="88" r="5.5" fill="#EA580C" />
            </g>
          )}
        </svg>
      );
    }

    case 'quad_shape': {
      return (
        <svg width="280" height="160" viewBox="0 0 280 160" aria-label="Hình bình hành và hình thoi">
          {aid.shape === 'parallelogram' ? (
            <g>
              <polygon points="72,30 232,30 198,125 38,125" fill="#CCFBF1" stroke="#0D9488" strokeWidth="3" strokeLinejoin="round" />
              <line x1="72" y1="30" x2="72" y2="125" stroke="#EA580C" strokeWidth="2.5" strokeDasharray="6 4" />
              <rect x="72" y="113" width="12" height="12" fill="none" stroke="#EA580C" strokeWidth="2" />
              <text x="82" y="84" fontSize="14" fontWeight="800" fill="#C2410C">
                h = {aid.labels.height}
              </text>
              <text x="122" y="148" textAnchor="middle" fontSize="14" fontWeight="800" fill="#0F766E">
                Đáy = {aid.labels.base}
              </text>
            </g>
          ) : (
            <g>
              <polygon points="140,16 235,80 140,144 45,80" fill="#FEF3C7" stroke="#D97706" strokeWidth="3" strokeLinejoin="round" />
              <line x1="140" y1="16" x2="140" y2="144" stroke="#0D9488" strokeWidth="2.2" strokeDasharray="5 4" />
              <line x1="45" y1="80" x2="235" y2="80" stroke="#0284C7" strokeWidth="2.2" strokeDasharray="5 4" />
              <text x="188" y="72" fontSize="13" fontWeight="800" fill="#0369A1">
                m = {aid.labels.m}
              </text>
              <text x="148" y="45" fontSize="13" fontWeight="800" fill="#0F766E">
                n = {aid.labels.n}
              </text>
            </g>
          )}
        </svg>
      );
    }

    case 'solid_3d': {
      if (aid.shape === 'cylinder') {
        return (
          <svg width="200" height="150" viewBox="0 0 200 150" aria-label="Hình trụ">
            <ellipse cx="100" cy="116" rx="48" ry="16" fill="#7DD3FC" stroke="#0284C7" strokeWidth="2.8" />
            <rect x="52" y="34" width="96" height="82" fill="#BAE6FD" />
            <line x1="52" y1="34" x2="52" y2="116" stroke="#0284C7" strokeWidth="2.8" />
            <line x1="148" y1="34" x2="148" y2="116" stroke="#0284C7" strokeWidth="2.8" />
            <ellipse cx="100" cy="34" rx="48" ry="16" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2.8" />
          </svg>
        );
      }
      if (aid.shape === 'sphere') {
        return (
          <svg width="180" height="150" viewBox="0 0 180 150" aria-label="Hình cầu">
            <defs>
              <radialGradient id="sphereGrad" cx="35%" cy="32%" r="65%">
                <stop offset="0%" stopColor="#FEF08A" />
                <stop offset="100%" stopColor="#F97316" />
              </radialGradient>
            </defs>
            <circle cx="90" cy="75" r="54" fill="url(#sphereGrad)" stroke="#C2410C" strokeWidth="2.8" />
            <ellipse cx="90" cy="75" rx="54" ry="18" fill="none" stroke="#FFF7ED" strokeWidth="2" strokeDasharray="5 4" />
          </svg>
        );
      }
      const lbls = aid.labels ?? ['3 cm', '5 cm', '4 cm'];
      return (
        <svg width="320" height="125" viewBox="0 0 320 125" aria-label="Đường gấp khúc ABCD">
          <polyline points="26,94 114,32 204,90 294,38" fill="none" stroke="#0D9488" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
          {[
            [26, 94, 'A'],
            [114, 32, 'B'],
            [204, 90, 'C'],
            [294, 38, 'D'],
          ].map(([x, y, ch]) => (
            <g key={String(ch)}>
              <circle cx={Number(x)} cy={Number(y)} r="5.5" fill="#EA580C" />
              <text x={Number(x)} y={Number(y) < 60 ? Number(y) - 10 : Number(y) + 20} textAnchor="middle" fontSize="14" fontWeight="900" fill="#1E293B">
                {ch}
              </text>
            </g>
          ))}
          <text x="64" y="54" fontSize="13" fontWeight="800" fill="#0F766E">{lbls[0]}</text>
          <text x="164" y="52" fontSize="13" fontWeight="800" fill="#0F766E">{lbls[1]}</text>
          <text x="256" y="76" fontSize="13" fontWeight="800" fill="#0F766E">{lbls[2]}</text>
        </svg>
      );
    }
  }
}
