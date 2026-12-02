import { useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  RotateCcw,
  Sparkles,
  Volume2,
} from 'lucide-react';
import {
  B100_EXCEPTIONS,
  B100_MINDMAP,
  B100_PRACTICE_WORDS,
  B101_EXCEPTIONS,
  B101_MINDMAP,
  B101_ULE_WORDS,
  B94_PRACTICE_WORDS,
  B95_CONSONANT_G_BRANCHES,
  B95_MINDMAP,
  B95_PRACTICE_WORDS,
  B96_MINDMAP,
  B96_PRACTICE_WORDS,
  B97_MINDMAP,
  B97_PRACTICE_WORDS,
  B98_CONSONANT_C_BRANCHES,
  B98_MINDMAP,
  B98_PRACTICE_WORDS,
  B99_CONSONANT_S_BRANCHES,
  B99_MINDMAP,
  B99_PRACTICE_WORDS,
  BranchRule321,
  MindmapBranch321,
  P321_341_RAPID_QUIZ,
  WordItem321,
} from '../data/pages321To341Data';
import { Accent, speakEnglish } from '../utils/speech';
import { AppTab } from './Navbar';

interface Pages321To341ViewProps {
  accent: Accent;
  completedChapters: string[];
  onToggleChapter: (chapterId: string) => void;
  onNavigate: (tab: AppTab, lessonId?: string) => void;
  onDecodeWord: (word: string) => void;
  onOpenPages342To362?: () => void;
}

type Chapter321Id =
  | 'p321'
  | 'p322_324'
  | 'p325_327'
  | 'p328_330'
  | 'p331_333'
  | 'p334_336'
  | 'p337_339'
  | 'p340_341';

const CHAPTERS_321_341: {
  id: Chapter321Id;
  pages: string;
  shortTitle: string;
  title: string;
  goal: string;
}[] = [
  {
    id: 'p321',
    pages: 'Trang 321',
    shortTitle: 'TH Bài 94: 33 từ [ate]',
    title: 'Thực hành Bài 94: 33 từ đuôi [ate] luyện phản xạ 3 âm [u] (/ʌ/ · /uː/ · /juː/)',
    goal: 'Phân biệt nhanh [u]+2 PA→/ʌ/ (culminate), sau r/l→/uː/ (ruminate, lubricate), còn lại→/juː/ (fumigate) và ca in đỏ duplicate.',
  },
  {
    id: 'p322_324',
    pages: 'Trang 322–324',
    shortTitle: 'Bài 95: fugitive – seductive',
    title: 'Bài học 95: Đuôi [ive] vs [sive], Sơ đồ Phụ âm [g] & 40 từ [u]',
    goal: 'Phân biệt fugitive (1 PA→cách 1 âm, [g]+i→/dʒ/) vs seductive (2 PA→ngay trước, /ʌ/) và phản xạ 40 từ.',
  },
  {
    id: 'p325_327',
    pages: 'Trang 325–327',
    shortTitle: 'Bài 96: community – frumenty',
    title: 'Bài học 96: Đuôi [ty] cách 1 âm, nguyên âm không nhấn & 32 từ thực hành',
    goal: 'So sánh community (/juː/) vs frumenty (/uː/ sau r), luyện từ dài có trọng âm phụ (,) và chú ý subtlety câm [b].',
  },
  {
    id: 'p328_330',
    pages: 'Trang 328–330',
    shortTitle: 'Bài 97: industrial – diluvial',
    title: 'Bài học 97: Cụm [ia, ien, io, iu] nhấn ngay trước & đọc tách /i.ə/',
    goal: 'Nắm cặp industrial (/ʌ/) vs diluvial (/uː/), phân biệt [ia] tách /i.ə/ khi không đứng sau [s, g, c, t] và luyện 35 từ.',
  },
  {
    id: 'p331_333',
    pages: 'Trang 331–333',
    shortTitle: 'Bài 98: pronunciation',
    title: "Bài học 98: Trọng âm phụ (,), Ngoại lệ [c] trong pronunciation & 30 từ dài",
    goal: 'Giải mã chuẩn từng âm của pronunciation (/prəˌnʌn.siˈeɪ.ʃən/), nhớ ngoại lệ [c]→/s/ và luyện 30 từ 4–5 âm tiết.',
  },
  {
    id: 'p334_336',
    pages: 'Trang 334–336',
    shortTitle: 'Bài 99: resuming – resulting',
    title: 'Bài học 99: Tiền tố [re] (2 & 3 âm tiết), Sơ đồ Phụ âm [s] & 37 từ',
    goal: 'Làm chủ cặp resuming (/juː/) vs resulting (/ʌ/) với [s]→/z/, nhớ ngoại lệ in đỏ refuge và ôn 9 từ [ic/ical].',
  },
  {
    id: 'p337_339',
    pages: 'Trang 337–339',
    shortTitle: 'Bài 100: budget – cruet',
    title: 'Bài học 100: Đuôi [et] nhấn âm 1, 3 ngoại lệ (forget, regret, duet) & 40 từ',
    goal: 'Phân biệt budget (/ʌ/, [dge]→/dʒ/) vs cruet (/uː/), thuộc 3 ngoại lệ nhấn âm 2 và luyện 40 từ [u/a]+[et].',
  },
  {
    id: 'p340_341',
    pages: 'Trang 340–341',
    shortTitle: 'Bài 101: compute – conclude',
    title: 'Bài học 101: [u]+1 PA+[e] nhấn âm 2, Đuôi [ule], 12 Ngoại lệ & Tổng kết',
    goal: 'Nắm luật compute/conclude, 8 từ đuôi [ule] nhấn âm 1, 12 từ ngoại lệ (minute, lettuce, volume…) và tự chấm 8 câu tổng kết.',
  },
];

// =========================================================================
// REUSABLE SUB-COMPONENTS
// =========================================================================

interface ContrastSide {
  word: string;
  ipa: string;
  stressPart: string;
  soundLabel: string;
  tone: 'blue' | 'amber' | 'emerald';
  steps: string[];
  reason: string;
}

function ContrastPairBox321({
  left,
  right,
  accent,
  onDecodeWord,
}: {
  left: ContrastSide;
  right: ContrastSide;
  accent: Accent;
  onDecodeWord: (word: string) => void;
}) {
  const toneClass = (t: ContrastSide['tone']) =>
    t === 'blue'
      ? 'border-blue-200 bg-blue-50/50 text-blue-900'
      : t === 'emerald'
      ? 'border-emerald-200 bg-emerald-50/50 text-emerald-900'
      : 'border-amber-200 bg-amber-50/60 text-amber-900';

  const labelClass = (t: ContrastSide['tone']) =>
    t === 'blue'
      ? 'text-blue-700'
      : t === 'emerald'
      ? 'text-emerald-700'
      : 'text-amber-800';

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {[left, right].map((side) => (
        <div
          key={side.word}
          className={`flex flex-col justify-between rounded-xl border p-4 ${toneClass(side.tone)}`}
        >
          <div>
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className={`text-xs font-semibold ${labelClass(side.tone)}`}>
                  {side.soundLabel}
                </div>
                <div className="mt-1 flex flex-wrap items-baseline gap-2">
                  <span className="font-display text-2xl font-extrabold text-slate-900">
                    {side.word}
                  </span>
                  <span className="font-mono text-sm font-semibold text-slate-700">
                    {side.ipa}
                  </span>
                </div>
              </div>
              <div className="flex shrink-0 items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => speakEnglish(side.word, { accent })}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-50 whitespace-nowrap"
                >
                  <Volume2 className="h-3.5 w-3.5" />
                  Nghe
                </button>
                <button
                  type="button"
                  onClick={() => speakEnglish(side.word, { accent, slow: true })}
                  className="rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap"
                >
                  Chậm
                </button>
              </div>
            </div>

            <p className="mt-2.5 text-sm text-slate-700">{side.reason}</p>

            <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-slate-200/80 pt-3 text-xs text-slate-600">
              <span className="font-semibold text-slate-800">Ghép dần:</span>
              {side.steps.map((st, idx) => (
                <span key={st} className="inline-flex items-center gap-1.5 font-mono">
                  <span className="font-semibold text-slate-900">{st}</span>
                  {idx < side.steps.length - 1 && <span aria-hidden="true">→</span>}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-3 flex items-center justify-between border-t border-slate-200/80 pt-2.5 text-xs">
            <span className="text-slate-600">
              Âm nhấn: <strong className="font-mono text-slate-900">{side.stressPart}</strong>
            </span>
            <button
              type="button"
              onClick={() => onDecodeWord(side.word)}
              className="font-semibold text-blue-700 hover:underline whitespace-nowrap"
            >
              Mở máy giải mã →
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

function MindmapPanel321({
  centerWord,
  ipa,
  branches,
  accent,
}: {
  centerWord: string;
  ipa: string;
  branches: MindmapBranch321[];
  accent: Accent;
}) {
  const [selectedId, setSelectedId] = useState<string>(branches[0].id);
  const current = branches.find((b) => b.id === selectedId) ?? branches[0];

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3">
        <div>
          <div className="text-xs font-semibold text-slate-500">Sơ đồ tư duy trong sách</div>
          <h3 className="mt-0.5 font-display text-base font-bold text-slate-900">
            4 bước giải mã từ <span className="text-blue-700">{centerWord}</span>{' '}
            <span className="font-mono text-sm font-medium text-slate-600">{ipa}</span>
          </h3>
        </div>
        <button
          type="button"
          onClick={() => speakEnglish(centerWord.toLowerCase(), { accent })}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-100 whitespace-nowrap"
        >
          <Volume2 className="h-3.5 w-3.5" />
          Nghe {centerWord.toLowerCase()}
        </button>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {branches.map((br) => {
          const active = br.id === selectedId;
          return (
            <button
              key={br.id}
              type="button"
              onClick={() => setSelectedId(br.id)}
              className={`rounded-xl border p-3.5 text-left transition-colors ${
                active
                  ? 'border-slate-900 bg-slate-900 text-white'
                  : 'border-slate-200 bg-slate-50/70 text-slate-800 hover:border-slate-300 hover:bg-white'
              }`}
            >
              <div className={`text-xs font-semibold ${active ? 'text-blue-300' : 'text-blue-700'}`}>
                {br.label}
              </div>
              <div className="mt-1 text-sm font-bold">{br.rule}</div>
            </button>
          );
        })}
      </div>

      <div className="mt-3 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-sm text-slate-700">
        <span className="font-semibold text-slate-900">{current.label}: </span>
        {current.detail}
      </div>
    </section>
  );
}

function BranchExplorer321({
  title,
  subtitle,
  branches,
  accent,
}: {
  title: string;
  subtitle: string;
  branches: BranchRule321[];
  accent: Accent;
}) {
  const [activeId, setActiveId] = useState<string>(branches[0].id);
  const current = branches.find((b) => b.id === activeId) ?? branches[0];

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5">
      <div className="border-b border-slate-200 pb-3">
        <div className="text-xs font-semibold text-blue-700">Sơ đồ phân nhánh quy luật</div>
        <h3 className="mt-0.5 font-display text-base font-bold text-slate-900">{title}</h3>
        <p className="mt-1 text-xs text-slate-600">{subtitle}</p>
      </div>

      <div
        className={`mt-4 grid gap-2.5 ${
          branches.length === 3 ? 'sm:grid-cols-3' : 'sm:grid-cols-2 lg:grid-cols-4'
        }`}
      >
        {branches.map((br, i) => {
          const active = br.id === activeId;
          return (
            <button
              key={br.id}
              type="button"
              onClick={() => setActiveId(br.id)}
              className={`rounded-xl border p-3 text-left transition-colors ${
                active
                  ? 'border-blue-700 bg-blue-50 text-slate-900'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
              }`}
            >
              <div className="text-xs font-semibold text-slate-500">Nhánh {i + 1}</div>
              <div className="mt-0.5 font-mono text-lg font-extrabold text-blue-700">{br.sound}</div>
              <div className="mt-1 text-xs font-medium text-slate-700">{br.condition}</div>
            </button>
          );
        })}
      </div>

      <div className="mt-3 rounded-xl border border-slate-200 bg-slate-50 p-4">
        <div className="text-xs text-slate-600">
          Điều kiện: <strong className="text-slate-900">{current.condition}</strong> → đọc{' '}
          <strong className="font-mono text-blue-700">{current.sound}</strong>
        </div>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          {current.examples.map((ex) => (
            <button
              key={ex.word}
              type="button"
              onClick={() => speakEnglish(ex.word, { accent })}
              className="flex items-center justify-between rounded-lg border border-slate-200 bg-white px-3 py-2 text-left hover:border-blue-300"
            >
              <div>
                <div className="text-sm font-bold text-slate-900">{ex.word}</div>
                <div className="font-mono text-xs text-slate-600">
                  {ex.ipa} · <span className="font-sans text-blue-700">{ex.highlight}</span>
                </div>
              </div>
              <Volume2 className="h-4 w-4 shrink-0 text-slate-500" />
            </button>
          ))}
        </div>
        {current.note && <p className="mt-3 text-xs font-medium text-amber-800">Lưu ý: {current.note}</p>}
      </div>
    </section>
  );
}

interface DrillOption {
  value: string;
  label: string;
}

function InteractiveWordPracticeGrid321({
  title,
  subtitle,
  words,
  accent,
  onDecodeWord,
  tableLabels,
  categoryFilters,
  drillConfig,
}: {
  title: string;
  subtitle: string;
  words: WordItem321[];
  accent: Accent;
  onDecodeWord: (word: string) => void;
  tableLabels?: { table: 1 | 2; label: string }[];
  categoryFilters?: { value: string; label: string }[];
  drillConfig?: {
    promptLabel: string;
    options: DrillOption[];
    eligibleCategories?: string[];
  };
}) {
  const [tableFilter, setTableFilter] = useState<'all' | 1 | 2>('all');
  const [catFilter, setCatFilter] = useState<string>('all');
  const [hideIpa, setHideIpa] = useState(false);
  const [drillMode, setDrillMode] = useState(false);
  const [picks, setPicks] = useState<Record<string, string>>({});

  const visibleWords = words.filter((w) => {
    if (tableFilter !== 'all' && w.table !== tableFilter) return false;
    if (catFilter !== 'all' && w.category !== catFilter) return false;
    return true;
  });

  const drillEligible = drillConfig
    ? words.filter((w) =>
        drillConfig.eligibleCategories
          ? drillConfig.eligibleCategories.includes(w.category)
          : true
      )
    : [];
  const answeredCount = drillEligible.filter((w) => picks[w.word] !== undefined).length;
  const correctCount = drillEligible.filter((w) => picks[w.word] === w.category).length;

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5">
      <div className="flex flex-col justify-between gap-3 border-b border-slate-200 pb-4 lg:flex-row lg:items-center">
        <div>
          <h3 className="font-display text-base font-bold text-slate-900">
            {title}{' '}
            <span className="font-mono text-xs font-semibold text-slate-500 tabular-nums">
              ({visibleWords.length}/{words.length} từ)
            </span>
          </h3>
          <p className="mt-0.5 text-xs text-slate-600">{subtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setHideIpa((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
              hideIpa
                ? 'border-slate-900 bg-slate-900 text-white'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            {hideIpa ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
            {hideIpa ? 'Hiện IPA' : 'Ẩn IPA tự đọc'}
          </button>

          {drillConfig && (
            <button
              type="button"
              onClick={() => {
                setDrillMode((prev) => !prev);
                if (!drillMode) setHideIpa(true);
              }}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                drillMode
                  ? 'border-blue-700 bg-blue-700 text-white'
                  : 'border-blue-200 bg-blue-50 text-blue-800 hover:bg-blue-100'
              }`}
            >
              <Sparkles className="h-3.5 w-3.5" />
              {drillMode ? 'Đang luyện phản xạ' : 'Luyện phản xạ tự chấm'}
            </button>
          )}
        </div>
      </div>

      {/* Filter Row */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          {tableLabels && tableLabels.length > 1 && (
            <div className="inline-flex flex-wrap rounded-lg border border-slate-200 bg-slate-50 p-0.5">
              <button
                type="button"
                onClick={() => setTableFilter('all')}
                className={`rounded-md px-2.5 py-1 text-xs font-semibold whitespace-nowrap ${
                  tableFilter === 'all' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                }`}
              >
                Tất cả
              </button>
              {tableLabels.map((t) => (
                <button
                  key={t.table}
                  type="button"
                  onClick={() => setTableFilter(t.table)}
                  className={`rounded-md px-2.5 py-1 text-xs font-semibold whitespace-nowrap ${
                    tableFilter === t.table ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          )}

          {categoryFilters && categoryFilters.length > 1 && (
            <div className="inline-flex flex-wrap rounded-lg border border-slate-200 bg-slate-50 p-0.5">
              <button
                type="button"
                onClick={() => setCatFilter('all')}
                className={`rounded-md px-2.5 py-1 text-xs font-semibold whitespace-nowrap ${
                  catFilter === 'all' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                }`}
              >
                Mọi nhóm
              </button>
              {categoryFilters.map((cf) => (
                <button
                  key={cf.value}
                  type="button"
                  onClick={() => setCatFilter(cf.value)}
                  className={`rounded-md px-2.5 py-1 text-xs font-semibold whitespace-nowrap ${
                    catFilter === cf.value ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                  }`}
                >
                  {cf.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {drillMode && drillConfig && (
          <div className="flex items-center gap-3 text-xs">
            <span className="font-mono font-semibold text-slate-700 tabular-nums">
              Đúng {correctCount}/{answeredCount} (tổng {drillEligible.length})
            </span>
            {answeredCount > 0 && (
              <button
                type="button"
                onClick={() => setPicks({})}
                className="inline-flex items-center gap-1 font-semibold text-slate-600 hover:text-slate-900 whitespace-nowrap"
              >
                <RotateCcw className="h-3 w-3" />
                Làm lại
              </button>
            )}
          </div>
        )}
      </div>

      {drillMode && drillConfig && (
        <div className="mt-3 rounded-xl border border-blue-200 bg-blue-50/60 px-3.5 py-2.5 text-xs text-blue-900">
          {drillConfig.promptLabel}
        </div>
      )}

      {/* Cards */}
      <div className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
        {visibleWords.map((item) => {
          const canDrill =
            drillMode &&
            drillConfig &&
            (!drillConfig.eligibleCategories ||
              drillConfig.eligibleCategories.includes(item.category));
          const picked = picks[item.word];
          const isAnswered = picked !== undefined;
          const isRight = picked === item.category;

          return (
            <div
              key={`${item.table}-${item.word}`}
              className={`flex flex-col justify-between rounded-xl border p-3 transition-colors ${
                item.highlight && !canDrill
                  ? 'border-amber-300 bg-amber-50/40'
                  : canDrill && isAnswered
                  ? isRight
                    ? 'border-emerald-300 bg-emerald-50/50'
                    : 'border-rose-300 bg-rose-50/50'
                  : 'border-slate-200 bg-white hover:border-slate-300'
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-1.5">
                  <div className="min-w-0">
                    <div className="truncate font-display text-sm font-bold text-slate-900">
                      {item.word}
                    </div>
                    <div className="mt-0.5 text-[11px] text-slate-500">
                      Bảng {item.table} · {item.categoryLabel}
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-1">
                    <button
                      type="button"
                      onClick={() => speakEnglish(item.word, { accent })}
                      className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-slate-200 bg-slate-50 text-slate-700 hover:bg-blue-50 hover:text-blue-700"
                      title={`Nghe ${item.word}`}
                      aria-label={`Nghe ${item.word}`}
                    >
                      <Volume2 className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => speakEnglish(item.word, { accent, slow: true })}
                      className="rounded-md border border-slate-200 bg-white px-1.5 py-1 text-[10px] font-semibold text-slate-600 hover:bg-slate-50"
                      title="Nghe chậm"
                    >
                      0.7x
                    </button>
                  </div>
                </div>

                <div className="mt-2 font-mono text-xs font-semibold text-blue-800">
                  {!hideIpa || (canDrill && isAnswered) ? (
                    item.ipa
                  ) : (
                    <span className="font-sans font-normal text-slate-400">
                      (Ẩn IPA · tự đọc rồi bấm loa)
                    </span>
                  )}
                </div>

                {item.note && (!canDrill || isAnswered) && (
                  <p className="mt-1.5 text-[11px] leading-relaxed text-slate-600">{item.note}</p>
                )}
              </div>

              {canDrill && drillConfig ? (
                <div className="mt-2.5 border-t border-slate-200/80 pt-2">
                  <div
                    className={`grid gap-1 ${
                      drillConfig.options.length === 3 ? 'grid-cols-3' : 'grid-cols-2'
                    }`}
                  >
                    {drillConfig.options.map((opt) => {
                      const chosen = picked === opt.value;
                      const correctOpt = opt.value === item.category;
                      return (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => {
                            setPicks((prev) => ({ ...prev, [item.word]: opt.value }));
                            speakEnglish(item.word, { accent });
                          }}
                          className={`rounded-md border px-1.5 py-1 text-[11px] font-semibold transition-colors whitespace-nowrap ${
                            !isAnswered
                              ? 'border-slate-200 bg-slate-50 text-slate-700 hover:border-blue-400 hover:bg-blue-50'
                              : correctOpt
                              ? 'border-emerald-600 bg-emerald-600 text-white'
                              : chosen
                              ? 'border-rose-600 bg-rose-600 text-white'
                              : 'border-slate-200 bg-white text-slate-400'
                          }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ) : (
                <div className="mt-2 flex items-center justify-end border-t border-slate-100 pt-1.5">
                  <button
                    type="button"
                    onClick={() => onDecodeWord(item.word)}
                    className="text-[11px] font-semibold text-slate-500 hover:text-blue-700"
                  >
                    Giải mã →
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

// =========================================================================
// MAIN VIEW COMPONENT
// =========================================================================

export default function Pages321To341View({
  accent,
  completedChapters,
  onToggleChapter,
  onNavigate,
  onDecodeWord,
  onOpenPages342To362,
}: Pages321To341ViewProps) {
  const [activeChapter, setActiveChapter] = useState<Chapter321Id>('p321');
  const [rapidPicks, setRapidPicks] = useState<Record<string, string>>({});

  const chapterIdx = CHAPTERS_321_341.findIndex((c) => c.id === activeChapter);
  const currentChapter = CHAPTERS_321_341[chapterIdx];
  const isDone = completedChapters.includes(activeChapter);

  const rapidScore = P321_341_RAPID_QUIZ.filter((q) => rapidPicks[q.word] === q.correct).length;
  const rapidAnswered = Object.keys(rapidPicks).length;

  const goChapter = (id: Chapter321Id) => {
    setActiveChapter(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="space-y-6">
      {/* 8-Chapter Navigation Strip (2 balanced rows of 4 on desktop) */}
      <nav
        aria-label="Chọn chặng Trang 321 đến 341"
        className="grid grid-cols-2 gap-2 sm:grid-cols-4"
      >
        {CHAPTERS_321_341.map((ch, idx) => {
          const active = ch.id === activeChapter;
          const done = completedChapters.includes(ch.id);
          return (
            <button
              key={ch.id}
              type="button"
              onClick={() => goChapter(ch.id)}
              className={`flex flex-col justify-between rounded-xl border p-3 text-left transition-colors ${
                active
                  ? 'border-slate-900 bg-slate-900 text-white'
                  : done
                  ? 'border-emerald-200 bg-emerald-50/60 text-slate-900 hover:border-emerald-400'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
              }`}
            >
              <div className="flex items-center justify-between gap-1 text-[11px] font-semibold">
                <span className={active ? 'text-slate-300' : 'text-slate-500'}>
                  Chặng {idx + 1} · {ch.pages.replace('Trang ', 'Tr.')}
                </span>
                {done && (
                  <CheckCircle2
                    className={`h-3.5 w-3.5 shrink-0 ${active ? 'text-emerald-300' : 'text-emerald-600'}`}
                  />
                )}
              </div>
              <div className="mt-1.5 truncate text-xs font-bold">{ch.shortTitle}</div>
            </button>
          );
        })}
      </nav>

      {/* Active Chapter Banner */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 sm:flex-row sm:items-center">
        <div>
          <div className="text-xs font-semibold text-blue-700">
            {currentChapter.pages} · Chặng {chapterIdx + 1}/8
          </div>
          <h2 className="mt-1 font-display text-lg font-extrabold text-slate-900 sm:text-xl">
            {currentChapter.title}
          </h2>
          <p className="mt-1 text-sm text-slate-600">{currentChapter.goal}</p>
        </div>
        <button
          type="button"
          onClick={() => onToggleChapter(activeChapter)}
          className={`inline-flex shrink-0 items-center gap-2 rounded-lg border px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
            isDone
              ? 'border-emerald-600 bg-emerald-600 text-white hover:bg-emerald-700'
              : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-50'
          }`}
        >
          <CheckCircle2 className="h-4 w-4" />
          {isDone ? 'Đã nắm vững chặng này' : 'Đánh dấu đã học xong'}
        </button>
      </div>

      {/* =================================================================== */}
      {/* CHẶNG 1 · TRANG 321: THỰC HÀNH BÀI 94 (33 từ đuôi [ate])            */}
      {/* =================================================================== */}
      {activeChapter === 'p321' && (
        <div className="space-y-6">
          <section className="rounded-2xl border border-slate-200 bg-white p-5">
            <h3 className="font-display text-base font-bold text-slate-900">
              Nhắc nhanh 3 âm của [u] trước khi luyện 33 từ đuôi [ate]
            </h3>
            <div className="mt-3 grid gap-3 md:grid-cols-3">
              <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-4">
                <div className="text-xs font-semibold text-amber-800">Ưu tiên 1 · /ʌ/</div>
                <div className="mt-1 text-sm font-bold text-slate-900">[u] + 2 phụ âm trở lên</div>
                <p className="mt-1 text-xs text-slate-600">
                  <em>culminate, cultivate, fluctuate, punctuate, suffocate, ultimate</em>…
                </p>
              </div>
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4">
                <div className="text-xs font-semibold text-emerald-800">Ưu tiên 2 · /uː/</div>
                <div className="mt-1 text-sm font-bold text-slate-900">[u] đứng sau [r, l, tr, ch, j]</div>
                <p className="mt-1 text-xs text-slate-600">
                  <em>ruminate, cruciate, elucidate, hallucinate, lubricate, illuminate</em>.
                </p>
              </div>
              <div className="rounded-xl border border-blue-200 bg-blue-50/50 p-4">
                <div className="text-xs font-semibold text-blue-700">Ưu tiên 3 · /juː/</div>
                <div className="mt-1 text-sm font-bold text-slate-900">Trường hợp còn lại</div>
                <p className="mt-1 text-xs text-slate-600">
                  <em>fumigate, duplicate, mutilate, communicate, enumerate, recuperate</em>.
                </p>
              </div>
            </div>
          </section>

          <InteractiveWordPracticeGrid321
            title="Bảng thực hành Trang 321 — 33 từ đuôi [ate] chứa nguyên âm [u]"
            subtitle="Chú ý từ in đỏ duplicate /ˈdjuː.plɪ.kət/ (danh/tính từ đọc /ət/) cùng penultimate, ultimate, surrogate, triumvirate."
            words={B94_PRACTICE_WORDS}
            accent={accent}
            onDecodeWord={onDecodeWord}
            tableLabels={[
              { table: 1, label: 'Bảng ① (18 từ)' },
              { table: 2, label: 'Bảng ② (15 từ)' },
            ]}
            categoryFilters={[
              { value: 'caret', label: '/ʌ/ (17 từ)' },
              { value: 'juu', label: '/juː/ (10 từ)' },
              { value: 'uu', label: '/uː/ (6 từ)' },
            ]}
            drillConfig={{
              promptLabel: 'Bấm chọn nhanh âm của [u] (/ʌ/, /uː/ hay /juː/) cho từng từ đuôi [ate]!',
              options: [
                { value: 'caret', label: '/ʌ/' },
                { value: 'uu', label: '/uː/' },
                { value: 'juu', label: '/juː/' },
              ],
            }}
          />
        </div>
      )}

      {/* =================================================================== */}
      {/* CHẶNG 2 · TRANG 322–324: BÀI 95 — fugitive · seductive              */}
      {/* =================================================================== */}
      {activeChapter === 'p322_324' && (
        <div className="space-y-6">
          <ContrastPairBox321
            accent={accent}
            onDecodeWord={onDecodeWord}
            left={{
              word: 'fugitive',
              ipa: '/ˈfjuː.dʒɪ.tɪv/',
              stressPart: '[fu] → /ˈfjuː/',
              soundLabel: '1 PA [t] trước [ive] → cách 1 âm · [u]→/juː/',
              tone: 'blue',
              reason: 'Trước [ive] chỉ có 1 PA [t] nên nhấn cách 1 âm ở [fu]. [u]+1 PA [g] → /juː/; [g]+i → /dʒ/.',
              steps: ["/'fjuː/", "/'fjuː.dʒɪ/", "/ˈfjuː.dʒɪ.tɪv/"],
            }}
            right={{
              word: 'seductive',
              ipa: '/sɪˈdʌk.tɪv/',
              stressPart: '[duc] → /ˈdʌk/',
              soundLabel: '2 PA [ct] trước [ive] → ngay trước · [u]→/ʌ/',
              tone: 'amber',
              reason: 'Trước [ive] có 2 PA [ct] nên nhấn ngay trước [ive] ở [duc]. [u]+2 PA [ct] → đọc ngắn /ʌ/.',
              steps: ["/'dʌk/", "/'dʌk.tɪv/", "/sɪˈdʌk.tɪv/"],
            }}
          />

          <BranchExplorer321
            title="Sơ đồ 3 nhánh Phụ âm [g] (Trang 323)"
            subtitle="Nhìn chữ cái ngay sau [g] để chọn ngay /dʒ/ hay /g/ — chỉ cần nhớ 3 ngoại lệ get, begin, forget."
            branches={B95_CONSONANT_G_BRANCHES}
            accent={accent}
          />

          <MindmapPanel321
            centerWord="FUGITIVE"
            ipa="/ˈfjuː.dʒɪ.tɪv/"
            branches={B95_MINDMAP}
            accent={accent}
          />

          <InteractiveWordPracticeGrid321
            title="Bảng thực hành Trang 324 — Trọn bộ 40 từ đuôi [ive / sive]"
            subtitle="Bảng ① toàn bộ 20 từ là [u]+2 PA → /ʌ/; Bảng ② trộn đều cả /ʌ/, /uː/ (conclusive, intrusive, lucrative) và /juː/."
            words={B95_PRACTICE_WORDS}
            accent={accent}
            onDecodeWord={onDecodeWord}
            tableLabels={[
              { table: 1, label: 'Bảng ① (20 từ)' },
              { table: 2, label: 'Bảng ② (20 từ)' },
            ]}
            categoryFilters={[
              { value: 'caret', label: '/ʌ/ (23 từ)' },
              { value: 'juu', label: '/juː/ (8 từ)' },
              { value: 'uu', label: '/uː/ (9 từ)' },
            ]}
            drillConfig={{
              promptLabel: 'Chọn nhanh âm của nguyên âm [u] trong 40 từ đuôi [ive / sive]!',
              options: [
                { value: 'caret', label: '/ʌ/' },
                { value: 'uu', label: '/uː/' },
                { value: 'juu', label: '/juː/' },
              ],
            }}
          />
        </div>
      )}

      {/* =================================================================== */}
      {/* CHẶNG 3 · TRANG 325–327: BÀI 96 — community · frumenty ([ty])       */}
      {/* =================================================================== */}
      {activeChapter === 'p325_327' && (
        <div className="space-y-6">
          <ContrastPairBox321
            accent={accent}
            onDecodeWord={onDecodeWord}
            left={{
              word: 'community',
              ipa: '/kəˈmjuː.nɪ.ti/',
              stressPart: '[mu] → /ˈmjuː/',
              soundLabel: 'Đuôi [ty] cách 1 âm · [u] → /juː/',
              tone: 'blue',
              reason: 'Đuôi [ty] kéo trọng âm cách 1 âm về [mu]. [u] không đứng sau r, l, tr, ch, j → /juː/. Thêm dấu huyền vào /ni/, /ti/.',
              steps: ["/'mjuː/", "/'mjuː.nɪ.ti/", "/kəˈmjuː.nɪ.ti/"],
            }}
            right={{
              word: 'frumenty',
              ipa: '/ˈfruː.mən.ti/',
              stressPart: '[fru] → /ˈfruː/',
              soundLabel: 'Đuôi [ty] cách 1 âm · sau [r] → /uː/',
              tone: 'emerald',
              reason: 'Đuôi [ty] kéo trọng âm cách 1 âm về [fru]. Vì [u] đứng ngay sau [r] nên bỏ /j/ và đọc tròn /uː/.',
              steps: ["/'fruː/", "/'fruː.mən/", "/ˈfruː.mən.ti/"],
            }}
          />

          <MindmapPanel321
            centerWord="COMMUNITY"
            ipa="/kəˈmjuː.nɪ.ti/"
            branches={B96_MINDMAP}
            accent={accent}
          />

          <InteractiveWordPracticeGrid321
            title="Bảng thực hành Trang 327 — 24 từ [ty] & 8 từ ôn [sion / tion / xion]"
            subtitle="Chú ý các từ dài có trọng âm phụ (,mjuː.təˈbɪ.lɪ.ti, ,kʌl.pəˈbɪ.lɪ.ti) và từ subtlety /ˈsʌ.təl.ti/ có [b] câm."
            words={B96_PRACTICE_WORDS}
            accent={accent}
            onDecodeWord={onDecodeWord}
            tableLabels={[
              { table: 1, label: 'Bảng ① · [ty] (24 từ)' },
              { table: 2, label: 'Bảng ② · Ôn [ion] (8 từ)' },
            ]}
            categoryFilters={[
              { value: 'juu', label: '/juː/ (12 từ)' },
              { value: 'caret', label: '/ʌ/ (9 từ)' },
              { value: 'uu', label: '/uː/ (3 từ)' },
              { value: 'review', label: 'Ôn [ion] (8 từ)' },
            ]}
            drillConfig={{
              promptLabel: 'Luyện phản xạ 24 từ Bảng ①: nhận diện [u] đọc /ʌ/, /uː/ hay /juː/ (kể cả khi ở trọng âm phụ)!',
              eligibleCategories: ['caret', 'uu', 'juu'],
              options: [
                { value: 'caret', label: '/ʌ/' },
                { value: 'uu', label: '/uː/' },
                { value: 'juu', label: '/juː/' },
              ],
            }}
          />
        </div>
      )}

      {/* =================================================================== */}
      {/* CHẶNG 4 · TRANG 328–330: BÀI 97 — industrial · diluvial ([ia])      */}
      {/* =================================================================== */}
      {activeChapter === 'p328_330' && (
        <div className="space-y-6">
          <ContrastPairBox321
            accent={accent}
            onDecodeWord={onDecodeWord}
            left={{
              word: 'industrial',
              ipa: '/ɪnˈdʌs.trɪ.əl/',
              stressPart: '[du] → /ˈdʌs/',
              soundLabel: 'Trước [ia] · [u]+2 PA → /ʌ/ · [ia] → /ɪ.ə/',
              tone: 'amber',
              reason: 'Cụm [ia] kéo trọng âm ngay trước vào [du] (/ʌ/). Vì [ia] không đứng sau [s, g, c, t] nên tách 2 âm /tri.əl/.',
              steps: ["/'dʌs/", "/'dʌs.trɪ.əl/", "/ɪnˈdʌs.trɪ.əl/"],
            }}
            right={{
              word: 'diluvial',
              ipa: '/dɪˈluː.vɪ.əl/',
              stressPart: '[lu] → /ˈluː/',
              soundLabel: 'Trước [ia] · sau [l] → /uː/ · [ia] → /ɪ.ə/',
              tone: 'emerald',
              reason: 'Cụm [ia] kéo trọng âm ngay trước vào [lu] (sau [l] → /uː/). Sau [v] nên [vial] đọc tách /vɪ.əl/.',
              steps: ["/'luː/", "/'luː.vɪ.əl/", "/dɪˈluː.vɪ.əl/"],
            }}
          />

          <section className="rounded-2xl border border-slate-200 bg-white p-5">
            <h3 className="font-display text-base font-bold text-slate-900">
              Mẹo phân biệt 2 cách đọc của cụm [ia, ie, io] (Trang 329)
            </h3>
            <div className="mt-3 grid gap-3 md:grid-cols-2">
              <div className="rounded-xl border border-blue-200 bg-blue-50/50 p-4">
                <div className="text-xs font-semibold text-blue-700">Gộp thành 1 âm /ə/</div>
                <p className="mt-1 text-sm text-slate-700">
                  Khi đứng ngay sau <strong className="font-mono text-slate-900">[s, g, c, t]</strong> → gộp phụ âm thành /ʃ, ʒ, tʃ/ + /ə/:{' '}
                  <em>Russia /ˈrʌ.ʃə/, crucial /ˈkruː.ʃəl/, fustian /ˈfʌs.tʃən/</em>.
                </p>
              </div>
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4">
                <div className="text-xs font-semibold text-emerald-700">Tách thành 2 âm /i.ə/</div>
                <p className="mt-1 text-sm text-slate-700">
                  Khi <strong className="text-slate-900">KHÔNG</strong> đứng sau [s, g, c, t] → đọc rõ 2 âm /i.ə/:{' '}
                  <em>industrial /ɪnˈdʌs.trɪ.əl/, diluvial /dɪˈluː.vɪ.əl/, peculiar /pɪˈkjuː.lɪ.ə/</em>.
                </p>
              </div>
            </div>
          </section>

          <MindmapPanel321
            centerWord="INDUSTRIAL"
            ipa="/ɪnˈdʌs.trɪ.əl/"
            branches={B97_MINDMAP}
            accent={accent}
          />

          <InteractiveWordPracticeGrid321
            title="Bảng thực hành Trang 330 — 15 từ [ia] chứa [u] & 20 từ ôn [io / ia]"
            subtitle="Bảng ① luyện phân biệt 3 âm [u] trước [ia]; Bảng ② ôn tốc độ cao 20 từ [ion, ial, ian, ia]."
            words={B97_PRACTICE_WORDS}
            accent={accent}
            onDecodeWord={onDecodeWord}
            tableLabels={[
              { table: 1, label: 'Bảng ① · [u] + [ia] (15 từ)' },
              { table: 2, label: 'Bảng ② · Ôn [io/ia] (20 từ)' },
            ]}
            categoryFilters={[
              { value: 'caret', label: '/ʌ/ (5 từ)' },
              { value: 'uu', label: '/uː/ (5 từ)' },
              { value: 'juu', label: '/juː/ (5 từ)' },
              { value: 'review', label: 'Ôn [io/ia] (20 từ)' },
            ]}
            drillConfig={{
              promptLabel: 'Chọn nhanh âm của nguyên âm [u] cho 15 từ Bảng ①!',
              eligibleCategories: ['caret', 'uu', 'juu'],
              options: [
                { value: 'caret', label: '/ʌ/' },
                { value: 'uu', label: '/uː/' },
                { value: 'juu', label: '/juː/' },
              ],
            }}
          />
        </div>
      )}

      {/* =================================================================== */}
      {/* CHẶNG 5 · TRANG 331–333: BÀI 98 — pronunciation ([io], [c] ngoại lệ)*/}
      {/* =================================================================== */}
      {activeChapter === 'p331_333' && (
        <div className="space-y-6">
          {/* Spotlight Card for PRONUNCIATION */}
          <section className="rounded-2xl border border-blue-200 bg-blue-50/50 p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="text-xs font-semibold text-blue-700">
                  Từ khóa trọng tâm Bài 98 · Trang 331–332
                </div>
                <div className="mt-1 flex flex-wrap items-baseline gap-3">
                  <span className="font-display text-3xl font-extrabold text-slate-900">
                    pronunciation
                  </span>
                  <span className="font-mono text-base font-bold text-blue-800">
                    /prəˌnʌn.siˈeɪ.ʃən/
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => speakEnglish('pronunciation', { accent })}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-slate-800 whitespace-nowrap"
                >
                  <Volume2 className="h-3.5 w-3.5" />
                  Nghe chuẩn
                </button>
                <button
                  type="button"
                  onClick={() => speakEnglish('pronunciation', { accent, slow: true })}
                  className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50 whitespace-nowrap"
                >
                  Đọc chậm
                </button>
              </div>
            </div>

            <div className="mt-4 grid gap-3 md:grid-cols-3">
              <div className="rounded-xl border border-slate-200 bg-white p-3.5">
                <div className="text-xs font-semibold text-blue-700">1. Trọng âm chính (') & phụ (,)</div>
                <p className="mt-1 text-xs leading-relaxed text-slate-700">
                  Đuôi <strong className="font-mono">[io]</strong> kéo trọng âm chính vào <strong className="font-mono">[a]</strong> (/ˈeɪ.ʃən/). Lùi cách 1 âm → trọng âm phụ (,) rơi vào <strong className="font-mono">[nun]</strong> (/ˌnʌn/).
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-3.5">
                <div className="text-xs font-semibold text-blue-700">2. Ghép dần 3 nấc</div>
                <p className="mt-1 font-mono text-xs font-semibold leading-relaxed text-slate-900">
                  /ˈeɪ.ʃən/ → /ˌnʌn.siˈeɪ.ʃən/ → /prəˌnʌn.siˈeɪ.ʃən/
                </p>
              </div>
              <div className="rounded-xl border border-amber-300 bg-amber-50/70 p-3.5">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-amber-900">
                  <AlertTriangle className="h-3.5 w-3.5" />
                  3. Ngoại lệ vàng của [c]
                </div>
                <p className="mt-1 text-xs leading-relaxed text-slate-800">
                  Dù [c] đứng trước [ia], riêng <strong>pronunciation</strong> đọc <strong className="font-mono">/s/</strong> (không đọc /ʃ/)!
                </p>
              </div>
            </div>
          </section>

          <BranchExplorer321
            title="Sơ đồ 4 nhánh Phụ âm [c] (Trang 332)"
            subtitle="Ghi nhớ quy luật chuẩn và trường hợp ngoại lệ đặc biệt của từ pronunciation."
            branches={B98_CONSONANT_C_BRANCHES}
            accent={accent}
          />

          <MindmapPanel321
            centerWord="PRONUNCIATION"
            ipa="/prəˌnʌn.siˈeɪ.ʃən/"
            branches={B98_MINDMAP}
            accent={accent}
          />

          <InteractiveWordPracticeGrid321
            title="Bảng thực hành Trang 333 — 30 từ dài 4–5 âm tiết đuôi [tion / sion]"
            subtitle="Xác định trọng âm chính ('), trọng âm phụ (,) cách 1 âm và luyện phản xạ /uː/ (sau r, l) vs /juː/."
            words={B98_PRACTICE_WORDS}
            accent={accent}
            onDecodeWord={onDecodeWord}
            tableLabels={[
              { table: 1, label: 'Bảng ① (15 từ)' },
              { table: 2, label: 'Bảng ② (15 từ)' },
            ]}
            categoryFilters={[
              { value: 'juu', label: '[u] → /juː/ (17 từ)' },
              { value: 'uu', label: '[u] → /uː/ (13 từ)' },
            ]}
            drillConfig={{
              promptLabel: 'Soi chữ đứng trước [u] (có phải r, l không?): chọn nhanh /uː/ hay /juː/!',
              options: [
                { value: 'uu', label: '/uː/ (sau r, l)' },
                { value: 'juu', label: '/juː/ (còn lại)' },
              ],
            }}
          />
        </div>
      )}

      {/* =================================================================== */}
      {/* CHẶNG 6 · TRANG 334–336: BÀI 99 — resuming · resulting ([re], [s])  */}
      {/* =================================================================== */}
      {activeChapter === 'p334_336' && (
        <div className="space-y-6">
          <ContrastPairBox321
            accent={accent}
            onDecodeWord={onDecodeWord}
            left={{
              word: 'resuming',
              ipa: '/rɪˈzjuː.mɪŋ/',
              stressPart: '[su] → /ˈzjuː/',
              soundLabel: '[re]+NA+[ing] nhấn âm 2 · [u]→/juː/ · [s]→/z/',
              tone: 'blue',
              reason: 'Nhấn âm 2 ở [su]. Sau [u] chỉ có 1 PA [m] → /juː/; [s] nằm giữa 2 nguyên âm e–u → đọc /z/.',
              steps: ["/'zjuː/", "/'zjuː.mɪŋ/", "/rɪˈzjuː.mɪŋ/"],
            }}
            right={{
              word: 'resulting',
              ipa: '/rɪˈzʌl.tɪŋ/',
              stressPart: '[sul] → /ˈzʌl/',
              soundLabel: '[re]+NA+[ing] nhấn âm 2 · [u]+2 PA→/ʌ/ · [s]→/z/',
              tone: 'amber',
              reason: 'Nhấn âm 2 ở [sul]. Sau [u] có 2 PA [lt] → /ʌ/; [s] nằm giữa 2 nguyên âm e–u → đọc /z/.',
              steps: ["/'zʌl/", "/'zʌl.tɪŋ/", "/rɪˈzʌl.tɪŋ/"],
            }}
          />

          <BranchExplorer321
            title="Sơ đồ 4 cách đọc Phụ âm [s] (Trang 335)"
            subtitle="Bấm từng nhánh để thấy vì sao cả resuming và resulting đều đọc [s] thành /z/."
            branches={B99_CONSONANT_S_BRANCHES}
            accent={accent}
          />

          <MindmapPanel321
            centerWord="RESUMING"
            ipa="/rɪˈzjuː.mɪŋ/"
            branches={B99_MINDMAP}
            accent={accent}
          />

          <InteractiveWordPracticeGrid321
            title="Bảng thực hành Trang 336 — 28 từ tiền tố [re] & 9 từ ôn [ic / ical]"
            subtitle="Chú ý từ in đỏ refuge /ˈre.fjuːdʒ/ là ngoại lệ nhấn âm 1!"
            words={B99_PRACTICE_WORDS}
            accent={accent}
            onDecodeWord={onDecodeWord}
            tableLabels={[
              { table: 1, label: 'Bảng ① · Tiền tố [re] (28 từ)' },
              { table: 2, label: 'Bảng ② · Ôn [ic/ical] (9 từ)' },
            ]}
            categoryFilters={[
              { value: 'juu', label: '/juː/ (15 từ)' },
              { value: 'caret', label: '/ʌ/ (10 từ)' },
              { value: 'uu', label: '/uː/ (3 từ)' },
              { value: 'review', label: 'Ôn [ic/ical] (9 từ)' },
            ]}
            drillConfig={{
              promptLabel: 'Phản xạ 3 âm của [u] trên 28 từ Bảng ① tiền tố [re]!',
              eligibleCategories: ['caret', 'uu', 'juu'],
              options: [
                { value: 'caret', label: '/ʌ/' },
                { value: 'uu', label: '/uː/' },
                { value: 'juu', label: '/juː/' },
              ],
            }}
          />
        </div>
      )}

      {/* =================================================================== */}
      {/* CHẶNG 7 · TRANG 337–339: BÀI 100 — budget · cruet ([et])            */}
      {/* =================================================================== */}
      {activeChapter === 'p337_339' && (
        <div className="space-y-6">
          <ContrastPairBox321
            accent={accent}
            onDecodeWord={onDecodeWord}
            left={{
              word: 'budget',
              ipa: '/ˈbʌ.dʒɪt/',
              stressPart: '[bu] → /ˈbʌ/',
              soundLabel: '2 âm tiết [et] nhấn âm 1 · [u]+2 PA → /ʌ/',
              tone: 'amber',
              reason: 'Từ 2 âm tiết có [et] ở cuối → nhấn âm 1. [u]+dg (2 PA) → /ʌ/; [dget] gộp /ddʒɪt/ thành /dʒɪt/.',
              steps: ["/'bʌ/", "/ˈbʌ.dʒɪt/"],
            }}
            right={{
              word: 'cruet',
              ipa: '/ˈkruː.ɪt/',
              stressPart: '[cru] → /ˈkruː/',
              soundLabel: '2 âm tiết [et] nhấn âm 1 · sau [r] → /uː/',
              tone: 'emerald',
              reason: 'Từ 2 âm tiết có [et] ở cuối → nhấn âm 1. [u] đứng sau [r] và trước nguyên âm [e] → đọc /uː/.',
              steps: ["/'kruː/", "/ˈkruː.ɪt/"],
            }}
          />

          {/* 3 Exceptions Box from Page 338 */}
          <section className="rounded-2xl border border-amber-200 bg-amber-50/40 p-5">
            <div className="flex items-center gap-2 text-xs font-semibold text-amber-900">
              <AlertTriangle className="h-4 w-4" />
              3 từ ngoại lệ đuôi [et] nhấn âm thứ 2 (Trang 338)
            </div>
            <div className="mt-3 grid gap-2.5 sm:grid-cols-3">
              {B100_EXCEPTIONS.map((ex) => (
                <button
                  key={ex.word}
                  type="button"
                  onClick={() => speakEnglish(ex.word, { accent })}
                  className="flex items-center justify-between rounded-xl border border-amber-200 bg-white p-3 text-left hover:border-amber-400"
                >
                  <div>
                    <div className="font-display text-base font-bold text-slate-900">{ex.word}</div>
                    <div className="font-mono text-xs font-semibold text-amber-800">{ex.ipa}</div>
                    <div className="mt-0.5 text-[11px] text-slate-600">{ex.note}</div>
                  </div>
                  <Volume2 className="h-4 w-4 shrink-0 text-slate-500" />
                </button>
              ))}
            </div>
          </section>

          <MindmapPanel321
            centerWord="BUDGET"
            ipa="/ˈbʌ.dʒɪt/"
            branches={B100_MINDMAP}
            accent={accent}
          />

          <InteractiveWordPracticeGrid321
            title="Bảng thực hành Trang 339 — 20 từ [u]+[et] & 20 từ [a]+[et]"
            subtitle="Tất cả đều nhấn âm 1! Chú ý bullet /ˈbʊ.lɪt/ đọc /ʊ/ và nugget /ˈnʌ.gɪt/ giữ nguyên /g/."
            words={B100_PRACTICE_WORDS}
            accent={accent}
            onDecodeWord={onDecodeWord}
            tableLabels={[
              { table: 1, label: 'Bảng ① · [u] + [et] (20 từ)' },
              { table: 2, label: 'Bảng ② · [a] + [et] (20 từ)' },
            ]}
          />
        </div>
      )}

      {/* =================================================================== */}
      {/* CHẶNG 8 · TRANG 340–341: BÀI 101 — compute · conclude + QUIZ        */}
      {/* =================================================================== */}
      {activeChapter === 'p340_341' && (
        <div className="space-y-6">
          <ContrastPairBox321
            accent={accent}
            onDecodeWord={onDecodeWord}
            left={{
              word: 'compute',
              ipa: '/kəmˈpjuːt/',
              stressPart: '[pu] → /ˈpjuːt/',
              soundLabel: '[u]+1 PA (trừ l, r)+[e] nhấn âm 2 · [u]→/juː/',
              tone: 'blue',
              reason: 'Từ 2 âm tiết có [u]+t+[e] ở cuối → nhấn âm 2. [u] sau [p] đọc /juː/; [o] đầu không nhấn đọc /ə/.',
              steps: ["/'pjuːt/", "/kəmˈpjuːt/"],
            }}
            right={{
              word: 'conclude',
              ipa: '/kənˈkluːd/',
              stressPart: '[clu] → /ˈkluːd/',
              soundLabel: '[u]+1 PA (trừ l, r)+[e] nhấn âm 2 · sau [l]→/uː/',
              tone: 'emerald',
              reason: 'Từ 2 âm tiết có [u]+d+[e] ở cuối → nhấn âm 2. Vì [u] đứng sau [l] nên đọc tròn /uː/.',
              steps: ["/'kluːd/", "/kənˈkluːd/"],
            }}
          />

          <MindmapPanel321
            centerWord="COMPUTE"
            ipa="/kəmˈpjuːt/"
            branches={B101_MINDMAP}
            accent={accent}
          />

          {/* [ule] Group + 12 Exceptions from Page 341 */}
          <div className="grid gap-4 lg:grid-cols-2">
            <section className="rounded-2xl border border-slate-200 bg-white p-5">
              <div className="border-b border-slate-200 pb-3">
                <div className="text-xs font-semibold text-blue-700">Nhóm đặc biệt · Trang 341</div>
                <h3 className="mt-0.5 font-display text-base font-bold text-slate-900">
                  8 từ kết thúc bằng [ule] → trọng âm ở âm THỨ NHẤT
                </h3>
              </div>
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {B101_ULE_WORDS.map((item) => (
                  <button
                    key={item.word}
                    type="button"
                    onClick={() => speakEnglish(item.word, { accent })}
                    className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50/70 px-3 py-2.5 text-left hover:border-blue-300 hover:bg-white"
                  >
                    <div>
                      <div className="text-sm font-bold text-slate-900">{item.word}</div>
                      <div className="font-mono text-xs font-semibold text-blue-700">{item.ipa}</div>
                      {item.note && <div className="text-[11px] text-slate-500">{item.note}</div>}
                    </div>
                    <Volume2 className="h-3.5 w-3.5 shrink-0 text-slate-500" />
                  </button>
                ))}
              </div>
            </section>

            <section className="rounded-2xl border border-amber-200 bg-amber-50/35 p-5">
              <div className="border-b border-amber-200/80 pb-3">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-amber-900">
                  <AlertTriangle className="h-3.5 w-3.5" />
                  12 từ ngoại lệ nhấn âm 1 cần nhớ · Trang 341
                </div>
                <h3 className="mt-0.5 font-display text-base font-bold text-slate-900">
                  Không nhấn âm 2 dù có [u]+1 PA+[e] ở cuối
                </h3>
              </div>
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {B101_EXCEPTIONS.map((item) => (
                  <button
                    key={item.word}
                    type="button"
                    onClick={() => speakEnglish(item.word, { accent })}
                    className="flex items-center justify-between rounded-xl border border-amber-200 bg-white px-3 py-2 text-left hover:border-amber-400"
                  >
                    <div>
                      <div className="text-sm font-bold text-slate-900">{item.word}</div>
                      <div className="font-mono text-xs font-semibold text-amber-800">{item.ipa}</div>
                      {item.note && <div className="text-[11px] text-slate-500">{item.note}</div>}
                    </div>
                    <Volume2 className="h-3.5 w-3.5 shrink-0 text-slate-500" />
                  </button>
                ))}
              </div>
            </section>
          </div>

          {/* 15-Second Cheat Sheet */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="border-b border-slate-200 pb-3">
              <div className="text-xs font-semibold text-emerald-700">Bảng bỏ túi 15 giây</div>
              <h3 className="mt-0.5 font-display text-base font-bold text-slate-900">
                Tổng kết trọn bộ Trang 321 – 341 (Phần VII · Nguyên âm [u] · Bài 94–101)
              </h3>
            </div>
            <div className="mt-4 grid gap-3 md:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <div className="text-xs font-semibold text-blue-700">Bản đồ trọng âm 7 dấu hiệu mới</div>
                <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-slate-700">
                  <li>• <strong>Cách 1 âm:</strong> [ate] (cultivate), [ty] (community), [ive] + 1 PA (fugitive).</li>
                  <li>• <strong>Ngay trước:</strong> [ia, ien, io, iu] (industrial, pronunciation), [ive]+2 PA (seductive), [sive].</li>
                  <li>• <strong>Nhấn âm 2:</strong> Tiền tố [re] (resuming), 2 âm tiết [u]+1 PA (trừ l, r)+[e] (compute, conclude).</li>
                  <li>• <strong>Nhấn âm 1:</strong> 2 âm tiết đuôi [et] (budget, cruet — trừ forget, regret, duet) & đuôi [ule] (module).</li>
                </ul>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <div className="text-xs font-semibold text-emerald-700">3 âm của [u] & các điểm ngoại lệ vàng</div>
                <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-slate-700">
                  <li>• <strong>3 âm [u]:</strong> [u]+≥2 PA → <strong>/ʌ/</strong> · sau [r, l, tr, ch, j] → <strong>/uː/</strong> · còn lại → <strong>/juː/</strong>.</li>
                  <li>• <strong>Ngoại lệ [c]:</strong> <em>pronunciation</em> có [c]+ia nhưng vẫn đọc <strong>/s/</strong>.</li>
                  <li>• <strong>Âm câm & gộp:</strong> <em>subtlety</em> (câm b), <em>budget</em> ([dge]→/dʒ/), <em>bullet</em> (/ˈbʊ.lɪt/).</li>
                  <li>• <strong>Ngoại lệ nhấn âm 1:</strong> <em>refuge, minute, lettuce, volume, tribute, costume, statute</em>…</li>
                </ul>
              </div>
            </div>
          </section>

          {/* 8-Question Rapid Review Quiz */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3">
              <div>
                <div className="text-xs font-semibold text-blue-700">Kiểm tra nhanh Trang 321 – 341</div>
                <h3 className="mt-0.5 font-display text-base font-bold text-slate-900">
                  8 câu phản xạ tổng kết (TH Bài 94 → Bài 101)
                </h3>
              </div>
              <div className="flex items-center gap-3 text-xs">
                <span className="font-mono font-bold text-slate-900 tabular-nums">
                  Điểm: {rapidScore}/{P321_341_RAPID_QUIZ.length}
                </span>
                {rapidAnswered > 0 && (
                  <button
                    type="button"
                    onClick={() => setRapidPicks({})}
                    className="inline-flex items-center gap-1 font-semibold text-slate-600 hover:text-slate-900 whitespace-nowrap"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Làm lại
                  </button>
                )}
              </div>
            </div>

            <div className="mt-4 grid gap-3 md:grid-cols-2">
              {P321_341_RAPID_QUIZ.map((q, idx) => {
                const picked = rapidPicks[q.word];
                const answered = picked !== undefined;
                const isCorrect = picked === q.correct;
                return (
                  <div
                    key={q.word}
                    className={`rounded-xl border p-4 ${
                      !answered
                        ? 'border-slate-200 bg-white'
                        : isCorrect
                        ? 'border-emerald-300 bg-emerald-50/40'
                        : 'border-rose-300 bg-rose-50/40'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-baseline gap-2">
                        <span className="font-mono text-xs font-semibold text-slate-400 tabular-nums">
                          {idx + 1}.
                        </span>
                        <span className="font-display text-base font-extrabold text-slate-900">
                          {q.word}
                        </span>
                        {answered && (
                          <span className="font-mono text-xs font-semibold text-blue-700">
                            {q.ipa}
                          </span>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => speakEnglish(q.word, { accent })}
                        className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-700 hover:text-blue-700"
                        aria-label={`Nghe ${q.word}`}
                      >
                        <Volume2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <p className="mt-1.5 text-xs text-slate-700">{q.prompt}</p>
                    <div className="mt-2.5 flex flex-col gap-1.5">
                      {q.options.map((opt) => {
                        const chosen = picked === opt;
                        const rightOpt = opt === q.correct;
                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => {
                              setRapidPicks((prev) => ({ ...prev, [q.word]: opt }));
                              speakEnglish(q.word, { accent });
                            }}
                            className={`rounded-lg border px-3 py-1.5 text-left text-xs font-semibold transition-colors ${
                              !answered
                                ? 'border-slate-200 bg-slate-50 text-slate-800 hover:border-blue-400 hover:bg-blue-50'
                                : rightOpt
                                ? 'border-emerald-600 bg-emerald-600 text-white'
                                : chosen
                                ? 'border-rose-600 bg-rose-600 text-white'
                                : 'border-slate-200 bg-white text-slate-400'
                            }`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                    {answered && (
                      <p className="mt-2.5 text-xs leading-relaxed text-slate-700">
                        <strong className={isCorrect ? 'text-emerald-700' : 'text-rose-700'}>
                          {isCorrect ? 'Chính xác! ' : 'Chưa đúng. '}
                        </strong>
                        {q.explanation}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      )}

      {/* Bottom Prev / Next Chapter Bar */}
      <div className="flex items-center justify-between border-t border-slate-200 pt-5">
        <button
          type="button"
          disabled={chapterIdx <= 0}
          onClick={() => chapterIdx > 0 && goChapter(CHAPTERS_321_341[chapterIdx - 1].id)}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Chặng trước
        </button>

        <span className="font-mono text-xs text-slate-500 tabular-nums">
          {currentChapter.pages} ({chapterIdx + 1}/8)
        </span>

        {chapterIdx < CHAPTERS_321_341.length - 1 ? (
          <button
            type="button"
            onClick={() => goChapter(CHAPTERS_321_341[chapterIdx + 1].id)}
            className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 whitespace-nowrap"
          >
            Chặng tiếp ({CHAPTERS_321_341[chapterIdx + 1].pages})
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        ) : (
          <button
            type="button"
            onClick={() =>
              onOpenPages342To362
                ? onOpenPages342To362()
                : onNavigate('curriculum', 'l-p7-1')
            }
            className="inline-flex items-center gap-2 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-800 whitespace-nowrap"
          >
            {onOpenPages342To362
              ? 'Sang tiếp Trang 342 – 362 (TH Bài 101 – Bài 108)'
              : 'Luyện tiếp trong Lộ trình 13 Phần'}
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        )}
      </div>
    </div>
  );
}
