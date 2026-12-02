import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Circle,
  GitBranch,
  RotateCcw,
  Search,
  Sparkles,
  Volume2,
} from 'lucide-react';
import {
  B142_EXCEPTIONS,
  B142_EXTRA_RULES,
  B142_PRACTICE_WORDS,
  B143_DUAL_STRESS_PAIRS,
  B143_I_BRANCHES,
  B143_IR_BRANCHES,
  B143_MINDMAP,
  B143_PRACTICE_WORDS,
  B144_IA_IE_IO_IU_BRANCHES,
  B144_MINDMAP,
  B144_PRACTICE_WORDS,
  B145_CH_BRANCHES,
  B145_CH_K_PATTERNS,
  B145_MINDMAP,
  B145_PRACTICE_WORDS,
  B146_CONSONANT_S_BRANCHES,
  B146_MINDMAP,
  B146_PRACTICE_WORDS,
  B147_CONSONANT_C_BRANCHES,
  B147_CONSONANT_N_BRANCHES,
  B147_EXCEPTIONS,
  B147_FINAL_O_VOWELS,
  B147_MINDMAP,
  B147_PRACTICE_WORDS,
  B148_EXCEPTIONS,
  B148_MINDMAP,
  BranchItem474,
  ExceptionWord474,
  MindmapNode474,
  P474_494_RAPID_QUIZ,
  PracticeWord474,
} from '../data/pages474To494Data';
import { Accent, speakEnglish } from '../utils/speech';
import { AppTab } from './Navbar';

interface Pages474To494ViewProps {
  accent: Accent;
  completedChapters: string[];
  onToggleChapter: (chapterId: string) => void;
  onNavigate: (tab: AppTab, lessonId?: string) => void;
  onDecodeWord: (word: string) => void;
  onOpenPages495To520?: () => void;
}

type Chapter474Id =
  | 'p474_475'
  | 'p476_478'
  | 'p479_482'
  | 'p483_485'
  | 'p486_488'
  | 'p489_492'
  | 'p493_494';

const CHAPTERS_474_494: {
  id: Chapter474Id;
  pages: string;
  shortTitle: string;
  subtitle: string;
  partLabel: string;
}[] = [
  {
    id: 'p474_475',
    pages: 'Trang 474 – 475',
    shortTitle: 'Bài 142 (tiếp): Đuôi [x] & 48 từ',
    subtitle: 'Quy luật bổ sung 1 PA vs 2 PA (codex – complex) & 4 ngoại lệ',
    partLabel: 'Phần XII · Nguyên âm [ur]',
  },
  {
    id: 'p476_478',
    pages: 'Trang 476 – 478',
    shortTitle: 'Bài 143: confirm – consider',
    subtitle: 'Tiền tố [con], [ir] vs [i], 4 cặp Danh/Động từ & 36 từ',
    partLabel: 'Phần XII · Nguyên âm [ur]',
  },
  {
    id: 'p479_482',
    pages: 'Trang 479 – 482',
    shortTitle: 'Bài 144: incurious – illustrious',
    subtitle: '[ur] /jʊə/ vs [u] /ʌ/, mẹo "Sài Gòn City" [iou] & 68 từ',
    partLabel: 'Phần XII · Nguyên âm [ur]',
  },
  {
    id: 'p483_485',
    pages: 'Trang 483 – 485',
    shortTitle: 'Bài 145: scholastic – psycho',
    subtitle: 'Sơ đồ [ch] (/tʃ/ · /k/ · /ʃ/), 4 mẫu /k/, [psy] & 40 từ',
    partLabel: 'Phần XII · Nguyên âm [ur]',
  },
  {
    id: 'p486_488',
    pages: 'Trang 486 – 488',
    shortTitle: 'Bài 146: conserving – consorting',
    subtitle: '[con]+NA+[ing], [er] /ɜː/ vs [or] /ɔː/, sơ đồ [s] & 40 từ',
    partLabel: 'Phần XII · Nguyên âm [ur]',
  },
  {
    id: 'p489_492',
    pages: 'Trang 489 – 492',
    shortTitle: 'Bài 147: flamenco – concerto',
    subtitle: '5 quy luật đuôi [o], sơ đồ [n] & [c] gốc Ý /tʃ/ & 46 từ',
    partLabel: 'Phần XII · Nguyên âm [ur]',
  },
  {
    id: 'p493_494',
    pages: 'Trang 493 – 494',
    shortTitle: 'Bài 148: profile – module & Quiz',
    subtitle: 'Bẫy [o] trước [ile] vs [ule], 3 ngoại lệ & Kiểm tra nhanh',
    partLabel: 'Phần XII · Tổng kết Tr. 474–494',
  },
];

// ============================================================================
// REUSABLE SUB-COMPONENTS
// ============================================================================

function MindmapPanel474({
  centerWord,
  centerIpa,
  nodes,
  accent,
}: {
  centerWord: string;
  centerIpa: string;
  nodes: MindmapNode474[];
  accent: Accent;
}) {
  const toneBox: Record<MindmapNode474['tone'], string> = {
    blue: 'border-blue-200 bg-blue-50/70 text-blue-900',
    amber: 'border-amber-200 bg-amber-50/70 text-amber-950',
    emerald: 'border-emerald-200 bg-emerald-50/70 text-emerald-950',
    slate: 'border-slate-200 bg-slate-50 text-slate-900',
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 text-white">
            <GitBranch className="h-5 w-5" />
          </span>
          <div>
            <p className="text-xs font-semibold text-blue-700">Sơ đồ tư duy 4 bước</p>
            <h3 className="font-display text-lg font-extrabold tracking-tight text-slate-900">
              {centerWord}{' '}
              <span className="ml-1.5 font-mono text-sm font-semibold text-blue-700">{centerIpa}</span>
            </h3>
          </div>
        </div>
        <button
          type="button"
          onClick={() => speakEnglish(centerWord.toLowerCase(), { accent })}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 whitespace-nowrap"
        >
          <Volume2 className="h-3.5 w-3.5" />
          Nghe từ mẫu
        </button>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {nodes.map((node) => (
          <div key={node.step} className={`rounded-xl border p-3.5 ${toneBox[node.tone]}`}>
            <p className="font-mono text-xs font-bold tabular-nums opacity-75">
              Nhánh {node.step} · {node.label}
            </p>
            <p className="mt-1.5 text-xs leading-relaxed font-medium">{node.detail}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function BranchExplorer474({
  title,
  subtitle,
  branches,
  accent,
}: {
  title: string;
  subtitle: string;
  branches: BranchItem474[];
  accent: Accent;
}) {
  const [selectedId, setSelectedId] = useState<string>(branches[0].id);
  const current = branches.find((b) => b.id === selectedId) ?? branches[0];

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5">
      <div className="border-b border-slate-100 pb-3">
        <p className="text-xs font-semibold text-blue-700">Sơ đồ phân nhánh tương tác</p>
        <h3 className="mt-0.5 font-display text-lg font-extrabold text-slate-900">{title}</h3>
        <p className="mt-1 text-xs text-slate-600">{subtitle}</p>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {branches.map((br) => {
          const active = br.id === current.id;
          return (
            <button
              key={br.id}
              type="button"
              onClick={() => setSelectedId(br.id)}
              className={`inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-bold transition-colors whitespace-nowrap ${
                active
                  ? 'border-slate-900 bg-slate-900 text-white'
                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 hover:bg-slate-100'
              }`}
            >
              <span className={`font-mono text-sm ${active ? 'text-emerald-300' : 'text-blue-700'}`}>
                {br.phoneme}
              </span>
              <span>{br.label}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50/70 p-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h4 className="text-sm font-bold text-slate-900">{current.label}</h4>
          <span className="font-mono text-sm font-extrabold text-blue-700">Âm đọc: {current.phoneme}</span>
        </div>
        <p className="mt-1.5 text-xs leading-relaxed text-slate-700">{current.rule}</p>

        <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {current.examples.map((ex) => (
            <button
              key={ex.word}
              type="button"
              onClick={() => speakEnglish(ex.word, { accent })}
              className="flex items-center justify-between gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-left transition-colors hover:border-blue-300 hover:bg-blue-50/50"
            >
              <div>
                <p className="text-xs font-bold text-slate-900">
                  {ex.word}{' '}
                  <span className="font-mono text-[11px] font-normal text-slate-500">[{ex.highlight}]</span>
                </p>
                <p className="font-mono text-[11px] text-blue-700">{ex.ipa}</p>
              </div>
              <Volume2 className="h-3.5 w-3.5 shrink-0 text-slate-400" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function ExceptionsPanel474({
  title,
  subtitle,
  items,
  accent,
}: {
  title: string;
  subtitle: string;
  items: ExceptionWord474[];
  accent: Accent;
}) {
  return (
    <div className="rounded-2xl border border-amber-200 bg-amber-50/50 p-5">
      <div className="flex items-start gap-3">
        <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
        <div>
          <h3 className="font-display text-base font-extrabold text-amber-950">{title}</h3>
          <p className="mt-0.5 text-xs text-amber-900/80">{subtitle}</p>
        </div>
      </div>
      <div className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item) => (
          <div
            key={item.word}
            className="flex flex-col justify-between rounded-xl border border-amber-200/80 bg-white p-3.5"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="font-display text-sm font-extrabold text-slate-900">{item.word}</p>
                <p className="font-mono text-xs font-semibold text-amber-800">{item.ipa}</p>
              </div>
              <button
                type="button"
                aria-label={`Nghe ${item.word}`}
                onClick={() => speakEnglish(item.word, { accent })}
                className="rounded-lg border border-slate-200 p-1.5 text-slate-600 transition-colors hover:border-amber-300 hover:bg-amber-50 hover:text-amber-800"
              >
                <Volume2 className="h-3.5 w-3.5" />
              </button>
            </div>
            <p className="mt-2 text-[11px] leading-relaxed text-slate-600">{item.note}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function WordPracticeGrid474({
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
  words: PracticeWord474[];
  accent: Accent;
  onDecodeWord: (word: string) => void;
  tableLabels?: Partial<Record<1 | 2 | 3, string>>;
  drillChoices?: string[];
  drillLabel?: string;
}) {
  const [tableFilter, setTableFilter] = useState<'all' | 1 | 2 | 3>('all');
  const [query, setQuery] = useState('');
  const [drillMode, setDrillMode] = useState(false);
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const hasTable2 = useMemo(() => words.some((w) => w.table === 2), [words]);
  const hasTable3 = useMemo(() => words.some((w) => w.table === 3), [words]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return words.filter((w) => {
      const matchTable = tableFilter === 'all' || w.table === tableFilter;
      const matchQuery =
        !q ||
        w.word.toLowerCase().includes(q) ||
        w.ipa.toLowerCase().includes(q) ||
        w.ruleHint.toLowerCase().includes(q) ||
        w.soundTag.toLowerCase().includes(q);
      return matchTable && matchQuery;
    });
  }, [words, tableFilter, query]);

  const drillEligible = useMemo(() => {
    if (!drillChoices?.length) return [];
    return filtered.filter((w) => drillChoices.includes(w.soundTag));
  }, [filtered, drillChoices]);

  const drillCorrectCount = useMemo(() => {
    return drillEligible.filter((w) => answers[w.word] === w.soundTag).length;
  }, [drillEligible, answers]);

  const drillAnsweredCount = useMemo(() => {
    return drillEligible.filter((w) => Boolean(answers[w.word])).length;
  }, [drillEligible, answers]);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5">
      <div className="flex flex-col justify-between gap-3 border-b border-slate-100 pb-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold text-blue-700">
            Thực hành tương tác · {words.length} từ chuẩn sách
          </p>
          <h3 className="mt-0.5 font-display text-lg font-extrabold text-slate-900">{title}</h3>
          <p className="mt-1 text-xs text-slate-600">{subtitle}</p>
        </div>

        {drillChoices && drillChoices.length > 0 && (
          <button
            type="button"
            onClick={() => {
              setDrillMode((v) => !v);
              setAnswers({});
            }}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-bold transition-colors whitespace-nowrap ${
              drillMode
                ? 'border-blue-600 bg-blue-600 text-white'
                : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700'
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" />
            {drillMode ? 'Đang tự phản xạ (Tắt)' : drillLabel ?? 'Bật chế độ tự phản xạ'}
          </button>
        )}
      </div>

      {/* Filters + Search */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setTableFilter('all')}
            className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
              tableFilter === 'all'
                ? 'border-slate-900 bg-slate-900 text-white'
                : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
            }`}
          >
            Tất cả ({words.length})
          </button>
          {hasTable2 && (
            <>
              <button
                type="button"
                onClick={() => setTableFilter(1)}
                className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                  tableFilter === 1
                    ? 'border-slate-900 bg-slate-900 text-white'
                    : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                }`}
              >
                {tableLabels?.[1] ?? 'Bảng ①'} ({words.filter((w) => w.table === 1).length})
              </button>
              <button
                type="button"
                onClick={() => setTableFilter(2)}
                className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                  tableFilter === 2
                    ? 'border-slate-900 bg-slate-900 text-white'
                    : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                }`}
              >
                {tableLabels?.[2] ?? 'Bảng ②'} ({words.filter((w) => w.table === 2).length})
              </button>
            </>
          )}
          {hasTable3 && (
            <button
              type="button"
              onClick={() => setTableFilter(3)}
              className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                tableFilter === 3
                  ? 'border-slate-900 bg-slate-900 text-white'
                  : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              {tableLabels?.[3] ?? 'Bảng ③'} ({words.filter((w) => w.table === 3).length})
            </button>
          )}
        </div>

        <div className="relative min-w-[200px] flex-1 sm:max-w-xs">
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
            Chế độ tự phản xạ: chọn âm đúng cho từng từ ({drillAnsweredCount}/{drillEligible.length} từ · Đúng{' '}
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
                    <p className="font-display text-sm font-extrabold text-slate-900">{item.word}</p>
                    {(!canDrill || picked) && (
                      <p className="mt-0.5 font-mono text-xs font-semibold text-blue-700">{item.ipa}</p>
                    )}
                  </div>
                  <button
                    type="button"
                    aria-label={`Nghe phát âm ${item.word}`}
                    onClick={() => speakEnglish(item.word, { accent })}
                    className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-600 transition-colors hover:border-blue-300 hover:text-blue-700"
                  >
                    <Volume2 className="h-3.5 w-3.5" />
                  </button>
                </div>

                {canDrill ? (
                  <div className="mt-2.5 space-y-2">
                    <div className="flex flex-wrap gap-1">
                      {drillChoices!.map((choice) => {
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
                                : 'border-slate-200 bg-white text-slate-700 hover:border-blue-300 hover:bg-blue-50'
                            }`}
                          >
                            {choice}
                          </button>
                        );
                      })}
                    </div>
                    {picked && (
                      <p className="text-[11px] leading-relaxed text-slate-600">{item.ruleHint}</p>
                    )}
                  </div>
                ) : (
                  <div className="mt-2 space-y-1">
                    <p className="text-[11px] font-semibold text-slate-500">
                      Âm trọng tâm: <span className="font-mono text-slate-900">{item.soundTag}</span> · Bảng{' '}
                      {item.table === 1 ? '①' : item.table === 2 ? '②' : '③'}
                    </p>
                    <p className="text-[11px] leading-relaxed text-slate-600">{item.ruleHint}</p>
                  </div>
                )}
              </div>

              <div className="mt-2.5 border-t border-slate-200/70 pt-2">
                <button
                  type="button"
                  onClick={() => onDecodeWord(item.word)}
                  className="text-[11px] font-semibold text-blue-700 hover:underline whitespace-nowrap"
                >
                  Mở trong Giải mã từ →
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
// MAIN VIEW: TRANG 474 – 494 (7 CHẶNG)
// ============================================================================

export default function Pages474To494View({
  accent,
  completedChapters,
  onToggleChapter,
  onNavigate,
  onDecodeWord,
  onOpenPages495To520,
}: Pages474To494ViewProps) {
  const [activeChapter, setActiveChapter] = useState<Chapter474Id>('p474_475');

  // Chặng 1: 1 PA vs 2 PA comparator for final [x]
  const [xCase, setXCase] = useState<'1pa' | '2pa'>('1pa');
  // Chặng 2: [ir] vs [i] explorer tab & Danh/Động từ [con] toggle
  const [b143Tab, setB143Tab] = useState<'ir' | 'i'>('ir');
  const [conRole, setConRole] = useState<'noun' | 'verb'>('noun');
  // Chặng 3: incurious vs illustrious comparator
  const [b144Compare, setB144Compare] = useState<'incurious' | 'illustrious'>('incurious');
  // Chặng 6: [n] vs [c] consonant explorer tab
  const [b147Consonant, setB147Consonant] = useState<'n' | 'c'>('c');
  // Chặng 7: [ile] vs [ule] comparator + quiz state
  const [ileUleTab, setIleUleTab] = useState<'ile' | 'ule'>('ile');
  const [rapidPicks, setRapidPicks] = useState<Record<string, string>>({});

  const chapterIdx = CHAPTERS_474_494.findIndex((c) => c.id === activeChapter);
  const currentChapter = CHAPTERS_474_494[chapterIdx];
  const isDone = completedChapters.includes(activeChapter);

  const rapidScore = P474_494_RAPID_QUIZ.filter((q) => rapidPicks[q.id] === q.correct).length;
  const rapidAnswered = Object.keys(rapidPicks).length;

  const activeXRule = B142_EXTRA_RULES.find((r) => r.id === xCase) ?? B142_EXTRA_RULES[0];

  const goChapter = (id: Chapter474Id) => {
    setActiveChapter(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="space-y-6">
      {/* 7-Chapter Navigation Grid */}
      <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
        {CHAPTERS_474_494.map((ch, idx) => {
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
          className={`inline-flex shrink-0 items-center gap-2 rounded-lg border px-4 py-2 text-xs font-bold transition-colors whitespace-nowrap ${
            isDone
              ? 'border-emerald-600 bg-emerald-600 text-white hover:bg-emerald-700'
              : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-900 hover:bg-slate-900 hover:text-white'
          }`}
        >
          <CheckCircle2 className="h-4 w-4" />
          {isDone ? 'Đã nắm chặng này' : 'Đánh dấu đã nắm'}
        </button>
      </div>

      {/* ================================================================= */}
      {/* CHẶNG 1: TRANG 474–475 — BÀI 142 (TIẾP) & THỰC HÀNH ĐUÔI [x]      */}
      {/* ================================================================= */}
      {activeChapter === 'p474_475' && (
        <div className="space-y-5">
          {/* Interactive 1 PA vs 2 PA Switcher */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <p className="text-xs font-semibold text-blue-700">Quy luật bổ sung Trang 474</p>
                <h3 className="mt-0.5 font-display text-lg font-extrabold text-slate-900">
                  Từ 2 âm tiết đuôi [x]: Đếm phụ âm ở giữa để biết âm dài hay âm ngắn!
                </h3>
              </div>
              <div className="inline-flex rounded-lg border border-slate-200 bg-slate-100 p-1">
                <button
                  type="button"
                  onClick={() => setXCase('1pa')}
                  className={`rounded-md px-3 py-1.5 text-xs font-bold transition-colors whitespace-nowrap ${
                    xCase === '1pa' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                  }`}
                >
                  1 phụ âm ở giữa (codex)
                </button>
                <button
                  type="button"
                  onClick={() => setXCase('2pa')}
                  className={`rounded-md px-3 py-1.5 text-xs font-bold transition-colors whitespace-nowrap ${
                    xCase === '2pa' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                  }`}
                >
                  ≥ 2 phụ âm ở giữa (complex)
                </button>
              </div>
            </div>

            <div className="mt-4 grid gap-4 lg:grid-cols-12">
              <div className="rounded-xl border border-blue-200 bg-blue-50/50 p-4 lg:col-span-7">
                <p className="text-xs font-bold text-blue-900">{activeXRule.title}</p>
                <p className="mt-1 font-mono text-xs text-slate-700">{activeXRule.formula}</p>

                <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-5">
                  {activeXRule.mapping.map((m) => (
                    <div
                      key={m.letter}
                      className="rounded-lg border border-slate-200 bg-white p-2.5 text-center"
                    >
                      <p className="font-mono text-xs font-bold text-slate-500">{m.letter}</p>
                      <p className="mt-0.5 font-mono text-xs font-extrabold text-blue-700">{m.sound}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/80 p-4 lg:col-span-5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-xs font-semibold text-slate-500">Ví dụ minh họa sách (Tr. 474)</p>
                    <p className="mt-1 font-display text-xl font-extrabold text-slate-900">
                      {activeXRule.sampleWord}{' '}
                      <span className="font-mono text-sm font-semibold text-slate-500">
                        {activeXRule.samplePart}
                      </span>
                    </p>
                    <p className="font-mono text-sm font-bold text-emerald-700">{activeXRule.sampleIpa}</p>
                  </div>
                  <button
                    type="button"
                    aria-label={`Nghe ${activeXRule.sampleWord}`}
                    onClick={() => speakEnglish(activeXRule.sampleWord, { accent })}
                    className="rounded-lg border border-slate-200 bg-white p-2 text-slate-700 hover:border-blue-300 hover:text-blue-700"
                  >
                    <Volume2 className="h-4 w-4" />
                  </button>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-slate-700">{activeXRule.sampleNote}</p>
              </div>
            </div>
          </div>

          <WordPracticeGrid474
            title="Thực hành Bài 142: 48 từ đuôi [x] (Trang 474 – 475)"
            subtitle="Quan sát 1 phụ âm vs 2 phụ âm ở giữa để chọn đúng âm dài/ngắn của [a, e, i, o, u], và chú ý các cụm [or, er, ur]."
            words={B142_PRACTICE_WORDS}
            accent={accent}
            onDecodeWord={onDecodeWord}
            tableLabels={{ 1: 'Bảng ① (24 từ)', 2: 'Bảng ② (24 từ)' }}
            drillChoices={['/æ/', '/eɪ/', '/iː/', '/ɪ/', '/əʊ/', '/ɒ/', '/ɔː/', '/ɜː/']}
            drillLabel="Luyện phản xạ âm nhấn"
          />

          <ExceptionsPanel474
            title="4 Từ ngoại lệ của quy luật đuôi [x] (Trang 475)"
            subtitle="4 từ này KHÔNG nhấn âm 1 mà nhấn sang âm tiết sau — cần ghi nhớ riêng để không đọc nhầm:"
            items={B142_EXCEPTIONS}
            accent={accent}
          />
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 2: TRANG 476–478 — BÀI 143: confirm – consider              */}
      {/* ================================================================= */}
      {activeChapter === 'p476_478' && (
        <div className="space-y-5">
          {/* Stress Rule Card for [con] */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-semibold text-blue-700">Quy luật trọng âm tiền tố [con] · Trang 476</p>
            <h3 className="mt-0.5 font-display text-lg font-extrabold text-slate-900">
              2 mẫu dấu hiệu [con] giúp xác định ngay trọng âm ở âm tiết thứ 2
            </h3>
            <div className="mt-4 grid gap-3 md:grid-cols-2">
              <div className="rounded-xl border border-blue-200 bg-blue-50/50 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold text-blue-900">Quy luật 1: Từ 2 âm tiết có [con] ở đầu</p>
                    <p className="mt-1 font-display text-lg font-extrabold text-slate-900">
                      confirm <span className="font-mono text-sm text-blue-700">/kənˈfɜːm/</span>
                    </p>
                  </div>
                  <button
                    type="button"
                    aria-label="Nghe confirm"
                    onClick={() => speakEnglish('confirm', { accent })}
                    className="rounded-lg border border-blue-200 bg-white p-2 text-blue-700 hover:bg-blue-50"
                  >
                    <Volume2 className="h-4 w-4" />
                  </button>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-700">
                  Nhấn âm thứ 2 <span className="font-mono font-bold">[firm]</span>. Vì sau{' '}
                  <span className="font-mono font-bold">[ir]</span> là phụ âm <span className="font-mono">[m]</span> →{' '}
                  <span className="font-mono font-bold text-blue-700">[ir] đọc /ɜː/</span>.
                </p>
              </div>

              <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold text-emerald-900">
                      Quy luật 2: Từ 3 âm tiết [con] + NA + [er]
                    </p>
                    <p className="mt-1 font-display text-lg font-extrabold text-slate-900">
                      consider <span className="font-mono text-sm text-emerald-800">/kənˈsɪ.də/</span>
                    </p>
                  </div>
                  <button
                    type="button"
                    aria-label="Nghe consider"
                    onClick={() => speakEnglish('consider', { accent })}
                    className="rounded-lg border border-emerald-200 bg-white p-2 text-emerald-700 hover:bg-emerald-50"
                  >
                    <Volume2 className="h-4 w-4" />
                  </button>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-700">
                  Nhấn âm thứ 2 <span className="font-mono font-bold">[si]</span>. Vì{' '}
                  <span className="font-mono font-bold">[i]</span> không thuộc nhóm /aɪ/ →{' '}
                  <span className="font-mono font-bold text-emerald-800">[i] đọc ngắn /ɪ/</span>.
                </p>
              </div>
            </div>
          </div>

          {/* Interactive [ir] vs [i] Branch Explorer */}
          <div className="space-y-3">
            <div className="inline-flex rounded-lg border border-slate-200 bg-white p-1">
              <button
                type="button"
                onClick={() => setB143Tab('ir')}
                className={`rounded-md px-3.5 py-1.5 text-xs font-bold transition-colors whitespace-nowrap ${
                  b143Tab === 'ir' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                3 Trường hợp của [ir] (confirm)
              </button>
              <button
                type="button"
                onClick={() => setB143Tab('i')}
                className={`rounded-md px-3.5 py-1.5 text-xs font-bold transition-colors whitespace-nowrap ${
                  b143Tab === 'i' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                3 Trường hợp của [i] (consider)
              </button>
            </div>

            {b143Tab === 'ir' ? (
              <BranchExplorer474
                title="Quy luật đọc cụm nguyên âm [ir] (Trang 476)"
                subtitle="Chỉ cần nhìn phía sau [ir] là phụ âm, cuối từ hay nguyên âm để chốt ngay /ɜː/ hay /aɪə/."
                branches={B143_IR_BRANCHES}
                accent={accent}
              />
            ) : (
              <BranchExplorer474
                title="Quy luật đọc nguyên âm [i] nhấn trọng âm (Trang 477)"
                subtitle="Kiểm tra nhanh 2 điều kiện đọc /aɪ/; không khớp thì mặc định đọc ngắn /ɪ/."
                branches={B143_I_BRANCHES}
                accent={accent}
              />
            )}
          </div>

          <MindmapPanel474
            centerWord="CONFIRM"
            centerIpa="/kənˈfɜːm/"
            nodes={B143_MINDMAP}
            accent={accent}
          />

          {/* 4 Dual-Stress Pairs (Danh từ vs Động từ · Tr. 477) */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <p className="text-xs font-semibold text-blue-700">Từ có 2 cách đọc · Trang 477</p>
                <h3 className="mt-0.5 font-display text-lg font-extrabold text-slate-900">
                  4 cặp [con-] kinh điển: Danh từ nhấn âm 1 · Động từ nhấn âm 2
                </h3>
              </div>
              <div className="inline-flex rounded-lg border border-slate-200 bg-slate-100 p-1">
                <button
                  type="button"
                  onClick={() => setConRole('noun')}
                  className={`rounded-md px-3 py-1.5 text-xs font-bold transition-colors whitespace-nowrap ${
                    conRole === 'noun' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                  }`}
                >
                  Danh từ [n] · /ˈkɒn.../
                </button>
                <button
                  type="button"
                  onClick={() => setConRole('verb')}
                  className={`rounded-md px-3 py-1.5 text-xs font-bold transition-colors whitespace-nowrap ${
                    conRole === 'verb' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                  }`}
                >
                  Động từ [v] · /kənˈ.../
                </button>
              </div>
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {B143_DUAL_STRESS_PAIRS.map((pair) => {
                const activeIpa = conRole === 'noun' ? pair.nounIpa : pair.verbIpa;
                const activeMeaning = conRole === 'noun' ? pair.meaningNoun : pair.meaningVerb;
                return (
                  <div
                    key={pair.word}
                    className={`rounded-xl border p-3.5 transition-colors ${
                      conRole === 'noun'
                        ? 'border-blue-200 bg-blue-50/40'
                        : 'border-emerald-200 bg-emerald-50/40'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="font-display text-base font-extrabold text-slate-900">
                          {pair.word}{' '}
                          <span className="font-mono text-xs font-semibold text-slate-500">
                            [{conRole === 'noun' ? 'n' : 'v'}]
                          </span>
                        </p>
                        <p
                          className={`mt-0.5 font-mono text-xs font-bold ${
                            conRole === 'noun' ? 'text-blue-700' : 'text-emerald-800'
                          }`}
                        >
                          {activeIpa}
                        </p>
                      </div>
                      <button
                        type="button"
                        aria-label={`Nghe ${pair.word}`}
                        onClick={() => speakEnglish(pair.word, { accent })}
                        className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-600 hover:text-blue-700"
                      >
                        <Volume2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <p className="mt-2 text-xs text-slate-700">{activeMeaning}</p>
                    <p className="mt-1.5 font-mono text-[11px] text-slate-500">
                      {conRole === 'noun' ? `Động từ: ${pair.verbIpa}` : `Danh từ: ${pair.nounIpa}`}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          <WordPracticeGrid474
            title="Thực hành Bài 143: 36 từ tiền tố [con] (Trang 478)"
            subtitle="Bảng ① gồm 20 từ 2 âm tiết (chú ý convex nhấn âm 1 do đuôi [x]); Bảng ② gồm 16 từ 3 âm tiết mẫu [con]+NA+[er/or]."
            words={B143_PRACTICE_WORDS}
            accent={accent}
            onDecodeWord={onDecodeWord}
            tableLabels={{ 1: 'Bảng ① · 2 âm tiết (20 từ)', 2: 'Bảng ② · [con]+NA+[er] (16 từ)' }}
            drillChoices={['/ɜː/', '/ɔː/', '/ɪ/', '/aɪ/', '/e/', '/ʌ/', '/iː/', '/əʊ/']}
            drillLabel="Luyện phản xạ âm nhấn"
          />
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 3: TRANG 479–482 — BÀI 144: incurious – illustrious         */}
      {/* ================================================================= */}
      {activeChapter === 'p479_482' && (
        <div className="space-y-5">
          {/* Interactive incurious vs illustrious Comparator */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <p className="text-xs font-semibold text-blue-700">So sánh cốt lõi Trang 479 – 480</p>
                <h3 className="mt-0.5 font-display text-lg font-extrabold text-slate-900">
                  Cùng có đuôi [iou] nhấn ngay trước nó: [ur] → /jʊə/ vs [u] → /ʌ/
                </h3>
              </div>
              <div className="inline-flex rounded-lg border border-slate-200 bg-slate-100 p-1">
                <button
                  type="button"
                  onClick={() => setB144Compare('incurious')}
                  className={`rounded-md px-3 py-1.5 text-xs font-bold transition-colors whitespace-nowrap ${
                    b144Compare === 'incurious' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                  }`}
                >
                  incurious ([ur] → /jʊə/)
                </button>
                <button
                  type="button"
                  onClick={() => setB144Compare('illustrious')}
                  className={`rounded-md px-3 py-1.5 text-xs font-bold transition-colors whitespace-nowrap ${
                    b144Compare === 'illustrious' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                  }`}
                >
                  illustrious ([u] → /ʌ/)
                </button>
              </div>
            </div>

            {b144Compare === 'incurious' ? (
              <div className="mt-4 grid gap-4 md:grid-cols-2">
                <div className="rounded-xl border border-blue-200 bg-blue-50/50 p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-display text-xl font-extrabold text-slate-900">incurious</p>
                      <p className="font-mono text-sm font-bold text-blue-700">/ɪnˈkjʊə.ri.əs/</p>
                    </div>
                    <button
                      type="button"
                      aria-label="Nghe incurious"
                      onClick={() => speakEnglish('incurious', { accent })}
                      className="rounded-lg border border-blue-200 bg-white p-2 text-blue-700 hover:bg-blue-50"
                    >
                      <Volume2 className="h-4 w-4" />
                    </button>
                  </div>
                  <ul className="mt-3 space-y-1.5 text-xs text-slate-700">
                    <li>
                      • Trọng âm rơi ngay trước <span className="font-mono font-bold">[iou]</span> là âm{' '}
                      <span className="font-mono font-bold">[cur]</span>.
                    </li>
                    <li>
                      • Sau <span className="font-mono font-bold">[u]</span> có phụ âm{' '}
                      <span className="font-mono font-bold">[r]</span> + nguyên âm <span className="font-mono">[i]</span>{' '}
                      → áp dụng quy luật <span className="font-mono font-bold text-blue-700">[ur] đọc /jʊə/</span>.
                    </li>
                    <li>
                      • Ghép từng bước:{' '}
                      <span className="font-mono font-semibold">/ˈkjʊə/ → /ˈkjʊə.ri.əs/ → /ɪnˈkjʊə.ri.əs/</span>.
                    </li>
                  </ul>
                </div>

                <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-4">
                  <p className="text-xs font-bold text-slate-900">Mẹo nhớ vàng "Sài Gòn City" (Trang 480)</p>
                  <p className="mt-2 text-xs leading-relaxed text-slate-700">
                    Bộ 4 phụ âm <span className="font-mono font-bold text-blue-700">[s, g, c, t]</span> viết tắt dễ nhớ
                    là <strong>Sài Gòn City</strong>:
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-slate-700">
                    • Đứng sau <strong>[s, g, c, t]</strong> → <span className="font-mono font-bold">[iou]</span> gộp 1 âm{' '}
                    <span className="font-mono font-bold text-emerald-700">/ə/</span> (ví dụ: precious, surreptitious).
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-700">
                    • Đứng sau phụ âm khác (như <strong>[r]</strong> trong <em>incurious</em>) → tách 2 âm{' '}
                    <span className="font-mono font-bold text-blue-700">/i.ə/</span>!
                  </p>
                </div>
              </div>
            ) : (
              <div className="mt-4 grid gap-4 md:grid-cols-2">
                <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-display text-xl font-extrabold text-slate-900">illustrious</p>
                      <p className="font-mono text-sm font-bold text-emerald-800">/ɪˈlʌs.tri.əs/</p>
                    </div>
                    <button
                      type="button"
                      aria-label="Nghe illustrious"
                      onClick={() => speakEnglish('illustrious', { accent })}
                      className="rounded-lg border border-emerald-200 bg-white p-2 text-emerald-700 hover:bg-emerald-50"
                    >
                      <Volume2 className="h-4 w-4" />
                    </button>
                  </div>
                  <ul className="mt-3 space-y-1.5 text-xs text-slate-700">
                    <li>
                      • Trọng âm rơi ngay trước <span className="font-mono font-bold">[iou]</span> là âm{' '}
                      <span className="font-mono font-bold">[lu]</span>.
                    </li>
                    <li>
                      • Sau <span className="font-mono font-bold">[u]</span> KHÔNG phải [r] mà là cụm 3 phụ âm{' '}
                      <span className="font-mono font-bold">[str]</span> → áp dụng quy luật{' '}
                      <span className="font-mono font-bold text-emerald-800">[u] + ≥ 2 PA đọc /ʌ/</span>.
                    </li>
                    <li>
                      • Ghép từng bước:{' '}
                      <span className="font-mono font-semibold">/ˈlʌ/ → /ˈlʌs.tri.əs/ → /ɪˈlʌs.tri.əs/</span>.
                    </li>
                  </ul>
                </div>

                <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-4">
                  <p className="text-xs font-bold text-slate-900">Vì sao [iou] vẫn đọc /i.ə/ ở illustrious?</p>
                  <p className="mt-2 text-xs leading-relaxed text-slate-700">
                    Nhìn sát chữ đứng NGAY TRƯỚC <span className="font-mono font-bold">[iou]</span> trong{' '}
                    <span className="font-mono font-bold">illustrious</span>: đó là chữ{' '}
                    <span className="font-mono font-bold text-blue-700">[r]</span> (không phải [s, g, c, t]).
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-slate-700">
                    Vì vậy <span className="font-mono font-bold">[trious]</span> đọc thành{' '}
                    <span className="font-mono font-bold text-emerald-800">/tri.əs/</span> (2 âm tiết tách bạch)!
                  </p>
                </div>
              </div>
            )}
          </div>

          <BranchExplorer474
            title="Sơ đồ 3 nhánh cụm [ia, ie, io, iu, iou] (Trang 480)"
            subtitle="Ghi nhớ cụm 4 chữ cái 'Sài Gòn City' [s, g, c, t] để phân biệt ngay /ə/ (1 âm) và /i.ə/ (2 âm)."
            branches={B144_IA_IE_IO_IU_BRANCHES}
            accent={accent}
          />

          <MindmapPanel474
            centerWord="INCURIOUS"
            centerIpa="/ɪnˈkjʊə.ri.əs/"
            nodes={B144_MINDMAP}
            accent={accent}
          />

          <WordPracticeGrid474
            title="Thực hành Bài 144: 68 từ tổng hợp [ur], [u]+[le] & [ur]+[iou] (Trang 481 – 482)"
            subtitle="Trọn bộ 3 bảng từ lớn: phân biệt nhanh [ur]+PA (/ɜː/), [ur]+NA (/jʊə/), [u]+2 PA (/ʌ/) và bẫy [rr] kép (surreptitious)."
            words={B144_PRACTICE_WORDS}
            accent={accent}
            onDecodeWord={onDecodeWord}
            tableLabels={{
              1: 'Bảng ① · [ur] (20 từ)',
              2: 'Bảng ② · [u/ur]+[le] (20 từ)',
              3: 'Bảng ③ · Nâng cao (28 từ)',
            }}
            drillChoices={['/ɜː/', '/jʊə/', '/ʊə/', '/ʌ/', '/juː/']}
            drillLabel="Luyện phân biệt /ɜː/ · /jʊə/ · /ʌ/"
          />
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 4: TRANG 483–485 — BÀI 145: scholastic – psycho             */}
      {/* ================================================================= */}
      {activeChapter === 'p483_485' && (
        <div className="space-y-5">
          {/* Core Pair + 4 Gold Patterns for [ch] -> /k/ */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-semibold text-blue-700">Bài học 145 · Trang 483 – 484</p>
            <h3 className="mt-0.5 font-display text-lg font-extrabold text-slate-900">
              Cặp từ mẫu scholastic – psycho & 4 dấu hiệu vàng nhận ra [ch] → /k/
            </h3>

            <div className="mt-4 grid gap-3 md:grid-cols-2">
              <div className="rounded-xl border border-blue-200 bg-blue-50/50 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-display text-lg font-extrabold text-slate-900">scholastic</p>
                    <p className="font-mono text-xs font-bold text-blue-700">/skəˈlæs.tɪk/</p>
                  </div>
                  <button
                    type="button"
                    aria-label="Nghe scholastic"
                    onClick={() => speakEnglish('scholastic', { accent })}
                    className="rounded-lg border border-blue-200 bg-white p-1.5 text-blue-700"
                  >
                    <Volume2 className="h-4 w-4" />
                  </button>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-700">
                  • Đuôi <span className="font-mono font-bold">[ic]</span> → nhấn ngay trước nó là{' '}
                  <span className="font-mono font-bold">[las]</span> (<span className="font-mono">[a] → /æ/</span>).
                  <br />• Đầu từ có mẫu <span className="font-mono font-bold text-blue-700">[sch]</span> →{' '}
                  <span className="font-mono font-bold">[ch] đọc /k/</span> →{' '}
                  <span className="font-mono">/ˈlæs/ → /skəˈlæs.tɪk/</span>.
                </p>
              </div>

              <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-display text-lg font-extrabold text-slate-900">psycho</p>
                    <p className="font-mono text-xs font-bold text-emerald-800">/ˈsaɪ.kəʊ/</p>
                  </div>
                  <button
                    type="button"
                    aria-label="Nghe psycho"
                    onClick={() => speakEnglish('psycho', { accent })}
                    className="rounded-lg border border-emerald-200 bg-white p-1.5 text-emerald-700"
                  >
                    <Volume2 className="h-4 w-4" />
                  </button>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-700">
                  • Đuôi <span className="font-mono font-bold">[o]</span> → nhấn ngay trước [o] là{' '}
                  <span className="font-mono font-bold">[psy]</span> (quy luật đặc biệt:{' '}
                  <span className="font-mono font-bold text-emerald-800">[psy] luôn đọc /saɪ/</span>, câm [p]).
                  <br />• Có mẫu <span className="font-mono font-bold">[y] + [ch]</span> →{' '}
                  <span className="font-mono font-bold">[ch] đọc /k/</span> →{' '}
                  <span className="font-mono">/ˈsaɪ/ → /ˈsaɪ.kəʊ/</span>.
                </p>
              </div>
            </div>

            {/* 4 Gold Patterns */}
            <div className="mt-4">
              <p className="text-xs font-bold text-slate-900">
                4 Dấu hiệu vàng nhận ra ngay [ch] đọc /k/ (Trang 484):
              </p>
              <div className="mt-2 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
                {B145_CH_K_PATTERNS.map((p) => (
                  <div key={p.num} className="rounded-xl border border-slate-200 bg-slate-50/80 p-3">
                    <p className="font-mono text-xs font-extrabold text-blue-700">
                      Mẫu {p.num}: {p.pattern} → {p.ipa}
                    </p>
                    <p className="mt-1 text-xs text-slate-600">{p.sample}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <BranchExplorer474
            title="Sơ đồ 3 nhánh Phụ âm [ch] (Trang 484)"
            subtitle="So sánh quy luật chung (/tʃ/), 4 mẫu gốc Hy Lạp (/k/) và nhóm gốc tiếng Pháp (/ʃ/)."
            branches={B145_CH_BRANCHES}
            accent={accent}
          />

          <MindmapPanel474
            centerWord="SCHOLASTIC"
            centerIpa="/skəˈlæs.tɪk/"
            nodes={B145_MINDMAP}
            accent={accent}
          />

          <WordPracticeGrid474
            title="Thực hành Bài 145: 40 từ luyện phụ âm [ch] (Trang 485)"
            subtitle="Hầu hết là nhóm gốc Hy Lạp đọc /k/ — thử tìm đúng 1 từ 'ẩn mình' đọc /tʃ/ ở Bảng ② (artichoke)!"
            words={B145_PRACTICE_WORDS}
            accent={accent}
            onDecodeWord={onDecodeWord}
            tableLabels={{ 1: 'Bảng ① (20 từ)', 2: 'Bảng ② (20 từ)' }}
            drillChoices={['/k/', '/tʃ/']}
            drillLabel="Luyện săn âm [ch]: /k/ hay /tʃ/?"
          />
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 5: TRANG 486–488 — BÀI 146: conserving – consorting         */}
      {/* ================================================================= */}
      {activeChapter === 'p486_488' && (
        <div className="space-y-5">
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-semibold text-blue-700">Bài học 146 · Trang 486 – 487</p>
            <h3 className="mt-0.5 font-display text-lg font-extrabold text-slate-900">
              Mẫu [con] + NA + [ing]: Phân biệt [er] → /ɜː/ và [or] → /ɔː/
            </h3>

            <div className="mt-4 grid gap-3 md:grid-cols-2">
              <div className="rounded-xl border border-blue-200 bg-blue-50/50 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-display text-lg font-extrabold text-slate-900">conserving</p>
                    <p className="font-mono text-xs font-bold text-blue-700">/kənˈsɜː.vɪŋ/</p>
                  </div>
                  <button
                    type="button"
                    aria-label="Nghe conserving"
                    onClick={() => speakEnglish('conserving', { accent })}
                    className="rounded-lg border border-blue-200 bg-white p-1.5 text-blue-700"
                  >
                    <Volume2 className="h-4 w-4" />
                  </button>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-700">
                  • Trọng âm ở âm tiết thứ 2 <span className="font-mono font-bold">[ser]</span>.
                  <br />• <span className="font-mono font-bold">[er]</span> + phụ âm [v] (trừ R) →{' '}
                  <span className="font-mono font-bold text-blue-700">/ɜː/</span>.
                  <br />• Ghép bước: <span className="font-mono">/ˈsɜː/ → /ˈsɜː.vɪŋ/ → /kənˈsɜː.vɪŋ/</span>.
                </p>
              </div>

              <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-display text-lg font-extrabold text-slate-900">consorting</p>
                    <p className="font-mono text-xs font-bold text-emerald-800">/kənˈsɔː.tɪŋ/</p>
                  </div>
                  <button
                    type="button"
                    aria-label="Nghe consorting"
                    onClick={() => speakEnglish('consorting', { accent })}
                    className="rounded-lg border border-emerald-200 bg-white p-1.5 text-emerald-700"
                  >
                    <Volume2 className="h-4 w-4" />
                  </button>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-700">
                  • Trọng âm ở âm tiết thứ 2 <span className="font-mono font-bold">[sor]</span>.
                  <br />• <span className="font-mono font-bold">[or]</span> không đứng sau [w] →{' '}
                  <span className="font-mono font-bold text-emerald-800">/ɔː/</span>.
                  <br />• Ghép bước: <span className="font-mono">/ˈsɔː/ → /ˈsɔː.tɪŋ/ → /kənˈsɔː.tɪŋ/</span>.
                </p>
              </div>
            </div>
          </div>

          <BranchExplorer474
            title="Sơ đồ 4 nhánh Phụ âm [s] (Trang 487)"
            subtitle="Xác định chính xác khi nào [s] đọc /ʃ/, /ʒ/, /z/ hay giữ nguyên /s/."
            branches={B146_CONSONANT_S_BRANCHES}
            accent={accent}
          />

          <MindmapPanel474
            centerWord="CONSERVING"
            centerIpa="/kənˈsɜː.vɪŋ/"
            nodes={B146_MINDMAP}
            accent={accent}
          />

          <WordPracticeGrid474
            title="Thực hành Bài 146: 40 động từ dạng [con-...-ing] (Trang 488)"
            subtitle="Tất cả 40 từ đều nhấn âm tiết thứ 2 — luyện phản xạ nhanh giữa [er] (/ɜː/), [or] (/ɔː/), [e, i, o, u] dài và ngắn!"
            words={B146_PRACTICE_WORDS}
            accent={accent}
            onDecodeWord={onDecodeWord}
            tableLabels={{ 1: 'Bảng ① · Nhóm [e, er, ea] (20 từ)', 2: 'Bảng ② · Nhóm [u, o, or, ir, i] (20 từ)' }}
            drillChoices={['/ɜː/', '/ɔː/', '/iː/', '/e/', '/uː/', '/ʌ/', '/əʊ/', '/ɒ/']}
            drillLabel="Luyện phản xạ âm nhấn"
          />
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 6: TRANG 489–492 — BÀI 147: flamenco – concerto             */}
      {/* ================================================================= */}
      {activeChapter === 'p489_492' && (
        <div className="space-y-5">
          {/* 5-Vowel Rule for Final [o] */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-semibold text-blue-700">Bài học 147 · Trang 489 – 490</p>
            <h3 className="mt-0.5 font-display text-lg font-extrabold text-slate-900">
              Từ có [o] ở cuối: Nhấn ngay trước [o] & [o] cuối luôn đọc /əʊ/
            </h3>
            <p className="mt-1 text-xs text-slate-600">
              Trọn bộ 5 nguyên âm đứng ngay trước đuôi [o] khi được nhấn trọng âm (và cụm [er]+PA → /ɜː/):
            </p>

            <div className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
              {B147_FINAL_O_VOWELS.map((v) => (
                <div key={v.letter} className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5">
                  <div className="flex items-baseline justify-between">
                    <span className="font-mono text-sm font-extrabold text-slate-900">{v.letter}</span>
                    <span className="font-mono text-xs font-bold text-blue-700">{v.ipa}</span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-700">{v.rule}</p>
                  <p className="mt-1.5 font-mono text-[11px] text-slate-500">{v.example}</p>
                </div>
              ))}
            </div>

            {/* Pair comparison flamenco vs concerto */}
            <div className="mt-4 grid gap-3 md:grid-cols-2">
              <div className="rounded-xl border border-blue-200 bg-blue-50/50 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-display text-lg font-extrabold text-slate-900">flamenco</p>
                    <p className="font-mono text-xs font-bold text-blue-700">/fləˈmeŋ.kəʊ/</p>
                  </div>
                  <button
                    type="button"
                    aria-label="Nghe flamenco"
                    onClick={() => speakEnglish('flamenco', { accent })}
                    className="rounded-lg border border-blue-200 bg-white p-1.5 text-blue-700"
                  >
                    <Volume2 className="h-4 w-4" />
                  </button>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-700">
                  Nhấn <span className="font-mono font-bold">[men]</span>: <span className="font-mono">[e] → /e/</span>;
                  vì <span className="font-mono">[c]</span> đọc <span className="font-mono">/k/</span> nên{' '}
                  <span className="font-mono font-bold text-blue-700">[n] trước /k/ đọc /ŋ/</span> →{' '}
                  <span className="font-mono">/ˈmeŋ/ → /ˈmeŋ.kəʊ/ → /fləˈmeŋ.kəʊ/</span>.
                </p>
              </div>

              <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-display text-lg font-extrabold text-slate-900">concerto</p>
                    <p className="font-mono text-xs font-bold text-emerald-800">/kənˈtʃɜː.təʊ/</p>
                  </div>
                  <button
                    type="button"
                    aria-label="Nghe concerto"
                    onClick={() => speakEnglish('concerto', { accent })}
                    className="rounded-lg border border-emerald-200 bg-white p-1.5 text-emerald-700"
                  >
                    <Volume2 className="h-4 w-4" />
                  </button>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-700">
                  Nhấn <span className="font-mono font-bold">[cer]</span>: <span className="font-mono">[er]+PA → /ɜː/</span>;
                  vì là từ gốc tiếng Ý →{' '}
                  <span className="font-mono font-bold text-emerald-800">[c] đọc /tʃ/</span> →{' '}
                  <span className="font-mono">/ˈtʃɜː/ → /ˈtʃɜː.təʊ/ → /kənˈtʃɜː.təʊ/</span>.
                </p>
              </div>
            </div>
          </div>

          {/* Interactive Consonant [c] vs [n] Switcher */}
          <div className="space-y-3">
            <div className="inline-flex rounded-lg border border-slate-200 bg-white p-1">
              <button
                type="button"
                onClick={() => setB147Consonant('c')}
                className={`rounded-md px-3.5 py-1.5 text-xs font-bold transition-colors whitespace-nowrap ${
                  b147Consonant === 'c' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Sơ đồ Phụ âm [c] · 4 nhánh (gốc Ý /tʃ/)
              </button>
              <button
                type="button"
                onClick={() => setB147Consonant('n')}
                className={`rounded-md px-3.5 py-1.5 text-xs font-bold transition-colors whitespace-nowrap ${
                  b147Consonant === 'n' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Sơ đồ Phụ âm [n] · 3 nhánh (/ŋ/ vs /n/)
              </button>
            </div>

            {b147Consonant === 'c' ? (
              <BranchExplorer474
                title="Sơ đồ 4 nhánh Phụ âm [c] (Trang 490)"
                subtitle="Đặc biệt chú ý Nhánh 4: một số từ âm nhạc, ẩm thực gốc tiếng Ý đọc [c/cc] là /tʃ/ (concerto, cello, cappuccino)."
                branches={B147_CONSONANT_C_BRANCHES}
                accent={accent}
              />
            ) : (
              <BranchExplorer474
                title="Sơ đồ 3 nhánh Phụ âm [n] (Trang 490)"
                subtitle="[n] biến thành /ŋ/ khi đứng trước chữ [k] hoặc trước âm /ɡ, k/ trong phiên âm (flamenco, mango, bingo, flamingo)."
                branches={B147_CONSONANT_N_BRANCHES}
                accent={accent}
              />
            )}
          </div>

          <MindmapPanel474
            centerWord="CONCERTO"
            centerIpa="/kənˈtʃɜː.təʊ/"
            nodes={B147_MINDMAP}
            accent={accent}
          />

          <WordPracticeGrid474
            title="Thực hành Bài 147: 46 từ đuôi [o] (Trang 491 – 492)"
            subtitle="Đầy đủ Bảng ① (20 từ), Bảng ② (20 từ) và Bảng ③ (6 từ 3–4 âm tiết). Nhấn ngay trước [o] và luôn khép bằng /əʊ/!"
            words={B147_PRACTICE_WORDS}
            accent={accent}
            onDecodeWord={onDecodeWord}
            tableLabels={{
              1: 'Bảng ① (20 từ)',
              2: 'Bảng ② (20 từ)',
              3: 'Bảng ③ · Từ dài (6 từ)',
            }}
            drillChoices={['/æ/', '/e/', '/iː/', '/ɪ/', '/ɑː/', '/ɜː/', '/uː/', '/ʌ/']}
            drillLabel="Luyện phản xạ nguyên âm trước [o]"
          />

          <ExceptionsPanel474
            title="4 Từ ngoại lệ đuôi [o] nhấn cách [o] 1 âm tiết (Trang 492)"
            subtitle="Bốn từ cực kỳ phổ biến nhấn âm tiết đầu tiên thay vì ngay trước [o]:"
            items={B147_EXCEPTIONS}
            accent={accent}
          />
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 7: TRANG 493–494 — BÀI 148: profile – module & QUIZ         */}
      {/* ================================================================= */}
      {activeChapter === 'p493_494' && (
        <div className="space-y-5">
          {/* Interactive [ile] vs [ule] Trap Comparator */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <p className="text-xs font-semibold text-blue-700">Bài học 148 · Trang 493 – 494</p>
                <h3 className="mt-0.5 font-display text-lg font-extrabold text-slate-900">
                  Cạm bẫy đối lập: [o] trước đuôi [ile] vs [o] trước đuôi [ule]
                </h3>
              </div>
              <div className="inline-flex rounded-lg border border-slate-200 bg-slate-100 p-1">
                <button
                  type="button"
                  onClick={() => setIleUleTab('ile')}
                  className={`rounded-md px-3 py-1.5 text-xs font-bold transition-colors whitespace-nowrap ${
                    ileUleTab === 'ile' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                  }`}
                >
                  Đuôi [ile] (profile)
                </button>
                <button
                  type="button"
                  onClick={() => setIleUleTab('ule')}
                  className={`rounded-md px-3 py-1.5 text-xs font-bold transition-colors whitespace-nowrap ${
                    ileUleTab === 'ule' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                  }`}
                >
                  Đuôi [ule] (module)
                </button>
              </div>
            </div>

            {ileUleTab === 'ile' ? (
              <div className="mt-4 grid gap-4 md:grid-cols-2">
                <div className="rounded-xl border border-blue-200 bg-blue-50/50 p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-display text-xl font-extrabold text-slate-900">profile</p>
                      <p className="font-mono text-sm font-bold text-blue-700">/ˈprəʊ.faɪl/</p>
                    </div>
                    <button
                      type="button"
                      aria-label="Nghe profile"
                      onClick={() => speakEnglish('profile', { accent })}
                      className="rounded-lg border border-blue-200 bg-white p-2 text-blue-700 hover:bg-blue-50"
                    >
                      <Volume2 className="h-4 w-4" />
                    </button>
                  </div>
                  <ul className="mt-3 space-y-1.5 text-xs text-slate-700">
                    <li>
                      • <strong>Trọng âm</strong>: Từ 2 âm tiết đuôi <span className="font-mono font-bold">[ile]</span> →
                      nhấn âm đầu tiên <span className="font-mono font-bold">[pro]</span>.
                    </li>
                    <li>
                      • <strong>Âm [o]</strong>: Trước <span className="font-mono font-bold">[ile]</span> phải ĐẾM phụ âm:
                      <strong className="text-blue-700"> 1 PA → /əʊ/</strong>; 2 PA → /ɒ/. Ở <em>profile</em> có 1 PA [f] →{' '}
                      <span className="font-mono font-bold">/ˈprəʊ/</span>.
                    </li>
                    <li>
                      • <strong>Đuôi [ile]</strong>: Đọc <span className="font-mono font-bold">/aɪl/</span> (thêm dấu huyền
                      vào /aɪ/ vì không nhấn).
                    </li>
                  </ul>
                </div>

                <div className="flex flex-col justify-center rounded-xl border border-slate-200 bg-slate-50/80 p-4">
                  <p className="text-xs font-bold text-slate-900">Chuỗi ghép âm profile (Trang 494)</p>
                  <div className="mt-3 flex flex-wrap items-center gap-2 font-mono text-sm">
                    <span className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 font-bold text-slate-800">
                      [o] → /ˈprəʊ/
                    </span>
                    <span className="text-slate-400">→</span>
                    <span className="rounded-lg border border-blue-200 bg-blue-50 px-3 py-1.5 font-bold text-blue-800">
                      [ile] → /faɪl/ (huyền)
                    </span>
                    <span className="text-slate-400">→</span>
                    <span className="rounded-lg border border-slate-900 bg-slate-900 px-3 py-1.5 font-bold text-white">
                      /ˈprəʊ.faɪl/
                    </span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="mt-4 grid gap-4 md:grid-cols-2">
                <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-display text-xl font-extrabold text-slate-900">module</p>
                      <p className="font-mono text-sm font-bold text-emerald-800">/ˈmɒ.djuːl/</p>
                    </div>
                    <button
                      type="button"
                      aria-label="Nghe module"
                      onClick={() => speakEnglish('module', { accent })}
                      className="rounded-lg border border-emerald-200 bg-white p-2 text-emerald-700 hover:bg-emerald-50"
                    >
                      <Volume2 className="h-4 w-4" />
                    </button>
                  </div>
                  <ul className="mt-3 space-y-1.5 text-xs text-slate-700">
                    <li>
                      • <strong>Trọng âm</strong>: Từ 2 âm tiết đuôi <span className="font-mono font-bold">[ule]</span> →
                      nhấn âm đầu tiên <span className="font-mono font-bold">[mo]</span>.
                    </li>
                    <li>
                      • <strong>Âm [o]</strong>: Quy luật đặc biệt của <span className="font-mono font-bold">[ule]</span>:{' '}
                      <strong className="text-emerald-800">[o] LUÔN đọc /ɒ/</strong>, KHÔNG quan tâm trước [ule] có 1 hay 2 phụ âm!
                    </li>
                    <li>
                      • <strong>Đuôi [ule]</strong>: Đọc <span className="font-mono font-bold">/juːl/</span> (thêm dấu huyền
                      vào /juː/ vì không nhấn).
                    </li>
                  </ul>
                </div>

                <div className="flex flex-col justify-center rounded-xl border border-slate-200 bg-slate-50/80 p-4">
                  <p className="text-xs font-bold text-slate-900">Chuỗi ghép âm module (Trang 494)</p>
                  <div className="mt-3 flex flex-wrap items-center gap-2 font-mono text-sm">
                    <span className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 font-bold text-slate-800">
                      [o] → /ˈmɒ/
                    </span>
                    <span className="text-slate-400">→</span>
                    <span className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1.5 font-bold text-emerald-800">
                      [ule] → /djuːl/ (huyền)
                    </span>
                    <span className="text-slate-400">→</span>
                    <span className="rounded-lg border border-slate-900 bg-slate-900 px-3 py-1.5 font-bold text-white">
                      /ˈmɒ.djuːl/
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>

          <MindmapPanel474
            centerWord="PROFILE"
            centerIpa="/ˈprəʊ.faɪl/"
            nodes={B148_MINDMAP}
            accent={accent}
          />

          <ExceptionsPanel474
            title="3 Từ ngoại lệ đuôi [ile] nhấn âm 2 (Trang 494)"
            subtitle="Ba động từ mang tiền tố re-, com-, de- nhấn vào chính âm [ile] (/ˈvaɪl, ˈpaɪl, ˈfaɪl/) thay vì âm 1:"
            items={B148_EXCEPTIONS}
            accent={accent}
          />

          {/* 15-Second Summary Table Trang 474–494 */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-semibold text-blue-700">Bảng chốt nhớ nhanh trong 15 giây</p>
            <h3 className="mt-0.5 font-display text-lg font-extrabold text-slate-900">
              Tổng hợp 7 quy luật cốt lõi Trang 474 – 494
            </h3>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-slate-600">
                    <th className="px-3 py-2.5 font-bold">Bài · Trang</th>
                    <th className="px-3 py-2.5 font-bold">Dấu hiệu</th>
                    <th className="px-3 py-2.5 font-bold">Quy luật nhanh</th>
                    <th className="px-3 py-2.5 font-bold">Ví dụ mẫu</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  <tr>
                    <td className="px-3 py-2.5 font-mono font-bold text-slate-900 whitespace-nowrap">B142 · 474–475</td>
                    <td className="px-3 py-2.5 font-mono font-bold text-blue-700">Đuôi [x]</td>
                    <td className="px-3 py-2.5">1 PA ở giữa → âm dài (/eɪ, iː, aɪ, əʊ/); ≥ 2 PA → âm ngắn (/æ, e, ɪ, ɒ/)</td>
                    <td className="px-3 py-2.5 font-mono">codex /ˈkəʊ.deks/ vs complex /ˈkɒm.pleks/</td>
                  </tr>
                  <tr>
                    <td className="px-3 py-2.5 font-mono font-bold text-slate-900 whitespace-nowrap">B143 · 476–478</td>
                    <td className="px-3 py-2.5 font-mono font-bold text-blue-700">Tiền tố [con]</td>
                    <td className="px-3 py-2.5">2 âm tiết & [con]+NA+[er] nhấn âm 2; 4 cặp [n] âm 1 / [v] âm 2</td>
                    <td className="px-3 py-2.5 font-mono">confirm /kənˈfɜːm/ · consider /kənˈsɪ.də/</td>
                  </tr>
                  <tr>
                    <td className="px-3 py-2.5 font-mono font-bold text-slate-900 whitespace-nowrap">B144 · 479–482</td>
                    <td className="px-3 py-2.5 font-mono font-bold text-blue-700">[ur] & [iou]</td>
                    <td className="px-3 py-2.5">[ur]+NA → /jʊə/; [s, g, c, t]+[io] → /ə/ ("Sài Gòn City"), PA khác → /i.ə/</td>
                    <td className="px-3 py-2.5 font-mono">incurious /ɪnˈkjʊə.ri.əs/</td>
                  </tr>
                  <tr>
                    <td className="px-3 py-2.5 font-mono font-bold text-slate-900 whitespace-nowrap">B145 · 483–485</td>
                    <td className="px-3 py-2.5 font-mono font-bold text-blue-700">Phụ âm [ch]</td>
                    <td className="px-3 py-2.5">4 mẫu [ch]→/k/: [y]+[ch], [arch], [chr], [sch]; [psy] → /saɪ/</td>
                    <td className="px-3 py-2.5 font-mono">scholastic /skəˈlæs.tɪk/ · psycho /ˈsaɪ.kəʊ/</td>
                  </tr>
                  <tr>
                    <td className="px-3 py-2.5 font-mono font-bold text-slate-900 whitespace-nowrap">B146 · 486–488</td>
                    <td className="px-3 py-2.5 font-mono font-bold text-blue-700">[con-...-ing] & [s]</td>
                    <td className="px-3 py-2.5">Nhấn âm 2; [er]+PA→/ɜː/, [or]→/ɔː/; sơ đồ [s] (/ʃ, ʒ, z, s/)</td>
                    <td className="px-3 py-2.5 font-mono">conserving /kənˈsɜː.vɪŋ/ · consorting /kənˈsɔː.tɪŋ/</td>
                  </tr>
                  <tr>
                    <td className="px-3 py-2.5 font-mono font-bold text-slate-900 whitespace-nowrap">B147 · 489–492</td>
                    <td className="px-3 py-2.5 font-mono font-bold text-blue-700">Đuôi [o] & [c] Ý</td>
                    <td className="px-3 py-2.5">Nhấn trước [o], [o] cuối → /əʊ/; [n]+/ɡ,k/→/ŋ/; [c] gốc Ý → /tʃ/</td>
                    <td className="px-3 py-2.5 font-mono">flamenco /fləˈmeŋ.kəʊ/ · concerto /kənˈtʃɜː.təʊ/</td>
                  </tr>
                  <tr>
                    <td className="px-3 py-2.5 font-mono font-bold text-slate-900 whitespace-nowrap">B148 · 493–494</td>
                    <td className="px-3 py-2.5 font-mono font-bold text-blue-700">Đuôi [ile] vs [ule]</td>
                    <td className="px-3 py-2.5">Nhấn âm 1; trước [ile] đếm PA (/əʊ/ vs /ɒ/); trước [ule] luôn /ɒ/</td>
                    <td className="px-3 py-2.5 font-mono">profile /ˈprəʊ.faɪl/ · module /ˈmɒ.djuːl/</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* 8-Question Rapid Quiz */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <p className="text-xs font-semibold text-blue-700">Kiểm tra nhanh Trang 474 – 494</p>
                <h3 className="mt-0.5 font-display text-lg font-extrabold text-slate-900">
                  8 câu trắc nghiệm tự chấm — Khắc sâu toàn bộ Bài 142 – 148
                </h3>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs font-bold tabular-nums text-slate-700">
                  Đúng {rapidScore}/{P474_494_RAPID_QUIZ.length} ({rapidAnswered}/{P474_494_RAPID_QUIZ.length} câu)
                </span>
                {rapidAnswered > 0 && (
                  <button
                    type="button"
                    onClick={() => setRapidPicks({})}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 whitespace-nowrap"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Làm lại
                  </button>
                )}
              </div>
            </div>

            <div className="mt-4 space-y-4">
              {P474_494_RAPID_QUIZ.map((q, idx) => {
                const picked = rapidPicks[q.id];
                const isRight = picked === q.correct;
                return (
                  <div
                    key={q.id}
                    className="rounded-xl border border-slate-200 bg-slate-50/60 p-4"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <p className="text-sm font-bold text-slate-900">
                        <span className="mr-1.5 font-mono text-blue-700">Câu {idx + 1}.</span>
                        {q.prompt}
                      </p>
                      <button
                        type="button"
                        onClick={() => speakEnglish(q.word.split(' ')[0], { accent })}
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-600 hover:border-blue-300 hover:text-blue-700 whitespace-nowrap"
                      >
                        <Volume2 className="h-3 w-3" />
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
          onClick={() => chapterIdx > 0 && goChapter(CHAPTERS_474_494[chapterIdx - 1].id)}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Chặng trước
        </button>

        {chapterIdx < CHAPTERS_474_494.length - 1 ? (
          <button
            type="button"
            onClick={() => goChapter(CHAPTERS_474_494[chapterIdx + 1].id)}
            className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 whitespace-nowrap"
          >
            Chặng tiếp ({CHAPTERS_474_494[chapterIdx + 1].pages})
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        ) : (
          <button
            type="button"
            onClick={() =>
              onOpenPages495To520 ? onOpenPages495To520() : onNavigate('curriculum', 'l-p12-1')
            }
            className="inline-flex items-center gap-2 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-800 whitespace-nowrap"
          >
            Sang tiếp Trang 495 – 520 (Bài 148 – Bài 156)
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        )}
      </div>
    </div>
  );
}
