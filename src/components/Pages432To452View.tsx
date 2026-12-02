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
  Layers,
  RotateCcw,
  Search,
  Sparkles,
  Volume2,
  Wand2,
} from 'lucide-react';
import {
  B129_PRACTICE_WORDS,
  B130_CONSONANT_C_BRANCHES,
  B130_IR_BRANCHES,
  B130_MINDMAP,
  B130_PRACTICE_WORDS,
  B131_EXCEPTIONS,
  B131_MINDMAP,
  B131_PRACTICE_WORDS,
  B132_EXCEPTIONS,
  B132_MINDMAP,
  B132_OR_BRANCHES,
  B132_PRACTICE_WORDS,
  B133_MINDMAP,
  B133_PRACTICE_WORDS,
  B134_CONSONANT_T_BRANCHES,
  B134_MINDMAP,
  B134_PRACTICE_WORDS,
  B135_MINDMAP,
  B135_PRACTICE_WORDS,
  B135_UNSTRESSED_O_BRANCHES,
  BranchItem432,
  ExceptionWord432,
  MindmapNode432,
  P432_452_MASTER_COMPARE,
  P432_452_RAPID_QUIZ,
  PracticeWord432,
} from '../data/pages432To452Data';
import { Accent, speakEnglish } from '../utils/speech';
import { AppTab } from './Navbar';

interface Pages432To452ViewProps {
  accent: Accent;
  completedChapters: string[];
  onToggleChapter: (chapterId: string) => void;
  onNavigate: (tab: AppTab, lessonId?: string) => void;
  onDecodeWord: (word: string) => void;
  onOpenPages453To473?: () => void;
}

type Chapter432Id =
  | 'p432'
  | 'p433_435'
  | 'p436_438'
  | 'p439_442'
  | 'p443_445'
  | 'p446_448'
  | 'p449_451'
  | 'p452';

const CHAPTERS_432_452: {
  id: Chapter432Id;
  pages: string;
  shortTitle: string;
  subtitle: string;
  partLabel: string;
}[] = [
  {
    id: 'p432',
    pages: 'Trang 432',
    shortTitle: 'TH Bài 129: Tiền tố [en]',
    subtitle: '40 từ [en] + [ir, a, o] nhấn âm 2',
    partLabel: 'Phần X · Thực hành Bài 129',
  },
  {
    id: 'p433_435',
    pages: 'Trang 433 – 435',
    shortTitle: 'Bài 130: thirty – encircle',
    subtitle: 'Quy luật [ir]→/ɜː/, sơ đồ 4 âm [c] & 40 từ',
    partLabel: 'Phần X · Nguyên âm [ir]',
  },
  {
    id: 'p436_438',
    pages: 'Trang 436 – 438',
    shortTitle: 'Bài 131: emergence – intelligence',
    subtitle: 'Đuôi [ent, ence] 1 PA vs 2 PA · 4 ngoại lệ',
    partLabel: 'Chốt Phần X · Nguyên âm [ir]',
  },
  {
    id: 'p439_442',
    pages: 'Trang 439 – 442',
    shortTitle: 'Phần XI · Bài 132: importance',
    subtitle: 'Mở khóa [or] (/ɜː/ vs /ɔː/) · Đuôi [ant, ance]',
    partLabel: 'Mở khóa Phần XI · Nguyên âm [or]',
  },
  {
    id: 'p443_445',
    pages: 'Trang 443 – 445',
    shortTitle: 'Bài 133: memorial – testimonial',
    subtitle: 'So sánh vàng [or] (/ɔː/) vs [o]+PA+[ia] (/əʊ/)',
    partLabel: 'Phần XI · Nguyên âm [or]',
  },
  {
    id: 'p446_448',
    pages: 'Trang 446 – 448',
    shortTitle: 'Bài 134: enormous – torturous',
    subtitle: 'Đuôi [ous] · Sơ đồ 3 âm [t] & 35 từ thực hành',
    partLabel: 'Phần XI · Nguyên âm [or]',
  },
  {
    id: 'p449_451',
    pages: 'Trang 449 – 451',
    shortTitle: 'Bài 135: coordinate – unfortunate',
    subtitle: 'Đuôi [ate] (/eɪt/ vs /ət/) · Tiền tố [co]→/kəʊ/',
    partLabel: 'Phần XI · Nguyên âm [or]',
  },
  {
    id: 'p452',
    pages: 'Trang 452',
    shortTitle: 'Bài 136: explore & Quiz chốt cụm',
    subtitle: 'Tiền tố [ex], [io], bảng 15 giây & 8 câu trắc nghiệm',
    partLabel: 'Phần XI · Bài 136 & Tổng kết',
  },
];

// =========================================================================
// REUSABLE SUB-COMPONENTS
// =========================================================================

function MindmapPanel432({
  centerWord,
  centerIpa,
  nodes,
  accent,
}: {
  centerWord: string;
  centerIpa: string;
  nodes: MindmapNode432[];
  accent: Accent;
}) {
  const [selectedId, setSelectedId] = useState<string>(nodes[0]?.id ?? '');
  const activeNode = nodes.find((n) => n.id === selectedId) ?? nodes[0];

  const toneBorder = (tone: MindmapNode432['tone'], isActive: boolean) => {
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

  const toneStep = (tone: MindmapNode432['tone']) => {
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

function BranchExplorer432({
  title,
  subtitle,
  branches,
  accent,
}: {
  title: string;
  subtitle: string;
  branches: BranchItem432[];
  accent: Accent;
}) {
  const [selectedId, setSelectedId] = useState<string>(branches[0]?.id ?? '');
  const active = branches.find((b) => b.id === selectedId) ?? branches[0];

  const toneActive = (tone: BranchItem432['tone']) => {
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

function ExceptionsPanel432({
  title,
  subtitle,
  items,
  accent,
}: {
  title: string;
  subtitle: string;
  items: ExceptionWord432[];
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

      <div
        className={`mt-3.5 grid gap-2.5 sm:grid-cols-2 ${
          items.length === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-4'
        }`}
      >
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

function WordPracticeGrid432({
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
  words: PracticeWord432[];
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

export default function Pages432To452View({
  accent,
  completedChapters,
  onToggleChapter,
  onNavigate,
  onDecodeWord,
  onOpenPages453To473,
}: Pages432To452ViewProps) {
  const [activeChapter, setActiveChapter] = useState<Chapter432Id>('p432');
  const [enceCompare, setEnceCompare] = useState<'2pa' | '1pa'>('2pa');
  const [orVsOView, setOrVsOView] = useState<'memorial' | 'testimonial'>('memorial');
  const [ateRole, setAteRole] = useState<'verb' | 'adj'>('verb');
  const [masterPatternId, setMasterPatternId] = useState<string>(P432_452_MASTER_COMPARE[0].id);
  const [rapidPicks, setRapidPicks] = useState<Record<string, string>>({});

  const chapterIdx = CHAPTERS_432_452.findIndex((c) => c.id === activeChapter);
  const currentChapter = CHAPTERS_432_452[chapterIdx];
  const isDone = completedChapters.includes(activeChapter);

  const rapidScore = P432_452_RAPID_QUIZ.filter((q) => rapidPicks[q.id] === q.correct).length;
  const rapidAnswered = Object.keys(rapidPicks).length;

  const activeMasterPattern =
    P432_452_MASTER_COMPARE.find((m) => m.id === masterPatternId) ?? P432_452_MASTER_COMPARE[0];

  const goChapter = (id: Chapter432Id) => {
    setActiveChapter(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="space-y-6">
      {/* 2x4 Chapter Navigation Grid */}
      <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
        {CHAPTERS_432_452.map((ch, idx) => {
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
      {/* CHẶNG 1: TRANG 432 — THỰC HÀNH BÀI 129 TIỀN TỐ [en]               */}
      {/* ================================================================= */}
      {activeChapter === 'p432' && (
        <div className="space-y-5">
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-semibold text-blue-700">Ôn nhanh 10 giây trước khi thực hành (Trang 432)</p>
            <h3 className="mt-1 font-display text-lg font-extrabold text-slate-900">
              Bộ quy luật ghép nhanh với tiền tố [en] mở đầu
            </h3>
            <div className="mt-4 grid gap-3 md:grid-cols-3">
              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
                <p className="font-mono text-xs font-bold text-blue-800">1. Vị trí trọng âm</p>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-700">
                  Từ <strong>2 âm tiết</strong> (hoặc 3 âm tiết dạng <span className="font-mono">[en] + NA + [ing/er]</span>) mở đầu bằng{' '}
                  <span className="font-mono font-bold">[en]</span> → nhấn ngay <strong>âm tiết thứ 2</strong>; <span className="font-mono">[en]</span> đọc nhẹ{' '}
                  <span className="font-mono font-bold">/ɪn/</span>.
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
                <p className="font-mono text-xs font-bold text-amber-800">2. Phản xạ [ir] nhấn</p>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-700">
                  <span className="font-mono font-bold">[ir] + nguyên âm</span> → <span className="font-mono font-bold">/aɪə/</span> (<em>enquire, entire, environ</em>).{' '}
                  <span className="font-mono font-bold">[ir] + phụ âm</span> → <span className="font-mono font-bold">/ɜː/</span> (<em>encircle</em>).
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
                <p className="font-mono text-xs font-bold text-emerald-800">3. Phản xạ [a] &amp; [o] nhấn</p>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-700">
                  +1 PA+e/i → <span className="font-mono font-bold">/eɪ/</span> (<em>enslave</em>) · <span className="font-mono font-bold">/əʊ/</span> (<em>encode</em>).
                  +2 PA → <span className="font-mono font-bold">/æ/</span> (<em>encamp</em>) · <span className="font-mono font-bold">/ɒ/</span> (<em>ensconce</em>).
                </p>
              </div>
            </div>
          </div>

          <WordPracticeGrid432
            title="Thực hành Bài 129: 40 từ tiền tố [en] (Trang 432)"
            subtitle="Đọc to từng từ và tự trả lời: Trọng âm ở nguyên âm nào? Âm [ir], [a], [o] đọc thành âm gì?"
            words={B129_PRACTICE_WORDS}
            accent={accent}
            onDecodeWord={onDecodeWord}
            tableLabels={{ 1: 'Bảng ① (2 âm tiết)', 2: 'Bảng ② (3 âm tiết)' }}
            drillChoices={['/aɪə/', '/ɜː/', '/əʊ/', '/eɪ/', '/æ/']}
            drillLabel="Luyện chọn âm nhấn"
          />
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 2: TRANG 433–435 — BÀI 130: thirty – encircle               */}
      {/* ================================================================= */}
      {activeChapter === 'p433_435' && (
        <div className="space-y-5">
          {/* Core Rules + 2-Column Assembly */}
          <div className="grid gap-4 lg:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <p className="text-xs font-semibold text-blue-700">Bước 1 · Xác định trọng âm (Trang 433)</p>
              <h3 className="mt-1 font-display text-lg font-extrabold text-slate-900">
                Hai dấu hiệu [ty] cuối &amp; [en] đầu
              </h3>
              <ul className="mt-3 space-y-2.5 text-sm text-slate-700">
                <li className="rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5">
                  <strong className="text-slate-900">Đuôi [y] (2 âm tiết):</strong> trọng âm (`&apos;`) thường ở{' '}
                  <strong>âm đầu tiên</strong> → <em>thirty</em> nhấn vào <span className="font-mono font-bold text-blue-800">[thir]</span>.
                </li>
                <li className="rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5">
                  <strong className="text-slate-900">Đầu [en] (3 âm tiết):</strong> trọng âm (`&apos;`) rơi vào{' '}
                  <strong>âm tiết thứ hai</strong> → <em>encircle</em> nhấn vào <span className="font-mono font-bold text-blue-800">[cir]</span>;{' '}
                  <span className="font-mono">[en]</span> không nhấn đọc <span className="font-mono font-bold">/ɪn/</span>.
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <p className="text-xs font-semibold text-blue-700">Bước 2 · Ghép từng tầng âm (Trang 434)</p>
              <div className="mt-3 grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 text-center">
                  <div className="flex items-center justify-center gap-1.5">
                    <span className="font-display text-base font-extrabold text-slate-900">thirty</span>
                    <button
                      type="button"
                      aria-label="Nghe thirty"
                      onClick={() => speakEnglish('thirty', { accent })}
                      className="rounded-md border border-slate-200 bg-white p-1 text-slate-600 hover:text-blue-700"
                    >
                      <Volume2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <div className="mt-2 space-y-1 font-mono text-xs text-slate-600">
                    <p>[thir]</p>
                    <p className="font-bold text-blue-800">/ˈθɜː/</p>
                    <p className="text-sm font-extrabold text-slate-900">/ˈθɜː.ti/</p>
                  </div>
                  <p className="mt-2.5 rounded-lg bg-amber-100/70 py-1 font-mono text-[11px] font-bold text-amber-900">
                    [ir] đọc là /ɜː/
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 text-center">
                  <div className="flex items-center justify-center gap-1.5">
                    <span className="font-display text-base font-extrabold text-slate-900">encircle</span>
                    <button
                      type="button"
                      aria-label="Nghe encircle"
                      onClick={() => speakEnglish('encircle', { accent })}
                      className="rounded-md border border-slate-200 bg-white p-1 text-slate-600 hover:text-blue-700"
                    >
                      <Volume2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <div className="mt-2 space-y-1 font-mono text-xs text-slate-600">
                    <p>[cir]</p>
                    <p className="font-bold text-blue-800">/ˈsɜː/</p>
                    <p className="text-sm font-extrabold text-slate-900">/ɪnˈsɜː.kəl/</p>
                  </div>
                  <p className="mt-2.5 rounded-lg bg-amber-100/70 py-1 font-mono text-[11px] font-bold text-amber-900">
                    [ir] đọc là /ɜː/
                  </p>
                </div>
              </div>
            </div>
          </div>

          <BranchExplorer432
            title="3 trường hợp nhận dạng nguyên âm [ir] nhấn trọng âm (Trang 433)"
            subtitle="Âm [ir] nhấn trọng âm chỉ có đúng 2 âm thanh: /ɜː/ và /aɪə/. Nhấn từng trường hợp để đối chiếu."
            branches={B130_IR_BRANCHES}
            accent={accent}
          />

          <BranchExplorer432
            title="Sơ đồ 4 cách đọc của phụ âm [c] (Trang 434)"
            subtitle="Trong cùng 1 từ encircle: [cir] có [c]+[i] → /s/, còn [cle] có [c]+[l] → /k/."
            branches={B130_CONSONANT_C_BRANCHES}
            accent={accent}
          />

          <MindmapPanel432
            centerWord="ENCIRCLE"
            centerIpa="/ɪnˈsɜː.kəl/"
            nodes={B130_MINDMAP}
            accent={accent}
          />

          <WordPracticeGrid432
            title="Thực hành Bài 130: 40 từ luyện phản xạ [ir] → /ɜː/ (Trang 435)"
            subtitle="Tất cả 40 từ đều có [ir] đọc /ɜː/ (gồm cả TH2 cuối từ bestir, astir). Tự kiểm tra vị trí trọng âm!"
            words={B130_PRACTICE_WORDS}
            accent={accent}
            onDecodeWord={onDecodeWord}
            tableLabels={{ 1: 'Bảng ① (từ ngắn)', 2: 'Bảng ② (từ 2–4 âm tiết)' }}
            drillChoices={['1 âm tiết', 'Âm 1', 'Âm 2']}
            drillLabel="Luyện chọn vị trí trọng âm"
          />
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 3: TRANG 436–438 — BÀI 131: emergence – intelligence        */}
      {/* ================================================================= */}
      {activeChapter === 'p436_438' && (
        <div className="space-y-5">
          {/* Interactive 1 PA vs 2 PA Rule Switcher */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <p className="text-xs font-semibold text-blue-700">Quy luật đếm phụ âm trước đuôi [ent, ence] (Trang 436)</p>
                <h3 className="mt-0.5 font-display text-lg font-extrabold text-slate-900">
                  So sánh trực quan: emergence vs intelligence
                </h3>
              </div>
              <div className="inline-flex rounded-lg border border-slate-200 bg-slate-100 p-1">
                <button
                  type="button"
                  onClick={() => setEnceCompare('2pa')}
                  className={`rounded-md px-3 py-1.5 text-xs font-bold transition-colors whitespace-nowrap ${
                    enceCompare === '2pa' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                  }`}
                >
                  Trước [ence] có 2 PA (emergence)
                </button>
                <button
                  type="button"
                  onClick={() => setEnceCompare('1pa')}
                  className={`rounded-md px-3 py-1.5 text-xs font-bold transition-colors whitespace-nowrap ${
                    enceCompare === '1pa' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                  }`}
                >
                  Trước [ence] có 1 PA (intelligence)
                </button>
              </div>
            </div>

            {enceCompare === '2pa' ? (
              <div className="mt-4 grid gap-4 md:grid-cols-2">
                <div className="rounded-xl border border-blue-200 bg-blue-50/50 p-4">
                  <div className="flex items-center justify-between">
                    <span className="font-display text-xl font-extrabold text-slate-900">
                      e·<span className="text-blue-700 underline decoration-2">mer</span>·<span className="text-rose-700">g</span>ence
                    </span>
                    <button
                      type="button"
                      onClick={() => speakEnglish('emergence', { accent })}
                      className="rounded-lg border border-blue-200 bg-white p-1.5 text-blue-700 hover:bg-blue-50"
                    >
                      <Volume2 className="h-4 w-4" />
                    </button>
                  </div>
                  <p className="mt-1 font-mono text-sm font-bold text-blue-800">/ɪˈmɜː.dʒəns/</p>
                  <p className="mt-2 text-xs leading-relaxed text-slate-700">
                    Trước <span className="font-mono font-bold">[ence]</span> có <strong>2 phụ âm (r, g)</strong> → Trọng âm rơi{' '}
                    <strong>ngay trước [ence]</strong> là âm <span className="font-mono font-bold">[mer]</span>. Sau <span className="font-mono">[er]</span> là phụ âm{' '}
                    <span className="font-mono">[g]</span> (khác R) → đọc <span className="font-mono font-bold">/ɜː/</span>.
                  </p>
                </div>
                <div className="flex flex-col justify-center rounded-xl border border-slate-200 bg-slate-50/70 p-4 font-mono text-xs">
                  <p className="font-sans text-xs font-semibold text-slate-500">Ghép từng bước (Trang 437):</p>
                  <p className="mt-2 text-blue-800 font-bold">1. /ˈmɜː/</p>
                  <p className="mt-1 text-slate-800">2. /ˈmɜː.dʒəns/</p>
                  <p className="mt-1 text-sm font-extrabold text-slate-900">3. /ɪˈmɜː.dʒəns/</p>
                </div>
              </div>
            ) : (
              <div className="mt-4 grid gap-4 md:grid-cols-2">
                <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4">
                  <div className="flex items-center justify-between">
                    <span className="font-display text-xl font-extrabold text-slate-900">
                      in·<span className="text-emerald-700 underline decoration-2">te</span>·lli·<span className="text-rose-700">g</span>ence
                    </span>
                    <button
                      type="button"
                      onClick={() => speakEnglish('intelligence', { accent })}
                      className="rounded-lg border border-emerald-200 bg-white p-1.5 text-emerald-700 hover:bg-emerald-50"
                    >
                      <Volume2 className="h-4 w-4" />
                    </button>
                  </div>
                  <p className="mt-1 font-mono text-sm font-bold text-emerald-800">/ɪnˈte.lɪ.dʒəns/</p>
                  <p className="mt-2 text-xs leading-relaxed text-slate-700">
                    Trước <span className="font-mono font-bold">[ence]</span> chỉ có <strong>1 phụ âm (g)</strong> → Trọng âm{' '}
                    <strong>cách [ence] 1 âm tiết</strong> (nhảy qua [li] sang <span className="font-mono font-bold">[te]</span>). <span className="font-mono">[e]</span> không ở quy luật /iː/ → đọc{' '}
                    <span className="font-mono font-bold">/e/</span>.
                  </p>
                </div>
                <div className="flex flex-col justify-center rounded-xl border border-slate-200 bg-slate-50/70 p-4 font-mono text-xs">
                  <p className="font-sans text-xs font-semibold text-slate-500">Ghép từng bước (Trang 437):</p>
                  <p className="mt-2 text-emerald-800 font-bold">1. /ˈte/</p>
                  <p className="mt-1 text-slate-800">2. /ˈte.lɪ.dʒəns/</p>
                  <p className="mt-1 text-sm font-extrabold text-slate-900">3. /ɪnˈte.lɪ.dʒəns/</p>
                </div>
              </div>
            )}
          </div>

          <MindmapPanel432
            centerWord="EMERGENCE"
            centerIpa="/ɪˈmɜː.dʒəns/"
            nodes={B131_MINDMAP}
            accent={accent}
          />

          <ExceptionsPanel432
            title="4 Từ ngoại lệ của quy luật [ence] (Trang 437)"
            subtitle="Ghi nhớ 4 từ đặc biệt hay gặp trong đề thi để không bị đánh lừa khi đếm phụ âm:"
            items={B131_EXCEPTIONS}
            accent={accent}
          />

          <WordPracticeGrid432
            title="Thực hành Bài 131: 34 từ đuôi [ence] (Trang 438)"
            subtitle="Chú ý bẫy phụ âm kép [rr] trong deterrence (/e/) và concurrence (/ʌ/)!"
            words={B131_PRACTICE_WORDS}
            accent={accent}
            onDecodeWord={onDecodeWord}
            tableLabels={{ 1: 'Bảng ① (16 từ)', 2: 'Bảng ② (18 từ)' }}
            drillChoices={['/e/', '/ɜː/', '/ɪ/', '/ʌ/']}
            drillLabel="Luyện chọn âm [e] vs [er]"
          />
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 4: TRANG 439–442 — MỞ KHÓA PHẦN XI [or] · BÀI 132           */}
      {/* ================================================================= */}
      {activeChapter === 'p439_442' && (
        <div className="space-y-5">
          {/* Part XI Milestone Unlock Banner */}
          <div className="rounded-2xl border border-slate-900 bg-slate-900 p-5 text-white">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-emerald-300">Mốc mới · Trang 439</p>
                <h3 className="mt-1 font-display text-2xl font-extrabold tracking-tight">
                  PHẦN XI: QUY LUẬT NHẬN DẠNG CÁCH ĐỌC [or]
                </h3>
                <p className="mt-1.5 max-w-2xl text-sm text-slate-300">
                  Cực kỳ gọn gàng — chỉ có đúng <strong>2 nhánh duy nhất</strong> cho nguyên âm{' '}
                  <span className="font-mono font-bold text-amber-300">[or]</span> nhấn trọng âm: đứng sau{' '}
                  <span className="font-mono font-bold text-amber-300">[w]</span> đọc <span className="font-mono font-bold text-amber-300">/ɜː/</span>, đứng sau mọi phụ âm khác đọc{' '}
                  <span className="font-mono font-bold text-emerald-300">/ɔː/</span>!
                </p>
              </div>
              <div className="flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 font-mono text-sm">
                <span className="text-amber-300">w+or → /ɜː/</span>
                <span className="text-slate-500">·</span>
                <span className="text-emerald-300">khác → /ɔː/</span>
              </div>
            </div>
          </div>

          <BranchExplorer432
            title="2 cách đọc cốt lõi của nguyên âm [or] nhấn trọng âm (Trang 440)"
            subtitle="Quy luật nền tảng xuyên suốt toàn bộ Phần XI — nhấn từng nhánh để nghe ví dụ."
            branches={B132_OR_BRANCHES}
            accent={accent}
          />

          {/* Article 132: importance vs ignorance */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-semibold text-blue-700">Bài 132 · Quy luật đuôi [ant, ance] (Trang 440 – 441)</p>
            <h3 className="mt-0.5 font-display text-lg font-extrabold text-slate-900">
              Đếm 1 PA vs 2 PA trước [ant, ance]: importance vs ignorance
            </h3>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-display text-base font-extrabold text-slate-900">importance</p>
                    <p className="font-mono text-xs font-bold text-blue-800">/ɪmˈpɔː.təns/</p>
                  </div>
                  <button
                    type="button"
                    aria-label="Nghe importance"
                    onClick={() => speakEnglish('importance', { accent })}
                    className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-600 hover:text-blue-700"
                  >
                    <Volume2 className="h-4 w-4" />
                  </button>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-700">
                  Trước <span className="font-mono font-bold">[ance]</span> có <strong>2 phụ âm (r, t)</strong> → nhấn ngay trước nó là{' '}
                  <span className="font-mono font-bold">[por]</span>. <span className="font-mono">[or]</span> đứng sau <span className="font-mono">[p]</span> (≠ w) → đọc{' '}
                  <span className="font-mono font-bold text-blue-800">/ɔː/</span>.
                </p>
                <p className="mt-2 font-mono text-[11px] text-slate-500">
                  [por] → /ˈpɔː/ → /ˈpɔː.təns/ → /ɪmˈpɔː.təns/
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-display text-base font-extrabold text-slate-900">ignorance</p>
                    <p className="font-mono text-xs font-bold text-emerald-800">/ˈɪɡ.nə.rəns/</p>
                  </div>
                  <button
                    type="button"
                    aria-label="Nghe ignorance"
                    onClick={() => speakEnglish('ignorance', { accent })}
                    className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-600 hover:text-emerald-700"
                  >
                    <Volume2 className="h-4 w-4" />
                  </button>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-700">
                  Trước <span className="font-mono font-bold">[ance]</span> có <strong>1 phụ âm (r)</strong> → nhấn <strong>cách 1 âm tiết</strong> là{' '}
                  <span className="font-mono font-bold">[ig]</span>. <span className="font-mono">[i]</span> không thuộc quy luật /aɪ/ → đọc{' '}
                  <span className="font-mono font-bold text-emerald-800">/ɪ/</span>.
                </p>
                <p className="mt-2 font-mono text-[11px] text-slate-500">
                  [ig] → /ˈɪɡ/ → /ˈɪɡ.nə/ → /ˈɪɡ.nə.rəns/
                </p>
              </div>
            </div>
          </div>

          <MindmapPanel432
            centerWord="IMPORTANCE"
            centerIpa="/ɪmˈpɔː.təns/"
            nodes={B132_MINDMAP}
            accent={accent}
          />

          <ExceptionsPanel432
            title="3 Từ ngoại lệ của quy luật [ant, ance] (Trang 441)"
            subtitle="Ba từ rất hay gặp trong tiếng Anh giao tiếp và học thuật cần nhớ riêng vị trí trọng âm:"
            items={B132_EXCEPTIONS}
            accent={accent}
          />

          <WordPracticeGrid432
            title="Thực hành Bài 132: 40 từ đuôi [ant, ance] (Trang 442)"
            subtitle="Luyện nhận diện nhanh [or]→/ɔː/ xen kẽ cùng [er]→/ɜː/, [o]→/ɒ/ và [i]→/ɪ/."
            words={B132_PRACTICE_WORDS}
            accent={accent}
            onDecodeWord={onDecodeWord}
            tableLabels={{ 1: 'Bảng ① (20 từ)', 2: 'Bảng ② (20 từ)' }}
            drillChoices={['/ɔː/', '/ɜː/', '/ɒ/', '/ɪ/', '/e/']}
            drillLabel="Luyện chọn âm nhấn"
          />
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 5: TRANG 443–445 — BÀI 133: memorial – testimonial          */}
      {/* ================================================================= */}
      {activeChapter === 'p443_445' && (
        <div className="space-y-5">
          {/* Interactive Golden Comparison: [or]+ia vs [o]+PA+ia */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <p className="text-xs font-semibold text-blue-700">Ghi nhớ vàng Trang 443 – 444</p>
                <h3 className="mt-0.5 font-display text-lg font-extrabold text-slate-900">
                  Cùng có [o] đi với [ia], vì sao đọc 2 âm hoàn toàn khác nhau?
                </h3>
              </div>
              <div className="inline-flex rounded-lg border border-slate-200 bg-slate-100 p-1">
                <button
                  type="button"
                  onClick={() => setOrVsOView('memorial')}
                  className={`rounded-md px-3 py-1.5 text-xs font-bold transition-colors whitespace-nowrap ${
                    orVsOView === 'memorial' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                  }`}
                >
                  memorial ([o] + R → /ɔː/)
                </button>
                <button
                  type="button"
                  onClick={() => setOrVsOView('testimonial')}
                  className={`rounded-md px-3 py-1.5 text-xs font-bold transition-colors whitespace-nowrap ${
                    orVsOView === 'testimonial' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                  }`}
                >
                  testimonial ([o] + N → /əʊ/)
                </button>
              </div>
            </div>

            {orVsOView === 'memorial' ? (
              <div className="mt-4 grid gap-4 md:grid-cols-2">
                <div className="rounded-xl border border-blue-200 bg-blue-50/50 p-4">
                  <div className="flex items-center justify-between">
                    <span className="font-display text-xl font-extrabold text-slate-900">
                      me·<span className="text-blue-700 underline decoration-2">mor</span>·ial
                    </span>
                    <button
                      type="button"
                      onClick={() => speakEnglish('memorial', { accent })}
                      className="rounded-lg border border-blue-200 bg-white p-1.5 text-blue-700 hover:bg-blue-50"
                    >
                      <Volume2 className="h-4 w-4" />
                    </button>
                  </div>
                  <p className="mt-1 font-mono text-sm font-bold text-blue-800">/məˈmɔː.ri.əl/</p>
                  <p className="mt-2 text-xs leading-relaxed text-slate-700">
                    Đuôi <span className="font-mono font-bold">[ia]</span> kéo trọng âm rơi ngay trước nó. Sau <span className="font-mono">[o]</span> là{' '}
                    <strong>phụ âm [r]</strong> → thành cụm <span className="font-mono font-bold">[or]</span> (không sau [w]) nên đọc{' '}
                    <span className="font-mono font-bold text-blue-800">/ɔː/</span>. <span className="font-mono">[rial]</span> → <span className="font-mono">/ri.əl/</span>.
                  </p>
                </div>
                <div className="flex flex-col justify-center rounded-xl border border-slate-200 bg-slate-50/70 p-4 font-mono text-xs">
                  <p className="font-sans text-xs font-semibold text-slate-500">Ghép từng tầng âm:</p>
                  <p className="mt-2 font-bold text-blue-800">[mo] → /ˈmɔː/</p>
                  <p className="mt-1 text-slate-800">/ˈmɔː.ri.əl/</p>
                  <p className="mt-1 text-sm font-extrabold text-slate-900">/məˈmɔː.ri.əl/</p>
                </div>
              </div>
            ) : (
              <div className="mt-4 grid gap-4 md:grid-cols-2">
                <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-4">
                  <div className="flex items-center justify-between">
                    <span className="font-display text-xl font-extrabold text-slate-900">
                      tes·ti·<span className="text-amber-800 underline decoration-2">mo</span>·nial
                    </span>
                    <button
                      type="button"
                      onClick={() => speakEnglish('testimonial', { accent })}
                      className="rounded-lg border border-amber-200 bg-white p-1.5 text-amber-800 hover:bg-amber-50"
                    >
                      <Volume2 className="h-4 w-4" />
                    </button>
                  </div>
                  <p className="mt-1 font-mono text-sm font-bold text-amber-900">/ˌtes.tɪˈməʊ.ni.əl/</p>
                  <p className="mt-2 text-xs leading-relaxed text-slate-700">
                    Trọng âm chính (`&apos;`) ở <span className="font-mono font-bold">[mo]</span>, trọng âm phụ (`,`) ở <span className="font-mono font-bold">[te]</span> (/e/).
                    Sau <span className="font-mono">[o]</span> là <strong>1 phụ âm [n] (khác R)</strong> + <span className="font-mono">[ia]</span> → <span className="font-mono">[o]</span> đọc{' '}
                    <span className="font-mono font-bold text-amber-900">/əʊ/</span>!
                  </p>
                </div>
                <div className="flex flex-col justify-center rounded-xl border border-slate-200 bg-slate-50/70 p-4 font-mono text-xs">
                  <p className="font-sans text-xs font-semibold text-slate-500">Ghép từng tầng âm:</p>
                  <p className="mt-2 font-bold text-amber-900">[mo] → /ˈməʊ/</p>
                  <p className="mt-1 text-slate-800">/ˈməʊ.ni.əl/</p>
                  <p className="mt-1 text-sm font-extrabold text-slate-900">/ˌtes.tɪˈməʊ.ni.əl/</p>
                </div>
              </div>
            )}

            <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs text-slate-700">
              <strong className="text-slate-900">Câu hỏi kiểm tra bắt buộc (Trang 444):</strong> Luôn hỏi{' '}
              <em>&ldquo;Sau [o] là phụ âm [r] hay phụ âm khác?&rdquo;</em> trước khi chọn <span className="font-mono font-bold">/ɔː/</span> hay{' '}
              <span className="font-mono font-bold">/əʊ/</span>!
            </div>
          </div>

          <MindmapPanel432
            centerWord="MEMORIAL"
            centerIpa="/məˈmɔː.ri.əl/"
            nodes={B133_MINDMAP}
            accent={accent}
          />

          <WordPracticeGrid432
            title="Thực hành Bài 133: 44 từ [or] + [ia, io, iu] (Trang 444 – 445)"
            subtitle="Gồm trọn bộ Bảng ① (20 từ), Bảng ② (15 từ) và 9 từ học thuật đuôi -orium / -orial (Trang 444) — cẩn thận từ bẫy honorarium (/eə/)!"
            words={B133_PRACTICE_WORDS}
            accent={accent}
            onDecodeWord={onDecodeWord}
            tableLabels={{ 1: 'Bảng ① Tr.445', 2: 'Bảng ② Tr.445', 3: '9 từ Tr.444' }}
            drillChoices={['/ɔː/', '/eə/']}
            drillLabel="Săn từ bẫy /eə/ vs /ɔː/"
          />
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 6: TRANG 446–448 — BÀI 134: enormous – torturous            */}
      {/* ================================================================= */}
      {activeChapter === 'p446_448' && (
        <div className="space-y-5">
          {/* [ous] Stress & Assembly */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-semibold text-blue-700">Bài 134 · Quy luật đuôi [ous] (Trang 446 – 447)</p>
            <h3 className="mt-0.5 font-display text-lg font-extrabold text-slate-900">
              Đếm phụ âm trước [ous]: enormous vs torturous
            </h3>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-display text-base font-extrabold text-slate-900">enormous</p>
                    <p className="font-mono text-xs font-bold text-blue-800">/ɪˈnɔː.məs/</p>
                  </div>
                  <button
                    type="button"
                    aria-label="Nghe enormous"
                    onClick={() => speakEnglish('enormous', { accent })}
                    className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-600 hover:text-blue-700"
                  >
                    <Volume2 className="h-4 w-4" />
                  </button>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-700">
                  Trước <span className="font-mono font-bold">[ous]</span> có <strong>2 phụ âm (r, m)</strong> → trọng âm rơi{' '}
                  <strong>ngay trước [ous]</strong> là <span className="font-mono font-bold">[nor]</span> (/ˈnɔː/). Đuôi{' '}
                  <span className="font-mono">[ous]</span> không nhấn đọc <span className="font-mono font-bold">/əs/</span>.
                </p>
                <p className="mt-2 font-mono text-[11px] text-slate-500">
                  [nor] → /ˈnɔː/ → /ˈnɔː.məs/ → /ɪˈnɔː.məs/
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-display text-base font-extrabold text-slate-900">torturous</p>
                    <p className="font-mono text-xs font-bold text-amber-800">/ˈtɔː.tʃə.rəs/</p>
                  </div>
                  <button
                    type="button"
                    aria-label="Nghe torturous"
                    onClick={() => speakEnglish('torturous', { accent })}
                    className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-600 hover:text-amber-700"
                  >
                    <Volume2 className="h-4 w-4" />
                  </button>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-700">
                  Trước <span className="font-mono font-bold">[ous]</span> có <strong>1 phụ âm (r)</strong> → trọng âm{' '}
                  <strong>cách [ous] 1 âm tiết</strong> là <span className="font-mono font-bold">[tor]</span> (/ˈtɔː/). Chữ{' '}
                  <span className="font-mono">[t]</span> đầu giữ /t/, chữ <span className="font-mono">[tu]</span> không nhấn →{' '}
                  <span className="font-mono font-bold">/tʃə/</span>!
                </p>
                <p className="mt-2 font-mono text-[11px] text-slate-500">
                  [tor] → /ˈtɔː/ → /ˈtɔː.tʃə/ → /ˈtɔː.tʃə.rəs/
                </p>
              </div>
            </div>
          </div>

          <BranchExplorer432
            title="Sơ đồ 3 cách đọc của phụ âm [t] (Trang 447)"
            subtitle="Giải mã bí mật vì sao cùng từ torturous mà [t] đầu đọc /t/, còn [tu] giữa từ đọc /tʃ/."
            branches={B134_CONSONANT_T_BRANCHES}
            accent={accent}
          />

          <MindmapPanel432
            centerWord="ENORMOUS"
            centerIpa="/ɪˈnɔː.məs/"
            nodes={B134_MINDMAP}
            accent={accent}
          />

          <WordPracticeGrid432
            title="Thực hành Bài 134: 35 từ đuôi [ous] (Trang 448)"
            subtitle="Phân biệt cực nhanh: âm nhấn có [or] → /ɔː/ (enormous, victorious) vs chỉ có [o] → /ɒ/ (sonorous, anonymous)."
            words={B134_PRACTICE_WORDS}
            accent={accent}
            onDecodeWord={onDecodeWord}
            tableLabels={{ 1: 'Bảng ① (20 từ)', 2: 'Bảng ② (15 từ)' }}
            drillChoices={['/ɔː/', '/ɒ/', '/juː/', '/əʊ/']}
            drillLabel="Luyện phân biệt /ɔː/ vs /ɒ/"
          />
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 7: TRANG 449–451 — BÀI 135: coordinate – unfortunate        */}
      {/* ================================================================= */}
      {activeChapter === 'p449_451' && (
        <div className="space-y-5">
          {/* Interactive [ate] + [co] rule panel */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <p className="text-xs font-semibold text-blue-700">Bài 135 · Đuôi [ate] &amp; Tiền tố [co] (Trang 449 – 450)</p>
                <h3 className="mt-0.5 font-display text-lg font-extrabold text-slate-900">
                  Trọng âm cách [ate] 1 âm tiết · Đọc /eɪt/ hay /ət/?
                </h3>
              </div>
              <div className="inline-flex rounded-lg border border-slate-200 bg-slate-100 p-1">
                <button
                  type="button"
                  onClick={() => setAteRole('verb')}
                  className={`rounded-md px-3 py-1.5 text-xs font-bold transition-colors whitespace-nowrap ${
                    ateRole === 'verb' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                  }`}
                >
                  Động từ: [ate] → /eɪt/ (coordinate)
                </button>
                <button
                  type="button"
                  onClick={() => setAteRole('adj')}
                  className={`rounded-md px-3 py-1.5 text-xs font-bold transition-colors whitespace-nowrap ${
                    ateRole === 'adj' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                  }`}
                >
                  Tính/Danh từ: [ate] → /ət/ (unfortunate)
                </button>
              </div>
            </div>

            {ateRole === 'verb' ? (
              <div className="mt-4 grid gap-4 md:grid-cols-2">
                <div className="rounded-xl border border-blue-200 bg-blue-50/50 p-4">
                  <div className="flex items-center justify-between">
                    <span className="font-display text-xl font-extrabold text-slate-900">
                      <span className="text-emerald-700">co</span>·<span className="text-blue-700 underline decoration-2">or</span>·di·<span className="text-rose-700">nate</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => speakEnglish('coordinate', { accent })}
                      className="rounded-lg border border-blue-200 bg-white p-1.5 text-blue-700 hover:bg-blue-50"
                    >
                      <Volume2 className="h-4 w-4" />
                    </button>
                  </div>
                  <p className="mt-1 font-mono text-sm font-bold text-blue-800">/kəʊˈɔː.dɪ.neɪt/</p>
                  <p className="mt-2 text-xs leading-relaxed text-slate-700">
                    Cách <span className="font-mono">[ate]</span> 1 âm tiết → nhấn <span className="font-mono font-bold">[or]</span> (/ˈɔː/).
                    Tiền tố <span className="font-mono font-bold">[co]</span> (cùng, đồng thời) <strong>luôn đọc /kəʊ/</strong> (thêm dấu huyền vì không nhấn). Động từ nên{' '}
                    <span className="font-mono font-bold">[ate] → /eɪt/</span>.
                  </p>
                </div>
                <div className="flex flex-col justify-center rounded-xl border border-slate-200 bg-slate-50/70 p-4 font-mono text-xs">
                  <p className="font-sans text-xs font-semibold text-slate-500">Ghép từng tầng âm (Trang 450):</p>
                  <p className="mt-2 font-bold text-blue-800">1. /ˈɔː/</p>
                  <p className="mt-1 text-slate-800">2. /ˈɔː.dɪ.neɪt/</p>
                  <p className="mt-1 text-sm font-extrabold text-slate-900">3. /kəʊˈɔː.dɪ.neɪt/</p>
                </div>
              </div>
            ) : (
              <div className="mt-4 grid gap-4 md:grid-cols-2">
                <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4">
                  <div className="flex items-center justify-between">
                    <span className="font-display text-xl font-extrabold text-slate-900">
                      un·<span className="text-emerald-700 underline decoration-2">for</span>·tu·<span className="text-rose-700">nate</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => speakEnglish('unfortunate', { accent })}
                      className="rounded-lg border border-emerald-200 bg-white p-1.5 text-emerald-700 hover:bg-emerald-50"
                    >
                      <Volume2 className="h-4 w-4" />
                    </button>
                  </div>
                  <p className="mt-1 font-mono text-sm font-bold text-emerald-800">/ʌnˈfɔː.tʃə.nət/</p>
                  <p className="mt-2 text-xs leading-relaxed text-slate-700">
                    Cách <span className="font-mono">[ate]</span> 1 âm tiết → nhấn <span className="font-mono font-bold">[for]</span> (/ˈfɔː/).
                    <span className="font-mono">[tu]</span> không nhấn → <span className="font-mono font-bold">/tʃə/</span>. Tính từ nên{' '}
                    <span className="font-mono font-bold">[ate] → /ət/</span>.
                  </p>
                </div>
                <div className="flex flex-col justify-center rounded-xl border border-slate-200 bg-slate-50/70 p-4 font-mono text-xs">
                  <p className="font-sans text-xs font-semibold text-slate-500">Ghép từng tầng âm (Trang 450):</p>
                  <p className="mt-2 font-bold text-emerald-800">1. /ˈfɔː/</p>
                  <p className="mt-1 text-slate-800">2. /ˈfɔː.tʃə.nət/</p>
                  <p className="mt-1 text-sm font-extrabold text-slate-900">3. /ʌnˈfɔː.tʃə.nət/</p>
                </div>
              </div>
            )}

            {/* Prefix [co] highlight box */}
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-amber-200 bg-amber-50/60 p-3.5 text-xs text-amber-950">
                <p className="font-bold">Tiền tố [co] KHÔNG nhấn trọng âm</p>
                <p className="mt-1 leading-relaxed">
                  Luôn đọc <span className="font-mono font-bold">/kəʊ/</span> và <strong>thêm dấu huyền</strong> (vd: <em>coordinate</em> /kəʊˈɔː.dɪ.neɪt/).
                </p>
              </div>
              <div className="rounded-xl border border-blue-200 bg-blue-50/60 p-3.5 text-xs text-blue-950">
                <p className="font-bold">Tiền tố [co] là TRỌNG ÂM PHỤ (,)</p>
                <p className="mt-1 leading-relaxed">
                  Luôn đọc <span className="font-mono font-bold">/ˌkəʊ/</span> và <strong>không cần thêm dấu huyền</strong> (vd: <em>cooperation</em> /ˌkəʊ.ɒ.pəˈreɪ.ʃən/).
                </p>
              </div>
            </div>
          </div>

          <BranchExplorer432
            title="Sơ đồ 3 cách đọc âm [o] không nhấn trọng âm (Trang 450)"
            subtitle="Hệ thống lại 3 nhánh /ə/, /əʊ/ và /ɒ/ để không bao giờ đọc nhầm chữ [o] nhẹ."
            branches={B135_UNSTRESSED_O_BRANCHES}
            accent={accent}
          />

          <MindmapPanel432
            centerWord="COORDINATE"
            centerIpa="/kəʊˈɔː.dɪ.neɪt/"
            nodes={B135_MINDMAP}
            accent={accent}
          />

          <WordPracticeGrid432
            title="Thực hành Bài 135: 40 từ [ate] & [di/dis]-ing (Trang 451)"
            subtitle="Bảng ① ôn tổng hợp 4 cụm [or, er, ar, ir] + [ate]; Bảng ② luyện tốc độ phản xạ [di/dis] + ing nhấn âm 2."
            words={B135_PRACTICE_WORDS}
            accent={accent}
            onDecodeWord={onDecodeWord}
            tableLabels={{ 1: 'Bảng ① ([ate] · 20 từ)', 2: 'Bảng ② ([di/dis]-ing · 20 từ)' }}
            drillChoices={['/ɔː/', '/ɜː/', '/ɑː/', '/e/', '/eɪ/']}
            drillLabel="Luyện chọn âm nhấn"
          />
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 8: TRANG 452 — BÀI 136 & TỔNG KẾT + QUIZ 8 CÂU              */}
      {/* ================================================================= */}
      {activeChapter === 'p452' && (
        <div className="space-y-5">
          {/* Bài 136: explore – exploration */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-semibold text-blue-700">Bài học 136 · Trang 452</p>
            <h3 className="mt-0.5 font-display text-xl font-extrabold text-slate-900">
              explore – exploration: Tiền tố [ex] &amp; Hậu tố [io]
            </h3>

            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-display text-lg font-extrabold text-slate-900">explore</p>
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
                <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-slate-700">
                  <li>
                    • <strong>Từ 2 âm tiết có [ex] ở đầu:</strong> trọng âm (`&apos;`) rơi vào <strong>âm tiết thứ hai</strong> (<span className="font-mono font-bold">[or]</span>).
                  </li>
                  <li>
                    • <strong>Từ 3 âm tiết có [ex] + nguyên âm + [ing]:</strong> trọng âm (`&apos;`) cũng rơi vào <strong>âm tiết thứ hai</strong> (vd: <em>exploring</em> /ɪkˈsplɔː.rɪŋ/).
                  </li>
                  <li>
                    • <span className="font-mono font-bold">[or]</span> không đứng sau <span className="font-mono">[w]</span> → đọc thành{' '}
                    <span className="font-mono font-bold text-blue-800">/ˈɔː/</span>.
                  </li>
                </ul>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-display text-lg font-extrabold text-slate-900">exploration</p>
                    <p className="font-mono text-xs font-bold text-emerald-800">/ˌek.spləˈreɪ.ʃən/</p>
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
                <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-slate-700">
                  <li>
                    • <strong>Dấu hiệu [io]:</strong> trọng âm chính (`&apos;`) rơi ngay trước <span className="font-mono">[io]</span> → âm{' '}
                    <span className="font-mono font-bold text-emerald-800">[ra]</span> (/reɪ/).
                  </li>
                  <li>
                    • <strong>Trọng âm phụ (,):</strong> rơi cách trọng âm chính 2 âm tiết về đầu từ → âm{' '}
                    <span className="font-mono font-bold">[ex]</span> (/ˌek/).
                  </li>
                  <li>
                    • Khi chuyển sang <em>exploration</em>, <span className="font-mono">[or]</span> mất trọng âm nên giảm nhẹ thành <span className="font-mono">/ə/</span>.
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Interactive 4-Pattern Master Comparator */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex items-start gap-2.5">
              <Layers className="mt-0.5 h-4 w-4 shrink-0 text-blue-700" />
              <div>
                <h3 className="font-display text-base font-extrabold text-slate-900">
                  Bộ đối chiếu nhanh 4 công thức vàng (Phần X [ir] &amp; Phần XI [or])
                </h3>
                <p className="mt-0.5 text-xs text-slate-600">
                  Nhấn từng công thức để đối chiếu âm thanh và bấm nghe ngay 3 từ điển hình.
                </p>
              </div>
            </div>

            <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
              {P432_452_MASTER_COMPARE.map((item) => {
                const active = item.id === activeMasterPattern.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setMasterPatternId(item.id)}
                    className={`rounded-xl border p-3 text-left transition-colors ${
                      active
                        ? 'border-blue-600 bg-blue-50/70 text-blue-950'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <p className="font-mono text-xs font-bold">{item.pattern}</p>
                    <p className="mt-1 font-mono text-sm font-extrabold text-blue-800">{item.sound}</p>
                  </button>
                );
              })}
            </div>

            <div className="mt-3 rounded-xl border border-slate-200 bg-slate-50/80 p-4">
              <p className="text-xs font-semibold text-slate-800">{activeMasterPattern.rule}</p>
              <div className="mt-2.5 grid gap-2.5 sm:grid-cols-3">
                {activeMasterPattern.examples.map((ex) => (
                  <div
                    key={ex.word}
                    className="flex items-center justify-between gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2"
                  >
                    <div>
                      <p className="font-display text-sm font-bold text-slate-900">{ex.word}</p>
                      <p className="font-mono text-xs font-semibold text-blue-700">{ex.ipa}</p>
                    </div>
                    <button
                      type="button"
                      aria-label={`Nghe ${ex.word}`}
                      onClick={() => speakEnglish(ex.word, { accent })}
                      className="rounded-lg border border-slate-200 bg-slate-50 p-1.5 text-slate-600 hover:text-blue-700"
                    >
                      <Volume2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 15-Second Summary Cheat Sheet */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-semibold text-blue-700">Bảng tổng hợp 15 giây</p>
            <h3 className="mt-0.5 font-display text-lg font-extrabold text-slate-900">
              Trọn bộ 8 quy luật vàng Trang 432 – 452 (Chốt Phần X &amp; Chinh phục Phần XI [or])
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
                    <td className="py-2.5 pr-3 font-mono font-semibold text-slate-900">TH B129 · Tr.432</td>
                    <td className="py-2.5 pr-3 font-mono font-bold text-blue-800">tiền tố [en]</td>
                    <td className="py-2.5 pr-3">2 âm tiết / +NA+[ing,er] nhấn âm 2; [en]→/ɪn/</td>
                    <td className="py-2.5 font-mono">enquire, encode, encircle</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-3 font-mono font-semibold text-slate-900">B130 · Tr.433</td>
                    <td className="py-2.5 pr-3 font-mono font-bold text-blue-800">[ir] &amp; [c]</td>
                    <td className="py-2.5 pr-3">[ir]+PA/cuối→/ɜː/; [c]+[ia/ie/io]→/ʃ/, +[e/i/y]→/s/, khác→/k/</td>
                    <td className="py-2.5 font-mono">thirty, encircle, bestir</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-3 font-mono font-semibold text-slate-900">B131 · Tr.436</td>
                    <td className="py-2.5 pr-3 font-mono font-bold text-blue-800">[ent, ence]</td>
                    <td className="py-2.5 pr-3">2 PA nhấn ngay trước · 1 PA cách 1 âm; bẫy [rr]→/e,ʌ/</td>
                    <td className="py-2.5 font-mono">emergence vs intelligence</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-3 font-mono font-semibold text-slate-900">B132 · Tr.439</td>
                    <td className="py-2.5 pr-3 font-mono font-bold text-blue-800">[or] &amp; [ant/ance]</td>
                    <td className="py-2.5 pr-3">Phần XI: [w]+[or]→/ɜː/, PA khác+[or]→/ɔː/; đếm 1 vs 2 PA</td>
                    <td className="py-2.5 font-mono">importance vs ignorance</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-3 font-mono font-semibold text-slate-900">B133 · Tr.443</td>
                    <td className="py-2.5 pr-3 font-mono font-bold text-blue-800">[or] vs [o]+[ia]</td>
                    <td className="py-2.5 pr-3">Nhấn ngay trước [ia]; sau [o] là [r]→/ɔː/, PA khác→/əʊ/</td>
                    <td className="py-2.5 font-mono">memorial vs testimonial</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-3 font-mono font-semibold text-slate-900">B134 · Tr.446</td>
                    <td className="py-2.5 pr-3 font-mono font-bold text-blue-800">[ous] &amp; [t]</td>
                    <td className="py-2.5 pr-3">2 PA trước [ous] nhấn ngay trước; [t]+[u] nhẹ→/tʃ/</td>
                    <td className="py-2.5 font-mono">enormous, torturous</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-3 font-mono font-semibold text-slate-900">B135 · Tr.449</td>
                    <td className="py-2.5 pr-3 font-mono font-bold text-blue-800">[ate] &amp; [co]</td>
                    <td className="py-2.5 pr-3">Cách [ate] 1 âm (/eɪt/ vs /ət/); tiền tố [co] luôn /kəʊ/</td>
                    <td className="py-2.5 font-mono">coordinate, unfortunate</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-3 font-mono font-semibold text-slate-900">B136 · Tr.452</td>
                    <td className="py-2.5 pr-3 font-mono font-bold text-blue-800">[ex] &amp; [io]</td>
                    <td className="py-2.5 pr-3">[ex] 2 âm tiết nhấn âm 2; [io] nhấn ngay trước + phụ ở [ex]</td>
                    <td className="py-2.5 font-mono">explore, exploration</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* 8-Question Self-Grading Rapid Quiz */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <p className="text-xs font-semibold text-blue-700">Kiểm tra chốt cụm Trang 432 – 452</p>
                <h3 className="mt-0.5 font-display text-lg font-extrabold text-slate-900">
                  8 câu phản xạ nhanh tự chấm điểm
                </h3>
              </div>
              <div className="flex items-center gap-3">
                <div className="inline-flex items-center gap-1.5 font-mono text-sm font-extrabold text-blue-700 tabular-nums">
                  <Award className="h-4 w-4" />
                  {rapidScore}/{P432_452_RAPID_QUIZ.length} đúng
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
              {P432_452_RAPID_QUIZ.map((q, idx) => {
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
                        onClick={() => speakEnglish(q.word.split(' vs ')[0], { accent })}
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
          onClick={() => chapterIdx > 0 && goChapter(CHAPTERS_432_452[chapterIdx - 1].id)}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Chặng trước
        </button>

        {chapterIdx < CHAPTERS_432_452.length - 1 ? (
          <button
            type="button"
            onClick={() => goChapter(CHAPTERS_432_452[chapterIdx + 1].id)}
            className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 whitespace-nowrap"
          >
            Chặng tiếp ({CHAPTERS_432_452[chapterIdx + 1].pages})
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        ) : (
          <button
            type="button"
            onClick={() =>
              onOpenPages453To473
                ? onOpenPages453To473()
                : onNavigate('curriculum', 'l-p11-1')
            }
            className="inline-flex items-center gap-2 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-800 whitespace-nowrap"
          >
            Sang tiếp Trang 453 – 473 (Bài 136 – Bài 142)
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        )}
      </div>
    </div>
  );
}
