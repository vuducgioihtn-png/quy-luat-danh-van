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
  B114_PRACTICE_WORDS,
  B115_CONSONANT_X_BRANCHES,
  B115_MINDMAP,
  B115_PRACTICE_WORDS,
  B116_MINDMAP,
  B116_PRACTICE_WORDS,
  B117_EXCEPTIONS,
  B117_MINDMAP,
  B117_PRACTICE_WORDS,
  B118_MINDMAP,
  B118_PRACTICE_WORDS,
  B119_IA_BRANCHES,
  B119_MINDMAP,
  B119_PRACTICE_WORDS,
  B120_EXCEPTIONS,
  B120_MINDMAP,
  B120_PRACTICE_WORDS,
  B121_EXCEPTIONS,
  B121_MINDMAP,
  B121_PRACTICE_WORDS,
  B122_CONSONANT_S_BRANCHES,
  B122_MINDMAP,
  B122_PRACTICE_WORDS,
  B123_ER_THREE_CASES,
  BranchItem384,
  ExceptionWord384,
  MindmapNode384,
  P384_410_RAPID_QUIZ,
  PracticeWord384,
} from '../data/pages384To410Data';
import { Accent, speakEnglish } from '../utils/speech';
import { AppTab } from './Navbar';

interface Pages384To410ViewProps {
  accent: Accent;
  completedChapters: string[];
  onToggleChapter: (chapterId: string) => void;
  onNavigate: (tab: AppTab, lessonId?: string) => void;
  onDecodeWord: (word: string) => void;
  onOpenPages411To431?: () => void;
}

type Chapter384Id =
  | 'p384'
  | 'p385_387'
  | 'p388_390'
  | 'p391_393'
  | 'p394_396'
  | 'p397_399'
  | 'p400_402'
  | 'p403_405'
  | 'p406_409'
  | 'p410';

const CHAPTERS_384_410: {
  id: Chapter384Id;
  pages: string;
  shortTitle: string;
  subtitle: string;
  partLabel: string;
}[] = [
  {
    id: 'p384',
    pages: 'Trang 384',
    shortTitle: 'TH Bài 114 · Tiền tố [con]',
    subtitle: '39 từ luyện nhấn âm 2 sau [con] · Bảng ① & ②',
    partLabel: 'Phần IX · Nguyên âm [er]',
  },
  {
    id: 'p385_387',
    pages: 'Trang 385 – 387',
    shortTitle: 'Bài 115 · convenience – experience',
    subtitle: '[ien], sơ đồ [x] (/ɡˈz/ · /kˈs/ · /ks/) & 24 từ [er]→/ɜː/',
    partLabel: 'Phần IX · Bài 115',
  },
  {
    id: 'p388_390',
    pages: 'Trang 388 – 390',
    shortTitle: 'Bài 116 · logo – Apollo',
    subtitle: 'Đuôi [o] nhấn ngay trước · [o]→/əʊ/ vs /ɒ/ & 40 từ',
    partLabel: 'Phần IX · Bài 116',
  },
  {
    id: 'p391_393',
    pages: 'Trang 391 – 393',
    shortTitle: 'Bài 117 · establish – demolish',
    subtitle: 'Đuôi [ish] → /ɪʃ/, 4 ngoại lệ & 40 từ thực hành',
    partLabel: 'Phần IX · Bài 117',
  },
  {
    id: 'p394_396',
    pages: 'Trang 394 – 396',
    shortTitle: 'Bài 118 · beverage – percentage',
    subtitle: 'Đuôi [age] (1 PA vs 2 PA), gốc Pháp /ɑːʒ/ & 24 từ',
    partLabel: 'Phần IX · Bài 118',
  },
  {
    id: 'p397_399',
    pages: 'Trang 397 – 399',
    shortTitle: 'Bài 119 · commercial – material',
    subtitle: '[er] trước [ia] (/ɜː/ vs /ɪə/), sơ đồ [ia/ie/io/iu] & 32 từ',
    partLabel: 'Phần IX · Bài 119',
  },
  {
    id: 'p400_402',
    pages: 'Trang 400 – 402',
    shortTitle: 'Bài 120 · detecting – deserve',
    subtitle: 'Tiền tố [de] & [de]+NA+[ing], 4 ngoại lệ & 32 từ',
    partLabel: 'Phần IX · Bài 120',
  },
  {
    id: 'p403_405',
    pages: 'Trang 403 – 405',
    shortTitle: 'Bài 121 · speculative – superlative',
    subtitle: 'Đuôi [ative] (/ə.tɪv/), 1 PA vs 2 PA, 4 ngoại lệ & 29 từ',
    partLabel: 'Phần IX · Bài 121',
  },
  {
    id: 'p406_409',
    pages: 'Trang 406 – 409',
    shortTitle: 'Bài 122 · interior – conversion',
    subtitle: 'Sơ đồ 4 nhánh [s], [er]+[io] & 54 từ qua 3 bảng',
    partLabel: 'Phần IX · Bài 122',
  },
  {
    id: 'p410',
    pages: 'Trang 410',
    shortTitle: 'Bài 123 · detergent – deterrent + Quiz',
    subtitle: 'Đuôi [ent], bẫy [rr] kép (/ɜː/ vs /e/) & Quiz 10 câu',
    partLabel: 'Phần IX · Bài 123 & Chốt cụm',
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

function ContrastPairBox384({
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

function MindmapPanel384({
  centerWord,
  centerIpa,
  nodes,
  accent,
}: {
  centerWord: string;
  centerIpa: string;
  nodes: MindmapNode384[];
  accent: Accent;
}) {
  const [selectedStep, setSelectedStep] = useState<number>(1);
  const activeNode = nodes.find((n) => n.step === selectedStep) || nodes[0];

  const toneRing: Record<MindmapNode384['tone'], string> = {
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

function BranchExplorer384({
  title,
  subtitle,
  branches,
  accent,
}: {
  title: string;
  subtitle: string;
  branches: BranchItem384[];
  accent: Accent;
}) {
  const [selectedId, setSelectedId] = useState<string>(branches[0].id);
  const current = branches.find((b) => b.id === selectedId) || branches[0];

  const toneActive: Record<BranchItem384['tone'], string> = {
    rose: 'border-rose-300 bg-rose-50/70 text-rose-900',
    amber: 'border-amber-300 bg-amber-50/70 text-amber-900',
    emerald: 'border-emerald-300 bg-emerald-50/70 text-emerald-900',
    indigo: 'border-indigo-300 bg-indigo-50/70 text-indigo-900',
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5">
      <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-4">
        <div>
          <div className="flex items-center gap-1.5 text-xs font-semibold text-blue-700">
            <GitBranch className="h-3.5 w-3.5" />
            Sơ đồ rẽ nhánh trực quan
          </div>
          <h3 className="mt-0.5 font-display text-lg font-extrabold text-slate-900">{title}</h3>
          <p className="mt-1 text-xs leading-relaxed text-slate-600">{subtitle}</p>
        </div>
      </div>

      <div
        className={`mt-4 grid gap-2.5 ${
          branches.length === 4 ? 'sm:grid-cols-2 lg:grid-cols-4' : 'sm:grid-cols-3'
        }`}
      >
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

function ExceptionsPanel384({
  title,
  subtitle,
  items,
  accent,
}: {
  title: string;
  subtitle: string;
  items: ExceptionWord384[];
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

function InteractiveWordPracticeGrid384({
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
  words: PracticeWord384[];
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

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5">
      <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-4 lg:flex-row lg:items-end">
        <div>
          <p className="text-xs font-semibold text-blue-700">
            Bảng thực hành theo sách · {words.length} từ có âm thanh chuẩn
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

export default function Pages384To410View({
  accent,
  completedChapters,
  onToggleChapter,
  onNavigate,
  onDecodeWord,
  onOpenPages411To431,
}: Pages384To410ViewProps) {
  const [activeChapter, setActiveChapter] = useState<Chapter384Id>('p384');
  const [eFlowChoice, setEFlowChoice] = useState<'er-pa' | 'er-ia' | 'e-i' | 'e-short'>('er-ia');
  const [rapidPicks, setRapidPicks] = useState<Record<string, string>>({});

  const chapterIdx = CHAPTERS_384_410.findIndex((c) => c.id === activeChapter);
  const currentChapter = CHAPTERS_384_410[chapterIdx];
  const isDone = completedChapters.includes(activeChapter);

  const rapidScore = P384_410_RAPID_QUIZ.filter((q) => rapidPicks[q.word] === q.correct).length;
  const rapidAnswered = Object.keys(rapidPicks).length;

  const goChapter = (id: Chapter384Id) => {
    setActiveChapter(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="space-y-6">
      {/* 2x5 Chapter Navigation Grid */}
      <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
        {CHAPTERS_384_410.map((ch, idx) => {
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
          <CheckCircle2 className="h-4 w-4" />
          {isDone ? 'Đã hoàn thành chặng này' : 'Đánh dấu đã nắm chặng này'}
        </button>
      </div>

      {/* ================================================================= */}
      {/* CHẶNG 1 · TRANG 384 · THỰC HÀNH BÀI 114 (TIỀN TỐ [con])           */}
      {/* ================================================================= */}
      {activeChapter === 'p384' && (
        <div className="space-y-6">
          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <p className="text-xs font-bold text-blue-700">Bước 1 · Nhìn tiền tố [con]</p>
              <h3 className="mt-1 font-display text-base font-extrabold text-slate-900">
                Động từ 2 âm tiết nhấn âm 2
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                Khi gặp từ 2 âm tiết mở đầu bằng <strong className="font-mono">[con]</strong> (trừ
                nhóm Danh từ đặc biệt &amp; 4 ngoại lệ), đẩy trọng âm sang ngay âm tiết thứ 2; âm{' '}
                <strong className="font-mono">[con]</strong> hạ nhẹ thành{' '}
                <strong className="font-mono">/kən/</strong> (thêm dấu huyền).
              </p>
            </div>
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/40 p-5">
              <p className="text-xs font-bold text-emerald-800">Bước 2 · Soi cặp [nn] gộp</p>
              <h3 className="mt-1 font-display text-base font-extrabold text-slate-900">
                connect · connive · connote
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-700">
                Khi âm 2 mở đầu bằng <strong className="font-mono">[n]</strong>, 2 chữ [nn] gộp làm
                1 âm /n/ → tiền tố chỉ còn <strong className="font-mono">/kə/</strong>: /kəˈnekt/,
                /kəˈnaɪv/, /kəˈnəʊt/.
              </p>
            </div>
            <div className="rounded-2xl border border-rose-200 bg-rose-50/40 p-5">
              <p className="text-xs font-bold text-rose-800">Bước 3 · Điểm nhấn [er] → /ɜː/</p>
              <h3 className="mt-1 font-display text-base font-extrabold text-slate-900">
                concern · confer · converge · conserve
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-700">
                Trong bảng luyện trộn đầy đủ mọi nguyên âm nhấn, hãy chú ý nhóm{' '}
                <strong className="font-mono">[er]+PA</strong> và{' '}
                <strong className="font-mono">[er] cuối từ</strong> đọc kéo dài{' '}
                <strong className="font-mono">/ɜː/</strong>!
              </p>
            </div>
          </div>

          <InteractiveWordPracticeGrid384
            title="Thực hành Bài 114 · 39 từ tiền tố [con] (Trang 384)"
            subtitle="Bảng ① & ② luyện nhận diện trọng âm âm 2 và mọi quy luật nguyên âm nhấn đã học (/eɪ/, /iː/, /aɪ/, /ɜː/, /e/, /ʌ/, /əʊ/, /juː/)."
            words={B114_PRACTICE_WORDS}
            accent={accent}
            onDecodeWord={onDecodeWord}
          />
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 2 · TRANG 385–387 · BÀI 115 (convenience – experience)      */}
      {/* ================================================================= */}
      {activeChapter === 'p385_387' && (
        <div className="space-y-6">
          <ContrastPairBox384
            left={{
              word: 'convenience',
              ipa: '/kənˈviː.ni.əns/',
              stepLabel: 'Mẫu 1 · Sau [e] KHÔNG phải [r] → /iː/',
              soundLabel: '[ve] → /ˈviː/',
              rule: 'Từ có [ien] → nhấn ngay trước nó ở [ve]. Vì [e] + 1 PA (trừ R) + [ien] nên [e] đọc /iː/.',
              buildup: ['/ˈviː/', '/ˈviː.ni.əns/', '/kənˈviː.ni.əns/'],
              tone: 'emerald',
            }}
            right={{
              word: 'experience',
              ipa: '/ɪkˈspɪə.ri.əns/',
              stepLabel: 'Mẫu 2 · Sau [e] LÀ [r] + [ien] → /ɪə/',
              soundLabel: '[pe] → /ˈpɪə/ · [ex] → /ɪkˈs/',
              rule: 'Từ có [ien] → nhấn ngay trước nó ở [pe]. Vì [er] + [ien] nên đọc /ɪə/; [x] đứng trước trọng âm & trước PA [p] nên đọc /kˈs/.',
              buildup: ['/ˈpɪə/', '/ˈpɪə.ri.əns/', '/ɪkˈspɪə.ri.əns/'],
              tone: 'rose',
            }}
            accent={accent}
            onDecodeWord={onDecodeWord}
          />

          {/* Interactive 2-Question Decision Flow for [e] vs [er] */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-semibold text-blue-700">
              Bộ lọc 2 câu hỏi tránh nhầm [e] &amp; [er] (Trang 385)
            </p>
            <h3 className="mt-0.5 font-display text-lg font-extrabold text-slate-900">
              Chọn tình huống đứng sau chữ [e] nhấn trọng âm:
            </h3>

            <div className="mt-3 flex flex-wrap gap-2">
              {[
                { id: 'er-pa' as const, label: '1a. Sau [e] là [r] + phụ âm (trừ R)' },
                { id: 'er-ia' as const, label: '1b. Sau [e] là [r] + [ia, ien, io, iu, e]' },
                { id: 'e-i' as const, label: '2a. Không có [r]: [e] + 1 PA + [ia/ien/io/iu/e/ing]' },
                { id: 'e-short' as const, label: '2b. Không có [r]: trường hợp còn lại' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setEFlowChoice(opt.id)}
                  className={`rounded-lg border px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                    eFlowChoice === opt.id
                      ? 'border-slate-900 bg-slate-900 text-white'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-white'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <div className="mt-3 rounded-xl border border-slate-200 bg-slate-50/70 p-4 text-xs leading-relaxed text-slate-700">
              {eFlowChoice === 'er-pa' && (
                <p>
                  <strong className="font-mono text-sm text-rose-700">→ Đọc /ɜː/</strong> (cả cụm
                  [er] đọc kéo dài /ɜː/). Ví dụ: <strong>alert</strong> /əˈlɜːt/,{' '}
                  <strong>assert</strong> /əˈsɜːt/, <strong>commercial</strong> /kəˈmɜː.ʃəl/.
                </p>
              )}
              {eFlowChoice === 'er-ia' && (
                <p>
                  <strong className="font-mono text-sm text-amber-800">→ Đọc /ɪə/</strong> (nguyên
                  âm đôi /ɪə/ + /r/). Ví dụ: <strong>experience</strong> /ɪkˈspɪə.ri.əns/,{' '}
                  <strong>material</strong> /məˈtɪə.ri.əl/, <strong>interior</strong> /ɪnˈtɪə.rɪ.ə/.
                </p>
              )}
              {eFlowChoice === 'e-i' && (
                <p>
                  <strong className="font-mono text-sm text-emerald-700">→ Đọc /iː/</strong> (âm i
                  dài). Ví dụ: <strong>convenience</strong> /kənˈviː.ni.əns/,{' '}
                  <strong>deleting</strong> /dɪˈliː.tɪŋ/, <strong>concede</strong> /kənˈsiːd/.
                </p>
              )}
              {eFlowChoice === 'e-short' && (
                <p>
                  <strong className="font-mono text-sm text-indigo-700">→ Đọc /e/</strong> (âm e
                  ngắn dứt khoát). Ví dụ: <strong>detecting</strong> /dɪˈtek.tɪŋ/,{' '}
                  <strong>beverage</strong> /ˈbe.və.rɪdʒ/, <strong>percentage</strong> /pəˈsen.tɪdʒ/.
                </p>
              )}
            </div>
          </div>

          <BranchExplorer384
            title="Sơ đồ 3 cách đọc Phụ âm [x] (Trang 386)"
            subtitle="Mẹo nhớ siêu tốc: [x] trước trọng âm kẹp giữa 2 nguyên âm → hữu thanh /ɡˈz/; trước phụ âm → vô thanh /kˈs/; đứng sau trọng âm → /ks/."
            branches={B115_CONSONANT_X_BRANCHES}
            accent={accent}
          />

          <MindmapPanel384
            centerWord="EXPERIENCE"
            centerIpa="/ɪkˈspɪə.ri.əns/"
            nodes={B115_MINDMAP}
            accent={accent}
          />

          <InteractiveWordPracticeGrid384
            title="Thực hành Bài 115 · 24 từ luyện [er] + phụ âm → /ɜː/ (Trang 387)"
            subtitle="Chú ý kết hợp quy luật trọng âm đã học (tiền tố [a/dis], đuôi [ic, ive, ty, ise, ate, y]) và bẫy [ex] → /ɪɡˈz/ trong exert, exerting!"
            words={B115_PRACTICE_WORDS}
            accent={accent}
            onDecodeWord={onDecodeWord}
          />
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 3 · TRANG 388–390 · BÀI 116 (logo – Apollo)                 */}
      {/* ================================================================= */}
      {activeChapter === 'p388_390' && (
        <div className="space-y-6">
          <ContrastPairBox384
            left={{
              word: 'logo',
              ipa: '/ˈləʊ.ɡəʊ/',
              stepLabel: 'Mẫu 1 · [o] + 1 PA + [o] → /əʊ/',
              soundLabel: '[lo] → /ˈləʊ/ · [go] cuối → /ɡəʊ/',
              rule: 'Từ có [o] ở cuối → trọng âm ngay trước [o] tại [lo]. Vì [o] + 1 PA [g] + [o] (TH 1) nên [lo] đọc /ˈləʊ/, [o] cuối đọc /əʊ/ thêm dấu huyền.',
              buildup: ['/ˈləʊ/', '/ˈləʊ.ɡəʊ/'],
              tone: 'emerald',
            }}
            right={{
              word: 'Apollo',
              ipa: '/əˈpɒ.ləʊ/',
              stepLabel: 'Mẫu 2 · [o] + 2 PA [ll] → /ɒ/',
              soundLabel: '[po] → /ˈpɒ/ · [lo] cuối → /ləʊ/',
              rule: 'Từ có [o] ở cuối → trọng âm ngay trước [o] tại [po]. Vì có 2 PA [ll] (rơi vào TH còn lại) nên [o] đọc /ɒ/, [lo] cuối luôn đọc /ləʊ/ dấu huyền.',
              buildup: ['/ˈpɒ.ləʊ/', '/əˈpɒ.ləʊ/'],
              tone: 'amber',
            }}
            accent={accent}
            onDecodeWord={onDecodeWord}
          />

          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <p className="text-xs font-bold text-blue-700">Quy luật trọng âm đuôi [o]</p>
              <h3 className="mt-1 font-display text-base font-extrabold text-slate-900">
                Từ kết thúc bằng [o] → nhấn ngay trước [o]
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                Áp dụng gọn cho cả từ 2 âm tiết (<strong>so</strong>lo, <strong>pho</strong>to,{' '}
                <strong>mo</strong>tto) lẫn từ 3 âm tiết (To<strong>ron</strong>to, ki
                <strong>mo</strong>no, Mo<strong>ro</strong>cco, Pi<strong>ca</strong>sso, to
                <strong>ba</strong>cco).
              </p>
            </div>
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/40 p-5">
              <p className="text-xs font-bold text-emerald-800">Quy luật đọc [o] ở cuối từ</p>
              <h3 className="mt-1 font-display text-base font-extrabold text-slate-900">
                [o] cuối từ LUÔN đọc là /əʊ/ (dấu huyền)
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-700">
                Đừng đọc cụt thành /ô/ cứng! Vì [o] cuối không nhấn trọng âm, hạ giọng nhẹ thêm dấu
                huyền vào <strong className="font-mono">/əʊ/</strong> để tạo ngữ điệu tự nhiên như
                người bản xứ.
              </p>
            </div>
          </div>

          <MindmapPanel384
            centerWord="APOLLO"
            centerIpa="/əˈpɒ.ləʊ/"
            nodes={B116_MINDMAP}
            accent={accent}
          />

          <InteractiveWordPracticeGrid384
            title="Thực hành Bài 116 · 40 từ kết thúc bằng [o] (Trang 390)"
            subtitle="Bảng ① luyện phản xạ 1 PA (/əʊ/) vs 2 PA (/ɒ/); Bảng ② mở rộng sang mọi nguyên âm nhấn đứng trước [o]. Bật chế độ tự chấm để thử sức!"
            words={B116_PRACTICE_WORDS}
            accent={accent}
            drillChoices={['/əʊ/', '/ɒ/', 'Khác']}
            drillPrompt="Âm nhấn trước [o]:"
            onDecodeWord={onDecodeWord}
          />
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 4 · TRANG 391–393 · BÀI 117 (establish – demolish)          */}
      {/* ================================================================= */}
      {activeChapter === 'p391_393' && (
        <div className="space-y-6">
          <ContrastPairBox384
            left={{
              word: 'establish',
              ipa: '/ɪˈstæ.blɪʃ/',
              stepLabel: 'Mẫu 1 · Đuôi [ish] nhấn [sta] → /æ/',
              soundLabel: '[sta] → /ˈstæ/ · [ish] → /ɪʃ/',
              rule: 'Từ có [ish] ở cuối → trọng âm ở nguyên âm ngay trước [ish] là [sta]. [a] không thuộc quy luật /eɪ/ → đọc /æ/; [sh] → /ʃ/.',
              buildup: ['/ˈstæ/', '/ˈstæ.blɪʃ/', '/ɪˈstæ.blɪʃ/'],
              tone: 'rose',
            }}
            right={{
              word: 'demolish',
              ipa: '/dɪˈmɒ.lɪʃ/',
              stepLabel: 'Mẫu 2 · Đuôi [ish] nhấn [mo] → /ɒ/',
              soundLabel: '[mo] → /ˈmɒ/ · [ish] → /ɪʃ/',
              rule: 'Từ có [ish] ở cuối → trọng âm ở nguyên âm ngay trước [ish] là [mo]. [o] không thuộc quy luật /əʊ/ → đọc /ɒ/; [de] không nhấn → /dɪ/.',
              buildup: ['/ˈmɒ/', '/ˈmɒ.lɪʃ/', '/dɪˈmɒ.lɪʃ/'],
              tone: 'indigo',
            }}
            accent={accent}
            onDecodeWord={onDecodeWord}
          />

          <MindmapPanel384
            centerWord="ESTABLISH"
            centerIpa="/ɪˈstæ.blɪʃ/"
            nodes={B117_MINDMAP}
            accent={accent}
          />

          <ExceptionsPanel384
            title="4 Từ ngoại lệ của đuôi [ish] cần thuộc lòng (Trang 392)"
            subtitle="Cả 4 từ đều có âm [er / or] chen giữa trước [ish] nên trọng âm không rơi vào ngay trước [ish] mà lùi về âm tiết đầu tiên:"
            items={B117_EXCEPTIONS}
            accent={accent}
          />

          <InteractiveWordPracticeGrid384
            title="Thực hành Bài 117 · 40 từ đuôi [ish] (Trang 393)"
            subtitle="Toàn bộ 40 từ Bảng ① & ② đều tuân thủ quy luật nhấn ngay trước [ish] (/ɪʃ/). Để ý các cụm đặc biệt đã học: folkish (/əʊ/), highish (/aɪ/), darkish (/ɑː/), fairish (/eə/), purplish (/ɜː/)."
            words={B117_PRACTICE_WORDS}
            accent={accent}
            drillChoices={['/ɒ/', '/ɪ/', '/e/', '/æ/', 'Khác']}
            drillPrompt="Nguyên âm nhấn:"
            onDecodeWord={onDecodeWord}
          />
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 5 · TRANG 394–396 · BÀI 118 (beverage – percentage)         */}
      {/* ================================================================= */}
      {activeChapter === 'p394_396' && (
        <div className="space-y-6">
          <ContrastPairBox384
            left={{
              word: 'beverage',
              ipa: '/ˈbe.və.rɪdʒ/',
              stepLabel: 'Mẫu 1 · Trước [age] có 1 PA [r] → Cách 1 âm',
              soundLabel: 'Nhấn [be] /ˈbe/ · [age] → /ɪdʒ/',
              rule: 'Từ 3 âm tiết có [age] ở cuối: trước [age] chỉ có 1 PA [r] → trọng âm CÁCH [age] 1 âm tại [be]. [ve] không nhấn → /və/, [age] → /ɪdʒ/.',
              buildup: ['/ˈbe/', '/ˈbe.və/', '/ˈbe.və.rɪdʒ/'],
              tone: 'indigo',
            }}
            right={{
              word: 'percentage',
              ipa: '/pəˈsen.tɪdʒ/',
              stepLabel: 'Mẫu 2 · Trước [age] có 2 PA [nt] → Ngay trước',
              soundLabel: 'Nhấn [cen] /ˈsen/ · [age] → /ɪdʒ/',
              rule: 'Trước [age] có 2 PA [nt] → trọng âm NGAY TRƯỚC [age] tại [cen]. [c]+[e] → /s/, [per] không nhấn → /pə/.',
              buildup: ['/ˈsen/', '/ˈsen.tɪdʒ/', '/pəˈsen.tɪdʒ/'],
              tone: 'rose',
            }}
            accent={accent}
            onDecodeWord={onDecodeWord}
          />

          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-2xl border border-indigo-200 bg-white p-5">
              <p className="text-xs font-bold text-indigo-700">1 phụ âm trước [age]</p>
              <h3 className="mt-1 font-display text-base font-extrabold text-slate-900">
                Cách [age] 1 âm tiết
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                Ví dụ: <strong>a</strong>verage, <strong>be</strong>verage, <strong>bro</strong>
                kerage, <strong>car</strong>tilage, <strong>her</strong>mitage,{' '}
                <strong>per</strong>sonage.
              </p>
            </div>
            <div className="rounded-2xl border border-rose-200 bg-white p-5">
              <p className="text-xs font-bold text-rose-700">2 phụ âm trước [age]</p>
              <h3 className="mt-1 font-display text-base font-extrabold text-slate-900">
                Ngay trước [age]
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                Ví dụ: ad<strong>van</strong>tage ([nt]), ap<strong>pen</strong>dage ([nd]), as
                <strong>sem</strong>blage ([mbl]), per<strong>cen</strong>tage ([nt]).
              </p>
            </div>
            <div className="rounded-2xl border border-amber-200 bg-amber-50/40 p-5">
              <p className="text-xs font-bold text-amber-800">Lưu ý từ gốc tiếng Pháp</p>
              <h3 className="mt-1 font-display text-base font-extrabold text-slate-900">
                [age] đọc /ɑːʒ/ thay vì /ɪdʒ/
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-700">
                3 từ gốc Pháp nổi bật trong Bảng thực hành Trang 396:{' '}
                <strong>badinage</strong>, <strong>camouflage</strong>, <strong>sabotage</strong>.
              </p>
            </div>
          </div>

          <MindmapPanel384
            centerWord="PERCENTAGE"
            centerIpa="/pəˈsen.tɪdʒ/"
            nodes={B118_MINDMAP}
            accent={accent}
          />

          <InteractiveWordPracticeGrid384
            title="Thực hành Bài 118 · 24 từ đuôi [age / edge / ege] (Trang 396)"
            subtitle="Thử đếm 1 PA hay 2 PA ngay trước [age] và nhận ra 3 từ gốc Pháp đọc /ɑːʒ/ trong chế độ tự chấm!"
            words={B118_PRACTICE_WORDS}
            accent={accent}
            drillChoices={['Cách 1 âm', 'Ngay trước', 'Gốc Pháp /ɑːʒ/']}
            drillPrompt="Nhận dạng [age]:"
            onDecodeWord={onDecodeWord}
          />
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 6 · TRANG 397–399 · BÀI 119 (commercial – material)         */}
      {/* ================================================================= */}
      {activeChapter === 'p397_399' && (
        <div className="space-y-6">
          <ContrastPairBox384
            left={{
              word: 'commercial',
              ipa: '/kəˈmɜː.ʃəl/',
              stepLabel: 'Mẫu 1 · [er] + PA [c] → /ɜː/',
              soundLabel: '[mer] → /ˈmɜː/ · [cial] → /ʃəl/',
              rule: 'Có [ia] → nhấn ngay trước [ia] ở [mer]. Vì [er] + PA [c] → /ɜː/; [ia] đứng sau [c] nên gộp [cial] thành /ʃəl/.',
              buildup: ['/ˈmɜː/', '/ˈmɜː.ʃəl/', '/kəˈmɜː.ʃəl/'],
              tone: 'rose',
            }}
            right={{
              word: 'material',
              ipa: '/məˈtɪə.ri.əl/',
              stepLabel: 'Mẫu 2 · [er] + [ia] → /ɪə/',
              soundLabel: '[ter] → /ˈtɪə/ · [rial] → /ri.əl/',
              rule: 'Có [ia] → nhấn ngay trước [ia] ở [ter]. Vì [er] + [ia] → /ɪə/; [ia] đứng sau [r] (không phải s, g, c, t) nên tách /ri.əl/.',
              buildup: ['/ˈtɪə/', '/ˈtɪə.ri.əl/', '/məˈtɪə.ri.əl/'],
              tone: 'amber',
            }}
            accent={accent}
            onDecodeWord={onDecodeWord}
          />

          <BranchExplorer384
            title="Sơ đồ 3 cách đọc cụm [ia, ie, io, iu] (Trang 398)"
            subtitle="Đứng sau bộ tứ [s, g, c, t] thì nuốt gọn thành /ə/; sau phụ âm khác tách 2 âm /i.ə/; riêng [iu] lúc nào cũng /i.ə/."
            branches={B119_IA_BRANCHES}
            accent={accent}
          />

          <MindmapPanel384
            centerWord="COMMERCIAL"
            centerIpa="/kəˈmɜː.ʃəl/"
            nodes={B119_MINDMAP}
            accent={accent}
          />

          <InteractiveWordPracticeGrid384
            title="Thực hành Bài 119 · 32 từ phân biệt [er] → /ɜː/ vs /ɪə/ (Trang 399)"
            subtitle="Bảng ① gồm 20 từ nền tảng; Bảng ② gồm 12 từ học thuật siêu dài có trọng âm phụ (,) như controversial, ministerial, materiality, cafeteria!"
            words={B119_PRACTICE_WORDS}
            accent={accent}
            drillChoices={['/ɜː/', '/ɪə/']}
            drillPrompt="Chọn âm [er]:"
            onDecodeWord={onDecodeWord}
          />
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 7 · TRANG 400–402 · BÀI 120 (detecting – deserve)           */}
      {/* ================================================================= */}
      {activeChapter === 'p400_402' && (
        <div className="space-y-6">
          <ContrastPairBox384
            left={{
              word: 'detecting',
              ipa: '/dɪˈtek.tɪŋ/',
              stepLabel: 'Mẫu 1 · [de] + NA + [ing] → [e] đọc /e/',
              soundLabel: '[tec] → /ˈtek/ · [de] → /dɪ/',
              rule: 'Từ 3 âm tiết dạng [de]+NA+[ing] → nhấn âm 2 ở [tec]. Vì [e] + 2 PA [ct] (không phải 1 PA+[ing]) nên [e] đọc /e/.',
              buildup: ['/ˈtek.tɪŋ/', '/dɪˈtek.tɪŋ/'],
              tone: 'indigo',
            }}
            right={{
              word: 'deserve',
              ipa: '/dɪˈzɜːv/',
              stepLabel: 'Mẫu 2 · [de] 2 âm tiết → [er] đọc /ɜː/',
              soundLabel: '[serve] → /ˈzɜːv/ · [de] → /dɪ/',
              rule: 'Từ 2 âm tiết có [de] ở đầu → nhấn âm 2 ở [serve]. [er]+PA [v] → /ɜː/, [s] giữa 2 nguyên âm → /z/, thêm huyền vào /dɪ/.',
              buildup: ['/ˈzɜːv/', '/dɪˈzɜːv/'],
              tone: 'rose',
            }}
            accent={accent}
            onDecodeWord={onDecodeWord}
          />

          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-bold text-blue-700">
              Cặp 3 âm của [e / er] trong bảng từ [de] (Trang 400 – 402)
            </p>
            <div className="mt-3 grid gap-3 sm:grid-cols-3">
              <div className="rounded-xl border border-rose-200 bg-rose-50/40 p-3.5">
                <p className="font-mono text-base font-extrabold text-rose-800">/ɜː/</p>
                <p className="mt-0.5 text-xs font-bold text-slate-900">[er]+PA hoặc [er] cuối</p>
                <p className="mt-1 text-[11px] text-slate-600">
                  defer, deter, deserve, dessert, demerge, deserting, deserving.
                </p>
              </div>
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/40 p-3.5">
                <p className="font-mono text-base font-extrabold text-emerald-800">/iː/</p>
                <p className="mt-0.5 text-xs font-bold text-slate-900">[e] + 1 PA + [e / ing]</p>
                <p className="mt-1 text-[11px] text-slate-600">
                  deplete, delete, depleting, deleting.
                </p>
              </div>
              <div className="rounded-xl border border-indigo-200 bg-indigo-50/40 p-3.5">
                <p className="font-mono text-base font-extrabold text-indigo-800">/e/</p>
                <p className="mt-0.5 text-xs font-bold text-slate-900">Trường hợp còn lại (2 PA)</p>
                <p className="mt-1 text-[11px] text-slate-600">
                  depend, defend, defect, depress, detect, detest, depressing, detecting.
                </p>
              </div>
            </div>
          </div>

          <MindmapPanel384
            centerWord="DESERVE"
            centerIpa="/dɪˈzɜːv/"
            nodes={B120_MINDMAP}
            accent={accent}
          />

          <ExceptionsPanel384
            title="4 Từ ngoại lệ của tiền tố [de] (Trang 402)"
            subtitle="4 từ 2 âm tiết có [de] ở đầu nhưng lại nhấn âm 1 — đặc biệt nhớ cặp desert /ˈde.zət/ (sa mạc) vs dessert /dɪˈzɜːt/ (món tráng miệng):"
            items={B120_EXCEPTIONS}
            accent={accent}
          />

          <InteractiveWordPracticeGrid384
            title="Thực hành Bài 120 · 32 từ tiền tố [de] (Trang 402)"
            subtitle="Bảng ① (20 từ 2 âm tiết) & Bảng ② (12 từ [de]+NA+[ing]). Bật chế độ tự chấm phản xạ 3 âm /e/ · /iː/ · /ɜː/!"
            words={B120_PRACTICE_WORDS}
            accent={accent}
            drillChoices={['/e/', '/iː/', '/ɜː/']}
            drillPrompt="Chọn âm [e / er]:"
            onDecodeWord={onDecodeWord}
          />
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 8 · TRANG 403–405 · BÀI 121 (speculative – superlative)     */}
      {/* ================================================================= */}
      {activeChapter === 'p403_405' && (
        <div className="space-y-6">
          <ContrastPairBox384
            left={{
              word: 'speculative',
              ipa: '/ˈspe.kjʊ.lə.tɪv/',
              stepLabel: 'Mẫu 1 · Trước [ative] có 1 PA [l] → Cách 1 âm',
              soundLabel: '[spe] → /ˈspe/ · [ative] → /ə.tɪv/',
              rule: 'Trước [ative] chỉ có 1 PA [l] → trọng âm CÁCH [ative] 1 âm tại [spe]. [e] đọc /e/, [ative] không nhấn đọc /ə.tɪv/.',
              buildup: ['/ˈspe/', '/ˈspe.kjʊ/', '/ˈspe.kjʊ.lə.tɪv/'],
              tone: 'indigo',
            }}
            right={{
              word: 'superlative',
              ipa: '/sjuˈpɜː.lə.tɪv/',
              stepLabel: 'Mẫu 2 · Trước [ative] có 2 PA [rl] → Ngay trước',
              soundLabel: '[per] → /ˈpɜː/ · [ative] → /ə.tɪv/',
              rule: 'Trước [ative] có 2 PA [rl] → trọng âm rơi NGAY TRƯỚC [ative] tại [per]. Vì [er]+PA [l] nên đọc /ɜː/.',
              buildup: ['/ˈpɜː/', '/ˈpɜː.lə.tɪv/', '/sjuˈpɜː.lə.tɪv/'],
              tone: 'rose',
            }}
            accent={accent}
            onDecodeWord={onDecodeWord}
          />

          <MindmapPanel384
            centerWord="SUPERLATIVE"
            centerIpa="/sjuˈpɜː.lə.tɪv/"
            nodes={B121_MINDMAP}
            accent={accent}
          />

          <ExceptionsPanel384
            title="4 Từ ngoại lệ của đuôi [ative] (Trang 405)"
            subtitle="Các từ này giữ trọng âm theo động từ gốc quen thuộc (accuse, administer, compare, prepare):"
            items={B121_EXCEPTIONS}
            accent={accent}
          />

          <InteractiveWordPracticeGrid384
            title="Thực hành Bài 121 · 29 từ dài 4–5 âm tiết đuôi [ative] (Trang 405)"
            subtitle="Nhìn từ dài 12–14 chữ cái đừng sợ: cứ cắt đuôi [ative] (/ə.tɪv/), đếm 1 PA trước nó là tự động nhảy trúng trọng âm cách 1 âm!"
            words={B121_PRACTICE_WORDS}
            accent={accent}
            onDecodeWord={onDecodeWord}
          />
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 9 · TRANG 406–409 · BÀI 122 (interior – conversion)         */}
      {/* ================================================================= */}
      {activeChapter === 'p406_409' && (
        <div className="space-y-6">
          <ContrastPairBox384
            left={{
              word: 'conversion',
              ipa: '/kənˈvɜː.ʃən/',
              stepLabel: 'Mẫu 1 · [er] + PA [s] → /ɜː/ · [s] → /ʃ/',
              soundLabel: '[ver] → /ˈvɜː/ · [sion] → /ʃən/',
              rule: 'Có [io] → nhấn ngay trước [io] tại [ver]. [er]+PA [s] → /ɜː/; phụ âm [r]+[s]+[io] rơi vào nhánh 1 sơ đồ [s] → /ʃ/.',
              buildup: ['/ˈvɜː/', '/ˈvɜː.ʃən/', '/kənˈvɜː.ʃən/'],
              tone: 'rose',
            }}
            right={{
              word: 'interior',
              ipa: '/ɪnˈtɪə.rɪ.ə/',
              stepLabel: 'Mẫu 2 · [er] + [io] → /ɪə/ · [rior] → /rɪ.ə/',
              soundLabel: '[te] → /ˈtɪə/ · [rior] → /rɪ.ə/',
              rule: 'Có [io] → nhấn ngay trước [io] tại [te]. [er]+[io] → /ɪə/; [io] sau [r] tách 2 âm nhẹ /rɪ.ə/.',
              buildup: ['/ˈtɪə/', '/ˈtɪə.rɪ.ə/', '/ɪnˈtɪə.rɪ.ə/'],
              tone: 'amber',
            }}
            accent={accent}
            onDecodeWord={onDecodeWord}
          />

          <BranchExplorer384
            title="Sơ đồ 4 nhánh Phụ âm [s] (Trang 407)"
            subtitle="Nắm chắc 4 nhánh này giúp đọc chuẩn mọi đuôi -sion (/ʃən/ vs /ʒən/), -sure và phụ âm [s] giữa 2 nguyên âm (/z/)."
            branches={B122_CONSONANT_S_BRANCHES}
            accent={accent}
          />

          <MindmapPanel384
            centerWord="INTERIOR"
            centerIpa="/ɪnˈtɪə.rɪ.ə/"
            nodes={B122_MINDMAP}
            accent={accent}
          />

          <InteractiveWordPracticeGrid384
            title="Thực hành Bài 122 · 54 từ qua 3 bảng (Trang 408 – 409)"
            subtitle="Bảng ① & ② luyện phản xạ [er]+[io] (/ɪə/) vs [er]+PA+[io] (/ɜː/); Bảng ③ (Trang 409) tổng ôn 18 từ siêu dài đuôi [ative] (2 PA vs 1 PA)!"
            words={B122_PRACTICE_WORDS}
            accent={accent}
            drillChoices={['/ɪə/', '/ɜː/']}
            drillPrompt="Chọn âm [er] (Bảng ①–②):"
            onDecodeWord={onDecodeWord}
          />
        </div>
      )}

      {/* ================================================================= */}
      {/* CHẶNG 10 · TRANG 410 · BÀI 123 (detergent – deterrent) + QUIZ     */}
      {/* ================================================================= */}
      {activeChapter === 'p410' && (
        <div className="space-y-6">
          <ContrastPairBox384
            left={{
              word: 'detergent',
              ipa: '/dɪˈtɜː.dʒənt/',
              stepLabel: 'Mẫu 1 · [er] + [g] (PA trừ R) → /ɜː/',
              soundLabel: '[ter] → /ˈtɜː/ (Trường hợp 1)',
              rule: 'Trước [ent] có 2 PA [rg] → nhấn ngay [ter]. Vì sau [er] là phụ âm [g] (khác R) nên rơi vào TH(1) → đọc /ɜː/, [g]+[e] → /dʒ/.',
              tone: 'rose',
            }}
            right={{
              word: 'deterrent',
              ipa: '/dɪˈte.rənt/',
              stepLabel: 'Mẫu 2 · [er] + [r] (chữ R kép!) → /e/',
              soundLabel: '[te] → /ˈte/ (Trường hợp 3)',
              rule: 'Trước [ent] có 2 PA [rr] → cũng nhấn ngay [ter]! NHƯNG TH(1) loại trừ chữ [r], nên [err] rơi sang TH(3) còn lại → [e] đọc /e/!',
              tone: 'emerald',
            }}
            accent={accent}
            onDecodeWord={onDecodeWord}
          />

          <BranchExplorer384
            title="Chốt trọn 3 trường hợp đọc Nguyên âm [er] (Trang 410)"
            subtitle="Hãy ghi nhớ cụm từ khóa “(trừ R)” ở Trường hợp 1 — đây chính là bí quyết để không bao giờ đọc nhầm deterrent, terrible hay berry!"
            branches={B123_ER_THREE_CASES}
            accent={accent}
          />

          {/* 15-Second Summary Cheat Sheet */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-semibold text-blue-700">Bảng tổng hợp 15 giây</p>
            <h3 className="mt-0.5 font-display text-lg font-extrabold text-slate-900">
              Trọn bộ 9 quy luật vàng Trang 384 – 410 (Bài 114 – Bài 123)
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
                    <td className="py-2.5 pr-3 font-mono font-semibold text-slate-900">B114 · Tr.384</td>
                    <td className="py-2.5 pr-3 font-mono font-bold text-blue-800">[con]</td>
                    <td className="py-2.5 pr-3">Động từ 2 âm tiết nhấn âm 2; [con]→/kən/ (gặp [nn]→/kə/)</td>
                    <td className="py-2.5 font-mono">converse, connect</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-3 font-mono font-semibold text-slate-900">B115 · Tr.385</td>
                    <td className="py-2.5 pr-3 font-mono font-bold text-blue-800">[ien] &amp; [x]</td>
                    <td className="py-2.5 pr-3">Nhấn trước [ien]; [x] trước nhấn: giữa 2 NA→/ɡˈz/, khác→/kˈs/</td>
                    <td className="py-2.5 font-mono">experience vs exert</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-3 font-mono font-semibold text-slate-900">B116 · Tr.388</td>
                    <td className="py-2.5 pr-3 font-mono font-bold text-blue-800">đuôi [o]</td>
                    <td className="py-2.5 pr-3">Nhấn ngay trước [o]; [o] cuối luôn đọc /əʊ/ (dấu huyền)</td>
                    <td className="py-2.5 font-mono">logo (/əʊ/) vs Apollo (/ɒ/)</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-3 font-mono font-semibold text-slate-900">B117 · Tr.391</td>
                    <td className="py-2.5 pr-3 font-mono font-bold text-blue-800">đuôi [ish]</td>
                    <td className="py-2.5 pr-3">Nhấn ngay trước [ish] (/ɪʃ/) · 4 ngoại lệ nhấn âm 1</td>
                    <td className="py-2.5 font-mono">establish, demolish</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-3 font-mono font-semibold text-slate-900">B118 · Tr.394</td>
                    <td className="py-2.5 pr-3 font-mono font-bold text-blue-800">đuôi [age]</td>
                    <td className="py-2.5 pr-3">1 PA→cách 1 âm; 2 PA→ngay trước; gốc Pháp đọc /ɑːʒ/</td>
                    <td className="py-2.5 font-mono">beverage, percentage, camouflage</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-3 font-mono font-semibold text-slate-900">B119 · Tr.397</td>
                    <td className="py-2.5 pr-3 font-mono font-bold text-blue-800">[er] + [ia]</td>
                    <td className="py-2.5 pr-3">[er]+PA→/ɜː/ vs [er]+[ia]→/ɪə/; [s,g,c,t]+[ia]→/ə/</td>
                    <td className="py-2.5 font-mono">commercial vs material</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-3 font-mono font-semibold text-slate-900">B120 · Tr.400</td>
                    <td className="py-2.5 pr-3 font-mono font-bold text-blue-800">[de] + [ing]</td>
                    <td className="py-2.5 pr-3">Nhấn âm 2, [de]→/dɪ/; phân biệt /ɜː/ · /iː/ · /e/</td>
                    <td className="py-2.5 font-mono">deserve, deleting, detecting</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-3 font-mono font-semibold text-slate-900">B121 · Tr.403</td>
                    <td className="py-2.5 pr-3 font-mono font-bold text-blue-800">đuôi [ative]</td>
                    <td className="py-2.5 pr-3">1 PA→cách 1 âm; 2 PA→ngay trước; [ative]→/ə.tɪv/</td>
                    <td className="py-2.5 font-mono">speculative vs superlative</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-3 font-mono font-semibold text-slate-900">B122–123</td>
                    <td className="py-2.5 pr-3 font-mono font-bold text-blue-800">[s] &amp; [err]</td>
                    <td className="py-2.5 pr-3">PA+[s]+[io]→/ʃ/; [er]+[g]→/ɜː/ nhưng [err] kép→/e/</td>
                    <td className="py-2.5 font-mono">conversion, detergent vs deterrent</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* 10-Question Self-Grading Rapid Quiz */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <p className="text-xs font-semibold text-blue-700">Kiểm tra chốt cụm Trang 384 – 410</p>
                <h3 className="mt-0.5 font-display text-lg font-extrabold text-slate-900">
                  10 câu phản xạ nhanh tự chấm điểm
                </h3>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-mono text-sm font-extrabold text-blue-700 tabular-nums">
                  {rapidScore}/{P384_410_RAPID_QUIZ.length} đúng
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
              {P384_410_RAPID_QUIZ.map((q, i) => {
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
                          Câu {i + 1}/10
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
          onClick={() => chapterIdx > 0 && goChapter(CHAPTERS_384_410[chapterIdx - 1].id)}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Chặng trước
        </button>

        {chapterIdx < CHAPTERS_384_410.length - 1 ? (
          <button
            type="button"
            onClick={() => goChapter(CHAPTERS_384_410[chapterIdx + 1].id)}
            className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 whitespace-nowrap"
          >
            Chặng tiếp ({CHAPTERS_384_410[chapterIdx + 1].pages})
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        ) : (
          <button
            type="button"
            onClick={() =>
              onOpenPages411To431 ? onOpenPages411To431() : onNavigate('curriculum', 'l-p9-1')
            }
            className="inline-flex items-center gap-2 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-800 whitespace-nowrap"
          >
            Sang tiếp Trang 411 – 431 (Bài 123 – Bài 129)
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        )}
      </div>
    </div>
  );
}
