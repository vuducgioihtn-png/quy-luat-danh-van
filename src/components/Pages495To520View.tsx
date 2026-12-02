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
  B148_PRACTICE_WORDS,
  B149_EXCEPTIONS,
  B149_MINDMAP,
  B149_PRACTICE_WORDS,
  B150_EXCEPTIONS,
  B150_MINDMAP,
  B150_PRACTICE_WORDS,
  B150_VAL_SAL_RULES,
  B151_CONSONANT_X_BRANCHES,
  B151_MINDMAP,
  B151_PRACTICE_WORDS,
  B152_MINDMAP,
  B152_PRACTICE_WORDS,
  B153_AL_IL_RULES,
  B153_EXCEPTIONS,
  B153_MINDMAP,
  B153_PRACTICE_WORDS,
  B154_EXCEPTIONS,
  B154_MINDMAP,
  B154_PRACTICE_WORDS,
  B155_EXCEPTIONS,
  B155_MINDMAP,
  B155_PRACTICE_WORDS,
  B156_OU_BRANCHES,
  BranchItem495,
  ExceptionWord495,
  MindmapNode495,
  P495_520_RAPID_QUIZ,
  PracticeWord495,
} from '../data/pages495To520Data';
import { Accent, speakEnglish } from '../utils/speech';
import { AppTab } from './Navbar';

interface Pages495To520ViewProps {
  accent: Accent;
  completedChapters: string[];
  onToggleChapter: (chapterId: string) => void;
  onNavigate: (tab: AppTab, lessonId?: string) => void;
  onDecodeWord: (word: string) => void;
  onOpenPages521To542?: () => void;
}

type Chapter495Id =
  | 'p495'
  | 'p496_498'
  | 'p499_502'
  | 'p503_506'
  | 'p507_509'
  | 'p510_513'
  | 'p514_516'
  | 'p517_520';

const CHAPTERS_495_520: {
  id: Chapter495Id;
  pages: string;
  shortTitle: string;
  subtitle: string;
  partLabel: string;
}[] = [
  {
    id: 'p495',
    pages: 'Trang 495',
    shortTitle: 'TH Bài 148: 40 từ [ile] & [ule]',
    subtitle: 'Luyện phản xạ [o] trước [ile] (/əʊ/ vs /ɒ/) và trước [ule] (/ɒ/)',
    partLabel: 'Phần XII · Nguyên âm [ur]',
  },
  {
    id: 'p496_498',
    pages: 'Trang 496 – 498',
    shortTitle: 'Bài 149: returning – resulting',
    subtitle: 'Chốt Phần XII · Tiền tố [re]+NA+[ing/er], [ur] vs [u] & 44 từ',
    partLabel: 'Chốt Phần XII · Nguyên âm [ur]',
  },
  {
    id: 'p499_502',
    pages: 'Trang 499 – 502',
    shortTitle: 'Mở Phần XIII · B150: survival – proposal',
    subtitle: 'Đuôi [val, sal] nhấn ngay trước [al], 2 quy luật âm dài/ngắn & 40 từ',
    partLabel: 'Mở khóa Phần XIII · Quy luật tổng hợp',
  },
  {
    id: 'p503_506',
    pages: 'Trang 503 – 506',
    shortTitle: 'Bài 151: external – bilateral',
    subtitle: 'Đuôi [al] thường (1 PA vs 2 PA), sơ đồ phụ âm [x] & 61 từ',
    partLabel: 'Phần XIII · Quy luật tổng hợp',
  },
  {
    id: 'p507_509',
    pages: 'Trang 507 – 509',
    shortTitle: 'Bài 152: microphone – diagnose',
    subtitle: 'Đuôi [o]+1 PA+[e] ([one, ose, ope, ome]), [i]→/aɪ/ & 38 từ',
    partLabel: 'Phần XIII · Quy luật tổng hợp',
  },
  {
    id: 'p510_513',
    pages: 'Trang 510 – 513',
    shortTitle: 'Bài 153: total – final',
    subtitle: 'Từ 2 âm tiết [al, il] (1 PA dài vs 2 PA ngắn), 4 ngoại lệ & 60 từ',
    partLabel: 'Phần XIII · Quy luật tổng hợp',
  },
  {
    id: 'p514_516',
    pages: 'Trang 514 – 516',
    shortTitle: 'Bài 154: electron – comparison',
    subtitle: 'Đuôi [on, om] 2 âm tiết vs ≥ 3 âm tiết (1 PA vs 2 PA) & 48 từ',
    partLabel: 'Phần XIII · Quy luật tổng hợp',
  },
  {
    id: 'p517_520',
    pages: 'Trang 517 – 520',
    shortTitle: 'Bài 155–156: satellite, surround & Quiz',
    subtitle: 'Đuôi [ite, yte], mở Bài 156 [su] + [ou, or] & Kiểm tra nhanh',
    partLabel: 'Phần XIII · Tổng kết Tr. 495–520',
  },
];

// ============================================================================
// REUSABLE SUB-COMPONENTS
// ============================================================================

function MindmapPanel495({
  centerWord,
  centerIpa,
  nodes,
  accent,
}: {
  centerWord: string;
  centerIpa: string;
  nodes: MindmapNode495[];
  accent: Accent;
}) {
  const toneBox: Record<MindmapNode495['tone'], string> = {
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

function BranchExplorer495({
  title,
  subtitle,
  branches,
  accent,
}: {
  title: string;
  subtitle: string;
  branches: BranchItem495[];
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

function ExceptionsPanel495({
  title,
  subtitle,
  items,
  accent,
}: {
  title: string;
  subtitle: string;
  items: ExceptionWord495[];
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

function WordPracticeGrid495({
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
  words: PracticeWord495[];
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
                      Trọng tâm: <span className="font-mono text-slate-900">{item.soundTag}</span> · Bảng{' '}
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
// MAIN VIEW: TRANG 495 – 520 (8 CHẶNG)
// ============================================================================

export default function Pages495To520View({
  accent,
  completedChapters,
  onToggleChapter,
  onNavigate,
  onDecodeWord,
  onOpenPages521To542,
}: Pages495To520ViewProps) {
  const [activeChapter, setActiveChapter] = useState<Chapter495Id>('p495');

  // Interactive states per chapter
  const [b149Compare, setB149Compare] = useState<'returning' | 'resulting'>('returning');
  const [b150Case, setB150Case] = useState<'vowel' | 'consonant'>('vowel');
  const [b151Compare, setB151Compare] = useState<'external' | 'bilateral'>('external');
  const [b153Case, setB153Case] = useState<'1pa' | '2pa'>('1pa');
  const [b154Compare, setB154Compare] = useState<'electron' | 'comparison'>('electron');
  const [rapidPicks, setRapidPicks] = useState<Record<string, string>>({});

  const chapterIdx = CHAPTERS_495_520.findIndex((c) => c.id === activeChapter);
  const currentChapter = CHAPTERS_495_520[chapterIdx];
  const isDone = completedChapters.includes(activeChapter);

  const rapidScore = P495_520_RAPID_QUIZ.filter((q) => rapidPicks[q.id] === q.correct).length;
  const rapidAnswered = Object.keys(rapidPicks).length;

  const activeB150Rule = B150_VAL_SAL_RULES.find((r) => r.id === b150Case) ?? B150_VAL_SAL_RULES[0];
  const activeB153Rule = B153_AL_IL_RULES.find((r) => r.id === b153Case) ?? B153_AL_IL_RULES[0];

  const goChapter = (id: Chapter495Id) => {
    setActiveChapter(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="space-y-6">
      {/* 2x4 Chapter Navigation Grid */}
      <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
        {CHAPTERS_495_520.map((ch, idx) => {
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

      {/* Active Chapter Header */}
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
      {/* CHẶNG 1: TRANG 495 — THỰC HÀNH BÀI 148 ([ile] & [ule])            */}
      {/* ================================================================= */}
      {activeChapter === 'p495' && (
        <div className="space-y-5">
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-semibold text-blue-700">Ôn nhanh trước khi luyện 40 từ · Trang 495</p>
            <h3 className="mt-0.5 font-display text-lg font-extrabold text-slate-900">
              3 Mẹo vàng chốt gọn mọi từ 2 âm tiết đuôi [ile] & [ule]
            </h3>
            <div className="mt-4 grid gap-3 md:grid-cols-3">
              <div className="rounded-xl border border-blue-200 bg-blue-50/50 p-4">
                <p className="font-mono text-xs font-extrabold text-blue-800">1. Trọng âm luôn ở âm 1</p>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-700">
                  Cả đuôi <span className="font-mono font-bold">[ile]</span> và{' '}
                  <span className="font-mono font-bold">[ule]</span> kéo trọng âm về âm đầu tiên; đuôi không nhấn thêm
                  dấu huyền (<span className="font-mono">/aɪl/</span> · <span className="font-mono">/juːl/</span>).
                </p>
              </div>
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4">
                <p className="font-mono text-xs font-extrabold text-emerald-800">2. Trước [ile] → đếm phụ âm</p>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-700">
                  1 PA → âm dài (<span className="font-mono">profile, docile, mobile, senile</span>); 2 PA → âm ngắn (
                  <span className="font-mono">hostile, missile, reptile, tactile</span>).
                </p>
              </div>
              <div className="rounded-xl border border-amber-200 bg-amber-50/60 p-4">
                <p className="font-mono text-xs font-extrabold text-amber-900">3. Trước [ule] → [o] luôn /ɒ/</p>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-700">
                  Không cần đếm 1 hay 2 phụ âm: <span className="font-mono">module, nodule, globule</span> đều đọc{' '}
                  <span className="font-mono font-bold">/ɒ/</span>!
                </p>
              </div>
            </div>
          </div>

          <WordPracticeGrid495
            title="Thực hành Bài 148: 40 từ đuôi [ile] & [ule] (Trang 495)"
            subtitle="Bấm loa nghe phát âm Anh–Anh / Anh–Mỹ và bật chế độ tự phản xạ để phân biệt nhanh đuôi /aɪl/ vs /juːl/."
            words={B148_PRACTICE_WORDS}
            accent={accent}
            onDecodeWord={onDecodeWord}
            tableLabels={{ 1: 'Bảng ① (20 từ)', 2: 'Bảng ② (20 từ)' }}
            drillChoices={['/aɪl/', '/juːl/', '/uːl/']}
            drillLabel="Luyện chọn đuôi /aɪl/ · /juːl/"
          />
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 2: TRANG 496–498 — BÀI 149: returning – resulting           */}
      {/* ================================================================= */}
      {activeChapter === 'p496_498' && (
        <div className="space-y-5">
          {/* Interactive returning vs resulting Comparator */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <p className="text-xs font-semibold text-blue-700">Bài học 149 · Chốt Phần XII · Trang 496 – 497</p>
                <h3 className="mt-0.5 font-display text-lg font-extrabold text-slate-900">
                  Tiền tố [re] 3 âm tiết ([re]+NA+[ing/er]): Nhấn âm 2 · So sánh [ur] vs [u]
                </h3>
              </div>
              <div className="inline-flex rounded-lg border border-slate-200 bg-slate-100 p-1">
                <button
                  type="button"
                  onClick={() => setB149Compare('returning')}
                  className={`rounded-md px-3 py-1.5 text-xs font-bold transition-colors whitespace-nowrap ${
                    b149Compare === 'returning' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                  }`}
                >
                  returning ([ur] → /ɜː/)
                </button>
                <button
                  type="button"
                  onClick={() => setB149Compare('resulting')}
                  className={`rounded-md px-3 py-1.5 text-xs font-bold transition-colors whitespace-nowrap ${
                    b149Compare === 'resulting' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                  }`}
                >
                  resulting ([u] → /ʌ/)
                </button>
              </div>
            </div>

            {b149Compare === 'returning' ? (
              <div className="mt-4 grid gap-4 md:grid-cols-2">
                <div className="rounded-xl border border-blue-200 bg-blue-50/50 p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-display text-xl font-extrabold text-slate-900">returning</p>
                      <p className="font-mono text-sm font-bold text-blue-700">/rɪˈtɜː.nɪŋ/</p>
                    </div>
                    <button
                      type="button"
                      aria-label="Nghe returning"
                      onClick={() => speakEnglish('returning', { accent })}
                      className="rounded-lg border border-blue-200 bg-white p-2 text-blue-700"
                    >
                      <Volume2 className="h-4 w-4" />
                    </button>
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed text-slate-700">
                    • Từ 3 âm tiết <span className="font-mono font-bold">[re] + NA + [ing]</span> → trọng âm ở âm thứ 2{' '}
                    <span className="font-mono font-bold">[tur]</span>.
                    <br />• Sau <span className="font-mono font-bold">[u]</span> có <span className="font-mono font-bold">[r]</span>{' '}
                    + phụ âm [n] → quy luật <span className="font-mono font-bold text-blue-700">[ur] đọc /ɜː/</span>.
                  </p>
                </div>
                <div className="flex flex-col justify-center rounded-xl border border-slate-200 bg-slate-50/80 p-4">
                  <p className="text-xs font-bold text-slate-900">Chuỗi ghép âm từng bước (Trang 497)</p>
                  <p className="mt-2 font-mono text-sm font-bold text-slate-800">
                    [tur] → /ˈtɜː/ → /ˈtɜː.nɪŋ/ → /rɪˈtɜː.nɪŋ/
                  </p>
                  <p className="mt-2 text-xs text-slate-600">
                    Áp dụng y hệt cho nhóm [re]+NA+[er]: <span className="font-mono">reverter, recorder, recliner</span>.
                  </p>
                </div>
              </div>
            ) : (
              <div className="mt-4 grid gap-4 md:grid-cols-2">
                <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-display text-xl font-extrabold text-slate-900">resulting</p>
                      <p className="font-mono text-sm font-bold text-emerald-800">/rɪˈzʌl.tɪŋ/</p>
                    </div>
                    <button
                      type="button"
                      aria-label="Nghe resulting"
                      onClick={() => speakEnglish('resulting', { accent })}
                      className="rounded-lg border border-emerald-200 bg-white p-2 text-emerald-700"
                    >
                      <Volume2 className="h-4 w-4" />
                    </button>
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed text-slate-700">
                    • Nhấn âm thứ 2 <span className="font-mono font-bold">[sul]</span>.
                    <br />• Sau <span className="font-mono font-bold">[u]</span> KHÔNG có [r] mà có 2 phụ âm{' '}
                    <span className="font-mono font-bold">[lt]</span> → quy luật{' '}
                    <span className="font-mono font-bold text-emerald-800">[u] đọc /ʌ/</span>; [s] giữa 2 NA → /z/.
                  </p>
                </div>
                <div className="flex flex-col justify-center rounded-xl border border-slate-200 bg-slate-50/80 p-4">
                  <p className="text-xs font-bold text-slate-900">Chuỗi ghép âm từng bước (Trang 497)</p>
                  <p className="mt-2 font-mono text-sm font-bold text-slate-800">
                    [sul] → /ˈzʌl/ → /ˈzʌl.tɪŋ/ → /rɪˈzʌl.tɪŋ/
                  </p>
                  <p className="mt-2 text-xs text-slate-600">
                    So sánh thêm: <span className="font-mono">refunding /ʌ/</span> vs{' '}
                    <span className="font-mono">refusing /juː/</span> (1 PA [s]).
                  </p>
                </div>
              </div>
            )}
          </div>

          <MindmapPanel495
            centerWord="RETURNING"
            centerIpa="/rɪˈtɜː.nɪŋ/"
            nodes={B149_MINDMAP}
            accent={accent}
          />

          <WordPracticeGrid495
            title="Thực hành Bài 149: 44 từ tiền tố [re] (Trang 497 – 498)"
            subtitle="Gồm Bảng ① (16 từ [u, ur, or]), Bảng ② (16 từ [ar, er, ir, or]) và Bảng ③ (12 từ [re]+NA+[er] ở Trang 497)."
            words={B149_PRACTICE_WORDS}
            accent={accent}
            onDecodeWord={onDecodeWord}
            tableLabels={{
              1: 'Bảng ① · [u/ur/or] (16 từ)',
              2: 'Bảng ② · [ar/er/ir/or] (16 từ)',
              3: 'Bảng ③ · [re-...-er] (12 từ)',
            }}
            drillChoices={['/ʌ/', '/juː/', '/ɜː/', '/ɔː/', '/ɑː/', '/aɪə/', '/aɪ/']}
            drillLabel="Luyện phản xạ nguyên âm nhấn"
          />

          <ExceptionsPanel495
            title="3 Từ ngoại lệ ghi chú ở cuối Bài 149 (Trang 498)"
            subtitle="Đặc biệt ghi nhớ register và rescuing luôn nhấn âm tiết đầu tiên [re]:"
            items={B149_EXCEPTIONS}
            accent={accent}
          />
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 3: TRANG 499–502 — MỞ PHẦN XIII & B150: survival – proposal */}
      {/* ================================================================= */}
      {activeChapter === 'p499_502' && (
        <div className="space-y-5">
          {/* Part XIII Milestone Unlock Banner */}
          <div className="rounded-2xl border border-slate-900 bg-slate-900 p-5 text-white">
            <p className="font-mono text-xs font-bold tracking-wider text-emerald-300">
              MỞ KHÓA CHƯƠNG CUỐI CỦA SÁCH · TRANG 499
            </p>
            <h3 className="mt-1 font-display text-2xl font-extrabold tracking-tight">
              PHẦN XIII: QUY LUẬT TỔNG HỢP
            </h3>
            <p className="mt-1.5 max-w-3xl text-xs leading-relaxed text-slate-300">
              Từ Trang 499 trở đi, bạn bước vào chặng về đích nơi mọi quy luật nguyên âm, phụ âm và dấu hiệu trọng âm hội
              tụ qua các đuôi thông dụng nhất tiếng Anh: <span className="font-mono text-white">[val, sal]</span>,{' '}
              <span className="font-mono text-white">[al, il]</span>,{' '}
              <span className="font-mono text-white">[o+1 PA+e]</span>,{' '}
              <span className="font-mono text-white">[on, om]</span>,{' '}
              <span className="font-mono text-white">[ite, yte]</span> và tiền tố{' '}
              <span className="font-mono text-white">[su]</span>.
            </p>
          </div>

          {/* Interactive [val, sal] Rule 1 vs Rule 2 */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <p className="text-xs font-semibold text-blue-700">Bài học 150 · Trang 500 – 501</p>
                <h3 className="mt-0.5 font-display text-lg font-extrabold text-slate-900">
                  Đuôi [val, sal]: Nhấn ngay trước [al] · 2 Quy luật âm dài vs âm ngắn
                </h3>
              </div>
              <div className="inline-flex rounded-lg border border-slate-200 bg-slate-100 p-1">
                <button
                  type="button"
                  onClick={() => setB150Case('vowel')}
                  className={`rounded-md px-3 py-1.5 text-xs font-bold transition-colors whitespace-nowrap ${
                    b150Case === 'vowel' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                  }`}
                >
                  Trước [val, sal] là nguyên âm
                </button>
                <button
                  type="button"
                  onClick={() => setB150Case('consonant')}
                  className={`rounded-md px-3 py-1.5 text-xs font-bold transition-colors whitespace-nowrap ${
                    b150Case === 'consonant' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                  }`}
                >
                  Trước [val, sal] có 1 phụ âm
                </button>
              </div>
            </div>

            <div className="mt-4 space-y-4">
              <div className="rounded-xl border border-blue-200 bg-blue-50/50 p-4">
                <p className="text-xs font-bold text-blue-900">{activeB150Rule.title}</p>
                <p className="mt-1 text-xs text-slate-700">{activeB150Rule.formula}</p>
                <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-5">
                  {activeB150Rule.mapping.map((m) => (
                    <div key={m.letter} className="rounded-lg border border-slate-200 bg-white p-2.5 text-center">
                      <p className="font-mono text-xs font-bold text-slate-500">{m.letter}</p>
                      <p className="mt-0.5 font-mono text-xs font-extrabold text-blue-700">{m.sound}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
                {activeB150Rule.examples.map((ex) => (
                  <button
                    key={ex.word}
                    type="button"
                    onClick={() => speakEnglish(ex.word, { accent })}
                    className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50/70 p-3 text-left transition-colors hover:border-blue-300 hover:bg-white"
                  >
                    <div>
                      <p className="font-display text-sm font-extrabold text-slate-900">{ex.word}</p>
                      <p className="font-mono text-xs font-bold text-blue-700">{ex.ipa}</p>
                      <p className="mt-0.5 font-mono text-[11px] text-slate-500">{ex.highlight}</p>
                    </div>
                    <Volume2 className="h-4 w-4 shrink-0 text-slate-400" />
                  </button>
                ))}
              </div>
            </div>
          </div>

          <MindmapPanel495
            centerWord="PROPOSAL"
            centerIpa="/prəˈpəʊ.zəl/"
            nodes={B150_MINDMAP}
            accent={accent}
          />

          <ExceptionsPanel495
            title="3 Từ ngoại lệ đuôi [val] nhấn âm 1 (Trang 501)"
            subtitle="Ba từ quen thuộc nhấn âm tiết đầu tiên thay vì ngay trước [val]:"
            items={B150_EXCEPTIONS}
            accent={accent}
          />

          <WordPracticeGrid495
            title="Thực hành Bài 150: 40 từ đuôi [val, sal] (Trang 502)"
            subtitle="Áp dụng phản xạ: nhấn ngay trước [al], kiểm tra trước [val, sal] là nguyên âm (dài) hay có thêm phụ âm (ngắn)."
            words={B150_PRACTICE_WORDS}
            accent={accent}
            onDecodeWord={onDecodeWord}
            tableLabels={{ 1: 'Bảng ① (20 từ)', 2: 'Bảng ② (20 từ)' }}
            drillChoices={['/eɪ/', '/iː/', '/aɪ/', '/əʊ/', '/juː/', '/uː/', '/æ/', '/ɪ/', '/ɒ/', '/ɜː/', '/ɔː/']}
            drillLabel="Luyện phản xạ âm nhấn"
          />
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 4: TRANG 503–506 — BÀI 151: external – bilateral            */}
      {/* ================================================================= */}
      {activeChapter === 'p503_506' && (
        <div className="space-y-5">
          {/* Interactive external vs bilateral comparator */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <p className="text-xs font-semibold text-blue-700">Bài học 151 · Trang 503 – 504</p>
                <h3 className="mt-0.5 font-display text-lg font-extrabold text-slate-900">
                  Đuôi [al] thường (trừ [val, sal]): Đếm số phụ âm trước [al] để đặt trọng âm
                </h3>
              </div>
              <div className="inline-flex rounded-lg border border-slate-200 bg-slate-100 p-1">
                <button
                  type="button"
                  onClick={() => setB151Compare('external')}
                  className={`rounded-md px-3 py-1.5 text-xs font-bold transition-colors whitespace-nowrap ${
                    b151Compare === 'external' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                  }`}
                >
                  2 PA → ngay trước (external)
                </button>
                <button
                  type="button"
                  onClick={() => setB151Compare('bilateral')}
                  className={`rounded-md px-3 py-1.5 text-xs font-bold transition-colors whitespace-nowrap ${
                    b151Compare === 'bilateral' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                  }`}
                >
                  1 PA / NA → cách 1 âm (bilateral)
                </button>
              </div>
            </div>

            {b151Compare === 'external' ? (
              <div className="mt-4 rounded-xl border border-blue-200 bg-blue-50/50 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-display text-xl font-extrabold text-slate-900">
                      external <span className="font-mono text-sm text-blue-700">/ɪkˈstɜː.nəl/</span>
                    </p>
                    <p className="mt-1 text-xs text-slate-700">
                      Trước <span className="font-mono font-bold">[al]</span> có <strong>2 phụ âm [rn]</strong> → trọng âm rơi{' '}
                      <strong>ngay trước [al]</strong> là <span className="font-mono font-bold">[ter] /ˈtɜː/</span>.
                    </p>
                  </div>
                  <button
                    type="button"
                    aria-label="Nghe external"
                    onClick={() => speakEnglish('external', { accent })}
                    className="rounded-lg border border-blue-200 bg-white p-2 text-blue-700"
                  >
                    <Volume2 className="h-4 w-4" />
                  </button>
                </div>
                <p className="mt-2 font-mono text-xs text-slate-600">
                  Các từ cùng mẫu: internal, informal, nocturnal, maternal, eternal, oriental, fundamental.
                </p>
              </div>
            ) : (
              <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50/50 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-display text-xl font-extrabold text-slate-900">
                      bilateral <span className="font-mono text-sm text-emerald-800">/baɪˈlæ.tə.rəl/</span>
                    </p>
                    <p className="mt-1 text-xs text-slate-700">
                      Trước <span className="font-mono font-bold">[al]</span> chỉ có <strong>1 phụ âm [r]</strong> (hoặc
                      nguyên âm như <em>usual, virtual</em>) → trọng âm rơi <strong>cách [al] 1 âm tiết</strong> là{' '}
                      <span className="font-mono font-bold">[la] /ˈlæ/</span>.
                    </p>
                  </div>
                  <button
                    type="button"
                    aria-label="Nghe bilateral"
                    onClick={() => speakEnglish('bilateral', { accent })}
                    className="rounded-lg border border-emerald-200 bg-white p-2 text-emerald-700"
                  >
                    <Volume2 className="h-4 w-4" />
                  </button>
                </div>
                <p className="mt-2 font-mono text-xs text-slate-600">
                  Các từ cùng mẫu: personal, cardinal, original, usual, individual, phenomenal, agricultural.
                </p>
              </div>
            )}
          </div>

          <BranchExplorer495
            title="Sơ đồ 3 nhánh Phụ âm [x] (Trang 504)"
            subtitle="Nhìn vị trí trọng âm và chữ đứng sau [x] để phân biệt /ɡˈz/, /kˈs/ và /ks/ trong 1 giây."
            branches={B151_CONSONANT_X_BRANCHES}
            accent={accent}
          />

          <MindmapPanel495
            centerWord="EXTERNAL"
            centerIpa="/ɪkˈstɜː.nəl/"
            nodes={B151_MINDMAP}
            accent={accent}
          />

          <WordPracticeGrid495
            title="Thực hành Bài 151: 61 từ đuôi [al] đa âm tiết (Trang 505 – 506)"
            subtitle="Thử bật chế độ tự phản xạ để đoán ngay vị trí trọng âm: 2 PA → ngay trước, 1 PA / NA → cách 1 âm tiết!"
            words={B151_PRACTICE_WORDS}
            accent={accent}
            onDecodeWord={onDecodeWord}
            tableLabels={{
              1: 'Bảng ① (20 từ)',
              2: 'Bảng ② (20 từ)',
              3: 'Bảng ③ · Từ dài (21 từ)',
            }}
            drillChoices={['2 PA → ngay trước', '1 PA → cách 1 âm', 'NA → cách 1 âm']}
            drillLabel="Luyện đoán quy luật trọng âm [al]"
          />
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 5: TRANG 507–509 — BÀI 152: microphone – diagnose           */}
      {/* ================================================================= */}
      {activeChapter === 'p507_509' && (
        <div className="space-y-5">
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-semibold text-blue-700">Bài học 152 · Trang 507 – 508</p>
            <h3 className="mt-0.5 font-display text-lg font-extrabold text-slate-900">
              Đuôi [o] + 1 PA (trừ R) + [e]: Nhấn cách [o] 1 âm & đọc đuôi /əʊ/ nhẹ
            </h3>

            <div className="mt-4 grid gap-3 md:grid-cols-2">
              <div className="rounded-xl border border-blue-200 bg-blue-50/50 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-display text-lg font-extrabold text-slate-900">microphone</p>
                    <p className="font-mono text-xs font-bold text-blue-700">/ˈmaɪ.krə.fəʊn/</p>
                  </div>
                  <button
                    type="button"
                    aria-label="Nghe microphone"
                    onClick={() => speakEnglish('microphone', { accent })}
                    className="rounded-lg border border-blue-200 bg-white p-1.5 text-blue-700"
                  >
                    <Volume2 className="h-4 w-4" />
                  </button>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-700">
                  • Đuôi <span className="font-mono font-bold">[one]</span> kéo trọng âm cách 1 âm về{' '}
                  <span className="font-mono font-bold">[mi]</span>.
                  <br />• Quy luật 1: <span className="font-mono font-bold">[i] + [br, cr, gr, pr]</span> → đọc{' '}
                  <span className="font-mono font-bold text-blue-700">/aɪ/</span>.
                  <br />• Ghép: <span className="font-mono">/ˈmaɪ/ → /ˈmaɪ.krə/ → /ˈmaɪ.krə.fəʊn/</span>.
                </p>
              </div>

              <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-display text-lg font-extrabold text-slate-900">diagnose</p>
                    <p className="font-mono text-xs font-bold text-emerald-800">/ˈdaɪ.əɡ.nəʊz/</p>
                  </div>
                  <button
                    type="button"
                    aria-label="Nghe diagnose"
                    onClick={() => speakEnglish('diagnose', { accent })}
                    className="rounded-lg border border-emerald-200 bg-white p-1.5 text-emerald-700"
                  >
                    <Volume2 className="h-4 w-4" />
                  </button>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-700">
                  • Đuôi <span className="font-mono font-bold">[ose]</span> kéo trọng âm cách 1 âm về{' '}
                  <span className="font-mono font-bold">[di]</span>.
                  <br />• Quy luật 2: <span className="font-mono font-bold">[i] + nguyên âm [a]</span> → đọc{' '}
                  <span className="font-mono font-bold text-emerald-800">/aɪ/</span>; [ose] đọc /əʊz/ (dấu huyền).
                  <br />• Ghép: <span className="font-mono">/ˈdaɪ/ → /ˈdaɪ.əɡ/ → /ˈdaɪ.əɡ.nəʊz/</span>.
                </p>
              </div>
            </div>
          </div>

          <MindmapPanel495
            centerWord="DIAGNOSE"
            centerIpa="/ˈdaɪ.əɡ.nəʊz/"
            nodes={B152_MINDMAP}
            accent={accent}
          />

          <WordPracticeGrid495
            title="Thực hành Bài 152: 38 từ đuôi [one, ose, ope, ome, ote, ole] (Trang 509)"
            subtitle="Đầy đủ Bảng ① (20 từ) và Bảng ② (18 từ kể cả 6 từ cuối trang: spectroscope, testosterone, gyroscope...)."
            words={B152_PRACTICE_WORDS}
            accent={accent}
            onDecodeWord={onDecodeWord}
            tableLabels={{ 1: 'Bảng ① (20 từ)', 2: 'Bảng ② (18 từ)' }}
            drillChoices={['/æ/', '/e/', '/ɪ/', '/ɒ/', '/aɪ/', '/əʊ/', '/ɔː/']}
            drillLabel="Luyện phản xạ nguyên âm nhấn"
          />
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 6: TRANG 510–513 — BÀI 153: total – final                   */}
      {/* ================================================================= */}
      {activeChapter === 'p510_513' && (
        <div className="space-y-5">
          {/* Interactive 1 PA vs 2 PA Switcher for 2-syllable [al, il] */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <p className="text-xs font-semibold text-blue-700">Bài học 153 · Trang 510 – 511</p>
                <h3 className="mt-0.5 font-display text-lg font-extrabold text-slate-900">
                  Từ 2 âm tiết đuôi [al, il]: Nhấn âm đầu · Đếm 1 PA (dài) vs 2 PA (ngắn)
                </h3>
              </div>
              <div className="inline-flex rounded-lg border border-slate-200 bg-slate-100 p-1">
                <button
                  type="button"
                  onClick={() => setB153Case('1pa')}
                  className={`rounded-md px-3 py-1.5 text-xs font-bold transition-colors whitespace-nowrap ${
                    b153Case === '1pa' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                  }`}
                >
                  1 PA trước [al, il] (total · final)
                </button>
                <button
                  type="button"
                  onClick={() => setB153Case('2pa')}
                  className={`rounded-md px-3 py-1.5 text-xs font-bold transition-colors whitespace-nowrap ${
                    b153Case === '2pa' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                  }`}
                >
                  ≥ 2 PA trước [al, il] (central · dental)
                </button>
              </div>
            </div>

            <div className="mt-4 grid gap-4 lg:grid-cols-12">
              <div className="rounded-xl border border-blue-200 bg-blue-50/50 p-4 lg:col-span-7">
                <p className="text-xs font-bold text-blue-900">{activeB153Rule.title}</p>
                <p className="mt-1 font-mono text-xs text-slate-700">{activeB153Rule.formula}</p>
                <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-5">
                  {activeB153Rule.mapping.map((m) => (
                    <div key={m.letter} className="rounded-lg border border-slate-200 bg-white p-2.5 text-center">
                      <p className="font-mono text-xs font-bold text-slate-500">{m.letter}</p>
                      <p className="mt-0.5 font-mono text-xs font-extrabold text-blue-700">{m.sound}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/80 p-4 lg:col-span-5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-xs font-semibold text-slate-500">Ví dụ đối chiếu (Tr. 510–511)</p>
                    <p className="mt-1 font-display text-lg font-extrabold text-slate-900">
                      {activeB153Rule.sampleWord}
                    </p>
                    <p className="font-mono text-xs font-bold text-emerald-700">{activeB153Rule.sampleIpa}</p>
                  </div>
                  <button
                    type="button"
                    aria-label="Nghe ví dụ"
                    onClick={() => speakEnglish(activeB153Rule.sampleWord.split(' ')[0], { accent })}
                    className="rounded-lg border border-slate-200 bg-white p-2 text-slate-700 hover:text-blue-700"
                  >
                    <Volume2 className="h-4 w-4" />
                  </button>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-slate-700">{activeB153Rule.sampleNote}</p>
              </div>
            </div>
          </div>

          <MindmapPanel495
            centerWord="TOTAL"
            centerIpa="/ˈtəʊ.təl/"
            nodes={B153_MINDMAP}
            accent={accent}
          />

          <ExceptionsPanel495
            title="4 Từ ngoại lệ của từ 2 âm tiết đuôi [al] (Trang 511)"
            subtitle="Ghi nhớ canal, Nepal nhấn âm 2 và medal, pedal đọc [e] ngắn /e/ dù chỉ có 1 phụ âm [d]:"
            items={B153_EXCEPTIONS}
            accent={accent}
          />

          <WordPracticeGrid495
            title="Thực hành Bài 153: 60 từ 2 âm tiết đuôi [al] (Trang 512 – 513)"
            subtitle="Trọn bộ 3 bảng từ (20 × 3 = 60 từ): luyện bật âm dài /eɪ, iː, aɪ, əʊ/ khi gặp 1 PA và âm ngắn /æ, e, ɪ, ɒ/ khi gặp 2 PA."
            words={B153_PRACTICE_WORDS}
            accent={accent}
            onDecodeWord={onDecodeWord}
            tableLabels={{ 1: 'Bảng ① (20 từ)', 2: 'Bảng ② (20 từ)', 3: 'Bảng ③ (20 từ)' }}
            drillChoices={['/eɪ/', '/iː/', '/aɪ/', '/əʊ/', '/æ/', '/e/', '/ɪ/', '/ɒ/', '/ɔː/', '/ɜː/']}
            drillLabel="Luyện phản xạ nguyên âm nhấn"
          />
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 7: TRANG 514–516 — BÀI 154: electron – comparison           */}
      {/* ================================================================= */}
      {activeChapter === 'p514_516' && (
        <div className="space-y-5">
          {/* Interactive electron vs comparison Comparator */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <p className="text-xs font-semibold text-blue-700">Bài học 154 · Trang 514 – 515</p>
                <h3 className="mt-0.5 font-display text-lg font-extrabold text-slate-900">
                  Đuôi [on, om]: 2 âm tiết nhấn âm 1 · ≥ 3 âm tiết đếm 1 PA vs 2 PA trước [on]
                </h3>
              </div>
              <div className="inline-flex rounded-lg border border-slate-200 bg-slate-100 p-1">
                <button
                  type="button"
                  onClick={() => setB154Compare('electron')}
                  className={`rounded-md px-3 py-1.5 text-xs font-bold transition-colors whitespace-nowrap ${
                    b154Compare === 'electron' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                  }`}
                >
                  2 PA → ngay trước (electron)
                </button>
                <button
                  type="button"
                  onClick={() => setB154Compare('comparison')}
                  className={`rounded-md px-3 py-1.5 text-xs font-bold transition-colors whitespace-nowrap ${
                    b154Compare === 'comparison' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                  }`}
                >
                  1 PA → cách 1 âm (comparison)
                </button>
              </div>
            </div>

            {b154Compare === 'electron' ? (
              <div className="mt-4 rounded-xl border border-blue-200 bg-blue-50/50 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-display text-xl font-extrabold text-slate-900">
                      electron <span className="font-mono text-sm text-blue-700">/ɪˈlek.trən/</span>
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-700">
                      Từ 3 âm tiết có <strong>≥ 2 phụ âm [ctr]</strong> trước <span className="font-mono">[on]</span> →
                      nhấn <strong>ngay trước [on]</strong> là <span className="font-mono font-bold">[lec] /ˈlek/</span>.
                      <br />
                      Ghép bước: <span className="font-mono font-semibold">/ˈlek/ → /ˈlek.trən/ → /ɪˈlek.trən/</span>.
                    </p>
                  </div>
                  <button
                    type="button"
                    aria-label="Nghe electron"
                    onClick={() => speakEnglish('electron', { accent })}
                    className="rounded-lg border border-blue-200 bg-white p-2 text-blue-700"
                  >
                    <Volume2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ) : (
              <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50/50 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-display text-xl font-extrabold text-slate-900">
                      comparison <span className="font-mono text-sm text-emerald-800">/kəmˈpeə.rɪ.sən/</span>
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-700">
                      Từ 4 âm tiết có <strong>1 phụ âm [s]</strong> trước <span className="font-mono">[on]</span> → nhấn{' '}
                      <strong>cách [on] 1 âm tiết</strong> là <span className="font-mono font-bold">[pa]</span> ([ar]+NA →
                      /eə/ hoặc /æ/).
                      <br />
                      Ghép bước:{' '}
                      <span className="font-mono font-semibold">/ˈpeə/ → /ˈpeə.rɪ.sən/ → /kəmˈpeə.rɪ.sən/</span>.
                    </p>
                  </div>
                  <button
                    type="button"
                    aria-label="Nghe comparison"
                    onClick={() => speakEnglish('comparison', { accent })}
                    className="rounded-lg border border-emerald-200 bg-white p-2 text-emerald-700"
                  >
                    <Volume2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}
          </div>

          <MindmapPanel495
            centerWord="ELECTRON"
            centerIpa="/ɪˈlek.trən/"
            nodes={B154_MINDMAP}
            accent={accent}
          />

          <ExceptionsPanel495
            title="2 Từ ngoại lệ đuôi [on] (Trang 515)"
            subtitle="Nhớ riêng 2 từ siêu quen thuộc này để không bị lệch trọng âm:"
            items={B154_EXCEPTIONS}
            accent={accent}
          />

          <WordPracticeGrid495
            title="Thực hành Bài 154: 48 từ đuôi [on, om] (Trang 515 – 516)"
            subtitle="Gồm Bảng ① (20 từ [on] 2 âm tiết), Bảng ② (20 từ [on] ≥ 3 âm tiết) và Bảng ③ (8 từ [om] ở Trang 515)."
            words={B154_PRACTICE_WORDS}
            accent={accent}
            onDecodeWord={onDecodeWord}
            tableLabels={{
              1: 'Bảng ① · [on] 2 âm (20 từ)',
              2: 'Bảng ② · [on] ≥ 3 âm (20 từ)',
              3: 'Bảng ③ · [om] (8 từ)',
            }}
            drillChoices={['2 âm tiết → âm 1', '1 PA → cách 1 âm', '2 PA → ngay trước']}
            drillLabel="Luyện xác định trọng âm [on, om]"
          />
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 8: TRANG 517–520 — BÀI 155, MỞ BÀI 156 & QUIZ TỔNG HỢP      */}
      {/* ================================================================= */}
      {activeChapter === 'p517_520' && (
        <div className="space-y-5">
          {/* Bài 155 Core Card */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-semibold text-blue-700">Bài học 155 · Trang 517 – 518</p>
            <h3 className="mt-0.5 font-display text-lg font-extrabold text-slate-900">
              Đuôi [ite, yte] (từ ≥ 3 âm tiết): Nhấn cách 1 âm & đọc đuôi /aɪt/ nhẹ
            </h3>
            <div className="mt-4 grid gap-3 md:grid-cols-2">
              <div className="rounded-xl border border-blue-200 bg-blue-50/50 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-display text-lg font-extrabold text-slate-900">satellite</p>
                    <p className="font-mono text-xs font-bold text-blue-700">/ˈsæ.tə.laɪt/</p>
                  </div>
                  <button
                    type="button"
                    aria-label="Nghe satellite"
                    onClick={() => speakEnglish('satellite', { accent })}
                    className="rounded-lg border border-blue-200 bg-white p-1.5 text-blue-700"
                  >
                    <Volume2 className="h-4 w-4" />
                  </button>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-700">
                  Nhấn cách <span className="font-mono font-bold">[ite]</span> 1 âm →{' '}
                  <span className="font-mono font-bold">[sa] /ˈsæ/</span>; đuôi{' '}
                  <span className="font-mono font-bold">[ite] → /aɪt/</span> (dấu huyền).
                  <br />
                  Ghép: <span className="font-mono">/ˈsæ/ → /ˈsæ.tə/ → /ˈsæ.tə.laɪt/</span>.
                </p>
              </div>

              <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-display text-lg font-extrabold text-slate-900">hydrophyte</p>
                    <p className="font-mono text-xs font-bold text-emerald-800">/ˈhaɪ.drə.faɪt/</p>
                  </div>
                  <button
                    type="button"
                    aria-label="Nghe hydrophyte"
                    onClick={() => speakEnglish('hydrophyte', { accent })}
                    className="rounded-lg border border-emerald-200 bg-white p-1.5 text-emerald-700"
                  >
                    <Volume2 className="h-4 w-4" />
                  </button>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-700">
                  Nhấn cách <span className="font-mono font-bold">[yte]</span> 1 âm →{' '}
                  <span className="font-mono font-bold">[hy]</span> ([y]+[dr] → /aɪ/);{' '}
                  <span className="font-mono font-bold">[ph] → /f/</span>;{' '}
                  <span className="font-mono font-bold">[yte] → /aɪt/</span>.
                  <br />
                  Ghép: <span className="font-mono">/ˈhaɪ/ → /ˈhaɪ.drə/ → /ˈhaɪ.drə.faɪt/</span>.
                </p>
              </div>
            </div>
          </div>

          <MindmapPanel495
            centerWord="HYDROPHYTE"
            centerIpa="/ˈhaɪ.drə.faɪt/"
            nodes={B155_MINDMAP}
            accent={accent}
          />

          <ExceptionsPanel495
            title="4 Từ ngoại lệ đuôi [ite] đọc /ɪt/ (Trang 518)"
            subtitle="Nhớ trọn bộ 4 từ thông dụng nhất có đuôi [ite] đọc ngắn /ɪt/ thay vì /aɪt/:"
            items={B155_EXCEPTIONS}
            accent={accent}
          />

          <WordPracticeGrid495
            title="Thực hành Bài 155: 24 từ đuôi [ite, yte] (Trang 519)"
            subtitle="Tất cả 24 từ đều nhấn cách [ite, yte] 1 âm tiết và khép bằng /aɪt/ (thêm dấu huyền)."
            words={B155_PRACTICE_WORDS}
            accent={accent}
            onDecodeWord={onDecodeWord}
            drillChoices={['/æ/', '/e/', '/ɪ/', '/ɒ/', '/aɪ/', '/iː/']}
            drillLabel="Luyện phản xạ âm nhấn"
          />

          {/* Mở Bài 156: surround – support (Trang 520) */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-semibold text-blue-700">Mở Bài học 156 · Trang 520</p>
            <h3 className="mt-0.5 font-display text-lg font-extrabold text-slate-900">
              surround – support: Tiền tố [su] 2 âm tiết nhấn âm 2 & phân loại [ou], [or]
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
                <p className="mt-2 text-xs leading-relaxed text-slate-700">
                  Từ 2 âm tiết đầu <span className="font-mono font-bold">[su]</span> → nhấn âm 2{' '}
                  <span className="font-mono font-bold">[rou]</span>. Quy luật chung:{' '}
                  <span className="font-mono font-bold text-blue-700">[ou] + PA (trừ R) → /aʊ/</span>.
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
                <p className="mt-2 text-xs leading-relaxed text-slate-700">
                  Từ 2 âm tiết đầu <span className="font-mono font-bold">[su]</span> → nhấn âm 2{' '}
                  <span className="font-mono font-bold">[port]</span>. Vì{' '}
                  <span className="font-mono font-bold">[or]</span> KHÔNG đứng sau [w] →{' '}
                  <span className="font-mono font-bold text-emerald-800">/ɔː/</span> (sau [w] mới đọc /ɜː/).
                </p>
              </div>
            </div>
          </div>

          <BranchExplorer495
            title="3 Cách đọc cụm [ou] + phụ âm (trừ R) · Trang 520"
            subtitle="Khởi động trước phần thực hành Bài 156 bằng sơ đồ 3 nhánh [ou] → /aʊ/ · /ʌ/ · /uː/."
            branches={B156_OU_BRANCHES}
            accent={accent}
          />

          {/* 15-Second Summary Table Trang 495–520 */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-semibold text-blue-700">Bảng chốt nhớ nhanh trong 15 giây</p>
            <h3 className="mt-0.5 font-display text-lg font-extrabold text-slate-900">
              Tổng hợp 8 quy luật vàng Trang 495 – 520
            </h3>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-slate-600">
                    <th className="px-3 py-2.5 font-bold">Bài · Trang</th>
                    <th className="px-3 py-2.5 font-bold">Dấu hiệu</th>
                    <th className="px-3 py-2.5 font-bold">Quy luật cốt lõi</th>
                    <th className="px-3 py-2.5 font-bold">Ví dụ mẫu</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  <tr>
                    <td className="px-3 py-2.5 font-mono font-bold text-slate-900 whitespace-nowrap">TH B148 · 495</td>
                    <td className="px-3 py-2.5 font-mono font-bold text-blue-700">[ile] vs [ule]</td>
                    <td className="px-3 py-2.5">Nhấn âm 1; trước [ile] đếm PA, trước [ule] [o] luôn /ɒ/</td>
                    <td className="px-3 py-2.5 font-mono">profile /ˈprəʊ.faɪl/ · module /ˈmɒ.djuːl/</td>
                  </tr>
                  <tr>
                    <td className="px-3 py-2.5 font-mono font-bold text-slate-900 whitespace-nowrap">B149 · 496–498</td>
                    <td className="px-3 py-2.5 font-mono font-bold text-blue-700">[re]+NA+[ing/er]</td>
                    <td className="px-3 py-2.5">3 âm tiết nhấn âm 2; [ur]+PA→/ɜː/, [u]+2 PA→/ʌ/</td>
                    <td className="px-3 py-2.5 font-mono">returning /rɪˈtɜː.nɪŋ/ · resulting /rɪˈzʌl.tɪŋ/</td>
                  </tr>
                  <tr>
                    <td className="px-3 py-2.5 font-mono font-bold text-slate-900 whitespace-nowrap">B150 · 499–502</td>
                    <td className="px-3 py-2.5 font-mono font-bold text-blue-700">Đuôi [val, sal]</td>
                    <td className="px-3 py-2.5">Nhấn ngay trước [al]; trước là NA → âm dài, có PA → âm ngắn</td>
                    <td className="px-3 py-2.5 font-mono">survival /səˈvaɪ.vəl/ · proposal /prəˈpəʊ.zəl/</td>
                  </tr>
                  <tr>
                    <td className="px-3 py-2.5 font-mono font-bold text-slate-900 whitespace-nowrap">B151 · 503–506</td>
                    <td className="px-3 py-2.5 font-mono font-bold text-blue-700">Đuôi [al] đa âm</td>
                    <td className="px-3 py-2.5">1 PA/NA → cách [al] 1 âm; 2 PA → ngay trước [al]</td>
                    <td className="px-3 py-2.5 font-mono">external /ɪkˈstɜː.nəl/ · bilateral /baɪˈlæ.tə.rəl/</td>
                  </tr>
                  <tr>
                    <td className="px-3 py-2.5 font-mono font-bold text-slate-900 whitespace-nowrap">B152 · 507–509</td>
                    <td className="px-3 py-2.5 font-mono font-bold text-blue-700">[o]+1 PA+[e]</td>
                    <td className="px-3 py-2.5">Nhấn cách [o] 1 âm; đuôi [one, ose, ope...] đọc /əʊ/ nhẹ</td>
                    <td className="px-3 py-2.5 font-mono">microphone /ˈmaɪ.krə.fəʊn/ · diagnose /ˈdaɪ.əɡ.nəʊz/</td>
                  </tr>
                  <tr>
                    <td className="px-3 py-2.5 font-mono font-bold text-slate-900 whitespace-nowrap">B153 · 510–513</td>
                    <td className="px-3 py-2.5 font-mono font-bold text-blue-700">2 âm [al, il]</td>
                    <td className="px-3 py-2.5">Nhấn âm 1; 1 PA trước [al, il] → âm dài, 2 PA → âm ngắn</td>
                    <td className="px-3 py-2.5 font-mono">total /ˈtəʊ.təl/ · final /ˈfaɪ.nəl/</td>
                  </tr>
                  <tr>
                    <td className="px-3 py-2.5 font-mono font-bold text-slate-900 whitespace-nowrap">B154 · 514–516</td>
                    <td className="px-3 py-2.5 font-mono font-bold text-blue-700">Đuôi [on, om]</td>
                    <td className="px-3 py-2.5">2 âm nhấn âm 1; ≥ 3 âm: 1 PA cách 1 âm, 2 PA ngay trước</td>
                    <td className="px-3 py-2.5 font-mono">electron /ɪˈlek.trən/ · comparison /kəmˈpeə.rɪ.sən/</td>
                  </tr>
                  <tr>
                    <td className="px-3 py-2.5 font-mono font-bold text-slate-900 whitespace-nowrap">B155–156 · 517–520</td>
                    <td className="px-3 py-2.5 font-mono font-bold text-blue-700">[ite, yte] & [su]</td>
                    <td className="px-3 py-2.5">[ite, yte] cách 1 âm + /aɪt/; [su] 2 âm nhấn âm 2 + [ou]→/aʊ/</td>
                    <td className="px-3 py-2.5 font-mono">satellite /ˈsæ.tə.laɪt/ · surround /səˈraʊnd/</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* 8-Question Rapid Quiz */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <p className="text-xs font-semibold text-blue-700">Kiểm tra nhanh Trang 495 – 520</p>
                <h3 className="mt-0.5 font-display text-lg font-extrabold text-slate-900">
                  8 câu trắc nghiệm tự chấm — Chốt Phần XII & Bứt tốc Phần XIII
                </h3>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs font-bold tabular-nums text-slate-700">
                  Đúng {rapidScore}/{P495_520_RAPID_QUIZ.length} ({rapidAnswered}/{P495_520_RAPID_QUIZ.length} câu)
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
              {P495_520_RAPID_QUIZ.map((q, idx) => {
                const picked = rapidPicks[q.id];
                const isRight = picked === q.correct;
                return (
                  <div key={q.id} className="rounded-xl border border-slate-200 bg-slate-50/60 p-4">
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
          onClick={() => chapterIdx > 0 && goChapter(CHAPTERS_495_520[chapterIdx - 1].id)}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Chặng trước
        </button>

        {chapterIdx < CHAPTERS_495_520.length - 1 ? (
          <button
            type="button"
            onClick={() => goChapter(CHAPTERS_495_520[chapterIdx + 1].id)}
            className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 whitespace-nowrap"
          >
            Chặng tiếp ({CHAPTERS_495_520[chapterIdx + 1].pages})
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        ) : (
          <button
            type="button"
            onClick={() =>
              onOpenPages521To542 ? onOpenPages521To542() : onNavigate('curriculum', 'l-p13-1')
            }
            className="inline-flex items-center gap-2 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-800 whitespace-nowrap"
          >
            Sang tiếp Trang 521 – 542 (Chốt sách · Bài 156 – 163)
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        )}
      </div>
    </div>
  );
}
