import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Circle,
  Eye,
  EyeOff,
  GitBranch,
  RotateCcw,
  Sparkles,
  Volume2,
  Wand2,
} from 'lucide-react';
import {
  B123_CONSONANT_G_BRANCHES,
  B123_MINDMAP,
  B123_PRACTICE_WORDS,
  B124_EXCEPTIONS,
  B124_MINDMAP,
  B124_PRACTICE_WORDS,
  B125_ER_SUMMARY_BRANCHES,
  B125_MINDMAP,
  B125_PRACTICE_WORDS,
  B126_EAR_BRANCHES,
  B126_EXCEPTIONS,
  B126_MINDMAP,
  B126_PRACTICE_WORDS,
  B127_MINDMAP,
  B127_PRACTICE_WORDS,
  B128_IR_BRANCHES,
  B128_MINDMAP,
  B128_PRACTICE_WORDS,
  B129_EXCEPTIONS,
  B129_MINDMAP,
  BranchItem411,
  ExceptionWord411,
  MindmapNode411,
  P411_431_RAPID_QUIZ,
  PracticeWord411,
} from '../data/pages411To431Data';
import { Accent, speakEnglish } from '../utils/speech';
import { AppTab } from './Navbar';

interface Pages411To431ViewProps {
  accent: Accent;
  completedChapters: string[];
  onToggleChapter: (chapterId: string) => void;
  onNavigate: (tab: AppTab, lessonId?: string) => void;
  onDecodeWord: (word: string) => void;
  onOpenPages432To452?: () => void;
}

type Chapter411Id =
  | 'p411_412'
  | 'p413_415'
  | 'p416_418'
  | 'p419_421'
  | 'p422_426'
  | 'p427_429'
  | 'p430_431';

const CHAPTERS_411_431: {
  id: Chapter411Id;
  pages: string;
  shortTitle: string;
  subtitle: string;
  partLabel: string;
}[] = [
  {
    id: 'p411_412',
    pages: 'Trang 411 – 412',
    shortTitle: 'Bài 123 (tiếp) · Sơ đồ [g] & TH [ent]',
    subtitle: 'detergent vs deterrent, 3 nhánh [g] & 39 từ đuôi [ent]',
    partLabel: 'Phần IX · Nguyên âm [er]',
  },
  {
    id: 'p413_415',
    pages: 'Trang 413 – 415',
    shortTitle: 'Bài 124 · invite – infringe',
    subtitle: 'Tiền tố [in] nhấn âm 2, 7 ngoại lệ & 40 từ thực hành',
    partLabel: 'Phần IX · Bài 124',
  },
  {
    id: 'p416_418',
    pages: 'Trang 416 – 418',
    shortTitle: 'Bài 125 · disperse – diverging',
    subtitle: 'Tiền tố [di/dis], sơ đồ [er], cặp [n]/[v] & 40 mục',
    partLabel: 'Phần IX · Bài 125',
  },
  {
    id: 'p419_421',
    pages: 'Trang 419 – 421',
    shortTitle: 'Bài 126 · endearing – early',
    subtitle: 'Chốt Phần IX: cụm [ear] (/ɜː/ · /ɪə/ · /eə/), ngoại lệ & 40 từ',
    partLabel: 'Chốt Phần IX · Bài 126',
  },
  {
    id: 'p422_426',
    pages: 'Trang 422 – 426',
    shortTitle: 'Mở Phần X [ir] · Bài 127 · circular',
    subtitle: 'Dấu hiệu [ula], [ir]→/ɜː/, 2 cách đọc [u] & 53 từ (3 bảng)',
    partLabel: 'Mở Khóa Phần X · Bài 127',
  },
  {
    id: 'p427_429',
    pages: 'Trang 427 – 429',
    shortTitle: 'Bài 128 · require – retiring',
    subtitle: 'Tiền tố [re], 3 nhánh [ir]→/aɪə/, [qu]→/kw/ & 40 từ',
    partLabel: 'Phần X · Bài 128',
  },
  {
    id: 'p430_431',
    pages: 'Trang 430 – 431',
    shortTitle: 'Bài 129 · enquiring – encoder + Quiz 8 câu',
    subtitle: '3 quy luật [en], 4 ngoại lệ, bảng 15 giây & tự chấm 8 câu',
    partLabel: 'Phần X · Bài 129 & Chốt cụm',
  },
];

// =========================================================================
// REUSABLE SUB-COMPONENTS
// =========================================================================

interface ContrastSide {
  word: string;
  ipa: string;
  stepLabel: string;
  soundLabel: string;
  rule: string;
  buildup?: string[];
  tone: 'rose' | 'amber' | 'emerald' | 'indigo';
}

function ContrastPairBox411({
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
  const toneStyles: Record<
    ContrastSide['tone'],
    { border: string; bg: string; label: string; sound: string }
  > = {
    rose: {
      border: 'border-rose-200',
      bg: 'bg-rose-50/40',
      label: 'text-rose-700',
      sound: 'text-rose-800',
    },
    amber: {
      border: 'border-amber-200',
      bg: 'bg-amber-50/40',
      label: 'text-amber-700',
      sound: 'text-amber-800',
    },
    emerald: {
      border: 'border-emerald-200',
      bg: 'bg-emerald-50/40',
      label: 'text-emerald-700',
      sound: 'text-emerald-800',
    },
    indigo: {
      border: 'border-indigo-200',
      bg: 'bg-indigo-50/40',
      label: 'text-indigo-700',
      sound: 'text-indigo-800',
    },
  };

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {[left, right].map((side) => {
        const st = toneStyles[side.tone];
        return (
          <div key={side.word} className={`rounded-2xl border ${st.border} ${st.bg} p-5`}>
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className={`text-xs font-bold ${st.label}`}>{side.stepLabel}</p>
                <h3 className="mt-1 font-display text-2xl font-extrabold tracking-tight text-slate-900">
                  {side.word}
                </h3>
                <p className="mt-0.5 font-mono text-sm font-semibold text-slate-700">{side.ipa}</p>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => speakEnglish(side.word, { accent })}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:border-blue-300 hover:text-blue-700 whitespace-nowrap"
                >
                  <Volume2 className="h-3.5 w-3.5" />
                  Nghe
                </button>
                <button
                  type="button"
                  onClick={() => onDecodeWord(side.word)}
                  aria-label={`Giải mã ${side.word}`}
                  className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-600 hover:border-slate-300 hover:text-slate-900"
                >
                  <Wand2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <div className="mt-3 border-t border-slate-200/70 pt-3">
              <p className={`font-mono text-sm font-bold ${st.sound}`}>{side.soundLabel}</p>
              <p className="mt-1 text-xs leading-relaxed text-slate-700">{side.rule}</p>
              {side.buildup && side.buildup.length > 0 && (
                <p className="mt-2 font-mono text-xs text-slate-600">
                  Ghép từng bước:{' '}
                  <strong className="text-slate-900">{side.buildup.join('  →  ')}</strong>
                </p>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function MindmapPanel411({
  centerWord,
  centerIpa,
  nodes,
  accent,
}: {
  centerWord: string;
  centerIpa: string;
  nodes: MindmapNode411[];
  accent: Accent;
}) {
  const [selectedStep, setSelectedStep] = useState<number>(1);
  const activeNode = nodes.find((n) => n.step === selectedStep) || nodes[0];

  const toneRing: Record<MindmapNode411['tone'], string> = {
    rose: 'border-rose-300 bg-rose-50/70 text-rose-900',
    amber: 'border-amber-300 bg-amber-50/70 text-amber-900',
    emerald: 'border-emerald-300 bg-emerald-50/70 text-emerald-900',
    indigo: 'border-indigo-300 bg-indigo-50/70 text-indigo-900',
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div>
          <p className="text-xs font-semibold text-blue-700">Sơ đồ tư duy 4 bước trong sách</p>
          <h3 className="mt-0.5 font-display text-lg font-extrabold text-slate-900">
            Giải mã trọn vẹn từ “{centerWord}”
          </h3>
        </div>
        <button
          type="button"
          onClick={() => speakEnglish(centerWord.toLowerCase(), { accent })}
          className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-slate-800 whitespace-nowrap"
        >
          <Volume2 className="h-3.5 w-3.5" />
          Đọc {centerWord.toLowerCase()} ({centerIpa})
        </button>
      </div>

      <div className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
        {nodes.map((node) => {
          const isSelected = node.step === selectedStep;
          return (
            <button
              key={node.step}
              type="button"
              onClick={() => setSelectedStep(node.step)}
              className={`rounded-xl border p-3.5 text-left transition-colors ${
                isSelected
                  ? toneRing[node.tone]
                  : 'border-slate-200 bg-slate-50/60 text-slate-700 hover:border-slate-300 hover:bg-white'
              }`}
            >
              <p className="font-mono text-[11px] font-bold opacity-75">Bước {node.step}</p>
              <p className="mt-0.5 text-sm font-bold text-slate-900">{node.label}</p>
              <p className="mt-1 text-xs font-medium opacity-90">{node.rule}</p>
            </button>
          );
        })}
      </div>

      <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50/70 p-4">
        <p className="text-xs font-bold text-slate-900">
          Bước {activeNode.step} · {activeNode.label}: {activeNode.rule}
        </p>
        <p className="mt-1 text-sm leading-relaxed text-slate-700">{activeNode.detail}</p>
      </div>
    </div>
  );
}

function BranchExplorer411({
  title,
  subtitle,
  branches,
  accent,
}: {
  title: string;
  subtitle: string;
  branches: BranchItem411[];
  accent: Accent;
}) {
  const [selectedId, setSelectedId] = useState<string>(branches[0].id);
  const current = branches.find((b) => b.id === selectedId) || branches[0];

  const toneActive: Record<BranchItem411['tone'], string> = {
    rose: 'border-rose-300 bg-rose-50/70 text-rose-900',
    amber: 'border-amber-300 bg-amber-50/70 text-amber-900',
    emerald: 'border-emerald-300 bg-emerald-50/70 text-emerald-900',
    indigo: 'border-indigo-300 bg-indigo-50/70 text-indigo-900',
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5">
      <div className="border-b border-slate-100 pb-4">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-blue-700">
          <GitBranch className="h-3.5 w-3.5" />
          Sơ đồ rẽ nhánh trực quan
        </div>
        <h3 className="mt-0.5 font-display text-lg font-extrabold text-slate-900">{title}</h3>
        <p className="mt-1 text-xs leading-relaxed text-slate-600">{subtitle}</p>
      </div>

      <div className="mt-4 grid gap-2.5 sm:grid-cols-3">
        {branches.map((br) => {
          const active = br.id === selectedId;
          return (
            <button
              key={br.id}
              type="button"
              onClick={() => setSelectedId(br.id)}
              className={`rounded-xl border p-3.5 text-left transition-colors ${
                active
                  ? toneActive[br.tone]
                  : 'border-slate-200 bg-slate-50/60 text-slate-700 hover:border-slate-300 hover:bg-white'
              }`}
            >
              <p className="font-mono text-lg font-extrabold text-slate-900">{br.sound}</p>
              <p className="mt-1 text-xs font-bold">{br.title}</p>
              <p className="mt-1 text-[11px] opacity-85">{br.condition}</p>
            </button>
          );
        })}
      </div>

      <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50/70 p-4">
        <p className="font-mono text-xs font-bold text-blue-800">{current.formula}</p>
        <p className="mt-1 text-xs text-slate-600">{current.condition}</p>
        <div className="mt-3 grid gap-2 sm:grid-cols-3">
          {current.examples.map((ex) => (
            <button
              key={ex.word}
              type="button"
              onClick={() => speakEnglish(ex.word, { accent })}
              className="flex items-center justify-between gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-left hover:border-blue-300"
            >
              <div className="min-w-0">
                <p className="truncate text-sm font-bold text-slate-900">{ex.word}</p>
                <p className="font-mono text-xs text-slate-600">{ex.ipa}</p>
                {ex.note && <p className="mt-0.5 text-[11px] text-slate-500">{ex.note}</p>}
              </div>
              <Volume2 className="h-3.5 w-3.5 shrink-0 text-slate-400" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function ExceptionsPanel411({
  title,
  subtitle,
  items,
  accent,
}: {
  title: string;
  subtitle: string;
  items: ExceptionWord411[];
  accent: Accent;
}) {
  return (
    <div className="rounded-2xl border border-amber-200 bg-amber-50/40 p-5">
      <p className="text-xs font-bold text-amber-800">{title}</p>
      <p className="mt-1 text-xs text-slate-700">{subtitle}</p>
      <div className="mt-3 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((ex) => (
          <button
            key={ex.word}
            type="button"
            onClick={() => speakEnglish(ex.word, { accent })}
            className="rounded-xl border border-amber-200/80 bg-white p-3 text-left hover:border-amber-400"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-display text-sm font-extrabold text-slate-900">{ex.word}</span>
              <Volume2 className="h-3.5 w-3.5 text-amber-700" />
            </div>
            <p className="mt-0.5 font-mono text-xs font-semibold text-amber-800">{ex.ipa}</p>
            <p className="mt-1 text-[11px] leading-snug text-slate-600">{ex.note}</p>
          </button>
        ))}
      </div>
    </div>
  );
}

function InteractiveWordPracticeGrid411({
  title,
  subtitle,
  words,
  accent,
  drillChoices,
  drillPrompt,
  onDecodeWord,
}: {
  title: string;
  subtitle: string;
  words: PracticeWord411[];
  accent: Accent;
  drillChoices?: string[];
  drillPrompt?: string;
  onDecodeWord: (word: string) => void;
}) {
  const [tableFilter, setTableFilter] = useState<'all' | 1 | 2 | 3>('all');
  const [soundFilter, setSoundFilter] = useState<string>('all');
  const [hideIpa, setHideIpa] = useState<boolean>(false);
  const [drillMode, setDrillMode] = useState<boolean>(false);
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const hasTable2 = words.some((w) => w.table === 2);
  const hasTable3 = words.some((w) => w.table === 3);
  const uniqueSounds = Array.from(new Set(words.map((w) => w.sound)));

  const filtered = words.filter((w) => {
    if (tableFilter !== 'all' && w.table !== tableFilter) return false;
    if (soundFilter !== 'all' && w.sound !== soundFilter) return false;
    return true;
  });

  const answeredCount = Object.keys(answers).length;
  const correctCount = words.filter((w) => answers[w.word] === w.sound).length;

  const cleanSpeakWord = (raw: string) => raw.replace(/\s*\([nv]\)$/, '');

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5">
      <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-4 lg:flex-row lg:items-end">
        <div>
          <p className="text-xs font-semibold text-blue-700">
            Bảng thực hành theo sách · {words.length} mục có âm thanh chuẩn
          </p>
          <h3 className="mt-0.5 font-display text-lg font-extrabold text-slate-900">{title}</h3>
          <p className="mt-1 text-xs leading-relaxed text-slate-600">{subtitle}</p>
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
            {hideIpa ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
            {hideIpa ? 'Đang ẩn IPA' : 'Ẩn IPA tự đọc'}
          </button>

          {drillChoices && drillChoices.length > 1 && (
            <button
              type="button"
              onClick={() => setDrillMode((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                drillMode
                  ? 'border-blue-700 bg-blue-700 text-white'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              <Sparkles className="h-3.5 w-3.5" />
              {drillMode ? 'Tắt tự chấm phản xạ' : 'Bật tự chấm phản xạ'}
            </button>
          )}
        </div>
      </div>

      {/* Filters + Drill Score */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {hasTable2 && (
            <div className="inline-flex rounded-lg bg-slate-100 p-1">
              <button
                type="button"
                onClick={() => setTableFilter('all')}
                className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap ${
                  tableFilter === 'all' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                }`}
              >
                Tất cả ({words.length})
              </button>
              <button
                type="button"
                onClick={() => setTableFilter(1)}
                className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap ${
                  tableFilter === 1 ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                }`}
              >
                Bảng ① ({words.filter((w) => w.table === 1).length})
              </button>
              <button
                type="button"
                onClick={() => setTableFilter(2)}
                className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap ${
                  tableFilter === 2 ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                }`}
              >
                Bảng ② ({words.filter((w) => w.table === 2).length})
              </button>
              {hasTable3 && (
                <button
                  type="button"
                  onClick={() => setTableFilter(3)}
                  className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap ${
                    tableFilter === 3 ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                  }`}
                >
                  Bảng ③ ({words.filter((w) => w.table === 3).length})
                </button>
              )}
            </div>
          )}

          {uniqueSounds.length > 1 && uniqueSounds.length <= 6 && (
            <div className="inline-flex flex-wrap rounded-lg bg-slate-100 p-1">
              <button
                type="button"
                onClick={() => setSoundFilter('all')}
                className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap ${
                  soundFilter === 'all' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                }`}
              >
                Mọi nhóm âm
              </button>
              {uniqueSounds.map((snd) => (
                <button
                  key={snd}
                  type="button"
                  onClick={() => setSoundFilter(snd)}
                  className={`rounded-md px-2.5 py-1 font-mono text-xs font-semibold transition-colors whitespace-nowrap ${
                    soundFilter === snd ? 'bg-white text-blue-700 shadow-xs' : 'text-slate-600'
                  }`}
                >
                  {snd}
                </button>
              ))}
            </div>
          )}
        </div>

        {drillMode && (
          <div className="flex items-center gap-3 text-xs">
            <span className="font-semibold text-slate-700">
              {drillPrompt}{' '}
              <span className="font-mono font-bold text-blue-700 tabular-nums">
                {correctCount}/{answeredCount} đúng
              </span>
            </span>
            {answeredCount > 0 && (
              <button
                type="button"
                onClick={() => setAnswers({})}
                className="inline-flex items-center gap-1 font-semibold text-slate-500 hover:text-slate-900 whitespace-nowrap"
              >
                <RotateCcw className="h-3 w-3" />
                Làm lại
              </button>
            )}
          </div>
        )}
      </div>

      {/* Word Grid */}
      <div className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
        {filtered.map((item) => {
          const picked = answers[item.word];
          const isCorrect = picked === item.sound;
          const canDrill = drillMode && drillChoices && drillChoices.includes(item.sound);
          const speakable = cleanSpeakWord(item.word);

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
                    aria-label={`Nghe ${speakable}`}
                    onClick={() => speakEnglish(speakable, { accent })}
                    className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-600 hover:border-blue-300 hover:text-blue-700"
                  >
                    <Volume2 className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    aria-label={`Giải mã ${speakable}`}
                    onClick={() => onDecodeWord(speakable)}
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
                            speakEnglish(speakable, { accent });
                          }}
                          className={`rounded-md border px-2 py-1 font-mono text-[11px] font-bold transition-colors whitespace-nowrap ${
                            rightChoice
                              ? 'border-emerald-600 bg-emerald-600 text-white'
                              : active && !isCorrect
                              ? 'border-rose-600 bg-rose-600 text-white'
                              : 'border-slate-200 bg-white text-slate-700 hover:border-blue-300'
                          }`}
                        >
                          {choice}
                        </button>
                      );
                    })}
                  </div>
                  {picked && (
                    <p
                      className={`mt-1.5 text-[11px] font-semibold ${
                        isCorrect ? 'text-emerald-700' : 'text-rose-700'
                      }`}
                    >
                      {isCorrect ? 'Chính xác' : `Đáp án đúng: ${item.sound}`} · {item.stressHint}
                    </p>
                  )}
                </div>
              ) : (
                <p className="mt-2 text-[11px] leading-snug text-slate-600">{item.stressHint}</p>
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

export default function Pages411To431View({
  accent,
  completedChapters,
  onToggleChapter,
  onNavigate,
  onDecodeWord,
  onOpenPages432To452,
}: Pages411To431ViewProps) {
  const [activeChapter, setActiveChapter] = useState<Chapter411Id>('p411_412');
  const [circularVariant, setCircularVariant] = useState<'ju' | 'schwa'>('ju');
  const [rapidPicks, setRapidPicks] = useState<Record<string, string>>({});

  const chapterIdx = CHAPTERS_411_431.findIndex((c) => c.id === activeChapter);
  const currentChapter = CHAPTERS_411_431[chapterIdx];
  const isDone = completedChapters.includes(activeChapter);

  const rapidScore = P411_431_RAPID_QUIZ.filter((q) => rapidPicks[q.word] === q.correct).length;
  const rapidAnswered = Object.keys(rapidPicks).length;

  const goChapter = (id: Chapter411Id) => {
    setActiveChapter(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="space-y-6">
      {/* 7-Chapter Balanced Navigation Grid (4 on row 1, 3 on row 2 with milestone span) */}
      <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
        {CHAPTERS_411_431.map((ch, idx) => {
          const active = ch.id === activeChapter;
          const done = completedChapters.includes(ch.id);
          const isMilestone = idx === CHAPTERS_411_431.length - 1;
          return (
            <button
              key={ch.id}
              type="button"
              onClick={() => goChapter(ch.id)}
              className={`flex flex-col justify-between rounded-xl border p-3.5 text-left transition-colors ${
                isMilestone ? 'sm:col-span-2 lg:col-span-2' : ''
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
          <CheckCircle2 className="h-4 w-4" />
          {isDone ? 'Đã hoàn thành chặng này' : 'Đánh dấu đã nắm chặng này'}
        </button>
      </div>

      {/* ================================================================= */}
      {/* CHẶNG 1 · TRANG 411–412 · BÀI 123 TIẾP & TH (SƠ ĐỒ [g] & [ent])  */}
      {/* ================================================================= */}
      {activeChapter === 'p411_412' && (
        <div className="space-y-6">
          <ContrastPairBox411
            left={{
              word: 'detergent',
              ipa: '/dɪˈtɜː.dʒənt/',
              stepLabel: 'Mẫu 1 · [er] + [g] (PA trừ R) → /ɜː/ · [g]+[e] → /dʒ/',
              soundLabel: '[ter] → /ˈtɜː/ · [gent] → /dʒənt/',
              rule: '2 PA [rg] trước [ent] → nhấn ngay [ter]. Sau [er] là [g] (khác R) → đọc /ɜː/; [g] đứng trước [e] → đọc /dʒ/; [de] không nhấn → /dɪ/.',
              buildup: ['/ˈtɜː/', '/ˈtɜː.dʒənt/', '/dɪˈtɜː.dʒənt/'],
              tone: 'rose',
            }}
            right={{
              word: 'deterrent',
              ipa: '/dɪˈte.rənt/',
              stepLabel: 'Mẫu 2 · [er] + [r] kép → [e] đọc /e/',
              soundLabel: '[te] → /ˈte/ · [rent] → /rənt/',
              rule: '2 PA [rr] trước [ent] → nhấn ngay [ter]. Vì sau [er] là chính chữ [r] (bị trừ khỏi TH1) nên rơi sang TH(3) → [e] đọc /e/!',
              buildup: ['/ˈte/', '/ˈte.rənt/', '/dɪˈte.rənt/'],
              tone: 'emerald',
            }}
            accent={accent}
            onDecodeWord={onDecodeWord}
          />

          <BranchExplorer411
            title="Sơ đồ 3 nhánh Phụ âm [g] (Trang 411)"
            subtitle="Chỉ cần nhớ bộ ba nguyên âm mềm [e, i, y] làm [g] hóa /dʒ/ (và 3 ngoại lệ kinh điển get, begin, forget)."
            branches={B123_CONSONANT_G_BRANCHES}
            accent={accent}
          />

          <MindmapPanel411
            centerWord="DETERGENT"
            centerIpa="/dɪˈtɜː.dʒənt/"
            nodes={B123_MINDMAP}
            accent={accent}
          />

          <InteractiveWordPracticeGrid411
            title="Thực hành Bài 123 · 39 từ đuôi [ent] (Trang 412)"
            subtitle="Bảng ① luyện đếm 1 PA (cách 1 âm) vs 2 PA (ngay trước [ent]); Bảng ② luyện phân biệt [er]+PA (/ɜː/) vs [rr] kép / [er]+i (/e/) trong deterrent, merriment, experiment!"
            words={B123_PRACTICE_WORDS}
            accent={accent}
            drillChoices={['/ɜː/', '/e/', 'Khác']}
            drillPrompt="Chọn âm nhấn:"
            onDecodeWord={onDecodeWord}
          />
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 2 · TRANG 413–415 · BÀI 124 (invite – infringe)             */}
      {/* ================================================================= */}
      {activeChapter === 'p413_415' && (
        <div className="space-y-6">
          <ContrastPairBox411
            left={{
              word: 'invite',
              ipa: '/ɪnˈvaɪt/',
              stepLabel: 'Mẫu 1 · Tiền tố [in] + [i]+1 PA+[e] → /aɪ/',
              soundLabel: '[vi] → /ˈvaɪt/ · [in] → /ɪn/',
              rule: 'Từ 2 âm tiết mở đầu bằng [in] → trọng âm ở âm tiết thứ hai [vi]. Vì [i]+1 PA [t]+[e] (TH 1) nên [i] đọc /aɪ/.',
              buildup: ['/ˈvaɪt/', '/ɪnˈvaɪt/'],
              tone: 'emerald',
            }}
            right={{
              word: 'infringe',
              ipa: '/ɪnˈfrɪndʒ/',
              stepLabel: 'Mẫu 2 · Tiền tố [in] + [i]+2 PA [ng] → /ɪ/',
              soundLabel: '[frin] → /ˈfrɪndʒ/ · [ge] → /dʒ/',
              rule: 'Từ 2 âm tiết có [in] đầu → nhấn âm 2 [frin]. [i] ở TH còn lại (2 PA) nên đọc /ɪ/; [g] đứng trước [e] → đọc /dʒ/.',
              buildup: ['/ˈfrɪndʒ/', '/ɪnˈfrɪndʒ/'],
              tone: 'indigo',
            }}
            accent={accent}
            onDecodeWord={onDecodeWord}
          />

          <MindmapPanel411
            centerWord="INVITE"
            centerIpa="/ɪnˈvaɪt/"
            nodes={B124_MINDMAP}
            accent={accent}
          />

          <ExceptionsPanel411
            title="7 Từ ngoại lệ của tiền tố [in] (Trang 413 & 414)"
            subtitle="Các từ 2 âm tiết bắt đầu bằng [in] nhưng trọng âm lại ở âm 1 (thêm cả inquest /ˈɪŋ.kwest/ trong Bảng ②):"
            items={B124_EXCEPTIONS}
            accent={accent}
          />

          <InteractiveWordPracticeGrid411
            title="Thực hành Bài 124 · 40 từ tiền tố [in] (Trang 415)"
            subtitle="Bảng ① & ② luyện nhấn âm 2 sau [in] (gặp [in]+[n] như inane, inept, inert, innate thì [in] rút gọn còn /ɪ/)."
            words={B124_PRACTICE_WORDS}
            accent={accent}
            drillChoices={['/aɪ/', '/ɪ/', '/e/', '/eɪ/', '/ɜː/', '/ʌ/']}
            drillPrompt="Âm nhấn âm 2:"
            onDecodeWord={onDecodeWord}
          />
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 3 · TRANG 416–418 · BÀI 125 (disperse – diverging)          */}
      {/* ================================================================= */}
      {activeChapter === 'p416_418' && (
        <div className="space-y-6">
          <ContrastPairBox411
            left={{
              word: 'disperse',
              ipa: '/dɪˈspɜːs/',
              stepLabel: 'Mẫu 1 · Từ 2 âm tiết có [dis] đầu → nhấn âm 2',
              soundLabel: '[per] → /ˈpɜː/ · [dis] → /dɪs/',
              rule: 'Quy luật 1: từ 2 âm tiết mở đầu bằng [di / dis] → trọng âm ở âm 2 [per]. Vì [er]+PA [s] nên đọc /ɜː/.',
              buildup: ['/ˈpɜː/', '/dɪˈspɜːs/'],
              tone: 'rose',
            }}
            right={{
              word: 'diverging',
              ipa: '/daɪˈvɜː.dʒɪŋ/',
              stepLabel: 'Mẫu 2 · [di / dis] + NA + [ing, er] → nhấn âm 2',
              soundLabel: '[ver] → /ˈvɜː/ · [ging] → /dʒɪŋ/',
              rule: 'Quy luật 2: từ 3 âm tiết có [di / dis] + NA + [ing / er] → trọng âm ở âm 2 [ver]. [er]+PA [g] → /ɜː/, [g]+i → /dʒ/.',
              buildup: ['/ˈvɜː.dʒɪŋ/', '/daɪˈvɜː.dʒɪŋ/'],
              tone: 'amber',
            }}
            accent={accent}
            onDecodeWord={onDecodeWord}
          />

          <BranchExplorer411
            title="Sơ đồ tổng hợp 3 cách đọc [er] (Trang 416)"
            subtitle="Cầm chắc 3 nhánh gọn nhẹ này: + PA (trừ R) → /ɜː/; + nguyên âm → /ɪə/; trường hợp còn lại → /e/."
            branches={B125_ER_SUMMARY_BRANCHES}
            accent={accent}
          />

          {/* Noun vs Verb contrast on page 418 */}
          <div className="rounded-2xl border border-amber-200 bg-amber-50/40 p-5">
            <p className="text-xs font-bold text-amber-800">
              Điểm sáng Trang 418 · 2 cặp Danh từ / Động từ đổi trọng âm ngay trong Bảng ①
            </p>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {[
                {
                  word: 'discard',
                  nounIpa: '/ˈdɪs.kɑːd/',
                  verbIpa: '/dɪˈskɑːd/',
                  note: 'Danh từ "vật bỏ đi" nhấn âm 1 · Động từ "loại bỏ" nhấn âm 2',
                },
                {
                  word: 'discord',
                  nounIpa: '/ˈdɪs.kɔːd/',
                  verbIpa: '/dɪˈskɔːd/',
                  note: 'Danh từ "sự bất hòa" nhấn âm 1 · Động từ "bất đồng" nhấn âm 2',
                },
              ].map((pair) => (
                <div
                  key={pair.word}
                  className="rounded-xl border border-amber-200 bg-white p-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-base font-extrabold text-slate-900">
                      {pair.word}
                    </span>
                    <button
                      type="button"
                      onClick={() => speakEnglish(pair.word, { accent })}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-700 hover:border-blue-300"
                    >
                      <Volume2 className="h-3.5 w-3.5" />
                      Nghe
                    </button>
                  </div>
                  <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs">
                    <span className="font-bold text-rose-700">Danh từ [n]: {pair.nounIpa}</span>
                    <span className="font-bold text-emerald-700">Động từ [v]: {pair.verbIpa}</span>
                  </div>
                  <p className="mt-1.5 text-[11px] text-slate-600">{pair.note}</p>
                </div>
              ))}
            </div>
          </div>

          <MindmapPanel411
            centerWord="DIVERGING"
            centerIpa="/daɪˈvɜː.dʒɪŋ/"
            nodes={B125_MINDMAP}
            accent={accent}
          />

          <InteractiveWordPracticeGrid411
            title="Thực hành Bài 125 · 40 mục tiền tố [di / dis] (Trang 418)"
            subtitle="Bảng ① gồm 20 mục 2 âm tiết (có 2 cặp discard/discord [n]/[v]); Bảng ② gồm 20 danh từ chỉ người/vật 3 âm tiết đuôi [er] đều nhấn âm 2."
            words={B125_PRACTICE_WORDS}
            accent={accent}
            drillChoices={['/ɜː/', '/ɔː/', '/ɑː/', 'Khác']}
            drillPrompt="Âm nhấn chính:"
            onDecodeWord={onDecodeWord}
          />
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 4 · TRANG 419–421 · BÀI 126 (endearing – early · CHỐT IX)   */}
      {/* ================================================================= */}
      {activeChapter === 'p419_421' && (
        <div className="space-y-6">
          <ContrastPairBox411
            left={{
              word: 'endearing',
              ipa: '/ɪnˈdɪə.rɪŋ/',
              stepLabel: 'Mẫu 1 · [ear] + nguyên âm [i] → /ɪə/',
              soundLabel: '[dear] → /ˈdɪə/ · [en] → /ɪn/',
              rule: 'Từ 3 âm tiết có [en] ở đầu → nhấn âm 2 [dear]. Vì [ear] + nguyên âm [i] (TH 2) nên đọc /ɪə/.',
              buildup: ['/ˈdɪə/', '/ɪnˈdɪə.rɪŋ/'],
              tone: 'amber',
            }}
            right={{
              word: 'early',
              ipa: '/ˈɜː.li/',
              stepLabel: 'Mẫu 2 · [ear] + phụ âm [l] → /ɜː/',
              soundLabel: '[ear] → /ˈɜː/ · [ly] → /li/',
              rule: 'Từ 2 âm tiết có [y] ở âm 2 → nhấn âm đầu tiên [ear]. Vì [ear] + phụ âm [l] (TH 1) nên cả cụm [ear] đọc /ɜː/.',
              buildup: ['/ˈɜː/', '/ˈɜː.li/'],
              tone: 'rose',
            }}
            accent={accent}
            onDecodeWord={onDecodeWord}
          />

          <BranchExplorer411
            title="Sơ đồ 3 cách đọc cụm [ear] (Trang 419 – 420)"
            subtitle="Cực dễ phân biệt: sau [ear] có phụ âm → /ɜː/ (early, learn, earth); không có phụ âm hoặc có nguyên âm → /ɪə/ (dear, appear, endearing); nhớ riêng bộ tứ /eə/ (bear, pear, swear, wear)."
            branches={B126_EAR_BRANCHES}
            accent={accent}
          />

          <MindmapPanel411
            centerWord="ENDEARING"
            centerIpa="/ɪnˈdɪə.rɪŋ/"
            nodes={B126_MINDMAP}
            accent={accent}
          />

          <ExceptionsPanel411
            title="4 Từ ngoại lệ đặc biệt của cụm [ear] (Trang 420)"
            subtitle="Ngoài bộ tứ /eə/ (bear, pear, swear, wear), hãy lưu ý 4 ngoại lệ riêng ở cuối Trang 420 (beard đọc /ɪə/ dù +[d]; hearken, heart, hearty đọc /ɑː/):"
            items={B126_EXCEPTIONS}
            accent={accent}
          />

          <InteractiveWordPracticeGrid411
            title="Thực hành Bài 126 · 40 từ cụm [ear] chốt Phần IX (Trang 421)"
            subtitle="Bật chế độ tự chấm phản xạ /ɜː/ vs /ɪə/ cho toàn bộ 40 từ Bảng ① (từ gốc) & Bảng ② (từ phái sinh nhiều âm tiết)!"
            words={B126_PRACTICE_WORDS}
            accent={accent}
            drillChoices={['/ɜː/', '/ɪə/']}
            drillPrompt="Chọn âm [ear]:"
            onDecodeWord={onDecodeWord}
          />
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 5 · TRANG 422–426 · MỞ PHẦN X [ir] · BÀI 127 (circular)     */}
      {/* ================================================================= */}
      {activeChapter === 'p422_426' && (
        <div className="space-y-6">
          {/* Part X Unlock Header */}
          <div className="rounded-2xl border border-slate-900 bg-slate-900 p-5 text-white">
            <p className="font-mono text-xs font-bold text-emerald-300">
              Cột mốc Trang 422 · Mở Khóa Phần X
            </p>
            <h3 className="mt-1 font-display text-xl font-extrabold">
              QUY LUẬT NHẬN DẠNG CÁCH ĐỌC [ir]
            </h3>
            <p className="mt-1.5 max-w-3xl text-xs leading-relaxed text-slate-300">
              Bước sang Phần X, bạn chỉ cần nhớ đúng 2 nhánh chính của <strong className="font-mono text-white">[ir]</strong> nhấn trọng âm:{' '}
              <strong className="font-mono text-emerald-300">[ir] + phụ âm (trừ R) → /ɜː/</strong> (circular, rebirth) và{' '}
              <strong className="font-mono text-amber-300">[ir] + nguyên âm → /aɪə/</strong> (require, retiring, enquiring)!
            </p>
          </div>

          <ContrastPairBox411
            left={{
              word: 'circular',
              ipa: '/ˈsɜː.kjʊ.lə/',
              stepLabel: 'Mẫu 1 · Dấu hiệu [ula] → nhấn ngay trước ở [cir]',
              soundLabel: '[ir] + PA [c] → /ɜː/',
              rule: 'Từ chứa [ula] → trọng âm rơi ngay trước [ula] là [cir]. Vì [ir]+PA [c] nên [cir] đọc /ˈsɜː/, [ar] cuối không nhấn → /ə/.',
              buildup: ['/ˈsɜː/', '/ˈsɜː.kjʊ/', '/ˈsɜː.kjʊ.lə/'],
              tone: 'rose',
            }}
            right={{
              word: 'tubercular',
              ipa: '/təˈbɜː.kjʊ.lə/',
              stepLabel: 'Mẫu 2 · Dấu hiệu [ula] → nhấn ngay trước ở [ber]',
              soundLabel: '[er] + PA [c] → /ɜː/',
              rule: 'Từ chứa [ula] → trọng âm rơi ngay trước [ula] là [ber]. Ôn lại [er]+PA [c] cũng đọc /ɜː/ giống [ir]+PA!',
              buildup: ['/ˈbɜː/', '/ˈbɜː.kjʊ.lə/', '/təˈbɜː.kjʊ.lə/'],
              tone: 'indigo',
            }}
            accent={accent}
            onDecodeWord={onDecodeWord}
          />

          {/* Interactive 2-way [u] reading in circular (Page 424) */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs font-semibold text-blue-700">
                  Mẹo hay Trang 424 · 2 cách đọc âm [u] không nhấn trong [ula]
                </p>
                <h3 className="mt-0.5 font-display text-base font-extrabold text-slate-900">
                  Âm [u] không nhấn có thể đọc /jʊ/ (theo quy luật nhấn) hoặc rút gọn /ə/
                </h3>
              </div>
              <div className="inline-flex rounded-lg bg-slate-100 p-1">
                <button
                  type="button"
                  onClick={() => {
                    setCircularVariant('ju');
                    speakEnglish('circular', { accent });
                  }}
                  className={`rounded-md px-3 py-1.5 font-mono text-xs font-bold transition-colors whitespace-nowrap ${
                    circularVariant === 'ju' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                  }`}
                >
                  Cách 1: /ˈsɜː.kjʊ.lə/
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setCircularVariant('schwa');
                    speakEnglish('circular', { accent });
                  }}
                  className={`rounded-md px-3 py-1.5 font-mono text-xs font-bold transition-colors whitespace-nowrap ${
                    circularVariant === 'schwa' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                  }`}
                >
                  Cách 2: /ˈsɜː.kə.lə/
                </button>
              </div>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-slate-600">
              {circularVariant === 'ju'
                ? 'Cách đọc đầy đủ (phổ biến trong Anh-Anh): giữ âm lướt /jʊ/ → /ˈsɜː.kjʊ.lə/ (tương tự regular /ˈre.ɡjʊ.lə/, molecular /məʊˈle.kjʊ.lə/).'
                : 'Cách đọc rút gọn khi nói nhanh: [u] không nhấn hạ về /ə/ → /ˈsɜː.kə.lə/ — cả hai cách đều đúng chuẩn trong từ điển!'}
            </p>
          </div>

          <MindmapPanel411
            centerWord="CIRCULAR"
            centerIpa="/ˈsɜː.kjʊ.lə/"
            nodes={B127_MINDMAP}
            accent={accent}
          />

          <InteractiveWordPracticeGrid411
            title="Thực hành Bài 127 · 53 từ qua 3 bảng (Trang 425 – 426)"
            subtitle="Bảng ① (24 từ [ula]) & Bảng ② (9 từ siêu dài [ula] như vocabulary, triangular, extracellular); Bảng ③ (Trang 426) ôn 20 từ [dis]+NA+[ing]!"
            words={B127_PRACTICE_WORDS}
            accent={accent}
            drillChoices={['/æ/', '/e/', 'Khác']}
            drillPrompt="Nguyên âm trước [ula]:"
            onDecodeWord={onDecodeWord}
          />
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 6 · TRANG 427–429 · BÀI 128 (require – retiring)            */}
      {/* ================================================================= */}
      {activeChapter === 'p427_429' && (
        <div className="space-y-6">
          <ContrastPairBox411
            left={{
              word: 'require',
              ipa: '/rɪˈkwaɪə/',
              stepLabel: 'Mẫu 1 · [re] 2 âm tiết + [ir]+[e] → /aɪə/',
              soundLabel: '[qui] → /ˈkwaɪə/ · [qu] → /kw/',
              rule: 'Từ 2 âm tiết có [re] đầu → nhấn âm 2 [qui]. [ir]+nguyên âm [e] → /aɪə/; [qu] đọc /kw/; [re] không nhấn đọc /rɪ/.',
              buildup: ['/ˈkwaɪə/', '/rɪˈkwaɪə/'],
              tone: 'emerald',
            }}
            right={{
              word: 'retiring',
              ipa: '/rɪˈtaɪə.rɪŋ/',
              stepLabel: 'Mẫu 2 · [re]+NA+[ing] + [ir]+[ing] → /aɪə/',
              soundLabel: '[ti] → /ˈtaɪə/ · [ring] → /rɪŋ/',
              rule: 'Từ 3 âm tiết dạng [re]+NA+[ing] → nhấn âm 2 [ti]. [ir]+[ing] (nguyên âm) → đọc /aɪə/ → /rɪˈtaɪə.rɪŋ/.',
              buildup: ['/ˈtaɪə/', '/rɪˈtaɪə.rɪŋ/'],
              tone: 'indigo',
            }}
            accent={accent}
            onDecodeWord={onDecodeWord}
          />

          <BranchExplorer411
            title="Sơ đồ 3 trường hợp đọc [ir] (Trang 427)"
            subtitle="Nhìn ngay chữ đứng sau [ir]: là phụ âm (hoặc cuối từ) → /ɜː/; là nguyên âm ([e], [ing]...) → /aɪə/."
            branches={B128_IR_BRANCHES}
            accent={accent}
          />

          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-bold text-blue-700">Quy luật phụ âm ghép [qu] (Trang 428)</p>
            <div className="mt-2 grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/40 p-3.5">
                <p className="font-mono text-sm font-extrabold text-emerald-800">[qu] → /kw/</p>
                <p className="mt-1 text-xs text-slate-700">
                  Đa số các từ đều đọc <strong>/kw/</strong>: <strong>require</strong> /rɪˈkwaɪə/,{' '}
                  <strong>enquiring</strong> /ɪnˈkwaɪə.rɪŋ/, <strong>quadrangular</strong>.
                </p>
              </div>
              <div className="rounded-xl border border-amber-200 bg-amber-50/40 p-3.5">
                <p className="font-mono text-sm font-extrabold text-amber-800">
                  [que] cuối từ → /k/
                </p>
                <p className="mt-1 text-xs text-slate-700">
                  Một số từ gốc Pháp có <strong>[que]</strong> ở cuối đọc gọn thành <strong>/k/</strong>:
                  technique, unique, boutique, antique.
                </p>
              </div>
            </div>
          </div>

          <MindmapPanel411
            centerWord="REQUIRE"
            centerIpa="/rɪˈkwaɪə/"
            nodes={B128_MINDMAP}
            accent={accent}
          />

          <InteractiveWordPracticeGrid411
            title="Thực hành Bài 128 · 40 từ tiền tố [re] (Trang 429)"
            subtitle="Luyện trọn bộ [re] 2 âm tiết & [re]+NA+[ing]: phản xạ [ir] (/aɪə/ vs /ɜː/) kết hợp ôn [u] (/juː/ vs /ʌ/) & [i] (/aɪ/)."
            words={B128_PRACTICE_WORDS}
            accent={accent}
            drillChoices={['/aɪə/', '/ɜː/', '/juː/', '/ʌ/', 'Khác']}
            drillPrompt="Chọn âm nhấn:"
            onDecodeWord={onDecodeWord}
          />
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 7 · TRANG 430–431 · BÀI 129 (enquiring – encoder) + QUIZ    */}
      {/* ================================================================= */}
      {activeChapter === 'p430_431' && (
        <div className="space-y-6">
          <ContrastPairBox411
            left={{
              word: 'enquiring',
              ipa: '/ɪnˈkwaɪə.rɪŋ/',
              stepLabel: 'Mẫu 1 · [en] + NA + [ing] → nhấn âm 2 [qui]',
              soundLabel: '[ir] + NA → /aɪə/ · [en] → /ɪn/',
              rule: 'Từ 3 âm tiết dạng [en]+NA+[ing] → nhấn âm 2 [qui]. [ir]+nguyên âm → /aɪə/, [qu] → /kw/, [en] không nhấn → /ɪn/.',
              buildup: ['/ˈkwaɪə/', '/ˈkwaɪə.rɪŋ/', '/ɪnˈkwaɪə.rɪŋ/'],
              tone: 'emerald',
            }}
            right={{
              word: 'encoder',
              ipa: '/ɪnˈkəʊ.də/',
              stepLabel: 'Mẫu 2 · [en] + NA + [er] → nhấn âm 2 [co]',
              soundLabel: '[o] + 1 PA + [e] → /əʊ/ · [en] → /ɪn/',
              rule: 'Từ 3 âm tiết dạng [en]+NA+[er] → nhấn âm 2 [co]. [o]+1 PA [d]+[e] → /əʊ/, [der] cuối không nhấn → /də/.',
              buildup: ['/ˈkəʊ/', '/ˈkəʊ.də/', '/ɪnˈkəʊ.də/'],
              tone: 'indigo',
            }}
            accent={accent}
            onDecodeWord={onDecodeWord}
          />

          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-bold text-blue-700">
              Trọn bộ 3 quy luật trọng âm tiền tố [en] (Trang 430)
            </p>
            <div className="mt-3 grid gap-3 sm:grid-cols-3">
              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5">
                <p className="font-mono text-xs font-extrabold text-slate-900">1. [en] · 2 âm tiết</p>
                <p className="mt-1 text-xs text-slate-600">
                  Nhấn âm 2: <strong>endear</strong> /ɪnˈdɪə/, <strong>enclose</strong>,{' '}
                  <strong>enjoy</strong>.
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5">
                <p className="font-mono text-xs font-extrabold text-slate-900">
                  2. [en] + NA + [ing]
                </p>
                <p className="mt-1 text-xs text-slate-600">
                  Nhấn âm 2: <strong>enquiring</strong> /ɪnˈkwaɪə.rɪŋ/, <strong>endearing</strong>{' '}
                  /ɪnˈdɪə.rɪŋ/.
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5">
                <p className="font-mono text-xs font-extrabold text-slate-900">
                  3. [en] + NA + [er]
                </p>
                <p className="mt-1 text-xs text-slate-600">
                  Nhấn âm 2: <strong>encoder</strong> /ɪnˈkəʊ.də/, <strong>enforcer</strong>,{' '}
                  <strong>enlarger</strong>.
                </p>
              </div>
            </div>
          </div>

          <MindmapPanel411
            centerWord="ENQUIRING"
            centerIpa="/ɪnˈkwaɪə.rɪŋ/"
            nodes={B129_MINDMAP}
            accent={accent}
          />

          <ExceptionsPanel411
            title="4 Từ ngoại lệ của tiền tố [en] (Trang 431)"
            subtitle="4 từ quen thuộc mở đầu bằng [en] nhưng nhấn ngay âm đầu tiên /ˈen/:"
            items={B129_EXCEPTIONS}
            accent={accent}
          />

          {/* 15-Second Summary Cheat Sheet */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-semibold text-blue-700">Bảng tổng hợp 15 giây</p>
            <h3 className="mt-0.5 font-display text-lg font-extrabold text-slate-900">
              Trọn bộ 7 quy luật vàng Trang 411 – 431 (Chốt Phần IX &amp; Mở Phần X)
            </h3>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[640px] text-left text-xs">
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
                    <td className="py-2.5 pr-3 font-mono font-semibold text-slate-900">B123 · Tr.411</td>
                    <td className="py-2.5 pr-3 font-mono font-bold text-blue-800">[g] &amp; [ent]</td>
                    <td className="py-2.5 pr-3">[g]+[e,i,y]→/dʒ/; [er]+PA→/ɜː/ nhưng [rr] kép→/e/</td>
                    <td className="py-2.5 font-mono">detergent vs deterrent</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-3 font-mono font-semibold text-slate-900">B124 · Tr.413</td>
                    <td className="py-2.5 pr-3 font-mono font-bold text-blue-800">tiền tố [in]</td>
                    <td className="py-2.5 pr-3">2 âm tiết nhấn âm 2 ([in]→/ɪn/); nhớ 7 ngoại lệ âm 1</td>
                    <td className="py-2.5 font-mono">invite, infringe (≠ income)</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-3 font-mono font-semibold text-slate-900">B125 · Tr.416</td>
                    <td className="py-2.5 pr-3 font-mono font-bold text-blue-800">[di / dis]</td>
                    <td className="py-2.5 pr-3">2 âm tiết &amp; +NA+[ing/er] nhấn âm 2; cặp [n]/[v] đổi dấu</td>
                    <td className="py-2.5 font-mono">disperse, diverging, discard</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-3 font-mono font-semibold text-slate-900">B126 · Tr.419</td>
                    <td className="py-2.5 pr-3 font-mono font-bold text-blue-800">cụm [ear]</td>
                    <td className="py-2.5 pr-3">+PA→/ɜː/; +NA/cuối→/ɪə/; bear/pear/wear→/eə/; heart→/ɑː/</td>
                    <td className="py-2.5 font-mono">early vs endearing</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-3 font-mono font-semibold text-slate-900">B127 · Tr.423</td>
                    <td className="py-2.5 pr-3 font-mono font-bold text-blue-800">[ula] &amp; [ir]</td>
                    <td className="py-2.5 pr-3">Nhấn ngay trước [ula]; Phần X: [ir]+PA→/ɜː/</td>
                    <td className="py-2.5 font-mono">circular, vocabulary</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-3 font-mono font-semibold text-slate-900">B128 · Tr.427</td>
                    <td className="py-2.5 pr-3 font-mono font-bold text-blue-800">[re], [ir], [qu]</td>
                    <td className="py-2.5 pr-3">[ir]+nguyên âm→/aɪə/; [qu]→/kw/ ([que] cuối→/k/)</td>
                    <td className="py-2.5 font-mono">require, retiring</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-3 font-mono font-semibold text-slate-900">B129 · Tr.430</td>
                    <td className="py-2.5 pr-3 font-mono font-bold text-blue-800">tiền tố [en]</td>
                    <td className="py-2.5 pr-3">2 âm tiết / +NA+[ing, er] nhấn âm 2; [en]→/ɪn/</td>
                    <td className="py-2.5 font-mono">enquiring, encoder (≠ enter)</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* 8-Question Self-Grading Rapid Quiz */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <p className="text-xs font-semibold text-blue-700">Kiểm tra chốt cụm Trang 411 – 431</p>
                <h3 className="mt-0.5 font-display text-lg font-extrabold text-slate-900">
                  8 câu phản xạ nhanh tự chấm điểm
                </h3>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-mono text-sm font-extrabold text-blue-700 tabular-nums">
                  {rapidScore}/{P411_431_RAPID_QUIZ.length} đúng
                </span>
                {rapidAnswered > 0 && (
                  <button
                    type="button"
                    onClick={() => setRapidPicks({})}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900 whitespace-nowrap"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Làm lại
                  </button>
                )}
              </div>
            </div>

            <div className="mt-4 grid gap-4 md:grid-cols-2">
              {P411_431_RAPID_QUIZ.map((q, i) => {
                const picked = rapidPicks[q.word];
                const isRight = picked === q.correct;
                return (
                  <div
                    key={q.word}
                    className={`rounded-xl border p-4 ${
                      picked
                        ? isRight
                          ? 'border-emerald-300 bg-emerald-50/40'
                          : 'border-rose-300 bg-rose-50/40'
                        : 'border-slate-200 bg-slate-50/40'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="font-mono text-[11px] font-bold text-slate-500">
                          Câu {i + 1}/8
                        </p>
                        <p className="mt-0.5 font-display text-base font-extrabold text-slate-900">
                          {q.word}{' '}
                          {picked && (
                            <span className="font-mono text-xs font-semibold text-blue-700">
                              {q.ipa}
                            </span>
                          )}
                        </p>
                      </div>
                      <button
                        type="button"
                        aria-label={`Nghe ${q.word}`}
                        onClick={() => speakEnglish(q.word, { accent })}
                        className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-600 hover:border-blue-300 hover:text-blue-700"
                      >
                        <Volume2 className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <p className="mt-2 text-xs font-medium text-slate-700">{q.prompt}</p>

                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {q.options.map((opt) => {
                        const selected = picked === opt;
                        const showCorrect = picked && opt === q.correct;
                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => {
                              setRapidPicks((prev) => ({ ...prev, [q.word]: opt }));
                              speakEnglish(q.word, { accent });
                            }}
                            className={`rounded-lg border px-3 py-1.5 text-left text-xs font-semibold transition-colors ${
                              showCorrect
                                ? 'border-emerald-600 bg-emerald-600 text-white'
                                : selected && !isRight
                                ? 'border-rose-600 bg-rose-600 text-white'
                                : 'border-slate-200 bg-white text-slate-700 hover:border-blue-300'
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
                        {q.explain}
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
          onClick={() => chapterIdx > 0 && goChapter(CHAPTERS_411_431[chapterIdx - 1].id)}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Chặng trước
        </button>

        {chapterIdx < CHAPTERS_411_431.length - 1 ? (
          <button
            type="button"
            onClick={() => goChapter(CHAPTERS_411_431[chapterIdx + 1].id)}
            className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 whitespace-nowrap"
          >
            Chặng tiếp ({CHAPTERS_411_431[chapterIdx + 1].pages})
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        ) : (
          <button
            type="button"
            onClick={() =>
              onOpenPages432To452 ? onOpenPages432To452() : onNavigate('curriculum', 'l-p10-1')
            }
            className="inline-flex items-center gap-2 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-800 whitespace-nowrap"
          >
            Sang tiếp Trang 432 – 452 (TH Bài 129 – Bài 136)
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        )}
      </div>
    </div>
  );
}
