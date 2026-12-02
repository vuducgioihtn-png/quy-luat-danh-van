import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  Circle,
  Eye,
  EyeOff,
  GitBranch,
  RotateCcw,
  Search,
  Sparkles,
  Volume2,
  Wand2,
} from 'lucide-react';
import {
  B136_CONSONANT_X_BRANCHES,
  B136_MINDMAP,
  B136_PRACTICE_WORDS,
  B137_DUAL_STRESS_PAIRS,
  B137_MINDMAP,
  B137_PRACTICE_WORDS,
  B138_EXCEPTIONS,
  B138_MINDMAP,
  B138_PRACTICE_WORDS,
  B139_INVARIANT_CONSONANTS,
  B139_MINDMAP,
  B139_PRACTICE_WORDS,
  B140_MINDMAP,
  B140_PRACTICE_WORDS,
  B140_UR_BRANCHES,
  B141_CONSONANT_N_BRANCHES,
  B141_MINDMAP,
  B141_PRACTICE_WORDS,
  B142_FINAL_X_VOWELS,
  B142_MINDMAP,
  BranchItem453,
  ExceptionWord453,
  MindmapNode453,
  P453_473_RAPID_QUIZ,
  PracticeWord453,
} from '../data/pages453To473Data';
import { Accent, speakEnglish } from '../utils/speech';
import { AppTab } from './Navbar';

interface Pages453To473ViewProps {
  accent: Accent;
  completedChapters: string[];
  onToggleChapter: (chapterId: string) => void;
  onNavigate: (tab: AppTab, lessonId?: string) => void;
  onDecodeWord: (word: string) => void;
  onOpenPages474To494?: () => void;
}

type Chapter453Id =
  | 'p453_455'
  | 'p456_458'
  | 'p459_461'
  | 'p462_464'
  | 'p465_468'
  | 'p469_471'
  | 'p472_473';

const CHAPTERS_453_473: {
  id: Chapter453Id;
  pages: string;
  shortTitle: string;
  subtitle: string;
  partLabel: string;
}[] = [
  {
    id: 'p453_455',
    pages: 'Trang 453 – 455',
    shortTitle: 'Bài 136 (tiếp): Phụ âm [x] & [ex]',
    subtitle: 'Sơ đồ [x] (/ɡˈz/ · /kˈs/ · /ks/) & 44 từ thực hành',
    partLabel: 'Phần XI · Bài 136 (tiếp & TH)',
  },
  {
    id: 'p456_458',
    pages: 'Trang 456 – 458',
    shortTitle: 'Bài 137: importing – imposing',
    subtitle: 'Tiền tố [im], 4 cặp [v]/[n] & 40 từ thực hành',
    partLabel: 'Phần XI · Nguyên âm [or]',
  },
  {
    id: 'p459_461',
    pages: 'Trang 459 – 461',
    shortTitle: 'Bài 138: auto – autograph',
    subtitle: 'Cụm [au] luôn /ɔː/, [aph]→/æf/ · 3 ngoại lệ',
    partLabel: 'Phần XI · Nguyên âm [au]',
  },
  {
    id: 'p462_464',
    pages: 'Trang 462 – 464',
    shortTitle: 'Bài 139: moderator – fornicator',
    subtitle: 'Đuôi [ator], 12 PA giữ nguyên & 56 từ luyện đọc',
    partLabel: 'Chốt Phần XI · [or] & [au]',
  },
  {
    id: 'p465_468',
    pages: 'Trang 465 – 468',
    shortTitle: 'Phần XII · Bài 140: bustle – burgle',
    subtitle: 'Mở khóa [ur] (/ɜː/ vs /jʊə/), [le] & [stle] câm [t]',
    partLabel: 'Mở khóa Phần XII · Nguyên âm [ur]',
  },
  {
    id: 'p469_471',
    pages: 'Trang 469 – 471',
    shortTitle: 'Bài 141: singular – particular',
    subtitle: 'Dấu hiệu [ula], sơ đồ 3 âm [n] (/ŋ/ vs /n/) & 32 từ',
    partLabel: 'Phần XII · Nguyên âm [ur]',
  },
  {
    id: 'p472_473',
    pages: 'Trang 472 – 473',
    shortTitle: 'Bài 142: suffix – paradox & Quiz chốt cụm',
    subtitle: 'Đuôi [x] (/æks, eks, ɪks, ɒks, ʌks/), bảng 15 giây & 8 câu hỏi',
    partLabel: 'Phần XII · Bài 142 & Tổng kết',
  },
];

// =========================================================================
// REUSABLE SUB-COMPONENTS
// =========================================================================

function MindmapPanel453({
  centerWord,
  centerIpa,
  nodes,
  accent,
}: {
  centerWord: string;
  centerIpa: string;
  nodes: MindmapNode453[];
  accent: Accent;
}) {
  const [selectedId, setSelectedId] = useState<string>(nodes[0]?.id ?? '');
  const activeNode = nodes.find((n) => n.id === selectedId) ?? nodes[0];

  const toneBorder = (tone: MindmapNode453['tone'], isActive: boolean) => {
    if (!isActive) return 'border-slate-200 bg-white hover:border-slate-300';
    switch (tone) {
      case 'rose':
        return 'border-rose-400 bg-rose-50/70';
      case 'amber':
        return 'border-amber-400 bg-amber-50/70';
      case 'emerald':
        return 'border-emerald-400 bg-emerald-50/70';
      case 'indigo':
        return 'border-indigo-400 bg-indigo-50/70';
    }
  };

  const toneStep = (tone: MindmapNode453['tone']) => {
    switch (tone) {
      case 'rose':
        return 'bg-rose-600 text-white';
      case 'amber':
        return 'bg-amber-600 text-white';
      case 'emerald':
        return 'bg-emerald-600 text-white';
      case 'indigo':
        return 'bg-indigo-600 text-white';
    }
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div>
          <p className="text-xs font-semibold text-blue-700">Sơ đồ tư duy 4 nhánh (nhấn từng nhánh để xem chi tiết)</p>
          <div className="mt-1 flex items-baseline gap-2.5">
            <h4 className="font-display text-lg font-extrabold tracking-tight text-slate-900">
              {centerWord}
            </h4>
            <span className="font-mono text-sm font-semibold text-blue-700">{centerIpa}</span>
          </div>
        </div>
        <button
          type="button"
          onClick={() => speakEnglish(centerWord.toLowerCase(), { accent })}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 whitespace-nowrap"
        >
          <Volume2 className="h-3.5 w-3.5" />
          Nghe phát âm
        </button>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {nodes.map((node) => {
          const isActive = node.id === activeNode?.id;
          return (
            <button
              key={node.id}
              type="button"
              onClick={() => setSelectedId(node.id)}
              className={`rounded-xl border p-3.5 text-left transition-colors ${toneBorder(node.tone, isActive)}`}
            >
              <div className="flex items-center gap-2">
                <span
                  className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md font-mono text-[11px] font-bold ${toneStep(node.tone)}`}
                >
                  {node.step}
                </span>
                <span className="text-xs font-bold text-slate-900">{node.title}</span>
              </div>
              <p className="mt-2 font-mono text-xs font-semibold text-slate-800">{node.rule}</p>
            </button>
          );
        })}
      </div>

      {activeNode && (
        <div className="mt-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700">
          <span className="font-semibold text-slate-900">
            Nhánh {activeNode.step} · {activeNode.title}:
          </span>{' '}
          {activeNode.detail}
        </div>
      )}
    </div>
  );
}

function BranchExplorer453({
  title,
  subtitle,
  branches,
  accent,
}: {
  title: string;
  subtitle: string;
  branches: BranchItem453[];
  accent: Accent;
}) {
  const [selectedId, setSelectedId] = useState<string>(branches[0]?.id ?? '');
  const active = branches.find((b) => b.id === selectedId) ?? branches[0];

  const toneActive = (tone: BranchItem453['tone']) => {
    switch (tone) {
      case 'blue':
        return 'border-blue-500 bg-blue-50/70 text-blue-900';
      case 'emerald':
        return 'border-emerald-500 bg-emerald-50/70 text-emerald-900';
      case 'amber':
        return 'border-amber-500 bg-amber-50/70 text-amber-900';
      case 'rose':
        return 'border-rose-500 bg-rose-50/70 text-rose-900';
    }
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5">
      <div className="flex items-start gap-2.5">
        <GitBranch className="mt-0.5 h-4 w-4 shrink-0 text-blue-700" />
        <div>
          <h4 className="font-display text-base font-extrabold text-slate-900">{title}</h4>
          <p className="mt-0.5 text-xs text-slate-600">{subtitle}</p>
        </div>
      </div>

      <div
        className={`mt-4 grid gap-2.5 sm:grid-cols-2 ${
          branches.length >= 4 ? 'lg:grid-cols-4' : branches.length === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-2'
        }`}
      >
        {branches.map((b) => {
          const isSelected = b.id === active?.id;
          return (
            <button
              key={b.id}
              type="button"
              onClick={() => setSelectedId(b.id)}
              className={`rounded-xl border p-3.5 text-left transition-colors ${
                isSelected
                  ? toneActive(b.tone)
                  : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold">{b.label}</span>
                <span className="font-mono text-sm font-extrabold">{b.sound}</span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed opacity-85">{b.condition}</p>
            </button>
          );
        })}
      </div>

      {active && (
        <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50/80 p-4">
          <p className="text-xs font-semibold text-slate-500">
            Ví dụ minh họa cho <strong className="text-slate-900">{active.label}</strong> ({active.sound}):
          </p>
          <div className="mt-2.5 grid gap-2.5 sm:grid-cols-3">
            {active.examples.map((ex) => (
              <div
                key={`${active.id}-${ex.word}`}
                className="flex items-center justify-between gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2.5"
              >
                <div className="min-w-0">
                  <p className="truncate font-display text-sm font-bold text-slate-900">{ex.word}</p>
                  <p className="font-mono text-xs font-semibold text-blue-700">{ex.ipa}</p>
                  <p className="mt-0.5 text-[11px] text-slate-500">{ex.note}</p>
                </div>
                <button
                  type="button"
                  aria-label={`Nghe ${ex.word}`}
                  onClick={() => speakEnglish(ex.word, { accent })}
                  className="shrink-0 rounded-lg border border-slate-200 bg-slate-50 p-1.5 text-slate-600 hover:border-blue-300 hover:text-blue-700"
                >
                  <Volume2 className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function ExceptionsPanel453({
  title,
  subtitle,
  items,
  accent,
}: {
  title: string;
  subtitle: string;
  items: ExceptionWord453[];
  accent: Accent;
}) {
  return (
    <div className="rounded-2xl border border-amber-200 bg-amber-50/50 p-5">
      <div className="flex items-start gap-2.5">
        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
        <div>
          <h4 className="font-display text-base font-extrabold text-amber-950">{title}</h4>
          <p className="mt-0.5 text-xs text-amber-900/80">{subtitle}</p>
        </div>
      </div>

      <div className="mt-3.5 grid gap-2.5 sm:grid-cols-3">
        {items.map((item) => (
          <div
            key={item.word}
            className="flex items-start justify-between gap-2 rounded-xl border border-amber-200 bg-white p-3"
          >
            <div className="min-w-0">
              <p className="font-display text-sm font-bold text-slate-900">{item.word}</p>
              <p className="font-mono text-xs font-semibold text-amber-800">{item.ipa}</p>
              <p className="mt-1 text-[11px] leading-snug text-slate-600">{item.note}</p>
            </div>
            <button
              type="button"
              aria-label={`Nghe ${item.word}`}
              onClick={() => speakEnglish(item.word, { accent })}
              className="shrink-0 rounded-lg border border-amber-200 bg-amber-50 p-1.5 text-amber-800 hover:bg-amber-100"
            >
              <Volume2 className="h-3.5 w-3.5" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

function WordPracticeGrid453({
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
  words: PracticeWord453[];
  accent: Accent;
  onDecodeWord: (word: string) => void;
  tableLabels?: { 1: string; 2: string; 3?: string };
  drillChoices?: string[];
  drillLabel?: string;
}) {
  const [tableFilter, setTableFilter] = useState<'all' | 1 | 2 | 3>('all');
  const [query, setQuery] = useState('');
  const [hideIpa, setHideIpa] = useState(false);
  const [drillMode, setDrillMode] = useState(false);
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const hasTable2 = useMemo(() => words.some((w) => w.table === 2), [words]);
  const hasTable3 = useMemo(() => words.some((w) => w.table === 3), [words]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return words.filter((w) => {
      if (tableFilter !== 'all' && w.table !== tableFilter) return false;
      if (!q) return true;
      return (
        w.word.toLowerCase().includes(q) ||
        w.ipa.toLowerCase().includes(q) ||
        w.rule.toLowerCase().includes(q)
      );
    });
  }, [words, tableFilter, query]);

  const drillEligible = useMemo(() => {
    if (!drillChoices) return [];
    return filtered.filter((w) => drillChoices.includes(w.sound));
  }, [filtered, drillChoices]);

  const drillCorrectCount = useMemo(() => {
    return drillEligible.filter((w) => answers[w.word] === w.sound).length;
  }, [drillEligible, answers]);

  const drillAnsweredCount = useMemo(() => {
    return drillEligible.filter((w) => Boolean(answers[w.word])).length;
  }, [drillEligible, answers]);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5">
      <div className="flex flex-col justify-between gap-3 border-b border-slate-100 pb-4 lg:flex-row lg:items-end">
        <div>
          <h4 className="font-display text-lg font-extrabold text-slate-900">{title}</h4>
          <p className="mt-0.5 text-xs text-slate-600">{subtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setHideIpa((v) => !v)}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
              hideIpa
                ? 'border-slate-900 bg-slate-900 text-white'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            {hideIpa ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
            {hideIpa ? 'Hiện lại IPA' : 'Ẩn IPA tự đọc'}
          </button>

          {drillChoices && drillChoices.length >= 2 && (
            <button
              type="button"
              onClick={() => {
                setDrillMode((v) => !v);
                if (!drillMode) setHideIpa(true);
              }}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                drillMode
                  ? 'border-blue-700 bg-blue-700 text-white'
                  : 'border-blue-200 bg-blue-50 text-blue-800 hover:bg-blue-100'
              }`}
            >
              <Sparkles className="h-3.5 w-3.5" />
              {drillMode ? 'Thoát tự chấm' : drillLabel ?? 'Tự chọn âm'}
            </button>
          )}
        </div>
      </div>

      {/* Filter & Search Bar */}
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
          const picked = answers[item.word];
          const isCorrect = picked === item.sound;
          const canDrill = drillMode && drillChoices && drillChoices.includes(item.sound);

          return (
            <div
              key={`${item.table}-${item.word}`}
              className={`rounded-xl border p-3.5 transition-colors ${
                canDrill && picked
                  ? isCorrect
                    ? 'border-emerald-300 bg-emerald-50/40'
                    : 'border-rose-300 bg-rose-50/40'
                  : 'border-slate-200 bg-slate-50/40 hover:border-slate-300 hover:bg-white'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="truncate font-display text-base font-bold text-slate-900">
                    {item.word}
                  </p>
                  {!hideIpa || (canDrill && picked) ? (
                    <p className="mt-0.5 font-mono text-xs font-semibold text-blue-800">
                      {item.ipa}
                    </p>
                  ) : (
                    <p className="mt-0.5 font-mono text-xs text-slate-400">/[đang ẩn IPA]/</p>
                  )}
                </div>
                <div className="flex shrink-0 items-center gap-1">
                  <button
                    type="button"
                    aria-label={`Nghe ${item.word}`}
                    onClick={() => speakEnglish(item.word, { accent })}
                    className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-600 hover:border-blue-300 hover:text-blue-700"
                  >
                    <Volume2 className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    aria-label={`Giải mã ${item.word}`}
                    onClick={() => onDecodeWord(item.word)}
                    className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-500 hover:border-slate-300 hover:text-slate-900"
                  >
                    <Wand2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              {canDrill ? (
                <div className="mt-2.5">
                  <div className="flex flex-wrap gap-1.5">
                    {drillChoices.map((choice) => {
                      const active = picked === choice;
                      const rightChoice = picked && choice === item.sound;
                      return (
                        <button
                          key={choice}
                          type="button"
                          onClick={() => {
                            setAnswers((prev) => ({ ...prev, [item.word]: choice }));
                            speakEnglish(item.word, { accent });
                          }}
                          className={`rounded-md border px-2 py-1 font-mono text-[11px] font-bold transition-colors whitespace-nowrap ${
                            rightChoice
                              ? 'border-emerald-600 bg-emerald-600 text-white'
                              : active && !isCorrect
                              ? 'border-rose-500 bg-rose-500 text-white'
                              : 'border-slate-200 bg-white text-slate-700 hover:border-blue-300'
                          }`}
                        >
                          {choice}
                        </button>
                      );
                    })}
                  </div>
                  {picked && (
                    <p className="mt-1.5 text-[11px] leading-snug text-slate-600">{item.rule}</p>
                  )}
                </div>
              ) : (
                <p className="mt-2 text-[11px] leading-snug text-slate-600">{item.rule}</p>
              )}

              {item.highlightNote && (
                <p className="mt-1.5 text-[11px] font-semibold leading-snug text-amber-800">
                  Lưu ý: {item.highlightNote}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

// =========================================================================
// MAIN COMPONENT
// =========================================================================

export default function Pages453To473View({
  accent,
  completedChapters,
  onToggleChapter,
  onNavigate,
  onDecodeWord,
  onOpenPages474To494,
}: Pages453To473ViewProps) {
  const [activeChapter, setActiveChapter] = useState<Chapter453Id>('p453_455');
  const [imPosMode, setImPosMode] = useState<'verb' | 'noun'>('verb');
  const [uVsUrMode, setUVsUrMode] = useState<'bustle' | 'burgle'>('bustle');
  const [selectedXEnding, setSelectedXEnding] = useState<string>('[ox]');
  const [rapidPicks, setRapidPicks] = useState<Record<string, string>>({});

  const chapterIdx = CHAPTERS_453_473.findIndex((c) => c.id === activeChapter);
  const currentChapter = CHAPTERS_453_473[chapterIdx];
  const isDone = completedChapters.includes(activeChapter);

  const rapidScore = P453_473_RAPID_QUIZ.filter((q) => rapidPicks[q.id] === q.correct).length;
  const rapidAnswered = Object.keys(rapidPicks).length;

  const activeXEnding =
    B142_FINAL_X_VOWELS.find((v) => v.ending === selectedXEnding) ?? B142_FINAL_X_VOWELS[3];

  const goChapter = (id: Chapter453Id) => {
    setActiveChapter(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="space-y-6">
      {/* 7-Chapter Balanced Navigation Grid (4 on row 1, 2+2 flush on row 2) */}
      <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
        {CHAPTERS_453_473.map((ch, idx) => {
          const active = ch.id === activeChapter;
          const done = completedChapters.includes(ch.id);
          const isLast = idx === CHAPTERS_453_473.length - 1;
          return (
            <button
              key={ch.id}
              type="button"
              onClick={() => goChapter(ch.id)}
              className={`flex flex-col justify-between rounded-xl border p-3.5 text-left transition-colors ${
                isLast ? 'sm:col-span-2 lg:col-span-2' : ''
              } ${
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
                    className={`h-4 w-4 shrink-0 ${active ? 'text-slate-600' : 'text-slate-300'}`}
                  />
                )}
              </div>
              <p className="mt-1.5 text-xs font-bold leading-snug">{ch.shortTitle}</p>
              <p
                className={`mt-1 line-clamp-2 text-[11px] leading-snug ${
                  active ? 'text-slate-300' : 'text-slate-500'
                }`}
              >
                {ch.subtitle}
              </p>
            </button>
          );
        })}
      </div>

      {/* Chapter Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-4">
        <div>
          <p className="text-xs font-semibold text-blue-700">
            {currentChapter.partLabel} · {currentChapter.pages}
          </p>
          <h2 className="mt-0.5 font-display text-xl font-extrabold text-slate-900">
            {currentChapter.shortTitle}
          </h2>
        </div>

        <button
          type="button"
          onClick={() => onToggleChapter(activeChapter)}
          className={`inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
            isDone
              ? 'border-emerald-600 bg-emerald-600 text-white hover:bg-emerald-700'
              : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'
          }`}
        >
          {isDone ? <CheckCircle2 className="h-4 w-4" /> : <Circle className="h-4 w-4" />}
          {isDone ? 'Đã nắm vững chặng này' : 'Đánh dấu đã nắm vững'}
        </button>
      </div>

      {/* ================================================================= */}
      {/* CHẶNG 1: TRANG 453–455 — BÀI 136 TIẾP & TH · PHỤ ÂM [x]           */}
      {/* ================================================================= */}
      {activeChapter === 'p453_455' && (
        <div className="space-y-5">
          {/* explore vs exploration [ex] contrast */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-semibold text-blue-700">Bài 136 (tiếp) · Trang 453</p>
            <h3 className="mt-0.5 font-display text-lg font-extrabold text-slate-900">
              Cùng mở đầu bằng [ex], vì sao explore đọc /ɪkˈs/ còn exploration đọc /ˌeks/?
            </h3>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-display text-base font-extrabold text-slate-900">explore</p>
                    <p className="font-mono text-xs font-bold text-blue-800">/ɪkˈsplɔː/</p>
                  </div>
                  <button
                    type="button"
                    aria-label="Nghe explore"
                    onClick={() => speakEnglish('explore', { accent })}
                    className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-600 hover:text-blue-700"
                  >
                    <Volume2 className="h-4 w-4" />
                  </button>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-700">
                  Trọng âm (`&apos;`) rơi ở <span className="font-mono font-bold">[or]</span> → <span className="font-mono">[x]</span> đứng{' '}
                  <strong>trước trọng âm</strong> và sau nó là phụ âm [p] → đọc <span className="font-mono font-bold">/kˈs/</span>, ghép [e] không nhấn thành{' '}
                  <span className="font-mono font-bold text-blue-800">/ɪkˈs/</span>.
                </p>
                <p className="mt-2 font-mono text-[11px] text-slate-500">/ˈplɔː/ → /ɪkˈsplɔː/</p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-display text-base font-extrabold text-slate-900">exploration</p>
                    <p className="font-mono text-xs font-bold text-emerald-800">/ˌeks.pləˈreɪ.ʃən/</p>
                  </div>
                  <button
                    type="button"
                    aria-label="Nghe exploration"
                    onClick={() => speakEnglish('exploration', { accent })}
                    className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-600 hover:text-emerald-700"
                  >
                    <Volume2 className="h-4 w-4" />
                  </button>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-700">
                  Trọng âm chính ở <span className="font-mono font-bold">[ra]</span> (/eɪ/), trọng âm phụ (`,`) ở{' '}
                  <span className="font-mono font-bold">[e]</span> (/e/) → <span className="font-mono">[x]</span> đứng <strong>sau trọng âm</strong> nên đọc{' '}
                  <span className="font-mono font-bold text-emerald-800">/ks/</span> → <span className="font-mono font-bold">/ˌeks/</span>!
                </p>
                <p className="mt-2 font-mono text-[11px] text-slate-500">/ˈreɪ.ʃən/ → /ˌeks.pləˈreɪ.ʃən/</p>
              </div>
            </div>
          </div>

          <BranchExplorer453
            title="Sơ đồ 3 cách đọc của phụ âm [x] (Trang 453)"
            subtitle="Mẹo nhìn trong 1 giây: xét vị trí [x] so với trọng âm, rồi kiểm tra sau [x] là nguyên âm hay phụ âm."
            branches={B136_CONSONANT_X_BRANCHES}
            accent={accent}
          />

          <MindmapPanel453
            centerWord="EXPLORE"
            centerIpa="/ɪkˈsplɔː/"
            nodes={B136_MINDMAP}
            accent={accent}
          />

          <WordPracticeGrid453
            title="Thực hành Bài 136: 44 từ tiền tố [ex] (Trang 454 – 455)"
            subtitle="Bật chế độ tự chấm để luyện phản xạ chọn /ɡˈz/ vs /kˈs/ (cẩn thận [h] câm trong exhort, exhume vs [h] đọc rõ trong exhaling!)."
            words={B136_PRACTICE_WORDS}
            accent={accent}
            onDecodeWord={onDecodeWord}
            tableLabels={{ 1: 'Bảng ① Tr.454 (20 từ)', 2: 'Bảng ② Tr.455 (24 từ)' }}
            drillChoices={['/ɡˈz/', '/kˈs/']}
            drillLabel="Luyện chọn /ɡˈz/ vs /kˈs/"
          />
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 2: TRANG 456–458 — BÀI 137: importing – imposing            */}
      {/* ================================================================= */}
      {activeChapter === 'p456_458' && (
        <div className="space-y-5">
          {/* Core Rules + Assembly */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-semibold text-blue-700">Bài 137 · Tiền tố [im] &amp; so sánh [or] vs [o] (Trang 456 – 457)</p>
            <h3 className="mt-0.5 font-display text-lg font-extrabold text-slate-900">
              Quy luật [im] nhấn âm 2: importing (/ɔː/) vs imposing (/əʊ/)
            </h3>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-display text-base font-extrabold text-slate-900">importing</p>
                    <p className="font-mono text-xs font-bold text-blue-800">/ɪmˈpɔː.tɪŋ/</p>
                  </div>
                  <button
                    type="button"
                    aria-label="Nghe importing"
                    onClick={() => speakEnglish('importing', { accent })}
                    className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-600 hover:text-blue-700"
                  >
                    <Volume2 className="h-4 w-4" />
                  </button>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-700">
                  Từ 3 âm tiết có <span className="font-mono">[im] + NA + [ing]</span> → nhấn âm 2 <span className="font-mono font-bold">[por]</span>.
                  Cụm <span className="font-mono font-bold">[or]</span> không đứng sau [w] → đọc <span className="font-mono font-bold text-blue-800">/ɔː/</span>.
                </p>
                <p className="mt-2 font-mono text-[11px] text-slate-500">[por] → /ˈpɔː/ → /ˈpɔː.tɪŋ/ → /ɪmˈpɔː.tɪŋ/</p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-display text-base font-extrabold text-slate-900">imposing</p>
                    <p className="font-mono text-xs font-bold text-emerald-800">/ɪmˈpəʊ.zɪŋ/</p>
                  </div>
                  <button
                    type="button"
                    aria-label="Nghe imposing"
                    onClick={() => speakEnglish('imposing', { accent })}
                    className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-600 hover:text-emerald-700"
                  >
                    <Volume2 className="h-4 w-4" />
                  </button>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-700">
                  Nhấn âm 2 <span className="font-mono font-bold">[po]</span>. Dạng{' '}
                  <span className="font-mono font-bold">[o] + 1 phụ âm (trừ R) + [ing]</span> → đọc{' '}
                  <span className="font-mono font-bold text-emerald-800">/əʊ/</span> (trường hợp còn lại đọc /ɒ/). Chữ [s] giữa 2 nguyên âm → /z/.
                </p>
                <p className="mt-2 font-mono text-[11px] text-slate-500">[po] → /ˈpəʊ/ → /ˈpəʊ.zɪŋ/ → /ɪmˈpəʊ.zɪŋ/</p>
              </div>
            </div>
          </div>

          <MindmapPanel453
            centerWord="IMPOSING"
            centerIpa="/ɪmˈpəʊ.zɪŋ/"
            nodes={B137_MINDMAP}
            accent={accent}
          />

          {/* Interactive 4 Dual-Stress [v] vs [n] Pairs */}
          <div className="rounded-2xl border border-amber-200 bg-amber-50/40 p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs font-semibold text-amber-800">Từ có 2 cách đọc (Trang 457)</p>
                <h4 className="mt-0.5 font-display text-base font-extrabold text-amber-950">
                  4 cặp từ [im] đổi trọng âm giữa Động từ [v] &amp; Danh từ [n]
                </h4>
              </div>
              <div className="inline-flex rounded-lg border border-amber-200 bg-white p-1">
                <button
                  type="button"
                  onClick={() => setImPosMode('verb')}
                  className={`rounded-md px-3 py-1.5 text-xs font-bold transition-colors whitespace-nowrap ${
                    imPosMode === 'verb' ? 'bg-slate-900 text-white' : 'text-slate-600'
                  }`}
                >
                  Động từ [v] · Nhấn âm 2
                </button>
                <button
                  type="button"
                  onClick={() => setImPosMode('noun')}
                  className={`rounded-md px-3 py-1.5 text-xs font-bold transition-colors whitespace-nowrap ${
                    imPosMode === 'noun' ? 'bg-slate-900 text-white' : 'text-slate-600'
                  }`}
                >
                  Danh từ [n] · Nhấn âm 1
                </button>
              </div>
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {B137_DUAL_STRESS_PAIRS.map((pair) => (
                <div
                  key={pair.word}
                  className="rounded-xl border border-amber-200 bg-white p-3.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-display text-base font-extrabold text-slate-900">
                      {pair.word}{' '}
                      <span className="font-mono text-xs font-bold text-amber-700">
                        {imPosMode === 'verb' ? '[v]' : '[n]'}
                      </span>
                    </p>
                    <button
                      type="button"
                      aria-label={`Nghe ${pair.word}`}
                      onClick={() => speakEnglish(pair.word, { accent })}
                      className="rounded-lg border border-amber-200 bg-amber-50 p-1.5 text-amber-800 hover:bg-amber-100"
                    >
                      <Volume2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <p className="mt-1 font-mono text-sm font-extrabold text-blue-800">
                    {imPosMode === 'verb' ? pair.verbIpa : pair.nounIpa}
                  </p>
                  <p className="mt-0.5 font-mono text-[11px] text-slate-400">
                    Đối lập: {imPosMode === 'verb' ? `${pair.nounIpa} [n]` : `${pair.verbIpa} [v]`}
                  </p>
                  <p className="mt-1.5 text-[11px] text-slate-600">{pair.meaning}</p>
                </div>
              ))}
            </div>
          </div>

          <WordPracticeGrid453
            title="Thực hành Bài 137: 40 từ tiền tố [im] (Trang 458)"
            subtitle="Tất cả 40 từ đều nhấn âm tiết thứ hai. Luyện phản xạ các nguyên âm [or, o, a, e, i, u] ngay sau [im]."
            words={B137_PRACTICE_WORDS}
            accent={accent}
            onDecodeWord={onDecodeWord}
            tableLabels={{ 1: 'Bảng ① (20 từ)', 2: 'Bảng ② (đuôi -ing · 20 từ)' }}
            drillChoices={['/ɔː/', '/əʊ/', '/e/', '/aɪ/', '/æ/']}
            drillLabel="Luyện chọn âm nhấn"
          />
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 3: TRANG 459–461 — BÀI 138: auto – autograph · CỤM [au]     */}
      {/* ================================================================= */}
      {activeChapter === 'p459_461' && (
        <div className="space-y-5">
          {/* [au] Golden Rule Card */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-semibold text-blue-700">Bài 138 · Quy luật vàng cụm nguyên âm [au] (Trang 459 – 460)</p>
            <h3 className="mt-0.5 font-display text-lg font-extrabold text-slate-900">
              Cụm [au] siêu dễ nhớ: Nhấn hay KHÔNG nhấn đều đọc /ɔː/!
            </h3>

            <div className="mt-4 grid gap-3 md:grid-cols-3">
              <div className="rounded-xl border border-blue-200 bg-blue-50/50 p-4">
                <p className="font-mono text-xs font-bold text-blue-800">1. Trọng âm [o] cuối &amp; [aph]</p>
                <ul className="mt-1.5 space-y-1 text-xs leading-relaxed text-slate-700">
                  <li>• <strong>[o] cuối từ:</strong> nhấn ngay trước [o] (<em>auto</em>).</li>
                  <li>• <strong>3 âm tiết có [au]+PA cuối:</strong> nhấn âm 1 (<em>astronaut</em>).</li>
                  <li>• <strong>3 âm tiết có [aph] cuối:</strong> nhấn âm 1 (<em>autograph</em>).</li>
                </ul>
              </div>

              <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4">
                <p className="font-mono text-xs font-bold text-emerald-800">2. Nguyên âm [au] luôn là /ɔː/</p>
                <ul className="mt-1.5 space-y-1 text-xs leading-relaxed text-slate-700">
                  <li>• <strong>Nhấn trọng âm:</strong> đọc <span className="font-mono font-bold">/ˈɔː/</span> cao, <strong>thêm dấu sắc</strong>.</li>
                  <li>• <strong>Không nhấn trọng âm:</strong> vẫn đọc <span className="font-mono font-bold">/ɔː/</span>, <strong>thêm dấu huyền</strong> (vd: <em>authentic, audition</em>).</li>
                </ul>
              </div>

              <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-4">
                <p className="font-mono text-xs font-bold text-amber-800">3. Đuôi [o] &amp; [aph] không nhấn</p>
                <ul className="mt-1.5 space-y-1 text-xs leading-relaxed text-slate-700">
                  <li>• <strong>[o] cuối từ:</strong> luôn đọc <span className="font-mono font-bold">/əʊ/</span> + dấu huyền (<em>auto</em> /ˈɔː.təʊ/).</li>
                  <li>• <strong>[aph]:</strong> [a] đọc /æ/, [ph] đọc /f/ → <span className="font-mono font-bold">/æf/</span> + dấu huyền (<em>autograph</em> /ˈɔː.tə.ɡræf/).</li>
                </ul>
              </div>
            </div>
          </div>

          <MindmapPanel453
            centerWord="AUTOGRAPH"
            centerIpa="/ˈɔː.tə.ɡræf/"
            nodes={B138_MINDMAP}
            accent={accent}
          />

          <ExceptionsPanel453
            title="3 Từ ngoại lệ duy nhất của [au] cần nhớ (Trang 460)"
            subtitle="Hầu như mọi từ chứa [au] đều đọc /ɔː/, chỉ cần loại trừ 3 từ quen thuộc sau:"
            items={B138_EXCEPTIONS}
            accent={accent}
          />

          <WordPracticeGrid453
            title="Thực hành Bài 138: 36 từ cụm [au] (Trang 461)"
            subtitle="So sánh trực tiếp Bảng ① ([au] nhấn trọng âm → dấu sắc) và Bảng ② ([au] không nhấn → vẫn /ɔː/ kèm dấu huyền)."
            words={B138_PRACTICE_WORDS}
            accent={accent}
            onDecodeWord={onDecodeWord}
            tableLabels={{ 1: 'Bảng ① ([au] nhấn · 20 từ)', 2: 'Bảng ② ([au] nhẹ · 16 từ)' }}
            drillChoices={['Nhấn [au]', 'Phụ [au]', 'Không nhấn [au]']}
            drillLabel="Phân loại trạng thái [au]"
          />
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 4: TRANG 462–464 — BÀI 139: moderator – fornicator          */}
      {/* ================================================================= */}
      {activeChapter === 'p462_464' && (
        <div className="space-y-5">
          {/* [ator] Stress + 12 Invariant Consonants */}
          <div className="grid gap-4 lg:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <p className="text-xs font-semibold text-blue-700">Bài 139 · Quy luật đuôi [ator] (Trang 462 – 463)</p>
              <h3 className="mt-0.5 font-display text-lg font-extrabold text-slate-900">
                moderator (/ɒ/) vs fornicator (/ɔː/)
              </h3>
              <ul className="mt-3 space-y-2 text-xs leading-relaxed text-slate-700">
                <li className="rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5">
                  <strong>Quy luật 1 (4+ âm tiết có [ator]):</strong> trọng âm (`&apos;`) <strong>cách [ator] 1 âm tiết</strong> (<em>moderator</em> → <span className="font-mono font-bold">[mo]</span> /ɒ/; <em>fornicator</em> → <span className="font-mono font-bold">[for]</span> /ɔː/).
                </li>
                <li className="rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5">
                  <strong>Quy luật 2 (3 âm tiết có [ator]):</strong> trọng âm (`&apos;`) rơi ngay <strong>âm tiết thứ hai</strong> (vd: <em>creator</em> /kriˈeɪ.tə/, <em>equator</em> /ɪˈkweɪ.tə/).
                </li>
              </ul>

              <div className="mt-3 grid grid-cols-2 gap-2.5">
                <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-3 text-center">
                  <div className="flex items-center justify-center gap-1.5">
                    <span className="font-display text-sm font-extrabold text-slate-900">moderator</span>
                    <button
                      type="button"
                      aria-label="Nghe moderator"
                      onClick={() => speakEnglish('moderator', { accent })}
                      className="rounded-md border border-slate-200 bg-white p-1 text-slate-600 hover:text-blue-700"
                    >
                      <Volume2 className="h-3 w-3" />
                    </button>
                  </div>
                  <p className="mt-1 font-mono text-xs font-bold text-blue-800">/ˈmɒ.dɪ.reɪ.tə/</p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-3 text-center">
                  <div className="flex items-center justify-center gap-1.5">
                    <span className="font-display text-sm font-extrabold text-slate-900">fornicator</span>
                    <button
                      type="button"
                      aria-label="Nghe fornicator"
                      onClick={() => speakEnglish('fornicator', { accent })}
                      className="rounded-md border border-slate-200 bg-white p-1 text-slate-600 hover:text-blue-700"
                    >
                      <Volume2 className="h-3 w-3" />
                    </button>
                  </div>
                  <p className="mt-1 font-mono text-xs font-bold text-blue-800">/ˈfɔː.nɪ.keɪ.tə/</p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <p className="text-xs font-semibold text-blue-700">Ôn tập nhanh (Trang 462)</p>
              <h3 className="mt-0.5 font-display text-lg font-extrabold text-slate-900">
                Danh sách 12 phụ âm luôn giữ nguyên cách đọc
              </h3>
              <p className="mt-1 text-xs text-slate-600">
                Gặp 12 phụ âm này, bạn không cần phân nhánh rắc rối — cứ đọc thẳng nguyên âm thanh gốc (như chữ [f] trong <em>fornicator</em>):
              </p>
              <div className="mt-4 grid grid-cols-6 gap-2">
                {B139_INVARIANT_CONSONANTS.map((c) => (
                  <div
                    key={c}
                    className="flex h-11 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 font-mono text-sm font-extrabold text-slate-900"
                  >
                    {c}
                  </div>
                ))}
              </div>
              <p className="mt-3 text-xs text-slate-500">
                Đuôi <span className="font-mono font-bold text-slate-800">[ator]</span> ở cuối các từ 4+ âm tiết luôn giữ ổn định cụm <span className="font-mono font-bold text-blue-800">/eɪ.tə/</span>.
              </p>
            </div>
          </div>

          <MindmapPanel453
            centerWord="FORNICATOR"
            centerIpa="/ˈfɔː.nɪ.keɪ.tə/"
            nodes={B139_MINDMAP}
            accent={accent}
          />

          <WordPracticeGrid453
            title="Thực hành chốt Phần XI: 32 từ [ator] & 24 từ [au] (Trang 463 – 464)"
            subtitle="Ôn trọn vẹn [o, or, u, er] trong bảng [ator] (Trang 464) và 24 từ luyện đọc cụm [au] → /ɔː/ (Trang 463)."
            words={B139_PRACTICE_WORDS}
            accent={accent}
            onDecodeWord={onDecodeWord}
            tableLabels={{
              1: 'Bảng ① [ator] Tr.464',
              2: 'Bảng ② [ator] dài',
              3: 'Luyện đọc [au] Tr.463',
            }}
            drillChoices={['/ɔː/', '/ɒ/', '/ɜː/', '/juː/', '/əʊ/']}
            drillLabel="Luyện chọn âm nhấn"
          />
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 5: TRANG 465–468 — MỞ KHÓA PHẦN XII [ur] · BÀI 140          */}
      {/* ================================================================= */}
      {activeChapter === 'p465_468' && (
        <div className="space-y-5">
          {/* Part XII Unlock Milestone Banner */}
          <div className="rounded-2xl border border-slate-900 bg-slate-900 p-5 text-white">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-emerald-300">Mốc mới · Trang 465</p>
                <h3 className="mt-1 font-display text-2xl font-extrabold tracking-tight">
                  PHẦN XII: QUY LUẬT NHẬN DẠNG CÁCH ĐỌC [ur]
                </h3>
                <p className="mt-1.5 max-w-2xl text-sm text-slate-300">
                  Mảnh ghép cuối cùng trong bộ 5 nguyên âm đi với <span className="font-mono font-bold text-amber-300">[R]</span> (<span className="font-mono">ar · er · ir · or · ur</span>)!
                  Chỉ cần nhớ 2 nhánh: <span className="font-mono font-bold text-emerald-300">[ur] + phụ âm (≠ R) → /ɜː/</span> và{' '}
                  <span className="font-mono font-bold text-amber-300">[ur] + nguyên âm → /jʊə/</span>.
                </p>
              </div>
              <div className="flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 font-mono text-sm">
                <span className="text-emerald-300">ur+PA → /ɜː/</span>
                <span className="text-slate-500">·</span>
                <span className="text-amber-300">ur+NA → /jʊə/</span>
              </div>
            </div>
          </div>

          <BranchExplorer453
            title="Nhận dạng nhanh [ur] nhấn trọng âm & bẫy [rr] kép (Trang 467 – 468)"
            subtitle="Nhấn từng nhánh để nghe ngay sự khác biệt giữa burgle (/ɜː/), cure (/jʊə/) và curricle (/ʌ/)."
            branches={B140_UR_BRANCHES}
            accent={accent}
          />

          {/* Interactive bustle vs burgle switcher */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <p className="text-xs font-semibold text-blue-700">Bài 140 · Đuôi [le] &amp; Âm [t] câm trong [stle] (Trang 466 – 467)</p>
                <h3 className="mt-0.5 font-display text-lg font-extrabold text-slate-900">
                  So sánh trực quan: bustle (/ʌ/ · câm [t]) vs burgle (/ɜː/)
                </h3>
              </div>
              <div className="inline-flex rounded-lg border border-slate-200 bg-slate-100 p-1">
                <button
                  type="button"
                  onClick={() => setUVsUrMode('bustle')}
                  className={`rounded-md px-3 py-1.5 text-xs font-bold transition-colors whitespace-nowrap ${
                    uVsUrMode === 'bustle' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                  }`}
                >
                  bustle ([u]+3 PA &amp; [stle])
                </button>
                <button
                  type="button"
                  onClick={() => setUVsUrMode('burgle')}
                  className={`rounded-md px-3 py-1.5 text-xs font-bold transition-colors whitespace-nowrap ${
                    uVsUrMode === 'burgle' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                  }`}
                >
                  burgle ([ur]+PA &amp; [gle])
                </button>
              </div>
            </div>

            {uVsUrMode === 'bustle' ? (
              <div className="mt-4 grid gap-4 md:grid-cols-2">
                <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-4">
                  <div className="flex items-center justify-between">
                    <span className="font-display text-xl font-extrabold text-slate-900">
                      <span className="text-amber-800 underline decoration-2">bu</span>·s<span className="text-rose-600 line-through">t</span>le
                    </span>
                    <button
                      type="button"
                      aria-label="Nghe bustle"
                      onClick={() => speakEnglish('bustle', { accent })}
                      className="rounded-lg border border-amber-200 bg-white p-1.5 text-amber-800 hover:bg-amber-50"
                    >
                      <Volume2 className="h-4 w-4" />
                    </button>
                  </div>
                  <p className="mt-1 font-mono text-sm font-bold text-amber-900">/ˈbʌ.səl/</p>
                  <p className="mt-2 text-xs leading-relaxed text-slate-700">
                    Từ 2 âm tiết có <span className="font-mono">[PA + le]</span> → nhấn âm đầu. Sau [u] có 3 phụ âm (s, t, l) → [u] đọc{' '}
                    <span className="font-mono font-bold">/ʌ/</span>. <strong>Đặc biệt:</strong> cụm <span className="font-mono font-bold text-rose-700">[stle]</span> luôn{' '}
                    <strong>bỏ phụ âm /t/</strong> → đọc <span className="font-mono font-bold">/səl/</span>!
                  </p>
                </div>
                <div className="flex flex-col justify-center rounded-xl border border-slate-200 bg-slate-50/70 p-4 text-xs text-slate-700">
                  <p className="font-semibold text-slate-900">Ôn nhanh 3 cách đọc [u] nhấn trọng âm (Trang 466):</p>
                  <ul className="mt-2 space-y-1">
                    <li>1. <span className="font-mono font-bold">[u] + 2 PA trở lên</span> → <span className="font-mono font-bold">/ʌ/</span> (<em>bustle, bubble</em>)</li>
                    <li>2. <span className="font-mono font-bold">[r, l, tr, ch, j] + [u]</span> → <span className="font-mono font-bold">/uː/</span> (<em>scruple, crucible</em>)</li>
                    <li>3. <span className="font-mono font-bold">Trường hợp còn lại</span> → <span className="font-mono font-bold">/juː/</span> (<em>bugle, cubicle</em>)</li>
                  </ul>
                </div>
              </div>
            ) : (
              <div className="mt-4 grid gap-4 md:grid-cols-2">
                <div className="rounded-xl border border-blue-200 bg-blue-50/50 p-4">
                  <div className="flex items-center justify-between">
                    <span className="font-display text-xl font-extrabold text-slate-900">
                      <span className="text-blue-700 underline decoration-2">bur</span>·gle
                    </span>
                    <button
                      type="button"
                      aria-label="Nghe burgle"
                      onClick={() => speakEnglish('burgle', { accent })}
                      className="rounded-lg border border-blue-200 bg-white p-1.5 text-blue-700 hover:bg-blue-50"
                    >
                      <Volume2 className="h-4 w-4" />
                    </button>
                  </div>
                  <p className="mt-1 font-mono text-sm font-bold text-blue-800">/ˈbɜː.ɡəl/</p>
                  <p className="mt-2 text-xs leading-relaxed text-slate-700">
                    Nhấn âm đầu <span className="font-mono font-bold">[bur]</span>. Cụm <span className="font-mono font-bold">[ur] + phụ âm [g]</span> (trừ R) → đọc dài{' '}
                    <span className="font-mono font-bold text-blue-800">/ɜː/</span>. Đuôi <span className="font-mono font-bold">[gle]</span> đọc <span className="font-mono">/ɡəl/</span>.
                  </p>
                </div>
                <div className="flex flex-col justify-center rounded-xl border border-slate-200 bg-slate-50/70 p-4 text-xs text-slate-700">
                  <p className="font-semibold text-slate-900">Quy luật trọng âm [le] cho từ dài (Trang 466):</p>
                  <ul className="mt-2 space-y-1">
                    <li>• <strong>2 âm tiết:</strong> luôn nhấn âm đầu (<em>burgle, hurdle</em>).</li>
                    <li>• <strong>3+ âm tiết, 1 PA trước [le]:</strong> cách [le] 1 âm (<em>cubicle, crucible</em>).</li>
                    <li>• <strong>3+ âm tiết, 2 PA trước [le]:</strong> ngay trước [le] (<em>befuddle, corpuscle</em>).</li>
                  </ul>
                </div>
              </div>
            )}
          </div>

          <MindmapPanel453
            centerWord="BURGLE"
            centerIpa="/ˈbɜː.ɡəl/"
            nodes={B140_MINDMAP}
            accent={accent}
          />

          <WordPracticeGrid453
            title="Thực hành Bài 140: 40 từ đuôi [le] luyện [u] & [ur] (Trang 468)"
            subtitle="Bật chế độ tự chấm để phân biệt tốc độ cao 4 âm /ʌ/, /ɜː/, /juː/ và /uː/ (cẩn thận curricle /ʌ/ do [rr] kép!)."
            words={B140_PRACTICE_WORDS}
            accent={accent}
            onDecodeWord={onDecodeWord}
            tableLabels={{ 1: 'Bảng ① (2 âm tiết · 20 từ)', 2: 'Bảng ② (2–4 âm tiết · 20 từ)' }}
            drillChoices={['/ʌ/', '/ɜː/', '/juː/', '/uː/']}
            drillLabel="Luyện chọn /ʌ/ · /ɜː/ · /juː/ · /uː/"
          />
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 6: TRANG 469–471 — BÀI 141: singular – particular           */}
      {/* ================================================================= */}
      {activeChapter === 'p469_471' && (
        <div className="space-y-5">
          {/* [ula] Anchor + Assembly */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-semibold text-blue-700">Bài 141 · Dấu hiệu trọng âm [ula] (Trang 469 – 470)</p>
            <h3 className="mt-0.5 font-display text-lg font-extrabold text-slate-900">
              Cứ thấy [ula] → Trọng âm rơi ngay nguyên âm đứng trước [ula]!
            </h3>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-display text-base font-extrabold text-slate-900">singular</p>
                    <p className="font-mono text-xs font-bold text-blue-800">/ˈsɪŋ.ɡjʊ.lə/</p>
                  </div>
                  <button
                    type="button"
                    aria-label="Nghe singular"
                    onClick={() => speakEnglish('singular', { accent })}
                    className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-600 hover:text-blue-700"
                  >
                    <Volume2 className="h-4 w-4" />
                  </button>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-700">
                  Nhấn ngay trước <span className="font-mono">[ula]</span> → <span className="font-mono font-bold">[sin]</span>. Vì [g] đứng trước [u] nên giữ âm{' '}
                  <span className="font-mono font-bold">/ɡ/</span> → kéo [n] biến thành <span className="font-mono font-bold text-blue-800">/ŋ/</span>!
                </p>
                <p className="mt-2 font-mono text-[11px] text-slate-500">/ˈsɪŋ/ → /ˈsɪŋ.ɡjʊ/ → /ˈsɪŋ.ɡjʊ.lə/</p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-display text-base font-extrabold text-slate-900">particular</p>
                    <p className="font-mono text-xs font-bold text-emerald-800">/pəˈtɪ.kjʊ.lə/</p>
                  </div>
                  <button
                    type="button"
                    aria-label="Nghe particular"
                    onClick={() => speakEnglish('particular', { accent })}
                    className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-600 hover:text-emerald-700"
                  >
                    <Volume2 className="h-4 w-4" />
                  </button>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-700">
                  Nhấn ngay trước <span className="font-mono">[ula]</span> → <span className="font-mono font-bold">[ti]</span> (/ˈtɪ/). Âm đầu [par] không nhấn đọc nhẹ /pə/, đuôi [cular] đọc /kjʊ.lə/.
                </p>
                <p className="mt-2 font-mono text-[11px] text-slate-500">/ˈtɪ/ → /ˈtɪ.kjʊ.lə/ → /pəˈtɪ.kjʊ.lə/</p>
              </div>
            </div>
          </div>

          <BranchExplorer453
            title="Sơ đồ 3 cách đọc của phụ âm [n] (Trang 470)"
            subtitle="Mẹo cực hay: chỉ cần âm sau [n] đọc là /ɡ/ hoặc /k/ (như singular, avuncular, jungle) là [n] lập tức thành /ŋ/."
            branches={B141_CONSONANT_N_BRANCHES}
            accent={accent}
          />

          <MindmapPanel453
            centerWord="SINGULAR"
            centerIpa="/ˈsɪŋ.ɡjʊ.lə/"
            nodes={B141_MINDMAP}
            accent={accent}
          />

          <WordPracticeGrid453
            title="Thực hành Bài 141: 32 từ chứa [ula] (Trang 471)"
            subtitle="Nhấn ngay trước [ula] giúp bạn đọc chuẩn cả những từ siêu dài như perpendicular, articulatory, semicircular!"
            words={B141_PRACTICE_WORDS}
            accent={accent}
            onDecodeWord={onDecodeWord}
            tableLabels={{ 1: 'Bảng ① (20 từ)', 2: 'Bảng ② (từ dài · 12 từ)' }}
            drillChoices={['/ɪ/', '/ɒ/', '/ʌ/', '/ɜː/', '/juː/']}
            drillLabel="Luyện chọn âm nhấn trước [ula]"
          />
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 7: TRANG 472–473 — BÀI 142: suffix – paradox & QUIZ CHỐT    */}
      {/* ================================================================= */}
      {activeChapter === 'p472_473' && (
        <div className="space-y-5">
          {/* Bài 142: suffix – paradox */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-semibold text-blue-700">Bài học 142 · Quy luật [x] đứng cuối từ (Trang 472 – 473)</p>
            <h3 className="mt-0.5 font-display text-xl font-extrabold text-slate-900">
              suffix – paradox: Có [x] ở cuối từ → Trọng âm rơi ngay âm đầu tiên!
            </h3>

            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-display text-lg font-extrabold text-slate-900">suffix</p>
                    <p className="font-mono text-xs font-bold text-blue-800">/ˈsʌ.fɪks/</p>
                  </div>
                  <button
                    type="button"
                    aria-label="Nghe suffix"
                    onClick={() => speakEnglish('suffix', { accent })}
                    className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-600 hover:text-blue-700"
                  >
                    <Volume2 className="h-4 w-4" />
                  </button>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-700">
                  Từ 2 âm tiết có <span className="font-mono font-bold">[x]</span> cuối → nhấn âm 1 <span className="font-mono font-bold">[su]</span>.
                  Sau [u] có 2 phụ âm (ff) → <span className="font-mono font-bold">/ʌ/</span>. Đuôi <span className="font-mono font-bold">[ix]</span> đọc{' '}
                  <span className="font-mono font-bold">/ɪks/</span> (thêm dấu huyền).
                </p>
                <p className="mt-2 font-mono text-[11px] text-slate-500">[su] → /ˈsʌ/ → /ˈsʌ.fɪks/</p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-display text-lg font-extrabold text-slate-900">paradox</p>
                    <p className="font-mono text-xs font-bold text-emerald-800">/ˈpæ.rə.dɒks/</p>
                  </div>
                  <button
                    type="button"
                    aria-label="Nghe paradox"
                    onClick={() => speakEnglish('paradox', { accent })}
                    className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-600 hover:text-emerald-700"
                  >
                    <Volume2 className="h-4 w-4" />
                  </button>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-700">
                  Từ 3 âm tiết có <span className="font-mono font-bold">[x]</span> cuối → nhấn âm 1 <span className="font-mono font-bold">[pa]</span> (/æ/).
                  Đuôi <span className="font-mono font-bold">[ox]</span> có [o] đi với /k/ (trong /ks/) nên giữ <span className="font-mono font-bold">/ɒks/</span> (thêm dấu huyền).
                </p>
                <p className="mt-2 font-mono text-[11px] text-slate-500">[pa] → /ˈpæ/ → /ˈpæ.rə.dɒks/</p>
              </div>
            </div>

            {/* Interactive 5-Vowel Final [x] Explorer */}
            <div className="mt-5 border-t border-slate-100 pt-4">
              <p className="text-xs font-semibold text-slate-900">
                5 vần kết thúc bằng [x] (Trang 473) — Nhấn từng vần để nghe ví dụ (thêm dấu huyền khi không nhấn):
              </p>
              <div className="mt-3 grid grid-cols-5 gap-2">
                {B142_FINAL_X_VOWELS.map((v) => {
                  const active = v.ending === activeXEnding.ending;
                  return (
                    <button
                      key={v.ending}
                      type="button"
                      onClick={() => setSelectedXEnding(v.ending)}
                      className={`rounded-xl border px-2 py-2.5 text-center transition-colors ${
                        active
                          ? 'border-slate-900 bg-slate-900 text-white'
                          : 'border-slate-200 bg-slate-50 text-slate-800 hover:border-slate-300'
                      }`}
                    >
                      <p className="font-mono text-xs font-extrabold">{v.ending}</p>
                      <p
                        className={`mt-0.5 font-mono text-[11px] font-bold ${
                          active ? 'text-emerald-300' : 'text-blue-700'
                        }`}
                      >
                        {v.ipa}
                      </p>
                    </button>
                  );
                })}
              </div>

              <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                {activeXEnding.examples.map((ex) => (
                  <div
                    key={ex.word}
                    className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5"
                  >
                    <div>
                      <p className="font-display text-sm font-bold text-slate-900">{ex.word}</p>
                      <p className="font-mono text-xs font-semibold text-blue-700">{ex.ipa}</p>
                    </div>
                    <button
                      type="button"
                      aria-label={`Nghe ${ex.word}`}
                      onClick={() => speakEnglish(ex.word, { accent })}
                      className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-600 hover:text-blue-700"
                    >
                      <Volume2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <MindmapPanel453
            centerWord="PARADOX"
            centerIpa="/ˈpæ.rə.dɒks/"
            nodes={B142_MINDMAP}
            accent={accent}
          />

          {/* 15-Second Summary Cheat Sheet */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-semibold text-blue-700">Bảng tổng hợp 15 giây</p>
            <h3 className="mt-0.5 font-display text-lg font-extrabold text-slate-900">
              Trọn bộ 7 quy luật vàng Trang 453 – 473 (Chốt Phần XI &amp; Mở Phần XII [ur])
            </h3>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[660px] text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500">
                    <th className="py-2 pr-3 font-semibold">Bài / Trang</th>
                    <th className="py-2 pr-3 font-semibold">Dấu hiệu</th>
                    <th className="py-2 pr-3 font-semibold">Quy luật cốt lõi</th>
                    <th className="py-2 font-semibold">Từ khóa nhớ nhanh</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  <tr>
                    <td className="py-2.5 pr-3 font-mono font-semibold text-slate-900">B136 · Tr.453</td>
                    <td className="py-2.5 pr-3 font-mono font-bold text-blue-800">phụ âm [x]</td>
                    <td className="py-2.5 pr-3">Trước trọng âm+giữa 2 NA→/ɡˈz/; +PA→/kˈs/; sau trọng âm→/ks/</td>
                    <td className="py-2.5 font-mono">exhort vs explore vs exploration</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-3 font-mono font-semibold text-slate-900">B137 · Tr.456</td>
                    <td className="py-2.5 pr-3 font-mono font-bold text-blue-800">tiền tố [im]</td>
                    <td className="py-2.5 pr-3">Nhấn âm 2; [or]→/ɔː/ vs [o]+1 PA+ing→/əʊ/; 4 cặp [v]/[n]</td>
                    <td className="py-2.5 font-mono">importing, imposing, import</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-3 font-mono font-semibold text-slate-900">B138 · Tr.459</td>
                    <td className="py-2.5 pr-3 font-mono font-bold text-blue-800">[au] &amp; [aph]</td>
                    <td className="py-2.5 pr-3">[au] nhấn hay nhẹ đều /ɔː/ (≠ because/draught/laugh); [aph]→/æf/</td>
                    <td className="py-2.5 font-mono">auto, autograph, authentic</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-3 font-mono font-semibold text-slate-900">B139 · Tr.462</td>
                    <td className="py-2.5 pr-3 font-mono font-bold text-blue-800">đuôi [ator]</td>
                    <td className="py-2.5 pr-3">4+ âm cách [ator] 1 âm · 3 âm nhấn âm 2; 12 PA giữ nguyên</td>
                    <td className="py-2.5 font-mono">moderator, fornicator</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-3 font-mono font-semibold text-slate-900">B140 · Tr.465</td>
                    <td className="py-2.5 pr-3 font-mono font-bold text-blue-800">[ur] &amp; [le]</td>
                    <td className="py-2.5 pr-3">Phần XII: [ur]+PA→/ɜː/, +NA→/jʊə/, [rr]→/ʌ/; [stle] câm [t]→/səl/</td>
                    <td className="py-2.5 font-mono">bustle vs burgle (≠ curricle)</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-3 font-mono font-semibold text-slate-900">B141 · Tr.469</td>
                    <td className="py-2.5 pr-3 font-mono font-bold text-blue-800">[ula] &amp; [n]</td>
                    <td className="py-2.5 pr-3">Nhấn ngay trước [ula]; [n] trước [k] hoặc /ɡ, k/ → /ŋ/</td>
                    <td className="py-2.5 font-mono">singular, particular</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-3 font-mono font-semibold text-slate-900">B142 · Tr.472</td>
                    <td className="py-2.5 pr-3 font-mono font-bold text-blue-800">[x] cuối từ</td>
                    <td className="py-2.5 pr-3">2–3+ âm có [x] cuối nhấn âm 1; [ax/ex/ix/ox/ux]→/æ,e,ɪ,ɒ,ʌ/+ks</td>
                    <td className="py-2.5 font-mono">suffix, paradox</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* 8-Question Self-Grading Rapid Quiz */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <p className="text-xs font-semibold text-blue-700">Kiểm tra chốt cụm Trang 453 – 473</p>
                <h3 className="mt-0.5 font-display text-lg font-extrabold text-slate-900">
                  8 câu phản xạ nhanh tự chấm điểm
                </h3>
              </div>
              <div className="flex items-center gap-3">
                <div className="inline-flex items-center gap-1.5 font-mono text-sm font-extrabold text-blue-700 tabular-nums">
                  <Award className="h-4 w-4" />
                  {rapidScore}/{P453_473_RAPID_QUIZ.length} đúng
                </div>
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

            <div className="mt-4 grid gap-3.5 md:grid-cols-2">
              {P453_473_RAPID_QUIZ.map((q, idx) => {
                const picked = rapidPicks[q.id];
                const isRight = picked === q.correct;

                return (
                  <div
                    key={q.id}
                    className={`rounded-xl border p-4 transition-colors ${
                      picked
                        ? isRight
                          ? 'border-emerald-300 bg-emerald-50/40'
                          : 'border-rose-300 bg-rose-50/40'
                        : 'border-slate-200 bg-slate-50/50'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="font-mono text-[11px] font-bold text-slate-500 tabular-nums">
                          Câu {idx + 1} · {q.word}
                        </p>
                        <p className="mt-1 text-sm font-bold leading-snug text-slate-900">
                          {q.question}
                        </p>
                      </div>
                      <button
                        type="button"
                        aria-label={`Nghe ${q.word}`}
                        onClick={() => speakEnglish(q.word.split(' ')[0], { accent })}
                        className="shrink-0 rounded-lg border border-slate-200 bg-white p-1.5 text-slate-600 hover:text-blue-700"
                      >
                        <Volume2 className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <div className="mt-3 grid gap-1.5">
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
                        <strong>{isRight ? 'Chính xác!' : `Đáp án đúng: ${q.correct}.`}</strong>{' '}
                        {q.explain}{' '}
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
          onClick={() => chapterIdx > 0 && goChapter(CHAPTERS_453_473[chapterIdx - 1].id)}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Chặng trước
        </button>

        {chapterIdx < CHAPTERS_453_473.length - 1 ? (
          <button
            type="button"
            onClick={() => goChapter(CHAPTERS_453_473[chapterIdx + 1].id)}
            className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 whitespace-nowrap"
          >
            Chặng tiếp ({CHAPTERS_453_473[chapterIdx + 1].pages})
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        ) : (
          <button
            type="button"
            onClick={() =>
              onOpenPages474To494
                ? onOpenPages474To494()
                : onNavigate('curriculum', 'l-p12-1')
            }
            className="inline-flex items-center gap-2 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-800 whitespace-nowrap"
          >
            Sang tiếp Trang 474 – 494 (Bài 142 – Bài 148)
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        )}
      </div>
    </div>
  );
}
