import { Volume2 } from 'lucide-react';
import { LessonMindmapBranch } from '../data/curriculumData';

interface LessonMindmapSvgProps {
  centerWord: string;
  centerIpa: string;
  branches: LessonMindmapBranch[];
  activeBranchId: string;
  onSelectBranch: (id: string) => void;
  onSpeakCenter: () => void;
}

const TONE_HEX: Record<
  LessonMindmapBranch['tone'],
  { stroke: string; fillSoft: string; text: string; border: string; badge: string }
> = {
  red: {
    stroke: '#DC2626',
    fillSoft: '#FEF2F2',
    text: 'text-red-700',
    border: 'border-red-300',
    badge: 'bg-red-600 text-white',
  },
  blue: {
    stroke: '#0284C7',
    fillSoft: '#F0F9FF',
    text: 'text-sky-700',
    border: 'border-sky-300',
    badge: 'bg-sky-600 text-white',
  },
  emerald: {
    stroke: '#059669',
    fillSoft: '#ECFDF5',
    text: 'text-emerald-700',
    border: 'border-emerald-300',
    badge: 'bg-emerald-600 text-white',
  },
  amber: {
    stroke: '#D97706',
    fillSoft: '#FFFBEB',
    text: 'text-amber-700',
    border: 'border-amber-300',
    badge: 'bg-amber-600 text-white',
  },
};

export default function LessonMindmapSvg({
  centerWord,
  centerIpa,
  branches,
  activeBranchId,
  onSelectBranch,
  onSpeakCenter,
}: LessonMindmapSvgProps) {
  const activeBranch = branches.find((b) => b.id === activeBranchId) || branches[0];

  // Coordinates for 4 symmetric branches in a crisp 640x300 visual stage
  const anchorTargets = [
    { x: 105, y: 66 },
    { x: 535, y: 66 },
    { x: 105, y: 234 },
    { x: 535, y: 234 },
  ];

  const cx = 320;
  const cy = 150;

  return (
    <div className="rounded-xl border border-slate-200 bg-white">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 px-5 py-3.5">
        <div>
          <h4 className="font-display text-sm font-bold text-slate-900">
            Sơ đồ Tư duy 4 bước (Bấm từng nhánh để xem chi tiết)
          </h4>
          <p className="text-xs text-slate-500">
            Mô phỏng trực quan cấu trúc sơ đồ đánh vần trong sách
          </p>
        </div>
        <button
          type="button"
          onClick={onSpeakCenter}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-100"
        >
          <Volume2 className="h-3.5 w-3.5 text-blue-700" />
          Nghe "{centerWord}"
        </button>
      </div>

      {/* Interactive SVG Canvas */}
      <div className="relative bg-[#F8FAFC] px-3 py-4 sm:px-6">
        <svg
          viewBox="0 0 640 300"
          className="mx-auto w-full max-w-[660px] select-none"
          role="img"
          aria-label={`Sơ đồ tư duy đánh vần từ ${centerWord}`}
        >
          {/* Curved Bezier branches */}
          {branches.slice(0, 4).map((branch, idx) => {
            const target = anchorTargets[idx];
            const isSelected = branch.id === activeBranch.id;
            const palette = TONE_HEX[branch.tone];
            const isLeft = target.x < cx;
            const c1x = isLeft ? cx - 90 : cx + 90;
            const c2x = isLeft ? target.x + 85 : target.x - 85;

            return (
              <g key={branch.id}>
                <path
                  d={`M ${cx} ${cy} C ${c1x} ${cy}, ${c2x} ${target.y}, ${target.x} ${target.y}`}
                  fill="none"
                  stroke={palette.stroke}
                  strokeWidth={isSelected ? 4 : 2.2}
                  strokeOpacity={isSelected ? 1 : 0.45}
                  strokeLinecap="round"
                  className="transition-all duration-200"
                />
                {/* Clickable Branch Node */}
                <g
                  onClick={() => onSelectBranch(branch.id)}
                  className="cursor-pointer"
                >
                  <rect
                    x={isLeft ? 10 : 422}
                    y={target.y - 36}
                    width="208"
                    height="72"
                    rx="12"
                    fill={isSelected ? palette.fillSoft : '#FFFFFF'}
                    stroke={palette.stroke}
                    strokeWidth={isSelected ? 2.5 : 1.2}
                    strokeOpacity={isSelected ? 1 : 0.4}
                  />
                  <text
                    x={isLeft ? 24 : 436}
                    y={target.y - 13}
                    fill={palette.stroke}
                    style={{ fontSize: '11px', fontWeight: 700 }}
                  >
                    {branch.stepTitle}
                  </text>
                  <text
                    x={isLeft ? 24 : 436}
                    y={target.y + 8}
                    fill="#0F172A"
                    style={{ fontSize: '12.5px', fontWeight: 700 }}
                  >
                    {branch.letterFocus.length > 26
                      ? `${branch.letterFocus.slice(0, 25)}…`
                      : branch.letterFocus}
                  </text>
                  <text
                    x={isLeft ? 24 : 436}
                    y={target.y + 25}
                    fill="#475569"
                    style={{ fontSize: '10.5px', fontWeight: 500 }}
                  >
                    {branch.ruleResult.length > 30
                      ? `${branch.ruleResult.slice(0, 29)}…`
                      : branch.ruleResult}
                  </text>
                </g>
              </g>
            );
          })}

          {/* Center Word Hub */}
          <g onClick={onSpeakCenter} className="cursor-pointer">
            <rect
              x={cx - 88}
              y={cy - 40}
              width="176"
              height="80"
              rx="16"
              fill="#0F172A"
              stroke="#334155"
              strokeWidth="2"
            />
            <text
              x={cx}
              y={cy - 4}
              textAnchor="middle"
              fill="#FFFFFF"
              style={{ fontSize: '20px', fontWeight: 800, letterSpacing: '-0.02em' }}
            >
              {centerWord}
            </text>
            <text
              x={cx}
              y={cy + 20}
              textAnchor="middle"
              fill="#93C5FD"
              className="font-ipa"
              style={{ fontSize: '13px', fontWeight: 500 }}
            >
              {centerIpa}
            </text>
          </g>
        </svg>
      </div>

      {/* Selected Branch Detailed Annotation Strip */}
      <div className="border-t border-slate-200 bg-white px-5 py-4">
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
          <span className={TONE_HEX[activeBranch.tone].text}>
            {activeBranch.stepTitle}
          </span>
          <span className="text-slate-300">·</span>
          <span className="font-mono text-slate-700">{activeBranch.letterFocus}</span>
          <span className="text-slate-300">·</span>
          <span className="text-slate-900">{activeBranch.ruleResult}</span>
        </div>
        <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
          {activeBranch.explanation}
        </p>
      </div>
    </div>
  );
}
