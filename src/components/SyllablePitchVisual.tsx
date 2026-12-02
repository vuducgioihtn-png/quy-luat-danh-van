import { SyllablePiece } from '../data/curriculumData';

interface SyllablePitchVisualProps {
  syllables: SyllablePiece[];
  compact?: boolean;
}

export default function SyllablePitchVisual({
  syllables,
  compact = false,
}: SyllablePitchVisualProps) {
  if (!syllables.length) return null;

  const width = Math.max(240, syllables.length * 96);
  const height = compact ? 74 : 92;
  const paddingX = 48;
  const stepX =
    syllables.length === 1
      ? 0
      : (width - paddingX * 2) / (syllables.length - 1);

  const points = syllables.map((s, idx) => {
    const x = syllables.length === 1 ? width / 2 : paddingX + idx * stepX;
    let y = height - 22; // unstressed (huyền - low)
    if (s.stress === 'primary') {
      y = s.endStressNoSac ? 30 : 18; // endStress: high-mid flat; normal primary: peak sắc
    } else if (s.stress === 'secondary') {
      y = 40; // secondary: mid level ngang
    }
    return { x, y, syllable: s };
  });

  const pathD = points
    .map((pt, i) => {
      if (i === 0) return `M ${pt.x} ${pt.y}`;
      const prev = points[i - 1];
      const cx = (prev.x + pt.x) / 2;
      return `C ${cx} ${prev.y}, ${cx} ${pt.y}, ${pt.x} ${pt.y}`;
    })
    .join(' ');

  return (
    <div className="w-full">
      {/* Pitch contour wave */}
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full overflow-visible"
        style={{ maxHeight: compact ? 78 : 96 }}
        aria-label="Biểu đồ cao độ trọng âm và dấu tiếng Việt"
      >
        {/* Reference horizontal pitch guides */}
        <line
          x1="12"
          y1="18"
          x2={width - 12}
          y2="18"
          stroke="#FEE2E2"
          strokeWidth="1"
          strokeDasharray="3 4"
        />
        <line
          x1="12"
          y1={height - 22}
          x2={width - 12}
          y2={height - 22}
          stroke="#E0F2FE"
          strokeWidth="1"
          strokeDasharray="3 4"
        />

        {/* Smooth connecting intonation curve */}
        {points.length > 1 && (
          <path
            d={pathD}
            fill="none"
            stroke="#94A3B8"
            strokeWidth="2"
            strokeLinecap="round"
          />
        )}

        {/* Syllable nodes */}
        {points.map((pt, i) => {
          const isPrimary = pt.syllable.stress === 'primary';
          const isSecondary = pt.syllable.stress === 'secondary';
          const isEndLong = Boolean(pt.syllable.endStressNoSac);

          const fillColor = isPrimary
            ? isEndLong
              ? '#059669'
              : '#DC2626'
            : isSecondary
            ? '#D97706'
            : '#0284C7';

          return (
            <g key={i}>
              {isPrimary && isEndLong && (
                <line
                  x1={pt.x + 8}
                  y1={pt.y}
                  x2={pt.x + 28}
                  y2={pt.y}
                  stroke="#059669"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              )}
              <circle
                cx={pt.x}
                cy={pt.y}
                r={isPrimary ? 7.5 : isSecondary ? 6 : 5}
                fill={fillColor}
                stroke="#FFFFFF"
                strokeWidth="2"
              />
              <text
                x={pt.x}
                y={height - 3}
                textAnchor="middle"
                className="fill-slate-700 font-semibold"
                style={{ fontSize: '11px' }}
              >
                {pt.syllable.vietTone}
              </text>
            </g>
          );
        })}
      </svg>

      {/* Syllable blocks with explicit dual-coded tone labels */}
      <div className="mt-1.5 flex flex-wrap items-stretch justify-center gap-2">
        {syllables.map((s, idx) => {
          const isPrimary = s.stress === 'primary';
          const isSecondary = s.stress === 'secondary';
          const isEndLong = Boolean(s.endStressNoSac);

          const boxStyle = isPrimary
            ? isEndLong
              ? 'border-emerald-300 bg-emerald-50/70 text-emerald-950'
              : 'border-red-300 bg-red-50/70 text-red-950'
            : isSecondary
            ? 'border-amber-300 bg-amber-50/70 text-amber-950'
            : 'border-slate-200 bg-slate-50 text-slate-700';

          const roleLabel = isPrimary
            ? isEndLong
              ? '→ KÉO DÀI'
              : '▲ DẤU SẮC'
            : isSecondary
            ? '— NGANG'
            : '▽ HUYỀN';

          const roleColor = isPrimary
            ? isEndLong
              ? 'text-emerald-700'
              : 'text-red-700'
            : isSecondary
            ? 'text-amber-700'
            : 'text-sky-700';

          return (
            <div
              key={idx}
              className={`flex min-w-[74px] flex-col items-center rounded-lg border px-2.5 py-1.5 text-center ${boxStyle}`}
            >
              <span className="text-sm font-bold tracking-tight">{s.text}</span>
              <span className="font-ipa text-xs text-slate-600">{s.ipa}</span>
              <span className={`mt-0.5 text-[10px] font-bold tracking-wide ${roleColor}`}>
                {roleLabel}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
