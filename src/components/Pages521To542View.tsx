import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  Circle,
  GitBranch,
  RotateCcw,
  Search,
  Sparkles,
  Volume2,
} from 'lucide-react';
import {
  B156_MINDMAP,
  B156_OU_SHORT_U_WORDS,
  B156_PRACTICE_WORDS,
  B157_EXCEPTIONS,
  B157_MINDMAP,
  B157_PRACTICE_WORDS,
  B158_EXCEPTIONS,
  B158_IST_WORDS,
  B158_MINDMAP,
  B158_TH_BRANCHES,
  B158_TH_WORDS,
  B159_EXCEPTIONS,
  B159_MINDMAP,
  B159_PRACTICE_WORDS,
  B160_PRACTICE_WORDS,
  B161_EXCEPTIONS,
  B161_THREE_SYL_ICE_WORDS,
  B161_TWO_SYL_WORDS,
  B162_EXCEPTIONS,
  B162_PRACTICE_WORDS,
  B163_BE_RULES,
  B163_PRACTICE_WORDS,
  BranchItem521,
  ExceptionWord521,
  MindmapNode521,
  P521_542_RAPID_QUIZ,
  PracticeWord521,
} from '../data/pages521To542Data';
import { Accent, speakEnglish } from '../utils/speech';
import { AppTab } from './Navbar';

interface Pages521To542ViewProps {
  accent: Accent;
  completedChapters: string[];
  onToggleChapter: (chapterId: string) => void;
  onNavigate: (tab: AppTab, lessonId?: string) => void;
  onDecodeWord: (word: string) => void;
}

type Chapter521Id =
  | 'p521_522'
  | 'p523_525'
  | 'p526_530'
  | 'p531_533'
  | 'p534_535'
  | 'p536_538'
  | 'p539_540'
  | 'p541_542';

const CHAPTERS_521_542: {
  id: Chapter521Id;
  pages: string;
  shortTitle: string;
  subtitle: string;
  partLabel: string;
}[] = [
  {
    id: 'p521_522',
    pages: 'Trang 521 – 522',
    shortTitle: 'Bài 156 (tiếp): surround – support & 12 từ [ou] → /ʌ/',
    subtitle: 'Sơ đồ SURROUND, 12 từ đặc biệt [ou]→/ʌ/ & 40 từ thực hành [ou]→/aʊ/',
    partLabel: 'Phần XIII · Quy luật Tổng hợp',
  },
  {
    id: 'p523_525',
    pages: 'Trang 523 – 525',
    shortTitle: 'Bài 157: pronouncing – espousing ([su, pro, e] + ing)',
    subtitle: '3 âm tiết [su, pro, e]+NA+[ing], sơ đồ PRONOUNCING & 40 từ TH',
    partLabel: 'Phần XIII · Quy luật Tổng hợp',
  },
  {
    id: 'p526_530',
    pages: 'Trang 526 – 530',
    shortTitle: 'Bài 158: therapist – economist · [ist] & Sơ đồ [th]',
    subtitle: 'Đuôi [ist] (2–3 vs ≥ 4 âm tiết), sơ đồ 3 nhánh [th] (/ð/ vs /θ/) & 83 từ',
    partLabel: 'Phần XIII · Quy luật Tổng hợp',
  },
  {
    id: 'p531_533',
    pages: 'Trang 531 – 533',
    shortTitle: 'Bài 159: category – anniversary (Đuôi [ary, ory])',
    subtitle: '1 PA vs 2 PA trước [ary, ory], sơ đồ ANNIVERSARY & 39 từ TH',
    partLabel: 'Phần XIII · Quy luật Tổng hợp',
  },
  {
    id: 'p534_535',
    pages: 'Trang 534 – 535',
    shortTitle: 'Bài 160: Quy luật [ee] → /iː/ & [eer] → /ɪə/',
    subtitle: 'Nhấn thẳng vào [ee]: succeed (/iː/) vs engineer (/ɪə/) & 40 từ TH',
    partLabel: 'Phần XIII · Quy luật Tổng hợp',
  },
  {
    id: 'p536_538',
    pages: 'Trang 536 – 538',
    shortTitle: 'Bài 161: 2 âm tiết [i+1 PA+e] & 3 âm tiết [ice]',
    subtitle: '63 từ 2 âm tiết (/ɪ/ · /aɪ/ · /iː/), 8 ngoại lệ & 16 từ 3 âm tiết [ice]',
    partLabel: 'Phần XIII · Quy luật Tổng hợp',
  },
  {
    id: 'p539_540',
    pages: 'Trang 539 – 540',
    shortTitle: 'Bài 162: ≥ 3 âm tiết có [i + 1 phụ âm + e] ở cuối',
    subtitle: '1 PA cách 1 âm vs 2 PA ngay trước, 3 cách đọc [ine] & 60 từ TH',
    partLabel: 'Phần XIII · Quy luật Tổng hợp',
  },
  {
    id: 'p541_542',
    pages: 'Trang 541 – 542',
    shortTitle: 'Bài 163 (Chốt Sách!): Tiền tố [be] & Trắc Nghiệm Tổng Kết',
    subtitle: '3 quy luật [be] (64 từ), bảng tổng hợp 15 giây & 8 câu Quiz tự chấm',
    partLabel: 'Hoàn tất trọn bộ 13 Phần · 163 Bài',
  },
];

// ============================================================================
// REUSABLE SUBCOMPONENTS
// ============================================================================

function MindmapPanel521({
  centerWord,
  centerIpa,
  pageNote,
  nodes,
  accent,
  onDecodeWord,
}: {
  centerWord: string;
  centerIpa: string;
  pageNote: string;
  nodes: MindmapNode521[];
  accent: Accent;
  onDecodeWord: (word: string) => void;
}) {
  const toneStyles: Record<MindmapNode521['tone'], string> = {
    blue: 'border-blue-200 bg-blue-50/70 text-blue-900',
    amber: 'border-amber-200 bg-amber-50/70 text-amber-900',
    emerald: 'border-emerald-200 bg-emerald-50/70 text-emerald-900',
    slate: 'border-slate-200 bg-slate-50 text-slate-800',
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div>
          <p className="text-xs font-semibold text-blue-700">Sơ đồ tư duy 4 bước · {pageNote}</p>
          <div className="mt-1 flex flex-wrap items-baseline gap-2.5">
            <h3 className="font-display text-xl font-extrabold tracking-tight text-slate-900">
              {centerWord.toUpperCase()}
            </h3>
            <span className="font-mono text-sm font-semibold text-blue-700">{centerIpa}</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => speakEnglish(centerWord.toLowerCase(), { accent })}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap"
          >
            <Volume2 className="h-3.5 w-3.5 text-blue-700" />
            Nghe mẫu
          </button>
          <button
            type="button"
            onClick={() => onDecodeWord(centerWord.toLowerCase())}
            className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-800 whitespace-nowrap"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Giải mã từ
          </button>
        </div>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {nodes.map((node) => (
          <div key={node.step} className={`rounded-xl border p-3.5 ${toneStyles[node.tone]}`}>
            <p className="font-mono text-xs font-bold tabular-nums opacity-80">
              Bước {node.step} · {node.label}
            </p>
            <p className="mt-1.5 text-xs leading-relaxed font-medium">{node.detail}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function ExceptionBox521({
  title,
  items,
  accent,
  tone = 'amber',
}: {
  title: string;
  items: ExceptionWord521[];
  accent: Accent;
  tone?: 'amber' | 'blue';
}) {
  const isBlue = tone === 'blue';
  return (
    <div
      className={`rounded-2xl border p-4 ${
        isBlue ? 'border-blue-200 bg-blue-50/50' : 'border-amber-200 bg-amber-50/60'
      }`}
    >
      <div className={`flex items-center gap-2 ${isBlue ? 'text-blue-900' : 'text-amber-900'}`}>
        <AlertTriangle className={`h-4 w-4 shrink-0 ${isBlue ? 'text-blue-700' : 'text-amber-700'}`} />
        <h4 className="font-display text-sm font-bold">{title}</h4>
      </div>
      <div className="mt-3 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item) => (
          <div
            key={item.word}
            className={`rounded-xl border bg-white p-3 ${
              isBlue ? 'border-blue-200/80' : 'border-amber-200/80'
            }`}
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="font-display text-sm font-bold text-slate-900">{item.word}</p>
                <p className={`font-mono text-xs font-semibold ${isBlue ? 'text-blue-700' : 'text-amber-800'}`}>
                  {item.ipa}
                </p>
              </div>
              <button
                type="button"
                aria-label={`Nghe từ ${item.word}`}
                onClick={() => speakEnglish(item.word, { accent })}
                className={`rounded-lg border p-1.5 ${
                  isBlue
                    ? 'border-blue-200 bg-blue-50 text-blue-800 hover:bg-blue-100'
                    : 'border-amber-200 bg-amber-50 text-amber-800 hover:bg-amber-100'
                }`}
              >
                <Volume2 className="h-3.5 w-3.5" />
              </button>
            </div>
            <p className="mt-1.5 text-[11px] leading-relaxed text-slate-600">{item.note}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function BranchExplorer521({
  title,
  subtitle,
  branches,
  accent,
}: {
  title: string;
  subtitle: string;
  branches: BranchItem521[];
  accent: Accent;
}) {
  const [selectedId, setSelectedId] = useState(branches[0]?.id ?? '');
  const current = branches.find((b) => b.id === selectedId) ?? branches[0];

  const toneRing: Record<BranchItem521['tone'], string> = {
    blue: 'border-blue-300 bg-blue-50/70 text-blue-900',
    emerald: 'border-emerald-300 bg-emerald-50/70 text-emerald-900',
    amber: 'border-amber-300 bg-amber-50/70 text-amber-900',
    slate: 'border-slate-300 bg-slate-100 text-slate-900',
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5">
      <div className="flex items-center gap-2 text-slate-900">
        <GitBranch className="h-4 w-4 text-blue-700" />
        <h3 className="font-display text-base font-bold">{title}</h3>
      </div>
      <p className="mt-1 text-xs text-slate-600">{subtitle}</p>

      <div className="mt-4 flex flex-wrap gap-2">
        {branches.map((branch) => {
          const active = branch.id === current.id;
          return (
            <button
              key={branch.id}
              type="button"
              onClick={() => setSelectedId(branch.id)}
              className={`rounded-xl border px-3.5 py-2 text-left text-xs font-bold transition-colors whitespace-nowrap ${
                active
                  ? 'border-slate-900 bg-slate-900 text-white'
                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
              }`}
            >
              <span className="font-mono">{branch.ipa}</span>
              <span className={`ml-1.5 font-normal ${active ? 'text-slate-300' : 'text-slate-500'}`}>
                · {branch.title.split(':')[0]}
              </span>
            </button>
          );
        })}
      </div>

      <div className={`mt-4 rounded-xl border p-4 ${toneRing[current.tone]}`}>
        <div className="flex flex-wrap items-baseline gap-2">
          <span className="font-mono text-base font-extrabold">{current.ipa}</span>
          <span className="text-sm font-bold">{current.title}</span>
        </div>
        <p className="mt-1.5 text-xs leading-relaxed opacity-90">{current.rule}</p>

        <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {current.examples.map((ex) => (
            <div key={ex.word} className="rounded-lg border border-white/80 bg-white/95 p-3 text-slate-900">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <p className="font-display text-sm font-bold">{ex.word}</p>
                  <p className="font-mono text-xs font-semibold text-blue-700">{ex.ipa}</p>
                </div>
                <button
                  type="button"
                  aria-label={`Nghe ${ex.word}`}
                  onClick={() => speakEnglish(ex.word, { accent })}
                  className="rounded-lg border border-slate-200 bg-slate-50 p-1.5 text-slate-700 hover:bg-slate-100"
                >
                  <Volume2 className="h-3.5 w-3.5" />
                </button>
              </div>
              <p className="mt-1.5 text-[11px] font-medium text-slate-600">{ex.highlight}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function PracticeGrid521({
  title,
  subtitle,
  words,
  accent,
  onDecodeWord,
  tableLabels,
  drillChoices,
  drillLabel,
}: {
  title: string;
  subtitle: string;
  words: PracticeWord521[];
  accent: Accent;
  onDecodeWord: (word: string) => void;
  tableLabels: Partial<Record<1 | 2 | 3, string>>;
  drillChoices?: string[];
  drillLabel?: string;
}) {
  const [tableFilter, setTableFilter] = useState<'all' | 1 | 2 | 3>('all');
  const [query, setQuery] = useState('');
  const [drillMode, setDrillMode] = useState(false);
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const availableTables = useMemo(() => {
    const set = new Set<1 | 2 | 3>();
    words.forEach((w) => set.add(w.table));
    return Array.from(set).sort() as (1 | 2 | 3)[];
  }, [words]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return words.filter((w) => {
      if (tableFilter !== 'all' && w.table !== tableFilter) return false;
      if (!q) return true;
      return (
        w.word.toLowerCase().includes(q) ||
        w.ipa.toLowerCase().includes(q) ||
        w.ruleTip.toLowerCase().includes(q) ||
        w.soundTag.toLowerCase().includes(q)
      );
    });
  }, [words, tableFilter, query]);

  const drillEligible = useMemo(
    () => (drillChoices ? filtered.filter((w) => drillChoices.includes(w.soundTag)) : []),
    [filtered, drillChoices]
  );

  const drillAnsweredCount = drillEligible.filter((w) => answers[w.word]).length;
  const drillCorrectCount = drillEligible.filter((w) => answers[w.word] === w.soundTag).length;

  const cleanWordForSpeech = (raw: string) => raw.replace(/\s*\(.*?\)\s*/g, '').trim();

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <h3 className="font-display text-base font-bold text-slate-900">{title}</h3>
          <p className="mt-0.5 text-xs text-slate-600">{subtitle}</p>
        </div>
        {drillChoices && drillChoices.length > 0 && (
          <button
            type="button"
            onClick={() => {
              setDrillMode((prev) => !prev);
              setAnswers({});
            }}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
              drillMode
                ? 'border-blue-700 bg-blue-700 text-white'
                : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" />
            {drillMode ? 'Đang bật Tự phản xạ' : drillLabel ?? 'Bật chế độ tự phản xạ'}
          </button>
        )}
      </div>

      {/* Filters + Search */}
      <div className="mt-4 flex flex-col justify-between gap-2.5 sm:flex-row sm:items-center">
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setTableFilter('all')}
            className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
              tableFilter === 'all'
                ? 'bg-slate-900 text-white'
                : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
            }`}
          >
            Tất cả ({words.length})
          </button>
          {availableTables.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTableFilter(t)}
              className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                tableFilter === t
                  ? 'bg-slate-900 text-white'
                  : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              {tableLabels[t] ?? `Bảng ${t}`}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm nhanh từ vựng hoặc quy luật..."
            className="w-full rounded-lg border border-slate-200 bg-slate-50 py-1.5 pr-3 pl-8 text-xs text-slate-800 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      {drillMode && drillEligible.length > 0 && (
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-blue-200 bg-blue-50/70 px-3.5 py-2.5 text-xs text-blue-900">
          <span>
            Chế độ tự phản xạ: chọn đáp án đúng cho từng từ ({drillAnsweredCount}/{drillEligible.length} từ · Đúng{' '}
            <strong className="font-mono tabular-nums">{drillCorrectCount}</strong>).
          </span>
          {drillAnsweredCount > 0 && (
            <button
              type="button"
              onClick={() => setAnswers({})}
              className="inline-flex items-center gap-1 font-semibold text-blue-800 hover:underline whitespace-nowrap"
            >
              <RotateCcw className="h-3 w-3" />
              Làm lại
            </button>
          )}
        </div>
      )}

      {/* Word Cards Grid */}
      <div className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
        {filtered.map((item) => {
          const canDrill = drillMode && drillChoices?.includes(item.soundTag);
          const picked = answers[item.word];
          const isCorrect = picked === item.soundTag;
          const cleanWord = cleanWordForSpeech(item.word);

          return (
            <div
              key={`${item.table}-${item.word}`}
              className={`flex flex-col justify-between rounded-xl border p-3.5 transition-colors ${
                canDrill && picked
                  ? isCorrect
                    ? 'border-emerald-300 bg-emerald-50/60'
                    : 'border-rose-300 bg-rose-50/60'
                  : 'border-slate-200 bg-slate-50/50 hover:border-slate-300 hover:bg-white'
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="font-display text-sm font-bold text-slate-900">{item.word}</p>
                    {(!canDrill || picked) && (
                      <p className="mt-0.5 font-mono text-xs font-semibold text-blue-700">{item.ipa}</p>
                    )}
                  </div>
                  <button
                    type="button"
                    aria-label={`Nghe từ ${cleanWord}`}
                    onClick={() => speakEnglish(cleanWord, { accent })}
                    className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-600 hover:border-blue-300 hover:text-blue-700"
                  >
                    <Volume2 className="h-3.5 w-3.5" />
                  </button>
                </div>

                {canDrill && drillChoices ? (
                  <div className="mt-2.5 space-y-2">
                    <div className="flex flex-wrap gap-1">
                      {drillChoices.map((choice) => {
                        const chosen = picked === choice;
                        const rightChoice = picked && choice === item.soundTag;
                        return (
                          <button
                            key={choice}
                            type="button"
                            onClick={() => setAnswers((prev) => ({ ...prev, [item.word]: choice }))}
                            className={`rounded-md border px-2 py-1 font-mono text-[11px] font-bold transition-colors ${
                              rightChoice
                                ? 'border-emerald-600 bg-emerald-600 text-white'
                                : chosen && !isCorrect
                                ? 'border-rose-500 bg-rose-500 text-white'
                                : 'border-slate-200 bg-white text-slate-700 hover:border-blue-400'
                            }`}
                          >
                            {choice}
                          </button>
                        );
                      })}
                    </div>
                    {picked && <p className="text-[11px] leading-relaxed text-slate-600">{item.ruleTip}</p>}
                  </div>
                ) : (
                  <p className="mt-2 text-[11px] leading-relaxed text-slate-600">{item.ruleTip}</p>
                )}
              </div>

              <div className="mt-3 flex items-center justify-between border-t border-slate-200/70 pt-2">
                <span className="font-mono text-[11px] font-bold text-slate-500">
                  {canDrill && !picked ? 'Chọn đáp án' : item.soundTag}
                </span>
                <button
                  type="button"
                  onClick={() => onDecodeWord(cleanWord)}
                  className="text-[11px] font-semibold text-blue-700 hover:underline whitespace-nowrap"
                >
                  Phân tích →
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <p className="mt-4 rounded-xl border border-slate-200 bg-slate-50 py-6 text-center text-xs text-slate-500">
          Không tìm thấy từ nào khớp với từ khóa "{query}".
        </p>
      )}
    </div>
  );
}

// ============================================================================
// MAIN VIEW: TRANG 521 – 542 (8 CHẶNG · HOÀN TẤT TOÀN BỘ SÁCH 13 PHẦN · 163 BÀI)
// ============================================================================

export default function Pages521To542View({
  accent,
  completedChapters,
  onToggleChapter,
  onNavigate,
  onDecodeWord,
}: Pages521To542ViewProps) {
  const [activeChapter, setActiveChapter] = useState<Chapter521Id>('p521_522');

  // Chặng 3: [ist] vs [th] practice tabs
  const [b158Tab, setB158Tab] = useState<'ist' | 'th'>('ist');
  // Chặng 4: [ary, ory] 1 PA vs 2 PA interactive toggle
  const [aryCase, setAryCase] = useState<'1pa' | '2pa'>('1pa');
  // Chặng 5: [ee] vs [eer] interactive toggle
  const [eeCase, setEeCase] = useState<'ee' | 'eer'>('ee');
  // Chặng 6: Bài 161 2-syllable vs 3-syllable [ice] tab
  const [b161Tab, setB161Tab] = useState<'two' | 'ice3'>('two');
  // Chặng 7: Bài 162 1 PA vs 2 PA comparator
  const [b162Case, setB162Case] = useState<'1pa' | '2pa'>('1pa');
  // Chặng 8: Quiz state
  const [rapidPicks, setRapidPicks] = useState<Record<string, string>>({});

  const chapterIdx = CHAPTERS_521_542.findIndex((c) => c.id === activeChapter);
  const currentChapter = CHAPTERS_521_542[chapterIdx];
  const isDone = completedChapters.includes(activeChapter);

  const rapidScore = P521_542_RAPID_QUIZ.filter((q) => rapidPicks[q.id] === q.correct).length;
  const rapidAnswered = Object.keys(rapidPicks).length;

  const goChapter = (id: Chapter521Id) => {
    setActiveChapter(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="space-y-6">
      {/* 8-Chapter Navigation Grid */}
      <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
        {CHAPTERS_521_542.map((ch, idx) => {
          const active = ch.id === activeChapter;
          const done = completedChapters.includes(ch.id);
          return (
            <button
              key={ch.id}
              type="button"
              onClick={() => goChapter(ch.id)}
              className={`flex flex-col justify-between rounded-xl border p-3.5 text-left transition-colors ${
                active
                  ? 'border-slate-900 bg-slate-900 text-white'
                  : 'border-slate-200 bg-white text-slate-800 hover:border-slate-300 hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`font-mono text-[11px] font-bold tabular-nums ${
                    active ? 'text-emerald-300' : 'text-blue-700'
                  }`}
                >
                  Chặng {idx + 1} · {ch.pages}
                </span>
                {done ? (
                  <CheckCircle2
                    className={`h-4 w-4 shrink-0 ${active ? 'text-emerald-400' : 'text-emerald-600'}`}
                  />
                ) : (
                  <Circle
                    className={`h-4 w-4 shrink-0 ${active ? 'text-slate-500' : 'text-slate-300'}`}
                  />
                )}
              </div>
              <p className="mt-1.5 font-display text-sm font-bold leading-snug">{ch.shortTitle}</p>
              <p
                className={`mt-1 text-[11px] leading-relaxed ${
                  active ? 'text-slate-300' : 'text-slate-500'
                }`}
              >
                {ch.subtitle}
              </p>
            </button>
          );
        })}
      </div>

      {/* Active Chapter Banner */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-semibold text-blue-700">
            {currentChapter.partLabel} · {currentChapter.pages}
          </p>
          <h2 className="mt-1 font-display text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
            {currentChapter.shortTitle}
          </h2>
          <p className="mt-1 text-xs text-slate-600">{currentChapter.subtitle}</p>
        </div>
        <button
          type="button"
          onClick={() => onToggleChapter(activeChapter)}
          className={`inline-flex shrink-0 items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-bold transition-colors whitespace-nowrap ${
            isDone
              ? 'border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
              : 'border-slate-200 bg-slate-900 text-white hover:bg-slate-800'
          }`}
        >
          {isDone ? (
            <>
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              Đã nắm chặng này
            </>
          ) : (
            <>
              <Circle className="h-4 w-4" />
              Đánh dấu đã nắm
            </>
          )}
        </button>
      </div>

      {/* ================================================================= */}
      {/* CHẶNG 1: TRANG 521–522 — BÀI 156 (TIẾP): surround – support       */}
      {/* ================================================================= */}
      {activeChapter === 'p521_522' && (
        <div className="space-y-5">
          {/* Step-by-step comparison surround vs support */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-semibold text-blue-700">Bài học 156 (tiếp) · Trang 521</p>
            <h3 className="mt-0.5 font-display text-lg font-extrabold text-slate-900">
              Ghép vần từng bước cặp từ mẫu surround – support
            </h3>

            <div className="mt-4 grid gap-3 md:grid-cols-2">
              <div className="rounded-xl border border-blue-200 bg-blue-50/50 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-display text-lg font-extrabold text-slate-900">surround</p>
                    <p className="font-mono text-xs font-bold text-blue-700">/səˈraʊnd/</p>
                  </div>
                  <button
                    type="button"
                    aria-label="Nghe surround"
                    onClick={() => speakEnglish('surround', { accent })}
                    className="rounded-lg border border-blue-200 bg-white p-1.5 text-blue-700"
                  >
                    <Volume2 className="h-4 w-4" />
                  </button>
                </div>
                <p className="mt-2 font-mono text-xs leading-relaxed text-slate-700">
                  [rou] → /ˈraʊ/ → /ˈraʊnd/ → <strong className="text-blue-800">/səˈraʊnd/</strong>
                </p>
                <p className="mt-1.5 text-xs text-slate-700">
                  Tiền tố <span className="font-mono font-bold">[su]</span> không nhấn đọc{' '}
                  <span className="font-mono">/sə/</span>; quy luật chung{' '}
                  <span className="font-mono font-bold text-blue-700">[ou] → /aʊ/</span>.
                </p>
              </div>

              <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-display text-lg font-extrabold text-slate-900">support</p>
                    <p className="font-mono text-xs font-bold text-emerald-800">/səˈpɔːt/</p>
                  </div>
                  <button
                    type="button"
                    aria-label="Nghe support"
                    onClick={() => speakEnglish('support', { accent })}
                    className="rounded-lg border border-emerald-200 bg-white p-1.5 text-emerald-700"
                  >
                    <Volume2 className="h-4 w-4" />
                  </button>
                </div>
                <p className="mt-2 font-mono text-xs leading-relaxed text-slate-700">
                  [port] → /ˈpɔː/ → /ˈpɔːt/ → <strong className="text-emerald-800">/səˈpɔːt/</strong>
                </p>
                <p className="mt-1.5 text-xs text-slate-700">
                  Tiền tố <span className="font-mono font-bold">[su]</span> không nhấn đọc{' '}
                  <span className="font-mono">/sə/</span>; cụm{' '}
                  <span className="font-mono font-bold text-emerald-800">[or] + phụ âm → /ɔː/</span>.
                </p>
              </div>
            </div>
          </div>

          <MindmapPanel521
            centerWord="surround"
            centerIpa="/səˈraʊnd/"
            pageNote="Trang 521"
            nodes={B156_MINDMAP}
            accent={accent}
            onDecodeWord={onDecodeWord}
          />

          <ExceptionBox521
            title="12 Từ đặc biệt có [ou] đọc là /ʌ/ — Cần nhớ mặt chữ (Trang 521)"
            items={B156_OU_SHORT_U_WORDS}
            accent={accent}
          />

          <PracticeGrid521
            title="Thực hành Bài 156: 40 từ [ou] đọc /aʊ/ (Trang 522)"
            subtitle="Luyện phản xạ xác định trọng âm và đọc chuẩn [ou] → /aʊ/ từ 1 đến 3 âm tiết."
            words={B156_PRACTICE_WORDS}
            accent={accent}
            onDecodeWord={onDecodeWord}
            tableLabels={{
              1: 'Bảng ① · 1–2 âm tiết (20 từ)',
              2: 'Bảng ② · Mở rộng tiền tố & hậu tố (20 từ)',
            }}
          />
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 2: TRANG 523–525 — BÀI 157: pronouncing – espousing         */}
      {/* ================================================================= */}
      {activeChapter === 'p523_525' && (
        <div className="space-y-5">
          {/* Core Rules for [su, pro, e] + NA + [ing] */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-semibold text-blue-700">Bài học 157 · Trang 523 – 524</p>
            <h3 className="mt-0.5 font-display text-lg font-extrabold text-slate-900">
              Bộ ba tiền tố [su, pro, e] + nguyên âm + [ing] → Nhấn âm tiết thứ 2
            </h3>

            <div className="mt-4 grid gap-3 md:grid-cols-3">
              {[
                {
                  prefix: '[su] + NA + [ing]',
                  sample: 'surrounding /səˈraʊn.dɪŋ/',
                  note: 'surmounting /səˈmaʊn.tɪŋ/',
                },
                {
                  prefix: '[pro] + NA + [ing]',
                  sample: 'pronouncing /prəˈnaʊn.sɪŋ/',
                  note: 'promoting, proposing, providing',
                },
                {
                  prefix: '[e] + NA + [ing]',
                  sample: 'espousing /ɪˈspaʊ.zɪŋ/',
                  note: 'Từ 3 âm tiết nhấn thẳng âm tiết (2)',
                },
              ].map((card) => (
                <div key={card.prefix} className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
                  <p className="font-mono text-xs font-extrabold text-blue-700">{card.prefix}</p>
                  <p className="mt-1.5 font-display text-sm font-bold text-slate-900">{card.sample}</p>
                  <p className="mt-1 text-[11px] text-slate-600">{card.note}</p>
                </div>
              ))}
            </div>

            <div className="mt-4 grid gap-3 md:grid-cols-2">
              <div className="rounded-xl border border-blue-200 bg-blue-50/50 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-display text-lg font-extrabold text-slate-900">pronouncing</p>
                    <p className="font-mono text-xs font-bold text-blue-700">/prəˈnaʊn.sɪŋ/</p>
                  </div>
                  <button
                    type="button"
                    aria-label="Nghe pronouncing"
                    onClick={() => speakEnglish('pronouncing', { accent })}
                    className="rounded-lg border border-blue-200 bg-white p-1.5 text-blue-700"
                  >
                    <Volume2 className="h-4 w-4" />
                  </button>
                </div>
                <p className="mt-2 font-mono text-xs text-slate-700">
                  [noun] → /ˈnaʊn/ → /ˈnaʊn.sɪŋ/ → <strong className="text-blue-800">/prəˈnaʊn.sɪŋ/</strong>
                </p>
              </div>

              <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-display text-lg font-extrabold text-slate-900">espousing</p>
                    <p className="font-mono text-xs font-bold text-emerald-800">/ɪˈspaʊ.zɪŋ/</p>
                  </div>
                  <button
                    type="button"
                    aria-label="Nghe espousing"
                    onClick={() => speakEnglish('espousing', { accent })}
                    className="rounded-lg border border-emerald-200 bg-white p-1.5 text-emerald-700"
                  >
                    <Volume2 className="h-4 w-4" />
                  </button>
                </div>
                <p className="mt-2 font-mono text-xs text-slate-700">
                  [spou] → /ˈspaʊ/ → /ˈspaʊ.zɪŋ/ → <strong className="text-emerald-800">/ɪˈspaʊ.zɪŋ/</strong>
                </p>
              </div>
            </div>

            <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs text-slate-700">
              <strong className="text-slate-900">Tóm tắt 3 trường hợp đọc [ou] (Trang 523):</strong> TH 1 (quy luật
              chung): <span className="font-mono font-bold text-blue-700">/aʊ/</span> · TH 2 (một số từ):{' '}
              <span className="font-mono font-bold text-amber-800">/ʌ/</span> · TH còn lại:{' '}
              <span className="font-mono font-bold text-emerald-800">/uː/, /ɔː/</span>.
            </div>
          </div>

          <MindmapPanel521
            centerWord="pronouncing"
            centerIpa="/prəˈnaʊn.sɪŋ/"
            pageNote="Trang 524"
            nodes={B157_MINDMAP}
            accent={accent}
            onDecodeWord={onDecodeWord}
          />

          <ExceptionBox521
            title="8 Từ ngoại lệ Bài 157 (Trang 524)"
            items={B157_EXCEPTIONS}
            accent={accent}
          />

          <PracticeGrid521
            title="Thực hành Bài 157: 40 từ [ou] & [su/re/pro] + NA + [ing] (Trang 525)"
            subtitle="Bảng ① luyện [ou] → /aʊ/; Bảng ② luyện phản xạ mọi nguyên âm nhấn ở âm tiết 2 khi ghép [pro/su/re] + [ing]."
            words={B157_PRACTICE_WORDS}
            accent={accent}
            onDecodeWord={onDecodeWord}
            tableLabels={{
              1: 'Bảng ① · [ou] → /aʊ/ (16 từ)',
              2: 'Bảng ② · [su/re/pro]+NA+[ing] (24 từ)',
            }}
            drillChoices={['/aʊ/', '/e/', '/eɪ/', '/əʊ/', '/iː/']}
            drillLabel="Luyện phản xạ nguyên âm nhấn"
          />
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 3: TRANG 526–530 — BÀI 158: therapist – economist & [th]    */}
      {/* ================================================================= */}
      {activeChapter === 'p526_530' && (
        <div className="space-y-5">
          {/* [ist] Stress Rules */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-semibold text-blue-700">Bài học 158 · Trang 526 – 528</p>
            <h3 className="mt-0.5 font-display text-lg font-extrabold text-slate-900">
              Quy luật trọng âm đuôi [ist] (luôn đọc /ɪst/) & cặp từ therapist – economist
            </h3>

            <div className="mt-4 grid gap-3 md:grid-cols-2">
              <div className="rounded-xl border border-blue-200 bg-blue-50/50 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[11px] font-bold text-blue-700">Nhóm 1: Từ 2 hoặc 3 âm tiết có [ist]</p>
                    <p className="mt-0.5 font-display text-lg font-extrabold text-slate-900">therapist</p>
                    <p className="font-mono text-xs font-bold text-blue-700">/ˈθe.rə.pɪst/</p>
                  </div>
                  <button
                    type="button"
                    aria-label="Nghe therapist"
                    onClick={() => speakEnglish('therapist', { accent })}
                    className="rounded-lg border border-blue-200 bg-white p-1.5 text-blue-700"
                  >
                    <Volume2 className="h-4 w-4" />
                  </button>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-700">
                  • Trọng âm `(')` ở <strong>âm tiết đầu tiên</strong> (<span className="font-mono">the</span>).
                  <br />• <strong>Ngoại trừ</strong> tiền tố <span className="font-mono font-bold">[re, con, com, ex]</span>{' '}
                  ở đầu → nhấn âm tiết thứ 2.
                  <br />• <span className="font-mono">[er]</span> không thuộc `/ɜː/` hay `/ɪə/` → đọc{' '}
                  <span className="font-mono font-bold">/e/</span>; <span className="font-mono">[th]</span> →{' '}
                  <span className="font-mono font-bold">/θ/</span>.
                </p>
              </div>

              <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[11px] font-bold text-emerald-800">Nhóm 2: Từ ≥ 4 âm tiết có [ist]</p>
                    <p className="mt-0.5 font-display text-lg font-extrabold text-slate-900">economist</p>
                    <p className="font-mono text-xs font-bold text-emerald-800">/ɪˈkɒ.nə.mɪst/</p>
                  </div>
                  <button
                    type="button"
                    aria-label="Nghe economist"
                    onClick={() => speakEnglish('economist', { accent })}
                    className="rounded-lg border border-emerald-200 bg-white p-1.5 text-emerald-700"
                  >
                    <Volume2 className="h-4 w-4" />
                  </button>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-700">
                  • Trước `[ist]` có <strong>1 phụ âm</strong> → trọng âm <strong>cách `[ist]` 1 âm tiết</strong>{' '}
                  (economist có 1 PA [m] → nhấn <span className="font-mono font-bold">[co]</span>).
                  <br />• Trước `[ist]` có <strong>2 phụ âm</strong> → trọng âm <strong>ngay trước `[ist]`</strong>.
                  <br />• `[o]` không thuộc `/əʊ/` hay `/ʌ/` → đọc <span className="font-mono font-bold">/ɒ/</span>.
                </p>
              </div>
            </div>
          </div>

          {/* Interactive 3-Branch [th] Explorer */}
          <BranchExplorer521
            title="Sơ đồ 3 nhánh Phụ âm [th]: /ð/ vs /θ/ (Trang 527)"
            subtitle="Ghi nhớ đúng 4 dấu hiệu đọc hữu thanh /ð/ — mọi trường hợp còn lại tự động đọc vô thanh /θ/!"
            branches={B158_TH_BRANCHES}
            accent={accent}
          />

          <MindmapPanel521
            centerWord="therapist"
            centerIpa="/ˈθe.rə.pɪst/"
            pageNote="Trang 528"
            nodes={B158_MINDMAP}
            accent={accent}
            onDecodeWord={onDecodeWord}
          />

          <ExceptionBox521
            title="4 Từ ngoại lệ Bài 158 (Trang 528)"
            items={B158_EXCEPTIONS}
            accent={accent}
          />

          {/* Switcher between [ist] Practice (p.529) and [th] Practice (p.530) */}
          <div className="space-y-4">
            <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1">
              <button
                type="button"
                onClick={() => setB158Tab('ist')}
                className={`rounded-lg px-3.5 py-2 text-xs font-bold transition-colors whitespace-nowrap ${
                  b158Tab === 'ist' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Trang 529 · Thực hành đuôi [ist] (35 từ)
              </button>
              <button
                type="button"
                onClick={() => setB158Tab('th')}
                className={`rounded-lg px-3.5 py-2 text-xs font-bold transition-colors whitespace-nowrap ${
                  b158Tab === 'th' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Trang 530 · Luyện [th] /ð/ vs /θ/ (48 từ)
              </button>
            </div>

            {b158Tab === 'ist' ? (
              <PracticeGrid521
                title="Thực hành đuôi [ist]: 35 từ 3 âm tiết & ≥ 4 âm tiết (Trang 529)"
                subtitle="Bảng ①: 3 âm tiết nhấn âm đầu tiên; Bảng ②: ≥ 4 âm tiết đếm phụ âm trước [ist]."
                words={B158_IST_WORDS}
                accent={accent}
                onDecodeWord={onDecodeWord}
                tableLabels={{
                  1: 'Bảng ① · 3 âm tiết (20 từ)',
                  2: 'Bảng ② · ≥ 4 âm tiết (15 từ)',
                }}
              />
            ) : (
              <PracticeGrid521
                title="Thực hành phụ âm [th]: 32 từ /ð/ & 16 từ /θ/ (Trang 530)"
                subtitle="Bật chế độ tự phản xạ để tự phân loại nhanh từ nào đọc hữu thanh /ð/ (rung cổ họng) vs vô thanh /θ/."
                words={B158_TH_WORDS}
                accent={accent}
                onDecodeWord={onDecodeWord}
                tableLabels={{
                  1: '[th] đọc /ð/ (32 từ)',
                  2: '[th] đọc /θ/ (16 từ)',
                }}
                drillChoices={['/ð/', '/θ/']}
                drillLabel="Luyện phản xạ /ð/ vs /θ/"
              />
            )}
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 4: TRANG 531–533 — BÀI 159: category – anniversary          */}
      {/* ================================================================= */}
      {activeChapter === 'p531_533' && (
        <div className="space-y-5">
          {/* Interactive 1 PA vs 2 PA Comparator for [ary, ory] */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs font-semibold text-blue-700">Bài học 159 · Trang 531 – 532</p>
                <h3 className="mt-0.5 font-display text-lg font-extrabold text-slate-900">
                  Quy luật đếm phụ âm trước [ary, ory] (đều đọc /ə.ri/ · thêm dấu huyền vào /ri/)
                </h3>
              </div>
              <div className="inline-flex rounded-xl border border-slate-200 bg-slate-50 p-1">
                <button
                  type="button"
                  onClick={() => setAryCase('1pa')}
                  className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-colors whitespace-nowrap ${
                    aryCase === '1pa' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  TH 1: 1 phụ âm → cách 1 âm
                </button>
                <button
                  type="button"
                  onClick={() => setAryCase('2pa')}
                  className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-colors whitespace-nowrap ${
                    aryCase === '2pa' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  TH 2: 2 phụ âm → ngay trước
                </button>
              </div>
            </div>

            {aryCase === '1pa' ? (
              <div className="mt-4 rounded-xl border border-blue-200 bg-blue-50/50 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="font-display text-lg font-extrabold text-slate-900">category</p>
                    <p className="font-mono text-xs font-bold text-blue-700">/ˈkæ.tə.ɡə.ri/</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => speakEnglish('category', { accent })}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-blue-200 bg-white px-3 py-1.5 text-xs font-semibold text-blue-700"
                  >
                    <Volume2 className="h-3.5 w-3.5" />
                    Nghe category
                  </button>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-700">
                  • Trước <span className="font-mono font-bold">[ory]</span> có <strong>1 phụ âm [g]</strong> → trọng
                  âm cách `[ory]` 1 âm tiết, rơi vào <span className="font-mono font-bold text-blue-800">[ca]</span>.
                  <br />• Ghép vần: <span className="font-mono">[ca] → /ˈkæ/ → /ˈkæ.tə/ → /ˈkæ.tə.ɡə.ri/</span>.
                </p>
              </div>
            ) : (
              <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50/50 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="font-display text-lg font-extrabold text-slate-900">anniversary</p>
                    <p className="font-mono text-xs font-bold text-emerald-800">/ˌæ.nɪˈvɜː.sə.ri/</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => speakEnglish('anniversary', { accent })}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-200 bg-white px-3 py-1.5 text-xs font-semibold text-emerald-800"
                  >
                    <Volume2 className="h-3.5 w-3.5" />
                    Nghe anniversary
                  </button>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-700">
                  • Trước <span className="font-mono font-bold">[ary]</span> có <strong>2 phụ âm [rs]</strong> → trọng
                  âm chính `(')` ngay trước nó ở <span className="font-mono font-bold text-emerald-800">[ver]</span>,
                  trọng âm phụ `(,)` ở <span className="font-mono font-bold">[a]</span>.
                  <br />• Ghép vần: <span className="font-mono">/ˈvɜː.sə.ri/ + /ˌæ.nɪ/ → /ˌæ.nɪˈvɜː.sə.ri/</span>.
                </p>
              </div>
            )}
          </div>

          <MindmapPanel521
            centerWord="anniversary"
            centerIpa="/ˌæ.nɪˈvɜː.sə.ri/"
            pageNote="Trang 532"
            nodes={B159_MINDMAP}
            accent={accent}
            onDecodeWord={onDecodeWord}
          />

          <ExceptionBox521
            title="4 Từ ngoại lệ Bài 159 (Trang 532)"
            items={B159_EXCEPTIONS}
            accent={accent}
          />

          <PracticeGrid521
            title="Thực hành Bài 159: 39 từ đuôi [ary, ory] (Trang 533)"
            subtitle="Bật chế độ tự phản xạ để đếm nhanh 1 phụ âm (cách 1 âm) vs 2 phụ âm (ngay trước) trước [ary, ory]."
            words={B159_PRACTICE_WORDS}
            accent={accent}
            onDecodeWord={onDecodeWord}
            tableLabels={{
              1: 'Bảng ① (20 từ)',
              2: 'Bảng ② (16 từ)',
              3: 'Mở rộng 5 âm tiết (3 từ)',
            }}
            drillChoices={['1 PA → cách 1 âm', '2 PA → ngay trước']}
            drillLabel="Luyện đếm 1 PA vs 2 PA"
          />
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 5: TRANG 534–535 — BÀI 160: QUY LUẬT [ee] → /iː/ & /ɪə/     */}
      {/* ================================================================= */}
      {activeChapter === 'p534_535' && (
        <div className="space-y-5">
          {/* Interactive [ee] vs [eer] Comparator */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs font-semibold text-blue-700">Bài học 160 · Trang 534</p>
                <h3 className="mt-0.5 font-display text-lg font-extrabold text-slate-900">
                  Từ có [ee] → Trọng âm (') rơi thẳng vào [ee]!
                </h3>
              </div>
              <div className="inline-flex rounded-xl border border-slate-200 bg-slate-50 p-1">
                <button
                  type="button"
                  onClick={() => setEeCase('ee')}
                  className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-colors whitespace-nowrap ${
                    eeCase === 'ee' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  [ee] + PA (trừ R) → /iː/
                </button>
                <button
                  type="button"
                  onClick={() => setEeCase('eer')}
                  className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-colors whitespace-nowrap ${
                    eeCase === 'eer' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  [ee] + [R] → /ɪə/
                </button>
              </div>
            </div>

            {eeCase === 'ee' ? (
              <div className="mt-4 rounded-xl border border-blue-200 bg-blue-50/50 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="font-display text-lg font-extrabold text-slate-900">succeed</p>
                    <p className="font-mono text-xs font-bold text-blue-700">/səkˈsiːd/</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => speakEnglish('succeed', { accent })}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-blue-200 bg-white px-3 py-1.5 text-xs font-semibold text-blue-700"
                  >
                    <Volume2 className="h-3.5 w-3.5" />
                    Nghe succeed
                  </button>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-700">
                  • Trọng âm `(')` rơi ngay vào <span className="font-mono font-bold">[ee]</span>. Sau [ee] là [d]
                  (không phải R) → đọc <span className="font-mono font-bold text-blue-800">/iː/</span>.
                  <br />• Cặp <span className="font-mono font-bold">[cc] + [e]</span> → đọc `/ks/` → ghép:{' '}
                  <span className="font-mono">[ee] → /ˈsiːd/ → /səkˈsiːd/</span>.
                </p>
              </div>
            ) : (
              <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50/50 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="font-display text-lg font-extrabold text-slate-900">engineer</p>
                    <p className="font-mono text-xs font-bold text-emerald-800">/ˌen.dʒɪˈnɪə/</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => speakEnglish('engineer', { accent })}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-200 bg-white px-3 py-1.5 text-xs font-semibold text-emerald-800"
                  >
                    <Volume2 className="h-3.5 w-3.5" />
                    Nghe engineer
                  </button>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-700">
                  • Trọng âm chính `(')` rơi ngay vào <span className="font-mono font-bold">[eer]</span>, trọng âm phụ
                  `(,)` ở đầu từ <span className="font-mono">[en]</span>.
                  <br />• Vì có `[ee] + [r]` → đọc <span className="font-mono font-bold text-emerald-800">/ɪə/</span> →
                  ghép: <span className="font-mono">[eer] → /ˈnɪə/ → /ˌen.dʒɪˈnɪə/</span>.
                </p>
              </div>
            )}
          </div>

          <PracticeGrid521
            title="Thực hành Bài 160: 40 từ [ee] (/iː/) & [eer] (/ɪə/) (Trang 535)"
            subtitle="Chú ý cách đọc phụ âm [c] trước [e] (exceed /ɪkˈsiːd/) và bật chế độ phản xạ /iː/ vs /ɪə/."
            words={B160_PRACTICE_WORDS}
            accent={accent}
            onDecodeWord={onDecodeWord}
            tableLabels={{
              1: 'Bảng ① · 1–2 âm tiết (20 từ)',
              2: 'Bảng ② · Từ dài nhấn cuối [ee/eer] (20 từ)',
            }}
            drillChoices={['/iː/', '/ɪə/']}
            drillLabel="Luyện phản xạ /iː/ vs /ɪə/"
          />
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 6: TRANG 536–538 — BÀI 161: 2 âm tiết [i+1PA+e] & [ice]     */}
      {/* ================================================================= */}
      {activeChapter === 'p536_538' && (
        <div className="space-y-5">
          {/* Dual Rule Card */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-semibold text-blue-700">Bài học 161 · Trang 536 – 538</p>
            <h3 className="mt-0.5 font-display text-lg font-extrabold text-slate-900">
              Trọng âm từ 2 âm tiết [i + 1 PA + e] & Từ 3 âm tiết kết thúc [ice]
            </h3>

            <div className="mt-4 grid gap-3 md:grid-cols-2">
              <div className="rounded-xl border border-blue-200 bg-blue-50/50 p-4">
                <p className="font-mono text-xs font-extrabold text-blue-700">
                  Phần A · 2 âm tiết có [i + 1 phụ âm + e] ở cuối (Trang 536–537)
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-700">
                  • Trọng âm `(')` rơi vào <strong>âm tiết đầu tiên</strong> (trừ tiền tố{' '}
                  <span className="font-mono font-bold">[a, be, de, re, con, in, di, su]</span> đã học).
                  <br />• <span className="font-mono font-bold">[i]</span> thường đọc{' '}
                  <span className="font-mono font-bold">/ɪ/</span> (bodice, office, service), một số từ đọc{' '}
                  <span className="font-mono font-bold">/aɪ/</span> (alpine, finite, oxide) hoặc{' '}
                  <span className="font-mono font-bold">/iː/</span> (chlorine, vaccine).
                </p>
              </div>

              <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4">
                <p className="font-mono text-xs font-extrabold text-emerald-800">
                  Phần B · 3 âm tiết có [ice] ở cuối — [ice] đọc /ɪs/ (Trang 538)
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-700">
                  • <strong>TH 1 (1 phụ âm trước [ice]):</strong> Trọng âm <strong>cách 1 âm tiết</strong> →{' '}
                  <span className="font-mono font-bold">artifice /ˈɑː.tɪ.fɪs/, edifice /ˈe.dɪ.fɪs/</span>.
                  <br />• <strong>TH 2 (2 phụ âm trước [ice]):</strong> Trọng âm <strong>ngay trước nó</strong> →{' '}
                  <span className="font-mono font-bold">accomplice /əˈkɒm.plɪs/, apprentice /əˈpren.tɪs/</span>.
                </p>
              </div>
            </div>
          </div>

          <ExceptionBox521
            title="8 Từ ngoại lệ Bài 161 — Nhấn âm 2 hoặc 3 âm tiết (Trang 538)"
            items={B161_EXCEPTIONS}
            accent={accent}
          />

          <div className="space-y-4">
            <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1">
              <button
                type="button"
                onClick={() => setB161Tab('two')}
                className={`rounded-lg px-3.5 py-2 text-xs font-bold transition-colors whitespace-nowrap ${
                  b161Tab === 'two' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Trang 536–537 · 2 âm tiết [i+1PA+e] (63 từ)
              </button>
              <button
                type="button"
                onClick={() => setB161Tab('ice3')}
                className={`rounded-lg px-3.5 py-2 text-xs font-bold transition-colors whitespace-nowrap ${
                  b161Tab === 'ice3' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Trang 538 · 3 âm tiết đuôi [ice] (16 từ)
              </button>
            </div>

            {b161Tab === 'two' ? (
              <PracticeGrid521
                title="Thực hành 2 âm tiết [i + 1 PA + e]: 63 từ (Trang 536–537)"
                subtitle="Bảng ①: đuôi [ice]→/ɪs/; Bảng ②: [i]→/aɪ/; Bảng ③: hỗn hợp /ɪ/, /iː/, /aɪ/ — tất cả đều nhấn âm 1."
                words={B161_TWO_SYL_WORDS}
                accent={accent}
                onDecodeWord={onDecodeWord}
                tableLabels={{
                  1: 'Bảng ① · [ice] → /ɪs/ (19 từ)',
                  2: 'Bảng ② · [i] → /aɪ/ (24 từ)',
                  3: 'Bảng ③ · Hỗn hợp /ɪ/ · /iː/ · /aɪ/ (20 từ)',
                }}
                drillChoices={['/ɪ/', '/aɪ/', '/iː/']}
                drillLabel="Luyện phân biệt /ɪ/ · /aɪ/ · /iː/"
              />
            ) : (
              <PracticeGrid521
                title="Thực hành 3 âm tiết đuôi [ice]: 16 từ (Trang 538)"
                subtitle="Đếm số phụ âm đứng ngay trước [ice] để xác định trọng âm cách 1 âm vs ngay trước [ice]."
                words={B161_THREE_SYL_ICE_WORDS}
                accent={accent}
                onDecodeWord={onDecodeWord}
                tableLabels={{
                  1: 'Bảng ① · 3 âm tiết [ice] (16 từ)',
                }}
                drillChoices={['1 PA → cách 1 âm', '2 PA → ngay trước']}
                drillLabel="Luyện đếm 1 PA vs 2 PA"
              />
            )}
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 7: TRANG 539–540 — BÀI 162: ≥ 3 âm tiết [i + 1 PA + e]      */}
      {/* ================================================================= */}
      {activeChapter === 'p539_540' && (
        <div className="space-y-5">
          {/* Interactive 1 PA vs 2 PA Comparator */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs font-semibold text-blue-700">Bài học 162 · Trang 539 – 540</p>
                <h3 className="mt-0.5 font-display text-lg font-extrabold text-slate-900">
                  Từ ≥ 3 âm tiết có [i + 1 phụ âm + e] ở cuối & Lưu ý đuôi [ine]
                </h3>
              </div>
              <div className="inline-flex rounded-xl border border-slate-200 bg-slate-50 p-1">
                <button
                  type="button"
                  onClick={() => setB162Case('1pa')}
                  className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-colors whitespace-nowrap ${
                    b162Case === '1pa' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  TH 1: 1 phụ âm → cách 1 âm
                </button>
                <button
                  type="button"
                  onClick={() => setB162Case('2pa')}
                  className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-colors whitespace-nowrap ${
                    b162Case === '2pa' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  TH 2: 2 phụ âm → ngay trước
                </button>
              </div>
            </div>

            {b162Case === '1pa' ? (
              <div className="mt-4 rounded-xl border border-blue-200 bg-blue-50/50 p-4 text-xs leading-relaxed text-slate-700">
                <p className="font-bold text-blue-900">
                  Trường hợp 1: Trước dấu hiệu [i + 1 PA + e] có 1 phụ âm → Trọng âm cách nó 1 âm tiết
                </p>
                <p className="mt-1.5">
                  Ví dụ: <span className="font-mono font-bold">dynamite /ˈdaɪ.nə.maɪt/</span> (1 PA [m]),{' '}
                  <span className="font-mono font-bold">parasite /ˈpæ.rə.saɪt/</span> (1 PA [s]),{' '}
                  <span className="font-mono font-bold">homicide /ˈhɒ.mɪ.saɪd/</span> (1 PA [c]),{' '}
                  <span className="font-mono font-bold">medicine /ˈme.də.sɪn/</span> (1 PA [c]).
                </p>
              </div>
            ) : (
              <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50/50 p-4 text-xs leading-relaxed text-slate-700">
                <p className="font-bold text-emerald-900">
                  Trường hợp 2: Trước dấu hiệu [i + 1 PA + e] có 2 phụ âm → Trọng âm (') ngay trước nó
                </p>
                <p className="mt-1.5">
                  Ví dụ: <span className="font-mono font-bold">dioxide /daɪˈɒk.saɪd/</span> ([x]=/ks/ là 2 PA),{' '}
                  <span className="font-mono font-bold">bipartite /baɪˈpɑː.taɪt/</span> (2 PA [rt]),{' '}
                  <span className="font-mono font-bold">clandestine /klænˈde.stɪn/</span> (2 PA [st]),{' '}
                  <span className="font-mono font-bold">intestine /ɪnˈte.stɪn/</span> (2 PA [st]).
                </p>
              </div>
            )}

            <div className="mt-3 rounded-xl border border-amber-200 bg-amber-50/60 p-3.5 text-xs text-amber-900">
              <strong>Lưu ý riêng cho đuôi [ine] (Bảng ③ · Trang 540):</strong> Đuôi [ine] có 3 cách đọc:{' '}
              <span className="font-mono font-bold">/aɪn/</span> (valentine, endocrine, saturnine),{' '}
              <span className="font-mono font-bold">/iːn/</span> (quarantine, fluorine, nicotine) và{' '}
              <span className="font-mono font-bold">/ɪn/</span> (discipline, determine, medicine, feminine).
            </div>
          </div>

          <ExceptionBox521
            title="3 Từ ngoại lệ Bài 162 (Trang 540)"
            items={B162_EXCEPTIONS}
            accent={accent}
          />

          <PracticeGrid521
            title="Thực hành Bài 162: 60 từ ≥ 3 âm tiết có [i + 1 PA + e] (Trang 539–540)"
            subtitle="Bảng ① & ② luyện [ide, ite, ibe, ime]; Bảng ③ luyện phân biệt 3 âm của đuôi [ine]."
            words={B162_PRACTICE_WORDS}
            accent={accent}
            onDecodeWord={onDecodeWord}
            tableLabels={{
              1: 'Bảng ① · Trang 539 (20 từ)',
              2: 'Bảng ② · Trang 540 (20 từ)',
              3: 'Bảng ③ · Riêng đuôi [ine] (20 từ)',
            }}
            drillChoices={['/aɪn/', '/iːn/', '/ɪn/']}
            drillLabel="Luyện phản xạ đuôi [ine]"
          />
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 8: TRANG 541–542 — BÀI 163 (CHỐT SÁCH!) & QUIZ TỔNG KẾT     */}
      {/* ================================================================= */}
      {activeChapter === 'p541_542' && (
        <div className="space-y-5">
          {/* Book Completion Milestone Banner */}
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-700 text-white">
                  <Award className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-mono text-xs font-bold text-emerald-800">
                    BÀI HỌC CUỐI CÙNG · TRANG 541 – 542 · 100% TRỌN BỘ SÁCH
                  </p>
                  <h3 className="mt-0.5 font-display text-lg font-extrabold text-slate-900">
                    Chúc mừng! Bạn đã chạm đích trọn bộ 13 Phần · 163 Bài (Trang 1 – Trang 542)
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-700">
                    Bài 163 khép lại hệ thống quy luật tiền tố không nhấn với <strong>[be] (/bɪ/)</strong>, hoàn thiện
                    bức tranh tự đánh vần và đọc đúng hàng nghìn từ tiếng Anh không cần tra từ điển.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 3 Rules of prefix [be] */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-semibold text-blue-700">Bài học 163 · Trang 541</p>
            <h3 className="mt-0.5 font-display text-lg font-extrabold text-slate-900">
              3 Quy luật vàng của tiền tố [be] (/bɪ/) ở đầu từ
            </h3>

            <div className="mt-4 grid gap-3 md:grid-cols-3">
              {B163_BE_RULES.map((rule) => (
                <div key={rule.id} className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
                  <p className="font-mono text-xs font-extrabold text-blue-700">{rule.code}</p>
                  <p className="mt-1 font-display text-sm font-bold text-slate-900">{rule.pattern}</p>
                  <p className="mt-1 text-xs font-semibold text-emerald-800">{rule.stress}</p>
                  <p className="mt-2 font-mono text-[11px] leading-relaxed text-slate-600">{rule.sample}</p>
                </div>
              ))}
            </div>
          </div>

          <PracticeGrid521
            title="Thực hành Bài 163: 64 từ có tiền tố [be] (Trang 541–542)"
            subtitle="Bảng ① & ②: 36 từ 2 âm tiết; Bảng ③: 28 từ 3 âm tiết [be]+NA+[ing/er] — 100% nhấn âm tiết thứ 2."
            words={B163_PRACTICE_WORDS}
            accent={accent}
            onDecodeWord={onDecodeWord}
            tableLabels={{
              1: 'Bảng ① · 2 âm tiết (16 từ)',
              2: 'Bảng ② · 2 âm tiết (20 từ)',
              3: 'Từ 3 âm tiết [ing/er] (28 từ)',
            }}
          />

          {/* 15-Second Summary Cheat Sheet for Pages 521–542 */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <h3 className="font-display text-base font-bold text-slate-900">
              Bảng tổng hợp 15 giây (Trang 521 – 542 · Bài 156 – 163)
            </h3>
            <div className="mt-3 overflow-x-auto">
              <table className="w-full min-w-[640px] border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500">
                    <th className="py-2 pr-3 font-semibold">Bài · Trang</th>
                    <th className="py-2 pr-3 font-semibold">Dấu hiệu</th>
                    <th className="py-2 pr-3 font-semibold">Quy luật trọng âm & đọc nhanh</th>
                    <th className="py-2 font-semibold">Từ mẫu & Ngoại lệ cần nhớ</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  <tr>
                    <td className="py-2.5 pr-3 font-mono font-bold text-slate-900 whitespace-nowrap">B156–157 · 521–525</td>
                    <td className="py-2.5 pr-3 font-mono font-bold text-blue-700">[ou], [su/pro/e]+ing</td>
                    <td className="py-2.5 pr-3">3 âm tiết [su, pro, e]+NA+[ing] nhấn âm 2; [ou] chung → /aʊ/, 12 từ → /ʌ/.</td>
                    <td className="py-2.5 font-mono">surround, pronouncing · country, cough</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-3 font-mono font-bold text-slate-900 whitespace-nowrap">B158 · 526–530</td>
                    <td className="py-2.5 pr-3 font-mono font-bold text-blue-700">[ist] & [th]</td>
                    <td className="py-2.5 pr-3">2–3 âm [ist] nhấn âm 1; ≥ 4 âm đếm 1 PA (cách 1) vs 2 PA (ngay trước). [th] 4 dấu hiệu → /ð/, còn lại /θ/.</td>
                    <td className="py-2.5 font-mono">therapist, economist · weather vs bath</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-3 font-mono font-bold text-slate-900 whitespace-nowrap">B159 · 531–533</td>
                    <td className="py-2.5 pr-3 font-mono font-bold text-blue-700">[ary, ory]</td>
                    <td className="py-2.5 pr-3">1 PA → cách 1 âm; 2 PA → ngay trước; [ary/ory] đọc /ə.ri/.</td>
                    <td className="py-2.5 font-mono">category vs anniversary · voluntary</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-3 font-mono font-bold text-slate-900 whitespace-nowrap">B160 · 534–535</td>
                    <td className="py-2.5 pr-3 font-mono font-bold text-blue-700">[ee] & [eer]</td>
                    <td className="py-2.5 pr-3">Nhấn thẳng vào [ee]: [ee]+PA (trừ R) → /iː/; [ee]+[R] → /ɪə/.</td>
                    <td className="py-2.5 font-mono">succeed /səkˈsiːd/ · engineer /ˌen.dʒɪˈnɪə/</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-3 font-mono font-bold text-slate-900 whitespace-nowrap">B161–162 · 536–540</td>
                    <td className="py-2.5 pr-3 font-mono font-bold text-blue-700">[i+1PA+e] & [ice]</td>
                    <td className="py-2.5 pr-3">2 âm tiết nhấn âm 1; ≥ 3 âm tiết: 1 PA cách 1 âm, 2 PA ngay trước. [ine] → /aɪn, iːn, ɪn/.</td>
                    <td className="py-2.5 font-mono">bodice, dioxide, dynamite · police, magazine</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-3 font-mono font-bold text-slate-900 whitespace-nowrap">B163 · 541–542</td>
                    <td className="py-2.5 pr-3 font-mono font-bold text-blue-700">Tiền tố [be]</td>
                    <td className="py-2.5 pr-3">2 âm tiết [be] và 3 âm tiết [be]+NA+[er/ing] luôn nhấn âm 2; [be] → /bɪ/.</td>
                    <td className="py-2.5 font-mono">became, beginner, becoming</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* 8-Question Self-Grading Rapid Quiz */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="font-display text-base font-bold text-slate-900">
                  Kiểm tra phản xạ nhanh Trang 521 – 542 (8 câu tự chấm)
                </h3>
                <p className="mt-0.5 text-xs text-slate-600">
                  Củng cố trọn vẹn Bài 156–163 để hoàn tất hành trình 542 trang sách.
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs font-bold text-slate-700 tabular-nums">
                  Điểm: {rapidScore}/{P521_542_RAPID_QUIZ.length}
                </span>
                {rapidAnswered > 0 && (
                  <button
                    type="button"
                    onClick={() => setRapidPicks({})}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-semibold text-slate-600 hover:bg-slate-50 whitespace-nowrap"
                  >
                    <RotateCcw className="h-3 w-3" />
                    Làm lại
                  </button>
                )}
              </div>
            </div>

            <div className="mt-4 space-y-3">
              {P521_542_RAPID_QUIZ.map((q, idx) => {
                const picked = rapidPicks[q.id];
                const isRight = picked === q.correct;

                return (
                  <div key={q.id} className="rounded-xl border border-slate-200 bg-slate-50/50 p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-xs font-bold text-slate-900">
                        <span className="mr-1.5 font-mono text-blue-700">Câu {idx + 1}.</span>
                        {q.question}
                      </p>
                      <button
                        type="button"
                        onClick={() => speakEnglish(q.word, { accent })}
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap"
                      >
                        <Volume2 className="h-3 w-3 text-blue-700" />
                        Nghe mẫu
                      </button>
                    </div>

                    <div className="mt-3 grid gap-2 sm:grid-cols-2">
                      {q.options.map((opt) => {
                        const chosen = picked === opt;
                        const correctOpt = picked && opt === q.correct;
                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => setRapidPicks((prev) => ({ ...prev, [q.id]: opt }))}
                            className={`rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors ${
                              correctOpt
                                ? 'border-emerald-600 bg-emerald-600 text-white'
                                : chosen && !isRight
                                ? 'border-rose-500 bg-rose-500 text-white'
                                : 'border-slate-200 bg-white text-slate-700 hover:border-blue-300 hover:bg-blue-50/50'
                            }`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>

                    {picked && (
                      <p
                        className={`mt-2.5 text-xs leading-relaxed ${
                          isRight ? 'text-emerald-800' : 'text-rose-800'
                        }`}
                      >
                        <strong>{isRight ? 'Chính xác!' : `Đáp án đúng: ${q.correct}.`}</strong> {q.explain}{' '}
                        <span className="font-mono font-semibold">({q.ipa})</span>
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Prev / Next Chapter Footer */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5">
        <button
          type="button"
          disabled={chapterIdx === 0}
          onClick={() => chapterIdx > 0 && goChapter(CHAPTERS_521_542[chapterIdx - 1].id)}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Chặng trước
        </button>

        {chapterIdx < CHAPTERS_521_542.length - 1 ? (
          <button
            type="button"
            onClick={() => goChapter(CHAPTERS_521_542[chapterIdx + 1].id)}
            className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 whitespace-nowrap"
          >
            Chặng tiếp ({CHAPTERS_521_542[chapterIdx + 1].pages})
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        ) : (
          <button
            type="button"
            onClick={() => onNavigate('quiz')}
            className="inline-flex items-center gap-2 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-800 whitespace-nowrap"
          >
            Luyện tập tổng hợp 13 Phần (Quiz)
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        )}
      </div>
    </div>
  );
}
