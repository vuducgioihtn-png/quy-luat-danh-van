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
  B85_PRACTICE_WORDS,
  B86_MINDMAP,
  B86_PRACTICE_WORDS,
  B87_MINDMAP,
  B87_PRACTICE_WORDS,
  B88_CONSONANT_S_BRANCHES,
  B88_MINDMAP,
  B88_PRACTICE_WORDS,
  B89_MINDMAP,
  B89_PRACTICE_WORDS,
  B90_MINDMAP,
  B90_PRACTICE_WORDS,
  B91_MEMORY_CLUSTERS,
  B91_O_CARET_WORDS,
  B92_PRACTICE_WORDS,
  B93_CONSONANT_C_BRANCHES,
  B93_MINDMAP,
  B93_PRACTICE_WORDS,
  B94_ATE_BRANCHES,
  B94_MINDMAP,
  BranchRule295,
  MindmapBranch295,
  P295_320_RAPID_QUIZ,
  WordItem295,
} from '../data/pages295To320Data';
import { Accent, speakEnglish } from '../utils/speech';
import { AppTab } from './Navbar';

interface Pages295To320ViewProps {
  accent: Accent;
  completedChapters: string[];
  onToggleChapter: (chapterId: string) => void;
  onNavigate: (tab: AppTab, lessonId?: string) => void;
  onDecodeWord: (word: string) => void;
  onOpenPages321To341?: () => void;
}

type Chapter295Id =
  | 'p295'
  | 'p296_298'
  | 'p299_301'
  | 'p302_304'
  | 'p305_307'
  | 'p308_310'
  | 'p311_312'
  | 'p313_315'
  | 'p316_318'
  | 'p319_320';

const CHAPTERS_295_320: {
  id: Chapter295Id;
  pages: string;
  shortTitle: string;
  title: string;
  goal: string;
}[] = [
  {
    id: 'p295',
    pages: 'Trang 295',
    shortTitle: 'TH Bài 85: 24 từ [ent]',
    title: 'Thực hành Bài 85: Trọn bộ 24 từ đuôi [ent] (1 PA vs 2 PA)',
    goal: 'Phản xạ đếm phụ âm trước [ent] (abhorrent/insolvent vs competent/continent) và nhận diện 2 ca chú ý: coincident & phosphorescent.',
  },
  {
    id: 'p296_298',
    pages: 'Trang 296–298',
    shortTitle: 'Bài 86: responsive – explosive',
    title: 'Bài học 86: Đuôi [sive] (/sɪv/), phân biệt [e, o] + 1 PA vs 2 PA + [ive]',
    goal: 'Ghi nhớ [sive] kéo trọng âm ngay trước và luôn giữ /sɪv/; 1 PA → /iː, əʊ/ (adhesive, explosive) vs 2 PA → /e, ɒ/ (responsive).',
  },
  {
    id: 'p299_301',
    pages: 'Trang 299–301',
    shortTitle: 'Bài 87: hospital – colossal',
    title: 'Bài học 87: Đuôi [al] (1 PA/NA cách 1 âm vs 2 PA ngay trước, trừ [val])',
    goal: 'Làm chủ cặp hospital vs colossal, đọc nhẹ âm không nhấn [i]→/i/, [o]→/ə/, [al]→/əl/ và luyện 36 từ thực hành.',
  },
  {
    id: 'p302_304',
    pages: 'Trang 302–304',
    shortTitle: 'Bài 88: positive – addictive',
    title: 'Bài học 88: Đuôi [ive] (khác [sive]), Sơ đồ Phụ âm [s] & 40 từ',
    goal: 'Phân biệt [ive] (1 PA cách 1 âm: positive vs 2 PA ngay trước: addictive), ôn sơ đồ 4 nhánh [s] và 12 từ [ea] → /e/.',
  },
  {
    id: 'p305_307',
    pages: 'Trang 305–307',
    shortTitle: 'Bài 89: enfold – revolt',
    title: 'Bài học 89: Tiền tố [en, re] & Quy luật vàng [ol, old, olt, olk] → /əʊ/',
    goal: 'Nhấn âm 2 với [en, re], nhớ cụm [ol, old, olt, olk] đọc /əʊ/ (và [l] câm trong folk, yolk) qua trọn bộ 40 từ.',
  },
  {
    id: 'p308_310',
    pages: 'Trang 308–310',
    shortTitle: 'Bài 90: economic – economy',
    title: 'Bài học 90: Đuôi [ic] vs [my], Trọng âm phụ (,) & Bộ 3 bước soi [o]',
    goal: 'So sánh economic (/ˌe.kəˈnɒ.mɪk/) vs economy (/ɪˈkɒ.nə.mi/), nắm sơ đồ 3 câu hỏi chốt âm [o] và luyện 40 từ [ic/ical/my].',
  },
  {
    id: 'p311_312',
    pages: 'Trang 311–312',
    shortTitle: 'Bài 91: [o] đọc /ʌ/ (68 từ)',
    title: 'Chốt Phần VI · Bài học 91: Quy luật [ove] & 68 từ [o] đọc là /ʌ/',
    goal: 'Thuộc nhanh 20 từ quy luật [ove] và 48 từ thông dụng (mother, money, come, one, blood, flood…) qua 4 cụm mẹo nhớ siêu tốc.',
  },
  {
    id: 'p313_315',
    pages: 'Trang 313–315',
    shortTitle: 'Phần VII · Bài 92: cute – cut',
    title: 'Mở Khóa Phần VII · Nguyên Âm [u]: 3 cách đọc /juː/ · /uː/ · /ʌ/',
    goal: 'Phân biệt cute (/juː/), flute (/uː/ sau r, l, tr, ch, j) và cut (/ʌ/) qua phễu 3 bước và 40 từ 1 âm tiết.',
  },
  {
    id: 'p316_318',
    pages: 'Trang 316–318',
    shortTitle: 'Bài 93: accusing – abrupt',
    title: 'Bài học 93: Tiền tố [a] (2 & 3 âm tiết), Cụm [cc] → /k/ & 43 từ [u]',
    goal: 'Nhấn âm 2 cho [a]+… và [a]+NA+[ing], áp dụng 3 quy luật [u] vào từ đa âm tiết và sơ đồ 4 nhánh phụ âm [c].',
  },
  {
    id: 'p319_320',
    pages: 'Trang 319–320',
    shortTitle: 'Bài 94: cultivate – accumulate',
    title: 'Bài học 94: Đuôi [ate] (3 từ loại) & Tổng kết Trang 295 – 320',
    goal: 'Làm chủ cặp cultivate (/ʌ/) vs accumulate (/juː/), sơ đồ 3 nhánh hậu tố [ATE] và tự chấm 10 câu phản xạ tổng kết.',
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

function ContrastPairBox295({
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
              <div className="flex items-center gap-1.5 shrink-0">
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
                  title="Đọc chậm từng âm"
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

function MindmapPanel295({
  centerWord,
  ipa,
  branches,
  accent,
}: {
  centerWord: string;
  ipa: string;
  branches: MindmapBranch295[];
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

function BranchExplorer295({
  title,
  subtitle,
  branches,
  accent,
}: {
  title: string;
  subtitle: string;
  branches: BranchRule295[];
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
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
          <span>
            Điều kiện: <strong className="text-slate-900">{current.condition}</strong> → đọc{' '}
            <strong className="font-mono text-blue-700">{current.sound}</strong>
          </span>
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
        {current.note && (
          <p className="mt-3 text-xs text-amber-800">Lưu ý: {current.note}</p>
        )}
      </div>
    </section>
  );
}

interface DrillOption {
  value: string;
  label: string;
}

function InteractiveWordPracticeGrid295({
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
  words: WordItem295[];
  accent: Accent;
  onDecodeWord: (word: string) => void;
  tableLabels?: { table: 1 | 2 | 3; label: string }[];
  categoryFilters?: { value: string; label: string }[];
  drillConfig?: {
    promptLabel: string;
    options: DrillOption[];
    eligibleCategories?: string[];
  };
}) {
  const [tableFilter, setTableFilter] = useState<'all' | 1 | 2 | 3>('all');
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

      {/* Filters Row */}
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
                    tableFilter === t.table
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600'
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
                    catFilter === cf.value
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600'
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

      {/* Word Cards Grid */}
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
                  <div className="flex items-center gap-1 shrink-0">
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

                {/* IPA line */}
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
// MAIN COMPONENT
// =========================================================================

export default function Pages295To320View({
  accent,
  completedChapters,
  onToggleChapter,
  onNavigate,
  onDecodeWord,
  onOpenPages321To341,
}: Pages295To320ViewProps) {
  const [activeChapter, setActiveChapter] = useState<Chapter295Id>('p295');
  const [rapidPicks, setRapidPicks] = useState<Record<string, string>>({});

  const chapterIdx = CHAPTERS_295_320.findIndex((c) => c.id === activeChapter);
  const currentChapter = CHAPTERS_295_320[chapterIdx];
  const isDone = completedChapters.includes(activeChapter);

  const rapidScore = P295_320_RAPID_QUIZ.filter((q) => rapidPicks[q.word] === q.correct).length;
  const rapidAnswered = Object.keys(rapidPicks).length;

  const goChapter = (id: Chapter295Id) => {
    setActiveChapter(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="space-y-6">
      {/* 10-Chapter Navigation Strip (2 rows of 5 on desktop) */}
      <nav
        aria-label="Chọn chặng Trang 295 đến 320"
        className="grid grid-cols-2 gap-2 sm:grid-cols-5"
      >
        {CHAPTERS_295_320.map((ch, idx) => {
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

      {/* Active Chapter Header Banner */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 sm:flex-row sm:items-center">
        <div>
          <div className="text-xs font-semibold text-blue-700">
            {currentChapter.pages} · Chặng {chapterIdx + 1}/10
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
      {/* CHẶNG 1 · TRANG 295: THỰC HÀNH BÀI 85 (24 từ đuôi [ent])            */}
      {/* =================================================================== */}
      {activeChapter === 'p295' && (
        <div className="space-y-6">
          <section className="rounded-2xl border border-slate-200 bg-white p-5">
            <h3 className="font-display text-base font-bold text-slate-900">
              Ôn nhanh 2 bước giải mã đuôi [ent] trước khi thực hành
            </h3>
            <div className="mt-3 grid gap-3 md:grid-cols-3">
              <div className="rounded-xl border border-blue-200 bg-blue-50/50 p-4">
                <div className="text-xs font-semibold text-blue-700">Nhánh 1 · 1 PA hoặc NA + [ent]</div>
                <div className="mt-1 text-sm font-bold text-slate-900">
                  Trọng âm (') cách [ent] 1 âm tiết
                </div>
                <p className="mt-1 text-xs text-slate-600">
                  Ví dụ: <strong className="text-slate-900">competent</strong> /ˈkɒm.pɪ.tənt/,{' '}
                  <strong className="text-slate-900">confluent</strong> /ˈkɒn.flʊ.ənt/.
                </p>
              </div>
              <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-4">
                <div className="text-xs font-semibold text-amber-800">Nhánh 2 · 2 PA + [ent]</div>
                <div className="mt-1 text-sm font-bold text-slate-900">
                  Trọng âm (') rơi ngay trước [ent]
                </div>
                <p className="mt-1 text-xs text-slate-600">
                  Ví dụ: <strong className="text-slate-900">abhorrent</strong> /əbˈhɒ.rənt/,{' '}
                  <strong className="text-slate-900">insolvent</strong> /ɪnˈsɒl.vənt/.
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <div className="text-xs font-semibold text-slate-700">2 ca cần chú ý Trang 295</div>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  <strong className="text-slate-900">coincident</strong> /kəʊˈɪn.sɪ.dənt/ (tách [o.i], nhấn [in]) và{' '}
                  <strong className="text-slate-900">phosphorescent</strong> /ˌfɒs.fəˈre.sənt/ (2 PA [sc] → nhấn [re], phụ ở [,fɒs]).
                </p>
              </div>
            </div>
          </section>

          <InteractiveWordPracticeGrid295
            title="Bảng thực hành Trang 295 — Trọn bộ 24 từ đuôi [ent]"
            subtitle="Nhấn loa để nghe chuẩn hoặc bật Luyện phản xạ để tự phân loại trọng âm cách 1 âm vs ngay trước [ent]."
            words={B85_PRACTICE_WORDS}
            accent={accent}
            onDecodeWord={onDecodeWord}
            tableLabels={[
              { table: 1, label: 'Bảng ① (15 từ)' },
              { table: 2, label: 'Bảng ② (9 từ)' },
            ]}
            categoryFilters={[
              { value: 'one-c', label: '1 PA/NA → cách 1 âm' },
              { value: 'two-c', label: '2 PA → ngay trước' },
            ]}
            drillConfig={{
              promptLabel: 'Nhìn chữ cái ngay trước [ent]: chọn "Cách 1 âm" (1 PA/NA) hay "Ngay trước" (2 PA)!',
              options: [
                { value: 'one-c', label: 'Cách 1 âm' },
                { value: 'two-c', label: 'Ngay trước' },
              ],
            }}
          />
        </div>
      )}

      {/* =================================================================== */}
      {/* CHẶNG 2 · TRANG 296–298: BÀI 86 — responsive · explosive ([sive])   */}
      {/* =================================================================== */}
      {activeChapter === 'p296_298' && (
        <div className="space-y-6">
          <ContrastPairBox295
            accent={accent}
            onDecodeWord={onDecodeWord}
            left={{
              word: 'responsive',
              ipa: '/rɪˈspɒn.sɪv/',
              stressPart: '[spon] → /ˈspɒn/',
              soundLabel: '[o] + 2 PA [ns] + [ive] → [o] đọc /ɒ/',
              tone: 'amber',
              reason: 'Đuôi [sive] kéo trọng âm ngay trước vào [spon]. Có 2 phụ âm [ns] trước [ive] nên [o] đọc ngắn /ɒ/.',
              steps: ["/'spɒn/", "/'spɒn.sɪv/", "/rɪˈspɒn.sɪv/"],
            }}
            right={{
              word: 'explosive',
              ipa: '/ɪkˈspləʊ.sɪv/',
              stressPart: '[plo] → /ˈpləʊ/',
              soundLabel: '[o] + 1 PA [s] + [ive] → [o] đọc /əʊ/',
              tone: 'blue',
              reason: 'Đuôi [sive] kéo trọng âm ngay trước vào [plo]. Chỉ có 1 phụ âm [s] trước [ive] nên [o] đọc dài /əʊ/.',
              steps: ["/'pləʊ/", "/'pləʊ.sɪv/", "/ɪkˈspləʊ.sɪv/"],
            }}
          />

          <section className="rounded-2xl border border-slate-200 bg-white p-5">
            <h3 className="font-display text-base font-bold text-slate-900">
              3 quy luật cốt lõi của Bài 86 (Trang 296–297)
            </h3>
            <div className="mt-3 grid gap-3 md:grid-cols-3">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <div className="text-xs font-semibold text-blue-700">1. Trọng âm dấu hiệu [sive]</div>
                <p className="mt-1 text-sm text-slate-700">
                  Từ tận cùng là <strong className="text-slate-900">[sive]</strong> → trọng âm (') luôn rơi{' '}
                  <strong className="text-slate-900">ngay trước [sive]</strong>. Phân biệt rõ với [ive] ở Bài 88!
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <div className="text-xs font-semibold text-blue-700">2. Đọc nguyên âm [e, o]</div>
                <p className="mt-1 text-sm text-slate-700">
                  Nếu <strong className="text-slate-900">[e, o] + 1 PA (trừ R) + [ive]</strong> → [e] đọc{' '}
                  <strong className="font-mono text-blue-700">/iː/</strong> (adhesive, cohesive), [o] đọc{' '}
                  <strong className="font-mono text-blue-700">/əʊ/</strong> (explosive, corrosive). Còn lại → /e/ và /ɒ/.
                </p>
              </div>
              <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-4">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-amber-800">
                  <AlertTriangle className="h-3.5 w-3.5" />
                  3. Ngoại lệ vàng của [sive]
                </div>
                <p className="mt-1 text-sm text-slate-700">
                  Dù [s] nằm giữa 2 nguyên âm (như trong <em>explosive, cohesive</em>) nhưng hậu tố{' '}
                  <strong className="text-slate-900">[sive] luôn giữ nguyên /sɪv/</strong>, không đổi thành /z/!
                </p>
              </div>
            </div>
          </section>

          <MindmapPanel295
            centerWord="EXPLOSIVE"
            ipa="/ɪkˈspləʊ.sɪv/"
            branches={B86_MINDMAP}
            accent={accent}
          />

          <InteractiveWordPracticeGrid295
            title="Bảng thực hành Trang 298 — 36 từ đuôi [sive]"
            subtitle="Tìm nhanh 6 từ đặc biệt có 1 phụ âm trước [ive] (đọc /iː/ hoặc /əʊ/) và 30 từ còn lại đọc /e/ hoặc /ɒ/."
            words={B86_PRACTICE_WORDS}
            accent={accent}
            onDecodeWord={onDecodeWord}
            tableLabels={[
              { table: 1, label: 'Bảng ① (27 từ)' },
              { table: 2, label: 'Bảng ② (9 từ)' },
            ]}
            categoryFilters={[
              { value: 'long', label: '1 PA → /iː, əʊ/ (6 từ)' },
              { value: 'short', label: '2 PA → /e, ɒ/ (30 từ)' },
            ]}
            drillConfig={{
              promptLabel: 'Đếm phụ âm trước [ive] để chọn nhanh: 1 PA (/iː, əʊ/) hay 2 PA (/e, ɒ/)!',
              options: [
                { value: 'long', label: '1 PA (/iː, əʊ/)' },
                { value: 'short', label: '2 PA (/e, ɒ/)' },
              ],
            }}
          />
        </div>
      )}

      {/* =================================================================== */}
      {/* CHẶNG 3 · TRANG 299–301: BÀI 87 — hospital · colossal ([al])        */}
      {/* =================================================================== */}
      {activeChapter === 'p299_301' && (
        <div className="space-y-6">
          <ContrastPairBox295
            accent={accent}
            onDecodeWord={onDecodeWord}
            left={{
              word: 'hospital',
              ipa: '/ˈhɒ.spɪ.təl/',
              stressPart: '[ho] → /ˈhɒ/',
              soundLabel: 'Trước [al] có 1 PA [t] → cách [al] 1 âm',
              tone: 'blue',
              reason: 'Trước [al] chỉ có 1 phụ âm [t] → trọng âm lùi về [ho], đọc /ɒ/. Âm [pi] không nhấn đọc /pi/ thêm dấu huyền.',
              steps: ["/'hɒ/", "/'hɒ.spi/", "/ˈhɒ.spɪ.təl/"],
            }}
            right={{
              word: 'colossal',
              ipa: '/kəˈlɒ.səl/',
              stressPart: '[lo] → /ˈlɒ/',
              soundLabel: 'Trước [al] có 2 PA [ss] → ngay trước [al]',
              tone: 'amber',
              reason: 'Trước [al] có 2 phụ âm [ss] → trọng âm rơi ngay trước [al] ở [lo] /ˈlɒ/. Âm [co] đầu không nhấn → /kə/.',
              steps: ["/'lɒ/", "/'lɒ.səl/", "/kəˈlɒ.səl/"],
            }}
          />

          <section className="rounded-2xl border border-slate-200 bg-white p-5">
            <h3 className="font-display text-base font-bold text-slate-900">
              Quy luật dấu hiệu [al] & âm không nhấn (Trang 299–300)
            </h3>
            <div className="mt-3 grid gap-3 md:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <div className="text-xs font-semibold text-blue-700">1. Đếm chữ ngay trước [al]</div>
                <ul className="mt-2 space-y-1.5 text-sm text-slate-700">
                  <li>
                    • <strong className="text-slate-900">1 phụ âm hoặc 1 nguyên âm</strong> trước [al] → trọng âm ('){' '}
                    <strong className="text-blue-700">cách [al] 1 âm tiết</strong> (hospital, annual, gradual).
                  </li>
                  <li>
                    • <strong className="text-slate-900">2 phụ âm trở lên</strong> trước [al] → trọng âm ('){' '}
                    <strong className="text-amber-800">ngay trước [al]</strong> (colossal, abyssal, sentimental).
                  </li>
                  <li className="text-xs text-slate-500">
                    Lưu ý ngoại lệ: Trừ các từ có <strong className="text-slate-800">[val]</strong> ở cuối (như arrival, survival).
                  </li>
                </ul>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <div className="text-xs font-semibold text-blue-700">2. Âm không nhấn đọc siêu nhẹ</div>
                <ul className="mt-2 space-y-1.5 text-sm text-slate-700">
                  <li>• [i] không nhấn trọng âm → đọc <strong className="font-mono">/i/</strong> (thêm dấu huyền).</li>
                  <li>• [o] không nhấn trọng âm → đọc <strong className="font-mono">/ə/</strong>.</li>
                  <li>• [al] không nhấn trọng âm → đọc <strong className="font-mono">/əl/</strong> (hoặc /l/).</li>
                </ul>
              </div>
            </div>
          </section>

          <MindmapPanel295
            centerWord="HOSPITAL"
            ipa="/ˈhɒ.spɪ.təl/"
            branches={B87_MINDMAP}
            accent={accent}
          />

          <InteractiveWordPracticeGrid295
            title="Bảng thực hành Trang 301 — 36 từ đuôi [al]"
            subtitle="Thực hành cả từ 3–5 âm tiết có trọng âm phụ (,æ.bəˈrɪ.dʒə.nl, ,hɒ.rɪˈzɒn.tl) và bật Luyện phản xạ để đếm phụ âm siêu nhanh."
            words={B87_PRACTICE_WORDS}
            accent={accent}
            onDecodeWord={onDecodeWord}
            tableLabels={[
              { table: 1, label: 'Bảng ① (24 từ)' },
              { table: 2, label: 'Bảng ② (12 từ)' },
            ]}
            categoryFilters={[
              { value: 'one-c', label: '1 PA/NA → cách 1 âm (27 từ)' },
              { value: 'two-c', label: '2 PA → ngay trước (9 từ)' },
            ]}
            drillConfig={{
              promptLabel: 'Nhìn phần ngay trước [al]: 1 PA/NA (cách 1 âm) hay ≥2 PA (ngay trước [al])?',
              options: [
                { value: 'one-c', label: 'Cách 1 âm' },
                { value: 'two-c', label: 'Ngay trước' },
              ],
            }}
          />
        </div>
      )}

      {/* =================================================================== */}
      {/* CHẶNG 4 · TRANG 302–304: BÀI 88 — positive · addictive ([ive], [s]) */}
      {/* =================================================================== */}
      {activeChapter === 'p302_304' && (
        <div className="space-y-6">
          <ContrastPairBox295
            accent={accent}
            onDecodeWord={onDecodeWord}
            left={{
              word: 'positive',
              ipa: '/ˈpɒ.zɪ.tɪv/',
              stressPart: '[po] → /ˈpɒ/',
              soundLabel: 'Trước [ive] có 1 PA [t] → cách [ive] 1 âm',
              tone: 'blue',
              reason: '1 phụ âm [t] trước [ive] → nhấn cách 1 âm ở [po] /ɒ/. Chữ [s] giữa 2 nguyên âm o–i → đọc /z/ (/zi/ dấu huyền).',
              steps: ["/'pɒ/", "/'pɒ.zi/", "/ˈpɒ.zɪ.tɪv/"],
            }}
            right={{
              word: 'addictive',
              ipa: '/əˈdɪk.tɪv/',
              stressPart: '[dic] → /ˈdɪk/',
              soundLabel: 'Trước [ive] có 2 PA [ct] → ngay trước [ive]',
              tone: 'amber',
              reason: '2 phụ âm [ct] trước [ive] → nhấn ngay trước [ive] ở [dic] /dɪk/. Chữ [a] đầu không nhấn đọc /ə/.',
              steps: ["/'dɪk/", "/'dɪk.tɪv/", "/əˈdɪk.tɪv/"],
            }}
          />

          <section className="rounded-2xl border border-amber-200 bg-amber-50/40 p-4 text-sm text-slate-800">
            <strong className="text-amber-900">Điểm dễ nhầm cần phân biệt ngay: </strong>
            Bài 86 có đuôi <strong className="font-mono">[sive]</strong> (luôn nhấn <strong>ngay trước</strong>, kể cả 1 PA như <em>exˈplosive</em>) — còn Bài 88 là đuôi{' '}
            <strong className="font-mono">[ive]</strong> bình thường (phải đếm: <strong>1 PA cách 1 âm</strong> như <em>ˈpositive</em> vs <strong>2 PA ngay trước</strong> như <em>adˈdictive</em>).
          </section>

          <BranchExplorer295
            title="Sơ đồ 4 cách đọc Phụ âm [s] (Trang 303)"
            subtitle="Bấm vào từng nhánh để so sánh điều kiện và nghe ví dụ đọc thực tế."
            branches={B88_CONSONANT_S_BRANCHES}
            accent={accent}
          />

          <MindmapPanel295
            centerWord="POSITIVE"
            ipa="/ˈpɒ.zɪ.tɪv/"
            branches={B88_MINDMAP}
            accent={accent}
          />

          <InteractiveWordPracticeGrid295
            title="Bảng thực hành Trang 304 — 28 từ [ive] & 12 từ ôn [ea] → /e/"
            subtitle="Bảng ① luyện đếm 1 PA vs 2 PA trước [ive]; Bảng ② ôn nhanh 12 từ quen thuộc có [ea] đọc ngắn /e/."
            words={B88_PRACTICE_WORDS}
            accent={accent}
            onDecodeWord={onDecodeWord}
            tableLabels={[
              { table: 1, label: 'Bảng ① · [ive] (28 từ)' },
              { table: 2, label: 'Bảng ② · Ôn [ea]→/e/ (12 từ)' },
            ]}
            categoryFilters={[
              { value: 'one-c', label: '1 PA → cách 1 âm (17 từ)' },
              { value: 'two-c', label: '2 PA → ngay trước (11 từ)' },
              { value: 'ea-e', label: 'Ôn [ea] → /e/ (12 từ)' },
            ]}
            drillConfig={{
              promptLabel: 'Luyện phản xạ Bảng ① [ive]: 1 PA (cách 1 âm) hay ≥2 PA (ngay trước [ive])?',
              eligibleCategories: ['one-c', 'two-c'],
              options: [
                { value: 'one-c', label: 'Cách 1 âm' },
                { value: 'two-c', label: 'Ngay trước' },
              ],
            }}
          />
        </div>
      )}

      {/* =================================================================== */}
      {/* CHẶNG 5 · TRANG 305–307: BÀI 89 — enfold · revolt ([ol, old, olt])  */}
      {/* =================================================================== */}
      {activeChapter === 'p305_307' && (
        <div className="space-y-6">
          <ContrastPairBox295
            accent={accent}
            onDecodeWord={onDecodeWord}
            left={{
              word: 'enfold',
              ipa: '/ɪnˈfəʊld/',
              stressPart: '[fold] → /ˈfəʊld/',
              soundLabel: 'Tiền tố [en] (nhấn âm 2) · [old] → /əʊ/',
              tone: 'blue',
              reason: 'Từ 2 âm tiết có [en] ở đầu → nhấn âm 2 ở [fold]. Cụm [old] đọc [o] thành /əʊ/, tiền tố [en] đọc /ɪn/ dấu huyền.',
              steps: ["[fold]", "/'fəʊld/", "/ɪnˈfəʊld/"],
            }}
            right={{
              word: 'revolt',
              ipa: '/rɪˈvəʊlt/',
              stressPart: '[volt] → /ˈvəʊlt/',
              soundLabel: 'Tiền tố [re] (nhấn âm 2) · [olt] → /əʊ/',
              tone: 'emerald',
              reason: 'Từ 2 âm tiết có [re] ở đầu → nhấn âm 2 ở [volt]. Cụm [olt] đọc [o] thành /əʊ/, tiền tố [re] đọc /rɪ/ dấu huyền.',
              steps: ["[volt]", "/'vəʊlt/", "/rɪˈvəʊlt/"],
            }}
          />

          <section className="rounded-2xl border border-slate-200 bg-white p-5">
            <h3 className="font-display text-base font-bold text-slate-900">
              Bộ tứ cụm chữ vàng khiến [o] đọc thành /əʊ/ (Trang 305–306)
            </h3>
            <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { pat: '[ol / oll]', ex: 'toll · scroll · enroll · extol', note: 'Đọc /əʊl/ (nhớ không đọc /ɒl/)' },
                { pat: '[old]', ex: 'bold · cold · gold · enfold', note: 'Đọc /əʊld/ — gặp cực nhiều!' },
                { pat: '[olt]', ex: 'bolt · colt · jolt · revolt', note: 'Đọc /əʊlt/' },
                { pat: '[olk]', ex: 'folk /fəʊk/ · yolk /jəʊk/', note: 'Đọc /əʊk/ — phụ âm [l] CÂM!' },
              ].map((item) => (
                <div key={item.pat} className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                  <div className="font-mono text-base font-extrabold text-blue-700">{item.pat}</div>
                  <div className="mt-1 text-xs font-semibold text-slate-900">{item.ex}</div>
                  <div className="mt-1 text-xs text-slate-600">{item.note}</div>
                </div>
              ))}
            </div>
          </section>

          <MindmapPanel295
            centerWord="ENFOLD"
            ipa="/ɪnˈfəʊld/"
            branches={B89_MINDMAP}
            accent={accent}
          />

          <InteractiveWordPracticeGrid295
            title="Bảng thực hành Trang 307 — Trọn bộ 40 từ [ol, old, olt, olk] → /əʊ/"
            subtitle="Bảng ① gồm 20 từ 1 âm tiết; Bảng ② gồm 20 từ đa âm tiết (lưu ý folk, yolk câm [l] và soldier đọc /dʒ/)."
            words={B89_PRACTICE_WORDS}
            accent={accent}
            onDecodeWord={onDecodeWord}
            tableLabels={[
              { table: 1, label: 'Bảng ① · 1 âm tiết (20 từ)' },
              { table: 2, label: 'Bảng ② · Đa âm tiết (20 từ)' },
            ]}
            categoryFilters={[
              { value: 'old', label: '[old]' },
              { value: 'ol', label: '[ol / oll]' },
              { value: 'olt', label: '[olt]' },
              { value: 'olk', label: '[olk] (l câm)' },
            ]}
          />
        </div>
      )}

      {/* =================================================================== */}
      {/* CHẶNG 6 · TRANG 308–310: BÀI 90 — economic · economy ([ic] vs [my]) */}
      {/* =================================================================== */}
      {activeChapter === 'p308_310' && (
        <div className="space-y-6">
          <ContrastPairBox295
            accent={accent}
            onDecodeWord={onDecodeWord}
            left={{
              word: 'economic',
              ipa: '/ˌe.kəˈnɒ.mɪk/',
              stressPart: "Chính [no] (') · Phụ [e] (,)",
              soundLabel: 'Đuôi [ic] → trọng âm ngay trước [ic]',
              tone: 'blue',
              reason: 'Đuôi [ic] đặt trọng âm chính vào [no] /ˈnɒ/, trọng âm phụ (,) lùi cách 1 âm về [e] /ˌe/ (hoặc /ˌiː/).',
              steps: ["/'nɒ.mɪk/", "/ˌe.kə/", "/ˌe.kəˈnɒ.mɪk/"],
            }}
            right={{
              word: 'economy',
              ipa: '/ɪˈkɒ.nə.mi/',
              stressPart: "Chính [co] (')",
              soundLabel: 'Đuôi [my] → trọng âm cách [my] 1 âm',
              tone: 'emerald',
              reason: 'Đuôi [my] kéo trọng âm cách 1 âm tiết về [co] /ˈkɒ/. Âm [e] đầu không nhấn đọc nhẹ /ɪ/ (hoặc /i/).',
              steps: ["/'kɒ/", "/'kɒ.nə.mi/", "/ɪˈkɒ.nə.mi/"],
            }}
          />

          {/* 3-Question Decision Funnel for vowel [o] */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5">
            <h3 className="font-display text-base font-bold text-slate-900">
              Bộ 3 bước hỏi thần tốc để chốt cách đọc nguyên âm [o] (Trang 308)
            </h3>
            <div className="mt-3 grid gap-3 md:grid-cols-3">
              <div className="rounded-xl border border-blue-200 bg-blue-50/50 p-4">
                <div className="text-xs font-semibold text-blue-700">Câu hỏi 1</div>
                <div className="mt-1 text-sm font-bold text-slate-900">
                  [o] có thuộc quy luật đọc /əʊ/ không?
                </div>
                <p className="mt-1 text-xs text-slate-600">
                  ([o]+1 PA+e, [oa], [o]+1 PA+[ia,io,iu,ive], [ol/old/olt/olk]…) → Có thì đọc <strong className="font-mono">/əʊ/</strong>.
                </p>
              </div>
              <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-4">
                <div className="text-xs font-semibold text-amber-800">Câu hỏi 2</div>
                <div className="mt-1 text-sm font-bold text-slate-900">
                  [o] có thuộc danh sách đọc /ʌ/ không?
                </div>
                <p className="mt-1 text-xs text-slate-600">
                  (Cụm [ove] và 48 từ thông dụng ở Bài 91 ngay chặng sau) → Có thì đọc <strong className="font-mono">/ʌ/</strong>.
                </p>
              </div>
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4">
                <div className="text-xs font-semibold text-emerald-800">Câu hỏi 3 · Chốt đáp án</div>
                <div className="mt-1 text-sm font-bold text-slate-900">
                  Không thuộc (1) và (2) → đọc /ɒ/!
                </div>
                <p className="mt-1 text-xs text-slate-600">
                  Cả <em>economic</em> và <em>economy</em> đều không thuộc (1), (2) nên [o] đọc dứt khoát <strong className="font-mono">/ɒ/</strong>.
                </p>
              </div>
            </div>
          </section>

          <MindmapPanel295
            centerWord="ECONOMIC"
            ipa="/ˌe.kəˈnɒ.mɪk/"
            branches={B90_MINDMAP}
            accent={accent}
          />

          <InteractiveWordPracticeGrid295
            title="Bảng thực hành Trang 310 — 40 từ đuôi [ic, ical, my, gy]"
            subtitle="Phản xạ ngay vị trí trọng âm: [ic/ical] nhấn ngay trước [ic] · [my/gy] nhấn cách đuôi 1 âm."
            words={B90_PRACTICE_WORDS}
            accent={accent}
            onDecodeWord={onDecodeWord}
            tableLabels={[
              { table: 1, label: 'Bảng ① (20 từ)' },
              { table: 2, label: 'Bảng ② (20 từ)' },
            ]}
            categoryFilters={[
              { value: 'ic', label: '[ic / ical] → ngay trước (31 từ)' },
              { value: 'my', label: '[my / gy] → cách 1 âm (9 từ)' },
            ]}
            drillConfig={{
              promptLabel: 'Chọn quy luật trọng âm đúng cho từng từ: Ngay trước [ic] hay Cách [my/gy] 1 âm?',
              options: [
                { value: 'ic', label: 'Ngay trước [ic]' },
                { value: 'my', label: 'Cách [my/gy] 1 âm' },
              ],
            }}
          />
        </div>
      )}

      {/* =================================================================== */}
      {/* CHẶNG 7 · TRANG 311–312: BÀI 91 — [o] đọc là /ʌ/ (68 từ)           */}
      {/* =================================================================== */}
      {activeChapter === 'p311_312' && (
        <div className="space-y-6">
          <section className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="border-b border-slate-200 pb-3">
              <div className="text-xs font-semibold text-emerald-700">Chốt trọn vẹn Phần VI · Nguyên âm [o]</div>
              <h3 className="mt-0.5 font-display text-base font-bold text-slate-900">
                Mẹo nhớ siêu tốc 68 từ có [o] đọc thành /ʌ/ trong 2 phút
              </h3>
              <p className="mt-1 text-xs text-slate-600">
                Chỉ cần nhớ <strong>1 quy luật vàng [ove]</strong> (ăn ngay 20 từ) + <strong>3 cụm từ vựng quen thuộc hằng ngày</strong> bên dưới. Bấm vào bất kỳ từ nào để nghe!
              </p>
            </div>

            <div className="mt-4 grid gap-3 md:grid-cols-2">
              {B91_MEMORY_CLUSTERS.map((cluster) => (
                <div
                  key={cluster.title}
                  className="rounded-xl border border-slate-200 bg-slate-50/70 p-4"
                >
                  <div className="text-sm font-bold text-slate-900">{cluster.title}</div>
                  <p className="mt-0.5 text-xs text-slate-600">{cluster.tip}</p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {cluster.words.map((w) => (
                      <button
                        key={w}
                        type="button"
                        onClick={() => speakEnglish(w, { accent })}
                        className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-800 hover:border-blue-400 hover:text-blue-700"
                      >
                        <Volume2 className="h-3 w-3 text-slate-400" />
                        {w}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <InteractiveWordPracticeGrid295
            title="Trọn bộ 68 từ Bài 91 (Trang 311–312) — [o] đọc là /ʌ/"
            subtitle="Đầy đủ 3 bảng từ trong sách. Bật Ẩn IPA để tự đọc to rồi bấm loa kiểm tra ngay."
            words={B91_O_CARET_WORDS}
            accent={accent}
            onDecodeWord={onDecodeWord}
            tableLabels={[
              { table: 1, label: 'Bảng ① · [ove] (20 từ)' },
              { table: 2, label: 'Bảng ② (24 từ)' },
              { table: 3, label: 'Bảng ③ (24 từ)' },
            ]}
          />
        </div>
      )}

      {/* =================================================================== */}
      {/* CHẶNG 8 · TRANG 313–315: PHẦN VII · BÀI 92 — cute · cut ([u])       */}
      {/* =================================================================== */}
      {activeChapter === 'p313_315' && (
        <div className="space-y-6">
          {/* Phần VII Opener Banner */}
          <section className="rounded-2xl border border-blue-200 bg-blue-50/50 p-5">
            <div className="text-xs font-semibold text-blue-700">Mở khóa chương mới · Trang 313</div>
            <h3 className="mt-1 font-display text-xl font-extrabold text-slate-900">
              PHẦN VII — Quy Luật Nhận Dạng Cách Đọc Nguyên Âm [u]
            </h3>
            <p className="mt-1 text-sm text-slate-700">
              Khi được nhấn trọng âm, nguyên âm <strong className="font-mono text-blue-800">[u]</strong> chỉ xoay quanh{' '}
              <strong>3 cách đọc cốt lõi</strong>: <strong className="font-mono">/juː/</strong>,{' '}
              <strong className="font-mono">/uː/</strong> và <strong className="font-mono">/ʌ/</strong>.
            </p>

            <div className="mt-4 grid gap-3 md:grid-cols-3">
              <div className="rounded-xl border border-blue-200 bg-white p-4">
                <div className="text-xs font-semibold text-blue-700">Trường hợp 1 · /juː/</div>
                <div className="mt-1 font-mono text-lg font-extrabold text-slate-900">
                  [u] + 1 PA (trừ R) + [e]
                </div>
                <p className="mt-1 text-xs text-slate-600">
                  Đọc có âm lướt /j/ ở đầu: <strong>cute</strong> /kjuːt/, <strong>cube</strong> /kjuːb/,{' '}
                  <strong>tune</strong> /tjuːn/, <strong>huge</strong> /hjuːdʒ/.
                </p>
              </div>
              <div className="rounded-xl border border-emerald-200 bg-white p-4">
                <div className="text-xs font-semibold text-emerald-700">Trường hợp 2 · /uː/</div>
                <div className="mt-1 font-mono text-lg font-extrabold text-slate-900">
                  Sau [r, l, tr, ch, j]
                </div>
                <p className="mt-1 text-xs text-slate-600">
                  Mẹo nhớ: Sau 5 phụ âm uốn lưỡi <strong>r, l, tr, ch, j</strong> thì <strong>bỏ /j/</strong>, đọc tròn{' '}
                  /uː/: <strong>rude, rule, flute, chute, jute</strong>.
                </p>
              </div>
              <div className="rounded-xl border border-amber-200 bg-white p-4">
                <div className="text-xs font-semibold text-amber-800">Trường hợp 3 · /ʌ/</div>
                <div className="mt-1 font-mono text-lg font-extrabold text-slate-900">
                  Trường hợp còn lại
                </div>
                <p className="mt-1 text-xs text-slate-600">
                  Không có [e] cuối hoặc có 2 phụ âm chắn sau [u] → đọc ngắn /ʌ/: <strong>cut, club, budge, blunt, blush</strong>.
                </p>
              </div>
            </div>
          </section>

          <ContrastPairBox295
            accent={accent}
            onDecodeWord={onDecodeWord}
            left={{
              word: 'cute',
              ipa: '/kjuːt/',
              stressPart: '[u] → /juː/',
              soundLabel: 'TH (1) · [u] + 1 PA [t] + [e] → /juː/',
              tone: 'blue',
              reason: 'Phụ âm trước [u] là [c] (đọc /k/, không thuộc nhóm r, l, tr, ch, j) và có [u]+1 PA+[e] → đọc /kjuːt/.',
              steps: ['[u]+t+e → /juː/', '[c] → /k/', '/kjuːt/'],
            }}
            right={{
              word: 'cut',
              ipa: '/kʌt/',
              stressPart: '[u] → /ʌ/',
              soundLabel: 'TH (3) · Trường hợp còn lại → /ʌ/',
              tone: 'amber',
              reason: 'Không có [e] câm ở cuối nên rơi vào trường hợp (3) → [u] đọc ngắn gọn /ʌ/ (/kʌt/).',
              steps: ['[u]+t → /ʌ/', '[c] → /k/', '/kʌt/'],
            }}
          />

          <InteractiveWordPracticeGrid295
            title="Bảng thực hành Trang 315 — 40 từ 1 âm tiết luyện 3 âm [u]"
            subtitle="Bật Luyện phản xạ để tự chọn nhanh /juː/, /uː/ hay /ʌ/ cho cả 40 từ trong sách!"
            words={B92_PRACTICE_WORDS}
            accent={accent}
            onDecodeWord={onDecodeWord}
            tableLabels={[
              { table: 1, label: 'Bảng ① (20 từ)' },
              { table: 2, label: 'Bảng ② (20 từ)' },
            ]}
            categoryFilters={[
              { value: 'uu', label: '/uː/ (17 từ)' },
              { value: 'juu', label: '/juː/ (15 từ)' },
              { value: 'caret', label: '/ʌ/ (8 từ)' },
            ]}
            drillConfig={{
              promptLabel: 'Nhìn chữ trước và sau [u]: chọn đúng âm /juː/, /uː/ (sau r, l, tr, ch, j) hay /ʌ/!',
              options: [
                { value: 'juu', label: '/juː/' },
                { value: 'uu', label: '/uː/' },
                { value: 'caret', label: '/ʌ/' },
              ],
            }}
          />
        </div>
      )}

      {/* =================================================================== */}
      {/* CHẶNG 9 · TRANG 316–318: BÀI 93 — accusing · abrupt ([a], [cc], [u])*/}
      {/* =================================================================== */}
      {activeChapter === 'p316_318' && (
        <div className="space-y-6">
          <ContrastPairBox295
            accent={accent}
            onDecodeWord={onDecodeWord}
            left={{
              word: 'accusing',
              ipa: '/əˈkjuː.zɪŋ/',
              stressPart: '[cu] → /ˈkjuː/',
              soundLabel: '[a]+NA+[ing] nhấn âm 2 · [u] → /juː/',
              tone: 'blue',
              reason: 'Sau [u] chỉ có 1 phụ âm [s] → đọc /juː/. Cụm [cc] trước [u] gộp thành 1 âm /k/; [s] giữa 2 nguyên âm đọc /z/.',
              steps: ["/'kjuː/", "/'kjuː.zɪŋ/", "/əˈkjuː.zɪŋ/"],
            }}
            right={{
              word: 'abrupt',
              ipa: '/əˈbrʌpt/',
              stressPart: '[rupt] → /ˈrʌpt/',
              soundLabel: '2 âm tiết đầu [a] nhấn âm 2 · [u]+2 PA → /ʌ/',
              tone: 'amber',
              reason: 'Từ 2 âm tiết có [a] ở đầu → nhấn âm 2. Sau [u] có 2 phụ âm [pt] nên dù đứng sau [r], [u] vẫn đọc /ʌ/!',
              steps: ["/'rʌp/", "/'rʌpt/", "/əˈbrʌpt/"],
            }}
          />

          <section className="rounded-2xl border border-slate-200 bg-white p-5">
            <h3 className="font-display text-base font-bold text-slate-900">
              Quy luật mở rộng cho từ nhiều âm tiết chứa [u] (Trang 316–317)
            </h3>
            <div className="mt-3 grid gap-3 md:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <div className="text-xs font-semibold text-blue-700">1. Trọng âm tiền tố [a]</div>
                <ul className="mt-2 space-y-1.5 text-sm text-slate-700">
                  <li>• Quy luật 1: Từ <strong>2 âm tiết</strong> có [a] ở đầu → nhấn <strong>âm thứ 2</strong> (<em>abrupt, abuse, adult</em>).</li>
                  <li>• Quy luật 2: Từ <strong>3 âm tiết</strong> có [a] + NA + [ing] → nhấn <strong>âm thứ 2</strong> (<em>accusing, alluding</em>).</li>
                  <li>• Chữ [a] đầu không nhấn → đọc nhẹ <strong className="font-mono">/ə/</strong>.</li>
                </ul>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <div className="text-xs font-semibold text-blue-700">2. Thứ tự ưu tiên 3 âm của [u]</div>
                <ul className="mt-2 space-y-1.5 text-sm text-slate-700">
                  <li>• <strong className="text-amber-800">Ưu tiên 1:</strong> [u] + <strong>2 PA trở lên</strong> → luôn đọc <strong className="font-mono">/ʌ/</strong> (kể cả sau r, l: <em>abrupt, abutting, judge</em>!).</li>
                  <li>• <strong className="text-emerald-700">Ưu tiên 2:</strong> Sau <strong>[r, l, tr, ch, j]</strong> (và chỉ 1 PA/NA) → <strong className="font-mono">/uː/</strong> (<em>accruing, alluding</em>).</li>
                  <li>• <strong className="text-blue-700">Ưu tiên 3:</strong> Trường hợp còn lại → <strong className="font-mono">/juː/</strong> (<em>accusing, amusing</em>).</li>
                </ul>
              </div>
            </div>
          </section>

          <BranchExplorer295
            title="Sơ đồ 4 cách đọc Phụ âm [c] & Quy luật [cc] + u (Trang 317)"
            subtitle="Trong accusing, cả hai chữ [c] đều đọc /k/ nên gộp lại chỉ phát âm MỘT âm /k/ duy nhất."
            branches={B93_CONSONANT_C_BRANCHES}
            accent={accent}
          />

          <MindmapPanel295
            centerWord="ACCUSING"
            ipa="/əˈkjuː.zɪŋ/"
            branches={B93_MINDMAP}
            accent={accent}
          />

          <InteractiveWordPracticeGrid295
            title="Bảng thực hành Trang 318 — 43 từ [u] đa âm tiết & 1 âm tiết"
            subtitle="Bảng ① gồm 23 từ bắt đầu bằng [a]; Bảng ② gồm 20 từ 1 âm tiết trộn lẫn /ʌ/, /uː/ và /juː/."
            words={B93_PRACTICE_WORDS}
            accent={accent}
            onDecodeWord={onDecodeWord}
            tableLabels={[
              { table: 1, label: 'Bảng ① · Tiền tố [a] (23 từ)' },
              { table: 2, label: 'Bảng ② · 1 âm tiết (20 từ)' },
            ]}
            categoryFilters={[
              { value: 'caret', label: '/ʌ/ (21 từ)' },
              { value: 'juu', label: '/juː/ (16 từ)' },
              { value: 'uu', label: '/uː/ (6 từ)' },
            ]}
            drillConfig={{
              promptLabel: 'Áp dụng thứ tự ưu tiên: [u]+≥2 PA → /ʌ/ · sau r,l,tr,ch,j → /uː/ · còn lại → /juː/!',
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
      {/* CHẶNG 10 · TRANG 319–320: BÀI 94 — cultivate · accumulate + QUIZ    */}
      {/* =================================================================== */}
      {activeChapter === 'p319_320' && (
        <div className="space-y-6">
          <ContrastPairBox295
            accent={accent}
            onDecodeWord={onDecodeWord}
            left={{
              word: 'cultivate',
              ipa: '/ˈkʌl.tɪ.veɪt/',
              stressPart: '[cul] → /ˈkʌl/',
              soundLabel: '[ate] cách 1 âm · [u] + 2 PA [lt] → /ʌ/',
              tone: 'amber',
              reason: 'Đuôi [ate] kéo trọng âm cách 1 âm về [cul]. Sau [u] có 2 phụ âm [lt] → đọc /ʌ/. Động từ [ate] → /eɪt/.',
              steps: ['[cul] → /ˈkʌl/', '[ti] → /tɪ/', '/ˈkʌl.tɪ.veɪt/'],
            }}
            right={{
              word: 'accumulate',
              ipa: '/əˈkjuː.mjʊ.leɪt/',
              stressPart: '[cu] → /ˈkjuː/',
              soundLabel: '[ate] cách 1 âm · [u] + 1 PA [m] → /juː/',
              tone: 'blue',
              reason: 'Đuôi [ate] kéo trọng âm cách 1 âm về [cu]. Sau [u] có 1 phụ âm [m] → đọc /juː/; [cc]+u → 1 âm /k/.',
              steps: ['[cu] → /ˈkjuː/', '[mu.late] → /mjʊ.leɪt/', '/əˈkjuː.mjʊ.leɪt/'],
            }}
          />

          <BranchExplorer295
            title="Sơ đồ 3 nhánh đọc Hậu tố [ATE] theo từ loại (Trang 320)"
            subtitle="Nhớ mẹo 1 giây: Động từ kéo dài /eɪt/ · Danh từ & Tính từ rút gọn /ət/ (hoặc /ɪt/)."
            branches={B94_ATE_BRANCHES}
            accent={accent}
          />

          <MindmapPanel295
            centerWord="CULTIVATE"
            ipa="/ˈkʌl.tɪ.veɪt/"
            branches={B94_MINDMAP}
            accent={accent}
          />

          {/* Grand Summary Cheat Sheet for Pages 295–320 */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="border-b border-slate-200 pb-3">
              <div className="text-xs font-semibold text-emerald-700">Bảng bỏ túi 15 giây</div>
              <h3 className="mt-0.5 font-display text-base font-bold text-slate-900">
                Tổng kết trọn bộ Trang 295 – 320: Chốt Nguyên Âm [o] & Mở Khóa Nguyên Âm [u]
              </h3>
            </div>
            <div className="mt-4 grid gap-3 md:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <div className="text-xs font-semibold text-blue-700">Chốt Phần VI · Nguyên âm [o] (Bài 85–91)</div>
                <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-slate-700">
                  <li>• <strong>Đuôi đếm phụ âm:</strong> [ent], [al] (trừ [val]), [ive] → 1 PA cách 1 âm · 2 PA ngay trước.</li>
                  <li>• <strong>Đuôi cố định:</strong> [sive] luôn ngay trước & giữ /sɪv/ · [ic/ical] ngay trước · [my] cách 1 âm.</li>
                  <li>• <strong>[o] → /əʊ/:</strong> [o]+1 PA+[ive] (explosive) & cụm [ol, old, olt, olk] (revolt, folk câm l).</li>
                  <li>• <strong>[o] → /ʌ/:</strong> Cụm [ove] (20 từ: love, cover, govern) + 48 từ thông dụng (mother, money, come, blood).</li>
                </ul>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <div className="text-xs font-semibold text-emerald-700">Mở khóa Phần VII · Nguyên âm [u] (Bài 92–94)</div>
                <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-slate-700">
                  <li>• <strong>Ưu tiên 1 → /ʌ/:</strong> [u] + 2 PA trở lên (abrupt, cultivate, blunt) hoặc từ 1 âm không có [e] (cut, club).</li>
                  <li>• <strong>Ưu tiên 2 → /uː/:</strong> [u] đứng sau <strong>[r, l, tr, ch, j]</strong> (rude, flute, chute, jute, alluding, accruing).</li>
                  <li>• <strong>Ưu tiên 3 → /juː/:</strong> [u]+1 PA+[e] hoặc [u]+1 PA+NA (cute, cube, accusing, accumulate).</li>
                  <li>• <strong>Trọng âm mới:</strong> [a] đầu (2 âm & [a]+NA+[ing]) nhấn âm 2 · [ate] cách 1 âm (V→/eɪt/, N/Adj→/ət/).</li>
                </ul>
              </div>
            </div>
          </section>

          {/* 10-Question Rapid Review Quiz */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3">
              <div>
                <div className="text-xs font-semibold text-blue-700">Kiểm tra nhanh Trang 295 – 320</div>
                <h3 className="mt-0.5 font-display text-base font-bold text-slate-900">
                  10 câu phản xạ tổng kết (TH Bài 85 → Bài 94)
                </h3>
              </div>
              <div className="flex items-center gap-3 text-xs">
                <span className="font-mono font-bold text-slate-900 tabular-nums">
                  Điểm: {rapidScore}/{P295_320_RAPID_QUIZ.length}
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
              {P295_320_RAPID_QUIZ.map((q, idx) => {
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
          onClick={() => chapterIdx > 0 && goChapter(CHAPTERS_295_320[chapterIdx - 1].id)}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Chặng trước
        </button>

        <span className="font-mono text-xs text-slate-500 tabular-nums">
          {currentChapter.pages} ({chapterIdx + 1}/10)
        </span>

        {chapterIdx < CHAPTERS_295_320.length - 1 ? (
          <button
            type="button"
            onClick={() => goChapter(CHAPTERS_295_320[chapterIdx + 1].id)}
            className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 whitespace-nowrap"
          >
            Chặng tiếp ({CHAPTERS_295_320[chapterIdx + 1].pages})
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        ) : (
          <button
            type="button"
            onClick={() =>
              onOpenPages321To341
                ? onOpenPages321To341()
                : onNavigate('curriculum', 'l-p7-1')
            }
            className="inline-flex items-center gap-2 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-800 whitespace-nowrap"
          >
            {onOpenPages321To341
              ? 'Sang tiếp Trang 321 – 341 (TH Bài 94 – Bài 101)'
              : 'Luyện tiếp trong Lộ trình 13 Phần'}
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        )}
      </div>
    </div>
  );
}
