import { useState } from 'react';
import { Sparkles, Volume2 } from 'lucide-react';
import {
  MindmapBranch,
  REFERENCE_MINDMAPS,
  ReferenceMindmap,
  STRESS_CHEAT_SHEET,
} from '../data/mindmapsData';
import { Accent, speakEnglish } from '../utils/speech';

interface MindmapHubProps {
  accent: Accent;
  onDecodeWord: (word: string) => void;
}

type HubFilter = 'all' | 'consonant' | 'golden' | 'vowel' | 'vowel_r' | 'stress_sheet';

const TONE_MAP: Record<
  MindmapBranch['tone'],
  { stroke: string; bgSoft: string; text: string; border: string }
> = {
  red: { stroke: '#DC2626', bgSoft: '#FEF2F2', text: 'text-red-700', border: 'border-red-300' },
  blue: { stroke: '#0284C7', bgSoft: '#F0F9FF', text: 'text-sky-700', border: 'border-sky-300' },
  emerald: {
    stroke: '#059669',
    bgSoft: '#ECFDF5',
    text: 'text-emerald-700',
    border: 'border-emerald-300',
  },
  amber: {
    stroke: '#D97706',
    bgSoft: '#FFFBEB',
    text: 'text-amber-700',
    border: 'border-amber-300',
  },
};

export default function MindmapHub({ accent, onDecodeWord }: MindmapHubProps) {
  const [filter, setFilter] = useState<HubFilter>('all');
  const [selectedId, setSelectedId] = useState<string>(REFERENCE_MINDMAPS[0].id);
  const [selectedBranchId, setSelectedBranchId] = useState<string>(
    REFERENCE_MINDMAPS[0].branches[0].id
  );

  const visibleMaps =
    filter === 'all' || filter === 'stress_sheet'
      ? REFERENCE_MINDMAPS
      : REFERENCE_MINDMAPS.filter((m) => m.group === filter);

  const activeMap: ReferenceMindmap =
    visibleMaps.find((m) => m.id === selectedId) || visibleMaps[0];

  const activeBranch: MindmapBranch =
    activeMap.branches.find((b) => b.id === selectedBranchId) || activeMap.branches[0];

  const handleSelectMap = (map: ReferenceMindmap) => {
    setSelectedId(map.id);
    setSelectedBranchId(map.branches[0].id);
  };

  // Dynamic positions for 3 or 4 branches on SVG
  const branchCount = activeMap.branches.length;
  const cx = 300;
  const cy = 155;
  const coords =
    branchCount === 3
      ? [
          { x: 100, y: 65, isLeft: true },
          { x: 500, y: 65, isLeft: false },
          { x: 300, y: 262, isLeft: false, isBottom: true },
        ]
      : [
          { x: 100, y: 65, isLeft: true },
          { x: 500, y: 65, isLeft: false },
          { x: 100, y: 245, isLeft: true },
          { x: 500, y: 245, isLeft: false },
        ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      {/* Header + Filter Controls */}
      <div className="mb-6 flex flex-col justify-between gap-4 border-b border-slate-200 pb-5 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-semibold tracking-wider text-blue-700 uppercase">
            Tra cứu trực quan · Sơ đồ Tư duy Sách
          </p>
          <h1 className="mt-1 font-display text-2xl font-extrabold tracking-tight text-slate-900">
            Hệ thống Sơ đồ Tư duy Phụ âm, Nguyên âm &amp; Trọng âm
          </h1>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {(
            [
              { id: 'all', label: 'Tất cả sơ đồ' },
              { id: 'consonant', label: 'Phụ âm biến đổi' },
              { id: 'golden', label: 'Quy tắc vàng' },
              { id: 'vowel', label: '5 Nguyên âm' },
              { id: 'vowel_r', label: 'Nguyên âm + R' },
              { id: 'stress_sheet', label: 'Bảng Trọng âm nhanh' },
            ] as { id: HubFilter; label: string }[]
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                filter === tab.id
                  ? 'bg-slate-900 text-white'
                  : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Dedicated Stress Trigger Cheat Sheet View */}
      {filter === 'stress_sheet' ? (
        <div className="space-y-4">
          <div className="rounded-xl border border-blue-200 bg-blue-50/60 px-5 py-3.5 text-sm text-blue-950">
            <strong className="text-blue-800">Cách dùng bảng tra nhanh: </strong>
            Khi gặp từ dài, quét từ CUỐI từ lên (tìm hậu tố trước), sau đó mới kiểm tra tiền tố
            đầu từ. Bấm vào bất kỳ từ ví dụ nào để nghe phát âm chuẩn!
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {STRESS_CHEAT_SHEET.map((rule) => {
              const palette = TONE_MAP[rule.tone];
              return (
                <div
                  key={rule.id}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5"
                >
                  <div>
                    <div className={`text-xs font-bold tracking-wide uppercase ${palette.text}`}>
                      {rule.badgeCode}
                    </div>
                    <h3 className="mt-1 font-display text-base font-bold text-slate-900">
                      {rule.positionLabel}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                      {rule.explanation}
                    </p>

                    {/* Pattern list */}
                    <div className="mt-3 rounded-lg border border-slate-100 bg-slate-50 p-3 font-mono text-xs font-semibold text-slate-800">
                      {rule.patterns.join(' · ')}
                    </div>
                  </div>

                  {/* Playable Examples */}
                  <div className="mt-4 space-y-1.5 border-t border-slate-100 pt-3">
                    {rule.examples.map((ex) => (
                      <div
                        key={ex.word}
                        className="flex items-center justify-between gap-2 text-xs"
                      >
                        <button
                          type="button"
                          onClick={() => speakEnglish(ex.word, { accent })}
                          className="inline-flex items-center gap-1.5 font-bold text-slate-900 hover:text-blue-700"
                        >
                          <Volume2 className="h-3.5 w-3.5 text-slate-400" />
                          <span>{ex.word}</span>
                          <span className="font-ipa font-medium text-blue-700">{ex.ipa}</span>
                        </button>
                        <span className="text-[11px] text-slate-500">{ex.trigger}</span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        /* Interactive Mindmap Two-Zone Explorer */
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left selector list */}
          <div className="space-y-2 lg:col-span-3">
            {visibleMaps.map((map) => {
              const isSelected = map.id === activeMap.id;
              return (
                <button
                  key={map.id}
                  type="button"
                  onClick={() => handleSelectMap(map)}
                  className={`flex w-full items-center gap-3 rounded-xl border p-3.5 text-left transition-colors ${
                    isSelected
                      ? 'border-slate-900 bg-slate-900 text-white'
                      : 'border-slate-200 bg-white text-slate-800 hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  <span
                    className={`flex h-10 min-w-[44px] items-center justify-center rounded-lg px-2 font-mono text-sm font-bold ${
                      isSelected ? 'bg-white/15 text-blue-200' : 'bg-slate-100 text-slate-900'
                    }`}
                  >
                    {map.centerSymbol}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div
                      className={`text-[11px] font-medium ${
                        isSelected ? 'text-slate-300' : 'text-slate-500'
                      }`}
                    >
                      {map.groupLabel}
                    </div>
                    <div className="truncate text-xs font-bold">{map.title}</div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Interactive Visual Stage + Branch Inspector */}
          <div className="space-y-5 lg:col-span-9">
            <div className="rounded-2xl border border-slate-200 bg-white">
              {/* Top title bar */}
              <div className="border-b border-slate-100 px-5 py-4">
                <div className="text-xs font-semibold text-slate-500">
                  <span className="text-blue-700">{activeMap.groupLabel}</span>
                  <span className="mx-1.5 text-slate-300">·</span>
                  <span>{activeMap.bookRef}</span>
                </div>
                <h2 className="mt-1 font-display text-xl font-extrabold text-slate-900">
                  {activeMap.title}
                </h2>
                <p className="mt-0.5 text-sm text-slate-600">{activeMap.subtitle}</p>
                {activeMap.mnemonic && (
                  <div className="mt-3 flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50/70 px-3.5 py-2.5 text-xs font-medium text-amber-950">
                    <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600" />
                    <span>
                      <strong>Mẹo nhớ nhanh:</strong> {activeMap.mnemonic}
                    </span>
                  </div>
                )}
              </div>

              {/* Interactive Radial SVG Diagram */}
              <div className="bg-[#F8FAFC] px-3 py-5 sm:px-6">
                <svg
                  viewBox="0 0 600 310"
                  className="mx-auto w-full max-w-[640px] select-none"
                  role="img"
                  aria-label={activeMap.title}
                >
                  {activeMap.branches.map((branch, idx) => {
                    const pos = coords[idx];
                    const isSelected = branch.id === activeBranch.id;
                    const palette = TONE_MAP[branch.tone];

                    const isBottom = 'isBottom' in pos && pos.isBottom;
                    const pathD = isBottom
                      ? `M ${cx} ${cy + 34} C ${cx} ${cy + 70}, ${pos.x} ${pos.y - 50}, ${pos.x} ${pos.y - 34}`
                      : `M ${cx} ${cy} C ${pos.isLeft ? cx - 80 : cx + 80} ${cy}, ${
                          pos.isLeft ? pos.x + 85 : pos.x - 85
                        } ${pos.y}, ${pos.x} ${pos.y}`;

                    const rectX = isBottom ? pos.x - 115 : pos.isLeft ? 8 : 374;
                    const rectY = pos.y - 34;
                    const rectW = isBottom ? 230 : 218;

                    return (
                      <g key={branch.id}>
                        <path
                          d={pathD}
                          fill="none"
                          stroke={palette.stroke}
                          strokeWidth={isSelected ? 4 : 2.2}
                          strokeOpacity={isSelected ? 1 : 0.45}
                          strokeLinecap="round"
                        />
                        <g
                          onClick={() => setSelectedBranchId(branch.id)}
                          className="cursor-pointer"
                        >
                          <rect
                            x={rectX}
                            y={rectY}
                            width={rectW}
                            height="68"
                            rx="12"
                            fill={isSelected ? palette.bgSoft : '#FFFFFF'}
                            stroke={palette.stroke}
                            strokeWidth={isSelected ? 2.5 : 1.2}
                            strokeOpacity={isSelected ? 1 : 0.4}
                          />
                          <text
                            x={rectX + 14}
                            y={rectY + 24}
                            fill={palette.stroke}
                            className="font-ipa"
                            style={{ fontSize: '15px', fontWeight: 800 }}
                          >
                            {branch.phoneme}
                          </text>
                          <text
                            x={rectX + 14}
                            y={rectY + 46}
                            fill="#0F172A"
                            style={{ fontSize: '11.5px', fontWeight: 600 }}
                          >
                            {branch.label.length > 31
                              ? `${branch.label.slice(0, 30)}…`
                              : branch.label}
                          </text>
                        </g>
                      </g>
                    );
                  })}

                  {/* Center Hub */}
                  <rect
                    x={cx - 72}
                    y={cy - 34}
                    width="144"
                    height="68"
                    rx="16"
                    fill="#0F172A"
                  />
                  <text
                    x={cx}
                    y={cy + 7}
                    textAnchor="middle"
                    fill="#FFFFFF"
                    className="font-mono"
                    style={{ fontSize: activeMap.centerSymbol.length > 8 ? '15px' : '22px', fontWeight: 800 }}
                  >
                    {activeMap.centerSymbol}
                  </text>
                </svg>
              </div>

              {/* Active Branch Examples Deck */}
              <div className="border-t border-slate-200 p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <span
                        className={`font-ipa text-lg font-extrabold ${
                          TONE_MAP[activeBranch.tone].text
                        }`}
                      >
                        {activeBranch.phoneme}
                      </span>
                      <span className="text-slate-300">·</span>
                      <span className="font-display text-sm font-bold text-slate-900">
                        {activeBranch.label}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-slate-600">{activeBranch.condition}</p>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
                  {activeBranch.examples.map((ex) => (
                    <div
                      key={ex.word}
                      className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/70 p-3"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="font-display text-base font-bold text-slate-900">
                            {ex.word}
                          </div>
                          <div className="font-ipa text-xs font-semibold text-blue-700">
                            {ex.ipa}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => speakEnglish(ex.word, { accent })}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:border-blue-300 hover:text-blue-700"
                          title={`Nghe từ ${ex.word}`}
                        >
                          <Volume2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <div className="mt-2 flex items-center justify-between text-[11px] text-slate-500">
                        <span>
                          Trọng tâm: <strong className="text-slate-800">[{ex.highlight}]</strong>
                          {ex.note ? ` · ${ex.note}` : ''}
                        </span>
                        <button
                          type="button"
                          onClick={() => onDecodeWord(ex.word)}
                          className="font-semibold text-blue-700 hover:underline"
                        >
                          Soi →
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
